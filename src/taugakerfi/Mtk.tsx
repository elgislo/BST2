/** Miðtaugakerfið: Kynning, Heilinn, Mænan og svo leikurinn með tána aftast (Midtaugakerfi.tsx). Hver kafli er eitt líkan með nöfnum, eins og í Brjóstinu. */
import { Suspense, useMemo, useState, type ReactNode } from 'react'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Heilinn } from '../heili/Senur'
import { HLUTAR as HEILI } from '../heilinn/hlutar'
import { Hluti, MJO, ror, Takkar, undirslod, type Rammi } from '../lifur/efni'
import { ENDI, gangz } from '../maena/likan'
import { Hryggur, Maena } from '../maena/Likon'
import { formid, Sneid, stadir } from '../maena/Sneid'
import type { P3 } from '../sjukdomar/Senur'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { stokkva } from '../svid/leid'
import { Nofn } from '../svid/Nofn'
import Leikur from './Midtaugakerfi'
import './mtk.css'

type Kafli = 'kynning' | 'heilinn' | 'maenan' | 'tain'
const KAFLAR: [Kafli, string][] = [['kynning', 'Kynning'], ['heilinn', 'Heilinn'], ['maenan', 'Mænan'], ['tain', 'Táin']]
interface Stadur { id: string; n: string; l?: string; x: ReactNode; p: P3; hl: 1 | -1 }
interface Kaflagerd { ramma: Rammi; rod: ReactNode }
const merkt = (L: Stadur[], v: string | null) => L.map((x) => ({ id: x.id, p: x.p, texti: x.n, hlid: x.hl, bent: x.id === v }))
const useVal = () => { const [v, setV] = useState<string | null>(null); return [v, (id: string | null) => setV((n) => (n === id ? null : id)), setV] as const }

/* ---------- Kynning ---------- */
const HVEL = ['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad'], STOFN = ['midheili', 'bru', 'maenukylfa']
const KERFID: Stadur[] = [
  { id: 'hvel', n: 'Heilahvelin', l: 'hemispheria cerebri', p: [0.45, 7.5, 0.2], hl: -1, x: <>Stærsti hluti heilans. Yst er heilabörkurinn sem geymir mest af minningunum þínum. <H b="Gr 31, 32; Gu 545" /></> },
  { id: 'litliheili', n: 'Litli heili', l: 'cerebellum', p: [0.3, 6.6, -0.65], hl: 1, x: <>{HEILI.litliheili.t} <H b={HEILI.litliheili.b!} /></> },
  { id: 'stofn', n: 'Heilastofn', l: 'truncus encephali', p: [0.12, 6.45, -0.15], hl: -1, x: <>Tengir heilann við mænuna. Héðan er önduninni og blóðþrýstingnum stýrt án þess að þú hugsir um það. <H b="Gr 32; Gu 545" /></> },
  { id: 'maena', n: 'Mænan', l: 'medulla spinalis', p: [0.03, 4.2, gangz(4.2)], hl: -1, x: <>Flytur boð á milli heilans og líkamans. Hún getur líka svarað sjálf án þess að spyrja heilann. <H b="Gu 545" /></> },
  { id: 'hryggur', n: 'Hryggur', l: 'columna vertebralis', p: [0.1, 2.9, -0.75], hl: 1, x: <>Mænan liggur inni í hryggnum eins og heilinn í höfuðkúpunni. Himnur og mænuvökvi verja þau líka. <H b="Gr 32" /></> },
]
function Kynning({ ramma, rod }: Kaflagerd) {
  const [v, velja] = useVal(), h = KERFID.find((x) => x.id === v)
  const lyst = v === 'hvel' ? HVEL : v === 'stofn' ? STOFN : v === 'litliheili' ? ['litliheili'] : []
  const smellt = (n: string) => velja(HVEL.includes(n) ? 'hvel' : n === 'litliheili' ? n : STOFN.includes(n) ? 'stofn' : 'hvel')
  const blad = <>{rod}{h ? <><h2>{h.n}</h2><p className="latina">{h.l}</p><Mal>{h.x}</Mal></> : <>
    <h2>Heilinn og mænan</h2><p className="latina">systema nervosum centrale</p>
    <Mal>Saman mynda þau miðtaugakerfið. Þangað berast boð úr öllum líkamanum. Þar er unnið úr þeim og þaðan fara skipanir til baka. <H b="Gr 31; Gu 543" /></Mal>
    <Mal className="smatt">Smelltu á nafn til að skoða hlutann.</Mal></>}</>
  return <Leiksvid {...ramma} stadur="Miðtaugakerfið" lykill={`mtk-kynning-${v}`} blad={blad}>
    <Strigi horn={{ fra: MJO ? [15, 5.2, -6] : [11.4, 5, -4.6], a: [0, 4.45, -0.3] }} hlidrun={0.12} min={3} max={30} ljomi={0.25} lysing="Heilinn og mænan í hryggnum"><Suspense fallback={null}>
      <group position={[0, 7, -0.08]}><Heilinn syn="utan" valid={lyst} nofn={{}} onVelja={smellt} /></group>
      <Hryggur birta={v === 'hryggur' ? 1 : 0.28} /><Maena raetur={false} valid={null} birta={v && v !== 'maena' ? 0.6 : 1.15} />
      <Nofn listi={merkt(KERFID, v)} onSmell={velja} jadar={60} />
    </Suspense></Strigi>
  </Leiksvid>
}

