import { useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import HEMO from '../../data/mork/hemo.json'
import { gull, useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Lyfjasameind, type Sameind } from '../Senur'
import type { Senueigindi } from '../sena'
import { grein, lerp, type P3 } from './sameiginlegt/grunnur'

const LYF = '#b4e83c', HEM = '#a8322a', JARN = '#ff8a3a', LITAREFNI = '#4a2a12', SNIK = '#5f86d8', KJ = '#c03c98'
/** Snið rauðs blóðkorns: hálf þykkt við fjarlægð r frá miðju. bolga gerir það kúlulaga þegar sníkjudýrið fyllir það. */
const thykkt = (r: number, bolga = 0) => Math.sqrt(Math.max(0, 1 - r * r)) * lerp(0.1036 + 1.0013 * r * r - 0.5614 * r ** 4, 0.62, bolga)
const kornnet = (bolga = 0) => { const p: THREE.Vector2[] = [], n = 46; for (let i = 0; i <= n; i++) { const w = (Math.PI * i) / n, r = Math.sin(w); p.push(new THREE.Vector2(i === 0 || i === n ? 0.0001 : r, -Math.sign(Math.cos(w)) * thykkt(r, bolga))) } return new THREE.LatheGeometry(p, 72) }

/* ---------- Rauða blóðkornið ---------- */
const HR = 16, NM = 16, BAE = gull(NM), SAETI: P3 = [0.2, 0.08, 0.02]
const GRANNAR: P3[] = [[-3.35, 1.9, -0.9], [-3.5, -1.5, -0.7], [3.05, 2.15, -1.1], [3.3, -1.55, -0.8], [-0.4, 3.1, -1.6]]
const STIG = ['Ungt sníkjudýr', 'Það étur blóðrauðann', 'Það skiptir sér', 'Frumurnar sýkja önnur blóðkorn']
export function Raudkornid({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), T = useTimi(lyf), [st, setSt] = useState(0), sr = useRef(0), b = useNet('blodfrumur')
  const bak = useMemo(() => new THREE.MeshStandardMaterial({ color: '#8e1c22', roughness: 0.6, side: THREE.BackSide, transparent: true }), []), fram = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#d83a40', roughness: 0.25, clearcoat: 0.8, transparent: true, opacity: 0.2, depthWrite: false }), [])
  const cyt = useVef({ a: SNIK, b: '#2c4688', tid: 4, hryf: 0.05, gljai: 0.35 }), kja = useVef({ a: KJ, b: '#6e1c56', tid: 4, hryf: 0.03, gljai: 0.4 }), bola = useVef({ a: '#d8c2a0', b: '#9a7a50', tid: 4, hryf: 0.02, gljai: 0.4 })
  const g = useMemo(() => ({ k0: kornnet(0), k1: kornnet(1) }), []), korn = useRef<THREE.Group>(null), hringur = useRef<THREE.Mesh>(null), kjarni = useRef<THREE.Mesh>(null), fruma = useRef<THREE.Mesh>(null), bol = useRef<THREE.Mesh>(null), snik = useRef<THREE.Group>(null), S = useRef({ vex: 0, skipt: 0, sprengt: 0, lif: 1 })
  const net = useMemo(() => { const q = g.k0.clone(); q.morphAttributes.position = [g.k1.attributes.position]; q.morphAttributes.normal = [g.k1.attributes.normal]; return q }, [g]), mb = useRef<THREE.Mesh>(null), mf = useRef<THREE.Mesh>(null)
  useFrame(() => {
    const t = T.current, u = lyf ? 0 : (t % HR) / HR, s = S.current
    // Án lyfs: hringur, vöxtur, skipting og sprenging. Með lyfi deyr hringurinn og miltað nær leifunum út.
    s.vex = lyf ? 0 : mjuk(0.16, 0.5, u); s.skipt = lyf ? 0 : mjuk(0.52, 0.7, u); s.sprengt = lyf ? 0 : mjuk(0.76, 0.8, u); const v = lyf ? (t % HR) : 0, dautt = lyf ? mjuk(3, 5.2, v) : 0, ut = lyf ? mjuk(7.2, 9.6, v) : 0, inn = lyf ? mjuk(0, 0.8, v) * (1 - mjuk(HR - 1, HR, v)) : mjuk(0, 0.03, u); s.lif = 1 - dautt
    const bolga = 0.75 * mjuk(0.2, 0.7, u), e = lyf ? 0 : s.sprengt
    ;[mb, mf].forEach((m) => { if (m.current?.morphTargetInfluences) m.current.morphTargetInfluences[0] = bolga })
    if (korn.current) { korn.current.scale.setScalar(Math.max(0.001, (inn * 0.15 + 0.85) * (1 + 0.3 * e))); korn.current.visible = e < 0.98 }
    bak.opacity = inn * (1 - e); fram.opacity = 0.2 * inn * (1 - e)
    if (snik.current) { snik.current.position.set(lerp(SAETI[0], 0, s.vex) + 3.0 * ut, lerp(SAETI[1], 0, s.vex) * 2 - 0.9 * ut, lerp(0.14, 0.05, s.vex) + 0.7 * ut); snik.current.scale.setScalar(Math.max(0.001, inn * (1 - 0.35 * dautt) * (1 - mjuk(11, 12.4, v)))) }
    const h = (1 - mjuk(0.1, 0.35, s.vex)) * (1 - s.skipt)
    if (hringur.current) { hringur.current.visible = h > 0.02; hringur.current.scale.set(h * (1 - 0.62 * dautt), h * (1 - 0.62 * dautt), h * (1 + 0.6 * dautt)); hringur.current.rotation.z = t * 0.12 * (1 - dautt) }
    if (kjarni.current) { const k = 1 - s.skipt; kjarni.current.visible = k > 0.02; const a = lyf ? 0.9 : t * 0.12 + 0.9, r = lerp(0.36, 0.55, s.vex) * (1 - 0.7 * dautt); kjarni.current.position.set(Math.cos(a) * r, Math.sin(a) * r, lerp(0.05, 0.5, s.vex)); kjarni.current.scale.setScalar(k * lerp(1, 1.9, s.vex) * (1 - 0.15 * dautt)) }
    if (fruma.current) { const k = mjuk(0.08, 1, s.vex) * (1 - s.skipt); fruma.current.visible = k > 0.02; fruma.current.scale.set(0.98 * k, 0.86 * k, 0.42 * k); fruma.current.rotation.z = 0.2 * Math.sin(t * 0.5) }
    if (bol.current) { const k = mjuk(0.2, 0.7, s.vex) * (1 - mjuk(0.3, 1, s.skipt)); bol.current.visible = k > 0.02; bol.current.scale.set(0.46 * k, 0.42 * k, 0.2 * k); bol.current.position.set(-0.22, -0.12, 0.36) }
    const n = lyf ? (ut > 0.05 && v < 12.4 ? 2 : dautt > 0.4 && v < 7.2 ? 1 : v >= 12.4 ? 3 : 0) : u < 0.29 ? 0 : u < 0.55 ? 1 : u < 0.77 ? 2 : 3; if (n !== sr.current) { sr.current = n; setSt(n) }
  })
  const LT = ['Lyfið berst inn í kornið', 'Sníkjudýrið deyr', 'Miltað nær leifunum út', 'Kornið heldur áfram']
  return <group position={sima ? [0.05, 1.1, 0] : [1.25, 0.15, 0]} scale={sima ? 0.6 : 1.12}>
    <group rotation={[0, 0, 0]}>
      <group ref={korn} rotation={[-0.34, 0.3, 0]}><group scale={2.05} rotation={[Math.PI / 2, 0, 0]}><mesh ref={(o) => { mb.current = o; o?.updateMorphTargets() }} geometry={net} material={bak} raycast={() => null} /><mesh ref={(o) => { mf.current = o; o?.updateMorphTargets() }} geometry={net} material={fram} renderOrder={6} raycast={() => null} /></group></group>
      <group ref={snik}>
        <mesh ref={hringur} material={cyt} raycast={() => null}><torusGeometry args={[0.36, 0.075, 18, 60]} /></mesh>
        <mesh ref={kjarni} material={kja} raycast={() => null}><sphereGeometry args={[0.125, 30, 22]} /></mesh>
        <mesh ref={fruma} material={cyt} raycast={() => null}><icosahedronGeometry args={[1, 20]} /></mesh>
        <mesh ref={bol} material={bola} raycast={() => null}><sphereGeometry args={[1, 36, 26]} /></mesh>
        {/* Brúnir kristallar úr hemi hrannast upp í safabólunni */}
        <Agnir n={26} litur={LITAREFNI} ljos={0.08} f={(i, t, o) => { const s = S.current, k = mjuk(0.15 + (i / 26) * 0.6, 0.35 + (i / 26) * 0.6, s.vex); if (k <= 0 || lyf) return false; const a = i * 2.4 + Math.sin(t * 1.4 + i) * 0.25, r = 0.3 * Math.sqrt((i + 0.5) / 26), c = s.skipt; o.position.set(lerp(-0.22, 0, c) + Math.cos(a) * r * (1 + s.sprengt * 2.2), lerp(-0.12, 0, c) + Math.sin(a) * r * (1 + s.sprengt * 2.2), 0.52 + 0.05 * slembi(i, 1471)); o.rotation.set(i + t * 0.6, i * 2, t * 0.5); o.scale.setScalar(k * (1 - mjuk(0.9, 1, (t % HR) / HR)) * (1 - 0.35 * s.sprengt)) }}><boxGeometry args={[0.055, 0.17, 0.055]} /></Agnir>
      </group>
      {/* Nýju frumurnar: raðast í hnapp, kornið springur og þær fara í næstu blóðkorn */}
      <Eintok n={NM} efni={cyt} geo={useMemo(() => new THREE.SphereGeometry(1, 26, 20).translate(0, -0.12, 0).scale(0.2, 0.26, 0.2), [])} f={(i, o) => faerslu(i, S.current, (T.current % HR) / HR, o, lyf)} />
      <Eintok n={NM} efni={kja} geo={useMemo(() => new THREE.SphereGeometry(0.11, 20, 16).translate(0, 0.07, 0.13), [])} f={(i, o) => faerslu(i, S.current, (T.current % HR) / HR, o, lyf)} />
      {GRANNAR.map((p, i) => (sima && i !== 1 && i !== 2 ? null : <Granni key={i} p={sima ? [p[0] * 0.78, p[1], p[2]] : p} i={i} g={b.raudkorn} />))}
      {lyf && <Agnir n={46} litur={LYF} ljos={0.35} f={(i, t, o) => { const v = T.current % HR, u = v / 4.6 - 0.45 * slembi(i, 1472); if (u <= 0 || u >= 1.5) return false; const a = slembi(i, 1473) * 6.28, r = lerp(4.6, 0.1 + 1.1 * slembi(i, 1474), mjuk(0, 0.9, u)); o.position.set(SAETI[0] + Math.cos(a) * r, SAETI[1] * 2 + Math.sin(a) * r, lerp(1.4, 0.26, mjuk(0, 0.9, u))); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 7) * (1 - mjuk(1.15, 1.5, u))) }}><octahedronGeometry args={[0.1, 0]} /></Agnir>}
    </group>
    <Merki position={[-1.35, 1.75, 0.3]} hlid={sima ? 0 : -46} texti="Rautt blóðkorn" flokkur={sima ? 'daufur' : 'lina'} />
    <Merki position={[lyf && st === 2 ? 2.3 : 0.3, sima ? -2.45 : -2.2, 0.6]} texti={lyf ? LT[st] : STIG[st]} flokkur="fremst" />
  </group>
}
function faerslu(i: number, s: { skipt: number; sprengt: number }, u: number, o: THREE.Object3D, lyf: boolean) {
  if (lyf || s.skipt <= 0.02) return false
  const d = BAE[i], G = GRANNAR[i % GRANNAR.length], ut = mjuk(0.77, 0.96, u), k = mjuk(0.05 + 0.5 * (i / NM), 0.45 + 0.5 * (i / NM), s.skipt), r = 0.98 * lerp(0.4, 1, s.skipt), a = i * 1.9
  o.position.set(d.x * r, d.y * r, 0.1 + d.z * 0.42).lerp(TMP.set(G[0] + 0.35 * Math.cos(a), G[1] + 0.35 * Math.sin(a), G[2] + 0.45), ut); o.position.x += 0.5 * Math.sin(ut * Math.PI) * Math.sin(i * 2.7); o.position.y += 0.5 * Math.sin(ut * Math.PI) * Math.cos(i * 2.1)
  o.rotation.set(0, 0, Math.atan2(d.y, d.x) - Math.PI / 2 + ut * 0.6); o.scale.setScalar(Math.max(0.001, k * (1 - 0.35 * ut) * (1 - mjuk(0.94, 0.985, u))))
}
const TMP = new THREE.Vector3()
function Granni({ p, i, g }: { p: P3; i: number; g: THREE.BufferGeometry }) {
  const e = useVef({ a: '#c8303a', b: '#7a161c', tid: 3, hryf: 0.02, gljai: 0.4 }), r = useRef<THREE.Mesh>(null), t = useRef(i * 3)
  useFrame((_, dt) => { t.current += Math.min(dt, 0.05); r.current?.rotation.set(1.15 + 0.25 * Math.sin(t.current * 0.35 + i), 0.3 * Math.sin(t.current * 0.28), t.current * 0.1); r.current?.position.set(p[0], p[1] + 0.12 * Math.sin(t.current * 0.6), p[2]) })
  return <mesh ref={r} geometry={g} material={e} scale={0.98} raycast={() => null} />
}

