import { useEffect, useMemo, useRef, type RefObject } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { useLikanskra } from '../svid/net'
import { Flottalikami, hvild, LIDFYLKI, type Likamsastand } from './Flottalikami'
import { GOLF, TOM } from './flottahlaup'
import { Braut } from './flottaleidir'
import type { P3 } from './flottmot'
import { nyr, rettTog, skref, type Leikur } from './dulherma'
import { RUM, stelling } from './dulstada'
import { Fest } from './DulLiffaeri'
import { Reipi, ROLEGT } from './DulReipi'
import { svaedid } from './DulSpjald'

/** Allt sem breytist í leiknum. Senan og mælirinn lesa þetta í hverjum ramma án þess að React teikni aftur. */
export interface Leikgogn { s: Leikur; fasi: 'byrjun' | 'spil' | 'lok'; /** Sekúndur síðan stigið hófst. */ t: number; L: Likamsastand; lykill: -1 | 0 | 1; tt: number; L0: number }
export const nyttLeikgogn = (): Leikgogn => ({ s: nyr(), fasi: 'byrjun', t: 0, L: { ...hvild(TOM()), skor: [false, false] }, lykill: 0, tt: 0, L0: 300 })
const kl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x)), nalg = (a: number, b: number, dt: number, T: number) => a + (b - a) * (1 - Math.exp(-dt / T))

