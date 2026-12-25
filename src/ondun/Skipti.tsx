import { Suspense, useMemo, useRef, useState, type MutableRefObject, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Hluti, MJO, Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useNet, type P3 } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { Leiksvid, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { useNafnaleikur } from '../svid/Nafnaleikur'
import { Nofn } from '../svid/Nofn'
import { Graf, type Kvardi } from './Graf'
import { BJART, DOKKT, Elta, korngeo, mettun } from './Likon'
import { Klasi, type Astand } from './Senur'

const SYNIR = [['himna', 'Himnan'], ['blodrur', 'Blöðrurnar'], ['stigi', 'Þrýstingurinn']] as const
type Syn = (typeof SYNIR)[number][0]
const LOG = [
  { id: 'vokvi', n: 'Vökvafilma', x: 'Þunnt lag af vökva með yfirborðsspennuefni klæðir blöðruna að innan. Súrefnið leysist fyrst upp hér.', b: 'Gu 489', p: [0.9, 2.95, 1.7], gerd: { a: '#a8dcf4', b: '#6fb4dc', tid: 2, hryf: 0.01, gljai: 1 } },
  { id: 'thekja', n: 'Blöðruþekja', x: 'Þekjan er gerð úr örþunnum frumum sem klæða nær allan vegginn.', b: 'Gu 489', p: [1.2, 2.42, 1.7], gerd: { a: '#f0a896', b: '#c46f68', tid: 2.4, hryf: 0.02, gljai: 0.6 } },
  { id: 'grunnur1', n: 'Grunnhimna þekjunnar', x: 'Þunnt net af próteinum sem þekjan situr á.', b: 'Gu 489', p: [1.5, 1.96, 1.7], gerd: { a: '#e8d08a', b: '#b89a4a', tid: 6, hryf: 0.02 } },
  { id: 'millivefur', n: 'Millivefur', x: 'Þröngt bil á milli himnanna. Það víkkar þegar vökvi safnast í lungun.', b: 'Gu 489, 490', p: [1.8, 1.72, 1.7], gerd: { a: '#c8b0dc', b: '#8a70a8', tid: 3, hryf: 0.02, gljai: 0.7 } },
  { id: 'grunnur2', n: 'Grunnhimna háræðarinnar', x: 'Hún liggur þétt við hina grunnhimnuna og rennur víða saman við hana.', b: 'Gu 489', p: [2.1, 1.42, 1.7], gerd: { a: '#e8d08a', b: '#b89a4a', tid: 6, hryf: 0.02 } },
  { id: 'aedathel', n: 'Æðaþel', x: 'Innsta lagið er veggur háræðarinnar. Hér fer súrefnið út í blóðið.', b: 'Gu 489', p: [2.4, 1, 1.7], gerd: { a: '#e0685e', b: '#9a3434', tid: 2.4, hryf: 0.02, gljai: 0.7 } },
] as const
const L = 7.6, INN = 40, UT = 104
/** Hve hratt blóðið mettast eftir háræðinni. Í hvíld er það jafnt loftinu eftir um þriðjung leiðarinnar (Guyton 495). */
const hradi = (th: number, bl: number) => 11 / th / (1 + 1.6 * bl)
const thrA = (u: number, k: number) => UT - (UT - INN) * Math.exp(-k * Math.max(0, u))
type R = MutableRefObject<number>

function Himnan({ th, bl, valid, onVelja }: { th: R; bl: R; valid: string | null; onVelja?: (id: string) => void }) {
  const g = useNet('ondunarhimna'), upp = useRef<(THREE.Group | null)[]>([]), mill = useMemo(() => { const m = g.millivefur.clone(), n = m.attributes.normal, p = m.attributes.position; return { m, y: Float32Array.from({ length: p.count }, (_, i) => p.getY(i)), w: Float32Array.from({ length: p.count }, (_, i) => Math.max(0, Math.min(1, n.getY(i) * 0.8 + 0.5))), d: 0 } }, [g]), t = useRef(0), N = 7
  const d = () => (th.current - 1) * 0.42, k = () => hradi(th.current, bl.current), xk = (i: number) => ((slembi(i, 1) * 0.06 + i / N + t.current) % 1) * 2 * L - L
  useFrame((_, dt) => { t.current += Math.min(dt, 0.05) * (0.045 + 0.075 * bl.current); upp.current.forEach((m) => { if (m) m.position.y = d() }); const e = d(); if (Math.abs(e - mill.d) > 0.002) { mill.d = e; const p = mill.m.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, mill.y[i] + e * mill.w[i]); p.needsUpdate = true } })
  const lag = (i: number) => { const x = LOG[i]; return <Hluti geo={x.id === 'millivefur' ? mill.m : g[x.id]} gerd={x.gerd} valid={valid === x.id} birta={x.id === 'vokvi' ? 0.55 : 1} onVelja={onVelja && (() => onVelja(x.id))} /> }
  const sx = (i: number, n: number, K: number) => { const u = slembi(i, n); return -Math.log(1 - u * (1 - Math.exp(-K))) / K }
  return <group>
    <group ref={(m) => { upp.current[0] = m }}>{lag(0)}{lag(1)}{lag(2)}<Hluti geo={g.kjarnar} gerd={{ a: '#7b4a9a', b: '#4c2b6c', tid: 5, hryf: 0.02 }} birta={0} /></group>{lag(3)}{lag(4)}{lag(5)}<Hluti geo={g.nedriveggur} gerd={LOG[5].gerd} />
    <Agnir n={N} litur="#fff" lita={(i, q) => q.copy(DOKKT).lerp(BJART, Math.max(0, Math.min(1, (mettun(thrA((xk(i) + L) / (2 * L), k())) - 0.75) / 0.22)))} f={(i, q, o) => { const x = xk(i); o.position.set(x, -0.36 + 0.06 * Math.sin(q + i), 0.1 * Math.sin(i * 2)); o.rotation.set(0.35 + 0.1 * Math.sin(q * 0.7 + i), 0, 1.15 + 0.2 * slembi(i, 3)); o.scale.setScalar(0.92 * Math.min(1, (L - Math.abs(x)) / 0.7)) }}><primitive object={korngeo()} attach="geometry" /></Agnir>
    <Agnir n={130} litur="#ff7a6a" ljos={0.6} f={(i, q, o) => { const u = (slembi(i) + q * 0.13) % 1, K = k(), D = 4.6 + d(), a = sx(i + Math.floor(slembi(i) + q * 0.13) * 131, 5, K); o.position.set(-L + 2 * L * Math.min(0.99, a) + 0.25 * Math.sin(q * 2 + i) + u * 0.5 * (1 + bl.current), D - u * (D + 0.1), (slembi(i, 6) - 0.5) * 2.9); o.scale.setScalar(Math.min(1, u / 0.1, (1 - u) / 0.12)) }}><sphereGeometry args={[0.075, 12, 9]} /></Agnir>
    <Agnir n={90} litur="#7fb4ff" ljos={0.6} f={(i, q, o) => { const u = (slembi(i, 9) + q * 0.15) % 1, D = 4.6 + d(); o.position.set(-L + 2 * L * sx(i, 7, 6), -0.1 + u * D, (slembi(i, 8) - 0.5) * 2.9); o.scale.setScalar(Math.min(1, u / 0.1, (1 - u) / 0.12)) }}><sphereGeometry args={[0.075, 12, 9]} /></Agnir></group>
}

