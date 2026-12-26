import { useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useGler } from '../../hormon/Ahrif'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Hlutaeigindi, Senueigindi } from '../sena'
import { type P3, lerp, Skurdur } from './sameiginlegt/grunnur'
import { Fitulag } from './sameiginlegt/himna'

const LYF = '#ffb347', GLP = '#5bb8ff', OVIRK = '#848b98'
const ENS_A = '#4f7cb4', ENS_B = '#0f2440', ENS_SKURD = '#7ea4d2'
const useSima = () => useThree((q) => q.size.width < q.size.height)

/** Ensímið: kvarði, hæð yfir himnunni og vasinn í hnitum líkansins. */
const ES = 0.62, EY = 1.78
const VASI: P3 = [0, -0.213, 0.344]
/** Vasinn í hnitum senunnar þegar ensímið stendur á himnunni. */
const VASA = (x: number, s: number, y: number): P3 => [x + VASI[0] * s, y + VASI[1] * s, VASI[2] * s]

/* ---------- Klippingin: DPP-4 á æðaþelinu og GLP-1 sem fer hjá ---------- */
const B = 5, N = 2
/** Einn hringur tekur um tólf sekúndur. Hausinn er við ensímið þegar w er 0,5. */
const ferd = (p: number, t: number) => (t * 0.08 + p / N) % 1
const XH = (w: number) => -5.2 + w * 10.4

