import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { MJO, useKynning, type Hluti } from '../liffaerin/Kynning'
import { Merki } from '../svid/Merki'
import { Prof, type Spurn } from '../svid/Prof'
import MeiosaSena, { kynfrumur, mei, VIDMID } from './MeiosaSena'
import MitosaSena, { LITN, timi } from './MitosaSena'

type Ham = 'heild' | 'mitosa' | 'meiosa' | 'kyn' | 'saman' | 'prof'
const HAMIR: [Ham, string][] = [['heild', 'Frumuskipting'], ['mitosa', 'Mítósa'], ['meiosa', 'Meiósa'], ['kyn', 'Búa til kynfrumur'], ['saman', 'Mítósa eða meiósa'], ['prof', 'Prófa mig']]
/** Kynningin fremst: báðar skiptingarnar hlið við hlið. */
const KYN: Hluti[] = [
  { id: 'mitosa', n: 'Mítósa', x: 'Ein fruma verður að tveimur með sama erfðaefni. Þannig vex líkaminn og þannig fyllist í skörðin þegar frumur deyja. Nýju frumurnar fá öll sömu genin og geta því tekið við verkinu.', b: '59; Al 622, 705', p: [-1.75, 2.6, 0], hl: -70 },
  { id: 'meiosa', n: 'Meiósa', x: 'Fer aðeins fram í kynkirtlunum og býr til sáðfrumur og eggfrumur. Fruman skiptir sér tvisvar og endar með 23 litninga í stað 46. Þegar sáðfruma og eggfruma renna saman verða þeir aftur 46.', b: 'Al 180, 646, 647, 650', p: [-1.45, -2.1, 0], hl: -70 },
]
const MIT_FASAR: { t: string; fra: number; x: string }[] = [
  { t: 'Interfasi', fra: 0, x: 'Fruman vex, afritar DNA sitt og tvöfaldar geislaskautið. Litningarnir eru óþéttir innan kjarnahjúpsins svo hægt er að lesa genin.' },
  { t: 'Prófasi', fra: 0.16, x: 'Afritaðir litningar (tveir systurlitningsþræðir tengdir með cohesin-próteinum) þéttast. Örpípluspóla myndast frá geislaskautunum tveimur. Strax á eftir brotnar kjarnahjúpurinn niður svo spólan nái til litninganna.' },
  { t: 'Metafasi', fra: 0.44, x: 'Spóluþræðir frá gagnstæðum endum festast á þráðhöft systurlitningsþráðanna og toga þá á nákvæma miðlínu frumunnar. Spennan staðfestir að allt sé rétt fest áður en skipt er.' },
  { t: 'Anafasi', fra: 0.57, x: 'Cohesin-tengin eru klippt í sundur samtímis. Systurlitningsþræðirnir skiljast að, spóluþræðirnir styttast og skautin færast fjær hvort öðru svo hvort safn dregst að sínum enda.' },
  { t: 'Telófasi', fra: 0.74, x: 'Bæði litningasöfnin eru komin að skautunum. Nýr kjarnahjúpur lokast um hvorn kjarna og samdráttarhringur úr aktíni og mýósíni byrjar að myndast undir frumuhimnunni.' },
  { t: 'Tvær frumur', fra: 0.92, x: 'Samdráttarhringurinn herðir að um miðjuna og klýfur umfrymið í tvennt. Eftir standa tvær erfðafræðilega eins tvílitna dótturfrumur.' },
]
const MEI_FASAR: { t: string; s: string; fra: number; x: string; b: string }[] = [
  { t: 'Interfasi', s: 'Interfasi', fra: 0, x: 'DNA er afritað einu sinni áður en tvær skiptingar hefjast. Hver litningur er nú úr tveimur eins systurlitningsþráðum og fruman er tvílitna (2n).', b: 'Al 650, 651' },
  { t: 'Prófasi I', s: 'Pró I', fra: 0.07, x: 'Samstæðir litningar (einn frá móður og einn frá föður) parast og skiptast á genabútum með víxlun. Víxlstaðirnir halda parinu saman þar til spólan skilur það að.', b: 'Al 651–653' },
  { t: 'Metafasi I', s: 'Meta I', fra: 0.3, x: 'Pör samstæðra litninga raðast hlið við hlið á miðjuna, en tilviljun ræður hvoru megin móður- og föðurlitningur snúa. Í mítósu raðast stakir litningar.', b: 'Al 650, 653' },
  { t: 'Anafasi I', s: 'Ana I', fra: 0.38, x: 'Samstæðu litningarnir dragast hvor til síns skauts en systurlitningsþræðirnir hanga enn saman á þráðhaftinu. Hér helmingast litningafjöldinn.', b: 'Al 653, 654' },
  { t: 'Telófasi I', s: 'Teló I', fra: 0.49, x: 'Tvær einlitna (n) dótturfrumur verða til, en hver litningur er enn úr tveimur systurlitningsþráðum. Engin ný DNA-afritun fer fram fyrir seinni skiptinguna.', b: 'Al 650, 654' },
  { t: 'Prófasi II', s: 'Pró II', fra: 0.59, x: 'Seinni skiptingin hefst skömmu síðar í báðum frumunum án þess að DNA sé afritað aftur. Hún gengur fyrir sig eins og mítósa.', b: 'Al 654' },
  { t: 'Metafasi II', s: 'Meta II', fra: 0.66, x: 'Stakir litningar raðast á miðju spólunnar og þráðhöft systurlitningsþráðanna tengjast gagnstæðum endum.', b: 'Al 654' },
  { t: 'Anafasi II', s: 'Ana II', fra: 0.71, x: 'Tengin í þráðhaftinu brotna niður og nú dragast systurlitningsþræðirnir sjálfir í hvora sína dótturfrumuna.', b: 'Al 654' },
  { t: 'Telófasi II', s: 'Teló II', fra: 0.82, x: 'Kjarnahjúpur myndast um hvert safn og frumurnar skiptast.', b: 'Al 650, 654' },
  { t: 'Fjórar frumur', s: 'Fjórar', fra: 0.94, x: 'Útkoman eru fjórar einlitna (n) kynfrumur sem allar eru erfðafræðilega ólíkar, hver með 23 staka litninga hjá manni.', b: 'Al 647, 650' },
]
const EGG: Record<number, string> = {
  1: 'Eggmóðurfruman stöðvast í prófasa I þegar við fæðingu og bíður þar til hormón kynþroskans vekja eggbúið.', 4: 'Meiósa I klárast rétt fyrir egglos með mjög ójafnri skiptingu: önnur fruman heldur umfryminu en hin verður fyrsta skautfruman.',
  6: 'Eggfruman (með 23 litninga) losnar við egglos og lýkur meiósu II aðeins ef sáðfruma kemst inn í hana.', 9: 'Eftir verður ein stór, næringarrík eggfruma en afgangserfðaefnið fer út í litlar skautfrumur.',
}
const mitFasi = (p: number) => MIT_FASAR.reduce((r, f, i) => (p >= f.fra ? i : r), 0)
const meiFasi = (p: number) => MEI_FASAR.reduce((r, f, i) => (p >= f.fra ? i : r), 0)
const HORN_MIT: Horn = { fra: [1.5, 3.2, 17], a: [0, 0, 0] }
const HORN_MEI: Horn = { fra: [1.2, 1.1, 21], a: [0, -0.75, 0] }
const NAER: Horn = { fra: [0.5, 0.5, 10.5], a: [0, -0.1, 0] }
const SAMAN: Horn = { fra: [0.4, 0, 21], a: [0, -0.8, 0] }
const KHORN: Record<string, Horn> = { mitosa: { fra: [0.4, 3, 13], a: [0, 2.4, 0] }, meiosa: { fra: [0.4, -1.8, 13], a: [0, -2.4, 0] } }
/** Hvað gerist ef litningarnir skiljast ekki rétt að. */
const BREGST = { mit: 'Fari litningur rangt fær önnur fruman auka eintak en hina vantar það. Þá verður of mikið eða of lítið til af próteinunum sem hann geymir uppskrift að, og það skaðar yfirleitt frumuna.', mei: 'Stundum skiljast tveir samstæðir litningar ekki að. Þá fær ein kynfruma tvö eintök og önnur ekkert. Flestir slíkir fósturvísar deyja, en með þrjú eintök af litningi 21 getur barn fæðst með Downs-heilkenni.' }

