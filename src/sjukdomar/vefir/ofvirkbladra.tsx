import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { grein, lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { useBodefni } from './sameiginlegt/bodefni'
import { Gluggi } from './sameiginlegt/gluggi'
import { Lag, type Leid } from './sameiginlegt/pipa'

/** cap: fylling þegar farið er á klósett. nm: fylling þegar boðin byrja. am: styrkur kippanna. le: leki. he: hömlun frá heila. m3, b3, bt, ra: meðferð. */
const STIG = [
  { cap: 1, nm: 0.55, am: 0, le: 0, he: 1, m3: 0, b3: 0, bt: 0, ra: 0, merki: 'Róleg fylling', nar: 'Vöðvinn hvílist' },
  { cap: 0.78, nm: 0.18, am: 0.12, le: 0, he: 0.6, m3: 0, b3: 0, bt: 0, ra: 0, merki: 'Boðin byrja snemma', nar: 'Skyntaugin er næm' },
  { cap: 0.68, nm: 0.18, am: 0.75, le: 0, he: 0.35, m3: 0, b3: 0, bt: 0, ra: 0, merki: 'Vöðvinn kippist við', nar: 'Asetýlkólín losnar' },
  { cap: 0.45, nm: 0.12, am: 0.9, le: 0, he: 0.25, m3: 0, b3: 0, bt: 0, ra: 0, merki: 'Tæmist hálffull', nar: 'Kippir koma þétt' },
  { cap: 0.62, nm: 0.12, am: 1, le: 1, he: 0.2, m3: 0, b3: 0, bt: 0, ra: 0, merki: 'Lekur í kippnum', nar: 'Sterkur kippur' },
  { cap: 0.86, nm: 0.4, am: 0.3, le: 0, he: 0.95, m3: 0, b3: 0, bt: 0, ra: 0, merki: 'Heilinn heldur aftur af', nar: 'Færri boð til vöðvans' },
  { cap: 0.86, nm: 0.3, am: 0.24, le: 0, he: 0.4, m3: 1, b3: 0, bt: 0, ra: 0, merki: 'Kippirnir minnka', nar: 'Lyf á M3-vidtökum' },
  { cap: 0.86, nm: 0.35, am: 0.3, le: 0, he: 0.4, m3: 0, b3: 1, bt: 0, ra: 0, merki: 'Vöðvinn slaknar', nar: 'Lyf á β₃-vidtökum' },
  { cap: 0.94, nm: 0.35, am: 0.1, le: 0, he: 0.4, m3: 0, b3: 0, bt: 1, ra: 0, merki: 'Vöðvinn fær færri boð', nar: 'Asetýlkólín losnar ekki' },
  { cap: 0.84, nm: 0.38, am: 0.3, le: 0, he: 0.7, m3: 0, b3: 0, bt: 0, ra: 1, merki: 'Viðbragðið róast', nar: 'Færri boð til vöðvans' },
]
const Y0 = -1, Y1 = -3.15, UB = 0.72, BX = 0.95, YE = -2.25, MX = -2.15
const BOD = '#ff7a9a', HOML = '#4cc8b4', ACH = '#ffd24a'
const RONDIR = /* glsl */ `float q=sin(vO.y*13.+vs(vO*2.2)*5.+vO.x*3.);diffuseColor.rgb*=.78+.3*smoothstep(-.7,.7,q);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.12,.12),kS*.55);`
/** Punktur á ferli úr nokkrum stöðum. */
const ferill = (p: P3[]) => new THREE.CatmullRomCurve3(p.map((v) => new THREE.Vector3(...v)))
const INN: P3[] = [[BX - 0.2, Y0 + 0.05, -0.3], [-0.3, -1.15, -0.3], [-1.3, -0.75, -0.1], [MX, -0.6, 0]]
const UTB: P3[] = [[MX, -0.95, 0], [-1.3, -1.35, -0.05], [-0.2, -1.55, -0.25], [BX - 0.22, Y0 - 0.15, -0.3]]
const HRV: P3[] = [[MX, -1.3, 0], [-1.35, -2, 0], [-0.3, -2.4, -0.05], [BX - 0.45, YE, -0.05]]
const MAENA: P3[] = [[MX + 0.12, 2.75, -0.05], [MX + 0.02, 2, 0], [MX, 0.6, 0], [MX, -1.45, 0]]
/** Vöðvafrumur í glugganum: x, y, lengd. */
const VF = [[-0.5, 0], [0.02, 0], [0.54, 0], [-0.27, 1], [0.28, 1], [-0.5, 2], [0.02, 2], [0.5, 2], [-0.25, 3], [0.27, 3]].map(([x, r]) => ({ x, y: -0.2 - r * 0.17 }))
const VID = 10, NP = 150
const vidt = (i: number): P3 => [-0.62 + (i / (VID - 1)) * 1.24, -0.1 - 0.02 * Math.sin(i * 2.4), 0.17]
/** Þvagblaðran skorin í tvennt, taugarnar upp í mænu og heila, veggurinn stækkaður og þrýstimæling. */
export function Bradbladra({ s, stig }: Senueigindi) {
  const n = s === 1 && stig === 1 ? 3 : stig, a = STIG[n], sima = useThree((q) => q.size.width < q.size.height), h = useNet('heili')
  const CAP = useMjukt(a.cap, 1.2), NM = useMjukt(a.nm, 0.9), AM = useMjukt(a.am, 0.8), LE = useMjukt(a.le, 1), HE = useMjukt(a.he, 0.8), M3 = useMjukt(a.m3, 0.8), B3 = useMjukt(a.b3, 0.8), BT = useMjukt(a.bt, 0.6), RA = useMjukt(a.ra, 1)
  const st = useRef({ V: 0.34, c: 0, op: 0, tm: false, t: 0, bod: 0, P: 0.1 }), hr = useRef<THREE.Group>(null)
  const slim = useVef({ a: '#dca08c', b: '#ac6656', tid: 4, hryf: 0.03, gljai: 0.8, tvihlida: true }), utan = useVef({ a: '#c89c84', b: '#906050', tid: 3, hryf: 0.02, gljai: 0.4, tvihlida: true }), rak = useVef({ a: '#b04038', b: '#741e20', tid: 6, hryf: 0.03, gljai: 0.35, tvihlida: true }), taug = useVef({ a: '#d8bc78', b: '#9a7a3c', tid: 4, hryf: 0.02 }), borkur = useVef({ a: '#c49a90', b: '#8c5e5a', tid: 5, hryf: 0.03, gljai: 0.35 }), stofn = useVef({ a: '#c8ac90', b: '#8e7258', tid: 4, hryf: 0.02, gljai: 0.3 })
  const { e: vodvi, u: uv } = useBodefni({ a: '#b0544a', b: '#74302c', tid: 4, hryf: 0.04, gljai: 0.4, tvihlida: true }, 'bladruvodvi', RONDIR, { kS: 0 })
  const M = useMemo(() => {
    const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.5, clearcoat: 0.4, envMapIntensity: 0.35, ...x })
    return { thvag: m('#e0b428', { transparent: true, opacity: 0.5, roughness: 0.4, clearcoat: 0.15, side: THREE.DoubleSide, depthWrite: false }), thek: m('#c8887c'), kj: m('#70406a'), vf: m('#a8483e'), vkj: m('#5c2440'), taug: m('#c8a658'), skyn: m('#c86c84'), m3: m('#5a86c8'), b3: m('#5aa868'), skjar: m('#141b26', { roughness: 0.9 }), rammi: m('#8a96a8', { metalness: 0.3 }), net: new THREE.MeshBasicMaterial({ color: '#2c3a4c' }), lina: new THREE.MeshBasicMaterial({ color: '#ff8a6a', side: THREE.DoubleSide }) }
  }, [])
  const G = useMemo(() => {
    const lina = new THREE.BufferGeometry(), ix: number[] = []; for (let i = 0; i < NP - 1; i++) { const k = i * 2; ix.push(k, k + 2, k + 1, k + 1, k + 2, k + 3) } lina.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NP * 6), 3)); lina.setIndex(ix)
    const spola = new THREE.SphereGeometry(1, 24, 16); { const P = spola.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), k = 1 - 0.45 * Math.abs(x) ** 1.4; P.setY(i, P.getY(i) * k); P.setZ(i, P.getZ(i) * k) } spola.computeVertexNormals() }
    const mt: P3[] = [[-0.86, 0.2, 0.1], [-0.4, 0.08, 0.14], [0.05, 0.16, 0.14], [0.5, 0.06, 0.14], [0.84, 0.16, 0.1]], sk: P3[] = [[-0.8, 0.4, 0.08], [-0.3, 0.34, 0.12], [0.2, 0.42, 0.12], [0.8, 0.34, 0.08]]
    return { lina, spola, kula: new THREE.SphereGeometry(1, 20, 14), inn: grein(INN, 0.055, 0.055), utb: grein(UTB, 0.05, 0.05), hrv: grein(HRV, 0.045, 0.045), maena: grein(MAENA, 0.2, 0.13), mt: grein(mt, 0.022, 0.022), sk: grein(sk, 0.018, 0.018), cM: ferill(mt), cS: ferill(sk), hringur: new THREE.TorusGeometry(0.33, 0.17, 18, 48, Math.PI), bolli: new THREE.TorusGeometry(0.03, 0.013, 8, 16, Math.PI * 1.2).rotateZ(-Math.PI * 1.1) }
  }, [])
  const F = useMemo(() => ({ upp: ferill([...INN, [MX + 0.03, 0.4, 0.05], [MX + 0.05, 1.8, 0.05], [MX + 0.12, 2.9, 0.1]]), nid: ferill([[MX + 0.12, 2.9, 0.12], [MX - 0.03, 1.8, 0.08], [MX - 0.04, 0.4, 0.08], [MX - 0.03, -0.8, 0.08]]), ut: ferill(UTB), hv: ferill(HRV) }), [])
  const saga = useRef<number[]>(Array.from({ length: NP }, () => 0.12)), sT = useRef(0)
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), q = st.current; q.t += dt
    // Fyllist þar til farið er á klósett. Kippirnir koma í bylgjum eftir að boðin byrja.
    if (q.tm) { q.V -= dt * 0.42 * q.op; if (q.V < 0.1) q.tm = false } else { q.V += dt * 0.085; if (q.V >= CAP.current) q.tm = true }
    const p = (q.t % 2.6) / 2.6, alda = Math.sin(Math.PI * Math.min(1, p * 1.7)) ** 4, virk = mjuk(NM.current + 0.05, NM.current + 0.2, q.V), kippur = q.tm ? 1 : AM.current * alda * virk
    q.c += (kippur - q.c) * Math.min(1, dt * 9); const leki = !q.tm && LE.current > 0.4 && q.c > 0.7 ? 0.4 : 0; if (leki) q.V = Math.max(0.12, q.V - dt * 0.1)
    q.op += ((q.tm ? 1 : leki) - q.op) * Math.min(1, dt * 8); q.bod = Math.min(1, mjuk(NM.current - 0.05, NM.current + 0.5, q.V) * 0.8 + q.c * 0.6)
    q.P = 0.07 + 0.1 * q.V + (q.tm ? 0.62 : 0.68) * q.c; uv.kS.value = q.c
    const k = lerp(1, 1.28, q.op); hr.current?.scale.set(k, 1, k)
    sT.current += dt; while (sT.current > 0.06) { sT.current -= 0.06; saga.current.push(q.P); saga.current.shift() }
    const P = G.lina.attributes.position; for (let i = 0; i < NP; i++) { const x = lerp(-0.92, 0.92, i / (NP - 1)), y = saga.current[i], y0 = saga.current[Math.max(0, i - 1)], y2 = saga.current[Math.min(NP - 1, i + 1)], hl = (y2 - y0) * 0.5 / 0.0124, l = 0.017 * Math.hypot(1, hl) > 0.09 ? 0.09 : 0.017 * Math.hypot(1, hl); P.setXYZ(i * 2, x, -0.42 + y - l, 0.06); P.setXYZ(i * 2 + 1, x, -0.42 + y + l, 0.06) } P.needsUpdate = true
  })
  const hv = () => Math.cbrt(Math.max(0.03, st.current.V)), H = () => lerp(0.75, 3.05, hv()) * (1 - 0.05 * st.current.c), R = () => lerp(0.45, 1.5, hv()) * (1 - 0.09 * st.current.c)
  const y = (u: number) => (u < UB ? Y0 + H() * (1 + Math.cos((Math.PI * u) / UB)) / 2 : lerp(Y0, Y1, (u - UB) / (1 - UB))), leid: Leid = (u) => [BX, y(u), 1, 0]
  const opn = () => lerp(0.035, 0.14, Math.min(1, st.current.op))
  const inn = (u: number, k: number) => { const o = opn(); if (u >= UB) return o; const t = u / UB, f = mjuk(0.35, 0, st.current.V); return R() * Math.sin(Math.PI * t) * (1 - 0.35 * mjuk(0.55, 0.95, t)) * (1 - 0.1 * f * Math.abs(Math.sin(k * 24 + 2 * Math.sin(t * 9)))) + o * mjuk(0.8, 1, t) }
  const v1 = (u: number, k: number) => inn(u, k) + 0.055, v2 = (u: number, k: number) => { const q = st.current, hY = y(u); return v1(u, k) + (u < UB ? lerp(0.14 + 0.2 * (1 - hv()) + 0.1 * q.c, 0.12, mjuk(0.93, 1, u / UB)) : 0.12) + 0.15 * Math.exp(-(((hY - Y0 + 0.12) / 0.2) ** 2)) * (1 - 0.5 * q.op) }, v3 = (u: number, k: number) => v2(u, k) + 0.035
  const l = () => { const q = st.current; return q.V * 3 + q.c * 2.1 + q.op * 1.3 }, virk = stig || s
  const IP: P3 = sima ? [-0.88, -2.5, 0] : [3.98, 0.95, 0], IK = sima ? 0.92 : 1.2, TP: P3 = sima ? [1.02, -2.42, 0] : [3.98, -1.95, 0], TK = sima ? 0.8 : 1.15
  const eftir = (c: THREE.Curve<THREE.Vector3>, u: number, o: THREE.Object3D) => { c.getPointAt(Math.min(1, Math.max(0, u)), o.position); o.position.z += 0.16 }
  const blot = (u: number) => Math.min(1, u * 9, (1 - u) * 9)
  return <group>
    <group position={sima ? [0.12, 1.32, 0] : [-0.55, -0.12, 0]} rotation={[0.03, -0.1, 0]} scale={sima ? 0.58 : 0.98}>
      {/* Blaðran og þvagrásin */}
      <Lag n={100} m={44} inn={inn} ut={v1} efni={slim} lykill={l} leid={leid} /><Lag n={100} m={34} inn={v1} ut={v2} efni={vodvi} lykill={l} leid={leid} /><Lag n={70} m={30} inn={v2} ut={v3} efni={utan} lykill={l} leid={leid} />
      <Lag n={80} m={34} inn={() => 0} ut={(u, k) => (u < UB ? inn(u, k) * 0.985 : st.current.op > 0.15 ? inn(u, k) * 0.9 : 0)} efni={M.thvag} lykill={l} leid={leid} />
      <group ref={hr} position={[BX, YE, 0]}><mesh geometry={G.hringur} material={rak} rotation={[-Math.PI / 2, 0, 0]} scale={[1, 1, 1.35]} raycast={() => null} />{[1, -1].map((m) => <mesh key={m} material={rak} position={[m * 0.33, 0, 0]} scale={[1, 1.35, 1]} raycast={() => null}><circleGeometry args={[0.17, 28]} /></mesh>)}</group>
      <Agnir n={46} litur="#e0b428" ljos={0.12} f={(i, t, o) => { const q = st.current.op; if (slembi(i, 1) > q * 1.1) return false; const u = (slembi(i, 2) + t * 0.9) % 1; o.position.set(BX + (slembi(i, 3) - 0.5) * 0.16, lerp(Y1 + 0.1, Y1 - 0.95, u), 0); o.scale.set(1, 1.6, 1).multiplyScalar(blot(u)) }}><sphereGeometry args={[0.055, 12, 9]} /></Agnir>
      {/* Heilinn, mænan og taugarnar */}
      <group position={[MX, 3.05, 0]} rotation={[0, -Math.PI / 2 + 0.15, 0]} scale={0.98}><group position={[0, -7.1, 0.1]}>{['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad'].map((k) => h[k] && <mesh key={k} geometry={h[k]} material={borkur} raycast={() => null} />)}{['litliheili', 'midheili', 'bru', 'maenukylfa'].map((k) => h[k] && <mesh key={k} geometry={h[k]} material={stofn} raycast={() => null} />)}</group></group>
      <mesh geometry={G.maena} material={stofn} raycast={() => null} /><mesh geometry={G.inn} material={taug} raycast={() => null} /><mesh geometry={G.utb} material={taug} raycast={() => null} /><mesh geometry={G.hrv} material={taug} raycast={() => null} />
      <Agnir n={34} litur={BOD} ljos={0.7} f={(i, t, o) => { if (slembi(i, 4) > st.current.bod) return false; const u = (slembi(i, 5) + t * 0.2) % 1; eftir(F.upp, u, o); o.scale.setScalar(blot(u)) }}><sphereGeometry args={[0.075, 14, 10]} /></Agnir>
      <Agnir n={26} litur={HOML} ljos={0.6} f={(i, t, o) => { if (st.current.tm || slembi(i, 6) > HE.current) return false; const u = (slembi(i, 7) + t * 0.18) % 1; eftir(F.nid, u, o); o.position.x -= 0.09; o.scale.setScalar(blot(u)) }}><octahedronGeometry args={[0.085, 0]} /></Agnir>
      <Agnir n={16} litur={ACH} ljos={0.35} f={(i, t, o) => { if (slembi(i, 8) > st.current.c * 1.2) return false; const u = (slembi(i, 9) + t * 0.6) % 1; eftir(F.ut, u, o); o.scale.setScalar(blot(u)) }}><sphereGeometry args={[0.07, 14, 10]} /></Agnir>
      {/* Raförvun við sköflungstaug kemur upp í mænuna að neðan */}
      <Agnir n={9} litur="#7ab8ff" ljos={0.9} f={(i, t, o) => { if (RA.current < 0.3) return false; const u = (i / 9 + t * 0.32) % 1; o.position.set(lerp(MX - 0.55, MX, mjuk(0, 1, u)), lerp(-3.4, -1.15, u), 0.18); o.rotation.set(0, 0, t * 2); o.scale.setScalar(blot(u) * RA.current) }}><octahedronGeometry args={[0.1, 0]} /></Agnir>
      {/* Bótúlíneitur í veggnum, í litlum hólfum þar sem nálin fór */}
      <Agnir n={60} litur="#a878e0" ljos={0.5} f={(i, t, o) => { if (slembi(i, 10) > BT.current) return false; const j = i % 10, m = j % 2 ? 1 : -1, u = 0.1 + 0.1 * Math.floor(j / 2) + 0.025 * (slembi(i, 11) - 0.5), r = (v1(u, 0) + v2(u, 0)) / 2 + 0.08 * (slembi(i, 12) - 0.5); o.position.set(BX + m * r, y(u), 0.1 + 0.02 * Math.sin(t * 2 + i)); o.scale.setScalar(0.042) }}><sphereGeometry args={[1, 12, 9]} /></Agnir>
      <Merki position={[BX, 2.5, 0.3]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
      <Merki position={[BX + (sima ? 1.5 : 0.45), YE - (sima ? 0.05 : 0), 0.2]} hlid={sima ? 0 : 60} texti="Ytri hringvöðvi" flokkur={sima ? 'daufur' : 'lina daufur'} />
      {!sima && <Merki position={[MX - 0.2, -0.5, 0.2]} hlid={-60} texti="Mæna" flokkur="lina daufur" />}
      {!sima && a.he > 0.6 && <Merki position={[MX - 0.2, 1.1, 0.2]} hlid={-60} texti="Hömlun" flokkur="lina" />}
    </group>
    <Gluggi p={IP} k={IK} sima={sima} botn="#4c2c38">
      {/* Þekjan efst, skyntaug undir henni, hreyfitaug og vöðvafrumur neðst */}
      <Eintok n={24} geo={G.kula} efni={M.thek} f={(i, o, t) => { const r = i < 7 ? 0 : i < 15 ? 1 : 2, j = r === 0 ? i - 3 : r === 1 ? i - 7 - 3.5 : i - 15 - 4, X = j * [0.235, 0.2, 0.19][r], Y = [0.8, 0.665, 0.545][r] - 0.02 * Math.abs(j); if (Math.hypot(X, Y) > 0.9) return false; const g = hv(); o.position.set(X, Y, 0.04); o.scale.set(0.115 - 0.01 * r, lerp(0.082, 0.058, g) * (1 + 0.02 * Math.sin(t + i)), 0.06) }} />
      <Eintok n={24} geo={G.kula} efni={M.kj} f={(i, o) => { const r = i < 7 ? 0 : i < 15 ? 1 : 2, j = r === 0 ? i - 3 : r === 1 ? i - 7 - 3.5 : i - 15 - 4, X = j * [0.235, 0.2, 0.19][r], Y = [0.8, 0.665, 0.545][r] - 0.02 * Math.abs(j); if (Math.hypot(X, Y) > 0.9) return false; o.position.set(X, Y, 0.09); o.scale.set(0.036, 0.026, 0.02) }} />
      <mesh geometry={G.sk} material={M.skyn} raycast={() => null} /><mesh geometry={G.mt} material={M.taug} raycast={() => null} />
      <Eintok n={5} geo={G.kula} efni={M.taug} f={(i, o) => { G.cM.getPointAt(0.12 + i * 0.19, o.position); o.scale.set(0.075, 0.048, 0.045) }} />
      <Agnir n={14} litur={BOD} ljos={0.7} f={(i, t, o) => { if (slembi(i, 13) > st.current.bod) return false; const u = (slembi(i, 14) + t * 0.3) % 1; G.cS.getPointAt(1 - u, o.position); o.position.z += 0.03; o.scale.setScalar(0.03 * blot(u)) }}><sphereGeometry args={[1, 12, 9]} /></Agnir>
      <Eintok n={VF.length} geo={G.spola} efni={M.vf} f={(i, o) => { const q = VF[i], c = st.current.c; o.position.set(q.x * (1 - 0.12 * c), q.y, 0.08); o.scale.set(0.3 * (1 - 0.2 * c), 0.078 * (1 + 0.24 * c), 0.07) }} />
      <Eintok n={VF.length} geo={G.kula} efni={M.vkj} f={(i, o) => { const q = VF[i], c = st.current.c; o.position.set(q.x * (1 - 0.12 * c), q.y, 0.135); o.scale.set(0.06, 0.022, 0.02) }} />
      <Eintok n={VID} geo={G.bolli} efni={M.m3} f={(i, o) => { if (i % 2) return false; o.position.set(...vidt(i)) }} /><Eintok n={VID} geo={G.bolli} efni={M.b3} f={(i, o) => { if (i % 2 === 0) return false; o.position.set(...vidt(i)) }} />
      <Agnir n={36} litur={ACH} ljos={0.6} f={(i, t, o) => { const j = i % 5; G.cM.getPointAt(0.12 + j * 0.19, o.position); const m = (1 - BT.current * 0.95) * st.current.c, u = (slembi(i, 15) + t * 0.55) % 1; if (i < 15 || slembi(i, 16) > m * 1.2) { o.position.x += (slembi(i, 17) - 0.5) * 0.09; o.position.y += (slembi(i, 18) - 0.5) * 0.045; o.position.z += 0.05; o.scale.setScalar(0.014); return } const v = vidt(Math.min(4, Math.floor(slembi(i, 19) * 5)) * 2); o.position.lerp(new THREE.Vector3(v[0], v[1] + (M3.current > 0.5 ? 0.09 : 0.03), 0.2), u); o.scale.setScalar(0.022 * blot(u)) }}><sphereGeometry args={[1, 10, 8]} /></Agnir>
      <Agnir n={10} litur="#7ad8ff" ljos={0.5} f={(i, t, o) => { const K = i % 2 ? 0 : M3.current; if (K < 0.05) return false; const v = vidt(i); o.position.set(v[0], v[1] + 0.02 + 0.3 * (1 - K), 0.2); o.rotation.y = t; o.scale.setScalar(0.034 * K) }}><octahedronGeometry args={[1, 0]} /></Agnir>
      <Agnir n={10} litur="#9af07a" ljos={0.5} f={(i, t, o) => { const K = i % 2 ? B3.current : 0; if (K < 0.05) return false; const v = vidt(i); o.position.set(v[0], v[1] + 0.02 + 0.3 * (1 - K), 0.2); o.rotation.y = t; o.scale.setScalar(0.034 * K) }}><dodecahedronGeometry args={[1, 0]} /></Agnir>
      <Agnir n={20} litur="#a878e0" ljos={0.55} f={(i, t, o) => { if (slembi(i, 20) > BT.current) return false; G.cM.getPointAt(0.12 + (i % 5) * 0.19, o.position); o.position.x += 0.05 * Math.cos(i * 1.7 + t * 0.4); o.position.y += 0.03 * Math.sin(i * 1.7 + t * 0.4); o.position.z += 0.055; o.scale.setScalar(0.017) }}><sphereGeometry args={[1, 10, 8]} /></Agnir>
    </Gluggi>
    <Merki position={[IP[0], IP[1] - (sima ? 1.2 : 1.17) * IK, 0.4]} texti={a.nar} flokkur={virk ? '' : 'daufur'} />
    {/* Þrýstimælingin */}
    <group position={TP} scale={TK} rotation={[0, sima ? 0 : -0.15, 0]}>
      <mesh material={M.rammi} position={[0, 0, -0.06]} raycast={() => null}><boxGeometry args={[2.08, 1.16, 0.08]} /></mesh><mesh material={M.skjar} position={[0, 0, -0.01]} raycast={() => null}><boxGeometry args={[1.96, 1.04, 0.04]} /></mesh>
      {[-0.35, -0.1, 0.15, 0.4].map((q) => <mesh key={q} material={M.net} position={[0, q, 0.02]} raycast={() => null}><planeGeometry args={[1.86, 0.008]} /></mesh>)}
      <mesh geometry={G.lina} material={M.lina} frustumCulled={false} raycast={() => null} />
    </group>
    <Merki position={[TP[0], TP[1] - 0.76 * TK, 0.4]} texti="Þrýstingur í blöðru" flokkur="daufur" />
  </group>
}
