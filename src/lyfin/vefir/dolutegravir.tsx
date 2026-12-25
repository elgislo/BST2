import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { gull, Helix, useMjukt, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../sena'
import { type P3, lerp, OpinFruma } from './sameiginlegt/grunnur'

const VEIRA = '#8a6cf0', TOPPAR = gull(16)
/** Veirur í einni teikningu: hjúpur og yfirborðsprótein. stada skilar false ef veiran á ekki að sjást. */
function Veirur({ n, stada }: { n: number; stada: (i: number, t: number, o: THREE.Object3D) => boolean | void }) {
  const h = useMemo(() => new THREE.Object3D(), []), q = useMemo(() => new THREE.Vector3(), []), upp = useMemo(() => new THREE.Vector3(0, 1, 0), [])
  return <>
    <Agnir n={n} litur={VEIRA} ljos={0.15} f={stada}><sphereGeometry args={[0.3, 32, 24]} /></Agnir>
    <Agnir n={n * TOPPAR.length} litur="#c9b6ff" ljos={0.15} f={(i, t, o) => {
      const j = Math.floor(i / TOPPAR.length), p = TOPPAR[i % TOPPAR.length]; h.position.set(0, 0, 0); h.rotation.set(0, 0, 0); h.scale.setScalar(1); if (stada(j, t, h) === false) return false
      q.copy(p).applyEuler(h.rotation); o.position.copy(h.position).addScaledVector(q, 0.36 * h.scale.x); o.quaternion.setFromUnitVectors(upp, q); o.scale.copy(h.scale)
    }}><capsuleGeometry args={[0.035, 0.11, 6, 10]} /></Agnir>
  </>
}

/* ---------- Hringrás HIV í T-frumu ---------- */
const HR = 15, KJ: P3 = [1.35, -0.35, -0.45], KR = 1.75
/** Miðlína veiru-DNA á leið frá himnu að litningnum. k er staða á leiðinni, 0 til 1. */
const LEID = new THREE.CatmullRomCurve3(([[-3.2, 1.05, 0.55], [-2.4, 0.5, 0.65], [-1.3, 0.35, 0.7], [0.2, 0.2, 0.6], [1.3, 0.05, 0.75]] as P3[]).map((p) => new THREE.Vector3(...p)))
/** vixl: lyfið stöðvar víxlritann, svo DNA veirunnar verður aldrei fullbúið. */
export function Hringras({ lyf, vixl = false }: Senueigindi & { vixl?: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), T = useTimi(lyf), L = useMjukt(lyf ? 1 : 0, 1), kj = useVef({ a: '#8a62b8', b: '#4c2f7a', tid: 2, hryf: 0.02, gljai: 0.35, tvihlida: true }), skel = useMemo(() => new THREE.SphereGeometry(KR, 56, 40, Math.PI, Math.PI), []), v = useMemo(() => new THREE.Vector3(), [])
  /** Tími í hringrásinni. Ferlið endurtekur sig. */
  const s = () => T.current % HR, hlutfall = () => mjuk(3.1, 5, s()) * (lyf && vixl ? 0.28 : 1), fast = () => (lyf ? 0 : mjuk(8, 9, s()))
  const dna = (u: number, o: THREE.Vector3) => { const q = s(), k = lyf && vixl ? 0 : mjuk(4.6, 8, q); LEID.getPoint(Math.min(1, k), v); const rek = lyf && !vixl ? mjuk(8.2, 10, q) : 0, w = (u - 0.5) * 1.5; o.set(v.x + w * (1 - 0.35 * rek) + rek * 0.1 * Math.sin(q * 2), v.y + 0.1 * Math.sin(u * 7 + q * 2) * (1 - fast()) + rek * (0.75 + 0.1 * Math.sin(q * 1.4)), v.z + rek * 0.2) }
  const litningur = (u: number, o: THREE.Vector3) => { const w = (u - 0.5) * 2, f = fast(), bil = f * 0.78 * Math.sign(w || 1) * Math.min(1, Math.abs(w) * 30); o.set(KJ[0] - 0.05 + w * 1.15 * (1 - 0.5 * f) + bil * 0.9, KJ[1] + 0.4 - 0.55 * w * w - 0.0 * f, KJ[2] + 1.2) }
  return <group position={sima ? [0.2, 1.35, 0] : [0.75, 0.05, 0]} scale={sima ? 0.55 : 0.88}>
    <OpinFruma w={8.2} h={5.4} d={2.2} a="#2f6f94" b="#15384f" himna="#8fd0f0" />
    <mesh geometry={skel} material={kj} position={KJ} raycast={() => null} /><mesh position={KJ} material={kj} raycast={() => null}><torusGeometry args={[KR, 0.07, 14, 80]} /></mesh>
    <Helix f={litningur} n={96} snun={40} r={0.17} k={0.05} litir={['#5aa8ff', '#9cc8ff']} />
    <Helix f={dna} n={44} snun={17} r={0.17} k={0.052} litir={['#ff8a3c', '#ffc08a']} syna={(u) => u <= hlutfall() + 0.001 && s() > 3.1 && s() < HR - 0.6} />
    {/* Veiran kemur að himnunni og rennur saman við hana */}
    <Veirur n={1} stada={(_i, t, o) => { const q = s(), k = mjuk(0, 1.8, q); if (q > 2.7) return false; o.position.set(lerp(-6.6, -4.25, k), lerp(2.6, 1.25, k), 0.4); o.rotation.set(t * 0.4 * (1 - k), 0.4, 0); o.scale.setScalar(1.25 * (1 - mjuk(2.1, 2.7, q))) }} />
    {/* RNA losnar og er afritað */}
    <Helix einn f={(u, o) => { const k = mjuk(1.9, 3.1, s()); o.set(-4.1 + k * 0.9 + (u - 0.5) * 1.5, 1.2 - k * 0.15 + 0.17 * Math.sin(u * 11 + s() * 3), 0.55) }} n={36} snun={20} r={0.1} k={0.055} litir={['#ff5a6a', '#ff5a6a']} syna={(u) => s() > 1.9 && (lyf && vixl ? s() < HR - 0.6 : s() < 5) && u >= hlutfall()} />
    {/* Nýtt RNA veirunnar og nýjar veirur */}
    <Agnir n={60} litur="#ff5a6a" ljos={0.5} r={0.055} f={(i, _t, o) => { const q = s() - 9.2 - slembi(i, 580) * 3; if (lyf || q < 0 || q > 2.4) return false; const u = q / 2.4, x = 3.75, y = 1.9 - (i % 4) * 1.15; o.position.set(lerp(KJ[0] + (slembi(i, 581) - 0.5), x, u), lerp(KJ[1] + 0.3, y, u) + 0.2 * Math.sin(u * 6 + i), 0.75 + slembi(i, 582) * 0.2); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
    <Veirur n={8} stada={(i, t, o) => { const q = s() - 10.6 - (i % 4) * 0.45 - Math.floor(i / 4) * 1.5; if (lyf || q < 0) return false; const u = Math.min(1, q / 2.6); o.position.set(3.95 + u * (1.6 + slembi(i, 583) * 1.2), 1.9 - (i % 4) * 1.15 + u * (slembi(i, 584) - 0.5) * 0.8 + 0.05 * Math.sin(t * 2 + i), 0.5); o.rotation.set(t * 0.3 + i, i, 0); o.scale.setScalar(mjuk(0, 0.8, q) * (1 - mjuk(HR - 0.6, HR, s()))) }} />
    {/* Lyfið: laust í frumunni og á endum veiru-DNA */}
    <Agnir n={34} litur="#c8f04a" ljos={0.6} f={(i, t, o) => {
      if (L.current < 0.03) return false; if (i < 2) { if (s() < 5 || s() > HR - 0.6 || (vixl && i)) return false; dna(vixl ? 0.28 : i, o.position); o.position.z += 0.12; o.scale.setScalar(1.7 * mjuk(5, 6.2, s())); return }
      o.position.set((slembi(i, 585) - 0.5) * 7.4 + 0.2 * Math.sin(t * 0.6 + i), (slembi(i, 586) - 0.5) * 4.6 + 0.2 * Math.cos(t * 0.5 + i), 0.45 + slembi(i, 587) * 0.4); o.rotation.set(t + i, i, 0); o.scale.setScalar(L.current)
    }}><octahedronGeometry args={[0.085, 0]} /></Agnir>
    <Merki position={[-3.9, 1.75, 0.5]} hlid={-30} texti="HIV fer inn" flokkur="lina daufur" />
    <Merki position={[-2.4, 0.1, 0.8]} texti="RNA verður að DNA" flokkur="daufur" />
    <Merki position={[KJ[0], KJ[1] - 1.05, 1]} texti="Kjarni" flokkur="daufur" />
    <Merki position={lyf && vixl ? [-3.5, 1.15, 0.9] : lyf ? [KJ[0] + 0.3, 1.15, 0.9] : [KJ[0] + 0.1, 0.25, 0.9]} hlid={lyf && vixl ? 60 : 20} texti={lyf ? (vixl ? 'Afritunin stöðvast' : 'Festist ekki') : 'Límist í DNA frumunnar'} flokkur="lina fremst" />
    {!lyf && <Merki position={[4.7, -2.5, 0.5]} texti="Nýjar veirur" flokkur="" />}
  </group>
}

/* ---------- Blóðið: veirumagn og T-frumur ---------- */
const NTF = 13, NVE = 46, FAL = 2
export function Blodid({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.32), veggur = useVef({ a: '#c8565e', b: '#6e1f2a', tid: 2, hryf: 0.03, gljai: 0.4, tvihlida: true }), rond = useVef({ a: '#eaa09a', b: '#a8505a', tid: 3, hryf: 0.02, gljai: 0.4 })
  const g = useMemo(() => new THREE.CylinderGeometry(2.35, 2.35, 13, 72, 1, true, Math.PI / 2, Math.PI).rotateZ(Math.PI / 2).rotateX(Math.PI / 2 * 0), []), tf = useMemo(() => { const p = new THREE.SphereGeometry(0.54, 56, 40), a = p.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const k = 1 + 0.035 * Math.sin(v.x * 17 + 1) * Math.sin(v.y * 19) * Math.sin(v.z * 15 + 2); a.setXYZ(i, v.x * k, v.y * k, v.z * k) } p.computeVertexNormals(); return p }, [])
  const flaedi = (i: number, s: number, t: number, hradi: number, r: number, o: THREE.Object3D) => { const u = (slembi(i, s) + t * hradi) % 1, a = slembi(i, s + 1) * 6.283, q = r * Math.sqrt(slembi(i, s + 2)); o.position.set(lerp(-6, 6, u), Math.cos(a) * q, Math.sin(a) * q * 0.55 + 0.1); return Math.min(1, u * 12, (1 - u) * 12) }
  const tfruma = (i: number, t: number, o: THREE.Object3D) => { const lifir = i < 4 ? 1 : mjuk(0.15 + 0.7 * ((i - 4) / NTF), 0.35 + 0.7 * ((i - 4) / NTF), L.current); if (lifir < 0.02) return false; const k = flaedi(i, 590, t, 0.022, 1.45, o); o.position.x = lerp(-5.6, 5.6, ((i / NTF) + t * 0.022) % 1); o.rotation.set(t * 0.12 + i, i, 0); o.scale.setScalar(Math.min(k, lifir)) }
  return <group position={sima ? [0.2, 1.4, 0] : [0.8, 0.1, 0]} scale={sima ? 0.55 : 0.95}>
    <mesh geometry={g} material={veggur} raycast={() => null} />
    {[1, -1].map((m) => <mesh key={m} position={[0, m * 2.35, 0]} rotation={[0, 0, Math.PI / 2]} material={rond} raycast={() => null}><capsuleGeometry args={[0.13, 13, 10, 24]} /></mesh>)}
    <Agnir n={46} litur="#c8262c" ljos={0.12} f={(i, t, o) => { const k = flaedi(i, 594, t, 0.03, 1.95, o); o.position.z -= 0.75; o.rotation.set(t * 0.4 + i, i, i * 2); o.scale.setScalar(k) }}><torusGeometry args={[0.2, 0.12, 14, 28]} /></Agnir>
    <Agnir n={NTF} litur="#6fc4f0" ljos={0.08} f={tfruma}><primitive object={tf} attach="geometry" /></Agnir>
    {/* Veirur í blóðinu */}
    <Veirur n={NVE} stada={(i, t, o) => { const lifir = 1 - mjuk(0.05 + 0.6 * (i / NVE), 0.25 + 0.6 * (i / NVE), L.current); if (lifir < 0.02) return false; const k = flaedi(i, 600, t, 0.035, 1.9, o); o.position.z += 0.45; o.rotation.set(t * 0.4 + i, i, 0); o.scale.setScalar(0.62 * k * lifir) }} />
    {/* Falið veiru-DNA í tveimur frumum */}
    {Array.from({ length: FAL }, (_, i) => <Falid key={i} i={i * 2} tfruma={tfruma} L={L} />)}
    {lyf && <Agnir n={30} litur="#c8f04a" ljos={0.6} f={(i, t, o) => { const k = flaedi(i, 606, t, 0.04, 1.9, o); o.position.z += 0.6; o.rotation.set(t + i, i, 0); o.scale.setScalar(k * L.current) }}><octahedronGeometry args={[0.085, 0]} /></Agnir>}
    <Merki position={[-2.6, 2.75, 0.3]} texti={lyf ? 'Veiran mælist ekki lengur' : 'Mikið af HIV í blóði'} flokkur={lyf ? 'fremst' : ''} />
    <Merki position={[2.6, 2.75, 0.3]} texti={lyf ? 'T-frumum fjölgar' : 'Fáar T-frumur'} flokkur={lyf ? 'fremst' : ''} />
    <Merki position={[0, -2.85, 0.3]} texti={lyf ? 'Veiru-DNA felur sig í sumum T-frumum' : 'Æð'} flokkur="daufur" />
  </group>
}
function Falid({ i, tfruma, L }: { i: number; tfruma: (i: number, t: number, o: THREE.Object3D) => boolean | void; L: React.RefObject<number> }) {
  const h = useMemo(() => new THREE.Object3D(), []), t = useRef(0); useFrame((_, dt) => { t.current += Math.min(dt, 0.05); tfruma(i, t.current, h) })
  return <Agnir n={26} litur="#ff8a3c" ljos={0.7} r={0.045} f={(j, _t, o) => { if (L.current < 0.5) return false; const u = j / 25, w = u * 9; o.position.set(h.position.x + (u - 0.5) * 0.6, h.position.y + 0.1 * Math.cos(w) * (j % 2 ? 1 : -1), h.position.z + 0.56); o.scale.setScalar(h.scale.x * mjuk(0.5, 0.9, L.current)) }} />
}
