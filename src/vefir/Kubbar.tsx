import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'
import { Agnir } from '../svid/Agnir'
import { slembi } from '../svid/Leiksvid'
import { useLitir, type Lit } from '../svid/litir'
import { Merki } from '../svid/Merki'
import { vefjaefni, type Vefjagerd } from '../svid/vefur'
import { useMjukt, useNet, type P3 } from '../sjukdomar/Senur'

/* Stoðvefur og vöðvar í kubbum. Þræðirnir eru reiknaðir hér svo hægt sé að toga í þá: bylgjan réttist fyrst, svo lengist vefurinn. */
const W = 2.6, Y = 1.55, D = 2.3
const R = (i: number, k: number, a: number, b: number) => a + slembi(i, k) * (b - a)
const innan = (v: number, m: number) => Math.max(-m, Math.min(m, v))
interface Thr { a: P3; b: P3; r: number; bylgja: number; tidni: number; flatt?: number; bogi?: number }
function thraedir(L: Thr[], n = 44, hl = 7) {
  const P: number[] = [], S: number[] = [], N: number[] = [], I: number[] = [], t = new THREE.Vector3(), u = new THREE.Vector3(), v = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3()
  L.forEach((q, k) => {
    a.set(...q.a); b.set(...q.b); t.copy(b).sub(a); const l = t.length(); t.normalize(); u.set(0.2, 1, 0.1).cross(t)
    if (u.lengthSq() < 0.01) u.set(1, 0, 0); u.normalize(); v.copy(t).cross(u)
    const f0 = slembi(k, 3) * 6.28, s0 = P.length / 3
    for (let i = 0; i <= n; i++) {
      const w = i / n, e = Math.sin(w * Math.PI) ** 0.4, f = f0 + w * l * q.tidni, d1 = Math.sin(f) * q.bylgja, d2 = Math.cos(f * 0.8 + k) * q.bylgja * 0.6, bo = (q.bogi ?? 0) * Math.sin(w * Math.PI), rr = q.r * (0.35 + 0.65 * e)
      for (let j = 0; j < hl; j++) {
        const c = (j / hl) * 6.2832, cx = Math.cos(c), sx = Math.sin(c)
        for (let m = 0; m < 3; m++) { const V = v.getComponent(m), Q = u.getComponent(m), st = V * d1 + Q * d2; P.push(a.getComponent(m) + t.getComponent(m) * w * l + V * (rr * cx + bo) + Q * rr * sx * (q.flatt ?? 1) + st); S.push(st); N.push(V * cx + Q * sx) }
      }
    }
    for (let i = 0; i < n; i++) for (let j = 0; j < hl; j++) { const x = s0 + i * hl + j, y = s0 + i * hl + ((j + 1) % hl); I.push(x, x + hl, y, y, x + hl, y + hl) }
  })
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aS', new THREE.Float32BufferAttribute(S, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setIndex(I); return g
}
/** Teygjuplötur eins og í vegg ósæðar. */
function plotur() {
  const P: number[] = [], S: number[] = [], I: number[] = [], nx = 90, nz = 30, m = nx + 1
  for (let k = 0; k < 6; k++) for (const s of [0, 1]) {
    const o = P.length / 3
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const x = -W + (i / nx) * 2 * W, z = -D + (j / nz) * D, st = 0.11 * Math.sin(x * 4.2 + k * 1.9 + z * 0.7); P.push(x, -1.32 + k * 0.5 + st + s * 0.13 + 0.03 * Math.sin(x * 9 + z * 7 + k), z); S.push(0, st, 0) }
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = o + j * m + i; if (s) I.push(a, a + m, a + 1, a + 1, a + m, a + m + 1); else I.push(a, a + 1, a + m, a + 1, a + m + 1, a + m) }
    if (!s) continue
    const p = o - m * (nz + 1)
    for (let i = 0; i < nx; i++) { const a = p + nz * m + i, b = o + nz * m + i; I.push(a, a + 1, b, a + 1, b + 1, b) }
    for (let j = 0; j < nz; j++) { const a = p + j * m + nx, b = o + j * m + nx; I.push(a, b, a + m, b, b + m, a + m) }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aS', new THREE.Float32BufferAttribute(S, 3)); g.setIndex(I); g.computeVertexNormals(); return g
}
/** Greinótt net: hver hnútur tengist næstu nágrönnum sínum. */
function greinar(n: number, l: number, r = 0.012): Thr[] {
  const p = Array.from({ length: n }, (_, i): P3 => [R(i, 1, -W, W), R(i, 2, -Y, Y), R(i, 3, -D, -0.02)]), u: Thr[] = []
  p.forEach((a, i) => {
    const q = p.map((b, j) => [Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), j]).filter(([d, j]) => j > i && d < l * 1.8).sort((x, y) => x[0] - y[0]).slice(0, 3)
    for (const [, j] of q) u.push({ a, b: p[j], r, bylgja: 0.012, tidni: 5, bogi: (slembi(i + j) - 0.5) * 0.15 })
  })
  return u
}
/** Vefjaefni þar sem aS-bylgjan hverfur þegar togað er. rakir teiknar þverrákir í vöðva. */
function togefni(v: Vefjagerd, U: { value: number }, rakir = 0) {
  const m = vefjaefni(v), f = m.onBeforeCompile, l = `${m.customProgramCacheKey()}tog${rakir}`
  m.customProgramCacheKey = () => l
  m.onBeforeCompile = (s, r) => {
    f.call(m, s, r); s.uniforms.uTog = U
    if (!rakir) s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aS;uniform float uTog;').replace('vO=position;', 'vO=position;transformed-=aS*uTog;')
    else s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', `{float w=vO.x*${rakir.toFixed(1)}+.35*sin(vO.y*3.+vO.z*2.);float b=smoothstep(-.2,.35,sin(w));float z=smoothstep(.93,.99,sin(w+3.1416));diffuseColor.rgb*=mix(.5,1.12,b);diffuseColor.rgb*=1.-.55*z;}\n#include <emissivemap_fragment>`)
  }
  return m
}

