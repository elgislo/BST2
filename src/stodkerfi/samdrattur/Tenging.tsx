import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Agnir } from '../../svid/Agnir'
import { glerefni, mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Eintok, efni } from '../sameiginlegt/Eintok'
import { bordi, kula, saman, stong, V } from '../sameiginlegt/form'
import { LIT } from './Sarkomer'

export type Bilun = 'heilt' | 'botox' | 'kurare' | 'mg' | 'mglyf'
/** x á endaplötunni og T-píplunni. */
const XE = -2.9, XT = 2.7, YH = 1.15
export const EC = { t: 0, V: -85, saga: [] as number[], ts: 0, ca: 0, stytt: 0, bilun: 'heilt' as Bilun, beint: false, ap: 99, epp: 0, hljop: false, stopp: null as number | null }
/** `stopp` er tíminn þar sem senan bíður. Án hans leikur hún til enda. */
export const nullEC = (bilun: Bilun, beint = false, stopp: number | null = null) => Object.assign(EC, { t: 0, V: -85, ap: 99, epp: 0, hljop: false, bilun, beint, stopp })
/** Byrjun og endir hvers skrefs í heilbrigðu boði. */
export const ECMORK: [number, number][] = [[0, 1.15], [1.2, 2.85], [2.9, 3.7], [3.9, 5.6], [5.7, 6.65], [6.7, 8.5], [8.6, 12]]
/** Leikur eitt skref. `strax` byrjar á því, annars líður senan áfram þangað. */
export const leikaEC = (j: number, strax = false) => { if (strax || EC.t > ECMORK[j][1]) { const t = ECMORK[j][0]; nullEC('heilt'); EC.t = t } EC.stopp = ECMORK[j][1] }
/** Hámark endaplötuspennunnar í mV. Eðlilegt boð er um þrefalt það sem þarf (Guyton 85). */
const EPP: Record<Bilun, number> = { heilt: 62, botox: 6, kurare: 10, mg: 14, mglyf: 40 }
const THR = 25
export const naest = (b: Bilun) => EPP[b] > THR
/** Skrefin: 0 taugaboð, 1 ACh losnar, 2 viðtakar opnast, 3 boðspenna um himnu og T-píplu, 4 Ca²⁺ losnar, 5 samdráttur, 6 slökun. */
export const ecSkref = () => { const t = EC.t; if (EC.beint) return t < 2 ? 3 : t < 3 ? 4 : t < 5 ? 5 : 6; return t < 1.2 ? 0 : t < 2.9 ? 1 : t < 3.9 ? 2 : !naest(EC.bilun) ? 2 : t < 5.7 ? 3 : t < 6.7 ? 4 : t < 8.6 ? 5 : 6 }
/** Tíminn frá því boðspenna vöðvans kviknar. */
const tb = () => (EC.beint ? EC.t : naest(EC.bilun) ? EC.t - 3.75 : -9)

const FELL = [-4.15, -3.65, -3.15, -2.65, -2.15, -1.65]
function himnuferill(): [number, number][] {
  const L: [number, number][] = [[-8, YH], [-6.2, YH], [-5.3, YH - 0.02], [-4.75, YH - 0.3], [-4.42, YH - 0.55]]
  for (const x of FELL) L.push([x - 0.13, YH - 0.62], [x - 0.07, YH - 0.95], [x - 0.05, YH - 1.28], [x + 0.05, YH - 1.28], [x + 0.07, YH - 0.95], [x + 0.13, YH - 0.62])
  L.push([-1.38, YH - 0.55], [-1.05, YH - 0.3], [-0.5, YH - 0.02], [0.6, YH], [1.8, YH], [XT - 0.36, YH - 0.03], [XT - 0.2, YH - 0.28], [XT - 0.17, YH - 1], [XT - 0.17, YH - 3], [XT - 0.17, -4.6])
  return L
}
const VID: [number, number][] = []; for (let i = 0; i < 5; i++) for (const s of [0, 1]) VID.push([(FELL[i] + FELL[i + 1]) / 2, s ? 0.05 : -0.55])

