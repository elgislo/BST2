import { Suspense, useMemo, useRef, useState, type MutableRefObject, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import HEMO from '../data/mork/hemo.json'
import { MJO, Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useNet, type P3 } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { glerefni, Leiksvid, mjuk, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { vefjaefni } from '../svid/vefur'
import { Graf, type Kvardi } from './Graf'
import { Elta, mettun } from './Likon'
import { Vefur } from './Senur'

const SYNIR = [['ferill', 'Súrefnisferillinn'], ['vefur', 'Í vefjunum'], ['co2', 'Koltvísýringurinn'], ['co', 'Kolmónoxíð']] as const
type Syn = (typeof SYNIR)[number][0]
type R = MutableRefObject<number>
const D = HEMO as unknown as { midj: P3[]; hemst: { a: [string, number, number, number][] }[] }
const HEM = D.hemst.map((h, k) => { const m = [1, 2, 3].map((i) => h.a.reduce((s, a) => s + (a[i] as number), 0) / h.a.length) as P3; return m.map((v, i) => v + D.midj[k][i]) as P3 })
/** Blóðrauði í sinni réttu lögun með fjórum hem-hópum. o2 og co eru hlutföll setinna sæta, 0 til 1. */
function Blodraudi({ o2, co }: { o2: R; co?: R }) {
  const g = useNet('mark-hemo'), e = useMemo(() => ['#c8565a', '#d88a6a', '#c8565a', '#d88a6a'].map((a, i) => { const m = vefjaefni({ a, b: i % 2 ? '#80402a' : '#742428', tid: 1.8, hryf: 0.03, gegn: 0.42 }); m.depthWrite = false; return m }), []), r = useRef<(THREE.Group | null)[]>([]), t = useRef(0), st = useMemo(() => ({ o: new Float32Array(4), c: new Float32Array(4) }), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); t.current += dt; const c = co?.current ?? 0
    for (let i = 0; i < 4; i++) { const n = slembi(i, 40 + Math.floor(t.current / 1.8 + i * 0.25)), erCo = n < c, erO = !erCo && n < c + (1 - c) * o2.current; st.o[i] += ((erO ? 1 : 0) - st.o[i]) * Math.min(1, dt * 4); st.c[i] += ((erCo ? 1 : 0) - st.c[i]) * Math.min(1, dt * 4); const m = r.current[i], s = o2.current; if (m) { const p = D.midj[i]; m.position.set(p[0] * (1.16 - 0.1 * s), p[1] * (1.12 - 0.07 * s), p[2]); m.rotation.z = (i % 2 ? 1 : -1) * 0.13 * (1 - s) } }
  })
  const at = useMemo(() => D.hemst.flatMap((h, k) => h.a.map((a) => ({ k, fe: a[0] === 'FE', p: [a[1] + D.midj[k][0], a[2] + D.midj[k][1], a[3] + D.midj[k][2]] as P3 }))), [])
  const par = (w: Float32Array, l: string, l2: string) => <Agnir n={8} litur="#fff" ljos={0} lita={(i, c) => c.set(i % 2 ? l2 : l)} f={(i, _t, o) => { const k = i >> 1, v = w[k], p = HEM[k], n = Math.hypot(p[0], p[1], p[2]) || 1, u = 0.2 + (1 - v) * 2.2; if (v < 0.02) return false; o.position.set(p[0] + (p[0] / n) * u + (i % 2 ? 0.075 : -0.075), p[1] + (p[1] / n) * u + (i % 2 ? 0.06 : -0.06), p[2] + (p[2] / n) * u + 0.1); o.scale.setScalar(Math.min(1, v * 1.6)) }}><sphereGeometry args={[0.115, 20, 14]} /></Agnir>
  return <group><Agnir n={at.length} litur="#fff" lita={(i, c) => c.set(at[i].fe ? '#ff9a3a' : '#8c1c1c')} f={(i, _t, o) => { o.position.set(...at[i].p); o.scale.setScalar(at[i].fe ? 1.7 : 1) }}><sphereGeometry args={[0.055, 12, 9]} /></Agnir>{par(st.o, '#ff4a4a', '#ff7a6a')}{par(st.c, '#e8e8f0', '#5a6478')}
    {[0, 1, 2, 3].map((i) => <group key={i} ref={(m) => { r.current[i] = m }}><mesh geometry={g[`hb${i}`]} material={e[i]} renderOrder={3} raycast={() => null} /></group>)}</group>
}
/** Laust súrefni í kring. p er hlutþrýstingurinn í mmHg. */
function Laust({ p, co }: { p: R; co?: R }) {
  const f = (n: number, k: number, l: string, l2: string, hl: () => number) => <Agnir n={n * 2} litur="#fff" lita={(i, c) => c.set(i % 2 ? l2 : l)} f={(i, t, o) => { const j = i >> 1; if (j / n > hl()) return false; const a = slembi(j, k) * 6.28 + t * 0.12 * (slembi(j, k + 1) - 0.5), r = 2.5 + 1.9 * slembi(j, k + 2), y = (slembi(j, k + 3) - 0.5) * 4.6; o.position.set(Math.cos(a) * r + 0.15 * Math.sin(t + j) + (i % 2 ? 0.07 : -0.07), y + 0.2 * Math.sin(t * 0.7 + j) + (i % 2 ? 0.05 : -0.05), Math.sin(a) * r * 0.8) }}><sphereGeometry args={[0.09, 14, 10]} /></Agnir>
  return <>{f(70, 1, '#ff4a4a', '#ff7a6a', () => p.current / 110)}{co && f(16, 60, '#e8e8f0', '#5a6478', () => (co.current < 0.01 ? 0 : 0.1 + co.current))}</>
}

