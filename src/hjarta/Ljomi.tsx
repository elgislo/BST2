import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

import { KASTLJOS } from '../svid/kastljos'
import { HR } from '../svid/hradi'

const SIMI = matchMedia('(max-width: 760px), (max-height: 500px) and (pointer: coarse)').matches
/** Hámarksskerpa. Sími fær léttari mynd frá byrjun. */
export const SKERPA: [number, number] = [1, SIMI ? 1.5 : 1.75]
/** Allt utan við smellta nafnið dofnar. */
const KASTARI = {
  uniforms: { tDiffuse: { value: null }, m: { value: new THREE.Vector2() }, s: { value: new THREE.Vector2(1, 1) }, k: { value: 0 } },
  vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: 'uniform sampler2D tDiffuse;uniform vec2 m,s;uniform float k;varying vec2 u;void main(){vec4 c=texture2D(tDiffuse,u);float r=.155*min(s.x,s.y),d=length((u-m)*s);float f=smoothstep(r*.92,r*1.35,d)*k;float g=dot(c.rgb,vec3(.3,.59,.11));gl_FragColor=vec4(mix(c.rgb*(1.+.12*k*(1.-f)),mix(vec3(g),c.rgb,.35)*.3,f),c.a);}',
}

/** Teiknar senuna með ljóma og mjúkri umhverfislýsingu. */
export function Ljomi({ styrkur = 0.45, throskuldur = 0.75 }: { styrkur?: number; throskuldur?: number }) {
  const { gl, scene, camera, size, viewport } = useThree()
  useEffect(() => {
    const g = new THREE.PMREMGenerator(gl), h = new RoomEnvironment()
    const rt = g.fromScene(h, 0.04)
    scene.environment = rt.texture
    gl.localClippingEnabled = true
    return () => { scene.environment = null; rt.dispose(); g.dispose() }
  }, [gl, scene])
  const c = useMemo(() => {
    const c = new EffectComposer(gl, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: SIMI ? 2 : 4, stencilBuffer: true }))
    const ljomi = new UnrealBloomPass(new THREE.Vector2(4, 4), styrkur, 0.6, throskuldur)
    c.addPass(new RenderPass(scene, camera)); c.addPass(ljomi); c.addPass(new OutputPass())
    const kast = new ShaderPass(KASTARI); kast.enabled = false; c.addPass(kast)
    return { c, ljomi, kast }
  }, [gl, scene, camera])
  useEffect(() => { c.c.setPixelRatio(viewport.dpr); c.c.setSize(size.width, size.height) }, [c, size, viewport.dpr])
  useEffect(() => { c.ljomi.strength = styrkur }, [c, styrkur])
  useEffect(() => () => c.c.dispose(), [c])
  const ma = useRef({ n: 0, t: 0 })
  useFrame((st, dt) => {
    const K = KASTLJOS, u = c.kast.uniforms, stefna = K.s ? 1 : 0
    K.k += (stefna - K.k) * Math.min(1, HR.raun * 9); if (Math.abs(stefna - K.k) < 0.005) K.k = stefna
    c.kast.enabled = K.k > 0
    if (c.kast.enabled) { u.k.value = K.k; u.s.value.set(size.width, size.height); if (K.s) u.m.value.set(K.x / size.width, 1 - K.y / size.height) }
    // Ef tækið ræður ekki við myndina minnkar skerpan þar til hún gengur mjúklega. Ekki í sjálfvirkum prófunum.
    // Þetta er gert á undan teikningunni því ný skerpa tæmir strigann. Annars blikkar myndin.
    const M = ma.current
    if (HR.raun < 0.25 && !navigator.webdriver) { M.n++; M.t += HR.raun }
    if (M.n >= 60) { if (M.t / M.n > 1 / 32 && st.viewport.dpr > 0.8) st.setDpr(Math.max(0.75, st.viewport.dpr * 0.8)); M.n = 0; M.t = 0 }
    c.c.render(dt)
  }, 1)
  return null
}
