import './raskanir.css'
import { lazy, Suspense, useState } from 'react'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import type { Aukaeigindi } from '../sjukdomar/Skrarkafli'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { HORN } from './horn'
import { POR, type Hlid } from './por'
import { RASKANIR } from './skra'
import { HEILAPUNKTAR } from './vefir/sameiginlegt/heilastadir'

const Sena = lazy(async () => ({ default: (await import('./vefir/samanburdur')).Samanburdarsena }))
const rosk = (h: Hlid) => RASKANIR.find((x) => x.id === h.id)
/** Heilabilun er í öðrum kafla og staðirnir því taldir upp hér. */
const HEILABILUN = [{ id: 'dreki', n: 'Dreki' }, { id: 'framheili', n: 'Framheili' }]
const heiti = (h: Hlid) => h.n ?? rosk(h)?.n ?? '', stadir = (h: Hlid) => rosk(h)?.hvar.stadir.filter((x) => HEILAPUNKTAR[x.id]).map((x) => ({ id: x.id, n: x.n })) ?? HEILABILUN

/** Tvær eða þrjár raskanir hlið við hlið á sama tímaás. */
export function Samanburdur({ opna, skapur, ...R }: Aukaeigindi) {
  const [i, setI] = useState(0), [syna, setSyna] = useState<'olikt' | 'likt'>('olikt'), p = POR[i], A = p.hlidar.map((h) => ({ n: heiti(h), litur: h.litur, f: h.f, stadir: stadir(h) }))
  const sam = A[0].stadir.filter((x) => A.every((q) => q.stadir.some((y) => y.id === x.id)))
  const velja = (k: number) => { setI(k % POR.length); setSyna('olikt') }
  return <Leiksvid {...R} lykill={`${p.id}${syna}`} blad={<>
    <label className="parval"><span>Hvað á að bera saman?</span><select value={i} onChange={(e) => velja(+e.target.value)}>{POR.map((x, k) => <option key={x.id} value={k}>{x.n}</option>)}</select></label>
    <div className="takkar" role="group" aria-label="Sýna">{([['olikt', 'Hvað er ólíkt?'], ['likt', 'Hvað er líkt?']] as const).map(([k, t]) => <button key={k} type="button" aria-pressed={syna === k} onClick={() => setSyna(k)}>{t}</button>)}</div>
    {syna === 'olikt' ? <><h2>{p.h}</h2><Mal>{p.x} <H b={p.b} r={p.r} /></Mal>
      <dl className="bera">{p.q.map((q, k) => <div key={q}><dt>{q}</dt>{p.hlidar.map((h, j) => <dd key={j}><i style={{ background: h.litur }} /><span>{h.s[k]}</span></dd>)}</div>)}</dl></>
      : <><h2>Það sem ruglar</h2><Mal>{p.likt} <H b={p.bl} r={p.rl} /></Mal><Mal>{sam.length ? `Sömu staðir koma við sögu í heilanum: ${sam.map((x) => x.n.toLowerCase()).join(', ')}.` : 'Engir af stöðunum sem við sýnum í heilanum eru þeir sömu.'}</Mal></>}
    <Mal className="smatt">Línurnar sýna: {p.hvad.charAt(0).toLowerCase() + p.hvad.slice(1)}. Heilinn sýnir staði sem nefndir eru í skránni. Skýringarmynd, ekki mæling. Fólk getur verið með fleiri en eina röskun.</Mal>
    <div className="takkar"><button type="button" className="adal" onClick={() => velja(i + 1)}>Næsta par</button>{p.hlidar.filter((h, k) => p.hlidar.findIndex((y) => (y.id ?? y.slod) === (h.id ?? h.slod)) === k).map((h) => h.id ? <button key={h.id} type="button" onClick={() => opna(h.id!)}><i className="depill" style={{ background: h.litur }} />{rosk(h)?.n}</button> : <a key={h.slod} className="hnappur" href={`#/${h.slod}`}><i className="depill" style={{ background: h.litur }} />{h.n}</a>)}</div></>}>
    <Strigi horn={HORN} hlidrun={0.1} ljomi={0.35} lysing={`Þrívíddarmynd: ${A.map((x) => x.n).join(' og ')} bornar saman`}><Suspense fallback={null}><Sena key={p.id} A={A} syna={syna} bil={p.bil} /></Suspense></Strigi>
    <p className="heimildarlina">Fræðsla, ekki læknisráð.</p>{skapur}
  </Leiksvid>
}
