import { useEffect, useMemo, useRef, type RefObject } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { beltid, GULLID, SEXFALT, THRJATIUOGSEX, TOPPTIMI, type Egg } from './egg-likan'
import { LITIR, type Stada } from './egg-svid'

export const kla = (x: number, n = 1) => x.toFixed(n).replace('.', ',')
const LINUR = [['est', 'Estrógen'], ['pro', 'Prógesterón'], ['fsh', 'FSH'], ['lh', 'LH'], ['inh', 'Inhibín']] as const
const KV: Record<(typeof LINUR)[number][0], (x: number) => number> = { est: (x) => 0.04 + x * 0.72, pro: (x) => 0.02 + x * 0.68, fsh: (x) => 0.05 + x * 0.42, inh: (x) => 0.02 + x * 0.4, lh: (x) => 0.03 + (x / 9.5) * 0.92 }
const lokadagur = (e: Egg) => Math.max(28, e.dEgglos ? e.dEgglos + 14.8 : 0, e.fasi === 'lok' ? 0 : e.d)

/** Kúrfurnar fjórar verða til á meðan spilað er. Sama mynd er notuð í lokin. */
export function teikna(svg: SVGSVGElement, e: Egg, b: number, h: number, hs: number) {
  const D = lokadagur(e), X = (d: number) => 8 + ((d - 1) / (D - 1)) * (b - 16), Y = (y: number) => h - 20 - y * (h - 20 - hs), q = (n: string) => svg.querySelector<SVGElement>(`[data-r="${n}"]`)!
  for (const [k] of LINUR) q(k).setAttribute('d', e.saga.map((s, i) => `${i ? 'L' : 'M'}${X(s.d).toFixed(1)} ${Y(KV[k](s[k])).toFixed(1)}`).join('') || 'M0 0')
  const s = (n: string, o: Record<string, number>) => { for (const k in o) q(n).setAttribute(k, String(o[k])) }
  s('raud', { x: X(1), width: X(5) - X(1), y: hs, height: h - 20 - hs }); s('nu', { x1: X(e.d), x2: X(e.d), y1: hs - 2, y2: h - 18 })
  q('los').style.display = e.dEgglos ? '' : 'none'; if (e.dEgglos) q('los').setAttribute('transform', `translate(${X(e.dEgglos)} ${hs + 4})`)
  svg.querySelectorAll<SVGTextElement>('[data-d]').forEach((t) => t.setAttribute('x', String(X(+t.dataset.d!))))
}
export function Rit({ r, b, h, simi }: { r: RefObject<SVGSVGElement | null>; b: number; h: number; simi: boolean }) {
  return <svg ref={r} className="eggrit" viewBox={`0 0 ${b} ${h}`} width={b} height={h} role="img" aria-label="FSH, LH, estrógen, prógesterón og inhibín dag fyrir dag">
    <rect data-r="raud" rx="4" fill="#ff4a5a" opacity=".16" /><path d={`M8 ${h - 20}H${b - 8}`} stroke="#fdeee9" strokeOpacity=".28" />
    {LINUR.map(([k]) => <path key={k} data-r={k} fill="none" stroke={LITIR[k]} strokeWidth={simi ? 2.2 : 2.8} strokeLinejoin="round" strokeLinecap="round" />)}
    <line data-r="nu" stroke="#fff" strokeOpacity=".7" strokeWidth="1.6" /><g data-r="los"><circle r="6.5" fill="#ffc451" /><circle r="3" cx="-1.6" cy="-1.6" fill="#ffe9b8" /></g>
    {[1, 5, 14, 21, 28].map((d) => <text key={d} data-d={d} y={h - 5} textAnchor={d === 1 ? 'start' : d === 28 ? 'end' : 'middle'}>{d === 1 ? (b > 420 ? 'dagur 1' : '1') : d}</text>)}
  </svg>
}
export const Skyring = () => <p className="eggskyr">{LINUR.map(([k, n]) => <span key={k} style={{ color: LITIR[k] }}>{n}</span>)}</p>

