import { hljodkerfi } from '../../eyra/hljod'
/** Lítið spiladósarlag, samið fyrir leikinn. Takturinn fylgir hraða líkamans og tónhæðin líka, eins og plata á röngum hraða. */
const LAG = [0, 4, 7, 12, 9, 7, 4, 7, 5, 9, 12, 9, 7, 4, 2, -1], BASSI = [-24, -17, -19, -17]
let naest = 0, i = 0
export function spilaLag(dt: number, r: number) {
  naest -= dt * Math.max(0.15, r) * 3.6; if (naest > 0) return
  naest = Math.max(0, naest + 1); const c = hljodkerfi(), t = c.currentTime, h = Math.max(0.5, Math.min(1.75, r ** 0.45)), lengd = 0.42 / Math.max(0.35, Math.min(1.6, r))
  const nota = (hv: number, v: number, l: number, teg: OscillatorType) => { const o = c.createOscillator(), g = c.createGain(); o.type = teg; o.frequency.value = 523.25 * 2 ** (hv / 12) * h; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0008, t + l); o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + l + 0.05) }
  nota(LAG[i % 16], 0.045, lengd * 1.6, 'triangle'); if (i % 4 === 0) nota(BASSI[(i >> 2) % 4], 0.04, lengd * 3, 'sine'); i++
}
