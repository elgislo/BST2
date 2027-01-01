import { Children, cloneElement, Fragment, isValidElement, useCallback, useContext, useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { H, Ostadfest } from './Smatt'
import { finnaOrd } from '../data/ordmyndir'
import type { Ordfaersla } from '../data/ord/gerd'
import { loka as lokaKastljosi } from '../svid/kastljos'
import { Stytt, stytta } from '../svid/stytt'

/** Málsgrein þar sem fræðiorð verða sjálfkrafa smellanleg og opna stutta skýringu í búbblu. Kemur í stað <p>.
 *  Orðin eru skráð í src/data/ord/. Ekki nota í prófspurningum, skýringin gæti gefið svarið.
 *  Utan um heila töflu: <Mal sem="div" className="…"><table>…</table></Mal>. Þá merkist hvert orð einu sinni í töflunni og aldrei í hausum (th, dt).
 *  Listi: <Mal sem="ol" className="radir"><li>…</li></Mal>.
 *  Útlitið er allt í .ordhlekkur og .ordbubbla í leiksvid.css. */
export function Mal({ children, className = 'meginmal', sem: Sem = 'p', 'aria-live': lesa }: { children?: ReactNode; className?: string; sem?: 'p' | 'div' | 'ol' | 'ul'; 'aria-live'?: 'off' }) {
  const id = useId(), [opid, setOpid] = useState<{ e: HTMLElement; o: Ordfaersla; texti: ReactNode } | null>(null), loka = useCallback(() => setOpid(null), [])
  const smella = (e: HTMLElement, o: Ordfaersla) => { if (opid?.e === e) return setOpid(null); lokaKastljosi(); setOpid({ e, o, texti: children }) }
  // Sums staðar skiptir textinn um sjálfkrafa. Hann bíður á meðan búbblan er opin svo hægt sé að lesa hana.
  const sed = new Set<string>()
  const merkja = (n: ReactNode): ReactNode => Children.toArray(n).map((b, i) => {
    if (typeof b === 'string') return <Fragment key={`t${i}`}>{finnaOrd(b, sed).map((x, j) => typeof x === 'string' ? x : <Ordhlekkur key={j} {...x} opid={opid?.o === x.o ? id : undefined} smella={smella} />)}</Fragment>
    if (isValidElement<{ children?: ReactNode }>(b) && (b.type === Fragment || ['b', 'strong', 'em', 'i', 'span', 'table', 'tbody', 'tr', 'td', 'dl', 'dd', 'div', 'li', 'p'].includes(b.type as string)) && b.props.children) return cloneElement(b, {}, merkja(b.props.children))
    return b
  })
  // Í síma sjást fyrstu setningarnar og allur textinn er í Meira.
  const stutt = useContext(Stytt) && Sem === 'p' && !className.includes('smatt') ? stytta(opid ? opid.texti : children) : null
  return <Sem className={className} aria-live={lesa}>{stutt && <span data-stytt>{merkja(stutt)}</span>}{stutt ? <span data-heilt>{(sed.clear(), merkja(opid ? opid.texti : children))}</span> : merkja(opid ? opid.texti : children)}{opid && createPortal(<Bubbla id={id} e={opid.e} s={opid.o} loka={loka} />, opid.e.closest('.leiksvid') ?? document.body)}</Sem>
}

function Ordhlekkur({ ord, o, opid, smella }: { ord: string; o: Ordfaersla; opid?: string; smella: (e: HTMLElement, o: Ordfaersla) => void }) {
  return <span role="button" tabIndex={0} className="ordhlekkur" aria-expanded={!!opid} aria-describedby={opid} data-nafn={o.n} onClick={(e) => smella(e.currentTarget, o)}
    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); smella(e.currentTarget, o) } }}>{ord}</span>
}

function Bubbla({ id, e, s, loka }: { id: string; e: HTMLElement; s: Ordfaersla; loka: () => void }) {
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
    const esc = (k: KeyboardEvent) => { if (k.key === 'Escape' && !opinnGluggi()) { k.stopImmediatePropagation(); e.focus({ preventScroll: true }); loka() }
      else if (!['Tab', 'Shift', 'Control', 'Alt', 'Meta', 'Enter', ' '].includes(k.key) || !(k.target as Element).closest?.('.ordhlekkur, .ordbubbla, dialog') && [' ', 'Enter'].includes(k.key)) { if (!opinnGluggi()) loka() } }
    const nidur = (p: PointerEvent) => { const m = p.target as Element; if (!m.closest('.ordbubbla, dialog') && !e.contains(m)) loka() }
    // Aðeins skrun sem færir orðið sjálft. Hnapparaðir í síma renna til af sjálfu sér.
    const skrun = (x: Event) => { if ((x.target as Node).contains(e)) loka() }
    addEventListener('keydown', esc, true); addEventListener('pointerdown', nidur, true); addEventListener('scroll', skrun, true); addEventListener('resize', loka)
    return () => { removeEventListener('keydown', esc, true); removeEventListener('pointerdown', nidur, true); removeEventListener('scroll', skrun, true); removeEventListener('resize', loka) }
  }, [e, loka])
  return <div ref={d} id={id} role="tooltip" className="ordbubbla"><h2>{s.n}</h2><p>{s.x} <H b={s.b} r={s.r} /></p><Ostadfest n={s.n} /></div>
}
