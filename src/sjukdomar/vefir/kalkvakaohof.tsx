import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Bordi } from './sameiginlegt/bordi'
import { Gluggi, hnudur } from './sameiginlegt/gluggi'

/** ae: stærð kirtilæxlisins. ry: hinir kirtlarnir rýrna. pt: PTH. ka: kalsíum í blóði. be: beintap. oc: beinætur. ci: cinacalcet. sk: æxlið skorið burt. */
const STIG = [
  { ae: 0, ry: 0, pt: 0.14, ka: 0.4, be: 0, oc: 0.3, ci: 0, sk: 0, merki: 'Hæfilegt kalsíum í blóði', nar: 'Beinið er þétt' },
  { ae: 0.25, ry: 0.1, pt: 0.3, ka: 0.48, be: 0.08, oc: 0.4, ci: 0, sk: 0, merki: 'Einn kirtill fer að stækka', nar: 'Beinið er enn þétt' },
  { ae: 0.55, ry: 0.5, pt: 0.6, ka: 0.7, be: 0.3, oc: 0.7, ci: 0, sk: 0, merki: 'Kalsíum hækkar í blóði', nar: 'Beinætunum fjölgar' },
  { ae: 0.85, ry: 0.9, pt: 0.9, ka: 0.92, be: 0.62, oc: 1, ci: 0, sk: 0, merki: 'PTH og kalsíum eru há', nar: 'Beinið þynnist' },
  { ae: 1, ry: 1, pt: 1, ka: 1, be: 1, oc: 1, ci: 0, sk: 0, merki: 'Mjög hátt kalsíum', nar: 'Holur myndast í beininu' },
  { ae: 0.85, ry: 0.2, pt: 0.14, ka: 0.4, be: 0.3, oc: 0.3, ci: 0, sk: 1, merki: 'Hinir kirtlarnir taka við', nar: 'Beinið þéttist aftur' },
  { ae: 0.85, ry: 0.6, pt: 0.4, ka: 0.45, be: 0.62, oc: 0.8, ci: 1, sk: 0, merki: 'Minna PTH, lægra kalsíum', nar: 'Beinið þéttist ekki' },
]
const AY = -1.78, K = 4.4, VEIKUR = 0, BA = [-0.42, 0.16, 0.6]
/** Skjaldkirtillinn að aftan með kalkkirtlunum fjórum, blóðæð og stækkuð mynd af beini. */
export function Kalkkirtilsaexli({ s, stig }: Senueigindi) {
  const n = s === 1 && stig === 1 ? 3 : stig, a = STIG[n], sima = useThree((q) => q.size.width < q.size.height), g = useNet('kirtlar'), l = useNet('loft'), bf = useNet('blodfrumur')
  const AE = useMjukt(a.ae, 0.6), RY = useMjukt(a.ry, 0.6), PT = useMjukt(a.pt, 0.8), KA = useMjukt(a.ka, 0.6), BE = useMjukt(a.be, 0.5), OC = useMjukt(a.oc, 0.7), CI = useMjukt(a.ci, 0.9), SK = useMjukt(a.sk, 0.8), T = useRef(0), kir = useRef<(THREE.Mesh | null)[]>([])
  const skjald = useVef({ a: '#b4584e', b: '#7c3630', tid: 9, hryf: 0.004, blodrur: 0.3, btid: 30, gljai: 0.5 }), brjosk = useVef({ a: '#94785e', b: '#5e4636', tid: 14, hryf: 0.003, gljai: 0.4 }), kalk = useVef({ a: '#dca648', b: '#a87422', tid: 24, hryf: 0.001, gljai: 0.6 }), aexli = useVef({ a: '#c07a30', b: '#7c4418', tid: 4, hryf: 0.02, blodrur: 0.4, btid: 7, gljai: 0.7 }), bein = useVef({ a: '#b89a68', b: '#80623a', tid: 4, hryf: 0.02, blodrur: 0.25, btid: 9, gljai: 0.35 }), aeta = useVef({ a: '#d8607a', b: '#98304a', tid: 5, hryf: 0.02, gljai: 0.6 })
  const barki = useMemo(() => { const f = brjosk.onBeforeCompile; brjosk.customProgramCacheKey = () => 'barki-stuttur'; brjosk.onBeforeCompile = (q, r) => { f.call(brjosk, q, r); q.fragmentShader = q.fragmentShader.replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif(vO.y<4.88)discard;') }; brjosk.side = THREE.DoubleSide; return brjosk }, [brjosk])
  const E = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.4, clearcoat: 0.6, envMapIntensity: 0.4, ...x }); return { aed: m('#c8484c', { transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide }), botn: m('#7c2028', { side: THREE.BackSide, roughness: 0.7 }), rbk: m('#c8323a'), kj: m('#5c1c3c'), lyf: m('#ff8ad0'), bfr: m('#7a5a38') } }, [])
  /** Kalkkirtlarnir eru eitt net. Það er klofið í fjóra og hver fluttur að eigin miðju. */
  const kirtlar = useMemo(() => {
    const G = g.kalkkirtlar, P = G.attributes.position, I = G.index!, ix: number[][] = [[], [], [], []], h = (i: number) => (P.getX(i) > 0 ? 1 : 0) + (P.getY(i) > 5.24 ? 2 : 0)
    for (let i = 0; i < I.count; i += 3) ix[h(I.getX(i))].push(I.getX(i), I.getX(i + 1), I.getX(i + 2))
    return ix.map((x) => { const q = G.clone(); q.setIndex(x); const u = q.toNonIndexed(), m = new THREE.Box3().setFromBufferAttribute(u.attributes.position as THREE.BufferAttribute).getCenter(new THREE.Vector3()); u.translate(-m.x, -m.y, -m.z); return { geo: u, m } })
  }, [g])
  const G = useMemo(() => ({ ror: new THREE.CylinderGeometry(1, 1, 5.2, 28, 1, true).rotateZ(Math.PI / 2), kula: new THREE.SphereGeometry(1, 26, 18), hnutur: hnudur(2) }), [])
  const HY = sima ? 1.2 : 1.05
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const t = T.current
    kir.current.forEach((m, i) => {
      if (!m) return; const q = kirtlar[i].m
      if (i === VEIKUR) { const b = mjuk(0.05, 0.9, SK.current), k = AE.current, r = (0.055 + 0.075 * k) * (1 - b) * (1 + 0.02 * Math.sin(t * 1.6)); m.visible = b < 0.97; m.position.set(q.x - 0.03 * k - 0.5 * b, q.y - 0.04 * k - 0.1 * b, q.z - 0.04 - 0.05 * k - 0.2 * b); m.scale.set(r * 0.9, r * 1.2, r * 0.8) } else m.scale.setScalar(1.25 * (1 - 0.38 * RY.current))
    })
  })
  const virk = stig || s, IP: P3 = sima ? [-1.2, -3.15, 0] : [4.1, 0.45, 0], IK = sima ? 1 : 1.1, st = (o: THREE.Object3D, u: number, k: number) => o.scale.setScalar(k * Math.min(1, u * 10, (1 - u) * 10))
  /** Staður kirtils i á skjánum. Líkanið snýr baki í okkur. */
  const stadur = (i: number): [number, number] => { const q = kirtlar[i].m; return [-(q.x) * K, HY + (q.y - 5.28) * K] }
  const straumur = (i: number, u: number, o: THREE.Object3D) => o.position.set(lerp(-2.5, 2.5, u), AY + 0.62 * (slembi(i, 7) - 0.5), 0.1 + 0.15 * slembi(i, 8))
  /** Yfirborð beinsins. Beinæturnar grafa gryfjur sem dýpka með tímanum. */
  const yfir = (x: number) => { let y = 0.12 - 0.2 * BE.current + 0.012 * Math.sin(x * 11); BA.forEach((b, i) => { y -= (0.05 + 0.3 * BE.current) * mjuk(i / 3 - 0.02, i / 3 + 0.2, OC.current) * Math.exp(-(((x - b) / 0.15) ** 2)) }); return y }
  return <group position={sima ? [0, 2.2, 0] : [0, 0, 0]} scale={sima ? 0.72 : 1}>
    <group position={[0, HY, 0]} scale={K} rotation={[0.05, Math.PI + (sima ? 0 : 0.12), 0]}><group position={[0, -5.28, 0]}>
      <mesh geometry={g.skjaldkirtill} material={skjald} raycast={() => null} /><mesh geometry={l.barki} material={barki} raycast={() => null} />
      {kirtlar.map((q, i) => <mesh key={i} ref={(m) => { kir.current[i] = m }} geometry={i === VEIKUR ? G.hnutur : q.geo} material={i === VEIKUR ? aexli : kalk} position={q.m} raycast={() => null} />)}
      <Eintok n={16} geo={G.kula} efni={E.lyf} f={(i, o, t) => { const k = mjuk(i / 20, i / 20 + 0.2, CI.current); if (k < 0.03) return false; const q = kirtlar[VEIKUR].m, w = i * 2.4, r = 0.13 + 0.1 * (1 - k); o.position.set(q.x - 0.025 + Math.cos(w) * r * Math.sqrt((i + 1) / 16), q.y - 0.034 + Math.sin(w) * r * 1.25 * Math.sqrt((i + 1) / 16), q.z - 0.2 + 0.05 * ((i + 1) / 16)); o.scale.setScalar(0.012 * (1 + 0.08 * Math.sin(t * 3 + i))) }} />
    </group></group>
    <group position={[0, AY, 0]} scale={[1, 0.46, 0.46]}><mesh geometry={G.ror} material={E.botn} raycast={() => null} /><mesh geometry={G.ror} material={E.aed} renderOrder={5} raycast={() => null} /></group>
    <Eintok n={22} geo={bf.raudkorn_ein} efni={E.rbk} f={(i, o, t) => { const u = (slembi(i, 13) + t * 0.08) % 1; straumur(i, u, o); o.position.z -= 0.2; o.rotation.set(t + i, i, t * 0.6); st(o, u, 0.12) }} />
    <Agnir n={120} litur="#e8e4d8" ljos={0.05} f={(i, t, o) => { if (slembi(i, 14) > KA.current) return false; const u = (slembi(i, 15) + t * 0.07) % 1; straumur(i + 40, u, o); o.rotation.set(t + i, i, 0); st(o, u, 0.05) }}><octahedronGeometry args={[1, 0]} /></Agnir>
    {/* PTH úr kirtlunum niður í blóðið. Þegar æxlið er til kemur mest þaðan. */}
    <Agnir n={110} litur="#f0c83c" ljos={0.4} f={(i, t, o) => { if (slembi(i, 16) > PT.current) return false; const hl = AE.current * (1 - SK.current), k = slembi(i, 17) < 0.15 + 0.85 * mjuk(0.1, 0.6, hl) && hl > 0.05 ? VEIKUR : 1 + (i % 3), u = (slembi(i, 18) + t * 0.11) % 1, [x, y] = stadur(k), x1 = lerp(x, 0.6, 0.35); if (u < 0.55) { const v = u / 0.55; o.position.set(lerp(x, x1, v) + 0.12 * Math.sin(i * 3 + v * 4), lerp(y, AY + 0.3 * (slembi(i, 19) - 0.5), v * v), 0.55 - 0.3 * v) } else o.position.set(lerp(x1, 2.5, (u - 0.55) / 0.45), AY + 0.3 * (slembi(i, 19) - 0.5), 0.25); st(o, u, 0.05) }}><sphereGeometry args={[1, 12, 9]} /></Agnir>
    <Merki position={sima ? [1.3, -2.55, 0.4] : [0, -2.62, 0.4]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
    {!sima && <><Merki position={[-1.35, 2.55, 0.3]} texti="Skjaldkirtill, séður aftan frá" flokkur="daufur" />{a.ae > 0.2 && !a.sk ? <Merki position={[stadur(VEIKUR)[0] + 0.45, stadur(VEIKUR)[1] - 0.2, 0.6]} hlid={62} texti="Kirtilæxli" flokkur="lina daufur" /> : <Merki position={[stadur(3)[0] - 0.1, stadur(3)[1], 0.6]} hlid={-62} texti="Kalkkirtill" flokkur="lina daufur" />}</>}
    <Gluggi p={IP} k={IK} sima={sima} botn="#5a2a34">
      <Bordi n={90} dypt={0.1} bunga={0.1} f={(u) => { const x = lerp(-0.88, 0.88, u), b = -Math.sqrt(Math.max(0, 0.9 * 0.9 - x * x)); return [x, b, x, Math.max(b + 0.02, yfir(x))] }} efni={bein} lykill={() => BE.current + OC.current * 3} />
      <Eintok n={13} geo={G.kula} efni={E.bfr} kyrr f={(i, o) => { const x = -0.6 + 1.2 * slembi(i, 21), y = -0.38 - 0.36 * slembi(i, 22); if (Math.hypot(x, y) > 0.82) return false; o.position.set(x, y, 0.11); o.rotation.z = i; o.scale.set(0.035, 0.014, 0.01) }} />
      {/* Beinætur í gryfjum sínum, hver með marga kjarna */}
      <Eintok n={3} geo={G.hnutur} efni={aeta} f={(i, o, t) => { const k = mjuk(i / 3 - 0.02, i / 3 + 0.25, OC.current); if (k < 0.04) return false; o.position.set(BA[i] + 0.015 * Math.sin(t * 0.8 + i), yfir(BA[i]) + 0.09 * k, 0.08); o.scale.set(0.165 * k * (1 + 0.04 * Math.sin(t * 1.5 + i)), 0.115 * k, 0.1 * k) }} />
      <Eintok n={12} geo={G.kula} efni={E.kj} f={(i, o, t) => { const j = Math.floor(i / 4), k = mjuk(j / 3 - 0.02, j / 3 + 0.25, OC.current); if (k < 0.2) return false; const q = i % 4; o.position.set(BA[j] + 0.015 * Math.sin(t * 0.8 + j) + (q - 1.5) * 0.06 * k, yfir(BA[j]) + (0.1 + 0.03 * (q % 2)) * k, 0.17); o.scale.set(0.027 * k, 0.022 * k, 0.02) }} />
      {/* Kalsíum úr beininu upp í háræðina */}
      <Agnir n={90} litur="#e8e4d8" ljos={0.05} f={(i, t, o) => { const j = i % 3, k = mjuk(j / 3 - 0.02, j / 3 + 0.25, OC.current); if (slembi(i, 23) > k * (0.25 + 0.75 * PT.current)) return false; const u = (slembi(i, 24) + t * 0.14) % 1, x = BA[j] + 0.26 * (slembi(i, 25) - 0.5); o.position.set(lerp(x, x * 0.8 + 0.12, u), lerp(yfir(BA[j]) - 0.02, 0.62, u), 0.16); o.rotation.set(i, t + i, 0); st(o, u, 0.026) }}><octahedronGeometry args={[1, 0]} /></Agnir>
      <mesh position={[0, 0.66, 0]} scale={[0.29, 0.13, 0.1]} geometry={G.ror} material={E.aed} raycast={() => null} />
      <Eintok n={7} geo={bf.raudkorn_ein} efni={E.rbk} f={(i, o, t) => { const u = (i / 7 + t * 0.06) % 1; o.position.set(lerp(-0.6, 0.6, u), 0.66 + 0.05 * (slembi(i, 26) - 0.5), 0.02); o.rotation.set(t + i, i, 0); st(o, u, 0.062) }} />
      <Agnir n={34} litur="#f0c83c" ljos={0.4} f={(i, t, o) => { if (slembi(i, 27) > PT.current) return false; const u = (slembi(i, 28) + t * 0.12) % 1, x = -0.6 + 1.2 * slembi(i, 29); o.position.set(x + 0.04 * Math.sin(u * 6 + i), lerp(0.62, yfir(x) + 0.12, u), 0.2); st(o, u, 0.023) }}><sphereGeometry args={[1, 10, 8]} /></Agnir>
    </Gluggi>
    <Merki position={[IP[0], IP[1] - (sima ? 1.14 : 1.24) * IK, 0.4]} texti={a.nar} flokkur={virk ? '' : 'daufur'} />
  </group>
}
