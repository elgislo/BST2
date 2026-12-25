/** Senur róandi taflna: eftirlíkingin, dagatalið þar sem efnið safnast upp og taugarnar sem missa bremsuna. Allt er eigin smíð. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useGler } from '../hormon/Ahrif'
import { useNet } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { useMjor, useVaegi, type Senulisti } from './Senur'
import { BORKUR, HS, Minnid, MS } from './SenurAf'
import { Ondun } from './SenurOp'

type P3 = [number, number, number]
const lerp = THREE.MathUtils.lerp, RO = '#8fb4ff', ANNAD = '#c79bff', FENT = '#ff5a4a'

/* ---------- Taflan: þrjár töflur sem líta eins út ---------- */
const TOFLUR = [{ x: -2.75, c: RO, n: 'Rétta lyfið' }, { x: 0, c: ANNAD, n: 'Óþekkt efni' }, { x: 2.75, c: FENT, n: 'Fentanýl' }]
/** Snið töflunnar frá miðju og út. Skoran er dæld eftir miðjunni ofan á. */
const SNID = [[0.001, -0.36], [0.85, -0.33], [1.02, -0.22], [1.08, -0.1], [1.08, 0.1], [1.02, 0.22], [0.85, 0.33], [0.001, 0.36]]
function halfTafla() {
  const g = new THREE.LatheGeometry(SNID.flatMap(([r, y], i) => i ? [new THREE.Vector2(lerp(SNID[i - 1][0], r, 0.5), lerp(SNID[i - 1][1], y, 0.5)), new THREE.Vector2(r, y)] : [new THREE.Vector2(r, y)]), 60, -Math.PI / 2, Math.PI); g.computeVertexNormals(); return g
}
function Taflan({ st }: { st: number }) {
  const mjor = useMjor(), v = useVaegi(st), g = useMemo(halfTafla, []), aftari = useRef<(THREE.Group | null)[]>([]), fremri = useRef<(THREE.Group | null)[]>([])
  const sar = useMemo(() => { const s = new THREE.Shape(); SNID.forEach(([r, y], i) => (i ? s.lineTo(r, y) : s.moveTo(r, y))); [...SNID].reverse().forEach(([r, y]) => s.lineTo(-r, y)); return new THREE.ShapeGeometry(s) }, [])
  const efni = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#7d8db3', roughness: 0.8, clearcoat: 0.08, envMapIntensity: 0.25, side: THREE.DoubleSide }), []), innra = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#8e98b4', roughness: 0.95, envMapIntensity: 0.2, side: THREE.DoubleSide }), [])
  useFrame(({ clock }) => {
    const b = v.b.current, t = clock.elapsedTime
    aftari.current.forEach((o, i) => { if (!o) return; o.rotation.set(lerp(1.02, 0.1, b), 0, 0.02 * Math.sin(t * 0.8 + i)); o.position.set(0, 0.55 * b, -0.2 * b) })
    fremri.current.forEach((o) => { if (!o) return; o.rotation.set(lerp(1.02, 1.25, b), 0, 0); o.position.set(0, -1.25 * b, 0.5 * b) })
  })
  return (
    <group position={mjor ? [0, 0.85, 0] : [0.9, 0.15, 0]} scale={mjor ? 0.5 : 0.95}>
      {TOFLUR.map(({ x, c, n }, k) => <group key={n} position={[x, 0, 0]}>
        <group ref={(o) => { aftari.current[k] = o }}>
          <mesh geometry={g} material={efni} rotation={[0, Math.PI, 0]} raycast={() => null} />
          <mesh geometry={sar} material={innra} raycast={() => null} />
          <mesh position={[0, 0.355, -0.02]} raycast={() => null}><boxGeometry args={[1.75, 0.012, 0.035]} /><meshStandardMaterial color="#3f4a68" /></mesh>
          {/* Virka efnið sést aðeins í sárinu þegar taflan er brotin. */}
          <Agnir n={64} litur={c} ljos={0.55} r={0.052} f={(i, _t, o) => { if (slembi(i, 3) > v.b.current) return false; const px = (slembi(i, k * 5 + 1) * 2 - 1) * 0.95, h = Math.abs(px) > 0.8 ? 0.16 : 0.28; o.position.set(px, (slembi(i, k * 5 + 2) * 2 - 1) * h, 0.02) }} />
        </group>
        <group ref={(o) => { fremri.current[k] = o }}><mesh geometry={g} material={efni} raycast={() => null} /><mesh geometry={sar} material={innra} raycast={() => null} /></group>
        {st === 1 && <Merki position={[0, 1.5, 0]} texti={n} flokkur={k ? 'fremst' : ''} />}
      </group>)}
      {st === 0 && <Merki position={[0, 1.6, 0]} texti="Hver þeirra er úr apóteki?" flokkur="fremst" />}
    </group>
  )
}

