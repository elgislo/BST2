import { useMemo } from 'react'
import * as THREE from 'three'
import { Aedabutur } from '../../hormon/Ahrif'
import { useMjukt, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { type P3, OpinFruma, Kjarni, lerp } from './sameiginlegt/grunnur'

/* ---------- Lifrin smíðar nýjan glúkósa ---------- */
const SMID: P3[] = [[0.2, -1.15, 0.1], [1.7, -1.9, 0.1], [-1.1, -2.1, 0.1]], GLYK: P3 = [-3.1, -1.75, -0.4], SMHV: P3[] = [[0.95, -3.05, -0.45], [2.95, -0.75, -0.6], [-1.6, -0.45, -0.7]]
/** Tvær litlar sameindir koma úr blóðinu, sameinast í glúkósa og hann fer út aftur. Glýkógen losar líka glúkósa og lyfið breytir því ekki. */
export function Nysykur({ lyf }: { lyf: boolean }) {
  const L = useMjukt(lyf ? 1 : 0, 0.6), ens = useVef({ a: '#c9a04a', b: '#7a5a1e', tid: 3, hryf: 0.04 }), hv = useVef({ a: '#e08a4a', b: '#9a4a2a', tid: 4, hryf: 0.03 })
  const sex = useMemo(() => { const g = new THREE.CylinderGeometry(0.15, 0.15, 0.08, 6); g.rotateX(Math.PI / 2); return g }, []), lagt = useMemo(() => new THREE.IcosahedronGeometry(0.5, 5), [])
  const glyk = useMemo(() => Array.from({ length: 70 }, (_, i) => { const y = 1 - (2 * (i + 0.5)) / 70, r = Math.sqrt(1 - y * y), a = i * 2.39996; return [Math.cos(a) * r * 0.72, y * 0.72, Math.sin(a) * r * 0.72] as P3 }), [])
  const gegn = (i: number) => slembi(i, 6) < L.current * 0.72                    // smíðin sem lyfið stöðvar
  return <group position={[0.7, 0.15, 0]}>
    <group position={[0, 2.55, -0.6]}><Aedabutur y={0} r={0.95} l={15} korn={22} /></group>
    <OpinFruma x={0} y={-1.35} w={9.2} h={5} a="#a5543f" b="#6a2a26" himna="#e09a76" />{[-8.3, 8.3].map((x) => <OpinFruma key={x} x={x} y={-1.35} w={6.8} h={5} a="#a5543f" b="#6a2a26" himna="#d98a68" />)}
    <Kjarni p={[3.3, -2.65, -0.85]} r={0.72} />
    {SMID.map((p, i) => <mesh key={i} geometry={lagt} material={ens} position={[p[0], p[1], -0.45]} rotation={[i, i * 2, 0]} scale={0.95} raycast={() => null} />)}
    {SMHV.map((p, i) => <mesh key={i} position={p} rotation={[0, 0, [1.4, 0.5, 1.2][i]]} material={hv} raycast={() => null}><capsuleGeometry args={[0.3, 0.8, 14, 30]} /></mesh>)}
    {/* Glýkógen: kúla úr glúkósa */}
    <Agnir n={70} litur="#f0d49a" ljos={0.05} f={(i, _t, o) => { const p = glyk[i]; o.position.set(GLYK[0] + p[0], GLYK[1] + p[1], GLYK[2] + p[2]); o.rotation.set(p[1], p[0], i) }}><primitive object={sex} attach="geometry" /></Agnir>
    <Agnir n={9} litur="#f4f7ff" ljos={0.15} f={(i, t, o) => { const u = (i / 9 + t * 0.08) % 1; o.position.set(GLYK[0] + 0.3 * Math.sin(i * 2) + u * 0.5, lerp(GLYK[1] + 0.6, 2.7, mjuk(0, 0.8, u)), 0.35); o.rotation.set(0, t + i, i); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }}><primitive object={sex} attach="geometry" /></Agnir>
    {/* Mjólkursýra og glýseról, tvær og tvær saman */}
    <Agnir n={56} litur="#ff9ac0" ljos={0.4} f={(i, t, o) => {
      const h = i >> 1, s = i & 1 ? 1 : -1, stopp = gegn(h), e = SMID[h % 3], u = (slembi(h) + t * 0.08) % 1; if (!stopp && u > 0.56) return false
      const k = stopp ? 0.6 * mjuk(0.05, 0.45, u) : mjuk(0.05, 0.52, u), x0 = e[0] + 1.2 + (slembi(h, 1) - 0.4) * 3, d = 0.28 * (1 - mjuk(0.4, 0.55, u) * (stopp ? 0 : 0.8))
      o.position.set(lerp(x0, e[0], k) + s * d + 0.06 * Math.sin(t * 1.6 + i), lerp(2.55, e[1], k) + 0.06 * Math.cos(t * 1.9 + i), 0.3); o.rotation.set(0, 0, i + t); o.scale.setScalar(Math.min(1, u * 9, stopp ? (1 - u) * 8 : 1))
    }}><capsuleGeometry args={[0.065, 0.13, 6, 12]} /></Agnir>
    {/* Nýr glúkósi út í blóðið */}
    <Agnir n={28} litur="#f4f7ff" ljos={0.2} f={(i, t, o) => { const u = (slembi(i) + t * 0.08) % 1; if (gegn(i) || u < 0.54) return false; const e = SMID[i % 3], k = mjuk(0.56, 0.95, u); o.position.set(e[0] - k * (0.6 + slembi(i, 2)), lerp(e[1], 2.6, k), 0.4); o.rotation.set(0, t * 1.5 + i, i); o.scale.setScalar(1.15 * Math.min(1, (u - 0.54) * 14, (1 - u) * 12)) }}><primitive object={sex} attach="geometry" /></Agnir>
    {/* Glúkósi í blóðinu */}
    <Agnir n={60} litur="#f4f7ff" ljos={0.12} f={(i, t, o) => { if (slembi(i, 7) < L.current * 0.5) return false; const u = (slembi(i) + t * 0.035) % 1; o.position.set((u - 0.5) * 14, 2.55 + (slembi(i, 2) - 0.5) * 1.25, 0.35); o.rotation.set(0, t + i, i); o.scale.setScalar(0.85 * Math.min(1, u * 12, (1 - u) * 12)) }}><primitive object={sex} attach="geometry" /></Agnir>
    {/* Lyfið kemur úr blóðinu og safnast við hvatbera */}
    <Agnir n={34} litur="#5fd0ff" ljos={0.8} f={(i, t, o) => {
      if (L.current < 0.04) return false; const h = SMHV[i % 3], a = slembi(i, 1) * 6.28
      if (i < 18) { const k = mjuk(0.4, 1, L.current); if (k < 0.02) return false; o.position.set(h[0] + Math.cos(a) * 0.55 + 0.05 * Math.sin(t + i), h[1] + Math.sin(a) * 0.4, 0.15); o.rotation.set(0, 0, a); o.scale.setScalar(k); return }
      const u = (slembi(i) + t * 0.09) % 1, k = mjuk(0.05, 1, u); o.position.set(lerp(h[0] + (slembi(i, 2) - 0.5) * 3, h[0], k), lerp(2.7, h[1], k), 0.4); o.rotation.set(0, 0, i + t); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 8) * Math.min(1, L.current * 2))
    }}><capsuleGeometry args={[0.065, 0.15, 6, 12]} /></Agnir>
    <Merki position={[-3.2, 3.35, 0]} texti={lyf ? 'Minni sykur í blóðinu' : 'Mikill sykur í blóðinu'} flokkur={lyf ? 'fremst' : ''} /><Merki position={[GLYK[0], GLYK[1] - 1.05, 0.2]} texti="Glýkógen" flokkur="daufur" /><Merki position={[SMID[0][0] + 0.35, SMID[0][1], 0.3]} hlid={60} texti={lyf ? 'Hægir á nýmyndun' : 'Nýr glúkósi verður til'} flokkur={lyf ? 'lina fremst' : 'lina'} /><Merki position={[0.95, -3.55, 0.3]} texti="Hvatberi" flokkur="daufur" />
  </group>
}
