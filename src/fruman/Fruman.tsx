import { Suspense, useMemo, useState, type ReactNode } from 'react'
import { H } from '../components/Smatt'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { useNafnaleikur } from '../svid/Nafnaleikur'
import { Prof } from '../svid/Prof'
import { ANDT, KOSTIR, PAR, RNA, SNIDMAT, TAKNAR, Thyding, Umritun } from './Erfdir'
import { HLUTAR, SPURN, type Hluti } from './gogn'
import { Snid, VERK0, type Ferd, type Verk } from './Snid'

type Ham = 'skoda' | 'protein' | 'prof'
const VITT: Horn = { fra: [1.5, 1.7, 25.4], a: [-0.75, -0.3, 0] }, OLL: Horn = { fra: [2.4, 1.7, 18.6], a: [-0.1, 0.15, 0] }, HORN: Record<string, Horn> = {
  umritun: { fra: [1.4, 0.6, 14], a: [0.5, 0.2, 0] }, thyding: { fra: [1.4, 0.6, 16.5], a: [0.5, 0, 0] }, er: { fra: [0.9, -2.3, 5.4], a: [0.4, -1.95, 0] }, golgi: { fra: [-0.2, -2.1, 5.6], a: [-0.75, -2.35, 0] }, ut: { fra: [0.4, -3.4, 7], a: [-0.3, -3.9, 0] }, himna: { fra: [-1, -2.8, 7.4], a: [-2, -3.3, 0] }, leysi: { fra: [-1.2, -1.9, 6.6], a: [-2.1, -2.5, 0] },
}
const LEID = ['Umritun', 'Þýðing', 'Frymisnetið', 'Golgi-kerfið', 'Áfangastaður']
const SLETT: Record<Verk['slett'], [string, string]> = { afeitrun: ['Afeitrun', 'Ensím í lifrarfrumum gera lyf, alkóhól og önnur skaðleg efni óvirk.'], fita: ['Fita og sterar', 'Hér verða fitusýrur til og sterar eins og estrógen og testósterón.'], kalsium: ['Kalkgeymsla', 'Í vöðvafrumum geymir það kalkjónir. Þegar þær losna dregst vöðvinn saman.'] }
const GRIND: Record<Verk['grind'], [string, string]> = { allt: ['Allir', 'Þrjár gerðir próteinþráða halda lögun frumunnar og hreyfa hluti innan hennar.'], or: ['Örþræðir', 'Grennstir og mest út við himnuna. Þeir styrkja frumuna, halda örtotum uppi og taka þátt í vöðvasamdrætti og skriði frumna.'], milli: ['Milliþræðir', 'Miðlungsþykkir. Þeir þola tog, halda kjarnanum á sínum stað og festa frumur saman.'], pip: ['Örpíplur', 'Stærstar og holar að innan. Þær flytja bólur og litninga og eru innan í bifhárum og svipum.'] }
const ENDIR: Record<string, [string, string, string]> = { ut: ['Út úr frumunni', 'Bólan rennur saman við himnuna og tæmist út. Það heitir útfrymun. Brisfrumur losa insúlín svona.', '48, 52'], himna: ['Í frumuhimnuna', 'Próteinið verður hluti af himnunni, í stað þess sem tapast.', '52'], leysi: ['Í leysikorn', 'Ensímin verða hluti af leysikorni og melta þar.', '52'] }
const NOFN: Hluti[] = HLUTAR.map((x) => x.id).filter((x) => x !== 'umfrymi')

