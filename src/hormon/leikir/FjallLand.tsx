import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { HR } from '../../svid/hradi'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { BUDASTADIR, land, stadur, STIGUR, TINDUR, utlit, type Leikstada } from './fjall-leid'
import { BUDIR, dagur, LOKADAGUR, lokid } from './fjall-likan'

const SIMI = matchMedia('(max-width: 760px)').matches
export const ROLEGT = matchMedia('(prefers-reduced-motion: reduce)').matches
/** Myndavélin horfir alltaf í sömu átt og færist aðeins til hliðar, upp og aftur. Þá má festa linsuna með mergnum framan á hana. */
const STEFNA = new THREE.Vector3(0.16, 0.24, 1).normalize()
const SNUN = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(STEFNA, new THREE.Vector3(), new THREE.Vector3(0, 1, 0)))
const HAEGRI = new THREE.Vector3(1, 0, 0).applyQuaternion(SNUN), UPPA = new THREE.Vector3(0, 1, 0).applyQuaternion(SNUN)
export const TAN2 = 2 * Math.tan((16 * Math.PI) / 180)

export function Myndavel({ L }: { L: Leikstada }) {
  const { camera, size } = useThree(), v = useRef({ x: 0, y: 0, z: 0, d: 0, byrjun: 0 }), m = useMemo(() => new THREE.Vector3(), [])
  useFrame(() => {
    const u = utlit(size.width, size.height), g = L.garpur, F = L.F, s = v.current, dt = Math.min(HR.raun, 0.05), sigur = F.fasi === 'sigur'
    s.byrjun += dt
    // Fyrst sést tindurinn með fánanum og svo rennur myndin niður að garpinum. Í lokin er farið aftar.
    const inn = ROLEGT ? 1 : mjuk(0.5, 2.3, s.byrjun), lok = lokid(F) ? mjuk(0.4, 3.4, L.lokT) : 0, vitt = sigur ? 1 + 0.6 * lok : F.fasi === 'sirop' ? 1 + 0.3 * lok : 1
    const tx = g.x * (u.simi ? 0.82 : 0.6), ty = g.y + (u.simi ? 0.25 : 0.45) + (1 - inn) * (TINDUR - g.y - 0.6), tz = g.z + (1 - inn) * (-0.4 - g.z)
    const k = s.d ? 1 - Math.exp(-dt * (F.fasi === 'rennur' || lok ? 5 : 3)) : 1
    s.x += (tx - s.x) * k; s.y += (ty - s.y) * k; s.z += (tz - s.z) * k; s.d += ((size.height / (u.gp * TAN2)) * vitt - s.d) * k
    const px = (s.d * TAN2) / size.height, hr = ROLEGT ? 0 : L.hristir * 0.05, gy = u.gy + (u.my - u.gy) * (sigur ? lok : 0)
    m.set(s.x, s.y, s.z).addScaledVector(STEFNA, s.d).addScaledVector(HAEGRI, (size.width / 2 - u.gx) * px + hr * Math.sin(s.byrjun * 47)).addScaledVector(UPPA, (gy - size.height / 2) * px + hr * Math.cos(s.byrjun * 53))
    camera.position.copy(m); camera.quaternion.copy(SNUN); camera.updateMatrixWorld()
    L.hristir = Math.max(0, L.hristir - dt * 2.4)
  }, -1)
  return null
}

