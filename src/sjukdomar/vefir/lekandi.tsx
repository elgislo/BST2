import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'

/** fr: lausar bakteríur. fe: fastar við þekjuna. inn: á leið í gegnum frumurnar. da: daufkyrningar. gr: gröftur. up: hve langt upp sýkingin er komin. or: ör í eggjaleiðurum. ce: ceftríaxón. */
const STIG = [
  { fr: 0, fe: 0, inn: 0, da: 0, gr: 0, up: 0, or: 0, ce: 0, merki: 'Þvagið skolar þekjuna' },
  { fr: 1, fe: 0.6, inn: 0, da: 0.1, gr: 0, up: 0.12, or: 0, ce: 0, merki: 'Festiþræðir ná taki' },
  { fr: 0.8, fe: 1, inn: 1, da: 0.5, gr: 0.15, up: 0.3, or: 0, ce: 0, merki: 'Bakterían fer í gegnum frumuna' },
  { fr: 1, fe: 1, inn: 1, da: 1, gr: 1, up: 0.55, or: 0, ce: 0, merki: 'Gröftur' },
  { fr: 1, fe: 1, inn: 0.8, da: 0.9, gr: 0.6, up: 1, or: 1, ce: 0, merki: 'Bólgan varir' },
  { fr: 0, fe: 0.7, inn: 0, da: 0.25, gr: 0.05, up: 0, or: 0, ce: 1, merki: 'Bakteríurnar springa' },
]
const NF = 7, BR = 0.64, XV = -3.05, X = (k: number) => XV + BR * (k + 0.5), XH = XV + BR * NF, TOPP = 0.72, BOTN = -1.12, NB = 26, NP = 6
const kr = (p: P3[]) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)))
/** Leiðin upp þvagrás karls, frá opinu, og upp úr leggöngum í eggjaleiðara konu. */
const KARL = kr([[5.85, -7.1, 0.35], [5.85, -6.1, 0.35], [5.85, -4.2, 0.35], [5.75, -2.2, 0.35], [5.3, -0.7, 0.35], [4.35, 0.1, 0.35], [3.2, -0.1, 0.35], [1.9, -0.35, 0.35], [1, 0.2, 0.35], [0.7, 1.2, 0.35], [0.5, 2.4, 0.35]]).getSpacedPoints(200)
const KONA = [1, -1].map((h) => kr(([[0.02, -7.6, 0.14], [0.05, -5.4, 0.14], [0.25, -3.4, 0.14], [0.8, -1.7, 0.14], [2.2, -1, 0.12], [3.4, -0.98, 0.12], [4.4, -0.65, 0.12], [5.2, 0.3, 0.12], [5.7, 1.7, 0.12]] as P3[]).map(([x, y, z]) => [x * h, y, z] as P3)).getSpacedPoints(200))
const ORAR: P3[] = [[4.15, -0.78, 0.2], [-4.15, -0.78, 0.2], [5.35, 0.62, 0.2], [-5.35, 0.62, 0.2]]
/** Þekja þvagrásar í mikilli stækkun og leiðirnar upp hjá konum og körlum. */
export function Festin({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), bf = useNet('blodfrumur'), kv = useNet('kven'), ka = useNet('aexlun')
  const FR = useMjukt(a.fr, 0.8), FE = useMjukt(a.fe, 0.7), INN = useMjukt(a.inn, 0.7), DA = useMjukt(a.da, 0.6), GR = useMjukt(a.gr, 0.5), UP = useMjukt(a.up, a.up ? 0.45 : 1.5), OR = useMjukt(a.or, 0.5), CE = useMjukt(a.ce, 0.8)
  const e = { bak: useVef({ a: '#d89488', b: '#a05c58', tid: 3, hryf: 0.01, gljai: 0.6 }), kjarni: useVef({ a: '#7a4a9a', b: '#46246a', tid: 4, hryf: 0.02, gljai: 0.6 }), grunnur: useVef({ a: '#a85a68', b: '#74384a', tid: 5, hryf: 0.02, gljai: 0.4 }), vefur: useVef({ a: '#b86c66', b: '#7c3c40', tid: 3, hryf: 0.05, gljai: 0.3 }), neu: useVef({ a: '#9a78c0', b: '#5c3e88', tid: 4, hryf: 0.03, gljai: 0.45 }), rk: useVef({ a: '#cc262c', b: '#8a1218', tid: 6, hryf: 0.01, gljai: 0.5 }), leg: useVef({ a: '#c85f66', b: '#8f3440', tid: 1.6, hryf: 0.015 }), flot: useVef({ a: '#d98a88', b: '#b05a60', tid: 2, hryf: 0.004, gljai: 0.35, brun: 0, tvihlida: true }), slim: useVef({ a: '#c02a36', b: '#7a1424', tid: 3, hryf: 0.012, gljai: 0.8, tvihlida: true }), stokk: useVef({ a: '#ecd0b4', b: '#c9927c', tid: 2, hryf: 0.012, tvihlida: true }), svampur: useVef({ a: '#d88088', b: '#a14d5a', tid: 3, hryf: 0.05 }), bladra: useVef({ a: '#d8a06a', b: '#9a5f3a', tid: 1.3, hryf: 0.04, tvihlida: true }), hals: useVef({ a: '#c98ad0', b: '#7f4a92', tid: 2, hryf: 0.04 }), eista: useVef({ a: '#efe2da', b: '#c0a49c', tid: 1.6, hryf: 0.02, tvihlida: true }), lyppa: useVef({ a: '#e88a7a', b: '#a8483f', tid: 3, hryf: 0.015 }), orv: useVef({ a: '#d8c8b0', b: '#a08a74', tid: 5, hryf: 0.02, gljai: 0.3 }) }
  const M = useMemo(() => ({ umfrymi: new THREE.MeshPhysicalMaterial({ color: '#f0e4b8', transparent: true, opacity: 0.26, roughness: 0.3, clearcoat: 0.7, depthWrite: false, envMapIntensity: 0.35 }), fruma: new THREE.MeshPhysicalMaterial({ color: '#e8a698', transparent: true, opacity: 0.42, roughness: 0.25, clearcoat: 0.8, depthWrite: false, envMapIntensity: 0.4 }), totur: new THREE.MeshPhysicalMaterial({ color: '#e8b4a6', roughness: 0.5, clearcoat: 0.4, envMapIntensity: 0.4 }), aed: new THREE.MeshPhysicalMaterial({ color: '#d8504a', transparent: true, opacity: 0.4, roughness: 0.3, clearcoat: 0.6, depthWrite: false }), gong: new THREE.MeshPhysicalMaterial({ color: '#e0988c', roughness: 0.4, clearcoat: 0.6, envMapIntensity: 0.4 }) }), []), L = useMemo(() => [new THREE.Color('#e0988c'), new THREE.Color('#f02830'), new THREE.Color('#d89488'), new THREE.Color('#d8504c')], [])
  const G = useMemo(() => {
    const tvi = mergeGeometries([-1, 1].map((h) => new THREE.SphereGeometry(0.115, 22, 16).scale(0.82, 1.12, 1).translate(h * 0.088, 0, 0)))
    return { tvi, fruma: new RoundedBoxGeometry(BR * 0.97, TOPP - BOTN, 0.9, 5, 0.16), kula: new THREE.SphereGeometry(1, 28, 20), tota: new THREE.CapsuleGeometry(0.022, 0.13, 4, 8), thr: new THREE.CapsuleGeometry(0.011, 1, 4, 7).translate(0, 0.5, 0), vefur: new RoundedBoxGeometry(BR * NF + 0.1, 1.55, 1.7, 4, 0.12), orv: new THREE.CapsuleGeometry(0.05, 0.8, 4, 8) }
  }, [])
  useFrame(({ clock }) => { const b = Math.max(GR.current, OR.current), t = clock.elapsedTime; M.gong.color.copy(L[0]).lerp(L[1], b * (0.75 + 0.15 * Math.sin(t * 2.2))); e.bak.color.copy(L[2]).lerp(L[3], 0.55 * GR.current); M.fruma.color.set('#e8a698').lerp(L[1], 0.3 * GR.current) })
  /** Staður fastrar bakteríu. Hún kippir sér nær þekjunni þegar festiþræðirnir styttast. */
  const kipp = (j: number, t: number) => { const u = (t * 0.35 + slembi(j, 1)) % 1; return 0.5 - 0.5 * Math.cos(Math.min(1, u * 1.6) * Math.PI * 2) }
  const fost = (j: number, t: number): P3 => [XV + 0.25 + (BR * NF - 0.5) * ((j + 0.5) / NB) + 0.05 * Math.sin(t * 0.7 + j), TOPP + 0.36 + 0.14 * kipp(j, t) + 0.14 * (j % 3 === 0 ? 1 : 0), 0.42 - 0.85 * slembi(j, 2)]
  const daudi = (j: number, t: number) => (t * 0.22 + slembi(j, 3)) % 1
  /** Daufkyrningar: þriðji hver er á ferð upp á milli frumna en hinir safnast í gröft. */
  const neu = (i: number, t: number, o: THREE.Object3D) => {
    const ferd = i % 3 === 0; if (slembi(i, 4) > (ferd ? DA.current : GR.current)) return false
    if (ferd) { const u = (slembi(i, 5) + t * 0.04) % 1, k = 1 + Math.floor(slembi(i, 6) * (NF - 1)), x = XV + BR * k, th = mjuk(-1.4, -1, lerp(-2.5, 2.3, u)) * (1 - mjuk(0.6, 1, lerp(-2.5, 2.3, u))); o.position.set(x + 0.35 * (1 - th) * Math.sin(u * 9 + i), lerp(-2.5, 2.3, u), 0.42); o.scale.set(0.27 * (1 - 0.35 * th), 0.27 * (1 + 0.25 * th), 0.27).multiplyScalar(Math.min(1, u * 9, (1 - u) * 9)) } else { o.position.set(XV + 0.2 + (BR * NF - 0.4) * slembi(i, 7) + 0.06 * Math.sin(t * 0.6 + i), 1.5 + 1 * slembi(i, 8) + 0.05 * Math.cos(t * 0.8 + i), 0.5 - 1.1 * slembi(i, 9)); o.scale.setScalar(0.27) }
    o.rotation.set(i, t * 0.12 + i, 0); return true
  }
  const virk = stig || s
  return <group position={sima ? [0, 1.05, 0] : [0.15, 0.2, 0]}>
    <group position={sima ? [-0.35, 0, 0] : [0, 0, 0]} scale={sima ? 0.5 : 0.98} rotation={[0.1, 0.06, 0]}>
      {/* Þekjan. Fremstu frumurnar eru gegnsæjar svo sjáist inn í þær. */}
      <Eintok n={NF * 2} geo={G.fruma} efni={e.bak} kyrr f={(i, o) => { o.position.set(X(i % NF) + (i >= NF ? 0.32 : 0), (TOPP + BOTN) / 2 - 0.03, i >= NF ? -1.75 : -0.85) }} />
      <Eintok n={NF} geo={G.kula} efni={e.kjarni} kyrr f={(i, o) => { o.position.set(X(i), -0.55 + 0.1 * (i % 2), -0.02); o.scale.set(0.19, 0.27, 0.2) }} />
      {Array.from({ length: NF }, (_, i) => <mesh key={i} geometry={G.fruma} material={M.fruma} position={[X(i), (TOPP + BOTN) / 2, 0]} renderOrder={3 + i} raycast={() => null} />)}
      <Eintok n={NF * 24} geo={G.tota} efni={M.totur} f={(i, o, t) => { const k = Math.floor(i / 24), q = i % 24; o.position.set(X(k) + BR * 0.82 * ((q % 8) / 7 - 0.5), TOPP + 0.05, 0.3 - 0.45 * Math.floor(q / 8) + 0.05 * (q % 2)); o.rotation.z = 0.15 * Math.sin(t * 1.4 + i) }} />
      <mesh geometry={G.vefur} material={e.vefur} position={[(XV + XH) / 2, BOTN - 0.95, -0.95]} raycast={() => null} /><Eintok n={NF * 3} geo={G.kula} efni={e.grunnur} kyrr f={(i, o) => { o.position.set(XV + (BR * NF * (i + 0.5)) / (NF * 3), BOTN - 0.06, 0); o.scale.set(0.13, 0.05, 0.4) }} />
      <mesh position={[(XV + XH) / 2, -2.45, 0.1]} rotation={[0, 0, Math.PI / 2]} material={M.aed} renderOrder={2} raycast={() => null}><cylinderGeometry args={[0.27, 0.27, BR * NF + 0.12, 32]} /></mesh>
      <Eintok n={34} geo={bf.raudkorn_ein} efni={e.rk} f={(i, o, t) => { const u = (slembi(i, 10) + t * 0.07) % 1; o.position.set(lerp(XV, XH, u), -2.45 + 0.3 * (slembi(i, 11) - 0.5), 0.12); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.12) }} />
      {/* Þvag streymir hjá og tekur lausar bakteríur með */}
      <Agnir n={80} litur="#e8c83a" ljos={0.25} r={0.032} f={(i, t, o) => { const u = (slembi(i, 12) + t * 0.13) % 1; o.position.set(lerp(XV, XH, u), TOPP + 0.45 + 1.5 * slembi(i, 13), 0.5 - 1.2 * slembi(i, 14)); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }} />
      <Agnir n={12} litur="#4ab8a8" ljos={0.2} f={(i, t, o) => { if (slembi(i, 15) > FR.current) return false; const u = (slembi(i, 16) + t * 0.09) % 1; o.position.set(lerp(XV, XH, u), TOPP + 0.75 + 1.1 * slembi(i, 17) + 0.08 * Math.sin(t + i), 0.5 - slembi(i, 18)); o.rotation.set(i, t * 0.5, t * 0.4 + i); o.scale.setScalar(0.85 * Math.min(1, u * 9, (1 - u) * 9)) }}><primitive object={G.tvi} attach="geometry" /></Agnir>
      {/* Fastar bakteríur. Yfirborð þeirra er ekki alltaf eins og sést það á litnum. */}
      <Agnir n={NB} litur="#fff" ljos={0.12} lita={(i, c) => { c.set(['#3aa898', '#58c0a0', '#3a90b0'][i % 3]) }} f={(i, t, o) => { if (slembi(i, 19) > FE.current) return false; const p = fost(i, t), d = CE.current > 0.3 ? daudi(i, t) : 0, b = d > 0.55 ? mjuk(0.55, 0.75, d) : 0; if (d > 0.76) return false; o.position.set(...p); o.rotation.set(0.3 * Math.sin(t + i), 0.3 * Math.cos(t * 0.8 + i), 0.35 * Math.sin(t * 0.6 + i)); o.scale.set(1 + 0.75 * b, 1 + 0.75 * b, 1 + 0.75 * b) }}><primitive object={G.tvi} attach="geometry" /></Agnir>
      <Agnir n={NB * NP} litur="#c8f0dc" ljos={0.25} f={(i, t, o) => { const j = Math.floor(i / NP), q = i % NP; if (slembi(j, 19) > FE.current || (CE.current > 0.3 && daudi(j, t) > 0.6)) return false; const p = fost(j, t), nidur = q < 4, w = nidur ? Math.PI + (q - 1.5) * 0.42 : (q - 4.5) * 1.6, l = nidur ? (p[1] - TOPP - 0.02) / Math.max(0.6, Math.abs(Math.cos(w))) : 0.36; o.position.set(p[0], p[1], p[2]); o.rotation.set(0.25 * Math.sin(i), 0, w + 0.06 * Math.sin(t * 2 + i)); o.scale.set(1, Math.max(0.05, l), 1) }}><primitive object={G.thr} attach="geometry" /></Agnir>
      <Agnir n={130} litur="#4ab8a8" ljos={0.2} r={0.03} f={(i, t, o) => { const j = i % NB, d = daudi(j, t); if (CE.current < 0.3 || slembi(j, 19) > FE.current || d < 0.74) return false; const p = fost(j, t), k = (d - 0.74) / 0.26, w = i * 2.4, z = slembi(i, 20) * 2 - 1; o.position.set(p[0] + Math.cos(w) * k * 0.4, p[1] + Math.sin(w) * k * 0.4, p[2] + z * k * 0.3); o.scale.setScalar(1 - k) }} />
      <Agnir n={70} litur="#5a90f0" ljos={0.4} f={(i, t, o) => { if (slembi(i, 21) > CE.current) return false; const u = (slembi(i, 22) + t * 0.12) % 1, x = XV + 0.2 + (BR * NF - 0.4) * slembi(i, 23); o.position.set(x + 0.1 * Math.sin(u * 7 + i), lerp(-2.4, TOPP + 0.6, u), 0.45); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }}><octahedronGeometry args={[0.055, 0]} /></Agnir>
      {/* Bakteríur fara í gegnum frumurnar og niður í vefinn */}
      <Agnir n={20} litur="#3aa898" ljos={0.16} f={(i, t, o) => { if (slembi(i, 24) > INN.current) return false; const u = (slembi(i, 25) + t * 0.045) % 1, k = i % NF; o.position.set(X(k) + (slembi(i, 26) - 0.5) * 0.26 + 0.03 * Math.sin(t + i), lerp(TOPP + 0.1, -2.05, u), 0.3 + 0.15 * mjuk(0.65, 0.8, u)); o.rotation.set(0, 0, i + 0.4 * Math.sin(t * 0.8 + i)); o.scale.setScalar(0.88 * Math.min(1, u * 8, (1 - u) * 8)) }}><primitive object={G.tvi} attach="geometry" /></Agnir>
      {/* Daufkyrningar með bakteríur inni í sér */}
      <Eintok n={54} geo={bf.neutrofill} efni={e.neu} f={(i, o, t) => neu(i, t, o)} />
      <Eintok n={54} geo={G.kula} efni={M.umfrymi} rod={12} f={(i, o, t) => { if (!neu(i, t, o)) return false; o.scale.multiplyScalar(0.98) }} />
      <Agnir n={54 * 3} litur="#3aa898" ljos={0.18} f={(i, t, o) => { const j = Math.floor(i / 3), q = i % 3; if (!neu(j, t, o)) return false; const r = o.scale.x; if (o.position.y < 0.9 && q) return false; const w = q * 2.1 + j; o.position.x += Math.cos(w) * r * 0.5; o.position.y += Math.sin(w) * r * 0.5; o.position.z += r * 0.5; o.rotation.set(0, 0, w); o.scale.setScalar(r * 1.35) }}><primitive object={G.tvi} attach="geometry" /></Agnir>
      <Merki position={sima ? [(XV + XH) / 2, 3.05, 0.4] : stig === 2 && !s ? [X(3), 0.15, 0.6] : a.gr > 0.5 ? [-0.4, 2.45, 0.6] : [X(4), TOPP + 0.4, 0.6]} hlid={sima ? 0 : stig === 2 && !s ? 150 : 60} texti={a.merki} flokkur={`${sima ? '' : 'lina '}${virk ? 'fremst' : ''}`} />
      {!sima && <Merki position={[(XV + XH) / 2, -2.95, 0.4]} texti="Slímhúð þvagrásar" flokkur="daufur" />}
    </group>
    {/* Karl */}
    <group position={sima ? [1.35, 1.35, 0] : [3.02, 1.72, 0]} scale={sima ? 0.085 : 0.13}>
      <mesh geometry={ka.thvagbladra} material={e.bladra} raycast={() => null} /><mesh geometry={ka.thvagbladra_flotur} material={e.bladra} raycast={() => null} /><mesh geometry={ka.blodruhals} material={e.hals} raycast={() => null} /><mesh geometry={ka.blodruhals_flotur} material={e.hals} raycast={() => null} />
      <mesh geometry={ka.svampur} material={e.svampur} raycast={() => null} /><mesh geometry={ka.svampur_flotur} material={e.svampur} raycast={() => null} /><mesh geometry={ka.risvefur} material={e.leg} raycast={() => null} /><mesh geometry={ka.risvefur_flotur} material={e.leg} raycast={() => null} />
      <mesh geometry={ka.eista} material={e.eista} raycast={() => null} /><mesh geometry={ka.eista_flotur} material={e.eista} raycast={() => null} /><mesh geometry={ka.eistnalyppa} material={e.lyppa} raycast={() => null} /><mesh geometry={ka.thvagras} material={M.gong} position={[0, 0, 0.02]} raycast={() => null} />
      <Agnir n={120} litur="#4ad8c0" ljos={0.4} f={(i, t, o) => { const u = slembi(i, 27), h = UP.current; if (h < 0.02 || u > h) return false; const p = KARL[Math.floor(u * 199)]; o.position.set(p.x + (slembi(i, 28) - 0.5) * 0.4 + 0.05 * Math.sin(t * 1.4 + i), p.y + (slembi(i, 29) - 0.5) * 0.4, p.z + 0.25); o.scale.setScalar(0.17 * mjuk(0, 0.08, h - u + 0.02)) }}><sphereGeometry args={[1, 12, 9]} /></Agnir>
      <Merki position={[-1.6, -4, 0.3]} texti="Karl" flokkur="daufur" />
    </group>
    {/* Kona */}
    <group position={sima ? [1.55, 0.1, 0] : [3.55, -0.95, 0]} scale={sima ? 0.095 : 0.15}>
      <mesh geometry={kv.leg} material={e.leg} raycast={() => null} /><mesh geometry={kv.leg_flotur} material={e.flot} raycast={() => null} /><mesh geometry={kv.slima} material={e.slim} raycast={() => null} /><mesh geometry={kv.slima_flotur} material={e.slim} position={[0, 0, 0.012]} raycast={() => null} /><mesh geometry={kv.leggong} material={e.svampur} raycast={() => null} /><mesh geometry={kv.leggong_flotur} material={e.flot} raycast={() => null} />
      <mesh geometry={kv.leidarar} material={e.leg} raycast={() => null} /><mesh geometry={kv.leidarar_inn} material={M.gong} raycast={() => null} /><mesh geometry={kv.leidarar_flotur} material={e.flot} raycast={() => null} /><mesh geometry={kv.stokkur} material={e.stokk} raycast={() => null} /><mesh geometry={kv.stokkur_flotur} material={e.stokk} raycast={() => null} />
      <Agnir n={200} litur="#4ad8c0" ljos={0.4} f={(i, t, o) => { const u = slembi(i, 30) ** 0.8, h = UP.current; if (h < 0.02 || u > h) return false; const p = KONA[i % 2][Math.floor(u * 199)], d = p.y < -5.6 ? 0.4 : 0.22; o.position.set(p.x + (slembi(i, 31) - 0.5) * d + 0.05 * Math.sin(t * 1.4 + i), p.y + (slembi(i, 32) - 0.5) * d, p.z + 0.2); o.scale.setScalar(0.13 * mjuk(0, 0.08, h - u + 0.02)) }}><sphereGeometry args={[1, 12, 9]} /></Agnir>
      <Eintok n={64} geo={G.orv} efni={e.orv} f={(i, o) => { const c = ORAR[i % 4], k = mjuk(slembi(i, 33) * 0.6, slembi(i, 33) * 0.6 + 0.4, OR.current); if (k < 0.04) return false; o.position.set(c[0] + (slembi(i, 34) - 0.5) * 0.6, c[1] + (slembi(i, 35) - 0.5) * 0.45, c[2] + 0.15 * slembi(i, 36)); o.rotation.set(0.4 * slembi(i, 37), 0, slembi(i, 38) * Math.PI); o.scale.set(1.3 * k, 0.75 * k, 1.3 * k) }} />
      {a.or === 1 && !sima && <Merki position={[4.15, -0.78, 0.5]} hlid={-20} texti="Örvefur" />}<Merki position={[3.4, -7, 0.3]} texti="Kona" flokkur="daufur" />
    </group>
  </group>
}
