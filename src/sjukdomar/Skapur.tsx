import { useEffect, useRef, useState } from 'react'
import { FLOKKAR } from './gerd'
import { forhlada } from './sena'
import { FYRSTU, SJUKDOMAR } from './skra'

const einfalt = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/þ/g, 'th').replace(/ð/g, 'd').replace(/æ/g, 'ae')
const STADIR: [string, string[]][] = [['Heili', ['heili', 'undirstuka']], ['Hjarta', ['hjarta', 'osaed']], ['Lungu', ['lungu', 'berkjur']], ['Bris', ['bris']], ['Nýru', ['nyru']], ['Lifur', ['lifur']], ['Magi', ['magi']], ['Augu', ['augu']]]
const LIF: Record<string, string[]> = { ...Object.fromEntries(SJUKDOMAR.map((s) => [s.id, s.hvar.stadir.flatMap((x) => x.lif ?? [])])), lunga: ['lungu'], covid: ['lungu'], ofnaemi: ['lungu'] }
const ALLIR = [...SJUKDOMAR.map(({ id, n, flokkur, lina, litur, leit }) => ({ id, n, flokkur, lina, litur, leit })), ...FYRSTU].sort((a, b) => a.n.localeCompare(b.n, 'is'))
/** Allt í skránni, flokkað, með leit og vali eftir líffæri. */
export function Skapur({ nu, velja, loka }: { nu: string; velja: (id: string) => void; loka: () => void }) {
  const [q, setQ] = useState(''), [st, setSt] = useState(''), r = useRef<HTMLDivElement>(null), l = useRef(loka); l.current = loka
  useEffect(() => {
    r.current?.focus({ preventScroll: true })
    const f = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.stopImmediatePropagation(); l.current() } }
    addEventListener('keydown', f, true); return () => removeEventListener('keydown', f, true)
  }, [])
  const k = einfalt(q.trim()), lif = STADIR.find(([n]) => n === st)?.[1], S = ALLIR.filter((x) => (!k || einfalt(`${x.n} ${x.lina} ${x.leit ?? ''}`).includes(k)) && (!lif || LIF[x.id]?.some((y) => lif.includes(y))))
  return <div className="skapur sjukskra" ref={r} tabIndex={-1} role="dialog" aria-label="Sjúkdómar og raskanir">
    <div className="skaphaus"><h2>Sjúkdómar og raskanir</h2><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Leita í skránni" aria-label="Leita í skránni" /><button type="button" onClick={loka}>Loka</button></div>
    <div className="sjuksia"><button type="button" className="adal" onClick={() => velja('hvad')}>Leikur: Hvað er að?</button><div className="valkostir i-rod" role="group" aria-label="Veldu líffæri">{STADIR.map(([n]) => <button key={n} type="button" aria-pressed={st === n} onClick={() => setSt(st === n ? '' : n)}>{n}</button>)}</div></div>
    <div className="hillur">{FLOKKAR.map(([f, n]) => { const L = S.filter((x) => x.flokkur === f); return L.length > 0 && <section key={f}><h3>{n}</h3><ul>{L.map((x) => <li key={x.id}><button type="button" aria-pressed={x.id === nu} onPointerEnter={() => forhlada(x.id)} onClick={() => velja(x.id)}><i style={{ background: x.litur }} /><b>{x.n}</b><span>{x.lina}</span></button></li>)}</ul></section> })}
      {S.length === 0 && <p>Ekkert fannst.</p>}</div>
    <p className="smatt">Lýst er hvað gerist í líkamanum. Þetta er fræðsla en ekki greining á eigin einkennum. ADHD og taugafjölbreytileiki eru í kaflanum <a href="#/heilkenni">Heilkenni</a>.</p>
  </div>
}