export interface Hluti { id: string; p: P3; hlid?: number }
export type Kubbur = 'laus' | 'fita' | 'netju' | 'reglul' | 'oreglul' | 'teygju' | 'gler' | 'thrad' | 'teygi' | 'bein' | 'blod' | 'vessi' | 'beinagr' | 'hjarta' | 'slettur' | 'taug'
/** Hve mikið hver vefur lengist við sama tog. Teygjuþræðir ná 1,5-faldri lengd, hitt er teiknað til samanburðar. */
const TEYGJA: Partial<Record<Kubbur, number>> = { laus: 0.28, fita: 0.16, netju: 0.14, reglul: 0.03, oreglul: 0.05, teygju: 0.5, gler: 0.02, thrad: 0.012, teygi: 0.2, bein: 0 }
export const TOGANLEGT = (k: Kubbur) => k in TEYGJA
export const HEITI: Record<string, string> = { kollagen: 'Kollagenþræðir', teygjuthradur: 'Teygjuþræðir', netjuthradur: 'Netjuþræðir', fibroblast: 'Þráðmyndunarfruma', atfruma: 'Átfruma', mastfruma: 'Mastfruma', plasmafruma: 'Plasmafruma', fitufruma: 'Fitufruma', lipid: 'Fitudropi', umfrymi: 'Umfrymi', kjarni: 'Kjarni', efni: 'Millifrumuefni', brjoskfruma: 'Brjóskfruma í holu', himna: 'Brjóskhimna', eining: 'Beineining', beinfruma: 'Beinfruma', aedar: 'Æðar og taug', trefja: 'Vöðvafruma', skifa: 'Millidiskur', taugafruma: 'Taugafruma', taugatrod: 'Taugatróð', raudkorn: 'Rauðkorn', hvitkorn: 'Hvítkorn', flaga: 'Blóðflögur', eitilfruma: 'Eitilfruma', vokvi: 'Blóðvökvi', vessi: 'Vessi' }
export const MERKI: Partial<Record<Kubbur, Hluti[]>> = {
  laus: [{ id: 'fibroblast', p: [-1.5, 0.75, 0.1] }, { id: 'atfruma', p: [0.45, 0.95, 0.2] }, { id: 'mastfruma', p: [1.95, 0.4, 0.2] }, { id: 'plasmafruma', p: [-0.4, -0.5, 0.2] }, { id: 'fitufruma', p: [-2.05, -0.8, 0.3] }, { id: 'kollagen', p: [2.3, -0.35, 0] }, { id: 'teygjuthradur', p: [-2.1, 0.1, 0] }, { id: 'netjuthradur', p: [2.4, -1.05, 0] }],
  fita: [{ id: 'lipid', p: [-1, 0.2, 0.05] }, { id: 'umfrymi', p: [1.9, -0.15, 0.05] }, { id: 'kjarni', p: [0.4, -0.45, 0.05] }],
  netju: [{ id: 'netjuthradur', p: [2.2, 0.2, 0] }, { id: 'fibroblast', p: [-1.3, 0.5, 0.1] }, { id: 'eitilfruma', p: [1.2, -1, 0] }],
  reglul: [{ id: 'kollagen', p: [2.4, 0.55, 0.1] }, { id: 'fibroblast', p: [-2.2, -0.4, 0.1] }], oreglul: [{ id: 'kollagen', p: [2.1, 0.6, 0.1] }, { id: 'fibroblast', p: [-1.6, -0.5, 0.1] }], teygju: [{ id: 'teygjuthradur', p: [2.4, 0.55, 0.1] }, { id: 'fibroblast', p: [-2, -0.45, 0.1] }],
  gler: [{ id: 'himna', p: [2.4, 1.4, 0.05] }, { id: 'brjoskfruma', p: [-2.2, 0.35, 0.1] }, { id: 'efni', p: [2.3, -0.4, 0.05] }], thrad: [{ id: 'efni', p: [2.4, 0.6, 0.05] }, { id: 'brjoskfruma', p: [-2.2, 1.0, 0.1] }], teygi: [{ id: 'himna', p: [2.4, 1.4, 0.05] }, { id: 'brjoskfruma', p: [-2.2, 0.3, 0.1] }, { id: 'teygjuthradur', p: [2.3, -0.3, 0.05] }],
  bein: [{ id: 'eining', p: [2.62, 1.0, -0.4], hlid: 90 }, { id: 'beinfruma', p: [0.95, -0.72, 0.05] }, { id: 'aedar', p: [-1.9, 1.6, 0] }], blod: [{ id: 'raudkorn', p: [2, 0.9, 0] }, { id: 'hvitkorn', p: [-1.4, 0.55, 0] }, { id: 'eitilfruma', p: [1.2, -0.55, 0] }, { id: 'vokvi', p: [-2.3, -1.2, 0] }], vessi: [{ id: 'eitilfruma', p: [0.4, 0.2, 0] }, { id: 'vessi', p: [2.2, -1.1, 0] }],
  beinagr: [{ id: 'trefja', p: [2.2, 0.6, 0.1] }, { id: 'kjarni', p: [-1.7, 0.05, 0.3] }], hjarta: [{ id: 'trefja', p: [2.3, 0.75, 0.1] }, { id: 'kjarni', p: [-1.25, 0.68, 0.1] }, { id: 'skifa', p: [1.4, -1.28, 0.1] }], slettur: [{ id: 'trefja', p: [2.3, 0.5, 0.1] }, { id: 'kjarni', p: [-1.2, 0.52, 0.1] }], taug: [{ id: 'taugafruma', p: [-1.0, 0.1, 0.4] }, { id: 'taugatrod', p: [2.3, -0.7, 0] }],
}
const TID: Record<string, string> = { kol: 'kollagen', tey: 'teygjuthradur', net: 'netjuthradur', bg: 'trefja', hj: 'trefja', sm: 'trefja' }
const KJ: Vefjagerd = { a: '#6b3fa0', b: '#3d1f70', tid: 9, hryf: 0.01, brun: 0.4 }

