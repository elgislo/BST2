import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Agnir } from '../svid/Agnir'
import { glerefni, Leiksvid, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { vefjaefni } from '../svid/vefur'
import { MJO } from './Auga'
import './auga.css'
import { littapa, rofslitur, svorun, type Keila, type Sjon } from './litir'

type Syn = 'keilur' | 'ber'
const KEILUR: { id: Keila; n: string; litur: string; x: number }[] = [{ id: 'bla', n: 'Blá keila', litur: '#5a8aff', x: -1 }, { id: 'graen', n: 'Græn keila', litur: '#4ad06a', x: 0 }, { id: 'raud', n: 'Rauð keila', litur: '#ff5a4a', x: 1 }]
const BL = MJO ? 2.5 : 3.6, YO = -1.1, YN = -4.6
interface Ljos { ham: 'einn' | 'thrir'; nm: number; rgb: [number, number, number] }
const GRUNN: [number, number, number] = [620, 535, 450]
const svar = (l: Ljos, k: Keila) => (l.ham === 'einn' ? svorun(k, l.nm) : Math.min(100, GRUNN.reduce((s, nm, i) => s + l.rgb[i] * svorun(k, nm) * [1.25, 0.62, 1][i], 0)))
/** Litur ljóssins númer i þegar þrjú ljós blandast. */
const agnalitur = (l: Ljos, i: number, c: THREE.Color) => { if (l.ham === 'einn') return rofslitur(l.nm, c); const s = l.rgb[0] + l.rgb[1] + l.rgb[2] || 1, u = slembi(i, 8) * s; return rofslitur(u < l.rgb[0] ? 640 : u < l.rgb[0] + l.rgb[1] ? 535 : 450, c) }
function Frumur({ ljos }: { ljos: Ljos }) {
  const g = useMemo(() => { const l = (p: [number, number][]) => new THREE.LatheGeometry(new THREE.SplineCurve(p.map(([x, y]) => new THREE.Vector2(x, y))).getPoints(90), 56); return { himna: l([[0, YN - 0.12], [0.26, YN], [0.6, -2.9], [0.86, YO - 0.12], [0.5, YO + 0.06], [0.48, YO + 0.2], [1.02, YO + 0.7], [1.12, 0.6], [0.92, 1.35], [0.98, 2], [0.88, 2.7], [0.36, 3.15], [0.27, 3.7], [0.72, 4.2], [0.95, 4.6], [0.6, 4.85], [0, 4.88]]), diskur: new THREE.CylinderGeometry(1, 1, 0.055, 40) } }, [])
  return <>{KEILUR.map((k) => <Ein key={k.id} k={k} g={g} ljos={ljos} />)}</>
}
const ND = 34, grl = new THREE.Color()
function Ein({ k, g, ljos }: { k: (typeof KEILUR)[number]; g: Record<'himna' | 'diskur', THREE.BufferGeometry>; ljos: Ljos }) {
  const E = useMemo(() => ({ himna: glerefni(k.litur, 0.8), d: vefjaefni({ a: k.litur, b: new THREE.Color(k.litur).multiplyScalar(0.45).getStyle(), tid: 5, hryf: 0.01 }), kj: vefjaefni({ a: '#6a78d0', b: '#3c4490', tid: 3, hryf: 0.02 }), hv: vefjaefni({ a: '#ff9a5a', b: '#c0502c', tid: 5, hryf: 0.03 }) }), []), d = useRef<THREE.InstancedMesh>(null), s = useRef(0)
  useEffect(() => { const o = new THREE.Object3D(), m = d.current!; for (let i = 0; i < ND; i++) { const u = i / (ND - 1); o.position.y = YN + 0.12 + u * (YO - YN - 0.35); const r = 0.24 + 0.52 * u; o.scale.set(r, 1, r); o.updateMatrix(); m.setMatrixAt(i, o.matrix) } m.instanceMatrix.needsUpdate = true }, [])
  useFrame((_, dt) => { s.current += (svar(ljos, k.id) / 100 - s.current) * Math.min(1, dt * 7); E.d.emissive.set(k.litur); grl.set(k.litur); E.d.emissiveIntensity = 1.1 * s.current; E.d.color.copy(grl).multiplyScalar(0.16 + 0.84 * s.current); (E.d.userData.u.vB.value as THREE.Color).copy(grl).multiplyScalar(0.06 + 0.4 * s.current) })
  return <group position={[k.x * BL, 0, 0]}><instancedMesh ref={d} args={[g.diskur, E.d, ND]} frustumCulled={false} raycast={() => null} /><mesh geometry={g.himna} material={E.himna} renderOrder={6} raycast={() => null} /><mesh position={[0, 2.05, 0]} material={E.kj}><sphereGeometry args={[0.62, 36, 24]} /></mesh>
    {Array.from({ length: 11 }, (_, i) => <mesh key={i} position={[Math.cos(i * 2.4) * (0.28 + 0.34 * slembi(i, 1)), YO + 0.75 + (1.25 * i) / 11, Math.sin(i * 2.4) * (0.28 + 0.34 * slembi(i, 1))]} rotation={[0.3 * slembi(i, 2), 0, 0.4 * (slembi(i, 3) - 0.5)]} material={E.hv}><capsuleGeometry args={[0.12, 0.45, 6, 12]} /></mesh>)}
    <Merki position={[0, YN - (MJO ? 0.75 : 0.65), 0]} texti={k.n} flokkur="daufur" breyta={(e) => { const t = `${MJO ? '' : `${k.n}, `}${Math.round(s.current * 100)}%`; if (e.textContent !== t) { e.textContent = t; e.style.width = 'max-content' } }} /></group>
}
/** Ljóseindir sem keilan gleypir hverfa í ytri liðnum. Hinar fara beint í gegn. */
function Ljosagnir({ ljos }: { ljos: Ljos }) {
  const N = 150, m = useMemo(() => new THREE.MeshBasicMaterial({ toneMapped: false }), []), r = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), []), c = useMemo(() => new THREE.Color(), []), t = useRef(0)
  useFrame((_, dt) => { const q = r.current; if (!q) return; t.current += Math.min(dt, 0.05); const afl = ljos.ham === 'einn' ? 1 : Math.min(1, (ljos.rgb[0] + ljos.rgb[1] + ljos.rgb[2]) / 1.6)
    for (let i = 0; i < N; i++) { const h = t.current * 0.42 + slembi(i, 1), u = h % 1, lota = Math.floor(h), k = KEILUR[i % 3], gl = slembi(i + lota * 31, 2) * 100 < svar(ljos, k.id), e = gl ? YO - 0.3 - 2.9 * slembi(i + lota * 7, 3) : -7.4, y = 7 - u * 15.5, a = slembi(i, 5) * 6.28, d = 0.5 * Math.sqrt(slembi(i, 6)), th = y < YO ? Math.max(0.35, 1 - (YO - y) * 0.2) : 1
      o.position.set(k.x * BL + Math.cos(a) * d * th, y, Math.sin(a) * d * th); o.scale.setScalar(slembi(i, 9) > afl || y < e ? 0 : 1); o.scale.y *= 3.4; o.updateMatrix(); q.setMatrixAt(i, o.matrix); q.setColorAt(i, agnalitur(ljos, i + lota * 13, c).multiplyScalar(1.7)) }
    q.instanceMatrix.needsUpdate = true; if (q.instanceColor) q.instanceColor.needsUpdate = true })
  return <instancedMesh ref={r} args={[undefined, m, N]} frustumCulled={false} raycast={() => null} renderOrder={8}><sphereGeometry args={[0.06, 10, 8]} /></instancedMesh>
}
function Rof({ nm, set }: { nm: number; set: (n: number) => void }) {
  const X = (n: number) => ((n - 400) / 300) * 256, d = (k: Keila) => Array.from({ length: 76 }, (_, i) => `${i ? 'L' : 'M'}${X(400 + i * 4).toFixed(1)} ${(84 - svorun(k, 400 + i * 4) * 0.74).toFixed(1)}`).join('')
  return <svg className="ferill" viewBox="0 0 256 104" role="img" aria-label="Svörun keilanna eftir bylgjulengd" onPointerDown={(e) => { const r = e.currentTarget.getBoundingClientRect(); set(Math.round(400 + ((e.clientX - r.left) / r.width) * 300)) }}><defs><linearGradient id="rof">{Array.from({ length: 21 }, (_, i) => <stop key={i} offset={i / 20} stopColor={`#${rofslitur(400 + i * 15).getHexString()}`} />)}</linearGradient></defs><rect x="0" y="86" width="256" height="7" rx="3.5" fill="url(#rof)" />
    {KEILUR.map((k) => <g key={k.id}><path d={d(k.id)} fill="none" stroke={k.litur} strokeWidth="2.2" /><circle cx={X(nm)} cy={84 - svorun(k.id, nm) * 0.74} r="4" fill={k.litur} /></g>)}<path d={`M${X(nm)} 6V97`} stroke="#fff" strokeOpacity="0.7" /></svg>
}
const litarheiti = (nm: number) => (nm < 435 ? 'Fjólublátt' : nm < 490 ? 'Blátt' : nm < 505 ? 'Blágrænt' : nm < 545 ? 'Grænt' : nm < 565 ? 'Gulgrænt' : nm < 578 ? 'Gult' : nm < 610 ? 'Appelsínugult' : 'Rautt')
/* ---------- Berjamórinn ---------- */
const NL = 3000, NB = 12
const thufa = (x: number, z: number) => 1.7 * Math.exp(-(x * x) / 14 - (z * z) / 9) + 0.22 * Math.sin(x * 1.7) * Math.cos(z * 1.3)
function Berjamor({ sjon, tind, umferd, tina }: { sjon: Sjon; tind: number[]; umferd: number; tina: (i: number) => void }) {
  const r = useRef<THREE.InstancedMesh>(null), g = useMemo(() => { const g = new THREE.SphereGeometry(0.2, 12, 8); g.scale(1, 0.22, 0.62); g.translate(0.16, 0, 0); return g }, []), lm = useMemo(() => new THREE.MeshPhysicalMaterial({ roughness: 0.55, clearcoat: 0.25, envMapIntensity: 0.35 }), []), jm = useMemo(() => new THREE.MeshStandardMaterial({ roughness: 1 }), []), bm = useMemo(() => new THREE.MeshPhysicalMaterial({ roughness: 0.3, clearcoat: 0.7, envMapIntensity: 0.45 }), [])
  const litir = useMemo(() => Array.from({ length: NL }, (_, i) => { const t = slembi(i, 41), c = new THREE.Color().setRGB(...((t < 0.62 ? [104, 126, 30] : t < 0.84 ? [66, 98, 32] : [142, 146, 44]).map((x) => x / 255) as [number, number, number]), THREE.SRGBColorSpace); return c.multiplyScalar(0.55 + 0.85 * slembi(i, 42)) }), [])
  const ber = useMemo(() => Array.from({ length: NB }, (_, i) => { const a = (i / NB) * 6.28 + slembi(i, umferd * 3 + 50) * 0.8, d = 0.35 + 0.65 * slembi(i, umferd * 3 + 51), x = Math.cos(a) * d * (MJO ? 2.1 : 3.9), z = Math.sin(a) * d * 1.9 + 0.7; return [x, thufa(x, z) + 0.25, z] as [number, number, number] }), [umferd])
  const jord = useMemo(() => { const p = new THREE.PlaneGeometry(16, 11, 90, 60); p.rotateX(-Math.PI / 2); const a = p.attributes.position; for (let i = 0; i < a.count; i++) a.setY(i, thufa(a.getX(i), a.getZ(i)) - 0.06); p.computeVertexNormals(); return p }, [])
  useEffect(() => { const m = r.current!, o = new THREE.Object3D(); for (let i = 0; i < NL; i++) { const m1 = i % 5 < 3 ? 0.62 : 1, x = (slembi(i, 1) - 0.5) * 13 * m1, z = (slembi(i, 2) - 0.5) * 8.4 * m1 + 0.3; o.position.set(x, thufa(x, z) + 0.12 * slembi(i, 3), z); o.rotation.set((slembi(i, 4) - 0.5) * 1.1, slembi(i, 5) * 6.28, 0.2 + 0.7 * slembi(i, 6)); o.scale.setScalar(0.75 + 0.7 * slembi(i, 7)); o.updateMatrix(); m.setMatrixAt(i, o.matrix) } m.instanceMatrix.needsUpdate = true }, [])
  useEffect(() => { const m = r.current!, c = new THREE.Color(); litir.forEach((l, i) => m.setColorAt(i, littapa(c.copy(l), sjon))); m.instanceColor!.needsUpdate = true; bm.color.copy(littapa(c.set('#c4261e'), sjon)); jm.color.copy(littapa(c.set('#2c3414'), sjon)) }, [sjon])
  return <group position={[0, -0.6, 0]}><mesh geometry={jord} material={jm} raycast={() => null} /><instancedMesh ref={r} args={[g, lm, NL]} frustumCulled={false} raycast={() => null} />
    {ber.map((p, i) => !tind.includes(i) && <group key={`${umferd}.${i}`} position={p}><mesh material={bm}><sphereGeometry args={[0.17, 24, 18]} /></mesh><mesh position={[0, 0.16, 0]} material={jm}><sphereGeometry args={[0.035, 8, 6]} /></mesh><mesh onClick={(e) => { if (e.delta < 8) { e.stopPropagation(); tina(i) } }}><sphereGeometry args={[MJO ? 0.42 : 0.3, 10, 8]} /><meshBasicMaterial transparent opacity={0} depthWrite={false} /></mesh></group>)}</group>
}
const HORN: Record<Syn, Horn> = { keilur: { fra: MJO ? [0, 1, 27] : [2.4, 1.6, 21], a: MJO ? [0, -4.6, 0] : [0, -0.5, 0] }, ber: { fra: [0, MJO ? 7.6 : 6.6, MJO ? 7.6 : 8.4], a: [0, MJO ? -1.3 : 0, MJO ? 1.2 : 0.4] } }
const SJON: [Sjon, string][] = [['oll', 'Allar þrjár'], ['an-raudra', 'Án rauðra keilna'], ['an-graenna', 'Án grænna keilna']]
export default function Litirnir({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['keilur', 'ber'] as const, 'keilur')), [ham, setHam] = useState<Ljos['ham']>('einn'), [nm, setNm] = useState(580), [rgb, setRgb] = useState<Ljos['rgb']>([0.8, 0.8, 0])
  const [sjon, setSjon] = useState<Sjon>('oll'), [tind, setTind] = useState<number[]>([]), [umferd, setUmferd] = useState(0), byrjun = useRef(0), [timar, setTimar] = useState<Partial<Record<Sjon, number>>>({})
  const ljos = useMemo<Ljos>(() => ({ ham, nm, rgb }), [ham, nm, rgb]), upp = (s: Sjon) => { setSjon(s); setTind([]); setUmferd((u) => u + 1); byrjun.current = performance.now() }
  useEffect(() => { byrjun.current = performance.now() }, [syn])
  const tina = (i: number) => { if (tind.includes(i)) return; const n = [...tind, i]; setTind(n); if (n.length === NB) setTimar({ ...timar, [sjon]: (performance.now() - byrjun.current) / 1000 }) }
  const [b, g, r] = KEILUR.map((k) => svar(ljos, k.id)), jafnt = Math.max(r, g, b) > 30 && Math.min(r, g, b) / Math.max(r, g, b) > 0.72, buid = tind.length === NB
  const setK = (i: number) => (v: number) => setRgb(rgb.map((x, j) => (j === i ? v : x)) as Ljos['rgb'])
  const blad = <><Takkar merki="Sýn" kostir={[['keilur', 'Keilurnar þrjár'], ['ber', 'Litblinda']]} gildi={syn} velja={setSyn} />
    {syn === 'keilur' ? <><h2>{ham === 'einn' ? `${litarheiti(nm)}, ${nm} nm` : jafnt ? 'Hvítt' : 'Blandað ljós'}</h2>
      {ham === 'einn' && nm === 580 && <Mal className="smatt">Augað hefur aðeins þrjár gerðir af keilum en þú sérð óteljandi liti. Dragðu bylgjulengdina til og sjáðu hvernig keilurnar svara. <H b="Gu 615" /></Mal>}
      <Mal>{ham === 'einn' ? <>Engin keila veit hvaða litur kemur. Hver gerð svarar bara mismikið og heilinn les litinn úr hlutfallinu. Nú er það {Math.round(r)} : {Math.round(g)} : {Math.round(b)}. <H b="Gu 615" /></> : jafnt ? <>Þegar allar þrjár svara álíka mikið sérðu hvítt. Engin ein bylgjulengd er hvít. <H b="Gu 616" /></> : <>Þrjú ljós nægja til að kalla fram nánast alla liti. Skjárinn þinn gerir einmitt þetta. Reyndu að búa til hvítt. <H b="Gu 615, 616" /></>}</Mal>
      <Takkar merki="Ljós" kostir={[['einn', 'Ein bylgjulengd'], ['thrir', 'Blanda þremur']]} gildi={ham} velja={setHam} />
      {ham === 'einn' ? <><Rof nm={nm} set={setNm} /><Sledi n="Bylgjulengd" min={400} max={700} step={1} v={nm} set={setNm} gildi={`${nm} nm`} /></> : <><Sledi n="Rautt ljós" v={rgb[0]} set={setK(0)} /><Sledi n="Grænt ljós" v={rgb[1]} set={setK(1)} /><Sledi n="Blátt ljós" v={rgb[2]} set={setK(2)} /></>}
      {!(ham === 'einn' && nm === 580) && <Mal className="smatt">Keilurnar draga nafn af litnum sem þær nema best en líta ekki þannig út. Hámark rauðu keilunnar er í raun við 570 nm, í gulum lit. <H b="Gu 614, 615" /></Mal>}</>
      : <><h2>{buid ? `Öll berin á ${Math.round(timar[sjon] ?? 0)} sekúndum` : `Tíndu berin, ${tind.length} af ${NB}`}</h2><Takkar merki="Keilur" kostir={SJON} gildi={sjon} velja={upp} />
        <Mal>{sjon === 'oll' ? <>Rauð ber sjást vel í grænu lyngi þegar allar keilur eru til staðar. Taktu svo eina gerð í burtu og reyndu aftur. <H b="Gu 616" /></> : sjon === 'an-raudra' ? <>Rauði endi litrófsins styttist. Rautt verður dökkt og erfitt að greina það frá grænu. <H b="Gu 616" r={['vienot99']} /></> : <>Litrófið er jafn langt og áður en rautt og grænt renna saman. Aðeins grænu keilurnar gátu greint á milli. <H b="Gu 616" r={['vienot99']} /></>}</Mal>
        {Object.keys(timar).length > 0 && <ul className="lykill i-rod">{SJON.filter(([k]) => timar[k]).map(([k, n]) => <li key={k}>{n}: {Math.round(timar[k]!)} s</li>)}</ul>}
        <div className="takkar"><button type="button" className={buid ? 'adal' : ''} onClick={() => upp(sjon)}>Ný ber</button></div>
        <Mal className="smatt">Genin fyrir rauðu og grænu keilurnar eru á X-litningnum. Þess vegna eru um 8% karla af evrópskum uppruna litblind en um 0,4% kvenna. Mjög sjaldgæft er að bláar keilur vanti. <H b="Gu 616" r={['birch12']} /></Mal></>}</>
  return <Leiksvid {...ramma} lykill={`${syn}${ham}${sjon}${buid}`} blad={blad}>
    <Strigi horn={HORN[syn]} hlidrun={0.12} min={4} max={50} ljomi={syn === 'ber' ? 0 : 0.28} lysing={syn === 'keilur' ? 'Þrjár gerðir keilna' : 'Ber í lyngi'}>
      {syn === 'keilur' ? <><Frumur ljos={ljos} /><Ljosagnir ljos={ljos} /></> : <Berjamor sjon={sjon} tind={tind} umferd={umferd} tina={tina} />}
    </Strigi>
  </Leiksvid>
}

/* Senurnar eru líka notaðar í símaútgáfunni, src/simi. */
export { Berjamor, BL, Frumur as Keilur, KEILUR, YO, HORN as LITAHORN, litarheiti, Ljosagnir, NB, svar as keilusvar }
