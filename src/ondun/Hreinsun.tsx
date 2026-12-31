import { Suspense, useEffect, useMemo, useRef, useState, type MutableRefObject, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { MJO, Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Agnir } from '../svid/Agnir'
import { HR } from '../svid/hradi'
import { Leiksvid, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { vefjaefni } from '../svid/vefur'
import { Maelar } from '../utkirtlar/Maelar'
import { Elta } from './Likon'
import { aleid, AND, Brjost, nullstilla, RUM } from './Senur'

const SYNIR = [['bif', 'Bifhárin'], ['ryk', 'Hvar lendir rykið?'], ['hosti', 'Hóstinn']] as const
type Syn = (typeof SYNIR)[number][0]

/* ---------- Þekjan í barkanum ---------- */
const LX = 6.4, LZ = 1.7, ROD = 5, DALK = 22, TOPP = 1
const BIKAR = (i: number, j: number) => (i * 3 + j * 5) % 11 === 4 || (j === ROD - 1 && (i === 5 || i === 15))
/** Ein fruma sem ávalur kubbur. Bikarfruman er breið efst og mjó neðst. */
function frumunet(x: number, z: number, w: number, d: number, bikar: boolean, k: number) {
  const g = new THREE.BoxGeometry(1, 1, 1, 6, 16, 6), p = g.attributes.position, v = new THREE.Vector3(), n = new THREE.Vector3()
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i); const h = v.y + 0.5, a = v.x * 2, b = v.z * 2; n.set(a * Math.sqrt(1 - (b * b) / 3.2), 0, b * Math.sqrt(1 - (a * a) / 3.2))
    const br = bikar ? 0.42 + 0.72 * Math.sin(Math.max(0, h - 0.1) * 2.1) ** 1.4 : 0.86 + 0.14 * h + 0.09 * Math.sin(h * 5 + k * 7), bung = 1 - 0.55 * Math.max(0, h - 0.93) / 0.07 * 0.3
    p.setXYZ(i, x + (n.x * w * br * bung) / 2 + 0.05 * Math.sin(h * 4 + k * 9) * (1 - h), -1.45 + h * 2.45 + (h > 0.9 ? 0.05 * (1 - (a * a + b * b) / 2) : 0), z + (n.z * d * (0.94 + 0.06 * h) * bung) / 2)
  }
  g.computeVertexNormals(); return g
}
const harefni = () => {
  const u = { t: { value: 0 }, m: { value: 1 } }, m = new THREE.MeshPhysicalMaterial({ color: '#ffd9c2', roughness: 0.4, clearcoat: 0.6, envMapIntensity: 0.4, emissive: '#ff9a7a', emissiveIntensity: 0.1 })
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, { hT: u.t, hM: u.m }); s.vertexShader = 'uniform float hT,hM;\n' + s.vertexShader.replace('#include <begin_vertex>', `vec3 transformed=position;
    {vec3 o=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz;float h=position.y/.62;float q=fract(hT-o.x*.17-o.z*.06+fract(o.x*13.7+o.z*7.1)*.05);
    float l,c;if(q<.28){float r=q/.28;r=r*r*(3.-2.*r);l=mix(-.62,.72,r);c=-.25*sin(r*3.1416);}else{float r=(q-.28)/.72;l=mix(.72,-.62,r*r*(3.-2.*r));c=1.5*sin(r*3.1416);}
    l=mix(-.15,l,hM);c=mix(.9,c,hM);float a=l-c*h*.55;transformed.x+=sin(a)*position.y;transformed.y=cos(a)*position.y;}`) }
  return { m, u }
}
function Thekja({ reyk }: { reyk: MutableRefObject<number> }) {
  const { g, gb, kj, korn, har } = useMemo(() => {
    const F: THREE.BufferGeometry[] = [], B: THREE.BufferGeometry[] = [], kj: [number, number, number, number][] = [], korn: [number, number, number, number][] = [], har: [number, number][] = [], w = (LX * 2) / DALK, d = (LZ * 2) / ROD
    for (let i = 0; i < DALK; i++) for (let j = 0; j < ROD; j++) {
      const k = i * 31 + j, x = -LX + (i + 0.5) * w + (slembi(k) - 0.5) * 0.08, z = -LZ + (j + 0.5) * d, b = BIKAR(i, j); (b ? B : F).push(frumunet(x, z, w * (b ? 1.02 : 1.06), d * 1.05, b, slembi(k, 2)))
      if (j === ROD - 1) kj.push([x, b ? -1.05 : -0.55 + (slembi(k, 5) - 0.5) * 0.9, z + d / 2 - 0.03, b ? 0.13 : 0.19]); if (b && j === ROD - 1) for (let q = 0; q < 26; q++) korn.push([x + (slembi(q, k) - 0.5) * 0.42, -0.15 + slembi(q, k + 1) * 1.02, z + d / 2 - 0.02, 0.05 + 0.045 * slembi(q, k + 2)])
      if (!b) for (let q = 0; q < 22; q++) har.push([x + (slembi(q, k + 7) - 0.5) * w * 0.92, z + (slembi(q, k + 8) - 0.5) * d * 0.92])
    }
    return { g: mergeGeometries(F)!, gb: mergeGeometries(B)!, kj, korn, har }
  }, [])
  const ef = useMemo(() => ({ f: vefjaefni({ a: '#e8a596', b: '#b86a68', tid: 5, hryf: 0.012 }), b: vefjaefni({ a: '#d9b98a', b: '#a8804e', tid: 5, hryf: 0.012 }), k: vefjaefni({ a: '#7b4a9a', b: '#4c2b6c', tid: 9, hryf: 0.02 }) }), []), h = useMemo(harefni, []), hg = useMemo(() => { const g = new THREE.CylinderGeometry(0.012, 0.02, 0.62, 6, 9); g.translate(0, 0.31, 0); return g }, [])
  const im = useRef<THREE.InstancedMesh>(null)
  useEffect(() => { const o = new THREE.Object3D(); har.forEach(([x, z], i) => { o.position.set(x, TOPP - 0.02, z); o.scale.setScalar(0.88 + 0.24 * slembi(i, 3)); o.updateMatrix(); im.current!.setMatrixAt(i, o.matrix) }); im.current!.instanceMatrix.needsUpdate = true }, [har])
  useFrame((_, dt) => { h.u.t.value += dt * 0.95 * (1 - 0.72 * reyk.current); h.u.m.value = 1 - 0.8 * reyk.current })
  return <group><mesh geometry={g} material={ef.f} /><mesh geometry={gb} material={ef.b} />{kj.map(([x, y, z, r], i) => <mesh key={i} position={[x, y, z]} scale={[r * 0.75, r * 1.25, r * 0.6]} material={ef.k}><sphereGeometry args={[1, 24, 18]} /></mesh>)}
    <Agnir n={korn.length} litur="#d6dc86" ljos={0.12} f={(i, _t, o) => { const [x, y, z, r] = korn[i]; o.position.set(x, y, z); o.scale.setScalar(r * (0.85 + 0.6 * reyk.current)) }}><sphereGeometry args={[1, 14, 10]} /></Agnir>
    <instancedMesh ref={im} args={[hg, h.m, har.length]} frustumCulled={false} raycast={() => null} />
    <mesh position={[0, -1.62, 0]}><boxGeometry args={[LX * 2 + 0.1, 0.2, LZ * 2]} /><meshPhysicalMaterial color="#cdb08a" roughness={0.6} /></mesh></group>
}
const slimhaed = (r: number) => 0.3 + 0.55 * r
/** Slímteppið og rykið sem situr í því. Hraðinn er stækkaður svo hann sjáist. */
function Slim({ reyk, tala }: { reyk: MutableRefObject<number>; tala: MutableRefObject<number> }) {
  const g = useMemo(() => new THREE.BoxGeometry(LX * 2, 1, LZ * 2, 110, 1, 14), []), upp = useMemo(() => Float32Array.from(g.attributes.position.array), [g]), t = useRef(0)
  const N = 64, st = useMemo(() => Array.from({ length: N }, (_, i) => ({ x: -LX + slembi(i) * 2 * LX, z: (slembi(i, 1) - 0.5) * 3, y: i % 3 ? 0 : 1.5 + slembi(i, 2) * 3, s: i % 3 ? 1 : 0, b: 0 })), [])
  const hrad = () => 0.62 * (1 - 0.88 * reyk.current)
  const yta = (x: number, z: number) => 0.05 * Math.sin(x * 1.3 - t.current * 2) + 0.03 * Math.sin(x * 2.7 + z * 2 - t.current * 1.3) + 0.09 * reyk.current * Math.sin(x * 0.9 + z)
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); t.current += dt * (1 - 0.7 * reyk.current); const p = g.attributes.position, h = slimhaed(reyk.current)
    for (let i = 0; i < p.count; i++) { const x = upp[i * 3], z = upp[i * 3 + 2], e = upp[i * 3 + 1] > 0; p.setY(i, 1.56 + (e ? h + yta(x, z) : 0.03 * Math.sin(x * 1.1 - t.current * 3))) } p.needsUpdate = true; g.computeVertexNormals()
    let n = 0; for (const a of st) { if (a.s === 0) { a.y -= dt * 0.75; a.x += dt * 0.12; if (a.y <= 0) { a.s = 1; a.y = 0 } } else { a.x += dt * hrad(); n++; if (a.x > LX) { a.x = -LX + Math.random() * LX * 1.7; a.z = (Math.random() - 0.5) * 3; a.y = 2 + Math.random() * 2.6; a.s = 0 } } } tala.current += (n / N - tala.current) * Math.min(1, dt * 2)
  })
  const O = 40
  return <><mesh geometry={g} renderOrder={4} raycast={() => null}><meshPhysicalMaterial color="#c9d680" roughness={0.12} clearcoat={1} transparent opacity={0.36} depthWrite={false} side={THREE.DoubleSide} envMapIntensity={0.9} /></mesh>
    <Agnir n={N} litur="#8a6f58" ljos={0.15} f={(i, _t, o) => { const a = st[i], h = slimhaed(reyk.current); o.position.set(a.x, 1.56 + h * (a.s ? 0.55 + 0.3 * slembi(i, 6) : 1) + a.y, a.z); o.rotation.set(i, i * 2 + (a.s ? 0 : t.current), 0); o.scale.setScalar((0.7 + 0.7 * slembi(i, 4)) * Math.min(1, (LX - Math.abs(a.x)) / 0.4)) }}><icosahedronGeometry args={[0.1, 1]} /></Agnir>
    <Agnir n={O} litur="#5c5a63" ljos={0.05} gegn={0.75} f={(i, q, o) => { if (i / O > reyk.current * 1.02 || reyk.current < 0.05) return false; const u = (slembi(i, 9) + q * 0.09) % 1; o.position.set(-LX + u * 2 * LX, 3 + 0.9 * slembi(i, 3) + 0.25 * Math.sin(q + i), (slembi(i, 5) - 0.5) * 3); o.scale.setScalar(Math.min(1, u / 0.1, (1 - u) / 0.1)) }}><sphereGeometry args={[0.055, 10, 8]} /></Agnir></>
}

