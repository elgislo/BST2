/** Líkaminn við borðið, höndin sem hermunin stýrir og glasið. */
import { useEffect, useMemo, useRef, type ReactNode } from 'react'
import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'
import { Fylgja, Likami, VO, deyfa, hreinsaVirkni, sya, virkja } from '../stodkerfi/vodvar/Likami'
import type { Vodvi } from '../stodkerfi/vodvar/likan'
import type { P3 } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { mjuk } from '../svid/Leiksvid'
import { Armur, GLAS_R } from './armur'
import { FYRIR, ferd, lesa, stadur, ytt, type Ferd, type P } from './hermun'

export const UPPHAF: P = [27, -32.5, 34], GLAS: P = [15, -32, 56], BORD = -37.6
/** Það sem senan sýnir. Spjaldið skrifar hingað og senan les í hverjum ramma. t er tíminn frá ákvörðun. */
export const SV = { f: ferd({ heili: 'heill', hradi: 0.5, upphaf: UPPHAF, glas: GLAS }), t: 0, k: 1, gengur: false, /** Slóðin sést eftir fyrstu ferð. */ slod: false, glas: [...GLAS] as P, dreg: false }
export type Atburdur = 'nad' | 'velt' | 'buid'
export function byrja(f: Ferd) { SV.f = f; SV.t = -0.12; SV.gengur = true; SV.slod = true }
/** Virkni svæðis núna: 0 hreyfibörkur, 1 litli heili, 2 djúpkjarnar. */
export const virkni = (j: number) => (SV.gengur ? lesa(SV.f.virkni, SV.t, 3, j) : j === 1 ? (SV.f.heili === 'litli' ? 0 : 0.1) : j === 2 ? 0.12 : SV.f.heili === 'dopamin' ? 0.12 : 0.05)

