// Athugar birtuskil í litaþemum forsíðunnar: node scripts/birtuskil.mjs. Texti þarf 4,5, línur og jaðar valins korts 3.
import { readFileSync } from 'node:fs'
const s = readFileSync('src/forsida/themu.ts', 'utf8'), L = (h) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b }
const skil = (a, b) => { const [x, y] = [L(a), L(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }
let villur = 0, n = 0
for (const m of s.matchAll(/id: '(\w+)'.*?v: \{(.*?)\}/g)) {
  const v = Object.fromEntries([...m[2].matchAll(/(\w+): '(#\w{6})'/g)].map((x) => [x[1], x[2]])); n++
  for (const [a, b] of [['blek', 'bg'], ['blek', 'flot'], ['blek', 'flot2'], ['daufur', 'bg'], ['daufur', 'flot'], ['daufur', 'flot2'], ['aks', 'bg'], ['aks', 'flot'], ['aks', 'flot2'], ['hnappurT', 'hnappur']]) {
    const k = skil(v[a], v[b]); if (k < 4.5) { villur++; console.log(m[1], a, 'á', b, k.toFixed(2)) }
  }
}
console.log(`${n} þemu, ${villur} villur`); process.exit(villur || !n ? 1 : 0)
