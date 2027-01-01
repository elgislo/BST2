/** Smáföll sem símaspjöld allra kafla nota. */
export const stokka = <T,>(a: T[]) => a.map((x) => [Math.random(), x] as const).sort((p, q) => p[0] - q[0]).map((x) => x[1])
/** Fyrstu setningarnar. Allur textinn er í Meira. */
export const stutt = (x: string, mest = 150) => { const s = x.match(/[^.?!]+[.?!]+(?=\s|$)\s*/g) ?? [x]; let u = s[0]; for (const b of s.slice(1)) { if ((u + b).length > mest) break; u += b } return u.trim() }
export const litill = (x: string) => (/^\p{Lu}[\p{Lu}-]/u.test(x) ? x : x[0].toLowerCase() + x.slice(1))
