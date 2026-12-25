import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Ferlar, Punktar } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { Sulur } from '../Erfdamerking'
import { useSima } from '../Litningar'
import { K, Mott, Rammi, S, type P3 } from '../Rammi'

const VORD = '#5ab4c8', SKEMMD = '#e8553a', ILLT = '#9a5fb0', HEIL = '#c8909a'

/* ---------- Vörðurinn p53 ---------- */
const NB = 34, BROT = 17
const HOLA = (() => { const k = new THREE.IcosahedronGeometry(1, 14), p = k.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); v.multiplyScalar(1 + 0.03 * Math.sin(v.x * 5 + v.y * 3) * Math.sin(v.y * 4 + v.z * 6)); p.setXYZ(i, v.x, v.y, v.z) } k.computeVertexNormals(); return k })()
const FJORIR: P3[] = [[0.17, 0.17, 0], [-0.17, 0.17, 0.06], [0.17, -0.17, 0.06], [-0.17, -0.17, 0]]
/** v: 0 viðgerð, 1 frumudauði, 2 enginn virkur vörður. Lota endurtekur sig. */
export function Vordurinn({ v }: Senueigindi) {
  const t0 = useTimi(v), L = 9, q = () => t0.current % L, fruma = useRef<THREE.Group>(null), kjarni = useRef<THREE.Group>(null), p53 = useRef<THREE.Group>(null), g = useNet('sjuk')
  const gap = () => { const u = q(); return S(u, 0.8, 1.2) * (v === 0 ? 1 - S(u, 4.2, 5.4) : 1) }
  const lifir = () => (v === 1 ? 1 - S(q(), 4.6, 6) : v === 2 ? 1 - S(q(), 3.4, 4.2) : 1)
  useFrame(({ clock }) => {
    const u = q(), k = lifir()
    if (fruma.current) { fruma.current.visible = k > 0.02; fruma.current.scale.setScalar(Math.max(0.001, k) * (1 + 0.01 * Math.sin(clock.elapsedTime * 2))) }
    if (kjarni.current) kjarni.current.rotation.x = clock.elapsedTime * 0.35
    if (p53.current) { const a = v === 2 ? 0 : S(u, 1.6, 2.8) * (v === 0 ? 1 - S(u, 6, 7) : 1); p53.current.visible = a > 0.02; p53.current.position.set(1.4 * (1 - a), 0.62 + 1.1 * (1 - a), 0.5); p53.current.scale.setScalar(0.6 + 0.4 * a) }
  })
  return <Rammi y={0.35} snu={[0.08, -0.12, 0]}>
    <group ref={fruma}>
      <mesh geometry={HOLA} scale={[2.35, 1.75, 1.5]} renderOrder={5} raycast={() => null}><meshPhysicalMaterial color={HEIL} transparent opacity={0.2} roughness={0.6} depthWrite={false} envMapIntensity={0.3} /></mesh>
      <mesh geometry={HOLA} scale={[1.75, 1.15, 1.1]} renderOrder={4} raycast={() => null}><meshPhysicalMaterial color="#7a5a9a" transparent opacity={0.24} roughness={0.6} depthWrite={false} envMapIntensity={0.3} /></mesh>
      <group ref={kjarni}>
        {[0, 1].map((r) => <Agnir key={r} n={NB} litur="#fff" r={0.085} lita={(i, c) => { c.set(Math.abs(i - BROT + 0.5) < 2.1 && gap() > 0.05 ? SKEMMD : r ? '#c8a050' : '#5f86c0') }} f={(i, _t, o) => { const h = i < BROT ? -1 : 1, x = (i - NB / 2 + 0.5) * 0.088, a = i * 0.42 + r * Math.PI; o.position.set(x + h * 0.14 * gap(), Math.cos(a) * 0.36 + (h > 0 ? 0.12 * gap() : 0), Math.sin(a) * 0.36) }} />)}
        <Agnir n={NB} litur="#8a86a0" ljos={0.05} f={(i, _t, o) => { const h = i < BROT ? -1 : 1, x = (i - NB / 2 + 0.5) * 0.088, a = i * 0.42; if (gap() > 0.3 && Math.abs(i - BROT + 0.5) < 1.1) return false; o.position.set(x + h * 0.14 * gap(), h > 0 ? 0.12 * gap() : 0, 0); o.rotation.x = a }}><cylinderGeometry args={[0.025, 0.025, 0.68, 8]} /></Agnir>
      </group>
      <group ref={p53}>{FJORIR.map((p, i) => <mesh key={i} position={p} raycast={() => null}><sphereGeometry args={[0.2, 28, 20]} /><Mott c={i % 2 ? '#3f8fa8' : VORD} /></mesh>)}</group>
    </group>
    {/* Fruman leysist upp í litlar blöðrur */}
    {v === 1 && <Agnir n={26} litur={HEIL} ljos={0.08} r={0.27} f={(i, t, o) => { const u = q(), k = S(u, 4.8, 6), burt = S(u, 7.4, 8.8); if (k < 0.02 || burt > 0.98) return false; const a = i * 2.4, y = 1 - (i + 0.5) / 13, r = Math.sqrt(Math.max(0, 1 - y * y)), f = 0.7 + 0.35 * k; o.position.set(Math.cos(a) * r * 1.7 * f, y * 1.25 * f + 0.05 * Math.sin(t * 2 + i), Math.sin(a) * r * f); o.scale.setScalar(k * (1 - burt) * (0.6 + 0.7 * slembi(i, 41))) }} />}
    {/* Skemmd fruma skiptir sér áfram */}
    {v === 2 && <Agnir n={32} litur={ILLT} ljos={0.08} f={(i, t, o) => { const u = q(), b = i < 1 ? 3.4 : 3.4 + Math.log2(i + 1) * 0.85, k = S(u, b, b + 0.7) * (1 - S(u, 8.5, 9)); if (k < 0.02) return false; const a = i * 2.4, r = 0.4 * Math.sqrt(i); o.position.set(Math.cos(a) * r, Math.sin(a) * r * 0.72, 0.35 * Math.sin(i * 1.7)); o.rotation.set(i, i * 2 + t * 0.1, 0); o.scale.setScalar(0.42 * k) }}><primitive object={g.krabbi0} attach="geometry" /></Agnir>}
    {v === 0 && <><Merki position={[-2.1, 1.75, 0]} texti="Frumukjarni" flokkur="daufur" /><Merki position={[2.05, 1.75, 0.5]} texti="p53" flokkur="daufur" /></>}
    <Merki key={v} position={[0, -2.6, 0]} texti={['Skemmdin er löguð', 'Fruman er látin deyja', 'Skemmda fruman skiptir sér'][v]} flokkur="fremst" />
  </Rammi>
}

