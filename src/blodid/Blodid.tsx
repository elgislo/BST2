import { Suspense, useEffect, useMemo, useState } from 'react'
import { H } from '../components/Smatt'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof, type Spurn } from '../svid/Prof'
import { Aettartre, Blodgjof, FR, Skilvinda, ST, Storknun, stSkref, type Flokkur, type FrumuId, type Lag, type Truflun } from './Senur'

type Ham = 'skil' | 'frumur' | 'storkna' | 'flokkar' | 'prof'
const SYNI: Record<string, { n: string; h: number; t: string; b: string }> = {
  heil: { n: 'Heilbrigð', h: 0.45, t: 'Rauð blóðkorn eru um 45% blóðsins. Hlutfallið heitir blóðkornaskil og er 38 til 46% hjá konum en 40 til 54% hjá körlum.', b: '334, 337' },
  leysi: { n: 'Blóðleysi', h: 0.27, t: 'Of fá rauð blóðkorn eða of lítill blóðrauði. Blóðið flytur minna súrefni og fólk verður þreytt, kulsækið og fölt.', b: '337, 346' },
  epo: { n: 'EPO-svindl', h: 0.63, t: 'Of mörg rauð blóðkorn. Blóðið þykknar og hjartað á erfiðara með að dæla því. Hættan á heilablóðfalli eykst.', b: '337, 338' },
  thurr: { n: 'Vökvatap', h: 0.56, t: 'Blóðvökvinn minnkar en kornin eru jafn mörg. Þess vegna hækkar hlutfall þeirra.', b: '337' },
}
const LOG: Record<Lag, { h: string; t: string; b: string; m?: [string, number, string][] }> = {
  vokvi: { h: 'Blóðvökvi, um 55%', t: 'Lifrin myndar flest próteinin. Albúmín heldur uppi osmótískum þrýstingi, glóbúlín geta verið mótefni og fíbrínógen þarf til storknunar.', b: '334', m: [['Vatn', 91.5, '#7fc4ff'], ['Prótein', 7, '#ffd27a'], ['Önnur uppleyst efni', 1.5, '#e8a0c8']] },
  hvit: { h: 'Hvít blóðkorn og flögur, innan við 1%', t: 'Þunnt ljóst lag. Rauðu kornin eru um 700 sinnum fleiri en þau hvítu.', b: '334, 340' },
  raud: { h: 'Rauð blóðkorn', t: 'Þau eru þyngst og sökkva til botns. Yfir 99% allra blóðfrumna eru rauð blóðkorn.', b: '334' },
}
const FT: Record<FrumuId, { t: string; f?: string; b: string }> = {
  stofn: { t: 'Í rauðum beinmerg. Allar blóðfrumur eru komnar af henni.', b: '335' }, myeloid: { t: 'Af henni koma rauð blóðkorn, flögur, kornfrumur og einkirningar.', b: '336' }, lymphoid: { t: 'Af henni koma eitilfrumurnar. Þær byrja í beinmerg og ljúka þroska í eitilvef.', b: '336' },
  raud: { t: 'Tvíhvolf skífa án kjarna og frumulíffæra. Full af blóðrauða sem flytur súrefni og hluta koltvísýrings.', f: '4,8 til 5,4 milljónir í µl. Lifir um 120 daga', b: '336, 340' },
  flogur: { t: 'Frumubrot úr risakjarnafrumum, án kjarna. Mynda tappa og losa efni sem hjálpa blóðinu að storkna.', f: '150.000 til 400.000 í µl. Lifa 5 til 9 daga', b: '340, 341' },
  neutro: { t: 'Fyrst á staðinn þegar bakteríur ráðast inn. Étur þær og drepur með ensímum.', f: '60 til 70% hvítra blóðkorna. Kjarni með 2 til 5 blöðum', b: '339, 340' },
  eosino: { t: 'Dregur úr áhrifum histamíns í ofnæmi, étur mótefnabundna vaka og vinnur á sníkjuormum.', f: '2 til 4%. Rauðgul korn og tvíblaða kjarni', b: '339, 340' },
  baso: { t: 'Losar histamín, heparín og serótónín. Það magnar bólgusvar í ofnæmi.', f: '0,5 til 1%. Stór dökkblá korn', b: '339, 340' },
  mono: { t: 'Kemur seinna en neutrófílar en í meira magni. Verður að stórætu í vefjum.', f: '3 til 8%. Skeifulaga kjarni', b: '339, 340' },
  b: { t: 'Verður að plasmafrumu sem myndar mótefni.', f: 'Eitilfrumur eru 20 til 25% hvítra blóðkorna', b: '339, 340' }, t: { t: 'Ræðst á veirur, sveppi, krabbameinsfrumur og ígræddan vef.', f: 'Eitilfrumur eru 20 til 25% hvítra blóðkorna', b: '339, 340' }, nk: { t: 'Ræðst á margs konar sýkla og sumar æxlisfrumur.', f: 'Eitilfrumur eru 20 til 25% hvítra blóðkorna', b: '339, 340' },
}
const LEIT: { q: string; s: FrumuId[] }[] = [
  { q: 'Bakteríur komast í sár. Hver mætir fyrst?', s: ['neutro'] }, { q: 'Hver berst við sníkjuorma?', s: ['eosino'] }, { q: 'Hver losar histamín og heparín?', s: ['baso'] }, { q: 'Hver verður að stórætu?', s: ['mono'] }, { q: 'Hver verður að plasmafrumu?', s: ['b'] },
  { q: 'Hver flytur súrefni en á engan kjarna?', s: ['raud'] }, { q: 'Hver er brot úr risakjarnafrumu?', s: ['flogur'] }, { q: 'Hver er forfaðir allra hinna?', s: ['stofn'] }, { q: 'Hver er sameiginleg móðir B-, T- og NK-frumna?', s: ['lymphoid'] },
]
const STX: [string, string, string][] = [
  ['Heil æð', 'Blóðið er fljótandi á meðan æðaþelið er heilt. Skerðu í æðina og fylgstu með.', '342'], ['Æðin rofnar', 'Blóð streymir út um gatið.', '342'], ['1. Æðasamdráttur', 'Slétti vöðvinn dregst strax saman. Það dregur úr blóðtapi í mínútur eða klukkustundir.', '342'], ['2. Blóðflögutappi', 'Flögurnar límast við kollagen í sárinu og losa efni sem laða fleiri að.', '342'],
  ['3. Storknun', 'Próþrombínasi breytir próþrombíni í þrombín. Þrombín breytir fíbrínógeni í fíbrín sem myndar net.', '342, 343'], ['Tappinn leysist upp', 'Plasmín klýfur fíbrínið þegar æðin hefur gróið.', '343'],
]
const TRF: Record<Truflun, { n: string; s: number; x: string; b: string }> = {
  engin: { n: 'Eðlilegt', s: 0, x: 'Blæðingin stöðvaðist. Tappinn dregst saman og togar sárbarmana hvorn að öðrum.', b: '343' },
  aspirin: { n: 'Aspirín', s: 2, x: 'Lágir skammtar hindra að flögur kekkist. Tappinn verður veikari og blæðingin lengri.', b: '344' },
  warfarin: { n: 'Warfarín', s: 3, x: 'Lyfið vinnur gegn K-vítamíni og lifrin myndar færri storkuþætti. Fíbrínnetið vantar.', b: '344' },
  dreyrasyki: { n: 'Dreyrasýki', s: 3, x: 'Arfgengur skortur í storknun. Það getur blætt eftir smávægilegt högg.', b: '347' },
}
const LETUR = (f: Flokkur) => `${f.a && f.b ? 'AB' : f.a ? 'A' : f.b ? 'B' : 'O'}${f.d ? '+' : '−'}`
const ALLIR: Flokkur[] = [[0, 0], [1, 0], [0, 1], [1, 1]].flatMap(([a, b]) => [false, true].map((d) => ({ a: !!a, b: !!b, d })))
const domur = (g: Flokkur, t: Flokkur): { ok: boolean; x: string; b: string } => {
  const m = [g.a && !t.a ? 'A' : '', g.b && !t.b ? 'B' : ''].filter(Boolean)
  if (m.length) return { ok: false, x: `Í blóðvökva þegans eru mótefni gegn ${m.join(' og ')}. Þau bindast gjafakornunum sem kekkjast og rofna.`, b: '345, 346' }
  if (g.d && !t.d) return { ok: false, x: 'ABO passar en þeginn er Rh-neikvæður. Hann færi að mynda mótefni gegn Rh og næsta gjöf yrði hættuleg.', b: '345' }
  return { ok: true, x: `Þeginn hefur engin mótefni gegn þessu blóði.${LETUR(g) === 'O−' ? ' O-kornin hafa hvorki A né B.' : ''}`, b: '345, 346' }
}
const SPURN: Spurn[] = [
  { q: 'Hvað er blóðkornaskil (hematocrit)?', o: ['Hlutfall rauðra blóðkorna af rúmmáli blóðsins', 'Fjöldi hvítra blóðkorna í µl', 'Hlutfall blóðvökva af blóði', 'Magn blóðrauða í hverju korni'], x: 'Meðaltalið er 42% hjá konum og 47% hjá körlum.', b: '337' },
  { q: 'Hvert er eðlilegt pH blóðs?', o: ['7,35 til 7,45', '6,8 til 7,0', '7,0 til 7,2', '7,6 til 7,8'], x: 'Blóð er örlítið basískt.', b: '334' },
  { q: 'Hvaða prótein er mest af í blóðvökva?', o: ['Albúmín', 'Fíbrínógen', 'Glóbúlín', 'Transferrín'], x: 'Það er um 54% próteinanna.', b: '334' },
  { q: 'Hvar myndast blóðfrumur eftir fæðingu?', o: ['Í rauðum beinmerg', 'Í milta', 'Í lifur', 'Í gulum beinmerg'], x: 'Á fósturskeiði myndast þær líka í lifur, milta, hóstarkirtli og eitlum.', b: '335' },
  { q: 'Hvað örvar losun rauðkornavaka (EPO)?', o: ['Súrefnisskortur í nýrum', 'Hár blóðsykur', 'Mikið járn', 'Of mörg rauð blóðkorn'], x: 'Hormónið kemur frá nýrum og örvar beinmerginn.', b: '338, 339' },
  { q: 'Hvað verður um járnið þegar rautt blóðkorn er brotið niður?', o: ['Transferrín flytur það aftur í beinmerg', 'Það fer út með þvagi', 'Það verður að gallrauða', 'Það safnast í blóðvökva'], x: 'Hinn hluti hemsins verður að gallrauða sem fer út með galli.', b: '337' },
  { q: 'Hvaða hvít blóðkorn eru algengust?', o: ['Neutrófílar', 'Eitilfrumur', 'Einkirningar', 'Basófílar'], x: 'Þeir eru 60 til 70% hvítra blóðkorna.', b: '340' },
  { q: 'Hár fjöldi eósínófíla bendir oftast til hvers?', o: ['Ofnæmis eða sníkjudýrasýkingar', 'Bakteríusýkingar', 'Blóðleysis', 'Dreyrasýki'], x: 'Þeir vinna gegn histamíni og sníkjuormum.', b: '339' },
  { q: 'Hver er rétt röð í stöðvun blæðingar?', o: ['Æðasamdráttur, blóðflögutappi, storknun', 'Storknun, æðasamdráttur, blóðflögutappi', 'Blóðflögutappi, storknun, æðasamdráttur', 'Æðasamdráttur, storknun, fíbrínrof'], x: 'Saman heita þessi þrjú skref blóðstöðvun (hemostasis).', b: '342' },
  { q: 'Hvað gerir þrombín?', o: ['Breytir fíbrínógeni í fíbrín', 'Leysir upp blóðkökk', 'Breytir plasmínógeni í plasmín', 'Bindur Ca²⁺'], x: 'Það virkjar líka fleiri flögur. Það er jákvæð afturvirkni.', b: '342, 343' },
  { q: 'Hvaða vítamín þarf lifrin til að mynda próþrombín?', o: ['K-vítamín', 'C-vítamín', 'B12', 'D-vítamín'], x: 'Warfarín vinnur gegn því.', b: '342, 344' },
  { q: 'Hvaða mótefni eru í blóðvökva fólks í O-flokki?', o: ['Bæði anti-A og anti-B', 'Engin', 'Aðeins anti-A', 'Aðeins anti-B'], x: 'Þess vegna getur það aðeins fengið O-blóð.', b: '345' },
  { q: 'Hvenær er hætta á blóðrofi hjá nýbura vegna Rh?', o: ['Móðir Rh−, fóstur Rh+, seinni meðganga', 'Móðir Rh+, fóstur Rh−', 'Bæði Rh−', 'Móðir Rh−, fyrsta barn Rh−'], x: 'Móðirin myndar oftast mótefni við fyrstu fæðingu. Þau komast yfir fylgjuna í næstu meðgöngu.', b: '347' },
  { q: 'Hvað einkennir sigðkornasjúkdóm?', o: ['Gallaður blóðrauði gerir kornin sigðlaga', 'Of fáar flögur', 'Of mörg hvít blóðkorn', 'Skortur á B12'], x: 'Hb-S myndar stífa stafi þegar hann sleppir súrefni og kornin rifna auðveldlega.', b: '346, 347' },
  { q: 'Hvers vegna fylgja sýkingar og blæðingar oft hvítblæði?', o: ['Krabbameinsfrumurnar trufla myndun eðlilegra blóðfrumna', 'Mótefnin verða of mörg', 'Blóðvökvinn þykknar', 'Miltað hverfur'], x: 'Rauðum kornum, eðlilegum hvítum kornum og flögum fækkar.', b: '347' },
]
const SK: Horn = { fra: [0.6, 1.2, 17], a: [0, 0, 0] }, TR: Horn = { fra: [0.3, 1.2, 21.5], a: [0.5, 0.55, 0] }, SO: Horn = { fra: [1.2, 3.4, 14.5], a: [0, -0.5, 0] }, BF: Horn = { fra: [0, 0.4, 15], a: [0, 0.1, 0] }
const sam = <T,>(a: T[]) => [...a].map((x) => [Math.random(), x] as const).sort((a, b) => a[0] - b[0]).map((x) => x[1])

