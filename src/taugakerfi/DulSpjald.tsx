import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react'
import { LAUST } from '../svid/Simi'

/** Spjald flipans í síma. Það segir myndavélinni og reipinu hve mikið pláss það tekur. auka er plássið fyrir ofan það sem á líka að vera autt. */
export function Simaspjald({ auka = 0, tomt = false, children }: { auka?: number; tomt?: boolean; children: ReactNode }) {
  const el = useRef<HTMLElement>(null)
  useLayoutEffect(() => { const e = el.current!, b = e.closest('.leiksvid')?.querySelector<HTMLElement>('.botn'), f = () => { SPJALD.h = tomt ? 0 : e.offsetHeight; LAUST.blad = SPJALD.h + auka; if (b) LAUST.nedst = b.offsetHeight }, o = new ResizeObserver(f); f(); o.observe(e); if (b) o.observe(b); return () => { o.disconnect(); LAUST.blad = 72 } }, [auka, tomt])
  return <section ref={el} className={`blad s-blad dl-sima ${tomt ? 'tomt' : ''}`} aria-live="polite">{children}</section>
}
export const SPJALD = { h: 0 }
/** Auða svæðið á skjánum: hvar reipið liggur, hve langt það nær og hvar miðjan er. */
export function svaedid(W: number, H: number, botn: number, breitt = 440) {
  const mjo = W <= 760, x0 = mjo ? 0 : 32 + Math.min(350, W * 0.3) + 24, cx = (x0 + W) / 2, L = Math.min((W - x0) / 2 - (mjo ? 44 : 84), breitt)
  return { cx, L, cy: H - botn - (mjo ? SPJALD.h + 8 + 50 : 58), mjo, x0 }
}
/** Hæð takkanna neðst, mæld í stað þess að giskað sé. */
export function useBotn() {
  const h = useRef(90)
  useEffect(() => { const b = document.querySelector<HTMLElement>('.leiksvid .botn'); if (!b) return; const f = () => { h.current = b.offsetHeight }, o = new ResizeObserver(f); f(); o.observe(b); return () => o.disconnect() }, [])
  return h
}
/** Lárétt tog hvar sem er á myndinni. byrja fær staðinn og skilar ósatt ef togið á ekki að hefjast þar. */
export function useDrag({ byrja, dreg, sleppa }: { byrja: (x: number, y: number) => boolean; dreg: (dx: number, dy: number, x: number, y: number) => void; sleppa: (smellur: boolean, x: number, y: number) => void }) {
  const r = useRef({ byrja, dreg, sleppa }); r.current = { byrja, dreg, sleppa }
  useEffect(() => {
    const s = document.querySelector<HTMLElement>('.dulid .svidsmynd'); if (!s) return
    let id: number | null = null, x0 = 0, y0 = 0, m = 0
    const n = (e: PointerEvent) => { if (id !== null) { e.stopPropagation(); return } if (e.button || (e.target as HTMLElement).closest?.('.merki.smellur')) return; if (!r.current.byrja(e.clientX, e.clientY)) return; id = e.pointerId; x0 = e.clientX; y0 = e.clientY; m = 0; e.stopPropagation(); e.preventDefault() }
    const d = (e: PointerEvent) => { if (e.pointerId !== id) return; m = Math.max(m, Math.hypot(e.clientX - x0, e.clientY - y0)); r.current.dreg(e.clientX - x0, e.clientY - y0, e.clientX, e.clientY) }
    const u = (e: PointerEvent) => { if (e.pointerId !== id) return; id = null; r.current.sleppa(m < 7, e.clientX, e.clientY) }
    s.addEventListener('pointerdown', n, true); addEventListener('pointermove', d); addEventListener('pointerup', u); addEventListener('pointercancel', u)
    return () => { s.removeEventListener('pointerdown', n, true); removeEventListener('pointermove', d); removeEventListener('pointerup', u); removeEventListener('pointercancel', u) }
  }, [])
}
export const iTexta = (e: KeyboardEvent) => e.ctrlKey || e.metaKey || e.altKey || (e.target instanceof HTMLElement && !!e.target.closest('input, textarea, select'))
