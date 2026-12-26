import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import type * as THREE from 'three'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Hlutaeigindi, Senueigindi } from '../sena'
import { type P3, lerp, Skurdur } from './sameiginlegt/grunnur'
import { Fitulag } from './sameiginlegt/himna'
import { Kurfa } from './sameiginlegt/kurfa'
import { Tharmaveggur } from './sameiginlegt/tharmur'

const LYF = '#49d8e0', XA = '#8f7ae0', VA = '#e0b050', PRO = '#c49bff', THR = '#ff8a3c', KALK = '#7df0d0', TAFLA = '#d8c08a', MATUR = '#c98a4e'

/* ---------- Maturinn: taflan leysist upp í þarmaholinu ---------- */
const TAFLAN: P3 = [-1.9, 1.2, 0.25]
export function Maturinn({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 1.1), st = useMjukt(lyf ? 0.3 : 0.78, 1.4)
  const et = useVef({ a: TAFLA, b: '#8e7340', tid: 3, hryf: 0.012, gljai: 0.3 }), tafla = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => { const m = tafla.current; if (!m) return; m.scale.setScalar(Math.max(0.001, st.current)); m.rotation.y = clock.elapsedTime * 0.35 })
  return <group position={sima ? [0, 0.1, 0] : [0.5, 0.35, 0]} scale={sima ? 0.58 : 0.82}>
    <Tharmaveggur />
    {/* Taflan sjálf, hún eyðist mismikið */}
    <mesh ref={tafla} position={TAFLAN} rotation={[0.5, 0.3, 0.2]} material={et} raycast={() => null}><cylinderGeometry args={[1, 1, 0.52, 40]} /></mesh>
    {/* Maturinn í þarmaholinu */}
    <Agnir n={16} litur={MATUR} ljos={0.14} f={(i, t, o) => {
      if (L.current < 0.05) return false
      o.position.set(-4.6 + slembi(i, 2020) * 9.2 + 0.3 * Math.sin(t * 0.35 + i), 0.55 + slembi(i, 2021) * 1.9, -0.6 + slembi(i, 2022) * 1.5)
      o.scale.setScalar((0.55 + slembi(i, 2023) * 0.75) * L.current)
    }}><icosahedronGeometry args={[0.16, 2]} /></Agnir>
    {/* Uppleyst lyf: frá töflunni, niður í totuna og inn í æðina */}
    <Agnir n={54} litur={LYF} ljos={0.6} f={(i, t, o) => {
      if (slembi(i, 2024) > 0.42 + 0.58 * L.current) return false
      const u = (slembi(i, 2025) + t * 0.15) % 1, a = slembi(i, 2026) * 6.283, mx = -3.6 + slembi(i, 2027) * 7.2
      const k = mjuk(0, 0.4, u), v = mjuk(0.42, 1, u)
      if (u < 0.42) o.position.set(lerp(TAFLAN[0] + Math.cos(a) * 0.5 * st.current, mx, k), lerp(TAFLAN[1] + Math.sin(a) * 0.5 * st.current, -0.5, k), lerp(TAFLAN[2], 0.3, k))
      else o.position.set(lerp(mx, mx * 0.4, v), lerp(-0.5, -3.2, v), lerp(0.3, -0.3, v))
      o.rotation.set(0, 0, i + t * 0.4); o.scale.setScalar(Math.min(1, u * 10, (1 - u) * 10))
    }}><capsuleGeometry args={[0.07, 0.15, 8, 14]} /></Agnir>
    {/* Það sem leysist ekki upp heldur áfram niður þarminn */}
    <Agnir n={9} litur={TAFLA} ljos={0.1} f={(i, t, o) => {
      if (L.current > 0.6) return false
      const u = (slembi(i, 2028) + t * 0.1) % 1
      o.position.set(-1 + u * 6.4, 1.1 + (slembi(i, 2029) - 0.5) * 1.5, -0.2 + slembi(i, 2030) * 1)
      o.rotation.set(t * 0.3 + i, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8) * (1 - L.current) * (0.5 + slembi(i, 2031) * 0.7))
    }}><dodecahedronGeometry args={[0.2, 0]} /></Agnir>
    <Merki position={sima ? [-1.4, 3.1, 0.9] : [-3.9, 1.9, 0.9]} hlid={-50} texti={lyf ? 'Taflan leysist upp' : 'Taflan leysist illa upp'} flokkur={lyf ? 'lina fremst' : 'lina'} ord="Rívaroxaban" />
    {!sima && <Merki position={[2.4, 2.2, 0.9]} hlid={45} texti={lyf ? 'Matur í þarminum' : 'Tómur þarmur'} flokkur="lina daufur" />}
    <Merki position={sima ? [1.5, 1.2, 0.6] : [2.0, -0.4, 0.6]} hlid={45} texti={lyf ? 'Nánast allt kemst inn' : 'Afgangurinn fer áfram niður'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    <Merki position={sima ? [0, -3.6, 0.6] : [-2.4, -3.5, 0.6]} hlid={sima ? 0 : -40} texti="Út í blóðið" flokkur="lina" />
  </group>
}

