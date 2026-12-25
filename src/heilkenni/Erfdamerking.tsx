/** Senur sem Prader-Willi og Angelman eiga saman: genin á litningi 15 sem eru merkt eftir því frá hvoru foreldri þau koma. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { useSima } from './Litningar'

/** virkt: genið er lesið. merkt: fruman hefur slökkt á því. vantar: búturinn er ekki til. bilad: stafavilla í geninu. */
export type Astand = 'virkt' | 'merkt' | 'vantar' | 'bilad'
export interface Strandur { fra: 'm' | 'f'; pw: Astand; ube: Astand }
export interface Genastada { s: [Strandur, Strandur]; /** Hve mikið af lyfinu er komið, 0 eða 1. */ lyf?: number; merki: string }
const LIT = { m: '#e07aa8', f: '#5f94dc' }, NAFN = { m: 'Frá móður', f: 'Frá föður' }, GX = [-1.15, -0.4, 0.35, 1.35], GC = ['#ffb84a', '#ffb84a', '#ffb84a', '#a878f0']

function Thradur({ s, y, lyf }: { s: Strandur; y: number; lyf: number }) {
  const sima = useSima(), vantar = s.pw === 'vantar', heil = useMjukt(vantar ? 0 : 1, 1.6), virk = [useMjukt(s.pw === 'virkt' ? 1 : 0, 2), useMjukt(s.ube === 'virkt' ? 1 : 0, 2)], merkt = useMjukt(s.pw === 'merkt' ? 1 : 0, 2), thaggad = useMjukt(s.ube === 'merkt' ? 1 : 0, 1.5), ly = useMjukt(lyf, 1.3), bilad = useMjukt(s.ube === 'bilad' ? 1 : 0, 2)
  const kubbar = useRef<(THREE.Mesh | null)[]>([]), haegri = useRef<THREE.Mesh>(null), midja = useRef<THREE.Group>(null), lit = useMemo(() => new THREE.Color(LIT[s.fra]), [s.fra]), efni = useRef<(THREE.MeshPhysicalMaterial | null)[]>([]), dokk = useMemo(() => new THREE.Color('#4a3f58'), []), C = useMemo(() => GC.map((c) => new THREE.Color(c)), [])
  useFrame(({ clock }) => {
    const h = heil.current
    if (haegri.current) haegri.current.position.x = 2.95 - 3.85 * (1 - h)
    if (midja.current) { midja.current.visible = h > 0.02; midja.current.scale.setScalar(Math.max(0.01, h)); midja.current.position.y = (1 - h) * (y > 0 ? 1 : -1) }
    efni.current.forEach((e) => { e?.color.lerp(lit, 0.08) })
    kubbar.current.forEach((m, i) => { if (!m) return; const a = (i < 3 ? virk[0] : virk[1]).current, e = m.material as THREE.MeshPhysicalMaterial; e.color.copy(dokk).lerp(C[i], 0.18 + 0.82 * a); e.emissive.copy(C[i]); e.emissiveIntensity = 0.22 * a; m.scale.setScalar(1 + 0.05 * a * Math.sin(clock.elapsedTime * 3 + i)); m.rotation.x = i === 3 ? 0.9 * bilad.current : 0; m.position.y = i === 3 ? 0.22 * bilad.current : 0 })
  })
  const stong = (x: number, l: number, ref: React.Ref<THREE.Mesh> | undefined, k: number) => <mesh ref={ref} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]} raycast={() => null}><capsuleGeometry args={[0.17, l, 10, 28]} /><meshPhysicalMaterial ref={(e) => { efni.current[k] = e }} color={LIT[s.fra]} roughness={0.6} clearcoat={0.3} envMapIntensity={0.3} /></mesh>
  return <group position={[0, y, 0]}>
    {stong(-2.75, 1.5, undefined, 0)}{stong(2.95, 1.5, haegri, 1)}
    <group ref={midja}>{stong(0.1, 3.9, undefined, 2)}
      {GX.map((x, i) => <mesh key={i} ref={(m) => { kubbar.current[i] = m }} position={[x, 0, 0]} raycast={() => null}><boxGeometry args={[0.52, 0.56, 0.56, 1, 1, 1]} /><meshPhysicalMaterial roughness={0.55} clearcoat={0.4} envMapIntensity={0.3} /></mesh>)}
      {/* Metýlhópar sitja á merktum genum */}
      <Agnir n={24} litur="#ff7a6a" ljos={0.2} r={0.09} f={(i, t, o) => { const k = merkt.current; if (k < 0.03) return false; const g = i >> 3, a = (i % 8) * (Math.PI / 4) + t * 0.3; o.position.set(GX[g] + ((i % 2) - 0.5) * 0.3, Math.cos(a) * (0.42 + (1 - k)), Math.sin(a) * (0.42 + (1 - k))); o.scale.setScalar(k) }} />
      {/* Andstætt RNA liggur yfir UBE3A og þaggar það. Lyfið klippir það í sundur. */}
      <Agnir n={40} litur="#ff5a6a" ljos={0.25} r={0.06} f={(i, t, o) => { const k = thaggad.current, d = ly.current; if (k < 0.03) return false; const u = i / 39; if (d > 0.02 && slembi(i, 4) < d) return false; o.position.set(0.62 + 1.4 * u, 0.42 + 0.07 * Math.sin(u * 16 + t * 2) + (1 - k) * 0.8, 0.3); o.scale.setScalar(k) }} />
      <Agnir n={7} litur="#7ae0a0" ljos={0.4} f={(i, t, o) => { const d = ly.current; if (d < 0.03) return false; const u = i / 6; o.position.set(0.72 + 1.2 * u, 0.62 + (1 - d) * 1.6 + 0.05 * Math.sin(t * 2 + i), 0.34); o.rotation.z = 0.5 + 0.2 * Math.sin(t + i); o.scale.setScalar(d) }}><capsuleGeometry args={[0.055, 0.2, 6, 12]} /></Agnir>
    </group>
    {/* mRNA streymir frá virkum genum */}
    <Agnir n={48} litur="#ffe9a0" ljos={0.35} f={(i, t, o) => { const g = i % 4, a = (g < 3 ? virk[0] : virk[1]).current * heil.current; if (a < 0.4) return false; const u = (slembi(i, 1) + t * 0.22) % 1, up = y > 0 ? 1 : -1; o.position.set(GX[g] + 0.22 * Math.sin(u * 8 + i) + (slembi(i, 2) - 0.5) * 0.3, up * (0.35 + u * 1.05), 0.12); o.rotation.z = u * 4 + i; o.scale.setScalar(a * Math.min(1, u * 6, (1 - u) * 4)) }}><capsuleGeometry args={[0.032, 0.14, 5, 10]} /></Agnir>
    <Merki key={s.fra} position={[-2.75, (y > 0 ? 1 : -1) * 0.55, 0]} texti={NAFN[s.fra]} flokkur="daufur" />
    {!sima && !vantar && <Merki key={s.ube} position={[2.6, (y > 0 ? 1 : -1) * 0.62, 0]} texti={s.ube === 'virkt' ? 'UBE3A er lesið' : s.ube === 'bilad' ? 'UBE3A er bilað' : lyf ? 'UBE3A vaknar' : 'UBE3A er þaggað'} flokkur="daufur" />}
  </group>
}
/** Genin fjögur á litningi 15, einn þráður frá hvoru foreldri. */
export function Merking({ g }: { g: Genastada }) {
  const sima = useSima()
  return <group position={sima ? [0.1, 1.05, 0] : [1.05, 0.2, 0]} scale={sima ? 0.4 : 0.88}>
    <Thradur s={g.s[0]} y={1.05} lyf={0} /><Thradur s={g.s[1]} y={-1.05} lyf={g.lyf ?? 0} />
    <Merki key={g.merki} position={[0, -2.95, 0]} texti={g.merki} flokkur="fremst" />
  </group>
}

