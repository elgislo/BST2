import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { ekki, HITI, klemma, lerp, mattur, slaki, SV, useNet } from './hrad-form'
import { BOLTI, SKAL } from './HradManneskja'

type P3 = [number, number, number]
const rennt = (p: [number, number][], n = 48) => new THREE.LatheGeometry(p.map(([x, y]) => new THREE.Vector2(x, y)), n)
const GOLF = rennt([[0, -0.24], [2.5, -0.24], [2.72, -0.2], [2.78, -0.1], [2.74, -0.02], [2.66, 0], [0, 0]], 96), MOTTA = rennt([[1.53, 0], [1.5, 0.022], [1.42, 0.03], [0, 0.03]], 80)
const BORD = rennt([[0, 0], [0.4, 0], [0.4, 0.02], [0.36, 0.06], [0.09, 0.14], [0.06, 0.4], [0.065, 1.2], [0.1, 1.38], [0.6, 1.4], [0.64, 1.43], [0.64, 1.47], [0.6, 1.5], [0, 1.5]]), SKALF = rennt([[0, 0.02], [0.13, 0.02], [0.15, 0], [0.17, 0.02], [0.27, 0.13], [0.3, 0.26], [0.285, 0.265], [0.25, 0.15], [0.12, 0.06], [0, 0.05]])
const BAUKUR = rennt([[0, 0], [0.115, 0], [0.13, 0.03], [0.105, 0.28], [0.1, 0.3], [0, 0.3]]), LOK = rennt([[0, 0.27], [0.112, 0.27], [0.112, 0.3], [0.095, 0.38], [0.05, 0.415], [0, 0.42]])

function Kisa({ stadur }: { stadur: P3 }) {
  const n = useNet('hradinn'), e = useMemo(() => ({ f: mattur('#6c6678', 0.9), auga: mattur('#c8e25a', 0.2, 0.25), svart: mattur('#1c1418', 0.2), nef: mattur('#e58a94', 0.5), rofa: mattur('#575268', 0.9) }), [])
  const h = useRef<THREE.Group>(null), sk = useRef<THREE.Group>(null), au = useRef<(THREE.Group | null)[]>([]), svefn = useRef(0), leid = useRef(0)
  useFrame((_, dt) => {
    // Kötturinn er alltaf á venjulegum hraða og fylgist með boltanum. Honum leiðist þegar allt er hægt.
    const s = SV, haegt = klemma((0.5 - s.r) / 0.25), hratt = klemma((s.r - 1.5) / 1); leid.current = klemma(leid.current + dt * (haegt > 0.3 ? 0.22 : -0.6)); svefn.current += (leid.current - svefn.current) * slaki(2, dt)
    if (h.current) { const x = klemma((BOLTI.y - 0.75) * 0.45, -0.3, 0.45); h.current.rotation.y += ((-0.95 + 0.1 * hratt * Math.sin(s.W * 21)) * (1 - svefn.current) - h.current.rotation.y) * slaki(8, dt); h.current.rotation.x += (lerp(-x, 0.42, svefn.current) - h.current.rotation.x) * slaki(10, dt); h.current.position.y = 0.98 - 0.12 * svefn.current + 0.01 * Math.sin(s.W * 2) }
    if (sk.current) sk.current.rotation.z = 0.35 * Math.sin(s.W * (1.6 + 2 * hratt)) * (1 - 0.7 * svefn.current)
    for (const a of au.current) if (a) a.scale.y = lerp((s.W % 4.3) < 0.13 ? 0.1 : 1 + 0.2 * hratt, 0.08, klemma(svefn.current * 1.4))
  })
  return <group position={stadur} scale={0.92} rotation-y={-0.35}>
    <mesh geometry={n.kisa} material={e.f} raycast={ekki} />
    <group ref={sk} position={[0.1, 0.1, -0.28]}><mesh material={e.rofa} raycast={ekki} geometry={HALI} /></group>
    <group ref={h} position={[0, 0.98, 0.1]}><mesh geometry={n.kisuhaus} material={e.f} raycast={ekki} />
      {[-1, 1].map((x, i) => <group key={x} ref={(q) => { au.current[i] = q }} position={[x * 0.12, 0.035, 0.215]}><mesh material={e.auga} raycast={ekki}><sphereGeometry args={[0.055, 20, 14]} /></mesh><mesh material={e.svart} position={[0, 0, 0.036]} scale={[0.5, 1, 0.6]} raycast={ekki}><sphereGeometry args={[0.042, 16, 12]} /></mesh></group>)}
      <mesh material={e.nef} position={[0, -0.05, 0.285]} scale={[1.2, 0.8, 0.8]} raycast={ekki}><sphereGeometry args={[0.024, 12, 10]} /></mesh>
    </group>
  </group>
}
const HALI = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(([[0, 0, 0], [0.3, 0.02, -0.02], [0.52, 0.16, 0.04], [0.55, 0.42, 0.04], [0.44, 0.6, 0.02]] as P3[]).map((p) => new THREE.Vector3(...p))), 40, 0.055, 14)

