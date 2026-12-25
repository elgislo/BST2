import { useEffect, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

/** Blekpenninn. Hver hlutur er líka teiknaður á lag 1 með eigið númer, stefnu flatar og dýpt.
 *  Svarta línan er svo dregin á skjánum þar sem númerin mætast, þar sem dýptin stekkur og í skorum.
 *  Þannig getur lína eins hlutar aldrei stungist í gegnum annan. */
export const LAG = 1
let naest = 0
export function numeraefni() {
  naest = (naest % 2000) + 1
  return new THREE.ShaderMaterial({
    side: THREE.DoubleSide, uniforms: { nr: { value: naest } },
    vertexShader: 'attribute vec2 _fingur;varying vec2 fi;varying vec3 n;varying float d;void main(){fi=_fingur;vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;d=-p.z;gl_Position=projectionMatrix*p;}',
    fragmentShader: 'uniform float nr;varying vec2 fi;varying vec3 n;varying float d;void main(){vec3 m=normalize(n);if(m.z<0.)m=-m;gl_FragColor=vec4(m.xy,nr+step(.5,fi.y)*floor(fi.x*8.+.5)*.08,d);}',
  })
}
/** Ljósin þurfa að vera á báðum lögum, annars endurreiknar three efnin í hverjum ramma. */
export function Ljos() {
  const a = (l: THREE.Object3D) => { l.layers.enable(LAG) }
  return <><ambientLight intensity={1.5} onUpdate={a} /><directionalLight position={[-5, 9, 10]} intensity={1.9} onUpdate={a} /></>
}

export function Penni({ blek, ljos, breidd = 0.036 }: { blek: string; ljos: string; breidd?: number }) {
  const { gl, size, viewport } = useThree()
  const s = useMemo(() => {
    const litur = new THREE.WebGLRenderTarget(4, 4, { samples: 4, type: THREE.HalfFloatType })
    const numer = new THREE.WebGLRenderTarget(4, 4, { type: THREE.FloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter })
    const efni = new THREE.ShaderMaterial({
      depthTest: false, depthWrite: false,
      uniforms: { c: { value: litur.texture }, t: { value: numer.texture }, px: { value: new THREE.Vector2() }, r: { value: 3 }, fj: { value: 10 }, blek: { value: new THREE.Color(blek) }, ljos: { value: new THREE.Color(ljos) } },
      vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: /* glsl */ `
        uniform sampler2D c,t;uniform vec2 px;uniform float r,fj;uniform vec3 blek,ljos;varying vec2 v;
        // Fingranúmerið er geymt í brotahlutanum. Lína kemur aðeins þar sem tveir fingur mætast.
        float fing(float z){return fract(z+.04)-.04;}
        bool skil(float a,float b){float x=fing(a),y=fing(b);return x>.04&&y>.04&&abs(x-y)>.04;}
        // x er blek, y er ljós jaðar
        vec2 lina(vec2 u){
          vec4 m=texture2D(t,u);float b=0.,j=0.;
          for(int i=0;i<8;i++){
            float a=float(i)*.3926991;vec2 e=vec2(cos(a),sin(a)),o=e*r*px;
            vec4 p=texture2D(t,u+o),q=texture2D(t,u-o);
            if(abs(p.z-m.z)>.5||abs(q.z-m.z)>.5)b=1.;
            else if(m.z>.5){
              if(skil(p.z,m.z)||skil(q.z,m.z))b=1.;
              b=max(b,smoothstep(.0055,.0085,abs(p.w+q.w-2.*m.w)/fj));
              b=max(b,smoothstep(.75,1.05,dot(q.xy-p.xy,e)));
            }
            if(m.z<.5){if(texture2D(t,u+o*1.75).z>.5||texture2D(t,u-o*1.75).z>.5)j=1.;}
          }
          return vec2(b,j);
        }
        void main(){
          vec3 f=texture2D(c,v).rgb;vec2 l=vec2(0.);
          l+=lina(v+px*vec2(.375,.125));l+=lina(v+px*vec2(-.125,.375));l+=lina(v+px*vec2(-.375,-.125));l+=lina(v+px*vec2(.125,-.375));l*=.25;
          f=mix(f,ljos,l.y);f=mix(f,blek,l.x);gl_FragColor=vec4(f,1.);
          #include <colorspace_fragment>
        }`,
    })
    const svid = new THREE.Scene(), flotur = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), efni); flotur.frustumCulled = false; svid.add(flotur)
    return { litur, numer, efni, svid, vel: new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), midja: new THREE.Vector3(), lit: new THREE.Color() }
  }, [blek, ljos])
  useEffect(() => {
    const w = Math.max(1, Math.round(size.width * viewport.dpr)), h = Math.max(1, Math.round(size.height * viewport.dpr))
    s.litur.setSize(w, h); s.numer.setSize(w, h); s.efni.uniforms.px.value.set(1 / w, 1 / h)
  }, [s, size.width, size.height, viewport.dpr])
  useEffect(() => () => { s.litur.dispose(); s.numer.dispose(); s.efni.dispose() }, [s])
  useFrame(({ scene, camera, controls }) => {
    // Breidd línunnar fylgir fjarlægðinni, svo hún grennist þegar horft er á alla myndina.
    const k = controls as unknown as { distance?: number; getDistance?: () => number } | null, fj = k?.distance ?? k?.getDistance?.() ?? camera.position.length()
    const h = size.height * viewport.dpr, f = Math.tan(((camera as THREE.PerspectiveCamera).fov * Math.PI) / 360) * 2 * fj
    s.efni.uniforms.r.value = Math.min(4.2 * viewport.dpr, Math.max(0.6 * viewport.dpr, ((breidd * h) / f) * 0.62)); s.efni.uniforms.fj.value = fj
    const bak = scene.background, a = gl.getClearAlpha(); gl.getClearColor(s.lit)
    camera.layers.set(0); gl.setRenderTarget(s.litur); gl.render(scene, camera)
    scene.background = null; gl.setClearColor(0, 0); camera.layers.set(LAG); gl.setRenderTarget(s.numer); gl.clear(); gl.render(scene, camera)
    scene.background = bak; gl.setClearColor(s.lit, a); camera.layers.set(0); gl.setRenderTarget(null); gl.render(s.svid, s.vel)
  }, 1)
  return null
}
