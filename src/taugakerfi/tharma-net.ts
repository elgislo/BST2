import * as THREE from 'three'
import { L, samdrattur, teygja, type Likan } from './tharma-likan'

export const NA = 160
export const GULL = '#ffd24a', TEAL = '#4fe6d2'
/** Virknin á hverjum stað eftir þarminum: r er Auerbach (hreyfing), g er Meissner (seyti og blóðflæði), b er þenslan. */
export function virkniTexti() {
  const d = new Uint8Array(NA * 4), t = new THREE.DataTexture(d, NA, 1, THREE.RGBAFormat)
  t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true
  return t
}
export function skrifaVirkni(t: THREE.DataTexture, s: Likan, lifandi: number) {
  const d = t.image.data as Uint8Array
  for (let i = 0; i < NA; i++) {
    const x = -L / 2 + (L * i) / (NA - 1), c = samdrattur(s, x), g = Math.min(1, teygja(s, x) / 0.55)
    d[i * 4] = 255 * Math.min(1, Math.max(c, 0.75 * g)) * lifandi; d[i * 4 + 1] = 255 * Math.min(1, g + 0.3 * c) * lifandi; d[i * 4 + 2] = 255 * s.thensla; d[i * 4 + 3] = 255
  }
  t.needsUpdate = true
}
/** Taugaflækja sem möskvar úr frumum: línur á milli og björt hnoð í miðjunum. Birtan fylgir virkninni á staðnum og blikkar sjálf. */
export function netefni(litur: string, virkni: THREE.DataTexture, fin: boolean) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { c: { value: new THREE.Color(litur) }, a: { value: virkni }, t: { value: 0 }, lif: { value: 1 }, sk: { value: new THREE.Vector2(fin ? 2.6 : 1.45, fin ? 2.1 : 1.75) }, L: { value: L }, mode: { value: fin ? 1 : 0 } },
    vertexShader: 'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform vec3 c;uniform sampler2D a;uniform float t,lif,L,mode;uniform vec2 sk;varying vec3 vP;
vec2 h2(vec2 p){p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)));return fract(sin(p)*43758.5453);}
float h1(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}
void main(){
  float ang=atan(vP.y,vP.z);
  vec2 uv=vec2(vP.x*sk.x,ang*sk.y*1.3);
  vec2 ip=floor(uv),fp=fract(uv);float d1=8.,d2=8.;vec2 id=vec2(0.);
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(float(i),float(j));vec2 o=h2(ip+g);o=.5+.38*sin(t*.5+6.2831*o);vec2 r=g+o-fp;float d=dot(r,r);if(d<d1){d2=d1;d1=d;id=ip+g;}else if(d<d2){d2=d;}}
  float e=sqrt(d2)-sqrt(d1);
  float line=1.-smoothstep(0.,.1,e);float node=1.-smoothstep(.02,.17,sqrt(d1));
  vec4 v=texture2D(a,vec2(clamp(vP.x/L+.5,0.,1.),.5));
  float act=mode>.5?v.g:v.r;
  float hh=h1(id);float bl=pow(max(0.,sin(t*(1.1+2.4*hh)+hh*60.)),8.);
  float pulse=pow(max(0.,sin(t*3.+vP.x*2.2-hh*8.)),12.)*act;
  float k=lif*(line*(.3+1.1*act+.55*bl+.6*pulse)+node*(.55+1.5*act+1.2*bl));
  vec3 col=mix(c,vec3(1.,.28,.22),v.b*.8);
  gl_FragColor=vec4(col*k*1.15,clamp(k,0.,1.)*.9);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,
  })
}
