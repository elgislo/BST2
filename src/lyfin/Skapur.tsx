import { useEffect, useRef, useState } from 'react'
import { FLOKKAR } from './gerd'
import { forhlada } from './sena'
import { LYFIN } from './skra'

const einfalt = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/þ/g, 'th').replace(/ð/g, 'd').replace(/æ/g, 'ae')
/** Lyfjaskápurinn: öll lyfin flokkuð, með leit. */
export function Skapur({ nu, velja, loka }: { nu: string; velja: (id: string) => void; loka: () => void }) {
  const [q, setQ] = useState(''), r = useRef<HTMLDivElement>(null), l = useRef(loka); l.current = loka
  useEffect(() => {
    r.current?.focus({ preventScroll: true })
    const f = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.stopImmediatePropagation(); l.current() } }
    addEventListener('keydown', f, true); return () => removeEventListener('keydown', f, true)
  }, [])
  const k = einfalt(q.trim()), S = LYFIN.filter((x) => !k || einfalt(`${x.n} ${x.efni} ${x.lina}`).includes(k))
  return <div className="skapur" ref={r} tabIndex={-1} role="dialog" aria-label="Öll lyf">
    <div className="skaphaus"><h2>Veldu lyf</h2><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Leita að lyfi" aria-label="Leita að lyfi" /><button type="button" onClick={loka}>Loka</button></div>
    <div className="hillur">{FLOKKAR.map(([f, n]) => { const L = S.filter((x) => x.flokkur === f); return L.length > 0 && <section key={f}><h3>{n}</h3><ul>{L.map((x) => <li key={x.id}><button type="button" aria-pressed={x.id === nu} onPointerEnter={() => forhlada(x.id)} onClick={() => velja(x.id)}><i style={{ background: x.litur }} /><b>{x.n}</b><span>{x.lina}{x.efni !== x.n && ` · ${x.efni}`}</span></button></li>)}</ul></section> })}
      {S.length === 0 && <p>Ekkert lyf fannst.</p>}</div>
    <p className="smatt">Lýst er hvað lyfin gera í líkamanum. Þetta er fræðsla, ekki læknisráð.</p>
  </div>
}
