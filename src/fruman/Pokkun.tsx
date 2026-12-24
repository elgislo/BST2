import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useGler } from '../hormon/Ahrif'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { ferill, jadar, Kyrrt, lok, snuid, Tvilag, umhverfi, utdregid, utlina, type P2 } from './himnuhlutir'

/*
 * Leið próteins frá netkorni og út. Allt er á ferð í einu og skrefin færa aðeins sjónarhornið.
 * Sekkirnir í Golgi-kerfinu verða til vinstra megin, þroskast og leysast upp í bólur hægra megin
 * (Day o.fl. 2013). Ensímin fara til baka í litlum bólum.
 */
export type Stopp = 'er' | 'bola' | 'inn' | 'sekkir' | 'flokkun' | 'ut' | 'himna' | 'leysi'
const sj = (x: number, y: number, d: number, dx = 0.12, dy = 0.1): Horn => ({ a: [x, y - d * 0.05, -0.3], fra: [x + d * dx, y + d * dy, d * 0.98] })
export const PHORN: Record<Stopp | 'allt', Horn> = { er: sj(-6, 0, 11.4), bola: sj(-3.1, 0, 9), inn: sj(-1.4, 0, 9), sekkir: sj(0.2, 0.05, 10.8), flokkun: sj(3.1, -0.35, 11), ut: sj(6, 0.2, 9), himna: sj(5.9, 2.7, 8), leysi: sj(3.9, -2.9, 7.6), allt: sj(0.1, 0, 21) }
const lerp = THREE.MathUtils.lerp, V = (x: number, y: number, z = 0) => new THREE.Vector3(x, y, z)

/* Kornótta netið er ein samfelld himna sem leggst í fellingar. */
const NETLINA = ferill([[-9.4, -2.6], [-9.1, 0], [-8.7, 2.5], [-8.1, 3.35], [-7.5, 2.6], [-7.7, 0.2], [-7.5, -2.3], [-6.9, -3.25], [-6.25, -2.5], [-6.3, 0], [-6.1, 2.2], [-5.6, 2.95], [-5.05, 2.2], [-4.95, 0.2], [-5.2, -2.4]], 320)
const nT = (u: number) => 0.21 + 0.035 * Math.sin(u * 40)
const NET = utlina(NETLINA, nT), sveigja = (x: number, y: number, d: number): P2 => [x + 0.13 * Math.sin(y * 1.4 + d * 1.6) * Math.min(1, d), y + 0.1 * Math.sin(x * 1.7 + d * 1.3) * Math.min(1, d)]
const iNeti = (u: number, o: THREE.Vector3) => { const k = Math.min(0.9999, Math.max(0, u)) * 319, i = Math.floor(k); return o.copy(NETLINA.p[i]).lerp(NETLINA.p[i + 1], k - i) }
/** Útgangar: staðir á hægri hlið netsins þar sem bólur myndast. */
const UTG = [0.8, 0.875, 0.95].map((u) => { const i = Math.round(u * 319); return { u, p: NETLINA.p[i].clone().addScaledVector(NETLINA.n[i], NETLINA.n[i].x > 0 ? 0.24 : -0.24), n: NETLINA.n[i].clone().multiplyScalar(NETLINA.n[i].x > 0 ? 1 : -1) } })
/** Netkorn sem eru að búa til prótein. Þau sitja á brúninni sem snýr að okkur. */
const VIRK = [0.3, 0.37, 0.565, 0.625, 0.7].map((u, j) => { const i = Math.round(u * 319), h = j % 2 ? -1 : 1; return { u, p: NETLINA.p[i], n: NETLINA.n[i].clone().multiplyScalar(h), j } })

