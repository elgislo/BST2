import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Mal } from '../components/Mal'

const einfalt = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/þ/g, 'th').replace(/ð/g, 'd').replace(/æ/g, 'ae')
const LIFFAERI: [string, string[]][] = [['Heili', ['heili', 'undirstuka']], ['Hjarta', ['hjarta', 'osaed']], ['Lungu', ['lungu', 'berkjur']], ['Bris', ['bris']], ['Nýru', ['nyru']], ['Lifur', ['lifur']], ['Magi', ['magi']], ['Augu', ['augu']]]
/** Eitt efni á hillu. lif eru líffærin sem það snertir, ef velja má eftir líffæri. */
export interface Hilluefni { id: string; n: string; lina: string; litur: string; leit?: string; flokkur: string; lif?: string[] }

/** Allt í skránni, flokkað, með leit og vali eftir líffæri. Síðasta skrefið í yfirliti kaflans. */
export function Skapur({ titill, listi, flokkar, liffaeri = false, nu, velja, forhlada, efst, nedst }: {
  titill: string; listi: Hilluefni[]; flokkar: readonly (readonly [string, string])[]; liffaeri?: boolean; nu: string; velja: (id: string) => void; /** Sækir senur efnisins áður en smellt er. */ forhlada: (id: string) => void
  /** Takkar ofan við hillurnar. */ efst?: ReactNode; nedst?: ReactNode
}) {
  const [q, setQ] = useState(''), [st, setSt] = useState(''), r = useRef<HTMLDivElement>(null)
  useEffect(() => { r.current?.focus({ preventScroll: true }) }, [])
  const ALLIR = [...listi].sort((a, b) => a.n.localeCompare(b.n, 'is')), STADIR = liffaeri ? LIFFAERI : []
  const k = einfalt(q.trim()), lif = STADIR.find(([n]) => n === st)?.[1], S = ALLIR.filter((x) => (!k || einfalt(`${x.n} ${x.lina} ${x.leit ?? ''}`).includes(k)) && (!lif || x.lif?.some((y) => lif.includes(y))))
  return <div className="skapur sjukskra iskrefi" ref={r} tabIndex={-1} role="region" aria-label={titill}>
    <div className="sjuksia"><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Leita" aria-label={`Leita í ${titill.toLowerCase()}`} />{efst}{STADIR.length > 0 && <div className="valkostir i-rod" role="group" aria-label="Veldu líffæri">{STADIR.map(([n]) => <button key={n} type="button" aria-pressed={st === n} onClick={() => setSt(st === n ? '' : n)}>{n}</button>)}</div>}</div>
    <div className="hillur">{flokkar.map(([f, n]) => { const L = S.filter((x) => x.flokkur === f); return L.length > 0 && <section key={f}><h3>{n}</h3><ul>{L.map((x) => <li key={x.id}><button type="button" aria-pressed={x.id === nu} onPointerEnter={() => forhlada(x.id)} onClick={() => velja(x.id)}><i style={{ background: x.litur }} /><b>{x.n}</b><span>{x.lina}</span></button></li>)}</ul></section> })}
      {S.length === 0 && <p>Ekkert fannst.</p>}</div>
    {nedst && <Mal className="smatt">{nedst}</Mal>}
  </div>
}
