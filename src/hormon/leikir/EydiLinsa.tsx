import { useEffect, useMemo, useRef, type RefObject } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { useLikanskra } from '../../svid/net'
import { blodkorn } from '../Ahrif'
import { TAN2 } from './EydiLand'
import { utlit, type Leikstada } from './eydi-heimur'
import { DAELU_U, dokkt, HJARTA, hjartaU, KJARNI, klemma, lokid, N_GONG, raufU, SMIDI, teygja, VEGGUR } from './eydi-likan'

const DYPT = 1.6, GRUNNUR = 0.25, AED = 0.092
const LITUR = { adh: '#4fb4ff', ald: '#ffb52e', anp: '#ff7fb0' }
/** Natríumgöngin og kalíumgöngin í veggnum sem snýr að þvaginu, mitt á milli raufanna, og vatnsgöngin sem eru alltaf opin blóðmegin. */
const NA = [1, 3, 5].map((i) => (raufU(i) + raufU(i + 1)) / 2), KA = [0, 4].map((i) => (raufU(i) + raufU(i + 1)) / 2), UT = [0.145, 0.265, 0.395, 0.52, 0.64]
const naest = (l: number[], u: number) => l.reduce((a, b) => (Math.abs(b - u) < Math.abs(a - u) ? b : a))

const kassi = (b: number, h: number, r: number) => { const s = new THREE.Shape(), x = -b / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + b - r, y); s.quadraticCurveTo(x + b, y, x + b, y + r); s.lineTo(x + b, y + h - r); s.quadraticCurveTo(x + b, y + h, x + b - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s }
function Umgjord({ B }: { B: number }) {
  const g = useMemo(() => { const u = kassi(B + 0.05, 1.05, 0.1); u.holes.push(kassi(B - 0.012, 0.988, 0.075)); return new THREE.ExtrudeGeometry(u, { depth: 0.07, bevelEnabled: true, bevelThickness: 0.018, bevelSize: 0.012, bevelSegments: 5, curveSegments: 16 }) }, [B])
  return <mesh geometry={g} position={[0, 0, -0.03]}><meshPhysicalMaterial color="#c98a3c" metalness={0.75} roughness={0.32} clearcoat={0.4} envMapIntensity={1.3} emissive="#7a4410" emissiveIntensity={0.25} fog={false} /></mesh>
}

