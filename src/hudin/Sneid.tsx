import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { useLitir } from '../svid/litir'
import { Merki } from '../svid/Merki'
import { Nofn } from '../svid/Nofn'
import { useMjukt, useNet, useTimi, type P3 } from '../sjukdomar/Senur'
import { HLUTAR } from './gogn'

const lerp = THREE.MathUtils.lerp, C2 = new THREE.Color()
/** Yfirborð og neðri brún yfirhúðar. Sömu föll og í scripts/build-hud.py. */
const S = (x: number, z: number) => 0.035 * Math.cos(z * 5.2 + x * 0.6) + 0.03 * Math.sin(x * 1.7 + z)
const J = (x: number, z: number) => -0.74 + 0.27 * Math.cos((2 * Math.PI * (x - 0.2)) / 0.95) * Math.cos((2 * Math.PI * z) / 1.1)
const bunga = (x: number, z: number) => 0.62 * Math.exp(-((((x - 1.25) ** 2 + (z + 0.35) ** 2) / 1.7) ** 1.6))
/** Hæð frumu sem er komin u af leiðinni frá grunnlagi (0) og út (1). */
export function haed(x: number, u: number) {
  const s = S(x, 0), j = J(x, 0)
  if (u < 0.1) return lerp(j, j + 0.12, u / 0.1)
  if (u < 0.62) return lerp(j + 0.12, s - 0.29, (u - 0.1) / 0.52)
  if (u < 0.75) return lerp(s - 0.29, s - 0.19, (u - 0.62) / 0.13)
  return lerp(s - 0.19, s, (u - 0.75) / 0.25)
}
export type Skadi = 'enginn' | 'bruni1' | 'bruni2' | 'bruni3' | 'sar1' | 'sar2' | 'sar3' | 'sar4'
const RO = ['#e8607a', '#f0a0a0', '#d88ab8', '#f4e2b4'].map((x) => new THREE.Color(x))
const DUR = 15, SUL = 42
/** Lifandi yfirhúð: hver fruma verður til neðst, þokast upp, fletst út og flagnar af. */
function Frumurnar({ birta, melanin, hetja, hradi, skadi }: { birta: () => number; melanin: () => number; hetja?: number; hradi: number; skadi: Skadi }) {
  const g = useMemo(() => new RoundedBoxGeometry(1, 1, 0.55, 3, 0.24), []), timi = useRef(0), h = useMjukt(hetja ?? -1, 2.2), HX = 0.68, bu = useMjukt(skadi === 'bruni2' ? 1 : 0, 2)
  const fela = (x: number) => (Math.abs(x + 1.22) < 0.24 && skadi !== 'bruni2') || (['sar2', 'sar3', 'sar4', 'bruni3'].includes(skadi) && Math.abs(x - 1.25) < 1.45)
  const st = (i: number) => { const s = Math.floor(i / DUR), r = i % DUR, x = ((s + 0.5) / SUL - 0.5) * 6.72 + (r % 2 ? 0.045 : -0.035) * (r > 0 ? 1 : 0), u = r === 0 ? 0.05 : ((((r - 1) + timi.current + slembi(s) * 0.8) % (DUR - 1)) / (DUR - 1)) * 0.92 + 0.1; return { x, u } }
  useFrame((_, dt) => { timi.current += Math.min(dt, 0.05) * hradi })
  const setja = (o: THREE.Object3D, x: number, u: number, k = 1) => {
    const y = haed(x, Math.min(1, u)), du = u < 0.1 ? 0.05 : 0.034, hh = Math.max(0.02, haed(x, Math.min(1, u + du)) - haed(x, Math.max(0, u - du))), ut = Math.max(0, u - 1)
    o.position.set(x, y + ut * 6 + bu.current * bunga(x, 0), 0.02 + ut * 4); o.scale.set((0.15 + 0.04 * mjuk(0.5, 0.9, u)) * k, hh * 0.96 * k, 0.12 * k); if (ut > 0) { o.rotation.set(ut * 20, 0, ut * 12); o.scale.multiplyScalar(Math.max(0, 1 - ut * 28)) }
  }
  return <>
    <Agnir n={DUR * SUL} litur="#fff" lita={(i, c) => { const { x, u } = st(i); if (u < 0.1) c.copy(RO[0]); else if (u < 0.6) c.copy(RO[0]).lerp(RO[1], mjuk(0.08, 0.35, u)); else if (u < 0.75) c.copy(RO[2]); else c.copy(RO[3]); c.lerp(C2.set('#6a3a22'), melanin() * (0.75 - 0.35 * mjuk(0, 0.7, u)) * (0.8 + 0.4 * slembi(i))); if (skadi === 'bruni1') c.lerp(C2.set('#e01c28'), 0.5 * Math.exp(-(((x - 1.25) / 1.7) ** 4))); c.multiplyScalar(birta() * (0.88 + 0.2 * slembi(i, 3))) }} f={(i, _t, o) => { const { x, u } = st(i); if (fela(x)) return false; setja(o, x, u) }}><primitive object={g} attach="geometry" /></Agnir>
    <Agnir n={DUR * SUL} litur="#6a2a68" lita={(i, c) => { c.set('#6a2a68').multiplyScalar(birta()); void i }} f={(i, _t, o) => { const { x, u } = st(i); if (fela(x) || u > 0.66) return false; setja(o, x, u); o.position.z += 0.05; const k = 0.034 * (1 - 0.5 * mjuk(0.3, 0.62, u)) * (1 - mjuk(0.6, 0.66, u)); o.scale.set(k * 1.15, k * (1 - 0.35 * mjuk(0.3, 0.6, u)), k * 0.7) }}><sphereGeometry args={[1, 12, 9]} /></Agnir>
    <Agnir n={DUR * SUL * 2} litur="#3a1a10" f={(i, _t, o) => { const j = i >> 1, { x, u } = st(j); if (fela(x) || u > 0.75 || slembi(i, 4) > melanin() * 1.25) return false; setja(o, x, u); o.position.x += (slembi(i, 5) - 0.5) * 0.1; o.position.y += 0.035 * (1 - u); o.position.z += 0.075; o.scale.setScalar(0.011 + 0.006 * slembi(i, 6)) }}><sphereGeometry args={[1, 8, 6]} /></Agnir>
    {hetja !== undefined && <Agnir n={1} litur="#ffd23a" ljos={0.9} f={(_i, t, o) => { const u = Math.max(0.05, h.current), ut = Math.max(0, u - 1) * 40; setja(o, HX, Math.min(1, u), 1.25); o.position.z = 0.08 + ut * 0.3; o.position.y += ut * (0.18 + 0.04 * Math.sin(t * 2)); o.rotation.z = ut * 0.5 * Math.sin(t); o.scale.z = 0.16; o.scale.y = Math.max(0.035, o.scale.y) }}><primitive object={g} attach="geometry" /></Agnir>}
  </>
}
export interface Syn { skadi?: Skadi; hiti?: -1 | 0 | 1; sol?: number; hetja?: number; hradi?: number; aexli?: 'grunn' | 'flogu' | 'sortu' | null; fruma?: string | null; gaesahud?: boolean; /** Roði án svita. */ thurr?: boolean }
const SVEIP = { bruni1: [1.7, 1.05, '#ff2a38', 0.55], bruni2: [1.75, 2.3, '#ff2a3a', 0.6], bruni3: [1.75, 5.9, '#2a1712', 0.94], sar1: [1.6, 2.6, '#c81e4a', 0.62], sar2: [1.9, 2.4, '#d01a3c', 0.62], sar3: [1.95, 3.7, '#a01432', 0.62], sar4: [2.1, 5.6, '#7a1424', 0.7] } as const
/** Húðin í sneið. valid lýsir einn hluta upp. */
export function Sneid({ valid = null, nofn = [], onVelja, syn = {}, sveima, merki }: { valid?: string | null; nofn?: string[]; onVelja?: (id: string) => void; syn?: Syn; sveima?: boolean; merki?: { p: P3; t: string; h?: number }[] }) {
  const g = useNet('hud'), { skadi = 'enginn', hiti = 0, sol = 0, hetja, hradi = 0.12, aexli = null, fruma = null, gaesahud, thurr } = syn
  const yf = ['yfirhud'], naer = hetja !== undefined || !!fruma
  const e = useLitir({
    hornlag: { id: yf, a: '#f0d2a8', b: '#d09a70', tid: 3, hryf: 0.02, gljai: 0.25 }, kornalag: { id: yf, a: '#c884b0', b: '#8c4a80', tid: 6, hryf: 0.02 }, thyrnalag: { id: yf, a: '#ea9a98', b: '#c0606c', tid: 3, hryf: 0.02, blodrur: 0.5, btid: 9 }, grunnlag: { id: yf, a: '#d85070', b: '#902a50', tid: 6, hryf: 0.02, blodrur: 0.5, btid: 10 },
    nabbalag: { id: ['nabbalag'], a: '#f2b4a4', b: '#d4807c', tid: 2.4, hryf: 0.03, gljai: 0.35 }, netlag: { id: ['netlag'], a: '#e89888', b: '#bc5c5c', tid: 1.5, hryf: 0.06, gljai: 0.3 }, fita: { id: ['hudbedur'], a: '#f8d470', b: '#dc9c3a', tid: 2.6, hryf: 0.02, gljai: 0.75 }, skil: { id: ['hudbedur'], a: '#c87a58', b: '#8c4a3c', tid: 3, hryf: 0.02 }, vodvi: { id: ['vodvi'], a: '#c03c40', b: '#7a1c28', tid: 2, hryf: 0.03, gljai: 0.6 },
    har: { id: ['har'], a: '#7a4a30', b: '#3a2018', tid: 10, hryf: 0.01 }, sekkur: { id: ['harsekkur', 'har'], a: '#f0b8a0', b: '#b86a68', tid: 4, hryf: 0.015, tvihlida: true }, nabbi: { id: ['har'], a: '#f05a6a', b: '#a02438', tid: 6, hryf: 0.02 }, fitu: { id: ['fitukirtill'], a: '#e2c46c', b: '#b8842e', tid: 5, hryf: 0.02, blodrur: 0.6, btid: 6, gljai: 0.8 }, reisir: { id: ['harreisir'], a: '#d0504a', b: '#8a2430', tid: 6, hryf: 0.02 },
    sviti: { id: ['svitakirtill'], a: '#8cc8f0', b: '#4a86c0', tid: 6, hryf: 0.01, gljai: 0.8 }, apo: { id: ['apokrin'], a: '#b8a0ec', b: '#7452b8', tid: 6, hryf: 0.01, gljai: 0.8 }, nemi: { id: ['snertinemi'], a: '#ffe06a', b: '#d08a2a', tid: 9, hryf: 0.01 }, pacini: { id: ['thrystinemi'], a: '#fff2b4', b: '#d8a858', tid: 6, hryf: 0.006, tvihlida: true }, taug: { id: ['taug', 'snertinemi', 'thrystinemi'], a: '#ffe25a', b: '#e0a82a', tid: 6, hryf: 0.006 },
    rautt: { id: ['aedar'], a: '#f0303c', b: '#a81424', tid: 4, hryf: 0.004, gljai: 0.8 }, blatt: { id: ['aedar'], a: '#4a7cf0', b: '#2440a0', tid: 4, hryf: 0.004, gljai: 0.8 }, grunnA: { id: ['aexli'], a: '#e8a0c0', b: '#a03a70', tid: 3, hryf: 0.03 }, floguA: { id: ['aexli'], a: '#f0c0a0', b: '#c04a4a', tid: 3, hryf: 0.03 }, sortuA: { id: ['aexli'], a: '#4a2438', b: '#140810', tid: 2, hryf: 0.03 }, sortu: { id: ['sortu'], a: '#8a4a24', b: '#4a2010', tid: 4, hryf: 0.02 }, langer: { id: ['langer'], a: '#4ad0c0', b: '#1a7a78', tid: 4, hryf: 0.02 }, snerti: { id: ['snerti'], a: '#ffd84a', b: '#e08a2a', tid: 4, hryf: 0.02 },
  }, (id) => (fruma ? (id.includes(fruma) ? 1.15 : fruma === 'keratin' && id === yf ? 1 : 0.45) : aexli ? (id.includes('aexli') ? 1.2 : 0.62) : !valid ? 1 : id.includes(valid) ? 1.14 : 0.34))
  const vs = useMjukt(skadi === 'enginn' ? 0 : 1, 1.6), roda = useMjukt(hiti, 1.6), mel = useMjukt(sol, 0.5), ris = useMjukt(hiti < 0 || gaesahud ? 1 : 0, 3), hopur = useRef<THREE.Group>(null), reisir = useRef<THREE.Mesh>(null)
  const S1 = skadi === 'enginn' ? null : SVEIP[skadi], litad = [e.hornlag, e.kornalag, e.thyrnalag, e.grunnlag, e.nabbalag, e.netlag, e.fita, e.skil, e.vodvi], br = useMemo(() => ({ c: new THREE.Color('#ff9a90') }), [])
  useFrame(() => {
    for (const m of litad) { const u = m.userData.u; u.vS.value.set(1.25, 0.25, -0.35); if (S1) { u.vSr.value.set(S1[0], S1[1], S1[0]); (u.vSl.value as THREE.Color).set(S1[2]); u.vSk.value = vs.current * S1[3] } else u.vSk.value = Math.min(u.vSk.value, vs.current) }
    if (!S1 && hiti !== undefined) for (const m of [e.nabbalag, e.hornlag, e.thyrnalag]) { const u = m.userData.u, r = roda.current; if (Math.abs(r) > 0.02) { u.vS.value.set(0, -0.5, -1.5); u.vSr.value.set(30, 30, 30); (u.vSl.value as THREE.Color).set(r > 0 ? '#f0404a' : '#b8c4e0'); u.vSk.value = Math.abs(r) * 0.42 } }
    if (hopur.current) hopur.current.rotation.z = ris.current * 0.42; if (reisir.current) { reisir.current.scale.set(1 - 0.13 * ris.current, 1 - 0.1 * ris.current, 1 + 0.5 * ris.current); reisir.current.position.set(0.02 * ris.current, -0.12 * ris.current, 0) } void br
  })
  // æðarnar víkka og þrengjast: hver punktur færist eftir þverli sínum
  const AE = useMemo(() => (['slagaed', 'blaaed', 'haraed_a', 'haraed_b'] as const).map((n) => { const k = g[n].clone(); return { k, p: (g[n].attributes.position.array as Float32Array).slice(), n: g[n].attributes.normal.array as Float32Array } }), [g]), sid = useRef(9)
  useFrame(() => { const r = roda.current; if (Math.abs(r - sid.current) < 0.004) return; sid.current = r; const d = r > 0 ? r * 0.055 : r * 0.032; AE.forEach(({ k, p, n }, i) => { const a = k.attributes.position.array as Float32Array, q = i > 1 ? 0.55 : 1; for (let j = 0; j < a.length; j++) a[j] = p[j] + n[j] * d * q; k.attributes.position.needsUpdate = true }) })
  const [yfir, setYfir] = useState<string | null>(null), sm = (id: string) => onVelja && { onClick: (ev: ThreeEvent<MouseEvent>) => { if (ev.delta > 5) return; ev.stopPropagation(); onVelja(id) }, onPointerOver: (ev: ThreeEvent<PointerEvent>) => { ev.stopPropagation(); document.body.style.cursor = 'pointer'; setYfir(id) }, onPointerOut: () => { document.body.style.cursor = ''; setYfir((x) => (x === id ? null : x)) } }
  useEffect(() => () => { document.body.style.cursor = '' }, [])
  const M = (n: string, m: THREE.Material, id: string, k?: string) => <mesh key={k ?? n} geometry={g[n]} material={m} {...sm(id)} />
  const gat = ['sar2', 'sar3', 'sar4', 'bruni3'].includes(skadi), ey = gat ? '_gat' : skadi === 'bruni2' ? '_blodra' : '', dj = skadi === 'sar3' || skadi === 'sar4', n1 = dj ? '_2' : skadi === 'sar2' || skadi === 'bruni3' ? '_1' : '', n4 = skadi === 'sar4' ? '_3' : ''
  const BS = useMemo(() => [[-2.9, 0], [-0.6, 0], [2.35, 0], [0.42, 0], [3.1, 0]].map(([x]) => x), [])
  return (
    <group>
      {['hornlag', 'kornalag', 'thyrnalag', 'grunnlag'].map((n) => M(n + ey, e[n as 'hornlag'], 'yfirhud', n))}
      {M('nabbalag' + n1, e.nabbalag, 'nabbalag', 'nabb')}{M(dj ? 'netlag_2' : 'netlag', e.netlag, 'netlag', 'net')}{M(n4 ? 'fita_3' : dj ? 'fita_2' : 'fita', e.fita, 'hudbedur', 'fit')}{M('skilveggir' + n4, e.skil, 'hudbedur', 'ski')}{M('vodvi' + n4, e.vodvi, 'vodvi', 'vod')}
      {skadi === 'bruni2' && <mesh geometry={g.blodruvokvi} renderOrder={3}><meshPhysicalMaterial color="#ffcf80" transparent opacity={0.72} roughness={0.12} clearcoat={1} depthWrite={false} /></mesh>}
      {M('harsekkur', e.sekkur, 'harsekkur')}{M('harrot', e.har, 'har')}{M('harnabbi', e.nabbi, 'har')}{M('fitukirtill', e.fitu, 'fitukirtill')}<mesh ref={reisir} geometry={g.harreisir} material={e.reisir} {...sm('harreisir')} />
      <group position={[-1.22, 0, 0]} ref={hopur}><mesh position={[1.22, 0, 0]} geometry={g.harleggur} material={e.har} {...sm('har')} /></group>
      {[[-2.75, -1.7, 0.9], [0.35, -2.2, 1.1], [2.5, -1.6, 0.85], [-0.6, -2.6, 0.95]].filter(([x, z]) => !gat || Math.hypot(x - 1.25, z + 0.35) > 1.6).map(([x, z, s], i) => <Aukahar key={i} p={[x, S(x, z) + (skadi === 'bruni2' ? bunga(x, z) : 0), z]} s={s} g={g.harleggur} m={e.har} ris={ris} />)}
      {!gat && M('svitakirtill', e.sviti, 'svitakirtill')}{M('apokrin', e.apo, 'apokrin')}{!gat && M('snertinemi', e.nemi, 'snertinemi')}{!n4 && M('thrystinemi', e.pacini, 'thrystinemi')}{skadi !== 'bruni3' && !dj && M('taugar', e.taug, 'taug')}
      {!dj && AE.map(({ k }, i) => <mesh key={i} geometry={k} material={i % 2 ? e.blatt : e.rautt} {...sm('aedar')} />)}
      <Frumurnar birta={() => (fruma ? (fruma === 'keratin' ? 1.1 : 0.62) : aexli ? 0.75 : !valid || valid === 'yfirhud' ? 1 : 0.36)} melanin={() => mel.current * 0.85} hetja={hetja} hradi={hradi} skadi={skadi} />
      {(naer || sol > 0 || valid === 'yfirhud') && <>
        {BS.map((x, i) => <mesh key={i} geometry={g.sortufruma} material={e.sortu} position={[x, J(x, 0) + 0.02, 0.1]} scale={0.17} />)}
        {[-1.9, 0.12, 2.75].map((x, i) => <mesh key={i} geometry={g.langerhans} material={e.langer} position={[x, haed(x, 0.4), 0.1]} scale={0.15} rotation={[0, 0, i]} />)}
        {[0.2 + 0.95 * 0.5 - 0.1, -2.1].map((x, i) => <mesh key={i} material={e.snerti} position={[x, J(x, 0) + 0.06, 0.1]} scale={[0.09, 0.06, 0.05]}><sphereGeometry args={[1, 20, 14]} /></mesh>)}
      </>}
      {aexli && <Aexlid g={g[`aexli_${aexli}`]} m={aexli === 'grunn' ? e.grunnA : aexli === 'flogu' ? e.floguA : e.sortuA} teg={aexli} />}
      {hiti !== 0 && <Hiti hiti={hiti} roda={roda} thurr={thurr} />}{sol > 0 && <Geislar mel={mel} />}
      {nofn.length > 2 ? <Nofn listi={nofn.map((id) => { const x = HLUTAR.find((y) => y.id === id)!; return { id, p: x.p, texti: x.n } })} onSmell={onVelja} bil={31} jadar={24} /> : nofn.map((id) => { const x = HLUTAR.find((y) => y.id === id)!; return <Merki key={id} position={x.p} hlid={50} texti={x.n} flokkur="lina fremst" /> })}
      {sveima && yfir && !nofn.length && <Merki key={yfir} position={HLUTAR.find((y) => y.id === yfir)!.p} hlid={50} texti={HLUTAR.find((y) => y.id === yfir)!.n} flokkur="lina fremst" />}
      {merki?.map((m) => <Merki key={m.t} position={m.p} hlid={m.h ?? 50} texti={m.t} flokkur="lina" />)}
    </group>
  )
}
function Aukahar({ p, s, g, m, ris }: { p: P3; s: number; g: THREE.BufferGeometry; m: THREE.Material; ris: { current: number } }) { const r = useRef<THREE.Group>(null); useFrame(() => { if (r.current) r.current.rotation.z = ris.current * 0.42 }); return <group position={p} ref={r} scale={s}><mesh geometry={g} material={m} position={[1.22, -0.04, 0]} raycast={() => null} /></group> }
/** Sviti og varmi í hita, varmi geymdur í kulda. */
function Hiti({ hiti, roda, thurr }: { hiti: number; roda: { current: number }; thurr?: boolean }) {
  return <>
    {hiti > 0 && !thurr && <Agnir n={60} litur="#8fdcff" ljos={0.45} f={(i, t, o) => { const u = (t * 0.16 + i / 60) % 1; if (roda.current < 0.3) return false; if (u < 0.42) { const k = u / 0.42, y = lerp(-3.1, 0.05, k); o.position.set(1.68 + 0.06 * Math.sin(y * 9), y, 0.2); o.scale.setScalar(0.7) } else { const k = (u - 0.42) / 0.58, a = i * 2.4; o.position.set(1.62 + Math.cos(a) * k * 2.4 - k * 1.2, 0.09 + k * k * 2.4, 0.05 + Math.sin(a) * k * 1.2 - k * 0.8); o.scale.setScalar((1.15 - k) * Math.min(1, k * 8 + 0.6)) } }}><sphereGeometry args={[0.07, 12, 9]} /></Agnir>}
    <Agnir n={70} litur={hiti > 0 ? '#ff7a3a' : '#ff9a5a'} ljos={0.9} gegn={0.75} f={(i, t, o) => { const u = (slembi(i) + t * (hiti > 0 ? 0.2 : 0.1)) % 1, x = (slembi(i, 1) - 0.5) * 6.4; if (hiti < 0 && i > 18) return false; o.position.set(x, lerp(-1.5, hiti > 0 ? 2.2 : -0.5, u), 0.2 - slembi(i, 2) * 1.6 * u); o.scale.set(0.6, 1.6, 0.6).multiplyScalar(Math.min(1, u * 6, (1 - u) * 4)) }}><sphereGeometry args={[0.045, 10, 8]} /></Agnir>
    <Agnir n={90} litur="#ff2a34" f={(i, t, o) => { const v = 0.5 + 0.42 * roda.current, u = (slembi(i) + t * 0.12 * v) % 1; if (slembi(i, 3) > 0.35 + 0.65 * Math.max(0, roda.current) && hiti > 0) return false; if (hiti < 0 && i > 14) return false; o.position.set(-3.3 + 6.6 * u, -1.61 + 0.03 * Math.sin(u * 9), 0.17 + 0.02 * Math.sin(i)); o.scale.set(1, 0.6, 1) }}><sphereGeometry args={[0.045, 10, 8]} /></Agnir>
  </>
}
/** UV-geislar sem stoppa í melaníninu eftir því sem það eykst. */
function Geislar({ mel }: { mel: { current: number } }) {
  return <Agnir n={34} litur="#b48aff" ljos={2.2} f={(i, t, o) => { const u = (slembi(i) + t * 0.55) % 1, djupt = slembi(i, 4) > mel.current * 0.8, x = (slembi(i, 1) - 0.5) * 6.2, y1 = djupt ? (i % 3 ? -1.3 : -0.5) : -0.15; o.position.set(x + (1 - u) * 1.3, lerp(3.6, y1, u), 0.3 + slembi(i, 2) * 0.3); o.rotation.z = -0.27; o.scale.set(1, Math.min(1, (1 - u) * 5), 1) }}><capsuleGeometry args={[0.028, 0.6, 5, 9]} /></Agnir>
}
function Aexlid({ g, m, teg }: { g: THREE.BufferGeometry; m: THREE.Material; teg: 'grunn' | 'flogu' | 'sortu' }) {
  const r = useRef<THREE.Mesh>(null), t = useTimi(teg); useFrame(({ clock }) => { r.current?.scale.setScalar((0.25 + 0.75 * mjuk(0, 4.5, t.current)) * (teg === 'sortu' ? 1.25 : teg === 'flogu' ? 0.95 : 0.85) * (1 + 0.015 * Math.sin(clock.elapsedTime * 2))) })
  return <><mesh ref={r} geometry={g} material={m} position={[0.62, teg === 'grunn' ? -0.75 : teg === 'flogu' ? -0.3 : -0.62, 0.12]} />{teg === 'sortu' && <Agnir n={22} litur="#4a2030" ljos={0.15} f={(i, T, o) => { const u = (T * 0.1 + slembi(i)) % 1; if (t.current < 3.5) return false; if (u < 0.35) o.position.set(0.7 + (slembi(i, 1) - 0.5) * 0.7, lerp(-1.4, -1.62, u / 0.35), 0.24); else o.position.set(lerp(0.7, 3.4, (u - 0.35) / 0.65), -1.64 + 0.03 * Math.sin(i + T), 0.2); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }}><icosahedronGeometry args={[0.065, 1]} /></Agnir>}</>
}

