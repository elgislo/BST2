import './raskanir.css'
import { lazy, Suspense, useMemo, useState } from 'react'
import { H } from '../components/Smatt'
import { HJALP, type Aukaeigindi } from '../sjukdomar/Skrarkafli'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { HORN } from './horn'
import { RASKANIR } from './skra'
import { SOGUR } from './sogur'

const Sena = lazy(async () => ({ default: (await import('./vefir/tilfelli')).Tilfellasena })), LITIR = ['#ffb347', '#7fd8d0', '#c98aff', '#ff7f9a']
const stokka = <T,>(a: T[]) => a.map((x) => [Math.random(), x] as const).sort((a, b) => a[0] - b[0]).map((x) => x[1])
/** Saga, fjórar vísbendingar og þrjár líkar raskanir. Rangt svar sýnir af hverju það passar ekki og gefur næstu vísbendingu. */
export function Tilfelli({ opna, skapur, ...R }: Aukaeigindi) {
  const [rod, setRod] = useState(() => stokka(SOGUR)), [n, setN] = useState(0), [synd, setSynd] = useState(1), [rangt, setRangt] = useState<number[]>([]), [lokid, setLokid] = useState(false), [fyrsta, setFyrsta] = useState(0)
  const s = rod[Math.min(n, rod.length - 1)], buid = n >= rod.length, kostir = useMemo(() => stokka([0, 1, 2]), [s]), nafn = (k: number) => s.k[k].n ?? RASKANIR.find((x) => x.id === s.k[k].id)!.n, fj = s.v.length
  const ror = kostir.map((k) => ({ n: nafn(k), fallid: lokid || rangt.includes(k), rett: k === 0 })), v = useMemo(() => s.v.map((q) => kostir.flatMap((k, j) => q.a.includes(k) ? [j] : [])), [s, kostir])
  const svara = (k: number) => { if (lokid || rangt.includes(k)) return; if (k) { setRangt([...rangt, k]); setSynd(Math.min(fj, synd + 1)) } else { setLokid(true); if (!rangt.length) setFyrsta(fyrsta + 1) } }
  const nyr = (i: number) => { setN(i); setSynd(1); setRangt([]); setLokid(false) }, sidast = rangt.at(-1)
  return <Leiksvid {...R} lykill={`${n}${lokid}`} blad={buid ? <><h2>{fyrsta} af {rod.length} í fyrstu tilraun</h2><p className="meginmal">Erfiðustu tilfellin eru þau þar sem tíminn einn greinir á milli.</p><div className="takkar"><button type="button" className="adal" onClick={() => { setRod(stokka(SOGUR)); setFyrsta(0); nyr(0) }}>Aftur</button></div></> : <>
    <p className="talning">Tilfelli {n + 1} af {rod.length}</p><h2>{s.saga}</h2>
    <ol className="visbendingar" aria-live="polite">{s.v.slice(0, lokid ? fj : synd).map((q, i) => <li key={q.x}><i className="depill" style={{ background: LITIR[i] }} /><span>{q.x}</span></li>)}</ol>
    {!lokid && synd < fj && <div className="takkar"><button type="button" onClick={() => setSynd(synd + 1)}>Fá aðra vísbendingu</button></div>}
    <div className="valkostir">{kostir.map((k) => <button key={k} type="button" className={lokid && !k ? 'svar-rett' : rangt.includes(k) ? 'svar-rangt' : lokid ? 'dauft' : ''} onClick={() => svara(k)}>{nafn(k)}</button>)}</div>
    <div aria-live="polite">{lokid ? <><p className="domur rett">Rétt. {rangt.length ? '' : 'Í fyrstu tilraun.'}</p>{s.k.slice(1).map((k, i) => <p key={k.id} className="meginmal"><b>{nafn(i + 1)}?</b> {k.ekki}</p>)}<p className="smatt"><H b={s.b} r={s.r} /></p></> : sidast !== undefined && <><p className="domur rangt">Ekki líklegast.</p><p className="meginmal">{s.k[sidast].ekki}</p></>}</div>
    {lokid && <div className="takkar"><button type="button" className="adal" onClick={() => nyr(n + 1)}>{n + 1 < rod.length ? 'Næsta tilfelli' : 'Sjá niðurstöðu'}</button><button type="button" onClick={() => opna(s.k[0].id)}>Skoða röskunina</button></div>}
    <p className="smatt">Kúlurnar sýna á hvað hver vísbending bendir. Sögurnar eru tilbúnar. Fagfólk greinir í viðtali, ekki eftir fjórum setningum. {HJALP.lidan}</p></>}>
    <Strigi horn={HORN} hlidrun={0.1} ljomi={0.35} lysing="Þrívíddarmynd: þrjú glerrör, eitt fyrir hverja röskun, og kúla fyrir hverja vísbendingu"><Suspense fallback={null}><Sena key={s.id} ror={ror} v={v} synd={lokid ? fj : synd} fokus={!lokid} /></Suspense></Strigi>
    <p className="heimildarlina">Fræðsla, ekki læknisráð.</p>{skapur}
  </Leiksvid>
}
