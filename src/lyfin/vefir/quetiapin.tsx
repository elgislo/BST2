import { useThree } from '@react-three/fiber'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Hlutaeigindi, Senueigindi } from '../sena'
import { Blodrur, lerp, type P3, Skurdur } from './sameiginlegt/grunnur'
import { Fitulag } from './sameiginlegt/himna'
import { Kurfa } from './sameiginlegt/kurfa'
import { FYRRI, SEINNI, Skel } from './sameiginlegt/taugaendi'

const LYF = '#7fe0b0', DOP = '#ff7ad0', HIS = '#ff8a5a', NOR = '#7fd4ff'

/* ---------- Taugamótin: lyfið sest og losnar aftur svo dópamín kemst að á milli ---------- */
const VX = [-1.75, -0.88, 0, 0.88, 1.75], VY = (x: number) => -0.62 - 0.06 * Math.abs(x), HR = 0.17
/** Staða viðtaka i á tímanum t: hvar hann er í hringnum. Lyfið situr fyrri hlutann og dópamín kemst að í lokin. */
const lota = (i: number, t: number) => (t * HR + slembi(i, 1269)) % 1
const situr = (u: number) => mjuk(0, 0.08, u) * (1 - mjuk(0.6, 0.7, u)), dop = (u: number) => mjuk(0.72, 0.78, u) * (1 - mjuk(0.92, 0.98, u))
export function Taugamot({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.8), g = useNet('mark-quetiapin')
  const vi = useVef({ a: '#8fb6e8', b: '#3a5488', tid: 2.4, hryf: 0.03 }), bl = useVef({ a: '#e88ad0', b: '#7a3468', tid: 3, hryf: 0.02, gljai: 0.5 })
  /** Án lyfs sest dópamín tvisvar í hverri lotu. */
  const magn = (i: number, t: number) => { const u = lota(i, t), an = Math.max(dop(u), mjuk(0.1, 0.16, u) * (1 - mjuk(0.5, 0.58, u))); return lerp(an, dop(u), L.current) }
  return <group position={sima ? [0, 1.15, 0] : [0.8, 0.4, 0]} scale={sima ? 0.62 : 0.86}>
    <Skel pk={FYRRI} a="#d88ab8" b="#7a3560" /><Skel pk={SEINNI} a="#8d86a8" b="#3f3a5e" />
    {VX.map((x) => <group key={x} position={[x, VY(x), 0.75]} scale={0.27}><mesh geometry={g.mark} material={vi} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#c4dcf6" /></group>)}
    <Blodrur n={11} e={bl} f={(i, t, o) => { o.position.set(-1.35 + (i % 6) * 0.54 + 0.04 * Math.sin(t + i), 0.95 + Math.floor(i / 6) * 0.65 + 0.04 * Math.cos(t * 1.2 + i), 0.2); o.scale.setScalar(0.85) }} />
    {/* Dópamín svífur um bilið */}
    <Agnir n={46} litur={DOP} ljos={0.7} r={0.075} f={(i, t, o) => { const u = (t * 0.14 + slembi(i, 1270)) % 1; o.position.set((slembi(i, 1271) - 0.5) * 3.9 + 0.12 * Math.sin(t * 2 + i), lerp(0.24, -0.22, u) + 0.05 * Math.sin(t * 3 + i), 0.7 + 0.45 * slembi(i, 1272)); o.scale.setScalar(Math.min(1, u * 10, (1 - u) * 5)) }} />
    {/* Það sem situr í viðtökunum */}
    <Agnir n={VX.length} litur={DOP} ljos={0.9} r={0.105} f={(i, t, o) => { const s = magn(i, t); if (s < 0.02) return false; o.position.set(VX[i], VY(VX[i]) + 0.17 + 0.35 * (1 - s), 1); o.scale.setScalar(s) }} />
    <Agnir n={VX.length} litur={LYF} ljos={0.6} f={(i, t, o) => { const s = situr(lota(i, t)) * L.current; if (s < 0.02) return false; o.position.set(VX[i], VY(VX[i]) + 0.17 + 0.6 * (1 - s), 1.02 + 0.2 * (1 - s)); o.rotation.set(0.4, t * 0.6 + i, 0); o.scale.setScalar(Math.min(1, s * 1.6)) }}><octahedronGeometry args={[0.16, 0]} /></Agnir>
    {lyf && <Agnir n={14} litur={LYF} ljos={0.5} f={(i, t, o) => { o.position.set((slembi(i, 1273) - 0.5) * 6 + 0.2 * Math.sin(t * 0.6 + i), -0.15 + 0.35 * Math.sin(t * 0.8 + i * 2), 1.15 + 0.3 * slembi(i, 1274)); o.rotation.set(t * 0.5 + i, i, 0); o.scale.setScalar(L.current) }}><octahedronGeometry args={[0.09, 0]} /></Agnir>}
    {/* Boð niður í frumuna þegar dópamín situr í viðtaka */}
    <Agnir n={60} litur="#fff3b0" ljos={1.1} r={0.075} f={(i, t, o) => { const k = i % VX.length, u = (slembi(i, 1275) + t * 0.42) % 1, a = magn(k, t - u * 0.8); if (a < 0.5) return false; const y = -1.15 - 2.9 * u; o.position.set(VX[k] * (1 - 0.85 * u), y, 0.5 - 0.3 * u); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
    <Merki position={[-1.75, -0.55, 1.1]} hlid={sima ? -8 : -70} texti="D2-viðtakar" flokkur="lina daufur" />
    <Merki position={sima ? [0, 2.75, 0.8] : [1.9, 1.2, 0.9]} hlid={sima ? undefined : 60} texti={lyf ? 'Lyfið sest og losnar aftur' : 'Dópamín losnar'} flokkur={(sima ? '' : 'lina ') + (lyf ? 'fremst' : '')} />
    <Merki position={[0.2, sima ? -3 : -2.3, 0.7]} hlid={sima ? undefined : 70} texti={lyf ? 'Færri boð' : 'Mörg boð'} flokkur={(sima ? '' : 'lina ') + (lyf ? 'fremst' : '')} />
  </group>
}

/* ---------- Þrenns konar viðtakar. Lyfið sest fyrst þar sem það festist best. ---------- */
const HX = [-4.1, 0, 4.1], SV: P3[] = [[-0.85, 0, 0], [0.85, 0, 0], [-0.62, 0, -1.7], [1.05, 0, -1.7]], NOFN: [string, string][] = [['H1', 'syfja'], ['α1', 'svimi'], ['D2', 'geðrof']]
/** Hve margir af fjórum viðtökum eru setnir þegar lítið og mikið er af lyfinu, eftir Ki 6,9, 22 og 380 nM. */
const SETNIR = [[3, 4], [2, 4], [0, 2]], ROD = [0, 3, 1, 2]
export function Vidtakar({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.7), g = [useNet('mark-mirtazapin'), useNet('mark-xylometazolin'), useNet('mark-quetiapin')]
  const e = [useVef({ a: '#d8604e', b: '#6e221c', tid: 2.4, hryf: 0.03 }), useVef({ a: '#5fa8c8', b: '#22536e', tid: 2.4, hryf: 0.03 }), useVef({ a: '#8f8ad8', b: '#3a3478', tid: 2.4, hryf: 0.03 })], fl = ['#f4c0b4', '#bfe4f4', '#cfccf4'], BOD = [HIS, NOR, DOP]
  /** Hve fast lyfið situr í viðtaka j í hópi h, frá 0 til 1. */
  const s = (h: number, j: number) => Math.min(1, Math.max(0, lerp(SETNIR[h][0], SETNIR[h][1], L.current) - ROD[j]))
  return <group position={sima ? [0, 0.95, 0] : [0.9, 0, 0]} rotation={[0.62, 0, 0]} scale={sima ? 0.4 : 0.68}>
    <Fitulag w={14} d={3.6} y={0} k={0.95} gat={(x, z) => HX.some((h) => SV.some((p) => Math.hypot(x - h - p[0], z - p[2]) < 0.72))} />
    {HX.map((x, h) => SV.map((p, j) => <group key={`${h}${j}`} position={[x + p[0], 0.1, p[2]]} scale={0.58}><mesh geometry={g[h].mark} material={e[h]} raycast={() => null} /><Skurdur g={g[h].mark_flotur} litur={fl[h]} /></group>))}
    {/* Boðefni líkamans í lausum viðtökum */}
    {HX.map((x, h) => <Agnir key={h} n={4} litur={BOD[h]} ljos={0.75} r={0.17} f={(j, t, o) => { const q = 1 - s(h, j); if (q < 0.05) return false; o.position.set(x + SV[j][0], 0.42 + 0.03 * Math.sin(t * 2 + j), SV[j][2] + 0.5); o.scale.setScalar(q) }} />)}
    <Agnir n={12} litur={LYF} ljos={0.6} f={(i, t, o) => { const h = Math.floor(i / 4), j = i % 4, q = s(h, j); if (q < 0.03) return false; o.position.set(HX[h] + SV[j][0], lerp(2.4, 0.42, q), SV[j][2] + 0.55); o.rotation.set(0.4, t * 0.5 + i, 0); o.scale.setScalar(Math.min(1, q * 2)) }}><octahedronGeometry args={[0.27, 0]} /></Agnir>
    {/* Laust lyf: fátt og svo margt */}
    <Agnir n={48} litur={LYF} ljos={0.45} f={(i, t, o) => { if ((i + 0.5) / 48 > lerp(0.16, 1, L.current)) return false; o.position.set(-6.3 + 12.6 * slembi(i, 1276) + 0.25 * Math.sin(t * 0.7 + i), 1.75 + 1.7 * slembi(i, 1277) + 0.12 * Math.cos(t + i), -1.6 + 2.2 * slembi(i, 1278)); o.rotation.set(t * 0.4 + i, i, 0) }}><octahedronGeometry args={[0.15, 0]} /></Agnir>
    {HX.map((x, h) => <Merki key={x} position={[x, -1.55, 1.2]} texti={sima ? `${NOFN[h][0]}: ${NOFN[h][1]}` : `${NOFN[h][0]}-viðtaki: ${NOFN[h][1]}`} flokkur={h === 0 || lyf ? 'fremst' : 'daufur'} />)}
  </group>
}

/* Hlutfall D2-viðtaka sem lyfið situr á: 58 til 64% eftir 2 til 3 tíma og 0 til 27% eftir 12 tíma. */
const SETID = (t: number) => (t <= 0 ? 0.08 : t < 2.2 ? 0.08 + 0.53 * mjuk(0, 2.2, t) : 0.61 * Math.exp(-(t - 2.2) * 0.15))
export const Dagur = ({ gildi: v }: Hlutaeigindi) => <Kurfa v={v} max={15.5} linur={[{ f: (t) => (t < 12 ? SETID(t) : Math.max(SETID(t), 0.14 + SETID(t - 12) * 0.78)), litur: LYF, nafn: 'Setnir D2-viðtakar' }, { f: () => 0.78, litur: '#ff8a7a', nafn: '78%: stirðleiki líklegri', strik: true }]} mork={[[12, '20:00']]} lysing="Um 60% D2-viðtaka eru setnir tveimur til þremur tímum eftir töflu en innan við þriðjungur eftir tólf tíma. Hætta á stirðleika eykst þegar meira en 78% eru setnir" vinstri="8:00" haegri="23:30" />
