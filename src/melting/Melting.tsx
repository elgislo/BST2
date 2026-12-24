import { Suspense, useEffect, useMemo, useState } from 'react'
import { H } from '../components/Smatt'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof, type Spurn } from '../svid/Prof'
import { EFNI, FAERI, Liffaerakort, Maltid, type Matur, type Stod } from './MaltidSena'
import { Staekkun } from './Sameind'

type Ham = 'maltid' | 'kort' | 'prof'
interface Stopp { s: Stod; t: string; q: string; o: string[]; x: string; b: string; brot: number }
const velinda = (brot: number): Stopp => ({ s: 'velinda', t: 'Vélinda', q: 'Hvað flytur tugguna niður í maga?', o: ['Bylgjusamdráttur í vöðvum', 'Þyngdaraflið eitt', 'Bifhár'], x: 'Vöðvar dragast saman fyrir ofan tugguna og ýta henni niður. Það heitir peristalsis.', b: '462', brot })
const ristill: Stopp = { s: 'ristill', t: 'Ristill', q: 'Hvað gerist við leifarnar?', o: ['Vatn er tekið upp og bakteríur mynda vítamín', 'Pepsín klýfur þær', 'Gall leysir þær upp'], x: 'Um 90% frásogs er lokið áður en hingað kemur. Hér verða hægðirnar til.', b: '474, 477, 479', brot: 1 }
const MATUR: Record<Matur, { n: string; x: string; s: Stopp[] }> = {
  kolvetni: { n: 'Brauð', x: 'Sterkja er löng keðja af glúkósa.', s: [
    { s: 'munnur', t: 'Munnur', q: 'Hvað byrjar að kljúfa sterkjuna strax í munni?', o: ['Amýlasi í munnvatni', 'Pepsín', 'Gall'], x: 'Amýlasi klýfur sterkju í styttri keðjur og maltósa.', b: '461, 474', brot: 0.3 },
    velinda(0.3),
    { s: 'magi', t: 'Magi', q: 'Hvað gerist við sterkjuna í maganum?', o: ['Amýlasinn virkar þar til sýran stöðvar hann', 'Pepsín klýfur hana', 'Hún er tekin upp í blóðið'], x: 'Maginn hnoðar fæðuna í mauk. Súrt umhverfið stöðvar amýlasa munnvatnsins.', b: '461, 466', brot: 0.4 },
    { s: 'skeifa', t: 'Skeifugörn', q: 'Hvaðan kemur meiri amýlasi?', o: ['Frá brisinu', 'Frá lifrinni', 'Frá gallblöðrunni'], x: 'Brisamýlasi klárar sterkjuna sem eftir er. Bíkarbónat í brissafa dregur úr sýrunni.', b: '467, 473', brot: 0.7 },
    { s: 'tharmar', t: 'Smáþarmar', q: 'Hvaða ensím klýfur maltósa í glúkósa?', o: ['Maltasi', 'Laktasi', 'Lípasi'], x: 'Ensím á yfirborði þekjufrumnanna klára tvísykrurnar: maltasi, súkrasi og laktasi.', b: '473, 474', brot: 1 },
    { s: 'frasog', t: 'Frásog', q: 'Hvert fara einsykrurnar?', o: ['Í háræðar og með portæð til lifrar', 'Í vessaæðar og þaðan í bláæð við háls', 'Beint í ristilinn'], x: 'Glúkósi fer inn í þekjufrumurnar með natríum og þaðan í blóðið.', b: '474, 475', brot: 1 }] },
  protein: { n: 'Kjúklingur', x: 'Prótein er keðja af amínósýrum.', s: [
    { s: 'munnur', t: 'Munnur', q: 'Hvað gerist við próteinið í munninum?', o: ['Það er aðeins tuggið', 'Amýlasi klýfur það', 'Trypsín klýfur það'], x: 'Tennurnar mala og tungan hnoðar tuggu. Engin próteinmelting hefst hér.', b: '461, 474', brot: 0.1 },
    velinda(0.1),
    { s: 'magi', t: 'Magi', q: 'Hvaða ensím byrjar á próteininu?', o: ['Pepsín', 'Lípasi', 'Laktasi'], x: 'Saltsýran afmyndar próteinið og gerir pepsínógen að pepsíni. Slím ver magavegginn.', b: '466, 467', brot: 0.45 },
    { s: 'skeifa', t: 'Skeifugörn', q: 'Amínósýrur og fitusýrur í maukinu losa hormón. Hvaða?', o: ['CCK', 'Gastrín', 'Insúlín'], x: 'CCK losar ensímríkan brissafa. Trypsín og fleiri ensím halda áfram með peptíðin.', b: '473, 480', brot: 0.75 },
    { s: 'tharmar', t: 'Smáþarmar', q: 'Hvað klárar peptíðin?', o: ['Peptíðasar á þekjufrumunum', 'Gallsölt', 'Amýlasi'], x: 'Eftir verða stakar amínósýrur og mjög stutt peptíð.', b: '473, 474', brot: 1 },
    { s: 'frasog', t: 'Frásog', q: 'Hvert fara amínósýrurnar?', o: ['Í háræðar og með portæð til lifrar', 'Í vessaæðar', 'Aftur í magann'], x: 'Frumurnar taka þær svo úr blóðinu til að smíða eigin prótein.', b: '475, 476', brot: 1 }] },
  fita: { n: 'Smjör', x: 'Þríglýseríð er glýseról með þremur fitusýrum.', s: [
    { s: 'munnur', t: 'Munnur', q: 'Fitan er komin í munninn. Hvar fer mest af meltingu hennar fram?', o: ['Í smáþörmum', 'Í munni', 'Í ristli'], x: 'Lípasi úr tungu byrjar lítillega á henni í maganum. Aðalvinnan bíður smáþarmanna.', b: '461, 473', brot: 0.05 },
    velinda(0.05),
    { s: 'magi', t: 'Magi', q: 'Hvaða áhrif hefur fita á magann?', o: ['Hún hægir á tæmingu hans', 'Hún flýtir tæmingunni', 'Engin'], x: 'Feit máltíð situr lengur í maganum og þú ert lengur saddur.', b: '476', brot: 0.15 },
    { s: 'skeifa', t: 'Skeifugörn', q: 'Fitan er í stórum dropum. Hvað þarf fyrst?', o: ['Gall til að sundra dropunum', 'Pepsín', 'Bakteríur'], x: 'Gallsölt gera úr þeim marga litla dropa. Þá kemst brislípasi að. CCK lætur gallblöðruna dragast saman.', b: '473, 480', brot: 0.75 },
    { s: 'tharmar', t: 'Smáþarmar', q: 'Hvað verður til þegar lípasi klýfur þríglýseríð?', o: ['Fitusýrur og einglýseríð', 'Glúkósi og frúktósi', 'Amínósýrur'], x: 'Þau ferðast í mísellum að þekjufrumunum og flæða inn.', b: '474, 476', brot: 1 },
    { s: 'frasog', t: 'Frásog', q: 'Hvaða leið fer mest af fitunni?', o: ['Í vessaæðar og framhjá lifrinni', 'Með portæð til lifrar', 'Beint í ristilinn'], x: 'Hún er pökkuð í kýlómíkrón. Þau fara um brjóstrás í vinstri neðanviðbeinsbláæð.', b: '476', brot: 1 }] },
  samloka: { n: 'Samloka', x: 'Brauð, kjúklingur og smjör saman.', s: [
    { s: 'munnur', t: 'Munnur', q: 'Hvað af samlokunni byrjar að meltast í munni?', o: ['Sterkjan í brauðinu', 'Próteinið í kjúklingnum', 'Smjörið'], x: 'Amýlasi munnvatnsins klýfur sterkju.', b: '461', brot: 0.2 },
    velinda(0.2),
    { s: 'magi', t: 'Magi', q: 'Maginn þenst út. Hvaða hormón losnar?', o: ['Gastrín', 'Sekretín', 'CCK'], x: 'Gastrín örvar magasafa og hreyfingar magans. Pepsín byrjar á kjúklingnum.', b: '466, 479', brot: 0.45 },
    { s: 'skeifa', t: 'Skeifugörn', q: 'Súrt mauk kemur niður. Hvaða hormón kallar á bíkarbónat?', o: ['Sekretín', 'Gastrín', 'Adrenalín'], x: 'Hér mætast brissafi og gall. Brissafinn hefur ensím fyrir öll næringarefnin.', b: '467, 480', brot: 0.75 },
    { s: 'tharmar', t: 'Smáþarmar', q: 'Hvað gerir smáþarmana svona góða í frásogi?', o: ['Fellingar, totur og örtotur stækka yfirborðið', 'Þykkur vöðvaveggur', 'Mjög lágt pH'], x: 'Meltingunni lýkur hér að mestu.', b: '471, 473', brot: 1 },
    { s: 'frasog', t: 'Leiðir skilja', q: 'Hvað fer ekki beint til lifrar?', o: ['Fitan', 'Glúkósinn', 'Amínósýrurnar'], x: 'Einsykrur og amínósýrur fara með portæð. Fitan fer um vessaæðar.', b: '475, 476', brot: 1 }, ristill] },
}
const SMA = ['skeifugorn', 'asgorn', 'dausgorn'], DIGUR = ['botnristill', 'risristill', 'thverristill', 'fallristill', 'bugaristill']
const HVAR: [string, string[], string, string][] = [
  ['Hér myndast gall.', ['lifur'], 'Lifrarfrumur mynda gallið. Það fer svo í gallblöðruna til geymslu.', '469'], ['Hér er gall geymt.', ['gallbladra'], 'CCK lætur hana dragast saman eftir máltíð.', '469, 480'], ['Hér frásogast um 90% næringarinnar.', SMA, 'Smáþarmarnir eru skeifugörn, ásgörn og dausgörn. Fellingar, totur og örtotur stækka yfirborðið.', '471, 474'],
  ['Hér verður pepsínógen að pepsíni.', ['magi'], 'Saltsýran úr veggfrumum magans gerir það.', '464, 466'], ['Héðan kemur bíkarbónat sem dregur úr magasýru.', ['bris'], 'Brissafinn er með pH 7,1 til 8,2 og stöðvar pepsínið.', '467'], ['Hér byrjar amýlasi á sterkju.', ['munnvatn', 'tunga', 'tennur'], 'Amýlasinn er í munnvatninu.', '461'],
  ['Hér mynda bakteríur K-vítamín.', DIGUR, 'Bakteríur ristilsins mynda bæði B- og K-vítamín.', '477, 478'], ['Hringvöðvi hér neðst hindrar bakflæði.', ['velinda'], 'Sleppi hann sýru upp verður brjóstsviði.', '462'], ['Hér er B12-vítamín tekið upp.', ['dausgorn'], 'Það þarf að vera bundið innri þætti úr maganum.', '476'],
  ['Hér mætast gall, brissafi og súrt mauk.', ['skeifugorn'], 'Sekretín og CCK losna hér.', '467, 480'], ['Héðan koma trypsín og lípasi.', ['bris'], 'Trypsín verður fyrst virkt í þörmunum.', '467'], ['Hér losnar gastrín.', ['magi'], 'G-frumur magans losa það þegar maginn þenst út.', '465, 479'],
]
const nafn = (id: string) => FAERI.find((l) => l.id === id)!.n
const SPURN: Spurn[] = [
  { q: 'Hvað örvar losun sekretíns?', o: ['Súrt mauk í skeifugörn', 'Fitusýrur í maga', 'Lágur blóðsykur', 'Þensla ristils'], x: 'Sekretín örvar brissafa sem er ríkur af bíkarbónati.', b: '480' },
  { q: 'Hvað gerir CCK?', o: ['Losar gall og brisensím og hægir á magatæmingu', 'Örvar magasafa', 'Hækkar blóðsykur', 'Örvar peristalsis í vélinda'], x: 'Það veldur líka seddutilfinningu.', b: '480' },
  { q: 'Hvaða skeið hefst þegar þú finnur lykt af mat?', o: ['Höfuðskeið', 'Magaskeið', 'Þarmaskeið', 'Frásogsskeið'], x: 'Heilinn ræsir munnvatn og magasafa áður en fæðan kemur.', b: '479' },
  { q: 'Hvert er hlutverk gallsalta?', o: ['Að sundra fitu í smáa dropa', 'Að kljúfa peptíð', 'Að drepa bakteríur', 'Að kljúfa sterkju'], x: 'Gall er ekki ensím. Það stækkar yfirborðið sem lípasi kemst að.', b: '469, 473' },
  { q: 'Hvernig frásogast A-, D-, E- og K-vítamín?', o: ['Með fitu í mísellum', 'Með natríum', 'Í maganum með sýru', 'Um portæð með glúkósa'], x: 'Þau eru fituleysin og þurfa fitu í fæðunni.', b: '476' },
  { q: 'Hvað þarf til að taka upp B12?', o: ['Innri þátt úr maga', 'Gallsölt', 'Laktasa', 'CCK'], x: 'Innri þátturinn myndast í maganum og B12 er tekið upp í dausgörn.', b: '476' },
  { q: 'Hvað veldur mjólkursykursóþoli?', o: ['Skortur á laktasa', 'Skortur á pepsíni', 'Of mikið gall', 'Ofnæmi fyrir mjólkurpróteini'], x: 'Bakteríur í ristli gerja laktósann og mynda gas.', b: '473' },
  { q: 'Hvað er kýlómíkrón?', o: ['Fituagnir húðaðar próteini', 'Ensím í brissafa', 'Fellingar í þörmum', 'Þarmabakteríur'], x: 'Þau fara úr þekjufrumunum með útfrymun í vessaæð.', b: '476' },
  { q: 'Hvaða ensím ræsir pepsínógen?', o: ['Saltsýra breytir því í pepsín', 'Trypsín', 'Enteropeptíðasi', 'Amýlasi'], x: 'Pepsín getur líka ræst fleiri pepsínógensameindir.', b: '466' },
  { q: 'Hve mikið af frásogi fer fram í smáþörmum?', o: ['Um 90%', 'Um 50%', 'Um 10%', 'Allt'], x: 'Afgangurinn frásogast í maga og ristli.', b: '474' },
]
const BYRJUN: Horn = { fra: [2.6, 6.5, 6.4], a: [0, 6.12, 0.8] }, KORT: Horn = { fra: [0.5, 3.4, 18], a: [0, 2.75, 0] }

