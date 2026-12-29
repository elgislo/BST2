import { useEffect, useState } from 'react'
import { Prof } from '../../svid/Prof'
import type { Stodspurn } from '../spurn/gerd'

/**
 * Flipar kafla ásamt „Prófa mig“. ham er atriðið sem sést en flipi er flipinn sem er valinn.
 * Í prófinu eru merkin falin þar til svarað er. Þá skiptir ham yfir í atriðið sem sýnir svarið og T breytist,
 * svo kaflinn núllstillir sig (áhrif með [ham, T]) áður en useSvarsena stillir atriðið.
 */
export function useProfa<H extends string>(byrja: H, spurningar: Stodspurn[]) {
  const [flipi, setFlipi] = useState<H | 'profa'>(byrja), [sy, setSy] = useState<{ h: H; v: string[]; nr: number; synt: boolean }>({ h: byrja, v: [], nr: 0, synt: false }), [svarad, setSvarad] = useState(false)
  const profa = flipi === 'profa', ham: H = profa ? sy.h : (flipi as H)
  useEffect(() => {
    if (!profa || svarad) return
    document.body.classList.add('leyna-merki')
    return () => document.body.classList.remove('leyna-merki')
  }, [profa, svarad])
  const setHam = (x: H | 'profa') => { if (x === 'profa' && !profa) setSy({ h: byrja, v: [], nr: sy.nr, synt: false }); setFlipi(x) }
  const blad = profa ? <Prof spurningar={spurningar} onStada={(i, sv) => {
    setSvarad(sv)
    if (sv) { const [h, ...v] = spurningar[i].s.split(':'); setSy((x) => ({ h: h as H, v, nr: x.nr + 1, synt: true })) }
  }} /> : null
  return { ham, flipi, setHam, profa, svarad, T: profa ? `p${sy.nr}` : '', blad, sy }
}
/** Kallað á eftir öllum áhrifum kaflans: stillir atriðið sem svarar spurningunni. */
export function useSvarsena<H extends string>({ sy, profa, T }: { sy: { h: H; v: string[]; synt: boolean }; profa: boolean; T: string }, f: (h: H, v: string, v2: string, v3: string) => void | (() => void)) {
  useEffect(() => { if (profa && sy.synt) return f(sy.h, sy.v[0] ?? '', sy.v[1] ?? '', sy.v[2] ?? '') ?? undefined }, [T]) // eslint-disable-line react-hooks/exhaustive-deps
}
