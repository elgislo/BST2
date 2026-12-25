import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'

/** ve: veirur utan við frumuna. dn: hringir af erfðaefni veirunnar í kjarnanum. fj: sýktar B-frumur í kring. cd: T-drápsfrumur. mi: stærð miltans. */
const STIG = [
  { ve: 0, dn: 0, fj: 0, cd: 0.1, mi: 1, merki: 'Heil B-fruma' },
  { ve: 1, dn: 0.2, fj: 0.06, cd: 0.1, mi: 1, merki: 'Veiran festist við CR2' },
  { ve: 0.5, dn: 1, fj: 1, cd: 0.18, mi: 1.1, merki: 'Sýkt fruma skiptir sér' },
  { ve: 0.3, dn: 0.8, fj: 0.8, cd: 1, mi: 1.42, merki: 'Drápsfruma ræðst á' },
  { ve: 0, dn: 0.2, fj: 0.04, cd: 0.22, mi: 1, merki: 'Veiran sefur í kjarnanum' },
]
const TAU = Math.PI * 2, R = 1.32, OP = 0.92, FR = Math.PI / 2 + OP, LN = TAU - 2 * OP, NVE = 16, ND = 6
/** Frumurnar í kring. Þær mega ekki rekast hver á aðra eða á stóru frumuna í miðjunni. */
const STADIR = (() => { const u: [number, number, number][] = []; for (let i = 0; i < 9000 && u.length < 74; i++) { const x = lerp(-3.35, 2.75, slembi(i, 1)), y = lerp(-2.95, 2.95, slembi(i, 2)), z = lerp(-1.9, -0.1, slembi(i, 3)), d = Math.hypot(x, y); if (d < 1.62 || (d < 2.05 && z > -0.5) || Math.hypot(x / 3.35, y / 2.95) > 1.02) continue; if (u.every((q) => Math.hypot(q[0] - x, q[1] - y, (q[2] - z) * 0.7) > 0.68)) u.push([x, y, z]) } return u })()
/** Hver staður á sína frumugerð: 0 heil B-fruma, 1 sýkt B-fruma, 2 T-drápsfruma. */
const GERD = STADIR.map((_, i) => (i % 5 === 0 ? 0 : i % 5 < 3 ? 1 : 2))
const VIDTAKAR = Array.from({ length: 34 }, (_, i) => { const w = (i / 34) * TAU; return { x: Math.cos(w), y: Math.sin(w), w } })
export function Bfruman({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), bf = useNet('blodfrumur'), VE = useMjukt(a.ve, 0.8), DN = useMjukt(a.dn, 0.5), FJ = useMjukt(a.fj, 0.4), CD = useMjukt(a.cd, 0.45), MI = useMjukt(a.mi, 0.5), T = useRef(0), dreki = useRef<THREE.Mesh>(null), milta = useRef<THREE.Group>(null), fruma = useRef<THREE.Group>(null)
  const heil = useVef({ a: '#4a86d8', b: '#264c94', tid: 4, hryf: 0.02, gljai: 0.5, tvihlida: true }), sykt = useVef({ a: '#e08434', b: '#9c4a14', tid: 5, hryf: 0.02, gljai: 0.5 }), drap = useVef({ a: '#9a5ad0', b: '#5c2c92', tid: 5, hryf: 0.02, gljai: 0.5 }), miltad = useVef({ a: '#8a3048', b: '#54182c', tid: 5, hryf: 0.025, gljai: 0.6 }), frymi = useVef({ a: '#7eaae0', b: '#4a78b8', tid: 5, hryf: 0.02, gljai: 0.4, tvihlida: true })
  const e = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.35, clearcoat: 0.6, envMapIntensity: 0.4, ...x }); return { kjarni: m('#5a4aa8', { transparent: true, opacity: 0.38, depthWrite: false }), innra: m('#1c2c5c', { side: THREE.BackSide }), litni: m('#7a6ad0'), vidtaki: m('#8ad0e8'), dna: m('#ffc83a', { emissive: '#a86a00', emissiveIntensity: 0.55 }), veira: m('#e8b030', { emissive: '#7a4a00', emissiveIntensity: 0.35 }), aed: m('#b83040') } }, [])
  const G = useMemo(() => {
    const V = THREE.Vector3
    /** Hylki með broddum. */
    const broddar = Array.from({ length: 26 }, (_, i) => { const y = 1 - (2 * (i + 0.5)) / 26, w = i * 2.39996, r = Math.sqrt(1 - y * y), d = new V(Math.cos(w) * r, y, Math.sin(w) * r); return new THREE.ConeGeometry(0.13, 0.42, 6).translate(0, 1.12, 0).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new V(0, 1, 0), d)).toNonIndexed() })
    const veira = mergeGeometries([new THREE.IcosahedronGeometry(1, 2), ...broddar.map((g) => g)])!
    /** Snúinn hringur eins og erfðaefni veirunnar í kjarnanum. */
    const hring = (f: number) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 90 }, (_, i) => { const w = (i / 90) * TAU, k = w * 9 + f; return new V(Math.cos(w) * (1 + 0.14 * Math.cos(k)), Math.sin(w) * (1 + 0.14 * Math.cos(k)), 0.14 * Math.sin(k)) }), true), 260, 0.05, 6, true)
    const dna = mergeGeometries([hring(0), hring(Math.PI)])!
    const litni = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 60 }, (_, i) => { const r = 0.5 * Math.cbrt(slembi(i, 40)), y = 2 * slembi(i, 41) - 1, w = slembi(i, 42) * TAU, q = Math.sqrt(1 - y * y); return new V(Math.cos(w) * q * r, y * r, Math.sin(w) * q * r - 0.12) }), false, 'centripetal'), 420, 0.018, 6)
    /** Miltað er bogið eins og kaffibaun með skorum í efri brún. */
    const milta = new THREE.SphereGeometry(1, 80, 60), p = milta.attributes.position, v = new V()
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const br = Math.max(0, v.x), sk = 0.1 * mjuk(0.5, 1, br) * (Math.exp(-(((v.y - 0.32) / 0.09) ** 2)) + 0.8 * Math.exp(-(((v.y + 0.05) / 0.08) ** 2))); const x = v.x * 0.6 * (1 - sk * 2) + 0.24 * v.y * v.y, inn = Math.max(0, -v.x); p.setXYZ(i, x + 0.2 * inn * Math.exp(-((v.y / 0.5) ** 2)), v.y * 1.05, v.z * 0.42 + 0.03 * Math.sin(v.y * 9 + v.x * 6)) } milta.computeVertexNormals()
    return { veira, dna, litni, milta, vid: mergeGeometries([new THREE.CapsuleGeometry(0.018, 0.1, 4, 8).translate(0, 0.06, 0), new THREE.CapsuleGeometry(0.016, 0.06, 4, 8).rotateZ(0.8).translate(-0.03, 0.15, 0), new THREE.CapsuleGeometry(0.016, 0.06, 4, 8).rotateZ(-0.8).translate(0.03, 0.15, 0)])! }
  }, [])
  const skuggi = stig || s, slaer = () => 1 + 0.012 * Math.sin(T.current * 1.5)
  const er = (i: number) => { const g = GERD[i], m = slembi(i, 5) * 0.85; return g === 1 ? mjuk(m, m + 0.15, FJ.current) : g === 2 ? mjuk(m, m + 0.15, CD.current) : 1 }
  const stadur = (i: number, t: number, o: THREE.Object3D) => { const [x, y, z] = STADIR[i]; o.position.set(x + 0.05 * Math.sin(t * 0.7 + i), y + 0.05 * Math.cos(t * 0.6 + i * 1.7), z); o.rotation.set(i + 0.1 * t, i * 2, i) }
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const t = T.current, c = CD.current
    if (dreki.current) { const k = mjuk(0.3, 0.95, c), h = 0.05 * Math.sin(t * 2.2) * k; dreki.current.visible = k > 0.02; dreki.current.position.set(lerp(3.4, 1.62 - h, k), lerp(-2.6, -0.95 + h * 0.5, k), 0.45); dreki.current.scale.setScalar(0.74 * k); dreki.current.rotation.set(0.2 * Math.sin(t * 0.5), t * 0.12, 0.3) }
    if (fruma.current) { const h = slaer(), k = 0.03 * mjuk(0.6, 1, c) * Math.sin(t * 9); fruma.current.scale.set(h + k, h - k, h) }
    milta.current?.scale.setScalar(MI.current * (1 + 0.006 * Math.sin(t * 2)))
  })
  const teg = (g: number) => (i: number, o: THREE.Object3D, t: number) => { if (GERD[i] !== g) return false; const k = er(i); if (k < 0.03) return false; stadur(i, t, o); o.scale.setScalar(k * [0.31, 0.36, 0.45][g] * (g === 1 ? 1 + 0.05 * Math.sin(t * 1.7 + i) : 1)) }
  /** Punktur á yfirborði stóru frumunnar þar sem viðtaki i situr. */
  const vid = (i: number, r: number, o: THREE.Object3D) => { const q = VIDTAKAR[i % 34]; o.position.set(q.x * r, q.y * r, 0.12); o.rotation.z = q.w - Math.PI / 2 }
  return <group position={sima ? [-0.62, 0.95, 0] : [0.35, 0.05, 0]} scale={sima ? 0.52 : 0.98}>
    <group rotation={[0.03, sima ? 0.05 : 0.1, 0]}>
      {/* Stór B-fruma opin að framan */}
      <group ref={fruma}>
        <mesh material={heil} raycast={() => null}><sphereGeometry args={[R, 90, 60, FR, LN]} /></mesh>
        <mesh material={e.innra} raycast={() => null}><sphereGeometry args={[R * 0.93, 60, 44]} /></mesh>
        {[FR, FR + LN].map((w, i) => <mesh key={i} rotation={[0, w - Math.PI, 0]} material={frymi} raycast={() => null}><ringGeometry args={[R * 0.93, R, 60, 1, Math.PI / 2 + (i ? 0 : 0), Math.PI]} /></mesh>)}
        <mesh geometry={G.litni} material={e.litni} position={[0, 0, 0.05]} scale={1.35} raycast={() => null} />
        <mesh material={e.kjarni} position={[0, 0, 0.02]} renderOrder={3} raycast={() => null}><sphereGeometry args={[0.8, 50, 36]} /></mesh>
        <Eintok n={ND} geo={G.dna} efni={e.dna} f={(i, o, t) => { const k = mjuk(i / ND, (i + 0.7) / ND, DN.current); if (k < 0.03) return false; const w = i * 1.05 + 0.6, r = i ? 0.42 : 0; o.position.set(Math.cos(w) * r, Math.sin(w) * r, 0.5 - 0.12 * (i % 2)); o.rotation.set(0.5 * Math.sin(i * 2 + t * 0.3), 0.5 * Math.cos(i + t * 0.25), t * (a.dn < 0.3 ? 0.08 : 0.35) + i); o.scale.setScalar(0.2 * k) }} />
        <Eintok n={34} geo={G.vid} efni={e.vidtaki} f={(i, o) => { vid(i, R - 0.02, o); o.scale.setScalar(1.25) }} />
      </group>
      {/* Veirur koma úr munnvatninu, festast við CR2 og losa erfðaefnið inn */}
      <Eintok n={NVE} geo={G.veira} efni={e.veira} f={(i, o, t) => { if (slembi(i, 6) > VE.current) return false; const u = (slembi(i, 7) + t * 0.07) % 1, j = (i * 2 + 4) % 34, k = mjuk(0, 0.55, u), q = VIDTAKAR[j]; vid(j, R + 0.24, o); o.position.x += (1 - k) * (1.6 * q.x - 0.8); o.position.y += (1 - k) * (1.6 * Math.abs(q.y) + 0.9); o.position.z += (1 - k) * 0.8; o.rotation.set(t * 0.6 * (1 - k) + i, i, 0); const inn = mjuk(0.78, 0.92, u); o.position.x -= q.x * 0.4 * inn; o.position.y -= q.y * 0.4 * inn; o.scale.setScalar(0.105 * Math.min(1, u * 10) * (1 - inn)) }} />
      <Eintok n={STADIR.length} geo={bf.eitilfruma} efni={heil} f={teg(0)} /><Eintok n={STADIR.length} geo={bf.eitilfruma} efni={sykt} f={teg(1)} /><Eintok n={STADIR.length} geo={bf.eitilfruma} efni={drap} f={teg(2)} />
      {/* Gult erfðaefni sést í sýktu frumunum */}
      <Eintok n={STADIR.length} geo={G.dna} efni={e.dna} f={(i, o, t) => { if (GERD[i] !== 1) return false; const k = er(i); if (k < 0.3) return false; stadur(i, t, o); o.position.z += 0.36; o.rotation.set(0.3 * Math.sin(i), 0.3 * Math.cos(i), t * 0.3 + i); o.scale.setScalar(0.1 * k) }} />
      <mesh ref={dreki} geometry={bf.eitilfruma} material={drap} raycast={() => null} />
      {/* Drápskorn úr T-frumunni */}
      <Agnir n={26} litur="#ff6ab0" ljos={0.5} f={(i, t, o) => { if (slembi(i, 8) > mjuk(0.7, 1, CD.current)) return false; const u = (slembi(i, 9) + t * 0.35) % 1; o.position.set(lerp(1.35, 0.72, u) + 0.35 * (slembi(i, 10) - 0.5), lerp(-0.78, -0.4, u) + 0.5 * (slembi(i, 11) - 0.5), 0.62 + 0.25 * slembi(i, 12)); o.scale.setScalar(0.04 * Math.min(1, u * 6, (1 - u) * 6)) }}><icosahedronGeometry args={[1, 1]} /></Agnir>
      <Merki position={a.cd === 1 ? [1.6, -1.35, 1] : [0, -R - 0.12, 0.6]} hlid={0} texti={a.merki} flokkur={skuggi ? 'fremst' : ''} />
      {!sima && <Merki position={[-0.2, 0.15, 0.9]} hlid={-250} texti={a.dn > 0 ? 'Erfðaefni veirunnar' : 'Kjarni'} flokkur={a.dn > 0 ? 'lina' : 'lina daufur'} />}
    </group>
    {/* Miltað */}
    <group position={sima ? [3.95, 0.1, 0] : [4.05, -0.15, 0]}>
      <group ref={milta} rotation={[0.1, -0.3, 0.25]} scale={1}><mesh geometry={G.milta} material={miltad} scale={0.86} raycast={() => null} /><mesh position={[-0.42, -0.05, 0.05]} rotation={[0, 0, 1.35]} material={e.aed} raycast={() => null}><capsuleGeometry args={[0.07, 0.4, 8, 16]} /></mesh></group>
      <Merki position={[0, 1.75, 0.2]} texti={a.mi > 1.3 ? 'Stækkað milta' : 'Milta'} flokkur={a.mi > 1.3 ? 'fremst' : 'daufur'} />
    </group>
  </group>
}
