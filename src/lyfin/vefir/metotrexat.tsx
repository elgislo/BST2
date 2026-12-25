import { useMemo } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Hlutaeigindi, Senueigindi } from '../sena'
import { Kjarni, lerp, OpinFruma, type P3 } from './sameiginlegt/grunnur'
import { Lidur, useSkemmd } from './sameiginlegt/lidur'

const LYF = '#ffd84a', ADEN = '#a98cff', BOD = '#ff9a4a'

/* ---------- Hnúinn ---------- */
export function Hnui({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), b = useMjukt(lyf ? 0.22 : 1, 0.6), e = useSkemmd(!lyf)
  return <group position={sima ? [0, 0.95, 0] : [0.75, 0.1, 0]} rotation={[0.12, -0.18, 0]} scale={sima ? 0.52 : 1.05}>
    <Lidur b={b} e={e} />
    <Merki position={[-3.4, 0, 0.3]} texti="Bein" flokkur="daufur" />
    <Merki position={[-0.32, 0.5, 0.2]} hlid={sima ? 14 : 40} texti="Brjósk" flokkur="lina daufur" />
    <Merki position={[sima ? -0.5 : -1.1, lyf ? 1.62 : 2.05, 0.2]} hlid={sima ? -20 : -60} texti={lyf ? 'Liðhimnan hjaðnar' : 'Bólgin liðhimna'} flokkur="lina fremst" />
    <Merki position={[0.42, -1.08, 0.3]} hlid={sima ? 16 : 70} texti={lyf ? 'Beinið helst' : 'Beinið nagast'} flokkur="lina" />
  </group>
}

/* ---------- Frumur í bólgnum vef losa adenósín sem róar daufkyrninga ---------- */
const NF = 20, AED = -2.55
export function Adenosin({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.6), kj = useNet('blodfrumur').neutrofill, li = useMemo(() => [new THREE.Color('#e8875a'), new THREE.Color('#7fa8e0')], [])
  const vegg = useVef({ a: '#c8564e', b: '#7a2430', tid: 2.4, hryf: 0.03, gljai: 0.4, tvihlida: true })
  /** Daufkyrningur rúllar eftir æðinni og skríður út í vefinn. Þeir sem adenósínið heldur aftur fara fram hjá. */
  const stada = (i: number, t: number, o: THREE.Object3D) => {
    const u = (i / NF + t * 0.045) % 1, X = 0.9 + 3.9 * slembi(i, 1060), Y = -0.6 + 3.2 * slembi(i, 1061), ut = slembi(i, 1062) > 0.8 * L.current, x0 = -6.4 + 13.4 * Math.min(1, u * (ut ? 2.2 : 1)), xs = X - 0.6
    let x = x0, y = AED + 0.12 * Math.sin(t * 2 + i), s = Math.min(1, u * 12, (1 - u) * 10)
    if (ut && x0 > xs) { const u0 = (xs + 6.4) / 13.4 / 2.2, m = mjuk(u0, u0 + 0.22, u); x = lerp(xs, X, m) + 0.12 * Math.sin(t * 0.9 + i) * m; y = lerp(AED, Y, m) + 0.1 * Math.cos(t * 1.1 + i) * m }
    o.position.set(x, y, 0.45 + 0.3 * slembi(i, 1063)); o.rotation.set(0.2 * Math.sin(t + i), 0.3 * Math.sin(t * 0.7 + i), t * 0.25 + i); o.scale.setScalar(Math.max(0.001, s)); return y > -1.4
  }
  const O = useMemo(() => new THREE.Object3D(), [])
  return <group position={sima ? [0.05, 1.05, 0] : [0.7, 0.1, 0]} scale={sima ? 0.38 : 0.78}>
    <OpinFruma x={-3.5} y={1} w={4.3} h={3.9} a="#8a6aa0" b="#4a3460" himna="#c9a0d8" /><Kjarni p={[-4.4, 1.7, -0.7]} r={0.85} />
    {/* Opin æð neðst með glufum þar sem frumurnar skríða út */}
    <mesh material={vegg} position={[0.3, AED, 0]} rotation={[0, 0, Math.PI / 2]} raycast={() => null}><cylinderGeometry args={[0.85, 0.85, 14.4, 60, 1, true, Math.PI * 0.62, Math.PI * 0.95]} /></mesh>
    <Agnir n={36} litur="#c9242e" ljos={0.1} f={(i, t, o) => { const u = (slembi(i, 1064) + t * 0.05) % 1; o.position.set(-6.8 + u * 14, AED + (slembi(i, 1065) - 0.5) * 1.1, -0.25 + 0.3 * slembi(i, 1066)); o.rotation.set(t * 0.6 + i, i, 0); o.scale.set(0.24, 0.09, 0.24) }}><sphereGeometry args={[1, 18, 12]} /></Agnir>
    {/* Daufkyrningar: kjarni og glær frymi */}
    <Agnir n={NF} litur="#4a2f86" ljos={0.1} f={(i, t, o) => { stada(i, t, o); o.scale.multiplyScalar(0.33) }}><primitive object={kj} attach="geometry" /></Agnir>
    <Agnir n={NF} litur="#fff" gegn={0.5} lita={(_i, c) => { c.copy(li[0]).lerp(li[1], L.current) }} f={(i, t, o) => { stada(i, t, o); const k = 1 + 0.1 * (1 - L.current) * Math.sin(t * 5 + i); o.scale.set(o.scale.x * 0.42 * k, o.scale.y * 0.42 / k, o.scale.z * 0.42) }}><sphereGeometry args={[1, 28, 20]} /></Agnir>
    <Agnir n={120} litur={BOD} ljos={0.75} r={0.045} f={(i, t, o) => { if (slembi(i, 1067) < L.current * 0.95 || !stada(i % NF, t, O)) return false; const u = (slembi(i, 1068) + t * 0.35) % 1, a = slembi(i, 1069) * 6.283, r = 0.4 + u * 0.75; o.position.set(O.position.x + Math.cos(a) * r, O.position.y + Math.sin(a) * r, 0.75); o.scale.setScalar(O.scale.x * Math.min(1, (1 - u) * 3)) }} />
    {/* Lyfið með hala úr glútamínsýrum safnast fyrir í frumunni */}
    <Agnir n={9} litur={LYF} ljos={0.6} f={(i, t, o) => { if (L.current < 0.04) return false; o.position.set(-3.7 + (i % 3) * 0.72, 0.5 - Math.floor(i / 3) * 0.55 + 0.05 * Math.sin(t + i), 0.35); o.rotation.set(0.4, t * 0.4 + i, 0); o.scale.setScalar(1.3 * L.current) }}><octahedronGeometry args={[0.13, 0]} /></Agnir>
    <Agnir n={27} litur="#ffa87a" ljos={0.3} r={0.055} f={(i, t, o) => { if (L.current < 0.04) return false; const k = Math.floor(i / 3), j = i % 3; o.position.set(-3.7 + (k % 3) * 0.72 + 0.18 + j * 0.11, 0.5 - Math.floor(k / 3) * 0.55 + 0.05 * Math.sin(t + k) - 0.05 * Math.sin(t * 2 + j), 0.35); o.scale.setScalar(L.current) }} />
    {/* Adenósín frá frumunni og yfir á daufkyrningana */}
    <Agnir n={90} litur={ADEN} ljos={0.75} r={0.075} f={(i, t, o) => { if (slembi(i, 1070) > lerp(0.1, 1, L.current)) return false; const u = (slembi(i, 1071) + t * 0.1) % 1, y0 = -0.5 + 3 * slembi(i, 1072); o.position.set(lerp(-1.5, 5.2, u), y0 + 0.35 * Math.sin(u * 7 + i) - u * 0.6 * slembi(i, 1073), 0.55 + 0.3 * slembi(i, 1074)); o.scale.setScalar(Math.min(1, u * 10, (1 - u) * 5)) }} />
    <Agnir n={NF * 4} litur={ADEN} ljos={0.75} r={0.07} f={(i, t, o) => { const q = i % NF; if (L.current < 0.1 || !stada(q, t, O)) return false; const a = 1.57 * Math.floor(i / NF) + q + t * 0.2; o.position.set(O.position.x + Math.cos(a) * 0.4, O.position.y + Math.sin(a) * 0.4, O.position.z + 0.15); o.scale.setScalar(L.current * O.scale.x) }} />
    <Merki position={[-3.5, 3.35, 0.3]} texti="Fruma í bólgnum vef" flokkur="daufur" /><Merki position={[-4.6, AED - 0.3, 0.9]} texti="Æð" flokkur="daufur" />
    {lyf && <Merki position={[-2.95, -0.62, 0.5]} texti="Lyfið safnast fyrir" flokkur="" />}
    <Merki position={[2.7, 3.35, 0.6]} texti={lyf ? 'Fáir og rólegir' : 'Æstir daufkyrningar'} flokkur="fremst" />
  </group>
}

