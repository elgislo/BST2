/** Sneið úr heilaberki: lögin sex, frumurnar í hverju lagi og hvert símarnir fara.
 * Eigið hnitakerfi, óháð heili.glb. Börkurinn nær frá y = 2.4 niður í y = -0.6, hvíta efnið þar fyrir neðan.
 * Þykkt laganna er skýringarmynd, ekki mæling: hlutföllin eru breytileg eftir svæðum. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Agnir } from '../svid/Agnir'
import { slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Braut } from './Heilamynd'

export type Lag = 'I' | 'II' | 'III' | 'IV' | 'V' | 'VI'
export const LOGIN: Lag[] = ['I', 'II', 'III', 'IV', 'V', 'VI']
/** Efri og neðri brún hvers lags, litur og heiti. */
export const LAG: Record<Lag, { y: [number, number]; c: string; n: string }> = {
  I: { y: [2.4, 2.08], c: '#f0d8c8', n: 'Sameindalagið' },
  II: { y: [2.08, 1.7], c: '#f2b48c', n: 'Ytra kornalagið' },
  III: { y: [1.7, 0.92], c: '#e8906c', n: 'Ytra píramídalagið' },
  IV: { y: [0.92, 0.46], c: '#7fc4e8', n: 'Innra kornalagið' },
  V: { y: [0.46, -0.16], c: '#f0a93c', n: 'Innra píramídalagið' },
  VI: { y: [-0.16, -0.6], c: '#b79ae8', n: 'Spólulagið' },
}
const BREIDD = 1.7, DYPT = 1.1, HVITT = -2.7
const mid = (l: Lag) => (LAG[l].y[0] + LAG[l].y[1]) / 2

/** Leiðirnar inn í börkinn og út úr honum. Hver byrjar eða endar í sínu lagi. */
export type Leid = 'inn' | 'maena' | 'stuka' | 'nagrenni' | 'hvel'
export const LEIDIR: Record<Leid, { lag: Lag; litur: string; n: string; p: [number, number, number][] }> = {
  inn: { lag: 'IV', litur: '#7fd8ff', n: 'Frá stúku', p: [[-0.5, HVITT, 0.2], [-0.45, -1.4, 0.15], [-0.3, -0.3, 0.1], [-0.2, 0.69, 0.05]] },
  maena: { lag: 'V', litur: '#ff9a4d', n: 'Niður í heilastofn og mænu', p: [[0.35, 0.15, -0.1], [0.4, -0.5, -0.15], [0.55, -1.5, -0.2], [0.7, HVITT, -0.25]] },
  stuka: { lag: 'VI', litur: '#c9a0ff', n: 'Til baka í stúku', p: [[-0.9, -0.38, -0.25], [-0.95, -1.1, -0.3], [-1.05, -1.9, -0.3], [-1.1, HVITT, -0.3]] },
  nagrenni: { lag: 'III', litur: '#ffd84a', n: 'Í næsta barkarsvæði', p: [[0.6, 1.3, 0.15], [1.2, 1.26, 0.1], [1.9, 1.1, 0], [2.5, 0.8, -0.1]] },
  hvel: { lag: 'III', litur: '#8fe0b0', n: 'Yfir í hitt hvelið', p: [[-0.6, 1.25, -0.1], [-1.1, 0.6, -0.15], [-1.5, -0.9, -0.2], [-2.0, -2.0, -0.2], [-2.9, -2.4, -0.2]] },
}

/** Eitt lag sem kassi. Það lýsir þegar það er valið og dofnar þegar annað er valið. */
function Lagkassi({ l, valid, eitthvad }: { l: Lag; valid: boolean; eitthvad: boolean }) {
  const { y, c } = LAG[l], h = y[0] - y[1]
  const m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: c, emissive: c, emissiveIntensity: 0.05, roughness: 0.6, transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide }), [c])
  useFrame((_, dt) => {
    const k = Math.min(1, Math.min(dt, 0.05) * 6)
    m.emissiveIntensity += ((valid ? 0.5 : 0.05) - m.emissiveIntensity) * k
    m.opacity += ((valid ? 0.46 : eitthvad ? 0.12 : 0.3) - m.opacity) * k
  })
  return <mesh position={[0, (y[0] + y[1]) / 2, 0]} material={m} raycast={() => null} renderOrder={2}><boxGeometry args={[BREIDD * 2, h, DYPT * 2]} /></mesh>
}

/** Frumubolirnir í einu lagi. Granule cells eru litlar kúlur, píramídafrumur keilur sem snúa upp. */
function Frumur({ l, n, r, keila, valid, eitthvad }: { l: Lag; n: number; r: number; keila: boolean; valid: boolean; eitthvad: boolean }) {
  const { y, c } = LAG[l], h = y[0] - y[1], birta = useRef(0.4)
  useFrame((_, dt) => { birta.current += ((valid ? 1.25 : eitthvad ? 0.16 : 0.4) - birta.current) * Math.min(1, Math.min(dt, 0.05) * 6) })
  return <Agnir n={n} litur={c} ljos={0.5} f={(i, t, o) => {
    o.position.set((slembi(i, l.length) - 0.5) * BREIDD * 1.86, y[1] + 0.12 * h + slembi(i, 1) * 0.76 * h, (slembi(i, 2) - 0.5) * DYPT * 1.7)
    o.position.y += 0.012 * Math.sin(t * 0.8 + i)
    o.scale.setScalar(birta.current * (0.7 + 0.6 * slembi(i, 3)))
  }}>{keila ? <coneGeometry args={[r, r * 2.1, 5]} /> : <sphereGeometry args={[r, 10, 8]} />}</Agnir>
}

