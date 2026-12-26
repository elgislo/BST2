import { useEffect, useMemo, useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Agnir } from '../svid/Agnir'
import { slembi } from '../svid/Leiksvid'
import { useLikanskra } from '../svid/net'
import { LIDFYLKI } from './Flottalikami'
import { liffaeraefni, taugefni } from './flottaefni'
import { Braut, slongur } from './flottaleidir'
import { LIDIR } from './flottahlaup'
import { beinagrind, lidanet, type P3 } from './flottmot'
import { LEIDIR } from './dulleidir'
import { LITUR } from './DulReipi'
import { ORG, type Org } from './dulherma'

const useGeo = (n: string) => { const { scene } = useLikanskra(`./models/${n}.glb`); return useMemo(() => { const u: Record<string, THREE.BufferGeometry> = {}; scene.traverse((o) => { if ((o as THREE.Mesh).isMesh) u[o.name] = (o as THREE.Mesh).geometry }); return u }, [scene]) }
/** Hópur sem fylgir einum lið líkamans. */
export function Fest({ l, children }: { l: number; children: ReactNode }) {
  const g = useRef<THREE.Group>(null)
  useFrame(() => { if (g.current && LIDFYLKI.F) { g.current.matrix.copy(LIDFYLKI.F[l]); g.current.matrixWorldNeedsUpdate = true } })
  return <group ref={g} matrixAutoUpdate={false}>{children}</group>
}
/** Taugarnar í líffærin með boðum á ferð. f gefur styrk hvors kerfis í hvert líffæri, 0–1, eða null ef taugin á ekki að sjást. */
export function Dultaugar({ f, org = ORG }: { f: (o: Org) => { drif: number; sef: number } | null; org?: Org[] }) {
  const les = useRef(f); les.current = f
  const D = useMemo(() => { const b = beinagrind(LIDIR); return { b, t: org.flatMap((o) => (['drif', 'sef'] as const).filter((h) => LEIDIR[o][h].length).map((h) => { const m = taugefni(LITUR[h]); m.fragmentShader = m.fragmentShader.replace('c*b*2.6+vec3(b*.7)', 'c*b*1.1+vec3(b*.14)') // Daufari boð en í Flóttanum, því hér er horft nær.
    const net = lidanet(slongur(LEIDIR[o][h], o === 'auga' || o === 'munnvatn' ? 0.02 : h === 'sef' ? 0.03 : 0.026, 60), m, b.sk); net.renderOrder = 9; return { o, h, m, net, u: slembi(o.length, 3), s: 0 } })) } }, [org.join()])
  useEffect(() => () => D.t.forEach((x) => { x.m.dispose(); x.net.geometry.dispose() }), [D])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); if (LIDFYLKI.F) D.b.stilla(LIDFYLKI.F)
    for (const x of D.t) { const s = les.current(x.o)?.[x.h] ?? 0; x.s += (s - x.s) * Math.min(1, dt * 7); x.net.visible = x.s > 0.015; const p = x.m.uniforms.p.value as number[], n = Math.max(1, Math.round(5 * x.s)); x.u += dt * (0.35 + 0.75 * x.s); for (let i = 0; i < 5; i++) p[i] = i < n && x.s > 0.05 ? ((x.u + i / n) % 1) * 1.42 : -1; x.m.uniforms.s.value = 0.5 * Math.min(1, x.s * 2.4) }
  })
  return <>{D.t.map((x) => <primitive key={x.o + x.h} object={x.net} />)}</>
}

const BRISGONG = new Braut([[0.55, 2.2, 0.3], [0.2, 2.05, 0.38], [-0.15, 1.95, 0.42], [-0.42, 1.8, 0.45], [-0.4, 1.4, 0.5]]), BRISBLOD = new Braut([[0.35, 2.12, 0.3], [0.1, 2.4, 0.2], [0, 3, 0.15], [0.05, 3.6, 0.25]]), INN = [0, 1, 2].map((i) => new Braut([[-0.1 + 0.1 * i, 1.7, 0.4], [-0.3, 2.3, 0.45], [-0.45 - 0.3 * i, 2.65 + 0.12 * i, 0.55]] as P3[]))
const UT = [0, 1, 2].map((i) => new Braut([[-0.95 + 0.35 * i, 2.55 + 0.12 * i, 0.95], [-0.5 + 0.1 * i, 3.05, 1], [0.1, 3.6, 0.95], [0.2 + 0.1 * i, 4.4, 0.85]] as P3[]))
const MUNNV = [1, -1].map((h) => new Braut([[h * 0.5, 6.16, 0.25], [h * 0.42, 6.02, 0.5], [h * 0.16, 5.98, 0.86], [h * 0.05, 5.96, 1.02]])), v = new THREE.Vector3()
/** Staðir þar sem svitinn sprettur fram: enni, gagnaugu, axlir og bringa. */
const SVITI: P3[] = [[0.2, 7.24, 0.86], [-0.24, 7.3, 0.82], [0.5, 7.0, 0.6], [-0.52, 7.02, 0.58], [1.35, 4.72, 0.42], [-1.38, 4.7, 0.42], [1.6, 4.35, 0.3], [-1.62, 4.36, 0.3], [0.6, 4.5, 0.92], [-0.64, 4.42, 0.94], [0.05, 7.42, 0.78], [-1.2, 4.95, 0.3], [1.18, 4.98, 0.3], [0.62, 6.7, 0.42], [-0.62, 6.66, 0.44], [0.0, 4.2, 1.0]]

