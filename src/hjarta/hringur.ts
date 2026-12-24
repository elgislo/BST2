// Klukka hjartahringsins. Tímar eru úr kennslubókinni, bls. 362:
// í hvíld 0,8 s: slökun 0,4 s, gáttaslag 0,1 s og hvolfaslag 0,3 s. Við hraðari hjartslátt styttist slökunin.
import * as THREE from 'three'

export const GATTASLAG = 0.1
export const HVOLFASLAG = 0.3
export type Fasi = 'slokun' | 'gattir' | 'hvolf'

export const klukka = { t: 0, slog: 0, pulsslog: 75, hradi: 1, stopp: false }
export const lengd = () => 60 / klukka.pulsslog
export const slokun = () => lengd() - GATTASLAG - HVOLFASLAG

const s01 = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k) }

export interface Astand { gattir: number; hvolf: number; av: number; halfmana: number; fasi: Fasi }
export function astand(t = klukka.t): Astand {
  const T = lengd(), R = slokun()
  const gattir = s01(R, R + 0.08, t) * (1 - s01(R + GATTASLAG, R + GATTASLAG + 0.12, t))
  const hvolf = t < 0.16 ? 1 - s01(0, 0.16, t) : s01(R + GATTASLAG, R + GATTASLAG + 0.18, t)
  const av = s01(0.05, 0.1, t) * (1 - s01(R + GATTASLAG, R + GATTASLAG + 0.03, t))
  const halfmana = s01(R + GATTASLAG + 0.04, R + GATTASLAG + 0.08, t) * (1 - s01(T - 0.03, T, t))
  return { gattir, hvolf, av, halfmana, fasi: t < R ? 'slokun' : t < R + GATTASLAG ? 'gattir' : 'hvolf' }
}

/** Blóð í hvoru hvolfi, mL. Endapunktar úr bókinni: 130 í lok fyllingar, um 70 dælt út, 75% fyllingar áður en gáttir dragast saman. Ferillinn á milli er teiknaður. */
export function rummal(t = klukka.t) {
  const R = slokun()
  if (t < R) return 60 + 52.5 * s01(0.05, Math.max(0.12, R * 0.85), t)
  if (t < R + GATTASLAG) return 112.5 + 17.5 * s01(R, R + GATTASLAG, t)
  return 130 - 70 * s01(R + GATTASLAG + 0.05, lengd(), t)
}

const b = (x: number, m: number, s: number) => Math.exp(-(((x - m) / s) ** 2))
/** Skýringarteikning af hjartalínuriti, ekki mæling. */
export function ekg(t: number) {
  const T = lengd(), R = slokun()
  const e = (x: number) => 0.14 * b(x, R - 0.045, 0.024) - 0.12 * b(x, R + 0.068, 0.007) + 1.05 * b(x, R + 0.083, 0.0095) - 0.24 * b(x, R + 0.1, 0.009) + 0.27 * b(x, T - 0.075, 0.036)
  return e(t) + e(t - T) + e(t + T)
}
export const TAKKAR = () => { const R = slokun(); return [['P', R - 0.045, 0.14], ['QRS', R + 0.083, 1.05], ['T', lengd() - 0.075, 0.27]] as const }

/** Sameiginleg gildi fyrir alla litara. uT er tími frá upphafi gáttaafskautunar. */
export const U = {
  uGattir: { value: 0 }, uHvolf: { value: 0 }, uAv: { value: 0 }, uHalfmana: { value: 0 },
  uT: { value: 0 }, uTimi: { value: 0 }, uRaf: { value: 0 },
}

type Hlustandi = (h: 'lubb' | 'dupp') => void
export const hlustendur = new Set<Hlustandi>()

let sidast = 0
export function tif(dt: number) {
  if (!klukka.stopp) {
    const T = lengd()
    klukka.t += Math.min(dt, 0.05) * klukka.hradi
    U.uTimi.value += Math.min(dt, 0.05) * klukka.hradi
    if (klukka.t >= T) { klukka.t %= T; klukka.slog++; hlustendur.forEach((f) => f('dupp')) }
    const lubb = slokun() + GATTASLAG
    if (sidast < lubb && klukka.t >= lubb) hlustendur.forEach((f) => f('lubb'))
  }
  sidast = klukka.t
  const a = astand()
  U.uGattir.value = a.gattir; U.uHvolf.value = a.hvolf; U.uAv.value = a.av; U.uHalfmana.value = a.halfmana
  // Rafboðið leggur af stað rétt á undan P-takkanum.
  let r = klukka.t - (slokun() - 0.09)
  if (r < -0.05) r += lengd()
  U.uT.value = r
}

export const BASI = new THREE.Vector3(-0.02, 0.06, -0.02)
export const AS = new THREE.Vector3(0.493, -0.518, 0.34).normalize()
/** Aflögun hjartans við samdrátt. Allir hlutar nota sama fall svo þeir hangi saman. */
export const SLAG_GLSL = /* glsl */ `
uniform float uGattir, uHvolf, uAv, uHalfmana, uT, uTimi, uRaf;
const vec3 BASI = vec3(-.02,.06,-.02);
const vec3 AS = vec3(${AS.x.toFixed(4)},${AS.y.toFixed(4)},${AS.z.toFixed(4)});
vec3 slag(vec3 p, float afl){
  float d = dot(p-BASI, AS);
  vec3 o = BASI + AS*d;
  vec3 r = p-o;
  float w = smoothstep(-.02,.28,d)*(1.-smoothstep(.62,.8,length(r)));
  float h = uHvolf*w;
  float s = sin(.16*h), c = cos(.16*h);
  r = r*c + cross(AS,r)*s;
  vec3 q = o + r*(1.-h*afl) - AS*h*max(d,0.)*afl*.55;
  vec3 m = vec3(-.17,.06,-.17);
  vec3 e = q-m;
  float g = uGattir*smoothstep(.1,-.12,d)*exp(-dot(e,e)*3.2);
  return m + e*(1.-g*afl*.9);
}`
