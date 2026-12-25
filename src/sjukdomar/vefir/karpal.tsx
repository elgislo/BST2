import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'

/** sl: þroti í sinaslíðrum. kl: klemmd taug. my: skemmt mýli. vo: rýrnun þumalvöðvans. dofi: dofi í fingrum. op: bandið klippt. sp: spelka. */
const STIG = [
  { sl: 0, kl: 0, my: 0, vo: 0, dofi: 0, op: 0, sp: 0, merki: 'Miðtaugin hefur pláss', hond: 'Fingurnir finna vel' },
  { sl: 0.5, kl: 0.4, my: 0, vo: 0, dofi: 0.35, op: 0, sp: 0, merki: 'Þrengir að tauginni', hond: 'Náladofi á nóttunni' },
  { sl: 1, kl: 1, my: 0.25, vo: 0, dofi: 0.75, op: 0, sp: 0, merki: 'Miðtaugin er klemmd', hond: 'Dofnir fingur' },
  { sl: 1, kl: 1, my: 1, vo: 0.25, dofi: 1, op: 0, sp: 0, merki: 'Mýlið skemmist', hond: 'Stöðugur dofi' },
  { sl: 1, kl: 1, my: 1, vo: 1, dofi: 1, op: 0, sp: 0, merki: 'Færri boð komast', hond: 'Dofi og máttleysi' },
  { sl: 0.45, kl: 0.3, my: 0.2, vo: 0, dofi: 0.2, op: 0, sp: 1, merki: 'Taugin fær hvíld', hond: 'Spelka á nóttunni' },
  { sl: 0.6, kl: 0, my: 0.2, vo: 0, dofi: 0.1, op: 1, sp: 0, merki: 'Taugin er laus', hond: 'Skynið kemur aftur' },
]
const BEIN = ['batur', 'mani', 'thristrendingur', 'baun', 'stortrapisa', 'litlatrapisa', 'kollur', 'krokur'], MIDH = ['m1', 'm2', 'm3', 'm4', 'm5', 'p5', 'q5', 'd5'], DOFNIR = ['p1', 'd1', 'p2', 'q2', 'd2', 'p3', 'q3', 'd3'], HALFUR = ['p4', 'q4', 'd4']
/** Sinarnar níu: fjórar djúpar í röð, fjórar grunnar (löngutöng og baugfingur efst) og sin þumalsins. */
const SINAR = [[-0.68, 0.7], [-0.3, 0.68], [0.08, 0.68], [0.46, 0.72], [-0.74, 1.05], [-0.52, 1.4], [-0.13, 1.42], [0.2, 1.04], [0.84, 0.92]]
const TAUG: [number, number] = [0.36, 1.5], V = [-1.28, 1.12], H = [1.38, 1.18], TOPP = 1.92, FRAM = 1.75, AFT = -1.7
/** Miðlína bandsins, k frá 0 vinstra megin til 1 hægra megin. */
const band = (k: number) => [lerp(V[0], H[0], k), lerp(V[1], H[1], k) + (TOPP - 1.15) * Math.sin(Math.PI * k) ** 0.8]
const FINGUR = [[[2.72, -2.05], [3.05, -2.4], [3.2, -2.75]], [[2.72, -2.1], [2.9, -2.8], [3.06, -3.34]], [[2.62, -2.1], [2.68, -2.8], [2.76, -3.42]]].map((p) => new THREE.CatmullRomCurve3(p.map((q, i) => new THREE.Vector3(q[0], q[1], 1.55 + 0.2 * i))))
export function Ulnlidsgong({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 2 : stig], sima = useThree((q) => q.size.width < q.size.height), hn = useNet('stod-hond'), SL = useMjukt(a.sl, 0.8), KL = useMjukt(a.kl, 0.8), MY = useMjukt(a.my, 0.7), VO = useMjukt(a.vo, 0.6), DO = useMjukt(a.dofi, 0.8), OP = useMjukt(a.op, 0.7), SP = useMjukt(a.sp, 0.9), taug = useRef<THREE.Group>(null), vin = useRef<THREE.Group>(null), hae = useRef<THREE.Group>(null), vodvi = useRef<THREE.Mesh>(null), spelka = useRef<THREE.Mesh>(null)
  const bein = useVef({ a: '#c8b48e', b: '#86704c', tid: 26, hryf: 0.0006, gljai: 0.25, tvihlida: true }), hold = useVef({ a: '#8a4a40', b: '#5c2c2a', tid: 2.4, hryf: 0.02, gljai: 0.3 }), vod = useVef({ a: '#b0483e', b: '#742822', tid: 5, hryf: 0.02, gljai: 0.4 }), bandv = useVef({ a: '#b8c0c4', b: '#7c8c94', tid: 7, hryf: 0.01, gljai: 0.5, tvihlida: true })
  const e = useMemo(() => ({ sin: new THREE.MeshPhysicalMaterial({ color: '#b4b8b0', roughness: 0.35, clearcoat: 0.6 }), slidur: new THREE.MeshPhysicalMaterial({ color: '#5890b8', transparent: true, opacity: 0.42, roughness: 0.2, clearcoat: 0.8, side: THREE.DoubleSide, depthWrite: false }), taug: new THREE.MeshPhysicalMaterial({ color: '#c8a040', roughness: 0.4, clearcoat: 0.5 }), myli: new THREE.MeshPhysicalMaterial({ color: '#d0c090', roughness: 0.35, clearcoat: 0.5 }), sima: new THREE.MeshPhysicalMaterial({ color: '#8c5cc0', emissive: '#4a2080', emissiveIntensity: 0.4, roughness: 0.4 }), hud: new THREE.MeshPhysicalMaterial({ color: '#b88468', roughness: 0.6 }), kjoll: new THREE.MeshPhysicalMaterial({ color: '#b49c74', roughness: 0.6 }), dofinn: new THREE.MeshPhysicalMaterial({ color: '#b49c74', emissive: '#c02c50', emissiveIntensity: 0, roughness: 0.6 }), halfur: new THREE.MeshPhysicalMaterial({ color: '#b49c74', emissive: '#c02c50', emissiveIntensity: 0, roughness: 0.6 }), spelka: new THREE.MeshPhysicalMaterial({ color: '#3c78a8', transparent: true, opacity: 0, roughness: 0.4, side: THREE.DoubleSide, depthWrite: false }) }), [])
  const LIT = useMemo(() => ({ gul: new THREE.Color('#c8a040'), raud: new THREE.Color('#c03a2c'), blar: new THREE.Color('#5890b8'), bolginn: new THREE.Color('#d06858'), bein: new THREE.Color('#b49c74'), dofi: new THREE.Color('#8c5a78') }), [])
  const form = useMemo(() => {
    /** Helmingur bandsins sem bogin plata, miðuð við festuna svo hún geti opnast um hana. */
    const half = (k0: number, k1: number, f: number[]) => { const N = 26, u: THREE.Vector2[] = [], n: THREE.Vector2[] = []; for (let i = 0; i <= N; i++) { const k = lerp(k0, k1, i / N), p = band(k), q = band(Math.min(1, k + 0.004)), r = band(Math.max(0, k - 0.004)), dx = q[0] - r[0], dy = q[1] - r[1], l = Math.hypot(dx, dy); u.push(new THREE.Vector2(p[0] + (dy / l) * 0.07 - f[0], p[1] - (dx / l) * 0.07 - f[1])); n.push(new THREE.Vector2(p[0] - (dy / l) * 0.09 - f[0], p[1] + (dx / l) * 0.09 - f[1])) } return new THREE.ExtrudeGeometry(new THREE.Shape([...u, ...n.reverse()]), { depth: FRAM - 0.25 + 1.2, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.03, bevelSegments: 2, curveSegments: 4 }).translate(0, 0, -1.2) }
    const utlina = (rx: number, ry: number) => new THREE.Shape(Array.from({ length: 96 }, (_, i) => { const w = (i / 96) * Math.PI * 2, c = Math.cos(w), si = Math.sin(w); return new THREE.Vector2(Math.sign(c) * Math.abs(c) ** 0.85 * rx, 0.45 + Math.sign(si) * Math.abs(si) ** 0.9 * ry) }))
    const hud = utlina(3.32, 2.32); hud.holes.push(utlina(3.18, 2.18))
    return { vin: half(0, 0.5, V), hae: half(0.5, 1, H), hold: new THREE.ExtrudeGeometry(utlina(3.2, 2.2), { depth: 0.3, bevelEnabled: false }).translate(0, 0, AFT - 0.3), hud: new THREE.ExtrudeGeometry(hud, { depth: 0.75, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.04, bevelSegments: 3 }).translate(0, 0, AFT - 0.3), sivalningur: new THREE.CylinderGeometry(1, 1, 1, 30).rotateX(Math.PI / 2), hulsa: new THREE.CylinderGeometry(1, 1, 1, 34, 1, true).rotateX(Math.PI / 2), hringur: new THREE.TorusGeometry(1, 0.36, 12, 30), kula: new THREE.SphereGeometry(1, 40, 28) }
  }, [])
  const flot = () => [1 + 0.42 * KL.current, 1 - 0.46 * KL.current]
  useFrame(({ clock }) => {
    const t = clock.elapsedTime, k = KL.current, [fx, fy] = flot(); taug.current?.scale.set(fx, fy * (1 + 0.03 * Math.sin(t * 3) * k), 1); taug.current?.position.set(TAUG[0], TAUG[1] + 0.12 * k * (1 - OP.current) + 0.12 * OP.current, 0)
    if (vin.current) vin.current.rotation.z = 0.42 * OP.current; if (hae.current) hae.current.rotation.z = -0.42 * OP.current
    const v = 1 - 0.55 * VO.current; vodvi.current?.scale.set(0.86 * lerp(1, v, 0.4), 0.44 * v, 1); vodvi.current?.position.set(1.72, 1.36 + 0.24 * v, 0)
    e.taug.color.copy(LIT.gul).lerp(LIT.raud, 0.75 * k); e.slidur.color.copy(LIT.blar).lerp(LIT.bolginn, SL.current * 0.8); e.slidur.opacity = lerp(0.36, 0.55, SL.current); e.dofinn.color.copy(LIT.bein).lerp(LIT.dofi, DO.current); e.dofinn.emissiveIntensity = DO.current * (0.3 + 0.12 * Math.sin(t * 5)); e.halfur.color.copy(LIT.bein).lerp(LIT.dofi, DO.current * 0.5); e.halfur.emissiveIntensity = DO.current * (0.13 + 0.06 * Math.sin(t * 5)); e.spelka.opacity = 0.55 * SP.current; if (spelka.current) spelka.current.visible = SP.current > 0.02
  })
  const stadur = (i: number) => { const p = SINAR[i], d = SL.current; return [p[0] * (1 + 0.05 * d), 0.88 + (p[1] - 0.88) * (1 + 0.12 * d)] }, renna = (i: number, t: number) => 0.2 * Math.sin(t * 1.1 + (i % 4) * 0.9) * (1 - 0.6 * SL.current) * (1 - 0.8 * SP.current)
  const sjukt = stig > 0 || s > 0
  return <group>
    <group position={sima ? [0, -0.15, 0] : [0.75, -0.85, 0]} scale={sima ? 0.6 : 0.98} rotation={[0.2, -0.2, 0]}>
      <mesh geometry={form.hold} material={hold} raycast={() => null} /><mesh geometry={form.hud} material={e.hud} raycast={() => null} />
      {/* Úlnliðsbeinin, horft frá fingrum inn eftir handleggnum */}
      <group rotation={[-Math.PI / 2, 0, 0]} scale={10}><group position={[-2.57, 2.08, -1.22]}>{BEIN.map((b) => hn[b] && <mesh key={b} geometry={hn[b]} material={bein} raycast={() => null} />)}</group></group>
      <group ref={vin} position={[V[0], V[1], 0]}><mesh geometry={form.vin} material={bandv} raycast={() => null} /></group><group ref={hae} position={[H[0], H[1], 0]}><mesh geometry={form.hae} material={bandv} raycast={() => null} /></group>
      <mesh ref={vodvi} geometry={form.kula} material={vod} rotation={[0, 0, -0.45]} raycast={() => null} />
      <Eintok n={9} geo={form.sivalningur} efni={e.sin} f={(i, o, t) => { const p = stadur(i); o.position.set(p[0], p[1], (FRAM + AFT) / 2 + renna(i, t)); o.scale.set(0.145, 0.145, FRAM - AFT) }} />
      <Eintok n={9} geo={form.hulsa} efni={e.slidur} f={(i, o) => { const p = stadur(i), r = lerp(0.172, 0.225, SL.current); o.position.set(p[0], p[1], -0.05); o.scale.set(r, r, FRAM - AFT - 0.35) }} />
      {/* Miðtaugin með knippum. Mýlið er ljósi hringurinn um hvern taugaþráð. */}
      <group ref={taug}>
        <mesh geometry={form.sivalningur} material={e.taug} position={[0, 0, 0.05]} scale={[0.27, 0.27, FRAM - AFT]} raycast={() => null} />
        <Eintok n={12} geo={form.hringur} efni={e.myli} f={(i, o) => { const w = i * 2.4, r = 0.2 * Math.sqrt((i + 0.3) / 12), m = 1 - MY.current * (0.55 + 0.45 * slembi(i, 1)); if (m < 0.08) return false; o.position.set(Math.cos(w) * r, Math.sin(w) * r, FRAM + 0.055); o.scale.set(0.034, 0.034, 0.034 * m).multiplyScalar(lerp(0.72, 1, m)) }} />
        <Eintok n={12} geo={form.kula} efni={e.sima} f={(i, o) => { const w = i * 2.4, r = 0.2 * Math.sqrt((i + 0.3) / 12); o.position.set(Math.cos(w) * r, Math.sin(w) * r, FRAM + 0.06); o.scale.setScalar(0.021) }} />
        <Agnir n={20} litur="#8fd8ff" ljos={0.9} r={0.045} f={(i, t, o) => { if (slembi(i, 2) < Math.max(0.55 * KL.current, 0.85 * MY.current)) return false; const u = (i / 20 + t * 0.2) % 1, w = slembi(i, 3) * Math.PI; o.position.set(Math.cos(w) * 0.28, Math.sin(w) * 0.28, lerp(FRAM, AFT, u)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
      </group>
      <Agnir n={36} litur="#ff5a3a" ljos={0.9} r={0.035} f={(i, t, o) => { if (slembi(i, 4) > KL.current * 0.9 || OP.current > 0.5) return false; const u = (slembi(i, 5) + t * 0.5) % 1, w = slembi(i, 6) * Math.PI * 2; o.position.set(TAUG[0] + Math.cos(w) * (0.42 + 0.35 * u), TAUG[1] + 0.12 + Math.sin(w) * (0.2 + 0.3 * u), FRAM + 0.05); o.scale.setScalar(1 - u) }} />
      <Merki position={sima ? [-0.1, -0.35, FRAM] : [TAUG[0], TAUG[1] + 0.1, FRAM]} hlid={sima ? 0 : -150} texti={a.merki} flokkur={sima ? (sjukt ? 'fremst' : 'daufur') : sjukt ? 'lina fremst' : 'lina'} />
      {!sima && <><Merki position={[-0.65, 0.88, FRAM]} hlid={-130} texti={a.sl > 0.4 ? 'Bólgin sinaslíður' : 'Níu sinar'} flokkur="lina daufur" /><Merki position={[0.95, 1.72, 1.2]} hlid={90} texti={a.op ? 'Bandið er klippt' : 'Þverband'} flokkur="lina daufur" /><Merki position={[-0.1, 0.05, 1.5]} hlid={0} texti="Úlnliðsbein" flokkur="daufur" /><Merki position={[2.2, 1.45, 0.9]} hlid={75} texti={a.vo > 0.5 ? 'Vöðvinn rýrnar' : 'Þumalvöðvi'} flokkur={a.vo > 0.5 ? 'lina' : 'lina daufur'} /></>}
    </group>
    {/* Höndin öll og hvaða fingur dofna */}
    <group position={sima ? [1.75, 2.05, 0] : [4.2, 1.5, 0]} scale={sima ? 0.72 : 1.3} rotation={[0, 0, Math.PI]}><group position={[-2.68, 2.65, -1.4]}>
      {[...BEIN, ...MIDH].map((b) => hn[b] && <mesh key={b} geometry={hn[b]} material={e.kjoll} raycast={() => null} />)}{DOFNIR.map((b) => hn[b] && <mesh key={b} geometry={hn[b]} material={e.dofinn} raycast={() => null} />)}{HALFUR.map((b) => hn[b] && <mesh key={b} geometry={hn[b]} material={e.halfur} raycast={() => null} />)}
      <mesh ref={spelka} position={[2.6, -2.12, 1.28]} scale={[0.42, 1, 0.26]} material={e.spelka} raycast={() => null}><cylinderGeometry args={[1, 0.8, 0.85, 40, 1, true]} /></mesh>
      <Agnir n={24} litur="#8fd8ff" ljos={0.9} r={0.026} f={(i, t, o) => { if (slembi(i, 7) < DO.current * 0.95) return false; const u = (slembi(i, 8) + t * 0.3) % 1; FINGUR[i % 3].getPoint(1 - u, o.position); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
    </group></group>
    <Merki position={sima ? [1.6, 1.25, 0.3] : [4.2, 2.85, 0.3]} hlid={0} texti={a.hond} flokkur={sjukt ? '' : 'daufur'} />
  </group>
}
