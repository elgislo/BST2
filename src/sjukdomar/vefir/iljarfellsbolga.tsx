import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Gluggi } from './sameiginlegt/gluggi'

/** rif: slitnir þræðir. th: þykkt fellsins við hælinn. ro: óregla í þráðunum. sar: verkur. inn: innlegg. aef: styrktaræfing með upprúllað handklæði undir tánum. */
const STIG = [
  { rif: 0, th: 0, ro: 0, sar: 0, inn: 0, aef: 0, merki: 'Fellið strekkist í skrefinu', nar: 'Samsíða þræðir' },
  { rif: 0.15, th: 0.1, ro: 0.12, sar: 0.2, inn: 0, aef: 0, merki: 'Mikið og endurtekið álag', nar: 'Tog við hælbeinið' },
  { rif: 0.6, th: 0.4, ro: 0.4, sar: 0.55, inn: 0, aef: 0, merki: 'Smárifur við hælinn', nar: 'Þræðir slitna' },
  { rif: 0.75, th: 1, ro: 1, sar: 1, inn: 0, aef: 0, merki: 'Sárt í fyrstu skrefunum', nar: 'Þykkt og óreglulegt' },
  { rif: 0.08, th: 0.35, ro: 0.2, sar: 0.08, inn: 0, aef: 0, merki: 'Fellið grær', nar: 'Þræðir raðast upp aftur' },
  { rif: 0.5, th: 0.8, ro: 0.7, sar: 0.45, inn: 1, aef: 0, merki: 'Innlegg undir boganum', nar: 'Rifurnar eru enn að gróa' },
  { rif: 0.15, th: 0.4, ro: 0.25, sar: 0.2, inn: 0, aef: 1, merki: 'Hælnum lyft hægt', nar: 'Þræðirnir styrkjast' },
]
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)
/** D er stefna fótarins frá hæl að tá. Fóturinn veltur um tábergið. */
const D = V(-0.33, 0, 0.944).normalize(), AX = V(0, 1, 0).cross(D).normalize(), BERG = V(-0.05, 0.04, 0.42), OKKLI = V(0.37, 0.6, -0.5), HAELL = V(0.4, 0.05, -0.8), HASIN = V(0.49, 0.2, -1.0), KALFI = V(0.36, 3.2, -0.86)
const TAER: P3[] = [[0.07, 0.05, 0.64], [-0.09, 0.05, 0.64], [-0.22, 0.045, 0.56], [-0.33, 0.04, 0.43], [-0.42, 0.035, 0.29]], BUT = 15, STR = TAER.length * 2, TOGA = 14, KB = 17, HAED = 1.95
/** Mjúkur ljómi sem sýnir hvar verkurinn er. */
const ljomi = () => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d')!, q = x.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, 'rgba(255,255,255,.95)'); q.addColorStop(0.35, 'rgba(255,255,255,.45)'); q.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = q; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c) }
export function Iljarfell({ s, stig }: Senueigindi) {
  const n = s === 1 && stig === 1 ? 3 : stig, a = STIG[n], sima = useThree((q) => q.size.width < q.size.height), g = useNet('stod-fotur')
  const RI = useMjukt(a.rif, 0.6), TH = useMjukt(a.th, 0.5), RO = useMjukt(a.ro, 0.5), SA = useMjukt(a.sar, 0.8), INN = useMjukt(a.inn, 1.2), AE = useMjukt(a.aef, 1.2), T = useRef(0), ly = useRef(0), fotur = useRef<THREE.Group>(null), taer = useRef<THREE.Group>(null), leg = useRef<THREE.Group>(null), innl = useRef<THREE.Mesh>(null), hand = useRef<THREE.Mesh>(null)
  const M = useMemo(() => new THREE.Matrix4(), []), t1 = useMemo(() => new THREE.Matrix4(), []), v = useMemo(() => V(0, 0, 0), []), q = useMemo(() => V(0, 0, 0), []), y1 = useMemo(() => V(0, 1, 0), []), Q = useMemo(() => new THREE.Quaternion(), [])
  const bein = useVef({ a: '#dccaa0', b: '#a8905c', tid: 4, hryf: 0.008, gljai: 0.25 }), hael = useVef({ a: '#dcc08c', b: '#a47c48', tid: 4, hryf: 0.008, gljai: 0.25 }), fell = useVef({ a: '#d8d0bc', b: '#a89880', tid: 9, hryf: 0.006, gljai: 0.5 }), sin = useVef({ a: '#ccc4b0', b: '#988c74', tid: 6, hryf: 0.008, gljai: 0.4 }), thrad = useVef({ a: '#e8d8c4', b: '#b49c84', tid: 6, hryf: 0.006, gljai: 0.5 }), hb = useVef({ a: '#dcc290', b: '#a4804c', tid: 3, hryf: 0.03, blodrur: 0.5, btid: 6 })
  const E = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.6, clearcoat: 0.2, envMapIntensity: 0.35, ...x }); return { golf: m('#26303c', { roughness: 0.9 }), blod: m('#c82a2a', { emissive: '#701010', emissiveIntensity: 0.4 }), inn: m('#3a78b8'), hand: m('#c8d4dc', { roughness: 1, clearcoat: 0 }), fr: m('#8a6ab0'), kj: m('#40286c'), aed: m('#c83038'), verkur: new THREE.SpriteMaterial({ map: ljomi(), color: '#ff4a2a', transparent: true, opacity: 0.4, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending }), rautt: new THREE.Color('#ff3a20') } }, [])
  const G = useMemo(() => {
    const p = new THREE.Shape(); p.moveTo(-1.02, -0.03); p.lineTo(-1.02, 0.03); p.quadraticCurveTo(-0.75, -0.01, -0.5, 0.05); p.quadraticCurveTo(-0.15, 0.3, 0.2, 0.06); p.lineTo(0.4, -0.01); p.lineTo(0.4, -0.03); p.closePath()
    // Sniðið liggur eftir stefnu fótarins og breiddin þvert á hana.
    const inn = new THREE.ExtrudeGeometry(p, { depth: 0.42, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 2, curveSegments: 20 }).translate(0, 0, -0.21).applyMatrix4(new THREE.Matrix4().makeBasis(D, V(0, 1, 0), D.clone().cross(V(0, 1, 0)))).translate(0.13, -0.01, 0.05)
    const b = new THREE.Shape(), R = 0.93, w = Math.acos(0.52 / R); b.moveTo(0.52, R * Math.sin(w)); b.absarc(0, 0, R, w, -w, true); b.quadraticCurveTo(0.44, -0.3, 0.55, 0); b.quadraticCurveTo(0.62, 0.35, 0.52, R * Math.sin(w))
    /** Á síma er leggurinn stífður af svo hann fari ekki yfir titilinn. */
    const stifa = (x: THREE.BufferGeometry, m: P3) => { if (!sima) return x; const u = x.clone(), P = u.attributes.position; for (let i = 0; i < P.count; i++) if (P.getY(i) > m[1]) P.setXYZ(i, m[0], m[1], m[2]); u.computeBoundingSphere(); return u }
    return { skof: stifa(g.skoflungur, [0.36, HAED, -0.45]), dalk: stifa(g.dalkur, [0.06, HAED, -0.68]), inn, bein: new THREE.ExtrudeGeometry(b, { depth: 0.16, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.02, bevelSegments: 2, curveSegments: 40 }), but: new THREE.CylinderGeometry(1, 1, 1, 10), hylki: new THREE.CapsuleGeometry(0.5, 1, 5, 10), kula: new THREE.SphereGeometry(1, 20, 16), spola: new THREE.SphereGeometry(1, 20, 14) }
  }, [g, sima])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); T.current += dt * (AE.current > 0.5 ? 0.62 : 1); const f = (T.current / 3.4) % 1, L = mjuk(0.18, 0.5, f) * (1 - mjuk(0.72, 0.97, f)); ly.current = L
    const h = (AE.current > 0.5 ? 0.62 : 0.68) * L, ta = 0.42 * AE.current
    M.makeTranslation(BERG.x, BERG.y, BERG.z).multiply(t1.makeRotationAxis(AX, h)).multiply(t1.makeTranslation(-BERG.x, -BERG.y, -BERG.z)); fotur.current?.matrix.copy(M)
    if (taer.current) { taer.current.matrix.makeTranslation(BERG.x, BERG.y, BERG.z).multiply(t1.makeRotationAxis(AX, -ta)).multiply(t1.makeTranslation(-BERG.x, -BERG.y, -BERG.z)) }
    q.copy(OKKLI).applyMatrix4(M); if (leg.current) leg.current.matrix.makeTranslation(q.x, q.y, q.z).multiply(t1.makeRotationAxis(AX, 0.16 * L)).multiply(t1.makeTranslation(-OKKLI.x, -OKKLI.y, -OKKLI.z))
    innl.current?.scale.setScalar(Math.max(0.001, INN.current)); hand.current?.scale.setScalar(Math.max(0.001, AE.current))
    E.verkur.opacity = SA.current * (0.35 + 0.65 * L); fell.emissive.copy(E.rautt); fell.emissiveIntensity = 0.12 * SA.current; hael.emissive.copy(E.rautt); hael.emissiveIntensity = 0.1 * SA.current * L
  })
  /** Punktur á þræði i í fellinu. u er 0 við hælinn og 1 við tærnar. */
  const punktur = (i: number, u: number, o: THREE.Vector3) => {
    const t = TAER[Math.floor(i / 2)], d = ((i % STR) - (STR - 1) / 2) * 0.016, bx = lerp(0.05, -0.3, i / (STR - 1)), bz = lerp(0.48, 0.2, i / (STR - 1))
    if (u < 0.82) { const k = u / 0.82; q.set(HAELL.x + d, HAELL.y, HAELL.z).applyMatrix4(M); o.set(lerp(q.x, bx, k), lerp(q.y, 0.0, k) - 0.035 * Math.sin(k * Math.PI) * (1 - 0.8 * ly.current), lerp(q.z, bz, k)) } else { const k = (u - 0.82) / 0.18; o.set(lerp(bx, t[0], k), lerp(0, t[1] + 0.1 * AE.current, k), lerp(bz, t[2], k)) }
    return o
  }
  const stong = (o: THREE.Object3D, p: THREE.Vector3, r: THREE.Vector3, b: number) => { o.position.copy(p).add(r).multiplyScalar(0.5); r.sub(p); const l = r.length(); o.quaternion.copy(Q.setFromUnitVectors(y1, r.multiplyScalar(1 / l))); o.scale.set(b, l * 1.12, b * 0.75) }
  const p0 = useMemo(() => V(0, 0, 0), []), p1 = useMemo(() => V(0, 0, 0), [])
  const RADIR = useMemo(() => Array.from({ length: TOGA * KB }, (_, i) => ({ r: i % TOGA, b: Math.floor(i / TOGA) })), [])
  /** Kollagenþráður í stækkuðu myndinni. Rifinn þráður opnast um einn bút og endarnir hrökkva frá. */
  const kolla = (i: number, o: THREE.Object3D) => {
    const { r, b } = RADIR[i], L = ly.current, y0 = ((r - (TOGA - 1) / 2) / TOGA) * (1.18 + 0.4 * TH.current), u = b / (KB - 1), x = 0.6 - 1.5 * u, slit = 3 + Math.floor(slembi(r, 1) * 7), rif = mjuk(slembi(r, 2) * 0.85, slembi(r, 2) * 0.85 + 0.15, RI.current), ro = RO.current * (1 - 0.6 * u)
    const dy = 0.022 * (1 - 0.85 * L) * Math.sin(b * 1.5 + r * 0.25) + ro * 0.07 * Math.sin(b * 0.9 + r * 2.1), sk = rif * (b === slit ? 1 : 0), fra = rif * 0.07 * (0.5 + L) * (b > slit ? -1 : b < slit ? 0.35 : 0) * Math.max(0, 1 - Math.abs(b - slit) / 4)
    if (sk > 0.5) return false; o.position.set(x + fra, y0 + dy, 0.05 + 0.03 * (r % 2)); if (Math.hypot(o.position.x, o.position.y) > 0.9) return false
    o.rotation.z = Math.PI / 2 + 0.2 * (1 - 0.85 * L) * Math.cos(b * 1.5 + r * 0.25) + ro * 0.75 * (slembi(i, 3) - 0.5) * 1.3; const k = 0.052 * (1 + 0.18 * TH.current); o.scale.set(k * (1 - sk), 0.062, k * 0.8)
  }
  const virk = stig || s, IP: P3 = sima ? [-1.2, -3.0, 0] : [4.1, 0.55, 0], IK = sima ? 1 : 1.1
  return <group position={sima ? [0, 2.3, 0] : [0, 0, 0]} scale={sima ? 0.72 : 1}>
    <group position={sima ? [0.05, -1.2, 0] : [-0.35, -1.55, 0]} rotation={[0.1, -1.18, 0]} scale={sima ? 1.95 : 2.15}>
      <mesh material={E.golf} position={[0.02, -0.075, -0.05]} rotation={[0, -0.335, 0]} raycast={() => null}><boxGeometry args={[1.3, 0.06, 2.75]} /></mesh>
      <group ref={fotur} matrixAutoUpdate={false}><mesh geometry={g.haelbein} material={hael} raycast={() => null} />{['volubein', 'batsbein', 'teningsbein', 'fleygbein1', 'fleygbein2', 'fleygbein3', 'rist1', 'rist2', 'rist3', 'rist4', 'rist5'].map((x) => <mesh key={x} geometry={g[x]} material={bein} raycast={() => null} />)}
        <mesh ref={innl} geometry={G.inn} material={E.inn} raycast={() => null} />
        <sprite material={E.verkur} position={[HAELL.x, HAELL.y, HAELL.z + 0.06]} scale={0.95} renderOrder={5} raycast={() => null} /></group>
      <group ref={taer} matrixAutoUpdate={false}>{['ta1', 'ta2', 'ta3', 'ta4', 'ta5'].map((x) => <mesh key={x} geometry={g[x]} material={bein} raycast={() => null} />)}</group>
      <group ref={leg} matrixAutoUpdate={false}><mesh geometry={G.skof} material={bein} raycast={() => null} /><mesh geometry={G.dalk} material={bein} raycast={() => null} />{!sima && <Merki position={[0.44, 1.6, -0.98]} hlid={46} texti="Hásin" flokkur="lina daufur" />}</group>
      <mesh ref={hand} material={E.hand} position={[-0.2, 0.04, 0.72]} rotation={[0, -0.335 + 0.25, Math.PI / 2]} raycast={() => null}><capsuleGeometry args={[0.085, 0.95, 8, 24]} /></mesh>
      {/* Iljarfellið frá hælbeini fram í tær */}
      <Eintok n={STR * BUT} geo={G.but} efni={fell} f={(i, o) => { const r = i % STR, b = Math.floor(i / STR); punktur(r, b / BUT, p0); punktur(r, (b + 1) / BUT, p1); stong(o, p0, p1, 0.024 * (1 + 0.95 * TH.current * Math.max(0, 1 - b / 5)) * (1 - 0.12 * ly.current)) }} />
      {/* Hásinin */}
      <Eintok n={12} geo={G.but} efni={sin} f={(i, o) => { const u = i / 12; p1.copy(HASIN).applyMatrix4(M); v.copy(KALFI); if (sima) v.lerpVectors(HASIN, KALFI, (HAED - HASIN.y) / (KALFI.y - HASIN.y)); v.applyMatrix4(leg.current?.matrix ?? M); p0.lerpVectors(p1, v, u); v.lerpVectors(p1, v, u + 1 / 12); stong(o, p0, v, lerp(0.055, 0.09, mjuk(0, 0.25, u))) }} />
      <Eintok n={16} geo={G.kula} efni={E.blod} f={(i, o) => { if (slembi(i, 5) > RI.current * 1.1 - 0.12) return false; punktur(i % STR, 0.02 + 0.13 * slembi(i, 6), p0); o.position.copy(p0); o.position.x += 0.03; o.scale.setScalar(0.014 + 0.012 * ly.current) }} />
      <Merki position={[0.3, 0.02, 0.02]} hlid={sima ? 0 : -60} texti="Iljarfell" flokkur={sima ? 'daufur' : 'lina daufur'} />
    </group>
    <Merki position={sima ? [1.0, -2.45, 1] : [-0.35, -2.65, 1]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
    <Gluggi p={IP} k={IK} sima={sima} botn="#5a3436">
      <mesh geometry={G.bein} material={hb} position={[0, 0, -0.06]} raycast={() => null} />
      <Eintok n={RADIR.length} geo={G.hylki} efni={thrad} f={kolla} />
      <Eintok n={14} geo={G.spola} efni={E.fr} f={(i, o, t) => { if (i > 5 + 8 * Math.max(RO.current, AE.current)) return false; const x = lerp(-0.7, 0.35, slembi(i, 7)), y = lerp(-0.6, 0.6, slembi(i, 8)); o.position.set(x, y + 0.01 * Math.sin(t + i), 0.13); o.rotation.z = 0.8 * RO.current * (slembi(i, 9) - 0.5); o.scale.set(0.085, 0.022, 0.02) }} />
      <Eintok n={14} geo={G.kula} efni={E.kj} f={(i, o, t) => { if (i > 5 + 8 * Math.max(RO.current, AE.current)) return false; o.position.set(lerp(-0.7, 0.35, slembi(i, 7)), lerp(-0.6, 0.6, slembi(i, 8)) + 0.01 * Math.sin(t + i), 0.15); o.scale.set(0.03, 0.014, 0.014) }} />
      <Eintok n={20} geo={G.kula} efni={E.blod} f={(i, o, t) => { const r = i % TOGA; if (slembi(r, 2) * 0.85 + 0.1 > RI.current) return false; const slit = 3 + Math.floor(slembi(r, 1) * 7), u = slit / (KB - 1), y = ((r - (TOGA - 1) / 2) / TOGA) * (1.18 + 0.4 * TH.current); o.position.set(0.6 - 1.5 * u + 0.05 * (slembi(i, 10) - 0.5), y + 0.04 * (slembi(i, 11) - 0.5), 0.12); if (Math.hypot(o.position.x, o.position.y) > 0.88) return false; o.scale.setScalar(0.02 + 0.005 * Math.sin(t * 2 + i)) }} />
    </Gluggi>
    {!sima && <Merki position={[IP[0] + 0.62, IP[1] + 0.05, 0.4]} texti="Hælbein" flokkur="daufur" />}
    <Merki position={[IP[0], IP[1] - (sima ? 1.14 : 1.24) * IK, 0.4]} texti={a.nar} flokkur={virk ? '' : 'daufur'} />
  </group>
}
