import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Takkar, undirslod, type Rammi } from '../lifur/efni'
import { pudi } from '../magi/pudi'
import { useMjukt, useVef } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { Leiksvid, mjuk, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import type { Vefjagerd } from '../svid/vefur'
import { GERD, LITIR, MJO } from './efni'
import { Renna, type Mal2 } from './renna'

const STIG = ['slett', 'fell', 'totur', 'ortotur'] as const
type Stig = (typeof STIG)[number]
const L = 9.6, R = 2.2, NK = MJO ? 200 : 260, NH = 44
/** Hringfellingarnar. Hver þeirra nær aðeins hluta af hringnum. */
const FELL = Array.from({ length: 9 }, (_, i) => ({ x: -L / 2 + 0.75 + i * 1.02 + (slembi(i, 3) - 0.5) * 0.2, m: Math.PI + (slembi(i, 4) - 0.5) * 1.6, b: 1.1 + 0.55 * slembi(i, 5), h: 0.72 + 0.24 * slembi(i, 6) }))
const felling = (x: number, h: number) => { let s = 0; for (const f of FELL) { const d = Math.abs(x - f.x - 0.13 * Math.sin(h * 3 + f.m * 9)); if (d > 0.5) continue; const v = 1 - mjuk(f.b * 0.82, f.b * 1.25, Math.abs(h - f.m)); s = Math.max(s, f.h * v * (1 - mjuk(0.1, 0.34, d))) } return s }
const LOG: { n: string; a: number; b: number; gerd: Vefjagerd }[] = [
  { n: 'slim', a: 0, b: 0.13, gerd: { ...GERD.slim, tvihlida: true } }, { n: 'und', a: 0.13, b: 0.3, gerd: { ...GERD.bandv, tvihlida: true } },
  { n: 'hring', a: 0.3, b: 0.52, gerd: { ...GERD.vodvi, tvihlida: true } }, { n: 'lang', a: 0.52, b: 0.66, gerd: { a: '#cf6a48', b: '#8a3826', tid: 5, hryf: 0.04, gljai: 0.4, tvihlida: true } }, { n: 'hala', a: 0.66, b: 0.71, gerd: { ...GERD.hala, tvihlida: true } },
]
const X = (k: number) => -L / 2 + (L * k) / NK
function Veggur({ fell }: { fell: { current: number } }) {
  const g = useMemo(() => LOG.map(() => new Renna(NK, NH)), []), s = useRef(-1)
  const m = LOG.map((l) => useVef(l.gerd))
  useFrame(() => {
    if (Math.abs(fell.current - s.current) < 0.002) return
    const fyrst = s.current < 0; s.current = fell.current
    const f: Mal2 = (k, h) => felling(X(k), h) * fell.current
    LOG.forEach((l, i) => { if (i > 1 && !fyrst) return; g[i].uppfaera((k, ut) => { ut.set(X(k), 0, 0) }, i < 2 ? (k, h) => R + l.a - f(k, h) * (i ? 0.95 : 1) : () => R + l.a, i < 1 ? (k, h) => R + l.b - f(k, h) * 0.95 : () => R + l.b) })
  })
  return <>{g.map((x, i) => <mesh key={i} geometry={x.geo} material={m[i]} raycast={() => null} />)}</>
}
/** Staður og stefna á yfirborðinu þegar fellingarnar eru fullvaxnar. */
const flotur = (x: number, h: number, ut: THREE.Vector3) => { const r = R - felling(x, h); return ut.set(x, Math.sin(h) * r, Math.cos(h) * r) }
function stadir(n: number) {
  const p: { x: number; h: number; q: THREE.Quaternion; s: number }[] = [], a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), z = new THREE.Vector3(0, 1, 0)
  for (let i = 0; p.length < n && i < n * 30; i++) {
    const x = (((i * 0.7548777) % 1) - 0.5) * (L - 0.1), h = Math.PI / 2 + 0.03 + ((i * 0.5698403) % 1) * (Math.PI - 0.06), e = 0.012
    flotur(x, h, a); flotur(x + e, h, b).sub(a).divideScalar(e); flotur(x, h + e, c).sub(a).divideScalar(e); c.cross(b)
    const fl = c.length(); if (slembi(i, 7) * 9 > Math.max(4.4, fl)) continue
    c.divideScalar(fl); if (c.y * a.y + c.z * a.z > 0) c.negate()
    c.x += (slembi(i, 8) - 0.5) * 0.35; c.y += (slembi(i, 9) - 0.5) * 0.35; c.normalize()
    p.push({ x, h, q: new THREE.Quaternion().setFromUnitVectors(z, c), s: 0.8 + 0.4 * slembi(i, 6) })
  }
  return p
}
let geymt: ReturnType<typeof stadir> | null = null
const TH = 0.21
function Totur({ fell, vox }: { fell: { current: number }; vox: { current: number } }) {
  const S = useMemo(() => (geymt ??= stadir(MJO ? 6500 : 17000)), []), r = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), []), s = useRef(-1)
  const g = useMemo(() => { const g = new THREE.LatheGeometry([[0.034, -0.03], [0.036, 0.08], [0.031, 0.165], [0, TH]].map(([x, y]) => new THREE.Vector2(x, y)), 7); const y = g.attributes.position, C = new Float32Array(y.count * 3); for (let i = 0; i < y.count; i++) { const k = 0.3 + 0.75 * mjuk(-0.03, 0.17, y.getY(i)); C[i * 3] = 0.25 + 0.75 * k; C[i * 3 + 1] = k; C[i * 3 + 2] = k } g.setAttribute('color', new THREE.BufferAttribute(C, 3)); return g }, []), m = useVef({ a: '#ee9080', b: '#c85a50', tid: 7, hryf: 0.004, gljai: 0.9, brun: 0.4 }); m.vertexColors = true
  useFrame(() => {
    const l = vox.current * 10 + fell.current; if (!r.current || Math.abs(l - s.current) < 0.002) return; s.current = l
    r.current.visible = vox.current > 0.01
    S.forEach((p, i) => { const v = mjuk(0, 0.5, vox.current * 1.5 - 0.5 * slembi(i, 5) - 0.02), q = R - felling(p.x, p.h) * fell.current; o.position.set(p.x, Math.sin(p.h) * q, Math.cos(p.h) * q); o.quaternion.copy(p.q); o.scale.set(p.s, p.s * v, p.s); if (v < 0.01) o.scale.setScalar(0); o.updateMatrix(); r.current!.setMatrixAt(i, o.matrix) })
    r.current.instanceMatrix.needsUpdate = true
  })
  return <instancedMesh ref={r} args={[g, m, S.length]} frustumCulled={false} raycast={() => null} />
}