/* ---------- 9-reglan ---------- */
export const SVAEDI: Record<string, [string, number, number]> = { hofud_f: ['Höfuð og háls að framan', 4.5, 9], hofud_a: ['Höfuð og háls að aftan', 4.5, 9], hond_hf: ['Hægri handleggur að framan', 4.5, 4.5], hond_ha: ['Hægri handleggur að aftan', 4.5, 4.5], hond_vf: ['Vinstri handleggur að framan', 4.5, 4.5], hond_va: ['Vinstri handleggur að aftan', 4.5, 4.5], bol_f: ['Bolur að framan', 18, 18], bol_a: ['Bolur að aftan', 18, 18], fot_hf: ['Hægri fótleggur að framan', 9, 7], fot_ha: ['Hægri fótleggur að aftan', 9, 7], fot_vf: ['Vinstri fótleggur að framan', 9, 7], fot_va: ['Vinstri fótleggur að aftan', 9, 7], nari: ['Kynfæri og spöng', 1, 0] }
const SV = Object.keys(SVAEDI)
const hvar = (x: number, y: number, nz: number) => { const f = nz >= 0 ? 'f' : 'a', h = x < 0 ? 'h' : 'v', a = Math.abs(x); if (y > 5.6) return `hofud_${f}`; if (a > (y > 3 ? 1.72 : y > 1.5 ? 1.6 : 1.9)) return `hond_${h}${f}`; if (y < -1.15 + a * 0.55) return a < 0.42 && y > -1.95 ? 'nari' : `fot_${h}${f}`; return `bol_${f}` }
export function Reglan({ brunnid, onSmella, aftan }: { brunnid: string[]; onSmella: (id: string) => void; aftan: boolean }) {
  const g = useNet('likami').hud, r = useRef<THREE.Group>(null), sn = useMjukt(aftan ? Math.PI : 0, 2.4), ref = useRef(brunnid); ref.current = brunnid
  const { geo, flokk } = useMemo(() => { const k = g.clone(), p = k.attributes.position, n = k.attributes.normal, f = new Uint8Array(p.count); for (let i = 0; i < p.count; i++) f[i] = SV.indexOf(hvar(p.getX(i), p.getY(i), n.getZ(i))); k.setAttribute('color', new THREE.BufferAttribute(new Float32Array(p.count * 3), 3)); return { geo: k, flokk: f } }, [g]), st = useMemo(() => new Float32Array(SV.length), []), c = useMemo(() => ({ a: new THREE.Color('#d8a088'), b: new THREE.Color('#e0202c'), o: new THREE.Color() }), [])
  useFrame((_, dt) => { let br = false; SV.forEach((s, i) => { const m = ref.current.includes(s) ? 1 : 0, d = m - st[i]; if (Math.abs(d) > 0.002) { st[i] += d * Math.min(1, dt * 6); br = true } }); const a = geo.attributes.color.array as Float32Array; if (br || a[0] === 0) { for (let i = 0; i < flokk.length; i++) { c.o.copy(c.a).lerp(c.b, st[flokk[i]]).toArray(a, i * 3) } geo.attributes.color.needsUpdate = true } if (r.current) r.current.rotation.y = sn.current })
  return <group ref={r}><mesh geometry={geo} onClick={(e) => { if (e.delta > 5) return; const p = e.face!; r.current!.worldToLocal(e.point); onSmella(hvar(e.point.x, e.point.y, p.normal.z)) }} onPointerOver={() => { document.body.style.cursor = 'pointer' }} onPointerOut={() => { document.body.style.cursor = '' }}><meshPhysicalMaterial vertexColors roughness={0.5} clearcoat={0.25} envMapIntensity={0.4} /></mesh></group>
}
/* ---------- ABCDE ---------- */
export type Stafur = 'A' | 'B' | 'C' | 'D' | 'E'
/** Venjulegur blettur við hlið sortuæxlis, séð ofan á húðina. */
export function Blettir({ s }: { s: Stafur }) {
  const g = useNet('hud'), e = useLitir({ hud: { id: ['h'], a: '#e8b498', b: '#d8947c', tid: 1.4, hryf: 0.05, gljai: 0.2 }, godur: { id: ['g'], a: '#8a5030', b: '#6a3820', tid: 2, hryf: 0.03 }, vondur: { id: ['v'], a: '#a0623a', b: '#1a0a10', tid: 1.9, hryf: 0.05 } }, () => 1), v = useRef<THREE.Group>(null), h = useMjukt(s === 'E' ? 1 : 0, 1.2), har = useMemo(() => Array.from({ length: 26 }, (_, i) => [(slembi(i, 1) - 0.5) * 11, (slembi(i, 2) - 0.5) * 6.4, 0.6 + 0.4 * slembi(i, 3)]), [])
  useEffect(() => { const u = e.vondur.userData.u; u.vS.value.set(0.7, 0.1, 0.5); u.vSr.value.set(0.8, 1, 0.8); u.vSl.value.set('#a82a34'); u.vSk.value = 0.85 }, [e])
  useFrame(({ clock }) => { v.current?.scale.setScalar(lerp(1, 0.55 + 0.6 * mjuk(0, 1, (Math.sin(clock.elapsedTime * 0.9 - 1.5) + 1) / 2), h.current)) })
  const L = (x: number, y: number, w: number, k: number, rot = 0, c = '#ffffff') => <mesh position={[x, y, 0.62]} rotation={[0, 0, rot]}><boxGeometry args={[w, k, 0.02]} /><meshBasicMaterial color={c} transparent opacity={0.85} depthTest={false} /></mesh>
  const hring = (x: number, R: (w: number) => number) => <Agnir n={90} litur="#fff" ljos={0.9} r={0.035} f={(i, t, o) => { const w = (i / 90) * Math.PI * 2; o.position.set(x + Math.cos(w) * R(w), Math.sin(w) * R(w), 0.35); o.scale.setScalar(0.7 + 0.3 * Math.sin(t * 4 - i * 0.3)) }} />
  return <group position={[0.7, 0.2, 0]}>
    <mesh position={[0, 0, -0.25]} material={e.hud} raycast={() => null}><boxGeometry args={[26, 16, 0.5, 1, 1, 1]} /></mesh>
    {har.map(([x, y, k], i) => <mesh key={i} position={[x, y, 0]} rotation={[0.9, 0, -0.5 - k]}><cylinderGeometry args={[0.006, 0.016, 1.1 * k, 6]} /><meshStandardMaterial color="#6a4028" /></mesh>)}
    <group position={[-2.3, 0, 0]}><mesh geometry={g.blettur} material={e.godur} rotation={[Math.PI / 2, 0, 0]} scale={0.72} /></group>
    <group position={[2.3, 0, 0]} ref={v}><mesh geometry={g.sortuaexli} material={e.vondur} rotation={[Math.PI / 2, 0, 0]} scale={0.95} /></group>
    {s === 'A' && <>{L(-2.3, 0, 0.03, 2.4)}{L(2.3, 0, 0.03, 4, 0.2)}</>}
    {s === 'B' && <>{hring(-2.3, () => 0.8)}{hring(2.3, (w) => 0.95 * (1.4 + 0.3 * Math.sin(-w * 2 + 0.7) + 0.2 * Math.sin(-w * 3 + 2) + 0.13 * Math.sin(-w * 7) + 0.07 * Math.sin(-w * 13 + 1)))}</>}
    {s === 'D' && <>{L(-2.3, -1.15, 1.44, 0.05)}{L(-3.02, -1.15, 0.05, 0.3)}{L(-1.58, -1.15, 0.05, 0.3)}{L(2.3, -1.95, 3, 0.05)}{L(0.8, -1.95, 0.05, 0.3)}{L(3.8, -1.95, 0.05, 0.3)}</>}
    <Merki position={[-2.3, 1.55, 0.3]} texti="Venjulegur blettur" flokkur="" /><Merki position={[2.3, 2.35, 0.3]} texti="Sortuæxli" flokkur="fremst" />
    {s === 'D' && <><Merki position={[-2.3, -1.6, 0.3]} texti="Yfirleitt undir 6 mm" flokkur="daufur" /><Merki position={[2.3, -2.4, 0.3]} texti="Oftast yfir 6 mm" flokkur="daufur" /></>}
  </group>
}
