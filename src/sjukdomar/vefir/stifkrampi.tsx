import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok, efni } from '../../stodkerfi/sameiginlegt/Eintok'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Handleggur, hondin } from './sameiginlegt/armur'
import { Gluggi, hnudur, hreint, mjoslanga } from './sameiginlegt/gluggi'

/** ba: bakteríur í sári. ei: laust eitur í sári. up: eitur á leið upp taugina. he: hömlunin sem er eftir. sf: stífleiki. kr: krampaköst. mo: mótefni. ro: róandi lyf. */
const STIG = [
  { ba: 0, ei: 0, up: 0, he: 1, sf: 0, kr: 0, mo: 0, ro: 0, mae: 'Hemillinn virkar', arm: 'Annar vöðvinn slakar á', sar: 'Heil húð', gl: 'Glýsín hemur frumuna' },
  { ba: 1, ei: 0.45, up: 0, he: 1, sf: 0, kr: 0, mo: 0, ro: 0, mae: 'Hemillinn virkar enn', arm: 'Vöðvarnir eru eðlilegir', sar: 'Bakterían vaknar í sárinu', gl: 'Glýsín hemur frumuna' },
  { ba: 1, ei: 1, up: 1, he: 0.7, sf: 0.12, kr: 0, mo: 0, ro: 0, mae: 'Eitrið nær til mænunnar', arm: 'Eitrið fer upp taugina', sar: 'Bakterían losar eitur', gl: 'Eitrið klippir fyrstu próteinin' },
  { ba: 1, ei: 1, up: 1, he: 0.3, sf: 0.65, kr: 0.12, mo: 0, ro: 0, mae: 'Hemillinn dofnar', arm: 'Báðir vöðvar spennast', sar: 'Bakterían losar eitur', gl: 'Fáar blöðrur tæmast' },
  { ba: 1, ei: 1, up: 1, he: 0, sf: 0.8, kr: 1, mo: 0, ro: 0, mae: 'Enginn hemill eftir', arm: 'Krampakast', sar: 'Bakterían losar eitur', gl: 'Ekkert glýsín losnar' },
  { ba: 0.04, ei: 0.05, up: 0, he: 0, sf: 0.8, kr: 0.9, mo: 0, ro: 0, mae: 'Eitrið inni situr eftir', arm: 'Köstin halda áfram', sar: 'Sárið er hreint', gl: 'Ekkert glýsín losnar' },
  { ba: 0.3, ei: 0.7, up: 0, he: 0.25, sf: 0.65, kr: 0.6, mo: 1, ro: 0, mae: 'Ekkert nýtt eitur berst', arm: 'Versnar síður', sar: 'Mótefni binda eitrið', gl: 'Skaðinn hér er orðinn' },
  { ba: 0.04, ei: 0.05, up: 0, he: 0, sf: 0.15, kr: 0.1, mo: 0, ro: 1, mae: 'Hreyfifrumurnar róast', arm: 'Vöðvarnir slakna', sar: 'Sárið er hreint', gl: 'Meira klóríð fer inn' },
  { ba: 0.6, ei: 0.55, up: 0, he: 1, sf: 0, kr: 0, mo: 1, ro: 0, mae: 'Hemillinn virkar', arm: 'Vöðvarnir eru eðlilegir', sar: 'Mótefni eru tilbúin', gl: 'Glýsín hemur frumuna' },
]
const kr = (p: P3[]) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)), false, 'centripetal')
/* Mænan er skorin þvert. Framhornin snúa niður. */
const MC: P3 = [-1.95, 1.5, 0], TF: P3 = [-0.95, 1.28, 0.3], BF: P3 = [-1.03, 0.76, 0.3], IF: P3 = [-1.36, 1.06, 0.32], AX = 1.75, AY = -0.72, AS = 0.78
const NB = kr([BF, [-0.5, 0.5, 0.34], [0.2, 0.62, 0.4], [0.9, 0.78, 0.42], [1.36, 0.42, 0.42]]), NT = kr([TF, [-0.35, 1.46, 0.34], [0.6, 1.86, 0.36], [1.5, 1.8, 0.36], [2.02, 1.15, 0.36], [2.06, 0.5, 0.34]]), NO = kr([[1.36, 0.42, 0.42], [1.3, -0.1, 0.46], [1.42, -0.62, 0.46]])
function maenuform() {
  const hv = new THREE.Shape(), n = 90; for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2, s = Math.sin(a), c = Math.cos(a), k = 1 - 0.16 * Math.exp(-((c / 0.09) ** 2)) * (s < 0 ? 1.35 : 0.7), x = c * 1.78 * k, y = s * 1.42 * k; if (i) hv.lineTo(x, y); else hv.moveTo(x, y) }
  const g = new THREE.Shape(), h: [number, number][] = [[0, 0.17], [0.3, 0.24], [0.55, 0.62], [0.72, 1.02], [0.93, 0.98], [0.88, 0.5], [0.84, 0.1], [1.18, -0.22], [1.26, -0.66], [0.96, -0.94], [0.62, -0.72], [0.36, -0.26], [0, -0.17]]
  const k = new THREE.SplineCurve([...h, ...h.slice(1, -1).reverse().map(([x, y]) => [-x, y])].map(([x, y]) => new THREE.Vector2(x, y))); k.getPoints(120).forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)))
  const o = new THREE.Path(); o.absarc(0, 0, 0.07, 0, Math.PI * 2, true); g.holes.push(o)
  const f = { bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 5, curveSegments: 20 }
  return { hvitt: new THREE.ExtrudeGeometry(hv, { ...f, depth: 1.1 }), gratt: new THREE.ExtrudeGeometry(g, { ...f, depth: 0.2, bevelSize: 0.03, bevelThickness: 0.03 }) }
}
const NP = 130, NV = 12, KAST = 5.2
/** Krampakast: byrjar snöggt, varir í rúmar tvær sekúndur og fjarar út. */
const kast = (t: number) => { const q = t % KAST; return mjuk(0.9, 1.05, q) * mjuk(3.7, 3.1, q) }
/** Blaðra i í taugaendanum: staður við himnuna og í hvíld. */
const BLX = (i: number) => -0.42 + (i % 6) * 0.168, BLH = (i: number): [number, number] => [-0.4 + (i % 6) * 0.16 + 0.05 * Math.sin(i * 5), 0.4 + 0.2 * Math.floor(i / 6) + 0.03 * Math.cos(i * 3)]