const FRAM: [Vodvi, number][] = [['axl_fram', 1], ['thri_langi', 0.8], ['thri_ytri', 0.8], ['thri_innri', 0.8], ['sag', 0.7], ['brjost_efri', 0.6]], AFTUR: [Vodvi, number][] = [['axl_aftur', 1], ['breidi', 0.7], ['tvi_langi', 0.8], ['tvi_stutti', 0.8], ['armbeygir', 0.8], ['stori_sival', 0.7]], GRIP: Vodvi[] = ['fing_djupur', 'fing_grunnur', 'thumalbeygir', 'thumalkulan', 'ulr_langi', 'ulr_stutti']
const mark: P3 = [0, 0, 0], st: P = [0, 0, 0]
function Spilari({ onAtburdur }: { onAtburdur: (a: Atburdur, f: Ferd) => void }) {
  const A = useMemo(() => new Armur(), []), sagt = useRef<Ferd | null>(null), bid = useRef(0), k = useRef({ nad: false, buid: false }), kall = useRef(onAtburdur); kall.current = onAtburdur
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), f = SV.f; let t: number
    if (sagt.current !== f) { sagt.current = f; k.current = { nad: false, buid: false } }
    if (SV.gengur) { SV.t += dt * SV.k; t = SV.t
      if (!k.current.nad && (f.nad !== null || f.velt !== null) && t > (f.nad ?? f.velt)!) { k.current.nad = true; kall.current(f.nad !== null ? 'nad' : 'velt', f) }
      if (t > f.lok) { SV.gengur = false; bid.current = 0; k.current.buid = true; kall.current('buid', f) }
    } else { bid.current = (bid.current + dt) % (5 / 4.9); t = -FYRIR + 0.02 + bid.current }
    stadur(f, t, st); for (let i = 0; i < 3; i++) mark[i] = st[i] / 10
    const grip = lesa(f.grip, t); A.leysa(mark, grip, 3); VO.hradi = 45; VO.stada.set(A.a)
    hreinsaVirkni(); const c = lesa(f.kraftur, t), s = t > f.byrjun && t < f.lok ? 1 : 0
    if (s) { if (c > 0.02) for (const [v, m] of FRAM) virkja(v, 0, 's', Math.min(1, c * 1.5) * m); else if (c < -0.02) for (const [v, m] of AFTUR) virkja(v, 0, 'l', Math.min(1, -c * 1.5) * m); if (grip > 1) for (const v of GRIP) virkja(v, 0, 'k', (grip - 1) * 0.8) }
  }, -1)
  return null
}
/** Slóð handarinnar. Jafn langur tími er á milli punkta, svo þeir standa þétt þar sem hún fer hægt. */
function Slod({ litur }: { litur: string }) {
  return <Agnir n={120} litur={litur} ljos={0.7} gegn={0.75} f={(i, _t, o) => { if (!SV.slod) return false; const f = SV.f, t = f.byrjun + i / 40, endi = Math.min(SV.gengur ? SV.t : f.lok, f.nad ?? (f.velt !== null ? f.velt + 1.1 : f.tilbaka)); if (t > endi) return false; stadur(f, t, st); o.position.set(st[0] / 10, st[1] / 10, st[2] / 10) }}><sphereGeometry args={[0.055, 10, 8]} /></Agnir>
}
const glerid = new THREE.MeshPhysicalMaterial({ color: '#dff1ff', roughness: 0.08, transparent: true, opacity: 0.17, side: THREE.DoubleSide, depthWrite: false, clearcoat: 1 }), vatn = new THREE.MeshPhysicalMaterial({ color: '#2f8fe0', emissive: '#1a5fa8', emissiveIntensity: 0.5, roughness: 0.1, transparent: true, opacity: 0.85, depthWrite: false }), tre = new THREE.MeshStandardMaterial({ color: '#7a5236', roughness: 0.72 })
const Glasform = () => <><mesh material={glerid} renderOrder={8} raycast={() => null}><cylinderGeometry args={[GLAS_R[0], GLAS_R[1], 1.12, 36, 1, true]} /></mesh><mesh material={glerid} position={[0, -0.54, 0]} raycast={() => null} renderOrder={7}><cylinderGeometry args={[GLAS_R[1], GLAS_R[1], 0.05, 36]} /></mesh></>
/** Flatt mark á borðinu. Höndin má lenda hvar sem er í kringum það án þess að rekast á neitt. */
export const Skotmark = ({ x, daufur, children }: { x: number; daufur?: boolean; children?: ReactNode }) => <group position={[x / 10, BORD / 10 + 0.015, GLAS[2] / 10]}>{[[0.62, daufur ? '#5f8fb5' : '#e8483f'], [0.42, daufur ? '#22303f' : '#fdeee9'], [0.2, daufur ? '#5f8fb5' : '#e8483f']].map(([r, c], i) => <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[0, i * 0.008, 0]} raycast={() => null} renderOrder={i}><circleGeometry args={[r as number, 48]} /><meshStandardMaterial color={c as string} roughness={0.6} transparent={daufur} opacity={daufur ? 0.75 : 1} /></mesh>)}{children}</group>
const geisli = new THREE.Vector3(), flotur = new THREE.Plane(), inv = new THREE.Matrix4(), ray = new THREE.Ray(), as = new THREE.Vector3(), ku = new THREE.Quaternion()
function Glas({ onFaera }: { onFaera?: () => void }) {
  const r = useRef<THREE.Group>(null), v = useRef<THREE.Group>(null), pollur = useRef<THREE.Mesh>(null), inni = useRef<THREE.Group>(null), { controls } = useThree(), smellt = useRef(false), hl = useRef(0), lok = useRef<[number, number] | null>(null)
  useFrame(() => {
    const g = r.current; if (!g || !v.current || !pollur.current || !inni.current) return
    const f = SV.f, t = SV.t, nu = SV.gengur && !SV.dreg, held = nu && f.nad !== null && t >= f.nad && t < f.tilbaka
    g.position.set(SV.glas[0] / 10, SV.glas[1] / 10, SV.glas[2] / 10)
    if (nu) stadur(f, t, st)
    if (held) { hl.current *= 1 - mjuk(0, 0.12, t - f.nad!); g.position.set((st[0] + hl.current) / 10, Math.max(SV.glas[1], st[1]) / 10, st[2] / 10); lok.current = [g.position.x, g.position.z] }
    else if (nu && f.nad !== null && t >= f.tilbaka) { if (lok.current) { g.position.x = lok.current[0]; g.position.z = lok.current[1] } }
    else if (nu && f.gripa && (f.velt === null || t < f.velt)) { const y = ytt(f, st); g.position.x += y[0] / 10; g.position.z += y[1] / 10; hl.current = SV.glas[0] + y[0] - st[0] }
    const dv = nu && f.velt !== null ? t - f.velt : -1, k = dv > 0 ? mjuk(0, 0.34, dv) * (1 - mjuk(f.lok - f.velt! - 0.4, f.lok - f.velt!, dv)) : 0, ex = f.glas[0] - f.upphaf[0] - 16, ez = f.glas[2] - f.upphaf[2], L = Math.hypot(ex, ez)
    as.set(ez / L, 0, -ex / L); ku.setFromAxisAngle(as, k * 1.5); v.current.quaternion.copy(ku); v.current.position.set((ex / L) * k * 1.15, -0.56 + k * 0.3, (ez / L) * k * 1.15); inni.current.visible = k < 0.6
    pollur.current.visible = k > 0.05; pollur.current.position.set((ex / L) * 2.1, -0.545, (ez / L) * 2.1); pollur.current.scale.setScalar(mjuk(0.15, 1.1, dv) * k)
  })
  const a = onFaera && {
    onPointerDown: (e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); smellt.current = true; SV.dreg = true; SV.gengur = false; if (controls) (controls as unknown as { enabled: boolean }).enabled = false; (e.target as Element).setPointerCapture(e.pointerId) },
    onPointerMove: (e: ThreeEvent<PointerEvent>) => { if (!smellt.current || !r.current) return; inv.copy(r.current.parent!.matrixWorld).invert(); ray.copy(e.ray).applyMatrix4(inv); flotur.set(as.set(0, 1, 0), -GLAS[1] / 10); if (ray.intersectPlane(flotur, geisli)) SV.glas = [Math.max(4, Math.min(33, geisli.x * 10)), GLAS[1], Math.max(48, Math.min(61, geisli.z * 10))] },
    onPointerUp: (e: ThreeEvent<PointerEvent>) => { if (!smellt.current) return; smellt.current = false; SV.dreg = false; if (controls) (controls as unknown as { enabled: boolean }).enabled = true; (e.target as Element).releasePointerCapture(e.pointerId); onFaera() },
    onPointerOver: () => { document.body.style.cursor = 'grab' }, onPointerOut: () => { document.body.style.cursor = '' },
  }
  return <group ref={r}><group ref={v} position={[0, -0.56, 0]}><group position={[0, 0.56, 0]}><Glasform /><group ref={inni}><mesh material={vatn} position={[0, -0.12, 0]} raycast={() => null} renderOrder={7}><cylinderGeometry args={[0.345, 0.305, 0.78, 36]} /></mesh></group></group></group>
    <mesh ref={pollur} rotation={[-Math.PI / 2, 0, 0]} material={vatn} raycast={() => null} renderOrder={2}><circleGeometry args={[0.95, 40]} /></mesh>
    {a && <mesh {...a}><cylinderGeometry args={[0.75, 0.75, 1.6, 12]} /><meshBasicMaterial transparent opacity={0} depthWrite={false} /></mesh>}</group>
}
const Bord = () => <group position={[0.6, BORD / 10, 5.3]}><mesh material={tre} position={[0, -0.13, 0]} raycast={() => null}><boxGeometry args={[8.4, 0.26, 5.6]} /></mesh>{[-3.8, 3.8].map((x) => <mesh key={x} material={tre} position={[x, -3.6, 2.4]} raycast={() => null}><boxGeometry args={[0.3, 6.8, 0.3]} /></mesh>)}</group>
const Stoll = () => <group><mesh material={tre} position={[0, -6.85, 0.6]} raycast={() => null}><boxGeometry args={[4.2, 0.3, 4]} /></mesh></group>
/** Gleraugu með fleygum sem hliðra öllu sem sést. */
const Gleraugu = () => <Fylgja lidur={2} p={[0, 5.2, 1.72]}><group>{[-0.33, 0.33].map((x) => <group key={x} position={[x, 0, 0]}><mesh raycast={() => null}><torusGeometry args={[0.27, 0.045, 12, 40]} /><meshStandardMaterial color="#22252e" roughness={0.4} /></mesh><mesh raycast={() => null} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.25, 0.25, 0.06, 32]} /><meshPhysicalMaterial color="#7fc4ff" transparent opacity={0.45} roughness={0.05} clearcoat={1} /></mesh></group>)}<mesh raycast={() => null}><boxGeometry args={[0.14, 0.05, 0.05]} /><meshStandardMaterial color="#22252e" /></mesh></group></Fylgja>

export function Teygjan({ litur, onAtburdur, onFaera, gleraugu, mark, children }: { litur: string; onAtburdur: (a: Atburdur, f: Ferd) => void; onFaera?: () => void; gleraugu?: boolean; /** Mark á borði í stað glass. */ mark?: boolean; children?: ReactNode }) {
  useEffect(() => { VO.valinn = -1; VO.fest = null; VO.anda = 0; VO.smella = null; sya(() => 1); deyfa(() => 0); return () => { hreinsaVirkni(); SV.gengur = false; document.body.style.cursor = '' } }, [])
  return <><Spilari onAtburdur={onAtburdur} /><Likami><Bord /><Stoll />{mark ? <Skotmark x={GLAS[0]} /> : <Glas onFaera={onFaera} />}<Slod litur={litur} />{gleraugu && <Gleraugu />}{children}</Likami></>
}
