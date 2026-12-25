import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useGler } from '../hormon/Ahrif'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'

type P3 = [number, number, number]
export type EfniId = 'vatn' | 'glukosi' | 'protein' | 'natrium' | 'urea' | 'kalium' | 'kreatinin'
type Bil = 'bnaer' | 'nidur' | 'upp' | 'bfjaer' | 'safn'
export type Hluti = Bil | 'hnodri'
/** Hlutfall sem er tekið upp í hverjum hluta (mynd 21.7 í bókinni) og hvort efnið síast og er seytt. */
export const EFNI: Record<EfniId, { n: string; litur: string; siast: boolean; upp: Partial<Record<Hluti, number>>; seyting?: Bil }> = {
  vatn: { n: 'Vatn', litur: '#49c6ff', siast: true, upp: { bnaer: 0.65, nidur: 0.15, bfjaer: 0.12, safn: 0.07 } },
  glukosi: { n: 'Glúkósi', litur: '#ffc83d', siast: true, upp: { bnaer: 1 } },
  protein: { n: 'Prótein', litur: '#ff6f91', siast: false, upp: {} },
  natrium: { n: 'Natríum', litur: '#ffa06a', siast: true, upp: { bnaer: 0.65, upp: 0.26, bfjaer: 0.05, safn: 0.03 } },
  urea: { n: 'Þvagefni', litur: '#c6e06a', siast: true, upp: { bnaer: 0.45 } },
  kalium: { n: 'Kalíum', litur: '#b98aff', siast: true, upp: { bnaer: 0.65, upp: 0.35 }, seyting: 'safn' },
  kreatinin: { n: 'Kreatínín', litur: '#8fe0b0', siast: true, upp: {} },
}
/** adh 0 til 1, syki: blóðsykur of hár, stifla 0 til 1: ferjan í hækkandi armi stífluð (Lyfin, fúrósemíð), sykur 0 til 1: sykurferjan í bugapíplu nær stífluð (empagliflózín), fjaer 0 eða 1: saltferjan í bugapíplu fjær opin eða stífluð og hlutur hennar ýktur, -1 annars (hýdróklórtíazíð). */
export const NYRA = { adh: 0.5, a: 0.5, syki: false, stifla: 0, sykur: 0, fjaer: -1 }