/* ---------- Koltvísýringur í rauðu blóðkorni ---------- */
interface Leid { l: string; n: number; p: P3[]; r: number; h?: number; form?: 'hcl' }
const ENS: P3 = [-1.2, 0.5, 0.6], HB: P3 = [1.2, -0.5, 0.4]
function Korn({ lunga }: { lunga: boolean }) {
  const gl = useMemo(() => glerefni('#ff5a50', 1.15), []), en = useMemo(() => vefjaefni({ a: '#6fd0a0', b: '#2f7a58', tid: 3, hryf: 0.04 }), []), g = useNet('mark-hemo'), hb = useMemo(() => ['#c8565a', '#d88a6a'].map((a) => vefjaefni({ a, tid: 1.8, hryf: 0.03 })), []), hg = useMemo(() => { const g = new THREE.IcosahedronGeometry(0.62, 12), p = g.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const n = v.clone().normalize(); v.multiplyScalar(1 + 0.13 * Math.sin(n.x * 6) * Math.sin(n.y * 5 + 1) + 0.07 * Math.sin(n.z * 11) - 0.3 * Math.exp(-(((1 - n.x) / 0.16) ** 2))); p.setXYZ(i, v.x, v.y, v.z) } g.computeVertexNormals(); return g }, [])
  const leidir: Leid[] = useMemo(() => {
    const V: Leid[] = [{ l: '#7fb4ff', n: 16, r: 0.12, p: [[-4.8, 2.9, 0], [-3.2, 1.6, 0.6], [-2.2, 0.9, 0.8], ENS] }, { l: '#7fb4ff', n: 6, r: 0.12, p: [[-1.6, 3.2, 0], [-0.4, 1.8, 0.8], [0.6, 0.6, 1], HB] }, { l: '#7fb4ff', n: 3, r: 0.12, p: [[-5.6, 3, 0.4], [-2, 3, 0.6], [2, 2.9, 0.4], [5.4, 3, 0]] }, { l: '#c9f06a', n: 16, r: 0.13, p: [ENS, [-0.6, -0.7, 1], [0.2, -1.6, 0.8], [1, -2.6, 0.4], [3.4, -3.1, 0]] }, { l: '#ffd45a', n: 14, r: 0.075, p: [ENS, [-0.2, 0.5, 1.2], [0.6, 0.1, 1.2], HB] }, { l: '#7fe0b0', n: 12, r: 0.11, p: [[-1.4, -3.4, 0], [-1.4, -2.2, 0.6], [-1.9, -1.2, 0.8], [-2.4, -0.6, 0.6]] }, { l: '#ff5a50', n: 9, r: 0.11, p: [HB, [2.2, 0.4, 0.8], [3, 1.6, 0.6], [4.6, 3, 0]] }]
    return lunga ? V.map((x) => ({ ...x, p: [...x.p].reverse() })) : V
  }, [lunga])
  const kr = useMemo(() => leidir.map((x) => new THREE.CatmullRomCurve3(x.p.map((q) => new THREE.Vector3(...q)), false, 'centripetal').getSpacedPoints(80)), [leidir]), e = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { if (e.current) e.current.scale.setScalar(1 + 0.05 * Math.sin(clock.elapsedTime * 5)) })
  const skel = useMemo(() => { const g = new THREE.SphereGeometry(1, 64, 44), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), r = Math.hypot(x, z); p.setY(i, y * (0.72 + 0.42 * r * r)) } g.computeVertexNormals(); return g }, [])
  return <group><mesh geometry={skel} material={gl} scale={[3.7, 2.7, 1.9]} renderOrder={5} raycast={() => null} /><group ref={e} position={ENS}><mesh geometry={hg} material={en} rotation={[0, 0, 0.7]} /></group><group position={HB} scale={0.62}>{[0, 1, 2, 3].map((i) => <mesh key={i} geometry={g[`hb${i}`]} material={hb[i % 2]} position={D.midj[i]} />)}</group>
    {leidir.map((x, k) => <Agnir key={k} n={x.n} litur={x.l} ljos={0.55} f={(i, t, o) => { const u = (i / x.n + slembi(i, k) * 0.05 + t * 0.11) % 1, a = Math.min(79, Math.floor(u * 80)); o.position.copy(kr[k][a]).lerp(kr[k][Math.min(80, a + 1)], u * 80 - a); o.position.x += (slembi(i, k + 9) - 0.5) * 0.3; o.position.y += (slembi(i, k + 5) - 0.5) * 0.3 + 0.04 * Math.sin(t * 2 + i); o.scale.setScalar(Math.min(1, u / 0.06, (1 - u) / 0.06)) }}><sphereGeometry args={[x.r, 16, 12]} /></Agnir>)}
    {!MJO && <><Merki position={[ENS[0], ENS[1] + 0.6, 0.8]} hlid={-150} texti="Kolsýruanhýdrasi" flokkur="lina" /><Merki position={[HB[0] + 0.8, HB[1], 0.6]} hlid={130} texti="Blóðrauði" flokkur="lina" /><Merki position={[2.4, -3, 0.2]} hlid={90} texti="Bíkarbónat" flokkur="lina" /><Merki position={[-1.4, -3, 0.2]} hlid={-90} texti="Klóríð" flokkur="lina" /><Merki position={[0.5, 0.2, 1.4]} hlid={150} texti="H⁺" flokkur="lina daufur" /></>}</group>
}

