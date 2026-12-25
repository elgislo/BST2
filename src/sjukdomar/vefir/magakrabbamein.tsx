import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { GERD, GLUGGI, Lag, magaefni, Nagrannar, Opinn, UTAN } from '../../magi/efni'
import { hringur, HVILD, innan, innri, Kantur, Skel, TOPPUR, utan, type Skelval, type Stada } from '../../magi/form'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { useBodefni } from './sameiginlegt/bodefni'

/** hp: H. pylori. bo: bólga. ry: rýrnuð og breytt slímhúð. ae: æxli. ei: eitlar. me: meinvörp í lifur. sk: neðri hlutinn tekinn. */
const STIG = [
  { hp: 0, bo: 0, ry: 0, ae: 0, ei: 0, me: 0, sk: 0, merki: 'Heil slímhúð', nd: 'Heilir kirtlar' },
  { hp: 1, bo: 1, ry: 0, ae: 0, ei: 0, me: 0, sk: 0, merki: 'Bakterían veldur bólgu', nd: 'Ónæmisfrumur safnast að' },
  { hp: 0.6, bo: 0.6, ry: 1, ae: 0, ei: 0, me: 0, sk: 0, merki: 'Slímhúðin þynnist', nd: 'Slímfrumur eins og í þarmi' },
  { hp: 0.25, bo: 0.5, ry: 0.7, ae: 0.75, ei: 0, me: 0, sk: 0, merki: 'Æxli með sári í miðju', nd: 'Frumur brjótast niður' },
  { hp: 0.15, bo: 0.5, ry: 0.7, ae: 1, ei: 1, me: 1, sk: 0, merki: 'Vex í gegnum vegginn', nd: 'Frumur brjótast niður' },
  { hp: 0, bo: 0.12, ry: 0, ae: 0, ei: 0, me: 0, sk: 0, merki: 'Bakterían er horfin', nd: 'Bólgan hjaðnar' },
  { hp: 0, bo: 0, ry: 0, ae: 0, ei: 0, me: 0, sk: 1, merki: 'Maginn tengdur við smágirni', nd: 'Heilir kirtlar' },
]
type P3 = [number, number, number]
const S0 = 0.72, H0 = 2.05, NA = 300, SK = 0.56, HH: [number, number] = [GLUGGI, Math.PI * 2 - GLUGGI]
const stadur = (s: number, h: number, k: number) => innan(s, h, k, HVILD, new THREE.Vector3())
/** Frumurnar mynda upphleyptan kant í kringum sár. */
const AEXLI = Array.from({ length: NA }, (_, i) => { const d = Math.sqrt((i + 0.5) / NA), w = i * 2.399963, inn = 0.4 * Math.exp(-(((d - 0.62) / 0.24) ** 2)), k = 1 - inn * slembi(i, 1) + 0.06 * slembi(i, 2); return { d, p: stadur(S0 + 0.125 * d * Math.cos(w), Math.max(GLUGGI + 0.02, H0 + 0.98 * d * Math.sin(w)), k) } })
/** Vöxtur út í gegnum vegginn, sést í sárkantinum. */
const VEGG = Array.from({ length: 60 }, (_, i) => { const d = i / 60; return { d, p: stadur(S0 + 0.085 * (slembi(i, 3) * 2 - 1) * (1 - 0.4 * d), GLUGGI + 0.01, lerp(1, 1.52, d)) } })
const BAKT = Array.from({ length: 54 }, (_, i) => [0.5 + 0.38 * slembi(i, 4), lerp(GLUGGI + 0.2, 4.7, slembi(i, 5)), i * 1.7] as P3)
const EITLAR = ([[0.42, 1.57], [0.52, 1.6], [0.62, 1.57], [0.72, 1.5], [0.6, 4.72], [0.7, 4.7], [0.8, 4.75]] as [number, number][]).map(([s, h]) => utan(s, h, HVILD, new THREE.Vector3(), 0.28))
const SYKTUR = (i: number) => (i > 0 && i < 6 ? 1 : 0)
const MEIN = [[-0.62, 0.35, 0.55], [-0.3, 0.55, 0.6], [-0.85, 0.05, 0.4], [-0.1, 0.25, 0.6]] as P3[]
/** Stubburinn mjókkar að tengingunni við smágirnið. */
const mjokka = (g: Skelval['geisli']): Skelval['geisli'] => (s, h, R, q) => lerp(g(s, h, R, q), 0.36 * (g === UTAN ? 1 : 0.8), mjuk(SK - 0.17, SK, s))
const YT = mjokka(UTAN), IN = mjokka((s, h, R, q) => innri(s, h, R, q))
function Stubbur() {
  const k = useMemo(() => HH.map((h) => new Kantur(h, YT, IN, 110, 6, [0.004, SK])), []), m = useMemo(() => { const x = magaefni(GERD.skurdur); x.opacity = 1; return x }, [])
  return <group>
    <Lag val={{ geisli: YT, h: HH, s: [0.004, SK] }} gerd={GERD.hala} /><Lag val={{ geisli: IN, h: HH, s: [TOPPUR, SK], nu: 150, nv: 150, snua: true }} gerd={GERD.slim} />
    {k.map((x, i) => <mesh key={i} geometry={x.geo} material={m} raycast={() => null} />)}
  </group>
}
const kr = (p: P3[]) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)), false, 'centripetal')
/** H. pylori: gormlaga stafur með svipum á endanum. */
const bakteria = () => mergeGeometries([
  new THREE.TubeGeometry(kr([[-0.5, 0, 0], [-0.25, 0.16, 0.05], [0, 0, 0], [0.25, -0.16, -0.05], [0.5, 0, 0]]), 34, 0.12, 12),
  new THREE.SphereGeometry(0.12, 14, 10).translate(-0.5, 0, 0), new THREE.SphereGeometry(0.12, 14, 10).translate(0.5, 0, 0),
  ...[-1, 0, 1, 2].map((k) => new THREE.TubeGeometry(kr([[0.55, 0.02 * k, 0], [0.8, 0.12 * k, 0.08], [1.05, 0.05 * k + 0.1, -0.05 * k], [1.35, 0.16 * k, 0.06]]), 20, 0.018, 6)),
])
/** Tveir magakirtlar skornir langsum: staður og snúningur hverrar frumu. */
const NK = 23, KIRTLAR = Array.from({ length: NK * 2 }, (_, i) => {
  const u = (i % NK) / (NK - 1), x0 = i < NK ? -0.42 : 0.42, L = 1.5, r = 0.2, l = L * 2 + Math.PI * r, d = u * l
  if (d < L) return { x: x0 - r, y: 0.75 - d, w: Math.PI / 2 }
  if (d > l - L) return { x: x0 + r, y: 0.75 - (l - d), w: -Math.PI / 2 }
  const a = Math.PI + ((d - L) / (Math.PI * r)) * Math.PI
  return { x: x0 + Math.cos(a) * r, y: 0.75 - L + Math.sin(a) * r, w: a + Math.PI / 2 }
})
const LIT = ['#b0609c', '#8c4488', '#c87890', '#7a3a78'].map((c) => new THREE.Color(c)), FR = { slim: new THREE.Color('#e0a090'), syra: new THREE.Color('#d0685c'), pepsin: new THREE.Color('#8c84c0'), bikar: new THREE.Color('#8cc0c8') }

