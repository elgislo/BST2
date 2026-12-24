import { useMemo, useRef } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import { useLikanskra } from '../svid/net'
import * as THREE from 'three'
import nyra from '../data/nyra.json'
import Kroppur, { type KroppStada } from '../heim/Kroppur'
import { useGler } from '../hormon/Ahrif'
import { Agnir, Fljot } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'

type P3 = [number, number, number]
export type EfniId = 'vatn' | 'glukosi' | 'protein' | 'natrium' | 'urea' | 'kalium' | 'kreatinin'
/** Hlutar nýrungsins sem bil á leiðinni, 0 til 1. */
const K: P3[] = [[-2.6, 3.1, 0.2], [-1.5, 3.1, 0.2], [-0.9, 3.75, 0.5], [-0.5, 2.75, 0.7], [0, 3.8, 0.4], [0.4, 2.7, 0.5], [0.75, 3.2, 0.2], [0.85, 1.6, 0], [0.85, -1.2, 0], [0.88, -3.8, 0], [1.3, -4.4, 0], [1.72, -3.8, 0], [1.75, -1.2, 0], [1.75, 1.6, 0], [1.6, 2.7, 0.2], [2.2, 3.7, 0.4], [2.6, 2.7, 0.6], [3.1, 3.6, 0.4], [3.6, 3, 0.1], [4.1, 2.2, 0], [4.15, 0, 0], [4.15, -2.6, 0], [4.15, -4.9, 0]]
const n1 = K.length - 1, B = { bnaer: [1 / n1, 7 / n1], nidur: [7 / n1, 9.6 / n1], upp: [10.4 / n1, 13.6 / n1], bfjaer: [14 / n1, 18.4 / n1], safn: [18.6 / n1, 22 / n1] }
export type Hluti = keyof typeof B | 'hnodri'
export const HLUTAR: Record<Hluti, { n: string; p: P3; h: number }> = { hnodri: { n: 'Æðahnoðri og hnoðrahýði', p: [-2.9, 4.3, 0.3], h: -30 }, bnaer: { n: 'Bugapípla nær', p: [-0.2, 4.1, 0.4], h: 0 }, nidur: { n: 'Lækkandi armur', p: [0.65, -1.2, 0], h: -40 }, upp: { n: 'Hækkandi armur', p: [1.95, -2.4, 0], h: 34 }, bfjaer: { n: 'Bugapípla fjær', p: [2.6, 4.05, 0.4], h: 0 }, safn: { n: 'Safnpípla', p: [4.35, -1.2, 0], h: 40 } }
/** Hlutfall sem er tekið upp í hverjum hluta (mynd 21.7 í bókinni) og hvort efnið síast og er seytt. */
export const EFNI: Record<EfniId, { n: string; litur: string; siast: boolean; upp: Partial<Record<Hluti, number>>; seyting?: Hluti }> = {
  vatn: { n: 'Vatn', litur: '#49c6ff', siast: true, upp: { bnaer: 0.65, nidur: 0.15, bfjaer: 0.12, safn: 0.07 } },
  glukosi: { n: 'Glúkósi', litur: '#ffc83d', siast: true, upp: { bnaer: 1 } },
  protein: { n: 'Prótein', litur: '#ff6f91', siast: false, upp: {} },
  natrium: { n: 'Natríum', litur: '#ffa06a', siast: true, upp: { bnaer: 0.65, upp: 0.26, bfjaer: 0.05, safn: 0.03 } },
  urea: { n: 'Þvagefni', litur: '#c6e06a', siast: true, upp: { bnaer: 0.45 } },
  kalium: { n: 'Kalíum', litur: '#b98aff', siast: true, upp: { bnaer: 0.65, upp: 0.35 }, seyting: 'safn' },
  kreatinin: { n: 'Kreatínín', litur: '#8fe0b0', siast: true, upp: {} },
}
/** adh 0 til 1, syki: blóðsykur of hár. */
export const NYRA = { adh: 0.5, a: 0.5, syki: false }
const v3 = (p: P3) => new THREE.Vector3(...p)
const pipa = new THREE.CatmullRomCurve3(K.map(v3), false, 'centripetal')
const blodK: P3[] = K.map(([x, y, z], i) => (i === 0 ? [-2.6, 3.1, 0.2] : i === 1 ? [-1.9, 2.2, -0.3] : i < 7 ? [x + 0.2, y - 0.5, z - 0.75] : i < 14 ? [i < 10 ? x - 0.42 : i === 10 ? x : x + 0.42, i === 10 ? -5 : y, -0.3] : i < 19 ? [x + 0.2, y + 0.1, z - 0.8] : i < 21 ? [x + 0.75, y + 0.6, -0.4] : [x + 1.6, y + 3.4, -0.5]))
blodK[21] = [5.4, 1.3, -0.4]; blodK[22] = [7, 1.5, -0.4]
const blod = new THREE.CatmullRomCurve3(blodK.map(v3), false, 'centripetal')
const inn = new THREE.CatmullRomCurve3(([[-7, 4.4, 0], [-5, 4.1, 0.1], [-3.6, 3.5, 0.2], [-2.6, 3.1, 0.2]] as P3[]).map(v3), false, 'centripetal')
const N = 260

