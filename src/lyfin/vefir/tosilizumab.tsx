import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Hlutaeigindi, Senueigindi } from '../sena'
import { Bodleid } from './sameiginlegt/bodleid'
import { lerp, type P3 } from './sameiginlegt/grunnur'
import { Kurfa } from './sameiginlegt/kurfa'
import { Hnuaskref } from './sameiginlegt/lidur'

const LYF = '#58c8d8', IL6 = '#e05a7a', CRP = '#ffb04a'

/* ---------- IL-6 á viðtakanum ---------- */
const LAG = { position: [0, -1.81, 0] as P3, scale: 0.43, rotation: [0, -1.05, 0] as P3 }
export function Bodid({ lyf }: Senueigindi) {
  const g = useNet('mark-tosilizumab'), ga = useVef({ a: '#6f8fc8', b: '#2c3f68', tid: 3, hryf: 0.02 }), gb = useVef({ a: '#8f9fc0', b: '#3c4660', tid: 3, hryf: 0.02 }), ra = useVef({ a: '#6fa85a', b: '#2f5426', tid: 3, hryf: 0.02 }), il = useVef({ a: IL6, b: '#6e1c34', tid: 3, hryf: 0.02 })
  const L = useMjukt(lyf ? 1 : 0, 0.8), sima = useThree((q) => q.size.width < q.size.height)
  return <Bodleid virkt={!lyf} svif={4.1} lyflitur={LYF}
    vidtaki={(h) => <><group {...LAG}><mesh geometry={h ? g.gpb : g.gpa} material={h ? gb : ga} raycast={() => null} /></group><Alfa g={h ? g.rb : g.ra} fab={g.fab} m={ra} h={h} L={L} /></>}
    bodefni={<group {...LAG}><mesh geometry={g.il6a} material={il} raycast={() => null} /><mesh geometry={g.il6b} material={il} raycast={() => null} /></group>}>
    <Merki position={lyf ? [-1.7, 4.2, 0.8] : [0.1, 4.4, 0.6]} texti={lyf ? 'Lyfið situr á viðtakanum' : 'IL-6 á viðtakanum'} flokkur="lina fremst" hlid={sima ? 30 : -70} />
    {lyf && !sima && <Merki position={[4.1, 2.75, 0.5]} texti="IL-6 kemst ekki að" flokkur="daufur" />}
    <Merki position={[4.15, 1.3, 0.3]} texti={lyf ? 'Genin fá ekkert boð' : 'STAT sest á DNA'} flokkur="fremst" />
    <Merki position={[4.15, -3.85, 0.3]} texti="Kjarni" flokkur="daufur" />
  </Bodleid>
}
/** IL-6-viðtakinn á eigin stilk í himnunni. Án IL-6 er hann laus frá gp130. Samstæðan er samhverf um lóðréttan ás svo hinn helmingur Fab er snúinn um hálfhring. */
const STILK = new THREE.CapsuleGeometry(0.17, 4.9, 6, 12)
function Alfa({ g, fab, m, h, L }: { g: THREE.BufferGeometry; fab: THREE.BufferGeometry; m: THREE.Material; h: 0 | 1; L: { current: number } }) {
  const r = useRef<THREE.Group>(null), s = h ? -1 : 1
  useFrame(() => r.current?.position.setX(s * 2.2 * L.current))
  return <group ref={r}><group {...LAG}><mesh geometry={g} material={m} raycast={() => null} />
    <group rotation={[0, h ? Math.PI : 0, 0]}><Agnir n={1} litur={LYF} ljos={0.04} f={(_i, t, o) => { const u = L.current; if (u < 0.03) return false; o.position.set(0, (1 - u) * 5 + 0.03 * Math.sin(t), 0); o.scale.setScalar(Math.min(1, u * 2)) }}><primitive object={fab} attach="geometry" /></Agnir></group></group>
    <mesh geometry={STILK} material={m} position={[s * 3.37 * 0.43, -1.81 + 1.2 * 0.43, s * 1.39 * 0.43]} scale={0.43} raycast={() => null} /></group>
}

