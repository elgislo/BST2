import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Aedabutur } from '../../hormon/Ahrif'
import { Mast, ror } from '../../ofnaemi/grunnur'
import { Hudsneid, THROTI } from '../../ofnaemi/Leidir'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../sena'
import { type P3, Kjarni, OpinFruma, Skurdur, lerp } from './sameiginlegt/grunnur'

const LYF = '#ff6fc0', HIS = '#ff9a4d', HYD = '#7fe0a0', VOKVI = '#ffe39a'

/* ---------- Ofsakláði: þroti í húðinni ---------- */
const MD: P3[] = [[-0.55, -1.95, 0.22], [2.3, -2, 0.22]], VX = [-2.1, -0.7, 0.75, 2.2]
export function Flekkur({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.7), g = useNet('mark-loratadin')
  const vid = useVef({ a: '#8fc7c4', b: '#2f6468', tid: 2.4, hryf: 0.03 }), taug = useVef({ a: '#f0d27a', b: '#a07a2c', tid: 3, hryf: 0.02, gljai: 0.4 })
  const m = useMemo(() => ({
    aed: ror([[-3.5, -3.05, 0.12], [-1.8, -2.98, 0.16], [0, -3.06, 0.16], [1.8, -2.98, 0.16], [3.5, -3.05, 0.12]], 0.3, 90, 24),
    taug: [ror([[-3.4, -2.35, 0.14], [-2.4, -2.2, 0.16], [-1.75, -1.7, 0.16], [-1.55, -1.15, 0.14], [-1.5, -0.72, 0.12]], 0.075, 70, 14), ror([[-2.1, -2.02, 0.16], [-2.3, -1.5, 0.16], [-2.35, -0.8, 0.12]], 0.05, 40, 12)],
  }), [])
  return <group position={sima ? [0.1, 1.45, 0] : [1.35, 1.75, 0]} rotation={[0.24, -0.12, 0]} scale={sima ? 0.6 : 0.98}>
    <Hudsneid k={() => lerp(1, 0.1, L.current)} rodi={() => lerp(1, 0.12, L.current)} />
    {MD.map((p, i) => <Mast key={i} p={p} k={0.2} losun={() => 1} korn={40} />)}
    <mesh geometry={m.aed} raycast={() => null}><meshPhysicalMaterial color="#c8303c" roughness={0.35} clearcoat={0.7} /></mesh>
    {m.taug.map((q, i) => <mesh key={i} geometry={q} material={taug} raycast={() => null} />)}
    {VX.map((x, i) => <group key={i} position={[x, -2.7, 0.3]} scale={0.12}><mesh geometry={g.mark} material={vid} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#bfe2e0" /></group>)}
    {/* Mastfrumurnar losa histamín hvort sem lyfið er til staðar eða ekki */}
    <Agnir n={120} litur={HIS} ljos={0.75} r={0.042} f={(i, t, o) => { const u = (slembi(i, 1356) + t * 0.13) % 1, q = MD[i % 2], a = slembi(i, 1357) * 6.283, z = mjuk(0, 1, u), nid = i % 3 !== 0, burt = nid && L.current > slembi(i, 1358) ? mjuk(0.62, 1, u) : 0; const x1 = nid ? VX[(i % 2) * 2 + (i % 4 > 1 ? 1 : 0)] : i % 2 ? 1.4 + slembi(i, 1359) * 1.6 : -1.6 + slembi(i, 1359) * 1.4; o.position.set(lerp(q[0] + Math.cos(a) * 0.52, x1, z) + burt * (slembi(i, 1360) - 0.5) * 1.6, lerp(q[1] + Math.sin(a) * 0.52, nid ? -2.52 : -0.95, z) + burt * 0.45, 0.42); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    {/* Vökvi úr blóðinu lyftir húðinni */}
    <Agnir n={130} litur={VOKVI} ljos={0.4} r={0.046} f={(i, t, o) => { if (slembi(i, 1361) < L.current * 0.93) return false; const u = (slembi(i, 1362) + t * 0.1) % 1; o.position.set(THROTI[0] + (slembi(i, 1363) - 0.5) * 3.2, lerp(-2.8, -0.72, u), 0.28); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 4)) }} />
    {/* Boð um kláða */}
    <Agnir n={8} litur="#ffffff" ljos={1.3} r={0.075} gegn={0.85} f={(i, t, o) => { const s = t * 0.5 + i / 8, u = s % 1; if (slembi(i + Math.floor(s) * 8, 1364) < L.current * 0.95) return false; const k = mjuk(0, 1, u); o.position.set(lerp(-1.5, -3.4, k * k), lerp(-0.72, -2.35, Math.pow(k, 0.7)), 0.24); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
    <Agnir n={4 + 22} litur={LYF} ljos={0.7} f={(i, t, o) => { const k = L.current; if (k < 0.03) return false; if (i < 4) { o.position.set(VX[i], lerp(-3, -2.57, mjuk(0, 0.8, k)), 0.5); o.rotation.set(0, 0, 1.2); o.scale.setScalar(1.15 * k); return } const u = (slembi(i, 1365) + t * 0.05) % 1; o.position.set((u - 0.5) * 6.8, -3.02 + (slembi(i, 1366) - 0.5) * 0.3, 0.5); o.rotation.set(0, 0, i + t); o.scale.setScalar(0.75 * k * Math.min(1, u * 12, (1 - u) * 12)) }}><capsuleGeometry args={[0.055, 0.11, 8, 14]} /></Agnir>
    <Merki position={[THROTI[0] + 0.3, lyf ? 0.12 : 0.55, THROTI[2]]} hlid={sima ? -80 : 80} texti={lyf ? 'Þrotinn hjaðnar' : 'Þroti og roði'} flokkur="lina fremst" />
    <Merki position={[MD[1][0] + 0.45, MD[1][1] + 0.1, 0.4]} hlid={sima ? 110 : 60} texti="Mastfruma" flokkur="lina daufur" />
    <Merki position={[VX[2], -2.62, 0.6]} hlid={150} texti={lyf ? 'Lyfið situr í H1-viðtaka' : 'Histamín á H1-viðtaka'} flokkur="lina fremst" />
    <Merki position={[-2.4, -1.25, 0.3]} hlid={-50} texti={lyf ? 'Taugin róast' : 'Boð um kláða'} flokkur="lina" />
  </group>
}

/* ---------- Heilinn: átta viðtakar sýna hlutfallið ---------- */
const DX = [-3.4, 0.2, 3.4], NV = 8, VX8 = Array.from({ length: NV }, (_, i) => -3.5 + i), VY = 1.95, HYDSETT = [0, 2, 3, 5, 6], LYFSETT = 4
export function Heilinn({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.8), d = useNet('mark-loperamid'), v = useNet('mark-loratadin'), ljomi = useRef<THREE.MeshPhysicalMaterial>(null)
  const da = useVef({ a: '#d8923e', b: '#7e4614', tid: 2.4, hryf: 0.03 }), vid = useVef({ a: '#8fc7c4', b: '#2f6468', tid: 2.4, hryf: 0.03 })
  const m = useMemo(() => {
    const p: P3[] = [[-8, 3.1, -0.6], [-5.6, 2.75, -0.3], [-3.6, 2.68, 0], [0, 2.85, 0], [3.6, 2.68, 0], [5.6, 2.8, -0.3], [8, 3.2, -0.6]], r = [0.3, 0.42, 0.6, 0.85, 0.6, 0.42, 0.3]
    const c = new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q))), n = 120, k = 32, g = new THREE.TubeGeometry(c, n, 1, k), a = g.attributes.position, q = new THREE.Vector3(), w = new THREE.Vector3()
    for (let i = 0; i <= n; i++) { c.getPointAt(i / n, q); const s = (i / n) * (r.length - 1), j = Math.min(r.length - 2, Math.floor(s)), R = lerp(r[j], r[j + 1], mjuk(0, 1, s - j)); for (let h = 0; h <= k; h++) { const e = i * (k + 1) + h; w.fromBufferAttribute(a, e).sub(q).multiplyScalar(R).add(q); a.setXYZ(e, w.x, w.y, w.z) } }
    g.computeVertexNormals(); return g
  }, [])
  /** Er viðtaki i upptekinn af lyfi? 0 til 1. */
  const sett = (i: number) => Math.max(HYDSETT.includes(i) ? 1 - L.current : 0, i === LYFSETT ? L.current : 0)
  useFrame(({ clock }) => { if (ljomi.current) ljomi.current.emissiveIntensity = lerp(0.08, 0.24 + 0.1 * Math.sin(clock.elapsedTime * 5), L.current) })
  return <group position={sima ? [0, 0.95, 0] : [1.1, 0.1, 0]} scale={sima ? 0.44 : 0.82}>
    <mesh geometry={m} raycast={() => null}><meshPhysicalMaterial ref={ljomi} color="#8d6cae" emissive="#ffc46a" emissiveIntensity={0.1} roughness={0.45} clearcoat={0.5} /></mesh>
    {VX8.map((x, i) => <group key={i} position={[x, VY + 0.12 * Math.cos(x * 0.45) - 0.02, 0.45]} rotation={[0, 0, Math.PI]} scale={0.165}><mesh geometry={v.mark} material={vid} raycast={() => null} /><Skurdur g={v.mark_flotur} litur="#bfe2e0" /></group>)}
    {/* Histamín kemst aðeins að lausum viðtökum */}
    <Agnir n={NV * 5} litur={HIS} ljos={0.75} r={0.075} f={(i, t, o) => { const k = i % NV, u = (slembi(i, 1367) + t * 0.16) % 1, s = sett(k), e = s > 0.5 ? mjuk(0.5, 1, u) : 0; o.position.set(VX8[k] + (1 - mjuk(0, 0.6, u)) * (slembi(i, 1368) - 0.5) * 1.8 + e * (slembi(i, 1369) - 0.5) * 1.3, lerp(1 + slembi(i, 1370) * 0.3, s > 0.5 ? 1.45 : 1.76, mjuk(0, 0.6, u)) - e * 0.3, 0.72); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    {/* Lyfin í viðtökunum: fimm af átta og einn af átta */}
    <Agnir n={HYDSETT.length} litur={HYD} ljos={0.6} f={(i, _t, o) => { o.position.set(VX8[HYDSETT[i]], 1.79, 0.74); o.rotation.set(0.4, i, 0.4); o.scale.setScalar(1.3 * (1 - L.current)) }}><octahedronGeometry args={[0.13, 0]} /></Agnir>
    <Agnir n={1} litur={LYF} ljos={0.7} f={(_i, _t, o) => { o.position.set(VX8[LYFSETT], 1.79, 0.76); o.rotation.set(0, 0, 1.2); o.scale.setScalar(1.25 * L.current) }}><capsuleGeometry args={[0.08, 0.15, 8, 14]} /></Agnir>
    {[-5.25, 0, 5.25].map((x) => <OpinFruma key={x} x={x} y={-0.55} w={5.15} h={1.8} d={1.4} a="#7a3a4c" b="#481f33" himna="#c98a96" />)}<Kjarni p={[-1.3, -0.45, -0.85]} r={0.42} /><Kjarni p={[4.9, -0.45, -0.85]} r={0.42} />
    {DX.map((x) => <mesh key={x} geometry={d.mark} material={da} position={[x, -1.22, 0.2]} rotation={[0, 0, Math.PI]} scale={0.34} raycast={() => null} />)}
    <group position={[0, -2.95, -0.4]}><Aedabutur y={0} r={0.9} l={15} korn={44} /></group>
    {/* Hýdroxýsín fer beint í gegn */}
    <Agnir n={42} litur={HYD} ljos={0.55} f={(i, t, o) => { if (L.current > 0.97) return false; const w = (slembi(i, 1371) + t * 0.09) % 1, x0 = (slembi(i, 1372) - 0.5) * 9.5; o.position.set(x0 + 0.1 * Math.sin(t + i), lerp(-2.9, 1.3, w), 0.6); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, w * 8, (1 - w) * 6) * (1 - L.current)) }}><octahedronGeometry args={[0.12, 0]} /></Agnir>
    {/* Dælan skilar flestum cetírizínsameindum aftur í blóðið */}
    <Agnir n={48} litur={LYF} ljos={0.6} f={(i, t, o) => {
      if (L.current < 0.03) return false; const w = (slembi(i, 1373) + t * 0.1) % 1, dx = DX[i % 3], s = i % 2 ? 1 : -1, x0 = dx + s * (0.8 + slembi(i, 1374) * 0.5); let x: number, y: number
      if (i % 12 === 0) { x = x0; y = lerp(-2.9, 1.3, w) } else if (w < 0.42) { x = x0; y = lerp(-2.9, -0.35 + 0.25 * slembi(i, 1375), w / 0.42) } else if (w < 0.58) { const k = mjuk(0, 1, (w - 0.42) / 0.16); x = lerp(x0, dx, k); y = lerp(-0.35 + 0.25 * slembi(i, 1375), -0.9, k) } else { const k = (w - 0.58) / 0.42; x = dx + (slembi(i, 1376) - 0.5) * 1.5 * k; y = lerp(-0.9, -3.2, k) }
      o.position.set(x, y, 0.62); o.rotation.set(0, 0, i + t); o.scale.setScalar(Math.min(1, w * 8, (1 - w) * 6) * L.current)
    }}><capsuleGeometry args={[0.07, 0.14, 8, 14]} /></Agnir>
    <Merki position={[0, 3.3, 0.6]} texti={lyf ? 'Heilafruman vakir' : 'Heilafruman dofnar'} flokkur="fremst" />
    <Merki position={[lyf ? VX8[LYFSETT] : VX8[6], 1.7, 0.8]} hlid={150} texti={lyf ? 'Einn viðtaki af átta' : 'Fimm viðtakar af átta'} flokkur="lina fremst" />
    <Merki position={[3.65, -1, 0.6]} hlid={sima ? 130 : 50} texti={lyf ? 'Dælan hendir lyfinu út' : 'Dælan grípur ekkert'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    <Merki position={[-4.2, 0.12, 0.2]} texti="Æðaveggur" flokkur="daufur" />
    <Merki position={[-3, -3.1, 0.7]} texti="Blóð" flokkur="daufur" />
  </group>
}
