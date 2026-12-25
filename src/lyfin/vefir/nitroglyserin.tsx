import { useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import GOGN from '../../data/mork/nitroglyserin.json'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Lyfjasameind, type Sameind } from '../Senur'
import type { Senueigindi } from '../sena'
import { aedarlag } from './sameiginlegt/aedar'
import { lerp, type P3, Skurdur } from './sameiginlegt/grunnur'
import { HJH, HK, Hjartahluti } from './sameiginlegt/hjarta'

export { Nitrot } from './sildenafil'

const LYF = '#ff7ab8', NO = '#ff8a5c', CG = '#ffd84a', ALD = '#8fd0ff', ASE = '#8a94a8'
const VASI = GOGN.vasi as P3, NIT = (() => { const l = GOGN.lyf as unknown as Sameind, m = [1, 2, 3].map((k) => l.a.reduce((s, x) => s + (x[k] as number), 0) / l.a.length); return { ...l, a: l.a.map((x) => [x[0], x[1] - m[0], x[2] - m[1], x[3] - m[2]]) } as Sameind })()
const kula = (i: number, k: number): P3 => { const a = slembi(i, k) * 6.283, d = Math.sqrt(slembi(i, k + 1)); return [Math.cos(a) * d, Math.sin(a) * d, slembi(i, k + 2)] }

