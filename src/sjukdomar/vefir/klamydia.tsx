import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'

/** sm: smitkorn fyrir utan frumuna. bo: stærð bólunnar inni í frumunni. ne: fjölgunarformið sem skiptir sér. ny: ný smitkorn í bólunni. ro: fruman rofnar. da: daufkyrningar. up: hve langt upp sýkingin er komin. bl: bólga. or: örvefur í eggjaleiðurum. eg: egg á ferð. */
const STIG = [
  { sm: 0, bo: 0, ne: 0, ny: 0, ro: 0, da: 0, up: 0, bl: 0, or: 0, merki: 'Heilbrigð fruma', nd: 'Greið leið fyrir eggið' },
  { sm: 1, bo: 0.2, ne: 0.05, ny: 0, ro: 0, da: 0, up: 0.12, bl: 0.05, or: 0, merki: 'Bakterían smýgur inn', nd: 'Leghálsinn sýkist fyrst' },
  { sm: 0.15, bo: 0.75, ne: 1, ny: 0.05, ro: 0, da: 0.2, up: 0.35, bl: 0.35, or: 0, merki: 'Hún skiptir sér í bólu', nd: 'Oftast án einkenna' },
  { sm: 1, bo: 1, ne: 0.15, ny: 1, ro: 1, da: 1, up: 1, bl: 1, or: 0.1, merki: 'Bakteríurnar losna út', nd: 'Sýkingin getur farið upp' },
  { sm: 0.1, bo: 0, ne: 0, ny: 0, ro: 0, da: 0.15, up: 0, bl: 0.15, or: 1, merki: 'Bifhár vantar', nd: 'Örvefur lokar leiðinni' },
  { sm: 0, bo: 0.05, ne: 0, ny: 0, ro: 0, da: 0, up: 0, bl: 0.05, or: 0, merki: 'Bakteríurnar eru farnar', nd: 'Leiðin er enn greið' },
]
type P3 = [number, number, number]
const kr = (p: P3[]) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)))
/** Leiðin upp úr leggöngum, í gegnum legháls og leg og út í eggjaleiðarana. */
const UPP = [1, -1].map((h) => kr(([[0.02, -7.6, 0.14], [0.05, -5.4, 0.14], [0.25, -3.4, 0.14], [0.8, -1.7, 0.14], [2.2, -1, 0.12], [3.4, -0.98, 0.12], [4.4, -0.65, 0.12], [5.2, 0.3, 0.12], [5.7, 1.7, 0.12]] as P3[]).map(([x, y, z]) => [x * h, y, z] as P3)).getSpacedPoints(240))
/** Eggið fer hina leiðina, frá eggjastokki og inn í leg. */
const EGG = kr([[4.7, 2.9, 0.25], [5.3, 2.75, 0.2], [5.72, 1.7, 0.2], [5.2, 0.3, 0.2], [4.4, -0.65, 0.2], [3.4, -0.98, 0.2], [2.2, -1, 0.2], [1, -1.35, 0.2], [0.3, -2.4, 0.2]])
const ORAR: P3[] = [[4.15, -0.78, 0.18], [-4.15, -0.78, 0.18], [5.35, 0.62, 0.18], [-5.35, 0.62, 0.18]]
const BX = -0.05, BY = 0.35, NH = 11
export function Frumubolan({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), g = useNet('kven'), bf = useNet('blodfrumur'), SM = useMjukt(a.sm, 0.8), BO = useMjukt(a.bo, a.bo < 0.1 ? 2 : 0.5), NE = useMjukt(a.ne, 0.6), NY = useMjukt(a.ny, a.ny ? 0.6 : 3), RO = useMjukt(a.ro, 0.5), DA = useMjukt(a.da, 0.6), UP = useMjukt(a.up, a.up ? 0.4 : 2), BL = useMjukt(a.bl, 0.5), OR = useMjukt(a.or, 0.5), T = useRef(0), bola = useRef<THREE.Mesh>(null)
  const fruma = useVef({ a: '#c8847c', b: '#94504e', tid: 3, hryf: 0.008, gljai: 0.6 }), grunnur = useVef({ a: '#a85a68', b: '#74384a', tid: 5, hryf: 0.01, gljai: 0.4 }), kjarni = useVef({ a: '#7a4a9a', b: '#46246a', tid: 4, hryf: 0.02, gljai: 0.6 }), netk = useVef({ a: '#4a9a5a', b: '#1e5a34', tid: 5, hryf: 0.02, gljai: 0.8 }), neu = useVef({ a: '#c0aed4', b: '#806ca0', tid: 4, hryf: 0.02, gljai: 0.4 })
  const leg = useVef({ a: '#c85f66', b: '#8f3440', tid: 1.6, hryf: 0.015 }), legF = useVef({ a: '#d98a88', b: '#b05a60', tid: 2, hryf: 0.004, gljai: 0.35, brun: 0 }), slima = useVef({ a: '#c02a36', b: '#7a1424', tid: 3, hryf: 0.012, gljai: 0.8, tvihlida: true }), leidari = useVef({ a: '#d9807c', b: '#a84c56', tid: 2, hryf: 0.01, gljai: 0.6 }), leidF = useVef({ a: '#eda8a0', b: '#cf7f80', tid: 3, hryf: 0.01, gljai: 0.35, brun: 0, tvihlida: true }), stokk = useVef({ a: '#ecd0b4', b: '#c9927c', tid: 2, hryf: 0.012, tvihlida: true }), gong = useVef({ a: '#c8707a', b: '#94404c', tid: 2, hryf: 0.01, tvihlida: true }), orv = useVef({ a: '#d8c8b0', b: '#a08a74', tid: 5, hryf: 0.02, gljai: 0.3 })
  const e = useMemo(() => { const P = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.3, clearcoat: 0.8, envMapIntensity: 0.4, ...x }); return { innra: P('#5e2a30', { roughness: 0.8, clearcoat: 0.1 }), bola: P('#a8c8b0', { transparent: true, opacity: 0.2, roughness: 0.1, clearcoat: 1, depthWrite: false }), har: P('#e0b0a4', { roughness: 0.5 }), inn: P('#b04650', { side: THREE.DoubleSide, roughness: 0.4 }), egg: P('#e8c868', { emissive: '#6a4a10', emissiveIntensity: 0.35 }) } }, []), LIT = useMemo(() => ({ h: new THREE.Color('#b04650'), b: new THREE.Color('#ff2030') }), [])
  const G = useMemo(() => {
    const f = new THREE.Shape(); f.moveTo(-0.85, -1.75); f.quadraticCurveTo(-1, -1.75, -1, -1.5); f.lineTo(-1.02, 1.45); f.quadraticCurveTo(-1, 1.72, -0.8, 1.74); f.lineTo(0.8, 1.74); f.quadraticCurveTo(1, 1.72, 1.02, 1.45); f.lineTo(1, -1.5); f.quadraticCurveTo(1, -1.75, 0.85, -1.75); f.closePath()
    const gat = new THREE.Path(); for (let i = 0; i <= 60; i++) { const h = (i / 60) * Math.PI * 2, x = Math.cos(h), y = Math.sin(h), px = 0.88 * Math.sign(x) * Math.abs(x) ** 0.55, py = 1.58 * Math.sign(y) * Math.abs(y) ** 0.42; if (i) gat.lineTo(px, py); else gat.moveTo(px, py) } f.holes.push(gat)
    return { skel: new THREE.ExtrudeGeometry(f, { depth: 1.1, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.07, bevelSegments: 5, curveSegments: 20 }).translate(0, 0, -1.05), bak: new THREE.PlaneGeometry(1.96, 3.4), fruma: new RoundedBoxGeometry(0.98, 3.3, 1.05, 6, 0.24), kula: new THREE.SphereGeometry(1, 26, 18), stor: new THREE.SphereGeometry(1, 56, 40), har: new THREE.CapsuleGeometry(0.017, 0.4, 4, 8).translate(0, 0.22, 0), thrad: new THREE.CapsuleGeometry(0.05, 0.8, 4, 8) }
  }, [])
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const t = T.current, k = BO.current * (1 + 0.012 * Math.sin(t * 1.3)); if (bola.current) { bola.current.visible = k > 0.03; bola.current.scale.set(0.8 * k, 1 * k, 0.5 * k) }
    e.inn.color.copy(LIT.h).lerp(LIT.b, BL.current * (0.75 + 0.15 * Math.sin(t * 2.2)))
  })
  /** Staður inni í bólunni fyrir ögn i. */
  const iBolu = (i: number, k: number, o: THREE.Object3D, br = 0.8) => { const w = slembi(i, k) * 6.283, z = slembi(i, k + 1) * 2 - 1, r = br * Math.cbrt(slembi(i, k + 2)), q = Math.sqrt(1 - z * z); o.position.set(BX + 0.76 * BO.current * r * q * Math.cos(w), BY + 0.95 * BO.current * r * q * Math.sin(w), -0.42 + 0.42 * BO.current * r * z) }
  const smit = (o: THREE.Object3D, r: number) => o.scale.setScalar(r), slag = (j: number) => { const w = Math.sin(T.current * 6.5 - j * 0.45); return w > 0 ? 0.6 * w : 0.35 * w }
  const vant = (j: number) => slembi(j, 60) < 0.72 * OR.current + 0.25 * RO.current
  const virk = stig || s
  return <group>
    <group position={sima ? [-1.52, 1.1, 0] : [-0.85, 0.1, 0]} scale={sima ? 0.45 : 1.08} rotation={[0.04, 0.12, 0]}>
      {/* Miðfruman er opin en grannfrumurnar heilar */}
      <mesh geometry={G.skel} material={fruma} raycast={() => null} /><mesh geometry={G.bak} material={e.innra} position={[0, 0, -1]} raycast={() => null} />
      <Eintok n={2} geo={G.fruma} efni={fruma} kyrr f={(i, o) => { o.position.set(i ? 1.58 : -1.58, 0, -0.45) }} />
      <Eintok n={9} geo={G.kula} efni={grunnur} kyrr f={(i, o) => { o.position.set(-2 + i * 0.5, -1.95, -0.4); o.scale.set(0.3, 0.17, 0.45) }} />
      <Eintok n={NH * 4 * 2} geo={G.har} efni={e.har} f={(i, o) => { const r = i % 2, j = Math.floor(i / 2), x = -2 + (j * 4) / (NH * 4 - 1); if (vant(j)) return false; o.position.set(x, Math.abs(x) < 1.05 ? 1.74 : 1.62, -0.25 - 0.4 * r); o.rotation.z = slag(j + r * 3) }} />
      {/* Kjarninn ýtist til hliðar þegar bólan stækkar */}
      <Eintok n={1} geo={G.stor} efni={kjarni} f={(_i, o) => { const k = mjuk(0.3, 0.9, BO.current); o.position.set(lerp(0, 0.12, k), lerp(-0.55, -1.12, k), -0.45); o.scale.set(lerp(0.44, 0.5, k), lerp(0.5, 0.3, k), 0.36) }} />
      <Eintok n={12} geo={G.kula} efni={e.egg} f={(i, o, t) => { if (i > 6) return false; const x = [-0.65, 0.6, -0.55, 0.65, -0.68, 0.66, 0.3][i], y = [-1.2, -0.75, -0.65, -1.3, 1.25, 1.3, 1.36][i]; o.position.set(x, y + 0.02 * Math.sin(t + i), -0.4); o.rotation.z = i * 1.3; o.scale.set(0.13, 0.065, 0.065) }} />
      <mesh ref={bola} geometry={G.stor} material={e.bola} position={[BX, BY, -0.42]} renderOrder={5} raycast={() => null} />
      {/* Fjölgunarformið er stærra og skiptir sér. Það breytist svo aftur í smitkorn. */}
      <Eintok n={44} geo={G.kula} efni={netk} f={(i, o, t) => { const j = i >> 1, k = mjuk(slembi(j, 1) * 0.7, slembi(j, 1) * 0.7 + 0.3, NE.current); if (k < 0.05) return false; iBolu(j, 2, o, 0.86); const w = 0.5 + 0.5 * Math.sin(t * 0.9 + j * 1.7), d = 0.075 * w * (i % 2 ? 1 : -1), h = j * 2.1; o.position.x += Math.cos(h) * d; o.position.y += Math.sin(h) * d; o.position.z += 0.05; smit(o, 0.1 * k * (1 - 0.12 * w)) }} />
      <Agnir n={130} litur="#8aff9a" ljos={0.35} f={(i, t, o) => { if (slembi(i, 6) > NY.current) return false; const ut = RO.current > 0.4 && i % 3 === 0; if (!ut) { iBolu(i, 7, o, 0.92); o.position.x += 0.02 * Math.sin(t + i); o.position.z += 0.08; smit(o, 0.042) } else { const u = (slembi(i, 8) + t * 0.09) % 1, x = lerp(BX, (slembi(i, 9) - 0.5) * 3.6, mjuk(0.35, 1, u)); o.position.set(x, lerp(BY + 0.7, 2.25 + 0.45 * slembi(i, 10), mjuk(0, 0.6, u)), 0.1); smit(o, 0.045 * Math.min(1, u * 8, (1 - u) * 6)) } }}><sphereGeometry args={[1, 12, 9]} /></Agnir>
      {/* Smitkorn sem koma að utan og fara inn */}
      <Agnir n={18} litur="#8aff9a" ljos={0.35} f={(i, t, o) => { if (slembi(i, 11) > SM.current) return false; const u = (slembi(i, 12) + t * 0.075) % 1, x = -1.7 + 3.4 * slembi(i, 13), inni = Math.abs(x) < 0.8; o.position.set(inni ? lerp(x, BX, mjuk(0.5, 1, u)) : x, u < 0.5 ? lerp(2.75, 1.86, u * 2) : inni ? lerp(1.86, BY + 0.2, (u - 0.5) * 2) : 1.86, inni && u > 0.5 ? 0.06 : 0.1); smit(o, 0.05 * Math.min(1, u * 8, (1 - u) * 8)) }}><sphereGeometry args={[1, 14, 10]} /></Agnir>
      <Eintok n={9} geo={bf.neutrofill} efni={neu} f={(i, o, t) => { if (slembi(i, 14) > DA.current) return false; o.position.set(-1.9 + i * 0.47, 2.35 + 0.35 * slembi(i, 15) + 0.04 * Math.sin(t + i), 0.05); o.rotation.set(i, t * 0.2 + i, 0); o.scale.setScalar(0.17) }} />
      <Merki position={sima ? [0, -2.75, 0.2] : a.bo > 0.5 ? [BX, BY + 0.55, 0.2] : [0, 1.55, 0.25]} hlid={sima ? 0 : -190} texti={a.merki} flokkur={`${sima ? '' : 'lina '}${virk ? 'fremst' : ''}`} />
      {!sima && <Merki position={[a.bo > 0.5 ? 0.12 : 0, a.bo > 0.5 ? -1.12 : -0.55, 0.05]} texti="Kjarni" flokkur="daufur" />}
      {a.bo > 0.5 && <Merki position={[0.45, -0.25, 0.2]} texti="Bóla" flokkur="daufur" />}
    </group>
    {/* Leg og eggjaleiðarar */}
    <group position={sima ? [1.35, 1.3, 0] : [3.3, 0.7, 0]} scale={sima ? 0.2 : 0.28}>
      <mesh geometry={g.leg} material={leg} raycast={() => null} /><mesh geometry={g.leg_flotur} material={legF} raycast={() => null} /><mesh geometry={g.slima} material={slima} raycast={() => null} /><mesh geometry={g.slima_flotur} material={slima} position={[0, 0, 0.012]} raycast={() => null} /><mesh geometry={g.leggong} material={gong} raycast={() => null} /><mesh geometry={g.leggong_flotur} material={legF} raycast={() => null} />
      <mesh geometry={g.leidarar} material={leidari} raycast={() => null} /><mesh geometry={g.leidarar_inn} material={e.inn} raycast={() => null} /><mesh geometry={g.leidarar_flotur} material={leidF} raycast={() => null} /><mesh geometry={g.stokkur} material={stokk} raycast={() => null} /><mesh geometry={g.stokkur_flotur} material={stokk} raycast={() => null} />
      <Agnir n={220} litur="#8aff9a" ljos={0.45} f={(i, t, o) => { const u = slembi(i, 20) ** 0.8, h = UP.current; if (h < 0.02 || u > h) return false; const p = UPP[i % 2][Math.floor(u * 239)], d = p.y < -5.6 ? 0.35 : 0.2; o.position.set(p.x + (slembi(i, 21) - 0.5) * d + 0.05 * Math.sin(t * 1.4 + i), p.y + (slembi(i, 22) - 0.5) * d + 0.05 * Math.cos(t * 1.2 + i), p.z + 0.15); o.scale.setScalar(0.085 * mjuk(0, 0.08, h - u + 0.02)) }}><sphereGeometry args={[1, 12, 9]} /></Agnir>
      {/* Örvefur í göngunum */}
      <Eintok n={ORAR.length * 16} geo={G.thrad} efni={orv} f={(i, o) => { const c = ORAR[i % 4], k = mjuk(slembi(i, 23) * 0.6, slembi(i, 23) * 0.6 + 0.4, OR.current); if (k < 0.04) return false; o.position.set(c[0] + (slembi(i, 24) - 0.5) * 0.6, c[1] + (slembi(i, 25) - 0.5) * 0.45, c[2] + 0.12 * slembi(i, 26)); o.rotation.set(0.4 * slembi(i, 27), 0, slembi(i, 28) * Math.PI); o.scale.set(1.2 * k, 0.75 * k, 1.2 * k) }} />
      {/* Eggið */}
      <Eintok n={2} geo={G.kula} efni={e.egg} f={(i, o, t) => { const u0 = (t * 0.05 + i * 0.5) % 1, f = lerp(1, 0.33, mjuk(0.2, 0.6, OR.current)), u = Math.min(u0, f); EGG.getPointAt(u, o.position); if (i) o.position.x *= -1; o.position.z += 0.2; o.position.y += u0 > f ? 0.05 * Math.sin(t * 3) : 0; o.scale.setScalar(0.24 * Math.min(1, u0 * 14, (1 - u0) * 14)) }} />
      {a.or === 1 && !sima && <Merki position={[4.15, -0.78, 0.5]} texti="Örvefur" />}
      {!sima && <><Merki position={[0, 5.3, 0]} texti="Leg og eggjaleiðarar" flokkur="daufur" /><Merki position={[0, -11, 0]} texti={a.nd} flokkur={virk ? 'fremst' : ''} /></>}
    </group>
  </group>
}
