import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { ferill, Tvilag, type P2 } from './himnuhlutir'

/*
 * Inni í hvatbera: ytri himna efst, innri himnan með þremur kömbum, kvika fyrir neðan og á milli.
 * Prótónudælurnar eru á flötum hliðum kambsins og ATP-synþasar í röðum á brúninni (Davies o.fl. 2011).
 */
export type HSkref = 'himnur' | 'eldsneyti' | 'rafeindir' | 'atp'
const sj = (x: number, y: number, d: number): Horn => ({ a: [x, y, -0.3], fra: [x + d * 0.1, y + d * 0.06, d * 0.99] })
export const HHORN: Record<HSkref, Horn> = { himnur: sj(0, -0.1, 18), eldsneyti: sj(0.9, 0.9, 20), rafeindir: sj(-0.3, -0.55, 11.6), atp: sj(0, -3.05, 8.2) }
/** o2: er súrefni til staðar. v fylgir því og H er hlutfall H⁺ inni í kambinum. */
export const HV = { o2: true, v: 1, H: 1 }
const V = (x: number, y: number, z = 0) => new THREE.Vector3(x, y, z), lerp = THREE.MathUtils.lerp
const BIL = 5.2, W = 0.78, TOPP = 2.3, BOTN = -2.05
const kambur = (c: number): P2[] => [[c - 1.55, TOPP + 0.03], [c - 1.02, TOPP - 0.08], [c - W, TOPP - 0.55], [c - W, 1], [c - W, -0.4], [c - W, BOTN + 0.35], [c - 0.62, BOTN - 0.22], [c, BOTN - 0.5], [c + 0.62, BOTN - 0.22], [c + W, BOTN + 0.35], [c + W, -0.4], [c + W, 1], [c + W, TOPP - 0.55], [c + 1.02, TOPP - 0.08], [c + 1.55, TOPP + 0.03]]
const INNRI = ferill([[-10, TOPP], [-8, TOPP + 0.03], ...kambur(-BIL), ...kambur(0), ...kambur(BIL), [8, TOPP + 0.03], [10, TOPP]], 900), YTRI = ferill([[-10, 3.75], [-5, 3.85], [0, 3.8], [5, 3.86], [10, 3.75]], 200)
/* Rafeindir ganga milli dælanna þriggja vinstra megin á miðkambinum. */
const D: { p: THREE.Vector3; n: string; l: string; b: string }[] = [{ p: V(-W, 1.25, 0.02), n: 'I', l: '#6fb6ff', b: '#3a78c8' }, { p: V(-W, 0.1, 0.02), n: 'III', l: '#b79aff', b: '#7a5cd0' }, { p: V(-W, -1.0, 0.02), n: 'IV', l: '#7fe0b0', b: '#2f9a70' }]
/* ATP-synþasar: pör á kambbrúninni, V-laga, í þremur röðum inn í myndina. */
const SY = [0, -0.62, -1.24].flatMap((z) => [-1, 1].map((s) => { const a = s * 0.68; return { x: s * 0.5, y: BOTN - 0.27, z: z + 0.05, a, s } }))

