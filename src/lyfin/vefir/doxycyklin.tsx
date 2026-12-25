import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Aedabutur } from '../../hormon/Ahrif'
import { useMjukt, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../sena'
import { type P3, Kjarni, OpinFruma, lerp } from './sameiginlegt/grunnur'
import { DOX, Lyfagnir, R, Ribosom } from './sameiginlegt/ribosom'

const LYF = '#ffd23a', JON = '#cfd8e6'

/* ---------- Ríbósómið ---------- */
export function Proteinvelin({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), K = useMjukt(lyf ? 1 : 0, 0.9)
  return <group position={sima ? [0.2, 0.95, 0] : [1.35, 0, 0]} scale={sima ? 0.205 : 0.375}>
    <Ribosom lyf={lyf} stopp="a">
      <Lyfagnir a={R.dox.a} litur={LYF} f={() => { const f = 1 - mjuk(0, 0.8, K.current); return { k: Math.min(1, K.current * 2), d: [-3 * f, 0.5 * f, 5 * f] } }} />
    </Ribosom>
    <Merki position={sima ? [3.4, 0.9, 0.2] : [3.2, 3.2, 0.2]} hlid={60} texti="Stóra einingin" flokkur="lina daufur" />
    <Merki position={[-0.8, 5.9, 0.4]} hlid={-70} texti={lyf ? 'Keðjan lengist ekki' : 'Próteinkeðjan'} flokkur="lina" />
    {lyf ? <Merki position={[DOX[0] - 0.2, DOX[1], DOX[2] + 0.4]} hlid={-110} texti="Lyfið er fyrir" flokkur="lina fremst" /> : <Merki position={[R.trA[0] - 0.6, R.trA[1], 2]} hlid={-90} texti="tRNA með amínósýru" flokkur="lina fremst" />}
    <Merki position={[R.mr[0][0] + 3, R.mr[0][1], 3.4]} hlid={60} texti="mRNA" flokkur="lina" />
    <Merki position={[2.4, -5.6, 3]} hlid={70} texti="Litla einingin" flokkur="lina daufur" />
  </group>
}

/* ---------- Klamydía í frumu ---------- */
const KYN = 5, TIMI = 2.1, IB: P3 = [1.4, -0.1, 0.05]
/** Þétt röðun n kúlna: Fibonacci-kúla með misjöfnum radíus. */
const stadur = (i: number, n: number): P3 => { if (n === 1) return [0, 0, 0]; const y = 1 - (2 * i + 1) / n, r = Math.sqrt(1 - y * y), a = i * 2.39996 + n, d = 0.42 * Math.cbrt(n) * (n > 8 && i % 3 === 0 ? 0.42 : 1); return [Math.cos(a) * r * d, y * d, Math.sin(a) * r * d * 0.8] }
const STADIR = Array.from({ length: KYN + 1 }, (_, g) => Array.from({ length: 2 ** g }, (_, i) => stadur(i, 2 ** g)))
export function Klamydia({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), T = useTimi(lyf), K = useMjukt(lyf ? 1 : 0, 0.8), bola = useRef<THREE.Mesh>(null)
  const himna = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#8fd0a0', transparent: true, opacity: 0.2, roughness: 0.2, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide }), [])
  /** Kynslóð bakteríanna: heltalan er fjöldi tvöföldana. Með lyfi stöðvast hún við átta. */
  const kyn = () => { const t = T.current; if (lyf) return Math.min(3, 2 + t * 0.35); return Math.min(KYN, (t % (TIMI * KYN + 3.5)) / TIMI) }
  const radi = (g: number) => 0.7 + 0.46 * Math.cbrt(2 ** g)
  useFrame(() => { bola.current?.scale.setScalar(radi(kyn())) })
  const stada = (i: number, o: THREE.Object3D) => { const k = kyn(), g = Math.min(KYN - 1, Math.floor(k)), v = k - g, s = mjuk(0.35, 1, v), n = 2 ** (g + 1); if (i >= n) return false; const f = STADIR[g][i >> 1], t = STADIR[g + 1][i]; o.position.set(IB[0] + lerp(f[0], t[0], s), IB[1] + lerp(f[1], t[1], s), IB[2] + lerp(f[2], t[2], s)); return true }
  return <group position={sima ? [-0.1, 0.95, 0] : [1.25, 0.1, 0]} scale={sima ? 0.41 : 0.8}>
    <OpinFruma x={0} y={0} w={9} h={5.6} d={2.4} a="#8a4a5c" b="#4f2438" himna="#d3939c" /><Kjarni p={[-2.9, 0.4, -0.9]} r={1.05} />
    <mesh ref={bola} position={IB} material={himna} renderOrder={5} raycast={() => null}><sphereGeometry args={[1, 64, 44]} /></mesh>
    <Agnir n={2 ** KYN} litur="#6fc46f" ljos={0.12} f={(i, _t, o) => { if (!stada(i, o)) return false; o.scale.setScalar(1 - 0.12 * K.current) }}><sphereGeometry args={[0.43, 32, 24]} /></Agnir>
    {/* Lyfið fer gegnum allar himnurnar og inn í bakteríurnar */}
    <Agnir n={54} litur={LYF} ljos={0.6} f={(i, t, o) => { const k = K.current; if (k < 0.03) return false; const m = i % 8; if (i < 24) { if (!stada(m, o)) return false; const a = i * 2.1; o.position.x += 0.24 * Math.cos(a); o.position.y += 0.24 * Math.sin(a); o.position.z += 0.36; o.rotation.set(0, 0, i); o.scale.setScalar(0.8 * mjuk(0.5, 1, k)); return } const u = (slembi(i, 1378) + t * 0.08) % 1, h = i % 2 ? 1 : -1, y0 = (slembi(i, 1379) - 0.5) * 4; o.position.set(lerp(h * 6.4, IB[0] + h * 0.6, u), lerp(y0, IB[1], u), 0.7); o.rotation.set(0, 0, i + t); o.scale.setScalar(k * Math.min(1, u * 8, (1 - u) * 6)) }}><capsuleGeometry args={[0.06, 0.13, 8, 14]} /></Agnir>
    <Merki position={[-2.9, 0.4, 0.2]} texti="Kjarni" flokkur="daufur" />
    <Merki position={[-4.1, -2.5, 0.2]} hlid={-60} texti="Fruma í slímhúð" flokkur="lina daufur" />
    <Merki position={[IB[0] + 0.7, IB[1] + 1.2, 0.8]} hlid={sima ? 90 : 60} texti={lyf ? 'Skiptingin stöðvast' : 'Bakteríurnar skipta sér'} flokkur="lina fremst" />
    <Merki position={[IB[0] + 0.5, IB[1] - 1.2, 0.5]} hlid={130} texti="Bóla utan um þær" flokkur="lina" />
  </group>
}

/* ---------- Málmjónir í þarminum ---------- */
const FX = [-5.4, -2.7, 0, 2.7, 5.4]
export function Jonir({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), K = useMjukt(lyf ? 1 : 0, 0.8)
  const totur = useMemo(() => { const c = new THREE.CapsuleGeometry(0.075, 0.42, 8, 14); return c }, [])
  const klumpur = (k: number, t: number): P3 => { const u = (slembi(k, 1380) + t * 0.045) % 1; return [lerp(-7.5, 7.5, u), 2 + 0.75 * Math.sin(k * 2.4) + 0.12 * Math.sin(t + k), 0.35 + 0.35 * Math.cos(k * 1.7)] }
  return <group position={sima ? [0, 1.2, 0] : [1.1, 0.1, 0]} scale={sima ? 0.44 : 0.84}>
    {FX.map((x, i) => <group key={i}><OpinFruma x={x} y={-0.45} w={2.6} h={2.3} d={1.4} a="#a5605a" b="#5e2c34" himna="#dc9c8c" /><Kjarni p={[x, -0.75, -0.75]} r={0.42} /></group>)}
    <Agnir n={96} litur="#e3a896" f={(i, t, o) => { const c = i % 48; o.position.set(-6.65 + c * 0.283, 0.93, i < 48 ? 0 : -0.7); o.rotation.set(0, 0, 0.05 * Math.sin(t * 2 + c)) }}><primitive object={totur} attach="geometry" /></Agnir>
    <group position={[0, -2.65, -0.3]}><Aedabutur y={0} r={0.75} l={15} korn={36} /></group>
    {/* Laust lyf fer gegnum þekjuna og í blóðið */}
    <Agnir n={60} litur={LYF} ljos={0.55} f={(i, t, o) => { if (slembi(i, 1381) < K.current * 0.85) return false; const u = (slembi(i, 1382) + t * 0.08) % 1, x = (slembi(i, 1383) - 0.5) * 11, n = mjuk(0.72, 1, u); o.position.set(x + 0.25 * Math.sin(t + i) + n * 2.4, lerp(3.2, -2.65, Math.min(1, u / 0.85)), 0.62); o.rotation.set(0, 0, i + t * 0.5); o.scale.setScalar(1.15 * Math.min(1, u * 8, (1 - u) * 7)) }}><capsuleGeometry args={[0.08, 0.18, 8, 14]} /></Agnir>
    {/* Jón með tveimur til þremur lyfjasameindum */}
    <Agnir n={16} litur={JON} ljos={0.25} f={(i, t, o) => { const p = klumpur(i, t); o.position.set(...p); o.scale.setScalar(K.current * Math.min(1, (7.4 - Math.abs(p[0])) * 1.5)) }}><sphereGeometry args={[0.2, 28, 20]} /></Agnir>
    <Agnir n={48} litur={LYF} ljos={0.4} f={(i, t, o) => { const p = klumpur(i % 16, t), a = Math.floor(i / 16) * 2.09 + t * 0.3 + i; o.position.set(p[0] + 0.3 * Math.cos(a), p[1] + 0.3 * Math.sin(a), p[2] + 0.05); o.rotation.set(0, 0, a); o.scale.setScalar(1.05 * K.current * Math.min(1, (7.4 - Math.abs(p[0])) * 1.5)) }}><capsuleGeometry args={[0.08, 0.18, 8, 14]} /></Agnir>
    <Merki position={[2.4, 2.5, 0.8]} hlid={sima ? 100 : 60} texti={lyf ? 'Fast við málmjónir' : 'Laust lyf í þarminum'} flokkur="lina fremst" />
    <Merki position={[-2.7, -0.2, 0.3]} texti="Þarmafruma" flokkur="daufur" />
    <Merki position={[1.6, -2.75, 0.7]} texti={lyf ? 'Minna fer í blóðið' : 'Mest af því fer í blóðið'} flokkur="" />
  </group>
}
