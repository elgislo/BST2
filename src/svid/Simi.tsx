import { Fragment, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type PointerEvent as RPointer, type ReactNode, type RefObject } from 'react'
import { setjaFellt, useFellt } from './Blad'
import { Hradaval } from './hradi'
import './simi-ny.css'

/** Símaútlit kaflanna. Líkanið fær skjáinn, spjaldið er ein lína sem má draga upp
 *  og stillingarnar eru undir einum takka. Leiksvid sér um þetta, kaflarnir þurfa ekkert að gera. */
const MJO = matchMedia('(max-width: 760px)')
const hlusta = (f: () => void) => { MJO.addEventListener('change', f); return () => MJO.removeEventListener('change', f) }
export const useNytt = () => useSyncExternalStore(hlusta, () => MJO.matches)

/** Plássið sem spjald og takkar taka af skjánum, í punktum. Myndavélin les þetta og heldur líkaninu í auða hlutanum. */
export const LAUST = { topp: 64, blad: 72, nedst: 56 }
export const autt = (h: number) => { const nedan = LAUST.blad + LAUST.nedst + 8; return { h: Math.max(120, h - LAUST.topp - nedan), midja: (LAUST.topp + h - nedan) / 2 } }

interface Samantekt { /** Spurning með svarmöguleikum. */ spurn: boolean; t: string; litur: string; x: string; domur: string; takki: string; adal: boolean }
const TOMT: Samantekt = { spurn: false, t: '', litur: '', x: '', domur: '', takki: '', adal: false }
/** Aðaltakki spjaldsins, eða sá sem stendur næst því að vera það. Takkinn í línunni sjálfri telst ekki með. */
const TAKKAR = ['.afram .adal:not(:disabled), .takkar .adal:not(:disabled)', '.adal:not(:disabled)', '.afram button:last-of-type:not(:disabled)', '.takkar:not(.s-val) button:not(:disabled, [aria-pressed])']
const adaltakki = (b: HTMLElement) => { for (const v of TAKKAR) for (const e of b.querySelectorAll<HTMLButtonElement>(v)) if (!e.closest('.s-samantekt')) return e; return null }
/** Les fyrirsögn, byrjun textans og aðaltakkann úr spjaldinu fyrir línuna, sama hvernig kaflinn raðar því. */
function lesa(b: HTMLElement): Samantekt {
  const ord = (e: Element | null) => { if (!e) return ''; const k = e.cloneNode(true) as Element; k.querySelectorAll('.tilv, sup, button').forEach((x) => x.remove()); return (k.textContent ?? '').replace(/\s+/g, ' ').trim().slice(0, 140) }
  const h = b.querySelector<HTMLElement>(':scope > h2, :scope > :not(.s-samantekt) h2'), ta = adaltakki(b)
  return { spurn: !ta && /\?$/.test(ord(h)) && !!b.querySelector('.valkostir'), t: ord(h) || b.querySelector('.valkostir [aria-pressed="true"]')?.textContent?.trim() || ord(b.querySelector(':scope > :not(.s-samantekt, .grip)')), litur: h?.style.color ?? '', x: ord(b.querySelector('.meginmal, p:not(.talning, .domur, .latina, .undirtitill, .s-samantekt p)')), domur: ord(b.querySelector('.domur')),
    takki: ta?.textContent?.trim().replace(/^Áfram: .*/, 'Áfram') || (b.querySelector('.valkostir, input, .hormonaval, .kirtlaval, .takkar button, .flipar') ? 'Opna' : ''), adal: !!ta }
}

