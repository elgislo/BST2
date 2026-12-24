// Þjappar líkönunum úr likon/ í public/models/. Keyrt með: npm.cmd run thjappa [nafn]
// Blender les ekki meshopt og því eru frumritin geymd óþjöppuð í likon/.
import { readdirSync, statSync, mkdirSync } from 'node:fs'
import { NodeIO } from '@gltf-transform/core'
import { ALL_EXTENSIONS } from '@gltf-transform/extensions'
import { meshopt } from '@gltf-transform/functions'
import { MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer'
await MeshoptEncoder.ready; await MeshoptDecoder.ready
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder })
mkdirSync('public/models', { recursive: true })
let a = 0, b = 0
for (const f of readdirSync('likon').filter((f) => f.endsWith('.glb') && (!process.argv[2] || f === process.argv[2] + '.glb'))) {
  const d = await io.read(`likon/${f}`)
  await d.transform(meshopt({ encoder: MeshoptEncoder, level: 'high', quantizePosition: 14, quantizeNormal: 10, quantizationVolume: 'mesh' }))
  await io.write(`public/models/${f}`, d)
  const x = statSync(`likon/${f}`).size, y = statSync(`public/models/${f}`).size; a += x; b += y
  console.log(f.padEnd(18), (x / 1e6).toFixed(2), '->', (y / 1e6).toFixed(2), 'MB')
}
console.log('Alls', (a / 1e6).toFixed(1), '->', (b / 1e6).toFixed(1), 'MB')
