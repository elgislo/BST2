/** Flipinn Svefninn. Lögin þrjú: Gera (senan og takkarnir), Skilja (textinn sem fylgir því sem sést) og Kafa (spurningarnar neðst).
 * Undirsíður: nott, ferlar, minni og vidtaki. Líkönin eru í svefn.ts, nema viðtakinn sem er mældur og kemur úr likon/mark-*.glb. */
import { Suspense, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { MJO, Takkar, undirslod, type Rammi } from '../lifur/efni'
import { Mark, type MarkStill } from '../lyfin/Mark'
import { Graf, type Kvardi } from '../ondun/Graf'
import type { P3 } from '../sjukdomar/Senur'
import { HR } from '../svid/hradi'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Heilarit } from './Heilarit'
import { Kafa } from './Kafa'
import { STOD, SV, Svefnheili } from './Svefnheili'
import { ENDUR, MUNA, NOTT, NOTTIN, STIG, STIGIN, efri, hermaDaga, hlutfoll, morgunthorf, stigA, svefntimi, type Dagur, type Stig } from './svefn'

type Syn = 'nott' | 'ferlar' | 'minni' | 'vidtaki'
const SYNIR: [Syn, string][] = [['nott', 'Nóttin'], ['ferlar', 'Tveir ferlar'], ['minni', 'Svefn og minni'], ['vidtaki', 'Viðtakinn']]

