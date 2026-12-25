import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { Mott, Rammi, S, slanga, type P3 } from '../Rammi'
import { Hnodri, Hreinsun, LungurOgNyru, MOTEFNI, RAUTT, Siuveggur } from '../Sia'

export const Liffaerin = ({ v }: Senueigindi) => <LungurOgNyru lungu={v ? 1 : 0} nyru={v ? 0 : 1} lykill={v} my={v ? 2.6 : 1.1} merki={v ? 'Lungun' : 'Nýrun'} />
export const Arasin = ({ v }: Senueigindi) => <Siuveggur a={[{ mot: 1 }, { mot: 1, hvit: 1 }, { mot: 1, hvit: 1, rof: 1, lek: 0.5 }][v]} lykill={v} merki={['Mótefni setjast á grunnhimnuna', 'Hvít blóðkorn koma', 'Himnan rofnar'][v]} />
export const Hnodrinn = ({ v }: Senueigindi) => <Hnodri a={[{}, { raud: 1, lek: 0.5 }, { raud: 0.5, lek: 0.3, mani: 1 }][v]} lykill={v} merki={['Heill hnoðri', 'Blóð í þvaginu', 'Hálfmáni þrengir að hnoðranum'][v]} />

/* ---------- Lungnablöðrur ---------- */
const BL: P3[] = [[0, 1.15, 0], [-1.15, 0.45, 0.1], [1.15, 0.45, 0], [-0.68, -0.8, 0], [0.7, -0.8, 0.1], [0, 0.05, -0.8]], GR = slanga([[0, 3.2, -0.2], [0.05, 2.4, -0.2], [0, 1.6, -0.2]], 0.3, 30)
const NET = BL.flatMap((p, i) => [0, 1, 2].map((k) => { const e = new THREE.Euler(k * 1.05 + i, k * 0.9 + i * 0.6, 0), q: P3[] = Array.from({ length: 25 }, (_, j) => { const a = (j / 24) * 6.2832, v = new THREE.Vector3(Math.cos(a), Math.sin(a), 0.16 * Math.sin(a * 4)).multiplyScalar(0.8).applyEuler(e); return [p[0] + v.x, p[1] + v.y, p[2] + v.z] }); return slanga(q, 0.055, 60) }))
export function Lungun({ v }: Senueigindi) {
  const k = useMjukt(v === 1 ? 1 : 0, 0.7), rk = useMjukt(v === 2 ? 1 : 0, 1), g = useNet('blodfrumur'), ref = useRef<THREE.Group>(null), hr = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#c09098', transparent: true, opacity: 0.2, depthWrite: false, roughness: 0.4 }), [])
  useFrame(({ clock }) => { ref.current?.scale.setScalar(1 + (0.05 - 0.035 * k.current) * Math.sin(clock.elapsedTime * 1.5)) })
  return <Rammi y={0.05} snu={[0.1, -0.2, 0]} s={1.02}><group ref={ref}>
    {BL.map((p, i) => <mesh key={i} position={p} material={hr} renderOrder={4} raycast={() => null}><sphereGeometry args={[0.8, 48, 36]} /></mesh>)}{NET.map((q, i) => <mesh key={i} geometry={q} raycast={() => null}><Mott c="#a83c48" /></mesh>)}<mesh geometry={GR} renderOrder={4} raycast={() => null}><meshPhysicalMaterial color="#c09098" transparent opacity={0.3} depthWrite={false} side={THREE.DoubleSide} /></mesh>
    <Agnir n={130} litur={RAUTT} ljos={0.12} f={(i, t, o) => { const s = S(k.current, slembi(i, 101) * 0.6, slembi(i, 101) * 0.6 + 0.35); if (s < 0.03) return false; const p = BL[i % 6], w = slembi(i, 102) * 6.283, r = 0.6 * Math.sqrt(slembi(i, 103)), y = -0.55 + slembi(i, 104) * 0.75, m = Math.sqrt(Math.max(0.05, 0.42 - y * y)); o.position.set(p[0] + Math.cos(w) * Math.min(r, m), p[1] + y + 0.02 * Math.sin(t + i), p[2] + Math.sin(w) * Math.min(r, m)); o.rotation.set(i, i * 2, t * 0.2); o.scale.setScalar(0.13 * s) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    <Agnir n={60} litur="#8a8a92" ljos={0.05} gegn={0.8} r={0.07} f={(i, t, o) => { if (slembi(i, 105) > rk.current) return false; const u = (slembi(i, 106) + t * 0.12) % 1, p = BL[i % 6], q = S(u, 0.35, 0.9); o.position.set(0.18 * Math.sin(i) * (1 - q) + (p[0] + 0.5 * Math.sin(i * 2)) * q, 3.3 - 1.7 * Math.min(1, u / 0.35) + (p[1] - 1.6 + 0.4 * Math.cos(i * 3)) * q, -0.15 * (1 - q) + (p[2] + 0.4) * q); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6) * (0.6 + 0.8 * slembi(i, 107))) }}><dodecahedronGeometry args={[0.07, 0]} /></Agnir>
  </group><Merki key={v} position={[0, -2.3, 0]} texti={['Loft í lungnablöðrunum', 'Blóð lekur inn í blöðrurnar', 'Reykur ertir lungun'][v]} flokkur="fremst" /></Rammi>
}

