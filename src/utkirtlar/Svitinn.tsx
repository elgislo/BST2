import { Suspense, useMemo, useRef, useState, type MutableRefObject, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Sneid } from '../hudin/Sneid'
import { Aed, Hluti, ror, Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useMjukt, useNet, type P3 } from '../sjukdomar/Senur'
import { Agnir, Fljot } from '../svid/Agnir'
import { Leiksvid, mjuk, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { vefjaefni } from '../svid/vefur'
import { MJO } from './Likon'
import { Maelar } from './Maelar'
import { HLUTFALL, LEID, LENGD, U_GANGUR, U_HUD, U_OPNAST, YFIRB, yfirbord } from './svitaleid'

type Syn = 'likaminn' | 'kirtillinn' | 'gerdir'
const NA = '#ffd24a', CL = '#6fe08a', VATN = '#7fd0ff'

/* ---------- Líkaminn svitnar ---------- */
type Adstada = 'hvild' | 'hiti' | 'rakt' | 'kvidi' | 'atropin'
/** alls er sviti um allan líkamann, stadir í lófum, iljum og handarkrikum, gufa er hve vel hann gufar upp og heit er litur húðarinnar. */
const ADST: Record<Adstada, { n: string; h: string; x: string; b: string; alls: number; stadir: number; gufa: number; heit: number; m: [string, string] }> = {
  hvild: { n: 'Hvíld', h: 'Kirtlarnir seytla', x: 'Í húðinni eru þrjár til fjórar milljónir svitakirtla. Flestir þeirra eru fráseytnir og losa saman um 600 ml á dag.', b: '99, 100', alls: 0.1, stadir: 0.16, gufa: 1, heit: 0, m: ['um 0,6 l á dag', 'lítil'] },
  hiti: { n: 'Hiti', h: 'Sviti um allan líkamann', x: 'Undirstúkan nemur að líkaminn er of heitur og sendir boð með driftaugum út í húðina. Hækki kjarnahitinn um eina gráðu yfir 37 °C getur svitinn fjarlægt tífalt meiri varma en líkaminn myndar í hvíld.', b: 'Gu 870, 872', alls: 1, stadir: 1, gufa: 1, heit: 1, m: ['allt að 1 l á klst.', 'mikil'] },
  rakt: { n: 'Rakt loft', h: 'Svitinn rennur en kælir lítið', x: 'Sviti kælir aðeins þegar hann gufar upp. Sé loftið mettað af raka rennur hann bara af húðinni og líkamshitinn hækkar ef lofthitinn fer yfir um 34 °C. Í þurru lofti á hreyfingu þolir fólk 54 °C í nokkrar klukkustundir.', b: 'Gu 876', alls: 1, stadir: 1, gufa: 0.04, heit: 1.35, m: ['mikill', 'nær engin'] },
  kvidi: { n: 'Kvíði', h: 'Lófar, iljar og handarkrikar fyrst', x: 'Kaldur sviti kemur af tilfinningum en ekki hita. Hann sprettur fyrst fram í lófum, á iljum og í handarkrikum og síðan víðar. Hér taka toppseytnu kirtlarnir líka þátt.', b: '100', alls: 0.12, stadir: 1, gufa: 0.7, heit: -0.4, m: ['mest á þremur stöðum', 'dálítil'] },
  atropin: { n: 'Hiti og atrópín', h: 'Húðin verður heit og þurr', x: 'Driftaugarnar til svitakirtlanna losa asetýlkólín, en flestar aðrar driftaugar losa noradrenalín. Atrópín sest á viðtakana á kirtlunum svo boðin komast ekki að. Í miklum hita getur líkamshitinn þá hækkað.', b: 'GG 229, 230; Gu 731', alls: 0, stadir: 0, gufa: 1, heit: 1.6, m: ['næstum enginn', 'engin'] },
}
interface Dropi { leid: Float32Array; n: THREE.Vector3; ser: boolean; /** Á ilinni, þar sem ekkert getur runnið. */ il: boolean; z: number }
const SKREF = 14
/** Dreifir dropum á húðina eftir flatarmáli, þéttar á enni, í lófum og á iljum, og finnur leiðina sem hver þeirra rennur niður. */
function dreifa(g: THREE.BufferGeometry, fj: number): Dropi[] {
  const P = g.attributes.position, N = g.attributes.normal, I = g.index!, a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), nT = I.count / 3, W = new Float64Array(nT), ser = new Uint8Array(nT); let alls = 0
  for (let t = 0; t < nT; t++) {
    const [i, j, k] = [0, 1, 2].map((q) => I.getX(t * 3 + q)); a.fromBufferAttribute(P, i); b.fromBufferAttribute(P, j); c.fromBufferAttribute(P, k)
    const x = Math.abs(a.x + b.x + c.x) / 3, y = (a.y + b.y + c.y) / 3, z = (a.z + b.z + c.z) / 3, ny = N.getY(i), lofi = x > 2.1 && y < -1 && y > -3 && N.getZ(i) > 0.25, il = y < -8.75 && ny < -0.5, kriki = x > 1.35 && x < 2.05 && y > 1.5 && y < 3 && ny < -0.15, enni = y > 6.95 && y < 7.6 && z > 0.35
    const fl = b.sub(a).cross(c.sub(a)).length() / 2; ser[t] = il ? 2 : lofi || kriki ? 1 : 0; alls += fl * (lofi || kriki ? 9 : il ? 5 : enni ? 5 : 1); W[t] = alls
  }
  const R = 0.16, G = new Map<string, number[]>(), ly = (x: number, y: number, z: number) => `${Math.floor(x / R)},${Math.floor(y / R)},${Math.floor(z / R)}`
  for (let i = 0; i < P.count; i++) { const k = ly(P.getX(i), P.getY(i), P.getZ(i)); const l = G.get(k); if (l) l.push(i); else G.set(k, [i]) }
  const naest = (p: THREE.Vector3) => { let m = 1e9, u = -1; for (let x = -1; x < 2; x++) for (let y = -1; y < 2; y++) for (let z = -1; z < 2; z++) for (const i of G.get(ly(p.x + x * R, p.y + y * R, p.z + z * R)) ?? []) { const d = (P.getX(i) - p.x) ** 2 + (P.getY(i) - p.y) ** 2 * 3 + (P.getZ(i) - p.z) ** 2; if (d < m) { m = d; u = i } } return u }
  return Array.from({ length: fj }, (_, q) => {
    const w = ((q + slembi(q, 1)) / fj) * alls; let lo = 0, hi = nT - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (W[m] < w) lo = m + 1; else hi = m }
    const [i, j, k] = [0, 1, 2].map((r) => I.getX(lo * 3 + r)); let u = slembi(q, 2), v = slembi(q, 3); if (u + v > 1) { u = 1 - u; v = 1 - v }
    const p = a.fromBufferAttribute(P, i).multiplyScalar(1 - u - v).addScaledVector(b.fromBufferAttribute(P, j), u).addScaledVector(c.fromBufferAttribute(P, k), v).clone(), n = new THREE.Vector3().fromBufferAttribute(N, i), leid = new Float32Array(SKREF * 3), s = p.clone()
    for (let r = 0; r < SKREF; r++) { leid.set([s.x, s.y, s.z], r * 3); const y = s.y - 0.13, e = naest(new THREE.Vector3(s.x, y, s.z)); if (e < 0 || P.getY(e) > s.y) { s.y -= 0.22; continue } s.set(s.x + (P.getX(e) - s.x) * 0.55, y, s.z + (P.getZ(e) - s.z) * 0.75) }
    return { leid, n, ser: !!ser[lo], il: ser[lo] === 2, z: slembi(q, 5) }
  })
}
interface Stada { sviti: number; stadir: number; gufa: number }
function Likaminn({ a, st }: { a: Adstada; st: MutableRefObject<Stada> }) {
  const g = useNet('likami').hud, d = ADST[a], D = useMemo(() => dreifa(g, MJO ? 900 : 1500), [g]), heit = useMjukt(d.heit, 0.9), fasi = useRef(0), m = useMemo(() => vefjaefni({ a: '#b8866e', b: '#96644e', tid: 0.9, hryf: 0.012, gljai: 0.25 }), []), k = useMemo(() => ({ a: new THREE.Color('#b8866e'), h: new THREE.Color('#d8604c'), f: new THREE.Color('#a89284') }), [])
  useFrame((_, dt0) => { const dt = Math.min(dt0, 0.05), s = st.current; s.sviti += (d.alls - s.sviti) * dt * 0.9; s.stadir += (d.stadir - s.stadir) * dt * 1.3; s.gufa += (d.gufa - s.gufa) * dt * 1.2; fasi.current += dt; m.color.copy(k.a).lerp(heit.current > 0 ? k.h : k.f, Math.min(1, Math.abs(heit.current) * 0.5)); m.clearcoat = 0.2 + 0.7 * s.sviti })
  const magn = (q: Dropi) => mjuk(q.z * 0.85, q.z * 0.85 + 0.18, q.ser ? st.current.stadir : st.current.sviti)
  return <group>
    <mesh geometry={g} material={m} raycast={() => null} />
    <Agnir n={D.length} litur="#b8e6fa" ljos={0.12} f={(i, t, o) => {
      const q = D[i], v = magn(q); if (v < 0.02) return false
      const rennur = 1 - st.current.gufa, u = (slembi(i, 7) + t * (0.05 + 0.05 * slembi(i, 8))) % 1, r = u * (SKREF - 1.01) * rennur * (q.il ? 0 : slembi(i, 9) < 0.7 ? 1 : 0.12), e = Math.floor(r), f = r - e, L = q.leid
      o.position.set(L[e * 3] + (L[e * 3 + 3] - L[e * 3]) * f, L[e * 3 + 1] + (L[e * 3 + 4] - L[e * 3 + 1]) * f, L[e * 3 + 2] + (L[e * 3 + 5] - L[e * 3 + 2]) * f).addScaledVector(q.n, 0.012)
      const vex = mjuk(0, 0.35, u) * (1 - mjuk(0.8, 1, u)), s = v * vex * (0.55 + 0.6 * slembi(i, 4)) * (1 - 0.12 * rennur); o.scale.set(s, s * (1 + 0.5 * rennur), s)
    }}><sphereGeometry args={[MJO ? 0.075 : 0.058, 12, 9]} /></Agnir>
    <Agnir n={420} litur="#d8f2ff" ljos={0.7} gegn={0.3} f={(i, t, o) => {
      const q = D[(i * 7) % D.length], v = magn(q) * st.current.gufa; if (v < 0.05 || q.il || (!q.ser && st.current.sviti < 0.05)) return false
      const u = (slembi(i, 11) + t * (0.2 + 0.1 * slembi(i, 12))) % 1; o.position.set(q.leid[0], q.leid[1], q.leid[2]).addScaledVector(q.n, 0.1 + u * 0.75); o.position.y += u * u * 1.5; o.position.x += 0.12 * Math.sin(t * 1.5 + i); o.scale.setScalar(v * mjuk(0, 0.15, u) * (1 - u) * (0.7 + u))
    }}><sphereGeometry args={[0.085, 10, 8]} /></Agnir>
    {a === 'kvidi' && <><Merki position={[-1.7, 2.3, 0.3]} hlid={-110} texti="Handarkrikar" flokkur="lina" /><Merki position={[2.7, -1.6, 0.5]} hlid={70} texti="Lófar" flokkur="lina" /><Merki position={[1, -9.1, 0.6]} hlid={90} texti="Iljar" flokkur="lina" /></>}
    {a === 'hiti' && !MJO && <Merki position={[0.35, 7.2, 0.8]} hlid={90} texti="Undirstúka" flokkur="lina" />}
  </group>
}