function nyrMitFasi() {
  const n = [0, 1, 2, 3, 4].filter((x) => x !== mitFasi(timi.p)), v = n[Math.floor(Math.random() * n.length)], a = MIT_FASAR[v].fra, b = MIT_FASAR[v + 1].fra
  timi.p = a + (b - a) * (v === 1 ? 0.55 + Math.random() * 0.2 : 0.45 + Math.random() * 0.2)
  timi.spilar = false
}

/** Spurningin, hvar myndin stendur á meðan spurt er og hvað sést eftir svar. Myndin má ekki gefa svarið eða vísa á rangt svar. */
type Profspurn = [Spurn, number, { p: number; egg: boolean }?]
const S = (p: number, i: number, o: string[]): Profspurn => [{ q: 'Hvaða fasi er á myndinni?', o: [MEI_FASAR[i].t, ...o], x: MEI_FASAR[i].x, b: MEI_FASAR[i].b }, p]
const T = (q: string, o: string[], x: string, b: string, p = 0, eftir?: Profspurn[2]): Profspurn => [{ q, o, x, b }, p, eftir]
const SP: Profspurn[] = [
  S(0.27, 1, ['Prófasi II', 'Metafasi I', 'Interfasi']), S(0.35, 2, ['Metafasi II', 'Anafasi I', 'Prófasi I']), S(0.45, 3, ['Anafasi II', 'Telófasi I', 'Metafasi I']), S(0.69, 6, ['Metafasi I', 'Anafasi II', 'Prófasi II']), S(0.78, 7, ['Anafasi I', 'Telófasi II', 'Metafasi II']),
  T('Hvað skilst að í anafasa I?', ['Samstæðir litningar', 'Systurlitningsþræðir', 'Kjarnakorn', 'Deilikorn'], 'Systurlitningsþræðirnir skiljast ekki að fyrr en í anafasa II.', 'Al 653, 654', 0.44),
  T('Hvenær verður víxlun?', ['Í prófasa I', 'Í prófasa II', 'Í metafasa I', 'Í interfasa'], 'Víxlun verður þegar samstæðir litningar parast og mynda víxlstaði.', 'Al 652, 653', 0.28),
  T('Hve marga litninga hefur sáðfruma manns?', ['23', '46', '92', '22'], 'Kynfrumur eru einlitna (n). Við frjóvgun verða litningarnir aftur 46 (2n).', 'Al 180, 647; Gu 1003', 0, { p: 1, egg: false }),
  T('Hver er útkoma mítósu?', ['Tvær eins tvílitna frumur', 'Fjórar ólíkar einlitna frumur', 'Tvær einlitna frumur', 'Fjórar eins tvílitna frumur'], 'Meiósa gefur hins vegar fjórar ólíkar einlitna frumur.', 'Al 622, 650'),
  T('Hve margar eggfrumur verða úr einni eggmóðurfrumu?', ['Ein', 'Tvær', 'Fjórar', 'Átta'], 'Hinar verða skautfrumur svo eggfruman haldi næringu og umfrymi.', 'Gu 1003; 546', 0, { p: 1, egg: true }),
  T('Hvenær lýkur eggfruman meiósu II?', ['Þegar sáðfruma kemst inn í hana', 'Fyrir fæðingu', 'Við egglos', 'Við kynþroska'], 'Meiósa I klárast rétt fyrir egglos en meiósa II aðeins við frjóvgun.', 'Gu 1003; 546', 0, { p: 1, egg: true }),
  T('Hvað eru samstæðir litningar?', ['Litningar með sömu gen, einn frá hvoru foreldri', 'Tveir eins þræðir á sama þráðhafti', 'Litningar í tveimur systurfrumum', 'Tveir X-litningar'], 'Annar kemur frá móður og hinn frá föður. Tveir afritaðir þræðir á sama litningi eru systurlitningsþræðir.', 'Al 180, 651', 0.28),
]
const ANNAR = [['#8a5cf0', '#c05cf0'], ['#3fae5a', '#8fbe3a']]
function Kyn({ g, hinn, staerd = 44 }: { g: number[]; hinn?: number[]; staerd?: number }) {
  const lit = (k: number, f: number) => LITN[k * 2 + f].c, r = (x: number, k: number, a: string, b: string) => { const h = k ? 17 : 27; return <g key={x}><clipPath id={`k${x}${a.slice(1)}${b.slice(1)}`}><rect x={x} y={22 - h / 2} width="6" height={h} rx="3" /></clipPath><g clipPath={`url(#k${x}${a.slice(1)}${b.slice(1)})`}><rect x={x} y={22 - h / 2} width="6" height={h * 0.74} fill={a} /><rect x={x} y={22 - h / 2 + h * 0.74} width="6" height={h * 0.26} fill={b} /></g></g> }
  return <svg width={staerd} height={staerd} viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="20.5" fill="rgba(150,90,200,.18)" stroke="rgba(230,190,255,.6)" />{r(hinn ? 8 : 13, 0, lit(0, g[0]), lit(0, g[1]))}{r(hinn ? 24 : 25, 1, lit(1, g[2]), lit(1, g[3]))}{hinn && <>{r(15, 0, ANNAR[hinn[0]][0], ANNAR[hinn[1]][0])}{r(31, 1, ANNAR[hinn[2]][1], ANNAR[hinn[3]][1])}</>}</svg>
}
/** hring: skiptingin byrjar aftur þegar hún er búin. */
const Samstilling = ({ hring }: { hring?: boolean }) => { const bid = useRef(0); useFrame((_, dt) => { timi.spilar = false; timi.p = mei.p; if (hring && mei.p >= 0.999) { bid.current += dt; if (bid.current > 2.5) { mei.p = 0; mei.spilar = true } } else bid.current = 0 }, -1); return null }

