import { useEffect, useLayoutEffect, useMemo, useRef, type RefObject } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { agnamagn, erHratt, FLETT, HULA, HULUR, maelaRamma, nullaRamma, rolegt, useAgnir } from './agnastilling'
import { HR, hr } from './hradi'

/** Agnir sem búa í sama rými og líkanið. Þær sitja á yfirborði þess og fylgja því, verða að ljósi, vökva eða boðum
 *  þegar eitthvað gerist og raða sér í næsta líkan þegar skipt er um mynd. Skjákortið reiknar staðinn. */
export interface Straumur {
  /** Leiðin. Fjórða talan er vídd straumsins á þeim stað, 1 ef henni er sleppt. */ p: number[][]; litur: string
  /** 0 til 1. Agnir sem eru ekki í straumnum hvíla á líkaninu. */ magn?: number; /** Ferðir á sekúndu. */ hradi?: number
  /** Mesta frávik frá leiðinni. */ d?: number | [number, number, number]; /** Agnirnar fara utan á rörinu en ekki inni í því. */ utan?: boolean
  /** Brotin lína en ekki mjúk. */ beint?: boolean; /** Hlutdeild í ögnunum. */ hluti?: number; staerd?: number; /** Styrkur ljóssins, lægri þar sem margar agnir leggjast saman. */ gegn?: number
  /** Ein ferð í hvert sinn sem n hækkar. */ skot?: { n: number; bid: number; lengd: number; dreif: number }
}
const N = 7000, MH = 256, LH = 32, LB = 68, NP = 64, NF = 16
const VS = `
attribute vec3 aN,aC,aFra;attribute vec4 aS;
uniform sampler2D tM,tL;uniform float uT,uM,uTau,uSp,uD,uR,uF,uBy,uSv,uFr;uniform vec3 uMi;uniform vec2 uB;uniform vec4 uFi[${NF}];
varying vec3 c;varying float a;
vec3 att(float s){float z=fract(s*3571.3)*2.-1.,w=fract(s*5231.7)*6.2832,r=sqrt(1.-z*z);return vec3(r*cos(w),r*sin(w),z);}
void main(){
  int m=int(aS.y);float s=aS.x,h=aS.w;
  mat4 M=mat4(texelFetch(tM,ivec2(0,m),0),texelFetch(tM,ivec2(1,m),0),texelFetch(tM,ivec2(2,m),0),texelFetch(tM,ivec2(3,m),0));
  vec3 w=(M*vec4(position,1.)).xyz,n=normalize(mat3(M)*aN+1e-6),q=w/uR*3.;
  float laus=max(0.,h-.74)*3.85,W=0.,e=1.,st=1.,sk=.8;
  vec3 sv=vec3(sin(q.y*2.1+uT*.6+s*5.)+cos(q.z*1.7-uT*.4),sin(q.z*2.3+uT*.5+s*4.)+cos(q.x*1.9+uT*.3),sin(q.x*2.2-uT*.5+s*6.)+cos(q.y*1.6+uT*.4));
  sv-=n*dot(sv,n);
  w+=n*uR*(.006+.17*laus*laus*(.7+.3*sin(uT*.7+s*40.)))+sv*uR*(.01+.05*laus);
  // Við líffæri eru sumar lausu agnanna á floti í rýminu í kringum líkanið.
  float fl=aS.z<0.?step(.74,h)*step(fract(s*6173.1),uSv*.62):0.;
  if(fl>0.){float g=fract(s*4421.9);w=uMi+att(s*.7+.11)*uR*(1.25+1.75*g)+uR*.16*vec3(sin(uT*.23+s*70.),sin(uT*.31+s*110.),cos(uT*.27+s*90.));}
  vec3 lit=mix(aC,vec3(.74,.62,1.),fl*.55);
  if(aS.z>=0.){
    int l=int(aS.z);vec4 A=texelFetch(tL,ivec2(${NP},l),0),B=texelFetch(tL,ivec2(${NP + 1},l),0),C=texelFetch(tL,ivec2(${NP + 2},l),0),E=texelFetch(tL,ivec2(${NP + 3},l),0);
    float h2=fract(s*977.1),h3=fract(s*7919.3),u;
    if(E.x>0.){u=(C.x-E.y-h3*E.w)/E.z;W=step(0.,u)*step(u,1.)*step(h2,A.w);}
    else{u=fract(h3+uT*B.w*(.8+.4*s));W=smoothstep(h2,h2+.05,A.w*1.05);}
    u=clamp(u,0.,1.);float k=u*${NP - 1}.;int i=int(min(k,${NP - 2}.));vec4 P=mix(texelFetch(tL,ivec2(i,l),0),texelFetch(tL,ivec2(i+1,l),0),k-float(i));
    vec3 d=att(s)*B.xyz*P.w*(C.y>.5?.92+.25*h:pow(h,.4));
    w=mix(w,P.xyz+d,W);lit=mix(lit,A.rgb,W);e=mix(1.,smoothstep(0.,.05,u)*smoothstep(1.,.95,u),W);st=C.z;sk=C.w;
  }
  vec4 v=viewMatrix*vec4(w,1.);
  // Nýtt spjald um sama líkan: ljósbylgja fer yfir agnirnar frá vinstri til hægri.
  vec4 pv=projectionMatrix*v;float bb=(pv.x/pv.w*.5+.5)+.12*pv.y/pv.w-(uBy*1.7-.35),by=uBy<1.?exp(-bb*bb*70.):0.;
  v.xyz+=normalize(mat3(viewMatrix)*n)*uR*.09*by*(.3+h);
  float f=1.-abs(dot(normalize(mat3(viewMatrix)*n),normalize(v.xyz))),D=-v.z,t=smoothstep(s*.4,s*.4+.6,uM);
  // Á ferð á milli líkana: fyrst springa agnirnar út frá því gamla og leita svo hver á sinn stað.
  vec3 ut=aFra+att(s+.37)*(-aFra.z)*uSp*(.25+1.1*h)*(1.-exp(-4.2*uTau))+.02*(-aFra.z)*vec3(sin(uTau*2.+s*50.),cos(uTau*1.7+s*70.),0.)*min(1.,uTau);
  v.xyz=mix(ut,v.xyz,t);
  gl_Position=projectionMatrix*v;
  vec2 x=(gl_Position.xy/gl_Position.w*.5+.5)*uB,y=vec2(0.);
  for(int i=0;i<${NF};i++){vec2 g=x-uFi[i].xy;y+=uFi[i].zw*exp(-dot(g,g)/uFr)*(.55+.9*h);}
  y*=min(1.,40./max(1.,length(y)));
  gl_Position.xy+=y/uB*2.*gl_Position.w;
  float hv=mix((.07+.75*f*f)*(.65+.35*sin(uT*2.+s*90.)),.6*(.6+.4*sin(uT*1.6+s*60.)),step(.74,h));
  hv=mix(hv,.75*(.55+.45*sin(uT*.9+s*80.)),fl);
  float bl=exp(-2.2*uTau);a=mix(.78+.12*bl,mix(hv,sk,W)*e+by*.75,t)*uF;
  c=mix(mix(lit,vec3(.55,.38,1.),.45)*(1.15+.35*bl),mix(lit,vec3(.78,.66,1.),by*.7),t);
  gl_PointSize=uD*mix(3.+1.2*bl,mix(1.5+1.1*s+fl*(.6+1.7*fract(s*811.7)),(2.1+1.5*s)*st,W),t)*(1.+.9*by)*mix(1.,clamp(uR*4.5/max(.01,-v.z),.75,1.5),t);
  if(a<.004)gl_Position=vec4(2.,2.,2.,1.);
}`
const FS = 'varying vec3 c;varying float a;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;gl_FragColor=vec4(c,a*(1.-r*r*.75));}'

