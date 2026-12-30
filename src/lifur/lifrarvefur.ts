import * as THREE from 'three'

/* Stílfærð áferð lifrarfrumnaplatnanna, reiknuð í skjákortinu út frá stað í þrívídd. Engar myndir, svo upplausnin er ótakmörkuð.
 * Hver fruma er Voronoi-hólf um 0,33 að stærð með eigin blæ og daufri línu á mörkunum. Ljósari brún þar sem flöturinn snýr frá. */
const GLSL = /* glsl */ `
vec3 lh3(vec3 p){p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6)));return fract(sin(p)*43758.5453);}
float lh(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}
float ln(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(lh(i),lh(i+vec3(1,0,0)),f.x),mix(lh(i+vec3(0,1,0)),lh(i+vec3(1,1,0)),f.x),f.y),mix(mix(lh(i+vec3(0,0,1)),lh(i+vec3(1,0,1)),f.x),mix(lh(i+vec3(0,1,1)),lh(i+vec3(1,1,1)),f.x),f.y),f.z);}
float lf(vec3 p){return ln(p)*.5+ln(p*2.1+5.)*.3+ln(p*4.3+9.)*.2;}
// Voronoi: x = fjarlægð í næsta miðpunkt, y = bil að næstu mörkum, z = auðkenni hólfs.
vec3 lvor(vec3 p){vec3 i=floor(p),f=fract(p);float d1=9.,d2=9.;vec3 id=vec3(0);vec3 m1=vec3(0);
 for(int a=-1;a<2;a++)for(int b=-1;b<2;b++)for(int c=-1;c<2;c++){vec3 g=vec3(a,b,c);vec3 o=lh3(i+g)*.85+.075;vec3 r=g+o-f;float d=dot(r,r);if(d<d1){d2=d1;d1=d;id=i+g;m1=r;}else if(d<d2)d2=d;}
 return vec3(sqrt(d1),(sqrt(d2)-sqrt(d1))*.5,lh(id));}
vec3 lhalla(vec3 e,vec3 n,vec2 d,float s){vec3 x=normalize(dFdx(e)),y=normalize(dFdy(e));float l=length(dFdx(e))+1e-7,m=length(dFdy(e))+1e-7;vec3 a=cross(y,n),b=cross(n,x);float k=dot(x,a);vec3 g=sign(k)*(d.x/l*a+d.y/m*b);return normalize(abs(k)*n-s*g);}`

/** lSn opnar fleyg (0 til 1), lSy sýnir svæðin þrjú, lSk er hve langt skaðinn nær og lSs er 1 ef hann byrjar við miðbláæð, 0 við hornin. */
export interface Lifrarvefur { lS: { value: number }; lK: { value: number }; lSn: { value: number }; lSy: { value: number }; lSk: { value: number }; lSs: { value: number } }
/** Efni lifrarfrumnaplatna í lifrarbledill.glb. Stillt með userData.u (sjá Lifrarvefur). */
export function lifrarvefur() {
  const m = new THREE.MeshPhysicalMaterial({ color: '#7a2e26', roughness: 0.78, clearcoat: 0, sheen: 0.3, sheenColor: new THREE.Color('#ff9a86'), sheenRoughness: 0.5, envMapIntensity: 0.45, side: THREE.DoubleSide })
  const u: Lifrarvefur = { lS: { value: 1 / 0.33 }, lK: { value: 1 }, lSn: { value: 0 }, lSy: { value: 0 }, lSk: { value: 0 }, lSs: { value: 1 } }; m.userData.u = u
  m.customProgramCacheKey = () => 'lifrarvefur'
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u)
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 lO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nlO=position;')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 lO;uniform float lS,lK,lSn,lSy,lSk,lSs;float lHaed;\n${GLSL}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      {vec3 q=lO*lS+.25*vec3(lf(lO*1.5),lf(lO*1.5+3.),lf(lO*1.5+7.));vec3 v=lvor(q);
       vec3 c=mix(vec3(.54,.17,.13),vec3(.48,.14,.11),v.z);
       c=mix(c,vec3(.32,.11,.1),(1.-smoothstep(.0,.035,v.y))*.45*lK);
       float ap=4.3301,hd=max(max(abs(dot(lO.xy,vec2(.866,.5))),abs(dot(lO.xy,vec2(-.866,.5)))),abs(lO.y)),d=clamp((ap-hd)/ap,0.,1.);
       float aw=abs(mod(atan(lO.y,lO.x)-4.9+9.4248,6.2832)-3.1416),lag=floor((lO.z+1.15)/.46);
       if(lSn>.01&&aw<lSn*1.35-(4.-lag)*.13)discard;
       vec3 sv=d<.34?vec3(1.,.42,.36):d<.64?vec3(.95,.71,.36):vec3(.36,.53,.9);c=mix(c,sv*.85,.72*lSy);
       float uu=lSs>.5?1.-d:d;c=mix(c,vec3(.16,.1,.14),smoothstep(uu-.12,uu+.12,lSk)*.92);
       if(!gl_FrontFacing)c*=.6;
       lHaed=0.;diffuseColor.rgb=c*c;}`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vec3(1.,.45,.38)*.1*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);')
  }
  return m
}