// ---- Herbergið
const Kassi = ({ p, s, c, r = 0.25, rough = 0.8, rot }: { p: P3; s: P3; c: string; r?: number; rough?: number; rot?: P3 }) => <RoundedBox args={s} radius={Math.min(r, ...s.map((x) => x * 0.49))} smoothness={4} position={p} rotation={rot} raycast={() => null}><meshStandardMaterial color={c} roughness={rough} envMapIntensity={0.5} /></RoundedBox>
/** Sæng í fellingum. */
function saengurnet() {
  const g = new THREE.PlaneGeometry(6.4, 9.6, 46, 60).rotateX(-Math.PI / 2), p = g.attributes.position
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), e = Math.max(Math.abs(x) - 2.7, Math.abs(z) - 4.3, 0); p.setY(i, 0.95 + 0.26 * Math.sin(x * 2.4 + z * 0.7) + 0.2 * Math.sin(z * 1.9 - x) + 0.12 * Math.sin(x * 5 + z * 3) - e * e * 3.2) }
  g.computeVertexNormals(); return g
}
const morgunljos = () => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;void main(){vec2 q=abs(u-.5)*2.;float k=smoothstep(1.,.75,q.x)*smoothstep(1.,.75,q.y)*smoothstep(.02,.07,abs(u.x-.5))*smoothstep(.02,.06,abs(u.y-.5));gl_FragColor=vec4(vec3(1.,.72,.42)*k*.32,1.);\n#include <colorspace_fragment>\n}' })
function Herbergi({ G }: { G: RefObject<Leikgogn> }) {
  const klukka = useRef<THREE.Group>(null), sokkar = useRef<(THREE.Group | null)[]>([]), saeng = useMemo(saengurnet, []), y = RUM.y, ljos = useMemo(morgunljos, [])
  useEffect(() => () => { saeng.dispose(); ljos.dispose() }, [saeng, ljos])
  useFrame(() => {
    const g = G.current, s = g.s, hr = g.fasi === 'spil' && s.t < (s.rod[0]?.t ?? 3) + 0.5 && !ROLEGT, k = klukka.current; if (k) { k.rotation.z = hr ? 0.2 * Math.sin(g.tt * 60) : 0; k.position.y = y + 1.92 + (hr ? 0.25 * Math.abs(Math.sin(g.tt * 14)) : 0) }
    // Sokkarnir liggja á gólfinu þar til einhver beygir sig eftir þeim.
    const n = s.rod.slice(0, s.naest).filter((v) => /sokk/i.test(v.texti) && v.hvad === 'beygja').length; sokkar.current.forEach((o, i) => { if (o) o.visible = n <= i || (n === i + 1 && s.stelling === 'beygja' && s.st < 0.6) })
  })
  const sokkur = (p: P3, r: number, i: number) => <group ref={(g) => { sokkar.current[i] = g }} position={p} rotation={[0, r, 0]}><mesh rotation={[0, 0, 1.25]} position={[-0.1, 0.42, 0]}><capsuleGeometry args={[0.3, 1, 6, 16]} /><meshStandardMaterial color="#e8463f" roughness={0.95} /></mesh><mesh rotation={[Math.PI / 2, 0, -0.35]} position={[0.62, 0.26, 0.42]}><capsuleGeometry args={[0.28, 0.75, 6, 16]} /><meshStandardMaterial color="#e8463f" roughness={0.95} /></mesh><mesh position={[0.86, 0.26, 1]}><sphereGeometry args={[0.285, 20, 14]} /><meshStandardMaterial color="#cdbab4" roughness={0.95} /></mesh><mesh rotation={[0, 1.57, 0]} position={[-0.72, 0.62, 0]}><torusGeometry args={[0.25, 0.12, 12, 24]} /><meshStandardMaterial color="#cdbab4" roughness={0.95} /></mesh></group>
  return <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, GOLF - 0.02, 0]} raycast={() => null}><planeGeometry args={[160, 160]} /><meshStandardMaterial color="#3a2430" roughness={0.75} envMapIntensity={0.3} /></mesh>
    {Array.from({ length: 24 }, (_, i) => <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[0, GOLF, -36 + i * 3.2]} raycast={() => null}><planeGeometry args={[160, 0.07]} /><meshBasicMaterial color="#24141d" /></mesh>)}
    <mesh rotation={[0, -Math.PI / 2, 0]} position={[17, 4, 0]} raycast={() => null}><planeGeometry args={[160, 60]} /><meshStandardMaterial color="#402a44" roughness={0.95} envMapIntensity={0.2} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, GOLF + 0.03, 6.4]} raycast={() => null}><circleGeometry args={[5.4, 64]} /><meshStandardMaterial color="#7a3f58" roughness={1} envMapIntensity={0.2} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, GOLF + 0.05, 6.4]} raycast={() => null}><ringGeometry args={[4.4, 4.8, 64]} /><meshStandardMaterial color="#e2a88a" roughness={1} envMapIntensity={0.2} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0.35]} position={[3, GOLF + 0.07, 8]} material={ljos} raycast={() => null}><planeGeometry args={[11, 9]} /></mesh>
    {/* Gluggi með morgunbirtu á bakveggnum. */}
    <group position={[16.8, 5.6, 7.5]} rotation={[0, -Math.PI / 2, 0]}><Kassi p={[0, 0, 0]} s={[8.6, 9, 0.5]} c="#7a5660" /><mesh position={[0, 0, 0.3]}><planeGeometry args={[7.6, 8]} /><meshBasicMaterial color="#ffb06a" toneMapped={false} /></mesh><mesh position={[1.4, -2, 0.32]}><circleGeometry args={[1.5, 40]} /><meshBasicMaterial color="#ffe9b0" toneMapped={false} /></mesh><Kassi p={[0, 0, 0.4]} s={[0.3, 8, 0.24]} c="#7a5660" /><Kassi p={[0, 0, 0.4]} s={[7.6, 0.3, 0.24]} c="#7a5660" />{[-1, 1].map((h) => <Kassi key={h} p={[h * 5, -0.6, 0.6]} s={[1.8, 11, 0.5]} c="#9c4660" />)}</group>
    {/* Rúmið. Brúnin er við z = 1,1. */}
    <Kassi p={[0, y - 2.9, RUM.bruni - 5.9]} s={[13.6, 1.5, 11.8]} c="#7a4a34" r={0.3} />{[-6, 6].flatMap((x) => [-10.9, RUM.bruni - 0.8].map((z) => <Kassi key={`${x}${z}`} p={[x, GOLF + 0.6, z]} s={[0.8, 1.4, 0.8]} c="#5a3426" />))}
    <Kassi p={[0, y - 1.1, RUM.bruni - 5.7]} s={[13, 2.2, 11.2]} c="#a8949c" r={0.6} rough={0.95} />
    <Kassi p={[0, y + 0.6, RUM.bruni - 12]} s={[13.8, 8, 0.9]} c="#8a5540" r={0.45} />
    <Kassi p={[0, y + 0.45, RUM.bruni - 9.6]} s={[5.6, 1.15, 3]} c="#bdabb2" r={0.55} rough={0.95} rot={[0.16, 0, 0]} />
    <mesh geometry={saeng} position={[5, y - 0.35, -4.2]} raycast={() => null}><meshStandardMaterial color="#4f6fb5" roughness={0.95} side={THREE.DoubleSide} envMapIntensity={0.3} /></mesh>
    {/* Náttborð og vekjaraklukka. */}
    <Kassi p={[8.6, y - 1.5, -8]} s={[3, 5.4, 3]} c="#6a3f30" /><group ref={klukka} position={[8.2, y + 1.92, -7.6]}><group rotation={[0, -2, 0]}><mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.85, 0.85, 0.6, 36]} /><meshPhysicalMaterial color="#e8463f" roughness={0.35} clearcoat={0.8} /></mesh><mesh position={[0, 0, 0.31]}><circleGeometry args={[0.68, 36]} /><meshBasicMaterial color="#fff6ea" /></mesh><mesh position={[0, 0.2, 0.33]}><boxGeometry args={[0.08, 0.44, 0.02]} /><meshBasicMaterial color="#2a1216" /></mesh><mesh position={[0.16, 0, 0.33]} rotation={[0, 0, 1.4]}><boxGeometry args={[0.08, 0.32, 0.02]} /><meshBasicMaterial color="#2a1216" /></mesh>{[-0.5, 0.5].map((x) => <mesh key={x} position={[x, 0.88, 0]}><sphereGeometry args={[0.34, 20, 14, 0, 6.3, 0, 1.7]} /><meshPhysicalMaterial color="#ffc45a" metalness={0.4} roughness={0.3} /></mesh>)}</group></group>
    {sokkur([1.4, GOLF + 0.05, 8.2], 0.5, 0)}{sokkur([-2.6, GOLF + 0.05, 8.6], -0.8, 1)}
  </group>
}

