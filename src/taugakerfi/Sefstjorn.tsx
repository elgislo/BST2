import { useEffect, useRef, type ReactNode, type RefObject } from 'react'
import { HR } from '../svid/hradi'
import { LIT_T } from '../heili/Senur'
import type { Sef } from './Sefsvid'
import { draga, hjarta, NOG, pulsvandi, ROD, sleppa, stod, virk, yta, type Skila, type Stod } from './sefhermun'

type Hand = 'smella' | 'nidur' | 'halda' | 'hringur' | 'hlidar'
/** Handtakið á hverri stöð, taugin og það sem hún gerir. */
export const VERK: Record<Stod, { hand: Hand; sogn: string; taug: string; stutt: string; litur: string }> = {
  ro: { hand: 'smella', sogn: 'Smelltu á hjartað', taug: 'Flökkutaugin (X) hægir á því', stutt: 'Hjartað', litur: '#ff7d8c' },
  munnur: { hand: 'smella', sogn: 'Smelltu í rólegum takti', taug: 'Taugar VII og IX kveikja á munnvatninu', stutt: 'Munnvatn', litur: '#8fdcff' },
  velinda: { hand: 'nidur', sogn: 'Strjúktu bitann niður', taug: 'Flökkutaugin (X) knýr bylgjuna', stutt: 'Vélindað', litur: '#ff9d7a' },
  loka: { hand: 'halda', sogn: 'Haltu inni, slepptu svo', taug: 'Flökkutaugin (X) slakar á hringvöðvanum', stutt: 'Hringvöðvinn', litur: '#ff6f7d' },
  magi: { hand: 'hringur', sogn: 'Hrærðu í hringi', taug: 'Flökkutaugin (X) herðir á maganum', stutt: 'Maginn', litur: '#e8b04c' },
  skeifa: { hand: 'smella', sogn: 'Smelltu þegar maukið er í hringnum', taug: 'Flökkutaugin (X) hjálpar gallblöðru og brisi', stutt: 'Gall og bris', litur: '#a8d23c' },
  tharmar: { hand: 'hlidar', sogn: 'Strjúktu til hægri og vinstri', taug: 'Flökkutaugin (X) herðir á þörmunum', stutt: 'Þarmarnir', litur: '#ffc45a' },
  bladra: { hand: 'halda', sogn: 'Haltu inni', taug: 'Hér er þvag úr nýrunum, ekki bitinn. Taugar frá S2–4 tæma blöðruna', stutt: 'Blaðran', litur: '#ffe25a' },
}
const SKILA: Record<Skila, string> = { slef: 'Of ört. Munnvatnið lekur út.', framhja: 'Of hratt. Bylgjan fór fram úr bitanum.', syra: 'Of lengi opið. Magasýra fór upp í vélindað.', missti: 'Ekkert mauk við opið. Bíddu eftir því.', rong: '', snemma: 'Bíddu. Klósettið er á leiðinni.', gelt: 'Hundurinn gelti og adrenalínið jókst. Róaðu hjartað.', stopp: 'Of mörg boð. Hjartað stoppaði.', ot: 'Úps. Aðeins of snemmt.' }
/** Hornið á nálinni: hægt til vinstri, hratt til hægri. */
const horn = (p: number) => -118 + 236 * Math.min(1, Math.max(0, (p - 28) / 137))
const bogi = (a: number, b: number, r = 44) => { const P = (g: number) => { const x = ((g - 90) * Math.PI) / 180; return `${(50 + r * Math.cos(x)).toFixed(2)} ${(50 + r * Math.sin(x)).toFixed(2)}` }; return `M${P(a)}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${P(b)}` }
const G1 = horn(52), G2 = horn(100)