/** Það sem líffærin gera en Flottalikami sýnir ekki: munnvatn, bris, þvagblaðra, sviti og sykur á leið í forða. f gefur togið í hverju líffæri, -1 til 1. */
export function Liffaerin({ f, valid = null }: { f: (o: Org) => number; /** Líffærið sem er skoðað. Það sést í gegnum þau sem liggja framan við. */ valid?: Org | null }) {
  const lik = useGeo('likami'), lif = useGeo('liffaeri'), atl = useGeo('atlas'), les = useRef(f); les.current = f
  const D = useMemo(() => {
    const g = lif.thvagbladra; g.computeBoundingBox(); const mid = g.boundingBox!.getCenter(new THREE.Vector3())
    return { mid, bris: liffaeraefni({ a: '#f0b45c', b: '#c07f38', tid: 9, hryf: 0.02, blodrur: 1, btid: 24 }), bl: liffaeraefni({ a: '#e2c25a', b: '#b78a34', tid: 7, hryf: 0.014 }), hetta: liffaeraefni({ a: '#f0b040', b: '#a9661e', tid: 12, hryf: 0.012, blodrur: 0.5, btid: 40 }), mv: liffaeraefni({ a: '#f0a8a0', b: '#b86a68', tid: 14, hryf: 0.01, blodrur: 0.8, btid: 40 }) }
  }, [lif])
  useEffect(() => () => { D.bris.dispose(); D.bl.dispose(); D.mv.dispose(); D.hetta.dispose() }, [D])
  useEffect(() => { for (const [o, m] of [['bris', D.bris], ['bladra', D.bl], ['merg', D.hetta]] as const) { const a = valid === o; m.depthTest = !a; m.transparent = a; m.needsUpdate = true } }, [D, valid])
  const bl = useRef<THREE.Group>(null), S = useRef({ b: 1.2, t: 0, magn: 0.8 })
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), s = S.current, x = les.current; s.t += dt
    const b = x('bladra'); s.magn += ((b < -0.3 ? 0.12 : 1) - s.magn) * (1 - Math.exp(-dt * (b < -0.3 ? -b * 0.9 : 0.5))); const st = 0.86 + 0.52 * s.magn + (b > 0 ? 0.12 * b : 0) + (b < -0.3 ? 0.02 * Math.sin(s.t * 6) : 0); s.b += (st - s.b) * Math.min(1, dt * 6); bl.current?.scale.set(s.b * 1.04, s.b, s.b)
    D.hetta.userData.f.uB.value = 0.2 + 0.9 * Math.max(0, x('merg'))
    D.bl.userData.f.uB.value = 0.08 + 0.35 * Math.abs(b); D.bris.userData.f.uB.value = 0.08 + 0.5 * Math.abs(x('bris')); D.mv.userData.f.uB.value = 0.1 + 0.6 * Math.max(0, -x('munnvatn')); D.mv.userData.f.uV.value = 0.02 * Math.max(0, -x('munnvatn'))
  })
  const F = () => LIDFYLKI.F
  return <>
    <Fest l={2}><mesh geometry={lik.bris} material={D.bris} renderOrder={2.5} raycast={() => null} /></Fest>
    {valid === 'merg' && <Fest l={1}><mesh geometry={lik.nyrnahettur} material={D.hetta} renderOrder={2.5} raycast={() => null} /></Fest>}
    <Fest l={3}><mesh geometry={atl.munnvatnskirtlar} material={D.mv} renderOrder={2} raycast={() => null} /></Fest>
    <Fest l={0}><group position={D.mid}><group ref={bl}><mesh geometry={lif.thvagbladra} material={D.bl} position={[-D.mid.x, -D.mid.y, -D.mid.z]} renderOrder={2.5} raycast={() => null} /></group></group></Fest>
    <Agnir n={46} litur="#9fdcff" ljos={0.6} r={0.042} f={(i, t, o) => { const M = F(), x = les.current('munnvatn'); if (!M || slembi(i, 1) > 0.22 - x * 0.8 + (x > 0 ? 0.12 : 0)) return false; const h = x > 0.15 ? 0.16 : 0.42 - 0.4 * x, u = (slembi(i, 2) + t * h) % 1; if (u < 0.62) MUNNV[i % 2].a(u / 0.62, M, o.position); else { const k = (u - 0.62) / 0.38; v.set((slembi(i, 4) - 0.5) * 0.1, 5.95 - 0.06 * k - (x > 0.15 ? 0.22 : 0.9) * k * k, 1.06 + 0.05 * k).applyMatrix4(M[3]); o.position.copy(v) } o.position.x += (slembi(i, 5) - 0.5) * 0.05; const r = Math.min(1, u * 10, (1 - u) * 6) * (0.6 + 0.6 * slembi(i, 6)); o.scale.set(r, r * (u > 0.62 ? 1.7 : 1), r) }} />
    <Agnir n={40} litur="#9fe06a" ljos={0.7} r={0.042} gegn={0.99} f={(i, t, o) => { const M = F(); if (!M || (valid && valid !== 'bris') || slembi(i, 1) > 0.18 - les.current('bris') * 0.85) return false; const u = (slembi(i, 2) + t * 0.16) % 1; BRISGONG.a(u * (slembi(i, 6) < 0.2 ? 1 : 0.62), M, o.position); o.position.z += 0.62; o.position.x += (slembi(i, 3) - 0.5) * 0.08; o.position.y += (slembi(i, 4) - 0.5) * 0.08; o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 5)) }} />
    <Agnir n={36} litur="#c48bff" ljos={1} r={0.038} gegn={0.99} f={(i, t, o) => { const M = F(); if (!M || (valid && valid !== 'bris') || slembi(i, 1) > 0.2 - les.current('bris') * 0.8) return false; const u = (slembi(i, 2) + t * 0.3) % 1; BRISBLOD.a(u, M, o.position); o.position.z += 0.6; o.position.x += (slembi(i, 3) - 0.5) * 0.24; o.position.z += (slembi(i, 4) - 0.5) * 0.2; o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 4)) }} />
    <Agnir n={36} litur="#ff9a3a" ljos={1} r={0.038} gegn={0.99} f={(i, t, o) => { const M = F(), x = les.current('bris'); if (!M || slembi(i, 1) > x * 0.95) return false; const u = (slembi(i, 2) + t * 0.36) % 1; BRISBLOD.a(u, M, o.position); o.position.z += 0.6; o.position.x += (slembi(i, 3) - 0.5) * 0.24; o.position.z += (slembi(i, 4) - 0.5) * 0.2; o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 4)) }} />
    <Agnir n={48} litur="#ffcf3a" ljos={0.6} r={0.06} f={(i, t, o) => { const M = F(), x = les.current('lifur'); if (!M || slembi(i, 1) > x * 1.1) return false; const u = (slembi(i, 2) + t * 0.34) % 1; UT[i % 3].a(u, M, o.position); o.position.x += (slembi(i, 3) - 0.5) * 0.4; o.position.y += (slembi(i, 4) - 0.5) * 0.3; o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 4)) }} />
    <Agnir n={44} litur="#ffcf3a" ljos={0.8} r={0.06} f={(i, t, o) => { const M = F(), x = les.current('lifur'); if (!M || slembi(i, 1) > -x * 1.1) return false; const u = (slembi(i, 2) + t * 0.32) % 1; INN[i % 3].a(u, M, o.position); o.position.x += (slembi(i, 3) - 0.5) * 0.5; o.position.y += (slembi(i, 4) - 0.5) * 0.3; o.position.z += 0.55; o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 3)) }} />
    <Agnir n={96} litur="#bfe6ff" ljos={0.12} r={0.038} f={(i, t, o) => { const M = F(), x = les.current('sviti'), s = 0.12 + (x > 0 ? 0.88 * x : 0.16 * x); if (!M || slembi(i, 1) > s) return false; const p = SVITI[i % SVITI.length], u = (slembi(i, 2) + t * (0.12 + 0.2 * Math.max(0, x))) % 1, vex = Math.min(1, u * 3), k = Math.max(0, u - 0.34) / 0.66; o.position.set(p[0] + (slembi(i, 3) - 0.5) * 0.42, p[1] + (slembi(i, 4) - 0.5) * 0.3 - k * k * 0.95, p[2] + 0.03).applyMatrix4(M[p[1] > 5.4 ? 3 : 2]); const r = vex * Math.min(1, (1 - u) * 6) * (0.6 + 0.8 * slembi(i, 5)); o.scale.set(r, r * (1 + 0.9 * k), r) }} />
  </>
}
