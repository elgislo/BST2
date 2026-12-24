import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useVef } from '../../../sjukdomar/Senur'
import { Agnir } from '../../../svid/Agnir'
import { mjuk, slembi } from '../../../svid/Leiksvid'
import { Merki } from '../../../svid/Merki'
import { lerp } from './grunnur'

/* ---------- Slagæð með sléttum vöðva ---------- */
export const HR = Array.from({ length: 25 }, (_, i) => -7 + i * 0.585)
/** innan: boðefnið kemur úr blóðinu og sest á viðtaka í veggnum. Annars kemur það að utan. */
export function Slagaed({ lyf, agnir, n, vidd, innan, lyfl = '#ffb14a' }: { lyf: boolean; agnir: string; n: [string, string]; vidd: [string, string]; innan?: boolean; lyfl?: string }) {
  const r = useMjukt(lyf ? 1.5 : 0.82, 0.8), L = useMjukt(lyf ? 1 : 0, 1.2), v = useVef({ a: '#c8564e', b: '#7a2430', tid: 2.2, hryf: 0.035, gljai: 0.45 }), inn = useVef({ a: '#eaa596', b: '#b8605c', tid: 2, hryf: 0.012, gljai: 0.7, tvihlida: true })
  const hringir = useRef<(THREE.Mesh | null)[]>([]), veggur = useRef<THREE.Mesh>(null), g = useMemo(() => { const B = Math.PI * 1.22, x = new THREE.TorusGeometry(1, 0.24, 16, 70, B), p = x.attributes.position
    // Vöðvafruman mjókkar til endanna eins og spóla.
    for (let i = 0; i < p.count; i++) { let a = Math.atan2(p.getY(i), p.getX(i)); if (a < -0.01) a += Math.PI * 2; const k = Math.pow(Math.max(0, Math.sin(Math.PI * Math.min(1, a / B))), 0.45), c = Math.cos(a), s = Math.sin(a); p.setXYZ(i, c + (p.getX(i) - c) * k, s + (p.getY(i) - s) * k, p.getZ(i) * k) }
    x.computeVertexNormals(); x.rotateZ(-B / 2); return x }, []), w = useMemo(() => new THREE.CylinderGeometry(1, 1, 15, 60, 40, true, Math.PI * 0.39, Math.PI * 1.22), [])
  useFrame(({ clock }) => { const t = clock.elapsedTime; hringir.current.forEach((m, i) => { if (m) { const k = r.current * (1 + 0.025 * Math.sin(t * 5.6 - i * 0.35)) + 0.28; m.scale.set(k, k, 1.9 - r.current * 0.6) } }); veggur.current?.scale.set(r.current, 1, r.current) })
  return <group position={[0.7, 0.1, 0]}>
    <mesh ref={veggur} geometry={w} material={inn} rotation={[0, 0, Math.PI / 2]} raycast={() => null} />
    {HR.map((x, i) => <mesh key={i} ref={(m) => { hringir.current[i] = m }} geometry={g} material={v} position={[x, 0, 0]} rotation={[0, Math.PI / 2, 0]} raycast={() => null} />)}
    <Agnir n={64} litur="#d02a32" ljos={0.12} f={(i, t, o) => { const u = (slembi(i) + t * (0.05 + 0.03 * slembi(i, 4))) % 1, a = slembi(i, 1) * 6.28, d = Math.sqrt(slembi(i, 2)) * (r.current - 0.3); o.position.set((u - 0.5) * 14.5, Math.sin(a) * d, Math.cos(a) * d * 0.8); o.rotation.set(t * 0.7 + i, i * 2, 0); o.scale.set(0.27, 0.11, 0.27) }}><sphereGeometry args={[1, 20, 14]} /></Agnir>
    <Agnir n={90} litur={agnir} ljos={0.85} r={0.085} f={(i, t, o) => {
      const s = i % 2 ? 1 : -1, u = (slembi(i) + t * 0.12) % 1, x = (slembi(i, 1) - 0.5) * 13, R = r.current + 0.28, y1 = s * R
      if (innan) {
        const x1 = (slembi(i, 1) - 0.5) * 14, k = mjuk(0, 0.6, u), laus = slembi(i, 6) < L.current * 0.96, hop = laus ? 0.82 - 0.35 * mjuk(0.6, 1, u) : 1.02
        o.position.set(x1 + u * 1.2, s * lerp(0.15 * r.current, r.current * hop, k), 0.5); o.scale.setScalar(Math.min(1, u * 8) * (1 - mjuk(0.86, 1, u))); return
      }
      if (slembi(i, 6) < L.current * 0.86) { o.position.set(x + 0.1 * Math.sin(t + i), s * (R + 0.75 + slembi(i, 2) * 0.9) + 0.1 * Math.cos(t * 1.3 + i), 0.5); return }
      o.position.set(x, lerp(s * (R + 1.7), y1, mjuk(0, 0.75, u)), 0.35); o.scale.setScalar(Math.min(1, u * 8) * (1 - mjuk(0.8, 1, u)))
    }} />
    {innan && <Agnir n={40} litur="#a79cf0" ljos={0.35} f={(i, _t, o) => { const s = i % 2 ? 1 : -1; o.position.set((slembi(i, 1) - 0.5) * 13, s * (r.current + 0.14), 0.42); o.rotation.set(0, 0, s > 0 ? Math.PI : 0) }}><coneGeometry args={[0.13, 0.26, 16, 1, true]} /></Agnir>}
    {lyf && <Agnir n={40} litur={lyfl} ljos={0.8} r={0.08} f={(i, t, o) => { const s = i % 2 ? 1 : -1, k = L.current; o.position.set((slembi(i, 1) - 0.5) * 13, s * lerp(0.3, r.current + (innan ? 0.02 : 0.5), k) + 0.04 * Math.sin(t * 2 + i), 0.55); o.scale.setScalar(Math.min(1, k * 1.5)) }} />}
    <Merki position={[-3.1, 2.95, 0.4]} texti={n[lyf ? 1 : 0]} flokkur="daufur" /><Merki position={[2.6, lyf ? 1.75 : 1.1, 0.3]} hlid={70} texti="Sléttur vöðvi" flokkur="lina" /><Merki position={[0.6, 0, 1]} texti={vidd[lyf ? 1 : 0]} flokkur={lyf ? 'fremst' : ''} />
  </group>
}
/* ---------- Blóðtappi í bláæð ---------- */
export const TR = 1.62, TX = 1.05
export const TKULA = (i: number, k: number) => { const a = slembi(i, k) * 6.283, y = slembi(i, k + 1), r = Math.sqrt(1 - y * y) * Math.sqrt(slembi(i, k + 2)); return new THREE.Vector3(Math.cos(a) * r, y * Math.cbrt(slembi(i, k + 3)), Math.sin(a) * r) }
/* ---------- Skella rifnar í slagæð og blóðflögur safnast að ---------- */
export const AEDX = 0.7, aedarlag = (r0: number, r1: number) => { const s = new THREE.Shape(), a0 = THREE.MathUtils.degToRad(222), a1 = THREE.MathUtils.degToRad(462); s.absarc(0, 0, r1, a0, a1, false); s.absarc(0, 0, r0, a1, a0, true); const q = new THREE.ExtrudeGeometry(s, { depth: 13, bevelEnabled: false, curveSegments: 70, steps: 40 }); q.translate(0, 0, -6.5); q.rotateY(Math.PI / 2); return q }
/** Slagæð opin að framan með þykku vöðvalagi. */
export function OpinSlagaed() {
  const geo = useMemo(() => [aedarlag(TR, TR + 0.1), aedarlag(TR + 0.1, TR + 0.62), aedarlag(TR + 0.62, TR + 0.8)], []), a = useVef({ a: '#e08a86', b: '#a8484c', tid: 2.6, hryf: 0.012, gljai: 0.7, tvihlida: true }), b = useVef({ a: '#b04a4e', b: '#6e2430', tid: 6, hryf: 0.03, gljai: 0.25, tvihlida: true }), c = useVef({ a: '#d8b08a', b: '#8a5e48', tid: 4, hryf: 0.03, gljai: 0.2, tvihlida: true })
  return <>{geo.map((g, i) => <mesh key={i} geometry={g} material={[a, b, c][i]} raycast={() => null} />)}</>
}