/* ---------- Á blóðflögunni: þáttur Xa og þáttur Va vinna saman ---------- */
const S = 0.42, V: P3 = [-0.656 * S, -0.544 * S, 0.782 * S + 0.06]
const XAP: P3 = [0.8, -1.05, 0.3], VAP: P3 = [-1.2, -1.2, 0.15]
const SAET: P3 = [XAP[0] + V[0], XAP[1] + V[1], XAP[2] + V[2]]
const KALKP: P3[] = [[-1.35, -2.1, 0.3], [-0.95, -2.15, 0.1], [0.45, -2.05, 0.35], [0.95, -2.12, 0.1]]

export function Flogan({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-rivaroxaban'), L = useMjukt(lyf ? 1 : 0, 1.1)
  const exa = useVef({ a: XA, b: '#3b2a7c', tid: 2.4, hryf: 0.03 }), eva = useVef({ a: VA, b: '#7d4d12', tid: 2.4, hryf: 0.03 })
  return <group position={sima ? [0, 0.6, 0] : [0.8, 0.5, 0]} scale={sima ? 0.6 : 0.94}>
    {/* Yfirborð blóðflögunnar */}
    <group position={[0, -2.55, 0]}><Fitulag w={11.5} d={1.8} /></group>
    {/* Storkuþáttur Va heldur við þátt Xa */}
    <mesh position={VAP} material={eva} scale={[0.72, 0.62, 0.58]} raycast={() => null}><icosahedronGeometry args={[1, 3]} /></mesh>
    {/* Storkuþáttur Xa, raunveruleg bygging */}
    <group position={XAP} scale={S}><mesh geometry={g.mark} material={exa} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#cbbef6" /></group>
    {/* Kalsíum bindur próteinin við fituna */}
    <Agnir n={KALKP.length} litur={KALK} ljos={0.6} r={0.11} f={(i, t, o) => { const p = KALKP[i]; o.position.set(p[0], p[1] + 0.03 * Math.sin(t * 2 + i), p[2]) }} />
    {/* Próþrombín kemur að sætinu og fer aftur óklippt þegar lyfið er á */}
    <Agnir n={26} litur={PRO} ljos={0.4} f={(i, t, o) => {
      const u = (slembi(i, 2032) + t * 0.13) % 1, a = slembi(i, 2033) * 6.283
      const inn = mjuk(0, 0.46, u), ut = mjuk(0.5, 1, u), x0 = 2.6 * Math.cos(a), y0 = 2.4 + slembi(i, 2034) * 1.4
      if (u < 0.46) o.position.set(lerp(x0, SAET[0], inn), lerp(y0, SAET[1] + 0.42, inn), lerp(0.9, SAET[2], inn))
      else if (L.current > 0.5) o.position.set(lerp(SAET[0], x0 * 1.3, ut), lerp(SAET[1] + 0.42, y0 + 0.6, ut), lerp(SAET[2], 1.1, ut))
      else return false
      o.rotation.set(t * 0.5 + i, i, 0); o.scale.setScalar(Math.min(1, u * 12, (1 - u) * 12))
    }}><icosahedronGeometry args={[0.15, 2]} /></Agnir>
    {/* Gusan af þrombíni, aðeins án lyfs */}
    <Agnir n={40} litur={THR} ljos={0.8} f={(i, t, o) => {
      if (L.current > 0.35) return false
      const u = (slembi(i, 2035) + t * 0.19) % 1
      if (u < 0.3) return false
      const v = mjuk(0.3, 1, u), a = slembi(i, 2036) * 6.283, b = 0.4 + slembi(i, 2037) * 0.9
      o.position.set(lerp(SAET[0], SAET[0] + Math.cos(a) * 4.2 * b, v), lerp(SAET[1] + 0.3, SAET[1] + 0.3 + Math.abs(Math.sin(a)) * 4 * b, v), lerp(SAET[2], 1.2, v))
      o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, (u - 0.3) * 12, (1 - u) * 12) * (1 - L.current))
    }}><octahedronGeometry args={[0.125, 0]} /></Agnir>
    {/* Lyfið sest í hvarfstöðina */}
    <Agnir n={9} litur={LYF} ljos={0.8} f={(i, t, o) => {
      if (L.current < 0.03) return false
      if (i === 0) { o.position.set(SAET[0], SAET[1], SAET[2]); o.rotation.set(0, 0, 1.2); o.scale.setScalar(L.current); return }
      const u = (slembi(i, 2038) + t * 0.14) % 1
      o.position.set(lerp(SAET[0] - 3 + slembi(i, 2039) * 1.2, SAET[0], u), lerp(SAET[1] + 2.6, SAET[1] + 0.2, u), lerp(1.1, SAET[2], u))
      o.rotation.set(0, 0, i + t * 0.5); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6) * L.current)
    }}><capsuleGeometry args={[0.075, 0.16, 8, 14]} /></Agnir>
    <Merki position={sima ? [1.4, 1.1, 0.9] : [1.9, 0.25, 0.9]} hlid={45} texti={lyf ? 'Lyfið situr í hvarfstöðinni' : 'Storkuþáttur Xa'} flokkur={lyf ? 'lina fremst' : 'lina'} ord={lyf ? 'Rívaroxaban' : 'Storkuþáttur Xa'} />
    <Merki position={sima ? [-1.5, -0.5, 0.6] : [-3.2, -1.2, 0.6]} hlid={-55} texti="Storkuþáttur Va" flokkur="lina" ord="Þáttur Va" />
    <Merki position={sima ? [0.1, -3.5, 0.6] : [-1.9, -3.4, 0.6]} hlid={sima ? 0 : -40} texti="Yfirborð blóðflögunnar" flokkur="lina daufur" />
    <Merki position={sima ? [-0.2, 3.6, 0.9] : [-1.6, 2.2, 0.9]} texti={lyf ? 'Lítið þrombín verður til' : 'Þrombín í gusu'} flokkur={lyf ? 'fremst' : ''} />
  </group>
}

