import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useProtein } from '../../melting/EnsimSenur'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Hlutaeigindi, Senueigindi } from '../sena'
import { lerp, type P3 } from './sameiginlegt/grunnur'
import { Fitulag } from './sameiginlegt/himna'
import { iHimnu, Lidur, useSkemmd } from './sameiginlegt/lidur'

const LYF = '#6fc4ff', TNF = '#ff5f7e', BODIN = '#ffd070'

/* ---------- Hnúinn: mótefnin tína TNF upp úr liðhimnunni ---------- */
export function Hnui({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), b = useMjukt(lyf ? 0.2 : 1, 0.6), e = useSkemmd(!lyf), L = useMjukt(lyf ? 1 : 0, 0.7), mot = useProtein('motefni')
  return <group position={sima ? [0, 0.95, 0] : [0.75, 0.1, 0]} rotation={[0.12, -0.18, 0]} scale={sima ? 0.52 : 1.05}>
    <Lidur b={b} e={e} bod={TNF}>
      <Agnir n={26} litur={LYF} ljos={0.35} f={(i, t, o) => { if (L.current < 0.05) return false; const s = i % 2 ? 1 : -1, p = iHimnu(0.14 + 0.72 * slembi(i, 1080), 0.25 + 0.6 * slembi(i, 1081), s, b.current), k = 1 - L.current; o.position.set(p[0] + 0.03 * Math.sin(t + i), p[1] + s * k * 1.4, 0.3); o.rotation.set(0.3 * Math.sin(t * 0.5 + i), 0.3 * Math.cos(t * 0.4 + i), i * 2.4 + 0.2 * Math.sin(t * 0.6 + i)); o.scale.setScalar(0.03 * L.current) }}><primitive object={mot} attach="geometry" /></Agnir>
    </Lidur>
    <Merki position={[-3.4, 0, 0.3]} texti="Bein" flokkur="daufur" />
    <Merki position={[sima ? -0.5 : -1.1, lyf ? 1.62 : 2.05, 0.2]} hlid={sima ? -20 : -60} texti={lyf ? 'Mótefnin grípa TNF' : 'Mikið TNF'} flokkur="lina fremst" />
    <Merki position={[0.42, -1.08, 0.3]} hlid={sima ? 16 : 70} texti={lyf ? 'Beinið helst' : 'Beinið nagast'} flokkur="lina" />
  </group>
}

