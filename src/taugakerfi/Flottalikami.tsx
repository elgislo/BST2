import { useEffect, useMemo, useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useLikanskra } from '../svid/net'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import type { Vefjagerd } from '../svid/vefur'
import { FYLKI, LIDIR, lidad, lidfylki, vigta, type Stada } from './flottahlaup'
import { aedaefni, botnefni, fataefni, hudefni, liffaeraefni, lungaefni, taugefni, uSlag, uTimi, vodvaefni } from './flottaefni'
import { ADRENALIN, ENNI, GLUKOSI, kedja, LOFT, maena, MUNNUR, slongur, TAUGALEIDIR } from './flottaleidir'
import { beinagrind, lidanet, mota, type Bitur, type P3 } from './flottmot'
import type { Lif } from './flotti'

/** Lifandi líkami sem hreyfist með öllum líffærum, æðum og taugum í einu lagi. Hann les ástandið í hverjum ramma og veit ekkert um leikinn, svo aðrir hlutar geta notað hann líka. */
export interface Likamsastand {
  /** Slög á mínútu. */ puls: number; /** Kraftur hjartans, 0–1. */ kraftur: number; /** Vídd berkjanna, 0–1. */ berkjur: number; /** Andardrættir á mínútu. */ ondun: number; /** Hve djúpt er andað, 0–1. */ dypt: number
  /** Blóðflæði til vöðva, 0–1. */ vodvablod: number; /** Blóðflæði til meltingarfæra, 0–1. */ kvidblod: number; /** Hreyfing maga og þarma, 0–1. */ melting: number; /** Glúkósi úr lifur, 0–1. */ lifur: number
  /** Adrenalín í blóðinu, 0–1. */ adr: number; ljosop: number; sviti: number; /** Súrefni í blóðinu, 0–1. */ sur: number; orka: number
  /** Taugaboð á ferð: u er staður á leiðinni frá mænu, 0–1. */ bod: { l: Lif; u: number }[]; /** Adrenalín á leið frá nýrnahettunum um blóðið, m er magnið. */ ferd: { u: number; m: number }[]; /** Hve sterkt taugin í hvert líffæri lýsir. */ taug: Partial<Record<Lif, number>>
  /** Allt kerfið sendir í einu, 0–1. */ allt: number; stada: Stada; /** Hvort skórnir eru á fótunum, vinstri og hægri. */ skor: [boolean, boolean]
}
/** Rólegur líkami. Sef- og dulhlutarnir geta byrjað hér. */
export const hvild = (stada: Stada): Likamsastand => ({ puls: 68, kraftur: 0.1, berkjur: 0.25, ondun: 14, dypt: 0.35, vodvablod: 0.3, kvidblod: 0.9, melting: 0.9, lifur: 0.1, adr: 0, ljosop: 0.3, sviti: 0, sur: 1, orka: 0.7, bod: [], ferd: [], taug: {}, allt: 0, stada, skor: [true, true] })
const MJO = innerWidth < 760 || (innerHeight <= 500 && matchMedia('(pointer: coarse)').matches)
export const TAUGLITUR: Record<Lif, string> = { hjarta: '#ff5a5a', aedar: '#ff8a4a', lifur: '#ffd34a', berkjur: '#7fd8ff', melting: '#c79bff', mergur: '#ffb52e' }
/** Fylki liðanna eins og þau eru núna, fyrir merki og snertingu utan við líkamann. */
export const LIDFYLKI: { F: THREE.Matrix4[] | null } = { F: null }

const useGeo = (n: string) => { const { scene } = useLikanskra(`./models/${n}.glb`); return useMemo(() => { const u: Record<string, THREE.BufferGeometry> = {}; scene.traverse((o) => { if ((o as THREE.Mesh).isMesh) u[o.name] = (o as THREE.Mesh).geometry }); return u }, [scene]) }

