import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { BRIS, BRISRAS, GALL, GALLRAS, GFRUMUR, KIRTLAR, MAGI, MRIO, PAP, PORTUR, ROR, SKEIF, brisR, magiR, ojafnt, rond, skeifR } from './malt-form'
import { N, orvun, hemlun, phAf, klemma, CAP } from './malt-likan'
import type { Stada } from './malt-stada'

const SRGB = `vec3 S(vec3 c){return pow(c,vec3(2.2));}`
const HASH = `float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return .5*nz(p)+.25*nz(p*2.1+3.)+.125*nz(p*4.3+7.);}`
const VAL = `vec3 vist(float ph){vec3 a=vec3(.84,.1,.11),b=vec3(.94,.27,.16),c=vec3(.99,.68,.23),d=vec3(.97,.88,.29),e=vec3(.66,.86,.31),f=vec3(.22,.76,.45),g=vec3(.17,.62,.85);
 if(ph<2.5)return mix(a,b,clamp((ph-1.)/1.5,0.,1.));if(ph<4.)return mix(b,c,(ph-2.5)/1.5);if(ph<5.)return mix(c,d,ph-4.);if(ph<6.)return mix(d,e,ph-5.);if(ph<7.)return mix(e,f,ph-6.);return mix(f,g,clamp(ph-7.,0.,1.));}`