/* Golgi-sekkur: flatur diskur með þykkri brún, skorinn í tvennt. */
const NS = 6, DX = 0.66, X0 = -2.05, R = 1.95, P = 9
const sekkur = (() => {
  const t = (r: number) => 0.085 + 0.1 * mjuk(0.72, 1, r), mid = (r: number) => 0.5 * r * r, h: P2[] = [], M = 26
  for (let i = 0; i <= M; i++) { const r = i / M; h.push([mid(r) - t(r), r * R]) }
  for (let i = 1; i < 8; i++) { const w = (i / 8) * Math.PI; h.push([mid(1) - t(1) * Math.cos(w), R + t(1) * Math.sin(w)]) }
  for (let i = M; i >= 0; i--) { const r = i / M; h.push([mid(r) + t(r), r * R]) }
  const heil: P2[] = [...h, ...[...h].reverse().slice(1, -1).map(([x, y]): P2 => [x, -y])]
  return { h, heil, mid }
})()
const skali = (k: number, f: number) => (k === 0 ? mjuk(0.05, 0.95, f) : 1) * (k === NS - 1 ? 1 - mjuk(0.25, 0.95, f) : 1) * (0.92 + 0.08 * Math.sin(((k + f) / NS) * Math.PI))
const LITIR = ['#e8895a', '#f0a24c', '#f4bc4e', '#f2c86a', '#f0a87c', '#e88aa0'].map((x) => new THREE.Color(x))

/* Frumuhimnan */
const HIMNA = ferill([[7.0, -6.4], [7.35, -3.6], [7.5, 0], [7.35, 3.6], [6.95, 6.4]], 300)
const himnuX = (y: number) => 7.5 - 0.013 * y * y, LEYSI = V(4.05, -3.5, -0.2)
const LEIDIR: Record<'ut' | 'himna' | 'leysi', THREE.CatmullRomCurve3> = {
  ut: new THREE.CatmullRomCurve3([V(2.3, 0.2), V(3.4, 0.5), V(5, 0.1), V(himnuX(0.2) - 0.42, 0.2)]), himna: new THREE.CatmullRomCurve3([V(2.3, 1.4), V(3.4, 2.1), V(5, 2.5), V(himnuX(2.9) - 0.42, 2.9)]), leysi: new THREE.CatmullRomCurve3([V(2.3, -1.3), V(2.9, -2), V(3.3, -2.8), V(3.75, -3.2)]),
}
const RT = ['ut', 'himna', 'leysi'] as const, RLIT = { ut: '#ffd28a', himna: '#8fd8ff', leysi: '#a8ec62' }

/* Hvert prótein er níu perlur í hnoðra og allt að fimm sykrur. */
const NB = 9, SY = 5, N_ER = 16, N_BO = 12, N_GO = NS * 7, N_UT = 3 * 2 * 5, NP = N_ER + N_BO + N_GO + N_UT
interface Stada { p: THREE.Vector3; s: number; sykur: number; l: number }
const HN = Array.from({ length: NB }, (_, i) => { const y = 1 - (2 * i + 1) / NB, a = i * 2.4, q = Math.sqrt(1 - y * y); return V(Math.cos(a) * q, y, Math.sin(a) * q).multiplyScalar(0.062) })
const SK = Array.from({ length: SY }, (_, i) => (i === 0 ? V(0.02, 0.115, 0.03) : i === 1 ? V(0.03, 0.175, 0.04) : V([0.0, 0, 0.085, -0.03, 0.12][i], [0, 0, 0.225, 0.235, 0.28][i], 0.05)))
const PLIT = { ut: ['#ff8a5c', '#ffb07a'], himna: ['#5fb8ff', '#a6d8ff'], leysi: ['#b08aff', '#d6c0ff'] }, SLIT = ['#7fe0b0', '#7fe0b0', '#ffe24a', '#ff9ac8', '#c9a8ff']

