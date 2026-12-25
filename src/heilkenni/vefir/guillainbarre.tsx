import { useMemo, useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { gull, useMjukt, useNet, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { useSima } from '../Litningar'

const S = THREE.MathUtils.smoothstep, K = THREE.MathUtils.clamp, UPP = new THREE.Vector3(0, 1, 0)
const GUL = '#c89a48', SIMI = '#a878b0', RAUD = '#ff9a5a', BLA = '#7ab0ff'

/** Mótefni: stofn og tveir armar sem vísa upp. */
const YGR = mergeGeometries([new THREE.CapsuleGeometry(0.055, 0.26, 6, 12).translate(0, -0.17, 0), new THREE.CapsuleGeometry(0.05, 0.22, 6, 12).rotateZ(0.62).translate(-0.1, 0.1, 0), new THREE.CapsuleGeometry(0.05, 0.22, 6, 12).rotateZ(-0.62).translate(0.1, 0.1, 0)])!
/** Einn mýelínbútur, rúnnaður til endanna. Lengd 1 eftir x og geisli 1. */
const BUTUR = new THREE.LatheGeometry(Array.from({ length: 33 }, (_, i) => { const u = i / 32; return new THREE.Vector2(Math.max(0.001, 0.34 + 0.66 * Math.pow(Math.max(0, Math.sin(Math.PI * u)), 0.32)), u - 0.5) }), 40).rotateZ(-Math.PI / 2)
const Mott = ({ c, ...r }: { c: string; transparent?: boolean; opacity?: number }) => <meshPhysicalMaterial color={c} roughness={0.6} clearcoat={0.25} envMapIntensity={0.3} side={THREE.DoubleSide} {...r} />
function Rammi({ y = 0.25, s = 0.95, snu = [0.12, -0.2, 0], children }: { y?: number; s?: number; snu?: [number, number, number]; children: ReactNode }) {
  const sima = useSima()
  return <group position={sima ? [0.1, 1.05, 0] : [1.05, y, 0]} scale={sima ? 0.45 : s} rotation={snu}>{children}</group>
}

/* ---------- Taugin ---------- */
const NL = 5, LID = 1.24, X0 = -3.1, bx = (l: number) => X0 + (l + 0.5) * LID
/** Taugasími með fimm mýelínbútum. magn(l) er hve mikið er eftir af bút l. */
function Taug({ magn, r = 0.52, lengd = 6.2, x = 0 }: { magn: (l: number) => number; r?: number; lengd?: number; x?: number }) {
  const m = useRef<(THREE.Mesh | null)[]>([])
  useFrame(() => m.current.forEach((q, l) => { if (!q) return; const k = K(magn(l), 0, 1); q.visible = k > 0.04; q.scale.set(LID * 0.9 * (0.35 + 0.65 * k), 0.2 + (r - 0.2) * k, 0.2 + (r - 0.2) * k) }))
  return <group>
    <mesh position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]} raycast={() => null}><cylinderGeometry args={[0.18, 0.18, lengd, 32]} /><Mott c={SIMI} /></mesh>
    {Array.from({ length: NL }, (_, l) => <mesh key={l} ref={(q) => { m.current[l] = q }} position={[bx(l), 0, 0]} geometry={BUTUR} raycast={() => null}><Mott c={GUL} /></mesh>)}
  </group>
}
/** Ljós hringur sem fer eftir símanum. f(t) skilar stað, styrk og geisla. */
function Bod({ f, r = 0.27 }: { f: (t: number) => [number, number, number?] | null; r?: number }) {
  return <Agnir n={18} litur="#ffe070" ljos={0.3} r={0.075} f={(i, t, o) => { const b = f(t); if (!b || b[1] < 0.03) return false; const a = (i / 18) * Math.PI * 2; const R = b[2] ?? r; o.position.set(b[0], Math.cos(a) * R, Math.sin(a) * R); o.scale.setScalar(b[1] * 1.25) }} />
}

