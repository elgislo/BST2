import { useMemo } from 'react'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt } from '../../sjukdomar/Senur'
import type { Senueigindi } from '../gerd'
import { ekki, Ferill, Grunnlina, Heili, lysa, stada, Svid, toppur } from './sameiginlegt/Heilanet'

/** ge: geðrof yfir árið, sk: skap (0,5 er jafnvægi), do: dópamín, ra: raddir. */
const bylgja = (u: number) => 0.5 + 0.09 * Math.sin(u * 15) + 0.03 * Math.sin(u * 41)
const STIG = [
  { ge: () => 0.03, sk: bylgja, dop: 0.25, ra: 0, t: 'Ekkert geðrof', x: 0 },
  { ge: (u: number) => 0.03 + 0.92 * toppur(u, 0.28, 0.05), sk: bylgja, dop: 0.9, ra: 0.9, t: 'Dagar eða vikur', x: -1.7 },
  { ge: (u: number) => 0.03 + 0.85 * toppur(u, 0.18, 0.045) + (u > 0.55 ? 0.5 * (1 - Math.exp(-(u - 0.55) * 14)) : 0), sk: bylgja, dop: 1, ra: 0.8, t: 'Hjá fjórðungi verður framhald', x: 2.2 },
  { ge: (u: number) => 0.05 + 0.7 * toppur(u, 0.24, 0.1) + 0.6 * toppur(u, 0.52, 0.06) + 0.7 * toppur(u, 0.8, 0.1), sk: (u: number) => 0.5 + 0.45 * toppur(u, 0.22, 0.08) - 0.42 * toppur(u, 0.8, 0.09), dop: 0.9, ra: 0.7, t: 'Geðrof líka með stöðugu skapi', x: 0.1 },
  { ge: (u: number) => 0.03 + 0.38 * (1 - Math.exp(-Math.max(0, u - 0.08) * 16)), sk: bylgja, dop: 0.55, ra: 0.05, t: 'Ein hugmynd stendur óbreytt', x: 0.8 },
]
/** Tvö spor á einu ári: geðrof að neðan og skap að ofan. */
export function Timalina(e: Senueigindi) {
  const a = stada(STIG, e, 1), RA = useMjukt(a.ra, 0.8), m = useMemo(() => lysa('#6a5a7a', 0.05), [])
  return <Svid>
    <Heili p={[0, 1.95, 0]} s={1.95} ljos={{ djupkjarnar: ['#ffd24a', a.dop], midheili: ['#ffd24a', a.dop * 0.8], gagnaugablad: ['#ff6a7a', a.ra], ennisblad: ['#6fb8ff', 1 - a.dop * 0.75] }} leidir={[{ k: [[0.04, 6.72, -0.12], [0.08, 6.85, 0.05], [0.12, 6.92, 0.3]], litur: '#ffd24a', magn: a.dop, n: 90, hradi: 0.2 + 0.4 * a.dop }]}
      merki={[{ p: [0.12, 6.92, 0.3], t: a.dop > 0.8 ? 'Of sterk boð' : 'Dópamín', hlid: -85, f: a.dop > 0.8 ? 'fremst' : 'daufur' }, { p: [0.55, 6.95, 0], t: a.ra > 0.6 ? 'Raddir án hljóðs' : 'Heyrnarbörkur', hlid: 85, f: a.ra > 0.6 ? 'fremst' : 'daufur' }]}>
      <Agnir n={48} litur="#ff6a7a" ljos={0.45} r={0.014} f={(i, t, o) => { if (slembi(i, 2) > RA.current) return false; const u = (slembi(i, 1) + t * 0.3) % 1, q = (slembi(i, 3) - 0.5) * 2.4; o.position.set(0.62 + 0.42 * u, 6.95 + Math.sin(q) * (0.1 + 0.35 * u), Math.cos(q) * 0.06 + (slembi(i, 4) - 0.5) * 0.4); o.scale.setScalar(Math.sin(Math.PI * u)) }} />
    </Heili>
    <Ferill y={-1.55} h={1.3} lit="#6fb8ff" f={a.sk} fylling={0} lota={12} kula="#dceaff" n={200} r={0.05} /><Merki position={[-4.1, -0.45, 0.2]} texti="Skap" flokkur="daufur" />
    <Ferill y={-3.05} h={1.45} lit="#ff6a7a" f={a.ge} lota={12} kula="#ffdce0" n={200} r={0.05} fylling={0.3} /><Merki position={[-4, -2.05, 0.2]} texti="Geðrof" flokkur="daufur" />
    <Grunnlina y={-3.05} />{Array.from({ length: 13 }, (_, i) => <mesh key={i} position={[-4.6 + (i * 9.2) / 12, -3.05, 0]} material={m} raycast={ekki}><boxGeometry args={[0.04, i % 6 ? 0.16 : 0.32, 0.08]} /></mesh>)}
    <Merki position={[4.2, -2.62, 0.3]} texti="12 mán." flokkur="daufur" />
    <Merki position={[a.x, -1.72, 0.5]} texti={a.t} flokkur={a.ge(0.28) > 0.3 || a.x ? 'fremst' : ''} />
  </Svid>
}