export function Klippt({ lyf }: Senueigindi) {
  const sima = useSima(), g = useNet('mark-sitagliptin')
  const e = useVef({ a: ENS_A, b: ENS_B, tid: 2.6, hryf: 0.03 })
  const L = useMjukt(lyf ? 1 : 0, 1.4)
  const [stada, setStada] = useState(0), sid = useRef(0)
  useFrame(({ clock }) => {
    const w = ferd(0, clock.elapsedTime), n = L.current > 0.5 ? 2 : w < 0.52 ? 0 : 1
    if (n !== sid.current) { sid.current = n; setStada(n) }
  })
  /** Hve langt klippingin er komin hjá peptíði p. Með lyfinu gerist hún ekki. */
  const klipp = (p: number, t: number) => (1 - L.current) * mjuk(0.5, 0.58, ferd(p, t))
  /** Perlurnar hverfa út úr myndinni í lok hringsins. */
  const hverfa = (p: number, t: number) => 1 - mjuk(0.9, 0.99, ferd(p, t))
  const lega = (p: number, b: number, t: number): P3 => {
    const w = ferd(p, t), x = XH(w) - b * 0.36
    return [x, EY + VASI[1] * ES + Math.sin(t * 1.3 + b * 0.5 + p) * 0.05, 0.85]
  }
  return <group position={sima ? [0.1, 0.35, 0] : [0.35, -0.15, 0]} rotation={[0.06, 0, 0]} scale={sima ? 0.58 : 0.86}>
    <Fitulag w={sima ? 7.8 : 9.4} d={1.5} k={0.95} gat={(x, z) => Math.abs(x) < 1.6 && z > -1.4} />
    <group position={[0, EY, 0]} scale={ES}><mesh geometry={g.mark} material={e} raycast={() => null} /><Skurdur g={g.mark_flotur} litur={ENS_SKURD} /></group>
    {/* Fremstu tvær amínósýrurnar: þær sem klippast af */}
    <Agnir n={N * 2} litur={GLP} ljos={0.5} f={(i, t, o) => {
      const p = Math.floor(i / 2), b = i % 2, k = klipp(p, t), s: P3 = lega(p, b, t)
      if (Math.abs(s[0]) > 5.2) return false
      const kx = -b * 0.36
      o.position.set(lerp(s[0], kx + 0.2, k), s[1] - k * 1.0, s[2] + k * 1.6)
      o.rotation.set(0, 0, k * 1.8); o.scale.setScalar((1 - k * 0.45) * hverfa(p, t))
    }}><sphereGeometry args={[0.17, 14, 12]} /></Agnir>
    {/* Afgangurinn af keðjunni, heill */}
    <Agnir n={N * (B - 2)} litur={GLP} ljos={0.5} f={(i, t, o) => {
      const p = Math.floor(i / (B - 2)), b = 2 + (i % (B - 2)), k = klipp(p, t), s: P3 = lega(p, b, t)
      if (Math.abs(s[0]) > 5.2) return false
      o.position.set(s[0], s[1], s[2]); o.scale.setScalar((1 - k) * hverfa(p, t) * 1.12)
    }}><sphereGeometry args={[0.15, 14, 12]} /></Agnir>
    {/* Sami afgangur, grár: óvirki búturinn sem heldur áfram */}
    <Agnir n={N * (B - 2)} litur={OVIRK} ljos={0.22} f={(i, t, o) => {
      const p = Math.floor(i / (B - 2)), b = 2 + (i % (B - 2)), k = klipp(p, t), s: P3 = lega(p, b, t)
      if (Math.abs(s[0]) > 5.2 || k < 0.02) return false
      o.position.set(s[0], s[1], s[2]); o.scale.setScalar(k * hverfa(p, t) * 1.12)
    }}><sphereGeometry args={[0.15, 14, 12]} /></Agnir>
    {/* Lyfið í hvarfstöðinni */}
    <Agnir n={1} litur={LYF} ljos={0.9} f={(i, t, o) => {
      const u = L.current; if (u < 0.04) return false
      const s = VASA(0, ES, EY)
      o.position.set(s[0], lerp(s[1] + 1.6, s[1], u), lerp(s[2] + 0.9, s[2], u))
      o.rotation.set(0, 0, (1 - u) * 2.4); o.scale.setScalar(Math.min(1, u * 3))
    }}><capsuleGeometry args={[0.1, 0.34, 8, 14]} /></Agnir>
    {/* Lyfið á floti í blóðinu */}
    <Agnir n={14} litur={LYF} ljos={0.45} f={(i, t, o) => {
      if (L.current < 0.2) return false
      const u = (slembi(i, 2080) + t * 0.05) % 1
      o.position.set((u - 0.5) * 9 + 0.2 * Math.sin(t * 0.7 + i), 3.6 + slembi(i, 2081) * 1.3, 1.1 + slembi(i, 2082) * 0.7)
      o.rotation.set(0, 0, i + t * 0.4); o.scale.setScalar(0.7 * Math.min(1, u * 10, (1 - u) * 10) * L.current)
    }}><capsuleGeometry args={[0.08, 0.28, 8, 12]} /></Agnir>
    <Merki position={sima ? [0, 3.9, 0.4] : [0.7, 3.3, 0.4]} hlid={sima ? 95 : 60} texti="DPP-4" flokkur="lina" />
    <Merki position={sima ? [-2.6, 0.2, 0.4] : [-3.4, 0.1, 0.4]} hlid={-40} texti="Æðaþel" flokkur="lina daufur" />
    <Merki position={sima ? [-2.5, 2.6, 0.4] : [-2.9, 3.6, 0.4]} hlid={-30} texti="GLP-1 úr þörmunum" flokkur="fremst" />
    <Merki position={sima ? [2.6, 2.6, 0.4] : [3.7, 3.4, 0.4]} hlid={30}
      texti={stada === 2 ? 'Heilt áfram' : stada === 1 ? 'Óvirkur bútur' : 'Á leiðinni'}
      flokkur={stada === 2 ? 'fremst' : stada === 1 ? '' : 'daufur'} />
    <Merki position={sima ? [0, -1.8, 0.4] : [0.2, -1.5, 0.4]} hlid={0}
      texti={lyf ? 'Hvarfstöðin er upptekin' : 'Tvær amínósýrur klipptar framan af'} flokkur={lyf ? 'fremst' : ''} />
  </group>
}

/* ---------- Víða: sama ensím á þremur stöðum ---------- */
/** Staðirnir: tveir á æðaþelinu, einn laus í blóðinu og einn á T-frumunni. */
const STADIR: [number, number, number, number][] = [[-3.5, EY, 0.46, 0], [-1.1, EY, 0.46, 0], [1.3, 3.9, 0.34, 0.6], [3.5, 3.6, 0.38, 0]]

