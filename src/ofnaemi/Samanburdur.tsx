import { useMemo, useRef, type ReactNode } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Aed, L, lerp, Mast, Passa, Thraedir, useMjukt, useNet, useVef, type P3 } from './grunnur'
import { Tharmaofnaemi, Tharmaveggur, TOTX } from './Leidir'
import { Lag } from '../sjukdomar/vefir/sameiginlegt/pipa'

export type Sam = 'mjolk' | 'hveiti' | 'birki' | 'anige' | 'sjalfs'
const VATN = '#8fd0f0', GLUK = '#f6f2ff', GALA = '#c98aff', GLUT = '#ffa040'
/** Tvær hliðar sömu spurningar, vinstri og hægri. */
function Tvi({ nofn, y = 0.1, k = 0.69, my = 0.65, bak, children }: { nofn: [string, string]; y?: number; k?: number; my?: number; bak?: ReactNode; children: [ReactNode, ReactNode] }) {
  return <Passa b={10.6} d={17} y={y}><group position={[0.05, my, 0]} scale={k}>{bak}
    {[-3.6, 3.6].map((x, i) => <group key={x} position={[x, 0, 0]}>{children[i]}<Merki position={[0, 4.05, 0.2]} texti={nofn[i]} flokkur="fremst" /></group>)}
    <mesh position={[0, 0.3, 0.2]} raycast={() => null}><boxGeometry args={[0.03, 7.6, 0.03]} /><meshBasicMaterial color="#f3dcd5" transparent opacity={0.3} /></mesh>
  </group></Passa>
}

/* ---------- Mjólk: ofnæmi og laktósaóþol ---------- */
/** Punktur á yfirborði totu nr. i í hæð y. */
const Hyfi = (i: number, y: number, a: number): P3 => { const r = 0.34 + 0.1 * Math.sin(Math.min(1, y / 2.85) * 2.6 + 0.4); return [TOTX[i] + 0.1 * Math.sin(y * 1.6 + TOTX[i] * 3) + r * Math.cos(a), y, -0.05 + r * Math.sin(a)] }
export function Laktosi({ V, laktasi }: { V: () => number; laktasi: boolean }) {
  const K = useMjukt(laktasi ? 1 : 0, 0.8), v = () => V()
  const ens = useMemo(() => mergeGeometries([new THREE.SphereGeometry(0.075, 14, 10), new THREE.SphereGeometry(0.06, 14, 10).translate(0.075, 0.05, 0.02)]), [])
  return <group><Tharmaveggur gerd="heil" />
    <Agnir n={70} litur="#5fd08a" ljos={0.35} f={(i, _t, o) => { const u = mjuk(slembi(i, 601) * 0.6, slembi(i, 601) * 0.6 + 0.4, K.current); if (u < 0.02) return false; o.position.set(...Hyfi(i % 5, 0.5 + slembi(i, 602) * 2, 0.35 + slembi(i, 603) * 2.4)); o.rotation.set(i, i * 2, 0); o.scale.setScalar(u) }}><primitive object={ens} attach="geometry" /></Agnir>
    {/* Mjólkursykur er tvær sykrur saman. Laktasi klýfur hann og þekjan tekur helmingana upp, annars berst hann áfram óklofinn. */}
    <Agnir n={132} litur="#fff" lita={(i, c) => { c.set(i & 1 ? GALA : GLUK) }} f={(i, t, o) => {
      const k = i >> 1, s = i & 1 ? 1 : -1; if (slembi(k, 604) > v() * 1.2) return false
      const u = (slembi(k, 605) + t * 0.055) % 1, w = t * 1.4 + k, kl = slembi(k, 606) < K.current
      if (kl) { const [x, y, z] = Hyfi(k % 5, 0.7 + slembi(k, 607) * 1.6, 0.6 + slembi(k, 608) * 1.9), a = mjuk(0, 0.5, u), sp = mjuk(0.5, 0.62, u), inn = mjuk(0.62, 1, u), d = 0.065 + 0.12 * sp * (1 - inn); o.position.set(lerp(lerp(x + (slembi(k, 609) - 0.5), x, a), TOTX[k % 5], inn) + s * d * Math.cos(w * (1 - sp)), lerp(lerp(3.7, y, a), -1.6, inn) + s * d * Math.sin(w * (1 - sp)), lerp(z + 0.08, 0.06, inn)) }
      else { const g = -1.95 + (k % 4) * 1.3, x = lerp(-3.4, 3.5, u), dy = (0.8 + slembi(k, 610) * 1.7) * Math.exp(-(((x - g) / 0.42) ** 2)); o.position.set(x + s * 0.065 * Math.cos(w), 3.3 + 0.35 * slembi(k, 611) - dy + s * 0.065 * Math.sin(w), 0.22 + 0.2 * slembi(k, 612)) }
      o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }}><sphereGeometry args={[0.085, 18, 14]} /></Agnir>
    <Agnir n={120} litur={VATN} ljos={0.4} r={0.055} f={(i, t, q) => { if (slembi(i, 613) > v() * (1 - K.current)) return false; const u = (slembi(i, 614) + t * 0.13) % 1, x = -1.95 + (i % 4) * 1.3; q.position.set(x + (slembi(i, 615) - 0.5) * 0.45 + (slembi(i, 616) - 0.2) * 1.6 * u * u, lerp(-0.6, 3.5, u), 0.2); q.scale.setScalar(Math.min(1, u * 7, (1 - u) * 5)) }} />
  </group>
}
export function Mjolk({ virkt, laktasi }: { virkt: boolean; laktasi: boolean }) {
  const V = useMjukt(virkt ? 1 : 0, 0.55)
  return <Tvi nofn={['Mjólkurofnæmi', 'Laktósaóþol']}><><Tharmaofnaemi V={V} /><Merki position={[-1.95, -1.65, 0.5]} hlid={-30} texti="Mastfrumur" flokkur="lina" /></>
    <><Laktosi V={() => V.current} laktasi={laktasi} />{virkt && (laktasi ? <Merki position={[0.4, 1.6, 0.5]} hlid={40} texti="Laktasi klýfur sykurinn" flokkur="lina" /> : <><Merki position={[1.6, 3.35, 0.4]} hlid={20} texti="Óklofinn mjólkursykur" flokkur="lina" /><Merki position={[-0.6, 0.9, 0.4]} hlid={50} texti="Vatn dregst út í þarminn" flokkur="lina" /></>)}</></Tvi>
}