/* ---------- Inni í kirtlinum ---------- */
type Hamur = 'venja' | 'vanur' | 'slimseigja'
const FERILL = new THREE.CatmullRomCurve3(LEID.map((p) => new THREE.Vector3(...p)))
/** Punktar með jöfnu bili eftir miðlínunni. */
const PN = 900, PKT = (() => { const u: THREE.Vector3[] = []; let j = 0; for (let i = 0; i <= PN; i++) { const h = i / PN; while (j < HLUTFALL.length - 2 && HLUTFALL[j + 1] < h) j++; const t = (h - HLUTFALL[j]) / (HLUTFALL[j + 1] - HLUTFALL[j]); u.push(FERILL.getPoint((j + t) / (LEID.length - 1))) } return u })()
const stadur = (u: number, o: THREE.Vector3) => { const k = Math.min(PN - 0.001, Math.max(0, u * PN)), i = Math.floor(k); return o.copy(PKT[i]).lerp(PKT[i + 1], k - i) }
/** Hlutfall salts sem verður eftir í svitanum. s er 0 við hægan svita og 1 við mikinn. */
const eftir = (s: number, h: Hamur) => (h === 'slimseigja' ? 0.72 + 0.16 * s : (0.035 + 0.35 * s) * (h === 'vanur' ? 0.4 : 1))
const vatnEftir = (s: number) => 0.3 + 0.62 * s
/** Natríum, klóríð og vatn: inn um vegg hnykilsins, eftir rörinu og ýmist til baka um vegg gangsins eða út á húðina. */
function Vokvinn({ s, h }: { s: number; h: Hamur }) {
  const S = useMjukt(s, 1.3), E = useMjukt(eftir(s, h), 1.3), f = useRef(0), v = useMemo(() => ({ p: new THREE.Vector3(), q: new THREE.Vector3() }), []), lit = useMemo(() => [NA, CL, VATN].map((c) => new THREE.Color(c)), []), n = 330
  useFrame((_, dt) => { f.current += Math.min(dt, 0.05) * (0.7 + 4.4 * S.current * (h === 'vanur' ? 1.45 : 1)) })
  return <Agnir n={n} litur="#fff" ljos={0.5} lita={(i, c) => { c.copy(lit[i % 3]) }} f={(i, t, o) => {
    const T = i % 3, u0 = U_GANGUR - (U_GANGUR - U_OPNAST - 0.04) * slembi(i, 1) ** 1.5, vegur = (1.04 - u0) * LENGD + 1.2, l = (slembi(i, 2) * vegur + f.current * (0.85 + 0.3 * slembi(i, 3))) % vegur, u = u0 + l / LENGD, w = slembi(i, 4) * 6.283 + 0.3 * Math.sin(t + i), r = 0.2 * Math.sqrt(slembi(i, 5))
    if (slembi(i, 6) > 0.4 + 0.6 * S.current || u > 1) return false
    stadur(u, v.p); o.position.set(v.p.x + Math.cos(w) * r, v.p.y + Math.sin(w) * r * (u > U_GANGUR ? 0.4 : 1), v.p.z + 0.04 + 0.1 * slembi(i, 7)); let st = 1
    const inn = l / 0.9; if (inn < 1) { v.q.set(Math.cos(w), Math.sin(w), -0.3); o.position.addScaledVector(v.q, (1 - inn) * 0.75); st = inn }
    if (slembi(i, 8) > (T < 2 ? E.current : vatnEftir(S.current))) { const ut = U_GANGUR + (U_HUD - U_GANGUR) * (0.12 + 0.75 * slembi(i, 9)), d = ((u - ut) * LENGD) / (0.5 + 0.5 * S.current); if (d > 1) return false; if (d > 0) { o.position.x += d * (0.75 + v.p.x * -1); o.position.z += d * 0.1; stadur(ut, v.q); o.position.y = o.position.y * (1 - d) + (v.q.y - 0.1 * d) * d; st = 1 - mjuk(0.75, 1, d) } }
    o.scale.setScalar(st * (T === 2 ? 0.062 : 0.078))
  }}><sphereGeometry args={[1, 14, 10]} /></Agnir>
}
/** Kjarnar í veggnum, þar sem skurðurinn opnar hann. */
function Kjarnar() {
  const K = useMemo(() => { const u: [THREE.Vector3, number][] = [], T = new THREE.Vector3(), Z = new THREE.Vector3(0, 0, 1); for (let l = (U_OPNAST + 0.06) * LENGD; l < U_HUD * LENGD; l += 0.4) for (const e of [-1, 1]) { const h = (l + (e > 0 ? 0.2 : 0)) / LENGD, p = stadur(h, new THREE.Vector3()), q = stadur(h + 0.004, new THREE.Vector3()); T.copy(q).sub(p).normalize(); const hl = new THREE.Vector3().crossVectors(T, Z); if (hl.length() < 0.35) continue; hl.normalize(); u.push([p.addScaledVector(hl, e * 0.445).add(new THREE.Vector3(0, 0, 0.075)), Math.atan2(T.y, T.x)]) } return u }, [])
  return <Agnir n={K.length} litur="#4e3a8a" ljos={0.12} f={(i, _t, o) => { o.position.copy(K[i][0]); o.rotation.z = K[i][1]; o.scale.set(0.105, 0.075, 0.05) }}><sphereGeometry args={[1, 14, 10]} /></Agnir>
}
const TAUG: P3[] = [[-6.2, -3.6, -0.6], [-5, -3.3, 0.2], [-4, -2.2, 0.9], [-3.3, -1.1, 1.5], [-2.7, -0.4, 1.9]], TAUG2: P3[] = [[-4, -2.2, 0.9], [-3.4, -2.6, 1.6], [-2.6, -2.9, 2.1]]
const HAR: P3[] = [[6, -3.9, -1.2], [4.4, -3.6, -0.6], [3.2, -2.6, 0.4], [2.75, -1, 0.7], [2.9, 0.8, 0.3], [2, 2.6, -0.2], [1.25, 3.6, 0], [1.2, 4.6, 0], [2, 5, -0.2], [3.4, 4.4, -0.6], [4.6, 3.2, -1], [6, 2.7, -1.4]]
function Kirtillinn({ s, h }: { s: number; h: Hamur }) {
  const g = useNet('svitakirtill'), S = useMjukt(s, 1.3), poll = useRef<THREE.Mesh>(null), aed = useMemo(() => ror(HAR, 0.2, 140, 14), []), t1 = useMemo(() => ror(TAUG, 0.11, 70, 10), []), t2 = useMemo(() => ror(TAUG2, 0.075, 40, 10), []), Y = yfirbord(0, 0)
  useFrame(({ clock }) => { poll.current?.scale.set(0.45 + 1.1 * S.current, 0.1 + 0.2 * S.current + 0.012 * Math.sin(clock.elapsedTime * 2), 0.4 + 0.8 * S.current) })
  const bodefni = (p: P3, i0: number) => <Agnir n={26} litur="#ffe9a0" ljos={0.9} f={(i, t, o) => { const u = (slembi(i, i0) + t * 0.55) % 1; if (slembi(i, i0 + 1) > 0.12 + 0.88 * S.current) return false; o.position.set(p[0] + u * 0.7 + (slembi(i, i0 + 2) - 0.5) * 0.7 * u, p[1] + (slembi(i, i0 + 3) - 0.5) * 0.9 * u, p[2] - u * 0.55 + (slembi(i, i0 + 4) - 0.5) * 0.5 * u); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 4)) }}><sphereGeometry args={[0.05, 10, 8]} /></Agnir>
  return <group>
    <Hluti geo={g.hnykill} gerd={{ a: '#6fa8dc', b: '#3a68a4', tid: 1.4, hryf: 0.014, blodrur: 0.75, btid: 2.3, gljai: 0.65 }} />
    <Hluti geo={g.gangur} gerd={{ a: '#e0b48a', b: '#a8744e', tid: 1.4, hryf: 0.012, blodrur: 0.6, btid: 2.6, gljai: 0.6 }} litur={h === 'vanur' ? '#f0c060' : undefined} />
    <Hluti geo={g.yfirhud} gerd={{ a: '#d88a86', b: '#a04c60', tid: 1, hryf: 0.02, blodrur: 0.6, btid: 3.4, gljai: 0.3 }} /><Hluti geo={g.hornlag} gerd={{ a: '#ecd0a8', b: '#c89a70', tid: 1.6, hryf: 0.02, gljai: 0.3 }} />
    <Kjarnar /><Vokvinn s={s} h={h} />
    <Aed geo={aed} litur="#c8343c" dokk="#7a1420" ljos="#ff9a90" puls={0.5} hradi={0.8} />
    <Aed geo={t1} litur="#ffd84a" dokk="#c8941a" puls={0.25 + 1.3 * s} hradi={0.6 + 1.6 * s} /><Aed geo={t2} litur="#ffd84a" dokk="#c8941a" puls={0.25 + 1.3 * s} hradi={0.6 + 1.6 * s} />
    {([[-2.7, -0.4, 1.9], [-2.6, -2.9, 2.1]] as P3[]).map((p, i) => <group key={i}><mesh position={p} scale={[0.24, 0.2, 0.2]} raycast={() => null}><sphereGeometry args={[1, 24, 18]} /><meshPhysicalMaterial color="#ffd84a" roughness={0.4} clearcoat={0.5} /></mesh>{bodefni(p, 20 + i * 9)}</group>)}
    <mesh ref={poll} position={[0, Y - 0.05, 0]} raycast={() => null}><sphereGeometry args={[1, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshPhysicalMaterial color="#a8e2ff" roughness={0.06} clearcoat={1} transparent opacity={0.62} depthWrite={false} /></mesh>
    <Agnir n={70} litur="#d8f2ff" ljos={0.7} gegn={0.35} f={(i, t, o) => { const u = (slembi(i, 51) + t * (0.16 + 0.1 * slembi(i, 52))) % 1, w = slembi(i, 53) * 6.283, r = Math.sqrt(slembi(i, 54)) * (0.4 + 0.9 * S.current); if (slembi(i, 55) > 0.12 + 0.88 * S.current) return false; o.position.set(Math.cos(w) * r * (1 + u) + 0.2 * Math.sin(t + i), YFIRB + 0.15 + u * 2.6, Math.sin(w) * r * (1 + u)); o.scale.setScalar(mjuk(0, 0.15, u) * (1 - u)) }}><sphereGeometry args={[0.12, 12, 9]} /></Agnir>
    {!MJO && <><Merki position={[0.2, -4.25, 0.6]} texti="Hnykill" /><Merki position={[-0.5, 4.2, 0.2]} hlid={-110} texti="Gangur" flokkur="lina" /><Merki position={[4.4, 3.3, -0.9]} hlid={50} texti="Háræð" flokkur="lina" /><Merki position={[-4.6, -2.8, 0.5]} hlid={-40} texti="Driftaug" flokkur="lina" /><Merki position={[-4.4, 6.2, 0.2]} hlid={-50} texti="Yfirhúð" flokkur="lina" /></>}
  </group>
}

/* ---------- Tvær gerðir ---------- */
type Gerd = 'svitakirtill' | 'apokrin'
const GERD: Record<Gerd, { n: string; l: string; h: string; x: string; b: string; atr: [string, string][]; ab: string }> = {
  svitakirtill: { n: 'Fráseytinn', l: 'Fráseytinn svitakirtill (eccrine)', h: 'Opnast beint út á húðina', x: 'Svitinn er vatn með salti og örlitlu af úrgangsefnum. Þegar hann gufar upp tekur hann mikinn varma með sér.', b: '99, 100', atr: [['Hvar', 'næstum alls staðar, mest á enni, í lófum og á iljum'], ['Hvenær', 'frá því stuttu eftir fæðingu'], ['Hlutverk', 'kælir líkamann']], ab: '99, 100' },
  apokrin: { n: 'Toppseytinn', l: 'Toppseytinn svitakirtill (apocrine)', h: 'Opnast inn í hársekk', x: 'Svitinn er dálítið seigur og í honum eru líka fita og prótein. Hann er lyktarlaus þegar hann kemur út. Lyktin verður til þegar bakteríur á húðinni brjóta efnin niður.', b: '100', atr: [['Hvar', 'í handarkrikum, nára, kringum geirvörtur og í skeggi karla'], ['Hvenær', 'frá kynþroska'], ['Hlutverk', 'kælir ekki, en virkur við geðshræringu og kynlíf']], ab: '100' },
}
const APOLEID: P3[] = [[-0.55, -4.1, 0.75], [-0.75, -3.4, 0.4], [-1.05, -2.6, 0.38], [-1.25, -1.9, 0.36], [-1.4, -1.25, 0.34], [-1.3, -0.6, 0.32], [-1.22, 0.02, 0.25], [-0.98, 0.14, 0.2], [-0.4, 0.1, 0.18]]
function Gerdirnar({ gerd, velja }: { gerd: Gerd; velja: (g: Gerd) => void }) {
  return <group>
    <Sneid valid={gerd} nofn={[gerd]} syn={{ hiti: gerd === 'svitakirtill' ? 1 : 0 }} onVelja={(id) => { if (id === 'svitakirtill' || id === 'apokrin') velja(id) }} />
    {gerd === 'apokrin' && <>
      <Fljot leid={APOLEID} n={46} litur="#e8d8ff" magn={() => 0.8} r={0.055} hradi={0.09} dreif={0.03} ljos={0.5} />
      <Agnir n={30} litur="#7ad86a" ljos={0.25} f={(i, t, o) => { const x = -1.9 + 2.3 * slembi(i, 1), z = 0.12 - 0.75 * slembi(i, 2); o.position.set(x + 0.03 * Math.sin(t * 1.4 + i), 0.11 + 0.035 * Math.sin(x * 1.7 + z), z + 0.03 * Math.cos(t * 1.1 + i)); o.rotation.set(Math.PI / 2, 0, slembi(i, 3) * 6.283 + 0.3 * Math.sin(t + i)) }}><capsuleGeometry args={[0.032, 0.075, 6, 10]} /></Agnir>
      <Agnir n={26} litur="#c8e070" ljos={0.6} gegn={0.45} f={(i, t, o) => { const u = (slembi(i, 6) + t * 0.12) % 1, x = -1.8 + 2.1 * slembi(i, 7); o.position.set(x + 0.25 * Math.sin(u * 7 + i), 0.2 + u * 1.7, 0.1 - 0.5 * slembi(i, 8)); o.scale.setScalar(mjuk(0, 0.2, u) * (1 - u)) }}><sphereGeometry args={[0.06, 10, 8]} /></Agnir>
      {!MJO && <Merki position={[0.35, 0.12, 0.1]} hlid={90} texti="Bakteríur" flokkur="lina" />}
    </>}
  </group>
}

const HORN: Record<Syn, Horn> = {
  likaminn: MJO ? { fra: [4, 1, 34], a: [0, -0.9, 0] } : { fra: [7, 0.6, 37], a: [-1.7, -1.4, 0] },
  kirtillinn: MJO ? { fra: [2.4, 4, 27], a: [0, 1.6, 0] } : { fra: [3.4, 4.6, 26], a: [-1.4, 2.2, 0] },
  gerdir: { fra: [2.4, -0.6, 14.6], a: [-0.3, -2, 0] },
}
const LYSING: Record<Syn, string> = { likaminn: 'Líkami með svitadropum á húðinni', kirtillinn: 'Svitakirtill opnaður eftir endilöngu, frá hnykli upp á yfirborð húðarinnar', gerdir: 'Húð í sneið með báðum gerðum svitakirtla' }
export default function Svitinn({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['likaminn', 'kirtillinn', 'gerdir'] as const, 'likaminn')), [a, setA] = useState<Adstada>('hiti'), [s, setS] = useState(0.15), [h, setH] = useState<Hamur>('venja'), [gerd, setGerd] = useState<Gerd>('svitakirtill'), st = useRef<Stada>({ sviti: 0.1, stadir: 0.16, gufa: 1 })
  const synval = <Takkar merki="Sýn" kostir={[['likaminn', 'Líkaminn'], ['kirtillinn', 'Inni í kirtlinum'], ['gerdir', 'Tvær gerðir']]} gildi={syn} velja={setSyn} />
  let blad: ReactNode, lyk: string = syn
  if (syn === 'likaminn') {
    const d = ADST[a]; lyk += a
    blad = <>{synval}<h2>{d.h}</h2><Mal>{d.x} <H b={d.b} /></Mal><Maelar merki={[['Sviti', '#8fdcff'], ['Uppgufun', '#ffb07a']]} f={() => { const x = st.current, m = Math.max(x.sviti, x.stadir * 0.35); return [[m, d.m[0]], [m * x.gufa, d.m[1]]] }} />
      <Takkar merki="Aðstæður" kostir={(Object.keys(ADST) as Adstada[]).map((k) => [k, ADST[k].n])} gildi={a} velja={setA} />
      <Mal className="smatt">Svitakirtlar fá aðeins boð frá driftaugum, engin frá seftaugum. Slitni leiðin öðrum megin, eins og í <a href="#/heilkenni/horner">Horner-heilkenni</a>, helst andlitið þurrt þeim megin. <H b="RD 165; Gu 632" /></Mal></>
  } else if (syn === 'kirtillinn') {
    lyk += h; const E = eftir(s, h), tala = h === 'venja' ? `${Math.round(5 + 50 * s)}` : h === 'vanur' ? 'minna' : 'mikið', maelar: [string, number, string][] = [['Natríum', 142, NA], ['Klóríð', 104, CL]]
    blad = <>{synval}<h2>{h === 'vanur' ? 'Líkaminn venst hitanum' : h === 'slimseigja' ? 'Saltið kemst ekki til baka' : s < 0.35 ? 'Gangurinn tekur saltið til baka' : s < 0.75 ? 'Svitinn fer hraðar hjá' : 'Gangurinn nær ekki öllu saltinu'}</h2>
      <Mal>{h === 'vanur' ? <>Eftir eina til sex vikur í hita geta kirtlarnir losað 2 til 3 lítra á klukkustund í stað eins. Aldósterón lætur ganginn taka meira salt til baka. Salttapið á dag getur farið úr 15 til 30 grömmum í 3 til 5 grömm. <H b="Gu 871" /></> : h === 'slimseigja' ? <>Klóríð fer til baka úr ganginum um göng sem heita CFTR. Í slímseigju eru þau biluð. Klóríðið verður eftir og natríum með því, svo svitinn verður óvenju saltur. Kirtillinn sjálfur lítur eðlilega út. <H b="Ro 223, 225" /></> : s < 0.55 ? <>Hnykillinn losar vökva sem líkist blóðvökva án próteina. Þegar hann mjakast upp ganginn er næstum allt natríum og klóríð tekið til baka og mest af vatninu eltir. <H b="Gu 870" /></> : <>Vökvinn streymir svo hratt að gangurinn nær aðeins rúmlega helmingi saltsins. Lítið af vatninu er tekið til baka, svo meira af hvoru tveggja fer út á húðina. <H b="Gu 870" /></>}</Mal>
      <Sledi n="Örvun frá driftaug" v={s} set={setS} gildi={s < 0.35 ? 'lítil' : s < 0.75 ? 'miðlungs' : 'mikil'} />
      <div className="lifrarmaelar">{maelar.map(([n, r, c]) => <div key={n}><span>{n} <b style={{ color: c }}>{tala}</b></span><i><em style={{ width: `${(h === 'venja' ? 5 + 50 * s : E * r) / 1.5}%`, background: c, opacity: 0.55 }} /><u style={{ left: `${r / 1.5 - 1}%`, width: 4, background: '#ffe6dc' }} /></i></div>)}</div>
      <Takkar merki="Kirtill" kostir={[['venja', 'Óvanur hita'], ['vanur', 'Vanur hita'], ['slimseigja', 'Slímseigja']]} gildi={h} velja={(x) => { setH(x); if (x !== 'venja' && s < 0.5) setS(0.8) }} />
      <Mal className="smatt">Ljósa strikið sýnir blóðvökva{h === 'venja' ? ' og tölurnar eru mEq/L í svitanum' : ' og mælarnir eru til skýringar, ekki mæld gildi'}.{h === 'slimseigja' && <> <a href="#/sjukdomar/slimseigja">Meira um slímseigju</a>.</>} <span style={{ color: NA }}>Gult</span> er natríum, <span style={{ color: CL }}>grænt</span> klóríð og <span style={{ color: VATN }}>blátt</span> vatn. <H b="Gu 870" /></Mal></>
  } else {
    const G = GERD[gerd]; lyk += gerd
    blad = <>{synval}<h2>{G.h}</h2><p className="undirtitill">{G.l}</p><Mal>{G.x} <H b={G.b} /></Mal><Takkar merki="Gerð" kostir={(Object.keys(GERD) as Gerd[]).map((k) => [k, GERD[k].n])} gildi={gerd} velja={setGerd} />
      {G.atr.map(([k, x]) => <Mal key={k} className="smatt"><b>{k}:</b> {x}.</Mal>)}<Mal className="smatt"><a href="#/hudin">Öll húðin í sneið</a> <H b={G.ab} /></Mal></>
  }
  return <Leiksvid {...ramma} lykill={lyk} blad={blad}>
    <Strigi key={syn} horn={HORN[syn]} hlidrun={0.12} min={syn === 'gerdir' ? 3 : 5} max={80} ljomi={0.24} lysing={LYSING[syn]}><Suspense fallback={null}>
      {syn === 'likaminn' ? <Likaminn a={a} st={st} /> : syn === 'kirtillinn' ? <Kirtillinn s={s} h={h} /> : <Gerdirnar gerd={gerd} velja={setGerd} />}
    </Suspense></Strigi>
  </Leiksvid>
}