/* ---------- Tvö eintök af geninu ---------- */
const DALKAR = 5, RADIR = 3, STAD = (i: number): P3 => [(i % DALKAR - 2) * 1.2, (1 - Math.floor(i / DALKAR)) * 1.2, 0]
export function Eintokin({ v }: Senueigindi) {
  const t0 = useTimi(v), g = useNet('sjuk'), illt = useVef({ a: ILLT, b: '#4e2a66', tid: 2.4, hryf: 0.03, gljai: 0.3 }), kr = useRef<THREE.Mesh>(null), VAL = 7, n = DALKAR * RADIR
  const hogg = () => S(t0.current, 2, 2.6), vex = () => (v ? S(t0.current, 3, 5) : 0)
  /* Flestir fæðast með tvö heil eintök. Í Li-Fraumeni er annað gallað í öllum frumum. */
  const galli = (i: number, e: number) => (v ? (e === 1 ? 1 : i === VAL ? hogg() : 0) : i === VAL && e === 1 ? hogg() : 0)
  useFrame(({ clock }) => { if (kr.current) { const k = vex(); kr.current.visible = k > 0.02; kr.current.scale.setScalar(Math.max(0.001, k) * 0.72); kr.current.rotation.y = clock.elapsedTime * 0.2 } })
  const a = useMemo(() => new THREE.Color(VORD), []), b = useMemo(() => new THREE.Color(SKEMMD), [])
  return <Rammi y={0.35} snu={[0.06, -0.12, 0]}>
    <Agnir n={n} litur={HEIL} gegn={0.3} ljos={0.03} f={(i, t, o) => { const p = STAD(i); o.position.set(p[0], p[1] + 0.02 * Math.sin(t * 1.4 + i), 0); o.scale.setScalar(0.57 * (i === VAL ? 1 - 0.95 * vex() : 1)) }}><primitive object={HOLA} attach="geometry" /></Agnir>
    <Agnir n={n * 2} litur="#fff" ljos={0.12} lita={(j, c) => { c.copy(a).lerp(b, galli(j >> 1, j % 2)) }} f={(j, t, o) => { const i = j >> 1, e = j % 2, p = STAD(i), k = i === VAL ? 1 - vex() : 1; if (k < 0.03) return false; o.position.set(p[0] + (e ? 0.17 : -0.17), p[1] + 0.02 * Math.sin(t * 1.4 + i), 0.12); o.rotation.z = e ? -0.12 : 0.12; o.scale.setScalar(k * (i === VAL ? 1 + 0.25 * Math.sin(Math.PI * hogg()) : 1)) }}><capsuleGeometry args={[0.085, 0.32, 8, 14]} /></Agnir>
    <mesh ref={kr} geometry={g.krabbi0} material={illt} position={STAD(VAL)} raycast={() => null} />
    <Merki key={v} position={[0, -2.6, 0]} texti={v ? 'Eitt högg í viðbót nægir' : 'Hitt eintakið er enn heilt'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Aldurinn ---------- */
const KONUR = (u: number) => { const a = u * 70; return a < 31 ? 0.5 * (a / 31) ** 1.3 : 0.5 + 0.47 * (1 - (1 - (a - 31) / 39) ** 2) }
const KARLAR = (u: number) => { const a = u * 70; return a < 46 ? 0.5 * (a / 46) ** 1.4 : 0.5 + 0.47 * (1 - (1 - Math.min(1, (a - 46) / 24)) ** 1.2) }
export const Aldurinn = ({ v }: Senueigindi) => <Ferlar v={v} l={[{ f: KONUR, c: '#e0a040', n: 'Konur' }, { f: KARLAR, c: '#5a9ad0', n: 'Karlar' }]} merki={v ? 'Karlar: helmingur við 46 ára aldur' : 'Konur: helmingur við 31 árs aldur'} dagar={[[0, '0'], [31 / 70, '31'], [46 / 70, '46'], [1, '70 ára']]} />

/* ---------- Geislarnir ---------- */
const REITIR: [number, number][] = []
for (let i = 0; i < 9; i++) for (let j = 0; j < 7; j++) { const x = (i - 4) * 0.62 + (j % 2) * 0.31 - 0.15, y = (j - 3) * 0.5; REITIR.push([x, y]) }
/** Geislar eyða æxlinu. v: 0 skemmdar frumur í kring deyja eða lagast, 1 sumar lifa af og verða að nýjum æxlum. */
export function Geislarnir({ v }: Senueigindi) {
  const t0 = useTimi(v), g = useNet('sjuk'), L = 10, q = () => t0.current % L, geisli = useRef<THREE.MeshBasicMaterial>(null), heil = useMemo(() => new THREE.Color(HEIL), []), sk = useMemo(() => new THREE.Color(SKEMMD), []), NY = [12, 34, 45, 23]
  const a = () => S(q(), 0.8, 1.2) * (1 - S(q(), 3, 3.5))
  useFrame(({ clock }) => { if (geisli.current) geisli.current.opacity = a() * (0.08 + 0.02 * Math.sin(clock.elapsedTime * 18)) })
  const iGeisla = (x: number) => Math.abs(x) < 1.35
  return <Rammi y={0.35} snu={[0.1, -0.15, 0]}>
    <mesh position={[0, 0.7, 0.35]} raycast={() => null}><planeGeometry args={[2.7, 5.2]} /><meshBasicMaterial ref={geisli} color="#ffd890" transparent opacity={0} depthWrite={false} /></mesh>
    <Agnir n={36} litur="#ffd890" ljos={0.4} f={(i, t, o) => { const k = a(); if (k < 0.05) return false; const u = (slembi(i, 51) + t * 1.1) % 1; o.position.set((slembi(i, 52) - 0.5) * 2.5, 2.9 - u * 5, 0.5); o.scale.setScalar(k) }}><capsuleGeometry args={[0.018, 0.3, 4, 8]} /></Agnir>
    <Agnir n={REITIR.length} litur="#fff" r={0.27} ljos={0.03} lita={(i, c) => { const x = REITIR[i][0], u = q(), s = iGeisla(x) ? S(u, 1.2, 2.6) * (1 - S(u, 4.2, 5.4)) * 0.75 : 0; c.copy(heil).lerp(sk, s) }} f={(i, t, o) => { const [x, y] = REITIR[i], u = q(), ax = Math.hypot(x, y) < 0.75; const n = NY.indexOf(i); let k = ax ? S(u, 4.6, 6) : 1; if (v === 0 && !ax && iGeisla(x) && slembi(i, 53) < 0.35) k = 1 - S(u, 4, 4.8) + S(u, 6, 7.2); if (v === 1 && n >= 0) k = 1 - S(u, 5, 5.8) * (1 - S(u, 9.5, 10)); if (k < 0.03) return false; o.position.set(x, y + 0.01 * Math.sin(t * 2 + i), 0); o.scale.setScalar(k) }} />
    {/* Fyrsta æxlið minnkar */}
    <Agnir n={9} litur={ILLT} ljos={0.08} f={(i, t, o) => { const k = 1 - S(q(), 2 + i * 0.15, 3.6 + i * 0.15) + S(q(), 9.6, 10); if (k < 0.03) return false; const w = i * 2.4, r = 0.24 * Math.sqrt(i); o.position.set(Math.cos(w) * r, Math.sin(w) * r, 0.2); o.rotation.set(i, i + t * 0.1, 0); o.scale.setScalar(0.34 * Math.min(1, k)) }}><primitive object={g.krabbi0} attach="geometry" /></Agnir>
    {v === 1 && <Agnir n={16} litur="#b0508a" ljos={0.1} f={(i, t, o) => { const k = S(q(), 5.2 + (i % 4) * 0.5, 7 + (i % 4) * 0.5) * (1 - S(q(), 9.5, 10)); if (k < 0.03) return false; const [x, y] = REITIR[NY[i >> 2]], w = (i % 4) * 1.9 + i, r = i % 4 ? 0.22 : 0; o.position.set(x + Math.cos(w) * r, y + Math.sin(w) * r, 0.2); o.rotation.set(i, t * 0.1 + i, 0); o.scale.setScalar(0.27 * k) }}><primitive object={g.krabbi1} attach="geometry" /></Agnir>}
    <Merki key={v} position={[0, -2.6, 0]} texti={v ? 'Ný æxli geta vaxið í geislasvæðinu' : 'Skemmdar frumur lagast eða deyja'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Eftirlitið ---------- */
/** Líkami rennur í gegnum segulómtæki. Sneiðin sem er mynduð lýsir. v: 0 allur líkaminn, 1 brjóst, 2 kviður. */
const BIL: [number, number][] = [[-7.6, 7.2], [2.6, 4.7], [-0.4, 2.6]]
export function Eftirlitid({ v }: Senueigindi) {
  const sima = useSima(), g = useNet('likami'), t0 = useTimi(v), hopur = useRef<THREE.Group>(null)
  const e = useMemo(() => new THREE.ShaderMaterial({
    uniforms: { y: { value: 0 }, l: { value: new THREE.Color('#5ac8e0') } },
    vertexShader: 'varying vec3 n,v,q;void main(){q=position;vec4 e=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-e.xyz);gl_Position=projectionMatrix*e;}',
    fragmentShader: `uniform float y;uniform vec3 l;varying vec3 n,v,q;
      void main(){vec3 a=normalize(n);float f=pow(1.-max(0.,dot(a,normalize(v))),2.2),d=.25+.6*max(0.,dot(a,normalize(vec3(-.4,.7,.7))));
        float s=exp(-pow((q.y-y)/1.9,2.));vec3 c=mix(vec3(.42,.36,.56),l,s*.85);
        gl_FragColor=vec4(c*(d*.75+f*.5+s*.25),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }), [])
  const y = useRef(0)
  useFrame((_, dt) => { const [a, b] = BIL[v], m = a + (b - a) * (0.5 - 0.5 * Math.cos(t0.current * (v ? 1.1 : 0.6))); y.current += (m - y.current) * Math.min(1, dt * 5); e.uniforms.y.value = y.current; if (hopur.current) hopur.current.position.x = -y.current * 0.36 })
  return <group position={sima ? [0.1, 1.05, 0] : [1.05, 0.35, 0]} scale={sima ? 0.42 : 0.88} rotation={[0.16, -0.5, 0]}>
    <group ref={hopur}><mesh geometry={g.hud} material={e} rotation={[-Math.PI / 2, 0, -Math.PI / 2]} scale={0.36} raycast={() => null} />
      <mesh position={[0, -0.52, 0]} raycast={() => null}><boxGeometry args={[6, 0.08, 1.5]} /><Mott c="#4a5068" /></mesh></group>
    <mesh rotation={[0, Math.PI / 2, 0]} raycast={() => null}><torusGeometry args={[1.75, 0.5, 28, 80]} /><Mott c="#7a8098" /></mesh>
    <mesh rotation={[0, Math.PI / 2, 0]} raycast={() => null}><torusGeometry args={[1.27, 0.035, 10, 80]} /><meshBasicMaterial color="#5ac8e0" transparent opacity={0.75} /></mesh>
    <Merki key={v} position={[0, -2.85, 0]} texti={['Allur líkaminn og heilinn', 'Brjóstin', 'Kviðurinn'][v]} flokkur="fremst" />
  </group>
}

/* ---------- Fílarnir og fjöldinn ---------- */
const DAUDI = [2.71, 7.17, 14.64], TXT = ['3', '7', '15']
export const Filarnir = ({ v }: Senueigindi) => <Sulur s={['Li-Fraumeni', 'Flestir', 'Fílar'].map((n, i) => ({ n, h: K(DAUDI[i] / 16, 0, 1), c: v === i ? ['#e0784a', '#c8a050', '#6ab08a'][i] : ['#7a4a3a', '#6a5a38', '#446a56'][i] }))} merki={`Um ${TXT[v]} af hverjum 100 frumum deyja`} />
export const Fjoldinn = () => <Punktar n={1000} b={40} lit={1} c={VORD} merki="Um 1 af 4500" />
