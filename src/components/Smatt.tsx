import type { ReactNode } from 'react'
import { nr, REFS } from '../data/refs'

/** Tilvísun: b = blaðsíður í kennslubók, r = auðkenni greina */
export function H({ b, r = [] }: { b?: string; r?: string[] }) {
  return (
    <span className="tilv">
      {b && <a href="#/heimildir/bok" title={REFS[0].texti}>[{nr('bok')}, bls. {b}]</a>}
      {r.map((id) => <a key={id} href={`#/heimildir/${id}`} title={REFS[nr(id) - 1].texti}>[{nr(id)}]</a>)}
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
