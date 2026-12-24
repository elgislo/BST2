import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk, slembi, Slanga, useVigra } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { flaekja, himnuefni, hjupefni, LITN } from './MitosaSena'

/** Framvinda 0–1 og val notandans. Fasamörkin eru í Meiosa.tsx. */
export const mei = {
  p: 0, spilar: true, LENGD: 52, egg: false,
  /** Handvirkt: notandinn ræður röðun para og víxlun. */
  hand: false, snua: [0, 0], vixl: [true, true], hor: [0, 0], kx: [1, 1], radad: [1, 1, 1, 1],
}
export const VIDMID = 0.34
const TAU = Math.PI * 2, M = 60, X1 = 2.77, S2 = 0.793, UC = [0.76, 0.76], PC = [[0.8, 0.1], [-1.15, -0.1]], lerp = THREE.MathUtils.lerp
const v3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z)
const hlid = (c: number) => (c % 2 ? 1 : -1)
const innri = (c: number, s: number) => (s ? 1 : -1) === -hlid(c)

/** Hvaða fruma fær hvaða litningsþráð. Skilar fjórum kynfrumum: [langi: efri hluti, neðri hluti, stutti: efri, neðri], 0 móðir, 1 faðir. */
export function kynfrumur() {
  return [[-1, 1], [-1, -1], [1, 1], [1, -1]].map(([h, v]) => [0, 1].flatMap((k) => {
    const c = [0, 1].map((x) => k * 2 + x).find((x) => hlid(x) * (mei.snua[k] ? -1 : 1) === h)!, s = [0, 1].find((x) => (x ? 1 : -1) * mei.radad[c] === v)!
    const vix = mei.vixl[k] && innri(c, s)
    return [c % 2, vix ? 1 - (c % 2) : c % 2]
  }))
}

/** Aflögun eggfrumu: önnur dótturfruman verður örsmá skautfruma. */
function skekkja(v: THREE.Vector3, e1: number, e2: number) {
  if (e2 > 0 && v.x < 0) { const k = lerp(1, lerp(1, 0.4, e2), mjuk(0.3, -0.3, v.y)), kx = v.x + X1; v.x = -X1 + kx * k; v.y *= k; v.z *= k }
  if (e1 > 0) v.multiplyScalar(lerp(1, lerp(1, 0.45, e1), mjuk(-0.3, 0.3, v.x)))
  return v
}

