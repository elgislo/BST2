import * as THREE from 'three'
import { vefjaefni, type Vefjagerd } from '../svid/vefur'

/** Hreyfing sneiðarinnar. Hver hnútur fær vægi eftir því hvort hann er í tungu, gómfillu, kokvegg, barkakýli, kjálka eða vörum
 * og skuggarinn færir hann eftir stöðunni hér að neðan. Mál eru í mm í hnitum höfuðsins, z fram og y upp. */
export interface Stada {
  /** Tungan: rót, aftari bungan, miðjan, blaðið og broddurinn. Færsla [z, y] í mm. */
  tunga: [number, number][]
  gomur: [number, number]; /** kokveggurinn: hæð bylgjunnar og hve langt hún þrýstir fram */ kok: [number, number]
  bark: [number, number]; /** barkakýlislokið, 0 upprétt og 1 yfir opinu */ lok: number; /** raddböndin, 0 opin og 1 saman */ radd: number
  /** opnun kjálkans í radíönum */ kjalki: number; /** efri vör upp, neðri vör niður og báðar fram */ varir: [number, number, number]; /** opnun vélindans */ velinda: number
}
export const HVILD: Stada = { tunga: [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0]], gomur: [0, 0], kok: [-60, 0], bark: [0, 0], lok: 0, radd: 0, kjalki: 0, varir: [0, 0, 0], velinda: 0 }
const P: [number, number][] = [[32, -60], [44, -47], [58, -42], [73, -45], [86, -52]]
export const nyStada = (): Stada => ({ tunga: HVILD.tunga.map((x) => [...x] as [number, number]), gomur: [0, 0], kok: [-60, 0], bark: [0, 0], lok: 0, radd: 0, kjalki: 0, varir: [0, 0, 0], velinda: 0 })
/** Færir stöðuna í átt að marki. */
export function elta(s: Stada, m: Partial<Stada>, k: number) {
  const f = (a: number[], b: number[]) => b.forEach((x, i) => { a[i] += (x - a[i]) * k })
  if (m.tunga) m.tunga.forEach((x, i) => f(s.tunga[i], x)); if (m.gomur) f(s.gomur, m.gomur); if (m.kok) f(s.kok, m.kok); if (m.bark) f(s.bark, m.bark); if (m.varir) f(s.varir, m.varir)
  for (const x of ['lok', 'radd', 'kjalki', 'velinda'] as const) if (m[x] !== undefined) s[x] += (m[x]! - s[x]) * k
}
const u = { hT: { value: P.map(([z, y]) => new THREE.Vector4(z / 10, y / 10, 0, 0)) }, hG: { value: new THREE.Vector2() }, hK: { value: new THREE.Vector2(-6, 0) }, hB: { value: new THREE.Vector2() }, hE: { value: 0 }, hR: { value: 0 }, hJ: { value: 0 }, hV: { value: new THREE.Vector3() }, hO: { value: 0 } }
export function setja(s: Stada) {
  s.tunga.forEach(([z, y], i) => { u.hT.value[i].z = z / 10; u.hT.value[i].w = y / 10 }); u.hG.value.set(s.gomur[0] / 10, s.gomur[1] / 10); u.hK.value.set(s.kok[0] / 10, s.kok[1] / 10); u.hB.value.set(s.bark[0] / 10, s.bark[1] / 10)
  u.hE.value = s.lok; u.hR.value = s.radd; u.hJ.value = s.kjalki; u.hV.value.set(s.varir[0] / 10 - 0.085, s.varir[1] / 10 - 0.085, s.varir[2] / 10); u.hO.value = s.velinda / 10
}

