// Vinstri axlarvöðvarnir fjórir (snúningshettan) úr BodyParts3D, í sömu hnitum og stod-hond.
// Notkun: node scripts/build-stod-oxl.mjs <BodyParts3D-mappa>, svo node scripts/thjappa.mjs stod-oxl
import { einfalda, hopur, lesa, mykja, skrifa } from './bp3d.mjs'
const net = (n, t) => { let g = lesa(hopur(n)); if (g.idx.length / 3 < t * 0.8) g = mykja(g); return einfalda(g, t, 0.01) }
await skrifa({ ofan: net('left supraspinatus', 3000), aftan: net('left infraspinatus muscle', 3500), litli: net('left teres minor', 2200), framan: net('left subscapularis', 3500) }, [0, 1000, 0], 'likon/stod-oxl.glb')
