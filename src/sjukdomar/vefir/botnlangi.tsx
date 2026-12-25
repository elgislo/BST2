import { useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Lag } from './sameiginlegt/pipa'

/** st: stífla. th: þrýstingur. ba: bakteríur. ne: neutrófílar í veggnum. ve: lokaðar bláæðar. dr: drep. ga: rof. li: bólgin lífhimna. fj: botnlanginn fjarlægður. */
const STIG = [
  { st: 0, th: 0, ba: 0.15, ne: 0, ve: 0, dr: 0, ga: 0, li: 0, fj: 0, merki: 'Slímið rennur út', ytra: 'Lífhimna' },
  { st: 1, th: 0.35, ba: 0.25, ne: 0, ve: 0.1, dr: 0, ga: 0, li: 0, fj: 0, merki: 'Opið stíflast', ytra: 'Lífhimna' },
  { st: 1, th: 0.85, ba: 0.55, ne: 0.25, ve: 0.8, dr: 0.15, ga: 0, li: 0.15, fj: 0, merki: 'Þrýstingurinn hækkar', ytra: 'Lífhimna' },
  { st: 1, th: 1, ba: 1, ne: 1, ve: 1, dr: 0.5, ga: 0, li: 0.55, fj: 0, merki: 'Bakteríur fara í vegginn', ytra: 'Lífhimnan ertist' },
  { st: 1, th: 0.55, ba: 1, ne: 1, ve: 1, dr: 1, ga: 1, li: 1, fj: 0, merki: 'Botnlanginn springur', ytra: 'Lífhimnubólga' },
  { st: 0, th: 0, ba: 0, ne: 0, ve: 0, dr: 0, ga: 0, li: 0.1, fj: 1, merki: 'Botnlanginn er farinn', ytra: 'Lífhimna' },
  { st: 1, th: 0.25, ba: 0.06, ne: 0.2, ve: 0.1, dr: 0.05, ga: 0, li: 0.1, fj: 0, merki: 'Bólgan hjaðnar', ytra: 'Lífhimna' },
]
const kr = (p: number[][]) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(q[0], q[1], q[2] ?? 0)))
/** Leiðin liggur niður botnristilinn og út í botnlangann. */
const MID = kr([[-1.15, 3.1], [-1.15, 1.9], [-1.05, 0.8], [-0.6, -0.25], [0.5, -0.85], [1.7, -0.72], [2.8, -0.1], [3.6, 0.85]]), N = 160, MP = MID.getSpacedPoints(N)
const leid = (u: number): [number, number, number, number] => { const k0 = Math.min(0.99999, Math.max(0, u)) * N, i = Math.floor(k0), k = k0 - i, t = (j: number) => { const a = MP[Math.max(0, j - 1)], b = MP[Math.min(N, j + 1)], l = Math.hypot(b.x - a.x, b.y - a.y); return [-(b.y - a.y) / l, (b.x - a.x) / l] }, A = t(i), B = t(i + 1); return [lerp(MP[i].x, MP[i + 1].x, k), lerp(MP[i].y, MP[i + 1].y, k), lerp(A[0], B[0], k), lerp(A[1], B[1], k)] }
const HALS = 0.45, ROF = 0.79
/** Hve vítt opið er í hvíld: vítt í botnristlinum en þröngt í botnlanganum. */
const vidd = (u: number) => lerp(1.12, 0.24, mjuk(0.16, HALS - 0.05, u)) * Math.sqrt(Math.max(0, 1 - mjuk(0.95, 1, u)))
const AEDI = kr([[0.1, -2.35, -0.1], [1.2, -2.15, -0.1], [2.4, -1.65, -0.1], [3.5, -0.75, -0.1], [4.25, 0.25, -0.1]])
export function Botnlanginn({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), bf = useNet('blodfrumur'), ST = useMjukt(a.st, 0.8), TH = useMjukt(a.th, 0.7), BA = useMjukt(a.ba, 0.6), NE = useMjukt(a.ne, 0.6), VE = useMjukt(a.ve, 0.7), DR = useMjukt(a.dr, 0.6), GA = useMjukt(a.ga, 1), LI = useMjukt(a.li, 0.6), FJ = useMjukt(a.fj, 0.8)
  const steinn = useVef({ a: '#7c5a34', b: '#46301a', tid: 5, hryf: 0.05, gljai: 0.35 })
  const e = useMemo(() => {
    /** Bólgan litar aðeins botnlangann, ekki botnristilinn. */
    const f = (c: string, r = 0.4) => { const m = new THREE.MeshPhysicalMaterial({ color: c, roughness: r, clearcoat: 0.5, side: THREE.DoubleSide }), sj = { value: new THREE.Color(c) }; m.userData.sj = sj; m.onBeforeCompile = (h) => { h.uniforms.sj = sj; h.vertexShader = h.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vs;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvs=position;'); h.fragmentShader = h.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vs;uniform vec3 sj;').replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb=mix(diffuseColor.rgb,sj,smoothstep(-.5,.7,vs.x-.6*(vs.y+.4)));') }; return m }
    return { slim: f('#c47468', 0.3), eitil: f('#a888b8'), vodvi: f('#a04c44'), hud: f('#c09a88', 0.25), eitlar: f('#7c60a8'), himna: new THREE.MeshPhysicalMaterial({ color: '#7898a8', transparent: true, opacity: 0.4, roughness: 0.25, clearcoat: 0.8, side: THREE.DoubleSide, depthWrite: false }), blaaed: f('#5468a8'), slagaed: f('#b83c34'), bakt: new THREE.MeshPhysicalMaterial({ color: '#4cb088', emissive: '#135a40', emissiveIntensity: 0.5, roughness: 0.4, clearcoat: 0.6 }), hvit: new THREE.MeshPhysicalMaterial({ color: '#b8a8e0', emissive: '#4a3a88', emissiveIntensity: 0.25, roughness: 0.5, clearcoat: 0.4 }) } }, [])
  const C = useMemo(() => { const c = (x: string) => new THREE.Color(x); return { slim: c('#c47468'), bolga: c('#c8342c'), drep: c('#3c2a30'), eitil: c('#a888b8'), eitilb: c('#b04c5c'), vodvi: c('#a04c44'), hud: c('#c09a88'), blar: c('#7898a8'), raudur: c('#c8402f') } }, [])
  const form = useMemo(() => {
    const st = new THREE.SphereGeometry(1, 48, 34), p = st.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); v.multiplyScalar(1 + 0.1 * Math.sin(v.x * 4 + 1) * Math.sin(v.y * 5) + 0.05 * Math.sin(v.z * 9 + v.x * 6)); p.setXYZ(i, v.x, v.y, v.z) } st.computeVertexNormals()
    const himna = new THREE.PlaneGeometry(7.4, 2.2, 90, 24), h = himna.attributes.position; for (let i = 0; i < h.count; i++) { const x = h.getX(i), z = h.getY(i); h.setXYZ(i, x + 1.1, -2.75 + 0.07 * (x - 0.3) ** 2 * (x > 0.3 ? 1.35 : 0.5) + 0.05 * Math.sin(x * 3 + z * 2), z - 0.4) } himna.computeVertexNormals()
    return { st, himna, kula: new THREE.SphereGeometry(1, 20, 14), stafur: new THREE.CapsuleGeometry(0.032, 0.085, 5, 12), blaaed: new THREE.TubeGeometry(AEDI, 90, 0.085, 14), slagaed: new THREE.TubeGeometry(kr(AEDI.points.map((q) => [q.x + 0.03, q.y - 0.2, q.z])), 90, 0.05, 12), greinar: [0.56, 0.66, 0.76, 0.86, 0.95].map((u) => { const L = leid(u), q = AEDI.getPoint((u - 0.5) * 1.95); return new THREE.TubeGeometry(kr([[q.x, q.y, -0.1], [lerp(q.x, L[0], 0.4) + 0.06, lerp(q.y, L[1], 0.35), -0.14], [L[0] - L[2] * 0.42, L[1] - L[3] * 0.42, -0.2]]), 24, 0.04, 10) }) }
  }, [])
  /** Botnlanginn dregst saman og hverfur þegar hann er tekinn. */
  const til = (u: number) => 1 - mjuk(0, 0.8, FJ.current) * mjuk(HALS - 0.05, HALS + 0.02, u), rof = (u: number, k: number) => GA.current * Math.exp(-(((u - ROF) / 0.035) ** 4)) * mjuk(0.62, 0.82, k)
  const op = (u: number, k = 0.5) => { const b = mjuk(HALS, HALS + 0.1, u), f = 0.03 * Math.sin(u * 95) * (1 - 0.8 * TH.current * b) + 0.02 * Math.sin(k * 22); return Math.max(0, vidd(u) * (1 + 0.95 * TH.current * b) + f * Math.min(1, vidd(u) * 5)) }
  const lag = (u: number) => lerp(1.15, 1, mjuk(0.2, HALS, u)) * (u > 0.96 ? lerp(1, 0.75, (u - 0.96) / 0.04) : 1)
  const r1 = (u: number, k: number) => op(u, k) + 0.1 * lag(u), r2 = (u: number, k: number) => r1(u, k) + (0.11 + 0.05 * NE.current * mjuk(HALS, HALS + 0.1, u)) * lag(u), r3 = (u: number, k: number) => r2(u, k) + 0.11 * lag(u), r4 = (u: number, k: number) => r3(u, k) + 0.035
  /** Rofið étur sig út í gegnum öll lögin. */
  const ro = (f: (u: number, k: number) => number) => (u: number, k: number) => lerp(f(u, k), r4(u, k), rof(u, k)) * til(u), ut = (f: (u: number, k: number) => number) => (u: number, k: number) => f(u, k) * til(u)
  const lykill = () => TH.current * 3 + NE.current * 5.3 + GA.current * 7.1 + FJ.current * 11.7
  useFrame(({ clock }) => { const t = clock.elapsedTime, b = Math.max(NE.current, TH.current * 0.5), d = DR.current; e.slim.userData.sj.value.copy(C.slim).lerp(C.bolga, b * 0.8).lerp(C.drep, d * 0.75); e.eitil.userData.sj.value.copy(C.eitil).lerp(C.eitilb, b).lerp(C.drep, d * 0.45); e.vodvi.userData.sj.value.copy(C.vodvi).lerp(C.bolga, b * 0.5).lerp(C.drep, d * 0.35); e.hud.userData.sj.value.copy(C.hud).lerp(C.bolga, b * 0.7); e.himna.color.copy(C.blar).lerp(C.raudur, LI.current); e.himna.opacity = lerp(0.34, 0.6, LI.current) + 0.05 * LI.current * Math.sin(t * 3) })
  const iOpi = (i: number, u: number, t: number, o: THREE.Vector3) => { const L = leid(u), r = Math.max(0.02, op(u) - 0.08), w = slembi(i, 1) * 7 + 0.3 * Math.sin(t * 0.7 + i), q = r * Math.sqrt(slembi(i, 2)), h = Math.cos(w) * q; o.set(L[0] + L[2] * h, L[1] + L[3] * h, -Math.abs(Math.sin(w)) * q * 0.7 + 0.03) }
  const sjukt = stig > 0 || s > 0
  return <group position={sima ? [-0.55, 0.62, 0] : [0.8, 0.2, 0]} scale={sima ? 0.53 : 0.92} rotation={[0.05, -0.1, 0]}>
    <Lag n={200} leid={leid} inn={ro(op)} ut={ut(r1)} efni={e.slim} lykill={lykill} />
    <Lag n={200} leid={leid} inn={ro(r1)} ut={ut(r2)} efni={e.eitil} lykill={lykill} />
    <Lag n={200} leid={leid} inn={ro(r2)} ut={ut(r3)} efni={e.vodvi} lykill={lykill} />
    <Lag n={200} leid={leid} inn={ro(r3)} ut={ut(r4)} efni={e.hud} lykill={lykill} />
    {/* Stubburinn þegar botnlanginn hefur verið tekinn */}
    <Eintok n={1} geo={form.st} efni={e.hud} f={(_, o) => { if (FJ.current < 0.4) return false; const L = leid(HALS - 0.035); o.position.set(L[0], L[1], 0); o.scale.setScalar(0.4 * FJ.current) }} />
    {/* Eitilvefur í veggnum */}
    <Eintok n={26} geo={form.kula} efni={e.eitlar} f={(i, o) => { const u = lerp(HALS + 0.04, 0.95, (Math.floor(i / 2) + 0.5) / 13), k = i % 2; if (FJ.current > 0.3 || rof(u, k) > 0.3) return false; const L = leid(u), h = ((r1(u, k) + r2(u, k)) / 2) * (k ? -1 : 1); o.position.set(L[0] + L[2] * h, L[1] + L[3] * h, -0.02); o.scale.set(0.075, 0.075, 0.06) }} />
    <Eintok n={1} geo={form.st} efni={steinn} f={(_, o, t) => { if (ST.current < 0.02 || FJ.current > 0.15) return false; const u = lerp(0.2, HALS + 0.045, ST.current), L = leid(u); o.position.set(L[0], L[1], 0.02); o.rotation.set(0.4, 0.3, ST.current * 3 + 0.02 * Math.sin(t)); o.scale.set(0.36, 0.33, 0.33) }} />
    {/* Slímið: rennur út þegar opið er frjálst en safnast annars fyrir */}
    <Agnir n={64} litur="#c8d088" ljos={0.12} r={0.05} f={(i, t, o) => { if (FJ.current > 0.3) return false; const fast = ST.current > 0.6, v = slembi(i, 3), u = fast ? lerp(HALS + 0.1, 0.96, v) : lerp(0.96, 0.24, (v + t * 0.06) % 1); if (fast && slembi(i, 4) > 0.3 + 0.7 * TH.current) return false; iOpi(i, u, t, o.position); o.scale.setScalar(fast ? 1.2 : 1) }} />
    <Eintok n={150} geo={form.stafur} efni={e.bakt} f={(i, o, t) => { if (slembi(i, 5) > BA.current || FJ.current > 0.3) return false; const u = lerp(HALS + 0.1, 0.96, slembi(i, 6)), inni = i % 3 === 0 && NE.current > 0.5; if (inni) { const k = i % 2, L = leid(u), h = lerp(op(u, k), r3(u, k), 0.15 + 0.75 * slembi(i, 7)) * (k ? -1 : 1); if (rof(u, k) > 0.3) return false; o.position.set(L[0] + L[2] * h, L[1] + L[3] * h, 0.03) } else iOpi(i + 300, u, t, o.position); o.rotation.set(0, 0, i + 0.5 * Math.sin(t + i)) }} />
    <Eintok n={54} geo={bf.neutrofill} efni={e.hvit} f={(i, o, t) => { if (slembi(i, 8) > NE.current || FJ.current > 0.3) return false; const u = lerp(HALS + 0.07, 0.95, slembi(i, 9)) + 0.004 * Math.sin(t * 0.6 + i), k = i % 2, L = leid(u); if (rof(u, k) > 0.3) return false; const h = lerp(r1(u, k), r3(u, k), slembi(i, 10)) * (k ? -1 : 1); o.position.set(L[0] + L[2] * h, L[1] + L[3] * h, 0.04); o.rotation.set(t * 0.3 + i, i, 0); o.scale.setScalar(0.095) }} />
    {/* Æðarnar sem næra botnlangann. Bláæðin lokast fyrst. */}
    <group visible={a.fj < 0.5}><mesh geometry={form.blaaed} material={e.blaaed} raycast={() => null} /><mesh geometry={form.slagaed} material={e.slagaed} raycast={() => null} />{form.greinar.map((g, i) => <mesh key={i} geometry={g} material={e.blaaed} raycast={() => null} />)}
      <Agnir n={26} litur="#90a8ff" ljos={0.6} r={0.05} f={(i, t, o) => { if (slembi(i, 11) < VE.current * 0.95) return false; const u = (i / 26 + t * 0.09 * (1 - 0.7 * VE.current)) % 1; AEDI.getPoint(1 - u, o.position); o.position.z += 0.09; o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} /></group>
    <mesh geometry={form.himna} material={e.himna} renderOrder={4} raycast={() => null} />
    {/* Gröftur og bakteríur leka út um rofið */}
    <Agnir n={110} litur="#b8a848" ljos={0.12} r={0.075} f={(i, t, o) => { if (slembi(i, 12) > GA.current * 1.1 - 0.1) return false; const u = (slembi(i, 13) + t * 0.1) % 1, L = leid(ROF + 0.03 * (slembi(i, 14) - 0.5)), h = -lerp(0.1, 0.85, mjuk(0, 0.35, u)), f = mjuk(0.3, 1, u); o.position.set(lerp(L[0] + L[2] * h, L[0] - 0.6 + 3 * (slembi(i, 15) - 0.62), f), lerp(L[1] + L[3] * h, -2.35 + 0.25 * slembi(i, 16), f ** 0.7), 0.15 + 0.6 * f * slembi(i, 17)); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 5) * (0.6 + 0.7 * slembi(i, 18))) }} />
    <Merki position={sima ? (a.fj ? [1.4, -0.6, 0.4] : [2.4, 1.75, 0.4]) : a.fj ? [-0.5, -0.4, 0.4] : a.ga ? [2.6, -0.85, 0.4] : a.st && a.th < 0.5 ? [0, -0.55, 0.4] : [1.7, -0.7, 0.4]} hlid={sima ? 0 : a.ga ? 100 : a.fj ? 100 : a.st && a.th > 0.5 ? -235 : -110} texti={a.merki} flokkur={sima ? (sjukt ? 'fremst' : '') : sjukt ? 'lina fremst' : 'lina'} />
    <Merki position={sima ? [0.2, -2.6, 0.5] : [-1.1, -2.5, 0.5]} hlid={0} texti={a.ytra} flokkur={a.li > 0.4 ? '' : 'daufur'} />
    <Merki position={[-1.15, sima ? 1.5 : 2, 0.4]} hlid={0} texti="Botnristill" flokkur="daufur" />
    {!sima && !a.fj && <><Merki position={[3.4, 0.95, 0.3]} hlid={60} texti="Botnlangi" flokkur="lina daufur" />{!a.ga && <Merki position={[3.6, -0.68, 0]} hlid={60} texti={a.ve > 0.5 ? 'Bláæðin lokast' : 'Æðar'} flokkur="lina daufur" />}</>}
  </group>
}
