/** Flipinn Tilfinningar og umbun. Undirsíður: hlutarnir (randkerfið tekið í sundur),
 * umbun (dópamínspáin og umbunarbrautin) og ottinn (mandlan og keðjan niður í líkamann).
 * Gögnin eru í tilfinning.ts. */
import { Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { MJO, Takkar, undirslod, type Rammi } from '../lifur/efni'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Randsena } from './Randkerfid'
import { dopamin, HLUTAR, HLUTI, LOTUR, LOTUTEXTI, VERDL, VISB, type Hluti, type Lota } from './tilfinning'
import { Kafa } from './Kafa'

type Undir = 'hlutarnir' | 'umbun' | 'ottinn'
const UNDIR: [Undir, string][] = [['hlutarnir', 'Hlutarnir'], ['umbun', 'Umbun'], ['ottinn', 'Óttinn']]

/** Klukka sem gengur í hring og uppfærir blaðið um það bil tuttugu sinnum á sekúndu. */
function useKlukka(lengd: number, ganga = true) {
  const [t, setT] = useState(0)
  useEffect(() => {
    if (!ganga) return
    let a = 0, sid = performance.now(), nu = 0
    const f = (n: number) => { nu = (nu + (n - sid) / 1000) % lengd; sid = n; setT(nu); a = requestAnimationFrame(f) }
    a = requestAnimationFrame(f)
    return () => cancelAnimationFrame(a)
  }, [lengd, ganga])
  return t
}

/* ---------- Hlutarnir ---------- */
const HLUTATEXTI: Record<Hluti, ReactNode> = {
  gyrdill: <>Hringurinn af gömlum berki ofan á hvelatengslunum. Hann er tveggja átta tenging milli nýja barkarins og neðri hluta randkerfisins, svo hugsun og tilfinning nái hvor til annarrar. Hann heldur líka aftur af reiðiviðbragðinu. <H b="Gu 714, 715, 718" /></>,
  dreki: <>Drekinn metur hvort það sem berst inn skipti máli. Reynist það gleðja eða meiða festist það í minni, annars venst maður því og hættir að taka eftir því. Án beggja drekanna lærast engin ný nöfn eða staðreyndir. <H b="Gu 719" /></>,
  mandla: <>Mandlan les stöðu manns gagnvart umhverfinu og ákveður hvort viðbragðið eigi að vera ótti, árás eða ró. Hún hefur þétt tengsl í báðar áttir við undirstúkuna. <H b="Gu 719, 720" /></>,
  undirstuka: <>Undirstúkan er innan við 1% af massa heilans en stýrir þaðan sjálfvirka taugakerfinu, heiladinglinum og stórum hluta tilfinningahegðunar. Umbunar- og refsistöðvarnar liggja í henni. <H b="Gu 715, 717" /></>,
  stuka: <>Stúkan er umskiptistöðin. Boð úr skynfærunum fara um hana á leið í börkinn, og randkerfið sendir líka boð þangað og fær þaðan. <H b="Gu 715" /></>,
  midheili: <>Í miðheilanum eru dópamínfrumurnar sem senda í umbunarstöðina, og þar í kring liggur gráa svæðið umhverfis vatnsleiðsluna, öflugasta refsisvæðið. <H b="Gu 717, 718" /></>,
}
const HLUTAKAFA: [string, ReactNode][] = [
  ['Hvað er randkerfið?', <>Hringur af gömlum berki og kjörnum undir honum sem umlykur efsta hluta heilastofnsins. Hann ræður hegðun, tilfinningum og hvötum, og undirstúkan er miðstöðin. <H b="Gu 714, 715" /></>],
  ['Hvað gerist þegar umbunarstöðvarnar eru ertar?', <>Dýr sem getur ert þær sjálft heldur því áfram og slekkur ekki á sér. Erting á refsisvæðunum veldur hinu gagnstæða: ótta, sársauka og flótta, og hún getur slökkt alveg á umbuninni. Ótti vegur þyngra en ánægja. <H b="Gu 717, 718" /></>],
  ['Hvers vegna man maður það sem skiptir máli?', <>Áreiti sem hvorki gleður né meiðir hverfur úr berkinum við endurtekningu og maður venst því. Áreiti sem umbunar eða refsar styrkist þess í stað. Þannig hendir heilinn meira en 99% af því sem á hann berst. <H b="Gu 718, 719" /></>],
  ['Hvað er reiðiviðbragðið?', <>Sterk erting á refsisvæðum undirstúkunnar vekur varnarstöðu, uppreist hár, víð augu og árás við minnsta tilefni. Kjarnar í undirstúkunni sjálfri og gyrðilfellingin halda því venjulega í skefjum. <H b="Gu 718" /></>],
  ['Er þetta eins hjá fólki og dýrum?', <>Grunnurinn er sá sami en tilraunirnar sem kortið byggir á eru á dýrum. Hjá fólki koma upplýsingarnar úr skurðaðgerðum, slysum og sjúkdómum, og þær eru strjálli. <H b="Gu 717, 720" /></>],
]
function useHlutarnir() {
  const [valid, setValid] = useState<Hluti | null>(null)
  const blad = <>
    <h2>{valid ? HLUTI[valid].n : 'Randkerfið'}</h2>
    <Mal>{valid ? HLUTATEXTI[valid]
      : <>Innan við börkinn liggur hringur af eldri heila: gyrðilfellingin ofan á hvelatengslunum, drekinn og mandlan inni í gagnaugablaðinu og undirstúkan og stúkan í miðjunni. Þessi kerfi ráða hegðun, tilfinningum og hvötum. Smelltu á hluta. <H b="Gu 714, 715" /></>}</Mal>
    <Takkar merki="Hluti" kostir={HLUTAR.map((h) => [h.id, h.n] as [Hluti, string])} gildi={valid} velja={(h) => setValid((v) => (v === h ? null : h))} />
    <Mal className="smatt">Lögunin er úr líkani af heila og hlutföllin eru rétt, en litirnir eru valdir til að greina hlutana að.</Mal>
    <Kafa sp={HLUTAKAFA} />
  </>
  return { blad, valid, setValid }
}

