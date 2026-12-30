import { Suspense, useEffect, useState } from 'react'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'
import { MJO } from '../lifur/efni'
import { stokkva } from '../svid/leid'
import { SPURN } from './spurn'
import { useKynning, type Hluti } from '../liffaerin/Kynning'
import { Merki } from '../svid/Merki'
import { tifa } from '../svid/hradi'
import { HI, HI_BIL, hiFasi, hiV, Himnubutur, LJ, HNUTAR, nullTF, orva, simi, Spennurit, Taugafruma, Taugamot, TF, Timarit, TM, tmSkref, type Brottnam, type Slidur } from './Senur'
import { Samsena } from './Samsena'
import { Trodsena, TRODNOFN, TRODSTADIR, type Trod } from './Trodsena'
import { ferill, hamark, kviknar, HVILD, THROSK, type Lysing } from './samlagning'

type Ham = 'heild' | 'bod' | 'himna' | 'mot' | 'saman' | 'trod' | 'prof'
/** Kynningin fremst: hlutar frumunnar í þeirri röð sem boðið fer um þá. */
const vidSima = (x: number, dy: number): [number, number, number] => { const p = simi(x); return [p.x, p.y + dy, p.z] }
const KYN: Hluti[] = [
  { id: 'griplur', n: 'Griplur', la: 'Dendrita', x: 'Taka við boðum frá öðrum frumum. Þær greinast eins og tré, og því komast þúsundir taugamóta fyrir á einni frumu.', b: 'Me 48, 49; Gu 543', p: [2.3, 3.3, 0], hl: 70 },
  { id: 'bolur', n: 'Frumubolur', la: 'Soma', x: 'Geymir kjarnann og heldur frumunni gangandi. Boðin úr griplunum berast hingað.', b: 'Me 48, 49', p: [-0.5, -0.1, 1] },
  { id: 'holl', n: 'Símahóll', x: 'Hér ræðst hvort boðið fer af stað. Örvandi og hamlandi boð leggjast saman, og nái summan þröskuldi kviknar boðspenna. Nái hún honum ekki gerist ekkert.', b: 'Me 50, 58, 61', p: vidSima(1.9, -0.95) },
  { id: 'myelin', n: 'Mýelínslíður', x: 'Einangrar símann, svo boðið stekkur 5 til 50 sinnum hraðar en í berum síma. Skemmist slíðrið, eins og í MS, hægir á boðunum eða þau stöðvast.', b: 'Gu 68; Me 50, 51', p: vidSima(5.4, -0.8) },
  { id: 'hnutur', n: 'Raníver-hnútur', x: 'Bil á milli slíðra. Jónir komast aðeins í gegnum himnuna hér, svo boðið kviknar upp á nýtt við hvern hnút og dofnar ekki á leiðinni.', b: 'Gu 68', p: vidSima(HNUTAR[4], 0.85) },
  { id: 'endar', n: 'Símaendar', x: 'Hingað kemur boðið og hér losnar boðefni. Það berst yfir á næstu frumu, sem getur verið taugafruma, vöðvi eða kirtill.', b: 'Me 50; Gu 543, 548', p: [15, 1.9, -1] },
]
const ATVIK: Record<typeof TF.atvik, { h: string; t: string; b: string }> = {
  '': { h: 'Fáðu frumuna til að senda boð', t: 'Stilltu styrk áreitisins og örvaðu griplurnar. Staðbundin afskautun leggst saman við símahólinn og þarf að lyfta spennunni úr −70 mV upp í þröskuld.', b: 'Me 60, 61; Gu 62' },
  veikt: { h: 'Of veikt', t: 'Staðbundna afskautunin náði ekki þröskuldi. Hún dofnar hratt á leið sinni og spennustýrðu göngin opnast ekki.', b: 'Me 61, 63; Gu 69' },
  bod: { h: 'Boðspenna', t: 'Þröskuldi var náð og boðspenna kviknar að fullri stærð. Sterkara áreiti gerir hana ekki stærri — það fjölgar aðeins boðunum (lögmálið allt eða ekkert).', b: 'Me 62, 63; Gu 65' },
  hvild: { h: 'Torleiðnitími', t: 'Spennustýrðu Na⁺-göngin eru óvirk strax eftir boðspennuna og opnast ekki aftur fyrr en himnan nálgast hvíldarspennu.', b: 'Me 62; Gu 62, 69' },
  komid: { h: 'Boðið er komið á leiðarenda', t: 'Boðspennan berst óminnkuð út í símaendana, þar sem hún hleypir Ca²⁺ inn og kveikir á losun boðefnis yfir taugamótin.', b: 'Me 50, 63; Gu 548' },
  tynt: { h: 'Boðið týndist', t: 'Í MS-sjúkdómi ræðst ónæmiskerfið á mýelín frá oligodendrócýtum í miðtaugakerfinu. Án einangrunar hægja boðin á sér eða stöðvast.', b: 'Me 50, 51' },
}
const FASAR: { h: string; t: string; b: string; c: string }[] = [
  { h: 'Hvíldarspenna', t: 'Innra borð himnunnar er neikvætt, um −70 mV. K⁺ lekur út um lekagöng og Na⁺-K⁺-dælan pumpar þremur Na⁺ út fyrir hver tvö K⁺ inn.', b: 'Me 60; Gu 59, 60', c: '#a98e8a' },
  { h: 'Áreiti', t: 'Staðbundin afskautun lyftir spennunni að þröskuldi. Þar opnast spennustýrðu Na⁺-göngin í jákvæðri afturvirkni.', b: 'Me 60, 62; Gu 64', c: '#ffc45a' },
  { h: 'Afskautun', t: 'Na⁺-göngin opnast á örskotsstundu og gegndræpi fyrir Na⁺ eykst þúsundfalt. Na⁺ streymir inn, himnan snýst í jákvæða spennu og allt boðið tekur aðeins um 1 ms.', b: 'Me 62; Gu 61, 62', c: LJ.na },
  { h: 'Endurskautun', t: 'Na⁺-göngin lokast hratt með óvirknihliði um leið og hægari spennustýrð K⁺-göng opnast. K⁺ streymir út og spennan fellur hratt aftur.', b: 'Me 62; Gu 61, 62', c: LJ.k },
  { h: 'Ofskautun', t: 'K⁺-göngin lokast seint svo spennan fer stuttlega neðar en hvíldarspennan. Á meðan er erfiðara að kveikja nýtt boð.', b: 'Me 62; Gu 67', c: '#7fb4ff' },
  { h: 'Engin boðspenna', t: 'Staðdeyfilyf eins og lídókaín og prókaín loka spennustýrðum Na⁺-göngum. Verkjaboðið kemst ekki fram hjá deyfða svæðinu.', b: 'Me 63, 64; Gu 69; RD 23', c: '#7fe0b0' },
]
interface Efni { n: string; litur: string; ahrif: 1 | -1 | 0; br: Brottnam; x: string; b: string; lyf?: [string, string, string] }
const EFNI: Efni[] = [
  { n: 'Asetýlkólín', litur: '#ff8ab8', ahrif: 1, br: 'ensim', x: 'Ræsir beinagrindarvöðva og allar fyrirhnoðafrumur dultaugakerfisins, en hægir á hjartanu. Ensímið asetýlkólínesterasi brýtur það hratt niður í bilinu.', b: 'Gu 551, 732; Me 217, 218' },
  { n: 'Glútamat', litur: '#ff7a4a', ahrif: 1, br: 'upptaka', x: 'Aðalörvandi boðefni miðtaugakerfisins. Knýr hröð taugaboð um AMPA- og NMDA-viðtaka og gegnir lykilhlutverki í námi og minni.', b: 'Gu 551; Me 236, 250' },
  { n: 'GABA', litur: '#6fb8ff', ahrif: -1, br: 'upptaka', x: 'Helsta hamlandi boðefni heilans; opnar Cl⁻-göng og ofskautar frumuna. Róandi lyf eins og díazepam auka hamlandi áhrif GABA.', b: 'Gu 551; Me 89, 254' },
  { n: 'Glýsín', litur: '#8fe0e8', ahrif: -1, br: 'upptaka', x: 'Hamlandi amínósýruboðefni sem verkar einkum í taugamótum mænunnar. Það heldur aftur af taugafrumunum þar. Eitrið strýknín lokar fyrir áhrifin, og þá senda frumurnar boð án afláts og vöðvarnir fá mikla krampa.', b: 'Gu 551, 557; Me 86' },
  { n: 'Noradrenalín', litur: '#ffd24a', ahrif: 0, br: 'upptaka', x: 'Eykur vöku og árvekni frá locus coeruleus í brú, og er aðalboðefni eftirhnoðafrumna driftaugakerfisins við líffæri.', b: 'Gu 551, 731; Me 68, 72' },
  { n: 'Dópamín', litur: '#c98cff', ahrif: 0, br: 'upptaka', x: 'Lykilboðefni í umbunarbrautum og hvatningu (VTA) og í stjórn hreyfinga frá sortukjarna til djúpkjarna.', b: 'Gu 551; Me 74, 172', lyf: ['Gefa kókaín', 'Kókaín lokar endurupptökuferjum fyrir dópamín (auk noradrenalíns og serótóníns). Boðefnið situr þá lengur í bilinu og eykur örvun í umbunarbrautum.', 'Me 165, 395, 396'] },
  { n: 'Serótónín', litur: '#7fe0a0', ahrif: 0, br: 'upptaka', x: 'Kemur frá saumkjörnum í heilastofni og tengist svefni, skapi, verkjastjórnun og tilfinningajafnvægi.', b: 'Gu 551, 722; Me 72, 73', lyf: ['Gefa SSRI-lyf', 'SSRI-lyf eins og flúoxetín hindra endurupptöku serótóníns svo meira verður eftir í taugamótabilinu. Þau eru notuð við þunglyndi.', 'Me 29, 613'] },
  { n: 'Endorfín', litur: '#ffb0d8', ahrif: 0, br: 'flaedi', x: 'Taugapeptíð sem binst sömu ópíóíðaviðtökum og morfín og dempar sársaukaboð í heila og mænu.', b: 'Gu 550; Me 87, 354' },
]
const skref = (E: Efni, hindrad: boolean): [string, string][] => [
  ['Boðið kemur', 'Boðspennan berst niður í símaendann.'],
  ['Ca²⁺ streymir inn', 'Spennustýrð kalsíumgöng opnast.'],
  ['Boðefnið losnar', 'Blöðrurnar renna saman við himnuna.'],
  ['Það binst viðtökum', 'Sameindirnar flæða yfir bilið.'],
  E.ahrif === 1 ? ['Afskautun', 'Göng opnast. Þröskuldi er náð og ný boðspenna kviknar.'] : E.ahrif === -1 ? ['Ofskautun', 'Spennan fjarlægist þröskuldinn. Boð verður ólíklegra.'] : ['Göng opnast', 'Jónirnar ráða því hvort himnan afskautast eða ofskautast.'],
  hindrad ? ['Boðefnið situr eftir', 'Áhrifin vara lengur.'] : E.br === 'ensim' ? ['Ensím brýtur það niður', 'Áhrifin hætta fljótt.'] : E.br === 'upptaka' ? ['Það er tekið upp aftur', 'Taugafruman eða taugatróðið sækir það.'] : ['Það flæðir burt', 'Þá nær það ekki lengur til viðtakanna.'],
]

