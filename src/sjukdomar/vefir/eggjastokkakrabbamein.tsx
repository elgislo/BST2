import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Gluggi, hnudur } from './sameiginlegt/gluggi'

/** ko: mein í kögri. ae: æxli á eggjastokkum. sa: hnútar á lífhimnu og netju. vo: vökvi í kviðarholi. lag: frumur hrannast upp í glugganum. los: klasar losna. li: líffærin eru á sínum stað. le: eggjaleiðararnir. af: leifar eftir aðgerð. pa: PARP-hemill. */
const STIG = [
  { ko: 0, ae: 0, sa: 0, vo: 0, lag: 0, los: 0, li: 1, le: 1, af: 0, pa: 0, merki: 'Kögur eggjaleiðarans', nar: 'Ein röð með bifhárum' },
  { ko: 0.55, ae: 0, sa: 0, vo: 0, lag: 0.55, los: 0, li: 1, le: 1, af: 0, pa: 0, merki: 'Lítið mein í kögri', nar: 'Frumur hrannast upp' },
  { ko: 0.8, ae: 0.6, sa: 0, vo: 0, lag: 1, los: 0.35, li: 1, le: 1, af: 0, pa: 0, merki: 'Æxli á eggjastokki', nar: 'Klasar losna' },
  { ko: 1, ae: 0.95, sa: 0.75, vo: 0.12, lag: 1, los: 1, li: 1, le: 1, af: 0, pa: 0, merki: 'Hnútar á lífhimnu', nar: 'Klasar losna og berast burt' },
  { ko: 1, ae: 1.25, sa: 1, vo: 1, lag: 1, los: 1, li: 1, le: 1, af: 0, pa: 0, merki: 'Vökvi í kviðarholi', nar: 'Klasar losna og berast burt' },
  { ko: 0, ae: 0, sa: 0, vo: 0, lag: 1, los: 0, li: 0, le: 0, af: 1, pa: 0, merki: 'Örsmáar leifar', nar: 'Stakar frumur geta orðið eftir' },
  { ko: 0, ae: 0, sa: 0, vo: 0, lag: 1, los: 0, li: 0, le: 0, af: 0.25, pa: 1, merki: 'Leifarnar halda aftur af sér', nar: 'Frumur með bilað BRCA deyja' },
  { ko: 0, ae: 0, sa: 0, vo: 0, lag: 0, los: 0, li: 1, le: 0, af: 0, pa: 0, merki: 'Eggjastokkarnir eru áfram', nar: 'Þekjan er farin með leiðaranum' },
]
const PI = Math.PI, RX = 3.0, RY = 2.95, K = 0.4, UY = -0.2
/** Hnútar á eggjastokkunum: x, y og stærð í hnitum líkansins. z finnst með geisla. */
const AEXLI: P3[] = [[-3.7, 0.2, 1.05], [-4.6, 0.75, 0.7], [-2.9, -0.5, 0.75], [-4.2, -0.75, 0.7], [-3.3, 1.0, 0.6], [3.6, 0.2, 0.8], [4.4, -0.4, 0.55], [3.0, 0.7, 0.5]]
/** Sæti á lífhimnunni aftan við líffærin og á stóru netju. */
const SAETI = Array.from({ length: 46 }, (_, i) => { const w = slembi(i, 1) * 2 * PI, r = 0.62 + 0.3 * slembi(i, 2); return i % 2 ? { p: [Math.cos(w) * RX * r, Math.min(1.1, Math.sin(w) * RY * r)] as const, n: false, r: 0.06 + 0.1 * slembi(i, 5) } : { p: [lerp(-2.0, 2.0, slembi(i, 3)), lerp(1.15, 2.35, slembi(i, 4))] as const, n: true, r: 0.07 + 0.1 * slembi(i, 5) } })
const LEIFAR = [[-1.7, -0.5], [1.4, -1.5], [0.4, 0.7], [-0.6, -1.9], [1.9, 0.3]] as const
const skalz = (x: number, y: number) => -1.55 * Math.sqrt(Math.max(0, 1 - (x / RX) ** 2 - (y / RY) ** 2))
const NC = 13, LOG = 4, FR = Array.from({ length: NC * LOG }, (_, i) => { const d = i % NC, l = Math.floor(i / NC); return { x: -0.78 + (d + (l % 2) * 0.5) * 0.13 + 0.02 * (slembi(i, 1) - 0.5), l, m: slembi(i, 2) } })
/** Þykktin á netjunni á hverjum stað. */
const fita = (x: number, y: number) => 0.07 * Math.sin(x * 4.1 + 2.1 * Math.sin(y * 2.7 + x)) * Math.cos(y * 5.3 + 1.7 * Math.sin(x * 2.3)) + 0.045 * Math.sin(x * 9.7 + 1.9 * Math.cos(y * 6.1)) * Math.sin(y * 11.3 + 1.6 * Math.sin(x * 5.7)) + 0.02 * Math.sin(x * 21 + y * 17)
/** Leg, eggjastokkar og eggjaleiðarar í kviðarholinu. Frumur losna og sá sér á lífhimnu og stóru netju. */
export function Saning({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), g = useNet('kven')
  const KO = useMjukt(a.ko, 0.6), AE = useMjukt(a.ae, 0.5), SA = useMjukt(a.sa, 0.4), VO = useMjukt(a.vo, 0.4), LAG = useMjukt(a.lag, 0.5), LOS = useMjukt(a.los, 0.7), LI = useMjukt(a.li, 1.2), LE = useMjukt(a.le, 1.2), AF = useMjukt(a.af, 0.8), PA = useMjukt(a.pa, 0.5), T = useRef(0), lif = useRef<THREE.Group>(null), leid = useRef<THREE.Group>(null), net = useRef<THREE.Group>(null), vatn = useRef<THREE.Mesh>(null)
  const leg = useVef({ a: '#c85f66', b: '#8f3440', tid: 1.6, hryf: 0.015 }), leidari = useVef({ a: '#d9807c', b: '#a84c56', tid: 2, hryf: 0.01, gljai: 0.6 }), kogur = useVef({ a: '#d8707c', b: '#a03c50', tid: 4, hryf: 0.012, gljai: 0.7 }), stokk = useVef({ a: '#dcc0a4', b: '#b48470', tid: 2, hryf: 0.012 }), bond = useVef({ a: '#c89880', b: '#94604c', tid: 3, hryf: 0.01 }), skal = useVef({ a: '#8c4a50', b: '#5a2a34', tid: 2.4, hryf: 0.012, gljai: 0.5, tvihlida: true }), netja = useVef({ a: '#d0a048', b: '#9c6c2c', tid: 4, hryf: 0.02, gljai: 0.6, tvihlida: true }), mein = useVef({ a: '#b888b8', b: '#7a4c80', tid: 3.5, hryf: 0.05, gljai: 0.5 })
  const heil = useVef({ a: '#d08a90', b: '#96505c', tid: 4, hryf: 0.03, gljai: 0.4 }), ill = useVef({ a: '#b080b8', b: '#704880', tid: 4, hryf: 0.04, gljai: 0.4 }), kj = useVef({ a: '#5a2f6e', b: '#341444', tid: 5, hryf: 0.03 }), undir = useVef({ a: '#a86058', b: '#74383c', tid: 3, hryf: 0.02 })
  const M = useMemo(() => ({ vatn: new THREE.MeshPhysicalMaterial({ color: '#d8b040', roughness: 0.25, clearcoat: 0.8, envMapIntensity: 0.5, transparent: true, opacity: 0.34, depthWrite: false, side: THREE.DoubleSide }), har: new THREE.MeshPhysicalMaterial({ color: '#d8a8a0', roughness: 0.5, envMapIntensity: 0.4 }) }), [])
  const G = useMemo(() => {
    const skalin = new THREE.SphereGeometry(1, 70, 44, PI, PI).scale(RX, RY, 1.55)
    const n = new THREE.PlaneGeometry(1, 1, 90, 50), P = n.attributes.position; for (let i = 0; i < P.count; i++) { const u = P.getX(i), v = 0.5 - P.getY(i), x = u * lerp(3.6, 4.7, Math.sin(v * PI * 0.8)), y = 2.55 - v * (1.55 + 0.16 * Math.sin(u * 13) + 0.1 * Math.sin(u * 29 + 1)); P.setXYZ(i, x, y, 0.1 - 0.45 * u * u + fita(x, y)) } n.computeVertexNormals()
    const geisli = new THREE.Raycaster(), hluti = new THREE.Mesh(g.stokkur_heill, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })), ae = AEXLI.map(([x, y]) => { geisli.set(new THREE.Vector3(x, y, 9), new THREE.Vector3(0, 0, -1)); return geisli.intersectObject(hluti)[0]?.point.z ?? -0.6 })
    const kq = g.kogur_ut.attributes.position, ks = Array.from({ length: 18 }, (_, i) => { const k = Math.floor(slembi(i, 14) * kq.count); return [kq.getX(k), kq.getY(k), kq.getZ(k)] as P3 })
    return { skalin, n, ae, ks, hn: hnudur(1), hn2: hnudur(2.4), kula: new THREE.SphereGeometry(1, 20, 16), fr: new THREE.IcosahedronGeometry(1, 4), vatn: new THREE.PlaneGeometry(1, 1, 60, 30), har: new THREE.CapsuleGeometry(0.0055, 0.11, 4, 6).translate(0, 0.06, 0) }
  }, [g])
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const t = T.current
    const fela = (r: THREE.Group | null, q: number, e: THREE.Material[]) => { if (r) { r.visible = q > 0.03; r.scale.setScalar(Math.max(0.001, lerp(0.75, 1, q))); r.position.z = 2.6 * (1 - q) } for (const m of e) { m.transparent = q < 0.98; m.opacity = q } }
    fela(lif.current, LI.current, [leg, stokk, bond]); fela(leid.current, LE.current, [leidari, kogur]); fela(net.current, LI.current, [netja])
    const w = vatn.current; if (w) { const q = VO.current; w.visible = q > 0.02; const yb = -RY * 0.97, yt = lerp(yb, 1.0, q), P = G.vatn.attributes.position; for (let j = 0; j <= 30; j++) for (let i = 0; i <= 60; i++) { const v = 1 - j / 30, u = i / 30 - 1, y0 = lerp(yb, yt, v), x = u * RX * 0.985 * Math.sqrt(Math.max(0, 1 - (y0 / RY) ** 2)); P.setXYZ(j * 61 + i, x, y0 + v ** 6 * 0.045 * Math.sin(x * 3 + t * 1.6), 0.35 * (1 - u * u)) } P.needsUpdate = true; G.vatn.computeVertexNormals() }
  })
  const virk = stig || s, IP: P3 = sima ? [-0.2, -4.6, 0] : [4.4, 0.3, 0], IK = sima ? 1.14 : 1.08
  /** Frumur í þekjunni. Neðsta röðin er heilbrigð í fyrstu og svo bætast lög ofan á. Eftir aðgerð verða fáar eftir. */
  const fruma = (i: number, o: THREE.Object3D, t: number) => {
    const f = FR[i], burt = a.li && !a.le ? 1 - LE.current : 0, eftir = mjuk(0.3, 0.9, 1 - LI.current), m = f.l * 0.2 + f.m * 0.15
    const q = (f.l ? mjuk(m, m + 0.2, LAG.current) : 1) * (1 - burt) * (i % 4 ? 1 - eftir : 1) * (1 - PA.current * (0.35 + 0.65 * mjuk(0, 1, Math.sin(t * 0.5 + i) * 0.5 + 0.5)))
    if (q < 0.04) return 0
    const y = -0.42 + f.l * 0.19 - 0.12 * f.x * f.x; if (Math.hypot(f.x, y) > 0.86) return 0
    o.position.set(f.x, y + 0.006 * Math.sin(t + i), 0.06 + 0.02 * (i % 3)); o.rotation.z = LAG.current * 0.5 * (f.m - 0.5); return q
  }
  const illt = (i: number) => mjuk(0.1 + 0.35 * FR[i].m, 0.3 + 0.35 * FR[i].m, LAG.current)
  const sjast = (i: number) => mjuk((i / SAETI.length) * 0.65, (i / SAETI.length) * 0.65 + 0.3, SA.current)
  return <group position={sima ? [-0.12, 2.85, 0] : [-0.3, 0.1, 0]} scale={sima ? 0.7 : 0.95}>
    <mesh geometry={G.skalin} material={skal} raycast={() => null} />
    <group ref={net}><mesh geometry={G.n} material={netja} raycast={() => null} /></group>
    <group position={[0, UY, -0.05]} scale={K}>
      <group ref={lif}><mesh geometry={g.leg_heilt} material={leg} raycast={() => null} /><mesh geometry={g.stokkur_heill} material={stokk} raycast={() => null} /><mesh geometry={g.stokkbond_ut} material={bond} raycast={() => null} /></group>
      <group ref={leid}><mesh geometry={g.leidarar_heilir} material={leidari} raycast={() => null} /><mesh geometry={g.kogur_ut} material={kogur} raycast={() => null} /></group>
      <Eintok n={G.ks.length} geo={G.fr} efni={mein} f={(i, o, t) => { const q = mjuk((i / 18) * 0.6, (i / 18) * 0.6 + 0.3, KO.current) * LE.current; if (q < 0.03) return false; o.position.set(...G.ks[i]); o.rotation.set(i, i * 2, 0); o.scale.setScalar((0.16 + 0.14 * slembi(i, 6)) * q * (1 + 0.04 * Math.sin(t * 1.4 + i))) }} />
      <Eintok n={AEXLI.length} geo={G.hn} efni={mein} f={(i, o, t) => { const q = mjuk((i / 8) * 0.55, (i / 8) * 0.55 + 0.6, AE.current) * lerp(0.75, 1.35, mjuk(0.5, 1.3, AE.current)) * LI.current; if (q < 0.03) return false; const [x, y, r] = AEXLI[i]; o.position.set(x, y, G.ae[i] + 0.05); o.rotation.set(i * 1.3, i * 2, i); o.scale.setScalar(r * q * (1 + 0.012 * Math.sin(t * 1.6 + i))) }} />
    </group>
    <Eintok n={SAETI.length} geo={G.hn2} efni={mein} f={(i, o, t) => { const b = SAETI[i], q = sjast(i) * (b.n ? LI.current : 1); if (q < 0.03) return false; const [x, y] = b.p; o.position.set(x, y, b.n ? 0.1 - 0.45 * (x / 4.2) ** 2 + fita(x, y) + 0.03 : skalz(x, y) + 0.05); o.rotation.set(i, i * 2, 0); o.scale.setScalar(b.r * 1.25 * q * (1 + 0.02 * Math.sin(t * 1.5 + i))) }} />
    <Eintok n={LEIFAR.length} geo={G.fr} efni={mein} f={(i, o, t) => { const q = AF.current * (1 - LI.current); if (q < 0.03) return false; const [x, y] = LEIFAR[i]; o.position.set(x, y, skalz(x, y) + 0.06); o.scale.setScalar(0.085 * q * (1 + 0.05 * Math.sin(t * 2 + i))) }} />
    {/* Klasar á leið frá eggjastokkunum */}
    <Agnir n={70} litur="#c890cc" ljos={0.3} f={(i, t, o) => { if (slembi(i, 7) > LOS.current * LI.current * 0.9) return false; const b = SAETI[(i * 5) % SAETI.length], m = AEXLI[i % 7], q = (slembi(i, 8) + t * 0.06) % 1, z1 = b.n ? 0.35 : skalz(b.p[0], b.p[1]) + 0.12; o.position.set(lerp(m[0] * K, b.p[0], q) + 0.14 * Math.sin(q * 8 + i), lerp(m[1] * K + UY, b.p[1], q) + 0.2 * Math.sin(q * PI), lerp(0.25, z1, q) + 0.5 * Math.sin(q * PI)); o.rotation.set(t * 0.4 + i, i, 0); o.scale.setScalar((0.035 + 0.03 * slembi(i, 9)) * Math.min(1, q * 9, (1 - q) * 9)) }}><icosahedronGeometry args={[1, 1]} /></Agnir>
    <mesh ref={vatn} geometry={G.vatn} material={M.vatn} position={[0, 0, 0.55]} scale={[0.95, 0.955, 1]} renderOrder={4} frustumCulled={false} raycast={() => null} />
    <Gluggi p={IP} k={IK} sima={sima}>
      <Eintok n={90} geo={G.fr} efni={undir} kyrr f={(i, o) => { const y = lerp(-0.9, -0.56, slembi(i, 12)), b = Math.sqrt(0.86 - y * y); o.position.set(lerp(-b, b, slembi(i, 11)), y, -0.02); if (Math.hypot(o.position.x, y) > 0.9) return false; o.scale.set(0.12, 0.07, 0.05) }} />
      {[heil, ill].map((e, m) => <Eintok key={m} n={FR.length} geo={G.fr} efni={e} f={(i, o, t) => { const q = fruma(i, o, t), v = illt(i); if (!q || (m ? v < 0.5 : v >= 0.5)) return false; if (m) o.scale.set(0.086 * q, 0.11 * q, 0.07 * q); else o.scale.set(0.07 * q, 0.15 * q, 0.07 * q) }} />)}
      <Eintok n={FR.length} geo={G.kula} efni={kj} f={(i, o, t) => { const q = fruma(i, o, t); if (!q) return false; const v = illt(i); o.position.z += 0.07; o.position.y -= 0.04 * (1 - v); const r = lerp(0.031, 0.052, v) * q; o.scale.set(r, r * lerp(1.4, 1.05, v), 0.02) }} />
      {/* Bifhárin hverfa þegar frumurnar breytast */}
      <Eintok n={NC * 5} geo={G.har} efni={M.har} f={(i, o, t) => { const f = FR[Math.floor(i / 5)], q = (1 - mjuk(0.05, 0.3, LAG.current)) * LE.current; if (q < 0.04) return false; const x = f.x + ((i % 5) - 2) * 0.022, y = -0.29 - 0.12 * f.x * f.x; if (Math.hypot(x, y) > 0.84) return false; o.position.set(x, y, 0.08); o.rotation.z = 0.45 * Math.sin(t * 5 - f.x * 6); o.scale.setScalar(q) }} />
      <Eintok n={35} geo={G.fr} efni={ill} f={(i, o, t) => { const k = Math.floor(i / 5); if (slembi(k, 15) > LOS.current * 1.1) return false; const q = (slembi(k, 16) + t * 0.055) % 1, w = (i % 5) * 1.26 + t * 0.3; o.position.set(lerp(-0.45, 0.45, slembi(k, 17)) + 0.12 * Math.sin(t * 0.5 + k) + Math.cos(w) * 0.06, lerp(0.15, 0.82, q) + Math.sin(w) * 0.06, 0.14); if (Math.hypot(o.position.x, o.position.y) > 0.88) return false; o.scale.setScalar(0.058 * Math.min(1, q * 6, (1 - q) * 6)) }} />
      <Agnir n={40} litur="#5ad0c0" ljos={0.5} r={0.02} f={(i, t, o) => { if (slembi(i, 18) > PA.current) return false; const q = (slembi(i, 19) + t * 0.15) % 1, x = lerp(-0.62, 0.62, slembi(i, 20)); o.position.set(x, lerp(0.7, -0.3, q), 0.2); if (Math.hypot(x, o.position.y) > 0.88) return false; o.scale.setScalar(Math.min(1, q * 8, (1 - q) * 8)) }} />
    </Gluggi>
    <Merki position={[0, -2.72, 0.8]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
    {a.li > 0 && <Merki position={[-1.7, 2.15, 0.4]} texti="Stóra netja" flokkur="daufur" />}{a.li > 0 && !sima && <Merki position={[1.55, -0.35, 0.3]} texti="Eggjastokkur" flokkur="daufur" />}{a.li > 0 && <Merki position={[0, -1.1, 0.8]} texti="Leg" flokkur="daufur" />}
    <Merki position={[IP[0], IP[1] - (sima ? 1.14 : 1.24) * IK, 0.4]} texti={a.nar} flokkur={virk ? '' : 'daufur'} />
  </group>
}
