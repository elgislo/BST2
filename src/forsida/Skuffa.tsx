import { useLayoutEffect, useRef, type PointerEvent as RPointer, type ReactNode } from 'react'
import { LAUST } from '../svid/Simi'

const LOKUD = 68, mest = () => Math.round(innerHeight * 0.56)
/** Kaflalistinn í síma. Hann er ein lína sem má draga upp eða smella á og líkanið minnkar á meðan hann er opinn. */
export function Skuffa({ heiti, fjoldi, opin, setOpin, children }: { heiti: string; fjoldi: number; opin: boolean; setOpin: (x: boolean) => void; children: ReactNode }) {
  const e = useRef<HTMLElement>(null), d = useRef<{ id: number; y: number; h: number; y1: number; t1: number; v: number; af: boolean } | null>(null), dro = useRef(0)
  useLayoutEffect(() => { LAUST.blad = opin ? mest() : LOKUD; e.current!.style.height = `${LAUST.blad}px` }, [opin])
  useLayoutEffect(() => { const f = () => { LAUST.blad = opin ? mest() : LOKUD; e.current!.style.height = `${LAUST.blad}px` }; addEventListener('resize', f); return () => removeEventListener('resize', f) }, [opin])
  const nidur = (x: RPointer) => { if (!d.current) d.current = { id: x.pointerId, y: x.clientY, h: e.current!.offsetHeight, y1: x.clientY, t1: x.timeStamp, v: 0, af: false } }
  const faera = (x: RPointer) => {
    const s = d.current
    if (!s || s.id !== x.pointerId) return
    if (!s.af) { if (Math.abs(x.clientY - s.y) < 8) return; s.af = true; (x.currentTarget as Element).setPointerCapture(s.id); e.current!.classList.add('dregin') }
    const dt = x.timeStamp - s.t1
    if (dt > 0) { s.v = 0.6 * ((x.clientY - s.y1) / dt) + 0.4 * s.v; s.y1 = x.clientY; s.t1 = x.timeStamp }
    e.current!.style.height = `${Math.max(LOKUD, Math.min(mest(), s.h + s.y - x.clientY))}px`
  }
  const sleppa = (x: RPointer, haett = false) => {
    const s = d.current, b = e.current!
    if (!s || s.id !== x.pointerId) return
    d.current = null; b.classList.remove('dregin')
    if (!s.af) return
    const upp = haett ? opin : x.timeStamp - s.t1 > 90 || Math.abs(s.v) < 0.25 ? b.offsetHeight > (LOKUD + mest()) / 2 : s.v < 0
    b.style.height = `${upp ? mest() : LOKUD}px`; LAUST.blad = upp ? mest() : LOKUD
    // Smellurinn sem fylgir drættinum á ekki að snúa valinu við.
    dro.current = performance.now()
    setOpin(upp)
  }
  return (
    <section className={`f-skuffa ${opin ? 'opin' : ''}`} ref={e} aria-label={heiti}>
      <button type="button" className="f-grip" aria-expanded={opin} onPointerDown={nidur} onPointerMove={faera} onPointerUp={sleppa} onPointerCancel={(x) => sleppa(x, true)} onClick={() => { if (performance.now() - dro.current > 120) setOpin(!opin) }}><b>{heiti}</b><span>{opin ? 'Loka' : `${fjoldi} ${fjoldi % 10 === 1 && fjoldi % 100 !== 11 ? 'kafli' : 'kaflar'}`} <i aria-hidden="true">{opin ? '▾' : '▴'}</i></span></button>
      <div className="f-skuffuefni" inert={!opin}>{children}</div>
    </section>
  )
}
