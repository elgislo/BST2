/** Flipinn Hvar gerist það? Lýst er því sem gerist og þú smellir á hlutann sem sér um það. Spurningarnar eru í hlutar.ts.
 * Heilinn sjálfur er sá sami og í Líffærinu. Nöfnin sjást ekki fyrr en svarað er, nema beðið sé um vísbendingu. */
import { Suspense, useEffect, useMemo, useState } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Heilinn } from '../heili/Senur'
import type { Rammi } from '../lifur/efni'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { HORN_HEILI, HORN_MIDJA, HORN_SUNDUR } from './Liffaerid'
import { LEIKUR, NOFN_HLUTA as nofn } from './hlutar'

const sam = <T,>(a: T[]) => [...a].map((x) => [Math.random(), x] as const).sort((a, b) => a[0] - b[0]).map((x) => x[1])

export default function Leikur({ ramma }: { ramma: Rammi }) {
  const [rod, setRod] = useState(() => sam(LEIKUR)), [li, setLi] = useState(0), [rangt, setRangt] = useState<string | null>(null), [rett, setRett] = useState(false), [villur, setVillur] = useState(0), [visb, setVisb] = useState(false)
  const L = rod[li], velja = (n: string) => { if (rett || !L) return; if (L.s.includes(n)) { setRett(true); setRangt(null) } else { setRangt(n); setVillur(villur + 1) } }
  const kostir = useMemo(() => (L ? sam([L.s[0], ...sam([...new Set(LEIKUR.filter((x) => x.syn === L.syn).map((x) => x.s[0]))].filter((x) => !L.s.includes(x))).slice(0, 2)]) : []), [L])
  useEffect(() => { setVisb(false) }, [li, rod])
  const blad = !L ? <><h2>Þú fannst allt</h2><Mal>Villur á leiðinni: {villur}.</Mal><div className="takkar"><button type="button" className="adal" onClick={() => { setRod(sam(LEIKUR)); setLi(0); setVillur(0); setRett(false) }}>Aftur</button></div></> : (
    <><p className="talning">{li + 1} / {rod.length}</p><h2>{L.q}</h2>{!rett && <p className="undirtitill">Hvaða hluti heilans sér um þetta? Smelltu á hann á myndinni.</p>}
      <div className="lagmark">{rett ? <><p className="domur rett">{nofn[L.s[0]]}</p><Mal>{L.x} <H b={L.b} r={L.r} /></Mal></> : rangt ? <p className="domur rangt">Þetta er {nofn[rangt].toLowerCase()}. Reyndu aftur.</p> : null}{!rett && visb && <div className="valkostir i-rod">{kostir.map((k) => <button key={k} type="button" onClick={() => velja(k)}>{nofn[k]}</button>)}</div>}</div>
      <div className="takkar">{!rett && !visb && <button type="button" className="adal" onClick={() => setVisb(true)}>Vísbending</button>}{rett ? <button type="button" className="adal" onClick={() => { setLi(li + 1); setRett(false); setRangt(null) }}>Næsta</button> : <button type="button" onClick={() => { setRett(true); setVillur(villur + 1); setRangt(null) }}>Sýna svarið</button>}</div></>
  )
  const syn = L?.syn ?? 'utan'
  return <Leiksvid {...ramma} lykill={`leikur${li}`} blad={blad}>
    <Strigi key="h" horn={syn === 'utan' ? HORN_HEILI : syn === 'midja' ? HORN_MIDJA : HORN_SUNDUR} hlidrun={0.12} ljomi={0.3} min={1.5} max={14} lysing="Heili sem hægt er að skera og taka í sundur"><Suspense fallback={null}>
      <Heilinn syn={syn} valid={L && rett ? L.s : []} nofn={rett ? nofn : {}} onVelja={velja} />
    </Suspense></Strigi>
  </Leiksvid>
}
