import { tifa } from '../svid/hradi'
import { Suspense, useEffect, useState, type ReactNode } from 'react'
import { H } from '../components/Smatt'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'
import { SPURN } from './spurn'
import { Aexli, Hivferill, HIVSTOPP, Hivtimi, Lungnavefur, type Hivlyf, type Hogg, type Lunga } from './Senur'
import { Innras, Mastfruma, Tenging, Veiran, Vidbragd } from './Vorn'

type Ham = 'krabbi' | 'hiv' | 'lunga' | 'covid' | 'ofnaemi' | 'prof'
interface Skref { t: string; h: string; x: string; b?: string; r?: string[] }
const KR: Skref[] = [
  { t: 'Heilbrigt', h: 'Heilbrigð þekja', x: 'Frumurnar skipta sér aðeins eftir stýrðum vaxtarmerkjum og hvíla á þéttri grunnhimnu (tegund IV kollageni og lamíníni). Veldu áreiti sem getur valdið stökkbreytingu.', b: 'Ro 63, 64, 178' },
  { t: 'Stökkbreyting', h: 'Fyrsta stökkbreytingin', x: 'Vaxtarstýrigen skaddast: frumæxlisgen (t.d. RAS) getur breyst í virkt æxlisgen eða æxlisbæligen (t.d. p53) lamast, svo fruman fer að skipta sér stjórnlaust.', b: 'Ro 178, 179, 185' },
  { t: 'Kirtilæxli', h: 'Góðkynja æxli', x: 'Frumurnar fjölga sér og mynda afmarkaðan hnút sem líkist upprunavefnum. Hann brýst ekki í gegnum grunnhimnuna og myndar ekki meinvörp.', b: 'Ro 162, 169' },
  { t: 'Krabbamein', h: 'Illkynja æxli', x: 'Fleiri stökkbreytingar safnast upp (t.d. missir á p53). Frumurnar losa tengin á milli sín, melta grunnhimnuna með ensímum (MMP) og ryðjast inn í undirliggjandi vef.', b: 'Ro 168, 193, 194, 199' },
  { t: 'Nýjar æðar', h: 'Æxlið pantar blóð', x: 'Æxli getur ekki stækkað lengi án blóðflæðis. Krabbameinsfrumurnar losa vaxtarþætti á borð við VEGF sem láta nýjar háræðar vaxa að æxlinu — og opna um leið flóttaleið út í blóðrásina.', b: 'Ro 191, 192, 194' },
  { t: 'Meinvörp', h: 'Meinvörp', x: 'Illkynja frumur smjúga inn í æðar eða sogæðar, lifa ferðina af og nema land í fjarlægum líffærum þar sem nýtt æxli vex upp. Meinvörp eru skýrasta merki illkynja æxlis.', b: 'Ro 168, 193, 195' },
]
const HOGG: Record<Hogg, [string, string]> = { tjara: ['Tóbakstjara', 'Fjölhringa kolvetni (t.d. bensó[a]pýren) myndast við bruna tóbaks og breytast í krabbameinsvaldandi efni sem skemma DNA.'], utfjolu: ['Útfjólublátt ljós', 'UV-geislar mynda pýrimídíntvíliður í DNA. Þegar viðgerðarkerfi frumunnar hafa ekki undan safnast stökkbreytingar upp.'], hpv: ['HPV-veira', 'Áhættustofnar HPV (t.d. 16 og 18) mynda E6- og E7-prótein sem eyða p53 og lama Rb, svo frumuhringurinn missir bremsurnar.'] }
const HV: Skref[] = [
  { t: 'Bindst', h: 'HIV finnur hjálpar-T-frumu', x: 'HIV er RNA-veira í fituhjúp með yfirborðspróteinunum gp120 og gp41. gp120 binst fyrst CD4 og svo kemókín-samviðtaka á hjálpar-T-frumu.', b: 'Ro 145, 146', r: ['xiao'] },
  { t: 'Kemst inn', h: 'Hylkið fer inn', x: 'Við bindinguna breytir gp41 um lögun, stingst í frumuhimnuna og lætur hjúp veirunnar renna saman við hana svo erfðaefnið kemst inn.', b: 'Ro 146', r: ['xiao'] },
  { t: 'RNA í DNA', h: 'Víxlriti skrifar aftur á bak', x: 'Ensímið víxlriti (reverse transcriptase) býr til DNA-eintak (cDNA) eftir RNA-erfðaefni veirunnar.', b: 'Ro 145, 146' },
  { t: 'Innlimun', h: 'Veiran felur sig í genunum', x: 'Í frumu sem skiptir sér berst veiru-DNA inn í kjarnann og skeytist inn í erfðaefni hýsilsins sem forveira (provirus).', b: 'Ro 146, 147' },
  { t: 'Framleiðsla', h: 'Fruman smíðar veirur', x: 'Þegar T-fruman virkjast (t.d. við sýkingu) les hún forveiruna og framleiðir nýtt veiru-RNA og langar forpróteinkeðjur.', b: 'Ro 145, 147' },
  { t: 'Samsetning', h: 'Próteasi klippir', x: 'Veirupróteasi klippir stóru forpróteinin úr gag- og pol-genunum í þroskuð byggingarprótein nýrrar veiru.', b: 'Ro 145' },
  { t: 'Losun', h: 'Fruman deyr', x: 'Öflug fjölgun og útskot veira drepa CD4-frumurnar; auk þess deyja ósmittaðar frumur við langvarandi örvun og T-drápsfrumur ráðast á smitaðar frumur.', b: 'Ro 147, 148, 150' },
]
const HL: Record<Hivlyf, [string, string]> = { bakriti: ['Víxlritahemill', 'Stöðvar víxlritann svo ekkert DNA-afrit verður til og veiran nær ekki inn í erfðaefni frumunnar.'], innlimun: ['Innlimunarhemill', 'Kemur í veg fyrir að veiru-DNA skeytist inn í litninga frumunnar (t.d. raltegravír eða dólútegravír).'], protein: ['Próteasahemill', 'Hindrar veirupróteasann í að klippa forpróteinin, svo engar þroskaðar, smitandi veirur myndast.'] }
const LU: (Skref & { s: Lunga })[] = [
  { t: 'Heilbrigt', h: 'Heilbrigðar lungnablöðrur', x: 'Heilbrigt lungnavefsvæði er dauðhreinsað af slím- og bifháravörn og átfrumum. Súrefni flæðir hindrunarlaust yfir þunna blöðruveggina í blóðið.', b: 'Ro 486, 487; Gu 489', s: { bakt: 0, veirur: 0, dauf: 0, vokvi: 0, bolga: 0 } },
  { t: 'Sýking', h: 'Bakteríur setjast að', x: 'Lungnabólga er sýking í lungnavefnum. Algengasta orsök bráðrar samfélagslungnabólgu er pneumókokkur (Streptococcus pneumoniae).', b: 'Ro 486–488', s: { bakt: 0.8, veirur: 0, dauf: 0, vokvi: 0, bolga: 0.35 } },
  { t: 'Bólga', h: 'Ónæmiskerfið svarar', x: 'Háræðar þenjast út og leka próteinríkum vökva. Boðefni átfrumna kalla út mikinn fjölda daufkyrninga inn í lungnablöðrurnar til að gleypa bakteríurnar.', b: 'Ro 34, 35, 487, 489', s: { bakt: 0.9, veirur: 0, dauf: 0.9, vokvi: 0.22, bolga: 1 } },
  { t: 'Vökvi', h: 'Blöðrurnar fyllast', x: 'Bólguvökvi, fíbrín og daufkyrningar fylla loftrými blaðranna (þétting). Súrefni nær mun verr til blóðsins og sjúklingurinn mæðist.', b: 'Ro 78, 489', s: { bakt: 0.7, veirur: 0, dauf: 1, vokvi: 0.78, bolga: 1 } },
  { t: 'Meðferð', h: 'Hvað hjálpar?', x: 'Veldu meðferð til að sjá áhrifin á sýkinguna og loftrýmið.', b: 'Ro 488, 491', s: { bakt: 0.7, veirur: 0, dauf: 1, vokvi: 0.78, bolga: 1 } },
]
const MED: Record<string, [string, string, Partial<Lunga>]> = {
  syklalyf: ['Sýklalyf', 'Sýklalyf stöðva eða drepa bakteríurnar (með næmisprófi þegar kostur er). Þá hjaðnar bólgan og blöðrurnar tæmast smám saman. Þau virka ekki á veirur.', { bakt: 0, vokvi: 0.12, bolga: 0.2, dauf: 0.35 }],
  surefni: ['Súrefni', 'Meira súrefni í innöndunarloftinu bætir upptöku í þeim blöðrum sem enn eru opnar, en ræðst ekki á sýkinguna sjálfa.', { vokvi: 0.72 }],
  vikkandi: ['Berkjuvíkkandi lyf', 'Slaka á sléttum vöðvum í loftvegum svo léttara sé að anda, en eyða ekki bakteríunum.', { vokvi: 0.74 }],
  thjalfun: ['Sjúkraþjálfun og vökvi', 'Hjálpa til við að losa slím og hreinsa loftvegina með hósta.', { vokvi: 0.5 }],
}
const CO: Skref[] = [
  { t: 'Veiran', h: 'SARS-CoV-2', x: 'RNA-veira með fituhjúp. Úr honum standa gaddaprótein sem veiran notar til að komast inn í frumur.', r: ['jackson'] },
  { t: 'Festing', h: 'Gaddur mætir ACE2', x: 'Gaddapróteinið binst viðtakanum ACE2 á yfirborði frumunnar. Þetta eru raunverulegar byggingar próteinanna.', r: ['hoffmann', 'jackson'] },
  { t: 'Samruni', h: 'Inn í frumuna', x: 'Ensímið TMPRSS2 á frumunni klippir gaddinn. Þá rennur hjúpurinn saman við himnuna og RNA fer inn.', r: ['hoffmann', 'jackson'] },
  { t: 'Fjölgun', h: 'Fruman verður verksmiðja', x: 'Fruman þýðir RNA veirunnar í prótein og afritar það. Nýjar veirur losna og sýkja næstu frumur.', r: ['jackson'] },
  { t: 'Lungun', h: 'Alvarleg veikindi í lungum', x: 'Í krufningum 38 sjúklinga var algengt að sjá bjúg, glærhimnur innan á lungnablöðrum og blóðtappa í smáum æðum. Allt þetta truflar loftskiptin.', r: ['carsana'] },
]
const OF: Skref[] = [
  { t: 'Fyrsta snerting', h: 'Næming', x: 'Við fyrstu snertingu mynda ofnæmisgjarnir einstaklingar IgE-mótefni gegn meinlausum vaka. IgE festist þétt við FcεRI-viðtaka á mastfrumum og basafrumum. Engin einkenni koma strax.', b: 'Ro 112' },
  { t: 'Önnur snerting', h: 'Mastfruman losar', x: 'Næst þegar vakinn kemur krossbindur hann IgE á mastfrumunni. Hún losar strax histamín og myndar prostaglandín og hvítkornaefni (leukótríen).', b: 'Ro 112–114' },
  { t: 'Viðbragð', h: 'Innan mínútna', x: 'Histamín, prostaglandín og leukótríen víkka æðar, auka æðaleka, herpa slétta vöðva í berkjum og auka slímseyti. Síðbúið bólguviðbragð getur svo fylgt 2 til 24 tímum síðar.', b: 'Ro 113' },
  { t: 'Ofnæmislost', h: 'Ofnæmislost', x: 'Berist vakinn um líkamann geta komið fram alvarlegur berkjukrampi, barkakýlisbjúgur og víðtæk æðavíkkun með lífshættulegu blóðþrýstingsfalli á örfáum mínútum.', b: 'Ro 113; Ja 621' },
  { t: 'Fjórar gerðir', h: 'Fjórar gerðir ofnæmis', x: '' },
]
const GERD: [string, string, string][] = [['I', 'Bráðaofnæmi. IgE á mastfrumum losar histamín og leukótríen innan mínútna.', 'Frjókorn, hnetur, býflugnaeitur, penicillín'], ['II', 'Mótefnamiðlað. Mótefni bindast vökum á frumum eða vefjum og valda eyðingu eða truflun.', 'Röng blóðgjöf, sjálfsofnæmisblóðrof'], ['III', 'Mótefnafléttur. Vaka-mótefnafléttur setjast í æðar, nýru eða liði og virkja komplement.', 'Gaukulbólga eftir streptókokka, rauðir úlfar'], ['IV', 'T-frumumiðlað (seint). T-frumur losa boðefni eða drepa frumur á 12 til 48 klukkustundum.', 'Berklapróf, snertiofnæmi (t.d. eiturflétta)']]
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
  useEffect(() => { if (!spilar) return; return tifa(() => setAr((a) => { if (a >= 12) { setSpilar(false); return 12 } return Math.min(12, a + 0.05) }), 60) }, [spilar])
  const fara = (n: number) => { setI(n); setHogg(null); setMed(''); setAdr(false) }
  const kafli = (h: Ham) => { setHam(h); fara(0); setLyf(null); setArin(false); setAr(0); setHaart(null); setSpilar(false); setBol(false) }
  const texti = (s: Skref) => <><h2>{s.h}</h2><p className="meginmal">{s.x} <H b={s.b} r={s.r} /></p></>
  const afram = (n: number, t = 'Áfram') => <button type="button" className="adal" onClick={() => fara(n)}>{t}</button>
  const stopp = lyf ? HIVSTOPP[lyf] : null, T = t4(ar, haart), alnaemi = T < L200
  const bolus = <label><input type="checkbox" checked={bol} onChange={(e) => setBol(e.target.checked)} />Bólusett</label>
  let blad: ReactNode, sena: ReactNode, horn = HORN.krabbi, nidri: ReactNode, stillingar: ReactNode
  if (ham === 'krabbi') {
    horn = HORN.krabbi; sena = <Aexli stig={i} hogg={hogg} />; nidri = <Strengur s={KR} i={i} fara={fara} />
    blad = <>{texti(KR[i])}{hogg && <p className="meginmal smatt">{HOGG[hogg.teg][1]} <H b={hogg.teg === 'hpv' ? 'Ro 202' : hogg.teg === 'utfjolu' ? 'Ro 201' : 'Ro 199'} /></p>}
      {i < 3 ? <><div className="takkar">{(Object.keys(HOGG) as Hogg[]).map((k) => <button key={k} type="button" onClick={() => { setHogg({ teg: k, n: (hogg?.n ?? 0) + 1 }); setI(i + 1) }}>{HOGG[k][0]}</button>)}</div><p className="smatt">Hér duga þrjár stökkbreytingar í líkaninu; í raun safnast upp röð stökkbreytinga (t.d. APC, RAS og p53) yfir langan tíma. <H b="Ro 199" /></p></> : <div className="takkar">{i < 5 ? afram(i + 1) : afram(0, 'Byrja aftur')}</div>}</>
  } else if (ham === 'hiv' && !arin) {
    const s = HV[i], st = stopp === i
    horn = [HORN.hiv, HORN.hiv, HORN.h2, HORN.h3, HORN.h4, HORN.h4, HORN.hiv][i]; sena = <Hivferill key={lyf ?? 'x'} skref={i} stopp={stopp} />; nidri = <Strengur s={HV} i={i} fara={fara} lok={stopp ?? 99} />
    blad = <>{st ? <><h2>{HL[lyf!][0]} stoppar ferlið</h2><p className="meginmal">{HL[lyf!][1]} <H b={lyf === 'protein' ? 'Ro 145' : 'Ro 146, 153'} /></p></> : texti(s)}
      <div className="takkar">{!st && (i < 6 ? afram(i + 1) : <button type="button" className="adal" onClick={() => setArin(true)}>Sjá árin á eftir</button>)}{i < 6 && <button type="button" onClick={() => setArin(true)}>Árin á eftir</button>}</div>
      <div className="kirtlaval"><h3>Prófaðu lyf</h3><div>{(Object.keys(HL) as Hivlyf[]).map((k) => <button key={k} type="button" aria-pressed={lyf === k} onClick={() => { const n = lyf === k ? null : k; setLyf(n); if (n) setI(HIVSTOPP[n]) }}>{HL[k][0]}</button>)}</div></div></>
  } else if (ham === 'hiv') {
    const vir = haart !== null && ar > haart ? 0.55 * Math.exp(-(ar - haart) * 3) : Math.min(1, 0.12 + ar * 0.085) * (ar > 0.02 ? 1 : 0)
    horn = HORN.timi; sena = <Hivtimi t4={T} veirur={vir} sykingar={alnaemi ? 0.35 + (L200 - T) * 3.4 : 0} />
    blad = <><h2>{haart !== null && ar > haart ? 'Lyfin halda veirunni niðri' : ar < 0.05 ? 'Dagurinn sem smit verður' : ar < 0.5 ? 'Líkist flensu' : alnaemi ? 'Alnæmi' : 'Einkennalaust í mörg ár'}</h2>
      <p className="meginmal">{haart !== null && ar > haart ? 'Samsett veirulyfjameðferð (HAART) heldur veirumagni niðri og lætur CD4-frumum fjölga. Veiru-DNA leynist samt áfram í eitilvef og stórætum, svo lyfin lækna ekki sýkinguna.' : ar < 0.05 ? 'HIV smitast einkum við kynmök, með blóði og sprautunálum og frá móður til barns. Það smitast ekki við daglega snertingu.' : ar < 0.5 ? 'Eftir 3 til 6 vikur koma oft flensulík bráðaeinkenni (hiti, hálsbólga, útbrot) og mótefni gegn veirunni mælast á 3 til 17 vikum.' : alnaemi ? 'Fari CD4-frumur í eða undir 200 í míkrólítra telst sjúklingur með alnæmi. Tækifærissýkingar og sjaldgæf æxli (t.d. Kaposi-sarkmein) geta þá blossað upp.' : 'Á langvarandi dulstigi heldur eyðing CD4-frumna áfram í eitilvefnum á meðan líkaminn reynir að bæta þær upp. Án meðferðar tekur þetta oftast 7 til 10 ár.'} <H b={haart !== null && ar > haart ? 'Ro 149, 153' : ar < 0.05 ? 'Ro 144' : ar < 0.5 ? 'Ro 150' : alnaemi ? 'Ro 151, 152' : 'Ro 146, 151'} /></p>
      <Hivgraf ar={ar} lyf={haart} /><label className="styrkur"><span>{ar < 0.05 ? 'Smit' : `${ar.toFixed(1).replace('.', ',')} ár`}</span><input type="range" min={0} max={12} step={0.05} value={ar} onChange={(e) => { const v = +e.target.value; setSpilar(false); setAr(v); if (haart !== null && v < haart) setHaart(null) }} aria-label="Ár frá smiti" /></label>
      <div className="takkar"><button type="button" className="adal" onClick={() => { if (ar >= 12) { setAr(0); setHaart(null) } setSpilar(!spilar) }}>{spilar ? 'Stoppa' : 'Láta tímann líða'}</button><button type="button" disabled={ar < 0.05} aria-pressed={haart !== null} onClick={() => { setHaart(haart === null ? ar : null); if (haart === null) setSpilar(true) }}>Hefja lyfjameðferð</button><button type="button" onClick={() => { setArin(false); setSpilar(false) }}>Inni í frumunni</button></div></>
  } else if (ham === 'lunga') {
    const s = LU[i], l: Lunga = i === 4 && med ? { ...s.s, ...MED[med][2] } : s.s
    horn = HORN.lunga; sena = <Lungnavefur s={l} />; nidri = <Strengur s={LU} i={i} fara={fara} />
    blad = <>{i === 4 && med ? <><h2>{MED[med][0]}</h2><p className="meginmal">{MED[med][1]} <H b={med === 'syklalyf' ? 'Ro 488, 491' : '451'} /></p></> : texti(s)}
      {i > 0 && <Litir l={[...(l.bakt ? [['#8fe05a', 'Bakteríur']] : []), ...(l.dauf ? [['#f0dfae', 'Daufkyrningar']] : []), ...(l.vokvi ? [['#e8b06a', 'Vökvi']] : []), ['#bfe8ff', 'Súrefni']]} />}<Maelir t="Loftrými í blöðrunum" v={1 - 0.85 * l.vokvi} />{i === 4 ? <div className="takkar">{Object.keys(MED).map((k) => <button key={k} type="button" aria-pressed={med === k} onClick={() => setMed(k)}>{MED[k][0]}</button>)}</div> : <div className="takkar">{afram(i + 1)}</div>}{i === 1 && <p className="smatt">Í aukinni hættu á pneumókokkalungnabólgu eru fólk með langvinna sjúkdóma (t.d. langvinna lungnateppu, hjartabilun, sykursýki), veikt ónæmiskerfi eða skerta miltastarfsemi. <H b="Ro 487" /></p>}</>
  } else if (ham === 'covid') {
    const s = CO[i], v = bol && [1, 2, 3].includes(i)
    horn = i === 4 ? HORN.lunga : i === 0 ? HORN.c0 : i === 1 ? HORN.c1 : HORN.c2; nidri = <Strengur s={CO} i={i} fara={fara} />; stillingar = bolus
    sena = i === 0 ? <Veiran bolusett={bol} /> : i === 1 ? <Tenging bolusett={bol} /> : i < 4 ? <Innras skref={bol ? 0 : (i - 2) as 0 | 1} bolusett={bol} /> : <Lungnavefur s={bol ? { bakt: 0, veirur: 0.12, dauf: 0.2, vokvi: 0, bolga: 0.2 } : { bakt: 0, veirur: 0.9, dauf: 0.35, vokvi: 0.3, bolga: 1, himna: true, tappar: true }} />
    blad = <>{v ? <><h2>Mótefnin eru fyrir</h2><p className="meginmal">Mótefni sitja á gaddapróteininu og það nær ekki til ACE2. Veiran kemst þá ekki inn í frumuna. <H r={['jackson']} /></p></> : bol && i === 4 ? <><h2>Færri veikjast</h2><p className="meginmal">Í rannsókn á 43.548 manns gaf mRNA-bóluefnið BNT162b2 95% vörn gegn Covid-19 eftir tvo skammta. Vörnin er ekki fullkomin og sumir smitast. <H r={['polack']} /></p></> : texti(s)}
      {i === 0 && <p className="meginmal smatt">{bol ? 'mRNA-bóluefni er uppskrift að gaddapróteini í fitudropa. Líkaminn býr próteinið til og myndar mótefni og minnisfrumur gegn því.' : 'Merktu við Bólusett uppi til hægri og berðu saman.'} {bol && <H b="Ja 732" r={['polack']} />}</p>}{i === 4 && <Litir l={[['#8f9fb8', 'Veirur'], ['#f0dfae', 'Daufkyrningar'], ...(bol ? [] : [['#e8b06a', 'Vökvi']]), ['#bfe8ff', 'Súrefni']]} />}<div className="takkar">{i < 4 ? afram(i + 1) : afram(0, 'Byrja aftur')}</div></>
  } else if (ham === 'ofnaemi') {
    horn = i < 2 || i === 4 ? HORN.mast : HORN.vid; nidri = <Strengur s={OF} i={i} fara={fara} />
    sena = i === 0 || i === 1 ? <Mastfruma skref={i} /> : i === 4 ? <Mastfruma skref={1} /> : <Vidbragd stig={adr ? 'lyf' : i === 3 ? 'lost' : 'vidbragd'} />
    blad = i === 4 ? <><h2>{OF[4].h}</h2><ul className="radir">{GERD.map(([n, x, d]) => <li key={n}><b>{n}.</b> {x} <span className="smatt">{d}.</span></li>)}</ul><p className="smatt"><H b="Ro 110, 111, 116–119" /></p></>
      : <>{adr ? <><h2>Adrenalín virkar strax</h2><p className="meginmal">Adrenalín slakar á berkjuvöðvum gegnum β-viðtaka og þrengir æðar gegnum α-viðtaka til að snúa blóðþrýstingsfallinu við. <H b="Ja 621" /></p></> : texti(OF[i])}<div className="takkar">{i === 3 && <button type="button" className={adr ? '' : 'adal'} aria-pressed={adr} onClick={() => setAdr(!adr)}>Sprauta adrenalíni</button>}{i !== 3 ? afram(i + 1) : <button type="button" onClick={() => fara(4)}>Áfram</button>}</div></>
  } else { blad = <Prof spurningar={SPURN} />; sena = <Aexli stig={0} hogg={null} /> }
  return (
    <Leiksvid titill="Sjúkdómar" heim={heim} ham={ham} hamir={[['krabbi', 'Krabbamein'], ['hiv', 'Alnæmi'], ['lunga', 'Lungnabólga'], ['covid', 'Covid-19'], ['ofnaemi', 'Ofnæmi'], ['prof', 'Prófa mig']]} onHam={kafli} lykill={`${ham}${arin ? 'a' : i}${med}${bol}${adr}${lyf}`} blad={blad} nidri={nidri} stillingar={stillingar}>
      <Strigi horn={horn} hlidrun={0.1} ljomi={0.35} lysing={`Þrívíddarmynd: ${ham === 'krabbi' ? 'æxli í þekjuvef' : ham === 'hiv' ? 'HIV í hjálpar-T-frumu' : ham === 'lunga' ? 'sýktar lungnablöðrur' : ham === 'covid' ? 'kórónuveira og lungnafruma' : 'mastfruma og æðar'}`}><Suspense fallback={null}>{sena}</Suspense></Strigi>
    </Leiksvid>
  )
}
