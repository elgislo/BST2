import { useEffect, useRef, type CSSProperties, type RefObject } from 'react'
import { HR } from '../svid/hradi'
import { SKJAR } from './Utstrengir'
import { STRENGIR, halda, klippa, nr, sleppaAllt, tengja, verk, type Id, type Leikur } from './ut-likan'

/** Táknið á takkanum hreyfist með strengnum: stytting á línunni sýnir hve mikið er togað. */
const MYND = (c: string) => <svg viewBox="0 0 48 48" aria-hidden="true"><path className="ut-lina" d="M24 3v14" stroke={c} /><path className="ut-strengur" d="M24 17v13" stroke={c} /><circle className="ut-perla" cx="24" cy="34" r="8" fill={c} /><path d="M20 31a6 6 0 0 1 5-3" stroke="#fff" strokeWidth="2.200" fill="none" strokeLinecap="round" opacity=".55" /></svg>
const SKAERI = <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="13" cy="36" r="6" fill="none" stroke="currentColor" strokeWidth="3" /><circle cx="35" cy="36" r="6" fill="none" stroke="currentColor" strokeWidth="3" /><path d="M17 31L36 6M31 31L12 6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>

function fjarlaegd(x: number, y: number, a: [number, number], b: [number, number]) {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy, t = l ? Math.min(1, Math.max(0, ((x - a[0]) * dx + (y - a[1]) * dy) / l)) : 0
  return { d: Math.hypot(x - a[0] - dx * t, y - a[1] - dy * t), t }
}
/** Strengurinn sem er næstur punktinum, og hvar á fyrstu grein hann er. */
export function naesti(x: number, y: number, tol: number): { id: Id; u: number } | null {
  let best: { id: Id; u: number } | null = null, bd = tol
  for (const [id, lst] of SKJAR) for (const r of lst) { if (!r) continue; const P = r.p; for (let k = 0; k < P.length - 1; k++) { const { d, t } = fjarlaegd(x, y, P[k], P[k + 1]); if (d < bd) { bd = d; best = { id, u: r.trunk ? (k + t) / (P.length - 1) : 0.5 } } } }
  return best
}

