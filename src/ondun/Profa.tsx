import { Suspense, useEffect, useRef, useState } from 'react'
import { Takkar, type Rammi } from '../lifur/efni'
import type { P3 } from '../sjukdomar/Senur'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { useNafnaleikur, type Hlutur } from '../svid/Nafnaleikur'
import { Nofn } from '../svid/Nofn'
import { Prof } from '../svid/Prof'
import { BLODIN } from './geirar'
import { Berkjur, Blodin, Hjarta } from './Likon'
import { Brjost, nullstilla } from './Senur'
import { HH, Himnan, LOG } from './Skipti'
import { SPURN } from './spurn'
import { Endinn, Tred, VEGIR, VHORN } from './Vegir'

const BR: Horn = { fra: [0.4, 3.9, 13], a: [0, 3.8, 0] }, BL: Horn = { fra: [0.5, 4.15, 7.4], a: [0, 3.9, 0.1] }
type Hamur = 'spurningar' | 'blod' | 'vegir' | 'himna'
const LOK = { lokatexti: 'Spurningar' }
export default function Profa({ ramma }: { ramma: Rammi }) {
  useEffect(() => { nullstilla() }, [])
  const [ham, setHam] = useState<Hamur>('spurningar'), einn = useRef(1), hvild = useRef(0)
  const L = { blod: useNafnaleikur(BLODIN, { ...LOK, fjoldi: 5 }), vegir: useNafnaleikur(VEGIR, { ...LOK, fjoldi: 9 }), himna: useNafnaleikur(LOG as unknown as Hlutur[], { ...LOK, fjoldi: 6 }) }
  // Þegar hætt er í leiknum taka spurningarnar við.
  const nl = ham === 'spurningar' ? null : L[ham].virkt ? L[ham] : null, h = nl ? ham : 'spurningar', val = nl?.lyst ?? null, V = VEGIR.find((x) => x.id === nl?.nu) ?? VEGIR[0]
  const velja = (x: Hamur) => { if (x === h) return; Object.values(L).forEach((l) => l.haetta()); setHam(x); if (x !== 'spurningar') L[x].byrja() }
  const merki = (x: { id: string; n: string }, p: P3, hlid: number) => <Nofn listi={[{ id: x.id, p, texti: nl!.svarad ? x.n : '?', hlid, bent: true }]} jadar={44} />
  const blad = <><Takkar merki="Próf" kostir={[['spurningar', 'Spurningar'], ['blod', 'Nöfn blaðanna'], ['vegir', 'Loftvegirnir'], ['himna', 'Himnan']]} gildi={h} velja={velja} />{nl ? nl.blad : <Prof spurningar={SPURN} />}</>
  const bv = BLODIN.find((x) => x.id === val), hv = LOG.find((x) => x.id === val)
  return <Leiksvid {...ramma} lykill={`prof${h}${nl?.lykill ?? ''}`} blad={blad}>
    <Strigi key={h === 'vegir' ? `v${V.stort}` : h} horn={h === 'blod' ? BL : h === 'vegir' ? VHORN[V.stort ? 1 : 0] : h === 'himna' ? HH : BR} hlidrun={0.12} min={2} max={34} ljomi={0.3} lysing={h === 'spurningar' ? 'Brjóstkassi sem andar' : 'Líkan til að þekkja hlutana á'}><Suspense fallback={null}>
      {h === 'spurningar' && <Brjost rif={0.3} lunga={0.9} />}
      {h === 'blod' && <><Blodin valid={val} sundur={0.35} onVelja={nl!.smella} /><Berkjur smaar={false} /><Hjarta />{bv && merki(bv, bv.nafn.map((v, i) => v + bv.stad[i] * 0.35) as P3, bv.hlid === 'H' ? -1 : 1)}</>}
      {h === 'vegir' && (V.stort ? <Tred valid={val} allir={false} nofn={nl!.nofn} onVelja={nl!.smella} /> : <Endinn valid={val} allir={false} nofn={nl!.nofn} onVelja={nl!.smella} />)}
      {h === 'himna' && <><Himnan th={einn} bl={hvild} valid={val} onVelja={nl!.smella} />{hv && merki(hv, hv.p as unknown as P3, 1)}</>}
    </Suspense></Strigi>
  </Leiksvid>
}
