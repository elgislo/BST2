/** Einfaldaða augað úr Guyton: einn brotflötur 17 mm framan við sjónhimnuna og 59 D þegar horft er langt. Allar tölur eru í díoptrum og metrum. */
export const FJAR = 59
/** Mesta stilling eftir aldri: um 14 D hjá barni, undir 2 D um 45 til 50 ára og engin við sjötugt. */
export function stillingEftirAldri(a: number) { const T: [number, number][] = [[8, 14], [20, 10.5], [30, 7.6], [40, 4.2], [47, 1.9], [60, 0.6], [70, 0]]; if (a <= 8) return 14; for (let i = 1; i < T.length; i++) if (a <= T[i][0]) { const [a0, d0] = T[i - 1], [a1, d1] = T[i]; return d0 + ((d1 - d0) * (a - a0)) / (a1 - a0) } return 0 }
/** e er sjónlagsgalli (nærsýni neikvæð), g styrkur glers, v = 1/fjarlægð, hamark er mesta stilling. */
export function stilla({ e = 0, g = 0, v, hamark }: { e?: number; g?: number; v: number; hamark: number }) {
  const tharf = e - g + v, a = Math.min(hamark, Math.max(0, tharf)), skekkja = a - tharf   // jákvæð skekkja: brotið er of mikið og fókusinn lendir framan við sjónhimnuna
  const mynd = 1000 / (FJAR + a + g - v), sjona = 1000 / (FJAR + e)
  return { tharf, a, skekkja, mynd, sjona }
}
export const tala = (x: number, n = 1) => String(+x.toFixed(n)).replace('.', ',')
export const D = (x: number) => `${tala(Math.abs(x))} D`
export const metrar = (m: number) => (m >= 5.5 ? 'langt í burtu' : m >= 1 ? `${tala(m)} m` : `${Math.round(m * 100)} cm`)
