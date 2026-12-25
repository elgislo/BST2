import { useMemo } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Hlutaeigindi, Senueigindi } from '../sena'
import { Kjarni, lerp, OpinFruma, type P3, Skurdur } from './sameiginlegt/grunnur'
import { Kurfa } from './sameiginlegt/kurfa'

const LYF = '#ffd24a', NA = '#ff9a5a', KA = '#b98aff', ALD = '#5fd8a0', BOD = '#7ce0ff'

/* ---------- Fruma í safnpíplu: þvagvökvi að ofan, blóð að neðan ---------- */
const GX = [-3.7, -2.35, -1, 1, 2.35, 3.7], EFT = [0, 1, 0, 0, 1, 0], DX = [-3.3, -1.55, 1.75, 3.5], DEFT = [0, 1, 1, 0], KX = [-0.35, 0.35], TOP = 2, BOT = -2.35, VID: P3 = [0.1, -0.25, 0.55]
const kurva = (k: P3[]) => new THREE.CatmullRomCurve3(k.map((p) => new THREE.Vector3(...p)))
export function Safnpipla({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.55), gong = useNet('mark-enac'), daela = useNet('mark-digoxin'), mr = useNet('mark-spironolakton')
  const em = useVef({ a: '#6fae7a', b: '#2a5a3a', tid: 2.4, hryf: 0.03 }), ek = useVef({ a: '#9a78d8', b: '#4c3488', tid: 2.4, hryf: 0.03 })
  /** Leið natríums í gegnum göng i og dælu j, og leið kalíums til baka. */
  const naL = useMemo(() => GX.map((x, i) => kurva([[x - 1.3, 3.9, 0.9], [x - 0.3, 3.5, 0.9], [x, 2.6, 0.75], [x, 1.3, 0.6], [lerp(x, DX[i % 2 ? 2 : 1], 0.7), -0.9, 0.7], [DX[EFT[i] ? (i < 3 ? 1 : 2) : i % 4], -2.1, 0.7], [DX[EFT[i] ? (i < 3 ? 1 : 2) : i % 4], -3.9, 0.8]])), [])
  const kaL = useMemo(() => DX.map((x, i) => kurva([[x + 0.3, -3.9, 0.8], [x + 0.2, -2.2, 0.75], [lerp(x, KX[i % 2], 0.4), -0.2, 1.15], [KX[i % 2], 1.2, 0.8], [KX[i % 2], 2.6, 0.7], [KX[i % 2] + 0.5, 3.7, 0.9], [KX[i % 2] + 1.9, 3.9, 0.9]])), [])
  const g = (i: number) => (EFT[i] ? 1 : 1 - L.current)
  return <group position={sima ? [0.3, 0.98, 0] : [0.95, 0.1, 0]} rotation={[0.1, 0, 0]} scale={sima ? 0.44 : 0.76}>
    <OpinFruma w={9.6} h={TOP - BOT} d={2} y={(TOP + BOT) / 2} a="#8a6a4c" b="#4a3524" himna="#d9b48a" /><Kjarni p={[0.1, -0.35, -0.65]} r={1.05} />
    {/* Göng og dælur hverfa úr himnunni þegar boðin vantar */}
    <Agnir n={6} litur="#3f93b0" ljos={0.06} f={(i, t, o) => { const s = g(i); if (s < 0.03) return false; o.position.set(GX[i], TOP + 0.35 - 1.1 * (1 - s), 0.35); o.rotation.y = i + 0.05 * Math.sin(t + i); o.scale.setScalar(0.5 * Math.min(1, s * 1.5)) }}><primitive object={gong.mark} attach="geometry" /></Agnir>
    <Agnir n={4} litur="#b8566e" ljos={0.06} f={(i, _t, o) => { const s = DEFT[i] ? 1 : 1 - L.current; if (s < 0.03) return false; o.position.set(DX[i], BOT + 0.1 + 0.8 * (1 - s), 0.3); o.rotation.set(0, 0, Math.PI); o.scale.setScalar(0.17 * Math.min(1, s * 1.5)) }}><primitive object={daela.mark} attach="geometry" /></Agnir>
    {KX.map((x) => <mesh key={x} material={ek} position={[x, TOP, 0.35]} raycast={() => null}><cylinderGeometry args={[0.2, 0.24, 0.75, 24]} /></mesh>)}
    {/* Viðtakinn við kjarnann og það sem situr í honum */}
    <group position={VID} scale={0.3}><mesh geometry={mr.mark} material={em} raycast={() => null} /><Skurdur g={mr.mark_flotur} litur="#a9cfae" /></group>
    <Agnir n={1} litur={ALD} ljos={0.8} r={0.17} f={(_, t, o) => { const s = 1 - L.current; if (s < 0.03) return false; o.position.set(VID[0], VID[1] - 0.22 - 1.4 * (1 - s), 1.4 + 0.02 * Math.sin(t * 2)); o.scale.setScalar(s) }} />
    <Agnir n={1} litur={LYF} ljos={0.35} f={(_, t, o) => { const s = L.current; if (s < 0.03) return false; o.position.set(VID[0], VID[1] - 0.22 - 1.4 * (1 - s), 1.42); o.rotation.set(0.4, t * 0.5, 0); o.scale.setScalar(s) }}><octahedronGeometry args={[0.24, 0]} /></Agnir>
    {/* Boð úr kjarnanum upp að göngunum */}
    <Agnir n={42} litur={BOD} ljos={0.8} r={0.07} f={(i, t, o) => { if ((i + 0.5) / 42 > lerp(1, 0.12, L.current)) return false; const u = (slembi(i, 1290) + t * 0.16) % 1, x = GX[i % 6]; o.position.set(lerp(VID[0], x, mjuk(0, 1, u)) + 0.08 * Math.sin(t * 2 + i), lerp(0.2, TOP - 0.45, u), 0.7); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    {/* Natríum inn um göngin eða áfram með þvagvökvanum */}
    <Agnir n={60} litur={NA} ljos={0.5} r={0.12} f={(i, t, o) => { const c = i % 6, s = g(c); if (s < 0.05) return false; const u = (slembi(i, 1291) + t * 0.1) % 1; naL[c].getPoint(u, o.position); o.scale.setScalar(Math.min(1, u * 10, (1 - u) * 10) * s) }} />
    <Agnir n={52} litur={NA} ljos={0.5} r={0.12} f={(i, t, o) => { if ((i + 0.5) / 52 > lerp(0.2, 1, L.current)) return false; const u = (slembi(i, 1292) + t * 0.07) % 1; o.position.set(-5 + 10 * u, 3.25 + 0.95 * slembi(i, 1293), 0.4 + 0.8 * slembi(i, 1294)); o.scale.setScalar(Math.min(1, u * 10, (1 - u) * 10)) }} />
    {/* Kalíum út um göng sín eða kyrrt í blóðinu */}
    <Agnir n={32} litur={KA} ljos={0.6} r={0.12} f={(i, t, o) => { const c = i % 4; if ((i + 0.5) / 32 > lerp(1, 0.2, L.current)) return false; const u = (slembi(i, 1295) + t * 0.09) % 1; kaL[DEFT[c] ? c : L.current > 0.5 ? (c ? 2 : 1) : c].getPoint(u, o.position); o.scale.setScalar(Math.min(1, u * 10, (1 - u) * 10)) }} />
    <Agnir n={34} litur={KA} ljos={0.6} r={0.12} f={(i, t, o) => { if ((i + 0.5) / 34 > lerp(0.2, 1, L.current)) return false; const u = (slembi(i, 1296) + t * 0.03) % 1; o.position.set(-5 + 10 * u, -3.4 - 0.75 * slembi(i, 1297), 0.4 + 0.8 * slembi(i, 1298)); o.scale.setScalar(Math.min(1, u * 10, (1 - u) * 10)) }} />
    <Merki position={[-4.1, sima ? 4.75 : 4.5, 0.9]} texti="Þvagvökvi" flokkur="daufur" /><Merki position={[-4.3, -3.75, 0.9]} texti="Blóð" flokkur="daufur" />
    <Merki position={[2.35, 2.55, 0.9]} hlid={sima ? 40 : 70} texti={lyf ? 'Fá natríumgöng' : 'Mörg natríumgöng'} flokkur="lina fremst" />
    {!sima && <Merki position={[1.75, -2.2, 0.9]} hlid={70} texti="Natríum-kalíumdæla" flokkur="lina" />}
    <Merki position={[VID[0] + 0.3, VID[1] - 0.3, 1.5]} hlid={sima ? -50 : -90} texti={lyf ? 'Lyfið situr í viðtakanum' : 'Aldósterón í viðtaka'} flokkur="lina" />
  </group>
}

/* ---------- Þrír skyldir viðtakar. Lyfið passar best í einn en slæðist í hina. ---------- */
const HX = [-3.9, 0, 3.9], SV: [number, number][] = [[-0.95, 0.85], [0.95, 0.85], [0, -1.05]], SETNIR = [3, 1, 1], LITIR = [['#6fae7a', '#2a5a3a', '#a9cfae'], ['#7f9bd6', '#36477f', '#b0c0e4'], ['#c987b0', '#6e3560', '#e0b4d0']], HORM = [ALD, '#6ab8ff', '#ff8ad0']
const NOFN = ['Aldósterónviðtaki', 'Andrógenviðtaki', 'Prógesterónviðtaki'], STUTT = ['Aldósterón', 'Andrógen', 'Prógesterón'], VASI: P3[] = [[0, -0.73, 0.54], [0, -0.27, 0.8], [-0.57, 0.16, 0.68]]
export function Systkini({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.7), g = [useNet('mark-spironolakton'), useNet('mark-androgen'), useNet('mark-pillan')]
  const e = [useVef({ a: LITIR[0][0], b: LITIR[0][1], tid: 2.4, hryf: 0.03 }), useVef({ a: LITIR[1][0], b: LITIR[1][1], tid: 2.4, hryf: 0.03 }), useVef({ a: LITIR[2][0], b: LITIR[2][1], tid: 2.4, hryf: 0.03 })]
  const s = (h: number, j: number) => (j < SETNIR[h] ? L.current : 0), K = 0.4, stad = (h: number, j: number, o: THREE.Object3D, z: number) => o.position.set(HX[h] + SV[j][0] + VASI[h][0] * K, SV[j][1] + VASI[h][1] * K, VASI[h][2] * K + z)
  return <group position={sima ? [0.3, 1, 0] : [0.95, 0.1, 0]} scale={sima ? 0.45 : 0.69}>
    {HX.map((x, h) => SV.map((p, j) => <group key={`${h}${j}`} position={[x + p[0], p[1], 0]} scale={K}><mesh geometry={g[h].mark} material={e[h]} raycast={() => null} /><Skurdur g={g[h].mark_flotur} litur={LITIR[h][2]} /></group>))}
    {HX.map((x, h) => <Agnir key={x} n={3} litur={HORM[h]} ljos={0.6} r={0.19} f={(j, t, o) => { const q = 1 - s(h, j); if (q < 0.03) return false; stad(h, j, o, 0.35 + 0.02 * Math.sin(t * 2 + j)); o.scale.setScalar(q) }} />)}
    {HX.map((x, h) => <Agnir key={x} n={8} litur={HORM[h]} ljos={0.5} r={0.13} f={(i, t, o) => { o.position.set(x + (slembi(i + h * 9, 1299) - 0.5) * 3.2 + 0.15 * Math.sin(t * 0.7 + i), 2.55 + 0.8 * slembi(i + h * 9, 1300) + 0.1 * Math.cos(t + i), 0.5) }} />)}
    <Agnir n={9} litur="#f0b41e" ljos={0.12} f={(i, t, o) => { const h = Math.floor(i / 3), j = i % 3, q = s(h, j); if (q < 0.03) return false; stad(h, j, o, 0.38); o.position.y += 2 * (1 - q); o.rotation.set(0.4, t * 0.5 + i, 0); o.scale.setScalar(q) }}><octahedronGeometry args={[0.27, 0]} /></Agnir>
    {HX.map((x, h) => <Merki key={x} position={[x, sima ? -3 : -2.75, 0.6]} texti={sima ? STUTT[h] : NOFN[h]} flokkur={lyf && !h ? 'fremst' : ''} />)}
  </group>
}

/* Lyfið helmingast á 1,6 tímum en virku efnin úr því á um 16,5 tímum. */
const SPIR = (t: number) => (t < 1 ? 0.85 * mjuk(0, 1, t) : 0.85 * Math.exp((-Math.LN2 * (t - 1)) / 1.6)), VIRK = (t: number) => 0.95 * (Math.exp((-Math.LN2 * t) / 16.5) - Math.exp(-0.9 * t))
export const Dagur = ({ gildi: v }: Hlutaeigindi) => <Kurfa v={v} max={15.5} linur={[{ f: SPIR, litur: LYF, nafn: 'Spírónólaktón' }, { f: VIRK, litur: ALD, nafn: 'Virk efni úr því' }]} lysing="Spírónólaktón nær hámarki eftir um klukkutíma og hverfur á nokkrum tímum. Virku efnin sem lifrin býr til úr því endast fram á næsta dag" vinstri="8:00" haegri="23:30" />
