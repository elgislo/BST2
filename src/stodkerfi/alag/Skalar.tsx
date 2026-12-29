import { useMemo, useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useLikanskra } from '../../svid/net'
import { um } from '../lidir/beinasafn'
import J from '../lidir/lidir.json'
import { efni } from '../sameiginlegt/Eintok'
import type { P3 } from '../sameiginlegt/form'
import { brjoskbein, grindefni, merkjaBrjosk, sameina } from '../sameiginlegt/grindefni'
import { Knippi } from '../sameiginlegt/Knippi'

/** Öxl og mjöðm hlið við hlið. ham 0: sveifla, 1: toga, 2: horfa í skálarnar. v og tog 0–1. oxlUr og mjodmUr segja hvort kúlan er farin úr lið. */
export const SK = { ham: 0, v: 0, tog: 0, vodvar: 0, lidbond: 1, oxlUr: 0, mjodmUr: 0, oxl: 0, mjodm: 0 }
const simi = matchMedia('(max-width: 760px)').matches, OX = J.oxl, MJ = J.mjodm, g = Math.PI / 180
const DIRO = new THREE.Vector3(0.15, -0.62, 0.77).normalize(), DIRM = new THREE.Vector3(0.8, -0.55, 0.25).normalize(), ZERO = new THREE.Vector3()
const VB: P3 = [0.13, 3.2, 1.33], AH: P3 = [1.4082, 3.4712, 0.6624]
/** Brúnin á skálinni: hringur á yfirborði kúlunnar þar sem beinið endar. */
function brun(b: THREE.BufferGeometry, c: number[], r: number, d: number, th: number) {
  const p = b.attributes.position, v = new THREE.Vector3(), C = new THREE.Vector3(...(c as P3)), L: THREE.Vector3[] = [], n = new THREE.Vector3()
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p as THREE.BufferAttribute, i).sub(C); if (Math.abs(v.length() - r) < d) { L.push(v.clone().normalize()); n.add(L[L.length - 1]) } }
  n.normalize(); const e1 = new THREE.Vector3(0, 1, 0).addScaledVector(n, -n.y).normalize(), e2 = n.clone().cross(e1), K = 40, m = Array(K).fill(0) as number[]
  for (const q of L) { const a = Math.atan2(q.dot(e2), q.dot(e1)), t = Math.acos(Math.min(1, q.dot(n))), k = Math.floor(((a + Math.PI) / 6.2832) * K) % K; m[k] = Math.max(m[k], t) }
  const s = m.map((_, k) => { const w = [-3, -2, -1, 0, 1, 2, 3].map((j) => m[(k + j + K) % K]).sort((x, y) => x - y); return w[3] || 0.6 }), j = s.map((_, k) => (s[(k + K - 2) % K] + s[(k + K - 1) % K] + s[k] + s[(k + 1) % K] + s[(k + 2) % K]) / 5)
  const pt = j.map((t, k) => { const a = ((k + 0.5) / K) * 6.2832 - Math.PI; return n.clone().multiplyScalar(Math.cos(t)).addScaledVector(e1, Math.sin(t) * Math.cos(a)).addScaledVector(e2, Math.sin(t) * Math.sin(a)).multiplyScalar(r + th * 0.6).add(C) })
  return { n, g: new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pt, true), 120, th, 10, true) }
}
/** Fremsti (s=1) eða aftasti (s=-1) punktur beinsins nálægt x og y. */
function yfirb(b: THREE.BufferGeometry, x: number, y: number, s: number, r = 0.06): P3 { const p = b.attributes.position; let m = -99, u: P3 = [x, y, 0.8]; for (let i = 0; i < p.count; i++) if (Math.abs(p.getX(i) - x) < r && Math.abs(p.getY(i) - y) < r && p.getZ(i) * s > m) { m = p.getZ(i) * s; u = [p.getX(i), p.getY(i), p.getZ(i) + s * 0.012] } return u }
const milli = (a: P3, b: P3, n: number): P3[] => Array.from({ length: n }, (_, i) => a.map((v, k) => v + ((b[k] - v) * i) / (n - 1)) as P3)
function Geiri({ r, horn, lina }: { r: number; horn: () => number; lina: string }) {
  const N = 60, geo = useMemo(() => { const h = new THREE.BufferGeometry(), i: number[] = []; h.setAttribute('position', new THREE.BufferAttribute(new Float32Array((N + 2) * 3), 3)); for (let k = 0; k < N; k++) i.push(0, k + 1, k + 2); h.setIndex(i); return h }, []), m = useMemo(() => new THREE.MeshBasicMaterial({ color: lina, transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false }), [lina])
  useFrame(() => { const a = geo.attributes.position, t = horn(); for (let k = 0; k <= N; k++) a.setXYZ(k + 1, Math.sin((t * k) / N) * r, -Math.cos((t * k) / N) * r, 0); a.needsUpdate = true })
  return <mesh geometry={geo} material={m} frustumCulled={false} raycast={() => null} renderOrder={5} />
}
/** adeins sýnir annan liðinn einan í miðju. oxl og mjodm eru merki kynningarinnar í stað venjulegu nafnanna. */
export function Skalar({ adeins, oxl, mjodm }: { adeins?: 'oxl' | 'mjodm'; oxl?: ReactNode; mjodm?: ReactNode }) {
  const { nodes: A } = useLikanskra('./models/stod-hond.glb') as unknown as { nodes: Record<string, THREE.Mesh> }, { nodes: H } = useLikanskra('./models/stod-hryggur.glb') as unknown as { nodes: Record<string, THREE.Mesh> }, { nodes: L } = useLikanskra('./models/stod-leggur.glb') as unknown as { nodes: Record<string, THREE.Mesh> }, { nodes: O } = useLikanskra('./models/stod-oxl.glb') as unknown as { nodes: Record<string, THREE.Mesh> }
  const G = useMemo(() => {
    const h = A.herdablad.geometry, u = A.upphandleggur.geometry, m = H.mjodmV.geometry, f = L.laerleggur.geometry, vod = sameina(['ofan', 'aftan', 'litli', 'framan'].map((n) => O[n].geometry))
    const gr = (vod.attributes.position.array as Float32Array).slice(), w = new Float32Array(gr.length / 3); for (let i = 0; i < w.length; i++) w[i] = mjuk(1.3, 1.72, gr[i * 3])
    return { herda: merkjaBrjosk(h, [u], 0.1), vid: A.vidbein.geometry, uh: merkjaBrjosk(u, [h], 0.1), mj: merkjaBrjosk(m, [f], 0.09), f: merkjaBrjosk(f, [m], 0.09), vod, gr, w, lo: brun(h, OX.c, OX.r, 0.05, 0.024), lm: brun(m, MJ.c, MJ.r, 0.055, 0.02),
      il: { fra: [...milli(yfirb(m, 1.0, -1.55, 1), yfirb(m, 0.98, -1.62, 1), 7)], til: [...milli(yfirb(f, 1.3, -2.0, 1), yfirb(f, 1.08, -2.33, 1), 7)] }, pu: { fra: milli(yfirb(m, 0.72, -1.86, 1), yfirb(m, 0.62, -1.92, 1), 4), til: milli(yfirb(f, 1.12, -2.2, 1), yfirb(f, 1.05, -2.3, 1), 4) }, is: { fra: milli(yfirb(m, 0.85, -2.05, -1), yfirb(m, 0.9, -1.8, -1), 5), til: milli(yfirb(f, 1.3, -1.95, -1), yfirb(f, 1.32, -1.85, -1), 5) } }
  }, [A, H, L, O])
  const E = useMemo(() => ({ bein: brjoskbein('#c4ad82'), vid: grindefni({ litur: '#a8997e' }), kula: brjoskbein('#d0ae6c'), brun: efni('#5fa8a0', { roughness: 0.3 }), vod: new THREE.MeshPhysicalMaterial({ color: '#8a2a30', roughness: 0.45, clearcoat: 0.4, emissive: '#ff4a3a', emissiveIntensity: 0, transparent: true, side: THREE.DoubleSide }), or: new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffb14a').multiplyScalar(1.2), transparent: true }) }), [])
  const vb = useRef<THREE.Mesh>(null), geiri = useRef<THREE.Group>(null), hv = useMemo(() => new THREE.Vector3(), [])
  const yO = useRef<THREE.Group>(null), yM = useRef<THREE.Group>(null), herda = useRef<THREE.Group>(null), uh = useRef<THREE.Group>(null), fe = useRef<THREE.Group>(null), vm = useRef<THREE.Mesh>(null), orO = useRef<THREE.Group>(null), orM = useRef<THREE.Group>(null)
  const s = useRef({ v: 0, tog: 0, vo: 0, li: 1, uO: 0, uM: 0, sc: simi ? 0.5 : 0.8, sn: 0, k: 1, tO: 0, tM: 0 }), q = useMemo(() => new THREE.Quaternion(), []), Zz = useMemo(() => new THREE.Vector3(0, 0, 1), []), dO = useMemo(() => new THREE.Vector3(), []), dM = useMemo(() => new THREE.Vector3(), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), k = 1 - Math.exp(-dt * 7), c = s.current, tog = SK.ham === 1 ? SK.tog : 0
    c.v += ((SK.ham ? 0 : SK.v) - c.v) * k; c.tog += (tog - c.tog) * k; c.vo += (SK.vodvar - c.vo) * k; c.li += (SK.lidbond - c.li) * k; c.k += ((SK.ham === 2 ? 0 : 1) - c.k) * k; c.sn += ((SK.ham === 2 ? 1 : 0) - c.sn) * k * 0.6
    const capO = 0.36 + 0.5 * c.vo, capM = SK.lidbond ? 1.6 : 0.88
    if (SK.ham === 1) { if (c.tog > capO) SK.oxlUr = 1; if (c.tog > capM) SK.mjodmUr = 1 }
    c.uO += (SK.oxlUr - c.uO) * k * 1.3; c.uM += (SK.mjodmUr - c.uM) * k; SK.oxl = SK.oxlUr ? 0 : 1 - c.tog / capO; SK.mjodm = SK.mjodmUr ? 0 : 1 - c.tog / capM
    // Sveiflan: herðablaðið tekur um þriðjung. Mjöðmin stoppar við 45 gráður.
    const tO = c.v * 170 * g, tM = Math.min(45 * g, tO), h = Math.max(0, tO - 0.45) * 0.36; c.tO = tO; c.tM = tM
    // Viðbeinið lyftist um bringubeinsendann og herðablaðið hangir á ytri enda þess.
    um(vb.current!, VB, q.setFromAxisAngle(Zz, h * 0.45)); vb.current!.updateMatrix(); hv.set(...AH).applyMatrix4(vb.current!.matrix); um(herda.current!, AH, q.setFromAxisAngle(Zz, h)); herda.current!.position.x += hv.x - AH[0]; herda.current!.position.y += hv.y - AH[1]; herda.current!.updateMatrix(); hv.set(OX.c[0], OX.c[1], OX.c[2] + 0.02).applyMatrix4(herda.current!.matrix); geiri.current!.position.copy(hv); um(uh.current!, OX.c, q.setFromAxisAngle(Zz, tO - h)); um(fe.current!, MJ.c, q.setFromAxisAngle(Zz, tM))
    // Kúlan fer fram og niður úr axlarskálinni en út og niður úr mjaðmarskálinni.
    const e = c.uO, titr = Math.sin(performance.now() * 0.05) * 0.003 * Math.min(1, c.tog * 1.6)
    dO.copy(DIRO).multiplyScalar(0.03 * Math.min(1, c.tog / capO) * (1 - e) + titr).add(ZERO); dO.x += -0.16 * e + 0.16 * Math.sin(Math.PI * e); dO.y -= 0.36 * e; dO.z += 0.27 * e + 0.1 * Math.sin(Math.PI * e)
    dM.copy(DIRM).multiplyScalar(0.012 * Math.min(1, c.tog / capM) * (1 - c.uM) + titr * 0.5 + 0.42 * c.uM); uh.current!.position.add(dO); fe.current!.position.add(dM)
    const p = G.vod.attributes.position; for (let i = 0; i < p.count; i++) { const w = G.w[i], j = i * 3; p.setXYZ(i, G.gr[j] + dO.x * w, G.gr[j + 1] + dO.y * w, G.gr[j + 2] + dO.z * w) } p.needsUpdate = true
    const syn = SK.ham === 1 ? 1 : 0; E.vod.opacity += ((syn ? 0.35 + 0.6 * c.vo : 0) - E.vod.opacity) * k; vm.current!.visible = E.vod.opacity > 0.02; E.vod.emissiveIntensity = 0.28 * c.vo; E.vod.depthWrite = c.vo > 0.5
    c.sc += ((SK.ham === 0 ? (simi ? 0.58 : 0.8) : SK.ham === 1 ? (simi ? 1.1 : 1.5) : simi ? 1.4 : 2) - c.sc) * k * 0.7
    const S = c.sc, yo = SK.ham === 0 ? (simi ? -0.3 : 0.1) : simi ? -0.15 : 0.35, ym = SK.ham === 0 ? (simi ? 0.3 : 1.0) : SK.ham === 2 ? yo - 0.35 : yo
    for (const [G2, y, x] of [[yO.current!, yo, simi ? -0.65 : -1.05], [yM.current!, ym, simi ? 1.35 : 2.45]] as const) { G2.scale.setScalar(S); G2.position.x = x; G2.position.y += (y - G2.position.y) * k; G2.rotation.set(0.05, -0.3 * (1 - c.sn) - 1.15 * c.sn, 0) }
    if (adeins) { yO.current!.visible = adeins === 'oxl'; yM.current!.visible = adeins === 'mjodm'; for (const [G2, y] of [[yO.current!, 0.75], [yM.current!, 1.3]] as const) { G2.scale.setScalar(0.82); G2.position.set(-0.35, y, 0) } }
    uh.current!.visible = fe.current!.visible = c.k > 0.5
    for (const [o, d, dd, n] of [[orO.current!, DIRO, dO, OX.c], [orM.current!, DIRM, dM, MJ.c]] as const) { o.visible = c.tog > 0.03 && SK.ham === 1; o.position.set(n[0], n[1], n[2]).add(dd).addScaledVector(d, 0.3); o.quaternion.setFromUnitVectors(Yy, d); o.scale.set(1, 0.25 + 0.7 * c.tog, 1) }
  })
  const fB = (v: THREE.Vector3) => { v.applyMatrix4(fe.current!.matrix) }, spenna = () => (SK.lidbond ? Math.max(s.current.tog * 0.9, mjuk(0.5, 0.8, s.current.tM)) : 0)
  const Or = () => <><mesh material={E.or} position={[0, 0.25, 0]} raycast={() => null}><cylinderGeometry args={[0.02, 0.02, 0.5, 10]} /></mesh><mesh material={E.or} position={[0, 0.56, 0]} raycast={() => null}><coneGeometry args={[0.055, 0.14, 16]} /></mesh></>
  const [ox, oy, oz] = OX.c, [mx, my, mz] = MJ.c
  return <group>
    <group ref={yO}><group position={[-ox, -oy, -oz]}>
      <mesh ref={vb} geometry={G.vid} material={E.vid} raycast={() => null} />
      <group ref={herda}><mesh geometry={G.herda} material={E.bein} raycast={() => null} /><mesh geometry={G.lo.g} material={E.brun} raycast={() => null} /><mesh ref={vm} geometry={G.vod} material={E.vod} frustumCulled={false} raycast={() => null} renderOrder={3} />
        <group ref={uh}><mesh geometry={G.uh} material={E.kula} raycast={() => null} /></group></group>
      <group ref={orO}>{Or()}</group><group ref={geiri} position={[ox, oy, oz + 0.02]}><Geiri r={1.5} horn={() => s.current.tO} lina="#ffb14a" /></group>{oxl ?? (!adeins && <Merki position={[ox + 0.05, oy + 0.08, oz + 0.2]} texti="Öxl" hlid={70} flokkur="lina" />)}</group></group>
    <group ref={yM}><group position={[-mx, -my, -mz]}>
      <mesh geometry={G.mj} material={E.bein} raycast={() => null} /><mesh geometry={G.lm.g} material={E.brun} raycast={() => null} /><group ref={fe}><mesh geometry={G.f} material={E.kula} raycast={() => null} /></group>
      <group visible={SK.lidbond > 0 && SK.ham !== 2}><Knippi {...G.il} mid={[0.02, 0, 0.09]} r={0.034} fB={fB} virkni={spenna} litur="#b8a584" virkur="#ff7a4a" bunga={0.25} sin={0} /><Knippi {...G.pu} mid={[0, 0, 0.09]} r={0.028} fB={fB} virkni={spenna} litur="#a8957a" virkur="#ff7a4a" bunga={0.25} sin={0} /><Knippi {...G.is} mid={[0, 0, -0.08]} r={0.032} fB={fB} virkni={spenna} litur="#a8957a" virkur="#ff7a4a" bunga={0.25} sin={0} /></group>
      <group ref={orM}>{Or()}</group><group position={[mx, my, mz + 0.02]}><Geiri r={1.5} horn={() => s.current.tM} lina="#4fe0b0" /></group>{mjodm ?? (!adeins && <Merki position={[mx + 0.02, my + 0.05, mz + 0.24]} texti="Mjöðm" hlid={simi ? -60 : 90} flokkur="lina" />)}</group></group>
  </group>
}
const Yy = new THREE.Vector3(0, 1, 0)