function Gel({ litur = '#f4b8b4', gegn = 0.13 }: { litur?: string; gegn?: number }) {
  return <mesh position={[0, 0, -D / 2]} renderOrder={5} raycast={() => null}><boxGeometry args={[2 * W, 2 * Y, D]} /><meshPhysicalMaterial color={litur} transparent opacity={gegn} roughness={0.25} clearcoat={1} depthWrite={false} side={THREE.BackSide} envMapIntensity={0.5} /></mesh>
}
function flot(i: number, t: number, o: THREE.Object3D) {
  const u = (slembi(i, 1) + t * 0.035 * (0.8 + slembi(i, 5) * 0.4)) % 1
  o.position.set(-W + 0.15 + u * (2 * W - 0.3), R(i, 2, -1.4, 1.4) + Math.sin(t * 0.6 + i) * 0.06, R(i, 3, -D + 0.15, -0.12)); o.rotation.set(i + t * 1.2 * (slembi(i, 6) - 0.5), i * 2 + t * 0.2, 0)
  return Math.min(1, u * 15, (1 - u) * 15)
}
function Rek({ i, x, y, children }: { i: number; x: number; y: number; children: ReactNode }) {
  const r = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { const t = clock.elapsedTime; r.current?.position.set(x + Math.sin(t * 0.3 + i * 2) * 0.16, y + Math.sin(t * 0.43 + i) * 0.1, 0) })
  return <group ref={r}>{children}</group>
}
function Bodin({ virkt }: { virkt: boolean }) {
  return <Agnir n={9} litur="#8ff0ff" ljos={2.2} f={(i, t, o) => { const u = (t * 0.55 + i * 0.012) % 1; o.position.set(0.55 + u * 3.6, 0.02 * Math.sin(u * 9), 0); o.scale.setScalar(virkt ? (0.11 - i * 0.008) * Math.min(1, u * 10, (1 - u) * 10) : 0) }}><sphereGeometry args={[1, 14, 10]} /></Agnir>
}
function Or({ h, ln, afl }: { h: number; ln: React.RefObject<number>; afl: number }) {
  const r = useRef<THREE.Group>(null), a = useMjukt(afl, 6)
  useFrame(() => { r.current?.position.set(h * (W * ln.current + 0.2), 0, -D / 2); r.current?.scale.setScalar(0.5 + a.current * 0.6) })
  return <group ref={r} rotation-z={h > 0 ? -Math.PI / 2 : Math.PI / 2}><mesh position-y={0.18}><cylinderGeometry args={[0.055, 0.055, 0.36, 16]} /><meshStandardMaterial color="#fff" emissive="#ffd9c0" emissiveIntensity={0.5} /></mesh><mesh position-y={0.48}><coneGeometry args={[0.15, 0.28, 24]} /><meshStandardMaterial color="#fff" emissive="#ffd9c0" emissiveIntensity={0.5} /></mesh></group>
}

