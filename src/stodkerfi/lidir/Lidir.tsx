import { Suspense, useEffect, useRef, useState } from 'react'
import { H } from '../../components/Smatt'
import { Mal } from '../../components/Mal'
import { Leiksvid, Strigi, type Horn } from '../../svid/Leiksvid'
import type { P3 } from '../sameiginlegt/form'
import { useTif } from '../sameiginlegt/tif'
import { ASLITIR, Asar, LI, LIDIR, type Gerd } from './Asar'
import { nyStada, type Lidur, type Stada } from './beinasafn'
import { HRE, Hreyfing } from './Hreyfing'
import { SI, Sina } from './Sina'
import { SV, Svampur } from './Svampur'
import { TH, Thrir } from './Thrir'
import { useProfa, useSvarsena } from '../sameiginlegt/profa'
import { SPURN } from '../spurn/lidir'
import '../stod.css'

type Ham = 'thrir' | 'svampur' | 'sex' | 'hreyf' | 'sina'
const simi = matchMedia('(max-width: 760px)').matches
const HORN: Record<Ham, Horn> = simi ? { thrir: { fra: [0.4, 0.6, 16.5], a: [0.42, -1.55, 0] }, svampur: { fra: [0.9, 0.6, 25], a: [0.95, -1.95, 0] }, sex: { fra: [0.8, 0.6, 20], a: [0.8, -1.55, 0] }, hreyf: { fra: [0.8, 0.4, 25], a: [0.8, -1.8, 0] }, sina: { fra: [0.8, 0.5, 22], a: [0.8, -1.4, 0] } }
  : { thrir: { fra: [0.4, 0.6, 12.6], a: [-0.1, -0.1, 0] }, svampur: { fra: [0.4, 0.7, 12.2], a: [0, -0.1, 0] }, sex: { fra: [0.4, 0.4, 11.4], a: [0, -0.1, 0] }, hreyf: { fra: [0.4, 0.3, 12.2], a: [0, -0.05, 0] }, sina: { fra: [0.4, 0.4, 11.2], a: [0, -0.1, 0] } }
