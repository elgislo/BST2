import { useEffect, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { Agnastilling } from '../svid/agnastilling'
import { Hradaval } from '../svid/hradi'
import { LAUST } from '../svid/Simi'

/** Sameiginlegir hlutar símaútgáfunnar: spjald yfir skjáinn, kort kaflans og mælingin á auða svæðinu. */

export const Or = ({ v }: { v?: boolean }) => <svg viewBox="0 0 10 16" width="11" height="17" aria-hidden="true"><path d={v ? 'M8 2 2 8l6 6' : 'M2 2l6 6-6 6'} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>

/** Síminn liggur á hliðinni: líkanið vinstra megin, textinn og takkarnir hægra megin. Sama skilyrði er í simi-ny.css. */
const LIGGUR = matchMedia('(orientation: landscape) and (max-height: 500px)')
/** Myndavélin miðar líkanið við það sem er laust á milli haussins og neðri hlutans. */
export function useLaust(efri: RefObject<HTMLElement | null>, nedri: RefObject<HTMLElement | null>, lykill: string) {
  useLayoutEffect(() => {
    const f = () => { const l = LIGGUR.matches; LAUST.topp = l ? efri.current?.querySelector<HTMLElement>('.n-inn')?.offsetHeight ?? 0 : efri.current?.offsetHeight ?? 64; LAUST.blad = l ? 0 : nedri.current?.offsetHeight ?? 72; LAUST.nedst = 0 }, o = new ResizeObserver(f)
    f(); for (const r of [efri, nedri]) if (r.current) o.observe(r.current)
    LIGGUR.addEventListener('change', f)
    return () => { LIGGUR.removeEventListener('change', f); o.disconnect(); Object.assign(LAUST, { topp: 64, blad: 72, nedst: 56 }) }
  }, [lykill])
}

/** Spjald sem bakktakki símans lokar. Það sem á að gerast eftir lokun bíður þar til sagan í vafranum er komin til baka. */
export function useSpjald() {
  const [opid, setOpid] = useState(''), bidur = useRef<(() => void) | null>(null)
  useEffect(() => {
    if (!opid) return
    const f = () => { setOpid(''); const a = bidur.current; bidur.current = null; if (a) setTimeout(a) }, k = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.stopImmediatePropagation(); history.back() } }
    addEventListener('popstate', f, { once: true }); addEventListener('keydown', k, true)
    return () => { removeEventListener('popstate', f); removeEventListener('keydown', k, true) }
  }, [opid])
  return { opid, opna: (x: string) => { history.pushState({ ...(history.state as object | null), spjald: true }, ''); setOpid(x) }, loka: (a?: () => void) => { bidur.current = a ?? null; history.back() } }
}
export function Yfirspjald({ heiti, loka, children }: { heiti: string; loka: () => void; children: ReactNode }) {
  const e = useRef<HTMLDivElement>(null)
  useEffect(() => { const f = document.activeElement as HTMLElement | null; e.current?.focus(); e.current?.querySelector('[aria-current]')?.scrollIntoView({ block: 'center' }); return () => f?.focus?.({ preventScroll: true }) }, [])
  return <div className="n-yfir" onClick={(x) => { if (x.target === x.currentTarget) loka() }}><div className="n-spjald" ref={e} role="dialog" aria-modal="true" aria-label={heiti} tabIndex={-1}><div className="n-spjaldhaus"><h2>{heiti}</h2><button type="button" aria-label="Loka" onClick={loka}>✕</button></div><div className="n-innihald">{children}</div></div></div>
}
/** Listi yfir allt í kaflanum. Hér er líka eina leiðin út, svo enginn detti út óvart. */
export function Kortlisti({ hopar, nu, velja, ut }: { hopar: { n: string; l: string[] }[]; nu: number; velja: (i: number) => void; ut: [string, () => void][] }) {
  let i = -1
  return <>{hopar.map((h) => <section key={h.n}>{h.n && <h3>{h.n}</h3>}<ol>{h.l.map((t) => { const k = ++i; return <li key={k}><button type="button" aria-current={k === nu ? 'page' : undefined} onClick={() => velja(k)}><span>{k + 1}</span>{t}</button></li> })}</ol></section>)}
    <section className="n-agnir n-hradi"><Hradaval /></section><Agnastilling />
    <div className="n-ut">{ut.map(([t, f]) => <button key={t} type="button" onClick={f}>{t}</button>)}</div></>
}
