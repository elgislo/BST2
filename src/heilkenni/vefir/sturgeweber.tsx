import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Glerheili, Punktar, Undir } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { useSima } from '../Litningar'
import { Mott, Rammi, S, slanga, type P3 } from '../Rammi'
import { FRUMA } from './wiskottaldrich'

const VIN = '#a03058'

/* ---------- Bletturinn í andlitinu ---------- */
const AUGU: P3[] = [[-3.1, 1.05, 7.05], [3.1, 1.05, 7.05]]
/** v 0: enni og efra augnlok. v 1: aðeins kinnin. */
export function Bletturinn({ v }: Senueigindi) {
  const sima = useSima(), g = useNet('hofud'), hud = useVef({ a: '#b08a7c', b: '#926a60', tid: 0.12, hryf: 0, gljai: 0.3 }), enni = useMjukt(v ? 0 : 1, 1.4), kinn = useMjukt(v ? 1 : 0, 1.4), lok = useRef<(THREE.Mesh | null)[]>([]), rot = useRef<THREE.Group>(null), t = useRef(0)
  const kupa = useMemo(() => new THREE.SphereGeometry(1.36, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), []), lokefni = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#b08a7c', roughness: 0.5, envMapIntensity: 0.3 }), []), litir = useMemo(() => [new THREE.Color('#a47e72'), new THREE.Color('#8a3a50')], [])
  const blettur = useMemo(() => new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, uniforms: { e: { value: 0 }, k: { value: 0 } },
    vertexShader: 'varying vec3 q,n;void main(){q=position;n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform float e,k;varying vec3 q,n;
float o(vec3 p){return .5*sin(p.x*1.3+p.y*.7)+.35*sin(p.y*1.9-p.x*.8+1.)+.25*sin(p.x*3.1+p.y*2.3);}
void main(){float w=o(q)+.45*sin(q.x*5.3-q.y*4.1)*sin(q.y*6.1+q.x*1.7),h=smoothstep(.1,.5,q.x+.12*w)*smoothstep(-2.5,.5,q.z);
float a=(1.-smoothstep(.86,1.06,length(vec2((q.x-2.9)/3.7,(q.y-4.3)/3.6))+.11*w))*e;
float b=(1.-smoothstep(.85,1.05,length(vec2((q.x-5.)/2.6,(q.y+3.6)/2.7))+.17*w))*k;
gl_FragColor=vec4(vec3(.36,.03,.1)*(.5+.6*max(0.,n.z)),h*max(a,b)*.72);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,
  }), [])
  useFrame((_, dt) => {
    t.current += Math.min(dt, 0.05); blettur.uniforms.e.value = enni.current; blettur.uniforms.k.value = kinn.current; lokefni.color.lerpColors(litir[0], litir[1], enni.current)
    const b = Math.max(0, 1 - Math.abs((t.current % 4.6) - 0.15) / 0.13); lok.current.forEach((m, i) => { if (m) { const s = Math.max(0.2, b); m.rotation.x = i % 2 ? 3.54 - 0.12 * s : -0.35 + 0.88 * s } })
    if (rot.current) rot.current.rotation.y = -0.22 + 0.16 * Math.sin(t.current * 0.5)
  })
  return <group position={sima ? [0.1, 1.1, 0] : [1.05, 0.25, 0]} scale={sima ? 0.46 : 0.95}><group ref={rot} scale={0.215}>
    <mesh geometry={g.hud} material={hud} raycast={() => null} /><mesh geometry={g.eyru} material={hud} raycast={() => null} /><mesh geometry={g.hud} material={blettur} renderOrder={5} raycast={() => null} />
    {AUGU.map((p, i) => <group key={i} position={p}>
      <mesh raycast={() => null}><sphereGeometry args={[1.22, 40, 32]} /><meshPhysicalMaterial color="#e6dcd6" roughness={0.35} clearcoat={0.6} envMapIntensity={0.3} /></mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><sphereGeometry args={[1.235, 40, 12, 0, Math.PI * 2, 0, 0.5]} /><meshPhysicalMaterial color="#5a7a5a" roughness={0.25} clearcoat={1} envMapIntensity={0.3} /></mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><sphereGeometry args={[1.25, 40, 12, 0, Math.PI * 2, 0, 0.23]} /><meshPhysicalMaterial color="#0a060a" roughness={0.25} clearcoat={1} envMapIntensity={0.3} /></mesh>
      {[0, 1].map((j) => <mesh key={j} ref={(m) => { lok.current[i * 2 + j] = m }} geometry={kupa} material={i && !j ? lokefni : hud} raycast={() => null} />)}
    </group>)}
  </group>
    <Merki key={v} position={[0, sima ? -2.6 : -2.95, 0]} texti={v ? 'Aðeins á kinninni' : 'Á enni og efra augnloki'} flokkur="fremst" />
  </group>
}

