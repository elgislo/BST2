import { useEffect, useRef, useState } from 'react'
import { EFNI, FLOKKAR } from './skra'
import { Mal } from '../components/Mal'

const einfalt = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/þ/g, 'th').replace(/ð/g, 'd').replace(/æ/g, 'ae')
/** Skápurinn: öll vímuefnin flokkuð, með leit. Notar sama útlit og lyfjaskápurinn. */
export function Skapur({ nu, velja, loka }: { nu: string; velja: (id: string) => void; loka: () => void }) {
  const [q, setQ] = useState(''), r = useRef<HTMLDivElement>(null), l = useRef(loka); l.current = loka
  useEffect(() => {
    r.current?.focus({ preventScroll: true })
    const f = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.stopImmediatePropagation(); l.current() } }
    addEventListener('keydown', f, true); return () => removeEventListener('keydown', f, true)
  }, [])
  const k = einfalt(q.trim()), S = EFNI.filter((x) => !k || einfalt([x.n, x.virkt, x.lina, x.leit, FLOKKAR[x.flokkur], ...x.vorur.map((v) => v.n)].join(' ')).includes(k))
  return <div className="skapur" ref={r} tabIndex={-1} role="dialog" aria-label="Öll efni">
    <div className="skaphaus"><h2>Veldu efni</h2><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Leita að efni" aria-label="Leita að efni" /><button type="button" onClick={loka}>Loka</button></div>
    <div className="hillur">{Object.entries(FLOKKAR).map(([f, n]) => { const L = S.filter((x) => x.flokkur === f); return L.length > 0 && <section key={f}><h3>{n}</h3><ul>{L.map((x) => <li key={x.id}><button type="button" aria-pressed={x.id === nu} onClick={() => velja(x.id)}><i style={{ background: x.litur }} /><b>{x.n}</b><span>{x.lina}</span></button></li>)}</ul></section> })}
      {S.length === 0 && <p>Ekkert efni fannst.</p>}</div>
    <Mal className="smatt">Fræðsla um skaðsemi. Í neyð: 112. Hjálparsími Rauða krossins: 1717.</Mal>
  </div>
}
