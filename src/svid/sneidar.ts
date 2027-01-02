/** Þungur reikningur sem er unninn í stuttum bútum, svo síðan frjósi ekki. Hann er skrifaður sem generator og yield má gera hlé. */
export type Verk<T> = Generator<void, T>
/** Klárar verkið í einum rykk. */
export function keyra<T>(v: Verk<T>): T { for (;;) { const r = v.next(); if (r.done) return r.value } }

interface Stada { buid: boolean; v?: unknown; villa?: unknown; p?: Promise<void> }
const GEYMT = new Map<string, Stada>(), BUTUR = 9
/** Skilar því sem verkið gaf. Sé það ekki búið bíður Suspense eftir því. Hvert verk er unnið einu sinni og geymt undir lyklinum. */
export function iSneidum<T>(lykill: string, verk: () => Verk<T>): T {
  let s = GEYMT.get(lykill)
  if (!s) {
    const g = verk(), n: Stada = { buid: false }; s = n; GEYMT.set(lykill, n)
    n.p = new Promise<void>((ok) => {
      const butur = () => {
        try { const t = performance.now(); do { const r = g.next(); if (r.done) { n.v = r.value; n.buid = true; ok(); return } } while (performance.now() - t < BUTUR) } catch (e) { n.villa = e; ok(); return }
        setTimeout(butur, 0)
      }
      setTimeout(butur, 0)
    })
  }
  if (s.villa) throw s.villa
  if (!s.buid) throw s.p
  return s.v as T
}