/* ---------- Heilinn ---------- */
const S = (id: string, p: P3, hl: 1 | -1): Stadur => ({ id, n: HEILI[id].n, p, hl, x: <>{HEILI[id].t} <H b={HEILI[id].b} r={HEILI[id].r} /></> })
const HSTOFN = (p: P3): Stadur => ({ id: 'stofn', n: 'Heilastofn', p, hl: -1, x: <>Miðheili, brú og mænukylfa. Héðan er önduninni og blóðþrýstingnum stýrt án þess að þú hugsir um það. <H b="Gr 32; Gu 545" /></> })
const UTAN = [S('ennisblad', [0.5, 7.3, 0.55], -1), S('hreyfiborkur', [0.44, 7.6, -0.02], -1), S('gagnaugablad', [0.62, 6.9, 0.05], -1), HSTOFN([0.12, 6.4, -0.12]), S('skynborkur', [0.44, 7.6, -0.3], 1), S('hvirfilblad', [0.42, 7.45, -0.62], 1), S('hnakkablad', [0.3, 7.02, -0.95], 1), S('litliheili', [0.35, 6.62, -0.6], 1)]
const INNAN = [S('undirstuka', [0.02, 6.92, 0.11], -1), S('heiladingull', [0.02, 6.79, 0.16], -1), HSTOFN([0.02, 6.62, -0.06]), S('hvelatengsl', [0.02, 7.26, -0.1], 1), S('stuka', [0.02, 7.04, -0.1], 1), S('litliheili', [0.02, 6.64, -0.55], 1)]
function Heilakafli({ ramma, rod }: Kaflagerd) {
  const [syn, setSyn] = useState<'utan' | 'midja'>('utan'), [v, velja, setV] = useVal(), L = syn === 'utan' ? UTAN : INNAN, h = L.find((x) => x.id === v)
  const smellt = (n: string) => { const id = STOFN.includes(n) ? 'stofn' : n; if (L.some((x) => x.id === id)) velja(id) }
  const blad = <>{rod}{h ? <><h2>{h.n}</h2><Mal>{h.x}</Mal></> : <><h2>Heilinn</h2><p className="latina">encephalon</p>
    <Mal>Hér verða skynjun, hugsun og minni til. Hver hluti hefur sitt verk en þeir vinna alltaf saman. Í heilanum eru um 86 milljarðar taugafrumna. <H b="Gu 545; Me 77" r={['azevedo09', 'herculano09']} /></Mal></>}
    <Takkar merki="Skurður" kostir={[['utan', 'Utan frá'], ['midja', 'Skorinn í miðju']]} gildi={syn} velja={(x) => { setSyn(x); setV(null) }} />
    <div className="takkar"><button type="button" onClick={() => stokkva('/heilinn')}>Allt um heilann</button></div></>
  return <Leiksvid {...ramma} stadur="Miðtaugakerfið" lykill={`mtk-heilinn-${syn}-${v}`} blad={blad}>
    <Strigi simavidd={1.2} horn={{ fra: MJO ? [5.6, 0.7, 0.9] : [4.6, 0.6, 0.7], a: [0, -0.06, -0.08] }} hlidrun={0.12} min={1.5} max={14} ljomi={0.3} lysing="Heilinn með nöfnum hlutanna"><Suspense fallback={null}>
      <Heilinn syn={syn} valid={v === 'stofn' ? STOFN : v ? [v] : []} nofn={{}} onVelja={smellt} />
      <group position={[0, -7, 0.08]}><Nofn key={syn} listi={merkt(L, v)} onSmell={velja} jadar={syn === 'midja' && !MJO ? 130 : 50} /></group>
    </Suspense></Strigi>
  </Leiksvid>
}

