import { hr } from '../svid/hradi'
import { Suspense, useEffect, useMemo, useState } from 'react'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Takkar } from '../lifur/efni'
import { Prof } from '../svid/Prof'
import { MJO, useKynning, type Hluti } from '../liffaerin/Kynning'
import { SPURN } from './spurn'
import { Aettartre, Blodgjof, FR, Skilvinda, ST, STMORK, Storknun, stSkref, type Flokkur, type FrumuId, type Lag, type Truflun } from './Senur'

type Ham = 'heild' | 'skil' | 'frumur' | 'storkna' | 'flokkar' | 'prof'
export const SYNI: Record<string, { n: string; h: number; t: string; b: string }> = {
  heil: { n: 'Heilbrigð', h: 0.45, t: 'Blóðkornaskil (hematocrit) sýna hve stór hluti blóðsins er frumur, venjulega um 40 til 45%. Nær allar þessar frumur eru rauð blóðkorn.', b: 'Gu 413' },
  leysi: { n: 'Blóðleysi', h: 0.27, t: 'Of fá rauð blóðkorn eða of lítill blóðrauði. Seigja blóðsins lækkar og hjartað þarf að dæla mun hraðar til að skila vefjunum nægu súrefni, en í erfiði þrýtur orkuna fljótt.', b: 'Gu 420, 421' },
  epo: { n: 'EPO-svindl', h: 0.63, t: 'Of mörg rauð blóðkorn geta aukið seigju blóðsins margfalt. Blóðið rennur þá seint um æðarnar, smáar háræðar geta stíflast og blóðþrýstingur hækkar oft.', b: 'Gu 416, 421' },
  thurr: { n: 'Vökvatap', h: 0.56, t: 'Þegar blóðvökvinn minnkar en rauðkornin eru jafn mörg hækkar hlutfall þeirra af heildarrúmmálinu og blóðkornaskilin stíga.', b: 'Gu 290, 413' },
}
export const LOG: Record<Lag, { h: string; t: string; b: string; r?: string[]; m?: [string, number, string][] }> = {
  vokvi: { h: 'Blóðvökvi, um 55%', t: 'Um 7% blóðvökvans eru prótein, flest mynduð í lifrinni. Albúmín heldur uppi 80% af osmótískum dráttarkrafti blóðsins, glóbúlín bera meðal annars mótefni og fíbrínógen myndar storkunetið.', b: 'Gu 184, 446, 453', m: [['Vatn', 91.5, '#7fc4ff'], ['Prótein', 7, '#ffd27a'], ['Önnur uppleyst efni', 1.5, '#e8a0c8']] },
  hvit: { h: 'Hvít blóðkorn og flögur, innan við 1%', t: 'Þunnt ljóst lag á milli vökvans og rauðkornanna. Í hverjum míkrólítra eru um 7000 hvít blóðkorn og 150.000 til 400.000 blóðflögur, á móti um 5 milljónum rauðkorna.', b: 'Gu 423; 340', r: ['mounce24'] },
  raud: { h: 'Rauð blóðkorn', t: 'Þau eru þyngst og sökkva til botns í skilvindunni. Þau fylla nær allt frumulagið og flytja blóðrauða með súrefni til vefjanna.', b: 'Gu 413' },
}
export const FT: Record<FrumuId, { t: string; f?: string; b: string; r?: string[] }> = {
  stofn: { t: 'Fjölhæf blóðmyndandi stofnfruma í beinmerg. Allar blóðfrumur líkamans eiga uppruna sinn í henni.', b: 'Gu 414; Ja 3' }, myeloid: { t: 'Kyrninga- og rauðkornalínan. Af henni koma rauð blóðkorn, blóðflögur, kornfrumur og einkirningar.', b: 'Gu 414, 424; Ja 3' }, lymphoid: { t: 'Eitilfrumulínan. Af henni koma B-, T- og NK-frumur sem bera uppi sérhæfða og hluta meðfædda ónæmisins.', b: 'Gu 414, 434; Ja 3, 5' },
  raud: { t: 'Sveigjanleg tvíhvolf skífa án kjarna og hvatbera sem treðst um þröngar háræðar. Full af blóðrauða og kolsýruanhýdrasa sem flytja súrefni og CO₂. Án kjarna er meira pláss fyrir súrefnið en kornin geta ekki skipt sér. Þau slitna og bresta, svo mergurinn þarf sífellt að búa til ný.', f: 'Um 4,7 til 5,2 milljónir í µl. Lifir um 120 daga', b: 'Gu 413, 414, 419; 336' },
  flogur: { t: 'Lítil frumubrot án kjarna sem losna af risakjarnafrumum í beinmerg. Límast við rofinn æðavegg, mynda tappa og draga sárbarma saman. Séu þær færri en um 50.000 í µl getur farið að blæða úr minnstu æðunum og fjólubláir blettir sjást á húðinni.', f: '150.000 til 400.000 í µl. Lifa um 8 til 10 daga', b: 'Gu 424, 451, 454, 458; 340', r: ['mounce24', 'schmidt85'] },
  neutro: { t: 'Þroskuð átfruma sem smýgur fyrst út úr æðunum þegar bakteríur ráðast inn og gleypir þær á staðnum.', f: 'Um 62% hvítra blóðkorna. Lifir 4 til 5 daga í vef', b: 'Gu 423, 424, 425' },
  eosino: { t: 'Veik átfruma sem fjölgar mikið við sníkjudýrasýkingar og festist við sníkjuorma til að eyða þeim. Safnast einnig í vefjum í ofnæmi.', f: 'Um 2,3% hvítra blóðkorna', b: 'Gu 423, 430' },
  baso: { t: 'Skylt mastfrumum í vefjum. Hefur IgE-mótefni á yfirborðinu og losar histamín, heparín og fleiri efni sem magna ofnæmisbólgu.', f: 'Um 0,4% hvítra blóðkorna', b: 'Gu 423, 431' },
  mono: { t: 'Óþroskað í blóðinu, en þegar það smýgur inn í vef þenst það allt að fimmfalt út í stórætu sem étur mikið af sýklum og frumurusli og lifir mánuðum saman.', f: 'Um 5,3% hvítra blóðkorna', b: 'Gu 423, 424, 425' },
  b: { t: 'Þroskast í beinmerg og breytist við virkjun í plasmafrumu sem framleiðir mótefni í vökvabundnu ónæmi.', f: 'Eitilfrumur eru um 30% hvítra blóðkorna', b: 'Gu 423, 434' }, t: { t: 'Þroskast í hóstarkirtli og sér um frumubundið ónæmi gegn sýktum frumum og framandi vef.', f: 'Eitilfrumur eru um 30% hvítra blóðkorna', b: 'Gu 423, 434' }, nk: { t: 'Meðfædd eitilfruma sem þekkir og drepur sýktar frumur og æxlisfrumur hratt áður en sérhæfða ónæmið tekur við.', f: 'Eitilfrumur eru um 30% hvítra blóðkorna', b: 'Gu 423; Ja 5' },
}
export const LEIT: { q: string; s: FrumuId[] }[] = [
  { q: 'Bakteríur komast í sár. Hver mætir fyrst?', s: ['neutro'] }, { q: 'Hver berst við sníkjuorma?', s: ['eosino'] }, { q: 'Hver losar histamín og heparín?', s: ['baso'] }, { q: 'Hver verður að stórætu?', s: ['mono'] }, { q: 'Hver verður að plasmafrumu?', s: ['b'] },
  { q: 'Hver flytur súrefni en á engan kjarna?', s: ['raud'] }, { q: 'Hver er brot úr risakjarnafrumu?', s: ['flogur'] }, { q: 'Hver er forfaðir allra hinna?', s: ['stofn'] }, { q: 'Hver er sameiginleg móðir B-, T- og NK-frumna?', s: ['lymphoid'] },
]
export const STX: [string, string, string][] = [
  ['Heil æð', 'Slétt æðaþelið og yfirborðslag þess hrinda blóðflögum frá sér svo blóðið helst fljótandi. Komi gat á æðina þarf að loka því fljótt svo blóðið renni ekki út. Skerðu í hana.', 'Gu 451, 457'], ['Æðin rofnar', 'Blóð streymir út um rofið og undirliggjandi kollagen verður bert.', 'Gu 451, 452'], ['Æðasamdráttur', 'Slétti vöðvinn í veggnum dregst strax saman við áverkann og taugaboð. Það dregur úr blóðtapi í mínútur eða klukkustundir á meðan næstu skref taka við.', 'Gu 451'], ['Blóðflögutappi', 'Blóðflögurnar límast við kollagen og von Willebrand-þátt, bólgna út og losa ADP og þromboxan A₂ sem kalla á fleiri flögur í tappa.', 'Gu 452; RD 327'],
  ['Storknun', 'Próþrombínvirki klýfur próþrombín í þrombín með hjálp kalsíums. Þrombínið breytir fíbrínógeni í fíbrínþræði sem fléttast í sterkt net yfir tappann.', 'Gu 453, 454'], ['Tappinn leysist upp', 'Eftir að sárið grær virkjar t-PA ensímið plasmín, sem meltir fíbrínnetið og opnar æðina á ný. Tappi getur líka myndast í heilli æð, til dæmis í fæti eftir langa rúmlegu, því blóð sem stendur kyrrt storknar. Í um einu af hverjum tíu skiptum losnar stór hluti hans, berst til lungnanna og getur lokað æðunum þar.', 'Gu 457, 459'],
]
export const TRF: Record<Truflun, { n: string; s: number; x: string; b: string }> = {
  engin: { n: 'Eðlilegt', s: 0, x: 'Blæðingin stöðvaðist. Samdráttarprótein í blóðflögunum toga fíbrínþræðina saman innan klukkustundar og þrýsta sárbrúnunum saman.', b: 'Gu 454' },
  aspirin: { n: 'Hvað ef aspirín er í blóðinu?', s: 2, x: 'Lágir skammtar hindra ensímið COX-1 óafturkræft í blóðflögum svo þær mynda ekki þromboxan A₂. Flögurnar kekkjast síður alla ævi sína og tappinn verður veikari.', b: 'RD 328, 329' },
  warfarin: { n: 'Hvað ef warfarín er í blóðinu?', s: 3, x: 'Lyfið blokkar endurnýjun K-vítamíns í lifrinni svo próþrombín og storkuþættir VII, IX og X verða óvirkir. Fíbrínnetið myndast illa.', b: 'Gu 458, 459; RD 327' },
  dreyrasyki: { n: 'Hvað ef storkuþátt vantar?', s: 3, x: 'Þetta er dreyrasýki, arfgengur skortur á storkuþætti VIII (oftast) eða IX í innri storknunarleiðinni. Tappinn myndast en netið yfir honum ekki, svo það getur blætt lengi eftir lítið hnjask.', b: 'Gu 458' },
}
export const LETUR = (f: Flokkur) => `${f.a && f.b ? 'AB' : f.a ? 'A' : f.b ? 'B' : 'O'}${f.d ? '+' : '−'}`
export const ALLIR: Flokkur[] = [[0, 0], [1, 0], [0, 1], [1, 1]].flatMap(([a, b]) => [false, true].map((d) => ({ a: !!a, b: !!b, d })))
export const domur = (g: Flokkur, t: Flokkur): { ok: boolean; x: string; b: string } => {
  const m = [g.a && !t.a ? 'A' : '', g.b && !t.b ? 'B' : ''].filter(Boolean)
  if (m.length) return { ok: false, x: `Í blóðvökva þegans eru mótefni gegn ${m.join(' og ')}. Þau bindast gjafakornunum, klumpa þau saman og valda blóðrofi.`, b: 'Gu 446, 448' }
  if (g.d && !t.d) return { ok: false, x: 'ABO passar, en þeginn er Rh-neikvæður og vantar D-vakann. Hann myndar þá hægt mótefni gegn Rh og næsta gjöf getur valdið alvarlegum viðbrögðum.', b: 'Gu 447' }
  return { ok: true, x: `Blóðvökvi þegans hefur engin mótefni gegn vökunum á þessum kornum.${LETUR(g) === 'O−' ? ' O− kornin bera hvorki A-, B- né D-vaka.' : ''}`, b: 'Gu 446, 447' }
}
export const SK: Horn = { fra: [0.6, 1.2, 17], a: [0, 0, 0] }, TR: Horn = { fra: [0.3, 1.2, 21.5], a: [0.5, 0.55, 0] }, SO: Horn = { fra: [1.2, 3.4, 14.5], a: [0, -0.5, 0] }, BF: Horn = { fra: [0, 0.4, 15], a: [0, 0.1, 0] }
const sam = <T,>(a: T[]) => [...a].map((x) => [Math.random(), x] as const).sort((a, b) => a[0] - b[0]).map((x) => x[1])

