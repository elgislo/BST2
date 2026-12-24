import { useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Aedabutur } from '../../hormon/Ahrif'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../sena'
import { Blodrur, type P3, Kjarni, lerp } from './sameiginlegt/grunnur'
import { FYRRI, SEINNI, Skel } from './sameiginlegt/taugaendi'

const DOP = '#ff9ad0', LDO = '#ffc24a', kurva = (p: P3[]) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)))

/* ---------- Dópamíntaugaendi sem fyllir á blöðrurnar ---------- */
const HR = 0.22, NB = 30, ENS: P3[] = [[1.35, 1.35, -0.25], [-1.35, 1.5, -0.3]], VIDT = [-1.4, -0.7, 0, 0.7, 1.4]
export function Dopaminendi({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.55), g = useNet('mark-levodopa'), en = useVef({ a: '#6fa0d8', b: '#2c4672', tid: 2.4, hryf: 0.03 }), eb = useVef({ a: '#e07ab4', b: '#8a3468', tid: 3, hryf: 0.02, gljai: 0.5 }), ev = useVef({ a: '#4fb58a', b: '#1f5e4c', tid: 3, hryf: 0.02 })
  const w = (t: number) => (t * HR) % 1, til = (i: number) => mjuk(0, 1, (L.current * 1.25 - 0.2 - slembi(i, 770) * 0.6) / 0.35), full = (i: number) => i % 6 === 0 ? 1 : til(i), losar = (i: number) => i < 12
  const heim = (i: number): P3 => { if (i < 12) return [-1.3 + (i % 6) * 0.52, 0.8 + Math.floor(i / 6) * 0.38, -0.35 + 0.35 * slembi(i, 771)]; const a = slembi(i, 772) * 6.283, d = Math.sqrt(slembi(i, 773)); return [Math.cos(a) * d * 0.95, 1.85 + Math.sin(a) * d * 0.45, -0.55 + 0.4 * slembi(i, 774)] }
  return <group position={sima ? [-0.15, 1.35, 0] : [0.55, 0.15, 0]} scale={sima ? 0.52 : 0.9}>
    <Skel pk={FYRRI} a="#b07aa8" b="#5e3468" /><Skel pk={SEINNI} a="#6f86c0" b="#33426f" /><Kjarni p={[-0.5, -2.05, -0.8]} r={0.62} />
    {ENS.map((p, i) => <mesh key={i} geometry={g.mark} material={en} position={p} rotation={[0, 0, i * 1.2]} scale={0.17} raycast={() => null} />)}
    {VIDT.map((x) => <mesh key={x} position={[x, -0.6 - 0.05 * Math.abs(x), 0.15]} material={ev} raycast={() => null}><capsuleGeometry args={[0.12, 0.24, 12, 20]} /></mesh>)}
    {/* Boð niður taugina */}
    <Agnir n={36} litur="#fff3b0" ljos={1.4} f={(i, t, o) => { const k = w(t) / 0.26; if (k > 1.15) return false; const y = 5.6 - k * 4.2 + (slembi(i, 775) - 0.5) * 0.9; if (y < 1.4) return false; const a = slembi(i, 776) * 6.283, r = 0.3 * Math.sqrt(slembi(i, 777)); o.position.set(Math.cos(a) * r, y, Math.sin(a) * r * 0.6 + 0.1); o.scale.setScalar(0.6 * (1 - mjuk(0.9, 1.15, k))) }} />
    {/* Blöðrur, tómar þar til dópamín kemur í þær */}
    <Blodrur n={NB} e={eb} f={(i, t, o) => { const h = heim(i), u = w(t), f = full(i), k = losar(i) ? mjuk(0.32, 0.44, u) : 0; o.position.set(h[0] + 0.03 * Math.sin(t * 1.4 + i), lerp(h[1], 0.48, k) + 0.03 * Math.cos(t * 1.1 + i), h[2] + k * 0.2); o.scale.setScalar(Math.max(0.001, 0.64 * f * (losar(i) ? 1 - mjuk(0.44, 0.5, u) + mjuk(0.78, 0.97, u) : 1))) }} />
    {/* Dópamínið losnar */}
    <Agnir n={12 * 11} litur={DOP} ljos={0.8} r={0.055} f={(i, t, o) => { const b = Math.floor(i / 11), u = w(t); if (full(b) < 0.5 || u < 0.46) return false; const k = (u - 0.46) / 0.42; if (k > 1) return false; const h = heim(b); o.position.set(h[0] + (slembi(i, 778) - 0.5) * (0.2 + k * 1.1), lerp(0.24, -0.4, mjuk(0, 0.45, k)) + 0.05 * Math.sin(t * 5 + i), 0.1 + slembi(i, 779) * 0.35); o.scale.setScalar(Math.min(1, k * 9, (1 - k) * 4)) }} />
    {/* Svarið í næstu frumu */}
    <Agnir n={42} litur="#fff3b0" ljos={1.4} f={(i, t, o) => { const u = w(t), k = (u - 0.6) / 0.36; if (k < 0 || k > 1 || slembi(i, 780) > lerp(0.14, 1, L.current)) return false; const y = -1.1 - k * 4.6 + (slembi(i, 781) - 0.5) * 0.9, a = slembi(i, 782) * 6.283, r = (y < -3.6 ? 0.34 : 0.34 + (y + 3.6) * 0.5) * Math.sqrt(slembi(i, 783)); o.position.set(Math.cos(a) * r, y, Math.sin(a) * r * 0.6 + 0.1); o.scale.setScalar(0.6 * Math.min(1, k * 8)) }} />
    {/* Levódópa úr blóði, að ensíminu og þaðan sem dópamín í blöðrurnar */}
    <group position={[4.35, 0, -0.5]} rotation={[0, 0, Math.PI / 2]}><Aedabutur y={0} r={0.48} l={13} korn={24} /></group>
    {lyf && <Agnir n={40} litur={LDO} ljos={0.65} f={(i, t, o) => { const u = (slembi(i, 784) + t * 0.1) % 1, e = ENS[0], y0 = 1.2 + (slembi(i, 785) - 0.5) * 2.4; if (i < 14) { o.position.set(4.35 + (slembi(i, 786) - 0.5) * 0.5, lerp(-5, 5, u), 0.1) } else { const k = mjuk(0, 1, u); o.position.set(lerp(4.1, e[0] + 0.1, k), lerp(y0, e[1], mjuk(0.35, 0.95, u)), 0.25) } o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 6) * L.current) }}><octahedronGeometry args={[0.105, 0]} /></Agnir>}
    {lyf && <Agnir n={26} litur={DOP} ljos={0.9} r={0.055} f={(i, t, o) => { const u = (slembi(i, 787) + t * 0.16) % 1, e = ENS[0], h = heim((i * 5) % NB); o.position.set(lerp(e[0] - 0.15, h[0], u), lerp(e[1], h[1], u) + 0.25 * Math.sin(Math.PI * u), 0.2); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 6) * L.current) }} />}
    <Merki position={[-0.55, 3.4, 0.2]} hlid={-60} texti="Dópamíntaug" flokkur="lina daufur" />
    <Merki position={[1.55, 1.55, 0.2]} hlid={sima ? 40 : 60} texti="Ensím" flokkur="lina" />
    <Merki position={[-1.6, 0.05, 0.3]} hlid={-50} texti={lyf ? 'Nóg dópamín' : 'Lítið dópamín'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    <Merki position={[1.6, -2.4, 0.4]} hlid={50} texti={lyf ? 'Sterk boð' : 'Veik boð'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    <Merki position={[4.1, sima ? -0.6 : -2.1, 0.3]} texti="Blóð" flokkur="daufur" />
  </group>
}

/* ---------- Taugaendar sem forðabúr ---------- */
const XE = [-4.6, -3.1, -1.55, 0, 1.55, 3.1, 4.6], EFTIR = [1, 5], TAFLA = 7
/** Magn levódópa í blóði á tíma s eftir töflu, frá 0 upp í 1. */
const stig = (s: number) => s < 0.9 ? mjuk(0, 0.9, s) : Math.exp(-(s - 0.9) * 0.42)
export function Sveiflur({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.7), T = useTimi(0), [hvad, setHvad] = useState(0), sidast = useRef(0)
  const ed = useVef({ a: '#6f86c0', b: '#33426f', tid: 2.4, hryf: 0.03, gljai: 0.4 }), kula = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#c08ab8', transparent: true, opacity: 0.36, roughness: 0.3, clearcoat: 0.8, depthWrite: false }), []), simi = useVef({ a: '#b07aa8', b: '#5e3468', tid: 2.2, hryf: 0.03 }), hopar = useRef<(THREE.Group | null)[]>([])
  const g = useMemo(() => {
    const endi = new THREE.LatheGeometry(kurva([[0, -0.72, 0], [0.4, -0.66, 0], [0.62, -0.3, 0], [0.58, 0.1, 0], [0.32, 0.5, 0], [0.15, 0.85, 0], [0.12, 1.2, 0]]).getPoints(50).map((q) => new THREE.Vector2(Math.max(0, q.x), q.y)), 48)
    return { endi, thraedir: XE.map((x) => new THREE.TubeGeometry(kurva([[x, 2.55, 0], [x * 0.96, 3.1, -0.1], [x * 0.8 - 0.3, 3.6, -0.3], [x * 0.55 - 0.6, 4.4, -0.6], [x * 0.4 - 0.7, 6.4, -0.9]]), 60, 0.12, 16)), gren: new THREE.TubeGeometry(kurva([[-8, -0.75, -0.1], [-4, -0.5, 0], [-1, -0.72, 0.05], [2, -0.5, 0], [5, -0.72, -0.05], [8, -0.5, -0.1]]), 140, 0.34, 24) }
  }, [])
  const blod = () => stig(T.current % TAFLA), magn = () => lerp(0.56 + 0.06 * blod(), blod(), L.current), lifir = (i: number) => EFTIR.includes(i) ? 1 : 1 - mjuk(0.05, 0.75, L.current)
  useFrame(() => { XE.forEach((_, i) => hopar.current[i]?.scale.setScalar(Math.max(0.001, lifir(i)))); const m = magn(), n = L.current < 0.5 ? 0 : m > 0.72 ? 1 : m < 0.3 ? 2 : 3; if (n !== sidast.current) { sidast.current = n; setHvad(n) } })
  return <group position={sima ? [0, 1.35, 0] : [1, 0.1, 0]} scale={sima ? 0.54 : 0.84}>
    {XE.map((x, i) => <group key={i} ref={(q) => { hopar.current[i] = q }} position={[x, 1.4, 0]}><mesh geometry={g.endi} material={kula} raycast={() => null} renderOrder={3} /><group position={[-x, -1.4, 0]}><mesh geometry={g.thraedir[i]} material={simi} raycast={() => null} /></group></group>)}
    <mesh geometry={g.gren} material={ed} raycast={() => null} />{[-5.2, -3.9, -2.4, -0.8, 0.8, 2.3, 3.8, 5.3].map((x, i) => <mesh key={i} position={[x, -0.3, 0.1]} material={ed} raycast={() => null}><sphereGeometry args={[0.24, 28, 20]} /></mesh>)}
    {/* Forðinn í endunum */}
    <Agnir n={7 * 26} litur={DOP} ljos={0.3} r={0.075} f={(i, t, o) => { const e = i % 7, j = Math.floor(i / 7) / 26, f = lerp(0.95, blod() * 0.9, L.current); if (j > f || lifir(e) < 0.6) return false; const a = slembi(i, 790) * 6.283, b = Math.acos(2 * slembi(i, 791) - 1), q = Math.cbrt(slembi(i, 792)) * 0.42; o.position.set(XE[e] + Math.cos(a) * Math.sin(b) * q, 1.24 + Math.cos(b) * q, Math.sin(a) * Math.sin(b) * q + 0.02 * Math.sin(t * 2 + i)); o.scale.setScalar(Math.min(1, (f - j) * 14)) }} />
    {/* Dópamín við næstu frumu */}
    <Agnir n={210} litur={DOP} ljos={0.75} r={0.055} f={(i, t, o) => { const m = magn(); if (slembi(i, 793) > m * 1.05) return false; const e = L.current > 0.5 ? EFTIR[i % 2] : i % 7, u = (slembi(i, 794) + t * 0.24) % 1, v = lerp(1.5, 3.4, L.current); o.position.set(XE[e] + (slembi(i, 795) - 0.5) * v * (0.3 + u), lerp(0.62, -0.15, u), 0.35 * (slembi(i, 796) - 0.2) + 0.25); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
    {/* Levódópa í blóðinu */}
    <group position={[0, -2.45, -0.3]}><Aedabutur y={0} r={0.55} l={15} korn={26} /></group>
    <Agnir n={70} litur={LDO} ljos={0.7} f={(i, t, o) => { if (slembi(i, 797) > blod()) return false; const x = ((slembi(i, 798) * 13 + t * 0.9) % 13) - 6.5; o.position.set(x, -2.45 + (slembi(i, 799) - 0.5) * 0.75, 0.3); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, (6.5 - Math.abs(x)) * 2)) }}><octahedronGeometry args={[0.1, 0]} /></Agnir>
    <Merki position={lyf ? [-3.1, 2.4, 0.2] : [1.55, 2.4, 0.2]} texti={lyf ? 'Fáir taugaendar eftir' : 'Taugaendar geyma forða'} flokkur={lyf ? 'fremst' : ''} />
    <Merki position={[0, 0.55, 0.5]} texti={['Jafnt dópamín', 'Of mikið: ósjálfráðar hreyfingar', 'Of lítið: stirðleiki', 'Hæfilegt dópamín'][lyf ? hvad || 3 : 0]} flokkur="fremst" />
    <Merki position={[2.6, -1.15, 0.3]} texti="Taugafruma í djúpkjörnum" flokkur="daufur" />
    <Merki position={[-2.4, -3.1, 0.4]} texti="Levódópa í blóði" flokkur="daufur" />
  </group>
}

/** Reiknað magn dópamíns í heila yfir þrjá skammta, með jafnri geymslu og án hennar. */
export function Dagferill() {
  const X = (h: number) => 14 + (h / 12) * 312, Y = (v: number) => 98 - v * 84, b = (h: number) => { let v = 0; for (const d of [0, 4, 8]) if (h > d) { const s = h - d; v += s < 0.75 ? mjuk(0, 0.75, s) : 0.5 ** (s - 0.75) } return Math.min(1.04, v) }
  const N = 144, d = (f: (h: number) => number) => Array.from({ length: N + 1 }, (_, i) => `${i ? 'L' : 'M'}${X((i / N) * 12).toFixed(1)} ${Y(f((i / N) * 12)).toFixed(1)}`).join('')
  return <svg viewBox="0 0 340 122" className="ferilgraf" role="img" aria-label="Fyrstu árin er dópamínið jafnt yfir daginn. Eftir mörg ár fer það upp og niður með hverri töflu.">
    <rect x={14} y={Y(0.72)} width={312} height={Y(0.32) - Y(0.72)} fill="#5fe08a" opacity="0.14" /><path className="as" d="M14 10V98H328" />
    <path d={d((h) => 0.52 + 0.05 * b(h))} fill="none" stroke="#5fe08a" strokeWidth="3" /><path d={d(b)} fill="none" stroke={DOP} strokeWidth="3" />
    <text x={X(12)} y={Y(0.37)} textAnchor="end" style={{ fill: '#5fe08a' }}>Fyrstu árin</text><text x={X(1.35)} y={Y(0.95)} style={{ fill: DOP }}>Eftir mörg ár</text>
    {[0, 4, 8].map((h) => <text key={h} x={X(h)} y={116} textAnchor={h ? 'middle' : 'start'}>Tafla {h / 4 + 1}</text>)}
  </svg>
}