/** Mæna, tvær hreyfitaugar og handleggur. Eitrið fer úr sárinu upp taugina og slekkur á hömlunarfrumunni. */
export function Stifur({ s, stig }: Senueigindi) {
  const n = s === 1 && stig === 1 ? 4 : stig, a = STIG[n], sima = useThree((q) => q.size.width < q.size.height), virk = stig || s
  const BA = useMjukt(a.ba, 0.8), EI = useMjukt(a.ei, 0.8), UP = useMjukt(a.up, 0.9), HE = useMjukt(a.he, 0.9), SF = useMjukt(a.sf, 1), KR = useMjukt(a.kr, 1.2), MO = useMjukt(a.mo, 1), RO = useMjukt(a.ro, 1)
  const T = useRef(0), stada = useRef({ phi: 80, beygir: 0, rettir: 0 }), saga = useRef({ b: new Float32Array(NP), r: new Float32Array(NP), t: 0, i: 0 }), taug = useRef<THREE.Mesh>(null), tengi = useRef<THREE.Mesh>(null), h = useMemo(() => new THREE.Vector3(), []), v = useMemo(() => new THREE.Vector3(), []), hond = useMemo(() => new THREE.Vector3(), []), upp = useMemo(() => new THREE.Vector3(0, 1, 0), [])
  const hv = useVef({ a: '#b8a48e', b: '#84705e', tid: 2, hryf: 0.012, gljai: 0.3 }), gr = useVef({ a: '#9a6278', b: '#64384e', tid: 3, hryf: 0.012, gljai: 0.3 }), beyg = useVef({ a: '#d8782c', b: '#94440e', tid: 3, hryf: 0.01, gljai: 0.5 }), rett = useVef({ a: '#3f86c8', b: '#1c4c80', tid: 3, hryf: 0.01, gljai: 0.5 }), hem = useVef({ a: '#3f9a64', b: '#1c5a36', tid: 3, hryf: 0.01, gljai: 0.5 }), hold = useVef({ a: '#a84a40', b: '#6a221e', tid: 4, hryf: 0.03, gljai: 0.5 }), hud = useVef({ a: '#c48a70', b: '#94604a', tid: 5, hryf: 0.02, gljai: 0.3 })
  const M = useMemo(() => ({
    eitur: efni('#b8c81c', { emissiveIntensity: 0.45 }), bakt: efni('#7a5ab8', { emissiveIntensity: 0.15 }), mot: efni('#58b4e8', { emissiveIntensity: 0.25 }), gly: efni('#4a9cf0', { emissiveIntensity: 0.45 }), pinni: efni('#d84890', { emissiveIntensity: 0.25 }), vidt: efni('#5a5ac8', { emissiveIntensity: 0.15 }), klor: efni('#6ad8c8', { emissiveIntensity: 0.4 }), bod: efni('#ffd86a', { emissiveIntensity: 1.1 }), tre: efni('#6a4424', { roughness: 0.9, clearcoat: 0 }), mold: efni('#3e2a1c', { roughness: 1, clearcoat: 0 }),
    endi: new THREE.MeshPhysicalMaterial({ color: '#2c8a52', transparent: true, opacity: 0.42, roughness: 0.35, clearcoat: 0.6, envMapIntensity: 0.4, depthWrite: false }), bladra: new THREE.MeshPhysicalMaterial({ color: '#a8d8b8', transparent: true, opacity: 0.45, roughness: 0.3, envMapIntensity: 0.4, depthWrite: false }), skjar: new THREE.MeshPhysicalMaterial({ color: '#141b26', roughness: 0.9, envMapIntensity: 0.3 }), rammi: new THREE.MeshPhysicalMaterial({ color: '#8a96a8', metalness: 0.3, roughness: 0.45, envMapIntensity: 0.4 }), net: new THREE.MeshBasicMaterial({ color: '#2c3a4c' }), lb: new THREE.MeshBasicMaterial({ color: '#ff9a4a', side: THREE.DoubleSide }), lr: new THREE.MeshBasicMaterial({ color: '#5aa8ff', side: THREE.DoubleSide }), tengi: new THREE.MeshBasicMaterial({ color: '#8a96a8', transparent: true, opacity: 0.6 }),
  }), [])
  const G = useMemo(() => {
    const bord = () => { const g = new THREE.BufferGeometry(), ix: number[] = []; for (let i = 0; i < NP - 1; i++) { const k = i * 2; ix.push(k, k + 2, k + 1, k + 1, k + 2, k + 3) } g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NP * 6), 3)); g.setIndex(ix); return g }
    const arm = (w: number, x: number, y: number) => new THREE.CapsuleGeometry(0.016, 0.06, 4, 8).rotateZ(w).translate(x, y, 0)
    const grein = (p: P3[], r: number, r2 = r) => mjoslanga(kr(p), 30, (u) => lerp(r, r2, u), 10)
    return {
      ...maenuform(), nb: mjoslanga(NB, 60, () => 0.052, 12), nt: mjoslanga(NT, 70, () => 0.052, 12), no: mjoslanga(NO, 30, () => 0.045, 10), strik: new THREE.CylinderGeometry(1, 1, 1, 12), kula: new THREE.SphereGeometry(1, 24, 18), sma: new THREE.SphereGeometry(1, 12, 9),
      ib: grein([IF, [-1.24, 0.86, 0.36], BF], 0.034, 0.024), it: grein([IF, [-1.2, 1.24, 0.36], TF], 0.034, 0.024),
      ang: ([[BF, 0.6, -0.9], [BF, -0.5, -0.8], [TF, 0.5, 0.9], [TF, -0.35, 1]] as [P3, number, number][]).map(([c, x, y]) => grein([c, [c[0] + x * 0.16, c[1] + y * 0.12, c[2]], [c[0] + x * 0.26, c[1] + y * 0.26, c[2] - 0.02]], 0.04, 0.012)),
      bakt: mergeGeometries([hreint(new THREE.CapsuleGeometry(0.022, 0.15, 5, 10)), hreint(new THREE.SphereGeometry(0.042, 14, 10).translate(0, 0.11, 0))]), mot: mergeGeometries([arm(0, 0, -0.045), arm(0.75, -0.032, 0.03), arm(-0.75, 0.032, 0.03)]), hnudur: hnudur(3), flis: new THREE.CylinderGeometry(0.025, 0.07, 0.95, 6), pinni: new THREE.CapsuleGeometry(0.013, 0.05, 4, 8), vidt: new THREE.CylinderGeometry(0.035, 0.028, 0.11, 10), rammi: new RoundedBoxGeometry(1.98, 1.16, 0.08, 4, 0.05), skjar: new THREE.PlaneGeometry(1.86, 1.04), lina: new THREE.PlaneGeometry(1.86, 0.008), pb: bord(), pr: bord(),
    }
  }, [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), S = stada.current, q = saga.current; T.current += dt
    const t = T.current, w = t * 1.15, k = kast(t) * KR.current, sf = SF.current, hb = 0.1 + 0.7 * Math.max(0, Math.cos(w)), hr2 = 0.1 + 0.7 * Math.max(0, -Math.cos(w))
    S.beygir = Math.min(1, lerp(hb, 0.42, sf) + 0.62 * k); S.rettir = Math.min(1, lerp(hr2, 0.42, sf) + 0.62 * k); S.phi = lerp(78 + 30 * Math.sin(w), 96, Math.min(1, sf * 1.15)) + 1.7 * k * Math.sin(t * 41)
    // Höndin í hnitum senunnar
    hondin(S.phi, h); hond.set(AX - h.z * AS, AY + h.y * AS, 0.4)
    if (taug.current) { v.set(1.42, -0.62, 0.46).sub(hond); const l = v.length(); taug.current.position.copy(hond).addScaledVector(v, 0.5); taug.current.quaternion.setFromUnitVectors(upp, v.normalize()); taug.current.scale.set(0.036, l, 0.036) }
    if (tengi.current) { v.set(-1.98, -1.34, 0.2).sub(hond); const l = v.length(); tengi.current.position.copy(hond).addScaledVector(v, 0.5); tengi.current.quaternion.setFromUnitVectors(upp, v.normalize()); tengi.current.scale.set(0.012, l, 0.012) }
    // Vöðvarit: hver tala er styrkur á einum tímapunkti og ritið færist til vinstri
    q.t += dt; while (q.t > 0.028) { q.t -= 0.028; q.i++; q.b.copyWithin(0, 1); q.r.copyWithin(0, 1); q.b[NP - 1] = (slembi(q.i, 61) - 0.5) * 2 * Math.max(0.02, S.beygir - 0.1); q.r[NP - 1] = (slembi(q.i, 62) - 0.5) * 2 * Math.max(0.02, S.rettir - 0.1) }
    ;([[G.pb, q.b, 0.26], [G.pr, q.r, -0.26]] as [THREE.BufferGeometry, Float32Array, number][]).forEach(([g, d, y0]) => { const P = g.attributes.position; for (let i = 0; i < NP; i++) { const x = lerp(-0.91, 0.91, i / (NP - 1)), y = y0 + d[i] * 0.25, l = 0.012 + 0.35 * Math.abs(d[i] - d[Math.max(0, i - 1)]) * 0.1; P.setXYZ(i * 2, x, y - l, 0); P.setXYZ(i * 2 + 1, x, y + l, 0) } P.needsUpdate = true })
  })
  const jadar = (q: number, k = 10) => Math.min(1, q * k, (1 - q) * k), klippt = (i: number) => mjuk((i + 0.6) / NV - 0.06, (i + 0.6) / NV + 0.06, 1 - HE.current)
  /** Leið eitursins: úr hendinni upp að olnboga, upp handlegginn og eftir tauginni inn í mænuna að hömlunarfrumunni. */
  const eiturleid = (q: number, o: THREE.Object3D) => { if (q < 0.3) o.position.copy(hond).lerp(v.set(1.42, -0.62, 0.46), q / 0.3); else if (q < 0.45) { NO.getPointAt(1 - (q - 0.3) / 0.15, v); o.position.copy(v) } else if (q < 0.85) { NB.getPointAt(1 - (q - 0.45) / 0.4, v); o.position.copy(v) } else { v.set(...BF); o.position.set(...IF).lerp(v, 1 - (q - 0.85) / 0.15) } o.position.z += 0.07 }
  const bod = (kv: THREE.Curve<THREE.Vector3>, m: 'beygir' | 'rettir') => (i: number, o: THREE.Object3D, t: number) => { if ((i + 0.5) / 12 > stada.current[m]) return false; const q = (slembi(i, m === 'beygir' ? 71 : 72) + t * 0.75) % 1; kv.getPointAt(q, v); o.position.set(v.x, v.y, v.z + 0.05); o.scale.setScalar(0.046 * jadar(q)) }
  return <>
    <group position={sima ? [0.42, 1.1, 0] : [-0.12, 0.05, 0]} scale={sima ? 0.6 : 0.97}>
      <group position={MC}><mesh geometry={G.hvitt} material={hv} position={[0, 0, -1.1]} raycast={() => null} /><mesh geometry={G.gratt} material={gr} raycast={() => null} /></group>
      <mesh geometry={G.nb} material={beyg} raycast={() => null} /><mesh geometry={G.no} material={beyg} raycast={() => null} /><mesh ref={taug} geometry={G.strik} material={beyg} raycast={() => null} /><mesh geometry={G.nt} material={rett} raycast={() => null} />
      <mesh geometry={G.ib} material={hem} raycast={() => null} /><mesh geometry={G.it} material={hem} raycast={() => null} />{G.ang.map((g, i) => <mesh key={i} geometry={g} material={i < 2 ? beyg : rett} raycast={() => null} />)}
      <mesh geometry={G.kula} material={beyg} position={BF} scale={0.125} raycast={() => null} /><mesh geometry={G.kula} material={rett} position={TF} scale={0.125} raycast={() => null} /><mesh geometry={G.kula} material={hem} position={IF} scale={0.115} raycast={() => null} />
      {/* Hömlunarboð til beggja hreyfifrumna */}
      <Eintok n={16} geo={G.sma} efni={M.gly} f={(i, o, t) => { if (slembi(i, 81) > HE.current) return false; const q = (slembi(i, 82) + t * 0.6) % 1, m = i % 2 ? BF : TF; o.position.set(lerp(IF[0], m[0], q), lerp(IF[1], m[1], q) + (i % 2 ? -0.05 : 0.05) * Math.sin(q * 3.14), 0.44); o.scale.setScalar(0.034 * jadar(q)) }} />
      <Eintok n={12} geo={G.sma} efni={M.bod} f={bod(NB, 'beygir')} /><Eintok n={12} geo={G.sma} efni={M.bod} f={bod(NT, 'rettir')} />
      <group position={[AX, AY, 0]} rotation={[0, -Math.PI / 2, 0]} scale={AS}><Handleggur stada={stada} /></group>
      <Eintok n={34} geo={G.sma} efni={M.eitur} f={(i, o, t) => { if (slembi(i, 91) > UP.current) return false; const q = (slembi(i, 92) + t * 0.07) % 1; eiturleid(q, o); o.scale.setScalar(0.05 * jadar(q, 14)) }} />
      <Eintok n={9} geo={G.sma} efni={M.eitur} f={(i, o, t) => { const k = 1 - HE.current; if ((i + 0.5) / 9 > k) return false; const w = i * 2.4 + t * 0.4; o.position.set(IF[0] + Math.cos(w) * 0.15, IF[1] + Math.sin(w) * 0.15, 0.4); o.scale.setScalar(0.036) }} />
      {/* Sárið */}
      <mesh ref={tengi} geometry={G.strik} material={M.tengi} raycast={() => null} />
      <Gluggi p={[-2.72, -1.72, 0.1]} k={0.98} sima={sima} botn="#4a1c1a">
        <Eintok n={9} geo={G.hnudur} efni={hold} kyrr f={(i, o) => { const w = i * 0.7 + 0.35; o.position.set(Math.cos(w) * 0.66, Math.sin(w) * 0.66, -0.12); o.scale.set(0.27, 0.25, 0.14) }} />
        <Eintok n={1} geo={G.hnudur} efni={hud} f={(_, o) => { const k = 1 - mjuk(0.02, 0.3, Math.max(BA.current, EI.current)); if (k < 0.02) return false; o.position.set(0, 0, -0.05); o.scale.set(0.84 * k, 0.84 * k, 0.12) }} />
        <Eintok n={1} geo={G.flis} efni={M.tre} f={(_, o) => { const k = mjuk(0.05, 0.25, BA.current); if (k < 0.02) return false; o.position.set(0.3, 0.32, 0.12); o.rotation.z = -0.8; o.scale.setScalar(k) }} />
        <Eintok n={12} geo={G.hnudur} efni={M.mold} f={(i, o) => { const k = mjuk(0.05, 0.3, BA.current); if (k < 0.02) return false; o.position.set((slembi(i, 101) - 0.35) * 0.9, (slembi(i, 102) - 0.35) * 0.8, 0); o.scale.setScalar((0.025 + 0.04 * slembi(i, 103)) * k) }} />
        <Eintok n={22} geo={G.bakt} efni={M.bakt} f={(i, o, t) => { if ((i + 0.5) / 22 > BA.current) return false; const w = slembi(i, 111) * 6.28, r = 0.62 * Math.sqrt(slembi(i, 112)); o.position.set(Math.cos(w) * r + 0.02 * Math.sin(t + i), Math.sin(w) * r, 0.1); o.rotation.z = slembi(i, 113) * 6.28 + 0.15 * Math.sin(t * 0.8 + i); o.scale.setScalar(1.15) }} />
        <Eintok n={36} geo={G.sma} efni={M.eitur} f={(i, o, t) => { if ((i + 0.5) / 36 > EI.current) return false; const q = (slembi(i, 121) + t * 0.16) % 1, w = slembi(i, 122) * 6.28, r = lerp(0.1, 0.78, q) * (1 - 0.25 * MO.current); o.position.set(Math.cos(w) * r, Math.sin(w) * r, 0.17); o.scale.setScalar(0.03 * jadar(q)) }} />
        <Eintok n={36} geo={G.mot} efni={M.mot} f={(i, o, t) => { const k = MO.current; if ((i + 0.5) / 36 > EI.current || k < 0.03) return false; const q = (slembi(i, 121) + t * 0.16) % 1, w = slembi(i, 122) * 6.28, r = lerp(0.1, 0.78, q) * (1 - 0.25 * k); o.position.set(Math.cos(w) * r, Math.sin(w) * r - 0.085, 0.18); o.scale.setScalar(1.1 * jadar(q) * k) }} />
      </Gluggi>
      <Merki position={[-1.95, 3.1, 0.3]} texti={a.mae} flokkur={virk ? 'fremst' : ''} />
      <Merki position={[1.7, -1.62, 0.4]} texti={a.arm} flokkur={virk ? '' : 'daufur'} />
      <Merki position={[-2.72, -2.92, 0.3]} texti={a.sar} flokkur={virk ? '' : 'daufur'} />
      {!sima && <Merki position={[-1.44, 1.1, 0.45]} hlid={-46} texti="Hömlunarfruma" flokkur="lina daufur" />}
    </group>
    {/* Taugamótin þar sem hömlunarfruman stillir hreyfitaugina */}
    <Gluggi p={sima ? [-0.88, -2.35, 0] : [3.98, 0.95, 0]} k={sima ? 0.9 : 1.2} sima={sima} botn="#1c2230">
      <mesh geometry={G.kula} material={M.endi} position={[0, 0.46, 0]} scale={[0.66, 0.42, 0.1]} renderOrder={2} raycast={() => null} />
      <mesh geometry={G.kula} material={beyg} position={[0, -0.62, -0.02]} scale={[0.6, 0.22, 0.1]} raycast={() => null} />
      <Eintok n={7} geo={G.vidt} efni={M.vidt} kyrr f={(i, o) => { const x = -0.42 + i * 0.14; o.position.set(x, -0.62 + 0.22 * Math.sqrt(1 - (x / 0.6) ** 2) + 0.01, 0.08) }} />
      <Eintok n={NV} geo={G.sma} efni={M.bladra} rod={3} f={(i, o, t) => { const c = klippt(i), q = (i / NV + t * 0.16) % 1, [hx, hy] = BLH(i), nid = mjuk(0.15, 0.5, q), farin = mjuk(0.6, 0.72, q), kem = mjuk(0, 0.12, q), k = c > 0.5 ? 1 : (1 - farin) * kem; o.position.set(lerp(hx, BLX(i), c > 0.5 ? 0.9 : nid), c > 0.5 ? 0.2 + 0.16 * Math.floor(i / 6) + 0.01 * Math.sin(t * 2 + i) : lerp(hy, 0.13, nid), 0.09); o.scale.setScalar(0.075 * k) }} />
      <Eintok n={NV * 5} geo={G.sma} efni={M.gly} f={(i, o, t) => { const b = i % NV, j = Math.floor(i / NV), c = klippt(b), q = (b / NV + t * 0.16) % 1, [hx, hy] = BLH(b), w = j * 1.257, nid = mjuk(0.15, 0.5, q), los = mjuk(0.62, 0.95, q), x = lerp(hx, BLX(b), c > 0.5 ? 0.9 : nid) + Math.cos(w) * 0.035, y = (c > 0.5 ? 0.2 + 0.16 * Math.floor(b / 6) : lerp(hy, 0.13, nid)) + Math.sin(w) * 0.035; o.position.set(c > 0.5 ? x : x + Math.cos(w) * 0.12 * los, c > 0.5 ? y : lerp(y, -0.36, los), 0.12); o.scale.setScalar(0.017 * (c > 0.5 ? 1 : jadar(q, 9))) }} />
      {/* Synaptobrevin á blöðrunum. Eitrið klippir það af */}
      <Eintok n={NV * 2} geo={G.pinni} efni={M.pinni} f={(i, o, t) => { const b = i % NV, sd = i < NV ? -1 : 1, c = klippt(b), q = (b / NV + t * 0.16) % 1, [hx, hy] = BLH(b), nid = mjuk(0.15, 0.5, q); if (c > 0.5) { const w = slembi(i, 131) * 6.28 + t * 0.25; o.position.set(BLX(b) + 0.05 * Math.cos(w), 0.5 + 0.22 * slembi(i, 132) + 0.03 * Math.sin(w), 0.13); o.rotation.z = w; return } if (q > 0.68) return false; o.position.set(lerp(hx, BLX(b), nid) + sd * 0.04, lerp(hy, 0.13, nid) - 0.075, 0.12); o.rotation.z = sd * 0.35; o.scale.setScalar(mjuk(0, 0.12, q)) }} />
      <Eintok n={8} geo={G.sma} efni={M.eitur} f={(i, o, t) => { if ((i + 0.5) / 8 > 1 - HE.current) return false; const w = t * 0.6 + i * 2.1; o.position.set(-0.42 + i * 0.12 + 0.04 * Math.cos(w), 0.3 + 0.1 * Math.sin(w * 1.3 + i), 0.16); o.scale.setScalar(0.034) }} />
      {/* Klóríð inn í hreyfitaugina þegar lyfið styrkir GABA */}
      <Eintok n={30} geo={G.sma} efni={M.klor} f={(i, o, t) => { if (slembi(i, 141) > RO.current) return false; const q = (slembi(i, 142) + t * 0.45) % 1, r = Math.floor(slembi(i, 143) * 7), x = -0.42 + r * 0.14; o.position.set(x + 0.02 * Math.sin(t * 3 + i), lerp(-0.12, -0.68, q), 0.16); o.scale.setScalar(0.02 * jadar(q)) }} />
    </Gluggi>
    <Merki position={sima ? [-0.88, -3.45, 0.2] : [3.98, 2.35, 0.2]} texti={a.gl} flokkur={virk ? '' : 'daufur'} />
    <group position={sima ? [1.02, -2.25, 0] : [3.98, -1.95, 0]} scale={sima ? 0.8 : 1.15} rotation={[0, sima ? 0 : -0.15, 0]}>
      <mesh geometry={G.rammi} material={M.rammi} position={[0, 0, -0.05]} raycast={() => null} /><mesh geometry={G.skjar} material={M.skjar} position={[0, 0, 0]} raycast={() => null} />{[0.26, -0.26].map((y) => <mesh key={y} geometry={G.lina} material={M.net} position={[0, y, 0.004]} raycast={() => null} />)}
      <mesh geometry={G.pb} material={M.lb} position={[0, 0, 0.012]} frustumCulled={false} raycast={() => null} /><mesh geometry={G.pr} material={M.lr} position={[0, 0, 0.012]} frustumCulled={false} raycast={() => null} />
    </group>
    <Merki position={sima ? [1.02, -3.02, 0.2] : [3.98, -2.88, 0.2]} texti={a.kr > 0.5 ? 'Báðir vöðvar í einu' : a.sf > 0.5 ? 'Engin hvíld á milli' : a.ro ? 'Lítil spenna' : 'Vöðvarnir skiptast á'} flokkur={virk ? '' : 'daufur'} />
  </>
}
