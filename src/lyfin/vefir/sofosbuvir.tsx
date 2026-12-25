import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import GOGN from '../../data/mork/hcv.json'
import { useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Lifrarveira } from '../../sjukdomar/vefir/lifrarbolga'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Lyfjasameind, type Sameind } from '../Senur'
import type { Senueigindi } from '../sena'
import { lerp, type P3, Skurdur } from './sameiginlegt/grunnur'
import { bua, Kedjan as Kedja } from './tenofovir'

const SOF = '#3fd0e8', U = '#ff8a3c', FOS = '#ffb02a', RNA = '#e8485a', DNY = '#ff8a3c', HLIF = '#b48cf0', METYL = '#9ac424'
const D = GOGN as unknown as { sofosbuvir: Sameind; utp: Sameind; softp: Sameind; ly: Sameind; ny: P3[]; mot: P3[]; laus: P3[] }

/* ---------- Hlífarnar af, fosfötin á ---------- */
const FOSF = [[0, 9, 10], [1, 8, 13, 14], [2, 12, 15, 16, 17]], TENGI: [number, number][] = [[6, 0], [0, 8], [1, 12]], K = 5.2
/** Snýr basanum um tengið við sykruna svo hann sjáist flatur. Tengið snýst frjálst í raun. */
const SOFTP: Sameind = (() => {
  const v = D.softp.a.map((a) => new THREE.Vector3(a[1], a[2], a[3])), o = v[18].clone(), as = v[18].clone().sub(v[22]).normalize(), hopur = [7, 11, 19, 26, 27, 28, 29]; let best = v, m = 9
  for (let i = 0; i < 72; i++) { const w = v.map((p, k) => (hopur.includes(k) ? p.clone().sub(o).applyAxisAngle(as, i * Math.PI / 36).add(o) : p)), n = w[26].clone().sub(w[18]).cross(w[29].clone().sub(w[18])).normalize(), x = w[19].clone().sub(w[2]).normalize(), d = Math.abs(n.dot(x)); if (d < m) { m = d; best = w } }
  return { a: D.softp.a.map((a, i) => [a[0], best[i].x, best[i].y, best[i].z]), t: D.softp.t } as Sameind
})()
/** Hlíf klippt af forlyfinu, snúið svo hún vísi í gefna átt frá fosfórnum. */
function hlif(i: number[], att: P3): Sameind {
  const m = D.sofosbuvir, v = i.map((k) => new THREE.Vector3(m.a[k][1], m.a[k][2], m.a[k][3]).multiplyScalar(K)), a0 = v[0].clone(), c = v.reduce((s, p) => s.add(p), new THREE.Vector3()).divideScalar(v.length).sub(a0).normalize(), d = new THREE.Vector3(...att).normalize(), q = new THREE.Quaternion().setFromUnitVectors(c, d)
  // Snúið um eigin ás þar til hlífin liggur sem flötust
  let best = v, dypt = 1e9
  for (let s = 0; s < 36; s++) { const w = new THREE.Quaternion().setFromAxisAngle(d, s * Math.PI / 18), p = v.map((x) => x.clone().sub(a0).applyQuaternion(q).applyQuaternion(w)), z = Math.max(...p.map((x) => x.z)) - Math.min(...p.map((x) => x.z)); if (z < dypt) { dypt = z; best = p } }
  return { a: i.map((k, j) => [m.a[k][0], best[j].x, best[j].y, best[j].z]), t: m.t.filter(([x, y]) => i.includes(x) && i.includes(y)).map(([x, y]) => [i.indexOf(x), i.indexOf(y)]) } as Sameind
}
const HL: { m: Sameind; att: P3 }[] = (([[[6, 27, 28, 31, 35, 32, 29], [-0.75, 0.9, 0.15]], [[13, 24, 25, 26, 10, 9, 30, 33, 34], [-1, -0.35, 0.1]]]) as [number[], P3][]).map(([i, att]) => ({ m: hlif(i, att), att }))
/** Hvenær hvert skref byrjar og hve langt það er, í sekúndum. */
const AFT = [1.6, 4.2], NYF = { a: [1.2, 4], b: [6.8, 9.4] }, LEN = 1.9
export function Virkjun({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), T = useTimi(lyf), f = useRef<(THREE.Group | null)[]>([]), hl = useRef<(THREE.Group | null)[]>([]), kin = useRef<THREE.Group>(null), [st, setSt] = useState(0)
  const h = useMemo(() => (lyf ? bua(SOFTP, FOSF, [18, 26, 19, 29, 28, 27], 5, TENGI) : bua(D.utp, FOSF, [18, 25, 19, 28, 27, 26], 4, TENGI)), [lyf]), kv = useVef({ a: '#7a5ac0', b: '#352060', tid: 2.4, hryf: 0.06, gljai: 0.3 })
  const litur = lyf ? SOF : U, byrjun = lyf ? NYF.b : NYF.a, lota = lyf ? 15 : 9.5, a2 = h.kjarni.a[lyf ? 12 : 2], P = h.fosfot[0].p
  const kemur = (i: number, s: number) => (i ? mjuk(byrjun[i - 1], byrjun[i - 1] + LEN, s) : 1)
  useEffect(() => setSt(0), [lyf])
  useFrame(() => {
    const s = T.current % lota
    h.fosfot.forEach((x, i) => { const u = kemur(i, s), g = f.current[i]; if (!g) return; g.visible = u > 0.01; g.position.set(lerp(x.p[0] - 0.9, x.p[0], u), lerp(x.p[1] - 2.6, x.p[1], u), x.p[2] + 0.6 * Math.sin(u * Math.PI)); g.rotation.set(0, 0, 3 * (1 - u)); g.scale.setScalar(Math.min(1, u * 6 + 0.001)) })
    HL.forEach((x, i) => { const g = hl.current[i]; if (!g) return; const u = lyf ? mjuk(AFT[i], AFT[i] + LEN, s) : 1, r = 0.62 + 2.2 * u; g.visible = u < 0.98; const d = Math.hypot(...x.att); g.position.set(P[0] + x.att[0] / d * r, P[1] + x.att[1] / d * r, P[2] + 0.2 + 0.8 * u); g.rotation.set(0, 0, (i ? 1 : -1) * 0.8 * u); g.scale.setScalar(1 - 0.75 * mjuk(0.55, 1, u)) })
    if (kin.current) {
      // Ensím kemur að í hvert sinn sem eitthvað er klippt af eða fest á
      const v = [...(lyf ? AFT.map((t, i) => ({ t, x: P[0] - (i ? 1.6 : 0.2), y: P[1] + (i ? -1.2 : 1.5) })) : []), ...byrjun.map((t, i) => ({ t, x: h.fosfot[i + 1].p[0] - 0.3, y: h.fosfot[i + 1].p[1] - 1.05 }))], n = v.find((q) => s < q.t + LEN + 0.5) ?? v[v.length - 1], u = s - n.t, inn = mjuk(-0.6, 0.7, u) * (1 - mjuk(LEN - 0.4, LEN + 0.4, u))
      kin.current.position.set(n.x - 0.6 * (1 - inn), n.y - 2.2 * (1 - inn), -0.85); kin.current.scale.setScalar(0.001 + inn)
    }
    const k = lyf && s < AFT[0] + 1 ? 0 : lyf && s < AFT[1] + 1 ? 1 : 2 + byrjun.filter((t) => s > t + LEN).length; if (k !== st) setSt(k)
  })
  const fj = Math.max(1, st - 1)
  return <group position={sima ? [0.2, 0.85, 0] : [0.95, 0.35, 0]} scale={sima ? 0.62 : 1.04}>
    <group ref={kin}><mesh material={kv} position={[-0.55, 0.1, 0]} raycast={() => null}><sphereGeometry args={[0.85, 48, 32]} /></mesh><mesh material={kv} position={[0.6, -0.35, 0]} raycast={() => null}><sphereGeometry args={[0.75, 48, 32]} /></mesh></group>
    <Lyfjasameind m={h.kjarni} r={0.21} kol={litur} />
    {lyf && <mesh position={[a2[1], a2[2], a2[3]]} raycast={() => null}><sphereGeometry args={[0.3, 32, 24]} /><meshStandardMaterial color={METYL} roughness={0.4} /></mesh>}
    <Agnir n={3} litur={litur} ljos={0.25} f={(i, _t, o) => { if (kemur(i, T.current % lota) < 0.97) return false; const b = h.bru[i]; o.position.copy(b.p); o.quaternion.copy(b.q); o.scale.set(1, b.l, 1) }}><cylinderGeometry args={[0.088, 0.088, 1, 10]} /></Agnir>
    {h.fosfot.map((x, i) => <group key={i} ref={(g) => { f.current[i] = g }}><Lyfjasameind m={x.m} r={0.21} kol={litur} /><mesh raycast={() => null}><sphereGeometry args={[0.3, 32, 24]} /><meshStandardMaterial color={FOS} roughness={0.4} /></mesh></group>)}
    {lyf && HL.map((x, i) => <group key={i} ref={(g) => { hl.current[i] = g }}><Lyfjasameind m={x.m} r={0.2} kol={HLIF} /></group>)}
    <Merki position={[h.basi[0], h.basi[1] + 1.05, h.basi[2]]} texti={lyf ? 'Líkist U' : 'Stafurinn U'} flokkur={lyf ? 'daufur' : 'fremst'} />
    <Merki position={[a2[1], a2[2], a2[3]]} hlid={sima ? 20 : 60} texti={lyf ? 'Metýlhópur og flúor' : 'OH-hópur'} flokkur={`lina ${lyf ? 'fremst' : 'daufur'}`} />
    {lyf && st < 2 ? <Merki position={[P[0] - 1.7, P[1] + 2.75, 0.4]} texti={st ? 'Ein hlíf eftir' : 'Tvær hlífar'} flokkur="fremst" /> : <Merki position={[h.fosfot[1].p[0] - (lyf ? 1.7 : 0.2), P[1] + (lyf ? 0.9 : 1.35), 0.3]} texti={`Fosföt: ${fj} af 3`} flokkur={fj === 3 ? 'fremst' : ''} />}
    <Merki position={sima ? [1.1, -2.1, 0.4] : [1.4, -2.35, 0.4]} texti={fj === 3 ? (lyf ? 'Virkt lyf' : 'Tilbúið kirni') : lyf ? 'Sófosbúvír' : 'Venjulegt kirni'} />
  </group>
}