/* ---------- Dagatalið: niðurbrotsefnið safnast upp ---------- */
/** Magn eftir hvern dag. Helmingunartíminn er 60 klukkustundir, eins og hjá nordíazepami. */
const EFTIR = 0.5 ** (24 / 60), DAGAR = 28
const magn = (tekin: (d: number) => boolean) => { let m = 0; return Array.from({ length: DAGAR }, (_, d) => { m = m * EFTIR + (tekin(d) ? 1 : 0); return m }) }
const TAKA = [(d: number) => d === 0, () => true, (d: number) => d < 14], MAGN = TAKA.map(magn)
function Dagatal({ st }: { st: number }) {
  const mjor = useMjor(), v = useVaegi(st), l = useMemo(() => [new THREE.Color('#5b78c8'), new THREE.Color('#b58bff'), new THREE.Color('#ff5f6a')], [])
  const h = (d: number) => MAGN[0][d] * v.a.current + MAGN[1][d] * v.b.current + MAGN[2][d] * v.c.current, stad = (d: number, y = 0): P3 => [(d % 7 - 3) * 0.92, y, (Math.floor(d / 7) - 1.5) * 1.2], H = 0.36
  return (
    <group position={mjor ? [0.12, 0.65, 0] : [1, -0.35, 0]} scale={mjor ? 0.52 : 0.95} rotation={[0.66, mjor ? 0 : -0.16, 0]}>
      <mesh position={[0, -0.09, 0]} receiveShadow raycast={() => null}><boxGeometry args={[6.9, 0.12, 5.1]} /><meshPhysicalMaterial color="#262238" roughness={0.6} clearcoat={0.25} /></mesh>
      <Agnir n={DAGAR} litur="#3a3554" ljos={0.1} f={(d, _t, o) => { o.position.set(...stad(d, -0.01)) }}><boxGeometry args={[0.8, 0.05, 1.05]} /></Agnir>
      <Agnir n={DAGAR} litur="#fff" lita={(d, c) => { const u = Math.min(1, h(d) / 4.1); if (u < 0.5) c.copy(l[0]).lerp(l[1], u * 2); else c.copy(l[1]).lerp(l[2], u * 2 - 1) }} f={(d, t, o) => { const y = Math.max(0.02, h(d) * H * (1 + 0.012 * Math.sin(t * 2 + d))); o.position.set(...stad(d, y / 2 + 0.02)); o.position.z -= 0.12; o.scale.set(1, y, 1) }}><cylinderGeometry args={[0.27, 0.27, 1, 36]} /></Agnir>
      {/* Taflan sem er tekin þann daginn. */}
      <Agnir n={DAGAR} litur="#a9b6d6" ljos={0.05} f={(d, _t, o) => { const m = (TAKA[0](d) ? v.a.current : 0) + v.b.current + (TAKA[2](d) ? v.c.current : 0); if (m < 0.03) return false; o.position.set(...stad(d, 0.06)); o.position.z += 0.36; o.scale.setScalar(Math.min(1, m)) }}><cylinderGeometry args={[0.13, 0.13, 0.08, 24]} /></Agnir>
      {[0, 1, 2, 3].map((k) => <Merki key={k} position={[-3.75, 0, (k - 1.5) * 1.2]} texti={mjor ? `${k + 1}.` : `Vika ${k + 1}`} flokkur="daufur" />)}
      {st === 0 && <Merki position={stad(3, 0.5)} hlid={mjor ? 10 : 70} texti="Enn til staðar eftir þrjá daga" flokkur="lina fremst" />}
      {st === 1 && <Merki position={stad(13, 1.55)} hlid={mjor ? 0 : 50} texti="Um fjórfalt magn" flokkur="lina fremst" />}
      {st === 2 && <Merki position={stad(15, 0.95)} hlid={mjor ? 10 : -80} texti="Hættir hér" flokkur="lina fremst" />}
    </group>
  )
}

