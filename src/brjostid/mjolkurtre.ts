import * as THREE from 'three'
import type { P3 } from '../sjukdomar/Senur'
import { slembi } from '../svid/Leiksvid'

/** Mjólkurgangarnir í skurðfletinum, reiknaðir greinar fyrir grein. L er fjarlægð frá geirvörtunni í cm. */
export interface Grein { p: P3[]; r: number; L: number; lobus: number }
export interface Bledill { p: THREE.Vector3; L: number; lobus: number }
export const LOBAR = 9
/** Hve djúpt punktur er inni í brjóstinu, í cm. Sömu mál og í scripts/build-utkirtlar.mjs. */
const djupt = (y: number, z: number) => { const Y = y + 0.042 * z * z + 0.1, ry = Y > 0 ? 7.4 : 5.6; return Math.min((1 - Math.hypot(Y / ry, z / 5.3)) * 5.3, z - 0.1) }
/** Hve langt er út að jaðri kirtilsins úr punkti í stefnu a. */
const rymi = (y: number, z: number, a: number) => { let l = 0; while (l < 8 && djupt(y + Math.sin(a) * l, z - Math.cos(a) * l) > 0.4) l += 0.1; return l }
const HLUTUR = [0, 0.34, 0.26, 0.22, 0.18]
function rekja(): [Grein[], Bledill[]] {
  const G: Grein[] = [], B: Bledill[] = []; let n = 0
  const vaxa = (p0: P3, a0: number, a1: number, L0: number, R: number, stig: number, lobus: number) => {
    const id = n++, l = stig === 0 ? 0.8 : HLUTUR[stig] * R * (0.85 + 0.3 * slembi(id, 1)), p: P3[] = [p0], skref = 6; let a = a0, [x, y, z] = p0, L = L0, stopp = stig === 4
    for (let i = 0; i < skref; i++) { a += (a1 - a) * 0.4; const yy = y + (Math.sin(a) * l) / skref, zz = z - (Math.cos(a) * l) / skref; if (stig > 0 && djupt(yy, zz) < 0.38) { stopp = true; break } y = yy; z = zz; x += (slembi(id, 3 + i) - 0.5) * 0.05; L += l / skref; p.push([x, y, z]) }
    if (p.length > 2) G.push({ p, r: [0.085, 0.078, 0.058, 0.044, 0.034][stig], L: L0, lobus })
    if (stig >= 2 || stopp) B.push({ p: new THREE.Vector3(x, y, z), L, lobus })
    if (stopp) return
    if (stig === 0) return vaxa([x, y, z], a, a1, L, rymi(y, z, a1), 1, lobus)
    for (const k of [-1, 1]) vaxa([x, y, z], a, a + k * (0.2 + 0.2 * slembi(id, 10 + k)), L, R, stig + 1, lobus)
  }
  for (let i = 0; i < LOBAR; i++) { const u = (2 * i) / (LOBAR - 1) - 1, a = 0.14 + 1.24 * u, y = -1 + u * 0.36, z = 4.9; G.push({ p: [[-0.12, -0.95 + u * 0.2, 5.95], [-0.14, -1 + u * 0.24, 5.5], [-0.14, y, z]], r: 0.035, L: 0, lobus: i }); vaxa([-0.14, y, z], a * 0.3, a, 1.05, 0, 0, i) }
  return [G, B]
}
export const [GREINAR, BLEDLAR] = rekja()
export const LMAX = Math.max(...BLEDLAR.map((b) => b.L))
