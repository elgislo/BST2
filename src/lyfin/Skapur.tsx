import { useEffect, useRef, useState } from 'react'
import { LEITARORD, SKAPURINN, STAFROF, type Hilla } from './flokkun'
import type { Lyfjagogn } from './gerd'
import { forhlada } from './sena'
import { LYFIN } from './skra'
import { Mal } from '../components/Mal'

const einfalt = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/þ/g, 'th').replace(/ð/g, 'd').replace(/æ/g, 'ae')
const VAL: [string, string, number][] = [['oll', 'Allir flokkar', LYFIN.length], ['stafrof', 'A til Ö', LYFIN.length], ...SKAPURINN.map((f): [string, string, number] => [f.id, f.n, f.fjoldi])]
/** Flokkurinn sem var síðast opinn, svo skápurinn opnist á sama stað þegar næsta lyf er valið. */
let sidast = 'oll'

/** Fæstar stafabreytingar milli orða, svo „wellbrútín“ finni Wellbutrin. */
const munur = (a: string, b: string) => { let r = Array.from({ length: b.length + 1 }, (_, j) => j); for (let i = 1; i <= a.length; i++) { const n = [i]; for (let j = 1; j <= b.length; j++) n[j] = Math.min(r[j] + 1, n[j - 1] + 1, r[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); r = n } return r[b.length] }
const leita = (k: string) => {
  const beint = LYFIN.filter((x) => einfalt(LEITARORD[x.id]).includes(k)); if (beint.length || k.length < 5) return beint
  const nofn = LYFIN.map((x) => [x, Math.min(...[x.n, x.efni, ...(x.serheiti ?? []), ...(x.systur?.[0] ?? [])].flatMap((n) => einfalt(n).split(/[^a-z0-9þæöðø]+/)).filter((n) => n.length > 3).map((n) => munur(k, n)))] as const), m = Math.min(...nofn.map((n) => n[1]))
  return m <= (k.length < 8 ? 1 : 2) ? nofn.filter((n) => n[1] === m).map((n) => n[0]) : []
}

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
  const k = einfalt(q.trim()), S = k ? leita(k) : [], flokkur = SKAPURINN.find((f) => f.id === val)
  const veljaFlokk = (id: string) => { sidast = id; setVal(id); setQ('') }

  /** Ef leitað var að lyfi í sama flokki stendur það nafn undir, svo sjáist af hverju lyfið kom upp. */
  const undir = (x: Lyfjagogn) => { const s = k ? x.systur?.[0].find((n) => einfalt(n).includes(k)) : undefined; return s ? `Sami flokkur og ${s}` : [...(x.efni !== x.n ? [x.efni] : []), ...(x.serheiti ?? [])].join(', ') }
  /** stutt: aðeins nafn og efni, því fyrirsögnin segir við hverju lyfið er. */
  const listi = (L: Lyfjagogn[], stutt: boolean) => <ul>{L.map((x) => <li key={x.n}><button type="button" className={stutt ? 'stutt' : undefined} aria-pressed={x.id === nu} onPointerEnter={() => forhlada(x.id)} onClick={() => velja(x.id)}><i style={{ background: x.litur }} /><b>{x.n}</b>{stutt ? undir(x) && <span>{undir(x)}</span> : <span>{x.lina}{undir(x) && ` · ${undir(x)}`}</span>}</button></li>)}</ul>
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
    <Mal className="smatt">Sum lyf eru í fleiri en einum flokki. Þetta er fræðsla um hvað lyfin gera í líkamanum, ekki læknisráð.</Mal>
  </div>
}