const HIMNAR = [['#241f52', '#8d5a94', '#ffb08a'], ['#234a8c', '#7fa9dc', '#ffe0c4'], ['#2a4c86', '#93b4dc', '#f4e7dc'], ['#3a4152', '#6c7688', '#a5aab4']].map((h) => h.map((c) => new THREE.Color(c)))
const HVITT = new THREE.Color('#ffffff'), KVOLD = new THREE.Color('#ffb27a'), DAGSOL = new THREE.Color('#fff0dc')
/** Himinn, sól, þoka og birta fylgja dögunum. Undir lokin dregur upp óveður. */
function Himinn({ L }: { L: Leikstada }) {
  const { scene, camera } = useThree(), kula = useRef<THREE.Mesh>(null), sol = useRef<THREE.DirectionalLight>(null), hem = useRef<THREE.HemisphereLight>(null)
  const u = useMemo(() => ({ a: { value: new THREE.Color() }, b: { value: new THREE.Color() }, c: { value: new THREE.Color() }, t: { value: 0 }, st: { value: 0 } }), [])
  const m = useMemo(() => new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: u,
    vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform vec3 a,b,c;uniform float t,st;varying vec3 p;
      float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);} float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);} float fb(vec2 q){return .5*n(q)+.25*n(q*2.1)+.13*n(q*4.3)+.07*n(q*8.7);}
      void main(){float y=p.y+.24; vec3 k=mix(c,b,smoothstep(-.14,.13,y)); k=mix(k,a,smoothstep(.06,.46,y));
        float sk=fb(vec2(p.x*7.+t*.012,y*22.-t*.004)); k=mix(k,mix(c,vec3(1.),.35)*(1.-.45*st),smoothstep(.5-.16*st,.78,sk)*.6*smoothstep(-.1,.1,y));
        float d=length(p.xy-vec2(-.24,-.035)); k+=(1.-st)*(vec3(1.,.72,.45)*.5*exp(-d*9.)+vec3(1.,.86,.7)*1.6*smoothstep(.025,.021,d));
        gl_FragColor=vec4(k,1.);
      }` }), [u])
  const toka = useMemo(() => new THREE.Fog('#8d5a94', 14, 62), [])
  useEffect(() => { scene.fog = toka; return () => { scene.fog = null } }, [scene, toka])
  useFrame((_, dt) => {
    const d = dagur(L.F), f = L.F.fasi, x = Math.min(2, d / 13), i = Math.min(1, Math.floor(x))
    const til = f === 'timi' || (f === 'thunnt' && d > LOKADAGUR - 1) ? 1 : f === 'sigur' ? 0 : 0.85 * mjuk(LOKADAGUR - 13, LOKADAGUR, d)
    L.stormur += (til - L.stormur) * Math.min(1, dt * 1.2); const s = L.stormur
    ;[u.a, u.b, u.c].forEach((q, j) => q.value.copy(HIMNAR[i][j]).lerp(HIMNAR[i + 1][j], x - i).lerp(HIMNAR[3][j], s))
    u.t.value += dt * (1 + 5 * s); u.st.value = s; kula.current?.position.copy(camera.position)
    toka.color.copy(u.b.value).lerp(u.c.value, 0.45); const fj = camera.position.distanceTo(L.garpur); toka.near = fj + 4 - 7 * s; toka.far = fj + 40 - 24 * s
    if (sol.current) { sol.current.color.copy(KVOLD).lerp(DAGSOL, Math.min(1, x)); sol.current.intensity = (2.1 + 0.25 * Math.min(1, x)) * (1 - 0.72 * s) }
    if (hem.current) { hem.current.intensity = 0.62 - 0.1 * s; hem.current.color.copy(u.b.value).lerp(HVITT, 0.35) }
  })
  return <><mesh ref={kula} material={m} renderOrder={-10} frustumCulled={false}><sphereGeometry args={[150, 48, 32]} /></mesh>
    <hemisphereLight ref={hem} args={['#c9b8ff', '#5a4a58', 1.1]} />
    <directionalLight ref={sol} position={[-9, 11.5, 11]} castShadow shadow-mapSize={SIMI ? [1024, 1024] : [2048, 2048]} shadow-bias={-0.0006} shadow-normalBias={0.03} shadow-camera-left={-10} shadow-camera-right={10} shadow-camera-top={10} shadow-camera-bottom={-9} shadow-camera-near={0.5} shadow-camera-far={34} /></>
}

/** Berg, mosi, snjór og stígur eru reiknuð í hverjum punkti myndarinnar svo jaðrarnir verði skarpir. Snjórinn leggst þar sem hallinn er lítill. */
const landefni = () => {
  const m = new THREE.MeshStandardMaterial({ roughness: 0.9 })
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float st;varying float vSt;varying vec3 vP,vN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvSt=st;vP=position;vN=normal;')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying float vSt;varying vec3 vP,vN;
      float h3(vec3 q){q=fract(q*.3183099+.1);q*=17.;return fract(q.x*q.y*q.z*(q.x+q.y+q.z));}
      float n3(vec3 q){vec3 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
      float fb3(vec3 q){return .5*n3(q)+.26*n3(q*2.03)+.14*n3(q*4.1)+.1*n3(q*8.3);}
      float hrj(vec3 q){return n3(q*7.)*.075;} float gSn;`).replace('#include <color_fragment>', `
      float n1=fb3(vP*2.6),n2=fb3(vP*9.+7.),lag=.5+.5*sin(vP.y*11.+n1*7.+vP.x*.6),hal=vN.y+(n2-.5)*.34;
      vec3 k=mix(vec3(.052,.04,.062),vec3(.2,.145,.16),lag*.45+n2*.6);
      k=mix(k,mix(vec3(.13,.12,.05),vec3(.27,.2,.085),n2),(1.-smoothstep(.7,2.7,vP.y+n1*1.2))*smoothstep(.5,.72,hal));
      gSn=smoothstep(1.5,3.5,vP.y+(n1-.5)*2.6);gSn*=smoothstep(.6-.16*gSn,.68-.16*gSn,hal);
      k=mix(k,vec3(.74,.78,.9)*(.92+.14*n2),gSn);
      k=mix(k,mix(vec3(.44,.27,.17),vec3(.36,.42,.62),smoothstep(2.2,3.2,vP.y))*(.8+.4*n2),smoothstep(.25,.6,vSt+(n2-.5)*.5)*.88);
      diffuseColor.rgb=k;`).replace('#include <normal_fragment_maps>', SIMI ? '#include <normal_fragment_maps>' : `#include <normal_fragment_maps>
      {vec2 e=vec2(.045,0);float h0=hrj(vP);vec3 g=vec3(hrj(vP+e.xyy),hrj(vP+e.yxy),hrj(vP+e.yyx))-h0;normal=normalize(normal-(viewMatrix*vec4(g/.045,0.)).xyz*(1.-.7*gSn));}`)

  }
  return m
}
/** Landið sjálft: eitt net með stíg, snjó og klettum. */
function Land() {
  const efni = useMemo(landefni, [])
  const g = useMemo(() => {
    const g = new THREE.PlaneGeometry(34, 30, 250, 240); g.rotateX(-Math.PI / 2); g.translate(0, 0, 2.4)
    const p = g.attributes.position, st = new Float32Array(p.count)
    for (let i = 0; i < p.count; i++) { const e = land(p.getX(i), p.getZ(i)); p.setY(i, e.y); st[i] = e.stigur }
    g.computeVertexNormals()
    g.setAttribute('st', new THREE.BufferAttribute(st, 1)); return g
  }, [])
  const grjot = useMemo(() => { const u: { p: [number, number, number]; s: number; r: number }[] = []; for (let i = 0; u.length < 90 && i < 900; i++) { const x = (slembi(i, 1) - 0.5) * 9, z = slembi(i, 2) * 8.6; if (STIGUR.some((q) => Math.hypot(q.x - x, q.z - z) < 0.34) || BUDASTADIR.some((q) => Math.hypot(q.x - x, q.z - z) < 1.1)) continue; u.push({ p: [x, land(x, z).y, z], s: 0.05 + 0.15 * slembi(i, 3) ** 2, r: i }) } return u }, [])
  const im = useRef<THREE.InstancedMesh>(null)
  useEffect(() => { const o = new THREE.Object3D(), c = new THREE.Color(), hv = new THREE.Color('#e8eaf4'), m = im.current!; grjot.forEach((q, i) => { o.position.set(...q.p); o.rotation.set(q.r, q.r * 2, q.r * 3); o.scale.set(q.s, q.s * 0.75, q.s); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, c.set('#6b5d68').lerp(hv, mjuk(2.5, 5, q.p[1]) * slembi(i, 5))) }); m.instanceMatrix.needsUpdate = true; m.instanceColor!.needsUpdate = true }, [grjot])
  return <>
    <mesh geometry={g} material={efni} receiveShadow castShadow />
    <instancedMesh ref={im} args={[undefined, undefined, grjot.length]} castShadow receiveShadow><icosahedronGeometry args={[1, 1]} /><meshStandardMaterial roughness={0.9} envMapIntensity={0.2} flatShading /></instancedMesh>
    <Fjarski />
  </>
}
/** Fjallgarðar í móðunni á bak við. */
function Fjarski() {
  const g = useMemo(() => [[-30, 7.2, 1], [-44, 11, 2]].map(([z, h, f]) => { const g = new THREE.PlaneGeometry(130, 26, 260, 20), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), u = (p.getY(i) + 13) / 26; let y = 0, a = 1, w = 0.09; for (let k = 0; k < 6; k++) { y += a * (1 - Math.abs(Math.sin(x * w + f * 3.7 + k * 2.3))); a *= 0.48; w *= 2.13 } p.setY(i, -14 + u * (10 + y * h * 0.72)); p.setZ(i, z + (1 - u) * 14 + Math.sin(x * 0.9 + u * 9) * 1.2 * (1 - u)) } g.computeVertexNormals(); return g }), [])
  return <>{g.map((q, i) => <mesh key={i} geometry={q}><meshStandardMaterial color={i ? '#8e8fb4' : '#75749a'} roughness={1} envMapIntensity={0.1} /></mesh>)}</>
}

