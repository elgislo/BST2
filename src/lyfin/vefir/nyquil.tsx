import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../sena'
import { type P3, lerp, Skurdur } from './sameiginlegt/grunnur'

const LYFL = '#5fe08a', kurva = (p: P3[]) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)))

/* ---------- Hóstaviðbragðið: frá berkjum upp í mænukylfu og niður í þind ---------- */
const UPP: P3[] = [[0.02, 4.42, 0.14], [0.16, 4.8, 0.2], [0.24, 5.4, 0.14], [0.2, 6, -0.05], [0.07, 6.36, -0.2]]
const NID: P3[][] = [[[-0.06, 6.2, -0.24], [-0.22, 5.7, -0.28], [-0.42, 5.15, -0.1], [-0.36, 4.2, 0.2], [-0.62, 3.05, 0.15]], [[0.06, 6.2, -0.24], [0.26, 5.7, -0.3], [0.52, 5.1, -0.14], [0.52, 4.2, 0.24], [0.7, 3, 0.15]]]
const LOTA = 2.7, FJ = 6
export function Hosti({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), h = useNet('heili'), l = useNet('loft'), L = useMjukt(lyf ? 1 : 0, 0.8), T = useTimi(lyf), lungu = useRef<THREE.Group>(null), thind = useRef<THREE.Mesh>(null)
  const brjosk = useVef({ a: '#d98f93', b: '#7a3a44', tid: 3, hryf: 0.015, gljai: 0.4 }), stofn = useVef({ a: '#c98a90', b: '#6d3a48', tid: 3, hryf: 0.02, gljai: 0.3 }), vodvi = useVef({ a: '#b04a48', b: '#5a1c22', tid: 2, hryf: 0.02, gljai: 0.35, tvihlida: true })
  const m = useMemo(() => ({ gler: new THREE.MeshPhysicalMaterial({ color: '#d8a0b0', transparent: true, opacity: 0.13, roughness: 0.4, depthWrite: false }), lunga: new THREE.MeshPhysicalMaterial({ color: '#e08a90', transparent: true, opacity: 0.2, roughness: 0.4, depthWrite: false }), mk: new THREE.MeshPhysicalMaterial({ color: '#c07a50', emissive: '#ff9a3a', emissiveIntensity: 0.2, roughness: 0.45, clearcoat: 0.3 }), t1: new THREE.MeshStandardMaterial({ color: '#2f7f98', roughness: 0.6 }), t2: new THREE.MeshStandardMaterial({ color: '#9a6428', roughness: 0.6 }) }), [])
  const f = useMemo(() => { const u = kurva(UPP), n = NID.map(kurva); const s = new THREE.SphereGeometry(1.25, 48, 24, 0, Math.PI * 2, 0, 1.15); s.scale(1, 0.62, 0.72); return { u, n, un: new THREE.TubeGeometry(u, 60, 0.024, 10), nn: n.map((k) => new THREE.TubeGeometry(k, 60, 0.024, 10)), s } }, [])
  // Eitt af hverjum sex boðum stöðvast með lyfinu, um 17%.
  const stada = () => { const t = T.current + 0.2, n = Math.floor(t / LOTA); return { s: t - n * LOTA, stopp: L.current > 0.4 && n % FJ === 1 } }
  useFrame(() => { const { s, stopp } = stada(), b = mjuk(0.95, 1.1, s) * (1 - mjuk(1.2, 1.6, s)), k = stopp ? 0 : mjuk(1.75, 1.9, s) * (1 - mjuk(2, 2.6, s)); m.mk.emissiveIntensity = 0.12 + (stopp ? 0.15 : 1.1) * b; if (lungu.current) lungu.current.scale.set(1 - 0.05 * k, 1 - 0.05 * k, 1 - 0.07 * k); if (thind.current) thind.current.position.y = 2.42 + 0.22 * k })
  const p = useMemo(() => new THREE.Vector3(), [])
  return <group position={sima ? [0, 1.5, 0] : [0.65, 0.5, 0]} scale={sima ? 0.72 : 1.02}><group position={[0, -5.3, 0]}>
    {['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili'].map((k) => h[k] && <mesh key={k} geometry={h[k]} material={m.gler} raycast={() => null} renderOrder={3} />)}
    {['midheili', 'bru', 'stuka'].map((k) => h[k] && <mesh key={k} geometry={h[k]} material={stofn} raycast={() => null} />)}
    {h.maenukylfa && <mesh geometry={h.maenukylfa} material={m.mk} raycast={() => null} />}
    <group position={[0, 4.4, 0]}><group ref={lungu}><group position={[0, -4.4, 0]}>
      {['barki', 'adalberkjaH', 'adalberkjaV', 'bladberkjur', 'geiraberkjur'].map((k) => l[k] && <mesh key={k} geometry={l[k]} material={brjosk} raycast={() => null} />)}
      {l.berklingar && <mesh geometry={l.berklingar} material={m.lunga} raycast={() => null} renderOrder={2} />}
    </group></group></group>
    <mesh ref={thind} geometry={f.s} material={vodvi} position={[0, 2.42, 0.1]} raycast={() => null} />
    <mesh geometry={f.un} material={m.t1} raycast={() => null} />{f.nn.map((g, i) => <mesh key={i} geometry={g} material={m.t2} raycast={() => null} />)}
    {/* Boð upp og niður */}
    <Agnir n={7} litur="#6fe0ff" ljos={1} r={0.05} f={(i, _t, o) => { const u = (stada().s - 0.1) / 0.85 - i * 0.05; if (u < 0 || u > 1) return false; f.u.getPoint(u, o.position); o.scale.setScalar(1.15 - i * 0.12) }} />
    <Agnir n={14} litur="#ffb05a" ljos={1} r={0.05} f={(i, _t, o) => { const { s, stopp } = stada(), u = (s - 1.15) / 0.65 - (i % 7) * 0.05; if (stopp || u < 0 || u > 1) return false; f.n[i < 7 ? 0 : 1].getPoint(u, o.position); o.scale.setScalar(1.15 - (i % 7) * 0.12) }} />
    {/* Slím sem ertir */}
    <Agnir n={16} litur="#c8d86a" ljos={0.15} f={(i, t, o) => { const a = slembi(i, 630) * 6.283; o.position.set(0.02 + Math.cos(a) * 0.2 * slembi(i, 631), 4.3 + slembi(i, 632) * 0.28 + 0.01 * Math.sin(t * 2 + i), 0.16 + 0.06 * Math.sin(a)); o.scale.setScalar(0.6 + 0.7 * slembi(i, 633)) }}><sphereGeometry args={[0.05, 18, 14]} /></Agnir>
    {/* Loftið þeytist út */}
    <Agnir n={70} litur="#bfe6ff" ljos={0.35} f={(i, _t, o) => { const { s, stopp } = stada(), u = (s - 1.82 - slembi(i, 634) * 0.3) / 0.6; if (stopp || u < 0 || u > 1) return false; if (u < 0.5) { const k = u * 2; o.position.set((slembi(i, 635) - 0.5) * 0.12, lerp(4.5, 6.05, k), 0.05 + 0.25 * k) } else { const k = (u - 0.5) * 2; p.set((slembi(i, 635) - 0.5) * (0.12 + 0.9 * k), 6.05 + 0.3 * k + (slembi(i, 636) - 0.5) * 0.9 * k, 0.3 + 1.9 * k); o.position.copy(p) } o.scale.setScalar(Math.min(1, (1 - u) * 3)) }}><sphereGeometry args={[0.032, 12, 10]} /></Agnir>
    {lyf && <Agnir n={22} litur={LYFL} ljos={0.5} f={(i, t, o) => { const a = slembi(i, 637) * 6.283 + t * 0.25, y = 6.16 + slembi(i, 638) * 0.38, r = lerp(1.1, 0.17 + 0.06 * slembi(i, 639), L.current); o.position.set(Math.cos(a) * r, y, -0.2 + Math.sin(a) * r); o.rotation.set(t + i, i, 0); o.scale.setScalar(L.current) }}><octahedronGeometry args={[0.045, 0]} /></Agnir>}
    <Merki position={[0.12, 6.3, -0.15]} hlid={75} texti={lyf ? 'Mænukylfan er dempuð' : 'Hóstastöð í mænukylfu'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    <Merki position={[0.12, 4.4, 0.2]} hlid={95} texti="Slím ertir berkjurnar" flokkur="lina" />
    <Merki position={[0.9, 2.75, 0.3]} hlid={50} texti="Þind" flokkur="lina daufur" />
  </group></group>
}

/* ---------- Taugamót með histamíni í heilaberki ---------- */
const NV = 9, VX = (i: number) => -1.75 + i * 0.44, VY = -0.02
export function Vakan({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.55)
  const fr = useVef({ a: '#8a6fc0', b: '#3f2a72', tid: 2, hryf: 0.025, gljai: 0.4 }), gr = useVef({ a: '#4f7f9c', b: '#203a52', tid: 2, hryf: 0.025, gljai: 0.4 }), aed = useVef({ a: '#9a3a44', b: '#4e141e', tid: 2, hryf: 0.03, gljai: 0.4, tvihlida: true }), vt = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#8a5cc0', roughness: 0.4, clearcoat: 0.5 }), [])
  const g = useMemo(() => {
    const n = 60, p: THREE.Vector2[] = [new THREE.Vector2(0, 0)]; for (let i = 1; i <= n; i++) { const u = i / n; p.push(new THREE.Vector2(u < 0.45 ? 2.1 * Math.sin((u / 0.45) * Math.PI / 2) : lerp(2.1, 0.42, mjuk(0.45, 0.85, u)), u < 0.45 ? 0.5 * (1 - Math.cos((u / 0.45) * Math.PI / 2)) : 0.5 + (u - 0.45) * 5.6)) }
    const s = new THREE.LatheGeometry(p, 72); s.scale(1, 1, 0.6)
    return { s, d: new THREE.TubeGeometry(kurva([[-7, -1.35, -0.4], [-3.4, -1.05, -0.1], [0, -0.85, 0], [3.4, -1.05, -0.1], [7, -1.4, -0.4]]), 120, 0.72, 40) }
  }, [])
  return <group position={sima ? [0.1, 1.3, 0] : [0.9, 0.25, 0]} scale={sima ? 0.55 : 0.88}>
    <mesh geometry={g.s} material={fr} position={[0, 0.75, -0.1]} raycast={() => null} /><mesh geometry={g.d} material={gr} raycast={() => null} />
    {/* Histamínviðtakar */}
    {Array.from({ length: NV }, (_, i) => <group key={i} position={[VX(i), VY - 0.18 - 0.012 * (i - 4) ** 2, 0.25]}>{[-0.085, 0.085].map((x) => <mesh key={x} position={[x, 0, 0]} rotation={[0, 0, x * 2.4]} material={vt} raycast={() => null}><capsuleGeometry args={[0.07, 0.26, 10, 18]} /></mesh>)}</group>)}
    {/* Blöðrur með histamíni í taugaendanum */}
    <Agnir n={16} litur="#d8c0ff" ljos={0.15} f={(i, t, o) => { o.position.set((slembi(i, 640) - 0.5) * 2.7, 1.12 + slembi(i, 641) * 0.3 + 0.03 * Math.sin(t * 1.5 + i), -0.12 + 1.27 * Math.sqrt(1 - (((slembi(i, 640) - 0.5) * 2.7) / 2.1) ** 2)); o.scale.setScalar(1) }}><sphereGeometry args={[0.13, 24, 16]} /></Agnir>
    {/* Histamín fer yfir bilið. Þar sem lyfið situr hrekkur það frá. */}
    <Agnir n={54} litur="#ffe06a" ljos={0.6} r={0.06} f={(i, t, o) => { const j = i % NV, u = (slembi(i, 643) + t * 0.3) % 1, bl = L.current > (j + 0.5) / NV * 0.9, x0 = VX(j) + (slembi(i, 644) - 0.5) * 0.5; if (!bl) { const k = mjuk(0, 0.45, u); o.position.set(lerp(x0, VX(j), k), lerp(0.72, VY + 0.02 - 0.012 * (j - 4) ** 2, k), 0.3) } else { const k = Math.min(1, u * 2), w = mjuk(0.5, 1, u); o.position.set(x0 + w * (slembi(i, 645) - 0.5) * 2, u < 0.5 ? lerp(0.72, 0.34, k) : lerp(0.34, 0.6, w), 0.3 + 0.5 * w) } o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
    {/* Boð í næstu frumu */}
    <Agnir n={40} litur="#9fe6ff" ljos={1} r={0.05} f={(i, t, o) => { const b = Math.floor(i / 10), u = (b / 4 + t * 0.22) % 1; if (slembi(b, 646) < L.current * 1.05 - 0.12) return false; const a = ((i % 10) / 10) * 6.283, s = b % 2 ? 1 : -1, x = s * lerp(0.4, 6.6, u); o.position.set(x, -0.85 - 0.0125 * x * x + 0.76 * Math.cos(a), -0.008 * x * x + 0.76 * Math.sin(a)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    {/* Doxýlamín úr háræð upp að viðtökum */}
    <group position={[0, -3.05, -0.3]}><mesh rotation={[0, 0, Math.PI / 2]} material={aed} raycast={() => null}><cylinderGeometry args={[0.62, 0.62, 14, 48, 1, true, Math.PI / 2, Math.PI]} /></mesh><Agnir n={18} litur="#c8262c" ljos={0.12} f={(i, t, o) => { const u = (slembi(i, 647) + t * 0.05) % 1; o.position.set(lerp(-6.6, 6.6, u), (slembi(i, 648) - 0.5) * 0.7, 0.05); o.rotation.set(t * 0.4 + i, i, 0); o.scale.setScalar(Math.min(1, u * 12, (1 - u) * 12)) }}><torusGeometry args={[0.13, 0.08, 12, 24]} /></Agnir></group>
    {lyf && <Agnir n={NV + 26} litur={LYFL} ljos={0.5} f={(i, t, o) => { if (i < NV) { const k = mjuk(0, 1, (L.current - i * 0.06) / 0.45); o.position.set(lerp(VX(i) * 1.8, VX(i), k), lerp(-3, VY + 0.04 - 0.012 * (i - 4) ** 2, k), lerp(1.4, 0.27, k)); o.rotation.set(0, i, 0.4); o.scale.setScalar(1.35 * mjuk(0, 0.2, k)); return } const u = (slembi(i, 649) + t * 0.1) % 1, x = (slembi(i, 650) - 0.5) * 9; o.position.set(x, u < 0.4 ? -3.05 + (slembi(i, 651) - 0.5) * 0.6 : lerp(-3, -1.2, mjuk(0.4, 1, u)), u < 0.4 ? 0.1 : lerp(0.2, 1.1, mjuk(0.4, 0.8, u))); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5) * L.current) }}><octahedronGeometry args={[0.1, 0]} /></Agnir>}
    <Merki position={[1.5, 2.6, 0.2]} texti="Taugafruma úr undirstúku" flokkur="daufur" />
    <Merki position={[2.65, 0.25, 0.4]} texti={lyf ? 'Doxýlamín í sætunum' : 'H1-viðtakar'} flokkur={lyf ? 'fremst' : ''} />
    <Merki position={[3.6, -1.95, 0.5]} texti={lyf ? 'Fá boð: syfja' : 'Mörg boð: vakandi'} flokkur={lyf ? 'fremst' : ''} />
    <Merki position={[-2.2, -3.85, 0.2]} texti="Háræð í heilanum" flokkur="daufur" />
  </group>
}

/* ---------- CYP2D6 breytir dextrómetorfani ---------- */
const HV: P3 = [0, 0.224, 0.609]
export function Nidurbrot({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-cyp2d6'), L = useMjukt(lyf ? 1 : 0, 0.7), e = useVef({ a: '#b98a5a', b: '#5d3c22', tid: 2.2, hryf: 0.03 }), z = HV[2] + 0.22
  const heme = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#e2483a', roughness: 0.35, clearcoat: 0.6, emissive: '#e2483a', emissiveIntensity: 0.25 }), [])
  useFrame(() => { heme.emissiveIntensity = lerp(0.3, 0, L.current); heme.color.set('#e2483a').lerp(GRAR, 0.75 * L.current) })
  return <group position={sima ? [0.4, 1, 0] : [0.9, 0.05, 0]} scale={sima ? 0.6 : 0.95}>
    <mesh geometry={g.mark} material={e} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#f0dcc2" /><mesh geometry={g.heme} material={heme} raycast={() => null} />
    {[0, 1].map((ut) => <Agnir key={ut} n={46} litur={ut ? '#8a94a8' : LYFL} ljos={ut ? 0.1 : 0.35} f={(i, t, o) => {
      const u = (slembi(i, 652) + t * 0.09) % 1, bid = slembi(i, 653) < 0.98 * L.current, a = slembi(i, 654) * 6.283, r = 0.3 + 1.2 * Math.sqrt(slembi(i, 655))
      if (ut ? bid || u < 0.5 : !bid && u >= 0.5) return false
      if (bid) { o.position.set(-2.9 + r * Math.cos(a) + 0.12 * Math.sin(t + i), 0.35 + r * 1.35 * Math.sin(a) + 0.12 * Math.cos(t * 0.9 + i), z + 0.6 * (slembi(i, 656) - 0.5)); o.scale.setScalar(1) }
      else if (!ut) { const k = mjuk(0, 0.46, u); o.position.set(lerp(-4.2, HV[0], k), lerp(0.4 + 2.2 * (slembi(i, 657) - 0.5), HV[1], k), lerp(z + 0.3, z, k)); o.scale.setScalar(Math.min(1, u * 10)) }
      else { const w = mjuk(0.52, 1, u); o.position.set(lerp(HV[0], 3.6, w), lerp(HV[1], -0.6 + 2 * (slembi(i, 658) - 0.5), w), z + 0.3 * w); o.scale.setScalar(Math.min(1, (1 - u) * 9)) }
      o.rotation.set(t * 0.4 + i, i, 0)
    }}>{ut ? <octahedronGeometry args={[0.12, 0]} /> : <capsuleGeometry args={[0.085, 0.16, 8, 14]} />}</Agnir>)}
    <Merki position={[1, 0.75, 0.9]} hlid={70} texti={lyf ? 'CYP2D6 virkar ekki' : 'CYP2D6'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    {lyf ? <Merki position={[-2.9, -1.75, z]} texti="Lyfið safnast upp" flokkur="fremst" /> : <Merki position={[2.7, -1.35, z]} texti="Dextrorfan" flokkur="daufur" />}
  </group>
}
const GRAR = new THREE.Color('#5a5450')

/** Hlutfall lyfs sem er eftir í blóði, reiknað út frá helmingunartíma. */
export function Genaferill() {
  const X = (h: number) => 14 + (h / 24) * 312, Y = (v: number) => 98 - v * 82, d = (th: number) => Array.from({ length: 49 }, (_, i) => `${i ? 'L' : 'M'}${X(i / 2).toFixed(1)} ${Y(0.5 ** (i / 2 / th)).toFixed(1)}`).join('')
  return <svg viewBox="0 0 340 122" className="ferilgraf" role="img" aria-label="Eftir sólarhring er lyfið nær horfið hjá þeim sem hafa virkt ensím en um tveir fimmtu eftir hjá þeim sem hafa óvirkt ensím">
    <path className="as" d="M14 10V98H328" /><path d={d(2.4)} fill="none" stroke="#5fe08a" strokeWidth="3" /><path d={d(19.1)} fill="none" stroke="#ffb05a" strokeWidth="3" />
    <text x={X(5)} y={Y(0.29)} style={{ fill: '#5fe08a' }}>Virkt ensím</text><text x={X(11)} y={Y(0.78)} style={{ fill: '#ffb05a' }}>Óvirkt ensím</text>
    {[0, 6, 12, 18, 24].map((k) => <text key={k} x={X(k)} y={116} textAnchor={k === 0 ? 'start' : k === 24 ? 'end' : 'middle'}>{k} klst.</text>)}
  </svg>
}
