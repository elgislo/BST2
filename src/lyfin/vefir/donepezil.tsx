import { useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../sena'
import { Blodrur, grein, type P3, Kjarni, lerp, Skurdur } from './sameiginlegt/grunnur'
import { FYRRI, SEINNI, Skel } from './sameiginlegt/taugaendi'

const ACH = '#7fe0c0', KOL = '#e8895a', ASE = '#9aa4c8', LYF = '#ffb454'

/* ---------- Taugamót þar sem ensím klippir asetýlkólín ---------- */
const HR = 0.2, VIDT = [-1.4, -0.7, 0, 0.7, 1.4], ENS = [-1.75, -1.05, -0.35, 0.35, 1.05, 1.75], LOKUD = [1, 4], FJ = 66
export function Asetylkolinmot({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.7), g = useNet('mark-donepezil')
  const en = useVef({ a: '#5a86c0', b: '#25406e', tid: 2.4, hryf: 0.03 }), eb = useVef({ a: '#4fae94', b: '#1e5c4e', tid: 3, hryf: 0.02, gljai: 0.5 }), ev = useVef({ a: '#c98a4a', b: '#6a3f1e', tid: 3, hryf: 0.02 })
  const w = (t: number) => (t * HR) % 1, heim = (i: number): P3 => i < 6 ? [-1.3 + i * 0.52, 0.85, -0.3 + 0.3 * slembi(i, 801)] : [(slembi(i, 802) - 0.5) * 2.2, 1.35 + slembi(i, 803) * 1, -0.5 + 0.4 * slembi(i, 804)]
  /** Hvenær sameind i er klippt. Með lyfi lenda sumar á lokuðu ensími og endast lengur. */
  const klippt = (i: number) => 0.52 + 0.1 * slembi(i, 805) + L.current * (0.12 + 0.24 * slembi(i, 806)), hvar = (i: number) => { const o = [0, 2, 3, 5]; return ENS[o[i % 4]] }
  const stadur = (i: number, u: number, t: number): P3 => { const h = heim(i % 6), v = VIDT[(i * 3 + (i % 6)) % 5] + (slembi(i, 807) - 0.5) * 0.5, k = klippt(i), a = mjuk(0.42, 0.5, u), b = mjuk(k - 0.07, k, u), x = lerp(lerp(h[0] + (slembi(i, 808) - 0.5) * 0.3, v, a), hvar(i), b), y = lerp(lerp(0.26, -0.36, a), -0.12, b); return [x + 0.05 * Math.sin(t * 6 + i), y + 0.05 * Math.sin(t * 5 + i * 2), 0.4 + 0.2 * slembi(i, 809)] }
  return <group position={sima ? [-0.1, 1.35, 0] : [0.55, 0.15, 0]} scale={sima ? 0.56 : 0.9}>
    <Skel pk={FYRRI} a="#6f9ac0" b="#2f4d74" /><Skel pk={SEINNI} a="#a884b8" b="#523468" /><Kjarni p={[-0.5, -2.05, -0.8]} r={0.62} />
    {ENS.map((x, i) => <group key={x} position={[x, -0.14, 0.02]}><mesh geometry={g.mark} material={en} rotation={[0, 0, i * 0.7]} scale={0.15} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#7fa6d8" rotation={[0, 0, i * 0.7]} scale={0.15} /></group>)}
    {VIDT.map((x) => <mesh key={x} position={[x, -0.66 - 0.05 * Math.abs(x), 0.2]} material={ev} raycast={() => null}><capsuleGeometry args={[0.12, 0.2, 12, 20]} /></mesh>)}
    {/* Lyfið situr í sumum ensímum og fleira flýtur um */}
    {lyf && <Agnir n={12} litur={LYF} ljos={0.6} f={(i, t, o) => { if (i < 2) { o.position.set(ENS[LOKUD[i]], -0.14 + 0.4 * (1 - L.current), 0.32); o.scale.setScalar(1.35 * L.current) } else { const u = (slembi(i, 810) + t * 0.07) % 1; o.position.set(lerp(3.4, 2.3, u) + 0.2 * Math.sin(t + i), -0.9 + slembi(i, 811) * 1.7 + 0.1 * Math.sin(t * 1.3 + i), 0.2); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5) * L.current) } o.rotation.set(t * 0.6 + i, i, 0) }}><octahedronGeometry args={[0.1, 0]} /></Agnir>}
    <Agnir n={36} litur="#fff3b0" ljos={1.4} f={(i, t, o) => { const k = w(t) / 0.26; if (k > 1.15) return false; const y = 5.6 - k * 4.2 + (slembi(i, 812) - 0.5) * 0.9; if (y < 1.4) return false; const a = slembi(i, 813) * 6.283, r = 0.3 * Math.sqrt(slembi(i, 814)); o.position.set(Math.cos(a) * r, y, Math.sin(a) * r * 0.6 + 0.1); o.scale.setScalar(0.6 * (1 - mjuk(0.9, 1.15, k))) }} />
    <Blodrur n={12} e={eb} f={(i, t, o) => { const h = heim(i), u = w(t), s = i < 6, k = s ? mjuk(0.28, 0.39, u) : 0; o.position.set(h[0] + 0.03 * Math.sin(t * 1.4 + i), lerp(h[1], 0.48, k) + 0.03 * Math.cos(t * 1.1 + i), h[2] + k * 0.2); o.scale.setScalar(Math.max(0.001, 0.66 * (s ? 1 - mjuk(0.39, 0.45, u) + mjuk(0.8, 0.97, u) : 1))) }} />
    {/* Asetýlkólín frá losun þar til það er klippt */}
    <Agnir n={FJ} litur={ACH} ljos={0.7} r={0.062} f={(i, t, o) => { const u = w(t); if (u < 0.41 || u > klippt(i)) return false; o.position.set(...stadur(i, u, t)); o.scale.setScalar(Math.min(1, (u - 0.41) * 30)) }} />
    {/* Kólín fer aftur upp í taugaendann, asetat flýtur burt */}
    <Agnir n={FJ} litur={KOL} ljos={0.45} r={0.042} f={(i, t, o) => { const u = w(t), k = (u - klippt(i)) / 0.16; if (k < 0 || k > 1) return false; const x = hvar(i); o.position.set(x + (slembi(i, 815) - 0.5) * 0.9 * k, lerp(-0.1, 0.42, k), 0.45); o.scale.setScalar(Math.min(1, (1 - k) * 4)) }} />
    <Agnir n={FJ} litur={ASE} ljos={0.4} r={0.036} f={(i, t, o) => { const u = w(t), k = (u - klippt(i)) / 0.18; if (k < 0 || k > 1) return false; const x = hvar(i); o.position.set(x + Math.sign(x) * k * (1.2 + slembi(i, 816)), -0.12 + (slembi(i, 817) - 0.5) * 0.7 * k, 0.45); o.scale.setScalar(Math.min(1, (1 - k) * 4)) }} />
    <Agnir n={42} litur="#fff3b0" ljos={1.4} f={(i, t, o) => { const u = w(t), k = (u - 0.56 - 0.1 * slembi(i, 818)) / 0.33; if (k < 0 || k > 1 || slembi(i, 819) > lerp(0.16, 0.85, L.current)) return false; const y = -1.1 - k * 4.6, a = slembi(i, 820) * 6.283, r = (y < -3.6 ? 0.34 : 0.34 + (y + 3.6) * 0.5) * Math.sqrt(slembi(i, 821)); o.position.set(Math.cos(a) * r, y, Math.sin(a) * r * 0.6 + 0.1); o.scale.setScalar(0.6 * Math.min(1, k * 8)) }} />
    <Merki position={[-0.55, 3.4, 0.2]} hlid={-60} texti="Asetýlkólíntaug" flokkur="lina daufur" />
    <Merki position={[-1.85, -0.05, 0.3]} hlid={sima ? -26 : -50} texti="Ensím" flokkur="lina" />
    {lyf && <Merki position={[1.1, -0.1, 0.4]} hlid={sima ? 62 : 110} texti="Upptekið ensím" flokkur="lina fremst" />}
    <Merki position={[1.6, -2.4, 0.4]} hlid={50} texti={lyf ? 'Sterkari boð' : 'Veik boð'} flokkur={lyf ? 'lina fremst' : 'lina'} />
  </group>
}

/* ---------- Þræðir sem hverfa úr heilaberkinum með árunum ---------- */
const XF = [-3.9, -1.3, 1.3, 3.8], TR = 12, HRING = 16, HN = 7
/** Þráður j: hvenær hann hverfur, frá 0 upp í 1. Þeir sem eru með tölu yfir 1 lifa. */
const hverfur = (j: number) => { const k = (j * 7) % TR; return k > 8 ? 1.3 : 0.08 + k * 0.095 }
export function Framvinda({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.8), T = useTimi(0), [stig, setStig] = useState(0), sidast = useRef(0), thr = useRef<(THREE.Group | null)[]>([])
  const ef = useVef({ a: '#b088c8', b: '#55357a', tid: 2.4, hryf: 0.025, gljai: 0.4 }), et = useVef({ a: '#5fae98', b: '#22594c', tid: 3, hryf: 0.02, gljai: 0.4 })
  const g = useMemo(() => {
    const pk = new THREE.CatmullRomCurve3(([[0, -0.72, 0], [0.3, -0.7, 0], [0.62, -0.5, 0], [0.6, -0.1, 0], [0.38, 0.4, 0], [0.2, 0.85, 0], [0.14, 1.2, 0]] as P3[]).map((q) => new THREE.Vector3(...q)))
    const ferlar = Array.from({ length: TR }, (_, j) => { const x = XF[j % 4] + [-0.95, 0.95, -1.35][Math.floor(j / 4)], z = [0.35, 0.3, -0.5][Math.floor(j / 4)]; return new THREE.CatmullRomCurve3([[x * 0.35, -6.5, -0.6], [x * 0.7, -3.9, -0.3], [x, -2.4, z], [x + 0.16, -1, z], [x - 0.14, 0.4, z], [x + 0.12, 1.7, z], [x, 2.7 + slembi(j, 822) * 0.5, z]].map((q) => new THREE.Vector3(...(q as P3)))) })
    return {
      bolur: new THREE.LatheGeometry(pk.getPoints(50).map((q) => new THREE.Vector2(Math.max(0, q.x), q.y)), 48), ferlar, thraedir: ferlar.map((c) => new THREE.TubeGeometry(c, 90, 0.045, 12)),
      hnutar: ferlar.map((c) => Array.from({ length: HN }, (_, k) => c.getPointAt(0.42 + (k / (HN - 1)) * 0.57))),
      greinar: [grein([[0, 1, 0], [0.05, 2, 0], [-0.04, 3.2, 0], [0.05, 5, 0]], 0.17, 0.08), grein([[0.02, 2.2, 0], [0.35, 2.7, 0.1], [0.6, 3.4, 0.1]], 0.08, 0.03), grein([[0, 1.7, 0], [-0.35, 2.1, 0.1], [-0.6, 2.8, 0]], 0.08, 0.03), grein([[0.4, -0.45, 0.1], [0.8, -0.8, 0.2], [1.05, -1.4, 0.2]], 0.13, 0.03), grein([[-0.4, -0.45, 0.1], [-0.8, -0.85, 0.15], [-1, -1.5, 0.1]], 0.13, 0.03), grein([[0, -0.6, 0], [0.04, -1.6, 0], [-0.05, -3, 0], [0, -6, -0.2]], 0.11, 0.06)],
    }
  }, [])
  const aldur = () => mjuk(0.12, 0.85, (T.current % HRING) / HRING), lif = (j: number) => 1 - mjuk(hverfur(j) - 0.08, hverfur(j) + 0.08, aldur()), magn = () => { let s = 0; for (let j = 0; j < TR; j++) s += lif(j); return (s / TR) * lerp(0.55, 1, L.current) }
  useFrame(() => {
    thr.current.forEach((q, j) => { if (!q) return; const v = lif(j); q.visible = v > 0.02; q.children.forEach((b, k) => { if (k) b.scale.setScalar(Math.max(0.001, mjuk(0, 0.12, v - ((k - 1) / HN) * 0.88))); else (b as THREE.Mesh).geometry.setDrawRange(0, Math.ceil(90 * (0.36 + 0.64 * v)) * 72) }) })
    ef.emissive.set('#c890ff'); ef.emissiveIntensity = 0.42 * magn()
    const a = aldur(), n = a < 0.25 ? 0 : a < 0.8 ? 1 : 2; if (n !== sidast.current) { sidast.current = n; setStig(n) }
  })
  return <group position={sima ? [0, 1.45, 0] : [0.7, 0.1, 0]} scale={sima ? 0.52 : 0.84}>
    {XF.map((x, i) => <group key={x} position={[x, -0.2 + (i % 2) * 0.5, 0]} rotation={[0, i * 1.3, 0]}><mesh geometry={g.bolur} material={ef} raycast={() => null} />{g.greinar.map((q, k) => <mesh key={k} geometry={q} material={ef} raycast={() => null} />)}</group>)}
    {g.thraedir.map((q, j) => <group key={j} ref={(b) => { thr.current[j] = b }}><mesh geometry={q} material={et} raycast={() => null} />{g.hnutar[j].map((p, k) => <mesh key={k} position={p} material={et} raycast={() => null}><sphereGeometry args={[0.12, 24, 18]} /></mesh>)}</group>)}
    <Agnir n={TR * HN * 6} litur={ACH} ljos={0.75} r={0.045} f={(i, t, o) => { const j = i % TR, k = Math.floor(i / TR) % HN; if (lif(j) < 0.5 || slembi(i, 823) > lerp(0.5, 1, L.current)) return false; const p = g.hnutar[j][k], u = (slembi(i, 824) + t * lerp(0.42, 0.24, L.current)) % 1, a = slembi(i, 825) * 6.283, r = 0.12 + u * lerp(0.35, 0.75, L.current); o.position.set(p.x + Math.cos(a) * r, p.y + Math.sin(a) * r, p.z + 0.15); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 4)) }} />
    <Merki position={[0, 3.1, 0.4]} texti={['Snemma í sjúkdómnum', 'Þráðum fækkar', 'Fáir þræðir eftir'][stig]} flokkur="fremst" />
    <Merki position={[1.4, sima ? -1.2 : -0.9, 0.7]} texti="Fruma í heilaberki" flokkur="daufur" />
    <Merki position={[-1.9, -3.1, 0.2]} texti="Þræðir frá grunnkjarna" flokkur="daufur" />
  </group>
}