/* ---------- Hveiti: ofnæmi og selíak ---------- */
/** Sama net og heil slímhúð en með öðru formi þar sem toturnar eru horfnar. */
const flatt = (g: THREE.BufferGeometry) => { const q = g.clone(), h = g.clone(), p = h.attributes.position as THREE.BufferAttribute; for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y > 0) p.setY(i, y * 0.05) } h.computeVertexNormals(); q.computeVertexNormals(); q.morphAttributes.position = [p]; q.morphAttributes.normal = [h.attributes.normal as THREE.BufferAttribute]; return q }
function Seliak({ V }: { V: () => number }) {
  const g = useNet('ofnaemi'), sj = useNet('sjuk'), th = useVef({ a: '#e59a8c', b: '#b45f62', tid: 4.5, hryf: 0.018, gljai: 0.7 }), le = useVef({ a: '#c97a80', b: '#8a4250', tid: 3, hryf: 0.03 }), vo = useVef({ a: '#a83f42', b: '#6a1f28', tid: 5, hryf: 0.03 }), H = useRef<THREE.Group>(null), D = useRef<THREE.Group>(null), M = useRef<(THREE.Mesh | null)[]>([])
  const n = useMemo(() => [flatt(g.tota_thekja_heil), flatt(g.tota_ledur_heil)], [g]), W = () => mjuk(0.3, 0.9, V())
  useFrame(() => { const w = W(); M.current.forEach((m) => { if (m?.morphTargetInfluences) m.morphTargetInfluences[0] = w }); if (H.current) H.current.visible = w < 0.985; if (D.current) D.current.visible = w >= 0.985 })
  const yf = () => lerp(2.6, 0.15, W())
  return <group><group ref={H}>{n.map((x, i) => <mesh key={i} ref={(m) => { M.current[i] = m }} geometry={x} material={i ? le : th} morphTargetInfluences={[0]} raycast={() => null} />)}</group>
    <group ref={D} visible={false}><mesh geometry={g.tota_thekja_seliak} material={th} raycast={() => null} /><mesh geometry={g.tota_ledur_seliak} material={le} raycast={() => null} /></group><mesh geometry={g.tota_vodvi} material={vo} raycast={() => null} />
    {/* Glíadínbrot fara gegnum þekjuna */}
    <Agnir n={80} litur={GLUT} ljos={0.45} f={(i, t, q) => { if (slembi(i, 621) > V() * 3) return false; const u = (slembi(i, 622) + t * 0.08) % 1, x = -3 + slembi(i, 623) * 6; q.position.set(x + 0.15 * Math.sin(t + i), lerp(3.7, lerp(-0.5, -1.7, slembi(i, 624)), u), 0.24); q.rotation.set(t + i, i, t * 0.6); q.scale.setScalar(Math.min(1, u * 8, (1 - u) * 7)) }}><capsuleGeometry args={[0.035, 0.12, 6, 10]} /></Agnir>
    {/* CD4 T-frumur safnast í slímhúðina og senda interferón-gamma að þekjunni */}
    <Agnir n={22} litur={L.th1} ljos={0.14} f={(i, t, q) => { const u = mjuk(0.08 + slembi(i, 625) * 0.45, 0.3 + slembi(i, 625) * 0.5, V()); if (u < 0.02) return false; q.position.set(-2.9 + (i % 11) * 0.58 + 0.05 * Math.sin(t + i), lerp(-2.6, -0.75 - Math.floor(i / 11) * 0.72 - 0.25 * slembi(i, 626), u), 0.12); q.rotation.set(t * 0.2, i, 0); q.scale.setScalar(0.19 * u) }}><primitive object={sj.tfruma_sma} attach="geometry" /></Agnir>
    <Agnir n={90} litur={L.frumubod} ljos={0.8} r={0.036} f={(i, t, q) => { if (slembi(i, 627) > mjuk(0.3, 0.7, V())) return false; const u = (slembi(i, 628) + t * 0.17) % 1, x = -2.9 + (i % 11) * 0.58; q.position.set(x + (slembi(i, 629) - 0.5) * 0.7 * u, lerp(-0.9, Math.min(1.2, yf()), u), 0.3); q.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
  </group>
}
export function Hveiti({ virkt }: { virkt: boolean }) {
  const V = useMjukt(virkt ? 1 : 0, 0.55), W = useMjukt(virkt ? 1 : 0, 0.24)
  return <Tvi nofn={['Hveitiofnæmi', 'Selíak']}><><Tharmaofnaemi V={V} /><Merki position={[-1.95, -1.65, 0.5]} hlid={-30} texti="Mastfrumur" flokkur="lina" /></>
    <><Seliak V={() => W.current} />{virkt ? <><Merki position={[0.9, 0.55, 0.4]} hlid={60} texti="Toturnar eyðast" flokkur="lina" /><Merki position={[0.4, -1.1, 0.5]} hlid={50} texti="T-frumur" flokkur="lina" /></> : <Merki position={[0.35, 2.4, 0.4]} hlid={60} texti="Þarmatotur" flokkur="lina" />}</></Tvi>
}

/* ---------- Birki og epli: sami bindistaður ---------- */
function Armur({ lyft }: { lyft: () => number }) {
  const g = useNet('ofnaemi'), a = useVef({ a: '#7fd0ff', b: '#3a7fb0', tid: 1.2, hryf: 0.05 }), c = useVef({ a: '#4f86b0', b: '#24506f', tid: 1.2, hryf: 0.05 }), r = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { const u = lyft(), e = clock.elapsedTime; r.current?.position.set(0.5 * u * Math.sin(e * 0.7), u * 1.35 + 0.12 * u * Math.sin(e * 1.1), 0); if (r.current) r.current.rotation.set(0.12 * u, 0.3 * u * Math.sin(e * 0.5), -0.16 * u) })
  return <group ref={r}><mesh geometry={g.armur_thung} material={a} raycast={() => null} /><mesh geometry={g.armur_lett} material={c} raycast={() => null} /></group>
}
export function Birki({ bakad }: { bakad: boolean }) {
  const g = useNet('ofnaemi'), B = useMjukt(bakad ? 1 : 0, 0.8), K = useMjukt(1, 0.7), byrjun = useRef(true), sn = useRef<(THREE.Group | null)[]>([]), hr = useRef<THREE.Group>(null), so = useRef<THREE.Mesh>(null)
  if (byrjun.current) { byrjun.current = false; K.current = 0 }
  const bi = useVef({ a: '#f4bd45', b: '#a8741c', tid: 1.4, hryf: 0.06 }), ep = useVef({ a: '#a8d468', b: '#5a8a2c', tid: 1.4, hryf: 0.06 }), bs = useVef({ a: '#ff6a4a', b: '#c23420', tid: 1.4, hryf: 0.06 })
  useFrame(({ clock }) => { const e = clock.elapsedTime, m = B.current; sn.current.forEach((x) => { if (x) x.rotation.y = 0.75 * Math.sin(e * 0.32) }); if (hr.current) { hr.current.visible = m < 0.5; hr.current.scale.setScalar(1 + 0.2 * m); hr.current.position.x = 0.09 * m * Math.sin(e * 34) } if (so.current) { so.current.visible = m >= 0.5; so.current.scale.setScalar(lerp(0.42, 0.62, mjuk(0.5, 1, m))); so.current.rotation.set(0.1 * Math.sin(e), e * 0.12, 0) } })
  const lyft = () => 1 - mjuk(0, 1, K.current)
  return <Tvi nofn={['Birki', bakad ? 'Bakað epli' : 'Hrátt epli']}>
    <><group position={[0, -1.7, 0]} scale={0.82}><group ref={(x) => { sn.current[0] = x }}><mesh geometry={g.birki} material={bi} raycast={() => null} /><mesh geometry={g.birki_epi} material={bs} raycast={() => null} /><Armur lyft={lyft} /></group></group><Merki position={[0.9, 1.9, 0.6]} hlid={40} texti="Armur mótefnis" flokkur="lina" /><Merki position={[0, -3.1, 0.4]} texti="Bet v 1" flokkur="daufur" /></>
    <><group position={[0, -1.7, 0]} scale={0.82}><group ref={(x) => { sn.current[1] = x }}><group ref={hr}><mesh geometry={g.epli} material={ep} raycast={() => null} /><mesh geometry={g.epli_epi} material={bs} raycast={() => null} /></group><mesh ref={so} geometry={g.epli_sodid} material={ep} position={[-0.2, -0.95, 0]} visible={false} raycast={() => null} /><Armur lyft={() => Math.max(lyft(), mjuk(0.35, 1, B.current))} /></group></group>
      {bakad ? <Merki position={[1.1, -1.6, 0.6]} hlid={30} texti="Formið er farið" flokkur="lina" /> : <Merki position={[0.8, -0.85, 0.9]} hlid={40} texti="Sami bindistaður" flokkur="lina" />}<Merki position={[0, -3.1, 0.4]} texti="Mal d 1" flokkur="daufur" /></>
  </Tvi>
}

/* ---------- Losun án IgE og bradýkínín ---------- */
const M1: P3 = [0, 1.15, 0], AY = -2.3
function Morfin({ V }: { V: () => number }) {
  const lf = useMemo(() => mergeGeometries([new THREE.TorusGeometry(0.075, 0.028, 8, 6), new THREE.TorusGeometry(0.075, 0.028, 8, 6).translate(0.13, 0.03, 0), new THREE.TorusGeometry(0.075, 0.028, 8, 6).translate(0.07, 0.14, 0), new THREE.SphereGeometry(0.04, 10, 8).translate(0.2, 0.13, 0.03)]), [])
  return <group><Aed y={AY} r={0.8} b={3.2} vidd={() => 1 + 0.25 * V()} bil={() => 0.8 * V()} korn={26} /><Mast p={M1} k={0.62} losun={() => mjuk(0.35, 1, V())} />
    <Agnir n={60} litur="#e58cff" ljos={0.5} f={(i, t, q) => { if (slembi(i, 641) > V() * 1.3) return false; const u = (slembi(i, 642) + t * 0.1) % 1, a = 0.25 + slembi(i, 643) * 2.7, r = lerp(3.1, 1.55, mjuk(0, 0.6, u)); q.position.set(M1[0] + Math.cos(a) * r, M1[1] + Math.sin(a) * r * 0.95, 0.35); q.rotation.set(t + i, i, 0); q.scale.setScalar(1.25 * Math.min(1, u * 8, (1 - u) * 6)) }}><primitive object={lf} attach="geometry" /></Agnir>
    <Agnir n={110} litur={L.his} ljos={0.8} r={0.055} f={(i, t, q) => { if (slembi(i, 644) > mjuk(0.4, 1, V())) return false; const u = (slembi(i, 645) + t * 0.16) % 1, a = slembi(i, 646) * 6.283, m = mjuk(0, 1, u); q.position.set(lerp(Math.cos(a) * 1.65, -2.9 + slembi(i, 647) * 5.8, m), lerp(M1[1] + Math.sin(a) * 1.65, AY + 0.95, m), 0.5); q.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
    <Agnir n={80} litur={L.leki} ljos={0.35} r={0.055} f={(i, t, q) => { if (slembi(i, 648) > mjuk(0.5, 1, V())) return false; const u = (slembi(i, 649) + t * 0.1) % 1; q.position.set((slembi(i, 650) - 0.5) * 6, lerp(AY + 0.75, AY + 1.7, u), 0.4); q.scale.setScalar(Math.min(1, u * 7, (1 - u) * 4)) }} /></group>
}
const ACE = [-2.2, -0.75, 0.75, 2.2], BY = -1.35, BR = 1.45
/** Bradýkínín er níu amínósýrur í röð. */
const kedja = (n: number) => mergeGeometries(Array.from({ length: n }, (_, i) => new THREE.SphereGeometry(0.058, 12, 9).translate((i - (n - 1) / 2) * 0.088, 0.05 * Math.sin(i * 1.1), 0.03 * Math.cos(i * 1.7))))
function Bradykinin({ V }: { V: () => number }) {
  const br = useMemo(() => kedja(9), []), bt = useMemo(() => kedja(4), []), en = useMemo(() => mergeGeometries([new THREE.SphereGeometry(0.24, 26, 18).translate(0, 0.42, 0), new THREE.SphereGeometry(0.21, 26, 18).translate(0.1, 0.12, 0.04), new THREE.CylinderGeometry(0.05, 0.05, 0.3, 12).translate(0.06, -0.12, 0)]), []), gr = BY - BR + 0.24
  const eitt = (i: number, t: number) => { const u = (slembi(i, 661) + t * 0.07) % 1; return { u, k: i % 4, brotnar: slembi(i, 662) > mjuk(0.3, 0.9, V()) } }
  return <group><Aed y={BY} r={BR} b={3.2} vidd={() => 1 + 0.12 * V()} bil={() => 0.85 * mjuk(0.4, 1, V())} korn={24} /><Mast p={[0, 2.35, 0]} k={0.36} />
    <Agnir n={4} litur="#4fb07a" ljos={0.12} f={(i, t, o) => { o.position.set(ACE[i], gr, 0.45); o.rotation.z = 0.06 * Math.sin(t + i) }}><primitive object={en} attach="geometry" /></Agnir>
    <Agnir n={4} litur="#ff4f6a" ljos={0.5} f={(i, t, o) => { const u = mjuk(0.05 + i * 0.05, 0.3 + i * 0.05, V()); if (u < 0.02) return false; o.position.set(ACE[i] + 0.25 + (1 - u), gr + 0.3 + (1 - u) * 1.2, 0.62); o.rotation.set(t * 0.4 * (1 - u), 0, 0.5) }}><capsuleGeometry args={[0.075, 0.16, 8, 16]} /></Agnir>
    <Agnir n={44} litur="#ffd23a" ljos={0.18} f={(i, t, o) => { const { u, k, brotnar } = eitt(i, t); if (brotnar) { if (u > 0.5) return false; const m = mjuk(0, 0.5, u); o.position.set(lerp(ACE[k] - 2, ACE[k] + 0.1, m), lerp(BY + 0.6 * (slembi(i, 663) - 0.3), gr + 0.4, m), 0.7) } else { const a = slembi(i, 664) * 2.4 + 0.4; o.position.set(lerp(-3, 3, u), BY + Math.sin(a) * lerp(0.2, BR - 0.25, mjuk(0.2, 0.8, u)), 0.55) } o.rotation.set(0, 0.3 * Math.sin(t + i), 0.6 * Math.sin(t * 0.6 + i)); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }}><primitive object={br} attach="geometry" /></Agnir>
    <Agnir n={88} litur="#a08a50" ljos={0.1} f={(i, t, o) => { const j = i >> 1, s = i & 1 ? 1 : -1, { u, k, brotnar } = eitt(j, t); if (!brotnar || u < 0.5) return false; const m = (u - 0.5) * 2; o.position.set(ACE[k] + 0.1 + s * (0.2 + 0.7 * m) + m * 0.6, gr + 0.4 + m * (0.5 + 0.4 * slembi(i, 665)), 0.7); o.rotation.z = s * m * 2; o.scale.setScalar(1 - m) }}><primitive object={bt} attach="geometry" /></Agnir>
    <Agnir n={100} litur={L.leki} ljos={0.35} r={0.055} f={(i, t, q) => { if (slembi(i, 666) > mjuk(0.5, 1, V())) return false; const u = (slembi(i, 667) + t * 0.1) % 1; q.position.set((slembi(i, 668) - 0.5) * 6, lerp(BY + BR - 0.1, BY + BR + 1.1, u), 0.45); q.scale.setScalar(Math.min(1, u * 7, (1 - u) * 4)) }} /></group>
}
export function AnIge({ virkt }: { virkt: boolean }) {
  const V = useMjukt(virkt ? 1 : 0, 0.5)
  return <Tvi nofn={['Morfín', 'ACE-hemill']} bak={<Thraedir y={[-3, 3.6]} b={7.4} z={-2.4} n={24} />}><><Morfin V={() => V.current} /><Merki position={[0, 0.95, 0.7]} texti="Mastfruma" flokkur="daufur" />{virkt && <><Merki position={[1.5, 2.7, 0.5]} hlid={20} texti="Morfín" flokkur="lina" /><Merki position={[-1.2, -0.7, 0.6]} hlid={-10} texti="Histamín" flokkur="lina" /></>}</>
    <><Bradykinin V={() => V.current} /><Merki position={[0.8, 2.35, 0.4]} hlid={20} texti="Mastfruman losar ekkert" flokkur="lina daufur" /><Merki position={[0, BY - BR + 1.2, 1]} texti={virkt ? 'ACE er lokað' : 'ACE klippir bradýkínín'} />{virkt && <><Merki position={[0.9, BY + 0.3, 0.9]} hlid={30} texti="Bradýkínín safnast upp" flokkur="lina" /><Merki position={[-1.5, BY + BR + 0.7, 0.6]} texti="Vökvi lekur út" flokkur="daufur" /></>}</></Tvi>
}

/* ---------- Ofnæmi og sjálfsofnæmi ---------- */
/** Frjókorn sleppir vaka að mastfrumu. */
function Ofnaemismegin({ V }: { V: () => number }) {
  const g = useNet('ofnaemi'), fr = useVef({ a: '#e8c25a', b: '#a87a24', tid: 5, hryf: 0.02, gljai: 0.3 }), r = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => { r.current?.rotation.set(0.3, clock.elapsedTime * 0.25, 0) })
  return <group><mesh ref={r} geometry={g.frjo_birki} material={fr} position={[0, 2.65, 0]} scale={0.72} raycast={() => null} /><Mast p={[0, -0.75, 0]} k={0.66} losun={() => mjuk(0.35, 1, V())} />
    <Agnir n={60} litur={L.vaki} ljos={0.5} r={0.06} f={(i, t, q) => { if (slembi(i, 681) > V() * 1.4) return false; const u = (slembi(i, 682) + t * 0.12) % 1, a = 0.5 + slembi(i, 683) * 2.1; q.position.set(lerp((slembi(i, 684) - 0.5) * 1, Math.cos(a) * 2.2, u), lerp(2.1, -0.75 + Math.sin(a) * 2.2, u), 0.5); q.scale.setScalar(Math.min(1, u * 8, (1 - u) * 7)) }} />
    <Agnir n={130} litur={L.his} ljos={0.8} r={0.055} f={(i, t, q) => { if (slembi(i, 685) > mjuk(0.4, 1, V())) return false; const u = (slembi(i, 686) + t * 0.15) % 1, a = slembi(i, 687) * 6.283, k = lerp(1.7, 3.1, u); q.position.set(Math.cos(a) * k, -0.75 + Math.sin(a) * k * 0.9, 0.5); q.scale.setScalar(Math.min(1, u * 8, (1 - u) * 4)) }} /></group>
}
/** Taugasími með mýli. T-frumur og átfrumur ráðast á miðliðinn. */
function Sjalfsmegin({ V }: { V: () => number }) {
  const sj = useNet('sjuk'), vk = useNet('vefjakubbar'), X = 3.05, simi = useVef({ a: '#d9a6d8', b: '#7a4c86', tid: 2, hryf: 0.02, gljai: 0.4, tvihlida: true }), my = useVef({ a: '#f0d08a', b: '#a87a30', tid: 5, hryf: 0.03, gljai: 0.4, tvihlida: true }), eyd = () => mjuk(0.4, 1, V())
  const slidur = (u: number, k: number) => { const l = Math.min(2, Math.floor(u * 3)), v = (u * 3) % 1, e = Math.min(1, Math.sin(Math.PI * v) * 6), d = l === 1 ? eyd() : 0; return 0.42 + 0.78 * Math.sqrt(Math.max(0, e)) * Math.max(0, 1 - d * (0.78 + 0.16 * Math.sin(v * 29 + k * 9) + 0.14 * Math.sin(v * 13 - k * 17))) }
  /** Hvítfrumurnar koma utan frá og raða sér á mýlið í miðjunni. */
  const kom = (i: number, n: number, sd: number, r: number, t: number, q: THREE.Object3D) => { const u = mjuk(slembi(i, sd) * 0.35, 0.45 + slembi(i, sd) * 0.35, V()); if (u < 0.02) return false; const x = -1.05 + (Math.floor(i / 2) / (n / 2 - 1)) * 2.1, s = i & 1 ? 1 : -1; q.position.set(lerp(x * 2.2, x, u) + 0.05 * Math.sin(t + i), s * lerp(3.6, r, u) + 0.05 * Math.cos(t * 1.2 + i), 0.55 + 0.25 * slembi(i, sd + 1)); return true }
  return <group position={[0, -0.1, 0]}><Lag x0={-X} x1={X} n={90} m={34} inn={() => 0} ut={() => 0.36} efni={simi} lykill={() => 0} /><Lag x0={-X} x1={X} n={170} m={44} inn={() => 0.39} ut={slidur} efni={my} lykill={eyd} />
    <Agnir n={14} litur={L.th1} ljos={0.16} f={(i, t, q) => { if (!kom(i, 14, 691, 1.62 + 0.42 * (i % 4 > 1 ? 1 : 0), t, q)) return false; q.rotation.set(t * 0.2, i, 0); q.scale.setScalar(0.3) }}><primitive object={sj.tfruma_sma} attach="geometry" /></Agnir>
    <Agnir n={6} litur="#ff9a5a" ljos={0.12} f={(i, t, q) => { if (!kom(i, 6, 695, 0.98, t, q)) return false; q.position.z += 0.35; q.rotation.set(0, 0, i + 0.2 * Math.sin(t * 0.5 + i)); q.scale.setScalar(0.34) }}><primitive object={vk.atfruma} attach="geometry" /></Agnir>
    <Agnir n={46} litur="#ffe0a0" ljos={0.2} f={(i, t, q) => { if (slembi(i, 697) > eyd()) return false; const u = (slembi(i, 698) + t * 0.09) % 1, a = slembi(i, 699) * 6.283, r = lerp(0.8, 2.3, u); q.position.set((slembi(i, 700) - 0.5) * 2, Math.cos(a) * r, Math.abs(Math.sin(a)) * r * 0.6 + 0.3); q.rotation.set(t + i, i * 2, i); q.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }}><torusGeometry args={[0.13, 0.036, 8, 16, 2.2]} /></Agnir></group>
}
export function Sjalfsofnaemi({ virkt }: { virkt: boolean }) {
  const V = useMjukt(virkt ? 1 : 0, 0.5)
  return <Tvi nofn={['Ofnæmi', 'Sjálfsofnæmi']}><><Ofnaemismegin V={() => V.current} /><Merki position={[0.7, 2.65, 0.4]} hlid={30} texti="Frjókorn að utan" flokkur="lina" /><Merki position={[0, -0.9, 0.8]} texti="Mastfruma" flokkur="daufur" /></>
    <><Sjalfsmegin V={() => V.current} /><Merki position={[-2.05, -1.5, 0.6]} texti="Mýli" /><Merki position={[2.05, -1.5, 0.6]} texti="Taugasími" flokkur="daufur" />{virkt && <Merki position={[0, -2.75, 0.6]} texti="T-frumur ráðast á mýlið" flokkur="fremst" />}</></Tvi>
}