/* ---------- Mænan ---------- */
const HRYGG: Stadur[] = [
  { id: 'hals', n: 'Hálsþykkildi', p: [-0.06, 5.5, gangz(5.5)], hl: -1, x: <>Mænan er breiðari hér því héðan koma taugarnar í handleggina. <H b="Gr 99" /></> },
  { id: 'lend', n: 'Lendaþykkildi', p: [-0.05, 2.5, gangz(2.5)], hl: -1, x: <>Mænan er líka breiðari hér því héðan koma taugarnar í fæturna. <H b="Gr 99" /></> },
  { id: 'taugar', n: 'Mænutaugar', p: [0.33, 4, gangz(4)], hl: 1, x: <>31 par af taugum gengur út á milli hryggjarliðanna. Þær bera skynboð inn og hreyfiboð út. <H b="Gr 106, 109" /></> },
  { id: 'keila', n: 'Mænukeila', p: [0, ENDI + 0.12, gangz(ENDI)], hl: -1, x: <>Hér endar mænan, á milli fyrsta og annars lendaliðar. Hryggurinn nær mun neðar. <H b="Gr 99" /></> },
  { id: 'tagl', n: 'Mænutagl', p: [0.03, 1.2, gangz(1.2)], hl: 1, x: <>Neðan við mænuna hanga rætur neðstu tauganna, eins og tagl á hesti. <H b="Gr 107; 241" /></> },
]
const DEILD = 5, FO = formid(DEILD), HX = FO.rx + 0.95, st = stadir(DEILD, 1)
const SNID: Stadur[] = [
  { id: 'gratt', n: 'Gráa efnið', p: [-st.framhorn[0], st.framhorn[1], 0.3], hl: -1, x: <>Hér eru frumubolir taugafrumnanna. Það er eins og H í laginu. <H b="Gr 100" /></> },
  { id: 'hvitt', n: 'Hvíta efnið', p: [-st.hreyfi[0] * 1.15, st.hreyfi[1], 0.28], hl: -1, x: <>Hér liggja símar taugafrumnanna í knippum. Sum bera boð upp til heilans og önnur niður. <H b="Gr 100" /></> },
  { id: 'aftur', n: 'Afturrót', p: [FO.rx + 0.3, FO.ry * 0.66, 0.08], hl: 1, x: <>Skynboðin koma hér inn í mænuna. <H b="Gr 106" /></> },
  { id: 'hnod', n: 'Mænuhnoð', p: [HX - 0.18, 0.28, 0.15], hl: 1, x: <>Hér eru frumubolir skyntaugafrumnanna. Þeir eru utan við sjálfa mænuna. <H b="Gr 106" /></> },
  { id: 'fram', n: 'Framrót', p: [FO.rx + 0.3, -FO.ry * 0.58, 0.08], hl: 1, x: <>Hreyfiboðin fara hér út til vöðvanna. <H b="Gr 106" /></> },
]
const BLAR = { a: '#6fb0f0', b: '#3a6aa8', tid: 6, hryf: 0.01 }, RAUD = { a: '#f07a70', b: '#a83a38', tid: 6, hryf: 0.01 }, GUL = { a: '#ecd890', b: '#b09a50', tid: 6, hryf: 0.01 }
function Snidid({ v, velja }: { v: string | null; velja: (id: string) => void }) {
  const r = useMemo(() => ([1, -1] as const).map((h) => { const a = stadir(DEILD, h), D = (p: P3[], q: number) => ror(p, q, 40, 10); return {
    h, a: D([[a.afturhorn[0], a.afturhorn[1], 0], [a.rotA[0], a.rotA[1], 0], [h * (FO.rx + 0.35), FO.ry * 0.62, 0], [h * HX, 0.18, 0]], 0.075),
    f: D([[a.framhorn[0], a.framhorn[1], 0], [a.rotF[0], a.rotF[1], 0], [h * (FO.rx + 0.4), -FO.ry * 0.5, 0], [h * HX, -0.02, 0]], 0.065), u: D([[h * HX, 0.08, 0], [h * (HX + 0.8), -0.12, 0]], 0.12) } }), [])
  const kula = useMemo(() => { const g = new THREE.SphereGeometry(1, 30, 22); g.scale(0.27, 0.17, 0.17); return g }, [])
  return <><Sneid i={DEILD} valid={(q) => (q === 'gratt' ? v === 'gratt' : v === 'hvitt')} onVelja={(q) => velja(q === 'gratt' ? 'gratt' : 'hvitt')} />
    {r.map((x) => <group key={x.h}><Hluti geo={x.a} gerd={BLAR} valid={v === 'aftur'} onVelja={() => velja('aftur')} /><Hluti geo={x.f} gerd={RAUD} valid={v === 'fram'} onVelja={() => velja('fram')} /><Hluti geo={x.u} gerd={GUL} />
      <group position={[x.h * (HX - 0.22), 0.25, 0]} rotation={[0, 0, x.h * -0.55]}><Hluti geo={kula} gerd={BLAR} valid={v === 'hnod'} onVelja={() => velja('hnod')} /></group></group>)}
    <Nofn listi={merkt(SNID, v)} onSmell={velja} /></>
}
const HORN_HR: Horn = { fra: MJO ? [4.6, 3.5, -12] : [3.6, 3.4, -10], a: [0, 3.35, -0.35] }, HORN_SN: Horn = { fra: MJO ? [1.4, 1.3, 11.2] : [1.7, 1.6, 13], a: [0, -0.05, 0] }
function Maenukafli({ ramma, rod }: Kaflagerd) {
  const [syn, setSyn] = useState<'heil' | 'snid'>('heil'), [v, velja, setV] = useVal(), L = syn === 'heil' ? HRYGG : SNID, h = L.find((x) => x.id === v)
  const blad = <>{rod}{h ? <><h2>{h.n}</h2><Mal>{h.x}</Mal></> : syn === 'heil' ? <><h2>Mænan</h2><p className="latina">medulla spinalis</p>
    <Mal>Öll boð á milli heilans og útlimanna fara hér um. Mænan stýrir líka sjálf einföldum viðbrögðum, eins og að kippa líkamanum frá því sem meiðir. <H b="Gu 545" /></Mal></> : <><h2>Mænan skorin þvert</h2>
    <Mal>Gráa efnið er innst og hvíta efnið utan um það. Afturrótin kemur inn með skynboð og framrótin fer út með hreyfiboð. <H b="Gr 100, 106" /></Mal></>}
    <Takkar merki="Skurður" kostir={[['heil', 'Í hryggnum'], ['snid', 'Skorin þvert']]} gildi={syn} velja={(x) => { setSyn(x); setV(null) }} />
    <div className="takkar"><button type="button" onClick={() => stokkva('/maena')}>Allt um mænuna</button></div></>
  return <Leiksvid {...ramma} stadur="Miðtaugakerfið" lykill={`mtk-maenan-${syn}-${v}`} blad={blad}>
    <Strigi key={syn} simavidd={syn === 'snid' ? 1.6 : 1} horn={syn === 'heil' ? HORN_HR : HORN_SN} hlidrun={0.12} min={2} max={24} ljomi={0.22} lysing={syn === 'heil' ? 'Mænan inni í hryggnum' : 'Þversnið af mænunni með rótum'}><Suspense fallback={null}>
      {syn === 'heil' ? <><Hryggur birta={0.28} /><Maena litud={v === 'taugar' ? 1 : 0.6} onVelja={() => velja('taugar')} /><Nofn listi={merkt(HRYGG, v)} onSmell={velja} jadar={60} /></> : <Snidid v={v} velja={velja} />}
    </Suspense></Strigi>
  </Leiksvid>
}

export default function Mtk({ ramma }: { ramma: Rammi }) {
  const [k, setK] = useState<Kafli>(() => (['yfir', 'nudd', 'inn'].includes(location.hash.split('/')[3]) ? 'tain' : undirslod(['kynning', 'heilinn', 'maenan', 'tain'] as const, 'kynning')))
  const rod = <Takkar merki="Sýn á kaflana" kostir={KAFLAR} gildi={k} velja={setK} />
  return k === 'tain' ? <Leikur ramma={ramma} rod={rod} /> : k === 'heilinn' ? <Heilakafli ramma={ramma} rod={rod} /> : k === 'maenan' ? <Maenukafli ramma={ramma} rod={rod} /> : <Kynning ramma={ramma} rod={rod} />
}
