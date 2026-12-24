import { lazy, StrictMode, Suspense, useCallback, useEffect, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/schibsted-grotesk'
import '@fontsource-variable/literata'
import './style.css'
import './leiksvid.css'
import Heim from './heim/Heim'
import { KAFLAR } from './heim/kaflar'
import { BrisLiffaeri } from './sections/Likami'
import { Vefjafraedi } from './sections/Hormon'
import { Klinik } from './sections/Varnir'
import { Heimildir, Profun } from './sections/Profun'

const Hjarta = lazy(() => import('./hjarta/Hjarta'))
const Blodras = lazy(() => import('./blodras/Blodras'))
const Himna = lazy(() => import('./fruman/Himna'))
const Hormonar = lazy(() => import('./hormon/Hormonar'))
const Blodsykur = lazy(() => import('./bris/Blodsykur'))
const Ensim = lazy(() => import('./melting/Ensim'))
const Varnir = lazy(() => import('./vornir/Varnir'))
const Meiosa = lazy(() => import('./fruman/Meiosa'))
const Melting = lazy(() => import('./melting/Melting'))
const Nyrun = lazy(() => import('./nyru/Nyrun'))
const Ondun = lazy(() => import('./ondun/Ondun'))
const Taugar = lazy(() => import('./taugar/Taugar'))
const Heili = lazy(() => import('./heili/Heili'))
const Blodid = lazy(() => import('./blodid/Blodid'))
const Liffaerin = lazy(() => import('./liffaerin/Liffaerin'))
const Sjukdomar = lazy(() => import('./sjukdomar/Sjukdomar'))
const Lyfin = lazy(() => import('./lyfin/Lyfin'))
const Aexlun = lazy(() => import('./aexlun/Aexlun'))
const Sogaedar = lazy(() => import('./sogaedar/Sogaedar'))
const Fruman = lazy(() => import('./fruman/Fruman'))
const Grunnur = lazy(() => import('./grunnur/Grunnur'))
const Upprifjun = lazy(() => import('./upprifjun/Upprifjun'))
const Jafnvaegi = lazy(() => import('./jafnvaegi/Jafnvaegi'))
const Vefir = lazy(() => import('./vefir/Vefir'))
const Hudin = lazy(() => import('./hudin/Hudin'))
const Mitosa = lazy(() => import('./fruman/Mitosa'))

const SVID: Record<string, React.ComponentType<{ heim: () => void }>> = { grunnur: Grunnur, jafnvaegi: Jafnvaegi, upprifjun: Upprifjun, vefir: Vefir, hudin: Hudin, fruman: Fruman, sogaedar: Sogaedar, aexlun: Aexlun, lyf: Lyfin, sjukdomar: Sjukdomar, hjarta: Hjarta, blodras: Blodras, himna: Himna, mitosa: Mitosa, liffaerin: Liffaerin, blodid: Blodid, heili: Heili, taugar: Taugar, ondun: Ondun, nyrun: Nyrun, melting: Melting, meiosa: Meiosa, kirtlar: Hormonar, hormon: Blodsykur, ensim: Ensim, varnir: Varnir }
/** Eldri kaflarnir, einn flipi í einu í stað eins langs skrunvegar. */
const FLIPAR: Record<string, [string, () => ReactNode][]> = {
  bris: [['Líffærið', () => <BrisLiffaeri />], ['Vefurinn', () => <Vefjafraedi />], ['Þegar það bregst', () => <Klinik />]],
  spjold: [['Æfingaspjöld', () => <Profun />]],
  heimildir: [['Heimildir', () => <Heimildir />]],
}
const lesa = () => location.hash.replace(/^#\/?/, '').split('/')

function Lestur({ slod, flipi, heim }: { slod: string; flipi: number; heim: () => void }) {
  const f = FLIPAR[slod], i = f[flipi] ? flipi : 0
  return (
    <div className="lestur">
      <header className="lestopp">
        <button type="button" onClick={heim}><span aria-hidden="true">←</span> Líkaminn</button>
        {f.length > 1 && <div className="hamir" role="group" aria-label="Flipar">{f.map(([t], j) => <button key={t} type="button" aria-pressed={i === j} onClick={() => { location.hash = `/${slod}/${j}` }}>{t}</button>)}</div>}
      </header>
      <main key={slod + i}>{f[i][1]()}</main>
    </div>
  )
}

function Sida() {
  const [[slod, undir], setSlod] = useState(lesa)
  useEffect(() => { const f = () => setSlod(lesa()); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  useEffect(() => {
    const k = KAFLAR.flatMap((h) => h.k).find((x) => x.slod === slod)
    document.title = k ? `${k.nafn} | Líkaminn` : 'Líkaminn'
    document.body.style.cursor = ''
    if (slod === 'heimildir' && undir) requestAnimationFrame(() => { const e = document.getElementById(`heimild-${undir}`); e?.scrollIntoView({ block: 'center' }); e?.classList.add('bent') })
    else scrollTo(0, 0)
  }, [slod, undir])
  const heim = useCallback(() => { location.hash = '/' }, [])
  const S = SVID[slod]
  if (S) return <Suspense fallback={<div className="leiksvid"><p className="hledsla">Sæki kaflann</p></div>}><S heim={heim} /></Suspense>
  if (FLIPAR[slod]) return <Lestur slod={slod} flipi={Number(undir) || 0} heim={heim} />
  return <Heim fara={(s) => { location.hash = '/' + s }} />
}
createRoot(document.getElementById('root')!).render(<StrictMode><Sida /></StrictMode>)