/** Jafnt bil á milli punkta, mjúk ferill eða brotin lína. */
function rod(p: number[][], beint: boolean, ut: Float32Array, o: number) {
  let P = p
  if (!beint && p.length > 2) { const c = new THREE.CatmullRomCurve3(p.map((x) => new THREE.Vector3(x[0], x[1], x[2])), false, 'centripetal'), v = new THREE.Vector3(), n = (p.length - 1) * 10; P = Array.from({ length: n + 1 }, (_, i) => { c.getPoint(i / n, v); const k = (i / n) * (p.length - 1), a = Math.min(p.length - 2, Math.floor(k)), w0 = p[a][3] ?? 1, w1 = p[a + 1][3] ?? 1; return [v.x, v.y, v.z, w0 + (w1 - w0) * (k - a)] }) }
  const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1], P[i][2] - P[i - 1][2]))
  const alls = L[L.length - 1] || 1; let j = 0
  for (let i = 0; i < NP; i++) { const l = (i / (NP - 1)) * alls; while (j < P.length - 2 && L[j + 1] < l) j++; const k = Math.min(1, (l - L[j]) / (L[j + 1] - L[j] || 1)); for (let q = 0; q < 4; q++) { const a = P[j][q] ?? 1, b = P[j + 1][q] ?? 1; ut[o + i * 4 + q] = a + (b - a) * k } }
}
interface Flot { m: THREE.Mesh; /** Agnirnar sem sitja á honum. */ i: number[]; ver: number }
const falinn = (m: THREE.Object3D) => { for (let o: THREE.Object3D | null = m; o; o = o.parent) if (!o.visible) return true; return false }
interface Forrit { programs?: Map<string, { isReady(): boolean }> }
/** -1 ef flöturinn er farinn úr senunni eða falinn. */
const stadaVer = (m: THREE.Mesh) => (!m.parent || falinn(m) || !m.geometry?.attributes?.position ? -1 : (m.geometry.attributes.position as THREE.BufferAttribute).version + ((m as THREE.InstancedMesh).isInstancedMesh ? (m as THREE.InstancedMesh).instanceMatrix.version * 4096 : 0))
/** Fletir sem agnir geta sest á. Gegnsætt ljós og ósýnilegir smellifletir eru ekki með. */
function fletir(rot: THREE.Object3D) {
  const u: THREE.Mesh[] = []
  rot.traverseVisible((o) => { const m = o as THREE.Mesh, e = m.material as THREE.Material; if (!m.isMesh || Array.isArray(m.material) || !m.geometry.attributes.position || e.opacity < 0.05 || e.blending === THREE.AdditiveBlending) return; if (((m as THREE.InstancedMesh).count ?? 1) > 0) u.push(m) })
  return u.slice(0, MH)
}
const grar = new THREE.Color('#aa88ff')
function litur(m: THREE.Mesh, c: THREE.Color) {
  const e = m.material as THREE.MeshStandardMaterial & THREE.ShaderMaterial
  if (e.uniforms?.c?.value?.isColor) c.copy(e.uniforms.c.value as THREE.Color); else if (e.map) c.set('#6fa4cc'); else if (e.color) c.copy(e.color); else c.copy(grar)
  return c
}
const bjart = (c: THREE.Color) => { const m = Math.max(c.r, c.g, c.b, 0.02); return c.multiplyScalar(Math.max(1, 0.62 / m)).lerp(grar, 0.22) }

