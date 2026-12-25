import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { Sulur } from '../Erfdamerking'
import { Mott, Rammi, Rit, S, slanga, type P3 } from '../Rammi'

const BOD = '#f0c050', AUKA = '#e0558a', LEIDSLA = '#6a78a8'
const bolur = (x: number, m: number, b: number) => Math.exp(-(((x - m) / b) ** 2))

/* ---------- Brautirnar í hjartanu, í hnitum líkansins ---------- */
const V = (p: P3[]) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)))
const SA: P3 = [-0.36, 0.42, 0.14], AV: P3 = [-0.08, -0.02, 0.1], UPPI: P3 = [0.36, 0.12, 0.05], NIDRI: P3 = [0.49, -0.13, 0.12]
const LEID = {
  gatt: [SA, [-0.3, 0.22, 0.2], [-0.18, 0.08, 0.18], AV] as P3[],
  yfir: [SA, [-0.16, 0.42, 0.12], [0.12, 0.36, 0.04], [0.29, 0.24, 0.02], UPPI] as P3[],
  auka: [UPPI, [0.45, 0, 0.09], NIDRI] as P3[],
  vinstri: [AV, [0.02, -0.14, 0.14], [0.17, -0.32, 0.24], [0.37, -0.47, 0.3], [0.5, -0.36, 0.26], [0.52, -0.22, 0.18], NIDRI] as P3[],
  haegri: [AV, [-0.01, -0.16, 0.18], [0.04, -0.32, 0.34], [0.12, -0.44, 0.4], [-0.08, -0.38, 0.42], [-0.22, -0.22, 0.38]] as P3[],
  ut: [NIDRI, [0.52, -0.22, 0.18], [0.5, -0.36, 0.26], [0.37, -0.47, 0.3], [0.17, -0.4, 0.34]] as P3[],
  til: [UPPI, [0.24, 0.2, 0.06], [0.06, 0.12, 0.1], AV] as P3[],
}
const F = Object.fromEntries(Object.entries(LEID).map(([k, p]) => [k, V(p)])) as Record<keyof typeof LEID, THREE.CatmullRomCurve3>
const PIPUR = { gatt: slanga(LEID.gatt, 0.011), vinstri: slanga(LEID.vinstri, 0.013), haegri: slanga(LEID.haegri, 0.013), auka: slanga(LEID.auka, 0.022) }

/** Boð með hala. u() er staður fremsta punktsins, utan 0 til 1 sést ekkert nema halinn. */
function Bodid({ c, u, litur = BOD, r = 0.034, n = 14, bil = 0.022, ofugt = false }: { c: THREE.CatmullRomCurve3; u: () => number; litur?: string; r?: number; n?: number; bil?: number; ofugt?: boolean }) {
  return <Agnir n={n} litur={litur} ljos={0.45} r={r} f={(i, _t, o) => { const w = u() - i * bil; if (w < 0 || w > 1) return false; c.getPoint(ofugt ? 1 - w : w, o.position); o.scale.setScalar(1 - 0.8 * (i / n)) }} />
}
/** Gegnsætt hjarta sem slær. dr skilar samdrætti slegla og gátta. */
const VEGGIR: [string, string, number][] = [['sleglaveggur', '#c0555a', 0.2], ['vgattveggur', '#c46a64', 0.2], ['hgattveggur', '#b8605a', 0.2], ['osaed', '#d0605a', 0.16], ['lungnastofn', '#5a78c8', 0.14], ['efriholaed', '#5570c0', 0.16], ['nedriholaed', '#5570c0', 0.16]]
function Glerhjarta({ dr, children, auka = '#e0558a', y = 0.75, s = 2.7 }: { dr: () => [number, number]; children?: React.ReactNode; auka?: string | null; y?: number; s?: number }) {
  const g = useNet('hjarta'), m = useRef<(THREE.Mesh | null)[]>([])
  useFrame(() => { const [sl, ga] = dr(); m.current.forEach((o, i) => { if (!o) return; const n = VEGGIR[i][0], k = n === 'sleglaveggur' ? sl : /gatt/.test(n) ? ga : 0; o.scale.set(1 - k, 1 - k * 0.8, 1 - k) }) })
  return <group scale={s} position={[0, y, 0]} rotation={[0.06, -0.1, 0]}>
    {VEGGIR.map(([n, c, o], i) => <mesh key={n} ref={(e) => { m.current[i] = e }} geometry={g[n]} renderOrder={6} raycast={() => null}><meshPhysicalMaterial color={c} transparent opacity={o} depthWrite={false} roughness={0.5} envMapIntensity={0.3} /></mesh>)}
    {(['gatt', 'vinstri', 'haegri'] as const).map((k) => <mesh key={k} geometry={PIPUR[k]} raycast={() => null}><Mott c={LEIDSLA} /></mesh>)}
    {auka && <mesh geometry={PIPUR.auka} raycast={() => null}><Mott c={auka} /></mesh>}
    {([[SA, 0.05, '#c89a3a'], [AV, 0.048, '#4aa0a0']] as [P3, number, string][]).map(([p, r, c]) => <mesh key={c} position={p} raycast={() => null}><sphereGeometry args={[r, 28, 20]} /><Mott c={c} /></mesh>)}
    {children}
  </group>
}

