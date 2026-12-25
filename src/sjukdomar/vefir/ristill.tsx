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
import { Bordi } from './sameiginlegt/bordi'
import { Jardlag } from './sameiginlegt/jardlag'

/** vo: T-frumur á verði. va: hve vakandi veiran er. fe: veirur á leið út símann. bl: blöðrur. hr: hrúður. bo: roði. sk: taugaskemmd. ve: verkjaboð. */
const STIG = [
  { vo: 1, va: 0, fe: 0, bl: 0, hr: 0, bo: 0, sk: 0, ve: 0, merki: 'Veiran liggur í dvala', hud: 'Heil húð' },
  { vo: 0.25, va: 0.12, fe: 0, bl: 0, hr: 0, bo: 0, sk: 0, ve: 0, merki: 'Færri T-frumur á verði', hud: 'Heil húð' },
  { vo: 0.3, va: 1, fe: 1, bl: 0, hr: 0, bo: 0.25, sk: 0.1, ve: 0.6, merki: 'Veiran fjölgar sér', hud: 'Verkur á undan útbrotum' },
  { vo: 0.6, va: 1, fe: 0.8, bl: 1, hr: 0, bo: 1, sk: 0.35, ve: 1, merki: 'Bólga í hnoðinu', hud: 'Blöðrur' },
  { vo: 1, va: 0, fe: 0, bl: 0.06, hr: 1, bo: 0.25, sk: 1, ve: 0.75, merki: 'Aftur í dvala', hud: 'Hrúður sem grær' },
  { vo: 0.7, va: 0.12, fe: 0.08, bl: 0.3, hr: 0.35, bo: 0.4, sk: 0.15, ve: 0.25, merki: 'Fjölgunin stöðvast', hud: 'Færri blöðrur' },
  { vo: 1.4, va: 0, fe: 0, bl: 0, hr: 0, bo: 0, sk: 0, ve: 0, merki: 'Margar T-frumur á verði', hud: 'Heil húð' },
]
type P2 = [number, number]
const V = (p: P2, z = 0) => new THREE.Vector3(p[0], p[1], z)
const MAENA: P2 = [-2.05, 2.2], HNOD: P2 = [-0.3, 2.38]
const TF: P2[] = [[-0.82, 2.5], [-0.42, 2.66], [-0.34, 2.16], [0.05, 2.45], [0.32, 2.2]]
const ENDAR = [0.85, 1.7, 2.55, 3.4, 4.25]
/** Símar frá taugafrumunum í hnoðinu, niður taugina og upp í húðina. */
const SIMAR = TF.map((p, i) => { const d = (i - 2) * 0.052; return new THREE.CatmullRomCurve3([V(p, 0.12), V([-0.55 + d, 1.72], 0.14), V([-1.02 + d, 0.9], 0.14), V([-1.15 + d, -0.1], 0.14), V([-0.85 + d, -1.1 - d], 0.14), V([-0.1, -1.72 - d], 0.14), V([Math.max(0.35, ENDAR[i] - 0.75), -1.8 - d], 0.12), V([ENDAR[i] - 0.12, -1.25], 0.1), V([ENDAR[i], -0.55], 0.09), V([ENDAR[i], -0.02], 0.07)], false, 'centripetal') })
const ROT = TF.map((p, i) => new THREE.CatmullRomCurve3([V(p, 0.12), V([-1.05, 2.62 + 0.03 * i], 0.14), V([-1.5, 2.66 + 0.02 * i], 0.12), V([-1.78, 2.42], 0.1)], false, 'centripetal'))
/** Blöðrurnar. Þær fremstu eru skornar í sundur. */
const BLODRUR = Array.from({ length: 17 }, (_, i) => i < 4 ? { x: [0.95, 1.75, 2.7, 3.75][i], z: 0, r: [0.24, 0.33, 0.38, 0.28][i], m: i * 0.1 } : { x: 0.7 + 3.7 * slembi(i, 1), z: -0.45 - 1.25 * slembi(i, 2), r: 0.17 + 0.14 * slembi(i, 3), m: 0.55 * slembi(i, 4) })
const NM = 34, HH = 0.36
/** Mænan, bakrótarhnoðið, skyntaugin og húðin sem hún þjónar. */
export function Hudgeiri({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), sj = useNet('sjuk'), fo = useNet('folk'), VO = useMjukt(a.vo, 0.6), VA = useMjukt(a.va, 0.6), FE = useMjukt(a.fe, 0.7), BL = useMjukt(a.bl, 0.45), HR = useMjukt(a.hr, 0.45), BO = useMjukt(a.bo, 0.6), SK = useMjukt(a.sk, 0.5), VE = useMjukt(a.ve, 0.8)
  const hvitt = useVef({ a: '#c8b48c', b: '#967c58', tid: 5, hryf: 0.02, gljai: 0.4 }), gratt = useVef({ a: '#a8746c', b: '#744642', tid: 5, hryf: 0.02, gljai: 0.4 }), hnod = useVef({ a: '#b8806c', b: '#7a4a42', tid: 5, hryf: 0.03, gljai: 0.5 }), fruma = useVef({ a: '#d8a860', b: '#a0702e', tid: 6, hryf: 0.015, gljai: 0.5 }), myli = useVef({ a: '#d4c088', b: '#a08850', tid: 7, hryf: 0.01, gljai: 0.6 }), t4 = useVef({ a: '#5a8ae0', b: '#2e4c9a', tid: 5, hryf: 0.04, gljai: 0.4 }), hrud = useVef({ a: '#7a4422', b: '#41200e', tid: 5, hryf: 0.08, gljai: 0.3 })
  const e = useMemo(() => {
    const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.5, clearcoat: 0.3, side: THREE.DoubleSide, ...x }), u = { b: { value: 0 } }
    const madur = m('#a87c66'); madur.onBeforeCompile = (q) => { q.uniforms.uB = u.b; q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vS;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvS = position;'); q.fragmentShader = q.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vS; uniform float uB;').replace('#include <color_fragment>', '#include <color_fragment>\nfloat bd = smoothstep(-.02,.06,vS.x)*smoothstep(1.62,1.5,vS.x)*smoothstep(.62,.42,abs(vS.y-2.75+.16*vS.x)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.75,.06,.07), bd*uB);') }
    return { thekja: m('#c98c70'), le: m('#8a4848'), horn: m('#d2ab80'), slidur: m('#e0c890', { transparent: true, opacity: 0.2, depthWrite: false, side: THREE.FrontSide }), vokvi: m('#f0d890', { transparent: true, opacity: 0.6, roughness: 0.12, clearcoat: 1, depthWrite: false }), simi: m('#e0b060'), madur, u }
  }, [])
  const G = useMemo(() => {
    const hringur = (f: (w: number) => P2, n = 60) => new THREE.Shape(new THREE.CatmullRomCurve3(Array.from({ length: n }, (_, i) => V(f((i / n) * 6.2832))), true).getPoints(n * 2).map((p) => new THREE.Vector2(p.x, p.y))), b = { bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.05, bevelSegments: 4, curveSegments: 24 }
    const horn = new THREE.CatmullRomCurve3(([[0, 0.1], [0.14, 0.14], [0.32, 0.46], [0.44, 0.5], [0.36, 0.14], [0.42, -0.14], [0.5, -0.36], [0.28, -0.46], [0.14, -0.16], [0, -0.09], [-0.14, -0.16], [-0.28, -0.46], [-0.5, -0.36], [-0.42, -0.14], [-0.36, 0.14], [-0.44, 0.5], [-0.32, 0.46], [-0.14, 0.14]] as P2[]).map((p) => V(p)), true, 'centripetal').getPoints(160).map((p) => new THREE.Vector2(p.x, p.y))
    const kula = new THREE.SphereGeometry(1, 28, 20)
    return {
      maena: new THREE.ExtrudeGeometry(hringur((w) => [Math.cos(w) * 0.82, Math.sin(w) * 0.7 - 0.05 * Math.exp(-((w - 4.712) ** 2) * 40) - 0.05 * Math.exp(-((w - 1.571) ** 2) * 60)]), { ...b, depth: 1 }).translate(0, 0, -1.05), gratt: new THREE.ExtrudeGeometry(new THREE.Shape(horn), { ...b, bevelSize: 0.01, bevelThickness: 0.02, depth: 0.05 }),
      hnod: new THREE.ExtrudeGeometry(hringur((w) => [Math.cos(w) * 0.88, Math.sin(w) * 0.54]), { ...b, depth: 0.5, bevelSize: 0.06, bevelThickness: 0.08 }).translate(0, 0, -0.58), kula,
      simar: SIMAR.map((c) => new THREE.TubeGeometry(c, 140, 0.021, 8)), rot: ROT.map((c) => new THREE.TubeGeometry(c, 40, 0.021, 8)),
      slidur: new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-0.42, 1.98], [-0.62, 1.6], [-1.02, 0.9], [-1.15, -0.1], [-0.85, -1.1], [-0.1, -1.76], [0.6, -1.8]].map((p) => V(p as P2, 0.13)), false, 'centripetal'), 90, 0.2, 20), slidur2: new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-0.95, 2.6], [-1.3, 2.68], [-1.72, 2.5]].map((p) => V(p as P2, 0.12)), false, 'centripetal'), 30, 0.17, 18),
      veira: mergeGeometries([new THREE.SphereGeometry(0.82, 18, 14), ...gull(24).map((v) => new THREE.SphereGeometry(0.2, 8, 6).translate(v.x * 0.92, v.y * 0.92, v.z * 0.92))]), myl: new THREE.CapsuleGeometry(0.042, 0.1, 6, 12), kjarni: new THREE.SphereGeometry(1, 24, 18), hrud: new THREE.IcosahedronGeometry(1, 3),
    }
  }, []), v = useMemo(() => new THREE.Vector3(), []), w = useMemo(() => new THREE.Vector3(), []), upp = useMemo(() => new THREE.Vector3(0, 1, 0), [])
  useFrame(() => { const b = BO.current; e.thekja.color.set('#c98c70').lerp(w1.set('#c8383a'), 0.6 * b); e.le.color.set('#8a4848').lerp(w1.set('#9c2028'), 0.6 * b); e.u.b.value = Math.max(BL.current, 0.7 * HR.current, 0.25 * b) })
  const w1 = useMemo(() => new THREE.Color(), [])
  const h = (q: (typeof BLODRUR)[number]) => mjuk(q.m, q.m + 0.45, BL.current) * q.r * 1.05
  const topp = (x: number, z: number) => { let y = HH + 0.02 * Math.sin(x * 4 + z * 3) + 0.015 * Math.sin(x * 9 - z * 5); if (BL.current > 0.01) for (const q of BLODRUR) { const d = Math.hypot(x - q.x, z - q.z) / q.r; if (d < 1) y += h(q) * Math.sqrt(1 - d * d) } return y }
  const botn = (x: number) => -0.06 + 0.05 * Math.sin(x * 7), l = () => BL.current * 4
  const fram = (i: number, u: number, o: THREE.Object3D) => { const c = SIMAR[i]; c.getPointAt(u, v); o.position.copy(v) }
  return <group position={sima ? [-0.6, 0.72, 0] : [0.1, 0.2, 0]} rotation={[0.14, -0.1, 0]} scale={sima ? 0.55 : 0.98}>
    <group position={[MAENA[0], MAENA[1], 0]}><mesh geometry={G.maena} material={hvitt} raycast={() => null} /><mesh geometry={G.gratt} material={gratt} raycast={() => null} /></group>
    <group position={[HNOD[0], HNOD[1], 0]} rotation={[0, 0, -0.12]}><mesh geometry={G.hnod} material={hnod} raycast={() => null} /></group>
    {G.simar.map((g, i) => <mesh key={i} geometry={g} material={e.simi} raycast={() => null} />)}{G.rot.map((g, i) => <mesh key={i} geometry={g} material={e.simi} raycast={() => null} />)}
    <mesh geometry={G.slidur} material={e.slidur} renderOrder={4} raycast={() => null} /><mesh geometry={G.slidur2} material={e.slidur} renderOrder={4} raycast={() => null} />
    {/* Taugafrumurnar og kjarnarnir þar sem veiran felur sig */}
    <Eintok n={5} geo={G.kula} efni={fruma} f={(i, o, t) => { o.position.set(TF[i][0], TF[i][1], 0.06); o.scale.set(0.23, 0.21, 0.14).multiplyScalar(1 + 0.05 * VA.current * Math.sin(t * 3 + i)) }} />
    <Agnir n={5} litur="#6a3c8a" ljos={0.08} f={(i, _t, o) => { o.position.set(TF[i][0], TF[i][1], 0.17); o.scale.set(0.115, 0.115, 0.05) }}><primitive object={G.kjarni} attach="geometry" /></Agnir>
    <Agnir n={90} litur="#ff8a2a" ljos={0.35} f={(i, t, o) => { const k = i % 5, sefur = i < 15; if (sefur) { if (i >= 5 && i < 10 && i % 2) return false; const b = i * 2.4; o.position.set(TF[k][0] + 0.05 * Math.cos(b), TF[k][1] + 0.05 * Math.sin(b), 0.225); o.scale.setScalar(0.024); return } const m = slembi(i, 5); if (m > VA.current * 1.05) return false; const r = 0.06 + 0.13 * Math.sqrt(slembi(i, 6)), b = i * 2.4 + 0.3 * Math.sin(t + i); o.position.set(TF[k][0] + r * Math.cos(b), TF[k][1] + r * 0.9 * Math.sin(b), 0.2); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.036) }}><primitive object={G.veira} attach="geometry" /></Agnir>
    {/* T-frumur á verði við hnoðið */}
    <Eintok n={14} geo={sj.tfruma_sma} efni={t4} f={(i, o, t) => { const k = mjuk(i / 14 - 0.05, i / 14 + 0.08, VO.current * 0.7); if (k < 0.03) return false; const b = 0.35 + ((i * 5) % 14) * 0.449 + 0.06 * Math.sin(t * 0.5 + i); o.position.set(HNOD[0] + Math.cos(b) * 1.06, HNOD[1] + Math.sin(b) * 0.74, 0.24 + 0.04 * Math.sin(t + i)); o.rotation.set(t * 0.2 + i, i, 0); o.scale.setScalar(0.135 * k) }} />
    {/* Mýlisslíður sem skemmist */}
    <Eintok n={NM * 5} geo={G.myl} efni={myli} f={(i, o) => { const k = i % 5, u = 0.1 + 0.72 * (Math.floor(i / 5) / NM), m = slembi(i, 7), g = SK.current > 0.02 ? 1 - mjuk(m * 0.8, m * 0.8 + 0.2, SK.current * (k < 4 ? 0.95 : 0.5)) : 1; if (g < 0.05) return false; const c = SIMAR[k]; c.getPointAt(u, v); c.getTangentAt(u, w); o.position.copy(v); o.quaternion.setFromUnitVectors(upp, w); o.scale.set(g, 0.7 + 0.3 * g, g) }} />
    {/* Veirur á leið út símana */}
    <Agnir n={70} litur="#ff8a2a" ljos={0.35} f={(i, t, o) => { if (slembi(i, 8) > FE.current) return false; const u = (slembi(i, 9) + t * 0.07) % 1; fram(i % 5, u, o); o.position.z += 0.07; o.rotation.set(t + i, i, 0); o.scale.setScalar(0.05 * Math.min(1, u * 12, (1 - u) * 14)) }}><primitive object={G.veira} attach="geometry" /></Agnir>
    {/* Verkjaboð inn til mænunnar */}
    <Agnir n={30} litur="#ffe45a" ljos={1.1} f={(i, t, o) => { if (i / 30 > VE.current) return false; const k = i % 5, u = (slembi(i, 10) + t * 0.26) % 1; if (u < 0.82) fram(k, 1 - u / 0.82, o); else { ROT[k].getPointAt((u - 0.82) / 0.18, v); o.position.copy(v) } o.position.z += 0.06; o.scale.setScalar(0.052 * Math.min(1, u * 10, (1 - u) * 14)) }}><sphereGeometry args={[1, 14, 10]} /></Agnir>
    {/* Húðin */}
    <Jardlag x0={0.05} x1={4.95} dypt={2} n={150} m={40} topp={(x, z) => Math.min(topp(x, z) - 0.05, HH - 0.12)} botn={() => -2.35} efni={e.le} lykill={l} />
    <Jardlag x0={0.05} x1={4.95} dypt={2} n={190} m={60} topp={topp} botn={botn} efni={e.thekja} lykill={l} />
    <group position={[0, 0, 0.012]}><Bordi n={190} m={3} dypt={0} bunga={0.01} f={(u) => { const x = lerp(0.05, 4.95, u), y = topp(x, 0); return [x, y - 0.055, x, y] }} efni={e.horn} lykill={l} /></group>
    {BLODRUR.slice(0, 4).map((q, i) => <group key={i} position={[0, 0, 0.02]}><Bordi n={26} m={10} dypt={0} bunga={0.05} f={(u) => { const x = q.x + (u * 2 - 1) * q.r * 0.86, k = h(q) / q.r, y = topp(x, 0) - 0.075; return [x, Math.min(y, y - (y - 0.1) * Math.min(1, k * 1.2) * Math.sqrt(Math.max(0, 1 - (u * 2 - 1) ** 2))), x, y] }} efni={e.vokvi} lykill={l} rod={5} /></group>)}
    <Eintok n={13} geo={G.kula} efni={e.vokvi} rod={5} f={(i, o) => { const q = BLODRUR[i + 4], k = h(q); if (k < 0.02) return false; o.position.set(q.x, HH, q.z); o.scale.set(q.r * 0.96, k * 1.12, q.r * 0.96) }} />
    <Agnir n={36} litur="#ff8a2a" ljos={0.3} f={(i, t, o) => { const q = BLODRUR[i % 4], k = h(q) / q.r; if (k < 0.3) return false; const b = slembi(i, 11) * 6.283 + 0.2 * t, r = Math.sqrt(slembi(i, 12)) * 0.6 * q.r; o.position.set(q.x + Math.cos(b) * r, HH - 0.08 + 0.35 * q.r + Math.sin(b) * r * 0.6, 0.08); o.scale.setScalar(0.034 * k) }}><primitive object={G.veira} attach="geometry" /></Agnir>
    <Agnir n={96} litur="#6e3a6c" ljos={0.04} f={(i, _t, o) => { const x = 0.12 + 4.76 * (i / 95), r = i % 2; if (BLODRUR.slice(0, 4).some((q) => Math.abs(q.x - x) < q.r * 0.8 && h(q) > 0.05) && r) return false; o.position.set(x, r ? 0.17 : 0.04 + 0.05 * Math.sin(x * 7), 0.012); o.scale.set(1, 1.2, 0.4) }}><sphereGeometry args={[0.03, 10, 8]} /></Agnir>
    <Eintok n={17 * 4} geo={G.hrud} efni={hrud} f={(i, o) => { const q = BLODRUR[i % 17], k = mjuk(q.m, q.m + 0.4, HR.current); if (k < 0.03) return false; const b = i * 2.4, r = q.r * 0.45 * (i < 17 ? 0 : 1); o.position.set(q.x + Math.cos(b) * r, topp(q.x, q.z) - h(q) + 0.05, q.z + Math.sin(b) * r + (q.z ? 0 : -0.1)); o.rotation.set(0.3 * slembi(i, 13), i, 0.3 * slembi(i, 14)); o.scale.set(q.r * 0.62, 0.075, q.r * 0.55).multiplyScalar(k) }} />
    {/* Líkaminn sýnir hvar húðgeirinn er */}
    {!sima && <group position={[2.62, 1.98, 0.2]} rotation={[0, -0.12, 0]} scale={0.12}><mesh geometry={fo.stor} material={e.madur} raycast={() => null} /></group>}
    <Merki position={[HNOD[0] + 0.1, HNOD[1] + (sima ? 0.98 : 0.5), 0.3]} hlid={sima ? 0 : 92} texti={a.merki} flokkur={`${sima ? '' : 'lina '}${stig || s ? 'fremst' : ''}`} />
    <Merki position={[2.45, -2.75, 0]} texti={a.hud} flokkur={stig || s ? '' : 'daufur'} />
    {!sima && <><Merki position={[-2.05, 1.25, 0.2]} texti="Mæna" flokkur="daufur" /><Merki position={[-1.1, 0.2, 0.3]} hlid={-46} texti="Skyntaug" flokkur="lina daufur" />{a.sk === 1 && <Merki position={[-0.7, -1.25, 0.3]} hlid={-60} texti="Skemmd taug" flokkur="lina" />}</>}
  </group>
}
