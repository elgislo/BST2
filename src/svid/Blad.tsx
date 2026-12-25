import { useEffect, useRef, useSyncExternalStore, type PointerEvent, type ReactNode, type RefObject } from 'react'

/** Á síma er hægt að draga textaspjaldið niður svo myndin njóti sín. Senan les þetta líka. */
let fellt = false
const hlust = new Set<() => void>()
const setja = (v: boolean) => { fellt = v; hlust.forEach((f) => f()) }
export const setjaFellt = setja
export const useFellt = () => useSyncExternalStore((f) => { hlust.add(f); return () => { hlust.delete(f) } }, () => fellt)

export function Blad({ lykill, children }: { lykill: string; children: ReactNode }) {
  const f = useFellt(), y = useRef<number | null>(null)
  useEffect(() => () => setja(false), [])
  const spjald = (e: PointerEvent) => e.currentTarget.parentElement as HTMLElement
  const faera = (e: PointerEvent) => { if (y.current !== null) spjald(e).style.translate = `0 ${Math.max(-24, Math.min(160, e.clientY - y.current))}px` }
  const sleppa = (e: PointerEvent, haett = false) => {
    if (y.current === null) return
    const d = e.clientY - y.current; y.current = null; spjald(e).style.translate = ''
    if (!haett) setja(Math.abs(d) < 8 ? !f : d > 28 ? true : d < -20 ? false : f)
  }
  return (
    <section className={`blad ${f ? 'fellt' : ''}`} aria-live="polite" key={lykill}>
      <button type="button" className="grip" aria-expanded={!f} aria-label={f ? 'Sýna textann' : 'Fela textann'} onPointerDown={(e) => { y.current = e.clientY; e.currentTarget.setPointerCapture(e.pointerId) }} onPointerMove={faera} onPointerUp={sleppa} onPointerCancel={(e) => sleppa(e, true)} onClick={(e) => { if (e.detail === 0) setja(!f) }} />
      {children}
    </section>
  )
}

const RADIR = '.hamir, .leidarkort, .flipar, .skrefalisti, .valkostir.i-rod, .aukaflokkar'
const meira = (r: Element) => { r.classList.toggle('meira', r.scrollLeft + r.clientWidth < r.scrollWidth - 8); r.classList.toggle('fyrir', r.scrollLeft > 8) }
/** Mælir hæð neðstu stikunnar fyrir spjaldið og sýnir hvort hnapparaðir halda áfram út af skjánum. */
export function useSimavidmot(rot: RefObject<HTMLDivElement | null>, lykill: string) {
  useEffect(() => {
    const r = rot.current, b = r?.querySelector('.botn')
    if (!r || !b) return
    const maela = () => { r.style.setProperty('--botn', `${(b as HTMLElement).offsetHeight}px`); r.querySelectorAll(RADIR).forEach(meira) }
    const o = new ResizeObserver(maela), s = (e: Event) => { const m = e.target as Element; if (m.matches?.(RADIR)) meira(m) }
    o.observe(b); o.observe(r); r.addEventListener('scroll', s, true)
    return () => { o.disconnect(); r.removeEventListener('scroll', s, true) }
  }, [])
  useEffect(() => {
    rot.current?.querySelectorAll<HTMLElement>(RADIR).forEach((r) => {
      const v = r.querySelector<HTMLElement>("[aria-pressed='true'], [aria-current='true']")
      if (v && r.scrollWidth > r.clientWidth + 8) { const a = v.getBoundingClientRect(), b = r.getBoundingClientRect(); r.scrollTo({ left: r.scrollLeft + a.left - b.left - (b.width - a.width) / 2, behavior: 'smooth' }) }
      meira(r)
    })
  }, [lykill])
}