/* ---------- Umbun ---------- */
const UMBUNKAFA: [string, ReactNode][] = [
  ['Hvað segir dópamínið?', <>Ekki „þetta var gott“ heldur „þetta var betra en ég bjóst við“. Svörunin mælir muninn á því sem gerðist og því sem var spáð, og þess vegna hverfur toppurinn þegar verðlaunin eru orðin fyrirsjáanleg. <H b="Me 302" r={['schultz97', 'schultz16']} /></>],
  ['Hvert fara boðin?', <>Frá dópamínfrumum í miðheilanum fram í umbunarstöðina í djúpkjörnunum og þaðan áfram í ennisblaðið og gyrðilfellinguna. Sama braut er sú sem vímuefni grípa inn í. <H b="Me 300, 302" /></>],
  ['Af hverju dýfa þegar ekkert kemur?', <>Af því að spáin var hærri en raunin. Þá fer svörunin niður fyrir grunnlínuna á nákvæmlega þeirri stundu sem verðlaunin áttu að koma, og það dregur úr spánni næst. <H r={['schultz16']} /></>],
  ['Er þetta það sama og ánægja?', <>Nei. Dópamínið tengist frekar því að vilja og að læra en að njóta. Þess vegna getur maður sóst eftir einhverju sem veitir litla ánægju. <H b="Me 302" /></>],
  ['Hvað sýnir myndin ekki?', <>Hún sýnir eina dæmigerða svörun en ekki mælingu. Raunverulegar skráningar eru af mörgum frumum í einu og dreifast í tíma. <H r={['schultz16']} /></>],
]
function Dopaminrit({ t, lota }: { t: number; lota: Lota }) {
  const B = 320, H = 110, L = 4
  const x = (s: number) => 16 + (s / L) * (B - 30), y = (v: number) => H / 2 - v * (H / 2 - 14)
  const slod = useMemo(() => {
    let d = ''
    for (let i = 0; i <= 200; i++) { const s = (i / 200) * L; d += `${i ? 'L' : 'M'}${x(s).toFixed(1)} ${y(dopamin(s, lota)).toFixed(1)}` }
    return d
  }, [lota])
  return <svg className="flaedirit" viewBox={`0 0 ${B} ${H}`} role="img" aria-label="Dópamínsvörun í lotunni">
    <line x1={14} y1={H / 2} x2={B - 12} y2={H / 2} stroke="currentColor" strokeWidth={1} opacity={0.5} />
    <line x1={x(VISB)} y1={14} x2={x(VISB)} y2={H - 10} stroke="#8fd0e8" strokeWidth={1} opacity={0.6} strokeDasharray="3 3" />
    <line x1={x(VERDL)} y1={14} x2={x(VERDL)} y2={H - 10} stroke="#ffd84a" strokeWidth={1} opacity={0.6} strokeDasharray="3 3" />
    <text x={x(VISB) + 3} y={H - 2}>merki</text>
    <text x={x(VERDL) + 3} y={H - 2}>verðlaun</text>
    <path d={slod} fill="none" stroke="#7fe0b0" strokeWidth={2.2} />
    <line x1={x(t)} y1={10} x2={x(t)} y2={H - 10} stroke="#fff0e6" strokeWidth={1.4} opacity={0.8} />
  </svg>
}
function useUmbun() {
  const [lota, setLota] = useState<Lota>('nytt')
  const t = useKlukka(4)
  const blad = <>
    <h2>{LOTUR.find(([l]) => l === lota)![1]}</h2>
    <Mal>{LOTUTEXTI[lota]} <H b="Me 302" r={['schultz97']} /></Mal>
    <Dopaminrit t={t} lota={lota} />
    <Takkar merki="Lota" kostir={LOTUR} gildi={lota} velja={(l) => setLota(l)} />
    <Mal className="smatt">Ferillinn er teiknaður eftir lýsingum á dópamínsvörun og er skýringarmynd, ekki mæling.</Mal>
    <Kafa sp={UMBUNKAFA} />
  </>
  return { blad, lota, t }
}

