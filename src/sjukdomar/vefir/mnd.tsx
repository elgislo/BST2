import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Gluggi, hreint, mjoslanga } from './sameiginlegt/gluggi'

/** de: hlutfall frumna sem er dáið. ry: rýrnun vöðva. ki: kippir. ke: kekkir í frumunni. gl: glútamat. on: glugginn sýnir öndun. am: dýpt öndunar. ve: vél hjálpar til. */
const STIG = [
  { de: 0, ry: 0, ki: 0, ke: 0, gl: 0.35, on: 0, am: 1, ve: 0, merki: 'Boðin komast alla leið', nar: 'TDP-43 er í kjarnanum' },
  { de: 0.22, ry: 0.15, ki: 0.35, ke: 0.55, gl: 0.7, on: 0, am: 1, ve: 0, merki: 'Fyrstu boðin tapast', nar: 'TDP-43 fer út og kekkjast' },
  { de: 0.45, ry: 0.5, ki: 1, ke: 0.85, gl: 1, on: 0, am: 1, ve: 0, merki: 'Vöðvar kippast og rýrna', nar: 'Kekkir í frumunni' },
  { de: 0.72, ry: 0.85, ki: 0.7, ke: 1, gl: 1, on: 0, am: 0.6, ve: 0, merki: 'Fá boð komast áfram', nar: 'Fruman veslast upp' },
  { de: 0.9, ry: 1, ki: 0.35, ke: 1, gl: 1, on: 1, am: 0.22, ve: 0, merki: 'Fá boð komast áfram', nar: 'Þindin hreyfist lítið' },
  { de: 0.6, ry: 0.72, ki: 0.5, ke: 0.9, gl: 0.3, on: 0, am: 0.7, ve: 0, merki: 'Fleiri frumur lifa lengur', nar: 'Minna glútamat' },
  { de: 0.62, ry: 0.75, ki: 0.5, ke: 0.3, gl: 0.7, on: 0, am: 0.7, ve: 0, merki: 'Aðeins við breytingu í SOD1', nar: 'Minna af skemmdu SOD1' },
  { de: 0.9, ry: 1, ki: 0.3, ke: 1, gl: 1, on: 1, am: 1, ve: 1, merki: 'Fá boð komast áfram', nar: 'Vélin ýtir lofti inn' },
]
const PI = Math.PI, kr = (p: P3[]) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)))
const VODVAR = ['tvi_langi', 'tvi_stutti', 'armbeygir', 'thri_langi', 'thri_ytri', 'thri_innri', 'olnbogavodvi', 'sveifar', 'sivali_rang', 'ferkant_rang', 'retthverfir', 'ulf_sveif', 'lofavodvi', 'ulf_oln', 'fing_grunnur', 'fing_djupur', 'thumalbeygir', 'ulr_langi', 'ulr_stutti', 'ulr_oln', 'fingrettir', 'litlirettir', 'visirettir', 'thum_fra', 'thum_rettir_l', 'thum_rettir_s', 'thumalkulan', 'thum_ad', 'litlakulan', 'ormvodvar', 'millibeina']
const BEIN = ['upphandleggur', 'oln', 'geislabein', 'batur', 'mani', 'thristrendingur', 'baun', 'stortrapisa', 'litlatrapisa', 'kollur', 'krokur', ...[1, 2, 3, 4, 5].flatMap((i) => [`m${i}`, `p${i}`, `d${i}`, ...(i > 1 ? [`q${i}`] : [])])]
/** Heilinn er færður svo mænukylfan lendi beint fyrir ofan mænusneiðina. */
const HK = 1.5, HX = -0.85, HY = 2.05, H = (x: number, y: number, z: number): P3 => [HX + x * HK, HY + (y - 7.1) * HK, z * HK]
const SN: P3 = [HX, -0.75, 0.1], HALLI = 0.85, SK = 1.15, S = (x: number, y: number, z: number): P3 => [SN[0] + x * SK, SN[1] + SK * (y * Math.cos(HALLI) - z * Math.sin(HALLI)), SN[2] + SK * (y * Math.sin(HALLI) + z * Math.cos(HALLI))]
const AK = 0.72, AR: P3 = [0.55, 0.05, -0.45], A = (x: number, y: number, z: number): P3 => [AR[0] + x * AK, AR[1] + y * AK, AR[2] + z * AK]
const NF = 6, HALI = Array.from({ length: NF }, (_, i) => ({ x: 0.17 + 0.085 * (i % 3), z: 0.13 + 0.12 * Math.floor(i / 3) }))
const EFRI = HALI.map((h, i) => { const d = (i - 2.5) * 0.03; return kr([H(-0.42 + 0.04 * i, 7.66 - 0.04 * Math.abs(i - 2.5), -0.12 + 0.03 * (i % 2)), H(-0.24 + d * 0.8, 7.2, -0.02), H(-0.1 + d * 0.6, 6.8, 0), H(-0.06 + d * 0.4, 6.45, 0.02), H(0.02 + d * 0.3, 6.22, 0.02), [HX + 0.12 + d * 0.4, 0.25, 0.12], [HX + 0.14 + d * 0.5, -0.12, 0.12], S(h.x, 0.12, h.z - 0.05), S(h.x, 0.05, h.z)]) })
const ENDAR: P3[] = [[1.85, 1.9, 1.12], [2.0, 1.0, 1.1], [2.05, -0.35, 1.32], [2.45, -0.5, 1.2], [2.28, -1.4, 1.42], [2.8, -2.15, 1.6]]
const NEDRI = HALI.map((h, i) => {
  const d = (i - 2.5) * 0.035, e = ENDAR[i], l: P3[] = [S(h.x, 0.05, h.z), S(0.62, 0.04, 0.5), [0.15, -0.55 + d, 0.6], [0.75, 0.55 + d, 0.55], [1.25 + d, 1.35, 0.5]]
  if (e[1] < 1.5) l.push(A(1.72 + d, 1.35, 1.15)); if (e[1] < 0.5) l.push(A(1.95 + d, 0.25, 1.15)); if (e[1] < -1) l.push(A(2.25 + d, -0.8, 1.42)); if (e[1] < -2) l.push(A(2.5, -1.7, 1.5))
  l.push(A(...e)); return kr(l)
})
/** Röðin sem þræðirnir deyja í. Höndin fyrst. */
const ROD = [0.86, 0.68, 0.5, 0.34, 0.2, 0.06]
const TDP = Array.from({ length: 34 }, (_, i) => { const w = slembi(i, 1) * 2 * PI, r = 0.15 * Math.sqrt(slembi(i, 2)), h = [[-0.2, -0.12], [0.16, -0.18], [0.2, 0.16], [-0.16, 0.2]][i % 4]; return { a: [Math.cos(w) * r, Math.sin(w) * r] as const, b: [h[0] + 0.045 * Math.cos(w * 3), h[1] + 0.045 * Math.sin(w * 3)] as const, m: slembi(i, 3) * 0.6 } })
/** Rýrnaður vöðvi dregst að miðlínu sinni. Miðlínan er meðaltal punktanna í hverri hæð. */
function vodvi(g0: THREE.BufferGeometry) {
  const g = hreint(g0), P = g.attributes.position, n = 14; g.computeBoundingBox(); const b = g.boundingBox!, y0 = b.min.y, h = b.max.y - y0 || 1, m = Array.from({ length: n + 1 }, () => [0, 0, 0])
  for (let i = 0; i < P.count; i++) { const k = Math.round(((P.getY(i) - y0) / h) * n); m[k][0] += P.getX(i); m[k][1] += P.getZ(i); m[k][2]++ }
  for (let k = 1; k <= n; k++) if (!m[k][2]) m[k] = [...m[k - 1]]
  const c = m.map(([x, z, q]) => [x / (q || 1), z / (q || 1)]), t = new Float32Array(P.count * 3)
  for (let i = 0; i < P.count; i++) { const q = ((P.getY(i) - y0) / h) * n, k = Math.min(n - 1, Math.floor(q)), f = q - k; t.set([(lerp(c[k][0], c[k + 1][0], f) - P.getX(i)) * 0.56, 0, (lerp(c[k][1], c[k + 1][1], f) - P.getZ(i)) * 0.56], i * 3) }
  g.morphTargetsRelative = true; g.morphAttributes.position = [new THREE.BufferAttribute(t, 3)]; return g
}
const HF: [number, number][] = [[0, 0.06], [0.1, 0.09], [0.19, 0.28], [0.27, 0.42], [0.33, 0.4], [0.27, 0.16], [0.25, 0.02], [0.38, -0.1], [0.4, -0.27], [0.28, -0.36], [0.14, -0.28], [0.08, -0.1], [0, -0.06]]
/** Grái kjarni mænunnar í sneið. Framhornin snúa að áhorfandanum. */
const FIDR = new THREE.Shape(new THREE.CatmullRomCurve3([...HF, ...HF.slice(1, -1).reverse().map(([x, y]) => [-x, y] as [number, number])].map(([x, y]) => new THREE.Vector3(x, y, 0)), true, 'centripetal').getPoints(120).map((p) => new THREE.Vector2(p.x, p.y)))
/** Boð frá heila, yfir á hina hliðina við mænukylfu, í framhornið og út í handlegg. */
export function Hreyfitaugar({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), h = useNet('heili'), vo = useNet('stod-vodvar'), hb = useNet('stod-hond'), on = useNet('ondun')
  const DE = useMjukt(a.de, 0.5), RY = useMjukt(a.ry, 0.5), KI = useMjukt(a.ki, 0.8), KE = useMjukt(a.ke, 0.5), GL = useMjukt(a.gl, 0.7), ON = useMjukt(a.on, 1.6), AM = useMjukt(a.am, 0.8), VE = useMjukt(a.ve, 0.8), T = useRef(0), vr = useRef<(THREE.Mesh | null)[]>([]), fruma = useRef<THREE.Group>(null), ond = useRef<THREE.Group>(null), lungu = useRef<THREE.Group>(null), thind = useRef<THREE.Mesh>(null), v = useMemo(() => new THREE.Vector3(), [])
  const heili = useVef({ a: '#d8a8a0', b: '#a8706c', tid: 6, hryf: 0.01, gegn: 0.3 }), stofn = useVef({ a: '#dcb8a0', b: '#a87c68', tid: 6, hryf: 0.008, gegn: 0.55 }), borkur = useVef({ a: '#e08a50', b: '#a85028', tid: 7, hryf: 0.012, gegn: 0.72 }), kjot = useVef({ a: '#b04a48', b: '#702428', tid: 3, hryf: 0.012, gljai: 0.4 }), bein = useVef({ a: '#cfc2a4', b: '#988668', tid: 3, hryf: 0.008, gljai: 0.2 }), hvitt = useVef({ a: '#c8baa8', b: '#988878', tid: 5, hryf: 0.008, gljai: 0.4 }), gratt = useVef({ a: '#a8788c', b: '#784a60', tid: 7, hryf: 0.008, gljai: 0.4 })
  const bolur = useVef({ a: '#c8a048', b: '#8a6424', tid: 4, hryf: 0.02, gljai: 0.6 }), kjarni = useVef({ a: '#7a5a9c', b: '#4a306c', tid: 5, hryf: 0.01, gegn: 0.6 }), kekkir = useVef({ a: '#c83a78', b: '#7c1c48', tid: 3, hryf: 0.02, gljai: 0.7 }), lunga = useVef({ a: '#d08a90', b: '#9c5460', tid: 4, hryf: 0.01, gljai: 0.4 }), thindE = useVef({ a: '#a84440', b: '#702428', tid: 4, hryf: 0.012, tvihlida: true })
  const M = useMemo(() => { heili.depthWrite = stofn.depthWrite = borkur.depthWrite = false; const m = (c: string) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.45, clearcoat: 0.4, envMapIntensity: 0.4, transparent: true, emissive: c, emissiveIntensity: 0.12 }); return { ef: EFRI.map(() => m('#ff9a4a')), ne: NEDRI.map(() => m('#f0c83c')), gra: new THREE.Color('#6a6670'), o: new THREE.Color('#ff9a4a'), g: new THREE.Color('#f0c83c') } }, [])
  const G = useMemo(() => {
    const fid = new THREE.ExtrudeGeometry(FIDR, { depth: 0.03, bevelEnabled: false }).rotateX(-PI / 2), sn = mjoslanga(kr([[0, 0, 0], [0, -0.3, 0], [0, -0.8, 0], [0, -1.55, 0]]), 40, (u) => 0.62 - 0.36 * mjuk(0.12, 0.42, u), 40)
    const gr = [0.4, 1.3, 2.2, 3.1, 4.3, 5.4].map((w, i) => { const e = 0.9 - 0.04 * (i % 2); return mjoslanga(kr([[0, 0, 0], [Math.cos(w) * 0.42, Math.sin(w) * 0.42, 0], [Math.cos(w + 0.12) * 0.66, Math.sin(w + 0.12) * 0.66, 0], [Math.cos(w - 0.05) * e, Math.sin(w - 0.05) * e, 0]]), 30, (u) => lerp(0.16, i === 4 ? 0.05 : 0.018, mjuk(0, 0.75, u)), 12) })
    return { vod: VODVAR.map((n) => vodvi(vo[n])), bein: mergeGeometries(BEIN.map((n) => hreint(hb[n]))), fid, sn, gr: mergeGeometries(gr), efri: EFRI.map((c) => new THREE.TubeGeometry(c, 90, 0.026, 8)), nedri: NEDRI.map((c) => new THREE.TubeGeometry(c, 110, 0.026, 8)), kula: new THREE.SphereGeometry(1, 24, 18), fr: new THREE.IcosahedronGeometry(1, 3) }
  }, [vo, hb])
  const lif = (i: number) => 1 - mjuk(ROD[i], ROD[i] + 0.14, DE.current)
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const t = T.current
    for (let i = 0; i < NF; i++) { const l = lif(i); for (const [m, c] of [[M.ef[i], M.o], [M.ne[i], M.g]] as const) { m.color.copy(M.gra).lerp(c, l); m.emissive.copy(m.color); m.opacity = 0.18 + 0.82 * l } }
    vr.current.forEach((m, i) => { if (!m?.morphTargetInfluences) return; const ma = 0.5 * (1 - i / VODVAR.length), r = mjuk(ma, ma + 0.5, RY.current), f = t * 0.9 + slembi(i, 9) * 7, kip = slembi(Math.floor(f) + i * 13, 4) < 0.45 * KI.current ? Math.sin(PI * Math.min(1, (f % 1) * 5)) : 0, spenna = Math.max(0, Math.sin(t * 1.1 - 0.6)) ** 3 * (1 - DE.current); m.morphTargetInfluences[0] = r - 0.34 * kip - 0.16 * spenna })
    const q = ON.current, taka = (0.5 + 0.5 * Math.sin(t * 1.7)) * AM.current
    if (fruma.current) { fruma.current.visible = q < 0.97; fruma.current.scale.setScalar(Math.max(0.001, (1 - q) * (1 - 0.26 * mjuk(0.7, 1, KE.current) * mjuk(0.4, 0.8, DE.current)))) }
    if (ond.current) { ond.current.visible = q > 0.03; ond.current.scale.setScalar(Math.max(0.001, 0.4 * q)) }
    lungu.current?.scale.set(1 + 0.05 * taka, 1 + 0.03 * taka, 1 + 0.08 * taka); if (thind.current) thind.current.position.y = 0.1 - 0.42 * taka
  })
  const virk = stig || s, IP: P3 = sima ? [-0.65, -3.22, 0] : [4.2, 0.45, 0], IK = sima ? 1.04 : 1.1
  return <group position={sima ? [-0.25, 2.1, 0] : [-0.3, -0.25, 0]} scale={sima ? 0.72 : 1}>
    <group position={[HX, HY - 7.1 * HK, 0]} scale={HK}>
      {['ennisblad', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili'].map((n) => <mesh key={n} geometry={h[n]} material={heili} raycast={() => null} renderOrder={2} />)}
      {['midheili', 'bru', 'maenukylfa'].map((n) => <mesh key={n} geometry={h[n]} material={stofn} raycast={() => null} renderOrder={1} />)}<mesh geometry={h.hreyfiborkur} material={borkur} raycast={() => null} renderOrder={3} />
    </group>
    {G.efri.map((g, i) => <mesh key={i} geometry={g} material={M.ef[i]} raycast={() => null} />)}{G.nedri.map((g, i) => <mesh key={i} geometry={g} material={M.ne[i]} raycast={() => null} />)}
    <group position={SN} rotation={[HALLI, 0, 0]} scale={SK}>
      <mesh geometry={G.sn} material={hvitt} raycast={() => null} /><mesh material={hvitt} rotation={[-PI / 2, 0, 0]} raycast={() => null}><circleGeometry args={[0.62, 60]} /></mesh><mesh geometry={G.fid} material={gratt} raycast={() => null} />
      <Eintok n={NF * 2} geo={G.kula} efni={bolur} f={(i, o) => { const p = HALI[i % NF], l = lif(i % NF); if (l < 0.04) return false; o.position.set(p.x * (i < NF ? 1 : -1), 0.05, p.z); o.scale.setScalar(0.042 * l) }} />
    </group>
    <group position={AR} scale={AK}><mesh geometry={G.bein} material={bein} raycast={() => null} />{G.vod.map((g, i) => <mesh key={i} ref={(m) => { m?.updateMorphTargets(); vr.current[i] = m }} geometry={g} material={kjot} raycast={() => null} />)}</group>
    {/* Boðin fara fyrst eftir efri frumunni og svo þeirri neðri */}
    <Agnir n={48} litur="#5ab8f0" ljos={0.4} r={0.05} f={(i, t, o) => { const k = i % NF, q = (t * 0.2 + Math.floor(i / NF) / 8 + k * 0.017) % 1; if (slembi(i, 5) > lif(k)) return false; (q < 0.42 ? EFRI[k] : NEDRI[k]).getPointAt(q < 0.42 ? q / 0.42 : (q - 0.42) / 0.58, v); o.position.copy(v); o.scale.setScalar(Math.min(1, q * 20, (1 - q) * 20)) }} />
    <Gluggi p={IP} k={IK} sima={sima}>
      <group ref={fruma}>
        <mesh geometry={G.gr} material={bolur} raycast={() => null} /><mesh geometry={G.kula} material={bolur} scale={[0.36, 0.34, 0.16]} raycast={() => null} /><mesh geometry={G.kula} material={kjarni} position={[0, 0, 0.1]} scale={[0.19, 0.19, 0.1]} raycast={() => null} />
        <Eintok n={TDP.length} geo={G.fr} efni={kekkir} f={(i, o, t) => { const p = TDP[i], q = mjuk(p.m, p.m + 0.4, KE.current); o.position.set(lerp(p.a[0], p.b[0], q) + 0.008 * Math.sin(t * 2 + i), lerp(p.a[1], p.b[1], q) + 0.008 * Math.cos(t * 1.7 + i), 0.22); o.rotation.set(i, i * 2, 0); o.scale.setScalar(lerp(0.017, 0.036, q)) }} />
        <Agnir n={46} litur="#ffb04a" ljos={0.4} r={0.02} f={(i, t, o) => { if (slembi(i, 6) > GL.current) return false; const w = i * 2.4, q = (slembi(i, 7) + t * 0.16) % 1, r = lerp(0.88, 0.36, q); o.position.set(Math.cos(w) * r, Math.sin(w) * r, 0.2); o.scale.setScalar(Math.min(1, q * 8, (1 - q) * 8)) }} />
      </group>
      <group ref={ond} position={[0, 0.05, 0.05]}><group position={[0, -3.35, 0]}>
        <group ref={lungu}>{['lungaHE', 'lungaHM', 'lungaHN', 'lungaVE', 'lungaVN'].map((n) => <mesh key={n} geometry={on[n]} material={lunga} raycast={() => null} />)}</group><mesh geometry={on.barki} material={hvitt} raycast={() => null} /><mesh ref={thind} geometry={on.thind} material={thindE} raycast={() => null} />
        <Agnir n={60} litur="#8fd8ff" ljos={0.6} r={0.06} f={(i, t, o) => { if (slembi(i, 8) > Math.max(0.12, AM.current * 0.55 + VE.current * 0.45)) return false; const q = (slembi(i, 10) + t * (VE.current > 0.5 ? 0.4 : 0.2)) % 1; o.position.set((i % 2 ? 1 : -1) * mjuk(0.45, 1, q) * (0.35 + 0.35 * slembi(i, 11)), lerp(5.4, 3.4, q), 1.15); o.scale.setScalar(Math.min(1, q * 8, (1 - q) * 8)) }} />
      </group></group>
    </Gluggi>
    <Merki position={H(-0.35, 7.72, 0.2)} hlid={sima ? 0 : -60} texti="Hreyfibörkur" flokkur={sima ? 'daufur' : 'lina daufur'} /><Merki position={S(-0.3, 0.05, 0.62)} hlid={sima ? 0 : -60} texti="Framhorn" flokkur={sima ? 'daufur' : 'lina daufur'} />{!sima && <Merki position={H(-0.1, 6.35, 0.1)} hlid={-60} texti="Mænukylfa" flokkur="lina daufur" />}
    <Merki position={[1.8, -2.75, 0.5]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
    <Merki position={[IP[0], IP[1] - (sima ? 1.14 : 1.24) * IK, 0.4]} texti={a.nar} flokkur={virk ? '' : 'daufur'} />
  </group>
}
