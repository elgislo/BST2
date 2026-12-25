import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Nyrungur, NYRA, type EfniId } from '../../nyru/Nyrungur'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../sena'
import { aedarlag } from './sameiginlegt/aedar'
import { lerp, type P3 } from './sameiginlegt/grunnur'
import { HJH, HK, Hjartahluti } from './sameiginlegt/hjarta'
import { Kurfa } from './sameiginlegt/kurfa'

const LYF = '#59dbe6', NA = '#ffa06a', KALK = '#cfc6a8', SALTVATN: EfniId[] = ['natrium', 'vatn']

/* ---------- Nýrungurinn með stíflaða ferju í bugapíplu fjær ---------- */
export function Fjarpiplan({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), [gildi, setGildi] = useState<boolean | null>(null)
  useEffect(() => { NYRA.syki = false; NYRA.adh = 0.8; NYRA.a = 0.8; NYRA.fjaer = lyf ? 1 : 0; setGildi(lyf); return () => { NYRA.fjaer = -1; NYRA.adh = 0.5 } }, [lyf])
  return <group position={sima ? [-0.35, 1.75, 0] : [0.75, 0.42, 0]} scale={sima ? 0.4 : 0.535}>
    {gildi !== null && <Nyrungur key={String(gildi)} efni={SALTVATN} vatnslag />}
    <Merki position={[2.7, 5.4, 0.4]} texti={lyf ? 'Ferjan er stífluð' : 'Bugapípla fjær tekur salt'} flokkur="fremst" />
    {!sima && <Merki position={[-0.9, 5.4, 0.4]} texti="Bugapípla nær" flokkur="daufur" />}
  </group>
}

/** Hve mikið af natríum sem síast fer út með þvagi. */
export function Saltid() {
  const L: [string, number, string, string][] = [['Án lyfs', 0.6, 'innan við 1%', '#c9b8ac'], ['Hýdróklórtíazíð', 5, 'mest 5%', LYF], ['Fúrósemíð', 25, '15 til 25%', '#ffd24a']]
  return <svg viewBox="0 0 340 122" className="ferilgraf" role="img" aria-label="Hlutfall natríum sem síast og fer út með þvagi: innan við eitt prósent án lyfs, mest fimm prósent með hýdróklórtíazíði og 15 til 25 prósent með fúrósemíði.">
    {L.map(([n, v, t, c], i) => <g key={n}><text x="112" y={26 + i * 32} textAnchor="end">{n}</text><rect x="120" y={12 + i * 32} width={v * 5.2} height="20" rx={Math.min(5, v * 2)} style={{ fill: c }} /><text x={128 + v * 5.2} y={26 + i * 32} style={{ fill: c }}>{t}</text></g>)}
    <text x="120" y="117">Natríum sem fer út með þvagi</text>
  </svg>
}

