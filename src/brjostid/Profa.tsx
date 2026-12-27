import { Suspense } from 'react'
import { Takkar, type Rammi } from '../lifur/efni'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { useNafnaleikur } from '../svid/Nafnaleikur'
import { Nofn } from '../svid/Nofn'
import { Prof } from '../svid/Prof'
import { BRJOST } from './hlutar'
import { Brjostid, MJO } from './Likon'
import { SPURN } from './spurn'

export default function Profa({ ramma }: { ramma: Rammi }) {
  const nl = useNafnaleikur(BRJOST.map(({ id, n, x, b }) => ({ id, n, x, b })), { lokatexti: 'Spurningar' })
  const blad = <><Takkar merki="Próf" kostir={[['spurningar', 'Spurningar'], ['nofn', 'Nafnaleikur']]} gildi={nl.virkt ? 'nofn' : 'spurningar'} velja={(x) => (x === 'nofn' ? nl.virkt || nl.byrja() : nl.haetta())} />{nl.blad ?? <Prof spurningar={SPURN} />}</>
  // Merkið bendir á hlutann sem spurt er um. Nafnið kemur í stað spurningarmerkisins þegar búið er að svara.
  const h = BRJOST.find((x) => x.id === nl.lyst)
  return <Leiksvid {...ramma} lykill={`prof${nl.lykill}`} blad={blad}><Strigi horn={{ fra: MJO ? [-34, 5, 13] : [-28, 4, 11], a: MJO ? [0, -3, 1.6] : [0, 0, 1.6] }} hlidrun={0.12} max={80} ljomi={0.2} lysing="Brjóst skorið í miðju"><Suspense fallback={null}><Brjostid stig={{ gangar: 1, bledlar: 0.85, mjolk: 0.8, rennsli: nl.virkt ? 0 : 0.6 }} valid={nl.lyst ?? undefined} onVelja={nl.virkt ? nl.smella : undefined} />{h && <Nofn listi={[{ id: h.id, p: h.p, texti: nl.svarad ? h.n : '?', hlid: h.hl, bent: true }]} onSmell={() => {}} jadar={44} />}</Suspense></Strigi></Leiksvid>
}
