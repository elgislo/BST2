import { useEffect, useState, type ReactNode } from 'react'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'
import HimnaSena, { daelan, LITIR_EINDA as L, type HimnuStada, type Leid } from './HimnaSena'
import { SPURN } from './himnuspurn'

type Ham = Leid | 'prof'
const HAMIR: [Ham, string][] = [['einfalt', 'Einfalt flæði'], ['gong', 'Jónagöng'], ['ferja', 'Ferjuprótein'], ['osmosa', 'Osmósa'], ['daela', 'Na⁺-K⁺ dælan'], ['inn', 'Innfrymun'], ['ut', 'Útfrymun'], ['prof', 'Prófa mig']]
const VITT: Horn = { fra: [-3, 5.5, 23], a: [0, 0, 0] }, NAER: Horn = { fra: [-1, 1.7, 16.5], a: [0, 0, 0] }, BLADRA: Horn = { fra: [-1.5, 2.4, 20], a: [0, -1.2, 0] }
const HORN: Record<Leid, Horn> = { einfalt: VITT, gong: NAER, ferja: { fra: [-1.5, 3, 19], a: [0, 0, 0] }, osmosa: { fra: [0, 2, 21], a: [0, 0, 0] }, daela: NAER, inn: BLADRA, ut: BLADRA }
const DAELA: [number, string][] = [[0, 'Þrjár Na⁺ í umfrymi bindast dælunni.'], [0.24, 'ATP klofnar. Fosfat festist við dæluna, hún breytir um lögun og Na⁺ fara út.'], [0.48, 'Tvær K⁺ utan frumu bindast dælunni.'], [0.68, 'Fosfatið losnar, dælan fær fyrri lögun og K⁺ fara inn.']]
const LAUSNIR = [[0, 'Jafnseltin'], [-1, 'Undirseltin'], [1, 'Yfirseltin']] as const

function Daeluskref() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = setInterval(() => { let r = 0; DAELA.forEach(([t], j) => { if (daelan.t >= t) r = j }); setI(r) }, 100)
    return () => clearInterval(id)
  }, [])
  return <ol className="radir">{DAELA.map(([, x], j) => <li key={x} className={i === j ? 'nu' : ''}>{x}</li>)}</ol>
}
const Lykill = ({ a }: { a: [string, string][] }) => <ul className="lykill">{a.map(([c, t]) => <li key={t}><i style={{ background: c }} />{t}</li>)}</ul>