/* ---------- Boðin ---------- */
/** v = 0: boðið stekkur á milli bila og vöðvinn dregst saman. v = 1: það deyr út þar sem mýelínið vantar. */
export function Bodin({ v }: Senueigindi) {
  const k = useMjukt(v, 1.3), vodvi = useRef<THREE.Group>(null), samdr = useRef(0), magn = (l: number) => (l === 0 ? 1 - 0.1 * k.current : l === 4 ? 1 - 0.45 * k.current : 1 - 0.97 * k.current)
  const bod = (t: number): [number, number, number?] | null => {
    if (v === 0) { const q = (t % 2.6) / 0.24, l = Math.floor(q); if (l >= NL) return null; const u = S(q - l, 0.35, 1); return [X0 + (l + u) * LID, 1, 0.27 + 0.4 * Math.sqrt(Math.sin(Math.PI * Math.min(0.999, u)))] }
    const q = t % 3.6, x = X0 + (q < 0.2 ? (q / 0.2) * LID : LID + (q - 0.2) * 0.95); return [x, 1 - S(x, -1.2, 0.4)]
  }
  useFrame(({ clock }) => { const q = vodvi.current; if (!q) return; const t = clock.elapsedTime % 2.6, kr = v === 0 ? S(t, 1.15, 1.35) * (1 - S(t, 1.6, 2.2)) : 0; samdr.current += (kr - samdr.current) * 0.25; q.scale.set(1 + 0.24 * samdr.current, 1 - 0.2 * samdr.current, 1 + 0.24 * samdr.current) })
  /* Klukkan í Agnir og vöðvanum er ekki sú sama. Boðið notar því klukku senunnar. */
  const kl = useRef(0); useFrame(({ clock }) => { kl.current = clock.elapsedTime })
  return <Rammi><group position={[-0.45, 0, 0]} scale={0.88}>
    <Taug magn={magn} /><Bod f={() => bod(kl.current)} />
    <group position={[3.75, 0, 0]}>
      {[-0.5, 0, 0.5].map((y, i) => <mesh key={y} position={[-0.32, y * 0.5, 0]} rotation={[0, 0, Math.PI / 2 + y * 0.9]} raycast={() => null}><cylinderGeometry args={[0.06, 0.1, 0.75 + 0.05 * i, 14]} /><Mott c={SIMI} /></mesh>)}
      <group ref={vodvi} position={[0.45, 0, 0]}>{gull(19).map((_, i) => { const a = i * 2.4, r = 0.115 * Math.sqrt(i) * 1.1; return <mesh key={i} position={[Math.cos(a) * r, 0, Math.sin(a) * r]} scale={[1, 1 - r * 0.55, 1]} raycast={() => null}><capsuleGeometry args={[0.125, 2.2, 10, 18]} /><Mott c={i % 2 ? '#a83c38' : '#b84a42'} /></mesh> })}</group>
    </group>
    <Merki position={[4.2, 1.75, 0]} texti="Vöðvi" flokkur="daufur" /><Merki position={[-1.9, 0.95, 0]} texti="Taug" flokkur="daufur" />
    <Merki key={v} position={[0.4, -2.3, 0]} texti={v ? 'Boðið kemst ekki alla leið' : 'Boðið stekkur og vöðvinn svarar'} flokkur="fremst" />
  </group></Rammi>
}