function Dæla({ d, i }: { d: (typeof D)[number]; i: number }) {
  const m = useRef<THREE.Group>(null), t = useRef(0)
  useFrame((_, dt) => { t.current += dt * HV.v; if (m.current) { const k = 0.5 + 0.5 * Math.sin(t.current * 3 - i * 1.3); m.current.scale.set(1 + 0.05 * k, 1 - 0.03 * k, 1) } })
  const e = (l: string) => <meshPhysicalMaterial color={l} roughness={0.42} clearcoat={0.45} envMapIntensity={0.35} />
  const kula = (x: number, y: number, z: number, r: number, l: string, s: [number, number, number] = [1, 1, 1]) => <mesh key={`${x}${y}${z}`} position={[x, y, z]} scale={s}><sphereGeometry args={[r, 28, 20]} />{e(l)}</mesh>
  return (
    <group position={d.p} ref={m}>
      {i === 0 ? <>{/* L-laga: armur í himnunni og annar út í kvikuna */}{[-0.36, -0.12, 0.12, 0.36].map((y) => kula(0, y, 0, 0.2, d.b, [1.05, 0.85, 1]))}{kula(-0.32, 0.36, 0, 0.2, d.l)}{kula(-0.55, 0.42, 0.02, 0.21, d.l)}{kula(-0.8, 0.5, 0, 0.19, d.l)}</>
        : i === 1 ? <>{kula(0, 0.13, 0, 0.23, d.b)}{kula(0, -0.13, 0, 0.23, d.b)}{kula(-0.33, 0.12, 0, 0.22, d.l)}{kula(-0.33, -0.12, 0.02, 0.22, d.l)}{kula(0.27, 0, 0, 0.17, d.l)}</>
          : <>{kula(0, 0.12, 0, 0.23, d.b)}{kula(0, -0.14, 0, 0.21, d.b)}{kula(-0.28, 0, 0, 0.22, d.l)}{kula(0.26, 0.02, 0, 0.2, d.l)}</>}
    </group>
  )
}
/** ATP-synþasi. Hringurinn í himnunni og stilkurinn snúast, höfuðið er kyrrt. */
function Synthasi({ x, y, z, a }: (typeof SY)[number]) {
  const r = useRef<THREE.Group>(null), h = useRef<THREE.Group>(null), w = useRef(slembi(z * 10 + x) * 6)
  useFrame((_, dt) => { w.current += Math.min(dt, 0.05) * 2.6 * HV.H; if (r.current) r.current.rotation.y = w.current; h.current?.children.forEach((m, i) => { const k = Math.max(0, Math.cos(w.current - (Math.floor(i / 2) / 3) * Math.PI * 2)); m.scale.setScalar(1 + 0.07 * k) }) })
  const e = (l: string) => <meshPhysicalMaterial color={l} roughness={0.42} clearcoat={0.45} envMapIntensity={0.35} />
  return (
    <group position={[x, y, z]} rotation={[0, 0, Math.PI + -a]} scale={0.82}>
      <group ref={r}>{Array.from({ length: 8 }, (_, i) => { const q = (i / 8) * Math.PI * 2; return <mesh key={i} position={[Math.cos(q) * 0.17, 0, Math.sin(q) * 0.17]}><capsuleGeometry args={[0.062, 0.26, 6, 12]} />{e(i ? '#ff9a5a' : '#ffe07a')}</mesh> })}<mesh position={[0.02, 0.42, 0]}><cylinderGeometry args={[0.055, 0.08, 0.6, 16]} />{e('#ffd06a')}</mesh></group>
      <group ref={h} position={[0, 0.82, 0]}>{Array.from({ length: 6 }, (_, i) => { const q = (i / 6) * Math.PI * 2; return <mesh key={i} position={[Math.cos(q) * 0.2, 0, Math.sin(q) * 0.2]}><sphereGeometry args={[0.185, 24, 18]} />{e(i % 2 ? '#e8584e' : '#f2b04a')}</mesh> })}</group>
      <mesh position={[0.36, 0.42, 0]}><capsuleGeometry args={[0.04, 1.0, 6, 12]} />{e('#c94a6a')}</mesh>
    </group>
  )
}

