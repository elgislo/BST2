import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'

/** ae: stærð meinsins. ut: vöxtur út fyrir hýðið. me: meinvarp í hryggjarlið. psa: PSA í blóði. ho: karlhormón. sk: kirtillinn tekinn. ge: geislar. */
const STIG = [
  { ae: 0, ut: 0, me: 0, psa: 0.1, ho: 0.7, sk: 0, ge: 0, merki: 'Ytri hluti kirtilsins' },
  { ae: 0.2, ut: 0, me: 0, psa: 0.18, ho: 0.7, sk: 0, ge: 0, merki: 'Lítið mein' },
  { ae: 0.62, ut: 0, me: 0, psa: 0.45, ho: 0.7, sk: 0, ge: 0, merki: 'Mein innan kirtilsins' },
  { ae: 0.95, ut: 1, me: 0, psa: 0.75, ho: 0.7, sk: 0, ge: 0, merki: 'Komið út fyrir hýðið' },
  { ae: 1, ut: 1, me: 1, psa: 1, ho: 0.7, sk: 0, ge: 0, merki: 'Frumur berast með blóði' },
  { ae: 0.62, ut: 0, me: 0, psa: 0, ho: 0.7, sk: 1, ge: 0, merki: 'Þvagrásin saumuð saman' },
  { ae: 0.14, ut: 0, me: 0, psa: 0.15, ho: 0.7, sk: 0, ge: 1, merki: 'Geislar mætast í meininu' },
  { ae: 0.55, ut: 0.4, me: 0.4, psa: 0.25, ho: 0.04, sk: 0, ge: 0, merki: 'Meinið hopar' },
]
type P2 = [number, number]
const kr = (p: P2[], lokad = true) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(q[0], q[1], 0)), lokad, 'centripetal'), V2 = (c: THREE.CatmullRomCurve3, n = 160) => c.getSpacedPoints(n).map((p) => new THREE.Vector2(p.x, p.y))
/** Útlínur í þversniði. Uppi er fram og niðri er aftur að endaþarmi. */
const HYDI = kr([[0, 1.36], [1.05, 1.24], [1.85, 0.55], [2.02, -0.35], [1.6, -1.12], [0.75, -1.36], [0, -1.24], [-0.75, -1.36], [-1.6, -1.12], [-2.02, -0.35], [-1.85, 0.55], [-1.05, 1.24]])
const YTRI = kr([[1.78, 0.42], [1.9, -0.35], [1.5, -1.03], [0.73, -1.25], [0, -1.13], [-0.73, -1.25], [-1.5, -1.03], [-1.9, -0.35], [-1.78, 0.42], [-1.4, 0.2], [-1.36, -0.25], [-0.95, -0.62], [0, -0.68], [0.95, -0.62], [1.36, -0.25], [1.4, 0.2]])
const INNRI = kr([[0.32, 0.78], [0.95, 0.72], [1.26, 0.25], [1.12, -0.25], [0.66, -0.5], [0.34, -0.3], [0.4, 0.22]])
const RAS: P2 = [0, 0.16], MEIN: P2 = [1.2, -0.72], NK = 120, NUT = 26
const inni = (P: THREE.Vector2[], x: number, y: number) => { let k = false; for (let a = 0, b = P.length - 1; a < P.length; b = a++) { const p = P[a], q = P[b]; if (p.y > y !== q.y > y && x < ((q.x - p.x) * (y - p.y)) / (q.y - p.y) + p.x) k = !k } return k }
/** Staðir kirtilganga: ytri hlutinn og innri hlutinn báðum megin. */
const GANGAR = (() => { const Y = V2(YTRI), I = V2(INNRI), u: P2[] = []; for (let i = 0; i < 1600 && u.length < 74; i++) { const x = lerp(-1.95, 1.95, slembi(i, 1)), y = lerp(-1.3, 1.2, slembi(i, 2)); if (!inni(Y, x, y) && !inni(I, Math.abs(x), y)) continue; if (u.every((q) => Math.hypot(q[0] - x, q[1] - y) > 0.25)) u.push([x, y]) } return u })()
/** Krabbameinsfrumur raðast út frá miðju meinsins. */
const FRUMUR = Array.from({ length: NK }, (_, i) => { const r = Math.sqrt((i + 0.5) / NK), a = i * 2.39996; return { x: Math.cos(a) * r * 0.86, y: Math.sin(a) * r * 0.5, z: 0.1 + 0.16 * Math.sqrt(1 - r * r) + 0.05 * slembi(i, 3), r } })
const AED = new THREE.CatmullRomCurve3([[1.75, -1.35, 0.1], [2.35, -1.8, 0.2], [3, -1.75, 0.2], [3.35, -1.1, 0.1], [3.45, -0.35, 0]].map((p) => new THREE.Vector3(p[0], p[1], p[2])), false, 'centripetal')
/** Blöðruhálskirtillinn í þversniði, endaþarmurinn fyrir aftan og hryggjarliður til hægri. */
export function Hvekkmein({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), sj = useNet('sjuk'), hr = useNet('stod-hryggur'), AE = useMjukt(a.ae, 0.55), UT = useMjukt(a.ut, 0.5), ME = useMjukt(a.me, 0.45), PS = useMjukt(a.psa, 0.7), HO = useMjukt(a.ho, 0.8), SK = useMjukt(a.sk, 0.9), GE = useMjukt(a.ge, 0.8), kirt = useRef<THREE.Group>(null), saum = useRef<THREE.Group>(null), lid = useRef<THREE.Group>(null), T = useRef(0)
  const hydi = useVef({ a: '#b88a80', b: '#7c4c48', tid: 4, hryf: 0.02, gljai: 0.4 }), ytri = useVef({ a: '#d89a80', b: '#a45e4c', tid: 6, hryf: 0.02, gljai: 0.4 }), innri = useVef({ a: '#c4766c', b: '#86403e', tid: 6, hryf: 0.02, gljai: 0.4 }), ras = useVef({ a: '#e8b0a0', b: '#b46a62', tid: 5, hryf: 0.02, gljai: 0.6, tvihlida: true }), thel = useVef({ a: '#e8b49c', b: '#b87c68', tid: 8, hryf: 0.01, gljai: 0.5 }), mein = useVef({ a: '#9a5ac8', b: '#5a2c86', tid: 4, hryf: 0.04, gljai: 0.4 }), tarmur = useVef({ a: '#c0686a', b: '#803a42', tid: 3, hryf: 0.03, gljai: 0.6, tvihlida: true }), bein = useVef({ a: '#d0bd98', b: '#9c8660', tid: 5, hryf: 0.03, gljai: 0.3 }), nytt = useVef({ a: '#e0d4b8', b: '#b8a680', tid: 9, hryf: 0.06, gljai: 0.3 })
  const e = useMemo(() => ({ aed: new THREE.MeshPhysicalMaterial({ color: '#6a7ad0', transparent: true, opacity: 0.34, roughness: 0.25, clearcoat: 0.7, depthWrite: false }), geisli: new THREE.MeshBasicMaterial({ color: '#ffe27a', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }), saumur: new THREE.MeshPhysicalMaterial({ color: '#3a6ab0', roughness: 0.4 }) }), [])
  const G = useMemo(() => {
    const b = { depth: 0.3, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.05, bevelSegments: 4, curveSegments: 2 }, form = (c: THREE.CatmullRomCurve3, gat?: THREE.CatmullRomCurve3) => { const q = new THREE.Shape(V2(c)); if (gat) q.holes.push(new THREE.Path(V2(gat))); return q }
    const hringur = (r: number, ry = r, x = 0, y = 0, sk = 0) => kr(Array.from({ length: 28 }, (_, i) => { const w = (i / 28) * 6.2832, k = 1 + sk * Math.sin(w * 7); return [x + Math.cos(w) * r * k, y + Math.sin(w) * ry * k] as P2 }))
    const l4 = hr.l4.clone(); l4.computeBoundingBox(); const m = l4.boundingBox!.getCenter(new THREE.Vector3()), st = l4.boundingBox!.getSize(new THREE.Vector3()); l4.translate(-m.x, -m.y, -m.z).scale(1.9 / st.x, 1.9 / st.x, 1.9 / st.x)
    const kula = new THREE.SphereGeometry(1, 72, 40); { const p = kula.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setXYZ(i, x * 2.0, y * 1.36 - 0.02 - (y < -0.6 ? -0.1 * Math.exp(-x * x * 14) : 0), Math.min(0, p.getZ(i)) * 1.5) } kula.computeVertexNormals() }
    const zm = (0.95 * st.z) / st.x
    return { zm, hydi: new THREE.ExtrudeGeometry(form(HYDI, hringur(0.2, 0.2, ...RAS)), b).translate(0, 0, -0.42), bak: kula, ytri: new THREE.ExtrudeGeometry(form(YTRI), { ...b, depth: 0.1 }).translate(0, 0, -0.1), innri: new THREE.ExtrudeGeometry(form(INNRI), { ...b, depth: 0.1 }).translate(0, 0, -0.1), ras: new THREE.ExtrudeGeometry(form(hringur(0.24, 0.27), hringur(0.13, 0.16, 0, 0, 0.12)), { ...b, depth: 1.6 }).translate(0, 0, -1.6), gangur: new THREE.TorusGeometry(0.075, 0.034, 10, 20), tarmur: new THREE.ExtrudeGeometry(form(hringur(1.25, 0.58), hringur(0.92, 0.27, 0, 0, 0.09)), { ...b, depth: 1.3, bevelSize: 0.05, bevelThickness: 0.07 }).translate(0, 0, -1.35), aed: new THREE.TubeGeometry(AED, 60, 0.15, 16), l4, hnud: new THREE.SphereGeometry(1, 24, 18), sauma: new THREE.TorusGeometry(0.33, 0.045, 12, 40) }
  }, [hr]), v = useMemo(() => new THREE.Vector3(), [])
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const k = 1 - mjuk(0.05, 0.85, SK.current); if (kirt.current) { kirt.current.visible = k > 0.02; kirt.current.scale.setScalar(Math.max(0.001, k)); kirt.current.position.set(0, 0.16 * (1 - k), 0.9 * (1 - k)) }
    if (saum.current) saum.current.scale.setScalar(Math.max(0.001, mjuk(0.5, 1, SK.current))); e.geisli.opacity = GE.current * (0.1 + 0.05 * Math.sin(T.current * 3)); if (lid.current) lid.current.rotation.y = -0.45 + 0.25 * Math.sin(T.current * 0.35)
  })
  const hylur = (x: number, y: number) => Math.hypot((x - MEIN[0]) / 0.86, (y - MEIN[1]) / 0.5) < AE.current * 1.06
  return <group position={sima ? [-0.55, 1.5, 0] : [0.1, 0.85, 0]} scale={sima ? 0.6 : 1.02} rotation={[0.1, -0.14, 0]}>
    <mesh geometry={G.ras} material={ras} position={[RAS[0], RAS[1], 0.08]} raycast={() => null} />
    <group ref={kirt}>
      <mesh geometry={G.bak} material={hydi} position={[0, 0, -0.16]} raycast={() => null} /><mesh geometry={G.hydi} material={hydi} raycast={() => null} /><mesh geometry={G.ytri} material={ytri} raycast={() => null} />{[1, -1].map((m) => <mesh key={m} geometry={G.innri} material={innri} rotation={[0, m > 0 ? 0 : Math.PI, 0]} position={[0, 0, m > 0 ? 0 : -0.1]} raycast={() => null} />)}
      <Eintok n={GANGAR.length} geo={G.gangur} efni={thel} f={(i, o) => { const [x, y] = GANGAR[i]; if (hylur(x, y)) return false; o.position.set(x, y, 0.06); o.rotation.z = i; o.scale.set(1, 0.8 + 0.4 * slembi(i, 4), 1).multiplyScalar(0.8 + 0.5 * slembi(i, 5)) }} />
      <Eintok n={NK} geo={sj.krabbi0} efni={mein} f={(i, o, t) => { const q = FRUMUR[i], k = mjuk(q.r - 0.06, q.r + 0.03, AE.current); if (k < 0.03) return false; o.position.set(MEIN[0] + q.x, MEIN[1] + q.y, q.z); o.rotation.set(i, i * 2 + t * 0.1, 0); o.scale.setScalar((0.085 + 0.035 * slembi(i, 6)) * k * (1 + 0.04 * Math.sin(t * 1.6 + i))) }} />
      <Eintok n={NUT} geo={sj.krabbi1} efni={mein} f={(i, o, t) => { const k = mjuk(slembi(i, 7) * 0.6, slembi(i, 7) * 0.6 + 0.4, UT.current); if (k < 0.03) return false; const w = -0.95 + (slembi(i, 8) - 0.5) * 0.7, r = lerp(0.6, 1.02, slembi(i, 9)); o.position.set(MEIN[0] + Math.cos(w) * r * 0.95, MEIN[1] + Math.sin(w) * r * 0.86, 0.12 + 0.14 * slembi(i, 10)); o.rotation.set(i, t * 0.1 + i, 0); o.scale.setScalar(0.1 * k) }} />
      {/* Karlhormón örva frumurnar */}
      <Agnir n={44} litur="#ff9a3a" ljos={0.6} f={(i, t, o) => { if (slembi(i, 11) > HO.current) return false; const u = (slembi(i, 12) + t * 0.1) % 1, m = i % 3 ? 1 : -1, y = lerp(-1, 0.5, slembi(i, 13)); o.position.set(m * lerp(2.7, 0.9 + 0.7 * slembi(i, 14), u), y + 0.35 * (1 - u), 0.42); o.rotation.set(t + i, t, 0); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 6)) }}><octahedronGeometry args={[0.062, 0]} /></Agnir>
    </group>
    <group ref={saum} position={[RAS[0], RAS[1], 0.1]}><mesh geometry={G.sauma} material={ras} raycast={() => null} />{Array.from({ length: 8 }, (_, i) => <mesh key={i} position={[Math.cos(i * 0.785) * 0.33, Math.sin(i * 0.785) * 0.33, 0.04]} rotation={[0, 0, i * 0.785]} material={e.saumur} raycast={() => null}><capsuleGeometry args={[0.018, 0.12, 4, 8]} /></mesh>)}</group>
    <group position={[0, -2.12, -0.12]}><mesh geometry={G.tarmur} material={tarmur} raycast={() => null} /></group>
    {/* Geislar úr mörgum áttum mætast í meininu */}
    {[0.35, 1.25, 2.15, 3.35, 5.4].map((w) => <mesh key={w} position={[MEIN[0] + Math.cos(w) * 1.35, MEIN[1] + Math.sin(w) * 1.35, 0.4]} rotation={[0, 0, w + Math.PI / 2]} material={e.geisli} renderOrder={6} raycast={() => null}><cylinderGeometry args={[0.16, 0.3, 2.7, 24, 1, true]} /></mesh>)}
    {/* Bláæð úr kirtlinum og hryggjarliður */}
    <mesh geometry={G.aed} material={e.aed} renderOrder={4} raycast={() => null} />
    <Agnir n={64} litur="#5ae0c8" ljos={0.6} r={0.036} f={(i, t, o) => { if (slembi(i, 15) > PS.current) return false; const u = (slembi(i, 16) + t * 0.09) % 1; AED.getPointAt(u, v); o.position.set(v.x + (slembi(i, 17) - 0.5) * 0.16, v.y + (slembi(i, 18) - 0.5) * 0.16, v.z + 0.06); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
    <Agnir n={7} litur="#9a5ac8" ljos={0.15} f={(i, t, o) => { if (i / 7 >= ME.current) return false; const u = (i / 7 + t * 0.06) % 1; AED.getPointAt(u, v); o.position.copy(v); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.1 * Math.min(1, u * 8, (1 - u) * 8)) }}><primitive object={sj.krabbi2} attach="geometry" /></Agnir>
    <group ref={lid} position={sima ? [3.6, 0.55, 0] : [3.6, 0.45, 0]}>
      <mesh geometry={G.l4} material={bein} raycast={() => null} />
      <Eintok n={16} geo={G.hnud} efni={nytt} f={(i, o) => { const k = mjuk(slembi(i, 19) * 0.6, slembi(i, 19) * 0.6 + 0.4, ME.current); if (k < 0.03) return false; const w = (slembi(i, 20) - 0.4) * 2; o.position.set(0.5 * Math.sin(w), -0.22 + (slembi(i, 21) - 0.5) * 0.55, G.zm - 0.5 + 0.42 * Math.cos(w)); o.scale.setScalar((0.09 + 0.08 * slembi(i, 22)) * k) }} />
      <Eintok n={18} geo={sj.krabbi0} efni={mein} f={(i, o, t) => { const k = mjuk(slembi(i, 23) * 0.5, slembi(i, 23) * 0.5 + 0.5, ME.current); if (k < 0.03) return false; const w = (slembi(i, 24) - 0.42) * 2; o.position.set(0.55 * Math.sin(w), -0.22 + (slembi(i, 25) - 0.5) * 0.6, G.zm - 0.5 + 0.5 * Math.cos(w)); o.rotation.set(i, t * 0.1, 0); o.scale.setScalar(0.085 * k) }} />
    </group>
    <Merki position={a.sk ? [RAS[0] + (sima ? 0 : 0.3), RAS[1] - (sima ? 0.75 : 0), 0.4] : a.me === 1 ? [2.6, -1.8, 0.4] : [MEIN[0], MEIN[1] + (a.ut === 1 ? -0.5 : 0), 0.5]} hlid={sima || a.me === 1 ? 0 : a.sk ? 60 : -150} texti={a.merki} flokkur={sima || a.me === 1 ? (stig || s ? 'fremst' : '') : stig || s ? 'lina fremst' : 'lina'} />
    {!sima && <><Merki position={[RAS[0], RAS[1] + 0.1, 0.4]} hlid={-245} texti="Þvagrás" flokkur="lina daufur" /><Merki position={[-1.1, -2.2, 0.2]} hlid={-46} texti="Endaþarmur" flokkur="lina daufur" /></>}<Merki position={[3.6, sima ? 1.65 : 1.75, 0]} texti={a.me ? 'Meinvarp í hrygg' : 'Hryggjarliður'} flokkur={a.me ? '' : 'daufur'} />
  </group>
}