/* ---------- Hvar lendir rykið? ---------- */
type Stod = 'nef' | 'berklingar' | 'blodrur' | 'ut'
const lending = (s: number): Stod => (s > 6 ? 'nef' : s >= 1 ? 'berklingar' : s >= 0.5 ? 'blodrur' : 'ut')
const LEND: Record<Stod, { n: string; x: string; b: string; u: [number, number]; horn: Horn }> = {
  nef: { n: 'Hún festist í nefinu', x: 'Loftið beygir skarpt við nefskeljarnar en þungar agnir halda beint áfram og lenda í slíminu. Nær engin ögn stærri en 6 míkrómetrar kemst niður í lungun.', b: 'Gu 474', u: [0.16, 0.36], horn: { fra: [4.4, 6.4, 5], a: [0, 6.1, 0.4] } },
  berklingar: { n: 'Hún sest í smáu berklingana', x: 'Agnir sem eru 1 til 5 míkrómetrar komast fram hjá nefinu. Í berklingunum er loftið orðið svo hægt að þyngdaraflið dregur þær niður á vegginn.', b: 'Gu 474', u: [0.9, 0.985], horn: { fra: [0.4, 4.4, 8.4], a: [-0.1, 4.2, 0] } },
  blodrur: { n: 'Hún nær alla leið í lungnablöðrurnar', x: 'Þetta smáar agnir berast alla leið í blöðrurnar og festast í vökvanum á veggnum. Þar eru engin bifhár. Stórátfrumur éta þær í staðinn.', b: 'Gu 474', u: [0.985, 1], horn: { fra: [0.4, 4.4, 8.4], a: [-0.1, 4.2, 0] } },
  ut: { n: 'Flestar fara aftur út', x: 'Smæstu agnirnar svífa með loftinu inn og út aftur. Reykagnir eru um 0,3 míkrómetrar og allt að þriðjungur þeirra verður samt eftir í lungnablöðrunum.', b: 'Gu 474', u: [0.985, 1], horn: { fra: [0.4, 4.4, 8.4], a: [-0.1, 4.2, 0] } },
}
function Ryk({ s }: { s: number }) {
  const S = lending(s), L = LEND[S], r = 0.014 + 0.012 * Math.log10(s * 10), N = 90, t0 = useRef(0)
  useFrame((_, dt) => { t0.current += dt })
  return <Agnir key={S} n={N} litur="#ffcf7a" ljos={0.35} f={(i, _t, o) => {
    const til = L.u[0] + (L.u[1] - L.u[0]) * slembi(i, 2), t = t0.current * 0.26 - slembi(i) * 2.2; if (t < 0) return false
    let u: number; if (S === 'ut' && i % 3) { const q = t % 2; u = (q < 1 ? q : 2 - q) * til } else u = Math.min(til, t * 1)
    aleid(u, i, o.position); const w = u > 0.8 ? 0.045 + (u - 0.8) * 1.5 : 0.075 * (1 - u * 0.4); o.position.x += (slembi(i, 3) - 0.5) * 2 * w; o.position.y += (slembi(i, 4) - 0.5) * w; o.position.z += (slembi(i, 5) - 0.5) * 2 * w; o.rotation.set(i, i, 0); o.scale.setScalar(r * (0.8 + 0.5 * slembi(i, 6)))
  }}><icosahedronGeometry args={[1, 1]} /></Agnir>
}

