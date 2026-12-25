import { Suspense, useEffect } from 'react'
import { AS, As, type Svaedi } from '../stodkerfi/beinagrind/As'
import { Strigi, type Horn } from '../svid/Leiksvid'

const HORN: Horn = matchMedia('(max-width: 760px)').matches ? { fra: [0.9, 1, 30], a: [0.9, -1.9, 0] } : { fra: [0.4, 0.1, 15], a: [0, -0.55, 0] }
/** Beinagrindin í heild. valid er svæðið sem lýsist upp. */
export default function Beinin({ valid }: { valid: string }) {
  useEffect(() => { AS.sundur = 0; AS.valid = valid as Svaedi | '' }, [valid])
  return <Strigi horn={HORN} hlidrun={0.1} min={3} max={34} ljomi={0.3} lysing="Beinagrind. Svæðið sem spurt er um lýsist upp."><Suspense fallback={null}><As nofn={false} onVal={() => {}} /></Suspense></Strigi>
}
