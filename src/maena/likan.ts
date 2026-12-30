// BRÁÐABIRGÐA: mænan, taugarnar, himnurnar og húðgeirarnir er reiknað í kóða og á að smíða í Blender síðar, í sömu hnitum og með sömu nöfnum.
import * as THREE from 'three'
import type { P3 } from '../sjukdomar/Senur'
import GONG from './gongin.json'

/* Mænan er reiknuð hér eftir mænuganginum sem var mældur í hryggjarliðunum (scripts/build-maena.mjs). Hnitin eru þau sömu og í likami.glb og 1 eining er 10 cm. */
export type Svaedi = 'hals' | 'brjost' | 'lend' | 'spjald' | 'rofa'
export interface Hluti1 { i: number; n: string; sv: Svaedi }
const rod = (st: string, n: number, sv: Svaedi) => Array.from({ length: n }, (_, k) => ({ n: `${st}${k + 1}`, sv }))
/** Mænutaugarnar 31, frá C1 niður í rófutaug. */
export const TAUGAR: Hluti1[] = [...rod('C', 8, 'hals'), ...rod('T', 12, 'brjost'), ...rod('L', 5, 'lend'), ...rod('S', 5, 'spjald'), { n: 'Co', sv: 'rofa' as Svaedi }].map((x, i) => ({ ...x, i }))
export const SVLIT: Record<Svaedi, string> = { hals: '#ffb648', brjost: '#5fb4ff', lend: '#6fdc9a', spjald: '#c98aff', rofa: '#ff8aa8' }
export const SVNAFN: Record<Svaedi, string> = { hals: 'Hálstaug', brjost: 'Brjósttaug', lend: 'Lendataug', spjald: 'Spjaldtaug', rofa: 'Rófutaug' }