/* ---------- Hóstinn ---------- */
const HOSTI = [['Haltu niðri í þér hósta', 'Slímhúðin í barkakýlinu og þar sem barkinn klofnar er sérstaklega næm. Smá ryk þar nægir til að kveikja á viðbragðinu.'], ['Allt að 2,5 lítrar af lofti inn', 'Boðin fara með skreyjutaug upp í mænukylfu. Hún svarar með röð skipana og sú fyrsta er djúp innöndun.'], ['Lokað og kreist', 'Speldið og raddböndin loka leiðinni út. Kviðvöðvar og innri millirifjavöðvar kreista svo loftið þar til þrýstingurinn er 100 mmHg eða meiri.'], ['Allt opnast í einu', 'Loftið springur út. Við munninn mælist það að jafnaði á um 50 km hraða á klukkustund og mest á um 100. Barkinn og berkjurnar leggjast saman um leið, svo loftið fer um þrönga rifu og sópar öllu með sér.']]
function Hostinn({ s, setStig }: { s: MutableRefObject<{ st: number; t: number; p: number; v: number }>; setStig: (n: number) => void }) {
  useFrame((_, dt0) => {
    const dt = HR.stopp ? 0 : Math.min(dt0, 0.05), a = s.current; if (!a.st) { a.p += (0 - a.p) * Math.min(1, dt * 4); a.v += (0 - a.v) * Math.min(1, dt * 4); return } a.t += dt
    if (a.st === 1) { AND.halda = false; AND.hvatt = 1; if (AND.V > RUM.hvild + 2500) { a.st = 2; a.t = 0; AND.hvatt = 0; AND.halda = true; setStig(2) } }
    else if (a.st === 2) { a.p += (1.02 - a.p) * Math.min(1, dt * 1.5); if (a.t > 2.6) { a.st = 3; a.t = 0; AND.halda = false; AND.hvatt = -1; AND.afl = 6; setStig(3) } }
    else { a.p += (0 - a.p) * Math.min(1, dt * 5); a.v = Math.max(0, a.t < 0.12 ? a.t / 0.12 : 1 - (a.t - 0.12) / 1.1); if (a.t > 0.6) AND.hvatt = 0; if (a.t > 5) { a.st = 0; AND.afl = 1; setStig(0) } }
  })
  return <Agnir n={46} litur="#d6dc86" ljos={0.5} f={(i, _t, o) => { const a = s.current, u0 = 0.4 + 0.34 * slembi(i), u = a.st === 3 ? u0 - a.t * (0.9 + 0.5 * slembi(i, 7)) : u0; if (u < 0 || (a.st === 3 && a.t > 3)) return false; aleid(u, i, o.position); o.position.x += (slembi(i, 1) - 0.5) * 0.1; o.position.z += (slembi(i, 2) - 0.5) * 0.1; o.scale.setScalar(0.6 + 0.8 * slembi(i, 3)) }}><icosahedronGeometry args={[0.035, 1]} /></Agnir>
}
const BR: Horn = { fra: [0.9, 4.4, 12.4], a: [0, 4.35, 0] }, TH: Horn = { fra: [1, 2.6, 12.4], a: [0.3, 0.9, 0] }

