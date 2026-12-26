import { useEffect, useRef } from 'react'
import { band, DAGAR, framundan, KULDI, type Stada } from './hradi-likan'

/** Teiknar leikinn sem filmuræmu: græna bandið er réttur hraði, línan er það sem gerðist og droparnir eru það sem þú kreistir. */
export function teikna(c: HTMLCanvasElement, s: Stada, { spa, uppgjor }: { spa?: boolean; uppgjor?: boolean }) {
  const x = c.getContext('2d'); if (!x) return
  const d = Math.min(2, devicePixelRatio), b = c.clientWidth, h = c.clientHeight; if (!b || !h) return
  if (c.width !== Math.round(b * d)) { c.width = Math.round(b * d); c.height = Math.round(h * d) }
  x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, b, h)
  const g = 9, X = (t: number) => 6 + (t / DAGAR) * (b - 12), Y = (v: number) => h - g - 4 - (Math.min(2.45, v) / 2.45) * (h - 2 * g - 8)
  x.fillStyle = '#14090d'; x.beginPath(); x.roundRect(0, 0, b, h, 7); x.fill()
  const fas = uppgjor ? 0 : (s.t * 9) % 12; x.fillStyle = 'rgba(253,238,233,.5)'; for (let i = -1; i * 12 < b + 12; i++) { const q = i * 12 - fas + 3; for (const y of [2.5, h - 6.5]) { x.beginPath(); x.roundRect(q, y, 6.5, 4, 1.2); x.fill() } }
  x.save(); x.beginPath(); x.rect(0, g, b, h - 2 * g); x.clip(); x.fillStyle = '#2a141b'; x.fillRect(0, g, b, h - 2 * g)
  const kl = x.createLinearGradient(X(KULDI[0] - 3), 0, X(KULDI[1] + 3), 0); kl.addColorStop(0, 'rgba(120,180,255,0)'); kl.addColorStop(0.2, 'rgba(120,180,255,.28)'); kl.addColorStop(0.8, 'rgba(120,180,255,.28)'); kl.addColorStop(1, 'rgba(120,180,255,0)'); x.fillStyle = kl; x.fillRect(X(KULDI[0] - 3), g, X(KULDI[1] + 3) - X(KULDI[0] - 3), h)
  x.fillStyle = 'rgba(96,214,142,.38)'; x.beginPath(); for (let t = 0; t <= DAGAR; t++) x.lineTo(X(t), Y(band(t)[1])); for (let t = DAGAR; t >= 0; t--) x.lineTo(X(t), Y(band(t)[0])); x.fill()
  x.strokeStyle = 'rgba(253,238,233,.16)'; x.lineWidth = 1; for (let t = 7; t < DAGAR; t += 7) { x.beginPath(); x.moveTo(X(t), g); x.lineTo(X(t), h - g); x.stroke() }
  // Snjókornið segir frá kuldanum áður en hann kemur.
  x.strokeStyle = '#d6e9ff'; x.lineWidth = 1.6; const kx = X((KULDI[0] + KULDI[1]) / 2), ky = g + 11; for (let a = 0; a < 3; a++) { const cs = Math.cos((a * Math.PI) / 3) * 6, sn = Math.sin((a * Math.PI) / 3) * 6; x.beginPath(); x.moveTo(kx - cs, ky - sn); x.lineTo(kx + cs, ky + sn); x.stroke() }
  for (const k of s.kreist) { const r = Math.min(6, 1.6 + Math.sqrt(k.m) * 6.5); x.fillStyle = '#b9ea3c'; x.beginPath(); x.arc(X(k.t), h - g - r - 1, r, 0, 7); x.fill() }
  if (spa && !s.lok) { x.setLineDash([2, 4]); x.strokeStyle = '#ffe2a0'; x.lineWidth = 2; x.beginPath(); for (const p of framundan(s)) x.lineTo(X(p.t), Y(p.X)); x.stroke(); x.setLineDash([]) }
  x.lineWidth = uppgjor ? 3 : 2.6; x.lineJoin = 'round'; for (let i = 1; i < s.saga.length; i++) { const p = s.saga[i - 1], q = s.saga[i], [l, u] = band(q.t); x.strokeStyle = q.X < l ? '#7cc6ff' : q.X > u ? '#ff6a4a' : '#eafff2'; x.beginPath(); x.moveTo(X(p.t), Y(p.X)); x.lineTo(X(q.t), Y(q.X)); x.stroke() }
  const e = s.saga.at(-1)!; x.fillStyle = '#fff'; x.beginPath(); x.arc(X(s.t), Y(s.lok ? e.X : s.X), 4.5, 0, 7); x.fill()
  if (!uppgjor) { x.fillStyle = 'rgba(255,255,255,.7)'; x.fillRect(X(s.t) - 0.75, g, 1.5, h - 2 * g) }
  x.restore()
  if (uppgjor && s.lok === 'hratt') { const m = versta(s); if (m) { const a = X(m.kreist), q = X(m.topp), y = h - g - 16, y2 = Y(m.X) - 7; x.strokeStyle = '#ffc45a'; x.lineWidth = 2; x.setLineDash([4, 4]); x.beginPath(); x.moveTo(a, y); x.quadraticCurveTo(a, y2 - 4, q - 4, y2); x.stroke(); x.setLineDash([]); x.fillStyle = '#ffc45a'; x.beginPath(); x.moveTo(q + 2, y2 + 1); x.lineTo(q - 7, y2 - 4); x.lineTo(q - 6, y2 + 5); x.fill() } }
}
/** Hvenær var mest kreist og hvenær áhrifin urðu mest. */
export function versta(s: Stada) {
  if (!s.kreist.length) return null
  let kreist = 0, mest = 0; for (const k of s.kreist) { const n = s.kreist.filter((q) => q.t >= k.t && q.t < k.t + 6).reduce((a, q) => a + q.m, 0); if (n > mest) { mest = n; kreist = k.t } }
  const t = s.saga.reduce((a, p) => (p.X > a.X ? p : a)); return { kreist, mest, topp: t.t, X: t.X }
}
export function Uppgjor({ s }: { s: Stada }) {
  const c = useRef<HTMLCanvasElement>(null)
  useEffect(() => { const f = () => c.current && teikna(c.current, s, { uppgjor: true }); f(); const o = new ResizeObserver(f); if (c.current) o.observe(c.current); return () => o.disconnect() }, [s])
  return <canvas ref={c} className="hrad-uppgjor" role="img" aria-label="Hraðinn yfir vikurnar níu. Græna bandið er réttur hraði, grænu droparnir sýna hvenær þú kreistir." />
}
export const merkiHrada = (r: number) => `${(Math.round(r * 10) / 10).toFixed(1).replace('.', ',')}×`