const LIDIR = Object.values(GONG) as [number, number, number][]
const LINA: [number, number][] = [[6.6, -0.2], [6.36, -0.235], ...LIDIR.map(([y, z]) => [y, z] as [number, number]), [0.55, -0.45], [0.36, -0.56], [0.16, -0.7], [-0.02, -0.8], [-0.2, -0.86], [-0.45, -0.82], [-0.65, -0.76]]
/** Miðja mænugangsins í hæðinni y. */
export function gangz(y: number) { for (let i = 1; i < LINA.length; i++) if (y >= LINA[i][0]) { const [a, b] = [LINA[i - 1], LINA[i]], t = Math.min(1, Math.max(0, (y - b[0]) / (a[0] - b[0]))); return b[1] + (a[1] - b[1]) * t } return LINA.at(-1)![1] }
export const ENDI = 1.83
/** Hvar hver mænudeild byrjar. Mænan er styttri en hryggurinn og deildirnar sitja því ofar en liðirnir sem taugarnar heita eftir. */
const BYRJA = [6.3, 6.16, 6.02, 5.88, 5.74, 5.6, 5.46, 5.33, 5.2, 5.02, 4.83, 4.64, 4.44, 4.24, 4.04, 3.84, 3.64, 3.44, 3.25, 3.07, 2.9, 2.78, 2.67, 2.57, 2.47, 2.38, 2.28, 2.19, 2.1, 2.02, 1.94, ENDI]
export const deildY = (i: number) => (BYRJA[i] + BYRJA[i + 1]) / 2
const lidY = (k: number) => LIDIR[k][0]
/** Hæðin þar sem taugin fer út úr hryggnum. C1 til C7 fara út ofan við sinn lið, C8 undir C7 og allar aðrar undir sínum lið. */
export const utY = (i: number) => i === 0 ? 6.32 : i <= 7 ? (lidY(i - 1) + (lidY(i) ?? 0)) / 2 : i <= 23 ? (lidY(i - 1) + lidY(i)) / 2 - 0.02 : i === 24 ? 0.66 : [0.36, 0.18, 0.02, -0.14, -0.36, -0.5][i - 25]
export const utX = (i: number) => i <= 7 ? 0.17 : i <= 19 ? 0.13 : i <= 24 ? 0.17 : [0.2, 0.17, 0.14, 0.12, 0.06, 0.03][i - 25]
/** Hálfbreidd mænunnar frá hlið til hliðar og fram og aftur. */
export function vidd(y: number): [number, number] {
  const b = (c: number, s: number) => Math.exp(-(((y - c) / s) ** 2)), mj = Math.min(1, Math.max(0, (y - ENDI) / 0.42)), k = Math.sqrt(mj)
  return [(0.046 + 0.022 * b(5.5, 0.42) + 0.006 * b(6.2, 0.3) + 0.015 * b(2.55, 0.32)) * k + 0.002, (0.037 + 0.007 * b(5.5, 0.42) + 0.009 * b(2.55, 0.32)) * k + 0.002]
}
/** Leið rótar frá mænunni og út um liðgatið. h er -1 hægra megin og 1 vinstra megin. aftur er afturrótin. */
export function rotarleid(i: number, h: 1 | -1, aftur: boolean, ut = 1): P3[] {
  const y0 = deildY(i), y1 = utY(i), [rx, rz] = vidd(y0), x1 = utX(i), z0 = gangz(y0), z1 = gangz(y1) + (i >= 25 ? 0.05 : 0.035), d = y0 - y1, p: P3[] = [[h * rx * 0.72, y0, z0 + (aftur ? -rz * 0.72 : rz * 0.72)]]
  const br = Math.min(0.055, 0.03 + rx * 0.5) + 0.012 * ((i * 7) % 3) * (d > 0.4 ? 1 : 0)
  if (d > 0.16) { const n = Math.ceil(d / 0.22); for (let k = 0; k < n; k++) { const y = y0 - 0.06 - ((d - 0.12) * k) / n; if (y > y1 + 0.05) p.push([h * (br * (0.75 + 0.25 * Math.sin(k + i))), y, gangz(y) + (aftur ? -0.022 : 0.022) + 0.012 * Math.sin(i * 2.3 + k)]) } }
  p.push([h * x1, y1, z1 + (aftur ? -0.008 : 0.012)])
  if (ut > 0 && !aftur) { const L = (i <= 7 ? 0.22 : i <= 19 ? 0.24 : i <= 24 ? 0.34 : 0.16) * ut, dz = i <= 7 ? 0.1 : i <= 19 ? -0.03 : i <= 24 ? 0.16 : 0.2; p.push([h * (x1 + L * 0.5), y1 - 0.05 * ut - (i > 24 ? 0.05 : 0), z1 + dz * 0.5 * ut], [h * (x1 + L), y1 - 0.13 * ut - (i > 24 ? 0.12 : 0), z1 + dz * ut]) }
  return p
}
export function samein(g: THREE.BufferGeometry[]) {
  const P: number[] = [], N: number[] = [], A: number[] = [], U: number[] = [], I: number[] = []; let o = 0
  for (const x of g) { const p = x.attributes.position, n = x.attributes.normal, a = x.attributes.aN, u = x.attributes.uv; for (let i = 0; i < p.count; i++) { P.push(p.getX(i), p.getY(i), p.getZ(i)); N.push(n.getX(i), n.getY(i), n.getZ(i)); A.push(a ? a.getX(i) : 0); U.push(u ? u.getX(i) : 0, 0) } const J = x.index!; for (let i = 0; i < J.count; i++) I.push(J.getX(i) + o); o += p.count }
  const u = new THREE.BufferGeometry(); u.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); u.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); u.setAttribute('aN', new THREE.Float32BufferAttribute(A, 1)); u.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); u.setIndex(I); return u
}
export const merkja = (g: THREE.BufferGeometry, i: number) => { g.setAttribute('aN', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count).fill(i), 1)); return g }
const ferill = (p: P3[]) => new THREE.CatmullRomCurve3(p.map((x) => new THREE.Vector3(...x)), false, 'centripetal')
/** Allar taugarætur í einu neti. aN er númer taugarinnar og bætist 100 við vinstra megin. */
export function raeturnar(ut = 1) {
  const g: THREE.BufferGeometry[] = []
  for (let i = 0; i < 31; i++) for (const h of [-1, 1] as const) { const id = i + (h > 0 ? 100 : 0), r = i >= 29 ? 0.006 : i >= 20 && i <= 27 ? 0.013 : i <= 8 && i > 3 ? 0.013 : 0.0095
    for (const a of [true, false]) { const p = rotarleid(i, h, a, ut), n = Math.min(40, 8 + p.length * 4); g.push(merkja(new THREE.TubeGeometry(ferill(p), n, a ? r * 1.05 : r * 0.9, 7), id)) }
    const e = new THREE.SphereGeometry(1, 14, 10); e.scale(r * 2.6, r * 1.9, r * 1.9); e.translate(h * (utX(i) - 0.012), utY(i), gangz(utY(i)) + (i >= 25 ? 0.05 : 0.03)); g.push(merkja(e, id)) }
  return samein(g)
}
/** Mænan sjálf með grunnri skoru að framan. aN hleypur á heilum tölum eftir deildum. */
export function maenan(nidur = ENDI, upp = 6.5) {
  const H = 260, V = 40, P: number[] = [], A: number[] = [], U: number[] = [], I: number[] = []
  for (let j = 0; j <= H; j++) { const y = nidur + ((upp - nidur) * j) / H, [rx, rz] = vidd(y), z = gangz(y); let s = 0; while (s < 30 && y < BYRJA[s + 1]) s++
    for (let k = 0; k <= V; k++) { const a = (k / V) * Math.PI * 2, c = Math.cos(a - Math.PI / 2), sk = 1 - 0.3 * Math.exp(-((Math.sin(a / 2 - Math.PI / 4 - Math.PI / 4) / 0.09) ** 2)) - 0.08 * Math.exp(-((Math.cos(a / 2) / 0.07) ** 2)); P.push(c * rx * sk, y, z + Math.sin(a - Math.PI / 2) * -rz * sk); A.push(s); U.push(j / H, k / V) } }
  for (let j = 0; j < H; j++) for (let k = 0; k < V; k++) { const a = j * (V + 1) + k, b = a + V + 1; I.push(a, b, a + 1, b, b + 1, a + 1) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aN', new THREE.Float32BufferAttribute(A, 1)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g
}

/* ---------- Húðgeirarnir ---------- */
/* Fall sem segir hvaða mænutaug þjónar punkti á húðinni. Sami textinn er bæði keyrður á skjákortinu og í vafranum svo litur og smellur séu alltaf sammála.
   1 til 8 eru C1 til C8, 9 til 20 T1 til T12, 21 til 25 L1 til L5, 26 til 30 S1 til S5. 32 til 34 eru greinar þrenndartaugar. */
const FALL = `
float x=abs(px);
if(y>5.86||(y>5.55&&z>.42)){
 float q=smoothstep(.1,.72,x),s=.02*sin(z*9.+x*6.),k=z+.025*sin(y*8.);
 if(y>6.64+.16*q+s||(x<.1+.1*(6.75-y)&&y>6.42&&z>.8)){return k>-.2+.12*smoothstep(7.1,6.75,y)?32.:2.;}
 if(y>6.07+.52*q*q+s){return k>.14-.1*q?33.:(k>-.05?34.:2.);}
 return k>.02+.35*max(-.1,6.28-y)?34.:2.;
}
if(y<4.7){y+=.05*sin(x*3.1+z*2.3)+.025*sin(x*7.+z*4.);x+=.025*sin(y*4.1+z*3.);}
float hals=4.86+.1*smoothstep(.3,1.6,x);
if(y>5.32+.1*z){return y>5.86?2.:3.;}
if(y>hals-.12*step(1.3,x)&&x<2.05){return 4.;}
float bx=1.6+.22*max(0.,1.35-y);
if(x>bx&&y>-2.9){
 float c=y>2.?mix(2.12,1.98,(y-2.)/2.6):(y>0.?mix(2.48,2.12,y/2.):mix(2.8,2.48,(y+2.2)/2.2)),u=x-c;
 if(y>2.05){return u>-.13?5.:10.;}
 if(y>-.42){if(y<1.1&&abs(u-.02)<.1&&z<.08){return 7.;}return u>.02?6.:(y>.35?9.:8.);}
 if(x>2.93-.12*step(-.75,y)&&y>-1.62){return 6.;}
 return x>2.63?7.:8.;
}
float fr=smoothstep(-.35,.45,z);
if(y>-.05+.55*x*fr-.35*(1.-fr)){
 float a=y>3.9?mix(12.,9.6,(y-3.9)/.95):(y>3.15?mix(14.,12.,(y-3.15)/.75):(y>1.35?mix(18.,14.,(y-1.35)/1.8):mix(21.4,18.,(y-.1)/1.25)));
 float b=y>4.1?mix(12.,9.6,(y-4.1)/.75):(y>2.2?mix(18.,12.,(y-2.2)/1.9):(y>1.25?mix(21.,18.,(y-1.25)/.95):mix(25.4,21.,(y-.2)/1.05)));
 return clamp(floor(mix(b,a,fr)+.5),10.,25.);
}
if(z<-.28&&y>-2.35){
 float d=length(vec2(x*.9,y+1.55));
 if(d<.22){return 30.;}if(d<.5){return 29.;}if(d<.8){return 28.;}
 if(x>1.18-.16*(y+1.3)*(y+1.3)){return y>-.7?22.:23.;}
 return y+.5*(x-.6)*(x-.6)>-.35?26.:27.;
}
if(z<.1&&x<.3&&y>-2.5){return 29.;}
float m=y>-5.?.8:.78,w=(x-m)/.55;
if(y<-8.45){
 if(z<-.3){return 26.;}
 float f=(x-.34)/(1.36*mix(.62,1.,smoothstep(-.3,1.4,z)));
 return f<.34+.1*step(z,.6)?24.:(f<.74?25.:26.);
}
float k=y>-4.?-.08:(y>-6.?mix(-.38,-.08,(y+6.)/2.):-.3);
if(z<k-.22){
 if(y>-4.7){return w>.5?23.:(w>.02?26.:27.);}
 return w>.05?26.:(w>-.6?27.:24.);
}
float t=y-.55*w;
if(t>-1.05){return 21.;}if(t>-2.75){return 22.;}if(t>-4.55){return 23.;}
return w<.12?24.:25.;`
export const GEIRFALL = `float hudgeiri(float px,float y,float z){${FALL}}`
export const hudgeiri = new Function('px', 'y', 'z', `const abs=Math.abs,sin=Math.sin,max=Math.max,floor=Math.floor,mix=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),step=(e,v)=>v<e?0:1,vec2=(a,b)=>[a,b],length=(v)=>Math.hypot(v[0],v[1]),smoothstep=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)};${FALL.replace(/\bfloat\b/g, 'let')}`) as (px: number, y: number, z: number) => number
/** Heiti húðgeira eftir númeri. */
export const geiranafn = (n: number) => (n >= 32 ? ['V1', 'V2', 'V3'][n - 32] : TAUGAR[n - 1]?.n ?? '')
