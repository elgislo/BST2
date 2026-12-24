import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk, slembi, Slanga, useVigra } from '../svid/Leiksvid'

/** Framvinda 0–1. Fasamörkin eru í Mitosa.tsx. */
export const timi = { p: 0, spilar: true, LENGD: 34 }
const TAU = Math.PI * 2
const v3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z)

/** Frumuhimnan er Cassini-ferill sem þrengist og slitnar. */
const LAG = /* glsl */ `
uniform float uA,uB,uSkil,uMid,uRad,uT,uMis;
vec3 lag(vec3 d){
  float ph=acos(clamp(abs(d.x),0.,1.)); vec2 yz=length(d.yz)>1e-5?normalize(d.yz):vec2(1.,0.);
  float a2=uA*uA,b4=uB*uB*uB*uB,c=cos(2.*ph),s=sin(2.*ph);
  float r=sqrt(max(0.,a2*c+sqrt(max(0.,b4-a2*a2*s*s))));
  vec3 p=vec3(sign(d.x)*r*cos(ph),yz*r*sin(ph));
  vec3 q=vec3(sign(d.x)*(uMid+uRad*cos(2.*ph)),yz*uRad*sin(2.*ph));
  p=mix(p,q,uSkil);
  p*=mix(1.,uMis,smoothstep(-.3,.3,p.x));
  return p*(1.+.012*sin(d.y*5.+uT*1.3)*sin(d.z*4.-uT));
}`
const LOK = '\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'
export function himnuefni() {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    uniforms: { uA: { value: 0 }, uB: { value: 3 }, uSkil: { value: 0 }, uMid: { value: 2.6 }, uRad: { value: 2.38 }, uT: { value: 0 }, uMis: { value: 1 } },
    vertexShader: `${LAG} varying vec3 n,v,l; varying float hl;
      void main(){ vec3 d=normalize(position); vec3 h1=normalize(abs(d.x)<.9?cross(d,vec3(1.,0.,0.)):cross(d,vec3(0.,1.,0.))); vec3 h2=cross(d,h1);
      vec3 a=lag(d),b=lag(normalize(d+h1*.01)),c=lag(normalize(d+h2*.01)); vec3 m=cross(b-a,c-a); n=normalize(normalMatrix*(length(m)>1e-9?normalize(m):d));
      hl=sign(d.x); l=a; vec4 p=modelViewMatrix*vec4(a,1.); v=normalize(-p.xyz); gl_Position=projectionMatrix*p; }`,
    fragmentShader: `uniform float uSkil; varying vec3 n,v,l; varying float hl;
      void main(){ if(uSkil>.001&&abs(hl)<.98) discard; float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.1);
      gl_FragColor=vec4(mix(vec3(.93,.42,.6),vec3(.65,.5,1.),smoothstep(-3.,3.,l.y)),.045+f*.75);${LOK}`,
  })
}
/** Kjarnahjúpur sem leysist upp í brot. */
export function hjupefni() {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uH: { value: 1 } },
    vertexShader: 'varying vec3 n,v,q;void main(){q=position;vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',
    fragmentShader: `uniform float uH;varying vec3 n,v,q;float ha(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      float no(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(ha(i),ha(i+vec3(1,0,0)),f.x),mix(ha(i+vec3(0,1,0)),ha(i+vec3(1,1,0)),f.x),f.y),mix(mix(ha(i+vec3(0,0,1)),ha(i+vec3(1,0,1)),f.x),mix(ha(i+vec3(0,1,1)),ha(i+vec3(1,1,1)),f.x),f.y),f.z);}
      void main(){float w=no(normalize(q)*5.);if(w>uH*1.05)discard;float f=pow(1.-abs(dot(normalize(n),normalize(v))),1.8);float por=smoothstep(.72,.8,no(normalize(q)*22.));
      gl_FragColor=vec4(vec3(.55,.45,1.)*(1.+por*.7),(.1+f*.7+por*.12)*min(1.,uH*2.));${LOK}`,
  })
}

