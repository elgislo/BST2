import { Suspense, useEffect, useState } from 'react'
import { H } from '../../components/Smatt'
import { Mal } from '../../components/Mal'
import { Leiksvid, Strigi, type Horn } from '../../svid/Leiksvid'
import { MJO, useKynning, type Hluti } from '../../liffaerin/Kynning'
import { Merki } from '../../svid/Merki'
import { LO, Logun, type Bein } from './Logun'
import { BP, nyttBein, Prof, stifni, togthol } from './Prof'
import { Hals, nullRO, RO, Rorid, stifn, thol, WO } from './Rorid'
import { TH, Thattur } from './Thattur'
import { useProfa, useSvarsena } from '../sameiginlegt/profa'
import { SPURN } from '../spurn/beinvefur'
import '../stod.css'

type Ham = 'heild' | 'prof' | 'ror' | 'alag' | 'thattur' | 'logun'
const simi = matchMedia('(max-width: 760px)').matches
const PROF: Horn = simi ? { fra: [0.4, 1.6, 23.5], a: [0.3, -1.3, 0] } : { fra: [0.6, 1.9, 13.4], a: [-0.15, 0.35, 0] }
const ROR: Horn = simi ? { fra: [0.4, 3.4, 22], a: [0.3, -2.2, 0] } : { fra: [0.6, 2.8, 13], a: [-0.25, -0.55, 0] }
const HALS: Horn = simi ? { fra: [0.3, 0.8, 20], a: [0.2, -1.35, 0] } : { fra: [0.4, 0.5, 11.5], a: [-0.35, 0, 0] }
const THA: Horn = simi ? { fra: [0.5, 9.5, 23], a: [0.2, -2.2, 0] } : { fra: [0.8, 7.2, 13.6], a: [-0.35, 0.15, 0] }
const LOG: Horn = simi ? { fra: [0.9, 1.2, 25], a: [0.85, -1.75, 0] } : { fra: [0.5, 0.8, 12.8], a: [0, 0, 0] }
const KYN: Hluti[] = [
  { id: 'fraud', n: 'Frauðbein', x: 'Net af beinbjálkum með merg á milli. Það léttir beinið en heldur styrknum, því bjálkarnir liggja þar sem mest reynir á.', b: '114, 115; Gu 960; Gr 13', p: [0.5, 2.72, 0.2], hl: -70 },
  { id: 'brjosk', n: 'Liðbrjósk', x: 'Slétt lag á endunum þar sem beinið mætir öðru beini. Það dregur úr núningi og höggum. Þynnist það verður liðurinn sár og stirður.', b: '112; Gr 12, 22', p: [0.95, -2.52, 0.3], hl: 70 },
  { id: 'thett', n: 'Þétt bein', x: 'Hörð skel utan um öll bein. Hún stenst þunga og beygju og er þykkust í skaftinu, þar sem mest reynir á. Um 80% af beinagrindinni eru þétt bein.', b: '114; Gr 13', p: [0.76, 1.1, 0.2], hl: -80 },
  { id: 'mergur', n: 'Mergur', x: 'Fyllir holið í skaftinu og bilin í frauðbeininu. Rauður mergur býr til blóðfrumur. Hjá fullorðnum er mergurinn í skaftinu að mestu gul fita sem líkaminn getur gripið til.', b: '112; Gr 13', p: [0.95, -0.4, 0.2], hl: 80 },
]
const tala = (x: number, n = 1) => x.toFixed(n).replace('.', ',')
const BLONDUR: [string, number, number][] = [['Heilbrigt bein', 100, 100], ['Hvað ef kalk vantar?', 20, 100], ['Hvað ef kollagen vantar?', 100, 15]]
const BEIN: { k: Bein; n: string; h: string; t: string; b: string }[] = [
  { k: 'laerleggur', n: 'Langt', h: 'Lærleggur: vogarstöng', t: 'Löng bein eru hólkar sem vöðvar toga í. Frauðbein er í endunum en mergholið tekur við í miðjunni.', b: '112, 114; Gr 13' },
  { k: 'kollbein', n: 'Stutt', h: 'Úlnliðsbein: lítill kubbur', t: 'Stutt bein eru álíka löng og breið og eru í úlnlið og ökkla. Þau eru að mestu frauðbein með þunnri skel.', b: '112, 114; Gr 13' },
  { k: 'hvirfilbein', n: 'Flatt', h: 'Hvirfilbein: samloka', t: 'Tvær plötur úr þéttu beini með frauðbein á milli. Flöt bein vernda líffæri og gefa vöðvum stóra festu.', b: '112; Gr 13' },
  { k: 'hvirfill', n: 'Óreglulegt', h: 'Hryggjarliður: margt í einu', t: 'Bolurinn ber þunga, boginn ver mænuna og tindarnir eru handföng fyrir vöðva. Þess vegna passar hann í engan flokk.', b: '112, 132' },
  { k: 'hneskel', n: 'Sesambein', h: 'Hnéskel: bein inni í sin', t: 'Sesambein verða til inni í sinum. Hnéskelin er stærst þeirra og situr í sin fjórhöfðans.', b: 'Gr 13, 586' },
]

