// Býr til dist/sw.js með lista yfir allar skrár síðunnar. Keyrt á eftir vite build.
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
const u = {}
for (const f of readdirSync('dist', { recursive: true, withFileTypes: true })) {
  if (!f.isFile()) continue
  const s = `${f.parentPath}/${f.name}`.replaceAll('\\', '/').replace(/^dist\//, '')
  if (/^(sw\.js|leyfi\.txt)$|\.map$/.test(s)) continue
  u[s] = createHash('sha256').update(readFileSync('dist/' + s)).digest('hex').slice(0, 10)
}
writeFileSync('dist/sw.js', readFileSync('scripts/sw.js', 'utf8').replace('const SKRAR = {}', 'const SKRAR = ' + JSON.stringify(u))); console.log(Object.keys(u).length, 'skrár í sw.js')