export function Magakrabbinn({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), sj = useNet('sjuk'), bf = useNet('blodfrumur'), br = useNet('bris')
  const HP = useMjukt(a.hp, 0.8), BO = useMjukt(a.bo, 0.7), RY = useMjukt(a.ry, 0.6), AE = useMjukt(a.ae, 0.6), EI = useMjukt(a.ei, 0.6), ME = useMjukt(a.me, 0.5), st = useRef<Stada>({ ...HVILD }), T = useRef(0)
  const illt = useVef({ a: '#ffffff', b: '#a878a0', tid: 3, hryf: 0.04, gljai: 0.5 }), hold = useVef({ a: '#ffffff', b: '#b08080', tid: 4, hryf: 0.02, gljai: 0.4 }), gorn = useVef({ a: '#d08a78', b: '#94503f', tid: 5, hryf: 0.02, gljai: 0.6 }), neu = useVef({ a: '#c0aed4', b: '#806ca0', tid: 4, hryf: 0.02, gljai: 0.4 }), eitill = useVef({ a: '#c8a878', b: '#8c6c48', tid: 5, hryf: 0.02, gljai: 0.4 })
  const { e: raud, u: ub } = useBodefni({ a: '#c8202c', b: '#8c1020', tid: 3, hryf: 0.01, gljai: 0.8, gegn: 0.72, tvihlida: true }, 'magabolga', 'float n=vs(vO*2.2);if(n>bB*1.02-.02)discard;', { bB: 0 })
  const { e: fol, u: uf } = useBodefni({ a: '#dcb890', b: '#b48c68', tid: 6, hryf: 0.02, gljai: 0.5, tvihlida: true }, 'magarymd', 'float n=vs(vO*1.9+7.);if(n>bF*.56-.02)discard;', { bF: 0 })
  const e = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.4, clearcoat: 0.5, ...x }); return { sar: m('#7c1820', { roughness: 0.25 }), lifur: m('#9a4438', { transparent: true, opacity: 0.3, depthWrite: false, roughness: 0.8 }), kjarni: m('#4c2850'), saumur: m('#4a6ab8'), himna: m('#c8a07c', { roughness: 0.7 }) } }, [])
  const G = useMemo(() => {
    const svaedi = (k: number) => new Skel({ geisli: (x, h, R, q) => innri(x, h, R, q) * k, h: HH, s: [0.4, 0.93], nu: 110, nv: 100, snua: true }).geo, c = hringur(SK, [0]).c, d = hringur(SK - 0.02, [0]).c
    const t = c.clone().sub(d).normalize(), upp = d.toArray() as P3, p1 = c.clone().addScaledVector(t, 0.5).toArray() as P3
    return { raud: svaedi(0.985), fol: svaedi(0.97), hp: bakteria(), kula: new THREE.SphereGeometry(1, 24, 18), fruma: new RoundedBoxGeometry(0.16, 0.2, 0.2, 4, 0.05), gorn: new THREE.TubeGeometry(kr([upp, p1, [-0.85, -1.75, 1.2], [-1.2, -2.7, 0.9], [-0.9, -3.8, 0.6]]), 90, 0.37, 28), lok: new THREE.SphereGeometry(0.3, 28, 20), saumur: new THREE.CapsuleGeometry(0.016, 0.12, 4, 8), c, t }
  }, []), v = useMemo(() => new THREE.Vector3(), []), v2 = useMemo(() => new THREE.Vector3(), [])
  useFrame((_, dt) => { const d = Math.min(dt, 0.05); T.current += d; ub.bB.value = BO.current; uf.bF.value = RY.current; const b = 0.55 * mjuk(0.3, 0, BO.current + AE.current); st.current.bylgja = b < 0.01 ? 0 : b; if (b >= 0.01) st.current.fasi += d * 0.05 })
  const virk = stig || s, X = (i: number) => mjuk(AEXLI[i].d - 0.03, AEXLI[i].d + 0.06, AE.current * 1.06) * mjuk(0.01, 0.06, AE.current)
  /** Hve illkynja fruma i í kirtlunum er orðin. */
  const ILL = (i: number) => (slembi(i, 13) < AE.current * 1.1 ? AE.current : 0)
  const kirtill = (i: number, o: THREE.Object3D, z: number) => { const q = KIRTLAR[i], ry = RY.current * (1 - AE.current), x = ILL(i); o.position.set(q.x + x * 0.16 * (slembi(i, 14) - 0.5), lerp(q.y, 0.75 + (q.y - 0.75) * 0.6, ry) + x * 0.16 * (slembi(i, 15) - 0.5), z + x * 0.12 * slembi(i, 16)); return x }
  return <group position={sima ? [0.55, 0.95, 0] : [1.15, 0.5, 0]} scale={sima ? 0.47 : 0.84}>
    {a.sk ? <Stubbur /> : <Opinn stada={() => st.current} />}<Nagrannar />
    {!a.sk && <><mesh geometry={G.raud} material={raud} renderOrder={2} raycast={() => null} /><mesh geometry={G.fol} material={fol} raycast={() => null} /></>}
    {/* H. pylori í slímlaginu */}
    <Agnir n={54} litur="#48a890" ljos={0.12} f={(i, t, o) => { if (a.sk || HP.current < 0.02 || slembi(i, 6) > HP.current) return false; const q = BAKT[i], y = 0.015 * Math.sin(t * 0.4 + q[2]); innan(q[0] + y, q[1] + 2 * y, 0.9, st.current, o.position); o.rotation.set(0.4 * Math.sin(i), i, i * 2 + 0.3 * Math.sin(t + i)); o.scale.setScalar(0.17) }}><primitive object={G.hp} attach="geometry" /></Agnir>
    {/* Æxlið, sárið í miðju þess og vöxtur í gegnum vegginn */}
    <Eintok n={NA} geo={sj.krabbi0} efni={illt} lita={(i, c) => { c.copy(LIT[i % 4]) }} f={(i, o) => { const k = a.sk ? 0 : X(i); if (k < 0.02) return false; o.position.copy(AEXLI[i].p); o.rotation.set(i, i * 2, 0); o.scale.setScalar(0.09 * k * (0.8 + 0.4 * slembi(i, 7))) }} />
    <Eintok n={40} geo={G.kula} efni={e.sar} f={(i, o) => { const k = a.sk ? 0 : mjuk(0.45, 0.75, AE.current); if (k < 0.02) return false; const d = 0.3 * Math.sqrt((i + 0.5) / 40), w = i * 2.4; innan(S0 + 0.125 * d * Math.cos(w), H0 + 0.98 * d * Math.sin(w), 0.93, HVILD, o.position); o.scale.setScalar(0.075 * k) }} />
    <Eintok n={60} geo={sj.krabbi1} efni={illt} lita={(i, c) => { c.copy(LIT[i % 4]) }} f={(i, o) => { const q = VEGG[i], k = a.sk ? 0 : mjuk(q.d, q.d + 0.1, (AE.current - 0.55) * 2.6); if (k < 0.02) return false; o.position.copy(q.p); o.rotation.set(i, i, 0); o.scale.setScalar(0.07 * k) }} />
    {/* Eitlar við magabugðurnar */}
    <Eintok n={EITLAR.length} geo={G.kula} efni={eitill} lita={(i, c) => { c.set('#ffffff').lerp(LIT[1], 0.7 * EI.current * SYKTUR(i)) }} f={(i, o) => { if (a.sk && i > 1) return false; o.position.copy(EITLAR[i]); o.scale.set(0.11, 0.15, 0.1).multiplyScalar(1 + 0.7 * EI.current * SYKTUR(i)) }} />
    <Agnir n={26} litur="#c870b0" ljos={0.3} f={(i, t, o) => { if (EI.current < 0.4) return false; const u = (slembi(i, 8) + t * 0.12) % 1; o.position.copy(AEXLI[0].p).lerp(EITLAR[1 + (i % 5)], u); o.position.z += 0.5 * Math.sin(u * Math.PI); o.scale.setScalar(0.05 * Math.min(1, u * 8, (1 - u) * 8)) }}><sphereGeometry args={[1, 12, 10]} /></Agnir>
    {/* Lifrin og meinvörp í henni */}
    <group position={[-1.75, 1.75, 0.2]} scale={1.75} visible={a.me > 0}><group position={[0.1, -0.35, -0.3]}>
      <mesh geometry={br.lifur} material={e.lifur} renderOrder={6} raycast={() => null} />
      <Eintok n={56} geo={sj.krabbi2} efni={illt} lita={(i, c) => { c.copy(LIT[i % 4]) }} f={(i, o) => { const q = MEIN[i % 4], d = slembi(i, 9), k = mjuk(d * 0.6, d * 0.6 + 0.35, ME.current); if (k < 0.02) return false; const w = slembi(i, 10) * 6.283, y = 2 * slembi(i, 11) - 1, r = 0.1 * Math.cbrt(d); o.position.set(q[0] + r * Math.cos(w), q[1] + r * y, q[2] + r * 0.6 * Math.sin(w)); o.rotation.set(i, i, 0); o.scale.setScalar(0.04 * k) }} />
    </group></group>
    {/* Eftir aðgerð: smágirni saumað við stubbinn */}
    {!!a.sk && <>
      <mesh geometry={G.gorn} material={gorn} raycast={() => null} /><mesh geometry={G.lok} material={gorn} position={[-2.12, -1.36, 1.02]} raycast={() => null} />
      <Eintok n={18} geo={G.saumur} efni={e.saumur} kyrr f={(i, o) => { const w = (i / 18) * 6.283; v.set(0, 0, 1).cross(G.t).normalize(); v2.copy(G.t).cross(v); o.position.copy(G.c).addScaledVector(v, Math.cos(w) * 0.385).addScaledVector(v2, Math.sin(w) * 0.385); o.quaternion.setFromUnitVectors(v.set(0, 1, 0), G.t) }} />
    </>}
    {/* Slímhúðin stækkuð: tveir kirtlar */}
    <group position={sima ? [2.1, 6, 0.6] : [3.55, 0.5, 0.6]} scale={sima ? 1.75 : 0.95}>
      <Eintok n={NK * 2} geo={G.fruma} efni={hold} lita={(i, c) => { const k = i % NK, y = Math.min(k, NK - 1 - k) / (NK / 2); c.copy(y < 0.3 ? FR.slim : k % 3 === 0 ? FR.syra : y > 0.65 ? FR.pepsin : FR.syra); if (RY.current > 0.3 && slembi(i, 12) < 0.55) c.lerp(FR.bikar, RY.current); if (AE.current > 0.1 && ILL(i)) c.copy(LIT[i % 4]) }} f={(i, o, t) => { const x = kirtill(i, o, 0.02 * Math.sin(t + i)), ry = RY.current * (1 - AE.current); o.rotation.z = KIRTLAR[i].w + x * (slembi(i, 17) - 0.5) * 2; o.scale.set(1 + 0.35 * x, (1 - 0.25 * ry) * (1 + 0.25 * x), 1) }} />
      <Eintok n={NK * 2} geo={G.kula} efni={e.kjarni} f={(i, o) => { const x = kirtill(i, o, 0.09); o.scale.setScalar(0.038 * (1 + 0.6 * x)) }} />
      <Eintok n={34} geo={sj.krabbi0} efni={illt} lita={(i, c) => { c.copy(LIT[i % 4]) }} f={(i, o) => { const d = i / 34, k = mjuk(d * 0.8, d * 0.8 + 0.2, (AE.current - 0.3) * 1.7); if (k < 0.02) return false; o.position.set((slembi(i, 18) - 0.5) * 1.3, -0.95 - 0.55 * d + 0.1 * slembi(i, 19), 0.1 * slembi(i, 20)); o.rotation.set(i, i, 0); o.scale.setScalar(0.1 * k) }} />
      <Eintok n={13} geo={bf.neutrofill} efni={neu} f={(i, o, t) => { if (i / 13 > BO.current) return false; o.position.set([-0.82, 0, 0.82][i % 3] + 0.06 * Math.sin(t * 0.5 + i), 0.55 - slembi(i, 21) * 1.5, 0.12); o.rotation.set(t * 0.2 + i, i, 0); o.scale.setScalar(0.13) }} />
      <Agnir n={9} litur="#48a890" ljos={0.12} f={(i, t, o) => { if (i / 9 > HP.current) return false; o.position.set(-0.85 + i * 0.21, 0.98 + 0.12 * Math.sin(i * 2.1 + t * 0.7), 0.15); o.rotation.set(t * 1.5 + i, 0, 0.6 * Math.sin(i * 3)); o.scale.setScalar(0.2) }}><primitive object={G.hp} attach="geometry" /></Agnir>
      <Eintok n={11} geo={G.kula} efni={e.himna} f={(i, o) => { const k = 1 - 0.95 * mjuk(0.4, 0.8, AE.current) * (i > 2 && i < 8 ? 1 : 0); if (k < 0.1) return false; o.position.set(-0.95 + i * 0.19, -1.06, 0); o.scale.set(0.12, 0.035, 0.14) }} />
      <Merki position={[0, 1.42, 0.2]} texti={sima ? 'Stækkað' : 'Slímhúðin stækkuð'} flokkur="daufur" />{!sima && !a.sk && <Merki position={[0, -1.75, 0.2]} texti={a.nd} flokkur={virk ? 'fremst' : ''} />}
    </group>
    <Merki position={sima ? [-0.6, -4.6, 0.5] : [1.3, -2.75, 1.2]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
    <Merki position={sima ? [2.3, 2.6, 0.2] : [1.5, 2.75, 0.2]} texti="Magi" flokkur="daufur" />{a.ei > 0 && <Merki position={[1.2, -1.95, 1.7]} texti="Eitlar" flokkur="fremst" />}{a.me > 0 && <Merki position={sima ? [-1.6, 3.4, 0.6] : [-1.9, 3.05, 0.6]} texti="Meinvörp í lifur" flokkur="fremst" />}
  </group>
}