const APP = '#ff5a2e', HVITT = '#b9b2a6'
function skobitar(h: 1 | -1): Bitur[] {
  const f = h > 0 ? 12 : 16, t = f + 1, b = (a: P3, c: P3, r: number, s: number, l: number, litur: string, k?: P3): Bitur => ({ a: [a[0] * h, a[1], a[2]], b: [c[0] * h, c[1], c[2]], r, s, lidur: l, litur, k, m: 0.3 })
  return [b([0.78, -8.98, -0.45], [0.92, -9.08, 0.3], 0.52, 0.46, f, APP), b([0.92, -9.1, 0.3], [1.2, -9.22, 1.15], 0.46, 0.4, t, APP, [1, 1.15, 1]), b([0.76, -8.62, -0.3], [0.76, -8.5, -0.28], 0.46, 0.44, f, APP), b([0.78, -9.38, -0.62], [0.94, -9.4, 0.5], 0.5, 0.5, f, HVITT, [1, 2.6, 1]), b([0.94, -9.4, 0.5], [1.22, -9.38, 1.3], 0.52, 0.42, t, HVITT, [1, 2.6, 1])]
}
/** Skór sem net, h 1 vinstri og -1 hægri. Líka notaður stakur í kjafti hundsins. */
export const skornet = (h: 1 | -1) => mota(skobitar(h), [h > 0 ? 0.1 : -2, -9.8, -1.4], [h > 0 ? 2 : -0.1, -7.8, 2], 0.09, undefined, (_x, y) => y + 8.42)

/** Stuttbuxurnar eru sléttur skálmabolur utan um mjaðmirnar. Brúnirnar eru skornar í efninu. */
const buxnanet = () => { const b = (a: P3, c: P3, r: number, s: number, k: P3): Bitur => ({ a, b: c, r, s, k, lidur: 0, litur: '#fff', m: 0.3 }); const g = mota([b([-0.52, -0.2, -0.13], [0.52, -0.2, -0.13], 1.27, 1.27, [1, 1, 1]), b([-0.6, -1.1, 0.03], [0.6, -1.1, 0.03], 1.2, 1.2, [1, 1, 1]), ...[1, -1].map((h) => b([h * 0.95, -1.2, -0.02], [h * 1.03, -3.7, -0.02], 0.98, 1.16, [1.1, 1, 1]))], [-2.6, -4.4, -1.9], [2.6, 1.4, 1.9], 0.13)
  // Vigtin er reiknuð nær miðju svo efnið fylgi mjöðmum og lærum en ekki höndunum.
  const p = g.attributes.position, I = new Float32Array(p.count * 4), W = new Float32Array(p.count * 4); for (let i = 0; i < p.count; i++) vigta(p.getX(i) * 0.7, p.getY(i), p.getZ(i), I, W, i * 4)
  g.setAttribute('skinIndex', new THREE.BufferAttribute(I, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(W, 4)); return g }

/** Merkir hve mikið hver hnútur tilheyrir útlimum (x) og kviðnum (y). */
function svaedi(g: THREE.BufferGeometry) {
  const h = lidad(g), p = h.attributes.position, I = h.attributes.skinIndex, W = h.attributes.skinWeight, S = new Float32Array(p.count * 2)
  for (let i = 0; i < p.count; i++) {
    let l = 0; for (let k = 0; k < 4; k++) if (I.getComponent(i, k) >= 4) l += W.getComponent(i, k)
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i)
    S[i * 2] = Math.max(l, mjuk(-0.35, 0.5, -(y - 0.3 * Math.abs(x))) * (z < 0.2 ? 1 : 0.4)); S[i * 2 + 1] = (1 - l) * mjuk(-0.2, 0.1, y) * (1 - mjuk(2.6, 3, y)) * mjuk(-0.15, 0.12, z) * (1 - mjuk(1, 1.25, Math.abs(x)))
  }
  h.setAttribute('aS', new THREE.BufferAttribute(S, 2)); return h
}
interface Eitt { n: string; g: THREE.BufferGeometry; lidur: number; e: Vefjagerd }
/** Pylsa, brauð, tómatur og fleira sem var ekki komið lengra en í magann. */
const MATUR: [P3, number, string][] = [[[-0.1, 0.12, 0.12], 0.13, '#c0532e'], [[0.18, 0.2, 0], 0.11, '#c0532e'], [[0.06, -0.12, 0.2], 0.1, '#e8c070'], [[-0.3, -0.2, 0.14], 0.09, '#f0d890'], [[0.25, -0.1, 0.08], 0.09, '#d84a30'], [[-0.12, -0.3, 0.05], 0.08, '#f2e2b8'], [[0.3, 0.35, -0.1], 0.08, '#8fbf4a'], [[0, 0.32, 0.05], 0.07, '#ffb52e']]