/* ---------- Hve mikið kemst inn ---------- */
export function Upptakan() {
  const R: [string, number, string, string][] = [['Á fastandi maga', 66, '66 af hverjum 100 hlutum', '#c9b8ac'], ['Með mat', 91.7, 'um 39% meira', LYF]]
  return <svg viewBox="0 0 340 74" className="ferilgraf" role="img" aria-label="Úr 20 milligramma töflu komast um 66 af hverjum 100 hlutum inn í blóðið á fastandi maga, en um 39 prósent meira ef taflan er tekin með mat.">
    <text x="112" y="14">Úr 20 mg töflu</text>
    {R.map(([m, v, t, c], i) => <g key={m}><text x="104" y={37 + i * 22} textAnchor="end">{m}</text><rect x="112" y={24 + i * 22} width={(v / 100) * 96} height="18" rx="5" style={{ fill: c }} /><text x={120 + (v / 100) * 96} y={37 + i * 22} style={{ fill: c }}>{t}</text></g>)}
  </svg>
}

/* ---------- Lyfið í blóðinu yfir daginn ---------- */
const KA = 1.1, KE = 0.0866, TOPP = 0.8044
const MAGN = (t: number) => Math.max(0, ((KA / (KA - KE)) * (Math.exp(-KE * t) - Math.exp(-KA * t))) / TOPP)
export const Dagslina = ({ gildi: v }: Hlutaeigindi) => <Kurfa v={v} max={15.5} linur={[{ f: MAGN, litur: LYF, nafn: 'Rívaroxaban í blóði' }]} mork={[[2.5, 'Mest'], [7, 'Helmingur farinn']]} lysing="Magn lyfsins í blóði rís á tveimur til fjórum tímum eftir töfluna og fellur svo jafnt og þétt það sem eftir lifir dags" vinstri="8:00" haegri="23:30" />
