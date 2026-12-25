import { useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import GOGN from '../../data/mork/alginat.json'
import { useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Lyfjasameind, type Sameind } from '../Senur'
import type { Senueigindi } from '../sena'
import { magalogun } from './famotidin'
import { lerp, type P3 } from './sameiginlegt/grunnur'

const LYF = '#bcd4ff', KA = '#6fe0a0', NA = '#ffb45a', SYRA = '#e6ff4a', LOFT = '#f2f8ff'
const D = GOGN as unknown as { a: Sameind; b: Sameind; bil: number; ca: P3[] }

/* ---------- Hlaupið: algínatkeðjur festast saman um kalsíum og loftbólur lokast inni ---------- */
/** Keðjupör: staður, halli og hvenær þau lokast. */
const POR: { p: P3; h: number; t: number }[] = [{ p: [-2.5, 2.1, -0.2], h: 0.16, t: 0 }, { p: [2.9, 2.2, -0.5], h: -0.14, t: 0.5 }, { p: [0.2, 0.35, 0.3], h: 0.55, t: 0.9 }, { p: [-2.9, -1.2, -0.4], h: -0.2, t: 1.3 }, { p: [3, -1.5, 0], h: 0.1, t: 1.7 }]
const BOLUR: [P3, number][] = [[[-0.5, 2.9, -0.8], 0.62], [[-2.6, 0.5, -0.7], 0.72], [[2.9, 0.5, -0.8], 0.78], [[0.2, -1.6, -0.7], 0.74], [[4.9, 0.9, -1.2], 0.5], [[-4.6, -0.1, -1.1], 0.5]]
export function Hlaupid({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), T = useTimi(lyf), por = useRef<(THREE.Group | null)[]>([]), bo = useRef<(THREE.Mesh | null)[]>([])
  const loft = useMemo(() => new THREE.MeshPhysicalMaterial({ color: LOFT, roughness: 0.08, transparent: true, opacity: 0.26, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide }), [])
  /** Hve fast par i er lokað, 0 til 1. */
  const lokad = (i: number) => lyf ? mjuk(2.4 + POR[i].t, 4 + POR[i].t, T.current) : 0
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    por.current.forEach((o, i) => { if (!o) return; const k = lokad(i), l = 1 - k; o.position.set(POR[i].p[0], POR[i].p[1] + 0.1 * Math.sin(t * 0.6 + i * 2) * l, POR[i].p[2]); o.rotation.z = POR[i].h + 0.05 * Math.sin(t * 0.5 + i) * l
      ;[-1, 1].forEach((s, j) => { const c = o.children[j]; c.position.set(s * 0.5 * l, s * (D.bil / 2 + l * (0.42 + 0.08 * Math.sin(t * 0.7 + i + j))), 0); c.rotation.z = s * 0.09 * l * Math.sin(t * 0.45 + i); c.rotation.x = s * l * (0.5 + 0.25 * Math.sin(t * 0.4 + i)) }) })
    bo.current.forEach((o, i) => { if (!o) return; const k = lyf ? mjuk(1.6 + i * 0.35, 5.5 + i * 0.4, T.current) : 0; o.visible = k > 0.02; o.scale.setScalar(BOLUR[i][1] * k); o.position.set(BOLUR[i][0][0], BOLUR[i][0][1] - (1 - k) * 0.7 + 0.05 * Math.sin(t + i), BOLUR[i][0][2]) })
  })
  return <group position={sima ? [0, 1.25, 0] : [0.75, 0.05, 0]} scale={sima ? 0.36 : 0.66}>
    {POR.map((_, i) => <group key={i} ref={(o) => { por.current[i] = o }}><group><Lyfjasameind m={D.a} r={0.075} kol={LYF} /></group><group><Lyfjasameind m={D.b} r={0.075} kol="#93b0ee" /></group></group>)}
    {/* Kalsíum losnar og sest í holurnar á milli keðjanna */}
    <Agnir n={POR.length * 3} litur={KA} ljos={0.5} r={0.17} f={(i, t, o) => { const k = Math.floor(i / 3), q = POR[k], c = D.ca[i % 3], u = lyf ? mjuk(1.2 + q.t + (i % 3) * 0.25, 3.4 + q.t + (i % 3) * 0.2, T.current) : 0; if (u < 0.01) return false; const x = q.p[0] + c[0] * Math.cos(q.h), y = q.p[1] + c[0] * Math.sin(q.h), fx = (slembi(i, 1562) - 0.5) * 11, fy = -3.6 + slembi(i, 1563) * 0.8; o.position.set(lerp(fx, x, u) + 0.2 * (1 - u) * Math.sin(t + i), lerp(fy, y, u), lerp(0.6, q.p[2] + c[2], u)); o.scale.setScalar(Math.min(1, u * 8)) }} />
    {/* Natríum heldur keðjunum sundruðum í flöskunni og flýtur svo burt */}
    <Agnir n={34} litur={NA} ljos={0.35} r={0.1} f={(i, t, o) => { const q = POR[i % 5], x = (slembi(i, 1564) - 0.5) * 5.4, s = i % 2 ? 1 : -1, k = lyf ? mjuk(1.4 + q.t, 4 + q.t, T.current) : 0, bx = q.p[0] + x, by = q.p[1] + x * Math.sin(q.h) + s * (0.35 + 0.55 * slembi(i, 1565)); o.position.set(lerp(bx, (slembi(i, 1566) - 0.5) * 13, k) + 0.08 * Math.sin(t + i), lerp(by, 3.6 * (slembi(i, 1567) - 0.5) * 2, k) + 0.08 * Math.cos(t * 0.9 + i), lerp(q.p[2] + 0.35, -1.6, k)); o.scale.setScalar(1 - 0.45 * k) }} />
    {/* Magasýran */}
    {lyf && <Agnir n={60} litur={SYRA} ljos={0.5} r={0.055} f={(i, t, o) => { const u = mjuk(slembi(i, 1568) * 1.6, 1 + slembi(i, 1568) * 1.6, T.current) * (1 - 0.6 * mjuk(4, 7, T.current)); if (u < 0.03) return false; o.position.set((slembi(i, 1569) - 0.5) * 12 + 0.2 * Math.sin(t + i), (slembi(i, 1570) - 0.5) * 7 + 0.2 * Math.cos(t * 0.8 + i), (slembi(i, 1571) - 0.7) * 1.8); o.scale.setScalar(u) }} />}
    {BOLUR.map((_, i) => <mesh key={i} ref={(o) => { bo.current[i] = o }} material={loft} visible={false} raycast={() => null}><sphereGeometry args={[1, 40, 30]} /></mesh>)}
    <Merki position={sima ? [0, 4, 0.3] : [0, 3.9, 0.3]} texti={lyf ? 'Keðjurnar læsast saman' : 'Lausar keðjur'} flokkur="fremst" />
    {lyf ? <><Merki position={[POR[4].p[0] + D.ca[1][0], POR[4].p[1], 0.3]} hlid={sima ? 14 : 70} texti="Kalsíum" flokkur="lina" /><Merki position={[2.9, 0.7, 0]} hlid={sima ? 14 : 80} texti="Loftbóla" flokkur="lina" /></> : <Merki position={[2.6, -2.6, 0.3]} texti="Natríum á milli" flokkur="daufur" />}
  </group>
}

