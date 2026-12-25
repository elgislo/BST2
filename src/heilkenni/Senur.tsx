/** Sameiginlegar senur sem öll heilkennin geta notað með sena: 'sam/<nafn>'. */
import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Helix, useMjukt, useNet } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import type { Leikeigindi, Senueigindi } from './gerd'

const useSima = () => useThree((q) => q.size.width < q.size.height)

/* ---------- Margir heilar ---------- */
const HLUTAR = ['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili']
const HUGAR = Array.from({ length: 15 }, (_, i) => { const r = Math.floor(i / 5); return { x: (i % 5) * 2.05 - 4.1 + (r % 2 ? 0.5 : -0.5), y: 2.15 - r * 2, z: -r * 0.35 + (slembi(i, 1) - 0.5) * 0.5, l: new THREE.Color().setHSL((i * 0.381966) % 1, 0.6, 0.42), ut: i === 3 || i === 6 || i === 12 } })
const GRAR = new THREE.Color('#6d6275'), SKARAR = new THREE.Color('#ffa24a')
/** Fimmtán heilar. v = 0: fáir skera sig úr gráum hópi. v = 1: hver heili á sinn lit. */
export function Heilar({ v }: Senueigindi) {
  const sima = useSima(), h = useNet('heili'), k = useMjukt(v ? 1 : 0, 1.6), refs = useRef<(THREE.InstancedMesh | null)[]>([]), o = useMemo(() => new THREE.Object3D(), []), c = useMemo(() => new THREE.Color(), [])
  const e = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#fff', roughness: 0.6, clearcoat: 0.25, envMapIntensity: 0.3 }), [])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    HUGAR.forEach((q, i) => {
      o.position.set(q.x, q.y + 0.06 * Math.sin(t * 0.8 + i), q.z); o.rotation.set(0.08, -0.75 + 0.35 * Math.sin(t * 0.25 + i * 1.7), 0); o.scale.setScalar(1.1 + (q.ut ? 0.12 * (1 - k.current) : 0)); o.updateMatrix(); o.matrix.multiply(FAERA)
      c.copy(q.ut ? SKARAR : GRAR).lerp(q.l, k.current)
      for (const m of refs.current) if (m) { m.setMatrixAt(i, o.matrix); m.setColorAt(i, c) }
    })
    for (const m of refs.current) if (m) { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true }
  })
  return <group position={sima ? [0.18, 1, 0] : [1.05, 0.2, 0]} scale={sima ? 0.38 : 0.74}>{HLUTAR.map((n, j) => <instancedMesh key={n} ref={(m) => { refs.current[j] = m }} args={[h[n], e, HUGAR.length]} frustumCulled={false} raycast={() => null} />)}</group>
}
const FAERA = new THREE.Matrix4().makeTranslation(0, -7.02, 0.08)

