import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import { pudi } from '../magi/pudi'
import { useMjukt, useVef } from '../sjukdomar/Senur'
import { Jardlag } from '../sjukdomar/vefir/sameiginlegt/jardlag'
import { Agnir } from '../svid/Agnir'
import { Leiksvid, mjuk, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { GERD, MJO } from './efni'

type Syn = 'slim' | 'trefjar' | 'lyf' | 'vordur'
const D = 0.8, NX = 21, NZ = 5, HAED = 1.5, GER = ['#6fc85a', '#e0b84a', '#5ab0c8', '#d8824a']
const topp = (x: number, z: number) => 0.09 * Math.sin(x * 0.9 + 0.5) + 0.06 * Math.sin(z * 1.4 + x * 0.4)
/** Hvelfingin yfir eitlabletti í smáþörmum. */
const hvelf = (x: number, z: number) => 1.5 * Math.exp(-((x / 3.1) ** 2) - ((z / 3.2) ** 2)) + topp(x, z) * 0.6
const erM = (x: number) => Math.abs(x) < 1.7
interface Lag { innra: number; ytra: number }
const T1 = 0.75, T2 = 2.1
function Thekja({ hvel, skemmd, saela }: { hvel: boolean; skemmd: { current: number }; saela: { current: number } }) {
  const f = useMemo(() => pudi((u, v, w, p) => { p.set(u * D * 0.485, v * HAED * 0.5 - HAED * 0.5, w * D * 0.485) }), []), m = useVef({ a: '#ffffff', b: '#c8a09c', tid: 2.4, hryf: 0.02, gljai: 0.8 }), kj = useVef(GERD.kjarni), F = useRef<THREE.InstancedMesh>(null), K = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), []), y = hvel ? hvelf : topp
  const c = useMemo(() => ({ f: new THREE.Color('#f0b8a4'), b: new THREE.Color('#9fd8dc'), m: new THREE.Color('#ffd05a'), s: new THREE.Color('#7a4a4a'), g: new THREE.Color('#ffd9a8'), l: new THREE.Color() }), [])
  useFrame(() => {
    if (!F.current || !K.current) return
    for (let i = 0; i < NX * NZ; i++) {
      const ix = i % NX, iz = Math.floor(i / NX), x = (ix - (NX - 1) / 2 + (iz % 2) * 0.5) * D, z = -iz * D - 0.1, h = y(x, z), e = skemmd.current * Math.exp(-(((x - 0.8) / 2.6) ** 2)), M = hvel && erM(x) && ix % 2 === 0, B = !hvel && (ix * 3 + iz * 2) % 7 === 3
      o.position.set(x, h - e * 0.3, z); o.rotation.set(0, 0, Math.atan((y(x + 0.05, z) - y(x - 0.05, z)) / 0.1) * 0.8 + e * 0.3 * (slembi(i) - 0.5)); o.scale.set(1 - e * 0.22, (M ? 0.62 : 1) - e * 0.4, 1 - e * 0.1); o.updateMatrix(); F.current.setMatrixAt(i, o.matrix)
      c.l.copy(M ? c.m : B ? c.b : c.f); if (!M && !B) c.l.lerp(c.g, saela.current * 0.7); c.l.lerp(c.s, Math.min(1, e * 1.1)); F.current.setColorAt(i, c.l)
      o.position.set(x + (M ? 0.2 : 0), h - (M ? 0.6 : HAED * 0.7) - e * 0.1, z + D * 0.4); o.scale.setScalar(iz ? 0 : 1 - e * 0.3); o.updateMatrix(); K.current.setMatrixAt(i, o.matrix)
    }
    F.current.instanceMatrix.needsUpdate = true; K.current.instanceMatrix.needsUpdate = true; if (F.current.instanceColor) F.current.instanceColor.needsUpdate = true
  })
  return <><instancedMesh ref={F} args={[f, m, NX * NZ]} frustumCulled={false} raycast={() => null} /><instancedMesh ref={K} args={[undefined, kj, NX * NZ]} frustumCulled={false} raycast={() => null}><sphereGeometry args={[0.17, 22, 16]} /></instancedMesh></>
}
const litaGer = (i: number, c: THREE.Color) => { c.set(GER[Math.floor(slembi(i, 9) * 4)]) }
/** Y-laga mótefni. */
const ypsilon = () => { const a = (x0: number, y0: number, x1: number, y1: number) => { const g = new THREE.CapsuleGeometry(0.022, Math.hypot(x1 - x0, y1 - y0), 4, 8); g.rotateZ(-Math.atan2(x1 - x0, y1 - y0)); g.translate((x0 + x1) / 2, (y0 + y1) / 2, 0); return g }; return mergeGeometries([a(0, -0.12, 0, 0), a(0, 0, 0.09, 0.11), a(0, 0, -0.09, 0.11)]) }
function Sena({ syn, trefjar, lyf }: { syn: Syn; trefjar: number; lyf: boolean }) {
  const hvel = syn === 'vordur', y = hvel ? hvelf : topp, veik = syn === 'lyf' && lyf, tr = syn === 'trefjar' ? trefjar : 0
  const fj = useMjukt(veik ? 0.08 : hvel ? 0.32 : syn === 'trefjar' ? 0.55 + 0.45 * trefjar : 1, 0.7), cd = useMjukt(veik ? 1 : 0, veik ? 0.28 : 1.2), skemmd = useMjukt(veik ? 0.85 : 0, veik ? 0.22 : 0.9), saela = useMjukt(tr, 0.8), tm = useRef(0)
  const L: Lag = hvel ? { innra: 0.12, ytra: 0.55 } : { innra: T1, ytra: T2 }, slim = useMjukt(veik ? 0.75 : 1, 0.5)
  const s1 = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#8fdce8', transparent: true, opacity: 0.36, roughness: 0.18, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false, emissive: '#2a7c8c', emissiveIntensity: 0.16 }), []), s2 = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#c8ecf0', transparent: true, opacity: 0.16, roughness: 0.2, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }), []), bv = useVef({ a: '#a8525a', b: '#5e2634', tid: 1.1, hryf: 0.05, gljai: 0.15 }), eit = useVef({ a: '#b48ad8', b: '#6a4a9c', tid: 3, hryf: 0.03, gljai: 0.5 })
  useFrame((_, dt) => { tm.current += Math.min(dt, 0.05) })
  const y1 = (x: number, z: number) => y(x, z) + L.innra * slim.current, y2 = (x: number, z: number) => y(x, z) + L.ytra * slim.current + 0.06 * Math.sin(x * 1.7 + tm.current * 0.5), n = MJO ? 210 : 420, W = 15.4
  const ger = (i: number, t: number, p: THREE.Object3D) => { const x = (slembi(i) - 0.5) * W, z = 0.12 - slembi(i, 1) * 3, a = y1(x, z) + 0.12, b = y2(x, z) + (hvel ? 0.9 : 0.5); p.position.set(x + 0.18 * Math.sin(t * 0.5 + i), a + (b - a) * slembi(i, 2) + 0.07 * Math.sin(t * 0.8 + i * 2), z); p.rotation.set(slembi(i, 3) * 3, slembi(i, 4) * 3, slembi(i, 5) * 3 + 0.3 * Math.sin(t * 0.7 + i)); return mjuk(0, 0.12, fj.current - slembi(i, 6) * 0.94) }
  const yps = useMemo(ypsilon, [])
  return <group position={[0, hvel ? -1.3 : -0.9, 0]}><Thekja key={hvel ? 'h' : 's'} hvel={hvel} skemmd={skemmd} saela={saela} />
    <Jardlag key={`c${hvel}`} x0={-8.7} x1={8.7} dypt={3.3} topp={(x, z) => y(x, z) - HAED - 0.02} botn={() => -5.2} efni={bv} lykill={() => 1} />
    <Jardlag key={`a${hvel}`} x0={-8} x1={8} dypt={3.4} topp={y1} botn={(x) => y(x, 0) - 0.04} efni={s1} lykill={() => tm.current} rod={4} /><Jardlag key={`b${hvel}`} x0={-8} x1={8} dypt={3.4} topp={y2} botn={(x) => y1(x, 0)} efni={s2} lykill={() => tm.current} rod={5} />
    {/* Stafir og kokkar */}
    <Agnir n={n} litur="#fff" lita={litaGer} f={(i, t, p) => { const s = ger(i, t, p); if (s < 0.01) return false; p.scale.setScalar(s * (0.75 + 0.5 * slembi(i, 7))) }}><capsuleGeometry args={[0.07, 0.24, 6, 12]} /></Agnir>
    <Agnir n={n >> 1} litur="#fff" lita={(i, c) => litaGer(i + 700, c)} f={(i, t, p) => { const s = ger(i + 700, t, p); if (s < 0.01) return false; p.scale.setScalar(s) }}><sphereGeometry args={[0.095, 16, 12]} /></Agnir>
    {/* IgA kemur úr þekjunni og sest á bakteríurnar */}
    {(syn === 'slim' || hvel) && <Agnir n={MJO ? 70 : 130} litur="#ffe28a" ljos={0.7} f={(i, t, p) => { const u = (slembi(i, 11) + t * 0.07) % 1, x = (slembi(i, 12) - 0.5) * W, z = 0.15 - slembi(i, 13) * 2; p.position.set(x + 0.1 * Math.sin(t + i), THREE.MathUtils.lerp(y(x, z) - 0.2, y2(x, z), u), z); p.rotation.set(0, i + t * 0.4, 0.5 * Math.sin(t + i)); p.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }}><primitive object={yps} attach="geometry" /></Agnir>}
    {/* Trefjar, stuttar fitusýrur og loft */}
    {syn === 'trefjar' && <><Agnir n={MJO ? 14 : 26} litur="#b8d878" ljos={0.15} f={(i, t, p) => { if (slembi(i, 21) > tr) return false; const u = (slembi(i, 20) + t * 0.045) % 1, x = (slembi(i, 22) - 0.5) * 14; p.position.set(x + 0.4 * Math.sin(t * 0.3 + i), THREE.MathUtils.lerp(5.2, 1.5, mjuk(0, 0.55, u)), 0.2 - slembi(i, 23) * 2); p.rotation.set(0.4 * Math.sin(i), i, 1.2 + 0.5 * Math.sin(i * 3 + t * 0.2)); const s = 1 - mjuk(0.5, 1, u); p.scale.set(0.4 + 0.6 * s, s * Math.min(1, u * 9), 0.4 + 0.6 * s) }}><capsuleGeometry args={[0.055, 1.5, 6, 12]} /></Agnir>
      <Agnir n={MJO ? 90 : 170} litur="#ffcf4a" ljos={0.7} r={0.055} f={(i, t, p) => { if (slembi(i, 24) > tr * 0.95 + 0.04) return false; const u = (slembi(i, 25) + t * 0.09) % 1, x = (slembi(i, 26) - 0.5) * 14, z = 0.25 - slembi(i, 27) * 1.6; p.position.set(x + 0.15 * Math.sin(t + i), THREE.MathUtils.lerp(y2(x, z) - 0.3, y(x, z) - 0.9, mjuk(0, 1, u)), Math.max(z, u > 0.6 ? 0.25 : z)); p.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
      <Agnir n={MJO ? 12 : 22} litur="#dff4ff" ljos={0.05} gegn={0.35} f={(i, t, p) => { if (slembi(i, 28) > tr) return false; const u = (slembi(i, 29) + t * 0.07) % 1; p.position.set((slembi(i, 30) - 0.5) * 14 + 0.2 * Math.sin(t * 2 + i), 1.8 + u * 4.5, 0.3 - slembi(i, 31)); p.scale.setScalar((0.08 + 0.16 * u) * Math.min(1, (1 - u) * 7)) }}><sphereGeometry args={[1, 22, 16]} /></Agnir></>}
    {/* C. difficile og eitrið */}
    <Agnir n={MJO ? 34 : 64} litur="#d8283c" ljos={0.35} f={(i, t, p) => { const s = mjuk(0, 0.1, cd.current - slembi(i, 40) * 0.95); if (s < 0.01) return false; const x = 0.8 + (slembi(i, 41) - 0.5) * 9, z = 0.2 - slembi(i, 42) * 2.4; p.position.set(x + 0.15 * Math.sin(t * 0.6 + i), y(x, z) + 0.25 + slembi(i, 43) * 1.5, z); p.rotation.set(slembi(i, 44) * 3, 0, slembi(i, 45) * 3 + 0.2 * Math.sin(t + i)); p.scale.setScalar(s) }}><capsuleGeometry args={[0.1, 0.42, 8, 16]} /></Agnir>
    <Agnir n={70} litur="#ff5a7a" ljos={0.9} r={0.04} f={(i, t, p) => { if (slembi(i, 46) > cd.current - 0.25) return false; const u = (slembi(i, 47) + t * 0.12) % 1, x = 0.8 + (slembi(i, 48) - 0.5) * 7; p.position.set(x, THREE.MathUtils.lerp(1.5, -0.7, u), 0.3); p.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6)) }} />
    {/* Varðstöðin: M-frumur hleypa sýnum í gegn og griplufrumur taka við */}
    {hvel && <><Agnir n={7} litur="#6fc85a" ljos={0.35} f={(i, t, p) => { const u = (i / 7 + t * 0.06) % 1, x = ([-1.6, 0, 1.6] as number[])[i % 3], h = y(x, 0); p.position.set(x + 0.4 * (1 - mjuk(0, 0.3, u)), THREE.MathUtils.lerp(h + 1.6, h - 1.75, mjuk(0, 0.85, u)), 0.42); p.rotation.z = u * 5; p.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }}><capsuleGeometry args={[0.08, 0.26, 6, 12]} /></Agnir>
      {[-1.6, 0, 1.6].map((x) => <Gripla key={x} x={x} y={hvelf(x, 0) - 1.95} />)}
      <Agnir n={MJO ? 60 : 110} litur="#b48ad8" ljos={0.1} f={(i, t, p) => { const a = slembi(i, 50) * Math.PI * 2, r = Math.sqrt(slembi(i, 51)) * 1.05; p.position.set(Math.cos(a) * r * 2 + 0.05 * Math.sin(t + i), -2.1 + Math.sin(a) * r * 0.62, 0.05 + 0.25 * slembi(i, 52)); p.scale.setScalar(0.9 + 0.2 * Math.sin(t * 1.5 + i)) }}><sphereGeometry args={[0.13, 18, 14]} /></Agnir><mesh position={[0, -2.1, -0.4]} scale={[2.3, 0.8, 0.55]} material={eit} raycast={() => null}><sphereGeometry args={[1, 40, 28]} /></mesh></>}
    {!hvel && <><Merki position={[3.4, T1 * 0.5, 0.1]} texti="Innra slímlag" flokkur="daufur" />{syn !== 'trefjar' && <Merki position={[3.4, T2 * 0.75, 0.3]} texti="Ytra slímlag" flokkur="daufur" />}{!MJO && <Merki position={[-0.4, -0.8, 0.5]} texti="Þekjufrumur" flokkur="daufur" />}</>}
    {syn === 'trefjar' && tr > 0.15 && <Merki position={[-2.2, 0.9, 0.4]} hlid={-30} texti="Stuttar fitusýrur" flokkur="lina" />}{veik && <Merki position={[1.2, 1.2, 0.4]} hlid={50} texti="C. difficile" flokkur="lina fremst" />}
    {hvel && <><Merki position={[1.6, hvelf(1.6, 0) - 0.3, 0.4]} hlid={60} texti="M-fruma" flokkur="lina" /><Merki position={[-1.6, hvelf(-1.6, 0) - 1.95, 0.4]} hlid={-60} texti="Griplufruma" flokkur="lina" /><Merki position={[1.8, -2.1, 0.3]} hlid={50} texti="Eitilfrumur" flokkur="lina" /></>}</group>
}
function Gripla({ x, y }: { x: number; y: number }) {
  const m = useVef({ a: '#5ac8b0', b: '#2a7a70', tid: 5, hryf: 0.03, gljai: 0.7 }), r = useRef<THREE.Group>(null), t = useRef(x), g = useMemo(() => { const k = new THREE.SphereGeometry(0.2, 26, 20), A = Array.from({ length: 7 }, (_, i) => { const a = (i / 7) * Math.PI * 2 + 0.3, c = new THREE.ConeGeometry(0.06, 0.42 + 0.14 * slembi(i, 3), 10); c.translate(0, 0.32, 0); c.rotateZ(a); return c }); return mergeGeometries([k, ...A].map((q) => q.toNonIndexed())) }, [])
  useFrame((_, dt) => { t.current += Math.min(dt, 0.05); if (r.current) { r.current.rotation.z = 0.25 * Math.sin(t.current * 0.7); r.current.scale.setScalar(1 + 0.05 * Math.sin(t.current * 1.6)) } })
  return <group ref={r} position={[x, y, 0.42]}><mesh geometry={g} material={m} raycast={() => null} /></group>
}
const TXT: Record<Exclude<Syn, 'lyf'>, { h: string; x: string; b: string; s: string; sb: string }> = {
  slim: { h: 'Kíló af bakteríum', x: 'Yfir þúsund tegundir búa í þörmunum, flestar í ristlinum. Slímið heldur þeim í hæfilegri fjarlægð. Þær búa í ytra laginu en innra lagið er þétt og næstum tómt.', b: 'Ja 518, 520', s: 'Gulu mótefnin eru IgA. Þau sitja á allt að þremur af hverjum fjórum bakteríum og halda þeim frá veggnum.', sb: 'Ja 521' },
  trefjar: { h: 'Þær borða það sem þú getur ekki melt', x: 'Bakteríurnar brjóta niður trefjar og skila stuttum fitusýrum, meðal annars smjörsýru. Þekjan í ristlinum fær mikið af orku sinni þaðan. Loftið er aukaafurð.', b: 'Ja 520; Gu 798', s: 'Þær mynda líka K-vítamín og nokkur B-vítamín.', sb: 'Gu 798; Ja 520' },
  vordur: { h: 'Varðstöð í smáþörmunum', x: 'Yfir eitlablettum í dausgörninni sitja M-frumur. Þær hafa hvorki þykkt slím né venjulegar örtotur. Þær grípa bakteríur og afhenda ónæmisfrumunum fyrir innan sýni.', b: 'Ja 498', s: 'Þannig lærir ónæmiskerfið að þekkja íbúana og velur hverju á að svara.', sb: 'Ja 498, 521' },
}
const HORN: Record<string, Horn> = { flatt: { fra: [1.6, 2.8, MJO ? 17 : 14.6], a: [0, MJO ? -0.6 : 0.1, -0.3] }, hvel: { fra: [1.2, 2, MJO ? 16.5 : 14.2], a: [0, MJO ? -2 : -1, -0.3] } }
export default function Gestirnir({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['slim', 'trefjar', 'lyf', 'vordur'] as const, 'slim')), [tr, setTr] = useState(0.5), [lyf, setLyf] = useState(false)
  useEffect(() => { if (syn !== 'lyf') setLyf(false) }, [syn])
  const blad = <><Takkar merki="Sýn" kostir={[['slim', 'Sambýlið'], ['trefjar', 'Trefjar'], ['lyf', 'Sýklalyf'], ['vordur', 'Varðstöðin']]} gildi={syn} velja={setSyn} />
    {syn === 'lyf' ? <><h2>{lyf ? 'Autt pláss fyrir óboðna' : 'Fullt hús ver sig sjálft'}</h2><Mal>{lyf ? <>Breiðvirk sýklalyf drepa líka góðu bakteríurnar. Þá getur C. difficile fjölgað sér í tóminu. Eitrið úr henni skemmir þekjuna og veldur slæmum niðurgangi. <H b="Ja 520, 521" /></> : <>Bakteríurnar keppa um pláss og næringu. Á meðan þær eru nógu margar kemst C. difficile varla að. <H b="Ja 520" /></>}</Mal>
      <div className="takkar"><button type="button" className="adal" aria-pressed={lyf} onClick={() => setLyf(!lyf)}>{lyf ? 'Fá bakteríurnar aftur' : 'Hvað ef þú færð breiðvirkt sýklalyf?'}</button></div>{lyf && <Mal className="smatt">Ein leið til að fá þær aftur er að flytja hægðir úr heilbrigðri manneskju. <H b="Ja 520" /></Mal>}</>
      : <>{syn === 'slim' && <Mal className="smatt">Bakteríurnar í þörmunum gera gagn. Þær hjálpa þér að melta og verja þig fyrir öðrum bakteríum. <H b="Ja 520" /></Mal>}<h2>{TXT[syn].h}</h2><Mal>{TXT[syn].x} <H b={TXT[syn].b} r={syn === 'trefjar' ? ['okeefe16'] : undefined} /></Mal>{syn === 'trefjar' && <Sledi n="Trefjar í matnum" v={tr} set={setTr} gildi={tr < 0.2 ? 'litlar' : tr < 0.7 ? 'nokkrar' : 'miklar'} />}<Mal className="smatt">{TXT[syn].s} <H b={TXT[syn].sb} /></Mal></>}</>
  return <Leiksvid {...ramma} lykill={`${syn}${lyf}`} blad={blad}><Strigi horn={HORN[syn === 'vordur' ? 'hvel' : 'flatt']} hlidrun={0.12} lysing="Slímhúð ristilsins með slími og bakteríum"><Suspense fallback={null}><Sena syn={syn} trefjar={tr} lyf={lyf} /></Suspense></Strigi></Leiksvid>
}
