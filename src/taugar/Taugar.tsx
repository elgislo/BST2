import { Suspense, useEffect, useState } from 'react'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'
import { SPURN } from './spurn'
import { HI, HI_BIL, hiFasi, hiV, Himnubutur, LJ, nullTF, orva, Spennurit, Taugafruma, Taugamot, TF, Timarit, TM, tmSkref, type Brottnam, type Slidur } from './Senur'

type Ham = 'bod' | 'himna' | 'mot' | 'prof'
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
  { n: 'Glýsín', litur: '#8fe0e8', ahrif: -1, br: 'upptaka', x: 'Hamlandi amínósýruboðefni sem verkar einkum í taugamótum mænunnar.', b: 'Gu 551; Me 86' },
  { n: 'Noradrenalín', litur: '#ffd24a', ahrif: 0, br: 'upptaka', x: 'Eykur vöku og árvekni frá blákjarna (locus coeruleus) í brú, og er aðalboðefni eftirhnoðafrumna driftaugakerfisins við líffæri.', b: 'Gu 551, 731; Me 68, 72' },
  { n: 'Dópamín', litur: '#c98cff', ahrif: 0, br: 'upptaka', x: 'Lykilboðefni í umbunarbrautum og hvatningu (VTA) og í stjórn hreyfinga frá svartefni til djúpkjarna.', b: 'Gu 551; Me 74, 172', lyf: ['Gefa kókaín', 'Kókaín lokar endurupptökuferjum fyrir dópamín (auk noradrenalíns og serótóníns). Boðefnið situr þá lengur í bilinu og eykur örvun í umbunarbrautum.', 'Me 165, 395, 396'] },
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
const BO: Horn = { fra: [-5.5, 5, 23], a: [5, -0.2, 0] }, HM: Horn = { fra: [1.8, 1.4, 18.8], a: [-0.6, -1.05, 0] }, MO: Horn = { fra: [1.4, 2.2, 18], a: [0.4, 0.9, 0] }
const sek = (x: number) => x.toFixed(1).replace('.', ',')

export default function Taugar({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState<Ham>('bod'), [mv, setMv] = useState(8), [slidur, setSlidur] = useState<Slidur>('heilt'), [, tik] = useState(0)
  const [spila, setSpila] = useState(true), [dey, setDey] = useState(false), [e, setE] = useState(0), [k, setK] = useState(1), [hindrad, setHindrad] = useState(false)
  useEffect(() => { nullTF(); const id = setInterval(() => tik((n) => n + 1), 100); return () => clearInterval(id) }, [ham])
  useEffect(() => { HI.t = HI_BIL[0] }, [ham])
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
      </>
  )
  const E = EFNI[e], sk = tmSkref(TM.t), S = skref(E, hindrad)
  const mBlad = (
    <><div className="valkostir i-rod">{EFNI.map((x, i) => <button key={x.n} type="button" aria-pressed={i === e} onClick={() => { setE(i); setHindrad(false) }}><i className="doppa" style={{ background: x.litur }} />{x.n}</button>)}</div>
      <div className="takkar"><button type="button" className="adal" onClick={() => setK(k + 1)}>Senda boð</button>{E.lyf && <button type="button" aria-pressed={hindrad} onClick={() => { setHindrad(!hindrad); setK(k + 1) }}>{E.lyf[0]}</button>}</div>
      <Mal>{hindrad && E.lyf ? <>{E.lyf[1]} <H b={E.lyf[2]} /></> : <>{E.x} <H b={E.b} /></>}</Mal>
      <div className="skrefid"><p className="talning">Skref {sk + 1} af 6</p><h2>{S[sk][0]}</h2><Mal>{S[sk][1]} <H b="Gu 548, 732; Me 56, 84" /></Mal></div>
      </>
  )
  const blad = ham === 'bod' ? bBlad : ham === 'himna' ? hBlad : ham === 'mot' ? mBlad : <Prof spurningar={SPURN} />
  return (
    <Leiksvid titill="Taugafruman" heim={heim} ham={ham} hamir={[['bod', 'Sendu boð'], ['himna', 'Boðspennan'], ['mot', 'Taugamótin'], ['prof', 'Prófa mig']]} onHam={setHam} lykill={ham} blad={blad}
      nidri={ham === 'bod' ? <Spennurit key="a" saga={() => TF.saga} V={() => TF.V} /> : ham === 'himna' ? <Timarit deyfing={dey} onDrag={() => { if (spila) setSpila(false) }} /> : ham === 'mot' ? <Spennurit key="b" saga={() => TM.saga} V={() => TM.V} nafn="Himnuspenna eftirmótafrumu" /> : undefined}>
      {ham === 'himna' ? <Strigi key="h" horn={HM} hlidrun={0.12} ljomi={0.35} lysing="Sneið úr himnu símans með natríum- og kalíumgöngum"><Himnubutur keyrsla={spila} deyfing={dey} /></Strigi>
        : ham === 'mot' ? <Strigi key="m" horn={MO} hlidrun={0.12} ljomi={0.35} lysing="Taugamót í nærmynd"><Taugamot litur={E.litur} ahrif={E.ahrif} brottnam={E.br} hindrad={hindrad} keyrsla={k * 100 + e} /></Strigi>
          : <Strigi key="t" simavidd={1.3} horn={BO} hlidrun={0.11} ljomi={0.45} max={60} lysing="Taugafruma með griplum, síma og mýelínslíðri"><Suspense fallback={null}><Taugafruma slidur={slidur} nofn={ham === 'bod'} /></Suspense></Strigi>}
    </Leiksvid>
  )
}
