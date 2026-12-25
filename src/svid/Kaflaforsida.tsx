import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ALLIR_KAFLAR } from '../heim/kaflar'
import { LAUST } from './Simi'
import { Skuffa } from './Skuffa'
import './kaflaforsida.css'

/** Skrárnar og prófin opnast á sínum eigin lista. */
const AN = ['sjukdomar', 'raskanir', 'heilkenni', 'lyf', 'vimuefni', 'upprifjun']
const slod = () => location.hash.replace(/^#\/?/, '').split('/')
/** Kaflinn sem notandinn er kominn inn í. Slóð með síðu, t.d. #/lifur/gall, fer alltaf beint á síðuna. */
let inni = ''
addEventListener('hashchange', () => { if (!slod()[1]) inni = '' })
let smellt = 0
addEventListener('click', (e) => { if (e.target instanceof HTMLCanvasElement) smellt = performance.now() }, true)

/** Kafli opnast á forsíðu með samantekt og öllum síðunum. lykill breytist þegar smellt er á líkanið og þá fer notandinn beint inn. */
export function useKaflaforsida<T extends string>(hamir: [T, string][], ham: T, onHam: (h: T) => void, lykill: string) {
  const er = () => { const [s, u] = slod(); return hamir.length > 1 && !u && inni !== s && !AN.includes(s) && ALLIR_KAFLAR.some((k) => k.slod === s) }
  const [a, setA] = useState(er), til = !AN.includes(slod()[0]) && hamir.length > 1, fyrri = useRef(lykill)
  const inn = () => { inni = slod()[0]; setA(false) }
  useEffect(() => { const f = () => setA(er()); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  useEffect(() => { if (fyrri.current !== lykill && a && performance.now() - smellt < 800) inn(); fyrri.current = lykill }, [lykill])
  return {
    a,
    velja: (h: T) => { inn(); onHam(h) },
    /** Opnar forsíðuna aftur, undefined ef kaflinn hefur enga. */
    yfirlit: til ? () => {
      const [s, u] = slod()
      if (u) { location.hash = `/${s}`; return }
      inni = ''; setA(true); if (ham !== hamir[0][0]) onHam(hamir[0][0])
    } : undefined,
  }
}

export function Kaflaforsida<T extends string>({ hamir, velja, ny }: { hamir: [T, string][]; velja: (h: T) => void; ny: boolean }) {
  const [opin, setOpin] = useState(false), x = ALLIR_KAFLAR.find((k) => k.slod === slod()[0])?.x ?? ''
  useLayoutEffect(() => { if (ny) LAUST.nedst = 0 }, [ny])
  const listi = <ol className="k-sidur">{hamir.map(([h, t]) => <li key={h}><button type="button" onClick={() => velja(h)}>{t}</button></li>)}</ol>
  return ny ? <Skuffa heiti="Síður kaflans" haus={<b className="k-lysing">{x}</b>} lokud={96} takki={`Síður (${hamir.length})`} opin={opin} setOpin={setOpin}><div className="k-rulla">{listi}</div></Skuffa>
    : <section className="blad k-blad"><p>{x}</p><h2>Síður</h2>{listi}</section>
}
