import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useTimi, useVef } from '../Senur'
import type { Senueigindi } from '../sena'

/** ri: smárifur. or: óreiða í kollageni. fr: trefjafrumur. ae: nýjar æðar. ve: verkur. ste: sterasprauta. */
const STIG = [
  { ri: 0, or: 0, fr: 0.12, ae: 0, ve: 0, ste: 0, merki: 'Heil sin', nd: 'Þræðirnir liggja samsíða' },
  { ri: 0.5, or: 0.12, fr: 0.2, ae: 0, ve: 0.45, ste: 0, merki: 'Álag á festuna', nd: 'Litlar rifur myndast' },
  { ri: 0.6, or: 0.5, fr: 0.7, ae: 0.35, ve: 0.8, ste: 0, merki: 'Viðgerðin gengur illa', nd: 'Trefjafrumum fjölgar' },
  { ri: 0.5, or: 1, fr: 1, ae: 1, ve: 1, ste: 0, merki: 'Sár festa við beinið', nd: 'Óreiða í kollageninu' },
  { ri: 0.08, or: 0.22, fr: 0.3, ae: 0.12, ve: 0.08, ste: 0, merki: 'Verkurinn er að mestu horfinn', nd: 'Þræðirnir raðast upp' },
  { ri: 0.12, or: 0.35, fr: 0.45, ae: 0.25, ve: 0.2, ste: 0, merki: 'Vöðvinn þolir meira', nd: 'Álagið er aukið hægt' },
  { ri: 0.45, or: 0.95, fr: 0.5, ae: 0.7, ve: 0.1, ste: 1, merki: 'Verkurinn dofnar en kemur oft aftur', nd: 'Sinin er enn veik' },
]
type P3 = [number, number, number]
const v3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)
/** Ásinn sem sveifin snýst um þegar lófinn snýr niður: frá höfði hennar að neðri enda alnar. */
const A0 = v3(0.18, -0.2, 0.08), AS = v3(-0.1, -2.3, 0.5).sub(A0).normalize(), ULN = v3(0.05, -2.36, 0.56), BEYGJA = -1.32, SNU = new THREE.Quaternion().setFromAxisAngle(AS, 2.5)
const NR = 60, NM = 16, HNJ = v3(0.36, 0.02, -0.02)
/** Vöðvi og sin sem fylgja punktum á beinunum í hverjum ramma. */
const vodvi = () => {
  const g = new THREE.BufferGeometry(), n = (NR + 1) * (NM + 1), ix: number[] = [], li = new Float32Array(n * 3), R = new THREE.Color('#a8403a'), H = new THREE.Color('#e0d4b8'), x = new THREE.Color()
  for (const k of ['position', 'normal']) g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(n * 3), 3))
  for (let i = 0; i < NR; i++) for (let j = 0; j < NM; j++) { const a = i * (NM + 1) + j, b = a + NM + 1; ix.push(a, a + 1, b, a + 1, b + 1, b) }
  for (let i = 0; i <= NR; i++) { const u = i / NR; x.copy(H).lerp(R, mjuk(0.05, 0.14, u) * mjuk(0.62, 0.48, u)); for (let j = 0; j <= NM; j++) x.toArray(li, (i * (NM + 1) + j) * 3) }
  g.setAttribute('color', new THREE.BufferAttribute(li, 3)); g.setIndex(ix); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 20); return g
}
const RD = 9, LG = 4, SG = 17, NK = RD * LG * SG
export function Olnboginn({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), g = useNet('stod-armur'), RI = useMjukt(a.ri, 0.7), OR = useMjukt(a.or, 0.6), FR = useMjukt(a.fr, 0.6), AE = useMjukt(a.ae, 0.5), VE = useMjukt(a.ve, 0.8), STE = useMjukt(a.ste, 1), timi = useTimi(a), T = useRef(0), AT = useRef(0), verkur = useRef(0)
  const rot = useRef<THREE.Group>(null), sn = useRef<THREE.Group>(null), hn = useRef<THREE.Group>(null), glod = useRef<THREE.Mesh>(null), togid = useRef<THREE.Group>(null)
  const bein = useVef({ a: '#d4c4a0', b: '#a08c68', tid: 5, hryf: 0.01, gljai: 0.3 }), hold = useVef({ a: '#c89078', b: '#a06a58', tid: 4, hryf: 0.01, gljai: 0.4 }), stort = useVef({ a: '#d0bc94', b: '#9c8058', tid: 3, hryf: 0.05, gljai: 0.25 }), rautt = useVef({ a: '#b0443c', b: '#7c2424', tid: 9, hryf: 0.02, gljai: 0.4 })
  const e = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.4, clearcoat: 0.5, envMapIntensity: 0.4, ...x }); return { vodvi: m('#ffffff', { vertexColors: true, side: THREE.DoubleSide }), kol: m('#ffffff', { roughness: 0.5 }), fib: m('#8c6cb0'), aed: m('#c83038'), glod: new THREE.MeshBasicMaterial({ color: '#ff3a24', transparent: true, opacity: 0, depthWrite: false, depthTest: false }) } }, [])
  const G = useMemo(() => ({
    vodvi: vodvi(), kula: new THREE.SphereGeometry(1, 24, 18), kol: new THREE.CapsuleGeometry(0.05, 0.44, 5, 10).rotateZ(Math.PI / 2), bein: new RoundedBoxGeometry(1.7, 1.75, 1.1, 8, 0.28), vod: new RoundedBoxGeometry(1.5, 1.55, 0.9, 8, 0.3),
    aedar: ([[[-1.6, -0.95, 0.5], [-1.1, -0.45, 0.62], [-0.3, -0.35, 0.66], [0.3, 0.1, 0.64], [0.9, 0.05, 0.62]], [[-0.3, -0.35, 0.66], [0, -0.65, 0.62], [0.7, -0.6, 0.6]], [[-1.1, -0.45, 0.62], [-1.2, 0, 0.64], [-0.7, 0.4, 0.62], [-0.1, 0.62, 0.58]], [[0.3, 0.1, 0.64], [0.4, 0.5, 0.6], [1, 0.62, 0.56]]] as P3[][]).map((p) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map((q) => v3(...q))), 60, 0.045, 10)),
  }), []), W = useMemo(() => ({ c: new THREE.CatmullRomCurve3(Array.from({ length: 6 }, () => v3(0, 0, 0)), false, 'centripetal'), t: v3(0, 0, 0), n: v3(0, 0, 0), b: v3(0, 0, 0), q: v3(0, 0, 0), inv: new THREE.Matrix4() }), [])
  const GOTT = useMemo(() => new THREE.Color('#e0d0a8'), []), ILLT = useMemo(() => new THREE.Color('#c08c70'), [])
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const at = 0.5 - 0.5 * Math.cos(T.current * 1.5); AT.current = at
    /** Verkurinn dofnar eftir sprautuna en læðist aftur að. */
    verkur.current = VE.current + STE.current * 0.7 * mjuk(4, 8, timi.current)
    if (hn.current) hn.current.rotation.x = lerp(0.35, -0.75, at)
    if (togid.current) togid.current.position.x = 0.07 * at
    if (glod.current) { const k = verkur.current * (0.45 + 0.55 * at); e.glod.opacity = 0.42 * k; glod.current.scale.setScalar(0.2 + 0.14 * k) }
    G.aedar.forEach((x, i) => x.setDrawRange(0, Math.floor((x.index!.count * mjuk(i ? 0.35 : 0, i ? 1 : 0.6, AE.current)) / 3) * 3))
    const r = rot.current, p = sn.current, h = hn.current; if (!r || !p || !h) return
    r.updateWorldMatrix(true, true); W.inv.copy(r.matrixWorld).invert()
    const P0 = W.c.points, setja = (i: number, o: THREE.Object3D, x: number, y: number, z: number) => P0[i].set(x, y, z).applyMatrix4(o.matrixWorld).applyMatrix4(W.inv)
    P0[0].copy(HNJ); setja(3, p, 0.25 - A0.x, -1.5 - A0.y, 0.05 - A0.z); setja(4, p, 0.05 - A0.x, -2.43 - A0.y, 0.44 - A0.z); setja(5, h, 0.03, -0.54, 0.17)
    P0[1].copy(P0[0]).lerp(P0[3], 0.28); P0[1].x += 0.14; P0[2].copy(P0[0]).lerp(P0[3], 0.65); P0[2].x += 0.08
    const P = G.vodvi.attributes.position.array as Float32Array, V = G.vodvi.attributes.normal.array as Float32Array
    for (let i = 0; i <= NR; i++) {
      const u = i / NR, ra = 0.045 + 0.15 * Math.exp(-(((u - 0.3) / (0.19 - 0.03 * at)) ** 2)) * (1 + 0.16 * at); W.c.getPoint(u, W.q); W.c.getTangent(u, W.t); W.n.set(1, 0.2, 0.1).cross(W.t).normalize(); W.b.copy(W.t).cross(W.n)
      for (let j = 0; j <= NM; j++) { const w = (j / NM) * 6.2832, c = Math.cos(w), q = Math.sin(w), k = (i * (NM + 1) + j) * 3, x = W.n.x * c + W.b.x * q, y = W.n.y * c + W.b.y * q, z = W.n.z * c + W.b.z * q; V[k] = x; V[k + 1] = y; V[k + 2] = z; P[k] = W.q.x + x * ra; P[k + 1] = W.q.y + y * ra; P[k + 2] = W.q.z + z * ra }
    }
    G.vodvi.attributes.position.needsUpdate = true; G.vodvi.attributes.normal.needsUpdate = true
  })
  const virk = stig || s
  /** Staður og halli hvers kollagenbúts. */
  const kol = (i: number, o: THREE.Object3D) => {
    const r = i % RD, l = Math.floor(i / RD) % LG, x = -2.45 + Math.floor(i / (RD * LG)) * 0.34 + (l % 2) * 0.12, d = OR.current * mjuk(-2.6, -1.6, x) * mjuk(3, 1.2, x)
    if (slembi(i, 1) < RI.current * 0.42 * Math.exp(-(((x + 0.9) / 1.1) ** 2))) return false
    o.position.set(x + 0.2 * d * (slembi(i, 2) - 0.5) + 0.07 * AT.current * mjuk(-2.5, 2.5, x), (r / (RD - 1) - 0.5) * 1.35 + 0.035 * Math.sin(x * 5 + r) * (1 - AT.current * (1 - d)) + 0.26 * d * (slembi(i, 3) - 0.5), 0.42 - l * 0.2 + 0.1 * d * slembi(i, 4))
    o.rotation.set(0, d * 1.1 * (slembi(i, 5) - 0.5), d * 2.3 * (slembi(i, 6) - 0.5)); o.scale.set(lerp(1, 0.62, d), lerp(1, 0.72 + 0.5 * slembi(i, 7), d), 1)
  }
  return <group position={sima ? [0.15, 1, 0] : [0.7, 0.35, 0]} scale={sima ? 0.52 : 1}>
    {/* Hægri handleggur séður frá hlið: speglað líkan svo framhandleggurinn vísi til hægri */}
    <group position={[-1.5, sima ? 0.85 : 0.95, 0]} scale={[-1.22, 1.22, 1.22]} rotation={[0.12, 0, -0.1]}><group rotation={[0, -Math.PI / 2 + 0.25, 0]}><group ref={rot}>
      <mesh geometry={g.upparmsbein} material={bein} raycast={() => null} />
      <group rotation={[BEYGJA, 0, 0]}>
        <mesh geometry={g.oln} material={bein} raycast={() => null} />
        <group position={A0}><group ref={sn} quaternion={SNU}><group position={[-A0.x, -A0.y, -A0.z]}>
          <mesh geometry={g.sveif} material={bein} raycast={() => null} />
          <group position={ULN}><group ref={hn}><group position={[-ULN.x, -ULN.y, -ULN.z]}><mesh geometry={g.hond} material={hold} raycast={() => null} /></group></group></group>
        </group></group></group>
      </group>
      <mesh geometry={G.vodvi} material={e.vodvi} raycast={() => null} />
      <mesh ref={glod} geometry={G.kula} material={e.glod} position={HNJ} renderOrder={8} raycast={() => null} />
    </group></group></group>
    <Merki position={sima ? [-0.2, 1.75, 0.6] : [-0.2, 1.85, 0.6]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />{!sima && <><Merki position={[-2.5, 2.6, 0.3]} texti="Upparmsbein" flokkur="daufur" /><Merki position={[2.5, 1.45, 0.3]} texti="Réttir úlnliðinn" flokkur="daufur" /></>}
    {/* Festan stækkuð: bein, sin og vöðvi */}
    <group position={sima ? [0.1, -2.15, 0.5] : [0.6, -2.1, 0.5]} scale={sima ? 0.98 : 0.8}>
      <mesh geometry={G.bein} material={stort} position={[-3.2, 0, 0]} raycast={() => null} />
      <group ref={togid}><mesh geometry={G.vod} material={rautt} position={[3.7, 0, 0]} raycast={() => null} /></group>
      <Eintok n={NK} geo={G.kol} efni={e.kol} lita={(i, c) => { const x = -2.45 + Math.floor(i / (RD * LG)) * 0.34; c.copy(GOTT).lerp(ILLT, OR.current * mjuk(3, 1, x) * (0.35 + 0.5 * slembi(i, 8))) }} f={kol} />
      <Eintok n={34} geo={G.kula} efni={e.fib} f={(i, o, t) => { if (slembi(i, 9) > FR.current) return false; o.position.set(-2.1 + 4 * slembi(i, 10) + 0.05 * Math.sin(t * 0.6 + i), 1.2 * (slembi(i, 11) - 0.5), 0.56 + 0.05 * slembi(i, 12)); o.rotation.z = (slembi(i, 13) - 0.5) * 2.4 * OR.current; o.scale.set(0.17, 0.05, 0.05) }} />
      {G.aedar.map((x, i) => <mesh key={i} geometry={x} material={e.aed} raycast={() => null} />)}
      <Agnir n={40} litur="#ff5a3c" ljos={0.9} f={(i, t, o) => { if (slembi(i, 14) > verkur.current) return false; const u = (slembi(i, 15) + t * 0.5) % 1; o.position.set(lerp(-1.6 + 1.6 * slembi(i, 16), -2.6, u), lerp(1.1 * (slembi(i, 17) - 0.5), 0.95, u), 0.75); o.scale.setScalar(0.045 * Math.min(1, u * 8, (1 - u) * 8)) }}><sphereGeometry args={[1, 12, 9]} /></Agnir>
      <Agnir n={56} litur="#58c8e8" ljos={0.35} f={(i, t, o) => { if (slembi(i, 18) > STE.current) return false; const w = slembi(i, 19) * 6.283, r = 0.9 * Math.sqrt(slembi(i, 20)); o.position.set(-0.9 + 1.4 * r * Math.cos(w), 0.75 * r * Math.sin(w), 0.72 + 0.04 * Math.sin(t + i)); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.055) }}><octahedronGeometry args={[1, 0]} /></Agnir>
      <Merki position={[-3.2, sima ? -1.2 : 1.12, 0.3]} texti="Bein" flokkur="daufur" /><Merki position={[3.7, sima ? -1.2 : 1.12, 0.3]} texti="Vöðvi" flokkur="daufur" /><Merki position={[0.1, sima ? 1.25 : 1.12, 0.5]} texti={sima ? 'Sinin stækkuð' : a.nd} flokkur={virk && !sima ? 'fremst' : 'daufur'} />
    </group>
  </group>
}