export function Nyrungur({ efni, merktur, vatnslag }: { efni: EfniId[]; merktur?: Hluti | null; vatnslag?: boolean }) {
  const gler = useGler('#ffd08a', 0.9), hyl = useGler('#ffd9a0', 0.9), g = useMemo(() => {
    const k = Array.from({ length: 90 }, (_, i) => { const u = i / 89, a = u * 47, r = 0.72 * Math.sin(Math.PI * Math.min(1, u * 0.96 + 0.02)) ** 0.4; return new THREE.Vector3(Math.cos(a * 1.31) * r * Math.sin(a * 0.73 + 1), Math.sin(a) * r * 0.95, Math.sin(a * 1.31) * r * Math.cos(a * 0.61)) })
    return { pipa: new THREE.TubeGeometry(pipa, 320, 0.25, 20, false), blod: new THREE.TubeGeometry(blod, 320, 0.1, 10, false), inn: new THREE.TubeGeometry(inn, 40, 0.21, 16, false), hnodri: new THREE.TubeGeometry(new THREE.CatmullRomCurve3(k), 420, 0.105, 10, false) }
  }, [])
  const e = useMemo(() => Array.from({ length: N }, (_, i) => ({ f: slembi(i), id: -1, ef: efni[0], ut: '' as 'ekki' | 'upp' | 'thvag' | 'seyt' | '', s0: 0 })), []), hr = useRef(0), v = useMemo(() => new THREE.Vector3(), []), glas = useRef<THREE.Mesh>(null), gm = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffd23d', roughness: 0.15, transparent: true, opacity: 0.85, envMapIntensity: 0.4 }), []), lg = useMemo(() => new THREE.Color(), []), glasgler = useGler('#cfe6ff', 0.9)
  const lykill = efni.join(), sid = useRef('')
  useFrame((_, dt) => {
    NYRA.a += (NYRA.adh - NYRA.a) * Math.min(1, dt * 2); hr.current += Math.min(dt, 0.05)
    if (sid.current !== lykill) { sid.current = lykill; e.forEach((x) => { x.id = -1 }) }
    if (glas.current) { const h = THREE.MathUtils.lerp(1.9, 0.3, NYRA.a); glas.current.scale.y += (h - glas.current.scale.y) * Math.min(1, dt); glas.current.position.y = -7.15 + glas.current.scale.y / 2; gm.color.lerp(lg.setRGB(1, THREE.MathUtils.lerp(0.82, 0.2, NYRA.a), THREE.MathUtils.lerp(0.3, 0, NYRA.a)), Math.min(1, dt * 1.5)) }
  })
  const veljaOrlog = (x: (typeof e)[0], i: number, lota: number) => {
    const r = (k: number) => slembi(i * 7 + lota * 131, k), E = EFNI[x.ef = efni[i % efni.length]]
    if (!E.siast || r(1) > 0.8) { x.ut = E.seyting && r(5) < 0.5 ? 'seyt' : 'ekki'; x.s0 = E.seyting ? B[E.seyting as keyof typeof B][0] + r(3) * 0.12 : 0; return }
    let a = r(2)
    for (const h of ['bnaer', 'nidur', 'upp', 'bfjaer', 'safn'] as const) {
      let m = E.upp[h] ?? 0
      if (x.ef === 'glukosi' && NYRA.syki) m *= 0.6
      if (x.ef === 'vatn' && vatnslag) m = h === 'safn' ? 0.3 * NYRA.a * 1.02 : h === 'bfjaer' ? 0.1 : m * 0.75
      if (a < m) { x.ut = 'upp'; x.s0 = B[h][0] + (B[h][1] - B[h][0]) * (0.1 + 0.85 * r(3)); return }
      a -= m
    }
    x.ut = 'thvag'
  }
  const m = (h: Hluti) => <Merki key={h} position={HLUTAR[h].p} hlid={HLUTAR[h].h} texti={HLUTAR[h].n} flokkur={`${HLUTAR[h].h ? 'lina ' : ''}${merktur && merktur !== h ? 'daufur' : ''}`} />
  return (
    <group position={[-0.6, 0.6, 0]}>
      <mesh position={[0, -10.6, -2.6]}><planeGeometry args={[60, 22.4]} /><meshBasicMaterial color="#5a1f2c" transparent opacity={0.2} depthWrite={false} /></mesh><mesh position={[0, 10.6, -2.6]}><planeGeometry args={[60, 20]} /><meshBasicMaterial color="#a0603a" transparent opacity={0.14} depthWrite={false} /></mesh>
      <mesh geometry={g.hnodri} position={K[0]}><meshPhysicalMaterial color="#d8303a" roughness={0.4} clearcoat={0.5} envMapIntensity={0.35} /></mesh>
      <mesh geometry={g.inn}><meshPhysicalMaterial color="#d8303a" roughness={0.4} transparent opacity={0.45} depthWrite={false} /></mesh><mesh geometry={g.blod}><meshPhysicalMaterial color="#8a3a6a" roughness={0.4} transparent opacity={0.4} depthWrite={false} /></mesh>
      <mesh geometry={g.pipa} material={gler} renderOrder={4} /><mesh position={K[0]} material={hyl} renderOrder={4}><sphereGeometry args={[1.12, 48, 32]} /></mesh>
      <Agnir key={lykill + (vatnslag ? 'v' : '')} n={N} litur="#fff" lita={(i, c) => c.set(EFNI[e[i].ef].litur)} f={(i, t, o) => {
        const x = e[i], y = x.f + t / 15, lota = Math.floor(y), q = y - lota
        if (lota !== x.id) { x.id = lota; veljaOrlog(x, i, lota) }
        const d = 0.13; let st = 1
        if (q < 0.14) inn.getPoint(q / 0.14, o.position)
        else if (q < 0.2) { o.position.copy(pipa.points[0]); const a = q * 60 + i; o.position.x += Math.cos(a) * 0.6; o.position.y += Math.sin(a * 1.3) * 0.6; o.position.z += Math.sin(a) * 0.6 }
        else {
          const s = (q - 0.2) / 0.8, bl = 0.05
          if (x.ut === 'ekki') blod.getPoint(s, o.position)
          else if (x.ut === 'seyt') { blod.getPoint(Math.min(s, 1), o.position); if (s > x.s0) { pipa.getPoint(s, v); o.position.lerp(v, mjuk(x.s0, x.s0 + bl, s)) } }
          else { pipa.getPoint(s, o.position); if (x.ut === 'upp' && s > x.s0) { blod.getPoint(s, v); o.position.lerp(v, mjuk(x.s0, x.s0 + bl, s)) } }
        }
        o.position.x += (slembi(i, 11) - 0.5) * d * 2; o.position.y += (slembi(i, 12) - 0.5) * d * 2; o.position.z += (slembi(i, 13) - 0.5) * d
        st = Math.min(1, q / 0.03, (1 - q) / 0.02); o.scale.setScalar(st * (x.ef === 'protein' ? 1.5 : 1))
      }}><sphereGeometry args={[0.072, 12, 10]} /></Agnir>
      {vatnslag && <>
        <Agnir n={30} litur="#4fc3e8" ljos={0.12} f={(i, t, o) => { if (i / 30 > NYRA.a) return false; const y = 2 - (Math.floor(i / 2) / 15) * 6.4, s = i % 2 ? 1 : -1; o.position.set(4.13 + s * 0.27, y, 0.08); o.rotation.set(0, 0, Math.PI / 2); o.scale.setScalar(1 + 0.08 * Math.sin(t * 3 + i)) }}><torusGeometry args={[0.1, 0.045, 12, 24]} /></Agnir>
        <mesh position={[4.15, -6.2, 0]} material={glasgler} renderOrder={5}><cylinderGeometry args={[0.72, 0.6, 2, 40, 1, true]} /></mesh><mesh ref={glas} position={[4.15, -6.6, 0]} material={gm}><cylinderGeometry args={[0.66, 0.58, 1, 40]} /></mesh>
        <Merki position={[4.45, 0.9, 0]} hlid={40} texti="Vatnsgöng" flokkur="lina" /><Merki position={[4.9, -6.3, 0]} hlid={20} texti="Þvag" />
      </>}
      {!vatnslag && (Object.keys(HLUTAR) as Hluti[]).map(m)}{!vatnslag && <><Merki position={[-4.9, 3.6, 0]} hlid={-14} texti="Aðfærsluslagæðlingur" flokkur="daufur" /><Merki position={[6.4, 2, 0]} texti="Til nýrnabláæðar" flokkur="daufur" /><Merki position={[4.15, -5.4, 0]} texti="Þvag" flokkur="daufur" /></>}
    </group>
  )
}