export default function Himna({ heim }: { heim: () => void }) {
  const [s, setS] = useState<HimnuStada>({ leid: 'einfalt', hlid: true, insulin: false, lausn: 0 }), [prof, setProf] = useState(false)
  const velja = (x: Partial<HimnuStada>) => setS((g) => ({ ...g, ...x }))
  const blad: Record<Leid, ReactNode> = {
    einfalt: (
      <><h2>Beint í gegnum fituna</h2>
        <Mal>Fituleysanlegar sameindir eins og súrefni og koltvísýringur smjúga beint í gegnum tvöfalda fitulagið, undan styrkfallanda. Það er óvirkur flutningur og kostar enga orku. <H b="Gu 18, 46; Al 387" /></Mal>
        <Lykill a={[[L.o2, 'Súrefni'], [L.co2, 'Koltvísýringur']]} /></>),
    gong: (
      <><h2>Göng með hliði</h2>
        <Mal>Hlaðnar jónir komast ekki gegnum fituna og þurfa sérhæfð jónagöng sem opnast og lokast með hliði. K⁺ er 10 til 30 sinnum styrkara inni í frumunni og streymir því út þegar hliðið opnast. <H b="Al 387, 392; Gu 46" /></Mal>
        <Lykill a={[[L.k, 'Kalíumjónir, K⁺']]} />
        <div className="takkar"><button type="button" className="adal" onClick={() => velja({ hlid: !s.hlid })}>{s.hlid ? 'Loka hliðinu' : 'Opna hliðið'}</button></div></>),
    ferja: (
      <><h2>Glúkósi fær far</h2>
        <Mal>Glúkósi og flestar amínósýrur komast inn með auðvelduðu flæði: sameindin binst ferjupróteini sem skiptir um lögun og sleppir henni hinum megin. Insúlín getur aukið glúkósaflutning um GLUT4 allt að 10 til 20-falt. <H b="Gu 49, 50" /></Mal>
        <Lykill a={[[L.glu, 'Glúkósi']]} />
        <div className="takkar"><button type="button" className="adal" onClick={() => velja({ insulin: !s.insulin })}>{s.insulin ? 'Taka insúlín' : 'Bæta við insúlíni'}</button></div></>),
    osmosa: (
      <><h2>{s.lausn === 0 ? 'Jafnseltin lausn' : s.lausn === -1 ? 'Undirseltin lausn' : 'Yfirseltin lausn'}</h2>
        <Mal>{s.lausn === 0 ? 'Í jafnseltinni lausn (0,9% NaCl) er vatnsstyrkurinn jafn beggja vegna himnunnar og rauða blóðkornið hvorki bólgnar né skreppur saman.' : s.lausn === -1 ? 'Í undirseltinni lausn (<0,9% NaCl) er lægri styrkur ógegndræpra efna úti. Vatn streymir inn í kornið svo það þenst út og getur sprungið (blóðrof).' : 'Í yfirseltinni lausn (>0,9% NaCl) er hærri styrkur uppleystra efna úti. Vatn streymir út úr korninu svo það skreppur saman og krumpast.'} <H b="Gu 292" /></Mal>
        <Lykill a={[[L.vatn, 'Vatn']]} />
        <div className="takkar">{LAUSNIR.map(([v, t]) => <button key={v} type="button" aria-pressed={s.lausn === v} onClick={() => velja({ lausn: v })}>{t}</button>)}</div></>),
    daela: (
      <><h2>Dælt á móti straumnum</h2>
        <Mal>Na⁺-K⁺ dælan færir jónir á móti styrkfallandanum og notar til þess um 30% af öllu ATP í frumunni. Klárist það safnast natríum fyrir inni, vatnið eltir og fruman bólgnar. <H b="Al 391, 392; Gu 53, 54; Ro 12" /></Mal>
        <Daeluskref /><Lykill a={[[L.na, 'Natríumjónir, Na⁺'], [L.k, 'Kalíumjónir, K⁺'], [L.pi, 'Fosfat']]} />
        <Mal className="smatt">Fruman er neikvæð að innan, mest af því að K⁺ lekur út um lekagöng. Dælan heldur við styrkmuninum sem knýr lekann en á sjálf lítinn beinan þátt í spennunni. <H b="Al 398, 399, 416" /></Mal></>),
    inn: (
      <><h2>Fruman drekkur</h2>
        <Mal>Í frumudrykkju (pinocytosis) leggst himnan inn á við og klemmir af örsmáa bólu (100–200 nm) með vökva og stórum sameindum sem renna til leysikorna. Í agnaáti (phagocytosis) gleypir fruman stórar agnir eins og bakteríur. <H b="Gu 18, 19; Al 20, 516" /></Mal>
        <Lykill a={[[L.vatn, 'Efni í utanfrumuvökva']]} /></>),
    ut: (
      <><h2>Fruman seytir</h2>
        <Mal>Seytibóla rennur saman við frumuhimnuna og losar innihaldið út í utanfrumuvökvann. Þannig seytir fruman hormónum, meltingarensímum og taugaboðefnum, og bætir um leið nýrri himnu við yfirborðið. <H b="Al 21, 515" /></Mal>
        <Lykill a={[[L.bodefni, 'Efni sem er seytt']]} /></>),
  }
  return (
    <Leiksvid titill="Frumuhimnan" heim={heim} ham={prof ? 'prof' : s.leid} hamir={HAMIR} onHam={(h) => { daelan.t = 0; setProf(h === 'prof'); velja({ leid: h === 'prof' ? 'einfalt' : h, hlid: true, insulin: false, lausn: 0 }) }} lykill={prof ? 'prof' : s.leid + s.lausn}
      blad={prof ? <Prof spurningar={SPURN} onStada={(i, svarad) => { const leid = svarad ? SPURN[i].s : 'einfalt'; daelan.t = 0; velja({ leid, lausn: leid === 'osmosa' ? -1 : 0 }) }} /> : <>{blad[s.leid]}<Mal className="smatt">Skýringarmynd. Sameindir eru ekki í réttum stærðarhlutföllum.</Mal></>}>
      <Strigi horn={HORN[s.leid]} hlidrun={0.12} ljomi={0.3} lysing="Þrívíð frumuhimna með sameindum á ferð"><HimnaSena s={s} /></Strigi>
    </Leiksvid>
  )
}
