import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt } from '../../sjukdomar/Senur'
import type { Senueigindi } from '../gerd'
import { Braut, Heili, stada, Svid, useSima, Vog, type P3 } from './sameiginlegt/Heilanet'
import { Slanga } from './sameiginlegt/Slanga'

/** hv: hvatning, br: bremsa, no: nituroxíð í æðaveggnum, na: noradrenalín, vidd: vídd æðar 0 til 1, skella: þykknun í veggnum. */
const STIG = [
  { hv: 0.9, br: 0.25, no: 1, na: 0.05, vidd: 1, skella: 0, halli: -0.7, t: 'Æðin er opin', f: '', h: 'Áhugi og öryggi' },
  { hv: 0.6, br: 1, no: 0.18, na: 1, vidd: 0.12, skella: 0, halli: 0.85, t: 'Noradrenalín þrengir', f: 'fremst', h: 'Kvíði' },
  { hv: 0.08, br: 0.55, no: 0.15, na: 0.2, vidd: 0.32, skella: 0, halli: 0.6, t: 'Engin boð koma niður', f: 'fremst', h: 'Hvatningin dvínar' },
  { hv: 0.9, br: 0.25, no: 0.22, na: 0.1, vidd: 0.3, skella: 1, halli: -0.65, t: 'Veggurinn svarar illa', f: 'fremst', h: 'Áhuginn er til staðar' },
  { hv: 0.8, br: 0.35, no: 0.85, na: 0.08, vidd: 0.88, skella: 0.3, halli: -0.45, t: 'Æðin opnast aftur', f: '', h: 'Minni kvíði' },
]
const AED: P3[] = [[2.5, 2.7, 0], [2.65, 1.5, 0], [2.45, 0.3, 0], [2.6, -1, 0]]
/** Hvatning og bremsa í heila, boðin niður mænuna og æðin sem svarar þeim. */
export function Vogin(e: Senueigindi) {
  const a = stada(STIG, e, 1), sima = useSima(), W = useMjukt(a.vidd, 0.8), NO = useMjukt(a.no, 1), NA = useMjukt(a.na, 1), SK = useMjukt(a.skella, 0.8), innri = (u: number, t: number) => (0.17 + 0.42 * W.current) * (1 + 0.04 * Math.sin(t * 5.2)) * (1 - 0.35 * SK.current * Math.exp(-(((u - 0.55) / 0.13) ** 2)))
  return <Svid>
    <Heili p={[-1.45, 1.55, 0]} s={2.1} blik={0.3} ljos={{ gyrdill: ['#ffb05a', a.hv * 0.4], undirstuka: ['#ffb05a', a.hv * 0.9], ennisblad: ['#6fa8ff', a.br * 0.6], mandla: ['#6fa8ff', a.br * 0.7] }}
      leidir={[{ k: [[0.05, 6.92, 0.11], [0.04, 6.72, -0.05], [0.02, 6.05, -0.17]], litur: '#ffb05a', magn: a.hv * (1 - 0.75 * a.br), n: 50 }, { k: [[0.15, 7.45, 0.6], [0.12, 7.15, 0.35], [0.06, 6.93, 0.14]], litur: '#6fa8ff', magn: a.br, n: 40 }]}
      merki={[{ p: [0.15, 7.5, 0.6], t: a.h, hlid: sima ? 20 : 60, f: a.f || 'daufur', sima: true }]} />
    <Braut l={{ k: [[-1.42, -0.42, -0.35], [-1.2, -0.85, -0.2], [0.1, -0.78, 0], [1.35, -0.2, 0], [1.95, 0.35, 0]], litur: a.na > 0.5 ? '#6fa8ff' : '#ffb05a', magn: a.na > 0.5 ? 0.9 : a.hv * (1 - 0.5 * a.br), n: 70, hradi: 0.3 }} i={4} r={0.05} rorR={0.03} />
    <Slanga k={AED} litur="#b04a50" gegn={0.24} n={60} vidd={() => 0.4 + 0.42 * W.current} /><Slanga k={AED} litur="#e08a8a" gegn={0.32} n={70} vidd={innri} />
    <Agnir n={90} litur="#c8303a" ljos={0.12} f={(i, t, o) => { const u = (slembi(i, 1) + t * (0.07 + 0.09 * W.current)) % 1; if (slembi(i, 2) > 0.3 + 0.7 * W.current) return false; const y = 2.65 - 3.6 * u, r = innri(u, t) * 0.72 * Math.sqrt(slembi(i, 3)), h = slembi(i, 4) * 6.28; o.position.set(2.55 + 0.1 * Math.sin((2.7 - y) * 2.1) + r * Math.cos(h), y, r * Math.sin(h)); o.rotation.set(1.3 + i, t + i, 0); o.scale.setScalar(0.85 * Math.min(1, u * 12, (1 - u) * 12)) }}><torusGeometry args={[0.075, 0.046, 12, 26]} /></Agnir>
    <Agnir n={64} litur="#8fe0b0" ljos={0.35} r={0.045} f={(i, t, o) => { if (slembi(i, 5) > NO.current) return false; const u = (slembi(i, 6) + t * 0.35) % 1, h = slembi(i, 7) * 6.28, r = 0.2 + 0.42 * W.current + 0.24 * u; o.position.set(2.55 + r * Math.cos(h), 2.4 - 3.2 * slembi(i, 8), r * Math.sin(h)); o.scale.setScalar(Math.sin(u * Math.PI)) }} />
    <Agnir n={60} litur="#6fa8ff" ljos={0.35} r={0.055} f={(i, t, o) => { if (slembi(i, 5) > NA.current) return false; const u = (slembi(i, 6) + t * 0.3) % 1, h = slembi(i, 7) * 6.28, r = 1.05 - 0.5 * u; o.position.set(2.55 + r * Math.cos(h), 2.4 - 3.2 * slembi(i, 8), r * Math.sin(h)); o.scale.setScalar(Math.sin(u * Math.PI)) }} />
    <Merki position={[2.6, -1.4, 0.3]} texti={a.t} flokkur={a.f} />{a.no > 0.6 && <Merki position={[3.1, 1.2, 0.3]} texti="Nituroxíð" flokkur="lina" hlid={sima ? 10 : 40} />}
    <Vog halli={a.halli} vinstri="Hvetur" haegri="Bremsar" litir={['#e09a48', '#5a8ae0']} p={[-1.3, -2.35, 0.2]} b={sima ? 1.3 : 1.75} />
  </Svid>
}