/* ---------- Vægi hnútanna ---------- */
const threp = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
const TUNGA: [number, number][] = [[88, -52.5], [87, -49], [80, -45.5], [70, -42.5], [60, -40.5], [50, -41], [41, -45], [33.5, -53], [29.5, -62], [28, -70], [31, -77], [38, -79], [44, -74], [58, -69.5], [72, -69], [78, -66], [78.5, -59], [85, -55]]
const lina = (p: [number, number][], z: number, y: number, lokud: boolean) => { let d = 1e9, inni = false; for (let i = lokud ? 0 : 1, j = lokud ? p.length - 1 : 0; i < p.length; j = i++) { const [ax, ay] = p[j], [bx, by] = p[i], ex = bx - ax, ey = by - ay, t = Math.max(0, Math.min(1, ((z - ax) * ex + (y - ay) * ey) / (ex * ex + ey * ey))); d = Math.min(d, Math.hypot(z - ax - t * ex, y - ay - t * ey)); if (lokud && ay > y !== by > y && z < ((bx - ax) * (y - ay)) / (by - ay) + ax) inni = !inni } return inni ? -d : d }
const GOMUR: [number, number][] = [[50, -29], [38, -28.6], [30, -29.8], [24.4, -33], [21.5, -37], [20, -43]]
const fall = (p: [number, number][]) => (y: number) => { for (let i = 1; i < p.length; i++) if (y >= p[i][0]) { const t = Math.max(0, Math.min(1, (y - p[i][0]) / (p[i - 1][0] - p[i][0]))); return p[i][1] + (p[i - 1][1] - p[i][1]) * t } return p[p.length - 1][1] }
/** Afturveggur koksins og miðja vélindans eftir hæð. */
export const VEGGUR = fall([[-14, 15], [-30, 13], [-45, 11.5], [-60, 9.5], [-75, 8], [-90, 7], [-112, 6.4], [-136, 2.7], [-156, -1.4]])
const SKIL = fall([[-86, 13], [-96, 11], [-104, 8.6], [-112, 7.4], [-136, 3.7], [-156, 0]])
export type Hvad = 'vefur' | 'lok' | 'bark' | 'kjalki' | 'fast' | 'bein'
/** aW: tunga, gómur, kokveggur, barkakýli. aX: kjálki, efri vör, neðri vör. */
export function vaegi(g: THREE.BufferGeometry, hvad: Hvad) {
  if (g.attributes.aW) return g
  const p = g.attributes.position, W = new Float32Array(p.count * 4), X = new Float32Array(p.count * 3)
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) * 10, y = p.getY(i) * 10, z = p.getZ(i) * 10
    if (hvad === 'fast') continue
    if (hvad === 'kjalki') { X[i * 3] = 1; continue }
    if (hvad === 'bein') { X[i * 3] = threp(54, 60, z) * threp(-54, -57, y); W[i * 4 + 3] = z > 30 && z < 50 && y < -70 && y > -90 ? 0.62 : 0; continue }
    if (hvad === 'lok' || hvad === 'bark') { W[i * 4 + 3] = 1; continue }
    const dT = lina(TUNGA, z, y, true), wT = 1 - threp(0.4, 5, dT), dG = lina(GOMUR, z, y, false), vb = VEGGUR(y), sk = SKIL(y)
    W[i * 4] = wT * (y > -94 ? 1 : 0); W[i * 4 + 1] = threp(46, 25, z) * (1 - threp(3.8, 8, dG)) * threp(16.4, 18.4, z)
    W[i * 4 + 2] = threp(vb + 5, vb + 0.6, z) * threp(vb - 10, vb - 1, z) * threp(-14, -24, y) * (y < -108 ? threp(sk + 0.6, sk - 0.6, z) : 1)
    W[i * 4 + 3] = threp(sk - 0.6, sk + 0.9, z) * threp(-64, -86, y) * threp(-152, -118, y) * (1 - threp(44, 66, z)) * (1 - W[i * 4 + 2])
    const nedri = z > 97 ? (y < -47.4 ? 1 : 0) : Math.max(threp(-45, -50.5, y), 1 - threp(0.5, 4, dT)), J = threp(34, 62, z) * nedri * threp(-108, -88, y)
    X[i * 3] = J; const l = threp(95, 101, z) * threp(31, 15, Math.abs(x)); X[i * 3 + 1] = y >= -47.4 ? l * threp(-31, -41, y) : 0; X[i * 3 + 2] = y < -47.4 ? l * threp(-65, -56, y) : 0
  }
  g.setAttribute('aW', new THREE.BufferAttribute(W, 4)); g.setAttribute('aX', new THREE.BufferAttribute(X, 3)); return g
}
const GLSL = /* glsl */ `
attribute vec4 aW;attribute vec3 aX;uniform vec4 hT[5];uniform vec2 hG,hK,hB;uniform vec3 hV;uniform float hE,hR,hJ,hO;
vec3 hreyfa(vec3 p){vec3 q=p;
#ifdef LOKID
{vec2 d=p.zy-vec2(3.3,-9.7),e=vec2(-.203,.979),n=vec2(-.979,-.203);float l=dot(d,e),w=dot(d,n),a=hE*1.72+.0001,L=.75;if(l>0.){float t=a*min(1.,l/L),R=L/a,m=max(0.,l-L);q.zy=vec2(3.3,-9.7)+e*(R*sin(t)+m*cos(a))+n*(R*(1.-cos(t))+m*sin(a))+w*(n*cos(t)-e*sin(t));}}
#endif
if(aW.x>0.){vec2 d=vec2(0.);float m=.0001;for(int i=0;i<5;i++){vec2 r=p.zy-hT[i].xy;float g=exp(-dot(r,r)/1.5);d+=g*hT[i].zw;m+=g;}q.zy+=aW.x*d/max(m,1.)*mix(1.,.55,smoothstep(1.,2.4,abs(p.x)));}
q.zy+=aW.y*hG;q.z+=aW.z*(hK.y*exp(-pow((p.y-hK.x)/1.15,2.))-hO*.25*smoothstep(-9.8,-10.8,p.y));
q.zy+=aW.w*hB;
if(aX.x>0.){vec2 d=q.zy-vec2(.9,-1.6);float a=-hJ*aX.x,c=cos(a),n=sin(a);q.zy=vec2(.9,-1.6)+vec2(d.x*c-d.y*n,d.x*n+d.y*c);}
q.y+=aX.y*hV.x-aX.z*hV.y;q.z+=(aX.y+aX.z)*hV.z;
#ifndef LOKID
{float g=exp(-pow((p.y+10.34)/.3,2.))*smoothstep(1.4,1.8,p.z)*smoothstep(3.5,3.2,p.z)*step(p.x,-.02)*smoothstep(-.95,-.6,p.x);q.x+=(-.03-p.x)*g*hR*.92;}
#endif
return q;}`
export function hreyfiefni(gerd: Vefjagerd, lok: boolean) {
  const m = vefjaefni(gerd), f = m.onBeforeCompile
  m.customProgramCacheKey = () => `hreyfing${lok}${(gerd.blodrur ?? 0) > 0}`
  m.onBeforeCompile = (s, r) => { f.call(m, s, r); Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('varying vec3 vO;', `varying vec3 vO;\n${lok ? '#define LOKID\n' : ''}${GLSL}`).replace('vO=position;', 'vO=position;transformed=hreyfa(position);') }
  return m
}
