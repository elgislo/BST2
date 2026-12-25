import { VISSA, type Vissa } from '../heilkenni/gerd'
import '../heilkenni/heilkenni.css'

/** Þrír punktar sem sýna hve vel eitthvað er staðfest. */
export const Vissumerki = ({ v }: { v: Vissa }) => <p className={`vissa ${v}`}><span aria-hidden="true">{[0, 1, 2].map((i) => <i key={i} className={i < VISSA[v].k ? 'fullt' : ''} />)}</span>{VISSA[v].n}</p>
