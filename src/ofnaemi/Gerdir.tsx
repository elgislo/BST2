import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { useProtein } from '../melting/EnsimSenur'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Aed, gull, L, lerp, Mast, Passa, ror, Thraedir, useNet, useTimi, useVef, type P3 } from './grunnur'
import { Hudsneid, THROTI } from './Leidir'

export type Gerd = 'I' | 'II' | 'III' | 'IV'
const YY = new THREE.Vector3(0, 1, 0)

/* ---------- Gerð I: IgE og mastfruma ---------- */
export function GerdI() {
  const T = useTimi('I'), g = useNet('ofnaemi'), birki = useMemo(() => mergeGeometries([g.birki, g.birki_epi]), [g]), los = () => mjuk(2.6, 7, T.current)
  const mid = (i: number) => { const a = ((i * 3 + 1) / 24) * 6.283 + 0.1; return a }
  return <Passa b={9.4} d={17} y={1.2}><group position={[0.4, 0.75, 0]} scale={0.84}><Thraedir y={[-4, 4]} n={34} /><Mast p={[0, 0, 0]} k={0.92} losun={los} />
    {/* Vakinn sest á tvö IgE í einu */}
    <Agnir n={8} litur={L.vaki} ljos={0.15} f={(i, t, q) => { const a = mid(i) + 0.13, u = mjuk(0.3 + slembi(i, 511) * 1.6, 2 + slembi(i, 511) * 1.6, T.current), r = lerp(6.8, 3.22, u); q.position.set(Math.cos(a) * r, Math.sin(a) * r, 0.1); q.rotation.set(t * 0.3 * (1 - u) + i, i, 0); q.scale.setScalar(0.17) }}><primitive object={birki} attach="geometry" /></Agnir>
    <Agnir n={240} litur={L.his} ljos={0.8} r={0.06} f={(i, t, q) => { if (slembi(i, 512) > los()) return false; const u = (slembi(i, 513) + t * 0.13) % 1, a = slembi(i, 514) * 6.283, r = lerp(2.5, 5.4, u); q.position.set(Math.cos(a) * r, Math.sin(a) * r, 0.2 + 0.6 * (slembi(i, 515) - 0.4)); q.scale.setScalar(Math.min(1, u * 8, (1 - u) * 4)) }} />
    <Merki position={[-1.9, 2.5, 0.3]} hlid={-50} texti="Vakinn tengir tvö IgE" flokkur="lina fremst" /><Merki position={[0.2, -0.3, 0.9]} texti="Mastfruma" /><Merki position={[2.9, -2, 0.4]} hlid={60} texti="Histamín" flokkur="lina" />
  </group></Passa>
}

