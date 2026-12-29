import { useState } from 'react'
import { MJO, Takkar, type Rammi } from '../lifur/efni'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'
import { useNafnaleikur } from '../svid/Nafnaleikur'
import { Nofn } from '../svid/Nofn'
import { NEMAR, SPURN } from './gogn'
import { HORN as HORN_N, HudSena, type HudGerd } from './Nemarnir'

const HORN: Horn = {
  fra: MJO ? [3.6, 2.2, 13.8] : [4.2, 2.1, 10.8],
  a: [0, -0.1, 0],
}

const hlutir = (g: HudGerd) => NEMAR.filter((n) => n.hud === 'baedi' || n.hud === g).map(({ id, n, x, b }) => ({ id, n, x, b }))
const HLUTIR = { harlaus: hlutir('harlaus'), haerd: hlutir('haerd') }
export default function Profa({ ramma }: { ramma: Rammi }) {
  // Nemarnir sem eru aðeins í hærðri húð sjást ekki í hárlausri, svo leikurinn á við aðra gerðina í einu.
  const [hud, setHud] = useState<HudGerd>('harlaus')
  const L = { harlaus: useNafnaleikur(HLUTIR.harlaus, { lokatexti: 'Spurningar' }), haerd: useNafnaleikur(HLUTIR.haerd, { lokatexti: 'Spurningar' }) }, nl = L[hud], k = NEMAR.find((n) => n.id === nl.lyst)
  const velja = (x: HudGerd | 'spurningar') => { if (x === (nl.virkt ? hud : 'spurningar')) return; L.harlaus.haetta(); L.haerd.haetta(); if (x !== 'spurningar') { setHud(x); L[x].byrja() } }
  const blad = <><Takkar merki="Próf" kostir={[['spurningar', 'Spurningar'], ['harlaus', 'Nöfnin í hárlausri húð'], ['haerd', 'Nöfnin í hærðri húð']]} gildi={nl.virkt ? hud : 'spurningar'} velja={velja} />{nl.blad ?? <Prof spurningar={SPURN} />}</>
  return (
    <Leiksvid {...ramma} stadur="Prófa mig" lykill={`prof${nl.virkt ? hud : ''}${nl.lykill}`} blad={blad}>
      <Strigi horn={nl.virkt ? HORN_N : HORN} hlidrun={0.12} min={4} max={24} ljomi={0.28} lysing="Húðsneið með snertinemum">
        {nl.virkt ? <HudSena key={hud} hud={hud} valid={nl.lyst ?? ''} onVelja={nl.smella} /> : <HudSena key="prof" hud="harlaus" valid="" vagga />}
        {k && <Nofn listi={[{ id: k.id, p: k.p, texti: nl.svarad ? k.n : '?', hlid: k.hl, bent: true }]} jadar={44} />}
      </Strigi>
    </Leiksvid>
  )
}
