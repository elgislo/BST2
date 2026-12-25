import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../sena'
import { type P3, lerp, Kjarni, OpinFruma, Skurdur } from './sameiginlegt/grunnur'
import { HJH, HK, HNU, Hjartahluti } from './sameiginlegt/hjarta'

const LYF = '#ff9e4f', ADR = '#ffe27a', SYKUR = '#9fe08a'
const bol = (x: number, m: number, b: number) => Math.exp(-(((x - m) / b) ** 2))

/* ---------- Berkjan: rör með sléttum vöðva sem herpist ---------- */
const HRN = 6
/** thr er hve mikið berkjan er herpt, 0 til 1. */
function Berkja({ thr }: { thr: React.RefObject<number> }) {
  const pipa = useRef<THREE.Mesh>(null), hr = useRef<(THREE.Mesh | null)[]>([])
  const hold = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#f0b89a', roughness: 0.35, clearcoat: 0.5, transparent: true, opacity: 0.4, side: THREE.DoubleSide, depthWrite: false }), [])
  const vod = useVef({ a: '#d06058', b: '#7e2a2c', tid: 4, hryf: 0.02, gljai: 0.5 })
  useFrame(() => {
    const k = 1 - 0.62 * thr.current
    pipa.current?.scale.set(k, 1, k)
    hr.current.forEach((m) => m?.scale.set(k, k, 1 + 1.1 * thr.current))
  })
  return <group>
    <mesh ref={pipa} material={hold} renderOrder={3} raycast={() => null}><cylinderGeometry args={[0.8, 0.72, 5.2, 48, 1, true]} /></mesh>
    {Array.from({ length: HRN }, (_, i) => <mesh key={i} ref={(m) => { hr.current[i] = m }} position={[0, -2.15 + i * 0.86, 0]} rotation={[Math.PI / 2, 0, 0]} material={vod} raycast={() => null}><torusGeometry args={[0.88, 0.1, 12, 48]} /></mesh>)}
  </group>
}

/* ---------- Báðir staðir: beta-1 í hjarta og beta-2 í berkju ---------- */
/** Staðir viðtaka á yfirborði hjartans. */
const HVID: P3[] = [[-1.55, 1.5, 0.95], [-0.5, -0.55, 2.05], [0.6, -1.1, 2.1], [1.3, -0.3, 1.95]]
/** Staðir viðtaka utan á berkjunni. */
const BVID: P3[] = [[-0.3, -1.72, 0.78], [0.3, -0.86, 0.78], [-0.3, 0.86, 0.78], [0.3, 1.72, 0.78]]

