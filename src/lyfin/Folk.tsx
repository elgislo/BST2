import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useNet, useTimi } from '../sjukdomar/Senur'
import { glerefni, slembi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import type { Aukaverkun } from './aukaverkanir'

export const LYFLEYSA = '#efe2c8'
const MJO = innerWidth < 760 || (innerHeight <= 500 && matchMedia('(pointer: coarse)').matches)
export const HORN_FOLK: Horn = MJO ? { fra: [2.2, 11.4, 25], a: [0, 0.1, -4.2] } : { fra: [3.4, 10, 23], a: [0, 1.7, -4.5] }
/** Uppröðun: 100 manns í 10 röðum eða 1000 í 25 röðum. Líkanið er 16 einingar á hæð. */
const RADIR = { 100: { net: 'mid', b: 10, r: 10, dx: 1.06, dz: 1.32, s: 0.125 }, 1000: { net: 'litil', b: 40, r: 25, dx: 0.272, dz: 0.52, s: 0.036 } } as const
const HVILD = new THREE.Color('#6b5478')

/** Mannfjöldi. Fremsta röðin fyllist fyrst svo hægt sé að telja þá sem fá einkennið. */
export function Folk({ a, lyf, litur, merki }: { a: Aukaverkun; lyf: boolean; litur: string; merki: string }) {
  return <Fjoldi key={a.af ?? 100} a={a} lyf={lyf} litur={litur} merki={merki} />
}
function Fjoldi({ a, lyf, litur, merki }: { a: Aukaverkun; lyf: boolean; litur: string; merki: string }) {
  const g = useNet('folk'), R = RADIR[a.af ?? 100], n = R.b * R.r, folk = useRef<THREE.InstancedMesh>(null), T = useTimi(`${a.id}${lyf}`), p = a.p!, nu = lyf ? a.lyf! : a.ley!
  const net = useMemo(() => { const x = g[R.net].clone(); x.setAttribute('lit', new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4)); return x }, [g, R, n])
  const efni = useMemo(() => new THREE.ShaderMaterial({
    vertexShader: 'attribute vec4 lit;varying vec4 l;varying vec3 no,v;varying float h;void main(){l=lit;h=position.y;vec4 q=modelViewMatrix*instanceMatrix*vec4(position,1.);no=normalize(normalMatrix*mat3(instanceMatrix)*normal);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}',
    fragmentShader: 'varying vec4 l;varying vec3 no,v;varying float h;void main(){vec3 k=normalize(no);float f=pow(1.-max(0.,dot(k,normalize(v))),2.),d=.45+.55*max(0.,dot(k,normalize(vec3(.35,.8,.6))));vec3 c=l.rgb*(d*mix(.5,.95,l.a)+f*mix(.75,.6,l.a));c*=.72+.28*smoothstep(-8.,2.,h);gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}',
  }), [])
  const W = useMemo(() => ({ o: new THREE.Object3D(), c: new THREE.Color(), fra: new Float32Array(n * 4), til: new Float32Array(n * 4) }), [n]), punktar = useRef<THREE.InstancedMesh>(null)
  const stad = useMemo(() => Array.from({ length: n }, (_, i) => { const x = i % R.b, z = Math.floor(i / R.b); return [(x - (R.b - 1) / 2 + (slembi(i, 1) - 0.5) * 0.14) * R.dx, -(z + (slembi(i, 2) - 0.5) * 0.14) * R.dz, (slembi(i, 3) - 0.5) * 0.3] as const }), [n, R])
  useEffect(() => {
    // Þeir sem fengju einkennið hvort eð er á lyfleysu eru ljósir. Hinir sem lyfið bætir við eru í lit lyfsins.
    const L = net.attributes.lit.array as Float32Array, M = new THREE.Color(litur), F = new THREE.Color(LYFLEYSA), ley = a.ley ?? 0
    W.fra.set(L)
    for (let i = 0; i < n; i++) { const a1 = i < nu, c = !a1 ? HVILD : i < ley ? F : M; W.til.set([c.r, c.g, c.b, a1 ? 1 : 0], i * 4) }
    if (!L[0]) for (let i = 0; i < n; i++) W.fra.set([HVILD.r, HVILD.g, HVILD.b, 0], i * 4)
  }, [a, nu, litur, net, n, W])
  useFrame(({ clock }) => {
    const m = folk.current, q = punktar.current; if (!m || !q) return
    const L = net.attributes.lit.array as Float32Array, t = clock.elapsedTime, { o, fra, til } = W
    for (let i = 0; i < n; i++) {
      const s = stad[i], bid = Math.hypot(s[0] - stad[0][0], s[1]) * 0.075, k = Math.min(1, Math.max(0, (T.current - bid) / 0.6)), e = k * k * (3 - 2 * k), b = Math.abs(til[i * 4 + 3] - fra[i * 4 + 3])
      for (let j = 0; j < 4; j++) L[i * 4 + j] = fra[i * 4 + j] + (til[i * 4 + j] - fra[i * 4 + j]) * e
      const hopp = Math.sin(Math.PI * k) * (0.05 + 0.3 * b) * R.s * 8
      o.position.set(s[0], 8 * R.s + hopp, s[1]); o.rotation.set(0, s[2] + 0.05 * Math.sin(t * 0.7 + i), 0); o.scale.setScalar(R.s); o.updateMatrix(); m.setMatrixAt(i, o.matrix)
      const v = L[i * 4 + 3]; o.position.set(p[0] * R.s, p[1] * R.s, (p[2] + 0.5) * R.s).applyAxisAngle(UPP, o.rotation.y); o.position.x += s[0]; o.position.y += 8 * R.s + hopp; o.position.z += s[1]
      o.scale.setScalar(R.s * v * (0.95 + 0.25 * Math.sin(t * 3 + i * 0.7))); o.updateMatrix(); q.setMatrixAt(i, o.matrix)
    }
    net.attributes.lit.needsUpdate = true; m.instanceMatrix.needsUpdate = true; q.instanceMatrix.needsUpdate = true
  })
  const aft = -(R.r - 1) * R.dz, z = aft - 2.2, S = MJO ? 0.34 : 0.42
  return <group>
    <instancedMesh ref={folk} args={[net, efni, n]} frustumCulled={false} raycast={() => null} />
    <instancedMesh ref={punktar} args={[undefined, undefined, n]} frustumCulled={false} raycast={() => null}><sphereGeometry args={[0.8, 12, 10]} /><meshBasicMaterial color={new THREE.Color('#ff5a3a').multiplyScalar(1.6)} toneMapped={false} /></instancedMesh>
    <group position={[0, 8 * S, z]} scale={S}><Risi g={g.stor} p={p} litur={litur} /><Merki position={p} hlid={90} texti={a.n} flokkur="lina" /></group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, aft / 2]} raycast={() => null}><planeGeometry args={[60, 60]} /><shaderMaterial transparent depthWrite={false} vertexShader="varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}" fragmentShader="varying vec2 u;void main(){float d=length((u-.5)*60.);gl_FragColor=vec4(.17,.09,.2,.75*smoothstep(15.,3.,d));}" /></mesh>
    <Merki position={[(stad[0][0] + stad[Math.max(0, Math.min(R.b, nu) - 1)][0]) / 2, -0.1, 1.5]} texti={merki} flokkur="fremst" />
  </group>
}
const UPP = new THREE.Vector3(0, 1, 0)
/** Stór glerlíkami fyrir aftan hópinn sýnir hvar einkennið finnst. */
function Risi({ g, p, litur }: { g: THREE.BufferGeometry; p: [number, number, number]; litur: string }) {
  const m = useMemo(() => glerefni('#a98ac8', 0.75), []), k = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => k.current?.scale.setScalar(1 + 0.18 * Math.sin(clock.elapsedTime * 3)))
  return <><mesh geometry={g} material={m} renderOrder={5} raycast={() => null} /><mesh ref={k} position={p} renderOrder={6} raycast={() => null}><sphereGeometry args={[0.34, 24, 18]} /><meshBasicMaterial color={litur} toneMapped={false} transparent opacity={0.9} /></mesh></>
}
