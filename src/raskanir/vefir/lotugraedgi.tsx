import { slembi } from '../../svid/Leiksvid'
import { Agnir } from '../../svid/Agnir'
import { Merki } from '../../svid/Merki'
import { useMjukt } from '../../sjukdomar/Senur'
import type { Senueigindi } from '../gerd'
import { Heili, Hjarta, Hringras, stada, Svid, useSima } from './sameiginlegt/Heilanet'

/** hv: hungur og hvöt, br: bremsa, k: kalíum í blóði, oj: óreglulegur taktur. */
const STIG = [
  { hv: 0.3, br: 0.7, k: 1, oj: 0, pu: 1.05, lota: 9, rof: null, t: 'Jafn taktur' },
  { hv: 0.8, br: 0.5, k: 0.85, oj: 0, pu: 1.1, lota: 7, rof: null, t: 'Jafn taktur' },
  { hv: 1, br: 0.12, k: 0.55, oj: 0.35, pu: 1.4, lota: 4.5, rof: null, t: 'Kalíum fer lækkandi' },
  { hv: 0.7, br: 0.2, k: 0.15, oj: 0.95, pu: 1.35, lota: 4.5, rof: null, t: 'Óreglulegur taktur' },
  { hv: 0.35, br: 0.9, k: 1, oj: 0, pu: 1.05, lota: 6, rof: 0, t: 'Jafn taktur' },
]
/** Hringurinn sem nærir sig sjálfur, heilinn sem togast á og hjartað sem þarf kalíum. */
export function Vitahringur(e: Senueigindi) {
  const a = stada(STIG, e, 2), sima = useSima(), K = useMjukt(a.k, 0.7)
  return <Svid>
    <Heili p={[-2.1, 1.35, 0]} s={1.95} ljos={{ undirstuka: ['#ffb347', a.hv], djupkjarnar: ['#ffb347', a.hv * 0.7], ennisblad: ['#8fd0ff', a.br] }}
      leidir={[{ k: [[0.05, 6.92, 0.11], [0.12, 7.02, 0.15], [0.1, 7.2, 0.4], [0.12, 7.42, 0.6]], litur: '#ffb347', magn: a.hv }, { k: [[0.2, 7.45, 0.62], [0.24, 7.25, 0.42], [0.18, 7.08, 0.2]], litur: '#8fd0ff', magn: a.br }]}
      merki={[{ p: [0.05, 6.9, 0.11], t: a.hv > 0.6 ? 'Hungrið kallar' : 'Undirstúka', hlid: 85, f: a.hv > 0.6 ? 'fremst' : 'daufur' }, { p: [0.12, 7.5, 0.6], t: a.br > 0.5 ? 'Bremsan heldur' : 'Bremsan gefur eftir', hlid: -80 }]} />
    <group position={[2.45, 0.95, 0]}><Hjarta p={[0, 0, 0]} s={1.55} pu={a.pu} ojafn={a.oj} />
      <Agnir n={70} litur="#c98aff" ljos={0.6} r={0.065} f={(i, t, o) => { if (slembi(i, 1) > K.current) return false; const q = slembi(i, 2) * 6.28 + t * (0.15 + 0.2 * slembi(i, 3)), r = 1.25 + 0.5 * slembi(i, 4); o.position.set(Math.cos(q) * r, (slembi(i, 5) - 0.5) * 2.3 + 0.1 * Math.sin(t + i), Math.sin(q) * r * 0.7) }} />
      <Merki position={[0, 1.45, 0]} texti={a.k > 0.7 ? 'Nóg kalíum' : a.k > 0.3 ? 'Minna kalíum' : 'Of lítið kalíum'} flokkur={a.k > 0.3 ? 'daufur' : 'fremst'} />{!sima && <Merki position={[0, -1.4, 0.3]} texti={a.t} flokkur={a.oj > 0.5 ? 'fremst' : 'daufur'} />}</group>
    <Hringras p={[0, -1.95, 0.3]} rx={2.9} ry={0.85} lota={a.lota} rof={a.rof} rofmerki="Reglulegar máltíðir" stodvar={[{ t: 'Strangar reglur', litur: '#8fd0ff' }, { t: 'Hungur', litur: '#ffb347' }, { t: 'Lota', litur: '#ff8fa8' }, { t: 'Skömm', litur: '#b48ad8' }]} />
  </Svid>
}
