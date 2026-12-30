import { Suspense, useEffect, useMemo, useState, type ReactNode } from 'react'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Takkar } from '../lifur/efni'
import { stokkva } from '../svid/leid'
import { useNafnaleikur } from '../svid/Nafnaleikur'
import { Prof } from '../svid/Prof'
import { ANDT, KOSTIR, PAR, RNA, SNIDMAT, TAKNAR, Thyding, Umritun } from './Erfdir'
import { HLUTAR, SPURN, type Hluti } from './gogn'
import Hvatberi, { HHORN, HV, type HSkref } from './Hvatberi'
import Pokkun, { PHORN, type Stopp } from './Pokkun'
import { Snid, VERK0, type Verk } from './Snid'

type Ham = 'heild' | Hopur | 'protein' | 'prof'
const VITT: Horn = { fra: [1.5, 1.1, 27], a: [-0.75, -1.1, 0] }, SIMI: Horn = { fra: [1.6, 0.7, 31], a: [-0.1, -0.5, 0] }, OLL: Horn = { fra: [2.4, 1.2, 20], a: [-0.1, -0.6, 0] }, HORN: Record<string, Horn> = {
  umritun: { fra: [1.4, 0.6, 14], a: [0.5, 0.2, 0] }, thyding: { fra: [1.4, 0.6, 16.5], a: [0.5, 0, 0] },
}
const LEID = ['Umritun', 'Þýðing', 'Kornótta netið', 'Flutningsbóla', 'Inn í Golgi', 'Gegnum sekkina', 'Flokkun', 'Áfangastaður']
type Hopur = 'mork' | 'kjarni' | 'smidja' | 'orka' | 'nidurbrot' | 'hreyfing'
/** Hver hópur frumulíffæra er síða. Smellur á frumuna opnar síðu hlutarins. */
const HOPAR: [Hopur, string, Hluti[]][] = [['mork', 'Himna og umfrymi', ['himna', 'umfrymi']], ['kjarni', 'Kjarninn', ['kjarni', 'kjarnakorn', 'litni']], ['smidja', 'Framleiðslan', ['netkorn', 'kornott', 'slett', 'golgi']], ['orka', 'Hvatberinn', ['hvatberi']], ['nidurbrot', 'Niðurbrotið', ['leysikorn', 'peroxikorn', 'proteasom']], ['hreyfing', 'Lögun og hreyfing', ['grind', 'geislaskaut', 'bifhar', 'ortotur']]]
const HAMIR: [Ham, string][] = [['heild', 'Fruman'], ...HOPAR.map(([h, n]) => [h, n] as [Ham, string]), ['protein', 'Leið próteinsins'], ['prof', 'Prófa mig']]
const HLEID: [HSkref, string][] = [['himnur', 'Tvær himnur'], ['eldsneyti', 'Eldsneytið'], ['rafeindir', 'Rafeindirnar'], ['atp', 'ATP verður til']]
const HTEXTI: Record<HSkref, { h: string; x: string; b: string; r?: string[]; s: string; sb: string; sr?: string[] }> = {
  himnur: { h: 'Tvær himnur, eitt orkuver', x: 'Ytri himnan er slétt en sú innri leggst í djúpar fellingar (kamba) sem skaga inn í kvikuna. Þar inni eru ensím, eigið DNA og netkorn.', b: 'Al 16, 18, 453', s: 'Kambarnir þrefalda yfirborðið enn frekar í hjartavöðvafrumum miðað við lifrarfrumur svo rými sé fyrir mikla ATP-framleiðslu.', sb: 'Al 453' },
  eldsneyti: { h: 'Eldsneytið kemur inn', x: 'Glúkósi klofnar í pýrúvat í frumuvökvanum og berst inn í kviku hvatberans, þar sem það verður að asetýl-CoA. Sítrónusýruhringurinn (Krebs) oxar það í CO₂ og hleður rafeindaberana NADH og FADH₂.', b: 'Al 430, 453, 454', s: 'Fitusýrur breytast líka í asetýl-CoA í kvikunni, en koltvísýringurinn berst út með blóðinu.', sb: 'Al 17, 430' },
  rafeindir: { h: 'Rafeindir knýja dælurnar', x: 'NADH og FADH₂ afhenda orkuríkar rafeindir í rafeindaflutningskeðju innri himnunnar. Orkan dælir róteindum (H⁺) út í millihimnurýmið og í lokin tekur súrefni (O₂) við rafeindunum og myndar vatn.', b: 'Al 454, 456', r: ['davies11'], s: 'Þá tekur ekkert við rafeindunum. Dælurnar stöðvast, H⁺ safnast ekki lengur upp og ATP-synþasinn stoppar. Fruman fær þá aðeins örlítið ATP með því að kljúfa sykur í mjólkursýru. Vöðvar bjarga sér þannig um stund en heilinn skaddast yfirleitt eftir fimm til átta mínútur án blóðs.', sb: 'Al 425, 454, 456; Ro 12; Gu 151' },
  atp: { h: 'Hringurinn snýst', x: 'Róteindastyrkur og rafspenna toga H⁺ til baka inn í kvikuna gegnum ATP-synþasa. Straumurinn snýr ensíminu eins og mótor og tengir fosfat við ADP svo ATP verður til.', b: 'Al 457, 458', r: ['davies11', 'kuhlbrandt'], s: 'Full oxun einnar glúkósasameindar skilar um 30 ATP (á móti aðeins 2 í glýkólýsu einni).', sb: 'Al 438', sr: ['davies11'] },
}
const SLETT: Record<Verk['slett'], [string, string]> = { afeitrun: ['Afeitrun', 'Ensím í lifrarfrumum gera lyf, alkóhól og önnur skaðleg efni óvirk.'], fita: ['Fita og sterar', 'Hér verða fitusýrur, fosfólípíð og sterahormón til.'], kalsium: ['Kalkgeymsla', 'Í vöðvafrumum geymir netið kalkjónir og sleppir þeim þegar vöðvinn dregst saman.'] }
const GRIND: Record<Verk['grind'], [string, string]> = { allt: ['Allir', 'Þrjár gerðir próteinþráða halda lögun frumunnar, þola tog og mynda brautarteina fyrir flutning.'], or: ['Örþræðir', 'Aktínþræðir liggja þétt undir himnunni, halda örtotum stífum og knýja frumuskrið, agnaát og umfrymisskiptingu.'], milli: ['Milliþræðir', 'Um 10 nm þykkir og afar seigir kaðlar sem þola tog og styrkja frumur og kjarnahjúp gegn álagi.'], pip: ['Örpíplur', 'Holar pípur úr túbúlíni sem mótorprótein (kínesín og dýneín) ganga eftir með bólur og mynda spóluna og bifhár.'] }
const ENDIR: Record<string, [string, string, string]> = { ut: ['Út úr frumunni', 'Seytibólan rennur saman við frumuhimnuna og losar innihaldið út með útfrymun. Þannig seytast flest próteinhormón og taugaboðefni.', 'Al 21, 515'], himna: ['Í frumuhimnuna', 'Bóluhimnan rennur inn í frumuhimnuna og skilar þangað nýjum himnupróteinum og lípíðum.', 'Al 503, 515'], leysi: ['Í leysikorn', 'Vatnsrofsensímin berast yfir í innfrymisbólur og leysikorn þar sem þau melta úrgang og sýkla.', 'Al 519, 520'] }
/** Í síma er pláss fyrir þessi nöfn á yfirlitinu, hitt opnast með því að smella á það. */
const ADAL: Hluti[] = ['kjarni', 'kornott', 'slett', 'golgi', 'hvatberi', 'leysikorn', 'geislaskaut', 'bifhar']
const NOFN: Hluti[] = HLUTAR.map((x) => x.id).filter((x) => x !== 'umfrymi'), heiti = (id: Hluti) => HLUTAR.find((x) => x.id === id)!.n
const slodin = (id: Hluti) => { const [h, , l] = HOPAR.find((x) => x[2].includes(id))!; return `/fruman/${h}${l.length > 1 ? `/${id}` : ''}` }
/** Slóðin geymir hvar notandinn er: #/fruman/hópur/hluti, #/fruman/orka/skref eða #/fruman/protein/númer. Engin síða er forsíðan með allri frumunni. */
const lesa = () => { const [k, u, w] = location.hash.replace(/^#\/?/, '').split('/'); return k !== 'fruman' ? null : { ham: u === 'nofn' ? 'prof' as Ham : HAMIR.find(([h]) => h === u)?.[0] ?? null, w: w ?? '' } }

export default function Fruman({ heim }: { heim: () => void }) {
  const [st, setSt] = useState(() => lesa() ?? { ham: null, w: '' }), [verk, setVerk] = useState<Verk>(VERK0), [n, setN] = useState(0), [k, setK] = useState(0), [villa, setVilla] = useState<string | null>(null), [laus, setLaus] = useState(false), [endir, setEndir] = useState<'ut' | 'himna' | 'leysi'>('ut'), [o2, setO2] = useState(true), [oll, setOll] = useState(false)
  const ham = st.ham ?? 'heild', hopur = HOPAR.find(([h]) => h === ham), valid = !st.ham || !hopur ? null : hopur[2].find((x) => x === st.w) ?? hopur[2][0]
  const i = Math.max(0, Math.min(7, Number(st.w) - 1 || 0)), hs = HLEID.findIndex(([s]) => s === st.w)
  HV.o2 = o2
  const leikur = useNafnaleikur(HLUTAR.filter((x) => x.id !== 'umfrymi').map((x) => ({ ...x, x: x.x || x.s, b: x.x ? x.b : x.sb })), { fjoldi: 12, lokatexti: 'Spurningar' })
  useEffect(() => { const f = () => { const s = lesa(); if (!s) return; setSt(s); setVerk(VERK0); setVilla(null); if (s.ham !== 'orka') setO2(true); if (s.ham !== 'protein') setOll(false) }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  useEffect(() => leikur.haetta(), [ham])
  const breyta = (v: Partial<Verk>) => setVerk({ ...verk, ...v }), fara = (x: number) => { location.hash = `/fruman/protein/${x + 1}` }, skref = (x: number) => { const s = `/fruman/orka${x < 0 ? '' : `/${HLEID[x][0]}`}`; if (hs < 0 && x >= 0) stokkva(s); else location.hash = s }
  /** Smellt á hluta í myndinni. Sé hann á annarri síðu man til baka hvaðan var farið. */
  const velja = (id: Hluti) => { const s = slodin(id); if (id === valid) return; if (!st.ham || hopur?.[2].includes(id)) location.hash = s; else stokkva(s) }
  const simi = useMemo<Horn>(() => { const x = 0.9 + (n - 5.5) * 0.62; return { fra: [x + 0.6, 0.6, 9.6], a: [x, 0.2, 0] } }, [n])
  let blad: ReactNode, sena: ReactNode, horn = OLL, nidri: ReactNode = null, lyk: string = ham, sk = 'fruma', min = 1.4, stadur: string | undefined
  if (ham === 'orka') nidri = <ol className="leidarkort">{['Í frumunni', ...HLEID.map(([, t]) => t)].map((t, m) => <li key={t} className={m <= hs ? 'rautt' : 'skipti'}><button type="button" aria-pressed={m === hs + 1} onClick={() => skref(m - 1)}>{t}</button></li>)}</ol>
  if (ham === 'heild') { lyk = 'oll'; const v = innerWidth; horn = v < 760 ? SIMI : v < 1250 ? { ...VITT, fra: [VITT.fra[0], VITT.fra[1], VITT.fra[2] * 1250 / v] } : VITT; sena = <Snid nofn={v < 760 ? ADAL : v < 1000 ? [] : NOFN} onVelja={velja} />
    blad = <><h2>Hver fruma er lifandi</h2><Mal>Öll líffæri eru gerð úr frumum sem vinna saman, og hver gerð er sniðin að sínu verki. Himnan heldur innihaldinu saman, kjarninn geymir erfðaefnið og frumulíffærin smíða, brenna eldsneyti og taka til. <H b="Gu 3, 12, 14–18" /></Mal>
      <Mal>Allt þetta gengur fyrir orku. Klárist hún stöðvast dælurnar í himnunni, vatn streymir inn og fruman bólgnar. Vari það of lengi deyr hún. <H b="Ro 8, 12, 13" /></Mal><Mal className="smatt">Smelltu á hluta til að sjá hvað hann gerir.</Mal></> }
  else if (valid && (ham !== 'orka' || hs < 0)) {
    const s = HLUTAR.find((x) => x.id === valid)!, l = hopur![2], naest = l[l.indexOf(valid) + 1], sida = HAMIR[HAMIR.findIndex(([h]) => h === ham) + 1]
    horn = s.horn; lyk = `s${valid}${verk.slett}${verk.grind}`; stadur = s.n
    sena = <Snid sveima valid={valid} verk={verk} onVelja={velja} />
    const hnappar = <T extends string>(o: Record<T, [string, string]>, nu: T, f: (x: T) => void) => <div className="takkar">{(Object.keys(o) as T[]).map((x) => <button key={x} type="button" aria-pressed={x === nu} onClick={() => f(x)}>{o[x][0]}</button>)}</div>
    const reykir = valid === 'bifhar' && verk.nikotin
    const texti = valid === 'slett' ? SLETT[verk.slett][1] : valid === 'grind' ? GRIND[verk.grind][1] : valid === 'bifhar' ? (verk.nikotin ? 'Nikótín úr sígarettureyk lamar bifhárin. Þá berst slímið illa upp og safnast fyrir í öndunarveginum, með ryki og bakteríum. Það ýtir undir langvinna sýkingu.' : 'Bifhárin slá í takt og ýta slími og ryki eftir yfirborðinu. Þau hreinsa öndunarveginn og flytja eggfrumuna eftir eggjaleiðaranum.') : s.x
    blad = <>{l.length > 1 && <Takkar merki="Sýn" kostir={l.map((x) => [x, heiti(x)])} gildi={valid} velja={velja} />}<h2>{reykir ? 'Hvað ef þú reykir?' : s.n}</h2>{!reykir && <p className="undirtitill">{s.h}</p>}<Mal>{texti} <H b={reykir ? 'Gu 517' : s.b} r={reykir ? undefined : s.r} /></Mal>
      {valid === 'slett' && hnappar(SLETT, verk.slett, (x) => breyta({ slett: x }))}{valid === 'grind' && hnappar(GRIND, verk.grind, (x) => breyta({ grind: x }))}
      {valid === 'bifhar' && <div className="takkar"><button type="button" aria-pressed={verk.nikotin} onClick={() => breyta({ nikotin: !verk.nikotin })}>{verk.nikotin ? 'Hætta að reykja' : 'Hvað ef þú reykir?'}</button></div>}
      {valid === 'hvatberi' && <><div className="takkar"><button type="button" aria-pressed={verk.vinna} onClick={() => breyta({ vinna: !verk.vinna })}>Láta frumuna vinna meira</button></div><ul className="lykill i-rod"><li><i style={{ background: '#7fd0ff' }} />Súrefni inn</li><li><i style={{ background: '#ffe24a' }} />ATP út</li></ul></>}
      {(valid === 'golgi' || valid === 'kornott' || valid === 'netkorn') && <div className="takkar"><button type="button" onClick={() => stokkva(`/fruman/protein/${valid === 'golgi' ? 5 : valid === 'kornott' ? 3 : 2}`)}>Fylgja próteini</button></div>}
      {valid === 'leysikorn' && <div className="takkar"><button type="button" onClick={() => breyta({ lota: verk.lota + 1 })}>{verk.lota ? 'Aftur' : 'Gefa því gamlan hvatbera'}</button></div>}
      {valid === 'peroxikorn' && <ul className="lykill i-rod"><li><i style={{ background: '#d8c070' }} />Efni sem oxast</li><li><i style={{ background: '#ff5a4a' }} />H₂O₂</li><li><i style={{ background: '#6ac0ff' }} />Vatn og súrefni</li></ul>}
      <Mal className="smatt">{s.s} <H b={s.sb} /></Mal><div className="takkar">{ham === 'orka' ? <button type="button" className="adal" onClick={() => skref(0)}>Fara inn</button> : naest ? <button type="button" className="adal" onClick={() => velja(naest)}>Áfram: {heiti(naest)}</button> : <button type="button" className="adal" onClick={() => { location.hash = `/fruman/${sida[0]}` }}>Áfram: {sida[1]}</button>}{s.slod && <button type="button" onClick={() => { location.hash = `/${s.slod![0]}` }}>Kaflinn {s.slod[1]}</button>}</div></>
  } else if (ham === 'protein') {
    stadur = LEID[i]
    lyk = `p${i}${i === 0 ? (n >= 12 ? 'b' : '') : i === 1 ? `${k}${laus}` : i === 7 ? endir : ''}`
    nidri = <ol className="leidarkort">{LEID.map((x, m) => <li key={x} className={m < i ? 'rautt' : 'skipti'}><button type="button" aria-pressed={m === i} onClick={() => fara(m)}>{x}</button></li>)}</ol>
    const afram = <button type="button" className="adal" onClick={() => fara(i + 1)}>Áfram</button>
    if (i === 0) {
      sk = 'umritun'; horn = innerWidth < 760 && n < 12 ? simi : HORN.umritun; min = 3; sena = <Umritun n={n} />; const nu = SNIDMAT[n]
      blad = n < 12 ? <><h2>Lestu genið</h2><Mal>DNA situr öruggt inni í kjarnanum. Þess vegna opnar RNA-pólýmerasi helixinn og afritar genið í mRNA. Hvaða RNA-basi parast við <b>{nu}</b>? <H b="Al 226" /></Mal>{n === 0 && <Mal className="smatt">Próteinin vinna næstum öll verk frumunnar. Fylgdu einu þeirra frá uppskriftinni í DNA og þangað sem það er notað. <H b="Al 121" /></Mal>}<div className="takkar">{['A', 'U', 'G', 'C'].map((s) => <button key={s} type="button" onClick={() => { if (PAR[nu] === s) { setN(n + 1); setVilla(null) } else setVilla(s) }}>{s}</button>)}<button type="button" onClick={() => { setN(12); setVilla(null) }}>Klára</button></div><p className={villa ? 'domur rangt' : 'smatt'}>{villa ? `${villa} passar ekki við ${nu}.` : n === 0 ? 'C og G parast. T í DNA gefur A. A í DNA gefur U, því RNA er ekki með T.' : `${n} af 12 bösum komnir`}</p></> : <><h2>Uppskriftin er tilbúin</h2><Mal>RNA-pólýmerasi lýkur umrituninni. Þráðurinn fær hlífðarhettu og hala, innraðir eru klipptar burt en útraðir splæstar saman áður en fullgert mRNA fer út um kjarnagat. <H b="Al 233, 235, 495" /></Mal><Mal className="smatt">Þrír basar í röð mynda einn tákna (kóðon) sem segir til um eina amínósýru. <H b="Al 242" /></Mal><div className="takkar">{afram}<button type="button" onClick={() => setN(0)}>Aftur</button></div></>
    } else if (i === 1) {
      sk = 'thyding'; horn = HORN.thyding; min = 3; sena = <Thyding k={k} laus={laus} />
      blad = k < 3 ? <><h2>{k === 0 ? 'Byrjað á AUG' : `Næsti tákni er ${TAKNAR[k]}`}</h2><Mal>{k === 0 ? 'Litli netkornshlutinn finnur fyrsta AUG-táknann. Veldu tRNA með andtákna sem passar við AUG svo stóri hlutinn geti bæst við.' : 'Rétt tRNA sest í A-sæti, rRNA-kjarnaensím netkornsins tengir amínósýrurnar saman og netkornið færist um einn tákna.'} <H b="Al 247, 248" /></Mal><div className="takkar" data-svor>{KOSTIR[k].map((s) => <button key={s} type="button" onClick={() => { if (s === ANDT[k]) { setK(k + 1); setVilla(null) } else setVilla(s) }}>{s}</button>)}</div><p className={villa ? 'domur rangt' : 'smatt'}>{villa ? `${villa} passar ekki. A parast við U og G við C.` : 'P-sæti heldur keðjunni, A-sæti tekur við næsta tRNA og E-sæti er útgangurinn.'}</p></>
        : <><h2>{laus ? 'Keðjan er laus' : 'UGA er stöðvunartákni'}</h2><Mal>{laus ? 'Netkornið skiptist aftur í tvo hluta og leiðsöguprótein hjálpa nýju keðjunni að brjótast rétt saman. Smíði flestra próteina tekur 20 sekúndur upp í nokkrar mínútur.' : 'Ekkert tRNA passar við stöðvunartáknana (UAA, UAG, UGA). Losunarþáttur sest í A-sætið og sleppir próteininu.'} <H b="Al 248, 249" /></Mal><div className="takkar">{laus ? afram : <button type="button" className="adal" onClick={() => setLaus(true)}>Losa próteinið</button>}<button type="button" onClick={() => { setK(0); setLaus(false) }}>Aftur</button></div>{laus && <Mal className="smatt">Mörg netkorn geta lesið sama mRNA samtímis. Sú röð heitir fjölnetkorn. <H b="Al 249" /></Mal>}</>
    } else {
      const f: Stopp = (['er', 'bola', 'inn', 'sekkir', 'flokkun', endir] as const)[i - 2]; sk = 'pokkun'; min = 3; horn = oll ? PHORN.allt : PHORN[f]; sena = <Pokkun stopp={f} nofn={!oll} />
      const leid = <button type="button" aria-pressed={oll} onClick={() => setOll(!oll)}>Sjá alla leiðina</button>
      const T: [string, string, string, string[]?, string?][] = [
        ['Inn í kornótta netið', 'Netkornið situr á frymisnetinu og þræðir keðjuna inn um göng í himnunni. Þar inni brotnar hún saman með hjálp leiðsögupróteina og fær fyrstu sykrukeðjurnar.', 'Al 503, 509', ['lopez19'], 'Kornótta frymisnetið er framhald af ytri kjarnahimnunni.'],
        ['Flutningsbóla losnar', 'Rétt samanbrotin prótein safnast saman, himnan bungar út og klemmist af sem flutningsbóla á leið til Golgi-kerfisins.', 'Al 20, 503, 509', ['lopez19', 'day13'], 'Gæðaeftirlit frymisnetsins heldur eftir próteinum sem eru ekki rétt samanbrotin.'],
        ['Golgi tekur við', 'Flutningsbólurnar renna saman við móttökuhlið Golgi-kerfisins og skila próteinunum inn í fyrsta sekkinn.', 'Al 503, 511', ['day13'], 'Golgi-kerfið er venjulega stafli af fjórum eða fleiri flötum sekkjum.'],
        ['Gegnum sekkina', 'Ensím í röð í hverjum sekk breyta sykrukeðjum glýkópróteina á meðan sekkirnir þroskast og færast í gegnum staflann.', 'Al 511', ['willett', 'day13'], 'Þetta líkan heitir sekkjaþroskun og skýrir nákvæma röð efnabreytinganna.'],
        ['Flokkað og pakkað', 'Á losunarhliðinni (trans-Golgi) eru próteinin flokkuð eftir áfangastað og pökkuð í merktar bólur.', 'Al 503, 511', ['day13'], 'Í seytifrumum getur próteinið þéttst allt að 200-falt í seytibólunum.'],
      ]
      if (i < 7) { const [h2, x, b, r, s] = T[i - 2]; blad = <><h2>{h2}</h2><Mal>{x} <H b={b} r={r} /></Mal><Mal className="smatt">{s} <H b={i === 2 ? 'Al 495' : i === 3 ? 'Al 509' : i === 4 ? 'Gu 15' : i === 6 ? 'Al 515' : undefined} r={i === 3 ? ['lopez19'] : i === 5 ? ['ishii16'] : undefined} /></Mal><div className="takkar">{afram}{leid}</div></> }
      else blad = <><h2>Hvert fer það?</h2><Mal>{ENDIR[endir][1]} <H b={ENDIR[endir][2]} /></Mal><div className="takkar">{(Object.keys(ENDIR) as (keyof typeof ENDIR)[]).map((x) => <button key={x} type="button" aria-pressed={x === endir} onClick={() => setEndir(x as 'ut')}>{ENDIR[x][0]}</button>)}</div><div className="takkar">{leid}<button type="button" onClick={() => { setN(0); setK(0); setLaus(false); setOll(false); fara(0) }}>Búa til nýtt prótein</button></div></>
    }
    void RNA
  } else if (ham === 'orka') {
    const [s, t] = HLEID[hs], x = HTEXTI[s]; stadur = t; lyk = `h${hs}${o2}`; sk = 'hvatberi'; horn = HHORN[s]; min = 3; sena = <Hvatberi skref={s} />
    const loft = !o2 && (s === 'rafeindir' || s === 'atp')
    blad = <><h2>{loft ? 'Hvað ef súrefnið vantar?' : x.h}</h2>{loft ? <Mal>{HTEXTI.rafeindir.s} <H b={HTEXTI.rafeindir.sb} /></Mal> : <Mal>{x.x} <H b={x.b} r={x.r} /></Mal>}
      {(s === 'rafeindir' || s === 'atp') && <><div className="takkar"><button type="button" aria-pressed={!o2} onClick={() => setO2(!o2)}>{o2 ? 'Hvað ef súrefnið vantar?' : 'Hleypa súrefni inn'}</button></div></>}
      {s === 'rafeindir' && <ul className="lykill i-rod"><li><i style={{ background: '#ffe95a' }} />Rafeindir</li><li><i style={{ background: '#ff5a55' }} />H⁺</li></ul>}{s === 'atp' && <ul className="lykill i-rod"><li><i style={{ background: '#ff5a55' }} />H⁺</li><li><i style={{ background: '#ffe24a' }} />ATP</li></ul>}
      {s === 'eldsneyti' && <ul className="lykill i-rod"><li><i style={{ background: '#ffb03a' }} />Glúkósi og pýrúvat</li><li><i style={{ background: '#b0b6c4' }} />CO₂</li><li><i style={{ background: '#6fe0ff' }} />NADH</li></ul>}
      {s !== 'rafeindir' && !loft && <Mal className="smatt">{x.s} <H b={x.sb} r={x.sr} /></Mal>}<div className="takkar"><button type="button" className="adal" onClick={() => { if (hs < 3) skref(hs + 1); else location.hash = '/fruman/nidurbrot' }}>{hs < 3 ? 'Áfram' : 'Áfram: Niðurbrotið'}</button></div></>
  } else {
    lyk = `prof${leikur.lykill}`
    blad = <><Takkar merki="Próf" kostir={[['spurningar', 'Spurningar'], ['nofn', 'Nafnaleikur']]} gildi={leikur.virkt ? 'nofn' : 'spurningar'} velja={(x) => { if (x === 'spurningar') leikur.haetta(); else if (!leikur.virkt) leikur.byrja() }} />{leikur.blad ?? <Prof spurningar={SPURN} />}</>
    sena = leikur.virkt ? <Snid valid={leikur.lyst as Hluti | null} nofn={leikur.nofn && leikur.nu ? [leikur.nu as Hluti] : []} onVelja={leikur.smella} /> : <Snid />
  }
  return (
    <Leiksvid titill="Fruman" heim={heim} ham={ham} hamir={HAMIR} onHam={(x) => { location.hash = `/fruman/${x}` }} lykill={lyk} blad={blad} nidri={nidri} stadur={stadur}
      samantekt={<Mal>Fruman er minnsta sjálfstæða eining lífs. Í henni vinna himna, umfrymi, frumulíffæri og kjarni saman eins og skipulögð verksmiðja. Smelltu á hluta til að skoða hann. <H b="Gu 12, 18; Al 16" /></Mal>}>
      <Strigi horn={horn} hlidrun={0.1} ljomi={0.35} max={36} min={min} lysing="Þrívíddarmynd af frumu í sundurskurði"><Suspense fallback={null}><group key={sk}>{sena}</group></Suspense></Strigi>
    </Leiksvid>
  )
}
