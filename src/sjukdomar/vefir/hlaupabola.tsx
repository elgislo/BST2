import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { gull, useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Jardlag } from './sameiginlegt/jardlag'

/** bo: hvar hver bóla er stödd. 1 blettur, 2 hnökri, 3 tær blaðra, 4 graftarblaðra, 5 hrúður, 6 gróin. bl: T-frumur með veiru í blóðinu. ut: T-frumur á leið í húð. dv: veira í dvala í taug. vo: ónæmisminni. ly: veirulyf. */
const STIG = [
  { bo: [0, 0, 0, 0, 0], bl: 0, ut: 0, ta: 0, dv: 0, vo: 0, ly: 0, merki: 'Heil húð' },
  { bo: [0, 0, 0, 0, 0], bl: 1, ut: 0.15, ta: 0, dv: 0, vo: 0, ly: 0, merki: 'T-frumur bera veiruna með blóðinu' },
  { bo: [2, 1.2, 1, 0.4, 0], bl: 1, ut: 1, ta: 0, dv: 0, vo: 0, ly: 0, merki: 'Veiran er komin í húðina' },
  { bo: [5, 4, 3, 2, 1], bl: 0.7, ut: 0.8, ta: 0.5, dv: 0.4, vo: 0.1, ly: 0, merki: 'Öll stig í einu' },
  { bo: [6, 5.6, 5.2, 5, 5], bl: 0, ut: 0, ta: 0.35, dv: 1, vo: 1, ly: 0, merki: 'Hrúðrið dettur af' },
  { bo: [5, 5, 3.6, 0.5, 0], bl: 0.2, ut: 0.2, ta: 0.15, dv: 0.4, vo: 0.3, ly: 1, merki: 'Færri nýjar bólur' },
  { bo: [0, 0, 0.35, 0, 0], bl: 0, ut: 0, ta: 0, dv: 0, vo: 1.4, ly: 0, merki: 'Minnisfrumur þekkja veiruna' },
]
const BX = [-3.05, -1.45, 0.2, 1.85, 3.4], BR = [0.52, 0.6, 0.66, 0.55, 0.5], Y = 0.55, EP = 0.34, AED = -0.72, HNOD: [number, number] = [-0.35, -2.15]
const lyklar = (f: number, k: number[]) => { const i = Math.max(0, Math.min(k.length - 2, Math.floor(f))); return lerp(k[i], k[i + 1], Math.min(1, Math.max(0, f - i))) }
const haed = (f: number) => lyklar(f, [0, 0.03, 0.17, 0.46, 0.42, 0.09, 0]), rodi = (f: number) => lyklar(f, [0, 0.9, 1, 1, 1, 0.55, 0.12]), vokvi = (f: number) => lyklar(f, [0, 0, 0.12, 1, 0.95, 0, 0]), hrudur = (f: number) => lyklar(f, [0, 0, 0, 0, 0.12, 1, 0])
const TAUG = BX.map((x, i) => new THREE.CatmullRomCurve3([[HNOD[0], HNOD[1] + 0.25, 0.05], [HNOD[0] + (i - 2) * 0.05, -1.55, 0.08], [lerp(HNOD[0], x, 0.55), -1.2 + 0.03 * Math.abs(i - 2), 0.09], [x + 0.28, -0.95, 0.1], [x + 0.3, -0.35, 0.1], [x + 0.22, Y - EP + 0.03, 0.08]].map((p) => new THREE.Vector3(...(p as [number, number, number]))), false, 'centripetal'))
export function Hlaupabolan({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), sj = useNet('sjuk'), bf = useNet('blodfrumur')
  const BL = useMjukt(a.bl, 0.7), UT = useMjukt(a.ut, a.ut < 0.1 ? 2 : 0.7), TA = useMjukt(a.ta, 0.7), DV = useMjukt(a.dv, 0.5), VO = useMjukt(a.vo, 0.7), LY = useMjukt(a.ly, 1), B = useRef([...a.bo])
  const horn = useVef({ a: '#c8a486', b: '#8c6a4e', tid: 6, hryf: 0.03, gljai: 0.25, tvihlida: true }), yf = useVef({ a: '#d08c74', b: '#a05a48', tid: 3, hryf: 0.012, gljai: 0.35, tvihlida: true }), le = useVef({ a: '#a8605c', b: '#6c343c', tid: 2, hryf: 0.03, gljai: 0.2, tvihlida: true }), hrud = useVef({ a: '#7a4022', b: '#3c1c0c', tid: 4, hryf: 0.09, gljai: 0.3 }), aed = useVef({ a: '#b83840', b: '#7a1c28', tid: 3, hryf: 0.01, gljai: 0.6 }), t4 = useVef({ a: '#5a8ae0', b: '#2e4c9a', tid: 5, hryf: 0.04, gljai: 0.4 }), taug = useVef({ a: '#d0aa50', b: '#94702a', tid: 4, hryf: 0.01, gljai: 0.4 })
  const e = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.35, clearcoat: 0.6, envMapIntensity: 0.4, ...x }); return { fruma: m('#e0a088'), kj: m('#6a3a8a'), veira: m('#f08030', { emissive: '#6a2606', emissiveIntensity: 0.4 }), risi: m('#c88ac0', { transparent: true, opacity: 0.75 }), raud: m('#e05048'), roda: m('#c02c34', { transparent: true, opacity: 0.55, depthWrite: false }), himna: m('#d8706a', { transparent: true, opacity: 0.32, depthWrite: false }), dna: m('#f0a040', { emissive: '#8a4a10', emissiveIntensity: 0.5 }), moti: m('#58c890'), hol: BX.map(() => m('#c8b478', { transparent: true, opacity: 0.8, roughness: 0.12, clearcoat: 1 })) } }, [])
  const G = useMemo(() => { const arm = (h: number) => new THREE.CapsuleGeometry(0.17, 0.7, 5, 10).translate(0, 0.45, 0).rotateZ(h); return { kula: new THREE.SphereGeometry(1, 28, 20), veira: mergeGeometries([new THREE.SphereGeometry(0.82, 14, 10), ...gull(20).map((v) => new THREE.SphereGeometry(0.2, 7, 5).translate(v.x * 0.92, v.y * 0.92, v.z * 0.92))]), hrud: (() => { const k = new THREE.IcosahedronGeometry(1, 10), p = k.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const f = 1 + 0.12 * Math.sin(v.x * 7 + v.z * 5) * Math.sin(v.z * 8) + 0.06 * Math.sin(v.x * 17 + v.y * 9); p.setXYZ(i, v.x * f, v.y * f, v.z * f) } k.computeVertexNormals(); return k })(), moti: mergeGeometries([arm(0.75), arm(-0.75), arm(Math.PI)]), taug: TAUG.map((c) => new THREE.TubeGeometry(c, 90, 0.035, 12)), hringur: new THREE.TorusGeometry(0.1, 0.018, 10, 40) } }, [])
  const hol = useRef<(THREE.Mesh | null)[]>([]), hr = useRef<(THREE.Mesh | null)[]>([]), rk = useRef<(THREE.Mesh | null)[]>([]), v = useMemo(() => new THREE.Vector3(), []), LIT = useMemo(() => ({ taer: new THREE.Color('#c0b088'), gruggug: new THREE.Color('#b89a34') }), [])
  const topp = (x: number, z: number) => { let y = Y + 0.016 * Math.sin(x * 4 + z * 3) + 0.012 * Math.sin(x * 11 - z * 6); for (let i = 0; i < 5; i++) { const d = Math.hypot(x - BX[i], z) / BR[i]; if (d < 1) { const f = B.current[i], q = 1 - d * d; y += haed(f) * (f > 2.4 && f < 4.6 ? Math.sqrt(q) * 0.6 + q * 0.4 : q) } } return y }
  const l = () => B.current.reduce((x, f, i) => x + haed(f) * (1.3 + i * 0.37) + f * 0.013 * (i + 1), 0) * 6
  useFrame(({ clock }, dt) => {
    const k = Math.min(1, Math.min(dt, 0.05) * 0.85), t = clock.elapsedTime
    for (let i = 0; i < 5; i++) {
      const m = a.bo[i], nu = B.current[i]; B.current[i] = m < nu - 0.6 ? nu + (m - nu) * Math.min(1, k * 3) : nu + Math.sign(m - nu) * Math.min(Math.abs(m - nu), k * (0.5 + 1.2 * Math.abs(m - nu)))
      const f = B.current[i], w = vokvi(f), h = hrudur(f), r = rodi(f), o = hol.current[i], c = hr.current[i], d = rk.current[i]
      if (o) { o.visible = w > 0.03; o.position.set(BX[i], Y - 0.02 + haed(f) * 0.38, 0); o.scale.set(BR[i] * 0.74 * w, Math.max(0.01, (0.1 + haed(f) * 0.44) * w), 0.08); e.hol[i].color.copy(LIT.taer).lerp(LIT.gruggug, mjuk(3.1, 4, f)) }
      if (c) { c.visible = h > 0.03; c.position.set(BX[i], topp(BX[i], -0.15) + 0.03, -0.12); c.scale.set(BR[i] * 0.72 * h, 0.12 * h, 0.34 * h) }
      if (d) { d.visible = r > 0.03; d.position.set(BX[i], Y - EP - 0.12, 0.012); d.scale.set(BR[i] * 1.12 * r * (1 + 0.03 * Math.sin(t * 2 + i)), 0.3 * r, 0.02) }
    }
  })
  const virk = stig || s, fasi = (i: number) => B.current[i]
  return <group position={sima ? [-0.12, 1.05, 0] : [0.95, 0.45, 0]} rotation={[0.13, -0.08, 0]} scale={sima ? 0.52 : 1.06}>
    <Jardlag x0={-4} x1={4.3} topp={(x, z) => topp(x, z) + 0.055} botn={(x) => topp(x, 0) - 0.004} n={230} m={26} dypt={2.3} efni={horn} lykill={l} />
    <Jardlag x0={-4} x1={4.3} topp={topp} botn={(x) => Y - EP - 0.05 * Math.sin(x * 9)} n={230} m={26} dypt={2.3} efni={yf} lykill={l} />
    <Jardlag x0={-4} x1={4.3} topp={(x) => Y - EP - 0.05 * Math.sin(x * 9) - 0.004} botn={() => -1.12} n={230} dypt={2.3} efni={le} lykill={() => 1} />
    {BX.map((_, i) => <group key={i}><mesh ref={(m) => { hol.current[i] = m }} geometry={G.kula} material={e.hol[i]} raycast={() => null} /><mesh ref={(m) => { hr.current[i] = m }} geometry={G.hrud} material={hrud} raycast={() => null} /><mesh ref={(m) => { rk.current[i] = m }} geometry={G.kula} material={e.roda} raycast={() => null} /></group>)}
    {/* Frumur yfirhúðarinnar og sýktar risafrumur með mörgum kjörnum við bólurnar */}
    <Eintok n={150} geo={G.kula} efni={e.kj} f={(i, o) => { const x = -3.9 + 8.1 * ((i + 0.5) / 150), r = i % 3, y = Y - EP + 0.07 + r * 0.09; for (let j = 0; j < 5; j++) if (Math.abs(x - BX[j]) < BR[j] * 0.74 && vokvi(fasi(j)) > 0.3 && r > 0) return false; o.position.set(x, y, 0.01); o.scale.set(0.03, 0.022, 0.012) }} />
    <Eintok n={15} geo={G.kula} efni={e.risi} f={(i, o, t) => { const j = i % 5, k = vokvi(fasi(j)); if (k < 0.3) return false; const h = Math.floor(i / 5) - 1; o.position.set(BX[j] + h * BR[j] * 0.36 + 0.01 * Math.sin(t + i), Y - 0.02 + (h ? 0 : 0.05), 0.09); o.scale.set(0.115 * k, 0.075 * k, 0.04) }} />
    <Eintok n={60} geo={G.kula} efni={e.kj} f={(i, o, t) => { const j = i % 5, m = Math.floor(i / 5) % 3, q = Math.floor(i / 15), k = vokvi(fasi(j)); if (k < 0.3) return false; const h = m - 1; o.position.set(BX[j] + h * BR[j] * 0.36 + 0.045 * Math.cos(q * 1.6 + i) + 0.01 * Math.sin(t + j + m * 5), Y - 0.02 + (h ? 0 : 0.05) + 0.028 * Math.sin(q * 1.6 + i), 0.13); o.scale.setScalar(0.024 * k) }} />
    {/* Veirur í blöðrunum og í sýktri húð */}
    <Eintok n={150} geo={G.veira} efni={e.veira} f={(i, o, t) => { const j = i % 5, f = fasi(j), k = Math.max(vokvi(f), f > 0.3 && f < 4 ? 0.35 : 0) * (1 - 0.6 * LY.current); if (slembi(i, 1) > k) return false; const w = slembi(i, 2) * 6.283 + 0.2 * Math.sin(t * 0.5 + i), r = Math.sqrt(slembi(i, 3)), b = vokvi(f); o.position.set(BX[j] + Math.cos(w) * r * BR[j] * 0.6, Y - 0.02 + haed(f) * 0.38 * b - 0.12 * (1 - b) + Math.sin(w) * r * lerp(0.1, 0.2, b), 0.12); o.rotation.set(t * 0.4 + i, i, 0); o.scale.setScalar(0.03) }} />
    {/* Æðin og T-frumur sem bera veiruna */}
    <mesh position={[0.15, AED, 0.02]} rotation={[0, 0, Math.PI / 2]} material={e.himna} renderOrder={5} raycast={() => null}><cylinderGeometry args={[0.2, 0.2, 8.3, 30]} /></mesh><mesh position={[0.15, AED, -0.12]} rotation={[0, 0, Math.PI / 2]} material={aed} raycast={() => null}><cylinderGeometry args={[0.2, 0.2, 8.3, 30]} /></mesh>
    <Eintok n={46} geo={bf.raudkorn_ein} efni={e.raud} f={(i, o, t) => { const u = (slembi(i, 4) + t * 0.05) % 1; o.position.set(-3.9 + 8.1 * u, AED + (slembi(i, 5) - 0.5) * 0.2, 0.12); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.055 * Math.min(1, u * 20, (1 - u) * 20)) }} />
    <Eintok n={14} geo={sj.tfruma_sma} efni={t4} f={(i, o, t) => { if (slembi(i, 6) > BL.current * 1.05) return false; const u = (i / 14 + t * 0.04) % 1; o.position.set(-3.9 + 8.1 * u, AED + 0.04 * Math.sin(i * 3), 0.17); o.rotation.set(0, t * 0.3 + i, 0); o.scale.setScalar(0.12 * Math.min(1, u * 16, (1 - u) * 16)) }} />
    <Eintok n={56} geo={G.veira} efni={e.veira} f={(i, o, t) => { const c = i % 14; if (slembi(c, 6) > BL.current * 1.05) return false; const u = (c / 14 + t * 0.04) % 1, w = Math.floor(i / 14) * 1.57 + t * 0.4; o.position.set(-3.9 + 8.1 * u + 0.09 * Math.cos(w), AED + 0.04 * Math.sin(c * 3) + 0.09 * Math.sin(w), 0.25); o.scale.setScalar(0.03 * Math.min(1, u * 16, (1 - u) * 16)) }} />
    <Eintok n={20} geo={sj.tfruma_sma} efni={t4} f={(i, o, t) => { if (slembi(i, 7) > UT.current) return false; const j = i % 5, u = (slembi(i, 8) + t * 0.07) % 1; if (rodi(fasi(j)) < 0.2 && UT.current > 0.3) return false; o.position.set(BX[j] - 0.5 + 0.3 * slembi(i, 9) + 0.35 * u, lerp(AED + 0.15, Y - EP - 0.06, u), 0.15); o.rotation.set(0, t * 0.3 + i, 0); o.scale.setScalar(0.1 * Math.min(1, u * 8, (1 - u) * 6)) }} />
    {/* Taugin og taugafruman í hnoðinu þar sem veiran sest að */}
    {G.taug.map((q, i) => <mesh key={i} geometry={q} material={taug} raycast={() => null} />)}
    <mesh geometry={G.kula} material={taug} position={[HNOD[0], HNOD[1], 0]} scale={[0.5, 0.4, 0.32]} raycast={() => null} /><mesh geometry={G.kula} position={[HNOD[0], HNOD[1], 0.22]} scale={[0.22, 0.2, 0.14]} raycast={() => null}><meshPhysicalMaterial color="#7a5228" roughness={0.4} /></mesh>
    <Eintok n={5} geo={G.hringur} efni={e.dna} f={(i, o, t) => { const k = mjuk(i / 6, i / 6 + 0.2, DV.current); if (k < 0.02) return false; const w = i * 1.257; o.position.set(HNOD[0] + 0.1 * Math.cos(w), HNOD[1] + 0.09 * Math.sin(w), 0.39); o.rotation.set(0.3 * Math.sin(t * 0.5 + i), 0.3 * Math.cos(t * 0.4 + i), 0); o.scale.setScalar(0.55 * k) }} />
    <Eintok n={24} geo={G.veira} efni={e.veira} f={(i, o, t) => { if (slembi(i, 10) > TA.current) return false; const j = i % 5; if (rodi(fasi(j)) < 0.3) return false; const u = 1 - ((slembi(i, 11) + t * 0.09) % 1); TAUG[j].getPointAt(u, v); o.position.set(v.x, v.y, v.z + 0.06); o.rotation.set(i, t, 0); o.scale.setScalar(0.034 * Math.min(1, u * 10, (1 - u) * 10)) }} />
    {/* Minnisfrumur og mótefni */}
    <Eintok n={16} geo={bf.eitilfruma} efni={t4} f={(i, o, t) => { if (slembi(i, 12) > VO.current) return false; o.position.set(-3.7 + 7.7 * ((i + 0.5) / 16) + 0.05 * Math.sin(t + i), lerp(-0.42, 0.02, slembi(i, 13)) + 0.03 * Math.cos(t * 0.8 + i), 0.13); o.rotation.set(i, t * 0.2, 0); o.scale.setScalar(0.105) }} />
    <Eintok n={44} geo={G.moti} efni={e.moti} f={(i, o, t) => { if (slembi(i, 14) > VO.current * 0.9) return false; o.position.set(-3.8 + 7.9 * slembi(i, 15) + 0.06 * Math.sin(t * 0.7 + i), lerp(-0.45, 0.12, slembi(i, 16)) + 0.05 * Math.cos(t * 0.6 + i * 2), 0.15); o.rotation.set(0, 0, t * 0.3 + i); o.scale.setScalar(0.075) }} />
    <Agnir n={70} litur="#40d0c8" ljos={0.25} f={(i, t, o) => { if (slembi(i, 17) > LY.current) return false; const u = (slembi(i, 18) + t * 0.12) % 1, j = i % 5; o.position.set(BX[j] + (slembi(i, 19) - 0.5) * 0.9, lerp(AED, Y + 0.05, u), 0.2); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }}><octahedronGeometry args={[0.045, 0]} /></Agnir>
    <Merki position={sima ? [0.15, 1.75, 0] : [0.15, 1.42, 0]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
    {stig === 3 && !sima && ['Hrúður', 'Graftarblaðra', 'Tær blaðra', 'Hnökri', 'Blettur'].map((x, i) => <Merki key={x} position={[BX[i], -1.3, 0.1]} texti={x} flokkur="daufur" />)}
    <Merki position={[HNOD[0] + (sima ? 1.5 : 1.1), HNOD[1] - 0.05, 0]} texti={a.dv > 0.8 ? 'Veiran í dvala í taug' : 'Taugafruma'} flokkur={a.dv > 0.8 ? 'fremst' : 'daufur'} />{!sima && <Merki position={[3.3, AED, 0.3]} texti="Æð" flokkur="daufur" />}
  </group>
}
