import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Bordi } from './sameiginlegt/bordi'

/** bo: bólga í slímhúðinni. sl: slím. ve: veirur. ta: tap á bifhærðum frumum. ho: hve hart er hóstað. ne: daufkyrningar. */
const STIG = [
  { bo: 0, sl: 0.06, ve: 0, ta: 0, ho: 0, ne: 0, merki: 'Greið leið', nd: 'Bifhárin slá í takt' },
  { bo: 0.35, sl: 0.25, ve: 1, ta: 0.15, ho: 0.35, ne: 0.1, merki: 'Veiran er komin niður', nd: 'Veiran fer inn í frumurnar' },
  { bo: 1, sl: 1, ve: 0.7, ta: 0.4, ho: 1, ne: 1, merki: 'Bólgin slímhúð og slím', nd: 'Frumur losna af' },
  { bo: 0.6, sl: 0.6, ve: 0, ta: 0.8, ho: 0.9, ne: 0.35, merki: 'Hóstinn heldur áfram', nd: 'Taugarnar liggja berar' },
  { bo: 0.1, sl: 0.12, ve: 0, ta: 0.08, ho: 0, ne: 0, merki: 'Slímhúðin er gróin', nd: 'Ný bifhár' },
  { bo: 0.55, sl: 0.52, ve: 0, ta: 0.76, ho: 0.8, ne: 0.3, merki: 'Lítið breytist', nd: 'Þekjan þarf enn að gróa' },
]
type P2 = [number, number]
const kr = (p: P2[]) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(q[0], q[1], 0)), false, 'centripetal')
/** Brúnir holsins: vinstri veggur niður á við, hægri veggur upp á við og kjölurinn á milli berknanna. Inn er alltaf til vinstri við stefnuna. */
const VINSTRI: P2[] = [[-0.86, 3.35], [-0.86, 2.2], [-0.88, 1.1], [-1.12, 0.3], [-1.85, -0.75], [-2.95, -2.15]]
const BRUNIR = [VINSTRI, VINSTRI.map(([x, y]) => [-x * (y < 0.5 ? 0.97 : 1), y] as P2).reverse(), [[-1.98, -2.78], [-1.2, -1.72], [-0.5, -0.78], [0, -0.42], [0.5, -0.8], [1.2, -1.76], [1.9, -2.84]] as P2[]].map(kr)
const HOL = new THREE.Shape([...BRUNIR[0].getSpacedPoints(60), ...BRUNIR[2].getSpacedPoints(60), ...BRUNIR[1].getSpacedPoints(60)].map((p) => new THREE.Vector2(p.x, p.y)))
const LEIDIR = ([[[0, 3.5], [0, 1.4], [-0.32, 0.25], [-1.25, -1.1], [-2.5, -2.6]], [[0, 3.5], [0, 1.4], [0.32, 0.25], [1.22, -1.1], [2.42, -2.66]]] as P2[][]).map((p) => kr(p).getSpacedPoints(120))
/** Brjóskhringir skornir þvert: [brún, staður á henni, stærð]. */
const BRJOSK = [0, 1].flatMap((b) => Array.from({ length: 9 }, (_, i) => [b, b ? 0.96 - i * 0.108 : 0.04 + i * 0.108, i > 5 ? 0.8 : 1] as [number, number, number])).concat([[2, 0.13, 0.7], [2, 0.3, 0.7], [2, 0.5, 0.95], [2, 0.7, 0.7], [2, 0.87, 0.7]])
const LOTA = 5.2
/** Hraði loftsins: rólegur andardráttur, djúpt inn og svo þrjú hóstaköst. Jákvætt er niður. */
const hosti = (t: number) => { const h = (t % LOTA) - 2.4; let k = 0; for (const x of [0, 0.42, 0.84]) k += h > x ? Math.exp(-0.5 * ((h - x) / 0.13) ** 2) * mjuk(x, x + 0.04, h) : 0; return Math.min(1, k * 1.2) }
const NBF = 6, NH = 9
export function Berkjan({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 2 : stig], sima = useThree((q) => q.size.width < q.size.height), bf = useNet('blodfrumur'), BO = useMjukt(a.bo, 0.6), SL = useMjukt(a.sl, 0.5), VE = useMjukt(a.ve, 0.8), TA = useMjukt(a.ta, 0.5), HO = useMjukt(a.ho, 0.8), NE = useMjukt(a.ne, 0.6), T = useRef(0), K = useRef(0), loft = useRef(0), slim = useRef(0), fasi = useRef(0), hopur = useRef<THREE.Group>(null)
  const slimh = useVef({ a: '#cc6a70', b: '#963a46', tid: 5, hryf: 0.012, gljai: 0.9, tvihlida: true }), veggur = useVef({ a: '#c49a86', b: '#8a5a4c', tid: 5, hryf: 0.02, gljai: 0.35, tvihlida: true }), vodvi = useVef({ a: '#a84a44', b: '#742c2c', tid: 9, hryf: 0.01, gljai: 0.5, tvihlida: true }), brjosk = useVef({ a: '#a8bccc', b: '#748ca4', tid: 3, hryf: 0.01, gljai: 0.7 }), bak = useVef({ a: '#7a343c', b: '#4a1a24', tid: 3, hryf: 0.01, gljai: 0.6, tvihlida: true }), frumur = useVef({ a: '#cc7a7c', b: '#944850', tid: 4, hryf: 0.01, gljai: 0.5 }), grunnur = useVef({ a: '#a85a68', b: '#74384a', tid: 5, hryf: 0.01, gljai: 0.4 }), neu = useVef({ a: '#c0aed4', b: '#806ca0', tid: 4, hryf: 0.02, gljai: 0.4 })
  const e = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.3, clearcoat: 0.8, envMapIntensity: 0.4, ...x }); return { slim: m('#b0b858', { transparent: true, opacity: 0.55, roughness: 0.1, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide }), har: m('#e0b0a4', { roughness: 0.5 }), kjarni: m('#5a2850'), taug: m('#d8b040', { emissive: '#6a4a08', emissiveIntensity: 0.4 }) } }, [])
  const G = useMemo(() => {
    const grein = (p: [number, number, number][], r: number) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q))), 40, r, 10)
    return { bak: new THREE.ShapeGeometry(HOL, 1), brjosk: new THREE.SphereGeometry(1, 28, 20), kula: new THREE.SphereGeometry(1, 18, 14), fruma: new RoundedBoxGeometry(0.29, 0.7, 0.38, 5, 0.1), har: new THREE.CapsuleGeometry(0.0085, 0.2, 4, 8).translate(0, 0.11, 0), taugar: [grein([[-0.95, -1.42, 0.12], [-0.4, -1.36, 0.16], [0.2, -1.4, 0.14], [0.95, -1.46, 0.1]], 0.05), grein([[-0.4, -1.36, 0.16], [-0.5, -1.1, 0.2], [-0.46, -0.72, 0.24], [-0.48, -0.32, 0.26]], 0.026), grein([[0.1, -1.4, 0.15], [0.14, -1.1, 0.2], [0.12, -0.7, 0.24], [0.16, -0.3, 0.26]], 0.026), grein([[0.55, -1.44, 0.12], [0.62, -1.1, 0.2], [0.6, -0.75, 0.24], [0.64, -0.34, 0.26]], 0.026)] }
  }, []), p = useMemo(() => new THREE.Vector3(), []), n = useMemo(() => new THREE.Vector3(), [])
  /** Þrengist mest í barkanum á meðan hóstað er. */
  const klem = (y: number) => 0.2 * K.current * mjuk(-0.4, 1.4, y)
  const thykkt = (x: number, y: number) => 0.09 + 0.2 * BO.current * (0.85 + 0.15 * Math.sin(x * 5 + y * 6)) + klem(y)
  const lag = (b: number, d0: (x: number, y: number) => number, d1: (x: number, y: number) => number) => (u: number): [number, number, number, number] => { BRUNIR[b].getPoint(u, p); BRUNIR[b].getTangent(u, n); const x = p.x, y = p.y, nx = -n.y, ny = n.x, q0 = d0(x, y), q1 = d1(x, y); return [x + nx * q0, y + ny * q0, x + nx * q1, y + ny * q1] }
  const l = () => BO.current * 9 + K.current * 3 + SL.current * 5
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05); T.current += d; const h = (T.current % LOTA) - 2.4, H = HO.current; K.current = hosti(T.current) * H
    const inn = mjuk(-0.9, -0.6, h) * mjuk(-0.05, -0.25, h); loft.current += d * (lerp(0.16 * Math.sin((T.current / LOTA) * Math.PI * 4), 0.5 * inn, mjuk(0.05, 0.3, H)) - 2.6 * K.current); slim.current += d * (0.03 * (1 - TA.current) + 1.5 * K.current); fasi.current += d * lerp(1.5, 9, 1 - TA.current)
    if (hopur.current) hopur.current.position.y = 0.035 * K.current * Math.sin(T.current * 60)
  })
  const virk = stig || s, slag = (i: number) => { const w = Math.sin(fasi.current - i * 0.32); return (w > 0 ? 0.75 * w : 0.45 * w) * (1 - 0.6 * TA.current) }
  const farin = (i: number) => slembi(i, 41) < TA.current
  return <group position={sima ? [-0.72, 0.65, 0] : [-0.05, 0.05, 0]} scale={sima ? 0.52 : 1}>
    <group ref={hopur}><group rotation={[0.02, sima ? 0.05 : 0.12, 0]}>
      <mesh geometry={G.bak} material={bak} position={[0, 0, -0.95]} raycast={() => null} />
      {BRUNIR.map((_, b) => <group key={b}>
        <Bordi n={90} m={8} dypt={0.95} bunga={0.04} f={lag(b, (_x, y) => (b === 2 ? -0.06 - 0.36 * mjuk(-0.3, -1, y) : -0.52), () => 0.01)} efni={veggur} lykill={() => 1} />
        <group position={[0, 0, 0.035]}><Bordi n={90} m={4} dypt={0.1} bunga={0.02} f={lag(b, () => -0.075, () => -0.005)} efni={vodvi} lykill={() => 1} /></group>
        <group position={[0, 0, 0.01]}><Bordi n={110} m={10} dypt={0.9} bunga={0.06} f={lag(b, () => 0, thykkt)} efni={slimh} lykill={l} /></group>
        <group position={[0, 0, 0.03]}><Bordi n={110} m={6} dypt={0.75} bunga={0.04} f={lag(b, (x, y) => thykkt(x, y) - 0.01, (x, y) => thykkt(x, y) + 0.02 + 0.2 * SL.current * (0.6 + 0.4 * Math.sin(x * 4.3 + y * 5.1 + b)))} efni={e.slim} lykill={l} rod={3} /></group>
      </group>)}
      <Eintok n={BRJOSK.length} geo={G.brjosk} efni={brjosk} kyrr f={(i, o) => { const [b, u, k] = BRJOSK[i]; BRUNIR[b].getPointAt(u, p); BRUNIR[b].getTangentAt(u, n); const q = b === 2 ? 0.2 : 0.29; o.position.set(p.x + n.y * q, p.y - n.x * q, 0.02); o.rotation.z = Math.atan2(n.y, n.x); o.scale.set(0.19 * k, 0.12 * k, 0.1) }} />
      {/* Loftið */}
      <Agnir n={90} litur="#8ad0f0" ljos={0.35} f={(i, _t, o) => { const w = slembi(i, 1) + loft.current * (0.8 + 0.4 * slembi(i, 2)), u = w - Math.floor(w), q = LEIDIR[i % 2][Math.floor(u * 119)], br = lerp(0.42, 0.3, mjuk(1.2, -1, q.y)) * (1 - 0.35 * BO.current) - klem(q.y); o.position.set(q.x + (slembi(i, 3) * 2 - 1) * br, q.y, -0.1 - 0.5 * slembi(i, 4)); const r = 0.036 * Math.min(1, u * 12, (1 - u) * 12); o.scale.set(r, r * (1 + 5 * K.current), r) }}><sphereGeometry args={[1, 12, 9]} /></Agnir>
      {/* Slímslettur sem hóstinn rífur með sér */}
      <Agnir n={46} litur="#c0c860" ljos={0.15} f={(i, _t, o) => { if (slembi(i, 5) > SL.current) return false; const w = slembi(i, 6) - slim.current * (0.6 + 0.8 * slembi(i, 7)) * 0.55, u = w - Math.floor(w), q = LEIDIR[i % 2][Math.floor(u * 119)], m = slembi(i, 8) > 0.5 ? 1 : -1, br = (lerp(0.86, 0.5, mjuk(1.2, -1, q.y)) - 0.12 - thykkt(q.x, q.y)) * (1 - 0.6 * K.current * slembi(i, 9)); o.position.set(q.x + m * Math.max(0.05, br), q.y, 0.02 - 0.3 * slembi(i, 10)); const r = (0.06 + 0.07 * slembi(i, 11)) * Math.min(1, u * 10, (1 - u) * 10); o.scale.set(r * 0.8, r * (1.1 + 0.9 * K.current), r * 0.8) }}><sphereGeometry args={[1, 16, 12]} /></Agnir>
      <Agnir n={70} litur="#ff8a2a" ljos={0.45} f={(i, t, o) => { if (slembi(i, 12) > VE.current) return false; const b = i % 3, u = lerp(0.05, 0.95, slembi(i, 13)); BRUNIR[b].getPointAt(u, p); BRUNIR[b].getTangentAt(u, n); const q = thykkt(p.x, p.y) + 0.06 + 0.16 * slembi(i, 14) + 0.03 * Math.sin(t * 1.4 + i); o.position.set(p.x - n.y * q, p.y + n.x * q, 0.07 - 0.3 * slembi(i, 15)); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.048) }}><icosahedronGeometry args={[1, 1]} /></Agnir>
      <Eintok n={26} geo={bf.neutrofill} efni={neu} f={(i, o, t) => { if (slembi(i, 16) > NE.current) return false; const b = i % 3, u = lerp(0.08, 0.92, slembi(i, 17)); BRUNIR[b].getPointAt(u, p); BRUNIR[b].getTangentAt(u, n); const q = lerp(0, 0.42, (slembi(i, 18) + t * 0.03) % 1); o.position.set(p.x - n.y * q, p.y + n.x * q, 0.14); o.rotation.set(t * 0.2 + i, i, 0); o.scale.setScalar(0.105) }} />
      <Merki position={[-0.62, sima ? 1.9 : 1.5, 0.2]} hlid={sima ? 0 : -150} texti={a.merki} flokkur={`${sima ? '' : 'lina '}${virk ? 'fremst' : ''}`} />
      <Merki position={sima ? [0, 3, 0.2] : [-1.15, 2.6, 0.2]} hlid={sima ? 0 : -110} texti="Barki" flokkur={sima ? 'daufur' : 'lina daufur'} />
      {!sima && <><Merki position={[2.65, -2.05, 0.2]} hlid={60} texti="Aðalberkja" flokkur="lina daufur" /><Merki position={[-1.17, 0.95, 0.2]} hlid={-110} texti="Brjósk" flokkur="lina daufur" /></>}
    </group></group>
    {/* Slímhúðin stækkuð: bifhærðar frumur losna af og taugaendar undir þeim senda hóstaboð */}
    <group position={sima ? [3.55, 1.35, 0] : [3.35, 0.92, 0]} scale={sima ? 1.05 : 1.2}>
      <Eintok n={NBF} geo={G.fruma} efni={frumur} f={(i, o, t) => { const u = farin(i) ? mjuk(0, 1, Math.min(1, (TA.current - slembi(i, 41)) * 6)) : 0; if (u > 0.98) return false; o.position.set(-0.78 + i * 0.312, -0.36 + 1.1 * u, 0.25 * u); o.rotation.z = u * (1 + 0.2 * Math.sin(t)); o.scale.setScalar(1 - 0.5 * u) }} />
      <Eintok n={NBF} geo={G.kula} efni={e.kjarni} f={(i, o) => { if (farin(i)) return false; o.position.set(-0.78 + i * 0.312, -0.46, 0.17); o.scale.set(0.072, 0.1, 0.05) }} />
      <Eintok n={NBF * NH * 2} geo={G.har} efni={e.har} f={(i, o) => { const r = i % 2, j = Math.floor(i / 2), c = Math.min(NBF - 1, Math.floor(j / NH)); if (farin(c)) return false; o.position.set(-0.78 + c * 0.312 + ((j % NH) / (NH - 1) - 0.5) * 0.25, -0.02, 0.1 - 0.16 * r); o.rotation.z = slag(j + r * 2) }} />
      <Eintok n={9} geo={G.kula} efni={grunnur} f={(i, o) => { o.position.set(-0.86 + i * 0.215, -0.78, 0.02 + 0.05 * (i % 2)); o.scale.set(0.125, 0.085, 0.16) }} />
      {/* Stakar frumur sem losnuðu fljóta í slíminu */}
      <Eintok n={5} geo={G.fruma} efni={frumur} f={(i, o, t) => { const k = mjuk(0.25 + i * 0.1, 0.4 + i * 0.1, TA.current); if (k < 0.05) return false; o.position.set(-0.7 + i * 0.36 + 0.05 * Math.sin(t * 0.5 + i), 0.5 + 0.22 * slembi(i, 42) + 0.04 * Math.cos(t * 0.6 + i), 0.05); o.rotation.z = i * 1.9 + 0.3 * Math.sin(t * 0.4 + i); o.scale.setScalar(0.5 * k) }} />
      <Bordi n={44} dypt={0.35} bunga={0.03} f={(u) => { const x = lerp(-0.95, 0.95, u), y = 0.26 + 0.02 * Math.sin(x * 7 - fasi.current * 0.6); return [x, y - 0.08, x, y + 0.08 + 0.55 * SL.current] }} efni={e.slim} lykill={() => T.current} rod={4} />
      {G.taugar.map((g, i) => <mesh key={i} geometry={g} material={e.taug} raycast={() => null} />)}
      <Agnir n={26} litur="#ffe45a" ljos={1} f={(i, t, o) => { if (i / 26 > HO.current * (0.35 + 0.65 * TA.current)) return false; const u = (slembi(i, 43) + t * 0.55) % 1, x = [-0.48, 0.14, 0.62][i % 3]; if (u < 0.45) { const q = u / 0.45; o.position.set(x, lerp(-0.32, -1.36, q), 0.27 - 0.1 * q) } else o.position.set(lerp(x, -0.98, (u - 0.45) / 0.55), -1.4, 0.2); o.scale.setScalar(0.04 * Math.min(1, u * 10, (1 - u) * 10)) }}><sphereGeometry args={[1, 12, 9]} /></Agnir>
      <Agnir n={16} litur="#ff8a2a" ljos={0.45} f={(i, t, o) => { if (slembi(i, 44) > VE.current) return false; const u = (slembi(i, 45) + t * 0.09) % 1, x = -0.85 + slembi(i, 46) * 1.7; o.position.set(x, lerp(0.75, -0.3, u), 0.24); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.05 * Math.min(1, u * 8, (1 - u) * 5)) }}><icosahedronGeometry args={[1, 1]} /></Agnir>
      <Eintok n={5} geo={bf.neutrofill} efni={neu} f={(i, o, t) => { if (slembi(i, 47) > NE.current) return false; o.position.set(-0.8 + i * 0.4, 0.42 + 0.35 * slembi(i, 48), 0.2); o.rotation.set(t * 0.3 + i, i, 0); o.scale.setScalar(0.12) }} />
      <Merki position={[0, 1.4, 0.2]} texti={sima ? 'Stækkað' : 'Slímhúðin stækkuð'} flokkur="daufur" />{!sima && <><Merki position={[0, -1.85, 0.2]} texti={a.nd} flokkur={virk ? 'fremst' : ''} /><Merki position={[0.75, -1.44, 0.2]} hlid={0} texti="Taug" flokkur="daufur" /></>}
    </group>
  </group>
}
