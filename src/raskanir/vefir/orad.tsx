import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt } from '../../sjukdomar/Senur'
import type { Senueigindi } from '../gerd'
import { Ferill, Grunnlina, Heili, stada, Svid, toppur, useSima } from './sameiginlegt/Heilanet'

/** ach: asetýlkólín, bol: bólguboð, thoka: þokan. f: skýrleiki yfir sólarhringinn, u er 0 að morgni og 1 næsta morgun. */
const STIG = [
  { ach: 1, bol: 0, thoka: 0, f: (u: number) => 0.86 + 0.02 * Math.sin(u * 12), t: 'Skýr allan daginn', m: '' },
  { ach: 0.22, bol: 1, thoka: 1, f: (u: number) => 0.42 - 0.3 * toppur(u, 0.68, 0.22) + 0.16 * Math.sin(u * 24), t: 'Sveiflast og versnar á kvöldin', m: 'fremst' },
  { ach: 0.15, bol: 0.85, thoka: 0.85, f: (u: number) => 0.24 - 0.12 * toppur(u, 0.68, 0.25) + 0.06 * Math.sin(u * 17), t: 'Sljóleiki sem fáir taka eftir', m: 'fremst' },
  { ach: 0.65, bol: 0.25, thoka: 0.3, f: (u: number) => 0.28 + 0.52 * u + 0.08 * Math.sin(u * 20), t: 'Lengri skýr tímabil', m: '' },
  { ach: 0.85, bol: 0, thoka: 0.04, f: (u: number) => 0.7 + 0.02 * Math.sin(u * 12), t: 'Hjá sumum aðeins lægra en áður', m: '' },
]
/** Asetýlkólín frá grunnframheila út í börk, bólguboð að neðan og þoka sem sest yfir. */
export function Thokan(e: Senueigindi) {
  const a = stada(STIG, e, 1), sima = useSima(), TH = useMjukt(a.thoka, 0.9)
  return <Svid>
    <Heili p={[0, 1.55, 0]} s={2.45} blik={0.25} ljos={{ ennisblad: ['#7fe0c8', a.ach * 0.55], hvirfilblad: ['#7fe0c8', a.ach * 0.45], gagnaugablad: ['#7fe0c8', a.ach * 0.35], stuka: ['#7fe0c8', a.ach * 0.5], midheili: ['#ff8a5a', a.bol * 0.5] }}
      leidir={[
        { k: [[0.08, 6.86, 0.22], [0.12, 7.05, 0.6], [0.14, 7.4, 0.62], [0.12, 7.62, 0.35]], litur: '#7fe0c8', magn: a.ach, n: 40 },
        { k: [[0.08, 6.86, 0.22], [0.14, 7.2, 0.1], [0.16, 7.62, -0.1]], litur: '#7fe0c8', magn: a.ach, n: 34 },
        { k: [[0.08, 6.86, 0.22], [0.2, 7.12, -0.2], [0.18, 7.38, -0.6], [0.12, 7.1, -0.82]], litur: '#7fe0c8', magn: a.ach, n: 40 },
        { k: [[0.02, 5.98, -0.18], [0.02, 6.4, -0.12], [0.06, 6.75, 0], [0.12, 7.1, 0.12]], litur: '#ff8a5a', magn: a.bol, n: 60, hradi: 0.2, dreif: 0.12 },
      ]}
      merki={[{ p: [0.08, 6.86, 0.22], t: a.ach < 0.5 ? 'Lítið asetýlkólín' : 'Asetýlkólín', hlid: sima ? 40 : 135, f: a.ach < 0.5 ? 'fremst' : 'daufur', sima: true }, ...(a.bol > 0.5 ? [{ p: [0.02, 6.2, -0.15] as [number, number, number], t: 'Bólguboð', hlid: -100, f: 'fremst' }] : [])]} />
    <Agnir n={46} litur="#b4aacb" ljos={0.22} gegn={0.07} f={(i, t, o) => { const k = slembi(i, 1) * 6.28 + t * (0.05 + 0.06 * slembi(i, 2)), v = TH.current * (0.75 + 0.25 * Math.sin(t * 0.5 + i)); if (v < 0.02) return false; o.position.set(Math.cos(k) * (0.5 + 1.6 * slembi(i, 3)), 1.6 + (slembi(i, 4) - 0.5) * 2.2 + 0.1 * Math.sin(t * 0.6 + i), 0.5 + Math.sin(k) * 1.1); o.scale.set(1.5 * v, 0.8 * v, v) }}><sphereGeometry args={[0.62, 24, 18]} /></Agnir>
    <Agnir n={13} litur="#1d1836" ljos={0} f={(i, _t, o) => { const u = i / 12, d = Math.sin(Math.PI * Math.min(1, Math.max(0, (u - 0.62) / 0.3))); o.position.set(-4.1 + 8.2 * u, -2.72, -0.35); o.scale.set(1, 0.35 + d, 1) }}><boxGeometry args={[0.6, 0.12, 0.2]} /></Agnir>
    <Ferill f={a.f} lit="#ffd27a" x={[-4.1, 4.1]} y={-2.55} h={1.75} kula="#fff0c8" lota={11} fylling={0.08} />
    <Grunnlina x={[-4.1, 4.1]} y={-2.57} />
    <Merki position={[-3.6, -2.85, 0.1]} texti="Morgunn" flokkur="daufur" /><Merki position={[1.45, -2.85, 0.1]} texti="Kvöld" flokkur="daufur" /><Merki position={[3.2, -2.85, 0.1]} texti="Nótt" flokkur="daufur" />
    <Merki position={[2.55, -0.62, 0.2]} texti={a.t} flokkur={a.m} />
  </Svid>
}