/* ---------- TNF sest á þrjá viðtaka. Armar lyfsins sitja á sama stað. ---------- */
const HY = -2.95
export function Vidtakinn({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-adalimumab'), mot = useProtein('motefni'), L = useMjukt(lyf ? 1 : 0, 0.55)
  const et = useVef({ a: '#e0708a', b: '#7a2440', tid: 2.4, hryf: 0.03 }), ef = useVef({ a: '#6fa8d8', b: '#254a78', tid: 2.4, hryf: 0.03 }), ev = useVef({ a: '#8fb87a', b: '#3e5f30', tid: 2.4, hryf: 0.03 })
  const tnf = useRef<THREE.Group>(null), fab = useRef<(THREE.Group | null)[]>([]), vid = useRef<(THREE.Group | null)[]>([]), stefna = useMemo(() => [0, 1, 2].map((i) => { g[`fab${i}`].computeBoundingBox(); const c = new THREE.Vector3(); g[`fab${i}`].boundingBox!.getCenter(c); return c.normalize() }), [g])
  const vs = useMemo(() => [0, 1, 2].map((i) => { const c = new THREE.Vector3(); g[`vidtaki${i}`].computeBoundingBox(); g[`vidtaki${i}`].boundingBox!.getCenter(c); return c.setY(0).normalize() }), [g]), T = useRef(0)
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const t = T.current, l = L.current
    if (tnf.current) { tnf.current.position.set(0, lerp(0, 3.1, mjuk(0, 0.75, l)) + 0.04 * Math.sin(t * 1.2), 0); tnf.current.rotation.y = 0.5 * l * Math.sin(t * 0.35) }
    // Armarnir koma að utan og leggjast á TNF þegar það losnar.
    fab.current.forEach((o, i) => { if (!o) return; const k = 1 - mjuk(0.45, 1, l); o.visible = l > 0.08; o.position.copy(stefna[i]).multiplyScalar(k * 5) })
    // Án TNF fljóta viðtakarnir hver í sínu lagi.
    vid.current.forEach((o, i) => { if (o) o.position.set(vs[i].x * 1.1 * l, 0.02 * Math.sin(t * 1.5 + i), vs[i].z * 0.5 * l) })
  })
  return <group position={sima ? [0, 0.98, 0] : [0.85, 0.35, 0]} scale={sima ? 0.31 : 0.6} rotation={[0.1, 0, 0]}>
    <Fitulag y={HY - 0.75} k={0.8} d={3.3} w={13} />
    {[0, 1, 2].map((i) => <group key={i} ref={(o) => { vid.current[i] = o }}><mesh geometry={g[`vidtaki${i}`]} material={ev} raycast={() => null} /><mesh position={[vs[i].x * 1.45, HY - 0.75, vs[i].z * 1.45]} material={ev} raycast={() => null}><capsuleGeometry args={[0.16, 2.1, 10, 18]} /></mesh></group>)}
    <group ref={tnf}><mesh geometry={g.tnf} material={et} raycast={() => null} />{[0, 1, 2].map((i) => <group key={i} ref={(o) => { fab.current[i] = o }}><mesh geometry={g[`fab${i}`]} material={ef} raycast={() => null} /></group>)}</group>
    {lyf && <Agnir n={4} litur={LYF} ljos={0.12} f={(i, t, o) => { o.position.set([-5.6, 5.2, -4.4, 6.4][i], [4.4, 4.7, 0.9, 1.2][i] + 0.15 * Math.sin(t * 0.6 + i), -3.5); o.rotation.set(0.2 * Math.sin(t * 0.3 + i), 0.4 * Math.sin(t * 0.25 + i), i * 1.3); o.scale.setScalar(0.3 * L.current) }}><primitive object={mot} attach="geometry" /></Agnir>}
    {/* Boð inn í frumuna */}
    <Agnir n={60} litur={BODIN} ljos={0.9} r={0.085} f={(i, t, o) => { if (slembi(i, 1082) > 1 - 0.97 * L.current) return false; const u = (slembi(i, 1083) + t * 0.22) % 1, a = slembi(i, 1084) * 6.283, r = 0.6 + u * 2.2; o.position.set(Math.cos(a) * r, HY - 1.6 - u * 1.8, Math.sin(a) * r * 0.3 + 0.3); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 4)) }} />
    <Merki position={[lyf ? -1.1 : -1.2, lyf ? 4.1 : 1.2, 1.2]} hlid={sima ? -14 : -40} texti="TNF" flokkur="lina" />
    <Merki position={[2.3, HY + 0.5, 0.8]} hlid={sima ? 12 : 60} texti="TNF-viðtaki" flokkur="lina daufur" />
    {lyf && <Merki position={[3.4, 1.9, 1.6]} hlid={sima ? 10 : 40} texti="Armar lyfsins" flokkur="lina fremst" />}
    <Merki position={[2.9, HY - 1.75, 0.6]} texti={lyf ? 'Þögn' : 'Bólguboð'} flokkur={lyf ? 'daufur' : 'fremst'} />
  </group>
}