const SJUK: Record<Exclude<Astand, 'vefur'>, { n: string; t: string; b: string }> = {
  heil: { n: 'Heilbrigð', t: 'Hlutþrýstingur súrefnis er 104 mmHg í blöðrunni en 40 í blóðinu sem kemur inn. Súrefnið flæðir því hratt yfir. Koltvísýringur fer hina leiðina, úr 45 í 40.', b: 'Gu 495, 496' },
  astmi: { n: 'Astmi', t: 'Vöðvinn í berklingunum herpist, veggurinn bólgnar og þykkt slím fyllir þá. Loftið kemst illa inn og enn verr út.', b: 'Gu 520' },
  berkjubolga: { n: 'Langvinn berkjubólga', t: 'Reykur lamar bifhárin og eykur slímið. Slím og bólga þrengja smáa loftvegi.', b: 'Gu 517' },
  themba: { n: 'Lungnaþemba', t: 'Veggirnir á milli blaðranna eyðast. Yfirborðið getur minnkað fimmfalt og háræðunum fækkar um leið.', b: 'Gu 490, 517, 518' },
  bolga: { n: 'Lungnabólga', t: 'Himnan verður lek og blöðrurnar fyllast af vökva og frumum. Blóðið streymir fram hjá án þess að fá súrefni.', b: 'Gu 518, 519' },
  fjall: { n: 'Á háu fjalli', t: 'Í rúmum 6000 metrum er hlutþrýstingur súrefnis í lofti aðeins 73 mmHg í stað 159. Minna rekur súrefnið yfir himnuna.', b: 'Gu 528' },
}
const STIGI: [string, number, number, string, string][] = [['Loftið úti', 159, 0.3, 'Um 21% loftsins er súrefni. Restin er nær öll köfnunarefni.', 'Gu 487'], ['Rakt loft í barka', 149, 0.3, 'Vatnsgufa bætist við og þynnir allar hinar lofttegundirnar.', 'Gu 487'], ['Lungnablöðrur', 104, 40, 'Hver andardráttur endurnýjar aðeins um sjöunda hluta loftsins sem er fyrir. Þess vegna sveiflast þrýstingurinn lítið.', 'Gu 487, 488'], ['Slagæðablóð', 95, 40, 'Um 2% blóðsins fara fram hjá blöðrunum og blandast aftur við. Því fellur þrýstingurinn úr 104 í 95.', 'Gu 496'], ['Millifrumuvökvi', 40, 45, 'Súrefnið flæðir úr háræðunum út í vökvann á milli frumnanna.', 'Gu 496'], ['Inni í frumunum', 23, 46, 'Frumurnar þurfa aðeins 1 til 3 mmHg, svo hér er samt nóg til vara.', 'Gu 497']]
const KV: Kvardi = { ny: 'mmHg', x: [0, 1], y: [30, 110], xs: [[0, 'Inn'], [0.333, '⅓'], [1, 'Út']], ys: [[40, '40'], [70, '70'], [104, '104']] }
const HH: Horn = { fra: [2.4, 4.8, 16.6], a: [0.2, 1, 0] }, KL: Horn = { fra: [0, 0.6, 13], a: [0, 0.4, 0] }

