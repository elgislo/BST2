import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Blodrur, lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { useBodefni } from './sameiginlegt/bodefni'

/** st: steinn í útganginum. vi: ensím sem virkjast inni í brisinu. sk: frumur sem hafa skemmst. fi: fitudrep. bl: blæðing. fl: ensím sem frumurnar losa. */
const STIG = [
  { st: 0, vi: 0, sk: 0, fi: 0, bl: 0, fl: 1, merki: 'Ensímin eru óvirk hér' },
  { st: 1, vi: 0.1, sk: 0, fi: 0, bl: 0, fl: 0.9, merki: 'Safinn kemst ekki út' },
  { st: 1, vi: 0.65, sk: 0.2, fi: 0.15, bl: 0, fl: 0.9, merki: 'Trypsín kviknar of snemma' },
  { st: 1, vi: 1, sk: 0.55, fi: 0.55, bl: 0.35, fl: 0.7, merki: 'Brisið meltir sjálft sig' },
  { st: 1, vi: 1, sk: 0.85, fi: 1, bl: 1, fl: 0.5, merki: 'Drep og blæðing' },
  { st: 0, vi: 0.25, sk: 0.4, fi: 0.4, bl: 0.1, fl: 0.25, merki: 'Lítið losnar af ensímum' },
  { st: 0, vi: 0.15, sk: 0.1, fi: 0.1, bl: 0, fl: 0.8, merki: 'Safinn kemst aftur út' },
]
const KIRTLAR: P3[] = [[-2.35, 1.75, 0], [-2.75, -1.05, 0], [0.05, 2.35, -0.1], [0.05, -1.95, 0.05]], RK = 0.92, NF = 12
/** Gangar frá hverjum kirtli í aðalganginn og út í skeifugörn. */
const GONG = KIRTLAR.map((p, i) => new THREE.CatmullRomCurve3(([p, [lerp(p[0], [-0.9, -0.9, 0.9, 1.1][i], 0.55), lerp(p[1], 0.2, 0.55), 0], [[-0.9, -0.7, 0.95, 1.2][i], 0.25, 0], [1.9, 0.02, 0], [2.75, -0.3, 0], [3.5, -0.55, 0]] as P3[]).map((q) => new THREE.Vector3(...q)), false, 'centripetal'))
const FRUMA = Array.from({ length: KIRTLAR.length * NF * 2 }, (_, i) => { const k = i % KIRTLAR.length, j = Math.floor(i / KIRTLAR.length), aftan = j >= NF, w = ((j % NF) / NF) * 6.283 + (aftan ? 0.26 : 0), r = aftan ? RK * 0.62 : RK; return { k, w, x: KIRTLAR[k][0] + Math.cos(w) * r, y: KIRTLAR[k][1] + Math.sin(w) * r, z: KIRTLAR[k][2] + (aftan ? -0.55 : -0.05) } })
const FITA = Array.from({ length: 46 }, (_, i) => [lerp(-4.1, 2.3, slembi(i, 51)), lerp(-3.1, 3.4, slembi(i, 52)), -0.9 - 0.5 * slembi(i, 53)] as P3).filter((p) => KIRTLAR.every((k) => Math.hypot(k[0] - p[0], k[1] - p[1]) > 1.05))
/** Kirtilblöðrur í brisi með göngum út í skeifugörn. Ensímin eiga ekki að virkjast fyrr en þangað er komið. */
export function Kirtilblodrur({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), ST = useMjukt(a.st, 1.2), VI = useMjukt(a.vi, 0.6), SK = useMjukt(a.sk, 0.5), FI = useMjukt(a.fi, 0.5), BL = useMjukt(a.bl, 0.5), FL = useMjukt(a.fl, 0.8), steinn = useRef<THREE.Mesh>(null)
  const fruma = useVef({ a: '#f0c090', b: '#b87a50', tid: 4, hryf: 0.03, gljai: 0.5 }), daud = useVef({ a: '#8a6a68', b: '#4a3238', tid: 6, hryf: 0.07, gljai: 0.2 }), gorn = useVef({ a: '#e0a08c', b: '#a8604f', tid: 3, hryf: 0.05, tvihlida: true }), { e: fita, u: uf } = useBodefni({ a: '#f2cf62', b: '#c89a34', tid: 3, hryf: 0.02, gljai: 0.7 }, 'fitudrep', 'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.91,.86)*(.72+.4*vs(vO*14.)),kD);', { kD: 0 })
  const e = useMemo(() => ({ gangur: new THREE.MeshPhysicalMaterial({ color: '#f0d8a0', transparent: true, opacity: 0.24, roughness: 0.15, clearcoat: 1, depthWrite: false }) }), [])
  const M = useMemo(() => ({ gong: GONG.map((c) => new THREE.TubeGeometry(c, 90, 0.2, 18)), totur: (() => { const s = new THREE.CylinderGeometry(1.5, 1.5, 7.4, 64, 30, true, Math.PI * 0.8, Math.PI * 0.85), p = s.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), k = 1 + 0.07 * Math.cos(y * 9); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k) } s.computeVertexNormals(); return s })() }), [])
  const rod = (i: number) => slembi(i, 1), skemmd = (i: number) => mjuk(rod(i) - 0.06, rod(i) + 0.08, SK.current * 1.05)
  useFrame(() => { uf.kD.value = 0.95 * FI.current; if (steinn.current) { steinn.current.scale.setScalar(Math.max(0.001, ST.current)); steinn.current.position.x = lerp(3.6, 2.72, ST.current) } })
  const v = useMemo(() => new THREE.Vector3(), [])
  /** Ensím á leið um ganginn. Skilar hvort það er virkt. Steinninn stoppar þau og þau safnast upp. */
  const ensim = (i: number, t: number, o: THREE.Object3D) => {
    if (slembi(i, 2) > FL.current) return -1
    const c = GONG[i % 4], u0 = (slembi(i, 3) + t * 0.075) % 1, stopp = ST.current > 0.5, u = stopp ? u0 * (0.35 + 0.5 * slembi(i, 4)) : u0; c.getPoint(Math.min(1, u), v); o.position.copy(v)
    const d = (stopp ? 0.16 : 0.1) * (1 + (u > 0.93 ? 4 : 0)); o.position.x += (slembi(i, 5) - 0.5) * d * 2; o.position.y += (slembi(i, 6) - 0.5) * d * 2 - (u > 0.93 ? (u - 0.93) * 14 : 0); o.position.z += 0.08
    /* Þegar gangurinn er fullur leka virk ensím út í vefinn */
    if (stopp && slembi(i, 7) < VI.current * 0.75) { const k = i % 4, w = slembi(i, 8) * 6.283, r = ((slembi(i, 9) + t * 0.12) % 1) * 1.55; o.position.set(KIRTLAR[k][0] + Math.cos(w) * r, KIRTLAR[k][1] + Math.sin(w) * r, 0.42); o.scale.setScalar(Math.min(1, r * 4, (1.55 - r) * 4)); return 1 }
    o.scale.setScalar(Math.min(1, u0 * 10, (1 - u0) * 9)); return u > 0.9 ? 1 : slembi(i, 10) < VI.current ? 1 : 0
  }
  return <group position={sima ? [0.1, 0.8, 0] : [0.75, 0.08, 0]} rotation={[0.05, -0.06, 0]} scale={sima ? 0.42 : 0.83}>
    <Blodrur n={FITA.length} e={fita} f={(i, t, o) => { o.position.set(...FITA[i]); o.scale.setScalar((1.9 + 0.7 * slembi(i, 54)) * (1 + 0.01 * Math.sin(t + i))) }} />
    <Blodrur n={FRUMA.length} e={fruma} f={(i, t, o) => { const f = FRUMA[i], k = 1 - skemmd(i), b = 1 + 0.12 * mjuk(0, 0.5, VI.current); o.position.set(f.x, f.y, f.z); o.rotation.z = f.w; o.scale.set(1.55, 1.12, 1.3).multiplyScalar(Math.max(0.001, k * b * (1 + 0.02 * Math.sin(t * 1.6 + i)))) }} />
    <Blodrur n={FRUMA.length} e={daud} f={(i, _t, o) => { const f = FRUMA[i], k = skemmd(i); o.position.set(f.x + 0.06 * Math.sin(i), f.y - 0.05 * k, f.z); o.rotation.set(i, i, f.w); o.scale.set(1.15, 0.72, 0.9).multiplyScalar(Math.max(0.001, k)) }} />
    <Agnir n={KIRTLAR.length * NF} litur="#5a2f78" ljos={0.05} f={(i, _t, o) => { const f = FRUMA[i]; if (skemmd(i) > 0.5) return false; o.position.set(f.x + 0.12 * Math.cos(f.w), f.y + 0.12 * Math.sin(f.w), f.z + 0.33); o.scale.set(1, 1, 0.6) }}><sphereGeometry args={[0.1, 18, 12]} /></Agnir>
    {/* Korn með óvirkum ensímum við innri brún hverrar frumu */}
    <Agnir n={KIRTLAR.length * NF * 4} litur="#fff" lita={(i, c) => { c.set('#7a9cff').lerp(new THREE.Color('#ff7a2a'), slembi(i, 11) < VI.current ? 1 : 0) }} f={(i, t, o) => { const f = FRUMA[i % (KIRTLAR.length * NF)], j = Math.floor(i / (KIRTLAR.length * NF)); if (skemmd(i % (KIRTLAR.length * NF)) > 0.4) return false; const d = -0.12 - 0.09 * (j % 2), h = (j - 1.5) * 0.07; o.position.set(f.x + Math.cos(f.w) * d - Math.sin(f.w) * h, f.y + Math.sin(f.w) * d + Math.cos(f.w) * h, f.z + 0.34 + 0.02 * Math.sin(t * 2 + i)) }}><sphereGeometry args={[0.052, 12, 9]} /></Agnir>
    {M.gong.map((q, i) => <mesh key={i} geometry={q} material={e.gangur} renderOrder={4} raycast={() => null} />)}
    <Agnir n={190} litur="#7a9cff" ljos={0.45} f={(i, t, o) => ensim(i, t, o) === 0}><sphereGeometry args={[0.075, 14, 10]} /></Agnir>
    <Agnir n={190} litur="#ff7a2a" ljos={0.75} f={(i, t, o) => { const k = ensim(i, t, o); o.rotation.set(t * 2 + i, t + i, 0); return k === 1 }}><octahedronGeometry args={[0.105, 0]} /></Agnir>
    <mesh ref={steinn} position={[2.72, -0.28, 0.1]} raycast={() => null}><dodecahedronGeometry args={[0.36, 0]} /><meshPhysicalMaterial color="#b8841e" roughness={0.45} clearcoat={0.5} /></mesh>
    {/* Skeifugörnin */}
    <mesh geometry={M.totur} material={gorn} position={[4.75, 0, -0.2]} raycast={() => null} />
    {/* Bólga og blæðing */}
    <Agnir n={90} litur="#c81824" ljos={0.12} f={(i, t, o) => { if (slembi(i, 12) > BL.current) return false; const k = i % 4, w = slembi(i, 13) * 6.283, r = 0.5 + 1.15 * Math.sqrt(slembi(i, 14)); o.position.set(KIRTLAR[k][0] + Math.cos(w) * r, KIRTLAR[k][1] + Math.sin(w) * r, 0.05 + 0.3 * slembi(i, 15)); o.scale.set(1, 0.8, 0.4).multiplyScalar(0.7 + 0.9 * slembi(i, 16) + 0.05 * Math.sin(t * 2 + i)) }}><sphereGeometry args={[0.17, 16, 12]} /></Agnir>
    <Merki position={sima ? [-0.9, -3.4, 0.5] : [KIRTLAR[2][0], KIRTLAR[2][1] + 1.32, 0.4]} hlid={0} texti={a.merki} flokkur={stig || s ? 'fremst' : ''} />
    <Merki position={[2.72, sima ? 0.75 : 0.62, 0.5]} texti={a.st ? 'Steinn lokar útganginum' : 'Brisgangur'} flokkur={a.st ? '' : 'daufur'} />
    <Merki position={[4.4, sima ? -3 : -2.2, 0.9]} texti={a.st ? 'Skeifugörn' : sima ? 'Ensím kvikna í görninni' : 'Ensím kvikna fyrst í skeifugörn'} flokkur="daufur" />
    {!sima && a.fi > 0.3 && <Merki position={[-1.1, 0.35, 0.5]} texti={a.fi > 0.8 ? 'Fitan verður krítarhvít' : 'Fituvefur skemmist'} flokkur="daufur" />}
  </group>
}