/* ---------- Tveir hópar sem skarast ---------- */
const BIL = 0.27, SULUR = 23, FJOLDI = 62
/** Kúlur beggja hópa, raðað í súlur eftir normaldreifingu. d er munur á meðaltölum í staðalfrávikum. h er röð kúlunnar í súlu síns hóps og b röðin þegar hópunum er blandað. */
function kulur(d: number) {
  const u: { s: number; h: number; g: number; b: number }[] = []
  for (const g of [0, 1]) for (let s = 0; s < SULUR; s++) { const x = (s - (SULUR - 1) / 2) * BIL - (g ? d / 2 : -d / 2), n = Math.round(FJOLDI * BIL * 0.39894 * Math.exp((-x * x) / 2)); for (let h = 0; h < n; h++) u.push({ s, h, g, b: 0 }) }
  for (let s = 0; s < SULUR; s++) u.map((q, i) => ({ q, r: slembi(i, 31) })).filter((x) => x.q.s === s).sort((a, b) => a.r - b.r).forEach((x, b) => { x.q.b = b })
  return u
}
const LITIR = ['#ffb84a', '#6fc4f0'], sulux = (s: number) => (s - (SULUR - 1) / 2) * 0.35
/** Hópur a er ofan við plötuna og b undir henni. Í leiknum blandast þeir í einn bunka. p: d munur, a og b heiti hópanna, m heiti ássins. l er staða leiksins Giskad: [kúla, svar, rétt, fjöldi]. */
export function Dreifing({ l, p }: Senueigindi) {
  const sima = useSima(), d = Number(p.d), K = useMemo(() => kulur(d), [d]), leikur = l.length > 0, valin = leikur ? K[l[0] % K.length] : null, synt = l[1] >= 0, L = useMemo(() => [...LITIR, '#7d7389', '#ffffff'].map((x) => new THREE.Color(x)), []), gr = useMjukt(leikur ? 1 : 0, 2)
  const plata = useRef<THREE.Mesh>(null), hreyf = useMjukt(leikur ? 1 : 0, 2.4), GOLF = -2.3
  useFrame(() => { if (plata.current) plata.current.position.y = GOLF * hreyf.current })
  return <group position={sima ? [0.05, 1.05, 0] : [1.05, 0.1, 0]} scale={sima ? 0.5 : 0.95} rotation={[0.1, 0, 0]}>
    <Agnir n={K.length} litur="#fff" lita={(i, c) => { if (K[i] === valin) c.copy(L[synt ? valin.g : 3]); else c.copy(L[K[i].g]).lerp(L[2], gr.current * 0.93) }} f={(i, t, o) => { const u = Math.min(1, Math.max(0, t * 1.6 - i * 0.008)); if (u <= 0) return false; const q = K[i], m = hreyf.current; o.position.set(sulux(q.s), THREE.MathUtils.lerp((q.g ? -1 : 1) * (0.24 + q.h * 0.33), GOLF + 0.24 + q.b * 0.33, m) + (q.g ? -1 : 1) * (1 - u) ** 2 * 4, q === valin ? 0.45 : 0); if (q === valin) o.scale.setScalar(1.25 + 0.12 * Math.sin(t * 5)) }}><sphereGeometry args={[0.16, 22, 16]} /></Agnir>
    <mesh ref={plata} raycast={() => null}><boxGeometry args={[8.2, 0.08, 0.9]} /><meshPhysicalMaterial color="#3a2a48" roughness={0.5} clearcoat={0.4} /></mesh>
    {valin && <Merki position={[sulux(valin.s), GOLF + 0.95 + valin.b * 0.33, 0.6]} texti={synt ? String(valin.g ? p.b : p.a) : 'Hvor hópurinn?'} flokkur="fremst" />}
    {!leikur && <><Merki position={[-2.4, 1.7, 0.4]} texti={String(p.a)} flokkur="fremst" /><Merki position={[-2.4, -1.7, 0.4]} texti={String(p.b)} flokkur="fremst" /></>}
    <Merki position={[0, -2.75, 0.4]} texti={String(p.m)} flokkur="daufur" /><Merki position={[-3.4, -2.75, 0.4]} texti="Minna" flokkur="daufur" /><Merki position={[3.4, -2.75, 0.4]} texti="Meira" flokkur="daufur" />
  </group>
}
/** Leikur við Dreifing: úr hvorum hópnum er kúlan? Sýnir hve lítið meðaltalsmunur segir um einn einstakling. */
export function Giskad({ l, setjaL, p }: Leikeigindi) {
  const fj = useMemo(() => kulur(Number(p.d)).length, [p.d]), ny = (r: number, f: number) => setjaL([Math.floor(Math.random() * fj), -1, r, f])
  if (!l.length) return <div className="takkar"><button type="button" className="adal" onClick={() => ny(0, 0)}>Giskaðu á einstakling</button></div>
  const [k, svar, rett, n] = l, g = kulur(Number(p.d))[k].g
  return <><p className="meginmal" aria-live="polite">{svar < 0 ? 'Úr hvorum hópnum er hvíta kúlan?' : <><b className={svar === g ? 'rett' : 'rangt'}>{svar === g ? 'Rétt.' : 'Ekki rétt.'}</b> {rett} af {n} rétt. Hrein ágiskun gefur um helming.</>}</p>
    <div className="takkar">{svar < 0 ? [p.a, p.b].map((x, i) => <button key={x} type="button" onClick={() => setjaL([k, i, rett + (i === g ? 1 : 0), n + 1])}>{x}</button>) : <button type="button" className="adal" onClick={() => ny(rett, n)}>Næsta kúla</button>}</div></>
}

/* ---------- Mörg gen með lítil áhrif ---------- */
const FERILL = (u: number, o: THREE.Vector3) => o.set(-4.3 + u * 7.2, 0.75 * Math.sin(u * 5.2 + 0.4), 0.5 * Math.cos(u * 4))
/** v = 0: eitt gen lýsir. v = 1: öll lýsa saman. p.n er fjöldi staða, p.merki er merkið við öll saman. */
export function Genin({ v, p }: Senueigindi) {
  const sima = useSima(), n = Number(p.n), k = useMjukt(v ? 1 : 0, 0.9), S = useMemo(() => Array.from({ length: n }, (_, i) => FERILL((i + 0.3 + 0.4 * slembi(i, 2)) / n, new THREE.Vector3())), [n]), eitt = Math.floor(n * 0.55), sula = useRef<THREE.Mesh>(null)
  useFrame(() => { const m = sula.current; if (m) { const h = 0.09 + 2.3 * k.current; m.scale.y = h; m.position.y = -1.4 + h / 2 } })
  return <group position={sima ? [0.2, 0.95, 0] : [1.1, 0.35, 0]} scale={sima ? 0.42 : 0.92}>
    <Helix f={FERILL} n={130} r={0.42} snun={34} k={0.095} />
    <Agnir n={n} litur="#ffd84a" ljos={0.55} r={0.13} f={(i, t, o) => { const a = i === eitt ? 1 : Math.min(1, Math.max(0, k.current * 1.5 - 0.5 * slembi(i, 3))); if (a < 0.02) return false; o.position.copy(S[i]); o.position.z += 0.62; o.scale.setScalar(a * (0.85 + 0.2 * Math.sin(t * 2.4 + i * 2))) }} />
    <mesh ref={sula} position={[3.8, -1.4, 0.4]} raycast={() => null}><cylinderGeometry args={[0.42, 0.42, 1, 40]} /><meshPhysicalMaterial color="#ffd84a" emissive="#ffd84a" emissiveIntensity={0.12} roughness={0.35} clearcoat={0.6} /></mesh>
    <mesh position={[3.8, -0.2, 0.4]} raycast={() => null} renderOrder={4}><cylinderGeometry args={[0.52, 0.52, 2.4, 40, 1, true]} /><meshPhysicalMaterial color="#cfe0ff" transparent opacity={0.14} roughness={0.1} side={THREE.DoubleSide} depthWrite={false} /></mesh>
    <Merki position={[3.8, -1.8, 0.5]} texti="Áhrif" flokkur="daufur" /><Merki position={v ? [-1.2, 1.75, 0.4] : [S[eitt].x, S[eitt].y + 0.9, 0.7]} texti={v ? String(p.merki) : 'Einn staður'} flokkur="fremst" />
  </group>
}
