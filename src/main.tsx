import { lazy, StrictMode, Suspense, useCallback, useEffect, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/schibsted-grotesk'
import '@fontsource-variable/literata'
import './style.css'
import './leiksvid.css'
import './svid/simi.css'
import Heim from './heim/Heim'
import { raesaApp } from './heim/Uppsetning'
import { ALLIR_KAFLAR } from './heim/kaflar'
import { FLOKKAR, flokkurKafla } from './forsida/skipan'
import { SAEKJA } from './heim/forsott'
import { Heimildagluggi } from './components/Smatt'
import { Villuvorn } from './svid/Hledsla'
import Glosur from './glosur/Glosur'
import { Heimildir } from './heim/Profun'

const SVID = Object.fromEntries(Object.entries(SAEKJA).map(([s, f]) => [s, lazy(f)]))
/** Ný forsíða til prufu á #/forsida. Kaflar sem eru opnaðir þaðan fara þangað aftur. */
const Forsida = lazy(() => import('./forsida/Forsida'))
let prufa = false
const FLIPAR: Record<string, [string, () => ReactNode][]> = {
  heimildir: [['Heimildir', () => <Heimildir />]],
}
/** Gamlar slóðir vísa á nýja staðinn svo bókamerki og eldri tenglar brotni ekki. */
const UMBEINING: Record<string, string> = {
  mitosa: 'frumuskipting',
  meiosa: 'frumuskipting',
  hormon: 'bris',
  blodsykur: 'bris',
  spjold: 'upprifjun',
}
/** Síður sem hafa færst á milli kafla. */
const FLUTT: Record<string, string> = { 'sjukdomar/adhd': 'heilkenni/adhd', ...Object.fromEntries(['afallastreita', 'aratta', 'gedhvorf', 'gedklofi', 'kvidi', 'lystarstol', 'svefnleysi', 'thunglyndi'].map((x) => [`sjukdomar/${x}`, `raskanir/${x}`])) }
const lesa = () => {
  // simi/ var prufuslóð símaútlitsins sem er nú alls staðar.
  const s = location.hash.replace(/^#\/?(simi\/)?/, ''), ny = FLUTT[s]
  if (ny) history.replaceState(null, '', `#/${ny}`)
  return (ny ?? s).split('/')
}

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
  const [[rawSlod, undir, thridja], setSlod] = useState(lesa)
  const slod = UMBEINING[rawSlod] ?? rawSlod
  useEffect(() => { const f = () => setSlod(lesa()); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  useEffect(() => {
    const k = ALLIR_KAFLAR.find((x) => x.slod === slod)
    document.title = k ? `${k.nafn} | Líkaminn` : slod === 'heimildir' ? 'Heimildir | Líkaminn' : slod === 'stodkerfi' ? 'Stoðkerfi | Líkaminn' : 'Líkaminn'
    document.body.style.cursor = ''
    if (slod === 'heimildir' && undir) requestAnimationFrame(() => { const e = document.getElementById(`heimild-${undir}`); e?.scrollIntoView({ block: 'center' }); e?.classList.add('bent') })
    else scrollTo(0, 0)
  }, [slod, undir])
  const stod = slod === 'stodkerfi' || slod.startsWith('stod-')
  const heim = useCallback(() => { const f = flokkurKafla(slod); location.hash = prufa ? `/forsida${f ? `/${f}` : ''}` : stod ? '/stodkerfi' : '/' }, [slod, stod])
  if (slod === 'forsida') { prufa = true; return <Suspense fallback={null}><Forsida flokkur={FLOKKAR.find((f) => f.id === undir)?.id} valinn={thridja} fara={(s) => { location.hash = `/${s}` }} /></Suspense> }
  const S = SVID[slod]
  if (S) return <Villuvorn key={slod} heim={heim}><Suspense fallback={<div className="leiksvid"><p className="hledsla">Sæki kaflann</p></div>}><S heim={heim} /></Suspense></Villuvorn>
  if (FLIPAR[slod]) return <Lestur slod={slod} flipi={Number(undir) || 0} heim={heim} />
  return <Heim stod={stod} fara={(s) => { location.hash = '/' + s }} />
}
raesaApp()
createRoot(document.getElementById('root')!).render(<StrictMode><Sida /><Heimildagluggi /><Glosur /></StrictMode>)
