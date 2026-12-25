import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { ILIKAMA, innan, HVILD, type Stada } from '../../magi/form'
import { Heili, MagiILikama, Skreyja, SKREYJA } from '../../magi/Likami'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Jardlag } from '../../sjukdomar/vefir/sameiginlegt/jardlag'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir, Fljot } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Hlutaeigindi, Senueigindi } from '../sena'
import { type P3, lerp } from './sameiginlegt/grunnur'
import { Kurfa } from './sameiginlegt/kurfa'

const LYF = '#ffb14a', THRAD = '#f2f0a0'

/* ---------- Slímið á bifhárunum, eins og í frumuræktinni ---------- */
const NX = 15, NZ = 3, BR = 0.92, HIMNA = -0.95, NH = 9, VATN = HIMNA + 0.62, X = (i: number) => (i - (NX - 1) / 2) * BR
const BIKAR = (i: number, k: number) => (i * 3 + k * 5) % 7 === 3, BX = Array.from({ length: NX }, (_, i) => i).filter((i) => BIKAR(i, 0)), THR = 34, LIDIR = 26, BREIDD = 13
export function Slimid({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.55), fl = useRef(0), tt = useRef(0)
  const fruma = useMemo(() => new RoundedBoxGeometry(0.88, 2.1, 0.88, 5, 0.14), []), har = useMemo(() => new THREE.CapsuleGeometry(0.022, 0.62, 4, 8).translate(0, 0.33, 0), []), kjarni = useMemo(() => new THREE.SphereGeometry(1, 24, 18), [])
  const vefur = useVef({ a: '#e2958f', b: '#a8545a', tid: 4, hryf: 0.03, gljai: 0.5 }), bikar = useVef({ a: '#c9c06a', b: '#8a8436', tid: 5, hryf: 0.04, gljai: 0.6 }), kj = useVef({ a: '#7a4a98', b: '#4a2468', tid: 4, hryf: 0.03 })
  const e = useMemo(() => ({ har: new THREE.MeshPhysicalMaterial({ color: '#f6c8c0', roughness: 0.4, clearcoat: 0.6 }), vatn: new THREE.MeshPhysicalMaterial({ color: '#7cc8f0', transparent: true, opacity: 0.22, roughness: 0.1, clearcoat: 1, depthWrite: false }), slim: new THREE.MeshPhysicalMaterial({ color: '#c2c860', transparent: true, opacity: 0.4, roughness: 0.2, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide }), ljost: new THREE.Color('#dfe8b0'), seigt: new THREE.Color('#a8a83a') }), [])
  const hradi = () => lerp(0.22, 0.75, L.current), thykkt = () => lerp(1.65, 1.05, L.current)
  useFrame((_, dt) => { const d = Math.min(dt, 0.05); tt.current += d * lerp(3.4, 6, L.current); fl.current += d * hradi(); e.slim.color.copy(e.seigt).lerp(e.ljost, L.current); e.slim.opacity = lerp(0.5, 0.3, L.current) })
  const topp = (x: number, z: number) => VATN + thykkt() * (1 + 0.11 * Math.sin((x - fl.current) * 1.7 + z) + 0.06 * Math.sin((x - fl.current) * 3.9 - z * 1.7))
  const rek = (u: number) => ((((u * BREIDD + fl.current) % BREIDD) + BREIDD) % BREIDD) - BREIDD / 2, jadar = (x: number) => Math.min(1, (x + BREIDD / 2) * 1.6, (BREIDD / 2 - x) * 1.6)
  return <group position={sima ? [0.1, 0.85, 0] : [0.75, 0.05, 0]} rotation={[0.08, -0.1, 0]} scale={sima ? 0.52 : 0.92}>
    {[false, true].map((bi) => <Eintok key={String(bi)} kyrr n={NX * NZ} geo={fruma} efni={bi ? bikar : vefur} f={(n, o) => { const i = n % NX, k = Math.floor(n / NX); if (BIKAR(i, k) !== bi) return false; o.position.set(X(i), HIMNA - 1.05, -0.46 - k * BR) }} />)}
    <Eintok kyrr n={NX} geo={kjarni} efni={kj} f={(i, o) => { o.position.set(X(i), HIMNA - 1.55 + 0.1 * Math.sin(i * 4), -0.1); o.scale.set(0.25, 0.3, 0.14) }} />
    <Eintok n={NX * NZ * NH} geo={har} efni={e.har} f={(n, o) => { const c = n % (NX * NZ), i = c % NX, k = Math.floor(c / NX), j = Math.floor(n / (NX * NZ)); if (BIKAR(i, k)) return false; const x = X(i) - 0.36 + 0.09 * j; o.position.set(x, HIMNA - 0.02, -0.08 - k * BR - 0.27 * (j % 3)); o.rotation.z = -0.55 * Math.sin(tt.current - x * 1.6) - 0.15 }} />
    <Jardlag x0={-6.8} x1={6.8} dypt={2.7} n={30} m={3} topp={() => VATN} botn={() => HIMNA} efni={e.vatn} lykill={() => 1} rod={3} />
    <Jardlag x0={-6.8} x1={6.8} dypt={2.7} n={120} m={12} topp={topp} botn={() => VATN} efni={e.slim} lykill={() => fl.current * 3 + L.current * 11} rod={4} />
    {/* Slímpróteinin eru langir þræðir sem flækjast saman. Færri verða eftir með lyfinu. */}
    <Agnir n={THR * LIDIR} litur={THRAD} ljos={0.12} f={(n, t, o) => {
      const i = Math.floor(n / LIDIR), j = n % LIDIR, eftir = 1 - mjuk(slembi(i, 1251) * 0.8, slembi(i, 1251) * 0.8 + 0.2, L.current * 0.62); if (eftir < 0.02) return false
      const x0 = rek((((i * 13) % THR) + slembi(i, 1247)) / THR), y = (q: number) => 0.2 + 0.6 * slembi(i, 1248) + 0.17 * Math.sin(q * 0.42 + i * 2.1 + t * 0.3) + 0.07 * Math.sin(q * 0.9 + i), xx = (q: number) => x0 + (q - LIDIR / 2) * 0.072 + 0.12 * Math.sin(q * 0.55 + i * 1.3), a = xx(j), b = xx(j + 1), H = topp(a, 0) - VATN
      o.position.set(a, VATN + H * Math.min(0.93, Math.max(0.07, y(j))), 0.1 - 0.4 * slembi(i, 1249) + 0.08 * Math.sin(j * 0.6 + i)); o.rotation.z = Math.atan2(H * (y(j + 1) - y(j)), b - a) - Math.PI / 2; o.scale.setScalar(eftir * Math.max(0, jadar(a)))
    }}><capsuleGeometry args={[0.027, 0.09, 4, 10]} /></Agnir>
    {/* Bikarfrumurnar losa slímprótein úr blöðrum */}
    <Agnir n={BX.length * 14} litur={THRAD} ljos={0.2} f={(n, t, o) => {
      const i = BX[n % BX.length], j = Math.floor(n / BX.length), u = (slembi(n, 1250) + t * 0.1) % 1
      if (j < 8) { if (j >= lerp(8, 4, L.current)) return false; o.position.set(X(i) + 0.26 * Math.sin(j * 2.4), HIMNA - 0.28 - 0.1 * j, 0.03); o.scale.setScalar(1.05); return }
      if (j - 8 >= lerp(6, 2, L.current)) return false; o.position.set(X(i) + 0.12 * Math.sin(j * 3), lerp(HIMNA - 0.2, VATN + 0.25, u), 0.08); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 5) * 0.8)
    }}><sphereGeometry args={[0.1, 18, 14]} /></Agnir>
    {/* Ryk sem situr í slíminu og berst með því */}
    <Agnir n={30} litur="#6a5a4a" ljos={0} f={(i, _t, o) => { const x = rek(slembi(i, 1252)); o.position.set(x, lerp(VATN, topp(x, 0), 0.15 + 0.7 * slembi(i, 1253)), 0.14 - 0.4 * slembi(i, 1254)); o.rotation.set(i, i * 2, 0); o.scale.setScalar(Math.max(0, jadar(x)) * (0.7 + 0.7 * slembi(i, 1255))) }}><icosahedronGeometry args={[0.075, 0]} /></Agnir>
    {lyf && <Agnir n={34} litur={LYF} ljos={0.45} f={(i, t, o) => { const u = (slembi(i, 1256) + t * 0.07) % 1; o.position.set(-6 + 12 * slembi(i, 1257), lerp(HIMNA - 2.3, HIMNA - 0.35, u), 0.08); o.rotation.set(t + i, i, 0); o.scale.setScalar(L.current * Math.min(1, u * 6, (1 - u) * 5)) }}><octahedronGeometry args={[0.075, 0]} /></Agnir>}
    <Merki position={[1.2, VATN + (lyf ? 1.05 : 1.65) + 0.55, 0.3]} texti={lyf ? 'Slímið er þynnra og berst hraðar' : 'Seigt slím berst hægt'} flokkur={lyf ? 'fremst' : ''} />
    <Merki position={[X(BX[1]), sima ? HIMNA - 1.5 : HIMNA - 0.9, 0.4]} hlid={0} texti="Bikarfruma" flokkur="daufur" />
    {!sima && <><Merki position={[4.6, HIMNA + 0.3, 0.3]} texti="Bifhár" flokkur="daufur" /><Merki position={[-3.4, VATN + 0.8, 0.4]} texti="Slímprótein" flokkur="daufur" /></>}
  </group>
}

