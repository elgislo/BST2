import { useEffect, useState, type ReactNode } from 'react'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'
import { Merki } from '../svid/Merki'
import { Takkar } from '../lifur/efni'
import { MJO, useKynning, type Hluti } from '../liffaerin/Kynning'
import HimnaSena, { BILID, daelan, LITIR_EINDA as L, type HimnuStada, type Leid } from './HimnaSena'
import { SPURN } from './himnuspurn'

type Ham = Leid | 'prof'
const HAMIR: [Ham, string][] = [['heild', 'Frumuhimnan'], ['einfalt', 'Einfalt flæði'], ['gong', 'Jónagöng'], ['ferja', 'Ferjuprótein'], ['osmosa', 'Osmósa'], ['daela', 'Na⁺-K⁺ dælan'], ['inn', 'Innfrymun'], ['ut', 'Útfrymun'], ['prof', 'Prófa mig']]
const VITT: Horn = { fra: [-3, 5.5, 23], a: [0, 0, 0] }, NAER: Horn = { fra: [-1, 1.7, 16.5], a: [0, 0, 0] }, BLADRA: Horn = { fra: [-1.5, 2.4, 20], a: [0, -1.2, 0] }
const HORN: Record<Leid, Horn> = { heild: MJO ? { fra: [-1, 3, 25], a: [0, 0, 0] } : { fra: [-1.5, 3, 20.5], a: [0.3, 0, 0] }, einfalt: VITT, gong: NAER, ferja: { fra: [-1.5, 3, 19], a: [0, 0, 0] }, osmosa: { fra: [0, 2, 21], a: [0, 0, 0] }, daela: NAER, inn: BLADRA, ut: BLADRA }
const KYN: Hluti[] = [
  { id: 'fita', n: 'Fitulagið', x: 'Tvö lög af fosfólípíðum snúa hölunum saman. Halarnir hrinda frá sér vatni, svo sykur og jónir stoppa hér. Súrefni og koltvísýringur leysast í fitu og fara beint í gegn.', b: 'Gu 13, 45, 46; Al 383', p: [-BILID * 0.5, 1.1, 0.2], hl: -30 },
  { id: 'gong', n: 'Jónagöng', x: 'Vatnsfyllt göng sem hleypa ákveðnum jónum í gegn. Mörg þeirra eru með hlið sem opnast og lokast, svo fruman ræður hvenær jónirnar komast yfir.', b: 'Gu 45, 47; Al 383', p: [-BILID, 1.4, 0.8], hl: -60 },
  { id: 'ferja', n: 'Ferjuprótein', x: 'Grípur sameind öðrum megin, til dæmis glúkósa, breytir um lögun og sleppir henni hinum megin. Án þess kæmist fruman ekki í sykurinn, því fitan hleypir honum ekki yfir.', b: 'Gu 45, 49, 50; Al 383', p: [0, 1.4, 0.8], hl: 60 },
  { id: 'daela', n: 'Na⁺-K⁺ dælan', x: 'Dælir natríum út og kalíum inn á móti straumnum. Það kostar ATP. Stöðvist hún safnast natríum fyrir inni, vatnið eltir og fruman bólgnar.', b: 'Gu 53, 54', p: [BILID, 1.4, 0.8], hl: 60 },
]
const DAELA: [number, string][] = [[0, 'Þrjár Na⁺ í umfrymi bindast dælunni.'], [0.24, 'ATP klofnar. Fosfat festist við dæluna, hún breytir um lögun og Na⁺ fara út.'], [0.48, 'Tvær K⁺ utan frumu bindast dælunni.'], [0.68, 'Fosfatið losnar, dælan fær fyrri lögun og K⁺ fara inn.']]
const LAUSNIR = [[0, 'Jafnseltin lausn'], [-1, 'Hvað ef vökvinn er of þunnur?'], [1, 'Hvað ef vökvinn er of saltur?']] as const

function Daeluskref() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = setInterval(() => { let r = 0; DAELA.forEach(([t], j) => { if (daelan.t >= t) r = j }); setI(r) }, 100)
    return () => clearInterval(id)
  }, [])
  return <Mal sem="ol" className="radir">{DAELA.map(([, x], j) => <li key={x} className={i === j ? 'nu' : ''}>{x}</li>)}</Mal>
}
const Lykill = ({ a }: { a: [string, string][] }) => <ul className="lykill">{a.map(([c, t]) => <li key={t}><i style={{ background: c }} />{t}</li>)}</ul>

