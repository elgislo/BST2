import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useLoka } from './Haus'
import './radval.css'

interface Kostur { t: string; v: boolean; af: boolean }
interface Rod { heiti: string; hopar: { n: string; k: Kostur[] }[]; /** Skref í röð fá númer. */ skref: boolean }
const RADIR = '.leidarkort:not(.maelarod), .hlutaval, .undirrod .valkostir'
const takkar = (r: Element) => [...r.querySelectorAll('button')]
const kostur = (b: HTMLButtonElement): Kostur => ({ t: b.textContent?.trim() ?? '', v: b.getAttribute('aria-pressed') === 'true' || b.hasAttribute('aria-current'), af: b.disabled })
const lesa = (r: Element): Rod => {
  const h = r.matches('.hlutaval') ? [...r.children].map((x) => ({ n: x.querySelector('span')?.textContent ?? '', k: takkar(x).map(kostur) })) : [{ n: '', k: takkar(r).map(kostur) }]
  return { heiti: r.getAttribute('aria-label') ?? '', hopar: h, skref: r.matches('.leidarkort') }
}

/** Röð neðst sem kemst ekki fyrir í síma verður að einni stiku: til baka, það sem er valið og áfram. Miðjan opnar lista með öllu sem er á síðunni.
 * Kaflarnir teikna röðina sjálfir eins og áður, hér er hún lesin og smellir sendir áfram í takkana hennar. */
export function Radval() {
  const e = useRef<HTMLSpanElement>(null), rod = useRef(new Map<HTMLElement, HTMLElement>()), [s, setS] = useState<{ hysill: HTMLElement; r: Rod }[]>([])
  useEffect(() => {
    const f = e.current!.closest<HTMLElement>('.botn')!, m = rod.current
    const maela = () => {
      const sja = [...f.querySelectorAll<HTMLElement>(RADIR)].filter((r) => r.scrollWidth > r.clientWidth + 8 && takkar(r).length > 1)
      for (const [r, h] of m) if (!sja.includes(r)) { r.classList.remove('r-falin'); h.remove(); m.delete(r) }
      for (const r of sja) {
        if (!r.classList.contains('r-falin')) r.classList.add('r-falin')
        if (!m.has(r)) { const h = document.createElement('div'); h.className = 'r-hysill'; m.set(r, h) }
        const h = m.get(r)!; if (r.nextSibling !== h) r.after(h)
      }
      setS((g) => { const n = sja.map((r) => ({ hysill: m.get(r)!, r: lesa(r) })); return g.length === n.length && g.every((x, i) => x.hysill === n[i].hysill && JSON.stringify(x.r) === JSON.stringify(n[i].r)) ? g : n })
    }
    maela()
    const o = new MutationObserver(maela), st = new ResizeObserver(maela)
    o.observe(f, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class', 'aria-pressed', 'aria-current', 'disabled'] }); st.observe(f)
    return () => { o.disconnect(); st.disconnect(); for (const [r, h] of m) { r.classList.remove('r-falin'); h.remove() } m.clear() }
  }, [])
  const smella = (h: HTMLElement, i: number) => { for (const [r, x] of rod.current) if (x === h) takkar(r)[i]?.click() }
  return <><span ref={e} hidden />{s.map(({ hysill, r }, i) => createPortal(<Stika r={r} smella={(n) => smella(hysill, n)} />, hysill, String(i)))}</>
}

function Stika({ r, smella }: { r: Rod; smella: (i: number) => void }) {
  const [opid, setOpid] = useState(false), e = useRef<HTMLDivElement>(null), allt = r.hopar.flatMap((h) => h.k), nu = allt.findIndex((k) => k.v)
  useLoka(opid, e, () => setOpid(false))
  useEffect(() => { if (opid) e.current?.querySelector('.r-listi [aria-current]')?.scrollIntoView({ block: 'nearest' }) }, [opid])
  const heiti = r.heiti || (r.skref ? 'Skrefin' : 'Sýnin'), laust = (i: number) => i >= 0 && i < allt.length && !allt[i].af
  let n = -1
  return (
    <div className="r-stika" ref={e}>
      <button type="button" className="r-or" aria-label="Fyrra" disabled={!laust(nu - 1)} onClick={() => smella(nu - 1)}>‹</button>
      <button type="button" className="r-nu" aria-expanded={opid} aria-label={nu < 0 ? `${heiti}, ${allt.length} til að velja úr` : `${allt[nu].t}, ${nu + 1} af ${allt.length}. Sýna allt`} onClick={() => setOpid(!opid)}>
        <b>{nu < 0 ? heiti : allt[nu].t}</b><span>{nu < 0 ? allt.length : `${nu + 1} / ${allt.length}`}</span><svg viewBox="0 0 12 8" width="12" height="8" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={opid ? 'M1.5 1.5 6 6l4.5-4.5' : 'M1.5 6.5 6 2l4.5 4.5'} /></svg>
      </button>
      <button type="button" className="r-or" aria-label="Næsta" disabled={!laust(nu + 1)} onClick={() => smella(nu + 1)}>›</button>
      {opid && <div className={`r-listi ${r.hopar.length > 1 ? 'r-hopar' : ''}`} role="group" aria-label={heiti}>{r.hopar.map((h, j) => <section key={j}>{h.n && <h3>{h.n}</h3>}<div>{h.k.map((k) => {
        const i = ++n
        return <button key={i} type="button" disabled={k.af} aria-current={k.v ? 'true' : undefined} onClick={() => { setOpid(false); if (!k.v) smella(i) }}>{r.skref && <span>{i + 1}</span>}{k.t}</button>
      })}</div></section>)}</div>}
    </div>
  )
}
