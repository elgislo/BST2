import { useMemo, type RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { Sulur } from '../Erfdamerking'
import { Hundrad } from '../Kynlitningar'
import { Mott, Rammi, S, type P3 } from '../Rammi'

const GAST = '#e8b04a', HIST = '#6ab0c8', SYRA = '#d8e05a', LYF = '#d04a3c', FITA = '#f0d890'

/** Magi, skeifugörn og bris. Æxlið situr á öðrum hvorum staðnum og gastrín streymir í magann. */
const AEXLI: P3[] = [[-0.62, -0.05, 0.38], [0.12, 0.08, 0.2]]
export function Aexlid({ v }: Senueigindi) {
  const g = useNet('bris'), f = useMjukt(v, 1.4), magi = useVef({ a: '#d89088', b: '#a05a58', tid: 5, hryf: 0.012, gljai: 0.4 }), skeif = useVef({ a: '#c87a68', b: '#8e4a42', tid: 6, hryf: 0.012, gljai: 0.4 }), bris = useVef({ a: '#e0b088', b: '#b07a58', tid: 9, hryf: 0.02, gljai: 0.3 })
  /* Maginn verður gegnsær svo brisið á bak við hann sjáist. */
  useMemo(() => { magi.transparent = true }, [magi])
  useFrame(() => { const o = 1 - 0.78 * f.current; magi.opacity = o; magi.depthWrite = o > 0.98 })
  const leid = useMemo(() => AEXLI.map((a) => Array.from({ length: 12 }, (_, i) => new THREE.CatmullRomCurve3([new THREE.Vector3(...a), new THREE.Vector3(a[0] * 0.7 - 0.05 + 0.2 * (slembi(i, 1) - 0.5), a[1] + 0.35, 0.72), new THREE.Vector3(0.35 + 0.3 * (slembi(i, 2) - 0.5), 0.45 + 0.4 * slembi(i, 3), 0.72)]))), [])
  return <Rammi y={0.1} snu={[0.1, -0.12, 0]}><group scale={2.5} position={[-0.1, -0.55, 0]}>
    <mesh geometry={g.magi} material={magi} renderOrder={5} raycast={() => null} /><mesh geometry={g.skeifugorn} material={skeif} raycast={() => null} /><mesh geometry={g.bris} material={bris} raycast={() => null} />
    {AEXLI.map((p, j) => <Agnir key={j} n={14} litur="#9a5fb0" ljos={0.1} r={0.055} f={(i, t, o) => { const k = S(1 - Math.abs(f.current - j), 0.3, 1); if (k < 0.03) return false; const y = 1 - (i + 0.5) / 7, w = i * 2.4, r = Math.sqrt(Math.max(0, 1 - y * y)) * 0.07; o.position.set(p[0] + Math.cos(w) * r, p[1] + y * 0.07, p[2] + Math.sin(w) * r); o.scale.setScalar(k * (1 + 0.04 * Math.sin(t * 2 + i))) }} />)}
    <Agnir n={96} litur={GAST} ljos={0.3} r={0.022} f={(i, t, o) => { const h = i % 2; if (Math.abs(f.current - h) > 0.4) return false; const u = (slembi(i, 4) + t * 0.13) % 1; leid[h][(i >> 1) % 12].getPoint(u, o.position); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
  </group>
    <Merki position={[1.7, 2.1, 0]} texti="Magi" flokkur="daufur" /><Merki position={[-2.35, -1.55, 0]} texti="Skeifugörn" flokkur="daufur" /><Merki position={[1.85, -1.05, 0]} texti="Bris" flokkur="daufur" />
    <Merki key={v} position={[0, -2.75, 0]} texti={v ? 'Æxli í brisinu' : 'Æxli í vegg skeifugarnar'} flokkur="fremst" />
  </Rammi>
}

/** Röð af veggfrumum. Gastrín kemur að neðan, ECL-frumur losa histamín og dælurnar efst senda sýru upp í magaholið. */
const VF = [-2.6, -1.3, 0, 1.3, 2.6], ECL = [-1.95, 0.65, 1.95]
function Sellur({ gastrin, syra, lyf = 0, merki, lykill }: { gastrin: number; syra: number; lyf?: number; merki: string; lykill: number }) {
  const ga = useMjukt(gastrin, 1), sy = useMjukt(syra, 0.9), ly = useMjukt(lyf, 1.2), him = useMemo(() => new THREE.SphereGeometry(0.6, 48, 34), [])
  return <Rammi y={0.35} snu={[0.12, -0.18, 0]}>
    {VF.map((x) => <group key={x} position={[x, 0, 0]}>
      <mesh geometry={him} scale={[1.02, 1.35, 0.9]} renderOrder={4} raycast={() => null}><meshPhysicalMaterial color="#c86a86" transparent opacity={0.42} depthWrite={false} roughness={0.6} envMapIntensity={0.3} /></mesh>
      <mesh position={[0, -0.3, 0]} raycast={() => null}><sphereGeometry args={[0.22, 32, 24]} /><Mott c="#6a3a70" /></mesh>
      {[-0.26, 0, 0.26].map((d) => <mesh key={d} position={[d, 0.72 - Math.abs(d) * 0.35, 0.22]} raycast={() => null}><cylinderGeometry args={[0.085, 0.085, 0.26, 24]} /><Mott c="#7a90c8" /></mesh>)}
    </group>)}
    {ECL.map((x) => <mesh key={x} position={[x, -1.02, 0.25]} raycast={() => null}><sphereGeometry args={[0.27, 32, 24]} /><Mott c="#3f7a90" /></mesh>)}
    <mesh position={[0, -1.85, -0.1]} rotation={[0, 0, Math.PI / 2]} renderOrder={4} raycast={() => null}><cylinderGeometry args={[0.36, 0.36, 7, 40, 1, true]} /><meshPhysicalMaterial color="#b04a50" transparent opacity={0.35} side={THREE.DoubleSide} depthWrite={false} roughness={0.5} /></mesh>
    <Agnir n={80} litur={GAST} ljos={0.25} r={0.075} f={(i, t, o) => { if (slembi(i, 11) > ga.current) return false; const u = (slembi(i, 12) + t * 0.1) % 1; if (i % 3) o.position.set(-3.4 + u * 6.8, -1.85 + (slembi(i, 13) - 0.5) * 0.4, 0.1 + (slembi(i, 14) - 0.5) * 0.3); else { const e = ECL[i % ECL.length]; o.position.set(e + (slembi(i, 15) - 0.5) * 0.5, -1.8 + u * 0.6, 0.35) } o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }} />
    <Agnir n={54} litur={HIST} ljos={0.25} r={0.06} f={(i, t, o) => { if (slembi(i, 16) > ga.current) return false; const u = (slembi(i, 17) + t * 0.25) % 1, x = ECL[i % 3], til = x + (i % 2 ? 0.62 : -0.62); o.position.set(x + (til - x) * u, -0.95 + 0.6 * u, 0.55); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 5)) }} />
    <Agnir n={200} litur={SYRA} ljos={0.3} r={0.055} f={(i, t, o) => { if (slembi(i, 18) > sy.current) return false; const u = (slembi(i, 19) + t * 0.2) % 1, x = VF[i % 5] + ((i % 3) - 1) * 0.26; o.position.set(x + (slembi(i, 20) - 0.5) * 1.4 * u, 0.85 + u * 1.75, 0.22 + (slembi(i, 21) - 0.5) * 0.9 * u); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 5)) }} />
    <Agnir n={15} litur={LYF} ljos={0.12} f={(i, t, o) => { const k = S(ly.current, i * 0.03, i * 0.03 + 0.5); if (k < 0.03) return false; const d = ((i % 3) - 1) * 0.26; o.position.set(VF[Math.floor(i / 3)] + d, 0.9 - Math.abs(d) * 0.35 + (1 - k) * 0.9, 0.24); o.rotation.set(0.1 * Math.sin(t + i), i, 0); o.scale.setScalar(k) }}><icosahedronGeometry args={[0.13, 1]} /></Agnir>
    <Merki position={[-3.3, 1.9, 0]} texti="Magahol" flokkur="daufur" /><Merki position={[-0.65, -1.02, 0.4]} texti="ECL-frumur" flokkur="daufur" /><Merki position={[0, -1.98, 0.5]} texti="Blóð" flokkur="daufur" />
    <Merki key={lykill} position={[0, -2.8, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}
export const Syran = ({ v }: Senueigindi) => <Sellur gastrin={v ? 1 : 0.25} syra={v ? 1 : 0.22} lykill={v} merki={v ? 'Stöðug boð og sýran flæðir' : 'Boð þegar matur kemur'} />
export const Medferdin = ({ v }: Senueigindi) => <Sellur gastrin={v === 2 ? 0.25 : 1} syra={[1, 0.05, 0.22][v]} lyf={v === 1 ? 1 : 0} lykill={v} merki={['Sýran flæðir', 'Dælurnar eru lokaðar', 'Boðin hverfa með æxlinu'][v]} />

/** Skeifugörn og ásgörn opnaðar að framan svo innra borðið sjáist. */
const GORN: P3[] = [[-2.7, 1.9, 0], [-3, 0.6, 0], [-2.3, -0.7, 0], [-0.9, -0.95, 0], [0.2, -0.1, 0], [1, 0.9, 0], [2.1, 0.8, 0], [2.6, -0.3, 0], [2.9, -1.4, 0]]
const SAR: [number, number, number][] = [[0.06, 0.1, 1.1], [0.2, -0.35, 0.8], [0.37, 0.3, 1], [0.55, -0.15, 0.85], [0.7, 0.25, 0.95], [0.84, -0.25, 0.8]]
export function Sarin({ v }: Senueigindi) {
  const fj = useMjukt(v ? 1 : 0, 0.9), fi = useMjukt(v === 2 ? 1 : 0, 0.9), R = 0.52
  const { vegg, leid, rammar } = useMemo(() => {
    const leid = new THREE.CatmullRomCurve3(GORN.map((p) => new THREE.Vector3(...p))), nu = 170, nv = 26, stadir: number[] = [], horn: number[] = [], rammar: { n: THREE.Vector3 }[] = [], q = new THREE.Vector3(), s = new THREE.Vector3()
    for (let i = 0; i <= nu; i++) {
      const u = i / nu; leid.getPoint(u, q); leid.getTangent(u, s); const n = new THREE.Vector3(-s.y, s.x, 0).normalize(); rammar.push({ n })
      for (let j = 0; j <= nv; j++) { const w = Math.PI * (1.02 - 1.04 * (j / nv)), r = R * (1 + 0.05 * Math.sin(u * 190) * Math.sin(Math.PI * j / nv)); stadir.push(q.x + n.x * Math.cos(w) * r, q.y + n.y * Math.cos(w) * r, -Math.sin(w) * r * 1.1) }
    }
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j; horn.push(a, a + 1, a + nv + 1, a + 1, a + nv + 2, a + nv + 1) }
    const vegg = new THREE.BufferGeometry(); vegg.setAttribute('position', new THREE.Float32BufferAttribute(stadir, 3)); vegg.setIndex(horn); vegg.computeVertexNormals()
    return { vegg, leid, rammar }
  }, [])
  const stada = (u: number, d: number, z: number, o: THREE.Vector3) => { leid.getPoint(u, o); const n = rammar[Math.min(170, Math.round(u * 170))].n; o.x += n.x * d; o.y += n.y * d; o.z = z }
  const p = useMemo(() => new THREE.Vector3(), [])
  return <Rammi y={0.35} snu={[0.08, -0.12, 0]}>
    <mesh geometry={vegg} raycast={() => null}><Mott c="#c8857a" /></mesh>
    {SAR.map(([u, d, s], i) => <Sar key={i} i={i} s={s} fj={fj} stad={(stada(u, d * R, -Math.sqrt(1 - d * d) * R * 1.1 + 0.07, p), [p.x, p.y, p.z] as P3)} />)}
    <Agnir n={150} litur={SYRA} ljos={0.28} r={0.055} f={(i, t, o) => { const u = (slembi(i, 31) + t * 0.05) % 1, m = 0.28 + 0.72 * fj.current, nær = 0.2 + 0.85 * fj.current; if (slembi(i, 32) > m || u > nær) return false; stada(u, (slembi(i, 33) - 0.5) * 0.75 * R * 2 * 0.8, -0.25 + 0.4 * slembi(i, 34) + 0.03 * Math.sin(t * 3 + i), o.position); o.scale.setScalar(Math.min(1, u * 12, (nær - u) * 9)) }} />
    <Agnir n={60} litur={FITA} ljos={0.12} r={0.1} f={(i, t, o) => { if (slembi(i, 35) > fi.current) return false; const u = (slembi(i, 36) + t * 0.08) % 1; stada(u, (slembi(i, 37) - 0.5) * 0.7 * R * 2 * 0.8, 0.05 + 0.25 * slembi(i, 38), o.position); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9) * (0.6 + 0.7 * slembi(i, 39))) }} />
    <Merki position={[-1.75, 2.1, 0.2]} texti="Skeifugörn" flokkur="daufur" /><Merki position={[1.6, 1.85, 0.2]} texti="Ásgörn" flokkur="daufur" />
    <Merki key={v} position={[0, -2.6, 0]} texti={['Eitt sár efst í skeifugörn', 'Mörg sár, líka í ásgörn', 'Fitan fer ómelt áfram'][v]} flokkur="fremst" />
  </Rammi>
}
function Sar({ i, s, fj, stad }: { i: number; s: number; fj: RefObject<number>; stad: P3 }) {
  return <Agnir n={26} litur="#c03a3a" ljos={0.12} r={0.055} lita={(k, c) => { c.set(k < 9 ? '#4a0f14' : k < 18 ? '#c03a3a' : '#e8a090') }} f={(k, t, o) => { const m = i === 0 ? 1 : S(fj.current, i * 0.12, i * 0.12 + 0.35); if (m < 0.03) return false; const hr = k < 9 ? 0 : k < 18 ? 1 : 2, w = k * 0.698 + hr, r = [0.05 + 0.03 * (k % 3), 0.15, 0.2][hr] * s; o.position.set(stad[0] + Math.cos(w) * r * m, stad[1] + Math.sin(w) * r * m, stad[2] + (hr === 0 ? -0.02 : 0.03)); o.scale.setScalar(m * s * (hr === 1 ? 1.15 : 0.95) * (1 + 0.04 * Math.sin(t * 3 + k))) }} />
}

export const Erfdir = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={v ? 75 : 25} lit={v ? '#9a7ac8' : '#e8b04a'} />
const H = [34, 0, 94]
export const Arangur = ({ v }: Senueigindi) => <Sulur s={[{ n: 'Stakt', h: 0.34, c: v === 0 ? GAST : '#7a6648' }, { n: 'MEN1', h: 0, c: '#9a7ac8' }, { n: 'Á lífi', h: 0.94, c: v === 2 ? '#6ab08a' : '#48685a' }]} merki={`${H[v]} af 100`} />
export const Fjoldinn = () => <Punktar n={100} b={20} lit={1} c={GAST} merki="1 af 100 með ætisár" />
