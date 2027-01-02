import { createContext, useContext, useEffect, useRef, useState, useSyncExternalStore, type ReactNode, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import type { Bak } from './leid'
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

/** Örvarnar sem fletta á milli síðna í síma. Ósatt tekur þær út þar og efsta röðin verður eins og hún var. Í tölvu eru þær alltaf. */
export const ORVAR_I_SIMA = true
const SIMI = matchMedia('(max-width: 760px)')
const useSimi = () => useSyncExternalStore((f) => { SIMI.addEventListener('change', f); return () => SIMI.removeEventListener('change', f) }, () => SIMI.matches)

/** Allar síður kaflans undir einum takka uppi í horninu, með ör sitt hvorum megin sem fer á síðuna á undan og þá næstu. */
function Efni<T extends string>({ hamir, ham, onHam, fram, yfirlit, orvar }: { orvar: boolean; /** Forsíða kaflans er opin. */ fram: boolean; yfirlit?: () => void; hamir: [T, string][]; ham: T; onHam: (h: T, /** Örin sem ýtt var á. */ takki?: string) => void }) {
  const [opid, setOpid] = useState(false), e = useRef<HTMLElement>(null), nu = fram ? 'Yfirlit' : hamir.find(([h]) => h === ham)?.[1] ?? ''
  const i = hamir.findIndex(([h]) => h === ham), or = (d: 1 | -1) => { const til = hamir[i + d]; return <button type="button" className={`e-or ${d < 0 ? 'e-fyrri' : 'e-naesta'}`} disabled={!til} title={til?.[1]} aria-label={til ? `${d < 0 ? 'Fyrri síða' : 'Næsta síða'}: ${til[1]}` : d < 0 ? 'Fyrsta síðan' : 'Síðasta síðan'} onClick={() => { setOpid(false); if (til) onHam(til[0], d < 0 ? '.e-fyrri' : '.e-naesta') }}><svg viewBox="0 0 10 16" width="10" height="16" aria-hidden="true"><path d={d < 0 ? 'M8 2 2 8l6 6' : 'M2 2l6 6-6 6'} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg></button> }
  useLoka(opid, e, () => setOpid(false))
  useEffect(() => { if (opid) e.current?.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest' }) }, [opid])
  return (
    <nav className={`efnisval ${orvar ? 'orvar' : ''}`} ref={e} aria-label="Síður kaflans">
      {orvar && or(-1)}
      <button type="button" className="efnistakki" aria-expanded={opid} aria-label={`Efni kaflans, núna ${nu}`} onClick={() => setOpid(!opid)}>
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg><em>Efni</em>{orvar
          // Öll heitin standa í sama reitnum svo takkinn haldi breiddinni og örin sé kyrr á meðan flett er.
          ? <span className="e-heiti">{nu}{hamir.map(([h, t]) => <i key={h} data-t={t} />)}</span> : <span>{nu}</span>}
      </button>
      {orvar && or(1)}
      {opid && <ol className="efnislisti">{yfirlit && <li><button type="button" aria-current={fram ? 'page' : undefined} onClick={() => { setOpid(false); yfirlit() }}>Yfirlit</button></li>}{hamir.map(([h, t]) => <li key={h}><button type="button" aria-current={!fram && h === ham ? 'page' : undefined} onClick={() => { setOpid(false); onHam(h) }}>{t}</button></li>)}</ol>}
    </nav>
  )
}

/** Efsta röð kaflans: til baka, heitið og ☰ Efni. Sjá tilBaka í leid.ts. */
export function Haus<T extends string>({ titill, bak, hamir, ham, onHam, fram = false, yfirlit }: { fram?: boolean; yfirlit?: () => void; titill: string; bak: Bak; hamir: [T, string][]; ham: T; onHam: (h: T, takki?: string) => void }) {
  const simi = useSimi(), orvar = !fram && hamir.length > 1 && (ORVAR_I_SIMA || !simi), sida = orvar && simi ? hamir.find(([h]) => h === ham)?.[1] : undefined
  return (
    <header className={`topp ${orvar ? 't-orvar' : ''}`}>
      <button type="button" aria-label={`Til baka: ${bak.heiti}`} onClick={bak.fara}><span aria-hidden="true">←</span> {bak.heiti}</button>
      <h1 className={titill.length > 9 ? 'langt' : ''}>{titill}{sida && <small>{sida}</small>}</h1>
      {hamir.length > 1 && <Efni hamir={hamir} ham={ham} onHam={onHam} fram={fram} yfirlit={yfirlit} orvar={orvar} />}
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
