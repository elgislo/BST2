import { useMemo } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Jardlag } from './sameiginlegt/jardlag'

/** gr: gró á yfirborðinu. th: hve langt þræðirnir eru vaxnir. ke: hve mikið keratín er leyst upp. bo: bólga. sp: sprunga. ra: raki. lyf: krem. */
const STIG = [
  { gr: 0, th: 0, ke: 0, bo: 0, sp: 0, ra: 0.1, lyf: 0, merki: 'Þétt hornlag úr dauðum frumum' },
  { gr: 1, th: 0.04, ke: 0, bo: 0, sp: 0, ra: 0.8, lyf: 0, merki: 'Gró festast í raka' },
  { gr: 0.8, th: 0.5, ke: 0.35, bo: 0.15, sp: 0, ra: 0.8, lyf: 0, merki: 'Þræðir vaxa á milli frumnanna' },
  { gr: 0.7, th: 0.9, ke: 0.75, bo: 1, sp: 0.2, ra: 0.8, lyf: 0, merki: 'Keratínið leysist upp' },
  { gr: 1, th: 1, ke: 1, bo: 0.9, sp: 1, ra: 0.9, lyf: 0, merki: 'Hornlagið springur' },
  { gr: 0.1, th: 0.9, ke: 0.35, bo: 0.3, sp: 0, ra: 0.2, lyf: 1, merki: 'Himna sveppsins gefur sig' },
  { gr: 0.25, th: 0, ke: 0, bo: 0, sp: 0, ra: 0, lyf: 0, merki: 'Þurr húð, gróin spíra ekki' },
]
const NL = 9, W = 7.2, HL = 0.23, BOTN = -0.75, TOPP = BOTN + NL * HL
/** Dauðu frumurnar í hornlaginu, þrjár raðir inn í dýptina. */
const FL = (() => { const u: { x: number; y: number; z: number; b: number; k: number }[] = []; for (const z of [0, -0.75, -1.5]) for (let k = 0; k < NL; k++) { const n = 9, b = W / n; for (let i = 0; i < n; i++) u.push({ x: -W / 2 + (i + 0.5 + (k % 2 ? 0.25 : -0.25)) * b, y: BOTN + (k + 0.5) * HL, z, b, k }) } return u })()
/** Sveppaþræðir: hver liður veit hvaðan hann kemur, hvert hann fer og hvenær hann vex. */
const TH = (() => {
  const u: { a: THREE.Vector3; b: THREE.Vector3; t: number }[] = []; let q = 0
  const vaxa = (x: number, y: number, z: number, h: number, t: number, n: number, d: number) => { let a = new THREE.Vector3(x, y, z); for (let i = 0; i < n; i++) { q++; const st = h + (slembi(q, 1) - 0.5) * 0.55, l = 0.27, b = new THREE.Vector3(a.x + Math.sin(st) * l, a.y - Math.cos(st) * l * 0.62, z + (slembi(q, 2) - 0.5) * 0.05); if (b.y < BOTN + 0.06) { b.y = BOTN + 0.06 + 0.04 * slembi(q, 3); h = Math.sign(h || 1) * 1.45 } if (Math.abs(b.x) > W / 2 - 0.1) break; const tt = t + i * 0.052; u.push({ a, b, t: tt }); if (d < 2 && i > 0 && slembi(q, 4) < 0.34) vaxa(b.x, b.y, b.z, (slembi(q, 5) < 0.5 ? -1 : 1) * (0.9 + 0.6 * slembi(q, 6)), tt + 0.05, Math.round(n * 0.7), d + 1); a = b } }
  for (const [x, h] of [[-2.5, 0.3], [-1.2, -0.35], [0.05, 0.25], [1.3, -0.3], [2.5, 0.3]]) vaxa(x, TOPP + 0.05, 0.27, h, 0.04, 12, 0)
  const m = Math.max(...u.map((l) => l.t)); u.forEach((l) => { l.t = l.t / m }); return u
})()
const UPP = new THREE.Vector3(0, 1, 0), stefna = new THREE.Vector3(), SPR = 0.35
/** Fimm tær: miðja fremst, lengd, gildleiki og halli. */
const TAER: [number, number, number, number][] = [[-0.92, 1.12, 0.46, 0], [-0.17, 1.16, 0.28, 0], [0.38, 0.98, 0.26, 0.02], [0.87, 0.74, 0.25, 0.05], [1.3, 0.44, 0.24, 0.08]]
export function Fotsveppurinn({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), bf = useNet('blodfrumur')
  const GR = useMjukt(a.gr, a.gr < 0.3 ? 1.6 : 0.9), THR = useMjukt(a.th, a.th < 0.05 ? 2.4 : 0.55), KE = useMjukt(a.ke, a.ke < 0.1 ? 2 : 0.55), BO = useMjukt(a.bo, 0.7), SP = useMjukt(a.sp, 0.7), RA = useMjukt(a.ra, 0.8), LY = useMjukt(a.lyf, a.lyf ? 0.4 : 3)
  const flaga = useVef({ a: '#d8c0a0', b: '#9c8058', tid: 5, hryf: 0.012, gljai: 0.3 }), yf = useVef({ a: '#dc9480', b: '#a85a4a', tid: 3, hryf: 0.012, gljai: 0.35, tvihlida: true }), le = useVef({ a: '#b8646a', b: '#743440', tid: 2, hryf: 0.03, gljai: 0.2, tvihlida: true }), svep = useVef({ a: '#93d6a4', b: '#4c9468', tid: 5, hryf: 0.008, gljai: 0.6 }), daudur = useVef({ a: '#8a8c7a', b: '#54584a', tid: 6, hryf: 0.02, gljai: 0.2 }), hvit = useVef({ a: '#b8a0e8', b: '#7458b0', tid: 4, hryf: 0.02, gljai: 0.5 }), hud = useVef({ a: '#c98a70', b: '#a0604c', tid: 2.4, hryf: 0.006, gljai: 0.35, brun: 0 }), nogl = useVef({ a: '#ecc8b8', b: '#cfa090', tid: 2, hryf: 0.002, gljai: 0.8, brun: 0 }), aed = useVef({ a: '#d8403e', b: '#94202a', tid: 5, hryf: 0.008, gljai: 0.7 })
  const e = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.4, clearcoat: 0.5, envMapIntensity: 0.4, ...x }); return { gro: m('#e0d880', { emissive: '#6a6420', emissiveIntensity: 0.25 }), vatn: m('#a8d8f0', { transparent: true, opacity: 0.5, roughness: 0.05, clearcoat: 1, depthWrite: false }), raudt: m('#d0403c', { roughness: 0.6 }), hreistur: m('#e4d6c0', { roughness: 0.8, clearcoat: 0 }), krem: m('#b8b0a0', { roughness: 0.5, clearcoat: 0.2 }) } }, [])
  const G = useMemo(() => ({ kubb: new RoundedBoxGeometry(1, 1, 1, 4, 0.2), kula: new THREE.SphereGeometry(1, 20, 14), lidur: new THREE.CapsuleGeometry(0.5, 1, 6, 12), ta: new THREE.CapsuleGeometry(1, 2, 12, 28), nogl: new THREE.SphereGeometry(1, 28, 18, 0, Math.PI * 2, 0, 1.25) }), [])
  /** Hve nálægt þræði er frumuflagan? Þær sem þráðurinn snertir leysast fyrst upp. */
  const naer = useMemo(() => FL.map((f) => f.z < 0 ? { d: 9, t: 1 } : TH.reduce((m, l) => { const d = Math.hypot((l.b.x - f.x) / 0.45, (l.b.y - f.y) / 0.16); return d < m.d ? { d, t: l.t } : m }, { d: 9, t: 1 })), [])
  const virk = stig || s, bil = (x: number) => SP.current * 0.2 * Math.sign(x - SPR) * Math.exp(-(((x - SPR) / 1.6) ** 2)), ofan = (x: number) => BOTN - 0.02 + 0.03 * Math.sin(x * 2), nedan = (x: number) => BOTN - 0.75 - 0.18 * Math.cos(x * 5) - 0.12 * BO.current
  return <group>
    <group position={sima ? [-0.1, 0.05, 0] : [0.8, -0.6, 0]} rotation={[0.12, -0.12, 0]} scale={sima ? 0.62 : 0.93}>
      <Eintok n={FL.length} geo={G.kubb} efni={flaga} f={(i, o, t) => { const f = FL[i], n = naer[i], leyst = n.d < 1.5 && THR.current > n.t ? KE.current * (1 - n.d / 1.9) : 0, los = f.k === NL - 1 ? 0.5 + 0.5 * KE.current : f.k === NL - 2 ? KE.current * 0.5 : 0, h = f.y > BOTN + 0.5 ? (f.y - BOTN) / 2 : 0
        o.position.set(f.x + bil(f.x) * (0.3 + h) * 1.6, f.y + los * 0.05 * (1 + Math.sin(t * 0.7 + i)) , f.z); o.rotation.z = (slembi(i, 7) - 0.5) * (0.05 + 0.3 * los) - bil(f.x) * h * 0.8; o.scale.set(f.b * 0.97 * (1 - 0.35 * leyst), HL * 0.86 * (1 - 0.6 * leyst), 0.72) }} />
      <Jardlag x0={-W / 2 - 0.15} x1={W / 2 + 0.15} dypt={1.9} n={140} topp={ofan} botn={nedan} efni={yf} lykill={() => BO.current * 2} />
      <Jardlag x0={-W / 2 - 0.15} x1={W / 2 + 0.15} dypt={1.9} n={140} topp={(x) => nedan(x) - 0.004} botn={() => BOTN - 1.75} efni={le} lykill={() => BO.current * 2} />
      <mesh position={[0, BOTN - 1.4, 0.03]} rotation={[0, 0, Math.PI / 2]} material={aed} raycast={() => null}><cylinderGeometry args={[0.13, 0.13, W + 0.35, 26]} /></mesh>
      <Agnir n={150} litur="#eaa890" ljos={0} f={(i, _t, o) => { const x = -W / 2 + W * ((i + 0.5) / 150), v = i % 3; o.position.set(x, lerp(nedan(x) + 0.11, ofan(x) - 0.09, v / 2), 0.02); o.scale.set(1.1, v === 2 ? 0.7 : 1, 0.6) }}><sphereGeometry args={[0.09, 14, 10]} /></Agnir>
      <Agnir n={150} litur="#7a4a9a" ljos={0} f={(i, _t, o) => { const x = -W / 2 + W * ((i + 0.5) / 150), v = i % 3; o.position.set(x, lerp(nedan(x) + 0.11, ofan(x) - 0.09, v / 2), 0.075); o.scale.set(1.1, v === 2 ? 0.7 : 1, 0.6) }}><sphereGeometry args={[0.038, 12, 8]} /></Agnir>
      {/* Þræðirnir, einn liður í einu, með skilrúmum á milli */}
      {([[svep, false], [daudur, true]] as const).map(([ef, d]) => <Eintok key={String(d)} n={TH.length} geo={G.lidur} efni={ef} f={(i, o, t) => { const l = TH[i], k = mjuk(l.t, l.t + 0.06, THR.current * 1.06), ytt = LY.current > slembi(i, 8) * 0.9 + 0.05; if (k < 0.03 || ytt !== d) return false; const g = d ? mjuk(slembi(i, 8) * 0.9, 1.1, LY.current) : 0; stefna.subVectors(l.b, l.a); const len = stefna.length(); o.position.copy(l.a).addScaledVector(stefna, 0.5 * k); o.position.x += bil(o.position.x) * 0.9; o.position.z += 0.17 + 0.01 * Math.sin(t + i); o.quaternion.setFromUnitVectors(UPP, stefna.normalize()); const r = 0.115 * (1 - 0.55 * g); o.scale.set(r, len * 0.56 * k, r) }} />)}
      {/* Gró: kubbslegar keðjur sem losna og setjast */}
      <Eintok n={48} geo={G.kula} efni={e.gro} f={(i, o, t) => { if (slembi(i, 9) > GR.current) return false; const kyrr = i % 3 !== 0, x = kyrr ? [-2.5, -1.2, 0.05, 1.3, 2.5][i % 5] + (slembi(i, 10) - 0.5) * 0.7 : (slembi(i, 10) - 0.5) * W * 0.9, u = (slembi(i, 11) + t * 0.05) % 1; o.position.set(x + (kyrr ? 0 : 0.3 * Math.sin(u * 5 + i)), kyrr ? TOPP + 0.09 : lerp(TOPP + 1.5, TOPP + 0.1, u), 0.25 - 0.4 * slembi(i, 12)); const m = kyrr ? 1 : Math.min(1, u * 8, (1 - u) * 8); o.scale.set(0.095 * m, 0.075 * m, 0.08 * m); o.rotation.z = i }} />
      <Eintok n={26} geo={G.kula} efni={e.vatn} f={(i, o) => { if (slembi(i, 13) > RA.current) return false; const r = 0.08 + 0.1 * slembi(i, 14); o.position.set((slembi(i, 15) - 0.5) * W * 0.92, TOPP + 0.03, 0.2 - 1.3 * slembi(i, 16)); o.scale.set(r, r * 0.6, r) }} />
      {/* Keratínbútar losna og ensím */}
      <Agnir n={90} litur="#f0c86a" ljos={0.35} f={(i, t, o) => { if (slembi(i, 17) > KE.current * (1 - LY.current)) return false; const l = TH[(i * 7) % TH.length]; if (l.t > THR.current) return false; const u = (slembi(i, 18) + t * 0.25) % 1, w = i * 2.4; o.position.set(l.b.x + bil(l.b.x) + Math.cos(w) * 0.28 * u, l.b.y + Math.sin(w) * 0.16 * u, 0.5); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 4)) }}><sphereGeometry args={[0.026, 8, 6]} /></Agnir>
      <Eintok n={22} geo={bf.neutrofill} efni={hvit} f={(i, o, t) => { const k = mjuk(slembi(i, 19) * 0.8, slembi(i, 19) * 0.8 + 0.2, BO.current); if (k < 0.04) return false; const x = (slembi(i, 20) - 0.5) * W * 0.85; o.position.set(x + 0.05 * Math.sin(t * 0.7 + i), lerp(BOTN - 1.4, i % 3 ? nedan(x) - 0.2 : BOTN - 0.2, k) + 0.03 * Math.cos(t + i), 0.2); o.rotation.set(i, t * 0.3 + i, 0); o.scale.setScalar(0.13) }} />
      <Eintok n={9} geo={G.kula} efni={e.krem} f={(i, o, t) => { const k = mjuk(i / 16, i / 16 + 0.3, LY.current); if (k < 0.03) return false; o.position.set(-W / 2 + 0.5 + i * 0.78, TOPP + 0.12 + 0.02 * Math.sin(t + i), -0.35); o.scale.set(0.62 * k, 0.13 * k, 0.6 * k) }} />
      <Agnir n={70} litur="#ffffff" ljos={0.1} f={(i, t, o) => { if (slembi(i, 21) > LY.current) return false; const u = (slembi(i, 22) + t * 0.14) % 1; o.position.set((slembi(i, 23) - 0.5) * W * 0.9, lerp(TOPP + 0.1, BOTN + 0.1, u), 0.5); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 5)) }}><sphereGeometry args={[0.03, 10, 8]} /></Agnir>
      <Merki position={sima ? [0, BOTN - 2.2, 0.3] : [-1.1, TOPP + 0.75, 0.3]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
      {!sima && <><Merki position={[3.9, 0.35, 0.3]} texti="Hornlag" flokkur="daufur" /><Merki position={[3.9, BOTN - 0.4, 0.3]} texti="Lifandi yfirhúð" flokkur="daufur" /></>}
    </group>
    {/* Tærnar að framan og ofan */}
    <group position={sima ? [1.6, 1.95, 0] : [2.4, 1.95, 0]} rotation={[0.92, 0, 0.1]} scale={sima ? 0.32 : 0.44}>
      <mesh material={hud} position={[0.05, 0.03, -1.6]} rotation={[0, 0.12, 0]} scale={[1.55, 0.6, 1.5]} raycast={() => null}><sphereGeometry args={[1, 48, 32]} /></mesh><mesh material={hud} position={[0.12, 0.2, -3.3]} rotation={[-0.12, 0, 0]} scale={[1.12, 0.85, 2.7]} raycast={() => null}><sphereGeometry args={[1, 48, 32]} /></mesh>
      {TAER.map(([x, l, r, h], i) => <group key={i} position={[x, -0.05, -0.7]} rotation={[0, h * 1.6, 0]}><mesh geometry={G.ta} material={hud} position={[0, 0, l * 0.3]} rotation={[Math.PI / 2, 0, 0]} scale={[r, r * 0.5 + l * 0.34, r * 0.85]} raycast={() => null} /><mesh geometry={G.nogl} material={nogl} position={[0, r * 0.52, l * 0.86 + r * 0.35]} rotation={[0.3, 0, 0]} scale={[r * 0.62, r * 0.42, r * 0.7]} raycast={() => null} /></group>)}
      <Eintok n={44} geo={G.kula} efni={e.raudt} f={(i, o) => { const j = i % 4, k = Math.max(BO.current, 0.4 * KE.current); if (slembi(i, 24) > k) return false; const x = [-0.46, 0.1, 0.62, 1.08][j]; o.position.set(x + (slembi(i, 25) - 0.5) * 0.1, 0.02 + 0.12 * slembi(i, 26), -0.45 + 0.75 * slembi(i, 27)); o.scale.set(0.06, 0.05, 0.1) }} />
      <Eintok n={36} geo={G.kubb} efni={e.hreistur} f={(i, o) => { const j = i % 4; if (slembi(i, 28) > KE.current) return false; const x = [-0.46, 0.1, 0.62, 1.08][j]; o.position.set(x + (slembi(i, 29) - 0.5) * 0.2, 0.12 + 0.1 * slembi(i, 30), -0.4 + 0.75 * slembi(i, 31)); o.rotation.set(i, i * 2, i); o.scale.set(0.1, 0.02, 0.08) }} />
      {!sima && <Merki position={[0, 0, 1.6]} texti="Á milli tánna" flokkur="daufur" />}
    </group>
  </group>
}
