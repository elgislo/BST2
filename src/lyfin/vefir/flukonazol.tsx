import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import STEROL from '../../data/mork/sterol.json'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Lyfjasameind, type Sameind } from '../Senur'
import type { Senueigindi } from '../sena'
import { lerp, type P3, Skurdur } from './sameiginlegt/grunnur'
import { Fitulag } from './sameiginlegt/himna'

const LYF = '#5cf0b8', LAN = '#ff9430', MET = '#ff5a78'
const D = STEROL as unknown as { lyf: Sameind; lan: Sameind; hem: Sameind; metyl: number; fe: P3 }
/** Sameind flutt þannig að miðjan sé í núlli. */
const midja = (m: Sameind) => [1, 2, 3].map((k) => m.a.reduce((s, a) => s + (a[k] as number), 0) / m.a.length) as P3
const flytja = (m: Sameind, c: P3): Sameind => ({ a: m.a.map((a) => [a[0], a[1] - c[0], a[2] - c[1], a[3] - c[2]] as Sameind['a'][number]), t: m.t })
const LM = midja(D.lan), FM = midja(D.lyf), LAN0 = flytja(D.lan, LM), LYF0 = flytja(D.lyf, FM), MP = LAN0.a[D.metyl].slice(1) as P3
/** Lanósteról án metýlhópsins sem ensímið tekur. */
const SKORID: Sameind = { a: LAN0.a.filter((_, i) => i !== D.metyl), t: LAN0.t.filter((t) => !t.includes(D.metyl)).map(([i, j]) => [i > D.metyl ? i - 1 : i, j > D.metyl ? j - 1 : j]) }
/** Eitt net úr sameind, langi ásinn lóðréttur og súrefnið efst. */
function netid(m: Sameind, r: number) {
  const p = m.a.map((a) => new THREE.Vector3(a[1], a[2], a[3])), o = p[m.a.findIndex((a) => a[0] === 'O')], fjaerst = p.reduce((b, q) => (q.distanceTo(o) > b.distanceTo(o) ? q : b), o), q = new THREE.Quaternion().setFromUnitVectors(o.clone().sub(fjaerst).normalize(), new THREE.Vector3(0, 1, 0)), c = o.clone().add(fjaerst).multiplyScalar(0.5)
  const v = p.map((x) => x.clone().sub(c).applyQuaternion(q)), h = o.distanceTo(fjaerst)
  return mergeGeometries(v.map((x) => new THREE.SphereGeometry(r, 9, 7).translate(x.x, x.y, x.z)))!.scale(1 / h, 1 / h, 1 / h)
}

