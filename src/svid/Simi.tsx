import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type PointerEvent as RPointer, type ReactNode, type RefObject } from 'react'
import { setjaFellt, useFellt } from './Blad'
import { Hradaval } from './hradi'
import './simi-ny.css'

/** Nýtt símaútlit í prufu á #/simi/<kafli>. Líkanið fær skjáinn, spjaldið er ein lína sem má draga upp
 *  og stillingarnar eru undir einum takka. Kafli er með ef hann notar useNytt(), hinir breytast ekki. */
export const Nytt = createContext(false)
const MJO = matchMedia('(max-width: 760px)')
const hlusta = (f: () => void) => { MJO.addEventListener('change', f); return () => MJO.removeEventListener('change', f) }
export const useNytt = () => { const mjo = useSyncExternalStore(hlusta, () => MJO.matches); return useContext(Nytt) && mjo }

/** Plássið sem spjald og takkar taka af skjánum, í punktum. Myndavélin les þetta og heldur líkaninu í auða hlutanum. */
export const LAUST = { topp: 64, blad: 72, nedst: 56 }
export const autt = (h: number) => { const nedan = LAUST.blad + LAUST.nedst + 8; return { h: Math.max(120, h - LAUST.topp - nedan), midja: (LAUST.topp + h - nedan) / 2 } }

const ROLEGT = matchMedia('(prefers-reduced-motion: reduce)')
export function SimaBlad({ lykill, children }: { lykill: string; children: ReactNode }) {
  const f = useFellt(), [dregid, setDregid] = useState(false)
  const el = useRef<HTMLElement>(null), sidast = useRef(0), lina = useRef(64)
  const d = useRef<{ y: number; h: number; id: number; af: boolean; y1: number; t1: number; v: number } | null>(null)
  useLayoutEffect(() => { setjaFellt(true); return () => setjaFellt(false) }, [])
  useLayoutEffect(() => { el.current!.scrollTop = 0 }, [lykill, f])
  useLayoutEffect(() => {
    const e = el.current!
    if (dregid) return
    e.getAnimations().forEach((a) => a.cancel())
    const h = e.offsetHeight, h0 = sidast.current
    LAUST.blad = h; sidast.current = h; if (f) lina.current = h
    if (h0 && Math.abs(h - h0) > 2 && !ROLEGT.matches) e.animate([{ height: `${h0}px` }, { height: `${h}px` }], { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' })
  }, [f, dregid, lykill])
  useEffect(() => {
    const b = el.current?.closest('.leiksvid')?.querySelector<HTMLElement>('.botn')
    if (!b) return
    const o = new ResizeObserver(() => { LAUST.nedst = b.offsetHeight })
    o.observe(b)
    return () => o.disconnect()
  }, [])

  const nidur = (e: RPointer) => {
    if (d.current || (!f && !(e.target as Element).closest('.grip'))) return
    d.current = { y: e.clientY, h: el.current!.offsetHeight, id: e.pointerId, af: false, y1: e.clientY, t1: e.timeStamp, v: 0 }
  }
  const mest = () => Math.min(el.current!.scrollHeight + 2, innerHeight * 0.48)
  const faera = (e: RPointer) => {
    const s = d.current, b = el.current!
    if (!s || s.id !== e.pointerId) return
    if (!s.af) { if (Math.abs(e.clientY - s.y) < 8) return; s.af = true; b.setPointerCapture(s.id); setDregid(true) }
    const dt = e.timeStamp - s.t1
    if (dt > 0) { s.v = 0.6 * ((e.clientY - s.y1) / dt) + 0.4 * s.v; s.y1 = e.clientY; s.t1 = e.timeStamp }
    const h = Math.max(lina.current, Math.min(Math.max(mest(), s.h), s.h + s.y - e.clientY))
    b.style.height = `${h}px`; sidast.current = h
  }
  const sleppa = (e: RPointer, haett = false) => {
    const s = d.current, b = el.current!
    if (!s || s.id !== e.pointerId) return
    d.current = null
    if (!s.af) { if (!haett && !(e.target as Element).closest('button:not(.grip)')) setjaFellt(!f); return }
    const kyrr = e.timeStamp - s.t1 > 90 || Math.abs(s.v) < 0.25
    const nidri = haett ? f : kyrr ? sidast.current < (lina.current + mest()) / 2 : s.v > 0
    b.style.height = ''; setjaFellt(nidri); setDregid(false)
  }
  return (
    <section ref={el} className={`blad s-blad ${f && !dregid ? 's-lina' : ''} ${dregid ? 's-dregid' : ''}`} aria-live="polite" onPointerDown={nidur} onPointerMove={faera} onPointerUp={sleppa} onPointerCancel={(e) => sleppa(e, true)}>
      <button type="button" className="grip" aria-expanded={!f} aria-label={f ? 'Sýna textann' : 'Fela textann'} onClick={(e) => { if (e.detail === 0) setjaFellt(!f) }} />
      {children}
    </section>
  )
}

/** Takkar og spjald dofna á meðan líkaninu er snúið eða það stækkað. */
export function useSnerting(rot: RefObject<HTMLDivElement | null>, virkt: boolean) {
  useEffect(() => {
    const r = rot.current
    if (!r || !virkt) return
    const nidri = new Map<number, [number, number]>(); let id = 0
    const a = (e: PointerEvent) => { if (e.target instanceof HTMLCanvasElement && e.target.closest('.svidsmynd')) { nidri.set(e.pointerId, [e.clientX, e.clientY]) } }
    const b = (e: PointerEvent) => { const p = nidri.get(e.pointerId); if (p && Math.hypot(e.clientX - p[0], e.clientY - p[1]) > 8) { clearTimeout(id); r.dataset.snert = '' } }
    const c = (e: PointerEvent) => { if (nidri.delete(e.pointerId) && !nidri.size) { clearTimeout(id); id = window.setTimeout(() => { delete r.dataset.snert }, 300) } }
    addEventListener('pointerdown', a, true); addEventListener('pointermove', b, true); addEventListener('pointerup', c, true); addEventListener('pointercancel', c, true)
    return () => { clearTimeout(id); delete r.dataset.snert; removeEventListener('pointerdown', a, true); removeEventListener('pointermove', b, true); removeEventListener('pointerup', c, true); removeEventListener('pointercancel', c, true) }
  }, [virkt])
}

/** Allar stillingar kaflans undir einum takka. */
export function Simastillingar({ children }: { children?: ReactNode }) {
  const [opid, setOpid] = useState(false), e = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!opid) return
    const p = (x: PointerEvent) => { if (!e.current?.contains(x.target as Node)) setOpid(false) }
    // Escape lokar aðeins spjaldinu og fer ekki út úr kaflanum.
    const k = (x: KeyboardEvent) => { if (x.key === 'Escape') { x.stopImmediatePropagation(); setOpid(false); e.current?.querySelector('button')?.focus() } }
    addEventListener('pointerdown', p, true); addEventListener('keydown', k, true)
    return () => { removeEventListener('pointerdown', p, true); removeEventListener('keydown', k, true) }
  }, [opid])
  return (
    <div className="s-still" ref={e}>
      <button type="button" aria-label="Stillingar" aria-expanded={opid} onClick={() => setOpid(!opid)}>
        <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M3 6h7M15 6h2M3 14h2M10 14h7" /><circle cx="12.5" cy="6" r="2.3" /><circle cx="7.5" cy="14" r="2.3" /></svg>
      </button>
      {opid && <div className="s-spjald" role="group" aria-label="Stillingar"><Hradaval />{children}</div>}
    </div>
  )
}
