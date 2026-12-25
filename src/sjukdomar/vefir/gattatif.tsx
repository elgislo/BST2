import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { HJH, Hjartahluti } from '../../lyfin/vefir/sameiginlegt/hjarta'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet } from '../Senur'
import type { Senueigindi } from '../sena'
import { useBodefni } from './sameiginlegt/bodefni'

/** ti: hve mikið gáttirnar titra. st: stærð gátta. bil og oregla: sekúndur milli slaga. kr: kraftur slegla. tp: blóðtappi. */
const STIG = [
  { ti: 0, st: 1, bil: 0.84, oregla: 0, kr: 1, tp: 0, merki: 'Ein bylgja í einu' },
  { ti: 0, st: 1.09, bil: 0.8, oregla: 0.04, kr: 0.95, tp: 0, merki: 'Þandar gáttir' },
  { ti: 1, st: 1.09, bil: 0.35, oregla: 0.3, kr: 0.85, tp: 0, merki: 'Margar bylgjur í einu' },
  { ti: 1, st: 1.12, bil: 0.35, oregla: 0.35, kr: 0.6, tp: 0.25, merki: 'Blóðið stendur kyrrt' },
  { ti: 1, st: 1.12, bil: 0.35, oregla: 0.35, kr: 0.65, tp: 1, merki: 'Tappi í vinstri gátt' },
]
const HK = 3.3, N = 620, SA = new THREE.Vector3(-0.38, 0.4, 0.05), TAPPI: [number, number, number] = [0.3, 0.27, 0.1]
/** Eðlilega gengur ein bylgja út frá sínushnútnum. Í tifi reka margar litlar bylgjur um vegginn. */
const GLSL = `float d=distance(vO,fS),ein=exp(-pow((d-fP*3.4)/.1,2.))*step(fP,.42),n1=vs(vO*8.+vec3(fT*.75,0.,fT*.3)),n2=vs(vO*11.-vec3(0.,fT*.7,fT*.4)),marg=smoothstep(.1,.0,abs(n1-n2));
totalEmissiveRadiance+=vec3(1.,.62,.12)*(ein*(1.-fK)*.75+marg*fK*.5);`
export function Tif({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 2 : stig], sima = useThree((q) => q.size.width < q.size.height), g = useNet('hjarta'), K = useMjukt(a.ti, 0.9), G = useMjukt(a.st, 0.7), Q = useMjukt(a.kr, 0.8), P = useMjukt(a.tp, 0.6), T = useRef(0), sl = useRef<number[]>([]), naest = useRef(0), nr = useRef(0), hreyf = useRef({ sl: 0, ga: 0 }), gatt = useRef<THREE.Group>(null)
  const { e, u } = useBodefni({ a: '#c4605a', b: '#802c30', tid: 7, hryf: 0.012, gljai: 0.5 }, 'tif', GLSL, { fS: SA, fP: 9, fT: 0, fK: 0 })
  const hlutar = useMemo(() => Object.keys(HJH).filter((n) => g[n] && !/gattveggur|^lungna(slag|blaa)/.test(n)), [g])
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05); T.current += d; const t = T.current
    if (t >= naest.current) { sl.current.push(t); if (sl.current.length > 40) sl.current.shift(); nr.current++; naest.current = t + a.bil + (a.ti ? 2 * a.oregla * slembi(nr.current, 61) : a.oregla * (slembi(nr.current, 61) - 0.5)) }
    const f = t - (sl.current[sl.current.length - 1] ?? -9)
    // Gáttirnar slá fyrst og sleglarnir um 0,16 sekúndum síðar.
    hreyf.current.sl = 0.1 * Q.current * (mjuk(0.16, 0.26, f) - mjuk(0.38, 0.56, f)); const ga = 0.07 * (1 - K.current) * (mjuk(0, 0.08, f) - mjuk(0.16, 0.3, f)) + K.current * 0.007 * Math.sin(t * 23); hreyf.current.ga = ga
    gatt.current?.scale.setScalar(G.current * (1 - ga)); u.fP.value = f; u.fT.value = t; u.fK.value = K.current; e.transparent = P.current > 0.1; e.opacity = 1 - 0.5 * mjuk(0.3, 1, P.current)
  })
  /** Hjartalínurit. Púlsinn er teiknaður eftir þeim slögum sem hjartað á myndinni sló. */
  const bolur = (x: number, m: number, b: number) => Math.exp(-(((x - m) / b) ** 2))
  const lina = (x: number, t: number) => { const tt = t - (4.6 - x) / 2.1; let y = K.current * (0.045 * Math.sin(tt * 34) + 0.035 * Math.sin(tt * 51 + 1)); for (const b of sl.current) { const q = tt - b; if (q < -0.1 || q > 0.8) continue; y += 0.13 * (1 - K.current) * bolur(q, 0.05, 0.03) - 0.09 * bolur(q, 0.15, 0.012) + 0.85 * bolur(q, 0.18, 0.014) - 0.2 * bolur(q, 0.21, 0.013) + 0.17 * bolur(q, 0.38, 0.05) } return y }
  return <group position={sima ? [0, 1.05, 0] : [0.75, 0.55, 0]} scale={sima ? 0.52 : 1}>
    <group rotation={[0.08, -0.12, 0]} scale={HK} position={[0, 0.45, 0]}>
      {hlutar.map((n) => <Hjartahluti key={n} g={g[n]} n={n} s={hreyf} />)}
      <group ref={gatt}>{['vgattveggur', 'hgattveggur'].map((n) => <mesh key={n} geometry={g[n]} material={e} raycast={() => null} />)}</group>
      {/* Tappi vex í vinstri gátt og bitar losna út í ósæð */}
      <Agnir n={16} litur="#8a1c28" ljos={0.12} f={(i, t, o) => { const k = mjuk(slembi(i, 62) * 0.6, slembi(i, 62) * 0.6 + 0.4, P.current); if (k < 0.05) return false; o.position.set(TAPPI[0] + (slembi(i, 63) - 0.5) * 0.16, TAPPI[1] + (slembi(i, 64) - 0.5) * 0.12, TAPPI[2] + (slembi(i, 65) - 0.5) * 0.14 + 0.004 * Math.sin(t * 5 + i)); o.scale.setScalar(k) }}><icosahedronGeometry args={[0.052, 3]} /></Agnir>
      {a.tp === 1 && <Agnir n={5} litur="#a82432" ljos={0.35} f={(i, t, o) => { const v = (i / 5 + t * 0.09) % 1, q = mjuk(0, 1, v); o.position.set(lerp(TAPPI[0], 0.02, Math.min(1, q * 2)) - 0.1 * mjuk(0.5, 1, q), q < 0.4 ? lerp(TAPPI[1], 0.02, q / 0.4) : lerp(0.02, 1.25, (q - 0.4) / 0.6), 0.32 - 0.12 * q); o.rotation.set(t, i, 0); o.scale.setScalar(Math.min(1, v * 9, (1 - v) * 9)) }}><icosahedronGeometry args={[0.03, 2]} /></Agnir>}
      <mesh position={[SA.x - 0.03, SA.y, SA.z + 0.18]} raycast={() => null}><sphereGeometry args={[0.032, 24, 18]} /><meshStandardMaterial color="#ffe27a" emissive="#ffc23a" emissiveIntensity={0.7} /></mesh>
      <Merki position={[SA.x - 0.03, SA.y, SA.z + 0.2]} hlid={-70} texti="Sínushnútur" flokkur="lina daufur" />
      <Merki position={a.tp ? [TAPPI[0], TAPPI[1] - (sima ? 0.26 : 0), TAPPI[2] + 0.15] : [-0.34, 0.12, 0.32]} hlid={a.tp ? (sima ? 0 : 70) : -70} texti={a.merki} flokkur={a.tp && sima ? 'fremst' : stig || s ? 'lina fremst' : 'lina'} /><Merki position={[0.3, -0.25, 0.45]} texti="Sleglar" flokkur="daufur" />
    </group>
    <group position={[0, -3.1, 1]}>
      <Agnir n={N} litur="#ffd9a0" ljos={0.6} f={(i, _t, o) => { const br = 8.8 / N, x = -4.4 + i * br, y0 = lina(x, T.current), dy = lina(x + br, T.current) - y0; o.position.set(x + br / 2, y0 + dy / 2, 0); o.rotation.z = Math.atan2(dy, br) - Math.PI / 2; o.scale.y = Math.hypot(br, dy) + 0.015 }}><cylinderGeometry args={[0.024, 0.024, 1, 8]} /></Agnir>
      <Merki position={[-3.7, 0.7, 0]} texti={a.ti ? 'Engin P-bylgja, ójafnt bil' : 'Hjartalínurit'} flokkur={a.ti ? 'fremst' : 'daufur'} />
    </group>
  </group>
}
