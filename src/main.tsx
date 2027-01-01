import { lazy, StrictMode, Suspense, useCallback, useEffect, useLayoutEffect, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/schibsted-grotesk'
import '@fontsource-variable/literata'
import './style.css'
import './leiksvid.css'
import './svid/simi.css'
import Forsida from './forsida/Forsida'
import { raesaApp } from './heim/Uppsetning'
import { ALLIR_KAFLAR } from './heim/kaflar'
import { FLOKKAR, hopurSidu } from './forsida/skipan'
import { forsidustadur } from './svid/leid'
import { SAEKJA } from './heim/forsott'
import { Heimildagluggi } from './components/Smatt'
import { Villuvorn } from './svid/Hledsla'
import Glosur from './glosur/Glosur'
import { Heimildir } from './heim/Profun'
import { SIMAR } from './simi/skra'
import { useNytt } from './svid/Simi'

const SVID = Object.fromEntries(Object.entries(SAEKJA).map(([s, f]) => [s, lazy(f)]))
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
const FLUTT: Record<string, string> = { 'taugakerfi/taugarnar': 'taugarnar', 'taugakerfi/skynfaeri': 'skynfaeri', 'heili/inn': 'heili/mtk', 'heili/ut': 'heili/utk', 'heili/heili': 'heilinn/liffaerid', 'heili/leikur': 'heilinn/leikur', 'heili/ans': 'heili/dul/togid', 'heili/vidtakar': 'heili/dul/vidtakar', 'utkirtlar/brjostid': 'brjostid/aevin', 'utkirtlar/liffaerid/brjost': 'brjostid/liffaerid', 'utkirtlar/bilun/brjostabolga': 'brjostid/bolgan', ...Object.fromEntries(['mjolkin', 'losun', 'losun/leidin', 'losun/bladran'].map((x) => [`utkirtlar/${x}`, `brjostid/${x}`])), 'sjukdomar/adhd': 'heilkenni/adhd', ...Object.fromEntries(['barkakyli', 'roddin', 'talid'].map((x) => [`munnur/${x}`, `rodd/${x}`])), ...Object.fromEntries(['afallastreita', 'aratta', 'gedhvorf', 'gedklofi', 'kvidi', 'lystarstol', 'svefnleysi', 'thunglyndi'].map((x) => [`sjukdomar/${x}`, `raskanir/${x}`])) }
const lesa = () => {
  // simi/ og forsida/ voru prufuslóðir útlitsins sem er nú alls staðar.
  const h = location.hash.replace(/^#\/?/, ''), s = h.replace(/^(simi|forsida)(\/|$)/, ''), ny = FLUTT[s] ?? (s !== h ? s : undefined)
  if (ny !== undefined) history.replaceState(null, '', `#/${ny}`)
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
  const slod = UMBEINING[rawSlod] ?? rawSlod, flokkur = FLOKKAR.find((f) => f.id === slod)
  useEffect(() => { const f = () => setSlod(lesa()); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  useEffect(() => {
    const k = ALLIR_KAFLAR.find((x) => x.slod === slod), hs = hopurSidu(slod)
    document.title = k ? `${k.nafn} | Líkaminn` : hs ? `${hs.h.nafn} | Líkaminn` : slod === 'heimildir' ? 'Heimildir | Líkaminn' : flokkur ? `${flokkur.heiti} | Líkaminn` : 'Líkaminn'
    document.body.style.cursor = ''
    if (slod === 'heimildir' && undir) requestAnimationFrame(() => { const e = document.getElementById(`heimild-${undir}`); e?.scrollIntoView({ block: 'center' }); e?.classList.add('bent') })
    else scrollTo(0, 0)
  }, [slod, undir])
  const heim = useCallback(() => { location.hash = `/${forsidustadur(slod)}` }, [slod])
  const simi = useNytt(), S = (simi && SIMAR[slod]) || SVID[slod]
  useLayoutEffect(() => { document.documentElement.classList.toggle('axon', simi) }, [simi])
  if (S) return <Villuvorn key={slod} heim={heim}><Suspense fallback={<div className="leiksvid"><p className="hledsla">Sæki kaflann</p></div>}><S heim={heim} /></Suspense></Villuvorn>
  if (FLIPAR[slod]) return <Lestur slod={slod} flipi={Number(undir) || 0} heim={heim} />
  return <Forsida flokkur={flokkur?.id} valinn={flokkur && undir} fara={(s) => { location.hash = `/${s}` }} />
}
raesaApp()
createRoot(document.getElementById('root')!).render(<StrictMode><Sida /><Heimildagluggi /><Glosur /></StrictMode>)