// ---- Blóðið á leið í höfuðið
const HOFUDBLOD = [1, -1].map((h) => new Braut([[h * 0.14, 4.3, 0.2], [h * 0.26, 5.1, 0.25], [h * 0.3, 5.9, 0.15], [h * 0.36, 6.7, 0.05], [h * 0.2, 7.3, 0]])), NIDUR = [1, -1].map((h) => new Braut([[h * 0.1, 3, 0], [h * 0.12, 0.8, 0], [h * 0.8, -1.2, 0.15], [h * 0.85, -4, 0.05], [h * 0.8, -7.6, -0.15]])), av = new THREE.Vector3()
const FOLT = new THREE.Color('#aebcff'), GOTT = new THREE.Color('#ff7a86'), HEITT = new THREE.Color('#ff1420'), lt = new THREE.Color()
const LYSING = 'uniform vec3 c;uniform float k,h;varying vec3 n,v;varying float y;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));float b=smoothstep(h+.12,h-.12,y);gl_FragColor=vec4(c*(.55+1.1*f),(.16+.5*f)*(b*.95+.1)*k);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'
/** Höfuðið fyllist af blóði eða tæmist. Vökvaborðið fer eftir þrýstingnum. */
function Hofud({ G }: { G: RefObject<Leikgogn> }) {
  const { scene } = useLikanskra('./models/likami.glb'), D = useMemo(() => {
    let g!: THREE.BufferGeometry; scene.traverse((o) => { if (o.name === 'hud') g = (o as THREE.Mesh).geometry }); const p = g.attributes.position, i = g.index!, I: number[] = []
    for (let a = 0; a < i.count; a += 3) { const q = [i.getX(a), i.getX(a + 1), i.getX(a + 2)]; if (q.every((x) => p.getY(x) > 5.45 && Math.abs(p.getX(x)) < 1)) I.push(...q) }
    const n = g.clone(); n.setIndex(I); return { n, m: new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { c: { value: new THREE.Color() }, k: { value: 1 }, h: { value: 7 } }, vertexShader: 'varying vec3 n,v;varying float y;void main(){y=position.y;vec4 q=modelViewMatrix*vec4(position+normal*.02,1.);n=normalMatrix*normal;v=-q.xyz;gl_Position=projectionMatrix*q;}', fragmentShader: LYSING }) } }, [scene])
  useEffect(() => () => { D.n.dispose(); D.m.dispose() }, [D])
  useFrame(() => { const p = G.current.s.p; lt.copy(GOTT); if (p < 0) lt.lerp(FOLT, kl(-p)); else lt.lerp(HEITT, kl(p)); (D.m.uniforms.c.value as THREE.Color).copy(lt); D.m.uniforms.h.value = 6.95 + 0.95 * kl(p, -1.4, 1); D.m.uniforms.k.value = 0.75 + 0.6 * kl(Math.abs(p) - 0.4) })
  return <Fest l={3}><mesh geometry={D.n} material={D.m} renderOrder={11} raycast={() => null} /></Fest>
}
/** Nátthúfan. Hún þeytist af þegar þrýstingurinn verður of hár. */
function Hufa({ G }: { G: RefObject<Leikgogn> }) {
  const g = useRef<THREE.Group>(null), dask = useRef<THREE.Group>(null), F = useMemo(() => ({ y: 0, v: 0, r: 0 }), [])
  useFrame((_, dt0) => {
    const q = G.current, s = q.s, dt = Math.min(dt0, 0.05)
    if (s.lok === 'tapadi' && s.hlid === 'hatt') { if (!F.v && !F.y) F.v = 15; F.v -= 13 * dt; F.y = Math.max(0.001, F.y + F.v * dt); F.r += dt * 7; if (F.y <= 0.002) { F.v = 0; F.r = 0 } } else F.y = F.v = F.r = 0
    g.current?.position.set(0, 7.35 + F.y + (s.p > 0.8 && !ROLEGT ? 0.12 * Math.abs(Math.sin(q.tt * 30)) : 0), 0.05); g.current?.rotation.set(-0.12, ROLEGT ? 0 : F.r, 0); if (dask.current) dask.current.rotation.z = -0.5 + 0.12 * Math.sin(q.tt * 2.4) + s.p * 0.3
  })
  const e = (c: string) => <meshStandardMaterial color={c} roughness={0.95} envMapIntensity={0.4} />
  return <Fest l={3}><group ref={g}><mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.12, 0]} scale={[1, 1.12, 1.4]}><torusGeometry args={[0.76, 0.17, 14, 44]} />{e('#c9bab6')}</mesh><mesh scale={[1, 1.05, 1.12]}><sphereGeometry args={[0.77, 36, 18, 0, 6.3, 0, 1.57]} />{e('#5b7fd0')}</mesh><group ref={dask} position={[-0.1, 0.62, 0]}><mesh position={[0, 0.6, 0]}><coneGeometry args={[0.5, 1.6, 30]} />{e('#5b7fd0')}</mesh><mesh position={[0, 1.45, 0]}><sphereGeometry args={[0.24, 20, 16]} />{e('#c9bab6')}</mesh></group></group></Fest>
}

