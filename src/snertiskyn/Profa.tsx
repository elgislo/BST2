import type { Rammi } from '../lifur/efni'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'
import { MJO } from '../lifur/efni'
import { SPURN } from './gogn'
import { HudSena } from './Nemarnir'

const HORN: Horn = {
  fra: MJO ? [3.6, 2.2, 13.8] : [4.2, 2.1, 10.8],
  a: [0, -0.1, 0],
}

export default function Profa({ ramma }: { ramma: Rammi }) {
  return (
    <Leiksvid {...ramma} stadur="Prófa mig" lykill="prof" blad={<Prof spurningar={SPURN} />}>
      <Strigi horn={HORN} hlidrun={0.12} min={4} max={24} ljomi={0.28} lysing="Húðsneið með snertinemum sem vaggar rólega">
        <HudSena hud="harlaus" valid="" vagga />
      </Strigi>
    </Leiksvid>
  )
}