const SUDI = 'float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);} float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);} float fb(vec2 q){return .5*n(q)+.27*n(q*2.1)+.15*n(q*4.3)+.08*n(q*8.7);}'
/** Þvagið efst, fruman í miðjunni, saltur vefurinn undir henni og æðin neðst. Liturinn á þvaginu fylgir því hve mikið vatn er tekið úr því. */
function Bakhlid({ L, B }: { L: Leikstada; B: number }) {
  const r = useRef<THREE.Mesh>(null), g = useMemo(() => new THREE.ShapeGeometry(kassi(B - 0.01, 0.99, 0.076), 16), [B])
  const m = useMemo(() => new THREE.ShaderMaterial({
    uniforms: { t: { value: 0 }, d: { value: 0 }, B: { value: B }, m: { value: 0 }, a: { value: 0 }, th: { value: 0 } }, fog: false,
    vertexShader: 'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform float t,d,B,m,a,th;varying vec2 p;${SUDI}
      void main(){float v=p.y+.5,u=p.x/B+.5,x=p.x;
        float f1=fb(vec2(x*5.+.2*sin(t*.2),v*5.-t*.03)),f2=n(vec2(x*23.,v*23.+t*.2));vec3 fr=mix(vec3(.105,.035,.15),vec3(.33,.13,.36),f1*.9+.22*(v-.25));fr+=vec3(.12,.05,.1)*smoothstep(.62,.9,f2);fr*=.8+.55*smoothstep(.2,.75,v);
        float dd=clamp(d*(.45+.75*u),0.,1.);vec3 thv=mix(vec3(1.05,.88,.36),vec3(.62,.2,.012),smoothstep(0.,.9,dd));float st=fb(vec2(x*3.4-t*(.55+.35*a),v*17.));thv*=.72+.62*st;thv+=vec3(1.,.9,.6)*.35*smoothstep(.66,.8,fb(vec2(x*2.6-t*(.7+.4*a),v*30.)))*(1.-.6*dd);
        float tak=.985-.01*sin(x*9.)-.1*d*smoothstep(.1,1.,u);vec3 a2=mix(vec3(.2,.07,.2),vec3(.4,.17,.36),n(vec2(x*8.,v*8.)));thv=mix(thv,a2,smoothstep(tak-.008,tak+.004,v));
        vec3 ve=mix(vec3(.26,.075,.1),vec3(.42,.15,.16),fb(vec2(x*9.,v*14.)));float ae=.075*(1.+.3*m),e=abs(v-${AED.toFixed(3)});vec3 bl=mix(vec3(.5,.02,.05),vec3(.2,.004,.02),smoothstep(0.,ae,e));bl*=1.-.3*max(0.,th);ve=mix(bl,ve,smoothstep(ae-.004,ae+.006,e));ve+=vec3(.75,.2,.18)*exp(-pow((e-ae)*85.,2.))*.6;
        vec3 k=mix(ve,fr,smoothstep(${(GRUNNUR - 0.012).toFixed(3)},${(GRUNNUR + 0.012).toFixed(3)},v));k=mix(k,thv,smoothstep(${(VEGGUR - 0.01).toFixed(3)},${(VEGGUR + 0.01).toFixed(3)},v));
        vec2 j=vec2(.5*B-abs(p.x),.5-abs(p.y));k*=.6+.4*smoothstep(0.,.09,min(j.x,j.y));gl_FragColor=vec4(pow(k,vec3(1.75))*1.25,1.);}`,
  }), [B])
  useFrame(({ size }, dt) => {
    const F = L.F, k = Math.min(1, dt * 2.2), u = m.uniforms; u.d.value += (dokkt(F) - u.d.value) * k; u.m.value += (klemma(F.magn, -1, 1) - u.m.value) * k; u.t.value += dt * (lokid(F) ? 0.3 : 1); u.a.value = Math.min(1, F.anp); u.th.value = klemma(F.thett, -1, 1)
    // Bakhliðin er aðeins aftar og er stækkuð út frá miðju myndarinnar svo hún falli að rammanum.
    const e = utlit(size.width, size.height), f = (0.12 * e.lh * TAN2) / size.height; r.current?.scale.setScalar(1 + f); r.current?.position.set(((e.lx - size.width / 2) / e.lh) * f, ((size.height / 2 - e.ly) / e.lh) * f, -0.12)
  })
  return <mesh ref={r} geometry={g} material={m} />
}

const gongform = () => new THREE.LatheGeometry([[0.019, -0.055], [0.034, -0.05], [0.037, -0.036], [0.028, -0.012], [0.027, 0.012], [0.037, 0.036], [0.034, 0.05], [0.019, 0.055], [0.011, 0.03], [0.009, 0], [0.011, -0.03], [0.019, -0.055]].map(([x, y]) => new THREE.Vector2(x, y)), 26)
const plast = (color: string, em = 0.25, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.3, clearcoat: 0.7, emissive: color, emissiveIntensity: em, envMapIntensity: 0.6, fog: false, ...x })
/** Hvatberar til að fylla í frumuna. Dælan notar orkuna frá þeim. */
function Hvatberar({ B }: { B: number }) {
  const r = useRef<THREE.Group>(null), t = useRef(0), a = useMemo(() => plast('#c8506a', 0.12), []), b = useMemo(() => plast('#ff9a7a', 0.2), [])
  useFrame((_, dt) => { t.current += dt; r.current?.children.forEach((c, i) => { c.rotation.z = 0.6 - i * 0.9 + 0.08 * Math.sin(t.current * 0.7 + i * 2) }) })
  return <group ref={r}>{[[0.1, 0.41], [0.6, 0.44]].map(([u, v], i) => <group key={i} position={[(u - 0.5) * B, v - 0.5, -0.03]}><mesh material={a}><capsuleGeometry args={[0.03, 0.075, 10, 24]} /></mesh>{[-0.036, -0.012, 0.012, 0.036].map((y, j) => <mesh key={y} material={b} position={[j % 2 ? 0.006 : -0.006, y, 0.025]} rotation={[0, 0, Math.PI / 2 + (j % 2 ? 0.25 : -0.25)]}><capsuleGeometry args={[0.0045, 0.032, 6, 10]} /></mesh>)}</group>)}</group>
}
/** Hringur sem fyllist réttsælis frá toppnum. */
const hringefni = () => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, toneMapped: false, uniforms: { h: { value: 0 } }, vertexShader: 'varying float a;void main(){a=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform float h;varying float a;void main(){float x=fract(1.25-a);bool s=x<h;gl_FragColor=vec4(s?vec3(1.9,1.15,.25):vec3(.75,.6,.8),s?1.:.28);}' })

/** Fituhimnan: tvær raðir af kúlum. Þær víkja þar sem göng eða dælur sitja. */
function Himna({ L, B, v, nidri = false }: { L: Leikstada; B: number; v: number; nidri?: boolean }) {
  const N = Math.round(B * 38), im = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), []), s = useRef(new Float32Array(N).fill(1)), T = useRef(0), m = useMemo(() => plast(nidri ? '#e88f7c' : '#f0b48c', 0.12), [nidri])
  useFrame((_, dt) => {
    const F = L.F, a = im.current!, r = (B / N) * 0.56, gat: [number, number][] = []; T.current += dt
    if (nidri) { UT.forEach((q) => gat.push([q, 0.026])); F.daelur.forEach((d) => { if (d.bid < 1.5) gat.push([DAELU_U[d.i], 0.05]) }) } else { F.blodrur.forEach((b) => { if (b.a === 'vegg') gat.push([raufU(b.i), 0.034]) }); NA.forEach((q) => gat.push([q, 0.03])); KA.forEach((q) => gat.push([q, 0.022])) }
    for (let i = 0; i < N; i++) {
      const u = (i + 0.5) / N, autt = gat.some(([q, b]) => Math.abs(q - u) * B < b) ? 0 : 1, by = 0.004 * Math.sin(u * 14 + T.current * 1.6); s.current[i] += (autt - s.current[i]) * Math.min(1, dt * 14)
      for (const k of [0, 1]) { o.position.set((u - 0.5) * B, v - 0.5 + by + (k ? -1 : 1) * 0.0155, 0.01); o.scale.setScalar(r * s.current[i]); o.updateMatrix(); a.setMatrixAt(i * 2 + k, o.matrix) }
    }
    a.instanceMatrix.needsUpdate = true
  })
  return <instancedMesh ref={im} args={[undefined, undefined, N * 2]} material={m} frustumCulled={false}><sphereGeometry args={[1, 14, 10]} /></instancedMesh>
}

/** Blöðrurnar með vatnsgöngunum og göngin þegar þau eru komin í vegginn. op er hve opin hver göng eru, vatnið les það. */
function Blodrur({ L, B, op }: { L: Leikstada; B: number; op: RefObject<Float32Array> }) {
  const g = useMemo(gongform, []), blatt = useMemo(() => plast('#1a86ff', 0.45), []), skel = useMemo(() => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, vertexShader: 'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}', fragmentShader: 'varying vec3 n,v;void main(){vec3 N=normalize(n);float f=pow(1.-abs(dot(N,normalize(v))),1.8);float s=pow(max(0.,dot(N,normalize(vec3(-.4,.8,.75)))),40.);gl_FragColor=vec4(vec3(.22,.62,1.)*(.3+f*1.3)+s*1.4,.2+.75*f+s);}' }), [])
  const K = useRef<(THREE.Group | null)[]>([]), G = useRef<(THREE.Group | null)[]>([]), H = useRef<(THREE.Mesh | null)[]>([]), T = useRef(0)
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), t = (T.current += dt)
    L.F.blodrur.forEach((b, i) => {
      const k = K.current[i], q = G.current[i], h = H.current[i]; if (!k || !q || !h) return
      const inni = b.a !== 'vegg', s = (op.current[i] += ((inni ? 0 : 1) - op.current[i]) * Math.min(1, dt * (inni ? 9 : 12))), teyg = b.a === 'upp' ? 1.25 : 1, e = (b.a === 'grip' ? 1.18 : 1) * (1 - 0.7 * s), a = 0.03 * Math.sin(t * 3 + i)
      k.visible = inni; k.position.set((b.u - 0.5) * B, b.v - 0.5, b.a === 'grip' ? 0.09 : 0.045); k.scale.set((e / teyg) * (1 + a), e * teyg * (1 - a), e); k.rotation.z = 0.25 * Math.sin(t * 0.8 + i * 2)
      // Göngin skella upp í vegginn og titra þegar þau eru að fara.
      const skell = b.a === 'vegg' && b.s < 0.4 ? 0.35 * Math.sin(b.s * 28) * Math.exp(-b.s * 9) : 0, titra = b.a === 'vegg' && b.lif < 1.8 ? 0.0035 * Math.sin(t * 46) : 0
      q.visible = s > 0.02; q.position.set((raufU(i) - 0.5) * B + titra, VEGGUR - 0.5 - (1 - s) * 0.05, 0.03); q.scale.set(s * (1.12 - skell), s * (1.12 + skell), s * 1.12); q.rotation.y = t * 0.6
      const u = b.s / 0.5; h.visible = !inni && u < 1; h.position.set((raufU(i) - 0.5) * B, VEGGUR - 0.5, 0.06); h.scale.setScalar(0.03 + 0.09 * u); (h.material as THREE.MeshBasicMaterial).opacity = 0.9 * (1 - u)
    })
  })
  return <>{Array.from({ length: N_GONG }, (_, i) => <group key={i}>
    <group ref={(o) => { K.current[i] = o }}><mesh material={skel} renderOrder={13}><sphereGeometry args={[0.05, 26, 18]} /></mesh>{[0, 2.1, 4.2].map((a) => <mesh key={a} geometry={g} material={blatt} position={[Math.cos(a) * 0.034, Math.sin(a) * 0.034, 0.012]} rotation={[0.5, 0, a - Math.PI / 2]} scale={0.44} />)}</group>
    <group ref={(o) => { G.current[i] = o }}><mesh geometry={g} material={blatt} /></group>
    <mesh ref={(o) => { H.current[i] = o }} visible={false} renderOrder={14}><ringGeometry args={[0.86, 1, 36]} /><meshBasicMaterial color={[0.7, 1.6, 2.4]} transparent depthWrite={false} toneMapped={false} fog={false} /></mesh>
  </group>)}</>
}

/** Kjarninn er undinn upp eins og klukka. Þá fara skilaboð frá honum og ný dæla er smíðuð þar sem þau enda. */
function Kjarni({ L, B }: { L: Leikstada; B: number }) {
  const r = useRef<THREE.Mesh>(null), lykill = useRef<THREE.Group>(null), im = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), []), T = useRef(0), bogi = useMemo(hringefni, []), gull = useMemo(() => plast('#e9b04a', 0.18, { metalness: 0.7, roughness: 0.25 }), [])
  const m = useMemo(() => new THREE.ShaderMaterial({
    uniforms: { t: { value: 0 }, s: { value: 0 } }, fog: false, vertexShader: 'varying vec3 n,v,q;void main(){q=normalize(position);vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',
    fragmentShader: 'uniform float t,s;varying vec3 n,v,q;float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float k3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}void main(){vec3 N=normalize(n),V=normalize(v);float c=cos(s),z=sin(s);vec3 p=vec3(q.x*c+q.y*z,q.y*c-q.x*z,q.z);float a=k3(p*4.+t*.05)+.5*k3(p*9.),d=.5+.5*dot(N,normalize(vec3(-.4,.8,.6)));vec3 k=mix(vec3(.24,.1,.5),vec3(.62,.36,.95),smoothstep(.5,1.05,a))*(.45+.8*d);k+=vec3(.9,.6,1.)*.35*smoothstep(.18,.02,abs(sin(p.x*9.+3.*k3(p*3.))));k+=vec3(.7,.5,1.)*pow(1.-abs(dot(N,V)),2.4)*.8;k+=pow(max(0.,dot(N,normalize(normalize(vec3(-.4,.8,.7))+V))),50.)*.8;gl_FragColor=vec4(pow(k,vec3(1.7)),1.);}',
  }), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), F = L.F, t = (T.current += dt); m.uniforms.t.value = t; m.uniforms.s.value = F.snun * 0.5; bogi.uniforms.h.value = F.hladid
    r.current?.scale.setScalar(1 + 0.05 * F.snuV + 0.012 * Math.sin(t * 2)); if (lykill.current) lykill.current.rotation.z = F.snun
    let i = 0; for (const d of F.daelur) {
      const s = SMIDI - d.bid; if (d.bid <= 0 || s > 5.4) continue
      const x1 = (DAELU_U[d.i] - KJARNI.u) * B, y1 = GRUNNUR + 0.035 - KJARNI.v, hl = DAELU_U[d.i] < KJARNI.u ? -1 : 1
      for (let k = 0; k < 9; k++) { const w = klemma(s / 3.4 - k * 0.035), e = mjuk(0, 1, w), b = Math.sin(e * Math.PI); o.position.set(x1 * e + hl * 0.09 * b, y1 * e + 0.014 * Math.sin(k * 1.3 + t * 5) * b, 0.15 - 0.09 * e); o.scale.setScalar(0.0125 * mjuk(0, 0.06, w) * mjuk(5.4, 4.4, s)); o.updateMatrix(); im.current!.setMatrixAt(i++, o.matrix) }
    }
    im.current!.count = i; im.current!.instanceMatrix.needsUpdate = true
  })
  return <group position={[(KJARNI.u - 0.5) * B, KJARNI.v - 0.5, 0.02]}><mesh ref={r} material={m}><sphereGeometry args={[KJARNI.r, 48, 34]} /></mesh>
    <mesh material={bogi} position={[0, 0, 0.05]} renderOrder={14}><torusGeometry args={[KJARNI.r * 1.19, 0.0095, 10, 80]} /></mesh>
    <group ref={lykill} position={[0, 0, KJARNI.r + 0.015]}><mesh material={gull} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.018, 0.018, 0.06, 16]} /></mesh>{[-1, 1].map((c) => <mesh key={c} position={[c * 0.04, 0, 0.03]} scale={[1, 0.8, 1]} material={gull}><torusGeometry args={[0.027, 0.0105, 12, 28]} /></mesh>)}</group>
    <instancedMesh ref={im} args={[undefined, undefined, 45]} frustumCulled={false}><sphereGeometry args={[1, 12, 9]} /><meshBasicMaterial color={[1.9, 1.2, 0.35]} toneMapped={false} fog={false} /></instancedMesh></group>
}

/** Natríum- og kalíumdælurnar í himnunni blóðmegin. Hringurinn sýnir hve langt er í að dælan verði tilbúin. */
function Daelur({ L, B }: { L: Leikstada; B: number }) {
  const R = useRef<(THREE.Group | null)[]>([]), V = useRef<(THREE.Group | null)[]>([]), H = useRef<(THREE.Mesh | null)[]>([]), T = useRef(0), gull = useMemo(() => plast(LITUR.ald, 0.32), []), dokk = useMemo(() => plast('#d86a1c', 0.25), []), hr = useMemo(() => DAELU_U.map(hringefni), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), t = (T.current += dt), F = L.F
    DAELU_U.forEach((u, i) => {
      const d = F.daelur.find((q) => q.i === i), g = R.current[i], w = V.current[i], h = H.current[i]; if (!g || !w || !h) return
      const smid = d ? klemma(1 - d.bid / SMIDI) : 0, i2 = !!d && d.bid <= 0, til = !d ? 0 : i2 ? 1 : 0.25 + 0.45 * smid, s = g.scale.x + (til - g.scale.x) * Math.min(1, dt * 7); g.scale.setScalar(Math.max(0.0001, s)); g.visible = s > 0.02
      const ny = i2 && d.s < 0.6 ? 1 + 0.4 * Math.sin(d.s * 20) * Math.exp(-d.s * 6) : 1, k = i2 && !lokid(F) ? Math.sin(t * 5.2 * (1 - 0.6 * Math.min(1, F.anp)) + i) : 0; w.scale.setScalar(ny); w.rotation.z = 0.24 * k; w.children[0].position.x = -0.02 - 0.008 * k; w.children[1].position.x = 0.02 + 0.008 * k
      g.position.x = (u - 0.5) * B + (i2 && d.lif < 3 ? 0.003 * Math.sin(t * 40) : 0); h.visible = !!d && !i2; hr[i].uniforms.h.value = smid
    })
  })
  return <>{DAELU_U.map((u, i) => <group key={i}><group ref={(o) => { R.current[i] = o }} position={[(u - 0.5) * B, GRUNNUR - 0.5, 0.05]} scale={0.001}><group ref={(o) => { V.current[i] = o }}>{[-1, 1].map((c) => <mesh key={c} position={[c * 0.02, 0, 0]} rotation={[0, 0, c * 0.16]} material={c > 0 ? gull : dokk}><capsuleGeometry args={[0.022, 0.066, 10, 20]} /></mesh>)}<mesh position={[0, 0.052, 0.004]} scale={[1.25, 0.6, 0.9]} material={gull}><sphereGeometry args={[0.028, 20, 14]} /></mesh></group></group>
    <mesh ref={(o) => { H.current[i] = o }} position={[(u - 0.5) * B, GRUNNUR - 0.5, 0.09]} material={hr[i]} visible={false} renderOrder={14}><torusGeometry args={[0.062, 0.006, 8, 48]} /></mesh></group>)}
    {UT.map((u) => <mesh key={u} position={[(u - 0.5) * B, GRUNNUR - 0.5, 0.02]}><cylinderGeometry args={[0.016, 0.016, 0.058, 16, 1, true]} /><meshPhysicalMaterial color="#3a78b8" roughness={0.4} side={THREE.DoubleSide} emissive="#2a5a9a" emissiveIntensity={0.3} fog={false} /></mesh>)}</>
}

const strigi = (f: (x: CanvasRenderingContext2D) => void) => { const c = document.createElement('canvas'); c.width = c.height = 128; f(c.getContext('2d')!); const m = new THREE.CanvasTexture(c); m.colorSpace = THREE.SRGBColorSpace; return m }
const kulumynd = (a: string, b: string, t: string, fg: string) => strigi((x) => { const g = x.createRadialGradient(46, 40, 6, 64, 64, 60); g.addColorStop(0, '#fff'); g.addColorStop(0.2, a); g.addColorStop(0.45, a); g.addColorStop(1, b); x.fillStyle = g; x.beginPath(); x.arc(64, 64, 59, 0, 7); x.fill(); x.fillStyle = fg; x.font = '800 52px Poppins, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, 56, 72); x.font = '800 40px Poppins, sans-serif'; x.fillText('+', t.length > 1 ? 103 : 90, 48) })
const dropamynd = () => strigi((x) => { const g = x.createLinearGradient(30, 20, 90, 120); g.addColorStop(0, '#bfe9ff'); g.addColorStop(0.45, '#2fa4ff'); g.addColorStop(1, '#0a55c8'); x.fillStyle = g; x.beginPath(); x.moveTo(64, 5); x.bezierCurveTo(76, 40, 104, 56, 104, 82); x.arc(64, 82, 40, 0, Math.PI); x.bezierCurveTo(24, 56, 52, 40, 64, 5); x.fill(); x.fillStyle = 'rgba(255,255,255,.85)'; x.beginPath(); x.ellipse(47, 82, 8, 15, 0.35, 0, 7); x.fill() })
/** Efnin fara í kringum kjarnann en ekki í gegnum hann. */
const umKjarna = (u: number, v: number, B: number, r: number): [number, number] => { const du = (u - KJARNI.u) * B, dy = v - KJARNI.v, l = Math.max(0.02, Math.hypot(du, dy)), k = l < r ? r / l : 1; return [KJARNI.u + (du * k) / B, KJARNI.v + dy * k] }
/** Vatn, natríum og kalíum á ferð. Vatnið fer bara um opnu göngin og natríum bara þegar dæla gengur. */
function Efni({ L, B, op }: { L: Leikstada; B: number; op: RefObject<Float32Array> }) {
  const PV = 7, NV = N_GONG * PV + 46, NN = 56, NK = 28, V = useRef<THREE.InstancedMesh>(null), S = useRef<THREE.InstancedMesh>(null), K = useRef<THREE.InstancedMesh>(null), Bl = useRef<THREE.InstancedMesh>(null), X = useRef<THREE.InstancedMesh>(null), A = useRef<THREE.InstancedMesh>(null)
  const [vt, st, kt] = useMemo(() => [dropamynd(), kulumynd('#ffbe1c', '#d06a00', 'Na', '#3a1800'), kulumynd('#a56cff', '#4c1fb8', 'K', '#fff')], []), disk = useMemo(blodkorn, []), o = useMemo(() => new THREE.Object3D(), []), T = useRef({ t: 0, r: 0, an: 0 }), dv = useRef(new Float32Array(5)), fl = useMemo(() => Array.from({ length: 30 }, () => ({ a: 9, i: 0, u: 0, v: 0 })), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), F = L.F, q = T.current, a = Math.min(1, F.anp), dd = dokkt(F), t = (q.t += dt); q.r += dt * (0.85 + 0.6 * a)
    let iv = 0, is = 0, ik = 0; const setja = (m: THREE.InstancedMesh | null, i: number, u: number, v: number, s: number, z: number) => { o.position.set((u - 0.5) * B, v - 0.5, z); o.rotation.set(0, 0, 0); o.scale.setScalar(s); o.updateMatrix(); m!.setMatrixAt(i, o.matrix) }
    // Vatn um göngin: niður úr þvaginu, í gegnum frumuna og út um göngin blóðmegin.
    for (let i = 0; i < N_GONG; i++) {
      const e = op.current[i], u0 = raufU(i), ut = naest(UT, u0), hj = (slembi(i, 3) - 0.5) * 0.03
      for (let k = 0; k < PV; k++) {
        const w = (t * 0.42 + k / PV + slembi(i, 1)) % 1; let u = u0, v: number
        if (w < 0.2) { const f = w / 0.2; u = u0 - (1 - f) * 0.07; v = 0.9 - f * f * 0.09 } else if (w < 0.36) v = 0.81 - ((w - 0.2) / 0.16) * 0.13
        else if (w < 0.76) { const f = (w - 0.36) / 0.4; [u, v] = umKjarna(u0 + (ut - u0) * mjuk(0, 1, f) + hj * Math.sin(f * Math.PI), 0.68 - f * 0.4, B, KJARNI.r * 1.24) } else { const f = (w - 0.76) / 0.24; u = ut + 0.1 * f * f; v = 0.28 - f * 0.17 }
        setja(V.current, iv++, u, v, 0.025 * e * mjuk(0, 0.06, w) * mjuk(1, 0.92, w), 0.075)
      }
    }
    // Það sem eftir er í þvaginu. Droparnir verða færri eftir því sem lengra dregur þegar göngin eru opin.
    for (let i = 0; i < 46; i++) { const u = (slembi(i, 2) + q.r * 0.22 * (0.8 + 0.4 * slembi(i, 4))) % 1, til = klemma((1 - 0.95 * dd * mjuk(0.05, 0.75, u) - slembi(i, 6)) * 8); setja(V.current, iv++, u, 0.8 + slembi(i, 5) * 0.16 * (1 - 0.35 * dd * u) + 0.006 * Math.sin(t * 2 + i), 0.022 * til * mjuk(0, 0.04, u) * mjuk(1, 0.96, u), 0.03) }
    // Natríum: um göngin efst, í gegnum frumuna og út með dælunni. Kalíum fer á móti. ANP lokar göngunum.
    for (let i = 0; i < 5; i++) {
      const d = F.daelur.find((x) => x.i === i), til = d && d.bid <= 0 && d.s > 0.2 ? 1 : 0, e = (dv.current[i] += (til * (1 - 0.92 * a) - dv.current[i]) * Math.min(1, dt * 4)), pu = DAELU_U[i], n = naest(NA, pu), kk = naest(KA, pu)
      for (let k = 0; k < 6; k++) {
        const w = (t * 0.3 + k / 6 + i * 0.13) % 1; let u = n, v: number
        if (w < 0.16) { const f = w / 0.16; u = n - (1 - f) * 0.06; v = 0.88 - f * 0.08 } else if (w < 0.3) v = 0.8 - ((w - 0.16) / 0.14) * 0.12
        else if (w < 0.74) { const f = (w - 0.3) / 0.44; [u, v] = umKjarna(n + (pu - 0.012 - n) * mjuk(0, 1, f), 0.68 - 0.36 * f, B, KJARNI.r * 1.27) } else { const f = (w - 0.74) / 0.26; u = pu - 0.012 + 0.12 * f * f; v = 0.32 - 0.22 * mjuk(0, 1, f) }
        setja(S.current, is++, u, v, 0.029 * e * mjuk(0, 0.05, w) * mjuk(1, 0.93, w), 0.1)
      }
      for (let k = 0; k < 4; k++) {
        const w = (t * 0.2 + k / 4 + i * 0.21) % 1; let u: number, v: number
        if (w < 0.24) { const f = w / 0.24; u = pu + 0.014 - 0.06 * (1 - f); v = 0.1 + 0.2 * f } else if (w < 0.72) { const f = (w - 0.24) / 0.48; [u, v] = umKjarna(pu + 0.014 + (kk - pu - 0.014) * mjuk(0, 1, f), 0.3 + 0.38 * f, B, KJARNI.r * 1.27) } else { const f = (w - 0.72) / 0.28; u = kk + 0.12 * f * f; v = 0.68 + 0.18 * f }
        setja(K.current, ik++, u, v, 0.026 * e * mjuk(0, 0.05, w) * mjuk(1, 0.92, w), 0.095)
      }
    }
    for (let i = 0; i < 26; i++) { const u = (slembi(i, 12) + q.r * 0.2 * (0.8 + 0.4 * slembi(i, 14))) % 1, til = slembi(i, 16) < 0.34 + 0.6 * a - 0.045 * F.daelur.length ? 1 : 0; setja(S.current, is++, u, 0.805 + slembi(i, 15) * 0.14 * (1 - 0.4 * dd * u) + 0.005 * Math.sin(t * 1.7 + i), 0.0255 * til * mjuk(0, 0.04, u) * mjuk(1, 0.96, u), 0.035) }
    for (let i = 0; i < 8; i++) { const u = (slembi(i, 22) + q.r * 0.2) % 1; setja(K.current, ik++, u, 0.82 + slembi(i, 25) * 0.1, i < 2 ? 0.018 * mjuk(0, 0.04, u) * mjuk(1, 0.96, u) : 0, 0.034) }
    // Rauðkornin. Æðin víkkar með rúmmálinu og kornin þjappast saman þegar blóðið þéttist.
    const vi = 1 + 0.3 * klemma(F.magn, -1, 1), th = klemma(F.thett, -1, 1)
    for (let i = 0; i < 34; i++) { const u = (slembi(i, 31) + t * 0.09) % 1, an = slembi(i, 32) * 6.28, r = Math.sqrt(slembi(i, 33)) * 0.046 * vi; o.position.set((u - 0.5) * B, AED - 0.5 + Math.sin(an) * r, -0.05 + Math.cos(an) * 0.03); o.rotation.set(i + t * 0.7, i * 2, t * 0.5 + i); o.scale.setScalar(0.08 * klemma((0.62 + 0.3 * th - slembi(i, 34)) * 12)); o.updateMatrix(); Bl.current!.setMatrixAt(i, o.matrix) }
    // Saltkristallar í vefnum við æðina.
    for (let i = 0; i < 26; i++) { o.position.set((slembi(i, 41) - 0.5) * B, 0.19 + slembi(i, 42) * 0.035 - 0.5, 0); o.rotation.set(i, i * 2 + t * 0.2, i); o.scale.setScalar(0.0065 * (0.8 + 0.4 * Math.sin(t * 2.2 + i * 2))); o.updateMatrix(); X.current!.setMatrixAt(i, o.matrix) }
    // ANP frá gáttunum að himnunni blóðmegin. Þar sest það á viðtaka og boð inni í frumunni loka göngunum (GG 696).
    for (const e of L.atvik) if (e.t === 'anp') for (let k = 0; k < 8; k++) { const f = fl[q.an++ % 30]; f.a = -k * 0.035; f.i = k % 3; f.u = hjartaU(B) - 0.06 + (Math.random() - 0.5) * 0.05; f.v = HJARTA.v + 0.06 + (Math.random() - 0.5) * 0.08 }
    fl.forEach((f, i) => { f.a += dt; const w = klemma(f.a / 0.85), s = w * w * (3 - 2 * w), n = NA[f.i]; setja(A.current, i, f.u + (n - f.u) * s, f.v + (GRUNNUR - 0.03 - f.v) * s - 0.03 * Math.sin(w * Math.PI), f.a > 0 && f.a < 1.5 ? 0.0145 * mjuk(1.5, 1, f.a) : 0, 0.14) })
    for (const r of [V, S, K, Bl, X, A]) r.current!.instanceMatrix.needsUpdate = true
  })
  const kort = (r: RefObject<THREE.InstancedMesh | null>, n: number, m: THREE.Texture, rod: number) => <instancedMesh ref={r} args={[undefined, undefined, n]} frustumCulled={false} renderOrder={rod}><planeGeometry args={[2, 2]} /><meshBasicMaterial map={m} color={[1.25, 1.25, 1.25]} transparent depthWrite={false} fog={false} toneMapped={false} /></instancedMesh>
  return <>{kort(V, NV, vt, 11)}{kort(S, NN, st, 12)}{kort(K, NK, kt, 12)}
    <instancedMesh ref={Bl} args={[disk, undefined, 34]} frustumCulled={false}><meshPhysicalMaterial color="#e0262e" roughness={0.35} clearcoat={0.6} envMapIntensity={0.5} emissive="#a30c14" emissiveIntensity={0.5} fog={false} /></instancedMesh>
    <instancedMesh ref={X} args={[undefined, undefined, 26]} frustumCulled={false}><boxGeometry args={[2, 2, 2]} /><meshPhysicalMaterial color="#ffffff" roughness={0.15} emissive="#cfe6ff" emissiveIntensity={0.5} fog={false} /></instancedMesh>
    <instancedMesh ref={A} args={[undefined, undefined, 30]} frustumCulled={false} renderOrder={15}><sphereGeometry args={[1, 12, 9]} /><meshBasicMaterial color={[2.1, 0.75, 1.25]} toneMapped={false} fog={false} /></instancedMesh></>
}
/** Natríumgöngin með hlera sem ANP lokar og mjó kalíumgöng. */
function Hlid({ L, B }: { L: Leikstada; B: number }) {
  const T = useRef<(THREE.Mesh | null)[]>([]), g = useMemo(gongform, []), gult = useMemo(() => plast('#ffcf5a', 0.25), []), fj = useMemo(() => plast('#9a6af0', 0.25), []), bl = useMemo(() => plast(LITUR.anp, 0.7), []), k = useRef(0)
  useFrame((_, dt) => { k.current += ((L.F.anp > 0.08 ? 1 : 0) - k.current) * Math.min(1, dt * 7); T.current.forEach((m) => { if (m) { m.visible = k.current > 0.03; m.scale.set(1.15 * k.current, 0.75 * k.current, k.current) } }) })
  return <>{NA.map((u, i) => <group key={u} position={[(u - 0.5) * B, VEGGUR - 0.5, 0.03]}><mesh geometry={g} material={gult} scale={[0.88, 0.92, 0.88]} /><mesh ref={(m) => { T.current[i] = m }} position={[0, 0.036, 0.035]} material={bl}><sphereGeometry args={[0.032, 20, 14]} /></mesh></group>)}{KA.map((u) => <mesh key={u} geometry={g} material={fj} position={[(u - 0.5) * B, VEGGUR - 0.5, 0.025]} scale={[0.62, 0.85, 0.62]} />)}</>
}

const HLUTAR: Record<string, string> = { sleglaveggur: '#c8313a', vgattveggur: '#e0607a', hgattveggur: '#e0607a', lungnastofn: '#5f7fd0', vkransaed: '#ffb0a0', hkransaed: '#ffb0a0' }
/** Hjartað í kýrauga. Gáttirnar þenjast út þegar rúmmálið er mikið og þá má kreista ANP úr þeim. */
function Hjarta({ L, B }: { L: Leikstada; B: number }) {
  const { scene } = useLikanskra('./models/hjarta.glb'), r = useRef<THREE.Group>(null), G = useRef<Record<string, THREE.Group | null>>({}), t = useRef(0), ljomi = useRef<THREE.MeshBasicMaterial>(null), T = useRef(0)
  const hl = useMemo(() => { const u: [string, THREE.BufferGeometry, THREE.Vector3][] = []; scene.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh && HLUTAR[o.name]) { const g = m.geometry.clone(); g.computeBoundingBox(); const c = g.boundingBox!.getCenter(new THREE.Vector3()); g.translate(-c.x, -c.y, -c.z); u.push([o.name, g, c]) } }); return u }, [scene])
  useEffect(() => () => hl.forEach(([, g]) => g.dispose()), [hl])
  const efni = useMemo(() => Object.fromEntries(Object.entries(HLUTAR).map(([k, c]) => [k, plast(c, 0.16, { roughness: 0.4 })])), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), F = L.F, lit = klemma(-F.magn - 0.2); T.current += (teygja(F) - T.current) * Math.min(1, dt * 4); const th = T.current
    t.current = (t.current + dt * (1.15 + 1.1 * lit)) % 1; const u = t.current, slag = Math.exp(-(((u - 0.12) / 0.07) ** 2)) + 0.35 * Math.exp(-(((u - 0.32) / 0.05) ** 2)), kr = L.kreist, s = 0.2 * (1 + 0.1 * th - 0.1 * lit)
    r.current?.scale.set(s * (1 - 0.08 * slag + 0.12 * kr), s * (1 - 0.05 * slag - 0.12 * kr), s)
    for (const n of ['vgattveggur', 'hgattveggur']) { G.current[n]?.scale.setScalar(1 + 0.5 * th - 0.42 * kr * th + 0.05 * th * Math.sin(u * 6.28)); efni[n].emissiveIntensity = 0.16 + 0.5 * th }
    if (ljomi.current) ljomi.current.opacity = 0.18 + 0.8 * th * (0.6 + 0.4 * Math.sin(u * 6.28))
  })
  return <group position={[(hjartaU(B) - 0.5) * B, HJARTA.v - 0.5, 0.05]}><mesh><circleGeometry args={[HJARTA.r, 56]} /><meshBasicMaterial color="#24091a" fog={false} /></mesh><mesh position={[0, 0, 0.02]}><ringGeometry args={[HJARTA.r * 0.88, HJARTA.r * 0.985, 64]} /><meshBasicMaterial ref={ljomi} color={[1.7, 0.6, 1]} transparent toneMapped={false} fog={false} /></mesh><mesh position={[0, 0, 0.02]}><torusGeometry args={[HJARTA.r, 0.011, 14, 72]} /><meshPhysicalMaterial color="#c98a3c" metalness={0.75} roughness={0.3} envMapIntensity={1.3} emissive="#7a4410" emissiveIntensity={0.25} fog={false} /></mesh>
    <group position={[-0.012, 0.012, 0.14]}><group ref={r} rotation={[0.05, 0.16, 0]}>{hl.map(([n, g, c]) => <group key={n} position={c} ref={(o) => { G.current[n] = o }}><mesh geometry={g} material={efni[n]} /></group>)}</group></group></group>
}

/** Linsan er fest framan við myndavélina svo hún standi alltaf á sama stað á skjánum. */
export function Linsa({ L }: { L: Leikstada }) {
  const r = useRef<THREE.Group>(null), { camera, size } = useThree(), B = utlit(size.width, size.height).B, op = useRef(new Float32Array(N_GONG))
  useFrame(() => {
    const g = r.current; if (!g) return; const u = utlit(size.width, size.height), px = (DYPT * TAN2) / size.height
    g.position.set((u.lx - size.width / 2) * px, (size.height / 2 - u.ly) * px, -DYPT).applyQuaternion(camera.quaternion).add(camera.position); g.quaternion.copy(camera.quaternion); g.scale.setScalar(u.lh * px); g.updateMatrixWorld()
  }, -0.5)
  return <group ref={r}><pointLight position={[-0.3, 0.7, 1.3]} intensity={0.38} distance={4} decay={1.2} color="#fff0e0" /><group key={B.toFixed(3)}><Bakhlid L={L} B={B} /><Umgjord B={B} /><Hvatberar B={B} /><Himna L={L} B={B} v={VEGGUR} /><Himna L={L} B={B} v={GRUNNUR} nidri /><Efni L={L} B={B} op={op} /><Hlid L={L} B={B} /><Blodrur L={L} B={B} op={op} /><Kjarni L={L} B={B} /><Daelur L={L} B={B} /><Hjarta L={L} B={B} /></group></group>
}