/** Toppdenditar píramídafrumnanna: langir þræðir upp í lag I. */
function Toppthraedir({ valid }: { valid: boolean }) {
  const m = useMemo(() => new THREE.LineBasicMaterial({ color: '#ffcf9a', transparent: true, opacity: 0.2 }), [])
  const g = useMemo(() => {
    const p: number[] = []
    for (let i = 0; i < 26; i++) {
      const x = (slembi(i, 7) - 0.5) * BREIDD * 1.8, z = (slembi(i, 8) - 0.5) * DYPT * 1.6, y0 = i % 2 ? mid('V') : mid('III')
      for (let s = 0; s < 7; s++) { const a = y0 + ((2.3 - y0) * s) / 7, b = y0 + ((2.3 - y0) * (s + 1)) / 7; p.push(x + 0.04 * Math.sin(s), a, z, x + 0.04 * Math.sin(s + 1), b, z) }
    }
    const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); return q
  }, [])
  useFrame((_, dt) => { m.opacity += ((valid ? 0.5 : 0.18) - m.opacity) * Math.min(1, Math.min(dt, 0.05) * 6) })
  return <lineSegments geometry={g} material={m} raycast={() => null} />
}

/** Hvíta efnið undir berkinum: knippi af símum sem liggja niður og til hliðanna. */
function Hvitaefnid() {
  const m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#efe6da', emissive: '#efe6da', emissiveIntensity: 0.08, roughness: 0.75, transparent: true, opacity: 0.17, depthWrite: false, side: THREE.DoubleSide }), [])
  return <>
    <mesh position={[0, (-0.6 + HVITT) / 2, 0]} material={m} raycast={() => null} renderOrder={1}><boxGeometry args={[BREIDD * 2.1, -0.6 - HVITT, DYPT * 2.1]} /></mesh>
    <Agnir n={54} litur="#f4ece0" ljos={0.22} r={0.03} f={(i, t, o) => {
      const x = (slembi(i, 4) - 0.5) * BREIDD * 1.9, z = (slembi(i, 5) - 0.5) * DYPT * 1.8
      o.position.set(x, -0.72 - slembi(i, 6) * 1.85, z); o.scale.set(1, 7 + slembi(i, 9) * 9, 1); o.rotation.z = (slembi(i, 10) - 0.5) * 0.4 + 0.02 * Math.sin(t * 0.5 + i)
    }}><cylinderGeometry args={[0.02, 0.02, 0.1, 6]} /></Agnir>
  </>
}

/** Sneiðin öll. valid er lagið sem er valið, eða null. */
export function Barkarsneid({ valid, merki = true }: { valid: Lag | null; merki?: boolean }) {
  const e = !!valid
  const synd = (l: Leid) => (valid ? LEIDIR[l].lag === valid : false)
  return <group>
    <Hvitaefnid />
    {LOGIN.map((l) => <Lagkassi key={l} l={l} valid={valid === l} eitthvad={e} />)}
    <Toppthraedir valid={valid === 'I'} />
    <Frumur l="II" n={40} r={0.05} keila valid={valid === 'II'} eitthvad={e} />
    <Frumur l="III" n={44} r={0.072} keila valid={valid === 'III'} eitthvad={e} />
    <Frumur l="IV" n={92} r={0.045} keila={false} valid={valid === 'IV'} eitthvad={e} />
    <Frumur l="V" n={22} r={0.125} keila valid={valid === 'V'} eitthvad={e} />
    <Frumur l="VI" n={34} r={0.062} keila={false} valid={valid === 'VI'} eitthvad={e} />
    {(Object.keys(LEIDIR) as Leid[]).map((k) => <Braut key={k} p={LEIDIR[k].p} litur={LEIDIR[k].litur} magn={() => (synd(k) ? 1 : 0.06)} n={k === 'maena' ? 9 : 7} hradi={k === 'inn' ? 1.6 : 1.2} r={k === 'maena' ? 0.05 : 0.032} />)}
    {merki && <>
      {LOGIN.map((l) => <Merki key={l} position={[BREIDD + 0.12, mid(l), 0]} hlid={30} texti={l} flokkur={valid === l ? 'lina fremst' : 'lina daufur'} />)}
      <Merki position={[0, 2.62, 0]} texti="Yfirborð heilans" flokkur="daufur" />
      <Merki position={[0.1, -1.6, 0.9]} texti="Hvíta efnið" flokkur="daufur" />
      {(Object.keys(LEIDIR) as Leid[]).filter((k) => LEIDIR[k].lag === valid).map((k) => { const p = LEIDIR[k].p[LEIDIR[k].p.length - 1]; return <Merki key={k} position={[p[0], p[1], p[2]]} texti={LEIDIR[k].n} flokkur="lina" /> })}
    </>}
  </group>
}
