/** Úttaugakerfið: Kynning, Inni í tauginni, Frá taug til vöðva og svo leikurinn með strengjunum og skærunum aftast (Uttaugakerfi.tsx). */
import { Suspense, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Taugalikami } from '../heili/Senur'
import { Aed, MJO, ror, Takkar, undirslod, type Rammi } from '../lifur/efni'
import type { P3 } from '../sjukdomar/Senur'
import { EC, ecSkref, nullEC, Tenging } from '../stodkerfi/samdrattur/Tenging'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { stokkva } from '../svid/leid'
import { Nofn } from '../svid/Nofn'
import { STADIR, Taugin, type Taugahluti } from './Taugin'
import Leikur from './Uttaugakerfi'
import './mtk.css'

type Kafli = 'kynning' | 'taugin' | 'vodvinn' | 'leikur'
const KAFLAR: [Kafli, string][] = [['kynning', 'Kynning'], ['taugin', 'Inni í tauginni'], ['vodvinn', 'Frá taug til vöðva'], ['leikur', 'Strengirnir']]
interface Stadur<T extends string = string> { id: T; n: string; l?: string; x: ReactNode; p: P3; hl: 1 | -1 }
interface Kaflagerd { ramma: Rammi; rod: ReactNode }
const merkt = (L: Stadur[], v: string | null) => L.map((x) => ({ id: x.id, p: x.p, texti: x.n, hlid: x.hl, bent: x.id === v }))

/* ---------- Kynning ---------- */
const TAUGAR: Stadur[] = [
  { id: 'heila', n: 'Heilataugar', l: 'nervi craniales', p: [0.42, 6.5, 0.66], hl: 1, x: <>Tólf pör sem fara út um göt á höfuðkúpunni. Þær sinna höfði og hálsi, en flökkutaugin nær alla leið niður í kvið. <H b="Gr 850" /></> },
  { id: 'arm', n: 'Taugar í handlegg', l: 'plexus brachialis', p: [1.9, 4, 0.1], hl: 1, x: <>Taugar frá hálsi og efst úr brjósti fléttast saman og greinast svo út í handlegginn og höndina. <H b="Gr 738" /></> },
  { id: 'rif', n: 'Millirifjataugar', l: 'nervi intercostales', p: [-1.2, 3.1, 0.3], hl: -1, x: <>Þær liggja meðfram neðri brún rifjanna og stýra vöðvunum á milli þeirra. <H b="Gr 154, 160" /></> },
  { id: 'maenu', n: 'Mænutaugar', l: 'nervi spinales', p: [-0.35, 5.25, -0.2], hl: -1, x: <>31 par sem kemur út úr mænunni. Þær bera bæði skynboð og hreyfiboð. <H b="Gr 106, 109; Me 66, 67" /></> },
  { id: 'sett', n: 'Settaug', l: 'nervus ischiadicus', p: [-0.86, -1.8, -0.62], hl: -1, x: <>Stærsta taug líkamans. Hún fer aftan á lærinu og stýrir vöðvunum þar, fyrir neðan hné og í fætinum. <H b="Gr 565, 580" /></> },
]
const HOND: P3[] = [[2.32, 1.76, 0.09], [2.35, 1.56, 0.14], [2.42, 1, 0.2], [2.5, 0.35, 0.3], [2.56, -0.3, 0.42], [2.66, -0.8, 0.5], [2.74, -1.2, 0.56]]
const ARMUR: P3[] = [[0.05, 5.1, -0.42], [0.22, 5.04, -0.36], [0.7, 4.83, -0.15], [1.35, 4.56, -0.11], [1.84, 4.12, 0.13], [2.01, 3.66, -0.14], [2.2, 3.14, -0.18], [2.28, 2.45, -0.1], ...HOND.map(([x, y, z]) => [x, y, z - 0.08] as P3)]
const SETT: P3[] = [[0, 1.1, -0.26], [0.3, 0.2, -0.75], [0.72, -0.5, -0.75], [0.86, -1.8, -0.62], [0.88, -3.4, -0.5], [0.86, -4.8, -0.42], [0.92, -6.2, -0.4], [0.96, -7.6, -0.34], [0.98, -8.5, -0.15], [1.08, -8.95, 0.5]]
const spegill = (p: P3[]) => p.map(([x, y, z]) => [-x, y, z] as P3)
/** Taugarnar niður í fingurna, sem vantar á líkamann sjálfan, og stóru taugarnar tvær þegar þær eru valdar. */
export function Vidbot({ v }: { v: string | null }) {
  const g = useMemo(() => ({
    hond: [0, 1, 2, 3, 4].flatMap((i) => { const p = HOND.map(([x, y, z], j) => [x - 0.05 * (i - 2) * (1 + j * 0.12), y, z - 0.08 + 0.05 * (i - 2)] as P3); return [ror(p, 0.022, 40, 8), ror(spegill(p), 0.022, 40, 8)] }),
    arm: [ror(ARMUR, 0.07, 120, 12), ror(spegill(ARMUR), 0.07, 120, 12)], sett: [ror(SETT, 0.08, 140, 12), ror(spegill(SETT), 0.08, 140, 12)],
  }), [])
  return <>{g.hond.map((x, i) => <Aed key={i} geo={x} litur="#ffb347" ljos="#ffd890" puls={0.35} birta={v === 'heila' ? 0.2 : 1} hradi={0.8} />)}
    {(['arm', 'sett'] as const).flatMap((k) => g[k].map((x, i) => <Aed key={k + i} geo={x} litur="#ffd76a" ljos="#ffffff" birta={v === k ? 1 : 0} puls={1.4} hradi={1.1} />))}</>
}
function Kynning({ ramma, rod }: Kaflagerd) {
  const [v, setV] = useState<string | null>(null), velja = (id: string) => setV((n) => (n === id ? null : id)), h = TAUGAR.find((x) => x.id === v)
  const blad = <>{rod}{h ? <><h2>{h.n}</h2><p className="latina">{h.l}</p><Mal>{h.x}</Mal></> : <>
    <h2>Taugarnar út um líkamann</h2><p className="latina">systema nervosum periphericum</p>
    <Mal>Allar taugar utan heila og mænu eru úttaugakerfið. Þær bera skynboð inn í miðtaugakerfið og skipanir til baka út í líkamann. <H b="Gr 31; Me 66, 67" /></Mal>
    <Mal className="smatt">Smelltu á nafn til að skoða taugina.</Mal></>}</>
  const synd = useMemo(() => (v === 'heila' ? { heilat: 1, maenut: 0.15, maena: 0.2 } : v === 'arm' || v === 'sett' ? { maenut: 0.3, heilat: 0.15, maena: 0.3 } : { maenut: 1, heilat: v ? 0.2 : 1, maena: 0.4 }), [v])
  return <Leiksvid {...ramma} stadur="Úttaugakerfið" lykill={`utk-kynning-${v}`} blad={blad}>
    <Strigi horn={{ fra: MJO ? [5, 1, 33] : [6, 2.6, 29], a: [0, 0.5, 0] }} hlidrun={0.12} min={6} max={60} ljomi={0.26} lysing="Líkami með úttaugunum lýstum upp"><Suspense fallback={null}>
      <Taugalikami synd={synd} valid={null} stada={null} svar={false} /><Vidbot v={v} />
      <Nofn listi={merkt(TAUGAR, v)} onSmell={velja} jadar={60} />
    </Suspense></Strigi>
  </Leiksvid>
}