/* ---------- Tilgátan um viðbragð úr maganum ---------- */
const upp = SKREYJA.map((p) => [...p].reverse())
const NID: P3[][] = [[[-0.07, 6.32, -0.2], [-0.2, 5.8, -0.16], [-0.26, 5.2, -0.02], [-0.18, 4.6, 0.06], [-0.3, 4.32, 0.06], [-0.62, 4.05, 0.05], [-0.85, 3.7, 0.05]], [[0.07, 6.32, -0.2], [0.2, 5.8, -0.16], [0.26, 5.2, -0.02], [0.2, 4.6, 0.06], [0.34, 4.3, 0.06], [0.62, 4, 0.05], [0.85, 3.65, 0.05]]]
const V = new THREE.Vector3(), B = new THREE.Vector3(...ILIKAMA.position), STADA: Stada = { ...HVILD, fylling: 0.35 }
export function Vidbragdid({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), l = useNet('loft'), T = useTimi(lyf), L = useMjukt(lyf ? 1 : 0, 0.8)
  const brjosk = useVef({ a: '#d98f93', b: '#7a3a44', tid: 3, hryf: 0.015, gljai: 0.4 }), g = useMemo(() => NID.map((p) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q))), 70, 0.02, 10)), [])
  const m = useMemo(() => ({ lunga: new THREE.MeshPhysicalMaterial({ color: '#e08a90', transparent: true, opacity: 0.16, roughness: 0.4, depthWrite: false }), t: new THREE.MeshStandardMaterial({ color: '#2f7f98', roughness: 0.6 }) }), [])
  const fasi = (a: number) => (lyf ? mjuk(a, a + 0.8, T.current) : 0)
  return <group position={sima ? [0.05, 1.2, 0] : [0.7, 0.55, 0]} scale={sima ? 0.58 : 0.8}><group position={[0, -4.85, 0]}>
    <Heili birta={0.12} stofn={lyf ? 0.35 : 0.04} /><Skreyja ljos={lyf ? 0.35 : 0.04} /><MagiILikama stada={() => STADA} birta={0.42} />
    {['barki', 'adalberkjaH', 'adalberkjaV', 'bladberkjur', 'geiraberkjur'].map((k) => l[k] && <mesh key={k} geometry={l[k]} material={brjosk} raycast={() => null} />)}
    {l.berklingar && <mesh geometry={l.berklingar} material={m.lunga} raycast={() => null} renderOrder={2} />}
    {g.map((x, i) => <mesh key={i} geometry={x} material={m.t} raycast={() => null} />)}
    {/* Lyfið í maganum */}
    <Agnir n={46} litur={LYF} ljos={0.5} f={(i, t, o) => { if (L.current < 0.02) return false; innan(0.16 + slembi(i, 1258) * 0.6, slembi(i, 1259) * 6.283 + t * 0.12, 0.85 * Math.sqrt(slembi(i, 1260)), STADA, o.position); o.position.multiplyScalar(ILIKAMA.scale).add(B); o.rotation.set(t + i, i, 0); o.scale.setScalar(L.current) }}><octahedronGeometry args={[0.03, 0]} /></Agnir>
    {upp.map((p, i) => <Fljot key={`u${i}`} leid={p} n={34} litur="#ffe27a" magn={() => fasi(0.8)} r={0.034} ljos={1} dreif={0.012} hradi={0.32} />)}
    {NID.map((p, i) => <Fljot key={`n${i}`} leid={p} n={26} litur="#6fe0ff" magn={() => fasi(2.4)} r={0.034} ljos={1} dreif={0.012} hradi={0.32} />)}
    {/* Vatn sem bætist við slímið í berkjunum */}
    <Agnir n={70} litur="#7ad0ff" ljos={0.5} f={(i, t, o) => { const k = fasi(3.8); if (slembi(i, 1261) > 0.12 + 0.88 * k) return false; const s = i % 2 ? 1 : -1, u = (slembi(i, 1262) + t * 0.22) % 1, w = 0.35 + 0.65 * slembi(i, 1263); V.set(s * lerp(0.22, 0.95, w), lerp(4.4, 3.55, w), 0.1); o.position.set(V.x + 0.13 * (slembi(i, 1264) - 0.5), V.y + 0.2 * (slembi(i, 1265) - 0.5) + 0.12 * u, V.z + 0.16 * slembi(i, 1266)); o.scale.setScalar(Math.min(1, u * 5, (1 - u) * 4)) }}><sphereGeometry args={[0.032, 14, 10]} /></Agnir>
    <Merki position={[0.45, 2.55, 0.5]} hlid={sima ? 40 : 70} texti={lyf ? 'Lyfið ertir magann' : 'Magi'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    <Merki position={[0.23, 5.35, 0.04]} hlid={sima ? 40 : 80} texti="Flökkutaug" flokkur="lina daufur" />
    <Merki position={[-0.07, 6.35, -0.15]} hlid={sima ? -40 : -80} texti="Mænukylfa" flokkur="lina daufur" />
    <Merki position={[-0.75, 3.85, 0.25]} hlid={sima ? -22 : -80} texti={lyf ? 'Meira vatn í slímið?' : 'Berkjur'} flokkur={lyf ? 'lina fremst' : 'lina'} />
  </group></group>
}

