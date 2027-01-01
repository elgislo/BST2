import { useEffect, useState } from 'react'
import { ALLIR, domur, FT, KYN, LEIT, LETUR, LOG, SK, SO, STX, SYNI, TRF } from '../blodid/Blodid'
import { Aettartre, Blodgjof, FR, Skilvinda, ST, STMORK, Storknun, type FrumuId, type Lag, type Truflun } from '../blodid/Senur'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import type { Straumur } from '../svid/Agnahjupur'
import { hr } from '../svid/hradi'
import type { Horn } from '../svid/Leiksvid'
import { litill, stokka, stutt } from './hjalp'
import type { Grunnur, Spjald as Sp, Syn } from './Kaflasimi'

/** Spjöldin í Blóðinu fyrir síma. */
export interface Stada extends Grunnur { k: number; lag: string; /** Giskað á skref 1 til 3. */ spa: number; buid: boolean; th: number; gj: number; reynt: number[]; rod: number[]; svar: string; stig: number }
export const TOMT: Stada = { a: '', n: 0, l: [], snert: false, k: 1, lag: '', spa: 0, buid: false, th: 3, gj: -1, reynt: [], rod: [], svar: '', stig: 0 }
type Spjald = Sp<Stada>
type Set = (b: Partial<Stada>) => void
type Mynd = Omit<Syn, 't' | 'x' | 'meira'>
export const HLUTAR = ['Hvað er blóð?', 'Frumurnar', 'Blæðing stöðvast', 'Blóðflokkar']

const BLOD = '#ff5a5a'
/* Glasið */
const glas = (hct: number, k: number, lag: string, set: Set): Mynd => ({ sena: 'glas', svif: 0.7, horn: SK, max: 40, ljomi: 0.3, mynd: <Skilvinda hct={hct} keyrsla={k} valid={(lag || null) as Lag | null} onVelja={(l) => set({ lag: lag === l ? '' : l })} /> })
const LAGUM = (l: Lag) => { const x = LOG[l]; return <><Mal><b>{x.h}.</b> {x.t} <H b={x.b} r={x.r} /></Mal>{x.m && <div className="maelistikur">{x.m.map(([n, p, c]) => <div key={n}><span>{n}, {String(p).replace('.', ',')}%</span><i className="an-striks"><u style={{ width: `${p}%`, background: c }} /></i></div>)}</div>}</> }
const KYNUM = (id: string) => { const h = KYN.find((x) => x.id === id)!; return <Mal><b>{h.n}</b> <i>{h.la}</i>. {h.x} <H b={h.b} /></Mal> }
const SYNIX: Record<string, string> = { heil: 'Nær allur neðri hlutinn er rauð blóðkorn, um 40 til 45% af blóðinu.', leysi: 'Rauðu kornin eru of fá. Hjartað dælir hraðar til að vefirnir fái nóg súrefni.', epo: 'Rauðu kornin eru of mörg. Blóðið verður seigt, rennur hægt og getur stíflað háræðar.', thurr: 'Kornin eru jafn mörg en vökvinn minni. Þess vegna stækkar hlutur þeirra.' }

