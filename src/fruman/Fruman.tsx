import { Suspense, useMemo, useState, type ReactNode } from 'react'
import { H } from '../components/Smatt'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { useNafnaleikur } from '../svid/Nafnaleikur'
import { Prof } from '../svid/Prof'
import { ANDT, KOSTIR, PAR, RNA, SNIDMAT, TAKNAR, Thyding, Umritun } from './Erfdir'
import { HLUTAR, SPURN, type Hluti } from './gogn'
import Hvatberi, { HHORN, HV, type HSkref } from './Hvatberi'
import Pokkun, { PHORN, type Stopp } from './Pokkun'
import { Snid, VERK0, type Verk } from './Snid'

type Ham = 'skoda' | 'hvatberi' | 'protein' | 'prof'
const VITT: Horn = { fra: [1.5, 1.1, 27], a: [-0.75, -1.1, 0] }, OLL: Horn = { fra: [2.4, 1.2, 20], a: [-0.1, -0.6, 0] }, HORN: Record<string, Horn> = {
  umritun: { fra: [1.4, 0.6, 14], a: [0.5, 0.2, 0] }, thyding: { fra: [1.4, 0.6, 16.5], a: [0.5, 0, 0] },
}
const LEID = ['Umritun', 'Þýðing', 'Kornótta netið', 'Flutningsbóla', 'Inn í Golgi', 'Gegnum sekkina', 'Flokkun', 'Áfangastaður']
/** Frumulíffærin í röð eftir því hvað þau gera. */
const FLOKKAR: [string, Hluti[]][] = [['Mörk', ['himna', 'umfrymi']], ['Stjórn', ['kjarni', 'kjarnakorn', 'litni']], ['Framleiðsla', ['netkorn', 'kornott', 'slett', 'golgi']], ['Orka', ['hvatberi']], ['Niðurbrot', ['leysikorn', 'peroxikorn', 'proteasom']], ['Lögun og hreyfing', ['grind', 'geislaskaut', 'bifhar', 'ortotur']]]
const HLEID: [HSkref, string][] = [['himnur', 'Tvær himnur'], ['eldsneyti', 'Eldsneytið'], ['rafeindir', 'Rafeindirnar'], ['atp', 'ATP verður til']]
const HTEXTI: Record<HSkref, { h: string; x: string; b: string; r?: string[]; s: string; sb: string; sr?: string[] }> = {
  himnur: { h: 'Tvær himnur, eitt orkuver', x: 'Ytri himnan er slétt. Sú innri leggst í fellingar sem heita kambar. Inni í þeim er kvika með ensímum, nokkrum genum og netkornum.', b: '53', s: 'Kambarnir gefa risastórt yfirborð fyrir efnahvörfin sem búa til ATP.', sb: '53' },
  eldsneyti: { h: 'Eldsneytið kemur inn', x: 'Glúkósi klofnar í tvær pýrúvatsameindir í frumuvökvanum. Þær fara inn í hvatberann. Krebs-hringurinn í kvikunni losar koltvísýring og hleður NADH og FADH₂ með rafeindum.', b: '488', s: 'Koltvísýringurinn fer í blóðið og þú andar honum frá þér.', sb: '488' },
  rafeindir: { h: 'Rafeindir knýja dælurnar', x: 'NADH skilar rafeindum í rafeindaflutningskeðjuna. Þær ganga á milli próteinfléttna í innri himnunni og orkan dælir H⁺ inn í kambinn. Súrefni tekur við rafeindunum í lokin og verður að vatni.', b: '488', r: ['davies11'], s: 'Prófaðu að taka súrefnið. Þá kemst engin rafeind áfram og dælurnar stoppa.', sb: '488' },
  atp: { h: 'Hringurinn snýst', x: 'H⁺ streymir aftur út í kvikuna í gegnum ATP-synþasa. Straumurinn snýr hringnum og í höfðinu tengist fosfat við ADP. Þannig verður ATP til.', b: '488', r: ['davies11', 'kuhlbrandt'], s: 'ATP-synþasar sitja í röðum á brún kambanna. Ein glúkósasameind gefur 30 eða 32 ATP.', sb: '488', sr: ['davies11'] },
}
const SLETT: Record<Verk['slett'], [string, string]> = { afeitrun: ['Afeitrun', 'Ensím í lifrarfrumum gera lyf, alkóhól og önnur skaðleg efni óvirk.'], fita: ['Fita og sterar', 'Hér verða fitusýrur til og sterar eins og estrógen og testósterón.'], kalsium: ['Kalkgeymsla', 'Í vöðvafrumum geymir það kalkjónir. Þegar þær losna dregst vöðvinn saman.'] }
const GRIND: Record<Verk['grind'], [string, string]> = { allt: ['Allir', 'Þrjár gerðir próteinþráða halda lögun frumunnar og hreyfa hluti innan hennar.'], or: ['Örþræðir', 'Grennstir og mest út við himnuna. Þeir styrkja frumuna, halda örtotum uppi og taka þátt í vöðvasamdrætti og skriði frumna.'], milli: ['Milliþræðir', 'Miðlungsþykkir. Þeir þola tog, halda kjarnanum á sínum stað og festa frumur saman.'], pip: ['Örpíplur', 'Stærstar og holar að innan. Þær flytja bólur og litninga og eru innan í bifhárum og svipum.'] }
const ENDIR: Record<string, [string, string, string]> = { ut: ['Út úr frumunni', 'Bólan rennur saman við himnuna og tæmist út. Það heitir útfrymun. Brisfrumur losa insúlín svona.', '48, 52'], himna: ['Í frumuhimnuna', 'Próteinið verður hluti af himnunni, í stað þess sem tapast.', '52'], leysi: ['Í leysikorn', 'Ensímin verða hluti af leysikorni og melta þar.', '52'] }
const NOFN: Hluti[] = HLUTAR.map((x) => x.id).filter((x) => x !== 'umfrymi')

