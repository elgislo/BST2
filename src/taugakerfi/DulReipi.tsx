import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk, Slanga, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { mota, type Bitur, type P3 } from './flottmot'

export const LITUR = { drif: '#ff8a4a', sef: '#58b6ff' }
export const ROLEGT = matchMedia('(prefers-reduced-motion: reduce)').matches
/** Það sem reipið les í hverjum ramma. Öll lengd er í skjápunktum svo það fari eins í síma og tölvu. */
export interface Reipgogn { /** Miðja reipisins á skjánum. */ cx: number; cy: number; /** Frá miðju út í taugafrumu. */ L: number; /** Staða hnútsins, -1 til 1. */ x: number; drif: number; sef: number; klippt: { drif: boolean; sef: boolean }; einhlida: boolean; /** Þar sem jafnvægið er núna, ef á að sýna það. */ mark?: number | null; stor?: number; /** Skjástaður líffærisins sem hnúturinn er bundinn við. */ til?: [number, number] | null; /** Heitin standa ofan við frumurnar. */ uppi?: boolean }
export const SLAG = 0.5
const DEPT = 3, HL = ['sef', 'drif'] as const, N = 96, BODAR = 8

/** Taugafruma með gripluþráðum. Stækkunin er um það bil 1 fyrir frumubolinn. */
function frumunet(litur: string, dokk: string) {
  const b = (a: P3, c: P3, r: number, s: number, l = litur, m = 0.5): Bitur => ({ a, b: c, r, s, lidur: 0, litur: l, m }), D: Bitur[] = [{ a: [0, 0, 0], b: [0.12, 0, 0], r: 0.98, s: 0.9, lidur: 0, litur, m: 0.5, k: [1, 1, 1.12] }, b([-0.6, 0, 0], [-1.65, 0, 0], 0.52, 0.16, litur, 0.7)]
  for (const [w, l, k] of [[0.95, 1.35, 1], [0.32, 1.5, -1], [-0.3, 1.4, 1], [-0.95, 1.45, -1], [1.6, 1.05, 1], [-1.65, 1.1, -1]]) {
    const p = (r: number, v: number, z = 0): P3 => [Math.cos(v) * r + 0.1, Math.sin(v) * r, z], m = p(0.8 + l * 0.5, w + 0.12 * k, 0.1 * k)
    D.push(b(p(0.6, w), m, 0.36, 0.19), b(m, p(0.8 + l, w + 0.34 * k, 0.2 * k), 0.18, 0.07, dokk, 0.3), b(m, p(0.75 + l * 0.86, w - 0.2 * k, -0.2 * k), 0.15, 0.06, dokk, 0.3))
  }
  return mota(D, [-2, -2.6, -1.3], [2.8, 2.6, 1.3], 0.1)
}
const v = new THREE.Vector3(), w = new THREE.Vector3()
/** Setur hóp á skjápunkt (px, py) svo ein eining í honum sé einn punktur á skjánum. */
export function askja(g: THREE.Object3D, px: number, py: number, camera: THREE.Camera, size: { width: number; height: number }, d = DEPT) {
  const c = camera as THREE.PerspectiveCamera; v.set((px / size.width) * 2 - 1, 1 - (py / size.height) * 2, 0.5).unproject(c).sub(c.position); c.getWorldDirection(w); v.multiplyScalar(d / v.dot(w)); g.position.copy(c.position).add(v); g.quaternion.copy(c.quaternion); g.scale.setScalar((2 * Math.tan((c.fov * Math.PI) / 360) * d) / size.height)
}