/* Ættartréð */
/** Allt tréð á breiddina. */
const HEILT: Horn = { fra: [0.65, 1, 31], a: [0.65, 0.8, 0] }, GJOF: Horn = { fra: [0, 0.9, 18], a: [0, 0.6, 0] }
const TH: Record<string, Horn> = { mergur: { fra: [-3.7, 0.6, 13.4], a: [-3.7, 0.1, 0] }, hvit: { fra: [0, 0.2, 16.4], a: [0, -0.3, 0] }, eitil: { fra: [5.1, 0.4, 13.4], a: [5.1, 0, 0] } }
const FRUMUX: Record<FrumuId, string> = {
  stofn: 'Situr í beinmergnum. Allar blóðfrumur líkamans eiga uppruna sinn í henni.', myeloid: 'Af henni koma rauð blóðkorn, blóðflögur, kornfrumur og einkirningar.', lymphoid: 'Af henni koma B-, T- og NK-frumur.',
  raud: 'Sveigjanleg skífa full af blóðrauða. Enginn kjarni, svo meira pláss er fyrir súrefni.', flogur: 'Frumubrot sem límast við rofinn æðavegg og mynda tappa.', neutro: 'Kemur fyrst út úr æðunum þegar bakteríur ráðast inn og gleypir þær.', eosino: 'Festist við sníkjuorma og eyðir þeim. Safnast líka í vefi í ofnæmi.', baso: 'Losar histamín og heparín sem magna ofnæmisbólgu.', mono: 'Verður að stórætu þegar hann fer inn í vef. Hún étur sýkla og frumurusl.',
  b: 'Þroskast í beinmerg. Verður plasmafruma sem framleiðir mótefni.', t: 'Þroskast í hóstarkirtli og ræðst gegn sýktum frumum.', nk: 'Drepur sýktar frumur og æxlisfrumur áður en sérhæfða ónæmið tekur við.',
}
const FrumuUm = ({ f }: { f: FrumuId }) => <><Mal><b>{FR[f].n}.</b> {FT[f].t} <H b={FT[f].b} r={FT[f].r} /></Mal>{FT[f].f && <Mal className="smatt">{FT[f].f}</Mal>}</>
const fjolskylda = (id: string, n: string, t: string, x: string, fr: FrumuId[], horn: Horn): Spjald => ({ id, h: 1, n, f: (s, set) => { const f = fr.find((y) => y === s.a); return { t: f ? FR[f].n : t, x: f ? FRUMUX[f] : x, sena: 'tre', horn, maela: false, max: 50, ljomi: 0.35, straumar: [], mynd: <Aettartre valid={f ?? null} nofn bent={null} onVelja={(y) => { if (fr.includes(y)) set({ a: y === s.a ? '' : y }) }} />, val: fr.map((y) => [y, HEITI[y] ?? FR[y].n]), meira: <>{(f ? [f] : fr).map((y) => <FrumuUm key={y} f={y} />)}</> } } })
const HEITI: Partial<Record<FrumuId, string>> = { raud: 'Rauð korn', flogur: 'Flögur', b: 'B-fruma', t: 'T-fruma' }
const nyLeit = (): Partial<Stada> => ({ rod: stokka(LEIT.map((_, i) => i)), n: 0, svar: '', stig: 0 })

/* Storknunin */
function Stjorn({ fra, til, n }: { fra: number; til: number; /** Spila í n-ta sinn. */ n: number }) {
  useEffect(() => { ST.leyst = 0; if (!fra && !til) { ST.t = -1; ST.tap = 0; return } if (fra <= 1) ST.tap = 0; ST.t = fra ? STMORK[fra] : -1; ST.stopp = ST.t; if (!n) return; if (til > 4) { ST.t = 14.5; ST.leyst = 0.001 } else { ST.t = STMORK[til - 1]; ST.stopp = STMORK[til] } }, [fra, til, n])
  useEffect(() => { let id = 0; const f = () => { if (ST.leyst > 0 && ST.leyst < 1) ST.leyst = Math.min(1, ST.leyst + 0.006 * hr()); id = requestAnimationFrame(f) }; f(); return () => cancelAnimationFrame(id) }, [])
  return null
}
function Blodtap() {
  const [v, setV] = useState(0)
  useEffect(() => { const id = setInterval(() => setV(Math.min(100, ST.tap * 13)), 120); return () => clearInterval(id) }, [])
  return <p className="n-magn"><span>Blóðtap</span><i><u style={{ width: `${v}%` }} /></i></p>
}
const RENNSLI: Straumur[] = [{ p: [[-8, 0, 0], [0, 0.2, 0], [8, 0, 0]], beint: true, litur: BLOD, d: 1.1, hradi: 0.1, hluti: 1.2, gegn: 0.45 }]
const LEKI: Straumur[] = [...RENNSLI, { p: [[-2, 0, 0, 1.4], [0, -1.4, 0.2, 0.7], [0.1, -3.4, 0.3, 1.2], [0.2, -6, 0.4, 2]], litur: BLOD, d: 0.5, hradi: 0.4, hluti: 0.9, gegn: 0.6 }]
const aed = (tr: Truflun, stjorn: React.ReactNode, lekur: boolean): Mynd => ({ sena: 'aed', horn: SO, maela: false, ljomi: 0.3, straumar: lekur ? LEKI : RENNSLI, mynd: <><Storknun tr={tr} />{stjorn}</>, inn: <div className="n-rit"><Blodtap /></div> })
const STOX: [string, string, string, string][] = [
  ['Slétt æðaþelið hrindir blóðflögum frá sér, svo blóðið helst fljótandi. Skerðu í æðina.', 'Skera í æðina', 'Æðin rofnar', 'Blóð streymir út um rofið og kollagenið undir verður bert.'],
  ['Æðin lekur. Fyrst svarar hún sjálf.', 'Láta æðina svara', 'Æðasamdráttur', 'Slétti vöðvinn í veggnum dregst strax saman. Það dregur úr blóðtapi á meðan næstu skref taka við.'],
  ['Kollagenið í sárinu er bert. Blóðflögurnar festast við það.', 'Hleypa blóðflögunum að', 'Blóðflögutappi', 'Flögurnar bólgna út og losa efni sem kalla á fleiri flögur.'],
  ['Tappinn er laus í sér. Hann þarf net til að halda.', 'Styrkja tappann', 'Storknun', 'Þrombín breytir fíbrínógeni í þræði sem fléttast í sterkt net. Þá stöðvast blæðingin.'],
  ['Sárið er gróið en tappinn situr enn í æðinni.', 'Leysa tappann upp', 'Tappinn leysist upp', 'Ensímið plasmín meltir fíbrínnetið og opnar æðina á ný.'],
]
const STOH = ['Heil æð', 'Æðin dregst saman', 'Flögurnar mynda tappa', 'Netið styrkir tappann', 'Tappinn leysist upp']
const storkna = (i: number): Spjald => ({ id: `storknun-${i + 1}`, h: 2, n: STOH[i], f: (s, set) => { const g = s.a === 'gert', [x0, takki, t1, x1] = STOX[i]; return { t: g ? t1 : i ? STOH[i] : 'Hvernig stöðvast blæðing?', x: g ? x1 : x0, ...aed('engin', <Stjorn fra={i} til={i + 1} n={g ? s.n : 0} />, g ? i < 3 : i > 0 && i < 4),
  takki: g ? ['Sjá aftur', () => set({ n: s.n + 1 })] : [takki, () => set({ a: 'gert', n: 1 })], meira: <>{i === 0 && <Mal>{STX[0][1].replace(' Skerðu í hana.', '')} <H b={STX[0][2]} /></Mal>}<Mal>{STX[i + 1][1]} {i === 3 && 'Þá stöðvast blæðingin. Blóðflögurnar toga þræðina saman og loka sárinu betur. '}<H b={i === 3 ? 'Gu 453, 454' : STX[i + 1][2]} /></Mal></> } } })