/** Stoðfrumurnar fjórar. Lýsingarnar eru úr Meyer 55 til 57 og Guyton 743 og 744. */
const TROD: { id: Trod; t: string; b: string }[] = [
  { id: 'stjarna', t: 'Stærsta stoðfrumugerðin, stjörnulaga með marga arma. Hún heldur jónum og boðefnum í skefjum í kringum frumurnar, sækir glútamat úr taugamótabilinu og breytir því í glútamín, og fætur hennar liggja að háræðunum þar sem þeir viðhalda blóð-heilaþröskuldinum og tengja virkni frumnanna við blóðflæðið. Í mannsberki eru þær ívið fleiri en taugafrumurnar sjálfar.', b: 'Me 17, 56, 57; Gu 743, 744' },
  { id: 'oligo', t: 'Býr til mýelínslíðrið í heila og mænu. Hún sendir út marga spaðalaga arma og vefur bútum um marga ólíka síma í einu. Í MS-sjúkdómi ræðst ónæmiskerfið á mýelínið sem þessar frumur búa til.', b: 'Me 50, 57' },
  { id: 'schwann', t: 'Mýelínfruma úttaugakerfisins. Ein fruma þjónar einum síma og vefur sig um einn bút hans. Þegar úttaug slitnar losa Schwann-frumur vaxtarþætti og leggja símanum leið til baka að marki sínu. Oligodendrócýtar gera hvorugt, og þess vegna gróa taugar í heila og mænu ekki á sama hátt.', b: 'Me 56, 57' },
  { id: 'mikro', t: 'Ónæmisfruma heilans og sú minnsta. Hún er fyrst á vettvang þegar vefur skaddast og bregst við bólgumerkjum, og ræsir svo stjarnfrumurnar í kringum sig.', b: 'Me 56' },
]