/* ---------- Inni í tauginni ---------- */
const T = (id: Taugahluti, n: string, hl: 1 | -1, x: ReactNode): Stadur<Taugahluti> => ({ id, n, hl, x, p: STADIR[id] })
const LAG: Stadur<Taugahluti>[] = [
  T('epi', 'Epineurium', -1, <>Ysta himnan. Hún er utan um alla taugina og heldur knippunum saman. <H b="242" /></>),
  T('peri', 'Perineurium', -1, <>Himna utan um hvert knippi af þráðum. <H b="242" /></>),
  T('endo', 'Endoneurium', -1, <>Þunnur bandvefur innst. Hann er utan um hvern einasta þráð. <H b="242" /></>),
  T('aedar', 'Æðar', -1, <>Margar æðar liggja á milli knippanna og næra taugina. <H b="242" /></>),
  T('myelin', 'Mýelínslíður', 1, <>Fituhjúpur utan um símann, með litlum bilum á milli. Boðið stekkur á milli bilanna og kemst þannig miklu hraðar. <H b="Gu 67, 68" /></>),
  T('skyn', 'Skynþræðir', 1, <>Þeir bera boð frá skynnemum inn í mænuna. <H b="Me 66, 67" /></>),
  T('hreyfi', 'Hreyfiþræðir', 1, <>Þeir bera skipanir úr mænunni út í vöðvana. <H b="Me 67; Gu 83" /></>),
]
function Taugarkafli({ ramma, rod }: Kaflagerd) {
  const [v, setV] = useState<Taugahluti | null>(null), velja = (id: string) => setV((n) => (n === id ? null : id as Taugahluti)), h = LAG.find((x) => x.id === v)
  const blad = <>{rod}{h ? <><h2>{h.n}</h2><Mal>{h.x}</Mal></> : <><h2>Margir þræðir í einni taug</h2><p className="latina">nervus</p>
    <Mal>Hver þráður er langur sími úr einni taugafrumu. Í mænutaugum liggja skynþræðir og hreyfiþræðir hlið við hlið, en boðin fara hvor í sína átt. <H b="242; Me 66, 67" /></Mal></>}
    <ul className="lykill i-rod"><li><i style={{ background: '#5fb4ff' }} />Boð inn</li><li><i style={{ background: '#ff7d5c' }} />Boð út</li></ul></>
  return <Leiksvid {...ramma} stadur="Úttaugakerfið" lykill={`utk-taugin-${v}`} blad={blad}>
    <Strigi horn={{ fra: MJO ? [9, 3.6, 13] : [7.6, 2.9, 11.4], a: [-0.5, 0, 0.1] }} hlidrun={0.12} min={3} max={34} ljomi={0.12} simavidd={1.15} lysing="Taug skorin þvert, með himnum, knippum, æðum og þráðum"><Suspense fallback={null}>
      <Taugin valid={v} onVelja={velja} /><Nofn listi={merkt(LAG, v)} onSmell={velja} jadar={60} />
    </Suspense></Strigi>
  </Leiksvid>
}