/* ---------- Líkingin ---------- */
const BP = new THREE.Vector3(-1.75, 0.1, 0), BS = new THREE.Euler(0, 0, 0.35), TX = 1.95
interface Stadur { p: THREE.Vector3; n: THREE.Vector3 }
/** Staðir á bakteríunni og á tauginni, með stefnu út frá yfirborðinu. */
const ABAKT: Stadur[] = Array.from({ length: 64 }, (_, i) => { const y = ((i + 0.5) / 64) * 2.9 - 1.45, a = i * 2.39996, mid = K(y, -0.75, 0.75), r = Math.sqrt(Math.max(0, 0.49 - (y - mid) ** 2)); const p = new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r), n = p.clone().sub(new THREE.Vector3(0, mid, 0)).normalize(); return { p: p.applyEuler(BS).add(BP), n: n.applyEuler(BS) } })
const ATAUG: Stadur[] = Array.from({ length: 56 }, (_, i) => { const a = Math.PI + (slembi(i, 41) - 0.5) * 3.6, n = new THREE.Vector3(Math.cos(a), 0, Math.sin(a)); return { p: new THREE.Vector3(TX, ((i + 0.5) / 56) * 4.2 - 2.1, 0).addScaledVector(n, 0.5), n } })
const SAETI = [ABAKT.filter((q) => q.n.z > -0.2 && q.n.x > -0.6), ATAUG.filter((q) => q.n.z > -0.3)].map((l) => Array.from({ length: 13 }, (_, i) => l[Math.floor(((i + 0.5) / 13) * l.length)]))
/** Sömu sykrur á bakteríu og taug. Mótefnin festast við bakteríuna (v = 0) eða taugina (v = 1). */
export function Likingin({ v }: Senueigindi) {
  const t0 = useTimi(v), q = useMemo(() => new THREE.Quaternion(), []), q2 = useMemo(() => new THREE.Quaternion(), []), a = useMemo(() => new THREE.Vector3(), [])
  const svipa = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { if (svipa.current) svipa.current.rotation.y = clock.elapsedTime * 5 })
  const halar = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 26 }, (_, i) => new THREE.Vector3(0.13 * Math.min(1, i / 5) * Math.cos(i * 0.75), -i * 0.05, 0.13 * Math.min(1, i / 5) * Math.sin(i * 0.75)))), 90, 0.03, 8), [])
  const sykrur = (l: Stadur[]) => <Agnir n={l.length * 3} litur="#3aa880" ljos={0.12} r={0.062} f={(i, t, o) => { const s = l[Math.floor(i / 3)], j = i % 3; o.position.copy(s.p).addScaledVector(s.n, 0.05 + j * 0.095); o.position.y += 0.015 * j * Math.sin(t * 2 + i) }} />
  return <Rammi y={0.3} snu={[0.08, 0, 0]}>
    <group position={BP} rotation={BS}><mesh raycast={() => null}><capsuleGeometry args={[0.7, 1.5, 24, 40]} /><Mott c="#7a68a8" /></mesh><group ref={svipa} position={[0, -1.42, 0]}><mesh geometry={halar} raycast={() => null}><Mott c="#9a88c0" /></mesh></group></group>
    <mesh position={[TX, 0, 0]} raycast={() => null}><cylinderGeometry args={[0.5, 0.5, 4.7, 48]} /><Mott c={SIMI} /></mesh>
    {sykrur(ABAKT)}{sykrur(ATAUG)}
    <Agnir n={13} litur="#d8743a" ljos={0.12} f={(i, t, o) => {
      const s = SAETI[v][i], fra = SAETI[1 - v][i], u = S(t0.current, 0.3 + slembi(i, 42) * 1.8, 1.9 + slembi(i, 42) * 1.8), d = 0.62
      a.copy(fra.p).addScaledVector(fra.n, d); o.position.copy(s.p).addScaledVector(s.n, d).lerp(a, 1 - u); o.position.z += 0.9 * Math.sin(Math.PI * u); o.position.y += 0.35 * Math.sin(Math.PI * u) * (i % 2 ? 1 : -1)
      q.setFromUnitVectors(UPP, a.copy(fra.n).negate()); q2.setFromUnitVectors(UPP, a.copy(s.n).negate()); o.quaternion.copy(q).slerp(q2, u); o.rotateY(i + 0.05 * Math.sin(t * 2 + i)); o.scale.setScalar(1.15)
    }}><primitive object={YGR} attach="geometry" /></Agnir>
    <Merki position={[-1.75, 2.15, 0]} texti="Baktería" flokkur="daufur" /><Merki position={[TX, 2.7, 0]} texti="Taug" flokkur="daufur" />
    <Merki key={v} position={[0, -2.85, 0]} texti={v ? 'Mótefnin festast við taugina' : 'Mótefnin festast við bakteríuna'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Árásin ---------- */
const BIL = [1, 2, 3, 4].map((l) => X0 + l * LID)
/** v = 0: mótefni og komplement við bilin. v = 1: stórætur rífa mýelínið. v = 2: síminn slitnar. */
export function Arasin({ v }: Senueigindi) {
  const et = useMjukt(v === 1 ? 1 : 0, 0.8), sl = useMjukt(v === 2 ? 1 : 0, 0.9), mo = useMjukt(v === 0 ? 1 : 0.55, 1.2), haegri = useRef<THREE.Group>(null), q = useMemo(() => new THREE.Vector3(), [])
  const magn = (l: number) => (1 - (l === 1 || l === 2 || l === 3 ? 0.93 : 0.12) * et.current) * (l >= 3 ? 1 - sl.current : l === 2 ? 1 - 0.75 * sl.current : 1)
  useFrame(() => { if (haegri.current) { const s = 1 - S(sl.current, 0.1, 0.9); haegri.current.visible = s > 0.02; haegri.current.scale.set(1, s, s) } })
  const m = useRef<(THREE.Mesh | null)[]>([])
  useFrame(() => m.current.forEach((g, l) => { if (!g) return; const k = K(magn(l), 0, 1); g.visible = k > 0.04; g.scale.set(LID * 0.9 * (0.35 + 0.65 * k), 0.2 + 0.32 * k, 0.2 + 0.32 * k) }))
  return <Rammi>
    <mesh position={[-1.6, 0, 0]} rotation={[0, 0, Math.PI / 2]} raycast={() => null}><cylinderGeometry args={[0.18, 0.18, 3.6, 32]} /><Mott c={SIMI} /></mesh><mesh position={[0.2, 0, 0]} raycast={() => null}><sphereGeometry args={[0.18, 24, 18]} /><Mott c={SIMI} /></mesh>
    <group ref={haegri} position={[1.75, 0, 0]}><mesh rotation={[0, 0, Math.PI / 2]} raycast={() => null}><cylinderGeometry args={[0.18, 0.18, 3.1, 32]} /><Mott c={SIMI} /></mesh></group>
    {Array.from({ length: NL }, (_, l) => <mesh key={l} ref={(g) => { m.current[l] = g }} position={[bx(l), 0, 0]} geometry={BUTUR} raycast={() => null}><Mott c={GUL} /></mesh>)}
    {/* Slitinn sími molnar */}
    <Agnir n={26} litur={SIMI} ljos={0.05} r={0.15} f={(i, t, o) => { const s = S(sl.current, 0.35, 0.95); if (s < 0.03) return false; o.position.set(0.7 + i * 0.1, 0.1 * Math.sin(i * 2.1) + 0.03 * Math.sin(t + i), 0.1 * Math.cos(i * 1.7)); o.scale.setScalar(s * (0.45 + 0.5 * slembi(i, 51))) }} />
    {/* Mótefnin við bilin */}
    <Agnir n={24} litur="#d8743a" ljos={0.12} f={(i, t, o) => { const b = i % 4, a = Math.floor(i / 4) * 1.05 + b * 0.4, k = mo.current * (v === 2 && b > 1 ? 1 - sl.current : 1); if (k < 0.05) return false; const r = 0.52 + (1 - k) * 0.8 + 0.02 * Math.sin(t * 2 + i); q.set(0, Math.cos(a), Math.sin(a)); o.position.set(BIL[b] + (slembi(i, 52) - 0.5) * 0.12, q.y * r, q.z * r); o.quaternion.setFromUnitVectors(UPP, q.negate()); o.rotateY(i); o.scale.setScalar(0.85 * k) }}><primitive object={YGR} attach="geometry" /></Agnir>
    {/* Komplement: litlir hringir sem mynda göt og kalsíum sem flæðir inn */}
    <Agnir n={16} litur="#c84a6e" ljos={0.15} f={(i, t, o) => { const k = S(mo.current, 0.6, 1); if (k < 0.03) return false; const b = i % 4, a = Math.floor(i / 4) * 1.57 + 0.6 + b * 0.4, u = K(((t * 0.35 + slembi(i, 53)) % 1.6), 0, 1), r = 0.23 + (1 - S(u, 0, 0.7)) * 0.9; q.set(0, Math.cos(a), Math.sin(a)); o.position.set(BIL[b], q.y * r, q.z * r); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), q); o.scale.setScalar(k * Math.min(1, u * 6)) }}><torusGeometry args={[0.085, 0.035, 12, 24]} /></Agnir>
    {/* Stórætur */}
    <Agnir n={5} litur="#5a8ab8" ljos={0.06} f={(i, t, o) => { const k = et.current; if (k < 0.15) return false; const a = i * 2.2 + 0.4, r = 0.75 + (1 - k) * 2.2; o.position.set(-1.5 + i * 0.78 + 0.08 * Math.sin(t * 0.8 + i), Math.cos(a) * r, 0.25 + Math.abs(Math.sin(a)) * r * 0.6); o.rotation.set(t * 0.25 + i, t * 0.2 + i * 2, 0); const p = 1 + 0.06 * Math.sin(t * 2.4 + i); o.scale.set(k * p, k / p, k) }}><primitive object={STORAETA} attach="geometry" /></Agnir>
    <Agnir n={70} litur={GUL} ljos={0.05} f={(i, t, o) => { const k = Math.max(et.current, 0) * (v === 1 ? 1 : 0); if (k < 0.1) return false; const u = (slembi(i, 54) + t * 0.13) % 1, a = slembi(i, 55) * 6.283, r = 0.3 + u * 0.9; o.position.set(-1.9 + slembi(i, 56) * 3.8, Math.cos(a) * r, Math.sin(a) * r); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 4)) }}><torusGeometry args={[0.1, 0.03, 8, 14, 2.2]} /></Agnir>
    <Merki key={v} position={[0, -2.4, 0]} texti={['Mótefni og komplement við bilin', 'Stórætur rífa mýelínið', 'Síminn slitnar'][v]} flokkur="fremst" />
  </Rammi>
}
/** Hnöttótt fruma með totum. */
const STORAETA = (() => { const g = new THREE.SphereGeometry(0.46, 48, 36), p = g.attributes.position, q = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { q.fromBufferAttribute(p, i).normalize(); const h = 0.44 + 0.07 * Math.sin(q.x * 7 + 1) * Math.sin(q.y * 8) * Math.cos(q.z * 6 + 2) + 0.05 * Math.sin(q.x * 13) * Math.sin(q.z * 12 + q.y * 5); p.setXYZ(i, q.x * h, q.y * h, q.z * h) } g.computeVertexNormals(); return g })()