/** Veggurinn að innan. uD er gagnaröndin eftir lengdinni: R sýra, G magn, B skemmd, A vörn. */
const VEGG = {
  v: `attribute float aU;attribute float aA;varying float vU;varying float vA;varying vec3 vN;varying vec3 vW;void main(){vU=aU;vA=aA;vN=normal;vW=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  f: `precision highp float;uniform sampler2D uD;uniform float uT,uKind,uLen,uAcid,uPuls;uniform vec3 uBase,uDeep;varying float vU;varying float vA;varying vec3 vN;varying vec3 vW;
${SRGB}${HASH}
void main(){
 vec4 d=texture2D(uD,vec2(vU,.5));float acid=clamp(d.r*1.2-.2,-.2,1.)+uAcid;
 float f1,f2;
 if(uKind<.5){float w=nz(vec2(vU*uLen*1.1,vA*2.))*2.2;f1=sin(vA*21.+w*3.+vU*uLen*.5);f2=nz(vec2(vU*uLen*6.,vA*14.));}
 else if(uKind<1.5){float w=nz(vec2(vU*uLen*2.,vA*3.));f1=sin(vU*uLen*38.+w*2.2+vA*1.6);f2=nz(vec2(vU*uLen*14.,vA*9.));}
 else {f1=sin(vU*uLen*14.+vA*3.);f2=nz(vec2(vU*uLen*8.,vA*8.));}
 vec3 N=normalize(-vN);N.xy+=vec2(f1*.16,f1*.1);N=normalize(N);
 float lam=max(dot(N,normalize(vec3(-.35,.5,.8))),0.);
 float edge=smoothstep(0.,.2,vA)*smoothstep(1.,.8,vA);
 vec3 base=mix(uDeep,uBase,.3+.7*(.5+.5*f1));
 vec3 col=base*(.38+.95*lam)*(.55+.45*edge)+.07*f2*uBase;
 col+=pow(max(dot(reflect(vec3(.35,-.5,-.8),N),vec3(0,0,1)),0.),12.)*.1;
 float pres=smoothstep(.0,.25,d.g);
 float hot=smoothstep(.4,.9,acid)*pres;
 col=mix(col,S(vec3(1.,.22,.1))*(.55+.35*sin(uT*6.+vU*40.)),.38*hot);
 float dm=d.b;float m=fbm(vec2(vU*uLen*16.,vA*11.));float q=dm*(.55+.9*m);
 col=mix(col,S(vec3(.5,.03,.07)),smoothstep(.12,.55,q)*.85);
 float ul=smoothstep(.62,.95,q);col=mix(col,S(vec3(.94,.84,.58)),ul*.95);col*=1.-.4*smoothstep(.4,.62,q)*(1.-ul);
 col+=S(vec3(.1,.55,.7))*d.a*.22*(.6+.4*sin(uT*3.+vU*60.));
 col+=uPuls*S(vec3(.9,.25,.3))*.15;
 gl_FragColor=vec4(col,1.);}`,
}
/** Vökvinn í skurðinum, litaður eftir pH. */
const VOKVI = {
  v: `attribute float aU;attribute float aV;varying float vU;varying float vV;varying vec3 vW;void main(){vU=aU;vV=aV;vW=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  f: `precision highp float;uniform sampler2D uD;uniform float uT,uMode,uLevel,uLen,uA,uFlow;varying float vU;varying float vV;varying vec3 vW;
${SRGB}${HASH}${VAL}
void main(){
 vec4 d=texture2D(uD,vec2(vU,.5));float dens,a;
 if(uMode>.5){float yl=uLevel+.035*sin(vW.x*6.+uT*2.1)+.02*sin(vW.x*11.-uT*3.);dens=smoothstep(yl+.03,yl-.03,vW.y);a=uA;}
 else{dens=smoothstep(.0,.55,d.g);a=d.r*1.2-.2;}
 float ph=clamp(7.-6.*a,1.,8.3);
 float depth=sqrt(max(0.,1.-vV*vV));
 float st=fbm(vec2(vU*uLen*2.2-uT*uFlow,vV*2.4+uT*.05));
 vec3 c=S(vist(ph))*(.62+.5*depth)*(.8+.4*st);
 c+=S(vec3(1.,.95,.8))*smoothstep(.93,1.,nz(vec2(vU*uLen*17.-uT*uFlow*4.,vV*8.)))*.5;
 float line=0.;if(uMode>.5){float yl=uLevel+.035*sin(vW.x*6.+uT*2.1)+.02*sin(vW.x*11.-uT*3.);line=smoothstep(.07,0.,abs(vW.y-yl));}
 c+=line*S(vec3(1.,.95,.85))*.6;
 float al=dens*(.74+.2*depth)*smoothstep(1.,.86,abs(vV));
 gl_FragColor=vec4(c,al);}`,
}
const RIM = {
  v: `attribute float aU;attribute float aS;varying float vS;varying float vU;void main(){vS=aS;vU=aU;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  f: `precision highp float;varying float vS;varying float vU;uniform vec3 uA,uB;void main(){vec3 c=mix(uA,uB,smoothstep(0.,1.,vS));c*=.9+.12*sin(vU*80.);gl_FragColor=vec4(c,1.);}`,
}
const SKUGGI = {
  v: `attribute float aS;varying float vS;void main(){vS=aS;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  f: `precision highp float;varying float vS;void main(){gl_FragColor=vec4(.02,0.,.02,.62*(1.-vS)*(1.-vS));}`,
}

const tex = () => { const d = new Uint8Array(N * 4), t = new THREE.DataTexture(d, N, 1, THREE.RGBAFormat); t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearFilter; t.wrapS = THREE.ClampToEdgeWrapping; t.needsUpdate = true; return t }
const lit = (h: string) => new THREE.Color(h)
const vegg = (D: THREE.Texture, kind: number, len: number, base: string, deep: string) => new THREE.ShaderMaterial({ vertexShader: VEGG.v, fragmentShader: VEGG.f, side: THREE.DoubleSide, uniforms: { uD: { value: D }, uT: { value: 0 }, uKind: { value: kind }, uLen: { value: len }, uAcid: { value: 0 }, uPuls: { value: 0 }, uBase: { value: lit(base) }, uDeep: { value: lit(deep) } } })
const vokvi = (D: THREE.Texture, mode: number, len: number) => new THREE.ShaderMaterial({ vertexShader: VOKVI.v, fragmentShader: VOKVI.f, transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uD: { value: D }, uT: { value: 0 }, uMode: { value: mode }, uLevel: { value: -9 }, uLen: { value: len }, uA: { value: 0.1 }, uFlow: { value: 0.4 } } })
const rimMat = () => new THREE.ShaderMaterial({ vertexShader: RIM.v, fragmentShader: RIM.f, side: THREE.DoubleSide, uniforms: { uA: { value: lit('#f0a39a') }, uB: { value: lit('#a8454c') } } })
const skuggiMat = () => new THREE.ShaderMaterial({ vertexShader: SKUGGI.v, fragmentShader: SKUGGI.f, transparent: true, depthWrite: false, side: THREE.DoubleSide })

/** Vökvastigið í maganum sem fall af rúmmáli. */
export const stigMagi = (vol: number) => -2.05 + 4.2 * Math.pow(klemma(vol / CAP), 0.82)

function Bakgrunnur() {
  const t = useMemo(() => {
    const c = document.createElement('canvas'); c.width = c.height = 1024; const x = c.getContext('2d')!
    const g = x.createRadialGradient(560, 470, 40, 520, 520, 760); g.addColorStop(0, '#5a1f2c'); g.addColorStop(0.55, '#2e0f1c'); g.addColorStop(1, '#10040c'); x.fillStyle = g; x.fillRect(0, 0, 1024, 1024)
    x.globalCompositeOperation = 'lighter'
    for (let i = 0; i < 42; i++) { const px = Math.random() * 1024, py = Math.random() * 1024, r = 40 + Math.random() * 130, gg = x.createRadialGradient(px, py, 0, px, py, r); gg.addColorStop(0, `rgba(${110 + Math.random() * 60},${30 + Math.random() * 30},${50 + Math.random() * 30},.16)`); gg.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gg; x.fillRect(px - r, py - r, r * 2, r * 2) }
    x.strokeStyle = 'rgba(190,60,70,.2)'; x.lineCap = 'round'
    for (let i = 0; i < 22; i++) { let px = Math.random() * 1024, py = Math.random() * 1024, a = Math.random() * 6.28; x.lineWidth = 2 + Math.random() * 3; x.beginPath(); x.moveTo(px, py); for (let j = 0; j < 14; j++) { a += (Math.random() - 0.5) * 0.7; px += Math.cos(a) * 34; py += Math.sin(a) * 34; x.lineTo(px, py) } x.stroke() }
    const tt = new THREE.CanvasTexture(c); tt.colorSpace = THREE.SRGBColorSpace; return tt
  }, [])
  return <mesh position={[-0.2, -0.2, -3.6]}><planeGeometry args={[30, 26]} /><meshBasicMaterial map={t} toneMapped={false} /></mesh>
}

/** Lifrin er aðeins umhverfi: dökkur bakgrunnur sem gallblaðran hvílir á. */
function Lifur() {
  const g = useMemo(() => {
    const s = new THREE.SphereGeometry(1, 72, 56), p = s.attributes.position as THREE.BufferAttribute, v = new THREE.Vector3()
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const k = 1 + 0.07 * Math.sin(v.x * 4.2 + v.y * 3.1) * Math.sin(v.z * 3.7 + v.x * 2.2) + 0.04 * Math.sin(v.y * 9 + v.x * 5); p.setXYZ(i, v.x * k * 2.9, v.y * k * 3.1, v.z * k * 1.0) }
    s.computeVertexNormals(); return s
  }, [])
  return <mesh geometry={g} position={[-6.0, 1.9, -2.6]} rotation={[0, 0, 0.18]}><meshStandardMaterial color="#6e2229" roughness={0.4} metalness={0.05} emissive="#240a0e" emissiveIntensity={0.6} /></mesh>
}