// Tvö pör: litur segir frá hvoru foreldri, lengd hvort parið.
export const LITN = [{ c: '#e0264f', l: 1.05, m: 0.45 }, { c: '#2378e0', l: 1.05, m: 0.45 }, { c: '#e8701c', l: 0.68, m: 0.6 }, { c: '#1fae97', l: 0.68, m: 0.6 }]
const M = 44, KINETO = 8
export function flaekja(i: number, u: number, ut: THREE.Vector3) {
  const f = (k: number) => slembi(i * 9 + k, 11) * TAU, a = u * TAU
  ut.set(Math.sin(a * 1.3 + f(0)) + 0.6 * Math.sin(a * 3.1 + f(1)), Math.sin(a * 1.7 + f(2)) + 0.6 * Math.cos(a * 2.7 + f(3)), Math.cos(a * 1.5 + f(4)) + 0.6 * Math.sin(a * 3.7 + f(5)))
  return ut.multiplyScalar(0.95 * Math.min(1, 1.12 / ut.length()))
}
/** Geislaskautin byrja hlið við hlið ofan við kjarnann og enda hvort á sínum enda. */
function skaut(p: number) {
  const w = (Math.PI / 2) * (1 - mjuk(0.2, 0.36, p))
  return { x: Math.cos(w) * 2.35 + 0.18 + 0.3 * mjuk(0.6, 0.74, p), y: Math.sin(w) * 1.85 }
}

