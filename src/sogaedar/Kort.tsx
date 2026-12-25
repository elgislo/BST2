import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'
import GOGN from '../data/sogleidir.json'
import { useGler } from '../hormon/Ahrif'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Nofn } from '../svid/Nofn'
import type { Hlutur } from '../svid/Nafnaleikur'
import { useMjukt, useNet, useTimi, useVef, type P3 } from '../sjukdomar/Senur'

const V = '#7fe8a0', HA = '#ffb45a', E = '#c6ff9a'
export interface Stadur extends Hlutur { skra: string; net: string[]; c: string; p: P3; hl: number }
export const STADIR: Stadur[] = [
  { id: 'eitlar_kjalki', n: 'Kjálkaeitlar', x: 'Undir neðri kjálkanum. Þeir sía vessa frá munni, tönnum og andliti og bólgna oft við háls- eða tannsýkingar.', b: 'Gr 30, 1040', skra: 'sogaedar', net: ['eitlar_kjalki'], c: E, p: [0.27, 5.78, 0.5], hl: 120 },
  { id: 'eitlar_hals', n: 'Hálseitlar', x: 'Liggja meðfram innri hálsbláæðinni og taka við vessa frá höfði, koki og hálsi.', b: 'Gr 30, 1040, 1050', skra: 'sogaedar', net: ['eitlar_hals'], c: E, p: [-0.44, 5.4, 0.12], hl: -120 },
  { id: 'eitlar_holhond', n: 'Holhandareitlar', x: 'Þéttur hópur eitla í holhöndinni sem tekur við vessa frá handlegg og brjósti.', b: 'Gr 30, 140, 141', skra: 'sogaedar', net: ['eitlar_holhond'], c: E, p: [1.4, 4.08, 0.1], hl: 110 },
  { id: 'eitlar_nari', n: 'Náraeitlar', x: 'Liggja við nárabandið og taka við vessa úr fótleggjum og neðri kviðvegg.', b: 'Gr 30', skra: 'sogaedar', net: ['eitlar_nari'], c: E, p: [0.7, -0.3, 0.68], hl: 120 },
  { id: 'eitlar_mjodm', n: 'Mjaðmareitlar', x: 'Djúpir eitlar meðfram mjaðmaræðum sem færa vessann áfram frá nára upp í kvið.', b: 'Gr 392', skra: 'sogaedar', net: ['eitlar_mjodm'], c: E, p: [-0.54, 0.28, 0.1], hl: -120 },
  { id: 'eitlar_gorn', n: 'Garnaeitlar', x: 'Taka við vessa frá meltingarveginum, sem er mjólkurlitur af kílumíkrónum og fitu úr fæðunni.', b: 'Gu 187; Gr 29, 30', skra: 'sogaedar', net: ['eitlar_gorn'], c: E, p: [0.42, 1.0, 0.42], hl: 130 },
  { id: 'cisterna', n: 'Vessaþró', x: 'Cisterna chyli á latínu. Víkkun í kviðnum við neðsta enda brjóstrásarinnar þar sem vessi frá fótleggjum, mjaðmagrind og þörmum safnast saman.', b: 'Gu 186; Gr 227', skra: 'sogaedar', net: ['cisterna'], c: V, p: [0.04, 2.1, -0.2], hl: -140 },
  { id: 'brjostras', n: 'Brjóstrás', x: 'Aðalrás sogæðakerfisins; tæmir allan neðri líkamann og vinstri efri helming og skilar vessanum í bláæðamótin vinstra megin.', b: 'Gu 186; Gr 227, 228', skra: 'sogaedar', net: ['brjostras'], c: V, p: [-0.05, 3.2, -0.32], hl: 150 },
  { id: 'haegriras', n: 'Hægri sogæðarás', x: 'Mun styttri rás sem tekur við vessa frá hægri helmingi höfuðs, háls, brjósts og hægri handleggs.', b: 'Gu 186; Gr 30', skra: 'sogaedar', net: ['haegriras'], c: HA, p: [-0.35, 5.0, 0.28], hl: -130 },
  { id: 'hostarkirtill', n: 'Hóstarkirtill', x: 'Tvíblaða líffæri aftan við bringubeinið. Stór í börnum en minnkar eftir kynþroska; hér þroskast T-frumur.', b: 'Gr 212; Ja 317', skra: 'likami', net: ['hostarkirtill'], c: '#ffb0a0', p: [0.05, 4.44, 0.6], hl: 150 },
  { id: 'milta', n: 'Milta', x: 'Liggur efst vinstra megin við þindina og magann. Það tengist ekki sogæðum heldur síar blóðið og eyðir gömlum rauðkornum.', b: 'Gu 175; Gr 338; Ja 20', skra: 'likami', net: ['milta'], c: '#c07ac8', p: [0.95, 2.4, 0.1], hl: 110 },
  { id: 'beinmergur', n: 'Rauður beinmergur', x: 'Í hryggjarliðum, bringubeini, rifjum og mjaðmarbeinum fullorðinna. Allar blóðfrumur verða til hér og B-frumur þroskast hér.', b: 'Gu 414, 434; Ja 3', skra: 'likami', net: ['beinmergur'], c: '#ff6a5a', p: [-1, 0.6, 0.2], hl: -110 },
  { id: 'halskirtlar', n: 'Hálskirtlar', x: 'Eitilvefur í slímhúð koksins sem vaktar sýkla úr lofti og mat.', b: 'Gr 1041; Ja 22', skra: 'sogaedar', net: ['halskirtlar'], c: '#ff9ad0', p: [-0.15, 5.98, 0.25], hl: -130 },
  { id: 'botnlangi', n: 'Botnlangi', x: 'Hluti af þarmaeitilvef (GALT) ásamt Peyer-blettum í smáþörmum.', b: 'Ja 22', skra: 'atlas', net: ['botnlangi'], c: '#ffc46a', p: [-0.4, 0.22, 0.15], hl: -150 },
]
export type Nofnin = string[]
function Hluti({ s, birta, onVelja }: { s: Stadur; birta: number; onVelja?: (id: string) => void }) {
  const g = useNet(s.skra), m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: s.c, emissive: s.c, emissiveIntensity: 0.12, roughness: 0.42, clearcoat: 0.5, envMapIntensity: 0.4, transparent: true }), [s.c]), [yfir, setYfir] = useState(false), smell = !!onVelja && birta > 0.15
  useFrame((_, dt) => { const k = Math.min(1, dt * 6); m.opacity += (birta - m.opacity) * k; m.depthWrite = m.opacity > 0.6; m.emissiveIntensity += ((yfir && smell ? 0.7 : birta > 1 ? 0.55 : 0.14) - m.emissiveIntensity) * k })
  const vb = smell ? { onClick: (e: ThreeEvent<MouseEvent>) => { if (e.delta < 6) { e.stopPropagation(); onVelja?.(s.id) } }, onPointerOver: (e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); setYfir(true); document.body.style.cursor = 'pointer' }, onPointerOut: () => { setYfir(false); document.body.style.cursor = '' } } : { raycast: () => null }
  return <group key={smell ? 's' : 'o'}>{s.net.map((n) => <mesh key={n} geometry={g[n]} material={m} renderOrder={s.id === 'beinmergur' ? 1 : 2} {...vb} />)}</group>
}
/** Húð sem litast eftir því hvor rásin tæmir svæðið. */
function Hud({ svaedi }: { svaedi: number }) {
  const g = useNet('likami'), s = useMjukt(svaedi, 3)
  const m = useMemo(() => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { k: { value: 0 }, v: { value: new THREE.Color(V) }, h: { value: new THREE.Color(HA) }, c: { value: new THREE.Color('#a98ac8') } },
    vertexShader: 'varying vec3 n,v0,p;void main(){p=position;vec4 q=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v0=normalize(-q.xyz);gl_Position=projectionMatrix*q;}',
    fragmentShader: 'uniform vec3 v,h,c;uniform float k;varying vec3 n,v0,p;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v0))),2.2);float r=(1.-smoothstep(-.05,.05,p.x))*max(smoothstep(2.55,2.65,p.y),1.-smoothstep(-1.95,-1.85,p.x));vec3 d=mix(c,mix(v,h,r),k);gl_FragColor=vec4(d,(.045+.06*k+f*.62)*(.55+.4*k));\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' }), [])
  useFrame(() => { m.uniforms.k.value = s.current })
  return <mesh geometry={g.hud} material={m} renderOrder={6} raycast={() => null} />
}
const FERLAR = GOGN.leidir.map((l) => ({ h: l.h, s: l.s, c: l.p.map((p) => new THREE.Vector3(...(p as P3))) })), GARNIR = FERLAR.filter((f) => f.s === 'gorn')
function Vessi({ n, adeins, litur, hradi = 1 }: { n: number; adeins?: 'gorn' | 'h' | 'v'; litur?: string; hradi?: number }) {
  const F = useMemo(() => (adeins === 'gorn' ? GARNIR : adeins ? FERLAR.filter((f) => f.h === (adeins === 'h' ? 1 : 0)) : FERLAR), [adeins]), LV = useMemo(() => new THREE.Color(V), []), LH = useMemo(() => new THREE.Color(HA), []), LX = useMemo(() => new THREE.Color(litur ?? V), [litur])
  return <Agnir n={n} litur="#fff" lita={(i, c) => { c.copy(litur ? LX : F[i % F.length].h ? LH : LV).multiplyScalar(1.6) }} f={(i, t, o) => { const f = F[i % F.length].c, l = f.length - 1, u = (slembi(i) + (t * hradi * 1.1) / l) % 1, k = u * l, a = Math.floor(k); o.position.copy(f[a]).lerp(f[Math.min(l, a + 1)], k - a); o.scale.setScalar(Math.min(1, u * 20, (1 - u) * 14)) }}><sphereGeometry args={[0.042, 10, 8]} /></Agnir>
}
/** Sogæðakerfið í líkamanum. lysa: hlutar í brennidepli, null er allt. */
export function Kort({ lysa = null, nofn = [], svaedi = false, valid = null, fita = false, straumur = true, onVelja, mein = -1 }: { lysa?: string[] | null; nofn?: Nofnin; svaedi?: boolean; valid?: string | null; fita?: boolean; straumur?: boolean; onVelja?: (id: string) => void; mein?: number }) {
  const g = useNet('sogaedar'), a = useNet('aedar'), l = useNet('likami'), at = useNet('atlas'), bl = useGler('#4a80ff', 0.22), da = useGler('#e8907a', 0.35), v = useVef({ a: V, b: '#2f8a58', tid: 5, hryf: 0.004 }), h = useVef({ a: HA, b: '#a8641e', tid: 5, hryf: 0.004 }), dauf = !!lysa || !!valid
  useEffect(() => () => { document.body.style.cursor = '' }, [])
  useFrame((_, dt) => { const k = Math.min(1, dt * 4); for (const m of [v, h]) { m.transparent = true; m.opacity += ((dauf && !svaedi ? 0.38 : 1) - m.opacity) * k; m.emissiveIntensity += (0.22 - m.emissiveIntensity) * k } bl.uniforms.s.value += ((nofn.includes('mot') ? 0.8 : 0.2) - bl.uniforms.s.value) * k })
  const birta = (s: Stadur) => (valid === s.id ? 1.01 : valid ? 0.14 : lysa ? (lysa.includes(s.id) ? 1.01 : s.id.startsWith('eitlar') ? 0.4 : 0.1) : s.id === 'beinmergur' ? 0.3 : 0.95)
  return <group>
    <Hud svaedi={svaedi ? 1 : 0} /><mesh geometry={a.blaaedar} material={bl} renderOrder={4} raycast={() => null} />
    {(fita || lysa?.includes('dausgorn')) && <><mesh geometry={at.dausgorn} material={da} renderOrder={4} raycast={() => null} /><mesh geometry={at.asgorn} material={da} renderOrder={4} raycast={() => null} /></>}
    <mesh geometry={g.aedar_v} material={v} raycast={() => null} /><mesh geometry={g.stofnar_v} material={v} raycast={() => null} /><mesh geometry={g.aedar_h} material={h} raycast={() => null} /><mesh geometry={g.stofnar_h} material={h} raycast={() => null} />
    {STADIR.map((s) => <Hluti key={s.id} s={s} birta={birta(s)} onVelja={onVelja} />)}
    {straumur && <Vessi n={420} />}{fita && <Vessi n={110} adeins="gorn" litur="#fff6d8" />}
    {nofn.length > 4 ? <Nofn listi={STADIR.filter((s) => nofn.includes(s.id)).map((s) => ({ id: s.id, p: s.p, texti: s.n, hlid: s.hl }))} onSmell={onVelja} /> : STADIR.filter((s) => nofn.includes(s.id)).map((s) => <Merki key={s.id} position={s.p} hlid={s.hl} texti={s.n} flokkur="lina" />)}
    {nofn.includes('mot') && <Merki position={[GOGN.mot.v[0], GOGN.mot.v[1], GOGN.mot.v[2]]} hlid={120} texti="Brjóstrás opnast í bláæð" flokkur="lina fremst" />}{nofn.includes('mot') && <Merki position={[GOGN.mot.h[0], GOGN.mot.h[1], GOGN.mot.h[2]]} hlid={-120} texti="Hægri sogæðarás" flokkur="lina fremst" />}
    {nofn.includes('peyer') && <Merki position={[0.35, 0.1, 0.8]} hlid={150} texti="Peyer-blettir í dausgörn" flokkur="lina" />}{lysa?.includes('dausgorn') && <Peyer />}
    {mein >= 0 && <Mein st={mein} l={l} />}
  </group>
}
function Peyer() {
  const at = useNet('atlas'), P = useMemo(() => { const p = at.dausgorn.attributes.position, n = at.dausgorn.attributes.normal, u: { p: THREE.Vector3; q: THREE.Quaternion }[] = [], z = new THREE.Vector3(0, 0, 1); for (let i = 0; i < 4000 && u.length < 34; i++) { const k = Math.floor(slembi(i, 3) * p.count), x = new THREE.Vector3().fromBufferAttribute(p, k), m = new THREE.Vector3().fromBufferAttribute(n, k); if (m.z > 0.1 && u.every((w) => w.p.distanceTo(x) > 0.2)) u.push({ p: x, q: new THREE.Quaternion().setFromUnitVectors(z, m.normalize()) }) } return u }, [at])
  return <Agnir n={P.length} litur="#ff9ad0" ljos={0.5} f={(i, _t, o) => { o.position.copy(P[i].p); o.quaternion.copy(P[i].q); o.scale.set(0.075, 0.045, 0.02) }}><sphereGeometry args={[1, 14, 10]} /></Agnir>
}

