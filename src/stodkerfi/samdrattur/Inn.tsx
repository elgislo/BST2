import { useMemo } from 'react'
import * as THREE from 'three'
import type { Horn } from '../../svid/Leiksvid'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { vefjaefni } from '../../svid/vefur'
import { Eintok, efni } from '../sameiginlegt/Eintok'
import { kula, pipa, saman, sexnet, V } from '../sameiginlegt/form'
import { LIT, Sarkomer } from './Sarkomer'

/** Vöðvinn er dreginn sundur eins og sjónauki. Hver hluti stendur út úr þeim næsta fyrir utan. Hlutföllin eru einfölduð svo allt sjáist. */
const RK = 0.58, RF = 0.115, RT = 0.0215, X1 = 2.5, X2 = 3.45, X3 = 3.72, SK = 0.0118
export const INN_HORN: Horn[] = [
  { fra: [3.4, 4, 17.5], a: [-2.9, 0, 0] },
  { fra: [5, 1.5, 4.9], a: [2.15, 0, 0] },
  { fra: [4.06, 0.3, 0.98], a: [3.36, 0, 0] },
  { fra: [3.86, 0.05, 0.26], a: [3.7, 0, 0] },
  { fra: [3.832, 0.03, 0.262], a: [3.808, -0.001, 0] },
]
const belg = (x: number) => 2.75 * Math.pow(Math.max(0, Math.sin(Math.PI * (0.5 + 0.5 * Math.min(1, -x / 7.2)))), 0.8) + 0.2

