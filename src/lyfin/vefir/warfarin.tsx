import { useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Merki } from '../../svid/Merki'
import { Tappinn } from './sameiginlegt/tappi'
import { Glas } from './sameiginlegt/grunnur'

export const TappiWar = ({ lyf }: { lyf: boolean }) => <Tappinn lyf={lyf} vorn="klaer" />
/* ---------- Birgðir storkuþátta fyrstu dagana ---------- */
/** Nafn, helmingunartími í klukkustundum, jafnvægi á warfaríni og litur. */
const STORKUTH: [string, number, number, string][] = [['VII', 5, 0.48, '#ff9d5c'], ['IX', 25, 0.61, '#ffd25a'], ['X', 38, 0.15, '#7fd8ff'], ['II', 57, 0.27, '#c49bff']]
const stMagn = (k: number, h: number) => STORKUTH[k][2] + (1 - STORKUTH[k][2]) * Math.pow(0.5, h / STORKUTH[k][1])
export function Thaettir({ lyf }: { lyf: boolean }) {
  const sima = useThree((s) => s.size.width < s.size.height)
  const T = useRef(0), sl = useRef(lyf), [dagur, setDagur] = useState(0), df = useRef(0)
  useFrame((_, dt) => { if (sl.current !== lyf) { sl.current = lyf; T.current = 0 } T.current += Math.min(dt, 0.05); const d = lyf ? Math.min(7, Math.floor(Math.max(0, T.current - 1) / 1.6)) : 0; if (d !== df.current) { df.current = d; setDagur(d) } })
  const klst = () => (lyf ? Math.min(168, (Math.max(0, T.current - 1) / 1.6) * 24) : 0)
  return <group position={sima ? [0.45, 0.95, 0] : [0.85, -0.1, 0]} rotation={[0.08, -0.16, 0]} scale={sima ? 0.62 : 1}>
    {STORKUTH.map(([n, h, , c], k) => <group key={n} position={[-2.7 + k * 1.8, 0, 0]}>
      <Glas c={c} magn={() => stMagn(k, klst())} />
      <Merki position={[0, sima ? -2.65 : 2.35, 0]} texti={`${sima ? '' : 'Þáttur '}${n}: ${Math.round(stMagn(k, lyf ? dagur * 24 : 0) * 100)}%`} flokkur="fremst" />{!sima && <Merki position={[0, -2.35, 0]} texti={h < 24 ? 'Helmingast á um 5 klst.' : `Helmingast á um ${h === 25 ? 1 : h === 38 ? '1½' : '2½'} ${h === 25 ? 'degi' : 'dögum'}`} flokkur="daufur" />}
    </group>)}
    <Merki position={sima ? [1.6, 2.65, 0] : [0, 2.95, 0]} texti={dagur ? `Dagur ${dagur}` : 'Áður en lyfið byrjar'} flokkur="daufur" />
  </group>
}
