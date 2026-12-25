import { Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Ahrifakort, hornAhrifa } from '../lyfin/Ferdin'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'
import { VISSA, type Skref, type Vissa } from './gerd'
import './heilkenni.css'
import { forhlada, hlutur } from './sena'
import { Heilar } from './Senur'
import { HEILK, HEILKENNI } from './skra'

const HORN: Horn = { fra: [1, 0.8, 14], a: [0.45, 0, 0] }, SPURNINGAR = HEILKENNI.flatMap((s) => s.spurn), TOMT: Record<string, number> = {}
/** #/heilkenni er yfirlitið, #/heilkenni/<id> eitt heilkenni og #/heilkenni/prof. null: ekki í þessum kafla. */
const lesaSlod = () => { const [k, id = ''] = location.hash.replace(/^#\/?/, '').split('/'); return k !== 'heilkenni' ? null : id === 'prof' || Object.hasOwn(HEILK, id) ? id : 'yfirlit' }
/** Hve vel er þetta staðfest? Fjöldi fylltra punkta segir það sama og liturinn. */
export const Vissumerki = ({ v }: { v: Vissa }) => <p className={`vissa ${v}`}><span aria-hidden="true">{[0, 1, 2].map((i) => <i key={i} className={i < VISSA[v].k ? 'fullt' : ''} />)}</span>{VISSA[v].n}</p>
const BREYTT = 'Hvað breyttist?'

export default function Heilkenni({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState(() => lesaSlod() ?? 'yfirlit'), [i, setI] = useState(0), [v, setV] = useState(0), [l, setL] = useState<number[]>([]), [st, setSt] = useState<string | null>(null), [nu, setNu] = useState(false), nuna = useRef(ham)
  const fara = (n: number) => { setI(n); setV(0); setL([]); setSt(null); setNu(false) }
  const byrja = (id: string) => { nuna.current = id; setHam(id); fara(0) }
  useEffect(() => {
    const f = () => { const id = lesaSlod(); if (id !== null && id !== nuna.current) byrja(id) }
    addEventListener('hashchange', f); return () => removeEventListener('hashchange', f)
  }, [])
  useEffect(() => forhlada(ham), [ham])
  const s = HEILK[ham], SK: (Skref | null)[] = s ? [...s.skref, ...(s.breytt?.length ? [null] : [])] : [], q = SK[i], heiti = (n: number) => SK[n]?.t ?? BREYTT
  const val = (K: { n: string }[], nr: number, velja: (n: number) => void) => <div className="valkostir i-rod">{K.map((x, n) => <button key={x.n} type="button" aria-pressed={n === nr} onClick={() => velja(n)}>{x.n}</button>)}</div>
  let blad: ReactNode, sena: ReactNode, horn = q?.horn ?? HORN
  if (!s) { blad = <Prof spurningar={SPURNINGAR} />; sena = <Heilar v={1} l={[]} p={TOMT} /> }
  else if (!q) {
    const B = s.breytt!, b = B[v]
    sena = <Heilar key={`${ham}b`} v={nu ? 1 : 0} l={[]} p={TOMT} />
    blad = <><h2>{BREYTT}</h2><Mal>Þekkingin breytist hratt. Veldu atriði og sjáðu hvað rannsóknir segja nú.</Mal>{val(B, v, (n) => { setV(n); setNu(false) })}
      <Mal key={v} sem="div"><dl className="breytt"><dt>Áður haldið</dt><dd>{b.adur}</dd>{nu && <><dt>Nú</dt><dd aria-live="polite">{b.nu} <H b={b.b} r={b.r} /></dd></>}</dl></Mal>
      {nu ? <Vissumerki v={b.vissa} /> : <div className="takkar"><button type="button" className="adal" onClick={() => setNu(true)}>Hvað segja rannsóknir nú?</button></div>}</>
  } else {
    const K = q.kostir, k = K?.[v], a = q.stadir?.find((x) => x.id === st), p = q.stilling ?? TOMT, vissa = k?.vissa ?? q.vissa, L = q.leikur ? hlutur(ham, q.leikur) : null
    if (q.stadir) { horn = hornAhrifa(ham, st); sena = <Ahrifakort key={ham} lyf={ham} medLyfi kyrrt valid={st} onVelja={setSt} /> }
    else { const S = hlutur(ham, q.sena!); sena = <S key={ham + q.sena + i} v={v} l={l} p={p} /> }
    const t = a?.med ?? q
    blad = <>{vissa && <Vissumerki v={vissa} />}<h2>{t.h}</h2><Mal>{t.x} <H b={t.b} r={t.r} /></Mal>
      {q.stadir && <div className="valkostir i-rod">{q.stadir.map((x) => <button key={x.id} type="button" aria-pressed={x.id === st} onClick={() => setSt(x.id === st ? null : x.id)}>{x.n}</button>)}</div>}
      {K && (q.sledi ? <label className="styrkur"><span>{k!.n}</span><input type="range" min={0} max={K.length - 1} step={1} value={v} onChange={(e) => setV(+e.target.value)} aria-label={q.sledi} aria-valuetext={k!.n} /></label> : val(K, v, setV))}
      {k && <div aria-live="polite"><Mal>{k.h && <b>{k.h}. </b>}{k.x} <H b={k.b} r={k.r} /></Mal></div>}
      {L && <Suspense fallback={null}><L v={v} l={l} setjaL={setL} p={p} /></Suspense>}
      {q.lykill && <ul className="lykill i-rod">{q.lykill.map(([c, n]) => <li key={n}><i style={{ background: c }} />{n}</li>)}</ul>}
      {q.hlekkir && <p className="smatt">{q.hlekkir.map(([til, n], j) => <span key={til}>{j > 0 && ' · '}<a href={til}>{n}</a></span>)}</p>}{q.smatt && <Mal className="smatt">{q.smatt}</Mal>}</>
  }
  if (s) {
    const j = HEILKENNI.indexOf(s), naest = HEILKENNI[j + 1]
    blad = <>{blad}<div className="takkar afram">{i > 0 && <button type="button" onClick={() => fara(i - 1)}>Til baka</button>}{i < SK.length - 1 ? <button type="button" className="adal" onClick={() => fara(i + 1)}>Áfram: {heiti(i + 1)}</button> : <button type="button" className="adal" onClick={() => { location.hash = `/heilkenni/${naest?.id ?? 'prof'}` }}>{naest ? `Áfram: ${naest.n}` : 'Prófa mig'}</button>}</div></>
  }
  return (
    <Leiksvid titill="Heilkenni" heim={heim} ham={ham} hamir={[...HEILKENNI.map((x) => [x.id, x.n] as [string, string]), ['prof', 'Prófa mig']]} onHam={(h) => { location.hash = `/heilkenni/${h}` }} lykill={`${ham}${i}${st}${nu}`} blad={blad}
      nidri={s && <ol className="leidarkort">{SK.map((_, n) => <li key={n} className={n < i ? 'rautt' : 'skipti'}><button type="button" aria-pressed={n === i} onClick={() => fara(n)}>{heiti(n)}</button></li>)}</ol>}>
      <Strigi horn={horn} hlidrun={0.1} ljomi={0.35} lysing={s ? `Þrívíddarmynd: ${s.n}, ${heiti(i).toLowerCase()}` : 'Þrívíddarmynd af mörgum heilum'}><Suspense fallback={null}>{sena}</Suspense></Strigi>
      <p className="heimildarlina">Fræðsla, ekki greining.</p>
    </Leiksvid>
  )
}
