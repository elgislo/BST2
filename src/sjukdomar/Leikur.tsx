import { useMemo, useState } from 'react'
import type { Sjukdomur } from './gerd'
import { SJUKDOMAR } from './skra'

const stokka = <T,>(a: T[]) => a.map((x) => [Math.random(), x] as const).sort((a, b) => a[0] - b[0]).map((x) => x[1])
/** Vísbendingar birtast ein af annarri. Færri vísbendingar gefa fleiri stig. */
export function Leikur({ onSvar, opna }: { onSvar: (s: Sjukdomur | null) => void; opna: (id: string) => void }) {
  const [rod, setRod] = useState(() => stokka(SJUKDOMAR)), [n, setN] = useState(0), [v, setV] = useState(1), [rangt, setRangt] = useState<string[]>([]), [lokid, setLokid] = useState(false), [stig, setStig] = useState(0)
  const s = rod[n], fj = s?.visb.length ?? 0
  const kostir = useMemo(() => { if (!s) return []; const skyldir = stokka(SJUKDOMAR.filter((x) => x !== s && x.flokkur === s.flokkur)), adrir = stokka(SJUKDOMAR.filter((x) => x !== s && x.flokkur !== s.flokkur)); return stokka([s, ...[...skyldir, ...adrir].slice(0, 3)]) }, [s])
  if (!s) return <><h2>{stig} stig af {SJUKDOMAR.length * 4}</h2><p className="meginmal">Flest stig fást fyrir að þekkja sjúkdóminn á fyrstu vísbendingunni.</p><div className="takkar"><button type="button" className="adal" onClick={() => { setRod(stokka(SJUKDOMAR)); setN(0); setV(1); setRangt([]); setLokid(false); setStig(0) }}>Aftur</button></div></>
  const faest = Math.max(0, 5 - v - rangt.length)
  const svara = (x: Sjukdomur) => { if (lokid || rangt.includes(x.id)) return; if (x === s) { setLokid(true); setStig(stig + faest); onSvar(s) } else { setRangt([...rangt, x.id]); setV(Math.min(fj, v + 1)) } }
  return <><p className="talning">{n + 1} / {rod.length}, {stig} stig</p><h2>{lokid ? s.n : 'Hvað er að?'}</h2>
    <ol className="kedja" aria-live="polite">{s.visb.slice(0, lokid ? fj : v).map((x) => <li key={x}>{x}</li>)}</ol>
    {!lokid && v < fj && <div className="takkar"><button type="button" onClick={() => setV(v + 1)}>Fá aðra vísbendingu</button></div>}
    <div className="valkostir">{kostir.map((x) => <button key={x.id} type="button" className={lokid && x === s ? 'svar-rett' : rangt.includes(x.id) ? 'svar-rangt' : lokid ? 'dauft' : ''} onClick={() => svara(x)}>{x.n}</button>)}</div>
    {lokid ? <><p className="domur rett">Rétt, {faest} stig</p><div className="takkar"><button type="button" className="adal" onClick={() => { setN(n + 1); setV(1); setRangt([]); setLokid(false); onSvar(null) }}>Næsti</button><button type="button" onClick={() => opna(s.id)}>Skoða sjúkdóminn</button></div></> : <p className="smatt">Tilbúin dæmi úr kennsluefninu. Alvöru greining er gerð af lækni.</p>}</>
}