export function Reipi({ f, nofn = true }: { f: () => Reipgogn | null; nofn?: boolean }) {
  const { camera, size } = useThree(), rot = useRef<THREE.Group>(null), hnutur = useRef<THREE.Group>(null), mark = useRef<THREE.Mesh>(null), fr = useRef<(THREE.Group | null)[]>([]), aug = useRef<(THREE.Group | null)[]>([]), br = useRef<(THREE.Group | null)[]>([]), bod = useRef<(THREE.InstancedMesh | null)[]>([]), les = useRef(f); les.current = f
  const D = useMemo(() => ({
    net: [frumunet('#4aa2ea', '#8fd0ff'), frumunet('#f0692e', '#ffb183')], efni: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.42, clearcoat: 0.6, clearcoatRoughness: 0.35, envMapIntensity: 0.5, side: THREE.DoubleSide }),
    sl: HL.map(() => [0, 1, 2].map(() => new Slanga(N, 7))), rad: HL.map((h) => [0, 1, 2].map((i) => new THREE.MeshPhysicalMaterial({ color: new THREE.Color(LITUR[h]).lerp(new THREE.Color(i ? '#fff2dc' : '#401018'), i === 1 ? 0.42 : i ? 0.12 : 0.12), roughness: 0.62, envMapIntensity: 0.35 }))), stufur: [0, 1].map(() => new Slanga(10, 7)), band: new Slanga(24, 7), o: new THREE.Object3D(),
    S: { t: 0, i: [0, 0], endi: HL.map(() => ({ x: 0, y: 0, vx: 0, vy: 0, laus: false })), sty: [0.4, 0.4], fasi: [0, 0], brun: [0, 0] },
  }), [])
  useEffect(() => () => { D.net.forEach((g) => g.dispose()); D.efni.dispose(); D.sl.flat().forEach((s) => s.geo.dispose()); D.stufur.forEach((s) => s.geo.dispose()); D.band.geo.dispose() }, [D])
  useFrame((_, dt0) => {
    const g = rot.current, q = les.current(), S = D.S, dt = Math.min(dt0, 0.05); if (!g) return
    g.visible = !!q && q.L > 20; if (!q || !g.visible) return
    S.t += dt; askja(g, q.cx, q.cy, camera, size); const st = (q.stor ?? 1) * Math.min(1, q.L / 250 + 0.28), K = q.x * q.L * SLAG
    hnutur.current?.position.set(K, 0, 2); hnutur.current?.scale.setScalar(st); if (mark.current) { mark.current.visible = q.mark != null; mark.current.position.set((q.mark ?? 0) * q.L * SLAG, 0, 0); mark.current.scale.setScalar(st * (1 + 0.08 * Math.sin(S.t * 6))) }
    // Þráðurinn úr hnútnum upp í líffærið.
    { const B = D.band, tx = q.til ? q.til[0] - q.cx : K, ty = q.til ? q.cy - q.til[1] : 0, n = B.n - 1; for (let i = 0; i <= n; i++) { const u = i / n, a = 1 - u; B.p[i * 3] = a * a * K + 2 * a * u * (K * 0.4 + tx * 0.6) + u * u * tx; B.p[i * 3 + 1] = 20 * st * a * a + 2 * a * u * ty * 0.45 + u * u * ty; B.p[i * 3 + 2] = -3 } B.uppfaera(q.til ? 1.5 * st : 0) }
    HL.forEach((h, k) => {
      const hl = k ? 1 : -1, til = !(q.einhlida && h === 'sef'), sty = q[h], kl = q.klippt[h], F = fr.current[k], E = S.endi[k]; S.sty[k] += (sty - S.sty[k]) * Math.min(1, dt * 9); const s = S.sty[k]
      const taep = ROLEGT ? 0 : Math.sin(S.t * 46 + k) * 1.7 * mjuk(0.55, 1, s) * st, ut = kl ? 0 : (s - 0.5) * 26 * st, fx = hl * q.L + hl * ut + taep, fy = ROLEGT ? 0 : 2.5 * Math.sin(S.t * 1.7 + k * 2)
      if (F) { F.visible = til; F.position.set(fx, fy, 0); F.scale.set(hl * 25 * st, 25 * st, 25 * st); F.rotation.z = -hl * (kl ? 0.5 * Math.exp(-(S.i[k] += dt) * 1.4) * Math.cos(S.i[k] * 7) : 0.34 * mjuk(0.35, 1, s)); if (!kl) S.i[k] = 0 }
      const A = aug.current[k]; if (A) { A.position.set(-0.1 * (1 - s), 0, 0); A.children.forEach((c) => { c.scale.y = kl ? 0.9 : 1 - 0.42 * mjuk(0.6, 1, s) }) } br.current[k]?.children.forEach((c, i) => { c.rotation.z = (i ? 1 : -1) * (kl ? 0.35 : -0.5 * mjuk(0.45, 0.95, s)); c.position.y = 0.52 + (kl ? 0.14 : -0.09 * mjuk(0.5, 1, s)) })
      // Þræðirnir þrír. Slakt reipi hangir, klippt reipi dettur og sveiflast.
      const x0 = fx - hl * 40 * st, x1 = K + hl * 15 * st, slak = 20 * st * (1 - mjuk(0.15, 0.6, s)), n = N - 1
      if (kl && !E.laus) { E.laus = true; E.x = (x0 + x1) / 2; E.y = 0; E.vx = hl * 420; E.vy = 60 } if (!kl) E.laus = false
      if (kl) { const mx = x0 - hl * 10 * st, my = -Math.min(120, q.L * 0.42); E.vx += ((mx - E.x) * 60 - E.vx * 3.4) * dt; E.vy += ((my - E.y) * 60 - E.vy * 3.4) * dt; E.x += E.vx * dt; E.y += E.vy * dt }
      const len = Math.abs(kl ? 120 : x1 - x0), snun = (kl ? 5 : 3 + q.L / 46) * 6.283, R = 4 * st * (1.25 - 0.4 * mjuk(0.4, 1, s))
      D.sl[k].forEach((sl, j) => {
        for (let i = 0; i < N; i++) {
          const u = i / n; let x: number, y: number
          if (kl) { const cx = x0 - hl * 34, a = 1 - u; x = a * a * x0 + 2 * a * u * cx + u * u * E.x; y = a * a * fy + 2 * a * u * (fy + 6) + u * u * E.y } else { x = x0 + (x1 - x0) * u; y = fy * (1 - u) - slak * 4 * u * (1 - u) + (ROLEGT ? 0 : Math.sin(u * 9 + S.t * 30) * 1.1 * mjuk(0.7, 1, s) * Math.sin(u * 3.14)) }
          const a = u * snun + (j * 6.283) / 3 + len * 0.004; const lausir = kl ? Math.max(0, u - 0.86) * 60 : 0; sl.p[i * 3] = x + (kl ? Math.cos(a) * (R + lausir) * Math.min(1, Math.abs(y - fy) / 60) : 0); sl.p[i * 3 + 1] = y + Math.cos(a) * (kl ? R * 0.6 : R); sl.p[i * 3 + 2] = Math.sin(a) * (R + lausir)
        }
        sl.uppfaera(4.3 * st)
      })
      const B = D.stufur[k]; for (let i = 0; i < 10; i++) { const u = i / 9; B.p[i * 3] = K + hl * (13 + 15 * u) * st; B.p[i * 3 + 1] = -26 * u * u * st; B.p[i * 3 + 2] = 1 } B.uppfaera(kl ? 5 * st : 0)
      // Boðin hlaupa eftir reipinu að líffærinu.
      const m = bod.current[k], o = D.o; S.fasi[k] += dt * (0.35 + 0.9 * s); if (m) { for (let i = 0; i < BODAR; i++) { const u = (i / BODAR + S.fasi[k] * 0.55) % 1, a = til && !kl && slembi(i, k) < 0.12 + s * 0.95; o.position.set(x0 + (x1 - x0) * u, fy * (1 - u) - slak * 4 * u * (1 - u), 8 * st); o.scale.setScalar(a ? st * Math.min(1, u * 8, (1 - u) * 9) : 0); o.scale.x *= 2.1; o.updateMatrix(); m.setMatrixAt(i, o.matrix) } m.instanceMatrix.needsUpdate = true; m.visible = til }
      D.sl[k].forEach((_, j) => { const x = g.getObjectByName(`r${k}${j}`); if (x) x.visible = til })
    })
  })
  return <group ref={rot} visible={false}>
    {HL.map((h, k) => <group key={h}>
      {D.sl[k].map((s, j) => <mesh key={j} name={`r${k}${j}`} geometry={s.geo} material={D.rad[k][j]} frustumCulled={false} raycast={() => null} />)}
      <mesh geometry={D.stufur[k].geo} material={D.rad[k][1]} frustumCulled={false} raycast={() => null} />
      <instancedMesh ref={(m) => { bod.current[k] = m }} args={[undefined, undefined, BODAR]} frustumCulled={false} raycast={() => null}><sphereGeometry args={[4.6, 12, 10]} /><meshBasicMaterial color={k ? '#ffe2a8' : '#d8f2ff'} toneMapped={false} /></instancedMesh>
      <group ref={(g) => { fr.current[k] = g }}>
        <mesh geometry={D.net[k]} material={D.efni} raycast={() => null} />
        <group ref={(g) => { aug.current[k] = g }}>{[-0.36, 0.4].map((x) => <group key={x} position={[x + 0.02, 0.16, 0.86]}><mesh raycast={() => null}><sphereGeometry args={[0.3, 20, 16]} /><meshPhysicalMaterial color="#fffaf2" roughness={0.2} clearcoat={1} emissive="#fffaf2" emissiveIntensity={0.25} /></mesh><mesh position={[-0.11, -0.02, 0.2]} raycast={() => null}><sphereGeometry args={[0.15, 16, 12]} /><meshBasicMaterial color="#160a10" /></mesh></group>)}</group>
        <group ref={(g) => { br.current[k] = g }}>{[-0.36, 0.44].map((x) => <mesh key={x} position={[x, 0.52, 1.02]} raycast={() => null}><boxGeometry args={[0.52, 0.12, 0.12]} /><meshBasicMaterial color={k ? '#5a1c08' : '#0c2f52'} /></mesh>)}</group>
      </group>
      {nofn && <Nafn hl={k ? 1 : -1} uppi={() => !!les.current()?.uppi} f={() => fr.current[k]} texti={k ? 'Drif' : 'Sef'} />}
    </group>)}
    <mesh geometry={D.band.geo} frustumCulled={false} raycast={() => null}><meshBasicMaterial color="#ffd98a" transparent opacity={0.6} /></mesh>
    <group ref={hnutur}><mesh raycast={() => null}><torusGeometry args={[17, 4.6, 14, 40]} /><meshPhysicalMaterial color="#ffd98a" emissive="#ffb52e" emissiveIntensity={0.35} roughness={0.35} clearcoat={0.8} /></mesh></group>
    <mesh ref={mark} raycast={() => null}><torusGeometry args={[24, 1.8, 10, 48]} /><meshBasicMaterial color="#7fe0b0" transparent opacity={0.85} toneMapped={false} /></mesh>
  </group>
}
function Nafn({ f, texti, hl, uppi }: { uppi: () => boolean; hl: 1 | -1; f: () => THREE.Group | null; texti: string }) {
  const g = useRef<THREE.Group>(null)
  useFrame(() => { const a = f(); if (g.current && a) { g.current.visible = a.visible; g.current.position.set(a.position.x, (uppi() ? 1 : -1) * (Math.abs(a.scale.y) * 2.25 + 9), 0) } })
  return <group ref={g}><Merki position={[0, 0, 0]} texti={texti} flokkur={`dl-nafn i-leik ${hl > 0 ? 'dl-drif' : 'dl-sef'}`} /></group>
}
