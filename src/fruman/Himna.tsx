import { useEffect, useState, type ReactNode } from 'react'
import { H } from '../components/Smatt'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import HimnaSena, { daelan, LITIR_EINDA as L, type HimnuStada, type Leid } from './HimnaSena'

const HAMIR: [Leid, string][] = [['einfalt', 'Einfalt flæði'], ['gong', 'Jónagöng'], ['ferja', 'Ferjuprótein'], ['osmosa', 'Osmósa'], ['daela', 'Na⁺-K⁺ dælan'], ['inn', 'Innfrymun'], ['ut', 'Útfrymun']]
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
  const [s, setS] = useState<HimnuStada>({ leid: 'einfalt', hlid: true, insulin: false, lausn: 0 })
  const velja = (x: Partial<HimnuStada>) => setS((g) => ({ ...g, ...x }))
  const blad: Record<Leid, ReactNode> = {
    einfalt: (
      <><h2>Beint í gegnum fituna</h2>
        <p className="meginmal">Fituleysanleg efni eins og súrefni og koltvísýringur flæða milli lípíðanna, frá hærri styrk til lægri. Það kostar frumuna enga orku. <H b="43" /></p>
        <Lykill a={[[L.o2, 'Súrefni'], [L.co2, 'Koltvísýringur']]} /></>),
    gong: (
      <><h2>Göng með hliði</h2>
        <p className="meginmal">Jónir komast ekki gegnum fituna. Þær fara um göng sem hleypa ákveðinni jón í gegn, undan styrkfallanda. Hér er K⁺, sem meira er af inni í frumunni. <H b="42, 44, 46" /></p>
        <Lykill a={[[L.k, 'Kalíumjónir, K⁺']]} />
        <div className="takkar"><button type="button" className="adal" onClick={() => velja({ hlid: !s.hlid })}>{s.hlid ? 'Loka hliðinu' : 'Opna hliðið'}</button></div></>),
    ferja: (
      <><h2>Glúkósi fær far</h2>
        <p className="meginmal">Glúkósi binst ferjupróteini utan á himnunni. Próteinið breytir um lögun og sleppir honum inn. Insúlín fjölgar þessum próteinum í himnu ákveðinna frumna. <H b="44–45" /></p>
        <Lykill a={[[L.glu, 'Glúkósi']]} />
        <div className="takkar"><button type="button" className="adal" onClick={() => velja({ insulin: !s.insulin })}>{s.insulin ? 'Taka insúlín' : 'Bæta við insúlíni'}</button></div></>),
    osmosa: (
      <><h2>{s.lausn === 0 ? 'Jafnseltin lausn' : s.lausn === -1 ? 'Undirseltin lausn' : 'Yfirseltin lausn'}</h2>
        <p className="meginmal">{s.lausn === 0 ? 'Í 0,9% saltlausn fer jafnmikið vatn inn og út. Rauða blóðkornið heldur lögun sinni.' : s.lausn === -1 ? 'Minna er af uppleystum efnum utan við kornið en inni í því. Vatn fer hraðar inn en út, kornið þenst og springur að lokum (hemolysis).' : 'Meira er af uppleystum efnum utan við kornið en inni í því. Vatn fer hraðar út en inn og kornið skreppur saman (crenation).'} <H b="45–46" /></p>
        <Lykill a={[[L.vatn, 'Vatn']]} />
        <div className="takkar">{LAUSNIR.map(([v, t]) => <button key={v} type="button" aria-pressed={s.lausn === v} onClick={() => velja({ lausn: v })}>{t}</button>)}</div></>),
    daela: (
      <><h2>Dælt á móti straumnum</h2>
        <p className="meginmal">Dælan heldur Na⁺ lágu og K⁺ háu inni í frumunni. Dæmigerð fruma notar um 40% af ATP sínu í virkan flutning. <H b="46–47" /></p>
        <Daeluskref /><Lykill a={[[L.na, 'Natríumjónir, Na⁺'], [L.k, 'Kalíumjónir, K⁺'], [L.pi, 'Fosfat']]} /></>),
    inn: (
      <><h2>Fruman drekkur</h2>
        <p className="meginmal">Himnan leggst inn á við og lokast um dropa af utanfrumuvökva. Blaðran losnar af og rennur saman við leysikorn. Þetta heitir frumudrykkja. Agnaát er önnur gerð innfrymunar. Þá tekur fruman inn stórar agnir, til dæmis bakteríur. <H b="47" /></p>
        <Lykill a={[[L.vatn, 'Efni í utanfrumuvökva']]} /></>),
    ut: (
      <><h2>Fruman seytir</h2>
        <p className="meginmal">Seytiblaðra rennur saman við frumuhimnuna og losar innihaldið út. Þannig losa frumur meltingarensím, hormón og taugaboðefni. <H b="48" /></p>
        <Lykill a={[[L.bodefni, 'Efni sem er seytt']]} /></>),
  }
  return (
    <Leiksvid titill="Frumuhimnan" heim={heim} ham={s.leid} hamir={HAMIR} onHam={(leid) => { daelan.t = 0; velja({ leid }) }} lykill={s.leid + s.lausn} blad={<>{blad[s.leid]}<p className="smatt">Skýringarmynd. Sameindir eru ekki í réttum stærðarhlutföllum.</p></>}>
      <Strigi horn={HORN[s.leid]} hlidrun={0.12} ljomi={0.3} lysing="Þrívíð frumuhimna með sameindum á ferð"><HimnaSena s={s} /></Strigi>
    </Leiksvid>
  )
}