/* ---------- Berklabakteríur í dvala, umkringdar stórfrumum ---------- */
const kula = (i: number, n: number): P3 => { const y = 1 - (2 * (i + 0.5)) / n, r = Math.sqrt(1 - y * y), a = i * 2.39996; return [Math.cos(a) * r, y, Math.sin(a) * r] }
const NS = 46, NT = 90, NB = 60
export function Berklar({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.35), litir = useMemo(() => [new THREE.Color('#e8a04a'), new THREE.Color('#8a7468')], [])
  const skel = (n: number, r: number) => (i: number, t: number, o: THREE.Object3D) => { const p = kula(i, n); if (p[2] > 0.42) return false; const l = L.current, d = r * (1 + 0.012 * Math.sin(t * 1.4 + i)) + l * 0.25 * slembi(i, 1085); o.position.set(p[0] * d, p[1] * d, p[2] * d); return true }
  const s = skel(NS, 1.75), v = skel(NT, 2.45)
  return <group position={sima ? [0, 0.98, 0] : [0.85, 0.15, 0]} scale={sima ? 0.42 : 0.92}>
    <Agnir n={NS} litur="#fff" lita={(_i, c) => { c.copy(litir[0]).lerp(litir[1], L.current * 0.85) }} f={(i, t, o) => { if (!s(i, t, o)) return false; const q = 0.46 * (1 + 0.05 * Math.sin(t * 1.8 + i)); o.scale.set(q, q * 0.94, q) }}><sphereGeometry args={[1, 28, 20]} /></Agnir>
    <Agnir n={NT} litur="#8f7ae8" ljos={0.12} f={(i, t, o) => { if (!v(i, t, o)) return false; o.scale.setScalar(0.25) }}><sphereGeometry args={[1, 22, 16]} /></Agnir>
    {/* Bakteríurnar: fáar og innilokaðar, eða fleiri og á leið út */}
    <Agnir n={NB} litur="#9be060" ljos={0.3} f={(i, t, o) => { const l = L.current, ut = i >= 34; if (i >= 14 && slembi(i, 1086) > l * 1.15 - 0.1) return false; const p = kula(i, NB), r0 = 0.25 + 0.75 * slembi(i, 1087); let r = r0, q = 1; if (ut) { const u = (slembi(i, 1088) + t * 0.05) % 1; r = lerp(0.6, 4.6, u); q = Math.min(1, u * 8, (1 - u) * 4) } o.position.set(p[0] * r + 0.06 * Math.sin(t * 0.8 + i), p[1] * r * (ut ? 0.75 : 1), Math.abs(p[2]) * r * 0.5 + 0.2); o.rotation.set(slembi(i, 1089) * 3, 0.2 * Math.sin(t + i), slembi(i, 1090) * 3); o.scale.setScalar(q) }}><capsuleGeometry args={[0.065, 0.26, 8, 14]} /></Agnir>
    <Agnir n={70} litur={TNF} ljos={0.8} r={0.045} f={(i, t, o) => { if (slembi(i, 1091) < L.current * 0.96) return false; const u = (slembi(i, 1092) + t * 0.09) % 1, p = kula(i, 70), r = lerp(2.5, 1.35, u); o.position.set(p[0] * r + 0.1 * Math.sin(t + i), p[1] * r, -Math.abs(p[2]) * r * 0.4 + 0.75); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 5)) }} />
    <Merki position={[-1.75, 1.0, 0.6]} hlid={sima ? -12 : -50} texti="Stórfrumur" flokkur="lina" /><Merki position={[-2.2, -1.2, 0.4]} hlid={sima ? -10 : -40} texti="T-frumur" flokkur="lina daufur" />
    <Merki position={lyf ? [2.95, 1.75, 0.6] : [0.3, 0, 0.8]} hlid={lyf ? undefined : sima ? 12 : 50} texti={lyf ? 'Bakteríur sleppa út' : 'Innilokaðar bakteríur'} flokkur={lyf ? 'fremst' : 'lina fremst'} />
  </group>
}

