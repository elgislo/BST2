import { useThree } from '@react-three/fiber'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Hlutaeigindi, Senueigindi } from '../sena'
import { Blodrur, lerp, Skurdur } from './sameiginlegt/grunnur'
import { Fitulag } from './sameiginlegt/himna'
import { Kurfa } from './sameiginlegt/kurfa'
import { FYRRI, SEINNI, Skel } from './sameiginlegt/taugaendi'

const LYF = '#ffb03a', DOP = '#ff7ad0', ELDRA = '#8fb0c8', BOD = '#fff3b0'

/* ---------- Þrír eins viðtakar hlið við hlið: dópamín, lyfið og eldra geðrofslyf ---------- */
const HX = [-3, 0, 3]
/** Styrkur boðanna með lyfi: fullur með dópamíni, um fjórðungur með lyfinu, enginn með eldra lyfi. */
const STYRKUR = [1, 0.25, 0]
export function Halfbod({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.8), g = useNet('mark-quetiapin')
  const vi = useVef({ a: '#8fb6e8', b: '#3a5488', tid: 2.4, hryf: 0.03 })
  const nofn = lyf ? (sima ? ['Dópamín', 'Aripíprasól', 'Eldra lyf'] : ['Dópamín: full boð', 'Aripíprasól: dauf boð', 'Eldra lyf: engin boð']) : ['', 'Dópamín: full boð', '']
  const gildi = (h: number) => lerp(1, STYRKUR[h], L.current)
  return <group position={sima ? [0.3, 1.3, 0] : [0.9, 0.3, 0]} rotation={[0.24, 0, 0]} scale={sima ? 0.47 : 0.8}>
    <Fitulag w={10.4} d={2.6} y={0} k={0.95} gat={(x, z) => HX.some((h) => Math.hypot(x - h, z) < 1.15)} />
    {HX.map((x) => <group key={x} position={[x, 0.1, 0]} scale={0.95}><mesh geometry={g.mark} material={vi} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#9db9d8" /></group>)}
    {/* Það sem situr í vasanum. Dópamín víkur fyrir lyfjunum í miðju og hægra megin. */}
    <Agnir n={3} litur={DOP} ljos={0.9} r={0.24} f={(h, t, o) => { const s = h ? 1 - L.current : 1; if (s < 0.03) return false; o.position.set(HX[h], 0.72 + (1 - s) * 1.6 + 0.03 * Math.sin(t * 2 + h), 0.95); o.scale.setScalar(s) }} />
    <Agnir n={1} litur="#f09a1e" ljos={0.12} f={(_, t, o) => { const s = L.current; if (s < 0.03) return false; o.position.set(HX[1], 0.72 + (1 - s) * 1.8, 0.98); o.rotation.set(0.4, t * 0.5, 0); o.scale.setScalar(s) }}><octahedronGeometry args={[0.34, 0]} /></Agnir>
    <Agnir n={1} litur="#4d7898" ljos={0.05} f={(_, t, o) => { const s = L.current; if (s < 0.03) return false; o.position.set(HX[2], 0.72 + (1 - s) * 1.8, 0.98); o.rotation.set(0.5, t * 0.4, 0.3); o.scale.setScalar(s) }}><boxGeometry args={[0.44, 0.44, 0.44]} /></Agnir>
    {/* Laust dópamín ofan við himnuna */}
    <Agnir n={26} litur={DOP} ljos={0.6} r={0.12} f={(i, t, o) => { o.position.set(-4.8 + 9.6 * slembi(i, 1279) + 0.25 * Math.sin(t * 0.8 + i), 2 + 1.1 * slembi(i, 1280) + 0.12 * Math.cos(t + i), -0.8 + 1.6 * slembi(i, 1281)) }} />
    {/* Boð niður í frumuna, jafn mörg og viðtakinn gefur */}
    <Agnir n={72} litur={BOD} ljos={1.1} r={0.1} f={(i, t, o) => { const h = i % 3, k = Math.floor(i / 3); if ((k + 0.5) / 24 > gildi(h)) return false; const u = (slembi(i, 1282) + t * 0.3) % 1; o.position.set(HX[h] + (slembi(i, 1283) - 0.5) * 1.5 * (0.4 + u), -1.5 - 2.1 * u, 0.5 + 0.5 * slembi(i, 1284)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
    {HX.map((x, h) => nofn[h] && <Merki key={x} position={[x, sima ? -4.3 : -4.05, 0.6]} texti={nofn[h]} flokkur={h === 1 ? 'fremst' : ''} />)}
  </group>
}

/* ---------- Tvenn taugamót: önnur með of miklu dópamíni, hin með of litlu ---------- */
const MX = [-2.75, 2.75], VX = [-1.4, 0, 1.4], VY = (x: number) => -0.62 - 0.06 * Math.abs(x)
/** Styrkur boða án lyfs og með því. Lyfið dregur úr öðrum megin og bætir í hinum megin. */
const AN = [1, 0.1], MED = [0.42, 0.34]
export function Jafnvaegi({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.7), g = useNet('mark-quetiapin')
  const vi = useVef({ a: '#8fb6e8', b: '#3a5488', tid: 2.4, hryf: 0.03 }), bl = useVef({ a: '#e88ad0', b: '#7a3468', tid: 3, hryf: 0.02, gljai: 0.5 })
  return <group position={sima ? [0.28, 0.98, 0] : [0.85, 0.2, 0]} scale={sima ? 0.4 : 0.68}>
    {MX.map((x, m) => <group key={x} position={[x, 0, 0]}>
      <Skel pk={FYRRI} a="#d88ab8" b="#7a3560" /><Skel pk={SEINNI} a="#8d86a8" b="#3f3a5e" />
      {VX.map((v) => <group key={v} position={[v, VY(v), 0.75]} scale={0.34}><mesh geometry={g.mark} material={vi} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#9db9d8" /></group>)}
      <Blodrur n={m ? 3 : 12} e={bl} f={(i, t, o) => { o.position.set((m ? -0.55 : -1.35) + (i % 6) * 0.54 + 0.04 * Math.sin(t + i), 0.95 + Math.floor(i / 6) * 0.65 + 0.04 * Math.cos(t * 1.2 + i), 0.2); o.scale.setScalar(0.85) }} />
      {/* Dópamín í bilinu, margt vinstra megin og fátt hægra megin */}
      <Agnir n={m ? 5 : 44} litur={DOP} ljos={0.7} r={0.085} f={(i, t, o) => { const u = (t * 0.14 + slembi(i, 1285 + m)) % 1; o.position.set((slembi(i, 1287) - 0.5) * 3.9 + 0.12 * Math.sin(t * 2 + i), lerp(0.24, -0.2, u), 0.7 + 0.45 * slembi(i, 1288)); o.scale.setScalar(Math.min(1, u * 10, (1 - u) * 5)) }} />
      <Agnir n={3} litur={DOP} ljos={0.9} r={0.13} f={(i, t, o) => { const s = (m ? (i === 1 && Math.sin(t * 0.9) > 0.55 ? 1 : 0) : 1) * (1 - L.current); if (s < 0.03) return false; o.position.set(VX[i], VY(VX[i]) + 0.22 + 0.4 * (1 - s), 1.08); o.scale.setScalar(s) }} />
      <Agnir n={3} litur="#f09a1e" ljos={0.12} f={(i, t, o) => { const s = L.current; if (s < 0.03) return false; o.position.set(VX[i], VY(VX[i]) + 0.22 + 0.6 * (1 - s), 1.1); o.rotation.set(0.4, t * 0.5 + i, 0); o.scale.setScalar(s) }}><octahedronGeometry args={[0.19, 0]} /></Agnir>
      <Agnir n={48} litur={BOD} ljos={1.1} r={0.095} f={(i, t, o) => { if ((i + 0.5) / 48 > lerp(AN[m], MED[m], L.current)) return false; const u = (slembi(i, 1289) + t * 0.34) % 1, k = VX[i % 3]; o.position.set(k * (1 - 0.8 * u), -1.25 - 2.7 * u, 0.55 - 0.3 * u); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
      <Merki position={[0, sima ? 3.6 : 3.05, 0.9]} texti={m ? 'Of lítið dópamín' : 'Of mikið dópamín'} />
      <Merki position={[0, sima ? -4.4 : -3.55, 0.9]} texti={lyf ? (m ? 'Boðin styrkjast' : 'Boðin dofna') : m ? 'Fá boð' : 'Of mörg boð'} flokkur={lyf ? 'fremst' : ''} />
    </group>)}
  </group>
}

/* Uppsöfnun við daglega töku með 75 tíma helmingunartíma. Hætt er eftir fimm vikur. */
const K = (Math.LN2 * 168) / 75, HAETT = 5
const MAGN = (t: number) => 0.86 * (t < HAETT ? 1 - Math.exp(-K * t) : (1 - Math.exp(-K * HAETT)) * Math.exp(-K * (t - HAETT)))
export const Vikur = ({ gildi: v }: Hlutaeigindi) => <Kurfa v={v} max={8} linur={[{ f: MAGN, litur: LYF, nafn: 'Aripíprasól í blóði' }]} mork={[[2, '2 vikur'], [HAETT, 'Hætt']]} lysing="Magn lyfsins í blóði hækkar í um tvær vikur og helst svo stöðugt. Þegar töku er hætt fellur það á um tveimur vikum" vinstri="Byrjað" haegri="8 vikur" />