/* ---------- Óttinn ---------- */
const OTTAKAFA: [string, ReactNode][] = [
  ['Hvað gerir mandlan?', <>Hún les stöðuna gagnvart umhverfinu og því sem maður er að hugsa, og sendir svarið áfram. Boðin fara meðal annars í undirstúkuna, sem kveikir á sjálfvirka taugakerfinu og heiladinglinum. <H b="Gu 719, 720" /></>],
  ['Hvað gerist án beggja mandlanna?', <>Klüver-Bucy-heilkenni: óttaleysi, ýkt forvitni um allt, hröð gleymska, árátta til að setja hluti upp í sig og óhamin kynhegðun. Dýrið verður spakt og hættir að varast nokkuð. <H b="Gu 720" /></>],
  ['Fer sársauki þessa leið?', <>Refsisvæðin eru öflugust í gráa svæðinu umhverfis vatnsleiðsluna í miðheilanum og teygja sig upp í undirstúku og stúku. Mandla og dreki hafa veikari svæði af sama tagi. <H b="Gu 717, 718" /></>],
  ['Af hverju slær hjartað hraðar?', <>Af því að undirstúkan sendir niður í heilastofninn, þaðan út í sjálfvirka taugakerfið. Erting á svæðum í gagnaugablaði, gyrðilfellingu og möndlu breytir beinlínis stillingu æðanna. <H b="Gu 203, 715" /></>],
]
function useOttinn() {
  const [mandla, setMandla] = useState(true)
  const [kveikt, setKveikt] = useState(0)
  const t = useRef(0)
  const [, setTikk] = useState(0)
  useEffect(() => {
    if (!kveikt) return
    t.current = 0
    let a = 0, sid = performance.now()
    const f = (n: number) => { t.current += (n - sid) / 1000; sid = n; setTikk((x) => x + 1); if (t.current < 4.5) a = requestAnimationFrame(f) }
    a = requestAnimationFrame(f)
    return () => cancelAnimationFrame(a)
  }, [kveikt])
  const u = t.current
  const bylgja = (fra: number, til: number) => (!kveikt || !mandla ? 0 : Math.max(0, Math.min(1, (u - fra) / 0.35)) * Math.max(0, Math.min(1, (til - u) / 0.6)))
  const virkni = (h: Hluti) => h === 'mandla' ? bylgja(0, 3.4) : h === 'undirstuka' ? bylgja(0.5, 3.8) : h === 'midheili' ? bylgja(1.0, 4.1) : 0
  const komid = kveikt && mandla && u > 1.2
  const blad = <>
    <h2>{!mandla ? 'Engin mandla' : komid ? 'Líkaminn býr sig undir hættu' : 'Hættumerki'}</h2>
    <Mal>{!mandla
      ? <>Báðar möndlurnar eru farnar. Áreitið kemst inn og sést, en ekkert viðbragð fer af stað: enginn ótti, engin varúð og engin breyting á hjartslætti. Þetta er kjarninn í Klüver-Bucy-heilkenni. <H b="Gu 720" /></>
      : komid
        ? <>Mandlan hefur sent í undirstúkuna og hún niður í heilastofninn. Þaðan fer boðið út í sjálfvirka taugakerfið: hjartað slær hraðar, æðarnar þrengjast, öndunin dýpkar og heiladingullinn sendir út streituhormón. <H b="Gu 203, 715, 719" /></>
        : <>Áreiti berst inn um skynfærin og í möndluna. Hún metur stöðuna á hálfmeðvituðu stigi og ákveður hvort viðbragðið eigi að vera ótti, árás eða ekkert. Ýttu á hnappinn og fylgdu keðjunni. <H b="Gu 719, 720" /></>}</Mal>
    <Takkar merki="Áreiti" kostir={[['senda', 'Senda hættumerki']]} gildi={null} velja={() => setKveikt((k) => k + 1)} />
    <Takkar merki="Mandla" kostir={[['a', 'Á sínum stað'], ['af', 'Fjarlægð']]} gildi={mandla ? 'a' : 'af'} velja={(k) => setMandla(k === 'a')} />
    <Mal className="smatt">Keðjan er sýnd í réttri röð en tímann er teygður svo hann sjáist. Viðbrögðin sjálf eru ekki hermd.</Mal>
    <Kafa sp={OTTAKAFA} />
  </>
  return { blad, mandla, virkni }
}