/* ---------- Gerð II: IgG á frumunni sjálfri ---------- */
/** Lyfið er lítil sameind sem sest á himnu rauða blóðkornsins. */
const lyfform = () => { const a = new THREE.TorusGeometry(0.075, 0.028, 8, 5), b = new THREE.TorusGeometry(0.06, 0.028, 8, 4); b.translate(0.13, 0, 0); return mergeGeometries([a, b, new THREE.SphereGeometry(0.04, 10, 8).translate(0.22, 0.04, 0)]) }
const RKP = gull(30).filter((v) => v.z > -0.6), RKR = 1.75
const utan = (v: THREE.Vector3, o: THREE.Vector3) => o.set(v.x * RKR, v.y * RKR, (v.z > 0 ? 0.46 : -0.46) * (0.55 + 0.45 * Math.hypot(v.x, v.y)) * (Math.hypot(v.x, v.y) > 0.92 ? 0.3 : 1))
export function GerdII() {
  const T = useTimi('II'), bl = useNet('blodfrumur'), v = useNet('vefjakubbar'), sj = useNet('sjuk'), mot = useProtein('motefni'), r = useRef<THREE.Group>(null), st = useRef<THREE.Group>(null), arm = useRef<THREE.Group>(null), lg = useMemo(lyfform, []), a = useMemo(() => new THREE.Vector3(), []), b = useMemo(() => new THREE.Vector3(), [])
  const rk = useVef({ a: '#c8303a', b: '#8a1822', tid: 2, hryf: 0.015, gljai: 0.7 }), sm = useVef({ a: '#7fb8c8', b: '#336878', tid: 1.8, hryf: 0.04 }), kj = useVef({ a: '#4a5aa8', b: '#2a306a', tid: 3, hryf: 0.02 }), LO = 17
  const t = () => T.current % LO
  useFrame(({ clock }) => {
    const e = clock.elapsedTime, x = t(), nr = mjuk(8.6, 12, x), et = mjuk(12, 14.6, x), g = r.current
    if (g) { g.position.set(lerp(-2.4, 1.25, nr) + et * 1.25, lerp(0.5, 0.1, nr) + 0.08 * Math.sin(e), lerp(0.4, 0.6, nr) - et * 0.5); g.rotation.set(-0.45 + 0.1 * Math.sin(e * 0.6), 0.35 + 0.15 * Math.sin(e * 0.5), 0.2 * Math.sin(e * 0.4)); const s = 1 - 0.75 * et; g.scale.setScalar(s * mjuk(0, 0.8, x) * (1 - mjuk(16, 17, x))) }
    if (st.current) { st.current.rotation.z = 0.05 * Math.sin(e * 0.7); st.current.scale.setScalar(1 + 0.02 * Math.sin(e)) }
    if (arm.current) arm.current.scale.set(0.3 + 0.7 * mjuk(9, 12, x) * (1 - 0.7 * et), 1, 1)
  })
  return <Passa b={10.4} d={17} y={1.2}><group position={[-0.1, 0.65, 0]} scale={0.92}><Thraedir y={[-4, 4]} n={24} litur="#6a3a4a" />
    <Agnir n={26} litur="#a8242e" ljos={0.08} f={(i, w, o) => { o.position.set(-6.5 + ((slembi(i, 521) + w * 0.01) % 1) * 13, (slembi(i, 522) - 0.5) * 8, -2.4 - slembi(i, 523) * 2); o.rotation.set(i + w * 0.2, i * 2, 0); o.scale.setScalar(0.55) }}><primitive object={bl.raudkorn_ein} attach="geometry" /></Agnir>
    <group ref={r}><mesh geometry={bl.raudkorn} material={rk} scale={RKR} raycast={() => null} />
      <Agnir n={RKP.length} litur="#f4f0e0" ljos={0.4} f={(i, _w, o) => { const u = mjuk(0.8 + slembi(i, 524) * 1.6, 2.4 + slembi(i, 524) * 1.6, t()); if (u < 0.02) return false; utan(RKP[i], a); o.position.copy(a).multiplyScalar(1 + (1 - u) * 1.2); b.copy(a).normalize(); o.quaternion.setFromUnitVectors(YY, b); o.scale.setScalar(1.2) }}><primitive object={lg} attach="geometry" /></Agnir>
      <Agnir n={RKP.length} litur={L.igg} ljos={0.15} f={(i, w, o) => { const u = mjuk(3.8 + slembi(i, 525) * 2.6, 6 + slembi(i, 525) * 2.6, t()); if (u < 0.02) return false; utan(RKP[i], a); b.copy(a).normalize(); o.position.copy(a).addScaledVector(b, 0.42 + (1 - u) * 2.4); o.quaternion.setFromUnitVectors(YY, b).multiply(QS); o.rotateY(i + (1 - u) * w); o.scale.setScalar(0.125) }}><primitive object={mot} attach="geometry" /></Agnir>
      <Merki position={[-0.6, 2.35, 0.3]} texti="Rautt blóðkorn með lyfi á" flokkur="fremst" /><Merki position={[-0.4, -2.45, 0.3]} texti="IgG á yfirborðinu" /></group>
    <group ref={st} position={[3.2, 0, -0.2]}><mesh geometry={sj.tfruma} material={sm} scale={[1.75, 2.05, 1.5]} raycast={() => null} /><mesh geometry={v.atfruma} material={sm} scale={2.3} position={[0, 0, 0]} raycast={() => null} /><mesh geometry={sj.mast_kjarni} material={kj} scale={0.75} position={[0.5, 0.2, 1.2]} raycast={() => null} />
      <group ref={arm} position={[-1, 0, 0.2]}>{[1, -1].map((s) => <mesh key={s} material={sm} position={[-0.9, s * 1.25, 0]} rotation={[0, 0, Math.PI / 2 - s * 0.35]} raycast={() => null}><capsuleGeometry args={[0.36, 1.7, 14, 26]} /></mesh>)}</group>
      {/* Fc-viðtakar sem grípa í stofn mótefnisins */}
      <Agnir n={16} litur="#e8a35a" ljos={0.25} f={(i, _w, o) => { const q = 2 + (i / 15) * 2.3; o.position.set(Math.cos(q) * 1.85, Math.sin(q) * 2.1, 0.45); o.rotation.z = q - Math.PI / 2 }}><capsuleGeometry args={[0.06, 0.2, 6, 12]} /></Agnir></group>
    <Merki position={[3.3, 2.55, 0.3]} texti="Stóræta í milta" /><Merki position={[1.6, -2.35, 0.5]} hlid={-40} texti="Fc-viðtaki" flokkur="lina daufur" />
  </group></Passa>
}
const QS = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), Math.PI)