export const PARTAR: Record<string, { n: string; x: string; b: string; p: P3; h: number; id: number }> = {
  borkur: { n: 'Nýrnabörkur', x: 'Ysta lagið. Þar eru æðahnoðrarnir og bugapíplurnar.', b: '505, 508', p: [-2.05, 1.9, 0], h: -54, id: 0 },
  mergur: { n: 'Nýrnastrýta', x: 'Mergurinn er úr keilulaga strýtum. Þar liggja Henle-lykkjur og safnpíplur og þess vegna er hann rákóttur.', b: '505, 508', p: [-1.6, 0.6, 0], h: -120, id: 1 },
  sulur: { n: 'Nýrnasúla', x: 'Börkurinn teygir sig niður á milli strýtnanna. Æðar greinast þar út í börkinn.', b: '505', p: [-1.75, -0.86, 0], h: -100, id: 2 },
  bikar: { n: 'Nýrnabikar', x: 'Þvag drýpur úr oddi strýtnanna í 8 til 18 minni bikara og þaðan í 2 til 3 stærri.', b: '506', p: [-0.55, -0.08, 0], h: -230, id: 3 },
  skjoda: { n: 'Nýrnaskjóða', x: 'Hér safnast þvagið og rennur áfram í þvagleiðara.', b: '506', p: [0.5, -0.3, 0], h: 150, id: 4 },
  leidari: { n: 'Þvagleiðari', x: 'Flytur þvagið niður í þvagblöðru.', b: '504, 516', p: [1.5, -2.6, 0], h: 40, id: 9 },
  slagaed: { n: 'Nýrnaslagæð', x: 'Um 20 til 25% af útfalli hjartans í hvíld fara til nýrnanna, um 1,2 lítrar á mínútu.', b: '506', p: [2.2, 0.75, 0.1], h: 40, id: 5 },
  blaaed: { n: 'Nýrnabláæð', x: 'Skilar hreinsuðu blóði í neðri holæð.', b: '504, 506', p: [2.2, 0.2, 0.1], h: 40, id: 6 },
}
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
  const leid = useMemo(() => nyra.leidir.map((l) => new THREE.CatmullRomCurve3([...l.map((p) => new THREE.Vector3(p[0], p[1], 0.02)), v3([1.3, -1.35, -0.1]), v3([1.5, -2.6, 0]), v3([1.5, -5.4, 0])], false, 'centripetal')), []), ut = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#7e2f28', roughness: 0.45, clearcoat: 0.5, envMapIntensity: 0.3 }), [])
  useFrame((_, dt) => { styrk.value += ((PARTAR[valid].id < 9 ? 1 : 0.6) - styrk.value) * Math.min(1, dt * 5); hylja.value = PARTAR[valid].id })
  const h = (n: string) => ({ onClick: (e: { stopPropagation: () => void }) => { e.stopPropagation(); onVelja(n) }, onPointerOver: () => { document.body.style.cursor = 'pointer' }, onPointerOut: () => { document.body.style.cursor = '' } })
  const smellur = (e: ThreeEvent<MouseEvent>) => { e.stopPropagation(); if (!e.uv || e.delta > 6) return; const c = g.px.canvas, d = Math.round(g.px.getImageData(Math.floor(e.uv.x * c.width), Math.floor(e.uv.y * c.height), 1, 1).data[0] / 30), n = Object.keys(PARTAR).find((k) => PARTAR[k].id === d); if (n) onVelja(n) }
  const m = (n: string, l: string) => <meshPhysicalMaterial color={l} emissive={l} emissiveIntensity={valid === n ? 0.18 : 0} roughness={0.42} clearcoat={0.6} clearcoatRoughness={0.3} envMapIntensity={0.35} opacity={1} />
  return (
    <group position={[0.4, 0.1, 0]}>
      <mesh geometry={g.snid} material={g.m} {...h('borkur')} onClick={smellur} /><mesh geometry={g.bak} material={ut} />
      <mesh geometry={g.sl} {...h('slagaed')}>{m('slagaed', '#b8262a')}</mesh><mesh geometry={g.bl} {...h('blaaed')}>{m('blaaed', '#43579f')}</mesh><mesh geometry={g.le} {...h('leidari')}>{m('leidari', '#dcb29a')}</mesh>
      <Agnir n={40} litur="#ffe45c" ljos={0.35} r={0.035} f={(i, t, o) => { const u = (slembi(i) + t * 0.06) % 1; leid[i % 8].getPoint(u, o.position); o.position.x += (slembi(i, 2) - 0.5) * 0.12; o.scale.setScalar(Math.min(1, u / 0.03) * (u > 0.45 ? 0 : 1)) }} />
      {Object.entries(PARTAR).map(([n, x]) => <Merki key={n} position={x.p} hlid={x.h} texti={x.n} flokkur={`lina ${valid === n ? '' : 'daufur'}`} onSmell={() => onVelja(n)} />)}
    </group>
  )
}