/* ---------- RNA-pólýmerasi veirunnar ---------- */
const V = (p: P3) => new THREE.Vector3(...p), MID = (() => { const s = D.ly.a.reduce((q, a) => q.add(new THREE.Vector3(a[1], a[2], a[3])), new THREE.Vector3()); return s.divideScalar(D.ly.a.length) })()
const LY0: Sameind = { a: D.ly.a.map((a) => [a[0], a[1] - MID.x, a[2] - MID.y, a[3] - MID.z]), t: D.ly.t } as Sameind
const NP = 19, NI = 9, TAKT = 1.15
export function Polymerasi({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-hcv'), T = useTimi(lyf), en = useVef({ a: '#8c7cd0', b: '#3c2f78', tid: 1.8, hryf: 0.04 }), ly = useRef<THREE.Group>(null), klukka = useRef(0), [fast, setFast] = useState(false)
  const L = useMemo(() => ({ ny: new THREE.CatmullRomCurve3([MID.clone(), ...D.ny.slice(0, NP).map(V)]), mot: new THREE.CatmullRomCurve3([V(D.laus[0]), ...D.mot.slice(0, NP).map(V)]), inn: new THREE.CatmullRomCurve3([new THREE.Vector3(-2.9, 2.5, 1.5), new THREE.Vector3(-2.1, 2.2, 1.55), new THREE.Vector3(-1.35, 1.65, 1.6), new THREE.Vector3(-0.8, 0.95, 1.35), V(D.laus[0])]) }), [])
  const p = useMemo(() => new THREE.Vector3(), []), q = useMemo(() => new THREE.Vector3(), []), Y = useMemo(() => new THREE.Vector3(0, 1, 0), []), h = useMemo(() => new THREE.Vector3(), [])
  /** Keðjan færist um einn hlekk í hverjum takti, hratt og svo bið. */
  const faersla = () => { const k = klukka.current / TAKT; return Math.floor(k) + mjuk(0.55, 1, k % 1) }
  const kvarda = (u: number, n: number) => Math.min(1, Math.max(0, (n - u) * 0.5))
  useFrame((_, dt) => {
    const t = T.current, d = Math.min(dt, 0.05); if (!lyf || t < 2.2) klukka.current += d; else { const k = klukka.current / TAKT, r = Math.ceil(k - 0.001); klukka.current = Math.min(r * TAKT, klukka.current + d) }
    if (ly.current) { const e = mjuk(1.2, 3.4, t); ly.current.visible = lyf; ly.current.position.set(lerp(MID.x - 2.6, MID.x, e), lerp(MID.y - 2.8, MID.y, e), lerp(2.6, MID.z, e)); ly.current.rotation.set(1.6 * (1 - e), 0, 2.2 * (1 - e)); ly.current.scale.setScalar(Math.min(1, t + 0.01)) }
    if (fast !== (lyf && t > 3.4)) setFast(lyf && t > 3.4)
  })
  return <group position={sima ? [-0.12, 1.0, 0] : [0.55, 0.05, 0]} scale={sima ? 0.62 : 1.18}>
    <mesh geometry={g.ns5b} material={en} raycast={() => null} /><Skurdur g={g.ns5b_flotur} litur="#cfc6f2" />
    {/* Strengurinn sem er lesinn kemur einfaldur inn og fer út í tvöföldum gormi */}
    <Agnir n={NI} litur={RNA} ljos={0.25} r={0.105} f={(i, _t, o) => { const u = (i + (faersla() % 1)) / NI; L.inn.getPointAt(Math.min(1, u), o.position); o.scale.setScalar(Math.min(1, u * 5)) }} />
    <Agnir n={NP} litur={RNA} ljos={0.25} r={0.105} f={(i, _t, o) => { const u = i + (faersla() % 1); L.mot.getPoint(Math.min(1, u / NP), o.position); o.scale.setScalar(kvarda(u, NP)) }} />
    <Agnir n={NP} litur={DNY} ljos={0.25} r={0.105} f={(i, _t, o) => { const u = i + (faersla() % 1); if (lyf && i === 0 && T.current > 2.2) return false; L.ny.getPoint(Math.min(1, u / NP), o.position); o.scale.setScalar(Math.min(1, u * 1.6 + 0.15) * kvarda(u, NP)) }} />
    {/* Bönd milli kirnapara */}
    <Agnir n={NP} litur="#d8c8b0" ljos={0.05} f={(i, _t, o) => { const u = i + (faersla() % 1); if (lyf && i === 0 && T.current > 2.2) return false; const s = Math.min(1, u / NP); L.ny.getPoint(s, p); L.mot.getPoint(s, q); o.position.copy(p).add(q).multiplyScalar(0.5); q.sub(p); const l = q.length(); o.quaternion.setFromUnitVectors(Y, q.normalize()); const k = kvarda(u, NP); o.scale.set(k, l * 0.86, k) }}><cylinderGeometry args={[0.034, 0.034, 1, 10]} /></Agnir>
    {/* Stök kirni koma að. Með lyfinu snúa þau við. */}
    <Agnir n={16} litur={DNY} ljos={0.12} r={0.085} f={(i, t, o) => {
      const u = (slembi(i, 1528) + t * 0.07) % 1, a = slembi(i, 1529), b = slembi(i, 1530), k = lyf ? 0.74 * Math.sin(u * Math.PI) : u
      h.set(lerp(MID.x - 2.2 + 1.6 * a, MID.x - (lyf ? 0.1 : 0), k), lerp(MID.y - 2.6 + 1.1 * b + (lyf && u > 0.5 ? 0.7 : 0), MID.y, k), lerp(2.4 + a, MID.z + (lyf ? 0.35 : 0), k)); h.x += 0.2 * Math.sin(k * 6 + i) * (1 - k); o.position.copy(h); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 10))
    }} />
    <group ref={ly} visible={false}><Lyfjasameind m={LY0} r={0.042} kol={SOF} /></group>
    <Merki position={sima ? [-0.2, 2.35, 0.5] : [0.5, 2.05, 0.6]} texti="NS5B" flokkur="" />
    <Merki position={sima ? [-1.5, 1.95, 1.6] : [-2.1, 2.2, 1.6]} hlid={0} texti="RNA lesið" flokkur="daufur" />
    <Merki position={[2.55, 0.95, 1]} hlid={0} texti={lyf ? 'Smíðin er stopp' : 'Tvöfalt RNA'} flokkur={lyf ? '' : 'daufur'} />
    {(!lyf || fast) && <Merki position={[MID.x, MID.y, MID.z + 0.3]} hlid={sima ? -16 : -90} texti={lyf ? (sima ? 'Lyfið er fast' : 'Lyfið er komið í keðjuna') : 'Hér bætist við'} flokkur="lina fremst" />}
  </group>
}

/* ---------- Hlekkurinn sem stöðvar ---------- */
export const Kedjan = (e: Senueigindi) => <Kedja {...e} rna={{ litur: SOF, nafn: 'Sófosbúvír í stað U', af: 'Næsta kemst ekki að' }} />

/* ---------- Veiran hverfur úr lifrinni ---------- */
export function Lifrin({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), T = useTimi(lyf), [buid, setBuid] = useState(false)
  useFrame(() => { const b = lyf && T.current > 1.6; if (b !== buid) setBuid(b) })
  return <group position={[0, sima ? -0.5 : 0, 0]}><Lifrarveira s={0} stig={buid ? 5 : 3} /></group>
}