/** Ferillinn úr hermuninni: spennan í frumubolnum og boðspennan ef þröskuldi er náð. */
function Samrit({ l }: { l: Lysing }) {
  const p = ferill(l), B = 320, H = 150, endir = p.length ? p[p.length - 1][0] : 1
  // Lóðrétta bilið fylgir ferlinum svo litlar breytingar sjáist þegar ekkert boð kviknar.
  const lagst = Math.min(HVILD - 2, ...p.map(([, v]) => v)), haest = Math.max(THROSK + 2, ...p.map(([, v]) => v))
  const x = (t: number) => 14 + (t / endir) * (B - 26), y = (v: number) => 12 + ((haest - v) / (haest - lagst)) * (H - 30)
  const d = p.map(([t, v], i) => `${i ? 'L' : 'M'}${x(t).toFixed(1)} ${y(v).toFixed(1)}`).join('')
  return <svg viewBox={`0 0 ${B} ${H}`} style={{ display: 'block', width: '100%', margin: '2px 0 6px', overflow: 'visible' }} role="img" aria-label="Himnuspenna í frumubolnum yfir tíma">
    {([[THROSK, '#ffc45a', 'Þröskuldur −55'], [HVILD, '#a98e8a', 'Hvíld −70']] as const).map(([v, c, n]) => <g key={n}>
      <line x1={14} y1={y(v)} x2={B - 12} y2={y(v)} stroke={c} strokeWidth={1} strokeDasharray="4 6" opacity={0.6} />
      <text x={16} y={y(v) - 4} fill={c} style={{ font: '600 9px var(--titill)' }}>{n}</text>
    </g>)}
    <path d={d} fill="none" stroke="#fdeee9" strokeWidth={2.2} strokeLinejoin="round" />
    <text x={B - 12} y={H - 2} textAnchor="end" fill="rgba(255,225,215,.6)" style={{ font: '600 9px var(--titill)' }}>{Math.round(endir)} ms</text>
  </svg>
}
const BO: Horn = { fra: [-5.5, 5, 23], a: [5, -0.2, 0] }, TR: Horn = { fra: [0, 0.6, 28], a: [-0.6, 0, 0] }, SA: Horn = MJO ? { fra: [2.0, 1.0, 27], a: [0, -0.9, 0] } : { fra: [2.2, 1.2, 22], a: [0, -0.9, 0] }, HM: Horn = { fra: [1.8, 1.4, 18.8], a: [-0.6, -1.05, 0] }, MO: Horn = { fra: [1.4, 2.2, 18], a: [0.4, 0.9, 0] }
const sek = (x: number) => x.toFixed(1).replace('.', ',')

