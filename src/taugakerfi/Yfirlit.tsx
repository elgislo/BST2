/** Yfirlit: kynningin á taugakerfinu. Kynning (hvað það er, til hvers og úr hverju) og Skiptingin (hvernig hlutarnir raðast saman). */
import { Suspense, useMemo, useState, type ReactNode } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { LIT_T, Taugalikami, type Taugahopur } from '../heili/Senur'
import { MJO, Takkar, undirslod, type Rammi } from '../lifur/efni'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { stokkva } from '../svid/leid'
import { Nofn } from '../svid/Nofn'
import { merkt, useVal, type Kaflagerd, type Stadur } from './Dulkaflar'
import { Vidbot } from './Utk'
import './mtk.css'

type Kafli = 'kynning' | 'skiptingin'
type Synd = Partial<Record<Taugahopur, number>>
/** Hluti kerfisins: hvar nafnið er, hvað lýsist upp og hvert er farið til að lesa meira. */
interface Partur extends Stadur { synd: Synd; leid: string }
const KAFLAR: [Kafli, string][] = [['kynning', 'Kynning'], ['skiptingin', 'Skiptingin']]
const LIKAMI: Horn = { fra: MJO ? [5, 1, 33] : [6, 2.6, 29], a: [0, 0.5, 0] }

const Likami = ({ synd, litir, uttaug, nofn, velja }: { synd: Synd; litir?: Partial<Record<Taugahopur, string>>; uttaug: boolean; nofn: ReturnType<typeof merkt>; velja: (id: string) => void }) =>
  <Strigi horn={LIKAMI} hlidrun={0.12} min={6} max={60} ljomi={0.26} lysing="Líkami með taugakerfinu lýstu upp"><Suspense fallback={null}>
    <Taugalikami synd={synd} litir={litir} valid={null} stada={null} svar={false} merki={false} />{uttaug && <Vidbot v={null} />}
    <Nofn listi={nofn} onSmell={velja} jadar={60} />
  </Suspense></Strigi>
const Lesa = ({ leid }: { leid: string }) => <div className="takkar"><button type="button" onClick={() => stokkva(leid)}>Skoða nánar</button></div>

/* ---------- Kynning ---------- */
const HLUTAR: Partur[] = [
  { id: 'heili', n: 'Heilinn', l: 'encephalon', p: [0.25, 7.5, 0.35], hl: 1, synd: { heili: 1, maena: 0.25 }, leid: '/heili/mtk/heilinn',
    x: <>Hann vinnur úr því sem þú skynjar, man og ákveður hvað þú gerir næst. Heilinn þarf stöðugt súrefni. Stöðvist blóðið til hans líður yfir þig á 5 til 10 sekúndum. <H b="Gu 544, 545, 743" r={['whinnery13', 'anoxia24']} /></> },
  { id: 'maena', n: 'Mænan', l: 'medulla spinalis', p: [0, 3.9, -0.4], hl: -1, synd: { maena: 1 }, leid: '/heili/mtk/maenan',
    x: <>Hún flytur boð á milli heilans og líkamans og stýrir sjálf einföldum viðbrögðum. Slitni hún í sundur ná skipanir heilans ekki lengur til vöðvanna sem fá taugar fyrir neðan. <H b="Gu 545, 665" /></> },
  { id: 'taugar', n: 'Taugarnar', l: 'nervi', p: [1.9, 4, 0.1], hl: 1, synd: { maenut: 1, heilat: 1, maena: 0.25 }, leid: '/heili/utk',
    x: <>Þær tengja heilann og mænuna við húð, vöðva og líffæri. Missi vöðvi taugina sína fær hann engin boð og byrjar strax að rýrna. <H b="Gr 31; Gu 82" /></> },
  { id: 'drif', n: 'Driftaugar', l: 'pars sympathica', p: [-0.29, 4.4, -0.35], hl: -1, synd: { drift: 1, maena: 0.25 }, leid: '/heili/drif',
    x: <>Þær búa líkamann undir átök. Hjartað slær hraðar og æðar þrengjast svo blóðþrýstingurinn hækkar. Þær vinna líka í hvíld og án þeirra félli þrýstingurinn um helming. <H b="Gu 203, 735, 738" /></> },
  { id: 'sef', n: 'Seftaugar', l: 'pars parasympathica', p: [0.24, 5.1, 0.1], hl: 1, synd: { sef: 1, maena: 0.25 }, leid: '/heili/sef',
    x: <>Þær ráða mestu í ró. Þær hægja á hjartanu og koma meltingunni af stað. Án þeirra missir maginn spennuna og hægðatregða getur fylgt. <H b="Gu 734, 735, 737" /></> },
  { id: 'net', n: 'Tauganet þarmanna', l: 'systema nervosum entericum', p: [-0.3, 1.1, 0.75], hl: -1, synd: { ens: 1 }, leid: '/heili/tharmar',
    x: <>Það er í vegg meltingarvegarins og hreyfir hann án þess að heilinn þurfi að segja til. Vanti netið á kafla í ristlinum kemst innihaldið ekki þar í gegn. <H b="Gu 755, 802" /></> },
]
const ALLT: Synd = { heili: 1, maena: 1, heilat: 0.9, maenut: 1, drift: 0.55, sef: 0.7, ens: 0.7 }
function Kynning({ ramma, rod }: Kaflagerd) {
  const [v, velja] = useVal(), h = HLUTAR.find((x) => x.id === v)
  const blad = <>{rod}{h ? <><h2>{h.n}</h2><p className="latina">{h.l}</p><Mal>{h.x}</Mal><Lesa leid={h.leid} /></> : <>
    <h2>Taugakerfið tengir líkamann saman</h2><p className="latina">systema nervosum</p>
    <Mal>Það er heilinn, mænan og taugarnar sem liggja þaðan út um allan líkamann. Eftir taugunum berast boð um það sem gerist í líkamanum og í kringum þig, og skipanir til baka. <H b="Gr 31; Gu 543" /></Mal>
    <Mal>Þess vegna geturðu fundið til, hugsað og hreyft þig. Taugakerfið stillir líka hjartsláttinn, blóðþrýstinginn og meltinguna án þess að þú vitir af því. <H b="Gu 543, 729" /></Mal>
    <Mal className="smatt">Smelltu á nafn til að sjá hvað það gerir.</Mal></>}</>
  return <Leiksvid {...ramma} stadur="Yfirlit" lykill={`yf-kynning-${v}`} blad={blad}>
    <Likami synd={h?.synd ?? ALLT} uttaug={!h || v === 'taugar'} nofn={merkt(HLUTAR, v)} velja={velja} />
  </Leiksvid>
}