/* ---------- Prófið: geislamerktar agnir í lungum. 100 agnir á mynd og jafnmargar fara og í rannsókninni (12 og 11). ---------- */
const N = 100, LOTA = 9
export function Hreinsun({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), l = useNet('loft'), T = useTimi(lyf), fj = lyf ? 11 : 12
  const brjosk = useVef({ a: '#a8707a', b: '#5c2f3a', tid: 3, hryf: 0.015, gljai: 0.3 }), lunga = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#7f8fb8', transparent: true, opacity: 0.2, roughness: 0.4, depthWrite: false }), [])
  /** Agnirnar sitja á berkjuveggjum. Punktarnir eru teknir úr líkaninu sjálfu. */
  const stadir = useMemo(() => { const p = l.geiraberkjur.attributes.position, n = p.count; return Array.from({ length: N }, (_, i) => { const k = Math.floor(slembi(i, 1267) * n); return new THREE.Vector3(p.getX(k), p.getY(k), p.getZ(k)) }) }, [l])
  const leidir = useMemo(() => stadir.slice(0, 12).map((p) => { const s = Math.sign(p.x) || 1; return new THREE.CatmullRomCurve3([p, new THREE.Vector3(lerp(p.x, s * 0.3, 0.55), lerp(p.y, 4.25, 0.6), lerp(p.z, 0.05, 0.6)), new THREE.Vector3(s * 0.12, 4.38, 0.06), new THREE.Vector3(0.03, 4.75, 0.1), new THREE.Vector3(0.01, 5.5, 0.18), new THREE.Vector3(0, 6.05, 0.2)]) }), [stadir])
  return <group position={sima ? [0.02, 0.85, 0] : [0.75, 0.15, 0]} scale={sima ? 0.85 : 1.3}><group position={[0, -4.3, 0]}>
    {['barki', 'adalberkjaH', 'adalberkjaV', 'bladberkjur', 'geiraberkjur'].map((k) => l[k] && <mesh key={k} geometry={l[k]} material={brjosk} raycast={() => null} />)}
    {l.berklingar && <mesh geometry={l.berklingar} material={lunga} raycast={() => null} renderOrder={2} />}
    <Agnir n={N} litur="#fff" ljos={0.75} lita={(i, c) => { c.set(i < fj ? '#8affc0' : '#ffd24a') }} f={(i, t, o) => {
      if (i >= fj) { const p = stadir[i]; o.position.set(p.x, p.y + 0.01 * Math.sin(t + i), p.z + 0.03); return }
      const u = Math.min(1, Math.max(0, ((T.current % LOTA) - 0.8 - slembi(i, 1268) * 3) / 3.6)); leidir[i].getPointAt(u, o.position); o.scale.setScalar(1.25 * Math.min(1, (1 - u) * 6))
    }}><sphereGeometry args={[0.033, 16, 12]} /></Agnir>
    <Merki position={sima ? [0.1, 5, 0.2] : [0.02, 5.55, 0.2]} hlid={sima ? 30 : 80} texti={lyf ? '11 af 100 hreinsuðust' : '12 af 100 hreinsuðust'} flokkur="lina fremst" />
    <Merki position={[-0.95, 3.35, 0.35]} hlid={sima ? -16 : -60} texti="Hinar sitja eftir" flokkur="lina daufur" />
  </group></group>
}

/* Venjuleg tafla: hámark eftir 1,7 klst. og helmingunartími 0,86 klst. Forðatafla: annað lagið losnar strax og hitt á 12 tímum. */
const KE = Math.LN2 / 0.86, NV = KE * 1.69, F = (t: number) => (t <= 0 ? 0 : (t / 1.69) ** NV * Math.exp(NV - KE * t))
const FORDI = (t: number) => (t <= 0 ? 0 : 0.26 * F(t) + 0.4 * (1 - Math.exp(-t / 1.1)) * (1 - 0.94 * mjuk(7.5, 13.5, t)))
export const Dagur = ({ gildi: v }: Hlutaeigindi) => <Kurfa v={v} max={15.5} linur={[{ f: (t) => 0.95 * F(t), litur: LYF, nafn: 'Venjuleg tafla' }, { f: (t) => FORDI(t) + FORDI(t - 12), litur: '#8ad0f0', nafn: 'Forðatafla' }]} mork={[[12, '20:00']]} lysing="Venjuleg tafla nær hámarki eftir tæpa tvo tíma og er horfin eftir átta tíma. Forðatafla heldur jafnara magni í tólf tíma" vinstri="8:00" haegri="23:30" />