export default function Pokkun({ stopp, nofn = true }: { stopp: Stopp; nofn?: boolean }) {
  const g = useMemo(() => {
    const kornin: { p: THREE.Vector3; n: THREE.Vector3; s: number }[] = []
    for (let i = 0; i < 620; i++) {
      const k = Math.floor(slembi(i, 1) * NET.length), a = NET[k], b = NET[(k + 1) % NET.length], n = V(b[1] - a[1], a[0] - b[0]).normalize(), d = 0.12 + slembi(i, 2) * 2.1, [x, y] = sveigja(a[0], a[1], d)
      if (UTG.some((u) => Math.hypot(u.p.x - x, u.p.y - y) < 0.5)) continue
      kornin.push({ p: V(x + n.x * 0.06, y + n.y * 0.06, -d), n, s: 0.85 + 0.3 * slembi(i, 3) })
    }
    return { netveggur: utdregid(NET, 2.4, 16, sveigja), netlok: lok(NET), netjadar: jadar(NET, 0.03), kornin, litil: kornin.map((k) => ({ ...k, p: k.p.clone().addScaledVector(k.n, 0.085) })), veggur: snuid(sekkur.h), slok: lok(sekkur.heil), sjadar: jadar(sekkur.heil, 0.03) }
  }, [])
  const efni = useMemo(() => LITIR.map((l) => ({ v: new THREE.MeshPhysicalMaterial({ color: l, roughness: 0.42, clearcoat: 0.45, clearcoatRoughness: 0.35, envMapIntensity: 0.35, side: THREE.DoubleSide }), j: new THREE.MeshPhysicalMaterial({ color: l, roughness: 0.35, clearcoat: 0.5, envMapIntensity: 0.4 }), l: new THREE.MeshBasicMaterial({ color: '#3a1c16', transparent: true, opacity: 0.5, depthWrite: false, side: THREE.DoubleSide }) })), [])
  const t = useRef(20), sekkir = useRef<THREE.Group>(null), hv = useMemo(() => V(0, 0), []), hw = useMemo(() => V(0, 0), []), syndur = useRef<Record<'ut' | 'himna' | 'leysi', number>>({ ut: 1, himna: 1, leysi: 1 })
  const st = useMemo<Stada[]>(() => Array.from({ length: NP }, () => ({ p: V(0, 0), s: 0, sykur: 0, l: 0 })), [])
  const bolur = useMemo(() => Array.from({ length: 3 + 6 }, () => ({ p: V(0, 0), s: 0, hjupur: 0 })), []), br = useRef<(THREE.Mesh | null)[]>([])
  const f = () => (t.current / P) % 1, sx = (k: number) => X0 + (k + f()) * DX
  const TB = 9
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); t.current += dt; const T = t.current, F = f()
    sekkir.current?.children.forEach((m, k) => { const s = Math.max(0.001, skali(k, F)); m.position.x = sx(k); m.scale.set(0.25 + 0.75 * s, s, s); const a = Math.min(NS - 1.001, k + F), i = Math.floor(a); efni[k].v.color.copy(LITIR[i]).lerp(LITIR[Math.min(NS - 1, i + 1)], a - i); efni[k].j.color.copy(efni[k].v.color).multiplyScalar(1.12); m.visible = s > 0.03 })
    for (const r of RT) { const v = stopp === 'ut' || stopp === 'himna' || stopp === 'leysi' ? (stopp === r ? 1 : 0.35) : 1; syndur.current[r] += (v - syndur.current[r]) * Math.min(1, dt * 4) }
    let n = 0
    // Í netinu: fullgerð prótein reka að útgöngunum.
    for (let i = 0; i < N_ER; i++) { const s = st[n++], u = (i / N_ER + T * 0.012) % 1; iNeti(0.32 + u * 0.66, s.p); s.p.z = -0.12 - 0.14 * slembi(i, 4); s.p.x += 0.03 * Math.sin(T * 1.3 + i * 3); s.p.y += 0.03 * Math.cos(T * 1.1 + i); s.s = Math.min(1, u * 12, (1 - u) * 14); s.sykur = 2; s.l = i % 3 }
    // Flutningsbólur frá neti að fremsta sekknum.
    for (let b = 0; b < 3; b++) {
      const u = (T / TB + b / 3) % 1, B = bolur[b], U = UTG[b], vex = mjuk(0, 0.24, u), mark = hw.set(sx(0) - 0.12, [0.85, 0, -0.85][b], 0)
      B.p.copy(U.p).addScaledVector(U.n, 0.32 * vex - 0.12); B.p.lerp(mark, mjuk(0.27, 0.72, u)); B.p.y += 0.1 * Math.sin(u * 9 + b) * mjuk(0.27, 0.4, u) * (1 - mjuk(0.6, 0.72, u)); B.p.z = 0.05; B.s = vex * (1 - mjuk(0.72, 0.84, u)); B.hjupur = mjuk(0.02, 0.16, u) * (1 - mjuk(0.3, 0.44, u))
      for (let i = 0; i < 4; i++) { const s = st[n++], a = i * 1.7 + T * 0.4, q = mjuk(0.02, 0.2, u); iNeti(U.u - 0.012 + 0.008 * i, hv); hv.z = -0.1; s.p.set(B.p.x + Math.cos(a) * 0.12, B.p.y + Math.sin(a) * 0.12, B.p.z + 0.06 * Math.sin(a * 2)); s.p.lerp(hv, 1 - q); const e = mjuk(0.72, 0.86, u); s.s = Math.min(1, u * 14) * (1 - e); s.sykur = 2; s.l = (b + i) % 3 }
    }
    // Í sekkjunum: próteinin fylgja sekknum og sykrurnar breytast á leiðinni.
    for (let k = 0; k < NS; k++) for (let i = 0; i < 7; i++) {
      const s = st[n++], sk = skali(k, F), y = (i - 3) / 3.6, w = T * 0.5 + i * 2 + k; s.p.set(sx(k) + sekkur.mid(Math.abs(y)) * 1, y * R * sk + 0.05 * Math.sin(w), -0.08 - 0.1 * slembi(i, 7) * (1 + Math.sin(w * 0.7)))
      s.l = i % 3; s.s = k === 0 ? mjuk(0.3, 0.8, F) : k === NS - 1 ? 1 - mjuk(0.35, 0.6, F) : 1; s.sykur = lerp(1.6, SY, mjuk(0.6, NS - 1.4, k + F))
    }
    // Frá aftasta sekknum á þrjá staði.
    for (let r = 0; r < 3; r++) for (let q = 0; q < 2; q++) {
      const h = RT[r], u = (F - 0.3 + q + (F < 0.3 ? 2 : 0)) % 2 / 2, B = bolur[3 + r * 2 + q], ny = mjuk(0, 0.09, u), fer = mjuk(0.08, 0.62, u), runn = mjuk(0.62, 0.72, u)
      LEIDIR[h].getPoint(fer, B.p); B.p.x += (1 - fer) * 0 ; B.p.z = 0.05; if (h === 'leysi') B.p.lerp(LEYSI, runn * 0.6); else B.p.x += runn * 0.36
      B.s = ny * (1 - mjuk(0.66, 0.76, u)); B.hjupur = 0
      for (let i = 0; i < 5; i++) {
        const s = st[n++], a = i * 1.257 + T * 0.35, e = mjuk(0.68, 1, u); s.l = r; s.sykur = SY; s.s = ny * (1 - mjuk(0.93, 1, u))
        if (h === 'himna') { // sitja í himnu bólunnar og verða eftir í frumuhimnunni
          s.p.set(B.p.x + Math.cos(a) * 0.29, B.p.y + Math.sin(a) * 0.29, 0.1); if (e > 0) { const y = 2.9 + (i - 2) * lerp(0.16, 0.42, e); s.p.lerp(hv.set(himnuX(y) + 0.02, y, 0.08), mjuk(0.68, 0.76, u)) }
        } else { s.p.set(B.p.x + Math.cos(a) * 0.13, B.p.y + Math.sin(a) * 0.13, 0.05 + 0.08 * Math.sin(a * 2)); if (e > 0) { if (h === 'ut') s.p.add(hv.set(e * (0.7 + slembi(i, 9) * 1.6), e * (slembi(i, 8) - 0.5) * 2.6, 0)); else s.p.lerp(hv.set(LEYSI.x + (slembi(i, 8) - 0.5) * 0.9, LEYSI.y + (slembi(i, 9) - 0.5) * 0.9, 0.1), e) } }
      }
    }
    bolur.forEach((B, i) => { const m = br.current[i]; if (!m) return; m.position.copy(B.p); m.scale.setScalar(Math.max(0.001, B.s)); m.visible = B.s > 0.02 })
  })
  const hud = { er: useGler('#f0a070', 1.8), ut: useGler(RLIT.ut, 1.8), himna: useGler(RLIT.himna, 1.8), leysi: useGler(RLIT.leysi, 1.8) }, leysiglas = useGler('#a8ec62', 1.5), kjarni = useGler('#a08cff', 1.4)
  const bak = useMemo(() => umhverfi('#2a1420', '#0a1a2c', 8.4), [])
  const m = (s: Stopp[], p: [number, number, number], x: string, h = 50) => nofn && s.includes(stopp) && <Merki key={x} position={p} hlid={h} texti={x} flokkur="lina" />
  return (
    <group>
      <mesh position={[0, 0, -3.6]} material={bak}><planeGeometry args={[60, 34]} /></mesh>
      {/* kjarninn sést lengst til vinstri */}
      <mesh position={[-13.4, 0, -1.6]} material={kjarni} renderOrder={2}><sphereGeometry args={[3.7, 64, 48]} /></mesh>
      <mesh geometry={g.netveggur}><meshPhysicalMaterial color="#4f8fd8" roughness={0.45} clearcoat={0.4} envMapIntensity={0.35} side={THREE.DoubleSide} /></mesh><mesh geometry={g.netlok} position={[0, 0, -0.35]}><meshBasicMaterial color="#0e2444" transparent opacity={0.55} depthWrite={false} side={THREE.DoubleSide} /></mesh><mesh geometry={g.netjadar}><meshPhysicalMaterial color="#8fc0ff" roughness={0.35} clearcoat={0.5} envMapIntensity={0.4} /></mesh>
      <Kyrrt stadir={g.kornin} litur="#e8c078"><sphereGeometry args={[0.072, 12, 9]} /></Kyrrt><Kyrrt stadir={g.litil} litur="#d99a4e"><sphereGeometry args={[0.05, 10, 8]} /></Kyrrt>
      {/* netkorn að störfum með mRNA */}
      {VIRK.map(({ p, n, j }) => <group key={j} position={[p.x + n.x * 0.36, p.y + n.y * 0.36, 0.05]} rotation={[0, 0, Math.atan2(n.y, n.x) - Math.PI / 2]}><mesh scale={[1.15, 0.85, 1]}><sphereGeometry args={[0.15, 28, 20]} /><meshPhysicalMaterial color="#f0c878" roughness={0.5} clearcoat={0.3} envMapIntensity={0.3} /></mesh><mesh position={[0, 0.17, 0]} scale={[1.25, 0.6, 1]}><sphereGeometry args={[0.12, 24, 16]} /><meshPhysicalMaterial color="#d98f46" roughness={0.5} clearcoat={0.3} envMapIntensity={0.3} /></mesh></group>)}
      <Agnir n={5 * 18} litur="#ff7a5a" ljos={0.35} f={(i, T, o) => { const { p, n } = VIRK[Math.floor(i / 18)], b = (i % 18) - 9, x = b * 0.062 + ((T * 0.12) % 0.062); o.position.set(p.x + n.x * (0.48 + 0.0016 * b * b) - n.y * x, p.y + n.y * (0.48 + 0.0016 * b * b) + n.x * x, 0.1 + 0.02 * Math.sin(b)); o.scale.setScalar(Math.min(1, (9.5 - Math.abs(b)) / 3)) }}><sphereGeometry args={[0.03, 10, 8]} /></Agnir>
      {/* keðjan lengist inn um himnuna, brotnar saman og rekur burt */}
      <Agnir n={5 * NB * 2} litur="#fff" ljos={0.12} lita={(i, c) => { c.set(PLIT[RT[Math.floor(i / 18) % 3]][i % 2]) }} f={(i, T, o) => {
        const a = Math.floor(i / 18), b = i % 18, { p, n, u } = VIRK[a], q = ((T + 20) / 8 + a * 0.23) % 1, langt = q / 0.6 * 18, saman = mjuk(0.62, 0.74, q)
        if (b > langt) return false
        const d = 0.2 - Math.min(langt - b, 18) * 0.045, sn = Math.min(1, Math.max(0, -d * 2.4)); hv.set(p.x + n.x * Math.max(d, -0.06) + sn * 0.12 * Math.sin(b * 1.1 + T * 1.5), p.y + n.y * Math.max(d, -0.06) - sn * (Math.abs(d) * 0.55) + 0.05 * sn * Math.cos(b * 1.3 + T), -0.05)
        iNeti(u + 0.004 + mjuk(0.7, 1, q) * 0.02, hw); hw.add(HN[b % NB]); hw.z -= 0.08; o.position.copy(hv).lerp(hw, saman); o.scale.setScalar((b >= NB ? 1 - saman : 1) * (1 - mjuk(0.92, 1, q)))
      }}><sphereGeometry args={[0.034, 12, 9]} /></Agnir>
      {/* Golgi-kerfið */}
      <group ref={sekkir}>{efni.map((e, k) => <group key={k}><mesh geometry={g.veggur} material={e.v} /><mesh geometry={g.slok} material={e.l} position={[0, 0, -0.4]} /><mesh geometry={g.sjadar} material={e.j} /></group>)}</group>
      <Agnir n={26} litur="#fff" ljos={0.1} lita={(_, c) => { c.set('#ffd9a8') }} f={(i, T, o) => { const k = i % (NS - 1), u = (T * 0.16 + slembi(i)) % 1, h = i % 2 ? 1 : -1, x = sx(k), y = R * 1.0 * h; o.position.set(x + 0.55 + DX * 0.5 + (0.5 - u) * DX * 1.3, y + h * (0.2 + 0.26 * Math.sin(u * Math.PI)), -0.7 * slembi(i, 3)); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 7) * Math.min(skali(k, f()), skali(k + 1, f()))) }}><sphereGeometry args={[0.075, 16, 12]} /></Agnir>
      {/* himnan og leysikornið */}
      <Tvilag midlina={HIMNA} dypt={2.4} bil={0.17} t={0.14} />
      <mesh position={LEYSI} material={leysiglas} renderOrder={4}><sphereGeometry args={[0.85, 48, 32]} /></mesh>
      <Agnir n={34} litur="#9fdc5a" ljos={0.25} f={(i, T, o) => { const r = 0.7 * Math.cbrt(slembi(i)), a = slembi(i, 1) * 6.28 + T * 0.25, y = 2 * slembi(i, 2) - 1, q = Math.sqrt(1 - y * y); o.position.set(LEYSI.x + Math.cos(a) * q * r, LEYSI.y + y * r, LEYSI.z + Math.sin(a) * q * r) }}><icosahedronGeometry args={[0.055, 1]} /></Agnir>
      {/* bólur */}
      {bolur.map((_, i) => <mesh key={i} ref={(x) => { br.current[i] = x }} material={i < 3 ? hud.er : hud[RT[Math.floor((i - 3) / 2)]]} renderOrder={5}><sphereGeometry args={[0.31, 36, 26]} /></mesh>)}
      <Agnir n={3 * 34} litur="#6fd0c0" ljos={0.15} f={(i, _T, o) => { const B = bolur[Math.floor(i / 34)], k = i % 34; if (B.hjupur < 0.03) return false; const y = 1 - (2 * k + 1) / 34, a = k * 2.4, q = Math.sqrt(1 - y * y); o.position.set(B.p.x + Math.cos(a) * q * 0.335 * B.s, B.p.y + y * 0.335 * B.s, B.p.z + Math.sin(a) * q * 0.335 * B.s); o.rotation.set(a, y * 3, 0); o.scale.setScalar(B.hjupur) }}><icosahedronGeometry args={[0.042, 0]} /></Agnir>
      {/* prótein og sykrur */}
      <Agnir n={NP * NB} litur="#fff" lita={(i, c) => { const s = st[Math.floor(i / NB)], h = RT[s.l]; c.set(PLIT[h][i % 2]).multiplyScalar(syndur.current[h]) }} f={(i, _T, o) => { const s = st[Math.floor(i / NB)]; if (s.s < 0.02) return false; o.position.copy(s.p).addScaledVector(HN[i % NB], s.s); o.scale.setScalar(s.s) }}><sphereGeometry args={[0.04, 10, 8]} /></Agnir>
      <Agnir n={NP * SY} litur="#fff" lita={(i, c) => { c.set(SLIT[i % SY]).multiplyScalar(syndur.current[RT[st[Math.floor(i / SY)].l]]) }} f={(i, _T, o) => { const s = st[Math.floor(i / SY)], k = Math.min(1, Math.max(0, s.sykur - (i % SY))); if (s.s * k < 0.02) return false; o.position.copy(s.p).addScaledVector(SK[i % SY], s.s); o.rotation.set(0.4, i, 0); o.scale.setScalar(s.s * k) }}><icosahedronGeometry args={[0.032, 0]} /></Agnir>
      {m(['er'], [VIRK[4].p.x + VIRK[4].n.x * 0.5, VIRK[4].p.y + 0.1, 0.1], 'Netkorn', VIRK[4].n.x > 0 ? 60 : -60)}{m(['er'], [NETLINA.p[262].x, NETLINA.p[262].y, 0], 'Prótein inni í netinu', 90)}{m(['er'], [-7.75, -1.3, 0], 'mRNA og netkorn sem les það', -40)}
      {m(['bola'], [UTG[1].p.x + 0.2, UTG[1].p.y + 0.3, 0.1], 'Bóla myndast', 60)}{m(['bola', 'inn'], [X0 - 0.1, 1.5, 0], 'Móttökuhlið Golgi-kerfis', stopp === 'inn' ? -50 : 40)}{m(['bola'], [-5.1, 2.2, 0], 'Kornótt frymisnet', -50)}
      {m(['inn'], [X0 + 0.5, -1.75, 0], 'Nýr sekkur verður til', -50)}{m(['sekkir'], [0.6, 2.35, -0.2], 'Ensím send til baka', 50)}{m(['sekkir'], [0.1, 0.55, 0], 'Sykrur breytast', -120)}
      {m(['flokkun'], [2.35, 0.9, 0], 'Losunarhlið Golgi-kerfis', -110)}{m(['flokkun'], [4.6, 0.25, 0.1], 'Til útflutnings', 60)}{m(['flokkun'], [4.4, 2.4, 0.1], 'Í frumuhimnu', 60)}{m(['flokkun'], [3.3, -2.3, 0.1], 'Í leysikorn', 90)}
      {m(['ut'], [8.4, 0.6, 0], 'Utan frumu', 20)}{m(['ut', 'himna'], [himnuX(-1.4), -1.4, 0], 'Frumuhimna', -60)}{m(['himna'], [himnuX(3.3) + 0.05, 3.3, 0.1], 'Himnuprótein', 40)}{m(['leysi'], [LEYSI.x + 0.5, LEYSI.y - 0.4, 0.2], 'Leysikorn', 60)}
    </group>
  )
}
