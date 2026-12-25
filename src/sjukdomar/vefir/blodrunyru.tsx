import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Gluggi } from './sameiginlegt/gluggi'

/** bl: blöðrur. ny: stærð nýrans. hv: heill vefur. st: stökkbreyttar frumur. pu: píplan þenst út. ca: cAMP. to: tolvaptan. ig: ígrætt nýra. */
const STIG = [
  { bl: 0, ny: 0, hv: 1, st: 0, pu: 0, ca: 0.12, to: 0, ig: 0, merki: 'Heilt nýra', nar: 'Þvagið rennur um pípluna' },
  { bl: 0.05, ny: 0.05, hv: 1, st: 0.12, pu: 0.06, ca: 0.4, to: 0, ig: 0, merki: 'Engin breyting sést enn', nar: 'Ein fruma er breytt' },
  { bl: 0.36, ny: 0.3, hv: 0.85, st: 0.5, pu: 0.4, ca: 0.8, to: 0, ig: 0, merki: 'Litlar blöðrur', nar: 'Píplan bungar út' },
  { bl: 0.75, ny: 0.75, hv: 0.45, st: 1, pu: 0.8, ca: 1, to: 0, ig: 0, merki: 'Nýrað er orðið stórt', nar: 'Vökvi streymir inn' },
  { bl: 1, ny: 1, hv: 0.05, st: 1, pu: 1, ca: 1, to: 0, ig: 0, merki: 'Lítið er eftir af heilum vef', nar: 'Blaðran er full af vökva' },
  { bl: 0.52, ny: 0.5, hv: 0.72, st: 0.7, pu: 0.55, ca: 0.15, to: 1, ig: 0, merki: 'Blöðrurnar vaxa hægar', nar: 'Lyfið situr á viðtakanum' },
  { bl: 1, ny: 0.8, hv: 0, st: 1, pu: 1, ca: 1, to: 0, ig: 1, merki: 'Nýja nýrað tekur við', nar: 'Gömlu blöðrurnar eru óbreyttar' },
]
interface Blada { x: number; y: number; r: number; m: number; g: number }
/** Raðar blöðrum innan útlínu nýrans, þeim stærstu fyrst. */
function radad(g: THREE.BufferGeometry): Blada[] {
  const P = g.attributes.position, reit = new Set<string>(), k = 0.13, l = (x: number, y: number) => `${Math.round(x / k)},${Math.round(y / k)}`, ut: Blada[] = []
  for (let i = 0; i < P.count; i++) reit.add(l(P.getX(i), P.getY(i)))
  for (let i = 0; i < 9000 && ut.length < 120; i++) {
    const f = i / 9000, r = f < 0.05 ? 0.5 + 0.16 * slembi(i, 1) : f < 0.25 ? 0.3 + 0.13 * slembi(i, 1) : 0.12 + 0.13 * slembi(i, 1), x = lerp(-2.7, 1.1, slembi(i, 2)), y = lerp(-3.05, 3.1, slembi(i, 3))
    if (!reit.has(l(x, y)) || (x > 0.25 && Math.abs(y + 0.4) < 1.1) || (r > 0.45 && ut.length > 10)) continue
    if (ut.every((q) => Math.hypot(q.x - x, q.y - y) > 0.83 * (q.r + r))) ut.push({ x, y, r, m: slembi(i, 4) * 0.55, g: slembi(i, 5) })
  }
  return ut
}
const N = 40, CX = -0.3, CY = -0.02, W0 = 0.12
const horn = (i: number) => (i / N) * Math.PI * 2, bil = (w: number) => { let d = w - W0; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return d }
/** Nýra í sneið sem fyllist af blöðrum og stækkuð mynd af einni píplu. */
export function Blodrunyrad({ s, stig }: Senueigindi) {
  const n = s === 1 && stig === 1 ? 3 : stig, a = STIG[n], sima = useThree((q) => q.size.width < q.size.height), g = useNet('nyra'), [lit, vig] = useTexture(['./myndir/nyra-litur.webp', './myndir/nyra-vigur.webp'])
  const BL = useMjukt(a.bl, 0.6), NY = useMjukt(a.ny, 0.6), HV = useMjukt(a.hv, 0.6), ST = useMjukt(a.st, 0.7), PU = useMjukt(a.pu, 0.6), CA = useMjukt(a.ca, 0.8), TO = useMjukt(a.to, 0.9), IG = useMjukt(a.ig, 0.8), hop = useRef<THREE.Group>(null), nytt = useRef<THREE.Group>(null), T = useRef(0)
  const B = useMemo(() => { const u = radad(g.snid); return [u.filter((q) => q.g < 0.62), u.filter((q) => q.g >= 0.62 && q.g < 0.85), u.filter((q) => q.g >= 0.85)] }, [g])
  const [nyra, heilt] = useMemo(() => { lit.colorSpace = THREE.SRGBColorSpace; for (const t of [lit, vig]) { t.flipY = false; t.anisotropy = 8; t.needsUpdate = true } return [0, 1].map(() => new THREE.MeshPhysicalMaterial({ map: lit, color: '#cdb9b2', normalMap: vig, normalScale: new THREE.Vector2(0.8, -0.8), roughness: 0.55, clearcoat: 0.35, envMapIntensity: 0.3 })) }, [lit, vig]), bak = useVef({ a: '#8e3a30', b: '#5a201c', tid: 3, hryf: 0.005, gljai: 0.5 })
  const E = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.4, clearcoat: 0.6, envMapIntensity: 0.4, ...x }), b = { transparent: true, opacity: 0.8, roughness: 0.3, clearcoat: 0.7, clearcoatRoughness: 0.18, envMapIntensity: 0.32 }; return { bl: [m('#94683c', b), m('#6e5a48', b), m('#5c141c', b)], hud: m('#ffffff', { roughness: 0.5 }), kj: m('#6a3a68'), har: m('#f4e4d4'), vid: m('#4a90d8'), lyf: m('#ff8ad0'), vokvi: m('#d8b050', { transparent: true, opacity: 0.4, depthWrite: false, roughness: 0.2 }) } }, [])
  const G = useMemo(() => ({ kula: new THREE.SphereGeometry(1, 36, 26), fruma: new RoundedBoxGeometry(1, 1, 1, 4, 0.22), har: new THREE.CapsuleGeometry(0.0085, 0.15, 3, 7).translate(0, 0.085, 0), vid: new THREE.TorusGeometry(0.03, 0.013, 8, 14, Math.PI).rotateZ(Math.PI) }), [])
  const HE = useMemo(() => new THREE.Color('#cdb9b2'), []), RY = useMemo(() => new THREE.Color('#7e6c66'), []), LJ = useMemo(() => new THREE.Color('#e4a08c'), []), BR = useMemo(() => new THREE.Color('#a868d0'), [])
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); nyra.color.copy(RY).lerp(HE, HV.current)
    const k = (sima ? 0.6 : 0.62) * (1 + 0.32 * NY.current); hop.current?.scale.setScalar(k); if (hop.current) hop.current.position.x = (sima ? 0.4 : -0.05) - 0.35 * IG.current
    if (nytt.current) { nytt.current.visible = IG.current > 0.03; nytt.current.scale.setScalar(0.3 * IG.current + 0.001) }
  })
  /** Fjarlægð píplufrumu frá miðju. Bungan vex út til hægri. */
  const r = (w: number) => { const d = bil(w), p = PU.current; return 0.4 + 0.62 * p * Math.exp(-((d / (0.55 + 0.35 * p)) ** 2)) + 0.012 * Math.sin(w * 5) }
  const breytt = (i: number) => mjuk(0, 0.12, ST.current * 1.02 - Math.abs(bil(horn(i))) / 1.25 + 0.03) * Math.min(1, ST.current * 9)
  const virk = stig || s, IP: P3 = sima ? [-1.2, -3.15, 0] : [4.05, 0.35, 0], IK = sima ? 1 : 1.1, st = (o: THREE.Object3D, u: number, k: number) => o.scale.setScalar(k * Math.min(1, u * 8, (1 - u) * 8))
  /** Fruma i: staður, lengd og stefna út frá bungunni. */
  const fruma = (i: number) => { const w = horn(i), w1 = horn(i + 0.5), w0 = horn(i - 0.5), q = r(w), a1 = r(w1), a0 = r(w0), dx = Math.cos(w1) * a1 - Math.cos(w0) * a0, dy = Math.sin(w1) * a1 - Math.sin(w0) * a0; return { x: CX + Math.cos(w) * q, y: CY + Math.sin(w) * q, l: Math.hypot(dx, dy), h: Math.atan2(dy, dx) } }
  return <group position={sima ? [0, 2.2, 0] : [0, 0, 0]} scale={sima ? 0.72 : 1}>
    <group ref={hop} position={[0, sima ? 0.75 : 0.5, 0]} rotation={[0, 0.08, 0]}><group position={[0.78, 0, 0]}>
      <mesh geometry={g.snid} material={nyra} raycast={() => null} /><mesh geometry={g.bak} material={bak} raycast={() => null} />
      {B.map((b, k) => <Eintok key={k} n={b.length} geo={G.kula} efni={E.bl[k]} rod={k + 2} f={(i, o, t) => { const q = b[i], v = mjuk(q.m, q.m + 0.45, BL.current); if (v < 0.02) return false; const R = q.r * (0.25 + 0.83 * v) * Math.min(1, v * 5) * (1 + 0.008 * Math.sin(t * 1.3 + i)); o.position.set(q.x, q.y, 0.02 + 0.05 * R); o.rotation.z = i; o.scale.set(R * (0.98 + 0.12 * slembi(i, 9)), R * (0.88 + 0.1 * slembi(i, 6)), R * 0.5) }} />)}
    </group></group>
    <group ref={nytt} position={sima ? [1.9, -1.05, 0.4] : [2.25, -1.45, 0.4]}><mesh geometry={g.snid} material={heilt} raycast={() => null} /><mesh geometry={g.bak} material={bak} raycast={() => null} /></group>
    <Merki position={sima ? [1.15, -2.55, 0.8] : [-0.05, -2.62, 0.8]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />{n === 6 && <Merki position={sima ? [1.9, -0.05, 0.6] : [2.3, -0.35, 0.6]} texti="Ígrætt nýra" flokkur="daufur" />}
    <Gluggi p={IP} k={IK} sima={sima} botn="#5c3a3c">
      {/* Píplan í þverskurði. Frumurnar mynda hring sem bungar út þar sem þær eru breyttar. */}
      <Eintok n={N} geo={G.fruma} efni={E.hud} lita={(i, c) => c.copy(LJ).lerp(BR, breytt(i))} f={(i, o) => { const q = fruma(i); if (Math.hypot(q.x, q.y) > 0.9) return false; o.position.set(q.x, q.y, 0.04); o.rotation.z = q.h; o.scale.set(q.l * 0.97, 0.105, 0.17) }} />
      <Eintok n={N} geo={G.kula} efni={E.kj} f={(i, o) => { const q = fruma(i); o.position.set(q.x, q.y, 0.12); o.rotation.z = q.h; o.scale.set(Math.min(0.03, q.l * 0.36), 0.028, 0.02) }} />
      {/* Bifhár sem svigna í straumnum. Á breyttum frumum hanga þau hreyfingarlaus. */}
      <Eintok n={N / 2} geo={G.har} efni={E.har} f={(i, o, t) => { const j = i * 2, w = horn(j), q = fruma(j), b = breytt(j); o.position.set(q.x - Math.cos(w) * 0.05, q.y - Math.sin(w) * 0.05, 0.11); o.rotation.z = w + Math.PI / 2 + (1 - b) * (0.35 + 0.22 * Math.sin(t * 3 + i * 0.7)); o.scale.setScalar(1 - 0.35 * b) }} />
      <Agnir n={26} litur="#f0cc50" ljos={0.25} f={(i, t, o) => { const u = (slembi(i, 11) + t * 0.16) % 1, w = i * 2.4 + u * 1.6, q = 0.2 * Math.sqrt(slembi(i, 12)); o.position.set(CX + Math.cos(w) * q, CY + Math.sin(w) * q, 0.1 + 0.12 * u); st(o, u, 0.02) }}><sphereGeometry args={[1, 10, 8]} /></Agnir>
      {/* Vökvi sem breyttu frumurnar dæla inn í blöðruna */}
      <Agnir n={70} litur="#e0bc5c" ljos={0.3} f={(i, t, o) => { if (slembi(i, 13) > PU.current * (1 - 0.6 * TO.current)) return false; const u = (slembi(i, 14) + t * 0.12) % 1, w = W0 + (slembi(i, 15) - 0.5) * 1.5, q = lerp(r(w) - 0.06, r(w) * (0.3 + 0.35 * slembi(i, 16)), mjuk(0, 1, u)); o.position.set(CX + Math.cos(w) * q, CY + Math.sin(w) * q, 0.13); st(o, u, 0.026) }}><sphereGeometry args={[1, 10, 8]} /></Agnir>
      <Agnir n={44} litur="#ff8a3c" ljos={0.5} f={(i, t, o) => { if (slembi(i, 17) > CA.current) return false; const w = W0 + (slembi(i, 18) - 0.5) * 1.7, q = r(w) + 0.03 * Math.sin(t * 2 + i * 1.7); o.position.set(CX + Math.cos(w) * q, CY + Math.sin(w) * q, 0.18); o.rotation.z = t + i; o.scale.setScalar(0.026) }}><octahedronGeometry args={[1, 0]} /></Agnir>
      {/* Viðtakar fyrir ADH utan á frumunum, boðefnið og lyfið */}
      <Eintok n={7} geo={G.vid} efni={E.vid} f={(i, o) => { const w = W0 + (i - 3) * 0.23, q = r(w) + 0.075; o.position.set(CX + Math.cos(w) * q, CY + Math.sin(w) * q, 0.12); o.rotation.z = w - Math.PI / 2 + Math.PI; if (Math.hypot(o.position.x, o.position.y) > 0.92) return false }} />
      <Agnir n={26} litur="#40d0a0" ljos={0.4} f={(i, t, o) => { const u = (slembi(i, 19) + t * 0.13) % 1, w = W0 + ((i % 7) - 3) * 0.23, b = TO.current, q = r(w) + lerp(0.5, 0.09 + 0.14 * b, mjuk(0, 0.7, u)); o.position.set(CX + Math.cos(w) * q, CY + Math.sin(w) * q + b * 0.3 * mjuk(0.6, 1, u), 0.16); if (Math.hypot(o.position.x, o.position.y) > 0.9) return false; st(o, u, 0.026) }}><tetrahedronGeometry args={[1.3, 0]} /></Agnir>
      <Eintok n={7} geo={G.kula} efni={E.lyf} f={(i, o, t) => { const k = mjuk(i / 9, i / 9 + 0.2, TO.current); if (k < 0.03) return false; const w = W0 + (i - 3) * 0.23, q = r(w) + 0.09 + 0.4 * (1 - k); o.position.set(CX + Math.cos(w) * q, CY + Math.sin(w) * q, 0.17); if (Math.hypot(o.position.x, o.position.y) > 0.92) return false; o.scale.setScalar(0.028 * (1 + 0.06 * Math.sin(t * 3 + i))) }} />
    </Gluggi>
    <Merki position={[IP[0], IP[1] - (sima ? 1.14 : 1.24) * IK, 0.4]} texti={a.nar} flokkur={virk ? '' : 'daufur'} />
  </group>
}
