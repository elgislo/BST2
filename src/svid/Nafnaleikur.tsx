import { useMemo, useState, type ReactNode } from 'react'
import { H } from '../components/Smatt'

export interface Hlutur { id: string; n: string; x: string; b: string; r?: string[] }
const stokka = <T,>(a: T[]) => a.map((x) => [Math.random(), x] as const).sort((p, q) => p[0] - q[0]).map((x) => x[1])
/** Nafnaleikur: annað hvort lýsist hluti upp og þú velur nafnið, eða þú færð nafnið og smellir á hlutann. */
export function useNafnaleikur(hlutir: Hlutur[], { fjoldi = 10, adeinsNafn = false, lokatexti = 'Skoða' }: { fjoldi?: number; adeinsNafn?: boolean; /** Takkinn sem fer úr leiknum þegar hann er búinn. */ lokatexti?: string } = {}) {
  const [rod, setRod] = useState<{ h: Hlutur; finna: boolean }[] | null>(null), [i, setI] = useState(0), [svar, setSvar] = useState<string | null>(null), [rett, setRett] = useState(0)
  const nu = rod?.[i], byrja = () => { setRod(stokka(hlutir).slice(0, fjoldi).map((h, k) => ({ h, finna: !adeinsNafn && k % 2 === 1 }))); setI(0); setSvar(null); setRett(0) }
  const kostir = useMemo(() => (nu ? stokka([nu.h, ...stokka(hlutir.filter((x) => x.id !== nu.h.id && x.n !== nu.h.n)).slice(0, 3)]) : []), [nu])
  const svara = (id: string) => { if (!nu || svar) return; setSvar(id); if (id === nu.h.id) setRett(rett + 1) }
  const nafn = (id: string) => hlutir.find((x) => x.id === id)?.n ?? 'Eitthvað annað'
  const blad: ReactNode = !rod ? null : !nu ? <><h2>{rett} af {rod.length} rétt</h2><p className="meginmal">{rett === rod.length ? 'Þú kannt þetta.' : 'Farðu aftur í gegn þar til allt er rétt.'}</p><div className="takkar"><button type="button" className="adal" onClick={byrja}>Aftur</button><button type="button" onClick={() => setRod(null)}>{lokatexti}</button></div></> : (
    <><p className="talning">{i + 1} / {rod.length}, {rett} rétt</p><h2>{nu.finna ? <>Smelltu á: {nu.h.n}</> : 'Hvað heitir þetta?'}</h2>
      {!svar && !nu.finna && <div className="valkostir">{kostir.map((x) => <button key={x.id} type="button" onClick={() => svara(x.id)}>{x.n}</button>)}</div>}
      {svar && <><p className={`domur ${svar === nu.h.id ? 'rett' : 'rangt'}`}>{svar === nu.h.id ? `Rétt, ${nu.h.n}` : svar !== '-' && nu.finna ? `Þetta er ${nafn(svar)}. Rétti staðurinn lýsist upp.` : `Rétt svar er ${nu.h.n}`}</p><p className="meginmal">{nu.h.x} <H b={nu.h.b} /></p></>}
      <div className="takkar">{svar ? <button type="button" className="adal" onClick={() => { setI(i + 1); setSvar(null) }}>Næsta</button> : nu.finna && <button type="button" onClick={() => setSvar('-')}>Sýna svarið</button>}<button type="button" data-svor={!svar && !nu.finna ? '' : undefined} onClick={() => setRod(null)}>Hætta</button></div></>
  )
  return { virkt: !!rod, buid: !!rod && !nu, nu: nu?.h.id ?? null, finna: !!nu?.finna, svarad: !!svar, nofn: !!svar, lyst: nu && (svar || !nu.finna) ? nu.h.id : null, blad, byrja, haetta: () => setRod(null), smella: (id: string) => { if (nu?.finna) svara(id) }, lykill: rod ? `n${i}${!!svar}` : '' }
}
