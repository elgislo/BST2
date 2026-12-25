import { useEffect, useState, type ComponentType } from 'react'
import type { Rammi } from '../lifur/efni'

/** Kafli þar sem hver síða er sér hluti og síðan er í slóðinni. Munnurinn og röddin nota sömu líkön. */
export function Flipakafli({ slod, titill, flipar, heim }: { slod: string; titill: string; flipar: [string, string, ComponentType<{ ramma: Rammi }>][]; heim: () => void }) {
  const lesa = () => { const u = location.hash.split('/')[2]; return flipar.some(([h]) => h === u) ? u : flipar[0][0] }
  const [ham, setHam] = useState(lesa)
  useEffect(() => {
    const f = () => { if (location.hash.split('/')[1] === slod) setHam(lesa()) }
    addEventListener('hashchange', f)
    return () => { removeEventListener('hashchange', f); document.body.style.cursor = '' }
  }, [])
  const Flipi = flipar.find(([h]) => h === ham)![2]
  return <Flipi key={ham} ramma={{ titill, heim, hamir: flipar.map(([h, t]) => [h, t] as [string, string]), ham, onHam: (h) => { location.hash = `/${slod}/${h}` } }} />
}