export default function Taugar({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState<Ham>('heild'), [mv, setMv] = useState(8), [slidur, setSlidur] = useState<Slidur>('heilt'), [, tik] = useState(0)
  const [spila, setSpila] = useState(true), [dey, setDey] = useState(false), [e, setE] = useState(0), [k, setK] = useState(1), [hindrad, setHindrad] = useState(false)
  const [trod, setTrod] = useState<Trod>('stjarna')
  const [orvandi, setOrvandi] = useState(8), [hamlandi, setHamlandi] = useState(0), [lotur, setLotur] = useState(1), [bil, setBil] = useState(6), [skot, setSkot] = useState(1)
  useEffect(() => { nullTF(); const id = setInterval(() => tik((n) => n + 1), 100); return () => clearInterval(id) }, [ham])
  useEffect(() => { HI.t = HI_BIL[0] }, [ham])
  // Í kynningunni fer boð af stað öðru hverju, svo leiðin sjáist.
  useEffect(() => { if (ham !== 'heild') return; orva(24); const h = tifa(() => orva(24), 7000); return () => { h(); TF.ferd = { heilt: 0, ekkert: 0 } } }, [ham])
  const kyn = useKynning(KYN, { n: 'Taugafruman ber boð á milli staða', texti: <><Mal>Hún tekur við boðum frá öðrum frumum og sendir þau áfram eftir símanum ef þau eru nógu sterk. Þannig fréttir heilinn af því sem þú snertir, og þannig segir hann vöðva að dragast saman. <H b="Gu 543; Me 48, 50" /></Mal><Mal>Í heilanum eru um 86 milljarðar taugafrumna. Boðið fer bara í eina átt um taugamótin, svo það ratar á réttan stað. <H b="Gu 543" r={['azevedo09', 'goriely24']} /></Mal></>, smatt: 'Fylgdu ljósinu frá griplum að símaendum, eða smelltu á hluta til að sjá hvað hann gerir.' })
  const A = ATVIK[TF.atvik]
  const bBlad = (
    <><h2>{A.h}</h2><Mal className="meginmal lagmark">{A.t} <H b={A.b} /></Mal>
      <div className="styrkur"><label>Áreiti: {mv} mV<input type="range" min={3} max={30} value={mv} onChange={(x) => setMv(+x.target.value)} /></label></div>
      <div className="takkar"><button type="button" className="adal" onClick={() => orva(mv)}>Örva</button></div>
      <div className="valkostir i-rod">{([['heilt', 'Með mýelíni'], ['ekkert', 'Án mýelíns'], ['ms', 'MS']] as const).map(([n, t]) => <button key={n} type="button" aria-pressed={slidur === n} onClick={() => { setSlidur(n); nullTF() }}>{t}</button>)}</div>
      {slidur === 'ms' ? null : TF.ferd.heilt || TF.ferd.ekkert ? <div className="maelar">{([['heilt', 'Stökkleiðni, með mýelíni'], ['ekkert', 'Ber sími: boðið fer allan veginn']] as const).map(([n, t]) => <div key={n}><span>{t}</span><b>{TF.ferd[n] ? `${sek(TF.ferd[n])} s` : 'óreynt'}</b></div>)}</div> : null}
      {TF.ferd.heilt > 0 && TF.ferd.ekkert > 0 && slidur !== 'ms' && <Mal>Tíminn er hægður á myndinni. Með mýelíni endurnýjast boðspennan aðeins við Raníver-hnútana, svo leiðnin verður margfalt hraðari og sparar orku. <H b="Gu 68; Me 63" /></Mal>}</>
  )
  const fasi = hiFasi(HI.t, dey), F = FASAR[fasi], V = Math.round(hiV(HI.t, dey))
  const hBlad = (
    <><p className="talning">Dragðu ritið. {V > 0 ? '+' : '−'}{Math.abs(V)} mV</p><h2 style={{ color: F.c === '#a98e8a' ? undefined : F.c }}>{F.h}</h2><Mal className="meginmal lagmark">{F.t} <H b={F.b} /></Mal>
      <div className="takkar"><button type="button" className="adal" onClick={() => setSpila(!spila)}>{spila ? 'Stöðva' : 'Spila'}</button><button type="button" aria-pressed={dey} onClick={() => { setDey(!dey); HI.t = HI_BIL[0]; setSpila(true) }}>Staðdeyfing</button></div>
      <ul className="lykill"><li><i style={{ background: LJ.na }} />Natríum, Na⁺</li><li><i style={{ background: LJ.k }} />Kalíum, K⁺</li></ul>
      {!dey && <Mal className="smatt">Strax eftir boðið eru Na⁺-göngin óvirk í örstutta stund. Þetta hlé heitir torleiðnitími. Þess vegna fer boðið aðeins áfram eftir símanum en snýr ekki við, og fruman getur ekki sent boð örar en hléið leyfir. <H b="Gu 69, 70; Al 409" /></Mal>}
      </>
  )
  const E = EFNI[e], sk = tmSkref(TM.t), S = skref(E, hindrad)
  const mBlad = (
    <><div className="valkostir i-rod">{EFNI.map((x, i) => <button key={x.n} type="button" aria-pressed={i === e} onClick={() => { setE(i); setHindrad(false) }}><i className="doppa" style={{ background: x.litur }} />{x.n}</button>)}</div>
      <div className="takkar"><button type="button" className="adal" onClick={() => setK(k + 1)}>Senda boð</button>{E.lyf && <button type="button" aria-pressed={hindrad} onClick={() => { setHindrad(!hindrad); setK(k + 1) }}>{E.lyf[0]}</button>}</div>
      <Mal>{hindrad && E.lyf ? <>{E.lyf[1]} <H b={E.lyf[2]} /></> : <>{E.x} <H b={E.b} /></>}</Mal>
      <div className="skrefid"><p className="talning">Skref {sk + 1} af 6</p><h2>{S[sk][0]}</h2><Mal>{S[sk][1]} <H b="Gu 548, 732; Me 56, 84" /></Mal></div>
      <Mal className="smatt">Mótin eru ekki jafnsterk alla ævi. Þegar sama leiðin er notuð aftur og aftur styrkist hún, og þannig verða minningar til.</Mal>
      <div className="takkar"><button type="button" onClick={() => stokkva('/heilinn/minni')}>Sjá styrkingu taugamóta í Heilanum</button><button type="button" onClick={() => stokkva('/heili/dul/vidtakar')}>Viðtakarnir</button></div>
      </>
  )
  // Samlagning
  const L: Lysing = { orvandi, hamlandi, lotur, bil }
  const kvikn = kviknar(L) !== null, topp = hamark(L)
  const sBlad = (
    <><h2>{kvikn ? 'Boðspenna kviknar' : 'Ekkert boð'}</h2>
      <Mal className="meginmal lagmark">{lotur > 1
        ? <>Sama mótaknippið skýtur {lotur} sinnum með {bil} ms millibili. Hver breyting dvínar á um 15 ms, svo ef næsta boð kemur áður leggst það ofan á hitt. Þetta er <b>tímaleg samlagning</b>. <H b="Gu 555" /></>
        : <>{orvandi} mót skjóta samtímis. Hvert þeirra lyftir spennunni í bolnum um tæpan millivolt, og áhrifin leggjast saman hvar sem mótin sitja á frumunni. Þetta er <b>rúmleg samlagning</b>. <H b="Gu 554, 555" /></>}
        {hamlandi > 0 && <> Hamlandi mótin draga á móti og geta slökkt á boðinu þótt örvunin sé næg ein og sér. <H b="Gu 555" /></>}</Mal>
      <Samrit l={L} />
      <p className="domur" role="status">Samlagningin nær {topp.toFixed(1).replace('.', ',').replace('-', '−')} mV · þröskuldur er −55 mV</p>
      <div className="takkar"><button type="button" className="adal" onClick={() => setSkot(skot + 1)}>Senda boð</button></div>
      <div className="styrkur"><label>Örvandi mót: {orvandi}<input type="range" min={0} max={20} value={orvandi} onChange={(x) => setOrvandi(+x.target.value)} /></label></div>
      <div className="styrkur"><label>Hamlandi mót: {hamlandi}<input type="range" min={0} max={8} value={hamlandi} onChange={(x) => setHamlandi(+x.target.value)} /></label></div>
      <div className="styrkur"><label>Skot í röð: {lotur}<input type="range" min={1} max={5} value={lotur} onChange={(x) => setLotur(+x.target.value)} /></label></div>
      {lotur > 1 && <div className="styrkur"><label>Millibil: {bil} ms<input type="range" min={1} max={20} value={bil} onChange={(x) => setBil(+x.target.value)} /></label></div>}
      <Mal className="smatt">Eitt mót gefur 0,5 til 1 mV og þröskuldur er 10 til 20 mV yfir hvíldarspennu. Myndin hjá Guyton sýnir 4, 8 og 16 mót, og það síðasta kveikir boðið. Hér er hvert mót 0,95 mV og hermunin er einfölduð skýringarmynd. <H b="Gu 554, 555" /></Mal>
      <ul className="lykill"><li><i style={{ background: '#ff8a5c' }} />Örvandi mót</li><li><i style={{ background: '#6fb8ff' }} />Hamlandi mót</li></ul></>
  )
  // Taugatróðið. Á mjóum skjá kemst öll senan ekki fyrir, svo þar er þyst að völdu frumunni.
  const TR0 = TROD.find((x) => x.id === trod)!
  const trHorn: Horn = MJO ? { fra: [TRODSTADIR[trod][0], TRODSTADIR[trod][1] + 0.2, 30], a: [TRODSTADIR[trod][0], TRODSTADIR[trod][1] - 0.4, 0] } : TR
  const tBlad = (
    <><h2>{TRODNOFN[trod]}</h2><Mal className="meginmal lagmark">{TR0.t} <H b={TR0.b} /></Mal>
      <div className="valkostir i-rod">{TROD.map((x) => <button key={x.id} type="button" aria-pressed={x.id === trod} onClick={() => setTrod(x.id)}>{TRODNOFN[x.id]}</button>)}</div>
      <Mal className="smatt">Formin eru teiknuð eftir lýsingum og eru skýringarmynd, ekki mæling. Taugatróðið leiðir ekki boð sjálft en án þess kæmust boðin hvorki hratt né örugglega á leiðarenda. <H b="Me 55" /></Mal>
      <div className="takkar"><button type="button" onClick={() => stokkva('/heili')}>Sjá taugakerfið í heild</button></div></>
  )
  const blad = ham === 'heild' ? kyn.blad : ham === 'bod' ? bBlad : ham === 'himna' ? hBlad : ham === 'mot' ? mBlad : ham === 'saman' ? sBlad : ham === 'trod' ? tBlad : <Prof spurningar={SPURN} />
  return (
    <Leiksvid titill="Taugafruman" heim={heim} ham={ham} hamir={[['heild', 'Taugafruman'], ['bod', 'Sendu boð'], ['himna', 'Boðspennan'], ['mot', 'Taugamótin'], ['saman', 'Samlagning'], ['trod', 'Taugatróðið'], ['prof', 'Prófa mig']]} onHam={(x) => { setHam(x); kyn.nulla() }} lykill={ham === 'heild' ? kyn.lykill : ham} blad={blad}
      nidri={ham === 'bod' ? <Spennurit key="a" saga={() => TF.saga} V={() => TF.V} /> : ham === 'himna' ? <Timarit deyfing={dey} onDrag={() => { if (spila) setSpila(false) }} /> : ham === 'mot' ? <Spennurit key="b" saga={() => TM.saga} V={() => TM.V} nafn="Himnuspenna eftirmótafrumu" /> : undefined}>
      {ham === 'trod' ? <Strigi key="g" horn={trHorn} hlidrun={0.12} ljomi={0.35} max={40} lysing="Taugafruma og stoðfrumurnar fjórar í kringum hana"><Trodsena valid={trod} /></Strigi>
        : ham === 'saman' ? <Strigi key="s" horn={SA} hlidrun={0.12} ljomi={0.35} max={30} lysing="Frumubolur með mótum á griplunum og síma niður úr símahólnum"><Samsena l={L} keyrsla={skot} /></Strigi>
        : ham === 'himna' ? <Strigi key="h" horn={HM} hlidrun={0.12} ljomi={0.35} lysing="Sneið úr himnu símans með natríum- og kalíumgöngum"><Himnubutur keyrsla={spila} deyfing={dey} /></Strigi>
        : ham === 'mot' ? <Strigi key="m" horn={MO} hlidrun={0.12} ljomi={0.35} lysing="Taugamót í nærmynd"><Taugamot litur={E.litur} ahrif={E.ahrif} brottnam={E.br} hindrad={hindrad} keyrsla={k * 100 + e} /></Strigi>
          : <Strigi key="t" simavidd={1.3} horn={ham === 'heild' && MJO ? { fra: [2, 6, 36], a: [6.6, -0.2, 0] } : BO} hlidrun={0.11} ljomi={0.45} max={60} lysing="Taugafruma með griplum, síma og mýelínslíðri"><Suspense fallback={null}><Taugafruma slidur={ham === 'heild' ? 'heilt' : slidur} nofn={ham === 'bod'} />{ham === 'heild' && KYN.filter((x) => kyn.sest(x.id)).map((x) => <Merki key={x.id} position={x.p!} hlid={(x.hl ?? 0) * (MJO ? 0.5 : 1)} texti={x.n} flokkur={`${x.hl ? 'lina' : ''} ${kyn.valid === x.id ? 'fremst' : ''}`} onSmell={() => kyn.smella(x.id)} />)}</Suspense></Strigi>}
    </Leiksvid>
  )
}
