import { Suspense, useState } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { useNafnaleikur } from '../svid/Nafnaleikur'
import { Nofn } from '../svid/Nofn'
import { HALS, KVIDUR } from './hlutar'
import { Hals, K, Kvidur, MJO } from './Likon'

type Syn = 'hals' | 'aftan' | 'kvidur'
const HORN: Record<Syn, Horn> = {
  hals: { fra: MJO ? [-6, 3, 36] : [-9, 3, 30], a: [0, MJO ? -3 : -0.6, 1] },
  aftan: { fra: MJO ? [9, 2, -34] : [11, 2, -29], a: [0, MJO ? -3 : -0.6, 0] },
  kvidur: { fra: MJO ? [-3, 5, 48] : [-5, 5, 46], a: [0, MJO ? -4 : 0, 1] },
}
/** Staðir nafnanna þegar horft er aftan frá. */
const AFTAN: Record<string, [number, number, number]> = { skjaldkirtill: [-0.23, 5.3, 0.02], barki: [0.095, 4.78, 0.0], barkakyli: [0, 5.6, 0.06], efri: [-0.23, 5.79, 0.16], raddtaug: [-0.115, 5.05, -0.02], velinda: [-0.03, 4.85, -0.13] }
/** Sjást ekki framan frá og fá þar bara nafn þegar þau eru valin. */
const FALID = ['kalkkirtlar', 'velinda']
export default function Liffaerin({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['hals', 'aftan', 'kvidur'] as const, 'hals')), [v0, setV] = useState(() => undirslod(HALS.map((x) => x.id), 'skjaldkirtill', 4))
  const LISTI = syn === 'kvidur' ? KVIDUR : HALS, v = LISTI.some((x) => x.id === v0) ? v0 : LISTI[0].id, nl = useNafnaleikur(LISTI.map(({ id, n, x, b }) => ({ id, n, x, b })))
  const valid = nl.virkt ? nl.lyst ?? '' : v, smella = (id: string) => (nl.virkt ? nl.smella(id) : setV(id)), h = LISTI.find((x) => x.id === v)!, ym = syn === 'kvidur' ? 2.05 : 5.25, f = syn === 'aftan' ? -1 : 1
  const nofn = LISTI.map((x) => ({ x, q: (syn === 'aftan' && AFTAN[x.id]) || x.p })).map(({ x, q }) => ({ id: x.id, p: [q[0] * K, (q[1] - ym) * K, q[2] * K] as [number, number, number], texti: x.n, hlid: syn === 'aftan' && (x.id === 'barki' || x.id === 'velinda') ? -x.hl * f : x.hl * f, bent: x.id === valid }))
  const blad = nl.virkt ? nl.blad : <><Takkar merki="Sýn" kostir={[['hals', 'Hálsinn'], ['aftan', 'Aftan frá'], ['kvidur', 'Nýrnahetturnar']]} gildi={syn} velja={setSyn} /><h2>{h.n}</h2><p className="latina">{h.l}</p><Mal>{h.x} <H b={h.b} r={h.r} /></Mal>
    <div className="takkar"><button type="button" className="adal" onClick={nl.byrja}>Nafnaleikur</button></div>
    <Mal className="smatt">{syn === 'kvidur' ? 'Lifur, magi og bris liggja framan við nýrnahetturnar og eru tekin burt hér.' : <>Á hverri mínútu streymir um fimm sinnum þyngd kirtilsins af blóði í gegnum hann. <H b="Gu 907" /></>}</Mal></>
  return <Leiksvid {...ramma} lykill={`${syn}${valid}${nl.lykill}`} blad={blad}>
    <Strigi key={syn === 'kvidur' ? 'k' : 'h'} horn={HORN[syn]} hlidrun={0.12} min={6} max={90} ljomi={0.2} lysing={syn === 'kvidur' ? 'Nýrnahettur ofan á nýrum ásamt ósæð og holæð' : 'Skjaldkirtill framan á barkanum'}><Suspense fallback={null}>
      {syn === 'kvidur' ? <Kvidur valid={valid} onVelja={smella} /> : <Hals valid={valid} onVelja={smella} />}
      {!nl.virkt && <Nofn key={syn} listi={nofn.filter((x) => x.bent || (!MJO && !(syn === 'hals' && FALID.includes(x.id))))} onSmell={setV} jadar={44} />}
    </Suspense></Strigi>
  </Leiksvid>
}