export default function Beinvefur({ heim }: { heim: () => void }) {
  const PS = useProfa<Ham>('heild', SPURN), { ham, setHam } = PS, [k, setK] = useState(100), [c, setC] = useState(100), [P, setP] = useState(0), [brot, setBrot] = useState(false)
  const [hol, setHol] = useState(55), [Q, setQ] = useState(40), [af, setAf] = useState<[boolean, boolean]>([false, false])
  const [alag, setAlag] = useState(50), [litir, setLitir] = useState(false), [ut, setUt] = useState(0), [bein, setBein] = useState<Bein>('laerleggur'), [sk, setSk] = useState(0)
  const kyn = useKynning(KYN, { n: 'Bein er lifandi vefur', allt: 'Allt beinið', texti: <><Mal>Beinin halda þér uppi, verja líffærin og eru stangirnar sem vöðvarnir toga í. Í þeim verða blóðfrumur til og þar geymir líkaminn kalk. <H b="111; Gr 13" /></Mal>
    <Mal>Bein er úr seigum kollagenþráðum sem kalksölt setjast á. Vanti kalkið bognar beinið, vanti kollagenið brestur það. Frumur í beininu brjóta það niður og byggja það upp alla ævi. <H b="Gu 957–959; Ro 299, 767" /></Mal></> })
  const nytt = () => { nyttBein(); setBrot(false); setP(0) }, nyttR = () => { nullRO(); setAf([false, false]); setQ(0) }
  useEffect(() => { nytt(); nullRO(); setAf([false, false]); setQ(40); setUt(ham === 'thattur' ? 45 : 0); setSk(ham === 'logun' ? 70 : ham === 'heild' ? 70 : 0) }, [ham, PS.T]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { BP.k = k / 100; BP.c = c / 100; if (!brot) BP.P = P / 100 }, [k, c, P, brot])
  useEffect(() => { RO.h = hol / 100; RO.P = Q / 100 }, [hol, Q])
  useEffect(() => { WO.alag = alag / 100; WO.litir = litir ? 1 : 0 }, [alag, litir])
  useEffect(() => { TH.ut = ut / 100 }, [ut]); useEffect(() => { LO.skurd = sk / 100 }, [sk])
  // Atriðin sem birtast þegar spurningu er svarað í „Prófa mig“.
  useSvarsena(PS, (h, x) => {
    if (h === 'prof') { setK(x === 'kalk' ? 20 : 100); setC(x === 'koll' ? 15 : x === 'heilt' ? 90 : 100); setP(x === 'kalk' ? 60 : 100) }
    if (h === 'ror') { setHol(55); setQ(90) }
    if (h === 'alag') setAlag(+x)
    if (h === 'thattur') setUt(+x)
    if (h === 'logun') setBein(x as Bein)
  })
  const beygja = Math.min(1.5, (0.13 * P) / 100 / stifni(k / 100)) / 0.13

  const prof = <>
    <Mal className="smatt">Bein er bæði hart og seigt af því að í því eru tvö efni. Taktu annað þeirra burt, auktu þungann og sjáðu hvað það gerði. <H b="Gu 957–958" /></Mal>
    <h2>{brot ? (c < 50 ? 'Brast eins og krít' : 'Beinið brotnaði') : k <= 30 && P > 20 ? 'Bognar eins og gúmmí' : 'Tvö efni í einu beini'}</h2>
    <Mal className="meginmal lagmark">{brot ? (c < 50 ? <>Án kollagens er ekkert sem heldur á móti togi. Beinið gefur sig fyrirvaralaust. Í beinstökkva (osteogenesis imperfecta) er kollagenið gallað. <H b="Gu 958; Ro 767" /></> : <>Brotið byrjar að neðan, þar sem beinið togast í sundur. <H b="Gu 958" /></>)
      : k <= 30 && P > 20 ? <>Án kalksalta heldur beinið ekki lögun. Það gerist í beinkröm hjá börnum, þegar D-vítamín vantar og fæturnir bogna. <H b="Ro 299, 301" /></>
        : <>Kollagen þolir tog og kalksölt þola þrýsting. Þau vinna saman eins og járn og steypa. Um 70% af þyngd þétts beins eru kalksölt. <H b="Gu 957, 958; Al 688" /></>}</Mal>
    <div className="valkostir i-rod">{BLONDUR.map(([t, x, y]) => <button key={t} type="button" aria-pressed={k === x && c === y} onClick={() => { setK(x); setC(y); nytt(); setP(x < 100 ? 60 : y < 100 ? 100 : 0) }}>{t}</button>)}</div>
    <div className="styrkur"><label>Þungi: {P}%<input type="range" min={0} max={100} value={P} disabled={brot} onChange={(x) => setP(+x.target.value)} /></label></div>
    {brot ? <div className="takkar"><button type="button" className="adal" onClick={nytt}>Nýtt bein</button></div>
      : <div className="maelar thett"><div><span>Sveigja</span><b>{tala(beygja)}-föld</b></div><div><span>Þolir</span><b>{k <= 30 ? 'brotnar ekki' : `${Math.round(togthol(c / 100) * 100)}%`}</b></div></div>}
    <Mal className="smatt">Einfalt líkan. Hundrað prósent er það sem heilbrigða beinið þolir og sveigjan er ýkt svo hún sjáist.</Mal>
  </>
  const t1 = thol(hol / 100), s1 = stifn(hol / 100)
  const ror = <>
    <Mal className="smatt">Lærleggurinn er holur í miðjunni. Hér beygir þú gegnheila stöng og rör úr jafn miklu efni og sérð af hverju það borgar sig. <H b="Gr 13" /></Mal>
    <h2>{af[0] && !af[1] ? 'Rörið heldur enn' : af[0] && af[1] ? 'Bæði gáfu sig' : 'Sama efni, betri nýting'}</h2>
    <Mal className="meginmal lagmark">{af[0] && !af[1] ? <>Jafn mikið bein, en rörið ber meira. Efnið er allt komið út á brún þar sem beygjan reynir mest á.</> : <>Þegar stöng bognar teygist hún öðrum megin og þjappast hinum megin. Í miðjunni gerist nær ekkert, svo beinið má vera holt. <H b="Gr 13" /></>}</Mal>
    <div className="styrkur"><label>Hol: {hol}% af þvermáli<input type="range" min={0} max={80} value={hol} onChange={(x) => { setHol(+x.target.value) }} /></label></div>
    <div className="styrkur"><label>Þungi á báðar<input type="range" min={0} max={240} value={Q} onChange={(x) => setQ(+x.target.value)} /></label></div>
    <div className="takkar"><button type="button" onClick={nyttR}>Nýjar stangir</button></div>
    <div className="maelar thett"><div><span>Rörið er stífara</span><b>{tala(s1)}-falt</b></div><div><span>Rörið ber</span><b>{tala(t1)}-falt</b></div></div>
    <ul className="lykill i-rod"><li><i style={{ background: '#ff6b1f' }} />Tog</li><li><i style={{ background: '#3380ff' }} />Þrýstingur</li></ul>
    <Mal className="smatt">Reiknað með venjulegri burðarþolsfræði fyrir stangir með sömu þyngd. Mjög þunnt rör getur þó lagst saman, og það er ekki með í reikningnum.</Mal>
  </>
  const alagBlad = <>
    <Mal className="smatt">Bein er ekki eins alla ævi. Það styrkist þar sem reynir á það og eyðist þar sem ekkert reynir á. Breyttu álaginu og sjáðu muninn. <H b="Gu 960" /></Mal>
    <h2>{alag < 30 ? 'Bein sem fær ekkert að gera' : alag > 70 ? 'Bein sem er látið vinna' : 'Bjálkar eftir kraftlínum'}</h2>
    <Mal className="meginmal lagmark">{alag < 30 ? <>Án álags er beini eytt hraðar en það er byggt. Fótur í gifsi getur tapað allt að 30% af kalkinu á nokkrum vikum. <H b="Gu 960" /></>
      : alag > 70 ? <>Bein þykknar þar sem mest reynir á. Bein íþróttafólks verða því talsvert þyngri en annarra. <H b="Gu 960" /></>
        : <>Mjaðmarliðurinn situr til hliðar við skaftið og reynir að beygja hálsinn. Bjálkarnir raða sér þannig að þeir taki við kraftinum. <H b="Gu 960" /></>}</Mal>
    <div className="styrkur"><label>Álag síðustu mánuði<input type="range" min={0} max={100} value={alag} onChange={(x) => setAlag(+x.target.value)} /></label></div>
    <div className="valkostir i-rod">{([[8, 'Í gifsi'], [50, 'Venjulegt líf'], [95, 'Hlaup og lyftingar']] as [number, string][]).map(([x, t]) => <button key={t} type="button" aria-pressed={alag === x} onClick={() => setAlag(x)}>{t}</button>)}</div>
    <div className="takkar"><button type="button" aria-pressed={litir} onClick={() => setLitir(!litir)}>{litir ? 'Fela kraftana' : 'Sýna kraftana'}</button></div>
    {litir && <ul className="lykill i-rod"><li><i style={{ background: '#3380ff' }} />Þrýstingur</li><li><i style={{ background: '#ff8019' }} />Tog</li></ul>}
    <Mal className="smatt">Efri endi lærleggs, skorinn í miðju. Bjálkarnir eru stækkaðir og stefna þeirra einfölduð.</Mal>
  </>
  const thattur = <>
    <Mal className="smatt">Þétt bein lítur út eins og steinn en er lifandi. Dragðu það í sundur og sjáðu hvernig frumurnar inni í því fá næringu. <H b="Gu 958, 960" /></Mal>
    <h2>{ut < 15 ? 'Þétt bein er ekki þétt' : ut < 70 ? 'Hringir utan um æð' : 'Lifandi frumur í steini'}</h2>
    <Mal className="meginmal lagmark">{ut < 15 ? <>Þétt bein er knippi af súlum sem heita beinþættir (osteon). Í miðju hverrar súlu er gangur með æðum og taug. <H b="114; Gu 960" /></>
      : ut < 70 ? <>Beinbrjótar grafa göng í gamalt bein. Beinmyndunarfrumur fylla þau svo lag fyrir lag, utan frá og inn, þar til æðin ein er eftir. Innsti hringurinn er yngstur. <H b="Gu 959, 960" /></>
        : <>Beinfrumur eru beinmyndunarfrumur sem lokuðust inni. Þær teygja anga eftir örmjóum göngum og senda næringu frá æðinni á milli sín. <H b="114; Gu 958, 959" /></>}</Mal>
    <div className="styrkur"><label>Draga sundur<input type="range" min={0} max={100} value={ut} onChange={(x) => setUt(+x.target.value)} /></label></div>
    <ul className="lykill i-rod"><li><i style={{ background: '#5b2a63' }} />Beinfruma</li><li><i style={{ background: '#ff9a5a' }} />Næring berst</li><li><i style={{ background: '#c98b7e' }} />Beinhimna</li></ul>
    <Mal className="smatt">Rákirnar sýna að kollagenið skiptir um stefnu á milli hringja, svipað og í krossviði. Beinhimnan er full af taugum en beinið sjálft hefur fáar. Bein án beinhimnu deyr. <H b="Gr 13" /></Mal>
  </>
  const V = BEIN.find((x) => x.k === bein)!
  const logun = <>
    <Mal className="smatt">Lögun beins segir hvað það gerir. Berðu saman fimm bein og skerðu í þau til að sjá hvar þau eru þétt og hvar frauð. <H b="112" /></Mal>
    <div className="valkostir i-rod">{BEIN.map((x) => <button key={x.k} type="button" aria-pressed={bein === x.k} onClick={() => setBein(x.k)}>{x.n}</button>)}</div>
    <h2>{V.h}</h2>
    <Mal className="meginmal lagmark">{V.t} <H b={V.b} /></Mal>
    <div className="styrkur"><label>Skera í beinið<input type="range" min={0} max={100} value={sk} onChange={(x) => setSk(+x.target.value)} /></label></div>
    <Mal className="smatt">Beinin eru ekki í sömu stærð innbyrðis. Um 80% af beinagrindinni er þétt bein og 20% frauðbein. <H b="114" /></Mal>
  </>
  return (
    <Leiksvid titill="Beinvefur" heim={heim} ham={PS.flipi} hamir={[['heild', 'Beinið'], ['prof', 'Kalk og kollagen'], ['ror', 'Af hverju holt?'], ['alag', 'Sniðið að álagi'], ['thattur', 'Inn í beinið'], ['logun', 'Lögun beina'], ['profa', 'Prófa mig']]} onHam={(x) => { setHam(x); kyn.nulla() }} lykill={PS.profa ? 'profa' : ham === 'heild' ? kyn.lykill : ham} blad={PS.blad ?? { heild: kyn.blad, prof, ror, alag: alagBlad, thattur, logun }[ham]}>
      {ham === 'prof' ? <Strigi key="p" horn={PROF} hlidrun={0.12} ljomi={0.3} lysing="Lærleggur í beygjuprófi með lóðum"><Suspense fallback={null}><Prof rofna={() => setBrot(true)} /></Suspense></Strigi>
        : ham === 'ror' ? <Strigi key="r" horn={ROR} hlidrun={0.12} ljomi={0.3} lysing="Gegnheil stöng og holt rör undir sama þunga"><Rorid h={hol / 100} rofna={(i) => setAf((a) => (i ? [a[0], true] : [true, a[1]]))} /></Strigi>
          : ham === 'alag' ? <Strigi key="a" horn={HALS} hlidrun={0.12} ljomi={0.3} lysing="Skorinn lærleggsháls með beinbjálkum"><Suspense fallback={null}><Hals /></Suspense></Strigi>
            : ham === 'thattur' ? <Strigi key="t" horn={THA} hlidrun={0.12} ljomi={0.3} lysing="Beinþáttur dreginn sundur í hringlög"><Thattur /></Strigi>
              : ham === 'heild' ? <Strigi key="h" horn={LOG} hlidrun={0.12} ljomi={0.3} lysing="Lærleggur skorinn í miðju"><Suspense fallback={null}><Logun bein="laerleggur" />{KYN.filter((x) => kyn.sest(x.id)).map((x) => <Merki key={x.id} position={x.p!} hlid={x.hl! * (MJO ? 0.5 : 1)} texti={x.n} flokkur={kyn.valid === x.id ? 'lina fremst' : 'lina'} onSmell={() => kyn.smella(x.id)} />)}</Suspense></Strigi>
              : <Strigi key="l" horn={LOG} hlidrun={0.12} ljomi={0.3} lysing="Bein sem hægt er að skera í"><Suspense fallback={null}><Logun bein={bein} /></Suspense></Strigi>}
    </Leiksvid>
  )
}