export function InnISarkomer({ stig, smella, valid }: { stig: number; /** Nöfnin á hlutum kynningarinnar fara þá inn að þeim. */ smella?: (id: string) => void; valid?: string | null }) {
  const opna = (id: string) => smella && valid !== id ? () => smella(id) : undefined
  const f = useMemo(() => {
    // Belgurinn: snúningsflötur sem mjókkar í sin.
    const p: THREE.Vector2[] = []; for (let i = 0; i <= 60; i++) { const x = -9.6 + (i / 60) * 9.6; p.push(new THREE.Vector2(x < -7 ? 0.2 + 0.05 * Math.sin(x) : belg(x), x)) }
    const belgur = new THREE.LatheGeometry(p, 96); belgur.rotateZ(-Math.PI / 2); { const q = belgur.attributes.position; for (let i = 0; i < q.count; i++) { const y = q.getY(i), z = q.getZ(i), w = Math.atan2(z, y), k = 1 + 0.022 * Math.sin(w * 22 + Math.sin(w * 5) * 1.5) + 0.012 * Math.sin(w * 47); q.setY(i, y * k); q.setZ(i, z * k * 0.92) } belgur.computeVertexNormals() }
    // Knippin sem sjást í skurðfletinum.
    const kn = sexnet(1.16, 2).filter(([a, b]) => Math.hypot(a, b) < 2.4)
    const knippi = (r: number, l: number, hl = 40) => { const g = new THREE.CylinderGeometry(r, r, l, hl, 1); g.rotateZ(-Math.PI / 2); g.translate(l / 2, 0, 0); return g }
    const thr = sexnet(0.232, 2), stuttir = saman(thr.map(([a, b]) => { const g = new THREE.CylinderGeometry(RF * 0.96, RF * 0.96, 0.4, 16, 1); g.rotateZ(-Math.PI / 2); g.translate(-0.08, a, b); return g }))
    const midThr = saman(thr.filter(([a, b]) => Math.hypot(a, b) > 0.01).map(([a, b], i) => { const l = 0.34 + 0.22 * slembi(i), g = new THREE.CylinderGeometry(RF * 0.97, RF * 0.97, l + 0.12, 32, 1); g.rotateZ(-Math.PI / 2); g.translate(X1 + l / 2 - 0.1, a, b); return g }))
    // Einn vöðvaþráður með kjörnum undir himnunni.
    const tref = sexnet(0.0465, 2), kjarnar = saman(Array.from({ length: 9 }, (_, i) => { const w = i * 2.4 + 0.6, x = X1 + 0.42 + i * 0.055; return kula([x, Math.sin(w) * RF * 0.98, Math.cos(w) * RF * 0.98], [0.034, 0.013, 0.013], 14, 10) }))
    const treflar = saman(tref.filter(([a, b]) => Math.hypot(a, b) > 0.01).map(([a, b], i) => { const l = 0.05 + 0.06 * slembi(i, 2), g = new THREE.CylinderGeometry(RT, RT, l, 20, 1); g.rotateZ(-Math.PI / 2); g.translate(X2 + l / 2 - 0.01, a, b); return g }))
    const hvat = saman(Array.from({ length: 14 }, (_, i) => { const w = i * 2.4, r = 0.045 + 0.05 * slembi(i, 4), g = new THREE.CapsuleGeometry(0.0085, 0.03, 6, 12); g.rotateZ(-Math.PI / 2); g.translate(X2 + 0.02 + 0.03 * slembi(i, 5), Math.sin(w) * r * 1.05, Math.cos(w) * r * 1.05); return g }))
    // Frymisnetið umlykur miðtrefilinn eins og blúnda.
    const net: THREE.BufferGeometry[] = [], S = 0.052, r = RT * 1.13
    for (let k = 0; k < 4; k++) { const x0 = X2 + 0.015 + k * S; for (let j = 0; j < 9; j++) { const w = (j / 9) * Math.PI * 2, w2 = w + 0.35; net.push(pipa([V(x0 + 0.006, Math.cos(w) * r, Math.sin(w) * r), V(x0 + S * 0.5, Math.cos(w2) * r * 1.02, Math.sin(w2) * r * 1.02), V(x0 + S - 0.006, Math.cos(w) * r, Math.sin(w) * r)], 0.0011, 12, 5)) } for (const d of [0.006, S - 0.006]) { const h: THREE.Vector3[] = []; for (let j = 0; j < 20; j++) { const w = (j / 20) * Math.PI * 2; h.push(V(x0 + d, Math.cos(w) * r * 1.03, Math.sin(w) * r * 1.03)) } net.push(pipa(h, 0.0024, 60, 7, true)) } }
    const tp = saman([1, 2, 3].map((k) => { const h: THREE.Vector3[] = []; for (let j = 0; j < 20; j++) { const w = (j / 20) * Math.PI * 2; h.push(V(X2 + 0.015 + k * S, Math.cos(w) * r * 1.04, Math.sin(w) * r * 1.04)) } return pipa(h, 0.0017, 60, 7, true) }))
    return { belgur, kn, knippi: knippi(0.555, 0.09), langt: knippi(RK, X1 - 0.28, 72), stuttir, midThr, thradur: knippi(RF, X2 - X1, 64), kjarnar, treflar, hvat, net: saman(net), tp, trefill: knippi(RT, X3 - X2 + 0.02, 48) }
  }, [])
  const m = useMemo(() => {
    const rond = (tid: number, a: string, b: string, z?: string) => { const m = new THREE.MeshPhysicalMaterial({ color: '#fff', roughness: 0.46, clearcoat: 0.45, envMapIntensity: 0.32 }); m.customProgramCacheKey = () => `rond${tid}${a}${b}${z}`; m.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vX,vN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvX=position.x;vN=abs(normal.x);')
      const c = (h: string) => { const k = new THREE.Color(h); return `vec3(${k.r.toFixed(3)},${k.g.toFixed(3)},${k.b.toFixed(3)})` }
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vX,vN;').replace('#include <color_fragment>', `#include <color_fragment>\nfloat q=vX*${tid.toFixed(3)};float x=abs(fract(q)-.5),fw=fwidth(q);float f=1.-smoothstep(.15,.5,fw);float a=smoothstep(.32+fw,.32-fw,x);diffuseColor.rgb=mix(${c(a)},${c(b)},mix(.62,a,f));${z ? `diffuseColor.rgb=mix(diffuseColor.rgb,${c(z)},smoothstep(.475-fw,.485,x)*f);diffuseColor.rgb=mix(diffuseColor.rgb,${c('#c65a68')},smoothstep(.06+fw,.06-fw,x)*f*.7);` : ''}diffuseColor.rgb=mix(diffuseColor.rgb,mix(${c(a)},${c(b)},.75)*.8,smoothstep(.8,.95,vN));`)
    }; return m }
    return {
      belgur: vefjaefni({ a: '#a63440', b: '#7a1d2a', tid: 2.4, hryf: 0.03 }), hylki: vefjaefni({ a: '#d9a79c', b: '#b87b74', tid: 5, hryf: 0.015 }), knippi: vefjaefni({ a: '#c05a5c', b: '#97323c', tid: 6, hryf: 0.012 }),
      thr: rond(60, '#d9838a', '#b8434f'), thradur: rond(60, '#dc8a90', '#b8434f'), kjarni: efni('#5a3c96', { emissiveIntensity: 0.2 }), trefill: rond(1 / 0.0305, '#eebcb8', '#a3202f', '#5a3aa0'), hvat: efni('#e08a4a'), net: efni('#e0b04a', { transparent: true, opacity: 0.92 }), tp: efni('#58c7d8', { emissiveIntensity: 0.25 }), skurdur: efni('#e7c3b6'),
    }
  }, [])
  const s = (a: number, b = a) => stig >= a && stig <= b
  return (
    <group>
      <mesh geometry={f.belgur} material={m.belgur} raycast={() => null} />
      <mesh position={[0.005, 0, 0]} rotation={[0, Math.PI / 2, 0]} scale={[0.92, 1, 1]} material={m.skurdur} raycast={() => null}><circleGeometry args={[2.93, 96]} /></mesh>
      <Eintok n={f.kn.length} geo={f.knippi} efni={m.knippi} kyrr f={(i, o) => { const [a, b] = f.kn[i]; o.position.set(0, a, b * 0.92); o.rotation.x = i; if (Math.hypot(a, b) < 0.01) return false }} />
      <Eintok n={f.kn.length} geo={f.stuttir} efni={m.thr} kyrr f={(i, o) => { const [a, b] = f.kn[i]; if (Math.hypot(a, b) < 0.01) return false; o.position.set(0.09, a, b * 0.92); o.scale.set(0.35, 0.9, 0.9); o.rotation.x = i * 0.3 }} />
      <mesh geometry={f.langt} material={m.hylki} raycast={() => null} />
      <mesh geometry={f.midThr} material={m.thr} raycast={() => null} />
      <mesh position={[X1 - 0.279, 0, 0]} rotation={[0, Math.PI / 2, 0]} material={m.skurdur} raycast={() => null}><circleGeometry args={[RK * 0.99, 64]} /></mesh>
      <mesh geometry={f.thradur} material={m.thradur} position={[X1, 0, 0]} raycast={() => null} />
      <mesh geometry={f.kjarnar} material={m.kjarni} raycast={() => null} />
      <mesh position={[X2 + 0.0004, 0, 0]} rotation={[0, Math.PI / 2, 0]} material={m.skurdur} raycast={() => null}><circleGeometry args={[RF * 0.985, 64]} /></mesh>
      <mesh geometry={f.treflar} material={m.trefill} raycast={() => null} /><mesh geometry={f.hvat} material={m.hvat} raycast={() => null} />
      <mesh geometry={f.trefill} material={m.trefill} position={[X2, 0, 0]} raycast={() => null} /><mesh geometry={f.net} material={m.net} raycast={() => null} /><mesh geometry={f.tp} material={m.tp} raycast={() => null} />
      <group position={[X3 + 0.025 + 0.0118 * 5.2, 0, 0]} scale={SK} visible={stig >= 2}>{stig >= 2 && <Sarkomer nofn={stig === 4} bond={stig === 4} />}</group>
      {s(0) && <><Merki position={[-7.4, 0.2, 0]} hlid={-40} flokkur={valid === 'sin' ? 'lina fremst' : 'lina'} texti="Sin" onSmell={opna('sin')} />{valid !== 'sin' && <><Merki position={[0.1, 2.05, 1.2]} hlid={60} flokkur="lina" texti="Knippi" onSmell={opna('knippi')} /><Merki position={[2.9, 0.2, 0.3]} hlid={-70} flokkur="lina" texti="Vöðvaþráður" onSmell={opna('thradur')} /></>}</>}
      {s(1) && <><Merki position={[1.9, 0.45, 0.35]} hlid={-60} flokkur="lina fremst" texti="Knippi" onSmell={opna('knippi')} /><Merki position={[3.2, 0.1, 0.06]} hlid={50} flokkur="lina" texti="Vöðvaþráður" onSmell={opna('thradur')} /><Merki position={[1.9, -0.45, 0.35]} hlid={-60} flokkur="lina" texti="Bandvefshimna" /></>}
      {s(2) && <><Merki position={[3.2, 0.09, 0.08]} hlid={-60} flokkur="lina fremst" texti="Vöðvaþráður" onSmell={opna('thradur')} /><Merki position={[3.19, -0.055, 0.105]} hlid={-60} flokkur="lina" texti="Kjarni" /><Merki position={[3.62, 0.03, 0]} hlid={40} flokkur="lina" texti="Vöðvatrefill" onSmell={opna('trefill')} /><Merki position={[3.49, -0.075, 0.07]} hlid={40} flokkur="lina" texti="Hvatberi" /></>}
      {s(3) && <><Merki position={[X2 + 0.2, 0.02, 0.012]} hlid={-40} flokkur="lina" texti="Frymisnet" /><Merki position={[X2 + 0.015 + 3 * 0.052, -0.022, 0.01]} hlid={-40} flokkur="lina" texti="T-pípla" /><Merki position={[3.71, 0.019, 0.012]} hlid={40} flokkur="lina fremst" texti="Vöðvatrefill" onSmell={opna('trefill')} /><Merki position={[3.79, -0.012, 0.01]} hlid={30} flokkur="lina" texti="Sarkómer" onSmell={opna('sarkomer')} /></>}
    </group>
  )
}
export const INN_LITUR = LIT
