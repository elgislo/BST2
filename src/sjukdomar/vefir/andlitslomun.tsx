import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import type { P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Andlitid, puls, svipur } from '../../maena/Andlitid'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Gluggi, mjoslanga } from './sameiginlegt/gluggi'

/** bo: bólga í tauginni. ho: hve mörg boð komast í gegn. lo: lömun. au: auganu er haldið lokuðu. */
const STIG = [
  { bo: 0, ho: 1, lo: 0, au: 0, merki: 'Báðar hliðar hreyfast eins', nar: 'Boðin komast í gegn' },
  { bo: 0.5, ho: 0.75, lo: 0.2, au: 0, merki: 'Fyrstu merkin', nar: 'Taugin bólgnar' },
  { bo: 0.85, ho: 0.3, lo: 0.65, au: 0, merki: 'Annar helmingurinn slappast', nar: 'Beinið þrengir að' },
  { bo: 1, ho: 0, lo: 1, au: 0, merki: 'Annar helmingurinn er lamaður', nar: 'Boðin stöðvast' },
  { bo: 0.08, ho: 0.95, lo: 0.06, au: 0, merki: 'Hreyfingin kemur aftur', nar: 'Boðin komast aftur í gegn' },
  { bo: 0.2, ho: 0.8, lo: 0.15, au: 0, merki: 'Hreyfingin kemur fyrr', nar: 'Bólgan hjaðnar' },
  { bo: 1, ho: 0, lo: 1, au: 1, merki: 'Auganu er haldið lokuðu', nar: 'Taugin er enn bólgin' },
]
const THR = 9, BUT = 17, Y0 = 0.98
/** Miðlína taugarinnar í göngunum og hálf breidd ganganna. Þrengst er neðan við miðju. */
const mid = (y: number) => 0.1 * Math.sin(y * 2.3 + 0.4), breidd = (y: number) => 0.265 + 0.1 * Math.abs(y - 0.02) ** 1.3
const FASAR: [number, string][] = [[2.7, 'Brosir'], [5.1, 'Lyftir augabrúnum'], [8, 'Lokar augunum']]
/** Andlit sem brosir, lyftir brúnum og lokar augum, og andlitstaugin í beingöngum sínum. Lamaða hliðin er vinstri hlið sjúklingsins. */
export function Andlitstaug({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height)
  const BO = useMjukt(a.bo, 0.6), HO = useMjukt(a.ho, 0.8), LO = useMjukt(a.lo, 0.7), AU = useMjukt(a.au, 1.5), T = useRef(0), sv = useMemo(svipur, []), hula = useRef<THREE.Mesh | null>(null), aed = useRef<THREE.Group>(null)
  const bein = useVef({ a: '#d8c49c', b: '#a48a60', tid: 3, hryf: 0.03, blodrur: 0.4, btid: 7 }), taug = useVef({ a: '#e2b84e', b: '#a87c28', tid: 4, hryf: 0.01, gljai: 0.6 }), aedE = useVef({ a: '#c83038', b: '#8a1620', tid: 4, hryf: 0.01, gljai: 0.7 }), rautt = useMemo(() => new THREE.Color('#e03020'), [])
  const E = useMemo(() => ({ gong: new THREE.MeshPhysicalMaterial({ color: '#3a2028', roughness: 0.9, envMapIntensity: 0.3 }), hula: new THREE.MeshPhysicalMaterial({ color: '#ffd890', transparent: true, opacity: 0.16, roughness: 0.2, clearcoat: 0.6, depthWrite: false }) }), [])
  const G = useMemo(() => {
    const hlid = (m: number) => { const q = new THREE.Shape(), R = 0.93, n = 40, P: [number, number][] = []; for (let i = 0; i <= n; i++) { const y = Y0 - (2 * Y0 * i) / n; P.push([mid(y) + m * breidd(y), y]) } const inn = P.filter(([x, y]) => Math.hypot(x, y) < R), f = inn[0], l = inn[inn.length - 1]; q.moveTo(f[0], f[1]); inn.slice(1).forEach(([x, y]) => q.lineTo(x, y)); const w0 = Math.atan2(l[1], l[0]), w1 = Math.atan2(f[1], f[0]); let d = w1 - w0; if (m > 0 && d < 0) d += 2 * Math.PI; if (m < 0 && d > 0) d -= 2 * Math.PI; for (let i = 1; i < 40; i++) { const w = w0 + (d * i) / 40; q.lineTo(Math.cos(w) * R, Math.sin(w) * R) } return new THREE.ExtrudeGeometry(q, { depth: 0.16, bevelEnabled: true, bevelSize: 0.014, bevelThickness: 0.02, bevelSegments: 2 }) }
    const c = (dx: number) => new THREE.CatmullRomCurve3(Array.from({ length: 9 }, (_, i) => { const y = 0.9 - 0.225 * i; return new THREE.Vector3(mid(y) + dx, y, 0) }))
    const th = mjoslanga(c(0), 40, () => 0.16, 24), P = th.attributes.position, d = new Float32Array(P.count * 3); for (let i = 0; i < P.count; i++) { const y = P.getY(i), k = 0.72 * Math.exp(-(((y - 0.02) / 0.42) ** 2)); d[i * 3] = (P.getX(i) - mid(y)) * k; d[i * 3 + 2] = P.getZ(i) * k * 0.6 }
    th.morphTargetsRelative = true; th.morphAttributes.position = [new THREE.BufferAttribute(d, 3)]
    return { v: hlid(-1), h: hlid(1), hula: th, but: new THREE.CapsuleGeometry(0.5, 1.15, 6, 12), aed: new THREE.TubeGeometry(c(0), 40, 0.028, 10) }
  }, [])
  /** Þykkt taugarinnar eftir hæð. Bólgan er mest þar sem göngin eru þrengst. */
  const thykkt = (y: number) => 1 + 0.72 * BO.current * Math.exp(-(((y - 0.02) / 0.42) ** 2))
  useFrame((_, dt) => {
    T.current = (T.current + Math.min(dt, 0.05)) % 8
    if (hula.current?.morphTargetInfluences) hula.current.morphTargetInfluences[0] = BO.current
    aed.current?.scale.set(1, 1, 1 - 0.55 * BO.current); taug.emissive.copy(rautt); taug.emissiveIntensity = 0.22 * BO.current
  })
  const virk = stig || s, IP: P3 = sima ? [-1.2, -3.1, 0] : [4.1, 0.35, 0], IK = sima ? 1 : 1.1
  return <group position={sima ? [0, 2.2, 0] : [0, 0, 0]} scale={sima ? 0.72 : 1}>
    <group position={sima ? [0, 0.45, 0] : [-0.45, 0.25, 0]} rotation={[0, 0.12, 0]} scale={sima ? 0.2 : 0.205}>
      <Andlitid f={() => { const t = T.current, br = puls(t, 0.4, 2.5), bn = puls(t, 2.9, 4.9), l = puls(t, 5.3, 7.4), k = 1 - LO.current, o = AU.current; sv.bros = [br, br * k]; sv.brun = [bn, bn * k]; sv.lok = [l, Math.max(l * (0.12 + 0.88 * k), o)]; sv.sig = [0, LO.current]; return sv }} />
      {!sima && <Merki position={[6.4, -1, 4]} hlid={42} texti="Vinstri hlið" flokkur="lina daufur" />}
    </group>
    <Merki position={sima ? [0, 3.4, 0.6] : [-0.45, 3.2, 0.6]} texti="Brosir" flokkur="daufur" breyta={(e) => { const t = FASAR.find(([m]) => T.current < m)![1]; if (e.textContent !== t) e.textContent = t }} />
    <Merki position={sima ? [1.0, -2.65, 1] : [-0.45, -2.75, 1]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
    <Gluggi p={IP} k={IK} sima={sima} botn="#3a2028">
      <mesh geometry={G.v} material={bein} position={[0, 0, -0.08]} raycast={() => null} /><mesh geometry={G.h} material={bein} position={[0, 0, -0.08]} raycast={() => null} />
      {/* Taugaþræðir í mýelíni */}
      <Eintok n={THR * BUT} geo={G.but} efni={taug} f={(i, o) => { const th = i % THR, b = Math.floor(i / THR), y = 0.86 - (b * 1.72) / (BUT - 1), k = thykkt(y), w = th * 2.399963, r = 0.125 * Math.sqrt((th + 0.4) / THR) * k; o.position.set(mid(y) + Math.cos(w) * r, y, 0.03 + Math.sin(w) * r * 0.6); o.rotation.z = -0.2 * Math.cos(y * 2.3 + 0.4); o.scale.set(0.031 * (0.75 + 0.35 * k), 0.046, 0.031) }} />
      <mesh ref={(m) => { m?.updateMorphTargets(); hula.current = m }} geometry={G.hula} material={E.hula} renderOrder={4} raycast={() => null} />
      <group ref={aed} position={[-0.215, 0, 0.05]}><mesh geometry={G.aed} material={aedE} raycast={() => null} /></group>
      {/* Taugaboð. Þau stöðvast þar sem taugin er klemmd. */}
      <Agnir n={26} litur="#8af0ff" ljos={0.85} r={0.03} f={(i, t, o) => { const u = (slembi(i, 1) + t * 0.32) % 1, naer = slembi(i, 2) < HO.current, y = 0.88 - 1.76 * u, st = 0.2 + 0.1 * slembi(i, 3); if (!naer && y < st) return false; const w = i * 2.4, r = 0.09 * Math.sqrt(slembi(i, 4)) * thykkt(y); o.position.set(mid(y) + Math.cos(w) * r, y, 0.17 + 0.07 * BO.current); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9) * (naer ? 1 : Math.min(1, (y - st) * 6))) }} />
      {/* Bólgufrumur og vökvi á milli þráðanna */}
      <Agnir n={26} litur="#b8a8f0" ljos={0.12} r={0.036} f={(i, t, o) => { if (slembi(i, 5) > BO.current * 1.1 - 0.12) return false; const y = 0.55 - 1.05 * slembi(i, 6), w = i * 2.4 + 0.15 * Math.sin(t * 0.7 + i), r = 0.15 * thykkt(y); o.position.set(mid(y) + Math.cos(w) * r, y + 0.015 * Math.sin(t + i), 0.13 + 0.05 * slembi(i, 7)) }} />
    </Gluggi>
    {!sima && <Merki position={[IP[0] + 0.58, IP[1] + 0.62, 0.4]} texti="Bein" flokkur="daufur" />}
    <Merki position={[IP[0], IP[1] - (sima ? 1.14 : 1.24) * IK, 0.4]} texti={a.nar} flokkur={virk ? '' : 'daufur'} />
  </group>
}
