import { useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Hlutaeigindi, Senueigindi } from '../sena'
import { type P3, lerp } from './sameiginlegt/grunnur'
import { Kurfa } from './sameiginlegt/kurfa'

const LYF = '#ff9a5c', BOD = '#ffe27a', JOD = '#b27cff'
const bol = (x: number, m: number, b: number) => Math.exp(-(((x - m) / b) ** 2))

/* ---------- Hringurinn: rafboð sem fer í hring í sleglunum og rekst á vef sem hefur ekki jafnað sig ---------- */
const N = 64, R = 2.5, HRING = 1.5, RITN = 260
/** Litir frumnanna: tilbúin, í boði og að jafna sig. */
const TILB = new THREE.Color('#c0566a'), BODL = new THREE.Color(BOD), BID = new THREE.Color('#6a3ad8')
const hornid = (i: number) => (i / N) * Math.PI * 2

export function Hringurinn({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), T = useTimi(lyf), L = useMjukt(lyf ? 1 : 0, 0.8)
  const grunnur = useVef({ a: '#3a1824', b: '#1e0a12', tid: 3, hryf: 0.02, gljai: 0.2 })
  const hringur = useMemo(() => new THREE.TorusGeometry(R, 0.26, 18, 120), [])
  /** fasi er staða boðsins á hringnum (0 til 1), bid hve stóran hluta hringsins fruman er að jafna sig. */
  const s = useRef({ fasi: 0, dautt: -1, bid: 0.55, sinus: 0 }), saga = useRef(new Float32Array(RITN)), safn = useRef(0)
  const [stig, setStig] = useState(0), s0 = useRef(0)
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), q = s.current, t = T.current
    if (!lyf) { q.dautt = -1; q.bid = 0.55 } else q.bid = lerp(0.55, 1.08, mjuk(0.6, 3.2, t))
    if (q.dautt < 0) {
      q.fasi += dt / HRING
      // Boðið deyr þegar vefurinn fyrir framan það hefur ekki jafnað sig frá síðustu umferð.
      if (q.bid >= 1) q.dautt = t
    }
    const dautt = q.dautt >= 0, eftir = dautt ? t - q.dautt : 0
    if (dautt && eftir > 1.4) q.sinus = (q.sinus + dt / 0.92) % 1
    safn.current += dt
    while (safn.current > 1 / 60) {
      safn.current -= 1 / 60; const S = saga.current; S.copyWithin(0, 1)
      // Hraður sleglataktur: breiðar bylgjur. Eftir það: eðlilegur taktur með P, QRS og T.
      const u = (q.fasi * 1) % 1
      S[RITN - 1] = !dautt ? 0.7 * Math.sin(u * Math.PI * 2 * 2) * (lyf ? 1 - 0.3 * mjuk(0.6, 3.2, t) : 1) : eftir < 1.4 ? 0 : 0.1 * bol(q.sinus, 0.1, 0.03) - 0.1 * bol(q.sinus, 0.3, 0.012) + 0.85 * bol(q.sinus, 0.33, 0.014) - 0.2 * bol(q.sinus, 0.37, 0.013) + 0.2 * bol(q.sinus, 0.62, 0.04)
    }
    const n = !lyf ? 0 : !dautt ? 1 : eftir < 1.4 ? 2 : 3
    if (n !== s0.current) { s0.current = n; setStig(n) }
  })
  /** Aldur frumu i: hve langt er síðan boðið fór framhjá, í umferðum. */
  const aldur = (i: number) => { const q = s.current, u = i / N; let a = (q.fasi - u + 1) % 1; if (q.dautt >= 0) a += (T.current - q.dautt) / HRING; return a }
  const litur = (i: number, c: THREE.Color) => {
    const q = s.current, a = aldur(i)
    if (q.dautt >= 0 && T.current - q.dautt > 1.4) { c.copy(TILB).lerp(BODL, 0.85 * bol(q.sinus, 0.33, 0.06)); return }
    if (a < 0.06) c.copy(BODL)
    else if (a < q.bid) c.copy(BID).lerp(TILB, mjuk(q.bid - 0.12, q.bid, a))
    else c.copy(TILB)
  }
  const fyrir = (i: number, o: THREE.Object3D) => { const h = hornid(i); o.position.set(Math.cos(h) * R, Math.sin(h) * R, 0.35); o.rotation.set(0, 0, h); o.scale.setScalar(1) }
  const hofud = () => { const h = s.current.fasi * Math.PI * 2; return [Math.cos(h) * R, Math.sin(h) * R] }
  return <group position={sima ? [0.9, 1.5, 0] : [0.9, 0.75, 0]} scale={sima ? 0.5 : 0.85}>
    <mesh geometry={hringur} material={grunnur} raycast={() => null} />
    {/* Frumurnar í hringnum, litaðar eftir því hvort þær geta tekið við boði */}
    <Agnir n={N} litur="#ffffff" ljos={0.35} lita={litur} f={(i, _t, o) => fyrir(i, o)}><boxGeometry args={[0.2, 0.82, 0.5]} /></Agnir>
    {/* Boðið sjálft */}
    <Agnir n={8} litur={BOD} ljos={1.3} r={0.11} f={(i, _t, o) => {
      if (s.current.dautt >= 0) return false
      const h = (s.current.fasi - i * 0.012) * Math.PI * 2; o.position.set(Math.cos(h) * R, Math.sin(h) * R, 0.75); o.scale.setScalar(1 - i * 0.1)
    }} />
    {/* Lyfið sest í frumurnar */}
    <Agnir n={28} litur={LYF} ljos={0.7} f={(i, t, o) => {
      const k = mjuk(0.1 + i * 0.05, 1.4 + i * 0.05, T.current) * L.current; if (k < 0.03) return false
      const h = hornid(Math.floor(slembi(i, 2090) * N)), a = i * 2.1
      o.position.set(lerp(Math.cos(a) * 5, Math.cos(h) * (R + 0.15 * Math.sin(t + i)), k), lerp(Math.sin(a) * 4, Math.sin(h) * R, k), lerp(2, 0.8, k))
      o.rotation.set(t * 0.4 + i, i, 0); o.scale.setScalar(0.9 * k)
    }}><capsuleGeometry args={[0.05, 0.12, 8, 14]} /></Agnir>
    {stig < 2 && <HofudMerki hofud={hofud} texti={stig ? 'Boðið' : 'Boðið fer í hring'} />}
    {stig === 2 && <Merki position={[0, R + 0.9, 0.6]} texti="Boðið rekst á vegg og deyr" flokkur="fremst" />}
    {stig === 3 && <Merki position={[0, R + 0.9, 0.6]} texti="Allur hringurinn fær boð í einu" flokkur="fremst" />}
    {!sima && <Merki position={[R * 0.72, -R * 0.72, 0.6]} hlid={50} texti="Fjólublátt: fruman er að jafna sig" flokkur="lina daufur" />}
    <Agnir n={RITN - 1} litur="#ffd9cf" ljos={1.1} f={(i, _t, o) => { const br = 8.2 / RITN, y0 = saga.current[i] * 0.95, dy = saga.current[i + 1] * 0.95 - y0, k = Math.min(1, i / 90); o.position.set(-4.1 + (i + 0.5) * br, -4.3 + y0 + dy / 2, 1.2); o.rotation.set(0, 0, Math.atan2(dy, br) - Math.PI / 2); o.scale.set(k, Math.hypot(br, dy) + 0.02, k) }}><cylinderGeometry args={[0.026, 0.026, 1, 8]} /></Agnir>
    <Merki key={stig} position={[-2.3, -3.4, 1.2]} texti={['Um 200 slög á mínútu', 'Frumurnar eru lengur að jafna sig', 'Hringurinn rofnar', 'Jafn taktur frá sínushnútnum'][stig]} flokkur={stig ? 'fremst' : ''} />
  </group>
}
/** Merki sem eltir boðið um hringinn. */
function HofudMerki({ hofud, texti }: { hofud: () => number[]; texti: string }) {
  const g = useRef<THREE.Group>(null)
  useFrame(() => { const [x, y] = hofud(); g.current?.position.set(x * 1.3, y * 1.3, 0.8) })
  return <group ref={g}><Merki position={[0, 0, 0]} texti={texti} flokkur="lina" /></group>
}

