import { Suspense, useEffect, useState } from 'react'
import { H } from '../components/Smatt'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof, type Spurn } from '../svid/Prof'
import { HI, HI_BIL, hiFasi, hiV, Himnubutur, LJ, nullTF, orva, Spennurit, Taugafruma, Taugamot, TF, Timarit, TM, tmSkref, type Brottnam, type Slidur } from './Senur'

type Ham = 'bod' | 'himna' | 'mot' | 'prof'
const ATVIK: Record<typeof TF.atvik, { h: string; t: string; b: string }> = {
  '': { h: 'Fáðu frumuna til að senda boð', t: 'Stilltu styrk áreitisins og örvaðu griplurnar. Himnan þarf að komast úr −70 mV upp í −55 mV við símahólinn.', b: '230' },
  veikt: { h: 'Of veikt', t: 'Afskautunin náði ekki þröskuldi. Hún dofnar og ekkert boð fer af stað.', b: '231' },
  bod: { h: 'Boðspenna', t: 'Þröskuldi var náð. Boðspennan er alltaf jafn stór, sama hve sterkt áreitið er. Þetta er lögmálið allt eða ekkert.', b: '231' },
  hvild: { h: 'Torleiðnitími', t: 'Fruman var nýbúin að senda boð. Í stutta stund getur hún ekki myndað annað.', b: '231' },
  komid: { h: 'Boðið er komið á leiðarenda', t: 'Í símaendunum kveikir það á losun boðefnis yfir taugamótin.', b: '233' },
  tynt: { h: 'Boðið týndist', t: 'Í MS eyðileggur ónæmiskerfið mýelín í miðtaugakerfinu. Boðin hægja á sér og stöðvast.', b: '235' },
}
const FASAR: { h: string; t: string; b: string; c: string }[] = [
  { h: 'Hvíldarspenna', t: 'Himnan er skautuð, −70 mV að innan. Na⁺ er mest úti og K⁺ mest inni. K⁺ lekur út og dælan heldur jafnvæginu við.', b: '229, 230', c: '#a98e8a' },
  { h: 'Áreiti', t: 'Himnan afskautast að þröskuldi, um −55 mV. Þar opnast spennustýrðu göngin.', b: '230', c: '#ffc45a' },
  { h: 'Afskautun', t: 'Na⁺ göngin opnast fyrst. Na⁺ streymir inn og innra borðið verður jákvætt, allt að +30 mV. Af- og endurskautun taka saman um 1 ms.', b: '230', c: LJ.na },
  { h: 'Endurskautun', t: 'Na⁺ göngin lokast um leið og hægari K⁺ göngin opnast. K⁺ streymir út og spennan fellur aftur.', b: '230', c: LJ.k },
  { h: 'Ofskautun', t: 'K⁺ göngin eru enn opin og spennan fer niður fyrir −70 mV. Þegar þau lokast kemst hvíldarspennan á.', b: '230, 231', c: '#7fb4ff' },
  { h: 'Engin boðspenna', t: 'Staðdeyfilyf hindrar opnun spennustýrðra Na⁺ ganga. Sársaukaboðið kemst ekki fram hjá deyfða svæðinu.', b: '232', c: '#7fe0b0' },
]
interface Efni { n: string; litur: string; ahrif: 1 | -1 | 0; br: Brottnam; x: string; b: string; lyf?: [string, string, string] }
const EFNI: Efni[] = [
  { n: 'Asetýlkólín', litur: '#ff8ab8', ahrif: 1, br: 'ensim', x: 'Örvar beinagrindarvöðva en hamlar hjartanu. Ensímið asetýlkólínesterasi brýtur það hratt niður.', b: '234, 271' },
  { n: 'Glútamat', litur: '#ff7a4a', ahrif: 1, br: 'upptaka', x: 'Öflugt örvandi boðefni í miðtaugakerfinu.', b: '234' },
  { n: 'GABA', litur: '#6fb8ff', ahrif: -1, br: 'upptaka', x: 'Mikilvægt hamlandi boðefni. Kvíðastillandi lyf eins og díazepam auka áhrif þess.', b: '234' },
  { n: 'Glýsín', litur: '#8fe0e8', ahrif: -1, br: 'upptaka', x: 'Hamlandi boðefni í miðtaugakerfinu, eins og GABA.', b: '234' },
  { n: 'Noradrenalín', litur: '#ffd24a', ahrif: 0, br: 'upptaka', x: 'Tengist vöku, draumum og skapi. Flestar eftirhnoðafrumur driftaugakerfisins losa það.', b: '234, 235, 271' },
  { n: 'Dópamín', litur: '#c98cff', ahrif: 0, br: 'upptaka', x: 'Virkt í tilfinningum, fíkn og vellíðan. Stýrir líka vöðvaspennu og hreyfingu.', b: '235', lyf: ['Gefa kókaín', 'Kókaín hindrar endurupptöku dópamíns. Það situr lengur í bilinu og oförvar ákveðin heilasvæði.', '235'] },
  { n: 'Serótónín', litur: '#7fe0a0', ahrif: 0, br: 'upptaka', x: 'Talið tengjast skapi, matarlyst, hitastjórnun og því að sofna.', b: '235', lyf: ['Gefa SSRI-lyf', 'SSRI-lyf eins og flúoxetín hindra endurupptöku serótóníns og lengja virkni þess. Þau hjálpa við sumum gerðum þunglyndis.', '234'] },
  { n: 'Endorfín', litur: '#ffb0d8', ahrif: 0, br: 'flaedi', x: 'Taugapeptíð. Náttúruleg verkjalyf líkamans.', b: '235' },
]
const skref = (E: Efni, hindrad: boolean): [string, string][] => [
  ['Boðið kemur', 'Boðspennan berst niður í símaendann.'],
  ['Ca²⁺ streymir inn', 'Spennustýrð kalsíumgöng opnast.'],
  ['Boðefnið losnar', 'Blöðrurnar renna saman við himnuna.'],
  ['Það binst viðtökum', 'Sameindirnar flæða yfir bilið.'],
  E.ahrif === 1 ? ['Afskautun', 'Göng opnast. Þröskuldi er náð og ný boðspenna kviknar.'] : E.ahrif === -1 ? ['Ofskautun', 'Spennan fjarlægist þröskuldinn. Boð verður ólíklegra.'] : ['Göng opnast', 'Jónirnar ráða því hvort himnan afskautast eða ofskautast.'],
  hindrad ? ['Boðefnið situr eftir', 'Áhrifin vara lengur.'] : E.br === 'ensim' ? ['Ensím brýtur það niður', 'Áhrifin hætta fljótt.'] : E.br === 'upptaka' ? ['Það er tekið upp aftur', 'Taugafruman eða taugatróðið sækir það.'] : ['Það flæðir burt', 'Þá nær það ekki lengur til viðtakanna.'],
]
const SPURN: Spurn[] = [
  { q: 'Hver er hvíldarspenna taugafrumu?', o: ['Um −70 mV', 'Um −55 mV', '0 mV', 'Um +30 mV'], x: 'Mínusinn þýðir að innra borð himnunnar er neikvætt miðað við það ytra.', b: '229' },
  { q: 'Hvað veldur afskautun í boðspennu?', o: ['Na⁺ streymir inn', 'K⁺ streymir út', 'Ca²⁺ streymir út', 'Dælan stöðvast'], x: 'Spennustýrð Na⁺ göng opnast við þröskuld og spennan fer í +30 mV.', b: '230' },
  { q: 'Hvað veldur endurskautun?', o: ['K⁺ streymir út', 'Na⁺ streymir inn', 'K⁺ streymir inn', 'Boðefni losnar'], x: 'K⁺ göngin opnast hægar, um leið og Na⁺ göngin lokast.', b: '230' },
  { q: 'Áreiti er tvöfalt sterkara en þarf til að ná þröskuldi. Hvernig verður boðspennan?', o: ['Jafn stór og venjulega', 'Tvöfalt stærri', 'Aðeins stærri', 'Hún verður ekki til'], x: 'Boðspennan fylgir lögmálinu allt eða ekkert.', b: '231' },
  { q: 'Hvað er stökkleiðni?', o: ['Boðið virðist hoppa milli Raníver-hnúta', 'Boðið hoppar yfir taugamót', 'Boðið fer eftir síma án mýelíns', 'Boðið fer í báðar áttir'], x: 'Straumurinn fer aðeins yfir himnuna við hnútana í síma með mýelínslíðri.', b: '231' },
  { q: 'Hvaða sími leiðir boð hraðast?', o: ['Sver með mýelíni', 'Grannur með mýelíni', 'Sver án mýelíns', 'Grannur án mýelíns'], x: 'Sverustu símarnir hafa allir mýelín. Kuldi hægir á boðunum.', b: '231' },
  { q: 'Hvað myndar mýelínslíður í miðtaugakerfinu?', o: ['Oligodendrócýtar', 'Schwann-frumur', 'Astrócýtar', 'Míkróglía'], x: 'Schwann-frumur gera það í úttaugakerfinu.', b: '227, 228' },
  { q: 'Hvaða jón kemur blöðrunum til að losa boðefni?', o: ['Ca²⁺', 'Na⁺', 'K⁺', 'Cl⁻'], x: 'Ca²⁺ streymir inn í símaendann þegar boðið kemur.', b: '233' },
  { q: 'Hvers vegna berast boð aðeins í eina átt yfir taugamót með boðefnum?', o: ['Aðeins símaendinn losar boðefnið og aðeins hin fruman hefur viðtakana', 'Bilið er of breitt til baka', 'Mýelínið stöðvar þau', 'Ca²⁺ fer aðeins út'], x: 'Rafræn taugamót geta hins vegar borið boð í báðar áttir.', b: '233, 234' },
  { q: 'Hvað af þessu er hamlandi boðefni?', o: ['GABA', 'Glútamat', 'Aspartat', 'Asetýlkólín við vöðva'], x: 'GABA og glýsín eru helstu hamlandi boðefnin í miðtaugakerfinu.', b: '234' },
  { q: 'Hverjar þrjár leiðir fjarlægja boðefni úr taugamótabilinu?', o: ['Flæði, ensím og upptaka í frumur', 'Síun, seyting og bruni', 'Mýelín, dæla og blóð', 'Átfrumun, flæði og hiti'], x: 'Endurupptaka er þegar frumurnar sem losuðu efnið taka það upp aftur.', b: '233' },
  { q: 'Hvað gera SSRI-lyf?', o: ['Hindra endurupptöku serótóníns', 'Auka niðurbrot serótóníns', 'Loka viðtökum fyrir serótónín', 'Hindra losun dópamíns'], x: 'Serótónínið virkar þá lengur í taugamótunum.', b: '234' },
  { q: 'Hvar er frumubolur skyntaugafrumu úr húðinni?', o: ['Í taugahnoði utan miðtaugakerfis', 'Í kjarna í heila', 'Í húðinni', 'Í hvíta efninu'], x: 'Frumubolir utan miðtaugakerfis mynda taugahnoð. Innan þess heita þyrpingarnar kjarnar.', b: '227, 241' },
  { q: 'Hvað er grátt efni?', o: ['Frumubolir, griplur og símar án mýelíns', 'Knippi síma með mýelíni', 'Heila- og mænuvökvi', 'Skemmt mýelín'], x: 'Mýelínið gerir hvíta efnið hvítt.', b: '227' },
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
    <><h2>{A.h}</h2><p className="meginmal lagmark">{A.t} <H b={A.b} /></p>
      <div className="styrkur"><label>Áreiti: {mv} mV<input type="range" min={3} max={30} value={mv} onChange={(x) => setMv(+x.target.value)} /></label></div>
      <div className="takkar"><button type="button" className="adal" onClick={() => orva(mv)}>Örva</button></div>
      <div className="valkostir i-rod">{([['heilt', 'Með mýelíni'], ['ekkert', 'Án mýelíns'], ['ms', 'MS']] as const).map(([n, t]) => <button key={n} type="button" aria-pressed={slidur === n} onClick={() => { setSlidur(n); nullTF() }}>{t}</button>)}</div>
      {slidur === 'ms' ? null : TF.ferd.heilt || TF.ferd.ekkert ? <div className="maelar">{([['heilt', 'Stökkleiðni, með mýelíni'], ['ekkert', 'Samfelld leiðni, án mýelíns']] as const).map(([n, t]) => <div key={n}><span>{t}</span><b>{TF.ferd[n] ? `${sek(TF.ferd[n])} s` : 'óreynt'}</b></div>)}</div> : null}
      {TF.ferd.heilt > 0 && TF.ferd.ekkert > 0 && slidur !== 'ms' && <p className="meginmal">Tíminn er hægður á myndinni. Með mýelíni myndast boðspennan aðeins við hnútana. <H b="231" /></p>}</>
  )
  const fasi = hiFasi(HI.t, dey), F = FASAR[fasi], V = Math.round(hiV(HI.t, dey))
  const hBlad = (
    <><p className="talning">Dragðu ritið. {V > 0 ? '+' : '−'}{Math.abs(V)} mV</p><h2 style={{ color: F.c === '#a98e8a' ? undefined : F.c }}>{F.h}</h2><p className="meginmal lagmark">{F.t} <H b={F.b} /></p>
      <div className="takkar"><button type="button" className="adal" onClick={() => setSpila(!spila)}>{spila ? 'Stöðva' : 'Spila'}</button><button type="button" aria-pressed={dey} onClick={() => { setDey(!dey); HI.t = HI_BIL[0]; setSpila(true) }}>Staðdeyfing</button></div>
      <ul className="lykill"><li><i style={{ background: LJ.na }} />Natríum, Na⁺</li><li><i style={{ background: LJ.k }} />Kalíum, K⁺</li></ul>
      </>
  )
  const E = EFNI[e], sk = tmSkref(TM.t), S = skref(E, hindrad)
  const mBlad = (
    <><div className="valkostir i-rod">{EFNI.map((x, i) => <button key={x.n} type="button" aria-pressed={i === e} onClick={() => { setE(i); setHindrad(false) }}><i className="doppa" style={{ background: x.litur }} />{x.n}</button>)}</div>
      <div className="takkar"><button type="button" className="adal" onClick={() => setK(k + 1)}>Senda boð</button>{E.lyf && <button type="button" aria-pressed={hindrad} onClick={() => { setHindrad(!hindrad); setK(k + 1) }}>{E.lyf[0]}</button>}</div>
      <p className="meginmal">{hindrad && E.lyf ? <>{E.lyf[1]} <H b={E.lyf[2]} /></> : <>{E.x} <H b={E.b} /></>}</p>
      <div className="skrefid"><p className="talning">Skref {sk + 1} af 6</p><h2>{S[sk][0]}</h2><p className="meginmal">{S[sk][1]} <H b="233" /></p></div>
      </>
  )
  const blad = ham === 'bod' ? bBlad : ham === 'himna' ? hBlad : ham === 'mot' ? mBlad : <Prof spurningar={SPURN} />
  return (
    <Leiksvid titill="Taugafruman" heim={heim} ham={ham} hamir={[['bod', 'Sendu boð'], ['himna', 'Boðspennan'], ['mot', 'Taugamótin'], ['prof', 'Prófa mig']]} onHam={setHam} lykill={ham} blad={blad}
      nidri={ham === 'bod' ? <Spennurit key="a" saga={() => TF.saga} V={() => TF.V} /> : ham === 'himna' ? <Timarit deyfing={dey} onDrag={() => { if (spila) setSpila(false) }} /> : ham === 'mot' ? <Spennurit key="b" saga={() => TM.saga} V={() => TM.V} nafn="Himnuspenna eftirmótafrumu" /> : undefined}>
      {ham === 'himna' ? <Strigi key="h" horn={HM} hlidrun={0.12} ljomi={0.35} lysing="Sneið úr himnu símans með natríum- og kalíumgöngum"><Himnubutur keyrsla={spila} deyfing={dey} /></Strigi>
        : ham === 'mot' ? <Strigi key="m" horn={MO} hlidrun={0.12} ljomi={0.35} lysing="Taugamót í nærmynd"><Taugamot litur={E.litur} ahrif={E.ahrif} brottnam={E.br} hindrad={hindrad} keyrsla={k * 100 + e} /></Strigi>
          : <Strigi key="t" horn={BO} hlidrun={0.11} ljomi={0.45} max={60} lysing="Taugafruma með griplum, síma og mýelínslíðri"><Suspense fallback={null}><Taugafruma slidur={slidur} nofn={ham === 'bod'} /></Suspense></Strigi>}
    </Leiksvid>
  )
}
