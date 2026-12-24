import { useEffect, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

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
    const c = new EffectComposer(gl, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4, stencilBuffer: true }))
    const ljomi = new UnrealBloomPass(new THREE.Vector2(4, 4), styrkur, 0.6, throskuldur)
    c.addPass(new RenderPass(scene, camera)); c.addPass(ljomi); c.addPass(new OutputPass())
    return { c, ljomi }
  }, [gl, scene, camera])
  useEffect(() => { c.c.setPixelRatio(viewport.dpr); c.c.setSize(size.width, size.height) }, [c, size, viewport.dpr])
  useEffect(() => { c.ljomi.strength = styrkur }, [c, styrkur])
  useEffect(() => () => c.c.dispose(), [c])
  useFrame((_, dt) => c.c.render(dt), 1)
  return null
}