/* ---------- Maginn: matur neðst, sýra ofan á honum og flekinn efst ---------- */
const VINSTRI: [number, number][] = [[-1.1, -0.75], [-0.1, -1.02], [0.9, -0.72], [1.8, -0.4], [2.25, -0.35], [2.6, -0.36]], HAEGRI: [number, number][] = [[-1.2, 1.28], [0, 1.93], [1.2, 2.08], [1.8, 1.93], [2.15, 1.73], [2.42, 1.25], [2.6, 0.4]]
const xa = (t: [number, number][], y: number) => { let i = 0; while (i < t.length - 2 && y > t[i + 1][0]) i++; const [a, b] = [t[i], t[i + 1]]; return lerp(a[1], b[1], Math.max(0, Math.min(1, (y - a[0]) / (b[0] - a[0])))) }
/** Lárétt lag í maganum milli hæðanna y0 og y1. Það fylgir veggjunum. lyfta ýtir efri brún upp undir vélindað. */
function useLag(gildi: () => [number, number, number]) {
  const g = useMemo(() => new THREE.BoxGeometry(1, 1, 1.18, 40, 5, 1), []), upph = useMemo(() => (g.attributes.position.array as Float32Array).slice(), [g]), m = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => {
    const [y0, y1, ly] = gildi(), p = g.attributes.position as THREE.BufferAttribute, t = clock.elapsedTime
    if (m.current) m.current.visible = y1 - y0 > 0.02
    for (let i = 0; i < p.count; i++) { const s = upph[i * 3] + 0.5, h = upph[i * 3 + 1] + 0.5, y = lerp(y0, y1, h), a = xa(VINSTRI, y), b = xa(HAEGRI, y), x = lerp(a, b, s); p.setXYZ(i, x, y + 0.035 * Math.sin(x * 3 + t * 1.8) + ly * h * Math.exp(-((x / 0.34) ** 2)), upph[i * 3 + 2]) }
    p.needsUpdate = true
  })
  return { g, m }
}
const HRF = 17, HRS = 6
function Magi({ lyf, skvetta }: { lyf: boolean; skvetta: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), T = useTimi(lyf), [st, setSt] = useState(0), sid = useRef(0), g = useMemo(magalogun, [])
  const vegg = useVef({ a: '#d08078', b: '#7c343a', tid: 2, hryf: 0.05, gljai: 0.5 }), slim = useVef({ a: '#8f464c', b: '#54222c', tid: 1.6, hryf: 0.09, gljai: 0.35 }), hring = useVef({ a: '#a85048', b: '#5c2028', tid: 3, hryf: 0.05, gljai: 0.4 }), matur = useVef({ a: '#b98a54', b: '#7a5230', tid: 3.4, hryf: 0.05, gljai: 0.3 }), hlaup = useVef({ a: '#a9bfee', b: '#6f8acb', tid: 4, hryf: 0.04, gljai: 0.6 })
  const syra = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#a8b820', emissive: '#a8c820', emissiveIntensity: 0.12, roughness: 0.15, clearcoat: 1, transparent: true, opacity: 0.86 }), []), sar = useMemo(() => new THREE.MeshStandardMaterial({ color: '#c0281c', emissive: '#ff3a1e', emissiveIntensity: 0.5, transparent: true, opacity: 0, depthWrite: false }), [])
  const s = () => T.current % (skvetta ? HRS : HRF), upp = (t: number) => mjuk(1, 2, t) * (1 - mjuk(3, 4.6, t))
  /** Þykkt flekans, þykkt sýrulagsins og lyfting undir vélindanu. */
  const fleki = () => !lyf ? 0 : skvetta ? 1 : mjuk(4.4, 7.6, s()) * (1 - mjuk(HRF - 0.8, HRF, s())), syrul = () => skvetta ? (lyf ? 0.24 : 0.56) : lyf ? lerp(0.56, 0.24, mjuk(4.4, 7.6, s())) : 0.56 * mjuk(2, 7, s()) * (1 - mjuk(HRF - 0.8, HRF, s()))
  const M = 0.72, lm = useLag(() => [-1, M, 0]), ls = useLag(() => { const k = syrul(); return [M - 0.02, M + k, skvetta && !lyf ? 0.5 * upp(s()) : 0] }), lf = useLag(() => { const y = M + syrul() - 0.02; return [y, y + 0.5 * fleki(), skvetta ? 0.85 * upp(s()) : 0] })
  const h1 = useRef<THREE.Mesh>(null), h2 = useRef<THREE.Mesh>(null)
  useFrame(() => {
    const t = s(), opin = skvetta ? upp(t) : lyf ? mjuk(0, 0.4, t) * (1 - mjuk(2.4, 3, t)) : 0; [h1, h2].forEach((r, i) => { if (r.current) r.current.position.x = (i ? 0.47 : -0.5) * (1 + 0.14 * opin) })
    sar.opacity = skvetta ? lerp(0.62, 0.06, lyf ? 1 : 0) * (0.45 + 0.55 * mjuk(1.6, 2.6, t) * (1 - mjuk(4, 5.8, t))) : 0
    const m = skvetta ? 0 : lyf ? (t < 2.6 ? 0 : t < 4.8 ? 1 : t < 8 ? 2 : 3) : t < 2.6 ? 4 : t < 7 ? 5 : 6; if (m !== sid.current) { sid.current = m; setSt(m) }
  })
  return <group position={sima ? [0.05, 1.05, 0] : [1.35, -0.45, 0]} scale={sima ? 0.6 : 0.88}>
    <mesh geometry={g.bak} material={slim} position={[0, 0, -1.35]} raycast={() => null} /><mesh geometry={g.a} material={vegg} position={[0, 0, -1.4]} raycast={() => null} /><mesh geometry={g.b} material={vegg} position={[0, 0, -1.4]} raycast={() => null} />
    {/* Neðri hluti matarins fyllir botninn, lögin þrjú eru þar fyrir ofan */}
    <Botn g={g.vokvi} e={matur} />
    <mesh ref={lm.m} geometry={lm.g} material={matur} position={[0, 0, -0.72]} raycast={() => null} /><mesh ref={ls.m} geometry={ls.g} material={syra} position={[0, 0, -0.7]} raycast={() => null} /><mesh ref={lf.m} geometry={lf.g} material={hlaup} position={[0, 0, -0.68]} raycast={() => null} />
    <mesh geometry={g.svidi} material={sar} position={[0, 0, 0.05]} raycast={() => null} renderOrder={4} /><mesh geometry={g.svidi2} material={sar} position={[0, 0, 0.05]} raycast={() => null} renderOrder={4} />
    {[h1, h2].map((r, i) => <mesh key={i} ref={r} material={hring} position={[i ? 0.55 : -0.55, 2.98, -0.02]} raycast={() => null}><capsuleGeometry args={[0.15, 0.42, 12, 24]} /></mesh>)}
    {/* Matarbitar */}
    <Agnir n={46} litur="#d9ab6a" ljos={0.05} f={(i, t, o) => { const y = -1.5 + slembi(i, 1572) * 2.1, a = xa(VINSTRI, y) + 0.16, b = Math.min(xa(HAEGRI, y), 1.95 + Math.min(0, y) * 0.6) - 0.16; o.position.set(lerp(a, b, slembi(i, 1573)) + 0.02 * Math.sin(t * 0.7 + i), y, -0.06); o.rotation.set(i, i * 2, i * 3); o.scale.setScalar(0.7 + 0.8 * slembi(i, 1574)) }}><icosahedronGeometry args={[0.085, 0]} /></Agnir>
    {/* Sýra í laginu ofan á matnum */}
    <Agnir n={70} litur={SYRA} ljos={0.6} r={0.045} f={(i, t, o) => { const k = syrul(); if (k < 0.08 || slembi(i, 1575) > k / 0.56) return false; const y = M + 0.06 + slembi(i, 1576) * (k - 0.1); o.position.set(lerp(xa(VINSTRI, y) + 0.12, xa(HAEGRI, y) - 0.12, slembi(i, 1577)) + 0.05 * Math.sin(t * 0.9 + i), y, -0.05) }} />
    {/* Ný sýra seytlar úr veggnum */}
    {!skvetta && !lyf && <Agnir n={26} litur={SYRA} ljos={0.6} r={0.05} f={(i, _t, o) => { const t = s(), u = (t - 1.6 - slembi(i, 1578) * 4) / 2; if (u < 0 || u > 1) return false; const h = i % 3 === 0; o.position.set(h ? lerp(-0.62, 0.3, u) : lerp(2.02, 0.7 + slembi(i, 1579), u), lerp(1.5 + slembi(i, 1580) * 0.4, 0.95, u), 0); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6)) }} />}
    {/* Mixtúran rennur niður, leggst á sýruna og verður að kögglum sem loftið lyftir */}
    {!skvetta && lyf && <Agnir n={90} litur={LYF} ljos={0.12} f={(i, _t, o) => { const t = s(), b = slembi(i, 1581) * 1.7, u = (t - b) / 0.9; if (u < 0 || t > 7.8) return false; const x = lerp(-0.45, 1.85, slembi(i, 1582)), y = M + 0.12 + slembi(i, 1583) * 0.3; if (u < 1) o.position.set((slembi(i, 1584) - 0.5) * 0.4 + (u > 0.6 ? x * mjuk(0.6, 1, u) : 0), lerp(4.1, y, u * u), -0.3); else { const l = mjuk(3.8, 6.4, t); o.position.set(x, lerp(y - 0.22 * mjuk(1, 2.4, u), M + 0.45, l), -0.02) } o.scale.setScalar((0.6 + 0.9 * slembi(i, 1585) * mjuk(1, 3, u)) * (1 - mjuk(6.6, 7.8, t))) }}><icosahedronGeometry args={[0.1, 1]} /></Agnir>}
    {/* Loftbólurnar sem halda flekanum á floti */}
    {lyf && <Agnir n={64} litur="#dfe9fb" ljos={0} f={(i, t, o) => { const q = s(), k = skvetta ? 1 : mjuk(2.8 + slembi(i, 1586) * 2.4, 5 + slembi(i, 1586) * 2.4, q) * (1 - mjuk(HRF - 1, HRF - 0.3, q)); if (k < 0.02) return false; const y0 = M + syrul(), y = lerp(M + 0.15, y0 + 0.08 + slembi(i, 1587) * 0.32, k), x = lerp(xa(VINSTRI, y) + 0.12, xa(HAEGRI, y) - 0.12, slembi(i, 1588)); o.position.set(x, y + 0.035 * Math.sin(x * 3 + t * 1.8) + (skvetta ? 0.85 * upp(q) * ((y - y0) / 0.5) * Math.exp(-((x / 0.34) ** 2)) : 0), -0.07); o.scale.setScalar(k * (0.5 + 0.8 * slembi(i, 1589))) }}><sphereGeometry args={[0.075, 18, 14]} /></Agnir>}
    {/* Skvettan upp í vélinda: sýra án flekans, hlaup með honum */}
    {skvetta && <Agnir key={String(lyf)} n={lyf ? 26 : 110} litur={lyf ? LYF : SYRA} ljos={lyf ? 0.12 : 0.6} f={(i, _t, o) => { const y = upp(s() - slembi(i, 1590) * 0.35), h = lyf ? 0.25 + 0.3 * slembi(i, 1591) : 0.4 + 0.6 * slembi(i, 1591); if (y < 0.03) return false; const b = lyf ? 0.42 : 1; o.position.set((slembi(i, 1592) - 0.5) * lerp(1.1 * b, 0.55, mjuk(0, 0.6, y)), lerp(1.4, 1.5 + 2.4 * h, y), -0.25 + 0.4 * slembi(i, 1593)); o.scale.setScalar(0.6 + 0.7 * slembi(i, 1594)) }}><sphereGeometry args={[0.07, 18, 14]} /></Agnir>}
    <Merki position={[-0.45, 3.75, 0.1]} hlid={-60} texti="Vélinda" flokkur="lina daufur" />
    <Merki position={[1.75, -0.55, 0.2]} hlid={sima ? 14 : 60} texti="Matur" flokkur="lina daufur" />
    {skvetta ? <><Merki position={[0.4, 3.3, 0.2]} hlid={sima ? 16 : 70} texti={lyf ? 'Sýran nær ekki upp' : 'Sýran brennir'} flokkur="lina fremst" /><Merki position={[1.95, lyf ? 1.2 : 1, 0.2]} hlid={sima ? 14 : 60} texti={lyf ? 'Flekinn' : 'Sýruvasi'} flokkur="lina" /></>
      : <>{st > 4 && <Merki position={[1.95, 1.05, 0.2]} hlid={sima ? 14 : 60} texti="Sýruvasi" flokkur="lina" />}{(st === 2 || st === 3) && <Merki position={[1.95, 1.25, 0.2]} hlid={sima ? 14 : 60} texti="Flekinn" flokkur="lina" />}<Merki position={[sima ? 0.6 : 2.2, 3.35, 0.2]} texti={['Mixtúran rennur niður', 'Hún hleypur í sýrunni', 'Loftbólur lyfta hlaupinu', 'Flekinn flýtur efst', 'Matur deyfir sýruna', 'Ný sýra leggst ofan á', 'Sýran er næst vélindanu'][st]} flokkur="fremst" /></>}
  </group>
}
/** Botnfylli matarins, sama lögun og magavökvinn í famótidíni. */
function Botn({ g, e }: { g: THREE.BufferGeometry; e: THREE.Material }) { return <mesh geometry={g} material={e} position={[0, 0, -1.3]} raycast={() => null} /> }
export const Flekinn = ({ lyf }: Senueigindi) => <Magi lyf={lyf} skvetta={false} />
export const Skvettan = ({ lyf }: Senueigindi) => <Magi lyf={lyf} skvetta />

/** Sýrubakflæði á tveimur tímum eftir mat, miðgildi í rannsókn á 16 manns. */
export function Fjoldi() {
  const W = (v: number) => (v / 15) * 200
  return <svg viewBox="0 0 340 104" className="ferilgraf" role="img" aria-label="Sýrubakflæði á tveimur tímum: 15 með sýrubindandi lyfi án algínats en 3,5 með algínati">
    {([['Án algínats', 15, SYRA, 30], ['Með algínati', 3.5, LYF, 78]] as const).map(([n, v, c, y]) => <g key={n}><text x={14} y={y - 10}>{n}</text><rect x={14} y={y - 4} width={W(v)} height={14} rx={7} fill={c} /><text x={W(v) + 24} y={y + 8} style={{ fill: c }}>{String(v).replace('.', ',')} skipti</text></g>)}
  </svg>
}