export default function Fruman({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState<Ham>('skoda'), [valid, setValid] = useState<Hluti | null>(null), [verk, setVerk] = useState<Verk>(VERK0), [sja, setSja] = useState(() => innerWidth >= 760), [i, setI] = useState(0), [n, setN] = useState(0), [k, setK] = useState(0), [villa, setVilla] = useState<string | null>(null), [laus, setLaus] = useState(false), [endir, setEndir] = useState<'ut' | 'himna' | 'leysi'>('ut')
  const leikur = useNafnaleikur(HLUTAR.filter((x) => x.id !== 'umfrymi').map((x) => ({ ...x, x: x.x || x.s, b: x.x ? x.b : x.sb })), { fjoldi: 12 })
  const velja = (id: Hluti | null) => { setValid(id); setVerk({ ...VERK0, lota: 0 }) }, breyta = (v: Partial<Verk>) => setVerk({ ...verk, ...v }), fara = (x: number) => { setI(x); setVilla(null) }
  const simi = useMemo<Horn>(() => { const x = 0.9 + (n - 5.5) * 0.62; return { fra: [x + 0.6, 0.6, 9.6], a: [x, 0.2, 0] } }, [n])
  let blad: ReactNode, sena: ReactNode, horn = OLL, nidri: ReactNode = null, lyk: string = ham, sk = 'fruma', min = 1.4
  if (ham === 'skoda') {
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
        {valid === 'leysikorn' && <div className="takkar"><button type="button" className="adal" onClick={() => breyta({ lota: verk.lota + 1 })}>{verk.lota ? 'Aftur' : 'Gefa því gamlan hvatbera'}</button></div>}
        {valid === 'peroxikorn' && <ul className="lykill i-rod"><li><i style={{ background: '#d8c070' }} />Efni sem oxast</li><li><i style={{ background: '#ff5a4a' }} />H₂O₂</li><li><i style={{ background: '#6ac0ff' }} />Vatn og súrefni</li></ul>}
        <p className="smatt">{s.s} <H b={s.sb} /></p><div className="takkar"><button type="button" className={valid === 'leysikorn' ? '' : 'adal'} onClick={() => velja(HLUTAR[(HLUTAR.indexOf(s) + 1) % HLUTAR.length].id)}>Næsti hluti</button>{s.slod && <button type="button" onClick={() => { location.hash = `/${s.slod![0]}` }}>Kaflinn {s.slod[1]}</button>}</div></>
    } else blad = <><h2>Smelltu á frumuhluta</h2><p className="meginmal">Fruman er minnsta lifandi eining líkamans. Gerðirnar eru um 200. Allar eru úr himnu, umfrymi og kjarna. <H b="40" /></p><div className="takkar"><button type="button" onClick={() => velja('himna')}>Himna</button><button type="button" onClick={() => velja('umfrymi')}>Umfrymi</button><button type="button" onClick={() => velja('kjarni')}>Kjarni</button></div><div className="takkar"><button type="button" className="adal" onClick={() => { velja(null); leikur.byrja() }}>Nafnaleikur</button><button type="button" aria-pressed={sja} onClick={() => setSja(!sja)}>Sýna nöfn</button></div></>
  } else if (ham === 'protein') {
    lyk = `p${i}${i === 0 ? (n >= 12 ? 'b' : '') : i === 1 ? `${k}${laus}` : i === 4 ? endir : ''}`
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
      const f: Ferd = i === 2 ? 'er' : i === 3 ? 'golgi' : endir; horn = HORN[f]; sena = <Snid ferd={f} />
      blad = i === 2 ? <><h2>Inn í frymisnetið</h2><p className="meginmal">Netkorn á kornótta frymisnetinu setja próteinið beint inn í holið. Þar er það unnið og flokkað. Flutningsbóla fer svo með það í Golgi-kerfið. <H b="51, 52" /></p><div className="takkar">{afram}</div></>
        : i === 3 ? <><h2>Breytt, flokkað og pakkað</h2><p className="meginmal">Próteinið fer í gegnum sekkina og breytist á leiðinni í glýkóprótein eða lípóprótein. Svo er því pakkað í bólu. <H b="52" /></p><p className="smatt">Golgi-kerfið er stærra í frumum sem seyta próteinum. <H b="52" /></p><div className="takkar">{afram}</div></>
        : <><h2>Hvert fer það?</h2><p className="meginmal">{ENDIR[endir][1]} <H b={ENDIR[endir][2]} /></p><div className="takkar">{(Object.keys(ENDIR) as (keyof typeof ENDIR)[]).map((x) => <button key={x} type="button" aria-pressed={x === endir} onClick={() => setEndir(x as 'ut')}>{ENDIR[x][0]}</button>)}</div><div className="takkar"><button type="button" onClick={() => { setN(0); setK(0); setLaus(false); fara(0) }}>Búa til nýtt prótein</button></div></>
    }
    void RNA
  } else { blad = <Prof spurningar={SPURN} />; sena = <Snid /> }
  return (
    <Leiksvid titill="Fruman" heim={heim} ham={ham} hamir={[['skoda', 'Frumuhlutarnir'], ['protein', 'Færibandið'], ['prof', 'Prófa mig']]} onHam={(x) => { setHam(x); velja(null); fara(0); leikur.haetta() }} lykill={lyk} blad={blad} nidri={nidri}>
      <Strigi horn={horn} hlidrun={0.1} ljomi={0.35} max={28} min={min} lysing="Þrívíddarmynd af frumu í sundurskurði"><Suspense fallback={null}><group key={sk}>{sena}</group></Suspense></Strigi>
    </Leiksvid>
  )
}