export default function Blodid({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState<Ham>('skil'), [syni, setSyni] = useState('heil'), [k, setK] = useState(1), [lag, setLag] = useState<Lag | null>(null), [fr, setFr] = useState<FrumuId | null>(null)
  const [leit, setLeit] = useState<typeof LEIT | null>(null), [li, setLi] = useState(0), [lr, setLr] = useState(false), [rangt, setRangt] = useState<FrumuId | null>(null)
  const [tr, setTr] = useState<Truflun>('engin'), [spa, setSpa] = useState(0), [, tik] = useState(0), [th, setTh] = useState(3), [gj, setGj] = useState<number | null>(null), [reynt, setReynt] = useState<number[]>([])
  useEffect(() => { if (ham !== 'storkna') return; const id = setInterval(() => tik((n) => n + 1), 120); return () => clearInterval(id) }, [ham])
  useEffect(() => { ST.t = -1; ST.tap = 0; ST.leyst = 0; setSpa(0); setTr('engin') }, [ham])
  const Y = SYNI[syni], sBlad = (
    <><h2>{lag ? LOG[lag].h : Y.n}</h2><p className="meginmal lagmark">{lag ? LOG[lag].t : Y.t} <H b={lag ? LOG[lag].b : Y.b} /></p>
      {lag && LOG[lag].m && <div className="maelistikur">{LOG[lag].m!.map(([n, p, c]) => <div key={n}><span>{n}, {String(p).replace('.', ',')}%</span><i className="an-striks"><u style={{ width: `${p}%`, background: c }} /></i></div>)}</div>}
      <div className="valkostir i-rod">{Object.entries(SYNI).map(([n, x]) => <button key={n} type="button" aria-pressed={n === syni} onClick={() => { setSyni(n); setLag(null); setK(k + 1) }}>{x.n}</button>)}</div>
      <div className="takkar"><button type="button" className="adal" onClick={() => { setLag(null); setK(k + 1) }}>Setja í skilvindu</button></div></>
  )
  const Q = leit?.[li], smell = (f: FrumuId) => { if (!leit) { setFr(fr === f ? null : f); return } if (!Q || lr) return; if (Q.s.includes(f)) { setLr(true); setRangt(null) } else setRangt(f) }
  const fBlad = leit ? (Q ? <><p className="talning">{li + 1} / {leit.length}. Smelltu á rétta frumu</p><h2>{Q.q}</h2><div className="lagmark">{lr ? <><p className="domur rett">{FR[Q.s[0]].n}</p><p className="meginmal">{FT[Q.s[0]].t} <H b={FT[Q.s[0]].b} /></p></> : rangt ? <p className="domur rangt">Þetta er {FR[rangt].n}. Reyndu aftur.</p> : null}</div><div className="takkar">{lr ? <button type="button" className="adal" onClick={() => { setLi(li + 1); setLr(false) }}>Næsta</button> : <button type="button" onClick={() => setLr(true)}>Sýna svarið</button>}<button type="button" onClick={() => setLeit(null)}>Hætta</button></div></>
    : <><h2>Allar frumurnar fundnar</h2><div className="takkar"><button type="button" className="adal" onClick={() => setLeit(null)}>Skoða tréð</button></div></>)
    : <><h2>{fr ? FR[fr].n : 'Allar frá einni stofnfrumu'}</h2><p className="meginmal lagmark">{fr ? <>{FT[fr].t} <H b={FT[fr].b} /></> : <>Smelltu á frumu til að sjá hvað hún gerir og hvaðan hún kemur. <H b="335, 336" /></>}</p>{fr && FT[fr].f && <p className="undirtitill">{FT[fr].f}</p>}<div className="takkar"><button type="button" className="adal" onClick={() => { setLeit(sam(LEIT)); setLi(0); setLr(false); setRangt(null); setFr(null) }}>Finndu frumuna</button></div></>
  const s = stSkref(), buid = ST.t > 14, T = TRF[tr], X = STX[s]
  const hefja = () => { ST.t = 0; ST.tap = 0; ST.leyst = 0 }
  useEffect(() => { if (ham !== 'storkna') return; let id = 0; const f = () => { if (ST.leyst > 0 && ST.leyst < 1) ST.leyst = Math.min(1, ST.leyst + 0.006); id = requestAnimationFrame(f) }; f(); return () => cancelAnimationFrame(id) }, [ham])
  const cBlad = (
    <><h2>{buid && !ST.leyst ? (tr === 'engin' ? 'Blæðingin er stöðvuð' : spa === T.s ? 'Rétt spá' : `Það var skref ${T.s} sem brást`) : X[0]}</h2><p className="meginmal lagmark">{buid && !ST.leyst ? <>{T.x} <H b={T.b} /></> : <>{X[1]} <H b={X[2]} /></>}</p>
      <div className="maelistikur"><div><span>Blóðtap</span><i className="an-striks"><u style={{ width: `${Math.min(100, ST.tap * 13)}%`, background: '#ff4a42', transition: 'none' }} /></i></div></div>
      {tr !== 'engin' && !spa ? <><p className="talning">Hvaða skref bregst?</p><div className="valkostir i-rod">{['Æðasamdráttur', 'Blóðflögutappi', 'Storknun'].map((x, i) => <button key={x} type="button" onClick={() => { setSpa(i + 1); hefja() }}>{x}</button>)}</div></>
        : <div className="takkar"><button type="button" className="adal" onClick={hefja}>{ST.t < 0 ? 'Skera í æðina' : 'Skera aftur'}</button>{buid && tr === 'engin' && !ST.leyst && <button type="button" onClick={() => { ST.leyst = 0.001 }}>Leysa tappann upp</button>}</div>}
      <div className="valkostir i-rod">{(Object.keys(TRF) as Truflun[]).map((n) => <button key={n} type="button" aria-pressed={n === tr} onClick={() => { setTr(n); setSpa(0) }}>{TRF[n].n}</button>)}</div></>
  )
  const TH = ALLIR[th], GJA = gj === null ? null : ALLIR[gj], D = GJA && domur(GJA, TH), alls = ALLIR.filter((g) => domur(g, TH).ok).length, fundnir = reynt.filter((i) => domur(ALLIR[i], TH).ok).length
  const oll = useMemo(() => ALLIR.map((_, i) => i), [])
  const bBlad = (
    <><p className="talning">Sjúklingur í flokki {LETUR(TH)}. Fundnir gjafar: {fundnir} af {alls}</p><h2>{D ? (D.ok ? `${LETUR(GJA!)} má gefa` : `${LETUR(GJA!)} má ekki gefa`) : 'Hverjir mega gefa blóð?'}</h2><p className="meginmal lagmark">{D ? <>{D.x} <H b={D.b} /></> : <>Mótefni sjúklingsins mega ekki passa við vakana á gjafakornunum. <H b="345" /></>}</p>
      <div className="flokkaval">{oll.map((i) => <button key={i} type="button" aria-pressed={gj === i} className={reynt.includes(i) ? (domur(ALLIR[i], TH).ok ? 'svar-rett' : 'svar-rangt') : ''} onClick={() => { setGj(i); setK(k + 1); if (!reynt.includes(i)) setReynt([...reynt, i]) }}>{LETUR(ALLIR[i])}</button>)}</div>
      <div className="takkar"><button type="button" className="adal" onClick={() => { let n = th; while (n === th) n = Math.floor(Math.random() * 8); setTh(n); setGj(null); setReynt([]) }}>Nýr sjúklingur</button></div>
      <ul className="lykill i-rod"><li><i style={{ background: '#ffc45a' }} />A-vaki</li><li><i style={{ background: '#7fd0ff' }} />B-vaki</li><li><i style={{ background: '#b8f07a' }} />Rh-vaki</li><li><i style={{ background: '#ff9a3a' }} />Anti-A</li><li><i style={{ background: '#4a9fff' }} />Anti-B</li></ul></>
  )
  const blad = ham === 'skil' ? sBlad : ham === 'frumur' ? fBlad : ham === 'storkna' ? cBlad : ham === 'flokkar' ? bBlad : <Prof spurningar={SPURN} />
  return (
    <Leiksvid titill="Blóðið" heim={heim} ham={ham} hamir={[['skil', 'Skilvindan'], ['frumur', 'Frumurnar'], ['storkna', 'Storknun'], ['flokkar', 'Blóðflokkar'], ['prof', 'Prófa mig']]} onHam={setHam} lykill={ham + (leit ? li : '')} blad={blad}>
      {ham === 'skil' ? <Strigi key="s" horn={SK} hlidrun={0.12} ljomi={0.3} lysing="Tilraunaglas með blóði sem skilst í þrjú lög"><Suspense fallback={null}><Skilvinda hct={Y.h} keyrsla={k} valid={lag} onVelja={(l) => setLag(lag === l ? null : l)} /></Suspense></Strigi>
        : ham === 'storkna' ? <Strigi key="c" horn={SO} hlidrun={0.12} ljomi={0.3} lysing="Rofin æð þar sem blóðið storknar"><Suspense fallback={null}><Storknun tr={tr} /></Suspense></Strigi>
          : ham === 'flokkar' ? <Strigi key="b" horn={BF} hlidrun={0.12} ljomi={0.3} lysing="Gjafablóð í blóðvökva þegans"><Suspense fallback={null}><Blodgjof gjafi={GJA} thegi={TH} keyrsla={`${th}-${k}`} /></Suspense></Strigi>
            : <Strigi key="f" horn={TR} hlidrun={0.11} ljomi={0.35} max={50} lysing="Ættartré blóðfrumna"><Suspense fallback={null}><Aettartre valid={leit ? null : fr} nofn={!leit && ham === 'frumur'} bent={leit && lr && Q ? Q.s[0] : null} onVelja={ham === 'frumur' ? smell : () => {}} /></Suspense></Strigi>}
    </Leiksvid>
  )
}