/** Orðið sem stendur yfir höfðinu núna. */
function ordid(g: Leikgogn) {
  const s = g.s, v = s.rod[s.naest - 1], u = v ? s.t - v.t : 9
  if (g.fasi === 'lok') return s.lok !== 'tapadi' ? (s.lok === 'vann' ? 'Fimm mínútur enn…' : '') : s.hlid === 'hatt' ? 'PÍÍÍP!' : g.t > 0.8 ? 'Búmm' : ''
  if (g.fasi !== 'spil') return 'Zzz'
  return s.t < s.rod[0].t && s.t > 0.4 ? 'DRRRING!' : v?.hvad === 'bregda' && u < 1.1 ? 'BÖÖ!' : v?.hvad === 'blod' && u < 1.6 ? 'Úff, blóð' : s.svimi > 0.35 ? 'Svimar…' : s.hiti > 0.4 ? 'Dúndrar!' : ''
}

export function DulLeiksena({ G, botn, onLok }: { G: RefObject<Leikgogn>; botn: RefObject<number>; onLok: () => void }) {
  const { size } = useThree(), mjo = size.width <= 760, V = useRef({ z: -2, bodad: false }), svid = useRef<THREE.Group>(null), hv = useRef<THREE.Group>(null), hofud = useRef(new THREE.Vector3())
  useFrame((_, dt0) => {
    const g = G.current, dt = Math.min(dt0, 0.05), L = g.L; g.tt += dt; g.t += dt; const s = g.s
    if (g.lykill && g.fasi === 'spil') { s.haldid = true; s.mark = nalg(s.mark, g.lykill, dt, 0.28) }
    if (g.fasi === 'spil') {
      // Fyrsti dagurinn byrjar hægt svo hægt sé að lesa hvað er að gerast.
      const h = s.dagur === 1 ? 0.7 + 0.3 * mjuk(5, 14, s.t) : 1; for (let r = dt * h; r > 1e-6; r -= 1 / 90) skref(s, Math.min(r, 1 / 90))
      if (s.lok) { g.fasi = 'lok'; g.t = 0; V.current.bodad = false }
    }
    if (g.fasi === 'lok' && !V.current.bodad && g.t > (s.lok === 'vann' ? 1.2 : 1.9)) { V.current.bodad = true; onLok() }
    stelling(s, g.tt, g.fasi === 'lok' ? g.t : 0, L.stada, ROLEGT)
    const lagt = s.lok === 'tapadi' && s.hlid === 'lagt'
    // Hjarta og æðar fylgja sama reipinu.
    L.puls = nalg(L.puls, 74 + (s.h > 0 ? 80 : 32) * s.h, dt, 0.15); L.kraftur = kl(0.25 + 0.75 * s.h); L.kvidblod = kl(0.6 - 0.6 * s.a, 0.03); L.vodvablod = kl(0.35 - 0.3 * s.a + 0.5 * kl(-s.p)); L.melting = 0.4; L.berkjur = 0.35; L.ondun = 15 + 10 * kl(s.hogg); L.dypt = 0.35
    L.ljosop = lagt ? 0.1 : kl(0.35 + 0.5 * s.kippur + 0.3 * s.u); L.adr = 0; L.lifur = 0; L.taug = {}
    const m = s.stelling === 'liggja' || lagt ? -3.2 : s.stelling === 'sitja' ? 0.4 : 3.2; V.current.z = nalg(V.current.z, mjo ? m : m * 0.3, dt, 0.45); if (svid.current) svid.current.position.z = -V.current.z
    const F = LIDFYLKI.F; if (F) hofud.current.set(0, 7.2, 0.2).applyMatrix4(F[3]); if (hv.current) { hv.current.position.copy(hofud.current); hv.current.position.y += 2.6 }
  }, -1)
  return <><group ref={svid}>
    <Herbergi G={G} />
    <Flottalikami f={() => G.current.L} /><Hofud G={G} /><Hufa G={G} />
    {/* Blóðið: upp í höfuðið þegar þrýstingurinn dugir, annars sígur það niður í fæturna. */}
    <Agnir n={46} litur="#ff4a4a" ljos={0.8} r={0.085} f={(i, t, o) => { const s = G.current.s, F = LIDFYLKI.F; if (!F || slembi(i, 1) > 0.55 + 0.5 * s.p) return false; const u = (slembi(i, 2) + t * 0.5) % 1; HOFUDBLOD[i % 2].a(u, F, o.position); o.position.x += (slembi(i, 3) - 0.5) * 0.14; o.position.z += (slembi(i, 4) - 0.5) * 0.14; o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    <Agnir n={60} litur="#e23a48" ljos={0.6} r={0.1} f={(i, t, o) => { const s = G.current.s, F = LIDFYLKI.F; if (!F || s.stelling === 'liggja' || slembi(i, 1) > 0.12 - s.p * 0.9) return false; const u = (slembi(i, 2) + t * 0.3) % 1; NIDUR[i % 2].a(u, F, o.position); o.position.x += (slembi(i, 3) - 0.5) * 0.4; o.position.z += (slembi(i, 4) - 0.5) * 0.4; o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 3)) }} />
    {/* Stjörnur við yfirlið og gufa út um eyrun. */}
    <Agnir n={7} litur="#ffd34a" ljos={1.4} f={(i, t, o) => { const g = G.current, s = g.s, a = s.lok === 'tapadi' && s.hlid === 'lagt' ? kl(g.t * 2 - 0.8) : s.lok ? 0 : kl((s.svimi - 0.25) * 2.4); if (a < 0.03) return false; const w = i * 0.898 + (ROLEGT ? 0 : t * 2.4); o.position.copy(hofud.current); o.position.x += Math.cos(w) * 1.7; o.position.z += Math.sin(w) * 1.7; o.position.y += 1.3 + 0.22 * Math.sin(w * 2); o.rotation.set(0, -w, t); o.scale.setScalar(a) }}><octahedronGeometry args={[0.26, 0]} /></Agnir>
    <Agnir n={34} litur="#ffffff" ljos={0.35} gegn={0.42} r={0.3} f={(i, t, o) => { const s = G.current.s, F = LIDFYLKI.F, a = s.lok === 'tapadi' && s.hlid === 'hatt' ? 1 : s.lok ? 0 : kl((s.hiti - 0.2) * 1.8); if (!F || slembi(i, 1) > a) return false; const u = (slembi(i, 2) + t * 1.5) % 1, h = i % 2 ? 1 : -1; av.set(h * (0.75 + u * 2.6), 6.55 + u * u * 1.6 + (slembi(i, 3) - 0.5) * 0.5 * u, 0.05 + (slembi(i, 4) - 0.5) * 0.6 * u).applyMatrix4(F[3]); o.position.copy(av); o.scale.setScalar((0.3 + 1.5 * u) * (1 - u) ** 0.5) }} />
    <group ref={hv}><Merki position={[0, 0, 0]} texti="." flokkur="dl-ord i-leik" breyta={(e) => { const x = ordid(G.current); if (e.textContent !== (x || ' ')) e.textContent = x || ' '; e.style.opacity = x ? '1' : '0' }} /></group>
  </group>
    <Reipi f={() => {
      const g = G.current, s = g.s, v = svaedid(size.width, size.height, botn.current ?? 80), L = v.mjo ? size.width / 2 - 44 : 440; g.L0 = L
      // Græni hringurinn sýnir hvert þarf að toga á meðan verið er að læra.
      const syna = s.dagur === 1 && s.naest < 7
      return g.fasi !== 'spil' ? null : { cx: size.width / 2, cy: size.height - (v.mjo ? 104 : 96), L, x: s.u, drif: kl(0.34 + 0.66 * s.u, 0.1), sef: kl(0.34 - 0.66 * s.u, 0.1), klippt: { drif: false, sef: false }, einhlida: false, mark: syna ? rettTog(s) : null, stor: v.mjo ? 1 : 1.2, uppi: v.mjo }
    }} /></>
}