/* ---------- Þekjufrumurnar með örtotum ---------- */
const D = 1.35, FX = MJO ? 5 : 9, FZ = 4, OR = MJO ? 13 : 16
const hvelf = (x: number, z: number) => 0.09 * Math.cos((x / (D / 2)) * 1.3) * Math.cos((z / (D / 2)) * 1.3)
const fst = (i: number): [number, number] => { const iz = Math.floor(i / FX); return [((i % FX) - (FX - 1) / 2 + (iz % 2) * 0.5) * D, -iz * D] }
const bikar = (i: number) => i % FX === (MJO ? 3 : 6) - (Math.floor(i / FX) % 3)
function Frumur({ vox }: { vox: { current: number } }) {
  const f = useMemo(() => pudi((u, v, w, p) => { p.set(u * D * 0.488, v * 1.6 - 1.6 + (v > 0 ? hvelf(u * D * 0.4, w * D * 0.4) * v : 0), w * D * 0.488) }), []), m = useVef(GERD.fruma), mb = useVef(GERD.bikar), k = useVef(GERD.kjarni), mo = useVef({ a: '#ffc4ac', b: '#dc8478', tid: 4, hryf: 0.004, gljai: 0.7, brun: 0.5 }), bv = useVef({ a: '#b8545a', b: '#6e2c38', tid: 1.2, hryf: 0.05, gljai: 0.2 })
  const fr = useMemo(() => Array.from({ length: FX * FZ }, (_, i) => i), []), sog = fr.filter((i) => !bikar(i)), t = useRef(0)
  const A = useRef<THREE.InstancedMesh>(null), B = useRef<THREE.InstancedMesh>(null), K = useRef<THREE.InstancedMesh>(null), O = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), []), n = sog.length * OR * OR
  useEffect(() => { let a = 0, b = 0; for (const i of fr) { const [x, z] = fst(i); o.position.set(x, 0, z); o.scale.setScalar(1); o.rotation.set(0, 0, 0); o.updateMatrix(); if (bikar(i)) B.current!.setMatrixAt(b++, o.matrix); else A.current!.setMatrixAt(a++, o.matrix); o.position.set(x, bikar(i) ? -2.75 : -2.2, z + D * 0.36); o.scale.set(1, bikar(i) ? 0.75 : 1.25, 1); if (i >= FX) o.scale.setScalar(0); o.updateMatrix(); K.current!.setMatrixAt(i, o.matrix) } for (const r of [A, B, K]) r.current!.instanceMatrix.needsUpdate = true }, [])
  const rod = useRef(0)
  useFrame((_, dt) => {
    t.current += Math.min(dt, 0.05); const M = O.current; if (!M) return
    // Fremsta röðin hreyfist í hverjum ramma, hinar til skiptis.
    rod.current = (rod.current + 1) % 4; let q = 0
    for (const i of sog) { const [x, z] = fst(i), iz = Math.floor(i / FX); if (iz && iz !== rod.current) { q += OR * OR; continue }
      for (let a = 0; a < OR; a++) for (let b = 0; b < OR; b++, q++) { const u = ((a + 0.5) / OR - 0.5) * D * 0.86 + (b % 2 ? 0.02 : -0.02), w = ((b + 0.5) / OR - 0.5) * D * 0.86, v = mjuk(0, 0.6, vox.current * 1.6 - 0.6 * slembi(q, 1)), s = 0.09 * Math.sin(t.current * 1.7 + (x + u) * 1.4 + (z + w)); o.position.set(x + u, hvelf(u, w) - 0.03, z + w); o.rotation.set(s * 0.6, 0, s); o.scale.set(1, Math.max(0.001, v * (0.92 + 0.16 * slembi(q, 2))), 1); o.updateMatrix(); M.setMatrixAt(q, o.matrix) } }
    M.instanceMatrix.needsUpdate = true
  })
  const g = useMemo(() => { const g = new THREE.CapsuleGeometry(0.031, 0.5, 3, MJO ? 6 : 8); g.translate(0, 0.27, 0); return g }, [])
  return <group>
    <instancedMesh ref={A} args={[f, m, sog.length]} frustumCulled={false} raycast={() => null} /><instancedMesh ref={B} args={[f, mb, fr.length - sog.length]} frustumCulled={false} raycast={() => null} />
    <instancedMesh ref={K} args={[undefined, k, fr.length]} frustumCulled={false} raycast={() => null}><sphereGeometry args={[0.3, 26, 20]} /></instancedMesh>
    <instancedMesh ref={O} args={[g, mo, n]} frustumCulled={false} raycast={() => null} />
    <mesh position={[0, -3.75, -2]} material={bv} raycast={() => null}><boxGeometry args={[FX * D + 1.4, 1, 5.4]} /></mesh>
    <Agnir n={MJO ? 50 : 90} litur={LITIR.glu} ljos={0.8} r={0.055} f={(i, t, p) => { const u = (slembi(i) + t * 0.07) % 1; p.position.set((slembi(i, 1) - 0.5) * FX * D + 0.3 * Math.sin(t * 0.6 + i), THREE.MathUtils.lerp(3.4, 0.35, u), 0.5 - slembi(i, 2) * 4); p.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
    <Merki position={[-D, 0.85, 0.5]} hlid={-40} texti="Örtotur" flokkur="lina" /><Merki position={[0, -1, 0.7]} texti="Þarmafrumur" flokkur="daufur" />{!MJO && <Merki position={[(6 - 4) * D, -1.3, 0.7]} texti="Bikarfruma" flokkur="daufur" />}
  </group>
}
const T: Record<Stig, { h: string; x: string; b: string; tala: string }> = {
  slett: { h: 'Ef þarmurinn væri slétt rör', x: 'Maukið myndi renna fram hjá og lítið sem ekkert komast í blóðið. Veggurinn er í lögum: slímhúð, slímhúðarbeður, tvö vöðvalög og hála utan um.', b: 'Gu 753, 793', tala: '×1' },
  fell: { h: 'Fellingar', x: 'Slímhúðin leggst í hringlaga fellingar sem standa allt að 8 millimetra inn í holið. Þær þrefalda yfirborðið og eru stærstar í skeifugörn og ásgörn.', b: 'Gu 793', tala: '×3' },
  totur: { h: 'Þarmatotur', x: 'Milljónir tota, um millimetri á hæð, þekja fellingarnar. Yfirborðið tífaldast við þær og verður loðið viðkomu eins og flauel.', b: 'Gu 793, 794', tala: '×30' },
  ortotur: { h: 'Örtotur á hverri frumu', x: 'Hver þekjufruma ber allt að þúsund örtotur sem snúa inn í holið. Þræðir inni í þeim halda þeim á stöðugri hreyfingu.', b: 'Gu 794', tala: 'allt að ×1000' },
}
const HORN: Record<Stig, Horn> = {
  slett: { fra: [3.4, 4.2, MJO ? 18 : 16.5], a: [0, -0.2, 0] }, fell: { fra: [2.4, 3.8, MJO ? 16 : 15], a: [0, -0.2, 0] }, totur: { fra: [2.2, 2.2, MJO ? 5.6 : 5], a: [0.4, -0.35, -1.3] }, ortotur: { fra: [1.8, 3.4, MJO ? 13 : 11.5], a: [0, -0.8, -0.8] },
}
function Sena({ stig }: { stig: Stig }) {
  const i = STIG.indexOf(stig), fell = useMjukt(i > 0 ? 1 : 0, 1.6), vox = useMjukt(i > 1 ? 1 : 0, 1.3), or = useMjukt(i > 2 ? 1 : 0, 1.1)
  return i < 3 ? <group rotation={[0.35, 0, 0]}><Veggur fell={fell} /><Totur fell={fell} vox={vox} />
    {stig !== 'totur' && !MJO && <>{([['Slímhúð', R + 0.05, -4.2], ['Slímhúðarbeður', R + 0.21, -2.9], ['Hringvöðvi', R + 0.41, -1.6], ['Langvöðvi', R + 0.6, -0.3]] as [string, number, number][]).map(([t, y, x]) => <Merki key={t} position={[x, y, 0.02]} texti={t} flokkur="daufur" />)}</>}
    {stig === 'fell' && <Merki position={[FELL[6].x, -0.6, -1.4]} hlid={40} texti="Felling" flokkur="lina" />}{stig === 'totur' && <Merki position={[FELL[5].x, -0.25, -1.25]} hlid={40} texti="Þarmatotur" flokkur="lina" />}</group> : <Frumur vox={or} />
}
export default function Yfirbord({ ramma }: { ramma: Rammi }) {
  const [stig, setStig] = useState<Stig>(() => undirslod(STIG, 'slett')), t = T[stig]
  const blad = <><h2>{t.h}</h2><Takkar merki="Hve nálægt?" kostir={[['slett', 'Slétt'], ['fell', 'Fellingar'], ['totur', 'Totur'], ['ortotur', 'Örtotur']]} gildi={stig} velja={setStig} />
    <p className="talning" style={{ fontSize: 30, fontWeight: 700, margin: 0 }} aria-live="polite">{t.tala}</p><Mal>{t.x} <H b={t.b} /></Mal>
    {stig === 'ortotur' && <Mal className="smatt">Kennslubækur tala um 250 fermetra eða meira, á við tennisvöll. Nýrri útreikningar gefa mun minna, um 30 fermetra í smáþörmunum. <H b="Gu 794" r={['helander2014']} /></Mal>}</>
  return <Leiksvid {...ramma} lykill={stig} blad={blad}><Strigi horn={HORN[stig]} hlidrun={0.12} min={1.5} lysing="Innra borð smáþarmanna í vaxandi stækkun"><Suspense fallback={null}><Sena key={stig === 'ortotur' ? 'f' : 'r'} stig={stig} /></Suspense></Strigi></Leiksvid>
}