/* ---------- Gerð III: mótefnafléttur í æðavegg ---------- */
export function GerdIII() {
  const T = useTimi('III'), bl = useNet('blodfrumur'), sj = useNet('sjuk'), mot = useProtein('motefni'), Y = -0.5, R = 1.85, bo = () => mjuk(7, 12, T.current)
  const N = 42, FL = 14, ve = useMemo(() => Array.from({ length: FL }, (_, i) => ({ x: -4.6 + (i / (FL - 1)) * 9.2 + (slembi(i, 531) - 0.5) * 0.3, a: Math.PI * (0.62 + slembi(i, 532) * 0.8) })), [])
  /** Miðja fléttu nr. k: rekur með blóðinu og sest svo í vegginn. */
  const mid = (k: number, t: number, o: THREE.Vector3) => { const u = mjuk(3 + k * 0.22, 5.6 + k * 0.22, T.current), x = ((slembi(k, 533) + t * 0.03) % 1 - 0.5) * 12, v = ve[k]; o.set(lerp(x, v.x, u), lerp(Y + (slembi(k, 534) - 0.5) * 1.6, Y + Math.sin(v.a) * (R - 0.06), u), lerp(0.2, Math.cos(v.a) * (R - 0.06), u)); return u }
  const c = useMemo(() => new THREE.Vector3(), [])
  return <Passa b={11} d={17} y={1.2}><group position={[0.3, 1.1, 0]} scale={0.92}><Thraedir y={[-4.2, 3.8]} n={30} /><Aed y={Y} r={R} vidd={() => 1 + 0.08 * bo()} bil={() => 0.8 * bo()} korn={70} />
    {/* Flétturnar: þrjú IgG um tvo vaka, svo litlar að átfrumur taka þær illa upp */}
    <Agnir n={N} litur={L.igg} ljos={0.2} f={(i, t, o) => { const k = Math.floor(i / 3) % FL, j = i % 3; mid(k, t, c); const w = j * 2.094 + k; o.position.copy(c); o.position.x += Math.cos(w) * 0.2; o.position.y += Math.sin(w) * 0.2; o.position.z += 0.12; o.rotation.set(0.3, k, w + Math.PI / 2); o.scale.setScalar(0.085 * mjuk(0, 1.4, T.current - k * 0.06)) }}><primitive object={mot} attach="geometry" /></Agnir>
    <Agnir n={FL * 3} litur={L.vaki} ljos={0.3} r={0.1} f={(i, t, o) => { const k = i % FL, j = Math.floor(i / FL); mid(k, t, c); o.position.copy(c); o.position.x += 0.17 * Math.cos(j * 2.1 + 1); o.position.y += 0.17 * Math.sin(j * 2.1 + 1); o.position.z += 0.14 }} />
    {/* Þáttakerfið kallar á daufkyrninga sem losa ensím í vegginn */}
    <Agnir n={70} litur="#ff9ad0" ljos={0.7} r={0.045} f={(i, t, o) => { if (slembi(i, 536) > mjuk(5.6, 8, T.current)) return false; const v = ve[i % FL], u = (slembi(i, 537) + t * 0.2) % 1, r = lerp(R - 0.1, 0.5, u); o.position.set(v.x + (slembi(i, 538) - 0.5) * u * 1.4, Y + Math.sin(v.a) * r, Math.cos(v.a) * r + 0.2); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 6)) }} />
    {['a', 'b'].map((h) => <Agnir key={h} n={14} litur={h === 'a' ? '#e8dcc0' : '#6a4aa8'} ljos={0.1} f={(i, t, o) => { const v = ve[i], u = mjuk(7 + slembi(i, 539) * 3.4, 10 + slembi(i, 539) * 3.4, T.current); if (u < 0.02) return false; const q = lerp(0.3, R - 0.42, mjuk(0.4, 1, u)); o.position.set(lerp(-7, v.x + 0.35, mjuk(0, 0.7, u)) + 0.04 * Math.sin(t + i), Y + Math.sin(v.a) * q, Math.cos(v.a) * q + (h === 'b' ? 0.34 : 0.05)); o.rotation.set(0.2, 0, i + (1 - u) * -8); o.scale.setScalar(h === 'a' ? 0.4 : 0.5) }}><primitive object={h === 'a' ? sj.tfruma_sma : bl.neutrofill} attach="geometry" /></Agnir>)}
    <Agnir n={90} litur="#ff5a4a" ljos={0.8} r={0.04} f={(i, t, o) => { if (slembi(i, 540) > bo()) return false; const v = ve[i % FL], u = (slembi(i, 541) + t * 0.18) % 1, r = lerp(R - 0.4, R + 0.6, u); o.position.set(v.x + (slembi(i, 542) - 0.5) * 0.9, Y + Math.sin(v.a) * r, Math.cos(v.a) * r + 0.3); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 6)) }} />
    <Merki position={[-3.6, Y + 0.1, 1]} hlid={-30} texti="Flétta úr IgG og vaka" flokkur="lina fremst" /><Merki position={[3.4, Y - 2.4, 0.6]} texti="Æðaveggur" flokkur="daufur" /><Merki position={[1.4, Y - 1, 1.3]} hlid={70} texti="Daufkyrningar losa ensím" flokkur="lina" />
  </group></Passa>
}