export function Likamar({ S }: { S: Stada }) {
  const A = useMemo(() => {
    const m = rond(MAGI, magiR, 90, 22), d = rond(SKEIF, skeifR, 150, 18), o = rond(MRIO, () => ROR, 30, 14), ms = rond(MAGI, magiR, 40, 4, 0.5), ds = rond(SKEIF, skeifR, 60, 4, 0.5)
    const T = { S: tex(), D: tex(), O: tex() }
    const mat = { vm: vegg(T.S, 0, 6.5, '#e3837b', '#7c2a36'), vd: vegg(T.D, 1, 7.5, '#e49a84', '#823036'), vo: vegg(T.O, 2, 3, '#d98478', '#722a32'), fm: vokvi(T.S, 1, 6.5), fd: vokvi(T.D, 0, 7.5), rim: rimMat(), sk: skuggiMat() }
    const bris = ojafnt(BRIS, brisR, 120, 22, 0.1, 1.5), brisras = new THREE.TubeGeometry(BRISRAS, 30, 0.05, 8), gallras = new THREE.TubeGeometry(GALLRAS, 30, 0.05, 8)
    return { m, d, o, ms, ds, T, mat, bris, brisras, gallras }
  }, [])
  const pb = useRef<THREE.MeshStandardMaterial>(null), gs = useRef<THREE.Mesh>(null), gk = useRef<THREE.Mesh>(null), gm = useRef<THREE.MeshStandardMaterial>(null), ring = useRef<THREE.Group>(null), ringM = useRef<THREE.MeshStandardMaterial>(null), gc = useRef<THREE.Group>(null)
  const cells = useRef<(THREE.Group | null)[]>([]), kirt = useRef<(THREE.Mesh | null)[]>([])
  const gf = useMemo(() => { const p: [number, number][] = [[0, 0], [0.04, 0.14], [0.1, 0.26], [0.2, 0.31], [0.4, 0.3], [0.65, 0.2], [0.85, 0.09], [1, 0.045]]; return new THREE.LatheGeometry(p.map(([y, r]) => new THREE.Vector2(r, y - 0.5)), 28) }, [])
  const ringQ = useMemo(() => { const f = MAGI.getTangentAt(1), n = new THREE.Vector3(-f.y, f.x, 0), b = new THREE.Vector3(0, 0, 1); return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(n, b.clone().negate(), f.clone().negate())) }, [])
  useEffect(() => () => { Object.values(A.mat).forEach((m) => m.dispose()); Object.values(A.T).forEach((t) => t.dispose()) }, [A])
  const v = useRef({ vol: 0.1, a: 0.4, ph: 0 })
  useFrame((st, dt) => {
    const M = S.M, t = st.clock.elapsedTime, V = v.current
    V.vol += (M.S + M.C - V.vol) * Math.min(1, dt * 5); V.a += (M.a - V.a) * Math.min(1, dt * 6); S.gv = V.vol
    const dd = A.T.D.image.data as Uint8Array, ss = A.T.S.image.data as Uint8Array
    for (let i = 0; i < N; i++) {
      const a = M.V[i] > 1e-3 ? M.Ma[i] / M.V[i] : 0
      dd[i * 4] = klemma((a + 0.2) / 1.2) * 255; dd[i * 4 + 1] = klemma(M.V[i] / 0.05) * 255; dd[i * 4 + 2] = klemma(M.dmg[i]) * 255; dd[i * 4 + 3] = klemma(M.vorn[i]) * 255
    }
    A.T.D.needsUpdate = true
    const a = klemma((V.a + 0.2) / 1.2) * 255
    for (let i = 0; i < N; i++) { ss[i * 4] = a; ss[i * 4 + 1] = 255; ss[i * 4 + 2] = 0; ss[i * 4 + 3] = 0 }
    A.T.S.needsUpdate = true
    const { mat } = A
    mat.vm.uniforms.uT.value = mat.vd.uniforms.uT.value = mat.vo.uniforms.uT.value = mat.fm.uniforms.uT.value = mat.fd.uniforms.uT.value = t
    mat.vm.uniforms.uAcid.value = klemma((V.a - 0.4) * 0.5, 0, 0.3); mat.vm.uniforms.uPuls.value = S.ljosMagi * 0.6
    mat.fm.uniforms.uLevel.value = stigMagi(V.vol) + 0.02 * Math.sin(t * 1.3); mat.fm.uniforms.uA.value = V.a
    if (pb.current) { pb.current.emissive.setRGB(0.08 * M.cck + 0.05, 0.09 * M.sec + 0.025, 0.1 * M.sec + 0.07 * M.cck + 0.02) }
    // gallblaðran
    const kr = M.inn.kreista && M.gb > 0.01 ? 0.5 + 0.5 * Math.sin(t * 14) : 0
    if (gs.current) gs.current.scale.set(1 - 0.08 * kr, 1 - 0.1 * kr - 0.1 * (1 - M.gb), 1 - 0.08 * kr)
    if (gk.current) { gk.current.scale.set(0.8, Math.max(0.05, 0.9 * M.gb), 0.8); gk.current.position.y = -0.46 + 0.45 * M.gb }
    if (gm.current) gm.current.emissiveIntensity = 0.5 + 0.9 * M.cck * (0.6 + 0.4 * Math.sin(t * 5)) + kr * 0.8
    // portvörðurinn herpist þegar haldið er á honum
    const hald = M.inn.portur ? 1 : 0
    S.ra += (hald - S.ra) * Math.min(1, dt * 8)
    if (ring.current) ring.current.scale.setScalar(1 - 0.35 * S.ra + 0.04 * Math.sin(t * 2))
    if (ringM.current) ringM.current.emissiveIntensity = 0.3 + 1.4 * S.ra + 0.5 * M.cck
    // G-frumurnar
    const hem = hemlun(M), orv = orvun(M)
    cells.current.forEach((c, k) => {
      if (!c) return
      const hl = M.g[k] * orv, bunin = hl > 0.2 && hem > 0.15, haldid = M.inn.gastrin === k
      const s = (0.9 + 0.35 * hl) * (1 + 0.12 * Math.sin(t * (bunin ? 7 : 2) + k)) * (haldid ? 1.2 : 1)
      c.scale.setScalar(s)
      const mm = (c.children[0] as THREE.Mesh).material as THREE.MeshStandardMaterial, rg = c.children[2] as THREE.Mesh
      mm.emissive.setRGB(bunin ? 1 : 0.15, bunin ? 0.22 : 0.15, bunin ? 0.5 : 0.2); mm.emissiveIntensity = bunin ? 0.8 + 0.9 * hl : 0.3; mm.color.setRGB(bunin ? 0.95 : 0.45, bunin ? 0.3 : 0.4, bunin ? 0.55 : 0.5)
      const ph = (t * 1.7 + k * 0.3) % 1; rg.visible = bunin; rg.scale.setScalar(1 + 0.35 * ph); const rm = rg.material as THREE.MeshBasicMaterial; rm.opacity = bunin ? 0.8 * (1 - ph) : 0
    })
    kirt.current.forEach((k) => { if (k) (k.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.15 + S.ljosMagi * 2 })
    S.ljosMagi = Math.max(0, S.ljosMagi - dt * 1.5)
    void phAf
  })
  return (
    <group>
      <Bakgrunnur /><Lifur />
      {/* skuggar */}
      <mesh geometry={A.ms.rim} material={A.mat.sk} position={[0, 0, -0.9]} /><mesh geometry={A.ds.rim} material={A.mat.sk} position={[0, 0, -0.9]} />
      {/* bris */}
      <mesh geometry={A.bris}><meshStandardMaterial ref={pb} color="#d6a07a" roughness={0.5} metalness={0.02} emissive="#000000" emissiveIntensity={1} /></mesh>
      <mesh geometry={A.brisras}><meshStandardMaterial color="#f3e0b0" roughness={0.4} emissive="#503820" emissiveIntensity={0.3} /></mesh>
      <mesh geometry={A.gallras}><meshStandardMaterial color="#6fa83c" roughness={0.4} emissive="#2c5a14" emissiveIntensity={0.6} /></mesh>
      {/* gallblaðra */}
      <group ref={gc} position={[GALL.x, GALL.y, GALL.z]} rotation={[0, 0, 0.5]}>
        <mesh ref={gs} geometry={gf}><meshStandardMaterial ref={gm} color="#2f8a3c" roughness={0.25} metalness={0.1} transparent opacity={0.82} emissive="#3a8a14" emissiveIntensity={0.6} /></mesh>
        <mesh ref={gk} geometry={gf} position={[0, -0.1, 0.02]}><meshBasicMaterial color="#b6f050" transparent opacity={0.85} /></mesh>
      </group>
      {/* magi, skeifugörn, vélinda */}
      <mesh geometry={A.m.geo} material={A.mat.vm} /><mesh geometry={A.m.fluid} material={A.mat.fm} renderOrder={2} /><mesh geometry={A.m.rim} material={A.mat.rim} />
      <mesh geometry={A.d.geo} material={A.mat.vd} /><mesh geometry={A.d.fluid} material={A.mat.fd} renderOrder={2} /><mesh geometry={A.d.rim} material={A.mat.rim} />
      <mesh geometry={A.o.geo} material={A.mat.vo} /><mesh geometry={A.o.rim} material={A.mat.rim} />
      {/* portvörðurinn */}
      <group ref={ring} position={[PORTUR.x, PORTUR.y, 0.01]} quaternion={ringQ}><mesh><torusGeometry args={[0.31, 0.075, 10, 26, Math.PI]} /><meshStandardMaterial ref={ringM} color="#c9667a" roughness={0.35} emissive="#7ad03a" emissiveIntensity={0.3} /></mesh></group>
      {/* G-frumur og kirtlar á bakveggnum */}
      {GFRUMUR.map((p, k) => <group key={k} ref={(e) => { cells.current[k] = e }} position={[p.x, p.y, 0.16]}>
        <mesh><sphereGeometry args={[0.13, 20, 16]} /><meshStandardMaterial color="#f06aa0" roughness={0.3} emissive="#ff3a80" emissiveIntensity={0.6} /></mesh>
        <mesh position={[0.025, 0.03, 0.1]}><sphereGeometry args={[0.04, 10, 8]} /><meshBasicMaterial color="#fff2f6" /></mesh>
        <mesh position={[0, 0, 0.05]}><ringGeometry args={[0.17, 0.2, 28]} /><meshBasicMaterial color="#ff7ab8" transparent opacity={0.8} depthWrite={false} /></mesh>
      </group>)}
      {KIRTLAR.map((p, k) => <mesh key={k} ref={(e) => { kirt.current[k] = e }} position={[p.x, p.y, p.z + 0.02]} rotation={[0, 0, k]}><sphereGeometry args={[0.09, 12, 10]} /><meshStandardMaterial color="#6a1a2a" roughness={0.6} emissive="#ffb030" emissiveIntensity={0.15} /></mesh>)}
      <mesh position={[PAP.x + 0.02, PAP.y, PAP.z - 0.3 + 0.0]}><sphereGeometry args={[0.1, 12, 10]} /><meshStandardMaterial color="#f0c870" roughness={0.4} emissive="#a06a10" emissiveIntensity={0.6} /></mesh>
    </group>
  )
}
