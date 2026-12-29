/** Flipinn Minnið. Lögin þrjú: Gera (senan og takkarnir), Skilja (textinn sem fylgir því sem sést) og Kafa (spurningarnar neðst).
 * Undirsíður: minning, taugamot, gleyma og hugur. Líkönin eru í minni.ts. */
import { Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { MJO, Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import { Graf, type Kvardi } from '../ondun/Graf'
import type { P3 } from '../sjukdomar/Senur'
import { HR } from '../svid/hradi'
import { stokkva } from '../svid/leid'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { GL, Griplan } from './Griplan'
import { Kafa } from './Kafa'
import { BROT, BROTIN, DREKI, HUGUR, Hugurinn, LENGD, MIN, Minnisheili, type Brot } from './Minnisheili'
import { ST, Styrkingin, hefja, lengdRunu, nullstilla } from './Styrkingin'
import { ALDUR, MAELT, borkurinn, dagar, drekinn, eftir, talnarod, upprifjun, type Runa } from './minni'

type Syn = 'minning' | 'taugamot' | 'gleyma' | 'hugur'
const SYNIR: [Syn, string][] = [['minning', 'Ein minning'], ['taugamot', 'Taugamótin'], ['gleyma', 'Að gleyma'], ['hugur', 'Í huganum']]

/* ---------- Ein minning ---------- */
const HEITI: Record<Brot, [takki: string, fall: string, merki: string]> = { lykt: ['Lykt af kleinum', 'Lyktin', 'Lykt'], heyrn: ['Suð í útvarpi', 'Suðið', 'Hljóð'], sjon: ['Eldhúsið', 'Myndin af eldhúsinu', 'Mynd'], snerting: ['Volg kleina í lófa', 'Snertingin', 'Snerting'], gledi: ['Gleðin', 'Gleðin', 'Tilfinning'] }
const KA: Kvardi = { ny: 'Styrkur tengsla', x: [0, 5], y: [0, 1.05], xs: [[0, 'nýtt'], [2, '1 mán.'], [3, '1 ár'], [4, '5 ár'], [4.85, '20 ár']], ys: [] }
const MINNINGAKAFA: [string, ReactNode][] = [
  ['Hvar er minningin geymd?', <>Ekki á einum stað. Myndin er nálægt svæðum sem sjá og hljóðið nálægt svæðum sem heyra. Drekinn geymir hvað á saman. Í rannsókn lærði fólk atburði með stað, manneskju og hlut. Þegar spurt var um tvennt lifnaði líka við svæðið fyrir það þriðja, þótt enginn hefði spurt um það. <H r={['horner15']} /></>],
  ['Hver var H.M.?', <>Henry Molaison fór í aðgerð við flogaveiki árið 1953. Þá var fremri helmingur drekans tekinn báðum megin ásamt svæðum í kring. Eftir það gat hann varla fest nýjar minningar. Hann æfði sig samt að teikna eftir spegilmynd í þrjá daga og gerði færri villur með hverjum degi. Leikni festist því annars staðar en í drekanum. <H b="Gu 706, 708" r={['augustinack14']} /></>],
  ['Af hverju man ég best það sem hreyfði við mér?', <>Mandlan er við hliðina á drekanum. Þegar eitthvað skiptir okkur máli hjálpar noradrenalín minningunni að festast. Í tilraun fékk fólk própranólól, lyf sem lokar viðtökunum, og heyrði svo stutta sögu. Það mundi hversdagslega sögu jafn vel og aðrir en átakanlega sögu verr. <H b="Gu 718" r={['cahill94']} /></>],
  ['Er minningin rétt?', <>Ekki endilega. Rangar upplýsingar sem fólk heyrir eftir á geta blandast við hana. Sumir muna jafnvel flókna atburði sem aldrei urðu. <H r={['loftus05']} /></>],
  ['Losnar gömul minning alveg við drekann?', <>Um það er deilt. Eldri kenningin segir að börkurinn taki alveg við með árunum. Önnur kenning segir að það eigi við um staðreyndir, en drekinn þurfi alltaf að vera með til að upplifa atburðinn aftur í smáatriðum. Myndin hér fylgir eldri kenningunni. <H r={['frankland05', 'moscovitch05', 'meeter04']} /></>],
  ['Er hægt að kveikja á minningu með ljósi?', <>Í músum, já. Rannsakendur merktu frumurnar í drekanum sem voru virkar þegar mýsnar lærðu að óttast. Seinna lýstu þeir á sömu frumur á öðrum stað og mýsnar frusu af hræðslu. <H r={['liu12']} /></>],
]

/* ---------- Taugamótin ---------- */
const RUNUR: [Runa, string][] = [['eitt', 'Eitt boð'], ['hratt', 'Hröð hrina'], ['haegt', 'Hæg runa']]
const svar = (t: number) => (t < 6 ? 0 : (Math.exp(-(t - 6) / 26) - Math.exp(-(t - 6) / 5)) * 1.72)
const KS: Kvardi = { ny: 'Svar frumunnar við einu boði', x: [0, 110], y: [0, 2], xs: [[6, 'boð']], ys: [] }
const TAUGAKAFA: [string, ReactNode][] = [
  ['Af hverju þarf hrinu?', <>Magnesíum situr eins og tappi í NMDA-viðtakanum. Hann losnar aðeins ef himnan er þegar mikið afskautuð. Viðtakinn opnast því bara þegar tvennt gerist í einu: glútamat berst og fruman er þegar örvuð. Þannig getur hún tengt saman það sem gerist á sama tíma. <H b="Me 242, 243, 244" /></>],
  ['Hvað gerir kalsíumið?', <>Það kveikir á ensími sem heitir CaMKII. Ensímið helst virkt þótt kalsíumið hverfi. Fyrir vikið færast fleiri AMPA-viðtakar út í himnuna og sama magn af glútamati hefur meiri áhrif. <H b="Me 245" /></>],
  ['Breytist lögunin líka?', <>Já. Þegar einn griplunabbi var örvaður aftur og aftur stækkaði hann á stuttri stund en nágrannarnir ekki. Litlir nabbar héldust stækkaðir. Þeir stóru breyttust aðeins tímabundið, og höfundarnir telja að þeir geti verið ummerki um gamlar minningar. <H r={['matsuzaki04']} /></>],
  ['Hvernig fannst þetta?', <>Bliss og Lømo örvuðu símabraut inn í drekann í kanínum árið 1973. Eftir stuttar hrinur urðu svörin sterkari í hálftíma og allt upp í tíu klukkustundir. Þetta heitir long-term potentiation. <H r={['bliss73']} /></>],
  ['Hvað veikir taugamót?', <>Hæg og löng runa. Í sneiðum úr dreka rotta veiktust taugamótin við 900 boð sem komu 1 til 3 á sekúndu. AMPA-viðtakar geta þá verið dregnir úr himnunni. Þetta heitir long-term depression. <H b="Me 245" r={['dudek92']} /></>],
  ['Er þetta þá minningin sjálf?', <>Þetta er helsta skýringin á því hvernig heilinn lærir, en hún er að mestu fengin úr dýrum og vefjasneiðum. Til að minning endist lengi þarf fruman líka að búa til ný prótein og breyta taugamótunum. <H b="Gu 707; Me 243, 244" /></>],
]

/* ---------- Að gleyma ---------- */
type Aaetlun = 'aldrei' | 'strax' | 'dreift' | 'eigin'
const DAGAR = [1, 2, 4, 7, 12, 20], AAETLUN: Record<Exclude<Aaetlun, 'eigin'>, number[]> = { aldrei: [], strax: [0.02, 0.05, 0.08], dreift: [1, 4, 12] }
const KG: Kvardi = { ny: 'Það sem situr eftir, %', x: [0, 31], y: [0, 1.04], xs: [[0, '0'], [7, '7'], [14, '14'], [21, '21'], [29.4, 'dagur 31']], ys: [[0, '0'], [0.5, '50'], [1, '100']] }
const GLEYMSKUKAFA: [string, ReactNode][] = [
  ['Hvaðan koma punktarnir?', <>Hermann Ebbinghaus lærði raðir af merkingarlausum atkvæðum árið 1880 og mældi hve mikinn tíma hann sparaði við að læra þær aftur. Eftir 20 mínútur sparaði hann 58%, eftir dag 34% og eftir mánuð 21%. Tilraunin var endurtekin og niðurstaðan birt árið 2015. Ferillinn varð svipaður. <H r={['murre15']} /></>],
  ['Er betra að lesa aftur eða rifja upp?', <>Að rifja upp án þess að kíkja. Í tilraun las einn hópur texta aftur og aftur en annar skrifaði niður það sem hann mundi. Eftir fimm mínútur stóð leshópurinn betur. Eftir viku mundi hinn hópurinn miklu meira. <H r={['roediger06']} /></>],
  ['Hve langt á að líða á milli?', <>Það fer eftir því hve lengi þú vilt muna. Í yfirliti yfir 317 tilraunir lengdist besta bilið eftir því sem lengri tími leið fram að prófinu. <H r={['cepeda06']} /></>],
  ['Er slæmt að gleyma?', <>Nei. Langflest af því sem skynfærin skynja skiptir engu máli. Heilinn lærir að hunsa það sem endurtekur sig án afleiðinga og geymir innan við 1%. <H b="Gu 706, 718" /></>],
  ['Af hverju festist minning ekki strax?', <>Taugamótin þurfa tíma til að breytast. Það tekur 5 til 10 mínútur að festa minningu lauslega og klukkustund eða meira að festa hana vel. Höfuðhögg eða djúp svæfing á þeim tíma getur stöðvað það. <H b="Gu 708" /></>],
]

/* ---------- Í huganum ---------- */
type Stig = 'bid' | 'syna' | 'svara' | 'rett' | 'rangt'
const HUGARKAFA: [string, ReactNode][] = [
  ['Hve mörgu er hægt að halda?', <>Lengi var talað um sjö, plús eða mínus tvo. Þá gat fólk þulið í huganum og búið til búta. Þegar komið er í veg fyrir það ræður fólk við þrjá til fimm hluti. <H r={['miller56', 'cowan01']} /></>],
  ['Af hverju hjálpa bútar?', <>Hver bútur telst sem einn hlutur. Talan 354 er einn bútur ef þú sérð hana sem eina heild. Þess vegna er léttara að muna símanúmer í bútum. <H r={['cowan01']} /></>],
  ['Af hverju hverfur röðin við truflun?', <>Hún lifir aðeins á meðan þú hugsar um hana. Fremsti hluti ennisblaðsins hjálpar til við að halda þræði. Án hans missir fólk hann við minnstu truflun. <H b="Gu 703, 706" /></>],
  ['Hvernig heldur heilinn tölunum?', <>Ein tilgáta er að boðin fari hring eftir hring á milli taugafrumna. Það er teiknað hér sem lykkja. Þetta hefur ekki tekist að sanna. <H b="Gu 706" /></>],
  ['Þarf drekann í þetta?', <>Nei. Fólk án drekans getur haldið tölum í huga í stutta stund. Þær festast bara ekki. <H b="Gu 708, 719" /></>],
]

const HORN_HEILI: Horn = MJO ? { fra: [7.4, 1.3, 2.8], a: [0, 0.35, 0] } : { fra: [6.7, 1.2, 2.5], a: [0, 0, 0] }, HORN_MOT: Horn = MJO ? { fra: [0.6, 2.6, 15], a: [0, 0, 0] } : { fra: [1.8, 3.6, 12.6], a: [0.2, -0.55, 0] }, HORN_GRIPLA: Horn = MJO ? { fra: [0.4, 1.8, 13], a: [0, 0.6, 0] } : { fra: [1.4, 2.2, 13], a: [0.6, 0.3, 0] }
const K = 1.75, STAD: P3 = [0, -6.95 * K, 0.1 * K]

/** Teljari sem fylgir hraðastillingu síðunnar. Nýr kemur í stað þess gamla. */
function useBid() {
  const id = useRef<ReturnType<typeof setInterval> | undefined>(undefined)
  const haetta = useCallback(() => clearInterval(id.current), [])
  const bida = useCallback((s: number, f: () => void) => { clearInterval(id.current); let e = s; id.current = setInterval(() => { e -= HR.stopp ? 0 : 0.05 * HR.k; if (e <= 0) { clearInterval(id.current); f() } }, 50) }, [])
  useEffect(() => haetta, [haetta])
  return { bida, haetta }
}

function useMinning(virk: boolean) {
  const { bida, haetta } = useBid(), [dreki, setDreki] = useState(true), [u, setU] = useState(0), [ut, setUt] = useState<{ k: Brot; m: number } | null>(null), [til, setTil] = useState(false)
  const upplifa = useCallback(() => { setU(0); setUt(null); setDreki(true); Object.assign(MIN, { teg: 'upplifa', t: 0 }); bida(LENGD.upplifa - 0.6, () => setTil(true)) }, [bida])
  const kalla = (k: Brot) => { if (!til) return; Object.assign(MIN, { teg: 'kalla', k, t: 0 }); setUt(null); const m = upprifjun(dagar(u), dreki); bida(2.7, () => setUt({ k, m })) }
  useEffect(() => { if (!virk) return; Object.assign(MIN, { teg: '', t: 99 }); setTil(false); bida(1.3, upplifa); return haetta }, [virk, bida, haetta, upplifa])
  const d = dagar(u), m = ut?.m ?? 0
  MIN.dr = dreki ? drekinn(d) : 0; MIN.bo = borkurinn(d)
  const h = !til ? 'Eftirmiðdagur hjá ömmu' : !ut ? (dreki ? 'Kallaðu minninguna fram' : 'Drekinn er farinn') : m > 0.7 ? (dreki ? 'Eitt brot kveikti á hinum' : 'Gömul minning lifir án drekans') : m > 0.25 ? 'Aðeins hluti kom fram' : `${HEITI[ut.k][1]} vakti ekkert annað`
  const x = !til ? <>Amma steikir kleinur og útvarpið suðar. Lyktin, hljóðið, myndin, snertingin og gleðin lenda hvert á sínum stað í heilanum. Boðin frá þeim mætast í drekanum sem bindur þau saman. <H b="Gu 718, 719" r={['horner15']} /></>
    : !ut ? dreki ? <>Nú er minningin til. Veldu eitt brot, hér eða á heilanum, og fylgstu með hinum. <H r={['horner15']} /></> : <>Brotin eru enn hvert á sínum stað. Veldu eitt og sjáðu hvort hin fylgja með. <H b="Gu 708" /></>
      : m > 0.7 ? dreki ? u < 4 ? <>Boðin fóru í drekann og hann kveikti á hinum brotunum. Þess vegna getur lykt eða lag vakið heilan dag. <H r={['horner15']} /></> : <>Með árunum styrkjast bein tengsl innan barkarins. Þau eru hvítu brautirnar. Drekinn skiptir þá minna máli. <H r={['frankland05']} /></> : <>Tengslin í berkinum duga ein. Fólk sem hefur misst drekann man því margt sem gerðist löngu áður. <H b="Gu 708, 719" r={['frankland05']} /></>
        : m > 0.25 ? <>Tengslin í berkinum eru ekki orðin nógu sterk til að bera minninguna ein. Prófaðu eldri minningu. <H r={['frankland05']} /></> : <>Án drekans tengjast brotin ekki. Fólk í þessari stöðu getur talað við þig og gleymt samtalinu nokkrum mínútum síðar. <H b="Gu 708, 719" /></>
  const blad = <>
    <h2>{h}</h2><Mal>{x}</Mal>
    {til && <>
      <div className="valkostir i-rod" role="group" aria-label="Brot minningarinnar">{BROTIN.map((b) => <button key={b} type="button" aria-pressed={ut?.k === b} style={{ borderColor: BROT[b].l }} onClick={() => kalla(b)}>{HEITI[b][0]}</button>)}</div>
      <Sledi n="Aldur minningar" v={u} set={(v) => { setU(v); setUt(null) }} max={5} step={1} gildi={ALDUR[u][1]} />
      <Takkar merki="Drekinn" kostir={[['med', 'Með dreka'], ['an', 'Án dreka']]} gildi={dreki ? 'med' : 'an'} velja={(v) => { setDreki(v === 'med'); setUt(null) }} />
      <Graf k={KA} xn="aldur" lysing="Tengsl um drekann dofna með aldri minningar en tengsl innan barkarins styrkjast" ferlar={() => [{ n: 'Um drekann', l: '#c9a0ff', f: (q) => (dreki ? drekinn(dagar(q)) : 0) }, { n: 'Innan barkarins', l: '#ffe2b8', f: (q) => borkurinn(dagar(q)) }]} punktur={() => [u, dreki ? Math.max(drekinn(d), borkurinn(d)) : borkurinn(d)]} />
      <button type="button" onClick={upplifa}>Byrja upp á nýtt</button></>}
    <Kafa sp={MINNINGAKAFA} />
  </>
  const sena = () => <group scale={K} position={STAD}><Minnisheili dreki={dreki} onSmell={kalla}>
    {BROTIN.map((b) => <Merki key={b} position={MJO && b === 'gledi' ? [0.25, 6.68, 0.2] : BROT[b].p} hlid={MJO && b === 'gledi' ? 0 : b === 'sjon' ? 60 : b === 'heyrn' ? 34 : b === 'snerting' ? 90 : -90} texti={HEITI[b][2]} flokkur="lina" onSmell={() => kalla(b)} />)}
    <Merki key={`d${dreki}`} position={[DREKI[0], DREKI[1] - 0.05, DREKI[2]]} hlid={MJO ? 20 : 170} texti={dreki ? 'Dreki' : 'Enginn dreki'} flokkur={dreki ? 'lina' : 'lina fremst'} />
  </Minnisheili></group>
  return { blad, sena }
}

function useTaugamot(virk: boolean) {
  const { bida, haetta } = useBid(), [nmda, setNmda] = useState(true), [runa, setRuna] = useState<{ r: Runa; nmda: boolean } | null>(null), [gengur, setGengur] = useState(false), [br, setBr] = useState(0)
  ST.nmda = nmda
  const senda = (r: Runa) => { hefja(r); setRuna({ r, nmda }); setGengur(true); bida(lengdRunu(r), () => { setGengur(false); setBr(ST.mark / ST.fyrir - 1) }) }
  useEffect(() => { if (!virk) return; nullstilla(); setRuna(null); setGengur(false); return haetta }, [virk, haetta])
  const r = runa?.r, lokad = runa && !runa.nmda, upp = br > 0.01, nidur = br < -0.01
  const h = !r ? 'Láttu taugamótin læra' : gengur ? r === 'eitt' ? 'Boðið berst yfir' : r === 'hratt' ? lokad ? 'Tappinn situr fastur' : 'Tappinn losnar' : 'Hægt og lengi' : upp ? 'Taugamótin styrktust' : nidur ? 'Taugamótin veiktust' : r === 'eitt' ? 'Eitt boð breytir engu' : lokad ? 'Ekkert breyttist' : 'Lengra kemst það ekki'
  const x = !r ? <>Þetta er griplunabbi á taugafrumu í drekanum. Sendu honum boð á ólíkum hraða og sjáðu hvort næsta svar verður sterkara eða veikara. <H b="Me 243, 244" /></>
    : r === 'eitt' ? <>Glútamat opnar AMPA-viðtakana og natríum fer inn. Það dugar ekki til að losa magnesíum úr NMDA-viðtökunum. Þú getur sent mörg stök boð án þess að neitt breytist. <H b="Me 244" /></>
      : r === 'hratt' ? lokad ? <>Hrinan kemur en NMDA-viðtakarnir eru lokaðir. Ekkert kalsíum kemst inn um þá og taugamótin læra ekkert. <H b="Me 244" /></> : <>Boðin koma svo þétt að himnan nær ekki að jafna sig. Magnesíum losnar úr NMDA-viðtökunum og kalsíum streymir inn. Þá færast fleiri AMPA-viðtakar út í himnuna. <H b="Me 243, 244, 245" /></>
        : lokad ? <>Þetta þarf líka NMDA-viðtaka. Þegar þeir eru lokaðir veikjast taugamótin ekki heldur. <H r={['dudek92']} /></> : <>Boðin koma eitt og eitt í langan tíma. Aðeins lítið kalsíum kemst inn og það hefur öfug áhrif. AMPA-viðtakar eru dregnir úr himnunni. <H b="Me 245" r={['dudek92']} /></>
  const blad = <>
    <h2>{h}</h2><Mal>{x}</Mal>
    <div className="takkar">{RUNUR.map(([k, t]) => <button key={k} type="button" className={k === 'hratt' ? 'adal' : undefined} disabled={gengur} onClick={() => senda(k)}>{t}</button>)}</div>
    <Takkar merki="NMDA-viðtakar" kostir={[['opnir', 'NMDA virkir'], ['lokadir', 'NMDA lokaðir']]} gildi={nmda ? 'opnir' : 'lokadir'} velja={(v) => { if (!gengur) setNmda(v === 'opnir') }} />
    <Graf k={KS} xn="tími" lysing="Svar frumunnar við einu boði, núna og í upphafi" ferlar={() => [{ n: 'Núna', l: '#7fe0b0', f: (q) => svar(q) * ST.w }, { n: 'Í upphafi', l: '#a9b8ff', brot: true, f: svar }]} />
    {!gengur && r && <p className="domur" role="status">{upp ? `Svarið er ${Math.round(br * 100)}% stærra en áður.` : nidur ? `Svarið er ${Math.round(-br * 100)}% minna en áður.` : 'Svarið er jafn stórt og áður.'}</p>}
    {!gengur && r && <button type="button" onClick={() => { nullstilla(); setRuna(null) }}>Byrja upp á nýtt</button>}
    <div className="takkar"><button type="button" onClick={() => stokkva('/taugar/mot')}>Sjá taugamótin sjálf í Taugafrumunni</button></div>
    <Mal className="smatt">Hröð hrina er 100 boð á einni sekúndu. Hæg runa er 900 boð, eitt til þrjú á sekúndu. Tíminn er lagaður til svo hægt sé að fylgjast með og hlutföllin eru ekki mælingar.</Mal>
    <Kafa sp={TAUGAKAFA} />
  </>
  return { blad, sena: () => <Styrkingin /> }
}

function useGleyma(virk: boolean) {
  const { bida, haetta } = useBid(), [aa, setAa] = useState<Aaetlun>('aldrei'), [eigin, setEigin] = useState<number[]>([]), [buid, setBuid] = useState(false), G = useRef({ dag: 0, gengur: false, r: [] as number[], naest: 0 })
  const r = aa === 'eigin' ? eigin : AAETLUN[aa]
  const lata = useCallback(() => { Object.assign(G.current, { dag: 0, gengur: true, naest: 0 }); GL.blik = 1; setBuid(false) }, [])
  const velja = (v: Aaetlun, e = eigin) => { setAa(v); setEigin(e); G.current.r = v === 'eigin' ? e : AAETLUN[v]; lata() }
  useEffect(() => {
    if (!virk) return
    G.current.dag = 0; G.current.gengur = false; bida(1.2, lata)
    let id = 0, f = performance.now()
    const g = (t: number) => {
      const q = G.current, dt = Math.min(0.05, (t - f) / 1000) * (HR.stopp ? 0 : HR.k); f = t
      // Fyrsti dagurinn fer hægar því þá gerist mest.
      if (q.gengur) { q.dag = Math.min(31, q.dag + dt * (q.dag < 1 ? 0.5 : 3.4)); while (q.naest < q.r.length && q.r[q.naest] <= q.dag) { q.naest++; GL.blik = 1 } if (q.dag >= 31) { q.gengur = false; setBuid(true) } }
      GL.s = eftir(q.dag, q.r); id = requestAnimationFrame(g)
    }
    id = requestAnimationFrame(g)
    return () => { cancelAnimationFrame(id); haetta() }
  }, [virk, bida, haetta, lata])
  const blad = <>
    <h2>{aa === 'aldrei' ? 'Mest hverfur fyrsta daginn' : aa === 'strax' ? 'Allt sama kvöldið' : aa === 'dreift' ? 'Jafn oft en dreift' : 'Þín áætlun'}</h2>
    <Mal>{aa === 'aldrei' ? <>Þú lærir eitthvað einu sinni og rifjar það aldrei upp. Meira en helmingur er farinn eftir klukkutíma en svo hægir á. Punktarnir eru mælingar. <H r={['murre15']} /></>
      : aa === 'strax' ? <>Þú rifjar upp þrisvar á tveimur tímum. Allt er enn ferskt svo það breytir litlu eftir mánuð. <H r={['cepeda06']} /></>
        : aa === 'dreift' ? <>Líka þrisvar, en á 1., 4. og 12. degi. Í hvert sinn er eitthvað farið að dofna. Upprifjunin festir það betur og gleymskan verður hægari. <H r={['cepeda06', 'roediger06']} /></> : <>Veldu dagana sem þú vilt rifja upp. Griplunabbarnir stækka í hvert sinn og rýrna á milli.</>}</Mal>
    <Takkar merki="Upprifjun" kostir={[['aldrei', 'Aldrei'], ['strax', 'Þrisvar strax'], ['dreift', 'Þrisvar dreift'], ['eigin', 'Velja daga']]} gildi={aa} velja={(v) => velja(v)} />
    {aa === 'eigin' && <div className="valkostir i-rod" role="group" aria-label="Dagar">{DAGAR.map((q) => <button key={q} type="button" aria-label={`Dagur ${q}`} aria-pressed={eigin.includes(q)} onClick={() => velja('eigin', eigin.includes(q) ? eigin.filter((y) => y !== q) : [...eigin, q].sort((a, b) => a - b))}>{q}.</button>)}</div>}
    <button type="button" className="adal" onClick={lata}>Láta mánuð líða</button>
    <div className="gleymskugraf"><Graf k={KG} xn="" lysing="Hve mikið situr eftir í mánuð" ferlar={() => [{ n: aa === 'aldrei' ? 'Án upprifjunar' : 'Með upprifjun', l: '#ffb45a', f: (q) => (r.some((z) => z <= q && q - z < 31 / 70) ? 1 : eftir(q, r)) }, ...(aa === 'aldrei' ? [] : [{ n: 'Án upprifjunar', l: '#a9b8ff', brot: true, f: (q: number) => eftir(q, []) }])]} punktur={() => [G.current.dag, eftir(G.current.dag, G.current.r)]} />
      {aa === 'aldrei' && <svg viewBox="0 0 330 158" aria-hidden="true">{MAELT.map(([a, b]) => <circle key={a} cx={34 + (a / 31) * 288} cy={132 - (b / 1.04) * 112} r="4" />)}</svg>}</div>
    {buid && <p className="domur" role="status">Eftir mánuð sitja {Math.round(eftir(31, r) * 100)}% eftir{r.length ? `. Án upprifjunar væru það ${Math.round(eftir(31, []) * 100)}%` : ''}.</p>}
    <Mal className="smatt">Prósentan er tíminn sem sparast við að læra það sama aftur. Ferillinn án upprifjunar fylgir mælingum. Áhrif upprifjunar eru einfaldað líkan.</Mal>
    <Kafa sp={GLEYMSKUKAFA} />
  </>
  return { blad, sena: () => <Griplan /> }
}

function useHugur(virk: boolean) {
  const { bida, haetta } = useBid(), [stig, setStig] = useState<Stig>('bid'), [rod, setRod] = useState<number[]>([]), [sest, setSest] = useState(''), [inn, setInn] = useState(''), [n, setN] = useState(4), [butar, setButar] = useState(false), [met, setMet] = useState({ ein: 0, but: 0 }), villur = useRef(0)
  const hreinsa = useCallback(() => { haetta(); setStig('bid'); setSest(''); setInn(''); HUGUR.n = 0; HUGUR.fallid = false }, [haetta])
  useEffect(() => { if (!virk) return; hreinsa(); setN(4); return haetta }, [virk, hreinsa, haetta])
  const syna = (lengd: number) => {
    const x = talnarod(lengd), s = butar ? 3 : 1, hopar = Array.from({ length: Math.ceil(x.length / s) }, (_, i) => x.slice(i * s, i * s + s))
    hreinsa(); setN(lengd); setRod(x); setStig('syna')
    const naest = (i: number) => { if (i >= hopar.length) { setStig('svara'); return } setSest(hopar[i].join('')); HUGUR.n += hopar[i].length; bida(butar ? 1.7 : 0.85, () => { setSest(''); bida(0.22, () => naest(i + 1)) }) }
    bida(0.6, () => naest(0))
  }
  const sla = useCallback((t: string) => setInn((s) => (t === '<' ? s.slice(0, -1) : s.length < rod.length ? s + t : s)), [rod.length])
  useEffect(() => {
    if (stig !== 'svara' || inn.length < rod.length) return
    const rett = inn === rod.join(''), k = butar ? 'but' : 'ein'
    if (rett) { villur.current = 0; setMet((m) => ({ ...m, [k]: Math.max(m[k], rod.length) })) } else { villur.current++; HUGUR.fallid = true }
    setStig(rett ? 'rett' : 'rangt')
  }, [inn, stig, rod, butar])
  useEffect(() => { if (stig !== 'svara') return; const f = (e: KeyboardEvent) => { if (/^\d$/.test(e.key)) sla(e.key); else if (e.key === 'Backspace') sla('<') }; addEventListener('keydown', f); return () => removeEventListener('keydown', f) }, [stig, sla])
  const upptekid = stig === 'syna' || stig === 'svara', lengst = [met.ein && `${met.ein} ein í einu`, met.but && `${met.but} þrjár saman`].filter(Boolean).join(' og ')
  const blad = <>
    <h2>{stig === 'bid' ? 'Hve mörgum tölum heldur þú?' : stig === 'syna' ? 'Fylgstu með' : stig === 'svara' ? 'Hver var röðin?' : stig === 'rett' ? 'Rétt!' : 'Röðin datt út'}</h2>
    <Mal>{stig === 'bid' ? <>Tölurnar birtast og hverfa. Haltu þeim í huganum og sláðu þær svo inn. Röðin lengist þegar þú nærð henni. <H b="Gu 706" /></>
      : upptekid ? <>Kannski þylur þú tölurnar í huganum. Það heldur þeim lifandi. Þær endast aðeins á meðan þú hugsar um þær. <H b="Gu 706" /></>
        : stig === 'rett' ? <>Þú hélst {rod.length} tölum. {rod.length < 7 ? 'Prófaðu einni lengri.' : 'Nú ertu við mörkin hjá mörgum.'} <H r={['miller56']} /></> : <>Röðin var {(butar ? rod.join('').match(/.{1,3}/g) ?? [] : rod).join(' ')}. {butar ? 'Bútarnir taka líka pláss, þótt þeir séu færri.' : 'Prófaðu að sjá þrjár tölur í einu. Þá getur hver bútur orðið einn hlutur í huganum.'} <H r={['cowan01']} /></>}</Mal>
    <button type="button" className="adal" disabled={upptekid} onClick={() => syna(stig === 'rett' ? Math.min(12, n + 1) : stig === 'rangt' && villur.current > 1 ? Math.max(3, n - 1) : n)}>{stig === 'rett' ? 'Næsta röð' : stig === 'rangt' ? 'Reyna aftur' : 'Byrja'}</button>
    <Takkar merki="Hvernig tölurnar birtast" kostir={[['ein', 'Ein í einu'], ['but', 'Þrjár saman']]} gildi={butar ? 'but' : 'ein'} velja={(v) => { hreinsa(); setButar(v === 'but'); villur.current = 0 }} />
    {lengst && <p className="domur" role="status">Lengst hingað til: {lengst}.</p>}
    <Mal className="smatt">Ekkert er vistað.</Mal>
    <Kafa sp={HUGARKAFA} />
  </>
  const sena = () => <group scale={K} position={STAD}><Hugurinn><Merki position={[0.36, 7.42, 0.5]} hlid={-90} texti="Ennisblað" flokkur="lina" /><Merki position={[0.45, 7.4, -0.62]} hlid={80} texti="Hvirfilblað" flokkur="lina daufur" /></Hugurinn></group>
  const ofan = upptekid && <div className="talnabord" aria-live="assertive">
    <output className={stig === 'syna' ? 'ein' : ''}>{stig === 'syna' ? sest || '\u00a0' : rod.map((_, i) => <i key={i} className={i === inn.length ? 'naest' : ''}>{inn[i] ?? ''}</i>)}</output>
    {stig === 'svara' && <div role="group" aria-label="Tölustafir">{['1', '2', '3', '4', '5', '6', '7', '8', '9', '<', '0'].map((t) => <button key={t} type="button" aria-label={t === '<' ? 'Eyða síðustu tölu' : t} onClick={() => sla(t)}>{t === '<' ? '⌫' : t}</button>)}</div>}
  </div>
  return { blad, sena, ofan }
}

const HORN: Record<Syn, Horn> = { minning: HORN_HEILI, taugamot: HORN_MOT, gleyma: HORN_GRIPLA, hugur: HORN_HEILI }
const LYSING: Record<Syn, string> = { minning: 'Gegnsær heili með fimm lituðum svæðum sem tengjast um drekann', taugamot: 'Símaendi og griplunabbi með viðtökum', gleyma: 'Gripla með griplunöbbum sem stækka og rýrna', hugur: 'Gegnsær heili með tölum á hringferð milli ennisblaðs og hvirfilblaðs' }
export default function Minnid({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['minning', 'taugamot', 'gleyma', 'hugur'] as const, 'minning'))
  const S = { minning: useMinning(syn === 'minning'), taugamot: useTaugamot(syn === 'taugamot'), gleyma: useGleyma(syn === 'gleyma'), hugur: useHugur(syn === 'hugur') }, nu = S[syn]
  return <Leiksvid {...ramma} lykill={syn} blad={<><Takkar merki="Sýn" kostir={SYNIR} gildi={syn} velja={setSyn} />{nu.blad}</>}>
    <Strigi horn={HORN[syn]} hlidrun={0.12} min={2} max={24} ljomi={0.3} lysing={LYSING[syn]}><Suspense fallback={null}>{nu.sena()}</Suspense></Strigi>
    {syn === 'hugur' && S.hugur.ofan}
  </Leiksvid>
}
