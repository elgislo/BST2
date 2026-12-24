import { Suspense, useEffect, useState, type ReactNode } from 'react'
import { H } from '../components/Smatt'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof, type Spurn } from '../svid/Prof'
import { Aexli, Hivferill, HIVSTOPP, Hivtimi, Lungnavefur, type Hivlyf, type Hogg, type Lunga } from './Senur'
import { Innras, Mastfruma, Tenging, Veiran, Vidbragd } from './Vorn'

type Ham = 'krabbi' | 'hiv' | 'lunga' | 'covid' | 'ofnaemi' | 'prof'
interface Skref { t: string; h: string; x: string; b?: string; r?: string[] }
const KR: Skref[] = [
  { t: 'Heilbrigt', h: 'Heilbrigð þekja', x: 'Frumurnar skipta sér aðeins þegar þörf er á nýjum. Grunnhimnan skilur þær frá vefnum fyrir neðan. Veldu áreiti sem getur valdið stökkbreytingu.', b: '62' },
  { t: 'Stökkbreyting', h: 'Fyrsta stökkbreytingin', x: 'Gen sem stýrir vexti skaddast. Frumfrumgen getur orðið að æxlisgeni og þá skiptir fruman sér of oft.', b: '62, 63' },
  { t: 'Kirtilæxli', h: 'Góðkynja æxli', x: 'Frumurnar hrannast upp en halda sig réttum megin við grunnhimnuna. Góðkynja æxli dreifir sér ekki.', b: '62, 63' },
  { t: 'Krabbamein', h: 'Illkynja æxli', x: 'Fleiri stökkbreytingar bætast við. Nú ryðjast frumurnar í gegnum grunnhimnuna og inn í vefinn.', b: '62, 63' },
  { t: 'Nýjar æðar', h: 'Æxlið pantar blóð', x: 'Æxlið losar æðavaxtarþætti (TAF). Nýjar æðar vaxa að því með súrefni og næringu. Þetta heitir æðanýmyndun.', b: '62' },
  { t: 'Meinvörp', h: 'Meinvörp', x: 'Frumur losna, fara með blóði eða vessa og setjast að annars staðar í líkamanum. Þar vex nýtt æxli.', b: '62' },
]
const HOGG: Record<Hogg, [string, string]> = { tjara: ['Tóbakstjara', 'Kolvetnissambönd í tjöru eru krabbameinsvaldar.'], utfjolu: ['Útfjólublátt ljós', 'Útfjólublá geislun í sólarljósi er krabbameinsvaldur.'], hpv: ['HPV-veira', 'HPV lætur frumuna eyða próteini sem heldur aftur af frumuskiptingu. Veiran veldur nær öllu leghálskrabbameini.'] }
const HV: Skref[] = [
  { t: 'Bindst', h: 'HIV finnur hjálpar-T-frumu', x: 'Veiran er með RNA í próteinhylki og fituhjúp utan um. Prótein í hjúpnum bindast viðtakanum CD4 og öðrum viðtaka til.', b: '424', r: ['xiao'] },
  { t: 'Kemst inn', h: 'Hylkið fer inn', x: 'Hjúpurinn rennur saman við frumuhimnuna og hylkið með RNA losnar inn í frumuna.', r: ['xiao'] },
  { t: 'RNA í DNA', h: 'Víxlriti skrifar aftur á bak', x: 'Ensímið víxlriti gerir DNA-afrit af RNA veirunnar.', b: '424' },
  { t: 'Innlimun', h: 'Veiran felur sig í genunum', x: 'Innlimunarensím skeytir DNA veirunnar inn í DNA frumunnar.', b: '424' },
  { t: 'Framleiðsla', h: 'Fruman smíðar veirur', x: 'Fruman notar eigin tæki til að gera RNA og prótein veirunnar.', b: '424' },
  { t: 'Samsetning', h: 'Próteasi klippir', x: 'Próteasi klippir löngu próteinin í bita. Úr þeim verður hylki nýrrar veiru.', b: '425' },
  { t: 'Losun', h: 'Fruman deyr', x: 'Veirurnar losna svo ört að fruman rofnar. Yfir 10 milljarðar veira geta orðið til á dag.', b: '424' },
]
const HL: Record<Hivlyf, [string, string]> = { bakriti: ['Víxlritahemill', 'Víxlriti stoppar. Ekkert DNA verður til, svo veiran kemst ekki í genin.'], innlimun: ['Innlimunarhemill', 'DNA veirunnar kemst ekki inn í DNA frumunnar. Dæmi um lyf er raltegravír.'], protein: ['Próteasahemill', 'Próteinin eru ekki klippt. Hylkið verður ekki til og engin nýt veira kemur út.'] }
const LU: (Skref & { s: Lunga })[] = [
  { t: 'Heilbrigt', h: 'Heilbrigðar lungnablöðrur', x: 'Loftið er við þunnan vegginn. Súrefni flæðir beint í háræðarnar og blóðið verður skærrautt.', b: '437', s: { bakt: 0, veirur: 0, dauf: 0, vokvi: 0, bolga: 0 } },
  { t: 'Sýking', h: 'Bakteríur setjast að', x: 'Lungnabólga er sýking eða bólga í lungnablöðrunum. Algengasta orsökin er pneumókokkur. Eiturefni bakteríanna koma bólgunni af stað.', b: '451', s: { bakt: 0.8, veirur: 0, dauf: 0, vokvi: 0, bolga: 0.35 } },
  { t: 'Bólga', h: 'Ónæmiskerfið svarar', x: 'Æðarnar víkka og leka. Daufkyrningar skríða úr blóðinu og gleypa bakteríur.', b: '410, 411', s: { bakt: 0.9, veirur: 0, dauf: 0.9, vokvi: 0.22, bolga: 1 } },
  { t: 'Vökvi', h: 'Blöðrurnar fyllast', x: 'Vökvi og frumuleifar taka pláss loftsins. Súrefnið nær ekki til blóðsins og sjúklingurinn verður móður.', b: '451', s: { bakt: 0.7, veirur: 0, dauf: 1, vokvi: 0.78, bolga: 1 } },
  { t: 'Meðferð', h: 'Hvað hjálpar?', x: 'Veldu meðferð.', b: '451', s: { bakt: 0.7, veirur: 0, dauf: 1, vokvi: 0.78, bolga: 1 } },
]
const MED: Record<string, [string, string, Partial<Lunga>]> = {
  syklalyf: ['Sýklalyf', 'Þau drepa bakteríurnar. Þá hjaðnar bólgan og vökvinn hverfur smám saman. Þau virka ekki á veirur.', { bakt: 0, vokvi: 0.12, bolga: 0.2, dauf: 0.35 }],
  surefni: ['Súrefni', 'Meira súrefni í innöndunarloftinu nýtir betur þær blöðrur sem enn eru opnar. Sýkingin sjálf lagast ekki.', { vokvi: 0.72 }],
  vikkandi: ['Berkjuvíkkandi lyf', 'Þau opna loftvegina svo auðveldara verði að anda. Sýkingin sjálf lagast ekki.', { vokvi: 0.74 }],
  thjalfun: ['Sjúkraþjálfun og vökvi', 'Það hjálpar til við að losa slímið og hósta því upp.', { vokvi: 0.5 }],
}
const CO: Skref[] = [
  { t: 'Veiran', h: 'SARS-CoV-2', x: 'RNA-veira með fituhjúp. Úr honum standa gaddaprótein sem veiran notar til að komast inn í frumur.', r: ['jackson'] },
  { t: 'Festing', h: 'Gaddur mætir ACE2', x: 'Gaddapróteinið binst viðtakanum ACE2 á yfirborði frumunnar. Þetta eru raunverulegar byggingar próteinanna.', r: ['hoffmann', 'jackson'] },
  { t: 'Samruni', h: 'Inn í frumuna', x: 'Ensímið TMPRSS2 á frumunni klippir gaddinn. Þá rennur hjúpurinn saman við himnuna og RNA fer inn.', r: ['hoffmann', 'jackson'] },
  { t: 'Fjölgun', h: 'Fruman verður verksmiðja', x: 'Fruman þýðir RNA veirunnar í prótein og afritar það. Nýjar veirur losna og sýkja næstu frumur.', r: ['jackson'] },
  { t: 'Lungun', h: 'Alvarleg veikindi í lungum', x: 'Í krufningum 38 sjúklinga var algengt að sjá bjúg, glærhimnur innan á lungnablöðrum og blóðtappa í smáum æðum. Allt þetta truflar loftskiptin.', r: ['carsana'] },
]
const OF: Skref[] = [
  { t: 'Fyrsta snerting', h: 'Næming', x: 'Fólk með ofnæmi myndar IgE-mótefni gegn meinlausu efni. Mótefnin setjast á mastfrumur og basafrumur. Engin einkenni enn.', b: '425' },
  { t: 'Önnur snerting', h: 'Mastfruman losar', x: 'Ofnæmisvakinn binst IgE sem situr á frumunni. Fruman losar histamín, prostaglandín og fleiri efni.', b: '425' },
  { t: 'Viðbragð', h: 'Innan 2 til 30 mínútna', x: 'Æðar víkka og leka. Sléttir vöðvar í loftvegum dragast saman og slím eykst. Þú færð bólgu, nefrennsli og andþyngsli.', b: '425' },
  { t: 'Ofnæmislost', h: 'Ofnæmislost', x: 'Loftvegirnir þrengjast mikið. Æðavíkkun og vökvatap úr blóðinu valda losti. Þetta er lífshættulegt.', b: '425' },
  { t: 'Fjórar gerðir', h: 'Fjórar gerðir ofnæmis', x: '' },
]
const GERD: [string, string, string][] = [['I', 'Bráðaofnæmi. IgE á mastfrumum. Kemur á 2 til 30 mínútum.', 'Frjókorn, hnetur, vespustunga'], ['II', 'Frumudrepandi. Mótefni ráðast á eigin blóðfrumur eða vefi.', 'Röng blóðgjöf'], ['III', 'Mótefnafléttur. Vakar, mótefni og komplement setjast í vefi.', 'Iktsýki, gaukulbólga'], ['IV', 'Frumubundið og seint. T-frumur valda því á 12 til 72 tímum.', 'Berklapróf, eiturflétta (poison ivy)']]
const SPURN: Spurn[] = [
  { q: 'Hvað greinir illkynja æxli frá góðkynja?', o: ['Það ræðst inn í vefi og getur dreift sér', 'Það vex hraðar en 1 cm á ári', 'Það er alltaf úr þekjuvef', 'Það sést á yfirborði húðar'], x: 'Meinvörp eru hættulegasti eiginleiki illkynja æxla.', b: '62' },
  { q: 'Hvað gera æðavaxtarþættir (TAF)?', o: ['Örva nýmyndun æða að æxlinu', 'Drepa krabbameinsfrumur', 'Loka háræðum', 'Gera við DNA'], x: 'Án nýrra æða fær æxlið ekki næga næringu.', b: '62' },
  { q: 'Hvað er æxlisgen?', o: ['Gen sem getur breytt eðlilegri frumu í krabbameinsfrumu', 'Gen sem finnst bara í veirum', 'Gen sem drepur æxli', 'Gen fyrir mótefni'], x: 'Flest þeirra koma af frumfrumgenum sem stýra vexti.', b: '62, 63' },
  { q: 'Hvaða veira veldur nær öllu leghálskrabbameini?', o: ['HPV', 'HIV', 'Inflúensa', 'SARS-CoV-2'], x: 'Prótein veirunnar lætur frumuna eyða próteini sem hemur frumuskiptingu.', b: '63' },
  { q: 'Hvaða frumur skemmir HIV mest?', o: ['Hjálpar-T-frumur', 'Rauð blóðkorn', 'Plasmafrumur', 'Daufkyrninga'], x: 'Án þeirra lamast stór hluti ónæmissvarsins.', b: '424' },
  { q: 'Hvað gerir víxlriti?', o: ['Býr til DNA eftir RNA', 'Býr til RNA eftir DNA', 'Klippir prótein', 'Afritar prótein'], x: 'Þetta er öfugt við venjulega umritun.', b: '424' },
  { q: 'Hvenær telst HIV-sýking orðin að alnæmi?', o: ['Þegar hjálpar-T-frumur fara undir 200 í míkrólítra eða tækifærissýking kemur', 'Um leið og mótefni mælast', 'Þegar hiti fer yfir 39 °C', 'Eftir nákvæmlega 10 ár'], x: 'Það sem kemur fyrr ræður.', b: '424' },
  { q: 'Læknar HAART HIV?', o: ['Nei, veiran leynist áfram í eitilvef', 'Já, eftir eitt ár', 'Já, ef þrjú lyf eru tekin', 'Nei, meðferðin hefur engin áhrif'], x: 'Meðferðin fækkar veirum mikið og hjálpar-T-frumum fjölgar.', b: '425' },
  { q: 'Af hverju fellur súrefnisupptaka í lungnabólgu?', o: ['Vökvi fyllir lungnablöðrurnar', 'Þindin lamast', 'Rauð blóðkorn springa', 'Barkinn lokast'], x: 'Loftið kemst ekki að veggnum þar sem skiptin verða.', b: '451' },
  { q: 'Hver er algengasta orsök lungnabólgu?', o: ['Bakterían Streptococcus pneumoniae', 'Inflúensuveira', 'Sveppir', 'Ofnæmi'], x: 'Hún kallast pneumókokkur á íslensku.', b: '451' },
  { q: 'Hvaða viðtaka notar SARS-CoV-2?', o: ['ACE2', 'CD4', 'IgE', 'Insúlínviðtaka'], x: 'Gaddapróteinið binst ACE2.', r: ['hoffmann'] },
  { q: 'Hvað kennir mRNA-bóluefni gegn Covid-19 líkamanum að þekkja?', o: ['Gaddaprótein veirunnar', 'Allt RNA veirunnar', 'ACE2', 'Fituhjúpinn'], x: 'Frumurnar gera gaddapróteinið eftir uppskriftinni og ónæmiskerfið svarar því.', r: ['polack'] },
  { q: 'Hvar situr IgE í fólki með ofnæmi?', o: ['Á mastfrumum og basafrumum', 'Á rauðum blóðkornum', 'Í lungnablöðrum', 'Á T-frumum'], x: 'Næsta snerting við vakann lætur frumurnar losa histamín.', b: '425' },
  { q: 'Hvað gerir adrenalín í ofnæmislosti?', o: ['Víkkar loftvegi og styrkir hjartsláttinn', 'Eyðir IgE', 'Drepur mastfrumur', 'Lækkar blóðþrýsting'], x: 'Það er gefið strax með sprautu.', b: '425' },
  { q: 'Hvaða ofnæmi er seint og stýrt af T-frumum?', o: ['Gerð IV', 'Gerð I', 'Gerð II', 'Gerð III'], x: 'Berklapróf á húð er dæmi. Það er lesið eftir 12 til 72 tíma.', b: '425' },
]
const HORN: Record<string, Horn> = {
  krabbi: { fra: [1.6, 2.6, 15.5], a: [0.5, -0.8, 0] }, hiv: { fra: [0.4, 0, 17.5], a: [0.9, -0.75, 0] }, h2: { fra: [0.4, 1.3, 9], a: [0.75, 0.8, 0.3] }, h3: { fra: [2.6, -0.2, 9], a: [2.7, -0.75, 0.2] }, h4: { fra: [2, 0.6, 11.5], a: [2, 0.2, 0.2] }, timi: { fra: [0, 0, 16], a: [0, 0, 0] }, lunga: { fra: [0.8, 0.2, 14.5], a: [0.3, -0.3, 0] },
  c0: { fra: [0.6, 0.4, 11.5], a: [0.5, 0, 0] }, c1: { fra: [1.6, 1, 16.5], a: [0.7, -0.4, 0] }, c2: { fra: [0.4, 0, 17.5], a: [0.8, -0.75, 0] }, mast: { fra: [0.4, 0, 17.5], a: [-0.1, -0.5, 0] }, vid: { fra: [0.4, 0.6, 15.5], a: [0, -0.1, 0] },
}
const t4 = (y: number, lyf: number | null) => { const n = (u: number) => 0.95 - 0.2 * Math.min(1, u * 3) + 0.1 * Math.min(1, Math.max(0, u - 0.4) * 2) - 0.085 * Math.max(0, u - 0.9); if (lyf === null || y <= lyf) return Math.max(0.02, n(y)); const s = Math.max(0.02, n(lyf)); return s + (0.8 - s) * (1 - Math.exp(-(y - lyf) / 1.6)) }
const L200 = 0.2
function Hivgraf({ ar, lyf }: { ar: number; lyf: number | null }) {
  const X = (y: number) => 34 + y * 24, Y = (v: number) => 128 - v * 112, d = (m: number, l: number | null, fra = 0) => Array.from({ length: 121 }, (_, i) => fra + (i / 120) * (m - fra)).map((y, i) => `${i ? 'L' : 'M'}${X(y).toFixed(1)},${Y(t4(y, l)).toFixed(1)}`).join('')
  return <svg viewBox="0 0 340 160" className="ferilgraf" role="img" aria-label={`Fjöldi hjálpar-T-frumna eftir ${ar} ár. ${t4(ar, lyf) < L200 ? 'Undir' : 'Yfir'} 200 mörkunum.`}>
    <path className="as" d="M34 12V128H330" /><path d={`M34 ${Y(L200)}H326`} stroke="#ffc45a" strokeDasharray="5 5" fill="none" /><text x="326" y={Y(L200) - 6} textAnchor="end" style={{ fill: '#ffc45a' }}>200 í míkrólítra</text>
    <path d={d(12, null)} fill="none" stroke="#7fb4ff" strokeWidth="2" opacity=".3" /><path d={d(Math.max(0.05, ar), lyf)} fill="none" stroke="#7fb4ff" strokeWidth="3.5" strokeLinecap="round" /><circle cx={X(ar)} cy={Y(t4(ar, lyf))} r="6" fill="#fff" />
    <text x="34" y="148">Smit</text><text x="330" y="148" textAnchor="end">12 ár</text><text x="40" y="20">Hjálpar-T-frumur, einfölduð mynd</text>
  </svg>
}
const Strengur = ({ s, i, fara, lok = 99 }: { s: Skref[]; i: number; fara: (n: number) => void; lok?: number }) => <ol className="leidarkort">{s.map((x, n) => <li key={x.t} className={n < i ? 'rautt' : 'skipti'}><button type="button" aria-pressed={n === i} disabled={n > lok} onClick={() => fara(n)}>{x.t}</button></li>)}</ol>
const Litir = ({ l }: { l: string[][] }) => <ul className="lykill i-rod">{l.map(([c, t]) => <li key={t}><i style={{ background: c }} />{t}</li>)}</ul>
const Maelir = ({ t, v }: { t: string; v: number }) => <div className="maelar blodmaelir"><div><span>{t}</span><b>{Math.round(v * 100)}%</b><i><u style={{ width: `${v * 100}%`, transition: 'width 1.4s', background: v < 0.5 ? '#ffc45a' : '#7fe0b0' }} /></i></div></div>

