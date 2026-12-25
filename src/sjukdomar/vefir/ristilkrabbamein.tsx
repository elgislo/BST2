import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { BOGI, iPipu, Lag } from './sameiginlegt/pipa'

/** se: stærð sepans. il: hve langt illkynja frumur eru komnar niður vegginn. hr: hringurinn um ristilinn. bl: blóð. me: frumur í æðinni. */
const STIG = [
  { se: 0, il: 0, hr: 0, bl: 0, me: 0, merki: 'Slétt slímhúð' },
  { se: 0.22, il: 0, hr: 0, bl: 0, me: 0, merki: 'Fyrsta stökkbreytingin' },
  { se: 0.42, il: 0, hr: 0, bl: 0, me: 0, merki: 'Lítill sepi' },
  { se: 1, il: 0.08, hr: 0, bl: 0.3, me: 0, merki: 'Stór sepi' },
  { se: 1, il: 1, hr: 1, bl: 1, me: 1, merki: 'Krabbamein' },
  { se: 0, il: 0, hr: 0, bl: 0, me: 0, merki: 'Sepinn er farinn' },
]
const CX = 0.7, RR = 1.72, L1 = 0.17, L2 = 0.2, L3 = 0.26, UTI = RR + L1 + L2 + L3, AED = -UTI - 0.62, X = (u: number) => lerp(-5.8, 5.8, u)
/** Pokar ristilsins: rif skipta honum í hólf. */
const R = (x: number) => RR + 0.13 * Math.cos(x * 1.9 + 0.4) - 0.1 * Math.max(0, Math.sin(x * 1.9 - 1.17)) ** 6
type Kr = { p: P3; d: number; h: number }
const FRUMUR: Kr[] = [], bui = (p: P3, d: number, h: number, m: number) => { if (FRUMUR.every((q) => Math.hypot(q.p[0] - p[0], q.p[1] - p[1], q.p[2] - p[2]) > m)) FRUMUR.push({ p, d, h }) }
/* Fyrst niður um vegginn og svo hringinn í kring */
for (let i = 0; i < 2600; i++) { const v = slembi(i, 1), b = lerp(1.35, 0.55, v), x = (slembi(i, 2) - 0.5) * 2 * b, y = -RR + 0.32 - v * (UTI - RR + 0.62); bui([CX + x, y, 0.12 - 0.5 * slembi(i, 3)], v + Math.abs(x) * 0.12, 0, 0.25) }
for (let i = 0; i < 2600; i++) { const k = slembi(i, 4), x = (slembi(i, 5) - 0.5) * 1.7 * (1 + 0.25 * Math.sin(k * 11)), r = R(CX + x) - 0.32 * slembi(i, 6) * (1 - (x / 1.1) ** 2) + 0.05, w = BOGI(k); bui(iPipu(CX + x, w, r), 1 - k, 1, 0.27) }
const NF = FRUMUR.length, LITIR = ['#9a4a9a', '#7a3486', '#b25a86', '#6a2f70'].map((c) => new THREE.Color(c))
/** Ristill skorinn eftir endilöngu. Sepi vex úr slímhúðinni, breytist og fer í gegnum vegginn. */
export function Separ({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 4 : stig], sima = useThree((q) => q.size.width < q.size.height), g = useNet('sjuk'), bf = useNet('blodfrumur'), S = useMjukt(a.se, 0.6), I = useMjukt(a.il, 0.4), H = useMjukt(a.hr, 0.35), B = useMjukt(a.bl, 0.7), ME = useMjukt(a.me, 0.5), haus = useRef<THREE.Group>(null), still = useRef<THREE.Mesh>(null)
  const slim = useVef({ a: '#eaa296', b: '#b65e58', tid: 5, hryf: 0.05, blodrur: 0.7, btid: 6, gljai: 0.85, tvihlida: true }), undir = useVef({ a: '#f0c8b0', b: '#c08a78', tid: 5, hryf: 0.03, gljai: 0.4, tvihlida: true }), vodvi = useVef({ a: '#b04c46', b: '#6e2628', tid: 3, hryf: 0.03, gljai: 0.3, tvihlida: true }), hala = useVef({ a: '#e8c8a8', b: '#b88c70', tid: 3, hryf: 0.01, gljai: 0.5, tvihlida: true }), sepi = useVef({ a: '#c8506a', b: '#7e2444', tid: 4, hryf: 0.09, blodrur: 1, btid: 5, gljai: 0.9 }), illt = useVef({ a: '#ffffff', b: '#b088a8', tid: 3, hryf: 0.05, gljai: 0.6 })
  const stilkur = useVef({ a: '#d8706e', b: '#94383e', tid: 5, hryf: 0.06, gljai: 0.8 })
  const M = useMemo(() => {
    const k = new THREE.IcosahedronGeometry(1, 22), p = k.attributes.position, v = new THREE.Vector3()
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const f = 1 + 0.1 * Math.sin(v.x * 7 + v.y * 3) * Math.sin(v.y * 6 + v.z * 4) + 0.07 * Math.sin(v.z * 11 + v.x * 9) * Math.sin(v.y * 10); p.setXYZ(i, v.x * f, v.y * f * 0.86, v.z * f) }
    k.computeVertexNormals()
    return { haus: k, still: new THREE.CylinderGeometry(0.62, 1, 1, 32, 8), aed: new THREE.MeshPhysicalMaterial({ color: '#d8504a', transparent: true, opacity: 0.32, roughness: 0.3, clearcoat: 0.6, depthWrite: false }), raud: new THREE.MeshPhysicalMaterial({ color: '#d0282e', roughness: 0.4, clearcoat: 0.4 }) }
  }, [])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime, q = S.current, r = 0.78 * mjuk(0, 1.05, q) + 0.04 * q, st = 0.62 * mjuk(0.15, 0.9, q) * (1 - 0.6 * H.current), y0 = -R(CX) + 0.02
    if (haus.current) { haus.current.visible = q > 0.015; haus.current.position.set(CX + 0.05 * q * Math.sin(t * 0.9), y0 + st + r * 0.62, -0.32); haus.current.scale.setScalar(Math.max(0.001, r)); haus.current.rotation.z = 0.05 * Math.sin(t * 0.9) * q }
    if (still.current) { still.current.visible = q > 0.12; still.current.position.set(CX, y0 + st / 2, -0.32); still.current.scale.set(0.34 * r + 0.05, st + 0.1, 0.34 * r + 0.05) }
  })
  const l = () => 1, til = (i: number) => { const c = FRUMUR[i]; return c.h ? mjuk(c.d - 0.02, c.d + 0.06, H.current * 1.1 - 0.06) : mjuk(c.d - 0.02, c.d + 0.07, I.current * 1.25 - 0.06) }
  return <group position={sima ? [0, 1.1, 0] : [0.7, 0.45, 0]} rotation={[0.08, 0, 0]} scale={sima ? 0.5 : 0.92}>
    <Lag x0={-5.8} x1={5.8} n={150} m={60} inn={(u) => R(X(u))} ut={(u) => R(X(u)) + L1} efni={slim} lykill={l} /><Lag x0={-5.8} x1={5.8} n={110} inn={(u) => R(X(u)) + L1} ut={(u) => R(X(u)) + L1 + L2} efni={undir} lykill={l} />
    <Lag x0={-5.8} x1={5.8} n={110} inn={(u) => R(X(u)) + L1 + L2} ut={(u) => R(X(u)) + L1 + L2 + L3} efni={vodvi} lykill={l} /><Lag x0={-5.8} x1={5.8} n={110} inn={(u) => R(X(u)) + L1 + L2 + L3} ut={(u) => R(X(u)) + L1 + L2 + L3 + 0.05} efni={hala} lykill={l} />
    <group ref={haus}><mesh geometry={M.haus} material={sepi} raycast={() => null} /></group><mesh ref={still} geometry={M.still} material={stilkur} raycast={() => null} />
    {/* Illkynja frumur í veggnum og hringinn í kring */}
    {[0, 1, 2].map((h) => <Eintok key={h} n={Math.ceil(NF / 3)} geo={g[`krabbi${h}`]} efni={illt} lita={(i, c) => { c.copy(LITIR[(i * 3 + h) % LITIR.length]) }} f={(i, o, t) => { const j = i * 3 + h; if (j >= NF) return false; const k = til(j); if (k < 0.02) return false; const p = FRUMUR[j].p; o.position.set(p[0], p[1] + 0.012 * Math.sin(t * 1.3 + j), p[2]); o.rotation.set(j, j * 2 + t * 0.04, 0); o.scale.setScalar((0.18 + 0.05 * slembi(j, 7)) * k) }} />)}
    {/* Blóð sem lekur og berst með innihaldinu */}
    <Agnir n={46} litur="#d02a32" ljos={0.2} f={(i, t, o) => { if (slembi(i, 8) > B.current) return false; const u = (slembi(i, 9) + t * 0.09) % 1, x = CX + (slembi(i, 10) - 0.5) * 1.2 + u * 4; o.position.set(x, lerp(-RR + 0.9 + 0.5 * slembi(i, 11), -R(x) + 0.12, Math.min(1, u * 2.4)), 0.05 - 0.6 * slembi(i, 12)); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.12 * Math.min(1, u * 9, (1 - u) * 5)) }}><primitive object={bf.raudkorn_ein} attach="geometry" /></Agnir>
    {/* Æð utan við vegginn, á leið til lifrar */}
    <mesh position={[0, AED, 0]} rotation={[0, 0, Math.PI / 2]} material={M.aed} renderOrder={5} raycast={() => null}><cylinderGeometry args={[0.3, 0.3, 11.6, 30]} /></mesh>
    <Eintok n={50} geo={bf.raudkorn_ein} efni={M.raud} f={(i, o, t) => { const u = (slembi(i, 13) + t * 0.05) % 1; o.position.set(lerp(-5.7, 5.7, u), AED + (slembi(i, 14) - 0.5) * 0.36, 0.05); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.11) }} />
    <Agnir n={14} litur="#a04aa8" ljos={0.35} f={(i, t, o) => { if (slembi(i, 15) > ME.current) return false; const u = (i / 14 + t * 0.045) % 1; o.position.set(u < 0.2 ? CX + 0.3 * Math.sin(i) : lerp(CX + 0.3 * Math.sin(i), 5.6, (u - 0.2) / 0.8), u < 0.2 ? lerp(-UTI, AED, u * 5) : AED + 0.1 * Math.sin(i * 3), 0.28); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.17 * Math.min(1, u * 14, (1 - u) * 12)) }}><primitive object={g.krabbi0} attach="geometry" /></Agnir>
    <Merki position={a.hr ? [CX, 0.35, 0.3] : [CX, a.se > 0.6 ? 0.55 : a.se > 0.2 ? -0.6 : -1.2, 0.3]} hlid={0} texti={a.merki} flokkur={stig || s ? 'fremst' : ''} />
    {!sima && <><Merki position={[4.3, -R(4.3) - 0.08, 0.4]} hlid={0} texti="Slímhúð" flokkur="daufur" /><Merki position={[2.9, -R(2.9) - L1 - L2 - 0.12, 0.4]} hlid={0} texti="Vöðvalag" flokkur="daufur" /></>}
    {a.il > 0.5 && <Merki position={[CX - 0.1, -UTI + 0.12, 0.6]} hlid={sima ? 0 : -110} texti="Í gegnum vegginn" flokkur={sima ? 'fremst' : 'lina fremst'} />}<Merki position={[a.me ? 3.8 : -2.5, AED - 0.05, 0.5]} texti={a.me ? 'Á leið til lifrar' : 'Æð'} flokkur={a.me ? 'fremst' : 'daufur'} />
  </group>
}
