import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { nr, REFS } from '../data/refs'

let syna: ((h: { id: string; bls?: string }) => void) | null = null
/** Heimildin opnast yfir kaflanum svo lesandinn haldi sínum stað. Ctrl-smellur opnar heimildasíðuna eins og venjulegur hlekkur. */
function opna(e: MouseEvent, id: string, bls?: string) { if (!syna || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); e.stopPropagation(); syna({ id, bls }) }
export function Heimildagluggi() {
  const [h, setH] = useState<{ id: string; bls?: string } | null>(null), d = useRef<HTMLDialogElement>(null)
  useEffect(() => { syna = setH; const f = () => setH(null); addEventListener('hashchange', f); return () => { syna = null; removeEventListener('hashchange', f) } }, [])
  useEffect(() => { if (h && !d.current?.open) d.current?.showModal(); if (!h) d.current?.close() }, [h])
  const r = h && REFS[nr(h.id) - 1]
  return (
    <dialog ref={d} className="heimildagluggi" aria-labelledby="heimild-titill" onClose={() => setH(null)} onKeyDown={(e) => e.stopPropagation()} onClick={(e) => { if (e.target === d.current) setH(null) }}>
      {r && <div>
        <h2 id="heimild-titill">{h.bls ? `Kennslubókin, bls. ${h.bls}` : r.tegund === 'grein' ? 'Grein' : 'Gögn'}</h2>
        <p>{r.texti}</p>
        <div className="takkar"><button type="button" className="adal" autoFocus onClick={() => setH(null)}>Loka</button>{r.url && <a href={r.url} target="_blank" rel="noreferrer">Opna {r.tegund === 'grein' ? 'greinina' : 'síðuna'} í nýjum flipa</a>}</div>
      </div>}
    </dialog>
  )
}

/** Tilvísun: b = blaðsíður í kennslubók, r = auðkenni greina */
export function H({ b, r = [] }: { b?: string; r?: string[] }) {
  return (
    <span className="tilv">
      {b && <a href="#/heimildir/bok" title={REFS[0].texti} onClick={(e) => opna(e, 'bok', b)}>[{nr('bok')}, bls. {b}]</a>}
      {r.map((id) => <a key={id} href={`#/heimildir/${id}`} title={REFS[nr(id) - 1].texti} onClick={(e) => opna(e, id)}>[{nr(id)}]</a>)}
    </span>
  )
}

export function Kafli({ id, titill, inngangur, children }: { id: string; titill: string; inngangur?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="kafli">
      <header><h2>{titill}</h2>{inngangur && <p className="inng">{inngangur}</p>}</header>
      {children}
    </section>
  )
}

export function Val<T extends string>({ gildi, kostir, onVelja, merki }: { gildi: T; kostir: [T, string][]; onVelja: (v: T) => void; merki: string }) {
  return (
    <div className="val" role="group" aria-label={merki}>
      {kostir.map(([v, t]) => <button key={v} type="button" aria-pressed={v === gildi} onClick={() => onVelja(v)}>{t}</button>)}
    </div>
  )
}
