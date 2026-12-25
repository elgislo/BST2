import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'

/** ef: krabbameinsvaldar í þvagi. br: breyttar frumur í þekjunni. ko: kóralvöxtur. fl: æxli á fleiri stöðum. inn: vöxtur inn í vegginn. bl: blóð. ei: eitlar. st: þvagleiðari stíflaður. sp: speglunartæki. or: ör. bc: BCG. lyf: krabbalyf. */
const STIG = [
  { ef: 0, br: 0, ko: 0, fl: 0, inn: 0, bl: 0, ei: 0, st: 0, sp: 0, or: 0, bc: 0, merki: 'Heil breytiþekja' },
  { ef: 1, br: 1, ko: 0, fl: 0, inn: 0, bl: 0, ei: 0, st: 0, sp: 0, or: 0, bc: 0, merki: 'Efni úr reyk í þvaginu' },
  { ef: 0.5, br: 0.6, ko: 1, fl: 1, inn: 0, bl: 0.5, ei: 0, st: 0, sp: 0, or: 0, bc: 0, merki: 'Æxlið vex inn í holið' },
  { ef: 0.3, br: 0.6, ko: 1, fl: 1, inn: 0.75, bl: 1, ei: 0.15, st: 0.3, sp: 0, or: 0, bc: 0, merki: 'Æxlið er í vöðvanum' },
  { ef: 0.3, br: 0.6, ko: 1, fl: 1, inn: 1, bl: 1, ei: 1, st: 1, sp: 0, or: 0, bc: 0, merki: 'Æxlið er komið í gegn' },
  { ef: 0, br: 0.15, ko: 0, fl: 0, inn: 0, bl: 0.12, ei: 0, st: 0, sp: 1, or: 1, bc: 0, merki: 'Æxlið er skafið burt' },
  { ef: 0, br: 0, ko: 0, fl: 0, inn: 0, bl: 0.05, ei: 0, st: 0, sp: 0, or: 1, bc: 1, merki: 'Varnarfrumur kallaðar til' },
]
const RX = 2.15, RY = 1.8
/** Punktur á innra borði blöðrunnar. th er breidd frá -90° niðri að 90° uppi og ph gengur aftur fyrir, frá hægri að vinstri. */
const P = (th: number, ph: number, k = 1): P3 => [Math.cos(th) * Math.cos(ph) * RX * k, Math.sin(th) * RY * k, -Math.cos(th) * Math.sin(ph) * RX * k]
const N = (th: number, ph: number) => new THREE.Vector3(Math.cos(th) * Math.cos(ph) / RX, Math.sin(th) / RY, -Math.cos(th) * Math.sin(ph) / RX).normalize()
/** Aðalæxlið liggur við skurðflötinn vinstra megin svo vöxturinn inn í vegginn sjáist. */
const TH0 = -0.28, PH0 = 3
const AEXLI = [{ th: TH0, ph: PH0, k: 1.3, n: 13 }, { th: -0.55, ph: 0.62, k: 0.7, n: 6 }, { th: 0.12, ph: 0.5, k: 0.5, n: 4 }]
interface Grein { m: THREE.Matrix4; t: number; a: number; tota: boolean }
/** Kóralgreinar: hver grein klofnar í þrjár og endar í totum. */
function vaxa() {
  const ut: Grein[] = [], upp = new THREE.Vector3(0, 1, 0), q = new THREE.Quaternion(), s = new THREE.Vector3()
  AEXLI.forEach((x, a) => {
    for (let i = 0; i < x.n; i++) {
      const w = i * 2.4, r = 0.16 * Math.sqrt(i) * x.k, b = new THREE.Vector3(...P(x.th + (Math.sin(w) * r) / RY, Math.max(0.05, Math.min(3.09, x.ph + (Math.cos(w) * r) / RX)), 0.99)), n0 = N(x.th, x.ph).negate(), d0 = n0.clone().add(new THREE.Vector3(slembi(i, 61 + a) - 0.5, slembi(i, 62 + a) - 0.5, (slembi(i, 63 + a) - 0.35) * 0.8).multiplyScalar(0.75)).normalize()
      const grein = (p: THREE.Vector3, d: THREE.Vector3, l: number, g: number, stig: number, f: number) => {
        const e = p.clone().addScaledVector(d, l); q.setFromUnitVectors(upp, d); s.set(g, l / 1.3, g); ut.push({ m: new THREE.Matrix4().compose(p.clone().lerp(e, 0.5), q, s), t: stig / 4, a, tota: false })
        if (stig === 2) { for (let k = 0; k < 4; k++) ut.push({ m: new THREE.Matrix4().compose(e.clone().add(new THREE.Vector3(slembi(f, k * 3) - 0.5, slembi(f, k * 3 + 1) - 0.5, slembi(f, k * 3 + 2) - 0.5).multiplyScalar(0.17 * x.k)), q.identity(), new THREE.Vector3().setScalar((0.075 + 0.035 * slembi(f, k + 40)) * x.k)), t: 0.72, a, tota: true }); return }
        for (let k = 0; k < 3; k++) grein(e, d.clone().add(new THREE.Vector3(slembi(f * 3 + k, 71) - 0.5, slembi(f * 3 + k, 72) - 0.5, slembi(f * 3 + k, 73) - 0.5).multiplyScalar(1.5)).normalize(), l * 0.62, g * 0.66, stig + 1, f * 3 + k + 1)
      }
      grein(b, d0, 0.42 * x.k, 0.13 * x.k, 0, (a + 1) * 100 + i)
    }
  })
  return ut
}
const EITLAR: P3[] = [[-2.95, -1.35, 0.1], [-3.05, -1.95, 0], [-2.55, -2.2, 0.15], [2.75, -1.7, 0], [2.4, -2.2, 0.1]]
const kr = (p: P3[]) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)), false, 'centripetal')
const V = kr([[-3.15, 3.2, -0.75], [-3.05, 2, -0.8], [-2.95, 0.9, -0.85], [-2.7, 0, -0.85], [-2.15, -0.72, -0.7], [-1.65, -0.95, -0.55]]), H = kr([[3.15, 3.2, -0.75], [3.05, 2, -0.8], [2.95, 0.9, -0.85], [2.7, 0, -0.85], [2.15, -0.72, -0.7], [1.65, -0.95, -0.55]])
/** Þvagblaðran opnuð að framan. Veggurinn sýnir þekju, bandvef og vöðva. */
export function Blodruaexlid({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), bf = useNet('blodfrumur'), sj = useNet('sjuk')
  const EF = useMjukt(a.ef, 0.8), BR = useMjukt(a.br, 0.7), KO = useMjukt(a.ko, a.ko ? 0.55 : 0.9), FL = useMjukt(a.fl, 0.6), INN = useMjukt(a.inn, 0.5), BL = useMjukt(a.bl, 0.6), EI = useMjukt(a.ei, 0.5), ST = useMjukt(a.st, 0.5), SP = useMjukt(a.sp, 0.8), OR = useMjukt(a.or, 0.5), BC = useMjukt(a.bc, 0.6), sidV = useRef(-1), taeki = useRef<THREE.Group>(null), lykkja = useRef<THREE.MeshPhysicalMaterial>(null), T = useRef(0)
  const e = { thekja: useVef({ a: '#eab0a0', b: '#c47c70', tid: 3, hryf: 0.03, gljai: 0.75, tvihlida: true }), band: useVef({ a: '#e4c4a4', b: '#b88e70', tid: 5, hryf: 0.04, gljai: 0.3, tvihlida: true }), vodvi: useVef({ a: '#b04a46', b: '#74242a', tid: 4, hryf: 0.07, gljai: 0.35, tvihlida: true }), utan: useVef({ a: '#a8524c', b: '#6e2a2c', tid: 2.4, hryf: 0.05, gljai: 0.35, tvihlida: true }), aexli: useVef({ a: '#d078b0', b: '#8e3c80', tid: 5, hryf: 0.03, gljai: 0.7 }), innvoxtur: useVef({ a: '#9a5090', b: '#5c2a5c', tid: 5, hryf: 0.08, gljai: 0.5 }), leidari: useVef({ a: '#e0ac92', b: '#ac7060', tid: 4, hryf: 0.02, gljai: 0.6 }), eitill: useVef({ a: '#c8b47c', b: '#8a7644', tid: 4, hryf: 0.04, gljai: 0.4 }), hv: useVef({ a: '#f0e6c4', b: '#b8a470', tid: 5, hryf: 0.05 }), tf: useVef({ a: '#6a90e0', b: '#38549c', tid: 5, hryf: 0.05 }), orv: useVef({ a: '#f0dccc', b: '#c8a290', tid: 5, hryf: 0.03, gljai: 0.5 }) }
  const M = useMemo(() => ({ thvag: new THREE.MeshPhysicalMaterial({ color: '#e8c440', transparent: true, opacity: 0.32, roughness: 0.6, clearcoat: 0, envMapIntensity: 0.15, side: THREE.DoubleSide, depthWrite: false }), stal: new THREE.MeshPhysicalMaterial({ color: '#c8d0d8', metalness: 0.75, roughness: 0.25, clearcoat: 0.6 }) }), [])
  const G = useMemo(() => {
    const boga = (k: number, d: number) => Array.from({ length: 61 }, (_, i) => { const w = lerp(-Math.PI / 2 + 0.13, Math.PI / 2, i / 60); return new THREE.Vector2(Math.cos(w) * (RX + d) * k, Math.sin(w) * (RY + d) * k) }), hals = (r: number) => [new THREE.Vector2(r, -3.05), new THREE.Vector2(r, -2.15)]
    const lina = (d: number, r: number) => [...hals(r), ...boga(1, d)], L = [lina(0, 0.2), lina(0.09, 0.27), lina(0.2, 0.33), lina(0.62, 0.55)]
    const lag = (i: number) => { const g = new THREE.ExtrudeGeometry(new THREE.Shape([...L[i], ...L[i + 1].slice().reverse()]), { depth: 0.05, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.03, bevelSegments: 3 }); return g }
    const leid = [V, H].map((c) => new THREE.TubeGeometry(c, 90, 0.13, 20))
    return { inni: new THREE.LatheGeometry(L[0], 90, Math.PI / 2, Math.PI), uti: new THREE.LatheGeometry(L[3], 90, Math.PI / 2, Math.PI), snid: [0, 1, 2].map(lag), vokvi: new THREE.LatheGeometry(boga(0.985, 0).map((p) => new THREE.Vector2(Math.max(0, p.x), Math.min(p.y, 0.95))), 70), leid, p: leid.map((g) => (g.attributes.position.array as Float32Array).slice()), kula: new THREE.SphereGeometry(1, 22, 16), grein: new THREE.CapsuleGeometry(1, 1.1, 6, 14).scale(1, 0.42, 1), greinar: vaxa(), hnudur: new THREE.IcosahedronGeometry(1, 3), blod: new THREE.SphereGeometry(1, 14, 10), lykkja: new THREE.TorusGeometry(0.17, 0.022, 10, 40, Math.PI * 1.5) }
  }, [])
  const L = useMemo(() => ({ g: new THREE.Color('#e8c440'), r: new THREE.Color('#c83024') }), []), D = useMemo(() => ({ m: new THREE.Matrix4(), s: new THREE.Vector3() }), []), INNV = useMemo(() => N(TH0, PH0), [])
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const t = T.current; M.thvag.color.copy(L.g).lerp(L.r, 0.75 * BL.current); M.thvag.opacity = lerp(0.3, 0.38, BL.current)
    if (taeki.current) { taeki.current.visible = SP.current > 0.03; taeki.current.position.y = lerp(-3.4, 0, mjuk(0, 1, SP.current)) } if (lykkja.current) lykkja.current.emissiveIntensity = 1.2 + 0.8 * Math.sin(t * 9)
    if (Math.abs(ST.current - sidV.current) > 0.004) { sidV.current = ST.current; const g = G.leid[0], o = g.attributes.position.array as Float32Array, v = g.attributes.normal.array as Float32Array, p = G.p[0]; for (let i = 0; i < o.length; i++) o[i] = p[i] + v[i] * 0.17 * ST.current * (0.8 + 0.2 * Math.sin(p[i - (i % 3) + 1] * 4)); g.attributes.position.needsUpdate = true }
  })
  const vex = (t: number, k: number) => mjuk(t * 0.75, t * 0.75 + 0.28, k), virk = stig || s
  const setja = (g: Grein, o: THREE.Object3D, t: number, i: number) => { const k = vex(g.t, g.a ? FL.current : KO.current); if (k < 0.02) return false; D.m.copy(g.m).decompose(o.position, o.quaternion, D.s); const x = AEXLI[g.a], b = P(x.th, x.ph); o.position.set(lerp(b[0], o.position.x, 0.25 + 0.75 * k), lerp(b[1], o.position.y, 0.25 + 0.75 * k) + 0.012 * Math.sin(t * 1.2 + i * 0.3), Math.min(lerp(b[2], o.position.z, 0.25 + 0.75 * k) + 0.3, 0.8)); o.scale.copy(D.s).multiplyScalar(k); return true }
  const [stofn, totur] = useMemo(() => [G.greinar.filter((g) => !g.tota), G.greinar.filter((g) => g.tota)], [G])
  return <group position={sima ? [0, 1.05, 0] : [1.05, 0.25, 0]} rotation={[0.08, -0.08, 0]} scale={sima ? 0.5 : 0.92}>
    <mesh geometry={G.inni} material={e.thekja} raycast={() => null} /><mesh geometry={G.uti} material={e.utan} raycast={() => null} />
    {[1, -1].map((h) => G.snid.map((g, i) => <mesh key={`${h}${i}`} geometry={g} material={[e.thekja, e.band, e.vodvi][i]} scale={[h, 1, 1]} raycast={() => null} />))}
    <mesh geometry={G.vokvi} material={M.thvag} scale={[1, 1, 0.1]} renderOrder={4} raycast={() => null} />
    {G.leid.map((g, i) => <mesh key={i} geometry={g} material={e.leidari} raycast={() => null} />)}
    {/* Frumur í þekjunni. Hluti þeirra breytist undan efnum í þvaginu. */}
    <Agnir n={300} litur="#fff" ljos={0.06} lita={(i, c) => { c.set(slembi(i, 1) < 0.42 * BR.current ? '#8a4a94' : '#f0c0b0') }} f={(i, _t, o) => { const th = Math.asin(lerp(-0.93, 0.96, slembi(i, 2))), ph = 0.06 + 3.02 * slembi(i, 3); o.position.set(...P(th, ph, 0.985)); o.scale.setScalar(slembi(i, 1) < 0.42 * BR.current ? 1.25 : 0.8) }}><sphereGeometry args={[0.055, 10, 8]} /></Agnir>
    <Agnir n={90} litur="#4a3a2a" ljos={0.1} f={(i, t, o) => { if (slembi(i, 4) > EF.current) return false; const h = i % 2, u = (slembi(i, 5) + t * 0.05) % 1, c = h ? V : H; if (u < 0.35) { c.getPointAt(u / 0.35, o.position); o.position.z += 0.2 } else { const v = (u - 0.35) / 0.65, q = P(-0.9 + 1.5 * slembi(i, 6), 0.25 + 2.7 * slembi(i, 7), lerp(0.45, 0.93, v)), b = c.getPointAt(1); o.position.set(lerp(b.x, q[0], mjuk(0, 0.6, v)), lerp(b.y, q[1], mjuk(0, 0.6, v)) + 0.05 * Math.sin(t + i), lerp(b.z, q[2], mjuk(0, 0.6, v)) + 0.1) } o.rotation.set(i, t + i, 0); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }}><icosahedronGeometry args={[0.055, 0]} /></Agnir>
    {/* Æxlin vaxa eins og kórall */}
    <Eintok n={stofn.length} geo={G.grein} efni={e.aexli} f={(i, o, t) => setja(stofn[i], o, t, i)} />
    <Eintok n={totur.length} geo={G.kula} efni={e.aexli} f={(i, o, t) => setja(totur[i], o, t, i)} />
    {/* Vöxtur í gegnum vegginn, séð á skurðfletinum */}
    <Eintok n={54} geo={G.hnudur} efni={e.innvoxtur} f={(i, o, t) => { const d = (i + 0.5) / 54, k = mjuk(d * 0.8, d * 0.8 + 0.2, INN.current); if (k < 0.03) return false; const dj = 0.78 * d ** 0.9, br = (slembi(i, 8) - 0.5) * (0.7 + 1.1 * Math.sin(Math.PI * Math.min(1, d * 1.1))), p = P(TH0, PH0); o.position.set(p[0] + INNV.x * dj - INNV.y * br, p[1] + INNV.y * dj + INNV.x * br * -1, 0.06 + 0.05 * slembi(i, 9)); o.rotation.set(i, i * 2, 0); o.scale.set(1, 1, 0.55).multiplyScalar((0.13 + 0.1 * slembi(i, 10)) * k * (1 + 0.03 * Math.sin(t * 1.6 + i))) }} />
    {/* Blóð úr æxlinu blandast þvaginu */}
    <Agnir n={90} litur="#d01c22" ljos={0.15} f={(i, t, o) => { if (slembi(i, 11) > BL.current) return false; const u = (slembi(i, 12) + t * 0.06) % 1, p = P(TH0, PH0, 0.72), w = slembi(i, 13) * 6.283; o.position.set(p[0] + 0.25 + 2.1 * u * (0.3 + 0.7 * slembi(i, 14)), p[1] + 0.35 * Math.sin(w) + (slembi(i, 15) - 0.75) * 1.5 * u + 0.12 * Math.sin(u * 9 + i), 0.15 + 0.25 * slembi(i, 16)); o.rotation.set(t + i, i, 0); o.scale.set(1, 1, 0.45).multiplyScalar(Math.min(1, u * 8, (1 - u) * 5)) }}><sphereGeometry args={[0.058, 12, 9]} /></Agnir>
    {/* Eitlar í mjaðmagrind */}
    <Eintok n={EITLAR.length} geo={G.kula} efni={e.eitill} f={(i, o) => { const k = 1 + 0.7 * EI.current * (i < 3 ? 1 : 0.35); o.position.set(...EITLAR[i]); o.rotation.z = i; o.scale.set(0.19 * k, 0.13 * k, 0.12 * k) }} />
    <Eintok n={30} geo={G.kula} efni={e.innvoxtur} f={(i, o) => { const j = i % 3, k = mjuk(slembi(i, 17) * 0.7, slembi(i, 17) * 0.7 + 0.3, EI.current); if (k < 0.03) return false; const w = i * 2.4; o.position.set(EITLAR[j][0] + 0.17 * Math.cos(w) * Math.sqrt(i / 30), EITLAR[j][1] + 0.13 * Math.sin(w) * Math.sqrt(i / 30), EITLAR[j][2] + 0.17); o.scale.setScalar(0.055 * k) }} />
    {/* Speglunartæki með rafmagnslykkju kemur upp þvagrásina */}
    <group ref={taeki}><group position={[0, -0.2, 0.05]} rotation={[0, 0, 0.62]}>
      <mesh position={[0, -0.12, 0]} material={M.stal} raycast={() => null}><cylinderGeometry args={[0.1, 0.1, 1.9, 24]} /></mesh><mesh position={[0.05, 0.98, 0]} material={M.stal} raycast={() => null}><cylinderGeometry args={[0.02, 0.02, 0.4, 10]} /></mesh>
      <mesh position={[0, 1.3, 0]} rotation={[0, 0, -0.8]} geometry={G.lykkja} raycast={() => null}><meshPhysicalMaterial ref={lykkja} color="#ffb060" emissive="#ff8a30" emissiveIntensity={1.4} /></mesh>
    </group><mesh position={[0, -2.25, 0.05]} rotation={[0, 0, 0]} material={M.stal} raycast={() => null}><cylinderGeometry args={[0.1, 0.1, 2.4, 24]} /></mesh></group>
    <Eintok n={34} geo={G.hnudur} efni={e.orv} f={(i, o) => { const k = mjuk(slembi(i, 18) * 0.6, slembi(i, 18) * 0.6 + 0.4, OR.current); if (k < 0.03) return false; const w = i * 2.4, r = 0.075 * Math.sqrt(i); o.position.set(...P(TH0 + (Math.sin(w) * r) / 1.4, Math.min(3.1, PH0 + (Math.cos(w) * r) / 1.6), 0.985)); o.scale.set(0.1, 0.1, 0.05).multiplyScalar(k) }} />
    {/* BCG í þvaginu og varnarfrumur sem koma út úr veggnum */}
    <Agnir n={70} litur="#58c08a" ljos={0.3} f={(i, t, o) => { if (slembi(i, 19) > BC.current) return false; const th = -0.8 + 1.25 * slembi(i, 20), ph = 0.3 + 2.6 * slembi(i, 21); o.position.set(...P(th, ph, lerp(0.5, 0.96, slembi(i, 22)))); o.position.y += 0.05 * Math.sin(t + i); o.position.z += 0.12; o.rotation.set(0, i, i * 2 + 0.3 * Math.sin(t + i)); o.scale.setScalar(0.12) }}><primitive object={sj.bakt} attach="geometry" /></Agnir>
    {(['neutrofill', 'eitilfruma'] as const).map((n, m) => <Eintok key={n} n={24} geo={bf[n]} efni={m ? e.tf : e.hv} f={(i, o, t) => { const q = i + 24 * m, k = mjuk(slembi(q, 23) * 0.7, slembi(q, 23) * 0.7 + 0.3, BC.current); if (k < 0.03) return false; const th = -0.85 + 1.2 * slembi(q, 24), ph = 0.35 + 2.5 * slembi(q, 25); o.position.set(...P(th, ph, lerp(1, 0.6 + 0.3 * slembi(q, 26), k))); o.position.x += 0.04 * Math.sin(t * 0.8 + i); o.position.z += 0.1; o.rotation.set(i, t * 0.2 + i, 0); o.scale.setScalar(0.15 * k) }} />)}
    <Merki position={stig === 1 && !s ? [0.2, 0.2, 0.5] : a.ko || a.or ? [P(TH0, PH0, a.inn > 0.5 ? 1.15 : 0.66)[0], P(TH0, PH0)[1] + 0.05, 0.5] : [-1.45, -1, 0.4]} hlid={sima ? 0 : a.inn > 0.5 ? 130 : a.ko || a.or ? 100 : 60} texti={a.merki} flokkur={`${sima || (stig === 1 && !s) ? '' : 'lina '}${virk ? 'fremst' : ''}`} />
    {!sima && <Merki position={[2.45, 0.35, 0.2]} hlid={36} texti="Vöðvi" flokkur="lina daufur" />}{!sima && <Merki position={[3.05, 1.9, -0.6]} hlid={-40} texti="Þvagleiðari" flokkur="lina daufur" />}
    {a.ei === 1 && <Merki position={[EITLAR[2][0], EITLAR[2][1] - (sima ? 0.6 : 0.2), 0.3]} hlid={sima ? 0 : 70} texti="Eitlar" flokkur={sima ? '' : 'lina'} />}{a.bc === 1 && <Merki position={[0.7, 0.55, 0.5]} texti="BCG-bakteríur" flokkur="daufur" />}
  </group>
}