/* ---------- Nóttin ---------- */
/** Hvað er í gangi í heilanum á hverju stigi: vaka í berki, dýpt hægu bylgjunnar, snældur, draumsvefn og lömun. */
const VIRKNI: Record<Stig, { b: number; dj: number; sn: boolean; re: number; lo: number }> = {
  vaka: { b: 1, dj: 0, sn: false, re: 0, lo: 0 },
  n1: { b: 0.4, dj: 0.12, sn: false, re: 0, lo: 0 },
  n2: { b: 0.12, dj: 0.4, sn: true, re: 0, lo: 0.15 },
  n3: { b: 0.04, dj: 1, sn: false, re: 0, lo: 0.2 },
  rem: { b: 0.1, dj: 0, sn: false, re: 1, lo: 1 },
}
/** Tími á nóttinni þar sem hvert stig stendur yfir, til að hoppa beint þangað. */
const STOKK: Record<Stig, number> = { vaka: 0.1, n1: 0.26, n2: 1.3, n3: 0.9, rem: 4.2 }
const stund = (t: number) => { const m = Math.round((23 + t) * 60) % 1440; return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}` }
const NOTTARKAFA: [string, ReactNode][] = [
  ['Af hverju eru bylgjurnar stórar í djúpsvefni?', <>Útslagið segir ekki til um hve mikið heilinn starfar heldur hve margar frumur gera það sama á sama tíma. Í djúpsvefni skiptast milljónir frumna á að þagna og kvikna saman, svo bylgjurnar verða háar og hægar. Í vöku er starfið meira en ósamstillt, og bylgjurnar því litlar og hraðar. <H b="Gu 724" /></>],
  ['Hvert fer hæga bylgjan?', <>Hún er ekki kyrr. Þegar hún var mæld með mörgum rafskautum reyndist hver sveifla byrja oftast framarlega og líða aftur eftir berkinum á 1,2 til 7 metrum á sekúndu. <H r={['massimini04']} /></>],
  ['Hvað eru svefnsnældur?', <>Stuttar hrinur af hraðari bylgjum sem koma í léttum svefni. Þær eiga upptök í stúkunni og berast þaðan í börkinn. <H b="Gu 725" /></>],
  ['Af hverju hreyfumst við ekki í draumi?', <>Boð úr heilastofni lama vöðvana. Í rottum hvarf lömunin aðeins þegar bæði GABA- og glýsínviðtakar hreyfitaugafrumnanna voru hamdir í einu, svo tvö kerfi standa að henni. Augun og öndunarvöðvarnir sleppa. <H b="Gu 721" r={['brooks12']} /></>],
  ['Dreymir okkur bara í REM?', <>Nei. Fólk sem var vakið úr hægum svefni sagði líka frá draumum. Þegar það gerðist mældist minni hægbylgja aftarlega í berkinum rétt á undan. <H b="Gu 721" r={['siclari17']} /></>],
  ['Breytist nóttin með aldrinum?', <>Já. Í samantekt á 65 rannsóknum styttist djúpsvefninn jafnt og þétt frá barnsaldri fram á efri ár, og fólk vaknar oftar. Hlutfall draumsvefns breytist minna. <H r={['ohayon04']} /></>],
  ['Af hverju er erfitt að hugsa rétt eftir að maður vaknar?', <>Heilinn er nokkrar mínútur að komast í gang. Í tilraun var fólk vakið á ólíkum tímum sólarhringsins og látið leggja saman tölur. Villurnar voru 3,6 sinnum fleiri þegar það var vakið að næturlagi en síðdegis. <H r={['scheer08']} /></>],
]

/** Nóttin sem súlurit: dýpt svefnsins á hverri stundu og bending á það sem er í gangi. */
function Nottargraf({ t }: { t: () => number }) {
  const m = useRef<SVGGElement>(null), kl = useRef<SVGTextElement>(null)
  const X = (x: number) => 34 + (x / NOTTIN) * 288, Y = (d: number) => 94 - d * 19
  useEffect(() => {
    let id = 0
    const f = () => {
      const x = t()
      if (m.current) m.current.setAttribute('transform', `translate(${(X(x) - 34).toFixed(1)} 0)`)
      if (kl.current) { const s = stund(x), h = x > NOTTIN * 0.75; if (kl.current.textContent !== s) kl.current.textContent = s; kl.current.setAttribute('text-anchor', h ? 'end' : 'start'); kl.current.setAttribute('x', h ? '29' : '39') }
      id = requestAnimationFrame(f)
    }
    f(); return () => cancelAnimationFrame(id)
  }, [t])
  let d = ''
  NOTT.forEach(([a, s], i) => { const b = i + 1 < NOTT.length ? NOTT[i + 1][0] : NOTTIN, y = Y(STIG[s].d); d += `${i ? 'L' : 'M'}${X(a).toFixed(1)} ${y}L${X(b).toFixed(1)} ${y}` })
  return <figure className="nottargraf"><svg viewBox="0 0 330 112" role="img" aria-label="Svefnstig yfir nóttina, frá djúpsvefni neðst upp í vöku">
    {STIGIN.map((s) => <g key={s}><path d={`M34 ${Y(STIG[s].d)}H322`} className="net" /><text x={30} y={Y(STIG[s].d) + 4} textAnchor="end" fill={STIG[s].l}>{STIG[s].s}</text></g>)}
    <path d={d} className="stigin" /><g ref={m}><path d="M34 16V100" className="nalin" /><text ref={kl} className="gildi" x={39} y={12}>23:00</text></g>
    <text x={34} y={110}>23</text><text x={X(4)} y={110} textAnchor="middle">03</text><text x={322} y={110} textAnchor="end">07</text>
  </svg></figure>
}

function useNott(virk: boolean) {
  const T = useRef(0), [stig, setStig] = useState<Stig>('vaka'), [spilar, setSpilar] = useState(false), sp = useRef(false), sidast = useRef<Stig>('vaka')
  sp.current = spilar
  useEffect(() => {
    if (!virk) return
    T.current = 0; sidast.current = 'vaka'; setStig('vaka'); setSpilar(false)
    let id = 0, f = performance.now()
    const g = (nuna: number) => {
      const dt = Math.min(0.05, (nuna - f) / 1000) * (HR.stopp ? 0 : HR.k); f = nuna
      if (sp.current) { T.current += dt * 0.26; if (T.current >= NOTTIN) { T.current = NOTTIN; setSpilar(false) } }
      const s = stigA(T.current), v = VIRKNI[s]
      const k = Math.min(1, dt * 2.5)
      SV.b += (v.b - SV.b) * k; SV.dj += (v.dj - SV.dj) * k; SV.re += (v.re - SV.re) * k; SV.lo += (v.lo - SV.lo) * k; SV.kof = 0; SV.en = 0
      SV.sn = v.sn ? (T.current * 3600) % 8 < 1.4 ? 1 : 0.02 : 0
      if (sidast.current !== s) { sidast.current = s; setStig(s) }
      id = requestAnimationFrame(g)
    }
    id = requestAnimationFrame(g)
    return () => cancelAnimationFrame(id)
  }, [virk])
  const velja = (s: Stig) => { setSpilar(false); T.current = STOKK[s]; sidast.current = s; setStig(s) }
  const H2: Record<Stig, string> = { vaka: 'Vakandi í myrkri', n1: 'Að sofna', n2: 'Léttur svefn með snældum', n3: 'Djúpsvefn', rem: 'Draumsvefn' }
  const X: Record<Stig, ReactNode> = {
    vaka: <>Vökukerfin í heilastofni og undirstúku halda berkinum gangandi og hver fruma starfar á sínum hraða. Köngullinn er byrjaður að losa melatónín í myrkrinu. <H b="Gu 722; 251" /></>,
    n1: <>Vökuboðin dofna og bylgjurnar hægja á sér. Þetta stig er stutt og fólk sem er vakið úr því segist oft ekki hafa sofnað. <H b="Gu 725" /></>,
    n2: <>Mest af nóttinni fer í þetta stig. Stúkan sendir stuttar hrinur, svefnsnældur, upp í börkinn. Það þarf meira til að vekja okkur en áður. <H b="Gu 725" /></>,
    n3: <>Nú gera milljónir frumna það sama á sama tíma. Hver sveifla líður aftur eftir berkinum. Blóðþrýstingur, öndun og brennsla lækka um 10 til 30 prósent. Þessi svefn er mestur fyrri hluta nætur. <H b="Gu 721, 724" r={['massimini04']} /></>,
    rem: <>Heilinn er aftur jafn virkur og í vöku og brennslan getur aukist um fimmtung. Á sama tíma lama boð úr heilastofni vöðvana svo draumurinn verði ekki að hreyfingu. Þetta er kallaður þversagnarsvefn. <H b="Gu 721, 722" r={['brooks12']} /></>,
  }
  const hl = hlutfoll()
  const blad = <>
    <h2>{H2[stig]}</h2><Mal>{X[stig]}</Mal>
    <Heilarit nu={() => stigA(T.current)} />
    <Nottargraf t={() => T.current} />
    <button type="button" className="adal" onClick={() => { if (T.current >= NOTTIN) T.current = 0; setSpilar(!spilar) }}>{spilar ? 'Stöðva' : T.current >= NOTTIN ? 'Byrja nóttina aftur' : T.current > 0 ? 'Halda áfram' : 'Láta nóttina líða'}</button>
    <Takkar merki="Svefnstig" kostir={STIGIN.map((s) => [s, STIG[s].n] as [Stig, string])} gildi={stig} velja={velja} />
    <p className="domur" role="status">Nóttin byrjar klukkan {stund(0)}. Af henni fara {Math.round((hl.n3 / NOTTIN) * 100)}% í djúpsvefn og {Math.round(((hl.rem + hl.n1) / NOTTIN) * 100)}% í draumsvefn og mók.</p>
    <Mal className="smatt">Ein nótt af mörgum mögulegum. Hringirnir eru um 90 mínútur og draumsvefn er um fjórðungur næturinnar hjá ungu fólki.</Mal>
    <Kafa sp={NOTTARKAFA} />
  </>
  return { blad }
}

/* ---------- Tveir ferlar ---------- */
type Val = 'venja' | 'lur' | 'koffin' | 'stutt'
const VAL: Record<Val, Dagur> = { venja: {}, lur: { lur: [14, 14.6] }, koffin: { koffin: 17 }, stutt: { stutt: true } }
const KF: Kvardi = { ny: 'Svefnþörf', x: [0, 72], y: [0, 1.05], xs: [[6, '1. dagur'], [30, '2. dagur'], [54, '3. dagur']], ys: [] }
const FERLAKAFA: [string, ReactNode][] = [
  ['Hvaðan kemur þetta líkan?', <>Það heitir tveggja ferla líkanið og var sett fram upp úr 1980. Annar ferillinn er svefnþörf sem hækkar í vöku og lækkar í svefni, hinn er líkamsklukkan sem hreyfir mörkin upp og niður yfir sólarhringinn. Tímafastarnir hér eru úr fyrstu útgáfunni. <H r={['daan84', 'borbely16']} /></>],
  ['Hvað safnast fyrir í vöku?', <>Meðal annars adenósín. Í köttum hækkaði það í framheila meðan þeir voru vakandi, hækkaði enn meira ef þeim var haldið vakandi og lækkaði hægt í svefninum á eftir. Adenósín hemur frumurnar sem halda okkur vakandi. <H b="Me 87" r={['porkka97']} /></>],
  ['Hvernig virkar koffín?', <>Það sest í sæti adenósínsins á viðtökunum og hindrar það. Í þeim skömmtum sem fólk drekkur er það eina sem koffín gerir að ráði. Það fjarlægir ekki þreytuna heldur felur boðin um hana. <H b="Me 456, 457" /></>],
  ['Hve lengi endist bollinn?', <>Helmingurinn er farinn úr blóðinu eftir um fjórar klukkustundir, en það er mjög misjafnt milli fólks. Í tilraun fengu tólf manns 400 mg af koffíni, sem svarar til nokkurra bolla, sex klukkustundum fyrir háttatíma. Þeir sváfu meira en klukkustund skemur en annars. <H b="Me 456" r={['drake13']} /></>],
  ['Hvað gerir birta?', <>Hún stillir klukkuna. Fáeinar hnoðfrumur í sjónhimnunni eru sjálfar ljósnæmar og senda boð beint í klukkuna í undirstúkunni. Birta að kvöldi seinkar henni og birta að morgni flýtir henni. <H b="RD 509" r={['berson02', 'khalsa03']} /></>],
  ['Er hægt að safna svefnskuld?', <>Já, og það án þess að taka eftir því. Fólk sem svaf sex klukkustundir á nóttu í tvær vikur stóð sig undir lokin álíka illa á athyglisprófi og þeir sem höfðu vakað tvær nætur samfleytt, en mat sjálft syfjuna litla. <H r={['vandongen03']} /></>],
  ['Af hverju er þotuþreyta verri til austurs?', <>Af því að innri klukkan gengur hægar en sólarhringurinn, um 24 klukkustundir og 11 mínútur að meðaltali. Það er því léttara að seinka henni en flýta. Í áætlunum er reiknað með að hún færist um tvær klukkustundir á dag til vesturs en um eina og hálfa til austurs. <H r={['czeisler99', 'eastman09']} /></>],
]

function useFerlar(virk: boolean) {
  const [v, setV] = useState<Val>('venja'), T = useRef(0)
  const p = useMemo(() => hermaDaga(3, VAL[v]), [v]), pr = useRef(p)
  pr.current = p
  const gildi = useCallback((t: number) => pr.current[Math.max(0, Math.min(pr.current.length - 1, Math.round(t * 10)))], [])
  useEffect(() => { T.current = 0 }, [v])
  useEffect(() => {
    if (!virk) return
    let id = 0, f = performance.now()
    const g = (nuna: number) => {
      const dt = Math.min(0.05, (nuna - f) / 1000) * (HR.stopp ? 0 : HR.k); f = nuna
      T.current = (T.current + dt * 3.4) % 72
      const q = gildi(T.current), k = Math.min(1, dt * 2.5)
      SV.b += ((q.sofandi ? 0.06 : 1) - SV.b) * k; SV.dj += ((q.sofandi ? 0.8 : 0) - SV.dj) * k
      SV.re = 0; SV.lo += ((q.sofandi ? 0.3 : 0) - SV.lo) * k; SV.sn = 0; SV.en = 0
      SV.kof += (q.kof - SV.kof) * k
      id = requestAnimationFrame(g)
    }
    id = requestAnimationFrame(g)
    return () => cancelAnimationFrame(id)
  }, [virk, gildi])
  const timar = svefntimi(p)
  const H2: Record<Val, string> = { venja: 'Þörfin hleðst upp og tæmist', lur: 'Lúr um miðjan dag', koffin: 'Kaffi klukkan fimm', stutt: 'Sex tímar á nóttu' }
  const X: Record<Val, ReactNode> = {
    venja: <>Svefnþörfin hækkar allan daginn og lækkar hratt í svefni. Hún ræður ekki ein hvenær við sofnum: brotna línan er markið sem líkamsklukkan lyftir fram á kvöldið. Þess vegna erum við ekki jafn syfjuð klukkan fimm síðdegis og klukkan fimm að nóttu, þótt vakan sé jafn löng. Hér er farið í rúmið klukkan ellefu og vaknað klukkan sjö. <H r={['daan84', 'borbely16']} /></>,
    lur: <>Stuttur lúr tæmir hluta af þörfinni. Eftir hann líður manni betur en um kvöldið er minna eftir til að sofna á, svo nóttin getur orðið styttri. <H r={['borbely16']} /></>,
    koffin: <>Koffínið lokar hluta adenósínviðtakanna. Þörfin heldur áfram að hlaðast upp en heilinn skynjar hana minni, svo svefninn kemur seinna. Í tilraun fengu tólf manns 400 mg sex klukkustundum fyrir háttatíma og sváfu rúmri klukkustund skemur. <H b="Me 456, 457" r={['drake13']} /></>,
    stutt: <>Hér er farið í rúmið klukkan eitt en vaknað klukkan sjö eins og áður. Svefninn nær ekki að tæma þörfina. Hún er hærri við fótaferð hvern einasta morgun en eftir fulla nótt og safnast ofan á daginn sem fer í hönd. <H r={['vandongen03']} /></>,
  }
  const blad = <>
    <h2>{H2[v]}</h2><Mal>{X[v]}</Mal>
    <Takkar merki="Þrír dagar" kostir={[['venja', 'Venjulegt'], ['lur', 'Lúr eftir hádegi'], ['koffin', 'Kaffi kl. 17'], ['stutt', 'Sex tíma nætur']]} gildi={v} velja={setV} />
    <Graf k={KF} xn="þrír sólarhringar" lysing="Svefnþörf milli marka sem líkamsklukkan hreyfir yfir þrjá sólarhringa" ferlar={() => [
      { n: 'Svefnþörf', l: '#ffb45a', f: (t) => gildi(t).s },
      { n: 'Mörkin til að sofna', l: '#8f9cff', brot: true, f: (t) => efri((7 + t) % 24) },
      ...(v === 'koffin' ? [{ n: 'Þörfin eins og heilinn skynjar hana', l: '#7fe0b0', brot: true, f: (t: number) => { const q = gildi(t); return q.s * (1 - 0.45 * q.kof) } }] : []),
    ]} punktur={() => [T.current, gildi(T.current).s, gildi(T.current).sofandi ? 'sefur' : 'vakandi']} />
    <p className="domur" role="status">Svefn hverrar nætur: {timar.map((x) => `${x.toFixed(1)} klst`).join(', ')}. Eftir við fótaferð: {morgunthorf(p).map((x) => `${Math.round(x * 100)}%`).join(', ')}.</p>
    <Mal className="smatt">Einfölduð mynd. Lögun ferlanna er úr tveggja ferla líkaninu en tölurnar eiga ekki við neina eina manneskju.</Mal>
    <Kafa sp={FERLAKAFA} />
  </>
  return { blad }
}

/* ---------- Svefn og minni ---------- */
type Hvar = 'bid' | 'svefn' | 'vaka' | 'buid'
const MINNISKAFA: [string, ReactNode][] = [
  ['Hvernig sást endurspilunin?', <>Með rafskautum í dreka rotta. Frumurnar sem kviknuðu þegar rottan hljóp ákveðna leið kviknuðu aftur í sömu röð í hægum svefni á eftir, en ekki í svefninum á undan. Röðin leið hjá um tuttugu sinnum hraðar en hlaupið sjálft. <H r={['wilson94', 'lee02']} /></>],
  ['Gerist þetta líka í fólki?', <>Svo virðist. Þegar fólk hafði lært leið um sýndarborg var blóðflæði um drekann aukið í hægum svefni næstu nótt, og því meira sem það var, því betur rataði fólk daginn eftir. <H r={['peigneux04']} /></>],
  ['Sefur allur heilinn eins?', <>Nei. Eftir að fólk hafði æft hreyfingu með hægri hendi jókst hæga bylgjan mest yfir því svæði vinstra megin sem stýrir henni, og aukningin fylgdi framförunum morguninn eftir. <H r={['huber04']} /></>],
  ['Hvað með leikni, eins og að hjóla?', <>Hún situr annars staðar en í drekanum og nýtur svefnsins líka, en með öðrum hætti. Yfirlit yfir aldarrannsóknir telur hægan svefn mikilvægastan fyrir staðreyndir og atburði og draumsvefn fremur fyrir að festa það sem búið er að breytast. <H r={['rasch13']} /></>],
  ['Hreinsar svefninn eitthvað burt?', <>Ein tilgáta segir svo. Í músum jókst flæði milli frumnanna í svefni og úrgangsefni hurfu hraðar burt. Mælingarnar eru umdeildar og óvíst er hvort þetta eigi við um fólk. <H r={['xie13']} /></>],
  ['Er þá gagn í því að læra rétt fyrir svefn?', <>Það sem lært er síðast á deginum fær nóttina strax á eftir. En mestu skiptir að rifja upp oftar en einu sinni, hvort sem sofið er inn á milli. Sjá <a href="#/heilinn/minni/gleyma">Að gleyma</a>. <H r={['rasch13']} /></>],
]

const MARK = { svefn: Math.round(MUNA.svefn * ENDUR.af), vaka: Math.round(MUNA.vaka * ENDUR.af) }
function useMinni(virk: boolean) {
  const [h, setH] = useState<Hvar>('bid'), [svaf, setSvaf] = useState(true), G = useRef({ gengur: false, t: 0, svaf: true })
  const byrja = (sofa: boolean) => { setSvaf(sofa); setH(sofa ? 'svefn' : 'vaka'); ENDUR.fluttar = 0; Object.assign(G.current, { gengur: true, t: 0, svaf: sofa }) }
  useEffect(() => {
    if (!virk) return
    setH('bid'); ENDUR.fluttar = 0; G.current.gengur = false
    let id = 0, f = performance.now()
    const g = (nuna: number) => {
      const dt = Math.min(0.05, (nuna - f) / 1000) * (HR.stopp ? 0 : HR.k); f = nuna
      const q = G.current, k = Math.min(1, dt * 2.5)
      if (q.gengur) { q.t += dt; if (q.t > 12) { q.gengur = false; setH('buid') } }
      const sefur = q.gengur && q.svaf, djupt = sefur && q.t % 3 < 1.9
      SV.b += ((sefur ? 0.06 : 1) - SV.b) * k; SV.dj += ((djupt ? 1 : sefur ? 0.3 : 0) - SV.dj) * k
      SV.re += ((sefur && q.t % 3 > 2.4 ? 1 : 0) - SV.re) * k; SV.lo += ((sefur ? 0.5 : 0) - SV.lo) * k
      SV.sn = sefur && !djupt ? ((q.t * 3) % 6 < 1 ? 1 : 0.02) : 0; SV.kof = 0
      SV.en += ((djupt ? 1 : 0) - SV.en) * k
      if (q.gengur) ENDUR.fluttar = Math.min(ENDUR.af, Math.floor((q.t / 12) * (q.svaf ? MARK.svefn : MARK.vaka) + 0.001))
      id = requestAnimationFrame(g)
    }
    id = requestAnimationFrame(g)
    return () => cancelAnimationFrame(id)
  }, [virk])
  const [talid, setTalid] = useState(0)
  useEffect(() => { if (!virk) return; const i = setInterval(() => setTalid(ENDUR.fluttar), 200); return () => clearInterval(i) }, [virk])
  const H2 = h === 'bid' ? 'Tólf atriði lærð í dag' : h === 'svefn' ? 'Nóttin á eftir' : h === 'vaka' ? 'Dagurinn á eftir' : svaf ? 'Eftir nóttina' : 'Eftir daginn'
  const X: ReactNode = h === 'bid' ? <>Drekinn geymir það sem lærðist í dag og börkurinn á að taka við því. Veldu hvort nótt eða dagur fer í hönd. <H b="Gu 708" r={['rasch13']} /></>
    : h === 'svefn' ? <>Í hægum svefni kvikna sömu frumur í drekanum og þegar atriðin lærðust, hver á eftir annarri og miklu hraðar. Boðin fara upp í börkinn þar sem minningin á að eiga heima til frambúðar. <H r={['wilson94', 'lee02', 'rasch13']} /></>
      : h === 'vaka' ? <>Í vöku berst nýtt efni inn allan tímann. Drekinn er upptekinn við það og minna næði gefst til að flytja gærdaginn yfir í börkinn. <H r={['rasch13']} /></>
        : svaf ? <>Eftir nóttina situr miklu meira eftir. Munurinn á svefni og vöku hefur mælst aftur og aftur í rúma öld, með ólíku efni og ólíkum prófum. <H r={['rasch13']} /></>
          : <>Eftir jafn langan dag situr minna eftir. Það er ekki bara vegna truflana: svefninn virðist vinna með minninguna, ekki aðeins hlífa henni. <H r={['rasch13']} /></>
  const blad = <>
    <h2>{H2}</h2><Mal>{X}</Mal>
    <div className="takkar">
      <button type="button" className="adal" disabled={h === 'svefn' || h === 'vaka'} onClick={() => byrja(true)}>Sofa í nótt</button>
      <button type="button" disabled={h === 'svefn' || h === 'vaka'} onClick={() => byrja(false)}>Vaka í dag</button>
    </div>
    <p className="domur" role="status">{h === 'bid' ? 'Ekkert flutt enn.' : `Komið yfir í börkinn: ${talid} af ${ENDUR.af}.`}{h === 'buid' ? ` Eftir ${svaf ? 'nóttina' : 'daginn'} situr um ${Math.round((svaf ? MUNA.svefn : MUNA.vaka) * 100)}% eftir.` : ''}</p>
    <Mal className="smatt">Talan tólf er valin til skýringar. Hlutföllin sýna mynstrið sem kemur fram í rannsóknum en eru ekki niðurstaða einnar tilraunar.</Mal>
    <Kafa sp={MINNISKAFA} />
  </>
  return { blad }
}

/* ---------- Viðtakinn ---------- */
/** Sami A2A-viðtaki á báðum myndum, mældur annars vegar með adenósíni í sætinu og hins vegar með koffíni. */
type Seti = 'adenosin' | 'koffin'
const LITIR_A2A: [string, string, string] = ['#5b8ed6', '#1d3557', '#c7daf4'], NAFN_A2A: MarkStill['n'] = ['A2A-viðtaki', [1.2, 0.2, 0.4], 60]
const MORK: Record<Seti, MarkStill> = {
  adenosin: { skra: 'adenosin', teg: 'orvi', skali: 0.95, y: 0.6, himna: 1.5, litir: LITIR_A2A, n: NAFN_A2A, inn: ['#ffd84a', 'cAMP'], lyf: ['Adenósín', -120], uti: 'Utan frumu', inni: 'Inni í frumunni' },
  koffin: { skra: 'koffin', teg: 'blokki', skali: 0.95, y: 0.6, himna: 1.5, litir: LITIR_A2A, n: NAFN_A2A, inn: ['#8fd0ff', 'Adenósín'], ut: ['#ffd84a', 'cAMP'], lyf: ['Koffín', -120], uti: 'Utan frumu', inni: 'Inni í frumunni' },
}
const SETAKAFA: [string, ReactNode][] = [
  ['Hvernig er vitað hvar koffínið situr?', <>Viðtakinn var kristallaður með koffíni í sætinu og lögunin lesin af því hvernig röntgengeisli beygist um kristalinn. Fyrsta myndin kom 2011 og greindi 3,6 Å, sú sem hér er notuð er frá 2017 og greinir 2,1 Å. Yfirborðið hér er reiknað úr hnitum 2.280 atóma í viðtakanum og fjórtán í koffíninu. <H r={['dore11', 'cheng17']} /></>],
  ['Af hverju kveikir koffínið ekki á viðtakanum?', <>Það dugar ekki að eitthvað fylli vasann. Örvinn þarf líka að hreyfa spírurnar lítillega, og sú hreyfing sést þegar mælingar á viðtakanum með örva í sætinu eru bornar saman við mælingar með hemli. Sömu einkenni ganga aftur í mörgum skyldum viðtökum. <H r={['lebon11']} /></>],
  ['Eru fleiri en ein gerð af adenósínviðtaka?', <>Fjórar: A1, A2A, A2B og A3. Í heilanum skipta A1 og A2A mestu og þeir eru helstu mörk koffíns. A1 lækkar cAMP í frumunni en A2A hækkar það. <H b="Me 461" r={['fredholm11']} /></>],
  ['Hvor viðtakinn ræður vökuáhrifunum?', <>Koffín hélt vöku fyrir venjulegum músum og músum sem vantaði A1-viðtakann, en ekki músum sem vantaði A2A. Síðar var viðtakinn þaggaður í skel accumbens-kjarnans einni saman í rottum og áhrifin hurfu líka, en ekki þegar hann var þaggaður í kjarnanum miðjum. <H b="Me 460" r={['huang05', 'lazarus11']} /></>],
  ['Er þetta það eina sem koffín gerir?', <>Í þeim skömmtum sem fólk drekkur, já að ráði. Koffín hemur líka ensímið sem brýtur niður cAMP og losar kalsíum innan frumna, en það þarf margfalt hærri styrk, upp undir eiturmörk. <H b="Me 460" /></>],
  ['Af hverju er viðtakinn skorinn í sundur?', <>Til að sjá inn í vasann. Framhlutinn er tekinn af í fletinum þar sem efnið situr, annars væri það falið inni í próteininu. Himnan er teiknuð inn á sinn stað eftir mælingu á því hvar hún liggur um viðtakann.</>],
]
function useVidtaki() {
  const [s, setS] = useState<Seti>('adenosin')
  const H2: Record<Seti, string> = { adenosin: 'Adenósín sest í sætið', koffin: 'Koffínið situr í sama sæti' }
  const X: Record<Seti, ReactNode> = {
    adenosin: <>Viðtakinn liggur þvert í gegnum himnuna í sjö spírum. Vasinn sem adenósínið sest í er inni í miðju búntinu, ofarlega, og opnast út úr frumunni: hvorugt efnið þarf því að komast inn fyrir til að verka. Þegar adenósínið sest færast spírurnar lítið eitt til, G-prótein sest á viðtakann að innanverðu og boðið heldur áfram. A2A-viðtakinn hækkar cAMP í frumunni. G-próteinið er úr annarri mælingu á sama viðtaka og lagt hér á sinn stað. <H r={['lebon11', 'garcianafria18', 'fredholm11']} /></>,
    koffin: <>Koffín er xantín, þrímetýlað púrín sem líkist adenósíni nógu mikið til að komast í sama vasann. Það fyllir hann en kallar ekki fram hreyfinguna sem þarf, svo ekkert boð fer inn, og á meðan kemst adenósínið ekki að. Vasinn er sá sami og adenósínið sat í á hinni myndinni og næsta atóm viðtakans er um 3,5 Å frá koffíninu. <H b="Me 460" r={['cheng17', 'dore11']} /></>,
  }
  const blad = <>
    <h2>{H2[s]}</h2><Mal>{X[s]}</Mal>
    <Takkar merki="Í sætinu" kostir={[['adenosin', 'Adenósín'], ['koffin', 'Koffín']]} gildi={s} velja={setS} />
    <Mal className="smatt">Lögun próteinsins og efnisins er reiknuð úr mældum atómhnitum. Agnirnar sem hreyfast og himnan eru teiknaðar til skýringar.</Mal>
    <Kafa sp={SETAKAFA} />
  </>
  return { blad, s }
}

/* ---------- Flipinn ---------- */
const K = 1.75, STAD: P3 = [0, -6.95 * K, 0.1 * K]
const HORN_HEILI: Horn = MJO ? { fra: [7.4, 1.3, 2.8], a: [0, 0.35, 0] } : { fra: [6.7, 1.2, 2.5], a: [0, 0, 0] }
const HORN_MARK: Horn = { fra: [1.6, 0.4, 13], a: [0.6, -0.5, 0] }
const LYSING: Record<Syn, string> = {
  nott: 'Gegnsær heili þar sem hæg bylgja líður aftur eftir berkinum og vökubrautir lýsa',
  ferlar: 'Gegnsær heili sem skiptist á að vaka og sofa yfir þrjá sólarhringa',
  minni: 'Gegnsær heili þar sem boð fara úr drekanum upp í börkinn í hægum svefni',
  vidtaki: 'Adenósínviðtaki skorinn í sundur við vasann þar sem adenósín eða koffín situr',
}
export default function Svefninn({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['nott', 'ferlar', 'minni', 'vidtaki'] as const, 'nott'))
  const S = { nott: useNott(syn === 'nott'), ferlar: useFerlar(syn === 'ferlar'), minni: useMinni(syn === 'minni'), vidtaki: useVidtaki() }
  const merki: ReactNode = syn === 'minni'
    ? <><Merki position={[STOD.dreki[0], STOD.dreki[1] - 0.06, STOD.dreki[2]]} hlid={MJO ? 20 : 170} texti="Dreki" flokkur="lina" /><Merki position={STOD.ennisblad} hlid={-90} texti="Börkur" flokkur="lina" /></>
    : <><Merki position={[STOD.stofn[0], STOD.stofn[1] - 0.04, STOD.stofn[2]]} hlid={MJO ? -20 : -90} texti="Vökukerfið" flokkur="lina" /><Merki position={STOD.stuka} hlid={MJO ? 20 : 150} texti="Stúka" flokkur="lina daufur" />{!MJO && <Merki position={STOD.kongull} hlid={110} texti="Heilaköngull" flokkur="lina daufur" />}<Merki position={[STOD.undirstuka[0], STOD.undirstuka[1], STOD.undirstuka[2] + 0.1]} hlid={MJO ? 20 : -150} texti="Undirstúka" flokkur="lina daufur" /><Merki position={[STOD.maena[0], STOD.maena[1] - 0.1, STOD.maena[2]]} hlid={MJO ? -20 : -90} texti="Niður í mænu" flokkur="lina daufur" /></>
  return <Leiksvid {...ramma} lykill={syn} blad={<><Takkar merki="Sýn" kostir={SYNIR} gildi={syn} velja={setSyn} />{S[syn].blad}</>}>
    {syn === 'vidtaki'
      ? <Strigi horn={HORN_MARK} hlidrun={0.1} ljomi={0.35} lysing={LYSING[syn]}><Suspense fallback={null}>
        <Mark key={S.vidtaki.s} m={MORK[S.vidtaki.s]} lyf />
      </Suspense></Strigi>
      : <Strigi horn={HORN_HEILI} hlidrun={0.12} min={2} max={24} ljomi={0.3} lysing={LYSING[syn]}><Suspense fallback={null}>
        <group scale={K} position={STAD}><Svefnheili>{merki}</Svefnheili></group>
      </Suspense></Strigi>}
  </Leiksvid>
}
