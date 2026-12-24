// Einfalt líkan af blóðsykri. 1 er eðlilegt gildi. Sýnir hvert gildin stefna (bls. 320–321), ekki mælda styrki.
export type Madur = 'heill' | 't1' | 't2'
export const EFRI = 1.18, NEDRI = 0.82
export const S = { g: 1, i: 0.1, k: 0.12, lifur: 0.55, vodvi: 0.4, matur: 0, hlaup: false, fasta: 0, handvirkt: false, madur: 'heill' as Madur, upptaka: 0, losun: 0, inn: 0, saga: [] as [number, number, number][], t: 0, nu: 0 }
export function nulla(madur: Madur = S.madur, handvirkt = false) {
  Object.assign(S, { g: madur === 'heill' ? 1 : madur === 't1' ? 1.9 : 1.55, i: madur === 't1' ? 0.01 : 0.1, k: 0.1, lifur: madur === 't1' ? 0.25 : 0.55, vodvi: madur === 't1' ? 0.15 : 0.4, matur: 0, hlaup: false, fasta: 0, handvirkt, madur, saga: [], t: 0, nu: 0 })
}
const kl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x))
export const naemi = () => (S.madur === 't2' ? 0.28 : 1)
export function tif(dt: number) {
  S.nu += dt
  if (S.handvirkt) { S.i = Math.max(0, S.i - dt * 0.16); S.k = Math.max(0, S.k - dt * 0.16) } else {
    const beta = S.madur === 't1' ? 0.06 : S.madur === 't2' ? 0.7 : 1
    const mi = kl((S.g - 0.93) * 1.7 + (S.matur > 0 ? 0.1 : 0)) * beta, mk = kl((1.04 - S.g) * 3 + (S.hlaup ? 0.35 : 0))
    // Sprautað insúlín hverfur hægt, það sem brisið losar fylgir blóðsykrinum.
    S.i += (mi - S.i) * dt * (S.i > mi ? 0.22 : 0.8); S.k += (mk - S.k) * dt * 0.8
  }
  const ur = Math.min(S.matur, dt * 0.13); S.matur -= ur; S.inn = ur / dt / 0.13
  const n = naemi()
  S.upptaka = kl(S.i * n + (S.hlaup ? 0.4 : 0))
  const iVodva = (S.i * n * 0.085 * (1.15 - S.vodvi) + (S.hlaup ? 0.042 : 0)) * kl(S.g * 1.2), iLifur = S.i * n * 0.055 * (1.15 - S.lifur) * kl(S.g)
  const glyk = S.k * 0.085 * kl(S.lifur * 6), nymyndun = S.k * 0.018 + 0.004
  S.losun = kl((glyk + nymyndun) * 11)
  const heili = (0.013 + (S.fasta > 0 ? 0.03 : 0)) * kl(S.g * 1.5)
  S.fasta = Math.max(0, S.fasta - dt)
  S.g = kl(S.g + ur + (glyk + nymyndun - iVodva - iLifur - heili) * dt, 0.12, 2.6)
  S.lifur = kl(S.lifur + (iLifur * 1.3 - glyk * 1.1) * dt); S.vodvi = kl(S.vodvi + (S.i * n * 0.06 * (1 - S.vodvi) - (S.hlaup ? 0.03 : 0)) * dt, 0.03)
  S.t += dt
  if (S.t > 0.12) { S.t = 0; S.saga.push([S.g, S.i, S.k]); if (S.saga.length > 260) S.saga.shift() }
}
