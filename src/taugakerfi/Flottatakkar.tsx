import { useEffect, useRef, type CSSProperties, type RefObject } from 'react'
import { HR } from '../svid/hradi'
import { TAUGLITUR } from './Flottalikami'
import type { Flotti } from './Flottasvid'
import { BOD_T, GIRDING, HAND, LEID, nidur, ROD, upp, type Lif } from './flotti'
import { haed } from './flottaheimur'

const HEITI: Record<Lif, string> = { hjarta: 'Örva hjartað', aedar: 'Þrengja kviðæðar', lifur: 'Sykur úr lifur', berkjur: 'Opna berkjur', melting: 'Stöðva meltingu', mergur: 'Adrenalín' }
const HATTUR = { sla: 'Smella oft', halda: 'Halda inni', hlada: 'Halda og sleppa' }
/** Myndin á hverjum takka hreyfist með líffærinu. --e er áhrifin núna og --p slátturinn. */
const MYND: Record<Lif, React.ReactNode> = {
  hjarta: <g className="ft-hj"><path d="M24 40C10 31 6 24 6 17.5 6 11.5 10.5 8 15 8c4 0 7 2.2 9 5.6C26 10.200 29 8 33 8c4.500 0 9 3.500 9 9.500C42 24 38 31 24 40z" fill="var(--c)" /><path d="M13 14c-2 1-3 3-2.600 5.500" stroke="#fff" strokeWidth="2.400" fill="none" strokeLinecap="round" opacity=".6" /></g>,
  aedar: <g fill="none" strokeLinecap="round"><path d="M24 4v11c0 7-10 9-10 28" stroke="#5c2a33" strokeWidth="13" /><path d="M24 4v11c0 7 10 9 10 28" stroke="#5c2a33" strokeWidth="13" /><path className="ft-ae" d="M24 4v11c0 7-10 9-10 28" stroke="var(--c)" /><path className="ft-ae" d="M24 4v11c0 7 10 9 10 28" stroke="var(--c)" /></g>,
  lifur: <g><path d="M4 15c6-6 22-8 34-5 7 2 8 7 3 11-7 5-13 5-18 10-4 4-10 6-14 2C4 28 2 20 4 15z" fill="#a03c32" /><g fill="var(--c)" className="ft-li">{[[14, 20], [24, 16], [33, 15], [18, 29], [27, 23]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3" style={{ '--i': i } as CSSProperties} />)}</g></g>,
  berkjur: <g fill="none" strokeLinecap="round"><path d="M24 4v14M24 18c-1 6-11 5-13 15M24 18c1 6 11 5 13 15M15 25c2 3 3 6 2 12M33 25c-2 3-3 6-2 12" stroke="#4a5a72" strokeWidth="9.500" /><path className="ft-be" d="M24 4v14M24 18c-1 6-11 5-13 15M24 18c1 6 11 5 13 15M15 25c2 3 3 6 2 12M33 25c-2 3-3 6-2 12" stroke="var(--c)" /></g>,
  melting: <g className="ft-ma"><path d="M17 4c1 8-1 10-6 15-6 7-3 20 9 21 12 1 21-8 20-20-.6-8-9-12-14-6-2 2-3 0-2-10z" fill="var(--c)" /><circle cx="18" cy="28" r="3.600" fill="#7a3f1d" /><circle cx="26" cy="31" r="3" fill="#e2bd6a" /><circle cx="31" cy="24" r="2.800" fill="#7da544" /></g>,
  mergur: <g><path d="M10 26c0-9 6-13 14-20 8 7 14 11 14 20 0 5-6 4-14 4s-14 1-14-4z" fill="#6e4313" /><clipPath id="ft-hetta"><path d="M10 26c0-9 6-13 14-20 8 7 14 11 14 20 0 5-6 4-14 4s-14 1-14-4z" /></clipPath><rect className="ft-hl" x="6" y="5" width="36" height="26" fill="var(--c)" clipPath="url(#ft-hetta)" /><path d="M9 33c0 9 7 11 15 11s15-2 15-11c-8 3-22 3-30 0z" fill="#8c342e" /></g>,
}

export function Takkar({ G, spil }: { G: RefObject<Flotti>; spil: boolean }) {
  const e = useRef<Partial<Record<Lif, HTMLButtonElement | null>>>({}), strigi = useRef<HTMLCanvasElement>(null), stada = useRef(spil); stada.current = spil
  const a = (l: Lif) => { if (stada.current && !HR.stopp) { nidur(G.current.s, l); const b = e.current[l]; b?.classList.add('nidri'); if (HAND[l] === 'sla') { b?.classList.remove('slag'); void b?.offsetWidth; b?.classList.add('slag') } } }
  const b = (l: Lif) => { upp(G.current.s, l); e.current[l]?.classList.remove('nidri') }
  useEffect(() => {
    const n = (k: KeyboardEvent) => { const l = ROD[+k.key - 1]; if (l && !k.repeat && !k.ctrlKey && !k.metaKey && !k.altKey) a(l) }, u = (k: KeyboardEvent) => { const l = ROD[+k.key - 1]; if (l) b(l) }, allt = () => ROD.forEach(b)
    addEventListener('keydown', n); addEventListener('keyup', u); addEventListener('blur', allt)
    // Líka hægt að ýta beint á líffærin í líkamanum.
    const s = e.current.hjarta?.closest('.leiksvid')?.querySelector<HTMLElement>('.svidsmynd'); let l: Lif | null = null
    const d = (p: PointerEvent) => { if (!stada.current || l) return; let bd = 38, best: Lif | null = null; for (const q of ROD) { const v = G.current.skjar[q]; if (v) { const r = Math.hypot(v[0] - p.clientX, v[1] - p.clientY); if (r < bd) { bd = r; best = q } } } if (best) { l = best; p.stopPropagation(); a(best) } }, f = () => { if (l) b(l); l = null }
    s?.addEventListener('pointerdown', d, true); addEventListener('pointerup', f); addEventListener('pointercancel', f)
    return () => { allt(); removeEventListener('keydown', n); removeEventListener('keyup', u); removeEventListener('blur', allt); s?.removeEventListener('pointerdown', d, true); removeEventListener('pointerup', f); removeEventListener('pointercancel', f) }
  }, [])
  useEffect(() => { if (!spil) ROD.forEach(b) }, [spil])
  useEffect(() => {
    let id = 0
    const f = () => {
      id = requestAnimationFrame(f); const g = G.current, s = g.s, c = strigi.current, W = innerWidth, H = innerHeight, d = Math.min(2, devicePixelRatio), x = c?.getContext('2d'), leikur = g.fasi === 'spil'
      c?.parentElement?.classList.toggle('fl-buid', g.fasi === 'lok'); const kalla: (Lif | null)[] = !leikur ? [] : s.t < 2.5 && !s.fyrst.hjarta ? ['hjarta'] : g.vandi === 'loft' ? ['berkjur', s.birgdir > 0.6 && !s.ferd.length ? 'mergur' : null] : g.vandi === 'orka' ? ['lifur'] : [g.vandi]
      if (c && x) { if (c.width !== W * d || c.height !== H * d) { c.width = W * d; c.height = H * d } x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, W, H); x.lineCap = 'round'; x.globalCompositeOperation = 'lighter' }
      for (const l of ROD) {
        const t = e.current[l]; if (!t) continue
        const ahrif = l === 'mergur' ? (s.halda.mergur ? s.hledsla : s.birgdir) : s.e[l]
        t.style.setProperty('--e', (leikur || g.fasi === 'lok' ? ahrif : 0).toFixed(3)); t.classList.toggle('kalla', kalla.includes(l)); t.classList.toggle('tomt', l === 'mergur' && s.birgdir < 0.12 && !s.halda.mergur)
        if (l === 'hjarta') t.style.setProperty('--slag', `${(60 / Math.max(50, g.L.puls)).toFixed(2)}s`)
        const m = g.skjar.maena; if (!c || !x || !m || !leikur) continue
        // Taugin frá fingrinum upp í mænuna. Boðið hleypur eftir henni og heldur svo áfram inni í líkamanum.
        const r = t.getBoundingClientRect(), x0 = r.left + r.width / 2, y0 = r.top + 4, x1 = m[0], y1 = m[1], yb = y0 - (y0 - y1) * 0.42, P = (u: number): [number, number] => { const v = 1 - u, p = v * v * v, q = 3 * v * v * u, z = 3 * v * u * u, w = u * u * u; return [p * x0 + q * x0 + z * x1 + w * x1, p * y0 + q * yb + z * (yb + 60) + w * y1] }
        const lina = (u0: number, u1: number, br: number, al: number) => { x.beginPath(); for (let i = 0; i <= 16; i++) { const [a, b] = P(u0 + ((u1 - u0) * i) / 16); if (i) x.lineTo(a, b); else x.moveTo(a, b) } x.strokeStyle = TAUGLITUR[l]; x.globalAlpha = al; x.lineWidth = br; x.stroke() }
        lina(0, 1, 1.6, 0.3 + (s.halda[l] ? 0.3 : 0))
        for (const q of s.bod) if (q.l === l) { const u = q.t / BOD_T / 0.34; if (u < 1.4) { lina(Math.max(0, u - 0.5), Math.min(1, u), 7, 0.2); lina(Math.max(0, u - 0.3), Math.min(1, u), 3, 0.95) } }
        if (l === 'mergur' && s.halda.mergur) lina(0, 0.12 + 0.2 * s.hledsla, 3 + 5 * s.hledsla, 0.8)
      }
    }
    f(); return () => cancelAnimationFrame(id)
  }, [])
  return <><canvas ref={strigi} className="fl-taugar" aria-hidden="true" />
    <div className={`fl-takkar ${spil ? '' : 'falid'}`} role="group" aria-label="Taugarnar þínar" inert={!spil}>{ROD.map((l, i) => <button key={l} type="button" ref={(b) => { e.current[l] = b }} className={`ft ft-${HAND[l]}`} style={{ '--c': TAUGLITUR[l] } as CSSProperties} onContextMenu={(k) => k.preventDefault()}
      onPointerDown={(p) => { try { p.currentTarget.setPointerCapture(p.pointerId) } catch { /* gervismellur */ } a(l) }} onPointerUp={() => b(l)} onPointerCancel={() => b(l)} onLostPointerCapture={() => b(l)} onKeyDown={(k) => { if ((k.key === ' ' || k.key === 'Enter') && !k.repeat) { k.preventDefault(); k.stopPropagation(); a(l) } }} onKeyUp={(k) => { if (k.key === ' ' || k.key === 'Enter') b(l) }}>
      <span className="ft-kula"><svg viewBox="0 0 48 48" aria-hidden="true">{MYND[l]}</svg></span><b>{HEITI[l]}</b><small>{HATTUR[HAND[l]]}</small><kbd>{i + 1}</kbd></button>)}</div></>
}

const X = (m: number) => 14 + (Math.max(-13, m) + 13) / (LEID + 13) * 372, Y = (m: number) => 31 - haed(m) * 0.62
const LAND = Array.from({ length: 90 }, (_, i) => { const m = -13 + ((LEID + 13) * i) / 89; return `${X(m).toFixed(1)} ${Y(m).toFixed(1)}` }).join('L')
/** Leiðin heim með hundinum, hlauparanum og tímanum. */
export function Leidin({ G }: { G: RefObject<Flotti> }) {
  const h = useRef<SVGGElement>(null), r = useRef<SVGGElement>(null), b = useRef<SVGPathElement>(null), t = useRef<HTMLSpanElement>(null)
  useEffect(() => { let id = 0; const f = () => { id = requestAnimationFrame(f); const s = G.current.s, u = Math.min(LEID, s.x), d = Math.min(LEID - 4, s.x - (s.x - s.hundur) * 1.6 - 3); h.current?.setAttribute('transform', `translate(${X(d)} ${Y(d)})`); r.current?.setAttribute('transform', `translate(${X(u)} ${Y(u)})`); b.current?.setAttribute('stroke-dasharray', `${((u + 13) / (LEID + 13)) * 100} 200`); if (t.current) t.current.textContent = `${s.t.toFixed(1).replace('.', ',')} s` }; f(); return () => cancelAnimationFrame(id) }, [])
  return <div className="fl-leid" aria-hidden="true"><svg viewBox="0 0 400 46"><path d={`M${LAND}`} fill="none" stroke="rgba(255,225,215,.32)" strokeWidth="3" strokeLinecap="round" /><path ref={b} d={`M${LAND}`} pathLength={100} fill="none" stroke="#fdeee9" strokeWidth="3" strokeLinecap="round" />
    <path d={`M${X(GIRDING) - 4} ${Y(GIRDING) - 9}v9m8-9v9m-11-6h14`} stroke="#d8b23a" strokeWidth="2" fill="none" /><path d="M377 31v-12l9-8 9 8v12z" fill="#e8463f" /><path d="M383.500 31v-7h5v7z" fill="#ffd08a" />
    <g ref={h}><g transform="translate(0 -9)"><path d="M-7 -1l1-7 4 3h4l4-3 1 7c0 5-3 8-7 8s-7-3-7-8z" fill="#c98a45" /><path d="M-3 2c0-2 6-2 6 0s-1 5-3 5-3-3-3-5z" fill="#f3e6d2" /><circle cx="-2.600" cy="-1" r="1.100" fill="#1c1416" /><circle cx="2.600" cy="-1" r="1.100" fill="#1c1416" /><circle cy="1.800" r="1.300" fill="#1c1416" /></g></g>
    <g ref={r}><circle cy="-13" r="3.600" fill="#fdeee9" /><path d="M-4 -14.500h8" stroke="#ff5a2e" strokeWidth="2" /><path d="M0 -9l-1 5-4 3m4-3l4 1.500 1 2.500m-5-8l4 2.500m-4-2.500l-4 1.500" stroke="#fdeee9" strokeWidth="2.200" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g></svg><span ref={t}>0,0 s</span></div>
}