/* ---------- ALDH2 í hvatbera: vinnur á asetaldehýði eða klippir NO af nítróglýseríni ---------- */
const EN: P3 = [-1.35, -0.55, 0], SG: P3 = [3.35, 0.35, 0], SETI: P3 = [EN[0] + VASI[0], EN[1] + VASI[1], EN[2] + VASI[2] + 0.35], HL = 3.6
export function Kveikjan({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), T = useTimi(lyf ? 1 : 0), L = useMjukt(lyf ? 1 : 0, 0.5), g = useNet('mark-nitroglyserin'), sgc = useNet('mark-sgc'), hopur = useRef<(THREE.Group | null)[]>([])
  const e = useVef({ a: '#86aee6', b: '#34558e', tid: 2.4, hryf: 0.03 }), s = useVef({ a: '#6fae9a', b: '#28594c', tid: 2.4, hryf: 0.03 })
  /** Tvær sameindir skiptast á um setið. u er staða í hringnum, 0 til 1. */
  const u = (i: number) => ((T.current + i * HL) % (2 * HL)) / (2 * HL)
  useFrame(() => hopur.current.forEach((o, i) => {
    if (!o) return; const q = u(i), inn = mjuk(0, 0.3, q), ut = mjuk(0.5, 0.8, q); o.visible = lyf && L.current > 0.05 && q < 0.8
    o.position.set(lerp(-6.6, SETI[0], inn) + 1.4 * ut, lerp(i ? 1.6 : 0.4, SETI[1], inn) - 3.6 * ut, lerp(1.6, SETI[2], inn) + 0.9 * ut); o.rotation.set(0.6 * (1 - inn) + 2 * ut, (1 - inn) * 5, ut * 3); o.scale.setScalar(1.75 * Math.min(1, q * 14, (0.8 - q) * 10))
  }))
  return <group position={sima ? [0.25, 0.95, 0] : [0.75, 0.05, 0]} scale={sima ? 0.42 : 0.8}>
    <group position={EN}><mesh geometry={g.mark} material={e} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#c4dcf6" /></group>
    {[0, 1].map((i) => <group key={i} ref={(o) => { hopur.current[i] = o }} visible={false}><Lyfjasameind m={NIT} r={0.085} kol={LYF} /></group>)}
    {/* Venjulega starfið: asetaldehýð verður að asetati */}
    <Agnir n={26} litur="#fff" ljos={0.35} r={0.12} lita={(i, c) => { const q = (slembi(i, 1862) + T.current * 0.13) % 1; c.set(q < 0.5 ? ALD : ASE) }} f={(i, t, o) => {
      if (L.current > 0.9) return false; const q = (slembi(i, 1862) + T.current * 0.13) % 1, inn = mjuk(0, 0.48, q), ut = mjuk(0.52, 1, q), y = lerp(-2, 2.6, slembi(i, 1869))
      o.position.set(lerp(-6.4, SETI[0], inn) + 7 * ut, lerp(y, SETI[1], inn) + (slembi(i, 1870) - 0.75) * 4 * ut, lerp(1.3, SETI[2] + 0.1, inn) + ut + 0.05 * Math.sin(t + i)); o.scale.setScalar(Math.min(1, q * 8, (1 - q) * 7) * (1 - L.current))
    }} />
    {/* NO losnar og fer í viðtakann */}
    <Agnir n={14} litur={NO} ljos={0.6} r={0.14} f={(i, _t, o) => {
      if (!lyf) return false; const q = u(i % 2) - 0.46 - 0.02 * Math.floor(i / 2); if (q < 0 || q > 0.42) return false; const k = mjuk(0, 0.36, q)
      o.position.set(lerp(SETI[0], SG[0], k), lerp(SETI[1], SG[1] + 0.5, k) + Math.sin(k * Math.PI) * (1.2 + 1.3 * slembi(i, 1871)), lerp(SETI[2], 0.9, k)); o.scale.setScalar(Math.min(1, q * 22, (0.42 - q) * 12))
    }} />
    <mesh geometry={sgc.mark} material={s} position={SG} scale={0.72} raycast={() => null} />
    {/* cGMP */}
    <Agnir n={52} litur={CG} ljos={0.2} r={0.115} f={(i, t, o) => {
      const k = L.current * mjuk(2.2 + i * 0.1, 3.4 + i * 0.1, T.current); if (k < 0.03) return false; const a = slembi(i, 1872) * 6.283, r = lerp(0.9, 2.3, Math.sqrt(slembi(i, 1873))) * k
      o.position.set(SG[0] + Math.cos(a) * r * 0.85 + 0.1 * Math.sin(t + i), SG[1] - 2.1 + Math.sin(a) * r * 0.55 + 0.1 * Math.cos(t * 1.2 + i), 0.9 + 0.6 * slembi(i, 1874)); o.scale.setScalar(k)
    }} />
    <Merki position={[EN[0] - 0.4, 3.45, 0.5]} texti="ALDH2" />
    <Merki position={[SETI[0], SETI[1], SETI[2] + 0.4]} hlid={sima ? -50 : -96} texti={lyf ? 'Nítróglýserín klippt' : 'Asetaldehýð afeitrað'} flokkur="lina fremst" />
    <Merki position={[SG[0], 2.65, 0.6]} texti="NO-viðtaki" flokkur={lyf ? '' : 'daufur'} />
    {lyf && <Merki position={[SG[0], SG[1] - 3.75, 0.9]} texti="cGMP slakar á æðinni" flokkur="fremst" />}
  </group>
}

