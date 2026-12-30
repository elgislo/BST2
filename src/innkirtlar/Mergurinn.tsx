import { Suspense, useEffect, useMemo, useRef, useState, type MutableRefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Aed, Hluti, ror, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useMjukt, type P3 } from '../sjukdomar/Senur'
import { Agnir, Fljot } from '../svid/Agnir'
import { HR } from '../svid/hradi'
import { Leiksvid, mjuk, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { stokkva } from '../svid/leid'
import { fruma } from '../utkirtlar/frumur'
import { Maelar } from '../utkirtlar/Maelar'
import { LIT } from './hlutar'
import { MJO } from './Likon'

const ADR = '#d6ff6a', NOR = '#7ae0ff', ACH = '#ffe06a', CA = '#ff9a3a', SK = 0.9
/* ---------- Losunin ---------- */
export interface Merg { ord: number; taug: number; los: number; adr: number; nor: number; puls: number; timi: number; birgdir: number }
export const nyr = (): Merg => ({ ord: 0, taug: 0, los: 0, adr: 0.06, nor: 0.05, puls: 0.35, timi: 99, birgdir: 1 })
const MIDJUR: P3[] = [[0, 0, -0.6], [-5.6, 1.6, -2.4], [5.7, 1.4, -2.6], [-3, 5.2, -2.8], [3, 5.3, -2.6], [-4.4, -4.6, -3.4], [4.6, -4.8, -3.6]]
const kornstadur = (i: number, o: THREE.Vector3) => { const w = i * 2.4, r = 2.75 * Math.sqrt((i % 90 + 0.5) / 90); return o.set(Math.cos(w) * r * 1.05 + 0.1, Math.sin(w) * r * 0.95 - 0.1, SK + 0.02) }
const YTRI: P3[][] = [[[-9, -4.2, 0.6], [-5, -3.95, 0.9], [0, -3.75, 1], [5, -3.95, 0.9], [9, -4.5, 0.4]], [[5, -3.95, 0.9], [4.1, -1.8, 0.9], [3.75, 0.6, 0.9], [4.1, 3, 0.6], [4.6, 7, -0.4]]]
export function Losun({ s }: { s: MutableRefObject<Merg> }) {
  const g = useMemo(() => { const c = MIDJUR.map((p) => new THREE.Vector3(...p)); return c.map((x, i) => fruma(x, c.filter((q) => q !== x), [(p) => p.distanceTo(x) - 3.7, (p) => p.z - (i ? 0.4 : SK), (p) => -3.15 - p.y + (i > 4 ? -9 : 0)], { bil: 0.12, k: 0.7, nakv: i ? 10 : 18, hamark: 5 })) }, [])
  const kj = useMemo(() => new THREE.SphereGeometry(0.95, 40, 28), []), ae = useMemo(() => mergeGeometries(YTRI.map((p) => ror(p, 0.42, 90, 18)))!, []), ta = useMemo(() => ror([[-9, 4.8, 2.4], [-6.4, 3.9, 2.2], [-4.4, 2.6, 2], [-3.05, 1.5, 1.7]], 0.17, 70, 14), []), golgi = useMemo(() => [0, 1, 2].map((i) => ror([[-0.9, 1.05 + i * 0.22, SK], [-0.3, 1.25 + i * 0.22, SK + 0.05], [0.4, 1.25 + i * 0.22, SK + 0.05], [0.95, 1.02 + i * 0.22, SK]], 0.08, 30, 10)), []), v = useMemo(() => new THREE.Vector3(), [])
  useFrame((_, dt0) => {
    const dt = HR.stopp ? 0 : Math.min(dt0, 0.05), x = s.current; x.timi += dt; const virk = x.timi < 2.6 ? 1 : 0, k = Math.min(1, dt * 4)
    x.taug += (virk - x.taug) * k * 1.6; x.los += ((x.timi > 0.5 && x.timi < 3 ? 1 : 0) - x.los) * k
    // Ein sekúnda hér er 15 sekúndur í líkamanum. Hormónin hverfa á 2 til 4 mínútum.
    x.adr += x.los * dt * 0.62 * x.birgdir - (x.adr - 0.06) * dt * 0.2; x.nor += x.los * dt * 0.155 * x.birgdir - (x.nor - 0.05) * dt * 0.2; x.puls += (0.3 + 0.65 * Math.min(1, x.adr) + 0.1 * x.taug - x.puls) * dt * 1.4; x.birgdir += (1 - x.los * 0.3 - x.birgdir) * dt * 0.5
  })
  const korn = (i: number, t: number, o: THREE.Object3D) => {
    kornstadur(i, o.position); if (Math.hypot(o.position.x + 0.1, o.position.y + 0.9) < 1.1 || (Math.abs(o.position.x) < 1.1 && Math.abs(o.position.y - 1.3) < 0.4)) return false
    const laus = slembi(i, 4) < s.current.los * 0.75, u = laus ? (slembi(i, 5) + t * 0.55) % 1 : 0, haegri = o.position.x > Math.abs(o.position.y) * 0.6; v.set(haegri ? 3.05 : o.position.x * 1.05, haegri ? o.position.y : -2.95, SK + 0.1); o.position.lerp(v, mjuk(0, 0.8, u)); o.position.x += 0.03 * Math.sin(t * 1.3 + i); o.position.y += 0.03 * Math.cos(t * 1.1 + i); o.scale.setScalar(laus ? 1 - mjuk(0.75, 1, u) : 1)
  }
  return <group>
    {g.map((x, i) => <Hluti key={i} geo={x} gerd={i ? { a: '#94507a', b: '#582848', tid: 1.1, hryf: 0.014, gljai: 0.4 } : { a: '#d08ab0', b: '#a05a84', tid: 0.9, hryf: 0.01, gljai: 0.5 }} />)}
    <Hluti geo={kj} gerd={{ a: '#6a4ab0', b: '#40287c', tid: 2.4, hryf: 0.02 }} stad={[-0.1, -0.9, SK - 0.2]} />{golgi.map((x, i) => <Hluti key={i} geo={x} gerd={{ a: '#f0c0a0', b: '#b07a5a', tid: 3 }} />)}
    <Aed geo={ae} litur="#c8343a" dokk="#7a1a20" ljos="#ff9a8a" puls={0.6} hradi={1} />
    <Taugin geo={ta} s={s} /><mesh position={[-2.95, 1.42, 1.62]} rotation={[0, 0, -0.7]} scale={[1.35, 0.95, 1]}><sphereGeometry args={[0.46, 32, 24]} /><meshPhysicalMaterial color={LIT.taug} roughness={0.4} clearcoat={0.6} envMapIntensity={0.4} /></mesh>
    <Fljot leid={[[-2.6, 1.2, 1.75], [-2.3, 0.95, 1.5], [-2.1, 0.75, 1.15]]} n={26} litur={ACH} magn={() => s.current.taug} r={0.075} hradi={0.6} dreif={0.2} />
    <Agnir n={3} litur="#ffcf5a" ljos={0.3} f={(i, t, o) => { const k = s.current.taug; o.position.set(-2.4 + i * 0.36, 0.95 - i * 0.42, SK + 0.12); o.rotation.set(Math.PI / 2, 0, 0); o.scale.setScalar(1 + 0.18 * k * (1 + 0.2 * Math.sin(t * 9))) }}><torusGeometry args={[0.13, 0.06, 14, 28]} /></Agnir>
    <Agnir n={60} litur={CA} ljos={0.9} f={(i, t, o) => { const k = s.current.los * 1.2 - slembi(i, 6) * 0.3; if (k < 0.03) return false; const w = i * 2.4, r = 2.7 * Math.sqrt(slembi(i, 7)); o.position.set(-1.9 + (Math.cos(w) * r + 1.9) * Math.min(1, k), 0.4 + (Math.sin(w) * r - 0.4) * Math.min(1, k), SK + 0.16); o.position.x += 0.06 * Math.sin(t * 3 + i) }}><sphereGeometry args={[0.06, 12, 10]} /></Agnir>
    <Agnir n={90} litur="#fff" lita={(i, c) => c.set(i % 5 ? ADR : NOR)} f={korn}><sphereGeometry args={[0.17, 20, 16]} /></Agnir>
    {([[ADR, 4, 0], [NOR, 1, 1]] as const).map(([c, d, z]) => <Agnir key={c} n={d * 40} litur={c} ljos={0.8} f={(i, t, o) => { const m = Math.min(1, s.current[z ? 'nor' : 'adr'] * (z ? 4 : 1)), u = (slembi(i, 1 + z) + t * 0.13) % 1; if (slembi(i, 3 + z) > m * 1.05) return false; const h = slembi(i, 8 + z) < 0.35, y0 = (slembi(i, 9) - 0.5) * 3.6; const e = Math.min(1, u * 4), f = Math.max(0, (u - 0.25) / 0.75); if (h) o.position.set(3.1 + 0.7 * e, y0 + f * (6 - y0), SK + 0.35); else o.position.set(y0 * 1.3 + f * (8 - y0 * 1.3), -3 - 0.85 * e - 0.55 * f * f, SK + 0.45); o.position.x += 0.12 * Math.sin(i * 7.3); o.position.y += 0.12 * Math.cos(i * 5.1); o.scale.setScalar(Math.min(1, u * 10, (1 - u) * 8)) }}><sphereGeometry args={[0.075, 14, 10]} /></Agnir>)}
    <Merki position={[-3.1, 1.6, 2]} hlid={-60} texti="Driftaug frá mænu" flokkur="lina" /><Merki position={[2, -0.5, 1.1]} hlid={140} texti="Korn með adrenalíni" flokkur="lina" />
    {!MJO && <><Merki position={[-2, 0.5, 1.1]} hlid={-130} texti="Nikótínviðtaki" flokkur="lina" /><Merki position={[4, 2.7, 1.1]} texti="Háræð" flokkur="daufur" /><Merki position={[-0.1, -0.9, 1.3]} texti="Kjarni" flokkur="daufur" /></>}
  </group>
}
function Taugin({ geo, s }: { geo: THREE.BufferGeometry; s: MutableRefObject<Merg> }) {
  const [v, setV] = useState(false), sid = useRef(false); useFrame(() => { const x = s.current.timi < 2.6; if (x !== sid.current) { sid.current = x; setV(x) } })
  return <Aed geo={geo} litur={LIT.taug} dokk="#c89a1a" ljos="#fff6b0" puls={v ? 2.4 : 0.08} hradi={v ? 3.4 : 0.5} />
}

/* ---------- Smíðin ---------- */
const F = Math.sqrt(3) / 2, A: Record<string, [number, number]> = { r0: [1, 0], r1: [0.5, F], r2: [-0.5, F], r3: [-1, 0], r4: [-0.5, -F], r5: [0.5, -F], O4: [-1.9, 0], O3: [-0.98, 1.7], b: [1.87, -0.5], a: [2.74, 0], N: [3.6, -0.5], c: [2.74, 1], Oa: [1.92, 1.5], Ob: [3.58, 1.5], Oh: [1.87, -1.5], m: [4.48, 0] }
const GRUNN = 'r0-r1 r1-r2 r2-r3 r3-r4 r4-r5 r5-r0 r3-O4 r0-b b-a a-N'
type Efni = { n: string; t: string; o: string[]; nyt: string[]; e?: string; h: string; x: string; b: string }
const SMIDI: Efni[] = [
  { n: 'Týrósín', t: `${GRUNN} a-c c-Oa c-Ob`, o: ['O4', 'Oa', 'Ob'], nyt: [], h: 'Byrjar á amínósýru', x: 'Týrósín er sama amínósýran og hormón skjaldkirtilsins verða til úr. Hér er haldið áfram í allt aðra átt.', b: 'Gu 732, 908' },
  { n: 'DOPA', t: `${GRUNN} a-c c-Oa c-Ob r2-O3`, o: ['O4', 'O3', 'Oa', 'Ob'], nyt: ['O3'], e: 'Týrósínhýdroxýlasi', h: 'Einn OH-hópur bætist við', x: 'Týrósínhýdroxýlasi setur súrefni á hringinn. Þetta skref ræður hraðanum.', b: 'RD 198; Gu 732' },
  { n: 'Dópamín', t: `${GRUNN} r2-O3`, o: ['O4', 'O3'], nyt: [], e: 'DOPA-dekarboxýlasi', h: 'Sýruhópurinn er klipptur af', x: 'Eftir verður dópamín. Því er dælt inn í korn þar sem næsta ensím bíður.', b: 'Gu 732; RD 203' },
  { n: 'Noradrenalín', t: `${GRUNN} r2-O3 b-Oh`, o: ['O4', 'O3', 'Oh'], nyt: ['Oh'], e: 'Dópamín-β-hýdroxýlasi', h: 'Hér stoppa flestar driftaugar', x: 'Ensímið er inni í korninu og setur OH-hóp á keðjuna. Í nýrnahettumergnum heldur smíðin áfram.', b: 'Gu 732; GG 196' },
  { n: 'Adrenalín', t: `${GRUNN} r2-O3 b-Oh N-m`, o: ['O4', 'O3', 'Oh'], nyt: ['m'], e: 'PNMT', h: 'Einn metýlhópur gerir muninn', x: 'Um 80% af noradrenalíninu verður að adrenalíni. Ensímið PNMT er í umfryminu, svo efnið fer út úr korninu og aftur inn.', b: 'Gu 732; GG 196' },
]
const YS = [5.6, 2.7, -0.2, -3.1, -6], KV = 0.46
const mid = (g: THREE.BufferGeometry) => g.translate(-1.3, -0.3, 0).scale(KV, KV, KV)
const stong = (t: string, k: number) => t.split(' ').map((x) => { const [a, b] = x.split('-').map((n) => new THREE.Vector3(...A[n], 0)), d = b.clone().sub(a), l = d.length(); return new THREE.CapsuleGeometry(k, l, 4, 10).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())).translate((a.x + b.x) / 2, (a.y + b.y) / 2, 0) })
const kulur = (l: string[], r: number) => mid(mergeGeometries(l.map((x) => new THREE.SphereGeometry(r, 20, 16).translate(...A[x], 0)))!)
function Sameind({ i, valid, til, onVelja }: { i: number; valid: boolean; til: boolean; onVelja: () => void }) {
  const S = SMIDI[i], g = useMemo(() => ({ c: mid(mergeGeometries(stong(S.t, 0.13))!), o: kulur(S.o, 0.3), n: kulur(['N'], 0.3), y: S.nyt.length ? kulur(S.nyt, 0.42) : null }), []), r = useRef<THREE.Group>(null), k = useMjukt(til ? 1 : 0.08, 3), m = useMemo(() => ['#e8dcc8', '#ff5a4a', '#5a9aff', '#ffe27a'].map((c) => new THREE.MeshPhysicalMaterial({ color: c, emissive: c, emissiveIntensity: 0.12, roughness: 0.4, clearcoat: 0.6, envMapIntensity: 0.4, transparent: true })), []), st = useRef(1)
  useEffect(() => () => { for (const x of m) x.dispose() }, [m])
  useFrame(({ clock }, dt) => { const t = clock.elapsedTime; st.current += ((valid ? 1.25 : 0.95) - st.current) * Math.min(1, dt * 4); r.current?.scale.setScalar(st.current); if (r.current) r.current.rotation.y = 0.35 * Math.sin(t * 0.8 + i); m.forEach((x, j) => { x.opacity = k.current * (j === 3 ? 0.35 : 1); x.depthWrite = j !== 3; if (j === 3) x.emissiveIntensity = 0.5 + 0.3 * Math.sin(t * 4) }) })
  return <group position={[0, YS[i], 0]}><group ref={r}><mesh geometry={g.c} material={m[0]} raycast={() => null} /><mesh geometry={g.o} material={m[1]} raycast={() => null} /><mesh geometry={g.n} material={m[2]} raycast={() => null} />{g.y && <mesh geometry={g.y} material={m[3]} raycast={() => null} />}</group><mesh visible={false} onClick={onVelja}><boxGeometry args={[4, 2, 1]} /></mesh><Merki position={[1.8, 0, 0]} hlid={MJO ? 20 : 70} texti={S.n} flokkur="lina" onSmell={onVelja} /></group>
}
function Smidin({ i, velja, kort }: { i: number; velja: (i: number) => void; kort: boolean }) {
  return <group>{SMIDI.map((_, j) => <Sameind key={j} i={j} valid={i === j} til={kort || j < 4} onVelja={() => velja(j)} />)}
    {SMIDI.slice(1).map((S, j) => { const y = (YS[j] + YS[j + 1]) / 2, opid = j < 3 || kort; return <group key={j}><Gatt y={y} opid={opid} bent={i === j + 1} />{(!MJO || i === j + 1) && <Merki position={[-1.35, y, 0]} hlid={MJO ? -20 : -60} texti={S.e!} flokkur="lina" />}
      <Fljot leid={[[0, YS[j] - 0.5, 0.5], [0, y, 0.5], [0, YS[j + 1] + 0.5, 0.5]]} n={16} litur={['#f4e6c8', '#ffd08a', '#ffa07a', NOR, ADR][j + 1]} magn={() => (opid ? 0.8 : 0)} r={0.09} hradi={0.3} dreif={0.14} /></group> })}
    {kort ? <Fljot leid={[[-7, -2.6, 0.4], [-4.4, -3.4, 0.4], [-2.6, -4.3, 0.4], [-1.3, -4.55, 0.4]]} n={18} litur="#ffb03a" magn={() => 1} r={0.11} hradi={0.18} dreif={0.16} /> : null}{!MJO && kort && <Merki position={[-4.2, -3.45, 0.4]} hlid={-40} texti="Kortisól úr berkinum" flokkur="lina" />}
  </group>
}
function Gatt({ y, opid, bent }: { y: number; opid: boolean; bent: boolean }) {
  const o = useMjukt(opid ? 1 : 0, 3)
  return <Agnir n={2} litur="#fff" lita={(_, c) => c.set('#ff4a5a').lerp(new THREE.Color(bent ? '#8affb0' : '#5ac08a'), o.current)} f={(i, _t, p) => { const s = i ? 1 : -1; p.position.set(s * (0.5 + 0.32 * o.current), y, 0); p.rotation.z = Math.PI / 2 }}><capsuleGeometry args={[0.16, 0.55, 8, 20]} /></Agnir>
}
const HORN: Record<'losun' | 'smidi', Horn> = { losun: { fra: MJO ? [-1, 1.5, 24] : [-2, 1.4, 17], a: [0, MJO ? -2.6 : -0.3, 0] }, smidi: { fra: MJO ? [-1, 0, 34] : [-2, 0.4, 29], a: [0, MJO ? -4.4 : -0.9, 0] } }
export default function Mergurinn({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<'losun' | 'smidi'>(() => undirslod(['losun', 'smidi'] as const, 'losun')), [n, setN] = useState(0), [i, setI] = useState(0), [kort, setK] = useState(true), s = useRef<Merg>(nyr()), S = SMIDI[i]
  return <Leiksvid {...ramma} lykill={`${syn}${n}${i}${kort}`} blad={<><Takkar merki="Sýn" kostir={[['losun', 'Losunin'], ['smidi', 'Smíðin']]} gildi={syn} velja={setSyn} />
    {syn === 'losun' ? <><h2>{n ? 'Adrenalínið streymir út í blóðið' : 'Mergfruman bíður eftir boði'}</h2>
      <Mal>{n ? <>Taugin losar asetýlkólín og kalsíum streymir inn í frumuna. Kornin renna saman við himnuna og tæmast. Um 80% er adrenalín og 20% noradrenalín. <H b="Gu 736; GG 177, 196" /></> : <>Mergfruman er í raun taugafruma án síma. Driftaugin kemur beint frá mænunni og boðin fara síðan með blóðinu. <H b="Gu 730" /></>}</Mal>
      {!n && <Mal className="smatt">Við hættu þarf allur líkaminn boð á sama augabragði. Mergurinn sendir þau með blóðinu. Smelltu á „Hræða“ og fylgstu með. <H b="Gu 736, 738" /></Mal>}
      <div className="takkar"><button type="button" className="adal" onClick={() => { s.current.timi = 0; setN(n + 1) }}>{n ? 'Hræða aftur' : 'Hræða'}</button><button type="button" onClick={() => stokkva('/heili/drif')}>Drifkerfið</button></div>
      <Maelar merki={[['Adrenalín', ADR], ['Noradrenalín', NOR], ['Hjartsláttur', '#ff7a8a']]} f={() => [[s.current.adr], [s.current.nor], [s.current.puls, s.current.timi < 24 && n ? `eftir ${Math.floor((s.current.timi * 15) / 60)}:${String(Math.floor((s.current.timi * 15) % 60)).padStart(2, '0')} mín.` : '']]} />
      <Mal className="smatt">Hormónin hverfa hægt úr blóðinu. Áhrifin vara því í 2 til 4 mínútur, 5 til 10 sinnum lengur en bein taugaboð. Tíminn hér er 15-falt hraðari. <H b="Gu 736" /></Mal></>
      : <><p className="talning">{i + 1} / 5</p><h2>{!kort ? 'Hvað ef kortisólið vantar?' : S.h}</h2>
      <Mal>{!kort ? <>Þá stoppar smíðin fyrr. Kortisól úr berkinum kveikir á PNMT, ensíminu í síðasta skrefinu. Án þess verður minna adrenalín til og noradrenalín situr eftir. <H b="RD 200" /></> : <>{S.x} <H b={S.b} /></>}</Mal>
      {i === 0 && kort && <Mal className="smatt">Mergurinn og driftaugarnar nota sömu smíðaleið úr týrósíni. Aðeins mergurinn fer alla leið að adrenalíni. <H b="Gu 732; GG 196" /></Mal>}
      <Takkar merki="Efni" kostir={SMIDI.map((x, k) => [`${k}`, x.n] as [string, string])} gildi={`${i}`} velja={(x) => { setI(+x); setK(true) }} />
      <div className="takkar">{kort ? <><button type="button" className="adal" onClick={() => setI((i + 1) % 5)}>{i === 4 ? 'Byrja aftur' : 'Næsta skref'}</button><button type="button" onClick={() => { setK(false); setI(4) }}>Hvað ef kortisólið vantar?</button></> : <button type="button" className="adal" onClick={() => setK(true)}>Til baka í skrefin</button>}</div>
      <ul className="lykill i-rod">{([['Súrefni', '#ff5a4a'], ['Nitur', '#5a9aff'], ['Nýi hópurinn', '#ffe27a']] as const).map(([a, c]) => <li key={a}><i style={{ background: c }} />{a}</li>)}</ul></>}</>}>
    <Strigi key={syn} horn={HORN[syn]} hlidrun={0.12} min={4} max={70} ljomi={0.22} lysing={syn === 'losun' ? 'Fruma í nýrnahettumerg með taug og háræð' : 'Smíði adrenalíns úr týrósíni skref fyrir skref'}><Suspense fallback={null}>{syn === 'losun' ? <Losun s={s} /> : <Smidin i={i} velja={setI} kort={kort} />}</Suspense></Strigi>
  </Leiksvid>
}