/* ---------- Magn í blóði með sprautu á tveggja vikna fresti ---------- */
/** Á viku: helmingunartími 14 dagar og hámark eftir 5 til 6 daga. */
const KE = Math.LN2 / 2, KA = 3.1, einn = (w: number) => (w < 0 ? 0 : Math.exp(-KE * w) - Math.exp(-KA * w)), MAGN = (w: number) => { let s = 0; for (let k = 0; k <= w; k += 2) s += einn(w - k); return s }
export function Blodmagn({ gildi: v }: Hlutaeigindi) {
  const X = (w: number) => 12 + (w / 26) * 316, Y = (y: number) => 104 - y * 40
  return <svg viewBox="0 0 340 126" className="ferilgraf" role="img" aria-label="Magn lyfsins í blóði með sprautu á tveggja vikna fresti. Það safnast upp og verður stöðugt eftir um 10 vikur.">
    <text x="12" y="12" style={{ fill: LYF }}>Lyf í blóði</text><path className="as" d="M12 104H328" />
    {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${X(i * 2)} 111l-3.5 -6h7z`} fill={LYF} opacity={i * 2 <= v ? 1 : 0.35} />)}
    <path d={Array.from({ length: 261 }, (_, i) => `${i ? 'L' : 'M'}${X(i / 10)},${Y(MAGN(i / 10))}`).join('')} fill="none" stroke={LYF} strokeWidth="2.6" />
    <circle cx={X(v)} cy={Y(MAGN(v))} r="6" fill={LYF} stroke="#120a14" strokeWidth="2" /><text x="12" y="124">Byrjun</text><text x="328" y="124" textAnchor="end">26 vikur</text>
  </svg>
}

/* ---------- Yuflyma og eldri blandan af Humira: jafn mikið lyf í helmingi minni vökva ---------- */
const HS = 10, SITRAT = '#ffb03a', NM = 34, NEDST = 1.15, FITAN: [number, number, number, number][] = [[-4.6, -1.7, -1.1, 0.95], [-3, -2.3, -1.4, 0.95], [-2.6, -1.35, -2, 0.8], [2.9, -1.6, -1.5, 0.95], [4.5, -2.1, -1.2, 0.95], [1.3, -2.8, -2, 0.95], [-1.2, -3, -1.9, 0.95], [5.9, -1.4, -1.6, 0.8], [-6, -2.4, -1.5, 0.85]]
export function Sprautan({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), T = useTimi(lyf ? 1 : 0), mot = useProtein('motefni'), H = lyf ? 1.35 : 2.7, lengd = lyf ? 2.2 : 4.2, bulla = useRef<THREE.Group>(null), vokvi = useRef<THREE.Mesh>(null), pollur = useRef<THREE.Mesh>(null)
  const gler = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#cfe0ff', transparent: true, opacity: 0.09, roughness: 0.08, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }), []), vatn = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#a8d4f4', transparent: true, opacity: 0.13, roughness: 0.5, depthWrite: false }), [])
  const hud = useVef({ a: '#d99a86', b: '#94544a', tid: 2, hryf: 0.05, gljai: 0.4 }), fita = useVef({ a: '#c99a3e', b: '#8a5e1e', tid: 1.2, hryf: 0.02, gljai: 0.6 })
  /** Hve mikið er búið að sprauta inn, 0 til 1. */
  const q = () => Math.min(1, Math.max(0, ((T.current % HS) - 1.4) / lengd)), enda = () => 1 - mjuk(HS - 0.7, HS - 0.1, T.current % HS)
  useFrame(() => { const u = q(), h = Math.max(0.02, H * (1 - u)); bulla.current?.position.set(0, NEDST + h, 0); if (vokvi.current) { vokvi.current.scale.y = h; vokvi.current.position.y = NEDST + h / 2 } { const s = Math.max(0.01, (lyf ? 1.05 : 1.35) * Math.cbrt(u) * enda()); pollur.current?.scale.set(s * 1.25, s * 0.85, s * 0.7) } })
  /** Agnirnar bíða í sprautunni, fara niður nálina og dreifast um pollinn. */
  const stadur = (i: number, k: number, t: number, o: THREE.Object3D, rr: number) => {
    const r = slembi(i, k), u = q(), a = slembi(i, k + 1) * 6.283, d = Math.sqrt(slembi(i, k + 2)) * rr, s = (u - r) * lengd, nid = mjuk(0, 0.35, s)
    if (u <= r) o.position.set(Math.cos(a) * d, NEDST + 0.12 + Math.max(0, r - u) * (H - 0.15), Math.sin(a) * d)
    else if (nid < 1) o.position.set(0, lerp(NEDST, -1.5, nid), 0.12)
    else { const R = (lyf ? 1.0 : 1.3) * Math.cbrt(slembi(i, k + 3)) * mjuk(0.35, 1.3, s), b = Math.acos(2 * slembi(i, k + 4) - 1); o.position.set(Math.cos(a) * Math.sin(b) * R * 1.25, -1.75 + Math.cos(b) * R * 0.72, 0.45 + Math.sin(a) * Math.sin(b) * R * 0.5) }
    o.position.y += 0.03 * Math.sin(t * 1.3 + i); return u > r && nid < 1
  }
  return <group position={sima ? [0, 1.1, 0] : [0.9, -0.25, 0]} scale={sima ? 0.5 : 0.86}>
    <mesh position={[0, 0.06, -0.9]} material={hud} raycast={() => null}><boxGeometry args={[14.4, 0.42, 2.2, 60, 4, 12]} /></mesh>
    {FITAN.map(([x, y, z, r], i) => <mesh key={i} position={[x, y, z]} material={fita} raycast={() => null}><sphereGeometry args={[r, 36, 26]} /></mesh>)}
    <mesh position={[0, NEDST + 1.55, 0]} material={gler} raycast={() => null} renderOrder={4}><cylinderGeometry args={[0.72, 0.72, 3.2, 56, 1, true]} /></mesh>
    <mesh position={[0, NEDST - 0.14, 0]} material={gler} raycast={() => null} renderOrder={4}><cylinderGeometry args={[0.72, 0.1, 0.24, 56, 1, true]} /></mesh>
    <mesh position={[0, -0.25, 0]} raycast={() => null}><cylinderGeometry args={[0.045, 0.045, 2.4, 20]} /><meshStandardMaterial color="#aab2be" metalness={0.85} roughness={0.28} /></mesh>
    <mesh ref={vokvi} material={vatn} raycast={() => null} renderOrder={2}><cylinderGeometry args={[0.7, 0.7, 1, 48]} /></mesh>
    <group ref={bulla}><mesh position={[0, 0.11, 0]} raycast={() => null}><cylinderGeometry args={[0.69, 0.69, 0.22, 48]} /><meshPhysicalMaterial color="#3a3244" roughness={0.5} /></mesh><mesh position={[0, 1.35, 0]} raycast={() => null}><cylinderGeometry args={[0.13, 0.13, 2.3, 24]} /><meshPhysicalMaterial color="#5b5268" roughness={0.5} /></mesh></group>
    <mesh ref={pollur} position={[0, -1.75, 0.3]} material={vatn} raycast={() => null} renderOrder={2}><sphereGeometry args={[1.15, 40, 28]} /></mesh>
    <Agnir n={NM} litur={LYF} ljos={0.3} f={(i, t, o) => { const nal = stadur(i, 1852, t, o, 0.42); o.rotation.set(0.4 * Math.sin(t * 0.5 + i), 0.5 * Math.cos(t * 0.4 + i), i * 2.4); o.scale.setScalar((nal ? 0.012 : 0.024) * enda()) }}><primitive object={mot} attach="geometry" /></Agnir>
    {!lyf && <Agnir n={70} litur={SITRAT} ljos={0.4} r={0.05} f={(i, t, o) => { stadur(i, 1857, t, o, 0.6); o.scale.setScalar(enda()) }} />}
    <Merki position={[1.05, NEDST + (lyf ? 1.35 : 2.5), 0.3]} hlid={sima ? 14 : 24} texti={lyf ? '0,4 ml' : '0,8 ml'} flokkur="lina fremst" />
    <Merki position={[-3.4, 0.75, 0.3]} texti="Húð" flokkur="daufur" /><Merki position={[-3.4, -1.7, 0.6]} texti="Fita" flokkur="daufur" />
    <Merki position={[0.9, -1.8, 0.8]} hlid={sima ? 18 : 40} texti={lyf ? '40 mg af adalímúmabi' : '40 mg af adalímúmabi og sítrat'} flokkur="lina" />
  </group>
}

/** Hve mörgum batnaði eftir ár: Yuflyma allan tímann, Humira allan tímann eða skipt á miðri leið. */
export function Jafngilt() {
  const L: [string, number, string][] = [['Yuflyma allt árið', 80.5, LYF], ['Humira allt árið', 77.8, '#b9a2e8'], ['Skipt yfir í Yuflyma', 82.2, '#7fd8c0']]
  return <svg viewBox="0 0 340 122" className="ferilgraf" role="img" aria-label="Einkenni höfðu minnkað um minnst 20% eftir ár hjá 81 af 100 á Yuflyma, 78 á Humira og 82 sem skiptu yfir.">
    {L.map(([n, v, c], i) => <g key={n}><text x="128" y={26 + i * 32} textAnchor="end">{n}</text><rect x="136" y={12 + i * 32} width={v * 2.1} height="20" rx="5" style={{ fill: c }} /><text x={144 + v * 2.1} y={26 + i * 32} style={{ fill: c }}>{Math.round(v)}</text></g>)}
    <text x="136" y="117">Betri eftir ár, af hverjum 100</text>
  </svg>
}