function thraedirFyrir(k: Kubbur): Partial<Record<'kol' | 'tey' | 'net', THREE.BufferGeometry>> {
  if (k === 'laus') return {
    kol: thraedir(Array.from({ length: 17 }, (_, i) => { const y = R(i, 1, -1.3, 1.3), z = R(i, 2, -1.9, -0.15); return { a: [-W, y, z] as P3, b: [W, innan(y + R(i, 3, -1, 1), 1.45), innan(z + R(i, 4, -0.5, 0.5), 2.1)] as P3, r: R(i, 5, 0.055, 0.1), bylgja: R(i, 6, 0.06, 0.13), tidni: R(i, 7, 2, 3.4), flatt: 0.7 } })),
    tey: thraedir(Array.from({ length: 22 }, (_, i) => { const x = R(i, 1, -2.5, 1), y = R(i, 2, -1.4, 1.4), z = R(i, 3, -1.9, -0.05); return { a: [x, y, z] as P3, b: [Math.min(W, x + R(i, 4, 1.4, 3)), innan(y + R(i, 5, -1.3, 1.3), 1.5), z + R(i, 6, -0.3, 0.05)] as P3, r: 0.024, bylgja: 0.02, tidni: 3 } }), 24, 6),
    net: thraedir(greinar(70, 0.55), 10, 5),
  }
  if (k === 'netju') return { net: thraedir(greinar(230, 0.62, 0.032), 10, 6) }
  if (k === 'reglul') return { kol: thraedir(Array.from({ length: 48 }, (_, i) => { const j = i % 8, l = Math.floor(i / 8), y = -1.32 + j * 0.375 + (l % 2) * 0.18, z = -0.12 - l * 0.36; return { a: [-W, y, z] as P3, b: [W, y, z] as P3, r: 0.165, bylgja: 0.055, tidni: 4.2 } }), 70, 9) }
  if (k === 'oreglul') return { kol: thraedir(Array.from({ length: 62 }, (_, i) => { const a = R(i, 1, 0, 6.28), l = R(i, 2, 1.1, 2), x = R(i, 3, -1.9, 1.9), y = R(i, 4, -1.1, 1.1), z = -0.12 - (i / 62) * 2; return { a: [innan(x - Math.cos(a) * l, W), innan(y - Math.sin(a) * l, Y), z] as P3, b: [innan(x + Math.cos(a) * l, W), innan(y + Math.sin(a) * l, Y), z] as P3, r: R(i, 6, 0.1, 0.19), bylgja: 0.06, tidni: 3.6, flatt: 0.8 } }), 40, 8) }
  if (k === 'teygi') return { tey: thraedir(Array.from({ length: 70 }, (_, i) => { const x = R(i, 1, -2.5, 2), y = R(i, 2, -1.45, 1.1), a = R(i, 3, -0.9, 0.9), l = R(i, 4, 0.7, 1.6); return { a: [x, y, 0.02] as P3, b: [innan(x + Math.cos(a) * l, 2.55), Math.min(1.15, innan(y + Math.sin(a) * l, 1.5)), 0.02] as P3, r: 0.017, bylgja: 0.045, tidni: 5 } }), 24, 5) }
  if (k === 'teygju') return { tey: plotur() }
  return {}
}

