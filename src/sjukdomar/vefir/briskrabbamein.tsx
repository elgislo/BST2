import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import LEIDIR from '../../data/brisleidir.json'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { useBodefni } from './sameiginlegt/bodefni'

/** ae: stærð æxlisins. th: þrengsli í gallganginum. ga: þanin gallblaðra. ut: vöxtur með æðum. me: meinvörp í lifur. ly: krabbameinslyf. sk: brishöfuðið tekið. */
const STIG = [
  { ae: 0, th: 0, ga: 0, ut: 0, me: 0, ly: 0, sk: 0, merki: 'Gall og brissafi renna út' },
  { ae: 0.1, th: 0, ga: 0, ut: 0, me: 0, ly: 0, sk: 0, merki: 'Breyttar frumur í ganginum' },
  { ae: 0.5, th: 0.3, ga: 0.1, ut: 0, me: 0, ly: 0, sk: 0, merki: 'Æxli í brishöfðinu' },
  { ae: 1, th: 1, ga: 1, ut: 0.25, me: 0, ly: 0, sk: 0, merki: 'Gallgangurinn er klemmdur' },
  { ae: 1, th: 1, ga: 1, ut: 1, me: 1, ly: 0, sk: 0, merki: 'Vex með æðum og taugum' },
  { ae: 0, th: 0, ga: 0, ut: 0, me: 0.06, ly: 1, sk: 1, merki: 'Frumur í skiptingu drepast' },
  { ae: 0, th: 0, ga: 0, ut: 0, me: 0, ly: 0, sk: 1, merki: 'Smágirni tengt við stubbinn' },
  { ae: 0, th: 0, ga: 0, ut: 0, me: 0.24, ly: 0, sk: 1, merki: 'Æxlið er farið en frumur geta leynst' },
]
type P3 = [number, number, number]
const L = LEIDIR as unknown as Record<'bris' | 'lifur', P3[]>
const kr = (p: P3[]) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)), false, 'centripetal')
const GALL = kr(L.lifur), SAFI = kr(L.bris)
/** Meinið situr á milli gallgangsins og brisgangsins. */
const M: P3 = [-0.37, -0.08, 0.06], NA = 240, NU = 90, NL = 70
const FRUMUR = Array.from({ length: NA }, (_, i) => { const d = Math.cbrt((i + 0.6) / NA), y = 2 * slembi(i, 1) - 1, w = slembi(i, 2) * 6.283, r = Math.sqrt(1 - y * y), h = 1 + 0.22 * Math.sin(w * 3 + y * 4); return { d, x: M[0] + 0.155 * d * r * Math.cos(w) * h, y: M[1] + 0.165 * d * y * h, z: M[2] + 0.13 * d * r * Math.sin(w) * h } })
/** Angarnir út úr æxlinu, meðfram portæðinni og slagæðinni til þarmanna. */
const ANGAR = [kr([[-0.3, -0.03, 0.12], [-0.23, 0.02, 0.13], [-0.2, 0.12, 0.12], [-0.23, 0.24, 0.12]]), kr([[-0.32, -0.14, 0.14], [-0.24, -0.2, 0.26], [-0.2, -0.32, 0.31], [-0.2, -0.46, 0.33]]), kr([[-0.28, -0.05, 0.14], [-0.14, 0, 0.23], [0, 0.03, 0.25], [0.1, 0.1, 0.2]])]
const MEIN = Array.from({ length: 6 }, (_, i) => [[-0.72, 0.62, 0.5], [-0.5, 0.7, 0.55], [-0.95, 0.35, 0.3], [-0.02, 0.74, 0.5], [-0.72, 0.62, 0.35], [-0.98, 0.72, 0.25]][i] as P3)
/** Smágirnið sem er saumað við brisið, gallganginn og magann. */
const GORN = kr([[-0.27, -0.1, 0.17], [-0.3, 0.02, 0.17], [-0.36, 0.2, 0.14], [-0.38, 0.4, 0.18], [-0.27, 0.46, 0.36], [-0.05, 0.36, 0.44], [0.06, 0.12, 0.42], [0.02, -0.2, 0.36], [-0.05, -0.5, 0.3]])
export function Briskrabbinn({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), g = useNet('bris'), sj = useNet('sjuk')
  const AE = useMjukt(a.ae, 0.6), TH = useMjukt(a.th, 0.6), GA = useMjukt(a.ga, 0.6), UT = useMjukt(a.ut, a.ut < 0.1 ? 2 : 0.6), ME = useMjukt(a.me, a.me < 0.2 ? 2 : 0.6), LY = useMjukt(a.ly, 1), SK = useMjukt(a.sk, 1.1), bl = useRef<THREE.Mesh>(null), sg = useRef<THREE.Mesh>(null), go = useRef<THREE.Mesh>(null), g2 = useRef(0)
  const SKER = 'if(vO.x<-.9+.62*bS+.02*sin(vO.y*40.)||vO.y<-.6+.5*bS)discard;', { e: bris, u: ub } = useBodefni({ a: '#d8a072', b: '#9a5c3c', tid: 14, hryf: 0.012, blodrur: 0.6, btid: 22, gljai: 0.4, gegn: 0.5 }, 'brisskurdur', SKER, { bS: 0 }), { e: ras, u: ur } = useBodefni({ a: '#e8cc78', b: '#b08a34', tid: 10, hryf: 0.004, gljai: 0.7 }, 'brisskurdur', SKER, { bS: 0 })
  const gorn = useVef({ a: '#d08a78', b: '#94503f', tid: 9, hryf: 0.012, gljai: 0.6 }), saumad = useVef({ a: '#d08a78', b: '#94503f', tid: 9, hryf: 0.012, gljai: 0.6 }), gb = useVef({ a: '#6c8c3c', b: '#3c5420', tid: 7, hryf: 0.008, gljai: 0.8 }), slag = useVef({ a: '#b8343a', b: '#7a1820', tid: 8, hryf: 0.004, gljai: 0.5 }), blaa = useVef({ a: '#4c5ca8', b: '#2c3670', tid: 8, hryf: 0.004, gljai: 0.5 }), illt = useVef({ a: '#ffffff', b: '#a878a0', tid: 3, hryf: 0.04, gljai: 0.5 })
  const e = useMemo(() => {
    const u = { uB: { value: 0 }, uS: { value: 0 } }, gall = new THREE.MeshPhysicalMaterial({ color: '#8aa63c', roughness: 0.2, clearcoat: 0.8, transparent: true, opacity: 0.55, depthWrite: false })
    /** Gangurinn þenst út ofan við þrengslin og klippist við saumana. */
    gall.onBeforeCompile = (q) => { Object.assign(q.uniforms, u); q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nuniform float uB; varying float vY;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvY=position.y; transformed+=normal*uB*(.034*smoothstep(-.02,.1,position.y)-.012*smoothstep(-.02,-.08,position.y));'); q.fragmentShader = q.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uS; varying float vY;').replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif(vY<-1.+1.4*uS)discard;') }
    const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.4, clearcoat: 0.5, ...x })
    return { u, gall, lifur: m('#9a4438', { transparent: true, opacity: 0.12, depthWrite: false, roughness: 0.95, clearcoat: 0 }), trefjar: m('#c8b098', { roughness: 0.7 }), saumur: m('#4a6ab8') }
  }, [])
  const G = useMemo(() => ({ gorn: new THREE.TubeGeometry(GORN, 120, 0.075, 22), lok: new THREE.SphereGeometry(1, 28, 20), thraedur: new THREE.CapsuleGeometry(0.0045, 0.1, 4, 8), saumur: new THREE.CapsuleGeometry(0.004, 0.035, 4, 8) }), [])
  const v = useMemo(() => new THREE.Vector3(), []), T = useMemo(() => new THREE.Vector3(), []), LIT = useMemo(() => ['#b0609c', '#8c4488', '#c87890', '#7a3a78'].map((c) => new THREE.Color(c)), []), daud = useMemo(() => new THREE.Color('#5a4a50'), [])
  useFrame((_, dt) => {
    const k = SK.current; ub.bS.value = ur.bS.value = k; e.u.uB.value = TH.current; e.u.uS.value = k; g2.current += Math.min(dt, 0.05)
    if (bl.current) { const q = 1 + 0.32 * GA.current; bl.current.visible = k < 0.6; bl.current.scale.setScalar(q * Math.max(0.001, 1 - 1.6 * k)); bl.current.position.set(-0.42, 0.45, 0.17).multiplyScalar(1 - bl.current.scale.x) }
    if (sg.current) { sg.current.visible = k < 0.7; sg.current.scale.setScalar(Math.max(0.001, 1 - 1.4 * k)); sg.current.position.set(-0.6, 0, 0).multiplyScalar(1 - sg.current.scale.x) }
    if (go.current) { go.current.visible = k > 0.35; G.gorn.setDrawRange(0, Math.floor((G.gorn.index!.count * mjuk(0.35, 1, k)) / 3) * 3) }
  })
  /** Fruma i drepst þegar lyfin virka. Skilar stærð hennar. */
  const lif = (i: number, x: number) => mjuk(x - 0.02, x + 0.05, AE.current * 1.05) * mjuk(0.01, 0.06, AE.current) * (LY.current > 0.3 ? 1 + 0.12 * Math.sin(g2.current * 3 + i) : 1)
  const virk = stig || s
  return <group position={sima ? [0.3, 0.8, 0] : [1.2, -0.2, 0]} rotation={[0.1, -0.42, 0]} scale={sima ? 2.55 : 4.3}>
    <mesh geometry={g.lifur} material={e.lifur} renderOrder={6} raycast={() => null} />
    <mesh geometry={g.bris} material={bris} renderOrder={4} raycast={() => null} /><mesh geometry={g.brisras} material={ras} raycast={() => null} />
    <mesh ref={sg} geometry={g.skeifugorn} material={gorn} raycast={() => null} />
    <mesh geometry={g.gallras} material={e.gall} renderOrder={3} raycast={() => null} /><mesh ref={bl} geometry={g.gallbladra} material={gb} raycast={() => null} />
    <mesh geometry={g.portaed} material={blaa} raycast={() => null} /><mesh geometry={g.hengisblaaed} material={blaa} raycast={() => null} /><mesh geometry={g.hengisslagaed} material={slag} raycast={() => null} />
    <mesh ref={go} geometry={G.gorn} material={saumad} raycast={() => null} />
    <Eintok n={1} geo={G.lok} efni={saumad} f={(_, o) => { if (SK.current < 0.4) return false; o.position.copy(GORN.getPoint(0, v)); o.scale.set(0.074, 0.05, 0.074) }} />
    {/* Gall á leið úr lifrinni. Það stöðvast við þrengslin. */}
    <Agnir n={110} litur="#c8d43c" ljos={0.25} f={(i, t, o) => { const u0 = (slembi(i, 3) + t * 0.09) % 1, th = TH.current, stopp = SK.current > 0.5 ? 0.5 : 0.74; let u = u0; if (SK.current > 0.5) { u = u0 * 0.5 } else if (th > 0.35 && slembi(i, 4) < th * 0.96) u = Math.min(u0 * 1.1, stopp - 0.42 * slembi(i, 5) * th); GALL.getPoint(Math.min(0.999, u), v); const d = u < stopp ? 0.012 + 0.03 * th : 0.012; o.position.copy(v); o.position.x += (slembi(i, 6) - 0.5) * d * 2; o.position.y += (slembi(i, 7) - 0.5) * d * 2; o.position.z += 0.03 + 0.01 * Math.sin(t + i); o.scale.setScalar(Math.min(1, u0 * 14, (1 - u0) * 14)) }}><sphereGeometry args={[0.0115, 12, 10]} /></Agnir>
    {/* Brissafi */}
    <Agnir n={70} litur="#7ab0f0" ljos={0.25} f={(i, t, o) => { const u0 = (slembi(i, 8) + t * 0.08) % 1, hl = AE.current > 0.7 ? 0.62 : 1, u = SK.current > 0.5 ? u0 * 0.55 : hl < 1 && slembi(i, 9) < 0.9 ? Math.min(u0, hl - 0.3 * slembi(i, 10)) : u0; SAFI.getPoint(u, v); o.position.copy(v); o.position.y += (slembi(i, 11) - 0.5) * 0.024; o.position.z += 0.045; o.scale.setScalar(Math.min(1, u0 * 14, (1 - u0) * 14)) }}><sphereGeometry args={[0.0095, 12, 10]} /></Agnir>
    {/* Æxlið og þéttir bandvefsþræðir í kringum það */}
    <Eintok n={NA} geo={sj.krabbi0} efni={illt} lita={(i, c) => { c.copy(LIT[i % 4]); if (LY.current > 0.4 && slembi(i, 12) < 0.4) c.lerp(daud, LY.current) }} f={(i, o) => { const q = FRUMUR[i], k = lif(i, q.d); if (k < 0.02) return false; o.position.set(q.x, q.y, q.z + 0.05); o.rotation.set(i, i * 2, 0); o.scale.setScalar(0.03 * k * (LY.current > 0.4 && slembi(i, 12) < 0.4 ? 0.7 : 1)) }} />
    <Eintok n={150} geo={G.thraedur} efni={e.trefjar} f={(i, o) => { const k = mjuk(0.25 + 0.5 * slembi(i, 13), 0.4 + 0.5 * slembi(i, 13), AE.current); if (k < 0.02) return false; const y = 2 * slembi(i, 14) - 1, w = slembi(i, 15) * 6.283, r = Math.sqrt(1 - y * y), d = 1.12 * lerp(0.7, 1, AE.current); o.position.set(M[0] + 0.165 * d * r * Math.cos(w), M[1] + 0.175 * d * y, M[2] + 0.03 + 0.14 * d * r * Math.sin(w)); T.set(-Math.sin(w), 0.5 * Math.sin(i), Math.cos(w)).normalize(); o.quaternion.setFromUnitVectors(v.set(0, 1, 0), T); o.scale.setScalar(k) }} />
    <Eintok n={NU} geo={sj.krabbi1} efni={illt} lita={(i, c) => { c.copy(LIT[i % 4]) }} f={(i, o) => { const u = Math.floor(i / 3) / (NU / 3), k = mjuk(u - 0.04, u + 0.1, UT.current * 1.15 - 0.05); if (k < 0.02) return false; ANGAR[i % 3].getPoint(u, v); o.position.set(v.x + (slembi(i, 16) - 0.5) * 0.05, v.y + (slembi(i, 17) - 0.5) * 0.04, v.z + 0.02 + (slembi(i, 18) - 0.5) * 0.03); o.rotation.set(i, i, 0); o.scale.setScalar(k * lerp(0.026, 0.015, u)) }} />
    {/* Meinvörp í lifur og frumur á leið þangað með portæðinni */}
    <Eintok n={NL} geo={sj.krabbi2} efni={illt} lita={(i, c) => { c.copy(LIT[i % 4]); if (LY.current > 0.4) c.lerp(daud, 0.7 * LY.current) }} f={(i, o) => { const q = MEIN[i % 6], d = slembi(i, 19), k = mjuk(d * 0.6 + 0.2 * slembi(i % 6, 20), d * 0.6 + 0.3 + 0.1 * slembi(i % 6, 20), ME.current); if (k < 0.02) return false; const w = slembi(i, 21) * 6.283, y = 2 * slembi(i, 22) - 1, r = 0.075 * Math.cbrt(d); o.position.set(q[0] + r * Math.cos(w), q[1] + r * y, q[2] + r * 0.6 * Math.sin(w)); o.rotation.set(i, i, 0); o.scale.setScalar(0.03 * k) }} />
    <Agnir n={14} litur="#c870b0" ljos={0.35} f={(i, t, o) => { if (ME.current < 0.5) return false; const u = (slembi(i, 23) + t * 0.12) % 1; o.position.set(lerp(-0.21, -0.31, u) + 0.012 * Math.sin(i), lerp(0.05, 0.62, u), lerp(0.1, 0.26, u)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }}><sphereGeometry args={[0.013, 12, 10]} /></Agnir>
    {/* Krabbameinslyf */}
    <Agnir n={70} litur="#4ad8b0" ljos={0.3} f={(i, t, o) => { if (slembi(i, 24) > LY.current) return false; const u = (slembi(i, 25) + t * 0.14) % 1, w = slembi(i, 26) * 6.283, r = lerp(0.42, 0.08, u); o.position.set(-0.45 + 1.3 * r * Math.cos(w), 0.62 + 0.9 * r * Math.sin(w), 0.5 + 0.1 * (1 - u)); o.rotation.set(t + i, t, 0); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6)) }}><octahedronGeometry args={[0.014, 0]} /></Agnir>
    <Eintok n={26} geo={G.saumur} efni={e.saumur} f={(i, o) => { const k = mjuk(0.7, 1, SK.current); if (k < 0.02) return false; const a = i < 13, w = ((i % 13) / 13) * 6.283; if (a) { o.position.set(-0.262, 0.02 + 0.1 * Math.cos(w), 0.16 + 0.1 * Math.sin(w)); o.rotation.z = Math.PI / 2 } else { o.position.set(-0.365 + 0.04 * Math.cos(w), 0.42, 0.18 + 0.04 * Math.sin(w)) } o.scale.setScalar(k) }} />
    <Merki position={sima ? [-0.2, -0.98, 0.2] : a.sk ? [0.1, -0.12, 0.42] : [-0.37, -0.29, 0.2]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
    <Merki position={[0.42, 0.33, 0]} texti="Bris" flokkur="daufur" />{!a.sk && <Merki position={[-0.66, 0.2, 0.6]} texti={a.ga > 0.8 ? 'Þanin gallblaðra' : 'Gallblaðra'} flokkur="daufur" />}
    {!a.sk && !sima && <Merki position={[-0.42, -0.56, 0.2]} texti="Skeifugörn" flokkur="daufur" />}{a.me > 0.8 && <Merki position={sima ? [0.1, 0.72, 0.5] : [-0.1, 0.6, 0.5]} texti="Meinvörp í lifur" flokkur="fremst" />}
  </group>
}