/* ---------- Breytingin í fósturvísi ---------- */
const DYPT = 7, N = 1 << DYPT
/** Miðja hólfsins sem fruma i situr í eftir d skiptingar. */
const HOLF: [number, number][][] = Array.from({ length: DYPT + 1 }, (_, d) => Array.from({ length: N }, (_, i) => {
  let x = 0, y = 0, w = 4.6, h = 3.6
  for (let b = 0; b < d; b++) { const s = (i >> (DYPT - 1 - b)) & 1 ? 1 : -1; if (b % 2) { h /= 2; y += (s * h) / 2 } else { w /= 2; x += (s * w) / 2 } }
  /* Ferningurinn er sveigður í skífu svo klasinn verði ávalur. */
  const u = x / 2.3, z = y / 1.8; return [2.35 * u * Math.sqrt(1 - (z * z) / 2), 1.95 * z * Math.sqrt(1 - (u * u) / 2)]
}))
export function Breytingin({ v, merki }: Senueigindi & { merki?: string }) {
  const t0 = useTimi(v), litur = useMemo(() => [new THREE.Color('#c8a8b8'), new THREE.Color(VIN)], []), stig = v ? 5 : 2, val = v ? 21 : 2
  const G = () => Math.min(DYPT, Math.max(0, (t0.current - 0.5) / 0.95)), breytt = (i: number) => (i >> (DYPT - stig)) === val
  return <Rammi y={0.35} snu={[0.06, -0.12, 0]}>
    <Agnir key={v} n={N} litur="#fff" ljos={0} lita={(i, c) => { c.copy(litur[0]).lerp(litur[1], breytt(i) ? S(G(), stig, stig + 0.25) : 0) }} f={(i, t, o) => {
      const q = G(), d = Math.min(DYPT - 1, Math.floor(q)), f = S(q - d, 0.25, 0.9), a = HOLF[d][i], b = HOLF[d + 1][i], r0 = 1.25 * Math.pow(0.735, d), r1 = 1.25 * Math.pow(0.735, d + 1)
      o.position.set(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, 0.12 * Math.sin(i * 2.1) * (q / DYPT)); o.rotation.set(0.2 * Math.sin(t * 0.6 + i), 0.3 * Math.sin(t * 0.5 + i * 2), 0); o.scale.setScalar((r0 + (r1 - r0) * f) * (1 + 0.015 * Math.sin(t * 2 + i)))
    }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    <Merki key={v} position={[0, -2.75, 0]} texti={merki ?? (v ? 'Seint: fáar frumur breytast' : 'Snemma: margar frumur breytast')} flokkur="fremst" />
  </Rammi>
}

/* ---------- Viðtaki í himnu sem kveikir á boðum ---------- */
/** alltaf: boðin eru föst á. par: tveir stafir sem para sig (RET), annars viðtaki með G-próteini undir. */
export function Bodleid({ alltaf, par = false, litur, merki, lykill, nafn }: { alltaf: boolean; par?: boolean; litur: string; merki: string; lykill: number; nafn: string }) {
  const t = useRef(0), hopar = useRef<(THREE.Group | null)[]>([]), hlutar = useRef<(THREE.Group | null)[]>([]), a = useMemo(() => new THREE.Color('#6a6488'), []), b = useMemo(() => new THREE.Color(litur), [litur])
  const efni = useMemo(() => [0, 1, 2].map(() => new THREE.MeshPhysicalMaterial({ roughness: 0.5, clearcoat: 0.3, envMapIntensity: 0.3 })), []), X = [-2.05, 0, 2.05], T = 6.5
  /* Virkni hvers viðtaka: hækkar þegar boðefnið sest og fellur þegar það fer. */
  const fasi = (j: number) => ((t.current + j * 2.1) % T) / T, virkt = (j: number) => (alltaf ? 1 : S(fasi(j), 0.28, 0.36) * (1 - S(fasi(j), 0.6, 0.72)))
  useFrame((_, dt) => { t.current += Math.min(dt, 0.05); for (let j = 0; j < 3; j++) { const k = virkt(j); efni[j].color.lerpColors(a, b, k); efni[j].emissive.copy(b); efni[j].emissiveIntensity = 0.4 * k; for (const s of [0, 1]) { const h = hopar.current[j * 2 + s]; if (h) h.position.x = (s ? 1 : -1) * (0.42 - 0.2 * k) } const g = hlutar.current[j]; if (g) { g.position.x = 0.45 * k; g.position.y = -0.95 - 0.12 * k } } })
  return <Rammi y={0.35} snu={[0.12, -0.16, 0]}>
    {/* Himnan: tvöfalt fitulag */}
    <Agnir n={150} litur="#b89a6a" ljos={0.04} r={0.105} f={(i, tt, o) => { const l = i % 2, k = i >> 1; o.position.set(((k % 25) - 12) * 0.265, 0.3 * (l ? 1 : -1) + 0.02 * Math.sin(tt * 1.5 + k), -0.45 + Math.floor(k / 25) * 0.45) }} />
    {X.map((x, j) => <group key={j} position={[x, 0, 0.1]}>
      {par ? [0, 1].map((s) => <group key={s} ref={(o) => { hopar.current[j * 2 + s] = o }}><mesh material={efni[j]} raycast={() => null}><capsuleGeometry args={[0.15, 1.7, 12, 24]} /></mesh><mesh position={[0, 0.95, 0]} material={efni[j]} geometry={FRUMA} scale={0.26} raycast={() => null} /><mesh position={[0, -0.95, 0]} material={efni[j]} geometry={FRUMA} scale={0.3} raycast={() => null} /></group>)
        : <>{Array.from({ length: 7 }, (_, i) => { const h = (i / 7) * Math.PI * 2; return <mesh key={i} position={[0.36 * Math.cos(h), 0, 0.3 * Math.sin(h)]} raycast={() => null}><capsuleGeometry args={[0.12, 1.0, 10, 20]} /><Mott c="#8a90b8" /></mesh> })}<group ref={(o) => { hlutar.current[j] = o }}><mesh material={efni[j]} geometry={FRUMA} scale={[0.46, 0.34, 0.4]} raycast={() => null} /></group></>}
    </group>)}
    {/* Boðefnið sest á viðtakann og fer aftur */}
    {!alltaf && <Agnir n={3} litur="#e8d870" ljos={0.3} f={(j, _t, o) => { const p = fasi(j), nid = S(p, 0.05, 0.28), upp = S(p, 0.6, 0.8); o.position.set(X[j] + 0.9 * (1 - nid) - 0.9 * upp, (par ? 1.35 : 0.85) + 1.5 * (1 - nid) + 1.5 * upp, 0.2); o.rotation.set(p * 6, p * 4, 0); o.scale.setScalar(Math.min(1, p * 20, (1 - p) * 8)) }}><dodecahedronGeometry args={[0.19, 0]} /></Agnir>}
    {/* Boð inn í frumuna */}
    <Agnir n={54} litur={litur} ljos={0.35} f={(i, tt, o) => { const j = i % 3, u = (slembi(i, 903) + tt * 0.32) % 1; if (virkt(j) < 0.4) return false; o.position.set(X[j] + 0.35 + (slembi(i, 904) - 0.5) * 1.5 * u, -1.25 - 1.15 * u, 0.2 + (slembi(i, 905) - 0.5) * 0.6); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5) * S(virkt(j), 0.4, 0.8)) }}><capsuleGeometry args={[0.045, 0.14, 8, 12]} /></Agnir>
    <Merki position={[-2.05, 1.95, 0]} texti={nafn} flokkur="daufur" />
    <Merki key={lykill} position={[0, -2.9, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}
export const Rofinn = ({ v }: Senueigindi) => <Bodleid alltaf={!!v} litur="#e07a4a" lykill={v} nafn="Viðtaki" merki={v ? 'Rofinn er fastur á' : 'Kviknar og slokknar'} />

/* ---------- Æðarnar á heilanum ---------- */
function useHeilaaedar() {
  const h = useNet('heili')
  return useMemo(() => {
    const pkt: THREE.Vector3[] = [], nor: THREE.Vector3[] = []
    for (const n of ['hnakkablad', 'hvirfilblad']) { const p = h[n].attributes.position, m = h[n].attributes.normal; for (let i = 0; i < p.count; i += 3) if (p.getX(i) > 0.1) { const q = new THREE.Vector3(p.getX(i), p.getY(i), p.getZ(i)), w = new THREE.Vector3(m.getX(i), m.getY(i), m.getZ(i)); /* aðeins ytra borðið */ if (w.dot(q.clone().sub(new THREE.Vector3(0.05, 6.95, -0.35)).normalize()) > 0.6) { pkt.push(q); nor.push(w) } } }
    if (pkt.length < 10) return []
    return Array.from({ length: 26 }, (_, k) => {
      let i = Math.floor(slembi(k, 911) * pkt.length); const stefna = new THREE.Vector3(slembi(k, 912) - 0.5, slembi(k, 913) - 0.5, slembi(k, 914) - 0.5).normalize(), leid: P3[] = [pkt[i].clone().addScaledVector(nor[i], 0.012).toArray() as P3]
      for (let s = 0; s < 6; s++) { let best = -1, bg = -9; for (let j = 0; j < pkt.length; j += 2) { const d = pkt[j].distanceTo(pkt[i]); if (d < 0.05 || d > 0.12) continue; const e = pkt[j].clone().sub(pkt[i]).normalize().dot(stefna) + 0.5 * Math.sin(j); if (e > bg) { bg = e; best = j } } if (best < 0) break; stefna.lerp(pkt[best].clone().sub(pkt[i]).normalize(), 0.6); i = best; leid.push(pkt[i].clone().addScaledVector(nor[i], 0.012).toArray() as P3) }
      return leid.length < 3 ? null : { p: leid, f: new THREE.CatmullRomCurve3(leid.map((q) => new THREE.Vector3(...q))) }
    }).filter((q) => q !== null)
  }, [h])
}
export function Heilinn({ v }: Senueigindi) {
  const l = useHeilaaedar(), grannar = useMemo(() => l.map((q) => slanga(q.p, 0.0045, 40)), [l]), vidar = useMemo(() => l.map((q, i) => slanga(q.p, 0.011 + 0.006 * slembi(i, 915), 40)), [l])
  return <><Glerheili ljos={v ? { hnakkablad: [0.35, '#9a5a78'], hvirfilblad: [0.25, '#9a5a78'] } : {}}>
    {(v ? vidar : grannar).map((g, i) => (v || i % 3 === 0) && <mesh key={i} geometry={g} renderOrder={7} raycast={() => null}><meshPhysicalMaterial color={v ? '#a82848' : '#c85a5a'} emissive={v ? '#701028' : '#502020'} emissiveIntensity={0.35} roughness={0.45} transparent depthTest={false} /></mesh>)}
    {l.length > 0 && <Agnir n={60} litur="#e08890" ljos={0.3} r={v ? 0.011 : 0.007} f={(i, t, o) => { const q = l[(v ? i : i * 3) % l.length], u = (slembi(i, 916) + t * (v ? 0.03 : 0.22)) % 1; q.f.getPoint(u, o.position); o.position.multiplyScalar(1); o.scale.setScalar(1.25 * Math.min(1, u * 8, (1 - u) * 8)) }} />}
  </Glerheili><Undir k={v} texti={v ? 'Víðar æðar, blóðið rennur hægt' : 'Grannar æðar, blóðið rennur greitt'} /></>
}

/* ---------- Háræðar í húð og leysir ---------- */
const NET: P3[][] = Array.from({ length: 9 }, (_, i) => { const y = -0.25 - 0.42 * Math.floor(i / 3), z = -0.7 + 0.7 * (i % 3); return Array.from({ length: 8 }, (_, j) => [-3.2 + (6.4 * j) / 7, y + 0.16 * Math.sin(j * 1.7 + i * 2.1), z + 0.14 * Math.cos(j * 1.3 + i)] as P3) })
/** v 0: víðar æðar. v 1: leysir hitar þær og þær dragast saman. */
export function Leysirinn({ v }: Senueigindi) {
  const t0 = useTimi(v), G = useMemo(() => NET.map((p) => { const g = slanga(p, 0.17, 90); g.userData = { p: g.attributes.position.clone(), n: g.attributes.normal.clone(), r: -1 }; return g }), []), geisli = useRef<THREE.Group>(null), ferlar = useMemo(() => NET.map((p) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)))), []), minni = (i: number) => (v ? 0.68 * S(t0.current, 1 + 0.5 * i, 2.6 + 0.5 * i) : 0), hud = useMjukt(v ? 0 : 1, 0.25), yf = useRef<THREE.MeshPhysicalMaterial>(null), lit = useMemo(() => [new THREE.Color('#d8a898'), new THREE.Color('#a85068')], [])
  useFrame(() => {
    G.forEach((g, i) => { const r = 0.17 * (1 - minni(i)); if (Math.abs(g.userData.r - r) < 0.0008) return; g.userData.r = r; const p = g.attributes.position, a = g.userData.p, n = g.userData.n; for (let j = 0; j < p.count; j++) p.setXYZ(j, a.getX(j) + (r - 0.17) * n.getX(j), a.getY(j) + (r - 0.17) * n.getY(j), a.getZ(j) + (r - 0.17) * n.getZ(j)); p.needsUpdate = true })
    if (geisli.current) { const t = t0.current; geisli.current.visible = !!v && t > 0.4 && t < 7 && (t * 1.6) % 1 < 0.45; geisli.current.position.x = -2.4 + 4.8 * ((Math.floor(t * 1.6) * 0.37) % 1) }
    yf.current?.color.lerpColors(lit[0], lit[1], hud.current)
  })
  return <Rammi y={0.35} snu={[0.3, -0.2, 0]}>
    <mesh position={[0, 0.75, 0]} raycast={() => null}><boxGeometry args={[6.4, 0.22, 2.4]} /><meshPhysicalMaterial ref={yf} color="#a85068" transparent opacity={0.82} roughness={0.6} envMapIntensity={0.3} /></mesh>
    <mesh position={[0, -0.6, 0]} renderOrder={6} raycast={() => null}><boxGeometry args={[6.4, 2.45, 2.4]} /><meshPhysicalMaterial color="#d8a090" transparent opacity={0.16} depthWrite={false} roughness={0.7} envMapIntensity={0.3} /></mesh>
    {G.map((g, i) => <mesh key={i} geometry={g} raycast={() => null}><Mott c="#a83048" /></mesh>)}
    <Agnir n={72} litur="#e06a70" ljos={0.15} r={0.07} f={(i, t, o) => { const j = i % 9, u = (slembi(i, 921) + t * 0.05) % 1; ferlar[j].getPoint(u, o.position); o.position.z += 0.2 * (1 - minni(j)); o.scale.setScalar((1 - 0.75 * S(minni(j), 0, 0.68)) * Math.min(1, u * 9, (1 - u) * 9)) }} />
    <group ref={geisli}><mesh position={[0, 1, 0]} renderOrder={8} raycast={() => null}><cylinderGeometry args={[0.16, 0.16, 3.1, 24, 1, true]} /><meshBasicMaterial color="#ffd060" transparent opacity={0.5} depthWrite={false} /></mesh></group>
    <Merki position={[-2.4, 1.35, 0]} texti="Yfirborð húðar" flokkur="daufur" />
    <Merki key={v} position={[0, -2.75, 0]} texti={v ? 'Æðarnar dragast saman' : 'Víðar æðar undir yfirborðinu'} flokkur="fremst" />
  </Rammi>
}
export const Flogin = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={v ? 95 : 75} lit={v ? '#e07a4a' : '#e8b04a'} />
export const Fjoldinn = () => <Punktar n={100} b={20} lit={6} c="#d8507a" merki="Um 6 af 100 með blett í andliti" />