/* ---------- Járnið og peroxíðbrúin ---------- */
const D = HEMO as unknown as { midj: P3[]; hemst: Sameind[]; hem: Sameind; meso: P3; lyf: Sameind; oo: [number, number] }
/** Lyfið eftir að brúin rofnar: tengið á milli súrefnisatómanna er farið og þau færast sundur. */
const ROFIN: Sameind = { a: D.lyf.a.map((a, i) => { const k = D.oo.indexOf(i); return k < 0 ? a : ([a[0], a[1] + (k ? 0.1 : -0.1), a[2] - 0.05, a[3]] as Sameind['a'][number]) }), t: D.lyf.t.filter(([i, j]) => !(D.oo.includes(i) && D.oo.includes(j))) }
const Y = new THREE.Vector3(0, 1, 0)
/** Hem sem eitt net, kúlur og tengi. */
function hemnet(r: number) {
  const p = D.hem.a.map((a) => new THREE.Vector3(a[1], a[2], a[3])), q = new THREE.Quaternion(), m = new THREE.Matrix4(), e = new THREE.Vector3(1, 1, 1)
  const net = p.map((v) => new THREE.SphereGeometry(r * 1.25, 12, 9).translate(v.x, v.y, v.z) as THREE.BufferGeometry)
  D.hem.t.forEach(([i, j]) => { const d = p[j].clone().sub(p[i]), l = d.length(); q.setFromUnitVectors(Y, d.normalize()); net.push(new THREE.CylinderGeometry(r * 0.7, r * 0.7, l, 8, 1).applyMatrix4(m.compose(p[i].clone().add(p[j]).multiplyScalar(0.5), q, e))) })
  return mergeGeometries(net.map((x) => { const y = x.toNonIndexed(); return y }))!
}
const HJ = 13, RODN = 11, BIL = 0.47, FERLI: P3[] = [[-0.75, 0, 1.4], [0.95, 0.05, 1.5], [0.4, -1.4, 1.5], [2.1, -1.3, 1.3]]
const LI: [string, string][] = [['#c8565a', '#742428'], ['#d88a6a', '#80402a'], ['#c8565a', '#742428'], ['#d88a6a', '#80402a']]
export function Jarnid({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-hemo'), T = useTimi(lyf), hn = useMemo(() => hemnet(0.045), [])
  const e0 = useVef({ a: LI[0][0], b: LI[0][1], tid: 1.8, hryf: 0.04 }), e1 = useVef({ a: LI[1][0], b: LI[1][1], tid: 1.8, hryf: 0.04 }), en = useVef({ a: '#6a8ad8', b: '#2c4488', tid: 1.8, hryf: 0.04 }), kr = useMemo(() => new THREE.MeshStandardMaterial({ color: '#7a3a1c', roughness: 0.45 }), []), hm = useMemo(() => new THREE.MeshStandardMaterial({ color: HEM, roughness: 0.4, emissive: '#5a1008', emissiveIntensity: 0.35 }), [])
  const ked = useRef<(THREE.Group | null)[]>([]), hr = useRef<(THREE.Group | null)[]>([]), lh = useRef<(THREE.Group | null)[]>([]), lr = useRef<(THREE.Group | null)[]>([]), lg = useRef<(THREE.Group | null)[]>([]), bl = useRef<(THREE.Mesh | null)[]>([]), pl = useRef<THREE.Group>(null), rod = useRef<THREE.Group>(null)
  const HBP: P3 = sima ? [-1.1, 1.9, -0.6] : [-1.7, 1.65, -0.6], PLP: P3 = sima ? [1.55, 1.75, -0.7] : [2.05, 1.6, -0.8], KRP: P3 = sima ? [-1.6, -1.75, 0] : [-1.95, -1.25, 0], KHORN = 0.95
  const enda = useMemo(() => new THREE.Vector3(KRP[0], KRP[1], KRP[2]), [KRP[0], KRP[1], KRP[2]]), v = useMemo(() => new THREE.Vector3(), []), ax = useMemo(() => new THREE.Vector3(Math.sin(KHORN), 0, Math.cos(KHORN)), [])
  useFrame(() => {
    const t = T.current, u = (t % HJ) / HJ, fyrsta = lyf && t < HJ
    // Blóðrauðinn kemur, ensímið klippir hann og keðjurnar leysast sundur
    const inn = mjuk(0, 0.1, u), sund = mjuk(0.16, 0.36, u), eyd = mjuk(0.26, 0.46, u)
    ked.current.forEach((o, i) => { if (!o) return; const m = D.midj[i]; o.position.set(HBP[0] + m[0] * (1 + 0.75 * sund) - (1 - inn) * 1.4, HBP[1] + m[1] * (1 + 0.6 * sund) + (1 - inn) * 0.8, HBP[2] + m[2]); o.rotation.set(0.3 * sund * (i % 2 ? 1 : -1), 0.4 * sund, 0.25 * Math.sin(t * 0.5) + 0.3 * sund * (i - 1.5)); o.scale.setScalar(Math.max(0.001, inn * (1 - eyd))) })
    if (pl.current) { const n = mjuk(0.1, 0.2, u) * (1 - mjuk(0.4, 0.52, u)); pl.current.position.set(PLP[0] - 1.35 * n, PLP[1] - 0.1 * n, PLP[2]); pl.current.rotation.z = 1.3 + 0.1 * Math.sin(t * 6) * n }
    hr.current.forEach((o, i) => {
      if (!o) return; const m = D.midj[i], f = FERLI[i], a = mjuk(0.22 + i * 0.02, 0.44 + i * 0.02, u), s = lerp(0.4, 1, a), x = lyf ? 0 : mjuk(0.56 + i * 0.07, 0.72 + i * 0.07, u), rek = lyf ? mjuk(0.86, 1, u) : 0
      o.position.set(lerp(HBP[0] + m[0], f[0], a), lerp(HBP[1] + m[1], f[1], a), lerp(HBP[2] + m[2], f[2] - (sima ? 0.3 : 0), a)); v.copy(ax).multiplyScalar((i + 1) * BIL).add(enda); o.position.lerp(v, x); o.position.y += 0.07 * Math.sin(t * 1.3 + i) * (1 - x) * a - rek * 0.5
      o.rotation.set(lerp(-0.35 + 0.12 * Math.sin(t * 0.9 + i), 0, x), lerp(0.3 * Math.sin(t * 0.7 + i * 2), KHORN, x), lerp(i * 1.2, ((i + 1) % 2) * Math.PI, x)); o.scale.setScalar(Math.max(0.001, inn * s * mjuk(0.2, 0.24, u) * (1 - rek) * lerp(1, 0.92, x)))
      // Lyfið: leggst að járninu, brúin rofnar og bútarnir festast
      const L = lg.current[i], A = lh.current[i], B = lr.current[i], F = bl.current[i]; if (!L || !A || !B || !F) return
      const kem = mjuk(0.42 + i * 0.05, 0.56 + i * 0.05, u), brot = u > 0.6 + i * 0.05, q = u - (0.6 + i * 0.05); L.visible = lyf && kem > 0; A.visible = !brot; B.visible = brot
      L.position.set(lerp(i % 2 ? 3.2 : -2.6, brot ? 0.05 : 0, kem), lerp(1.8, brot ? -0.18 : 0, kem), lerp(1.6, brot ? 0.42 : 0.52, kem)); L.rotation.set(-1.45 * kem, 0, lerp(2, 0, kem)); L.scale.setScalar(Math.min(1, kem * 5)); const bj = brot ? Math.exp(-Math.max(0, q) * 34) : 0; F.visible = lyf && bj > 0.03; F.scale.setScalar(0.12 + 0.5 * (1 - bj)); (F.material as THREE.MeshBasicMaterial).opacity = 0.75 * bj
    })
    if (rod.current) { const x = lyf ? 0 : mjuk(0.94, 1, u); rod.current.position.copy(enda).addScaledVector(ax, -x * 0) }
    void fyrsta
  })
  return <group position={sima ? [0.1, 1.15, 0] : [1.2, 0.05, 0]} scale={sima ? 0.6 : 1}>
    {[0, 1, 2, 3].map((i) => <group key={i} ref={(o) => { ked.current[i] = o }}><mesh geometry={g[`hb${i}`]} material={i % 2 ? e1 : e0} raycast={() => null} /></group>)}
    <group ref={pl}><mesh geometry={g.plasm} material={en} raycast={() => null} />
      {lyf && <Agnir n={9} litur={LYF} ljos={0.3} f={(i, _t, o) => { const t = T.current, k = mjuk(HJ * 0.66 + i * 1.6, HJ * 0.72 + i * 1.6, t); if (k <= 0) return false; const a = i * 2.4, r = 0.95 + 0.25 * slembi(i, 1475); o.position.set(Math.cos(a) * r * 1.25 * (1 + (1 - k) * 1.5), Math.sin(a) * r * 0.85 * (1 + (1 - k) * 1.5), 0.75 + 0.25 * slembi(i, 1476)); o.rotation.set(i, i * 2, 0); o.scale.setScalar(k) }}><octahedronGeometry args={[0.15, 0]} /></Agnir>}
    </group>
    {/* Bútar úr blóðrauðanum */}
    <Agnir n={70} litur="#e09a80" ljos={0.12} f={(i, t, o) => { const u = (T.current % HJ) / HJ, k = mjuk(0.26 + 0.12 * slembi(i, 1477), 0.32 + 0.12 * slembi(i, 1477), u) * (1 - mjuk(0.5, 0.78, u)); if (k <= 0) return false; const a = slembi(i, 1478) * 6.28, r = 0.4 + 2.4 * mjuk(0.26, 0.8, u) * slembi(i, 1479); o.position.set(HBP[0] + Math.cos(a) * r, HBP[1] + Math.sin(a) * r * 0.7, HBP[2] + 0.6 * slembi(i, 1480)); o.rotation.set(t + i, i, 0); o.scale.setScalar(k) }}><capsuleGeometry args={[0.045, 0.13, 6, 10]} /></Agnir>
    {[0, 1, 2, 3].map((i) => <group key={i} ref={(o) => { hr.current[i] = o }}>
      <mesh geometry={hn} material={hm} raycast={() => null} /><mesh raycast={() => null}><sphereGeometry args={[0.115, 26, 18]} /><meshStandardMaterial color={JARN} emissive={JARN} emissiveIntensity={0.4} roughness={0.35} /></mesh>
      <group ref={(o) => { lg.current[i] = o }} visible={false}><group ref={(o) => { lh.current[i] = o }}><Lyfjasameind m={D.lyf} r={0.062} kol={LYF} /></group><group ref={(o) => { lr.current[i] = o }}><Lyfjasameind m={ROFIN} r={0.062} kol={LYF} /></group></group>
      <mesh ref={(o) => { bl.current[i] = o }} position={[0, 0, 0.4]} visible={false} raycast={() => null}><sphereGeometry args={[1, 24, 18]} /><meshBasicMaterial color="#fff0b0" transparent opacity={0} depthWrite={false} /></mesh>
    </group>)}
    {/* Kristallinn: hem staflast í röð */}
    <group ref={rod} position={KRP}>
      <Eintok n={RODN * 2} efni={kr} geo={hn} f={(i, o) => { const r = i % 2, k = Math.floor(i / 2); o.position.copy(ax).multiplyScalar(-k * BIL + (r ? -BIL * 0.5 : 0)); o.position.y += r ? -0.95 : 0; o.rotation.set(0, KHORN, (k % 2) * Math.PI); o.scale.setScalar(0.92 * (o.position.x < (sima ? -1.6 : -3.4) ? 0 : 1)) }} />
      <Agnir n={RODN * 2} litur={JARN} ljos={0.15} r={0.09} f={(i, _t, o) => { const r = i % 2, k = Math.floor(i / 2); o.position.copy(ax).multiplyScalar(-k * BIL + (r ? -BIL * 0.5 : 0)); if (o.position.x < (sima ? -1.6 : -3.4)) return false; o.position.y += r ? -0.95 : 0 }} />
    </group>
    <Merki position={[HBP[0], HBP[1] + 1.35, 0.2]} texti="Blóðrauði" flokkur="" />
    <Merki position={[PLP[0] + (sima ? 0 : 0.95), PLP[1] - (sima ? -1.3 : 0.9), 0.6]} texti={lyf ? 'Lyfið festist líka hér' : sima ? 'Ensím' : 'Ensím sníkjudýrsins'} flokkur={lyf ? 'fremst' : 'daufur'} />
    {lyf && <Merki position={[1.2, sima ? -2.3 : -2.25, 1.4]} texti="Brúin rofnar við járnið" flokkur="fremst" />}
    <Merki position={[KRP[0] + (sima ? 0.2 : -0.6), KRP[1] + 0.85, 0.3]} texti="Brúnn kristall" flokkur="daufur" />
  </group>
}

/* ---------- Háræð í heilanum ---------- */
const NF = 13, L = 12.6, VX = 1.5, VR = 1.28, FAST: { x: number; h: number }[] = [{ x: -3.5, h: 1 }, { x: -1.9, h: -1 }, { x: -0.2, h: 1 }, { x: 1.4, h: -1 }, { x: 3, h: 1 }, { x: 4.5, h: -1 }]
export function Haraedin({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), T = useTimi(lyf), K = useMjukt(lyf ? 1 : 0, 0.22), b = useNet('blodfrumur'), rek = useRef(0), sj = useRef<(THREE.Group | null)[]>([])
  const veg = useVef({ a: '#cf8a86', b: '#7c3a40', tid: 1.6, hryf: 0.02, gljai: 0.35, tvihlida: true }), kja = useVef({ a: '#8a62b8', b: '#4c2f7a', tid: 3, hryf: 0.02, gljai: 0.4 }), sy = useVef({ a: '#a8303c', b: '#5c121c', tid: 3, hryf: 0.03, gljai: 0.35 }), ra = useVef({ a: '#cc2a34', b: '#7c121c', tid: 3, hryf: 0.02, gljai: 0.4 }), tg = useVef({ a: '#c8a6e0', b: '#6a4a90', tid: 2.4, hryf: 0.02, gljai: 0.35 })
  const g = useMemo(() => {
    const k = kornnet(0.55), p = k.attributes.position, q: THREE.BufferGeometry[] = [k.toNonIndexed()]
    for (let i = 0; i < 70; i++) { const j = Math.floor(slembi(i, 1481) * p.count); q.push(new THREE.SphereGeometry(0.045, 8, 6).translate(p.getX(j), p.getY(j), p.getZ(j)).toNonIndexed()) }
    const taug = (x: number, y: number, s: number) => mergeGeometries([new THREE.SphereGeometry(0.42, 36, 26).scale(1, 0.9, 0.8).translate(x, y, -0.4).toNonIndexed(), ...[0, 1, 2, 3, 4].map((i) => { const a = i * 1.256 + s, r = 1.15 + 0.4 * slembi(i, 1482); return grein([[x, y, -0.4], [x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.4, -0.4], [x + Math.cos(a + 0.25) * r, y + Math.sin(a + 0.25) * r * 0.62, -0.45]], 0.16, 0.035, 0.7).toNonIndexed() })])!
    return { syk: mergeGeometries(q)!, veggur: new THREE.CylinderGeometry(VR, VR, L, 72, 40, true, Math.PI * 0.54, Math.PI * 1.02).rotateZ(Math.PI / 2), taugar: [taug(-3.1, 2.35, 0.5), taug(2.1, 2.45, 1.2), taug(-0.8, -2.45, 0.9), taug(4.1, -2.4, 0.2)] }
  }, [])
  /** Hve fast hvert sýkt blóðkorn situr: 1 fast, 0 farið. Þau leysast upp eitt af öðru með lyfinu. */
  const fast = (i: number) => (lyf ? 1 - mjuk(2 + i * 0.9, 4.6 + i * 0.9, T.current) : 1)
  useFrame((_, dt) => {
    const fj = FAST.reduce((s, _f, i) => s + fast(i), 0) / FAST.length; rek.current += Math.min(dt, 0.05) * lerp(0.115, 0.022, fj)
    sj.current.forEach((o, i) => { if (!o) return; const k = fast(i), f = FAST[i]; o.position.set(f.x + 0.03 * Math.sin(T.current * 1.4 + i), f.h * (VR - 0.42), 0.15 + 0.12 * (i % 2)); o.rotation.set(0.35 * f.h + 0.5, 0.2 * i, 0.12 * Math.sin(i * 3)); o.scale.setScalar(Math.max(0.001, 0.72 * (0.25 + 0.75 * k) * Math.min(1, k * 4))) })
  })
  const u = (i: number) => (i / NF + rek.current) % 1
  return <group position={sima ? [0, 1.05, 0] : [1.1, 0.1, 0]} scale={sima ? 0.56 : 0.96}>
    <mesh geometry={g.veggur} material={veg} position={[sima ? 0 : VX, 0, 0]} raycast={() => null} />
    {[-4.4, -1, 2.3, 5.3].map((x, i) => <mesh key={i} position={[x, (i % 2 ? -1 : 1) * (VR + 0.02), -0.1]} scale={[0.62, 0.17, 0.4]} material={kja} raycast={() => null}><sphereGeometry args={[1, 36, 24]} /></mesh>)}
    {g.taugar.map((x, i) => <mesh key={i} geometry={x} material={tg} raycast={() => null} />)}
    {/* Heilbrigð blóðkorn í röð. Þau troðast framhjá þeim sýktu. */}
    <Eintok n={NF} efni={ra} geo={b.raudkorn} f={(i, o, t) => { const s = u(i), x = lerp(sima ? -6.2 : -4.7, sima ? 6.2 : 7.6, s); let y = 0.1 * Math.sin(i * 2 + t * 0.4), kr = 0; FAST.forEach((f, j) => { const w = fast(j) * Math.exp(-(((x - f.x) / 0.75) ** 2)); y -= f.h * 0.5 * w; kr = Math.max(kr, w) }); o.position.set(x, y, 0.05); o.rotation.set(0.25 + 0.2 * Math.sin(i), 0, 1.25 + 0.35 * Math.sin(i * 1.7) + 0.3 * kr); o.scale.setScalar(0.74 * Math.min(1, s * 14, (1 - s) * 14)); o.scale.x *= 1 - 0.3 * kr }} />
    {FAST.map((_, i) => <group key={i} ref={(o) => { sj.current[i] = o }}><mesh geometry={g.syk} material={sy} raycast={() => null} /><Agnir n={12} litur={LITAREFNI} ljos={0.05} f={(j, _t, o) => { const a = j * 2.4, r = 0.24 * Math.sqrt(j / 12); o.position.set(Math.cos(a) * r, 0.52, Math.sin(a) * r); o.rotation.set(j, j * 2, 0) }}><boxGeometry args={[0.07, 0.07, 0.16]} /></Agnir></group>)}
    {/* Súrefni berst út í heilavefinn þegar blóðið rennur */}
    <Agnir n={54} litur="#7fd0ff" ljos={0.35} r={0.06} f={(i, _t, o) => { const s = (slembi(i, 1483) + rek.current * 3.2) % 1, h = i % 2 ? 1 : -1, x = lerp(-5.6, 5.8, slembi(i, 1484)); if (slembi(i, 1485) > lerp(0.28, 1, K.current)) return false; o.position.set(x + 0.3 * Math.sin(s * 5 + i), h * lerp(0.6, 2.7, s), 0.5 - 0.5 * s); o.scale.setScalar(Math.min(1, s * 7, (1 - s) * 5)) }} />
    {lyf && <Agnir n={60} litur={LYF} ljos={0.35} f={(i, t, o) => { const s = (slembi(i, 1486) + T.current * 0.085) % 1, k = 1 - mjuk(9, 14, T.current); if (k <= 0) return false; o.position.set(lerp(sima ? -6.2 : -4.6, sima ? 6.2 : 7.6, s), (slembi(i, 1487) - 0.5) * 2, 0.75 + 0.3 * slembi(i, 1488)); o.rotation.set(t + i, i, 0); o.scale.setScalar(k * Math.min(1, s * 9, (1 - s) * 9)) }}><octahedronGeometry args={[0.1, 0]} /></Agnir>}
    <Merki position={[sima ? -1.9 : -3.5, sima ? 3.35 : 1.62, 0.6]} hlid={0} texti="Háræð í heilanum" flokkur="daufur" />
    <Merki position={[1.4, -VR - 0.62, 0.9]} texti={lyf ? 'Blóðið rennur aftur' : 'Sýkt blóðkorn stífla æðina'} flokkur="fremst" />
    {!sima && <Merki position={[2.1, 3.1, 0]} texti="Taugafruma" flokkur="daufur" />}
  </group>
}
