import { useMemo } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Medferdin } from '../../ofnaemi/Medferd'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Hlutaeigindi, Senueigindi } from '../sena'
import { Kjarni, lerp, OpinFruma, type P3, Skurdur } from './sameiginlegt/grunnur'
import { Kurfa } from './sameiginlegt/kurfa'

const LYF = '#ffb43c', HALI = '#8fe0c0', BOD = '#ff6a8c'

/** Rauðkyrningar, berkja og æð úr kaflanum um ofnæmi. */
export function Berkja({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height)
  return <group position={sima ? [0, 0.35, 0] : [1, 0.15, 0]} scale={sima ? 0.92 : 0.88}><Medferdin val="steri" med={lyf} /></group>
}

/* ---------- Þekjufruma í berkju. Fruman hengir fitusýru á lyfið, geymir það og losar hægt. ---------- */
const TOP = 2.15, BOT = -1.95, KJ: P3 = [2.75, -0.05, -0.55], VID: P3 = [0.75, -0.15, 0.4], HOLF: P3 = [0, -0.11, 0.62], SJ: P3 = [-2.75, -0.35, 0.5], BIF = 60
const leid = (k: P3[]) => new THREE.CatmullRomCurve3(k.map((p) => new THREE.Vector3(...p)))
/** Dreifir n punktum jafnt um kúlu. */
const kula = (i: number, n: number): P3 => { const y = 1 - (2 * (i + 0.5)) / n, r = Math.sqrt(1 - y * y), a = i * 2.399963; return [Math.cos(a) * r, y, Math.sin(a) * r] }
export function Fordi({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.45), gr = useNet('mark-budesonid'), sj = useNet('sjuk'), bl = useNet('blodfrumur')
  const e = useVef({ a: '#7f9bd6', b: '#36477f', tid: 2.4, hryf: 0.03 })
  const inn = useMemo(() => [-3.9, -2.9, -1.9, -0.6].map((x, i) => leid(i < 3 ? [[x, 4, 0.8], [x + 0.1, 2.6, 0.8], [x + 0.2, 1.4, 0.8], SJ] : [[x, 4, 0.8], [x + 0.2, 2.4, 0.8], [x + 0.6, 1, 0.9], [VID[0], VID[1], 1.2]])), [])
  const ut = useMemo(() => leid([SJ, [-1.7, 0.45, 1.1], [-0.5, 0.35, 1.2], [VID[0], VID[1], 1.2]]), []), naer = useMemo(() => leid([[VID[0] + 0.5, VID[1], 0.9], [1.5, 0.3, 0.8], [KJ[0] - 0.6, KJ[1] + 0.1, 0.6]]), [])
  const bod = useMemo(() => [-3.6, -1.6, 0.4, 2.2, 4].map((x) => leid([[KJ[0], KJ[1] - 0.6, 0.6], [lerp(KJ[0], x, 0.35), -1.35, 0.8], [x, -2.4, 0.8], [x, -3.3, 0.8]])), [])
  const stada = (i: number, t: number, o: THREE.Object3D) => { const a = kula(i, 18), s = mjuk((i / 18) * 0.7, (i / 18) * 0.7 + 0.3, L.current); if (s < 0.03) return 0; o.position.set(SJ[0] + a[0] * 0.62, SJ[1] + a[1] * 0.62 + 0.03 * Math.sin(t + i), SJ[2] + a[2] * 0.5); return s }
  return <group position={sima ? [0.2, 0.62, 0] : [0.95, 0.1, 0]} rotation={[0.08, 0, 0]} scale={sima ? 0.45 : 0.76}>
    <OpinFruma w={9.6} h={TOP - BOT} d={2} y={(TOP + BOT) / 2} a="#a8687c" b="#5a2f42" himna="#e6b0b8" /><Kjarni p={KJ} r={1.15} />
    <Agnir n={BIF} litur="#f0c4c8" ljos={0.05} f={(i, t, o) => { const x = -4.4 + (i / (BIF - 1)) * 8.8; o.position.set(x, TOP + 0.32, -0.3 - (i % 3) * 0.55); o.rotation.z = 0.28 * Math.sin(t * 3.2 - x * 1.1) }}><capsuleGeometry args={[0.045, 0.5, 6, 10]} /></Agnir>
    {/* Viðtakinn */}
    <group position={VID} scale={0.32}><mesh geometry={gr.mark} material={e} raycast={() => null} /><Skurdur g={gr.mark_flotur} litur="#b0c0e4" /></group>
    <Agnir n={1} litur={LYF} ljos={0.3} f={(_, t, o) => { const s = mjuk(0.35, 0.8, L.current); if (s < 0.03) return false; o.position.set(VID[0] + HOLF[0], VID[1] + HOLF[1] + 1.2 * (1 - s), VID[2] + HOLF[2]); o.rotation.set(0.4, t * 0.5, 0); o.scale.setScalar(s) }}><octahedronGeometry args={[0.22, 0]} /></Agnir>
    {/* Lyfið kemur inn: flest í geymsluna, sumt beint að viðtakanum */}
    <Agnir n={28} litur={LYF} ljos={0.35} f={(i, t, o) => { if (L.current < 0.05) return false; const u = (slembi(i, 1340) + t * 0.09) % 1; inn[i % 4].getPoint(u, o.position); o.position.x += 0.12 * Math.sin(t + i * 2); o.rotation.set(t * 0.6 + i, i, 0); o.scale.setScalar(L.current * Math.min(1, u * 8, (1 - u) * 6)) }}><octahedronGeometry args={[0.15, 0]} /></Agnir>
    {/* Geymslan: lyf með fituhala */}
    <Agnir n={18} litur={LYF} ljos={0.3} f={(i, t, o) => { const s = stada(i, t, o); if (!s) return false; o.rotation.set(i, t * 0.2 + i, 0); o.scale.setScalar(s) }}><octahedronGeometry args={[0.15, 0]} /></Agnir>
    <Agnir n={18} litur={HALI} ljos={0.2} f={(i, t, o) => { const s = stada(i, t, o); if (!s) return false; const a = kula(i, 18); o.position.x += a[0] * 0.3; o.position.y += a[1] * 0.3; o.position.z += a[2] * 0.3; o.quaternion.setFromUnitVectors(UPP, V.set(...a)); o.scale.setScalar(s) }}><capsuleGeometry args={[0.05, 0.4, 6, 12]} /></Agnir>
    {/* Hæg losun úr geymslunni og ferð viðtakans að kjarnanum */}
    <Agnir n={5} litur={LYF} ljos={0.35} f={(i, t, o) => { if (L.current < 0.6) return false; const u = (i / 5 + t * 0.05) % 1; ut.getPoint(u, o.position); o.rotation.set(t * 0.5 + i, i, 0); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6)) }}><octahedronGeometry args={[0.16, 0]} /></Agnir>
    <Agnir n={4} litur="#8fa8e0" ljos={0.12} f={(i, t, o) => { if (L.current < 0.6) return false; const u = (i / 4 + t * 0.07) % 1; naer.getPoint(u, o.position); o.rotation.y = i; o.scale.setScalar(0.12 * Math.min(1, u * 6, (1 - u) * 6)) }}><primitive object={gr.mark} attach="geometry" /></Agnir>
    {/* Bólguboð úr kjarnanum og rauðkyrningar sem elta þau */}
    <Agnir n={90} litur={BOD} ljos={0.6} r={0.085} f={(i, t, o) => { if ((i + 0.5) / 90 > lerp(1, 0.1, L.current)) return false; const u = (slembi(i, 1341) + t * 0.11) % 1; bod[i % 5].getPoint(u, o.position); o.position.x += 0.2 * Math.sin(i * 3 + t); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    {[0, 1].map((k) => <Agnir key={k} n={7} litur={k ? '#6a3fa0' : '#ff7f8c'} ljos={0.1} f={(i, t, o) => { const s = 1 - mjuk(0.1 + i * 0.1, 0.4 + i * 0.1, L.current) * (i === 3 ? 0 : 1); if (s < 0.03) return false; o.position.set(-4.4 + i * 1.45 + 0.1 * Math.sin(t * 0.5 + i), -3.25 - 0.18 * (i % 2) + 0.06 * Math.cos(t * 0.7 + i), 0.4 + k * 0.34); o.rotation.set(0, 0, 0.3 * Math.sin(t * 0.4 + i)); o.scale.setScalar(0.42 * s * (k ? 0.85 : 1)) }}><primitive object={k ? bl.eosinofill : sj.tfruma_sma} attach="geometry" /></Agnir>)}
    {!sima && <Merki position={[-4, 3.55, 0.8]} texti="Loft í berkjunni" flokkur="daufur" />}
    {!sima && <Merki position={[KJ[0], KJ[1] + 0.2, 0.7]} texti="Kjarni" flokkur="daufur" />}
    {lyf && <Merki position={[SJ[0], SJ[1] - 1.05, 0.9]} texti="Lyf í geymslu" flokkur="fremst" />}
    <Merki position={[VID[0], VID[1] + 0.95, 0.9]} texti={lyf ? 'Lyfið í viðtakanum' : 'Viðtakinn bíður'} />
    <Merki position={[sima ? 1.6 : 0.8, -2.65, 1]} texti={lyf ? 'Fá bólguboð' : 'Bólguboð kalla á rauðkyrninga'} flokkur="fremst" />
  </group>
}
const UPP = new THREE.Vector3(0, 1, 0), V = new THREE.Vector3()

/* Ertni í berkjum: minnkar hægt á lyfinu og kemur hægt aftur eftir viku 14. Teiknað eftir lýsingu, ekki mæling. */
const lag = (t: number) => 0.28 + 0.67 * Math.exp(-t / 3.4), ERT = (t: number) => (t < 14 ? lag(t) : 0.95 - (0.95 - lag(14)) * Math.exp(-(t - 14) / 5))
export const Vikur = ({ gildi: v }: Hlutaeigindi) => <Kurfa v={v} max={26} linur={[{ f: ERT, litur: LYF, nafn: 'Ertni í berkjum' }]} lysing="Ertni í berkjum minnkar á nokkrum vikum á lyfinu og eykst aftur þegar því er hætt" vinstri="Vika 0" haegri="Vika 26" mork={[[14, 'Lyfinu hætt']]} />