function Handmynd({ hand }: { hand: Hand }) {
  const slod: Record<Hand, ReactNode> = { smella: <><circle className="sf-b1" cx="32" cy="26" r="9" /><circle className="sf-b2" cx="32" cy="26" r="9" /></>, halda: <circle className="sf-hl" cx="32" cy="26" r="15" pathLength={100} />, nidur: <path className="sf-or" d="M32 8v38m-7-8 7 8 7-8" />, hringur: <path className="sf-or" d="M47 24a15 15 0 1 1-6-10m1-8-1 9-9-2" />, hlidar: <path className="sf-or" d="M8 26h48M16 18l-8 8 8 8m32-16 8 8-8 8" /> }
  return <svg viewBox="0 0 64 64" className={`sf-mynd sf-${hand}`} aria-hidden="true">{slod[hand]}<g className="sf-hond"><path d="M28 28c0-5 7-5 7 0v11l9 2c4 1 6 3 5 7l-2 11H31l-9-13c-2-4 3-6 6-3z" fill="#fff4ec" stroke="#3a1420" strokeWidth="2.400" strokeLinejoin="round" /></g></svg>
}

export function Stjorn({ G, spil }: { G: RefObject<Sef>; spil: boolean }) {
  const rot = useRef<HTMLDivElement>(null), hj = useRef<HTMLButtonElement>(null), nal = useRef<SVGGElement>(null), astand = useRef<HTMLElement>(null), strigi = useRef<HTMLCanvasElement>(null), fing = useRef<HTMLDivElement>(null), bod = useRef<HTMLParagraphElement>(null), skuggi = useRef<HTMLDivElement>(null), spjold = useRef<Partial<Record<Stod, HTMLDivElement | null>>>({}), hendur = useRef<Partial<Record<Hand, HTMLSpanElement | null>>>({}), framv = useRef<HTMLElement>(null), stada = useRef(spil), slag = useRef(9), P = useRef<{ id: number; x: number; y: number; ax: number; ay: number; h: number | null } | null>(null)
  stada.current = spil
  const sla = () => { if (!stada.current || HR.stopp) return; hjarta(G.current.s); slag.current = 0; const b = hj.current; b?.classList.remove('slag'); void b?.offsetWidth; b?.classList.add('slag') }
  useEffect(() => {
    // Hjartað á H. Bilslá eða ör er höndin á líffærinu.
    const erBil = (k: KeyboardEvent) => k.key === ' ' || k.key.startsWith('Arrow'), n = (k: KeyboardEvent) => { if (k.ctrlKey || k.metaKey || k.altKey || !stada.current) return; if (/^[h1]$/i.test(k.key)) { if (!k.repeat) sla() } else if (erBil(k)) { k.preventDefault(); if (!k.repeat && !HR.stopp) yta(G.current.s, true) } }, u = (k: KeyboardEvent) => { if (erBil(k) && G.current.s.lykill) sleppa(G.current.s) }
    const m = rot.current?.closest('.leiksvid')?.querySelector<HTMLElement>('.svidsmynd')
    const d = (p: PointerEvent) => { if (!stada.current) return; p.stopPropagation(); if (HR.stopp || P.current) return; P.current = { id: p.pointerId, x: p.clientX, y: p.clientY, ax: p.clientX, ay: p.clientY, h: null }; yta(G.current.s) }
    const f = (p: PointerEvent) => { const q = P.current; if (!q || q.id !== p.pointerId) return; const H = innerHeight, dx = p.clientX - q.x, dy = p.clientY - q.y; q.x = p.clientX; q.y = p.clientY; let th = 0; const bx = q.x - q.ax, by = q.y - q.ay; if (Math.hypot(bx, by) >= 7) { const h = Math.atan2(by, bx); if (q.h !== null) { th = h - q.h; if (th > Math.PI) th -= 2 * Math.PI; if (th < -Math.PI) th += 2 * Math.PI } q.h = h; q.ax = q.x; q.ay = q.y } if (!HR.stopp) { if (!G.current.s.nidri && stod(G.current.s) !== 'skeifa' && stod(G.current.s) !== 'munnur') yta(G.current.s); draga(G.current.s, dx / H, dy / H, th) } }
    const e = (p: PointerEvent) => { if (P.current?.id === p.pointerId) { P.current = null; if (!G.current.s.lykill) sleppa(G.current.s) } }, allt = () => { P.current = null; sleppa(G.current.s) }, engin = (t: Event) => { if (stada.current) t.preventDefault() }
    addEventListener('keydown', n); addEventListener('keyup', u); addEventListener('blur', allt); m?.addEventListener('pointerdown', d, true); m?.addEventListener('contextmenu', engin); m?.addEventListener('wheel', engin, { capture: true, passive: false }); addEventListener('pointermove', f); addEventListener('pointerup', e); addEventListener('pointercancel', e)
    return () => { allt(); removeEventListener('keydown', n); removeEventListener('keyup', u); removeEventListener('blur', allt); m?.removeEventListener('pointerdown', d, true); m?.removeEventListener('contextmenu', engin); m?.removeEventListener('wheel', engin, true); removeEventListener('pointermove', f); removeEventListener('pointerup', e); removeEventListener('pointercancel', e) }
  }, [])
  useEffect(() => { P.current = null; if (!spil) sleppa(G.current.s) }, [spil, G])
  useEffect(() => {
    let id = 0, sidast = performance.now(), stod0 = '', sogn0 = ''
    const f = (nu: number) => {
      id = requestAnimationFrame(f); const dt = Math.min(0.05, (nu - sidast) / 1000), g = G.current, s = g.s, q = stod(s), leikur = g.fasi === 'spil', c = strigi.current, x = c?.getContext('2d'), W = innerWidth, H = innerHeight, d = Math.min(2, devicePixelRatio); sidast = nu; slag.current += dt
      const vandi = pulsvandi(s), b = hj.current
      if (b) { const p = s.stopp > 0 ? 28 : s.puls; nal.current?.setAttribute('transform', `rotate(${horn(p).toFixed(1)} 50 50)`); b.style.setProperty('--slag', `${(60 / Math.max(46, s.puls)).toFixed(2)}s`); b.classList.toggle('stopp', s.stopp > 0); b.dataset.vandi = vandi ?? ''; b.classList.toggle('kalla', leikur && vandi === 'hratt' && s.v < 0.75 && s.stopp <= 0); const t = s.stopp > 0 ? 'Stopp' : vandi === 'hratt' ? 'Of hratt' : vandi === 'haegt' ? 'Of hægt' : 'Rólegt'; if (astand.current && astand.current.textContent !== t) astand.current.textContent = t }
      if (skuggi.current) { skuggi.current.style.opacity = leikur ? String(s.stopp > 0 ? 0.9 : Math.max(0, s.oroi - 0.2) * 0.95) : '0'; skuggi.current.classList.toggle('kalt', s.stopp > 0) }
      // Spjaldið með handtakinu.
      const bidur = q === 'bladra' && s.st < NOG, sogn = bidur ? 'Haltu í þér …' : q === 'loka' && s.fr >= 1 ? 'Slepptu núna!' : VERK[q].sogn
      if (stod0 !== q) { stod0 = q; for (const k of ROD) spjold.current[k]?.classList.toggle('virk', k === q); const m = VERK[q].hand; for (const k of Object.keys(hendur.current) as Hand[]) hendur.current[k]?.classList.toggle('virk', k === m); rot.current?.classList.toggle('ro', q === 'ro') }
      const e = spjold.current[q]?.querySelector('b'); if (e && sogn0 !== q + sogn) { sogn0 = q + sogn; e.textContent = sogn; e.style.color = q === 'loka' && s.fr >= 1 ? '#d8f04a' : '' }
      framv.current?.style.setProperty('--f', s.fr.toFixed(3)); rot.current?.classList.toggle('buid', g.fasi === 'lok')
      // Fingurinn við líffærið sýnir handtakið þar til það er komið í gang.
      const M = g.skjar.mid, F = fing.current, tharf = leikur && virk(s) && !bidur && q !== 'ro' && !s.nidri && (s.fr < 0.13 || s.idja > 2.2) && s.st > 0.15 && (q !== 'skeifa' || s.mauk.some((m) => !m.hitt && Math.abs(m.u - 0.5) < 0.125))
      if (F && M) { F.style.transform = `translate(${M[0]}px,${M[1]}px)`; F.classList.toggle('synd', tharf) }
      const k = s.skila, B = bod.current, t = leikur && k && s.t - k.t < 2.6 ? SKILA[k.k] : ''
      if (B) { if (t && B.textContent !== t) { B.textContent = t; B.dataset.k = k!.k } B.classList.toggle('synd', !!t) }
      if (!c || !x) return
      if (c.width !== W * d || c.height !== H * d) { c.width = W * d; c.height = H * d } x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, W, H); if (!leikur) return
      x.lineCap = 'round'; x.globalCompositeOperation = 'lighter'
      const lina = (x0: number, y0: number, x1: number, y1: number, litur: string, u0: number, u1: number, br: number, al: number) => { const yb = y0 - (y0 - y1) * 0.45; x.beginPath(); for (let i = 0; i <= 18; i++) { const u = u0 + ((u1 - u0) * i) / 18, v = 1 - u, A = v * v * v, Bz = 3 * v * v * u, C = 3 * v * u * u, D = u * u * u, px = A * x0 + Bz * x0 + C * x1 + D * x1, py = A * y0 + Bz * yb + C * (yb + 40) + D * y1; if (i) x.lineTo(px, py); else x.moveTo(px, py) } x.strokeStyle = litur; x.globalAlpha = al; x.lineWidth = br; x.stroke() }
      const st = g.skjar.stofn, mn = g.skjar.maena
      if (b && st) { const r = b.getBoundingClientRect(), x0 = r.left + r.width / 2, y0 = r.top + 6; lina(x0, y0, st[0], st[1], LIT_T.sefF, 0, 1, 1.6, 0.34); const u = slag.current / 0.22; if (u < 1.5) { lina(x0, y0, st[0], st[1], LIT_T.sefF, Math.max(0, u - 0.5), Math.min(1, u), 8, 0.25); lina(x0, y0, st[0], st[1], '#d8efff', Math.max(0, u - 0.3), Math.min(1, u), 3, 0.95) } }
      const p = P.current, m = q === 'bladra' ? mn : st
      if (p && m && s.nidri && q !== 'ro') { const u = (nu / 260) % 1; lina(p.x, p.y, m[0], m[1], LIT_T.sefF, 0, 1, 2, 0.45); lina(p.x, p.y, m[0], m[1], '#d8efff', Math.max(0, u - 0.18), u, 4, 0.9) }
    }
    f(performance.now()); return () => cancelAnimationFrame(id)
  }, [G])
  return <><div ref={skuggi} className="sf-skuggi" aria-hidden="true" /><canvas ref={strigi} className="fl-taugar" aria-hidden="true" />
    <div ref={fing} className="sf-fingur" aria-hidden="true">{(['smella', 'nidur', 'halda', 'hringur', 'hlidar'] as const).map((h) => <span key={h} ref={(e) => { hendur.current[h] = e }}><Handmynd hand={h} /></span>)}</div>
    <p ref={bod} className="sf-bod" role="status" />
    <div ref={rot} className={`sf-stjorn ${spil ? '' : 'falid'}`} inert={!spil}>
      <button ref={hj} type="button" className="sf-hjarta" aria-label="Róa hjartað með flökkutauginni" onContextMenu={(k) => k.preventDefault()} onPointerDown={(p) => { p.stopPropagation(); sla() }} onKeyDown={(k) => { if (k.key === 'Enter' && !k.repeat) { k.preventDefault(); sla() } }}>
        <span><svg viewBox="0 0 100 100" aria-hidden="true"><path d={bogi(-118, G1 - 3)} className="sf-blar" /><path d={bogi(G1, G2)} className="sf-graenn" /><path d={bogi(G2 + 3, 118)} className="sf-raudur" /><g className="sf-hj"><path d="M50 72C33 61 28 53 28 44.500 28 37 33.500 32 39.500 32c4.700 0 8.300 2.600 10.500 6.500C52.200 34.600 55.800 32 60.500 32 66.500 32 72 37 72 44.500 72 53 67 61 50 72z" fill="#ff6f80" /><path d="M36 38c-2.500 1.200-3.600 3.500-3.200 6.500" stroke="#fff" strokeWidth="2.800" fill="none" strokeLinecap="round" opacity=".6" /></g><g ref={nal}><path d="M50 1.500 55.500 14h-11z" fill="#fff" stroke="#24101a" strokeWidth="1.600" /></g></svg></span>
        <b>Róa hjartað</b><small ref={astand} /><kbd>H</kbd></button>
      <div className="sf-verk"><i ref={framv} /><div className="sf-spjold">{ROD.map((k) => <div key={k} ref={(e) => { spjold.current[k] = e }}><Handmynd hand={VERK[k].hand} /><p><b>{VERK[k].sogn}</b><small>{VERK[k].taug}</small></p></div>)}</div><kbd>bilslá</kbd></div>
    </div></>
}

