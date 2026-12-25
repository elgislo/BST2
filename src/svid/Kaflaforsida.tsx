import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { ALLIR_KAFLAR } from '../heim/kaflar'
import { komidAftur } from './leid'
import { LAUST } from './Simi'
import { Skuffa } from './Skuffa'
import './kaflaforsida.css'

/** Skrárnar og prófin opnast á sínum eigin lista. */
const AN = ['sjukdomar', 'raskanir', 'heilkenni', 'lyf', 'vimuefni', 'upprifjun']
const slod = () => location.hash.replace(/^#\/?/, '').split('/')
/** Kaflinn sem notandinn er kominn inn í. Slóð með síðu, t.d. #/lifur/gall, fer alltaf beint á síðuna. */
let inni = ''
let sidast = location.hash
addEventListener('hashchange', () => { sidast = location.hash; if (!slod()[1]) inni = '' })
/** Kaflar sem skipta um síðu án þess að breyta slóðinni fá samt færslu í sögunni, svo bakktakki símans fari á forsíðu kaflans en ekki út úr honum. */
const merkt = () => (history.state as { inni?: string } | null)?.inni === slod()[0]
let smellt = 0
addEventListener('click', (e) => { if (e.target instanceof HTMLCanvasElement) smellt = performance.now() }, true)

/** Kafli opnast á forsíðu með samantekt og öllum síðunum. lykill breytist þegar smellt er á líkanið og þá fer notandinn beint inn. */
export function useKaflaforsida<T extends string>(hamir: [T, string][], ham: T, onHam: (h: T) => void, lykill: string) {
  const er = () => { const [s, u] = slod(); return hamir.length > 1 && !u && inni !== s && !AN.includes(s) && ALLIR_KAFLAR.some((k) => k.slod === s) }
  // Kafli sem hefur síðuna ekki í slóðinni opnast aftur á síðunni sem farið var frá. Slóð með síðu, t.d. #/nyrun/bladra, opnar hana í öllum köflum.
  const [aftur] = useState(() => { const [s, u] = slod(), h = hamir.find(([x]) => x === (u ?? komidAftur(s)))?.[0]; if (h && !u) inni = s; return h })
  useLayoutEffect(() => { if (aftur && aftur !== ham) onHam(aftur) }, [])
  const [a, setA] = useState(er), til = !AN.includes(slod()[0]) && hamir.length > 1, fyrri = useRef(lykill), nu = useRef({ ham, onHam }); nu.current = { ham, onHam }
  const inn = () => { inni = slod()[0]; setA(false) }, merkja = () => { if (!slod()[1] && !merkt()) history.pushState({ inni: slod()[0] }, '') }
  useEffect(() => { const f = () => setA(er()); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  useEffect(() => {
    // Breytist slóðin líka sér hashchange um þetta.
    const f = () => { if (location.hash !== sidast || !til || slod()[1] || merkt() || inni !== slod()[0]) return; inni = ''; setA(er()); if (nu.current.ham !== hamir[0][0]) nu.current.onHam(hamir[0][0]) }
    addEventListener('popstate', f)
    return () => removeEventListener('popstate', f)
  }, [])
  useEffect(() => { if (fyrri.current !== lykill && a && performance.now() - smellt < 800) { inn(); merkja() } fyrri.current = lykill }, [lykill])
  return {
    a,
    velja: (h: T) => { inn(); onHam(h); if (til) merkja() },
    /** Opnar forsíðuna aftur, undefined ef kaflinn hefur enga. */
    yfirlit: til ? () => {
      const [s, u] = slod()
      if (u) { location.hash = `/${s}`; return }
      if (merkt()) { history.back(); return }
      inni = ''; setA(true); if (ham !== hamir[0][0]) onHam(hamir[0][0])
    } : undefined,
  }
}

export function Kaflaforsida<T extends string>({ hamir, velja, ny, samantekt }: { samantekt?: ReactNode; hamir: [T, string][]; velja: (h: T) => void; ny: boolean }) {
  const [opin, setOpin] = useState(false), x = ALLIR_KAFLAR.find((k) => k.slod === slod()[0])?.x ?? ''
  useLayoutEffect(() => { if (ny) LAUST.nedst = 0 }, [ny])
  const listi = <ol className="k-sidur">{hamir.map(([h, t]) => <li key={h}><button type="button" onClick={() => velja(h)}>{t}</button></li>)}</ol>
  return ny ? <Skuffa heiti="Síður kaflans" haus={<b className="k-lysing">{x}</b>} lokud={116} takki={`Allar síður (${hamir.length})`} adal={<button type="button" className="k-byrja" onClick={() => velja(hamir[0][0])}>Byrja</button>} opin={opin} setOpin={setOpin}><div className="k-rulla">{listi}</div></Skuffa>
    : <section className="blad k-blad">{samantekt ?? <p>{x}</p>}<h2>Síður</h2>{listi}</section>
}