/** tog 0 til 1 togar í endana. spenna 0 til 1 dregur vöðva saman, -1 lætur hann slá sjálfan. */
export function KubbSena({ k, tog = 0, spenna = 0, valid = null, nofn = [], onVelja, sveima }: { k: Kubbur; tog?: number; spenna?: number; valid?: string | null; nofn?: string[]; onVelja?: (id: string) => void; sveima?: boolean }) {
  const g = useNet('vefjakubbar'), hud = useNet('hud'), bf = useNet('blodfrumur'), tg = useNet('taug'), U = useMemo(() => ({ value: 0 }), []), hopur = useRef<THREE.Group>(null), ln = useRef(1), hr = useRef(0), sp = useRef(0)
  const L = useLitir({
    fibro: { id: ['fibroblast'], a: '#5fc8d8', b: '#2a7f98', tid: 5, hryf: 0.02, brun: 0.4 }, atf: { id: ['atfruma'], a: '#7fd08a', b: '#3a8a54', tid: 4, hryf: 0.03, blodrur: 0.4, btid: 5 }, mast: { id: ['mastfruma', 'hvitkorn'], a: '#e58ac0', b: '#a84488', tid: 5, hryf: 0.02 }, korn: { id: ['mastfruma'], a: '#8a2468', b: '#5a1044', tid: 9, hryf: 0.01 }, plasma: { id: ['plasmafruma', 'eitilfruma'], a: '#8aa8f4', b: '#4a62c8', tid: 5, hryf: 0.02 }, lipid: { id: ['fitufruma', 'lipid'], a: '#e0b04c', b: '#b87c28', tid: 1.4, hryf: 0.006, gljai: 0.9 }, himna: { id: ['fitufruma', 'umfrymi'], a: '#c8743e', b: '#94441f', tid: 3, hryf: 0.012 },
    kj: { ...KJ, id: ['kjarni', 'fibroblast', 'atfruma', 'mastfruma', 'plasmafruma', 'fitufruma', 'brjoskfruma', 'eitilfruma', 'hvitkorn'] },
    bE: { id: ['efni'], a: k === 'teygi' ? '#c8a868' : k === 'thrad' ? '#b87874' : '#9cc4e4', b: k === 'teygi' ? '#a07838' : k === 'thrad' ? '#84404a' : '#6a94c8', tid: 1.6, hryf: 0.012, gljai: 0.9 }, bF: { id: ['brjoskfruma'], a: '#d8629a', b: '#9a3068', tid: 6, hryf: 0.01, gljai: 0.7 }, bH: { id: ['himna'], a: '#f0a890', b: '#c4685c', tid: 3, hryf: 0.02 },
    be: { id: ['efni', 'eining'], a: '#c4b08c', b: '#9c8258', tid: 2.2, hryf: 0.02, gljai: 0.35 }, bef: { id: ['beinfruma'], a: '#a0406a', b: '#5a1840', tid: 8, hryf: 0.01 }, beg: { id: ['beinfruma'], a: '#9a6a58', b: '#7a4a40', tid: 8, hryf: 0.004 }, sl: { id: ['aedar'], a: '#e8303c', b: '#a01420', tid: 5, hryf: 0.004, gljai: 0.8 }, bl: { id: ['aedar'], a: '#4a7cf0', b: '#2440a0', tid: 5, hryf: 0.004, gljai: 0.8 }, ta: { id: ['aedar'], a: '#ffe25a', b: '#e0a82a', tid: 6, hryf: 0.004 },
    skif: { id: ['skifa'], a: '#5a1424', b: '#2a0610', tid: 6, hryf: 0.01 }, bolur: { id: ['taugafruma'], a: '#ffd27a', b: '#e08a4a', tid: 1.2, hryf: 0.02, gljai: 0.7, brun: 0.45 }, trod: { id: ['taugatrod'], a: '#8a78ec', b: '#4a38b0', tid: 3, hryf: 0.02, brun: 0.45 }, slid: { id: ['taugafruma'], a: '#ccc0a0', b: '#a08c64', tid: 2, hryf: 0.02 },
  } satisfies Record<string, Lit>, (id) => (!valid ? 1 : id.includes(valid) ? 1.16 : 0.3))
  const E = useMemo(() => ({ kol: togefni({ a: '#d88884', b: '#a84c58', tid: 4, hryf: 0.012, gljai: 0.6 }, U), tey: togefni({ a: '#ffd23e', b: '#d8902a', tid: 6, hryf: 0.008, gljai: 0.7, brun: 0.4 }, U), net: togefni({ a: '#a884ec', b: '#6a48c0', tid: 8, hryf: 0.006, brun: 0.45 }, U), bg: togefni({ a: '#d8504e', b: '#a02434', tid: 1.4, hryf: 0.02, gljai: 0.7 }, U, 26), hj: togefni({ a: '#c8444a', b: '#8c1c2c', tid: 1.8, hryf: 0.02, gljai: 0.7 }, U, 32), sm: vefjaefni({ a: '#e08a86', b: '#b04a58', tid: 2.4, hryf: 0.02, gljai: 0.65 }) }), [])
  const gr = useMemo(() => (Object.keys(E) as (keyof typeof E)[]).map((n) => ({ m: E[n], c: E[n].color.clone(), id: TID[n] })), [E])
  const glaer = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#f0a0d0', transparent: true, opacity: 0.4, roughness: 0.3, clearcoat: 1, depthWrite: false }), [])
  useFrame(({ clock }, dt0) => {
    const dt = Math.min(dt0, 0.033), h = dt * 5
    for (const { m, c, id } of gr) { const s = !valid || valid === id ? 1 : 0.3; m.color.r += (c.r * s - m.color.r) * h; m.color.g += (c.g * s - m.color.g) * h; m.color.b += (c.b * s - m.color.b) * h }
    // Gormur: vefurinn skýst til baka þegar togi er sleppt
    const mark = 1 + (TEYGJA[k] ?? 0) * tog; hr.current += ((mark - ln.current) * 90 - hr.current * (k === 'teygju' || k === 'teygi' ? 7 : 16)) * dt; ln.current += hr.current * dt; U.value += (Math.min(1, tog * 1.25) - U.value) * Math.min(1, dt * 7)
    const takt = k === 'hjarta' ? Math.max(0, Math.sin(clock.elapsedTime * 7.85)) ** 3 * 0.75 : k === 'slettur' ? 0.5 - 0.5 * Math.cos(clock.elapsedTime * 0.5) : 0
    sp.current += ((spenna < 0 ? takt : spenna) - sp.current) * Math.min(1, dt * (k === 'slettur' ? 1.2 : k === 'hjarta' ? 14 : 9)); const s = ln.current * (1 - 0.27 * sp.current), q = 1 / Math.sqrt(s); hopur.current?.scale.set(s, q, q)
  })
  const N = useMemo(() => thraedirFyrir(k), [k])
  const [yfir, setYfir] = useState<string | null>(null); useEffect(() => () => { document.body.style.cursor = '' }, [])
  const s = (id: string) => onVelja && { onClick: (e: ThreeEvent<MouseEvent>) => { if (e.delta > 5) return; e.stopPropagation(); onVelja(id) }, onPointerOver: (e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); document.body.style.cursor = 'pointer'; setYfir(id) }, onPointerOut: () => { document.body.style.cursor = ''; setYfir((x) => (x === id ? null : x)) } }
  const M = (n: string, m: THREE.Material, id: string) => <mesh key={n} geometry={g[n]} material={m} {...s(id)} />
  const kj = (key: number | string, p: P3, r: P3 = [0.13, 0.1, 0.06], id = 'kjarni') => <mesh key={key} position={p} scale={r} material={L.kj} {...s(id)}><sphereGeometry args={[1, 20, 14]} /></mesh>
  const kula = (m: THREE.Material, id: string, p: P3, r: P3 | number) => <mesh material={m} position={p} scale={r} {...s(id)}><sphereGeometry args={[1, 36, 26]} /></mesh>
  const fib = (key: number, p: P3, w: number, r: number) => <group key={key} position={p} rotation={[0, 0, w]}><mesh geometry={g.fibroblast} material={L.fibro} scale={r} {...s('fibroblast')} />{kj('k', [0, 0, 0.17 * r], [0.26 * r, 0.16 * r, 0.08 * r], 'fibroblast')}</group>
  const eitil = (key: number, p: P3, r: number) => <group key={key} position={p} scale={r} rotation={[0.2 * key, 0, key]}>{kula(L.plasma, 'eitilfruma', [0, 0, 0], 1)}{kula(L.kj, 'eitilfruma', [0.12, 0.1, 0.25], 0.82)}</group>
  const listi = (MERKI[k] ?? []).filter((m) => nofn.includes(m.id)), yf = sveima && yfir && !nofn.includes(yfir) ? (MERKI[k] ?? []).find((m) => m.id === yfir) : null
  return <group>
    <group ref={hopur}>
      {N.kol && <mesh geometry={N.kol} material={E.kol} {...s('kollagen')} />}{N.tey && <mesh geometry={N.tey} material={E.tey} {...s('teygjuthradur')} />}{N.net && <mesh geometry={N.net} material={E.net} {...s('netjuthradur')} />}
      {k === 'laus' && <><Gel />{fib(1, [-1.35, 0.62, 0.02], 0.35, 0.62)}{fib(2, [1.3, -1.05, -0.3], -0.5, 0.55)}
        <mesh geometry={g.atfruma} material={L.atf} position={[0.35, 0.72, 0]} scale={0.46} {...s('atfruma')} />{kj('a', [0.36, 0.72, 0.27], [0.13, 0.11, 0.07], 'atfruma')}
        <group position={[1.75, 0.35, 0]}>{kula(L.mast, 'mastfruma', [0, 0, 0], [0.36, 0.3, 0.28])}{Array.from({ length: 46 }, (_, i) => { const a = i * 2.4, q = Math.sqrt((i + 0.5) / 46), z = Math.sqrt(1 - q * q); return <mesh key={i} material={L.korn} position={[Math.cos(a) * q * 0.36, Math.sin(a) * q * 0.3, z * 0.28]} scale={0.036} {...s('mastfruma')}><sphereGeometry args={[1, 8, 6]} /></mesh> })}{kj('m', [0, 0, 0.26], [0.12, 0.1, 0.05], 'mastfruma')}</group>
        <group position={[-0.5, -0.45, 0]} rotation={[0, 0, 0.5]}>{kula(L.plasma, 'plasmafruma', [0, 0, 0], [0.34, 0.25, 0.22])}{kj('p', [0.13, 0, 0.17], [0.12, 0.12, 0.08], 'plasmafruma')}</group>
        {([[-1.95, -0.78, 0.42], [-1.3, -1.1, 0.33]] as P3[]).map(([x, y, r]) => <group key={x} position={[x, y, -0.05]}>{kula(L.lipid, 'fitufruma', [0, 0, 0], r)}{kj('f', [r * 0.72, r * 0.62, 0.12], [0.05, 0.12, 0.06], 'fitufruma')}</group>)}</>}
      {k === 'netju' && <><Gel gegn={0.09} litur="#b8a4f0" />{Array.from({ length: 26 }, (_, i) => eitil(i, [R(i, 1, -2.3, 2.3), R(i, 2, -1.3, 1.3), R(i, 3, -1.9, -0.05)], R(i, 4, 0.13, 0.2)))}{[[-1.2, 0.5], [0.9, -0.45], [1.7, 0.9]].map(([x, y], i) => fib(i, [x, y, 0], i * 1.3, 0.42))}</>}
      {k === 'reglul' && Array.from({ length: 20 }, (_, i) => kj(i, [R(i, 1, -2.3, 2.3), -1.14 + (i % 7) * 0.375, 0.05], [0.19, 0.045, 0.05], 'fibroblast'))}
      {k === 'oreglul' && Array.from({ length: 14 }, (_, i) => kj(i, [R(i, 1, -2.2, 2.2), R(i, 2, -1.2, 1.2), 0.1], [0.15, 0.05, 0.05], 'fibroblast'))}
      {k === 'teygju' && <><Gel litur="#e88a8a" gegn={0.35} />{Array.from({ length: 20 }, (_, i) => kj(i, [R(i, 1, -2.3, 2.3), -1.0 + (i % 5) * 0.5, 0.02], [0.17, 0.05, 0.04], 'fibroblast'))}</>}
      {k === 'fita' && <>{M('fita_himna', L.himna, 'umfrymi')}{M('fita_lipid', L.lipid, 'lipid')}{M('fita_kjarnar', L.kj, 'kjarni')}</>}
      {(k === 'gler' || k === 'thrad' || k === 'teygi') && <>{M(`${k}_efni`, L.bE, 'efni')}{M(`${k}_frumur`, L.bF, 'brjoskfruma')}{M(`${k}_kjarnar`, L.kj, 'brjoskfruma')}{k !== 'thrad' && M('brjoskhimna', L.bH, 'himna')}</>}
      {k === 'bein' && <>{M('bein_efni', L.be, 'eining')}{M('bein_frumur', L.bef, 'beinfruma')}{M('bein_gong', L.beg, 'beinfruma')}{M('bein_slag', L.sl, 'aedar')}{M('bein_bla', L.bl, 'aedar')}{M('bein_taug', L.ta, 'aedar')}</>}
      {k === 'beinagr' && <>{M('beinagr', E.bg, 'trefja')}{M('beinagr_kjarnar', L.kj, 'kjarni')}</>}
      {k === 'hjarta' && <>{M('hjartavodvi', E.hj, 'trefja')}{M('hjarta_skifur', L.skif, 'skifa')}{M('hjarta_kjarnar', L.kj, 'kjarni')}</>}
      {k === 'slettur' && <>{M('slettur', E.sm, 'trefja')}{M('slettur_kjarnar', L.kj, 'kjarni')}</>}
    </group>
    {k === 'taug' && <group position={[-1.1, 0, -0.6]}><group scale={0.27}><mesh geometry={tg.bolur} material={L.bolur} {...s('taugafruma')} /><mesh geometry={tg.slidur} material={L.slid} {...s('taugafruma')} /></group>{[[-1.0, 1.45, 0.3, 0.5], [1.9, -1.0, 0.2, 0.42], [2.6, 1.2, -0.3, 0.4], [0.7, 1.45, 0.4, 0.36], [-0.9, -1.35, 0.3, 0.4], [3.4, -0.75, 0, 0.32]].map(([x, y, z, r], i) => <mesh key={i} position={[x, y, z]} geometry={hud.langerhans} material={L.trod} scale={r} rotation={[i, i * 1.7, i]} {...s('taugatrod')} />)}<Bodin virkt={!valid} /></group>}
    {(k === 'blod' || k === 'vessi') && <group><Gel litur={k === 'blod' ? '#ffcf70' : '#fff2c0'} gegn={0.24} />
      {k === 'blod' && <><Agnir n={120} litur="#e0202c" ljos={0.12} f={(i, t, o) => { o.scale.setScalar(flot(i, t, o) * (!valid || valid === 'raudkorn' ? 0.2 : 0.12)) }}><primitive object={bf.raudkorn_ein} attach="geometry" /></Agnir><Agnir n={26} litur="#ffc48a" f={(i, t, o) => { o.scale.setScalar(flot(i + 300, t, o) * (!valid || valid === 'flaga' ? 0.055 : 0.035)) }}><primitive object={bf.flaga} attach="geometry" /></Agnir>
        <Rek i={3} x={-1.3} y={0.5}><group position-z={-0.2} {...s('hvitkorn')}><mesh geometry={bf.neutrofill} material={L.kj} scale={0.36} /><mesh material={glaer} scale={0.42} renderOrder={4}><sphereGeometry args={[1, 32, 24]} /></mesh></group></Rek></>}
      {Array.from({ length: k === 'blod' ? 1 : 7 }, (_, i) => <Rek key={i} i={i} x={k === 'blod' ? 1.1 : R(i, 1, -2.1, 2.1)} y={k === 'blod' ? -0.5 : R(i, 2, -1.1, 1.1)}>{eitil(i, [0, 0, -0.25], 0.3)}</Rek>)}
    </group>}
    {tog > 0.02 && [-1, 1].map((q) => <Or key={q} h={q} ln={ln} afl={tog} />)}
    {listi.map((m) => <Merki key={m.id} position={m.p} hlid={m.hlid ?? (m.p[0] > 0 ? 44 : -44)} flokkur="lina" texti={HEITI[m.id]} />)}
    {yf && <Merki position={yf.p} hlid={yf.p[0] > 0 ? 44 : -44} flokkur="lina" texti={HEITI[yf.id]} />}
  </group>
}