/* ---------- Lögun ---------- */
const v3 = (p: P3) => new THREE.Vector3(...p), TAU = Math.PI * 2, lerp = THREE.MathUtils.lerp
const HN = new THREE.Vector3(-3.1, 3.1, 0.2), SX = 4.35, BX = 5.05
/** Punktar píplunnar. Bugapíplurnar vindast eins og hnykill, lykkjan er mjó neðst og safnpíplan víkkar niður. */
function lagaPipu() {
  const p: P3[] = [[-1.85, 3.1, 0.2], [-1.62, 3.12, 0.2]], merki: Record<string, number> = {}
  const hnykill = (x0: number, x1: number, y: number, hringir: number, a0: number, r: number) => {
    const n = Math.round(hringir * 10)
    for (let i = 0; i <= n; i++) { const u = i / n, a = a0 + u * hringir * TAU, b = r * (0.86 + 0.22 * Math.sin(a * 0.63 + 1)) * Math.min(1, 0.45 + u * 4, 0.45 + (1 - u) * 4); p.push([lerp(x0, x1, u) + 0.16 * Math.sin(a * 1.9), y + Math.sin(a) * b, 0.15 + Math.cos(a) * b * 0.62]) }
  }
  hnykill(-1.2, 0.55, 3.35, 2.85, Math.PI * 0.95, 0.92); p.push([0.92, 2.5, 0.1], [0.95, 1.7, 0]); merki.nidur = p.length - 1
  p.push([0.95, 0.4, 0], [0.95, -1.2, 0], [0.95, -3, 0], [0.98, -3.9, 0], [1.14, -4.32, 0], [1.4, -4.46, 0]); merki.botn = p.length - 1
  p.push([1.66, -4.32, 0], [1.82, -3.9, 0], [1.85, -3, 0], [1.85, -1.2, 0], [1.85, 0.4, 0], [1.85, 1.7, 0]); merki.bfjaer = p.length - 1
  p.push([1.9, 2.5, 0.1]); hnykill(2.25, 3.6, 3.35, 1.95, Math.PI * 1.1, 0.78); p.push([4.12, 3.2, 0.1], [SX - 0.03, 2.75, 0.02], [SX, 2.2, 0]); merki.safn = p.length - 1
  p.push([SX, 0.4, 0], [SX, -1.6, 0], [SX, -3.4, 0], [SX, -4.9, 0])
  return { p: p.map(v3), merki }
}
interface Braut { p: THREE.Vector3[]; n: THREE.Vector3[]; b: THREE.Vector3[]; l: number }
/** Jafndreifðir punktar með vigurkerfi sem snýst ekki óvænt. */
function braut(punktar: THREE.Vector3[], m: number): Braut {
  const k = new THREE.CatmullRomCurve3(punktar, false, 'centripetal'); k.arcLengthDivisions = 2400
  const p = k.getSpacedPoints(m - 1), n: THREE.Vector3[] = [], b: THREE.Vector3[] = [], t = new THREE.Vector3(), v = new THREE.Vector3(0, 0, 1)
  for (let i = 0; i < m; i++) { t.subVectors(p[Math.min(m - 1, i + 1)], p[Math.max(0, i - 1)]).normalize(); v.addScaledVector(t, -v.dot(t)); if (v.lengthSq() < 1e-6) v.set(t.y, -t.x, 0); v.normalize(); n.push(v.clone()); b.push(new THREE.Vector3().crossVectors(t, v)) }
  return { p, n, b, l: k.getLength() }
}
/** Rör eftir braut. uv.x er lengd, uv.y er horn og s er staður á leiðinni. */
function ror(k: Braut, r: (u: number) => number, hr: number, s0 = 0, s1 = 1) {
  const m = k.p.length, P = new Float32Array(m * (hr + 1) * 3), N = new Float32Array(m * (hr + 1) * 3), U = new Float32Array(m * (hr + 1) * 2), S = new Float32Array(m * (hr + 1)), I: number[] = []
  for (let i = 0, j = 0; i < m; i++) for (let h = 0; h <= hr; h++, j++) {
    const u = i / (m - 1), a = (h / hr) * TAU, c = Math.cos(a), d = Math.sin(a), R = r(u)
    const x = k.n[i].x * c + k.b[i].x * d, y = k.n[i].y * c + k.b[i].y * d, z = k.n[i].z * c + k.b[i].z * d
    P.set([k.p[i].x + x * R, k.p[i].y + y * R, k.p[i].z + z * R], j * 3); N.set([x, y, z], j * 3); U.set([u * k.l, h / hr], j * 2); S[j] = lerp(s0, s1, u)
    if (i < m - 1 && h < hr) I.push(j, j + 1, j + hr + 1, j + 1, j + hr + 2, j + hr + 1)
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.BufferAttribute(U, 2)); g.setAttribute('s', new THREE.BufferAttribute(S, 1)); g.setIndex(I)
  return g
}
function sameina(l: THREE.BufferGeometry[]) {
  const g = new THREE.BufferGeometry(), I: number[] = []; let o = 0
  for (const x of l) { for (const i of x.index!.array) I.push(i + o); o += x.attributes.position.count }
  for (const n of ['position', 'normal', 'uv', 's']) { const k = n === 's' ? 1 : n === 'uv' ? 2 : 3, a = new Float32Array(o * k); let q = 0; for (const x of l) { a.set(x.attributes[n].array, q); q += x.attributes[n].array.length } g.setAttribute(n, new THREE.BufferAttribute(a, k)) }
  g.setIndex(I); return g
}
const { p: PP, merki: MK } = lagaPipu(), M = 1400, pipa = braut(PP, M)
const sNaest = (v: THREE.Vector3) => { let b = 0, d = 1e9; pipa.p.forEach((q, i) => { const e = q.distanceToSquared(v); if (e < d) { d = e; b = i } }); return b / (M - 1) }
const sN = sNaest(PP[MK.nidur]), sB = sNaest(PP[MK.botn]), sF = sNaest(PP[MK.bfjaer]), sS = sNaest(PP[MK.safn])
/** Hlutar nýrungsins sem bil á leiðinni, 0 til 1. */
const B: Record<Bil, [number, number]> = { bnaer: [0, sN], nidur: [sN, sB], upp: [sB, sF], bfjaer: [sF, sS], safn: [sS, 1] }
export const HLUTAR: Record<Hluti, { n: string; p: P3; h: number }> = { hnodri: { n: 'Æðahnoðri og hnoðrahýði', p: [-3.1, 4.62, 0.3], h: 0 }, bnaer: { n: 'Bugapípla nær', p: [-0.3, 4.75, 0.4], h: 0 }, nidur: { n: 'Lækkandi armur', p: [0.75, -1.2, 0], h: -40 }, upp: { n: 'Hækkandi armur', p: [2.1, -2.4, 0], h: 34 }, bfjaer: { n: 'Bugapípla fjær', p: [3, 4.6, 0.4], h: 0 }, safn: { n: 'Safnpípla', p: [4.1, -1.2, 0], h: -34 } }
/** Vídd píplunnar. Bugapíplurnar og neðri hluti hækkandi arms eru misþykk, lykkjan er mjóst neðst. */
const vidd = (s: number) => { const mjott = mjuk(sN + 0.02, sN + 0.06, s) * (1 - mjuk(sB + 0.07, sB + 0.11, s)); return lerp(lerp(0.27, 0.23, mjuk(sB, sF, s)), 0.125, mjott) + 0.09 * mjuk(sS - 0.02, sS + 0.03, s) + 0.05 * mjuk(sS, 1, s) }
const kv = (l: Braut, u: number, o: THREE.Vector3) => { const x = Math.min(0.99999, Math.max(0, u)) * (l.p.length - 1), i = Math.floor(x); return o.copy(l.p[i]).lerp(l.p[i + 1], x - i) }

