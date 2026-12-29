// Þjappar líkönum úr likon/ í public/models/. Keyrt með: node scripts/thjappa.mjs <nafn> [fleiri nöfn], eða --oll fyrir öll.
// Blender les ekki meshopt og því eru frumritin geymd óþjöppuð í likon/.
import { readdirSync, renameSync, statSync, mkdirSync } from 'node:fs'
import { NodeIO } from '@gltf-transform/core'
import { ALL_EXTENSIONS } from '@gltf-transform/extensions'
import { meshopt } from '@gltf-transform/functions'
import { MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer'
// Án nafns skrifaði þetta áður öll líkönin upp á nýtt og tæmdi skrá ef það var stöðvað.
const nofn = process.argv.slice(2).filter((x) => x !== '--oll').map((x) => x.replace(/\.glb$/, '')), oll = process.argv.includes('--oll')
const til = readdirSync('likon').filter((f) => f.endsWith('.glb')), vantar = nofn.filter((n) => !til.includes(n + '.glb'))
if (oll === nofn.length > 0) { console.error('Segðu hvaða líkan á að þjappa: node scripts/thjappa.mjs <nafn>. Öll í einu: --oll'); process.exit(1) }
if (vantar.length) { console.error('Ekki til í likon/: ' + vantar.join(', ')); process.exit(1) }
await MeshoptEncoder.ready; await MeshoptDecoder.ready
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder })
mkdirSync('public/models', { recursive: true })
let a = 0, b = 0
for (const f of oll ? til : nofn.map((n) => n + '.glb')) {
  const d = await io.read(`likon/${f}`)
  await d.transform(meshopt({ encoder: MeshoptEncoder, level: 'high', quantizePosition: 14, quantizeNormal: 10, quantizationVolume: 'mesh' }))
  await io.write(`public/models/_${f}`, d); renameSync(`public/models/_${f}`, `public/models/${f}`)
  const x = statSync(`likon/${f}`).size, y = statSync(`public/models/${f}`).size; a += x; b += y
  console.log(f.padEnd(18), (x / 1e6).toFixed(2), '->', (y / 1e6).toFixed(2), 'MB')
}
console.log('Alls', (a / 1e6).toFixed(1), '->', (b / 1e6).toFixed(1), 'MB')
