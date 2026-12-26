import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useLikanskra } from '../svid/net'
import { mjuk } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Flottalikami, hvild, LIDFYLKI, type Likamsastand } from './Flottalikami'
import { Hundur, type Hundur as HundGogn } from './Flottahundur'
import { blanda, situr, stokk } from './flotthund'
import { GOLF, TOM, type Stada } from './flottahlaup'
import { HEILASTOFN, HJARTA, MAENA_S, MID, type SEFTAUGAR } from './sefleidir'
import { Seflikami, type Sefastand } from './Seflikami'
import { BORD, Sefstofa, type Stofa } from './Sefstofa'
import { BOD_T, NOG, nyr, SKIPTI, skref, stod, type Leikur, type Stod } from './sefhermun'

export type Syn = 'vitt' | 'fall' | 'lok' | Stod
/** Allt sem breytist í leiknum. Senan og stjórntækin lesa þetta í hverjum ramma án þess að React teikni aftur. */
export interface Sef { s: Leikur; fasi: 'byrjun' | 'spil' | 'lok'; t: number; L: Likamsastand; bod: { q: keyof typeof SEFTAUGAR; t: number }[]; skjar: Partial<Record<'hjarta' | 'stofn' | 'maena' | 'mid', [number, number]>> }
export const nyrSef = (): Sef => ({ s: nyr(), fasi: 'byrjun', t: 0, L: hvild(TOM()), bod: [], skjar: {} })
const ROLEGT = matchMedia('(prefers-reduced-motion: reduce)').matches
const kl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x)), nalg = (a: number, b: number, dt: number, T: number) => a + (b - a) * (1 - Math.exp(-dt / T))

/** Hve mikið sést af hverju líffæri á hverri stöð, svo það sem unnið er við hverfi ekki á bak við hin. */
const GEGN: Partial<Record<Syn, Record<string, number>>> = {
  munnur: { lunga: 0.6, berkjur: 0.5 }, velinda: { lunga: 0.3, berkjur: 0.1, hjarta: 0.45, lifur: 0.5, aedar: 0.45 }, loka: { lunga: 0.2, berkjur: 0.05, hjarta: 0.25, lifur: 0.14, aedar: 0.25, vodvar: 0.5 }, magi: { lunga: 0.4, berkjur: 0.2, ristill: 0.4, lifur: 0.14, hjarta: 0.6, aedar: 0.25, vodvar: 0.5 },
  skeifa: { lunga: 0.3, berkjur: 0.15, lifur: 0.07, magi: 0.12, ristill: 0.05, smatharmar: 0.12, nyru: 0.3, aedar: 0.1, vodvar: 0.5 }, tharmar: { ristill: 0.35, lifur: 0.5, magi: 0.4, aedar: 0.35, vodvar: 0.6, buxur: 0.12 }, bladra: { smatharmar: 0.08, ristill: 0.08, lifur: 0.5, aedar: 0.1, vodvar: 0.22, hud: 0.6, buxur: 0.12 },
}
/** Bætir gegnsæi við litara líkamans svo hægt sé að dempa æðar, lungu og húð. */
const dempa = (m: THREE.ShaderMaterial) => { if (m.uniforms.uGegn) return m; m.uniforms.uGegn = { value: 1 }; m.fragmentShader = `uniform float uGegn;${m.fragmentShader.replace('#include <tonemapping_fragment>', 'gl_FragColor.a*=uGegn;\n#include <tonemapping_fragment>')}`; m.needsUpdate = true; return m }
/** Sest á stól: lærin lárétt, hendur á lærum. */
function sest(S: Stada, tm: number, oroi: number, and: number) {
  S.rot = [0, 0, 0]; S.kvi = [3 + 1.2 * and, 0, 0]; S.brj = [2 + 1.5 * and, 0, 0]; S.hof = [2 - and, 5 * Math.sin(tm * 0.5), 1.5 * Math.sin(tm * 0.37)]; S.upp = 0; S.dz = 0
  for (const h of [0, 1] as const) { const b = oroi * Math.max(0, Math.sin(tm * 19 + h * Math.PI)); S.f[h] = { mx: 88 + 3 * b, mz: 9, hne: 91 + 6 * b, okl: 16 * b, ta: 0 }; S.a[h] = { x: -26, z: 9, oln: 48, inn: 22 } }
}
const lin = (S: Stada, i: 0 | 1, x: number, z: number, oln: number, inn: number, k: number) => { const A = S.a[i]; A.x += (x - A.x) * k; A.z += (z - A.z) * k; A.oln += (oln - A.oln) * k; A.inn += (inn - A.inn) * k }
/** Hundurinn læðist nær í áföngum og sest á milli, alveg sakleysislegur. */
const LEID0 = new THREE.Vector2(-13.4, -11.5), ATT = new THREE.Vector2(0.52, 0.854), LEID1 = new THREE.Vector2(BORD[0], BORD[2]).addScaledVector(ATT, -6.5), RY = Math.atan2(ATT.x, ATT.y)

