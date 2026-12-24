// Býr til dist/sw.js með lista yfir allar skrár síðunnar og heildarstærð. Keyrt á eftir vite build.
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
const u = {}
let staerd = 0
for (const f of readdirSync('dist', { recursive: true, withFileTypes: true })) {
  if (!f.isFile()) continue
  const s = `${f.parentPath}/${f.name}`.replaceAll('\\', '/').replace(/^dist\//, '')
  if (/^(sw\.js|leyfi\.txt)$|\.map$/.test(s)) continue
  const b = readFileSync('dist/' + s)
  staerd += b.length
  u[s] = createHash('sha256').update(b).digest('hex').slice(0, 10)
}
const mb = Math.max(1, Math.round(staerd / 1048576))
writeFileSync('dist/sw.js', readFileSync('scripts/sw.js', 'utf8')
  .replace('const SKRAR = {}', 'const SKRAR = ' + JSON.stringify(u))
  .replace('const STAERD = 0', 'const STAERD = ' + mb))
console.log(Object.keys(u).length, `skrár í sw.js (${mb} MB)`)
