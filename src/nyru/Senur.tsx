import { useMemo, useRef } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import { useLikanskra } from '../svid/net'
import * as THREE from 'three'
import nyra from '../data/nyra.json'
import aedar from '../data/nyra-aedar.json'
import Kroppur, { type KroppStada } from '../heim/Kroppur'
import { useGler } from '../hormon/Ahrif'
import { Agnir, Fljot } from '../svid/Agnir'
import { slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'

type P3 = [number, number, number]
const v3 = (p: P3) => new THREE.Vector3(...p)

export const PARTAR: Record<string, { n: string; x: string; b: string; p: P3; h: number; id: number }> = {
  borkur: { n: 'Nýrnabörkur', x: 'Samfellt, ljóst lag yst í nýranu. Hér eru allir æðahnoðrarnir, svo hér byrjar þvagmyndunin.', b: 'Gr 377; Gu 306, 307', p: [-2.05, 1.9, 0], h: -54, id: 0 },
  mergur: { n: 'Nýrnastrýta', x: 'Innan við börkinn skiptist mergurinn í strýtur. Breiði endinn snýr að berkinum en oddurinn inn að miðju. Henle-lykkjur og safnpíplur liggja eftir þeim endilöngum, svo þvagið rennur í átt að oddinum.', b: 'Gr 377; Gu 306', p: [-1.6, 0.6, 0], h: -120, id: 1 },
  sulur: { n: 'Nýrnasúla', x: 'Hér teygir börkurinn sig inn á milli strýtnanna og skilur þær að.', b: 'Gr 377', p: [-1.75, -0.86, 0], h: -100, id: 2 },
  bikar: { n: 'Nýrnabikar', x: 'Oddur hverrar strýtu situr í litlum bikar sem tekur við þvaginu. Nokkrir litlir bikarar sameinast svo í einn stóran.', b: 'Gr 377, 379', p: [-0.55, -0.08, 0], h: -230, id: 3 },
  skjoda: { n: 'Nýrnaskjóða', x: 'Tveir eða þrír stórir bikarar renna saman í þessa trekt. Hún mjókkar niður og verður að þvagleiðara.', b: 'Gr 379', p: [0.5, -0.3, 0], h: 150, id: 4 },
  leidari: { n: 'Þvagleiðari', x: 'Vöðvapípa, 25 til 35 cm löng. Bylgjuhreyfingar ýta þvaginu niður í blöðru. Hún er þröng á þremur stöðum og þar geta nýrnasteinar fest.', b: 'Gu 309; Gr 380', p: [1.5, -2.6, 0], h: 40, id: 9 },
  slagaed: { n: 'Nýrnaslagæð', x: 'Kemur beint úr ósæðinni. Um 22% af útfalli hjartans fara til nýrnanna þótt þau séu aðeins um 0,4% af líkamsþyngdinni. Svona mikið blóð þarf til að síunin gangi.', b: 'Gu 316; Gr 378', p: [2.2, 0.75, 0.1], h: 40, id: 5 },
  blaaed: { n: 'Nýrnabláæð', x: 'Liggur framan við slagæðina og skilar hreinsuðu blóði í neðri holæð. Sú vinstri er lengri, því hún þarf að fara yfir ósæðina.', b: 'Gr 378', p: [2.2, 0.2, 0.1], h: 40, id: 6 },
}
const lerp = THREE.MathUtils.lerp, utb = new Uint8Array(420)
const hylja = { value: -1 }, styrk = { value: 0 }
/** Nýra í sneið. Teiknað eftir mynd 21.2 í bókinni. Áferð og hæð eru reiknaðar í scripts/build-nyra.py. */
export function Sneid({ valid, onVelja }: { valid: string; onVelja: (n: string) => void }) {
  const { scene } = useLikanskra('./models/nyra.glb'), [lit, vig, sv] = useTexture(['./myndir/nyra-litur.webp', './myndir/nyra-vigur.webp', './myndir/nyra-svaedi.png'])
  const g = useMemo(() => {
    const u: Record<string, THREE.BufferGeometry> = {}; scene.traverse((o) => { if ((o as THREE.Mesh).isMesh) u[o.name] = (o as THREE.Mesh).geometry })
    lit.colorSpace = THREE.SRGBColorSpace; sv.magFilter = sv.minFilter = THREE.NearestFilter; sv.generateMipmaps = false
    for (const t of [lit, vig, sv]) { t.flipY = false; t.anisotropy = 8; t.needsUpdate = true }
    const m = new THREE.MeshPhysicalMaterial({ map: lit, color: '#cdb9b2', normalMap: vig, normalScale: new THREE.Vector2(0.8, -0.8), roughness: 0.55, clearcoat: 0.35, clearcoatRoughness: 0.38, clearcoatNormalMap: vig, clearcoatNormalScale: new THREE.Vector2(0.45, -0.45), envMapIntensity: 0.3 })
    m.onBeforeCompile = (s) => { Object.assign(s.uniforms, { uS: { value: sv }, uV: hylja, uK: styrk }); s.fragmentShader = 'uniform sampler2D uS;uniform float uV,uK;\n' + s.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n{vec2 e=vec2(.0016,.0011);float k=0.;for(int i=0;i<4;i++){float d=texture2D(uS,vMapUv+e*vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.)).r*255./30.;k+=abs(d-uV)<.5?.25:0.;}diffuseColor.rgb*=mix(1.,mix(.5,1.12,k),uK);}') }
    const mynd = sv.image as HTMLImageElement, c = document.createElement('canvas'); c.width = mynd.width; c.height = mynd.height; const x = c.getContext('2d', { willReadFrequently: true })!; x.drawImage(mynd, 0, 0)
    const rof = (p: P3[], r: number[]) => { const k = new THREE.CatmullRomCurve3(p.map(v3), false, 'centripetal'), t = new THREE.TubeGeometry(k, 90, 1, 28, false), P = t.attributes.position; for (let i = 0; i <= 90; i++) { const q = k.getPointAt(i / 90), a = (i / 90) * (r.length - 1), j = Math.min(r.length - 2, Math.floor(a)), R = r[j] + (r[j + 1] - r[j]) * (a - j); for (let h = 0; h <= 28; h++) { const n = i * 29 + h; P.setXYZ(n, q.x + (P.getX(n) - q.x) * R, q.y + (P.getY(n) - q.y) * R, q.z + (P.getZ(n) - q.z) * R) } } return t }
    return { ...u, m, px: x, sl: rof([[1.02, 0.546, -0.02], [1.6, 0.66, 0], [2.6, 0.86, 0.05], [4.8, 0.8, 0]], [0.137, 0.16, 0.18, 0.19]), bl: rof([[1.02, 0.269, -0.02], [1.6, 0.18, -0.02], [2.6, 0.14, 0], [4.8, 0.2, -0.1]], [0.176, 0.2, 0.23, 0.24]), le: rof([[0.88, -0.606, -0.13], [1.02, -0.807, -0.12], [1.32, -1.3, -0.08], [1.5, -2.4, -0.05], [1.55, -3.6, 0], [1.5, -5.4, 0]], [0.225, 0.215, 0.18, 0.155, 0.15, 0.15]) } as unknown as Record<'snid' | 'bak' | 'sl' | 'bl' | 'le', THREE.BufferGeometry> & { m: THREE.Material; px: CanvasRenderingContext2D }
  }, [scene, lit, vig, sv])
  // Blóðið fer inn um slagæðina, út í börkinn og til baka um bláæðina.
  const hring = useMemo(() => aedar.slag.map((l, i) => {
    const z = 0.075, inn = [[4.8, 0.8, 0], [2.6, 0.86, 0.05], [1.6, 0.66, 0], [1.02, 0.546, 0.03], ...l.map(([x, y]) => [x, y, z])], ut = [...[...aedar.blaa[i]].reverse().map(([x, y]) => [x, y, z]), [1.02, 0.269, 0.03], [1.6, 0.18, -0.02], [2.6, 0.14, 0], [4.8, 0.2, -0.1]]
    const k = (q: number[][]) => new THREE.CatmullRomCurve3(q.map((x) => v3(x as P3)), false, 'centripetal'), a = k(inn), b = k(ut)
    return { p: [...a.getSpacedPoints(160), ...b.getSpacedPoints(160)], skil: 160 }
  }), []), gl = { sl: useGler('#ff5a55', 1.15), bl: useGler('#7f95ff', 1.15), le: useGler('#ffe0c0', 1.15) }, lr = useMemo(() => new THREE.Color('#ff3b34'), []), lb = useMemo(() => new THREE.Color('#5b7bff'), [])
  const leid = useMemo(() => nyra.leidir.map((l) => new THREE.CatmullRomCurve3([...l.map((p) => new THREE.Vector3(p[0], p[1], 0.02)), v3([1.3, -1.35, -0.1]), v3([1.5, -2.6, 0]), v3([1.5, -5.4, 0])], false, 'centripetal')), []), ut = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#7e2f28', roughness: 0.45, clearcoat: 0.5, envMapIntensity: 0.3 }), [])
  useFrame((_, dt) => { styrk.value += ((PARTAR[valid].id < 9 ? 1 : 0.6) - styrk.value) * Math.min(1, dt * 5); hylja.value = PARTAR[valid].id })
  const h = (n: string) => ({ onClick: (e: { stopPropagation: () => void }) => { e.stopPropagation(); onVelja(n) }, onPointerOver: () => { document.body.style.cursor = 'pointer' }, onPointerOut: () => { document.body.style.cursor = '' } })
  const smellur = (e: ThreeEvent<MouseEvent>) => { e.stopPropagation(); if (!e.uv || e.delta > 6) return; const c = g.px.canvas, d = Math.round(g.px.getImageData(Math.floor(e.uv.x * c.width), Math.floor(e.uv.y * c.height), 1, 1).data[0] / 30), n = Object.keys(PARTAR).find((k) => PARTAR[k].id === d); if (n) onVelja(n) }
  const m = (n: string, l: string) => <meshPhysicalMaterial color={l} emissive={l} emissiveIntensity={valid === n ? 0.18 : 0} roughness={0.42} envMapIntensity={0.2} transparent opacity={valid === n ? 0.5 : 0.3} depthWrite={false} side={THREE.BackSide} />
  return (
    <group position={[0.4, 0.1, 0]}>
      <mesh geometry={g.snid} material={g.m} {...h('borkur')} onClick={smellur} /><mesh geometry={g.bak} material={ut} />
      {/* Æðar og þvagleiðari eru hálfgegnsæ svo sjáist hvað rennur í þeim og hvert. */}
      <mesh geometry={g.sl} {...h('slagaed')} renderOrder={2}>{m('slagaed', '#b8262a')}</mesh><mesh geometry={g.bl} {...h('blaaed')} renderOrder={2}>{m('blaaed', '#43579f')}</mesh><mesh geometry={g.le} {...h('leidari')} renderOrder={2}>{m('leidari', '#dcb29a')}</mesh>
      <mesh geometry={g.sl} material={gl.sl} renderOrder={3} raycast={() => null} /><mesh geometry={g.bl} material={gl.bl} renderOrder={3} raycast={() => null} /><mesh geometry={g.le} material={gl.le} renderOrder={3} raycast={() => null} />
      <Agnir n={420} litur="#fff" ljos={0} lita={(i, c) => c.copy(utb[i] ? lb : lr)} f={(i, t, o) => {
        const l = hring[i % hring.length], u = (slembi(i) + t * 0.05) % 1, x = u * 320, k = Math.floor(x); utb[i] = k > l.skil ? 1 : 0
        o.position.copy(l.p[k]).lerp(l.p[k + 1], x - k)
        const vid = Math.max(0, o.position.x - 0.95) * 0.5, d = Math.min(0.11, 0.015 + vid * 0.3); o.position.x += (slembi(i, 2) - 0.5) * d; o.position.y += (slembi(i, 3) - 0.5) * 2 * d; o.position.z += (slembi(i, 4) - 0.5) * 2 * d
        o.rotation.set(t + i, i, 0); const st = lerp(0.026, 0.05, Math.min(1, vid * 2)) * Math.min(1, u / 0.02, (1 - u) / 0.02); o.scale.set(st, st * 0.5, st)
      }}><sphereGeometry args={[1, 12, 8]} /></Agnir>
      <Agnir n={46} litur="#ffd93a" ljos={0.35} r={0.036} f={(i, t, o) => { const u = (slembi(i) + t * 0.05) % 1; leid[i % 8].getPoint(u, o.position); o.position.x += (slembi(i, 2) - 0.5) * 0.12; o.position.z += u > 0.45 ? (slembi(i, 3) - 0.5) * 0.12 : 0; o.scale.setScalar(Math.min(1, u / 0.03, (1 - u) / 0.03)) }} />
      <Merki position={[4.2, 1.12, 0]} texti="Blóð inn" flokkur="fremst" /><Merki position={[4.2, -0.2, 0]} texti="Blóð út" flokkur="fremst" /><Merki position={[1.7, -3.35, 0]} hlid={26} texti="Þvag út" flokkur="lina fremst" />
      {Object.entries(PARTAR).map(([n, x]) => <Merki key={n} position={x.p} hlid={x.h} texti={x.n} flokkur={`lina ${valid === n ? '' : 'daufur'}`} onSmell={() => onVelja(n)} />)}
    </group>
  )
}

export const STADIR: Record<string, P3> = { nyru: [0.5, 1.95, 0.1], lifur: [-0.5, 2.75, 0.4], berkjur: [0.8, 4.2, 0.1], nyrnahettur: [0.42, 2.45, -0.05], heiladingull: [0, 6.75, 0.25], heili: [0.4, 7.35, 0.2], hjarta: [0.25, 3.75, 0.5] }
const framan = (l: P3[]): P3[] => l.map(([x, y, z], i) => (i === 0 || i === l.length - 1 ? [x, y, z + 0.5] : [x, y, 1.15]))
const HJ: P3 = [0.1, 3.9, 0.3]
/** Líkaminn með smellanlegum líffærum og boðefnum á milli þeirra. */
export function Thrystisvid({ onVelja, lyst, straumar, bida, hjalp }: { bida?: boolean; hjalp?: string; onVelja: (n: string) => void; lyst: string[]; straumar: { fra: string; til: string; litur: string; n: string }[] }) {
  const s: KroppStada = useMemo(() => ({ birta: (n) => (STADIR[n] ? (n === 'berkjur' ? 0.75 : n === 'lifur' ? 0.7 : 1) : n === 'heili' ? 0.45 : 0), valid: straumar.length ? straumar.flatMap((x) => [x.fra, x.til]) : [], puls: hjalp ? [hjalp] : bida ? lyst : [], merki: false, aed: () => [0.28, 0.4], hud: 0.9 }), [lyst, bida, hjalp, straumar])
  return (
    <><Kroppur s={s} onVelja={onVelja} />
      {straumar.map((x) => { const a = STADIR[x.fra], b = STADIR[x.til]; return <group key={x.n + x.til}><Fljot leid={framan(x.fra === 'hjarta' || x.til === 'hjarta' ? [a, [(a[0] + b[0]) / 2 + 0.2, (a[1] + b[1]) / 2, 0.4], b] : [a, [(a[0] + HJ[0]) / 2, (a[1] + HJ[1]) / 2, 0.35], HJ, [(b[0] + HJ[0]) / 2, (b[1] + HJ[1]) / 2, 0.35], b])} n={44} litur={x.litur} r={0.045} ljos={1} hradi={0.22} dreif={0.06} magn={() => 1} /><Merki position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0.6]} hlid={60} texti={x.n} flokkur="fremst" /></group> })}
      {Object.entries(STADIR).filter(([n]) => lyst.includes(n)).map(([n, p]) => <Merki key={n} position={p} hlid={p[0] < 0 ? -40 : 90} texti={{ nyru: 'Nýru', lifur: 'Lifur', berkjur: 'Lungu', nyrnahettur: 'Nýrnahettur', heiladingull: 'Heiladingull', hjarta: 'Hjarta', heili: 'Heili' }[n]!} flokkur={`lina ${hjalp === n || (bida && !hjalp) ? 'puls' : bida ? 'daufur' : ''}`} onSmell={() => onVelja(n)} />)}
    </>
  )
}
