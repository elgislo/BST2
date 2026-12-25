import { useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Bolfesta } from '../../aexlun/Egg'
import { hallaO, hallaP } from '../../aexlun/halli'
import { Hringrasin } from '../../aexlun/Hringur'
import { braut, ferd, FS, HK, Kona, Sadfrumur } from '../../aexlun/Liffaeri'
import { useTimi } from '../../sjukdomar/Senur'
import { useGler } from '../../hormon/Ahrif'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../sena'
import { lerp, type P3 } from './sameiginlegt/grunnur'

const LYF = '#6fe0d0'

/* ---------- LH-toppurinn: hringurinn gengur áfram án lyfs en bíður fyrir egglos með lyfi ---------- */
const BIDUR = 11.1
export function Toppurinn({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), [d, setD] = useState(8), T = useRef({ d: 8, s: 0, l: lyf })
  useFrame((_, dt) => {
    const t = T.current; if (t.l !== lyf) { t.l = lyf; t.d = Math.min(t.d, 8) }
    t.d += Math.min(dt, 0.05) * (lyf ? 1.1 : 1.5); t.d = lyf ? Math.min(BIDUR, t.d) : t.d % 28; t.s += dt; if (t.s > 0.12) { t.s = 0; setD(t.d) }
  })
  return <group position={sima ? [-0.12, 0.85, 0] : [0, 0, 0]} scale={sima ? 0.45 : 1}>
    <Hringrasin d={d} />
    <Agnir n={40} litur={LYF} ljos={0.6} f={(i, t, o) => { if (!lyf) return false; const u = (slembi(i, 1648) + t * 0.1) % 1, w = i % 2 ? -1 : 1; o.position.set(lerp(-0.45 + w * 3.2, -0.45 + (slembi(i, 1649) - 0.5) * 0.7, mjuk(0, 0.8, u)), lerp(3.9 - 1.3 * slembi(i, 1650), 3.3 + (slembi(i, 1651) - 0.5) * 0.4, mjuk(0, 0.8, u)), 0.75); o.rotation.set(i, t + i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }}><capsuleGeometry args={[0.055, 0.11, 8, 14]} /></Agnir>
    {!lyf && <Merki position={[4.7, 1.35, 0.4]} texti={`Dagur ${Math.max(1, Math.round(d))}`} flokkur="fremst" />}
    {!lyf && d > 12.2 && d < 14 && <Merki position={[1.5, 3.35, 0.7]} hlid={sima ? 0 : 60} texti="LH rýkur upp" flokkur={sima ? '' : 'lina'} />}
    {lyf && <Merki position={[1.5, 3.35, 0.7]} hlid={sima ? 0 : 60} texti={d < BIDUR - 0.1 ? 'Levónorgestrel' : 'LH rýkur ekki upp'} flokkur={sima ? 'fremst' : 'lina fremst'} />}
    {lyf && d >= BIDUR - 0.1 && <Merki position={[4.7, 1.35, 0.4]} texti="Eggið bíður" flokkur="" />}
  </group>
}

/* ---------- Kapphlaupið: sáðfrumur lifa í nokkra daga en eggið aðeins í einn ---------- */
const SB = braut([[1.42, -1.2, 0.08], [1.85, -1.1, 0.06], [2.35, -1.02, 0.06], [3.2, -1, -0.02], [4.1, -0.85, -0.17], [5, -0.35, -0.28], [5.72, 0.55, -0.3], [5.98, 1.65, -0.2]])
const EB = braut([[3.73, 1.85, 0.1], [3.4, 1.55, 0.55], [3.02, 1.55, 0.75], [2.9, 2, 0.7], [3.02, 2.45, 0.6], [3.28, 2.87, 0.5], [3.95, 3.35, 0.4], [4.85, 3.3, 0.2], [5.62, 2.7, -0.02], [5.9, 2.05, -0.15]])
const LOTA = 20, NSAD = 16, MIDJA = hallaP([4.35, 1.15, 0], HK), KONA: P3 = [0.35, 2.55, -0.3]
/** lyf: taflan er tekin eftir egglos. Annars er hún tekin fyrir egglos og eggið bíður í eggbúinu. */
export function Timinn({ lyf: eftir }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), T = useTimi(eftir), e = useRef<THREE.Group>(null), gler = useGler('#ffe2c8', 1.1), ok = useRef<THREE.MeshPhysicalMaterial>(null), [st, setSt] = useState(0), sid = useRef(0)
  const k = sima ? 1.12 : 1.62, mid: P3 = sima ? [0.05, 1.25, 0] : [1.15, 0.05, 0]
  useFrame(() => {
    const t = T.current % LOTA, q = e.current; if (!q) return
    const u = eftir ? lerp(0.86, 1, mjuk(0, 4, t)) : mjuk(14.5, 18.5, t); EB.get(u, q.position); halt(q)
    q.scale.setScalar(Math.min(1, t * 2, (LOTA - t) * 2) * (1 + 0.04 * Math.sin(T.current * 2.4)) + 0.001); q.rotation.z = T.current * 0.4
    if (ok.current) { const v = eftir ? mjuk(9, 10.5, t) : 0; ok.current.emissiveIntensity = 0.55 + 0.5 * v; ok.current.color.set('#ffd98a').lerp(BLEIKT, v) }
    const n = eftir ? (t < 9 ? 0 : 1) : t < 6 ? 0 : t < 14 ? 1 : 2; if (n !== sid.current) { sid.current = n; setSt(n) }
  })
  return <group position={[mid[0] - k * (KONA[0] + FS * MIDJA[0]), mid[1] - k * (KONA[1] + FS * MIDJA[1]), 0]} scale={k}>
    <Kona egg={false} saedi={false} nofn={false}>
      <group ref={e}><mesh raycast={() => null}><sphereGeometry args={[0.19, 32, 24]} /><meshPhysicalMaterial ref={ok} color="#ffd98a" emissive="#ffb84a" emissiveIntensity={0.55} roughness={0.35} /></mesh><mesh material={gler} renderOrder={5} raycast={() => null}><sphereGeometry args={[0.26, 32, 24]} /></mesh><Agnir n={22} litur="#d9a8e6" ljos={0.15} f={(i, _t, o) => { const a = (i / 22) * 6.283; o.position.set(Math.cos(a) * 0.3, Math.sin(a) * 0.3, 0) }}><sphereGeometry args={[0.048, 10, 8]} /></Agnir></group>
      <Sadfrumur n={NSAD} synd={1} f={(i, t, o) => {
        const s = T.current % LOTA, inn = mjuk(0.4 + slembi(i, 1652) * 3.5, 5 + slembi(i, 1652) * 3.5, s), u = lerp(0.02, eftir && i === 0 ? 1 : 0.68 + 0.27 * slembi(i, 1653), inn), deyr = eftir ? 17 + 2 * slembi(i, 1654) : 8 + 5.5 * slembi(i, 1654), l = 1 - mjuk(deyr, deyr + 1, s)
        if (l < 0.02 || s < 0.05 || (eftir && i === 0 && s > 9.2)) return false
        ferd(SB, u, o, (slembi(i, 1655) - 0.5) * lerp(0.12, 0.42, mjuk(0.4, 0.8, u))); o.position.z += 0.12 + slembi(i, 1656) * 0.15; o.rotation.z += 0.3 * Math.sin(t * 2.6 + i) + (inn > 0.98 ? 0.7 * Math.sin(t * 0.7 + i * 2) : 0) + (1 - l) * 1.5; hallaO(o, HK); o.scale.setScalar(0.12 * l * Math.min(1, s * 3))
      }} />
      <Agnir n={36} litur={LYF} ljos={0.55} f={(i, t, o) => { const u = (slembi(i, 1657) + t * 0.06) % 1, w = slembi(i, 1658) * 6.283, r = 2.7 - 1.2 * u; o.position.set(...hallaP([4 + Math.cos(w) * r, 0.9 + Math.sin(w) * r, 0.6], HK)); o.rotation.set(i, t * 0.5 + i, 0); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 6)) }}><capsuleGeometry args={[0.05, 0.1, 8, 14]} /></Agnir>
      {!sima && <Merki position={hallaP([4.3, -0.15, 0.2], HK)} texti="Eggjastokkur" flokkur="daufur" />}
      {!sima && <Merki position={hallaP([5.1, 3.6, 0.2], HK)} hlid={50} texti="Eggjaleiðari" flokkur="lina daufur" />}
      {!eftir && st < 2 && <Merki position={sima ? UPPI : hallaP([3.7, 1.95, 0.4], HK)} hlid={sima ? 0 : -110} texti="Eggið bíður í eggbúinu" flokkur={sima ? 'fremst' : 'lina fremst'} />}
      {!eftir && st === 2 && <Merki position={sima ? UPPI : hallaP([3.3, 3.1, 0.4], HK)} hlid={sima ? 0 : -110} texti="Eggið losnar of seint" flokkur={sima ? 'fremst' : 'lina fremst'} />}
      {!eftir && <Merki position={sima ? NIDRI : hallaP([5.75, 0.6, 0.4], HK)} hlid={sima ? 0 : 60} texti={st === 0 ? 'Sáðfrumur' : st === 1 ? 'Sáðfrumurnar deyja' : 'Engar sáðfrumur eftir'} flokkur={sima ? '' : 'lina'} />}
      {eftir && <Merki position={sima ? UPPI : hallaP([6.05, 2.1, 0.4], HK)} hlid={sima ? 0 : 60} texti={st ? 'Eggið frjóvgast' : 'Eggið er þegar laust'} flokkur={sima ? 'fremst' : 'lina fremst'} />}
      {eftir && !st && <Merki position={sima ? NIDRI : hallaP([4.6, -0.95, 0.4], HK)} hlid={sima ? 0 : 60} texti="Sáðfrumur" flokkur={sima ? '' : 'lina'} />}
    </Kona>
  </group>
}
const UPPI = hallaP([4.1, 4.5, 0.4], HK), NIDRI = hallaP([5.4, -1.75, 0.4], HK)
const BLEIKT = new THREE.Color('#ff9ac8')
const halt = (q: THREE.Object3D) => { const p = hallaP([q.position.x, q.position.y, q.position.z], HK); q.position.set(...p) }

