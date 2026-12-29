import { Suspense, useMemo, useRef, useState, type MutableRefObject, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Aed, Hluti, ror, Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useMjukt, useNet, type P3 } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { HR } from '../svid/hradi'
import { Leiksvid, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { vefjaefni } from '../svid/vefur'
import { Maelar } from '../utkirtlar/Maelar'
import { MJO, SLIM, TONN } from './Likon'

type Bragd = 'saett' | 'salt' | 'surt' | 'beiskt' | 'umami'
const BR: Record<Bragd, { n: string; c: string; h: string; x: ReactNode }> = {
  saett: { n: 'Sætt', c: '#ff8ac0', h: 'Viðtaki á yfirborðinu', x: <>Sykur sest á viðtaka og fer ekki inn í frumuna. Viðtakinn kveikir á boðefnum inni í henni. Mörg ólík efni geta verið sæt. <H b="Gu 645, 647" r={['chandra06']} /></> },
  salt: { n: 'Salt', c: '#ffffff', h: 'Natríum fer beint inn', x: <>Natríumjónir streyma inn um göng í himnunni og breyta spennunni strax. <H b="Gu 645, 647" /></> },
  surt: { n: 'Súrt', c: '#ffe04a', h: 'Vetnisjónir fara beint inn', x: <>Sýra gefur frá sér vetnisjónir sem fara inn um eigin göng. Því súrari sem maturinn er, þeim mun sterkara er bragðið. <H b="Gu 645, 647" r={['zhang19surt']} /></> },
  beiskt: { n: 'Beiskt', c: '#7ad86a', h: 'Næmasta bragðið', x: <>Mörg eitur í plöntum eru beisk og við finnum þau í örlitlu magni. Koffín, nikótín og kínín eru líka beisk. Viðtakar nema þau eins og sykurinn. <H b="Gu 645, 646" r={['chandra06']} /></> },
  umami: { n: 'Umami', c: '#ff9a4a', h: 'Bragð af glútamati', x: <>Kjötsoð og þroskaður ostur eru rík af glútamati. Það sest á eigin viðtaka. <H b="Gu 646" r={['diepeveen22']} /></> },
}
const BRL = Object.keys(BR) as Bragd[]

/* ---------- Tungan ---------- */
/** Hæð tungunnar í reitum séð ofan frá, reiknuð úr þríhyrningum líkansins. */
function haedir(g: THREE.BufferGeometry) {
  const x0 = -2.1, z0 = 2.7, d = 0.04, nx = 106, nz = 154, h = new Float32Array(nx * nz).fill(-99), p = g.attributes.position, ix = g.index!
  for (let t = 0; t < ix.count; t += 3) {
    const [a, b, c] = [0, 1, 2].map((k) => ix.getX(t + k)), ax = p.getX(a), az = p.getZ(a), bx = p.getX(b), bz = p.getZ(b), cx = p.getX(c), cz = p.getZ(c), D = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz); if (Math.abs(D) < 1e-9) continue
    for (let i = Math.max(0, Math.ceil((Math.min(ax, bx, cx) - x0) / d)); i <= Math.min(nx - 1, (Math.max(ax, bx, cx) - x0) / d); i++) for (let j = Math.max(0, Math.ceil((Math.min(az, bz, cz) - z0) / d)); j <= Math.min(nz - 1, (Math.max(az, bz, cz) - z0) / d); j++) {
      const X = x0 + i * d, Z = z0 + j * d, u = ((bz - cz) * (X - cx) + (cx - bx) * (Z - cz)) / D, v = ((cz - az) * (X - cx) + (ax - cx) * (Z - cz)) / D; if (u < -1e-4 || v < -1e-4 || u + v > 1.0001) continue
      const y = u * p.getY(a) + v * p.getY(b) + (1 - u - v) * p.getY(c); if (y > h[i * nz + j]) h[i * nz + j] = y
    }
  }
  const H1 = (x: number, z: number) => { const i = Math.round((x - x0) / d), j = Math.round((z - z0) / d); return i < 0 || j < 0 || i >= nx || j >= nz ? -99 : h[i * nz + j] }
  return (x: number, z: number): { p: THREE.Vector3; n: THREE.Vector3 } | null => { const y = H1(x, z), e = 0.08, a = H1(x - e, z), b = H1(x + e, z), c = H1(x, z - e), f = H1(x, z + e); if (Math.min(y, a, b, c, f) < -50) return null; return { p: new THREE.Vector3(x, y, z), n: new THREE.Vector3((a - b) / (2 * e), 1, (c - f) / (2 * e)).normalize() } }
}
const SKURDUR = (x: number) => 4.3 + 0.72 * Math.abs(x)
type Tota = 'thrad' | 'svepp' | 'gard' | 'blad'
const TOTUR: Record<Tota, { n: string; l: string; h: string; x: ReactNode }> = {
  svepp: { n: 'Fungiform papillae', l: 'Papillae fungiformes', h: 'Rauðu doppurnar', x: <>Þær eru þéttastar á jöðrunum. Bragðlaukar eru ofan á þeim. <H b="Gr 1095; Gu 647" /></> },
  gard: { n: 'Vallate papillae', l: 'Papillae vallatae', h: 'Stórar totur í röð sem myndar V', x: <>Þær eru aðeins 8 til 12 en geyma mikinn fjölda bragðlauka. Laukarnir eru í veggjum grófarinnar í kringum hverja totu. <H b="Gr 1095; Gu 647" /></> },
  blad: { n: 'Foliate papillae', l: 'Papillae foliatae', h: 'Fellingar á hliðunum', x: <>Þær liggja aftarlega á jöðrunum og bragðlaukar eru í fellingunum. <H b="Gr 1095; Gu 647" /></> },
  thrad: { n: 'Filiform papillae', l: 'Papillae filiformes', h: 'Finna ekkert bragð', x: <>Örsmáar keilur þekja alla tunguna og gera hana hrjúfa. Þær eru einu toturnar án bragðlauka. <H b="Gr 1095" /></> },
}
type Kort = 'totur' | 'taugar' | 'kort' | 'rett'
const TLIT = { vii: '#5ab4ff', ix: '#ffc04a', x: '#7ae08a' }
function Tungan({ ham, tota }: { ham: Kort; tota: Tota }) {
  const g = useNet('tennur'), stig = useMjukt(ham === 'taugar' ? 1 : 0, 4), kort = useMjukt(ham === 'kort' ? 1 : 0, 4), u = useMemo(() => ({ tN: { value: 0 }, tK: { value: 0 } }), [])
  const efni = useMemo(() => { const m = vefjaefni({ a: '#d87a7c', b: '#b0525a', tid: 3, hryf: 0.012, gljai: 0.55 }), f = m.onBeforeCompile; m.customProgramCacheKey = () => 'tunga'
    const c = (x: string) => { const k = new THREE.Color(x); return `vec3(${k.r.toFixed(3)},${k.g.toFixed(3)},${k.b.toFixed(3)})` }
    m.onBeforeCompile = (s, r) => { f.call(m, s, r); Object.assign(s.uniforms, u); s.fragmentShader = s.fragmentShader.replace('varying vec3 vO;', 'varying vec3 vO;uniform float tN,tK;').replace('#include <roughnessmap_fragment>', `{float b=vO.z-4.3-.72*abs(vO.x),a=abs(vO.x);vec3 n=mix(${c(TLIT.ix)},${c(TLIT.vii)},smoothstep(-.06,.06,b));n=mix(${c(TLIT.x)},n,smoothstep(3.25,3.45,vO.z));diffuseColor.rgb=mix(diffuseColor.rgb,n,tN*.72);
      vec3 k=diffuseColor.rgb;k=mix(k,${c(BR.beiskt.c)},smoothstep(5.1,4.7,vO.z)*.8);k=mix(k,${c(BR.surt.c)},smoothstep(1.,1.25,a)*smoothstep(4.9,5.2,vO.z)*smoothstep(6.7,6.4,vO.z)*.8);k=mix(k,${c(BR.salt.c)},smoothstep(.75,1.,a)*smoothstep(6.6,6.9,vO.z)*smoothstep(7.9,7.7,vO.z)*.8);k=mix(k,${c(BR.saett.c)},smoothstep(7.8,8.,vO.z)*.85);diffuseColor.rgb=mix(diffuseColor.rgb,k,tK);}
      #include <roughnessmap_fragment>`) }; return m }, [u])
  useFrame(() => { u.tN.value = stig.current; u.tK.value = kort.current })
  const t = useMemo(() => {
    const h = haedir(g.tunga), svepp: { p: THREE.Vector3; n: THREE.Vector3; r: number }[] = [], thrad: typeof svepp = [], gard: typeof svepp = [], blad: typeof svepp = []
    for (let k = -4; k <= 4; k++) { const x = k * 0.3, q = h(x, SKURDUR(x) + 0.24); if (q) gard.push({ ...q, r: 0.135 - 0.008 * Math.abs(k) }) }
    const fjarri = (x: number, z: number, m: number) => gard.every((q) => Math.hypot(q.p.x - x, q.p.z - z) > m)
    for (let i = 0; i < 2600 && svepp.length < 150; i++) { const x = (slembi(i, 1) - 0.5) * 3.9, z = 4.6 + 4.2 * slembi(i, 2), q = h(x, z); if (!q || q.n.y < 0.35 || z < SKURDUR(x) + 0.35 || !fjarri(x, z, 0.2)) continue; const jadar = Math.max(Math.abs(x) / 1.7, (z - 5) / 3.6); if (slembi(i, 3) > 0.12 + 0.88 * jadar ** 3 || svepp.some((s) => s.p.distanceTo(q.p) < 0.11)) continue; svepp.push({ ...q, r: 0.032 + 0.018 * slembi(i, 4) }) }
    for (let i = 0; i < 9000 && thrad.length < 3200; i++) { const x = (slembi(i, 5) - 0.5) * 3.9, z = 4.5 + 4.3 * slembi(i, 6), q = h(x, z); if (q && q.n.y > 0.3 && z > SKURDUR(x) + 0.1 && fjarri(x, z, 0.17)) thrad.push({ ...q, r: 0.7 + 0.6 * slembi(i, 7) }) }
    for (const f of [-1, 1]) for (let k = 0; k < 6; k++) { const z = 5.35 + k * 0.13; for (let x = 2.05; x > 0.8; x -= 0.03) { const q = h(f * x, z); if (q && q.n.y > 0.42) { blad.push({ ...q, r: 1 }); break } } }
    return { svepp, thrad, gard, blad }
  }, [g]), upp = useMemo(() => new THREE.Vector3(0, 1, 0), []), lj = (x: Tota) => ham === 'totur' && tota === x
  const setja = (q: { p: THREE.Vector3; n: THREE.Vector3; r: number } | undefined, o: THREE.Object3D, s = 1) => { if (!q) return false; o.position.copy(q.p); o.quaternion.setFromUnitVectors(upp, q.n); o.scale.setScalar(q.r * s) }
  const keila = useMemo(() => new THREE.ConeGeometry(0.021, 0.05, 8).translate(0, 0.015, 0), []), gardur = useMemo(() => { const p: [number, number][] = [[0, 0.45], [0.55, 0.42], [0.8, 0.25], [0.84, 0], [0.86, -0.3], [1.02, -0.3], [1.06, 0], [1.14, 0.2], [1.3, 0.24], [1.5, 0.12], [1.66, -0.1]]; return new THREE.LatheGeometry(new THREE.SplineCurve(p.reverse().map((x) => new THREE.Vector2(...x))).getPoints(50), 40) }, [])
  return <group scale={2.7} position={[0, 5.1 * 2.7, -6.5 * 2.7]}>
    <mesh geometry={g.tunga} material={efni} raycast={() => null} /><Hluti geo={g.nedri_g} gerd={SLIM} birta={0.9} />{(['f', 'a', 'j', 'm'] as const).map((k) => <Hluti key={k} geo={g[`nedri_${k}`]} gerd={{ ...TONN, a: '#bdb49e', b: '#9c9074' }} />)}
    <Agnir n={t.thrad.length} litur={lj('thrad') ? '#fff0d0' : '#dc918e'} ljos={lj('thrad') ? 0.45 : 0.03} gegn={1} f={(i, _t, o) => { if (ham === 'taugar' || ham === 'kort') return false; return setja(t.thrad[i], o) }}><primitive object={keila} attach="geometry" /></Agnir>
    <Agnir n={t.svepp.length} litur={lj('svepp') ? '#ff5a4a' : '#e0504e'} ljos={lj('svepp') ? 0.6 : 0.08} f={(i, T, o) => setja(t.svepp[i], o, lj('svepp') ? 1.25 + 0.12 * Math.sin(T * 3 + i) : 1)}><sphereGeometry args={[1, 18, 14]} /></Agnir>
    <Agnir n={t.gard.length} litur={lj('gard') ? '#ff9a7a' : '#d0686a'} ljos={lj('gard') ? 0.4 : 0.03} f={(i, _t, o) => setja(t.gard[i], o)}><primitive object={gardur} attach="geometry" /></Agnir>
    <Agnir n={t.blad.length} litur={lj('blad') ? '#ff9a7a' : '#d0686a'} ljos={lj('blad') ? 0.45 : 0.03} f={(i, _t, o) => { const q = t.blad[i]; if (!q) return false; o.position.copy(q.p); o.rotation.set(0, 0, q.p.x > 0 ? -0.9 : 0.9); o.scale.set(3.4, 0.8, 0.75) }}><sphereGeometry args={[0.055, 20, 14]} /></Agnir>
    {ham === 'rett' && <Agnir n={t.svepp.length + t.gard.length * 14 + t.blad.length * 6} litur="#fff" ljos={0} lita={(i, c) => { c.set(BR[BRL[i % 5]].c) }} f={(i, T, o) => {
      const a = t.svepp.length, b = t.gard.length * 14; let q, w = 0, r = 0; if (i < a) { q = t.svepp[i]; r = 0 } else if (i < a + b) { q = t.gard[(i - a) % t.gard.length]; w = i * 2.4; r = 0.16 } else { q = t.blad[(i - a - b) % t.blad.length]; w = i; r = 0.05 }
      if (!q) return false; o.position.copy(q.p).addScaledVector(q.n, 0.06); o.position.x += Math.cos(w) * r; o.position.z += Math.sin(w) * r; o.scale.setScalar(0.042 * (1 + 0.15 * Math.sin(T * 3 + i)))
    }}><sphereGeometry args={[1, 14, 12]} /></Agnir>}
  </group>
}

