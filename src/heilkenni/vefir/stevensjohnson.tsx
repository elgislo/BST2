import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { useSima } from '../Litningar'
import { K, Mott, Rammi, S, slanga, type P3 } from '../Rammi'

const HUD = '#d8a088', DAUD = '#7a5a5c', LEDUR = '#b8686a', TFR = '#7a8ae0', LYF = '#e8b84a', GRAN = '#f07858', VOKVI = '#d8b880'

/* ---------- Húðin í sneið ---------- */
const DB = 22, RD = 4, GRUNN = 0.05
interface Skinnstada { daud?: number; lyft?: number; rifid?: number; umb?: number; tfr?: number; lyf?: number }
const bunga = (x: number) => Math.exp(-((x / 1.75) ** 2))
/** Yfirhúð ofan á leðurhúð. lyft: vökvi lyftir henni. rifid: hún er farin í miðjunni. umb: umbúðir yfir sárinu. */
function Skinn({ a, merki, lykill }: { a: Skinnstada; merki: string; lykill: number }) {
  const daud = useMjukt(a.daud ?? 0, 0.8), lyft = useMjukt(a.lyft ?? 0, 0.8), rifid = useMjukt(a.rifid ?? 0, 0.7), umb = useMjukt(a.umb ?? 0, 0.8), tfr = useMjukt(a.tfr ?? 0, 1), lyf = useMjukt(a.lyf ?? 0, 0.6), g = useNet('blodfrumur')
  const heil = useMemo(() => [new THREE.Color('#b86a68'), new THREE.Color('#cf8c7c'), new THREE.Color(HUD), new THREE.Color('#e0b8a0')], []), dautt = useMemo(() => new THREE.Color(DAUD), []), blodra = useRef<THREE.Mesh>(null), klaedi = useRef<THREE.Mesh>(null)
  const aed = useMemo(() => slanga([[-3.4, -1.25, 0.3], [-1.5, -1.05, 0.35], [0, -1.3, 0.35], [1.6, -1.05, 0.35], [3.4, -1.2, 0.3]], 0.24, 90), []), ferill = useMemo(() => new THREE.CatmullRomCurve3([[-3.4, -1.25, 0.3], [-1.5, -1.05, 0.35], [0, -1.3, 0.35], [1.6, -1.05, 0.35], [3.4, -1.2, 0.3]].map((q) => new THREE.Vector3(...(q as P3)))), []), w = useMemo(() => new THREE.Vector3(), [])
  /* Vökvinn undir þekjunni er kúptur púði */
  const pudi = useMemo(() => { const s = new THREE.Shape(); s.moveTo(-3, 0); for (let i = 0; i <= 60; i++) { const x = -3 + i * 0.1; s.lineTo(x, bunga(x)) } s.lineTo(-3, 0); return new THREE.ExtrudeGeometry(s, { depth: 1.2, bevelEnabled: false }) }, [])
  useFrame(({ clock }) => { const l = lyft.current * (1 - rifid.current); if (blodra.current) { blodra.current.visible = l > 0.02; blodra.current.scale.set(1, Math.max(0.001, l * 1.05), 1) } if (klaedi.current) { klaedi.current.visible = umb.current > 0.02; klaedi.current.position.y = 0.28 + (1 - umb.current) * 1.6 + 0.01 * Math.sin(clock.elapsedTime * 1.5); (klaedi.current.material as THREE.MeshStandardMaterial).opacity = 0.75 * umb.current } })
  return <Rammi y={0.25} snu={[0.16, -0.2, 0]}>
    <mesh position={[0, -1.1, 0]} raycast={() => null}><boxGeometry args={[7, 2, 1.2]} /><meshPhysicalMaterial color={LEDUR} transparent opacity={0.5} depthWrite={false} roughness={0.9} envMapIntensity={0.2} /></mesh>
    <Agnir n={70} litur="#d89a90" ljos={0.02} f={(i, _t, o) => { o.position.set((slembi(i, 181) - 0.5) * 6.6, -0.35 - 1.6 * slembi(i, 182), 0.62 - 1.1 * slembi(i, 183)); o.rotation.z = 1.57 + (slembi(i, 184) - 0.5) * 0.8 }}><capsuleGeometry args={[0.028, 0.7, 5, 8]} /></Agnir>
    <mesh geometry={aed} raycast={() => null} renderOrder={4}><meshPhysicalMaterial color="#b83c4c" transparent opacity={0.45} depthWrite={false} side={THREE.DoubleSide} roughness={0.5} envMapIntensity={0.3} /></mesh>
    <Agnir n={26} litur="#b83040" ljos={0.08} f={(i, t, o) => { ferill.getPointAt((i / 26 + t * 0.03) % 1, w); o.position.copy(w); o.position.y += 0.08 * Math.sin(i * 2.1); o.rotation.set(i, i * 2, 0); o.scale.setScalar(0.1) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    <mesh ref={blodra} geometry={pudi} position={[0, GRUNN - 0.12, -0.55]} renderOrder={3} raycast={() => null}><meshPhysicalMaterial color={VOKVI} transparent opacity={0.5} depthWrite={false} roughness={0.2} envMapIntensity={0.3} /></mesh>
    {/* Fjögur lög af húðfrumum, þynnri eftir því sem ofar dregur */}
    <Agnir n={DB * RD * 3} litur="#fff" ljos={0} lita={(i, c) => { const r = Math.floor(i / DB) % RD, x = ((i % DB) - (DB - 1) / 2) * 0.32; c.copy(heil[r]).lerp(dautt, K(daud.current * 1.5 * bunga(x) + 0.35 * daud.current * slembi(i, 185) - 0.1, 0, 0.95)) }} f={(i, t, o) => {
      const d = i % DB, r = Math.floor(i / DB) % RD, z = Math.floor(i / (DB * RD)), x = (d - (DB - 1) / 2) * 0.32 + (r % 2) * 0.12, l = lyft.current * bunga(x), burt = rifid.current * (Math.abs(x) < 2.25 + 0.25 * Math.sin(r * 2 + z) ? 1 : 0)
      const k = 1 - S(burt, 0.15 + 0.4 * slembi(d, 186), 0.5 + 0.4 * slembi(d, 186)); if (k < 0.03) return false
      o.position.set(x, GRUNN + 0.12 + r * 0.215 + l * 1.05 + (1 - k) * 1.3 + 0.008 * Math.sin(t * 2 + d), (z - 1) * 0.4 + (1 - k) * 0.6); o.rotation.z = -l * x * 0.55 + (1 - k) * 1.4 + daud.current * bunga(x) * 0.3 * (slembi(i, 187) - 0.5); o.scale.set(k * (0.155 + r * 0.012), k * (r ? 0.125 - r * 0.014 : 0.135), k * 0.2)
    }}><sphereGeometry args={[1, 18, 14]} /></Agnir>
    <Agnir n={16} litur={TFR} ljos={0.1} f={(i, t, o) => { const k = S(tfr.current * 16 - i, 0, 1); if (k < 0.03) return false; const u = Math.min(1, (t * 0.12 + slembi(i, 188)) % 1.5), x = (slembi(i, 189) - 0.5) * 3.6; o.position.set(x, -1.15 + (1.05 + 0.3 * slembi(i, 190)) * S(u, 0.1, 0.9), 0.62); o.rotation.set(t * 0.3 + i, i, 0); o.scale.setScalar(0.17 * k * Math.min(1, u * 6 + 0.1)) }}><primitive object={g.eitilfruma} attach="geometry" /></Agnir>
    <Agnir n={46} litur={LYF} ljos={0.2} f={(i, t, o) => { if (slembi(i, 191) > lyf.current) return false; const u = (slembi(i, 192) + t * 0.04) % 1; ferill.getPointAt(u, w); const h = i % 3 ? 0 : 0.9 * slembi(i, 193); o.position.set(w.x, w.y + h + 0.1 * Math.sin(i), w.z + 0.25); o.rotation.set(t + i, i, 0) }}><octahedronGeometry args={[0.065, 0]} /></Agnir>
    <mesh ref={klaedi} position={[0, 0.42, 0]} renderOrder={6} raycast={() => null}><boxGeometry args={[5.4, 0.16, 1.35, 1, 1, 1]} /><meshStandardMaterial color="#b8c4d0" roughness={0.95} transparent opacity={0} depthWrite={false} envMapIntensity={0.2} /></mesh>
    <Merki position={[-3.1, 1.25, 0.3]} texti="Yfirhúð" flokkur="daufur" /><Merki position={[-3.1, -2.05, 0.6]} texti="Leðurhúð" flokkur="daufur" />
    <Merki key={lykill} position={[0, -2.65, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}
export const Hudin = ({ v }: Senueigindi) => <Skinn lykill={v} a={[{}, { daud: 1, tfr: 1, lyf: 0.6 }, { daud: 1, lyft: 1, tfr: 0.5, lyf: 0.4 }][v]} merki={['Yfirhúðin situr föst', 'Húðfrumur deyja', 'Vökvi lyftir yfirhúðinni af'][v]} />
export const Medferdin = ({ v }: Senueigindi) => <Skinn lykill={v} a={[{ daud: 0.6, tfr: 0.4 }, { rifid: 1, umb: 1 }, {}][v]} merki={['Lyfið hverfur úr blóðinu', 'Umbúðir hlífa sárinu', 'Ný yfirhúð vex'][v]} />

/* ---------- T-fruma drepur húðfrumu ---------- */
const FRUMA = (() => { const k = new THREE.IcosahedronGeometry(1, 14), p = k.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); v.multiplyScalar(1 + 0.035 * Math.sin(v.x * 5 + v.y * 3) * Math.sin(v.y * 4 + v.z * 6)); p.setXYZ(i, v.x, v.y, v.z) } k.computeVertexNormals(); return k })()
/** v: 0 T-fruman þekkir lyfið, 1 hún losar eitruð efni, 2 húðfruman deyr. */
export function Arasin({ v }: Senueigindi) {
  const g = useNet('blodfrumur'), t0 = useTimi(v), naer = useMjukt(v ? 1 : 0.75, 1), daud = useRef(0), tf = useRef<THREE.Group>(null), hf = useRef<THREE.Group>(null), efni = useRef<THREE.MeshPhysicalMaterial>(null), a = useMemo(() => new THREE.Color(HUD), []), b = useMemo(() => new THREE.Color(DAUD), [])
  useFrame(({ clock }, dt) => { const t = clock.elapsedTime; daud.current += ((v === 2 ? 1 : 0) - daud.current) * Math.min(1, dt * 0.8); const k = 1 - 0.55 * S(daud.current, 0.3, 1); if (hf.current) { hf.current.scale.setScalar(k * (1 + 0.01 * Math.sin(t * 2))) } if (efni.current) efni.current.color.copy(a).lerp(b, daud.current); if (tf.current) { tf.current.position.x = -2.75 + 0.95 * naer.current - 0.35 * daud.current + 0.03 * Math.sin(t * 1.3); tf.current.position.y = 0.3 + 0.05 * Math.sin(t) } })
  return <Rammi y={0.35} snu={[0.08, -0.15, 0]}>
    <group ref={hf} position={[1.35, 0.1, 0]}><mesh geometry={FRUMA} scale={[1.6, 1.4, 1.2]} renderOrder={4} raycast={() => null}><meshPhysicalMaterial ref={efni} color={HUD} transparent opacity={0.55} depthWrite={false} roughness={0.6} envMapIntensity={0.3} /></mesh><mesh position={[0.35, 0, 0]} scale={[0.62, 0.55, 0.5]} geometry={FRUMA} raycast={() => null}><Mott c="#8a4a58" /></mesh>
      {/* MHC I með lyfinu í grópinni */}
      {[0.45, 0, -0.45].map((y, i) => <group key={i} position={[-1.58 + 0.12 * Math.abs(y), y, 0.25]}><mesh rotation={[0, 0, Math.PI / 2]} raycast={() => null}><capsuleGeometry args={[0.07, 0.2, 8, 14]} /><Mott c="#5a9a8a" /></mesh><mesh position={[-0.2, 0, 0]} raycast={() => null}><octahedronGeometry args={[0.13, 0]} /><meshPhysicalMaterial color={LYF} emissive={LYF} emissiveIntensity={0.25} roughness={0.5} /></mesh></group>)}</group>
    <group ref={tf} position={[-1.8, 0.3, 0]}><mesh geometry={g.eitilfruma} scale={1.25} raycast={() => null}><meshPhysicalMaterial color={TFR} roughness={0.55} clearcoat={0.3} envMapIntensity={0.3} /></mesh>{[0.3, -0.1, -0.5].map((y, i) => <mesh key={i} position={[0.95, y - 0.1, 0.25]} rotation={[0, 0, Math.PI / 2]} raycast={() => null}><capsuleGeometry args={[0.06, 0.26, 8, 14]} /><Mott c="#a8b4f0" /></mesh>)}</group>
    {/* Granúlýsín og perforín */}
    <Agnir n={70} litur={GRAN} ljos={0.3} r={0.06} f={(i, t, o) => { if (v === 0 || (v === 2 && slembi(i, 194) < daud.current)) return false; const k = S(t0.current, slembi(i, 195) * 1.5, slembi(i, 195) * 1.5 + 0.4), u = (slembi(i, 196) + t * 0.3) % 1; o.position.set(-1 + 2.3 * u, 0.15 + (slembi(i, 197) - 0.5) * (0.8 + 0.9 * u), 0.45 + 0.4 * (slembi(i, 198) - 0.5)); o.scale.setScalar(k * Math.min(1, u * 7, (1 - u) * 4)) }} />
    <Agnir n={24} litur={DAUD} ljos={0.06} r={0.22} f={(i, t, o) => { const k = S(daud.current, 0.3 + 0.4 * slembi(i, 199), 0.7 + 0.3 * slembi(i, 199)); if (k < 0.03) return false; const w = i * 2.4, y = 1 - (i + 0.5) / 12, r = Math.sqrt(1 - y * y), f = 0.75 + 0.5 * k; o.position.set(1.35 + Math.cos(w) * r * 1.35 * f, 0.1 + y * 1.2 * f + 0.05 * Math.sin(t * 1.5 + i), Math.sin(w) * r * f); o.scale.setScalar(k * (0.6 + 0.6 * slembi(i, 200))) }} />
    <Merki position={[-2.1, 1.85, 0]} texti="T-drápsfruma" flokkur="daufur" /><Merki position={[1.5, 1.95, 0]} texti="Húðfruma" flokkur="daufur" />
    <Merki key={v} position={[0, -2.6, 0]} texti={['T-fruman bregst við lyfinu', 'Eitruð efni losna', 'Húðfruman leysist upp'][v]} flokkur="fremst" />
  </Rammi>
}

/* ---------- Líkaminn ---------- */
const suð = (x: number, y: number, z: number) => Math.sin(x * 2.3 + 1.7 * Math.sin(y * 1.9 + z)) * Math.sin(y * 2.7 + 1.3 * Math.sin(z * 2.2 + x * 1.4)) + 0.45 * Math.sin(x * 6.1 + y * 3.7) * Math.sin(y * 5.3 - z * 4.1 + 1)
/** Hver punktur á húðinni fær sæti frá 0 til 1 miðað við flatarmál. Þá þekur sæti undir 0,1 einmitt 10% húðarinnar. */
function saeti(g: THREE.BufferGeometry) {
  const q = g.clone(), p = q.attributes.position, n = p.count, fl = new Float32Array(n), ix = q.index, a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), m = ix ? ix.count : n
  for (let i = 0; i < m; i += 3) { const [u, v, w] = [0, 1, 2].map((k) => (ix ? ix.getX(i + k) : i + k)); a.fromBufferAttribute(p, u); b.fromBufferAttribute(p, v).sub(a); c.fromBufferAttribute(p, w).sub(a); const s = b.cross(c).length() / 6; fl[u] += s; fl[v] += s; fl[w] += s }
  /* Andlit, háls og bolur fyrst og útlimir síðar */
  const st = Float32Array.from({ length: n }, (_, i) => { const x = p.getX(i), y = p.getY(i), utl = S(Math.abs(x), 1.2, 2.6) + S(-y, 0.5, 5); return suð(x, y, p.getZ(i)) - 0.75 * Math.min(1.3, utl) }), rod = Array.from({ length: n }, (_, i) => i).sort((i, j) => st[j] - st[i]), ut = new Float32Array(n); let alls = 0, s = 0; for (const f of fl) alls += f
  for (const i of rod) { s += fl[i]; ut[i] = s / alls } q.setAttribute('u', new THREE.BufferAttribute(ut, 1)); return q
}
interface Kst { rod?: number; los?: number; hiti?: number; slim?: number }
function Likaminn({ a, merki, lykill }: { a: Kst; merki: string; lykill: number }) {
  const sima = useSima(), l = useNet('likami'), g = useMemo(() => saeti(l.hud), [l]), snu = useRef<THREE.Group>(null), rod = useMjukt(a.rod ?? 0, 1), los = useMjukt(a.los ?? 0, 1), hiti = useMjukt(a.hiti ?? 0, 1), slim = useMjukt(a.slim ?? 0, 1)
  const e = useMemo(() => new THREE.ShaderMaterial({ uniforms: { t: { value: 0 }, rod: { value: 0 }, los: { value: 0 }, hiti: { value: 0 }, slim: { value: 0 } },
    vertexShader: 'attribute float u;varying float s;varying vec3 n,v,q;void main(){s=u;q=position;vec4 e=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-e.xyz);gl_Position=projectionMatrix*e;}',
    fragmentShader: `uniform float t,rod,los,hiti,slim;varying float s;varying vec3 n,v,q;float bl(vec3 c,float r){return exp(-dot(q-c,q-c)/(r*r));}
      void main(){vec3 a=normalize(n);float f=pow(1.-max(0.,dot(a,normalize(v))),2.2),d=.3+.6*max(0.,dot(a,normalize(vec3(-.4,.7,.7))));
        vec3 c=mix(vec3(.5,.4,.58),vec3(.78,.4,.32),hiti*(.4+.12*sin(t*1.8+q.y)));
        float r1=1.-smoothstep(rod-.03,rod+.01,s),l1=step(.001,los)*(1.-smoothstep(los-.006,los+.004,s)),kant=l1*smoothstep(los-.03,los,s);
        c=mix(c,vec3(.5,.1,.17),r1*.8*step(.001,rod));c=mix(c,vec3(.85,.34,.3),l1);c=mix(c,vec3(.95,.75,.6),kant*.6);
        float m=bl(vec3(.2,6.85,.72),.16)+bl(vec3(-.2,6.85,.72),.16)+bl(vec3(0.,6.38,.78),.22)+bl(vec3(0.,-.95,.75),.3);c=mix(c,vec3(1.,.25,.2),min(1.,m*1.4)*slim*(.75+.25*sin(t*2.6)));
        gl_FragColor=vec4(c*(d*.8+f*.4),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` }), [])
  useFrame(({ clock }) => { const u = e.uniforms; u.t.value = clock.elapsedTime; u.rod.value = rod.current; u.los.value = los.current; u.hiti.value = hiti.current; u.slim.value = slim.current; if (snu.current) snu.current.rotation.y = 0.55 * Math.sin(clock.elapsedTime * 0.4) })
  return <group position={sima ? [0.1, 1.2, 0] : [1.05, 0.2, 0]}><group ref={snu} scale={sima ? 0.145 : 0.32}><mesh geometry={g} material={e} position={[0, 0.7, 0]} raycast={() => null} /></group>
    <Merki key={lykill} position={sima ? [0, -1.55, 0] : [2.35, 0.9, 0]} texti={merki} flokkur="fremst" /></group>
}
export const Umfangid = ({ v }: Senueigindi) => <Likaminn lykill={v} a={{ los: [0.08, 0.2, 0.45][v], rod: [0.16, 0.3, 0.56][v] }} merki={['Undir 10% húðarinnar', '10 til 30%', 'Yfir 30%'][v]} />
export const Dagarnir = ({ v }: Senueigindi) => <Likaminn lykill={v} a={[{}, { hiti: 1 }, { hiti: 1, slim: 1, rod: 0.1 }, { hiti: 0.7, slim: 1, rod: 0.38, los: 0.14 }][v]} merki={['Engin einkenni', 'Hiti og slappleiki', 'Slímhúðir og roði', 'Blöðrur myndast'][v]} />

/* ---------- HLA og lyfið ---------- */
const KEDJA = [-1, 1].map((h) => Array.from({ length: 58 }, (_, i): P3 => { const u = i / 57, w = u * 30; return [-1.9 + 3.8 * u, 0.12 * Math.sin(w) + 0.18 - 0.12 * Math.sin(u * Math.PI), h * (0.62 + 0.1 * Math.sin(u * Math.PI)) + 0.13 * Math.cos(w)] })), HELIX = KEDJA.map((k) => slanga(k, 0.085, 260))
const LK: P3[] = [[0, 0, 0], [0.24, 0.05, 0], [-0.24, 0.04, 0], [0.12, 0.05, 0.2], [-0.12, 0.05, -0.2], [0.4, 0.02, 0.12]]
/** v: 0 lyfið passar ekki í grópina, 1 það situr og T-fruman bregst við. */
export function Grop({ v }: Senueigindi) {
  const k = useMjukt(v, 0.9), lyf = useRef<THREE.Group>(null), vid = useRef<THREE.Group>(null), ljos = useRef<THREE.MeshPhysicalMaterial[]>([])
  useFrame(({ clock }) => { const t = clock.elapsedTime, u = k.current; if (lyf.current) { const fl = 0.5 + 0.5 * Math.sin(t * 0.9); lyf.current.position.set((1 - u) * (0.5 + 1.1 * Math.sin(t * 0.5)), 0.28 + (1 - u) * (0.55 + 0.8 * fl), 0); lyf.current.rotation.set((1 - u) * t * 0.7, (1 - u) * t * 0.5, 0) } if (vid.current) vid.current.position.y = 2.5 - 1.35 * S(u, 0.45, 1) + 0.03 * Math.sin(t * 1.5); ljos.current.forEach((m) => { if (m) m.emissiveIntensity = 0.12 + 0.35 * S(u, 0.7, 1) * (0.7 + 0.3 * Math.sin(t * 4)) }) })
  return <Rammi y={0} snu={[0.55, -0.35, 0]}><group scale={1.15}>
    {/* Botn grópar úr samhliða strengjum og tveir gormar á börmum */}
    {[-0.42, -0.21, 0, 0.21, 0.42].map((z) => <mesh key={z} position={[0, -0.22, z]} raycast={() => null}><boxGeometry args={[3.3, 0.07, 0.15]} /><Mott c="#3f7a72" /></mesh>)}
    {HELIX.map((g, i) => <mesh key={i} geometry={g} raycast={() => null}><Mott c="#5aa898" /></mesh>)}
    {[-0.9, 0.9].map((x) => <mesh key={x} position={[x, -0.95, 0]} raycast={() => null}><capsuleGeometry args={[0.4, 0.65, 12, 24]} /><Mott c="#3f7a72" /></mesh>)}
    {/* Peptíð í grópinni */}
    <Agnir n={9} litur="#c89ab0" ljos={0.05} r={0.13} f={(i, t, o) => { const u = i / 8, h = Math.sin(u * Math.PI); o.position.set(-1.5 + 3 * u, 0.02 + 0.12 * h + 0.012 * Math.sin(t * 2 + i), 0.07 * Math.sin(i * 2)) }} />
    <group ref={lyf}>{LK.map((p, i) => <mesh key={i} position={p} raycast={() => null}><icosahedronGeometry args={[0.15, 1]} /><meshPhysicalMaterial ref={(m) => { if (m) ljos.current[i] = m }} color={LYF} emissive={LYF} emissiveIntensity={0.12} roughness={0.5} envMapIntensity={0.3} /></mesh>)}</group>
    <group ref={vid} position={[0, 2.5, 0]}>{[-0.32, 0.32].map((x) => <mesh key={x} position={[x, 0, 0]} raycast={() => null}><capsuleGeometry args={[0.27, 0.6, 12, 24]} /><Mott c={TFR} /></mesh>)}</group>
  </group>
    <Merki position={[-2.7, 0.55, 0]} texti="HLA-sameind" flokkur="daufur" />{v === 1 && <Merki position={[1.7, 1.75, 0]} texti="Viðtaki T-frumu" flokkur="daufur" />}
    <Merki key={v} position={[0, -2.3, 0]} texti={v ? 'Lyfið sest í grópina' : 'Lyfið sest ekki'} flokkur="fremst" />
  </Rammi>
}

export const Fjoldinn = () => <Punktar n={1000} b={40} lit={1} c="#e88a78" merki="2 til 3 af milljón á ári" />
