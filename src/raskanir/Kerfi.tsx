import './raskanir.css'
import { lazy, Suspense, useMemo, useState } from 'react'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { Vissumerki } from '../components/Vissumerki'
import type { Aukaeigindi } from '../sjukdomar/Skrarkafli'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { HORN } from './horn'
import { KERFI, tengdar } from './kerfaskra'

const Sena = lazy(async () => ({ default: (await import('./vefir/kerfi')).Kerfin }))
/** Eitt kerfi í heilanum og allar raskanir sem það kemur við sögu í. */
export function Kerfasida({ opna, skapur, ...R }: Aukaeigindi) {
  const [id, setId] = useState(KERFI[0].id), [val, setVal] = useState<string | null>(null), k = KERFI.find((x) => x.id === id)!, T = useMemo(() => tengdar(k), [k]), v = T.find((x) => x.s.id === val)
  const kulur = useMemo(() => T.map(({ s, t }) => ({ id: s.id, n: s.n, litur: s.litur, vissa: t.vissa })), [T])
  const rod = (n: string, L: typeof KERFI) => <div className="valkostir i-rod" role="group" aria-label={n}>{L.map((x) => <button key={x.id} type="button" aria-pressed={x.id === id} onClick={() => { setId(x.id); setVal(null) }}>{x.n}</button>)}</div>
  return <Leiksvid {...R} lykill={`${id}${val}`} blad={<>
    {rod('Staðir í heila', KERFI.filter((x) => x.stad))}{rod('Boðefni og hormón', KERFI.filter((x) => x.ord))}
    <div aria-live="polite">{v ? <><p className="stodvanumer">{k.n} · {v.s.n}</p>{v.t.vissa && <Vissumerki v={v.t.vissa} />}<h2>{v.t.h}</h2><Mal>{v.t.x} <H b={v.t.b} r={v.t.r} /></Mal>{v.an && <Mal className="smatt">Án einkenna: {v.an.x} <H b={v.an.b} r={v.an.r} /></Mal>}</>
      : <><h2>{k.h}</h2><Mal>{k.x} <H b={k.b} r={k.r} /></Mal><p className="talning">Kemur við sögu í {T.length} röskunum í skránni. Smelltu á kúlu.</p></>}</div>
    {v && <div className="takkar"><button type="button" onClick={() => setVal(null)}>Til baka</button><button type="button" className="adal" onClick={() => opna(v.s.id)}>Opna röskunina</button></div>}
    <div className="valkostir i-rod" role="group" aria-label="Raskanir">{T.map(({ s }) => <button key={s.id} type="button" aria-pressed={s.id === val} onClick={() => setVal(s.id === val ? null : s.id)}><i className="depill" style={{ background: s.litur }} />{s.n}</button>)}</div>
    <Mal className="smatt">Stærri kúla þýðir að tengslin eru betur staðfest. Ekkert eitt svæði eða boðefni veldur röskun.</Mal></>}>
    <Strigi horn={HORN} hlidrun={0.1} ljomi={0.35} lysing={`Þrívíddarmynd: ${k.n} og raskanirnar sem kerfið tengist`}><Suspense fallback={null}><Sena key={id} litur={k.litur} net={k.net ?? []} leidir={k.leidir ?? []} p={k.p} n={k.n} kulur={kulur} valin={val} velja={(x) => setVal(x === val ? null : x)} /></Suspense></Strigi>
    <p className="heimildarlina">Fræðsla, ekki læknisráð.</p>{skapur}
  </Leiksvid>
}
