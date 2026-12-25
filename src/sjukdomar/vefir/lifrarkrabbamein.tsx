import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { useBodefni } from './sameiginlegt/bodefni'
import { useLifur } from './sameiginlegt/lifur'

/** o: örvefur og hnútar. ae: stærð fyrsta æxlisins. fl: önnur æxli. sl: slagæðar æxlisins. po: æxli inni í portæð. kr: krabbameinsfrumur í stækkuðu myndinni. br: brennt svæði. ku: kúlur sem loka slagæðinni. dr: drep. on: T-frumur. */
const STIG = [
  { o: 0, ae: 0, fl: 0, sl: 0, po: 0, kr: 0, br: 0, ku: 0, dr: 0, on: 0, merki: 'Slétt og mjúk lifur', nar: 'Einfaldar raðir af frumum' },
  { o: 0.95, ae: 0, fl: 0, sl: 0, po: 0, kr: 0.12, br: 0, ku: 0, dr: 0, on: 0, merki: 'Hnútar og örvefur', nar: 'Frumur skipta sér oftar' },
  { o: 1, ae: 0.42, fl: 0, sl: 0.35, po: 0, kr: 0.55, br: 0, ku: 0, dr: 0, on: 0, merki: 'Lítið æxli', nar: 'Raðirnar þykkna' },
  { o: 1, ae: 0.95, fl: 0.55, sl: 1, po: 0.15, kr: 1, br: 0, ku: 0, dr: 0, on: 0, merki: 'Æxlið fær eigin slagæðar', nar: 'Þykkar og óreglulegar raðir' },
  { o: 1.1, ae: 1.2, fl: 1, sl: 1, po: 1, kr: 1, br: 0, ku: 0, dr: 0.35, on: 0, merki: 'Mörg æxli', nar: 'Þykkar og óreglulegar raðir' },
  { o: 1, ae: 0, fl: 0, sl: 0, po: 0, kr: 0.1, br: 1, ku: 0, dr: 0, on: 0, merki: 'Brennt svæði', nar: 'Lifrin er áfram skorpin' },
  { o: 1, ae: 0.82, fl: 0.5, sl: 1, po: 0.15, kr: 0.85, br: 0, ku: 1, dr: 1, on: 0, merki: 'Slagæðin er lokuð', nar: 'Frumurnar fá lítið súrefni' },
  { o: 1.1, ae: 0.8, fl: 0.6, sl: 0.3, po: 0.6, kr: 0.75, br: 0, ku: 0, dr: 0.6, on: 1, merki: 'T-frumur ráðast á æxlið', nar: 'T-frumur þekkja frumurnar' },
]
const PI = Math.PI
/** Staðir æxlanna á lifrinni, séð framan frá: x, y og stærð. Það fyrsta er aðalæxlið. */
const STADIR: [number, number, number][] = [[-1.35, 0.1, 0.78], [0.35, 0.75, 0.42], [-2.2, 1.05, 0.34], [-0.35, -0.75, 0.36], [1.35, 0.55, 0.3], [-2.05, -0.75, 0.32]]
/** Slagæðar að aðalæxlinu, séð framan frá. */
const GREINAR: [number, number][][] = [[[0.35, -1.05], [-0.1, -0.5], [-0.55, -0.35], [-0.95, -0.1]], [[0.15, -0.75], [-0.05, 0.05], [-0.45, 0.5], [-0.95, 0.45]], [[-0.3, -0.42], [-0.75, -0.8], [-1.2, -0.75], [-1.4, -0.45]]]
const kr = (p: THREE.Vector3[]) => new THREE.CatmullRomCurve3(p, false, 'centripetal')
const PORT = kr(([[1.75, -4.4, 0.35], [1.5, -3.6, 0.65], [0.85, -2.9, 0.9], [0.7, -2.1, 1.0], [0.35, -1.5, 0.95], [0.15, -0.95, 0.65]] as P3[]).map((p) => new THREE.Vector3(...p)))
const DREP = /* glsl */ `float n=vs(vO*2.4),m=vs(vO*6.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.28,.32,.08),smoothstep(.6,.85,m)*.6);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.16,.1,.08),vec3(.3,.2,.13),m),clamp(kD*1.7-n*.9,0.,1.)*.95);`
const RADIR = 5, DALKAR = 9, NF = RADIR * DALKAR * 3
/** Lifur með skorpulifur þar sem æxli vaxa. Litla myndin sýnir raðir lifrarfrumna. */
export function Hnutarnir({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), bf = useNet('blodfrumur')
  const O = useMjukt(a.o, 0.6), AE = useMjukt(a.ae, 0.5), FL = useMjukt(a.fl, 0.4), SL = useMjukt(a.sl, 0.5), PO = useMjukt(a.po, 0.4), KR = useMjukt(a.kr, 0.5), BR = useMjukt(a.br, 0.6), KU = useMjukt(a.ku, 0.35), DR = useMjukt(a.dr, 0.4), ON = useMjukt(a.on, 0.4), T = useRef(0), lifur = useRef<THREE.Mesh>(null), aex = useRef<(THREE.Group | null)[]>([]), brun = useRef<THREE.Mesh>(null), tappi = useRef<THREE.Mesh>(null), ror = useRef<(THREE.Mesh | null)[]>([])
  const { e, u, g } = useLifur(), { e: mein, u: um } = useBodefni({ a: '#c8b070', b: '#8e7238', tid: 4, hryf: 0.05, gljai: 0.55 }, 'lifraraexli', DREP, { kD: 0 })
  const slag = useVef({ a: '#d02c30', b: '#8a1016', tid: 5, hryf: 0.01, gljai: 0.7 }), brennt = useVef({ a: '#4a342a', b: '#241812', tid: 5, hryf: 0.06, gljai: 0.15 }), fruma = useVef({ a: '#c07858', b: '#8a4a38', tid: 4, hryf: 0.04, gljai: 0.4 }), ill = useVef({ a: '#c09a60', b: '#86602e', tid: 4, hryf: 0.05, gljai: 0.4 }), kj = useVef({ a: '#5c2c6c', b: '#321440', tid: 5, hryf: 0.04 }), raud = useVef({ a: '#c8262c', b: '#8e1218', tid: 4, hryf: 0.01, gljai: 0.7 }), kula = useVef({ a: '#6a9ad0', b: '#3a6498', tid: 3, hryf: 0.01, gljai: 0.8 }), tf = useVef({ a: '#4c8ee0', b: '#2450a0', tid: 5, hryf: 0.05, gljai: 0.6 })
  const M = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.45, clearcoat: 0.4, envMapIntensity: 0.4, ...x }); return { port: m('#4a62b8', { transparent: true, opacity: 0.42, roughness: 0.25, depthWrite: false }), umgjord: m('#8a96a8', { metalness: 0.3 }), botn: m('#3a1c20', { clearcoat: 0, roughness: 0.9 }) } }, [])
  const G = useMemo(() => {
    const geisli = new THREE.Raycaster(), net = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })), att = new THREE.Vector3(0, 0, -1)
    const fram = (x: number, y: number) => { geisli.set(new THREE.Vector3(x, y, 6), att); const h = geisli.intersectObject(net)[0]; return h ? { p: h.point.clone(), n: h.face!.normal.clone() } : { p: new THREE.Vector3(x, y, 0.6), n: new THREE.Vector3(0, 0, 1) } }
    const hnott = (fr: number) => { const k = new THREE.IcosahedronGeometry(1, 20), P = k.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), q = 1 + 0.09 * Math.sin(x * 4 + fr) * Math.cos(y * 5 + fr) + 0.07 * Math.sin(z * 7 + x * 5 + fr) + 0.03 * Math.sin(y * 13 + z * 9); P.setXYZ(i, x * q, y * q, z * q) } k.computeVertexNormals(); return k }
    const M0 = fram(STADIR[0][0], STADIR[0][1])
    const greinar = GREINAR.map((l) => kr(l.map(([x, y], i) => { const f = fram(x, y); return f.p.addScaledVector(f.n, 0.05 + 0.04 * i) })))
    /** Æðar sem vefja sig um æxlið sjálft. */
    const krans = mergeGeometries(Array.from({ length: 11 }, (_, i) => { const w = i * 0.571; return new THREE.TubeGeometry(kr(Array.from({ length: 6 }, (_, k) => { const v = 1.35 - k * 0.24, h = w + 0.28 * Math.sin(k * 1.7 + i * 2); return new THREE.Vector3(Math.cos(h) * Math.sin(v), Math.sin(h) * Math.sin(v), Math.cos(v)).multiplyScalar(1.05) })), 30, 0.028, 8) }))!
    const p = new THREE.TubeGeometry(PORT, 80, 0.27, 24), tp = new THREE.TubeGeometry(kr([1, 0.86, 0.72, 0.58, 0.45].map((q) => PORT.getPointAt(q))), 60, 0.205, 20), P = tp.attributes.position, m = new THREE.Vector3(), c = (tp.parameters.path as THREE.Curve<THREE.Vector3>)
    for (let i = 0; i <= 60; i++) { c.getPointAt(i / 60, m); const k = (1 + 0.14 * Math.sin(i * 0.7)) * (1 - 0.9 * mjuk(0.86, 1, i / 60)); for (let j = 0; j <= 20; j++) { const n = i * 21 + j; P.setXYZ(n, m.x + (P.getX(n) - m.x) * k, m.y + (P.getY(n) - m.y) * k, m.z + (P.getZ(n) - m.z) * k) } } tp.computeVertexNormals()
    /** Lifrarslagæðin liggur upp með portæðinni. */
    const stofn = new THREE.TubeGeometry(kr([1, 0, 2, 3, 4].map((_, i) => PORT.getPointAt(i * 0.2).add(new THREE.Vector3(-0.36 + 0.03 * i, 0.05 * i, 0.12))).concat(greinar[0].getPointAt(0))), 70, 0.085, 14)
    return { stofn, stadir: STADIR.map(([x, y]) => fram(x, y)), M0, hnottar: STADIR.map((_, i) => hnott(i * 1.7)), greinar, ror: greinar.map((c, i) => new THREE.TubeGeometry(c, 60, i ? 0.045 : 0.065, 12)), krans, port: p, tappi: tp, kula: new THREE.SphereGeometry(1, 22, 16), fr: new THREE.IcosahedronGeometry(1, 5) }
  }, [g])
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const t = T.current; u.kO.value = O.current; u.kF.value = 0; u.kB.value = 0.25 * Math.min(1, O.current); um.kD.value = DR.current
    if (lifur.current?.morphTargetInfluences) lifur.current.morphTargetInfluences[0] = O.current
    aex.current.forEach((h, i) => { if (!h) return; const k = STADIR[i][2] * (i ? mjuk((i - 1) * 0.13, (i - 1) * 0.13 + 0.4, FL.current) * (0.75 + 0.25 * FL.current) : AE.current) * (1 + 0.008 * Math.sin(t * 1.6 + i)); h.visible = k > 0.02; h.scale.set(k, k, k * 0.72) })
    if (brun.current) { const k = 0.44 * BR.current; brun.current.visible = k > 0.01; brun.current.scale.set(k + 0.001, k + 0.001, 0.16 * BR.current + 0.001) }
    if (tappi.current) { const n = tappi.current.geometry.index!.count; tappi.current.geometry.setDrawRange(0, Math.floor((n * PO.current) / 120) * 120); tappi.current.visible = PO.current > 0.02 }
    ror.current.forEach((r, i) => { if (r) { const n = r.geometry.index!.count; r.geometry.setDrawRange(0, Math.floor((n * mjuk(i * 0.25, i * 0.25 + 0.5, SL.current)) / 72) * 72) } })
  })
  const virk = stig || s, IP: P3 = sima ? [-0.75, -3.52, 0] : [4.15, 0.45, 0], IK = sima ? 1.12 : 1.05, v = useMemo(() => new THREE.Vector3(), [])
  /** Lifrarfrumur í röðum. Lína 0 er heilbrigða röðin. Hinar tvær bætast við þegar raðirnar þykkna. */
  const klefi = (i: number, o: THREE.Object3D, t: number) => {
    const l = i % 3, q = Math.floor(i / 3), r = q % RADIR, d = Math.floor(q / RADIR), K = KR.current, k = l ? mjuk(slembi(i, 1) * 0.6, slembi(i, 1) * 0.6 + 0.35, K) : 1; if (k < 0.03) return 0
    const x = (d - 4) * 0.215 + (l ? 0.1 : 0) + 0.07 * K * (slembi(i, 2) - 0.5), y = (r - 2) * 0.4 + 0.05 * Math.sin(x * 4 + r) + (l ? (l === 1 ? 0.145 : -0.145) : 0) + 0.07 * K * (slembi(i, 3) - 0.5); if (Math.hypot(x, y) > 0.9) return 0
    o.position.set(x, y + 0.006 * Math.sin(t + i), 0.05); o.rotation.z = K * (slembi(i, 4) - 0.5); return k * lerp(1, l ? 0.8 : 0.86, K)
  }
  return <group position={sima ? [-0.12, 2.35, 0] : [-0.15, 0.15, 0]} scale={sima ? 0.72 : 1}>
    <group position={sima ? [0.12, 0, 0] : [-0.35, 0.35, 0]} scale={sima ? 0.62 : 0.86} rotation={[0.08, -0.08, 0]}>
      <mesh ref={lifur} geometry={g} material={e} morphTargetInfluences={[0]} frustumCulled={false} raycast={() => null} />
      {STADIR.map((_, i) => <group key={i} ref={(h) => { aex.current[i] = h }} position={G.stadir[i].p} quaternion={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), G.stadir[i].n)} visible={false}><mesh geometry={G.hnottar[i]} material={mein} raycast={() => null} />{a.sl > 0.5 && <mesh geometry={G.krans} material={slag} raycast={() => null} />}</group>)}
      <mesh ref={brun} geometry={G.hnottar[2]} material={brennt} position={G.M0.p} quaternion={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), G.M0.n)} visible={false} raycast={() => null} />
      {G.ror.map((r, i) => <mesh key={i} ref={(m) => { ror.current[i] = m }} geometry={r} material={slag} raycast={() => null} />)}
      {/* Blóð í slagæðum æxlisins. Það hægir á sér þegar kúlur loka æðinni. */}
      <Agnir n={42} litur="#ff8a70" ljos={0.4} r={0.05} f={(i, t, o) => { if (slembi(i, 5) > SL.current * (1 - 0.95 * KU.current)) return false; const q = (slembi(i, 6) + t * 0.22) % 1; if (q > mjuk((i % 3) * 0.25, (i % 3) * 0.25 + 0.5, SL.current)) return false; G.greinar[i % 3].getPointAt(q, o.position); o.position.z += 0.07; o.scale.setScalar(Math.min(1, q * 9, (1 - q) * 6)) }} />
      <Eintok n={39} geo={G.kula} efni={kula} f={(i, o, t) => { const k = mjuk(slembi(i, 7) * 0.7, slembi(i, 7) * 0.7 + 0.3, KU.current); if (k < 0.02) return false; const mark = lerp(0.55, 0.98, Math.floor(i / 3) / 12); G.greinar[i % 3].getPointAt(mark * k, o.position); o.position.x += 0.035 * Math.sin(i * 2.4); o.position.y += 0.035 * Math.cos(i * 2.4) + 0.004 * Math.sin(t * 2 + i); o.position.z += 0.06; o.scale.setScalar(0.062) }} />
      <mesh geometry={G.stofn} material={slag} raycast={() => null} />
      <mesh ref={tappi} geometry={G.tappi} material={mein} visible={false} raycast={() => null} /><mesh geometry={G.port} material={M.port} renderOrder={3} raycast={() => null} />
      <Agnir n={70} litur="#7a3a86" ljos={0.3} f={(i, t, o) => { const q = (slembi(i, 8) + t * lerp(0.13, 0.05, PO.current)) % 1; if (q > 1 - 0.5 * PO.current) return false; PORT.getPointAt(q, v); const r = 0.2 * Math.sqrt(slembi(i, 9)), w = slembi(i, 10) * 2 * PI; o.position.set(v.x + Math.cos(w) * r, v.y + Math.sin(w) * r * 0.4, v.z + Math.sin(w) * r); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.082 * Math.min(1, q * 12, (1 - q) * 12)) }}><primitive object={bf.raudkorn_ein} attach="geometry" /></Agnir>
      <Eintok n={34} geo={G.fr} efni={tf} f={(i, o, t) => { const k = mjuk(slembi(i, 11) * 0.7, slembi(i, 11) * 0.7 + 0.3, ON.current); if (k < 0.03) return false; const n = i % 6, w = i * 2.4, R = STADIR[n][2] * (n ? FL.current : AE.current), q = lerp(2.4, 1.02, k), h = 0.35 + 0.65 * slembi(i, 12); o.position.copy(G.stadir[n].p); o.position.x += Math.cos(w + 0.06 * Math.sin(t + i)) * R * q * h; o.position.y += Math.sin(w + 0.06 * Math.sin(t + i)) * R * q * h; o.position.z += R * 0.8 * Math.sqrt(1.12 - h * h) + 0.04; o.rotation.set(t * 0.3 + i, i, 0); o.scale.setScalar(0.095 * k) }} />
    </group>
    {/* Smásjármynd: raðir lifrarfrumna og blóð á milli þeirra */}
    <group position={IP} scale={IK} rotation={[0, sima ? 0 : -0.15, 0]}>
      <mesh material={M.botn} position={[0, 0, -0.12]} raycast={() => null}><circleGeometry args={[1, 60]} /></mesh><mesh material={M.umgjord} raycast={() => null}><torusGeometry args={[1.02, 0.045, 14, 80]} /></mesh>
      {[0, 1].map((m) => <Eintok key={m} n={NF} geo={G.fr} efni={m ? ill : fruma} f={(i, o, t) => { const illt = slembi(i, 13) < KR.current; if (illt !== !!m) return false; const k = klefi(i, o, t); if (!k) return false; o.scale.set(0.118 * k, 0.098 * k, 0.07 * k) }} />)}
      <Eintok n={NF} geo={G.kula} efni={kj} f={(i, o, t) => { const k = klefi(i, o, t); if (!k) return false; o.position.z += 0.066 * k; const n = 0.036 * (1 + KR.current * (0.25 + 0.75 * slembi(i, 14))); o.scale.set(n * k, n * k * 0.9, 0.018) }} />
      <Eintok n={44} geo={bf.raudkorn_ein} efni={raud} f={(i, o, t) => { const r = i % 4, q = (slembi(i, 15) + t * 0.07 * (0.7 + 0.6 * slembi(i, 16))) % 1, x = lerp(-0.92, 0.92, q), y = (r - 1.5) * 0.4 + 0.05 * Math.sin(x * 4 + r + 0.5) + 0.06 * (1 - KR.current) * (slembi(i, 17) - 0.5); if (Math.hypot(x, y) > 0.9 || slembi(i, 18) < 0.75 * KR.current) return false; o.position.set(x, y, 0.07 + 0.08 * KR.current); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.07 * Math.min(1, q * 12, (1 - q) * 12)) }} />
      <Eintok n={7} geo={G.fr} efni={tf} f={(i, o, t) => { const k = mjuk(i * 0.1, i * 0.1 + 0.3, ON.current); if (k < 0.03) return false; const w = i * 2.4, r = 0.28 + 0.42 * slembi(i, 19); o.position.set(Math.cos(w) * r + 0.04 * Math.sin(t * 0.8 + i), Math.sin(w) * r + 0.04 * Math.cos(t * 0.7 + i), 0.2); o.rotation.set(t * 0.4, i, 0); o.scale.setScalar(0.1 * k) }} />
    </group>
    <Merki position={sima ? [-0.8, 1.75, 0.6] : [-1.5, 2.35, 0.8]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
    <Merki position={sima ? [0.55, -2.05, 0.9] : [0.55, -2.35, 0.9]} hlid={sima ? 34 : 80} texti={a.po > 0.5 ? 'Æxli vex inn í portæð' : 'Portæð'} flokkur={a.po > 0.5 ? 'lina' : 'lina daufur'} />
    <Merki position={[IP[0], IP[1] - (sima ? 1.14 : 1.24) * IK, 0.4]} texti={a.nar} flokkur={virk ? '' : 'daufur'} />
  </group>
}
