import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Blodrur, lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'

/** ferd: frumur sem berast út um eggjaleiðara. bl: blettir utan legs. blod: blæðing og bólga við þá. blada: blóðfyllt blaðra á eggjastokki. orv: örvefur. */
const STIG = [
  { ferd: 0, bl: 0, blod: 0, blada: 0, orv: 0, merki: 'Slímhúð aðeins í leginu' },
  { ferd: 1, bl: 0.12, blod: 0, blada: 0, orv: 0, merki: 'Frumur berast út' },
  { ferd: 0.4, bl: 0.6, blod: 0.4, blada: 0, orv: 0, merki: 'Blettir festa rætur' },
  { ferd: 0.4, bl: 1, blod: 1, blada: 0.35, orv: 0.2, merki: 'Blettirnir blæða líka' },
  { ferd: 0.3, bl: 1, blod: 0.8, blada: 1, orv: 1, merki: 'Blaðra með gömlu blóði' },
]
type P3 = [number, number, number]
const kr = (p: P3[]) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)))
const LEIDARI = [1, -1].map((h) => kr(([[0.35, -2.4, 0.12], [1, -1.35, 0.1], [2.2, -1, 0.1], [3.4, -0.98, 0.1], [4.4, -0.65, 0.1], [5.2, 0.3, 0.1], [5.7, 1.7, 0.1], [5.3, 2.9, 0.1], [4.4, 3.35, 0.2], [3.5, 3, 0.4], [3.2, 2, 0.7], [3.4, 0.9, 0.9]] as P3[]).map(([x, y, z]) => [x * h, y, z] as P3)))
/** Miðjur blettanna: eggjastokkar, eggjaleiðarar og yfirborð legsins. */
const BLETTIR: [number, number, number, number][] = [[3.5, 2.05, 0.35, 0.95], [-3.55, 0.5, 0.35, 0.8], [2.2, -2.35, 0.2, 0.7], [-2.35, -1.9, 0.2, 0.75], [4.9, -0.75, 0.3, 0.6], [-5.75, 0.9, 0.35, 0.65], [1.3, -4.4, 0.2, 0.6], [-1.15, -4.7, 0.2, 0.6], [-4.3, 2.75, 0.35, 0.6]]
const N = 13, BLADA: P3 = [-4.35, 1.1, 0.45]
const THRAEDIR = Array.from({ length: 16 }, (_, i) => { const a = i % 2 ? 1 : -1, y0 = lerp(-0.2, 1.2, slembi(i, 1)), y1 = lerp(-2.6, -0.9, slembi(i, 2)); return { g: new THREE.TubeGeometry(kr([[a * lerp(3.4, 4.6, slembi(i, 3)), y0, 0.5], [a * lerp(2.8, 3.3, slembi(i, 4)), lerp(y0, y1, 0.55) - 0.25, 0.7], [a * lerp(1.7, 2.3, slembi(i, 5)), y1, 0.45]]), 40, 0.035 + 0.05 * slembi(i, 6), 9), m: slembi(i, 7) * 0.7 } })
export function Flakk({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), g = useNet('kven'), bf = useNet('blodfrumur'), F = useMjukt(a.ferd, 0.8), M = useMjukt(a.bl, 0.6), B = useMjukt(a.blod, 0.8), K = useMjukt(a.blada, 0.5), O = useMjukt(a.orv, 0.5), T = useRef(0), sl = useRef<THREE.Group>(null), kula = useRef<THREE.Group>(null), th = useRef<(THREE.Mesh | null)[]>([]), v = useMemo(() => new THREE.Vector3(), [])
  const leg = useVef({ a: '#c85f66', b: '#8f3440', tid: 1.6, hryf: 0.015 }), legF = useVef({ a: '#d98a88', b: '#b05a60', tid: 2, hryf: 0.004, gljai: 0.35, brun: 0 }), slima = useVef({ a: '#c02a36', b: '#7a1424', tid: 3, hryf: 0.012, gljai: 0.8, tvihlida: true }), leidari = useVef({ a: '#d9807c', b: '#a84c56', tid: 2, hryf: 0.01, gljai: 0.6 }), leidInn = useVef({ a: '#c8505c', b: '#8a2c40', tid: 3, hryf: 0.008, gljai: 0.7, tvihlida: true }), leidF = useVef({ a: '#eda8a0', b: '#cf7f80', tid: 3, hryf: 0.01, gljai: 0.35, brun: 0, tvihlida: true }), stokk = useVef({ a: '#ecd0b4', b: '#c9927c', tid: 2, hryf: 0.012, tvihlida: true }), stokkF = useVef({ a: '#e6bca0', b: '#c08a74', tid: 2.4, hryf: 0.005, gljai: 0.35, brun: 0 }), egg = useVef({ a: '#a888c8', b: '#75559a', tid: 5, hryf: 0.008, gljai: 0.8, tvihlida: true }), eggF = useVef({ a: '#cdb0e2', b: '#9a78b8', tid: 8, hryf: 0.01, brun: 0 })
  const blettur = useVef({ a: '#b02a34', b: '#5a1418', tid: 6, hryf: 0.05, gljai: 0.8 }), blada = useVef({ a: '#5e2418', b: '#2a0c0a', tid: 2.4, hryf: 0.03, gljai: 1 }), orvefur = useVef({ a: '#e8d8c4', b: '#b09480', tid: 4, hryf: 0.02, gljai: 0.4 })
  /** Tíðahringurinn, 0 til 1. Slímhúðin þykknar og brotnar svo niður, bæði í leginu og utan þess. */
  const hringur = () => (T.current / 11) % 1, thykkt = () => { const h = hringur(); return h < 0.72 ? mjuk(0, 0.62, h) : 1 - mjuk(0.72, 0.95, h) }, blaeding = () => { const h = hringur(); return mjuk(0.7, 0.78, h) * mjuk(1, 0.93, h) }
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const k = 0.82 + 0.22 * thykkt(); sl.current?.scale.set(k, 1, 1)
    if (kula.current) { const q = Math.max(0.001, K.current); kula.current.scale.setScalar(q * (1 + 0.03 * Math.sin(T.current))) }
    THRAEDIR.forEach((x, i) => { const m = th.current[i]; if (!m) return; const n = m.geometry.index!.count, q = mjuk(x.m, x.m + 0.3, O.current); m.visible = q > 0.02; m.geometry.setDrawRange(0, Math.floor((n * q) / 54) * 54) })
  })
  const stadur = (i: number) => { const b = BLETTIR[i % BLETTIR.length], w = slembi(i, 21) * 6.283, r = b[3] * 0.62 * Math.sqrt(slembi(i, 22)); return [b[0] + Math.cos(w) * r, b[1] + Math.sin(w) * r * 0.75, b[2] + 0.12 * (1 - r)] as P3 }
  return <group position={sima ? [0, 1.2, 0] : [0.95, 0.55, 0]} scale={sima ? 0.42 : 0.6}>
    <mesh geometry={g.leg} material={leg} raycast={() => null} /><mesh geometry={g.leg_flotur} material={legF} raycast={() => null} /><group ref={sl}><mesh geometry={g.slima} material={slima} raycast={() => null} /><mesh geometry={g.slima_flotur} material={slima} position={[0, 0, 0.012]} raycast={() => null} /></group>
    <mesh geometry={g.leidarar} material={leidari} raycast={() => null} /><mesh geometry={g.leidarar_inn} material={leidInn} raycast={() => null} /><mesh geometry={g.leidarar_flotur} material={leidF} raycast={() => null} />
    <mesh geometry={g.stokkur} material={stokk} raycast={() => null} /><mesh geometry={g.stokkur_flotur} material={stokkF} raycast={() => null} /><mesh geometry={g.eggbu} material={egg} raycast={() => null} /><mesh geometry={g.eggbu_flotur} material={eggF} raycast={() => null} />
    {/* Tíðablóð niður um leghálsinn */}
    <Agnir n={90} litur="#d02a34" ljos={0.25} r={0.07} f={(i, _t, o) => { const u = (slembi(i, 1) + T.current * 0.22) % 1; if (slembi(i, 2) > blaeding()) return false; const y = lerp(-1.6, -7.4, u), br = lerp(1, 0.16, mjuk(-2, -5, y)); o.position.set((slembi(i, 3) - 0.5) * 1.5 * br, y, 0.14); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 6)) }} />
    {/* Frumur úr slímhúðinni sem berast öfuga leið */}
    <Blodrur n={34} e={blettur} f={(i, t, o) => { const u = (slembi(i, 4) + t * 0.045) % 1, h = i % 2; LEIDARI[h].getPointAt(u, v); o.position.copy(v); o.position.x += 0.08 * Math.sin(t + i); o.position.z += 0.12; o.rotation.set(t * 0.4 + i, i, 0); o.scale.setScalar(slembi(i, 5) < F.current ? 0.34 * Math.min(1, u * 9, (1 - u) * 6) : 0.001) }} />
    {/* Blettir utan legsins. Þeir þykkna og brotna niður í takt við slímhúðina. */}
    <Blodrur n={BLETTIR.length * N} e={blettur} f={(i, _t, o) => { const m = (i % BLETTIR.length) / BLETTIR.length * 0.8, k = mjuk(m, m + 0.2, M.current * 1.05), p = stadur(i); o.position.set(...p); o.rotation.set(i, i * 2, 0); o.scale.setScalar(Math.max(0.001, k * (0.42 + 0.34 * slembi(i, 23)) * (0.85 + 0.25 * thykkt()))) }} />
    <Agnir n={200} litur="#d02a34" ljos={0.2} f={(i, t, o) => { const m = (i % BLETTIR.length) / BLETTIR.length * 0.8; if (M.current < m + 0.1 || slembi(i, 8) > B.current * (0.2 + 0.8 * blaeding())) return false; const u = (slembi(i, 9) + t * 0.16) % 1, p = stadur(i), w = slembi(i, 10) * 6.283; o.position.set(p[0] + Math.cos(w) * 0.8 * u, p[1] + Math.sin(w) * 0.4 * u - 0.75 * u * u, p[2] + 0.2); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.1 * Math.min(1, u * 8, (1 - u) * 4)) }}><primitive object={bf.raudkorn_ein} attach="geometry" /></Agnir>
    {/* Prostaglandín frá blettunum */}
    <Agnir n={120} litur="#ffb04a" ljos={0.8} r={0.045} f={(i, t, o) => { if (slembi(i, 11) > B.current) return false; const b = BLETTIR[i % BLETTIR.length], u = (slembi(i, 12) + t * 0.13) % 1, w = slembi(i, 13) * 6.283; o.position.set(b[0] + Math.cos(w) * (0.3 + u * 1), b[1] + Math.sin(w) * (0.3 + u * 0.9), 0.6); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 4)) }} />
    <group ref={kula} position={BLADA}><mesh material={blada} raycast={() => null}><sphereGeometry args={[1.12, 64, 44]} /></mesh></group>
    {THRAEDIR.map((x, i) => <mesh key={i} ref={(m) => { th.current[i] = m }} geometry={x.g} material={orvefur} raycast={() => null} />)}
    <Merki position={[0, -0.9, 0.3]} hlid={0} texti="Leg" flokkur="daufur" /><Merki position={[4.1, 1.1, 0.4]} hlid={sima ? 0 : 90} texti="Eggjastokkur" flokkur={sima ? 'daufur' : 'lina daufur'} />
    <Merki position={(s === 1 && stig === 1 ? [2.2, -2.35, 0.6] : [[0, -3.2, 0.3], [5.2, 0.3, 0.4], [2.2, -2.35, 0.6], [2.2, -2.35, 0.6], [-4.35, 1.1, 1.6]][stig]) as P3} hlid={stig === 4 ? 0 : sima ? -60 : 90} texti={a.merki} flokkur={stig === 4 ? 'fremst' : stig || s ? 'lina fremst' : 'lina'} />
    {a.orv > 0.6 && <Merki position={[2.8, -0.9, 0.9]} hlid={sima ? -50 : 110} texti="Örvefur" flokkur="lina" />}
  </group>
}