function hnappur() { return new THREE.LatheGeometry(new THREE.SplineCurve([[0, 0], [0.9, 0.0], [1.35, 0.1], [1.6, 0.42], [1.62, 0.85], [1.4, 1.35], [1, 1.75], [0.6, 2.1], [0.42, 2.6], [0.36, 5]].map(([x, y]) => new THREE.Vector2(x, y))).getPoints(70), 72) }

export function Tenging({ bilun }: { bilun: Bilun }) {
  const wave = useMemo(() => ({ value: -9 }), []), epp = useMemo(() => ({ value: 0 }), [])
  const form = useMemo(() => {
    const a = bordi(himnuferill(), 0.13, -1.5, 0.75, 14), b = bordi([[XT + 0.17, -4.6], [XT + 0.17, YH - 3], [XT + 0.17, YH - 1], [XT + 0.2, YH - 0.28], [XT + 0.36, YH - 0.03], [XT + 1.2, YH], [XT + 2.6, YH], [XT + 5, YH]], 0.13, -1.5, 0.75, 14)
    // Endablöðrur frymisnetsins sitja þétt að T-píplunni og netið liggur út frá þeim.
    const poki = (s: number, y: number) => { const g = new THREE.CapsuleGeometry(0.34, 1.05, 14, 28); g.scale(0.92, 1, 1.25); g.translate(XT + s * 0.66, y, 0.12); return g }
    const net: THREE.BufferGeometry[] = []
    for (const y of [-0.75, -2.65]) for (const s of [-1, 1]) {
      net.push(poki(s, y))
      for (let k = 0; k < 4; k++) { const y0 = y - 0.6 + k * 0.4, L = 1.75, p = [V(XT + s * 0.8, y0, 0.2), V(XT + s * 1.35, y0 + 0.08 * (k % 2 ? 1 : -1), 0.34), V(XT + s * (0.9 + L * 0.6), y0 - 0.06, 0.3), V(XT + s * (0.9 + L), y0 + 0.05, 0.22)]; net.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 26, 0.075, 10)) }
      for (const u of [0.55, 1.15]) for (let k = 0; k < 3; k++) net.push(stong(V(XT + s * (0.85 + u), y - 0.6 + k * 0.4, 0.3), V(XT + s * (0.98 + u), y - 0.2 + k * 0.4, 0.3), 0.06, 8))
    }
    const vt = saman([-1, 1].map((s) => { const g = new THREE.CapsuleGeometry(0.075, 0.26, 8, 14); g.rotateZ(s * -0.16); g.translate(s * 0.082, 0, 0); return g }))
    const ryr = saman([kula([0, 0, 0], [0.09, 0.13, 0.13], 16, 12)]), dhp = saman([kula([0, 0, 0], [0.06, 0.1, 0.1], 14, 10)])
    const y0 = saman([stong(V(0, 0, 0), V(0, 0.24, 0), 0.032, 8), stong(V(0, 0.24, 0), V(-0.14, 0.42, 0), 0.032, 8), stong(V(0, 0.24, 0), V(0.14, 0.42, 0), 0.032, 8), kula([-0.14, 0.42, 0], 0.05), kula([0.14, 0.42, 0], 0.05)]); y0.rotateZ(Math.PI); y0.translate(0, 0.5, 0)
    return { a: a.g, b: b.g, net: saman(net), hn: hnappur(), vt, ryr, dhp, mot: y0 }
  }, [])
  const himna = useMemo(() => {
    const m = new THREE.MeshPhysicalMaterial({ color: '#b8607f', roughness: 0.48, clearcoat: 0.4, envMapIntensity: 0.35, side: THREE.DoubleSide })
    m.onBeforeCompile = (s) => {
      s.uniforms.uB = wave; s.uniforms.uE = epp
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=position;')
      // Bylgjan fer út frá endaplötunni í báðar áttir og svo niður T-pípluna.
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vP;uniform float uB,uE;').replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\nfloat d=abs(vP.x-(${XE.toFixed(2)}))+(vP.x>1.8?max(0.,${(YH - 0.2).toFixed(2)}-vP.y):0.);float w=smoothstep(uB+.15,uB-.25,d)*smoothstep(uB-2.6,uB-.4,d);totalEmissiveRadiance+=vec3(1.,.52,.14)*w*1.5+vec3(1.,.42,.2)*uE*exp(-pow(abs(vP.x-(${XE.toFixed(2)}))/1.5,2.))*.7;`)
    }
    return m
  }, [wave, epp])
  const rond = useMemo(() => ({ L: { value: 3.4 }, k: { value: 0 } }), [])
  const vodvi = useMemo(() => {
    const m = new THREE.MeshPhysicalMaterial({ color: '#e08a92', roughness: 0.72, clearcoat: 0.12, envMapIntensity: 0.16 })
    m.onBeforeCompile = (s) => {
      s.uniforms.uL = rond.L; s.uniforms.uK = rond.k
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vX;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvX=position.y;')
      // A-bandið heldur lengd sinni. Aðeins ljósu böndin styttast.
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vX;uniform float uL,uK;').replace('#include <color_fragment>', `#include <color_fragment>\nfloat x=vX-(${(XT - 1.2).toFixed(2)});x=x-uL*floor(x/uL+.5);float a=smoothstep(1.24,1.18,abs(x));float hh=max(0.,uL*.5-1.5);float h=smoothstep(hh+.05,hh-.02,abs(x))*step(.02,hh);float z=smoothstep(uL*.5-.1,uL*.5-.05,abs(x));diffuseColor.rgb=mix(vec3(.62,.38,.38),vec3(.42,.05,.09),a);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.50,.13,.17),h*a);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.08,.36),z);diffuseColor.rgb*=1.+.25*uK;`)
    }
    return m
  }, [rond])
  const gler = useMemo(() => glerefni('#a89bff', 1.1), []), mNet = useMemo(() => efni('#d9a441', { transparent: true, opacity: 0.62, depthWrite: true }), [])
  const mV = useMemo(() => efni('#4f8fe8', { emissiveIntensity: 0.25 }), []), mR = useMemo(() => efni('#e9793c', { emissiveIntensity: 0.2 }), []), mD = useMemo(() => efni('#c98cff', { emissiveIntensity: 0.3 }), []), mM = useMemo(() => efni('#8ff0c0', { emissiveIntensity: 0.35 }), []), mK = useMemo(() => efni('#e8d24a', { emissiveIntensity: 0.25 }), [])
  const bod = useRef<THREE.Mesh>(null)
  const magn = (t: number) => { const b = EC.bilun, eyding = b === 'mglyf' ? mjuk(5.6, 8.5, t) : mjuk(3.7, 4.7, t); return (b === 'botox' ? 0.06 : 1) * mjuk(1.9, 2.8, t) * (1 - eyding) }
  const opin = (t: number) => mjuk(2.7, 3.2, t) * (1 - mjuk(EC.bilun === 'mglyf' ? 5.8 : 3.9, EC.bilun === 'mglyf' ? 8.3 : 4.7, t))
  const virkur = (i: number) => (EC.bilun === 'mg' || EC.bilun === 'mglyf' ? i % 4 === 1 : EC.bilun === 'kurare' ? i === 4 : true)
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); const kyrr = EC.stopp !== null && EC.t >= EC.stopp; EC.t = Math.min(EC.stopp ?? 12, 12, EC.t + dt * 0.95); const t = EC.t, T = tb()
    EC.epp = EC.beint ? 0 : EPP[EC.bilun] * opin(t)
    epp.value = Math.min(1, EC.epp / 50); wave.value = T > 0 && T < 3.4 ? T * 4.7 : -9
    if (T > 0) EC.hljop = true
    const ap = T > 0 && T < 0.9 ? (T < 0.18 ? mjuk(0, 0.18, T) : 1 - mjuk(0.18, 0.62, T)) : 0
    EC.V = Math.max(-85 + EC.epp * (T > 0.2 ? 0.45 : 1), -85 + ap * 118)
    if (!kyrr) EC.ts += dt; if (EC.ts > 0.022) { EC.ts = 0; EC.saga.push(EC.V); if (EC.saga.length > 520) EC.saga.shift() }
    // Kalsíum kemur út þegar bylgjan nær niður að endablöðrunum og er dælt inn aftur.
    EC.ca = mjuk(1.75, 2.3, T) * (1 - mjuk(3.7, 5.6, T)); EC.stytt = mjuk(2.1, 3.2, T) * (1 - mjuk(4.4, 6.2, T))
    rond.L.value = 3.6 - 0.62 * EC.stytt; rond.k.value = EC.stytt
    if (bod.current) { const u = t / 1.15; bod.current.visible = !EC.beint && u < 1; bod.current.position.y = 6.2 - 4 * u }
  })
  const bl = useMemo(() => Array.from({ length: 22 }, (_, i) => { const los = i < 7; return { los, x: los ? -1.05 + i * 0.35 : (slembi(i) - 0.5) * 2.1, y: 0.5 + slembi(i, 1) * 1.05, z: los ? 0.15 + (i % 2) * 0.3 : (slembi(i, 2) - 0.5) * 1.5, t: 1.75 + slembi(i, 3) * 0.7 } }), [])
  const YB = YH - 0.42
  return (
    <group position={[0, 0.35, 0]}>
      <mesh geometry={form.a} material={himna} raycast={() => null} /><mesh geometry={form.b} material={himna} raycast={() => null} />
      <mesh geometry={form.hn} material={gler} position={[XE, YB, -0.1]} renderOrder={6} raycast={() => null} />
      <mesh ref={bod} position={[XE, 9, 0]}><sphereGeometry args={[0.3, 24, 18]} /><meshBasicMaterial color={[2.6, 1.3, 0.35]} toneMapped={false} transparent opacity={0.85} /></mesh>
      {/* Blöðrur með asetýlkólíni */}
      <Agnir n={22} litur="#cfc2ff" r={0.17} ljos={0.12} gegn={0.45} f={(i, t, o) => { const b = bl[i], stopp = EC.bilun === 'botox' && b.los && i !== 3, T = EC.beint ? 0 : EC.t, u = b.los ? mjuk(b.t - 0.7, b.t, T) : 0, op = b.los && !stopp ? mjuk(b.t, b.t + 0.45, T) : 0, ny = b.los ? mjuk(8.5, 10, T) : 0; o.position.set(XE + b.x + 0.03 * Math.sin(t + i * 2), YB + THREE.MathUtils.lerp(b.y, stopp ? 0.3 : 0.18, u) + 0.03 * Math.cos(t * 0.9 + i) * (1 - u), b.z); o.scale.set(1 + op * 0.6, 1 - op, 1 + op * 0.6); if (ny > 0 && !stopp) { o.position.set(XE + b.x, YB + b.y, b.z); o.scale.setScalar(ny) } }} />
      <Agnir n={22 * 5} litur="#ff8ab8" r={0.04} ljos={0.7} f={(i, t, o) => { const k = i % 22, b = bl[k], w = Math.floor(i / 22) * 1.257, stopp = EC.bilun === 'botox' && b.los && k !== 3, T = EC.beint ? 0 : EC.t, u = b.los ? mjuk(b.t - 0.7, b.t, T) : 0; if (b.los && !stopp && T > b.t && T < 9) return false; o.position.set(XE + b.x + 0.03 * Math.sin(t + k * 2) + Math.cos(w) * 0.085, YB + THREE.MathUtils.lerp(b.y, stopp ? 0.3 : 0.18, T >= 9 ? 0 : u) + Math.sin(w) * 0.085, b.z + (w > 3 ? 0.05 : -0.03)) }} />
      {/* ACh í bilinu */}
      <Agnir n={90} litur="#ff8ab8" r={0.05} ljos={0.9} f={(i, t, o) => { const T = EC.beint ? 0 : EC.t; if (slembi(i) > magn(T)) return false; const b = bl[i % 7], v = VID[i % VID.length], u = mjuk(b.t, b.t + 0.8, T), bind = i < 40 && virkur(i % VID.length); o.position.set(XE + THREE.MathUtils.lerp(b.x, bind ? v[0] - XE + (i % 2 ? 0.07 : -0.07) : (slembi(i, 6) - 0.5) * 2.9, u) + 0.03 * Math.sin(t * 2 + i), THREE.MathUtils.lerp(YB - 0.02, bind ? YH - 0.4 : YH - 0.45 + 0.05 * Math.sin(t * 1.7 + i * 3), u), bind ? v[1] + 0.1 : (slembi(i, 7) - 0.45) * 1.5) }} />
      {/* Kalsíum inn í taugaendann */}
      <Agnir n={26} litur={LIT.ca} r={0.055} ljos={0.8} f={(i, t, o) => { const s = i % 2 ? 1 : -1, T = EC.beint ? 0 : EC.t, u = mjuk(0, 1, (T - 1.05 - slembi(i) * 0.5) / 0.6), a = mjuk(7, 8.5, T); o.position.set(XE + s * THREE.MathUtils.lerp(2.1 + slembi(i, 1) * 0.7, 0.3 + slembi(i, 2) * 0.9, u) + 0.05 * Math.sin(t + i), YB + THREE.MathUtils.lerp(0.35 + slembi(i, 3) * 1.1, 0.35 + slembi(i, 4) * 0.4, u), (slembi(i, 5) - 0.3) * 0.9); o.scale.setScalar(1 - a * u) }} />
      {/* ACh-viðtakar, natríum, lamarar og mótefni */}
      <Eintok n={VID.length} geo={form.vt} efni={mV} f={(i, o) => { o.position.set(VID[i][0], YH - 0.62, VID[i][1]); const farinn = (EC.bilun === 'mg' || EC.bilun === 'mglyf') && i % 4 === 3; o.scale.set(virkur(i) ? 1 + 0.4 * opin(EC.beint ? 0 : EC.t) : 0.9, 1, 1); if (farinn) return false }} />
      <Agnir n={60} litur="#ffb347" r={0.045} ljos={0.8} f={(i, t, o) => { const T = EC.beint ? 0 : EC.t, k = i % VID.length; if (!virkur(k) || slembi(i, 2) > opin(T) || EC.bilun === 'botox') return false; const u = (slembi(i) + t * 0.7) % 1; o.position.set(VID[k][0] + (slembi(i, 3) - 0.5) * 0.3 * Math.abs(u - 0.4), YH - 0.25 - u * 1.3, VID[k][1] + 0.12); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 4)) }} />
      {bilun === 'kurare' && <Agnir n={VID.length} litur="#ff5a3a" ljos={0.5} f={(i, t, o) => { if (i === 4) return false; o.position.set(VID[i][0], YH - 0.36, VID[i][1] + 0.04); o.rotation.set(0.2 * Math.sin(t + i), i, 0) }}><octahedronGeometry args={[0.13, 0]} /></Agnir>}
      {(bilun === 'mg' || bilun === 'mglyf') && <Eintok n={VID.length} geo={form.mot} efni={mM} f={(i, o, t) => { if (i % 4 === 1 || i % 4 === 3) return false; o.position.set(VID[i][0], YH - 0.4 + 0.02 * Math.sin(t * 2 + i), VID[i][1] + 0.05); o.rotation.y = i }} />}
      {bilun === 'botox' && <Agnir n={16} litur="#b98cff" r={0.075} ljos={0.6} f={(i, t, o) => { o.position.set(XE + (slembi(i) - 0.5) * 2.4 + 0.05 * Math.sin(t + i), YB + 0.12 + slembi(i, 1) * 0.35, 0.2 + slembi(i, 2) * 0.6) }}><icosahedronGeometry args={[0.075, 0]} /></Agnir>}
      <Eintok n={7} geo={useMemo(() => new THREE.IcosahedronGeometry(0.075, 1), [])} efni={mK} f={(i, o, t) => { if (EC.bilun === 'mglyf' && i % 7 < 5) return false; o.position.set(FELL[i % 6], YH - 0.52, 0.5 - (i % 3) * 0.35); o.rotation.y = t + i }} />
      {/* Þráður boðsins innan í frumunni: DHP-nemar í T-píplu og ryanódíngöng á endablöðrum */}
      {[-0.35, -0.95, -2.25, -2.85].flatMap((y) => [-1, 1].map((s) => <Rofi key={`${y}${s}`} s={s} y={y} dhp={form.dhp} ryr={form.ryr} mD={mD} mR={mR} />))}
      <mesh geometry={form.net} material={mNet} renderOrder={2} raycast={() => null} />
      {/* Vöðvatreflar með röndum */}
      {[-0.75, -2.65].map((y) => <mesh key={y} material={vodvi} position={[0, y, -0.62]} rotation={[0, 0, -Math.PI / 2]} raycast={() => null}><cylinderGeometry args={[0.82, 0.82, 17, 48, 60]} /></mesh>)}
      <Agnir n={150} litur={LIT.ca} r={0.05} ljos={0.95} f={(i, t, o) => {
        const s = i % 2 ? 1 : -1, yb = i % 4 < 2 ? -0.75 : -2.65, x0 = XT + s * (0.5 + slembi(i, 1) * 0.35), y0 = yb + (slembi(i, 2) - 0.5) * 1.3, ut = slembi(i, 3) < EC.ca + 0.02 && EC.ca > 0.02 ? 1 : 0
        const u = Math.min(1, EC.ca * 1.4 - slembi(i, 3) * 0.4), k = ut ? mjuk(0, 1, u) : 0
        o.position.set(THREE.MathUtils.lerp(x0, XT + s * (0.3 + slembi(i, 4) * 3.4), k) + 0.05 * Math.sin(t * 1.7 + i), THREE.MathUtils.lerp(y0, yb + (slembi(i, 5) - 0.5) * 1.5, k) + 0.05 * Math.cos(t * 1.4 + i), THREE.MathUtils.lerp(0.15 + slembi(i, 6) * 0.3, 0.5 + slembi(i, 7) * 0.35, k))
      }} />
      <Merki position={[XE + 0.42, YB + 3, 0]} hlid={36} flokkur="lina" texti="Hreyfitaug" />
      <Merki position={[XE + 1.5, YB + 1.1, 0.2]} hlid={36} flokkur="lina" texti="Blöðrur með asetýlkólíni" />
      <Merki position={[-1.05, YH - 0.6, 0.75]} hlid={56} flokkur="lina" texti={bilun === 'kurare' ? 'Kúrare situr á viðtökunum' : bilun === 'mg' || bilun === 'mglyf' ? 'Mótefni á viðtökunum' : 'Asetýlkólínviðtakar'} />
      <Merki position={[XT, YH - 0.05, 0.75]} hlid={0} flokkur="" texti="T-pípla" />
      <Merki position={[XT + 1.05, -0.1, 0.5]} hlid={44} flokkur="lina" texti="Endablaðra frymisnets" />
      <Merki position={[4.7, -2.65, 0.3]} texti="Vöðvatrefill" flokkur="daufur" />
    </group>
  )
}
/** Spennunemi í T-píplunni er tengdur við kalsíumgöng á endablöðrunni. */
function Rofi({ s, y, dhp, ryr, mD, mR }: { s: number; y: number; dhp: THREE.BufferGeometry; ryr: THREE.BufferGeometry; mD: THREE.Material; mR: THREE.Material }) {
  const a = useRef<THREE.Mesh>(null), b = useRef<THREE.Mesh>(null)
  useFrame(() => { const k = Math.min(1, EC.ca * 2) * (tb() < 3.4 ? 1 : 0); a.current!.position.x = XT + s * (0.2 - 0.03 * k); b.current!.scale.set(1, 1 + 0.45 * k, 1 + 0.45 * k) })
  return <><mesh ref={a} geometry={dhp} material={mD} position={[XT + s * 0.2, y, 0.62]} /><mesh ref={b} geometry={ryr} material={mR} position={[XT + s * 0.32, y, 0.62]} /></>
}