/* Æðar */
const PO = HN.clone().add(new THREE.Vector3(-0.98, 0.02, 0))
const adf = braut([[-7.6, 4.5, 0], [-6.2, 4.35, 0.1], [-5, 3.75, 0.2]].map((p) => v3(p as P3)).concat(PO.clone().add(new THREE.Vector3(-0.28, 0.12, 0)), PO.clone().add(new THREE.Vector3(0.1, 0.04, 0))), 80)
const LYK = 8
/** Háræðalykkjur æðahnoðrans. Hver þeirra fer frá æðaskautinu, hringar sig og kemur þangað aftur. */
const lykkjur = Array.from({ length: LYK }, (_, j) => {
  const h = j < 7 ? (j / 7) * TAU : 0, st = j < 7 ? new THREE.Vector3(0.18, Math.sin(h) * 0.52, Math.cos(h) * 0.52) : new THREE.Vector3(0.55, 0, 0), as = st.clone().normalize(), e1 = new THREE.Vector3(0.3, 0.9, 0.31).cross(as).normalize(), e2 = as.clone().cross(e1), po = new THREE.Vector3(-0.98, 0.02, 0), l: THREE.Vector3[] = []
  for (let i = 0; i <= 44; i++) {
    const u = i / 44, f = Math.sin(Math.PI * u) ** 0.55, a = u * TAU * 4.5 + j * 1.7, r = 0.27 * f
    const p = po.clone().lerp(st, f).addScaledVector(e1, Math.cos(a) * r).addScaledVector(e2, Math.sin(a) * r).addScaledVector(as, (u - 0.5) * 0.36 * f)
    if (p.length() > 0.84 && u > 0.1 && u < 0.9) p.setLength(0.84)
    l.push(p.add(HN))
  }
  return braut(l, 150)
})
const NS = 4, S0 = 0.035, EE = 0.988
const strengur = (s: number, k: number, o: THREE.Vector3, fjar = 0.085) => {
  const x = Math.min(0.99999, Math.max(0, s)) * (M - 1), i = Math.floor(x), snu = (k / NS) * TAU + pipa.l * TAU * 0.4 * (Math.min(s, sN) + Math.max(0, Math.min(s, sS) - sF)), R = vidd(s) + fjar, c = Math.cos(snu) * R, d = Math.sin(snu) * R
  return o.copy(pipa.p[i]).lerp(pipa.p[i + 1], x - i).addScaledVector(pipa.n[i], c).addScaledVector(pipa.b[i], d)
}
const saman = strengur(S0, 0, new THREE.Vector3()).clone()
const fra = braut([PO.clone().add(new THREE.Vector3(0.1, -0.04, 0)), PO.clone().add(new THREE.Vector3(-0.3, -0.18, 0)), v3([-4.35, 2.2, 0.3]), v3([-3.2, 1.72, 0.4]), v3([-2.2, 2.05, 0.35]), saman], 90)
const SE = sS + 0.004, MOT = v3([BX, 2.35, 0])
const blaaed = braut([v3([BX, -4.1, 0]), v3([BX, -2, 0]), v3([BX, 0.6, 0]), MOT, v3([5.5, 3.15, 0]), v3([6.6, 3.35, 0]), v3([8, 3.35, 0])], 160)
const uMot = (() => { let b = 0, d = 1e9; blaaed.p.forEach((q, i) => { const e = q.distanceToSquared(MOT); if (e < d) { d = e; b = i } }); return b / 159 })()
/** Háræð k frá fráfærsluslagæðlingi, um pípluna og út í bláæð. Fyrir s > SE er hún komin í bláæðina. */
const blodstadur = (s: number, k: number, o: THREE.Vector3) => {
  if (s < S0) return kv(fra, s / S0, o)
  if (s > SE) { const u = uMot + ((s - SE) * pipa.l) / blaaed.l; return u > 1 ? null : kv(blaaed, u, o) }
  strengur(s, k, o); const inn = 1 - mjuk(S0, S0 + 0.02, s), ut = mjuk(SE - 0.018, SE, s)
  if (inn > 0) o.lerp(saman, inn); if (ut > 0) o.lerp(MOT, ut); return o
}

