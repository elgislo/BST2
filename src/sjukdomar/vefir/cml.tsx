import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Litningarnir } from '../../lyfin/vefir/imatinib'
import { Blodrur, lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Lag } from './sameiginlegt/pipa'

/** Bútarnir á litningum 9 og 22 skipta um stað og samrunapróteinið verður til. Sama sena og hjá lyfinu. */
export function Litningaskipti({ s }: Senueigindi) { return <Litningarnir lyf={s > 0.5} k={0} id="cml" /> }

/** ky: hlutfall mergsins sem kyrningar með BCR-ABL hafa tekið. hv: þeir í blóði. ra og fl: rauðkorn og blóðflögur. bs: sprengifrumur í merg og blóði. st: stofnfrumur með BCR-ABL. mi: stærð miltans. ny: nýr mergur. */
const STIG = [
  { ky: 0, hv: 0.08, ra: 1, fl: 0.6, bs: 0, st: 0, mi: 1, ny: 0, merki: 'Allar gerðir þroskast', blod: 'Eðlilegt blóð' },
  { ky: 0.06, hv: 0.1, ra: 1, fl: 0.6, bs: 0, st: 0.34, mi: 1, ny: 0, merki: 'Stofnfruma með BCR-ABL', blod: 'Eðlilegt blóð' },
  { ky: 0.9, hv: 0.85, ra: 0.75, fl: 1, bs: 0.04, st: 1, mi: 1.7, ny: 0, merki: 'Kyrningar fylla merginn', blod: 'Of mörg hvít blóðkorn' },
  { ky: 0.95, hv: 0.95, ra: 0.45, fl: 0.4, bs: 0.35, st: 1, mi: 1.85, ny: 0, merki: 'Fleiri óþroskaðar frumur', blod: 'Færri rauðkorn og blóðflögur' },
  { ky: 1, hv: 0.6, ra: 0.28, fl: 0.15, bs: 0.95, st: 1, mi: 1.95, ny: 0, merki: 'Sprengifrumur taka yfir', blod: 'Sprengifrumur í blóði' },
  { ky: 0.03, hv: 0.1, ra: 1, fl: 0.6, bs: 0, st: 0.67, mi: 1.05, ny: 0, merki: 'Mergurinn jafnar sig', blod: 'Eðlilegt blóð' },
  { ky: 0.02, hv: 0.09, ra: 1, fl: 0.6, bs: 0, st: 0.34, mi: 1, ny: 0, merki: 'Örfáar frumur eftir', blod: 'Eðlilegt blóð' },
  { ky: 0, hv: 0.08, ra: 0.95, fl: 0.55, bs: 0, st: 0, mi: 1.1, ny: 1, merki: 'Frumur frá gjafa', blod: 'Eðlilegt blóð' },
]
const MY = 1.15, RM = 1.62, AED = -2.15, RA = 0.82, NB = 52, NR = 74
type Teg = 0 | 1 | 2
const ST: { x: number; y: number; z: number; r: number; teg: Teg }[] = []
for (let i = 0; i < 5000 && ST.length < 215; i++) { const x = -5 + 9.4 * slembi(i, 31), y = (slembi(i, 32) - 0.5) * 2 * (RM - 0.2), z = 0.1 - 0.55 * slembi(i, 33); if (ST.every((q) => Math.hypot(q.x - x, q.y - y, (q.z - z) * 1.2) > 0.41)) ST.push({ x, y, z, r: 0.85 + 0.25 * slembi(i, 34), teg: slembi(i, 35) < 0.48 ? 0 : slembi(i, 35) < 0.84 ? 1 : 2 }) }
const RO = (q: { x: number; y: number }) => Math.hypot(q.x - 0.2, q.y) + 1.6 * slembi(Math.round(q.x * 90), 36)
ST.sort((p, q) => RO(p) - RO(q))
const N = ST.length, STOFN = [1, 14, 33]
/** Bein skorið í tvennt með merg, æðin fyrir neðan og miltað til hliðar. */
export function Mergur({ s, stig }: Senueigindi) {
  const n = s === 1 && stig === 1 ? 2 : stig, a = STIG[n], sima = useThree((q) => q.size.width < q.size.height), bf = useNet('blodfrumur'), milta = useRef<THREE.Group>(null)
  const KY = useMjukt(a.ky, 0.45), HV = useMjukt(a.hv, 0.5), RAU = useMjukt(a.ra, 0.6), FL = useMjukt(a.fl, 0.6), BS = useMjukt(a.bs, 0.5), SF = useMjukt(a.st, 0.7), MI = useMjukt(a.mi, 0.5), NY = useMjukt(a.ny, 0.6)
  const bein = useVef({ a: '#d8c8a4', b: '#a48a60', tid: 5, hryf: 0.06, gljai: 0.3, tvihlida: true }), grisja = useVef({ a: '#9a3038', b: '#5a141e', tid: 5, hryf: 0.06, gljai: 0.4, tvihlida: true }), raudf = useVef({ a: '#ee8a86', b: '#b04a50', tid: 5, hryf: 0.03, gljai: 0.6 }), hvitf = useVef({ a: '#f2e6c4', b: '#c4aa78', tid: 6, hryf: 0.05, gljai: 0.5 }), eitil = useVef({ a: '#9cc4f0', b: '#5a86c0', tid: 5, hryf: 0.03, gljai: 0.5 }), ill = useVef({ a: '#c890f0', b: '#6a34a8', tid: 3.5, hryf: 0.05, gljai: 0.6 }), spreng = useVef({ a: '#6a3cc0', b: '#38147c', tid: 3.5, hryf: 0.05, gljai: 0.6 }), stofn = useVef({ a: '#ff9ae0', b: '#b03a90', tid: 4, hryf: 0.05, gljai: 0.6 }), gjafi = useVef({ a: '#8ce0a8', b: '#3c9464', tid: 4, hryf: 0.04, gljai: 0.6 }), miltad = useVef({ a: '#8a3048', b: '#54182c', tid: 5, hryf: 0.025, gljai: 0.6 })
  const M = useMemo(() => ({ aed: new THREE.MeshPhysicalMaterial({ color: '#d8504a', transparent: true, opacity: 0.17, roughness: 0.5, clearcoat: 0.7, depthWrite: false }), raud: new THREE.MeshPhysicalMaterial({ color: '#d0242c', roughness: 0.4, clearcoat: 0.5, emissive: '#7a0a10', emissiveIntensity: 0.25 }), flaga: new THREE.MeshPhysicalMaterial({ color: '#ffd87a', roughness: 0.4, clearcoat: 0.5, emissive: '#a86a10', emissiveIntensity: 0.25 }), kj: new THREE.MeshPhysicalMaterial({ color: '#5a2f9a', roughness: 0.5, clearcoat: 0.4 }), umf: new THREE.MeshPhysicalMaterial({ color: '#e2c4f4', transparent: true, opacity: 0.38, roughness: 0.4, clearcoat: 0.6, depthWrite: false }), slag: new THREE.MeshPhysicalMaterial({ color: '#c03038', roughness: 0.4, clearcoat: 0.5 }) }), [])
  const G = useMemo(() => { const m = new THREE.SphereGeometry(1, 80, 60), p = m.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const br = Math.max(0, v.x), sk = 0.1 * mjuk(0.5, 1, br) * (Math.exp(-(((v.y - 0.32) / 0.09) ** 2)) + 0.8 * Math.exp(-(((v.y + 0.05) / 0.08) ** 2))); p.setXYZ(i, v.x * 0.6 * (1 - sk * 2) + 0.24 * v.y * v.y + 0.2 * Math.max(0, -v.x) * Math.exp(-((v.y / 0.5) ** 2)), v.y * 1.05, v.z * 0.42) } m.computeVertexNormals(); return { milta: m, kula: new THREE.SphereGeometry(1, 28, 20) } }, [])
  useFrame(({ clock }) => { milta.current?.scale.setScalar(MI.current * (1 + 0.006 * Math.sin(clock.elapsedTime * 2))) })
  /** Hve mikið af hverjum stað hvítblæðið hefur tekið, og hvort þar er þroskuð fruma eða sprengifruma. */
  const tekin = (i: number) => mjuk((i + 0.5) / N - 0.02, (i + 0.5) / N + 0.03, KY.current * 1.04 - 0.02), sprengi = (i: number) => mjuk(slembi(i, 37) - 0.03, slembi(i, 37) + 0.03, BS.current * 1.05 - 0.03), virkur = (j: number) => mjuk(j / 3 - 0.02, j / 3 + 0.3, SF.current)
  const erStofn = (i: number) => { const j = STOFN.indexOf(i); return j < 0 ? 0 : virkur(j) }
  const setja = (i: number, t: number, o: THREE.Object3D, k: number) => { const q = ST[i]; o.position.set(q.x + 0.02 * Math.sin(t * 0.9 + i), q.y + 0.02 * Math.cos(t * 0.8 + i * 2), q.z); o.rotation.set(i, i * 2, 0); o.scale.setScalar(Math.max(0.0001, k)) }
  const iAed = (i: number, k: number, t: number, o: THREE.Object3D, hr = 0.05) => { const u = (slembi(i, k) + t * hr) % 1, w = slembi(i, k + 1) * 6.283, r = (RA - 0.22) * Math.sqrt(slembi(i, k + 2)); o.position.set(lerp(-5, 4.4, u), AED + Math.sin(w) * r + 0.03 * Math.sin(t + i), Math.cos(w) * r * 0.6); o.rotation.set(0.6 * Math.sin(i * 3 + t * 0.4), 0.7 * Math.sin(i * 7 + t * 0.3), i); return Math.min(1, u * 14, (1 - u) * 14) }
  const iBlodi = (i: number) => mjuk((i + 0.5) / NB - 0.02, (i + 0.5) / NB + 0.02, HV.current), blodSpreng = (i: number) => slembi(i, 38) < BS.current * 0.75, l = () => 1
  const gjafiK = (i: number) => mjuk(slembi(i, 39) * 0.9, slembi(i, 39) * 0.9 + 0.1, NY.current * 0.42)
  return <group>
    <group position={sima ? [0.2, 0.45, 0] : [0.35, 0.25, 0]} scale={sima ? 0.5 : 0.84}>
      <group position={[0, MY, -0.1]}>
        <Lag x0={-5.3} x1={4.7} n={90} inn={() => RM + 0.04} ut={(u) => RM + 0.34 + 0.04 * Math.sin(u * 9)} efni={bein} lykill={l} /><Lag x0={-5.25} x1={4.65} n={90} inn={(u, k) => RM - 0.06 + 0.05 * Math.sin(u * 60) * Math.sin(k * 22)} ut={() => RM + 0.05} efni={grisja} lykill={l} />
        {([0, 1, 2] as Teg[]).map((h) => <Blodrur key={h} n={N} e={[raudf, hvitf, eitil][h]} f={(i, t, o) => setja(i, t, o, ST[i].teg === h ? ST[i].r * (1 - Math.max(tekin(i), erStofn(i), gjafiK(i))) * [0.82, 0.92, 0.75][h] : 0)} />)}
        <Blodrur n={N} e={gjafi} f={(i, t, o) => setja(i, t, o, ST[i].r * 0.88 * gjafiK(i))} />
        <Blodrur n={N} e={ill} f={(i, t, o) => setja(i, t, o, tekin(i) * (1 - erStofn(i)) * (1 - sprengi(i)) * (1 + 0.03 * Math.sin(t * 2 + i)))} />
        <Blodrur n={N} e={spreng} f={(i, t, o) => setja(i, t, o, tekin(i) * (1 - erStofn(i)) * sprengi(i) * 1.02 * (1 + 0.03 * Math.sin(t * 2 + i)))} />
        <Blodrur n={3} e={stofn} f={(i, t, o) => { setja(STOFN[i], t, o, virkur(i) * (1.3 + 0.06 * Math.sin(t * 1.5 + i))); o.position.z += 0.2 }} />
        <Agnir n={N} litur="#4a2380" ljos={0.05} f={(i, t, o) => { const e = erStofn(i), sp = tekin(i) * sprengi(i); setja(i, t, o, 1); o.position.z += lerp(0.17, 0.42, e); o.position.x += 0.03; o.scale.set(1.05 + 0.3 * sp, lerp(ST[i].teg === 1 || tekin(i) > 0.5 ? 0.7 : 1, 1.25, Math.max(e, sp)), 0.7) }}><sphereGeometry args={[0.085, 14, 10]} /></Agnir>
      </group>
      <mesh position={[2.2, (MY - RM + AED + RA) / 2 - 0.05, 0]} material={M.aed} renderOrder={6} raycast={() => null}><cylinderGeometry args={[0.36, 0.42, 1.1, 32, 1, true]} /></mesh>
      {/* Kyrningar á leið út úr mergnum */}
      <Blodrur n={9} e={ill} f={(i, t, o) => { const u = (i / 9 + t * 0.08) % 1; o.position.set(2.2 + 0.18 * Math.sin(i * 4), lerp(MY - RM + 0.25, AED + 0.35, u), 0.25); o.scale.setScalar(slembi(i, 40) < HV.current && KY.current > 0.3 ? Math.max(0.001, 0.8 * Math.min(1, u * 7, (1 - u) * 7)) : 0.0001) }} />
      <mesh position={[-0.3, AED, 0]} rotation={[0, 0, Math.PI / 2]} material={M.aed} renderOrder={6} raycast={() => null}><cylinderGeometry args={[RA, RA, 10, 48, 1, true]} /></mesh>
      <Eintok n={NR} geo={bf.raudkorn_ein} efni={M.raud} f={(i, o, t) => { if ((i + 0.5) / NR > RAU.current) return false; o.scale.setScalar(0.27 * iAed(i, 41, t, o)) }} />
      <Eintok n={60} geo={bf.flaga} efni={M.flaga} f={(i, o, t) => { if ((i + 0.5) / 60 > FL.current) return false; const k = iAed(i, 45, t, o); o.position.z += 0.25; o.scale.setScalar(0.095 * k) }} />
      <Eintok n={NB} geo={bf.neutrofill} efni={M.kj} f={(i, o, t) => { const q = iBlodi(i); if (q < 0.02 || blodSpreng(i)) return false; const k = iAed(i, 49, t, o, 0.035); o.position.z += 0.25; o.scale.setScalar(0.3 * k * q) }} />
      <Eintok n={NB} geo={G.kula} efni={M.umf} rod={5} f={(i, o, t) => { const q = iBlodi(i); if (q < 0.02 || blodSpreng(i)) return false; const k = iAed(i, 49, t, o, 0.035); o.position.z += 0.25; o.scale.setScalar(0.29 * k * q) }} />
      <Blodrur n={NB} e={spreng} f={(i, t, o) => { const q = iBlodi(i), k = iAed(i, 49, t, o, 0.035); o.position.z += 0.25; o.scale.setScalar(blodSpreng(i) ? Math.max(0.0001, 1.15 * k * q) : 0.0001) }} />
      <Merki position={[-0.3, MY + RM + 0.62, 0.3]} texti={a.merki} flokkur={stig || s ? 'fremst' : ''} />
      <Merki position={[-1.6, AED - RA - 0.3, 0.5]} texti={a.blod} flokkur={a.ra < 0.9 ? '' : 'daufur'} />
    </group>
    <group position={sima ? [0.3, -2.6, 0] : [4.6, 0.35, 0]} scale={sima ? 0.62 : 0.42}><group ref={milta} rotation={[0.1, -0.3, 0.25]}><mesh geometry={G.milta} material={miltad} raycast={() => null} /><mesh position={[-0.5, -0.05, 0.05]} rotation={[0, 0, 1.35]} material={M.slag} raycast={() => null}><capsuleGeometry args={[0.07, 0.35, 8, 16]} /></mesh></group></group>
    <Merki position={sima ? [1.9, -2.6, 0.2] : [4.4, -0.95, 0.2]} texti={a.mi > 1.5 ? 'Miltað er stækkað' : 'Milta'} flokkur={a.mi > 1.5 ? '' : 'daufur'} />
  </group>
}