function Fylgjast({ set }: { set: Set }) { useEffect(() => { const id = setInterval(() => set({ buid: ST.t > 14 }), 250); return () => clearInterval(id) }, []); return null }
const TRX: Record<Exclude<Truflun, 'engin'>, string> = { aspirin: 'Flögurnar mynda ekki þromboxan A₂ og kekkjast síður. Tappinn verður veikari.', warfarin: 'Lifrin nær ekki að virkja storkuþættina og fíbrínnetið myndast illa.', dreyrasyki: 'Þetta er dreyrasýki. Tappinn myndast en netið yfir honum ekki.' }
const truflun = (tr: Exclude<Truflun, 'engin'>, n: string): Spjald => ({ id: tr, h: 2, n, f: (s, set) => { const T = TRF[tr]; return {
  t: !s.spa ? T.n : !s.buid ? 'Fylgstu með sárinu' : s.spa === T.s ? 'Rétt spá' : `Það var skref ${T.s} sem brást`, x: !s.spa ? 'Giskaðu fyrst. Hvaða skref bregst? Svo er skorið í æðina.' : !s.buid ? 'Fyrst dregst æðin saman, svo kemur tappinn og loks netið.' : TRX[tr],
  ...aed(tr, <><Skera n={s.n} /><Fylgjast set={set} /></>, !!s.spa), ...(s.spa ? { takki: ['Skera aftur', () => set({ n: s.n + 1, buid: false })] as [string, () => void] } : { rofar: ['Æðasamdráttur', 'Blóðflögutappi', 'Storknun'].map((x, i): [string, boolean, () => void] => [x, false, () => set({ spa: i + 1, n: 1 })]) }),
  meira: s.spa ? <><Mal>{T.x} <H b={T.b} /></Mal><Mal className="smatt"><b>Þegar ekkert truflar.</b> {TRF.engin.x} <H b={TRF.engin.b} /></Mal></> : <Mal>Skrefin þrjú eru æðasamdráttur, blóðflögutappi og storknun. Giskaðu á það sem bregst.</Mal> } } })
function Skera({ n }: { n: number }) { useEffect(() => { ST.leyst = 0; ST.tap = 0; if (n) { ST.t = 0; ST.stopp = 99 } else ST.t = -1 }, [n]); return null }

/* Blóðflokkar */
const LYKILL = <ul className="n-lykill">{([['#ffc45a', 'A-vaki'], ['#7fd0ff', 'B-vaki'], ['#b8f07a', 'Rh-vaki'], ['#ff9a3a', 'Anti-A'], ['#4a9fff', 'Anti-B']] as const).map(([c, n]) => <li key={n}><i style={{ background: c }} />{n}</li>)}</ul>