export function Takkar({ G, skaer, setSkaer, virkt }: { G: RefObject<Leikur>; skaer: boolean; setSkaer: (f: boolean) => void; virkt: boolean }) {
  const e = useRef<Partial<Record<Id, HTMLButtonElement | null>>>({}), skaerRef = useRef(skaer), merkt = useRef(new Map<number | string, Id>()), byrjad = useRef(new Map<number, number>()), sidast = useRef('')
  skaerRef.current = skaer
  /** Stuttur smellur heldur strengnum uppi þar til smellt er aftur á hann. Sé honum haldið lengur sleppur hann með fingrinum.
   *  Þegar verk tekst helst staðan, svo hægt sé að skoða hana. */
  const helst = (L: Leikur, id: Id, stutt: boolean) => !skaerRef.current && (stutt || (L.fasi === 'spil' && L.buid && verk(L).rett.includes(id)))
  const losa = (lykill: string) => { const id = merkt.current.get(lykill); if (!id) return; merkt.current.delete(lykill); halda(G.current, id, -1); if (![...merkt.current.values()].includes(id)) e.current[id]?.classList.remove('nidri') }
  const nidur = (id: Id, pid: number, bendill = false) => {
    const L = G.current; if (HR.stopp) return
    if (skaerRef.current) { const k = nr(id); if (L.klippt[k]) tengja(L, id); else { klippa(L, id, 0.5); skilabod(L, id) } return }
    if (merkt.current.has(pid)) return
    if (merkt.current.has('f' + id)) { losa('f' + id); return }
    if (bendill) byrjad.current.set(pid, performance.now())
    merkt.current.set(pid, id); halda(L, id, 1); e.current[id]?.classList.add('nidri')
  }
  const upp = (pid: number) => { const id = merkt.current.get(pid); if (!id) return; merkt.current.delete(pid)
    const L = G.current, t0 = byrjad.current.get(pid); byrjad.current.delete(pid); if (helst(L, id, t0 !== undefined && performance.now() - t0 < 400)) { merkt.current.set('f' + id, id); return }
    halda(L, id, -1); if (![...merkt.current.values()].includes(id)) e.current[id]?.classList.remove('nidri') }
  useEffect(() => {
    const lykla = new Set<string>(), L = G.current
    const n = (k: KeyboardEvent) => {
      if (k.ctrlKey || k.metaKey || k.altKey || (k.target instanceof HTMLElement && k.target.closest('input, textarea'))) return
      const s = STRENGIR.find((x) => x.lykill === k.key)
      if (s && !k.repeat) { lykla.add(k.key); nidur(s.id, 1000 + +k.key) } else if ((k.key === 'k' || k.key === 'K') && !k.repeat) setSkaer(!skaerRef.current)
    }
    const u = (k: KeyboardEvent) => { if (lykla.delete(k.key)) upp(1000 + +k.key) }
    const allt = () => { merkt.current.clear(); byrjad.current.clear(); sleppaAllt(G.current); Object.values(e.current).forEach((b) => b?.classList.remove('nidri')); lykla.clear() }
    addEventListener('keydown', n); addEventListener('keyup', u); addEventListener('blur', allt)
    // Líka hægt að ýta beint á strengina á líkamanum. Strengur sem er snertur kemur í stað þess að myndavélin snúist.
    const s = e.current.holhond?.closest('.leiksvid')?.querySelector<HTMLElement>('.svidsmynd')
    const tol = () => (matchMedia('(pointer: coarse)').matches || innerWidth < 760 ? 40 : 24)
    const d = (p: PointerEvent) => {
      if (!virktRef.current || merkt.current.has(p.pointerId)) return
      const h = naesti(p.clientX, p.clientY, tol()); if (!h) return
      p.stopPropagation(); p.preventDefault()
      if (skaerRef.current) { const k = nr(h.id); if (L.klippt[k]) tengja(L, h.id); else { klippa(L, h.id, h.u); skilabod(L, h.id) } return }
      nidur(h.id, p.pointerId, true)
    }
    const f = (p: PointerEvent) => upp(p.pointerId)
    s?.addEventListener('pointerdown', d, true); addEventListener('pointerup', f); addEventListener('pointercancel', f)
    return () => { allt(); removeEventListener('keydown', n); removeEventListener('keyup', u); removeEventListener('blur', allt); s?.removeEventListener('pointerdown', d, true); removeEventListener('pointerup', f); removeEventListener('pointercancel', f) }
  }, [])
  const virktRef = useRef(virkt); virktRef.current = virkt
  useEffect(() => {
    let id = 0
    const f = () => {
      id = requestAnimationFrame(f); const L = G.current
      const umf = `${L.fasi}|${L.umf}|${skaerRef.current}`
      if (umf !== sidast.current) { sidast.current = umf; for (const k of [...merkt.current.keys()]) if (typeof k === 'string') losa(k) }
      STRENGIR.forEach((s, i) => { const b = e.current[s.id]; if (!b) return; b.style.setProperty('--e', Math.max(0, Math.min(1, L.a[i])).toFixed(3)); b.classList.toggle('kalla', L.kall.includes(s.id) && !L.klippt[i]); b.classList.toggle('klippt', L.klippt[i]) })
    }
    f(); return () => cancelAnimationFrame(id)
  }, [G])
  return <div className="ut-takkar" role="group" aria-label="Strengirnir, taugarnar þínar">{STRENGIR.map((s) => <button key={s.id} type="button" ref={(b) => { e.current[s.id] = b }} className="ut-t" style={{ '--c': s.litur } as CSSProperties} aria-label={`${s.n}. ${s.hreyfir} Lykill ${s.lykill}.`} onContextMenu={(k) => k.preventDefault()}
    onPointerDown={(p) => { try { p.currentTarget.setPointerCapture(p.pointerId) } catch { /* gervismellur */ } nidur(s.id, p.pointerId, true) }} onPointerUp={(p) => upp(p.pointerId)} onPointerCancel={(p) => upp(p.pointerId)} onLostPointerCapture={(p) => upp(p.pointerId)}
    onKeyDown={(k) => { if ((k.key === ' ' || k.key === 'Enter') && !k.repeat) { k.preventDefault(); k.stopPropagation(); nidur(s.id, 2000 + nr(s.id)) } }} onKeyUp={(k) => { if (k.key === ' ' || k.key === 'Enter') upp(2000 + nr(s.id)) }}>
    <span className="ut-kula">{MYND(s.litur)}</span><b>{s.n}</b><kbd>{s.lykill}</kbd></button>)}
    <button type="button" className="ut-t ut-skaeri" aria-pressed={skaer} onClick={() => setSkaer(!skaer)}><span className="ut-kula">{SKAERI}</span><b>Skærin</b><kbd>k</kbd></button></div>
}
function skilabod(L: Leikur, id: Id) { const s = STRENGIR[nr(id)]; if (L.fasi === 'spil') { L.ath = `${s.n} klippt. ${s.klippaFyrirsogn}.`; L.athT = 4.5 } }
