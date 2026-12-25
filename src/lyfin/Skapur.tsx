import { useEffect, useRef, useState } from 'react'
import { LEITARORD, SKAPURINN, STAFROF, type Hilla } from './flokkun'
import type { Lyfjagogn } from './gerd'
import { forhlada } from './sena'
import { LYFIN } from './skra'

const einfalt = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/þ/g, 'th').replace(/ð/g, 'd').replace(/æ/g, 'ae')
const VAL: [string, string, number][] = [['oll', 'Allir flokkar', LYFIN.length], ['stafrof', 'A til Ö', LYFIN.length], ...SKAPURINN.map((f): [string, string, number] => [f.id, f.n, f.fjoldi])]
/** Flokkurinn sem var síðast opinn, svo skápurinn opnist á sama stað þegar næsta lyf er valið. */
let sidast = 'oll'

/** Lyfjaskápurinn: flokkarnir til hliðar, lyfin á hillum eftir notkun, og leit í öllu. */
export function Skapur({ nu, velja, loka }: { nu: string; velja: (id: string) => void; loka: () => void }) {
  const [q, setQ] = useState(''), [val, setVal] = useState(sidast), r = useRef<HTMLDivElement>(null), h = useRef<HTMLDivElement>(null), l = useRef(loka); l.current = loka
  useEffect(() => {
    r.current?.focus({ preventScroll: true })
    const f = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.stopImmediatePropagation(); l.current() } }
    addEventListener('keydown', f, true); return () => removeEventListener('keydown', f, true)
  }, [])
  useEffect(() => { h.current?.scrollTo({ top: 0 }) }, [val, q])
  useEffect(() => { r.current?.querySelector('.flokkaval [aria-pressed="true"]')?.scrollIntoView({ block: 'nearest', inline: 'center' }) }, [val])
  const k = einfalt(q.trim()), S = k ? LYFIN.filter((x) => einfalt(LEITARORD[x.id]).includes(k)) : [], flokkur = SKAPURINN.find((f) => f.id === val)
  const veljaFlokk = (id: string) => { sidast = id; setVal(id); setQ('') }

  /** stutt: aðeins nafn og efni, því fyrirsögnin segir við hverju lyfið er. */
  const listi = (L: Lyfjagogn[], stutt: boolean) => <ul>{L.map((x) => <li key={x.id}><button type="button" className={stutt ? 'stutt' : undefined} aria-pressed={x.id === nu} onPointerEnter={() => forhlada(x.id)} onClick={() => velja(x.id)}><i style={{ background: x.litur }} /><b>{x.n}</b>{stutt ? x.efni !== x.n && <span>{x.efni}</span> : <span>{x.lina}{x.efni !== x.n && ` · ${x.efni}`}</span>}</button></li>)}</ul>
  const hillur = (H: Hilla[], stutt: boolean) => H.map((x) => <section key={x.n}><h4>{x.n}</h4>{listi(x.lyf, stutt)}</section>)

  return <div className="skapur lyfjaskapur" ref={r} tabIndex={-1} role="dialog" aria-label="Öll lyf">
    <div className="skaphaus"><h2>Veldu lyf</h2><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Nafn, efni eða notkun" aria-label="Leita að lyfi eftir nafni, efni eða notkun" /><button type="button" onClick={loka}>Loka</button></div>
    <div className="valkostir i-rod flokkaval" role="group" aria-label="Veldu flokk">{VAL.map(([id, n, fj]) => <button key={id} type="button" aria-pressed={!k && val === id} onClick={() => veljaFlokk(id)}>{n}<small>{fj}</small></button>)}</div>
    <div className="hillusvid" ref={h}>
      {k ? <><h3 aria-live="polite">{S.length ? `${S.length} lyf` : 'Ekkert lyf fannst'}</h3><div className="hillur rod">{listi(S, false)}</div></>
        : flokkur ? <><h3>{flokkur.n}</h3><div className="hillur">{hillur(flokkur.hillur, false)}</div></>
          : val === 'stafrof' ? <><h3>A til Ö</h3><div className="hillur">{hillur(STAFROF, true)}</div></>
            : SKAPURINN.map((f) => <div key={f.id} className="flokkabalkur"><h3>{f.n}</h3><div className="hillur">{hillur(f.hillur, true)}</div></div>)}
    </div>
    <p className="smatt">Sum lyf eru í fleiri en einum flokki. Þetta er fræðsla um hvað lyfin gera í líkamanum, ekki læknisráð.</p>
  </div>
}
