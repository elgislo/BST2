import { useMemo, type RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Hluti, ror } from '../lifur/efni'
import { useVef } from '../sjukdomar/Senur'
import { Eintok } from '../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import type { Vefjagerd } from '../svid/vefur'

/** Botnlanginn skorinn þvert. Hvert lag er hringur og þau innri standa framar, svo öll sjáist. */
export type Lag = 'slim' | 'eitill' | 'vodvi' | 'himna' | 'hengi'
const TAU = Math.PI * 2
/** Holrúmið er stjörnulaga því slímhúðin leggst í fellingar. */
export const hol = (h: number) => 0.42 + 0.09 * Math.sin(3 * h + 0.6) + 0.045 * Math.sin(5 * h + 2) + 0.02 * Math.sin(9 * h)
const slim = (h: number) => 0.98 + 0.05 * Math.sin(3 * h + 0.6) + 0.02 * Math.sin(7 * h), eit = (h: number) => 1.78 + 0.03 * Math.sin(4 * h), hrv = (h: number) => 2.08 + 0.025 * Math.sin(3 * h + 1), lav = (h: number) => 2.32 + 0.03 * Math.sin(3 * h + 1), him = (h: number) => 2.4 + 0.035 * Math.sin(3 * h + 1)
const Z = { slim: 0.62, eitill: 0.42, hring: 0.24, lang: 0.1, himna: 0 }, BAK = -1.7
/** Hringur með framhlið og bæði borðin. */
function hringur(inn: (h: number) => number, ut: (h: number) => number, z: number, bumba = 0.04) {
  const n = 180, prof: [number, number][] = [[0, BAK], [0, z - 0.05], [0.04, z - 0.012], [0.12, z + bumba * 0.6], [0.5, z + bumba], [0.88, z + bumba * 0.6], [0.96, z - 0.012], [1, z - 0.05], [1, BAK]], m = prof.length, P: number[] = [], I: number[] = []
  for (let i = 0; i <= n; i++) { const h = (i / n) * TAU, a = inn(h), b = ut(h); for (const [u, w] of prof) { const r = a + (b - a) * u; P.push(Math.cos(h) * r, Math.sin(h) * r, w) } }
  for (let i = 0; i < n; i++) for (let j = 0; j < m - 1; j++) { const a = i * m + j, c = a + m; I.push(a, a + 1, c, a + 1, c + 1, c) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals()
  const q = g.attributes.normal, d = P[2 + 3 * 4] && q.getZ(4) < 0; if (d) { for (let i = 0; i < I.length; i += 3) { const x = I[i]; I[i] = I[i + 1]; I[i + 1] = x } g.setIndex(I); g.computeVertexNormals() }
  // Saumurinn þar sem hringurinn lokast
  const N = g.attributes.normal; for (let j = 0; j < m; j++) { const a = j, b = n * m + j, v = new THREE.Vector3(N.getX(a) + N.getX(b), N.getY(a) + N.getY(b), N.getZ(a) + N.getZ(b)).normalize(); N.setXYZ(a, v.x, v.y, v.z); N.setXYZ(b, v.x, v.y, v.z) }
  return g
}
export const GERDIR: Record<string, Vefjagerd> = {
  slim: { a: '#ee9a8c', b: '#c05e5c', tid: 5, hryf: 0.03, gljai: 0.9 }, eitill: { a: '#b7a2d8', b: '#8468b4', tid: 5, hryf: 0.03, gljai: 0.5 }, hring: { a: '#c2504e', b: '#86282e', tid: 4, hryf: 0.03, gljai: 0.5 }, lang: { a: '#a83c42', b: '#6c1e26', tid: 7, hryf: 0.04, gljai: 0.4 }, himna: { a: '#f0dccb', b: '#cda98e', tid: 3, hryf: 0.01, gljai: 1 }, hengi: { a: '#f2cd7c', b: '#cc9440', tid: 3, hryf: 0.05, gljai: 0.7 },
}
/** Kímstöðvarnar raðast í hring um holið. */
export const NK = 9
export const kim = (i: number): [number, number, number] => { const h = ((i + 0.5) / NK) * TAU + 0.12 * Math.sin(i * 2.3), r = 1.36 + 0.04 * Math.sin(i * 5); return [Math.cos(h) * r, Math.sin(h) * r, Z.eitill] }
/** Hve margar kímstöðvar sjást og hve stórar þær eru. */
export interface Eitlar { n: number; k: number }
export function Thversnid({ valid, onVelja, eitlar, birta }: { valid?: Lag; onVelja?: (l: Lag) => void; eitlar: RefObject<Eitlar>; birta?: (l: Lag) => number }) {
  const g = useMemo(() => {
    const fita = new THREE.SphereGeometry(1, 60, 44), p = fita.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const s = 1 + 0.07 * Math.sin(v.x * 7 + v.y * 5) * Math.sin(v.y * 8 + v.z * 6) + 0.04 * Math.sin(v.z * 13 + v.x * 11); p.setXYZ(i, v.x * s, v.y * s, v.z * s) } fita.computeVertexNormals()
    return { slim: hringur(hol, slim, Z.slim, 0.05), eitill: hringur(slim, eit, Z.eitill), hring: hringur(eit, hrv, Z.hring, 0.03), lang: hringur(hrv, lav, Z.lang, 0.02), himna: hringur(lav, him, Z.himna, 0.015), fita, kula: new THREE.SphereGeometry(1, 22, 16), kirtill: new THREE.CapsuleGeometry(0.042, 0.3, 8, 14),
      thraedir: [1.84, 1.9, 1.96, 2.02].map((r, i) => ror(Array.from({ length: 41 }, (_, j) => { const h = (j / 40) * TAU; return [Math.cos(h) * (r + 0.02 * Math.sin(3 * h + 1)), Math.sin(h) * (r + 0.02 * Math.sin(3 * h + 1)), Z.hring + 0.022 + 0.008 * Math.sin(h * 9 + i * 2)] as [number, number, number] }), 0.02, 220, 8)),
      slag: ror([[2.9, -2.7, 0.2], [2.7, -2.45, -0.3], [2.6, -2.3, -1.6]], 0.13, 40, 18), blaa: ror([[3.25, -2.3, 0.2], [3.1, -2.1, -0.3], [3, -1.95, -1.6]], 0.17, 40, 18) }
  }, [])
  const kjarni = useVef({ a: '#6c4aa6', b: '#40247a', tid: 6, hryf: 0.02 }), ljos = useVef({ a: '#d8c6f2', b: '#a68cd4', tid: 7, hryf: 0.03, gljai: 0.7 }), rauf = useVef({ a: '#c8686c', b: '#8c3a40', tid: 5, hryf: 0.02, gljai: 0.9 }), bikar = useVef({ a: '#bfe6e4', b: '#78b4bc', tid: 5, hryf: 0.01, gljai: 1 }), thr = useVef({ a: '#dc7470', b: '#a03c40', tid: 6, hryf: 0.02, gljai: 0.7 }), end = useVef({ a: '#d06466', b: '#8c3036', tid: 6, hryf: 0.02, gljai: 0.6 }), rautt = useVef({ a: '#d0303a', b: '#7c1420', tid: 5, hryf: 0.01, gljai: 0.9 }), blatt = useVef({ a: '#5468b8', b: '#2a3878', tid: 5, hryf: 0.01, gljai: 0.9 })
  useFrame(({ clock }) => { ljos.emissive.set('#b89cf0'); ljos.emissiveIntensity = (valid === 'eitill' ? 0.28 : 0.08) + 0.05 * Math.sin(clock.elapsedTime * 2) })
  const b = (l: Lag) => birta?.(l) ?? 1, H = (l: Lag, geo: THREE.BufferGeometry, gerd: string) => <Hluti geo={geo} gerd={GERDIR[gerd]} valid={valid === l} birta={b(l)} onVelja={onVelja && (() => onVelja(l))} />
  const x = (i: number) => { const s = slembi(i, 60) * TAU, r = 1.04 + 0.7 * Math.sqrt(slembi(i, 61)); return [Math.cos(s) * r, Math.sin(s) * r] as const }
  return <group>
    {H('slim', g.slim, 'slim')}{H('eitill', g.eitill, 'eitill')}{H('vodvi', g.hring, 'hring')}{H('vodvi', g.lang, 'lang')}{H('himna', g.himna, 'himna')}
    <group position={[2.55, -2, -0.85]} rotation={[0, 0, 0.75]} scale={[1.05, 1.35, 0.82]}>{H('hengi', g.fita, 'hengi')}</group>
    <mesh geometry={g.slag} material={rautt} raycast={() => null} /><mesh geometry={g.blaa} material={blatt} raycast={() => null} />
    {/* Kirtlar í slímhúðinni og slímfrumur við þá */}
    <Eintok kyrr n={30} geo={g.kirtill} efni={rauf} f={(i, o) => { const h = (i / 30) * TAU, r = (hol(h) + slim(h)) / 2 + 0.02; o.position.set(Math.cos(h) * r, Math.sin(h) * r, Z.slim + 0.035); o.rotation.z = h - Math.PI / 2; o.scale.setScalar(0.9 + 0.2 * slembi(i, 1)) }} />
    <Eintok kyrr n={150} geo={g.kula} efni={bikar} f={(i, o) => { const j = i % 5, h = (Math.floor(i / 5) / 30) * TAU, k = j / 4, r = hol(h) + 0.09 + (slim(h) - hol(h) - 0.17) * k, w = (j % 2 ? 1 : -1) * 0.062; o.position.set(Math.cos(h) * r - Math.sin(h) * w, Math.sin(h) * r + Math.cos(h) * w, Z.slim + 0.052); o.scale.setScalar(0.025 + 0.01 * slembi(i, 2)) }} />
    {/* Eitilvefurinn: eitilfrumur og ljósar kímstöðvar */}
    <Eintok n={1500} geo={g.kula} efni={kjarni} f={(i, o) => { const e = eitlar.current!, [a, c] = x(i); if (slembi(i, 62) > 0.25 + 0.75 * e.k) return false; o.position.set(a, c, Z.eitill + 0.04 + 0.02 * slembi(i, 63)); o.scale.setScalar(0.021 + 0.008 * slembi(i, 64)) }} />
    <Eintok n={NK} geo={g.kula} efni={ljos} f={(i, o, t) => { const e = eitlar.current!, s = mjuk(0, 1, e.n - ((i * 4) % NK)); if (s < 0.02) return false; o.position.set(...kim(i)); const r = s * (0.13 + 0.09 * e.k) * (1 + 0.02 * Math.sin(t * 1.4 + i)); o.scale.set(r, r * 1.05, r * 0.75) }} />
    <Eintok n={NK * 26} geo={g.kula} efni={kjarni} f={(i, o) => { const e = eitlar.current!, j = i % NK, s = mjuk(0, 1, e.n - ((j * 4) % NK)); if (s < 0.05) return false; const [a, c, z] = kim(j), h = (Math.floor(i / NK) / 26) * TAU, r = s * (0.165 + 0.1 * e.k + 0.02 * slembi(i, 65)); o.position.set(a + Math.cos(h) * r, c + Math.sin(h) * r, z + 0.065); o.scale.setScalar(0.03) }} />
    {/* Hringvöðvinn liggur utan um og langvöðvinn sést skorinn þvert */}
    {g.thraedir.map((q, i) => <mesh key={i} geometry={q} material={thr} raycast={() => null} />)}
    <Eintok kyrr n={210} geo={g.kula} efni={end} f={(i, o) => { const r = i % 2, h = (Math.floor(i / 2) / 105) * TAU + r * 0.03, a = hrv(h) + 0.07 + r * 0.1; o.position.set(Math.cos(h) * a, Math.sin(h) * a, Z.lang + 0.012); o.scale.set(0.043, 0.043, 0.028) }} />
    {/* Slím og bakteríur í holinu */}
    <Agnir n={44} litur="#9fdcd6" ljos={0.12} gegn={0.7} f={(i, t, o) => { const h = slembi(i, 3) * TAU + 0.06 * Math.sin(t * 0.5 + i), r = (hol(h) - 0.08) * Math.sqrt(slembi(i, 4)); o.position.set(Math.cos(h) * r, Math.sin(h) * r, BAK * 0.6 + ((slembi(i, 5) + t * 0.05) % 1) * 1.6); o.scale.setScalar(0.03 + 0.05 * slembi(i, 6)) }}><sphereGeometry args={[1, 16, 12]} /></Agnir>
  </group>
}