export default function MitosaSena() {
  const himna = useMemo(himnuefni, []), hj = useMemo(() => [hjupefni(), hjupefni(), hjupefni()], [])
  const litningar = useMemo(() => LITN.flatMap((l, i) => [0, 1].map((s) => ({
    ...l, i, s, sl: new Slanga(M, 9),
    stefna: v3(slembi(i, 21) - 0.5, slembi(i, 22) - 0.5, slembi(i, 23) - 0.5).normalize(),
    stadur: v3(Math.cos((i * TAU) / 4 + 0.6), Math.sin((i * TAU) / 4 + 0.6), (i % 2 ? 1 : -1) * 0.45).multiplyScalar(0.72),
  }))), [])
  const thraedir = useMemo(() => Array.from({ length: 26 }, (_, i) => ({ i, sl: new Slanga(20, 5) })), [])
  const skautG = useRef<THREE.Group>(null), hjG = useRef<THREE.Group>(null), kornG = useRef<THREE.Group>(null), hv = useRef<THREE.InstancedMesh>(null), allt = useRef<THREE.Group>(null)
  const spolan = useMemo(() => new THREE.MeshStandardMaterial({ color: '#d8d0ff', emissive: '#a99bff', emissiveIntensity: 0.5, transparent: true, opacity: 0, depthWrite: false }), [])
  const { o } = useVigra()
  const hvat = useMemo(() => Array.from({ length: 34 }, (_, i) => ({ p: v3(slembi(i) - 0.5, slembi(i, 1) - 0.5, slembi(i, 2) - 0.5).normalize().multiplyScalar(1.95 + slembi(i, 3) * 0.65), r: slembi(i, 4) * 6, h: i % 2 ? 1 : -1 })), [])
  const w = useMemo(() => ({ a: v3(), b: v3(), c: v3(), q: v3(), e: v3(), t: 0 }), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05)
    w.t += dt
    if (timi.spilar) { timi.p = Math.min(1, timi.p + dt / timi.LENGD); if (timi.p >= 1) timi.spilar = false }
    const p = timi.p
    // Lögun frumunnar
    const lengist = mjuk(0.6, 0.72, p), skora = mjuk(0.68, 0.92, p), slitin = mjuk(0.9, 0.96, p), sundur = mjuk(0.93, 1, p) * 0.35
    const b = 3 + 0.42 * Math.max(lengist * 0.4, skora), hu = himna.uniforms
    hu.uB.value = b; hu.uA.value = b * Math.min(0.9995, 0.62 * lengist + 0.38 * skora); hu.uSkil.value = slitin; hu.uMid.value = 2.42 + sundur; hu.uT.value = w.t
    const til = mjuk(0.74, 0.96, p), midja = (2.42 + sundur) * til + 2.05 * (1 - til)
    // Kjarnahjúpar og kjarnakorn
    const gamli = 1 - mjuk(0.34, 0.43, p), nyi = mjuk(0.79, 0.89, p)
    hj[0].uniforms.uH.value = gamli; hj[1].uniforms.uH.value = nyi; hj[2].uniforms.uH.value = nyi
    hjG.current?.children.forEach((m, i) => { m.visible = (i ? nyi : gamli) > 0.01; if (i) { m.position.x = (i === 1 ? -1 : 1) * midja; m.scale.setScalar(0.8) } })
    kornG.current?.children.forEach((m, i) => { m.scale.setScalar(0.34 * (i ? mjuk(0.86, 0.93, p) * 0.75 : 1 - mjuk(0.3, 0.4, p)) + 0.0001); if (i) m.position.set((i === 1 ? -1 : 1) * midja, 0.2, 0.15) })
    // Geislaskaut
    const sk = skaut(p), heim = mjuk(0.86, 0.96, p)
    skautG.current?.children.forEach((m, i) => { m.position.set((i ? 1 : -1) * (sk.x + (midja + 0.9 - sk.x) * heim), sk.y + 1.15 * heim, 0); m.rotation.y = w.t * 0.2 })
    // Litningar
    const thett = mjuk(0.18, 0.36, p), afritad = mjuk(0.06, 0.13, p), radast = mjuk(0.36, 0.47, p), dregst = mjuk(0.57, 0.73, p), losnar = mjuk(0.77, 0.9, p)
    for (const l of litningar) {
      const h = l.s ? 1 : -1, P = l.sl.p, w0 = (l.i * TAU) / 4 + 0.785, cy = Math.cos(w0), cz = Math.sin(w0)
      const dx = h * (0.13 + dregst * (sk.x - 0.42)), kast = Math.sin(w.t * 1.4 + l.i * 2) * 0.03 * radast * (1 - dregst), g = 1 - dregst * 0.55
      for (let j = 0; j < M; j++) {
        const u = j / (M - 1), s = u < l.m ? ((u - l.m) / l.m) * l.l * 0.8 : ((u - l.m) / (1 - l.m)) * l.l, as = Math.abs(s)
        // Þéttur litningur í prófasa
        w.a.copy(l.stadur).addScaledVector(l.stefna, s)
        w.a.x += h * 0.13 * Math.min(1, 0.45 + as * 0.9); w.a.y += Math.sin(s * 2.5 + l.i) * 0.1
        // Metafasaplata og anafasi: þráðhaftið fer á undan og armarnir dragast á eftir
        w.b.set(dx + kast - h * dregst * as * 0.85 + h * (1 - dregst) * 0.08 * Math.min(1, as * 3), cy * 0.95 * (1 - dregst * 0.35) + s * g * (0.2 - cz * 0.75), cz * 0.95 * (1 - dregst * 0.35) + s * g * cy * 0.75)
        w.a.lerp(w.b, radast)
        // Óþétt litni fyrir skiptingu og eftir hana
        flaekja(l.i, u, w.c)
        w.c.x += l.s * 0.09 * afritad; w.c.y += l.s * 0.07 * afritad; w.c.z += Math.sin(w.t * 0.5 + l.i) * 0.03
        w.q.copy(w.c).lerp(w.a, thett)
        if (losnar > 0) { flaekja(l.i, u, w.c).multiplyScalar(0.78); w.c.x += h * midja; w.a.x += h * (midja - sk.x + 0.3) * losnar; w.q.copy(w.a).lerp(w.c, losnar) }
        w.q.toArray(P, j * 3)
      }
      const thykkt = thett * (1 - losnar), synd = l.s && afritad < 0.01 ? 0.0001 : 1
      l.sl.uppfaera((u) => synd * (0.036 + 0.115 * thykkt * (1 - 0.45 * Math.exp(-(((u - l.m) / 0.05) ** 2)))))
    }
    // Spóluþræðir: átta í þráðhöft, hinir milli skauta
    spolan.opacity = 0.75 * mjuk(0.22, 0.34, p) * (1 - mjuk(0.8, 0.9, p))
    spolan.visible = spolan.opacity > 0.01
    const lengd = mjuk(0.24, 0.42, p), fest = mjuk(0.38, 0.45, p)
    for (const t of thraedir) {
      const P = t.sl.p, l = t.i < KINETO ? litningar[t.i] : null, h = l ? (l.s ? 1 : -1) : t.i % 2 ? 1 : -1, ax = h * sk.x
      if (l) w.e.fromArray(l.sl.p, Math.round(l.m * (M - 1)) * 3)
      else { const wi = ((t.i - KINETO) / 18) * TAU; w.e.set(-h * 0.7, Math.cos(wi) * 1.6, Math.sin(wi) * 1.6) }
      for (let j = 0; j < 20; j++) {
        const u = (j / 19) * (l ? fest : lengd), rr = l ? u : Math.sin((u * Math.PI) / 2), bu = l ? Math.sin(u * Math.PI) * 0.12 : 0
        P[j * 3] = ax + (w.e.x - ax) * u; P[j * 3 + 1] = sk.y + (w.e.y - sk.y) * rr + w.e.y * bu; P[j * 3 + 2] = w.e.z * (rr + bu)
      }
      t.sl.uppfaera(l ? 0.022 : 0.014)
    }
    if (hv.current) {
      const f = mjuk(0.6, 0.86, p)
      hvat.forEach((m, i) => {
        o.position.set(m.p.x + (m.h * (2.5 + sundur) - m.p.x * 0.55) * f, m.p.y * (1 - 0.42 * f) + Math.sin(w.t * 0.6 + i) * 0.06, m.p.z * (1 - 0.42 * f))
        o.rotation.set(m.r, m.r * 2 + w.t * 0.1, m.r * 3); o.scale.setScalar(1); o.updateMatrix(); hv.current!.setMatrixAt(i, o.matrix)
      })
      hv.current.instanceMatrix.needsUpdate = true
    }
    if (allt.current) allt.current.rotation.y = Math.sin(w.t * 0.18) * 0.28
  })
  const deili = <><cylinderGeometry args={[0.07, 0.07, 0.26, 12]} /><meshStandardMaterial color="#ffd27a" emissive="#ffb347" emissiveIntensity={0.45} /></>
  return (
    <group ref={allt}>
      {litningar.map((l, i) => <mesh key={i} geometry={l.sl.geo} frustumCulled={false}><meshPhysicalMaterial color={l.c} roughness={0.4} clearcoat={0.5} envMapIntensity={0.35} emissive={l.c} emissiveIntensity={0.12} /></mesh>)}
      {thraedir.map((t) => <mesh key={t.i} geometry={t.sl.geo} material={spolan} frustumCulled={false} renderOrder={1} />)}
      <group ref={skautG}>{[0, 1].map((i) => <group key={i}><mesh>{deili}</mesh><mesh position={[0.16, 0, 0.05]} rotation={[0, 0, Math.PI / 2]}>{deili}</mesh></group>)}</group>
      <group ref={hjG}>{hj.map((m, i) => <mesh key={i} material={m} renderOrder={2}><sphereGeometry args={[1.45, 48, 32]} /></mesh>)}</group>
      <group ref={kornG}>{[0, 1, 2].map((i) => <mesh key={i} position={[0.35, 0.3, 0.2]}><sphereGeometry args={[1, 24, 18]} /><meshPhysicalMaterial color="#7a5bd6" roughness={0.6} /></mesh>)}</group>
      <instancedMesh ref={hv} args={[undefined, undefined, 34]} frustumCulled={false}><capsuleGeometry args={[0.085, 0.24, 6, 12]} /><meshPhysicalMaterial color="#b8622e" roughness={0.5} envMapIntensity={0.3} /></instancedMesh>
      <mesh material={himna} renderOrder={4} frustumCulled={false}><icosahedronGeometry args={[1, 40]} /></mesh>
    </group>
  )
}
