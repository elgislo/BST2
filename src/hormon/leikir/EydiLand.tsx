import { useEffect, useMemo, useRef, type ReactNode } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { HR } from '../../svid/hradi'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { atburdurNuna, utlit, type Leikstada } from './eydi-heimur'
import { hluti, lokid, type Hvad } from './eydi-likan'

const SIMI = matchMedia('(max-width: 760px)').matches
export const ROLEGT = matchMedia('(prefers-reduced-motion: reduce)').matches
/** Myndavélin horfir alltaf í sömu átt og eltir garpinn til hliðar. Þá má festa linsuna framan á hana. */
const STEFNA = new THREE.Vector3(0.04, 0.17, 1).normalize(), SNUN = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(STEFNA, new THREE.Vector3(), new THREE.Vector3(0, 1, 0)))
const HAEGRI = new THREE.Vector3(1, 0, 0).applyQuaternion(SNUN), UPPA = new THREE.Vector3(0, 1, 0).applyQuaternion(SNUN)
export const TAN2 = 2 * Math.tan((16 * Math.PI) / 180)

export function Myndavel({ L }: { L: Leikstada }) {
  const { camera, size } = useThree(), v = useRef({ x: 0, y: 0, d: 0, t: 0 }), m = useMemo(() => new THREE.Vector3(), [])
  useFrame(() => {
    const u = utlit(size.width, size.height), g = L.garpur, s = v.current, dt = Math.min(HR.raun, 0.05), lok = lokid(L.F) ? mjuk(0.2, 1.8, L.lokT) : 0
    s.t += dt; const k = s.d ? 1 - Math.exp(-dt * 4) : 1, d = size.height / (u.gp * TAN2)
    s.x += (g.x - s.x) * k; s.y += (g.y - s.y) * k; s.d += (d * (1 - 0.12 * lok) - s.d) * k
    const px = (s.d * TAN2) / size.height, hr = ROLEGT ? 0 : L.hristir * 0.04
    m.set(s.x, s.y, 0).addScaledVector(STEFNA, s.d).addScaledVector(HAEGRI, (size.width / 2 - u.gx) * px + hr * Math.sin(s.t * 47)).addScaledVector(UPPA, (u.gy - size.height / 2) * px + hr * Math.cos(s.t * 53))
    camera.position.copy(m); camera.quaternion.copy(SNUN); camera.updateMatrixWorld(); L.hristir = Math.max(0, L.hristir - dt * 2.4)
  }, -1)
  return null
}