export function Badir({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('hjarta'), gv = useNet('mark-propranolol'), L = useMjukt(lyf ? 1 : 0, 0.8), T = useTimi(lyf)
  const ev = useVef({ a: '#8fc0e8', b: '#2f5a8a', tid: 2.4, hryf: 0.03 })
  const s = useRef({ sl: 0, ga: 0 }), fasi = useRef(0), thr = useRef(0), hn = useRef<THREE.Mesh>(null)
  const glo = useMemo(() => new THREE.MeshBasicMaterial({ color: ADR, toneMapped: false }), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), hr = lerp(1.9, 1.05, L.current)
    fasi.current = (fasi.current + dt * hr) % 1
    const q = (fasi.current / hr) * 1.5, afl = lerp(0.085, 0.05, L.current)
    s.current.ga = 0.055 * bol(q, 0.1, 0.05); s.current.sl = afl * (mjuk(0.17, 0.27, q) - mjuk(0.38, 0.55, q))
    glo.color.set(ADR).multiplyScalar(0.7 + 2.2 * bol(q, 0.03, 0.035)); hn.current?.scale.setScalar(1 + 0.6 * bol(q, 0.03, 0.05))
    // Berkjan herpist hægar en hjartað hægir á sér.
    thr.current = L.current * mjuk(0.6, 3.2, T.current)
  })
  const H: P3 = sima ? [0.6, 2.9, 0] : [-3.5, 0.2, 0], B: P3 = sima ? [0.4, -3.5, 0] : [3.4, 0.1, 0]
  return <group position={sima ? [0, 0.1, 0] : [0, 0, 0]} scale={sima ? 0.44 : 0.78}>
    {/* Hjartað með beta-1-viðtökum */}
    <group position={H} scale={0.62} rotation={[0.05, -0.1, 0]}>
      <group scale={HK}>{Object.keys(HJH).filter((n) => g[n]).map((n) => <Hjartahluti key={n} g={g[n]} n={n} s={s} />)}</group>
      <mesh ref={hn} position={[HNU[0], HNU[1], 0.62]} material={glo} raycast={() => null}><sphereGeometry args={[0.13, 28, 20]} /></mesh>
      {HVID.map((p, i) => <group key={i} position={p} scale={0.17}><mesh geometry={gv.mark} material={ev} raycast={() => null} /><Skurdur g={gv.mark_flotur} litur="#b8dcf5" /></group>)}
      {/* Adrenalín að hjartanu */}
      <Agnir n={40} litur={ADR} ljos={0.9} r={0.085} f={(i, t, o) => {
        const v = HVID[i % HVID.length], u = (slembi(i, 1931) + t * 0.22) % 1, stopp = L.current > slembi(i, 1932), k = mjuk(0.05, stopp ? 0.5 : 0.62, u)
        o.position.set(lerp(v[0] + (slembi(i, 1933) - 0.5) * 5, v[0], k), lerp(v[1] + 3.4 + slembi(i, 1934) * 2, v[1] + 0.3, k), v[2] + 0.4 + 0.8 * (1 - k))
        if (stopp) { const w = mjuk(0.55, 1, u); o.position.x += (slembi(i, 1935) - 0.5) * 2.4 * w; o.position.y += (slembi(i, 1936) + 0.1) * 1.6 * w }
        o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 6))
      }} />
      {/* Lyfið á beta-1-viðtökunum */}
      <Agnir n={HVID.length} litur={LYF} ljos={0.8} f={(i, _t, o) => { if (L.current < 0.03) return false; const v = HVID[i]; o.position.set(v[0], v[1] + 0.2, v[2] + 0.25); o.rotation.set(0, 0, 0.6 + i); o.scale.setScalar(1.3 * L.current) }}><capsuleGeometry args={[0.075, 0.16, 8, 14]} /></Agnir>
    </group>
    {/* Berkjan með beta-2-viðtökum */}
    <group position={B}>
      <Berkja thr={thr} />
      {BVID.map((p, i) => <group key={i} position={p} scale={0.17}><mesh geometry={gv.mark} material={ev} raycast={() => null} /><Skurdur g={gv.mark_flotur} litur="#b8dcf5" /></group>)}
      {/* Loftið niður í lungað */}
      <Agnir n={34} litur="#cfe4ff" ljos={0.5} r={0.07} f={(i, t, o) => {
        const opid = 1 - 0.6 * thr.current; if (i / 34 > opid) return false
        const u = (slembi(i, 1937) + t * (0.3 - 0.14 * thr.current)) % 1, a = slembi(i, 1938) * 6.283, r = slembi(i, 1939) * 0.42 * opid
        o.position.set(Math.cos(a) * r, 2.4 - u * 4.8, Math.sin(a) * r); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 6))
      }} />
      {/* Adrenalín að berkjunni */}
      <Agnir n={26} litur={ADR} ljos={0.9} r={0.085} f={(i, t, o) => {
        const v = BVID[i % BVID.length], u = (slembi(i, 1940) + t * 0.22) % 1, stopp = L.current > slembi(i, 1941), k = mjuk(0.05, stopp ? 0.5 : 0.62, u)
        o.position.set(lerp(v[0] + 3.2 + slembi(i, 1942) * 1.6, v[0], k), lerp(v[1] + (slembi(i, 1943) - 0.5) * 3, v[1], k), v[2] + 0.3 + 0.7 * (1 - k))
        if (stopp) { const w = mjuk(0.55, 1, u); o.position.x += (slembi(i, 1944) + 0.1) * 2.2 * w; o.position.y += (slembi(i, 1945) - 0.5) * 1.8 * w }
        o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 6))
      }} />
      {/* Lyfið á beta-2-viðtökunum */}
      <Agnir n={BVID.length} litur={LYF} ljos={0.8} f={(i, _t, o) => { if (L.current < 0.03) return false; const v = BVID[i]; o.position.set(v[0] + 0.24, v[1], v[2] + 0.2); o.rotation.set(0, 0, 1.1 + i); o.scale.setScalar(1.3 * L.current) }}><capsuleGeometry args={[0.075, 0.16, 8, 14]} /></Agnir>
    </group>
    <Merki position={sima ? [H[0] - 0.1, H[1] + 2.35, 1.2] : [H[0] - 1.1, H[1] + 1.95, 1.2]} hlid={sima ? 0 : -60} texti="β1-viðtaki í hjarta" flokkur="lina" />
    <Merki position={sima ? [B[0] + 0.3, B[1] + 2.75, 0.9] : [B[0] + 0.95, B[1] + 2.5, 0.9]} hlid={sima ? 0 : 55} texti="β2-viðtaki í berkju" flokkur="lina" />
    <Merki position={sima ? [H[0] - 0.4, H[1] - 2.1, 1.2] : [H[0] - 0.2, H[1] - 2.5, 1.2]} texti={lyf ? 'Hægari sláttur' : 'Hraður sláttur'} flokkur={lyf ? 'fremst' : ''} />
    <Merki position={sima ? [B[0], B[1] - 2.9, 0.9] : [B[0] + 0.1, B[1] - 3.1, 0.9]} texti={lyf ? 'Loftið kemst verr niður' : 'Loftið kemst greitt niður'} flokkur={lyf ? 'fremst' : ''} />
  </group>
}