const Stika = ({ n, v, l }: { n: string; v: number; l: string }) => <div className="fordi"><span>{n}</span><i><b style={{ width: `${Math.min(100, Math.max(0, v * 100))}%`, background: l }} /></i></div>
const GERDIR: Record<Gerd, { n: string; asar: string; t: string; b: string; ny: [string, string, string]; saman?: P3 }> = {
  hjor: { n: 'Hjöruliður', asar: '1 ás', t: 'Ölnin grípur utan um kefli á upphandleggnum. Það leyfir beygju og réttu en ekkert annað.', b: 'Gr 20; 165', ny: ['Beygja og rétta', 'Til hliðar', 'Snúa um langás'] },
  snun: { n: 'Snúningsliður', asar: '1 ás', t: 'Tönn upp úr banadýlunni stendur inni í hring banakringlunnar. Þegar þú hristir höfuðið snýst hringurinn um tönnina.', b: 'Gr 20; 165', ny: ['Kinka kolli', 'Halla til hliðar', 'Snúa höfðinu'] },
  renni: { n: 'Renniliður', asar: 'Enginn ás', t: 'Tveir nær flatir fletir renna hvor yfir annan. Hreyfingin er lítil en leyfir herðablaðinu að laga stöðu sína.', b: 'Gr 20', ny: ['Fram og aftur', 'Upp og niður', 'Snúa um langás'] },
  egg: { n: 'Eggliður', asar: '2 ásar', t: 'Egglaga flötur situr í grunnri sporöskjulaga skál. Úlnliðurinn beygist og hallar en snýst ekki. Snúningurinn verður í framhandleggnum.', b: 'Gr 20; 164', ny: ['Beygja og rétta', 'Til hliðar', 'Snúa um langás'] },
  sodull: { n: 'Söðulliður', asar: '2 ásar', t: 'Báðir fletir eru söðullaga og sitja þversum hvor á öðrum. Þess vegna nær þumallinn yfir lófann og á móti hinum fingrunum.', b: 'Gr 20, 691; 164', ny: ['Yfir lófann', 'Fram frá lófanum', 'Snúa um langás'], saman: [1, 0.9, 0] },
  kula: { n: 'Kúluliður', asar: '3 ásar', t: 'Kúla í skál getur hreyfst um alla þrjá ásana og líka farið í hring.', b: 'Gr 20', ny: ['Fram og aftur', 'Til hliðar', 'Snúa um langás'] },
}
interface Hr { n: string; a: string; b: string; fl: number; t: string; h: string; lidir: Lidur[] }
const HREYF: Hr[] = [
  { n: 'Beygja / rétta', a: 'Rétta', b: 'Beygja', fl: 0, t: 'Beygja minnkar hornið milli beinanna, rétta stækkar það. Hreyfingin er fram og aftur.', h: '164', lidir: ['oxl', 'olnbogi', 'ulnlidur', 'mjodm', 'hne'] },
  { n: 'Fráfærsla / aðfærsla', a: 'Aðfærsla', b: 'Fráfærsla', fl: 1, t: 'Fráfærsla fer burt frá miðlínu líkamans og aðfærsla að henni.', h: 'Gr 20', lidir: ['oxl', 'mjodm', 'ulnlidur'] },
  { n: 'Snúningur', a: 'Innsnúningur', b: 'Útsnúningur', fl: 2, t: 'Beinið snýst um eigin langás. Beygður olnbogi eða beygt hné er eins og vísir sem sýnir hve mikið.', h: 'Gr 20', lidir: ['oxl', 'mjodm'] },
  { n: 'Lófinn upp / niður', a: 'Ranghverfing', b: 'Rétthverfing', fl: 2, t: 'Geislabeinið vefst yfir ölnina þegar lófinn snýr aftur. Tvíhöfðinn er sterkastur í að snúa honum til baka þegar olnboginn er beygður.', h: '164; Gr 754', lidir: ['velta'] },
  { n: 'Ilin inn / út', a: 'Út', b: 'Inn', fl: 1, t: 'Ilinni er snúið inn á við eða út á við. Hreyfingin verður milli ökklabeinanna, ekki í sjálfum ökklanum.', h: '164; Gr 640', lidir: ['il'] },
  { n: 'Rist upp / niður', a: 'Iljarbeygja', b: 'Ristarbeygja', fl: 0, t: 'Ristin fer upp þegar þú stendur á hælunum og niður þegar þú stendur á tám.', h: '164', lidir: ['okkli'] },
]
const LN: Record<Lidur, string> = { oxl: 'Öxl', olnbogi: 'Olnbogi', velta: 'Framhandleggur', ulnlidur: 'Úlnliður', mjodm: 'Mjöðm', hne: 'Hné', okkli: 'Ökkli', il: 'Fótur' }
const g = Math.PI / 180, bil = (v: number, n: number, p: number) => (v < 0 ? n * -v : p * v) * g
/** Staða líkamans þegar hreyfing h er sett á v (-1 til 1) í liðnum l. */
function stada(h: number, l: Lidur, v: number): Stada {
  const s = nyStada(), j = Math.max(0, v)
  if (h === 0) { if (l === 'oxl') s.oxl[0] = bil(v, 50, -170); if (l === 'olnbogi') s.olnbogi = 140 * j * g; if (l === 'ulnlidur') s.ulnlidur[0] = bil(v, 65, -70); if (l === 'mjodm') { s.mjodm[0] = bil(v, 18, -110); s.hne = 60 * j * g } if (l === 'hne') s.hne = 130 * j * g }
  if (h === 1) { if (l === 'oxl') s.oxl[1] = bil(v, -8, 170); if (l === 'mjodm') s.mjodm[1] = bil(v, -20, 45); if (l === 'ulnlidur') s.ulnlidur[1] = bil(v, -28, 18) }
  if (h === 2) { if (l === 'oxl') { s.olnbogi = 90 * g; s.oxl[2] = bil(v, -75, 70) } if (l === 'mjodm') { s.mjodm[0] = -90 * g; s.hne = 90 * g; s.mjodm[2] = bil(v, -38, 42) } }
  if (h === 3) { s.olnbogi = 90 * g; s.velta = 160 * Math.max(0, -v) * g }
  if (h === 4) s.il = bil(v, -18, 32)
  if (h === 5) s.okkli = bil(v, 48, -20)
  return s
}
const munur = (a: Stada, b: Stada) => { let d = 0; for (const n of Object.keys(a) as (keyof Stada)[]) { const x = [a[n]].flat(), y = [b[n]].flat(); x.forEach((v, i) => { d = Math.max(d, Math.abs(v - y[i])) }) } return d }