export default function Skipti({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn0] = useState<Syn>(() => undirslod(SYNIR.map((x) => x[0]), 'himna')), [th, setTh] = useState(1), [bl, setBl] = useState(0), [lag, setLag] = useState<string | null>(null), [ast, setAst] = useState<Exclude<Astand, 'vefur'>>('heil'), [st, setSt] = useState(2)
  const t = useRef(1), b = useRef(0), leikur = useNafnaleikur(LOG as unknown as { id: string; n: string; x: string; b: string }[], { fjoldi: 6 }), G = LOG.find((x) => x.id === lag), endi = thrA(1, hradi(th, bl)), M = Math.round(mettun(endi) * 100)
  const setSyn = (x: Syn) => { setSyn0(x); leikur.haetta() }, S = STIGI[st]
  const lykill = <ul className="lykill i-rod"><li><i style={{ background: '#ff7a6a' }} />Súrefni</li><li><i style={{ background: '#7fb4ff' }} />Koltvísýringur</li></ul>
  const T: Record<Syn, ReactNode> = {
    himna: leikur.virkt ? leikur.blad : <><h2>{G ? G.n : endi > 101 ? 'Blóðið fyllist á augabragði' : endi > 90 ? 'Það tekur lengri tíma' : 'Blóðið nær ekki að jafnast við loftið'}</h2><Mal>{G ? <>{G.x} <H b={G.b} /></> : endi > 101 ? <>Himnan er aðeins um 0,6 míkrómetrar. Í hvíld er blóðið komið í jafnvægi við loftið eftir þriðjung leiðarinnar, svo mikið er til vara. <H b="Gu 489, 495" /></> : <>Þykkari himna hægir á súrefninu. Þess vegna finnur fólk oft fyrst fyrir mæði við áreynslu, þegar blóðið staldrar styttra við. <H b="Gu 481, 490, 495" /></>}</Mal>
      <Graf k={KV} anlykils xn="Leiðin eftir háræðinni" lysing="Hlutþrýstingur súrefnis í blóðinu eftir háræðinni" ferlar={() => [{ n: 'Í hvíld og heilbrigt', l: '#8d6f6c', f: (u) => thrA(u, hradi(1, 0)), brot: true }, { n: 'Núna', l: '#ff7a6a', f: (u) => thrA(u, hradi(t.current, b.current)) }]} punktur={() => { const e = thrA(1, hradi(t.current, b.current)); return [1, e, `${Math.round(e)}`] }} />
      <Sledi n="Þykkt himnunnar" v={th} set={(v) => { setTh(v); setLag(null) }} min={1} max={6} step={0.1} gildi={th < 1.2 ? 'eðlileg' : `${th.toFixed(1).replace('.', ',')}-föld`} /><Sledi n="Blóðflæði" v={bl} set={(v) => { setBl(v); setLag(null) }} gildi={bl < 0.2 ? 'hvíld' : bl < 0.7 ? 'ganga' : 'mikil áreynsla'} />
      <div className="takkar"><button type="button" className="adal" onClick={() => { setLag(null); setTh(1); leikur.byrja() }}>Nafnaleikur</button></div>{lykill}
      <Mal className="smatt">Blóðkornið er um 0,8 sekúndur í háræðinni í hvíld en 0,3 við mikla áreynslu. Mettun blóðrauðans við útganginn er hér um {M}%. Ferillinn er einfaldaður. <H b="Gu 480, 495" /></Mal></>,
    blodrur: <><h2>{SJUK[ast].n}</h2><Mal>{SJUK[ast].t} <H b={SJUK[ast].b} /></Mal><Takkar merki="Ástand" kostir={(Object.keys(SJUK) as (keyof typeof SJUK)[]).map((n) => [n, SJUK[n].n])} gildi={ast} velja={setAst} />{lykill}</>,
    stigi: <><h2>{S[0]}</h2><Mal className="lagmark">{S[3]} <H b={S[4]} /></Mal><div className="ondunstigi" role="group" aria-label="Staður">{STIGI.map((x, i) => <button key={x[0]} type="button" aria-pressed={i === st} onClick={() => setSt(i)}><span>{x[0]}</span><i><u style={{ width: `${(x[1] / 160) * 100}%`, background: '#ff7a6a' }} /></i><b>{x[1]}</b><i><u style={{ width: `${(x[2] / 160) * 100}%`, background: '#7fb4ff' }} /></i><b>{x[2] < 1 ? '0,3' : x[2]}</b></button>)}</div>{lykill}
      <Mal className="smatt">Tölurnar eru hlutþrýstingur í mmHg. Lofttegund flæðir alltaf þangað sem þrýstingur hennar er lægri. Koltvísýringur flæðir um 20 sinnum hraðar yfir himnuna, svo honum dugar lítill munur. <H b="Gu 487, 491, 496" /></Mal></>,
  }
  const val = leikur.virkt ? leikur.lyst : lag, nofn = leikur.virkt ? (leikur.nofn ? LOG.filter((x) => x.id === leikur.lyst) : []) : MJO && !lag ? [] : MJO ? LOG.filter((x) => x.id === lag) : LOG
  return <Leiksvid {...ramma} lykill={syn + leikur.lykill + (syn === 'himna' ? lag ?? '' : syn === 'blodrur' ? ast : st)} blad={<>{!leikur.virkt && <Takkar merki="Sýn" kostir={SYNIR as unknown as [Syn, string][]} gildi={syn} velja={setSyn} />}{T[syn]}</>}>
    {syn === 'himna' ? <Strigi key="h" horn={HH} hlidrun={0.13} min={4} max={34} ljomi={0.25} lysing="Öndunarhimnan á milli lofts og blóðs, mikið stækkuð"><Suspense fallback={null}><Elta r={t} til={th} /><Elta r={b} til={bl} /><Himnan th={t} bl={b} valid={val} onVelja={(id) => (leikur.virkt ? leikur.smella(id) : setLag(id === lag ? null : id))} />
      {nofn.length > 0 && <Nofn listi={nofn.map((x, i) => ({ id: x.id, p: [x.p[0], x.p[1] + (i < 3 ? (th - 1) * 0.42 : 0), x.p[2]] as P3, texti: x.n, hlid: 1, bent: x.id === val }))} jadar={90} onSmell={leikur.virkt ? undefined : (id) => setLag(id === lag ? null : id)} />}{!MJO && !leikur.virkt && <><Merki position={[-1, 4.7 + (th - 1) * 0.42, 0]} texti="Loft í blöðrunni" flokkur="daufur" /><Merki position={[-1, -2.2, 1.7]} texti="Blóð í háræð" flokkur="daufur" /></>}</Suspense></Strigi>
      : <Strigi key="k" horn={KL} hlidrun={0.12} ljomi={0.35} lysing="Berklingur og lungnablöðrur"><Klasi a={syn === 'stigi' ? 'heil' : ast} /></Strigi>}
  </Leiksvid>
}
