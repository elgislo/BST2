import { useEffect, useState } from 'react'
import Hormonar from './Hormonar'
import { HAMIR } from './hamir'
import { LEIKIR } from './leikir/skra'

const lesa = () => { const [, , a, b] = location.hash.split('/'); return a === 'leikur' ? LEIKIR.find((l) => l.id === b) : undefined }

/** Kaflinn Hormónin. Leikirnir eru hver í sinni skrá í leikir/, allt annað er í Hormonar.tsx. */
export default function Hormon({ heim }: { heim: () => void }) {
  const [l, setL] = useState(lesa)
  useEffect(() => {
    const f = () => { if (location.hash.split('/')[1] === 'kirtlar') setL(lesa()) }
    addEventListener('hashchange', f)
    return () => { removeEventListener('hashchange', f); document.body.style.cursor = '' }
  }, [])
  return l ? <l.Hluti key={l.id} ramma={{ titill: 'Hormónin', heim, hamir: HAMIR, ham: 'leikur', onHam: (h) => { location.hash = `/kirtlar/${h}` } }} /> : <Hormonar heim={heim} />
}