/* ---------- Súlur ---------- */
const BUNKI = Array.from({ length: 80 }, (_, i) => { const r = i % 8, a = r * (Math.PI / 4) + (Math.floor(i / 8) % 2) * 0.39; return [r === 7 ? 0 : Math.cos(a) * 0.42, Math.floor(i / 8) * 0.27, r === 7 ? 0 : Math.sin(a) * 0.42] as const })
/** Glös sem fyllast. h er hlutfall frá 0 til 1. Myndin er táknræn og sýnir engar tölur. */
export function Sulur({ s, merki }: { s: { n: string; h: number; c: string }[]; merki: string }) {
  const sima = useSima()
  return <group position={sima ? [0.1, 1, 0] : [1.05, 0, 0]} scale={sima ? 0.47 : 1}>
    {s.map((q, i) => <Sula key={i} q={q} x={(i - (s.length - 1) / 2) * (s.length > 3 ? (sima ? 2.4 : 1.75) : sima ? 3.7 : 2.4)} />)}
    <Merki key={merki} position={[0, -2.5, 0]} texti={merki} flokkur="fremst" />
  </group>
}
function Sula({ q, x }: { q: { n: string; h: number; c: string }; x: number }) {
  const k = useMjukt(q.h, 1.4)
  return <group position={[x, -1.35, 0]}>
    <Agnir n={80} litur={q.c} ljos={0.12} r={0.17} f={(i, t, o) => { const s = Math.min(1, Math.max(0, 80 * k.current - i)); if (s < 0.02) return false; const p = BUNKI[i]; o.position.set(p[0], p[1] + (1 - s) * 0.8 + 0.012 * Math.sin(t * 2 + i), p[2]); o.scale.setScalar(s) }} />
    <mesh position={[0, 1.25, 0]} renderOrder={5} raycast={() => null}><cylinderGeometry args={[0.72, 0.72, 2.95, 48, 1, true]} /><meshPhysicalMaterial color="#cfe0ff" transparent opacity={0.12} side={THREE.DoubleSide} depthWrite={false} roughness={0.2} /></mesh>
    <mesh position={[0, 2.72, 0]} rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><torusGeometry args={[0.73, 0.016, 10, 72]} /><meshBasicMaterial color="#cfc4e0" transparent opacity={0.7} /></mesh>
    <Merki position={[0, 3.1, 0]} texti={q.n} flokkur="daufur" />
  </group>
}