export const blettur = () => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d')!, g = x.createRadialGradient(64, 64, 4, 64, 64, 62); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(0.45, 'rgba(255,255,255,.42)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c) }
/** Ský úr mörgum mjúkum blettum. Þau þéttast og dökkna þegar veðrið versnar. */
function Sky({ L }: { L: Leikstada }) {
  const t = useMemo(blettur, []), im = useRef<THREE.InstancedMesh>(null), efni = useRef<THREE.MeshBasicMaterial>(null), o = useMemo(() => new THREE.Object3D(), []), T = useRef(0), [ljost, dokkt] = useMemo(() => [new THREE.Color('#fff1ea'), new THREE.Color('#9097a6')], [])
  const SK = useMemo(() => Array.from({ length: 11 }, (_, i) => ({ x: slembi(i, 1) * 30, y: 2.2 + slembi(i, 2) * 6.2, z: i % 3 === 0 ? 3.4 + slembi(i, 3) * 1.6 : -4 - slembi(i, 3) * 6, v: 0.14 + slembi(i, 4) * 0.2, s: 0.7 + slembi(i, 5) * 0.8 })), [])
  useFrame((_, dt) => {
    T.current += dt * (1 + 7 * L.stormur); const m = im.current!
    SK.forEach((s, i) => { const x = ((s.x + T.current * s.v) % 30) - 15; for (let k = 0; k < 9; k++) { const a = k * 2.4 + i; o.position.set(x + Math.cos(a) * 0.95 * s.s * (0.4 + slembi(k, i)), s.y + Math.abs(Math.sin(a)) * 0.36 * s.s, s.z + k * 0.02); o.quaternion.copy(SNUN); o.scale.setScalar((s.z > 0 ? 0.12 + 1.3 * L.stormur : 1.5) * s.s * (0.8 + slembi(k, i + 9) * 0.9) * mjuk(15, 11, Math.abs(x))); o.updateMatrix(); m.setMatrixAt(i * 9 + k, o.matrix) } })
    m.instanceMatrix.needsUpdate = true
    if (efni.current) { efni.current.opacity = 0.3 + 0.22 * L.stormur; efni.current.color.copy(ljost).lerp(dokkt, L.stormur) }
  })
  return <instancedMesh ref={im} args={[undefined, undefined, 99]} frustumCulled={false} renderOrder={6}><planeGeometry args={[2, 2]} /><meshBasicMaterial ref={efni} map={t} transparent depthWrite={false} fog={false} /></instancedMesh>
}
/** Snjór í vindi. Fleiri korn eftir því sem ofar dregur og þegar veðrið versnar. */
function Snjor({ L }: { L: Leikstada }) {
  const N = 420, g = useMemo(() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3)); return g }, []), t = useMemo(blettur, []), T = useRef(0)
  useFrame((_, dt) => {
    T.current += dt * (1 + 2.2 * L.stormur); const p = g.attributes.position, c = L.garpur, magn = (ROLEGT ? 0.3 : 1) * (0.1 + 0.35 * mjuk(3500, 6000, L.F.haed) + 0.9 * L.stormur), m = (x: number, b: number) => ((x % b) + b) % b - b / 2
    for (let i = 0; i < N; i++) { if (slembi(i, 9) > magn) { p.setXYZ(i, 0, -99, 0); continue } const v = 0.7 + slembi(i, 4); p.setXYZ(i, c.x + m(slembi(i, 1) * 12 + T.current * v * (0.9 + 2.4 * L.stormur) + Math.sin(T.current * v + i) * 0.25 - c.x, 12), c.y + 0.6 + m(slembi(i, 2) * 8 - T.current * v * 0.62 - c.y, 8), c.z + 1 + (slembi(i, 3) - 0.5) * 5) }
    p.needsUpdate = true
  })
  return <points geometry={g} frustumCulled={false} renderOrder={7}><pointsMaterial map={t} size={0.1} transparent depthWrite={false} opacity={0.95} fog={false} /></points>
}