export default function Himna({ heim }: { heim: () => void }) {
  const [s, setS] = useState<HimnuStada>({ leid: 'heild', hlid: true, insulin: false, lausn: 0 }), [prof, setProf] = useState(false)
  const velja = (x: Partial<HimnuStada>) => setS((g) => ({ ...g, ...x }))
  const kyn = useKynning(KYN, { n: 'Himnan ræður hvað fer inn og út', allt: 'Öll himnan', texti: <><Mal>Frumuhimnan er tvöfalt lag af fitu með próteinum í. Fitan heldur vatninu inni og úti aðskildu, þess vegna getur fruman haft annað innihald en vökvinn í kringum hana. <H b="Gu 13, 45" /></Mal>
    <Mal>Súrefni kemst beint í gegn. Sykur, jónir og flest annað þarf prótein til að komast yfir, og stórar agnir eru teknar inn í blöðrum. Bili eitt prótein stoppar efnið sem það flutti, og það getur dugað til að valda sjúkdómi. <H b="Al 383; Gu 18; Ro 223" /></Mal></> })
  const blad: Record<Leid, ReactNode> = {
    heild: kyn.blad,
    einfalt: (
      <><h2>Beint í gegnum fituna</h2>
        <Mal>Fituleysanlegar sameindir eins og súrefni og koltvísýringur smjúga beint í gegnum tvöfalda fitulagið, undan styrkfallanda. Það er óvirkur flutningur og kostar enga orku. <H b="Gu 18, 46; Al 387" /></Mal>
        <Mal>Hraðinn fer eftir því hvað leiðin er löng. Safnist vökvi í lungun þarf súrefnið að fara í gegnum hann líka, og þá kemst minna af því í blóðið. <H b="Gu 491" /></Mal>
        <Lykill a={[[L.o2, 'Súrefni'], [L.co2, 'Koltvísýringur']]} /></>),
    gong: (
      <><h2>Göng með hliði</h2>
        <Mal>Hlaðnar jónir komast ekki gegnum fituna og þurfa sérhæfð jónagöng sem opnast og lokast með hliði. K⁺ er 10 til 30 sinnum styrkara inni í frumunni og streymir því út þegar hliðið opnast. <H b="Al 387, 392; Gu 46" /></Mal>
        <Mal>Í slímseigjusjúkdómi eru klóríðgöng biluð. Þá vantar vatn í slímið í lungunum, það verður seigt og stíflar öndunarveginn. <H b="Ro 223, 225" /></Mal>
        <Lykill a={[[L.k, 'Kalíumjónir, K⁺']]} />
        <div className="takkar"><button type="button" className="adal" onClick={() => velja({ hlid: !s.hlid })}>{s.hlid ? 'Loka hliðinu' : 'Opna hliðið'}</button></div></>),
    ferja: (
      <><h2>Glúkósi fær far</h2>
        <Mal>Glúkósi og flestar amínósýrur komast inn með auðvelduðu flæði: sameindin binst ferjupróteini sem skiptir um lögun og sleppir henni hinum megin. Insúlín getur aukið glúkósaflutning um GLUT4 allt að 10 til 20-falt. <H b="Gu 49, 50" /></Mal>
        <Mal>Vanti insúlín, eins og í sykursýki af tegund 1, verður glúkósinn eftir í blóðinu og fruman brennir fitu í staðinn. <H b="Gu 947, 950" /></Mal>
        <Lykill a={[[L.glu, 'Glúkósi']]} />
        <div className="takkar"><button type="button" className="adal" onClick={() => velja({ insulin: !s.insulin })}>{s.insulin ? 'Taka insúlín' : 'Bæta við insúlíni'}</button></div></>),
    osmosa: (
      <><h2>{s.lausn === 0 ? 'Vatnið eltir saltið' : s.lausn === -1 ? 'Hvað ef vökvinn er of þunnur?' : 'Hvað ef vökvinn er of saltur?'}</h2>
        <Mal>{s.lausn === 0 ? 'Vatn fer þangað sem meira er af uppleystum efnum. Þess vegna þarf saltið í blóðinu að haldast jafnt. Í jafnseltinni lausn (0,9% NaCl) er jafn mikið beggja vegna himnunnar, svo rauða blóðkornið hvorki bólgnar né skreppur saman.' : s.lausn === -1 ? 'Lausnin er undirseltin (<0,9% NaCl): minna er af uppleystum efnum úti en inni. Vatn streymir inn í kornið svo það þenst út og getur sprungið (blóðrof). Falli natríum í blóði hratt bólgna líka frumur í heilanum, og það getur valdið krömpum og dái.' : 'Lausnin er yfirseltin (>0,9% NaCl): meira er af uppleystum efnum úti en inni. Vatn streymir út úr korninu svo það skreppur saman og krumpast.'} <H b={s.lausn === -1 ? 'Gu 292, 295' : 'Gu 292'} /></Mal>
        <Lykill a={[[L.vatn, 'Vatn']]} />
        <div className="takkar">{LAUSNIR.filter(([v]) => v !== s.lausn).map(([v, t]) => <button key={v} type="button" onClick={() => velja({ lausn: v })}>{t}</button>)}</div></>),
    daela: (
      <><h2>Dælt á móti straumnum</h2>
        <Mal>Na⁺-K⁺ dælan færir jónir á móti styrkfallandanum og notar til þess um 30% af öllu ATP í frumunni. Klárist það safnast natríum fyrir inni, vatnið eltir og fruman bólgnar. <H b="Al 391, 392; Gu 53, 54; Ro 12" /></Mal>
        <Daeluskref /><Lykill a={[[L.na, 'Natríumjónir, Na⁺'], [L.k, 'Kalíumjónir, K⁺'], [L.pi, 'Fosfat']]} />
        <Mal className="smatt">Fruman er neikvæð að innan, mest af því að K⁺ lekur út um lekagöng. Dælan heldur við styrkmuninum sem knýr lekann en á sjálf lítinn beinan þátt í spennunni. <H b="Al 398, 399, 416" /></Mal></>),
    inn: s.stopp ? (
      <><h2>Hvað ef viðtakann vantar?</h2>
        <Mal>Sumir fæðast með gallaðan viðtaka og þá grípur ekkert kólesterólið. Himnan leggst ekki utan um kólesterólið og það verður eftir í blóðinu. Þar sest það í æðaveggina og eykur hættu á æðakölkun. <H b="Al 517; Ro 223" /></Mal>
        <div className="takkar"><button type="button" className="adal" onClick={() => velja({ stopp: false })}>Láta viðtakann virka</button></div><Lykill a={[[L.vatn, 'Kólesteról í próteinhjúp']]} /></>) : (
      <><h2>Himnan gleypir</h2>
        <Mal>Himnan leggst inn á við og klemmir af blöðru með því sem fruman vill ná í. Þannig sækja frumur kólesteról í blóðið: viðtakar á himnunni grípa það og fara með það inn. <H b="Al 516, 517" /></Mal>
        <div className="takkar"><button type="button" onClick={() => velja({ stopp: true })}>Hvað ef viðtakann vantar?</button></div><Lykill a={[[L.vatn, 'Kólesteról í próteinhjúp']]} />
        <Mal className="smatt">Í frumudrykkju (pinocytosis) eru bólurnar örsmáar og fullar af vökva. Í agnaáti (phagocytosis) gleypir fruman stórar agnir eins og bakteríur. <H b="Gu 18, 19; Al 516" /></Mal></>),
    ut: s.stopp ? (
      <><h2>Hvað ef bótúlíneitur kemst í taugina?</h2>
        <Mal>Eitrið skemmir próteinin sem festa bóluna við himnuna. Boðefnið situr þá fast inni í tauginni, vöðvinn fær engin boð og lamast. <H b="GG 186, 266" /></Mal>
        <div className="takkar"><button type="button" className="adal" onClick={() => velja({ stopp: false })}>Taka eitrið burt</button></div><Lykill a={[[L.bodefni, 'Boðefni í bólu']]} /></>) : (
      <><h2>Fruman seytir</h2>
        <Mal>Seytibóla rennur saman við frumuhimnuna og losar innihaldið út í utanfrumuvökvann. Þannig seytir fruman hormónum, meltingarensímum og taugaboðefnum, og bætir um leið nýrri himnu við yfirborðið. <H b="Al 21, 515" /></Mal>
        <div className="takkar"><button type="button" onClick={() => velja({ stopp: true })}>Hvað ef bótúlíneitur kemst í taugina?</button></div><Lykill a={[[L.bodefni, 'Efni sem er seytt']]} /></>),
  }
  return (
    <Leiksvid titill="Frumuhimnan" heim={heim} ham={prof ? 'prof' : s.leid} hamir={HAMIR} onHam={(h) => { daelan.t = 0; kyn.nulla(); setProf(h === 'prof'); velja({ leid: h === 'prof' ? 'einfalt' : h, hlid: true, insulin: false, lausn: 0, stopp: false }) }} lykill={prof ? 'prof' : s.leid === 'heild' ? kyn.lykill : `${s.leid}${s.lausn}${!!s.stopp}`}
      blad={prof ? <Prof spurningar={SPURN} onStada={(i, svarad) => { const leid = svarad ? SPURN[i].s : 'einfalt'; daelan.t = 0; velja({ leid, lausn: leid === 'osmosa' ? -1 : 0, stopp: false }) }} /> : <>{blad[s.leid]}<Mal className="smatt">Skýringarmynd. Sameindir eru ekki í réttum stærðarhlutföllum.</Mal></>}>
      <Strigi horn={HORN[s.leid]} hlidrun={0.12} ljomi={0.3} lysing="Þrívíð frumuhimna með sameindum á ferð"><HimnaSena s={s} />{!prof && s.leid === 'heild' && KYN.filter((x) => kyn.sest(x.id)).map((x) => <Merki key={x.id} position={x.p!} hlid={x.hl! * (MJO ? 0.5 : 1)} texti={x.n} flokkur={kyn.valid === x.id ? 'lina fremst' : 'lina'} onSmell={() => kyn.smella(x.id)} />)}</Strigi>
    </Leiksvid>
  )
}