/* ---------- Meinvörp frá brjósti ---------- */
const BR: P3 = [0.74, 3.62, 1.08], TIL: P3[] = [[0.98, 3.8, 1.32], [1.28, 3.92, 1.02], [1.46, 4, 0.5], [1.4, 4.08, 0.1]], AFR: P3[] = [[1.4, 4.08, 0.1], [1.25, 4.3, 0.06], [1.1, 4.45, 0.08]], INN_: P3[] = [[0.55, 3.72, 1.32], [0.36, 3.95, 0.9], [0.24, 4.15, 0.15]]
const kr = (p: P3[]) => new THREE.CatmullRomCurve3(p.map((x) => new THREE.Vector3(...x)))
function Mein({ st, l }: { st: number; l: Record<string, THREE.BufferGeometry> }) {
  const s = useNet('sjuk'), on = useNet('ondun'), T = useTimi(st), C = useMemo(() => [kr(TIL), kr(AFR), kr(INN_), kr([[1.1, 4.45, 0.08], [0.7, 4.75, 0.2], GOGN.mot.v as P3])], []), br = useGler('#ffb0a8', 1.3), vb = useVef({ a: '#8a4aa8', b: '#4a2066', tid: 9, hryf: 0.02 }), gi = useMemo(() => ['#d98a86', '#8a2f2a', '#e6d8b8'].map((c) => new THREE.MeshPhysicalMaterial({ color: c, emissive: '#a040c0', emissiveIntensity: 0, transparent: true, opacity: 0, roughness: 0.45 })), []), g0 = useRef<THREE.Group>(null), fj = st >= 4
  useFrame((_, dt) => { for (const m of gi) { m.opacity += ((fj ? 0.9 : 0) - m.opacity) * Math.min(1, dt * 2); m.emissiveIntensity = fj ? 0.12 + 0.1 * Math.sin(T.current * 2) : 0; m.depthWrite = fj } if (g0.current) g0.current.visible = gi[0].opacity > 0.02 })
  const fruma = (a: number, n: number, e: number, k: number) => <Agnir n={n} litur="#9a5ac8" ljos={0.35} f={(i, t, o) => { const u = (slembi(i) + T.current * 0.11) % 1; C[a].getPoint(u, o.position); o.position.x += (slembi(i, 1) - 0.5) * 0.08; o.position.y += (slembi(i, 2) - 0.5) * 0.08; o.rotation.set(t + i, i, 0); o.scale.setScalar(k * Math.min(1, u * 9, (1 - u) * 9)); if (st < e) return false }}><primitive object={s.krabbi0} attach="geometry" /></Agnir>
  return <group>
    <mesh position={BR} scale={[0.44, 0.44, 0.4]} material={br} renderOrder={7} raycast={() => null}><sphereGeometry args={[1, 48, 36]} /></mesh>
    {st === 0 && <Agnir n={56} litur={V} ljos={0.9} f={(i, _t, o) => { const lat = i % 4 !== 0, u = (slembi(i) + T.current * 0.16) % 1; C[lat ? 0 : 2].getPoint(u, o.position); if (u < 0.3) { o.position.x += (slembi(i, 1) - 0.5) * 0.5 * (1 - u / 0.3); o.position.y += (slembi(i, 2) - 0.5) * 0.6 * (1 - u / 0.3) } o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }}><sphereGeometry args={[0.028, 10, 8]} /></Agnir>}
    {st >= 1 && <Agnir n={16} litur="#9a5ac8" ljos={0.3} f={(i, t, o) => { const k = mjuk(0, 1.5, st > 1 ? 9 : T.current - slembi(i) * 2.5); if (k < 0.02) return false; o.position.set(0.95 + (slembi(i, 1) - 0.5) * 0.17, 3.77 + (slembi(i, 2) - 0.5) * 0.17, 1.22 + (slembi(i, 3) - 0.5) * 0.14); o.rotation.set(i, i * 2, 0.05 * Math.sin(t + i)); o.scale.setScalar(0.055 * k) }}><primitive object={s.krabbi1} attach="geometry" /></Agnir>}
    {fruma(0, 14, 2, 0.036)}{fruma(1, 10, 3, 0.036)}{fruma(3, 14, 4, 0.036)}
    {st >= 2 && <mesh position={[1.4, 4.08, 0.1]} geometry={s.krabbi2} material={vb} scale={0.15} raycast={() => null} />}{st >= 3 && <mesh position={[1.1, 4.45, 0.1]} geometry={s.krabbi1} material={vb} scale={0.13} raycast={() => null} />}
    <group ref={g0} visible={false}>{['lungaHE', 'lungaHM', 'lungaHN', 'lungaVE', 'lungaVN'].map((n) => <mesh key={n} geometry={on[n]} material={gi[0]} raycast={() => null} />)}<mesh geometry={l.lifur} material={gi[1]} raycast={() => null} /><mesh geometry={on.hryggur} material={gi[2]} raycast={() => null} /></group>
    {st === 0 && <><Merki position={[1.28, 3.92, 1.05]} hlid={60} texti="Um 75% út í holhönd" flokkur="lina" /><Merki position={[0.36, 3.95, 0.95]} hlid={-60} texti="Afgangurinn að bringubeini" flokkur="lina" /></>}{st === 1 && <Merki position={[0.95, 3.8, 1.35]} hlid={90} texti="Æxli" flokkur="lina fremst" />}{(st === 2 || st === 3) && <Merki position={[1.4, 4.08, 0.2]} hlid={90} texti="Fyrsti holhandareitill" flokkur="lina fremst" />}{st === 3 && <Merki position={[1.1, 4.45, 0.2]} hlid={-110} texti="Næsti eitill" flokkur="lina fremst" />}{fj && <><Merki position={[-0.8, 4, 0.7]} hlid={-90} texti="Lungu" flokkur="lina fremst" /><Merki position={[-0.7, 2.7, 0.9]} hlid={-90} texti="Lifur" flokkur="lina fremst" /><Merki position={[0.05, 1.4, -0.2]} hlid={150} texti="Bein" flokkur="lina fremst" /></>}
  </group>
}