const STODVAR: [Stod, string][] = [['munnur', 'Munnur'], ['velinda', 'Vélinda'], ['magi', 'Magi'], ['skeifa', 'Skeifugörn'], ['tharmar', 'Smáþarmar'], ['frasog', 'Frásog'], ['ristill', 'Ristill']]

export default function Melting({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState<Ham>('maltid'), [matur, setMatur] = useState<Matur | null>(null), [i, setI] = useState(0), [ferd, setFerd] = useState(false), [komid, setKomid] = useState(false), [rangt, setRangt] = useState<number[]>([]), [villur, setVillur] = useState(0)
  const [spyrja, setSpyrja] = useState(false), [bid, setBid] = useState(false), [gert, setGert] = useState(false)
  const [valid, setValid] = useState('magi'), [leit, setLeit] = useState<{ n: number; rett: number; svar: string } | null>(null)
  const M = matur ? MATUR[matur] : null, s = M?.s[i], lok = !!M && !s
  const kostir = useMemo(() => (s ? s.o.map((x, k) => [Math.random(), x, k] as const).sort((a, b) => a[0] - b[0]) : []), [s])
  const fara = (n: number) => { setI(n); setFerd(!spyrja); setKomid(false); setGert(false); setRangt([]) }
  const byrja = (m: Matur, sp = spyrja) => { setMatur(m); setSpyrja(sp); setBid(false); setI(0); setFerd(!sp); setKomid(false); setGert(false); setRangt([]); setVillur(0) }
  // Sameindin klofnar þegar maturinn er kominn vel á veg, og í sjálfspilun heldur ferðin áfram eftir lestur.
  useEffect(() => { if (!ferd || gert) return; const id = setTimeout(() => setGert(true), 2100); return () => clearTimeout(id) }, [ferd, gert, i, matur])
  useEffect(() => { if (spyrja || !komid || bid || !s) return; const id = setTimeout(() => fara(i + 1), 5200); return () => clearTimeout(id) }, [komid, bid, spyrja, i, s])
  const val = <div className="matarval">{(Object.keys(MATUR) as Matur[]).map((m) => <button key={m} type="button" onClick={() => byrja(m)}><span aria-hidden="true">{(m === 'samloka' ? ['kolvetni', 'protein', 'fita'] as const : [m]).map((e) => <i key={e} style={{ background: EFNI[e] }} />)}</span><b>{MATUR[m].n}</b>{MATUR[m].x}</button>)}</div>
  const hamur = <div className="takkar" role="group" aria-label="Aðferð"><button type="button" aria-pressed={!spyrja} onClick={() => setSpyrja(false)}>Horfa</button><button type="button" aria-pressed={spyrja} onClick={() => setSpyrja(true)}>Svara á leiðinni</button></div>
  const maltid = !M ? <><h2>Hvað viltu senda í gegn?</h2>{hamur}{val}</>
    : lok ? <><h2>{matur === 'samloka' ? 'Öll leiðin búin' : 'Komið í blóðið'}</h2>{spyrja && <p className="meginmal">{villur ? `Röng svör á leiðinni: ${villur}.` : 'Allt rétt í fyrstu tilraun.'}</p>}<p className="meginmal">{matur === 'fita' ? 'Fitan fór um vessaæðar og framhjá lifrinni. Berðu það saman við brauðið.' : matur === 'samloka' ? 'Brauðið og kjúklingurinn fóru með portæð til lifrar en smjörið um vessaæðar.' : 'Þetta fór með portæð til lifrar. Fitan fer aðra leið.'} <H b="475, 476" /></p>{hamur}{val}</>
      : (
        <><p className="talning">{M.n}, {i + 1} / {M.s.length}</p>
          {ferd ? <><h2>{s!.t}</h2><p className="meginmal">{s!.x} <H b={s!.b} /></p><div className="takkar">{spyrja ? <button type="button" className="adal" disabled={!komid} onClick={() => fara(i + 1)}>{komid ? 'Áfram' : 'Á leiðinni'}</button> : <><button type="button" className="adal" onClick={() => setBid(!bid)}>{bid ? 'Halda áfram' : 'Staldra við'}</button><button type="button" onClick={() => fara(i + 1)}>Næsta stöð</button></>}</div></>
            : <><h2>{s!.q}</h2>{i === 0 && <p className="meginmal">{M.x}</p>}<div className="valkostir">{kostir.map(([, x, k]) => <button key={x} type="button" disabled={rangt.includes(k)} className={rangt.includes(k) ? 'svar-rangt' : ''} onClick={() => { if (k === 0) { setKomid(false); setFerd(true) } else { setRangt([...rangt, k]); setVillur(villur + 1) } }}>{x}</button>)}</div>{rangt.length > 0 && <p className="domur rangt">Ekki þetta. Reyndu aftur.</p>}</>}
          <div className="takkar"><button type="button" onClick={() => setMatur(null)}>Velja annan mat</button></div></>
      )
  const h = leit ? HVAR[leit.n] : null, l = FAERI.find((x) => x.id === valid)!
  const kort = leit ? (!h ? <><h2>{leit.rett} af {HVAR.length} rétt</h2><div className="takkar"><button type="button" className="adal" onClick={() => setLeit({ n: 0, rett: 0, svar: '' })}>Aftur</button><button type="button" onClick={() => setLeit(null)}>Skoða líffærin</button></div></> : (
    <><p className="talning">{leit.n + 1} / {HVAR.length}, smelltu á líffærið</p><h2>{h[0]}</h2>
      {leit.svar && <><p className={`domur ${h[1].includes(leit.svar) ? 'rett' : 'rangt'}`}>{h[1].includes(leit.svar) ? `Rétt, ${nafn(leit.svar).toLowerCase()}` : `${nafn(leit.svar)} er ekki rétt. Rétt svar er ${nafn(h[1][0]).toLowerCase()}.`}</p><p className="meginmal">{h[2]} <H b={h[3]} /></p><div className="takkar"><button type="button" className="adal" onClick={() => setLeit({ ...leit, n: leit.n + 1, svar: '' })}>Næsta</button></div></>}</>
  )) : <><h2>{l.n}</h2><p className="meginmal">{l.x} <H b={l.b} /></p><div className="takkar"><button type="button" className="adal" onClick={() => setLeit({ n: 0, rett: 0, svar: '' })}>Hvar gerist það?</button></div></>
  const smella = (n: string) => { if (!leit) setValid(n); else if (h && !leit.svar) setLeit({ ...leit, svar: n, rett: leit.rett + (h[1].includes(n) ? 1 : 0) }) }
  const st = (s ?? M?.s.at(-1))?.s
  return (
    <Leiksvid titill="Meltingin" heim={heim} ham={ham} hamir={[['maltid', 'Máltíðin'], ['kort', 'Líffærin'], ['prof', 'Prófa mig']]} onHam={(x) => { setHam(x); setMatur(null); setLeit(null) }} lykill={ham === 'maltid' ? `${matur}${i}${ferd}` : ham === 'kort' ? `k${valid}${leit?.n}` : 'p'} blad={ham === 'maltid' ? maltid : ham === 'kort' ? kort : <Prof spurningar={SPURN} />}
      stillingar={ham === 'maltid' && M && !lok ? <Staekkun matur={matur!} stod={st!} gert={gert} /> : undefined}
      nidri={ham === 'maltid' && M && <ol className="leidarkort">{STODVAR.filter(([k]) => M.s.some((x) => x.s === k)).map(([k, t], n) => <li key={k} className={n < i ? 'rautt' : 'skipti'}><button type="button" aria-pressed={st === k && !lok} disabled={spyrja && n > i} onClick={() => fara(n)}>{t}</button></li>)}</ol>}>
      {ham === 'maltid' && M ? <Strigi key={matur} horn={BYRJUN} hlidrun={0.06} ljomi={0.35} lysing="Fæða ferðast um meltingarveginn"><Suspense fallback={null}><Maltid matur={matur!} stod={st!} ferd={ferd || lok} brot={(s ?? M.s.at(-1)!).brot} onKomid={() => setKomid(true)} /></Suspense></Strigi>
        : <Strigi key="k" horn={KORT} hlidrun={0.1} ljomi={0.35} lysing="Meltingarfærin í líkamanum"><Suspense fallback={null}><Liffaerakort valid={leit ? (leit.svar ? h?.[1][0] ?? '' : '') : ham === 'kort' ? valid : ''} onVelja={smella} nofn={ham === 'kort' && !leit} /></Suspense></Strigi>}
    </Leiksvid>
  )
}