const HIMNAR = [['#3f9be0', '#a9d8ee', '#ffeccb'], ['#4aa0dc', '#cfe3dc', '#ffe3a8'], ['#4a3f8f', '#e0708a', '#ffb060']].map((h) => h.map((c) => new THREE.Color(c))), RYK = new THREE.Color('#c98a4a')
const DAGSOL = new THREE.Color('#fff2d8'), KVOLD = new THREE.Color('#ff9a5a')
function Himinn({ L }: { L: Leikstada }) {
  const { scene, camera } = useThree(), kula = useRef<THREE.Mesh>(null), sol = useRef<THREE.DirectionalLight>(null), hem = useRef<THREE.HemisphereLight>(null), mark = useMemo(() => new THREE.Object3D(), [])
  const u = useMemo(() => ({ a: { value: new THREE.Color() }, b: { value: new THREE.Color() }, c: { value: new THREE.Color() }, t: { value: 0 }, st: { value: 0 }, s: { value: new THREE.Vector2() }, kv: { value: 0 } }), [])
  const m = useMemo(() => new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: u,
    vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform vec3 a,b,c;uniform float t,st,kv;uniform vec2 s;varying vec3 p;
      float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);} float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);} float fb(vec2 q){return .5*n(q)+.25*n(q*2.1)+.13*n(q*4.3)+.07*n(q*8.7);}
      void main(){float y=p.y+.17; vec3 k=mix(c,b,smoothstep(.0,.16,y)); k=mix(k,a,smoothstep(.1,.42,y));
        float sk=fb(vec2(p.x*5.+t*.006,y*26.)); k=mix(k,mix(c,vec3(1.),.5),smoothstep(.52,.8,sk)*.55*smoothstep(.04,.16,y)*(1.-st));
        float d=length((p.xy-s)*vec2(1.,1.)); vec3 sl=mix(vec3(1.,.93,.75),vec3(1.,.55,.28),kv); k+=(1.-.8*st)*(sl*.55*exp(-d*7.)+sl*2.2*smoothstep(.046,.04,d)*(1.-.35*kv));
        gl_FragColor=vec4(mix(k,vec3(.62,.36,.16),st*.8),1.);}` }), [u])
  const toka = useMemo(() => new THREE.Fog('#ffe3b0', 14, 62), [])
  useEffect(() => { scene.fog = toka; return () => { scene.fog = null } }, [scene, toka])
  useFrame((_, dt) => {
    const F = L.F, f = hluti(F) * 2, i = Math.min(1, Math.floor(f)), kv = mjuk(0.55, 1, f / 2); L.stormur += ((atburdurNuna(F) === 'stormur' && !lokid(F) ? 1 : 0) - L.stormur) * Math.min(1, dt * 1.4); const s = L.stormur
    ;[u.a, u.b, u.c].forEach((q, j) => q.value.copy(HIMNAR[i][j]).lerp(HIMNAR[i + 1][j], f - i))
    u.t.value += dt * (1 + 8 * s); u.st.value = s; u.kv.value = kv; u.s.value.set(-0.12 + 0.3 * hluti(F), 0.16 - 0.275 * mjuk(0.3, 1, hluti(F))); kula.current?.position.copy(camera.position)
    toka.color.copy(u.c.value).lerp(u.b.value, 0.35).lerp(RYK, s); const fj = camera.position.distanceTo(L.garpur); toka.near = fj + 3 - 3.4 * s; toka.far = fj + 36 - 18 * s
    if (sol.current) { sol.current.color.copy(DAGSOL).lerp(KVOLD, kv); sol.current.intensity = (2.7 - 0.5 * kv) * (1 - 0.55 * s); sol.current.position.set(L.garpur.x - 4 + 9 * hluti(F), L.garpur.y + 11 - 6.5 * kv, 7); mark.position.copy(L.garpur) }
    if (hem.current) { hem.current.intensity = 0.95 - 0.25 * kv; hem.current.color.copy(u.b.value).lerp(DAGSOL, 0.4) }
  })
  return <><mesh ref={kula} material={m} renderOrder={-10} frustumCulled={false}><sphereGeometry args={[150, 48, 32]} /></mesh><hemisphereLight ref={hem} args={['#cfe6ff', '#c98a4a', 1]} /><primitive object={mark} />
    <directionalLight ref={sol} target={mark} castShadow shadow-mapSize={SIMI ? [1024, 1024] : [2048, 2048]} shadow-bias={-0.0006} shadow-normalBias={0.03} shadow-camera-left={-8} shadow-camera-right={8} shadow-camera-top={7} shadow-camera-bottom={-7} shadow-camera-near={0.5} shadow-camera-far={34} /></>
}

/** Sandurinn: gárur eftir vindinn, gullnir toppar og dekkri hlé. Reiknað í hverjum punkti svo hann verði ekki kornóttur. */
const sandefni = () => {
  const m = new THREE.MeshStandardMaterial({ roughness: 0.95, envMapIntensity: 0.25 })
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP,vN2;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=position;vN2=normal;')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vP,vN2;float hs(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);} float ns(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
      float gara(vec2 q){float w=ns(q*.55)*3.2+ns(q*1.9)*.8;return .5+.5*sin(q.x*9.+q.y*15.+w*2.6);}`).replace('#include <color_fragment>', `
      float hz=length(vViewPosition),nr=1.-smoothstep(12.,30.,hz),g1=gara(vP.xz),n1=ns(vP.xz*.7),n2=ns(vP.xz*38.);
      vec3 k=mix(vec3(.66,.34,.13),vec3(.93,.6,.27),smoothstep(-.4,1.7,vP.y+n1*.8));k=mix(k,vec3(.52,.24,.1),smoothstep(.93,.72,vN2.y)*.55);
      k*=1.+nr*((g1-.5)*.16+(n2-.5)*.1);diffuseColor.rgb=k;`).replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      {float nr2=1.-smoothstep(9.,26.,length(vViewPosition));vec2 e=vec2(.03,0.);float a=gara(vP.xz),dx=gara(vP.xz+e.xy)-a,dz=gara(vP.xz+e.yx)-a;normal=normalize(normal-(viewMatrix*vec4(dx,0.,dz,0.)).xyz*.55*nr2);}`)
  }
  return m
}
function Sandur({ L }: { L: Leikstada }) {
  const efni = useMemo(sandefni, []), g = useMemo(() => {
    const K = L.K, b = K.endir + 44, g = new THREE.PlaneGeometry(b, 44, Math.round(b * (SIMI ? 3 : 5)), SIMI ? 120 : 170); g.rotateX(-Math.PI / 2); g.translate(b / 2 - 22, 0, 0); const p = g.attributes.position
    // Þéttara net næst stígnum og gisnara fjærst.
    for (let i = 0; i < p.count; i++) { const u = (p.getZ(i) + 22) / 44, z = -36 + 43 * u ** 0.62; p.setZ(i, z); p.setY(i, K.haed(p.getX(i), z)) }
    g.computeVertexNormals(); return g }, [L])
  return <mesh geometry={g} material={efni} receiveShadow castShadow />
}
/** Klettar og sandöldur í hitamóðunni á bak við. */
function Fjarski({ L }: { L: Leikstada }) {
  const r = useRef<THREE.Group>(null), g = useMemo(() => [0, 1].map((f) => { const g = new THREE.PlaneGeometry(170, 12, 420, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) > 0) { const x = p.getX(i); let y = f ? 0.4 : 0; if (f) { const q = Math.sin(x * 0.13 + 1) + 0.6 * Math.sin(x * 0.31); y += 3.4 * mjuk(0.55, 0.8, q) + 1.7 * mjuk(0.95, 1.1, q) + 0.1 * Math.sin(x * 2.1) } else y += 1.2 * Math.abs(Math.sin(x * 0.11)) ** 1.4 + 0.7 * Math.abs(Math.sin(x * 0.19 + 2)); p.setY(i, y) } g.computeVertexNormals(); return g }), [])
  useFrame(() => { r.current?.position.set(L.garpur.x, 0, 0); r.current?.children.forEach((c, i) => { c.position.x = -L.garpur.x * (i ? 0.12 : 0.3) }) })
  return <group ref={r}>{[1, 0].map((f) => <mesh key={f} geometry={g[f]} position={[0, 0.9, f ? -54 : -40]}><meshStandardMaterial color={f ? '#b46a48' : '#d99a5c'} roughness={1} envMapIntensity={0.1} /></mesh>)}</group>
}

const blettur = () => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d')!, g = x.createRadialGradient(64, 64, 4, 64, 64, 62); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(0.45, 'rgba(255,255,255,.4)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c) }
/** Sandur í vindi, sviti af enninu og ryk undan fótunum. */
function Agnir({ L }: { L: Leikstada }) {
  const N = 260, S = 26, t = useMemo(blettur, []), g = useMemo(() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3)); return g }, []), sky = useRef<THREE.InstancedMesh>(null), sviti = useRef<THREE.InstancedMesh>(null), ryk = useRef<THREE.InstancedMesh>(null), T = useRef({ t: 0, n: 0, i: 0, j: 0, r: 0 }), o = useMemo(() => new THREE.Object3D(), []), A = useMemo(() => Array.from({ length: S * 2 }, () => ({ p: new THREE.Vector3(), v: new THREE.Vector3(), a: 9 })), []), efni = useRef<THREE.MeshBasicMaterial>(null)
  useFrame(({ camera }, dt0) => {
    const dt = Math.min(dt0, 0.05), q = T.current, s = L.stormur, c = L.garpur, p = g.attributes.position, m = (x: number, b: number) => ((x % b) + b) % b - b / 2; q.t += dt
    for (let i = 0; i < N; i++) { if (slembi(i, 9) > 0.1 + 0.9 * s) { p.setXYZ(i, 0, -99, 0); continue } const v = 0.7 + slembi(i, 4); p.setXYZ(i, c.x + m(slembi(i, 1) * 14 - q.t * v * (0.7 + 6 * s) - c.x, 14), c.y + 1 + m(slembi(i, 2) * 4 + 0.15 * Math.sin(q.t * v * 3 + i), 4), (slembi(i, 3) - 0.4) * 5) }
    p.needsUpdate = true
    for (let i = 0; i < 24; i++) { const x = m(slembi(i, 5) * 18 - q.t * (3 + 3 * slembi(i, 6)), 18); o.position.set(c.x + x, c.y + 0.3 + slembi(i, 7) * 2.4, 1 + slembi(i, 8) * 1.2); o.quaternion.copy(camera.quaternion); o.scale.set((1.4 + slembi(i, 2)) * 1.6, 0.8 + slembi(i, 3) * 0.7, 1); o.updateMatrix(); sky.current!.setMatrixAt(i, o.matrix) }
    sky.current!.instanceMatrix.needsUpdate = true; if (efni.current) efni.current.opacity = 0.42 * s; sky.current!.visible = s > 0.01
    const F = L.F, a = atburdurNuna(F), gengur = F.fasi === 'ganga' && !(a === 'vin' || a === 'bill' || a === 'supa' || a === 'hnetur')
    if (dt > 0 && gengur && (q.n -= dt) < 0) { q.n = a === 'brekka' ? 0.09 : 0.42; const d = A[q.i++ % S]; d.a = 0; d.p.copy(L.hofud); d.p.y -= 0.12; d.p.x -= 0.04; d.p.z += 0.13; d.v.set(-0.35 - Math.random() * 0.5, 0.5 + Math.random() * 0.5, 0.25) }
    if (dt > 0 && gengur && (q.r -= dt) < 0) { q.r = 0.17; const d = A[S + (q.j++ % S)]; d.a = 0; d.p.set(c.x - 0.1 - (q.j % 2) * 1.5, c.y + 0.03, 0.05); d.v.set(-0.25, 0.14, 0.05) }
    for (let i = 0; i < S; i++) { const d = A[i], e = A[S + i]; d.a += dt; d.p.addScaledVector(d.v, dt); d.v.y -= dt * 2.6; o.position.copy(d.p); o.rotation.set(0, 0, 0); o.scale.setScalar(d.a < 0.7 ? 0.021 : 0); o.updateMatrix(); sviti.current!.setMatrixAt(i, o.matrix); e.a += dt; e.p.addScaledVector(e.v, dt); o.position.copy(e.p); o.quaternion.copy(camera.quaternion); o.scale.setScalar(e.a < 0.8 ? 0.06 + 0.16 * e.a : 0); o.updateMatrix(); ryk.current!.setMatrixAt(i, o.matrix) }
    sviti.current!.instanceMatrix.needsUpdate = ryk.current!.instanceMatrix.needsUpdate = true
  })
  return <><points geometry={g} frustumCulled={false} renderOrder={6}><pointsMaterial map={t} color="#ffd9a0" size={0.07} transparent depthWrite={false} opacity={0.9} fog={false} /></points>
    <instancedMesh ref={sky} args={[undefined, undefined, 24]} frustumCulled={false} renderOrder={7}><planeGeometry args={[2, 2]} /><meshBasicMaterial ref={efni} map={t} color="#dca566" transparent depthWrite={false} fog={false} /></instancedMesh>
    <instancedMesh ref={sviti} args={[undefined, undefined, S]} frustumCulled={false}><sphereGeometry args={[1, 10, 8]} /><meshPhysicalMaterial color="#bfe9ff" roughness={0.1} clearcoat={1} emissive="#6ac0ff" emissiveIntensity={0.4} /></instancedMesh>
    <instancedMesh ref={ryk} args={[undefined, undefined, S]} frustumCulled={false} renderOrder={5}><planeGeometry args={[2, 2]} /><meshBasicMaterial map={t} color="#f0c48a" transparent opacity={0.3} depthWrite={false} /></instancedMesh></>
}

type P3 = [number, number, number]
const M = ({ l, r = 0.8, g, gs = 0.3, m = 0 }: { l: string; r?: number; g?: string; gs?: number; m?: number }) => <meshStandardMaterial color={l} roughness={r} metalness={m} emissive={g ?? '#000'} emissiveIntensity={g ? gs : 0} envMapIntensity={0.45} side={THREE.DoubleSide} />
function Palmi({ s = 1, h = 0 }: { s?: number; h?: number }) {
  const r = useRef<THREE.Group>(null), t = useRef(h * 5), stofn = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.12, 0.8, 0), new THREE.Vector3(0.38, 1.65, 0)]), 20, 0.075, 12), []), blad = useMemo(() => { const g = new THREE.PlaneGeometry(1.05, 0.3, 16, 4); g.translate(0.52, 0, 0); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), u = x / 1.05, y = p.getY(i); p.setXYZ(i, x, 0.22 * Math.sin(u * 2.2) - 0.75 * u * u - Math.abs(y) * 0.5, y * Math.sin(Math.min(1, u * 1.25 + 0.12) * Math.PI) ** 0.7 * (0.75 + 0.25 * Math.cos(x * 60))) } g.computeVertexNormals(); return g }, [])
  useFrame((_, dt) => { t.current += dt; if (r.current) r.current.rotation.z = 0.04 * Math.sin(t.current * 1.4) })
  return <group scale={s} rotation={[0, h, 0]}><mesh geometry={stofn} castShadow><M l="#9a6a3c" /></mesh><group ref={r} position={[0.38, 1.62, 0]}>{Array.from({ length: 9 }, (_, i) => <mesh key={i} geometry={blad} rotation={[0, (i / 9) * 6.283, (i % 2) * 0.35]} castShadow><M l={i % 2 ? '#4d9a3c' : '#6fb545'} r={0.6} g="#2a5a14" gs={0.25} /></mesh>)}{[0, 2, 4].map((i) => <mesh key={i} position={[Math.cos(i) * 0.1, -0.09, Math.sin(i) * 0.1]} castShadow><sphereGeometry args={[0.065, 16, 12]} /><M l="#6b3f1e" r={0.6} /></mesh>)}</group></group>
}
function Vin() {
  const u = useMemo(() => ({ t: { value: 0 } }), []), m = useMemo(() => new THREE.ShaderMaterial({ uniforms: u, transparent: true, vertexShader: 'varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform float t;varying vec2 q;void main(){float r=length(q);float b=sin(q.x*11.+t*1.6+sin(q.y*8.+t)*1.5)*sin(q.y*13.-t*1.2);vec3 k=mix(vec3(.05,.42,.62),vec3(.14,.75,.8),smoothstep(.55,1.,r));k+=vec3(.75,.95,1.)*smoothstep(.72,.96,b)*.55;gl_FragColor=vec4(k,smoothstep(1.,.95,r));}' }), [u])
  useFrame((_, dt) => { u.t.value += dt })
  return <group position={[0.25, 0, 0]}><mesh position={[0, 0.025, 0.25]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.25, 0.8, 1]} material={m}><circleGeometry args={[1, 48]} /></mesh><mesh position={[0, 0.012, 0.25]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.42, 0.95, 1]} receiveShadow><circleGeometry args={[1, 48]} /><M l="#8aa648" /></mesh>
    <group position={[-1.15, 0, -0.55]}><Palmi s={1.15} h={2.7} /></group><group position={[1.1, 0, -0.4]}><Palmi s={1.35} h={0.5} /></group><group position={[0.35, 0, -0.95]}><Palmi s={0.95} h={-0.9} /></group>
    {Array.from({ length: 16 }, (_, i) => { const a = 2.6 + (i / 16) * 4.2; return <mesh key={i} position={[Math.cos(a) * 1.32, 0.12, 0.25 + Math.sin(a) * 0.85]} rotation={[0, i, 0.15 * Math.sin(i * 3)]}><coneGeometry args={[0.05, 0.3 + 0.12 * slembi(i), 5]} /><M l={i % 3 ? '#5da23c' : '#86c04c'} /></mesh> })}
    <group position={[0.1, 0.09, 0.35]}><mesh castShadow><sphereGeometry args={[0.11, 20, 14]} /><M l="#ffd23c" r={0.5} g="#c98a00" /></mesh><mesh position={[0.08, 0.11, 0]}><sphereGeometry args={[0.07, 18, 12]} /><M l="#ffd23c" r={0.5} g="#c98a00" /></mesh><mesh position={[0.15, 0.1, 0]} scale={[1.3, 0.5, 0.9]}><sphereGeometry args={[0.03, 12, 8]} /><M l="#ff7a2c" /></mesh></group></group>
}
const spjald = (t: string, b: number, h: number, bg: string, fg: string, st = 84) => { const c = document.createElement('canvas'); c.width = b; c.height = h; const x = c.getContext('2d')!; x.fillStyle = bg; x.fillRect(0, 0, b, h); x.fillStyle = fg; x.font = `800 ${st}px Poppins, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, b / 2, h / 2 + 4); const m = new THREE.CanvasTexture(c); m.colorSpace = THREE.SRGBColorSpace; m.anisotropy = 4; return m }
function Bill() {
  const t = useMemo(() => spjald('BLÓÐBANKINN', 760, 110, '#fff6f0', '#d0202c'), []), dropi = useMemo(() => { const s = new THREE.Shape(); s.moveTo(0, 0.27); s.bezierCurveTo(0.05, 0.12, 0.17, 0.02, 0.17, -0.09); s.absarc(0, -0.09, 0.17, 0, Math.PI, true); s.bezierCurveTo(-0.17, 0.02, -0.05, 0.12, 0, 0.27); return new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, curveSegments: 20 }) }, [])
  return <group position={[0.55, 0, -0.35]} rotation={[0, -0.12, 0]}><mesh position={[0, 0.78, 0]} castShadow><boxGeometry args={[2.5, 1.05, 0.95]} /><M l="#fff6f0" r={0.45} /></mesh><mesh position={[1.42, 0.62, 0]} castShadow><boxGeometry args={[0.5, 0.72, 0.9]} /><M l="#fff6f0" r={0.45} /></mesh><mesh position={[1.45, 0.82, 0]} rotation={[0, 0, 0]}><boxGeometry args={[0.46, 0.3, 0.92]} /><M l="#2a4a66" r={0.15} /></mesh>
    <mesh position={[0.1, 0.42, 0.005]}><boxGeometry args={[3.05, 0.14, 0.97]} /><M l="#d0202c" r={0.45} /></mesh><mesh position={[0.35, 1.13, 0.482]}><planeGeometry args={[1.7, 0.246]} /><meshStandardMaterial map={t} roughness={0.6} /></mesh><mesh geometry={dropi} position={[-0.88, 0.95, 0.48]}><M l="#e0202c" r={0.25} g="#a00010" gs={0.4} /></mesh>{[0.05, 0.6].map((x) => <mesh key={x} position={[x, 0.76, 0.481]}><planeGeometry args={[0.42, 0.28]} /><M l="#2a4a66" r={0.15} /></mesh>)}
    {[-0.75, 1.25].map((x) => [0.42, -0.42].map((z) => <mesh key={`${x}${z}`} position={[x, 0.24, z]} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.24, 0.24, 0.16, 28]} /><M l="#2a2024" /></mesh>))}{[-0.75, 1.25].map((x) => <mesh key={x} position={[x, 0.24, 0.51]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.11, 0.11, 0.02, 20]} /><M l="#d8d2cc" r={0.3} /></mesh>)}
    <mesh position={[-0.88, 1.22, 0.7]} rotation={[0.35, 0, 0]} castShadow><boxGeometry args={[0.72, 0.025, 0.5]} /><M l="#e8463f" /></mesh></group>
}
function Reykur({ p }: { p: P3 }) { const r = useRef<THREE.Group>(null), t = useMemo(blettur, []), T = useRef(0); useFrame(({ camera }, dt) => { T.current += dt; r.current?.children.forEach((c, i) => { const u = (T.current * 0.35 + i / 5) % 1; c.position.set(0.1 * Math.sin(u * 6 + i), u * 1.1, 0); c.scale.setScalar(0.1 + 0.3 * u); c.quaternion.copy(camera.quaternion); ((c as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = 0.4 * Math.sin(u * Math.PI) }) }); return <group ref={r} position={p}>{[0, 1, 2, 3, 4].map((i) => <mesh key={i}><planeGeometry args={[1, 1]} /><meshBasicMaterial map={t} color="#fff" transparent depthWrite={false} /></mesh>)}</group> }
function Tjald() {
  const g = useMemo(() => { const g = new THREE.ConeGeometry(1.35, 1.0, 8, 6, true), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = (p.getY(i) + 0.5), k = 1 - 0.32 * Math.sin(y * Math.PI); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k) } g.computeVertexNormals(); return g }, []), rend = useMemo(() => { const c = document.createElement('canvas'); c.width = 512; c.height = 8; const x = c.getContext('2d')!; for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? '#f6e3bc' : '#c4412e'; x.fillRect(i * 32, 0, 32, 8) } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t }, []), sk = useMemo(() => spjald('SÚPA', 300, 120, '#5a3418', '#ffe3a0', 88), [])
  return <group position={[0.35, 0, -0.35]}><mesh geometry={g} position={[0, 1.5, 0]} castShadow><meshStandardMaterial map={rend} side={THREE.DoubleSide} roughness={0.9} envMapIntensity={0.3} /></mesh>{Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * 6.283 + 0; return <mesh key={i} position={[Math.sin(a) * 1.3, 0.5, Math.cos(a) * 1.3]} castShadow><cylinderGeometry args={[0.028, 0.028, 1.05, 8]} /><M l="#7a4a24" /></mesh> })}
    <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><circleGeometry args={[1.15, 32]} /><M l="#a83a34" /></mesh><mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[0.85, 0.95, 32]} /><M l="#ffc94a" /></mesh>
    <mesh position={[-0.1, 0.46, 0.35]} castShadow><sphereGeometry args={[0.36, 30, 20, 0, 6.29, 0.85, 2.3]} /><M l="#2e2a30" r={0.4} m={0.4} /></mesh><mesh position={[-0.1, 0.68, 0.35]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.27, 28]} /><M l="#e08a2c" g="#c05a08" gs={0.6} /></mesh><mesh position={[-0.1, 0.09, 0.35]}><coneGeometry args={[0.2, 0.26, 9]} /><meshBasicMaterial color={[2.2, 0.9, 0.2]} toneMapped={false} /></mesh><Reykur p={[-0.1, 0.75, 0.35]} />
    <group position={[-1.25, 0, 0.85]}><mesh position={[0, 0.35, 0]}><cylinderGeometry args={[0.025, 0.025, 0.7, 8]} /><M l="#7a4a24" /></mesh><mesh position={[0, 0.68, 0.03]} rotation={[0, 0, 0.05]} castShadow><boxGeometry args={[0.62, 0.26, 0.03]} /><meshStandardMaterial map={sk} roughness={0.8} /></mesh></group></group>
}
function Sjalfsali() {
  const t = useMemo(() => spjald('SALTHNETUR', 520, 110, '#b81e24', '#ffe9b0', 60), [])
  return <group position={[0.35, 0, 0.25]} rotation={[0, -0.25, 0.05]}><mesh position={[0, 0.72, 0]} castShadow><boxGeometry args={[0.84, 1.5, 0.6]} /><M l="#e8343a" r={0.35} /></mesh><mesh position={[0, 1.3, 0.305]}><planeGeometry args={[0.76, 0.16]} /><meshStandardMaterial map={t} emissiveMap={t} emissive="#fff" emissiveIntensity={0.5} /></mesh><mesh position={[-0.09, 0.8, 0.303]}><planeGeometry args={[0.52, 0.76]} /><meshStandardMaterial color="#fff3cf" emissive="#ffe6a0" emissiveIntensity={0.55} /></mesh>
    {Array.from({ length: 12 }, (_, i) => <mesh key={i} position={[-0.27 + (i % 3) * 0.18, 1.06 - Math.floor(i / 3) * 0.18, 0.33]}><boxGeometry args={[0.11, 0.13, 0.05]} /><M l={['#e8463f', '#2f9fb0', '#ffb52e'][(i + Math.floor(i / 3)) % 3]} /></mesh>)}<mesh position={[0.29, 0.95, 0.31]}><boxGeometry args={[0.12, 0.2, 0.03]} /><M l="#3a2024" /></mesh><mesh position={[-0.05, 0.22, 0.303]}><planeGeometry args={[0.58, 0.17]} /><M l="#3a1014" /></mesh></group>
}
function Kaktus({ s = 1, h = 0 }: { s?: number; h?: number }) { return <group scale={s} rotation={[0, h, 0]}><mesh position={[0, 0.55, 0]} castShadow><capsuleGeometry args={[0.13, 0.9, 10, 9]} /><M l="#4f8f4a" r={0.7} /></mesh>{[[1, 0.62, 0.36], [-1, 0.48, 0.28]].map(([c, y, l]) => <group key={c} position={[c * 0.12, y, 0]}><mesh position={[c * 0.11, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow><capsuleGeometry args={[0.075, 0.16, 8, 9]} /><M l="#4f8f4a" r={0.7} /></mesh><mesh position={[c * 0.22, l / 2, 0]} castShadow><capsuleGeometry args={[0.075, l, 8, 9]} /><M l="#58994f" r={0.7} /></mesh></group>)}<mesh position={[0.03, 1.15, 0.04]}><icosahedronGeometry args={[0.06, 1]} /><M l="#ff6a9a" g="#c02060" /></mesh></group> }
/** Þorpið við sólsetur. */
function Thorp() {
  const t = useMemo(() => spjald('MARK', 420, 110, '#e8463f', '#fff6e0', 92), [])
  return <group>{([[1.4, -2.2, 0.9, 1], [3.1, -2.8, 1.15, 0], [4.9, -2.1, 0.85, 1], [2.2, -4.4, 1.5, 0]] as [number, number, number, number][]).map(([x, z, s, k], i) => <group key={i} position={[x, 0, z]} scale={s}><mesh position={[0, 0.55, 0]} castShadow><boxGeometry args={[1.25, 1.1, 1.05]} /><M l={i % 2 ? '#f3ddb6' : '#fbeed3'} /></mesh>{k ? <mesh position={[0, 1.1, 0]} castShadow><sphereGeometry args={[0.52, 30, 16, 0, 6.29, 0, 1.57]} /><M l="#2f9fb0" r={0.45} /></mesh> : <mesh position={[0, 1.16, 0]} castShadow><boxGeometry args={[1.36, 0.14, 1.16]} /><M l="#e6c48e" /></mesh>}<mesh position={[-0.2, 0.36, 0.535]}><planeGeometry args={[0.32, 0.72]} /><M l="#6b3a20" /></mesh><mesh position={[0.3, 0.68, 0.535]}><planeGeometry args={[0.24, 0.28]} /><M l="#ffd27a" g="#ffb03a" gs={1.2} /></mesh></group>)}
    <group position={[0.75, 0, 0]}>{[-0.76, 0.76].map((x) => <mesh key={x} position={[x, 0.95, -0.7]} castShadow><cylinderGeometry args={[0.04, 0.05, 1.9, 12]} /><M l="#fff6e0" /></mesh>)}<mesh position={[0, 1.68, -0.64]}><planeGeometry args={[1.56, 0.41]} /><meshStandardMaterial map={t} side={THREE.DoubleSide} roughness={0.8} /></mesh></group><group position={[-0.6, 0, -1.9]}><Palmi s={1.3} h={0.4} /></group><group position={[6, 0, -1.6]}><Palmi s={1.2} h={2.4} /></group></group>
}
const HLUTIR: Partial<Record<Hvad, () => ReactNode>> = { vin: () => <Vin />, bill: () => <Bill />, supa: () => <Tjald />, hnetur: () => <Sjalfsali /> }
/** Mús sem hoppar fram úr. Sumar eyðimerkurmýs fá nóg vatn úr matnum. */
function Mus({ L, x0 }: { L: Leikstada; x0: number }) {
  const r = useRef<THREE.Group>(null), s = useRef({ x: x0, t: 0, af: false }).current
  useFrame((_, dt) => { const g = r.current; if (!g) return; if (L.garpur.x > x0 - 1.7) s.af = true; if (s.af) { s.t += dt; s.x += dt * 1.9 * Math.max(0, Math.sin(s.t * 9)) } const h = s.af ? Math.max(0, Math.sin(s.t * 9)) * 0.28 : 0; g.position.set(s.x, L.K.haed(s.x, 0.62) + h, 0.62); g.rotation.set(0, 1.35, 0); g.visible = s.x < x0 + 16 })
  const m = '#e9c08a'; return <group ref={r} scale={1.15}><mesh position={[0, 0.09, 0]} scale={[0.07, 0.075, 0.1]} castShadow><sphereGeometry args={[1, 18, 14]} /><M l={m} /></mesh><mesh position={[0, 0.15, 0.09]} scale={[0.052, 0.05, 0.065]}><sphereGeometry args={[1, 18, 14]} /><M l={m} /></mesh>{[-1, 1].map((c) => <group key={c}><mesh position={[c * 0.035, 0.22, 0.07]} scale={[0.03, 0.055, 0.012]}><sphereGeometry args={[1, 14, 10]} /><M l="#ffb79a" /></mesh><mesh position={[c * 0.04, 0.165, 0.125]}><sphereGeometry args={[0.012, 10, 8]} /><M l="#140a0a" r={0.2} /></mesh><mesh position={[c * 0.04, 0.02, 0.02]} scale={[0.02, 0.014, 0.07]}><sphereGeometry args={[1, 10, 8]} /><M l={m} /></mesh></group>)}<mesh position={[0, 0.1, -0.19]} rotation={[1.9, 0, 0]}><cylinderGeometry args={[0.006, 0.012, 0.24, 8]} /><M l={m} /></mesh></group>
}
export function Eydisvid({ L }: { L: Leikstada }) {
  const K = L.K, kakt = useMemo(() => Array.from({ length: 30 }, (_, i) => ({ x: -9 + i * ((K.endir + 20) / 30) + slembi(i, 2) * 1.6, z: i % 4 === 3 ? 1.5 + slembi(i) * 0.5 : -2.6 - slembi(i, 1) * 6, s: 0.6 + slembi(i, 3) * 0.6 })).filter((k) => K.stadir.every((s) => s.hvad === 'stormur' || Math.abs(s.x + 0.9 - k.x) > 2.9) && Math.abs(K.endir + 2.5 - k.x) > 4.5), [K])
  return <><Himinn L={L} /><Sandur L={L} /><Fjarski L={L} /><Agnir L={L} />
    {K.stadir.map((s, i) => { const H = HLUTIR[s.hvad]; return H ? <group key={i} position={[s.x + 0.9, K.haed(s.x + 0.9, -1.6) - 0.02, -1.6]}>{H()}</group> : null })}
    {kakt.map((k, i) => <group key={i} position={[k.x, K.haed(k.x, k.z) - 0.05, k.z]}><Kaktus s={k.z > 0 ? k.s * 0.5 : k.s} h={i * 1.3} /></group>)}
    <group position={[K.endir + 0.6, K.haed(K.endir + 1, 0) - 0.03, 0]}><Thorp /></group><Mus L={L} x0={9} /><Mus L={L} x0={K.endir * 0.62} /></>
}