/* ---------- Efni ---------- */
const uMerkt = { value: new THREE.Vector2(-1, 2) }, uDauf = { value: 0 }
const LJOS = 'vec3 L=normalize(vec3(.35,.75,.75));'
/** Veggur úr þekjufrumum. Bakhliðin er heil svo innra borðið sjáist, framhliðin er gler með frumumörkum og kjörnum. */
function frumuveggur(bak: boolean, a: string, b: string, stada: { breidd: number; kringum: number; al: number }) {
  return new THREE.ShaderMaterial({
    side: bak ? THREE.BackSide : THREE.FrontSide, transparent: !bak, depthWrite: bak,
    uniforms: { a: { value: new THREE.Color(a) }, b: { value: new THREE.Color(b) }, br: { value: stada.breidd }, kr: { value: stada.kringum }, al: { value: stada.al }, uMerkt, uDauf },
    vertexShader: 'attribute float s;varying vec3 n,v;varying vec2 w;varying float vs;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);w=uv;vs=s;gl_Position=projectionMatrix*p;}',
    fragmentShader: `uniform vec3 a,b;uniform float br,kr,al,uDauf;uniform vec2 uMerkt;varying vec3 n,v;varying vec2 w;varying float vs;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      void main(){${LJOS}
        vec2 c=vec2(w.x/br,w.y*kr),i=floor(c),f=c-i,q,kn=vec2(0.);float d1=9.,d2=9.,z=0.;
        for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),o=vec2(i.x+g.x,mod(i.y+g.y,kr)),m=g+.5+.62*(vec2(h(o),h(o+19.))-.5)-f;float e=dot(m,m);if(e<d1){d2=d1;d1=e;z=h(o+5.);kn=m;}else if(e<d2)d2=e;}
        float bil=sqrt(d2)-sqrt(d1),aa=max(fwidth(w.x/br),.02);float mork=1.-smoothstep(.015,.07+aa*1.5,bil),kula=smoothstep(0.,.55,bil);
        q=kn/vec2(.19,.17);float kj=1.-smoothstep(.72,1.05,length(q)),kd=1.-smoothstep(.1,.35,length(q-vec2(.2,.15)));
        vec3 N=normalize(n)*${bak ? '-1.' : '1.'},V=normalize(v);float df=dot(N,V),lj=.42+.75*max(0.,dot(N,L)),ri=pow(1.-clamp(abs(df),0.,1.),2.4),gl=pow(max(0.,dot(reflect(-L,N),V)),${bak ? '18.' : '46.'});
        float hr=smoothstep(uMerkt.x-.004,uMerkt.x+.004,vs)*(1.-smoothstep(uMerkt.y-.004,uMerkt.y+.004,vs)),d=mix(1.,mix(.32,1.12,hr),uDauf);
        vec3 l=mix(b,a,.25+.6*kula+.2*(z-.5));l=mix(l,b*.62,mork*.6);l=mix(l,vec3(.46,.2,.42),kj*.62);l=mix(l,vec3(.27,.08,.27),kj*kd*.6);
        ${bak ? 'gl_FragColor=vec4((l*lj*(.55+.45*smoothstep(0.,.7,-df+1.))+gl*.12)*d,1.);' : 'float al2=al+mork*.16+kj*.26+ri*.8;gl_FragColor=vec4((l*(lj+.25)+ri*a*.5+gl*.55)*d,min(.92,al2)*mix(1.,.55+.45*hr,uDauf));'}
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  })
}
/** Bakgrunnur: kornóttur börkur og rákóttur mergur með mjúkum mörkum. */
function vefjabak() {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, vertexShader: 'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec2 p;float h(vec2 a){return fract(sin(dot(a,vec2(127.1,311.7)))*43758.5453);}float n(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
      void main(){float y=p.y+.35*(n(p*.7)-.5)+.12*n(p*3.),b=smoothstep(.75,1.35,y);float r=n(vec2(p.x*3.1+.5*n(p*.5),p.y*.12))*.5+n(vec2(p.x*7.3,p.y*.2))*.3+n(vec2(p.x*15.,p.y*.4))*.2,k=n(p*1.1)*.4+n(p*2.7+9.)*.3+n(p*6.1+4.)*.2+n(p*13.)*.1;
      vec3 c=mix(vec3(.19,.035,.065)*(.35+1.1*r),vec3(.27,.095,.062)*(.35+1.2*k),b);float j=exp(-pow((y-1.05)/.2,2.));c+=vec3(.07,.012,.02)*j;
      float e=smoothstep(11.5,5.,abs(p.x))*smoothstep(8.5,4.,abs(p.y));gl_FragColor=vec4(c,.6*e);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`,
  })
}