export function Flottalikami({ f, children }: { f: () => Likamsastand; children?: ReactNode }) {
  const lik = useGeo('likami'), lif = useGeo('liffaeri'), aed = useGeo('aedar'), vef = useGeo('vefir'), ond = useGeo('ondun'), atl = useGeo('atlas'), ref = useRef(f); ref.current = f
  const D = useMemo(() => {
    const b = beinagrind(LIDIR), ny = (g: THREE.BufferGeometry, m: THREE.Material, rod: number) => { const x = lidanet(g, m, b.sk); x.renderOrder = rod; return x }
    const hud = hudefni(), sl = aedaefni('#ff3b34', 1), bl = aedaefni('#4f86ff', -1), vo = vodvaefni(), hudg = lidad(lik.hud)
    const stutt = fataefni('#2348a8', '#cfc9be', 0, 'float n=vR.y+.05*vR.z;if(n>-.55||vR.y<-3.1)discard;r=max(step(-.72,n),step(vR.y,-2.98));if(abs(vR.x)>1.35&&abs(vR.z+.05)<.13)r=1.;'), band = fataefni(APP, '#fff', 0.045, 'float n=vR.y-.16*vR.z;if(n>7.32||n<7.04)discard;')
    const taugar = {} as Record<Lif, { m: THREE.ShaderMaterial; net: THREE.SkinnedMesh }>
    for (const l of Object.keys(TAUGALEIDIR) as Lif[]) { const m = taugefni(TAUGLITUR[l]); taugar[l] = { m, net: ny(slongur(TAUGALEIDIR[l].map((x) => x.p), l === 'mergur' ? 0.045 : l === 'berkjur' ? 0.02 : 0.034), m, 9) } }
    const stofn = taugefni('#ffe3a0'), kd = taugefni('#ffb08a')
    const net = [ny(hudg, botnefni(), 0.5), ny(svaedi(vef.vodvar), vo, 2), ny(svaedi(aed.slagaedar), sl, 4), ...(MJO ? [] : [ny(svaedi(aed.blaaedar), bl, 3)]), ny(hudg, hud, 10), ny(buxnanet(), stutt, 3), ny(hudg, band, 3),
      ny(slongur([Array.from({ length: 24 }, (_, i) => maena(6.45 - i * 0.24))], 0.075, 60), stofn, 8), ny(slongur([1, -1].map((h) => Array.from({ length: 22 }, (_, i) => kedja(5.6 - i * 0.2, h))), 0.022, 60), kd, 8), ...Object.values(taugar).map((x) => x.net)]
    const skoe = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.6, clearcoat: 0.3, envMapIntensity: 0.4 }), skor = ([1, -1] as const).map((h) => ny(skornet(h), skoe, 3))
    const L: Eitt[] = [
      { n: 'heili', g: lif.heili, lidur: 3, e: { a: '#d8968c', b: '#8e4a48', tid: 5, hryf: 0.012 } }, { n: 'augu', g: atl.augu, lidur: 3, e: { a: '#d8d0c8', b: '#a89c90', tid: 20, hryf: 0.002 } },
      { n: 'hjarta', g: lif.hjarta, lidur: 2, e: { a: '#e0363c', b: '#8c1a22', tid: 7, hryf: 0.02 } }, { n: 'berkjur', g: lif.berkjur, lidur: 2, e: { a: '#d8c690', b: '#a08a50', tid: 12, hryf: 0.008 } },
      { n: 'lifur', g: lik.lifur, lidur: 2, e: { a: '#8a2f2a', b: '#5a1a1a', tid: 6, hryf: 0.01, blodrur: 0.25, btid: 34 } }, { n: 'magi', g: lik.magi, lidur: 2, e: { a: '#d8706a', b: '#93373a', tid: 6, hryf: 0.02, gegn: 0.62 } },
      { n: 'smatharmar', g: lif.smatharmar, lidur: 1, e: { a: '#d8786a', b: '#9d4038', tid: 8, hryf: 0.018 } }, { n: 'ristill', g: lif.ristill, lidur: 1, e: { a: '#b06450', b: '#7c3a2c', tid: 7, hryf: 0.018 } },
      { n: 'nyru', g: lik.nyru, lidur: 1, e: { a: '#b9483f', b: '#7e2a28', tid: 7, hryf: 0.012 } }, { n: 'nyrnahettur', g: lik.nyrnahettur, lidur: 1, e: { a: '#f0b040', b: '#a9661e', tid: 12, hryf: 0.012, blodrur: 0.5, btid: 40 } }, { n: 'thvagbladra', g: lif.thvagbladra, lidur: 0, e: { a: '#e2c25a', b: '#b78a34', tid: 7, hryf: 0.014 } },
    ]
    return { b, net, skor, hud, sl, bl, vo, taugar, stofn, kd, F: FYLKI(), lm: lungaefni(), lunga: ['lungaHE', 'lungaHM', 'lungaHN', 'lungaVE', 'lungaVN'].map((n) => ond[n]), L: L.map((x) => { const m = liffaeraefni(x.e); x.g.computeBoundingBox(); return { ...x, m, u: m.userData.f as Record<'uP' | 'uV' | 'uF' | 'uB', { value: number }>, mid: x.g.boundingBox!.getCenter(new THREE.Vector3()) } }) }
  }, [lik, lif, aed, vef, ond, atl])
  useEffect(() => { LIDFYLKI.F = D.F; return () => { LIDFYLKI.F = null; D.net.forEach((n) => (n.material as THREE.Material).dispose()); D.L.forEach((x) => x.m.dispose()) } }, [D])
  const hopar = useRef<(THREE.Group | null)[]>([]), inni = useRef<Record<string, THREE.Group | null>>({}), lungu = useRef<THREE.Group>(null), ljosop = useRef<(THREE.Mesh | null)[]>([]), matur = useRef<THREE.Group>(null), S = useRef({ slag: 0, and: 0, t: 0, glu: 0 }), A = useRef<Likamsastand | null>(null)
  const bjart = useMemo(() => [new THREE.Color('#6f86ff'), new THREE.Color('#ffa090')], [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), s = ref.current(), T = S.current, al = s.allt; A.current = s; T.t += dt; uTimi.value += dt
    lidfylki(s.stada, D.F); D.b.stilla(D.F); D.skor.forEach((m, i) => { m.visible = s.skor[i] }); hopar.current.forEach((g, i) => g?.matrix.copy(D.F[i]))
    T.slag += (dt * s.puls) / 60; T.and += (dt * s.ondun) / 60; T.glu += dt * (0.12 + 0.1 * s.kraftur); uSlag.value = T.slag * 0.5
    const x = T.slag % 1, dun = Math.exp(-(((x - 0.12) / 0.09) ** 2)) + 0.45 * Math.exp(-(((x - 0.36) / 0.08) ** 2)), a = Math.sin(T.and * 6.283) * s.dypt, N = inni.current, E = (n: string) => D.L.find((q) => q.n === n)!.u, mg = s.taug.mergur ?? 0
    N.hjarta?.scale.setScalar((1 + 0.1 * s.kraftur) * (1 - (0.05 + 0.13 * s.kraftur) * dun)); lungu.current?.scale.set(1 + 0.075 * a, 1 + 0.05 * a, 1 + 0.1 * a)
    const hoss = Math.sin(T.t * 9) * Math.min(1, s.stada.upp * 2 + 0.2); N.magi?.position.set(0, 0.035 * hoss, 0.02 * hoss); N.smatharmar?.position.set(0, 0.03 * hoss, 0)
    E('hjarta').uB.value = 0.08 + 0.5 * dun * s.kraftur + al * 0.6; E('berkjur').uV.value = -0.018 + 0.055 * s.berkjur; E('berkjur').uB.value = 0.05 + 0.3 * s.berkjur + al * 0.3
    for (const n of ['magi', 'smatharmar', 'ristill']) { const e = E(n); e.uP.value = s.melting; e.uF.value = 1 - s.kvidblod; e.uV.value = 0.03 * s.kvidblod; e.uB.value = 0.14 * s.melting + al * 0.3 }
    E('lifur').uB.value = 0.03 + s.lifur * (0.45 + 0.25 * Math.sin(T.t * 7)) + al * 0.9; E('nyrnahettur').uB.value = 0.15 + mg * 1.3 + al; E('heili').uB.value = 0.03 + al * 0.5; N.nyrnahettur?.scale.setScalar(1 + 0.16 * mg * (0.7 + 0.3 * Math.sin(T.t * 22)))
    D.hud.uniforms.uS.value = 0.25 + 0.75 * s.sur; D.hud.uniforms.uA.value = s.adr; D.hud.uniforms.uE.value = al
    ;(D.lm.uniforms.c.value as THREE.Color).copy(bjart[0]).lerp(bjart[1], s.sur); D.lm.uniforms.k.value = 0.3 * s.berkjur
    for (const m of [D.sl, D.bl]) { const u = m.uniforms; u.uL.value = s.vodvablod; u.uK.value = s.kvidblod; u.uA.value = s.adr; u.uB.value = al }
    const v = D.vo.userData.u; v.uL.value = s.vodvablod; v.uE.value = s.orka < 0.35 ? 0.35 + s.orka * 1.86 * (0.8 + 0.2 * Math.sin(T.t * 23)) : 1; v.uB.value = al * 0.3
    for (const l of Object.keys(D.taugar) as Lif[]) { const u = D.taugar[l].m.uniforms, p = u.p.value as number[]; let i = 0; for (const b of s.bod) if (b.l === l && i < 5) p[i++] = b.u * 1.3; for (; i < 5; i++) p[i] = al > 0.05 ? (T.t * 1.4 + i * 0.27) % 1.35 : -1; u.s.value = 0.16 + 0.5 * (s.taug[l] ?? 0) + al }
    D.stofn.uniforms.s.value = 0.3 + al; D.kd.uniforms.s.value = 0.3 + al
    ljosop.current.forEach((m) => m?.scale.setScalar(0.42 + 0.52 * s.ljosop)); if (matur.current) matur.current.rotation.z = 0.14 * hoss + (s.melting > 0.4 ? 0.3 * Math.sin(T.t * 2.2) * s.melting : 0)
  })
  const o3 = useMemo(() => new THREE.Vector3(), []), NG = MJO ? 40 : 70
  return <group>
    {[...D.net, ...D.skor].map((m, i) => <primitive key={i} object={m} />)}
    {[0, 1, 2, 3].map((l) => <group key={l} ref={(g) => { hopar.current[l] = g }} matrixAutoUpdate={false}>
      {D.L.filter((x) => x.lidur === l).map((x) => <group key={x.n} position={x.mid}><group ref={(g) => { inni.current[x.n] = g }}><mesh geometry={x.g} material={x.m} position={[-x.mid.x, -x.mid.y, -x.mid.z]} renderOrder={x.n === 'magi' ? 2 : 1} raycast={() => null} /></group></group>)}
      {l === 2 && <><group position={[0, 3.9, 0.1]}><group ref={lungu}>{D.lunga.map((g, i) => <mesh key={i} geometry={g} material={D.lm} position={[0, -3.9, -0.1]} renderOrder={5} raycast={() => null} />)}</group></group>
        <group position={[0.5, 2.45, 0.5]} ref={matur}>{MATUR.map(([p, r, c], i) => <mesh key={i} position={p} rotation={[i, i * 2, i]} renderOrder={1}><capsuleGeometry args={[r, r * 1.3, 6, 12]} /><meshStandardMaterial color={c} roughness={0.6} emissive={c} emissiveIntensity={0.15} /></mesh>)}</group></>}
      {l === 3 && [-1, 1].map((h, i) => <group key={h} position={[h * 0.33, 6.68, 0.86]} rotation={[0, h * 0.1, 0]}><mesh><sphereGeometry args={[0.2, 28, 20]} /><meshPhysicalMaterial color="#fffaf2" roughness={0.2} clearcoat={1} emissive="#fffaf2" emissiveIntensity={0.15} /></mesh><mesh position={[0, 0, 0.196]}><circleGeometry args={[0.125, 36]} /><meshBasicMaterial color="#3f8fd0" /></mesh><mesh ref={(m) => { ljosop.current[i] = m }} position={[0, 0, 0.202]}><circleGeometry args={[0.112, 36]} /><meshBasicMaterial color="#050308" /></mesh></group>)}
    </group>)}
    <Agnir n={NG} litur="#ffcf3a" ljos={0.8} r={0.085} f={(i, _t, o) => { const s = A.current; if (!s || slembi(i, 3) > s.lifur * 1.15 + s.allt) return false; const u = (i / NG + S.current.glu * (0.9 + 0.2 * slembi(i, 4))) % 1; GLUKOSI[i % 2].a(u, D.F, o.position); o.position.x += (slembi(i, 5) - 0.5) * 0.14; o.position.z += (slembi(i, 6) - 0.5) * 0.14 + 0.1; o.scale.setScalar(Math.min(1, u * 14, (1 - u) * 5)) }} />
    <Agnir n={78} litur="#ff9d1e" ljos={2.2} r={0.1} f={(i, _t, o) => { const s = A.current, q = s?.ferd[i % Math.max(1, s.ferd.length)]; if (!s || !q) return false; const u = q.u * 1.35 - 0.35 * slembi(i, 2); if (u <= 0 || u >= 1 || slembi(i, 7) > 0.25 + q.m) return false; ADRENALIN[i % 13].a(u, D.F, o.position); o.position.x += (slembi(i, 5) - 0.5) * 0.24; o.position.y += (slembi(i, 6) - 0.5) * 0.2; o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 6) * (0.7 + 0.6 * slembi(i, 8))) }} />
    <Agnir n={26} litur="#cfeaff" ljos={0.9} r={0.055} f={(i, _t, o) => { const s = A.current; if (!s) return false; const u = (S.current.and + i / 26) % 1; if (Math.sin(S.current.and * 6.283) < -0.2 || slembi(i, 2) > 0.2 + s.berkjur * 0.9) return false; LOFT[i % 2].a(u, D.F, o.position); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 5) * (0.5 + s.berkjur * 0.7)) }} />
    <Agnir n={22} litur="#e8f2ff" ljos={0.25} gegn={0.2} r={0.3} f={(i, _t, o) => { const s = A.current; if (!s) return false; const u = (((S.current.and - 0.55 + i * 0.012) % 1) + 1) % 1, k = i / 22; if (u > 0.5) return false; MUNNUR.a(D.F, o.position); o.position.z += 0.25 + u * (3 * s.dypt + 0.6) + k * 0.7 * u; o.position.y += u * 1.6 * (k - 0.2); o.position.x += (slembi(i) - 0.5) * u * 1.8; o.scale.setScalar((0.35 + u * 3.2) * (0.35 + s.dypt * 0.75) * (1 - u * 2) ** 0.6) }} />
    <Agnir n={26} litur="#9fd8ff" ljos={0.7} r={0.075} f={(i, t, o) => { const s = A.current; if (!s || slembi(i, 1) > s.sviti) return false; const u = (slembi(i, 2) + t * (1.1 + 0.5 * slembi(i, 3))) % 1; ENNI.a(D.F, o3); o.position.set(o3.x + (slembi(i, 4) - 0.5) * (1 + u * 2.2), o3.y + 0.2 + u * 1.3 - u * u * 3.4, o3.z - 0.7 - u * 5.5); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 4)) }} />
    {children}
  </group>
}
