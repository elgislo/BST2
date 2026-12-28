/** Kaflar sem drif- og sefkerfið eiga sameiginlega: Leiðin og Líffærin svara. Textinn kemur frá hvoru kerfi fyrir sig. */
import { Suspense, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mal } from '../components/Mal'
import { LIFF, Taugalikami, type Taugahopur } from '../heili/Senur'
import { MJO, type Rammi } from '../lifur/efni'
import type { P3 } from '../sjukdomar/Senur'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Nofn } from '../svid/Nofn'
import { DL, dlSkref, Leidin, useLeid, type Kerfi } from './Dulleid'

export interface Stadur { id: string; n: string; l?: string; x: ReactNode; p: P3; hl: 1 | -1 }
export interface Kaflagerd { ramma: Rammi; rod: ReactNode }
export const merkt = (L: Stadur[], v: string | null) => L.map((x) => ({ id: x.id, p: x.p, texti: x.n, hlid: x.hl, bent: x.id === v }))
export const useVal = () => { const [v, setV] = useState<string | null>(null); return [v, (id: string | null) => setV((n) => (n === id ? null : id)), setV] as const }
export const LIKAMI: Horn = { fra: MJO ? [4, 3.4, 25] : [5, 3.6, 19.5], a: [0, MJO ? 2.6 : 3.05, 0] }

/** Líkaminn með taugunum og nöfnum. Smellur á nafn segir hvað það gerir, annar smellur fer til baka í heildina. */
export function Likamskafli({ ramma, rod, stadur, lykill, stadir, heild, synd, lysing, horn = LIKAMI }: Kaflagerd & { stadur: string; lykill: string; stadir: Stadur[]; heild: ReactNode; synd: (v: string | null) => Partial<Record<Taugahopur, number>>; lysing: string; horn?: Horn }) {
  const [v, velja] = useVal(), h = stadir.find((x) => x.id === v), s = useMemo(() => synd(v), [v])
  const blad = <>{rod}{h ? <><h2>{h.n}</h2>{h.l && <p className="latina">{h.l}</p>}<Mal>{h.x}</Mal></> : heild}</>
  return <Leiksvid {...ramma} stadur={stadur} lykill={`${lykill}-${v}`} blad={blad}>
    <Strigi horn={horn} hlidrun={0.12} min={5} max={60} ljomi={0.26} lysing={lysing}><Suspense fallback={null}>
      <Taugalikami synd={s} valid={null} stada={null} svar={false} merki={false} />
      <Nofn listi={merkt(stadir, v)} onSmell={velja} jadar={60} />
    </Suspense></Strigi>
  </Leiksvid>
}

export interface Svar { n: string; hl?: 1 | -1; h: string; x: ReactNode }
export function Svorin({ ramma, rod, stadur, kerfi, svor, heild }: Kaflagerd & { stadur: string; kerfi: Kerfi; svor: Record<string, Svar>; heild: ReactNode }) {
  const [v, velja] = useVal(), s = v ? svor[v] : null, synd = useMemo(() => ({ maena: 0.5 }), [])
  const listi = useMemo(() => Object.entries(svor).map(([id, x]) => ({ id, p: LIFF[id].o, texti: x.n, hlid: x.hl ?? LIFF[id].hl, bent: id === v })), [v, svor])
  const blad = <>{rod}{s ? <><h2>{s.h}</h2><Mal>{s.x}</Mal></> : heild}</>
  return <Leiksvid {...ramma} stadur={stadur} lykill={`svor-${kerfi}-${v}`} blad={blad}>
    <Strigi horn={LIKAMI} hlidrun={0.12} min={5} max={60} ljomi={0.26} lysing="Líkami með líffærunum sem dultaugakerfið stýrir"><Suspense fallback={null}>
      <Taugalikami synd={synd} valid={v} stada={kerfi} svar={!!v} merki={false} hopur={v ? undefined : Object.keys(svor)} />
      <Nofn listi={listi} onSmell={velja} jadar={60} />
    </Suspense></Strigi>
  </Leiksvid>
}

