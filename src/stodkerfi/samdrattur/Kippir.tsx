import { useFrame } from '@react-three/fiber'
import { SA } from './Sarkomer'

/** Kippir og stífkrampi. Hvert boð hleypir út Ca²⁺ sem er dælt aftur inn. Krafturinn eltir Ca²⁺. Einfalt líkan með tímum sem gefa um 0,1 s kipp. */
export const KP = { hz: 5, t: 0, ca: 0, f: 0, saga: [] as number[], sagaCa: [] as number[], ts: 0 }
export const nullKippir = () => Object.assign(KP, { t: 0, ca: 0, f: 0, saga: [], sagaCa: [] })
/** Eitt tímaskref í sekúndum. */
export function kippaskref(K: typeof KP, dt: number) {
  K.t += dt; if (K.t >= 1 / K.hz) { K.t -= 1 / K.hz; K.ca += (1 - K.ca) * 0.72 }
  K.ca *= Math.exp(-dt / 0.03)
  const v = K.ca ** 2 / (K.ca ** 2 + 0.045); K.f += (v * 1.06 - K.f) * (dt / (v > K.f ? 0.03 : 0.036))
}
export function Kippir() {
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05) * 0.25; for (let i = 0; i < 5; i++) kippaskref(KP, dt / 5)
    KP.ts += dt; if (KP.ts > 0.003) { KP.ts = 0; KP.saga.push(KP.f); KP.sagaCa.push(KP.ca); if (KP.saga.length > 520) { KP.saga.shift(); KP.sagaCa.shift() } }
    const f = Math.min(1, KP.f); SA.mVirkni = f; SA.virkni = f; SA.mL = 2.45 - 0.35 * f; SA.L = SA.mL; SA.ca = Math.min(1, KP.ca * 1.3)
  })
  return null
}