export const STADIR: Record<string, P3> = { nyru: [0.5, 1.95, 0.1], lifur: [-0.5, 2.75, 0.4], berkjur: [0.8, 4.2, 0.1], nyrnahettur: [0.42, 2.45, -0.05], heiladingull: [0, 6.75, 0.25], heili: [-0.45, 7.2, 0], hjarta: [0.25, 3.75, 0.5] }
const framan = (l: P3[]): P3[] => l.map(([x, y, z], i) => (i === 0 || i === l.length - 1 ? [x, y, z + 0.5] : [x, y, 1.15]))
const HJ: P3 = [0.1, 3.9, 0.3]
/** Líkaminn með smellanlegum líffærum og boðefnum á milli þeirra. */
export function Thrystisvid({ onVelja, lyst, straumar }: { onVelja: (n: string) => void; lyst: string[]; straumar: { fra: string; til: string; litur: string; n: string }[] }) {
  const s: KroppStada = useMemo(() => ({ birta: (n) => (STADIR[n] ? (n === 'berkjur' ? 0.75 : n === 'lifur' ? 0.7 : 1) : n === 'heili' ? 0.45 : 0), valid: lyst, merki: false, aed: () => [0.28, 0.4], hud: 0.9 }), [lyst])
  return (
    <><Kroppur s={s} onVelja={onVelja} />
      {straumar.map((x) => { const a = STADIR[x.fra], b = STADIR[x.til]; return <group key={x.n + x.til}><Fljot leid={framan(x.fra === 'hjarta' || x.til === 'hjarta' ? [a, [(a[0] + b[0]) / 2 + 0.2, (a[1] + b[1]) / 2, 0.4], b] : [a, [(a[0] + HJ[0]) / 2, (a[1] + HJ[1]) / 2, 0.35], HJ, [(b[0] + HJ[0]) / 2, (b[1] + HJ[1]) / 2, 0.35], b])} n={44} litur={x.litur} r={0.045} ljos={1} hradi={0.22} dreif={0.06} magn={() => 1} /><Merki position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0.6]} hlid={60} texti={x.n} flokkur="fremst" /></group> })}
      {Object.entries(STADIR).filter(([n]) => lyst.includes(n)).map(([n, p]) => <Merki key={n} position={p} hlid={p[0] < 0 ? -40 : 90} texti={{ nyru: 'Nýru', lifur: 'Lifur', berkjur: 'Lungu', nyrnahettur: 'Nýrnahettur', heiladingull: 'Heiladingull', hjarta: 'Hjarta', heili: 'Heili' }[n]!} flokkur="lina" onSmell={() => onVelja(n)} />)}
    </>
  )
}