/* ---------- Aukaleiðin og línuritið ---------- */
const T = 2.6
/** Hraði er teygður svo leiðin sjáist: gátt 0 til 0,5, bið í AV-hnút, sleglar frá 0,95. */
export function Brautin({ v }: Senueigindi) {
  const t = useRef(0), q = () => t.current % T
  useFrame((_, dt) => { t.current += Math.min(dt, 0.05) })
  const dr = (): [number, number] => { const u = q(), a = v ? 0.62 : 0.98; return [0.1 * (S(u, a, a + 0.35) - S(u, a + 0.6, a + 1)), 0.07 * (S(u, 0.1, 0.35) - S(u, 0.55, 0.85))] }
  return <Rammi snu={[0, 0, 0]} y={0.05}>
    <Glerhjarta dr={dr} auka={v ? AUKA : null}>
      <Bodid c={F.gatt} u={() => q() / 0.5} /><Bodid c={F.yfir} u={() => q() / 0.5} />
      <Bodid c={F.vinstri} u={() => (q() - 0.95) / 0.5} /><Bodid c={F.haegri} u={() => (q() - 0.95) / 0.5} />
      {v === 1 && <><Bodid c={F.auka} u={() => (q() - 0.48) / 0.14} litur={AUKA} r={0.042} bil={0.05} /><Bodid c={F.ut} u={() => (q() - 0.62) / 0.75} litur={AUKA} /></>}
      <Agnir n={1} litur="#5ac8c0" ljos={0.4} r={0.07} f={(_i, _t, o) => { const k = S(q(), 0.48, 0.55) * (1 - S(q(), 0.9, 1)); if (k < 0.03) return false; o.position.set(...AV); o.scale.setScalar(0.7 + 0.5 * k) }} />
    </Glerhjarta>
    <Merki position={[-1.9, 1.95, 0.4]} texti="Sínushnútur" flokkur="daufur" /><Merki position={[-1.55, 0.35, 0.5]} texti="AV-hnútur" flokkur="daufur" />{v === 1 && <Merki position={[2.35, 0.95, 0.4]} texti="Accessory pathway" flokkur="daufur" />}
    <Merki key={v} position={[0, -2.55, 0.6]} texti={v ? 'Boðið kemst fram hjá AV-hnútnum' : 'Boðið bíður í AV-hnútnum'} flokkur="fremst" />
  </Rammi>
}

