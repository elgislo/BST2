import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { useLikanskra } from '../../svid/net'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useSkot } from '../Mark'
import { type P3, lerp, grein, skot } from './sameiginlegt/grunnur'
import { OpinSlagaed, TR } from './sameiginlegt/aedar'

/* ---------- Mígreni: slagæð í heilahimnu og skyntaug þrenndartaugar ---------- */
const HTAUG: P3[] = [[-7, 3.9, 0.2], [-4.6, 3.05, 0.5], [-2.4, 2.62, 0.75], [-0.2, 2.5, 0.85], [2.2, 2.58, 0.8], [4.6, 2.5, 0.7]], HGREIN: P3[][] = [[[-3.4, 2.8, 0.65], [-2.6, 2.15, 1.35], [-1.7, 1.55, 1.85], [-0.7, 1.2, 2.05]], [[0.4, 2.52, 0.85], [1.2, 2.05, 1.45], [2.1, 1.6, 1.85], [3.1, 1.45, 1.95]]]
const HNUTAR = [[0, 0.42], [0, 0.56], [0, 0.7], [0, 0.85], [1, 0.45], [1, 0.72], [1, 0.97], [2, 0.45], [2, 0.72], [2, 0.97]] as const
export function Himnuaed({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('blodfrumur'), L = useMjukt(lyf ? 1 : 0, 0.7), aed = useRef<THREE.Group>(null), T = useRef(0), F = useRef(0), s = useSkot(() => lerp(0.42, 3.2, L.current))
  const tm = useVef({ a: '#d9b04a', b: '#8c6420', tid: 3, hryf: 0.015, gljai: 0.5 }), hn = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#e0b85a', transparent: true, opacity: 0.45, roughness: 0.35, clearcoat: 0.7, depthWrite: false }), [])
  const kv = useMemo(() => [HTAUG, ...HGREIN].map((k) => new THREE.CatmullRomCurve3(k.map((p) => new THREE.Vector3(...p)))), []), tg = useMemo(() => [HTAUG, ...HGREIN].map((k, i) => grein(k, i ? 0.075 : 0.13, i ? 0.045 : 0.08)), []), hnp = useMemo(() => HNUTAR.map(([k, u]) => kv[k].getPointAt(u)), [kv]), v = useMemo(() => new THREE.Vector3(), [])
  useFrame((_, dt) => { const d = Math.min(dt, 0.05), k = lerp(1, 0.84, L.current); T.current += d; F.current += d; const p = k * (1 + 0.012 * Math.max(0, Math.sin(T.current * 6.2))); aed.current?.scale.set(1, p, p) })
  return <group position={sima ? [0.3, 0.75, 0] : [0.7, -0.35, 0]} rotation={[0.2, -0.16, 0]} scale={sima ? 0.52 : 0.8}>
    <group ref={aed}><OpinSlagaed />
      <Agnir n={120} litur="#b81a26" ljos={0.2} f={(i, t, o) => { const u = (slembi(i, 380) + F.current * 0.075 * (0.8 + 0.4 * slembi(i, 381))) % 1, a = slembi(i, 382) * 6.283, q = Math.sqrt(slembi(i, 383)) * (TR - 0.26); o.position.set(-6.2 + u * 12.4, Math.sin(a) * q, Math.min(0.9, Math.cos(a) * q)); o.rotation.set(t * 0.5 + i, i, i * 2); o.scale.setScalar(0.24 * Math.min(1, u * 14, (1 - u) * 14)) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir></group>
    {tg.map((x, i) => <mesh key={i} geometry={x} material={tm} raycast={() => null} />)}{hnp.map((p, i) => <mesh key={i} position={p} material={hn} raycast={() => null} renderOrder={3}><sphereGeometry args={[0.24, 28, 20]} /></mesh>)}
    {/* CGRP í blöðrum inni í taugahnútunum og á leið út */}
    <Agnir n={HNUTAR.length * 7} litur="#ff5fae" ljos={0.4} r={0.05} f={(i, t, o) => { const p = hnp[i % hnp.length], a = slembi(i, 384) * 6.283 + t * 0.3, b = Math.acos(2 * slembi(i, 385) - 1), q = 0.15 * Math.cbrt(slembi(i, 386)); o.position.set(p.x + Math.cos(a) * Math.sin(b) * q, p.y + Math.cos(b) * q, p.z + Math.sin(a) * Math.sin(b) * q) }} />
    <Agnir n={130} litur="#ff5fae" ljos={0.7} r={0.055} f={(i, t, o) => { if (slembi(i, 387) < L.current * 0.95) return false; const p = hnp[i % hnp.length], u = (slembi(i, 388) + t * 0.13) % 1, q = mjuk(0, 1, u); o.position.set(p.x + (slembi(i, 389) - 0.5) * 2 * q, p.y - (0.25 + 0.75 * slembi(i, 390)) * q, p.z + (0.15 + 0.35 * slembi(i, 391)) * q); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 5)) }} />
    {/* Verkjaboð til heilans, til vinstri eftir tauginni */}
    <Agnir n={48} litur="#ffe27a" ljos={1.3} r={0.085} f={(i, _t, o) => { const k = i % 6, u = (s.current.t - s.current.a[k] - Math.floor(i / 6) * 0.025) / 1.3; if (u < 0 || u > 1) return false; kv[0].getPointAt(0.85 * (1 - u), v); o.position.set(v.x, v.y, v.z + 0.13); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }} />
    <Agnir n={HNUTAR.length + 9} litur="#5fd0ff" ljos={0.45} f={(i, t, o) => { if (L.current < 0.05) return false; if (i < HNUTAR.length) { const p = hnp[i]; o.position.set(p.x + 0.08, p.y + 0.24, p.z + 0.08); o.rotation.set(0, 0, i) } else { const k = i - HNUTAR.length, a = 0.75 + 0.35 * (k % 2); o.position.set(-3.6 + k * 0.95, Math.sin(a) * 2.13, Math.cos(a) * 2.13 + 0.05); o.rotation.set(0.6, 0, 1.3 + 0.2 * Math.sin(t + k)) } o.scale.setScalar(L.current) }}><capsuleGeometry args={[0.065, 0.15, 8, 14]} /></Agnir>
    <Merki position={[-3.7, 2.95, 0.6]} hlid={70} texti={lyf ? 'Færri verkjaboð' : 'Verkjaboð til heilans'} flokkur="lina" /><Merki position={[hnp[3].x, hnp[3].y + 0.2, hnp[3].z]} hlid={60} texti={lyf ? 'CGRP losnar síður' : 'Taugin losar CGRP'} flokkur="lina fremst" />
    <Merki position={[1.8, -2.35, 0.8]} texti={lyf ? 'Æðin þrengist aftur' : 'Æðin er víkkuð'} />
  </group>
}
/* ---------- Leið verkjaboðanna frá heilahimnu upp í heilabörk ---------- */
const LEIDIN: P3[][] = [[[0.5, 7.36, 0.42], [0.62, 7.08, 0.36], [0.52, 6.78, 0.26], [0.3, 6.62, 0.14]], [[0.3, 6.62, 0.14], [0.2, 6.62, 0.02], [0.1, 6.5, -0.1], [0.07, 6.32, -0.2]], [[0.07, 6.32, -0.2], [-0.04, 6.6, -0.12], [-0.06, 6.85, -0.1], [-0.1, 7.04, -0.08]], [[-0.1, 7.04, -0.08], [-0.22, 7.22, -0.16], [-0.32, 7.42, -0.28], [-0.36, 7.6, -0.34]]]
const HAED: P3[][] = [[[0.62, 6.75, 0.22], [0.64, 7.02, 0.24], [0.6, 7.3, 0.18], [0.42, 7.55, 0.02], [0.24, 7.66, -0.2]], [[0.64, 7.02, 0.24], [0.6, 7.22, 0.42], [0.46, 7.42, 0.5], [0.28, 7.58, 0.42]], [[0.61, 7.2, 0.2], [0.62, 7.28, -0.05], [0.56, 7.4, -0.36], [0.4, 7.52, -0.6]]]
const HEILAHL: Record<string, string> = { ennisblad: '#c79ab8', hreyfiborkur: '#c79ab8', skynborkur: '#ffb27a', hvirfilblad: '#c79ab8', gagnaugablad: '#c79ab8', hnakkablad: '#c79ab8', litliheili: '#b08aa8' }, KJARNAR: Record<string, string> = { stuka: '#d98a4a', bru: '#b88a9a', midheili: '#b88a9a', maenukylfa: '#c98a7a' }
/** Gagnsær vefur sem glóir á jöðrum. nedst er hæðin í líkamshnitum þar sem hann hverfur. */
function draugur(c: string, k: number, p: THREE.Vector3, s: THREE.Vector3, nedst: number) {
  return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { c: { value: new THREE.Color(c) }, k: { value: k }, p: { value: p }, s: { value: s }, nd: { value: nedst } }, vertexShader: 'uniform vec3 p,s;varying vec3 n,v;varying float y;void main(){y=position.y*s.y+p.y;vec4 q=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}', fragmentShader: 'uniform vec3 c;uniform float k,nd;varying vec3 n,v;varying float y;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.2);float a=(.05+f)*k*smoothstep(nd,nd+.5,y);if(a<.004)discard;gl_FragColor=vec4(c*(.45+f),a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' })
}
export function Verkjaleid({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), h = useLikanskra('./models/heili.glb').scene, l = useLikanskra('./models/likami.glb').scene, L = useMjukt(lyf ? 1 : 0, 0.8), s = useSkot(() => lerp(0.5, 3, L.current), 8), st = useMemo(() => new THREE.MeshPhysicalMaterial({ color: KJARNAR.stuka, roughness: 0.45, clearcoat: 0.5, emissive: '#ff6a2a', emissiveIntensity: 0.3 }), [])
  const hl = useMemo(() => { const u: { n: string; g: THREE.BufferGeometry; p: THREE.Vector3; s: THREE.Vector3; m: THREE.Material }[] = [], ta = (r: THREE.Object3D, n: string, m: (o: THREE.Object3D) => THREE.Material) => { const o = r.getObjectByName(n) as THREE.Mesh | undefined; if (o?.isMesh) u.push({ n, g: o.geometry, p: o.position, s: o.scale, m: m(o) }) }
    Object.keys(HEILAHL).forEach((n) => ta(h, n, (o) => draugur(HEILAHL[n], n === 'skynborkur' ? 0.95 : 0.6, o.position, o.scale, 0))); Object.keys(KJARNAR).forEach((n) => ta(h, n, () => n === 'stuka' ? st : new THREE.MeshPhysicalMaterial({ color: KJARNAR[n], roughness: 0.5, clearcoat: 0.4, transparent: true, opacity: 0.75 }))); ta(l, 'hud', (o) => draugur('#8a6ad8', 0.75, o.position, o.scale, 5.35)); return u }, [h, l, st])
  const kv = useMemo(() => LEIDIN.map((k) => new THREE.CatmullRomCurve3(k.map((p) => new THREE.Vector3(...p)))), []), tg = useMemo(() => kv.map((c, i) => new THREE.TubeGeometry(c, 40, i ? 0.016 : 0.02, 10)), [kv]), ag = useMemo(() => HAED.map((k, i) => grein(k, i ? 0.028 : 0.036, 0.012)), []), v = useMemo(() => new THREE.Vector3(), [])
  const tm = useVef({ a: '#e0b85a', b: '#94702a', tid: 6, hryf: 0.004, gljai: 0.5 }), am = useVef({ a: '#c8323a', b: '#7e161e', tid: 6, hryf: 0.004, gljai: 0.6 })
  useFrame(() => { const q = s.current; let k = 0; q.a.forEach((a) => { k = Math.max(k, skot((q.t - a - 1.5) * 0.45)) }); st.emissiveIntensity = 0.12 + 1.3 * k })
  return <group position={sima ? [0.15, 1.05, 0] : [0.55, 0.1, 0]} rotation={[0.06, -0.92, 0]} scale={sima ? 2.15 : 3.3}><group position={[0, -6.85, -0.05]}>
    {hl.map((x) => <mesh key={x.n} geometry={x.g} material={x.m} position={x.p} scale={x.s} raycast={() => null} renderOrder={x.n in KJARNAR ? 0 : x.n === 'hud' ? 4 : 2} />)}
    {tg.map((g, i) => <mesh key={i} geometry={g} material={tm} raycast={() => null} />)}{ag.map((g, i) => <mesh key={i} geometry={g} material={am} raycast={() => null} />)}
    {[[...LEIDIN[0][3], 0.06], [...LEIDIN[1][3], 0.035]].map(([x, y, z, r], i) => <mesh key={i} position={[x, y, z]} scale={[1.3, 0.9, 1]} material={tm} raycast={() => null}><sphereGeometry args={[r, 28, 20]} /></mesh>)}
    <Agnir n={8 * 6 * 4} litur="#ffe27a" ljos={1.4} r={0.021} f={(i, _t, o) => { const k = i % 8, j = Math.floor(i / 8) % 4, m = Math.floor(i / 32), u = (s.current.t - s.current.a[k] - m * 0.022 - j * 0.5) / 0.52; if (u < 0 || u > 1) return false; kv[j].getPointAt(u, v); o.position.copy(v); o.scale.setScalar(Math.min(1, u * 9 + 0.3, (1 - u) * 9 + 0.3)) }} />
    <Agnir n={14} litur="#5fd0ff" ljos={0.5} f={(i, t, o) => { if (L.current < 0.05) return false; const c = i < 7 ? kv[0].getPointAt(0.02 + 0.05 * i, v) : v.set(...(i < 11 ? LEIDIN[0][3] : LEIDIN[1][3])), a = i * 2.4 + t * 0.2, q = i < 7 ? 0.045 : 0.085; o.position.set(c.x + Math.cos(a) * q, c.y + Math.sin(a) * q, c.z + 0.03 * Math.sin(i * 3)); o.rotation.set(i, a, 0); o.scale.setScalar(L.current) }}><capsuleGeometry args={[0.013, 0.03, 6, 10]} /></Agnir>
    <Merki position={[0.56, 7.34, 0.46]} hlid={40} texti={lyf ? 'Lyfið á taugaendunum' : 'Boðin byrja í himnunni'} flokkur="lina fremst" /><Merki position={LEIDIN[0][3]} hlid={60} texti="Taugahnoða þrenndartaugar" flokkur="lina" />
    <Merki position={LEIDIN[1][3]} hlid={-90} texti="Heilastofn" flokkur="lina" /><Merki position={LEIDIN[2][3]} hlid={-110} texti="Stúka" flokkur="lina" /><Merki position={LEIDIN[3][3]} hlid={-60} texti="Skynsvæði heilabarkar" flokkur="lina" />
  </group></group>
}