const fanaefni = () => { const c = document.createElement('canvas'); c.width = 250; c.height = 180; const x = c.getContext('2d')!, r = (l: string, ...a: [number, number, number, number]) => { x.fillStyle = l; x.fillRect(...a) }; r('#02529c', 0, 0, 250, 180); r('#fff', 70, 0, 40, 180); r('#fff', 0, 70, 250, 40); r('#dc1e35', 80, 0, 20, 180); r('#dc1e35', 0, 80, 250, 20); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t }
function Fani({ L }: { L: Leikstada }) {
  const g = useMemo(() => { const g = new THREE.PlaneGeometry(0.62, 0.42, 22, 8); g.translate(0.31, 0, 0); return g }, []), t = useMemo(fanaefni, []), T = useRef(0), e = STIGUR[STIGUR.length - 1]
  useFrame((_, dt) => { T.current += dt * (5 + 6 * L.stormur); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setZ(i, Math.sin(x * 9 - T.current) * 0.075 * Math.min(1, x * 3)) } p.needsUpdate = true; g.computeVertexNormals() })
  return <group position={[e.x + 0.3, TINDUR - 0.05, e.z - 0.12]} rotation={[0, -0.15, 0.05]}><mesh position={[0, 0.62, 0]} castShadow><cylinderGeometry args={[0.016, 0.02, 1.3, 10]} /><meshStandardMaterial color="#d8c49a" roughness={0.5} /></mesh><mesh geometry={g} position={[0.01, 1.04, 0]} castShadow><meshStandardMaterial map={t} side={THREE.DoubleSide} roughness={0.8} emissive="#ffffff" emissiveMap={t} emissiveIntensity={0.18} /></mesh><mesh position={[0, 1.28, 0]}><sphereGeometry args={[0.032, 14, 10]} /><meshStandardMaterial color="#ffc94a" metalness={0.4} roughness={0.3} /></mesh></group>
}
const tjaldform = () => { const g = new THREE.SphereGeometry(0.36, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.07 * Math.cos(Math.atan2(z, x) * 6) * (1 - y / 0.36); p.setXYZ(i, x * k * 1.12, y * 0.86, z * k) } g.computeVertexNormals(); return g }
/** Tjaldið sprettur upp þegar komið er í búðir. Fram að því stendur þar bara stöng með veifu. */
function Budir({ i, L }: { i: number; L: Leikstada }) {
  const b = BUDASTADIR[i], s = Math.sign(b.x), hop = useRef<THREE.Group>(null), k = useRef(i ? 0 : 1), v = useRef(0), g = useMemo(tjaldform, []), litur = ['#ffb52e', '#ff7a3d', '#f25f6b', '#ffd35c'][i]
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.04); v.current += (((L.F.bud >= i ? 1 : 0) - k.current) * 130 - v.current * 9) * d; k.current += v.current * d
    if (hop.current) { hop.current.visible = k.current > 0.02; hop.current.scale.set(0.6 + 0.4 * k.current, Math.max(0.01, k.current), 0.6 + 0.4 * k.current) }
  })
  return <group position={[b.x + s * 0.55, b.y - 0.02, b.z - 0.12]}>
    <group ref={hop} rotation={[0, -s * 0.5, 0]}><mesh geometry={g} castShadow receiveShadow><meshStandardMaterial color={litur} roughness={0.65} emissive={litur} emissiveIntensity={0.22} side={THREE.DoubleSide} /></mesh>
      <mesh position={[0, 0.12, 0.33]} rotation={[-0.35, 0, 0]} scale={[0.62, 1, 1]}><circleGeometry args={[0.15, 28]} /><meshStandardMaterial color="#3a1c22" emissive="#ff9a3c" emissiveIntensity={0.55} side={THREE.DoubleSide} /></mesh></group>
    <group position={[s * 0.42, 0, 0.16]}><mesh position={[0, 0.34, 0]}><cylinderGeometry args={[0.012, 0.014, 0.7, 8]} /><meshStandardMaterial color="#e3cfa6" /></mesh><mesh position={[-s * 0.11, 0.6, 0]} rotation={[0, 0, (s * Math.PI) / 2]} scale={[0.75, 1.2, 0.12]}><coneGeometry args={[0.1, 0.19, 4]} /><meshStandardMaterial color="#ff4f45" emissive="#ff4f45" emissiveIntensity={0.25} /></mesh></group>
  </group>
}