const HLID = [['syra', 'Súrara blóð', 1.15], ['hiti', 'Meiri hiti', 1.15], ['bpg', 'Meira BPG', 1.12]] as const
const STADIR: [string, string, number][] = [['lunga', 'Slagæð', 95], ['hvild', 'Vefir í hvíld', 40], ['vinna', 'Vöðvi á fullu', 15]]
const KV: Kvardi = { ny: 'Mettun %', x: [0, 110], y: [0, 100], xs: [[0, '0'], [40, '40'], [60, '60'], [95, '95']], ys: [[25, '25'], [50, '50'], [75, '75'], [100, '100']] }
const KVCO: Kvardi = { ny: 'Sæti með CO, %', x: [0, 0.8], y: [0, 100], xs: [[0, '0'], [0.4, '0,4'], [0.6, '0,6'], [0.8, '0,8']], ys: [[25, '25'], [50, '50'], [75, '75'], [100, '100']] }
const coHl = (p: number) => (250 * p) / (250 * p + 100)
const HHB: Horn = { fra: [0.8, 1.2, 11.4], a: [0, 0, 0] }, HV: Horn = { fra: [0.4, 0.4, 12.5], a: [0, -0.7, 0] }, HK: Horn = { fra: [0.6, 1.4, 15.4], a: [0, -0.1, 0] }

