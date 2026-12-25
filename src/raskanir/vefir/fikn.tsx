import type { Senueigindi } from '../gerd'
import { Heili, Hringras, stada, Svid } from './sameiginlegt/Heilanet'

/** um: umbun, st: streita, br: bremsa framheila, lo: löngun. rof er þar sem hringurinn rofnar. */
const STIG = [
  { um: 1, st: 0.05, br: 0.85, lo: 0.1, kr: 0.5, lota: 9, rof: null, u: 'Umbunin er sterk', b: 'Góð stjórn' },
  { um: 0.5, st: 0.35, br: 0.6, lo: 0.4, kr: 0.75, lota: 7, rof: null, u: 'Umbunin dofnar', b: 'Minni stjórn' },
  { um: 0.15, st: 1, br: 0.15, lo: 0.8, kr: 1, lota: 4.5, rof: null, u: 'Lítil umbun', b: 'Veik bremsa' },
  { um: 0.35, st: 0.5, br: 0.2, lo: 1, kr: 1, lota: 4, rof: null, u: 'Kveikja vekur minningu', b: 'Veik bremsa' },
  { um: 0.5, st: 0.15, br: 0.9, lo: 0.25, kr: 0.8, lota: 5, rof: 2, u: 'Annað gleður á ný', b: 'Bremsan heldur' },
]
/** Þrepin þrjú í heilanum og hringurinn sem þau mynda. */
export function Hringurinn(e: Senueigindi) {
  const a = stada(STIG, e, 2)
  return <Svid>
    <Heili s={2.6} p={[0, 1.45, 0]} ljos={{ djupkjarnar: ['#ffb347', a.um], mandla: ['#ff6a8a', a.st], ennisblad: ['#8fd0ff', a.br], undirstuka: ['#ff6a8a', a.st * 0.6] }}
      leidir={[
        { k: [[0.04, 6.7, -0.08], [0.1, 6.9, 0.08], [0.15, 7.03, 0.2]], litur: '#ffb347', magn: a.um },
        { k: [[0.25, 6.87, 0.1], [0.14, 6.98, 0.14], [0.1, 7.2, 0.4], [0.12, 7.42, 0.62]], litur: '#c98aff', magn: a.lo, hradi: 0.35 },
        { k: [[0.2, 7.45, 0.62], [0.24, 7.25, 0.42], [0.18, 7.08, 0.2]], litur: '#8fd0ff', magn: a.br },
      ]}
      merki={[{ p: [0.15, 7.05, 0.15], t: a.u, hlid: 95, f: a.um > 0.6 ? 'fremst' : 'daufur', sima: true }, { p: [0.15, 7.5, 0.65], t: a.b, hlid: -80 }, { p: [0.25, 6.85, 0.1], t: a.st > 0.7 ? 'Streitan logar' : 'Mandla', hlid: 90, f: a.st > 0.7 ? 'fremst' : 'daufur' }]} />
    <Hringras stodvar={[{ t: 'Umbun', litur: '#ffb347' }, { t: 'Löngun', litur: '#c98aff' }, { t: 'Fráhvörf', litur: '#ff6a8a' }].map((_, i, q) => q[[0, 2, 1][i]])} lota={a.lota} kraftur={a.kr} rof={a.rof} rofmerki="Annað val" />
  </Svid>
}
