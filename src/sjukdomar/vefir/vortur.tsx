import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { gull, useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Jardlag } from './sameiginlegt/jardlag'

/** vo: hæð vörtunnar. ho: þykkt hornlags. ve: veirur. ba: frumur með ljósan baug. tf: T-frumur. ri: rispa. sy: sýra. fr: frost. */
const STIG = [
  { vo: 0, ho: 0, ve: 0, ba: 0, tf: 0.1, ri: 0, sy: 0, fr: 0, merki: 'Slétt og heil yfirhúð' },
  { vo: 0.04, ho: 0, ve: 0.45, ba: 0, tf: 0.1, ri: 1, sy: 0, fr: 0, merki: 'Veiran fer í rispuna' },
  { vo: 0.45, ho: 0.35, ve: 0.7, ba: 0.6, tf: 0.15, ri: 0, sy: 0, fr: 0, merki: 'Frumurnar fjölga sér' },
  { vo: 1, ho: 1, ve: 1, ba: 1, tf: 0.2, ri: 0, sy: 0, fr: 0, merki: 'Toppar eins og á kórónu' },
  { vo: 0.22, ho: 0.15, ve: 0.12, ba: 0.15, tf: 1, ri: 0, sy: 0, fr: 0, merki: 'T-frumur ráðast á sýktar frumur' },
  { vo: 0.75, ho: 0.05, ve: 0.5, ba: 0.6, tf: 0.3, ri: 0, sy: 1, fr: 0, merki: 'Hornlagið leysist upp' },
  { vo: 0.55, ho: 0.6, ve: 0.15, ba: 0.2, tf: 0.5, ri: 0, sy: 0, fr: 1, merki: 'Vefurinn frýs' },
]
const Y = -0.35, TOPPAR = [-1.75, -0.9, 0, 0.9, 1.75], NF = 520, MAX = 2.1
/** Hvar vartan er. Heil húð er sitt hvorum megin. */
const varta = (x: number) => mjuk(-2.9, -1.9, x) * mjuk(2.9, 1.9, x)
/** Topparnir, hæstir í miðjunni, og leggjast út til hliðanna. */
const toppur = (x: number) => { let m = 0; for (const c of TOPPAR) { const h = 1 - 0.09 * c * c, d = Math.abs(x - c * 1.06); m = Math.max(m, h * Math.exp(-((d / 0.33) ** 2.6))) } return m }
const alda = (x: number) => 0.5 + 0.5 * Math.cos(x * 6.98)
export function Vartan({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), bf = useNet('blodfrumur')
  const VO = useMjukt(a.vo, 0.6), HO = useMjukt(a.ho, a.sy ? 0.35 : 0.6), VE = useMjukt(a.ve, a.ve < 0.1 ? 2 : 0.8), BA = useMjukt(a.ba, a.ba < 0.1 ? 2 : 0.7), TF = useMjukt(a.tf, 0.7), RI = useMjukt(a.ri, 1.2), SY = useMjukt(a.sy, a.sy ? 0.8 : 3), FR = useMjukt(a.fr, a.fr ? 0.7 : 2), ferd = useRef(0), bl = useRef(0)
  const horn = useVef({ a: '#cdb48c', b: '#8c7048', tid: 7, hryf: 0.05, gljai: 0.25, tvihlida: true }), yf = useVef({ a: '#dc9480', b: '#a85a4a', tid: 3, hryf: 0.012, gljai: 0.35, tvihlida: true }), le = useVef({ a: '#b8646a', b: '#743440', tid: 2, hryf: 0.03, gljai: 0.2, tvihlida: true }), eit = useVef({ a: '#6aa0e0', b: '#3a62a8', tid: 4, hryf: 0.02, gljai: 0.5 }), aed = useVef({ a: '#d8403e', b: '#94202a', tid: 5, hryf: 0.008, gljai: 0.7 })
  const e = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.35, clearcoat: 0.6, envMapIntensity: 0.4, ...x }); return { fruma: m('#eaa890'), kj: m('#6a3a8a'), baugur: m('#d8b8a4', { roughness: 0.8, clearcoat: 0 }), veira: m('#4ad0c0', { emissive: '#0e6a60', emissiveIntensity: 0.45 }), blod: m('#5a0e18'), is: m('#bfe4ff', { emissive: '#3a78a8', emissiveIntensity: 0.3, roughness: 0.15 }), raud: m('#e8403c') } }, [])
  const G = useMemo(() => ({ kula: new THREE.SphereGeometry(1, 20, 14), veira: mergeGeometries([new THREE.IcosahedronGeometry(0.9, 2).toNonIndexed(), ...gull(24).map((v) => new THREE.SphereGeometry(0.2, 8, 6).translate(v.x * 0.88, v.y * 0.88, v.z * 0.88).toNonIndexed())]), is: new THREE.OctahedronGeometry(1, 0) }), [])
  useFrame((_, dt) => { const d = Math.min(dt, 0.05); ferd.current += d * lerp(0.05, 0.14, VO.current) * (1 - 0.8 * FR.current); bl.current += d * 0.22 * (1 - 0.8 * FR.current) })
  const rispa = (x: number) => 0.5 * RI.current * Math.exp(-(((x + 0.1) / 0.13) ** 2))
  const efri = (x: number, z: number) => { const k = varta(x) * VO.current * (0.75 + 0.25 * Math.cos(z * 1.5)); return Y + 0.62 + k * (0.45 + (MAX - 0.45) * toppur(x + 0.12 * Math.sin(z * 3))) + 0.02 * Math.sin(x * 2.1 + z * 1.7) - rispa(x) }
  /** Neðri brún yfirhúðar. Í vörtunni teygir leðurhúðin sig upp í hvern topp. */
  const nedri = (x: number) => { const k = varta(x) * VO.current; return Y - 0.14 - 0.2 * alda(x) * (1 - k) + k * (-0.4 * (1 - toppur(x)) + 1.05 * toppur(x) ** 3) }
  const hyrni = (x: number, z: number) => efri(x, z) + 0.09 * (1 - 0.8 * SY.current * varta(x)) + HO.current * varta(x) * (0.2 + 0.1 * Math.sin(x * 9 + z * 4) + 0.07 * Math.sin(x * 21 - z * 6)) - 0.12 * (rispa(x) > 0.06 ? 1 : 0)
  const l = () => VO.current * 5 + HO.current * 3 + RI.current * 2 + SY.current
  const v = useMemo(() => new THREE.Vector3(), [])
  /** Æðalykkja upp í hvern topp. */
  const lykkja = (j: number, u: number) => { const x = TOPPAR[j] * 1.06, topp = nedri(x) - 0.13, w = u * 2 - 1; return v.set(x + Math.sign(w) * lerp(0.05, 0.08, VO.current) * mjuk(0, 0.25, Math.abs(w)), lerp(topp, Y - 1.35, Math.abs(w) ** 1.4), 0.05) }
  /** Fruma i á leið upp. Skilar stöðu 0 til 1. */
  const stada = (i: number, o: THREE.Object3D) => { const x = -4.55 + 9.45 * ((i + 0.5) / NF), u = (slembi(i, 1) + ferd.current * (0.8 + 0.4 * slembi(i, 2))) % 1, y0 = nedri(x) + 0.09, y1 = efri(x, 0) - 0.05; o.position.set(x, lerp(y0, y1, u), 0.02); return u }
  const synd = (u: number) => Math.min(1, u * 12, (1 - u) * 14), virk = stig || s
  return <group position={sima ? [-0.05, 0.35, 0] : [0.85, -0.3, 0]} rotation={[0.14, -0.12, 0]} scale={sima ? 0.6 : 1.02}>
    <Jardlag x0={-4.65} x1={5} topp={hyrni} botn={(x) => efri(x, 0) - 0.01} n={260} m={26} dypt={2.6} efni={horn} lykill={l} />
    <Jardlag x0={-4.65} x1={5} topp={efri} botn={nedri} n={260} m={26} dypt={2.6} efni={yf} lykill={l} />
    <Jardlag x0={-4.65} x1={5} topp={(x) => nedri(x) - 0.004} botn={() => Y - 1.9} n={260} dypt={2.6} efni={le} lykill={l} />
    <Eintok n={NF} geo={G.kula} efni={e.fruma} f={(i, o) => { const u = stada(i, o), m = synd(u) * 0.085; o.scale.set(m * lerp(0.85, 1.4, u), m * lerp(1.05, 0.55, u), m * 0.6) }} />
    <Eintok n={NF} geo={G.kula} efni={e.baugur} f={(i, o) => { const u = stada(i, o), x = o.position.x; if (u < 0.5 || slembi(i, 3) > BA.current * varta(x) * 0.7) return false; o.position.z = 0.06; const m = synd(u) * 0.105; o.scale.set(m * 1.1, m * 0.8, m * 0.35) }} />
    <Eintok n={NF} geo={G.kula} efni={e.kj} f={(i, o) => { const u = stada(i, o); if (u > 0.85 && varta(o.position.x) * VO.current < 0.4) return false; o.position.z = 0.085; const m = synd(u) * 0.04; o.scale.set(m * lerp(1, 1.3, u), m * lerp(1, 0.65, u), m * 0.7) }} />
    {/* Æðalykkjur í toppunum og blóðkorn á leið um þær */}
    <Eintok n={5 * 170} geo={G.kula} efni={aed} f={(i, o) => { const j = Math.floor(i / 170); o.position.copy(lykkja(j, (i % 170) / 169)); o.scale.setScalar(lerp(0.04, 0.062, VO.current)) }} />
    <Eintok n={40} geo={bf.raudkorn_ein} efni={e.raud} f={(i, o, t) => { o.position.copy(lykkja(i % 5, (slembi(i, 4) + bl.current) % 1)); o.position.z = 0.13; o.rotation.set(t + i, i, 0); o.scale.setScalar(0.05) }} />
    {/* Storknað blóð efst í lykkjunum, svörtu punktarnir */}
    <Eintok n={10} geo={G.kula} efni={e.blod} f={(i, o) => { const k = mjuk(0.6, 1, VO.current); if (k < 0.05) return false; const c = TOPPAR[i % 5] * 1.06; o.position.set(c + (i > 4 ? 0.07 : -0.03), lerp(nedri(c), efri(c, 0), i > 4 ? 0.72 : 0.5), 0.1); o.scale.setScalar(0.055 * k) }} />
    <mesh position={[0.17, Y - 1.5, 0.02]} rotation={[0, 0, Math.PI / 2]} material={aed} raycast={() => null}><cylinderGeometry args={[0.13, 0.13, 9.6, 26]} /></mesh>
    {/* HPV: fáar í neðsta laginu, margar efst og losna með flögum */}
    <Eintok n={90} geo={G.veira} efni={e.veira} f={(i, o, t) => { if (slembi(i, 5) > VE.current) return false; const inn = RI.current, r = i % 5; let x = 0, y = 0, z = 0.16
      if (inn > 0.4) { const u = (slembi(i, 6) + t * 0.12) % 1; x = -0.1 + (slembi(i, 7) - 0.5) * lerp(1.6, 0.12, mjuk(0, 0.5, u)); y = lerp(Y + 1.9, nedri(x) + 0.12, u); o.scale.setScalar(0.07 * Math.min(1, u * 8, (1 - u) * 6)) } else {
        x = (slembi(i, 7) - 0.5) * 4.4; const y0 = nedri(x), y1 = hyrni(x, 0); if (r === 0) y = y0 + 0.1; else if (r === 1) { const u = (slembi(i, 6) + t * 0.07) % 1; y = y1 + 0.75 * u; x += 0.35 * u * Math.sin(i); o.scale.setScalar(0.06 * Math.min(1, u * 8, (1 - u) * 5)) } else y = lerp(y0, y1, 0.62 + 0.36 * slembi(i, 8)); if (r !== 1) o.scale.setScalar(0.055) }
      o.position.set(x, y, z); o.rotation.set(t * 0.3 + i, i, 0) }} />
    <Eintok n={26} geo={bf.eitilfruma} efni={eit} f={(i, o, t) => { const k = mjuk(slembi(i, 9) * 0.8, slembi(i, 9) * 0.8 + 0.2, TF.current); const x = (slembi(i, 10) - 0.5) * 4.6, y = lerp(Y - 1.45, nedri(x) + (i % 3 === 0 ? 0.25 : -0.22), k); if (k < 0.05) return false; o.position.set(x + 0.05 * Math.sin(t * 0.8 + i), y + 0.04 * Math.cos(t * 0.9 + i), 0.2); o.rotation.set(i, t * 0.3 + i, 0); o.scale.setScalar(0.105) }} />
    {/* Flögur sem losna og sýrudropar */}
    <Agnir n={60} litur="#bfa57c" ljos={0} f={(i, t, o) => { const k = 0.35 * HO.current + SY.current; if (slembi(i, 11) > k) return false; const u = (slembi(i, 12) + t * 0.09) % 1, x = (slembi(i, 13) - 0.5) * 4.4, z = -1.2 * slembi(i, 14); o.position.set(x * (1 + 0.35 * u), hyrni(x, z) + 1.1 * u, z + 0.1); o.rotation.set(t * 0.8 + i, i, t * 0.5); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 5)) }}><cylinderGeometry args={[0.1, 0.085, 0.025, 7]} /></Agnir>
    <Agnir n={46} litur="#e8c060" ljos={0.04} f={(i, t, o) => { if (slembi(i, 15) > SY.current) return false; const u = (slembi(i, 16) + t * 0.25) % 1, x = (slembi(i, 17) - 0.5) * 3.8, z = 0.1 - 0.9 * slembi(i, 18); o.position.set(x, lerp(Y + 4.2, hyrni(x, z), mjuk(0, 0.8, u)), z); const w = u > 0.8 ? 1 + (u - 0.8) * 6 : 1; o.scale.set(w, u > 0.8 ? 1.2 - u : 1.2, w).multiplyScalar(Math.min(1, u * 8, (1 - u) * 12)) }}><sphereGeometry args={[0.065, 14, 10]} /></Agnir>
    <Eintok n={170} geo={G.is} efni={e.is} f={(i, o, t) => { const k = mjuk(slembi(i, 19) * 0.7, slembi(i, 19) * 0.7 + 0.3, FR.current); if (k < 0.03) return false; const x = (slembi(i, 20) - 0.5) * 4.6, z = 0.16 - 0.9 * (i % 2) * slembi(i, 21), y = i % 2 ? hyrni(x, z) : lerp(nedri(x), hyrni(x, 0), slembi(i, 22)); o.position.set(x, y, z); o.rotation.set(i, i * 2, i * 3 + 0.05 * Math.sin(t)); o.scale.set(0.03, 0.09 + 0.05 * slembi(i, 23), 0.03).multiplyScalar(k) }} />
    <Merki position={sima ? [0, Y - 2.35, 0.3] : [0.1, Y + 0.85 + a.vo * 2.05 + a.ho * 0.3 + (a.ri ? 1.25 : 0) + (a.fr ? 0.6 : 0), 0.3]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
    <Merki position={[3.7, Y + 0.26, 0.3]} texti="Yfirhúð" flokkur="daufur" /><Merki position={[3.7, Y - 0.85, 0.3]} texti="Leðurhúð" flokkur="daufur" />
    {!sima && a.vo > 0.9 && <Merki position={[1.86, Y + 1.15, 0.3]} hlid={70} texti="Storknað blóð í háræð" flokkur="lina daufur" />}
  </group>
}
