import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useProtein } from '../../melting/EnsimSenur'
import { type P3, lerp, Skurdur } from './sameiginlegt/grunnur'

/* ---------- Ofnæmi í nefslímhúð ---------- */
const NAE = -2.05, NAR = 1.12, NAO = Math.PI * 0.27, NAW = 1.75, NEFM: P3 = [-2.7, 0.62, 0.1], NEFMR = 1.0
const NEFV: P3[] = [-1.75, 0, 1.75, 3.5].map((x) => [x, NAE + NAR + 0.22, 0.15]), NEFT: P3[] = [[2.75, 1.45, 0.1], [3.5, 1.6, 0.1], [4.2, 1.35, 0.1]]
const GLUFA = [-2.625, -0.875, 0.875, 2.625]
/** Frjókorn með stuttum göddum. */
function korn() { const h: THREE.BufferGeometry[] = [new THREE.IcosahedronGeometry(0.8, 5)], n = 42, u = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3(); for (let i = 0; i < n; i++) { const y = 1 - (2 * (i + 0.5)) / n, r = Math.sqrt(1 - y * y), a = i * 2.39996; v.set(Math.cos(a) * r, y, Math.sin(a) * r); h.push(new THREE.ConeGeometry(0.11, 0.3, 10).toNonIndexed().translate(0, 0.9, 0).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(u, v))) } return mergeGeometries(h) }
/** Mastfruma losar histamín. Án lyfs opnast bil milli frumna í æðinni og vökvi lekur út. Með lyfi losnar histamínið áfram en æðin helst þétt. */
export function Ofnaemi({ lyf }: { lyf: boolean }) {
  const g = useNet('sjuk'), ga = useNet('mark-loratadin'), mot = useProtein('motefni'), L = useMjukt(lyf ? 1 : 0, 0.8)
  const mh = useVef({ a: '#b48ad0', b: '#6f4a94', tid: 2, hryf: 0.03, gljai: 0.4, tvihlida: true }), mk = useVef({ a: '#5f4aa8', b: '#33246a', tid: 3, hryf: 0.02 }), vg = useVef({ a: '#dd8d86', b: '#8a3f44', tid: 2, hryf: 0.02, gljai: 0.5, tvihlida: true }), vt = useVef({ a: '#8fc7c4', b: '#2f6468', tid: 2.4, hryf: 0.03 }), tg = useVef({ a: '#f0d27a', b: '#a07a2c', tid: 3, hryf: 0.02, gljai: 0.4 })
  const f = useMemo(() => {
    const s = new THREE.Shape(); s.absarc(0, 0, NAR + 0.15, NAO, 2 * Math.PI - NAO, false); s.absarc(0, 0, NAR, 2 * Math.PI - NAO, NAO, true); s.closePath()
    const w = new THREE.ExtrudeGeometry(s, { depth: NAW - 0.12, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 4, curveSegments: 48, steps: 8 }); w.translate(0, 0, -(NAW - 0.12) / 2); w.rotateY(-Math.PI / 2)
    const k = (pk: P3[], r: number) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pk.map((q) => new THREE.Vector3(...q))), 60, r, 14)
    return { w, taug: mergeGeometries([k([[7.5, -0.35, -0.5], [5.8, 0.05, -0.35], [4.6, 0.45, -0.1]], 0.13), ...NEFT.map((q) => k([[4.75, 0.4, -0.12], [lerp(4.6, q[0], 0.45), 0.72, 0], [q[0], q[1] - 0.35, 0.08], q], 0.065)), ...NEFT.map((q) => new THREE.SphereGeometry(0.12, 18, 12).translate(...q))]), fr: korn() }
  }, [])
  const vc = useRef<(THREE.Mesh | null)[]>([]), thekja = useRef<THREE.Group>(null)
  useFrame(() => { const k = L.current; vc.current.forEach((m) => { if (m) m.scale.x = lerp(0.8, 1, k) }); if (thekja.current) thekja.current.position.y = lerp(0.32, 0, k) })
  const fj = (i: number) => slembi(i, 9) < 1 - L.current * 0.94
  return <group position={[0.35, 0, 0]}>
    {/* Þekjan snýr að loftinu */}
    <group ref={thekja}>
      <Agnir n={34} litur="#fff" lita={(i, c) => { c.set(i % 4 === 1 ? '#9fd6a8' : '#d99a94') }} f={(i, _t, o) => { const b = i < 17 ? 0 : 1; o.position.set(-6.1 + (i % 17) * 0.76 + b * 0.36, 2.45 - b * 0.05, -b * 0.75); o.scale.set(1, 1, 1) }}><capsuleGeometry args={[0.36, 0.55, 10, 22]} /></Agnir>
      <Agnir n={240} litur="#f3c9c0" ljos={0.15} f={(i, t, o) => { const x = -6.3 + (i % 80) * 0.158, r = Math.floor(i / 80); o.position.set(x + 0.05 * r, 3.2, 0.12 - r * 0.32); o.rotation.set(0, 0, 0.35 * Math.sin(t * 3.2 - x * 1.6)); o.scale.set(1, 1, 1) }}><cylinderGeometry args={[0.016, 0.022, 0.34, 6]} /></Agnir>
      <Agnir n={4} litur="#f0b030" ljos={0.12} f={(i, t, o) => { o.position.set([-4.3, -3.1, -1.5, 1.2][i], 3.62 + 0.04 * Math.sin(t + i * 2), 0.1 - (i % 2) * 0.3); o.rotation.set(i, t * 0.12 + i, 0); o.scale.setScalar([0.36, 0.3, 0.34, 0.27][i]) }}><primitive object={f.fr} attach="geometry" /></Agnir>
    </group>
    {/* Ofnæmisvaki leysist úr frjókornum og fer niður að mastfrumunni */}
    <Agnir n={26} litur="#ffe066" ljos={0.5} r={0.055} f={(i, t, o) => { const u = (slembi(i) + t * 0.07) % 1, a = 0.35 + slembi(i, 1) * 2.4, x0 = [-4.3, -3.1, -1.5][i % 3]; o.position.set(lerp(x0, NEFM[0] + Math.cos(a) * (NEFMR + 0.32), mjuk(0, 1, u)), lerp(3.4, NEFM[1] + Math.sin(a) * (NEFMR + 0.32), u), 0.35 - 0.1 * u); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    <group position={NEFM} scale={NEFMR / 2.72}><mesh geometry={g.mast_opin} material={mh} raycast={() => null} /><mesh geometry={g.mast_kjarni} material={mk} scale={0.92} position={[0, 0, -0.35]} raycast={() => null} /></group>
    <Agnir n={44} litur="#ffb38a" ljos={0.3} r={0.066} f={(i, t, o) => { const a = slembi(i) * 6.283, r = 0.44 + Math.sqrt(slembi(i, 1)) * 0.42, u = (t * 0.1 + slembi(i, 4)) % 1; o.position.set(NEFM[0] + Math.cos(a) * lerp(r, NEFMR * 0.95, mjuk(0.5, 1, u)), NEFM[1] + Math.sin(a) * lerp(r, NEFMR * 0.95, mjuk(0.5, 1, u)), NEFM[2] - 0.02 - slembi(i, 2) * 0.12); o.scale.setScalar(Math.min(1, u * 5) * (1 - mjuk(0.9, 1, u))) }} />
    <Agnir n={18} litur="#7fd0ff" ljos={0.22} f={(i, _t, o) => { const a = (i / 18) * 6.283 + 0.1; o.position.set(NEFM[0] + Math.cos(a) * (NEFMR + 0.13), NEFM[1] + Math.sin(a) * (NEFMR + 0.13), NEFM[2] - 0.02); o.rotation.set(0, 0, a - Math.PI / 2); o.scale.setScalar(0.042) }}><primitive object={mot} attach="geometry" /></Agnir>
    {/* Æðin: hver bútur er ein æðaþelsfruma */}
    {Array.from({ length: 9 }, (_, i) => <group key={i} position={[(i - 4) * NAW, NAE, 0]}><mesh ref={(m) => { vc.current[i] = m }} geometry={f.w} material={vg} raycast={() => null} /></group>)}
    <Agnir n={9} litur="#8d5a9c" ljos={0.12} f={(i, _t, o) => { o.position.set((i - 4) * NAW - 0.2, NAE + 0.1, -NAR + 0.03); o.scale.set(0.34, 0.24, 0.1) }}><sphereGeometry args={[1, 24, 16]} /></Agnir>
    <Agnir n={24} litur="#c92a32" ljos={0.12} f={(i, t, o) => { const u = (slembi(i) + t * (0.04 + 0.02 * slembi(i, 4))) % 1; o.position.set((u - 0.5) * 15, NAE + (slembi(i, 1) - 0.5) * 1.3, -0.35 + (slembi(i, 2) - 0.5) * 0.9); o.rotation.set(t * 0.5 + i, i * 2, 0); o.scale.set(0.3, 0.12, 0.3) }}><sphereGeometry args={[1, 22, 14]} /></Agnir>
    {NEFV.map((p, i) => <group key={i} position={p} scale={0.33}><mesh geometry={ga.mark} material={vt} raycast={() => null} /><Skurdur g={ga.mark_flotur} litur="#bfe2e0" /></group>)}
    {/* Vökvi úr blóðinu kemst út um bilin */}
    <Agnir n={110} litur="#ffe9a8" ljos={0.45} r={0.07} gegn={0.85} f={(i, t, o) => { if (!fj(i)) return false; const u = (slembi(i, 5) + t * 0.09) % 1, x = GLUFA[i % 4], v = mjuk(0.28, 1, u); o.position.set(x + (slembi(i, 6) - 0.5) * (0.12 + 1.7 * v) + 0.05 * Math.sin(t + i), u < 0.28 ? lerp(NAE + 0.2, NAE + NAR + 0.2, u / 0.28) : lerp(NAE + NAR + 0.2, 0.5 + slembi(i, 7) * 1.4, v), lerp(0.1, (slembi(i, 8) - 0.5) * 1.2 + 0.2, v)); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 4)) }} />
    {/* Histamín */}
    <Agnir n={96} litur="#ff7a4d" ljos={0.8} r={0.062} f={(i, t, o) => {
      const u = (slembi(i, 11) + t * 0.085) % 1, k = i % 8, m = k < 4 ? NEFV[k] : k < 6 ? NEFT[k % 3] : null, s = 6.283 * slembi(i, 12), x0 = NEFM[0] + Math.cos(s) * NEFMR, y0 = NEFM[1] + Math.sin(s) * NEFMR, burt = slembi(i, 13) < L.current
      const x1 = m ? m[0] : lerp(-5.5, 5, slembi(i, 14)), y1 = m ? m[1] + (k < 4 ? 0.13 : 0.12) : lerp(-0.5, 1.6, slembi(i, 15)), q = mjuk(0, 0.6, u), e = burt && m ? mjuk(0.5, 1, u) : 0, st = burt && m ? 0.42 : 0
      o.position.set(lerp(x0, x1, q) + e * (slembi(i, 16) - 0.5) * 2.2 + 0.05 * Math.sin(t * 2 + i), lerp(y0, y1 + st, q) + Math.sin(q * 3.14) * 0.35 + e * 0.8, lerp(0.15, m ? 0.32 : 0.5, q)); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 6)) }} />
    {/* Lyfið kemur með blóðinu og sest í viðtakana */}
    <Agnir n={26} litur="#d4f06a" ljos={0.85} f={(i, t, o) => { const k = L.current; if (k < 0.03) return false
      if (i < 4) { const p = NEFV[i]; o.position.set(p[0], lerp(NAE, p[1] + 0.09, mjuk(0.1, 0.9, k)), lerp(0.5, p[2] + 0.12, k)); o.rotation.set(0, 0, 1.2); o.scale.setScalar(Math.min(1, k * 3)); return }
      if (i < 7) { const p = NEFT[i - 4]; o.position.set(p[0], p[1] + 0.04, p[2] + 0.13); o.rotation.set(0, 0, i); o.scale.setScalar(k); return }
      const u = (slembi(i) + t * 0.05) % 1; o.position.set((u - 0.5) * 15, NAE + (slembi(i, 1) - 0.5) * 1.3, 0.45); o.rotation.set(0, 0, i + t * 0.6); o.scale.setScalar(k * 0.9) }}><capsuleGeometry args={[0.065, 0.13, 8, 14]} /></Agnir>
    <mesh geometry={f.taug} material={tg} raycast={() => null} />
    <Agnir n={9} litur="#ffffff" ljos={1.4} r={0.15} gegn={0.75} f={(i, t, o) => { const u = (t * 0.55 + i / 9) % 1; if (slembi(i + Math.floor(t * 0.55 + i / 9), 21) < L.current * 0.95) return false; const q = NEFT[i % 3], v = Math.min(1, u * 2.2), w = Math.max(0, u * 2.2 - 1) / 1.2; o.position.set(lerp(lerp(q[0], 4.7, v), 7.3, w), lerp(lerp(q[1], 0.42, v), -0.3, w), 0.05 - 0.4 * w); o.scale.setScalar(Math.min(1, u * 6)) }} />
    <Merki position={[NEFM[0] - 0.1, NEFM[1], 0.5]} texti="Mastfruma" flokkur="fremst" /><Merki position={[-1.5, 3.75, 0.2]} hlid={60} texti="Frjókorn" flokkur="lina" />
    <Merki position={[NEFV[1][0], NEFV[1][1] + 0.2, 0.5]} hlid={-150} texti={lyf ? 'Lyfið situr í H1-viðtaka' : 'Histamín á H1-viðtaka'} flokkur="lina fremst" />
    <Merki position={[0.875, NAE - 0.45, 0.6]} texti={lyf ? 'Æðin helst þétt' : 'Bil opnast og vökvi lekur út'} flokkur="fremst" />
    <Merki position={[4.9, 0.42, 0.2]} hlid={60} texti={lyf ? 'Taugin er rólegri' : 'Taugin sendir boð um kláða'} flokkur="lina" />
  </group>
}