const N = 260, NK = 90, T = 18, qA = 0.11, qH = 0.23
export function Nyrungur({ efni, merktur, vatnslag }: { efni: EfniId[]; merktur?: Hluti | null; vatnslag?: boolean }) {
  const g = useMemo(() => {
    // Hnoðrahýðið er kúla með op við æðaskautið og mjókkar í pípluna hinum megin.
    const sn: THREE.Vector2[] = []
    for (let i = 0; i <= 44; i++) { const a = Math.PI * (1 - 0.1 - (i / 44) * 0.74); sn.push(new THREE.Vector2(Math.cos(a) * 1.13, Math.sin(a) * 1.13)) }
    const e = sn.at(-1)!, r0 = vidd(0); for (let i = 1; i <= 10; i++) { const u = i / 10; sn.push(new THREE.Vector2(lerp(e.x, 1.27, u), lerp(e.y, r0, mjuk(-0.25, 1, u) * 1.0))) }
    const HRI = 56, P: number[] = [], U: number[] = [], I: number[] = []; let l = 0
    sn.forEach((q, i) => { if (i) l += q.distanceTo(sn[i - 1]); for (let h = 0; h <= HRI; h++) { const a = (h / HRI) * TAU; P.push(q.x, Math.sin(a) * q.y, Math.cos(a) * q.y); U.push(l, h / HRI); if (i < sn.length - 1 && h < HRI) { const j = i * (HRI + 1) + h; I.push(j, j + 1, j + HRI + 1, j + 1, j + HRI + 2, j + HRI + 1) } } })
    const hyl = new THREE.BufferGeometry(); hyl.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); hyl.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); hyl.setAttribute('s', new THREE.Float32BufferAttribute(new Float32Array(P.length / 3).fill(-0.02), 1)); hyl.setIndex(I); hyl.computeVertexNormals()
    const nm = hyl.attributes.normal; if (nm.getX(5) * P[15] + nm.getY(5) * P[16] + nm.getZ(5) * P[17] < 0) { const k = hyl.index!.array; for (let i = 0; i < k.length; i += 3) { const t = k[i]; k[i] = k[i + 1]; k[i + 1] = t } hyl.computeVertexNormals() }
    // Háræðanet um pípluna: fjórir þræðir og þverbönd á milli þeirra í berkinum.
    const o = new THREE.Vector3(), net: THREE.BufferGeometry[] = []
    for (let k = 0; k < NS; k++) { const l: THREE.Vector3[] = []; for (let i = 0; i <= 520; i++) l.push(blodstadur(lerp(S0, SE, i / 520), k, o)!.clone()); net.push(ror(braut(l, 760), () => 0.05, 7, S0, SE)) }
    for (let s = S0 + 0.03, j = 0; s < SE - 0.02; s += s < sN || s > sF ? 0.0125 : 0.035, j++) { const k = j % NS, l: THREE.Vector3[] = []; for (let i = 0; i <= 8; i++) l.push(strengur(s + 0.003 * Math.sin((i / 8) * Math.PI), k + mjuk(0, 1, i / 8), o, 0.085 + 0.03 * Math.sin((i / 8) * Math.PI)).clone()); net.push(ror(braut(l, 14), () => 0.034, 6, s, s)) }
    for (let j = 0; j < 9; j++) { const y = 1.75 - j * 0.68 + 0.3 * (slembi(j, 51) - 0.5), l: THREE.Vector3[] = []; for (let i = 0; i <= 14; i++) { const a = Math.PI * (0.1 + 1.25 * (i / 14)), R = vidd(0.95) + 0.07; l.push(new THREE.Vector3(SX + Math.cos(a - 0.3) * R, y + (0.5 * slembi(j, 52) - 0.1) * (i / 14) + 0.06 * Math.sin(i * 0.8 + j * 2), Math.sin(a - 0.3) * R)) } l.unshift(new THREE.Vector3(BX - 0.05, y - 0.05, 0)); net.push(ror(braut(l, 34), () => 0.04, 6, 0.95, 0.95)) }
    return { pipa: ror(pipa, vidd, 26), hyl, net: sameina(net), adf: ror(adf, (u) => 0.23 - 0.06 * mjuk(0.75, 1, u), 22), fra: ror(fra, (u) => lerp(0.15, 0.1, u), 18), bla: ror(blaaed, (u) => 0.1 + 0.12 * mjuk(0.1, 0.9, u), 18), hnodri: sameina(lykkjur.map((x) => ror(x, (u) => 0.088 + 0.03 * (1 - Math.sin(Math.PI * u)), 10))) }
  }, [])
  const m = useMemo(() => ({
    bak: frumuveggur(true, '#d99a78', '#8f4a3c', { breidd: 0.21, kringum: 9, al: 0 }), fram: frumuveggur(false, '#ffd9b4', '#e09a70', { breidd: 0.21, kringum: 9, al: 0.05 }), hbak: frumuveggur(true, '#a4604f', '#5e2c2a', { breidd: 0.33, kringum: 20, al: 0 }), hfram: frumuveggur(false, '#ffdcc0', '#dba080', { breidd: 0.33, kringum: 20, al: 0.02 }), vefur: vefjabak(),
    net: new THREE.ShaderMaterial({ transparent: true, uniforms: { sn: { value: sN }, uMerkt, uDauf }, vertexShader: 'attribute float s;varying vec3 n,v;varying float vs;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);vs=s;gl_Position=projectionMatrix*p;}', fragmentShader: `uniform float sn,uDauf;uniform vec2 uMerkt;varying vec3 n,v;varying float vs;void main(){${LJOS}vec3 N=normalize(n),V=normalize(v);float lj=.4+.8*max(0.,dot(N,L)),gl=pow(max(0.,dot(reflect(-L,N),V)),30.);vec3 c=mix(vec3(.72,.07,.09),vec3(.2,.13,.5),smoothstep(0.,.8,vs));float hr=step(uMerkt.x,vs)*step(vs,uMerkt.y);gl_FragColor=vec4((c*lj+gl*.3)*mix(1.,mix(.35,1.1,hr),uDauf),.95);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}` }),
  }), [])
  const rautt = useGler('#ff6a62', 1), blatt = useGler('#8f9dff', 1), glasgler = useGler('#cfe6ff', 0.9)
  const e = useMemo(() => Array.from({ length: N }, (_, i) => ({ f: slembi(i), id: -1, ef: efni[0], ut: '' as 'ekki' | 'upp' | 'thvag' | 'seyt' | '', s0: 0 })), []), v = useMemo(() => new THREE.Vector3(), []), glas = useRef<THREE.Mesh>(null), gm = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffd23d', roughness: 0.15, transparent: true, opacity: 0.85, envMapIntensity: 0.4 }), []), lg = useMemo(() => new THREE.Color(), [])
  const fot = useMemo(() => { const l: { p: THREE.Vector3; n: THREE.Vector3; q: THREE.Quaternion }[] = []; for (let i = 0; i < 40; i++) { const L = lykkjur[i % LYK], j = 25 + Math.floor(slembi(i, 41) * 100), p = L.p[j], ut = p.clone().sub(HN).normalize(), n = L.n[j].clone().multiplyScalar(ut.dot(L.n[j])).addScaledVector(L.b[j], ut.dot(L.b[j])).normalize(); l.push({ p: p.clone().addScaledVector(n, 0.1), n, q: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), n) }) } return l }, [])
  const lykill = efni.join(), sid = useRef('')
  useFrame((_, dt) => {
    NYRA.a += (NYRA.adh - NYRA.a) * Math.min(1, dt * 2); uDauf.value += ((merktur ? 1 : 0) - uDauf.value) * Math.min(1, dt * 5)
    if (merktur) { const [a, b] = merktur === 'hnodri' ? [-1, -0.005] : B[merktur]; uMerkt.value.set(a, b) }
    if (sid.current !== lykill) { sid.current = lykill; e.forEach((x) => { x.id = -1 }) }
    if (glas.current) { const h = lerp(1.9, 0.3, NYRA.a * (1 - 0.85 * NYRA.stifla) * (1 - 0.45 * NYRA.sykur) * (1 - 0.35 * Math.max(0, NYRA.fjaer))); glas.current.scale.y += (h - glas.current.scale.y) * Math.min(1, dt); glas.current.position.y = -7.15 + glas.current.scale.y / 2; gm.color.lerp(lg.setRGB(1, lerp(0.82, 0.2, NYRA.a * (1 - NYRA.stifla)), lerp(0.3, 0, NYRA.a * (1 - NYRA.stifla))), Math.min(1, dt * 1.5)) }
  })
  const veljaOrlog = (x: (typeof e)[0], i: number, lota: number) => {
    const r = (k: number) => slembi(i * 7 + lota * 131, k), E = EFNI[x.ef = efni[i % efni.length]]
    if (!E.siast || r(1) > 0.8) { x.ut = E.seyting && r(5) < 0.5 ? 'seyt' : 'ekki'; x.s0 = E.seyting ? B[E.seyting][0] - 0.02 : 0; return }
    let a = r(2)
    for (const h of ['bnaer', 'nidur', 'upp', 'bfjaer', 'safn'] as const) {
      let m = E.upp[h] ?? 0
      if (x.ef === 'glukosi' && NYRA.syki) m *= 0.6
      if (x.ef === 'vatn' && vatnslag) m = h === 'safn' ? 0.3 * NYRA.a * 1.02 : h === 'bfjaer' ? 0.1 : m * 0.75
      if (NYRA.sykur && x.ef !== 'vatn' && h === 'bnaer') m *= x.ef === 'glukosi' ? 1 - 0.45 * NYRA.sykur : 1 - 0.1 * NYRA.sykur
      if (NYRA.stifla) m *= x.ef === 'vatn' ? (h === 'safn' ? 1 - 0.85 * NYRA.stifla : h === 'nidur' ? 1 - 0.5 * NYRA.stifla : 1) : h === 'upp' ? 1 - 0.92 * NYRA.stifla : 1
      if (NYRA.fjaer >= 0) m = x.ef === 'natrium' ? (h === 'bnaer' ? 0.52 : h === 'upp' ? 0.2 : h === 'bfjaer' ? 0.24 * (1 - 0.95 * NYRA.fjaer) : h === 'safn' ? 0.03 : 0) : h === 'safn' ? m * (1 - 0.35 * NYRA.fjaer) : m
      if (a < m) { x.ut = 'upp'; x.s0 = B[h][0] + (B[h][1] - B[h][0]) * (0.1 + 0.8 * r(3)); return }
      a -= m
    }
    x.ut = 'thvag'
  }
  /** Leið blóðsins í q (0 til 1): aðfærsluslagæðlingur, hnoðri, háræðar, bláæð. */
  const blodleid = (q: number, i: number, o: THREE.Vector3) => (q < qA ? kv(adf, q / qA, o) : q < qH ? kv(lykkjur[i % LYK], (q - qA) / (qH - qA), o) : blodstadur((q - qH) / (1 - qH), i % NS, o))
  const merki = (h: Hluti) => <Merki key={h} position={HLUTAR[h].p} hlid={HLUTAR[h].h} texti={HLUTAR[h].n} flokkur={`${HLUTAR[h].h ? 'lina ' : ''}${merktur && merktur !== h ? 'daufur' : ''}`} />
  const naerri = merktur === 'hnodri'
  return (
    <group position={[-0.6, 0.6, 0]}>
      <mesh position={[0.6, 0, -2.4]} material={m.vefur} renderOrder={-1}><planeGeometry args={[24, 18]} /></mesh>
      <mesh geometry={g.hyl} position={HN} material={m.hbak} /><mesh geometry={g.pipa} material={m.bak} />
      <mesh geometry={g.hnodri}><meshPhysicalMaterial color="#cf2f33" roughness={0.38} clearcoat={0.6} clearcoatRoughness={0.3} envMapIntensity={0.35} transparent opacity={0.62} /></mesh>
      <Agnir n={40} litur="#d9b7e6" ljos={0.08} f={(i, t, o) => { o.position.copy(fot[i].p); o.quaternion.copy(fot[i].q); o.scale.set(1, 1, 0.7) }}><sphereGeometry args={[0.062, 14, 10]} /></Agnir>
      <Agnir n={240} litur="#c79fd8" ljos={0.06} f={(i, t, o) => { const x = fot[i % 40], a = Math.floor(i / 40) / 6 * TAU + i; o.quaternion.copy(x.q); o.rotateZ(a); o.position.copy(x.p).add(v.set(0.085, 0, -0.03).applyQuaternion(o.quaternion)); o.rotateY(0.42) }}><boxGeometry args={[0.13, 0.02, 0.018]} /></Agnir>
      <mesh geometry={g.net} material={m.net} />
      <mesh geometry={g.adf} material={rautt} renderOrder={3} /><mesh geometry={g.fra} material={rautt} renderOrder={3} /><mesh geometry={g.bla} material={blatt} renderOrder={3} />
      <mesh geometry={g.pipa} material={m.fram} renderOrder={5} /><mesh geometry={g.hyl} position={HN} material={m.hfram} renderOrder={5} />
      <Agnir n={NK} litur="#e02a2a" ljos={0.12} f={(i, t, o) => { const q = (i / NK + slembi(i, 21) * 0.01 + t / T) % 1; if (!blodleid(q, i, o.position)) return false; const st = (q < qA ? 0.085 : q < qH ? 0.062 : 0.058) * Math.min(1, q / 0.02); if (q < qA) { o.position.y += (slembi(i, 22) - 0.5) * 0.22; o.position.z += (slembi(i, 23) - 0.5) * 0.22 } o.rotation.set(t + i, i * 2, t * 0.7); o.scale.set(st, st * 0.42, st) }}><sphereGeometry args={[1, 14, 10]} /></Agnir>
      <Agnir key={lykill + (vatnslag ? 'v' : '')} n={N} litur="#fff" lita={(i, c) => c.set(EFNI[e[i].ef].litur)} f={(i, t, o) => {
        const x = e[i], y = x.f + t / T, lota = Math.floor(y), q = y - lota, p = o.position
        if (lota !== x.id) { x.id = lota; veljaOrlog(x, i, lota) }
        const j = (k: number) => slembi(i, k) - 0.5; let dreif = 0.12
        if (x.ut === 'ekki') { if (!blodleid(q, i, p)) return false; dreif = q < qA ? 0.12 : 0.03 }
        else if (q < qA) kv(adf, q / qA, p)
        else if (q < qH) {
          const u = (q - qA) / (qH - qA)
          if (x.ut === 'seyt') { blodleid(q, i, p); dreif = 0.03 }
          else { // Síast út úr háræðinni, út í hýðisrýmið og þaðan í pípluna.
            const f = 0.22 + 0.3 * slembi(i, 31), L = lykkjur[i % LYK]; kv(L, Math.min(u, f), p)
            if (u > f) { const w = (u - f) / (1 - f), ut = v.copy(p).sub(HN).setLength(0.98).add(HN); p.lerp(ut, mjuk(0, 0.35, w)); if (w > 0.3) p.lerp(kv(pipa, 0, v), mjuk(0.3, 1, w)) } else dreif = 0.03
          }
        } else {
          const s = (q - qH) / (1 - qH), bl = 0.02, k = i % NS
          if (x.ut === 'seyt') { if (s < x.s0) { blodstadur(s, k, p); dreif = 0.03 } else { blodstadur(x.s0, k, p); p.lerp(kv(pipa, s, v), mjuk(x.s0, x.s0 + bl, s)); dreif = 0.12 } }
          else if (x.ut === 'upp' && s > x.s0) {
            if (x.s0 < SE) { const b = blodstadur(s, k, v); if (!b) return false; const w = mjuk(x.s0, x.s0 + bl, s); kv(pipa, s, p).lerp(v, w); dreif = lerp(0.12, 0.03, w) }
            else { // Úr safnpíplunni fer efnið í bláæðina við hliðina og upp með henni.
              const y0 = pipa.p[Math.round(x.s0 * (M - 1))].y, u0 = Math.max(0, (y0 + 4.1) / blaaed.l), u = u0 + ((s - x.s0) * pipa.l) / blaaed.l; if (u > 0.985) return false
              const w = mjuk(x.s0, x.s0 + bl * 1.6, s); kv(pipa, x.s0, p).lerp(kv(blaaed, u, v), w); dreif = 0.08
            }
          } else { if (s > EE + 0.01 && !vatnslag) return false; kv(pipa, s, p); dreif = vidd(s) * 0.95 }
        }
        p.x += j(11) * dreif; p.y += j(12) * dreif; p.z += j(13) * dreif
        o.scale.setScalar(Math.min(1, q / 0.02, (1 - q) / 0.012) * (x.ef === 'protein' ? 1.5 : 1))
      }}><sphereGeometry args={[0.062, 12, 10]} /></Agnir>
      {vatnslag && <>
        <Agnir n={30} litur="#4fc3e8" ljos={0.12} f={(i, t, o) => { if (i / 30 > NYRA.a) return false; const y = 1.6 - (Math.floor(i / 2) / 15) * 6.2, s = i % 2 ? 1 : -1; o.position.set(SX + s * 0.36, y, 0.12); o.rotation.set(0, 0, Math.PI / 2); o.scale.setScalar(1 + 0.08 * Math.sin(t * 3 + i)) }}><torusGeometry args={[0.1, 0.045, 12, 24]} /></Agnir>
        <mesh position={[SX, -6.2, 0]} material={glasgler} renderOrder={6}><cylinderGeometry args={[0.72, 0.6, 2, 40, 1, true]} /></mesh><mesh ref={glas} position={[SX, -6.6, 0]} material={gm}><cylinderGeometry args={[0.66, 0.58, 1, 40]} /></mesh>
        <Merki position={[SX - 0.4, 0.4, 0]} hlid={-40} texti="Vatnsgöng" flokkur="lina" /><Merki position={[SX + 0.75, -6.3, 0]} hlid={20} texti="Þvag" />
      </>}
      {!vatnslag && (Object.keys(HLUTAR) as Hluti[]).filter((h) => !(naerri && h === 'hnodri')).map(merki)}
      {!vatnslag && <><Merki position={naerri ? [-4.75, 4.45, 0] : [-5.6, 3.35, 0]} texti="Aðfærsluslagæðlingur" flokkur="daufur" /><Merki position={[-3.4, 1.55, 0.4]} hlid={-30} texti="Fráfærsluslagæðlingur" flokkur="lina daufur" /><Merki position={[7, 3, 0]} texti="Til nýrnabláæðar" flokkur="daufur" /><Merki position={[SX, -5.3, 0]} texti="Þvag" flokkur="daufur" /></>}
      {merktur === 'bnaer' && <Merki position={[-1.5, 2.6, 0.3]} hlid={-60} texti="Háræðar um píplurnar" flokkur="lina" />}
      {naerri && <><Merki position={[-3, 3.75, 0.6]} hlid={90} texti="Háræðar æðahnoðrans" flokkur="lina" /><Merki position={[fot[3].p.x, fot[3].p.y, fot[3].p.z]} hlid={-110} texti="Fótfruma (podocyte)" flokkur="lina" /><Merki position={[-2.45, 2.3, 0.3]} hlid={70} texti="Rými hnoðrahýðis" flokkur="lina" /></>}
    </group>
  )
}