/* ---------- Fyrst minnkar blóðið, seinna slakna æðarnar ---------- */
const AX = -2.9, AL = 6.4, N = 110
const kula = (i: number, k: number): P3 => { const a = slembi(i, k) * 6.283, d = Math.sqrt(slembi(i, k + 1)); return [Math.cos(a) * d, Math.sin(a) * d, slembi(i, k + 2)] }
export function Timabil({ lyf: seinna }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('hjarta'), L = useMjukt(seinna ? 1 : 0, 0.45), s = useRef({ sl: 0, ga: 0 }), t = useRef(0), ae = useRef<THREE.Group>(null)
  const geo = useMemo(() => [aedarlag(1, 1.08), aedarlag(1.08, 1.45)].map((q) => q.scale(AL / 13, 1, 1).rotateZ(Math.PI / 2).rotateY(-0.35)), []), a = useVef({ a: '#eaa596', b: '#b8605c', tid: 2.4, hryf: 0.012, gljai: 0.7, tvihlida: true }), b = useVef({ a: '#c8564e', b: '#7a2430', tid: 5, hryf: 0.04, gljai: 0.35, tvihlida: true })
  const R = () => lerp(0.62, 1.12, L.current)
  useFrame((_, dt) => {
    t.current += Math.min(dt, 0.05); const q = t.current % 0.9, bol = mjuk(0.12, 0.26, q) - mjuk(0.38, 0.6, q)
    s.current.sl = lerp(0.05, 0.12, L.current) * bol; s.current.ga = 0.05 * (mjuk(0, 0.08, q) - mjuk(0.12, 0.24, q)); const r = R() * (1 + 0.025 * bol); ae.current?.scale.set(r, 1, r)
  })
  return <group position={sima ? [0.1, 1.05, 0] : [0.85, 0.05, 0]} scale={sima ? 0.42 : 0.78}>
    <group position={[AX, -0.1, 0]}><group ref={ae}>{geo.map((x, i) => <mesh key={i} geometry={x} material={[a, b][i]} raycast={() => null} />)}</group>
      <Agnir n={N} litur="#d02a32" ljos={0.12} f={(i, tt, o) => {
        if (i > lerp(34, N, L.current)) return false; const p = kula(i, 1890), v = (p[2] + tt * 0.16) % 1, r = R() - 0.24
        o.position.set(p[0] * r, (0.5 - v) * AL, p[1] * r * 0.8); o.rotation.set(tt * 0.6 + i, i * 2, 0); o.scale.set(0.23, 0.09, 0.23).multiplyScalar(Math.min(1, v * 10, (1 - v) * 10))
      }}><sphereGeometry args={[1, 20, 14]} /></Agnir></group>
    {/* Blóðið sem hjartað dælir út í æðina */}
    <Agnir n={36} litur="#d02a32" ljos={0.12} f={(i, tt, o) => {
      if (i > lerp(11, 36, L.current)) return false; const v = (slembi(i, 1893) + tt * 0.22) % 1, d = (slembi(i, 1894) - 0.5) * 0.5
      o.position.set(lerp(2.15, AX, v) + d * 0.5, 2.3 + Math.sin(v * Math.PI) * 1.2 + v * 0.6 + d * 0.8, 1.1 - 0.4 * v); o.rotation.set(tt + i, i, 0); o.scale.set(0.2, 0.08, 0.2).multiplyScalar(Math.min(1, v * 6, (1 - v) * 6))
    }}><sphereGeometry args={[1, 18, 12]} /></Agnir>
    <group position={[2.35, -0.1, 0]} rotation={[0.05, -0.1, 0]}><group scale={HK * 0.86}>{Object.keys(HJH).filter((n) => g[n] && !/^lungna.*aedar/.test(n)).map((n) => <Hjartahluti key={n} g={g[n]} n={n} s={s} />)}</group></group>
    <Merki position={[AX, -3.9, 0.6]} texti={seinna ? 'Æðin slaknar' : 'Minna blóð í æðinni'} flokkur="fremst" />
    <Merki position={[2.25, -3.9, 0.6]} texti={seinna ? 'Hjartað dælir eins og áður' : 'Hjartað dælir minna'} />
  </group>
}
const DAELING = (v: number) => 0.92 - 0.42 * (mjuk(0, 4, v) - mjuk(12, 24, v)), VIDNAM = (v: number) => 0.74 - 0.44 * mjuk(9, 28, v)
export const Manudir = ({ lyf }: Senueigindi) => <Kurfa v={lyf ? 32 : 6} max={36} linur={[{ f: DAELING, litur: '#ff8a7a', nafn: 'Dæling hjartans' }, { f: VIDNAM, litur: LYF, nafn: 'Viðnám í æðum' }]} lysing="Dæling hjartans minnkar fyrstu vikurnar og nær sér svo aftur. Viðnám í æðum lækkar seinna og helst lágt" vinstri="Byrjun" haegri="9 mánuðir" />