/* ---------- Skiptingin ---------- */
type Skipting = 'stadur' | 'verk' | 'dul'
const MID = LIT_T.heili, UT = LIT_T.maenut, DUL = '#8f8cff', DRIF = LIT_T.driftF, SEF = LIT_T.sefF
const SKIPT: Record<Skipting, { t: string; h: string; x: ReactNode; synd: Synd; litir: Partial<Record<Taugahopur, string>>; uttaug: string | null; lykill: [string, string][]; partar: Partur[] }> = {
  stadur: {
    t: 'Mið og út', h: 'Mið og út: hvar er það?', synd: { heili: 1, maena: 1, heilat: 1, maenut: 1 }, uttaug: 'ut', litir: { maena: MID, heilat: UT, maenut: UT, drift: UT, sef: UT, ens: UT }, lykill: [[MID, 'Miðtaugakerfið'], [UT, 'Úttaugakerfið']],
    x: <>Fyrst er skipt eftir staðnum. Heilinn og mænan eru miðtaugakerfið. Allt taugakerfið þar fyrir utan er úttaugakerfið. <H b="Gr 31; Me 66" /></>,
    partar: [
      { id: 'mid', n: 'Miðtaugakerfið', l: 'systema nervosum centrale', p: [0.25, 7.5, 0.35], hl: 1, synd: { heili: 1, maena: 1 }, leid: '/heili/mtk', x: <>Hér er unnið úr boðunum og svarið ákveðið. Kerfið er varið með beini: heilinn er í höfuðkúpunni og mænan í hryggnum. <H b="Gr 31, 32; Gu 543" /></> },
      { id: 'ut', n: 'Úttaugakerfið', l: 'systema nervosum periphericum', p: [-1.9, 4, 0.1], hl: -1, synd: { heilat: 1, maenut: 1, drift: 0.7, sef: 0.8, ens: 0.8 }, leid: '/heili/utk', x: <>Það tengir miðtaugakerfið við líkamann. Hingað teljast líka driftaugar, seftaugar og tauganet þarmanna. <H b="Gr 31; Me 66" /></> },
    ],
  },
  verk: {
    t: 'Vil og dul', h: 'Vil og dul: hverju stýrir það?', synd: { maenut: 1, heilat: 0.8, drift: 0.9, sef: 0.95 }, uttaug: 'vil', litir: { maenut: UT, heilat: UT, drift: DUL, sef: DUL }, lykill: [[UT, 'Viltaugakerfið'], [DUL, 'Dultaugakerfið']],
    x: <>Svo er skipt eftir verkinu. Viltaugakerfið sér um það sem þú finnur og hreyfir viljandi. Dultaugakerfið sér um líffærin. <H b="Gr 33; Me 66" /></>,
    partar: [
      { id: 'vil', n: 'Viltaugakerfið', p: [-1.9, 4, 0.1], hl: -1, synd: { maenut: 1, heilat: 0.8 }, leid: '/heili/utk/vodvinn', x: <>Það ber skyn frá húð og vöðvum inn og skipanir út í beinagrindarvöðvana. Þess vegna geturðu gripið um hlut og fundið fyrir honum um leið. <H b="Gr 33; Me 66" /></> },
      { id: 'dul', n: 'Dultaugakerfið', l: 'systema nervosum autonomicum', p: [0.25, 4.2, 0.3], hl: 1, synd: { drift: 0.9, sef: 0.95 }, leid: '/heili/dul', x: <>Það stýrir hjartavöðva, sléttum vöðvum og kirtlum. Það gerist án viljans, svo hjartslátturinn og blóðþrýstingurinn breytast eftir þörfum líka þegar þú sefur. <H b="Gr 38; Gu 729" /></> },
    ],
  },
  dul: {
    t: 'Drif og sef', h: 'Drif og sef: átök eða ró?', synd: { drift: 0.95, sef: 1 }, uttaug: null, litir: { drift: DRIF, sef: SEF }, lykill: [[DRIF, 'Drif'], [SEF, 'Sef']],
    x: <>Dultaugakerfið skiptist aftur í tvennt. Drifið eykst í átökum og sefið ræður mestu í ró. Flest líffæri fá boð frá báðum, svo hægt er að herða á þeim og hægja. <H b="Gu 729, 735, 738" /></>,
    partar: [
      { id: 'drif', n: 'Drif', l: 'pars sympathica', p: [-0.29, 4.4, -0.35], hl: -1, synd: { drift: 1 }, leid: '/heili/drif', x: <>Það kemur úr miðhluta mænunnar og virkjar oft allan líkamann í einu. Þá fá vöðvarnir meira blóð en meltingin minna. <H b="Gu 729, 738" /></> },
      { id: 'sef', n: 'Sef', l: 'pars parasympathica', p: [0.24, 5.1, 0.1], hl: 1, synd: { sef: 1 }, leid: '/heili/sef', x: <>Það kemur úr heilastofninum og neðsta hluta mænunnar. Það er nákvæmara en drifið og getur hægt á hjartanu án þess að hreyfa við maganum. <H b="Gu 730, 738" /></> },
    ],
  },
}
function Skiptingin({ ramma, rod }: Kaflagerd) {
  const [s, setS] = useState<Skipting>('stadur'), [v, velja, setV] = useVal(), S = SKIPT[s], h = S.partar.find((x) => x.id === v)
  const nofn = useMemo(() => merkt(S.partar, v), [S, v])
  const blad = <>{rod}<Takkar merki="Skipting" kostir={(Object.keys(SKIPT) as Skipting[]).map((k) => [k, SKIPT[k].t] as [Skipting, string])} gildi={s} velja={(x) => { setS(x); setV(null) }} />
    {h ? <><h2>{h.n}</h2>{h.l && <p className="latina">{h.l}</p>}<Mal>{h.x}</Mal></> : <><h2>{S.h}</h2><Mal>{S.x}</Mal></>}
    <ul className="lykill i-rod">{S.lykill.map(([c, t]) => <li key={t}><i style={{ background: c }} />{t}</li>)}</ul>
    {h ? <Lesa leid={h.leid} /> : <Mal className="smatt">Smelltu á nafn til að sjá annan hlutann í einu.</Mal>}</>
  return <Leiksvid {...ramma} stadur="Yfirlit" lykill={`yf-skipting-${s}-${v}`} blad={blad}>
    <Likami synd={h?.synd ?? S.synd} litir={S.litir} uttaug={!!S.uttaug && (!v || v === S.uttaug)} nofn={nofn} velja={velja} />
  </Leiksvid>
}

export default function Yfirlit({ ramma }: { ramma: Rammi }) {
  const [k, setK] = useState<Kafli>(() => undirslod(['kynning', 'skiptingin'] as const, 'kynning')), rod = <Takkar merki="Sýn á kaflana" kostir={KAFLAR} gildi={k} velja={setK} />
  return k === 'skiptingin' ? <Skiptingin ramma={ramma} rod={rod} /> : <Kynning ramma={ramma} rod={rod} />
}
