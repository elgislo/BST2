import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { type P3, lerp, OpinFruma, Skurdur } from './sameiginlegt/grunnur'
import { HJH, HK, HNU, Hjartahluti } from './sameiginlegt/hjarta'

/* ---------- Hjartavöðvafruman: dælur, skiptir, kalsíumgeymsla og vöðvaþræðir ---------- */
const DX = [-3.5, -2.1, -0.7, 0.7], SX = [2.35, 3.55], HIM = 2.3, SLAG = 1.7
/** Dælur sem lyfið stöðvar. */
const LOKUD = [1, 3], GEY: P3 = [-0.1, 0.55, -0.5], GW = 3.3
/** Samdráttur á bilinu 0 til 1 í hverju slagi. */
const drattur = (t: number) => { const u = (t % SLAG) / SLAG; return mjuk(0.05, 0.22, u) - mjuk(0.38, 0.72, u) }
const RIT = 200
export function Hjartafruma({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-digoxin'), L = useMjukt(lyf ? 1 : 0, 0.5), klukka = useRef(0), saga = useRef(new Float32Array(RIT)), safn = useRef(0)
  const da = useVef({ a: '#f0a0a8', b: '#8a3440', tid: 2.4, hryf: 0.03 }), sk = useVef({ a: '#6fa8dc', b: '#2c4f86', tid: 3, hryf: 0.03, gljai: 0.5 }), gey = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#c79af0', transparent: true, opacity: 0.24, roughness: 0.15, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }), [])
  const poki = useMemo(() => new THREE.CapsuleGeometry(0.62, GW * 2 - 1.2, 16, 40).rotateZ(Math.PI / 2), []), lobi = useMemo(() => new THREE.CapsuleGeometry(0.17, 0.62, 10, 24), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); klukka.current += dt; safn.current += dt
    while (safn.current > 1 / 45) { safn.current -= 1 / 45; const S = saga.current; S.copyWithin(0, 1); S[RIT - 1] = drattur(klukka.current) * lerp(0.42, 0.95, L.current) }
  })
  const kraft = () => drattur(klukka.current) * lerp(0.28, 0.6, L.current)
  return <group position={sima ? [0.1, 1.15, 0] : [0.95, 0.55, 0]} scale={sima ? 0.56 : 0.78}>
    <OpinFruma w={9.4} h={4.9} d={2} a="#8a2f3c" b="#4a1620" himna="#e79aa2" y={-0.1} />
    {/* Natríum-kalíumdælurnar */}
    {DX.map((x, i) => <group key={x} position={[x, HIM + 0.1, 0.15]} scale={0.15}><mesh geometry={g.mark} material={da} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#f4c4c8" /><Agnir n={1} litur="#ff7ad9" ljos={0.35} r={0.85} f={(_i, _t, o) => { const k = LOKUD.includes(i) ? mjuk(0.35, 0.9, L.current) : 0; if (k < 0.02) return false; o.position.set(-0.6, lerp(5, 1.1, k), 0.9); o.scale.setScalar(k) }} /></group>)}
    {/* Skiptirinn sem kemur kalsíum út */}
    {SX.map((x) => <group key={x} position={[x, HIM + 0.1, 0.05]}>{[-0.2, 0.2].map((d) => <mesh key={d} position={[d, 0, 0]} rotation={[0, 0, d * 0.9]} geometry={lobi} material={sk} raycast={() => null} />)}</group>)}
    {/* Kalsíumgeymslan */}
    <mesh geometry={poki} material={gey} position={GEY} raycast={() => null} renderOrder={4} />
    <Agnir n={110} litur="#7fd4ff" ljos={0.55} r={0.075} f={(i, t, o) => {
      if (i > lerp(46, 109, L.current)) return false; const hx = (slembi(i, 540) - 0.5) * 2 * (GW - 0.35), a = slembi(i, 541) * 6.283, r = 0.45 * Math.sqrt(slembi(i, 542)), x = GEY[0] + hx + 0.05 * Math.sin(t + i), y = GEY[1] + Math.cos(a) * r, z = GEY[2] + Math.sin(a) * r
      // Hluti jónanna losnar í hverju slagi og fer niður að vöðvaþráðunum.
      if (i % 5 < 3) { const d = drattur(klukka.current - slembi(i, 543) * 0.08); o.position.set(x + (slembi(i, 544) - 0.5) * 0.7 * d, lerp(y, -1.45 + (slembi(i, 545) - 0.5) * 1.1, d), lerp(z, 0.25, d)); return }
      o.position.set(x, y, z)
    }} />
    {/* Vöðvaþræðir: þunnu þræðirnir dragast inn að miðju */}
    {[-1.95, -1.5, -1.05].map((y, r) => <group key={y} position={[0, y, -0.35 + (r % 2) * 0.12]}>
      {[-2, 2].map((m) => <mesh key={m} position={[m, 0, 0]} rotation={[0, 0, Math.PI / 2]} raycast={() => null}><capsuleGeometry args={[0.075, 1.9, 8, 16]} /><meshPhysicalMaterial color="#e0843c" roughness={0.45} clearcoat={0.4} /></mesh>)}
    </group>)}
    <Agnir n={16} litur="#ffc2ae" ljos={0.12} f={(i, _t, o) => { const b = Math.floor(i / 8), h = Math.floor((i % 8) / 4), y = -2.17 + (i % 4) * 0.45, m = b ? 2 : -2, s = h ? 1 : -1; o.position.set(m + s * (1.35 - kraft() * 0.55), y, -0.33); o.rotation.set(0, 0, Math.PI / 2) }}><capsuleGeometry args={[0.032, 1.15, 6, 10]} /></Agnir>
    <Agnir n={4} litur="#ffe2d6" ljos={0.1} f={(i, _t, o) => { const m = i < 2 ? -2 : 2, s = i % 2 ? 1 : -1; o.position.set(m + s * (1.95 - kraft() * 0.55), -1.5, -0.35) }}><boxGeometry args={[0.07, 1.6, 0.3]} /></Agnir>
    {/* Natríum fer út um dælurnar sem ganga */}
    <Agnir n={48} litur="#ffe27a" ljos={0.6} r={0.075} f={(i, t, o) => { const d = i % 4, u = (slembi(i, 546) + t * 0.16) % 1; if (LOKUD.includes(d) && L.current > 0.35 + 0.4 * slembi(i, 547)) return false; o.position.set(DX[d] + (slembi(i, 548) - 0.5) * 1.1 * Math.abs(1 - 2 * u), lerp(1.45, 3.45, u), 0.62); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 7)) }} />
    {/* Natríum sem safnast fyrir */}
    <Agnir n={64} litur="#ffe27a" ljos={0.6} r={0.075} f={(i, t, o) => { if (i > lerp(14, 63, L.current)) return false; o.position.set((slembi(i, 549) - 0.5) * 8.2 + 0.12 * Math.sin(t * 0.8 + i), 1.2 + slembi(i, 550) * 0.75 + 0.07 * Math.cos(t + i * 2), -0.2 + slembi(i, 551) * 0.7) }} />
    <Agnir n={20} litur="#b98cff" ljos={0.5} r={0.095} f={(i, t, o) => { const d = i % 4, u = (slembi(i, 552) + t * 0.13) % 1; if (LOKUD.includes(d) && L.current > 0.4) return false; o.position.set(DX[d] + 0.3 + (slembi(i, 553) - 0.5) * 1.2 * Math.abs(1 - 2 * u), lerp(3.5, 1.5, u), 0.6); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 7)) }} />
    {/* Kalsíum út um skiptinn */}
    <Agnir n={26} litur="#7fd4ff" ljos={0.6} r={0.075} f={(i, t, o) => { if (slembi(i, 554) < L.current * 0.72) return false; const u = (slembi(i, 555) + t * 0.17) % 1; o.position.set(SX[i % 2] + (slembi(i, 556) - 0.5) * 1.2 * Math.abs(1 - 2 * u), lerp(1.1, 3.6, u), 0.35); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 7)) }} />
    {/* Lyfið kemur utan frá */}
    <Agnir n={12} litur="#ff7ad9" ljos={0.4} r={0.11} f={(i, t, o) => { if (L.current < 0.05) return false; const u = (slembi(i, 557) + t * 0.08) % 1; o.position.set((slembi(i, 558) - 0.5) * 7 + 0.5 * Math.sin(u * 5 + i), 3.75 - 0.5 * slembi(i, 559), 0.3); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6) * Math.min(1, L.current * 2)) }} />
    {/* Krafturinn í hverju slagi */}
    <Agnir n={RIT - 1} litur="#ffd9cf" ljos={0.9} f={(i, _t, o) => { const br = 6.6 / RIT, y0 = saga.current[i], dy = saga.current[i + 1] - y0, k = Math.min(1, i / 70); o.position.set(-3.3 + (i + 0.5) * br, -3.95 + y0 + dy / 2, 0.6); o.rotation.set(0, 0, Math.atan2(dy, br) - Math.PI / 2); o.scale.set(k, Math.hypot(br, dy) + 0.02, k) }}><cylinderGeometry args={[0.026, 0.026, 1, 8]} /></Agnir>
    <Merki position={[DX[lyf ? 1 : 2], HIM + 0.75, 0.6]} hlid={0} texti={lyf ? 'Stífluð dæla' : 'Natríum-kalíumdæla'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    <Merki position={[SX[0] + 0.6, HIM - 0.55, 0.6]} texti={lyf ? 'Minna kalsíum fer út' : 'Kalsíum fer út'} flokkur="" />
    <Merki position={[GEY[0] - 0.4, GEY[1], 0.4]} texti={lyf ? 'Full kalsíumgeymsla' : 'Kalsíumgeymsla'} flokkur={lyf ? 'fremst' : ''} />
    <Merki position={[3.3, -2.05, 0.5]} texti="Vöðvaþræðir" flokkur="daufur" />
    <Merki position={[4.1, -3.65, 0.6]} texti={lyf ? 'Meiri kraftur' : 'Kraftur'} flokkur={lyf ? 'fremst' : 'daufur'} />
  </group>
}

