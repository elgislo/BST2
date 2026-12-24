// Safnar leyfistextum allra kóðasafna sem fylgja síðunni í public/leyfi.txt. Keyrt á undan hverri smíði.
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs'
const l = JSON.parse(readFileSync('package-lock.json', 'utf8')).packages, ut = ['Líkaminn notar þessi opnu kóðasöfn og letur. Leyfistextarnir fylgja óbreyttir.\n']
let n = 0
for (const k of Object.keys(l)) {
  if (!k || l[k].dev || !existsSync(k)) continue
  const p = JSON.parse(readFileSync(`${k}/package.json`, 'utf8')), f = readdirSync(k).find((x) => /^(licen[sc]e|copying)/i.test(x))
  ut.push('='.repeat(70), `${p.name} ${p.version} (${p.license ?? 'sjá texta'})`, '', f ? readFileSync(`${k}/${f}`, 'utf8').trim() : `Leyfi: ${p.license ?? 'ótilgreint'}`, ''); n++
  if (!f) console.log('Enginn leyfistexti í pakkanum:', p.name, p.license)
}
writeFileSync('public/leyfi.txt', '\ufeff' + ut.join('\n')); console.log(n, 'söfn í public/leyfi.txt')