export default function Sjukdomar({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState<Ham>('krabbi'), [i, setI] = useState(0), [hogg, setHogg] = useState<{ teg: Hogg; n: number } | null>(null), [lyf, setLyf] = useState<Hivlyf | null>(null), [arin, setArin] = useState(false), [ar, setAr] = useState(0), [haart, setHaart] = useState<number | null>(null), [spilar, setSpilar] = useState(false), [med, setMed] = useState(''), [bol, setBol] = useState(false), [adr, setAdr] = useState(false)
  useEffect(() => { if (!spilar) return; const id = setInterval(() => setAr((a) => { if (a >= 12) { setSpilar(false); return 12 } return Math.min(12, a + 0.05) }), 60); return () => clearInterval(id) }, [spilar])
  const fara = (n: number) => { setI(n); setHogg(null); setMed(''); setAdr(false) }
  const kafli = (h: Ham) => { setHam(h); fara(0); setLyf(null); setArin(false); setAr(0); setHaart(null); setSpilar(false); setBol(false) }
  const texti = (s: Skref) => <><h2>{s.h}</h2><p className="meginmal">{s.x} <H b={s.b} r={s.r} /></p></>
  const afram = (n: number, t = 'Áfram') => <button type="button" className="adal" onClick={() => fara(n)}>{t}</button>
  const stopp = lyf ? HIVSTOPP[lyf] : null, T = t4(ar, haart), alnaemi = T < L200
  const bolus = <label><input type="checkbox" checked={bol} onChange={(e) => setBol(e.target.checked)} />Bólusett</label>
  let blad: ReactNode, sena: ReactNode, horn = HORN.krabbi, nidri: ReactNode, stillingar: ReactNode
  if (ham === 'krabbi') {
    horn = HORN.krabbi; sena = <Aexli stig={i} hogg={hogg} />; nidri = <Strengur s={KR} i={i} fara={fara} />
    blad = <>{texti(KR[i])}{hogg && <p className="meginmal smatt">{HOGG[hogg.teg][1]} <H b={hogg.teg === 'hpv' ? '63' : '62'} /></p>}
      {i < 3 ? <><div className="takkar">{(Object.keys(HOGG) as Hogg[]).map((k) => <button key={k} type="button" onClick={() => { setHogg({ teg: k, n: (hogg?.n ?? 0) + 1 }); setI(i + 1) }}>{HOGG[k][0]}</button>)}</div><p className="smatt">Hér duga þrjár stökkbreytingar. Í raun geta þær þurft að vera allt að tíu. <H b="62" /></p></> : <div className="takkar">{i < 5 ? afram(i + 1) : afram(0, 'Byrja aftur')}</div>}</>
  } else if (ham === 'hiv' && !arin) {
    const s = HV[i], st = stopp === i
    horn = [HORN.hiv, HORN.hiv, HORN.h2, HORN.h3, HORN.h4, HORN.h4, HORN.hiv][i]; sena = <Hivferill key={lyf ?? 'x'} skref={i} stopp={stopp} />; nidri = <Strengur s={HV} i={i} fara={fara} lok={stopp ?? 99} />
    blad = <>{st ? <><h2>{HL[lyf!][0]} stoppar ferlið</h2><p className="meginmal">{HL[lyf!][1]} <H b={lyf === 'protein' ? '425' : '424'} /></p></> : texti(s)}
      <div className="takkar">{!st && (i < 6 ? afram(i + 1) : <button type="button" className="adal" onClick={() => setArin(true)}>Sjá árin á eftir</button>)}{i < 6 && <button type="button" onClick={() => setArin(true)}>Árin á eftir</button>}</div>
      <div className="kirtlaval"><h3>Prófaðu lyf</h3><div>{(Object.keys(HL) as Hivlyf[]).map((k) => <button key={k} type="button" aria-pressed={lyf === k} onClick={() => { const n = lyf === k ? null : k; setLyf(n); if (n) setI(HIVSTOPP[n]) }}>{HL[k][0]}</button>)}</div></div></>
  } else if (ham === 'hiv') {
    const vir = haart !== null && ar > haart ? 0.55 * Math.exp(-(ar - haart) * 3) : Math.min(1, 0.12 + ar * 0.085) * (ar > 0.02 ? 1 : 0)
    horn = HORN.timi; sena = <Hivtimi t4={T} veirur={vir} sykingar={alnaemi ? 0.35 + (L200 - T) * 3.4 : 0} />
    blad = <><h2>{haart !== null && ar > haart ? 'Lyfin halda veirunni niðri' : ar < 0.05 ? 'Dagurinn sem smit verður' : ar < 0.5 ? 'Líkist flensu' : alnaemi ? 'Alnæmi' : 'Einkennalaust í mörg ár'}</h2>
      <p className="meginmal">{haart !== null && ar > haart ? 'Þrjú eða fleiri lyf saman kallast HAART. Veirum fækkar mikið og hjálpar-T-frumum fjölgar. Veiran leynist samt í eitilvef, svo þetta er ekki lækning.' : ar < 0.05 ? 'HIV smitast með blóði, sæði og leggangavökva og frá móður til barns. Það smitast ekki við faðmlag.' : ar < 0.5 ? 'Hiti, þreyta og eitlastækkun eru algeng. Eftir 3 til 4 vikur mælast mótefni gegn veirunni.' : alnaemi ? 'Hjálpar-T-frumur eru færri en 200 í míkrólítra. Sýkingar sem heilbrigt ónæmiskerfi heldur niðri blossa upp. Þær valda oftast dauðanum.' : 'Líkaminn bætir upp T-frumurnar sem deyja. Smám saman hefur hann ekki undan. Þetta tekur 2 til 10 ár.'} <H b={haart !== null && ar > haart ? '425' : '424'} /></p>
      <Hivgraf ar={ar} lyf={haart} /><label className="styrkur"><span>{ar < 0.05 ? 'Smit' : `${ar.toFixed(1).replace('.', ',')} ár`}</span><input type="range" min={0} max={12} step={0.05} value={ar} onChange={(e) => { const v = +e.target.value; setSpilar(false); setAr(v); if (haart !== null && v < haart) setHaart(null) }} aria-label="Ár frá smiti" /></label>
      <div className="takkar"><button type="button" className="adal" onClick={() => { if (ar >= 12) { setAr(0); setHaart(null) } setSpilar(!spilar) }}>{spilar ? 'Stoppa' : 'Láta tímann líða'}</button><button type="button" disabled={ar < 0.05} aria-pressed={haart !== null} onClick={() => { setHaart(haart === null ? ar : null); if (haart === null) setSpilar(true) }}>Hefja lyfjameðferð</button><button type="button" onClick={() => { setArin(false); setSpilar(false) }}>Inni í frumunni</button></div></>
  } else if (ham === 'lunga') {
    const s = LU[i], l: Lunga = i === 4 && med ? { ...s.s, ...MED[med][2] } : s.s
    horn = HORN.lunga; sena = <Lungnavefur s={l} />; nidri = <Strengur s={LU} i={i} fara={fara} />
    blad = <>{i === 4 && med ? <><h2>{MED[med][0]}</h2><p className="meginmal">{MED[med][1]} <H b="451" /></p></> : texti(s)}
      {i > 0 && <Litir l={[...(l.bakt ? [['#8fe05a', 'Bakteríur']] : []), ...(l.dauf ? [['#f0dfae', 'Daufkyrningar']] : []), ...(l.vokvi ? [['#e8b06a', 'Vökvi']] : []), ['#bfe8ff', 'Súrefni']]} />}<Maelir t="Loftrými í blöðrunum" v={1 - 0.85 * l.vokvi} />{i === 4 ? <div className="takkar">{Object.keys(MED).map((k) => <button key={k} type="button" aria-pressed={med === k} onClick={() => setMed(k)}>{MED[k][0]}</button>)}</div> : <div className="takkar">{afram(i + 1)}</div>}{i === 1 && <p className="smatt">Í mestri hættu eru aldraðir, ungbörn, reykingafólk, fólk með lungnasjúkdóm og fólk með veiklað ónæmiskerfi. <H b="451" /></p>}</>
  } else if (ham === 'covid') {
    const s = CO[i], v = bol && [1, 2, 3].includes(i)
    horn = i === 4 ? HORN.lunga : i === 0 ? HORN.c0 : i === 1 ? HORN.c1 : HORN.c2; nidri = <Strengur s={CO} i={i} fara={fara} />; stillingar = bolus
    sena = i === 0 ? <Veiran bolusett={bol} /> : i === 1 ? <Tenging bolusett={bol} /> : i < 4 ? <Innras skref={bol ? 0 : (i - 2) as 0 | 1} bolusett={bol} /> : <Lungnavefur s={bol ? { bakt: 0, veirur: 0.12, dauf: 0.2, vokvi: 0, bolga: 0.2 } : { bakt: 0, veirur: 0.9, dauf: 0.35, vokvi: 0.3, bolga: 1, himna: true, tappar: true }} />
    blad = <>{v ? <><h2>Mótefnin eru fyrir</h2><p className="meginmal">Mótefni sitja á gaddapróteininu og það nær ekki til ACE2. Veiran kemst þá ekki inn í frumuna. <H r={['jackson']} /></p></> : bol && i === 4 ? <><h2>Færri veikjast</h2><p className="meginmal">Í rannsókn á 43.548 manns gaf mRNA-bóluefnið BNT162b2 95% vörn gegn Covid-19 eftir tvo skammta. Vörnin er ekki fullkomin og sumir smitast. <H r={['polack']} /></p></> : texti(s)}
      {i === 0 && <p className="meginmal smatt">{bol ? 'mRNA-bóluefni er uppskrift að gaddapróteini í fitudropa. Líkaminn býr próteinið til og myndar mótefni og minnisfrumur gegn því.' : 'Merktu við Bólusett uppi til hægri og berðu saman.'} {bol && <H b="421, 422" r={['polack']} />}</p>}{i === 4 && <Litir l={[['#8f9fb8', 'Veirur'], ['#f0dfae', 'Daufkyrningar'], ...(bol ? [] : [['#e8b06a', 'Vökvi']]), ['#bfe8ff', 'Súrefni']]} />}<div className="takkar">{i < 4 ? afram(i + 1) : afram(0, 'Byrja aftur')}</div></>
  } else if (ham === 'ofnaemi') {
    horn = i < 2 || i === 4 ? HORN.mast : HORN.vid; nidri = <Strengur s={OF} i={i} fara={fara} />
    sena = i === 0 || i === 1 ? <Mastfruma skref={i} /> : i === 4 ? <Mastfruma skref={1} /> : <Vidbragd stig={adr ? 'lyf' : i === 3 ? 'lost' : 'vidbragd'} />
    blad = i === 4 ? <><h2>{OF[4].h}</h2><ul className="radir">{GERD.map(([n, x, d]) => <li key={n}><b>{n}.</b> {x} <span className="smatt">{d}.</span></li>)}</ul><p className="smatt"><H b="425" /></p></>
      : <>{adr ? <><h2>Adrenalín virkar strax</h2><p className="meginmal">Það víkkar loftvegina og styrkir hjartsláttinn. <H b="425" /></p></> : texti(OF[i])}<div className="takkar">{i === 3 && <button type="button" className={adr ? '' : 'adal'} aria-pressed={adr} onClick={() => setAdr(!adr)}>Sprauta adrenalíni</button>}{i !== 3 ? afram(i + 1) : <button type="button" onClick={() => fara(4)}>Áfram</button>}</div></>
  } else { blad = <Prof spurningar={SPURN} />; sena = <Aexli stig={0} hogg={null} /> }
  return (
    <Leiksvid titill="Sjúkdómar" heim={heim} ham={ham} hamir={[['krabbi', 'Krabbamein'], ['hiv', 'Alnæmi'], ['lunga', 'Lungnabólga'], ['covid', 'Covid-19'], ['ofnaemi', 'Ofnæmi'], ['prof', 'Prófa mig']]} onHam={kafli} lykill={`${ham}${arin ? 'a' : i}${med}${bol}${adr}${lyf}`} blad={blad} nidri={nidri} stillingar={stillingar}>
      <Strigi horn={horn} hlidrun={0.1} ljomi={0.35} lysing={`Þrívíddarmynd: ${ham === 'krabbi' ? 'æxli í þekjuvef' : ham === 'hiv' ? 'HIV í hjálpar-T-frumu' : ham === 'lunga' ? 'sýktar lungnablöðrur' : ham === 'covid' ? 'kórónuveira og lungnafruma' : 'mastfruma og æðar'}`}><Suspense fallback={null}>{sena}</Suspense></Strigi>
    </Leiksvid>
  )
}