/* ---------- Legslíman: fósturvísirinn festist eins með og án lyfs ---------- */
export function Slimhudin({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height)
  return <group position={sima ? [-0.15, 1, 0] : [0.15, 0, 0]} scale={sima ? 0.42 : 0.95}>
    <Bolfesta />
    <Agnir n={44} litur={LYF} ljos={0.35} f={(i, t, o) => { if (!lyf) return false; const u = (slembi(i, 1659) + t * 0.05) % 1; o.position.set(-3.6 + 8.4 * slembi(i, 1660) + 0.3 * Math.sin(t + i), lerp(-2.8, 3, u), 1); o.rotation.set(i, t * 0.5 + i, 0); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 6)) }}><capsuleGeometry args={[0.07, 0.14, 8, 14]} /></Agnir>
    <Merki position={sima ? [-1.6, 2.6, 0.6] : [-0.75, 2.75, 0.6]} texti={lyf ? 'Festist eins og áður' : 'Fósturvísir'} flokkur="fremst" />
  </group>
}

/** Þunganir sem búast mátti við og þær sem urðu, eftir því hvort lyfið var tekið fyrir egglos eða ekki. */
export function Thunganir() {
  const R: [string, number, number][] = [['Fyrir egglos (103 konur)', 16, 0], ['Á egglosdegi eða síðar (45 konur)', 8.7, 8]]
  return <svg viewBox="0 0 340 150" className="ferilgraf" role="img" aria-label="Fjöldi þungana. Fyrir egglos: búist við 16, engin varð. Á egglosdegi eða síðar: búist við 8,7, 8 urðu.">
    <text x="14" y="14" style={{ fill: '#fff' }}>Fjöldi þungana</text>
    {R.map(([t, a, b], i) => { const y = 38 + i * 58; return <g key={t}><text x="14" y={y - 5}>{t}</text>{([[a, '#9aa4b8', 'búist við'], [b, LYF, 'urðu']] as [number, string, string][]).map(([v, c, m], j) => <g key={m}><rect x="14" y={y + j * 18} width={Math.max(3, v * 13)} height="13" rx={v ? 6 : 1.5} fill={c} /><text x={22 + Math.max(3, v * 13)} y={y + 11 + j * 18} style={{ fill: c }}>{String(v).replace('.', ',')} {m}</text></g>)}</g> })}
  </svg>
}