export default function Fruman({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState<Ham>('skoda'), [valid, setValid] = useState<Hluti | null>(null), [verk, setVerk] = useState<Verk>(VERK0), [sja, setSja] = useState(() => innerWidth >= 760), [i, setI] = useState(0), [n, setN] = useState(0), [k, setK] = useState(0), [villa, setVilla] = useState<string | null>(null), [laus, setLaus] = useState(false), [endir, setEndir] = useState<'ut' | 'himna' | 'leysi'>('ut'), [hs, setHs] = useState(0), [o2, setO2] = useState(true), [oll, setOll] = useState(false)
  HV.o2 = o2
  const leikur = useNafnaleikur(HLUTAR.filter((x) => x.id !== 'umfrymi').map((x) => ({ ...x, x: x.x || x.s, b: x.x ? x.b : x.sb })), { fjoldi: 12 })
  const velja = (id: Hluti | null) => { setValid(id); setVerk({ ...VERK0, lota: 0 }) }, breyta = (v: Partial<Verk>) => setVerk({ ...verk, ...v }), fara = (x: number) => { setI(x); setVilla(null) }
  const simi = useMemo<Horn>(() => { const x = 0.9 + (n - 5.5) * 0.62; return { fra: [x + 0.6, 0.6, 9.6], a: [x, 0.2, 0] } }, [n])
  let blad: ReactNode, sena: ReactNode, horn = OLL, nidri: ReactNode = null, lyk: string = ham, sk = 'fruma', min = 1.4
  if (ham === 'skoda') {
    if (!leikur.virkt) nidri = <div className="hlutaval" role="group" aria-label="Frumulíffærin">{FLOKKAR.map(([n, l]) => <div key={n}><span>{n}</span><p>{l.map((id) => <button key={id} type="button" aria-pressed={valid === id} onClick={() => velja(valid === id ? null : id)}>{HLUTAR.find((x) => x.id === id)!.n}</button>)}</p></div>)}</div>
    const s = HLUTAR.find((x) => x.id === valid), kv = leikur.virkt ? (leikur.lyst as Hluti | null) : valid
    lyk = leikur.lykill || `s${valid}${verk.slett}${verk.grind}`; if (s && !leikur.virkt) horn = s.horn; else if (sja && !leikur.virkt) horn = VITT
    sena = <Snid sveima={!leikur.virkt && (!!valid || !sja)} valid={kv} verk={verk} nofn={leikur.virkt ? (leikur.nofn && leikur.nu ? [leikur.nu as Hluti] : []) : valid ? [] : sja ? NOFN : []} onVelja={(id) => { if (leikur.virkt) leikur.smella(id); else velja(valid === id ? null : id) }} />
    if (leikur.virkt) blad = leikur.blad
    else if (s) {
      const hnappar = <T extends string>(o: Record<T, [string, string]>, nu: T, f: (x: T) => void) => <div className="takkar">{(Object.keys(o) as T[]).map((x) => <button key={x} type="button" aria-pressed={x === nu} onClick={() => f(x)}>{o[x][0]}</button>)}</div>
      const texti = valid === 'slett' ? SLETT[verk.slett][1] : valid === 'grind' ? GRIND[verk.grind][1] : valid === 'bifhar' ? (verk.nikotin ? 'Nikótín úr sígarettureyk lamar bifhárin. Slímið situr eftir og þess vegna hósta reykingamenn.' : 'Bifhárin slá í takt og ýta slími og ryki eftir yfirborðinu. Þau hreinsa öndunarveginn og flytja eggfrumuna eftir eggjaleiðaranum.') : s.x
      blad = <><button type="button" className="til-baka" onClick={() => velja(null)}>Öll fruman</button><h2>{s.n}</h2><p className="undirtitill">{s.h}</p><p className="meginmal">{texti} <H b={s.b} /></p>
        {valid === 'slett' && hnappar(SLETT, verk.slett, (x) => breyta({ slett: x }))}{valid === 'grind' && hnappar(GRIND, verk.grind, (x) => breyta({ grind: x }))}
        {valid === 'bifhar' && <div className="takkar"><button type="button" aria-pressed={verk.nikotin} onClick={() => breyta({ nikotin: !verk.nikotin })}>Nikótín</button></div>}
        {valid === 'hvatberi' && <><div className="takkar"><button type="button" aria-pressed={verk.vinna} onClick={() => breyta({ vinna: !verk.vinna })}>Láta frumuna vinna meira</button></div><ul className="lykill i-rod"><li><i style={{ background: '#7fd0ff' }} />Súrefni inn</li><li><i style={{ background: '#ffe24a' }} />ATP út</li></ul></>}
        {valid === 'hvatberi' && <div className="takkar"><button type="button" className="adal" onClick={() => { setHs(0); setO2(true); setHam('hvatberi') }}>Fara inn í hvatberann</button></div>}{(valid === 'golgi' || valid === 'kornott' || valid === 'netkorn') && <div className="takkar"><button type="button" className="adal" onClick={() => { fara(valid === 'golgi' ? 4 : valid === 'kornott' ? 2 : 1); setHam('protein') }}>Fylgja próteini</button></div>}
        {valid === 'leysikorn' && <div className="takkar"><button type="button" className="adal" onClick={() => breyta({ lota: verk.lota + 1 })}>{verk.lota ? 'Aftur' : 'Gefa því gamlan hvatbera'}</button></div>}
        {valid === 'peroxikorn' && <ul className="lykill i-rod"><li><i style={{ background: '#d8c070' }} />Efni sem oxast</li><li><i style={{ background: '#ff5a4a' }} />H₂O₂</li><li><i style={{ background: '#6ac0ff' }} />Vatn og súrefni</li></ul>}
        <p className="smatt">{s.s} <H b={s.sb} /></p><div className="takkar"><button type="button" className={['leysikorn', 'hvatberi', 'golgi', 'kornott', 'netkorn'].includes(valid ?? '') ? '' : 'adal'} onClick={() => velja(HLUTAR[(HLUTAR.indexOf(s) + 1) % HLUTAR.length].id)}>Næsti hluti</button>{s.slod && <button type="button" onClick={() => { location.hash = `/${s.slod![0]}` }}>Kaflinn {s.slod[1]}</button>}</div></>
    } else blad = <><h2>Smelltu á frumuhluta</h2><p className="meginmal">Ekkert smærra en fruma er lifandi. Gerðirnar eru um 200. Allar eru úr himnu, umfrymi og kjarna. <H b="40" /></p><div className="takkar"><button type="button" className="adal" onClick={() => { velja(null); leikur.byrja() }}>Nafnaleikur</button><button type="button" aria-pressed={sja} onClick={() => setSja(!sja)}>Sýna nöfn</button></div></>
  } else if (ham === 'protein') {
    lyk = `p${i}${i === 0 ? (n >= 12 ? 'b' : '') : i === 1 ? `${k}${laus}` : i === 7 ? endir : ''}`
    nidri = <ol className="leidarkort">{LEID.map((x, m) => <li key={x} className={m < i ? 'rautt' : 'skipti'}><button type="button" aria-pressed={m === i} onClick={() => fara(m)}>{x}</button></li>)}</ol>
    const afram = <button type="button" className="adal" onClick={() => fara(i + 1)}>Áfram</button>
    if (i === 0) {
      sk = 'umritun'; horn = innerWidth < 760 && n < 12 ? simi : HORN.umritun; min = 3; sena = <Umritun n={n} />; const nu = SNIDMAT[n]
      blad = n < 12 ? <><h2>Lestu genið</h2><p className="meginmal">DNA kemst ekki út úr kjarnanum. Þess vegna er genið afritað í mRNA. Hvaða RNA-basi parast við <b>{nu}</b>? <H b="56" /></p><div className="takkar">{['A', 'U', 'G', 'C'].map((s) => <button key={s} type="button" onClick={() => { if (PAR[nu] === s) { setN(n + 1); setVilla(null) } else setVilla(s) }}>{s}</button>)}<button type="button" onClick={() => { setN(12); setVilla(null) }}>Klára</button></div><p className={villa ? 'domur rangt' : 'smatt'}>{villa ? `${villa} passar ekki við ${nu}.` : n === 0 ? 'C og G parast. T í DNA gefur A. A í DNA gefur U, því RNA er ekki með T.' : `${n} af 12 bösum komnir`}</p></> : <><h2>Uppskriftin er tilbúin</h2><p className="meginmal">RNA-pólýmerasi sleppir á stöðvunarröð. Innraðir eru klipptar burt, útraðir tengdar saman og mRNA fer út um kjarnagat. <H b="56, 57" /></p><p className="smatt">Þrír basar í mRNA mynda einn tákna og hann segir til um eina amínósýru. <H b="56" /></p><div className="takkar">{afram}<button type="button" onClick={() => setN(0)}>Aftur</button></div></>
    } else if (i === 1) {
      sk = 'thyding'; horn = HORN.thyding; min = 3; sena = <Thyding k={k} laus={laus} />
      blad = k < 3 ? <><h2>{k === 0 ? 'Byrjað á AUG' : `Næsti tákni er ${TAKNAR[k]}`}</h2><p className="meginmal">{k === 0 ? 'mRNA sest á litla hluta netkornsins. Veldu tRNA með andtákna sem passar við AUG.' : 'Rétt tRNA sest í A-sæti og amínósýrurnar tengjast. Svo færist netkornið um einn tákna.'} <H b="57" /></p><div className="takkar">{KOSTIR[k].map((s) => <button key={s} type="button" onClick={() => { if (s === ANDT[k]) { setK(k + 1); setVilla(null) } else setVilla(s) }}>{s}</button>)}</div><p className={villa ? 'domur rangt' : 'smatt'}>{villa ? `${villa} passar ekki. A parast við U og G við C.` : 'P-sæti heldur keðjunni, A-sæti tekur við næsta tRNA og E-sæti er útgangurinn.'}</p></>
        : <><h2>{laus ? 'Keðjan er laus' : 'UGA er stöðvunartákni'}</h2><p className="meginmal">{laus ? 'Netkornið skiptist aftur í tvo hluta. Alvöru prótein eru miklu lengri. Netkorn bætir við um 15 amínósýrum á sekúndu.' : 'Ekkert tRNA passar við hann. Þá losnar próteinið.'} <H b="57" /></p><div className="takkar">{laus ? afram : <button type="button" className="adal" onClick={() => setLaus(true)}>Losa próteinið</button>}<button type="button" onClick={() => { setK(0); setLaus(false) }}>Aftur</button></div>{laus && <p className="smatt">Mörg netkorn geta lesið sama mRNA í einu. Það heitir fjölnetkorn. <H b="57" /></p>}</>
    } else {
      const f: Stopp = (['er', 'bola', 'inn', 'sekkir', 'flokkun', endir] as const)[i - 2]; sk = 'pokkun'; min = 3; horn = oll ? PHORN.allt : PHORN[f]; sena = <Pokkun stopp={f} nofn={!oll} />
      const leid = <button type="button" aria-pressed={oll} onClick={() => setOll(!oll)}>Sjá alla leiðina</button>
      const T: [string, string, string, string[]?, string?][] = [
        ['Inn í kornótta netið', 'Netkornið situr á frymisnetinu og þræðir keðjuna inn um göng í himnunni. Þar inni brotnar hún saman í rétta lögun og fær á sig sykrur.', '51, 52', ['lopez19'], 'Kornótta netið er líka kallað hrjúft. Netkornin gefa því áferðina.'],
        ['Flutningsbóla losnar', 'Fullgerð prótein safnast saman og himnan bungar út. Próteinhjúpur utan um bunguna mótar hana í bólu. Hjúpurinn fer af og bólan flýtur að Golgi-kerfinu.', '52', ['lopez19', 'day13'], 'Prótein sem eru ekki rétt samanbrotin fá ekki að fara með.'],
        ['Golgi tekur við', 'Bólurnar renna saman á móttökuhliðinni og verða að nýjum sekk. Próteinin eru nú inni í honum.', '52', ['day13'], 'Sekkirnir í Golgi-kerfi eru flatir, 3 til 20 talsins. Flestar frumur hafa nokkur slík kerfi.'],
        ['Gegnum sekkina', 'Ensím í hverjum sekk breyta sykrunum. Úr verða glýkóprótein og lípóprótein. Sekkirnir færast áfram og þroskast en ensímin fara til baka í litlum bólum.', '52', ['willett', 'day13'], 'Þetta líkan heitir sekkjaþroskun og er víða viðurkennt.'],
        ['Flokkað og pakkað', 'Á losunarhliðinni leysist sekkurinn upp í bólur. Próteinin raðast í þær eftir því hvert þau eiga að fara.', '52', ['day13'], 'Golgi-kerfið er stærra í frumum sem seyta próteinum.'],
      ]
      if (i < 7) { const [h2, x, b, r, s] = T[i - 2]; blad = <><h2>{h2}</h2><p className="meginmal">{x} <H b={b} r={r} /></p><p className="smatt">{s} <H b={i === 2 ? '51' : i === 4 ? '51' : i === 6 ? '52' : undefined} r={i === 3 ? ['lopez19'] : i === 5 ? ['ishii16'] : undefined} /></p><div className="takkar">{afram}{leid}</div></> }
      else blad = <><h2>Hvert fer það?</h2><p className="meginmal">{ENDIR[endir][1]} <H b={ENDIR[endir][2]} /></p><div className="takkar">{(Object.keys(ENDIR) as (keyof typeof ENDIR)[]).map((x) => <button key={x} type="button" aria-pressed={x === endir} onClick={() => setEndir(x as 'ut')}>{ENDIR[x][0]}</button>)}</div><div className="takkar">{leid}<button type="button" onClick={() => { setN(0); setK(0); setLaus(false); setOll(false); fara(0) }}>Búa til nýtt prótein</button></div></>
    }
    void RNA
  } else if (ham === 'hvatberi') {
    const [s, ] = HLEID[hs], x = HTEXTI[s]; lyk = `h${hs}${o2}`; sk = 'hvatberi'; horn = HHORN[s]; min = 3; sena = <Hvatberi skref={s} />
    nidri = <ol className="leidarkort">{HLEID.map(([, t], m) => <li key={t} className={m < hs ? 'rautt' : 'skipti'}><button type="button" aria-pressed={m === hs} onClick={() => setHs(m)}>{t}</button></li>)}</ol>
    blad = <><button type="button" className="til-baka" onClick={() => { setHam('skoda'); velja('hvatberi') }}>Öll fruman</button><h2>{x.h}</h2><p className="meginmal">{x.x} <H b={x.b} r={x.r} /></p>
      {(s === 'rafeindir' || s === 'atp') && <><div className="takkar"><button type="button" aria-pressed={!o2} onClick={() => setO2(!o2)}>{o2 ? 'Taka súrefnið' : 'Hleypa súrefni inn'}</button></div>{!o2 && <p className="domur rangt">Ekkert tekur við rafeindunum. H⁺ hættir að safnast upp og ATP-synþasinn stoppar.</p>}</>}
      {s === 'rafeindir' && <ul className="lykill i-rod"><li><i style={{ background: '#ffe95a' }} />Rafeindir</li><li><i style={{ background: '#ff5a55' }} />H⁺</li></ul>}{s === 'atp' && <ul className="lykill i-rod"><li><i style={{ background: '#ff5a55' }} />H⁺</li><li><i style={{ background: '#ffe24a' }} />ATP</li></ul>}
      {s === 'eldsneyti' && <ul className="lykill i-rod"><li><i style={{ background: '#ffb03a' }} />Glúkósi og pýrúvat</li><li><i style={{ background: '#b0b6c4' }} />CO₂</li><li><i style={{ background: '#6fe0ff' }} />NADH</li></ul>}
      <p className="smatt">{x.s} <H b={x.sb} r={x.sr} /></p><div className="takkar">{hs < 3 ? <button type="button" className="adal" onClick={() => setHs(hs + 1)}>Áfram</button> : <button type="button" onClick={() => { setHs(0); setO2(true) }}>Aftur á byrjun</button>}</div></>
  } else { blad = <Prof spurningar={SPURN} />; sena = <Snid /> }
  return (
    <Leiksvid titill="Fruman" heim={heim} ham={ham} hamir={[['skoda', 'Frumuhlutarnir'], ['hvatberi', 'Inni í hvatbera'], ['protein', 'Leið próteinsins'], ['prof', 'Prófa mig']]} onHam={(x) => { setHam(x); velja(null); fara(0); setHs(0); setO2(true); setOll(false); leikur.haetta() }} lykill={lyk} blad={blad} nidri={nidri}>
      <Strigi horn={horn} hlidrun={0.1} ljomi={0.35} max={28} min={min} lysing="Þrívíddarmynd af frumu í sundurskurði"><Suspense fallback={null}><group key={sk}>{sena}</group></Suspense></Strigi>
    </Leiksvid>
  )
}
