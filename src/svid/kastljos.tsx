import { useEffect, useRef, useSyncExternalStore } from 'react'
import { H, Ostadfest } from '../components/Smatt'
import type { Skyring } from '../data/ordabok'

/** Smellt nafn: allt annað dofnar og ein setning birtist um hlutinn. Merki uppfærir x og y í hverjum ramma. */
export const KASTLJOS = { s: null as Skyring | null, e: null as HTMLElement | null, x: 0, y: 0, k: 0 }
const hlust = new Set<() => void>()
const breyta = () => hlust.forEach((f) => f())
export const ordabok = () => import('../data/ordabok')
let notad = false
try { notad = !!localStorage.getItem('nofn') } catch { /* geymsla lokuð */ }

export function lysaUpp(e: HTMLElement, s: Skyring) {
  if (KASTLJOS.e === e) return loka()
  KASTLJOS.e?.classList.remove('lyst')
  e.classList.add('lyst')
  Object.assign(KASTLJOS, { s, e })
  notad = true
  try { localStorage.setItem('nofn', '1') } catch { /* geymsla lokuð */ }
  breyta()
}
export function loka() { if (!KASTLJOS.s) return; KASTLJOS.e?.classList.remove('lyst'); Object.assign(KASTLJOS, { s: null, e: null }); breyta() }
const useSkyring = () => useSyncExternalStore((f) => { hlust.add(f); return () => { hlust.delete(f) } }, () => KASTLJOS.s)

export function Kastljos({ lykill }: { lykill: string }) {
  const s = useSkyring(), kort = useRef<HTMLDivElement>(null), abending = useRef<HTMLParagraphElement>(null)
  useEffect(() => loka, [lykill])
  useEffect(() => {
    if (!s) return
    let id = 0, x0 = 0, y0 = 0
    // Escape lokar aðeins skýringunni og fer ekki út úr kaflanum.
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape' && !document.querySelector('dialog[open]')) { e.stopImmediatePropagation(); KASTLJOS.e?.focus({ preventScroll: true }); loka() } }
    const nidur = (e: PointerEvent) => { x0 = e.clientX; y0 = e.clientY }
    const smell = (e: MouseEvent) => { const m = e.target as Element; if (Math.hypot(e.clientX - x0, e.clientY - y0) < 6 && !m.closest('.skyrkort, .skyring, dialog, .hradi')) loka() }
    const stada = () => {
      const k = kort.current
      if (k && innerWidth > 760) {
        const w = k.offsetWidth, h = k.offsetHeight, r = 0.17 * Math.min(innerWidth, innerHeight), haegri = KASTLJOS.x + r + 14 + w < innerWidth - 16
        k.style.transform = `translate(${Math.max(16, haegri ? KASTLJOS.x + r + 14 : KASTLJOS.x - r - 14 - w)}px,${Math.max(90, Math.min(innerHeight - h - 90, KASTLJOS.y - h / 2))}px)`
      } else if (k) k.style.transform = ''
      id = requestAnimationFrame(stada)
    }
    stada()
    addEventListener('keydown', esc, true); addEventListener('pointerdown', nidur, true); addEventListener('click', smell)
    return () => { cancelAnimationFrame(id); removeEventListener('keydown', esc, true); removeEventListener('pointerdown', nidur, true); removeEventListener('click', smell) }
  }, [s])
  // Ábendingin sést þar til einhver smellir á nafn í fyrsta sinn.
  useEffect(() => {
    if (notad) return
    const id = setInterval(() => { const a = abending.current; if (!a) return; a.hidden = notad || !a.parentElement?.querySelector('.svidsmynd .skyring:not([style*="hidden"])') }, 700)
    return () => clearInterval(id)
  }, [])
  return <>
    {!notad && <p ref={abending} className="nafnabending" hidden>Smelltu á undirstrikað nafn</p>}
    {s && <div ref={kort} className="skyrkort" role="status"><h2>{s.n}</h2><p>{s.x} <H b={s.b} r={s.r} /></p><Ostadfest n={s.n} /><button type="button" onClick={loka}>Loka</button></div>}
  </>
}