export default function MeiosaSena({ merki = true, onPar }: { merki?: boolean; onPar?: (k: number) => void }) {
  const himna = useMemo(() => [himnuefni(), himnuefni(), himnuefni()], []), hj = useMemo(() => Array.from({ length: 7 }, hjupefni), [])
  const thr = useMemo(() => LITN.flatMap((l, c) => [0, 1].map((s) => {
    const sl = new Slanga(M, 9), litir = new THREE.BufferAttribute(new Float32Array((M + 2) * 9 * 3), 3)
    sl.geo.setAttribute('color', litir)
    return { ...l, c, s, k: c >> 1, sl, litir, vix: -1, eig: new THREE.Color(l.c), hinn: new THREE.Color(LITN[c ^ 1].c) }
  })), [])
  const thraedir = useMemo(() => Array.from({ length: 32 }, (_, i) => ({ i, sl: new Slanga(18, 5) })), [])
  const spolan = useMemo(() => new THREE.MeshStandardMaterial({ color: '#d8d0ff', emissive: '#a99bff', emissiveIntensity: 0.5, transparent: true, opacity: 0, depthWrite: false }), [])
  const hvat = useMemo(() => Array.from({ length: 40 }, (_, i) => ({ p: v3(slembi(i) - 0.5, slembi(i, 1) - 0.5, slembi(i, 2) - 0.5).normalize().multiplyScalar(1.95 + slembi(i, 3) * 0.65), r: slembi(i, 4) * 6, h: i % 2 ? 1 : -1, v: (i >> 1) % 2 ? 1 : -1 })), [])
  const allt = useRef<THREE.Group>(null), hm = useRef<(THREE.Mesh | null)[]>([]), hjG = useRef<THREE.Group>(null), skautG = useRef<THREE.Group>(null), hv = useRef<THREE.InstancedMesh>(null), mk = useRef<(THREE.Group | null)[]>([])
  const { o } = useVigra()
  const w = useMemo(() => ({ a: v3(), b: v3(), c: v3(), q: v3(), e: v3(), t: 0 }), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05)
    w.t += dt
    if (mei.spilar) { mei.p = Math.min(1, mei.p + dt / (mei.hand ? 22 : mei.LENGD)); if (mei.p >= 1) mei.spilar = false }
    const p = mei.p, e1 = mei.egg ? mjuk(0.42, 0.56, p) : 0, e2 = mei.egg ? mjuk(0.75, 0.9, p) : 0
    for (const k of [0, 1]) {
      mei.hor[k] += ((mei.snua[k] ? Math.PI : 0) - mei.hor[k]) * Math.min(1, dt * 4)
      const m = mei.hand ? (mei.vixl[k] ? 1 : 0) : mjuk(0.2, 0.26, p)
      mei.kx[k] = mei.hand ? mei.kx[k] + Math.sign(m - mei.kx[k]) * Math.min(Math.abs(m - mei.kx[k]), dt * 0.9) : m
    }
    // Himnurnar: ein fruma, svo tvær sem skiptast þvert á fyrri skiptinguna.
    const l1 = mjuk(0.38, 0.46, p), k1 = mjuk(0.44, 0.55, p), sl1 = mjuk(0.53, 0.57, p), su1 = mjuk(0.55, 0.6, p) * 0.35, tvo = p > 0.6
    const h0 = himna[0].uniforms, b1 = 3 + 0.42 * Math.max(l1 * 0.4, k1)
    h0.uB.value = b1; h0.uA.value = b1 * Math.min(0.9995, 0.62 * l1 + 0.38 * k1); h0.uSkil.value = sl1; h0.uMid.value = 2.42 + su1; h0.uMis.value = lerp(1, 0.45, e1)
    const l2 = mjuk(0.71, 0.8, p), k2 = mjuk(0.78, 0.91, p), sl2 = mjuk(0.89, 0.93, p), su2 = mjuk(0.92, 0.97, p) * 0.35, b2 = 3 + 0.42 * Math.max(l2 * 0.4, k2)
    hm.current.forEach((m, i) => {
      if (!m) return
      himna[i].uniforms.uT.value = w.t; m.visible = i ? tvo : !tvo
      if (!i) return
      const h = himna[i].uniforms, pol = i === 2 ? lerp(1, 0.45, e1) : 1
      h.uB.value = b2; h.uA.value = b2 * Math.min(0.9995, 0.62 * l2 + 0.38 * k2); h.uSkil.value = sl2; h.uMid.value = 2.42 + su2; h.uMis.value = i === 1 ? lerp(1, 0.4, e2) : 1
      m.position.x = (i === 1 ? -X1 : X1) * pol; m.scale.setScalar(S2 * pol)
    })
    const mid1 = 2.42 + su1, mid2 = (2.42 + su2) * S2
    // Kjarnahjúpar
    const hjup = [1 - mjuk(0.22, 0.29, p), mjuk(0.51, 0.55, p) * (1 - mjuk(0.6, 0.64, p)), mjuk(0.87, 0.94, p)]
    hjG.current?.children.forEach((m, i) => {
      const u = i === 0 ? hjup[0] : i < 3 ? hjup[1] : hjup[2], h = i % 2 ? -1 : 1, vv = i === 3 || i === 4 ? 1 : -1
      hj[i].uniforms.uH.value = u; m.visible = u > 0.01
      const pol = h > 0 && i ? lerp(1, 0.45, e1) : 1, pol2 = i > 2 && h < 0 && vv < 0 ? lerp(1, 0.4, e2) : 1
      m.position.set(i ? h * mid1 : 0, i > 2 ? vv * mid2 : 0, 0); skekkja(m.position, e1, e2)
      m.scale.setScalar((i === 0 ? 1 : i < 3 ? 0.98 : 0.8) * pol * pol2)
    })
    // Skaut: tvö og svo fjögur
    const a1 = (Math.PI / 2) * (1 - mjuk(0.13, 0.26, p)), a2 = (Math.PI / 2) * mjuk(0.58, 0.65, p)
    const skaut = (h: number, vv: number, ut: THREE.Vector3) => {
      const x = Math.cos(a1) * 2.35 + 0.18 + 0.2 * mjuk(0.42, 0.5, p), y = Math.sin(a1) * 1.85, f = mjuk(0.54, 0.59, p), upp = mjuk(0.88, 0.96, p) * 0.75
      return ut.set(h * lerp(x, X1 + Math.cos(a2) * 1.7, f), y * (1 - f) + vv * f * (Math.sin(a2) * 1.72 + upp), 0)
    }
    skautG.current?.children.forEach((m, i) => { skaut(i % 2 ? 1 : -1, i > 1 ? 1 : -1, m.position); m.position.z = i > 1 ? 0.18 * (1 - mjuk(0.58, 0.62, p)) : 0; m.visible = !mei.egg })
    // Litningsþræðir
    const thett = mjuk(0.08, 0.19, p), afritad = mjuk(0.02, 0.06, p), parast = mjuk(0.13, 0.2, p), plata = mjuk(0.27, 0.32, p), d1 = mjuk(0.38, 0.49, p), opnast = 1 - mjuk(0.375, 0.42, p), inn1 = mjuk(0.5, 0.59, p)
    const rad2 = mjuk(0.6, 0.67, p), d2 = mjuk(0.71, 0.82, p), inn2 = mjuk(0.83, 0.95, p)
    for (const l of thr) {
      const { c, s, k } = l, H = hlid(c), si = s ? 1 : -1, P = l.sl.p, ho = Math.cos(mei.hor[k]), hz = Math.sin(mei.hor[k]), inn = innri(c, s), kx = mei.kx[k], skipt = inn && kx >= 0.5
      const side = H * (ho < 0 ? -1 : 1), v = si * mei.radad[c], halla = (1 - parast) * H * 0.7, as0 = 1 - d1 * 0.4
      for (let j = 0; j < M; j++) {
        const u = j / (M - 1), t = u < l.m ? ((u - l.m) / l.m) * l.l * 0.8 : ((u - l.m) / (1 - l.m)) * l.l, as = Math.abs(t)
        // Fyrri skipting. X er fjarlægð frá miðju parsins og speglast ef parinu er snúið.
        const yfir = skipt ? mjuk(UC[k] - 0.035, UC[k] + 0.035, u) * opnast : 0
        let X = H * lerp(0.95, 0.27, parast) + si * 0.105 * (0.75 + 0.25 * Math.min(1, as * 3))
        X = lerp(X, -X, yfir)
        X += H * d1 * (2.0 - as * 0.62)
        const sv = Math.sin(t * 2.2 + c) * 0.1 * (1 - plata * 0.6) * (1 - parast * 0.6)
        w.a.set((X + sv + t * Math.sin(halla)) * ho, PC[k][0] * (1 - d1 * 0.35) + t * Math.cos(halla) * as0, PC[k][1] + (X * 0.9) * hz + Math.sin(w.t * 0.9 + c) * 0.03 * (1 - plata))
        flaekja(c, u, w.c); w.c.x += s * 0.09 * afritad; w.c.y += s * 0.07 * afritad; w.c.z += Math.sin(w.t * 0.5 + c) * 0.03
        w.q.copy(w.c).lerp(w.a, thett)
        // Seinni skipting: platan liggur lárétt og þræðirnir skiljast upp og niður.
        if (inn1 > 0) {
          const kv = k ? 0.78 : -0.55
          w.b.set(side * mid1 + kv * 0.9 + t * 0.3, t * 0.75 + (k ? -0.15 : 0.1), si * 0.09 + (k ? 0.25 : -0.25)); w.b.x += si * 0.1
          w.c.set(side * mid1 + kv * (1 - d2 * 0.25) + t * (0.62 - d2 * 0.22), v * (0.1 + d2 * (1.35 - as * 0.62)), (k ? 0.12 : -0.12))
          w.b.lerp(w.c, rad2)
          if (inn2 > 0) { w.c.set(side * mid1 + (k ? 0.36 : -0.3) + Math.sin(t * 3 + c) * 0.12, v * mid2 + t * 0.62, (k ? 0.15 : -0.15) + Math.cos(t * 3) * 0.1); w.b.lerp(w.c, inn2) }
          w.q.lerp(w.b, inn1)
        }
        skekkja(w.q, e1, e2).toArray(P, j * 3)
      }
      const pol = (side > 0 ? lerp(1, 0.55, e1) : 1) * (side < 0 && v < 0 ? lerp(1, 0.5, e2) : 1), laust = Math.max(mjuk(0.52, 0.56, p) * (1 - mjuk(0.59, 0.63, p)), 0), synd = s && afritad < 0.01 ? 0.0001 : 1, rof = inn ? Math.sin(Math.PI * kx) : 0
      l.sl.uppfaera((u) => synd * pol * (0.034 + 0.066 * thett * (1 - laust * 0.45) * (1 - 0.4 * Math.exp(-(((u - l.m) / 0.045) ** 2)))) * (1 - 0.97 * rof * Math.exp(-(((u - UC[k]) / 0.03) ** 2))))
      const nu = skipt ? 1 : 0
      if (nu !== l.vix) {
        l.vix = nu
        for (let a = 0; a < M + 2; a++) { const q = nu && (a - 1) / (M - 1) > UC[k] ? l.hinn : l.eig; for (let b = 0; b < 9; b++) l.litir.setXYZ(a * 9 + b, q.r, q.g, q.b) }
        l.litir.needsUpdate = true
      }
    }
    // Spóluþræðir
    const o1 = mjuk(0.16, 0.25, p) * (1 - mjuk(0.49, 0.54, p)), o2 = mjuk(0.6, 0.66, p) * (1 - mjuk(0.83, 0.89, p)), seinni = p > 0.57
    spolan.opacity = 0.7 * (seinni ? o2 : o1); spolan.visible = spolan.opacity > 0.01
    const lengd = seinni ? mjuk(0.6, 0.67, p) : mjuk(0.17, 0.3, p), fest = seinni ? mjuk(0.62, 0.67, p) : mjuk(0.25, 0.31, p)
    for (const t of thraedir) {
      const P = t.sl.p, l = t.i < 8 ? thr[t.i] : null
      let h = t.i % 2 ? 1 : -1, vv = (t.i >> 1) % 2 ? 1 : -1
      if (l) { h = hlid(l.c) * (Math.cos(mei.hor[l.k]) < 0 ? -1 : 1); vv = (l.s ? 1 : -1) * mei.radad[l.c] }
      skaut(h, vv, w.a); if (seinni) skekkja(w.a, e1, e2)
      if (l) w.e.fromArray(l.sl.p, Math.round(l.m * (M - 1)) * 3)
      else { const wi = (t.i - 8) * 2.39996; if (seinni) { w.e.set(h * X1 + Math.cos(wi) * 1.25, -vv * 0.5, Math.sin(wi) * 1.25); skekkja(w.e, e1, e2) } else w.e.set(-h * 0.7, Math.cos(wi) * 1.75, Math.sin(wi) * 1.75) }
      for (let j = 0; j < 18; j++) {
        const u = (j / 17) * (l ? fest : lengd), r = l ? u : Math.sin((u * Math.PI) / 2)
        if (seinni) { P[j * 3] = w.a.x + (w.e.x - w.a.x) * r; P[j * 3 + 1] = w.a.y + (w.e.y - w.a.y) * u } else { P[j * 3] = w.a.x + (w.e.x - w.a.x) * u; P[j * 3 + 1] = w.a.y + (w.e.y - w.a.y) * r }
        P[j * 3 + 2] = w.a.z + (w.e.z - w.a.z) * r
      }
      t.sl.uppfaera(l ? 0.018 : 0.011)
    }
    if (hv.current) {
      const f = mjuk(0.4, 0.55, p), f2 = mjuk(0.73, 0.9, p)
      hvat.forEach((m, i) => {
        const y = m.p.y * (1 - 0.42 * f)
        o.position.set(m.p.x + (m.h * (2.5 + su1) - m.p.x * 0.55) * f, y + (m.v * mid2 - y * 0.35) * f2 + Math.sin(w.t * 0.6 + i) * 0.05, m.p.z * (1 - 0.42 * f) * (1 - 0.35 * f2))
        skekkja(o.position, e1, e2); o.rotation.set(m.r, m.r * 2 + w.t * 0.1, m.r * 3); o.scale.setScalar(1 - 0.2 * f - 0.15 * f2); o.updateMatrix(); hv.current!.setMatrixAt(i, o.matrix)
      })
      hv.current.instanceMatrix.needsUpdate = true
    }
    if (allt.current) allt.current.rotation.y = Math.sin(w.t * 0.18) * 0.2 * (mei.hand && p < 0.36 ? 0.4 : 1)
    // Merki
    const M4 = mk.current, syn = (i: number, a: boolean, x = 0, y = 0, z = 0) => { const g = M4[i]; if (g) { g.visible = a && merki; g.position.set(x, y, z) } }
    syn(0, p > 0.12 && p < 0.38, 0, PC[0][0] + 1.4, 0.3); syn(1, p > 0.2 && p < 0.38 && (mei.vixl[0] || !mei.hand), 0.25, PC[0][0] + 0.45, 0.4)
    const lok = p > 0.94, eitt = p > 0.57 && p < 0.72
    for (let i = 0; i < 4; i++) { const h = i % 2 ? 1 : -1, vv = i > 1 ? -1 : 1; w.e.set(h * mid1, vv * mid2, 0); skekkja(w.e, e1, e2); syn(2 + i, lok, w.e.x, w.e.y + (mei.egg && (h > 0 || vv < 0) ? -1.05 : -1.55) * (mei.egg && h > 0 ? vv * -0.9 : 1), 0.4) }
    syn(6, eitt, -X1, -2.15, 0.3); syn(7, eitt, X1 * lerp(1, 0.45, e1), -2.15 * lerp(1, 0.6, e1), 0.3); syn(8, p < 0.06, 0, -2.3, 0.3)
  })
  const deili = <><cylinderGeometry args={[0.065, 0.065, 0.24, 12]} /><meshStandardMaterial color="#ffd27a" emissive="#ffb347" emissiveIntensity={0.45} /></>
  const nafn = (i: number) => (mei.egg ? (i === 0 ? 'Eggfruma, n' : 'Skautfruma') : 'n')
  const G = (i: number, texti: string, flokkur = '', h = 0) => <group key={i} ref={(e) => { mk.current[i] = e }} visible={false}><Merki position={[0, 0, 0]} texti={texti} flokkur={flokkur} hlid={h} breyta={i > 1 && i < 6 ? (e) => { const n = nafn(i - 2); if (e.textContent !== n) e.textContent = n } : i > 5 && i < 8 ? (e) => { const n = mei.egg && i === 7 ? 'Skautfruma, n' : mei.egg ? 'Annars stigs eggmóðurfruma, n' : 'n, hver litningur með tvo þræði'; if (e.textContent !== n) e.textContent = n } : undefined} /></group>
  return (
    <group ref={allt}>
      {thr.map((l, i) => <mesh key={i} geometry={l.sl.geo} frustumCulled={false}><meshPhysicalMaterial vertexColors roughness={0.4} clearcoat={0.5} envMapIntensity={0.35} /></mesh>)}
      {onPar && PC.map(([y, z], k) => <mesh key={k} position={[0, y + (k ? 0.05 : 0.1), z]} onClick={(e) => { e.stopPropagation(); onPar(k) }} onPointerOver={() => { document.body.style.cursor = 'pointer' }} onPointerOut={() => { document.body.style.cursor = '' }}><boxGeometry args={[1.6, k ? 1.4 : 2.1, 0.9]} /><meshBasicMaterial transparent opacity={0} depthWrite={false} /></mesh>)}
      {thraedir.map((t) => <mesh key={t.i} geometry={t.sl.geo} material={spolan} frustumCulled={false} renderOrder={1} />)}
      <group ref={skautG}>{[0, 1, 2, 3].map((i) => <group key={i}><mesh>{deili}</mesh><mesh position={[0.15, 0, 0.05]} rotation={[0, 0, Math.PI / 2]}>{deili}</mesh></group>)}</group>
      <group ref={hjG}>{hj.map((m, i) => <mesh key={i} material={m} renderOrder={2}><sphereGeometry args={[1.45, 48, 32]} /></mesh>)}</group>
      <instancedMesh ref={hv} args={[undefined, undefined, 40]} frustumCulled={false}><capsuleGeometry args={[0.08, 0.22, 6, 12]} /><meshPhysicalMaterial color="#b8622e" roughness={0.5} envMapIntensity={0.3} /></instancedMesh>
      {himna.map((m, i) => <mesh key={i} ref={(e) => { hm.current[i] = e }} material={m} renderOrder={4} frustumCulled={false} rotation={[0, 0, i ? -Math.PI / 2 : 0]} raycast={() => null}><icosahedronGeometry args={[1, 40]} /></mesh>)}
      {G(0, 'Samstætt par')}{G(1, 'Víxlun', 'lina', 70)}{[2, 3, 4, 5].map((i) => G(i, 'n'))}{G(6, 'n')}{G(7, 'n')}{G(8, '2n', 'daufur')}
    </group>
  )
}