export function Vida({ lyf }: Senueigindi) {
  const sima = useSima(), g = useNet('mark-sitagliptin')
  const e = useVef({ a: ENS_A, b: ENS_B, tid: 2.6, hryf: 0.03 }), fruma = useGler('#cfd8f0', 0.55)
  const L = useMjukt(lyf ? 1 : 0, 1.4)
  return <group position={sima ? [0.1, 0.5, 0] : [0.45, -0.3, 0]} rotation={[0.06, 0, 0]} scale={sima ? 0.42 : 0.7}>
    <Fitulag w={sima ? 10 : 11} d={1.5} k={0.95} gat={(x, z) => (Math.abs(x + 3.5) < 1.25 || Math.abs(x + 1.1) < 1.25) && z > -1.4} />
    {/* T-eitilfruman */}
    <mesh position={[3.5, 2.3, 0]} material={fruma} raycast={() => null}><sphereGeometry args={[1.35, 26, 20]} /></mesh>
    {STADIR.map(([x, y, s, snu], i) => <group key={i} position={[x, y, 0]} scale={s} rotation={[0, snu, snu * 0.4]}>
      <mesh geometry={g.mark} material={e} raycast={() => null} /><Skurdur g={g.mark_flotur} litur={ENS_SKURD} />
    </group>)}
    {/* Lyfið sest í hverja einustu hvarfstöð */}
    <Agnir n={STADIR.length} litur={LYF} ljos={0.9} f={(i, t, o) => {
      const u = L.current; if (u < 0.04) return false
      const [x, y, s] = STADIR[i], v = VASA(x, s, y)
      o.position.set(v[0], lerp(v[1] + 1.4, v[1], u), lerp(v[2] + 0.8, v[2], u))
      o.rotation.set(0, 0, (1 - u) * 2.2); o.scale.setScalar(Math.min(1, u * 3) * (0.55 + s))
    }}><capsuleGeometry args={[0.08, 0.3, 8, 14]} /></Agnir>
    {/* Peptíð á reki: inkretín og önnur hvarfefni */}
    <Agnir n={20} litur={GLP} ljos={0.5} f={(i, t, o) => {
      const u = (slembi(i, 2083) + t * 0.055) % 1
      o.position.set((u - 0.5) * 11, 4.9 + slembi(i, 2084) * 1.4, 0.9 + slembi(i, 2085) * 0.8)
      o.rotation.set(0, 0, i); o.scale.setScalar(0.8 * Math.min(1, u * 10, (1 - u) * 10) * (1 - 0.45 * (1 - L.current)))
    }}><sphereGeometry args={[0.14, 12, 10]} /></Agnir>
    <Agnir n={20} litur={OVIRK} ljos={0.25} f={(i, t, o) => {
      if (L.current > 0.8) return false
      const u = (slembi(i, 2086) + t * 0.055) % 1
      o.position.set((u - 0.5) * 11, 4.4 + slembi(i, 2087) * 1.3, 0.7 + slembi(i, 2088) * 0.8)
      o.rotation.set(0, 0, i); o.scale.setScalar(0.8 * Math.min(1, u * 10, (1 - u) * 10) * (1 - L.current))
    }}><sphereGeometry args={[0.14, 12, 10]} /></Agnir>
    <Merki position={sima ? [-4.3, -0.6, 0.4] : [-5.2, -0.4, 0.4]} hlid={-35} texti="Háræðaþel" flokkur="lina daufur" />
    <Merki position={[1.3, 5.0, 0.4]} hlid={105} texti="Laust í blóðvökva" flokkur="lina" />
    <Merki position={[3.5, 1.2, 0.4]} hlid={25} texti="CD26 á T-frumu" flokkur="lina" />
    <Merki position={sima ? [0, -2.7, 0.4] : [-0.6, -2.3, 0.4]} hlid={sima ? 0 : -25}
      texti={lyf ? 'Sítagliptín sest í þær allar' : 'Öll sömu hvarfstöðina'} flokkur={lyf ? 'fremst' : ''} />
  </group>
}