export function Agnahjupur({ rot, sena, lykill, stor, straumar, lifandi, hreint = false, svif = 0, springa = 0, fjarlaegd }: { /** Líkanið er að leysast upp, 2 ef nýr hluti tekur við. Það næsta kemur þegar sena breytist. */ springa?: 0 | 1 | 2;
  rot: RefObject<THREE.Group | null>; /** Nýtt líkan þegar þetta breytist. */ sena: string; /** Nýtt spjald. */ lykill: string; /** Ný umferð þegar þetta breytist: þá er sprengingin stærri. */ stor: number
  straumar: Straumur[]; /** Leiðir sem hreyfast í hverjum ramma, í sömu röð og straumar. */ lifandi?: () => number[][][]; /** Engar agnir eftir að myndin er komin. */ hreint?: boolean; /** Lausar agnir í kringum líkanið, 0 til 1. */ svif?: number; fjarlaegd: number
}) {
  const { gl, camera, size, scene } = useThree(); useAgnir(); gl.debug.checkShaderErrors = import.meta.env.DEV
  const Q = useMemo(() => {
    const f = (k: number) => new THREE.BufferAttribute(new Float32Array(N * k), k), g = new THREE.BufferGeometry(), A = { p: f(3), n: f(3), c: f(3), fra: f(3), s: f(4) }
    g.setAttribute('position', A.p); g.setAttribute('aN', A.n); g.setAttribute('aC', A.c); g.setAttribute('aFra', A.fra); g.setAttribute('aS', A.s)
    const S = A.s.array as Float32Array, F = A.fra.array as Float32Array, C = A.c.array as Float32Array
    for (let i = 0; i < N; i++) { S.set([Math.random(), 0, -1, Math.random()], i * 4); const z = Math.random() * 2 - 1, w = Math.random() * 6.283, r = Math.sqrt(1 - z * z), d = fjarlaegd; F.set([r * Math.cos(w) * d * 0.13, r * Math.sin(w) * d * 0.13, -d + z * d * 0.13], i * 3); C.set([0.4, 0.25, 1], i * 3) }
    const tex = (b: number, h: number) => { const t = new THREE.DataTexture(new Float32Array(b * h * 4), b, h, THREE.RGBAFormat, THREE.FloatType); t.needsUpdate = true; return t }, tM = tex(4, MH), tL = tex(LB, LH)
    const u = { tM: { value: tM }, tL: { value: tL }, uT: { value: 0 }, uM: { value: 0 }, uTau: { value: 0 }, uSp: { value: 0.1 }, uD: { value: 1 }, uR: { value: 3 }, uF: { value: erHratt() ? 0 : 1 }, uBy: { value: 1 }, uSv: { value: 0 }, uFr: { value: 800 }, uMi: { value: new THREE.Vector3() }, uB: { value: new THREE.Vector2(1, 1) }, uFi: { value: Array.from({ length: NF }, () => new THREE.Vector4(-999, -999, 0, 0)) } }
    const m = new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })
    const p = new THREE.Points(g, m); p.frustumCulled = false; p.renderOrder = 901; p.raycast = () => {}
    // Tjaldið felur nýja líkanið á meðan agnirnar raða sér. Það er undir ögnunum en yfir öllu öðru.
    const tj = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: { c: { value: new THREE.Color('#100a18') }, k: { value: 1 } }, vertexShader: 'void main(){gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'uniform vec3 c;uniform float k;void main(){gl_FragColor=vec4(c,k);}', transparent: true, depthTest: false, depthWrite: false })); tj.frustumCulled = false; tj.renderOrder = 900; tj.raycast = () => {}
    const hop = new THREE.Group(); hop.add(tj, p)
    return { thyd: new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 2 }), A, g, u, m, p, tj, hop, tM, tL, mark: new Float32Array(LB * LH * 4), I: new Int32Array(N * 4), B: new Float32Array(N * 3), fl: [] as Flot[] }
  }, [])
  const Z = useRef({ fasi: 'bid' as 'bid' | 'kyrr', t: 0, sidast: null as Map<THREE.Mesh, Float32Array> | null, nS: sena, nL: lykill, nT: stor, lengd: 1.3, endur: 0, syn: new THREE.Matrix4(), skot: new Map<number, { n: number; t: number }>(), breytt: 2, undirskrift: '', hula: 1, springur: false, umf: 0, thydd: 0, /** Flett er hratt: líkanið birtist strax en agnirnar bíða. */ hratt: erHratt(), /** Nýir hlutar innan sömu myndar bíða eftir skjákortinu. */ bidur: 0, sed: new WeakMap<THREE.Object3D, THREE.Material>() })
  useEffect(() => { HULUR.add(Q.hop); return () => { HULUR.delete(Q.hop); HULA.k = 0; Q.g.dispose(); Q.m.dispose(); Q.thyd.dispose(); Q.tM.dispose(); Q.tL.dispose(); Q.tj.geometry.dispose(); (Q.tj.material as THREE.Material).dispose() } }, [Q])
  // Músin eða fingurinn skilur eftir sig slóð af litlum stjökum. Hver þeirra fer mjúklega af stað og deyr út.
  const FI = useRef({ x: 0, y: 0, tx: 0, ty: 0, vx: 0, vy: 0, sidast: -1e9, mus: true, bid: 0, k: 0, s: Array.from({ length: NF }, () => ({ x: 0, y: 0, t: 9 })) })
  useEffect(() => {
    const faera = (q: { clientX: number; clientY: number; pointerType?: string }) => { const b = gl.domElement.getBoundingClientRect(), e = FI.current, n = performance.now(); e.tx = q.clientX - b.left; e.ty = b.height - (q.clientY - b.top); if (n - e.sidast > 400) { e.x = e.tx; e.y = e.ty; e.vx = e.vy = 0 } e.sidast = n; if (q.pointerType) e.mus = q.pointerType === 'mouse' }
    // Nýr fingur byrjar þar sem hann snertir en dregur ekki slóð frá síðasta stað.
    const nidur = (q: PointerEvent) => { if (q.pointerType !== 'mouse') FI.current.sidast = -1e9; faera(q) }
    const snerta = (q: TouchEvent) => { if (q.touches[0]) faera(q.touches[0]) }
    addEventListener('pointermove', faera, { passive: true }); addEventListener('touchmove', snerta, { passive: true })
    addEventListener('pointerdown', nidur, { passive: true })
    return () => { removeEventListener('pointerdown', nidur); removeEventListener('pointermove', faera); removeEventListener('touchmove', snerta) }
  }, [gl, Q])

  /** Þar sem agnirnar eru núna verður upphafsstaður næstu ferðar, mælt frá myndavélinni. */
  const frysta = (kvardi: boolean) => {
    const { A, u, tM, tL } = Q, P = A.p.array, S = A.s.array, F = A.fra.array as Float32Array, M = tM.image.data as Float32Array, L = tL.image.data as Float32Array, v = new THREE.Vector3(), z = Z.current, um = u.uM.value, uT = u.uT.value
    let medal = 0
    for (let i = 0; i < N; i++) {
      const s = S[i * 4], m = S[i * 4 + 1] * 16, l = S[i * 4 + 2], x = P[i * 3], y = P[i * 3 + 1], w = P[i * 3 + 2], q = Math.max(0, Math.min(1, (um - s * 0.4) / 0.6)), t = q * q * (3 - 2 * q)
      v.set(M[m] * x + M[m + 4] * y + M[m + 8] * w + M[m + 12], M[m + 1] * x + M[m + 5] * y + M[m + 9] * w + M[m + 13], M[m + 2] * x + M[m + 6] * y + M[m + 10] * w + M[m + 14])
      if (l < 0 && S[i * 4 + 3] >= 0.74 && (s * 6173.1) % 1 <= u.uSv.value * 0.62) { const a = s * 0.7 + 0.11, zz = ((a * 3571.3) % 1) * 2 - 1, wi = ((a * 5231.7) % 1) * 6.2832, rr = Math.sqrt(1 - zz * zz), R = u.uR.value * (1.25 + 1.75 * ((s * 4421.9) % 1)), c = u.uMi.value; v.set(c.x + rr * Math.cos(wi) * R, c.y + rr * Math.sin(wi) * R, c.z + zz * R) }
      if (l >= 0) { const o = l * LB * 4, e = o + (NP + 3) * 4; if (!L[e] && L[o + NP * 4 + 3] > (s * 977.1) % 1) { const k = Math.floor((((s * 7919.3) % 1) + uT * L[o + (NP + 1) * 4 + 3] * (0.8 + 0.4 * s)) % 1 * (NP - 1)) * 4; v.set(L[o + k], L[o + k + 1], L[o + k + 2]) } }
      v.applyMatrix4(z.syn)
      if (t < 1) v.set(F[i * 3] + (v.x - F[i * 3]) * t, F[i * 3 + 1] + (v.y - F[i * 3 + 1]) * t, F[i * 3 + 2] + (v.z - F[i * 3 + 2]) * t)
      if (v.z > -0.05) v.z = -0.05
      v.toArray(F, i * 3); medal -= v.z
    }
    // Næsta líkan getur verið margfalt nær eða fjær. Kvörðun frá myndavélinni breytir ekki því sem sést.
    if (kvardi) { const k = fjarlaegd / (medal / N || 1); for (let i = 0; i < N * 3; i++) F[i] *= k }
    A.fra.needsUpdate = true
  }
  /** Ný fjarlægð frá myndavélinni án þess að nokkuð breytist á skjánum. */
  const kvarda = () => { const F = Q.A.fra.array as Float32Array; let m = 0; for (let i = 2; i < N * 3; i += 3) m -= F[i]; const k = fjarlaegd / (m / N || 1); for (let i = 0; i < N * 3; i++) F[i] *= k; Q.A.fra.needsUpdate = true }
  /** Agnirnar fá sæti á yfirborði þess sem sést núna. */
  const setjast = (kyrrar: Map<THREE.Mesh, Float32Array>) => {
    const R = rot.current!; R.updateWorldMatrix(true, true)
    const v = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()], c = new THREE.Color(), I4 = new THREE.Matrix4()
    const l = fletir(R).filter((m) => { const a = (m as THREE.InstancedMesh).instanceMatrix?.array, b = kyrrar.get(m); if (!a) return true; if (!b) return false; let d = 0; for (let i = 0; i < a.length; i += 7) d = Math.max(d, Math.abs(a[i] - b[i])); return d < 0.004 })
    if (!l.length) return false
    const hl = l.map((m) => {
      const p = m.geometry.attributes.position as THREE.BufferAttribute, ix = m.geometry.index, T = Math.floor((ix ? ix.count : p.count) / 3), skref = Math.max(1, Math.ceil(T / 2500)), thr: number[] = [], u: number[] = []; let a = 0
      for (let t = 0; t < T; t += skref) { const k = [0, 1, 2].map((q) => (ix ? ix.getX(t * 3 + q) : t * 3 + q)); k.forEach((q, j) => v[j].fromBufferAttribute(p, q)); const f = v[1].sub(v[0]).cross(v[2].sub(v[0])).length() / 2; if (f > 0) { a += f; thr.push(t); u.push(a) } }
      const e = m.material as THREE.Material, inst = m as THREE.InstancedMesh, tilvik: number[] = []; let sk = Math.abs(m.matrixWorld.determinant()) ** (2 / 3), n = 1
      if (inst.isInstancedMesh) { let s = 0; for (let i = 0; i < inst.count; i++) { inst.getMatrixAt(i, I4); const d = Math.abs(I4.determinant()); if (d > 1e-9) { tilvik.push(i); s += d ** (2 / 3) } } n = tilvik.length; sk *= n ? s / n : 0 }
      return { m, thr, u, a, tilvik, w: a && sk * n ? (a * skref * sk * n) ** 0.7 * (e instanceof THREE.ShaderMaterial ? 0.6 : Math.min(1, e.opacity + 0.15)) : 0 }
    })
    const alls: number[] = []; let W = 0; for (const h of hl) alls.push(W += h.w)
    if (!W) return false
    const { A, I, B } = Q, S = A.s.array as Float32Array, C = A.c.array as Float32Array, n = A.n.array as Float32Array, P = A.p.array as Float32Array, fl: Flot[] = hl.map((h) => ({ m: h.m, i: [], ver: stadaVer(h.m) })), litir = hl.map((h) => litur(h.m, new THREE.Color()))
    const leit = (a: number[], x: number) => { let l = 0, h = a.length - 1; while (l < h) { const m = (l + h) >> 1; if (a[m] < x) l = m + 1; else h = m } return l }, kassi = new THREE.Box3(), w = new THREE.Vector3()
    for (let i = 0; i < N; i++) {
      const k = leit(alls, Math.random() * W), h = hl[k], t = h.thr[leit(h.u, Math.random() * h.a)], ix = h.m.geometry.index, p = h.m.geometry.attributes.position as THREE.BufferAttribute, vc = (h.m.material as THREE.MeshStandardMaterial).vertexColors ? (h.m.geometry.attributes.color as THREE.BufferAttribute | undefined) : undefined
      let b1 = Math.random(), b2 = Math.random(); if (b1 + b2 > 1) { b1 = 1 - b1; b2 = 1 - b2 }
      const j = [0, 1, 2].map((q) => (ix ? ix.getX(t * 3 + q) : t * 3 + q)), til = h.tilvik.length ? h.tilvik[Math.floor(Math.random() * h.tilvik.length)] : -1
      I.set([j[0], j[1], j[2], til], i * 4); B.set([1 - b1 - b2, b1, b2], i * 3); fl[k].i.push(i); S[i * 4 + 1] = k
      j.forEach((q, e) => v[e].fromBufferAttribute(p, q)); v[1].sub(v[0]); v[2].sub(v[0]); const nn = v[1].cross(v[2]).normalize(); if (til >= 0) { (h.m as THREE.InstancedMesh).getMatrixAt(til, I4); nn.transformDirection(I4) } nn.toArray(n, i * 3)
      c.copy(litir[k]); if (vc) c.fromBufferAttribute(vc, j[0]); bjart(c).multiplyScalar(Math.random() > 0.93 ? 1.5 : 1).toArray(C, i * 3)
    }
    fl.forEach((f) => stada(f)); Q.fl = fl
    for (let i = 0; i < N; i += 9) kassi.expandByPoint(w.fromArray(P, i * 3).applyMatrix4(fl[S[i * 4 + 1]].m.matrixWorld))
    kassi.getCenter(Q.u.uMi.value)
    Q.u.uR.value = Math.min(fjarlaegd * 0.3, kassi.getSize(w).length() * 0.3) || 1
    for (const k of ['n', 'c', 's', 'p'] as const) A[k].needsUpdate = true
    return true
  }
  const V = useMemo(() => ({ v: new THREE.Vector3(), w: new THREE.Vector3(), m: new THREE.Matrix4() }), [])
  const stada = (f: Flot) => {
    const p = f.m.geometry.attributes.position as THREE.BufferAttribute, P = Q.A.p.array as Float32Array, { I, B } = Q, inst = f.m as THREE.InstancedMesh
    for (const i of f.i) { V.v.set(0, 0, 0); for (let q = 0; q < 3; q++) V.v.addScaledVector(V.w.fromBufferAttribute(p, I[i * 4 + q]), B[i * 3 + q]); if (I[i * 4 + 3] >= 0) { inst.getMatrixAt(I[i * 4 + 3], V.m); V.v.applyMatrix4(V.m) } V.v.toArray(P, i * 3) }
  }

  const taka = () => new Map(fletir(rot.current!).filter((m) => (m as THREE.InstancedMesh).isInstancedMesh).map((m) => [m, Float32Array.from((m as THREE.InstancedMesh).instanceMatrix.array)]))
  /** Glært efni með tvær hliðar á tvö forrit og bæði verða að vera til. */
  const buid = (e: THREE.Material) => [...((gl.properties.get(e) as Forrit).programs?.values() ?? [])].every((q) => q.isReady())
  /** Skjákortið þýðir efnin til hliðar, svo síðan frjósi ekki á meðan. */
  const thyda = (o: THREE.Object3D, lokid: () => void) => {
    // Hluturinn er sýnilegur rétt á meðan, annars teljast ljósin innan í honum ekki með og efnin yrðu þýdd aftur á skjánum. Ljósin eru aðeins talin í senunni sjálfri.
    const hlutur = { traverse: (g: (o: THREE.Object3D) => void) => o.traverse(g), traverseVisible: () => {} } as unknown as THREE.Object3D, syn = o.visible
    const f = gl.getRenderTarget(), t0 = performance.now(); o.visible = true; gl.setRenderTarget(Q.thyd); const e = [...gl.compile(hlutur, camera, scene)]; gl.setRenderTarget(f); o.visible = syn
    const ath = () => { if (performance.now() - t0 < 6000 && !e.every(buid)) setTimeout(ath, 10); else lokid() }; setTimeout(ath, 0)
  }
  /** Kallað rétt áður en teiknað er. Efni sem bætast við innan sömu myndar eru þýdd til hliðar. Nýr hluti er falinn á meðan en hluti sem var á skjánum heldur gamla efninu. Agnirnar halda gamla forminu. */
  const undirbua = (R: THREE.Object3D) => {
    const z = Z.current, nyir: [THREE.Mesh, THREE.Material][] = []
    R.traverseVisible((o) => {
      const m = o as THREE.Mesh, e = m.material as THREE.Material; if (!e || Array.isArray(e) || !o.layers.mask) return
      if (z.sed.get(o) === e) return
      // Sama efni getur þurft annað forrit á nýjum hlut, til dæmis þegar hann er teiknaður í mörgum eintökum.
      nyir.push([m, e])
    })
    if (!nyir.length) return
    const f = gl.getRenderTarget(), hlutar = { traverse: (g: (o: THREE.Object3D) => void) => nyir.forEach(([o]) => g(o)), traverseVisible: () => {} } as unknown as THREE.Object3D
    gl.setRenderTarget(Q.thyd); gl.compile(hlutar, camera, scene); gl.setRenderTarget(f)
    // Flest efni eiga forrit sem er þegar til og þá þarf ekkert að bíða.
    const bid = nyir.filter(([o, e]) => { if (!buid(e)) return true; z.sed.set(o, e); return false })
    if (!bid.length) return
    const falid = bid.map(([o, e]) => { const g = z.sed.get(o), m = o.layers.mask; if (g && (gl.properties.get(g) as Forrit).programs) { o.material = g; return () => { if (o.material === g) o.material = e; z.sed.set(o, e) } } o.layers.mask = 0; return () => { o.layers.mask = m; z.sed.set(o, e) } })
    z.bidur++; const t0 = performance.now(), umf = z.umf
    const ath = () => { if (performance.now() - t0 < 6000 && z.umf === umf && !bid.every(([, e]) => buid(e))) { setTimeout(ath, 16); return } falid.forEach((g) => g()); z.bidur--; if (z.fasi === 'kyrr') { z.endur = 0.1; z.sidast = null } }
    setTimeout(ath, 16)
  }
  useLayoutEffect(() => {
    const z = Z.current; if (z.nS === sena && z.nL === lykill) return
    nullaRamma()
    if (z.nS !== sena) { z.hratt = erHratt(); if (z.springur) kvarda(); else { frysta(true); Q.u.uTau.value = 0; Q.u.uSp.value = 0.24 } const s = z.nT !== stor; Q.fl = []; Object.assign(z, { fasi: 'bid', t: 0, sidast: null, lengd: s ? 1.7 : 1.2, endur: 0, springur: false, thydd: 0, umf: z.umf + 1 }); Q.u.uM.value = 0; z.hula = 1; if (rot.current) rot.current.visible = false }
    else if (!rolegt()) Q.u.uBy.value = 0
    z.nS = sena; z.nL = lykill; z.nT = stor
  }, [sena, lykill])
  // Fyrsta líkanið er líka falið þar til skjákortið hefur undirbúið það. Annars frýs síðan á meðan.
  useLayoutEffect(() => { if (rot.current) rot.current.visible = false; return () => { Z.current.umf++ } }, [])
  // Gamla líkanið leysist upp á meðan ekkert annað er í gangi. Það næsta er smíðað þegar agnirnar eru komnar á flug.
  useLayoutEffect(() => {
    const z = Z.current
    if (springa) { frysta(false); z.springur = true; Q.u.uM.value = 0; Q.u.uTau.value = 0; Q.u.uSp.value = springa > 1 ? 0.36 : 0.24 }
    else if (z.springur) { z.springur = false; z.fasi = 'bid'; z.t = 0; z.sidast = null; z.thydd = 2; z.lengd = 1 }
  }, [springa])
  useEffect(() => () => { delete gl.domElement.parentElement?.dataset.hula }, [gl])

  useFrame(() => {
    const z = Z.current, { u, A, tM, tL } = Q, dt = Math.min(HR.raun, 0.05), g = rolegt(), magn = agnamagn(), R = rot.current
    maelaRamma(HR.raun)
    Q.p.visible = magn > 0; Q.g.setDrawRange(0, Math.round(N * magn)); z.t += dt; u.uTau.value += dt; u.uBy.value = Math.min(1, u.uBy.value + dt / 0.95)
    if (!g) u.uT.value += dt * hr()
    u.uD.value = gl.getPixelRatio(); u.uB.value.set(size.width, size.height); 
    const e = FI.current, fk = 1 - Math.exp(-dt * 22), ox = e.x, oy = e.y; e.x += (e.tx - e.x) * fk; e.y += (e.ty - e.y) * fk
    if (dt > 0) { const q = 1 - Math.exp(-dt * 14); e.vx += ((e.x - ox) / dt - e.vx) * q; e.vy += ((e.y - oy) / dt - e.vy) * q }
    const hradi = Math.hypot(e.vx, e.vy); e.bid -= dt
    if (!g && hradi > 12 && e.bid <= 0) { const l = Math.min(0.075, 24 / hradi); e.bid = 0.055; e.k = (e.k + 1) % NF; e.s[e.k] = { x: e.vx * l, y: e.vy * l, t: 0 }; u.uFi.value[e.k].set(e.x, e.y, 0, 0) }
    e.s.forEach((q, i) => { q.t += dt; const m = q.t > 2 ? 0 : (1 - Math.exp(-q.t * 11)) * Math.exp(-q.t * 3.2); u.uFi.value[i].z = q.x * m; u.uFi.value[i].w = q.y * m })
    // Fingurinn hylur það sem er undir honum, svo hann nær lengra en músin.
    u.uFr.value = e.mus ? 700 : 1700
    // Bíða þar til líkanið er komið og stendur, þá finna agnirnar sér sæti.
    if (z.hratt && R?.visible) z.hula = Math.max(0, z.hula - dt * 8)
    if (z.springur) z.hula = Math.min(1, z.hula + dt / 0.38)
    else if (z.fasi === 'bid' && R && !R.visible) {
      // Efnin eru þýdd til hliðar svo agnirnar stoppi ekki á meðan.
      if (!z.thydd && (!z.hratt || z.t > 0.12)) { R.visible = true; let til = false; R.traverseVisible((o) => { if ((o as THREE.Mesh).material) til = true }); R.visible = false; if (til) { z.thydd = 1; const n = z.umf, voru = new Set<THREE.Material>(); R.traverse((o) => { const e = (o as THREE.Mesh).material; if (e && !Array.isArray(e)) voru.add(e) }); thyda(R, () => { if (Z.current.umf === n && rot.current) { rot.current.traverse((o) => { const e = (o as THREE.Mesh).material; if (e && !Array.isArray(e) && voru.has(e)) Z.current.sed.set(o, e) }); rot.current.visible = true; Z.current.thydd = 2 } }) } }
      if (z.t > 6) R.visible = true
    } else if (z.fasi === 'bid' && R) {
      // Á hraðri ferð fá agnirnar ekki sæti fyrr en staldrað er við.
      if (!z.hratt || performance.now() - FLETT.t > 700) {
      if (!z.sidast) { if (fletir(R).length) { z.sidast = taka(); z.t = 0 } } else if (z.t > 0.2) { nullaRamma(); if (!magn || setjast(z.sidast) || z.t > 1) { z.fasi = 'kyrr'; z.sidast = null; if (z.hratt) { z.hratt = false; u.uM.value = 1 } } }
      }
    } else if (z.endur > 0 && !z.bidur && R && !fletir(R).length) z.endur = Math.max(0.1, z.endur) // Nýi hlutinn er enn í smíðum.
    else if (z.endur > 0 && !z.bidur) { if (!z.sidast) z.sidast = taka(); z.endur -= dt; if (z.endur <= 0) { if (magn) { if (u.uM.value >= 1) { frysta(false); u.uM.value = 0; u.uSp.value = 0; z.lengd = 0.9 } setjast(z.sidast) } z.sidast = null } }
    if (z.fasi === 'kyrr' && !z.springur) { u.uM.value = g ? 1 : Math.min(1, u.uM.value + dt / z.lengd); z.hula = magn && !g ? Math.min(z.hula, 1 - Math.min(1, Math.max(0, u.uM.value - 0.3) / 0.6)) : Math.max(0, z.hula - dt * 4) }
    // Þegar kveikt er aftur á ögnunum eiga þær engin sæti.
    if (z.fasi === 'kyrr' && magn && !Q.fl.length && R) { const s = taka(); if (setjast(s)) { u.uM.value = 0; u.uSp.value = 0.1 } }
    if (R?.visible) undirbua(R)
    HULA.k = z.hula; const el = gl.domElement.parentElement; if (el) { if (z.hula > 0.35) el.dataset.hula = ''; else delete el.dataset.hula }
    if (scene.background instanceof THREE.Color) (Q.tj.material as THREE.ShaderMaterial).uniforms.c.value.copy(scene.background)
    ;(Q.tj.material as THREE.ShaderMaterial).uniforms.k.value = z.hula; Q.tj.visible = z.hula > 0.002
    u.uSv.value += (svif - u.uSv.value) * Math.min(1, dt * 2.5)
    const F = u.uF; F.value += ((z.hratt || (hreint && z.fasi === 'kyrr') ? 0 : 1) - F.value) * Math.min(1, dt * (z.hratt ? 12 : 3)); if (F.value < 0.01) Q.p.visible = false
    if (!magn) return
    const M = tM.image.data as Float32Array; let ny = false
    Q.fl.forEach((f, i) => { f.m.matrixWorld.toArray(M, i * 16); const v = stadaVer(f.m); if (v < 0) { if (f.ver >= 0) { f.ver = v; z.endur = 0.35; z.sidast = null } } else if (v !== f.ver) { f.ver = v; stada(f); ny = true } })
    tM.needsUpdate = true; if (ny) A.p.needsUpdate = true
    // Straumarnir
    const L = tL.image.data as Float32Array, K = Q.mark, und = straumar.map((s) => s.hluti ?? 1).join()
    if (und !== z.undirskrift) { z.undirskrift = und; const S = A.s.array as Float32Array, w: number[] = []; let a = 0; for (const s of straumar) w.push(a += s.hluti ?? 1); for (let i = 0; i < N; i++) { const k = ((i * 0.618034) % 1) / 0.42, j = k < 1 ? w.findIndex((x) => x >= k * a) : -1; S[i * 4 + 2] = j } A.s.needsUpdate = true; z.skot.clear(); z.breytt = 2 }
    const lif = lifandi?.(), c = new THREE.Color()
    straumar.slice(0, LH).forEach((s, j) => {
      const o = j * LB * 4, d = typeof s.d === 'number' ? [s.d, s.d, s.d] : s.d ?? [0.03, 0.03, 0.03]; rod(lif?.[j] ?? s.p, !!s.beint || !!lif, K, o); c.set(s.litur)
      const sk = s.skot; let b = z.skot.get(j); if (!b) z.skot.set(j, b = { n: sk?.n ?? 0, t: -1 }); if (sk && sk.n !== b.n) { b.n = sk.n; b.t = 0 } else if (b.t >= 0) b.t += dt * (g ? 1 : hr())
      K.set([c.r, c.g, c.b, sk && b.t < 0 ? 0 : s.magn ?? 1, d[0], d[1], d[2], s.hradi ?? 0.25, b.t, s.utan ? 1 : 0, s.staerd ?? 1, s.gegn ?? 0.8, sk ? 1 : 0, sk?.bid ?? 0, sk?.lengd ?? 1, sk?.dreif ?? 0], o + NP * 4)
      const k = z.breytt > 0 ? 1 : Math.min(1, dt * 6), kp = lif ? 1 : k
      for (let i = 0; i < NP * 4 + 4; i++) L[o + i] += (K[o + i] - L[o + i]) * (i < NP * 4 ? kp : k)
      for (let i = NP * 4 + 4; i < LB * 4; i++) L[o + i] = K[o + i]
    })
    if (z.breytt > 0) z.breytt--
    tL.needsUpdate = true
  }, 0.5)
  useFrame(() => { Z.current.syn.copy(camera.matrixWorldInverse) }, 3)
  return <primitive object={Q.hop} />
}
