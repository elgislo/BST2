import * as THREE from 'three'
import { FJOLDI, fremsta, mj, type Atvik, type Egg } from './egg-likan'

/** Skipulag sviðsins og efnin sem senurnar deila. Hnit í einingum sviðsins, z = 0 er flöturinn sem allt er mælt við. */
export type P2 = [number, number]
export interface Utlit { simi: boolean; w: number; h: number; /** Punktar á einingu þegar ekkert er dregið nær. */ lp: number; cx: number; cy: number; kir: P2; kr: number; ov: P2; rx: number; ry: number; /** Stærð fullþroska eggbús. */ br: number; leg: P2; lb: number; lh: number; /** Einingar á hvern mm af legslímunni. */ mm: number; botn: number; leid: P2[]; maelir: { x: number; y: number; h: number }; rit: { x: number; y: number; b: number; h: number } }
export const FOV = 28, TAN = Math.tan((FOV / 2) * (Math.PI / 180))
export function utlit(w: number, h: number): Utlit {
  if (w < 760) {
    const y0 = 60 + 84, y1 = h - 152, BW = 7, BH = 10.2, lp = Math.min(w / BW, (y1 - y0) / BH), px = w / 2, py = (y0 + y1) / 2
    return { simi: true, w, h, lp, cx: -(px - w / 2) / lp, cy: (py - h / 2) / lp, kir: [0.1, 4.05], kr: 0.82, ov: [0.1, 0.95], rx: 2.35, ry: 1.6, br: 0.8, leg: [0.35, -3.05], lb: 5.4, lh: 3.7, mm: 0.36, botn: -4.45, leid: [[2.15, 3], [2.75, 2.9], [3.05, 2.1], [2.95, 0.6], [2.75, -0.6], [2.2, -1.55]], maelir: { x: 14, y: y0 + 32, h: Math.min(290, (y1 - y0) * 0.56) }, rit: { x: 10, y: 62, b: w - 20, h: 78 } }
  }
  const x0 = Math.min(396, w * 0.31), x1 = w - 16, y0 = 66, y1 = h - 158, BW = 14.6, BH = 8.7, lp = Math.min((x1 - x0) / BW, (y1 - y0) / BH), px = (x0 + x1) / 2, py = (y0 + y1) / 2, mh = Math.min(330, lp * 4.6)
  return { simi: false, w, h, lp, cx: -(px - w / 2) / lp, cy: (py - h / 2) / lp, kir: [-2.7, 3.15], kr: 1.02, ov: [-2.7, -1.45], rx: 2.95, ry: 1.98, br: 0.98, leg: [4.2, -1.35], lb: 5.3, lh: 5.4, mm: 0.52, botn: -3.6, leid: [[0.75, 1.35], [1.35, 2.35], [2.5, 2.95], [3.7, 2.85], [4.3, 2.2], [4.3, 1.1]], maelir: { x: px - 6.95 * lp, y: py + 1.45 * lp - mh / 2 - 6, h: mh }, rit: { x: px - 7 * lp, y: h - 146, b: Math.min(14 * lp, x1 - x0) - 108, h: 128 } }
}
/** Sæti eggbúanna á framhlið eggjastokksins. Aðeins fyrstu fjögur geta náð alla leið, þau eru næst eggjaleiðaranum. */
export const SAETI: P2[] = [[0.42, 0.46], [-0.08, 0.6], [0.7, 0.02], [-0.5, 0.42], [-0.76, -0.12], [-0.3, -0.18], [0.24, -0.36], [-0.2, -0.68]]
export const RZ = 1.25
export const VARP = 0.24
/** Hve langt út úr eggjastokknum yfirborðið er á þessum stað. */
export const yfirbord = (p: P2) => RZ * Math.sqrt(Math.max(0, 1 - p[0] ** 2 - p[1] ** 2))
/** Geisli eggbús eftir stærð þess. */
export const geisli = (u: Utlit, s: number) => u.br * (VARP + (1 - VARP) * s)
/** Miðja eggbúsins. Hin víkja aðeins fyrir því sem er stærst. */
export function stadur(u: Utlit, e: Egg, i: number, o: THREE.Vector3) {
  const p = SAETI[i], s = e.bu[i].s, z = yfirbord(p), k = e.forysta
  let x = u.ov[0] + p[0] * u.rx, y = u.ov[1] + p[1] * u.ry
  if (k >= 0 && k !== i) { const q = SAETI[k], dx = (p[0] - q[0]) * u.rx, dy = (p[1] - q[1]) * u.ry, d = Math.hypot(dx, dy) || 1, a = Math.max(0, geisli(u, e.bu[k].s) + geisli(u, s) * 0.86 - d) * 0.8; x += (dx / d) * a; y += (dy / d) * a }
  return o.set(x, y, z - 0.08 + 0.25 * geisli(u, s))
}