/* ---------- Bragðlaukurinn ---------- */
const NF = 19, radi = (t: number) => (0.55 + 0.95 * Math.sin(Math.PI * Math.min(1, t * 0.86 + 0.1))) * (1 - 0.8 * t ** 4), breidd = (t: number) => 0.05 + 0.4 * Math.sin(Math.PI * Math.min(1, t * 0.88 + 0.1)) ** 1.1 * (1 - 0.72 * t ** 2.5), haed = (t: number) => -2.15 + 4.2 * t
const FR = Array.from({ length: NF }, (_, i) => (i === 0 ? [0, 0] : i < 7 ? [0.5, ((i - 1) / 6) * 6.283] : [1, ((i - 7) / 12) * 6.283 + 0.26]) as [number, number])
/** Hver fruma skynjar eitt bragð. Fremstu frumunum er raðað þannig að öll fimm sjáist. */
const NEMUR: Bragd[] = FR.map((_, i) => ({ 18: 'saett', 7: 'beiskt', 17: 'salt', 8: 'surt', 16: 'umami', 9: 'saett' } as Record<number, Bragd>)[i] ?? BRL[(i * 3) % 5])
function frumunet([ro, w]: [number, number]) {
  const ns = 40, nr = 18, p: number[] = [], ix: number[] = []
  for (let i = 0; i <= ns; i++) { const t = i / ns, r = radi(t) * ro, b = breidd(t) * (i === 0 || i === ns ? 0.02 : 1); for (let j = 0; j < nr; j++) { const a = (j / nr) * 6.283, u = Math.cos(a) * b, v = Math.sin(a) * b; p.push(Math.sin(w) * (r + u) + Math.cos(w) * v, haed(t), Math.cos(w) * (r + u) - Math.sin(w) * v); if (i < ns) { const k = i * nr + j, l = i * nr + ((j + 1) % nr); ix.push(k, k + nr, l, l, k + nr, l + nr) } } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); return g
}
interface Smakk { t: number; bod: number }
function Fruma1({ i, br, styrkur, s }: { i: number; br: Bragd; styrkur: number; s: MutableRefObject<Smakk> }) {
  const g = useMemo(() => frumunet(FR[i]), []), c = useMemo(() => new THREE.Color(), []), m = useMemo(() => vefjaefni({ a: '#f0b8a8', b: '#c87a78', tid: 1.6, hryf: 0.012, gljai: 0.7 }), []), [ro, w] = FR[i], n = NEMUR[i], svar = n === br ? 1 : styrkur > 0.72 && slembi(i, 5) < 0.55 ? 0.35 : 0
  const har = useMemo(() => mergeGeometries([0, 1, 2, 3].map((k) => new THREE.CapsuleGeometry(0.018, 0.26, 4, 8).translate(Math.sin(w) * radi(1) * ro + 0.045 * Math.cos(k * 1.57), 2.2, Math.cos(w) * radi(1) * ro + 0.045 * Math.sin(k * 1.57))))!, [])
  useFrame((_, dt) => { const v = svar * Math.min(1, 0.25 + styrkur) * s.current.bod, k = Math.min(1, dt * 7); c.set('#f0b8a8').lerp(new THREE.Color(BR[n].c), 0.28 + 0.6 * v); m.color.lerp(c, k); m.emissive.set(BR[n].c); m.emissiveIntensity += (0.55 * v - m.emissiveIntensity) * k })
  return <group><mesh geometry={g} material={m} raycast={() => null} /><mesh geometry={har} raycast={() => null}><meshPhysicalMaterial color="#ffe0d4" roughness={0.4} clearcoat={0.8} envMapIntensity={0.4} /></mesh></group>
}
const TH = { thekja: { a: '#e89a92', b: '#b85c60', tid: 1.2, hryf: 0.03, blodrur: 0.9, btid: 1.7, gljai: 0.4 }, undir: { a: '#c86a64', b: '#8a3c40', tid: 1.4, hryf: 0.02, gljai: 0.4 } }
/** Þekjan í kringum laukinn, skorin í miðju. */
function thekja(pt: [number, number][]) {
  const l = new THREE.LatheGeometry(pt.map(([r, y]) => new THREE.Vector2(r, y)), 60, Math.PI / 2, Math.PI), s = new THREE.ShapeGeometry(new THREE.Shape(pt.map(([r, y]) => new THREE.Vector2(r, y)))), a = s.clone().scale(-1, 1, 1); const ix = a.index!; for (let i = 0; i < ix.count; i += 3) { const k = ix.getX(i); ix.setX(i, ix.getX(i + 1)); ix.setX(i + 1, k) } a.computeVertexNormals()
  return mergeGeometries([l, s, a])!
}
function Laukur({ br, styrkur, s }: { br: Bragd; styrkur: number; s: MutableRefObject<Smakk> }) {
  const net = useMemo(() => { const inn: [number, number][] = Array.from({ length: 24 }, (_, i) => { const t = i / 23; return [Math.max(0.46, radi(t) + breidd(t) + 0.03), haed(t)] }); return { t: thekja([[1.2, -2.5], ...inn, [0.52, 2.3], [0.8, 2.42], [2.4, 2.5], [5.2, 2.36], [5.2, -2.3], [2.6, -2.62], [1.2, -2.5]]), u: thekja([[0.02, -2.6], [1.2, -2.54], [2.6, -2.66], [5.2, -2.34], [5.2, -4.6], [0.02, -4.6], [0.02, -2.6]]) } }, [])
  const taug = useMemo(() => FR.filter((_, i) => i % 3 === 1 || i === 0).map(([ro, w], i) => ({ n: NEMUR[FR.findIndex((q) => q[0] === ro && q[1] === w)], g: ror([[0.18 * Math.sin(i * 2), -6.4, 0.5 + 0.18 * Math.cos(i * 2)], [0.1 * Math.sin(i * 2), -4.4, 0.6], [Math.sin(w) * ro * 0.6, -3, Math.cos(w) * ro * 0.6 + 0.35], [Math.sin(w) * (ro * 1.1 + 0.2), -1.9, Math.cos(w) * (ro * 1.1 + 0.2) + 0.15], [Math.sin(w + 0.2) * (ro * 1.45 + 0.34), -0.9, Math.cos(w + 0.2) * (ro * 1.45 + 0.34)]], 0.055, 70, 8) })), [])
  const jon = br === 'salt' || br === 'surt', el = useMemo(() => FR.map((f, i) => ({ f, i })).filter((x) => NEMUR[x.i] === br), [br]), bod = useRef(0)
  useFrame((_, dt0) => { const dt = HR.stopp ? 0 : Math.min(dt0, 0.05); s.current.t += dt; const t = s.current.t, m = t < 0.7 ? 0 : 0.42 + 0.58 * Math.exp(-(t - 0.9) / 1.1); s.current.bod += (Math.min(1, m) - s.current.bod) * Math.min(1, dt * 7); bod.current = s.current.bod })
  const sam = useMemo(() => ({ saett: new THREE.CylinderGeometry(0.1, 0.1, 0.05, 6), salt: new THREE.SphereGeometry(0.075, 16, 12), surt: new THREE.SphereGeometry(0.05, 14, 10), beiskt: new THREE.IcosahedronGeometry(0.1, 0), umami: new THREE.CapsuleGeometry(0.05, 0.12, 6, 12) }), [])
  return <group position={[0, 0.9, 0]}>
    <Hluti geo={net.t} gerd={TH.thekja} /><Hluti geo={net.u} gerd={TH.undir} />
    {FR.map((_, i) => <Fruma1 key={i} i={i} br={br} styrkur={styrkur} s={s} />)}
    {taug.map((t, i) => <Aed key={i} geo={t.g} litur="#ffe08a" ljos="#fff6c0" att={-1} hradi={1.6} puls={t.n === br ? 1.1 : styrkur > 0.72 ? 0.35 : 0.05} />)}
    <Agnir key={br} n={90} litur={BR[br].c} ljos={0.45} f={(i, T, o) => {
      if (slembi(i, 1) > 0.15 + 0.85 * styrkur) return false; const u = (slembi(i) + T * 0.16) % 1, x = el[i % el.length], [ro, w] = x.f, t = Math.max(0, s.current.t - slembi(i, 7) * 0.6), kom = Math.min(1, t / 0.6)
      if (i % 3 && kom < 1) { o.scale.setScalar(kom) } const ax = Math.sin(w) * radi(1) * ro, az = Math.cos(w) * radi(1) * ro, fx = (slembi(i, 2) - 0.5) * 6, fz = (slembi(i, 3) - 0.5) * 1.6 + 0.3
      if (u < 0.45) { const k = u / 0.45, e = k * k * (3 - 2 * k); o.position.set(fx * (1 - e) + ax * e, 4.2 - 1.7 * e + 0.3 * Math.sin(k * 3.14) * slembi(i, 4), fz * (1 - e) + az * e); o.scale.multiplyScalar(Math.min(1, k * 5)) }
      else if (jon) { const k = (u - 0.45) / 0.55, tt = 1 - 0.55 * k, r = radi(tt) * ro + breidd(tt) * 0.98; o.position.set(Math.sin(w) * r, haed(tt) + 0.35 * (1 - k), Math.cos(w) * r + 0.03); o.scale.multiplyScalar(Math.min(1, (1 - k) * 3)) }
      else { const k = (u - 0.45) / 0.55, f = k > 0.7 ? (k - 0.7) / 0.3 : 0; o.position.set(ax + 0.07 * Math.cos(i) - f * fx * 0.25, 2.5 + 0.03 * Math.sin(T * 9 + i) + f * 1.2, az + 0.07 * Math.sin(i)); o.scale.multiplyScalar(1 - f) }
      o.rotation.set(i + T * 0.6, i * 2, 0)
    }}><primitive object={sam[br]} attach="geometry" /></Agnir>
    {!jon && <Agnir key={`b${br}`} n={60} litur={BR[br].c} ljos={0.9} gegn={0.85} f={(i, T, o) => { const x = el[i % el.length], [ro, w] = x.f, k = (slembi(i, 6) + T * 0.35) % 1, tt = 0.95 - 0.7 * k, r = radi(tt) * ro + breidd(tt) * 0.98; if (slembi(i, 8) > bod.current * (0.3 + styrkur)) return false; o.position.set(Math.sin(w) * r, haed(tt), Math.cos(w) * r + 0.03); o.scale.setScalar(Math.min(1, k * 6, (1 - k) * 4)) }}><sphereGeometry args={[0.045, 12, 10]} /></Agnir>}
    {!MJO && <><Merki position={[0.35, 2.35, 0.3]} hlid={70} texti="Bragðhola" flokkur="lina" /><Merki position={[1.5, 0, 0.9]} hlid={90} texti="Bragðfruma" flokkur="lina" /><Merki position={[0.1, -5, 0.6]} hlid={90} texti="Taug" flokkur="lina" /><Merki position={[-3.8, 1, 0]} hlid={-90} texti="Þekja" flokkur="lina" /></>}
  </group>
}
type Syn = 'tunga' | 'laukur'
const HORN: Record<Syn | 'ofan', Horn> = { ofan: { fra: MJO ? [0, 36, 3] : [0, 27, 2], a: [0, 0, MJO ? 1 : -1] }, tunga: { fra: MJO ? [0, 24, 27] : [0, 18, 20], a: [0, MJO ? -2 : 0, MJO ? 1.5 : 0.4] }, laukur: { fra: MJO ? [3, 6, 30] : [4, 6, 20], a: [0, MJO ? -1.4 : -0.4, 0] } }
export default function BragdFlipi({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['tunga', 'laukur'] as const, 'tunga')), [ham, setHam] = useState<Kort>('totur'), [tota, setTota] = useState<Tota>('svepp'), [br, setBr] = useState<Bragd>('saett'), [st, setSt] = useState(0.4), s = useRef<Smakk>({ t: 0, bod: 0 }), T = TOTUR[tota]
  const takki = <Takkar merki="Sýn" kostir={[['tunga', 'Tungan'], ['laukur', 'Bragðlaukurinn']]} gildi={syn} velja={setSyn} />, val = <Takkar merki="Hvað á að sýna" kostir={[['totur', 'Toturnar'], ['taugar', 'Taugarnar'], ['kort', 'Bragðkortið']]} gildi={ham === 'rett' ? 'kort' : ham} velja={(x) => setHam(x)} />
  const blad = syn === 'laukur' ? <>{takki}<h2>{BR[br].h}</h2><Mal>{BR[br].x}</Mal><Takkar merki="Bragð" kostir={BRL.map((x) => [x, BR[x].n])} gildi={br} velja={(x) => { setBr(x); s.current.t = 0 }} /><Sledi n="Styrkur" v={st} set={setSt} gildi={st < 0.33 ? 'dauft' : st < 0.72 ? 'greinilegt' : 'mjög sterkt'} />
      <Maelar merki={[['Boð í taug', '#ffe08a']]} f={() => [[s.current.bod * (0.35 + 0.65 * st)]]} /><div className="takkar"><button type="button" className="adal" onClick={() => { s.current.t = 0 }}>Smakka aftur</button></div>
      <Mal className="smatt">{st >= 0.72 ? <>Þegar bragðið er mjög sterkt svara fleiri frumur í lauknum. <H b="Gu 647" /></> : <>Boðin eru sterkust fyrsta augnablikið og dofna svo á nokkrum sekúndum. <H b="Gu 647" /></>} Fullorðin manneskja hefur 3000 til 10.000 bragðlauka. <H b="Gu 647" /></Mal></>
    : ham === 'totur' ? <>{takki}{val}<Mal className="smatt">Bragðið segir til um matinn áður en þú kyngir honum. Beiskt bragð varar til dæmis við, því mörg eiturefni í jurtum eru beisk. <H b="Gu 646" /></Mal><h2>{T.h}</h2><p className="latina">{T.n}, {T.l}</p><Mal>{T.x}</Mal><Takkar merki="Totur" kostir={(Object.keys(TOTUR) as Tota[]).map((x) => [x, TOTUR[x].n])} gildi={tota} velja={setTota} /></>
    : ham === 'taugar' ? <>{takki}{val}<h2>Þrjár heilataugar bera bragðið</h2><Mal>Andlitstaugin sér um fremri tvo þriðju og tungu- og koktaugin um aftasta þriðjunginn. Flökkutaugin nær aðeins neðst í kokið. Allar enda í sama kjarna í heilastofninum. <H b="Gu 647" /></Mal><Mal className="smatt">Þaðan fara boðin um stúku upp í heilabörk. Sum fara beint í munnvatnskjarnana og því færðu vatn í munninn. <H b="Gu 647, 648" /></Mal></>
    : <>{takki}{val}<h2>{ham === 'kort' ? 'Þetta kort er rangt' : 'Allt bragð finnst alls staðar'}</h2><Mal>{ham === 'kort' ? <>Kortið er í mörgum gömlum bókum og segir að sætt finnist bara fremst og beiskt aftast. Það stenst ekki. <H r={['spence22', 'chandra06']} /></> : <>Bragðlaukar á öllum svæðum nema öll fimm brögðin. Munurinn á milli svæða er lítill. <H r={['spence22', 'chandra06']} /></>}</Mal>
      <div className="takkar"><button type="button" className="adal" onClick={() => setHam(ham === 'kort' ? 'rett' : 'kort')}>{ham === 'kort' ? 'Sjá rétta mynd' : 'Sjá gamla kortið'}</button></div>{ham === 'rett' && <Mal className="smatt">Hver litur er eitt bragð: bleikt sætt, hvítt salt, gult súrt, grænt beiskt og appelsínugult umami.</Mal>}</>
  return <Leiksvid {...ramma} lykill={`${syn}${ham}${tota}${br}`} blad={blad}>
    <Strigi key={syn} horn={HORN[syn === 'tunga' && (ham === 'taugar' || ham === 'kort' || (ham === 'totur' && (tota === 'gard' || tota === 'blad'))) ? 'ofan' : syn]} hlidrun={0.13} min={5} max={90} ljomi={0.2} lysing={syn === 'tunga' ? 'Tungan séð ofan frá' : 'Bragðlaukur skorinn í tvennt'}><Suspense fallback={null}>
      {syn === 'laukur' ? <Laukur br={br} styrkur={st} s={s} /> : <><Tungan ham={ham} tota={tota} />{!MJO && ham === 'taugar' && <><Merki position={tp(0.7, 7)} hlid={90} texti="Andlitstaug (VII)" flokkur="lina" /><Merki position={tp(-0.6, 4.1)} hlid={-90} texti="Tungu- og koktaug (IX)" flokkur="lina" /></>}{!MJO && ham === 'kort' && <><Merki position={tp(0, 8.2)} hlid={90} texti="Sætt" flokkur="lina" /><Merki position={tp(1.2, 7.2)} hlid={90} texti="Salt" flokkur="lina" /><Merki position={tp(1.4, 5.8)} hlid={90} texti="Súrt" flokkur="lina" /><Merki position={tp(0, 4.3)} hlid={-90} texti="Beiskt" flokkur="lina" /></>}</>}
    </Suspense></Strigi>
  </Leiksvid>
}
const tp = (x: number, z: number, y = -4.4): P3 => [x * 2.7, (y + 5.1) * 2.7, (z - 6.5) * 2.7]