/* ---------- Gáttatif: AV-hnúturinn sem hlið ---------- */
const AV: P3 = [-0.5, 0.42, 1.75], RITN = 260
/** Leiðir boðanna: niður skilin og út í báða slegla. */
const NID: P3[][] = [[AV, [-0.2, -0.1, 2.05], [0.05, -0.7, 2.25], [-0.45, -1.3, 2.1], [-0.95, -0.9, 1.95]], [AV, [-0.2, -0.1, 2.05], [0.25, -0.8, 2.3], [0.85, -1.6, 2.1], [1.45, -1.1, 1.85]]]
/** Staðir á gáttunum þar sem óregluleg boð kvikna. */
const GATT: P3[] = Array.from({ length: 46 }, (_, i) => { const v = i % 5 < 3, a = slembi(i, 560) * 6.283, r = Math.sqrt(slembi(i, 561)); return v ? [-1.45 + Math.cos(a) * r * 0.62, 1.05 + Math.sin(a) * r * 0.85, 1.35] : [1.05 + Math.cos(a) * r * 0.6, 1.3 + Math.sin(a) * r * 0.4, 1.3] })
export function Gattatif({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('hjarta'), L = useMjukt(lyf ? 1 : 0, 0.7), en = useVef({ a: '#8fe0c4', b: '#2f7a64', tid: 3, hryf: 0.02, gljai: 0.5 }), lei = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#d8b04a', roughness: 0.4, clearcoat: 0.5 }), [])
  const s = useRef({ sl: 0, ga: 0 }), sidan = useRef(0), bil = useRef(0.6), nr = useRef(0), t = useRef(0), saga = useRef(new Float32Array(RITN)), safn = useRef(0), hn = useRef<THREE.Mesh>(null), glo = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ffe27a', toneMapped: false }), [])
  const leid = useMemo(() => NID.map((k) => { const c = new THREE.CatmullRomCurve3(k.map((p) => new THREE.Vector3(...p))); return { c, g: new THREE.TubeGeometry(c, 60, 0.045, 12) } }), [])
  const flokku = useMemo(() => { const c = new THREE.CatmullRomCurve3(([[-3.4, 4.4, -0.6], [-2.5, 3.4, 0.7], [-1.5, 2.1, 1.6], [-0.85, 1.15, 1.85], [-0.55, 0.62, 1.9]] as P3[]).map((p) => new THREE.Vector3(...p))); return { c, g: new THREE.TubeGeometry(c, 70, 0.065, 14) } }, [])
  const bol = (x: number, m: number, b: number) => Math.exp(-(((x - m) / b) ** 2))
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); t.current += dt; sidan.current += dt
    if (sidan.current > bil.current) { sidan.current = 0; nr.current++; bil.current = lerp(0.46, 0.82, L.current) + (slembi(nr.current, 562) - 0.5) * lerp(0.26, 0.34, L.current) }
    const q = sidan.current, T = t.current; s.current.sl = 0.085 * (mjuk(0.12, 0.22, q) - mjuk(0.3, 0.44, q)); s.current.ga = 0.012 * Math.sin(T * 41) + 0.01 * Math.sin(T * 57 + 1)
    glo.color.set('#ffe27a').multiplyScalar(0.6 + 2 * bol(q, 0.02, 0.05)); hn.current?.scale.setScalar(1 + 0.45 * bol(q, 0.02, 0.05))
    safn.current += dt; while (safn.current > 1 / 60) { safn.current -= 1 / 60; const S = saga.current; S.copyWithin(0, 1); S[RITN - 1] = 0.035 * Math.sin(T * 38) + 0.03 * Math.sin(T * 53 + 2) - 0.1 * bol(q, 0.1, 0.009) + 0.8 * bol(q, 0.12, 0.011) - 0.2 * bol(q, 0.142, 0.011) + 0.13 * bol(q, 0.31, 0.04) }
  })
  return <group position={sima ? [0.5, 1.35, 0] : [0.8, 0.35, 0]} scale={sima ? 0.62 : 1}>
    <group rotation={[0.05, -0.1, 0]}>
      <group scale={HK}>{Object.keys(HJH).filter((n) => g[n]).map((n) => <Hjartahluti key={n} g={g[n]} n={n} s={s} />)}</group>
      {leid.map((x, i) => <mesh key={i} geometry={x.g} material={lei} raycast={() => null} />)}
      <mesh geometry={flokku.g} material={en} raycast={() => null} />
      <mesh ref={hn} position={AV} material={glo} raycast={() => null}><sphereGeometry args={[0.15, 28, 20]} /></mesh>
      {/* Óregluleg boð í gáttunum */}
      <Agnir n={GATT.length} litur="#ffe27a" ljos={1} r={0.055} f={(i, T, o) => { const p = GATT[i], u = (slembi(i, 563) + T * (0.9 + slembi(i, 564))) % 1, a = slembi(i + Math.floor(slembi(i, 563) + T * (0.9 + slembi(i, 564))) * 7, 565) * 6.283; o.position.set(p[0] + Math.cos(a) * u * 0.4, p[1] + Math.sin(a) * u * 0.4, p[2] + 0.12); o.scale.setScalar(Math.sin(Math.PI * u) * 1.1) }} />
      {/* Boð sem dynja á hnútnum. Fleiri stöðvast þar með lyfinu. */}
      <Agnir n={16} litur="#ffe27a" ljos={1} r={0.06} f={(i, T, o) => { const p = GATT[i * 2], u = (slembi(i, 566) + T * 0.95) % 1; o.position.set(lerp(p[0], AV[0], u), lerp(p[1], AV[1], u) + 0.25 * Math.sin(Math.PI * u), lerp(p[2] + 0.1, AV[2] + 0.1, u)); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 10)) }} />
      {/* Boð sem sleppur í gegn */}
      <Agnir n={14} litur="#fff0b0" ljos={1.2} r={0.085} f={(i, _t, o) => { const u = sidan.current / 0.26 - (i % 7) * 0.05; if (u < 0 || u > 1) return false; leid[i < 7 ? 0 : 1].c.getPoint(u, o.position); o.position.z += 0.06; o.scale.setScalar(1 - (i % 7) * 0.11) }} />
      {/* Asetýlkólín úr flökkutauginni */}
      <Agnir n={44} litur="#7fffd0" ljos={0.6} r={0.05} f={(i, T, o) => { if (i > lerp(7, 43, L.current)) return false; const u = (slembi(i, 567) + T * 0.5) % 1, a = slembi(i, 568) * 6.283; o.position.set(-0.55 + Math.cos(a) * 0.3 * u, lerp(0.66, 0.4, u) + Math.sin(a) * 0.2 * u, 1.98); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
      <Agnir n={10} litur="#d8fff0" ljos={1} r={0.09} f={(i, T, o) => { if (i > lerp(2, 9, L.current)) return false; const u = (i / 10 + T * 0.45) % 1; flokku.c.getPoint(u, o.position); o.position.z += 0.05; o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }} />
      <Merki position={[AV[0] + 0.15, AV[1], AV[2] + 0.1]} hlid={70} texti={lyf ? 'AV-hnúturinn hleypir færri í gegn' : 'AV-hnútur'} flokkur={lyf ? 'lina fremst' : 'lina'} />
      <Merki position={[-2.35, 3.2, 0.9]} hlid={60} texti="Flökkutaug" flokkur="lina daufur" />
      <Merki position={[HNU[0] - 0.45, 0.9, 1.4]} hlid={-90} texti="Gáttin titrar" flokkur="lina" />
    </group>
    <Agnir n={RITN - 1} litur="#ffd9cf" ljos={1.1} f={(i, _t, o) => { const br = 8.2 / RITN, y0 = saga.current[i] * 0.95, dy = saga.current[i + 1] * 0.95 - y0, k = Math.min(1, i / 90); o.position.set(-4.1 + (i + 0.5) * br, -3.1 + y0 + dy / 2, 1.2); o.rotation.set(0, 0, Math.atan2(dy, br) - Math.PI / 2); o.scale.set(k, Math.hypot(br, dy) + 0.02, k) }}><cylinderGeometry args={[0.026, 0.026, 1, 8]} /></Agnir>
    <Merki position={[-2.6, -2.2, 1.2]} texti={lyf ? 'Hægari púls' : 'Hraður og ójafn púls'} flokkur={lyf ? 'fremst' : ''} />
  </group>
}