/* Línurit. P-bylgja við 0,06, QRS við 0,2 og í WPW byrjar það með aflíðandi delta-bylgju. */
const venjulegt = (q: number) => 0.13 * bolur(q, 0.06, 0.03) - 0.08 * bolur(q, 0.185, 0.011) + 0.95 * bolur(q, 0.212, 0.014) - 0.2 * bolur(q, 0.245, 0.013) + 0.24 * bolur(q, 0.5, 0.055)
const delta = (q: number) => 0.13 * bolur(q, 0.06, 0.03) + 0.34 * S(q, 0.115, 0.19) * (1 - S(q, 0.2, 0.25)) + 0.72 * bolur(q, 0.215, 0.022) - 0.14 * bolur(q, 0.265, 0.018) - 0.14 * bolur(q, 0.5, 0.06)
const HR = 1.05, mod = (x: number, m: number) => ((x % m) + m) % m
export function Linuritid({ v }: Senueigindi) {
  const t0 = useTimi(v), gra = useMemo(() => new THREE.Color('#8a7a90'), []), app = useMemo(() => new THREE.Color(v ? AUKA : '#5ac0b8'), [v]), f = v ? delta : venjulegt
  /* Tveir taktar í stórri mynd */
  return <Rammi snu={[0.02, -0.08, 0]} y={0.3}>
    <group scale={[1, 2.6, 1.4]} position={[0, -0.6, 0]}><Rit b={6.8} hradi={3.4} nu={() => t0.current + 40} y={(x) => f(mod(x, HR))} lita={(x, c) => { const q = mod(x, HR); c.copy(v ? (q > 0.11 && q < 0.2 ? app : gra) : q > 0.09 && q < 0.18 ? app : gra) }} /></group>
    <Merki key={v} position={[0, -2.5, 0]} texti={v ? 'Delta-bylgja: sleglarnir byrja of snemma' : 'Stutt bið milli P og QRS'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Hringrásin ---------- */
const HRING = 1.5, hradur = (q: number) => 0.8 * bolur(q, 0.1, 0.022) - 0.18 * bolur(q, 0.145, 0.018) - 0.1 * bolur(q, 0.24, 0.03) + 0.18 * bolur(q, 0.36, 0.05)
/** v: 0 boðið fer hring eftir hring, 1 AV-hnúturinn lokast stutta stund og hringurinn slitnar. */
export function Hringrasin({ v }: Senueigindi) {
  const t0 = useTimi(v), L = 11, STOPP = 5.2, q = () => t0.current % L, slit = () => v === 1 && q() > STOPP, w = () => mod(q(), HRING)
  const ANDAR = STOPP + 1.6, sinus = () => mod(q() - ANDAR, T)
  const a = (fra: number, til: number) => () => (slit() ? -1 : (w() - fra) / (til - fra))
  const s = (fra: number, til: number) => () => (slit() && q() > ANDAR ? (sinus() - fra) / (til - fra) : -1)
  const dr = (): [number, number] => { if (slit()) { const u = sinus(); return q() < ANDAR ? [0, 0] : [0.1 * (S(u, 0.98, 1.3) - S(u, 1.6, 2)), 0.06 * (S(u, 0.1, 0.35) - S(u, 0.55, 0.85))] } const u = w(); return [0.08 * (S(u, 0.1, 0.4) - S(u, 0.6, 1)), 0.05 * (S(u, 0.75, 0.95) - S(u, 1.1, 1.4))] }
  /* Línuritið er hraðara en boðið í myndinni svo taktbreytingin sjáist vel */
  const RT = 0.5, y = (x: number) => { if (v === 0) return hradur(mod(x, RT)); const u = mod(x, L); return u < STOPP ? hradur(mod(u, RT)) : u < ANDAR ? 0 : delta(mod(u - ANDAR, HR * 1.05)) }
  return <Rammi snu={[0, 0, 0]} y={0.2}>
    <Glerhjarta dr={dr} y={0.95} s={2.3}>
      <Bodid c={F.vinstri} u={a(0, 0.62)} r={0.042} n={18} /><Bodid c={F.haegri} u={a(0, 0.62)} />
      <Bodid c={F.auka} ofugt u={a(0.62, 0.78)} litur={AUKA} r={0.045} bil={0.06} /><Bodid c={F.til} u={a(0.78, 1.12)} litur={AUKA} r={0.042} n={16} bil={0.03} />
      <Bodid c={F.gatt} u={s(0, 0.5)} /><Bodid c={F.vinstri} u={s(0.95, 1.45)} /><Bodid c={F.haegri} u={s(0.95, 1.45)} />
      <Agnir n={1} litur="#5ac8c0" ljos={0.4} r={0.065} f={(_i, _t, o) => { const u = w(), k = slit() ? 0 : S(u, 1.08, 1.16) * (1 - S(u, 1.44, 1.5)); if (k < 0.03) return false; o.position.set(...AV); o.scale.setScalar(0.7 + 0.5 * k) }} />
      {v === 1 && <Agnir n={1} litur="#d04a3c" ljos={0.25} f={(_i, _t, o) => { const k = S(q(), STOPP - 0.3, STOPP) * (1 - S(q(), ANDAR - 0.2, ANDAR + 0.1)); if (k < 0.03) return false; o.position.set(AV[0], AV[1], AV[2] + 0.04); o.scale.setScalar(k) }}><torusGeometry args={[0.1, 0.022, 12, 40]} /></Agnir>}
    </Glerhjarta>
    <group position={[0, -1.7, 0.8]}><Rit nu={() => t0.current + (v ? 0 : 40)} y={y} litur="#d8a860" /></group>
    <Merki key={v} position={[0, -2.75, 0.8]} texti={v ? 'Hringurinn slitnar í AV-hnútnum' : 'Boðið fer hring eftir hring'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Gáttatif ---------- */
/** Óreglulegir taktar. Bilin eru föst runa svo línuritið sé eins þegar það rennur. */
const runa = (n: number, m: number, sv: number, f: number) => { const r: number[] = [0]; for (let i = 1; i < n; i++) r.push(r[i - 1] + m + sv * (slembi(i, f) - 0.5)); return r }
const HAEGT = runa(26, 0.78, 0.42, 131), HRATT = runa(80, 0.27, 0.16, 132)
const naest = (r: number[], x: number) => { const L = r[r.length - 1], u = mod(x, L); let i = 0; while (i < r.length - 1 && r[i + 1] <= u) i++; return u - r[i] }
export function Gattatifid({ v }: Senueigindi) {
  const t0 = useTimi(v), r = v ? HRATT : HAEGT, sidan = () => naest(r, t0.current), P = useMemo(() => new THREE.Vector3(), [])
  const dr = (): [number, number] => { const u = sidan(); return v ? [0.05 * Math.exp(-u * 7) + 0.012 * Math.sin(t0.current * 38), 0.012 * Math.sin(t0.current * 41)] : [0.09 * S(u, 0, 0.12) * (1 - S(u, 0.25, 0.5)), 0.012 * Math.sin(t0.current * 41)] }
  const y = (x: number) => { const u = naest(r, x), tif = 0.04 * Math.sin(x * 47) + 0.03 * Math.sin(x * 31 + 1); return v ? 0.75 * bolur(u, 0.09, 0.045) - 0.35 * bolur(u, 0.18, 0.04) : tif + 0.85 * bolur(u, 0.06, 0.016) - 0.18 * bolur(u, 0.1, 0.015) + 0.14 * bolur(u, 0.32, 0.05) }
  return <Rammi snu={[0, 0, 0]} y={0.2}>
    <Glerhjarta dr={dr} y={0.95} s={2.3}>
      {/* Titrandi boð um gáttirnar */}
      <Agnir n={70} litur="#f0a850" ljos={0.35} r={0.02} f={(i, t, o) => { const h = i % 2, a = t * (5 + 3 * slembi(i, 133)) + i * 2.1, ra = 0.05 + 0.08 * slembi(i, 134); o.position.set((h ? 0.12 : -0.34) + (slembi(i, 135) - 0.5) * 0.26 + Math.cos(a) * ra, 0.18 + (slembi(i, 136) - 0.5) * 0.3 + Math.sin(a) * ra, 0.1 + (slembi(i, 137) - 0.5) * 0.2); o.scale.setScalar(0.6 + 0.5 * Math.sin(a * 2)) }} />
      {v === 0 && <><Bodid c={F.vinstri} u={() => sidan() / 0.4} /><Bodid c={F.haegri} u={() => sidan() / 0.4} /></>}
      {v === 1 && <><Agnir n={14} litur={AUKA} ljos={0.45} r={0.036} f={(i, t, o) => { const u = (i / 14 + t * 1.9) % 1; F.auka.getPoint(u, P); o.position.copy(P); o.scale.setScalar(1) }} /><Agnir n={46} litur={AUKA} ljos={0.4} r={0.028} f={(i, t, o) => { const u = (i / 46 + t * 1.1) % 1; F.ut.getPoint(u, P); o.position.set(P.x + 0.05 * Math.sin(i * 3 + t * 9), P.y + 0.05 * Math.cos(i * 5 + t * 8), P.z); o.scale.setScalar(Math.min(1, (1 - u) * 5)) }} /></>}
    </Glerhjarta>
    <group position={[0, -1.7, 0.8]}><Rit nu={() => t0.current + 9} y={y} litur={v ? '#e0554a' : '#d8a860'} /></group>
    <Merki key={v} position={[0, -2.75, 0.8]} texti={v ? 'Sleglarnir slá of hratt' : 'AV-hnúturinn hleypir fáum í gegn'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Brennslan ---------- */
const THRAEDUR: P3[] = [[-0.36, -1.35, -0.06], [-0.36, -0.9, -0.06], [-0.36, -0.45, -0.04], [-0.3, -0.05, 0.02], [-0.1, 0.16, 0.06], [0.14, 0.18, 0.06], [0.3, 0.12, 0.08], [0.41, 0.03, 0.11]]
const THR = V(THRAEDUR), THR_NET = slanga(THRAEDUR, 0.02, 160)
/** v: 0 þræðingin finnur brautina, 1 brautin brennd, 2 aðeins venjulega leiðin eftir. */
export function Brennslan({ v }: Senueigindi) {
  const t0 = useTimi(v), t = useRef(0), q = () => t.current % T, hiti = useMjukt(v === 1 ? 1 : 0, 1.2), ljos = useRef<THREE.PointLight>(null), inn = useRef<THREE.Mesh>(null), litur = useMemo(() => new THREE.Color(), [])
  const braut = v === 0 ? 1 : v === 1 ? 0 : -1
  useFrame((_, dt) => { t.current += Math.min(dt, 0.05); if (inn.current) { const k = v === 0 ? S(t0.current, 0.2, 2.6) : v === 1 ? 1 : 1 - S(t0.current, 0.2, 2); inn.current.visible = k > 0.01; THR_NET.setDrawRange(0, Math.floor(k * 160) * 16 * 6) } if (ljos.current) ljos.current.intensity = 2.6 * hiti.current * (0.8 + 0.2 * Math.sin(t.current * 14)) })
  const dr = (): [number, number] => { const u = q(), a = v === 0 ? 0.62 : 0.98; return [0.1 * (S(u, a, a + 0.35) - S(u, a + 0.6, a + 1)), 0.07 * (S(u, 0.1, 0.35) - S(u, 0.55, 0.85))] }
  return <Rammi snu={[0, 0, 0]} y={0.05}>
    <Glerhjarta dr={dr} auka={null}>
      <Agnir n={20} litur="#fff" ljos={0.1} r={0.03} lita={(i, c) => { const m = Math.abs(i - 9.5) / 10, b = v === 0 ? 0 : v === 1 ? S(t0.current, 0.4 + m, 1.8 + m) : 1; c.set(AUKA).lerp(litur.set('#5a4a52'), b) }} f={(i, _t, o) => { F.auka.getPoint(i / 19, o.position); const m = Math.abs(i - 9.5) / 10, b = v === 0 ? 0 : v === 1 ? S(t0.current, 0.4 + m, 1.8 + m) : 1; o.scale.setScalar(1 - 0.35 * b * (1 - m)) }} />
      <mesh ref={inn} geometry={THR_NET} raycast={() => null}><Mott c="#4a5a88" /></mesh>
      <Agnir n={1} litur="#c0c4d0" ljos={0.1} r={0.032} f={(_i, _t, o) => { const k = v === 0 ? S(t0.current, 0.2, 2.6) : v === 1 ? 1 : 1 - S(t0.current, 0.2, 2); if (k < 0.02) return false; THR.getPointAt(k, o.position) }} />
      <Agnir n={16} litur="#ff9a4a" ljos={0.5} r={0.02} f={(i, tt, o) => { if (hiti.current < 0.1) return false; const u = (slembi(i, 141) + tt * 0.9) % 1, a = i * 2.4; o.position.set(0.42 + Math.cos(a) * u * 0.13, 0.03 + Math.sin(a) * u * 0.13, 0.12 + 0.05 * u); o.scale.setScalar(hiti.current * (1 - u)) }} />
      <pointLight ref={ljos} position={[0.45, 0.03, 0.3]} color="#ff9a50" intensity={0} distance={1.6} />
      <Bodid c={F.gatt} u={() => q() / 0.5} /><Bodid c={F.yfir} u={() => q() / 0.5} /><Bodid c={F.vinstri} u={() => (q() - 0.95) / 0.5} /><Bodid c={F.haegri} u={() => (q() - 0.95) / 0.5} />
      {braut === 1 && <><Bodid c={F.auka} u={() => (q() - 0.48) / 0.14} litur={AUKA} r={0.042} bil={0.05} /><Bodid c={F.ut} u={() => (q() - 0.62) / 0.75} litur={AUKA} /></>}
    </Glerhjarta>
    {v < 2 && <Merki position={[-1.95, -1.55, 0]} texti="Þræðileggur" flokkur="daufur" />}
    <Merki key={v} position={[0, -2.55, 0.6]} texti={['Leggurinn leitar að brautinni', 'Hiti eyðir brautinni', 'Aðeins venjulega leiðin er eftir'][v]} flokkur="fremst" />
  </Rammi>
}

export const Arangur = ({ v }: Senueigindi) => <Sulur s={[{ n: 'Tókst', h: 0.933, c: v === 0 ? '#5ab0a0' : '#3f6a64' }, { n: 'Kom aftur', h: 0.083, c: v === 1 ? AUKA : '#7a4458' }]} merki={v ? 'Um 8 af 100' : 'Um 93 af 100'} />
export const Fjoldinn = () => <Punktar n={1000} b={40} lit={2} c={AUKA} merki="1 til 3 af 1000" />
