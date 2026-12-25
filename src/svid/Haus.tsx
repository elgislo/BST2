import { createContext, useContext, useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { FLOKKAR, flokkurKafla } from '../forsida/skipan'
import './haus.css'

/** Lokar opnum lista þegar smellt er utan við hann eða ýtt á Escape, sem fer þá ekki út úr kaflanum. */
export function useLoka(opid: boolean, e: RefObject<HTMLElement | null>, loka: () => void) {
  useEffect(() => {
    if (!opid) return
    const p = (x: PointerEvent) => { if (!e.current?.contains(x.target as Node)) loka() }
    const k = (x: KeyboardEvent) => { if (x.key === 'Escape') { x.stopImmediatePropagation(); loka(); e.current?.querySelector('button')?.focus() } }
    addEventListener('pointerdown', p, true); addEventListener('keydown', k, true)
    return () => { removeEventListener('pointerdown', p, true); removeEventListener('keydown', k, true) }
  }, [opid])
}

/** Allar síður kaflans undir einum takka uppi í horninu. */
function Efni<T extends string>({ hamir, ham, onHam, fram, yfirlit }: { /** Forsíða kaflans er opin. */ fram: boolean; yfirlit?: () => void; hamir: [T, string][]; ham: T; onHam: (h: T) => void }) {
  const [opid, setOpid] = useState(false), e = useRef<HTMLElement>(null), nu = fram ? 'Yfirlit' : hamir.find(([h]) => h === ham)?.[1] ?? ''
  useLoka(opid, e, () => setOpid(false))
  useEffect(() => { if (opid) e.current?.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest' }) }, [opid])
  return (
    <nav className="efnisval" ref={e} aria-label="Síður kaflans">
      <button type="button" className="efnistakki" aria-expanded={opid} aria-label={`Efni kaflans, núna ${nu}`} onClick={() => setOpid(!opid)}>
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>Efni<span>{nu}</span>
      </button>
      {opid && <ol className="efnislisti">{yfirlit && <li><button type="button" aria-current={fram ? 'page' : undefined} onClick={() => { setOpid(false); yfirlit() }}>Yfirlit</button></li>}{hamir.map(([h, t]) => <li key={h}><button type="button" aria-current={!fram && h === ham ? 'page' : undefined} onClick={() => { setOpid(false); onHam(h) }}>{t}</button></li>)}</ol>}
    </nav>
  )
}

/** Efsta röð kaflans: til baka, heitið og ☰ Efni. Til baka fer alltaf eitt þrep upp: síða, forsíða kaflans, flokkurinn, líkaminn. */
export function Haus<T extends string>({ titill, heim, hamir, ham, onHam, fram = false, yfirlit }: { fram?: boolean; yfirlit?: () => void; titill: string; heim: () => void; hamir: [T, string][]; ham: T; onHam: (h: T) => void }) {
  const flokkur = flokkurKafla(location.hash.split('/')[1] ?? ''), upp = !fram && yfirlit ? 'Yfirlit' : FLOKKAR.find((f) => f.id === flokkur)?.nafn ?? 'Líkaminn'
  return (
    <header className="topp">
      <button type="button" aria-label={`Til baka: ${upp}`} onClick={!fram && yfirlit ? yfirlit : heim}><span aria-hidden="true">←</span> {upp}</button>
      <h1 className={titill.length > 9 ? 'langt' : ''}>{titill}</h1>
      {hamir.length > 1 && <Efni hamir={hamir} ham={ham} onHam={onHam} fram={fram} yfirlit={yfirlit} />}
    </header>
  )
}

/** Staðurinn neðst á skjánum þar sem undirsíður virku síðunnar birtast. undefined þýðir að enginn rammi er utan um. */
export const Undirrod = createContext<HTMLElement | null | undefined>(undefined)
/** Færir undirsíðurnar úr textaspjaldinu í röðina neðst. */
export function Undirsidur({ children }: { children: ReactNode }) {
  const e = useContext(Undirrod)
  return e === undefined ? children : e && createPortal(children, e)
}