/* ---------- Geiturnar ---------- */
const GEITUR = [{ h: 3420, dx: 0.75, dz: 0.5, l: '#f5efe6' }, { h: 4550, dx: -0.95, dz: 0.45, l: '#d9c3a6' }, { h: 5400, dx: 0.8, dz: 0.4, l: '#fbf7f0' }, { h: 6400, dx: -0.42, dz: -0.02, l: '#f3ece2' }]
const FAETUR: [number, number][] = [[-0.055, 0.09], [0.055, 0.09], [-0.055, -0.12], [0.055, -0.12]]
function Geit({ i, L }: { i: number; L: Leikstada }) {
  const q = GEITUR[i], r = useRef<THREE.Group>(null), haus = useRef<THREE.Group>(null), kj = useRef<THREE.Mesh>(null), huf = useRef<THREE.Group>(null), hopp = useRef(0), T = useRef(i * 3)
  const p = useMemo(() => { const s = stadur(q.h), x = s.x + q.dx, z = s.z + q.dz; return new THREE.Vector3(x, i === 3 ? s.y - 0.06 : land(x, z).y, z) }, [q, i])
  const efni = useMemo(() => new THREE.MeshStandardMaterial({ color: q.l, roughness: 0.95, envMapIntensity: 0.4 }), [q]), dokk = useMemo(() => new THREE.MeshStandardMaterial({ color: '#4a3a34', roughness: 0.7 }), [])
  useFrame((_, dt) => {
    T.current += dt; const t = T.current, g = L.garpur, naer = g.distanceTo(p) < 1.5
    if (!ROLEGT && hopp.current <= 0 && (naer ? Math.sin(t * 1.3 + i) > 0.985 : Math.sin(t * 0.7 + i * 2) > 0.9985 || (L.F.fasi === 'sigur' && Math.sin(t * 2.2 + i) > 0.9))) hopp.current = 0.5
    hopp.current = Math.max(0, hopp.current - dt); const h = Math.sin((hopp.current / 0.5) * Math.PI) * 0.26
    if (r.current) { r.current.position.set(p.x, p.y + h, p.z); r.current.rotation.y += (Math.atan2(g.x - p.x, 1.1) - r.current.rotation.y) * Math.min(1, dt * 2); r.current.rotation.x = -h * 0.8 }
    if (haus.current) haus.current.rotation.set(0.12 + 0.1 * Math.sin(t * 0.8) + (naer ? -0.1 : 0.12), 0.35 * Math.sin(t * 0.5 + i), 0.16 * Math.sin(t * 0.37 + i * 2))
    if (kj.current) { kj.current.position.x = 0.012 * Math.sin(t * 7); kj.current.position.y = -0.055 + 0.008 * Math.cos(t * 7) }
    // Þessi fær húfuna þegar hún fýkur.
    if (i === 1) { haus.current?.getWorldPosition(L.hufa); L.hufa.y += 0.07; if (huf.current) huf.current.visible = L.hufuT > 2.1 }
  })
  return <group ref={r} scale={i === 3 ? 1.12 : 1.25}>
    <mesh position={[0, 0.235, -0.02]} scale={[0.105, 0.1, 0.17]} material={efni} castShadow><sphereGeometry args={[1, 26, 18]} /></mesh>{Array.from({ length: 9 }, (_, k) => <mesh key={k} position={[Math.cos(k * 2.4) * 0.07, 0.2 + 0.07 * Math.sin(k * 1.7), -0.02 + (k / 9 - 0.5) * 0.24]} scale={0.055} material={efni}><sphereGeometry args={[1, 12, 9]} /></mesh>)}
    {FAETUR.map(([x, z]) => <mesh key={`${x}${z}`} position={[x, 0.08, z]} material={dokk} castShadow><cylinderGeometry args={[0.018, 0.022, 0.17, 10]} /></mesh>)}<mesh position={[0, 0.3, -0.2]} rotation={[0.7, 0, 0]} material={efni}><coneGeometry args={[0.03, 0.1, 10]} /></mesh>
    <mesh position={[0, 0.32, 0.12]} rotation={[0.5, 0, 0]} material={efni}><capsuleGeometry args={[0.05, 0.1, 6, 14]} /></mesh>
    <group ref={haus} position={[0, 0.42, 0.19]}><mesh scale={[0.062, 0.062, 0.088]} material={efni} castShadow><sphereGeometry args={[1, 22, 16]} /></mesh><mesh position={[0, -0.022, 0.07]} scale={[0.04, 0.034, 0.045]} material={efni}><sphereGeometry args={[1, 16, 12]} /></mesh><mesh ref={kj} position={[0, -0.055, 0.075]} scale={[0.028, 0.016, 0.03]} material={efni}><sphereGeometry args={[1, 12, 9]} /></mesh>
      <mesh position={[0, -0.095, 0.075]} rotation={[Math.PI, 0, 0]} material={efni}><coneGeometry args={[0.018, 0.07, 8]} /></mesh>
      {[-1, 1].map((s) => <group key={s}><mesh position={[s * 0.043, 0.018, 0.052]}><sphereGeometry args={[0.014, 12, 10]} /><meshStandardMaterial color="#e9b23c" emissive="#7a5410" emissiveIntensity={0.3} /></mesh><mesh position={[s * 0.049, 0.018, 0.063]} scale={[1.3, 0.5, 0.6]}><sphereGeometry args={[0.007, 8, 6]} /><meshBasicMaterial color="#140a0a" /></mesh><mesh position={[s * 0.08, 0.005, -0.01]} rotation={[0, 0, s * -1.15]} scale={[0.5, 1, 0.3]} material={efni}><sphereGeometry args={[0.038, 10, 8]} /></mesh><mesh position={[s * 0.028, 0.055, -0.015]} rotation={[0, s > 0 ? 0 : Math.PI, 0]} material={dokk}><torusGeometry args={[0.055, 0.011, 8, 16, 1.7]} /></mesh></group>)}
      {i === 1 && <group ref={huf} position={[0, 0.05, 0]} rotation={[-0.2, 0, 0.25]} visible={false} scale={0.82}><Hufuform /></group>}</group>
  </group>
}
export function Hufuform() { return <><mesh castShadow><sphereGeometry args={[0.122, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#2f9d8f" roughness={0.95} side={THREE.DoubleSide} /></mesh><mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.118, 0.024, 12, 32]} /><meshStandardMaterial color="#fff2dc" roughness={1} /></mesh><mesh position={[0, 0.142, 0]}><icosahedronGeometry args={[0.044, 2]} /><meshStandardMaterial color="#fff2dc" roughness={1} /></mesh></> }
/** Húfan fýkur af garpinum, snýst í vindinum og lendir á geit. */
function Fokhufa({ L }: { L: Leikstada }) {
  const r = useRef<THREE.Group>(null), fra = useMemo(() => new THREE.Vector3(), [])
  useFrame((_, dt) => {
    const o = r.current; if (!o) return
    if (L.hufuT < 0) { fra.copy(L.hofud); o.visible = false; return }
    L.hufuT += dt; const u = Math.min(1, L.hufuT / 2.1)
    o.visible = u < 1; o.position.copy(fra).lerp(L.hufa, mjuk(0, 1, u)); o.position.y += Math.sin(u * Math.PI) * 1.5 + 0.12 * Math.sin(u * 22); o.position.x += Math.sin(u * 9) * 0.5 * (1 - u); o.position.z += Math.sin(u * Math.PI) * 0.8; o.rotation.set(u * 9, u * 5, u * 13)
  })
  return <group ref={r}><Hufuform /></group>
}
/** Þyrlan kemur ef blóðið verður of þykkt og sækir garpinn. Staðan er líka notuð til að láta hann hanga í línunni. */
export function thyrlustadur(L: Leikstada, o: THREE.Vector3) { const t = L.lokT, inn = 1 - mjuk(0.3, 2.1, t), ut = mjuk(3.4, 8.4, t); stadur(L.F.haed, o); o.x += inn * 7 - ut * 8; o.y += 1.95 + inn * 1.6 + ut * 1.6; o.z += 0.35 + inn; return o }
function Thyrla({ L }: { L: Leikstada }) {
  const r = useRef<THREE.Group>(null), s1 = useRef<THREE.Group>(null), s2 = useRef<THREE.Group>(null), T = useRef(0)
  const raud = useMemo(() => new THREE.MeshStandardMaterial({ color: '#e8402f', roughness: 0.35, metalness: 0.15, emissive: '#a01408', emissiveIntensity: 0.2 }), []), gra = useMemo(() => new THREE.MeshStandardMaterial({ color: '#3a3f4c', roughness: 0.5 }), [])
  useFrame((_, dt) => {
    const o = r.current; if (!o) return; const t = L.lokT; o.visible = L.F.fasi === 'sirop' && t < 9; if (!o.visible) return
    T.current += dt; thyrlustadur(L, o.position); o.position.y += 0.05 * Math.sin(T.current * 3); o.rotation.set(0.08 * Math.sin(T.current * 2), -1, 0.12 * (1 - mjuk(0.3, 2.1, t)) + 0.2 * mjuk(3.4, 4.2, t))
    if (s1.current) s1.current.rotation.y += dt * 30; if (s2.current) s2.current.rotation.x += dt * 36
  })
  return <group ref={r} visible={false}>
    <mesh scale={[0.3, 0.29, 0.46]} material={raud} castShadow><sphereGeometry args={[1, 36, 24]} /></mesh><mesh position={[0, 0.05, 0.17]} scale={[0.255, 0.21, 0.31]}><sphereGeometry args={[1, 32, 20]} /><meshPhysicalMaterial color="#9fd4ff" roughness={0.08} clearcoat={1} metalness={0.2} envMapIntensity={1.4} /></mesh>
    <mesh position={[0, 0.09, -0.75]} rotation={[Math.PI / 2 - 0.08, 0, 0]} material={raud} castShadow><cylinderGeometry args={[0.035, 0.12, 0.95, 18]} /></mesh><mesh position={[0, 0.27, -1.2]} rotation={[-0.5, 0, 0]} scale={[0.25, 1, 0.7]} material={raud}><boxGeometry args={[0.09, 0.3, 0.16]} /></mesh>
    <group ref={s2} position={[0.06, 0.2, -1.2]}>{[0, 1].map((k) => <mesh key={k} rotation={[k * 1.57, 0, 0]} material={gra}><boxGeometry args={[0.012, 0.42, 0.04]} /></mesh>)}</group>
    <mesh position={[0, 0.36, 0]} material={gra}><cylinderGeometry args={[0.03, 0.05, 0.16, 12]} /></mesh><group ref={s1} position={[0, 0.45, 0]}>{[0, 1, 2].map((k) => <mesh key={k} rotation={[0, (k * Math.PI) / 3, 0]} material={gra}><boxGeometry args={[2.1, 0.014, 0.075]} /></mesh>)}<mesh><cylinderGeometry args={[1.05, 1.05, 0.006, 48]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.1} depthWrite={false} /></mesh></group>
    {[-1, 1].map((s) => <group key={s} position={[s * 0.22, -0.36, 0.02]}><mesh rotation={[Math.PI / 2, 0, 0]} material={gra}><capsuleGeometry args={[0.018, 0.72, 6, 12]} /></mesh>{[-0.17, 0.17].map((z) => <mesh key={z} position={[-s * 0.05, 0.09, z]} rotation={[0, 0, s * 0.4]} material={gra}><cylinderGeometry args={[0.012, 0.012, 0.2, 8]} /></mesh>)}</group>)}
  </group>
}
export function Fjallsvid({ L }: { L: Leikstada }) {
  return <><Himinn L={L} /><Land /><Sky L={L} /><Snjor L={L} /><Fani L={L} />{BUDIR.slice(0, 4).map((h, i) => <Budir key={h} i={i} L={L} />)}{GEITUR.map((_, i) => <Geit key={i} i={i} L={L} />)}<Fokhufa L={L} /><Thyrla L={L} /></>
}
