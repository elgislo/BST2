import { useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import LYFIN from '../../data/mork/tenofovir.json'
import { useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Flotur, Lyfjasameind, type Sameind } from '../Senur'
import type { Senueigindi } from '../sena'
import { Hringras as Hringur } from './dolutegravir'
import { lerp, type P3 } from './sameiginlegt/grunnur'

const TEN = '#35d07a', FTC = '#4aa8ff', RNA = '#e8485a', DNA = '#ff8a3c', FOS = '#ffb02a'
const D = LYFIN as unknown as { lyf: Sameind; ftc: Sameind; endi: P3; vasi: P3 }

/* ---------- Fosfötin fest á lyfin ---------- */
export interface Hluti { kjarni: Sameind; bru: { p: THREE.Vector3; q: THREE.Quaternion; l: number }[]; fosfot: { m: Sameind; p: P3 }[]; basi: P3; endi: P3; laust: P3 }
/** Snýr sameindinni svo fosfötin vísi til vinstri og klippir þau af í þeirri röð sem þau bætast við. */
export function bua(m: Sameind, fos: number[][], basi: number[], laust: number, tengi: [number, number][]): Hluti {
  const v = m.a.map((a) => new THREE.Vector3(a[1], a[2], a[3])), mid = (i: number[]) => i.reduce((s, k) => s.add(v[k]), new THREE.Vector3()).divideScalar(i.length)
  const b = mid(basi), x = b.clone().sub(v[fos[fos.length - 1][0]]).normalize(), n = v[basi[1]].clone().sub(v[basi[0]]).cross(v[basi[3]].clone().sub(v[basi[0]])), z = n.addScaledVector(x, -n.dot(x)).normalize(), y = z.clone().cross(x), c = mid(m.a.map((_, i) => i)), K = 5.2
  const p = v.map((q) => { const d = q.clone().sub(c); return [d.dot(x) * K, d.dot(y) * K, d.dot(z) * K] as P3 })
  const klippa = (i: number[], um: P3): Sameind => ({ a: i.map((k) => [m.a[k][0], p[k][0] - um[0], p[k][1] - um[1], p[k][2] - um[2]]), t: m.t.filter(([q, w]) => i.includes(q) && i.includes(w)).map(([q, w]) => [i.indexOf(q), i.indexOf(w)]) }) as Sameind
  const allt = fos.flat(), pb = basi.reduce((s, k) => [s[0] + p[k][0] / basi.length, s[1] + p[k][1] / basi.length, s[2] + p[k][2] / basi.length] as P3, [0, 0, 0] as P3)
  const bru = tengi.map(([i, j]) => { const q = new THREE.Vector3(...p[i]), w = new THREE.Vector3(...p[j]); return { p: q.clone().add(w).multiplyScalar(0.5), l: q.distanceTo(w), q: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), w.sub(q).normalize()) } })
  return { bru, kjarni: klippa(m.a.map((_, i) => i).filter((i) => !allt.includes(i)), [0, 0, 0]), fosfot: fos.map((i) => ({ m: klippa(i, p[i[0]]), p: p[i[0]] })), basi: pb, endi: p[fos[0][0]], laust: p[laust] }
}
const LOTA = 11
function Lykkja({ h, fastur, litur, ftc }: { h: Hluti; fastur: number; litur: string; ftc: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), T = useTimi(ftc), f = useRef<(THREE.Group | null)[]>([]), kin = useRef<THREE.Group>(null), n = h.fosfot.length, bida = n - fastur, [buin, setBuin] = useState(fastur)
  const kv = useVef({ a: '#7a5ac0', b: '#352060', tid: 2.4, hryf: 0.06, gljai: 0.3 })
  const hver = (i: number) => (i < fastur ? 1 : mjuk(0.9 + (i - fastur) * 2.6, 2.6 + (i - fastur) * 2.6, T.current % LOTA))
  useFrame(() => {
    const s = T.current % LOTA; let k = 0
    h.fosfot.forEach((x, i) => { const u = hver(i), g = f.current[i]; if (u > 0.98) k++; if (!g) return; g.position.set(lerp(x.p[0] - 0.9, x.p[0], u), lerp(x.p[1] - 2.7, x.p[1], u), x.p[2] + 0.6 * Math.sin(u * Math.PI)); g.rotation.set(0, 0, 3 * (1 - u)); g.scale.setScalar(Math.min(1, u * 6)) })
    if (k !== buin) setBuin(k)
    if (kin.current) { const j = Math.min(bida - 1, Math.max(0, Math.floor((s - 0.6) / 2.6))), u = s - 0.6 - j * 2.6, x = h.fosfot[fastur + j].p, inn = mjuk(0, 1.7, u) * (1 - mjuk(2, 2.6, u)); kin.current.position.set(lerp(x[0] - 1.2, x[0] - 0.3, inn), lerp(x[1] - 3.3, x[1] - 1.05, inn), -0.75); kin.current.scale.setScalar(s > 0.6 + bida * 2.6 ? 0.001 : Math.min(1, 0.02 + inn * 1.8)) }
  })
  return <group position={sima ? [0.2, 0.75, 0] : [0.85, 0.35, 0]} scale={sima ? 0.66 : 1.08}>
    <group ref={kin}><mesh material={kv} position={[-0.55, 0.1, 0]} raycast={() => null}><sphereGeometry args={[0.85, 48, 32]} /></mesh><mesh material={kv} position={[0.6, -0.35, 0]} raycast={() => null}><sphereGeometry args={[0.75, 48, 32]} /></mesh></group>
    <Lyfjasameind m={h.kjarni} r={0.21} kol={litur} />
    <Agnir n={n} litur={litur} ljos={0.25} f={(i, _t, o) => { const u = hver(i); if (u < 0.97) return false; const b = h.bru[i]; o.position.copy(b.p); o.quaternion.copy(b.q); o.scale.set(1, b.l, 1) }}><cylinderGeometry args={[0.088, 0.088, 1, 10]} /></Agnir>
    {h.fosfot.map((x, i) => <group key={i} ref={(g) => { f.current[i] = g }}><Lyfjasameind m={x.m} r={0.21} kol={litur} /><mesh raycast={() => null}><sphereGeometry args={[0.3, 32, 24]} /><meshStandardMaterial color={FOS} roughness={0.4} /></mesh></group>)}
    <Merki position={[h.basi[0], h.basi[1] + 1.05, h.basi[2]]} texti={ftc ? 'Líkist stafnum C' : 'Líkist stafnum A'} flokkur="fremst" />
    <Merki position={h.laust} hlid={sima ? -26 : -70} texti="Hér vantar festingu" flokkur="lina daufur" />
    <Merki position={[h.endi[0] - 1, h.endi[1] + 1.25, 0.3]} texti={`Fosföt: ${buin} af 3`} flokkur={buin === 3 ? 'fremst' : ''} />
    <Merki position={sima ? [1.2, -1.7, 0.4] : [1.6, -2, 0.4]} texti={buin === 3 ? 'Lyfið er tilbúið' : ftc ? 'Emtrícítabín' : 'Tenófóvír'} />
  </group>
}
export function Virkjun({ lyf }: Senueigindi) {
  const t = useMemo(() => bua(D.lyf, [[0, 1, 2], [4, 3, 5, 6], [8, 7, 9, 10, 11]], [17, 18, 22, 21, 24, 26], 14, [[12, 0], [0, 3], [4, 7]]), [])
  const e = useMemo(() => bua(D.ftc, [[9, 10, 11], [5, 6, 7, 8], [1, 0, 2, 3, 4]], [19, 20, 21, 26, 25, 23], 16, [[12, 9], [8, 9], [4, 5]]), [])
  return lyf ? <Lykkja key="e" h={e} fastur={0} litur={FTC} ftc /> : <Lykkja key="t" h={t} fastur={1} litur={TEN} ftc={false} />
}