/* ---------- Bláæðar víkka, hjartað fyllist minna og þarf minna súrefni ---------- */
const BX = -3.35, BH = 6.4, SKORT: P3 = [0.76, -0.68, 1.57], N = 120
export function Hjartad({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('hjarta'), L = useMjukt(lyf ? 1 : 0, 0.45), s = useRef({ sl: 0, ga: 0 }), t = useRef(0), hj = useRef<THREE.Group>(null), ae = useRef<THREE.Group>(null), gl = useRef<THREE.Group>(null)
  const geo = useMemo(() => [aedarlag(1, 1.08), aedarlag(1.08, 1.3)].map((q) => q.scale(BH / 13, 1, 1).rotateZ(Math.PI / 2).rotateY(-0.35)), []), a = useVef({ a: '#8f9fdc', b: '#46549a', tid: 2.6, hryf: 0.012, gljai: 0.7, tvihlida: true }), b = useVef({ a: '#5a68b8', b: '#2c3878', tid: 6, hryf: 0.03, gljai: 0.25, tvihlida: true })
  const glod = useMemo(() => [0.34, 0.2, 0.11].map((o) => new THREE.MeshBasicMaterial({ color: '#4a1a6e', transparent: true, opacity: o, depthWrite: false, toneMapped: false })), []), R = () => lerp(0.62, 1.3, L.current)
  useFrame((_, dt) => {
    t.current += Math.min(dt, 0.05); const q = t.current % 0.86, l = L.current, bol = mjuk(0.12, 0.26, q) - mjuk(0.38, 0.6, q)
    s.current.sl = lerp(0.115, 0.075, l) * bol; s.current.ga = 0.05 * (mjuk(0, 0.08, q) - mjuk(0.12, 0.24, q)); hj.current?.scale.setScalar(lerp(1, 0.87, l)); ae.current?.scale.set(R(), 1, R())
    glod.forEach((m, i) => { m.opacity = (1 - l) * [0.34, 0.2, 0.11][i] * (0.8 + 0.35 * bol) }); gl.current?.scale.setScalar(1 - 0.35 * l)
  })
  return <group position={sima ? [0.15, 1.05, 0] : [0.85, 0.05, 0]} scale={sima ? 0.42 : 0.78}>
    <group position={[BX, -0.2, 0]}><group ref={ae}>{geo.map((x, i) => <mesh key={i} geometry={x} material={[a, b][i]} raycast={() => null} />)}</group>
      <Agnir n={N} litur="#9a1f34" ljos={0.12} f={(i, tt, o) => {
        const p = kula(i, 1875), syn = i < lerp(46, N, L.current); if (!syn) return false; const v = (p[2] + tt * lerp(0.17, 0.09, L.current)) % 1, r = R() - 0.28
        o.position.set(p[0] * r, (v - 0.5) * BH, p[1] * r * 0.8); o.rotation.set(tt * 0.6 + i, i * 2, 0); o.scale.set(0.25, 0.1, 0.25).multiplyScalar(Math.min(1, v * 10, (1 - v) * 10))
      }}><sphereGeometry args={[1, 20, 14]} /></Agnir></group>
    {/* Blóðið sem skilar sér til hjartans */}
    <Agnir n={34} litur="#9a1f34" ljos={0.12} f={(i, tt, o) => {
      if (i > lerp(34, 14, L.current)) return false; const v = (slembi(i, 1878) + tt * 0.2) % 1, d = (slembi(i, 1879) - 0.5) * 0.5
      o.position.set(lerp(BX, 0.55, v) + d * 0.5, 2.9 + Math.sin(v * Math.PI) * 0.95 - v * 1.3 + d, 0.7 + 0.5 * v); o.rotation.set(tt + i, i, 0); o.scale.set(0.2, 0.08, 0.2).multiplyScalar(Math.min(1, v * 6, (1 - v) * 6))
    }}><sphereGeometry args={[1, 18, 12]} /></Agnir>
    <group position={[2.35, 0, 0]} rotation={[0.05, -0.1, 0]}><group ref={hj}>
      <group scale={HK * 0.88}>{Object.keys(HJH).filter((n) => g[n] && !/^lungna.*aedar/.test(n)).map((n) => <Hjartahluti key={n} g={g[n]} n={n} s={s} />)}</group>
      <group ref={gl} position={SKORT}>{glod.map((m, i) => <mesh key={i} material={m} scale={[1, 1.15, 0.5]} renderOrder={6 + i} raycast={() => null}><sphereGeometry args={[0.55 + i * 0.22, 36, 24]} /></mesh>)}</group>
    </group></group>
    <Merki position={[BX, -3.95, 0.6]} texti={lyf ? 'Víð bláæð geymir meira' : 'Þröng bláæð'} flokkur={lyf ? 'fremst' : ''} />
    <Merki position={[2.35 + SKORT[0], SKORT[1], SKORT[2] + 0.5]} hlid={sima ? -40 : -110} texti={lyf ? 'Súrefnið dugar' : 'Súrefni vantar'} flokkur={lyf ? 'lina' : 'lina fremst'} />
    <Merki position={[2.2, -3.95, 0.6]} texti={lyf ? 'Minna blóð í hverjum slætti' : 'Hjartað er þanið'} flokkur="daufur" />
  </group>
}

/** Mæling úr 22 manns: hve mikið minnkaði af hverju eftir lyfið. */
export function Lettirinn() {
  const L: [string, number, string][] = [['Þrýstingur við fyllingu', 28, '#8f9fdc'], ['Blóð í fullum slegli', 23, '#e0776e'], ['Efri mörk þrýstings', 18, LYF]]
  return <svg viewBox="0 0 340 122" className="ferilgraf" role="img" aria-label="Þrýstingur í vinstri slegli við fyllingu lækkaði um 28 prósent, blóð í fullum slegli minnkaði um 23 prósent og efri mörk þrýstings lækkuðu um 18 prósent.">
    {L.map(([n, v, c], i) => <g key={n}><text x="146" y={26 + i * 32} textAnchor="end">{n}</text><rect x="154" y={12 + i * 32} width={v * 5} height="20" rx="5" style={{ fill: c }} /><text x={162 + v * 5} y={26 + i * 32} style={{ fill: c }}>−{v}%</text></g>)}
    <text x="154" y="117">Breyting í vinstri slegli</text>
  </svg>
}

/* ---------- Þol: ensímið slitnar ef lyfið er alltaf til staðar en nær sér í hléi ---------- */
const DAG = 7, DAGAR = 3, NE = 7
/** Virkni ensímsins eftir tíma í dögum. */
const virkni = (d: number, hle: boolean) => { if (!hle) return lerp(1, 0.12, mjuk(0.2, 1.9, d)); const u = d % 1; return 1 - 0.22 * (mjuk(0, 0.5, u) - mjuk(0.55, 0.95, u)) }
export function Tholid({ lyf: hle }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), T = useTimi(hle ? 1 : 0), g = useNet('mark-nitroglyserin'), v = useRef(0.6), hr = useRef<THREE.Group>(null), tungl = useRef<THREE.Mesh>(null), sol = useRef<THREE.Mesh>(null), ens = useRef<(THREE.Group | null)[]>([]), [st, setSt] = useState(0), sidast = useRef(0)
  const ev = useVef({ a: '#c8564e', b: '#7a2430', tid: 2.2, hryf: 0.035, gljai: 0.45 }), et = useVef({ a: '#eaa596', b: '#b8605c', tid: 2, hryf: 0.012, gljai: 0.7 }), litir = useMemo(() => [new THREE.Color('#86aee6'), new THREE.Color('#5a5a66')], []), me = useMemo(() => Array.from({ length: NE }, () => new THREE.MeshPhysicalMaterial({ color: '#86aee6', roughness: 0.55, clearcoat: 0.3 })), [])
  const d = () => (T.current % (DAG * DAGAR + 1)) / DAG, gefid = (x: number) => (hle ? (x % 1 < 0.5 ? 1 : 0) : 1), hvarf = () => 1 - mjuk(DAGAR, DAGAR + 0.12, d())
  useFrame((_, dt) => {
    const x = Math.min(DAGAR - 0.001, d()), A = virkni(x, hle), mal = lerp(0.62, 1.55, gefid(x) * A * mjuk(0.02, 0.12, x)); v.current += (mal - v.current) * Math.min(1, dt * 2.2)
    if (hr.current) { const k = v.current + 0.42; hr.current.scale.set(k, k, 2.2 - k * 0.4) }
    ens.current.forEach((o, i) => { if (!o) return; const a = (i / NE) * 6.283 + 0.5, r = v.current + 0.95; o.position.set(Math.cos(a) * r, Math.sin(a) * r, 0.55); me[i].color.copy(litir[1]).lerp(litir[0], mjuk((i + 0.2) / NE - 0.12, (i + 0.2) / NE + 0.1, A)) })
    const u = (x % 1) * 6.283, p = 1.45; sol.current?.position.set(4.1 - Math.cos(u) * p, Math.sin(u) * 1.45, 0); tungl.current?.position.set(4.1 + Math.cos(u) * p, -Math.sin(u) * 1.45, 0); sol.current?.scale.setScalar(Math.max(0.01, Math.min(1, Math.sin(u) * 4 + 0.6))); tungl.current?.scale.setScalar(Math.max(0.01, Math.min(1, -Math.sin(u) * 4 + 0.6)))
    const m = Math.floor(x) * 2 + (x % 1 < 0.5 ? 0 : 1); if (m !== sidast.current) { sidast.current = m; setSt(m) }
  })
  const dagur = Math.floor(st / 2) + 1, nott = st % 2 === 1, slappt = !hle && st >= 3
  return <group position={sima ? [0.15, 1.05, 0] : [0.75, 0.05, 0]} scale={sima ? 0.42 : 0.8}>
    <group position={[-1.5, 0, 0]}>
      <group ref={hr}><mesh material={ev} raycast={() => null}><torusGeometry args={[1, 0.27, 28, 90]} /></mesh><mesh material={et} raycast={() => null}><torusGeometry args={[0.77, 0.05, 14, 90]} /></mesh></group>
      <Agnir n={60} litur="#d02a32" ljos={0.12} f={(i, t, o) => { const p = kula(i, 1880), r = v.current; if (i > lerp(14, 60, mjuk(0.6, 1.5, r))) return false; const u = (p[2] + t * 0.28) % 1; o.position.set(p[0] * (r - 0.12), p[1] * (r - 0.12), -1.7 + 3.2 * u); o.rotation.set(t + i, i * 2, 0); o.scale.set(0.2, 0.08, 0.2).multiplyScalar(Math.min(1, u * 6, (1 - u) * 6)) }}><sphereGeometry args={[1, 18, 12]} /></Agnir>
      {/* Lyfið kemur úr blóðinu í vegginn þar sem ensímið er */}
      <Agnir n={42} litur={LYF} ljos={0.5} r={0.085} f={(i, t, o) => { const x = Math.min(DAGAR - 0.001, d()); if (gefid(x) < 0.5) return false; const u = (slembi(i, 1883) + t * 0.2) % 1, a = ((i % NE) / NE) * 6.283 + 0.5 + (slembi(i, 1884) - 0.5) * 0.5, r = lerp(0.1, v.current + 0.85, mjuk(0, 0.9, u)); o.position.set(Math.cos(a) * r, Math.sin(a) * r, 1); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 7) * hvarf()) }} />
      {/* NO aðeins þar sem ensímið er virkt */}
      <Agnir n={42} litur={NO} ljos={0.6} r={0.075} f={(i, t, o) => { const x = Math.min(DAGAR - 0.001, d()); if (gefid(x) < 0.5 || ((i % NE) + 0.4) / NE > virkni(x, hle)) return false; const u = (slembi(i, 1885) + t * 0.35) % 1, a = ((i % NE) / NE) * 6.283 + 0.5 + (slembi(i, 1886) - 0.5) * 1.1 * u, r = v.current + 0.95 - 0.6 * u; o.position.set(Math.cos(a) * r, Math.sin(a) * r, 1.05); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 5) * hvarf()) }} />
      {me.map((m, i) => <group key={i} ref={(o) => { ens.current[i] = o }} scale={0.19}><mesh geometry={g.mark} material={m} raycast={() => null} /></group>)}
      <Merki position={[0, 3.55, 0.6]} texti={slappt ? 'Æðin svarar illa' : nott && hle ? 'Plásturinn er af' : 'Æðin víkkar'} flokkur="fremst" />
      <Merki position={[0, -3.45, 0.6]} texti={slappt ? 'Ensímið er óvirkt' : nott && hle ? 'Ensímið nær sér' : 'Ensímið býr til NO'} />
    </group>
    <mesh ref={sol} raycast={() => null}><sphereGeometry args={[0.42, 40, 28]} /><meshBasicMaterial color="#ffcf5a" toneMapped={false} /></mesh>
    <mesh ref={tungl} raycast={() => null}><sphereGeometry args={[0.34, 40, 28]} /><meshStandardMaterial color="#aab4d8" emissive="#5a6488" emissiveIntensity={0.5} roughness={0.9} /></mesh>
    <Merki position={[4.1, 0, 0]} texti={`Dagur ${dagur}, ${nott ? 'nótt' : 'dagur'}`.replace(', dagur', '')} />
  </group>
}
