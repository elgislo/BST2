// Skiptir <p className="meginmal"> og <p className="smatt"> út fyrir <Mal>: node scripts/malbreyta.mjs src/<mappa> ...
import { parseAst } from 'rolldown/parseAst'
import fs from 'node:fs'
import path from 'node:path'
for (const m of process.argv.slice(2)) for (const f of fs.readdirSync(m, { recursive: true })) {
  if (!f.endsWith('.tsx')) continue
  const p = path.join(m, f), t = fs.readFileSync(p, 'utf8'), br = []
  const g = (n, ihnapp) => {
    if (!n || typeof n !== 'object') return
    if (Array.isArray(n)) return n.forEach((x) => g(x, ihnapp))
    if (n.type === 'JSXElement') {
      const o = n.openingElement, c = o.attributes.find((a) => a.name?.name === 'className')?.value?.value ?? '', nafn = o.name.name
      if (nafn === 'p' && n.closingElement && /\b(meginmal|smatt)\b/.test(c) && o.attributes.length === 1 && !ihnapp) {
        br.push([o.name.start, o.name.end], [n.closingElement.name.start, n.closingElement.name.end])
        if (c === 'meginmal') br.push([o.name.end, o.end - 1, ''])
      }
      ihnapp ||= nafn === 'button' || nafn === 'label'
    }
    for (const k in n) if (k !== 'type') g(n[k], ihnapp)
  }
  g(parseAst(t, { lang: 'tsx' }))
  if (!br.length) continue
  let s = t
  for (const [a, b, x = 'Mal'] of br.sort((a, b) => b[0] - a[0])) s = s.slice(0, a) + x + s.slice(b)
  if (!/import \{ Mal \}/.test(s)) s = s.replace(/^(import .*components\/Smatt'.*\r?\n)/m, (l) => l + `import { Mal } from '${path.relative(path.dirname(p), 'src/components/Mal').replaceAll('\\', '/')}'\n`)
  if (!/import \{ Mal \}/.test(s)) { console.log('Vantar innflutning á Smatt:', p); continue }
  fs.writeFileSync(p, s); console.log(p, br.length)
}