/** Lögun ferilsins: lyfið færir línuna upp en hún hallar eins. */
export function Ferill() {
  const X = (v: number) => 14 + v * 312, Y = (v: number) => 98 - v * 84, a = (v: number) => 0.8 - 0.62 * v, m = (v: number) => a(v) + 0.17 * mjuk(0, 0.14, v), N = 80
  const d = (f: (v: number) => number) => Array.from({ length: N + 1 }, (_, i) => `${i ? 'L' : 'M'}${X(i / N).toFixed(1)} ${Y(f(i / N)).toFixed(1)}`).join('')
  return <svg viewBox="0 0 340 122" className="ferilgraf" role="img" aria-label="Færni minnkar með tímanum. Með lyfinu er línan aðeins hærri en hallar jafn mikið niður.">
    <path className="as" d="M14 10V98H328" /><path d={d(a)} fill="none" stroke="#a9b4d8" strokeWidth="3" /><path d={d(m)} fill="none" stroke={LYF} strokeWidth="3" />
    <text x={X(0.42)} y={Y(0.8)} style={{ fill: LYF }}>Með lyfi</text><text x={X(0.3)} y={Y(0.38)} textAnchor="end" style={{ fill: '#a9b4d8' }}>Án lyfs</text>
    <text x={20} y={14}>Færni</text><text x={X(1)} y={116} textAnchor="end">Tími</text>
  </svg>
}
