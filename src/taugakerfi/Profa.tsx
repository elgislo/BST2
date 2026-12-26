/** Flipinn Prófa mig fyrir taugakerfið. Spurningarnar eru í heili/spurn.ts (þær eru líka í upprifjuninni). */
import { Suspense } from 'react'
import { Taugalikami } from '../heili/Senur'
import { SPURN } from '../heili/spurn'
import type { Rammi } from '../lifur/efni'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'

const HE: Horn = { fra: [0, 0.6, 32.5], a: [0, -0.7, 0] }

export default function Profa({ ramma }: { ramma: Rammi }) {
  return <Leiksvid {...ramma} lykill="prof" blad={<Prof spurningar={SPURN} />}>
    <Strigi key="l" horn={HE} hlidrun={0.1} ljomi={0.35} max={44} lysing="Líkami með taugum"><Suspense fallback={null}>
      <Taugalikami synd={{}} valid={null} stada={null} svar={false} />
    </Suspense></Strigi>
  </Leiksvid>
}
