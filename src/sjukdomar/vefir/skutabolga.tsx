import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Bordi } from './sameiginlegt/bordi'

/** bo: bólga í slímhúðinni. vo: hæð vökvans í holunni. bi: kraftur bifháranna. ve: veirur. ba: bakteríur. ne: daufkyrningar. */
const STIG = [
  { bo: 0, vo: 0, bi: 1, ve: 0, ba: 0, ne: 0, merki: 'Opið', nd: 'Bifhárin slá í takt' },
  { bo: 0.45, vo: 0.13, bi: 0.5, ve: 1, ba: 0, ne: 0, merki: 'Opið þrengist', nd: 'Bifhárin hægja á sér' },
  { bo: 0.9, vo: 0.42, bi: 0.22, ve: 0.3, ba: 0.06, ne: 0.1, merki: 'Opið er lokað', nd: 'Slímið situr fast' },
  { bo: 1, vo: 0.76, bi: 0.08, ve: 0, ba: 1, ne: 1, merki: 'Opið er lokað', nd: 'Bakteríur í slíminu' },
  { bo: 0.2, vo: 0.1, bi: 0.85, ve: 0, ba: 0.06, ne: 0.25, merki: 'Opið opnast', nd: 'Bifhárin ná sér' },
  { bo: 0.35, vo: 0.34, bi: 0.65, ve: 0, ba: 0.3, ne: 0.5, merki: 'Bólgan minnkar', nd: 'Slímið kemst af stað' },
]
type P2 = [number, number]
const kr = (p: P2[], lokad = false) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(q[0], q[1], 0)), lokad, 'centripetal')
/** Útlína kinnholunnar og nefholsins í einu lagi, tengd um opið. Rangsælis svo inn sé til vinstri við stefnuna. */
const UTL = kr([[-0.7, 0.98], [-0.6, 0.35], [-0.42, -0.45], [0, -1.2], [0.6, -1.48], [1.2, -1.25], [1.75, -0.35], [2.02, 0.55], [1.84, 1.25], [1.1, 1.62], [0.15, 1.64], [-0.58, 1.46], [-0.98, 1.37], [-1.36, 1.44], [-1.5, 1.95], [-1.72, 2.5], [-2.12, 2.62], [-2.4, 2.2], [-2.46, 0.5], [-2.46, -1.3], [-2.1, -1.62], [-1.5, -1.52], [-1.2, -1], [-1.14, 0.15], [-1.26, 0.84], [-0.98, 0.93]], true)
const NU = 340, HP = UTL.getSpacedPoints(NU), I = (u: number) => ((Math.round(u * NU) % NU) + NU) % NU
/** Hlutfall leiðarinnar sem er í kinnholunni sjálfri og í opinu. */
const iOpi = (p: THREE.Vector3) => p.x > -1.42 && p.x < -0.62 && p.y > 0.8 && p.y < 1.55, iHolu = (p: THREE.Vector3) => p.x > -0.72 && p.y < 1.75
/** Vinstri og hægri brún holunnar eftir hæð. */
const BREIDD = Array.from({ length: 61 }, (_, i) => { const y = lerp(-1.44, 1.6, i / 60); let l = 9, r = -9; for (let j = 0; j < NU; j++) { const a = HP[j], b = HP[j + 1]; if (!iHolu(a) || a.y > y === b.y > y) continue; const x = a.x + ((b.x - a.x) * (y - a.y)) / (b.y - a.y); l = Math.min(l, x); r = Math.max(r, x) } return [l, r] })
const vidd = (y: number): P2 => { const k = Math.min(59.99, Math.max(0, ((y + 1.44) / 3.04) * 60)), i = Math.floor(k), a = BREIDD[i], b = BREIDD[i + 1]; return [lerp(a[0], b[0], k - i), lerp(a[1], b[1], k - i)] }
/** Slímið fer eftir veggnum beggja vegna, upp að opinu og svo aftur og niður í nefholið. */
const LEIDIR = ([[[0.55, -1.34], [0.06, -1.07], [-0.3, -0.42], [-0.46, 0.35], [-0.6, 0.95], [-0.98, 1.14], [-1.4, 1.1], [-1.42, 0.5], [-1.34, -0.3], [-1.45, -1.2]], [[0.65, -1.34], [1.12, -1.12], [1.6, -0.3], [1.85, 0.55], [1.7, 1.13], [1.05, 1.46], [0.15, 1.48], [-0.56, 1.28], [-0.98, 1.16], [-1.4, 1.16], [-1.44, 0.5], [-1.36, -0.3], [-1.5, -1.2]]] as P2[][]).map((p) => { const c = kr(p), P = c.getSpacedPoints(160); let o = 0; P.forEach((q, i) => { if (!o && q.x < -0.66) o = i / 160 }); return { P, o } })
const SKELJAR = [{ c: kr([[-1.42, 1.86], [-1.8, 1.8], [-2.02, 1.35], [-1.98, 0.85], [-1.8, 0.62]]), w: 0.085, b: 0.1 }, { c: kr([[-1.18, -0.12], [-1.62, 0.06], [-1.98, -0.3], [-2, -0.85], [-1.72, -1.12], [-1.5, -0.98]]), w: 0.1, b: 0.14 }]
const NBF = 6, NH = 9, TAU = Math.PI * 2
export function Kinnhola({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), bf = useNet('blodfrumur'), BO = useMjukt(a.bo, 0.6), VO = useMjukt(a.vo, 0.45), BI = useMjukt(a.bi, 0.7), VE = useMjukt(a.ve, 0.8), BA = useMjukt(a.ba, 0.5), NE = useMjukt(a.ne, 0.6), T = useRef(0), fer = useRef(0), fasi = useRef(0)
  const slimh = useVef({ a: '#cc6a70', b: '#963a46', tid: 5, hryf: 0.015, gljai: 0.8, tvihlida: true }), bein = useVef({ a: '#cdbb98', b: '#9a8460', tid: 7, hryf: 0.03, gljai: 0.3, tvihlida: true }), andlit = useVef({ a: '#b4685a', b: '#74382e', tid: 2.6, hryf: 0.02, gljai: 0.35 }), fita = useVef({ a: '#c8a060', b: '#8e6a34', tid: 4, hryf: 0.03, gljai: 0.4 }), frumur = useVef({ a: '#cc7a7c', b: '#944850', tid: 4, hryf: 0.01, gljai: 0.5 }), neu = useVef({ a: '#c0aed4', b: '#806ca0', tid: 4, hryf: 0.02, gljai: 0.4 })
  const e = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.3, clearcoat: 0.8, envMapIntensity: 0.4, ...x }); return { vokvi: m('#a8b858', { transparent: true, opacity: 0.55, roughness: 0.12, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide }), slim: m('#b8c878', { transparent: true, opacity: 0.4, roughness: 0.1, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide }), har: m('#e0b0a4', { roughness: 0.5 }), tonn: m('#a89e88', { roughness: 0.2, clearcoat: 1 }), hvita: m('#9c9890', { roughness: 0.15, clearcoat: 1 }), lit: m('#3a6a78'), svart: m('#0a0a10'), kjarni: m('#5a2850') } }, [])
  const LIT = useMemo(() => ({ taer: new THREE.Color('#b4c074'), graftur: new THREE.Color('#94a02c'), fol: new THREE.Color('#ffffff'), rjod: new THREE.Color('#ff9a90') }), [])
  const G = useMemo(() => {
    const ut = new THREE.Shape(); ut.moveTo(-2.62, -2); ut.bezierCurveTo(-1.2, -2.25, 1.2, -2.35, 1.7, -1.75); ut.bezierCurveTo(2.5, -0.9, 2.75, 0.6, 2.5, 1.7); ut.bezierCurveTo(2.35, 2.2, 1.75, 1.92, 0.6, 1.9); ut.bezierCurveTo(-0.5, 1.9, -1, 2, -1.25, 2.85); ut.bezierCurveTo(-1.7, 3.1, -2.3, 3.1, -2.62, 2.85); ut.closePath()
    const gat = new THREE.Path(); HP.slice(0, NU).forEach((p, i) => (i ? gat.lineTo(p.x, p.y) : gat.moveTo(p.x, p.y))); gat.closePath(); ut.holes.push(gat)
    const rot = (x: number, h: number, z: number) => new THREE.LatheGeometry([[0.001, 0.95], [0.045, 0.9], [0.09, 0.6], [0.13, 0.25], [0.17, 0]].map(([a, b]) => new THREE.Vector2(a, b * h)).reverse(), 20).rotateZ(-x * 0.55).translate(x, 0, z)
    const tonn = mergeGeometries([new RoundedBoxGeometry(0.52, 0.46, 0.5, 6, 0.16).toNonIndexed().translate(0, -0.2, 0), rot(-0.13, 0.95, 0.06).toNonIndexed(), rot(0.13, 1, 0.04).toNonIndexed(), rot(0, 1.05, -0.12).toNonIndexed()])!, bak = new THREE.ShapeGeometry(new THREE.Shape(HP.slice(0, NU).map((p) => new THREE.Vector2(p.x, p.y))), 1)
    return { andlit: new THREE.ExtrudeGeometry(ut, { depth: 0.9, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.05, bevelSegments: 4, curveSegments: 40 }).translate(0, 0, -1), tonn, bak, fruma: new RoundedBoxGeometry(0.3, 0.78, 0.4, 5, 0.1), har: new THREE.CapsuleGeometry(0.0085, 0.21, 4, 8).translate(0, 0.115, 0), stafur: new THREE.CapsuleGeometry(0.036, 0.05, 6, 12) }
  }, [])
  /** Þykkt slímhúðarinnar. Hún bólgnar mest inni í holunni en minna í þröngu opinu þar sem hún nær fljótt saman. */
  const thykkt = (p: THREE.Vector3) => { const b = BO.current; if (iOpi(p)) return 0.06 + 0.165 * mjuk(0, 0.85, b); return iHolu(p) ? 0.07 + 0.3 * b * (0.85 + 0.15 * Math.sin(p.x * 5 + p.y * 4)) : 0.06 + 0.11 * b }
  const inn = (d0: (p: THREE.Vector3) => number, d1: (p: THREE.Vector3) => number) => (u: number): [number, number, number, number] => { const i = I(u), p = HP[i], n = HP[(i + 1) % NU], q = HP[(i + NU - 1) % NU], dx = n.x - q.x, dy = n.y - q.y, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, a0 = d0(p), a1 = d1(p); return [p.x + nx * a0, p.y + ny * a0, p.x + nx * a1, p.y + ny * a1] }
  const skel = (k: number, vb: number) => (u: number): [number, number, number, number] => { const { c, w, b } = SKELJAR[k], p = c.getPoint(u), t = c.getTangent(u), h = vb || (w + b * BO.current) * Math.sqrt(Math.min(1, (1 - u) / 0.16 + 0.001)) * (0.75 + 0.45 * u); return [p.x + t.y * h, p.y - t.x * h, p.x - t.y * h, p.y + t.x * h] }
  const HAED = () => lerp(-1.4, 1.42, VO.current), OPID = () => 1 - mjuk(0.5, 0.85, BO.current), l = () => BO.current * 9
  useFrame((_, dt) => { const d = Math.min(dt, 0.05); T.current += d; fer.current += d * 0.055 * BI.current * (0.25 + 0.75 * OPID()); fasi.current += d * lerp(1.2, 9, BI.current); e.vokvi.color.copy(LIT.taer).lerp(LIT.graftur, Math.max(BA.current, NE.current * 0.7)); e.vokvi.opacity = 0.5 + 0.22 * BA.current })
  /** Staður í vökvanum fyrir ögn i. */
  const iVokva = (i: number, k: number, t: number, o: THREE.Object3D) => { const h = HAED(), y = lerp(-1.25, h - 0.1, slembi(i, k)), [x0, x1] = vidd(y), d = 0.12 + 0.3 * BO.current; if (h < -1.2 || x1 - x0 < 2 * d + 0.1) return false; o.position.set(lerp(x0 + d, x1 - d, slembi(i, k + 1)) + 0.04 * Math.sin(t * 0.7 + i), y + 0.04 * Math.cos(t * 0.6 + i * 2), -0.04 - 0.4 * slembi(i, k + 2)); return true }
  const virk = stig || s, slag = (i: number) => { const f = fasi.current - i * 0.32, w = Math.sin(f); return (w > 0 ? 0.75 * w : 0.45 * w) * lerp(0.15, 1, BI.current) }
  const slimY = (x: number) => 0.33 + 0.13 * BO.current + 0.02 * Math.sin(x * 7 - fasi.current * 0.6) * BI.current
  return <group position={sima ? [-0.62, 0.72, 0] : [0.25, 0.1, 0]} scale={sima ? 0.52 : 1}>
    <group rotation={[0.02, sima ? 0.05 : 0.12, 0]}>
      <mesh geometry={G.andlit} material={andlit} raycast={() => null} /><mesh geometry={G.bak} position={[0, 0, -0.98]} raycast={() => null}><meshPhysicalMaterial color="#3a141a" roughness={0.8} /></mesh>
      <Bordi n={NU} dypt={0.9} bunga={0.03} f={inn((p) => (iOpi(p) ? -0.05 : -0.1), () => 0)} efni={bein} lykill={() => 1} />
      <Bordi n={NU} m={10} dypt={0.9} bunga={0.05} f={inn(() => 0, thykkt)} efni={slimh} lykill={l} />
      {SKELJAR.map((q, k) => <group key={k}><Bordi n={60} m={12} f={skel(k, 0)} dypt={0.85} bunga={0.09} efni={slimh} lykill={l} /><group position={[0, 0, 0.07]}><Bordi n={50} f={skel(k, 0.032)} dypt={0.1} bunga={0.02} efni={bein} lykill={() => 1} /></group></group>)}
      {/* Augntóttin er fyrir ofan og rætur jaxlanna fyrir neðan */}
      <group position={[0.75, 2.72, -0.45]}><mesh material={fita} position={[0.05, -0.12, -0.35]} scale={[1.35, 0.85, 0.4]} raycast={() => null}><sphereGeometry args={[1, 44, 30]} /></mesh><mesh material={e.hvita} raycast={() => null}><sphereGeometry args={[0.72, 48, 36]} /></mesh>{([[0.725, 0.5, e.lit], [0.735, 0.22, e.svart]] as [number, number, THREE.Material][]).map(([q, w, m], i) => <mesh key={i} rotation={[Math.PI / 2 - 0.08, 0, 0]} material={m} raycast={() => null}><sphereGeometry args={[q, 40, 20, 0, TAU, 0, w]} /></mesh>)}</group>
      <Eintok n={3} geo={G.tonn} efni={e.tonn} kyrr f={(i, o) => { o.position.set(-0.05 + i * 0.6, [-2.36, -2.38, -2.22][i], 0.02); o.rotation.z = [-0.02, 0.06, 0.16][i]; o.scale.set(1, 0.92, 0.9) }} />
      {/* Slímið sem fyllir holuna */}
      <Bordi n={60} m={10} dypt={0.8} bunga={0.02} f={(u) => { const h = HAED(), y = lerp(h, -1.44, u), [x0, x1] = vidd(y), d = 0.06 + 0.26 * BO.current, y1 = y + (u < 0.02 ? 0.015 * Math.sin(T.current) : 0); return x1 - x0 < 2 * d ? [(x0 + x1) / 2, y1, (x0 + x1) / 2, y1] : [x0 + d, y1, x1 - d, y1] }} efni={e.vokvi} lykill={() => VO.current * 7 + BO.current * 3 + Math.sin(T.current) * 0.01} rod={4} />
      {/* Slímdropar og ryk á færibandinu upp að opinu */}
      <Agnir n={130} litur="#c0d068" ljos={0.2} f={(i, _t, o) => {
        const L = LEIDIR[i % 2], w = slembi(i, 1) + fer.current * (0.85 + 0.3 * slembi(i, 2)), u = w - Math.floor(w), op = OPID(), stopp = L.o - 0.03, v = op < 0.15 && u > stopp && u < 0.99 ? stopp - 0.12 * slembi(i, 3) : u, P = L.P[Math.floor(v * 159)]; if (P.y < HAED() + 0.08 && P.x > -0.7) return false
        if (op < 0.15 && slembi(i, 4) > 0.55) return false; const k = 0.12 * BO.current, dx = P.x > -0.65 ? (0.65 - P.x) * k * 0.55 : 0, dy = P.x > -0.65 ? (0.1 - P.y) * k * 0.7 : 0
        o.position.set(P.x + dx + 0.03 * Math.sin(i), P.y + dy + 0.03 * Math.cos(i * 2), 0.02 - 0.5 * slembi(i, 5)); const r = (0.035 + 0.03 * slembi(i, 6)) * Math.min(1, u * 25, (1 - u) * 25); o.scale.set(r * 1.4, r, r)
      }}><sphereGeometry args={[1, 14, 10]} /></Agnir>
      <Agnir n={40} litur="#ff8a2a" ljos={0.45} f={(i, t, o) => { if (slembi(i, 7) > VE.current) return false; const p = HP[Math.floor(slembi(i, 8) * NU)], q = iHolu(p) && !iOpi(p) ? 0.34 : 0.24, cx = iHolu(p) ? 0.65 : -1.8, cy = iHolu(p) ? 0.1 : 0.4, L = Math.hypot(cx - p.x, cy - p.y) || 1; o.position.set(p.x + ((cx - p.x) / L) * q + 0.05 * Math.sin(t * 1.3 + i), p.y + ((cy - p.y) / L) * q + 0.05 * Math.cos(t * 1.1 + i), 0.03 - 0.3 * slembi(i, 9)); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.05) }}><icosahedronGeometry args={[1, 1]} /></Agnir>
      <Agnir n={110} litur="#7a4ac0" ljos={0.25} f={(i, t, o) => { if (slembi(i, 10) > BA.current || !iVokva(i, 11, t, o)) return false; o.rotation.set(i, i * 2, t * 0.3 + i); const p = i % 2 ? 0.06 : 0; o.position.x += p; o.position.z = 0.05; o.scale.setScalar(0.047) }}><sphereGeometry args={[1, 14, 10]} /></Agnir>
      <Eintok n={16} geo={bf.neutrofill} efni={neu} f={(i, o, t) => { if (slembi(i, 14) > NE.current || !iVokva(i, 15, t * 0.6, o)) return false; o.position.z = 0.06; o.rotation.set(t * 0.2 + i, i, 0); o.scale.setScalar(0.17) }} />
      <Merki position={[-0.98, 1.14, 0.15]} hlid={sima ? 0 : -150} texti={a.merki} flokkur={`${sima ? '' : 'lina '}${virk ? 'fremst' : ''}`} />
      <Merki position={[0.7, sima ? -0.45 : a.vo > 0.3 ? 1.15 : 0.2, 0.2]} texti={a.ba === 1 ? 'Gröftur' : a.vo > 0.3 ? 'Slím' : 'Kinnhola'} flokkur={a.vo > 0.3 ? '' : 'daufur'} />
      {!sima && <><Merki position={[-1.95, 0.15, 0.15]} hlid={-110} texti="Nefhol" flokkur="lina daufur" /><Merki position={[0.25, -2, 0.2]} hlid={-190} texti="Rætur jaxla" flokkur="lina daufur" /><Merki position={[0.75, 3.3, 0]} texti="Auga" flokkur="daufur" /></>}
    </group>
    {/* Slímhúðin stækkuð: bifhárin slá í bylgjum og flytja slímið til vinstri, í átt að opinu */}
    <group position={sima ? [3.65, 0.35, 0] : [4, -0.1, 0]} scale={sima ? 1 : 0.98}>
      <Eintok n={NBF} geo={G.fruma} efni={frumur} f={(i, o) => { o.position.set(-0.78 + i * 0.312, -0.4 - 0.02 * (i % 2), 0); o.scale.set(1, 1 + 0.18 * BO.current, 1) }} />
      <Eintok n={NBF} geo={useMemo(() => new THREE.SphereGeometry(1, 20, 14), [])} efni={e.kjarni} f={(i, o) => { o.position.set(-0.78 + i * 0.312, -0.52, 0.17); o.scale.set(0.075, 0.11, 0.05) }} />
      <Eintok n={NBF * NH * 2} geo={G.har} efni={e.har} f={(i, o) => { const r = i % 2, j = Math.floor(i / 2), x = -0.91 + (j * 1.84) / (NBF * NH - 1); if (slembi(j, 20) < 0.45 * BO.current) return false; o.position.set(x, -0.02 + 0.07 * BO.current, 0.1 - 0.16 * r); o.rotation.z = slag(j + r * 2); o.scale.y = 1 - 0.15 * Math.abs(o.rotation.z) }} />
      <Bordi n={44} dypt={0.35} bunga={0.03} f={(u) => { const x = lerp(-0.95, 0.95, u), y = slimY(x); return [x, y - 0.13, x, y + 0.05 + 0.62 * Math.min(1, VO.current * 1.3)] }} efni={e.slim} lykill={() => T.current} rod={4} />
      <Agnir n={34} litur="#c8a868" ljos={0.15} f={(i, _t, o) => { const w = slembi(i, 21) - fer.current * 5.5 * (0.9 + 0.2 * slembi(i, 22)), u = w - Math.floor(w), x = lerp(-0.92, 0.92, u); o.position.set(x, slimY(x) + 0.55 * Math.min(1, VO.current * 1.3) * slembi(i, 23), 0.06 - 0.2 * slembi(i, 24)); o.rotation.set(i, i * 2, 0); o.scale.setScalar(0.032 * Math.min(1, u * 14, (1 - u) * 14)) }}><dodecahedronGeometry args={[1, 0]} /></Agnir>
      <Eintok n={26} geo={G.stafur} efni={useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#7a4ac0', emissive: '#3a1c70', emissiveIntensity: 0.3, roughness: 0.35, clearcoat: 0.7 }), [])} f={(i, o, t) => { if (slembi(i, 25) > BA.current) return false; o.position.set(lerp(-0.86, 0.86, slembi(i, 26)) + 0.03 * Math.sin(t + i), 0.42 + 0.62 * slembi(i, 27) * Math.min(1, VO.current * 1.3) + 0.02 * Math.cos(t * 1.2 + i), 0.1); o.rotation.z = i * 1.3 + 0.3 * Math.sin(t * 0.8 + i) }} />
      <Agnir n={12} litur="#ff8a2a" ljos={0.45} f={(i, t, o) => { if (slembi(i, 28) > VE.current) return false; o.position.set(-0.85 + i * 0.155, 0.02 + 0.3 * slembi(i, 29) + 0.03 * Math.sin(t * 1.5 + i), 0.2); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.05) }}><icosahedronGeometry args={[1, 1]} /></Agnir>
      <Merki position={[0, 1.45, 0.2]} texti={sima ? 'Stækkað' : 'Slímhúðin stækkuð'} flokkur="daufur" />{!sima && <Merki position={[0, -1.15, 0.2]} texti={a.nd} flokkur={virk ? 'fremst' : ''} />}
    </group>
  </group>
}
