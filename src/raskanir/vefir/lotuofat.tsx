import { useRef } from 'react'
import { useMjukt } from '../../sjukdomar/Senur'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { Braut, Heili, Liffaeri, stada, Svid, useSima, Vog } from './sameiginlegt/Heilanet'

/** hu: hungurboð, se: sedduboð sem fara af stað, um: umbun, br: bremsa, fy: fylling magans, ha: hvert vogin hallar. */
const STIG = [
  { hu: 0.35, se: 0.7, um: 0.35, br: 0.75, fy: 0.45, ha: -0.1, ti: 0.25, t: 'Sáttur' },
  { hu: 0.9, se: 0.05, um: 0.6, br: 0.5, fy: 0.05, ha: 0.35, ti: 0, t: 'Tómur' },
  { hu: 0.15, se: 0.95, um: 1, br: 0.12, fy: 1, ha: 1, ti: 0, t: 'Yfirfullur' },
  { hu: 0.05, se: 0.8, um: 0.12, br: 0.3, fy: 0.85, ha: 0.2, ti: 0, t: 'Óþægilega saddur' },
  { hu: 0.35, se: 0.75, um: 0.4, br: 0.95, fy: 0.45, ha: -0.35, ti: 0.12, t: 'Sáttur' },
]
/** Maginn sendir hungur og seddu til heilans, umbunin togar á móti. */
export function Togid(e: Senueigindi) {
  const a = stada(STIG, e, 2), sima = useSima(), F = useMjukt(a.fy, 0.8), v = useRef(0)
  return <Svid>
    <Heili p={[-1.5, 1.4, 0]} s={2.15} ljos={{ undirstuka: ['#7ee0c0', a.se * (a.um > 0.9 ? 0.25 : 0.9)], djupkjarnar: ['#ffd04a', a.um], ennisblad: ['#8fd0ff', a.br], mandla: ['#ff7a9a', e.stig === 3 ? 0.9 : 0.05] }}
      leidir={[{ k: [[0.05, 6.92, 0.11], [0.1, 7, 0.14], [0.15, 7.05, 0.2]], litur: '#ffd04a', magn: a.um }, { k: [[0.2, 7.45, 0.62], [0.24, 7.25, 0.42], [0.18, 7.08, 0.2]], litur: '#8fd0ff', magn: a.br }]}
      merki={[{ p: [0.15, 7.05, 0.15], t: a.um > 0.8 ? 'Umbunin togar' : 'Umbun', hlid: 95, f: a.um > 0.8 ? 'fremst' : 'daufur' }, { p: [0.12, 7.5, 0.6], t: a.br > 0.5 ? 'Bremsan heldur' : 'Veik bremsa', hlid: -80 }]} />
    <Liffaeri skra="likami" net="magi" a="#e59a86" b="#8f3f42" p={[2.6, 0.35, 0]} s={1.05} f={(m, t) => { v.current = F.current; const q = 0.82 + 0.42 * v.current, h = 0.025 * Math.sin(t * 2.2); m.scale.set(q + h, q * 0.98 - h, q + h) }} />
    <Merki position={[2.75, 1.5, 0.4]} texti={sima ? a.t : `Maginn: ${a.t.toLowerCase()}`} flokkur={a.fy > 0.8 ? 'fremst' : 'daufur'} />
    <Braut l={{ k: [[2.35, 1.35, 0.2], [1.6, 1.9, 0.35], [0.4, 1.7, 0.3], [-1.05, 1.22, 0.1]], litur: '#ff9d5c', magn: a.hu, n: 60 }} i={4} r={0.05} rorR={0.014} />
    <Braut l={{ k: [[2.1, 0.45, 0.35], [1.1, 0.35, 0.5], [-0.1, 0.65, 0.35], [-1.05, 1.1, 0.1]], litur: '#7ee0c0', magn: a.se, n: 60 }} i={5} r={0.05} rorR={0.014} />
    {!sima && <><Merki position={[1.35, 2.2, 0.3]} texti="Hungurboð" flokkur="daufur" /><Merki position={[0.75, 0.05, 0.4]} texti="Sedduboð" flokkur="daufur" /></>}
    <Vog p={[0, -2.35, 0.2]} b={2.2} halli={a.ha} titra={a.ti} vinstri="Hætta" haegri="Borða meira" litir={['#7ee0c0', '#ffd04a']} />
  </Svid>
}
