import { useThree } from '@react-three/fiber'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Hlutaeigindi, Senueigindi } from '../sena'
import { Aettin, Frumudrap } from './sameiginlegt/bfruma'
import { Fitulag } from './sameiginlegt/himna'
import { Kurfa } from './sameiginlegt/kurfa'
import { Hnuaskref } from './sameiginlegt/lidur'

const LYF = '#e07a9a'

/* ---------- CD20 í himnunni með tvo arma á ---------- */
export function Merkid({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-rituximab'), L = useMjukt(lyf ? 1 : 0, 0.7)
  const a = useVef({ a: '#d0b84a', b: '#6a5818', tid: 3, hryf: 0.02 }), b = useVef({ a: '#b89a3a', b: '#584610', tid: 3, hryf: 0.02 })
  return <group position={sima ? [0, 0.4, 0] : [0.75, -1.7, 0]} scale={sima ? 0.4 : 0.82}>
    <Fitulag w={sima ? 9 : 15} d={2.4} k={1.45} gat={(x, z) => Math.abs(x) < 1.75 && z > -1.35} />
    <mesh geometry={g.cd20a} material={a} raycast={() => null} /><mesh geometry={g.cd20b} material={b} raycast={() => null} />
    {([[g.fab1, 1], [g.fab2, -1]] as const).map(([n, s]) => <Agnir key={s} n={1} litur={LYF} ljos={0.03} f={(_i, t, o) => { const u = L.current; if (u < 0.03) return false; const k = 1 - mjuk(0, 1, u); o.position.set(s * k * 3.5, k * 3.5 + 0.03 * Math.sin(t * 0.9 + s), 0); o.rotation.z = -s * k * 0.6; o.scale.setScalar(Math.min(1, u * 3)) }}><primitive object={n} attach="geometry" /></Agnir>)}
    <Merki position={[1.5, 1.6, 0.8]} hlid={sima ? 14 : 60} texti="CD20" flokkur="lina" />
    {lyf && <Merki position={[-3.6, 4.4, 0.4]} hlid={sima ? -8 : -40} texti="Armar lyfsins" flokkur="lina fremst" />}
    <Merki position={sima ? [-4.4, -1.9, 0.3] : [4.6, 2.2, 0.3]} texti="Himna B-frumu" flokkur="daufur" />
  </group>
}
export const Drapid = ({ lyf }: Senueigindi) => <Frumudrap lyf={lyf} lyflitur={LYF} />
export const Aettartre = ({ lyf }: Senueigindi) => <Aettin lyf={lyf} lyflitur={LYF} />
export const Hnui = ({ lyf }: Senueigindi) => <Hnuaskref lyf={lyf} texti="Færri B-frumur" bolga={0.42} />

/* B-frumur hverfa á fáum vikum og byrja að koma aftur eftir um 9 mánuði. Mótefnin haldast að mestu. */
const BF = (w: number) => { const nid = Math.exp(-w * 1.6), upp = w < 34 ? 0 : 1 - Math.exp(-(((w - 34) / 22) ** 2)); return 0.92 * Math.min(1, nid + upp * 0.8) + 0.02 }, IG = (w: number) => 0.95 - 0.13 * (1 - Math.exp(-w / 14))
export const Vikur = ({ gildi: v }: Hlutaeigindi) => <Kurfa v={v} max={60} linur={[{ f: BF, litur: '#5a9fd0', nafn: 'B-frumur' }, { f: IG, litur: '#f0c8a0', nafn: 'IgG-mótefni' }]} lysing="B-frumur hverfa á fáum vikum og koma aftur eftir um níu mánuði. Magn mótefna lækkar lítið" vinstri="Lyfjagjöf" haegri="60 vikur" />