/* ---------- Bremsan: taugafrumur í berkinum ---------- */
const NT = 230, TAUGAR = Array.from({ length: NT }, (_, i): P3 => { const a = Math.acos(1 - 2 * (0.06 + 0.56 * slembi(i, 31))), b = slembi(i, 32) * 6.283; return HS(0.51 * Math.sin(a) * Math.cos(b), 7.02 + 0.45 * Math.cos(a), -0.1 + 0.67 * Math.sin(a) * Math.sin(b)) })
const NR = 170, NB = 90
function Bremsan({ st }: { st: number }) {
  const mjor = useMjor(), v = useVaegi(st), net = useNet('heili'), gler = useGler('#b9a4e8', 0.4), T = useRef(0), l = useMemo(() => ({ dimm: new THREE.Color('#3b3a5e'), ljos: new THREE.Color('#ffe07a'), raud: new THREE.Color('#ff4030') }), [])
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05) })
  /** Virkni frumu i: dreifðir neistar, strjálir neistar eða bylgja sem fer um allan heilann í takt. */
  const neisti = (i: number, r: number, t: number) => Math.exp(-((((t * r + slembi(i, 33) * 7) % 1) / 0.13) ** 2))
  const virkni = (i: number, t: number) => v.a.current * neisti(i, 0.32, t) + 0.55 * v.b.current * neisti(i, 0.12, t) + v.c.current * Math.max(0, Math.sin(t * 7 - TAUGAR[i][2] * 0.28)) ** 3
  const lina = (t: number) => v.a.current * 0.13 * (Math.sin(t * 9) + Math.sin(t * 14.3 + 1) + 0.7 * Math.sin(t * 23)) + v.b.current * 0.1 * (Math.sin(t * 4) + 0.5 * Math.sin(t * 7.1)) + v.c.current * 0.62 * Math.sign(Math.sin(t * 7)) * Math.abs(Math.sin(t * 7)) ** 2.4
  return (
    <group position={mjor ? [0, 0.95, 0] : [0.9, 0.5, 0]} scale={mjor ? 0.46 : 0.92}>
      <group rotation={[0.1, -0.95, 0]}>
        <group scale={MS} position={[0, -7 * MS, 0.08 * MS]}>{BORKUR.map((n) => net[n] && <mesh key={n} geometry={net[n]} material={gler} renderOrder={6} raycast={() => null} />)}</group>
        <Agnir n={NT} litur="#fff" lita={(i, c) => { const m = virkni(i, T.current); c.copy(l.dimm).lerp(v.c.current > 0.5 ? l.raud : l.ljos, Math.min(1, m)) }} f={(i, _t, o) => { o.position.set(...TAUGAR[i]); o.scale.setScalar(0.65 + 0.75 * Math.min(1.1, virkni(i, T.current))) }}><sphereGeometry args={[0.085, 14, 10]} /></Agnir>
        {/* GABA-viðtakarnir. Þeim fækkar við daglega notkun og þeir koma ekki strax aftur. */}
        <Agnir n={NB} litur="#6fe08a" ljos={0.55} f={(i, _t, o) => { if (slembi(i, 34) > 1 - 0.62 * (v.b.current + v.c.current)) return false; const p = TAUGAR[i]; o.position.set(p[0] * 1.06, p[1] * 1.06 + 0.13, p[2] * 1.03) }}><octahedronGeometry args={[0.085, 0]} /></Agnir>
        <Agnir n={70} litur={RO} ljos={0.6} r={0.06} f={(i, t, o) => { if (slembi(i, 35) > v.b.current) return false; const p = TAUGAR[(i * 3) % NT], a = t * 0.6 + i; o.position.set(p[0] * 1.08 + 0.14 * Math.cos(a), p[1] * 1.08 + 0.1 * Math.sin(a * 1.3), p[2] * 1.04 + 0.14 * Math.sin(a)) }} />
      </group>
      {/* Heilaritið undir heilanum er teiknað eftir sama takti. */}
      <Agnir n={NR} litur="#8fe0ff" ljos={0.4} r={0.036} f={(i, _t, o) => { o.position.set(-3.1 + (i / NR) * 6.2, -2.75 + lina(T.current - (NR - i) * 0.018), 0.5) }} />
      <Merki position={[-3.1, -2.2, 0.5]} texti="Heilarit" flokkur="daufur" />
      <Merki position={[1.2, 1.75, 1]} hlid={mjor ? 10 : 80} texti={['Róleg og dreifð virkni', 'Færri GABA-viðtakar', 'Frumurnar skjóta í takt'][st]} flokkur={st ? 'lina fremst' : 'lina'} />
    </group>
  )
}

export const SENUR_RO: Senulisti = {
  taflan: { S: Taflan, horn: { fra: [0.9, 1.1, 13.4], a: [0.6, 0, 0] } },
  dagatal: { S: Dagatal, horn: { fra: [0.9, 1.6, 13.6], a: [0.6, 0, 0] } },
  bremsan: { S: Bremsan, horn: { fra: [1, 0.9, 13.8], a: [0.6, 0, 0] } },
  minnidRo: { S: ({ st }) => <Minnid st={st} efni={RO} />, horn: { fra: [1, 1.2, 14.2], a: [0.5, 0.1, 0] } },
  ondunRo: { S: ({ st }) => <Ondun st={st} efni={RO} />, horn: { fra: [1.4, 0.9, 13.4], a: [0.9, 0.05, 0] } },
}
