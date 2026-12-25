/** Einföld líkön af minni, án React. Tölurnar sýna mynstrið. Aðeins gleymskuferillinn er byggður á mælingum. */

/* ---------- Ein minning: hver heldur brotunum saman? ---------- */
/** Hve sterkt drekinn og börkurinn tengja brot minningar sem er d daga gömul. */
export const drekinn = (d: number) => 0.12 + 0.88 * Math.exp(-((d / 900) ** 0.75))
export const borkurinn = (d: number) => 0.95 * (1 - Math.exp(-((d / 800) ** 0.8)))
/** Hve mikið kemur fram þegar eitt brot kveikir á hinum, 0 til 1. */
export const upprifjun = (d: number, dreki: boolean) => 1 - (1 - (dreki ? drekinn(d) : 0)) * (1 - borkurinn(d))
export const ALDUR: [number, string][] = [[0, 'rétt áðan'], [1, '1 dagur'], [30, '1 mánuður'], [365, '1 ár'], [1825, '5 ár'], [7300, '20 ár']]
/** Sleðinn er í þrepum en ferlarnir á milli þeirra eru samfelldir. */
export const dagar = (u: number) => { const i = Math.min(ALDUR.length - 2, Math.floor(u)), f = u - i, a = ALDUR[i][0], b = ALDUR[i + 1][0]; return i === 0 ? f * b : a * (b / a) ** f }

/* ---------- Gleymska ---------- */
/** Jafna Ebbinghaus sjálfs: b = 100k/((log t)^c + k), t í mínútum. */
const ebb = (dag: number) => { const t = Math.max(1.02, dag * 1440); return 1.84 / (Math.log10(t) ** 1.25 + 1.84) }
/** Mælingar Ebbinghaus, dagar og sparnaður (tafla 3 í Murre og Dros 2015). */
export const MAELT: [number, number][] = [[20 / 1440, 0.582], [1 / 24, 0.442], [9 / 24, 0.358], [1, 0.337], [2, 0.278], [6, 0.254], [31, 0.211]]
/** Hve mikið situr eftir á degi d þegar rifjað er upp á dögunum r. Hver upprifjun hægir á gleymskunni, meira ef eitthvað var farið að dofna. */
export function eftir(d: number, r: number[]) {
  let sidast = 0, S = 1
  for (const x of r) { if (x > d) break; const nu = ebb((x - sidast) / S); S *= 1 + 9 * (1 - nu) ** 2.2; sidast = x }
  return ebb((d - sidast) / S)
}

/* ---------- Taugamót: hve mikið breytist styrkurinn ---------- */
export type Runa = 'eitt' | 'hratt' | 'haegt'
export const MORK: [number, number] = [0.45, 1.9]
export const breyting = (r: Runa, nmda: boolean) => (!nmda ? 0 : r === 'hratt' ? 0.45 : r === 'haegt' ? -0.3 : 0)

/* ---------- Talnaröð ---------- */
/** Slembin röð án sömu tölu tvisvar í röð. */
export function talnarod(n: number, slembi: () => number = Math.random) { const o: number[] = []; while (o.length < n) { const x = Math.floor(slembi() * 10); if (x !== o[o.length - 1]) o.push(x) } return o }
