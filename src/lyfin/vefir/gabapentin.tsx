import { useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import GOGN from '../../data/mork/gabapentin.json'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Lyfjasameind, type Sameind } from '../Senur'
import type { Senueigindi } from '../sena'
import { Blodrur, Kjarni, lerp, type P2, type P3, Skurdur } from './sameiginlegt/grunnur'
import { Fitulag } from './sameiginlegt/himna'
import { FYRRI, SEINNI, Skel } from './sameiginlegt/taugaendi'

const LYF = '#ff7ac0', CA = '#7fe0b0', GLU = '#ffd24a', BOD = '#fff3b0'
const D = GOGN as unknown as { lyf: Sameind; c: P3; ca: P3[] }
const V = (p: P3) => new THREE.Vector3(...p)
/** Vefir próteinanna þriggja sem mynda göngin. */
const useLitir = () => ({ a: useVef({ a: '#5f8fd0', b: '#27406f', tid: 2.4, hryf: 0.03 }), d: useVef({ a: '#b48ae4', b: '#54358c', tid: 2.4, hryf: 0.03 }), b: useVef({ a: '#58b8a4', b: '#1f5e54', tid: 3, hryf: 0.03 }) })
function Gong({ g, e }: { g: Record<string, THREE.BufferGeometry>; e: ReturnType<typeof useLitir> }) {
  return <><mesh geometry={g.alfa1} material={e.a} raycast={() => null} /><Skurdur g={g.alfa1_flotur} litur="#a9c6ee" /><mesh geometry={g.beta} material={e.b} raycast={() => null} /><mesh geometry={g.a2d} material={e.d} raycast={() => null} /><Skurdur g={g.a2d_flotur} litur="#bfa0e2" /></>
}