/* ---------- Gerð IV: T-frumur í húð ---------- */
export function GerdIV() {
  const T = useTimi('IV'), sj = useNet('sjuk'), hu = useNet('hud'), v = useNet('vefjakubbar'), V = () => mjuk(9, 14, T.current), la = useRef<THREE.Group>(null)
  const aed = useMemo(() => ror([[-3.5, -3.1, 0.1], [-1.6, -2.95, 0.16], [0.2, -3.1, 0.16], [1.9, -2.95, 0.16], [3.5, -3.05, 0.1]], 0.24, 80, 20), []), lm = useVef({ a: '#7fc4d8', b: '#336f8c', tid: 2.4, hryf: 0.03 }), sm = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#d8dce4', metalness: 1, roughness: 0.22, envMapIntensity: 1.6 }), [])
  useFrame(({ clock }) => { if (la.current) { la.current.position.set(THROTI[0] - 0.35, -0.42 + 0.5 * V() * 0.6, 0.1); la.current.rotation.z = 0.1 * Math.sin(clock.elapsedTime) } })
  const kom = (i: number, a: number, b: number) => mjuk(a + slembi(i, 551) * b, a + 3 + slembi(i, 551) * b, T.current)
  return <Passa b={7.4} d={16} y={0.6}><group position={[0.4, 2.35, 0]} rotation={[0.24, -0.12, 0]} scale={1.02}><Hudsneid k={() => 0.75 * V()} rodi={() => V()} r={1.7} hattur={0.42} />
    {/* Hringur úr málmblöndu með nikkeli */}
    <mesh material={sm} position={[THROTI[0], 0.42, THROTI[2]]} rotation={[1.42, 0, 0.3]} raycast={() => null}><torusGeometry args={[0.95, 0.13, 26, 90]} /></mesh>
    <Agnir n={60} litur="#a8f0c0" ljos={0.8} r={0.036} f={(i, t, q) => { const u = (slembi(i, 552) + t * 0.12) % 1, a = slembi(i, 553) * 6.283; q.position.set(THROTI[0] + Math.cos(a) * 0.95 * (1 - 0.4 * u), lerp(0.25, -0.75, u) + 0.25 * V(), lerp(THROTI[2] + Math.sin(a) * 0.9, 0.12, mjuk(0, 0.5, u))); q.scale.setScalar(Math.min(1, u * 8, (1 - u) * 7)) }} />
    <group ref={la}><mesh geometry={hu.langerhans} material={lm} scale={0.36} raycast={() => null} /></group>
    <mesh geometry={aed} raycast={() => null}><meshPhysicalMaterial color="#c8303c" roughness={0.35} clearcoat={0.7} /></mesh>
    {/* Minnis-T-frumur koma úr blóðinu, svo stórætur */}
    <Agnir n={13} litur={L.th1} ljos={0.15} f={(i, t, q) => { const u = kom(i, 3, 4); if (u < 0.02) return false; q.position.set(lerp(-3.4 + slembi(i, 554) * 3, THROTI[0] - 1.7 + (i % 7) * 0.55, mjuk(0, 1, u)), lerp(-3, -1.25 - (i % 3) * 0.38 + 0.05 * Math.sin(t + i), u), 0.28); q.rotation.set(t * 0.2, i, 0); q.scale.setScalar(0.19) }}><primitive object={sj.tfruma_sma} attach="geometry" /></Agnir>
    <Agnir n={7} litur="#c8a0d8" ljos={0.1} f={(i, t, q) => { const u = kom(i, 7, 3); if (u < 0.02) return false; q.position.set(lerp(-2 + slembi(i, 555) * 4, THROTI[0] - 1.8 + i * 0.62, u), lerp(-3, -2.25 + (i % 2) * 0.32 + 0.04 * Math.sin(t + i), u), 0.32); q.rotation.set(0, 0, i + 0.2 * Math.sin(t * 0.5 + i)); q.scale.setScalar(0.27) }}><primitive object={v.atfruma} attach="geometry" /></Agnir>
    <Agnir n={110} litur={L.frumubod} ljos={0.8} r={0.034} f={(i, t, q) => { if (slembi(i, 556) > mjuk(6.5, 9.5, T.current)) return false; const u = (slembi(i, 557) + t * 0.16) % 1, x = THROTI[0] - 1.7 + (i % 7) * 0.55; q.position.set(x + (slembi(i, 558) - 0.5) * u * 1.2, lerp(-1.4, i % 2 ? -0.55 : -2.3, u), 0.36); q.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    <Merki position={[THROTI[0] + 0.7, 0.55, THROTI[2]]} hlid={70} texti="Hringur með nikkeli" flokkur="lina" /><Merki position={[THROTI[0] - 0.5, -0.45, 0.2]} hlid={-90} texti="Langerhansfruma sýnir vakann" flokkur="lina" /><Merki position={[THROTI[0] + 1.75, -1.5, 0.4]} hlid={50} texti="Minnis-T-frumur" flokkur="lina fremst" /><Merki position={[-2.6, -3, 0.3]} hlid={-40} texti="Æð" flokkur="lina daufur" />
  </group></Passa>
}