/* ---------- Hlutfall heils GLP-1 í blóðinu ---------- */
export function Hlutfall() {
  const L: [string, number, string, string][] = [['Án lyfs', 15, GLP, '10 til 20%'], ['Með sítagliptíni', 98, GLP, 'Nálægt 100%']]
  return <svg viewBox="0 0 340 106" className="ferilgraf" role="img" aria-label="Án lyfs er 10 til 20% af GLP-1 í blóðinu heilt og virkt. Þegar DPP-4 er stöðvað fer hlutfallið nálægt 100%.">
    {L.map(([n, v, c, m], i) => <g key={n}>
      <text x="130" y={28 + i * 34} textAnchor="end">{n}</text>
      <rect x="136" y={14 + i * 34} width="196" height="20" rx="5" style={{ fill: OVIRK }} opacity=".3" />
      <rect x="136" y={14 + i * 34} width={v * 1.96} height="20" rx="5" style={{ fill: c }} />
      <text x={v > 60 ? 328 : 142 + v * 1.96} y={28 + i * 34} textAnchor={v > 60 ? 'end' : 'start'} style={{ fill: v > 60 ? '#120a14' : c }}>{m}</text>
    </g>)}
    <text x="10" y="98">Hlutfall GLP-1 í blóðinu sem er heilt og virkt</text>
  </svg>
}

/* ---------- Magn í blóði og hömlun á ensíminu yfir daginn ---------- */
/** Helmingunartími tólf klukkustundir, hámark eftir tæpar þrjár. */
const KE = Math.LN2 / 12, KA = 1.2, TOPP = 0.861
const MAGN = (h: number) => (h <= 0 ? 0 : ((KA / (KA - KE)) * (Math.exp(-KE * h) - Math.exp(-KA * h))) / TOPP)
/** Ensímið er auðstöðvað: hömlunin mettast löngu áður en magnið nær hámarki. */
const HEMLUN = (h: number) => { const c = MAGN(h); return c / (c + 0.0328) }

export function Ferill({ gildi: v }: Hlutaeigindi) {
  const X = (h: number) => 24 + (h / 15.5) * 304, Y = (y: number) => 100 - y * 76
  const lina = (f: (h: number) => number) => Array.from({ length: 321 }, (_, i) => `${i ? 'L' : 'M'}${X((i / 320) * 15.5).toFixed(1)},${Y(f((i / 320) * 15.5)).toFixed(1)}`).join('')
  return <svg viewBox="0 0 340 128" className="ferilgraf" role="img" aria-label="Magn sítagliptíns í blóði nær hámarki eftir tæpar þrjár klukkustundir og fellur svo, en hömlunin á DPP-4 helst yfir 95 prósentum allan daginn.">
    <text x="24" y="12" style={{ fill: '#8fe0b0' }}>Hömlun á DPP-4</text>
    <text x="328" y="12" textAnchor="end" style={{ fill: LYF }}>Lyf í blóði</text>
    <path className="as" d="M24 100H328" />
    <path d={`M24 ${Y(0.95).toFixed(1)}H328`} stroke="#fff" strokeOpacity=".2" strokeDasharray="4 4" />
    <text x="328" y={Y(0.95) + 15} textAnchor="end" style={{ fill: '#8fe0b0' }}>95% hömlun</text>
    <path d={lina(MAGN)} fill="none" stroke={LYF} strokeWidth="2.4" />
    <path d={lina(HEMLUN)} fill="none" stroke="#8fe0b0" strokeWidth="2.4" />
    <circle cx={X(v)} cy={Y(HEMLUN(v))} r="5.5" fill="#8fe0b0" stroke="#120a14" strokeWidth="2" />
    <circle cx={X(v)} cy={Y(MAGN(v))} r="5.5" fill={LYF} stroke="#120a14" strokeWidth="2" />
    <text x="24" y="122">Taflan tekin</text><text x="328" y="122" textAnchor="end">Eftir 15 klst.</text>
  </svg>
}
