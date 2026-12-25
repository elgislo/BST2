import { useState, type ReactNode } from 'react'
import { Mal } from '../components/Mal'

/** Þriðja lagið í hverjum flipa: spurningar sem opnast hver fyrir sig. Lokað í byrjun svo spjaldið sé stutt. */
export function Kafa({ sp }: { sp: [spurning: string, svar: ReactNode][] }) {
  const [opin, setOpin] = useState(-1)
  return <div className="heilakafa">{sp.map(([q, x], i) => <section key={q}><button type="button" aria-expanded={i === opin} onClick={() => setOpin(i === opin ? -1 : i)}>{q}</button>{i === opin && <Mal>{x}</Mal>}</section>)}</div>
}
