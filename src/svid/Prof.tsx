import { useEffect, useMemo, useRef, useState } from 'react'
import { H } from '../components/Smatt'

/** Spurning þar sem fyrsti kosturinn í o er réttur. */
export interface Spurn { q: string; o: string[]; x: string; b?: string; r?: string[] }
const stokka = <T,>(a: T[]) => a.map((x) => [Math.random(), x] as const).sort((a, b) => a[0] - b[0]).map((x) => x[1])

/** Spurningaröð í hliðarblaði. Rangar spurningar koma aftur í lokin þar til allt er rétt. */
export function Prof({ spurningar, onStada }: { spurningar: Spurn[]; onStada?: (i: number, svarad: boolean, rett: boolean) => void }) {
  const [umf, setUmf] = useState(0)
  const [rod, setRod] = useState(() => stokka(spurningar.map((_, i) => i))), [n, setN] = useState(0), [svar, setSvar] = useState(''), [rett, setRett] = useState(0), [lota, setLota] = useState({ nu: 0, best: 0 })
  const i = rod[n], s = i === undefined ? null : spurningar[i]
  const kostir = useMemo(() => (s ? stokka(s.o) : []), [i, n, umf])
  useEffect(() => { if (i !== undefined) onStada?.(i, false, false) }, [i, n])
  // Á síma kemst skýringin ekki alltaf fyrir. Blaðið rennur því niður að henni og aftur upp við næstu spurningu.
  const efst = useRef<HTMLParagraphElement>(null)
  useEffect(() => { const b = efst.current?.closest('.blad'); b?.scrollTo({ top: svar ? b.scrollHeight : 0, behavior: 'smooth' }) }, [svar, n])
  if (!s) return <><h2>{rett} af {spurningar.length} rétt í fyrstu tilraun</h2><p className="meginmal">Lengsta röð réttra svara: {lota.best}.</p><div className="takkar"><button type="button" className="adal" onClick={() => { setRod(stokka(spurningar.map((_, k) => k))); setN(0); setRett(0); setLota({ nu: 0, best: 0 }); setUmf(umf + 1) }}>Aftur</button></div></>
  const svara = (x: string) => {
    if (svar) return
    const ok = x === s.o[0], nu = ok ? lota.nu + 1 : 0
    setSvar(x); setLota({ nu, best: Math.max(nu, lota.best) }); onStada?.(i, true, ok)
    if (ok && n < spurningar.length) setRett(rett + 1)
    if (!ok) setRod([...rod, i])
  }
  return (
    <><p ref={efst} className="talning">{n < spurningar.length ? `${n + 1} / ${spurningar.length}` : `Upprifjun, ${rod.length - n} eftir`}{lota.nu > 1 ? `, ${lota.nu} rétt í röð` : ''}</p><h2>{s.q}</h2>
      <div className="valkostir">{kostir.map((x) => <button key={x} type="button" className={svar ? (x === s.o[0] ? 'svar-rett' : x === svar ? 'svar-rangt' : 'dauft') : ''} onClick={() => svara(x)}>{x}</button>)}</div>
      {svar && <div aria-live="polite"><p className={`domur ${svar === s.o[0] ? 'rett' : 'rangt'}`}>{svar === s.o[0] ? 'Rétt' : 'Ekki rétt. Spurningin kemur aftur.'}</p><p className="meginmal">{s.x} <H b={s.b} r={s.r} /></p></div>}
      {svar && <div className="takkar"><button type="button" className="adal" onClick={() => { setSvar(''); setN(n + 1) }}>Næsta</button></div>}</>
  )
}
