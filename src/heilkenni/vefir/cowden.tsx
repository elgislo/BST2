import { useMemo } from 'react'
import * as THREE from 'three'
import { useMjukt, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import { Sulur } from '../Erfdamerking'
import type { Senueigindi } from '../gerd'
import { Mott, Rammi, S, type P3 } from '../Rammi'
import { Vikjandi } from '../Vikjandi'
import { FRUMA } from './wiskottaldrich'

const BOD = '#f0a040', PTEN = '#5ab890', KEDJA = '#7a88c8', LYF = '#d04a3c', FR = '#c88aa0', GRATT = '#7a7098'

/** Vaxtarboðin fara niður keðjuna PI3K, AKT og mTOR. PTEN hemur þau efst, lyfið neðst. */
const KY = [1.35, 0.25, -0.85], NOFN = ['PI3K', 'AKT', 'mTOR']
/** Þéttur klasi: grindarpunktar í röð eftir fjarlægð frá miðju, svolítið hnikað til. */
const KL: P3[] = Array.from({ length: 729 }, (_, i) => [(i % 9) - 4, (Math.floor(i / 9) % 9) - 4, Math.floor(i / 81) - 4]).filter(([a, b, c]) => (a + b + c) % 2 === 0).sort((a, b) => Math.hypot(a[0], a[1], a[2]) - Math.hypot(b[0], b[1], b[2]) || a[1] * 7 + a[0] * 3 - b[1] * 7 - b[0] * 3).slice(0, 60).map((p, i) => p.map((q, j) => q * 0.31 + 0.1 * (slembi(i, 1530 + j) - 0.5)) as P3)
function Kedjan({ pten, lyf = 0, vodvi, merki, lykill }: { pten: number; lyf?: number; vodvi: number; merki: string; lykill: string }) {
  const p = useMjukt(pten, 0.8), l = useMjukt(lyf, 0.8), n = useMjukt(vodvi, 0.35), kemst = () => 1 - 0.8 * p.current
  return <Rammi y={0.35} snu={[0.08, -0.14, 0]}>
    <group position={[-1.5, 0, 0]}>
      {/* Himna og viðtaki efst */}
      <Agnir n={44} litur="#a890b8" ljos={0.03} r={0.09} f={(i, t, o) => { const x = (i % 22) * 0.17 - 1.785; if (Math.abs(x) < 0.17) return false; o.position.set(x, (i < 22 ? 2.28 : 2.02) + 0.015 * Math.sin(t * 2 + i), 0) }} />
      <mesh position={[0, 2.15, 0]} raycast={() => null}><capsuleGeometry args={[0.13, 0.5, 12, 24]} /><Mott c="#c878a8" /></mesh>
      {KY.map((y, i) => <group key={y} position={[0, y, 0]}><mesh raycast={() => null}><icosahedronGeometry args={[0.33, 4]} /><Mott c={KEDJA} /></mesh><Merki position={[-1, 0, 0]} texti={NOFN[i]} flokkur="daufur" /></group>)}
      <Agnir n={36} litur={BOD} ljos={0.45} r={0.06} f={(i, t, o) => {
        const u = (slembi(i, 1501) + t * 0.16) % 1, y = 2 - 2.85 * u, q = slembi(i, 1502)
        if (y < 0.85 && q > kemst()) return false
        o.position.set(0.16 * Math.sin(i * 2.4), y, 0.36); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9))
      }} />
      <Agnir n={36} litur={BOD} ljos={0.45} r={0.06} f={(i, t, o) => { if (slembi(i, 1503) > kemst() * (1 - 0.8 * l.current)) return false; const u = (slembi(i, 1504) + t * 0.2) % 1; o.position.set(0.35 + 1.75 * u, -0.85 + 0.55 * u + 0.25 * Math.sin(Math.PI * u), 0.3); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
      {/* PTEN: hlutar sem leggjast um keðjuna */}
      <Agnir n={4} litur={PTEN} ljos={0.12} f={(i, t, o) => { const k = S(p.current * 4 - i, 0, 1); if (k < 0.03) return false; const h = i % 2 ? 1 : -1; o.position.set(h * (0.34 + 0.9 * (1 - k)), 0.92 - (i > 1 ? 0.26 : 0) + 0.02 * Math.sin(t * 2 + i), 0.2); o.rotation.z = h * 0.5; o.scale.setScalar(k) }}><capsuleGeometry args={[0.13, 0.2, 12, 20]} /></Agnir>
      <Merki position={[1.05, 0.85, 0]} texti="PTEN" flokkur="daufur" />
      <Agnir n={1} litur={LYF} ljos={0.15} f={(_i, t, o) => { if (l.current < 0.03) return false; o.position.set(0.3 + 1.2 * (1 - l.current), -1.05, 0.35); o.rotation.y = t * 0.3; o.scale.setScalar(l.current) }}><icosahedronGeometry args={[0.24, 1]} /></Agnir>
    </group>
    <group position={[1.75, -0.2, 0]}><Agnir n={60} litur={FR} ljos={0.05} f={(i, t, o) => { const k = S(n.current * 60 - i, 0, 1.5); if (k < 0.03) return false; const w = 0.15 * t; o.position.set(KL[i][0] * Math.cos(w) + KL[i][2] * Math.sin(w), KL[i][1], KL[i][2] * Math.cos(w) - KL[i][0] * Math.sin(w)); o.rotation.set(i, i * 2, 0); o.scale.setScalar(0.3 * k * (1 + 0.04 * Math.sin(t * 2 + i))) }}><primitive object={FRUMA} attach="geometry" /></Agnir></group>
    <Merki key={lykill} position={[0, -2.75, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}
export const Bremsan = ({ v }: Senueigindi) => <Kedjan pten={v ? 0.5 : 1} vodvi={v ? 0.95 : 0.25} lykill={'b' + v} merki={v ? 'Veikari bremsa, meiri vöxtur' : 'PTEN heldur aftur af vextinum'} />
export const Lyfid = ({ v }: Senueigindi) => <Kedjan pten={0.5} lyf={v} vodvi={v ? 0.45 : 0.95} lykill={'l' + v} merki={v ? 'Lyfið stöðvar boðin við mTOR' : 'Boðin ná alla leið'} />

/* ---------- Hamartoma: sömu frumur, óreglulegt skipulag ---------- */
const NH = 150, TEG = ['#c87a98', '#6aa8c0', '#d8b060']
const SKIPULAG = Array.from({ length: NH }, (_, i) => {
  if (i < 84) { const h = i % 6, w = ((i / 6) | 0) / 14 * 6.283; return { p: [((h % 3) - 1) * 1.75 + 0.55 * Math.cos(w), (h < 3 ? 0.9 : -0.9) + 0.55 * Math.sin(w), 0] as P3, c: 0 } }
  if (i < 120) { const j = i - 84; return { p: [(j % 18) * 0.32 - 2.72, j < 18 ? 1.95 : -1.95, 0] as P3, c: 1 } }
  const j = i - 120; return { p: [(j % 15) * 0.36 - 2.52, (j < 15 ? 0.07 : -0.07), j < 15 ? 0.1 : -0.15] as P3, c: 2 }
})
const OREGLA = Array.from({ length: NH }, (_, i) => { const j = (i * 67) % NH, w = j * 2.39996, r = 1.95 * Math.sqrt((j + 0.5) / NH), b = 1 + 0.16 * Math.sin(3 * w) + 0.1 * Math.sin(5 * w + 1); return [Math.cos(w) * r * b * 1.15, Math.sin(w) * r * b, 0.55 * (slembi(i, 1511) - 0.3) * (2.2 - r)] as P3 })
export function Hamartoma({ v }: Senueigindi) {
  const k = useMjukt(v, 0.6), l = useMemo(() => TEG.map((x) => new THREE.Color(x)), [])
  return <Rammi y={0.35} snu={[0.12, -0.18, 0]}>
    <Agnir n={NH} litur="#fff" lita={(i, q) => { q.copy(l[SKIPULAG[i].c]) }} f={(i, t, o) => { const s = S(k.current, 0.3 * slembi(i, 1512), 0.7 + 0.3 * slembi(i, 1512)), a = SKIPULAG[i].p, b = OREGLA[i]; o.position.set(a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s, a[2] + (b[2] - a[2]) * s + 0.02 * Math.sin(t + i)); o.rotation.set(i, i * 1.7, 0); o.scale.setScalar(0.155 * (1 + 0.35 * s * slembi(i, 1513))) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    <Merki key={v} position={[0, -2.75, 0]} texti={v ? 'Sömu frumur, óreglulegt skipulag' : 'Frumurnar raða sér reglulega'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Húðin ---------- */
const HNUD = Array.from({ length: 26 }, (_, i) => { const w = i * 2.39996, r = Math.sqrt((i + 0.4) / 26); return [Math.cos(w) * r * 2.5, Math.sin(w) * r * 1.35, 0.13 + 0.12 * slembi(i, 1521)] as P3 })
export function Hudin({ v }: Senueigindi) {
  const k = useMjukt(v, 0.5), hud = useVef({ a: '#c89880', b: '#a87868', tid: 7, hryf: 0.006, gljai: 0.2 })
  return <Rammi y={0.35} snu={[-0.75, -0.2, 0.1]}>
    <mesh material={hud} position={[0, 0, -0.32]} raycast={() => null}><boxGeometry args={[6, 3.7, 0.62, 60, 40, 4]} /></mesh>
    <Agnir n={26} litur="#b98272" ljos={0} f={(i, _t, o) => { const s = S(k.current * 26 - i, 0, 5); if (s < 0.02) return false; const [x, y, r] = HNUD[i]; o.position.set(x, y, -0.02); o.scale.set(r * s, r * s, r * 1.05 * s) }}><sphereGeometry args={[1, 40, 28]} /></Agnir>
    {/* Hár */}
    <Agnir n={40} litur="#6a4838" f={(i, t, o) => { const x = (slembi(i, 1522) - 0.5) * 5.6, y = (slembi(i, 1523) - 0.5) * 3.3; if (HNUD.some((h) => Math.hypot(h[0] - x, h[1] - y) < h[2] + 0.08)) return false; o.position.set(x, y, 0.2); o.rotation.set(1.1 + 0.05 * Math.sin(t + i), 0, 0.3 * Math.sin(i)); }}><capsuleGeometry args={[0.012, 0.42, 6, 8]} /></Agnir>
    <Merki key={v} position={[0, -2, -1.87]} texti={v ? 'Litlir, mjúkir hnúðar' : 'Slétt húð'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Tölur ---------- */
const AH = [[54, 76], [6, 22], [9, 21]]
export const Hofudid = () => <Punktar n={47} b={10} lit={46} c={BOD} merki="46 af 47 börnum" />
export const Ahaettan = ({ v }: Senueigindi) => <Sulur s={[{ n: `Lægst: ${AH[v][0]}`, h: AH[v][0] / 100, c: GRATT }, { n: `Hæst: ${AH[v][1]}`, h: AH[v][1] / 100, c: BOD }]} merki={['Brjóst: af hverjum 100 konum', 'Leg: af hverjum 100 konum', 'Skjaldkirtill: af hverjum 100'][v]} />
export const Eftirlit = () => <Sulur s={[{ n: 'Segulómun: 9 af 10', h: 0.9, c: PTEN }, { n: 'Röntgen: 6 af 15', h: 0.4, c: GRATT }]} merki="Mein sem sáust á mynd" />
export const Erfdir = ({ v }: Senueigindi) => <Vikjandi rik v={v} nr={10} haed={-0.14} merki={['Heilt gen: 50% líkur', 'Breytt gen: 50% líkur']} />
export const Fjoldinn = () => <Punktar n={1000} b={40} lit={1} c={BOD} merki="Einn í 200 svona hópum" />
