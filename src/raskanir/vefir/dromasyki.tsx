import { useMemo } from 'react'
import { slembi } from '../../svid/Leiksvid'
import { Agnir } from '../../svid/Agnir'
import { Merki } from '../../svid/Merki'
import { gull, useMjukt } from '../../sjukdomar/Senur'
import type { Senueigindi } from '../gerd'
import { Heili, Manneskja, stada, Svid, useSima, Vog, type P3 } from './sameiginlegt/Heilanet'

/** f: hlutfall órexínfruma sem lifir. titra: hve óstöðugur rofinn er. mattur: vöðvarnir missa kraft af og til. */
const STIG = [
  { f: 1, halli: -0.9, titra: 0, mattur: 0, boð: 1, merki: 'Órexínfrumur' },
  { f: 0.45, halli: -0.6, titra: 0.25, mattur: 0, boð: 0.45, merki: 'Frumunum fækkar' },
  { f: 0.08, halli: -0.1, titra: 1, mattur: 0, boð: 0.08, merki: 'Órexín vantar' },
  { f: 0.08, halli: 0, titra: 1, mattur: 1, boð: 0.08, merki: 'Órexín vantar' },
  { f: 0.08, halli: -0.7, titra: 0.2, mattur: 0, boð: 0.75, merki: 'Lyf hermir eftir órexíni' },
]
const U: P3 = [0.05, 6.93, 0.14], FR = gull(70)
const BRAUTIR: P3[][] = [[U, [0.06, 6.85, 0], [0.03, 6.68, -0.12]], [U, [0.1, 7.1, 0.35], [0.2, 7.4, 0.62]], [U, [0.12, 7.2, 0.1], [0.24, 7.6, 0.05]], [U, [0.06, 7.05, -0.25], [0.18, 7.35, -0.6]]]
/** Órexínfrumur í undirstúku halda rofanum milli vöku og draumsvefns stöðugum. */
export function Rofinn(e: Senueigindi) {
  const a = stada(STIG, e, 3), sima = useSima(), F = useMjukt(a.f, 0.8), M = useMjukt(a.mattur, 2), leidir = useMemo(() => BRAUTIR.map((k) => ({ k, litur: a === STIG[4] ? '#8fe0ff' : '#ffb04a', magn: a.boð })), [a])
  return <Svid>
    <Heili ljos={{ undirstuka: ['#e8a0c8', 0.15] }} leidir={leidir} merki={[{ p: U, t: a.merki, hlid: sima ? 60 : 130, f: 'fremst', sima: true }, { p: [0.03, 6.62, -0.12], t: 'Heilastofn', hlid: -90 }]}>
      <Agnir n={70} litur="#ffb04a" ljos={0.8} r={0.014} f={(i, t, o) => { const v = Math.min(1, Math.max(0, F.current * 70 - i)), q = FR[(i * 29) % 70]; if (v <= 0) return false; const r = 0.07 + 0.03 * slembi(i); o.position.set(U[0] + q.x * r * 1.1, U[1] + q.y * r, U[2] - 0.03 + q.z * r); o.scale.setScalar(v * (1 + 0.25 * Math.sin(t * 6 + i * 2))) }} />
    </Heili>
    <Vog halli={a.halli} titra={a.titra} vinstri="Vaka" haegri="Draumsvefn" litir={['#ffb45a', '#ff7ad0']} p={[-1.1, -2, 0.2]} b={1.7} rot="Rofinn" />
    <Manneskja p={[2.75, -1.75, 0]} s={0.185} litur="#c9a8d8" stelling={(t) => { const k = M.current * Math.max(0, Math.sin(t * 0.9)) ** 0.5; return { hofud: 0.55 * k, haegri: -0.32 * k, vinstri: -0.22 * k, armarU: -0.05 * k } }} hreyfa={(g, t) => { const k = M.current * Math.max(0, Math.sin(t * 0.9)) ** 0.5; g.position.y = -0.7 * k; g.rotation.x = 0.14 * k }} />
    {a.mattur > 0 && <Merki position={[2.75, 0.1, 0.4]} texti="Vöðvarnir slaka skyndilega" flokkur="fremst" />}
  </Svid>
}