export interface Stada {
  e: Egg; u: Utlit; atvik: Atvik[]; t: number; /** Skjálfti og blossi, dofna sjálf. */ skjalfti: number; blossi: number
  /** Púls hvers eggbús þegar það fær FSH, og hve gamalt það er síðan það visnaði. */ puls: number[]; daudi: number[]
  kreist: number; mynni: THREE.Vector3; egg: THREE.Vector3; /** 0 til 1 á leiðinni frá eggbúi að eggjaleiðara, svo 1 til 2 inni í honum. */ ferd: number; gul: THREE.Vector3; bendill: THREE.Vector3; bendMark: number; /** Hvar slíman byrjar og endar á skjánum, svo örvarnar fari ekki út af henni. */ bil: [number, number]; hoggT: number; hoggG: number; /** Var sætið sem vann. */ saeti: number
}
export const nystada = (e: Egg, u: Utlit): Stada => ({ e, u, atvik: [], t: 0, skjalfti: 0, blossi: 0, puls: Array(FJOLDI).fill(0), daudi: Array(FJOLDI).fill(-1), kreist: 0, mynni: new THREE.Vector3(), egg: new THREE.Vector3(), ferd: -1, gul: new THREE.Vector3(), bendill: new THREE.Vector3(), bendMark: 0.5, bil: [0, 1], hoggT: 9, hoggG: 0, saeti: 0 })
export const vinnur = (e: Egg) => (e.forysta >= 0 ? e.forysta : Math.max(0, fremsta(e)))
/** Sprungið eggbú breytist í gulbú, 0 til 1, og visnar svo aftur. */
export const gulbustaerd = (e: Egg) => { if (!e.dEgglos) return 0; const q = e.d - e.dEgglos; return mj(0.05, 6.5, q) * (1 - 0.62 * mj(9, 13.5, q)) }

