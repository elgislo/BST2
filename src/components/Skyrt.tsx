import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent as Lykill } from 'react'
import { createPortal } from 'react-dom'
import { H } from './Smatt'
import { finnaOrd } from '../data/ordmyndir'
import type { Skyring } from '../data/ordabok'
import { loka as lokaKastljosi, ordabok } from '../svid/kastljos'

/** Texti þar sem hægt er að smella á fræðiorð og fá stutta skýringu í búbblu. Ekki nota í prófspurningum, skýringin gæti gefið svarið.
 *  Útlitið er allt í .ordhlekkur og .ordbubbla í leiksvid.css. */
export function Skyrt({ t }: { t: string }) {
  const bitar = useMemo(() => finnaOrd(t), [t]), id = useId()
  const [opid, setOpid] = useState<{ e: HTMLElement; s: Skyring } | null>(null)
  useEffect(() => setOpid(null), [t])
  const smella = (e: HTMLElement, nafn: string) => {
    if (opid?.e === e) return setOpid(null)
    lokaKastljosi()
    void ordabok().then(({ skyra }) => { const s = skyra(nafn); if (s && e.isConnected) setOpid({ e, s }) })
  }
  return <>
    {bitar.map((b, i) => typeof b === 'string' ? b : (
      <span key={i} role="button" tabIndex={0} className="ordhlekkur" aria-expanded={opid?.e.dataset.nafn === b.nafn} aria-describedby={opid?.e.dataset.nafn === b.nafn ? id : undefined} data-nafn={b.nafn}
        onClick={(e) => smella(e.currentTarget, b.nafn)} onKeyDown={(e: Lykill<HTMLElement>) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); smella(e.currentTarget, b.nafn) } }}>{b.ord}</span>
    ))}
    {opid && createPortal(<Bubbla id={id} e={opid.e} s={opid.s} loka={() => setOpid(null)} />, opid.e.closest('.leiksvid') ?? document.body)}
  </>
}

function Bubbla({ id, e, s, loka }: { id: string; e: HTMLElement; s: Skyring; loka: () => void }) {
  const d = useRef<HTMLDivElement>(null)
  // Við hlið textaspjaldsins í tölvu og fyrir ofan það í síma, svo búbblan hylji ekki næstu orð. Annars við orðið sjálft.
  useLayoutEffect(() => {
    const b = d.current!, r = e.getClientRects()[0] ?? e.getBoundingClientRect(), w = b.offsetWidth, h = b.offsetHeight, B = e.closest('.blad')?.getBoundingClientRect()
    const midX = r.left + r.width / 2, midY = r.top + r.height / 2, inni = (v: number, max: number) => Math.max(12, Math.min(max - 12, v))
    const x = inni(midX - w / 2, innerWidth - w), y = inni(midY - h / 2, innerHeight - h)
    const [hlid, X, Y] = B && innerWidth > 760 && B.right + 14 + w < innerWidth - 12 ? ['hlid', B.right + 14, y] as const
      : B && B.top - 14 - h > 12 ? ['uppi', x, B.top - 14 - h] as const
        : r.bottom + 12 + h < innerHeight - 12 || r.top - 12 - h < 12 ? ['nidri', x, inni(r.bottom + 12, innerHeight - h)] as const : ['uppi', x, r.top - 12 - h] as const
    b.style.left = `${X}px`; b.style.top = `${Y}px`; b.dataset.hlid = hlid
    b.style.setProperty('--orx', `${Math.max(18, Math.min(w - 18, midX - X))}px`); b.style.setProperty('--ory', `${Math.max(18, Math.min(h - 18, midY - Y))}px`)
  }, [e, s])
  useEffect(() => {
    const opinnGluggi = () => !!document.querySelector('dialog[open]')
    // Escape lokar aðeins búbblunni og fer ekki út úr kaflanum.
    const esc = (k: KeyboardEvent) => { if (k.key === 'Escape' && !opinnGluggi()) { k.stopImmediatePropagation(); e.focus({ preventScroll: true }); loka() } }
    const nidur = (p: PointerEvent) => { const m = p.target as Element; if (!m.closest('.ordbubbla, dialog') && !e.contains(m)) loka() }
    const skrun = (x: Event) => { if (!d.current?.contains(x.target as Node)) loka() }
    addEventListener('keydown', esc, true); addEventListener('pointerdown', nidur, true); addEventListener('scroll', skrun, true); addEventListener('resize', loka)
    return () => { removeEventListener('keydown', esc, true); removeEventListener('pointerdown', nidur, true); removeEventListener('scroll', skrun, true); removeEventListener('resize', loka) }
  }, [e, loka])
  return <div ref={d} id={id} role="tooltip" className="ordbubbla"><h2>{s.n}</h2><p>{s.x} <H b={s.b} r={s.r} /></p></div>
}