export default function Hvatberi({ skref }: { skref: HSkref }) {
  const sk = useRef(skref); sk.current = skref
  const tR = useRef(0), tH = useRef(0), synd = (l: HSkref[]) => l.includes(sk.current)
  useFrame((_, dt0) => { const dt = Math.min(dt0, 0.05); HV.v += ((HV.o2 ? 1 : 0) - HV.v) * Math.min(1, dt * 1.6); HV.H += (HV.v - HV.H) * Math.min(1, dt * (HV.v > HV.H ? 0.9 : 0.5)); tR.current += dt * HV.v; tH.current += dt * HV.H })
  const a = useMemo(() => V(0, 0), []), b = useMemo(() => V(0, 0), [])
  const m = (s: HSkref[], p: [number, number, number], t: string, h = 50, f = '') => s.includes(skref) && <Merki key={t} position={p} hlid={h} texti={t} ord={t === 'Kvika' ? 'Kvika hvatberans' : undefined} flokkur={h ? `lina ${f}` : f} />
  const NH = 150
  return (
    <group>
      <Tvilag midlina={YTRI} dypt={3} bil={0.17} t={0.14} haus="#f08a6a" halar="#7a2f34" />
      <Tvilag midlina={INNRI} dypt={3} bil={0.17} t={0.14} haus="#ffb888" halar="#8a4326" />
      <mesh position={[0, -1, -3.05]}><planeGeometry args={[34, 20]} /><meshBasicMaterial color="#35101c" /></mesh>
      <mesh position={[0, 7.1, -3]}><planeGeometry args={[34, 6.5]} /><meshBasicMaterial color="#141226" /></mesh>
      {[-BIL, 0, BIL].map((x) => <group key={x} position={[x, 0, 0]}>{D.map((d, i) => <Dæla key={d.n} d={d} i={i} />)}<group scale={[-1, 1, 1]} position={[0, 0, -1.1]}>{D.map((d, i) => <Dæla key={d.n} d={d} i={i} />)}</group>{SY.map((s, i) => <Synthasi key={i} {...s} />)}</group>)}
      {/* kvikan: ensím á reki */}
      <Agnir n={90} litur="#c9668a" ljos={0.06} f={(i, T, o) => { const x = (slembi(i) - 0.5) * 17; if (Math.abs(((x + BIL * 1.5) % BIL) - BIL / 2) < 1.35 && slembi(i, 1) < 0.75) return false; o.position.set(x + 0.1 * Math.sin(T * 0.5 + i), lerp(1.6, -5.4, slembi(i, 1)) + 0.1 * Math.cos(T * 0.4 + i), -0.6 - slembi(i, 2) * 2); o.rotation.set(i, T * 0.2 + i, 0); o.scale.setScalar(0.6 + slembi(i, 3)) }}><icosahedronGeometry args={[0.1, 1]} /></Agnir>
      {/* H⁺: dælt inn í kambinn, þaðan niður að brúninni og út um ATP-synþasana */}
      <Agnir n={NH} litur="#ff5a55" ljos={0.7} f={(i, _T, o) => {
        if (!synd(['rafeindir', 'atp'])) return false
        const d = i % 3, u = (tH.current * 0.11 + slembi(i)) % 1, y = D[d].p.y + (slembi(i, 1) - 0.5) * 0.35, z = 0.1 - 0.5 * slembi(i, 5), s = i % 2 ? 1 : -1, S = SY[s > 0 ? 1 : 0]
        const wob = 0.06 * Math.sin(tH.current * 4 + i)
        if (u < 0.2) { const k = u / 0.2; o.position.set(lerp(-W - 1.2, -W + 0.45, mjuk(0, 1, k)), y + wob * (1 - k), z) }
        else if (u < 0.66) { const k = (u - 0.2) / 0.46; o.position.set(lerp(-W + 0.45, s * 0.36, mjuk(0, 1, k)) + 0.2 * Math.sin(k * 9 + i) * (1 - k), lerp(y, BOTN - 0.02, k), z) }
        else { const k = (u - 0.66) / 0.34; a.set(S.x * 0.8, S.y + 0.2, 0.12); b.set(S.x + Math.sin(S.a) * 0.45 + s * 0.35, S.y - 0.55, 0.25); o.position.copy(a).lerp(b, mjuk(0, 0.55, k)); o.position.x += s * mjuk(0.5, 1, k) * (0.7 + slembi(i, 7)); o.position.y -= mjuk(0.5, 1, k) * 0.6 * slembi(i, 8) }
        o.scale.setScalar(Math.min(1, u * 12, (1 - u) * 8) * (slembi(i, 9) < 0.15 + 0.85 * HV.H ? 1 : 0))
      }}><sphereGeometry args={[0.052, 14, 10]} /></Agnir>
      {/* rafeindir: frá NADH í dælu I, áfram í III og IV og þar á súrefni */}
      <Agnir n={36} litur="#ffe95a" ljos={1.3} f={(i, _T, o) => {
        if (!synd(['rafeindir'])) return false
        const u = (tR.current * 0.16 + i / 36 + slembi(i) * 0.01) % 1, l = [V(-W - 0.95, 1.8), V(-W - 0.55, 1.65), V(-W - 0.02, 1.2), V(-W - 0.08, 0.65), V(-W - 0.02, 0.1), V(-W - 0.08, -0.45), V(-W - 0.02, -1), V(-W - 0.5, -1.05)], k = u * 6.999, j = Math.floor(k); o.position.copy(l[j]).lerp(l[j + 1], k - j); o.position.z = 0.3; o.scale.setScalar(Math.min(1, u * 10, (1 - u) * 10) * (0.3 + 0.7 * HV.v))
      }}><sphereGeometry args={[0.045, 12, 9]} /></Agnir>
      {/* súrefni kemur að IV, tekur við rafeindum og verður að vatni */}
      <Agnir n={24} litur="#fff" ljos={0.3} lita={(i, c) => { c.set(i % 12 > 3 && (i % 12 - 4) % 3 ? '#eef6ff' : '#ff4a44') }} f={(i, _T, o) => {
        if (!synd(['rafeindir'])) return false
        const q = i % 12, u = (tR.current * 0.16 + Math.floor(i / 12) / 2) % 1
        if (q < 2) { if (u > 0.5) return false; const k = mjuk(0, 0.48, u); o.position.set(lerp(-3.4, -W - 0.48, k), lerp(-2.6, -1.05, k) + (q ? 0.075 : -0.075), 0.25); o.scale.setScalar(1.5 * Math.min(1, u * 10) * (u > 0.46 ? (0.5 - u) * 25 : 1)); return }
        if (q < 4 || q > 9 || u < 0.5) return false
        const v = Math.floor((q - 4) / 3), h = (q - 4) % 3, k = (u - 0.5) * 2 // tvær vatnssameindir
        o.position.set(lerp(-W - 0.5, -2.7 - v * 0.7, k) + (h === 1 ? 0.08 : h === 2 ? -0.07 : 0), lerp(-1.05, -0.4 - v * 1.1, k) + (h ? 0.07 : 0), h ? 0.29 : 0.25); o.scale.setScalar((h ? 0.85 : 1.45) * Math.min(1, k * 8, (1 - k) * 6))
      }}><sphereGeometry args={[0.06, 14, 10]} /></Agnir>
      {/* ATP losnar frá höfðinu */}
      <Agnir n={40} litur="#ffe24a" ljos={0.75} f={(i, _T, o) => {
        if (!synd(['atp', 'rafeindir', 'eldsneyti'])) return false
        const S = SY[i % 6], u = (tH.current * 0.15 + slembi(i)) % 1; o.position.set(S.x + Math.sin(S.a) * 0.75 + (slembi(i, 2) - 0.5) * 2.4 * u + S.s * u * 0.9, S.y - 0.62 - u * (1 + slembi(i, 3)), S.z + 0.3 + 0.4 * u); o.rotation.set(u * 4 + i, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5) * (slembi(i, 5) < HV.H + 0.02 ? 1 : 0))
      }}><octahedronGeometry args={[0.095, 0]} /></Agnir>
      {/* eldsneyti: glúkósi klofnar í umfryminu, pýrúvat fer inn, Krebs-hringurinn losar CO₂ og hleður NADH */}
      <Agnir n={8 * 14} litur="#fff" ljos={0.2} lita={(i, c) => { const b = i % 14; c.set(b < 6 ? '#ffb03a' : b < 9 ? '#b0b6c4' : '#6fe0ff') }} f={(i, T, o) => {
        if (!synd(['eldsneyti'])) return false
        const s = Math.floor(i / 14), b = i % 14, u = (T * 0.075 + s / 8) % 1, x0 = lerp(-6, -1, slembi(s)), KX = 2.6, KY = -0.7
        if (b < 6) { // sex kolefni, tvisvar þrjú
          const h = b < 3 ? -1 : 1, kl = mjuk(0.16, 0.26, u), inn = mjuk(0.26, 0.58, u); if (u > 0.62) return false
          const w = (b / 6) * Math.PI * 2 + u * 5; a.set(x0 + 1.5 + Math.cos(w) * 0.13, 5.3 + Math.sin(w) * 0.13, 0.4); b3.set(x0 + 1.5 + h * 0.4 + (b % 3 - 1) * 0.13, 4.95 + (b % 3 === 1 ? 0.06 : 0), 0.4); o.position.copy(a).lerp(b3, kl); a.set(KX + h * 0.25 + (b % 3 - 1) * 0.13, KY + 0.9, 0.4); if (inn > 0) { const q = inn; o.position.x = lerp(o.position.x, a.x, q); o.position.y = lerp(o.position.y, a.y, q ** 0.9) } o.scale.setScalar(Math.min(1, u * 16, (0.62 - u) * 20)); return
        }
        if (u < 0.55) return false; const k = (u - 0.55) / 0.45
        if (b < 9) { const w = b - 7; o.position.set(KX + 0.8 + k * 3 + w * 0.11, KY + 0.6 + k * 5.4 + 0.15 * Math.sin(k * 8 + s), 0.4); o.scale.setScalar((w ? 1.05 : 0.8) * Math.min(1, k * 8, (1 - k) * 6)); return }
        const j = b - 9; o.position.set(lerp(KX - 0.5, W + 0.5, k), lerp(KY + (j - 2) * 0.25, 1.3 + (j - 2) * 0.12, k), 0.35 + 0.05 * j); o.scale.setScalar(1.2 * Math.min(1, k * 8, (1 - k) * 6))
      }}><sphereGeometry args={[0.062, 14, 10]} /></Agnir>
      {skref === 'eldsneyti' && <group position={[2.6, -0.7, 0.3]}><Krebs /></group>}
      {m(['himnur'], [-2.6, 3.85, 0], 'Ytri himna', -40)}{m(['himnur'], [2.6, 2.35, 0], 'Innri himna', 60)}{m(['himnur'], [0.75, 0.4, 0], 'Kambur', 60)}{m(['himnur'], [-2.6, -2.2, 0], 'Kvika', 0)}{m(['himnur'], [-2.6, 3.05, 0], 'Himnubil', -40)}{m(['himnur'], [0.2, -3.2, 0.2], 'ATP-synþasi', 70)}
      {m(['eldsneyti'], [-3.2, 5.7, 0.4], 'Glúkósi klofnar í frumuvökvanum', 0)}{m(['eldsneyti'], [2.6, -0.7, 0.4], 'Krebs-hringur', 90)}{m(['eldsneyti'], [4.6, 3, 0.4], 'Koltvísýringur út', 40)}{m(['eldsneyti'], [1.5, 0.45, 0.4], 'NADH', -60)}
      {D.map((d, i) => m(['rafeindir'], [-W - 0.35 - (i === 0 ? 0.4 : 0), d.p.y + (i === 0 ? 0.55 : 0), 0.2], ['Próteinflétta I', 'Próteinflétta III', 'Próteinflétta IV'][i], -70))}{m(['rafeindir'], [0, 0.6, 0.1], 'H⁺ safnast í kambinn', 90)}{m(['rafeindir'], [-2.5, -2.05, 0.2], 'Súrefni', -30)}
      {m(['atp'], [-0.95, -2.85, 0.3], 'Höfuð, hér verður ATP til', -60)}{m(['atp'], [0.5, BOTN - 0.25, 0.3], 'Hringur sem snýst', 80)}{m(['atp'], [0.1, -1.6, 0.1], 'H⁺', 90)}
    </group>
  )
}
const b3 = V(0, 0)
function Krebs() {
  const g = useRef<THREE.Group>(null); useFrame((_, dt) => { if (g.current) g.current.rotation.z -= dt * 0.7 })
  return <group ref={g}>{Array.from({ length: 8 }, (_, i) => { const w = (i / 8) * Math.PI * 2; return <mesh key={i} position={[Math.cos(w) * 0.6, Math.sin(w) * 0.6, 0]} rotation={[0, 0, w]}><capsuleGeometry args={[0.1, 0.14, 8, 16]} /><meshPhysicalMaterial color={i % 2 ? '#d86aa0' : '#f09ac0'} roughness={0.45} clearcoat={0.4} envMapIntensity={0.3} /></mesh> })}<mesh><torusGeometry args={[0.6, 0.025, 10, 60]} /><meshPhysicalMaterial color="#ffc8dc" roughness={0.4} /></mesh></group>
}