/* ---------- Ensímið ---------- */
const HRING = 7.5, LEID: P3[] = [[1.75, 0.35, 0.75], [1.05, 1.15, 1.15], [0.35, 1.7, 0.75], [LM[0], LM[1], LM[2] + 0.04]]
export function Ensimid({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-sterol'), T = useTimi(lyf), K = useMjukt(lyf ? 1 : 0, 1.1), en = useVef({ a: '#7d8ad0', b: '#363f7c', tid: 1.8, hryf: 0.04 }), st = useRef<THREE.Group>(null), me = useRef<THREE.Mesh>(null), ly = useRef<THREE.Group>(null), fe = useRef<THREE.MeshStandardMaterial>(null)
  const leid = useMemo(() => new THREE.CatmullRomCurve3(LEID.map((p) => new THREE.Vector3(...p))), [])
  useFrame(() => {
    const t = T.current, u = (t % HRING) / HRING, s = st.current, m = me.current
    if (s && m) {
      // Án lyfs fer sterólið alla leið, missir metýlhópinn og fer til baka. Með lyfi snýr það við í miðri leið.
      const inn = lyf ? 0.5 * mjuk(0.05, 0.34, u) * (1 - mjuk(0.46, 0.8, u)) : mjuk(0.04, 0.34, u) * (1 - mjuk(0.62, 0.92, u)), sn = 1 - mjuk(0.55, 1, inn), k = Math.min(1, u * 14, (1 - u) * 14)
      leid.getPoint(inn, s.position); s.rotation.set(0.9 * sn, -0.5 * sn, (lyf ? 0.6 : 0.9) * sn + (lyf ? 0.12 * Math.sin(t * 5) * mjuk(0.3, 0.36, u) * (1 - mjuk(0.46, 0.52, u)) : 0)); s.scale.setScalar(Math.max(0.001, k))
      const v = lyf ? 0 : mjuk(0.42, 0.64, u); m.position.set(MP[0] - 1.5 * v * v, MP[1] + 1.5 * v, MP[2] + 0.7 * Math.sin(Math.PI * v * 0.7)); m.scale.setScalar(Math.max(0.001, v > 0 ? (1 + 1.1 * Math.min(1, v * 4)) * (1 - mjuk(0.8, 1, v)) : 1))
      if (fe.current) fe.current.emissiveIntensity = lyf ? 0.35 : 0.35 + 1.1 * mjuk(0.34, 0.42, u) * (1 - mjuk(0.46, 0.56, u))
    }
    if (ly.current) { const e = mjuk(0.1, 1.5, t); ly.current.visible = K.current > 0.02; ly.current.position.set(lerp(1.5, FM[0], e), lerp(2.6, FM[1], e), lerp(1.8, FM[2] + 0.03, e)); ly.current.rotation.z = 1.6 * (1 - e); ly.current.scale.setScalar(Math.max(0.001, lyf ? Math.min(1, t * 2) : K.current)) }
  })
  return <group position={sima ? [0.1, -0.1, 0] : [1.15, -2.15, 0]} scale={sima ? 0.72 : 1.42} rotation={[0.08, -0.1, 0]}>
    <mesh geometry={g.mark} material={en} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#c3caee" />
    <Fitulag w={sima ? 5.6 : 9.2} d={1.5} k={1.42} gat={(x, z) => Math.hypot(x + 0.75, z + 0.3) < 0.5} />
    <Lyfjasameind m={D.hem} r={0.042} kol="#d8303c" /><mesh position={D.fe} raycast={() => null}><sphereGeometry args={[0.1, 28, 20]} /><meshStandardMaterial ref={fe} color="#ff6a3a" emissive="#ff4a1a" emissiveIntensity={0.35} roughness={0.35} /></mesh>
    <group ref={st}><Lyfjasameind m={SKORID} r={0.05} kol={LAN} /><mesh ref={me} raycast={() => null}><sphereGeometry args={[0.068, 22, 16]} /><meshStandardMaterial color={MET} emissive={MET} emissiveIntensity={0.55} /></mesh></group>
    <group ref={ly}><Lyfjasameind m={LYF0} r={0.055} kol={LYF} /></group>
    <Merki position={[0.35, 3.35, 0.6]} hlid={sima ? 0 : 50} texti="Ensím sveppsins" flokkur={sima ? '' : 'lina'} />
    <Merki position={[-2.1, 0, 0.2]} texti="Himna" flokkur="daufur" />
    {lyf ? <><Merki position={[FM[0], FM[1], 0.4]} hlid={sima ? -16 : -90} texti="Lyfið situr á járninu" flokkur="lina fremst" /><Merki position={[1.4, 0.95, 1.2]} hlid={sima ? 0 : 30} texti="Kemst ekki að" flokkur="" /></>
      : <><Merki position={D.fe} hlid={sima ? -16 : -90} texti="Járn klippir metýlhóp af" flokkur="lina fremst" /><Merki position={[1.6, 0.75, 1]} hlid={sima ? 0 : 30} texti="Lanósteról" flokkur="daufur" /></>}
  </group>
}

/* ---------- Himna safabólunnar ---------- */
const NST = 150, NH = 90
export function Himnan({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-vatpasi'), K = useMjukt(lyf ? 1 : 0, 0.4), sn = useRef<THREE.Group>(null), fasi = useRef(0), ts = useVef({ a: '#6f8fcf', b: '#2e4680', tid: 1.6, hryf: 0.04 }), tr = useVef({ a: '#4fbf92', b: '#1c6448', tid: 2, hryf: 0.03 })
  const steral = useMemo(() => netid(LAN0, 0.052), []), e1 = useMemo(() => new THREE.MeshStandardMaterial({ color: '#e6bd2c', emissive: '#a07808', emissiveIntensity: 0.12, roughness: 0.45 }), []), e2 = useMemo(() => new THREE.MeshStandardMaterial({ color: LAN, emissive: '#b04a08', emissiveIntensity: 0.3, roughness: 0.45 }), [])
  const w = sima ? 9 : 14, st = useMemo(() => { const u: P3[] = []; for (let i = 0; u.length < NST; i++) { const x = (slembi(i, 1423) - 0.5) * w * 0.98, z = -1.1 * slembi(i, 1424) + 0.16; if (Math.hypot(x - 0.55, z * 0.8) > 1.95) u.push([x, slembi(i, 1425) > 0.5 ? 1 : -1, z]) } return u }, [w])
  useFrame((_, dt) => { fasi.current += Math.min(dt, 0.05) * lerp(1, 0.16, K.current); if (sn.current) sn.current.rotation.y = -fasi.current * 2.1 })
  /** Steról i stendur í himnunni. rett: ergósteról, annars skakkt steról með metýlhóp. */
  const s = (rett: boolean) => (i: number, o: THREE.Object3D, t: number) => {
    const p = st[i], vx = slembi(i, 1426), k = mjuk(vx * 0.8, vx * 0.8 + 0.2, K.current), v = rett ? 1 - k : k; if (v < 0.02 || (rett && i % 9 === 0 && k > 1)) return false
    const h = rett ? 0.06 : 0.5; o.position.set(p[0] + 0.05 * Math.sin(t * 0.5 + i), p[1] * 0.3 + 0.02 * Math.sin(t + i), p[2] + (rett ? 0 : 0.08)); o.rotation.set((slembi(i, 1427) - 0.5) * h, slembi(i, 1428) * 6.28, (p[1] < 0 ? Math.PI : 0) + (slembi(i, 1429) - 0.5) * 2 * h + 0.06 * Math.sin(t * 0.9 + i)); o.scale.setScalar(0.62 * v)
  }
  return <group position={sima ? [0.3, -0.05, 0] : [1.2, -1.55, 0]} scale={sima ? 0.38 : 0.72} rotation={[0.07, -0.08, 0]}>
    <mesh geometry={g.stator} material={ts} raycast={() => null} /><Skurdur g={g.stator_flotur} litur="#b9c8ea" /><group ref={sn}><mesh geometry={g.snudur} material={tr} raycast={() => null} /></group>
    <Fitulag w={w} d={1.3} k={0.95} gat={(x, z) => Math.hypot(x - 0.55, z * 0.8) < 1.75} />
    <Eintok n={NST} geo={steral} efni={e1} f={s(true)} /><Eintok n={NST} geo={steral} efni={e2} f={s(false)} />
    {/* Prótónur fara gegnum snúðinn og safnast í safabóluna */}
    <Agnir n={NH} litur="#ff4a5a" ljos={0.7} r={0.095} f={(i, t, o) => {
      const r = (slembi(i, 1430) + fasi.current * 0.075) % 1, a = slembi(i, 1431) * 6.28
      if (i < 26) { const m = mjuk(0.3, 0.46, r), n = mjuk(0.46, 0.62, r), ut = mjuk(0.62, 1, r); o.position.set(lerp(lerp(lerp(2.6 + 2.4 * slembi(i, 1432), 1.35, mjuk(0, 0.3, r)), 1.1, m), lerp(1.2, 3.6 * Math.cos(a) + 0.6, ut), n), lerp(lerp(lerp(1.3 + 1.2 * slembi(i, 1433), 0.62, mjuk(0, 0.3, r)), 0, m), -0.75 - 1.3 * slembi(i, 1434) * ut, n), 0.75); o.scale.setScalar(Math.min(1, r * 12, (1 - r) * 8)); return }
      if (slembi(i, 1435) < K.current * 0.85) return false
      o.position.set((slembi(i, 1436) - 0.5) * w * 0.95 + 0.25 * Math.sin(t * 0.5 + i), -0.95 - 1.75 * slembi(i, 1437) + 0.1 * Math.cos(t * 0.7 + i), 0.4 * slembi(i, 1438))
    }} />
    <Merki position={[0.9, 5.6, 1]} hlid={sima ? 14 : 70} texti="Prótónudæla" flokkur="lina" />
    <Merki position={[sima ? -2.6 : -4.6, -1.7, 0.6]} texti={lyf ? 'Safabólan súrnar síður' : 'Súrt í safabólunni'} flokkur={lyf ? 'fremst' : ''} />
    <Merki position={[sima ? -3.1 : -4.2, 1.35, 0.4]} texti={lyf ? 'Skökk steról' : 'Ergósteról'} flokkur={lyf ? 'fremst' : ''} />
    {!sima && <Merki position={[0.15, 2.7, 0.8]} hlid={-110} texti={lyf ? 'Snúðurinn hægir á sér' : 'Snúðurinn snýst'} flokkur="lina daufur" />}
  </group>
}

/* ---------- Sveppurinn á slímhúðinni ---------- */
const DALK = 23, RAD = 6, NG = 34, NTH = 9, LID = 13, ND = 6
/** Þráður j vex niður í þekjuna. s er staða eftir honum, 0 til 1. */
const thrad = (j: number, s: number): P3 => { const x = -5.4 + j * 1.32 + (slembi(j, 1439) - 0.5) * 0.5, d = 2.4 + 1.5 * slembi(j, 1440), h = (slembi(j, 1441) - 0.5) * 2.6; return [x + h * s * s + 0.16 * Math.sin(s * 9 + j), 2.05 - d * s, 0.95 + 0.12 * Math.sin(s * 6 + j * 2)] }
export function Sveppurinn({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), T = useTimi(lyf), K = useMjukt(lyf ? 1 : 0, 0.5), b = useNet('blodfrumur'), bandv = useVef({ a: '#b85f6c', b: '#5c2434', tid: 1.6, hryf: 0.05, gljai: 0.25 }), kn = useVef({ a: '#6a48b0', b: '#3a2470', tid: 3, hryf: 0.03, gljai: 0.4 }), nf = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#cbb8ff', transparent: true, opacity: 0.4, roughness: 0.3, clearcoat: 0.7, depthWrite: false }), []), kul = useMemo(() => new THREE.SphereGeometry(0.5, 32, 24), [])
  /** Hve langt þræðirnir ná og hve mikið af sveppnum er farið. Með lyfi stöðvast vöxturinn og svo flagnar sveppurinn af. */
  const vox = (j: number) => { const t = T.current, m = lyf ? 0.62 : lerp(0.45, 1, mjuk(0, 9, t - slembi(j, 1442) * 2)); return m }
  const farid = (i: number) => (lyf ? mjuk(5 + 6 * slembi(i, 1443), 8.5 + 6 * slembi(i, 1443), T.current) : 0)
  const dauf = (i: number, t: number, o: THREE.Object3D, s: number) => { const x = -4.6 + i * 1.9 + 0.5 * Math.sin(t * 0.21 + i * 2), y = lerp(-1.1, 0.95, 0.5 + 0.5 * Math.sin(t * 0.17 + i * 1.9)) + 0.2; o.position.set(x, y, 1.15); o.rotation.set(0.15, 0.1, i + 0.15 * Math.sin(t * 0.4 + i)); o.scale.setScalar(s) }
  return <group position={sima ? [0.15, 0.7, 0] : [0.9, -0.35, 0]} scale={sima ? 0.52 : 0.86}>
    <Agnir n={DALK * RAD * 2} litur="#fff" lita={(i, c) => { c.set(Math.floor(i / DALK) % RAD === 0 ? '#e8a8a4' : '#cf8482').offsetHSL(0, 0, (slembi(i, 1444) - 0.5) * 0.06) }} f={(i, t, o) => {
      const d = i % DALK, l = Math.floor(i / DALK) % RAD, bak = i >= DALK * RAD ? 1 : 0, x = -6.6 + d * 0.6 + (l % 2) * 0.3, fl = l === 0 ? ((slembi(i, 1445) + t * 0.05) % 1) : 0, u = l === 0 && i % 3 === 0 ? mjuk(0.55, 1, fl) : 0
      o.position.set(x + u * 0.5, 1.72 - l * 0.4 + 1.7 * u, 0.55 - bak * 0.7); o.rotation.set(0, 0, u * 1.2); o.scale.set(1, lerp(0.42, 1.05, l / 5), 1).multiplyScalar(1 - u)
    }}><sphereGeometry args={[0.34, 24, 16]} /></Agnir>
    <mesh material={bandv} position={[0, -1.75, -0.35]} raycast={() => null}><boxGeometry args={[13.6, 2.5, 1.5, 40, 12, 6]} /></mesh>
    {/* Kringlóttar gerfrumur. Án lyfs vex hnappur af hverri og losnar. */}
    <Agnir n={NG * 2} litur="#a9bd4a" ljos={0.1} f={(i, t, o) => {
      const j = i % NG, kn_ = i >= NG, v = farid(j), x = -5.7 + (j / NG) * 11.2 + (slembi(j, 1446) - 0.5) * 0.5, y = 2.15 + 0.55 * slembi(j, 1447) + 2.2 * v, z = 0.4 + 0.75 * slembi(j, 1448), a = slembi(j, 1449) * 2.4 + 0.35, f = (slembi(j, 1450) + t * 0.09) % 1, s = kn_ ? lerp(mjuk(0, 0.75, f) * (1 - mjuk(0.92, 1, f)), 0.45, K.current) : 1; if (v > 0.98) return false
      const e = kn_ ? 0.34 + 0.25 * mjuk(0.75, 1, f) * (1 - K.current) : 0; o.position.set(x + Math.cos(a) * e + 0.6 * v, y + Math.sin(a) * e, z); o.rotation.set(0, 0, a - Math.PI / 2 + v * 2); o.scale.set(0.85, 1.12, 0.85).multiplyScalar(Math.max(0.001, s * (kn_ ? 0.8 : 1) * (1 - v)))
    }}><sphereGeometry args={[0.24, 26, 20]} /></Agnir>
    {/* Sveppþræðir úr aflöngum frumum í röð */}
    <Agnir n={NTH * LID} litur="#c0d054" ljos={0.12} f={(i, t, o) => {
      const j = i % NTH, k = Math.floor(i / NTH), s = (k + 0.5) / LID, g = vox(j), v = farid(j + 40), synd = mjuk(0, 1, (g - s) * LID + 0.5); if (synd < 0.02 || v > 0.98) return false
      const p = thrad(j, s), q = thrad(j, s + 0.03); o.position.set(p[0] + 0.02 * Math.sin(t + j), p[1] + 2.4 * v, p[2]); o.rotation.set(0, 0, Math.atan2(q[1] - p[1], q[0] - p[0]) - Math.PI / 2); o.scale.set(1, synd, 1).multiplyScalar(1 - v)
    }}><capsuleGeometry args={[0.115, 0.2, 10, 18]} /></Agnir>
    <Eintok n={ND} geo={b.neutrofill} efni={kn} f={(i, o, t) => dauf(i, t, o, 0.4)} /><Eintok n={ND} geo={kul} efni={nf} rod={5} f={(i, o, t) => { dauf(i, t, o, 1.6); o.scale.y *= 0.92 + 0.06 * Math.sin(t + i) }} />
    {lyf && <Agnir n={80} litur={LYF} ljos={0.5} f={(i, t, o) => { const u = (slembi(i, 1451) + t * 0.06) % 1; o.position.set((slembi(i, 1452) - 0.5) * 12 + 0.12 * Math.sin(t + i), lerp(-2.6, 2.7, u), 1.25); o.rotation.set(t * 0.6 + i, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6) * K.current) }}><octahedronGeometry args={[0.095, 0]} /></Agnir>}
    <Merki position={[-3.4, 3.35, 0.7]} texti={lyf ? 'Hættir að fjölga sér' : 'Candida'} flokkur={lyf ? 'fremst' : ''} />
    <Merki position={[1.55, 0.7, 1.2]} hlid={sima ? 16 : 70} texti={lyf ? 'Þræðirnir hætta að vaxa' : 'Sveppþráður'} flokkur={`lina${lyf ? ' fremst' : ''}`} />
    <Merki position={[-2.7, -0.35, 1.3]} hlid={sima ? 0 : -50} texti="Daufkyrningur" flokkur={sima ? 'daufur' : 'lina daufur'} />
    {!sima && <Merki position={[3.6, 3.1, 0.7]} texti={lyf ? 'Þekjan flagnar með sveppnum' : 'Þekjan flagnar'} flokkur="daufur" />}
  </group>
}