/* ---------- Ferillinn ---------- */
/** Hve hátt máttleysið nær á fótum og bol, hve langt upp handleggina og hve sterkt. Hlutfall af hæð. */
const STIGIN = [[0.13, 0, 0.9], [0.46, 0.4, 1], [0.8, 1.05, 1], [0.8, 1.05, 0.9], [0.1, 0.12, 0.4]]
export function Ferillinn({ v }: Senueigindi) {
  const sima = useSima(), g = useNet('likami'), a = useMjukt(STIGIN[v][0], 1.3), b = useMjukt(STIGIN[v][1], 1.3), c = useMjukt(STIGIN[v][2], 1.3), snu = useRef<THREE.Group>(null)
  const [y0, h, x1] = useMemo(() => { g.hud.computeBoundingBox(); const q = g.hud.boundingBox!; return [q.min.y, q.max.y - q.min.y, q.max.x] }, [g])
  const e = useMemo(() => new THREE.ShaderMaterial({
    uniforms: { y0: { value: y0 }, h: { value: h }, x1: { value: x1 }, a: { value: 0 }, b: { value: 0 }, s: { value: 1 }, t: { value: 0 } },
    vertexShader: 'varying vec3 n,v,q;void main(){q=position;vec4 e=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-e.xyz);gl_Position=projectionMatrix*e;}',
    fragmentShader: `uniform float y0,h,x1,a,b,s,t;varying vec3 n,v,q;
      void main(){vec3 k=normalize(n);float f=pow(1.-max(0.,dot(k,normalize(v))),2.2),d=.25+.6*max(0.,dot(k,normalize(vec3(-.4,.7,.7))));
        float u=(q.y-y0)/h,armur=smoothstep(.48,.6,abs(q.x)/x1)*smoothstep(.36,.42,u),l=(u-.4)/.42;
        float m=mix(1.-smoothstep(a-.05,a+.03,u),1.-smoothstep(b-.08,b+.05,l),armur)*s,bylgja=.85+.15*sin(u*60.-t*3.);
        vec3 r=mix(vec3(.42,.34,.55),vec3(.95,.38,.14),m*bylgja)*(d*.75+f*.55);
        gl_FragColor=vec4(r,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }), [y0, h, x1])
  useFrame(({ clock }) => { const u = e.uniforms; u.a.value = a.current; u.b.value = b.current; u.s.value = c.current; u.t.value = clock.elapsedTime; if (snu.current) snu.current.rotation.y = 0.35 * Math.sin(clock.elapsedTime * 0.4) })
  const s = (sima ? 2.5 : 5.5) / h
  return <group position={sima ? [0.1, 1.15, 0] : [1.05, 0.15, 0]}>
    <group ref={snu} scale={s}><mesh geometry={g.hud} material={e} position={[0, -(y0 + h / 2), 0]} raycast={() => null} /></group>
    <Merki key={v} position={sima ? [0, -1.5, 0] : [2.3, [-2.1, -0.4, 1.2, 1.2, -2.1][v], 0]} texti={['Byrjar í fótum', 'Færist upp', 'Verst hér', 'Stendur í stað', 'Mátturinn kominn aftur hjá flestum'][v]} flokkur="fremst" />
  </group>
}

/* ---------- Meðferðin ---------- */
/** Æð að ofan og taug að neðan. v: 0 án meðferðar, 1 mótefnagjöf, 2 plasmaskipti, 3 barksterar. */
export function Medferdin({ v }: Senueigindi) {
  const gj = useMjukt(v === 1 ? 1 : 0, 0.9), pl = useMjukt(v === 2 ? 1 : 0, 0.6), a = useMemo(() => new THREE.Vector3(), []), vorn = () => Math.max(gj.current, pl.current)
  return <Rammi y={0.35}>
    <mesh position={[0, 0.95, 0]} rotation={[0, 0, Math.PI / 2]} renderOrder={4} raycast={() => null}><cylinderGeometry args={[1.02, 1.02, 6.6, 56, 1, true]} /><meshPhysicalMaterial color="#c0505a" transparent opacity={0.2} depthWrite={false} side={THREE.DoubleSide} roughness={0.4} envMapIntensity={0.3} /></mesh>
    <Agnir n={26} litur="#a82c34" ljos={0.05} r={0.2} f={(i, t, o) => { const u = (slembi(i, 61) + t * 0.05) % 1, w = slembi(i, 62) * 6.283, r = 0.72 * Math.sqrt(slembi(i, 63)); o.position.set((u - 0.5) * 6.4, 0.95 + Math.cos(w) * r, Math.sin(w) * r); o.rotation.set(t * 0.5 + i, i * 2, 0); o.scale.set(1, 1, 0.4) }} />
    {/* Skaðlegu mótefnin í blóðinu. Plasmaskiptin draga þau út um endann. */}
    <Agnir n={26} litur="#d8743a" ljos={0.15} f={(i, t, o) => { const u = (slembi(i, 64) + t * 0.06) % 1, w = slembi(i, 65) * 6.283, r = 0.78 * Math.sqrt(slembi(i, 66)), eftir = 1 - S(pl.current, slembi(i, 67) * 0.7, slembi(i, 67) * 0.7 + 0.25) * (i % 7 ? 1 : 0); if (eftir < 0.03) return false; o.position.set((u - 0.5) * 6.4, 0.95 + Math.cos(w) * r, Math.sin(w) * r); o.rotation.set(t * 0.6 + i, t * 0.4 + i * 2, i); o.scale.setScalar(0.85 * eftir) }}><primitive object={YGR} attach="geometry" /></Agnir>
    {/* Mótefni úr mörgum gjöfum */}
    <Agnir n={70} litur="#4a80d0" ljos={0.15} f={(i, t, o) => { const k = S(gj.current, slembi(i, 68) * 0.6, slembi(i, 68) * 0.6 + 0.35); if (k < 0.03) return false; const u = (slembi(i, 69) + t * 0.06) % 1, w = slembi(i, 70) * 6.283, r = 0.85 * Math.sqrt(slembi(i, 71)); o.position.set((u - 0.5) * 6.4, 0.95 + Math.cos(w) * r, Math.sin(w) * r); o.rotation.set(t * 0.5 + i, t * 0.6 + i * 3, i); o.scale.setScalar(0.72 * k) }}><primitive object={YGR} attach="geometry" /></Agnir>
    <group position={[0, -1.25, 0]}><Taug magn={() => 1} r={0.42} />
      <Agnir n={20} litur="#d8743a" ljos={0.15} f={(i, t, o) => { const k = 1 - S(vorn(), slembi(i, 72) * 0.7, slembi(i, 72) * 0.7 + 0.25) * (i % 6 ? 1 : 0); if (k < 0.03) return false; const b = i % 4, w = Math.floor(i / 4) * 1.257 - 1.2 + b * 0.3; a.set(0, Math.cos(w), Math.sin(w)); const r = 0.5 + 0.02 * Math.sin(t * 2 + i) + (1 - k) * 0.6; o.position.set(BIL[b], a.y * r, a.z * r); o.quaternion.setFromUnitVectors(UPP, a.negate()); o.rotateY(i); o.scale.setScalar(0.8 * k) }}><primitive object={YGR} attach="geometry" /></Agnir>
    </group>
    <Merki position={[-2.6, 2.3, 0]} texti="Blóð" flokkur="daufur" />
    <Merki key={v} position={[0, -2.6, 0]} texti={['Mótefnin ná til taugarinnar', 'Árásin dempast', 'Skaðlegu mótefnin fara með vökvanum', 'Árásin heldur áfram'][v]} flokkur="fremst" />
  </Rammi>
}

/* ---------- Batinn ---------- */
const NYIR = [-1.45, -0.72, 0.01, 0.74, 1.47]
/** v = 0: stuttir og þunnir nýir bútar. v = 1: síminn vex aftur frá slitinu. */
export function Batinn({ v }: Senueigindi) {
  const t0 = useTimi(v), lota = () => t0.current % (v ? 13 : 9), nyr = useRef<(THREE.Mesh | null)[]>([]), oddur = useRef<THREE.Group>(null), simi = useRef<THREE.Mesh>(null), kl = useRef(0)
  const X = v ? -1 : 3.1, vox = () => (v ? -1 + 4.1 * S(lota(), 0.6, 9) : 3.1), hylki = v ? [-0.55, 0.18, 0.91, 1.64, 2.37] : NYIR
  useFrame(({ clock }) => {
    kl.current = clock.elapsedTime; const e = vox()
    if (simi.current) { const l = e + 3.1; simi.current.scale.y = l; simi.current.position.x = -3.1 + l / 2 }
    if (oddur.current) { oddur.current.visible = v === 1 && e < 3.05; oddur.current.position.x = e; oddur.current.rotation.x = clock.elapsedTime }
    nyr.current.forEach((m, i) => { if (!m) return; const k = v ? S(e, hylki[i] + 0.35, hylki[i] + 1) * (i === 4 ? S(lota(), 8.5, 10) : 1) : S(lota(), 0.6 + i * 0.7, 2.2 + i * 0.7), kk = v && i === 4 ? S(lota(), 8.6, 10) : k; m.visible = kk > 0.03; m.scale.set(0.66, 0.2 + 0.15 * kk, 0.2 + 0.15 * kk); m.rotation.x = (1 - kk) * 9 })
  })
  const bod = (): [number, number, number?] | null => { const q = lota(), af = v ? 10.2 : 5.6; if (q < af) return null; const u = ((q - af) % 1.3) / 1; return u > 1 ? null : [-3.1 + 6.2 * u, 1, 0.6] }
  const heilir = v ? [-2.48, -1.42] : [-2.48, 2.48]
  return <Rammi>
    <mesh ref={simi} rotation={[0, 0, Math.PI / 2]} position={[X, 0, 0]} raycast={() => null}><cylinderGeometry args={[0.18, 0.18, 1, 32]} /><Mott c={SIMI} /></mesh>
    <group ref={oddur}>{Array.from({ length: 6 }, (_, i) => <mesh key={i} rotation={[(i / 6) * Math.PI * 2, 0, 0]} raycast={() => null}><capsuleGeometry args={[0.035, 0.42, 6, 10]} /><Mott c="#c090c8" /></mesh>)}<mesh raycast={() => null}><sphereGeometry args={[0.23, 28, 20]} /><Mott c="#c090c8" /></mesh></group>
    {heilir.map((x, i) => <mesh key={i} position={[x, 0, 0]} scale={[v ? 0.98 : 1.12, 0.52, 0.52]} geometry={BUTUR} raycast={() => null}><Mott c={GUL} /></mesh>)}
    {hylki.map((x, i) => <mesh key={i} ref={(m) => { nyr.current[i] = m }} position={[x, 0, 0]} geometry={BUTUR} raycast={() => null}><Mott c="#d8c078" /></mesh>)}
    <Bod f={bod} r={0.3} />
    <Merki position={[-2.4, 1.05, 0]} texti="Gamalt mýelín" flokkur="daufur" /><Merki position={[v ? 1.2 : 0, 0.95, 0]} texti="Nýtt" flokkur="daufur" />
    <Merki key={v} position={[0, -2.1, 0]} texti={v ? 'Síminn vex hægt áfram' : 'Styttri og þynnri bútar'} flokkur="fremst" />
  </Rammi>
}

export const Hundradid = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={[80, 20, 5, 4][v]} lit={['#7ad8b0', BLA, '#ff8a8a', RAUD][v]} />
