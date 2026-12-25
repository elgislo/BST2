import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Aedabutur } from '../../hormon/Ahrif'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'

/** t: hlutfall hnoðra sem eru orðnir að örum. st: hve mikið hinir stækka. ur: úrgangur í blóði. pr: prótein sem lekur. ny: stærð nýrans. */
const STIG = [
  { t: 0, st: 0, ur: 0.08, pr: 0, ny: 1, merki: 'Hnoðrinn síar blóðið' },
  { t: 0.17, st: 0.2, ur: 0.16, pr: 0.6, ny: 1, merki: 'Prótein lekur í gegn' },
  { t: 0.5, st: 0.75, ur: 0.35, pr: 1, ny: 0.92, merki: 'Hnoðrinn vinnur yfirvinnu' },
  { t: 0.74, st: 1, ur: 0.65, pr: 1, ny: 0.8, merki: 'Fáir eru eftir' },
  { t: 0.9, st: 1, ur: 1, pr: 0.5, ny: 0.66, merki: 'Síðasti hnoðrinn' },
]
/** Hnoðrarnir standa þétt í þremur röðum. Röðin segir hver skemmist fyrst. */
const HN: { p: P3; m: number }[] = Array.from({ length: 12 }, (_, i) => { const r = Math.floor(i / 4), k = i % 4; return { p: [-3.9 + k * 1.85 + (r % 2) * 0.55, 2.35 - r * 1.6, -r * 0.1 + (k % 2) * 0.25] as P3, m: 0 } })
;[3, 8, 1, 10, 6, 0, 11, 4, 9, 2, 7, 5].forEach((i, n) => { HN[i].m = (n + 0.5) / 12 })
const AED = -2.75, SIDAST = 5, GRATT = new THREE.Color('#a89c90'), RAUTT = new THREE.Color('#e0484a'), HEITT = new THREE.Color('#ff6a4a')
/** Vafinn æðahnoðri: lokuð lykkja sem fer nokkra hringi um kúlu. */
const nysta = () => mergeGeometries([0, 1, 2].map((k) => { const l = Array.from({ length: 60 }, (_, i) => { const w = (i / 60) * Math.PI * 2, r = 0.4 + 0.09 * Math.sin(w * 7 + k * 2), a = w * 3 + k * 2.1, b = Math.sin(w * 2 + k) * 1.15; return new THREE.Vector3(Math.cos(a) * Math.cos(b) * r, Math.sin(b) * r, Math.sin(a) * Math.cos(b) * r) }); return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(l, true), 190, 0.075, 9, true) }))
/** Hnoðrar sem breytast í ör einn af öðrum. Hinir stækka og sía meira. */
export function Nyrungar({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 2 : stig], sima = useThree((q) => q.size.width < q.size.height), g = useNet('nyra'), [lit, vig] = useTexture(['./myndir/nyra-litur.webp', './myndir/nyra-vigur.webp'])
  const T = useMjukt(a.t, 0.5), S = useMjukt(a.st, 0.5), U = useMjukt(a.ur, 0.6), P = useMjukt(a.pr, 0.6), N = useMjukt(a.ny, 0.5), ny = useRef<THREE.Group>(null)
  const nyra = useMemo(() => { lit.colorSpace = THREE.SRGBColorSpace; for (const t of [lit, vig]) { t.flipY = false; t.anisotropy = 8; t.needsUpdate = true } return new THREE.MeshPhysicalMaterial({ map: lit, color: '#cdb9b2', normalMap: vig, normalScale: new THREE.Vector2(0.8, -0.8), roughness: 0.55, clearcoat: 0.35, envMapIntensity: 0.3 }) }, [lit, vig]), bak = useVef({ a: '#8e3a30', b: '#5a201c', tid: 3, hryf: 0.01, gljai: 0.5 })
  const gn = useMemo(nysta, []), bolli = useMemo(() => new THREE.SphereGeometry(0.68, 40, 26, 0, Math.PI * 2, 0.0, Math.PI * 0.86).rotateX(Math.PI), []), pipa = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(([[0, -0.62, 0], [0.06, -0.82, 0], [-0.14, -0.95, 0.12], [0.12, -1.06, 0.1], [-0.05, -1.2, 0]] as P3[]).map((p) => new THREE.Vector3(...p))), 40, 0.12, 14), []), stofn = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(([[-0.75, 0.62, 0], [-0.35, 0.72, 0], [-0.08, 0.42, 0]] as P3[]).map((p) => new THREE.Vector3(...p))), 24, 0.09, 12), [])
  const ork = (i: number) => mjuk(HN[i].m - 0.04, HN[i].m + 0.06, T.current * 1.04), staerd = (i: number) => lerp(1 + 0.22 * S.current, 0.6, ork(i)) * (1 + (1 - ork(i)) * 0.03 * S.current * Math.sin(performance.now() / 180 + i))
  const allt = (i: number, o: THREE.Object3D) => { o.position.set(...HN[i].p); o.rotation.set(0.15, slembi(i, 1) * 0.6, 0); o.scale.setScalar(staerd(i)) }
  useFrame(() => { ny.current?.scale.setScalar(0.36 * N.current) })
  return <group position={sima ? [0.35, 1.05, 0] : [1.15, 0.3, 0]} scale={sima ? 0.52 : 0.9}>
    {/* Nýrað allt, minnkar þegar síurnar hverfa */}
    {!sima && <group ref={ny} position={[4.05, 0.75, 0]}><mesh geometry={g.snid} material={nyra} raycast={() => null} /><mesh geometry={g.bak} material={bak} raycast={() => null} /></group>}
    <Agnir n={12} litur="#fff" ljos={0.12} lita={(i, c) => { c.copy(RAUTT).lerp(HEITT, S.current * 0.5).lerp(GRATT, ork(i)) }} f={(i, t, o) => { allt(i, o); o.rotation.y += 0.08 * Math.sin(t * 0.5 + i) }}><primitive object={gn} attach="geometry" /></Agnir>
    <Agnir n={12} litur="#fff" lita={(i, c) => { c.set('#c8424a').lerp(GRATT, ork(i)) }} f={(i, _t, o) => allt(i, o)}><primitive object={stofn} attach="geometry" /></Agnir>
    {/* Ör sem fyllir hnoðrann */}
    <Agnir n={12} litur="#b8aa9c" f={(i, _t, o) => { const k = ork(i); if (k < 0.05) return false; allt(i, o); o.scale.multiplyScalar(0.47 * k) }}><icosahedronGeometry args={[1, 5]} /></Agnir>
    <Agnir n={12} litur="#ffd9b4" gegn={0.17} f={(i, _t, o) => allt(i, o)}><primitive object={bolli} attach="geometry" /></Agnir>
    <Agnir n={12} litur="#e0a878" lita={(i, c) => { c.set('#e0a878').lerp(GRATT, ork(i)) }} f={(i, _t, o) => allt(i, o)}><primitive object={pipa} attach="geometry" /></Agnir>
    {/* Síuvökvi, meira úr þeim sem stækka */}
    <Agnir n={300} litur="#6fc8ff" ljos={0.7} r={0.045} f={(i, t, o) => { const j = i % 12, k = (1 - ork(j)) * (0.5 + 0.5 * S.current); if (slembi(i, 2) > k) return false; const u = (slembi(i, 3) + t * 0.22) % 1, w = slembi(i, 4) * 6.283, q = slembi(i, 5) * 2 - 1, z = Math.sqrt(1 - q * q), e = staerd(j), r = lerp(0.42, 0.62, mjuk(0, 0.3, u)), n = mjuk(0.35, 0.7, u); o.position.set(HN[j].p[0] + lerp(Math.cos(w) * z * r, 0.06 * Math.cos(w), n) * e, HN[j].p[1] + lerp(q * r, -0.75 - Math.max(0, u - 0.7) * 1.7, n) * e, HN[j].p[2] + lerp(Math.abs(Math.sin(w)) * z * r, 0.16, n) * e); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    <Agnir n={70} litur="#f0dcb0" ljos={0.35} r={0.075} f={(i, t, o) => { const j = i % 12, k = 1 - ork(j); if (k < 0.5 || slembi(i, 6) > P.current * 0.7) return false; const u = (slembi(i, 7) + t * 0.1) % 1, w = slembi(i, 8) * 6.283, n = mjuk(0.3, 0.7, u); o.position.set(HN[j].p[0] + lerp(Math.cos(w) * 0.5, 0, n), HN[j].p[1] + lerp(Math.sin(w) * 0.5, -0.8 - Math.max(0, u - 0.7) * 1.8, n), HN[j].p[2] + 0.35); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    <Aedabutur y={AED} r={0.48} l={16} korn={22} />
    <Agnir n={190} litur="#c8e060" ljos={0.5} f={(i, t, o) => { if (slembi(i, 9) > U.current) return false; const u = (slembi(i, 10) + t * 0.03) % 1; o.position.set(lerp(-7, 7, u), AED + (slembi(i, 11) - 0.5) * 0.7, 0.25 + 0.2 * slembi(i, 12)); o.rotation.set(t * 0.4 + i, i, 0) }}><octahedronGeometry args={[0.085, 0]} /></Agnir>
    <Merki position={[HN[SIDAST].p[0], HN[SIDAST].p[1] + 0.3, 0.6]} hlid={sima ? -60 : -70} texti={a.merki} flokkur={stig || s ? 'lina fremst' : 'lina'} />
    {a.t > 0.3 && <Merki position={[HN[3].p[0], HN[3].p[1], 0.6]} hlid={sima ? 0 : 60} texti="Orðinn að öri" flokkur={sima ? '' : 'lina'} />}
    {!sima && <Merki position={[3.8, 2.2, 0.2]} texti={a.ny < 0.9 ? 'Nýrað rýrnar' : 'Nýra'} flokkur="daufur" />}<Merki position={[2, AED, 0.7]} texti={a.ur > 0.3 ? 'Úrgangur safnast upp' : 'Blóð'} flokkur={a.ur > 0.3 ? '' : 'daufur'} />
  </group>
}