/* ---------- Frá taug til vöðva ---------- */
const BID = 7
const SKREF: Record<number, [string, ReactNode]> = {
  0: ['Boðið kemur eftir tauginni', <>Þegar það nær endanum opnast göng í himnunni og kalsíum flæðir inn. <H b="Gu 83, 84" /></>],
  1: ['Asetýlkólín losnar', <>Kalsíumið fær um 20 til 30 blöðrur til að tæma boðefnið asetýlkólín út í bilið á milli taugar og vöðva. <H b="Gu 83, 84" r={['slater17']} /></>],
  2: ['Vöðvinn tekur við boðinu', <>Asetýlkólín opnar göng á vöðvanum og natríum streymir inn. Þá kviknar nýtt boð í vöðvanum sjálfum. <H b="Gu 84, 85" /></>],
  3: ['Vöðvinn dregst saman', <>Boðið fer eftir vöðvaþræðinum og djúpt inn í hann. Þar losnar kalsíum og vöðvinn dregst saman. <H b="Gu 87, 88" /></>],
  6: ['Boðefninu er eytt', <>Ensím í bilinu eyðir asetýlkólíninu á örfáum millisekúndum, svo hvert boð gefur aðeins einn samdrátt. Kalsíum er dælt til baka og vöðvinn slaknar. <H b="Gu 83, 85, 88" /></>],
  [BID]: ['Frá taug til vöðva', <>Síminn nær alla leið úr mænunni út í vöðvann. Þar greinist hann og hver endi stýrir einum vöðvaþræði. Ein taugafruma stýrir frá þremur og upp í nokkur hundruð þráðum. <H b="Gu 83" /></>],
}
/** Hægir á senunni svo textinn náist og lætur vita þegar nýtt skref byrjar. */
function Vakt({ set }: { set: (n: number) => void }) {
  useFrame((_, dt) => { if (EC.t < 11.9) EC.t = Math.max(0, EC.t - Math.min(dt, 0.05) * 0.62); const s = ecSkref(); set(EC.t >= 11.5 ? BID : s > 2 && s < 6 ? 3 : s) })
  return null
}
function Vodvakafli({ ramma, rod }: Kaflagerd) {
  const [s, setS] = useState(BID), [h, x] = SKREF[s]
  useEffect(() => { nullEC('heilt'); EC.t = 12; return () => { nullEC('heilt') } }, [])
  const blad = <>{rod}<h2>{h}</h2><Mal>{x}</Mal>
    <div className="takkar"><button type="button" className="adal" onClick={() => nullEC('heilt')}>{s === BID ? 'Senda boð' : 'Senda aftur'}</button><button type="button" onClick={() => stokkva('/stod-samdrattur')}>Allt um samdráttinn</button></div></>
  return <Leiksvid {...ramma} stadur="Úttaugakerfið" lykill={`utk-vodvinn-${s}`} blad={blad}>
    <Strigi horn={{ fra: MJO ? [1.6, 1.9, 24] : [-1, 2.2, 16.4], a: [MJO ? -0.3 : -2.3, 0.3, 0] }} hlidrun={0.1} ljomi={0.35} lysing="Taugaendi við vöðvaþráð í sneið"><Suspense fallback={null}>
      <Tenging bilun="heilt" /><Vakt set={setS} />
    </Suspense></Strigi>
  </Leiksvid>
}

export default function Utk({ ramma }: { ramma: Rammi }) {
  const [k, setK] = useState<Kafli>(() => (['strengir', 'skaer'].includes(location.hash.split('/')[3]) ? 'leikur' : undirslod(['kynning', 'taugin', 'vodvinn', 'leikur'] as const, 'kynning')))
  const rod = <Takkar merki="Sýn á kaflana" kostir={KAFLAR} gildi={k} velja={setK} />
  return k === 'leikur' ? <Leikur ramma={ramma} rod={rod} /> : k === 'taugin' ? <Taugarkafli ramma={ramma} rod={rod} /> : k === 'vodvinn' ? <Vodvakafli ramma={ramma} rod={rod} /> : <Kynning ramma={ramma} rod={rod} />
}
