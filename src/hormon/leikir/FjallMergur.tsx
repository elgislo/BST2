import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk, slembi, Slanga } from '../../svid/Leiksvid'
import { useLikanskra } from '../../svid/net'
import { blodkorn, useGler } from '../Ahrif'
import { TAN2 } from './FjallLand'
import { LB, LH, utlit, type Leikstada } from './fjall-leid'
import { burdur, flaedi, geisli, KJARNI, lokid, mettun, SIROP, type Fruma } from './fjall-likan'

const DYPT = 4, NF = 190, NK = 90, NG = 90, Y = (y: number) => y - 0.5
const klemma = (x: number) => Math.min(1, Math.max(0, x))

/** Hlaupkennd fruma með björtum jaðri. a er litur, b.x gyllti hringurinn frá EPO og b.y hve gegnsæ hún er. */
const frumuefni = () => new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, fog: false,
  vertexShader: 'attribute vec3 lit;attribute vec2 gl;varying vec3 n,v,l;varying vec2 g;void main(){vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);n=normalize(normalMatrix*mat3(instanceMatrix)*normal);v=normalize(-p.xyz);l=lit;g=gl;gl_Position=projectionMatrix*p;}',
  fragmentShader: 'varying vec3 n,v,l;varying vec2 g;void main(){vec3 N=normalize(n),V=normalize(v);float f=1.-abs(dot(N,V)),b=pow(f,2.3),d=.5+.5*dot(N,normalize(vec3(-.4,.75,.6)));float s=pow(max(0.,dot(N,normalize(normalize(vec3(-.4,.75,.7))+V))),46.);vec3 k=l*(.42+.72*d)+l*b*.7+vec3(1.,.93,.9)*s*.85;k=mix(k,vec3(1.35,.86,.2),g.x*smoothstep(.35,.95,f));gl_FragColor=vec4(k,min(1.,g.y*(.5+.6*b)+s*.6+g.x*b*.6));}',
})
const kula = (n: number, dreifd = 28) => { const g = new THREE.SphereGeometry(1, dreifd, Math.round(dreifd * 0.7)); g.setAttribute('lit', new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('gl', new THREE.InstancedBufferAttribute(new Float32Array(n * 2), 2)); return g }

const kassi = (b: number, h: number, r: number) => { const s = new THREE.Shape(), x = -b / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + b - r, y); s.quadraticCurveTo(x + b, y, x + b, y + r); s.lineTo(x + b, y + h - r); s.quadraticCurveTo(x + b, y + h, x + b - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s }
/** Beinið utan um merginn, með svampkenndum holum í brúninni. */
function Bein() {
  const g = useMemo(() => { const u = kassi(LB, LH, 0.16); u.holes.push(kassi(LB - 0.1, LH - 0.1, 0.125)); const g = new THREE.ExtrudeGeometry(u, { depth: 0.1, bevelEnabled: true, bevelThickness: 0.026, bevelSize: 0.018, bevelSegments: 5, curveSegments: 20 }); return g }, [])
  const m = useMemo(() => { const m = new THREE.MeshPhysicalMaterial({ color: '#d9c29c', roughness: 0.62, clearcoat: 0.12, envMapIntensity: 0.5, emissive: '#7a5a34', emissiveIntensity: 0.28, fog: false }); m.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 hp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nhp=position;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 hp;\nvec2 h2(vec2 q){return fract(sin(vec2(dot(q,vec2(127.1,311.7)),dot(q,vec2(269.5,183.3))))*43758.5453);}').replace('#include <color_fragment>', '#include <color_fragment>\nvec2 q=hp.xy*26.+hp.z*9.,i=floor(q),f=fract(q);float d=1.;for(int a=-1;a<2;a++)for(int b=-1;b<2;b++){vec2 o=vec2(a,b),r=o+h2(i+o)-f;d=min(d,length(r)/(.35+.75*h2(i+o+7.).x));}diffuseColor.rgb*=mix(vec3(.5,.3,.24),vec3(1.),smoothstep(.2,.42,d));') }; return m }, [])
  const bjalkar = useMemo(() => ([[[-0.72, 0.12, -0.05], [-0.52, 0.17, -0.02], [-0.4, 0.3, -0.06], [-0.44, 0.56, -0.04]], [[0.72, 0.3, -0.06], [0.55, 0.27, -0.03], [0.46, 0.38, -0.05], [0.5, 0.56, -0.05]], [[-0.72, -0.12, -0.08], [-0.6, -0.08, -0.05], [-0.56, 0.05, -0.05], [-0.72, 0.16, -0.05]], [[0.72, -0.05, -0.09], [0.62, 0.02, -0.06], [0.6, 0.15, -0.05], [0.72, 0.25, -0.05]]] as [number, number, number][][]).map((p, i) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q))), 30, 0.026 + 0.006 * (i % 2), 12)), [])
  return <group><mesh geometry={g} material={m} position={[0, 0, -0.03]} />{bjalkar.map((q, i) => <mesh key={i} geometry={q} material={m} />)}</group>
}
/** Dimmrauður mergurinn á bak við, með daufum frumum og gulum fitufrumum. */
function Bakhlid({ L }: { L: Leikstada }) {
  const g = useMemo(() => { const g = new THREE.ShapeGeometry(kassi(LB - 0.06, LH - 0.06, 0.13), 20); return g }, []), u = useMemo(() => ({ t: { value: 0 }, p: { value: 0 } }), [])
  const m = useMemo(() => new THREE.ShaderMaterial({ uniforms: u, fog: false, vertexShader: 'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform float t;varying vec2 p;vec2 h(vec2 q){return fract(sin(vec2(dot(q,vec2(127.1,311.7)),dot(q,vec2(269.5,183.3))))*43758.5453);}
      float v(vec2 q){vec2 i=floor(q),f=fract(q);float d=1.;for(int a=-1;a<2;a++)for(int b=-1;b<2;b++){vec2 o=vec2(a,b),r=o+.5+.36*sin(t*.35+6.28*h(i+o))-f;d=min(d,dot(r,r));}return sqrt(d);}
      void main(){float a=v(p*8.),b=v(p*17.+4.);vec3 k=mix(vec3(.2,.022,.045),vec3(.075,.006,.022),smoothstep(.1,.7,a));k+=vec3(.12,.02,.035)*smoothstep(.42,.1,a);k+=vec3(.05,.008,.018)*smoothstep(.4,.12,b);k+=vec3(.16,.05,.02)*smoothstep(.1,.55,p.y);float r=length(p*vec2(.95,1.15));k*=1.12-smoothstep(.2,.8,r)*.62;gl_FragColor=vec4(k,1.);}` }), [u])
  const fita = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#b98a3e', roughness: 0.5, clearcoat: 0.3, emissive: '#5a3410', emissiveIntensity: 0.35, transparent: true, opacity: 0.5, fog: false }), []), F: [number, number, number][] = [[-0.52, -0.14, 0.09], [-0.41, -0.2, 0.06], [0.54, -0.15, 0.075], [0.44, -0.21, 0.05], [0.6, 0.0, 0.05]]
  const bak = useRef<THREE.Mesh>(null)
  useFrame(({ size }, dt) => {
    u.t.value += dt * (lokid(L.F) ? 0.4 : 1)
    // Bakhliðin er stækkuð út frá miðju myndarinnar svo hún fylli rammann þótt linsan sé úti í horni.
    const e = utlit(size.width, size.height), k = 0.22 / (size.height / (e.lp * TAN2)); bak.current?.scale.setScalar(1 + k); bak.current?.position.set(((e.lx - size.width / 2) / e.lp) * k, ((size.height / 2 - e.ly) / e.lp) * k, -0.22)
  })
  return <><mesh ref={bak} geometry={g} material={m} />{F.map(([x, y, r], i) => <mesh key={i} position={[x, y, -0.13]} scale={r} material={fita} renderOrder={1}><sphereGeometry args={[1, 30, 20]} /></mesh>)}</>
}

const UNG = new THREE.Color('#c3b7e8'), GRA = new THREE.Color('#8f8a94'), STIG: [number, THREE.Color][] = [[0, new THREE.Color('#8f93f0')], [0.25, new THREE.Color('#b286dc')], [0.5, new THREE.Color('#e0708f')], [0.75, new THREE.Color('#f0454a')], [1, new THREE.Color('#e0222c')]]
const litur = (m: number, o: THREE.Color) => { const i = Math.min(3, Math.floor(Math.max(0, Math.min(0.999, m)) * 4)); return o.copy(STIG[i][1]).lerp(STIG[i + 1][1], klemma((m - STIG[i][0]) / 0.25)) }
const STOFN = [-0.5, -0.24, 0.02, 0.27, 0.51]

/** Frumurnar sjálfar, kjarnarnir, EPO-kornin sem sitja á þeim og neistarnir. */
function Frumur({ L }: { L: Leikstada }) {
  const { scene } = useLikanskra('./models/blodfrumur.glb'), kjarni = useMemo(() => { let g!: THREE.BufferGeometry; scene.traverse((o) => { if (o.name === 'stofnfruma') g = (o as THREE.Mesh).geometry }); return g }, [scene])
  const kg = useMemo(() => kula(NF), []), m = useMemo(frumuefni, []), disk = useMemo(blodkorn, [])
  const A = useRef<THREE.InstancedMesh>(null), K = useRef<THREE.InstancedMesh>(null), D = useRef<THREE.InstancedMesh>(null), G = useRef<THREE.InstancedMesh>(null)
  const o = useMemo(() => new THREE.Object3D(), []), c = useMemo(() => new THREE.Color(), []), T = useRef(0), ny = useRef(0)
  const flug = useMemo(() => Array.from({ length: 26 }, () => ({ x: 0, y: 0, vx: 0, vy: 0, a: 9 })), []), neisti = useMemo(() => Array.from({ length: 48 }, () => ({ x: 0, y: 0, vx: 0, vy: 0, a: 9 })), []), nr = useRef([0, 0])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), F = L.F, a = A.current!, k = K.current!, d = D.current!, g = G.current!, lit = kg.attributes.lit as THREE.InstancedBufferAttribute, gl = kg.attributes.gl as THREE.InstancedBufferAttribute
    T.current += dt; const t = T.current, rs = F.fasi === 'bid'; let i = 0, j = 0, q = 0, n = 0
    const fruma = (x: number, y: number, z: number, sx: number, sy: number, l: THREE.Color, gull: number, gegn: number, rz = 0) => { if (i >= NF) return; o.position.set(x, Y(y), z); o.rotation.set(0, 0, rz); o.scale.set(sx, sy, (sx + sy) / 2); o.updateMatrix(); a.setMatrixAt(i, o.matrix); lit.setXYZ(i, l.r, l.g, l.b); gl.setXY(i, gull, gegn); i++ }
    const korn = (x: number, y: number, z: number, s: number) => { if (n >= NG) return; o.position.set(x, Y(y), z); o.rotation.set(0, 0, 0); o.scale.setScalar(s); o.updateMatrix(); g.setMatrixAt(n++, o.matrix) }
    const kj = (x: number, y: number, z: number, s: number, l: string, rot: number) => { if (j >= NK) return; o.position.set(x, Y(y), z); o.rotation.set(rot, rot * 1.3, 0.4); o.scale.setScalar(s); o.updateMatrix(); k.setMatrixAt(j, o.matrix); k.setColorAt(j++, c.set(l)) }

    for (const e of L.atvik) {
      if (!('x' in e)) continue
      if (e.t === 'kjarni') { const f = flug[nr.current[0]++ % flug.length]; f.x = e.x; f.y = e.y; f.vx = (e.id % 2 ? 1 : -1) * (0.22 + 0.2 * slembi(e.id)); f.vy = 0.28 + 0.16 * slembi(e.id, 2); f.a = 0 }
      const fj = e.t === 'bjarga' ? 9 : e.t === 'skipt' ? 4 : e.t === 'ut' ? 3 : 0
      for (let z = 0; z < fj; z++) { const f = neisti[nr.current[1]++ % neisti.length], w = (z / fj) * 6.28 + e.id; f.x = e.x; f.y = e.y; f.vx = Math.cos(w) * (0.35 + 0.35 * slembi(z, e.id)); f.vy = Math.sin(w) * (0.35 + 0.35 * slembi(e.id, z)); f.a = e.t === 'bjarga' ? 0 : 0.25 }
      if (e.t === 'bjarga') ny.current = 1
    }
    ny.current = Math.max(0, ny.current - dt)

    // Stofnfrumurnar við beinið. Þær bunga út rétt áður en nýjar koma.
    STOFN.forEach((x, s) => { const b = 1 + 0.05 * Math.sin(t * 1.7 + s * 2) + 0.13 * mjuk(0.5, 0, F.naest) * (0.5 + 0.5 * Math.sin(t * 24 + s)); fruma(x, 0.99, -0.1, 0.115 * b, 0.1 / b, c.set('#a98be8'), 0, 0.95); kj(x, 0.985, -0.08, 0.058, '#6a3fb4', t * 0.2 + s) })

    for (const f of F.frumur) {
      const r = geisli(f), rugg = Math.sin(t * 2.3 + f.f * 40)
      if (f.daud) { daud(f, r); continue }
      const vaxa = mjuk(0, 0.35, f.a), hr = Math.hypot(f.vx, f.vy), teyg = 1 + Math.min(0.35, hr * 0.7), rz = hr > 0.05 ? Math.atan2(f.vy, f.vx) : 0
      if (!f.bjargad) {
        const eft = klemma(f.lif / 4.6), skj = rs ? 0.35 : 1 - eft, tr = skj * skj * 0.011
        c.copy(UNG).lerp(GRA, skj * 0.8); const x = f.x + Math.sin(t * 43 + f.id) * tr, y = f.y + Math.cos(t * 39 + f.id * 2) * tr, s = r * vaxa * (1 - 0.16 * skj + 0.03 * rugg)
        fruma(x, y, 0.02, s * 1.03, s, c, 0, 0.62 + 0.25 * eft); kj(x, y, 0.02, s * 0.66, skj > 0.6 ? '#67607a' : '#6d55b8', t * 0.4 + f.id); continue
      }
      litur(f.m, c); const hopp = f.s < 0.45 ? 0.24 * Math.sin(f.s * 26) * Math.exp(-f.s * 7) : 0, klofnar = f.a < 0.4 ? 0.16 * Math.sin(f.a * 20) * Math.exp(-f.a * 6) : 0, gull = klemma(1.15 - f.m * 1.5) * (0.65 + 0.35 * Math.sin(t * 5 + f.id)) + (f.s < 0.4 ? 0.6 : 0), flot = mjuk(KJARNI, 0.96, f.m)
      if (f.ut) {
        // Smýgur í gegnum æðavegginn: mjó í miðjunni og svo aftur út.
        const u = klemma(f.ut / 0.55), kr = Math.sin(u * Math.PI), y = 0.255 - 0.15 * mjuk(0, 1, u), v = Math.max(0, f.ut - 0.55), s = 0.052 / 0.32
        o.position.set(f.x + v * 0.5, Y(y), 0.03); o.rotation.set(1.15 - 0.5 * u, 0.2, (f.id % 5) * 0.4 + u * 1.5); o.scale.set(s * (1 - 0.5 * kr), s * (1 + 1.1 * kr), s * (1 - 0.2 * kr) * (1 - mjuk(0.2, 0.35, v))); o.updateMatrix(); if (q < NK) d.setMatrixAt(q++, o.matrix); continue
      }
      const s = r * (1 + 0.02 * rugg) * (f.skipt ? 0.82 + 0.18 * mjuk(0, 0.3, f.a) : 1), sx = s * (teyg + hopp + klofnar), sy = s * (1 / teyg - hopp + klofnar * -0.5)
      if (flot < 1) fruma(f.x, f.y, 0.02, sx * (1 - flot * 0.5), sy * (1 - flot * 0.5), c, klemma(gull), 0.8 * (1 - flot), rz)
      if (flot > 0) { const e = (s * 1.02 * (0.55 + 0.45 * flot)) / 0.32; o.position.set(f.x, Y(f.y), 0.02); o.rotation.set(1.05 + 0.25 * Math.sin(t + f.id), 0.3 * Math.sin(t * 0.8 + f.id * 2), 0.2 * rugg); o.scale.set(e, e * (1.9 - 0.7 * flot), e); o.updateMatrix(); if (q < NK) d.setMatrixAt(q++, o.matrix) }
      // Kjarninn þéttist, færist út að jaðrinum og skýst loks burt.
      if (f.kjarni) { const p = klemma(f.m / KJARNI), jad = mjuk(0.8, 1, p) * r * 0.75; kj(f.x + (f.id % 2 ? jad : -jad), f.y + jad * 0.5, 0.02, s * (0.62 - 0.27 * p), p > 0.6 ? '#3a1a5e' : '#5b3fb8', t * 0.5 + f.id) }
      if (f.m < 0.75) for (let z = 0; z < 2; z++) { const w = t * 1.1 + z * Math.PI + f.id; korn(f.x + Math.cos(w) * r * 1.02, f.y + Math.sin(w) * r * 1.02, 0.02 + 0.03 * Math.sin(w * 1.3), 0.0125 * mjuk(0, 0.2, f.s) * mjuk(0.75, 0.55, f.m)) }
    }
    function daud(f: Fruma, r: number) { const u = f.daud / 1.1; c.copy(GRA).lerp(new THREE.Color('#4a3a42'), u); for (let z = 0; z < 5; z++) { const w = z * 1.257 + f.id, e = r * (0.25 + 0.75 * mjuk(0, 0.5, u)); fruma(f.x + Math.cos(w) * e, f.y + Math.sin(w) * e * 0.8 - u * u * 0.1, 0.01, r * 0.5 * (1 - u), r * 0.48 * (1 - u), c, 0, 0.8 * (1 - u)) } if (u < 0.5) fruma(f.x, f.y, 0.01, r * (1 - 2 * u), r * (1 - 2 * u), c, 0, 0.8) }
    for (const f of flug) { if ((f.a += dt) > 1.1) continue; f.x += f.vx * dt; f.y += f.vy * dt; f.vy -= dt * 0.5; f.vx *= Math.exp(-dt * 1.4); kj(f.x, f.y, 0.09, 0.024 * (1 - mjuk(0.5, 1.1, f.a)) * (1 + 0.5 * mjuk(0.15, 0, f.a)), '#4a2a7a', f.a * 9) }
    for (const f of neisti) { if ((f.a += dt) > 0.6) continue; f.x += f.vx * dt; f.y += f.vy * dt; f.vx *= Math.exp(-dt * 5); f.vy *= Math.exp(-dt * 5); korn(f.x, f.y, 0.1, 0.011 * (1 - f.a / 0.6)) }
    a.count = i; k.count = j; d.count = q; g.count = n; a.instanceMatrix.needsUpdate = k.instanceMatrix.needsUpdate = d.instanceMatrix.needsUpdate = g.instanceMatrix.needsUpdate = lit.needsUpdate = gl.needsUpdate = true; if (k.instanceColor) k.instanceColor.needsUpdate = true
  })
  return <>
    <instancedMesh ref={K} args={[kjarni, undefined, NK]} frustumCulled={false}><meshPhysicalMaterial color="#fff" roughness={0.45} clearcoat={0.4} envMapIntensity={0.4} emissive="#2a1050" emissiveIntensity={0.35} fog={false} /></instancedMesh>
    <instancedMesh ref={D} args={[disk, undefined, NK]} frustumCulled={false}><meshPhysicalMaterial color="#e0262e" roughness={0.35} clearcoat={0.6} envMapIntensity={0.5} emissive="#a30c14" emissiveIntensity={0.55} fog={false} /></instancedMesh>
    <instancedMesh ref={A} args={[kg, m, NF]} frustumCulled={false} renderOrder={10} />
    <instancedMesh ref={G} args={[undefined, undefined, NG]} frustumCulled={false} renderOrder={11}><sphereGeometry args={[1, 12, 9]} /><meshBasicMaterial color={[2.1, 1.35, 0.35]} toneMapped={false} fog={false} /></instancedMesh>
  </>
}

/** Æðin með rauðkornunum og hjartað sem dælir. Fjöldinn fylgir blóðkornaskilunum og hraðinn seigjunni. */
function Aed({ L }: { L: Leikstada }) {
  const N = 130, im = useRef<THREE.InstancedMesh>(null), efni = useRef<THREE.MeshPhysicalMaterial>(null), disk = useMemo(blodkorn, []), gler = useGler('#ff6a6a', 0.95), o = useMemo(() => new THREE.Object3D(), []), x = useMemo(() => Float32Array.from({ length: N }, (_, i) => slembi(i, 7)), []), s = useRef(new Float32Array(N)), ljost = useMemo(() => new THREE.Color('#e8262c'), []), dokkt = useMemo(() => new THREE.Color('#7c1838'), []), t = useRef(0)
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), F = L.F, m = im.current!, fl = flaedi(F.hct), magn = klemma((F.hct - 20) / 48); t.current += dt
    // Rennslið kemur í gusum eftir hjartslættinum.
    const v = 0.3 * fl * fl * (0.5 + 1.1 * L.puls), tr = 1 - fl
    for (let i = 0; i < N; i++) {
      x[i] = (x[i] + v * dt * (0.85 + 0.3 * slembi(i, 4))) % 1; const vill = slembi(i, 6) < magn ? 1 : 0; s.current[i] += (vill - s.current[i]) * Math.min(1, dt * 1.6)
      const a = slembi(i, 1) * 6.28, r = Math.sqrt(slembi(i, 2)) * 0.068, u = x[i], e = (0.047 / 0.32) * s.current[i] * mjuk(0, 0.03, u) * mjuk(1, 0.97, u)
      o.position.set(-0.7 + u * 1.38, Y(0.115) + Math.sin(a) * r + 0.004 * Math.sin(t.current * 9 + i) * tr, Math.cos(a) * r * 0.9 - 0.01); o.rotation.set(i * 1.3 + t.current * 0.9 * fl, i, t.current * 0.6 * fl + i); o.scale.setScalar(e); o.updateMatrix(); m.setMatrixAt(i, o.matrix)
    }
    m.instanceMatrix.needsUpdate = true
    const e = efni.current; if (e) { e.color.copy(ljost).lerp(dokkt, klemma((92 - mettun(F.haed)) / 40 + tr * 0.8)); e.emissive.copy(e.color); e.emissiveIntensity = 0.4 - 0.2 * tr }
  })
  return <group>
    <mesh position={[0, Y(0.115), -0.05]} rotation={[0, 0, Math.PI / 2]} scale={[1, 1, 0.4]}><cylinderGeometry args={[0.112, 0.112, LB - 0.08, 32, 1, true, Math.PI * 0, Math.PI * 2]} /><meshStandardMaterial color="#4a0a16" side={THREE.BackSide} roughness={0.9} emissive="#3a0610" emissiveIntensity={0.8} fog={false} /></mesh>
    <instancedMesh ref={im} args={[disk, undefined, N]} frustumCulled={false}><meshPhysicalMaterial ref={efni} roughness={0.38} clearcoat={0.5} envMapIntensity={0.45} fog={false} /></instancedMesh>
    <mesh position={[0, Y(0.115), 0]} rotation={[0, 0, Math.PI / 2]} material={gler} renderOrder={9}><cylinderGeometry args={[0.116, 0.116, LB - 0.08, 44, 1, true]} /></mesh>
    <Hjarta L={L} />
  </group>
}
const HJARTAHLUTAR: Record<string, string> = { sleglaveggur: '#c8313a', vgattveggur: '#b02a3a', hgattveggur: '#a83048', lungnastofn: '#5f7fd0', vkransaed: '#ffb0a0', hkransaed: '#ffb0a0' }
function Hjarta({ L }: { L: Leikstada }) {
  const { scene } = useLikanskra('./models/hjarta.glb'), r = useRef<THREE.Group>(null), hl = useMemo(() => { const u: [string, THREE.BufferGeometry][] = []; scene.traverse((o) => { if ((o as THREE.Mesh).isMesh && HJARTAHLUTAR[o.name]) u.push([o.name, (o as THREE.Mesh).geometry]) }); return u }, [scene]), t = useRef(0), sveiti = useRef<(THREE.Mesh | null)[]>([])
  const efni = useMemo(() => Object.fromEntries(Object.entries(HJARTAHLUTAR).map(([k, c]) => [k, new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.4, clearcoat: 0.5, envMapIntensity: 0.5, emissive: c, emissiveIntensity: 0.18, fog: false })])), [])
  useFrame((_, dt) => {
    const F = L.F, b = burdur(F.hct, F.haed), sir = klemma((F.hct - SIROP + 3) / 6), gengur = F.fasi === 'ganga' ? 1 : 0
    // Hraðari sláttur þegar súrefnið vantar. Þegar blóðið þykknar verður hvert slag þungt og hjartað bólgnar af streði.
    L.slag = (L.slag + dt * (1.05 + 0.5 * gengur + 1.5 * klemma((0.95 - b) / 0.2) * (1 - sir) + 0.5 * sir)) % 1
    const u = L.slag, slag = Math.exp(-(((u - 0.12) / (0.07 + 0.06 * sir)) ** 2)) + 0.35 * Math.exp(-(((u - 0.32) / 0.05) ** 2)); L.puls = slag; t.current += dt
    if (r.current) { const g = 0.225 * (1 + 0.22 * sir); r.current.scale.set(g * (1 - 0.12 * slag - 0.08 * sir * slag), g * (1 - 0.06 * slag + 0.05 * sir * slag), g * (1 - 0.1 * slag)); r.current.rotation.set(0, -0.25 + 0.05 * sir * Math.sin(t.current * 31), 0.06 * sir * Math.sin(t.current * 27)) }
    for (const k in efni) efni[k].emissiveIntensity = 0.16 + 0.12 * slag + 0.35 * sir * slag
    sveiti.current.forEach((m, i) => { if (!m) return; const w = (t.current * 0.9 + i * 0.33) % 1; m.visible = sir > 0.25; m.position.set((i - 1) * 0.09 + (i - 1) * w * 0.1, 0.09 + Math.sin(w * Math.PI) * 0.09 - w * 0.06, 0.1); m.scale.set(0.011, 0.016, 0.011) })
  })
  return <group position={[0.655, Y(0.125), 0.13]}><group ref={r}>{hl.map(([n, g]) => <mesh key={n} geometry={g} material={efni[n]} />)}</group>{[0, 1, 2].map((i) => <mesh key={i} ref={(m) => { sveiti.current[i] = m }}><sphereGeometry args={[1, 12, 10]} /><meshPhysicalMaterial color="#bfe6ff" roughness={0.1} clearcoat={1} emissive="#6ac0ff" emissiveIntensity={0.4} fog={false} /></mesh>)}</group>
}

/** Þú: EPO, gyllt prótein með sykrukeðjum og hala af fleiri sameindum. */
function Epo({ L }: { L: Leikstada }) {
  const r = useRef<THREE.Group>(null), hali = useRef<THREE.InstancedMesh>(null), t = useRef(0), o = useMemo(() => new THREE.Object3D(), []), P = useMemo(() => Array.from({ length: 16 }, () => new THREE.Vector2(0.42, 0.5)), [])
  const efni = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffb21f', roughness: 0.28, clearcoat: 0.8, emissive: '#d86a00', emissiveIntensity: 0.5, envMapIntensity: 0.6, fog: false }), []), syk = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#fff3c8', roughness: 0.4, emissive: '#ffd98a', emissiveIntensity: 0.9, fog: false }), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), e = L.epo; t.current += dt; e.pulsar = Math.max(0, e.pulsar - dt * 3.4)
    if (r.current) { const s = 1 + 0.45 * e.pulsar + 0.04 * Math.sin(t.current * 4); r.current.position.set(e.x, Y(e.y), 0.13); r.current.scale.setScalar(s * (lokid(L.F) ? 0.75 : 1)); r.current.rotation.set(0.35 + 0.2 * Math.sin(t.current * 1.4), t.current * 1.6, THREE.MathUtils.clamp(-e.vx * 0.22, -0.7, 0.7)) }
    P.forEach((p, i) => { const f = i ? P[i - 1] : e, k = 1 - Math.exp(-dt * (i ? 26 : 30)); p.x += (f.x - p.x) * k; p.y += (f.y - p.y) * k; const a = t.current * 2.2 + i * 2.4, d = 0.03 + 0.0032 * i; o.position.set(p.x + Math.cos(a) * d, Y(p.y) + Math.sin(a) * d, 0.11 + 0.02 * Math.sin(a * 1.7)); o.rotation.set(0, 0, 0); o.scale.setScalar(0.0135 * (1 - i * 0.035)); o.updateMatrix(); hali.current!.setMatrixAt(i, o.matrix) })
    hali.current!.instanceMatrix.needsUpdate = true
  })
  return <><group ref={r}>{[[-0.017, -0.014, 0.1], [0.017, -0.012, -0.12], [-0.014, 0.016, -0.1], [0.016, 0.017, 0.12]].map(([x, z, a], i) => <mesh key={i} position={[x, i % 2 ? 0.006 : -0.006, z]} rotation={[a, 0, a]} material={efni} renderOrder={12}><capsuleGeometry args={[0.0165, 0.048, 8, 16]} /></mesh>)}
    {[[-0.045, 0.02, 0.01], [0.044, -0.014, 0.012], [0.02, 0.05, -0.02], [-0.022, -0.048, 0.016]].map((p, i) => <mesh key={i} position={p as [number, number, number]} material={syk}><sphereGeometry args={[0.0095, 14, 10]} /></mesh>)}</group>
    <instancedMesh ref={hali} args={[undefined, undefined, 16]} frustumCulled={false}><sphereGeometry args={[1, 14, 10]} /><primitive object={efni} attach="material" /></instancedMesh></>
}

/** Taugin á milli myndanna: EPO streymir frá nýrum göngumannsins í merginn, þéttar eftir því sem nýrun finna meiri súrefnisskort. */
function Straumur({ L, linsa }: { L: Leikstada; linsa: React.RefObject<THREE.Group | null> }) {
  const N = 46, sl = useMemo(() => new Slanga(36, 8), []), im = useRef<THREE.InstancedMesh>(null), efni = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ffd27a', transparent: true, opacity: 0.2, depthWrite: false, fog: false }), []), v = useMemo(() => [0, 1, 2, 3, 4].map(() => new THREE.Vector3()), []), o = useMemo(() => new THREE.Object3D(), []), t = useRef(0), epo = useRef(0.7)
  useFrame(({ camera, size }, dt) => {
    const u = utlit(size.width, size.height), F = L.F, [a, b, c, d, p] = v; t.current += dt; if (!linsa.current) return
    const vill = lokid(F) ? 0 : klemma((1.04 - burdur(F.hct, F.haed)) / 0.17); epo.current += (vill - epo.current) * Math.min(1, dt * 1.5)
    a.copy(L.mjodm); d.set(u.simi ? -0.16 : -0.45, LH / 2 + 0.02, 0.02); linsa.current.localToWorld(d)
    // Allt er reiknað frá myndavélinni svo boginn liggi mjúklega á milli dýptanna.
    b.copy(a).lerp(d, 0.3); b.y -= a.distanceTo(camera.position) * 0.012; if (u.simi) { b.set(-1, 0, 0).applyQuaternion(camera.quaternion).multiplyScalar(a.distanceTo(camera.position) * 0.13).add(a) } c.copy(d); c.y += d.distanceTo(camera.position) * (u.simi ? 0.07 : 0.075)
    const stad = (w: number, q: THREE.Vector3) => { const i = 1 - w; return q.set(0, 0, 0).addScaledVector(a, i * i * i).addScaledVector(b, 3 * i * i * w).addScaledVector(c, 3 * i * w * w).addScaledVector(d, w * w * w) }
    for (let i = 0; i < 36; i++) { stad(i / 35, p); p.toArray(sl.p, i * 3) }
    sl.uppfaera((w) => stad(w, p).distanceTo(camera.position) * 0.0042 * mjuk(0.02, 0.16, w)); efni.opacity = 0.1 + 0.14 * epo.current
    for (let i = 0; i < N; i++) { const w = (slembi(i, 3) + t.current * 0.22) % 1, s = slembi(i, 8) < 0.06 + 0.94 * epo.current ? 1 : 0; stad(w, p); o.position.copy(p); o.scale.setScalar(p.distanceTo(camera.position) * 0.0034 * s * mjuk(0.05, 0.14, w) * mjuk(1, 0.94, w)); o.updateMatrix(); im.current!.setMatrixAt(i, o.matrix) }
    im.current!.instanceMatrix.needsUpdate = true
  })
  return <><mesh geometry={sl.geo} material={efni} frustumCulled={false} renderOrder={8} /><instancedMesh ref={im} args={[undefined, undefined, N]} frustumCulled={false} renderOrder={9}><sphereGeometry args={[1, 10, 8]} /><meshBasicMaterial color={[1.9, 1.2, 0.35]} toneMapped={false} fog={false} /></instancedMesh></>
}

export function Mergur({ L }: { L: Leikstada }) {
  const r = useRef<THREE.Group>(null), { camera, size } = useThree()
  useFrame(() => {
    const g = r.current; if (!g) return; const u = utlit(size.width, size.height), px = (DYPT * TAN2) / size.height
    g.position.set((u.lx - size.width / 2) * px, (size.height / 2 - u.ly) * px, -DYPT).applyQuaternion(camera.quaternion).add(camera.position); g.quaternion.copy(camera.quaternion); g.scale.setScalar(u.lp * px); g.updateMatrixWorld()
  }, -0.5)
  return <><group ref={r}><pointLight position={[-0.3, 0.6, 1.4]} intensity={0.9} distance={7} decay={1.2} color="#ffe6d6" /><Bakhlid L={L} /><Bein /><Frumur L={L} /><Aed L={L} /><Epo L={L} /></group><Straumur L={L} linsa={r} /></>
}

