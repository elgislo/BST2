import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { useBodefni } from './sameiginlegt/bodefni'

/** ae: stærð æxlisins. ed: nýjar æðar. ve: vöxtur inn í nýrnabláæðina. bl: blóð í þvagi. sk: æxlið skorið burt. on: ónæmismeðferð. */
const STIG = [
  { ae: 0, ed: 0, ve: 0, bl: 0, sk: 0, on: 0, merki: 'Heill nýrnabörkur', nd: 'VHL heldur HIF í skefjum' },
  { ae: 0.22, ed: 0.35, ve: 0, bl: 0, sk: 0, on: 0, merki: 'Lítill hnútur í berkinum', nd: 'HIF safnast upp' },
  { ae: 0.62, ed: 1, ve: 0, bl: 0.15, sk: 0, on: 0, merki: 'Gult og æðaríkt æxli', nd: 'Æðar vaxa að frumunum' },
  { ae: 1, ed: 1, ve: 0.45, bl: 1, sk: 0, on: 0, merki: 'Æxlið nær út fyrir nýrað', nd: 'Æðar vaxa að frumunum' },
  { ae: 1.08, ed: 1, ve: 1, bl: 1, sk: 0, on: 0, merki: 'Vex inn í bláæðina', nd: 'Æðar vaxa að frumunum' },
  { ae: 0, ed: 0, ve: 0, bl: 0, sk: 1, on: 0, merki: 'Æxlið er farið, nýrað er kyrrt', nd: 'VHL heldur HIF í skefjum' },
  { ae: 0.6, ed: 0.45, ve: 0.25, bl: 0.1, sk: 0, on: 1, merki: 'T-frumur ráðast á æxlið', nd: 'Færri nýjar æðar' },
]
type P3 = [number, number, number]
const M = new THREE.Vector3(-1.52, 1.95, -0.05), RS = 0.86, MG = `vec3(${M.toArray().map((x) => x.toFixed(2)).join(',')})`
const kr = (p: P3[]) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)), false, 'centripetal')
/** Bláæðin frá æxlinu út í neðri holæð. */
const BLAAED = kr([[-0.95, 1.45, 0.12], [-0.42, 1.12, 0.2], [0.15, 0.62, 0.24], [0.8, 0.3, 0.16], [1.5, 0.22, 0], [2.32, 0.42, -0.1]]), HOL = kr([[2.55, -3.4, -0.25], [2.55, -1, -0.2], [2.55, 0.6, -0.2], [2.55, 3.5, -0.25]])
/** Leið þvagsins frá efri bikurunum niður í leiðarann. */
const URAS = kr([[-0.96, 0.99, 0.02], [-0.5, 0.7, 0.02], [0.12, 0.9, 0.02], [0.42, -0.08, 0.02], [0.75, -0.6, 0.02], [1.05, -1.25, 0]])
const ANGI = Array.from({ length: 170 }, (_, i) => { const u = (i + 0.5) / 170, upp = u > 0.78, p = upp ? HOL.getPoint(lerp(0.56, 0.74, (u - 0.78) / 0.22)) : BLAAED.getPoint(u / 0.78), w = slembi(i, 1) * 6.283, r = (upp ? 0.2 : 0.125) * Math.sqrt(slembi(i, 2)); return { u, p: [p.x + r * Math.cos(w) * (upp ? 1 : 0.5), p.y + r * Math.sin(w) * (upp ? 0.6 : 1), p.z + r * 0.7 * Math.sin(w * 2)] as P3 } })
/** Hnöttótt og hnútótt æxli. */
const HNUTUR = (() => {
  const g = new THREE.IcosahedronGeometry(1, 40), p = g.attributes.position, v = new THREE.Vector3(), c = Array.from({ length: 22 }, (_, i) => { const y = 1 - (2 * i + 1) / 22, r = Math.sqrt(1 - y * y); return new THREE.Vector3(Math.cos(i * 2.4) * r, y, Math.sin(i * 2.4) * r) }), V = new Float32Array(p.count * 3), t = new THREE.Vector3(), b = new THREE.Vector3(), q = new THREE.Vector3(), q2 = new THREE.Vector3()
  const geisli = (n: THREE.Vector3) => { let d = 0; for (const x of c) d = Math.max(d, n.dot(x)); return 0.9 + 0.55 * (d - 0.82) }
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).normalize(); const f = geisli(v); p.setXYZ(i, v.x * f, v.y * f, v.z * f)
    t.set(0, 1, 0.01).cross(v).normalize(); b.copy(v).cross(t); const h = 0.02
    const d1 = (geisli(q.copy(v).addScaledVector(t, h).normalize()) - f) / h, d2 = (geisli(q2.copy(v).addScaledVector(b, h).normalize()) - f) / h
    q.copy(v).multiplyScalar(f).addScaledVector(t, -d1).addScaledVector(b, -d2).normalize().toArray(V, i * 3)
  }
  g.setAttribute('normal', new THREE.BufferAttribute(V, 3)); return g
})()
/** Æðar sem skríða yfir æxlið. */
const AEDAR = Array.from({ length: 9 }, (_, k) => { const v = new THREE.Vector3(); return new THREE.TubeGeometry(kr(Array.from({ length: 9 }, (_, j) => { const u = j / 8, w = -0.5 + k * 0.72 + 0.5 * Math.sin(u * 6 + k), h = lerp(-1.1, 1.15, u) + 0.12 * Math.sin(u * 9 + k * 2); v.set(Math.cos(h) * Math.sin(w), Math.sin(h), Math.cos(h) * Math.cos(w)).multiplyScalar(0.985); return v.toArray() as P3 })), 60, 0.018 + 0.012 * slembi(k, 3), 8) })
/** Bakhluti kúlunnar, hol skál í nýranu. */
const SKAL = (() => { const g = new THREE.SphereGeometry(RS * 0.995, 56, 36), p = g.attributes.position, ix = g.index!, ny: number[] = [], inni = (i: number) => p.getZ(i) < 0.02 && p.getX(i) * 0.62 - p.getY(i) * 0.78 > -0.32; for (let i = 0; i < ix.count; i += 3) if ([0, 1, 2].every((k) => inni(ix.getX(i + k)))) ny.push(ix.getX(i), ix.getX(i + 1), ix.getX(i + 2)); g.setIndex(ny); return g })()
const FR = Array.from({ length: 7 }, (_, i) => (i === 0 ? [0, 0] : [Math.cos((i / 6) * 6.283) * 0.62, Math.sin((i / 6) * 6.283) * 0.6]) as [number, number])
const NY = [[[-1.05, -1.15, 0], [-0.4, -0.98, 0.1], [0.4, -1.02, 0.1], [1.05, -1.15, 0]], [[-0.45, -0.98, 0.1], [-0.3, -0.6, 0.35], [-0.32, -0.1, 0.45], [-0.12, 0.32, 0.45]], [[0.4, -1.02, 0.1], [0.32, -0.55, 0.38], [0.34, 0, 0.45], [0.5, 0.42, 0.4]]].map((p) => kr(p as P3[]))
const TF = Array.from({ length: 16 }, (_, i) => { const w = lerp(-0.4, 3.6, i / 15) + 0.2 * slembi(i, 4); return [Math.cos(w), Math.sin(w), 0.45 + 0.5 * slembi(i, 5)] as P3 })