const lesaHam = (): Ham => {
  const [k, u] = location.hash.replace(/^#\/?/, '').split('/')
  if (k === 'meiosa') return 'meiosa'
  if (k === 'mitosa') return 'mitosa'
  return HAMIR.some(([x]) => x === u) ? (u as Ham) : 'heild'
}

export default function Frumuskipting({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState<Ham>(lesaHam), hamur = useRef(ham)
  hamur.current = ham
  const [pm, setPm] = useState(0), [spilarM, setSpilarM] = useState(true)
  const [p, setP] = useState(0), [spilar, setSpilar] = useState(true), [egg, setEgg] = useState(false)
  const [profGerd, setProfGerd] = useState<'meiosa' | 'mitosa'>('meiosa')
  const [q, setQ] = useState({ rett: 0, alls: 0, svar: -1 })
  const [val, setVal] = useState({ snua: [0, 0], vixl: [false, false] }), [fundnar, setFundnar] = useState<string[]>([]), [valin, setValin] = useState<number[] | null>(null), [ok, setOk] = useState<number[] | null>(null)

  const kyn = useKynning(KYN, { n: 'Líkaminn er alltaf að skipta um frumur', allt: 'Báðar', smatt: 'Smelltu á aðra skiptinguna til að sjá til hvers hún er.', texti: <><Mal>Frumur slitna og deyja alla ævi. Nýjar verða til þegar fruma afritar erfðaefnið sitt og skiptir sér í tvennt. Yfirhúðin endurnýjast þannig á um tveimur mánuðum. <H b="59; Al 705" /></Mal>
    <Mal>Stöðvist skiptingarnar, eins og við mikla geislun, verður slímhúð þarmanna ber á nokkrum dögum og líkaminn tapar miklum vökva. Skipti frumur sér þegar þær eiga ekki að gera það getur orðið til æxli. <H b="Al 705, 713" /></Mal></> })
  /** Hreyfingin stoppar í lok hvers fasa. Spili hún aftur þaðan heldur hún áfram inn í næsta fasa. */
  const fasi = useRef({ mit: 0, mei: 0 }), inn = (p: number, f: { fra: number }[]) => (p >= 0.999 ? 0 : f.find((x) => x.fra > p && x.fra - p < 0.002)?.fra ?? p)
  const spilaM = (v: boolean) => { if (v) { timi.p = inn(timi.p, MIT_FASAR); fasi.current.mit = mitFasi(timi.p) } timi.spilar = v; setSpilarM(v) }
  const spila = (v: boolean) => { if (v) { mei.p = mei.hand ? (mei.p >= 0.999 ? 0 : mei.p) : inn(mei.p, MEI_FASAR); fasi.current.mei = meiFasi(mei.p) } mei.spilar = v; setSpilar(v) }
  const nyKyn = (v = val) => { Object.assign(mei, { p: VIDMID, spilar: false, hand: true, egg: false, snua: [...v.snua], vixl: [...v.vixl], radad: [1, 1, 1, 1].map(() => (Math.random() < 0.5 ? -1 : 1)) }); setVal(v); setValin(null); setOk(null); setP(VIDMID) }

  const stillaHam = (h: Ham) => {
    setHam(h); kyn.nulla(); setQ({ rett: 0, alls: 0, svar: -1 })
    Object.assign(mei, { hand: false, egg: false, snua: [0, 0], vixl: [true, true], radad: [1, 1, 1, 1] }); setEgg(false)
    if (h === 'mitosa') { timi.p = 0; spilaM(true) }
    else if (h === 'kyn') { setFundnar([]); mei.kx = [0, 0]; nyKyn({ snua: [0, 0], vixl: [false, false] }) }
    else if (h === 'prof') { mei.p = 0; spila(false); setProfGerd('meiosa') }
    else { mei.p = 0; spila(true) }
  }

  useEffect(() => {
    timi.p = 0; timi.spilar = true
    mei.hand = false; mei.egg = false; mei.snua = [0, 0]; mei.vixl = [true, true]; mei.radad = [1, 1, 1, 1]; mei.p = 0; mei.spilar = true
    const id = setInterval(() => {
      const h = hamur.current, a = mitFasi(timi.p), b = meiFasi(mei.p)
      if (h === 'mitosa' && timi.spilar && a > fasi.current.mit) { timi.p = MIT_FASAR[a].fra - 0.001; timi.spilar = false }
      if (h === 'meiosa' && mei.spilar && b > fasi.current.mei) { mei.p = MEI_FASAR[b].fra - 0.001; mei.spilar = false }
      setPm(timi.p); setSpilarM(timi.spilar); setP(mei.p); setSpilar(mei.spilar) }, 60)
    return () => { clearInterval(id); mei.hand = false }
  }, [])
  useEffect(() => {
    const f = () => { const [k] = location.hash.replace(/^#\/?/, '').split('/'); if (k === 'frumuskipting' || k === 'mitosa' || k === 'meiosa') stillaHam(lesaHam()) }
    addEventListener('hashchange', f); return () => removeEventListener('hashchange', f)
  }, [])

  const im = mitFasi(pm), fm = MIT_FASAR[im]
  const i = meiFasi(p), f = MEI_FASAR[i], buid = ham === 'kyn' && p >= 0.999
  const nu = useMemo(() => (buid ? kynfrumur() : []), [buid])
  useEffect(() => { if (nu.length) setFundnar((x) => [...new Set([...x, ...nu.map((g) => g.join(''))])]) }, [nu])
  const setja = (v: typeof val) => { if (mei.p > VIDMID + 0.01) return; mei.snua = [...v.snua]; mei.vixl = [...v.vixl]; setVal(v) }

  const mitStika = (
    <div className="timalina">
      <input type="range" min="0" max="1" step="0.001" value={pm} aria-label="Framvinda mítósu" aria-valuetext={fm.t} onChange={(e) => { timi.p = +e.target.value; setPm(timi.p); spilaM(false) }} />
      <div>{MIT_FASAR.map((x, j) => <button key={x.t} type="button" aria-pressed={im === j} style={{ width: `${((MIT_FASAR[j + 1]?.fra ?? 1) - x.fra) * 100}%` }} onClick={() => { timi.p = x.fra + 0.001; spilaM(true) }}>{x.t}</button>)}</div>
    </div>
  )
  const meiStika = (
    <div className="timalina meiosa">
      <input type="range" min="0" max="1" step="0.001" value={p} aria-label="Framvinda meiósu" aria-valuetext={f.t} onChange={(e) => { mei.p = +e.target.value; setP(mei.p); spila(false) }} />
      <div style={{ minWidth: 0 }}>{MEI_FASAR.map((x, j) => <button key={x.t} type="button" aria-pressed={i === j} title={x.t} style={{ overflow: MJO ? 'visible' : undefined, width: `${((MEI_FASAR[j + 1]?.fra ?? 1) - x.fra) * 100}%` }} onClick={() => { mei.p = x.fra + 0.001; spila(true) }}>{MJO ? x.t : x.s}</button>)}</div>
    </div>
  )

  const svarad = q.svar >= 0
  const blad = ham === 'heild' ? kyn.blad : ham === 'mitosa' ? (
    <><h2>{fm.t}</h2>{im === 0 && <Mal className="smatt">Markmiðið er tvær frumur með nákvæmlega sama erfðaefni. Fylgdu litningunum skref fyrir skref. <H b="Al 622" /></Mal>}<Mal>{fm.x} <H b="Al 620–625" /></Mal>{im === 3 && <Mal>{BREGST.mit} <H b="Al 619, 780" /></Mal>}
      <div className="takkar"><button type="button" className="adal" onClick={() => { if (spilarM) timi.p = MIT_FASAR[im + 1]?.fra ?? 0; spilaM(true) }}>{im < MIT_FASAR.length - 1 ? 'Næsta skref' : 'Byrja aftur'}</button></div>
      <Mal className="smatt">Hér eru teiknaðir fjórir litningar svo hægt sé að fylgja þeim. Líkamsfrumur manna hafa 46. <H b="Al 180" /></Mal></>
  ) : ham === 'meiosa' ? (
    <><div className="valkostir i-rod" role="group" aria-label="Kynfrumur"><button type="button" aria-pressed={!egg} onClick={() => { mei.egg = false; setEgg(false) }}>Sáðfrumur</button><button type="button" aria-pressed={egg} onClick={() => { mei.egg = true; setEgg(true) }}>Eggfruma</button></div>
      <h2>{f.t}</h2>{i === 0 && <Mal className="smatt">Markmiðið er kynfrumur með helmingi litninganna. Þá fær barnið jafn marga litninga og foreldrarnir. <H b="Al 646, 647" /></Mal>}<Mal>{f.x} <H b={f.b} /></Mal>{i === 3 && <Mal>{BREGST.mei} <H b="Al 656; Ro 237" /></Mal>}{egg && EGG[i] && <Mal>{EGG[i]} <H b="Gu 989, 1003" /></Mal>}
      <div className="takkar"><button type="button" className="adal" onClick={() => { if (spilar) mei.p = MEI_FASAR[i + 1]?.fra ?? 0; spila(true) }}>{i < MEI_FASAR.length - 1 ? 'Næsta skref' : 'Byrja aftur'}</button></div>
      <Mal className="smatt">Rautt og appelsínugult er frá móður, blátt og grænt frá föður. Fjórir litningar eru teiknaðir í stað 46.</Mal></>
  ) : ham === 'kyn' ? (
    p <= VIDMID + 0.005 ? (
      <><p className="talning">{fundnar.length} af 16 gerðum fundnar</p><h2>Raðaðu litningunum</h2>
        <Mal>Smelltu á par til að snúa því. Tilviljun ræður hvor litningurinn snýr hvert í raun. <H r={['pajpach']} /></Mal>
        <div className="takkar"><button type="button" aria-pressed={val.vixl[0]} onClick={() => setja({ ...val, vixl: [!val.vixl[0], val.vixl[1]] })}>Víxla langa parinu</button><button type="button" aria-pressed={val.vixl[1]} onClick={() => setja({ ...val, vixl: [val.vixl[0], !val.vixl[1]] })}>Víxla stutta parinu</button></div>
        <div className="takkar"><button type="button" className="adal" onClick={() => spila(true)}>Skipta frumunni</button></div>
        {fundnar.length > 0 && <div className="kynfrumur sma">{fundnar.map((g) => <Kyn key={g} g={[...g].map(Number)} staerd={30} />)}</div>}</>
    ) : !buid ? <><p className="talning">Fruman skiptist</p><h2>{f.t}</h2><Mal>{f.x} <H b={f.b} /></Mal></> : ok && valin ? (
      <><h2>Okfruma, 2n</h2><div className="kynfrumur"><Kyn g={valin} hinn={ok} staerd={110} /></div><Mal>Kjarnarnir renna saman. Litningarnir eru aftur í pörum, einn frá hvoru foreldri. Hjá manni eru þeir 46. <H b="Al 180, 647" /></Mal><div className="takkar"><button type="button" className="adal" onClick={() => nyKyn()}>Ný skipting</button></div></>
    ) : (
      <><p className="talning">{fundnar.length} af 16 gerðum fundnar</p><h2>{val.vixl[0] || val.vixl[1] ? 'Fjórar kynfrumur' : 'Tvær gerðir, tvær af hvorri'}</h2>
        <div className="kynfrumur">{nu.map((g, j) => <button key={j} type="button" aria-label={`Kynfruma ${j + 1}`} aria-pressed={valin === g} onClick={() => setValin(g)}><Kyn g={g} staerd={52} /></button>)}</div>
        <Mal>{val.vixl[0] || val.vixl[1] ? 'Víxlunin bjó til nýjar genasamsetningar sem hvorki móðirin né faðirinn hafði.' : 'Án víxlunar eru aðeins fjórar gerðir mögulegar með tveimur pörum. Prófaðu að víxla.'} <H b="Al 650, 652" /></Mal>
        <div className="takkar"><button type="button" className="adal" onClick={() => nyKyn()}>Ný skipting</button><button type="button" disabled={!valin} onClick={() => setOk([0, 1].flatMap(() => { const a = +(Math.random() < 0.5); return [a, Math.random() < 0.5 ? a : 1 - a] }))}>{valin ? 'Frjóvga þessa' : 'Veldu eina til að frjóvga'}</button></div></>
    )
  ) : ham === 'saman' ? (
    <><h2>Hvað er ólíkt?</h2><table className="berasaman"><thead><tr><th /><th>Mítósa</th><th>Meiósa</th></tr></thead><tbody>
      {[['Hvar', 'líkamsfrumur', 'kynkirtlar'], ['Skiptingar', '1', '2'], ['Pörun og víxlun', 'nei', 'já'], ['Frumur', '2', '4'], ['Litningar', '46, 2n', '23, n'], ['Erfðaefni', 'eins', 'ólíkt']].map((r) => <tr key={r[0]}><th>{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td></tr>)}
    </tbody></table><Mal>Líkamsfrumur þurfa að vera eins svo vefurinn vinni áfram sama verk. Kynfrumur mega aðeins hafa helminginn, annars tvöfaldaðist fjöldi litninga við hverja frjóvgun. Þær eru líka ólíkar innbyrðis, þess vegna verða systkini ekki eins. <H b="Al 622, 646, 647, 656" /></Mal><Mal className="smatt">Dragðu stikuna og berðu saman. <H b="Al 622, 650, 651" /></Mal></>
  ) : (
    <>
      <div className="valkostir i-rod" role="group" aria-label="Prófgerð">
        <button type="button" aria-pressed={profGerd === 'meiosa'} onClick={() => setProfGerd('meiosa')}>Spurningar</button>
        <button type="button" aria-pressed={profGerd === 'mitosa'} onClick={() => { setProfGerd('mitosa'); setQ({ rett: 0, alls: 0, svar: -1 }); nyrMitFasi(); setPm(timi.p) }}>Hvaða fasi? (Mítósa)</button>
      </div>
      {profGerd === 'meiosa' ? (
        <Prof spurningar={SP.map((x) => x[0])} onStada={(n, sv) => { const e = sv ? SP[n][2] : undefined; mei.spilar = false; mei.egg = !!e?.egg; mei.p = e ? e.p : SP[n][1] }} />
      ) : (
        <><p className="talning">{q.rett} af {q.alls} rétt</p><h2>Hvaða fasi er þetta?</h2>
          <div className="valkostir">{MIT_FASAR.slice(0, 5).map((k, j) => <button key={k.t} type="button" disabled={svarad} className={svarad && j === im ? 'svar-rett' : q.svar === j ? 'svar-rangt' : ''} onClick={() => setQ({ rett: q.rett + (j === im ? 1 : 0), alls: q.alls + 1, svar: j })}>{k.t}</button>)}</div>
          {svarad && <><Mal>{fm.x} <H b="Al 622, 623" /></Mal><div className="takkar"><button type="button" className="adal" onClick={() => { nyrMitFasi(); setPm(timi.p); setQ({ ...q, svar: -1 }) }}>Næsta</button></div></>}</>
      )}
    </>
  )

  const synaMit = ham === 'mitosa' || (ham === 'prof' && profGerd === 'mitosa')
  const horn = synaMit ? HORN_MIT : ham === 'heild' ? KHORN[kyn.valid ?? ''] ?? SAMAN : ham === 'saman' ? SAMAN : ham === 'kyn' && p <= VIDMID + 0.005 ? NAER : HORN_MEI
  return (
    <Leiksvid titill="Frumuskipting" heim={heim} ham={ham} hamir={HAMIR} onHam={(h) => { location.hash = `/frumuskipting/${h}` }} blad={blad}
      lykill={ham === 'heild' ? kyn.lykill : ham === 'mitosa' ? `m${im}` : ham === 'meiosa' ? `f${i}` : ham === 'kyn' ? `k${p <= VIDMID + 0.005}${buid ? 'b' : i}${!!ok}` : ham === 'prof' ? `p${profGerd}${q.alls}` : ham}
      nidri={ham === 'mitosa' ? mitStika : (ham === 'meiosa' || ham === 'saman') && meiStika}
      stillingar={ham === 'mitosa' ? <button type="button" onClick={() => spilaM(!spilarM)}>{spilarM ? 'Stöðva' : pm >= 0.999 ? 'Spila aftur' : 'Spila'}</button>
        : (ham === 'meiosa' || ham === 'saman') && <button type="button" onClick={() => spila(!spilar)}>{spilar ? 'Stöðva' : p >= 0.999 ? 'Spila aftur' : 'Spila'}</button>}>
      <Strigi horn={horn} hlidrun={ham === 'saman' || ham === 'heild' ? 0.13 : synaMit ? 0.1 : 0.12} ljomi={0.35} min={5} lysing={synaMit ? 'Þrívíð fruma sem skiptir sér með mítósu' : 'Þrívíð fruma sem skiptir sér með meiósu'}>
        {synaMit ? <MitosaSena /> : ham === 'heild' ? (
          <><Samstilling hring /><group position={[0, 2.55, 0]} scale={0.62}><MitosaSena /></group><group position={[0, -2.15, 0]} scale={0.5}><MeiosaSena merki={false} /></group>
            {KYN.filter((x) => kyn.sest(x.id)).map((x) => <Merki key={x.id} position={x.p!} hlid={x.hl! * (MJO ? 0.5 : 1)} texti={x.n} flokkur={kyn.valid === x.id ? 'lina fremst' : 'lina'} onSmell={() => kyn.smella(x.id)} />)}</>
        ) : ham === 'saman' ? (
          <><Samstilling /><group position={[0, 2.55, 0]} scale={0.62}><MitosaSena /></group><group position={[0, -2.15, 0]} scale={0.5}><MeiosaSena merki={false} /></group>
            <Merki position={[-3.6, 4.2, 0]} texti="" breyta={(e) => { e.textContent = `Mítósa: ${MIT_FASAR[mitFasi(mei.p)].t}` }} />
            <Merki position={[-3.6, 0.2, 0]} texti="" breyta={(e) => { e.textContent = `Meiósa: ${MEI_FASAR[meiFasi(mei.p)].t}` }} /></>
        ) : <MeiosaSena key={ham} merki={ham !== 'prof'} onPar={ham === 'kyn' && p <= VIDMID + 0.005 ? (k) => setja({ ...val, snua: val.snua.map((x, j) => (j === k ? 1 - x : x)) }) : undefined} />}
      </Strigi>
    </Leiksvid>
  )
}
