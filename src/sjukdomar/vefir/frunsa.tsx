import { useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { glerefni, mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { gull, useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Bordi } from './sameiginlegt/bordi'
import { Jardlag } from './sameiginlegt/jardlag'

/** inn: veirur á leið frá vör að hnoði. dv: erfðaefni í dvala. vi: veiran fjölgar sér. ut: veirur á leið út í vör. bl: blöðrur. hr: hrúður. bo: roði. vo: T-frumur á verði. */
const STIG = [
  { inn: 0, dv: 0, vi: 0, ut: 0, bl: 0, hr: 0, bo: 0, vo: 0, merki: 'Taugafruma', hud: 'Heil vör' },
  { inn: 1, dv: 0.35, vi: 0, ut: 0, bl: 0.12, hr: 0, bo: 0.3, vo: 0.15, merki: 'Veiran berst að frumunni', hud: 'Smit' },
  { inn: 0, dv: 1, vi: 0, ut: 0, bl: 0, hr: 0, bo: 0, vo: 1, merki: 'Erfðaefnið í dvala', hud: 'Heil vör' },
  { inn: 0, dv: 1, vi: 1, ut: 1, bl: 0.06, hr: 0, bo: 0.5, vo: 0.5, merki: 'Nýjar veirur', hud: 'Stingir og roði' },
  { inn: 0, dv: 1, vi: 0.7, ut: 0.7, bl: 1, hr: 0, bo: 1, vo: 0.7, merki: 'Nýjar veirur', hud: 'Blöðrur' },
  { inn: 0, dv: 1, vi: 0.12, ut: 0.06, bl: 0.35, hr: 0.6, bo: 0.4, vo: 0.8, merki: 'Fjölgunin stöðvast', hud: 'Grær heldur fyrr' },
]
type P3 = [number, number, number]
/** Þrenndartaugin í höfðinu. Hnitin eru í sentimetrum eins og líkanið. */
const HNOD: P3 = [-3, 1.2, 1.4], VOR: P3 = [-2.1, -6.1, 9.9]
const kr = (p: P3[]) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)), false, 'centripetal')
const GREIN = [kr([HNOD, [-3.4, -1.2, 1.9], [-4.2, -4, 2.5], [-4.6, -6.4, 4.2], [-3.6, -7.6, 7.2], [-2.6, -7.3, 9], VOR]), kr([HNOD, [-3, 0.6, 3.2], [-3, -0.6, 6], [-2.9, -1.6, 8.6], [-2.4, -3.6, 9.8], [-1.8, -4.7, 10.2]]), kr([HNOD, [-2.8, 2.4, 3.2], [-2.8, 4, 6.4], [-2.8, 5.6, 9.2], [-2.6, 8.6, 8.6]]), kr([HNOD, [-2.2, 0.9, 0.2], [-1.2, 0.5, -1.4], [-0.5, 0.2, -2.4]])]
/** Stækkaða taugafruman, síminn upp úr henni og húðin á vörinni. */
const FR: [number, number] = [0, -1.75], HUDY = 0.95, HH = 0.32
const SIMI = kr([[0, -1.05, 0.05], [0.05, -0.55, 0.06], [-0.05, 0, 0.06], [0, 0.5, 0.06]]), GREINAR = [-0.72, 0, 0.7].map((x) => kr([[0, 0.45, 0.06], [x * 0.4, 0.65, 0.07], [x * 0.9, 0.85, 0.07], [x, HUDY + 0.12, 0.07]]))
const BL = [{ x: -0.72, z: 0, r: 0.3 }, { x: 0.02, z: 0, r: 0.36 }, { x: 0.74, z: 0, r: 0.27 }, { x: -0.38, z: -0.55, r: 0.25 }, { x: 0.4, z: -0.6, r: 0.28 }, { x: -0.95, z: -0.8, r: 0.2 }, { x: 1, z: -0.75, r: 0.2 }]
export function Vorin({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 4 : stig], sima = useThree((q) => q.size.width < q.size.height), h = useNet('hofud'), sj = useNet('sjuk'), INN = useMjukt(a.inn, 0.8), DV = useMjukt(a.dv, 0.7), VI = useMjukt(a.vi, 0.7), UT = useMjukt(a.ut, 0.7), BB = useMjukt(a.bl, 0.5), HR = useMjukt(a.hr, 0.5), BO = useMjukt(a.bo, 0.7), VO = useMjukt(a.vo, 0.7)
  const taug = useVef({ a: '#e8c060', b: '#b8862e', tid: 0.6, hryf: 0.01, gljai: 0.5 }), frumu = useVef({ a: '#d8a860', b: '#9a682a', tid: 4, hryf: 0.012, gljai: 0.5, tvihlida: true }), t4 = useVef({ a: '#5a8ae0', b: '#2e4c9a', tid: 5, hryf: 0.04, gljai: 0.4 }), hrud = useVef({ a: '#8a4a26', b: '#4a2410', tid: 5, hryf: 0.08, gljai: 0.3 }), augn = useVef({ a: '#c08e7a', b: '#a87462', tid: 0.12, hryf: 0, gljai: 0.3 })
  const e = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.45, clearcoat: 0.4, envMapIntensity: 0.4, side: THREE.DoubleSide, ...x }); augn.transparent = true; augn.opacity = 0.34; augn.depthWrite = false; return { gler: glerefni('#ffb9a0', 0.8), thekja: m('#c8786c'), le: m('#8a4444'), vokvi: m('#f0d890', { transparent: true, opacity: 0.55, roughness: 0.12, clearcoat: 1, depthWrite: false }), innra: m('#5a3a1c', { roughness: 0.8, clearcoat: 0 }), kjarni: m('#5a3a86'), dna: m('#ff8a2a', { emissive: '#c04a08', emissiveIntensity: 0.5 }), sar: m('#e0483a', { emissive: '#a01810', emissiveIntensity: 0.25 }) } }, [augn]), w = useMemo(() => new THREE.Color(), []), v = useMemo(() => new THREE.Vector3(), [])
  const G = useMemo(() => {
    const p = new THREE.Shape(); for (let i = 0; i <= 90; i++) { const b = (i / 90) * Math.PI * 2, r = 0.78 + 0.05 * Math.sin(b * 3 + 1) + 0.28 * Math.exp(-((b - Math.PI / 2) ** 2) * 22) + 0.16 * Math.exp(-((b - 3.6) ** 2) * 30) + 0.16 * Math.exp(-((b - 5.6) ** 2) * 30); if (i) p.lineTo(Math.cos(b) * r, Math.sin(b) * r); else p.moveTo(Math.cos(b) * r, Math.sin(b) * r) }
    const gat = new THREE.Path(); gat.absarc(0, -0.02, 0.63, 0, Math.PI * 2, true); p.holes.push(gat)
    return { skel: new THREE.ExtrudeGeometry(p, { depth: 0.45, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.06, bevelSegments: 5, curveSegments: 60 }).translate(0, 0, -0.45), kula: new THREE.SphereGeometry(1, 36, 26), hringur: new THREE.TorusGeometry(0.13, 0.022, 10, 44), greinar: GREIN.map((c, i) => new THREE.TubeGeometry(c, 90, i === 3 ? 0.42 : 0.24, 12)), simi: new THREE.TubeGeometry(SIMI, 50, 0.085, 14), endar: GREINAR.map((c) => new THREE.TubeGeometry(c, 30, 0.04, 10)), hrud: new THREE.IcosahedronGeometry(1, 3), veira: mergeGeometries([new THREE.SphereGeometry(0.82, 18, 14), ...gull(24).map((q) => new THREE.SphereGeometry(0.2, 8, 6).translate(q.x * 0.92, q.y * 0.92, q.z * 0.92))]) }
  }, [])
  useFrame(() => { e.thekja.color.set('#c8786c').lerp(w.set('#cc3038'), 0.6 * BO.current); e.le.color.set('#8a4444').lerp(w.set('#9c2028'), 0.6 * BO.current) })
  const bh = (q: (typeof BL)[number]) => q.r * 1.05 * BB.current, topp = (x: number, z: number) => { let y = HUDY + HH + 0.015 * Math.sin(x * 5 + z * 3); if (BB.current > 0.01) for (const q of BL) { const d = Math.hypot(x - q.x, z - q.z) / q.r; if (d < 1) y += bh(q) * Math.sqrt(1 - d * d) } return y }, l = () => BB.current * 4
  /** Veira á leið eftir símanum. u er 0 í frumunni og 1 í húðinni. */
  const aleid = (i: number, u: number, o: THREE.Object3D) => { if (u < 0.6) SIMI.getPointAt(u / 0.6, v); else GREINAR[i % 3].getPointAt((u - 0.6) / 0.4, v); o.position.copy(v); o.position.z += 0.1 }
  return <group position={sima ? [0, 0.85, 0] : [0.95, 0.15, 0]}>
    {/* Höfuðið séð frá hlið með þrenndartauginni */}
    <group position={sima ? [-1.35, 0.1, 0] : [-1.35, -0.1, 0]} scale={sima ? 0.105 : 0.19} rotation={[0.04, 0.98, 0]}>
      <mesh geometry={h.hud} material={augn} renderOrder={2} raycast={() => null} /><mesh geometry={h.hud} material={e.gler} renderOrder={3} raycast={() => null} /><mesh geometry={h.eyru} material={augn} renderOrder={3} raycast={() => null} />
      {G.greinar.map((g, i) => <mesh key={i} geometry={g} material={taug} raycast={() => null} />)}<mesh geometry={G.kula} material={taug} position={HNOD} scale={[0.75, 1, 1]} raycast={() => null} />
      <Agnir n={26} litur="#ff8a2a" ljos={0.7} f={(i, t, o) => { const ut = slembi(i, 1) < UT.current, inn = slembi(i, 1) < INN.current; if (!ut && !inn) return false; const u = (slembi(i, 2) + t * 0.07) % 1; GREIN[0].getPointAt(ut ? u : 1 - u, o.position); o.position.x -= 0.3; o.scale.setScalar(0.26 * Math.min(1, u * 10, (1 - u) * 10)) }}><sphereGeometry args={[1, 14, 10]} /></Agnir>
      <Eintok n={7} geo={G.kula} efni={e.sar} rod={4} f={(i, o) => { const k = Math.max(BB.current, 0.8 * HR.current); if (k < 0.1) return false; o.position.set(VOR[0] + (slembi(i, 3) - 0.5) * 1.3, VOR[1] + (slembi(i, 4) - 0.5) * 0.8, VOR[2] + 0.1); o.scale.setScalar(0.27 * k) }} />
      <Merki position={[HNOD[0], HNOD[1] + (sima ? 2.4 : 0.9), HNOD[2]]} hlid={sima ? 0 : -150} texti="Hnoð þrenndartaugar" flokkur={sima ? 'daufur' : 'lina'} />
    </group>
    {/* Taugafruman úr hnoðinu og húðin á vörinni, stækkað */}
    <group position={sima ? [1.45, 0.2, 0] : [2.75, -0.05, 0]} scale={sima ? 0.66 : 1.12}>
      <group position={[FR[0], FR[1], 0]}><mesh geometry={G.skel} material={frumu} raycast={() => null} /><mesh position={[0, -0.02, -0.4]} raycast={() => null} material={e.innra}><circleGeometry args={[0.7, 48]} /></mesh><mesh geometry={G.kula} material={e.kjarni} position={[0, -0.04, -0.2]} scale={[0.38, 0.38, 0.2]} raycast={() => null} /></group>
      <mesh geometry={G.simi} material={frumu} raycast={() => null} />{G.endar.map((g, i) => <mesh key={i} geometry={g} material={frumu} raycast={() => null} />)}
      {/* DNA veirunnar liggur eins og hringur í kjarnanum */}
      <Eintok n={3} geo={G.hringur} efni={e.dna} f={(i, o, t) => { const k = mjuk(i * 0.25, i * 0.25 + 0.4, DV.current); if (k < 0.05) return false; o.position.set(FR[0] + [-0.13, 0.15, 0.01][i], FR[1] + [0.06, 0.05, -0.2][i], 0.05); o.rotation.set(0.35 * Math.sin(t * 0.5 + i), 0.35 * Math.cos(t * 0.4 + i * 2), 0); o.scale.setScalar(k * (1 + 0.12 * VI.current * Math.sin(t * 4 + i))) }} />
      <Agnir n={46} litur="#ff8a2a" ljos={0.35} f={(i, t, o) => { if (slembi(i, 5) > VI.current) return false; const b = i * 2.4 + 0.2 * Math.sin(t * 0.6 + i), r = 0.42 + 0.15 * slembi(i, 6); o.position.set(FR[0] + Math.cos(b) * r, FR[1] + Math.sin(b) * r, 0.04); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.047) }}><primitive object={G.veira} attach="geometry" /></Agnir>
      <Agnir n={44} litur="#ff8a2a" ljos={0.35} f={(i, t, o) => { const ut = slembi(i, 7) < UT.current, inn = slembi(i, 7) < INN.current; if (!ut && !inn) return false; const u = (slembi(i, 8) + t * 0.09) % 1; aleid(i, ut ? u : 1 - u, o); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.052 * Math.min(1, u * 10, (1 - u) * 10)) }}><primitive object={G.veira} attach="geometry" /></Agnir>
      <Eintok n={7} geo={sj.tfruma_sma} efni={t4} f={(i, o, t) => { const k = mjuk(i / 7 - 0.05, i / 7 + 0.1, VO.current); if (k < 0.04) return false; const b = [2.5, 3.1, 3.75, 4.4, 5.05, 5.7, 0.45][i] + 0.05 * Math.sin(t * 0.5 + i); o.position.set(FR[0] + Math.cos(b) * 1.08, FR[1] + Math.sin(b) * 0.98, 0.1); o.rotation.set(t * 0.2 + i, i, 0); o.scale.setScalar(0.17 * k) }} />
      <Jardlag x0={-1.35} x1={1.35} dypt={1.3} n={90} m={26} topp={() => HUDY + 0.12} botn={() => 0.42} efni={e.le} lykill={l} />
      <Jardlag x0={-1.35} x1={1.35} dypt={1.3} n={120} m={44} topp={topp} botn={(x) => HUDY + 0.05 * Math.sin(x * 9)} efni={e.thekja} lykill={l} />
      {BL.slice(0, 3).map((q, i) => <group key={i} position={[0, 0, 0.02]}><Bordi n={26} m={10} dypt={0} bunga={0.05} f={(u) => { const x = q.x + (u * 2 - 1) * q.r * 0.86, k = bh(q) / q.r, y = topp(x, 0) - 0.06; return [x, Math.min(y, y - (y - HUDY - 0.09) * Math.min(1, k * 1.2) * Math.sqrt(Math.max(0, 1 - (u * 2 - 1) ** 2))), x, y] }} efni={e.vokvi} lykill={l} rod={5} /></group>)}
      <Agnir n={36} litur="#ff8a2a" ljos={0.3} f={(i, t, o) => { const q = BL[i % 3], k = bh(q) / q.r; if (k < 0.3) return false; const b = slembi(i, 11) * 6.283 + 0.2 * t, r = Math.sqrt(slembi(i, 12)) * 0.58 * q.r; o.position.set(q.x + Math.cos(b) * r, HUDY + HH - 0.06 + 0.35 * q.r + Math.sin(b) * r * 0.7, 0.09); o.scale.setScalar(0.04 * k) }}><primitive object={G.veira} attach="geometry" /></Agnir>
      <Agnir n={56} litur="#6e3a6c" ljos={0.04} f={(i, _t, o) => { const x = -1.3 + 2.6 * ((i >> 1) / 27), r = i % 2; if (r && BL.slice(0, 3).some((q) => Math.abs(q.x - x) < q.r * 0.8 && bh(q) > 0.05)) return false; o.position.set(x, HUDY + (r ? 0.21 : 0.09 + 0.04 * Math.sin(x * 9)), 0.012); o.scale.set(1, 1.2, 0.4) }}><sphereGeometry args={[0.028, 10, 8]} /></Agnir>
      <Eintok n={28} geo={G.hrud} efni={hrud} f={(i, o) => { const q = BL[i % 7], k = mjuk(slembi(i, 13) * 0.5, slembi(i, 13) * 0.5 + 0.4, HR.current); if (k < 0.03) return false; const b = i * 2.4, r = q.r * 0.45 * (i < 7 ? 0 : 1); o.position.set(q.x + Math.cos(b) * r, topp(q.x, q.z) + 0.01, q.z + Math.sin(b) * r - (q.z ? 0 : 0.1)); o.rotation.set(0.3 * slembi(i, 14), i, 0.3 * slembi(i, 15)); o.scale.set(q.r * 0.6, 0.07, q.r * 0.55).multiplyScalar(k) }} />
      <Merki position={sima ? [0, -2.95, 0.3] : [0.35, -1.75, 0.3]} hlid={sima ? 0 : 75} texti={a.merki} flokkur={sima ? (stig || s ? 'fremst' : '') : `lina ${stig || s ? 'fremst' : ''}`} />
      <Merki position={[0, lerp(1.6, 1.95, a.bl), 0.3]} texti={a.hud} flokkur={a.bl || a.bo ? 'fremst' : ''} />
      {!sima && a.vo > 0.4 && <Merki position={[-1, -1.4, 0.3]} hlid={-50} texti="T-frumur" flokkur="lina daufur" />}
    </group>
  </group>
}