const X = (u: number) => 16 + u * 226
/** Leið bitans efst á skjánum og hundurinn á leið að diskinum. */
export function Leidin({ G }: { G: RefObject<Sef> }) {
  const b = useRef<SVGGElement>(null), h = useRef<SVGGElement>(null), l = useRef<SVGPathElement>(null), d = useRef<(SVGCircleElement | null)[]>([]), n = useRef<HTMLSpanElement>(null)
  useEffect(() => { let id = 0, u = 0; const f = () => { id = requestAnimationFrame(f); const s = G.current.s, m = s.lok === 'vann' ? 7 : Math.max(0, Math.min(7, s.i - 1 + (s.i ? s.fr : 0) + (s.i ? 0.0 : 0))); u += (m - u) * 0.12; b.current?.setAttribute('transform', `translate(${X(u / 7).toFixed(1)} 20)`); l.current?.setAttribute('stroke-dasharray', `${((u / 7) * 100).toFixed(1)} 200`); d.current.forEach((c, i) => c?.setAttribute('fill', s.i > i + 1 || s.lok === 'vann' ? '#ffd98a' : s.i === i + 1 ? '#fff' : '#5b3a44')); h.current?.setAttribute('transform', `translate(${(290 + 58 * s.hundur).toFixed(1)} 19)`); h.current?.classList.toggle('naerri', s.hundur > 0.72); const t = VERK[stod(s)].stutt; if (n.current && n.current.textContent !== t) n.current.textContent = t }; f(); return () => cancelAnimationFrame(id) }, [G])
  return <div className="sf-leid" aria-hidden="true"><span ref={n} /><svg viewBox="0 0 400 40"><path d="M16 20H242" stroke="rgba(255,225,215,.28)" strokeWidth="5" strokeLinecap="round" /><path ref={l} d="M16 20H242" pathLength={100} stroke="#ffd98a" strokeWidth="5" strokeLinecap="round" />{[0, 1, 2, 3, 4, 5, 6].map((i) => <circle key={i} ref={(c) => { d.current[i] = c }} cx={X((i + 0.5) / 7)} cy="20" r="4.500" />)}<g ref={b}><circle r="10" fill="#b8492a" stroke="#fff3e2" strokeWidth="2" /><circle cx="-3" cy="-3" r="2.600" fill="#e8c46a" /><circle cx="3.500" cy="2" r="2.200" fill="#7fae44" /></g>
    <path d="M276 32H392" stroke="rgba(255,225,215,.28)" strokeWidth="3" strokeLinecap="round" /><path d="M366 30h26c-2-5-24-5-26 0z" fill="#f3ece2" /><path d="M372 25c4-6 10-6 14 0z" fill="#b8492a" /><g ref={h}><path d="M-8 -2l1-8 5 3h4l5-3 1 8c0 6-3 10-8 10s-8-4-8-10z" fill="#c98a45" /><path d="M-3.500 2.500c0-2.500 7-2.500 7 0s-1 5.500-3.500 5.500-3.500-3-3.500-5.500z" fill="#f3e6d2" /><circle cx="-3" cy="-1" r="1.300" fill="#1c1416" /><circle cx="3" cy="-1" r="1.300" fill="#1c1416" /><circle cy="2.400" r="1.500" fill="#1c1416" /></g></svg></div>
}