const SUD = /* glsl */ `
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float s3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec2 w3(vec3 x){vec3 i=floor(x),f=fract(x);float d=9.,e=9.;for(int a=-1;a<2;a++)for(int b=-1;b<2;b++)for(int c=-1;c<2;c++){vec3 g=vec3(a,b,c),q=i+g,r=g+vec3(h3(q),h3(q+17.3),h3(q+41.7))*.8+.1-f;float l=dot(r,r);if(l<d){e=d;d=l;}else e=min(e,l);}return sqrt(vec2(d,e));}`
export interface BuU { t: { value: number }; v: { value: number }; p: { value: number }; s: { value: number }; b: { value: number }; st: { value: THREE.Vector3 }; hr: { value: number } }
/** Eggbú: hunangslitur vökvi, kornlag við vegginn og æðaríkur hjúpur yst. v er hve visnað það er, p púls, b hve mikið það bungar út, st hvar. */
export function buefni() {
  const u: BuU = { t: { value: 0 }, v: { value: 0 }, p: { value: 0 }, s: { value: 0 }, b: { value: 0 }, st: { value: new THREE.Vector3(0.3, 0.6, 0.74) }, hr: { value: 0 } }
  const m = new THREE.ShaderMaterial({
    uniforms: u as unknown as Record<string, THREE.IUniform>,
    vertexShader: `uniform float t,v,b,hr;uniform vec3 st;varying vec3 n,w,o;varying float bu;${SUD}
      void main(){vec3 p=position;float a=max(0.,dot(normalize(p),normalize(st)));bu=b*pow(a,34.);p+=normal*(bu*.34+.012*sin(t*2.1+p.x*4.+p.y*3.)-v*.24*s3(p*3.2+4.)+hr*.03*sin(t*40.+p.y*9.));vec4 q=modelViewMatrix*vec4(p,1.);n=normalize(normalMatrix*normal);w=normalize(-q.xyz);o=position;gl_Position=projectionMatrix*q;}`,
    fragmentShader: `uniform float t,v,p,s;varying vec3 n,w,o;varying float bu;${SUD}
      void main(){vec3 N=normalize(n),V=normalize(w);float c=max(0.,dot(N,V)),f=1.-c;vec2 k=w3(o*(5.5+3.*s)+vec3(0.,0.,t*.05));float korn=smoothstep(.02,.2,k.y-k.x);
        vec3 vok=mix(vec3(.98,.71,.36),vec3(.95,.47,.4),smoothstep(.1,.62,f));vok+=vec3(.2,.13,.05)*smoothstep(.5,1.,c)*(.35+.4*s);
        vec3 lag=mix(vec3(.62,.2,.42),vec3(1.,.66,.8),korn*(.55+.45*smoothstep(.45,.1,k.x)));vec3 l=mix(vok,lag,smoothstep(.36,.6,f)*.92+.13*(1.-korn));
        l=mix(l,vec3(.78,.16,.2),smoothstep(.76,.97,f)*.85);float d=.5+.5*dot(N,normalize(vec3(-.45,.75,.55)));l*=.42+.8*d;
        l=mix(l,mix(vec3(.36,.25,.32),vec3(.52,.38,.42),korn)*(.5+.6*d),v*.9);l+=vec3(1.,.72,.6)*pow(f,3.)*.34*(1.-v);l+=vec3(.72,.42,1.)*p*(.08+.5*pow(f,1.6));l+=vec3(1.,.72,.4)*bu*.4;
        vec3 H=normalize(normalize(vec3(-.42,.72,.62))+V);l+=vec3(1.,.96,.92)*(pow(max(0.,dot(N,H)),70.)*.95+pow(max(0.,dot(N,normalize(normalize(vec3(.6,-.35,.55))+V))),22.)*.12)*(1.-.75*v);gl_FragColor=vec4(pow(max(l,0.),vec3(2.2)),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  })
  return { m, u }
}
/** Bakgrunnurinn: mjúkar fellingar inni í kviðarholinu með hlýju ljósi á bak við eggjastokkinn. */
export function bakefni() {
  const u = { t: { value: 0 }, m: { value: new THREE.Vector2() }, h: { value: new THREE.Color('#7a2c4a') }, b: { value: 0 } }
  return { u, m: new THREE.ShaderMaterial({ uniforms: u, depthWrite: false, vertexShader: 'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform float t,b;uniform vec2 m;uniform vec3 h;varying vec2 p;${SUD}
      void main(){vec2 q=p*.13;float a=s3(vec3(q*1.3,t*.03)),f=s3(vec3(q.x*2.2+a*2.4,q.y*2.9-a*1.7,t*.04+3.));float r=1.-abs(2.*f-1.);r=r*r*r;float d=length((p-m)*vec2(.075,.1));
        vec3 l=mix(vec3(.13,.045,.105),vec3(.05,.016,.055),smoothstep(0.,1.5,d));l*=.55;l+=h*.4*exp(-d*d*2.2);l+=vec3(.42,.12,.2)*r*.13*exp(-d*d*.8);l+=vec3(.3,.1,.26)*smoothstep(.5,.95,a)*.07;
        for(int i=0;i<9;i++){float k=float(i);vec2 c=vec2(mod(k*7.31+t*.12*(.5+h3(vec3(k))),30.)-15.,mod(k*4.17+t*.05,16.)-8.);float z=length(p-c),R=.35+.55*h3(vec3(k,2.,1.));l+=vec3(1.,.5,.5)*smoothstep(R,R*.5,z)*.016;}
        l+=b*vec3(.35,.4,.7);gl_FragColor=vec4(l,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` }) }
}
export const LITIR = { fsh: '#c48aff', lh: '#5ab0ff', est: '#ff9ad0', pro: '#ffc24a', inh: '#5fd6c0' }