/** Badmintonbolti er of léttur og fótbolti of flókinn: þetta er rendur strandbolti. */
function Bolti() {
  const r = useRef<THREE.Group>(null), sk = useRef<THREE.Mesh>(null)
  const m = useMemo(() => { const c = document.createElement('canvas'); c.width = 384; c.height = 32; const x = c.getContext('2d')!; ['#c9302b', '#cfc6b8', '#2462a6', '#cfc6b8', '#d99a34', '#cfc6b8'].forEach((l, i) => { x.fillStyle = l; x.fillRect(i * 64, 0, 64, 32) }); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return new THREE.MeshPhysicalMaterial({ map: t, roughness: 0.5, clearcoat: 0.4, envMapIntensity: 0.5 }) }, [])
  useFrame(() => { const g = r.current, B = BOLTI; if (!g) return; g.position.set(B.x, B.y, B.z); g.rotation.set(B.sp * 1.1, B.sp * 0.4, 0.5); const s = sk.current; if (s) { s.position.set(B.x, 0.036, B.z); const h = klemma(1 - B.y / 2.4); s.scale.setScalar(0.5 + 0.6 * h); (s.material as THREE.MeshBasicMaterial).opacity = 0.12 + 0.35 * h } })
  return <><group ref={r}><mesh material={m} raycast={ekki}><sphereGeometry args={[0.21, 36, 24]} /></mesh></group><mesh ref={sk} rotation-x={-Math.PI / 2} raycast={ekki}><circleGeometry args={[0.2, 32]} /><meshBasicMaterial color="#0a0408" transparent depthWrite={false} /></mesh></>
}
/** Glugginn sýnir veðrið. Sólin gengur einn hring á viku. */
function Gluggi({ stadur }: { stadur: P3 }) {
  const e = useMemo(() => mattur('#b8a486', 0.75), []), him = useMemo(() => new THREE.ShaderMaterial({ uniforms: { k: { value: 0 }, t: { value: 0 } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `uniform float k,t;varying vec2 u;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){vec3 a=mix(vec3(1.,.82,.55),vec3(.42,.72,.95),u.y),b=mix(vec3(.72,.82,.92),vec3(.32,.42,.6),u.y),c=mix(a,b,k);vec2 q=u-vec2(.62,.68-.35*k);c=mix(c,mix(vec3(1.,.95,.7),vec3(.9,.95,1.),k),smoothstep(.13,.11,length(q*vec2(.8,1.))));
    float s=smoothstep(.5,.75,n(u*vec2(3.,6.)+vec2(t*.12,0.)));c=mix(c,vec3(1.),s*.55);float f=.2+.09*sin(u.x*7.+1.)+.05*sin(u.x*17.);c=mix(c,mix(vec3(.3,.55,.28),vec3(.93,.96,1.),k),step(u.y,f));float g=.13+.07*sin(u.x*5.+3.);c=mix(c,mix(vec3(.22,.45,.24),vec3(.82,.89,.97),k),step(u.y,g));
    float r=smoothstep(.36,.62,length(u-.5)+n(u*18.)*.12)*k;c=mix(c,vec3(.92,.97,1.),r);gl_FragColor=vec4(c*.62,1.);\n#include <colorspace_fragment>\n}` }), [])
  useFrame(() => { him.uniforms.k.value = SV.kuldi; him.uniforms.t.value = SV.W })
  const [B, H] = [1.7, 2.1]
  return <group position={stadur}><mesh material={him} raycast={ekki}><planeGeometry args={[B, H]} /></mesh>
    {[[0, H / 2, B + 0.2, 0.13], [0, -H / 2, B + 0.2, 0.13], [0, 0.15, B, 0.07]].map(([x, y, b, h], i) => <mesh key={i} material={e} position={[x, y, 0.04]} raycast={ekki}><boxGeometry args={[b, h, 0.13]} /></mesh>)}{[-B / 2, 0, B / 2].map((x) => <mesh key={x} material={e} position={[x, 0, 0.04]} raycast={ekki}><boxGeometry args={[x ? 0.13 : 0.07, H, 0.13]} /></mesh>)}<mesh material={e} position={[0, -H / 2 - 0.09, 0.14]} raycast={ekki}><boxGeometry args={[B + 0.45, 0.08, 0.36]} /></mesh></group>
}
function Snjor() {
  const r = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), []), n = 170, m = useMemo(() => new THREE.MeshBasicMaterial({ color: '#eef5ff', transparent: true, opacity: 0.85 }), [])
  useFrame(() => { const q = r.current; if (!q) return; q.visible = SV.kuldi > 0.02; if (!q.visible) return
    for (let i = 0; i < n; i++) { const a = slembi(i, 1) * 6.28, R = 2.9 * Math.sqrt(slembi(i, 2)), f = 0.55 + 0.5 * slembi(i, 3), y = 5.6 - ((SV.W * f + slembi(i, 4) * 5.6) % 5.6); o.position.set(Math.cos(a) * R + 0.2 * Math.sin(SV.W + i), y, Math.sin(a) * R); o.scale.setScalar(slembi(i, 5) < SV.kuldi ? (0.6 + 0.7 * slembi(i, 6)) * Math.min(1, y * 5, (5.6 - y) * 3) : 0); o.updateMatrix(); q.setMatrixAt(i, o.matrix) } q.instanceMatrix.needsUpdate = true })
  return <instancedMesh ref={r} args={[undefined, m, n]} frustumCulled={false} raycast={ekki}><icosahedronGeometry args={[0.032, 1]} /></instancedMesh>
}
/** Svitadropar þegar heitt er, gufa frá munni þegar kalt er og Z þegar sofið er. */
function Merkin() {
  const sv = useRef<THREE.InstancedMesh>(null), gu = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), []), F = useMemo(() => new Float32Array(16), []), zz = useRef<(THREE.Group | null)[]>([])
  useFrame((_, dt) => {
    const h = klemma((HITI.value - 0.25) / 0.7), q = sv.current, p = gu.current
    if (q) { for (let i = 0; i < 16; i++) { F[i] = (F[i] + dt * (0.55 + 0.5 * slembi(i, 2)) * Math.min(2, SV.r)) % 1; const u = F[i], a = slembi(i, 1) * 6.28; o.position.set(Math.cos(a) * (0.6 + u * 0.75), 4.05 + 0.75 * u - 2.1 * u * u + 0.2 * slembi(i, 3), 0.2 + Math.sin(a) * (0.35 + u * 0.4)); o.scale.setScalar(slembi(i, 4) < h ? Math.min(1, u * 6, (1 - u) * 5) : 0); o.updateMatrix(); q.setMatrixAt(i, o.matrix) } q.instanceMatrix.needsUpdate = true }
    const k = Math.max(SV.kuldi, SV.orproem); if (p) { for (let i = 0; i < 12; i++) { const u = ((SV.T * 1.75) / 6.283 + i / 24) % 1, s = slembi(i, 8); o.position.set((s - 0.5) * 0.35 * u, 3.33 + 0.3 * u, 0.62 + u * 0.75); o.scale.setScalar(k * Math.sin(Math.min(1, u * 1.6) * Math.PI) * (0.5 + s)); o.updateMatrix(); p.setMatrixAt(i, o.matrix) } p.instanceMatrix.needsUpdate = true; p.visible = k > 0.05 }
    zz.current.forEach((g, i) => { if (!g) return; const u = (SV.W * 0.3 + i / 3) % 1; g.visible = SV.sofin > 0.6; g.position.set(0.65 + u * 0.55 + 0.08 * Math.sin(u * 9), 4.05 + u * 1.0, 0.5); g.scale.setScalar((0.1 + 0.16 * u) * Math.min(1, u * 6, (1 - u) * 5)); g.rotation.z = -0.15 + 0.2 * Math.sin(u * 6) })
  })
  const z = useMemo(() => mattur('#bcd4ff', 0.4, 0.4), [])
  return <><instancedMesh ref={sv} args={[undefined, undefined, 16]} frustumCulled={false} raycast={ekki}><sphereGeometry args={[0.04, 12, 10]} /><meshPhysicalMaterial color="#8fdcff" emissive="#4ab8f0" emissiveIntensity={0.35} roughness={0.1} /></instancedMesh>
    <instancedMesh ref={gu} args={[undefined, undefined, 12]} frustumCulled={false} raycast={ekki} renderOrder={8}><sphereGeometry args={[0.13, 14, 10]} /><meshBasicMaterial color="#e8f0ff" transparent opacity={0.16} depthWrite={false} /></instancedMesh>
    {[0, 1, 2].map((i) => <group key={i} ref={(g) => { zz.current[i] = g }} visible={false}><mesh material={z} position={[0, 0.45, 0]} raycast={ekki}><boxGeometry args={[1, 0.2, 0.2]} /></mesh><mesh material={z} position={[0, -0.45, 0]} raycast={ekki}><boxGeometry args={[1, 0.2, 0.2]} /></mesh><mesh material={z} rotation-z={0.84} raycast={ekki}><boxGeometry args={[1.12, 0.2, 0.2]} /></mesh></group>)}</>
}
export type Salt = 'a-bordi' | 'tomt' | 'komid'
/** Saltbaukurinn. Hann liggur tómur á borðinu þegar joðið er búið og nýr svífur inn þegar saltið kemur. */
function Saltid({ salt, svif, onSkvetta }: { salt: Salt; svif: P3; onSkvetta: () => void }) {
  const e = useMemo(() => ({ gler: new THREE.MeshPhysicalMaterial({ color: '#6f8aa6', roughness: 0.15, transparent: true, opacity: 0.3, clearcoat: 0.5, envMapIntensity: 0.5, depthWrite: false }), salt: mattur('#b9b4ac', 0.95), lok: new THREE.MeshPhysicalMaterial({ color: '#c9ced6', metalness: 0.7, roughness: 0.25 }), jod: mattur('#9a5cff', 0.4, 0.5), dukur: mattur('#ff8a5a', 0.7, 0.1) }), [])
  const g = useRef<THREE.Group>(null), fyll = useRef<THREE.Mesh>(null), fh = useRef<THREE.Group>(null), kor = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), []), k = useRef(0), li = useMemo(() => [new THREE.Color('#ffffff'), new THREE.Color('#9a5cff')], [])
  const A = useMemo(() => new THREE.Vector3(-1.72, 1.5, 0.12), []), v = useMemo(() => new THREE.Vector3(), [])
  useFrame((_, dt) => {
    const q = g.current, s = SV; if (!q) return; k.current += ((salt === 'komid' ? 1 : 0) - k.current) * slaki(salt === 'komid' ? 1.6 : 3, dt); const f = k.current, sk = s.skvetta
    v.set(svif[0], svif[1] + 0.12 * Math.sin(s.W * 2) + (1 - f) * 3.4, svif[2])
    if (salt === 'komid') { q.position.copy(v); if (sk > 0) q.position.lerp(o.position.set(SKAL[0] - 0.1, SKAL[1] + 1.05 + 0.1 * Math.sin(s.W * 34), SKAL[2] + 0.05), Math.min(1, sk * 2)); q.rotation.z += ((sk > 0.1 ? -2.3 : 0.12 * Math.sin(s.W * 1.6)) - q.rotation.z) * slaki(12, dt); q.scale.setScalar(1.35) }
    else { q.position.copy(A); q.rotation.z += ((salt === 'tomt' ? -1.5 : 0) - q.rotation.z) * slaki(5, dt); if (salt === 'tomt') q.position.y += 0.12; q.scale.setScalar(1) }
    if (fyll.current) { const m = salt === 'tomt' ? 0.001 : 1; fyll.current.scale.y += (m - fyll.current.scale.y) * slaki(5, dt) } if (fh.current) fh.current.visible = salt === 'komid' && sk <= 0
    const K = kor.current; if (K) { K.visible = sk > 0; if (sk > 0) { for (let i = 0; i < 40; i++) { const u = (s.W * 2.2 + slembi(i, 1)) % 1; o.position.set(SKAL[0] + (slembi(i, 2) - 0.5) * 0.28, SKAL[1] + 0.95 - 0.8 * u * u, SKAL[2] + (slembi(i, 3) - 0.5) * 0.28); o.rotation.set(i, i, 0); o.scale.setScalar(Math.min(1, sk * 4)); o.updateMatrix(); K.setMatrixAt(i, o.matrix); K.setColorAt(i, li[i % 3 ? 0 : 1]) } K.instanceMatrix.needsUpdate = true; if (K.instanceColor) K.instanceColor.needsUpdate = true } }
  })
  return <><group ref={g}>
    <mesh geometry={LOK} material={e.lok} raycast={ekki} /><mesh ref={fyll} geometry={BAUKUR} material={e.salt} scale={[0.86, 1, 0.86]} raycast={ekki} /><mesh geometry={BAUKUR} material={e.gler} renderOrder={6} raycast={ekki} /><mesh material={e.jod} position={[0, 0.16, 0.118]} rotation-x={-0.09} raycast={ekki}><cylinderGeometry args={[0.055, 0.055, 0.02, 24]} /></mesh>
    <group ref={fh} visible={false}><mesh material={e.dukur} position={[0, 1.05, 0]} scale={[1, 0.72, 1]} raycast={ekki}><sphereGeometry args={[0.44, 32, 14, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>{[0, 1, 2, 3].map((i) => <mesh key={i} material={e.lok} position={[Math.cos(i * 1.57 + 0.78) * 0.22, 0.73, Math.sin(i * 1.57 + 0.78) * 0.22]} rotation={[Math.sin(i * 1.57 + 0.78) * 0.52, 0, -Math.cos(i * 1.57 + 0.78) * 0.52]} raycast={ekki}><cylinderGeometry args={[0.007, 0.007, 0.74, 6]} /></mesh>)}</group>
    {salt === 'komid' && <mesh onPointerDown={(x) => { x.stopPropagation(); onSkvetta() }} position={[0, 0.5, 0]}><sphereGeometry args={[0.75, 12, 10]} /><meshBasicMaterial transparent opacity={0} depthWrite={false} /></mesh>}
  </group>
    <instancedMesh ref={kor} args={[undefined, undefined, 40]} frustumCulled={false} raycast={ekki}><boxGeometry args={[0.03, 0.03, 0.03]} /><meshBasicMaterial /></instancedMesh>
    {salt === 'komid' && <Merki position={[svif[0], svif[1] - 0.2, svif[2]]} texti="Joðsalt" flokkur="puls i-leik" onSmell={onSkvetta} />}</>
}

/** Bogadreginn veggur með rendum, eins og herbergi í dúkkuhúsi. */
const VEGGUR = new THREE.CylinderGeometry(2.68, 2.68, 4.9, 96, 1, true, Math.PI * 0.72, Math.PI * 0.56)
function Veggur() {
  const m = useMemo(() => new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { k: { value: 0 }, h: { value: 0 } }, vertexShader: 'varying vec2 u;varying vec3 p;void main(){u=uv;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `uniform float k,h;varying vec2 u;varying vec3 p;void main(){float r=smoothstep(.47,.5,abs(fract(u.x*17.)-.5));vec3 a=mix(vec3(.235,.13,.17),vec3(.27,.155,.195),r);a=mix(a,vec3(.12,.17,.27),k*.75);a=mix(a,vec3(.36,.11,.07),h*.6);if(u.y<.045)a=mix(a,vec3(.62,.5,.4),.75);
    float g=1.-smoothstep(.3,1.,u.y)*.75;g*=1.-smoothstep(.32,.5,abs(u.x-.5))*.8;gl_FragColor=vec4(a*g*(.62+.38*exp(-3.*dot(vec2(u.x-.5,u.y-.5),vec2(u.x-.5,u.y-.5)))),1.);\n#include <colorspace_fragment>\n}` }), [])
  useFrame(() => { m.uniforms.k.value = SV.kuldi; m.uniforms.h.value = klemma(HITI.value) })
  return <mesh geometry={VEGGUR} material={m} position={[0, 2.45, 0]} raycast={ekki} />
}
const VARMT = new THREE.Color('#1c1016'), KALT = new THREE.Color('#101a2c'), HEITT = new THREE.Color('#34100c')
export function Svid({ salt, svif, onSkvetta, simi }: { salt: Salt; svif: P3; onSkvetta: () => void; simi: boolean }) {
  const e = useMemo(() => ({ golf: mattur('#6e4230', 0.75), motta: mattur('#2a6270', 0.95), motta2: mattur('#c99a52', 0.95), vidur: mattur('#a5673a', 0.6), skal: mattur('#d9cbb4', 0.4), grautur: mattur('#ffe2a0', 0.7, 0.06) }), []), scene = useThree((s) => s.scene), c = useMemo(() => new THREE.Color(), [])
  useFrame((_, dt) => { const b = scene.background; if (b instanceof THREE.Color) { c.copy(VARMT).lerp(KALT, SV.kuldi * 0.9).lerp(HEITT, klemma(HITI.value) * 0.7); b.lerp(c, slaki(3, dt)) } })
  return <>
    <mesh geometry={GOLF} material={e.golf} raycast={ekki} /><mesh geometry={MOTTA} material={e.motta} position={[0.05, 0, 0.35]} raycast={ekki} /><mesh material={e.motta2} position={[0.05, 0.034, 0.35]} rotation-x={Math.PI / 2} scale={[1, 1, 0.3]} raycast={ekki}><torusGeometry args={[1.24, 0.045, 10, 80]} /></mesh>
    <Veggur /><group rotation-y={simi ? 0.5 : 0.62}><Gluggi stadur={[0, 3.15, -2.42]} /></group>
    <group position={[SKAL[0] - 0.1, 0, SKAL[2] - 0.12]}><mesh geometry={BORD} material={e.vidur} raycast={ekki} /></group>
    <group position={SKAL}><mesh geometry={SKALF} material={e.skal} raycast={ekki} /><mesh material={e.grautur} position={[0, 0.2, 0]} scale={[1, 0.3, 1]} raycast={ekki}><sphereGeometry args={[0.262, 28, 14]} /></mesh></group>
    <Kisa stadur={simi ? [1.45, 0, 0.55] : [1.72, 0, 0.55]} /><Bolti /><Snjor /><Merkin /><Saltid salt={salt} svif={svif} onSkvetta={onSkvetta} />
  </>
}