export default function Lidir({ heim }: { heim: () => void }) {
  const PS = useProfa<Ham>('thrir', SPURN), { ham, setHam } = PS, [kr, setKr] = useState(0)
  const [thungi, setThungi] = useState(0), [ganga, setGanga] = useState(false), [gag, setGag] = useState(true)
  const [gerd, setGerd] = useState<Gerd>('hjor'), [v, setV] = useState<P3>([0, 0, 0]), [laest, setLaest] = useState(-1)
  const [h, setH] = useState(0), [l, setL] = useState<Lidur>('oxl'), [hv, setHv] = useState(0), [mark, setMark] = useState<{ h: number; l: Lidur; v: number } | null>(null), [stig, setStig] = useState(0), [nadi, setNadi] = useState(false)
  const [tog, setTog] = useState(0), [bond, setBond] = useState(true), [bolga, setBolga] = useState(false), sidast = useRef(-1)
  useTif(ham === 'svampur' || ham === 'sina' ? 160 : 0)
  useEffect(() => { setKr(0); setThungi(0); setGanga(false); setGag(true); setV([0, 0, 0]); setHv(0); setMark(null); setNadi(false); setStig(0); setTog(0); setBond(true); setBolga(false) }, [ham, PS.T])
  useEffect(() => { TH.kraftur = kr / 100 }, [kr])
  useEffect(() => { SV.thungi = thungi / 100; SV.ganga = ganga ? 1 : 0; SV.gag = gag ? 1 : 0 }, [thungi, ganga, gag])
  useEffect(() => { LI.v = v.map((x) => x / 100) as P3 }, [v])
  useEffect(() => { setV([0, 0, 0]); setLaest(-1) }, [gerd])
  // Læstur ás gefur ekkert eftir og hrekkur til baka.
  useEffect(() => { if (laest < 0) return; const id = setTimeout(() => { setV((x) => x.map((y, i) => (i === laest ? 0 : y)) as P3); setLaest(-1) }, 700); return () => clearTimeout(id) }, [laest, v])
  useEffect(() => {
    const s = stada(h, l, hv / 100), m = mark && stada(mark.h, mark.l, mark.v); HRE.stada = s; HRE.flatur = HREYF[h].fl; HRE.lidur = l; HRE.fokus = mark ? mark.l : l; HRE.mark = m
    if (m && !nadi && munur(s, m) < 0.16) { setNadi(true); setStig((x) => x + 1) }
  }, [h, l, hv, mark, nadi])
  useEffect(() => { SI.tog = tog / 100; SI.bond = bond ? 1 : 0; SI.bolga = bolga ? 1 : 0 }, [tog, bond, bolga])
  // Atriðin sem birtast þegar spurningu er svarað í „Prófa mig“.
  useSvarsena(PS, (h2, x, y, z) => {
    if (h2 === 'thrir') setKr(70)
    if (h2 === 'svampur') { setGanga(x === 'ganga'); setGag(x !== 'gag'); if (x === 'gag') setThungi(60) }
    if (h2 === 'sex') setGerd(x as Gerd)
    if (h2 === 'hreyf') { setH(+x); setL(y as Lidur); setHv(+z) }
    if (h2 === 'sina') { setTog(65); setBond(x !== 'bond'); setBolga(x === 'bolga') }
  })
  const nyrSkuggi = () => {
    let a = 0; do a = Math.floor(Math.random() * HREYF.length); while (a === sidast.current); sidast.current = a
    const L = HREYF[a].lidir, b = L[Math.floor(Math.random() * L.length)], ein = (a === 0 && (b === 'olnbogi' || b === 'hne' || b === 'mjodm')) || (a === 1 && b === 'oxl'), s = ein || Math.random() > 0.4 ? 1 : -1
    setMark({ h: a, l: b, v: a === 3 ? -0.9 : s * (0.65 + Math.random() * 0.3) }); setNadi(false); setHv(0)
  }

  const thrir = <>
    <h2>{Math.abs(kr) < 12 ? 'Sama tog, þrír ólíkir liðir' : 'Aðeins einn gefur eftir'}</h2>
    <Mal className="meginmal lagmark">{Math.abs(kr) < 12 ? <>Liður er staður þar sem bein mætast. Það sem er á milli þeirra ræður því hve mikið þau geta hreyfst. <H b="157; Gr 18" /></>
      : <>Bandvefur heldur saumnum föstum. Þófinn svignar aðeins. Í olnboganum er liðhol með vökva og hann hreyfist frjálst. <H b="157; Gr 18, 21" /></>}</Mal>
    <div className="styrkur"><label>Toga og ýta<input type="range" min={-100} max={100} value={kr} onChange={(x) => setKr(+x.target.value)} /></label></div>
    <Stika n="Trefjaliður" v={0.02 * Math.min(1, Math.abs(kr) / 20)} l="#e0a37f" /><Stika n="Brjóskliður" v={0.13 * Math.abs(kr) / 100} l="#6fb0cc" /><Stika n="Liðvökvaliður" v={Math.abs(kr) / 100} l="#ffc45a" />
    <Mal className="smatt">Meiri hreyfanleiki kostar stöðugleika. Lauslega felldir liðir fara frekar úr lið. Saumar höfuðkúpunnar gefa aðeins eftir hjá börnum en eru fastir hjá fullorðnum. <H b="157" /></Mal>
  </>
  const svelt = SV.djup < 0.25
  const svampur = <>
    <h2>{!gag ? 'Svampurinn rís ekki aftur' : svelt ? 'Frumurnar neðst svelta' : ganga ? 'Skrefin dæla næringu inn' : thungi > 40 ? 'Vatnið kreistist út' : 'Brjósk er blautur svampur'}</h2>
    <Mal className="meginmal lagmark">{!gag ? <>Próteóglýkön eru hlaðin sameindatré sem draga vatn að sér. Án þeirra vantar þrýstinginn sem lyftir brjóskinu upp aftur. <H b="Al 693, 694" /></>
      : svelt ? <>Engar æðar eru í brjóskinu og næringin kemur úr liðvökvanum. Þegar liðurinn er kyrr nær hún illa niður. <H b="88, 160" /></>
        : ganga ? <>Í hverju skrefi þrýstist vökvi út og sogast svo inn aftur með næringu úr liðvökvanum. Vökvinn þynnist líka við hreyfingu. <H b="160" /></>
          : thungi > 40 ? <>Þunginn þrýstir vatni úr brjóskinu út í liðinn. Kollagenþræðirnir halda á móti og dreifa álaginu. <H b="Al 693, 694" /></>
            : <>Vatnið er bundið á milli kollagenþráða og ber þungann. Brjósk í hné þolir hundruð kílóa á fersentimetra. <H b="Al 694" /></>}</Mal>
    <div className="styrkur"><label>Þungi<input type="range" min={0} max={100} value={thungi} disabled={ganga} onChange={(x) => setThungi(+x.target.value)} /></label></div>
    <div className="takkar"><button type="button" className="adal" aria-pressed={ganga} onClick={() => setGanga(!ganga)}>{ganga ? 'Stansa' : 'Ganga'}</button><button type="button" aria-pressed={!gag} onClick={() => setGag(!gag)}>Án próteóglýkana</button></div>
    <Stika n="Næring dýpst" v={SV.djup} l={svelt ? '#ff7a4a' : '#ffc45a'} /><Stika n="Vatn í brjóskinu" v={SV.vatn} l="#4fb4ff" /><Stika n="Vökvinn rennur vel" v={SV.sleipt} l="#e0cf6a" />
    <ul className="lykill i-rod"><li><i style={{ background: '#4fb4ff' }} />Vatn</li><li><i style={{ background: '#ffc23a' }} />Næring</li><li><i style={{ background: '#e88a42' }} />Brjóskfruma</li></ul>
    <Mal className="smatt">Tíminn er margfalt hraðari en í líkamanum og lögin eru þykkari en í raun. Liðhimnan býr til vökvann. <H b="Gr 18; 160" /></Mal>
  </>
  const G = GERDIR[gerd], D = LIDIR[gerd]
  const sex = <>
    <div className="valkostir i-rod">{(Object.keys(GERDIR) as Gerd[]).map((k) => <button key={k} type="button" aria-pressed={gerd === k} onClick={() => setGerd(k)}>{GERDIR[k].n}</button>)}</div>
    <h2>{laest >= 0 ? 'Læst' : G.asar}</h2>
    <Mal className="meginmal lagmark">{G.t} <H b={G.b} /></Mal>
    {[0, 1, 2].map((i) => {
      const [a, b] = D.bil[i], las = !a && !b
      return <div className="styrkur" key={gerd + i}><label><span style={{ color: las ? undefined : ASLITIR[i], opacity: las ? 0.6 : 1 }}>{G.ny[i]}{las ? ' (læst)' : ''}</span><input type="range" min={!las && !a ? 0 : -100} max={!las && !b ? 0 : 100} value={v[i]} style={{ accentColor: las ? '#b9a5a5' : ASLITIR[i], opacity: las ? 0.45 : 1 }} onChange={(x) => { setV(v.map((y, j) => (j === i ? +x.target.value : y)) as P3); if (las) setLaest(i) }} /></label></div>
    })}
    {G.saman && <div className="takkar"><button type="button" onClick={() => setV(G.saman!.map((x) => x * 100) as P3)}>Á móti fingrunum</button><button type="button" onClick={() => setV([0, 0, 0])}>Til baka</button></div>}
    <Mal className="smatt">Bláu fletirnir eru þar sem liðbrjósk mætist. Hnéð er blanda, hjöruliður sem snýst líka svolítið. <H b="Gr 20" /></Mal>
  </>
  const hr = HREYF[h], syn = mark && nadi ? mark : null, nafn = Math.abs(hv) < 6 ? hr.n : hv > 0 ? hr.b : hr.a, einhlida = h === 0 && (l === 'olnbogi' || l === 'hne'), velta = h === 3
  const hreyf = <>
    <h2>{syn ? `${syn.v > 0 ? HREYF[syn.h].b : HREYF[syn.h].a}: ${LN[syn.l].toLowerCase()}` : mark ? 'Náðu skugganum' : nafn}</h2>
    <Mal className="meginmal lagmark">{mark && !nadi ? <>Veldu hreyfingu og lið og dragðu þar til beinin falla ofan í bláa skuggann.</> : <>{HREYF[syn ? syn.h : h].t} <H b={HREYF[syn ? syn.h : h].h} /></>}</Mal>
    <div className="valkostir i-rod">{HREYF.map((x, i) => <button key={i} type="button" aria-pressed={h === i} onClick={() => { setH(i); setHv(0); if (!x.lidir.includes(l)) setL(x.lidir[0]) }}>{x.n}</button>)}</div>
    {hr.lidir.length > 1 && <div className="valkostir i-rod">{hr.lidir.map((x) => <button key={x} type="button" aria-pressed={l === x} onClick={() => { setL(x); setHv(0) }}>{LN[x]}</button>)}</div>}
    <div className="styrkur"><label>{einhlida ? 'Rétt – beygt' : velta ? 'Lófi aftur – lófi fram' : `${hr.a} – ${hr.b.toLowerCase()}`}<input type="range" min={einhlida ? 0 : -100} max={velta ? 0 : 100} value={hv} onChange={(x) => setHv(+x.target.value)} /></label></div>
    <div className="takkar"><button type="button" className="adal" onClick={nyrSkuggi}>{mark ? (nadi ? 'Næsti skuggi' : 'Annan skugga') : 'Elta skuggann'}</button>{mark && <button type="button" onClick={() => { setMark(null); setNadi(false) }}>Hætta</button>}</div>
    <Mal className="smatt">{mark ? `Skuggar sem þú hefur náð: ${stig}` : 'Glæra platan er flöturinn sem hreyfingin liggur í. Vinstri hliðin hreyfist.'}</Mal>
  </>
  const sina = <>
    <h2>{!bond ? 'Sinin strekkist eins og bogastrengur' : bolga ? 'Fingurinn smellur' : tog > 40 ? 'Sinin fylgir beinunum' : 'Sin í slíðri'}</h2>
    <Mal className="meginmal lagmark">{!bond ? <>Án hringbandanna fer sinin stystu leið. Sama tog beygir fingurinn þá miklu minna. <H b="Gr 801" /></>
      : bolga ? <>Þegar slíðrið bólgnar og þrengist festist sinin við bandið. Hún losnar svo með smelli. Þetta er kallað gikkfingur. <H b="Gr 802" /></>
        : <>Vöðvarnir sem beygja fingurinn eru í framhandleggnum. Löng sin liggur um göng úr hringböndum og slíður með vökva minnkar núninginn. <H b="Gr 18, 801" /></>}</Mal>
    <div className="styrkur"><label>Toga í sinina<input type="range" min={0} max={100} value={tog} onChange={(x) => setTog(+x.target.value)} /></label></div>
    <div className="takkar"><button type="button" aria-pressed={!bond} onClick={() => { setBond(!bond); setBolga(false) }}>Klippa hringböndin</button><button type="button" aria-pressed={bolga} onClick={() => { setBolga(!bolga); setBond(true) }}>Bólga í slíðrinu</button></div>
    <Stika n="Fingur beygður" v={SI.beygt} l="#ffc45a" /><Stika n="Sinin skagar út" v={SI.skagar / 30} l="#ff7a4a" />
    <ul className="lykill i-rod"><li><i style={{ background: '#d8c69c' }} />Sin</li><li><i style={{ background: '#d98a6a' }} />Hringband</li><li><i style={{ background: '#4fa8e0' }} />Slíður með vökva</li></ul>
    <Mal className="smatt">Slímbelgir gera svipað gagn annars staðar. Þeir eru litlir vökvapúðar milli sinar og beins eða húðar og beins. <H b="Gr 18; 161" /></Mal>
  </>
  const LY: Record<Ham, string> = { thrir: 'Höfuðkúpa, hryggjarliðir og olnbogi undir sama krafti', svampur: 'Þversnið af lið þar sem brjósk þjappast saman', sex: `${G.n} með hreyfiásum`, hreyf: 'Beinagrind sem hreyfir vinstri handlegg og fótlegg', sina: 'Fingur með beygisin í slíðri' }
  return (
    <Leiksvid titill="Liðir og brjósk" heim={heim} ham={PS.flipi} hamir={[['thrir', 'Þrjár gerðir'], ['svampur', 'Brjósksvampur'], ['sex', 'Sex liðir'], ['hreyf', 'Hreyfingar'], ['sina', 'Sinar í slíðri'], ['profa', 'Prófa mig']]} onHam={setHam} lykill={PS.profa ? 'profa' : `${ham}${ham === 'sex' ? gerd : ''}`} blad={PS.blad ?? { thrir, svampur, sex, hreyf, sina }[ham]}>
      <Strigi key={ham} horn={HORN[ham]} hlidrun={0.12} ljomi={0.3} lysing={LY[ham]}><Suspense fallback={null}>{{ thrir: <Thrir />, svampur: <Svampur />, sex: <Asar key={gerd} gerd={gerd} />, hreyf: <Hreyfing />, sina: <Sina /> }[ham]}</Suspense></Strigi>
    </Leiksvid>
  )
}