export function Sefsvid({ G, onLok, onSyn }: { G: Sef; onLok: () => void; onSyn: (s: Syn) => void }) {
  const v = useRef({ tt: 0, bad: 0, inn: 0, fall: 0, hu: 0, huk: 0, sidh: 0, syn: '' as Syn | '', bodad: false, matur: 1, upp: 0, puls: 165, sal: 0, tif: 0 }), inni = useRef<THREE.Group>(null), hun = useRef<THREE.Group>(null), voff = useRef<THREE.Group>(null), gaf = useRef<THREE.Group>(null), slettur = useRef<THREE.Group>(null), hund = useRef<HundGogn>({ s: situr(0), skor: false, reidi: 0 })
  const stofa = useRef<Stofa>({ bad: 0, matur: 1, hundur: { x: -12, z: -9 }, hrist: 0 }), A = useRef<Sefastand>({ s: G.s, syn: 'vitt', bod: [], t: 0, inn: 0 }), { camera, size } = useThree(), w = useMemo(() => new THREE.Vector3(), [])
  const lifg = useLikanskra('./models/liffaeri.glb').scene, likg = useLikanskra('./models/likami.glb').scene, ondg = useLikanskra('./models/ondun.glb').scene, efni = useRef<Map<string, THREE.MeshPhysicalMaterial>>(new Map()), hlutir = useRef<{ matur?: THREE.Object3D; blad?: THREE.Object3D }>({}), litarar = useRef<[string, THREE.ShaderMaterial][]>([])
  // Líkaminn er sá sami og í Flóttanum. Hér er náð í efnin hans svo hægt sé að lýsa sumt upp og dempa annað.
  useEffect(() => {
    const nofn = new Map<THREE.BufferGeometry, string>(); for (const g of [lifg, likg, ondg]) g.traverse((o) => { if ((o as THREE.Mesh).isMesh) nofn.set((o as THREE.Mesh).geometry, o.name) })
    efni.current = new Map(); litarar.current = []; inni.current?.traverse((o) => { const m = o as THREE.Mesh; if (!m.isMesh) return; const n = nofn.get(m.geometry), e = m.material as THREE.MeshPhysicalMaterial
      if (n && e.userData.f) { if (n === 'thvagbladra') hlutir.current.blad = m; e.transparent = true; e.userData.g0 = e.opacity; e.needsUpdate = true; efni.current.set(n, e) }
      const u = (e as unknown as THREE.ShaderMaterial).uniforms, baeta = (k: string) => { e.transparent = true; e.userData.g0 = e.opacity; e.needsUpdate = true; efni.current.set(k, e) }
      if (u) { const k = n?.startsWith('lunga') ? 'lunga' : u.uL && u.uK ? 'aedar' : u.uS && u.uA && u.uE ? 'hud' : ''; if (k) { const q = dempa(e as unknown as THREE.ShaderMaterial); if (!litarar.current.some(([, x]) => x === q)) litarar.current.push([k, q]) } }
      else if ((m as THREE.SkinnedMesh).isSkinnedMesh && e.color?.getHexString() === '2348a8') baeta('buxur')
      else if ((m as THREE.SkinnedMesh).isSkinnedMesh && e.userData.u?.uL) baeta('vodvar')
      // Andardrátturinn er sýnilegur úti í kuldanum en ekki inni í stofu.
      else if ((m as THREE.InstancedMesh).isInstancedMesh && ['e8f2ff', 'cfeaff'].includes(e.color?.getHexString())) m.visible = false
      else if (e.color?.getHexString() === 'fffaf2') { e.color.set('#c4beb4'); e.emissiveIntensity = 0 }
      if (!hlutir.current.matur && m.geometry.type === 'CapsuleGeometry' && m.parent?.children.length === 8) hlutir.current.matur = m.parent })
  }, [lifg, likg, ondg])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), s = G.s, V = v.current, L = G.L, a = A.current; G.t += dt; V.tt += dt
    if (G.fasi === 'spil') { for (let r = dt; r > 1e-6; r -= 1 / 60) skref(s, Math.min(r, 1 / 60)); if (s.lok) { G.fasi = 'lok'; G.t = 0; V.bodad = false } }
    if (G.fasi === 'lok' && !V.bodad && G.t > (s.lok === 'vann' ? 2.6 : 3.2)) { V.bodad = true; onLok() }
    const spil = G.fasi === 'spil', lok = G.fasi === 'lok', q = stod(s), vann = lok && s.lok === 'vann', tap = lok && s.lok === 'tapadi', bad = s.i === 7
    // Sjónarhornið: á líffærið sem er unnið við, en alltaf út þegar höfuðið sígur ofan í diskinn eða leik lýkur.
    const syn: Syn = G.fasi === 'byrjun' ? 'vitt' : lok ? 'lok' : s.stopp > 0.35 ? 'fall' : q
    if (syn !== V.syn) { V.syn = syn; onSyn(syn) }
    // ---- Staða líkamans
    const S = L.stada, oroi = G.fasi === 'byrjun' ? 0.5 : kl((L.puls - 96) / 60) * (s.stopp > 0 || vann ? 0 : 1), and = Math.sin(V.tt * (1.3 + 1.6 * oroi))
    sest(S, V.tt, ROLEGT ? 0 : oroi, and)
    V.inn = spil && s.i === 1 ? kl(V.inn + dt / 0.95) : s.i > 1 && G.fasi !== 'byrjun' ? 1 : 0
    const lyft = s.i === 1 && spil ? mjuk(0, 0.7, V.inn) * (1 - mjuk(0.1, 1.1, s.st)) : 0, hvil = s.i === 0 || G.fasi === 'byrjun' ? 1 : s.i === 1 ? 1 - lyft : 0
    lin(S, 1, -44, 16, 62, -28, hvil * (s.i <= 1 ? 1 : 0)); lin(S, 1, -52, 12, 128, 16, lyft); S.hof[0] += 9 * lyft; S.hof[1] -= 14 * hvil * (s.i === 0 ? 1 : 0)
    if (q === 'munnur' && spil && V.inn >= 1 && s.skipti <= 0) S.hof[0] += 2.4 * Math.sin(V.tt * 9)
    // Hjartað stóð í stað: höfuðið sígur ofan í matinn og kemur aftur upp með eitthvað á enninu.
    const fall = (spil && s.stopp > 0 ? mjuk(2.8, 2.0, s.stopp) * mjuk(0, 0.75, s.stopp) : tap && s.orsok === 'stopp' ? 1 : 0); V.fall = nalg(V.fall, fall, dt, 0.11)
    const f = V.fall, bb = bad ? 0 : 1; S.kvi[0] += 38 * f; S.kvi[1] -= 34 * f * bb; S.brj[0] += 34 * f; S.brj[1] -= 16 * f * bb; S.hof[0] += 22 * f; S.hof[2] += 8 * f; for (const i of [0, 1] as const) lin(S, i, -58 + 8 * i, 12, 12, 0, f)
    if (f > 0.9 && !bad) V.sal = 1
    // Klósettið er á leiðinni og þá er iðað í sætinu.
    V.bad = nalg(V.bad, 0, dt, 1); const badm = bad ? kl((spil ? SKIPTI - Math.max(0, s.skipti) + s.st : 9) / (SKIPTI + NOG - 0.5)) : 0; V.bad = badm
    if (bad && spil) { const m = mjuk(0.05, 0.2, badm) * (1 - mjuk(0.86, 1, badm)); S.upp += 1.1 * m; const ida = (1 - mjuk(0.9, 1, badm)) * mjuk(0, 0.2, badm); if (!ROLEGT) for (const h of [0, 1] as const) { S.f[h].mz = 9 - 8 * ida; S.f[h].mx += (h ? 1 : -1) * 6 * Math.sin(V.tt * 14) * ida } for (const h of [0, 1] as const) lin(S, h, -34, 2, 62, 50, ida); S.hof[0] += 10 * s.leki }
    if (vann) { const b = mjuk(0, 0.7, G.t), o = Math.sin(V.tt * 2); S.brj[0] -= 9 * b; S.hof[0] -= 13 * b; S.kvi[0] -= 5 * b; for (const h of [0, 1] as const) lin(S, h, 172 + 4 * o, 30, 62, 0, b) }
    if (tap && s.orsok === 'hratt') { const u = V.tt * (ROLEGT ? 3 : 15), b = (ROLEGT ? 0.4 : 1) * mjuk(0, 0.4, G.t); S.upp += b * (0.5 + 0.5 * Math.abs(Math.sin(u))); S.rot[0] += 8 * b; for (const h of [0, 1] as const) { const o = Math.sin(u + h * Math.PI); S.f[h].mx += (24 * o + 12) * b; S.f[h].hne += (42 * o - 4) * b; lin(S, h, -20 - 46 * o, 8, 92, 14, b) } S.hof[0] -= 6 * b }
    if (tap && s.orsok === 'hundur') { const b = mjuk(0.3, 0.9, G.t); S.hof[1] -= 42 * b; S.hof[0] += 12 * b; S.brj[1] -= 12 * b; for (const h of [0, 1] as const) lin(S, h, -22, 34, 92, -30, b) }
    // ---- Líffærin
    if (G.fasi === 'byrjun') { L.puls = nalg(L.puls, 160, dt, 0.3); L.adr = 0.75 } else { L.puls = nalg(L.puls, tap ? (s.orsok === 'stopp' ? 26 : 150) : s.puls, dt, 0.12); L.adr = 0.75 * s.adr }
    const ro = 1 - kl((L.puls - 70) / 95), magi = q === 'magi' && spil ? kl(s.hradi / 6) : 0
    L.kraftur = kl(0.95 - 0.85 * ro); L.ondun = 13 + 24 * (1 - ro); L.dypt = 0.35 + 0.35 * (1 - ro); L.berkjur = 0.25 + 0.6 * L.adr; L.vodvablod = 0.25 + 0.55 * (1 - ro); L.ljosop = 0.3 + 0.55 * (1 - ro); L.sviti = -1; L.sur = s.stopp > 0 ? 0.55 : 1; L.orka = 0.7; L.lifur = -0.03
    L.kvidblod = nalg(L.kvidblod, G.fasi === 'byrjun' ? 0.25 : 0.3 + 0.7 * kl(s.i / 5), dt, 0.6); L.melting = nalg(L.melting, G.fasi === 'byrjun' || s.i < 3 ? 0.04 : s.i === 4 ? 0.25 + 0.75 * magi : s.i === 6 ? 0.3 + 0.7 * kl(1 - (s.t - s.sidast) / 0.7) : 0.4, dt, 0.2); L.taug = { hjarta: -0.32, berkjur: -0.32, aedar: -0.32, melting: -0.32, lifur: -0.32, mergur: -0.32 }; L.bod = []; L.ferd = []; L.allt = 0
    // Boðin sem notandinn sendir líffærinu. Á meðan haldið er eða strokið streyma þau.
    if (spil && s.nidri && q !== 'ro') { V.tif -= dt; if (V.tif <= 0) { V.tif = 0.32; G.bod.push({ q, t: 0 }) } } else V.tif = 0
    G.bod = G.bod.filter((b) => (b.t += dt) < 0.55); if (!spil) G.bod.length = 0
    a.s = s; a.syn = spil ? q : 'vitt'; a.t = V.tt; a.inn = V.inn; a.bod = [...G.bod.map((b) => ({ q: b.q, u: b.t / 0.55 })), ...s.bod.map((b) => ({ q: 'hjarta' as const, u: b / BOD_T }))]
    const gg = GEGN[syn] ?? {}; for (const [n, e] of efni.current) { const mark = (e.userData.g0 as number) * (gg[n] ?? 1); e.opacity = nalg(e.opacity, mark, dt, 0.25); e.depthWrite = e.opacity > 0.55 }
    for (const [n, e] of litarar.current) { const g = e.uniforms.uGegn; g.value = nalg(g.value as number, gg[n] ?? 1, dt, 0.25) }
    const H = hlutir.current; if (H.blad) H.blad.visible = false;
    if (H.matur) { const k = s.i === 4 && G.fasi !== 'byrjun' ? Math.min(1, 0.2 + Math.max(0, s.st) * 3) * (1 - 0.82 * s.fr) : 0; H.matur.visible = k > 0.05; if (s.i === 4) H.matur.rotation.z -= V.tt * 0 + (H.matur.userData.a = ((H.matur.userData.a as number) ?? 0) + dt * s.hradi * 0.9); else H.matur.userData.a = 0; for (const m of H.matur.children) { m.scale.setScalar(k); m.userData.p ??= m.position.clone(); m.position.copy(m.userData.p as THREE.Vector3).multiplyScalar(s.i === 4 ? 1 + 0.12 * kl(s.hradi / 6) : 1) } }
    // ---- Gaffallinn í hægri hendi og það sem festist á enninu.
    const F = LIDFYLKI.F; if (F && gaf.current) { gaf.current.matrix.copy(F[9]); gaf.current.visible = s.i <= 1 && G.fasi !== 'lok'; const b = gaf.current.children[0].children[0]; if (b) b.visible = s.i === 1 && V.inn < 1 && V.inn > 0.12 }
    if (F && slettur.current) { slettur.current.matrix.copy(F[3]); slettur.current.visible = V.sal > 0 && !bad; if (G.fasi === 'byrjun' || (spil && s.t < 0.1)) V.sal = 0 }
    // ---- Hundurinn
    const st = Math.min(4, Math.floor(s.hundur * 5)) / 4, mark = G.fasi === 'byrjun' ? 0 : tap && s.orsok !== 'hratt' ? 1 : vann || bad ? Math.max(0.55, st * 0.75) : st * 0.86; V.hu = V.hu < mark ? Math.min(mark, V.hu + dt * (tap ? 0.9 : 0.34)) : nalg(V.hu, mark, dt, 0.4)
    const ferd = Math.abs(V.hu - V.sidh) / Math.max(dt, 1e-3); V.sidh = V.hu; V.huk = nalg(V.huk, ferd > 0.03 ? 1 : 0, dt, 0.12)
    const etur = tap && s.orsok !== 'hratt' ? mjuk(0.92, 1, V.hu) : 0, x = LEID0.x + (LEID1.x - LEID0.x) * V.hu, z = LEID0.y + (LEID1.y - LEID0.y) * V.hu
    let hs = blanda(situr(V.tt), stokk(V.tt * 1.5, 0.42, V.tt), mjuk(0, 1, V.huk)); if (etur > 0) { const e = blanda(stokk(0, 0, V.tt), stokk(0, 0, V.tt), 0); e.hals = 1 + 5 * Math.sin(V.tt * 13); e.haus = [17 + 8 * Math.sin(V.tt * 13), 6 * Math.sin(V.tt * 3), 0]; e.kjalki = 14 + 12 * Math.sin(V.tt * 13); e.rofa = [10, 38 * Math.sin(V.tt * 16)]; hs = blanda(hs, e, etur) }
    if (s.gelt > 0 && spil) { hs.kjalki = 8 + 26 * Math.abs(Math.sin(V.tt * 9)); hs.haus = [-6 + 8 * Math.sin(V.tt * 18), 0, 0] }
    hund.current = { s: hs, skor: false, reidi: 0 }; hun.current?.position.set(x, GOLF, z); if (hun.current) hun.current.rotation.y = RY + (V.huk < 0.5 ? 0.12 : 0); if (voff.current) voff.current.visible = spil && s.gelt > 0
    const Q = stofa.current; Q.bad = V.bad; V.matur = tap && s.orsok !== 'hratt' ? Math.max(0, V.matur - dt * 0.42 * etur) : G.fasi === 'byrjun' || s.i < 1 ? 1 : V.matur; Q.matur = V.matur; Q.hundur = { x, z }; Q.hrist = ROLEGT ? 0 : oroi
    // Staðir á skjánum fyrir ábendinguna og taugina frá fingrinum.
    if (F) { const set = (k: keyof Sef['skjar'], p: THREE.Vector3) => { p.project(camera); G.skjar[k] = [((p.x + 1) / 2) * size.width, ((1 - p.y) / 2) * size.height] }; MID[q].a(F, w); set('mid', w); HEILASTOFN.a(F, w); set('stofn', w); HJARTA.a(F, w); set('hjarta', w); MAENA_S.a(F, w); set('maena', w) }
  }, -1)
  return <group>
    <Sefstofa g={stofa} />
    <group ref={inni}><Flottalikami f={() => G.L} /></group><Seflikami g={() => A.current} />
    <group ref={gaf} matrixAutoUpdate={false}><group position={[-2.62, -1.5, 0.85]} rotation={[1.15, 0, 0.1]}><mesh position={[0, 1.25, 0]} rotation={[0.4, 0, 0]}><capsuleGeometry args={[0.16, 0.3, 8, 16]} /><meshPhysicalMaterial color="#b8492a" roughness={0.35} clearcoat={0.8} /></mesh><mesh><cylinderGeometry args={[0.045, 0.06, 1.5, 10]} /><meshPhysicalMaterial color="#d5d9e0" metalness={0.9} roughness={0.25} /></mesh>{[-0.09, 0, 0.09].map((x) => <mesh key={x} position={[x, 1.02, 0]}><cylinderGeometry args={[0.018, 0.022, 0.55, 8]} /><meshPhysicalMaterial color="#d5d9e0" metalness={0.9} roughness={0.25} /></mesh>)}</group></group>
    <group ref={slettur} matrixAutoUpdate={false} visible={false}>{([[0.22, 7.12, 0.88, '#e8c46a', 0.2], [-0.3, 6.95, 0.94, '#6fae3c', 0.1], [-0.12, 7.3, 0.82, '#6fae3c', 0.1], [-0.5, 6.35, 0.86, '#b8492a', 0.13]] as const).map(([x, y, z, c, r], i) => <mesh key={i} position={[x, y, z]} scale={[1, 0.8, 0.5]}><sphereGeometry args={[r, 16, 12]} /><meshPhysicalMaterial color={c} roughness={0.4} clearcoat={0.6} /></mesh>)}</group>
    <group ref={hun} scale={0.95}><Hundur f={() => hund.current} /><group ref={voff} visible={false}><Merki position={[0, 11.4, 4]} texti="VOFF!" flokkur="fl-voff i-leik" /></group></group>
  </group>
}