/* ---------- Víxlritinn með DNA í greipinni ---------- */
const MIDJA: P3 = [1.25, -0.5, 0], BAS = ['#5fc46a', '#4a8fe0', '#e0b83a', '#d86ab0']
export function Vixlriti({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-tenofovir'), T = useTimi(lyf), l = useRef<THREE.Group>(null), gl = useRef<THREE.Mesh>(null)
  const ens = useVef({ a: '#6a7fb8', b: '#2c3866', tid: 1.4, hryf: 0.03 }), les = useVef({ a: '#d85464', b: '#7c1c2a', tid: 2, hryf: 0.02 }), nyr = useVef({ a: '#e8853c', b: '#8f4412', tid: 2, hryf: 0.02 })
  const v = D.vasi
  const leid = useMemo(() => new THREE.CatmullRomCurve3(([[4.4, -2.6, 2.6], [2.6, -1.1, 1.6], [0, 0, 0]] as P3[]).map((p) => new THREE.Vector3(...p))), []), h = useMemo(() => new THREE.Vector3(), [])
  useFrame(() => { const u = mjuk(0.2, 2.4, T.current); if (l.current) { leid.getPoint(u, l.current.position); l.current.rotation.set(0.9 * (1 - u), 0.6 * (1 - u), 1.6 * (1 - u)) } if (gl.current) gl.current.scale.setScalar(lyf ? 0.001 : 0.12 + 0.3 * Math.max(0, Math.sin(((T.current * 0.55) % 1) * Math.PI)) ** 6) })
  return <group position={sima ? [0.1, 0.95, 0] : [0.85, 0.35, 0]} scale={sima ? 0.46 : 0.82}><group position={MIDJA}>
    <mesh geometry={g.mark} material={ens} raycast={() => null} /><mesh geometry={g.mark_flotur} raycast={() => null}><Flotur c="#a9b6dc" /></mesh>
    <mesh geometry={g.snid} material={les} raycast={() => null} /><mesh geometry={g.nyr} material={nyr} raycast={() => null} />
    {lyf ? <group ref={l}><Lyfjasameind m={D.lyf} r={0.1} kol={TEN} /></group> : <mesh ref={gl} position={v}><sphereGeometry args={[1, 24, 16]} /><meshBasicMaterial color="#ffd08a" transparent opacity={0.35} depthWrite={false} /></mesh>}
    {/* Byggingareiningar koma að. Með lyfinu komast þær ekki á endann og snúa við. */}
    <Agnir n={36} litur="#fff" ljos={0.05} lita={(i, c) => { c.set(BAS[Math.floor(i / 2) % 4]) }} f={(i, t, o) => {
      const j = Math.floor(i / 2), a = i % 2, u = ((j + 0.5) / 18 + t * (lyf ? 0.06 : 0.031) * 0.98) % 1, s = slembi(j, 1218), w = slembi(j, 1219)
      let k: number
      if (lyf) { k = 0.8 * Math.sin(u * Math.PI); if (T.current < 1.6) k *= T.current / 1.6 } else k = u
      h.set(lerp(4.8 + s, v[0], k), lerp(-2.8 + 3.4 * w + (lyf && u > 0.5 ? 0.9 : 0), v[1], k), lerp(2.2 + s, v[2] + 0.1, k)); h.y += 0.25 * Math.sin(k * 5 + j) * (1 - k)
      const r = t * 0.7 + j; o.position.set(h.x + (a ? 0.17 * Math.cos(r) : 0), h.y + (a ? 0.17 * Math.sin(r) : 0), h.z); o.rotation.set(0, 0, r - Math.PI / 2); o.scale.set(a ? 1 : 1.25, a ? 1.6 : 0.7, 1).multiplyScalar(Math.min(1, u * 8, (1 - u) * (lyf ? 8 : 16)))
    }}><capsuleGeometry args={[0.07, 0.07, 6, 12]} /></Agnir>
    <Merki position={[-3.2, 2.9, 0.6]} texti="Víxlriti" />
    <Merki position={[-1.7, 0.95, 0.5]} hlid={sima ? 24 : 70} texti="Strengurinn sem er lesinn" flokkur="lina daufur" />
    <Merki position={[-1.3, -0.35, 0.5]} hlid={sima ? -20 : -80} texti="Nýi strengurinn" flokkur="lina daufur" />
    <Merki position={[v[0], v[1], v[2] + 0.3]} hlid={sima ? 26 : 80} texti={lyf ? 'Tenófóvír á endanum' : 'Hér bætist við'} flokkur="lina fremst" />
  </group></group>
}

/* ---------- Strengurinn stöðvast ---------- */
/** Stafirnir í nýja strengnum. A og C eru staðirnir sem lyfin herma eftir. */
const NY = 'TGTACGCTAG', NYR = 'GAUACGCUAG', PAR: Record<string, string> = { A: 'U', U: 'A', T: 'A', G: 'C', C: 'G' }, SL: Record<string, string> = { A: '#4fae5c', T: '#c85a9a', U: '#c85a9a', C: '#3f82cc', G: '#c79a2e' }
const BIL = 0.86, X0 = -3.9, SK = 1.05, EIN = 13.4, STOPP = [3, 6], STOPPR = [2, 7]
/** rna: ný keðja úr RNA með lyfi sem heldur festingunni en er með metýlhóp við hliðina á henni (sófosbúvír). */
export function Kedjan({ lyf, rna }: Senueigindi & { rna?: { litur: string; nafn: string; af: string } }) {
  const NY_ = rna ? NYR : NY, STO = rna ? STOPPR : STOPP, L1 = rna?.litur ?? TEN, L2 = rna?.litur ?? FTC
  const sima = useThree((q) => q.size.width < q.size.height), T = useTimi(lyf), ens = useRef<THREE.Group>(null), [lota, setLota] = useState(0), [stadid, setStadid] = useState(false), ev = useVef({ a: '#6a7fb8', b: '#2c3866', tid: 1.8, hryf: 0.05, gljai: 0.2 })
  const n = NY_.length, stopp = () => (lyf ? STO[Math.floor(T.current / EIN) % 2] : n), kom = (i: number) => mjuk(0.3 + i * SK, 1.15 + i * SK, T.current % EIN)
  /** Hve langt eining i er komin að sínum stað. Einingin á eftir lyfinu kemur að aftur og aftur en festist ekki. */
  const nalg = (i: number) => { const s = stopp(); if (i <= s) return kom(i); if (i > s + 1) return 0; const q = (T.current % EIN) - (0.3 + i * SK); if (q < 0) return 0; const c = (q % 2.2) / 2.2; return 0.86 * mjuk(0, 0.4, c) * (1 - mjuk(0.5, 0.95, c)) }
  const lok = () => 1 - mjuk(EIN - 0.7, EIN - 0.05, T.current % EIN), er = (i: number) => lyf && i === stopp()
  const st = (i: number, o: THREE.Object3D) => { const u = nalg(i); if (u < 0.01) return false; o.position.set(X0 + i * BIL + 1.7 * (1 - u), lerp(-3.3, -0.62, u), lerp(1.4, 0, u)); o.rotation.set(0, 0, -0.9 * (1 - u)); o.scale.setScalar(Math.min(1, u * 5) * lok()); return true }
  /** Færir hluta einingar um dx, dy í snúnu hnitakerfi hennar. */
  const hlid = (o: THREE.Object3D, dx: number, dy: number) => { const a = o.rotation.z, k = o.scale.x; o.position.x += k * (dx * Math.cos(a) - dy * Math.sin(a)); o.position.y += k * (dx * Math.sin(a) + dy * Math.cos(a)) }
  useFrame(() => { const a = Math.floor(T.current / EIN) % 2, s = stopp(), b = (T.current % EIN) > 1.15 + s * SK; if (a !== lota) setLota(a); if (b !== stadid) setStadid(b); if (ens.current) { const i = Math.min(s, n - 1, Math.max(0, ((T.current % EIN) - 0.5) / SK)); ens.current.position.x += (X0 + i * BIL - ens.current.position.x) * 0.08 } })
  const si = STO[lota], L = NY_.split('')
  return <group position={sima ? [0.1, 1, 0] : [0.75, 0.25, 0]} scale={sima ? 0.47 : 0.92} rotation={[-0.12, -0.12, 0]}>
    <group ref={ens} position={[X0, 0, -1.35]}><mesh material={ev} position={[0.2, 1.35, 0]} raycast={() => null}><sphereGeometry args={[1.25, 56, 40]} /></mesh><mesh material={ev} position={[-0.25, -0.75, -0.1]} raycast={() => null}><sphereGeometry args={[1.45, 56, 40]} /></mesh></group>
    {/* RNA veirunnar, strengurinn sem er lesinn */}
    <mesh position={[X0 + (n - 1) * BIL / 2, 1.5, 0]} rotation={[0, 0, Math.PI / 2]} raycast={() => null}><capsuleGeometry args={[0.13, n * BIL, 10, 24]} /><meshStandardMaterial color={RNA} roughness={0.45} /></mesh>
    <Agnir n={n} litur="#fff" lita={(i, c) => { c.set(SL[PAR[L[i]]]) }} f={(i, _t, o) => { o.position.set(X0 + i * BIL, 0.88, 0) }}><capsuleGeometry args={[0.19, 0.57, 10, 24]} /></Agnir>
    {/* Einingarnar: stafur, sykra með fosfati og festingin fyrir þá næstu */}
    <Agnir n={n} litur="#fff" lita={(i, c) => { c.set(SL[L[i]]) }} f={(i, _t, o) => { if (!st(i, o)) return false; hlid(o, 0, 0.45) }}><capsuleGeometry args={[0.19, 0.57, 10, 24]} /></Agnir>
    <Agnir n={n} litur={DNA} ljos={0.05} f={(i, _t, o) => { if (er(i) || !st(i, o)) return false; hlid(o, 0, -0.25) }}><cylinderGeometry args={[0.27, 0.27, 0.3, 5]} /></Agnir>
    <Agnir n={n} litur={lota ? L2 : L1} ljos={0.2} lita={(_i, c) => { c.set(Math.floor(T.current / EIN) % 2 ? L2 : L1) }} f={(i, _t, o) => { if (!er(i) || !st(i, o)) return false; hlid(o, 0, -0.25) }}><sphereGeometry args={[0.3, 28, 20]} /></Agnir>
    <Agnir n={n} litur={FOS} ljos={0.05} f={(i, _t, o) => { if (!st(i, o)) return false; hlid(o, -0.42, -0.42) }}><sphereGeometry args={[0.15, 20, 14]} /></Agnir>
    <Agnir n={n} litur="#f4f0e0" ljos={0.1} f={(i, _t, o) => { if ((er(i) && !rna) || !st(i, o)) return false; hlid(o, 0.27, -0.42) }}><sphereGeometry args={[0.1, 18, 12]} /></Agnir>
    {rna && <Agnir n={n} litur="#c8f04a" ljos={0.25} f={(i, _t, o) => { if (!er(i) || !st(i, o)) return false; hlid(o, 0.34, -0.12) }}><sphereGeometry args={[0.2, 24, 16]} /></Agnir>}
    {L.map((x, i) => <Merki key={i} position={[X0 + i * BIL, 2.02, 0.1]} texti={PAR[x]} flokkur="daufur" />)}
    {!lyf && <Merki position={[X0 + 1.5 * BIL, -1.75, 0.2]} texti="Hver eining hefur festingu fyrir þá næstu" flokkur="daufur" />}
    {lyf && stadid && <><Merki position={[X0 + si * BIL, -0.95, 0.3]} hlid={sima ? -22 : -60} texti={rna ? rna.nafn : lota ? 'Emtrícítabín í stað C' : 'Tenófóvír í stað A'} flokkur="lina fremst" /><Merki position={[X0 + (si + 1.6) * BIL, -2.45, 0.4]} texti={rna?.af ?? 'Næsta festist ekki'} flokkur="" /></>}
  </group>
}

/** Sama hringrás og hjá dólútegravíri en stöðvuð fyrr, þegar RNA verður að DNA. */
export const Hringras = (p: Senueigindi) => <Hringur {...p} vixl />