export interface Reitir { rit: RefObject<SVGSVGElement | null>; dag: RefObject<HTMLElement | null>; maelir: RefObject<HTMLDivElement | null>; flis: RefObject<HTMLSpanElement | null>; hring: RefObject<SVGSVGElement | null>; ord: RefObject<HTMLParagraphElement | null> }
/** Skrifar beint í DOM í hverjum ramma, svo React þurfi ekki að teikna aftur. */
export function Maelar({ L, R }: { L: Stada; R: Reitir }) {
  const { camera, size } = useThree(), v = useMemo(() => new THREE.Vector3(), []), q = useRef({ n: 0, f: 0.3, lo: 0.5, hi: 1, lh: 1 })
  useFrame((_, dt) => {
    const e = L.e, s = q.current, u = L.u, k = 1 - Math.exp(-dt * 9), T = (el: Element | null, t: string) => { if (el && el.textContent !== t) el.textContent = t }
    if (R.rit.current && s.n++ % 3 === 0) teikna(R.rit.current, e, u.rit.b, u.rit.h, u.simi ? 20 : 28)
    T(R.dag.current, `${Math.round(e.d)}`)
    const m = R.maelir.current; if (m) {
      const [lo, hi] = beltid(e); s.f += (e.fsh - s.f) * (1 - Math.exp(-dt * 20)); s.lo += (lo - s.lo) * k; s.hi += (hi - s.hi) * k
      m.style.setProperty('--f', `${s.f * 100}%`); m.style.setProperty('--lo', `${s.lo * 100}%`); m.style.setProperty('--hi', `${s.hi * 100}%`); m.classList.toggle('af', e.fasi !== 'fsh')
      const st = e.fsh < lo - 0.02 ? 'lagt' : e.fsh > hi + 0.02 ? 'hatt' : 'gott'; m.dataset.st = e.hafid ? st : ''
      T(R.flis.current, !e.hafid ? '' : st === 'lagt' ? 'Of lítið' : st === 'hatt' ? (e.bu.some((b, i) => i !== e.forysta && b.v > 0) ? 'Hin vaxa líka' : 'Meira en þarf') : 'Mátulegt')
    }
    const h = R.hring.current; if (h) {
      const lh = e.fasi === 'lh', bid = e.hatt > 0 && e.fasi === 'fsh'; h.style.opacity = bid || lh ? '1' : '0'
      v.set(u.kir[0], u.kir[1], 0.3).project(camera); h.style.transform = `translate(${((v.x + 1) / 2) * size.width}px,${((1 - v.y) / 2) * size.height}px) translate(-50%,-50%)`
      const c = lh ? Math.min(1, e.hledsla) : e.hatt / THRJATIUOGSEX, $ = <E extends Element>(n: string) => h.querySelector<E>(`[data-h="${n}"]`)!; h.classList.toggle('lh', lh); h.classList.toggle('mark', lh && e.hledsla >= GULLID[0] && e.hledsla <= GULLID[1])
      $<SVGCircleElement>('a').style.strokeDasharray = `${c * 100} 100`; s.lh += (e.lh - s.lh) * (1 - Math.exp(-dt * 12)); $<SVGCircleElement>('m').style.strokeDasharray = `${Math.min(1, (s.lh - 1) / (SEXFALT - 1)) * 100} 100`
      T($('x'), lh ? `LH ×${kla(s.lh)}` : ''); T($('t'), lh ? `upp í ×${SEXFALT}` : '')
    }
    const o = R.ord.current; if (o && e.fasi === 'toppur' && e.tf > 0.9) { T(o, `${Math.min(16, Math.floor(((e.tf - 0.9) / (TOPPTIMI - 0.9)) * 16.9))} klst. eftir toppinn`); o.className = 'eggord klst' } else if (o?.classList.contains('klst')) { o.className = 'eggord'; o.textContent = '' }
  })
  return null
}
/** Stutt upphrópun á miðju sviðinu. */
export function kalla(o: HTMLElement | null, t: string, fl = '') { if (!o || o.classList.contains('klst')) return; o.textContent = t; o.className = 'eggord'; void o.offsetWidth; o.className = `eggord nu ${fl}` }
export function Lokarit({ e }: { e: Egg }) {
  const r = useRef<SVGSVGElement>(null); useEffect(() => { if (r.current) teikna(r.current, e, 330, 124, 14) }, [e])
  return <figure className="egglokarit"><Rit r={r} b={330} h={124} simi={false} /><Skyring /></figure>
}
