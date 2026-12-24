import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { type P2, type P3, Kjarni, Skurdur, lerp, Blodrur } from './sameiginlegt/grunnur'

/** Holur snúningsbolur með þykkan vegg, opinn að framan. Skurðfletirnir fylgja með. */
function skel(pk: P2[], th: number, op: number) {
  const s = new THREE.CatmullRomCurve3(pk.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal').getPoints(90), inn: THREE.Vector2[] = [], ut: THREE.Vector2[] = []
  s.forEach((p, i) => { const a = s[Math.max(0, i - 1)], b = s[Math.min(s.length - 1, i + 1)], l = Math.hypot(b.x - a.x, b.y - a.y) || 1; ut.push(new THREE.Vector2(Math.max(0, p.x), p.y)); inn.push(new THREE.Vector2(Math.max(0, p.x + ((b.y - a.y) / l) * th), p.y - ((b.x - a.x) / l) * th)) })
  const form = [...ut, ...inn.reverse()], g = new THREE.LatheGeometry([...form, form[0]], 110, op, Math.PI * 2 - 2 * op), lok = new THREE.ShapeGeometry(new THREE.Shape(form))
  return { g, lok }
}
const OPID = 1.15
const FYRRI: P2[] = [[0, 0.28], [1.1, 0.3], [1.85, 0.5], [2.3, 1.05], [2.15, 1.75], [1.35, 2.4], [0.72, 2.95], [0.55, 3.7], [0.55, 6]]
const SEINNI: P2[] = [[0.6, -7], [0.6, -4.2], [0.85, -3.5], [1.7, -2.75], [2.5, -2.05], [2.75, -1.35], [2.35, -0.78], [1.3, -0.62], [0, -0.6]]
function Skel({ pk, a, b }: { pk: P2[]; a: string; b: string }) {
  const e = useVef({ a, b, tid: 2.2, hryf: 0.012, gljai: 0.5 }), { g, lok } = useMemo(() => skel(pk, 0.13, OPID), [pk])
  useMemo(() => { e.side = THREE.DoubleSide }, [e])
  return <><mesh geometry={g} material={e} raycast={() => null} />{[OPID, -OPID].map((f) => <mesh key={f} geometry={lok} material={e} rotation={[0, f - Math.PI / 2, 0]} raycast={() => null} />)}</>
}
const VM = { hr: 0.24, kg: [-0.72, 0.72], op: [-1.5, 1.5] }, BL = 34
/** Boð kemur niður, kalsíum hleypir boðefni út og næsta fruma tekur við. Morfín lokar göngunum og heldur seinni frumunni niðri. */
export function Verkjamot({ lyf }: { lyf: boolean }) {
  const g = useNet('mark-morfin'), L = useMjukt(lyf ? 1 : 0, 1.1), ev = useVef({ a: '#5f8fd0', b: '#27406f', tid: 2.4, hryf: 0.03 }), eb = useVef({ a: '#f0b440', b: '#a8681a', tid: 3, hryf: 0.02, gljai: 0.5 }), ek = useVef({ a: '#4fb58a', b: '#1f5e4c', tid: 3, hryf: 0.02 }), en = useVef({ a: '#d58ac0', b: '#6e2f66', tid: 3, hryf: 0.02 }), eh = useVef({ a: '#e08a4a', b: '#9a4a2a', tid: 4, hryf: 0.03 })
  const gong = useRef<(THREE.Group | null)[]>([]), tt = useRef(0)
  const angi = useMemo(() => ([[[2.5, -1.4, -0.3], [4, -1, -0.8], [5.6, -1.5, -1.2], [8, -0.9, -1.6]], [[-2.5, -1.5, -0.3], [-4, -1.9, -0.8], [-5.8, -1.5, -1.2], [-8.5, -2.2, -1.6]], [[2, -2.4, -0.6], [3.6, -3, -1.1], [5.5, -3, -1.6], [8, -3.8, -2]]] as P3[][]).map((k) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(k.map((p) => new THREE.Vector3(...p))), 60, 0.24, 18)), [])
  const ea = useVef({ a: '#8a7ac0', b: '#43366f', tid: 2.2, hryf: 0.02, gljai: 0.4 })
  const w = (t: number) => (t * VM.hr) % 1
  useFrame((_, dt) => { tt.current += Math.min(dt, 0.05); const u = w(tt.current), op = mjuk(0.22, 0.28, u) * (1 - mjuk(0.44, 0.52, u)) * (1 - 0.92 * L.current); gong.current.forEach((o) => { if (o) { o.children[0].position.x = -0.1 - 0.09 * op; o.children[1].position.x = 0.1 + 0.09 * op } }) })
  /** Losnar blaðra i í þessari umferð? */
  const losar = (i: number) => i < 14 && slembi(i, 6) > 0.86 * L.current
  const heim = (i: number): P3 => { if (i < 14) return [-1.35 + (i % 7) * 0.45, 0.78 + Math.floor(i / 7) * 0.36, -0.42 + 0.3 * slembi(i, 2)]; const a = slembi(i, 1) * 6.28, d = Math.sqrt(slembi(i, 3)); return [Math.cos(a) * d * 1.45, 1.75 + Math.sin(a) * d * 0.5, -0.65 + 0.5 * slembi(i, 4)] }
  return <group position={[0.7, 0.1, 0]}>
    <Skel pk={FYRRI} a="#d99a6a" b="#7d4a34" /><Skel pk={SEINNI} a="#8a7ac0" b="#43366f" />
    {angi.map((x, i) => <mesh key={i} geometry={x} material={ea} raycast={() => null} />)}
    <Kjarni p={[-0.5, -2.05, -0.8]} r={0.62} />
    {[[1.25, 1.95, -0.7, 0.9], [0.1, 3.1, -0.15, 0.1]].map(([x, y, z, r], i) => <mesh key={i} position={[x, y, z]} rotation={[0, 0, r]} material={eh} raycast={() => null}><capsuleGeometry args={[0.17, 0.5, 14, 26]} /></mesh>)}
    {/* Kalsíumgöng og viðtakar í himnunum */}
    {VM.kg.map((x, i) => <group key={x} position={[x, 0.36, 0.1]} ref={(o) => { gong.current[i] = o }}>{[-1, 1].map((s) => <mesh key={s} position={[s * 0.1, 0, 0]} material={ek} raycast={() => null}><capsuleGeometry args={[0.095, 0.26, 12, 20]} /></mesh>)}</group>)}
    {VM.op.map((x) => <group key={x}><mesh geometry={g.mark} material={ev} position={[x, 0.46, 0.3]} rotation={[0, 0, Math.PI]} scale={0.2} raycast={() => null} /><Skurdur g={g.mark_flotur} position={[x, 0.46, 0.3]} rotation={[0, 0, Math.PI]} scale={0.2} /><mesh geometry={g.mark} material={ev} position={[x, -0.72, 0.32]} scale={0.2} raycast={() => null} /><Skurdur g={g.mark_flotur} position={[x, -0.72, 0.32]} scale={0.2} /></group>)}
    {[-0.75, 0, 0.75].map((x) => <group key={x} position={[x, -0.66, 0.05]}>{[0, 1, 2, 3].map((k) => <mesh key={k} position={[Math.cos(k * 1.57 + 0.78) * 0.11, 0, Math.sin(k * 1.57 + 0.78) * 0.11]} material={en} raycast={() => null}><capsuleGeometry args={[0.075, 0.26, 10, 16]} /></mesh>)}</group>)}
    {/* Boðið: niður fyrri taugina og svo eftir þeirri seinni */}
    <Agnir n={42} litur="#fff3b0" ljos={1.6} f={(i, t, o) => { const u = w(t), k = u / 0.24; if (k > 1.15) return false; const y = 5.6 - k * 4.2 + (slembi(i, 1) - 0.5) * 0.9; if (y < 1.2) return false; const a = slembi(i, 2) * 6.28, r = (y > 2.9 ? 0.32 : 0.32 + (2.9 - y) * 0.55) * Math.sqrt(slembi(i, 3)); o.position.set(Math.cos(a) * r, y, Math.sin(a) * r * 0.6 + 0.1); o.scale.setScalar(0.6 * (1 - mjuk(0.9, 1.15, k))) }} />
    <Agnir n={42} litur="#fff3b0" ljos={1.6} f={(i, t, o) => { const u = w(t), k = (u - 0.6) / 0.36; if (k < 0 || k > 1 || slembi(Math.floor(t * VM.hr), 5) < L.current * 0.8) return false; const y = -1.1 - k * 4.6 + (slembi(i, 1) - 0.5) * 0.9; const a = slembi(i, 2) * 6.28, r = (y < -3.6 ? 0.34 : 0.34 + (y + 3.6) * 0.5) * Math.sqrt(slembi(i, 3)); o.position.set(Math.cos(a) * r, y, Math.sin(a) * r * 0.6 + 0.1); o.scale.setScalar(0.6 * Math.min(1, k * 8)) }} />
    {/* Kalsíum: bíður úti í taugamótunum og fer inn þegar göngin opnast */}
    <Agnir n={40} litur="#7fe0b0" ljos={0.3} r={0.065} f={(i, t, o) => { const x = VM.kg[i % 2], u = w(t), inn = i < 22 && slembi(i, 7) > L.current * 0.92, k = inn ? mjuk(0.24 + slembi(i, 3) * 0.12, 0.42 + slembi(i, 3) * 0.12, u) : 0, hx = x + (slembi(i, 1) - 0.5) * 3, hy = -0.12 + (slembi(i, 2) - 0.5) * 0.3; o.position.set(k > 0 ? lerp(hx, x, mjuk(0, 0.35, k)) + (slembi(i, 4) - 0.5) * 1.1 * mjuk(0.6, 1, k) : hx + 0.05 * Math.sin(t * 2 + i), lerp(hy, 0.75 + slembi(i, 5) * 0.7, mjuk(0.3, 1, k)), 0.22); o.scale.setScalar((1 - mjuk(0.8, 0.95, u) * (inn ? 1 : 0)) * (inn ? mjuk(0, 0.06, u) : 1)) }} />
    {/* Blöðrur með boðefni */}
    <Blodrur n={BL} e={eb} f={(i, t, o) => { const h = heim(i), u = w(t), k = losar(i) ? mjuk(0.34, 0.46, u) : 0; o.position.set(h[0] + 0.03 * Math.sin(t * 1.4 + i), lerp(h[1], 0.46, k) + 0.03 * Math.cos(t * 1.1 + i), h[2] + k * 0.2); o.scale.setScalar(0.62 * (losar(i) ? Math.max(0.001, 1 - mjuk(0.46, 0.52, u) + mjuk(0.8, 0.98, u)) : 1)) }} />
    {/* Boðefnið í taugamótunum */}
    <Agnir n={14 * 8} litur="#ffd24a" ljos={0.9} r={0.055} f={(i, t, o) => { const b = i >> 3, u = w(t); if (!losar(b) || u < 0.47) return false; const k = (u - 0.47) / 0.4; if (k > 1) return false; const h = heim(b); o.position.set(h[0] + (slembi(i, 1) - 0.5) * (0.2 + k * 1.1), lerp(0.24, -0.42, mjuk(0, 0.45, k)) + 0.05 * Math.sin(t * 5 + i), 0.1 + slembi(i, 2) * 0.35); o.scale.setScalar(Math.min(1, k * 9, (1 - k) * 4)) }} />
    {/* Kalíum út úr seinni frumunni */}
    <Agnir n={36} litur="#b98cff" ljos={0.9} r={0.065} f={(i, t, o) => { const x = VM.op[i % 2] * 1.22, u = (slembi(i) + t * 0.16) % 1, fer = slembi(i, 6) < L.current * 0.9; if (!fer) { o.position.set((slembi(i, 1) - 0.5) * 3.6 + 0.06 * Math.sin(t + i), -1.25 - slembi(i, 2) * 0.9, 0.1 + 0.3 * slembi(i, 3)); return } o.position.set(lerp(x * 0.55 + (slembi(i, 1) - 0.5) * 1.2, x, mjuk(0, 0.5, u)) + Math.sign(x) * mjuk(0.55, 1, u) * 0.9, lerp(-1.7, 0, u), 0.25); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    {/* Morfínið á viðtökunum */}
    <Agnir n={16} litur="#ff7d5c" ljos={0.9} f={(i, t, o) => { if (L.current < 0.03) return false; if (i < 4) { const x = VM.op[i % 2], ofan = i < 2; o.position.set(x, lerp(-0.13, ofan ? 0.36 : -0.62, mjuk(0, 1, L.current)), 0.46); o.rotation.set(0, 0, 0.5 + i); o.scale.setScalar(1.1 * L.current); return } const s = i % 2 ? 1 : -1, u = (slembi(i) + t * 0.07) % 1; o.position.set(s * lerp(6.5, 1.2, u), 0.35 + (slembi(i, 2) - 0.5) * lerp(2, 0.3, u) * 0.9 - 0.45 * u, 0.4); o.rotation.set(0, 0, i + t); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6) * L.current) }}><capsuleGeometry args={[0.075, 0.13, 8, 14]} /></Agnir>
    <Merki position={[0.55, 3.5, 0.2]} hlid={70} texti="Verkjaboð frá meiðslinu" flokkur="lina" /><Merki position={[1.95, 1.7, 0.4]} hlid={60} texti="Taugaendi í mænu" flokkur="lina daufur" /><Merki position={[-1.5, 0.45, 0.3]} hlid={-70} texti={lyf ? 'Morfín á viðtaka' : 'Ópíóíðviðtaki'} flokkur={lyf ? 'lina fremst' : 'lina daufur'} /><Merki position={[2.3, -2.3, 0.4]} hlid={60} texti={lyf ? 'Fá boð til heilans' : 'Boðið fer upp til heilans'} flokkur={lyf ? 'lina fremst' : 'lina'} />
  </group>
}