export default function Hreinsun({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn0] = useState<Syn>(() => undirslod(SYNIR.map((x) => x[0]), 'bif')), [reyk, setReyk] = useState(0), [st, setSt] = useState(1), [stig, setStig] = useState(0)
  const r = useRef(0), tala = useRef(0.6), h = useRef({ st: 0, t: 0, p: 0, v: 0 }), s = 10 ** (st * 2.3 - 1), S = LEND[lending(s)]
  const setSyn = (x: Syn) => { setSyn0(x); setStig(0); h.current = { st: 0, t: 0, p: 0, v: 0 } }
  useEffect(() => { nullstilla() }, [syn])
  const T: Record<Syn, ReactNode> = {
    bif: <><h2>{reyk < 0.2 ? 'Slímteppið fer alltaf upp á við' : reyk < 0.6 ? 'Reykurinn hægir á bifhárunum' : 'Slímið situr eftir'}</h2><Mal>{reyk < 0.2 ? <>Rykið festist í slími og um 200 bifhár á hverri frumu sópa því upp í kok, 10 til 20 slög á sekúndu. Þar kyngir þú því eða hóstar. <H b="Gu 473" /></> : <>Nikótín lamar bifhárin að hluta og reykurinn eykur slímið. Þá er hóstinn eina leiðin eftir til að hreinsa lungun. <H b="Gu 473, 517" /></>}</Mal>
      <Sledi n="Sígarettureykur" v={reyk} set={setReyk} gildi={reyk < 0.2 ? 'enginn' : reyk < 0.6 ? 'nokkur' : 'mikill'} /><div className="takkar"><button type="button" className="adal" onClick={() => setReyk(reyk < 0.2 ? 0.8 : 0)}>{reyk < 0.2 ? 'Hvað ef þú reykir?' : 'Hætta að reykja'}</button></div><Maelar merki={[['Hraði slímsins', '#c9d680'], ['Ryk í slíminu', '#d9a878']]} f={() => [[1 - 0.88 * r.current, r.current < 0.2 ? 'eðlilegur' : 'hægur'], [tala.current]]} />
      <Mal className="smatt">Í raun fer slímið aðeins nokkra millimetra á mínútu og bifhárin slá miklu hraðar en hér. <H b="Gu 473" /></Mal></>,
    ryk: <><p className="talning">Ögnin er {s < 1 ? s.toFixed(2).replace('.', ',') : s.toFixed(1).replace('.', ',')} míkrómetrar</p><h2>{S.n}</h2><Mal>{S.x} <H b={S.b} /></Mal><Sledi n="Stærð agnar" v={st} set={setSt} gildi={s > 6 ? 'gróft ryk' : s >= 1 ? 'fínt ryk' : s >= 0.5 ? 'örfínt ryk' : 'reykur'} />
      <Mal className="smatt">Rautt blóðkorn er um 8 míkrómetrar. Agnirnar á myndinni eru miklu stærri en í raun. <H b="Gu 413" /></Mal></>,
    hosti: <><p className="talning">{stig ? `Skref ${stig} af 3` : 'Viðbragð'}</p><h2>{stig ? HOSTI[stig][0] : 'Ryk snertir slímhúðina'}</h2><Mal className="lagmark">{HOSTI[stig][1]} <H b="Gu 473" r={stig === 3 ? ['han21', 'vansciver11'] : undefined} /></Mal><Maelar merki={[['Loft í lungum', '#8fd4ff'], ['Þrýstingur', '#ff8a6a'], ['Hraði loftsins', '#ffd45a']]} f={() => [[AND.V / 5800, `${(AND.V / 1000).toFixed(1).replace('.', ',')} L`], [h.current.p, `${Math.round(h.current.p * 100)} mmHg`], [h.current.v]]} />
      <div className="takkar"><button type="button" className="adal" disabled={stig > 0} onClick={() => { h.current = { st: 1, t: 0, p: 0, v: 0 }; setStig(1) }}>Hósta</button></div><Mal className="smatt">Hnerri er sama viðbragð nema ertingin byrjar í nefinu og úfurinn beinir loftinu þangað. <H b="Gu 473, 474" /></Mal></>,
  }
  return <Leiksvid {...ramma} lykill={syn + (syn === 'ryk' ? lending(s) : syn === 'hosti' ? stig : '')} blad={<><Takkar merki="Sýn" kostir={SYNIR as unknown as [Syn, string][]} gildi={syn} velja={setSyn} />{syn === 'bif' && reyk < 0.2 && <Mal className="smatt">Í hverjum andardrætti fylgir ryk og sýklar með loftinu. Færu þau alla leið niður myndu þau skemma lungun, svo loftvegirnir hreinsa sig stöðugt. <H b="Gu 473, 474" /></Mal>}{T[syn]}</>}>
    <Strigi key={syn === 'bif' ? 'bif' : 'br'} horn={syn === 'bif' ? TH : syn === 'ryk' ? S.horn : BR} hlidrun={0.12} min={2} max={30} ljomi={0.25} lysing={SYNIR.find((x) => x[0] === syn)![1]}><Suspense fallback={null}>
      {syn === 'bif' ? <><Elta r={r} til={reyk} /><Thekja reyk={r} /><Slim reyk={r} tala={tala} /><Merki position={[3.4, 2.5 + 0.5 * reyk, 0.8]} hlid={MJO ? -20 : 40} texti="Upp í kok" flokkur="lina" />{!MJO && <><Merki position={[2.62, -0.5, LZ]} hlid={130} texti="Bikarfruma" flokkur="lina" /><Merki position={[3.8, 1.25, LZ]} hlid={60} texti="Bifhár" flokkur="lina" /></>}</>
        : <><Brjost rif={0.1} lunga={syn === 'ryk' ? 0.26 : 0.4} skinn gler loft={syn === 'hosti'} />{syn === 'ryk' ? <Ryk s={s} /> : <Hostinn s={h} setStig={setStig} />}</>}
    </Suspense></Strigi>
  </Leiksvid>
}