/* ---------- Blóðsykurinn: glýkógen í lifrarfrumu ---------- */
const KORN: P3[] = Array.from({ length: 18 }, (_, i) => { const a = slembi(i, 1946) * 6.283, r = 0.35 + slembi(i, 1947) * 1.0; return [-1.35 + Math.cos(a) * r * 1.15, 0.1 + Math.sin(a) * r * 0.9, 0.25 + slembi(i, 1948) * 0.45] })
/** Blóðsykurinn fellur og nær sér aftur, hægar með lyfinu. */
const sykurlina = (u: number, l: number) => Math.min(1, 1 - mjuk(0.06, 0.3, u) + mjuk(0.34, 0.34 + lerp(0.26, 0.66, l), u)) * 0.9 + 0.1
const LN = 80
const AED = 3.35

export function Sykurinn({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), gv = useNet('mark-propranolol'), L = useMjukt(lyf ? 1 : 0, 0.8), T = useTimi(lyf)
  const ev = useVef({ a: '#8fc0e8', b: '#2f5a8a', tid: 2.4, hryf: 0.03 })
  const blod = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#d4707c', roughness: 0.3, clearcoat: 0.6, transparent: true, opacity: 0.32, side: THREE.DoubleSide, depthWrite: false }), [])
  const vid: P3 = [-0.75, 2.05, 0.35], los = useRef(1)
  useFrame(() => { los.current = 1 - 0.78 * L.current * mjuk(0.5, 2.8, T.current) })
  return <group position={sima ? [0.15, 1, 0] : [1.3, 0.45, 0]} scale={sima ? 0.52 : 0.84}>
    <OpinFruma w={5} h={4.2} a="#c88f6a" b="#8a5538" himna="#f0c49a" />
    <Kjarni p={[1.15, -1.1, 0.2]} r={0.6} />
    {/* Glýkógenkornin */}
    <Agnir n={KORN.length} litur="#cfe08a" f={(i, t, o) => { const k = 1 - los.current; o.position.set(KORN[i][0], KORN[i][1] + 0.03 * Math.sin(t + i), KORN[i][2]); o.rotation.set(i, i * 1.7, 0); o.scale.setScalar(0.5 + 0.55 * k) }}><icosahedronGeometry args={[0.2, 2]} /></Agnir>
    {/* Háræðin sem sykurinn fer í */}
    <group position={[AED, -0.1, 0.3]}>
      <mesh material={blod} renderOrder={3} raycast={() => null}><cylinderGeometry args={[0.6, 0.6, 5.6, 40, 1, true]} /></mesh>
      <Agnir n={18} litur="#e06a74" ljos={0.35} r={0.17} f={(i, t, o) => { const u = (slembi(i, 1957) + t * 0.12) % 1, a = slembi(i, 1958) * 6.283; o.position.set(Math.cos(a) * 0.3, 2.6 - u * 5.2, Math.sin(a) * 0.3); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 6)) }} />
    </group>
    {/* Viðtakinn efst á frumuhimnunni */}
    <group position={vid} scale={0.26} rotation={[0, 0, 0]}><mesh geometry={gv.mark} material={ev} raycast={() => null} /><Skurdur g={gv.mark_flotur} litur="#b8dcf5" /></group>
    {/* Adrenalín að viðtakanum */}
    <Agnir n={22} litur={ADR} ljos={0.9} r={0.085} f={(i, t, o) => {
      const u = (slembi(i, 1949) + t * 0.24) % 1, stopp = L.current > slembi(i, 1950), k = mjuk(0.05, stopp ? 0.52 : 0.66, u)
      o.position.set(lerp(vid[0] - 1.6 + slembi(i, 1951) * 3.4, vid[0], k), lerp(vid[1] + 2.6 + slembi(i, 1952) * 1.2, vid[1] + 0.3, k), vid[2] + 0.4 + 0.7 * (1 - k))
      if (stopp) { const w = mjuk(0.55, 1, u); o.position.x += (slembi(i, 1953) - 0.5) * 2.4 * w; o.position.y += (slembi(i, 1954) + 0.1) * 1.6 * w }
      o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 6))
    }} />
    {/* Lyfið í viðtakanum */}
    <Agnir n={3} litur={LYF} ljos={0.8} f={(i, _t, o) => { if (L.current < 0.03) return false; o.position.set(vid[0] + (i - 1) * 0.07, vid[1] + 0.24 + i * 0.02, vid[2] + 0.3); o.rotation.set(0, 0, 0.8 + i); o.scale.setScalar(1.2 * L.current) }}><capsuleGeometry args={[0.075, 0.16, 8, 14]} /></Agnir>
    {/* Sykur úr korninu og út í blóðið */}
    <Agnir n={34} litur={SYKUR} ljos={0.65} r={0.09} f={(i, t, o) => {
      if (i / 34 > los.current) return false
      const q = KORN[i % KORN.length], u = (slembi(i, 1955) + t * 0.18) % 1, y = lerp(q[1], -1 + slembi(i, 1956) * 2.4, u)
      o.position.set(lerp(q[0], AED, u), y + 0.5 * Math.sin(Math.PI * u), lerp(q[2], 0.3, u))
      o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 5))
    }} />
    {/* Línurit af blóðsykrinum */}
    <group position={[-0.5, -3.45, 0.8]}>
      <Agnir n={LN - 1} litur="#ffd9cf" ljos={1.1} f={(i, _t, o) => {
        const br = 5 / LN, y0 = sykurlina(i / LN, L.current) * 1.1, dy = sykurlina((i + 1) / LN, L.current) * 1.1 - y0
        o.position.set(-2.5 + (i + 0.5) * br, y0 - 0.6 + dy / 2, 0); o.rotation.set(0, 0, Math.atan2(dy, br) - Math.PI / 2); o.scale.set(1, Math.hypot(br, dy) + 0.02, 1)
      }}><cylinderGeometry args={[0.03, 0.03, 1, 8]} /></Agnir>
      <Merki position={sima ? [1.3, -1.35, 0] : [2.6, 0.1, 0]} hlid={sima ? 0 : 60} texti={lyf ? 'Hækkunin kemur seinna' : 'Sykurinn nær sér fljótt'} flokkur={lyf ? (sima ? 'fremst' : 'lina fremst') : (sima ? '' : 'lina')} />
    </group>
    <Merki position={[vid[0] - 0.35, vid[1] + 0.5, 0.9]} hlid={-65} texti={lyf ? 'Lyfið situr í β2-viðtaka' : 'β2-viðtaki'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    <Merki position={[-2.2, -1.25, 0.9]} hlid={-60} texti="Glýkógen" flokkur="lina" />
    {!sima && <Merki position={[AED + 0.75, 2.05, 0.9]} hlid={55} texti="Háræð" flokkur="lina daufur" />}
    <Merki position={[0.9, -2.75, 0.9]} texti={lyf ? 'Minna af sykri út í blóðið' : 'Sykur fer út í blóðið'} flokkur={lyf ? 'fremst' : ''} />
  </group>
}
