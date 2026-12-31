/** Flipinn Hreyfingin. Lögin þrjú: Gera (senan, takkarnir og sleðinn), Skilja (textinn sem fylgir því sem sést) og Kafa (spurningarnar neðst).
 * Undirsíður: teygja, aefa og hringir. Hermunin er í hermun.ts og er einfölduð. */
import { Suspense, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { MJO, Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import { Graf, type Kvardi } from '../ondun/Graf'
import type { P3 } from '../sjukdomar/Senur'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { stokkva } from '../svid/leid'
import { BRU, Heilamynd, HOND, LITLI, LITUR, PUTAMEN, STUKA, SVART, type LEID, type Virkni } from './Heilamynd'
import { Kafa } from './Kafa'
import { GLAS, SV, Skotmark, Teygjan, UPPHAF, byrja, virkni, type Atburdur } from './Teygjan'
import { HLIDRUN, ferd, lesa, naestaLeidretting, type Ferd, type Heili, type P } from './hermun'

type Syn = 'teygja' | 'aefa' | 'hringir'
const SYNIR: [Syn, string][] = [['teygja', 'Teygja sig'], ['aefa', 'Læra af mistökum'], ['hringir', 'Leiðirnar í heilanum']]
const HEILAR: [Heili, string][] = [['heill', 'Heill heili'], ['litli', 'Án litla heila'], ['dopamin', 'Án dópamíns']]
const FERLL: Record<Heili, string> = { heill: '#7fe0b0', litli: '#ffb45a', dopamin: '#a9b8ff' }
const tala = (x: number, n = 1) => x.toFixed(n).replace('.', ',')
const hradaord = (v: number) => (v < 0.25 ? 'hægt' : v < 0.7 ? 'venjulega' : 'hratt')

/* ---------- Teygja sig ---------- */
const TEXTI: Record<Heili, { h: string; x: ReactNode; s?: ReactNode; kafa: [string, ReactNode][] }> = {
  heill: { h: 'Höndin stansar við glasið',
    x: <>Hreyfibörkurinn sendir vöðvunum skipun og litli heili fær afrit af henni. Hann reiknar út hvert höndin er að fara og lætur vöðvana hemla í tæka tíð. <H b="Gu 686, 687" /></>,
    kafa: [
      ['Af hverju þarf heilinn að spá?', <>Boð frá hendinni er alltaf svolítið gamalt þegar það kemst til heilans. Í hraðri hreyfingu er höndin þá komin lengra. Heilinn notar því afrit af eigin skipun til að reikna út hvar höndin er núna. <H b="Gu 687, 688" r={['shadmehr10']} /></>],
      ['Hvernig hemlar litli heili?', <>Boð sem berast til litla heila örva fyrst kjarnana djúpt í honum. Þeir styrkja skipunina. Örstuttu síðar hemja Purkinje-frumur í berkinum sömu kjarna. Þannig kviknar fyrst á hreyfingunni og svo slokknar á henni. <H b="Gu 684, 685, 686" /></>],
      ['Hve margar tengingar þarf í þetta?', <>Hver Purkinje-fruma fær boð frá 80.000 til 200.000 grönnum símum. Litli heili er byggður úr um 30 milljón næstum eins einingum með einni slíkri frumu hver. <H b="Gu 684, 685" /></>],
      ['Af hverju lýsir önnur hlið í hvorum?', <>Vinstri höndin hreyfist. Skipunin kemur úr hægra heilahveli því brautin fer yfir miðjuna neðst í mænukylfu. Litli heili stýrir hins vegar sömu hlið líkamans, svo þar vinnur vinstri hliðin. <H b="Gu 669, 683" /></>],
    ] },
  litli: { h: 'Höndin fer of langt',
    x: <>Enginn vöðvi er lamaður. Skipunin kemst til skila en enginn sér fyrir hvar höndin lendir. Vöðvarnir hemla of seint. Börkurinn leiðréttir líka of seint, svo höndin sveiflast fram og til baka við glasið. <H b="Gu 687, 688, 689" r={['hore91']} /></>,
    s: <>Færðu hraðann niður. Hægar hreyfingar takast mun betur því þá hefur börkurinn tíma til að leiðrétta. <H b="Gu 688, 689" /></>,
    kafa: [
      ['Af hverju er skjálftinn mestur við glasið?', <>Þar þarf mesta nákvæmni og þar eru leiðréttingarnar flestar. Hver þeirra kemur of seint og býr til nýja villu. Sveiflurnar eru um 2 til 6 á sekúndu og hverfa í hvíld. Þetta heitir intention tremor. <H b="Gu 688, 689" r={['lenz02']} /></>],
      ['Hvað gerist í vöðvunum?', <>Vöðvarnir sem toga höndina áfram fara hægt af stað og toga of lengi. Vöðvarnir á móti, sem eiga að hemla, taka of seint við. Þetta hefur verið mælt í olnboga, úlnlið og fingrum. <H r={['hore91']} /></>],
      ['Er þetta kraftleysi?', <>Nei. Rannsakendur gátu líkt eftir hreyfingum fólks með skaddaðan litla heila með því einu að láta spána um þyngd og tregðu handleggsins vera ranga. <H r={['bhanpuri14']} /></>],
      ['Hvað annað breytist?', <>Fólk á erfitt með að snúa lófanum hratt upp og niður til skiptis. Talið verður ójafnt, sum atkvæði sterk og önnur veik. Göngulagið verður óstöðugt. Allt þetta þarf nákvæma tímasetningu. <H b="Gu 689" /></>],
    ] },
  dopamin: { h: 'Höndin fer seint af stað',
    x: <>Djúpkjarnarnir ráða miklu um hve stór og hröð hreyfing verður. Án dópamíns halda þeir of fast aftur af henni. Höndin fer í litlum, hægum skrefum en ratar samt á glasið. <H b="Gu 692, 693; GG 613" r={['mazzoni07']} /></>,
    s: <>Taktu eftir skjálftanum áður en höndin fer af stað. Hann er mestur í hvíld og hverfur á meðan höndin hreyfist. Þetta er það sem gerist í <a href="#/sjukdomar/parkinson">Parkinsonsveiki</a>. <H b="Gu 693; Me 675" /></>,
    kafa: [
      ['Hvernig getur skortur hemlað hreyfingu?', <>Tvær leiðir liggja um djúpkjarnana. Bein leið með D1-viðtaka hleypir hreyfingu af stað. Óbein leið með D2-viðtaka heldur aftur af henni. Dópamín eflir þá fyrri og dregur úr þeirri seinni. Þegar það vantar vinnur hemillinn. Myndin er einfölduð og skýrir ekki öll einkennin. <H b="GG 613" /></>],
      ['Hvaðan kemur dópamínið?', <>Úr taugafrumum í sortukjarna í miðheilanum. Símar þeirra ná upp í gráhýði. Þegar einkenni Parkinsonsveiki koma fram er um þriðjungur til helmingur af þessum frumum farinn. Taugaendarnir í gráhýði hverfa fyrst og þar er meira en helmingur farinn. <H b="Gu 691, 693" r={['padma17', 'fearnley91']} /></>],
      ['Er fólkið ónákvæmt?', <>Nei. Í rannsókn þar sem fólk teygði sig að marki hitti fólk með Parkinsonsveiki jafn vel og aðrir. Það valdi hins vegar síður að hreyfa sig hratt. Höfundarnir telja að dópamín ráði því hve mikla orku heilinn vill leggja í hreyfingu. <H r={['mazzoni07']} /></>],
      ['Hvernig hjálpar lyf?', <>Levódópa kemst inn í heilann og breytist þar í dópamín. Sjáðu leiðina í kaflanum um <a href="#/lyf/levodopa">levódópa</a>. <H b="GG 614" /></>],
    ] },
}
const KV: Kvardi = { ny: 'Staða handar', x: [0, 4.5], y: [-12, 138], xs: [[0, '0'], [1, '1'], [2, '2'], [3, '3'], [4, '4 s']], ys: [[0, 'Byrjar'], [100, 'Glas']] }

/* ---------- Læra af mistökum ---------- */
interface Skot { villa: number; gler: boolean }
function Skotgraf({ s, bid }: { s: Skot[]; bid: boolean }) {
  const n = Math.max(12, s.length + (bid ? 1 : 0)), fra = Math.max(0, n - 24), B = 330, H0 = 150, X = (i: number) => 40 + ((i - fra + 0.5) / Math.min(24, n)) * (B - 48), Y = (v: number) => 74 - v * 4.7, w = (B - 48) / Math.min(24, n)
  return <figure className="ondungraf tilraunir"><svg viewBox={`0 0 ${B} ${H0}`} className="ferilgraf" role="img" aria-label={`Hvar höndin lendir í hverri tilraun. ${s.length ? `Síðast ${tala(Math.abs(s[s.length - 1].villa))} cm frá markinu.` : ''}`}>
    {s.map((q, i) => q.gler && i >= fra ? <rect key={`g${i}`} x={X(i) - w / 2} y={16} width={w + 0.5} height={116} fill="rgba(127,196,255,.13)" /> : null)}
    <path d={`M40 ${Y(0)}H${B - 8}`} className="net" style={{ stroke: 'rgba(127,224,176,.7)' }} /><text x={35} y={Y(0) + 4} textAnchor="end">Mark</text><text x={0} y={11}>Hvar höndin lendir, cm</text><text x={B - 8} y={30} textAnchor="end" opacity={0.7}>til hægri</text><text x={B - 8} y={128} textAnchor="end" opacity={0.7}>til vinstri</text>
    {[-10, 10].map((v) => <g key={v}><path d={`M40 ${Y(v)}H${B - 8}`} className="net" /><text x={35} y={Y(v) + 4} textAnchor="end">10</text></g>)}
    {s.map((q, i) => i >= fra ? <circle key={i} cx={X(i)} cy={Y(q.villa)} r={5} style={{ fill: Math.abs(q.villa) < 1.8 ? '#7fe0b0' : '#ffb45a' }} /> : null)}<text x={B - 8} y={H0 - 3} textAnchor="end">tilraunir</text></svg></figure>
}

/* ---------- Leiðirnar ---------- */
type Hringur = 'skipun' | 'litli' | 'djup'
const HRINGIR: Record<Hringur, { n: string; h: string; x: ReactNode; s?: ReactNode; l: (keyof typeof LEID)[]; m: [string, P3, number][]; kafa: [string, ReactNode][] }> = {
  skipun: { n: 'Skipunin', h: 'Frá berki til handar', l: ['skipun'], m: [['Hreyfibörkur', HOND, -90], ['Brú', BRU, -110], ['Mænukylfa', [0, 6.32, -0.2], 120]],
    x: <>Svæðið fyrir höndina er utarlega í hreyfiberkinum. Símarnir fara niður í gegnum brú og mænukylfu. Neðst í mænukylfunni fara flestir yfir miðjuna og stýra því hendinni hinum megin. <H b="Gu 667, 669" /></>,
    s: <>Leiðina áfram niður mænuna má sjá í <a href="#/maena/brautir">kaflanum um mænuna</a>.</>,
    kafa: [
      ['Af hverju er höndin svona stór í heilanum?', <>Meira en helmingur af hreyfiberkinum stýrir höndum og vöðvunum sem við tölum með. Þar þarf fínustu stjórnina. <H b="Gu 667" /></>],
      ['Kemur öll skipunin úr hreyfiberkinum?', <>Nei, aðeins um þriðjungur símanna. Um þriðjungur kemur úr svæðum framan við hann, þar sem hreyfingar eru undirbúnar. Afgangurinn, um 40%, kemur úr skynberki. <H b="Gu 669" /></>],
    ] },
  litli: { n: 'Um litla heila', h: 'Afrit, samanburður og leiðrétting', l: ['tilLitla', 'fraLitla', 'skyn'], m: [['Hreyfibörkur', HOND, -90], ['Brú', BRU, -110], ['Litli heili', LITLI, 90], ['Stúka', STUKA, -150]],
    x: <>Afrit af skipuninni fer um brúna yfir í litla heila. Þangað koma líka boð frá vöðvum og liðum handarinnar og þau eru blá á myndinni. Litli heili ber þetta saman og sendir leiðréttingu um stúkuna aftur í börkinn. <H b="Gu 682, 683, 687" /></>,
    s: <>Boðin að neðan eru með þeim hröðustu í líkamanum, allt að 120 metrar á sekúndu. <H b="Gu 683" /></>,
    kafa: [
      ['Hvað gerir hver hluti litla heila?', <>Miðjan stýrir bol og hálsi. Svæðin næst henni stýra höndum og fótum. Ystu hlutarnir vinna með berkinum að því að undirbúa og tímasetja næstu hreyfingu. <H b="Gu 682, 687, 688" /></>],
      ['Af hverju fer leiðin tvisvar yfir miðjuna?', <>Hægra hvelið stýrir vinstri hendi en vinstri hlið litla heila sér um sömu hönd. Boðin þurfa því að fara yfir á leiðinni til litla heila og aftur á leiðinni til baka. <H b="Gu 682, 683" /></>],
    ] },
  djup: { n: 'Um djúpkjarna', h: 'Hve stórt og hve hratt', l: ['tilDjup', 'fraDjup', 'dop'], m: [['Hreyfibörkur', HOND, -90], ['Gráhýði', PUTAMEN, -130], ['Stúka', STUKA, 170], ['Sortukjarni', SVART, 130]],
    x: <>Börkurinn spyr djúpkjarnana og svarið kemur um stúkuna til baka. Í hvíld halda djúpkjarnarnir aftur af stúkunni. Þegar þeir sleppa kemst hreyfingin af stað. Dópamín úr sortukjarna auðveldar það og er gult á myndinni. <H b="Gu 690, 692; GG 613" /></>,
    s: <>Dragðu úr dópamíninu og sjáðu boðin frá stúkunni fækka.</>,
    kafa: [
      ['Hvaða hlutar eru þetta?', <>Djúpkjarnarnir eru rófukjarni, gráhýði, bleikhnöttur, subthalamic nucleus og sortukjarni. Leiðin um gráhýði sér um lærðar hreyfingar, til dæmis að skrifa eða sparka bolta. Leiðin um rófukjarna tengist frekar hugsun og vali. <H b="Gu 689, 690, 691" /></>],
      ['Hvað gerist ef aðrir hlutar skaddast?', <>Það fer eftir staðnum. Skaði í subthalamic nucleus getur valdið snöggum sveiflum á handlegg eða fæti. Skaði í gráhýði getur valdið smáum kippum. Þá er hemillinn of veikur, öfugt við það sem gerist þegar dópamín vantar. <H b="Gu 691" /></>],
      ['Hver er munurinn á þessu og litla heila?', <>Djúpkjarnarnir hafa áhrif á hvort hreyfing fer af stað, hve stór hún er og hve hröð. Litli heili sér um að hún lendi á réttum stað á réttum tíma. Báðir vinna með berkinum en hvorugur sendir vöðvum skipun beint. <H b="Gu 681, 692" /></>],
    ] },
}

const HORN: Horn = MJO ? { fra: [5.6, 2.5, 5.4], a: [0.1, 0.9, 0.55] } : { fra: [5.4, 2.1, 4.3], a: [0.1, 0.62, -0.25] }, HORN_HEILI: Horn = { fra: [3.6, 1.9, 5.2], a: [0, 0, 0] }
const KH = 1.12, HP: P3 = MJO ? [0.1, 2.75, 0.1] : [0.1, 1.05, -2.15]
const hnit = (k: number, a: P3): P3 => [a[0], a[1] - 6.95 * k, a[2] + 0.1 * k]
const LIFANDI: Virkni = { borkur: () => virkni(0), litli: () => virkni(1), djup: () => virkni(2) }

export default function Hreyfingin({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['teygja', 'aefa', 'hringir'] as const, 'teygja'))
  const [heili, setHeili] = useState<Heili>('heill'), [hradi, setHradi] = useState(0.5), [ut, setUt] = useState<{ a: Atburdur; f: Ferd } | null>(null), [i, setI] = useState(0), frae = useRef(1)
  const [gler, setGler] = useState(false), [heilt, setHeilt] = useState(true), [skot, setSkot] = useState<Skot[]>([]), eftir = useRef(0), leidr = useRef(0), [ganga, setGanga] = useState(false)
  const [hr, setHr] = useState<Hringur>('skipun'), [dop, setDop] = useState(1), dopR = useRef(1); dopR.current = dop

  const teygja = useCallback((h: Heili = heili, v = hradi) => { frae.current++; SV.k = 1; setUt(null); byrja(ferd({ heili: h, hradi: v, upphaf: UPPHAF, glas: [...SV.glas] as P, frae: frae.current })); setI((x) => x + 1) }, [heili, hradi])
  const kasta = useCallback(() => {
    const villa = (gler ? HLIDRUN : 0) + leidr.current, hitti = Math.abs(villa) < 1.8
    SV.k = eftir.current > 0 ? 1.7 : 1; setGanga(true)
    byrja(ferd({ heili: 'heill', hradi: 0.95, upphaf: UPPHAF, glas: hitti ? GLAS : [GLAS[0] - villa, GLAS[1], GLAS[2]], gripa: false })); bidur.current = { villa, gler }
  }, [gler])
  const bidur = useRef<Skot | null>(null), kastaR = useRef(kasta), heiltR = useRef(heilt); kastaR.current = kasta; heiltR.current = heilt
  const atburdur = useCallback((a: Atburdur, f: Ferd) => {
    if (f.gripa) { setUt({ a, f }); return }
    if (a !== 'buid' || !bidur.current) return
    const b = bidur.current; bidur.current = null; leidr.current = naestaLeidretting(leidr.current, b.villa, heiltR.current); setSkot((s) => [...s, b])
    if (eftir.current > 0) { eftir.current--; kastaR.current() } else setGanga(false)
  }, [])
  // Fyrsta ferðin fer sjálf af stað þegar síðan opnast og þegar skipt er um heila.
  const fyrst = useRef(true)
  useEffect(() => { SV.glas = [...GLAS]; SV.gengur = SV.slod = false; eftir.current = 0; bidur.current = null; setGanga(false); setUt(null); if (syn !== 'teygja') { SV.f = ferd({ heili: 'heill', hradi: 0.9, upphaf: UPPHAF, glas: GLAS, gripa: false }); return } const id = setTimeout(() => teygja(), fyrst.current ? 1600 : 300); fyrst.current = false; return () => clearTimeout(id) }, [syn])
  const F = SV.f, vidmid = useMemo(() => ferd({ heili: 'heill', hradi, upphaf: F.upphaf, glas: F.glas }), [i, hradi])
  const T = TEXTI[heili], R = HRINGIR[hr]
  const nidurstada = ut && (ut.f.velt !== null ? ut.f.yfir < 3.4 ? 'Höndin rakst í glasið og velti því.' : `Höndin fór ${tala(ut.f.yfir, 0)} cm fram yfir og velti glasinu.` : ut.f.nad !== null ? `Höndin náði glasinu á ${tala(ut.f.nad)} sekúndum${ut.f.yfir > 0.6 ? ` og fór mest ${tala(ut.f.yfir)} cm fram yfir` : ''}.` : null)
  const s0 = skot[skot.length - 1], sidast = s0 && (Math.abs(s0.villa) < 1.8 ? 'Höndin hitti á markið.' : `Höndin lenti ${tala(Math.abs(s0.villa))} cm ${s0.villa > 0 ? 'til hægri' : 'til vinstri'} við markið.`)
  const laert = gler && skot.filter((q) => q.gler).length > 3 && Math.abs(s0?.villa ?? 9) < 2.5, eftirhrif = !gler && s0 && !s0.gler && s0.villa < -2.5, tekin = !gler && s0?.gler && leidr.current < -4

  const blad = <>
    <Takkar merki="Sýn" kostir={SYNIR} gildi={syn} velja={setSyn} />
    {syn === 'teygja' && <>
      <Takkar merki="Heilinn" kostir={HEILAR} gildi={heili} velja={(h) => { setHeili(h); teygja(h) }} />
      <h2>{T.h}</h2><Mal>{T.x}</Mal>
      <button type="button" className="adal" onClick={() => teygja()}>Teygja sig í glasið</button>
      <Sledi n="Hraði" v={hradi} set={(v) => setHradi(v)} step={0.05} gildi={hradaord(hradi)} />
      <Graf key={i} k={KV} xn="tími" lysing="Hve langt höndin er komin að glasinu eftir tíma" ferlar={() => [{ n: HEILAR.find(([h]) => h === F.heili)![1], l: FERLL[F.heili], f: (x) => lesa(F.s, Math.min(x, F.tilbaka)) * 100 }, ...(F.heili === 'heill' ? [] : [{ n: 'Heill heili', l: FERLL.heill, brot: true, f: (x: number) => lesa(vidmid.s, Math.min(x, vidmid.tilbaka)) * 100 }])]} punktur={() => (SV.gengur && SV.t > 0 && SV.t < Math.min(4.5, F.tilbaka) ? [SV.t, Math.max(-12, Math.min(138, lesa(F.s, SV.t) * 100))] : null)} />
      {nidurstada && <p className="domur" role="status">{nidurstada}</p>}
      {T.s && <Mal>{T.s}</Mal>}
      <Mal className="smatt">Dragðu glasið til á borðinu. Hermunin er einfölduð og sýnir mynstrið en ekki mælingar.</Mal>
      <div className="takkar"><button type="button" onClick={() => stokkva('/maena/brautir')}>Brautirnar niður mænuna</button></div>
      <Kafa key={heili} sp={T.kafa} />
    </>}
    {syn === 'aefa' && <>
      <h2>{tekin ? 'Teygðu þig nú án gleraugnanna' : !gler && !eftirhrif ? 'Settu upp gleraugun' : eftirhrif ? 'Nú er villan öfug' : laert ? 'Litli heili hefur lært' : heilt ? 'Hver villa lagar þá næstu' : 'Villan breytist varla'}</h2>
      <Mal>{tekin ? <>Gleraugun eru farin og markið sést á réttum stað. Skipunin sem litli heili lagaði er samt enn í gildi. Hvar heldur þú að höndin lendi?</> : !gler && !eftirhrif ? <>Gleraugun beygja ljósið svo markið virðist vera {HLIDRUN} cm lengra til hægri. Höndin fer þangað sem augun segja. Teygðu þig í markið nokkrum sinnum og fylgstu með punktunum. <H r={['martin96']} /></> : eftirhrif ? <>Gleraugun eru farin en litli heili leiðréttir enn. Þess vegna lendir höndin hinum megin við markið. Það sýnir að skipunin sjálf breyttist. Þetta var ekki meðvituð leiðrétting. <H r={['martin96', 'shadmehr10']} /></> : heilt ? <>Þegar höndin lendir á röngum stað fær litli heili boð um villuna. Hann breytir skipuninni örlítið fyrir næsta skipti. Eftir nokkrar tilraunir hittir höndin þótt gleraugun séu enn á. <H b="Gu 685, 686, 687" r={['martin96']} /></> : <>Fólk með skaða í þessum hluta litla heila heldur áfram að lenda á sama stað. Það sér villuna en hreyfingin lagast lítið sem ekkert. <H r={['martin96']} /></>}</Mal>
      <div className="takkar"><button type="button" className="adal" disabled={ganga} onClick={() => { eftir.current = 0; kasta() }}>Teygja sig</button><button type="button" disabled={ganga} onClick={() => { eftir.current = 7; kasta() }}>Átta sinnum í röð</button></div>
      <Takkar merki="Gleraugu" kostir={[['af', 'Án gleraugna'], ['a', 'Með gleraugu']]} gildi={gler ? 'a' : 'af'} velja={(v) => setGler(v === 'a')} />
      <Takkar merki="Litli heili" kostir={[['heill', 'Heill litli heili'], ['skaddadur', 'Skaddaður']]} gildi={heilt ? 'heill' : 'skaddadur'} velja={(v) => setHeilt(v === 'heill')} />
      <Skotgraf s={skot} bid={ganga} />
      {sidast && !ganga && <p className="domur" role="status">{sidast}</p>}
      {skot.length > 0 && <button type="button" disabled={ganga} onClick={() => { setSkot([]); leidr.current = 0 }}>Byrja upp á nýtt</button>}
      <Kafa sp={[
        ['Hvernig fær litli heili að vita af villunni?', <>Boð um villuna koma frá inferior olive í mænukylfunni eftir climbing fibers. Hver þeirra vefur sig um 5 til 10 Purkinje-frumur. Þegar þeir senda boð breytist hve næmar frumurnar eru fyrir hinum boðunum sem berast um leið. <H b="Gu 684, 685, 686" /></>],
        ['Er þetta sama kunnáttan og að hitta?', <>Ekki alveg. Sumir með skaða neðst í litla heila gátu ekki lært á gleraugun en hreyfðu sig samt eðlilega. Aðrir með skaða ofar skulfu en lærðu. Þetta eru því ólíkir hlutar litla heila. <H r={['martin96']} /></>],
        ['Hvar nýtist þetta í daglegu lífi?', <>Líkaminn breytist stöðugt. Vöðvar þreytast, hendur stækka og hlutir eru misþungir. Heilinn þarf því sífellt að stilla skipanirnar eftir því hvernig síðasta hreyfing tókst. <H r={['shadmehr10']} /></>],
      ]} />
    </>}
    {syn === 'hringir' && <>
      <Takkar merki="Leið" kostir={(['skipun', 'litli', 'djup'] as Hringur[]).map((k) => [k, HRINGIR[k].n])} gildi={hr} velja={setHr} />
      <h2>{R.h}</h2><Mal>{R.x}</Mal>{hr === 'djup' && <Sledi n="Dópamín" v={dop} set={setDop} gildi={dop > 0.75 ? 'eðlilegt' : dop > 0.3 ? 'minna' : 'mjög lítið'} />}{R.s && <Mal>{R.s}</Mal>}<Kafa key={hr} sp={R.kafa} />
    </>}
  </>
  const v2: Virkni = { borkur: () => (hr === 'skipun' ? 0.95 : hr === 'djup' ? 0.15 + 0.6 * dopR.current : 0.6), litli: () => (hr === 'litli' ? 0.95 : 0.05), djup: () => (hr === 'djup' ? 0.85 : 0.05), dop: () => dopR.current * 0.95, stuka: () => (hr === 'djup' ? 0.08 + 0.87 * dopR.current : hr === 'litli' ? 0.7 : 0.05) }
  const an = syn === 'teygja' ? (heili === 'heill' ? undefined : heili) : heilt ? undefined : 'litli'
  return <Leiksvid {...ramma} lykill={syn + (syn === 'hringir' ? hr : '')} blad={blad}>
    <Strigi horn={syn === 'hringir' ? HORN_HEILI : HORN} hlidrun={0.12} min={2} max={18} ljomi={0.3} lysing={syn === 'hringir' ? 'Gegnsær heili með leiðum boða' : 'Líkami við borð teygir vinstri hönd í glas og gegnsær heili sýnir hvaða svæði vinna'}><Suspense fallback={null}>
      {syn === 'hringir' ? <group scale={1.75} position={hnit(1.75, [0, 0, 0])}><Heilamynd v={v2} leidir={R.l}>{R.m.map(([n, p, h]) => <Merki key={hr + n} position={p} hlid={h} texti={n} flokkur="lina" />)}</Heilamynd></group> : <>
        <Teygjan litur={syn === 'aefa' ? '#ffd27a' : FERLL[heili]} onAtburdur={atburdur} onFaera={syn === 'teygja' ? () => teygja() : undefined} mark={syn === 'aefa'} gleraugu={syn === 'aefa' && gler}>
          {syn === 'aefa' && gler && <Skotmark x={GLAS[0] - HLIDRUN} daufur><Merki position={MJO ? [0.35, -1, 0.4] : [-0.35, 0, 0.95]} texti="Hér sjá augun markið" flokkur="daufur" /></Skotmark>}
        </Teygjan>
        <group scale={KH} position={hnit(KH, HP)}><Heilamynd v={LIFANDI} an={an} leidir={['skipun', 'tilLitla', 'fraLitla', 'skyn', 'tilDjup', 'fraDjup', 'dop']}>
          <Merki position={HOND} hlid={MJO ? 0 : -60} texti="Hreyfibörkur" flokkur={MJO ? 'daufur' : 'lina'} /><Merki key={`l${an}`} position={[0.42, 6.55, -0.55]} hlid={MJO ? 0 : 60} texti={an === 'litli' ? syn === 'aefa' ? 'Litli heili skaddaður' : 'Litli heili óvirkur' : 'Litli heili'} flokkur={an === 'litli' ? 'lina fremst' : MJO ? 'daufur' : 'lina'} />{(!MJO || an === 'dopamin') && <Merki key={`d${an}`} position={[0.3, 7.12, 0.2]} hlid={-150} texti={an === 'dopamin' ? 'Ekkert dópamín' : 'Djúpkjarnar'} flokkur={an === 'dopamin' ? 'lina fremst' : 'lina'} />}
        </Heilamynd></group>
      </>}
    </Suspense></Strigi>
  </Leiksvid>
}
