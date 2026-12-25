import { useMemo, useRef, type ReactNode, type RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useProtein } from '../melting/EnsimSenur'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { HR } from '../svid/hradi'
import { Aed, L, lerp, Mast, Passa, Thraedir, useNet, useVef, type P3 } from './grunnur'
import { Berklingur } from './Leidir'

export type Med = 'afnaeming' | 'omalizumab' | 'h1' | 'leuko' | 'steri' | 'adrenalin'
/** Ástand vefjarins. 0 er hvíld og 1 fullt viðbragð. vidd má vera undir núlli, þá er æðin þrengri en í hvíld. op 1 er opinn berklingur. */
export interface Stada { losun: number; leki: number; vidd: number; op: number; slim: number; eos: number; ige: number }
export const HVILD: Stada = { losun: 0, leki: 0, vidd: 0, op: 1, slim: 0, eos: 0, ige: 1 }, KAST: Stada = { losun: 1, leki: 1, vidd: 1, op: 0.32, slim: 0.85, eos: 0, ige: 1 }
/** Ástand sem eltir markið mjúklega. */
export function useStada(mark: Stada, hradi = 0.9) {
  const r = useRef<Stada>({ ...HVILD }), m = useRef(mark); m.current = mark
  useFrame((_, dt) => { const k = Math.min(1, Math.min(HR.stopp ? HR.raun : dt, 0.05) * hradi); for (const n of Object.keys(HVILD) as (keyof Stada)[]) r.current[n] += (m.current[n] - r.current[n]) * k })
  return r
}
const LYF = '#ff5fa8'
export const MP: P3 = [-2.9, 1.1, 0], CP: P3 = [2.6, 1.25, 0], AY = -2.6
const H1X = Array.from({ length: 12 }, (_, i) => -4.6 + i * 0.8), yfir = (x: number, a: number, r: number, o: THREE.Object3D) => o.position.set(x, AY + Math.sin(a) * r, Math.cos(a) * r)
/** Vefurinn þar sem allt gerist: mastfruma, berklingur og æð. */
export function Vettvangur({ S, vaki = 1, children }: { S: RefObject<Stada>; vaki?: number; children?: ReactNode }) {
  const sj = useNet('sjuk'), bl = useNet('blodfrumur'), s = () => S.current
  const gangur = (i: number, t: number, q: THREE.Object3D) => { const u = (slembi(i, 701) + t * 0.035) % 1, x0 = -4 + slembi(i, 702) * 7.6, w = mjuk(0.42, 1, u); if (u < 0.42) q.position.set(lerp(x0 - 3.4, x0, u / 0.42), AY + 0.46, 0.2); else q.position.set(x0 + (slembi(i, 703) - 0.5) * 1.8 * w, lerp(AY + 0.46, -1.35 + slembi(i, 704) * 0.9, w), 0.2 + 0.7 * w); q.rotation.set(0, 0, -u * 14 * (1 - w)); q.scale.setScalar(0.36 * Math.min(1, u * 8, (1 - u) * 8)) }
  const inni = (i: number, n: number) => (i + 0.5) / n < s().eos
  return <><Thraedir y={[-1.6, 3.4]} b={8} z={-2.6} />
    <Berklingur p={CP} op={() => s().op} slim={() => s().slim} /><Aed y={AY} vidd={() => 1 + 0.3 * s().vidd} bil={() => 0.8 * s().leki} /><Mast p={MP} k={0.55} losun={() => s().losun} ige={() => s().ige} />
    {/* Vakinn berst að mastfrumunni */}
    <Agnir n={44} litur={L.vaki} ljos={0.45} r={0.07} f={(i, t, q) => { if (slembi(i, 705) > vaki) return false; const u = (slembi(i, 706) + t * 0.09) % 1, a = 0.7 + slembi(i, 707) * 2.2; q.position.set(lerp(MP[0] - 2 + slembi(i, 708) * 4, MP[0] + Math.cos(a) * 1.85, u), lerp(4.3, MP[1] + Math.sin(a) * 1.85, u), 0.4); q.scale.setScalar(Math.min(1, u * 7, (1 - u) * 7)) }} />
    {/* Histamín fer mest að æðinni, leukótríen að berklingnum */}
    <Agnir n={130} litur={L.his} ljos={0.8} r={0.055} f={(i, t, q) => { if (slembi(i, 711) > s().losun) return false; const u = (slembi(i, 712) + t * 0.15) % 1, a = slembi(i, 713) * 6.283, m = mjuk(0, 1, u), up = i % 4 === 0; q.position.set(lerp(MP[0] + Math.cos(a) * 1.5, up ? 0.3 + slembi(i, 714) * 0.5 : -4.8 + slembi(i, 714) * 9.4, m), lerp(MP[1] + Math.sin(a) * 1.5, up ? slembi(i, 715) * 2.4 : AY + 1.15, m), 0.45 + 0.35 * slembi(i, 716)); q.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
    <Agnir n={80} litur={L.leu} ljos={0.6} f={(i, t, q) => { if (slembi(i, 717) > s().losun) return false; const u = (slembi(i, 718) + t * 0.12) % 1, a = slembi(i, 719) * 6.283, m = mjuk(0, 1, u), b = 2.1 + slembi(i, 720) * 2.1; q.position.set(lerp(MP[0] + Math.cos(a) * 1.5, CP[0] + Math.cos(b) * 2.55, m), lerp(MP[1] + Math.sin(a) * 1.5, CP[1] + Math.sin(b) * 2.55, m), 0.55); q.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }}><octahedronGeometry args={[0.08]} /></Agnir>
    <Agnir n={130} litur={L.leki} ljos={0.35} r={0.06} f={(i, t, q) => { if (slembi(i, 721) > s().leki) return false; const u = (slembi(i, 722) + t * 0.1) % 1; q.position.set((slembi(i, 723) - 0.5) * 12, lerp(AY + 0.8, -0.6, u), 0.35 + slembi(i, 724) * 0.5); q.scale.setScalar(Math.min(1, u * 7, (1 - u) * 4)) }} />
    <Agnir n={16} litur={L.eos} ljos={0.12} f={(i, t, q) => { if (!inni(i, 16)) return false; gangur(i, t, q) }}><primitive object={sj.tfruma_sma} attach="geometry" /></Agnir>
    <Agnir n={16} litur="#6a3fa0" ljos={0.1} f={(i, t, q) => { if (!inni(i, 16)) return false; gangur(i, t, q); q.position.z += 0.25; q.scale.multiplyScalar(0.8) }}><primitive object={bl.eosinofill} attach="geometry" /></Agnir>
    {children}</>
}

/* ---------- Inngripin sex ---------- */
/** Ástandið án lyfs og með lyfi. */
export const STODUR: Record<Med, [Stada, Stada]> = {
  afnaeming: [KAST, { ...HVILD, ige: 0.45 }], omalizumab: [KAST, { ...HVILD, ige: 0.13 }],
  h1: [KAST, { ...KAST, leki: 0.14, vidd: 0.15, op: 0.38 }], leuko: [KAST, { ...KAST, leki: 0.7, op: 0.8, slim: 0.3 }],
  steri: [{ ...KAST, losun: 0.35, leki: 0.8, vidd: 0.7, op: 0.42, eos: 1 }, { ...HVILD, losun: 0.2, leki: 0.12, op: 0.9, slim: 0.12, eos: 0.07 }],
  adrenalin: [KAST, { ...HVILD, losun: 0.3, vidd: -0.7, slim: 0.35 }],
}
/** Viðtaki í himnu: tveir belgir með rauf á milli. */
const vidt = () => { const g = new THREE.CapsuleGeometry(0.1, 0.2, 10, 20), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), x = p.getX(i); if (y > 0.08) { p.setY(i, y - 0.14 * Math.exp(-((x / 0.05) ** 2))); p.setX(i, x * 1.25) } } g.computeVertexNormals(); return g }
const Lyfjakorn = ({ n, sd, f }: { n: number; sd: number; f: (i: number, u: number, t: number, q: THREE.Object3D) => boolean | void }) => <Agnir n={n} litur={LYF} ljos={0.6} f={(i, t, q) => { const u = (slembi(i, sd) + t * 0.11) % 1; q.rotation.set(t + i, i, 0); q.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)); return f(i, u, t, q) }}><capsuleGeometry args={[0.05, 0.09, 6, 12]} /></Agnir>
function useKveikt(med: boolean) { const r = useRef(0); useFrame((_, dt) => { r.current += ((med ? 1 : 0) - r.current) * Math.min(1, Math.min(HR.stopp ? HR.raun : dt, 0.05) * 1.1) }); return r }
function H1Lag({ med }: { med: boolean }) {
  const v = useMemo(vidt, []), K = useKveikt(med), A = 1.25, R = 1.04
  return <><Agnir n={12} litur="#e8a35a" ljos={0.2} f={(i, _t, o) => { yfir(H1X[i], A, R, o); o.rotation.x = Math.PI / 2 - A }}><primitive object={v} attach="geometry" /></Agnir>
    <Agnir n={12} litur={LYF} ljos={0.6} f={(i, t, o) => { const u = mjuk(i * 0.04, i * 0.04 + 0.45, K.current); if (u < 0.02) return false; yfir(H1X[i], A, R + 0.24 + (1 - u) * 2.4, o); o.rotation.set((1 - u) * t, 0, Math.PI / 2 + (1 - u) * 3) }}><capsuleGeometry args={[0.075, 0.13, 8, 16]} /></Agnir>
    <Merki position={[H1X[8], AY + 1.15, 0.7]} hlid={40} texti={med ? 'H1-viðtakinn er setinn' : 'Histamín sest á H1-viðtaka'} flokkur="lina fremst" />{med && <Merki position={[CP[0], CP[1] - 0.1, 0.6]} texti="Berkjan er enn þröng" />}</>
}
function LeukoLag({ med }: { med: boolean }) {
  const v = useMemo(vidt, []), K = useKveikt(med), a = (i: number) => 1.75 + (i / 11) * 2.8, R = 2.5
  return <><Agnir n={12} litur="#b99cff" ljos={0.2} f={(i, _t, o) => { o.position.set(CP[0] + Math.cos(a(i)) * R, CP[1] + Math.sin(a(i)) * R, 0.15); o.rotation.z = a(i) - Math.PI / 2; o.scale.setScalar(1.15) }}><primitive object={v} attach="geometry" /></Agnir>
    <Agnir n={12} litur={LYF} ljos={0.6} f={(i, t, o) => { const u = mjuk(i * 0.04, i * 0.04 + 0.45, K.current), r = R + 0.27 + (1 - u) * 1.8; if (u < 0.02) return false; o.position.set(CP[0] + Math.cos(a(i)) * r, CP[1] + Math.sin(a(i)) * r, 0.2); o.rotation.set((1 - u) * t, 0, a(i)) }}><capsuleGeometry args={[0.08, 0.13, 8, 16]} /></Agnir>
    <Merki position={[CP[0] - 0.4, CP[1] + 1.9, 0.6]} texti={med ? 'CysLT1-viðtakinn er setinn' : 'Leukótríen á CysLT1-viðtaka'} flokkur="fremst" /></>
}
function OmaLag({ med }: { med: boolean }) {
  const o = useNet('ofnaemi'), mot = useProtein('motefni'), K = useKveikt(med), n = 9
  const st = (i: number, t: number, q: THREE.Object3D) => { const a = 0.35 + (i / (n - 1)) * 3.5; q.position.set(MP[0] + Math.cos(a) * (2.35 + 0.35 * (i % 2)) + 0.08 * Math.sin(t * 0.7 + i), MP[1] + Math.sin(a) * (2.1 + 0.35 * (i % 2)) + 0.08 * Math.cos(t * 0.6 + i), 0.5); return a }
  return <><Agnir n={n} litur={L.ige} ljos={0.2} f={(i, t, q) => { const u = K.current; if (u < 0.05) return false; st(i, t, q); q.rotation.set(0.2 * Math.sin(t + i), 0, i); q.scale.setScalar(0.085 * u); q.translateY(-0.18) }}><primitive object={o.ige_litid} attach="geometry" /></Agnir>
    <Agnir n={n} litur={LYF} ljos={0.15} f={(i, t, q) => { const u = mjuk(0.1 + i * 0.03, 0.6 + i * 0.03, K.current); if (u < 0.02) return false; const a = st(i, t, q); q.position.x += Math.cos(a) * (0.36 + (1 - u) * 2); q.position.y += Math.sin(a) * (0.36 + (1 - u) * 2); q.rotation.set(0, 0, a + Math.PI / 2); q.scale.setScalar(0.1) }}><primitive object={mot} attach="geometry" /></Agnir>
    <Merki position={[MP[0] + 1.5, MP[1] + 2.35, 0.6]} hlid={20} texti={med ? 'Ómalízúmab heldur í stofn IgE' : 'IgE situr á mastfrumunni'} flokkur="lina fremst" />{med && <Merki position={[MP[0], MP[1] - 1.8, 0.4]} texti="Viðtökunum fækkar" flokkur="daufur" />}</>
}
function AfnLag({ med }: { med: boolean }) {
  const sj = useNet('sjuk'), mot = useProtein('motefni'), K = useKveikt(med), v = useVef({ a: '#7ed87a', b: '#2f7a3a', tid: 2.4, hryf: 0.03 }), r = useRef<THREE.Mesh>(null), n = 11, TR: P3 = [-0.05, 3.35, 0.3]
  useFrame(({ clock }) => { r.current?.scale.setScalar(0.5 * K.current); if (r.current) r.current.rotation.y = clock.elapsedTime * 0.2 })
  const st = (i: number, t: number, q: THREE.Object3D) => { const a = 0.5 + (i / (n - 1)) * 2.4; q.position.set(MP[0] + Math.cos(a) * 2.75 + 0.1 * Math.sin(t * 0.7 + i), MP[1] + Math.sin(a) * (2.25 + 0.3 * (i % 2)) + 0.1 * Math.cos(t * 0.6 + i), 0.5); return a }
  return <><mesh ref={r} geometry={sj.tfruma} material={v} position={TR} raycast={() => null} />
    <Agnir n={34} litur={L.treg} ljos={0.7} r={0.05} f={(i, t, q) => { if (K.current < 0.5) return false; const u = (slembi(i, 731) + t * 0.2) % 1, a = slembi(i, 732) * 6.283; q.position.set(TR[0] + Math.cos(a) * (0.55 + u * 1.1), TR[1] + Math.sin(a) * (0.55 + u * 0.8), 0.5); q.scale.setScalar(Math.min(1, u * 7, (1 - u) * 6)) }} />
    <Agnir n={n} litur={L.igg} ljos={0.2} f={(i, t, q) => { const u = mjuk(0.1 + i * 0.03, 0.6 + i * 0.03, K.current); if (u < 0.02) return false; const a = st(i, t, q); q.position.x += (1 - u) * 2; q.rotation.set(0, 0, a + Math.PI / 2); q.scale.setScalar(0.11 * u) }}><primitive object={mot} attach="geometry" /></Agnir>
    <Agnir n={n * 2} litur={L.vaki} ljos={0.4} r={0.085} f={(i, t, q) => { if (K.current < 0.75) return false; const a = st(i >> 1, t, q), s = i & 1 ? 1 : -1; q.position.x += Math.cos(a) * 0.36 - Math.sin(a) * 0.32 * s; q.position.y += Math.sin(a) * 0.36 + Math.cos(a) * 0.32 * s }} />
    {med ? <><Merki position={[MP[0] - 1.9, MP[1] + 1.75, 0.6]} hlid={-10} texti="IgG4 grípur vakann" flokkur="lina fremst" /><Merki position={[TR[0], TR[1] - 0.75, 0.6]} texti="Bælifruma (Treg)" /></> : <Merki position={[MP[0] + 1.5, MP[1] + 2.1, 0.6]} hlid={20} texti="Vakinn nær til IgE" flokkur="lina fremst" />}</>
}
function SteraLag({ med }: { med: boolean }) {
  const K = useKveikt(med)
  return <><Lyfjakorn n={60} sd={741} f={(i, u, _t, q) => { if (slembi(i, 742) > K.current) return false; q.position.set(-5.5 + slembi(i, 743) * 10.5, lerp(AY, 0.4 + slembi(i, 744) * 1.4, u), 0.8) }} />
    <Merki position={[1.2, -1.05, 1]} hlid={60} texti={med ? 'Fáir rauðkyrningar berast í vefinn' : 'Rauðkyrningar streyma inn'} flokkur="lina fremst" /></>
}
function AdrLag({ med }: { med: boolean }) {
  const K = useKveikt(med)
  return <><Lyfjakorn n={90} sd={751} f={(i, u, _t, q) => { if (slembi(i, 752) > K.current) return false; const m = i % 3, a = slembi(i, 753) * 6.283; if (m === 0) q.position.set(-5.5 + u * 11, AY + 0.35 * Math.sin(a), 0.9); else if (m === 1) q.position.set(lerp(0.6 + slembi(i, 754) * 3, CP[0] + Math.cos(a) * 2.4, u), lerp(AY + 0.8, CP[1] + Math.sin(a) * 2.4, u), 0.6); else q.position.set(lerp(-4 + slembi(i, 754) * 2.4, MP[0] + Math.cos(a) * 1.6, u), lerp(AY + 0.8, MP[1] + Math.sin(a) * 1.6, u), 0.6) }} />
    {med ? <><Merki position={[CP[0], CP[1] + 2.7, 0.2]} texti="β: berkjan opnast" flokkur="fremst" /><Merki position={[3.4, AY + 0.85, 0.8]} hlid={30} texti="α: æðin dregst saman" flokkur="lina fremst" /><Merki position={[MP[0], MP[1] - 1.8, 0.4]} texti="β: minni losun" flokkur="fremst" /></> : <><Merki position={[CP[0], CP[1] + 2.7, 0.2]} texti="Berkjan þrengist" /><Merki position={[3.4, AY + 1, 0.8]} hlid={30} texti="Æðin víkkar og lekur" flokkur="lina" /></>}</>
}
const LAG: Record<Med, (p: { med: boolean }) => ReactNode> = { afnaeming: AfnLag, omalizumab: OmaLag, h1: H1Lag, leuko: LeukoLag, steri: SteraLag, adrenalin: AdrLag }
export function Medferdin({ val, med }: { val: Med; med: boolean }) {
  const S = useStada(STODUR[val][med ? 1 : 0]), Lag = LAG[val]
  return <Passa b={10.6} d={17} y={0.15}><group position={[0.45, 0.4, 0]} scale={0.8}><Vettvangur S={S}><Lag key={val} med={med} />
    {val !== 'omalizumab' && val !== 'adrenalin' && <Merki position={[MP[0], MP[1] - 1.75, 0.3]} texti="Mastfruma" flokkur="daufur" />}<Merki position={[-4.6, AY - 0.1, 0.8]} texti="Æð" flokkur="daufur" />
  </Vettvangur></group></Passa>
}