/* ---------- Lifrin svarar IL-6 með CRP ---------- */
const BAKT: P3 = [3.45, -0.85, 0.2], UTRAS: P3 = [0.35, 0.3, 0.5]
export function Lifur({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), b = useNet('likami'), g = useNet('mark-tosilizumab'), L = useMjukt(lyf ? 1 : 0, 0.4)
  const li = useVef({ a: '#9a4438', b: '#521a16', tid: 2.4, hryf: 0.03 }), ba = useVef({ a: '#7fae4a', b: '#33501a', tid: 4, hryf: 0.05 }), hyl = useMemo(() => new THREE.CapsuleGeometry(0.62, 1.7, 14, 40), [])
  /* Hvert CRP á sér sæti á yfirborði bakteríunnar. */
  const set = useMemo(() => Array.from({ length: 30 }, (_, i) => { const x = (slembi(i, 1152) - 0.5) * 1.9, a = -0.5 + slembi(i, 1153) * 4.1; return { p: new THREE.Vector3(x, Math.cos(a) * 0.72, Math.abs(Math.sin(a)) * 0.72), a } }), [])
  return <group position={sima ? [0.05, 0.95, 0] : [0.2, 0.2, 0]} scale={sima ? 0.5 : 0.95}>
    <group position={[-0.75, -5.35, -0.5]} scale={2.1}><mesh geometry={b.lifur} material={li} raycast={() => null} /></group>
    <group position={BAKT} rotation={[0, 0, 1.15]}><mesh geometry={hyl} material={ba} rotation={[0, 0, Math.PI / 2]} raycast={() => null} />
      <Agnir n={30} litur={CRP} ljos={0.1} f={(i, t, o) => { const s = set[i], u = mjuk(slembi(i, 1154), slembi(i, 1154) + 0.12, (1 - L.current) * 0.9 + 0.05); if (u < 0.02) return false; o.position.copy(s.p).multiplyScalar(1 + (1 - u) * 1.2 + 0.02 * Math.sin(t + i)); o.lookAt(s.p.x, 0, 0); o.scale.setScalar(0.075 * u) }}><primitive object={g.crp} attach="geometry" /></Agnir></group>
    {/* CRP berst úr lifrinni út í blóðið */}
    <Agnir n={34} litur={CRP} ljos={0.12} f={(i, t, o) => { if (slembi(i, 1155) < L.current * 0.94) return false; const u = (i / 34 + t * 0.055) % 1, a = slembi(i, 1156) - 0.5; o.position.set(lerp(UTRAS[0], BAKT[0] + 1.6, u), lerp(UTRAS[1], BAKT[1], u) + a * 3.4 * Math.sin(Math.PI * Math.min(1, u * 0.75)), 0.7 + slembi(i, 1157) * 0.8); o.rotation.set(t * 0.5 + i, t * 0.4 + i * 2, 0); o.scale.setScalar(0.085 * Math.min(1, u * 7, (1 - u) * 5)) }}><primitive object={g.crp} attach="geometry" /></Agnir>
    {/* IL-6 kemur með blóðinu að lifrinni */}
    <Agnir n={30} litur={IL6} ljos={0.5} r={0.085} f={(i, t, o) => { const u = (i / 30 + t * 0.09) % 1, d = L.current; o.position.set(lerp(-2.4 + slembi(i, 1158) * 3, -1.4 + slembi(i, 1159) * 1.6, u) , lerp(-2.9, -0.8 - 0.9 * d, u), 1.0); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 5)) }} />
    <Merki position={[-2.2, 1.75, 0.4]} hlid={sima ? -8 : -50} texti="Lifur" flokkur="lina daufur" />
    {!sima && <Merki position={[1.95, 1.35, 0.6]} texti={lyf ? 'Nánast ekkert CRP' : 'CRP streymir út í blóðið'} flokkur="fremst" />}
    <Merki position={[BAKT[0], -2.45, 0.6]} texti={lyf ? 'Sýking getur leynst' : 'CRP merkir bakteríur'} />
  </group>
}

export const Hnui = ({ lyf }: Senueigindi) => <Hnuaskref lyf={lyf} texti="Minni bólga" bolga={0.36} />

/* Sprauta undir húð í hverri viku: lægsta gildi fimmfaldast frá viku 1 að jafnvægi í viku 12. CRP fellur strax. */
const MAGN = (w: number) => 0.92 * (1 - Math.exp(-0.223 * w)) + 0.05 * (1 - Math.exp(-3 * w)) * Math.cos((w % 1) * Math.PI), CRPF = (w: number) => 0.06 + 0.86 * Math.exp(-1.9 * w)
export const Vikur = ({ gildi: v }: Hlutaeigindi) => <Kurfa v={v} max={16} linur={[{ f: MAGN, litur: LYF, nafn: 'Lyf í blóði' }, { f: CRPF, litur: CRP, nafn: 'CRP' }]} lysing="Lyfið safnast upp í 12 vikur en CRP fellur strax á fyrstu viku" vinstri="Byrjun" haegri="16 vikur" />
