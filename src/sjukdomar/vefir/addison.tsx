import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { LIT } from '../../innkirtlar/hlutar'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Gluggi } from './sameiginlegt/gluggi'

/** ey: eyðing barkarins. ei: eitilfrumur. ac: ACTH. ko: kortisól. al: aldósterón. me: melanín. vo: vökvi í æðinni. lk og la: kortisól og aldósterón úr lyfjum. */
const STIG = [
  { ey: 0, ei: 0, ac: 0.3, ko: 1, al: 1, me: 0.1, vo: 1, lk: 0, la: 0, merki: 'Börkurinn myndar hormón', nar: 'Lítið litarefni' },
  { ey: 0.35, ei: 1, ac: 0.5, ko: 0.85, al: 0.8, me: 0.25, vo: 0.97, lk: 0, la: 0, merki: 'Eitilfrumur í berkinum', nar: 'Örlítið meira litarefni' },
  { ey: 0.86, ei: 0.9, ac: 0.8, ko: 0.45, al: 0.35, me: 0.6, vo: 0.82, lk: 0, la: 0, merki: 'Lítið er eftir af berkinum', nar: 'Sortufrumur vinna meira' },
  { ey: 1, ei: 0.5, ac: 1, ko: 0.06, al: 0.04, me: 1, vo: 0.62, lk: 0, la: 0, merki: 'Hormónin vantar', nar: 'Húðin dökknar' },
  { ey: 1, ei: 0.4, ac: 1, ko: 0, al: 0, me: 1, vo: 0.4, lk: 0, la: 0, merki: 'Blóðþrýstingurinn hrynur', nar: 'Húðin er enn dökk' },
  { ey: 1, ei: 0.3, ac: 0.45, ko: 0, al: 0, me: 0.35, vo: 0.78, lk: 0.9, la: 0, merki: 'Kortisól kemur úr lyfi', nar: 'ACTH lækkar og húðin lýsist' },
  { ey: 1, ei: 0.3, ac: 0.45, ko: 0, al: 0, me: 0.35, vo: 1, lk: 0.9, la: 0.9, merki: 'Natríum og vatn haldast inni', nar: 'Minna ACTH, minna litarefni' },
  { ey: 1, ei: 0.4, ac: 0.6, ko: 0, al: 0, me: 1, vo: 0.8, lk: 1.6, la: 0, merki: 'Mikið kortisól á stuttum tíma', nar: 'Húðin er enn dökk' },
]
const LAG = ['hydi', 'hnod', 'band', 'net'] as const, NX = 7, NY = 5, AY = -1.75, AL = 60, AM = 28
/** Þekjufrumur í húðglugganum: efsta röðin er flöt og sú neðsta situr á sortufrumunum. */
const HU = Array.from({ length: NX * NY }, (_, i) => { const r = Math.floor(i / NX), x = ((i % NX) - 3 + (r % 2) * 0.5) * 0.26, y = -0.12 + [0, 0.23, 0.44, 0.62, 0.75][r]; return { x, y, r, sest: Math.hypot(x, y) < 0.86 } })
const SO: P3[] = [[-0.52, -0.33, 0.12], [0.02, -0.35, 0.12], [0.55, -0.33, 0.12]]
/** Litarkorn sem ferðast frá sortufrumu upp í þekjufrumurnar og setjast yfir kjarnana. */
const KO = Array.from({ length: 150 }, (_, i) => { const h = HU.filter((q) => q.r < 4 && Math.hypot(q.x, q.y) < 0.78)[Math.floor(slembi(i, 1) * 21)] ?? HU[2]; return { h, m: slembi(i, 2), dx: (slembi(i, 3) - 0.5) * 0.16, dy: 0.05 + 0.05 * slembi(i, 4), s: SO[Math.max(0, Math.min(2, Math.round(h.x / 0.53) + 1))] } })
/** Skorin nýrnahetta yfir blóðæð og stækkuð mynd af húðinni. */
export function Barkarbilun({ s, stig }: Senueigindi) {
  const n = s === 1 && stig === 1 ? 3 : stig, a = STIG[n], sima = useThree((q) => q.size.width < q.size.height), g = useNet('nyrnahetta'), bf = useNet('blodfrumur')
  const EY = useMjukt(a.ey, 0.6), EI = useMjukt(a.ei, 0.8), AC = useMjukt(a.ac, 0.8), KO1 = useMjukt(a.ko, 0.8), AL1 = useMjukt(a.al, 0.8), ME = useMjukt(a.me, 0.5), VO = useMjukt(a.vo, 0.6), LK = useMjukt(a.lk, 0.9), LA = useMjukt(a.la, 0.9), T = useRef(0), nyr = useRef<THREE.Group>(null)
  const hydi = useVef({ a: '#e6d8c4', b: '#b09a80', tid: 3, hryf: 0.01, gljai: 0.4 }), hnod = useVef({ a: LIT.hnod, b: '#b8862a', tid: 3, hryf: 0.02, blodrur: 1, btid: 7 }), band = useVef({ a: LIT.band, b: '#b86a1e', tid: 2, hryf: 0.02, blodrur: 0.5, btid: 9 }), net = useVef({ a: LIT.net, b: '#7a3220', tid: 5, hryf: 0.02, blodrur: 0.8, btid: 11 }), bak = useVef({ a: '#d8a04a', b: '#94601e', tid: 1.4, hryf: 0.04, gljai: 0.4 }), merg = useVef({ a: LIT.mergur, b: '#5c2448', tid: 3, hryf: 0.004, blodrur: 0.6, btid: 3, gljai: 0.6 })
  /** Rýr og örkenndur börkur sem er undir. */
  const orv = useVef({ a: '#a89488', b: '#6c5850', tid: 2.4, hryf: 0.05, gljai: 0.25 }), orv2 = useVef({ a: '#94766a', b: '#5c4640', tid: 3, hryf: 0.05, gljai: 0.25 }), hold = useVef({ a: '#c88a80', b: '#94564e', tid: 5, hryf: 0.02, gljai: 0.3 })
  const E = useMemo(() => {
    const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.4, clearcoat: 0.6, envMapIntensity: 0.4, ...x })
    return { aed: m('#c8484c', { transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide }), botn: m('#7c2028', { side: THREE.BackSide, roughness: 0.7 }), rbk: m('#c8323a'), eit: m('#8a9ae8'), hud: m('#ffffff', { roughness: 0.55, clearcoat: 0.3 }), kj: m('#7a5a78'), so: m('#6a4a3c'), litur: m('#3a2014', { roughness: 0.7, clearcoat: 0.1 }), haraed: m('#b83840') }
  }, [])
  const G = useMemo(() => {
    const ror = new THREE.CylinderGeometry(1, 1, 5.4, AM, AL, true).rotateZ(Math.PI / 2), c = (p: P3[]) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q))), 20, 0.022, 8)
    const angar = SO.flatMap(([x, y, z]) => [-0.2, -0.07, 0.08, 0.21].map((d, i) => c([[x + d * 0.3, y + 0.03, z], [x + d * 0.8, y + 0.16, z + 0.03], [x + d, y + 0.34 + 0.08 * (i % 2), z + 0.02]])))
    return { ror, kula: new THREE.SphereGeometry(1, 22, 16), ferm: new RoundedBoxGeometry(0.245, 0.215, 0.16, 4, 0.06), angar, haraed: new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-0.72, -0.62, 0.02], [-0.3, -0.68, 0.06], [0.2, -0.62, 0.06], [0.72, -0.6, 0.02]].map((q) => new THREE.Vector3(...(q as P3)))), 40, 0.095, 16) }
  }, []), LJ = useMemo(() => new THREE.Color('#ecbfa2'), []), DO = useMemo(() => new THREE.Color('#8a5638'), [])
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const e = mjuk(0.05, 0.95, EY.current), o = 1 - e
    if (nyr.current) nyr.current.visible = o > 0.02
    for (const m of [hydi, hnod, band, net, bak]) { const h = o < 0.985; if (m.alphaHash !== h) { m.alphaHash = h; m.needsUpdate = true } m.opacity = h ? o : 1 }
  })
  const virk = stig || s, IP: P3 = sima ? [-1.2, -3.15, 0] : [4.1, 0.45, 0], IK = sima ? 1 : 1.1, HK = sima ? 0.34 : 0.38, HY = sima ? 1.05 : 0.95, r = () => 0.24 + 0.24 * VO.current
  /** Leið frá berkinum niður í æðina og áfram til hægri. */
  const utur = (i: number, u: number, o: THREE.Object3D) => { const w = slembi(i, 5) * 6.283, x0 = Math.cos(w) * 4.2 * HK, y0 = HY + (0.6 + Math.sin(w) * 3) * HK, x1 = lerp(x0, 1, 0.3), q = r() * 0.7; if (u < 0.5) { const v = u / 0.5; o.position.set(lerp(x0, x1, v), lerp(y0, AY + q * (slembi(i, 6) - 0.5), v * v), 0.32 - 0.1 * v) } else o.position.set(lerp(x1, 2.6, (u - 0.5) / 0.5), AY + q * (slembi(i, 6) - 0.5) * 1.2, 0.22) }
  const straumur = (i: number, u: number, o: THREE.Object3D) => o.position.set(lerp(-2.6, 2.6, u), AY + r() * 1.3 * (slembi(i, 7) - 0.5), 0.2 * slembi(i, 8))
  const st = (o: THREE.Object3D, u: number, k: number) => o.scale.setScalar(k * Math.min(1, u * 10, (1 - u) * 10))
  return <group position={sima ? [0, 2.2, 0] : [0, 0, 0]} scale={sima ? 0.72 : 1}>
    <group position={[0, HY - 0.5 * HK, 0]} scale={HK} rotation={[0, sima ? 0 : 0.1, 0]}>
      <mesh geometry={g.mergur} material={merg} raycast={() => null} />
      <group ref={nyr}>{LAG.map((l) => <mesh key={l} geometry={g[`${l}_n`]} material={{ hydi, hnod, band, net }[l]} raycast={() => null} />)}<mesh geometry={g.bak_n} material={bak} raycast={() => null} /></group>
      <group position={[0, 0, -0.05]}>{LAG.map((l) => <mesh key={l} geometry={g[`${l}_a`]} material={l === 'band' || l === 'hydi' ? orv : orv2} raycast={() => null} />)}<mesh geometry={g.bak_a} material={orv} raycast={() => null} /></group>
      {/* Eitilfrumur sem safnast að berkinum */}
      <Eintok n={80} geo={bf.eitilfruma} efni={E.eit} f={(i, o, t) => { const k = mjuk(slembi(i, 9) - 0.05, slembi(i, 9) + 0.1, EI.current * 1.1); if (k < 0.03) return false; const w = slembi(i, 10) * 6.283, d = lerp(7.5, 4.3 - 0.9 * slembi(i, 11), k); o.position.set(Math.cos(w) * d * 1.02, 0.55 + Math.sin(w) * d * 0.72, 0.3 + 0.12 * Math.sin(t + i)); o.scale.setScalar((0.22 + 0.06 * slembi(i, 12)) * k * (1 + 0.05 * Math.sin(t * 2 + i))) }} />
    </group>
    {/* Blóðæðin. Hún verður grennri þegar líkaminn tapar natríum og vatni. */}
    <group position={[0, AY, 0]}><Aed r={r} geo={G.ror} efni={E.aed} botn={E.botn} /></group>
    <Eintok n={26} geo={bf.raudkorn_ein} efni={E.rbk} f={(i, o, t) => { const u = (slembi(i, 13) + t * 0.09) % 1; straumur(i, u, o); o.position.z -= 0.18; o.rotation.set(t + i, i, t * 0.6); st(o, u, 0.115) }} />
    <Agnir n={46} litur="#4ae0c0" ljos={0.45} f={(i, t, o) => { if (slembi(i, 14) > AC.current) return false; const u = (slembi(i, 15) + t * 0.11) % 1, w = slembi(i, 16) * 6.283, x = -1.5 + 1.6 * slembi(i, 17); if (u < 0.45) o.position.set(lerp(-2.6, x, u / 0.45), AY + r() * (slembi(i, 18) - 0.5), 0.25); else { const v = (u - 0.45) / 0.55; o.position.set(lerp(x, Math.cos(w) * 3.9 * HK, v), lerp(AY, HY + Math.sin(w) * 2.6 * HK, v), 0.3) } o.rotation.set(t + i, i, 0); st(o, u, 0.062) }}><tetrahedronGeometry args={[1.35, 0]} /></Agnir>
    <Agnir n={70} litur="#ffb03c" ljos={0.4} f={(i, t, o) => { if (slembi(i, 19) > KO1.current) return false; const u = (slembi(i, 20) + t * 0.1) % 1; utur(i, u, o); st(o, u, 0.056) }}><sphereGeometry args={[1, 12, 9]} /></Agnir>
    <Agnir n={36} litur="#5a90ff" ljos={0.45} f={(i, t, o) => { if (slembi(i, 21) > AL1.current) return false; const u = (slembi(i, 22) + t * 0.1) % 1; utur(i + 90, u, o); st(o, u, 0.056) }}><octahedronGeometry args={[1.15, 0]} /></Agnir>
    <Agnir n={90} litur="#ffb03c" ljos={0.4} f={(i, t, o) => { if (slembi(i, 23) > LK.current * 0.6) return false; const u = (slembi(i, 24) + t * 0.12) % 1; straumur(i, u, o); o.position.z += 0.1; st(o, u, 0.056) }}><sphereGeometry args={[1, 12, 9]} /></Agnir>
    <Agnir n={36} litur="#5a90ff" ljos={0.45} f={(i, t, o) => { if (slembi(i, 25) > LA.current * 0.8) return false; const u = (slembi(i, 26) + t * 0.12) % 1; straumur(i + 50, u, o); o.position.z += 0.1; st(o, u, 0.056) }}><octahedronGeometry args={[1.15, 0]} /></Agnir>
    <Merki position={sima ? [1.3, -2.6, 0.4] : [0, -2.6, 0.4]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />{!sima && <><Merki position={[1.12, 1.62, 0.3]} hlid={60} texti="Börkur" flokkur="lina daufur" /><Merki position={[-0.3, 1.05, 0.4]} texti="Mergur" flokkur="daufur" /></>}
    <Gluggi p={IP} k={IK} sima={sima} botn="#a8645c">
      <mesh geometry={G.haraed} material={E.haraed} raycast={() => null} />
      <Eintok n={HU.length} geo={G.ferm} efni={E.hud} lita={(i, c) => c.copy(LJ).lerp(DO, ME.current * (0.95 - 0.1 * HU[i].r) + 0.08 * slembi(i, 27))} f={(i, o) => { const h = HU[i]; if (!h.sest) return false; o.position.set(h.x, h.y, 0); o.scale.y = h.r > 2 ? 0.66 : 1 }} />
      <Eintok n={HU.length} geo={G.kula} efni={E.kj} kyrr f={(i, o) => { const h = HU[i]; if (!h.sest || h.r > 2) return false; o.position.set(h.x, h.y - 0.01, 0.07); o.scale.set(0.055, 0.045, 0.03) }} />
      <Eintok n={3} geo={G.kula} efni={E.so} f={(i, o, t) => { o.position.set(...SO[i]); const k = 1 + 0.18 * ME.current + 0.03 * Math.sin(t * 2 + i); o.scale.set(0.105 * k, 0.075 * k, 0.07) }} />{G.angar.map((x, i) => <mesh key={i} geometry={x} material={E.so} raycast={() => null} />)}
      <Eintok n={KO.length} geo={G.kula} efni={E.litur} f={(i, o) => { const k = KO[i], v = mjuk(k.m, k.m + 0.18, ME.current * 1.12 + 0.02); if (v < 0.02) return false; o.position.set(lerp(k.s[0], k.h.x + k.dx, v), lerp(k.s[1], k.h.y + k.dy, v), 0.13); o.scale.setScalar(0.021) }} />
      <Agnir n={40} litur="#4ae0c0" ljos={0.45} f={(i, t, o) => { if (slembi(i, 28) > AC.current) return false; const u = (slembi(i, 29) + t * 0.14) % 1, q = SO[i % 3], x = -0.6 + 1.2 * slembi(i, 30); o.position.set(lerp(x, q[0] + 0.12 * (slembi(i, 31) - 0.5), u), lerp(-0.62, q[1] - 0.04, u), 0.2); o.rotation.set(t + i, i, 0); st(o, u, 0.026) }}><tetrahedronGeometry args={[1.35, 0]} /></Agnir>
    </Gluggi>
    <Merki position={[IP[0], IP[1] - (sima ? 1.14 : 1.24) * IK, 0.4]} texti={a.nar} flokkur={virk ? '' : 'daufur'} />
  </group>
}
/** Æð sem breytir vídd. Framhliðin er glær svo innihaldið sjáist. */
function Aed({ r, geo, efni, botn }: { r: () => number; geo: THREE.BufferGeometry; efni: THREE.Material; botn: THREE.Material }) {
  const h = useRef<THREE.Group>(null), t = useRef(0)
  useFrame((_, dt) => { t.current += Math.min(dt, 0.05); const k = r() * (1 + 0.03 * Math.sin(t.current * 5)); h.current?.scale.set(1, k, k) })
  return <group ref={h}><mesh geometry={geo} material={botn} raycast={() => null} /><mesh geometry={geo} material={efni} renderOrder={5} raycast={() => null} /></group>
}