const ROLEGT = matchMedia('(prefers-reduced-motion: reduce)')
export function SimaBlad({ lykill, prof = false, children }: { lykill: string; /** Sýnin er próf og má opna spjaldið strax. */ prof?: boolean; children: ReactNode }) {
  const f = useFellt(), [dregid, setDregid] = useState(false)
  const el = useRef<HTMLElement>(null), sidast = useRef(0), lina = useRef(64)
  const [s, setS] = useState(TOMT)
  const d = useRef<{ y: number; h: number; id: number; af: boolean; y1: number; t1: number; v: number } | null>(null)
  useLayoutEffect(() => { setjaFellt(true); return () => setjaFellt(false) }, [])
  useLayoutEffect(() => { el.current!.scrollTop = 0 }, [lykill, f])
  useLayoutEffect(() => {
    const e = el.current!, les = () => setS((g) => { const n = lesa(e); return JSON.stringify(g) === JSON.stringify(n) ? g : n })
    les()
    const o = new MutationObserver((m) => { if (m.some((x) => !(x.target instanceof Element ? x.target : x.target.parentElement)?.closest('.s-samantekt'))) les() })
    o.observe(e, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['disabled', 'class', 'style', 'aria-pressed'] })
    return () => o.disconnect()
  }, [])
  useLayoutEffect(() => {
    const e = el.current!
    if (dregid) return
    e.getAnimations().forEach((a) => a.cancel())
    const h = e.offsetHeight, h0 = sidast.current
    LAUST.blad = h; sidast.current = h; if (f) lina.current = h
    if (h0 && Math.abs(h - h0) > 2 && !ROLEGT.matches) e.animate([{ height: `${h0}px` }, { height: `${h}px` }], { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' })
  }, [f, dregid, lykill])
  // Spurning opnar spjaldið svo svörin sjáist og það lokast aftur þegar spurningarnar eru búnar. Kafli byrjar samt lokaður nema í prófinu.
  const byrjun = useRef(prof ? '' : lykill), opnadi = useRef(false)
  useEffect(() => {
    if (lykill === byrjun.current) return
    const fyrst = byrjun.current === '' && prof && !opnadi.current
    byrjun.current = ''
    const { spurn } = lesa(el.current!)
    if (spurn) { if (f || fyrst) { opnadi.current = true; setjaFellt(false) } } else if (opnadi.current && !el.current!.querySelector('.svar-rett, .svar-rangt, .domur')) { opnadi.current = false; setjaFellt(true) }
  }, [lykill])
  useEffect(() => {
    const e = el.current!, b = e.closest('.leiksvid')?.querySelector<HTMLElement>('.botn')
    const o = new ResizeObserver(() => {
      if (b) LAUST.nedst = b.offsetHeight
      // Smábreytingar á hæð, t.d. texti sem fylgir hjartslætti, eiga ekki að hreyfa myndina.
      if (!d.current?.af && !e.getAnimations().length && Math.abs(e.offsetHeight - LAUST.blad) > 40) LAUST.blad = sidast.current = e.offsetHeight
    })
    o.observe(e); if (b) o.observe(b)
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
      <div className="s-samantekt">
        <div><b className={s.x || s.domur ? '' : 's-ein'} style={{ color: s.litur || undefined }}>{s.t}</b>{s.domur ? <p className={`s-domur ${/^Rétt/.test(s.domur) ? 'rett' : 'rangt'}`}>{s.domur}</p> : s.x && <p>{s.x}</p>}</div>
        {s.takki && <button type="button" className={s.adal ? 'adal' : ''} onClick={() => { const b = el.current && s.adal && adaltakki(el.current); if (b) b.click(); else setjaFellt(false) }}>{s.takki}</button>}
      </div>
      <Fragment key={lykill}>{children}</Fragment>
    </section>
  )
}

/** Lokar opnum lista þegar smellt er utan við hann eða ýtt á Escape, sem fer þá ekki út úr kaflanum. */
function useLoka(opid: boolean, e: RefObject<HTMLElement | null>, loka: () => void) {
  useEffect(() => {
    if (!opid) return
    const p = (x: PointerEvent) => { if (!e.current?.contains(x.target as Node)) loka() }
    const k = (x: KeyboardEvent) => { if (x.key === 'Escape') { x.stopImmediatePropagation(); loka(); e.current?.querySelector('button')?.focus() } }
    addEventListener('pointerdown', p, true); addEventListener('keydown', k, true)
    return () => { removeEventListener('pointerdown', p, true); removeEventListener('keydown', k, true) }
  }, [opid])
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

/** Sýnir kaflans þegar skref eða val tekur neðstu röðina: einn takki með nafni sýnarinnar sem opnar listann. */
export function Synaval<T extends string>({ hamir, ham, onHam }: { hamir: [T, string][]; ham: T; onHam: (h: T) => void }) {
  const [opid, setOpid] = useState(false), e = useRef<HTMLDivElement>(null)
  useLoka(opid, e, () => setOpid(false))
  return (
    <div className={`s-synir ${opid ? 'opid' : ''}`} ref={e}>
      <button type="button" className="s-synitakki" aria-expanded={opid} aria-label={`Skipta um sýn, núna ${hamir.find(([h]) => h === ham)?.[1] ?? ''}`} onClick={() => setOpid(!opid)}><span>{hamir.find(([h]) => h === ham)?.[1]}</span><i aria-hidden="true">▴</i></button>
      <div className="hamir" role="group" aria-label="Sýn">{hamir.map(([h, t]) => <button key={h} type="button" aria-pressed={h === ham} onClick={() => { setOpid(false); onHam(h) }}>{t}</button>)}</div>
    </div>
  )
}

/** Allar stillingar kaflans undir einum takka. */
export function Simastillingar({ children }: { children?: ReactNode }) {
  const [opid, setOpid] = useState(false), e = useRef<HTMLDivElement>(null)
  useLoka(opid, e, () => setOpid(false))
  return (
    <div className="s-still" ref={e}>
      <button type="button" aria-label="Stillingar" aria-expanded={opid} onClick={() => setOpid(!opid)}>
        <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M3 6h7M15 6h2M3 14h2M10 14h7" /><circle cx="12.5" cy="6" r="2.3" /><circle cx="7.5" cy="14" r="2.3" /></svg>
      </button>
      {opid && <div className="s-spjald" role="group" aria-label="Stillingar"><Hradaval />{children}</div>}
    </div>
  )
}
