import { useMemo } from 'react'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { Agnir } from '../../svid/Agnir'
import { Merki } from '../../svid/Merki'
import { useMjukt, useTimi } from '../../sjukdomar/Senur'
import type { Senueigindi } from '../gerd'
import { ekki, Heili, lysa, Manneskja, stada, Svid, useSima, type P3 } from './sameiginlegt/Heilanet'

/** bork: börkurinn vakir, hr: hreyfibrautin virk, br: bremsan á vöðvana í heilastofni, ligg: liggur í rúmi, ganga og slag: hreyfing, haed og tidni: heilalínurit. */
const STIG = [
  { bork: 0.05, hr: 0, br: 0, ligg: 1, ganga: 0, slag: 0, haed: 0.42, tidni: 5, t: 'Djúpsvefn', m: 'Sefur vært' },
  { bork: 0.08, hr: 1, br: 0, ligg: 0, ganga: 1, slag: 0, haed: 0.36, tidni: 6, t: 'Hluti heilans vaknar', m: 'Gengur sofandi' },
  { bork: 0.6, hr: 0.5, br: 1, ligg: 1, ganga: 0, slag: 0, haed: 0.1, tidni: 24, t: 'Dreymir', m: 'Vöðvarnir lamaðir' },
  { bork: 1, hr: 0.6, br: 1, ligg: 1, ganga: 0, slag: 0, haed: 0.07, tidni: 30, t: 'Vakandi', m: 'Getur ekki hreyft sig' },
  { bork: 0.6, hr: 1, br: 0.08, ligg: 1, ganga: 0, slag: 1, haed: 0.1, tidni: 24, t: 'Dreymir', m: 'Leikur drauminn' },
]
const STOFN: P3 = [0.03, 6.62, -0.12]
/** Börkur, hreyfibraut og vöðvabremsa sem fylgjast ekki alltaf að milli svefnstiga. */
export function Svefnstigin(e: Senueigindi) {
  const a = stada(STIG, e, 1), sima = useSima(), L = useMjukt(a.ligg, 1.6), G = useMjukt(a.ganga, 1.4), SL = useMjukt(a.slag, 1.4), H = useMjukt(a.haed, 1.2), W = useMjukt(a.tidni, 1.2), T = useTimi(0)
  const g = useMemo(() => ({ dyna: new RoundedBoxGeometry(3.1, 0.26, 1.35, 4, 0.12), koddi: new RoundedBoxGeometry(0.55, 0.2, 0.85, 4, 0.09), d: lysa('#5d6fa8', 0.08), k: lysa('#e8ecff', 0.1) }), [])
  return <Svid>
    <Heili ljos={{ ennisblad: ['#ffd27a', a.bork], hvirfilblad: ['#ffd27a', a.bork * 0.8], gagnaugablad: ['#ffd27a', a.bork * 0.7], hreyfiborkur: ['#ff8a5a', Math.max(a.bork * 0.6, a.hr * 0.9)], gyrdill: ['#ff8a5a', a.hr * 0.8], stuka: ['#ff8a5a', a.hr * 0.6], bru: ['#6f8cff', a.br] }} blik={0.5}
      leidir={[{ k: [[0.1, 7.65, 0.02], [0.08, 7.1, 0], [0.04, 6.75, -0.08], [0.02, 6.2, -0.16]], litur: '#ff8a5a', magn: a.hr * (1 - a.br * 0.85), n: 60 }, { k: [STOFN, [0.02, 6.4, -0.15], [0.02, 6.15, -0.18]], litur: '#6f8cff', magn: a.br, n: 60, hradi: 0.4 }]}
      merki={[{ p: [0.15, 7.6, 0.45], t: a.bork > 0.4 ? 'Börkurinn vakir' : 'Börkurinn sefur', hlid: sima ? 40 : 130, f: a.bork > 0.4 ? 'fremst' : 'daufur', sima: true }, { p: STOFN, t: a.br > 0.5 ? 'Vöðvabremsan á' : 'Vöðvabremsan af', hlid: -110, f: a.br > 0.5 ? 'fremst' : 'daufur' }]} />
    <Agnir n={190} litur="#9fd0ff" ljos={0.5} r={0.03} f={(i, _t, o) => { const u = i / 189, x = T.current * W.current * 0.22; o.position.set(-4.4 + 3 * u, -2.2 + H.current * Math.sin(u * W.current * 3.2 - x * 4) * (0.7 + 0.3 * Math.sin(u * 9 - x)), 0.2) }} />
    <Merki position={[-2.9, -3.05, 0.2]} texti={a.t} />
    <group position={[1.75, -2.35, 0]} rotation={[0.12, -0.25, 0]}>
      <mesh geometry={g.dyna} material={g.d} position={[0, -0.32, 0]} raycast={ekki} /><mesh geometry={g.koddi} material={g.k} position={[-1.2, -0.12, 0]} raycast={ekki} />
      <Manneskja p={[0, 0.02, 0]} s={0.175} litur={a.bork > 0.4 ? '#d8b48c' : '#a9a3cf'} hreyfa={(m, t) => { const l = L.current, s = 1 - l; m.rotation.set((-Math.PI / 2) * l, (Math.PI / 2) * l + s * (Math.cos(t * 0.5) > 0 ? 0.9 : -0.9), 0, 'YXZ'); m.position.set(l * 0.6 + s * (1.5 + 3.2 * Math.sin(t * 0.5)), 1 * l + s * 5.6, s * 5) }}
        stelling={(t) => ({ haegri: 0.45 * G.current * Math.sin(t * 3), vinstri: -0.45 * G.current * Math.sin(t * 3), armarF: 0.35 * G.current + 1.1 * SL.current * Math.max(0, Math.sin(t * 4.3)), armarU: 0.6 * SL.current * Math.max(0, Math.sin(t * 5.1 + 1)), hofud: 0.2 * SL.current * Math.sin(t * 3.3) })} />
    </group>
    <Merki position={[1.9, a.ligg ? -1.35 : 0.35, 0.5]} texti={a.m} flokkur={a.t === 'Djúpsvefn' ? '' : 'fremst'} />
  </Svid>
}