/* ---------- Joðið: ein tafla gefur skjaldkirtlinum margfalt meira joð en hann þarf ---------- */
const KIRT: P3 = [2.1, -0.2, 0], TAFLA: P3 = [-2.6, -0.2, 0.2], NJ = 75
export function Jod({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), T = useTimi(lyf), L = useMjukt(lyf ? 1 : 0, 0.7)
  const kirt = useVef({ a: '#a8485a', b: '#5a1c2c', tid: 3, hryf: 0.03, gljai: 0.4 }), tafla = useVef({ a: '#9a948a', b: '#5e5850', tid: 2, hryf: 0.01, gljai: 0.4 })
  const tg = useRef<THREE.Group>(null), heitt = useMemo(() => [new THREE.Color('#a8485a'), new THREE.Color('#d0683e')], [])
  useFrame((_, dt) => {
    if (tg.current) { tg.current.scale.setScalar(Math.max(0.001, L.current)); tg.current.rotation.y += dt * 0.3 }
    kirt.color.copy(heitt[0]).lerp(heitt[1], mjuk(2.5, 5, T.current) * L.current * (0.75 + 0.25 * Math.sin(T.current * 3)))
  })
  return <group position={sima ? [0.3, 1.2, 0] : [0.6, 0.4, 0]} scale={sima ? 0.62 : 1}>
    {/* Skjaldkirtillinn: tvö blöð og eiðið á milli */}
    <group position={KIRT}>
      {[-1, 1].map((x) => <mesh key={x} position={[x * 0.75, 0.15, 0]} rotation={[0, 0, x * 0.25]} scale={[0.55, 1.15, 0.45]} material={kirt} raycast={() => null}><sphereGeometry args={[1, 32, 24]} /></mesh>)}
      <mesh position={[0, -0.35, 0.05]} scale={[0.75, 0.3, 0.3]} material={kirt} raycast={() => null}><sphereGeometry args={[1, 24, 16]} /></mesh>
    </group>
    <group ref={tg} position={TAFLA}><mesh rotation={[Math.PI / 2, 0, 0]} material={tafla} raycast={() => null}><cylinderGeometry args={[0.85, 0.85, 0.36, 40]} /></mesh></group>
    {/* Án lyfs: eitt joðatóm úr fæðunni á viku */}
    <Agnir n={3} litur={JOD} ljos={0.6} r={0.13} f={(i, t, o) => {
      if (L.current > 0.5) return false
      const u = (t * 0.25 + i / 3) % 1; o.position.set(lerp(-3.4, KIRT[0], mjuk(0, 1, u)), lerp(1.6, KIRT[1] + 0.2, mjuk(0, 1, u)) + 0.4 * Math.sin(u * Math.PI), 0.6); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8))
    }} />
    {/* Með lyfi: joðið úr töflunni streymir að kirtlinum og safnast utan um hann */}
    <Agnir n={NJ} litur={JOD} ljos={0.6} r={0.11} f={(i, t, o) => {
      if (L.current < 0.05) return false
      const k = mjuk(0.4 + slembi(i, 2091) * 2.2, 1.6 + slembi(i, 2091) * 2.2, T.current), a = slembi(i, 2092) * 6.28, b = slembi(i, 2093) * 6.28
      const ux = TAFLA[0] + Math.cos(a) * 0.5 * slembi(i, 2094), uy = TAFLA[1] + Math.sin(a) * 0.5 * slembi(i, 2094)
      const vx = KIRT[0] + Math.cos(b) * (1.2 + 0.5 * slembi(i, 2095)), vy = KIRT[1] + Math.sin(b) * (1.35 + 0.4 * slembi(i, 2095))
      o.position.set(lerp(ux, vx, k) + 0.05 * Math.sin(t * 2 + i), lerp(uy, vy, k) + 1.1 * Math.sin(k * Math.PI), lerp(0.3, 0.7, k)); o.scale.setScalar(L.current)
    }} />
    <Merki position={[KIRT[0], KIRT[1] - 1.8, 0.4]} texti="Skjaldkirtill" flokkur="lina" />
    {lyf ? <Merki position={[TAFLA[0], TAFLA[1] - 1.4, 0.4]} texti="Ein tafla: um 75 mg af joði" flokkur="fremst" /> : <Merki position={[-3.2, 2.2, 0.4]} texti="Úr fæðunni: um 1 mg á viku" flokkur="fremst" />}
    {lyf && <Merki position={[KIRT[0], KIRT[1] + 2.1, 0.4]} texti="Kirtillinn fær margfalt of mikið" flokkur="lina" />}
  </group>
}

/* ---------- Vikurnar: lyfið safnast í vefina og hverfur hægt þegar því er hætt. Teiknað eftir lýsingu, ekki mæling. ---------- */
const VEFIR = (t: number) => (t < 20 ? 0.92 * (1 - Math.exp(-t / 3)) : 0.92 * (1 - Math.exp(-20 / 3)) * Math.exp(-(t - 20) / 10))
export const Vikur = ({ gildi: v }: Hlutaeigindi) => <Kurfa v={v} max={40} linur={[{ f: VEFIR, litur: LYF, nafn: 'Lyf í vefjum' }]} lysing="Amíódarón safnast í vefina á nokkrum vikum og hverfur hægt á mörgum mánuðum eftir að lyfinu er hætt" vinstri="Vika 0" haegri="Vika 40" mork={[[20, 'Lyfinu hætt']]} />