/* ---------- Frásogið: burðarpróteinin mettast ---------- */
const XB = [-3.3, 0, 3.3], LOTA = 3.6, BID = 54
export function Frasogid({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-gabapentin'), T = useTimi(lyf), e = useVef({ a: '#e08a5a', b: '#7d3a28', tid: 2.4, hryf: 0.03 }), h = useVef({ a: '#d8b46a', b: '#7a5a28', tid: 3, hryf: 0.03 }), r = useRef<(THREE.Group | null)[]>([])
  const n = lyf ? BID : 6
  useFrame(() => r.current.forEach((o, i) => { if (o) o.rotation.z = 0.07 * Math.sin((T.current / LOTA + i / 3) * Math.PI * 2) }))
  return <group position={sima ? [0, 1.2, 0] : [0.5, 0, 0]} scale={sima ? 0.36 : 0.66}>
    <Fitulag w={sima ? 11 : 15} k={1.15} gat={(x, z) => z > -1.9 && XB.some((k) => Math.abs(x - k) < 1.15)} />
    {XB.map((x, i) => <group key={x} position={[x, 0, 0]} ref={(o) => { r.current[i] = o }}><mesh geometry={g.lat} material={e} raycast={() => null} /><Skurdur g={g.lat_flotur} litur="#f6cfae" /><mesh geometry={g.hc} material={h} raycast={() => null} /></group>)}
    {/* Þær sem komast í gegn: ein í einu um hvert burðarprótein */}
    <Agnir n={9} litur={LYF} ljos={0.5} f={(i, t, o) => { const k = i % 3, u = ((T.current / LOTA + k / 3 + Math.floor(i / 3)) % 3) / 3, y = u < 0.3 ? lerp(3.4, 1.25, mjuk(0, 0.3, u)) : u < 0.62 ? lerp(1.25, -1.2, mjuk(0.3, 0.62, u)) : lerp(-1.2, -4, mjuk(0.62, 1, u)), f = mjuk(1, 3, Math.abs(y)); o.position.set(XB[k] + 0.12 + (slembi(i, 1531) - 0.5) * 2.2 * f, y, 0.22); o.rotation.set(t * 0.6 + i, i, 0); o.scale.setScalar(Math.min(1, u * 10, (1 - u) * 8)) }}><octahedronGeometry args={[0.2, 0]} /></Agnir>
    {/* Þær sem bíða og berast áfram niður þarminn */}
    <Agnir key={n} n={n} litur={LYF} ljos={0.3} f={(i, t, o) => { const u = (slembi(i, 1532) + T.current * (lyf ? 0.045 : 0.03)) % 1; o.position.set(lerp(-7, 7, u), 2.1 + slembi(i, 1533) * 2.1 + 0.12 * Math.sin(t * 1.2 + i), 0.5 - slembi(i, 1534) * 1.8); o.rotation.set(t * 0.5 + i, i, 0); o.scale.setScalar(Math.min(1, u * 12, (1 - u) * 12)) }}><octahedronGeometry args={[0.2, 0]} /></Agnir>
    <Merki position={[-3.2, 4.65, 0.3]} texti="Inni í þarminum" flokkur="daufur" />
    <Merki position={[1.4, 4.65, 0.3]} texti={lyf ? 'Afgangurinn berst áfram' : 'Flestar komast að'} flokkur="fremst" />
    <Merki position={[1, -0.3, 0.4]} hlid={sima ? 14 : 50} texti={lyf ? 'Öll upptekin' : 'Burðarprótein'} flokkur="lina" />
    <Merki position={[-1.7, -3.2, 0.3]} texti="Inni í þarmafrumu" flokkur="daufur" />
  </group>
}

/* ---------- Göngin sjálf: lyfið sest í hjálparpróteinið en gatið er áfram opið ---------- */
const FERILL = [V([-3.4, 3.4, 0.7]), V([-1.7, 2.5, 0.6]), V([-0.25, 1.55, 0.35]), V([-0.08, 0.6, 0.2]), V([-0.05, -0.4, 0.2]), V([0.1, -1.5, 0.35]), V([-1.2, -2.6, 0.6]), V([-2.8, -3.4, 0.7])]
const HRG = 15
export function Gongin({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-gabapentin'), e = useLitir(), T = useTimi(lyf), rot = useRef<THREE.Group>(null), ly = useRef<THREE.Group>(null), leid = useMemo(() => new THREE.CatmullRomCurve3(FERILL), []), [st, setSt] = useState(0), sid = useRef(0)
  const S0 = sima ? 0.42 : 0.66, S1 = sima ? 1.15 : 1.9, P0: P3 = sima ? [0, 1.1, 0] : [0.9, -0.75, 0], P1: P3 = sima ? [0, 1.6, 0] : [0.9, 0.1, 0]
  useFrame(() => {
    const s = T.current, q = s % HRG, inn = lyf ? mjuk(0.4, 2.8, s) : 0, z = lyf ? mjuk(3.4, 5, q) * (1 - mjuk(9.6, 11.2, q)) : 0, k = lerp(S0, S1, z), o = rot.current, l = ly.current
    if (o) { o.scale.setScalar(k); for (let i = 0; i < 3; i++) o.position.setComponent(i, lerp(P0[i], P1[i] - D.c[i] * S1, z)) }
    if (l) { l.visible = lyf; l.position.set(lerp(5.5, D.c[0], inn), lerp(4.6, D.c[1], inn), lerp(1.4, D.c[2], mjuk(0.75, 1, inn))); l.scale.setScalar(lerp(3.4, 1.35, mjuk(0.6, 1, inn))); l.rotation.y = (1 - inn) * 5 }
    const m = !lyf ? 0 : inn < 0.95 ? 1 : z > 0.7 ? 2 : z > 0.02 ? 3 : 4; if (m !== sid.current) { sid.current = m; setSt(m) }
  })
  return <group ref={rot} position={P0} scale={S0}>
    <Fitulag w={15} k={1.2} d={2.4} gat={(x, z) => z > -2.4 && x > -2.5 && x < 2.6} />
    <Gong g={g} e={e} />
    <group ref={ly} visible={false}><Lyfjasameind m={D.lyf} r={0.038} kol={LYF} /></group>
    {/* Kalsíum streymir inn um gatið, líka með lyfinu */}
    <Agnir n={26} litur={CA} ljos={0.5} r={0.11} f={(i, _t, o) => { const u = (T.current * 0.11 + i / 26) % 1, w = mjuk(0.5, 2.4, Math.abs(u - 0.5) * 5); leid.getPoint(u, o.position); o.position.x += (slembi(i, 1535) - 0.5) * 2.6 * w * (u < 0.5 ? 1 : 1.5); o.position.y += (slembi(i, 1536) - 0.5) * 1.1 * w; o.scale.setScalar(Math.min(1, u * 12, (1 - u) * 12)) }} />
    <Agnir n={26} litur={CA} ljos={0.25} r={0.11} f={(i, t, o) => { const x = (slembi(i, 1537) - 0.5) * 13; if (Math.abs(x) < 2.8) return false; o.position.set(x + 0.12 * Math.sin(t + i), 1.5 + slembi(i, 1538) * 3.4 + 0.1 * Math.cos(t * 1.2 + i), 0.4 - slembi(i, 1539) * 0.9) }} />
    {st !== 2 && st !== 3 && <>
      <Merki position={st === 4 ? [D.c[0] + 0.15, D.c[1], -0.2] : [1.2, 4.1, -0.2]} hlid={sima ? 16 : st === 4 ? 110 : 70} texti={st === 4 ? 'Lyfið situr hér' : 'Hjálparprótein'} flokkur={st === 4 ? 'lina fremst' : 'lina'} />
      <Merki position={[-0.1, 0.3, 0.3]} hlid={sima ? -18 : -110} texti={st === 4 ? 'Gatið er áfram opið' : 'Gatið í gegn'} flokkur="lina" />
      <Merki position={[3.7, 1.35, 0.3]} texti="Utan frumu" flokkur="daufur" /><Merki position={[-3.6, -1.6, 0.3]} texti="Inni í tauginni" flokkur="daufur" />
    </>}
    {st === 2 && <Merki position={[D.c[0] + 0.14, D.c[1] + 0.02, -0.2]} hlid={sima ? 20 : 100} texti="Gabapentín í vasanum" flokkur="lina fremst" />}
  </group>
}

/* ---------- Flutningurinn: göng smíðuð í frumubol og send út í taugaendann ---------- */
/** Útlínur taugafrumunnar, liggjandi: bolurinn vinstra megin, endinn hægra megin. */
const TAUG: P2[] = [[0, -6.2], [1.1, -5.95], [1.75, -5], [1.6, -3.95], [0.85, -3.1], [0.5, -2.3], [0.42, -1], [0.42, 1.6], [0.62, 2.5], [1.35, 3.3], [1.65, 4.3], [1.25, 5.35], [0, 5.8]]
const SAETI: { p: P3; h: number }[] = (() => {
  const c = new THREE.CatmullRomCurve3(TAUG.map(([x, y]) => new THREE.Vector3(y, x, 0)), false, 'centripetal'), u: { p: P3; h: number }[] = []
  for (const f of [0.77, 0.815, 0.86, 0.905, 0.95, 0.99]) { const p = c.getPointAt(f), t = c.getTangentAt(f), h = Math.atan2(t.y, t.x); u.push({ p: [p.x, p.y, 0], h }); if (f < 0.98) u.push({ p: [p.x, -p.y, 0], h: Math.PI - h }) }
  return [2, 7, 5, 8, 10, 0, 3, 6, 9, 1, 4].map((i) => u[i])
})(), NS = SAETI.length, FAST = 3, HRF = 21
/** Tíminn þegar göng i setjast í himnuna (án lyfs) eða fara úr henni (með lyfi). */
const KOMA = (i: number) => 3.6 + (i - FAST) * 1.05, BURT = (i: number) => 5.2 + (NS - 1 - i) * 1.15
export function Flutningurinn({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-gabapentin'), e = useLitir(), T = useTimi(lyf), eb = useVef({ a: '#f0b440', b: '#a8681a', tid: 3, hryf: 0.02, gljai: 0.5 }), r = useRef<(THREE.Group | null)[]>([]), [st, setSt] = useState(0), sid = useRef(0)
  const q = () => T.current % HRF
  // Gegnsæjar blöðrur: α2δ snýr inn í blöðruna og lendir svo utan á frumunni þegar hún rennur saman við himnuna
  useMemo(() => { eb.transparent = true; eb.opacity = 0.72; eb.depthWrite = false }, [eb])
  /** Leið blöðru frá bol út í enda, k frá 0 til 1. */
  const leid = (k: number, i: number, o: THREE.Object3D) => { const x = lerp(-3.7, 3.3, k), v = mjuk(0.75, 1, Math.abs(k - 0.5) * 2); o.position.set(x, (slembi(i, 1540) - 0.5) * (0.24 + 1.1 * v), 0.05 + 0.12 * slembi(i, 1541)) }
  useFrame(() => {
    const s = q(), lok = 1 - mjuk(HRF - 0.9, HRF, s)
    r.current.forEach((o, i) => { if (!o) return; const h = SAETI[i], k = i < FAST ? 1 : lyf ? 1 - mjuk(BURT(i), BURT(i) + 1, s) * lok : mjuk(KOMA(i), KOMA(i) + 0.8, s) * lok; o.visible = k > 0.02; const d = (1 - k) * 0.8; o.position.set(h.p[0] + Math.sin(h.h) * d, h.p[1] - Math.cos(h.h) * d, 0); o.rotation.z = h.h; o.scale.setScalar(0.115 * k) })
    const m = lyf ? (s < 4.8 ? 0 : s < 14.4 ? 1 : 2) : s < 3.4 ? 3 : s < 12.6 ? 4 : 5; if (m !== sid.current) { sid.current = m; setSt(m) }
  })
  return <group position={sima ? [0, 1.5, 0] : [0.95, 0.1, 0]} scale={sima ? 0.32 : 0.66}>
    <group rotation={[0, 0, -Math.PI / 2]}><Skel pk={TAUG} a="#d99a6a" b="#7d4a34" /></group>
    <Kjarni p={[-5, 0.1, -0.5]} r={0.75} />
    {SAETI.map((_, i) => <group key={i} ref={(o) => { r.current[i] = o }} visible={false}><Gong g={g} e={e} /></group>)}
    {/* Brautin sem blöðrurnar renna eftir */}
    <mesh rotation={[0, 0, Math.PI / 2]} position={[-0.1, -0.05, -0.12]} raycast={() => null}><cylinderGeometry args={[0.05, 0.05, 7.4, 12]} /><meshStandardMaterial color="#8a93b8" roughness={0.6} /></mesh>
    {/* Blöðrur með nýjum göngum á leið út símann. Með lyfi fara fáar af stað */}
    <Blodrur n={9} e={eb} f={(i, _t, o) => { if (lyf && i > 0 && T.current > 3 + i * 0.7) { o.scale.setScalar(0.001); return } const u = (T.current * (lyf ? 0.12 : 0.16) + i / 9) % 1; leid(u, i, o); o.scale.setScalar(1.05 * Math.min(1, u * 9, (1 - u) * 9)) }} />
    <Agnir n={9} litur="#b48ae4" ljos={0.25} r={0.1} f={(i, _t, o) => { if (lyf && i > 0 && T.current > 3 + i * 0.7) return false; const u = (T.current * (lyf ? 0.12 : 0.16) + i / 9) % 1; leid(u, i, o); o.scale.set(0.8, 1.4, 0.8).multiplyScalar(Math.min(1, u * 9, (1 - u) * 9)) }} />
    {/* Hjálparprótein í frumubolnum: lyfið sest á þau og þau verða eftir */}
    <Agnir n={16} litur="#b48ae4" ljos={0.25} r={0.13} f={(i, t, o) => { const a = i * 2.4, d = 0.95 + 0.4 * slembi(i, 1542); if (!lyf && i > 5) return false; o.position.set(-4.7 + Math.cos(a) * d * 0.95 + 0.04 * Math.sin(t + i), Math.sin(a) * d, 0.12); o.scale.set(0.8, 1.35, 0.8); if (i > 5) o.scale.multiplyScalar(mjuk(3 + i * 0.4, 4 + i * 0.4, T.current)) }} />
    {lyf && <Agnir n={16 + 14} litur={LYF} ljos={0.6} f={(i, t, o) => { if (i < 16) { const a = i * 2.4, d = 0.95 + 0.4 * slembi(i, 1542), k = mjuk(0.6 + i * 0.2, 2.4 + i * 0.25, T.current); o.position.set(lerp(-4.6 + Math.cos(a) * 3.2, -4.7 + Math.cos(a) * d * 0.95, k), lerp(Math.sin(a) * 3.2, Math.sin(a) * d + 0.14, k), 0.3) } else o.position.set(-6.5 + slembi(i, 1543) * 4 + 0.15 * Math.sin(t * 0.7 + i), (i % 2 ? 1 : -1) * (2.15 + slembi(i, 1544) * 0.7), 0.2); o.rotation.set(t * 0.5 + i, i, 0) }}><octahedronGeometry args={[0.13, 0]} /></Agnir>}
    <Merki position={[-4.6, -2.5, 0.3]} texti="Frumubolur" flokkur="daufur" />
    <Merki position={[-0.3, -0.75, 0.3]} texti={sima ? 'Sími' : 'Símann út í mænu'} flokkur="daufur" />
    <Merki position={sima ? [3.4, -2.9, 0.3] : [3.6, 3, 0.3]} texti={['Mörg göng í endanum', 'Göngin týna tölunni', 'Færri göng eftir', 'Fá göng í endanum', 'Göngunum fjölgar', 'Mörg göng í endanum'][st]} flokkur="fremst" />
    {!sima && <Merki position={[-3.6, 3, 0.3]} texti={lyf ? 'Lyfið fer inn í frumuna' : 'Taugin er sködduð'} flokkur="" />}
  </group>
}

/* ---------- Taugamótin í mænunni: færri göng, minna kalsíum, minna boðefni ---------- */
const HRM = 0.2, XG = [-1.4, -0.7, 0, 0.7, 1.4], EFTIR = [0, 3], BLM = 30
export function Maenan({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-gabapentin'), e = useLitir(), L = useMjukt(lyf ? 1 : 0, 0.9), T = useTimi(lyf), eb = useVef({ a: '#f0b440', b: '#a8681a', tid: 3, hryf: 0.02, gljai: 0.5 }), en = useVef({ a: '#d58ac0', b: '#6e2f66', tid: 3, hryf: 0.02 }), r = useRef<(THREE.Group | null)[]>([])
  const w = () => (T.current * HRM) % 1, eftir = (i: number) => EFTIR.includes(i)
  /** Blaðra i losnar aðeins við göng sem enn eru í himnunni. */
  const losar = (i: number) => i < 15 && (eftir(i % 5) ? i < 10 : L.current < 0.5)
  const heim = (i: number): P3 => { if (i < 15) return [XG[i % 5] + (i % 2 ? 0.2 : -0.2), 0.95 + Math.floor(i / 5) * 0.36, -0.3 + 0.35 * slembi(i, 1545)]; const a = slembi(i, 1546) * 6.28, d = Math.sqrt(slembi(i, 1547)); return [Math.cos(a) * d * 1.4, 1.95 + Math.sin(a) * d * 0.4, -0.65 + 0.4 * slembi(i, 1548)] }
  useFrame(() => r.current.forEach((o, i) => { if (!o) return; const k = eftir(i) ? 1 : 1 - L.current; o.visible = k > 0.03; o.position.y = lerp(1.1, 0.37, k); o.scale.setScalar(0.105 * k) }))
  return <group position={sima ? [0, 1.5, 0] : [0.9, 0.1, 0]} scale={sima ? 0.6 : 0.95}>
    <Skel pk={FYRRI} a="#d99a6a" b="#7d4a34" /><Skel pk={SEINNI} a="#8a7ac0" b="#43366f" /><Kjarni p={[-0.5, -2.05, -0.8]} r={0.62} />
    {XG.map((x, i) => <group key={x} position={[x, 0.37, 0.2]} rotation={[0, 0, Math.PI]} ref={(o) => { r.current[i] = o }}><Gong g={g} e={e} /></group>)}
    {[-1.05, -0.35, 0.35, 1.05].map((x) => <group key={x} position={[x, -0.66, 0.05]}>{[0, 1, 2, 3].map((k) => <mesh key={k} position={[Math.cos(k * 1.57 + 0.78) * 0.11, 0, Math.sin(k * 1.57 + 0.78) * 0.11]} material={en} raycast={() => null}><capsuleGeometry args={[0.075, 0.26, 10, 16]} /></mesh>)}</group>)}
    {/* Boðið: niður skaddaða taugina og svo áfram eftir þeirri næstu */}
    <Agnir n={42} litur={BOD} ljos={1.4} f={(i, _t, o) => { const k = w() / 0.26; if (k > 1.15) return false; const y = 5.6 - k * 4 + (slembi(i, 1549) - 0.5) * 0.9; if (y < 1.3) return false; const a = slembi(i, 1550) * 6.28, d = (y > 2.9 ? 0.32 : 0.32 + (2.9 - y) * 0.55) * Math.sqrt(slembi(i, 1551)); o.position.set(Math.cos(a) * d, y, Math.sin(a) * d * 0.6 + 0.1); o.scale.setScalar(0.6 * (1 - mjuk(0.9, 1.15, k))) }} />
    <Agnir n={44} litur={BOD} ljos={1.4} f={(i, _t, o) => { const k = (w() - 0.66) / 0.3; if (k < 0 || k > 1 || i > lerp(44, 12, L.current)) return false; const y = -1.1 - k * 4.4 + (slembi(i, 1552) - 0.5) * 0.9, a = slembi(i, 1553) * 6.28, d = (y < -3.6 ? 0.34 : 0.34 + (y + 3.6) * 0.5) * Math.sqrt(slembi(i, 1554)); o.position.set(Math.cos(a) * d, y, Math.sin(a) * d * 0.6 + 0.1); o.scale.setScalar(0.6 * Math.min(1, k * 6, (1 - k) * 5)) }} />
    {/* Kalsíum inn um þau göng sem eru til staðar */}
    <Agnir n={50} litur={CA} ljos={0.35} r={0.06} f={(i, t, o) => { const c = i % 5, x = XG[c], inn = i < 40 && (eftir(c) || L.current < 0.5), a = slembi(i, 1555) * 0.1, k = inn ? mjuk(0.27 + a, 0.46 + a, w()) : 0, hx = x + (slembi(i, 1556) - 0.5) * 0.9, hy = -0.1 + (slembi(i, 1557) - 0.5) * 0.26; o.position.set(lerp(hx, x, Math.sin(k * Math.PI)) + (slembi(i, 1558) - 0.5) * 0.7 * mjuk(0.6, 1, k) + 0.02 * Math.sin(t + i), lerp(hy, 0.75 + slembi(i, 1559) * 0.55, k), 0.42); o.scale.setScalar(1 - mjuk(0.84, 0.94, w()) * (k > 0 ? 1 : 0)) }} />
    <Blodrur n={BLM} e={eb} f={(i, t, o) => { const h = heim(i), u = w(), los = losar(i), k = los ? mjuk(0.42, 0.53, u) : 0; o.position.set(h[0] + 0.03 * Math.sin(t * 1.4 + i), lerp(h[1], 0.46, k), h[2] + k * 0.3); o.scale.setScalar(0.58 * (los ? Math.max(0.001, 1 - mjuk(0.52, 0.58, u) + mjuk(0.86, 0.99, u)) : 1)) }} />
    <Agnir n={15 * 8} litur={GLU} ljos={0.9} r={0.052} f={(i, t, o) => { const b = i >> 3, u = w(); if (!losar(b) || u < 0.53) return false; const k = (u - 0.53) / 0.36; if (k > 1) return false; const h = heim(b); o.position.set(h[0] + (slembi(i, 1560) - 0.5) * (0.2 + k * 0.9), lerp(0.22, -0.42, mjuk(0, 0.45, k)) + 0.05 * Math.sin(t * 5 + i), 0.15 + slembi(i, 1561) * 0.35); o.scale.setScalar(Math.min(1, k * 9, (1 - k) * 4)) }} />
    <Merki position={[1.05, 2.6, 0.2]} hlid={sima ? 18 : 70} texti="Boð frá sködduðu tauginni" flokkur="lina" />
    <Merki position={[-1.4, 0.35, 0.3]} hlid={sima ? -14 : -100} texti={lyf ? 'Færri göng' : 'Kalsíumgöng'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    <Merki position={[1.5, -0.12, 0.4]} hlid={sima ? 14 : 100} texti={lyf ? 'Minna glútamat' : 'Mikið glútamat'} flokkur="lina" />
    <Merki position={[2.1, -2.3, 0.4]} hlid={sima ? 12 : 60} texti={lyf ? 'Veikara verkjaboð' : 'Sterkt verkjaboð'} flokkur="lina" />
  </group>
}
