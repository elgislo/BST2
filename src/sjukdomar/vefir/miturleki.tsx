import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Bordi } from './sameiginlegt/bordi'

/** pr: hve mikið blöðin bunga. fl: laust blað eftir að strengur slitnaði. le: hluti blóðs sem lekur. th: þykkt blaða. ga: vídd gáttar. sl: vídd slegils. kl: smellur. mu: óhljóð. ti: gáttatif. vi: viðgerð. ke: klemma. */
const STIG = [
  { pr: 0, fl: 0, le: 0, th: 0.06, ga: 1, sl: 1, kl: 0, mu: 0, ti: 0, vi: 0, ke: 0, merki: 'Lokan lokast þétt' },
  { pr: 0.6, fl: 0, le: 0, th: 0.14, ga: 1, sl: 1, kl: 1, mu: 0, ti: 0, vi: 0, ke: 0, merki: 'Blöðin bunga upp' },
  { pr: 1, fl: 0, le: 0.24, th: 0.16, ga: 1.08, sl: 1.04, kl: 1, mu: 0.55, ti: 0, vi: 0, ke: 0, merki: 'Blóð lekur til baka' },
  { pr: 1, fl: 1, le: 0.5, th: 0.16, ga: 1.14, sl: 1.06, kl: 0, mu: 1, ti: 0, vi: 0, ke: 0, merki: 'Laust lokublað' },
  { pr: 1, fl: 1, le: 0.56, th: 0.16, ga: 1.42, sl: 1.2, kl: 0, mu: 1, ti: 1, vi: 0, ke: 0, merki: 'Laust lokublað' },
  { pr: 0, fl: 0, le: 0, th: 0.1, ga: 1.2, sl: 1.1, kl: 0, mu: 0, ti: 0, vi: 1, ke: 0, merki: 'Blöðin mætast' },
  { pr: 0.35, fl: 0, le: 0.08, th: 0.14, ga: 1.24, sl: 1.12, kl: 0, mu: 0.2, ti: 0, vi: 0, ke: 1, merki: 'Klemma heldur í blöðin' },
]
type P2 = [number, number]
const HR = 1.3, YH = 0.4, NC = 12, NS = 9, TAU = Math.PI * 2, N = 300
/** Lögun blaðanna fjögurra stýripunkta: opið, lokað, bungar upp, laust og í klemmu. */
const FREMRA: Record<string, P2[]> = { opid: [[-0.4, YH], [-0.44, 0], [-0.34, -0.5], [-0.2, -0.98]], lokad: [[-0.4, YH], [-0.1, 0.14], [0.36, 0.06], [0.7, -0.16]], bunga: [[-0.4, YH], [-0.42, 0.98], [0.3, 1.12], [0.66, 0.36]], laust: [[-0.4, YH], [-0.42, 0.9], [0.22, 0.98], [0.56, 0.3]], klemma: [[-0.4, YH], [-0.36, -0.1], [0.2, -0.3], [0.62, -0.42]] }
const AFTARA: Record<string, P2[]> = { opid: [[1.5, YH], [1.56, 0.1], [1.52, -0.2], [1.4, -0.52]], lokad: [[1.5, YH], [1.28, 0.16], [1.0, 0.08], [0.76, -0.16]], bunga: [[1.5, YH], [1.66, 1.1], [0.98, 1.22], [0.74, 0.36]], laust: [[1.5, YH], [1.7, 1.05], [1.45, 1.5], [0.98, 1.62]], klemma: [[1.5, YH], [1.46, -0.05], [1.0, -0.25], [0.7, -0.42]] }
const slag = (f: number) => mjuk(0.03, 0.12, f) - mjuk(0.42, 0.52, f)
/** Slegillinn dregst saman hægar en lokan lokast. */
const kreist = (f: number) => mjuk(0.05, 0.36, f) - mjuk(0.5, 0.9, f)
const STR = Array.from({ length: NC }, (_, i) => { const a = i % 2, k = Math.floor(i / 2) / (NC / 2 - 1); return { a, v: lerp(0.52, 0.97, k), t: k, laus: a === 1 && k > 0.55 } })
/** Vinstri helmingur hjartans skorinn langsum: gátt uppi til hægri, slegill niðri og ósæð upp til vinstri. */
export function Miturleki({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), bf = useNet('blodfrumur'), PR = useMjukt(a.pr, 0.8), FL = useMjukt(a.fl, 1.2), LE = useMjukt(a.le, 0.8), TH = useMjukt(a.th, 0.7), GA = useMjukt(a.ga, 0.5), SL = useMjukt(a.sl, 0.5), KL = useMjukt(a.kl, 1), MU = useMjukt(a.mu, 0.8), TI = useMjukt(a.ti, 0.8), VI = useMjukt(a.vi, 0.9), KE = useMjukt(a.ke, 0.9), T = useRef(0), hringur = useRef<THREE.Group>(null), klemma = useRef<THREE.Group>(null), sulur = [useRef<THREE.Mesh>(null), useRef<THREE.Mesh>(null)]
  const vodvi = useVef({ a: '#b8483f', b: '#702226', tid: 3.4, hryf: 0.02, gljai: 0.45, tvihlida: true }), gatt = useVef({ a: '#cf7a72', b: '#8e4048', tid: 3.4, hryf: 0.015, gljai: 0.5, tvihlida: true }), aed = useVef({ a: '#d88a78', b: '#a04a44', tid: 3, hryf: 0.012, gljai: 0.5, tvihlida: true }), blad = useVef({ a: '#dca488', b: '#b06a54', tid: 5, hryf: 0.01, gljai: 0.6, tvihlida: true }), tota = useVef({ a: '#a83c36', b: '#641c20', tid: 4, hryf: 0.03, gljai: 0.45 })
  const e = useMemo(() => ({ rk: new THREE.MeshPhysicalMaterial({ color: '#d02a32', emissive: '#6a0e16', emissiveIntensity: 0.4, roughness: 0.4, clearcoat: 0.5 }), leki: new THREE.MeshPhysicalMaterial({ color: '#f08a2a', emissive: '#a04a08', emissiveIntensity: 0.55, roughness: 0.4, clearcoat: 0.5 }), strengur: new THREE.MeshPhysicalMaterial({ color: '#d8b49a', roughness: 0.45, clearcoat: 0.4 }), nyr: new THREE.MeshPhysicalMaterial({ color: '#7ac0e0', roughness: 0.4, clearcoat: 0.6 }), malmur: new THREE.MeshPhysicalMaterial({ color: '#b8c4d4', metalness: 0.8, roughness: 0.28 }), bak: new THREE.MeshPhysicalMaterial({ color: '#3a1016', roughness: 0.9 }), saumur: new THREE.MeshPhysicalMaterial({ color: '#c4ccd6', roughness: 0.7 }) }), [])
  const G = useMemo(() => ({ strik: new THREE.CylinderGeometry(1, 1, 1, 8), tota: new THREE.SphereGeometry(1, 40, 30) }), [])
  const lt = useMemo(() => ({ a: new THREE.Vector3(), b: new THREE.Vector3(), d: new THREE.Vector3(), upp: new THREE.Vector3(0, 1, 0) }), [])
  const fas = (t: number) => (((t / HR) % 1) + 1) % 1, F = () => fas(T.current)
  const bez = (P: P2[], v: number, i: 0 | 1) => { const w = 1 - v; return w * w * w * P[0][i] + 3 * w * w * v * P[1][i] + 3 * w * v * v * P[2][i] + v * v * v * P[3][i] }
  /** Punktur á lokublaði c (0 fremra, 1 aftara), v frá festu að brún. */
  const bladP = (c: number, v: number, f = F()): P2 => {
    const B = c ? AFTARA : FREMRA, k = slag(f), fl = FL.current, flokt = c ? 0.1 * fl * k * Math.sin(T.current * 46) * v * v : 0
    const p = (i: 0 | 1) => { const lok = lerp(lerp(bez(B.lokad, v, i), bez(B.bunga, v, i), PR.current), bez(B.laust, v, i), fl), hl = (lok - bez(B.lokad, v, i)) * (KE.current > 0.02 ? 1 - KE.current * 0.6 : 1) + bez(B.lokad, v, i); return lerp(lerp(bez(B.opid, v, i), bez(B.klemma, v, i), KE.current), lerp(hl, bez(B.klemma, v, i), KE.current * mjuk(0.3, 1, v) * 0.8), k) }
    return [p(0) + flokt, p(1) + flokt * 0.5]
  }
  const bladF = (c: number) => (u: number): [number, number, number, number] => {
    const v = c ? 1 - u : u, d = 0.02, f = F(), [x, y] = bladP(c, v, f), [x0, y0] = bladP(c, Math.max(0, v - d), f), [x1, y1] = bladP(c, Math.min(1, v + d), f), sn = c ? -1 : 1, tx = (x1 - x0) * sn, ty = (y1 - y0) * sn, L = Math.hypot(tx, ty) || 1, t = TH.current * (0.35 + 0.65 * Math.sin(Math.PI * Math.min(0.94, 0.12 + v * 0.85)) + 0.22 * v) * 0.62
    return [x + (ty / L) * t, y - (tx / L) * t, x - (ty / L) * t, y + (tx / L) * t]
  }
  /** Innra borð slegilsins. w fer frá míturhring til hægri niður um broddinn og upp að ósæð. */
  const slegP = (u: number, ut = 0): P2 => { const w = u * Math.PI, sn = Math.sin(w), k = kreist(F()), m = sn ** 0.7, vidd = lerp(1, SL.current, m) * (1 - 0.3 * k * m), x = -0.02 + Math.cos(w) * 1.52 * vidd * (1 + 0.14 * sn), y = YH - 2.85 * sn * lerp(1, SL.current, 0.4) * (1 - 0.1 * k), t = ut * lerp(0.14, 0.46, m) * (1 + 0.4 * k); return [x + Math.cos(w) * t, y - sn * t] }
  /** Gáttin er skel með opi efst til hægri þar sem lungnabláæð kemur inn. */
  const gattP = (w: number, ut: number): P2 => { const c = Math.cos(w), sn = Math.sin(w), g = (GA.current - 1) * mjuk(-0.6, 0.35, sn) + 0.02 * TI.current * Math.sin(w * 9 + T.current * 29) * mjuk(-0.6, 0, sn), r = 1.19, k = 1 - 0.05 * (mjuk(0.86, 0.95, F()) - mjuk(0.97, 1, F())) * (1 - TI.current); return [0.55 + c * r * k * (1 + g * (c > 0 ? 1 : 0.12)) + c * ut, YH + 0.72 + sn * 1.2 * k * (1 + g) + sn * ut] }
  const GW = [Math.PI + 0.64, 0.95, 0.5, -0.64], VG = 0.15
  const vein = (u: number, efri: boolean): [number, number, number, number] => { const [x0, y0] = gattP(efri ? GW[1] : GW[2], 0), w = 0.72, l = u * 1.15, nx = -Math.sin(w), ny = Math.cos(w), x = x0 + Math.cos(w) * l, y = y0 + Math.sin(w) * l; return efri ? [x, y, x + nx * VG, y + ny * VG] : [x - nx * VG, y - ny * VG, x, y] }
  const osVeggur = (u: number, vinstri: boolean): [number, number, number, number] => { const v = vinstri ? u : 1 - u, y = lerp(YH, 3.35, v), x = (vinstri ? -1.54 : -0.5) - 0.62 * v ** 1.3 - (vinstri ? 1 : -1) * 0.13 * Math.exp(-(((v - 0.14) / 0.1) ** 2)); return vinstri ? [x, y, x - 0.16, y] : [x, y, x + 0.16, y] }
  /** Totur þar sem strengirnir festast. */
  const totP = (c: number): P2 => { const k = kreist(F()); return c ? [lerp(0.98, 0.78, k) * SL.current, lerp(-1.62, -1.42, k)] : [lerp(-0.72, -0.5, k) * SL.current, lerp(-1.75, -1.5, k)] }
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05)
    sulur.forEach((r, c) => { if (!r.current) return; const [x, y] = totP(c), k = kreist(F()); r.current.position.set(x + (c ? 0.16 : -0.14), y - 0.3, -0.12); r.current.rotation.z = c ? 0.32 : -0.3; r.current.scale.set(0.24 * (1 + 0.15 * k), 0.6 * (1 - 0.08 * k), 0.26) })
    if (hringur.current) { hringur.current.visible = VI.current > 0.03; hringur.current.scale.setScalar(Math.max(0.01, VI.current)) }
    if (klemma.current) { const [x, y] = bladP(0, 0.97), [x1, y1] = bladP(1, 0.97); klemma.current.visible = KE.current > 0.03; klemma.current.position.set((x + x1) / 2, (y + y1) / 2 + lerp(-1.6, -0.06, KE.current), 0.12); klemma.current.scale.setScalar(Math.max(0.01, KE.current)) }
  })
  const l = () => T.current
  /** Staður í slegli á milli slaga. */
  const p0 = (i: number, o: THREE.Vector3) => { const v = 0.16 + 0.68 * slembi(i, 2), [x1, y] = slegP(v * 0.5), x2 = slegP(1 - v * 0.5)[0], q = 0.14 + 0.72 * slembi(i, 3); return o.set(lerp(x2, x1, q), y + 0.25 * (slembi(i, 4) - 0.5), -0.05 - 0.55 * slembi(i, 5)) }
  const pg = (i: number, o: THREE.Vector3) => { const w = slembi(i, 6) * TAU, r = Math.sqrt(slembi(i, 7)) * 0.74; return o.set(0.62 + Math.cos(w) * r * lerp(1, GA.current * 1.1, 0.8), 1.3 + (GA.current - 1) * 0.5 + Math.sin(w) * r * GA.current, -0.05 - 0.5 * slembi(i, 8)) }
  const leid = (o: THREE.Object3D, P: THREE.Vector3, W: P2, Q: THREE.Vector3, k: number, dr: number, i: number) => { const wx = W[0] + (slembi(i, 9) - 0.5) * dr, wy = W[1]; if (k < 0.5) { const q = k * 2; o.position.set(lerp(P.x, wx, q ** 0.8), lerp(P.y, wy, q), lerp(P.z, -0.15, q)) } else { const q = k * 2 - 1; o.position.set(lerp(wx, Q.x, q ** 1.2), lerp(wy, Q.y, q), lerp(-0.15, Q.z, q)) } }
  const X = (i: number) => -3.3 + (i * 7) / N, timi = (x: number) => T.current - (3.7 - x) / 2.5
  /** Hjartahljóðin: lokurnar smella í upphafi og lok slagsins og óhljóðið fyllir bilið á milli. */
  const hljod = (f: number, x: number) => { const p = (m: number, b: number) => Math.exp(-(((f - m) / b) ** 2)), sv = 0.5 + 0.5 * Math.abs(Math.sin(x * 47) * Math.sin(x * 31 + 1)); return (0.62 * p(0.07, 0.018) + 0.5 * p(0.5, 0.016) + 0.42 * KL.current * p(0.25, 0.01) + 0.34 * MU.current * (mjuk(0.08, 0.12, f) - mjuk(0.46, 0.5, f))) * sv + 0.012 }
  const sjukt = stig > 0 || s > 0
  return <group position={sima ? [-0.05, 1.05, 0] : [0.9, 0.62, 0]} scale={sima ? 0.52 : 0.94}>
    <group rotation={[0.03, sima ? -0.05 : -0.12, 0]}>
      {/* Bakhlið holanna */}
      <group position={[0, 0, -0.95]}><Bordi n={40} dypt={0.1} bunga={0} f={(u) => { const v = u * 0.5, [x1, y] = slegP(v), [x2] = slegP(1 - v); return [x2, y, x1, y] }} efni={e.bak} lykill={l} /><Bordi n={60} dypt={0.1} bunga={0} f={(u) => { const w = lerp(Math.PI / 2, -0.64, u), [x1, y] = gattP(w, 0), [x2] = gattP(Math.PI - w, 0); return [x2, y, x1, y] }} efni={e.bak} lykill={l} /><Bordi n={12} dypt={0.1} bunga={0} f={(u) => { const L = osVeggur(1 - u, true), R = osVeggur(u, false); return [L[0], L[1], R[0], R[1]] }} efni={e.bak} lykill={() => 1} /></group>
      <Bordi n={110} dypt={1} f={(u) => [...slegP(u), ...slegP(u, 1)]} efni={vodvi} lykill={l} />
      {([[GW[0], GW[1]], [GW[2], GW[3]]] as P2[]).map(([w0, w1], i) => <Bordi key={i} n={i ? 40 : 70} dypt={1} f={(u) => { const w = lerp(i ? w0 : w0, i ? w1 : w1, u); return [...gattP(w, 0), ...gattP(w, 0.17)] }} efni={gatt} lykill={l} />)}
      <Bordi n={16} dypt={0.8} f={(u) => vein(u, true)} efni={aed} lykill={l} /><Bordi n={16} dypt={0.8} f={(u) => vein(1 - u, false)} efni={aed} lykill={l} />
      <Bordi n={40} dypt={1} f={(u) => osVeggur(u, true)} efni={aed} lykill={() => 1} /><Bordi n={40} dypt={1} f={(u) => osVeggur(u, false)} efni={aed} lykill={() => 1} />
      {/* Ósæðarlokan */}
      {[0, 1].map((c) => <Bordi key={c} n={14} dypt={0.7} f={(u) => { const v = c ? 1 - u : u, op = slag(F()), x0 = c ? -0.52 : -1.52, m = -1.02, x = lerp(x0, lerp(m, x0 + (c ? -0.12 : 0.12), op), v), y = YH + 0.12 + lerp(-0.16 * Math.sin(Math.PI * v) + 0.1 * v, 0.62 * v, op), nx = lerp(0, c ? 0.03 : 0.03, op); return [x - nx, y - 0.03, x + nx, y + 0.03] }} efni={blad} lykill={l} />)}
      {[0, 1].map((c) => <Bordi key={c} n={44} m={6} dypt={0.75} bunga={0.03} f={bladF(c)} efni={blad} lykill={l} />)}
      {sulur.map((r, i) => <mesh key={i} ref={r} geometry={G.tota} material={tota} raycast={() => null} />)}
      {/* Sinastrengir. Hver strengur er brotinn upp í búta svo hann geti slaknað. */}
      {[false, true].map((ny) => <Eintok key={String(ny)} n={NC * NS} geo={G.strik} efni={ny ? e.nyr : e.strengur} f={(i, o) => {
        const c = STR[Math.floor(i / NS)], j = i % NS, slit = c.laus ? FL.current : 0, r = (ny ? 0.02 : lerp(0.024, 0.015, PR.current)); if (ny ? !c.laus || VI.current < 0.05 : false) return false
        const [tx, ty] = totP(c.a), [bx, by] = bladP(c.a, c.v), z = -0.1 - 0.4 * slembi(i - j, 11), k = slag(F()), slak = (1 - k) * 0.16 + 0.05 * PR.current
        const P = (q: number, v: THREE.Vector3) => { const x = lerp(tx + 0.12 * (c.t - 0.5), bx, q), y = lerp(ty, by - 0.03, q); v.set(x + slak * Math.sin(Math.PI * q) * (c.a ? 1 : -1) * (0.4 + c.t), y, lerp(-0.05, z + 0.3, q)); if (slit > 0.01 && !ny) { const n = Math.min(q, 0.62), hr = ty + 0.75 * n + 0.1 * Math.sin(T.current * 7 + q * 5) * n; v.lerp(lt.d.set(tx + 0.25 * n * Math.sin(q * 6 + T.current * 5), hr, 0.1), slit) } return v }
        P(j / NS, lt.a); P((j + 1) / NS, lt.b); lt.d.copy(lt.b).sub(lt.a); const L = lt.d.length(); if (L < 0.001) return false
        o.position.copy(lt.a).add(lt.b).multiplyScalar(0.5); o.quaternion.setFromUnitVectors(lt.upp, lt.d.divideScalar(L)); o.scale.set(r, L * 1.06, r)
      }} />)}
      <group ref={hringur}>{[-0.44, 1.54].map((x) => <mesh key={x} position={[x, YH + 0.04, 0.02]} material={e.saumur} raycast={() => null}><sphereGeometry args={[0.13, 28, 20]} /></mesh>)}<mesh position={[0.55, YH + 0.04, -0.55]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.56, 1]} material={e.saumur} raycast={() => null}><torusGeometry args={[0.99, 0.09, 16, 60, Math.PI]} /></mesh></group>
      <group ref={klemma}>{[-1, 1].map((m) => <mesh key={m} position={[m * 0.1, 0, 0]} rotation={[0, 0, m * -0.16]} material={e.malmur} raycast={() => null}><capsuleGeometry args={[0.05, 0.42, 8, 16]} /></mesh>)}<mesh position={[0, -0.26, 0]} material={e.malmur} raycast={() => null}><sphereGeometry args={[0.1, 24, 18]} /></mesh></group>
      {/* Blóð sem fer rétta leið: úr lungum í gátt, niður í slegil og út í ósæð */}
      <Eintok n={220} geo={bf.raudkorn_ein} efni={e.rk} f={(i, o, t) => {
        const f = F(), kyrr = slembi(i, 1) < 0.42 + 0.35 * LE.current, dl = 0.16 * slembi(i, 12); p0(i, lt.a); let st = 1; o.rotation.set(t * 1.6 + i, i, t)
        if (kyrr) o.position.copy(lt.a)
        else if (f < 0.46) { const k = mjuk(0.05 + dl, 0.29 + dl, f); leid(o, lt.a, [-1.04, YH + 0.1], lt.b.set(-1.68 + (slembi(i, 13) - 0.5) * 0.7, 3.25, -0.1 - 0.5 * slembi(i, 14)), k, 0.6, i); st = 1 - mjuk(0.88, 1, k); if (k === 0) o.position.copy(lt.a) }
        else if (f < 0.6) { const k = mjuk(0.46, 0.5 + dl * 0.6, f), w = slembi(i, 15) * 1.1, h = (slembi(i, 13) - 0.5) * 0.4; pg(i, lt.b); o.position.set(lerp(1.75 + w * 0.75 - h * 0.66, lt.b.x, k), lerp(2.1 + w * 0.66 + h * 0.75, lt.b.y, k), lerp(-0.1 - 0.4 * slembi(i, 14), lt.b.z, k)); st = mjuk(0, 0.2, k) }
        else { const k = mjuk(0.6 + dl, 0.8 + dl, f); pg(i, lt.b); leid(o, lt.b, [0.6, 0.15], lt.a, k, 0.9 * (1 - 0.3 * KE.current), i) }
        o.scale.setScalar(0.125 * st)
      }} />
      {/* Blóð sem sprautast upp í gáttina og kemur svo aftur niður */}
      <Eintok n={90} geo={bf.raudkorn_ein} efni={e.leki} f={(i, o, t) => {
        if (slembi(i, 1) > LE.current * 1.7) return false; const f = F(), dl = 0.12 * slembi(i, 12), j = i + 200; p0(j, lt.a); pg(j, lt.b); lt.b.y += 0.25 * slembi(i, 13); if (FL.current > 0.5) lt.b.x -= 0.3
        const W: P2 = [0.7 - 0.02 * FL.current, 0.45]; if (f < 0.52) { const k = mjuk(0.08 + dl, 0.26 + dl, f); leid(o, lt.a, W, lt.b, k, 0.12 + 0.16 * FL.current, i); if (k >= 1) { const w = (f - 0.26 - dl) * 9; o.position.x += 0.12 * Math.sin(w); o.position.y += 0.1 * (1 - Math.cos(w)) } } else leid(o, lt.b, [0.6, 0.15], lt.a, mjuk(0.56 + dl, 0.86 + dl, f), 0.8, i)
        o.rotation.set(t * 2 + i, i, t); o.scale.setScalar(0.125)
      }} />
      <Merki position={a.fl ? [1.0, 1.55, 0.2] : a.ke ? [0.66, -0.55, 0.3] : [0.72, a.pr ? 0.95 : 0.05, 0.2]} hlid={sima ? 0 : 128} texti={a.merki} flokkur={`${sima ? '' : 'lina '}${sjukt ? 'fremst' : ''}`} />
      <Merki position={sima ? [0.6, 2.7, 0] : [-0.1, 1.9, 0.1]} hlid={0} texti={a.ti ? (sima ? 'Þanin gátt' : 'Þanin gátt sem titrar') : 'Vinstri gátt'} flokkur={a.ti ? 'fremst' : 'daufur'} />
      {!sima && <><Merki position={[-1.95, 2.3, 0.1]} hlid={-50} texti="Ósæð" flokkur="lina daufur" /><Merki position={[-1.5, -1.5, 0.1]} hlid={-70} texti="Vinstri slegill" flokkur="lina daufur" /><Merki position={[0.95, -0.75, 0.15]} hlid={130} texti={a.fl ? 'Slitinn sinastrengur' : a.vi ? 'Nýir strengir' : 'Sinastrengir'} flokkur={a.fl || a.vi ? 'lina' : 'lina daufur'} /></>}
    </group>
    {/* Hvert blóðið fer í hverju slagi */}
    {!sima && <group position={[3.7, -2.75, 0]}>
      <Sula x={-0.42} litur="#d02a32" h={() => 1.9 * (1 - LE.current)} /><Sula x={0.42} litur="#f08a2a" h={() => 1.9 * LE.current} />
      <Merki position={[-0.42, -0.24, 0]} texti="Út" flokkur="daufur" /><Merki position={[0.42, -0.24, 0]} texti="Til baka" flokkur="daufur" />
    </group>}
    {/* Hjartahljóðin */}
    <group position={sima ? [0.05, -4.15, 0.4] : [0.2, -3.42, 0.4]} scale={sima ? 0.9 : 0.86}>
      <Agnir n={N} litur="#8ad0ff" ljos={0.4} f={(i, _t, o) => { const x = X(i); o.position.set(x, 0, 0); o.scale.y = hljod(fas(timi(x)), x) }}><boxGeometry args={[4 / N, 1, 0.02]} /></Agnir>
      <Merki position={sima ? [0, 0.62, 0] : [-4.15, 0, 0]} texti={a.mu > 0.4 ? 'Blásandi óhljóð' : a.kl ? 'Smellur í miðju slagi' : 'Hjartahljóð'} flokkur={a.mu > 0.4 || a.kl ? 'fremst' : 'daufur'} />
    </group>
  </group>
}
/** Súla sem vex úr gólfi. */
function Sula({ x, litur, h }: { x: number; litur: string; h: () => number }) {
  const r = useRef<THREE.Mesh>(null)
  useFrame(() => { if (r.current) { const v = Math.max(0.02, h()); r.current.scale.y = v; r.current.position.y = v / 2 } })
  return <group position={[x, 0, 0]}><mesh position={[0, 0.95, 0]} raycast={() => null}><cylinderGeometry args={[0.21, 0.21, 1.9, 30, 1, true]} /><meshPhysicalMaterial color="#8fb0c8" transparent opacity={0.16} roughness={0.1} clearcoat={1} depthWrite={false} side={THREE.DoubleSide} /></mesh><mesh ref={r} raycast={() => null}><cylinderGeometry args={[0.17, 0.17, 1, 30]} /><meshPhysicalMaterial color={litur} emissive={litur} emissiveIntensity={0.15} roughness={0.35} clearcoat={0.6} /></mesh></group>
}
