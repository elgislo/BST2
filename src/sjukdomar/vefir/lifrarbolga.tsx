import { useMemo } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'

/** bl: veirur í blóðinu. sy: hlutfall sýktra lifrarfrumna. tf: T-drápsfrumur. de: deyjandi frumur. gu: gula í blóðinu. or: örvefur. mo: mótefni. */
const STIG = [
  { bl: 0, sy: 0, tf: 0.06, de: 0, gu: 0.06, or: 0, mo: 0, merki: 'Heilbrigð lifrarfruma' },
  { bl: 1, sy: 0.6, tf: 0.08, de: 0, gu: 0.06, or: 0, mo: 0, merki: 'Veiran fjölgar sér' },
  { bl: 0.5, sy: 0.75, tf: 1, de: 0.4, gu: 1, or: 0.05, mo: 0, merki: 'T-drápsfruma ræðst á' },
  { bl: 0.6, sy: 0.6, tf: 0.6, de: 0.2, gu: 0.1, or: 0.55, mo: 0, merki: 'Bólgan heldur áfram' },
  { bl: 0.6, sy: 0.5, tf: 0.5, de: 0.34, gu: 0.6, or: 1, mo: 0, merki: 'Örvefur þrengir að' },
  { bl: 0, sy: 0, tf: 0.1, de: 0, gu: 0.06, or: 0.35, mo: 0, merki: 'Veiran er horfin' },
  { bl: 1, sy: 0, tf: 0.06, de: 0, gu: 0.06, or: 0, mo: 1, merki: 'Mótefni á veirunni' },
  { bl: 0.12, sy: 0.18, tf: 0.15, de: 0, gu: 0.06, or: 0.4, mo: 0, merki: 'Veiran er bæld' },
]
/** Lifrarfrumur beggja vegna við sínusinn. Önnur röðin efst snýr öfugt. */
const FR: { x: number; y: number; s: boolean; a: number; b: number }[] = [-5.25, -3.15, -1.05, 1.05, 3.15, 5.25].flatMap((x, i) => ([[2.64, false], [4.66, true], [-2.64, true]] as [number, boolean][]).map(([y, s], j) => ({ x, y, s, a: slembi(i * 3 + j, 71), b: slembi(i * 3 + j, 72) })))
/** Fruman fyrir miðju sýkist fyrst og verður fyrir fyrstu árásinni. */
FR[9].a = 0.02; FR[9].b = 0.02; FR[8].a = 0.2; FR[11].a = 0.3; FR[11].b = 0.25
const N = FR.length
export function Lifrarveira({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 2 : stig], sima = useThree((q) => q.size.width < q.size.height), g = useNet('lifrarfrumur'), bf = useNet('blodfrumur'), BL = useMjukt(a.bl, 0.9), SY = useMjukt(a.sy, 0.6), TF = useMjukt(a.tf, 0.55), DE = useMjukt(a.de, 0.5), GU = useMjukt(a.gu, 0.6), OR = useMjukt(a.or, 0.5), MO = useMjukt(a.mo, 0.9)
  const hepat = useVef({ a: '#e6cdc0', b: '#94604c', tid: 1.6, hryf: 0.03, tvihlida: true }), thel = useVef({ a: '#ef9a92', b: '#c2584f', tid: 2.2, hryf: 0.02, tvihlida: true }), tf = useVef({ a: '#a88af0', b: '#5a3aa4', tid: 5, hryf: 0.05, gljai: 0.5 })
  const M = useMemo(() => ({
    rk: new THREE.MeshPhysicalMaterial({ color: '#d0282e', roughness: 0.4, clearcoat: 0.4 }), veira: new THREE.MeshPhysicalMaterial({ color: '#ffb62e', emissive: '#a85a00', emissiveIntensity: 0.55, roughness: 0.4, clearcoat: 0.5 }), motefni: new THREE.MeshPhysicalMaterial({ color: '#8fd8ff', emissive: '#2a7ab8', emissiveIntensity: 0.6, roughness: 0.35, clearcoat: 0.6 }), ito: new THREE.MeshPhysicalMaterial({ color: '#7cc7b4', roughness: 0.5, clearcoat: 0.4 }),
    v: mergeGeometries([new THREE.IcosahedronGeometry(0.78, 2), ...ODDAR.map((p) => new THREE.IcosahedronGeometry(0.2, 1).translate(p[0], p[1], p[2]))])!,
    y: mergeGeometries([new THREE.CapsuleGeometry(0.045, 0.24, 4, 8).translate(0, 0.2, 0), new THREE.CapsuleGeometry(0.04, 0.2, 4, 8).rotateZ(0.7).translate(0.1, -0.02, 0), new THREE.CapsuleGeometry(0.04, 0.2, 4, 8).rotateZ(-0.7).translate(-0.1, -0.02, 0)])!,
    heil: new THREE.Color('#cc7058'), syktur: new THREE.Color('#d8984a'), daudur: new THREE.Color('#a01c1c'),
  }), [])
  const syking = (i: number) => mjuk(FR[i].a - 0.05, FR[i].a + 0.06, SY.current)
  /** Deyjandi fruma skreppur saman og leysist upp og ný fruma vex í skarðið. */
  const daudi = (i: number, t: number) => { const k = mjuk(FR[i].b - 0.05, FR[i].b + 0.06, DE.current); if (k < 0.02) return 0; const u = (t / 13 + (i === 9 ? 0.2 : FR[i].b * 2.3)) % 1; return k * (mjuk(0.16, 0.42, u) - mjuk(0.72, 0.98, u)) }
  const stada = (i: number, o: THREE.Object3D, t: number) => { const d = daudi(i, t), ut = 1 - 0.1 * OR.current; o.position.set(FR[i].x, FR[i].y + Math.sign(FR[i].y) * 0.12 * OR.current, 0); o.scale.setScalar(ut * (1 + 0.05 * syking(i) * (1 - d) - 0.55 * d)) }
  return <group position={sima ? [0.3, 0.75, 0] : [0.75, 0, 0]} rotation={[0.04, -0.09, 0]} scale={sima ? 0.4 : 0.76}>
    <Eintok n={N} geo={g.hepat} efni={hepat} lita={(i, c) => { const d = LAST.d[i]; c.copy(M.heil).lerp(M.syktur, 0.55 * syking(i)).lerp(M.daudur, d) }} f={(i, o, t) => { stada(i, o, t); LAST.d[i] = daudi(i, t); o.rotation.z = FR[i].s ? Math.PI : 0 }} />
    <Agnir n={N} litur="#7a4fa8" ljos={0.15} f={(i, t, o) => { stada(i, o, t); o.position.z = -0.2; o.position.x += 0.2 * (slembi(i, 1) - 0.5); o.scale.multiplyScalar(0.4 * (1 - 0.35 * daudi(i, t))) }}><sphereGeometry args={[1, 28, 20]} /></Agnir>
    <Agnir n={N * 8} litur="#e8843c" ljos={0.12} f={(i, t, o) => { const k = Math.floor(i / 8), w = (i % 8) * 0.785 + slembi(i, 3) * 0.4, r = 0.62 + 0.14 * slembi(i, 4), d = daudi(k, t); if (d > 0.7) return false; const m = 1 - 0.55 * d; o.position.set(FR[k].x + Math.cos(w) * r * m, FR[k].y + Math.sin(w) * r * 0.92 * m, -0.15 - 0.4 * slembi(i, 5)); o.rotation.set(0, slembi(i, 7), w + slembi(i, 6) * 2); o.scale.setScalar(m) }}><capsuleGeometry args={[0.065, 0.16, 6, 12]} /></Agnir>
    <mesh geometry={g.thel} material={thel} raycast={() => null} />
    {/* Brot úr frumum sem deyja */}
    <Agnir n={N * 7} litur="#c83a34" ljos={0.2} f={(i, t, o) => { const k = Math.floor(i / 7), d = daudi(k, t); if (d < 0.35) return false; const w = i * 0.9 + 0.1 * t, r = lerp(0.4, 1, d) * (0.6 + 0.4 * slembi(i, 8)); o.position.set(FR[k].x + Math.cos(w) * r, FR[k].y + Math.sin(w) * r * 0.9, 0.35); o.scale.setScalar(mjuk(0.35, 0.7, d) * (0.5 + 0.8 * slembi(i, 9))) }}><icosahedronGeometry args={[0.13, 3]} /></Agnir>
    {/* Blóð í sínusnum */}
    <Eintok n={13} geo={bf.raudkorn} efni={M.rk} f={(i, o, t) => { const u = (slembi(i, 10) + t * 0.05) % 1; o.position.set(lerp(-7, 7, u), 0.3 * (slembi(i, 11) - 0.5) + 0.2 + 0.06 * Math.sin(t + i), -0.35 + 0.35 * slembi(i, 12)); o.rotation.set(0.6 + t * 0.4 + i, i * 2, t * 0.3); o.scale.setScalar(0.4 * Math.min(1, u * 9, (1 - u) * 9)) }} />
    <Agnir n={150} litur="#ffd21e" ljos={0.9} r={0.055} f={(i, t, o) => { if (slembi(i, 13) > GU.current) return false; const u = (slembi(i, 14) + t * 0.05) % 1; o.position.set(lerp(-6.8, 6.8, u), 1.5 * (slembi(i, 15) - 0.5) + 0.05 * Math.sin(t * 2 + i), 0.1 + 0.5 * slembi(i, 16)); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }} />
    {/* Veirur í blóðinu og inni í sýktum frumum. Mótefni setjast á þær. */}
    <Eintok n={26} geo={M.v} efni={M.veira} f={(i, o, t) => { if (slembi(i, 17) > BL.current) return false; veirustadur(i, t, MO.current, SY.current, o.position); o.rotation.set(t * 0.4 + i, i, 0); o.scale.setScalar(0.15 * LAST.k) }} />
    <Eintok n={26 * 4} geo={M.y} efni={M.motefni} f={(i, o, t) => { const k = Math.floor(i / 4); if (slembi(k, 17) > BL.current || MO.current < 0.05) return false; veirustadur(k, t, MO.current, SY.current, o.position); const w = (i % 4) * 1.571 + 0.3 * Math.sin(t + k), r = lerp(1.1, 0.27, mjuk(0, 1, MO.current)); o.position.x += Math.cos(w) * r; o.position.y += Math.sin(w) * r; o.position.z += 0.05; o.rotation.z = w - Math.PI / 2; o.scale.setScalar(0.62 * MO.current * LAST.k) }} />
    <Eintok n={N * 13} geo={M.v} efni={M.veira} f={(i, o, t) => { const k = Math.floor(i / 13), q = syking(k), d = daudi(k, t); if (q < 0.05 || slembi(i, 18) > q || d > 0.6) return false; const w = slembi(i, 19) * 6.283, r = 0.25 + 0.6 * Math.sqrt(slembi(i, 20)); o.position.set(FR[k].x + Math.cos(w) * r + 0.03 * Math.sin(t * 1.3 + i), FR[k].y + Math.sin(w) * r * 0.9 + 0.03 * Math.cos(t + i), 0.12 + 0.2 * slembi(i, 21)); o.rotation.set(i, t * 0.3 + i, 0); o.scale.setScalar(0.085 * q * (1 - d)) }} />
    {/* T-drápsfrumur fara úr blóðinu að sýktum frumum */}
    <Eintok n={30} geo={bf.eitilfruma} efni={tf} f={(i, o, t) => { const m = slembi(i, 22); if (m > TF.current) return false; const k = i % 3 === 0 && i < 9 ? 9 : NAEST[i % NAEST.length], f = FR[k], q = mjuk(m - 0.02, m + 0.35, TF.current), hl = Math.sign(f.y), w = (slembi(i, 23) - 0.5) * 1.9, x = f.x + w, y = f.y > 4 ? hl * (3.6 + 0.2 * slembi(i, 24)) : hl * (1.62 + 0.32 * slembi(i, 24)); o.position.set(lerp(x - 2.4, x, q) + 0.04 * Math.sin(t + i), lerp(0, y, q) + 0.04 * Math.cos(t * 1.2 + i), 0.5 + 0.2 * slembi(i, 25)); o.rotation.set(t * 0.1 + i, i, 0); o.scale.setScalar(0.42 * mjuk(0, 0.12, TF.current - m + 0.06)) }} />
    {/* Drápsefnin sem þær losa */}
    <Agnir n={70} litur="#ff5a8a" ljos={1.1} r={0.045} f={(i, t, o) => { if (slembi(i, 26) > (TF.current - 0.25) * 1.2) return false; const k = i % 2 ? 9 : NAEST[i % NAEST.length], f = FR[k], u = (slembi(i, 27) + t * 0.35) % 1, hl = Math.sign(f.y); if (f.y > 4) return false; o.position.set(f.x + (slembi(i, 28) - 0.5) * 1.5, hl * lerp(1.75, 2.8, u), 0.55); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 4)) }} />
    {/* Kollagenþræðir */}
    <Agnir n={330} litur="#cfc4e4" ljos={0.03} f={(i, _t, o) => { const k = mjuk(slembi(i, 29) * 0.82, slembi(i, 29) * 0.82 + 0.18, OR.current); if (k < 0.03) return false; const h = i % 4, u = slembi(i, 30), y = h === 0 ? -1.5 : h === 1 ? 1.5 : h === 2 ? 3.64 : 0, b = (slembi(i, 31) - 0.5) * 0.42; if (h === 3) { const j = Math.floor(slembi(i, 32) * 7), x = -6.3 + j * 2.1, nidri = i % 3 === 0; o.position.set(x + b * 0.7, nidri ? lerp(-3.7, -1.6, u) : lerp(1.6, 5.6, u), 0.42 + 0.25 * slembi(i, 33)); o.rotation.set(0, 0, (slembi(i, 34) - 0.5) * 0.45) } else { o.position.set(lerp(-6.4, 6.4, u), y + b, 0.42 + 0.25 * slembi(i, 33)); o.rotation.set(0, 0, Math.PI / 2 + (slembi(i, 34) - 0.5) * 0.4) } o.scale.set(k, k, k) }}><capsuleGeometry args={[0.032, 0.95, 6, 10]} /></Agnir>
    <mesh geometry={g.ito} material={M.ito} position={[-2.1, 0, 0.12]} raycast={() => null} />
    <Merki position={a.mo ? [-1.6, 0.75, 0.9] : a.or > 0.9 ? [2.1, 3.64, 0.9] : [1.05, 2.75, 0.8]} hlid={sima ? 0 : a.mo ? -60 : 70} texti={a.merki} flokkur={`${sima ? '' : 'lina '}${stig || s ? 'fremst' : ''}`} />
    {a.gu > 0.5 && <Merki position={[-3.4, 0.05, 0.9]} hlid={0} texti="Gallrauði safnast í blóðið" flokkur="" />}{a.gu < 0.5 && !a.mo && <Merki position={[-3.9, 0.05, 0.9]} hlid={0} texti={a.bl > 0.5 ? 'Veirur í blóði' : 'Blóð'} flokkur={a.bl > 0.5 ? '' : 'daufur'} />}
    {a.or > 0.3 && a.or < 0.9 && <Merki position={[-3.15, 1.5, 0.9]} hlid={0} texti="Örvefur" flokkur="" />}{!stig && !s && !sima && <Merki position={[-2.1, 1.45, 0.6]} hlid={-60} texti="Stjarnfruma" flokkur="lina daufur" />}
  </group>
}
/** Hnúðar á yfirborði veirunnar. */
const ODDAR = (() => { const f = 0.5257, h = 0.8507; return [[-f, h, 0], [f, h, 0], [-f, -h, 0], [f, -h, 0], [0, -f, h], [0, f, h], [0, -f, -h], [0, f, -h], [h, 0, -f], [h, 0, f], [-h, 0, -f], [-h, 0, f]].map((p) => p.map((x) => x * 0.86)) })()
/** Sýktar frumur sem T-frumurnar sækja í. */
const NAEST = [9, 8, 11, 12, 6, 5, 14, 3], LAST = { d: new Array(N).fill(0) as number[], k: 1 }
/** Veira berst með blóðinu og sum fer inn í næstu lifrarfrumu nema mótefni sitji á henni. */
function veirustadur(i: number, t: number, mo: number, sy: number, p: THREE.Vector3) {
  const u = (slembi(i, 40) + t * 0.055) % 1, x = lerp(-6.8, 6.8, u), inn = slembi(i, 41) < 0.55 * (1 - mo) * Math.min(1, sy * 2) ? mjuk(0.45, 0.75, u) : 0, hl = slembi(i, 42) > 0.5 ? 1 : -1
  p.set(x, lerp(1.1 * (slembi(i, 43) - 0.5) + 0.08 * Math.sin(t * 1.5 + i), hl * 2.5, inn), 0.45 + 0.2 * slembi(i, 44)); LAST.k = Math.min(1, u * 9, (1 - u) * 9) * (1 - mjuk(0.8, 1, inn))
}