/* ---------- Lyfið í blóðinu og það sem geymist í frumunum, á einu ári ---------- */
const V = (n: number) => Array.from({ length: n + 1 }, (_, i) => (i / n) * 52), GEYMT = (w: number) => 1 - Math.exp(-w / 17.9)
export function Safnast({ gildi: v }: Hlutaeigindi) {
  const X = (w: number) => 12 + (w / 52) * 316, Y = (y: number) => 122 - y * 56
  return <svg viewBox="0 0 340 142" className="ferilgraf" role="img" aria-label="Í blóðinu rís lyfið og hverfur í hverri viku. Í frumunum safnast það upp og nær jafnvægi eftir um 40 vikur.">
    <text x="12" y="13" style={{ fill: '#8fc8ff' }}>Í blóðinu</text><path className="as" d="M12 46H328M12 122H328" />
    {Array.from({ length: 52 }, (_, i) => <path key={i} d={`M${X(i)},46L${X(i) + 0.4},20Q${X(i) + 1},44 ${X(i) + 2.6},46`} fill="none" stroke="#8fc8ff" strokeWidth="1.3" opacity={i <= v ? 1 : 0.3} />)}
    <text x="12" y="66" style={{ fill: LYF }}>Geymt í frumunum</text>
    <path d={V(60).map((w, i) => `${i ? 'L' : 'M'}${X(w)},${Y(GEYMT(w))}`).join('')} fill="none" stroke={LYF} strokeWidth="3" />
    <path d={`M${X(v)} 18V122`} stroke="#fff" strokeOpacity=".35" /><circle cx={X(v)} cy={Y(GEYMT(v))} r="6" fill={LYF} stroke="#120a14" strokeWidth="2" />
    <text x="12" y="138">Byrjun</text><text x="328" y="138" textAnchor="end">1 ár</text>
  </svg>
}