export default function Flutningur({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(SYNIR.map((x) => x[0]), 'ferill')), [p, setP] = useState(95), [hl, setHl] = useState<string[]>([]), [vinna, setVinna] = useState(0.2), [lunga, setLunga] = useState(false), [co, setCo] = useState(0)
  const h = HLID.filter((x) => hl.includes(x[0])).reduce((a, x) => a * x[2], 1), pr = useRef(95), hr = useRef(1), sr = useRef(0.97), cr = useRef(0), cp = useRef(0), S = mettun(p, h), st = STADIR.find((x) => x[2] === p)?.[0] ?? null
  const T: Record<Syn, ReactNode> = {
    ferill: <><h2>{p > 75 ? 'Blóðrauðinn er nær fullur' : p > 30 ? 'Fjórðungur er farinn' : 'Vöðvinn tekur nær allt'}</h2><Mal>{p > 75 ? <>Hver blóðrauði ber allt að fjórar súrefnissameindir. Efst er ferillinn flatur, svo blóðið er 89% mettað þótt þrýstingurinn falli niður í 60. <H b="Gu 496, 498, 499" /></> : p > 30 ? <>Í hvíld skilar blóðið um fjórðungi súrefnisins. Restin er varasjóður. <H b="Gu 498, 499" /></> : <>Hér er ferillinn brattur og lítil lækkun losar mikið súrefni. Vöðvi á fullri ferð fær þrefalt meira úr hverjum dropa en í hvíld. <H b="Gu 498" /></>}</Mal>
      <Graf k={KV} anlykils xn="Hlutþrýstingur súrefnis, mmHg" lysing="Súrefnismettun blóðrauða eftir hlutþrýstingi" ferlar={() => [{ n: 'Eðlilegt', l: '#8d6f6c', f: (x) => mettun(x) * 100, brot: true }, { n: 'Núna', l: '#ff7a6a', f: (x) => mettun(x, hr.current) * 100 }]} punktur={() => { const m = mettun(pr.current, hr.current) * 100; return [pr.current, m, `${Math.round(m)}%`] }} />
      <Takkar merki="Staður" kostir={STADIR.map((x) => [x[0], x[1]] as [string, string])} gildi={st} velja={(k) => setP(STADIR.find((x) => x[0] === k)![2])} /><Sledi n="Hlutþrýstingur súrefnis" v={p} set={setP} min={2} max={110} step={1} gildi={`${p} mmHg`} />
      <div className="valkostir i-rod" role="group" aria-label="Aðstæður">{HLID.map((x) => <button key={x[0]} type="button" aria-pressed={hl.includes(x[0])} onClick={() => setHl(hl.includes(x[0]) ? hl.filter((y) => y !== x[0]) : [...hl, x[0]])}>{x[1]}</button>)}</div>
      <Mal className="smatt">{hl.length ? <>Ferillinn færist til hægri og blóðrauðinn sleppir fyrr. Þetta gerist einmitt í vöðva sem vinnur. Áhrif koltvísýrings og sýru kallast Bohr-áhrif. <H b="Gu 499, 500" /></> : <>Prófaðu að breyta aðstæðum og sjáðu hvernig ferillinn færist. Um 98,5% súrefnisins ferðast með blóðrauða, því það leysist illa í vatni. <H b="Gu 499; 444" /></>}</Mal></>,
    vefur: <><h2>{vinna > 0.6 ? 'Vöðvinn dregur súrefnið til sín' : 'Súrefni út, koltvísýringur inn'}</h2><Mal>{vinna > 0.6 ? <>Hiti, sýra og koltvísýringur losa um súrefnið nákvæmlega þar sem þess er þörf. Þá skila sér 75 til 85% af því úr blóðinu. <H b="Gu 499" /></> : <>Blóðið kemur með 95 mmHg af súrefni en í vökvanum fyrir utan eru aðeins 40. Koltvísýringurinn fer hina leiðina, úr 46 í frumunni í 45 í blóðinu. <H b="Gu 496, 497" /></>}</Mal><Sledi n="Vinna vöðvans" v={vinna} set={setVinna} gildi={vinna < 0.3 ? 'hvíld' : vinna < 0.6 ? 'létt' : 'mikil'} />
      <ul className="lykill i-rod"><li><i style={{ background: '#ff7a6a' }} />Súrefni</li><li><i style={{ background: '#7fb4ff' }} />Koltvísýringur</li><li><i style={{ background: '#c9f06a' }} />Bíkarbónat</li></ul><Mal className="smatt">Hjartað eykur líka blóðflæðið sex- til sjöfalt, svo samtals fær þjálfað fólk allt að 20 sinnum meira súrefni út í vefina. <H b="Gu 498" /></Mal></>,
    co2: <><Takkar merki="Staður" kostir={[['v', 'Í vefjum'], ['l', 'Í lungum']]} gildi={lunga ? 'l' : 'v'} velja={(x) => setLunga(x === 'l')} /><h2>{lunga ? 'Allt gengur til baka' : 'Rauða blóðkornið breytir honum í bíkarbónat'}</h2><Mal>{lunga ? <>Súrefnið sest á blóðrauðann og hann sleppir H⁺ og koltvísýringi. Bíkarbónatið verður aftur að koltvísýringi sem þú andar frá þér. <H b="Gu 502, 503" /></> : <>Ensímið kolsýruanhýdrasi hraðar hvarfinu um það bil 5000-falt. Bíkarbónatið fer út í plasma og klóríð kemur inn í staðinn. <H b="Gu 502" /></>}</Mal>
      <div className="maelistikur">{([['Bíkarbónat', 70, '#c9f06a'], ['Bundið blóðrauða og próteinum', 23, '#d88a6a'], ['Uppleyst', 7, '#7fb4ff']] as const).map(([n, q, c]) => <div key={n}><span>{n}, {q}%</span><i className="an-striks"><u style={{ width: `${q}%`, background: c }} /></i></div>)}</div>
      <Mal className="smatt">{lunga ? <>Þegar súrefni ýtir koltvísýringi af blóðrauðanum kallast það Haldane-áhrif. Þau tvöfalda það sem blóðið tekur upp í vefjum og skilar í lungum. <H b="Gu 503" /></> : <>H⁺ binst blóðrauðanum, svo blóðið súrnar lítið: úr pH 7,41 í 7,37. <H b="Gu 502, 503" /></>}</Mal></>,
    co: <><h2>{co < 0.05 ? 'Eldur og útblástur mynda kolmónoxíð' : co < 0.35 ? 'Það sest í sæti súrefnisins' : co < 0.55 ? 'Helmingur sætanna er tekinn' : 'Lífshættulegt'}</h2><Mal>{co < 0.05 ? <>Það binst á sama stað og súrefnið en 200 til 250 sinnum fastar. <H b="Gu 501; 445" /></> : co < 0.35 ? <>Örlítið magn dugar til að taka sæti af súrefninu. <H b="Gu 501" /></> : <>Hlutþrýstingur súrefnis í blóðinu er samt eðlilegur. Efnanemarnir finna því ekkert og öndunin eykst ekki. Blóðið er líka áfram skærrautt. <H b="Gu 501" /></>}</Mal>
      <Graf k={KVCO} xn="Kolmónoxíð í blöðrum, mmHg" lysing="Hlutfall blóðrauða sem hefur bundið kolmónoxíð" ferlar={() => [{ n: 'CO', l: '#c8cce0', f: (x) => coHl(x) * 100 }]} punktur={() => [cp.current, coHl(cp.current) * 100, `${Math.round(coHl(cp.current) * 100)}%`]} /><Sledi n="Kolmónoxíð" v={co} set={setCo} min={0} max={0.8} gildi={`${co.toFixed(2).replace('.', ',')} mmHg`} />
      <Mal className="smatt">Um 0,6 mmHg geta verið banvæn. Meðferðin er hreint súrefni, sem ýtir gasinu hraðar af blóðrauðanum. Hringdu í 112 ef grunur er um eitrun. <H b="Gu 501" /></Mal></>,
  }
  const hem = syn === 'ferill' || syn === 'co'
  return <Leiksvid {...ramma} lykill={syn + (syn === 'ferill' ? hl.join() : syn === 'co2' ? lunga : '')} blad={<><Takkar merki="Sýn" kostir={SYNIR as unknown as [Syn, string][]} gildi={syn} velja={setSyn} />{syn === 'ferill' && <Mal className="smatt">Súrefni leysist illa í blóði. Blóðrauðinn ber því nær allt, en hann þarf líka að sleppa því á réttum stað. Veldu stað og sjáðu hve mikið hann lætur frá sér. <H b="Gu 495, 496" /></Mal>}{T[syn]}</>}>
    <Strigi key={hem ? 'hem' : syn} horn={hem ? HHB : syn === 'vefur' ? HV : HK} hlidrun={0.13} min={3} max={34} ljomi={0.25} lysing={SYNIR.find((x) => x[0] === syn)![1]}><Suspense fallback={null}>
      {hem ? <><Elta r={pr} til={syn === 'co' ? 100 : p} hradi={3} /><Elta r={hr} til={h} hradi={3} /><Elta r={sr} til={syn === 'co' ? 0.97 : S} /><Elta r={cp} til={co} hradi={3} /><Elta r={cr} til={syn === 'co' ? coHl(co) : 0} /><group scale={1.18}><Blodraudi o2={sr} co={cr} /></group><Laust p={pr} co={cr} />{!MJO && <Merki position={[HEM[0][0] * 1.18, HEM[0][1] * 1.18, 1]} hlid={190} texti="Hem með járni" flokkur="lina" />}</>
        : syn === 'vefur' ? <Vefur vinna={vinna} /> : <Korn lunga={lunga} />}
    </Suspense></Strigi>
  </Leiksvid>
}