export type Leidarid = 'soma1' | 'fyrri' | 'hnod' | 'seinni' | 'hjarta'
/** Nöfnin á leiðinni. Staðirnir eru lesnir úr líkaninu sjálfu. */
function Leidarnofn({ kerfi, nofn, v, velja }: { kerfi: Kerfi; nofn: Partial<Record<Leidarid, { n: string }>>; v: string | null; velja: (id: string) => void }) {
  const L = useLeid(kerfi), p = useMemo(() => ({ soma1: kerfi === 'drif' ? [-2.45, 1.16, 0] : [-2.7, 1.2, 0.1], fyrri: L.fk.getPointAt(kerfi === 'drif' ? 0.62 : 0.4).toArray(), hnod: [L.hnod[0], L.hnod[1] + L.H.hr[1] * 0.75, L.hnod[2] + 0.2], seinni: kerfi === 'drif' ? L.ek.getPointAt(0.5).toArray() : L.gk[2].getPointAt(0.55).toArray(), hjarta: [L.H.hjarta[0] + 0.75, L.H.hjarta[1] - 0.5, L.H.hjarta[2] + 1.1] }) as Record<Leidarid, P3>, [L, kerfi])
  const hl: Record<Leidarid, 1 | -1> = { soma1: -1, fyrri: -1, hnod: 1, seinni: 1, hjarta: 1 }
  return <Nofn listi={(Object.entries(nofn) as [Leidarid, { n: string }][]).map(([id, x]) => ({ id, p: p[id], texti: x.n, hlid: hl[id], bent: v === id }))} onSmell={velja} jadar={50} />
}
function Vakt({ set }: { set: (n: number) => void }) { useFrame(() => set(dlSkref())); return null }
export function Leidarkafli({ ramma, rod, stadur, kerfi, hlutar, skref, heild }: Kaflagerd & { stadur: string; kerfi: Kerfi; hlutar: Partial<Record<Leidarid, { n: string; x: ReactNode }>>; skref: [string, ReactNode][]; heild: [string, ReactNode] }) {
  const [v, setV] = useState<string | null>(null), [s, setS] = useState(-1), h = v ? hlutar[v as Leidarid] : null, velja = (id: string) => { DL.t = 99; setV((n) => (n === id ? null : id)) }
  useEffect(() => { DL.t = 99 }, [kerfi])
  const T = s >= 0 ? skref[s] : h ? [h.n, h.x] as const : heild
  const blad = <>{rod}<h2>{T[0]}</h2><Mal>{T[1]}</Mal>
    <div className="takkar"><button type="button" className="adal" onClick={() => { setV(null); DL.t = 0 }}>{s >= 0 ? 'Senda aftur' : 'Senda boð'}</button></div>
    <Mal className="smatt">Taugarnar eru teiknaðar miklu stærri en þær eru og boðið fer mun hægar en í líkamanum.</Mal></>
  return <Leiksvid {...ramma} stadur={stadur} lykill={`leid-${kerfi}-${s}-${v}`} blad={blad}>
    <Strigi horn={{ fra: kerfi === 'drif' ? [MJO ? 0.3 : 0, MJO ? 12.5 : 9, MJO ? 25.5 : 13.2] : [MJO ? 0.6 : 0, 1.8, MJO ? 19 : 14.6], a: kerfi === 'drif' ? [0.45, -0.1, 0.2] : [0.45, 0, 0] }} hlidrun={0.12} min={3} max={40} ljomi={0.24} lysing="Taugafrumur tvær í röð frá miðtaugakerfinu að hjartanu"><Suspense fallback={null}>
      <Leidin kerfi={kerfi} v={v} velja={velja} /><Leidarnofn kerfi={kerfi} nofn={hlutar} v={v} velja={velja} /><Vakt set={setS} />
    </Suspense></Strigi>
  </Leiksvid>
}