export const SPJOLD: Spjald[] = [
  { id: 'blodid', h: 0, n: 'Blóðið', f: (s, set) => { const h = KYN.find((x) => x.id === s.lag); return { t: h ? h.n : 'Vökvi með frumum', x: h ? stutt(h.x) : 'Glasinu hefur verið snúið hratt. Þá sökkva þyngstu frumurnar til botns. Ýttu á lag í glasinu.', ...glas(0.45, 0, s.lag, set), visa: 'Ýttu á lag í glasinu',
    meira: <>{h ? KYNUM(h.id) : <><Mal>Það flytur súrefni og næringu til frumnanna og úrgang frá þeim. Það ver líka gegn sýklum, jafnar hitann í líkamanum og lokar sárum þegar það storknar. <H b="333" /></Mal><Mal>Hér er blóð í glasi sem hefur verið snúið hratt. Þá sökkva þyngstu frumurnar til botns og sést úr hverju það er. <H b="Gu 413" /></Mal>{KYN.map((x) => <div key={x.id}>{KYNUM(x.id)}</div>)}</>}</> } } },
  { id: 'skilvinda', h: 0, n: 'Skilvindan', f: (s, set) => { const l = (s.lag || null) as Lag | null; return { t: l ? LOG[l].h : 'Hve mikið er rautt?', x: l ? (l === 'vokvi' ? 'Vatn er 91,5% vökvans. Próteinin halda honum inni í æðunum og mynda storkunetið.' : l === 'hvit' ? 'Þunnt ljóst lag. Rauðkornin eru miklu fleiri.' : stutt(LOG[l].t)) : 'Settu blóðið af stað og sjáðu það skiljast í þrjú lög. Hlutur rauðu kornanna heitir blóðkornaskil.', ...glas(0.45, s.k, s.lag, set), takki: ['Setja í skilvindu', () => set({ k: s.k + 1, lag: '' })],
    meira: l ? LAGUM(l) : <><Mal>Blóð er sett í skilvindu til að sjá hve mikið er af rauðum blóðkornum. Hlutfallið sýnir fljótt hvort þau eru of fá eða of mörg. <H b="Gu 413" /></Mal>{(['vokvi', 'hvit', 'raud'] as Lag[]).map((x) => <div key={x}>{LAGUM(x)}</div>)}</> } } },
  { id: 'synin', h: 0, n: 'Fjögur sýni', fra: { a: 'heil' }, f: (s, set) => { const y = SYNI[s.a] ?? SYNI.heil; return { t: `${y.n}: ${Math.round(y.h * 100)}% rauð korn`, x: SYNIX[s.a] ?? SYNIX.heil, ...glas(y.h, s.n + 1, '', set), val: Object.entries(SYNI).map(([k, x]) => [k, x.n]), meira: <>{Object.values(SYNI).map((x) => <Mal key={x.n}><b>{x.n}, {Math.round(x.h * 100)}%.</b> {x.t} <H b={x.b} /></Mal>)}</> } } },
  { id: 'stofnfruman', h: 1, n: 'Stofnfruman', f: (s, set) => { const f = (['stofn', 'myeloid', 'lymphoid'] as FrumuId[]).find((y) => y === s.a); return { t: f ? FR[f].n : 'Allar frá einni stofnfrumu', x: f ? FRUMUX[f] : 'Blóðfrumur lifa ekki að eilífu. Mergurinn býr stöðugt til nýjar úr einni gerð stofnfrumna.', sena: 'tre', horn: HEILT, maela: false, max: 50, ljomi: 0.35, straumar: [], mynd: <Aettartre valid={f ?? null} nofn={false} bent={null} onVelja={(y) => set({ a: y === s.a ? '' : y })} />, val: [['stofn', 'Stofn'], ['myeloid', 'Mergur'], ['lymphoid', 'Eitlar']],
    meira: <><Mal>Blóðfrumur lifa ekki að eilífu, svo mergurinn býr stöðugt til nýjar úr einni gerð stofnfrumna. <H b="Gu 414; Ja 3" /></Mal>{(['stofn', 'myeloid', 'lymphoid'] as FrumuId[]).map((y) => <FrumuUm key={y} f={y} />)}</> } } },
  fjolskylda('korn-og-flogur', 'Rauð korn og flögur', 'Hvorugt hefur kjarna', 'Rauðu kornin flytja súrefni og flögurnar loka sárum. Veldu aðra hvora frumuna.', ['raud', 'flogur'], TH.mergur),
  fjolskylda('atfrumur', 'Kornfrumur og einkirningar', 'Þær ráðast á sýkla', 'Þær verða til í mergnum og fara út í vefina þar sem þeirra er þörf. Veldu frumu.', ['neutro', 'eosino', 'baso', 'mono'], TH.hvit),
  fjolskylda('eitilfrumur', 'Eitilfrumurnar', 'Þrjár gerðir eitilfrumna', 'Þær eru um 30% hvítra blóðkorna. Veldu frumu.', ['b', 't', 'nk'], TH.eitil),
  { id: 'finna', h: 1, n: 'Finndu frumuna', fra: nyLeit, f: (s, set) => { const q = LEIT[s.rod[s.n]], buid = !q, r = q?.s[0], ok = !!q && q.s.includes(s.svar as FrumuId), synt = ok || s.svar === '-'
    return { t: buid ? 'Allar frumurnar fundnar' : synt ? (ok ? `Rétt, ${litill(FR[r!].n)}` : `Svarið er ${litill(FR[r!].n)}`) : q!.q, x: buid ? `${s.stig} af ${LEIT.length} rétt í fyrstu tilraun.` : synt ? FRUMUX[r!] : s.svar ? `Þetta er ${litill(FR[s.svar as FrumuId].n)}. Reyndu aftur.` : `Spurning ${s.n + 1} af ${LEIT.length}. Ýttu á rétta frumu.`,
      sena: 'tre', horn: HEILT, maela: false, max: 50, ljomi: 0.35, straumar: [], mynd: <Aettartre valid={null} nofn={false} bent={synt ? r! : null} onVelja={(y) => { if (q && !synt) set({ svar: y, stig: s.stig + (!s.svar && q.s.includes(y) ? 1 : 0) }) }} />,
      takki: buid ? ['Byrja aftur', () => set(nyLeit())] : synt ? ['Næsta', () => set({ n: s.n + 1, svar: '' })] : ['Sýna svarið', () => set({ svar: '-' })], meira: synt && r ? <FrumuUm f={r} /> : <Mal>Ýttu á frumuna í trénu sem svarar spurningunni. Svarið lýsist upp.</Mal> } } },
  ...[0, 1, 2, 3, 4].map(storkna),
  truflun('aspirin', 'Aspirín í blóðinu'), truflun('warfarin', 'Warfarín í blóðinu'), truflun('dreyrasyki', 'Storkuþátt vantar'),
  { id: 'blodgjof', h: 3, n: 'Hverjir mega gefa?', fra: () => ({ th: Math.floor(Math.random() * 6), gj: -1, reynt: [] }), f: (s, set) => { const TH = ALLIR[s.th], G = s.gj < 0 ? null : ALLIR[s.gj], D = G && domur(G, TH), alls = ALLIR.filter((g) => domur(g, TH).ok).length, fundnir = s.reynt.filter((i) => domur(ALLIR[i], TH).ok).length
    return { t: D ? (D.ok ? `${LETUR(G!)} má gefa` : `${LETUR(G!)} má ekki gefa`) : `Sjúklingur í flokki ${LETUR(TH)}`, x: D ? `${stutt(D.x, 120)} Fundnir: ${fundnir} af ${alls}.` : `Prófaðu gjafa. Passi mótefnin í sjúklingnum við kornin klumpast þau saman. Fundnir: ${fundnir} af ${alls}.`,
      sena: 'flokkar', horn: GJOF, maela: false, ljomi: 0.3, straumar: [], mynd: <Blodgjof gjafi={G} thegi={TH} keyrsla={`${s.th}-${s.k}`} />, inn: LYKILL, rofar: ALLIR.map((g, i): [string, boolean, () => void, ('rett' | 'rangt')?] => [LETUR(g), s.gj === i, () => set({ gj: i, k: s.k + 1, reynt: s.reynt.includes(i) ? s.reynt : [...s.reynt, i] }), s.reynt.includes(i) ? (domur(g, TH).ok ? 'rett' : 'rangt') : undefined]),
      takki: ['Nýr sjúklingur', () => { let n = s.th; while (n === s.th) n = Math.floor(Math.random() * 8); set({ th: n, gj: -1, reynt: [] }) }],
      meira: <>{D && <Mal><b>{LETUR(G!)} til {LETUR(TH)}.</b> {D.x} <H b={D.b} /></Mal>}<Mal>Fái sjúklingur rangan flokk klumpast gjafakornin saman og springa, og það getur dregið fólk til dauða. Þess vegna mega mótefnin í blóði sjúklingsins ekki passa við vakana á gjafakornunum. <H b="Gu 445, 446" /></Mal></> } } },
]
