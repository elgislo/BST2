import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Andlitid, puls, svipur } from '../../maena/Andlitid'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Gluggi, mjoslanga } from './sameiginlegt/gluggi'

/** th: æðin þrýstir á taugina. my: mýelín sem er farið. ve: styrkur kastsins. ly: lyf á natríumgöngum. pu: púði á milli æðar og taugar. */
const STIG = [
  { th: 0, my: 0, ve: 0, ly: 0, pu: 0, merki: 'Snerting er sársaukalaus', nar: 'Æðin er laus frá tauginni' },
  { th: 0.75, my: 0.1, ve: 0, ly: 0, pu: 0, merki: 'Engin einkenni enn', nar: 'Æðin leggst að tauginni' },
  { th: 1, my: 0.6, ve: 0.35, ly: 0, pu: 0, merki: 'Snerting stingur', nar: 'Mýelínið eyðist' },
  { th: 1, my: 1, ve: 1, ly: 0, pu: 0, merki: 'Snerting kveikir kast', nar: 'Boðin hlaupa á milli þráða' },
  { th: 0.9, my: 0.75, ve: 0, ly: 0, pu: 0, merki: 'Hlé á milli kasta', nar: 'Þræðirnir eru enn berir' },
  { th: 1, my: 1, ve: 0.08, ly: 1, pu: 0, merki: 'Snerting kveikir ekki kast', nar: 'Lyfið róar þræðina' },
  { th: 0, my: 0.35, ve: 0, ly: 0, pu: 1, merki: 'Snerting er sársaukalaus', nar: 'Púði heldur æðinni frá' },
]
const HR = 6.5, SN = 1, KA = 1.9, KE = 4.8, THR = 7, BUT = 15
/** Greinar þrenndartaugarinnar í húðinni hægra megin: [x, y] í hnitum andlitsins. */
const GREINAR: [number, number][][] = [
  [[-7.5, 1.7], [-6.8, 2.9], [-5.3, 3.9], [-3.6, 4.7], [-2.7, 6.6], [-2.4, 8.4]], [[-5.3, 3.9], [-4.6, 5.8], [-4.4, 7.6]],
  [[-7.5, 0], [-6.9, -0.7], [-5.2, -1.1], [-3.8, -1.7], [-2.7, -2.7], [-2, -3.9]], [[-3.8, -1.7], [-2.6, -1.3], [-1.7, -0.9]], [[-3.8, -1.7], [-3.6, -3], [-3.3, -4]],
  [[-7.5, -0.8], [-7.3, -3], [-6.6, -5.1], [-4.9, -6.6], [-3.1, -7.3], [-1.6, -7.7]], [[-6.6, -5.1], [-5, -5], [-3.8, -5.3]],
]
/** Andlit með greinum þrenndartaugarinnar og stækkuð mynd af tauginni þar sem æð þrýstir á hana. */
export function Threnndartaugin({ s, stig }: Senueigindi) {
  const n = s === 1 && stig === 1 ? 3 : stig, a = STIG[n], sima = useThree((q) => q.size.width < q.size.height), g = useNet('hofud')
  const TH = useMjukt(a.th, 0.8), MY = useMjukt(a.my, 0.6), VE = useMjukt(a.ve, 1), LY = useMjukt(a.ly, 0.8), PU = useMjukt(a.pu, 0.9), T = useRef(0), sv = useMemo(svipur, []), aed = useRef<THREE.Group>(null), fing = useRef<THREE.Mesh>(null), pudi = useRef<THREE.Mesh>(null)
  const my = useVef({ a: '#e8c860', b: '#b08c30', tid: 5, hryf: 0.01, gljai: 0.6 }), aedE = useVef({ a: '#c83038', b: '#8a1620', tid: 5, hryf: 0.01, gljai: 0.7 }), pudE = useVef({ a: '#e4e0d8', b: '#b8b0a4', tid: 9, hryf: 0.05, gljai: 0.1 })
  const E = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.4, clearcoat: 0.6, envMapIntensity: 0.4, ...x }); return { taug: m('#e8c050'), v1: m('#a89868'), thr: m('#c8a8b0'), sars: m('#d8887c'), lyf: m('#50d8a0'), hringur: m('#8cc8ff', { transparent: true, opacity: 0.8, depthWrite: false, emissive: '#2a6ab0', emissiveIntensity: 0.4 }) } }, [])
  /** Yfirborð andlitsins á staðnum x, y. */
  const grein = useMemo(() => {
    const P = g.hud.attributes.position, z = (x: number, y: number) => { let b = -99; for (let r = 0.45; r < 2.5 && b < -50; r += 0.4) for (let i = 0; i < P.count; i++) if (Math.abs(P.getX(i) - x) < r && Math.abs(P.getY(i) - y) < r && P.getZ(i) > b) b = P.getZ(i); return b }
    const hud = new THREE.Mesh(g.hud, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })), ge = new THREE.Raycaster(), nid = new THREE.Vector3(0, 0, -1), yf = (x: number, y: number) => { ge.set(new THREE.Vector3(x, y, 40), nid); return Math.max(z(x, y), ge.intersectObject(hud)[0]?.point.z ?? -99) }
    return GREINAR.map((l) => { const c = new THREE.CatmullRomCurve3(l.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal'); const q = c.getSpacedPoints(26).map((p) => new THREE.Vector3(p.x, p.y, yf(p.x, p.y) + 0.13)); for (let u = 0; u < 3; u++) { const zz = q.map((p) => p.z); for (let i = 1; i < 26; i++) q[i].z = Math.max(zz[i] - 0.06, (zz[i - 1] + zz[i] + zz[i + 1]) / 3) } return new THREE.CatmullRomCurve3(q) })
  }, [g])
  const G = useMemo(() => {
    const ror = (i: number[]) => mergeGeometries(i.map((k) => new THREE.TubeGeometry(grein[k], 60, k === 0 || k === 2 || k === 5 ? 0.16 : 0.11, 10)))!
    const lykkja = new THREE.CatmullRomCurve3(([[-0.6, 0.52, 0], [-0.4, 0.44, 0.04], [-0.16, 0.2, 0.08], [0.06, 0.12, 0.1], [0.28, 0.22, 0.08], [0.44, 0.46, 0.04], [0.6, 0.54, 0]] as P3[]).map((p) => new THREE.Vector3(...p)))
    return { v1: ror([0, 1]), v23: ror([2, 3, 4, 5, 6]), aed: mjoslanga(lykkja, 70, () => 0.115, 20), but: new THREE.CapsuleGeometry(0.5, 1.2, 6, 14).rotateZ(Math.PI / 2), thr: new THREE.CylinderGeometry(1, 1, 1.78, 10).rotateZ(Math.PI / 2), pudi: new THREE.SphereGeometry(1, 30, 20), hr: new THREE.TorusGeometry(1, 0.09, 10, 50) }
  }, [grein]), v = useMemo(() => new THREE.Vector3(), []), RA = useMemo(() => new THREE.Color('#ff2a1c'), []), GU = useMemo(() => new THREE.Color('#e8c050'), [])
  const kast = () => mjuk(KA, KA + 0.2, T.current) * mjuk(KE, KE - 0.5, T.current) * VE.current
  useFrame((_, dt) => {
    T.current = (T.current + Math.min(dt, 0.05)) % HR; const t = T.current, k = kast(), sl = Math.pow(Math.max(0, Math.sin(t * 5.8)), 3)
    E.taug.color.copy(GU).lerp(RA, k * (0.75 + 0.25 * Math.sin(t * 26))); E.taug.emissive.copy(RA); E.taug.emissiveIntensity = 0.45 * k * (0.7 + 0.3 * Math.sin(t * 26))
    if (aed.current) { aed.current.position.y = lerp(0.14, 0, TH.current) + 0.07 * PU.current - 0.018 * sl; aed.current.scale.setScalar(1 + 0.05 * sl) }
    if (pudi.current) { pudi.current.visible = PU.current > 0.04; pudi.current.scale.set(0.26 * PU.current, 0.085 * PU.current, 0.14 * PU.current) }
    if (fing.current) { const u = (t - SN + 0.3) / 0.9, m = u > 0 && u < 1; fing.current.visible = m; if (m) fing.current.scale.setScalar(0.25 + 1.1 * u) ; E.hringur.opacity = m ? 0.9 * (1 - u) : 0 }
  })
  const virk = stig || s, IP: P3 = sima ? [-1.2, -3.1, 0] : [4.1, 0.35, 0], IK = sima ? 1 : 1.1
  /** Þræðirnir í tauginni. Efstu tveir liggja undir æðinni og missa mýelínið fyrst. */
  const thr = (j: number, x: number): [number, number] => { const y0 = 0.02 - j * 0.115, dd = 0.13 * TH.current * Math.exp(-(((x - 0.06) / 0.24) ** 2)) * (1 - j / 7); return [y0 - dd, 0.02 + 0.05 * ((j % 2) - 0.5)] }
  const bert = (j: number, x: number) => mjuk(0.1, 0.5, MY.current * 1.35 - Math.abs(x - 0.06) * 2.4 - j * 0.16)
  return <group position={sima ? [0, 2.2, 0] : [0, 0, 0]} scale={sima ? 0.72 : 1}>
    <group position={sima ? [0, 0.45, 0] : [-0.3, 0.25, 0]} rotation={[0, sima ? 0.25 : 0.42, 0]} scale={sima ? 0.2 : 0.205}>
      <Andlitid f={() => { const k = kast(), t = T.current, bl = puls(t, 5.4, 5.8, 0.12); sv.lok = [Math.max(bl, k), Math.max(bl, 0.75 * k)]; sv.bros = [0.55 * k * (1 + 0.15 * Math.sin(t * 30)), 0]; sv.brun = [0, 0]; sv.sig = [0, 0]; return sv }} />
      <mesh geometry={G.v1} material={E.v1} raycast={() => null} /><mesh geometry={G.v23} material={E.taug} raycast={() => null} />
      {/* Snerting við nefið */}
      <mesh ref={fing} geometry={G.hr} material={E.hringur} position={[-2.1, -3.6, 8.9]} rotation={[0.1, -0.25, 0]} renderOrder={6} raycast={() => null} />
      <Agnir n={9} litur="#5ab4ff" ljos={0.8} f={(i, _t, o) => { const u = (T.current - SN - i * 0.045) / 0.85; if (u < 0 || u > 1) return false; grein[2].getPointAt(1 - u, v); o.position.copy(v); o.position.z += 0.2; o.scale.setScalar(0.26 - 0.014 * i) }}><sphereGeometry args={[1, 12, 9]} /></Agnir>
      <Agnir n={70} litur="#ff4a3c" ljos={0.9} f={(i, _t, o) => { const k = kast(); if (slembi(i, 1) > k) return false; const c = grein[[2, 5, 3, 4, 6, 2, 5][i % 7]], u = (slembi(i, 2) + T.current * 1.1) % 1; c.getPointAt(u, v); o.position.copy(v); o.position.z += 0.2; o.scale.setScalar(0.24 * Math.min(1, u * 8, (1 - u) * 8)) }}><octahedronGeometry args={[1, 0]} /></Agnir>
    </group>
    <Merki position={sima ? [1.1, -2.6, 1] : [-0.3, -2.75, 1]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
    <Merki position={sima ? [0, 3.4, 0.6] : [-0.3, 3.2, 0.6]} texti="Snerting" flokkur="daufur" breyta={(e) => { const t = T.current, x = t > SN - 0.3 && t < KA ? 'Snerting' : kast() > 0.15 ? 'Verkjakast' : 'Enginn verkur'; if (e.textContent !== x) e.textContent = x }} />
    <Gluggi p={IP} k={IK} sima={sima} botn="#34283c">
      <Eintok n={THR} geo={G.thr} efni={E.thr} f={(j, o) => { const [y, z] = thr(j, -0.9); const L = Math.sqrt(Math.max(0, 0.86 - y * y)); o.position.set(0, y, z); o.scale.set(L / 0.9, 0.018, 0.018); if (TH.current > 0.02 && j < 5) return false }} />
      {/* Bognir þræðir þar sem æðin þrýstir */}
      <Eintok n={5 * 26} geo={G.pudi} efni={E.thr} f={(i, o) => { if (TH.current <= 0.02) return false; const j = i % 5, x = lerp(-0.88, 0.88, Math.floor(i / 5) / 25), [y, z] = thr(j, x); if (Math.hypot(x, y) > 0.9) return false; o.position.set(x, y, z); o.scale.set(0.05, 0.02, 0.02) }} />
      <Eintok n={THR * BUT} geo={G.but} efni={my} f={(i, o) => { const j = i % THR, x = lerp(-0.84, 0.84, (Math.floor(i / THR) + 0.5) / BUT) + (j % 2 ? 0.03 : 0), [y, z] = thr(j, x), k = 1 - bert(j, x); if (k < 0.06 || Math.hypot(x, y) > 0.87) return false; const [y1] = thr(j, x + 0.05); o.position.set(x, y, z); o.rotation.z = Math.atan2(y1 - y, 0.05); o.scale.set(0.047 * (0.6 + 0.4 * k), 0.046 * k + 0.008, 0.046 * k + 0.008) }} />
      <group ref={aed}><mesh geometry={G.aed} material={aedE} raycast={() => null} /></group>
      <mesh ref={pudi} geometry={G.pudi} material={pudE} position={[0.06, 0.1, 0.08]} raycast={() => null} />
      {/* Boð um snertingu á efsta þræðinum */}
      <Agnir n={30} litur="#5ab4ff" ljos={0.8} f={(i, t, o) => { const u = (i / 30 + t * 0.3) % 1, hr = Math.sin(u * 40 + i) > -2, x = lerp(-0.86, 0.86, u), j = i % 3 === 0 ? 0 : i % 3 === 1 ? 2 : 4, bid = T.current > SN && T.current < KE; if (!hr || (!bid && i % 5 > 1)) return false; const [y, z] = thr(j, x); o.position.set(x, y, z + 0.06); o.scale.setScalar(0.022 * Math.min(1, u * 9, (1 - u) * 9)) }}><sphereGeometry args={[1, 10, 8]} /></Agnir>
      {/* Neistar sem hlaupa á milli berra þráða og hrinan sem fer til heilans */}
      <Agnir n={34} litur="#ff4a3c" ljos={0.9} f={(i, t, o) => { const k = kast(); if (slembi(i, 3) > k * 1.05) return false; const u = (slembi(i, 4) + t * 1.4) % 1, x = 0.06 + 0.32 * (slembi(i, 5) - 0.5), j = i % 3, [y0] = thr(j, x), [y1, z] = thr(j + 1, x); o.position.set(x + 0.03 * Math.sin(u * 20 + i), lerp(y0, y1, u), z + 0.08); o.rotation.z = i; o.scale.setScalar(0.019) }}><octahedronGeometry args={[1, 0]} /></Agnir>
      <Agnir n={44} litur="#ff4a3c" ljos={0.9} f={(i, t, o) => { const k = kast(); if (slembi(i, 6) > k * 1.05) return false; const u = (i / 44 + t * 0.7) % 1, x = lerp(0.06, 0.86, u), j = i % 2 ? 1 : 3, [y, z] = thr(j, x); o.position.set(x, y, z + 0.06); o.scale.setScalar(0.024 * Math.min(1, u * 9, (1 - u) * 9)) }}><octahedronGeometry args={[1, 0]} /></Agnir>
      <Eintok n={18} geo={G.pudi} efni={E.lyf} f={(i, o, t) => { const k = mjuk(i / 24, i / 24 + 0.2, LY.current); if (k < 0.03) return false; const x = 0.06 + 0.5 * (slembi(i, 7) - 0.5), j = i % 4, [y, z] = thr(j, x); o.position.set(x, y + 0.035 + 0.2 * (1 - k), z + 0.07); o.scale.setScalar(0.02 * k * (1 + 0.08 * Math.sin(t * 3 + i))) }} />
    </Gluggi>
    {!sima && <Merki position={[IP[0], IP[1] + 1.3 * IK, 0.4]} texti="Taugin við heilastofninn" flokkur="daufur" />}
    <Merki position={[IP[0], IP[1] - (sima ? 1.14 : 1.24) * IK, 0.4]} texti={a.nar} flokkur={virk ? '' : 'daufur'} />
  </group>
}
