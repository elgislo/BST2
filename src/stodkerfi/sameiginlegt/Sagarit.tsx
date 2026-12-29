import { useEffect, useRef } from 'react'

export interface Lina { v: number; t: string; litur: string }
/** Lifandi rit: hægri brún er núið. saga() og V() eru lesin í hverjum ramma. */
export function Sagarit({ rodir, bil, linur = [], eining, nafn, n = 520 }: { rodir: { saga: () => number[]; litur: string }[]; bil: [number, number]; linur?: Lina[]; eining: (v: number) => string; nafn: string; n?: number }) {
  const ref = useRef<HTMLCanvasElement>(null), p = useRef({ rodir, bil, linur, eining, nafn }); p.current = { rodir, bil, linur, eining, nafn }
  useEffect(() => {
    let id = 0
    const L = '"Schibsted Grotesk Variable", "Schibsted Grotesk", sans-serif'
    const f = () => {
      id = requestAnimationFrame(f); const c = ref.current; if (!c) return
      const { rodir, bil, linur, eining, nafn } = p.current, d = Math.min(2, devicePixelRatio), W = c.clientWidth, H = c.clientHeight
      if (c.width !== Math.round(W * d) || c.height !== Math.round(H * d)) { c.width = Math.round(W * d); c.height = Math.round(H * d) }
      const x = c.getContext('2d')!; x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, W, H)
      const mjo = W < 700, x0 = mjo ? 0 : 150, h = W - (mjo ? 74 : 118), efst = mjo ? 18 : 22, y = (v: number) => H - 6 - ((Math.min(bil[1], Math.max(bil[0], v)) - bil[0]) / (bil[1] - bil[0])) * (H - 12 - efst)
      x.font = `13px ${L}`; x.textBaseline = 'middle'; x.lineJoin = 'round'
      // Heiti ritsins stendur alltaf efst. Í síma koma heiti línanna á eftir því, og þau sem komast ekki fyrir standa við línuna sína.
      x.fillStyle = '#fdeee9'; x.fillText(nafn, x0, 8); let nx = x0 + x.measureText(nafn).width + 14
      if (mjo) for (const l of linur) { const b = x.measureText(l.t).width; x.fillStyle = l.litur; if (nx + b < W) { x.fillText(l.t, nx, 8); nx += b + 12 } else if (H > 90) x.fillText(l.t, x0, y(l.v) - 9) }
      for (const l of linur) { x.strokeStyle = x.fillStyle = l.litur; x.globalAlpha = 0.6; x.lineWidth = 1; x.setLineDash([4, 6]); x.beginPath(); x.moveTo(x0, y(l.v)); x.lineTo(h, y(l.v)); x.stroke(); x.setLineDash([]); x.globalAlpha = 1; if (!mjo) x.fillText(l.t, 0, Math.max(9, Math.min(H - 9, y(l.v)))) }
      rodir.forEach((r, j) => {
        const S = r.saga(), v = S[S.length - 1] ?? bil[0]; x.lineWidth = 2.5; x.strokeStyle = x.fillStyle = r.litur; x.beginPath()
        S.forEach((s, i) => { const px = h - ((S.length - 1 - i) / n) * (h - x0); if (i) x.lineTo(px, y(s)); else x.moveTo(px, y(s)) }); x.stroke()
        x.beginPath(); x.arc(h, y(v), 5, 0, 7); x.fill()
        if (!j) { x.font = `700 ${mjo ? 15 : 19}px ${L}`; x.fillText(eining(v), h + 14, Math.max(12, Math.min(H - 12, y(v)))); x.font = `13px ${L}` }
      })
    }
    f(); return () => cancelAnimationFrame(id)
  }, [])
  return <canvas ref={ref} className="rit ha" role="img" aria-label={nafn} />
}