export function Nyrnakrabbinn({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), g = useNet('nyra'), sj = useNet('sjuk'), bf = useNet('blodfrumur'), [lit, vig] = useTexture(['./myndir/nyra-litur.webp', './myndir/nyra-vigur.webp'])
  const AE = useMjukt(a.ae, 0.6), ED = useMjukt(a.ed, 0.6), VE = useMjukt(a.ve, a.ve < 0.1 ? 1.6 : 0.5), BL = useMjukt(a.bl, 0.7), SK = useMjukt(a.sk, 0.9), ON = useMjukt(a.on, 0.8), ax = useRef<THREE.Group>(null), sr = useRef<THREE.Group>(null), T = useRef(0)
  const e = useMemo(() => {
    lit.colorSpace = THREE.SRGBColorSpace; for (const t of [lit, vig]) { t.flipY = false; t.anisotropy = 8; t.needsUpdate = true }
    const u = { uK: { value: 0 } }, nyra = new THREE.MeshPhysicalMaterial({ map: lit, color: '#cdb9b2', normalMap: vig, normalScale: new THREE.Vector2(0.8, -0.8), roughness: 0.55, clearcoat: 0.35, envMapIntensity: 0.3 })
    /** Kúla skorin úr nýranu þar sem æxlið var. */
    nyra.onBeforeCompile = (q) => { Object.assign(q.uniforms, u); q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vK;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvK=position;'); q.fragmentShader = q.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uK; varying vec3 vK;').replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>\nif(distance(vK,${MG})<uK)discard;`) }
    const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.35, clearcoat: 0.6, ...x })
    return { u, nyra, blaa: m('#4c62b0', { transparent: true, opacity: 0.42, depthWrite: false, side: THREE.DoubleSide }), aed: m('#c02830'), glaer: m('#e8dcb8', { transparent: true, opacity: 0.32, depthWrite: false, roughness: 0.15 }), heil: m('#c8786c', { transparent: true, opacity: 0.5, depthWrite: false }), kjarni: m('#5a2c60'), saumur: m('#4a6ab8'), mot: m('#58d0a0') }
  }, [lit, vig])
  const { e: bak, u: ubak } = useBodefni({ a: '#8e3a30', b: '#5a201c', tid: 3, hryf: 0.01, gljai: 0.5 }, 'nyrnaskurdur', `if(distance(vO,${MG})<bK)discard;`, { bK: 0 })
  const { e: gult } = useBodefni({ a: '#d8a840', b: '#a8702c', tid: 5, hryf: 0.05, gljai: 0.6 }, 'nyrnaaexli', 'float n=vs(vO*3.1);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.03,.04),smoothstep(.6,.72,n)*.85);', { bX: 0 })
  const illt = useVef({ a: '#ffffff', b: '#b08c50', tid: 3, hryf: 0.04, gljai: 0.5 }), skal = useVef({ a: '#9a443a', b: '#6a2620', tid: 7, hryf: 0.03, gljai: 0.5, tvihlida: true }), tf = useVef({ a: '#5a8cd8', b: '#34589c', tid: 3, hryf: 0.05, gljai: 0.5 })
  const G = useMemo(() => {
    const arm = (h: number, x: number, y: number) => new THREE.CapsuleGeometry(0.11, 0.55, 5, 10).rotateZ(h).translate(x, y, 0)
    return { blaa: new THREE.TubeGeometry(BLAAED, 90, 0.17, 22), hol: new THREE.TubeGeometry(HOL, 50, 0.31, 28), kula: new THREE.SphereGeometry(1, 26, 20), saumur: new THREE.CapsuleGeometry(0.022, 0.2, 4, 8), ny: NY.map((c, i) => new THREE.TubeGeometry(c, 50, i ? 0.055 : 0.11, 14)), mot: [arm(0, 0, -0.35), arm(0.75, -0.28, 0.22), arm(-0.75, 0.28, 0.22)] }
  }, []), GUL = useMemo(() => ['#e0b04c', '#c88c34', '#e8c878', '#b87828'].map((c) => new THREE.Color(c)), []), DAUD = useMemo(() => new THREE.Color('#6a5648'), [])
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const k = SK.current; e.u.uK.value = ubak.bK.value = RS * mjuk(0.15, 0.7, k)
    if (ax.current) { const q = AE.current * (1 - mjuk(0, 0.4, k)); ax.current.visible = q > 0.015; ax.current.scale.setScalar(Math.max(0.001, 0.98 * q) * (1 + (ON.current > 0.4 ? 0.012 * Math.sin(T.current * 5) : 0))) }
    if (sr.current) { sr.current.visible = k > 0.3; sr.current.scale.setScalar(Math.max(0.001, mjuk(0.15, 0.7, k))) }
    AEDAR.forEach((x, i) => x.setDrawRange(0, Math.floor((x.index!.count * mjuk(i * 0.06, 0.4 + i * 0.06, ED.current)) / 3) * 3)); G.ny.forEach((x, i) => { if (i) x.setDrawRange(0, Math.floor((x.index!.count * mjuk(0.1, 0.9, ED.current)) / 3) * 3) })
  })
  const virk = stig || s, glaer = (i: number) => mjuk(0.02 + i * 0.02, 0.14 + i * 0.02, AE.current)
  return <group position={sima ? [0.1, 0.95, 0] : [0.55, 0.35, 0]} scale={sima ? 0.52 : 0.82}>
    <group rotation={[0, sima ? 0 : 0.08, 0]}>
      <mesh geometry={g.snid} material={e.nyra} raycast={() => null} /><mesh geometry={g.bak} material={bak} raycast={() => null} />
      {/* Bláæðin og neðri holæð, hálfgegnsæjar svo vöxturinn sjáist */}
      <mesh geometry={G.blaa} material={e.blaa} renderOrder={4} raycast={() => null} /><mesh geometry={G.hol} material={e.blaa} renderOrder={4} raycast={() => null} />
      <Agnir n={90} litur="#7c2c50" f={(i, t, o) => { const u = (slembi(i, 6) + t * 0.09) % 1, w = slembi(i, 7) * 6.283, q = i % 3 === 0; if (!q && VE.current > 0.8 && u > 0.5 && slembi(i, 8) < 0.6) return false; if (q && slembi(i, 9) < 0.75 * VE.current) return false; (q ? BLAAED : HOL).getPoint(u, o.position); const r = (q ? 0.1 : 0.22) * slembi(i, 10); o.position.x += r * Math.cos(w); o.position.y += q ? r * Math.sin(w) : 0; o.position.z += r * Math.sin(w); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.055 * Math.min(1, u * 12, (1 - u) * 12)) }}><primitive object={bf.raudkorn_ein} attach="geometry" /></Agnir>
      {/* Æxlið */}
      <group ref={ax} position={M}><mesh geometry={HNUTUR} material={gult} raycast={() => null} />{AEDAR.map((x, i) => <mesh key={i} geometry={x} material={e.aed} raycast={() => null} />)}</group>
      <Eintok n={ANGI.length} geo={sj.krabbi0} efni={illt} lita={(i, c) => { c.copy(GUL[i % 4]) }} f={(i, o) => { const q = ANGI[i], k = mjuk(q.u - 0.03, q.u + 0.05, VE.current * 1.06 - 0.03); if (k < 0.02) return false; o.position.set(...q.p); o.rotation.set(i, i * 2, 0); o.scale.setScalar(0.085 * k) }} />
      <Agnir n={16} litur="#f0c050" ljos={0.35} f={(i, t, o) => { if (VE.current < 0.75) return false; const u = (slembi(i, 11) + t * 0.13) % 1; HOL.getPoint(lerp(0.74, 1, u), o.position); o.position.x += 0.18 * (slembi(i, 12) - 0.5); o.position.z += 0.15; o.scale.setScalar(0.06 * Math.min(1, u * 8, (1 - u) * 8)) }}><sphereGeometry args={[1, 14, 10]} /></Agnir>
      {/* Blóð sem berst út í þvagið */}
      <Agnir n={44} litur="#c82830" f={(i, t, o) => { if (slembi(i, 13) > BL.current) return false; const u = (slembi(i, 14) + t * 0.07) % 1; URAS.getPoint(u, o.position); o.position.x += 0.14 * (slembi(i, 15) - 0.5); o.position.y += 0.1 * (slembi(i, 16) - 0.5); o.position.z += 0.16; o.rotation.set(t + i, i, 0); o.scale.setScalar(0.05 * Math.min(1, u * 10, (1 - u) * 10)) }}><primitive object={bf.raudkorn_ein} attach="geometry" /></Agnir>
      {/* Skálin sem er eftir þegar æxlið er tekið og saumarnir */}
      <group ref={sr} position={M}><mesh geometry={SKAL} material={skal} raycast={() => null} /><Eintok n={11} geo={G.saumur} efni={e.saumur} kyrr f={(i, o) => { const u = i / 10; o.position.set(lerp(-0.22, 0.5, u), lerp(0.1, -0.62, u), -0.34 - 0.3 * Math.sin(u * Math.PI)); o.rotation.z = 0.8 + (i % 2) * 0.35 }} /></group>
      {/* T-frumur og mótefni sem halda þeim virkum */}
      <Eintok n={TF.length} geo={sj.tfruma_sma} efni={tf} f={(i, o, t) => { const k = mjuk(i / 20, i / 20 + 0.2, ON.current); if (k < 0.02) return false; const q = TF[i], r = lerp(1.7, 0.78 + 0.04 * Math.sin(t * 2 + i), k); o.position.set(M.x + q[0] * r, M.y + q[1] * r * 0.95, 0.1 + q[2] * 0.75); o.rotation.set(t * 0.3 + i, i, 0); o.scale.setScalar(0.15 * k) }} />
      {G.mot.map((x, k) => <Eintok key={k} n={TF.length} geo={x} efni={e.mot} f={(i, o, t) => { const b = mjuk(i / 20 + 0.1, i / 20 + 0.3, ON.current); if (b < 0.02) return false; const q = TF[i], r = 1 + 0.04 * Math.sin(t * 2 + i); o.position.set(M.x + q[0] * r, M.y + q[1] * r * 0.95, 0.3 + q[2] * 0.75); o.rotation.z = Math.atan2(q[1], q[0]) + Math.PI / 2; o.scale.setScalar(0.17 * b) }} />)}
      <Merki position={sima ? [-0.6, -3.65, 0.2] : [-1.5, -3.35, 0.2]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
      <Merki position={[2.55, sima ? -3.65 : -3.35, 0.2]} texti="Neðri holæð" flokkur="daufur" />{!sima && <Merki position={[1.35, 0.72, 0.2]} texti="Nýrnabláæð" flokkur="daufur" />}{a.bl > 0.5 && <Merki position={sima ? [0.9, -2.6, 0.3] : [1.15, -2.45, 0.3]} texti="Blóð í þvagi" flokkur="fremst" />}
    </group>
    {/* Frumurnar stækkaðar: HIF kallar á æðar */}
    <group position={sima ? [1, 3.95, 0.3] : [4.45, 0.45, 0.3]} scale={sima ? 0.62 : 0.95}>
      {[e.heil, e.glaer].map((m, k) => <Eintok key={k} n={7} geo={G.kula} efni={m} rod={5} f={(i, o, t) => { const x = glaer(i), q = k ? x : 1 - x; if (q < 0.03) return false; o.position.set(FR[i][0], FR[i][1] + 0.25, 0); o.scale.setScalar((0.29 + 0.03 * k + 0.006 * Math.sin(t * 1.5 + i)) * q) }} />)}
      <Eintok n={7} geo={G.kula} efni={e.kjarni} f={(i, o) => { const x = glaer(i); o.position.set(FR[i][0] + 0.1 * x, FR[i][1] + 0.25 - 0.08 * x, 0.05); o.scale.setScalar(lerp(0.11, 0.085, x)) }} />
      <Eintok n={63} geo={G.kula} efni={illt} lita={(_i, c) => { c.copy(GUL[2]); if (ON.current > 0.5) c.lerp(DAUD, 0.4) }} f={(i, o) => { const c = i % 7, x = glaer(c); if (x < 0.02) return false; const y = 2 * slembi(i, 17) - 1, w = slembi(i, 18) * 6.283, r = Math.sqrt(1 - y * y) * 0.2; o.position.set(FR[c][0] + r * Math.cos(w), FR[c][1] + 0.25 + 0.2 * y, r * Math.sin(w)); o.scale.setScalar(0.036 * x) }} />
      {G.ny.map((x, i) => <mesh key={i} geometry={x} material={e.aed} raycast={() => null} />)}
      <Agnir n={40} litur="#f08c30" ljos={0.5} f={(i, t, o) => { const h = mjuk(0.02, 0.2, AE.current); if (slembi(i, 19) > 0.08 + 0.92 * h) return false; const c = i % 7, u = (slembi(i, 20) + t * 0.16) % 1, x = FR[c][0], y = FR[c][1] + 0.25; o.position.set(lerp(x, (slembi(i, 21) - 0.5) * 1.4, u * h), lerp(y, -1, u * h) + (1 - h) * 0.1 * Math.sin(i), 0.3); o.scale.setScalar(0.034 * Math.min(1, u * 8, (1 - u) * 6) * (h < 0.5 ? 1 - u : 1)) }}><sphereGeometry args={[1, 12, 9]} /></Agnir>
      <Merki position={[0, 1.42, 0.2]} texti={sima ? 'Stækkað' : 'Frumurnar stækkaðar'} flokkur="daufur" />{!sima && <Merki position={[0, -1.55, 0.2]} texti={a.nd} flokkur={virk ? 'fremst' : ''} />}
    </group>
  </group>
}
