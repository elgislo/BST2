import { useEffect, useMemo, useRef, useState } from 'react'
import { forhlada } from './sena'
import type { Kaflagerd } from './Skrarkafli'
import { Mal } from '../components/Mal'

const einfalt = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/þ/g, 'th').replace(/ð/g, 'd').replace(/æ/g, 'ae')
const LIFFAERI: [string, string[]][] = [['Heili', ['heili', 'undirstuka']], ['Hjarta', ['hjarta', 'osaed']], ['Lungu', ['lungu', 'berkjur']], ['Bris', ['bris']], ['Nýru', ['nyru']], ['Lifur', ['lifur']], ['Magi', ['magi']], ['Augu', ['augu']]]
/** Allt í skránni, flokkað, með leit og vali eftir líffæri. */
export function Skapur({ K, nu, velja, loka }: { K: Kaflagerd; nu: string; velja: (id: string) => void; loka: () => void }) {
  const [q, setQ] = useState(''), [st, setSt] = useState(''), r = useRef<HTMLDivElement>(null), l = useRef(loka); l.current = loka
  useEffect(() => {
    r.current?.focus({ preventScroll: true })
    const f = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.stopImmediatePropagation(); l.current() } }
    addEventListener('keydown', f, true); return () => removeEventListener('keydown', f, true)
  }, [])
  const [ALLIR, STADIR] = useMemo(() => { const A = [...K.listi.map(({ id, n, flokkur, lina, litur, leit, hvar }) => ({ id, n, flokkur: flokkur as string, lina, litur, leit, lif: hvar.stadir.flatMap((x) => x.lif ?? []) as string[] })), ...K.fyrstu].sort((a, b) => a.n.localeCompare(b.n, 'is')); return [A, K.fyrstu.length ? LIFFAERI : []] as const }, [K])
  const k = einfalt(q.trim()), lif = STADIR.find(([n]) => n === st)?.[1], S = ALLIR.filter((x) => (!k || einfalt(`${x.n} ${x.lina} ${x.leit ?? ''}`).includes(k)) && (!lif || x.lif?.some((y) => lif.includes(y))))
  return <div className="skapur sjukskra" ref={r} tabIndex={-1} role="dialog" aria-label={K.titill}>
    <div className="skaphaus"><h2>{K.titill}</h2><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Leita í skránni" aria-label="Leita í skránni" /><button type="button" onClick={loka}>Loka</button></div>
    <div className="sjuksia"><button type="button" className="adal" onClick={() => velja('hvad')}>Leikur: {K.leikur}</button>{K.aukasidur?.map((x) => <button key={x.id} type="button" onClick={() => velja(x.id)}>{x.n}</button>)}{STADIR.length > 0 && <div className="valkostir i-rod" role="group" aria-label="Veldu líffæri">{STADIR.map(([n]) => <button key={n} type="button" aria-pressed={st === n} onClick={() => setSt(st === n ? '' : n)}>{n}</button>)}</div>}{K.efst}</div>
    <div className="hillur">{K.flokkar.map(([f, n]) => { const L = S.filter((x) => x.flokkur === f); return L.length > 0 && <section key={f}><h3>{n}</h3><ul>{L.map((x) => <li key={x.id}><button type="button" aria-pressed={x.id === nu} onPointerEnter={() => forhlada(x.id)} onClick={() => velja(x.id)}><i style={{ background: x.litur }} /><b>{x.n}</b><span>{x.lina}</span></button></li>)}</ul></section> })}
      {S.length === 0 && <p>Ekkert fannst.</p>}</div>
    <Mal className="smatt">{K.nedst}</Mal>
  </div>
}
