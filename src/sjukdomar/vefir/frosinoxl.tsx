import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { um } from '../../stodkerfi/lidir/beinasafn'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Gluggi } from './sameiginlegt/gluggi'

/** hr: hreyfing, 1 er full. bo: bólga. st: stífur og þykkur liðpoki. ve: verkur. ko: kollagen í glugganum. ly: steri í liðnum. va: vatnsþensla. */
const STIG = [
  { hr: 1, bo: 0, st: 0, ve: 0, ko: 0.12, ly: 0, va: 0, merki: 'Liðpokinn er laus og víður', nar: 'Lausir þræðir' },
  { hr: 0.72, bo: 1, st: 0.3, ve: 1, ko: 0.35, ly: 0, va: 0, merki: 'Sárt, einkum á nóttunni', nar: 'Bólga í liðhimnunni' },
  { hr: 0.2, bo: 0.45, st: 1, ve: 0.55, ko: 1, ly: 0, va: 0, merki: 'Liðpokinn skreppur saman', nar: 'Þéttur bandvefur' },
  { hr: 0.45, bo: 0.1, st: 0.6, ve: 0.15, ko: 0.65, ly: 0, va: 0, merki: 'Hreyfingin kemur aftur', nar: 'Bandvefurinn losnar' },
  { hr: 0.93, bo: 0, st: 0.1, ve: 0, ko: 0.2, ly: 0, va: 0, merki: 'Öxlin hreyfist aftur', nar: 'Þræðirnir eru lausari' },
  { hr: 0.42, bo: 0.15, st: 0.8, ve: 0.2, ko: 0.85, ly: 1, va: 0, merki: 'Bólgan og verkurinn minnka', nar: 'Færri bólgufrumur' },
  { hr: 0.5, bo: 0.2, st: 0.5, ve: 0.25, ko: 0.8, ly: 0.5, va: 1, merki: 'Vökvinn þenur liðpokann', nar: 'Þræðirnir togna' },
  { hr: 0.7, bo: 0.1, st: 0.4, ve: 0.15, ko: 0.45, ly: 0, va: 0, merki: 'Öxlin liðkast', nar: 'Færri þéttir þræðir' },
]
const v3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)
/** Miðja liðkúlunnar, stefnan að grunnu skálinni á herðablaðinu og stefnan niður í legginn. */
const MI = v3(-0.03, 2.79, 0), DA = v3(-0.72, -0.08, -0.69).normalize(), DB = v3(0.62, -0.72, 0.1).normalize(), UPP = v3(0, 1, 0), NU = 26, NV = 48, BEYGJA = -1.35
const hringur = (d: THREE.Vector3, r: number, f: number) => { const a = UPP.clone().addScaledVector(d, -UPP.dot(d)).normalize(), b = d.clone().cross(a); return Array.from({ length: NV + 1 }, (_, j) => { const w = (j / NV) * Math.PI * 2; return d.clone().multiplyScalar(f).addScaledVector(a, Math.cos(w) * r).addScaledVector(b, Math.sin(w) * r) }) }
const HA = hringur(DA, 0.25, 0.17), HB = hringur(DB.clone().negate(), 0.29, -0.14)
/** Liðpokinn: yfirborð á milli brúnar skálarinnar og háls upphandleggsins, reiknað upp á nýtt í hverjum ramma. */
const poki = () => { const g = new THREE.BufferGeometry(), ix: number[] = [], W = NV + 1; for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) { const a = i * W + j; ix.push(a, a + 1, a + W, a + 1, a + W + 1, a + W) } g.setAttribute('position', new THREE.BufferAttribute(new Float32Array((NU + 1) * W * 3), 3)); g.setIndex(ix); g.boundingSphere = new THREE.Sphere(v3(0, 0, 0), 20); return g }
const NK = 150
/** Öxl með liðpoka sem hreyfist eins langt og hann leyfir og stækkuð mynd af pokanum. */
export function Frosinoxl({ s, stig }: Senueigindi) {
  const n = s === 1 && stig === 1 ? 2 : stig, a = STIG[n], sima = useThree((q) => q.size.width < q.size.height), g = useNet('stod-armur'), bf = useNet('blodfrumur')
  const HR = useMjukt(a.hr, 0.7), BO = useMjukt(a.bo, 0.7), ST = useMjukt(a.st, 0.6), VE = useMjukt(a.ve, 0.8), KO = useMjukt(a.ko, 0.6), LY = useMjukt(a.ly, 0.9), VA = useMjukt(a.va, 0.7), T = useRef(0), armur = useRef<THREE.Group>(null), togn = useRef(0)
  const bein = useVef({ a: '#dccdaa', b: '#a8946f', tid: 5, hryf: 0.01, gljai: 0.3 }), hold = useVef({ a: '#c89078', b: '#a06a58', tid: 4, hryf: 0.01, gljai: 0.4 })
  const E = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.4, clearcoat: 0.5, envMapIntensity: 0.4, ...x }); return { poki: m('#e8c8b0', { transparent: true, opacity: 0.6, side: THREE.DoubleSide, clearcoat: 0.8 }), kol: m('#ffffff', { roughness: 0.5 }), bol: m('#6a8ae0'), fib: m('#8c6cb0'), kj: m('#40286c') } }, [])
  const G = useMemo(() => ({ poki: poki(), kula: new THREE.SphereGeometry(1, 22, 16), kol: new THREE.CapsuleGeometry(0.02, 0.34, 4, 8).rotateZ(Math.PI / 2) }), []), W = useMemo(() => ({ q: new THREE.Quaternion(), z: new THREE.Quaternion(), a: v3(0, 0, 0), b: v3(0, 0, 0), d: v3(0, 0, 0), Z: v3(0, 0, 1), Y: v3(0, 1, 0) }), [])
  const HEIL = useMemo(() => new THREE.Color('#e8ccb4'), []), RAUD = useMemo(() => new THREE.Color('#d8483c'), []), STIF = useMemo(() => new THREE.Color('#b87868'), []), LJOS = useMemo(() => new THREE.Color('#ecdcb8'), [])
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const t = (T.current + 1.2) % 10, h = HR.current, lyfta = mjuk(0.4, 2.2, t) * mjuk(4.4, 2.8, t), snua = mjuk(5.2, 6.7, t) * mjuk(9, 7.4, t), th = 0.08 + lyfta * 1.36 * lerp(0.24, 1, h), fi = -0.25 + snua * 1.25 * lerp(0.05, 1, h); togn.current = Math.max(lyfta, snua)
    W.q.setFromAxisAngle(W.Z, th).multiply(W.z.setFromAxisAngle(W.Y, fi)); if (armur.current) um(armur.current, MI.toArray(), W.q)
    // Slakinn neðst í pokanum hverfur þegar handleggnum er lyft eða þegar pokinn er stífur.
    const slaki = (1 - ST.current) * (1 - 0.85 * mjuk(0.1, 1.3, th)), P = G.poki.attributes.position.array as Float32Array; let k = 0
    for (let i = 0; i <= NU; i++) for (let j = 0; j <= NV; j++) {
      const u = i / NU, bu = Math.sin(Math.PI * u); W.a.copy(HA[j]); W.b.copy(HB[j]).applyQuaternion(W.q); const ra = W.a.length(), rb = W.b.length(); W.d.copy(W.a).normalize().lerp(W.b.normalize(), u).normalize()
      const nidur = Math.max(0, -W.d.y), f = lerp(ra, rb, u) + bu * (0.035 + 0.03 * ST.current + 0.1 * VA.current * (0.9 + 0.1 * Math.sin(T.current * 1.4)) + 0.02 * BO.current + slaki * nidur * nidur * (0.2 + 0.03 * Math.sin(j * 1.9 + u * 5)))
      P[k++] = MI.x + W.d.x * f; P[k++] = MI.y + W.d.y * f; P[k++] = MI.z + W.d.z * f
    }
    G.poki.attributes.position.needsUpdate = true; G.poki.computeVertexNormals()
    E.poki.color.copy(HEIL).lerp(STIF, ST.current * 0.8).lerp(RAUD, BO.current * 0.75); E.poki.opacity = lerp(0.55, 0.92, Math.max(ST.current, BO.current * 0.7)) - 0.2 * VA.current
  })
  const virk = stig || s, IP: P3 = sima ? [-1.2, -3.15, 0] : [4.1, 0.35, 0], IK = sima ? 1 : 1.1
  const kol = (i: number, o: THREE.Object3D) => { if (slembi(i, 1) > 0.25 + 0.75 * KO.current) return false; const w = i * 2.399963, r = 0.8 * Math.sqrt((i + 0.5) / NK), k = KO.current, tg = VA.current; o.position.set(Math.cos(w) * r, Math.sin(w) * r * (1 - 0.1 * k * (1 - tg)) + 0.02 * Math.sin(T.current + i), 0.05 * slembi(i, 2)); o.rotation.z = (slembi(i, 3) - 0.5) * lerp(3, 0.9, k) * (1 - 0.5 * tg) + 0.3; const m = r > 0.68 ? 0.6 : 1; o.scale.set(m * lerp(0.85, 1.05, tg), lerp(0.7, 1.7, k), 1) }
  return <group position={sima ? [0, 2.2, 0] : [0, 0, 0]} scale={sima ? 0.72 : 1}>
    <group position={sima ? [-0.75, -1.35, 0] : [-1.05, -1.5, 0]} scale={sima ? 1.1 : 1.18}><group>
      <mesh geometry={g.herdablad} material={bein} raycast={() => null} /><mesh geometry={g.vidbein} material={bein} raycast={() => null} />
      <group ref={armur}><mesh geometry={g.upparmsbein} material={bein} raycast={() => null} /><group rotation={[BEYGJA, 0, 0]}><mesh geometry={g.oln} material={bein} raycast={() => null} /><mesh geometry={g.sveif} material={bein} raycast={() => null} /><mesh geometry={g.hond} material={hold} raycast={() => null} /></group></group>
      <mesh geometry={G.poki} material={E.poki} renderOrder={4} raycast={() => null} />
      <Agnir n={44} litur="#ff5a3c" ljos={0.9} f={(i, t, o) => { if (slembi(i, 4) > VE.current * (0.45 + 0.55 * togn.current)) return false; const u = (slembi(i, 5) + t * 0.45) % 1, w = slembi(i, 6) * 6.283; o.position.set(lerp(MI.x + 0.3 * Math.cos(w), -0.95, u), lerp(MI.y + 0.3 * Math.sin(w), 3.75, u), 0.45); o.scale.setScalar(0.03 * Math.min(1, u * 8, (1 - u) * 8)) }}><sphereGeometry args={[1, 12, 9]} /></Agnir>
      <Agnir n={60} litur="#58c8e8" ljos={0.4} f={(i, t, o) => { if (slembi(i, 7) > Math.max(LY.current, VA.current)) return false; const w = slembi(i, 8) * 6.283, z = slembi(i, 9) * 1.4 - 0.4, r = 0.4 + 0.09 * VA.current; o.position.set(MI.x + r * Math.cos(w + 0.1 * t) * Math.sqrt(1 - z * z * 0.8), MI.y + r * Math.sin(w + 0.1 * t) * Math.sqrt(1 - z * z * 0.8), MI.z + r * z * 0.9 + 0.05); o.scale.setScalar(0.024) }}><sphereGeometry args={[1, 10, 8]} /></Agnir>
    </group></group>
    <Merki position={sima ? [1.3, -2.65, 0.8] : [-0.6, 2.95, 0.8]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />{!sima && <><Merki position={[-1.95, 0.05, 0.2]} texti="Herðablað" flokkur="daufur" /><Merki position={[-0.95, 1.5, 0.7]} hlid={60} texti="Liðpoki" flokkur="lina" /></>}
    <Gluggi p={IP} k={IK} sima={sima} botn="#7c4844">
      <Eintok n={NK} geo={G.kol} efni={E.kol} f={kol} lita={(i, c) => c.copy(LJOS).lerp(STIF, 0.25 * KO.current * slembi(i, 10))} />
      {[0, 1].map((m) => <Eintok key={m} n={26} geo={G.kula} efni={m ? E.kj : E.fib} f={(i, o, t) => { const k = mjuk(slembi(i, 11) - 0.06, slembi(i, 11) + 0.06, 0.12 + 0.88 * KO.current); if (k < 0.03) return false; const w = i * 2.399963 + 1, r = 0.74 * Math.sqrt((i + 0.5) / 26); o.position.set(Math.cos(w) * r + 0.01 * Math.sin(t + i), Math.sin(w) * r, m ? 0.15 : 0.11); o.rotation.z = 0.3 + (slembi(i, 12) - 0.5) * 1.2; if (m) o.scale.set(0.045 * k, 0.026 * k, 0.03); else o.scale.set(0.15 * k, 0.042 * k, 0.045) }} />)}
      <Eintok n={34} geo={bf.eitilfruma} efni={E.bol} f={(i, o, t) => { const k = mjuk(slembi(i, 13) - 0.05, slembi(i, 13) + 0.08, BO.current * 1.05 * (1 - 0.6 * LY.current)); if (k < 0.03) return false; const w = slembi(i, 14) * 6.283 + 0.05 * Math.sin(t * 0.4 + i), r = 0.8 * Math.sqrt(slembi(i, 15)); o.position.set(Math.cos(w) * r, Math.sin(w) * r, 0.2); o.rotation.set(t * 0.3 + i, i, 0); o.scale.setScalar(0.08 * k) }} />
      <Agnir n={40} litur="#58c8e8" ljos={0.4} f={(i, t, o) => { if (slembi(i, 16) > Math.max(LY.current, VA.current)) return false; const w = slembi(i, 17) * 6.283 + 0.1 * t, r = 0.84 * Math.sqrt(slembi(i, 18)); o.position.set(Math.cos(w) * r, Math.sin(w) * r, 0.24); o.scale.setScalar(0.024) }}><octahedronGeometry args={[1, 0]} /></Agnir>
    </Gluggi>
    <Merki position={[IP[0], IP[1] - (sima ? 1.14 : 1.24) * IK, 0.4]} texti={a.nar} flokkur={virk ? '' : 'daufur'} />
  </group>
}