export const KYN: Hluti[] = [
  { id: 'vokvi', n: 'Blóðvökvi', la: 'Plasma', x: 'Er að mestu vatn og ber næringu, hormón og úrgang um líkamann. Próteinin í honum halda vatninu inni í æðunum. Séu þau of lítil lekur vökvi út í vefina og þeir bólgna.', b: 'Gu 184, 298; 333' },
  { id: 'hvit', n: 'Hvít blóðkorn og blóðflögur', s: 'Hvít og flögur', la: 'Leucocyti, thrombocyti', x: 'Hvítu blóðkornin ráðast á sýkla. Hætti mergurinn að búa þau til er líkaminn varnarlaus gegn bakteríum. Blóðflögurnar loka götum sem koma á æðarnar, svo blóðið renni ekki út.', b: 'Gu 423, 431, 451' },
  { id: 'raud', n: 'Rauð blóðkorn', la: 'Erythrocyti', x: 'Full af blóðrauða, sem tekur upp súrefni í lungunum og sleppir því í vefjunum. Séu þau of fá þarf hjartað að dæla meira blóði til að frumurnar fái nóg.', b: 'Gu 413, 420' },
]

export default function Blodid({ heim }: { heim: () => void }) {
  const kyn = useKynning(KYN, { n: 'Blóðið er vökvi með frumum', allt: 'Allt blóðið', texti: <><Mal>Það flytur súrefni og næringu til frumnanna og úrgang frá þeim. Það ver líka gegn sýklum, jafnar hitann í líkamanum og lokar sárum þegar það storknar. <H b="333" /></Mal><Mal>Hér er blóð í glasi sem hefur verið snúið hratt. Þá sökkva þyngstu frumurnar til botns og sést úr hverju það er. <H b="Gu 413" /></Mal></>, smatt: 'Smelltu á lag í glasinu til að sjá hvað það gerir.' })
  const [ham, setHam] = useState<Ham>('heild'), [syni, setSyni] = useState('heil'), [k, setK] = useState(1), [lag, setLag] = useState<Lag | null>(null), [fr, setFr] = useState<FrumuId | null>(null)
  const [leit, setLeit] = useState<typeof LEIT | null>(null), [li, setLi] = useState(0), [lr, setLr] = useState(false), [rangt, setRangt] = useState<FrumuId | null>(null)
  const [stk, setStk] = useState(0), [tr, setTr] = useState<Truflun>('engin'), [spa, setSpa] = useState(0), [, tik] = useState(0), [th, setTh] = useState(3), [gj, setGj] = useState<number | null>(null), [reynt, setReynt] = useState<number[]>([])
  useEffect(() => { if (ham !== 'storkna') return; const id = setInterval(() => tik((n) => n + 1), 120); return () => clearInterval(id) }, [ham])
  useEffect(() => { ST.t = -1; ST.tap = 0; ST.leyst = 0; setStk(0); setSpa(0); setTr('engin') }, [ham])
  const Y = SYNI[syni], sBlad = (
    <>{!lag && <Mal className="smatt">Blóð er sett í skilvindu til að sjá hve mikið er af rauðum blóðkornum. Hlutfallið sýnir fljótt hvort þau eru of fá eða of mörg. <H b="Gu 413" /></Mal>}<h2>{lag ? LOG[lag].h : Y.n}</h2><Mal className="meginmal lagmark">{lag ? LOG[lag].t : Y.t} <H b={lag ? LOG[lag].b : Y.b} r={lag ? LOG[lag].r : undefined} /></Mal>
      {lag && LOG[lag].m && <div className="maelistikur">{LOG[lag].m!.map(([n, p, c]) => <div key={n}><span>{n}, {String(p).replace('.', ',')}%</span><i className="an-striks"><u style={{ width: `${p}%`, background: c }} /></i></div>)}</div>}
      <div className="valkostir i-rod">{Object.entries(SYNI).map(([n, x]) => <button key={n} type="button" aria-pressed={n === syni} onClick={() => { setSyni(n); setLag(null); setK(k + 1) }}>{x.n}</button>)}</div>
      <div className="takkar"><button type="button" className="adal" onClick={() => { setLag(null); setK(k + 1) }}>Setja í skilvindu</button></div></>
  )
  const Q = leit?.[li], smell = (f: FrumuId) => { if (!leit) { setFr(fr === f ? null : f); return } if (!Q || lr) return; if (Q.s.includes(f)) { setLr(true); setRangt(null) } else setRangt(f) }
  const fBlad = leit ? (Q ? <><p className="talning">{li + 1} / {leit.length}. Smelltu á rétta frumu</p><h2>{Q.q}</h2><div className="lagmark">{lr ? <><p className="domur rett">{FR[Q.s[0]].n}</p><Mal>{FT[Q.s[0]].t} <H b={FT[Q.s[0]].b} r={FT[Q.s[0]].r} /></Mal></> : rangt ? <p className="domur rangt">Þetta er {FR[rangt].n}. Reyndu aftur.</p> : null}</div><div className="takkar">{lr ? <button type="button" className="adal" onClick={() => { setLi(li + 1); setLr(false) }}>Næsta</button> : <button type="button" onClick={() => setLr(true)}>Sýna svarið</button>}<button type="button" onClick={() => setLeit(null)}>Hætta</button></div></>
    : <><h2>Allar frumurnar fundnar</h2><div className="takkar"><button type="button" className="adal" onClick={() => setLeit(null)}>Skoða tréð</button></div></>)
    : <><h2>{fr ? FR[fr].n : 'Allar frá einni stofnfrumu'}</h2><Mal className="meginmal lagmark">{fr ? <>{FT[fr].t} <H b={FT[fr].b} r={FT[fr].r} /></> : <>Blóðfrumur lifa ekki að eilífu, svo mergurinn býr stöðugt til nýjar úr einni gerð stofnfrumna. Smelltu á frumu til að sjá hvað hún gerir og hvaðan hún kemur. <H b="Gu 414; Ja 3" /></>}</Mal>{fr && FT[fr].f && <p className="undirtitill">{FT[fr].f}</p>}<div className="takkar"><button type="button" className="adal" onClick={() => { setLeit(sam(LEIT)); setLi(0); setLr(false); setRangt(null); setFr(null) }}>Finndu frumuna</button></div></>
  const s = stSkref(), buid = ST.t > 14, T = TRF[tr], heilt = tr === 'engin', X = STX[heilt ? stk : s]
  const hefja = () => { ST.t = 0; ST.stopp = 99; ST.tap = 0; ST.leyst = 0 }
  // Skref 1 til 4 leika kafla af sömu hreyfingu og stoppa. Skref 5 leysir tappann upp.
  const leika = (n: number) => { setStk(n); ST.leyst = 0; if (n < 1) { ST.t = -1; ST.tap = 0; return } if (n < 2) ST.tap = 0; ST.t = STMORK[Math.min(n, 5) - 1]; ST.stopp = n < 5 ? STMORK[n] : 99; if (n > 4) { ST.t = 14.5; ST.leyst = 0.001 } }
  useEffect(() => { if (ham !== 'storkna') return; let id = 0; const f = () => { if (ST.leyst > 0 && ST.leyst < 1) ST.leyst = Math.min(1, ST.leyst + 0.006 * hr()); id = requestAnimationFrame(f) }; f(); return () => cancelAnimationFrame(id) }, [ham])
  const cBlad = (
    <><h2>{heilt ? (MJO ? 'Hvernig stoppar blæðing?' : 'Hvernig stöðvar líkaminn blæðingu?') : T.n}</h2>
      {heilt && <Takkar merki="Skref" kostir={[['0', 'Heil æð'], ['1', '1. Rof'], ['2', '2. Samdráttur'], ['3', '3. Tappi'], ['4', '4. Storknun'], ['5', '5. Tappinn leysist upp']]} gildi={String(stk)} velja={(x) => leika(+x)} />}
      {!heilt && buid && <p className={`domur ${spa === T.s ? 'rett' : 'rangt'}`}>{spa === T.s ? 'Rétt spá.' : `Það var skref ${T.s} sem brást.`}</p>}
      {!heilt && !spa ? <Mal className="meginmal">Giskaðu fyrst. Svo er skorið í æðina og þú sérð hvernig blæðingin stoppar.</Mal> : <Mal className="meginmal lagmark">{!heilt && buid ? <>{T.x} <H b={T.b} /></> : <>{X[1]} {heilt && stk === 4 && 'Þá stöðvast blæðingin. Blóðflögurnar toga þræðina saman og loka sárinu betur. '}<H b={heilt && stk === 4 ? 'Gu 453, 454' : X[2]} /></>}</Mal>}
      <div className="maelistikur"><div><span>Blóðtap</span><i className="an-striks"><u style={{ width: `${Math.min(100, ST.tap * 13)}%`, background: '#ff4a42', transition: 'none' }} /></i></div></div>
      {!heilt && !spa ? <><p className="talning">Hvaða skref bregst?</p><div className="valkostir i-rod">{['Æðasamdráttur', 'Blóðflögutappi', 'Storknun'].map((x, i) => <button key={x} type="button" onClick={() => { setSpa(i + 1); hefja() }}>{x}</button>)}</div></>
        : heilt ? <div className="takkar"><button type="button" className="adal" onClick={() => leika((stk + 1) % 6)}>{stk < 1 ? 'Skera í æðina' : stk < 5 ? 'Næsta skref' : 'Byrja aftur'}</button>{(['aspirin', 'warfarin', 'dreyrasyki'] as const).map((n) => <button key={n} type="button" onClick={() => { setTr(n); setSpa(0) }}>{TRF[n].n}</button>)}</div>
          : null}
      {!heilt && <div className="takkar"><button type="button" className="adal" onClick={() => { setTr('engin'); setSpa(0); setStk(0) }}>Til baka í skrefin</button>{!!spa && <button type="button" onClick={hefja}>Skera aftur</button>}</div>}</>
  )
  const TH = ALLIR[th], GJA = gj === null ? null : ALLIR[gj], D = GJA && domur(GJA, TH), alls = ALLIR.filter((g) => domur(g, TH).ok).length, fundnir = reynt.filter((i) => domur(ALLIR[i], TH).ok).length
  const oll = useMemo(() => ALLIR.map((_, i) => i), [])
  const bBlad = (
    <><p className="talning">Sjúklingur í flokki {LETUR(TH)}. Fundnir gjafar: {fundnir} af {alls}</p><h2>{D ? (D.ok ? `${LETUR(GJA!)} má gefa` : `${LETUR(GJA!)} má ekki gefa`) : 'Hverjir mega gefa blóð?'}</h2><Mal className="meginmal lagmark">{D ? <>{D.x} <H b={D.b} /></> : <>Fái sjúklingur rangan flokk klumpast gjafakornin saman og springa, og það getur dregið fólk til dauða. Þess vegna mega mótefnin í blóði sjúklingsins ekki passa við vakana á gjafakornunum. <H b="Gu 445, 446" /></>}</Mal>
      <div className="flokkaval">{oll.map((i) => <button key={i} type="button" aria-pressed={gj === i} className={reynt.includes(i) ? (domur(ALLIR[i], TH).ok ? 'svar-rett' : 'svar-rangt') : ''} onClick={() => { setGj(i); setK(k + 1); if (!reynt.includes(i)) setReynt([...reynt, i]) }}>{LETUR(ALLIR[i])}</button>)}</div>
      <div className="takkar"><button type="button" className="adal" onClick={() => { let n = th; while (n === th) n = Math.floor(Math.random() * 8); setTh(n); setGj(null); setReynt([]) }}>Nýr sjúklingur</button></div>
      <ul className="lykill i-rod"><li><i style={{ background: '#ffc45a' }} />A-vaki</li><li><i style={{ background: '#7fd0ff' }} />B-vaki</li><li><i style={{ background: '#b8f07a' }} />Rh-vaki</li><li><i style={{ background: '#ff9a3a' }} />Anti-A</li><li><i style={{ background: '#4a9fff' }} />Anti-B</li></ul></>
  )
  const blad = ham === 'heild' ? kyn.blad : ham === 'skil' ? sBlad : ham === 'frumur' ? fBlad : ham === 'storkna' ? cBlad : ham === 'flokkar' ? bBlad : <Prof spurningar={SPURN} />
  return (
    <Leiksvid titill="Blóðið" heim={heim} ham={ham} hamir={[['heild', 'Blóðið'], ['skil', 'Skilvindan'], ['frumur', 'Frumurnar'], ['storkna', 'Storknun'], ['flokkar', 'Blóðflokkar'], ['prof', 'Prófa mig']]} onHam={(x) => { setHam(x); kyn.nulla() }} lykill={ham === 'heild' ? kyn.lykill : ham + (leit ? li : '')} blad={blad}>
      {ham === 'heild' ? <Strigi key="k" horn={SK} hlidrun={0.12} ljomi={0.3} lysing="Blóð í glasi sem hefur skilist í þrjú lög"><Suspense fallback={null}><Skilvinda hct={0.45} keyrsla={0} valid={kyn.valid as Lag | null} onVelja={kyn.smella} /></Suspense></Strigi>
        : ham === 'skil' ? <Strigi key="s" horn={SK} hlidrun={0.12} ljomi={0.3} lysing="Tilraunaglas með blóði sem skilst í þrjú lög"><Suspense fallback={null}><Skilvinda hct={Y.h} keyrsla={k} valid={lag} onVelja={(l) => setLag(lag === l ? null : l)} /></Suspense></Strigi>
        : ham === 'storkna' ? <Strigi key="c" horn={SO} hlidrun={0.12} ljomi={0.3} lysing="Rofin æð þar sem blóðið storknar"><Suspense fallback={null}><Storknun tr={tr} /></Suspense></Strigi>
          : ham === 'flokkar' ? <Strigi key="b" horn={BF} hlidrun={0.12} ljomi={0.3} lysing="Gjafablóð í blóðvökva þegans"><Suspense fallback={null}><Blodgjof gjafi={GJA} thegi={TH} keyrsla={`${th}-${k}`} /></Suspense></Strigi>
            : <Strigi key="f" horn={TR} hlidrun={0.11} ljomi={0.35} max={50} lysing="Ættartré blóðfrumna"><Suspense fallback={null}><Aettartre valid={leit ? null : fr} nofn={!leit && ham === 'frumur'} bent={leit && lr && Q ? Q.s[0] : null} onVelja={ham === 'frumur' ? smell : () => {}} /></Suspense></Strigi>}
    </Leiksvid>
  )
}