/* ---------- Bugapípla nær: natríum er tekið til baka og kalkið fylgir með ---------- */
const PL = 9.6, PR = 1.35, BY = -2.95
export function Kalkid({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.5)
  const g = useMemo(() => {
    const op = (r0: number, r1: number, l: number, a0: number, a1: number) => { const s = new THREE.Shape(); s.absarc(0, 0, r1, a0, a1, false); s.absarc(0, 0, r0, a1, a0, true); s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: l, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 3, curveSegments: 72, steps: 1 }).translate(0, 0, -l / 2).rotateY(Math.PI / 2) }
    return { veggur: op(PR, PR + 0.52, PL, Math.PI + 0.72, 3 * Math.PI - 0.9), blod: new THREE.CylinderGeometry(0.62, 0.62, PL + 1.4, 48, 1, true).rotateZ(Math.PI / 2) }
  }, [])
  const e = useVef({ a: '#e0a184', b: '#94523f', tid: 2.6, hryf: 0.03, gljai: 0.45, tvihlida: true }), kj = useVef({ a: '#8a62b8', b: '#4c2f7a', tid: 3, hryf: 0.02, gljai: 0.4 }), gler = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#d8505a', transparent: true, opacity: 0.3, roughness: 0.25, clearcoat: 0.6, depthWrite: false, side: THREE.DoubleSide }), [])
  /** Ögn i fer inn vinstra megin. Ef hún er tekin til baka fer hún út um vegginn við x0 og niður í blóðið. */
  const leid = (i: number, t: number, o: THREE.Object3D, k: number, hlutf: number) => {
    const u = (slembi(i, k) + t * 0.055) % 1, til = slembi(i, k + 1) < hlutf, x0 = lerp(0.14, 0.86, slembi(i, k + 2)), a = slembi(i, k + 3) * 6.283, d = Math.sqrt(slembi(i, k + 4)) * 0.95, y = Math.sin(a) * d, z = Math.cos(a) * d * 0.7 + 0.15, x = (u - 0.5) * PL
    const w = til ? mjuk(x0, x0 + 0.13, u) : 0; o.position.set(x + 0.04 * Math.sin(t * 2 + i), lerp(y, BY + (slembi(i, k + 5) - 0.5) * 0.7, w) + 0.04 * Math.cos(t * 1.7 + i), lerp(z, 0.75, Math.sin(w * Math.PI) * 0.6)); o.scale.setScalar(Math.min(1, u * 14, (1 - u) * 14))
  }
  return <group position={sima ? [0.2, 1.15, 0] : [0.8, 0.35, 0]} rotation={[0.12, -0.12, 0]} scale={sima ? 0.4 : 0.74}>
    <mesh geometry={g.veggur} material={e} raycast={() => null} />
    {Array.from({ length: 9 }, (_, i) => <mesh key={i} position={[(i - 4) * 1.05, -1.07, 1.26]} scale={[1.2, 0.8, 0.45]} material={kj} raycast={() => null}><sphereGeometry args={[0.2, 24, 18]} /></mesh>)}
    <mesh geometry={g.blod} position={[0, BY, 0]} material={gler} renderOrder={4} raycast={() => null} />
    <Agnir n={22} litur="#d02a32" ljos={0.12} f={(i, t, o) => { const u = (slembi(i, 1895) + t * 0.05) % 1; o.position.set((0.5 - u) * (PL + 1), BY + (slembi(i, 1896) - 0.5) * 0.7, -0.15); o.rotation.set(t * 0.5 + i, i, 0); o.scale.set(0.2, 0.08, 0.2).multiplyScalar(Math.min(1, u * 10, (1 - u) * 10)) }}><sphereGeometry args={[1, 18, 12]} /></Agnir>
    <Agnir n={70} litur={NA} ljos={0.4} r={0.095} f={(i, t, o) => leid(i, t, o, 1900, lerp(0.62, 0.84, L.current))} />
    <Agnir n={44} litur={KALK} ljos={0.02} r={0.15} f={(i, t, o) => leid(i, t, o, 1910, lerp(0.6, 0.88, L.current))}><icosahedronGeometry args={[0.15, 0]} /></Agnir>
    <Merki position={[-3.2, 2.3, 0.5]} texti="Bugapípla nær" />
    <Merki position={[3.1, 2.3, 0.5]} texti={lyf ? 'Lítið kalk eftir' : 'Kalk heldur áfram'} flokkur="fremst" />
    <Merki position={[-2.6, -4, 0.5]} texti="Blóð" flokkur="daufur" />
    <Merki position={[1.6, -4, 0.5]} texti={lyf ? 'Meira kalk fer til baka' : 'Hluti fer til baka'} />
  </group>
}

/** NOSTONE: hlutfall fólks sem fékk nýja eða stærri steina á um þremur árum. */
export function Steinar() {
  const L: [string, number, string][] = [['Lyfleysa', 59, '#c9b8ac'], ['Minnsti skammtur', 59, LYF], ['Miðskammtur', 56, LYF], ['Stærsti skammtur', 49, LYF]]
  return <svg viewBox="0 0 340 134" className="ferilgraf" role="img" aria-label="Steinar komu aftur hjá 59 prósentum með lyfleysu, 59 prósentum með minnsta skammti, 56 prósentum með miðskammti og 49 prósentum með stærsta skammti. Munurinn var ekki marktækur.">
    {L.map(([n, v, c], i) => <g key={n}><text x="122" y={23 + i * 26} textAnchor="end">{n}</text><rect x="130" y={10 + i * 26} width={v * 2.7} height="18" rx="5" style={{ fill: c }} /><text x={138 + v * 2.7} y={23 + i * 26} style={{ fill: c }}>{v}%</text></g>)}
    <text x="130" y="128">Fengu steina aftur</text>
  </svg>
}
