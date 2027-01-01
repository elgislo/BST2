import { useEffect, useMemo, useSyncExternalStore } from 'react'
import { useThree } from '@react-three/fiber'
import { Agnatakki } from './agnastilling'

/** Sameiginlegur hraði á öllum hreyfimyndum. raun er rauntíminn sem leið á milli ramma. */
export const HR = { k: 1, stopp: false, raun: 0, senur: 0 }
export const hr = () => (HR.stopp ? 0 : HR.k)
const hlust = new Set<() => void>()
const VAL = [1, 0.5, 0.25], HEITI: Record<number, string> = { 1: '1×', 0.5: '½×', 0.25: '¼×' }
try { const v = Number(localStorage.getItem('hradi')); if (VAL.includes(v)) HR.k = v } catch { /* geymsla lokuð */ }
const merkja = () => { const e = document.documentElement; e.style.setProperty('--hr', String(HR.k)); e.classList.toggle('stopp', HR.stopp) }
merkja()
export function stilla(b: Partial<Pick<typeof HR, 'k' | 'stopp' | 'senur'>>) {
  Object.assign(HR, b); merkja()
  if (b.k) try { localStorage.setItem('hradi', String(b.k)) } catch { /* geymsla lokuð */ }
  hlust.forEach((f) => f())
}
export const useHradi = () => useSyncExternalStore((f) => { hlust.add(f); return () => { hlust.delete(f) } }, () => `${HR.k}|${HR.stopp}|${HR.senur}`)

/** Klukkan í hverri senu gengur á völdum hraða. Þá hægist á öllu sem notar useFrame. */
export function Klukkan() {
  const clock = useThree((s) => s.clock)
  useMemo(() => {
    const k = clock as typeof clock & { haegd?: boolean }
    if (k.haegd) return
    k.haegd = true
    const getDelta = k.getDelta.bind(k)
    k.getDelta = () => { const d = getDelta(), h = hr(); HR.raun = d; k.elapsedTime += d * (h - 1); return d * h }
  }, [clock])
  useEffect(() => { stilla({ senur: HR.senur + 1 }); return () => stilla({ senur: HR.senur - 1, stopp: false }) }, [])
  return null
}
/** Myndavélin á að hlýða strax þótt allt annað sé hægt eða stopp. */
export function rauntimi(c: { camera: { updateMatrixWorld: () => void }; update: (d: number) => boolean } | null) {
  if (!c) return
  const u = c.update.bind(c)
  // update skilur fylkið eftir með nýrri stöðu en gömlum snúningi. Merkin lesa það á undan teikningunni og hrukku til þegar snúið var.
  c.update = () => { const r = u(HR.raun); c.camera.updateMatrixWorld(); return r }
}

let t0 = performance.now(), t = 0
/** Tími í sekúndum sem fylgir hraðanum, í stað performance.now(). */
export const nu = () => { const n = performance.now(); t += ((n - t0) / 1000) * hr(); t0 = n; return t }
/** setTimeout sem fylgir hraðanum. Skilar falli sem hættir við. */
export function bida(f: () => void, ms: number) { let e = ms; const id = setInterval(() => { e -= 50 * hr(); if (e <= 0) { clearInterval(id); f() } }, 50); return () => clearInterval(id) }
/** setInterval sem fylgir hraðanum. */
export function tifa(f: () => void, ms: number) { let s = 0; const id = setInterval(() => { s += hr(); if (s >= 1) { s -= 1; f() } }, ms); return () => clearInterval(id) }

/** Pása og hraðinn sem þrír hnappar, fyrir stillingaspjaldið í síma. */
export function Hradaval() {
  useHradi()
  return <>
    {!!HR.senur && <button type="button" aria-pressed={HR.stopp} onClick={() => stilla({ stopp: !HR.stopp })}>{HR.stopp ? 'Halda áfram' : 'Stöðva hreyfingu'}</button>}
    <div className="s-reitur"><span>Hraði</span><div role="group" aria-label="Hraði hreyfimynda">{VAL.map((v) => <button key={v} type="button" aria-pressed={HR.k === v} onClick={() => stilla({ k: v, stopp: false })}>{HEITI[v]}</button>)}</div></div>
  </>
}

export function Hradastilling() {
  useHradi()
  if (!HR.senur) return null
  return (
    <div className="hradi" role="group" aria-label="Hraði hreyfimynda">
      <button type="button" aria-pressed={HR.stopp} aria-label={HR.stopp ? 'Halda áfram' : 'Stöðva hreyfingu'} title={HR.stopp ? 'Halda áfram' : 'Stöðva hreyfingu'} onClick={() => stilla({ stopp: !HR.stopp })}>
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">{HR.stopp ? <path d="M4 2.2v11.6L13.6 8z" fill="currentColor" /> : <path d="M3.5 2h3.2v12H3.5zM9.3 2h3.2v12H9.3z" fill="currentColor" />}</svg>
      </button>
      <button type="button" className={HR.k < 1 ? 'haegt' : ''} title="Breyta hraða" onClick={() => stilla({ k: VAL[(VAL.indexOf(HR.k) + 1) % 3], stopp: false })}>Hraði {HEITI[HR.k]}</button>
      <Agnatakki />
    </div>
  )
}
