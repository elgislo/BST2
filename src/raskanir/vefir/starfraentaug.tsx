import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { Braut, Heili, Manneskja, stada, Svid, type Stelling } from './sameiginlegt/Heilanet'

/** at: athygli og væntingar, ag: samanburðurinn, b: boð niður í hvorn fót (hægri er sá máttlausi). */
const STIG = [
  { at: 0.05, ag: 0.8, bh: 0.9, bv: 0.9, t: 'Báðir fætur svara', u: 'Hreyfing án umhugsunar' },
  { at: 0.4, ag: 0.5, bh: 0.45, bv: 0.9, t: 'Fóturinn titrar', u: 'Eitthvað er að' },
  { at: 1, ag: 0.1, bh: 0.06, bv: 0.9, t: 'Fóturinn svarar ekki', u: '„Hann hreyfist ekki“' },
  { at: 0.15, ag: 0.45, bh: 0.9, bv: 0.9, t: 'Krafturinn kemur', u: 'Hugurinn við hinn fótinn' },
  { at: 0.15, ag: 0.85, bh: 0.75, bv: 0.9, t: 'Hreyfingin lærð aftur', u: 'Athyglin annars staðar' },
]
const S: ((t: number) => Stelling)[] = [
  (t) => ({ haegri: 0.42 * Math.sin(t * 2.4), vinstri: -0.42 * Math.sin(t * 2.4), armarF: 0.05 }),
  (t) => ({ haegri: 0.12 * Math.sin(t * 2.4) + 0.05 * Math.sin(t * 23), vinstri: -0.35 * Math.sin(t * 2.4) }),
  (t) => ({ haegri: 0.02 * Math.sin(t * 19), vinstri: -0.3 * Math.max(0, Math.sin(t * 1.4)), hofud: 0.35 }),
  (t) => { const q = Math.max(0, Math.sin(t * 1.4)); return { vinstri: -0.75 * q, haegri: 0.3 * q } },
  (t) => ({ haegri: 0.32 * Math.sin(t * 2), vinstri: -0.38 * Math.sin(t * 2) }),
]
/** Fóturinn sem svarar ekki þegar reynt er á hann en vinnur þegar hugurinn er annars staðar. */
export function Fotur(e: Senueigindi) {
  const a = stada(STIG, e, 2), i = STIG.indexOf(a)
  return <Svid>
    <Heili p={[-2, 1.15, 0]} s={2.2} ljos={{ hreyfiborkur: ['#ffc24a', Math.max(a.bh, 0.4)], ennisblad: ['#ff6a8a', a.at], hvirfilblad: ['#7ee0c0', a.ag], mandla: ['#ff6a8a', a.at * 0.7] }}
      leidir={[{ k: [[0.15, 7.45, 0.55], [0.2, 7.62, 0.3], [0.12, 7.62, 0.05]], litur: '#ff6a8a', magn: a.at, n: 50 }, { k: [[0.1, 7.65, 0.02], [0.12, 7.2, 0.02], [0.04, 6.8, -0.06], [0.02, 6.35, -0.2]], litur: '#ffc24a', magn: (a.bh + a.bv) / 2, n: 60 }]}
      merki={[{ p: [0.15, 7.5, 0.6], t: a.u, hlid: -75, f: a.at > 0.6 ? 'fremst' : 'daufur', sima: a.at > 0.6 }, { p: [0.1, 7.6, -0.45], t: a.ag > 0.6 ? 'Ég stýri þessu' : 'Ekki mín hreyfing', hlid: 80 }]} />
    <Manneskja p={[2.2, -0.35, 0]} s={0.3} snun={[0, -0.55, 0]} gegn={0.5} stelling={S[i]}>
      <Braut l={{ k: [[0, 6.6, 0], [0, 4.5, -0.2], [0, 1.2, -0.2], [0.75, -0.6, 0], [0.9, -2, 0.1]], litur: '#ffc24a', magn: a.bv, n: 60, dreif: 0.12 }} i={6} r={0.12} rorR={0.04} />
      <Braut l={{ k: [[-0.05, 6.6, 0], [-0.05, 4.5, -0.2], [-0.05, 1.2, -0.2], [-0.75, -0.6, 0], [-0.9, -2, 0.1]], litur: a.bh < 0.3 ? '#ff6a8a' : '#ffc24a', magn: a.bh, n: 60, dreif: 0.12 }} i={7} r={0.12} rorR={0.04} />
    </Manneskja>
    <Merki position={[2.2, -3.2, 0.4]} texti={a.t} flokkur={i === 2 || i === 3 ? 'fremst' : ''} />
  </Svid>
}