/* ---------- Flipinn ---------- */
const HORN: Horn = MJO ? { fra: [4.6, 1.1, 2.2], a: [0.08, -0.08, -0.04] } : { fra: [3.9, 0.95, 1.9], a: [0.08, -0.08, -0.04] }
const LYSING: Record<Undir, string> = {
  hlutarnir: 'Hlutar randkerfisins inni í gegnsæjum berki',
  umbun: 'Dópamínbrautin frá miðheila í umbunarstöðina og áfram fram í börkinn',
  ottinn: 'Keðjan frá möndlu niður í undirstúku og heilastofn',
}

export default function Tilfinningar({ ramma }: { ramma: Rammi }) {
  const [undir, setUndir] = useState<Undir>(() => undirslod(['hlutarnir', 'umbun', 'ottinn'] as const, 'hlutarnir'))
  const H1 = useHlutarnir(), U = useUmbun(), O = useOttinn()
  const blad = <><Takkar merki="Sýn" kostir={UNDIR} gildi={undir} velja={(u) => { setUndir(u); location.hash = `/heilinn/tilfinningar/${u}` }} />
    {undir === 'hlutarnir' ? H1.blad : undir === 'umbun' ? U.blad : O.blad}</>
  return <Leiksvid {...ramma} lykill={undir} blad={blad}>
    <Strigi key={undir} horn={HORN} hlidrun={0.12} ljomi={0.3} min={1.2} max={9} lysing={LYSING[undir]}><Suspense fallback={null}>
      <group position={[0, -7, 0.08]}>
        {undir === 'hlutarnir'
          ? <Randsena valid={H1.valid} onVelja={(h) => H1.setValid((v) => (v === h ? null : h))} />
          : undir === 'umbun'
            ? <Randsena valid={null} brautir="umbun" merkt={['midheili', 'gyrdill']}
              virkni={(h) => (h === 'midheili' ? Math.max(0, dopamin(U.t, U.lota)) : h === 'gyrdill' ? Math.max(0, dopamin(U.t - 0.25, U.lota)) * 0.7 : 0)} />
            : <Randsena valid={null} brautir="otti" mandla={O.mandla} merkt={['mandla', 'undirstuka']} virkni={O.virkni} />}
      </group>
    </Suspense></Strigi>
  </Leiksvid>
}