/** Plasmafruma sem framleiðir mótefni. Lyfin draga úr framleiðslunni. */
function Framleidsla({ lykill }: { lykill: number }) {
  const k = useMjukt(0, 0.35), byrjun = useRef(true), g = useRef<THREE.Group>(null)
  if (byrjun.current) { k.current = 1; byrjun.current = false }
  useFrame(({ clock }) => { g.current?.scale.setScalar(0.86 + 0.14 * k.current + 0.015 * k.current * Math.sin(clock.elapsedTime * 3)) })
  return <Rammi y={0.35}><group ref={g}><mesh renderOrder={4} scale={[1.25, 1.05, 1]} raycast={() => null}><sphereGeometry args={[1, 56, 40]} /><meshPhysicalMaterial color="#7a88c8" transparent opacity={0.4} depthWrite={false} roughness={0.5} /></mesh><mesh position={[0.4, 0.1, 0]} raycast={() => null}><sphereGeometry args={[0.52, 40, 30]} /><Mott c="#5a4090" /></mesh></group>
    {[0, 1, 2].map((d) => <Agnir key={d} n={34} litur={MOTEFNI} ljos={0.22} f={(i, t, o) => { if (slembi(i, 111) > 0.1 + 0.9 * k.current) return false; const u = (slembi(i, 112) + t * 0.12) % 1, w = i * 2.4, r = 1.1 + u * 2.1, x = Math.cos(w) * r * 1.15, y = Math.sin(w) * r * 0.8, a = w * 2, s = Math.min(1, u * 7, (1 - u) * 5), e = d === 0 ? 0 : d === 1 ? 0.6 : -0.6; o.scale.setScalar(s); const dx = d === 0 ? 0 : -Math.sin(e) * 0.13, dy = d === 0 ? -0.13 : 0.1; o.position.set(x + dx * Math.cos(a) - dy * Math.sin(a), y + dx * Math.sin(a) + dy * Math.cos(a), 0.5 * Math.sin(i)); o.rotation.z = a + e }}><capsuleGeometry args={[0.042, d ? 0.17 : 0.2, 6, 10]} /></Agnir>)}
    <Merki key={lykill} position={[0, -2.6, 0]} texti="Færri mótefni verða til" flokkur="fremst" /></Rammi>
}
export const Medferdin = ({ v }: Senueigindi) => v === 1 ? <Framleidsla lykill={v} /> : v ? <Hreinsun litur="#7ab88a" efni="Úrgangsefni" lykill={v} merki="Vélin vinnur verk nýrnanna" /> : <Hreinsun litur={MOTEFNI} efni="Mótefni" lykill={v} merki="Mótefnin eru tekin úr blóðinu" />
export const Fjoldinn = (_: Senueigindi) => <Punktar n={1000} b={40} lit={1} c="#b8a0f0" merki="Um 1 af milljón á ári" />
