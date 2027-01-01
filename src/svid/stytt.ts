import { Children, cloneElement, createContext, Fragment, isValidElement, type ReactNode } from 'react'

/** Satt þar sem textar eru styttir á skjánum og allur textinn er í Meira. */
export const Stytt = createContext(false)
const MEST = 165
type Barn = { children?: ReactNode }
const LETUR = ['b', 'strong', 'em', 'i', 'span']
const texti = (n: ReactNode): string => Children.toArray(n).map((x) => (typeof x === 'string' || typeof x === 'number' ? `${x}` : isValidElement<Barn>(x) && (x.type === Fragment || LETUR.includes(x.type as string)) ? texti(x.props.children) : '')).join('')
/** Fyrstu heilu setningarnar. null ef textinn er nógu stuttur. */
export function stytta(n: ReactNode): ReactNode | null {
  const t = texti(n).replace(/\s+/g, ' ').trim(); if (t.length <= MEST) return null
  const s = t.match(/[^.?!]+(?:[.?!]+(?!\s|$)[^.?!]*)*[.?!]+(?=\s|$)\s*/g); if (!s || s.length < 2) return null
  let l = s[0].length; for (const x of s.slice(1)) { if (l + x.length > MEST) break; l += x.length }
  let eftir = l
  const taka = (m: ReactNode): ReactNode => Children.toArray(m).map((x) => {
    if (eftir <= 0) return null
    if (typeof x === 'string' || typeof x === 'number') { const y = `${x}`.replace(/\s+/g, ' '), u = y.slice(0, eftir); eftir -= y.length; return u }
    if (isValidElement<Barn>(x) && (x.type === Fragment || LETUR.includes(x.type as string))) return cloneElement(x, {}, taka(x.props.children))
    return null
  })
  return taka(n)
}
