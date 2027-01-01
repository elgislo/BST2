import { bida } from '../svid/hradi'
import { Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'
import { Bolur, useKynning, type Hluti } from '../liffaerin/Kynning'
import { ATVIK, EF, HATH, SPURN, SYRA, type Atvik, type Syra } from './gogn'
import { BTH, bthSkref, BthSena, HVILD, KerfaSena, LITIR, nullaBth, nullaSyra, ofBth, SY, SyruSena } from './Senur'

type Ham = 'heild' | 'bth' | 'syra' | 'ef' | 'prof'
const MJO = innerWidth < 760 || (innerHeight <= 500 && matchMedia('(pointer: coarse)').matches)
/** Kynningin fremst: líffærin sem halda jafnvæginu og hvað hvert þeirra gerir. */
const KYN: Hluti[] = [
  { id: 'heili', n: 'Heilinn', x: 'Fær boð frá nemum um allan líkamann og svarar án þess að þú takir eftir því. Hann lætur hjartað slá hraðar, æðarnar þrengjast og kirtlana losa hormón eftir því hvað vantar.', b: 'Gu 5, 205', net: ['heili'], p: [0.5, 7.1, 0.2], hl: 110 },
  { id: 'lungu', n: 'Lungun', x: 'Losa koltvísýring. Safnist hann fyrir súrnar blóðið, og þá andar þú hraðar þar til hann er farinn. Það tekur nokkrar mínútur.', b: 'Gu 5, 380', net: ['lungu'], p: [-0.9, 3.8, 0.4], hl: -100 },
  { id: 'hjarta', n: 'Hjartað', x: 'Heldur blóðinu á hreyfingu svo allar frumur fái það sama. Allt blóðið fer hringinn á um það bil einni mínútu í hvíld. Þegar þrýstingurinn fellur slær hjartað hraðar.', b: 'Gu 4, 206', net: ['hjarta'], p: [0.35, 3.7, 0.5], hl: 130 },
  { id: 'lifur', n: 'Lifrin', x: 'Breytir næringunni í form sem frumurnar geta notað og geymir hluta hennar þar til hennar er þörf. Hún hreinsar líka eiturefni úr blóðinu.', b: 'Gu 5', net: ['lifur'], p: [-0.8, 2.7, 0.6], hl: -110 },
  { id: 'nyrnahettur', n: 'Nýrnahetturnar', x: 'Losa aldósterón sem lætur nýrun halda í salt og losa kalíum. Hverfi hormón nýrnahettubarkarins alveg deyr fólk oftast á 3 dögum til 2 vikum án meðferðar.', b: 'Gu 921, 924', net: ['nyrnahettur'], p: [0.55, 2.35, -0.05], hl: 120 },
  { id: 'nyru', n: 'Nýrun', x: 'Losa úrgang, vatn og sölt sem eru umfram. Þau eru lengi að bregðast við súru blóði, klukkustundir eða daga, en ná á endanum meiru en lungun.', b: 'Gu 5, 380', net: ['nyru'], p: [-0.72, 1.6, 0], hl: -120 },
]
const HORN: Record<Ham, Horn> = {
  heild: MJO ? { fra: [0.8, 4.2, 25], a: [0, 3.3, 0] } : { fra: [1.4, 4.6, 19], a: [0.1, 4, 0] },
  bth: MJO ? { fra: [1.5, 3, 27], a: [0.5, 1.2, 0] } : { fra: [2, 3.6, 21.5], a: [0.4, 2.7, 0] },
  syra: MJO ? { fra: [0, 1.6, 21], a: [0, -0.7, 0] } : { fra: [-0.4, 0.8, 23], a: [-1.5, -0.35, 0] },
  ef: MJO ? { fra: [1, 3, 30], a: [0, 0.5, 0] } : { fra: [1.6, 2.6, 26], a: [-0.9, 1.3, 0] }, prof: { fra: [1.6, 2.6, 26], a: [-0.9, 1.3, 0] },
}
const stokka = (n: number) => { const a = Array.from({ length: n }, (_, k) => k), r = () => a.map((x) => [Math.random(), x] as const).sort((p, q) => p[0] - q[0]).map((x) => x[1]); let u = r(); while (u.every((x, i) => x === i)) u = r(); return u }
const komma = (x: number, n = 1) => x.toFixed(n).replace('.', ',')
/** Línurit sem teiknast um leið og hermunin gengur. */
function Ferill({ saga, as, bil, nafn }: { saga: () => number[]; as: [number, number]; bil: [number, number]; nafn: string }) {
  const p = useRef<SVGPathElement>(null), c = useRef<SVGCircleElement>(null), Y = (x: number) => 58 - ((Math.min(as[1], Math.max(as[0], x)) - as[0]) / (as[1] - as[0])) * 52
  useEffect(() => { let id = 0; const f = () => { const s = saga(), n = s.length; if (n && p.current && c.current) { p.current.setAttribute('d', s.map((x, i) => `${i ? 'L' : 'M'}${(6 + i * 1.64).toFixed(1)},${Y(x).toFixed(1)}`).join('')); c.current.setAttribute('cx', String(6 + (n - 1) * 1.64)); c.current.setAttribute('cy', String(Y(s[n - 1]))) } id = requestAnimationFrame(f) }; f(); return () => cancelAnimationFrame(id) }, [nafn])
  return <svg viewBox="0 0 330 64" className="ferilgraf" role="img" aria-label={`${nafn} yfir tíma, skyggða bandið er eðlilegt bil`}><rect x="6" width="318" y={Y(bil[1])} height={Y(bil[0]) - Y(bil[1])} fill="#7fe0a0" opacity="0.2" /><path className="as" d="M6 58H324" /><path ref={p} fill="none" stroke="#ffd45a" strokeWidth="3" strokeLinejoin="round" /><circle ref={c} r="4.5" fill="#fff" /><text x="322" y={Y(bil[1]) - 4} textAnchor="end" style={{ fill: '#7fe0a0' }}>Eðlilegt bil</text></svg>
}
const TEG = { taug: 'Taugaboð', hormon: 'Hormón', vatn: 'Vatn', blod: 'Blóð', loft: 'Koltvísýringur' }

type Svar = [string, string]
const AN_TAUGA: Record<Atvik, Svar> = {
  ekkert: ['', ''],
  blaeding: ['Æðarnar þrengjast ekki og hjartað herðir ekki á sér, svo þrýstingurinn fellur lengra. Án taugaviðbragðsins þolir fólk aðeins um helming af því blóðtapi sem það þolir annars.', 'Gu 274'],
  salt: ['Ekkert hægir á hjartanu og æðarnar víkka ekki. Þrýstingurinn hækkar því meira og helst hár þar til nýrun hafa skilað saltinu og vatninu.', 'Gu 205, 206, 218'],
  standa: ['Æðarnar í fótleggjunum þrengjast ekki, blóðið situr þar eftir og of lítið berst upp í heilann. Þá svimar fólk eða það líður yfir það.', 'Gu 173, 205'],
}
const AN_HORMONA: Record<Atvik, Svar> = {
  ekkert: ['', ''], standa: ['', ''],
  blaeding: ['Taugarnar ná þrýstingnum upp til að byrja með. En án aldósteróns og ADH spara nýrun ekki salt og vatn, svo blóðmagnið kemur hægt aftur.', 'Gu 227, 274, 275'],
  salt: ['Þá verður þrýstingurinn mjög næmur fyrir salti. Nýrun skila því hægar og blóðmagnið helst lengur hátt.', 'Gu 228, 339'],
}
const AN_LUNGNA: Partial<Record<Syra, Svar>> = {
  hlaup: ['Vöðvarnir mynda áfram mikinn koltvísýring en öndunin eykst ekki. Hann safnast upp í blóðinu, myndar sýru og sýrustigið fellur.', 'Gu 384, 385'],
  uppkost: ['Venjulega hægir á önduninni svo koltvísýringur safnist upp og vegi á móti. Án þess hækkar sýrustigið meira á meðan nýrun eru að taka við sér.', 'Gu 385, 392'],
  keton: ['Djúp öndun losar koltvísýring og leiðréttir venjulega helminginn eða meira á nokkrum mínútum. Án hennar fellur sýrustigið lengra.', 'Gu 385'],
}
const AN_NYRNA: Partial<Record<Syra, Svar>> = {
  uppkost: ['Lungun halda aftur af breytingunni en geta ekki losað líkamann við bíkarbónatið. Það er verk nýrnanna, á klukkustundum eða dögum. Lýtingin situr því eftir.', 'Gu 380, 392'],
  keton: ['Lungun halda aftur af breytingunni en geta ekki losað líkamann við sýruna sjálfa. Það er verk nýrnanna, á klukkustundum eða dögum. Súrnunin versnar því.', 'Gu 380, 392'],
}
export default function Jafnvaegi({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState<Ham>('heild'), [a, setA] = useState<Atvik>('ekkert'), [s, setS] = useState<Syra>('edl'), [sja, setSja] = useState(!MJO)
  const [taug, setTaug] = useState(true), [horm, setHorm] = useState(true), [lungu, setLungu] = useState(true), [nyru, setNyru] = useState(true), [flokkar, setFlokkar] = useState(false)
  const [e, setE] = useState(0), [k, setK] = useState(0), [spila, setSpila] = useState(false), [R, setR] = useState<{ r: number[]; n: number; villur: number; rangt: number | null } | null>(null), [, tikk] = useState(0)
  useEffect(() => { Object.assign(BTH, { taug, horm }); Object.assign(SY, { lungu, nyru }) }, [taug, horm, lungu, nyru])
  useEffect(() => { if (ham !== 'bth' && ham !== 'syra') return; const id = setInterval(() => tikk((x) => x + 1), 150); return () => clearInterval(id) }, [ham])
  useEffect(() => { if (!spila) return; return bida(() => { if (k < EF[e].s.length - 1) setK(k + 1); else setSpila(false) }, 6000) }, [spila, k, e])
  useEffect(() => { nullaBth(); nullaSyra('edl') }, [])
  const skipta = (h: Ham) => { setHam(h); kyn.nulla(); setA('ekkert'); nullaBth(); setS('edl'); nullaSyra('edl'); Object.assign(SY, { co2: 40, hco3: 24, vent: 1, ph: 7.4, saga: [] }); setTaug(true); setHorm(true); setLungu(true); setNyru(true); setFlokkar(false); setE(0); setK(0); setSpila(false); setR(null) }
  const kyn = useKynning(KYN, { n: 'Líkaminn heldur sér stöðugum', texti: <><Mal>Frumurnar þrífast aðeins ef hiti, sýrustig, þrýstingur og næring í vökvanum í kringum þær haldast nær óbreytt. Þegar eitthvað fer úr skorðum finna nemar það, og svarið snýr breytingunni við. Það heitir neikvæð afturvirkni. <H b="Gu 4, 7, 8" /></Mal><Mal>Bregðist það þarf ekki mikið til. Fari sýrustigið um 0,5 frá 7,4 er það banvænt, og fari hitinn um 7 °C yfir það eðlilega hitar líkaminn sig æ meira þar til frumurnar skemmast. <H b="Gu 7" /></Mal></> })
  const strengur = (l: string[], nu: number, f: (n: number) => void) => <ol className="leidarkort">{l.map((x, n) => <li key={x} className={n < nu ? 'rautt' : 'skipti'}><button type="button" aria-pressed={n === nu} onClick={() => f(n)}>{x}</button></li>)}</ol>
  const nafnTakki = <button type="button" aria-pressed={sja} onClick={() => setSja(!sja)}>Sýna nöfn</button>
  const lif = useMemo(() => ({ ...HVILD, ...EF[e].s[R ? Math.max(0, R.n - 1) : k].p }), [e, k, R?.n])

  let blad: ReactNode, sena: ReactNode, nidri: ReactNode = null, lyk: string = ham
  if (ham === 'heild') { lyk = kyn.lykill; blad = kyn.blad; sena = <Bolur hlutar={KYN} valid={kyn.valid} onVelja={kyn.smella} sest={kyn.sest} /> }
  else if (ham === 'bth') {
    const A = ATVIK.find((x) => x.id === a)!, n = a === 'ekkert' ? -1 : bthSkref(), o = ofBth(), slokkt = (i: number) => (i < 2 || a === 'standa' ? !taug : !horm)
    const ef = a === 'ekkert' ? null : !taug ? AN_TAUGA[a] : !horm ? AN_HORMONA[a] : null
    lyk += a + flokkar + taug + horm; nidri = strengur(ATVIK.map((x) => x.n), ATVIK.indexOf(A), (i) => { setA(ATVIK[i].id); nullaBth(ATVIK[i].id); setFlokkar(false); setTaug(true); setHorm(true) })
    sena = <BthSena a={a} skref={n} taug={taug} horm={horm} nofn={sja} />
    blad = <><h2>{ef ? (!taug ? 'Hvað ef taugarnar svara ekki?' : 'Hvað ef hormónin vantar?') : A.n}</h2>{a === 'ekkert' && <p className="undirtitill">{A.h}</p>}{!flokkar && <Mal>{ef ? ef[0] : A.x} <H b={ef ? ef[1] : A.b} /></Mal>}
      <div className="maelar thett"><div><span>Þrýstingur</span><b>{o.slag}/{o.than}</b></div><div><span>Púls</span><b>{Math.round(BTH.hr)}</b></div><div><span>Blóð</span><b>{komma(5 * BTH.V)} L</b></div></div>
      <div className="takkar">{a === 'ekkert' ? <button type="button" aria-pressed={flokkar} onClick={() => setFlokkar(!flokkar)}>Háþrýstingur</button> : <><button type="button" className="adal" onClick={() => nullaBth(a)}>Aftur</button>{horm && <button type="button" onClick={() => { setTaug(!taug); nullaBth(a) }}>{taug ? 'Hvað ef taugarnar svara ekki?' : 'Láta taugarnar svara'}</button>}{a !== 'standa' && taug && <button type="button" onClick={() => { setHorm(!horm); nullaBth(a) }}>{horm ? 'Hvað ef hormónin vantar?' : 'Fá hormónin aftur'}</button>}</>}{a === 'ekkert' && nafnTakki}</div>
      {!flokkar && <Ferill nafn="Slagbilsþrýstingur" saga={() => BTH.saga} as={[60, 145]} bil={[95, 120]} />}
      {A.s.length > 0 ? <Mal sem="ol" className="radir">{A.s.map((x, i) => <li key={x} style={slokkt(i) ? { opacity: 0.35, textDecoration: 'line-through' } : undefined} className={slokkt(i) ? '' : n === i ? 'nu' : n === -1 || i < n ? 'buid' : ''}>{x}</li>)}</Mal> : flokkar && <><div className="maelar blodmaelir">{HATH.map(([x, y]) => <div key={x}><span>{x}</span><b>{y}</b></div>)}</div><Mal className="smatt">Langvinnur háþrýstingur veldur ofálagi á hjartað og skemmir æðar í heila og nýrum löngu áður en einkenni koma fram. Mörkin eru úr evrópskum leiðbeiningum frá 2024 og stigin tvö úr Tortora. Tortora setur forstig við 80 í neðri tölu, ekki 70. <H b="Gu 218; 399" r={['mccarthy25']} /></Mal></>}
      {a === 'ekkert' && !flokkar && <Mal className="smatt">Veldu röskun hér fyrir neðan. Þetta er einfölduð hermun og tíminn er þjappaður.</Mal>}</>
  } else if (ham === 'syra') {
    const A = SYRA.find((x) => x.id === s)!, ph = SY.ph, st = ph < 7.35 ? 'Súrnun. Hún slævir taugakerfið.' : ph > 7.45 ? 'Lýting. Hún oförvar taugar og getur valdið krömpum.' : 'Sýrustigið er innan eðlilegra marka.'
    const ef = !lungu ? AN_LUNGNA[s] : !nyru ? AN_NYRNA[s] : undefined
    lyk += `${s}${lungu}${nyru}`; nidri = strengur(SYRA.map((x) => x.n), SYRA.indexOf(A), (i) => { setS(SYRA[i].id); nullaSyra(SYRA[i].id); setLungu(true); setNyru(true) }); sena = <SyruSena />
    blad = <><h2>{ef ? (!lungu ? 'Hvað ef öndunin svarar ekki?' : 'Hvað ef nýrun svara ekki?') : A.n}</h2>{!ef && <p className="undirtitill">{A.h}</p>}<Mal>{ef ? ef[0] : A.x} <H b={ef ? ef[1] : A.b} /></Mal>
      <div className="maelar thett"><div><span>pH</span><b>{komma(ph, 2)}</b></div><div><span>Öndun</span><b>{Math.round(SY.vent * 100)}%</b></div><div><span>CO₂</span><b>{Math.round(SY.co2 * 2.5)}%</b></div><div><span>HCO₃⁻</span><b>{Math.round((SY.hco3 / 24) * 100)}%</b></div></div>
      <Ferill nafn="pH" saga={() => SY.saga} as={[7, 7.8]} bil={[7.35, 7.45]} />
      <p className={`domur ${ph >= 7.35 && ph <= 7.45 ? 'rett' : 'rangt'}`}>{s === 'halda' && SY.sprakk ? 'Öndunarstöðin tók völdin og þú andaðir.' : st}</p>
      <div className="takkar">{s !== 'edl' && <button type="button" className="adal" onClick={() => nullaSyra(s)}>Aftur</button>}{AN_LUNGNA[s] && nyru && <button type="button" onClick={() => { setLungu(!lungu); nullaSyra(s) }}>{lungu ? 'Hvað ef öndunin svarar ekki?' : 'Láta öndunina svara'}</button>}{AN_NYRNA[s] && lungu && <button type="button" onClick={() => { setNyru(!nyru); nullaSyra(s) }}>{nyru ? 'Hvað ef nýrun svara ekki?' : 'Láta nýrun svara'}</button>}</div>
      {(s === 'halda' || s === 'hlaup' || s === 'keton') && <Mal className="smatt">Súrt umhverfi dregur úr virkni örvandi viðtaka og jónaganga á taugafrumum. Fari pH niður fyrir 7,0 fellur fólk yfirleitt í dá. <H b="Gu 557" r={['ziemann08']} /></Mal>}
      {(s === 'ofondun' || s === 'uppkost') && <Mal className="smatt">Í lýtingu binst meira af kalsíum próteinum í blóðinu og minna er laust. Þá hleypa taugarnar natríum of auðveldlega inn, senda boð af minnsta tilefni og vöðvarnir geta krampað. <H b="Gu 367, 956" /></Mal>}
      {s === 'edl' && <Mal className="smatt">Veldu röskun hér fyrir neðan. Þetta er einfölduð hermun og tíminn er þjappaður.</Mal>}</>
  } else if (ham === 'ef') {
    const E = EF[e], S = E.s[k]
    nidri = strengur(EF.map((x) => x.n), e, (i) => { setE(i); setK(0); setSpila(false); setR(null) })
    if (R) {
      const buid = R.n >= E.s.length, sk = R.n ? E.s[R.n - 1] : null; lyk += `r${R.n}`
      sena = <KerfaSena lif={() => lif} lysa={sk?.lysa ?? []} straumar={sk?.str} nofn={sja} />
      blad = <><p className="talning">{R.n} / {E.s.length}</p><h2>{buid ? (R.villur ? 'Röðin er komin' : 'Allt rétt') : `${E.n}: hvað er næst?`}</h2>{R.n > 0 && <ol className="radir">{E.s.slice(0, R.n).map((x) => <li key={x.h} className="buid">{x.h}</li>)}</ol>}
        {buid ? <Mal>{R.villur ? `Þú giskaðir ${R.villur === 1 ? 'einu sinni' : `${R.villur} sinnum`} rangt.` : 'Þú raðaðir skrefunum í rétta röð í fyrstu tilraun.'}</Mal> : <div className="valkostir">{R.r.filter((x) => x >= R.n).map((x) => <button key={x} type="button" className={R.rangt === x ? 'svar-rangt' : ''} onClick={() => setR(x === R.n ? { ...R, n: R.n + 1, rangt: null } : { ...R, villur: R.villur + (R.rangt === x ? 0 : 1), rangt: x })}>{E.s[x].h}</button>)}</div>}
        <div className="takkar">{buid && <button type="button" className="adal" onClick={() => setR({ r: stokka(E.s.length), n: 0, villur: 0, rangt: null })}>Aftur</button>}<button type="button" onClick={() => setR(null)}>Hætta</button></div></>
    } else {
      lyk += `${e}${k}`; sena = <KerfaSena lif={() => lif} lysa={S.lysa} straumar={S.str} nofn={sja} />
      const teg = [...new Set(S.str?.map((x) => x[2]))]
      blad = <><p className="talning">{E.h}, skref {k + 1} af {E.s.length}</p><h2>{S.h}</h2><Mal>{S.x} <H b={S.b} /></Mal>
        {teg.length > 0 && <Mal className="smatt">{teg.map((t) => <span key={t} style={{ marginRight: 14 }}><i style={{ display: 'inline-block', width: 10, height: 10, borderRadius: 9, background: LITIR[t], marginRight: 6 }} />{TEG[t]}</span>)}</Mal>}
        <div className="takkar"><button type="button" disabled={k === 0} onClick={() => { setSpila(false); setK(k - 1) }}>Til baka</button><button type="button" className="adal" onClick={() => { setSpila(false); setK(k < E.s.length - 1 ? k + 1 : 0) }}>{k < E.s.length - 1 ? 'Næsta skref' : 'Frá byrjun'}</button></div>
        <div className="takkar"><button type="button" aria-pressed={spila} onClick={() => { if (!spila && k === E.s.length - 1) setK(0); setSpila(!spila) }}>{spila ? 'Stöðva' : 'Spila allt'}</button><button type="button" onClick={() => { setSpila(false); setR({ r: stokka(E.s.length), n: 0, villur: 0, rangt: null }) }}>Raðaðu skrefunum</button>{nafnTakki}</div></>
    }
  } else { blad = <Prof spurningar={SPURN} />; sena = <KerfaSena lif={() => HVILD} lysa={['hjarta', 'nyru', 'lungu', 'heili']} nofn={false} /> }
  return (
    <Leiksvid titill="Jafnvægið" heim={heim} ham={ham} hamir={[['heild', 'Jafnvægið'], ['bth', 'Blóðþrýstingur'], ['syra', 'Sýrustig'], ['ef', 'Hvað gerist ef?'], ['prof', 'Prófa mig']]} onHam={skipta} lykill={lyk} blad={blad} nidri={nidri}>
      <Strigi horn={HORN[ham]} hlidrun={0.09} ljomi={0.35} min={3} max={48} lysing="Þrívíddarmynd af viðbrögðum líkamans"><Suspense fallback={null}><group key={ham}>{sena}</group></Suspense></Strigi>
    </Leiksvid>
  )
}
