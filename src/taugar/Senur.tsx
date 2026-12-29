import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useLikanskra } from '../svid/net'
import * as THREE from 'three'
import { lipid } from '../fruman/HimnaSena'
import { useGler } from '../hormon/Ahrif'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'

type P3 = [number, number, number]
export const LJ = { na: '#ffb347', k: '#b98cff', ca: '#7fe0b0', plus: '#ff8a5c', minus: '#7fb4ff' }

/** Boðspenna í mV. t er tími í ms frá því þröskuldi er náð. Lögunin fylgir mynd 9.6 í bókinni. */
export function apV(t: number) {
  if (t < 0) return -70
  if (t < 0.35) return -55 + 85 * mjuk(0, 1, 0.12 + (t / 0.35) * 0.88)
  if (t < 1.3) return 30 - 112 * mjuk(0.35, 1.3, t)
  return -82 + 12 * mjuk(1.3, 2.4, t)
}
/* ---------- Boðið: heil taugafruma ---------- */
export type Slidur = 'heilt' | 'ekkert' | 'ms'
export const HNUTAR = Array.from({ length: 8 }, (_, k) => 1.45 + k * 1.7)
const ENDI = 15.4
interface Bod { s: number; t0: number; lif: number; hnutur: number }
export const TF = { t: 0, V: -70, L: 0, ap: 99, slidur: 'heilt' as Slidur, bod: [] as Bod[], saga: [] as number[], ts: 0, orvun: 0, komu: 0, blossi: 0, atvik: '' as '' | 'veikt' | 'bod' | 'hvild' | 'komid' | 'tynt', ferd: { heilt: 0, ekkert: 0 } as Record<string, number> }
export const nullTF = () => Object.assign(TF, { V: -70, L: 0, ap: 99, bod: [], saga: [], atvik: '', orvun: 0 })
/** Áreiti sem afskautar um mv millivolt. */
export function orva(mv: number) {
  TF.orvun = 1
  if (TF.ap < 2.4) { TF.atvik = 'hvild'; return }
  TF.L = Math.max(TF.L, mv); TF.komu = mv
}
function tifTF(dt: number) {
  const F = TF; F.t += dt; F.orvun = Math.max(0, F.orvun - dt * 0.7); F.blossi = Math.max(0, F.blossi - dt * 1.1); F.ap += dt * 0.8
  if (F.komu) { F.komu -= dt * 22; if (F.komu <= 0) { F.komu = 0; if (F.L >= 15) { F.ap = 0; F.L = 0; F.atvik = 'bod'; F.bod.push({ s: 0.9, t0: F.t, lif: 1, hnutur: 0 }) } else F.atvik = 'veikt' } }
  else F.L = Math.max(0, F.L - dt * 11)
  const stig = F.komu ? F.L - F.komu : F.L
  F.V = F.ap < 2.4 ? apV(F.ap) : -70 + Math.max(0, stig)
  for (const b of F.bod) {
    const k = Math.floor((b.s - 1.45) / 1.7), skemmt = F.slidur === 'ms' && [2, 4, 5].includes(k)
    b.s += dt * (b.s > 13.4 ? 2.4 : F.slidur === 'heilt' ? 5.4 : F.slidur === 'ekkert' ? 1.35 : skemmt ? 0.8 : 4)
    if (skemmt && k === 5) { b.lif -= dt * 0.9; if (b.lif <= 0) { b.lif = 0; b.s = 99; F.atvik = 'tynt' } }
    if (b.s >= ENDI && b.s < 90) { F.blossi = 1; F.atvik = 'komid'; if (F.slidur !== 'ms') F.ferd[F.slidur] = F.t - b.t0; b.s = 99 }
  }
  F.bod = F.bod.filter((b) => b.s < 90); F.ts += dt
  if (F.ts > 0.022) { F.ts = 0; F.saga.push(F.V); if (F.saga.length > 520) F.saga.shift() }
}
export const simi = (x: number, v = new THREE.Vector3()) => v.set(x, 0.35 * Math.sin(x * 0.45), -0.25 * Math.sin(x * 0.3))
const uT = { bod: { value: [0, 0, 0, 0].map(() => new THREE.Vector2(-99, 0)) }, stadb: { value: new THREE.Vector4(0, 0, 0, 0) }, oro: { value: 0 }, blossi: { value: 0 }, heilt: { value: new Array(7).fill(1) as number[] }, stokk: { value: 1 } }
const AREITI: P3 = [-2.35, 2.1, -0.2]

function taugaefni() {
  const m = new THREE.MeshPhysicalMaterial({ color: '#8f86d8', roughness: 0.42, clearcoat: 0.55, clearcoatRoughness: 0.35, envMapIntensity: 0.4 })
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uT)
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 hp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nhp=position;')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 hp;uniform vec2 bod[4];uniform vec4 stadb;uniform float blossi,stokk;')
      .replace('#include <emissivemap_fragment>', `
        float sx=hp.x>.7?hp.x:.7-length(hp-vec3(.7,.1,0.));
        float ut=smoothstep(.8,3.6,length(hp)); diffuseColor.rgb=mix(vec3(.78,.42,.62),diffuseColor.rgb,ut*.8+.2);
        diffuseColor.rgb*=.82+.18*sin(hp.x*9.+hp.y*13.)*sin(hp.z*11.+hp.x*3.);
        float brun=pow(1.-abs(dot(normalize(vNormal),normalize(vViewPosition))),2.4);
        totalEmissiveRadiance+=vec3(.42,.3,.95)*brun*.55;
        for(int i=0;i<4;i++){ float d=bod[i].x-sx, a=bod[i].y; if(a<=0.)continue;
          float fr=smoothstep(-.28,.05,d)*(1.-smoothstep(.1,.75,d)), af=smoothstep(.4,.9,d)*(1.-smoothstep(1.,2.2,d));
          totalEmissiveRadiance+=vec3(3.4,1.35,.22)*fr*a+vec3(.12,.35,1.3)*af*a; }
        float q=length(hp-stadb.xyz); totalEmissiveRadiance+=vec3(2.6,1.3,.35)*stadb.w*exp(-q*q*.35);
        totalEmissiveRadiance+=vec3(2.6,1.1,.3)*blossi*smoothstep(14.,15.3,hp.x);`)
  }
  return m
}
function slidurefni() {
  const m = new THREE.MeshPhysicalMaterial({ color: '#b08f6c', roughness: 0.5, clearcoat: 0.45, clearcoatRoughness: 0.3, envMapIntensity: 0.45, side: THREE.DoubleSide })
  m.onBeforeCompile = (s) => {
    s.uniforms.heilt = uT.heilt
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 hp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nhp=position;')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 hp;uniform float heilt[7];
      float hs(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
      float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        int k=int(clamp(floor((hp.x-1.5)/1.7),0.,6.)); float h=heilt[k], z=ns(hp*vec3(3.2,6.,6.))*.65+ns(hp*vec3(9.,14.,14.))*.35;
        if(z>h) discard; diffuseColor.rgb=mix(vec3(.5,.2,.16),diffuseColor.rgb,smoothstep(0.,.09,h-z+.02));`)
  }
  return m
}
const Stokk = () => {
  const m = useRef<THREE.Mesh>(null), v = useMemo(() => new THREE.Vector3(), [])
  useFrame(() => {
    const o = m.current; if (!o) return
    const b = TF.bod.find((x) => x.s > 1.45 && x.s < 13.3); o.visible = !!b && TF.slidur === 'heilt'
    if (!b) return
    const u = ((b.s - 1.45) / 1.7) % 1; simi(b.s, v); o.position.copy(v); o.position.y += 0.3 + Math.sin(u * Math.PI) * 0.75; o.position.z += 0.2; o.scale.setScalar(0.8 + 0.4 * Math.sin(u * Math.PI))
  })
  return <mesh ref={m}><sphereGeometry args={[0.1, 20, 14]} /><meshBasicMaterial color={[3.2, 1.7, 0.4]} toneMapped={false} /></mesh>
}
export function Taugafruma({ slidur, nofn = true }: { slidur: Slidur; nofn?: boolean }) {
  const { scene } = useLikanskra('./models/taug.glb')
  const g = useMemo(() => { const u: Record<string, THREE.BufferGeometry> = {}; scene.traverse((o) => { if ((o as THREE.Mesh).isMesh) u[o.name] = (o as THREE.Mesh).geometry }); return u }, [scene])
  const m = useMemo(taugaefni, []), sl = useMemo(slidurefni, []), hop = useRef<THREE.Group>(null), nal = useMemo(() => simi(1.05), [])
  useEffect(() => { TF.slidur = slidur; TF.bod = [] }, [slidur])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); tifTF(dt)
    uT.bod.value.forEach((v, i) => { const b = TF.bod[i]; if (!b) { v.set(-99, 0); return } const hopp = TF.slidur === 'heilt' && b.s < 13.3 && b.s > 1.3; v.set(hopp ? HNUTAR[Math.max(0, Math.round((b.s - 1.45) / 1.7))] + 0.12 : b.s, b.lif) })
    const stig = TF.komu ? 1 - TF.komu / Math.max(TF.L, 0.01) : 1, afl = (TF.ap < 0.4 ? 15 : TF.L) / 30
    uT.stadb.value.set(AREITI[0] * (1 - 0.75 * stig * Math.min(1, afl * 1.6)), AREITI[1] * (1 - 0.75 * stig * Math.min(1, afl * 1.6)), AREITI[2], Math.min(1, afl * 1.5) * (TF.L > 0 ? 1 : 0))
    uT.blossi.value = TF.blossi
    for (let k = 0; k < 7; k++) { const til = slidur === 'heilt' ? 1.2 : slidur === 'ekkert' ? -0.1 : k === 2 ? 0.48 : k === 4 ? 0.42 : k === 5 ? 0.27 : 1.2; uT.heilt.value[k] += (til - uT.heilt.value[k]) * Math.min(1, dt * 2.2) }
    if (hop.current) hop.current.rotation.x = 0.07 * Math.sin(TF.t * 0.3)
  })
  const mid = (x: number, dy: number): P3 => { const p = simi(x); return [p.x, p.y + dy, p.z] }
  return (
    <group ref={hop}>
      <mesh geometry={g.bolur} material={m} raycast={() => null} /><mesh geometry={g.slidur} material={sl} raycast={() => null} /><Stokk />
      <Agnir n={26} litur="#ffd27a" r={0.05} ljos={1.6} f={(i, _t, o) => { if (TF.orvun <= 0.02) return false; const u = 1 - TF.orvun, w = (u * 1.7 - slembi(i) * 0.5); if (w < 0 || w > 1) return false; o.position.set(AREITI[0] - 1.5 * (1 - w) + (slembi(i, 1) - 0.5) * (1.4 - w), AREITI[1] + 1.4 * (1 - w) + (slembi(i, 2) - 0.5) * (1.4 - w), AREITI[2] + (slembi(i, 3) - 0.5) * 0.9); o.scale.setScalar(1 - w * 0.5) }} />
      <group position={[nal.x, nal.y + 0.2, nal.z + 0.12]} rotation={[0.25, 0, -0.12]}><mesh position={[0, 0.95, 0]}><cylinderGeometry args={[0.05, 0.008, 1.9, 14]} /><meshPhysicalMaterial color="#dfe8f5" metalness={0.6} roughness={0.25} /></mesh></group>
      <Agnir n={70} litur="#ffb37a" r={0.035} ljos={1.2} f={(i, t, o) => { if (TF.blossi <= 0) return false; const u = (t * 0.7 + slembi(i)) % 1; o.position.set(15.2 + u * 1.1, -0.1 + (slembi(i, 1) - 0.5) * 3, -0.9 + (slembi(i, 2) - 0.5) * 3); o.scale.setScalar(TF.blossi * (1 - u)) }} />
      {nofn && <><Merki position={[-1.9, -1.9, 0.2]} texti="Griplur" /><Merki position={[-0.1, 0.1, 0.9]} texti="Frumubolur" /><Merki position={[nal.x + 0.2, nal.y + 2.2, nal.z]} texti="Mælir við símahól" flokkur="daufur" /><Merki position={mid(slidur === 'ekkert' ? 6.6 : 5.2, -0.62)} texti={slidur === 'ekkert' ? 'Sími án mýelíns' : 'Mýelínslíður'} />{slidur === 'heilt' && <Merki position={mid(HNUTAR[4], 0.62)} texti="Raníver-hnútur" />}<Merki position={[14.6, 1.75, -1]} texti="Símaendar" />{slidur === 'ms' && <Merki position={mid(10.8, 0.66)} texti="Skemmt mýelín" flokkur="fremst" />}</>}
    </group>
  )
}

/** Línurit af sögu spennunnar. Hægri brún er núið. */
export function Spennurit({ saga, V, bil = [-90, 40], nafn = 'Himnuspenna við símahól' }: { saga: () => number[]; V: () => number; bil?: [number, number]; nafn?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    let id = 0
    const f = () => {
      id = requestAnimationFrame(f); const c = ref.current; if (!c) return
      const d = Math.min(2, devicePixelRatio), W = c.clientWidth, H = c.clientHeight; if (c.width !== Math.round(W * d)) { c.width = W * d; c.height = H * d }
      const x = c.getContext('2d')!; x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, W, H)
      const y = (v: number) => H - 8 - ((v - bil[0]) / (bil[1] - bil[0])) * (H - 16), mjo = W < 700, S = saga(), h = W - (mjo ? 74 : 118)
      x.font = '13px "Schibsted Grotesk Variable", "Schibsted Grotesk", sans-serif'; x.textBaseline = 'middle'
      for (const [v, t, l] of [[-55, 'Þröskuldur −55', '#ffc45a'], [-70, 'Hvíld −70', '#a98e8a']] as const) { x.strokeStyle = l; x.globalAlpha = 0.6; x.lineWidth = 1; x.setLineDash([4, 6]); x.beginPath(); x.moveTo(mjo ? 0 : 118, y(v)); x.lineTo(h, y(v)); x.stroke(); x.setLineDash([]); x.globalAlpha = 1; if (!mjo) { x.fillStyle = l; x.fillText(t, 0, y(v) + (v === -70 ? 6 : -6)) } }
      const n = 520, x0 = mjo ? 0 : 118; x.lineWidth = 2.5; x.lineJoin = 'round'; x.strokeStyle = '#fdeee9'; x.beginPath(); S.forEach((v, i) => { const px = h - ((S.length - 1 - i) / n) * (h - x0); if (i) x.lineTo(px, y(v)); else x.moveTo(px, y(v)) }); x.stroke()
      const v = V(); x.fillStyle = v > -55 ? '#ff9a4a' : '#fdeee9'; x.beginPath(); x.arc(h, y(v), 5, 0, 7); x.fill(); x.font = `700 ${mjo ? 15 : 19}px "Schibsted Grotesk Variable", "Schibsted Grotesk", sans-serif`; x.fillText(`${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(Math.round(v))} mV`, h + 14, Math.max(12, Math.min(H - 12, y(v))))
    }
    f(); return () => cancelAnimationFrame(id)
  }, [])
  return <canvas ref={ref} className="rit ha" role="img" aria-label={`${nafn} í millivoltum yfir tíma`} />
}

/* ---------- Himnan: boðspennan dregin áfram ---------- */
export const HI = { t: -0.5, deyfing: false }
export const HI_BIL: [number, number] = [-0.6, 3.1]
export const hiV = (t: number, deyfing: boolean) => (t < 0 ? -70 : t < 0.3 ? -70 + 15 * mjuk(0, 0.3, t) : deyfing ? -70 + 15 * (1 - mjuk(0.3, 1.1, t)) : apV(t - 0.3))
export const hiFasi = (t: number, deyfing: boolean) => (t < 0 || t > 2.75 ? 0 : t < 0.3 ? 1 : deyfing ? (t < 1.1 ? 5 : 0) : t < 0.65 ? 2 : t < 1.36 ? 3 : 4)
const naOp = () => (HI.deyfing ? 0 : mjuk(0.27, 0.38, HI.t) * (1 - mjuk(0.6, 0.78, HI.t))), kOp = () => (HI.deyfing ? 0 : mjuk(0.55, 0.85, HI.t) * (1 - mjuk(1.7, 2.6, HI.t)))
const NAX = [-4.2, -0.6, 3], KX = [-2.4, 1.2, 4.8], GATZ = 0, PUMPA = -5.9

function Gong({ x, litur, op, r0 = 0.36 }: { x: number; litur: string; op: () => number; r0?: number }) {
  const g = useRef<THREE.Group>(null), hlid = useRef<THREE.Mesh>(null)
  const m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: litur, roughness: 0.35, clearcoat: 0.6, envMapIntensity: 0.4, emissive: litur, emissiveIntensity: 0.08 }), [litur])
  const st = useMemo(() => Array.from({ length: 9 }, (_, i) => { const w = (i / 9) * 6.283; return { w, l: 2 + slembi(i + x * 7, 2) * 0.6, dy: slembi(i, 3) * 0.3 - 0.15, h: slembi(i, 4) * 0.24 - 0.12 } }).filter((q) => Math.sin(q.w) < 0.62), [x])
  useFrame(() => { const p = op(); g.current?.children.forEach((c, i) => { const q = st[i], r = r0 + 0.2 + p * 0.2; c.position.set(Math.cos(q.w) * r, q.dy, Math.sin(q.w) * r); c.rotation.set(Math.sin(q.w) * 0.1 * p, 0, q.h - Math.cos(q.w) * 0.12 * p) }); m.emissiveIntensity = 0.08 + p * 0.55; if (hlid.current) { hlid.current.position.set(-0.5 * p - 0.04, -0.98 - 0.25 * p, 0); hlid.current.rotation.z = -1.35 * p } })
  return <group position={[x, 0, GATZ]}><group ref={g}>{st.map((q, i) => <mesh key={i} material={m}><capsuleGeometry args={[0.19, q.l, 6, 14]} /></mesh>)}</group><mesh ref={hlid} material={m} scale={[0.42, 0.15, 0.36]}><sphereGeometry args={[1, 24, 16]} /></mesh></group>
}
function Lipidlag({ xr = 8.4, zr = 3, got }: { xr?: number; zr?: number; got: [number, number][] }) {
  const ref = useRef<THREE.InstancedMesh>(null), geo = useMemo(lipid, []), o = useMemo(() => new THREE.Object3D(), []), t = useRef(0)
  const st = useMemo(() => { const u: { x: number; z: number; r: number }[] = [], B = 0.44; for (let j = 0; j * B * 0.87 < zr * 1.25; j++) for (let i = 0; i * B < xr * 2; i++) { const x = -xr + (i + (j % 2) / 2) * B, z = 0.5 - j * B * 0.87; if (!got.some(([a, r]) => Math.hypot(x - a, z - GATZ) < r)) u.push({ x, z, r: slembi(i + j * 97) * 6.28 }) } return u }, [])
  useFrame((_, dt) => {
    const m = ref.current; if (!m) return; t.current += dt; let j = 0
    for (const q of st) for (let f = 0; f < 2; f++) { o.position.set(q.x, 0.05 * Math.sin(q.x * 0.9 + t.current + q.z), q.z); o.rotation.set(f ? Math.PI : 0, q.r + 0.2 * Math.sin(t.current * 0.7 + q.r), 0); o.updateMatrix(); m.setMatrixAt(j++, o.matrix) }
    m.instanceMatrix.needsUpdate = true
  })
  return <instancedMesh ref={ref} args={[geo, undefined, st.length * 2]} frustumCulled={false} raycast={() => null}><meshPhysicalMaterial vertexColors roughness={0.42} clearcoat={0.35} envMapIntensity={0.4} /></instancedMesh>
}
/** Jónir. Fyrstu m fara yfir himnuna á bilinu a til b (ms). Staðan er reiknuð beint af tímanum svo hægt er að draga fram og aftur. */
function Jonir({ litur, n, m, uti, gong, a, b, r }: { litur: string; n: number; m: number; uti: boolean; gong: number[]; a: number; b: number; r: number }) {
  const upp = uti ? 1 : -1
  return <Agnir n={n} litur={litur} r={r} ljos={0.5} f={(i, t, o) => {
    const k = i * 3 + (uti ? 0 : 500), rod = i % gong.length, minni = i >= m && i < m + Math.floor((n - m) * 0.12)
    const x0 = i < m ? gong[rod] + (slembi(k) - 0.5) * 3 : (slembi(k) - 0.5) * 16, y0 = (1.8 + slembi(k, 1) * 1.65) * upp * (minni ? -1 : 1), z0 = 0.9 - slembi(k, 2) * 3
    const fx = Math.sin(t * (0.7 + slembi(k, 3)) + k) * 0.16, fy = Math.cos(t * (0.6 + slembi(k, 4)) + k) * 0.16
    if (i >= m || HI.deyfing) { o.position.set(x0 + fx, y0 + fy, z0); return }
    const byr = a + (b - a - 0.22) * slembi(k, 5), u = Math.min(1, Math.max(0, (HI.t - byr) / 0.34)), til = 2.55
    const s = mjuk(til, 3.05, HI.t); // Dælan skilar jónunum smám saman aftur.
    if (u <= 0 || s >= 1) { o.position.set(x0 + fx, y0 + fy, z0); return }
    const gx = gong[rod], y1 = -(1.8 + slembi(k, 6) * 1.4) * upp, x1 = gx + (slembi(k, 7) - 0.5) * 2.6
    const p = u < 0.35 ? mjuk(0, 0.35, u) : 1, q = u > 0.7 ? mjuk(0.7, 1, u) : 0, mi = Math.max(0, Math.min(1, (u - 0.35) / 0.35))
    o.position.set(THREE.MathUtils.lerp(THREE.MathUtils.lerp(x0, gx, p), x1, q) + fx * (1 - p + q), u < 0.35 ? THREE.MathUtils.lerp(y0, 1.35 * upp, p) : u < 0.7 ? 1.35 * upp * (1 - 2 * mi) : THREE.MathUtils.lerp(-1.35 * upp, y1, q), THREE.MathUtils.lerp(z0, GATZ + 0.1, p * (1 - q)))
    o.scale.setScalar(1 - s * 0.999)
  }} />
}
function Hledslur() {
  const N = 15, plus = useMemo(() => { const s = new THREE.Shape(); const a = 0.05, b = 0.17; s.moveTo(-a, -b); s.lineTo(a, -b); s.lineTo(a, -a); s.lineTo(b, -a); s.lineTo(b, a); s.lineTo(a, a); s.lineTo(a, b); s.lineTo(-a, b); s.lineTo(-a, a); s.lineTo(-b, a); s.lineTo(-b, -a); s.lineTo(-a, -a); return new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: false }) }, [])
  const minus = useMemo(() => new THREE.BoxGeometry(0.34, 0.1, 0.05), [])
  const st = (teikn: 1 | -1) => (i: number, _t: number, o: THREE.Object3D) => { const uti = i < N, k = i % N, V = hiV(HI.t, HI.deyfing), s = THREE.MathUtils.clamp((uti ? -V : V) * teikn / 45, 0, 1); o.position.set(-7.4 + k * 1.05, uti ? 1.62 : -1.62, 0.95); o.scale.setScalar(s * 1.15 + 0.0001) }
  return <><Agnir n={N * 2} litur={LJ.plus} ljos={1.1} f={st(1)}><primitive object={plus} attach="geometry" /></Agnir><Agnir n={N * 2} litur={LJ.minus} ljos={1.1} f={st(-1)}><primitive object={minus} attach="geometry" /></Agnir></>
}
function Daela() {
  const g = useRef<THREE.Group>(null), m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#4fae9c', roughness: 0.35, clearcoat: 0.6, envMapIntensity: 0.4 }), [])
  useFrame(({ clock }) => { const h = Math.sin(clock.elapsedTime * 1.1) * 0.13; if (g.current) { g.current.children[0].rotation.z = h; g.current.children[1].rotation.z = -h } })
  return <group ref={g} position={[PUMPA, 0, GATZ]}><mesh material={m} position={[-0.36, 0, 0]}><capsuleGeometry args={[0.36, 1.7, 10, 22]} /></mesh><mesh material={m} position={[0.36, 0, -0.1]}><capsuleGeometry args={[0.36, 1.9, 10, 22]} /></mesh><mesh material={m} position={[0, -1.2, 0]} scale={[0.75, 0.5, 0.6]}><sphereGeometry args={[1, 28, 20]} /></mesh></group>
}
export function Himnubutur({ keyrsla, deyfing }: { keyrsla: boolean; deyfing: boolean }) {
  useEffect(() => { HI.deyfing = deyfing }, [deyfing])
  useFrame((_, dt) => { if (keyrsla) { HI.t += Math.min(dt, 0.05) * 0.24; if (HI.t > HI_BIL[1]) HI.t = HI_BIL[0] } })
  return (
    <group>
      <Lipidlag got={[...NAX, ...KX].map((x) => [x, 0.86] as [number, number]).concat([[PUMPA, 1.02]])} />
      {NAX.map((x) => <Gong key={x} x={x} litur="#e58a3a" op={naOp} />)}{KX.map((x) => <Gong key={x} x={x} litur="#8a5fd6" op={kOp} />)}<Daela /><Hledslur />
      {deyfing && NAX.map((x) => <mesh key={x} position={[x, 0.95, 0.12]}><sphereGeometry args={[0.34, 28, 20]} /><meshPhysicalMaterial color="#e6f4ff" roughness={0.2} clearcoat={1} emissive="#9ad0ff" emissiveIntensity={0.25} /></mesh>)}
      <Jonir litur={LJ.na} n={74} m={24} uti gong={NAX} a={0.3} b={0.78} r={0.13} /><Jonir litur={LJ.k} n={70} m={21} uti={false} gong={KX} a={0.72} b={1.75} r={0.155} />
      <Merki position={[4.4, 3.35, 0]} texti="Utan frumu" flokkur="daufur" /><Merki position={[4.4, -2.9, 0]} texti="Inni í símanum" flokkur="daufur" />
      <Merki position={[NAX[2] + 0.05, 0.2, 0.95]} texti={deyfing ? 'Lokuð af deyfilyfi' : 'Na⁺ göng'} flokkur={deyfing ? 'fremst' : ''} /><Merki position={[KX[2], 0.2, 0.95]} texti="K⁺ göng" /><Merki position={[PUMPA, 0.2, 0.95]} texti="Na⁺/K⁺ dæla" flokkur="daufur" />
    </group>
  )
}
/** Ritið er sleðinn: dragðu það til að færa tímann. */
export function Timarit({ deyfing, onDrag }: { deyfing: boolean; onDrag: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null), dey = useRef(deyfing); dey.current = deyfing
  const kant = () => ((ref.current?.clientWidth ?? 0) < 700 ? [14, 14] : [120, 26])
  useEffect(() => {
    let id = 0
    const f = () => {
      id = requestAnimationFrame(f); const c = ref.current; if (!c) return
      const d = Math.min(2, devicePixelRatio), W = c.clientWidth, H = c.clientHeight; if (c.width !== Math.round(W * d)) { c.width = W * d; c.height = H * d }
      const x = c.getContext('2d')!; x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, W, H)
      const [a, b] = kant(), X = (t: number) => a + ((t - HI_BIL[0]) / (HI_BIL[1] - HI_BIL[0])) * (W - a - b), y = (v: number) => H - 14 - ((v + 90) / 130) * (H - 24), mjo = W < 700
      x.font = '13px "Schibsted Grotesk Variable", "Schibsted Grotesk", sans-serif'; x.textBaseline = 'middle'
      const F: [number, number, string, string][] = dey.current ? [] : [[0.3, 0.65, 'Afskautun', LJ.na], [0.65, 1.36, 'Endurskautun', LJ.k], [1.36, 2.75, 'Ofskautun', '#7fb4ff']]
      for (const [p, q, t, l] of F) { x.fillStyle = l; x.globalAlpha = 0.17; x.fillRect(X(p), 0, X(q) - X(p) - 1, H); x.globalAlpha = 1; x.textAlign = 'center'; if (!mjo) x.fillText(t, (X(p) + X(q)) / 2, 11) }
      x.textAlign = 'left'
      for (const [v, t, l] of [[30, '+30 mV', '#a98e8a'], [-55, 'Þröskuldur −55', '#ffc45a'], [-70, 'Hvíld −70 mV', '#a98e8a']] as const) { x.strokeStyle = l; x.globalAlpha = 0.5; x.setLineDash([4, 6]); x.lineWidth = 1; x.beginPath(); x.moveTo(a, y(v)); x.lineTo(W - b, y(v)); x.stroke(); x.setLineDash([]); x.globalAlpha = 1; x.fillStyle = l; if (!mjo) x.fillText(t, 0, y(v) + (v === -70 ? 7 : v === -55 ? -5 : 0)) }
      const lina = (til: number, l: string, w: number) => { x.strokeStyle = l; x.lineWidth = w; x.lineJoin = 'round'; x.beginPath(); for (let i = 0; i <= 260; i++) { const t = HI_BIL[0] + (i / 260) * (til - HI_BIL[0]); x.lineTo(X(t), y(hiV(t, dey.current))) } x.stroke() }
      lina(HI_BIL[1], 'rgba(253,238,233,.3)', 2); lina(HI.t, '#fdeee9', 3)
      x.strokeStyle = 'rgba(255,255,255,.7)'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(X(HI.t), 0); x.lineTo(X(HI.t), H); x.stroke(); x.fillStyle = '#ffc45a'; x.beginPath(); x.arc(X(HI.t), y(hiV(HI.t, dey.current)), 8, 0, 7); x.fill()
    }
    f(); return () => cancelAnimationFrame(id)
  }, [])
  const faera = (e: React.PointerEvent<HTMLCanvasElement>) => { if (!(e.buttons & 1 || e.type === 'pointerdown')) return; const r = e.currentTarget.getBoundingClientRect(), [a, b] = kant(); HI.t = Math.min(HI_BIL[1], Math.max(HI_BIL[0], HI_BIL[0] + ((e.clientX - r.left - a) / (r.width - a - b)) * (HI_BIL[1] - HI_BIL[0]))); onDrag() }
  return <canvas ref={ref} tabIndex={0} className="rit skrubb" onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); faera(e) }} onPointerMove={faera} onKeyDown={(e) => { const s = e.key === 'ArrowRight' ? 0.05 : e.key === 'ArrowLeft' ? -0.05 : 0; if (s) { HI.t = Math.min(HI_BIL[1], Math.max(HI_BIL[0], HI.t + s)); onDrag() } }} role="slider" aria-label="Tími í boðspennunni" aria-valuemin={-0.6} aria-valuemax={3.1} aria-valuenow={0} />
}

/* ---------- Taugamótin ---------- */
export type Brottnam = 'ensim' | 'upptaka' | 'flaedi'
export const TM = { t: 0, magn: 0, V: -70, saga: [] as number[], ts: 0, ap: 99, ap0: 99, opin: 0, lokid: false }
export const nullTM = () => Object.assign(TM, { t: 0, magn: 0, ap: 99, ap0: 99, opin: 0, lokid: false })
/** Skrefin í bókinni, bls. 233, og brottnám boðefnisins. */
export const tmSkref = (t: number) => (t < 1.1 ? 0 : t < 2.6 ? 1 : t < 4 ? 2 : t < 5.4 ? 3 : t < 7.4 ? 4 : 5)
const NV = 26, NB = 84
const BOTN = 0.62, GOLF = -1.15
const golf = (x: number, z: number) => GOLF - 0.045 * x * x * 0.6 - 0.05 * z * z
const VIDT = [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5]
function hnappur() { return new THREE.LatheGeometry([[0, 0.62], [1.4, 0.62], [2.4, 0.66], [2.95, 0.85], [3.2, 1.3], [3.15, 1.95], [2.75, 2.6], [2, 3.2], [1.2, 3.7], [0.82, 4.3], [0.7, 5.2], [0.66, 8]].map(([x, y]) => new THREE.Vector2(x, y)), 96) }
function gripla() { const g = new THREE.PlaneGeometry(15, 6.5, 120, 50); g.rotateX(-Math.PI / 2); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, golf(x, z) - 0.12 * Math.max(0, Math.abs(z) - 1.6) ** 2 + 0.05 * Math.sin(x * 2.1 + z) * Math.sin(z * 2.7)) } g.computeVertexNormals(); return g }

/** ofug: lyfið fer inn um ferjuna og dópamín flæðir öfuga leið út (amfetamín). */
export function Taugamot({ litur, ahrif, brottnam, hindrad, keyrsla, ofug = false }: { litur: string; ahrif: 1 | -1 | 0; brottnam: Brottnam; hindrad: boolean; keyrsla: number; ofug?: boolean }) {
  const gler = useGler('#a89bff', 1.1), hn = useMemo(hnappur, []), gr = useMemo(gripla, []), blod = useRef<THREE.Mesh>(null), boli = useRef<THREE.MeshPhysicalMaterial>(null), vm = useRef<THREE.Group>(null)
  const st = useRef({ ahrif, brottnam, hindrad }); st.current = { ahrif, brottnam, hindrad }
  useEffect(() => { nullTM() }, [keyrsla, litur])
  const bl = useMemo(() => Array.from({ length: NV }, (_, i) => { const los = i < 7; return { los, x: los ? VIDT[i % 6] * 0.78 + (i === 6 ? 0.4 : 0) : (slembi(i) - 0.5) * 4.2, y: 1.25 + slembi(i, 1) * 1.55, z: los ? (slembi(i, 4) - 0.5) * 0.8 + 0.2 : (slembi(i, 2) - 0.55) * 2.6, t: 2.5 + slembi(i, 3) * 1 } }), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), { ahrif: A, hindrad: h } = st.current; TM.t = Math.min(TM.t + dt * 0.82, h ? 10.5 : 11); const t = TM.t
    TM.magn = mjuk(2.6, 3.9, t) * (h ? 1 - 0.12 * mjuk(7.4, 10.5, t) : 1 - mjuk(7.2, 9.6, t)); TM.opin = Math.min(1, TM.magn * 1.5) * mjuk(4, 4.7, t)
    if (t > 5.4 && t < 5.5 && A === 1 && TM.ap > 3) TM.ap = 0
    TM.ap += dt * 0.82; if (h && A === 1 && t > 7.4 && t < 10.3 && TM.ap > 2.6) TM.ap = 0
    TM.V = A === 1 && TM.ap < 2.3 ? apV(TM.ap) : -70 + (A === 1 ? (t < 5.55 ? 15 * TM.opin * mjuk(4, 5.4, t) : 0) : A === -1 ? -12 * TM.opin : 0)
    TM.ts += dt; if (TM.ts > 0.022) { TM.ts = 0; TM.saga.push(TM.V); if (TM.saga.length > 520) TM.saga.shift() }
    if (blod.current) { const u = t / 1.15; blod.current.visible = u < 1; blod.current.position.y = 7.4 - 5.4 * u; blod.current.scale.setScalar(0.7 + u * 1.4) }
    if (boli.current) { const e = A === 1 && TM.ap < 1 ? 1 - TM.ap : 0; boli.current.emissive.set(A === -1 ? '#2a4cff' : '#ff7a2a'); boli.current.emissiveIntensity = A === -1 ? 0.35 * TM.opin : e * 0.9 }
    vm.current?.children.forEach((c) => { const p = TM.opin; c.children[0].position.x = -0.17 - 0.12 * p; c.children[1].position.x = 0.17 + 0.12 * p })
  })
  const vb = (i: number): P3 => { const x = VIDT[i % 6], z = 0.35 - (Math.floor(i / 6) % 2) * 1.1; return [x, golf(x, z), z] }
  const sam = useMemo(() => Array.from({ length: NB }, (_, i) => { const b = bl[i % 7]; return { b, tl: b.t + 0.15 + slembi(i, 5) * 0.4, bind: i < 24, x: b.x + (slembi(i, 6) - 0.5) * 1.8, z: b.z + (slembi(i, 7) - 0.5) * 1.6, y: slembi(i, 8) } }), [bl])
  return (
    <group position={[0, 0.2, 0]}>
      <mesh geometry={hn} material={gler} renderOrder={5} raycast={() => null} />
      <mesh ref={blod}><sphereGeometry args={[0.42, 28, 20]} /><meshBasicMaterial color={[2.6, 1.3, 0.35]} toneMapped={false} transparent opacity={0.85} /></mesh>
      <mesh geometry={gr} raycast={() => null}><meshPhysicalMaterial ref={boli} color="#a0527a" roughness={0.5} clearcoat={0.4} envMapIntensity={0.35} side={THREE.DoubleSide} emissiveIntensity={0} /></mesh>
      {/* Hvatberi */}
      <group position={[1.35, 2.55, -0.9]} rotation={[0.3, 0.4, 0.9]}><mesh><capsuleGeometry args={[0.36, 0.85, 12, 28]} /><meshPhysicalMaterial color="#d8744a" roughness={0.45} clearcoat={0.5} envMapIntensity={0.35} /></mesh></group>
      {/* Kalsíumgöng */}
      {[-1, 1].map((s) => [0, 1].map((j) => <group key={`${s}${j}`} position={[s * (3.05 + 0.1 * j), 1.02 + j * 0.62, 0.35 - j * 0.2]} rotation={[0, 0, s * -1.2]}>{[-0.15, 0.15].map((q) => <mesh key={q} position={[q, 0, 0]}><capsuleGeometry args={[0.1, 0.36, 8, 16]} /><meshPhysicalMaterial color="#3f9f78" roughness={0.4} clearcoat={0.5} /></mesh>)}</group>))}
      <Agnir n={44} litur={LJ.ca} r={0.085} ljos={0.7} f={(i, t, o) => { const s = i % 2 ? 1 : -1, k = i * 5, u = mjuk(0, 1, (TM.t - 1.15 - slembi(k) * 0.9) / 0.9), x0 = s * (3.6 + slembi(k, 1) * 1.7), y0 = 0.1 + slembi(k, 2) * 2.4, z0 = (slembi(k, 3) - 0.4) * 1.6, inn = i < 26; const f = 0.08 * Math.sin(t * 1.4 + k); if (!inn) { o.position.set(x0 + f, y0 + f, z0); return } const aft = mjuk(8.5, 10.5, TM.t), gx = s * 3.1, gy = 1.02 + (i % 4 > 1 ? 0.62 : 0), x1 = s * (0.4 + slembi(k, 4) * 2), y1 = 0.95 + slembi(k, 5) * 0.8; const p = Math.min(1, u * 2), q = Math.max(0, u * 2 - 1); o.position.set(p < 1 ? THREE.MathUtils.lerp(x0, gx, p) : THREE.MathUtils.lerp(gx, x1, q), p < 1 ? THREE.MathUtils.lerp(y0, gy, p) : THREE.MathUtils.lerp(gy, y1, q), z0 * (1 - p * 0.5)); o.position.x += f; o.scale.setScalar(1 - aft * u) }} />
      {/* Taugamótablöðrur: þær fremstu renna saman við himnuna. */}
      <Agnir n={NV} litur="#cfc2ff" r={0.3} ljos={0.12} gegn={0.42} f={(i, t, o) => { const b = bl[i], u = b.los ? mjuk(b.t - 1.1, b.t, TM.t) : 0, op = b.los ? mjuk(b.t, b.t + 0.55, TM.t) : 0, ny = b.los ? mjuk(8.6, 10.4, TM.t) : 0; o.position.set(b.x + 0.05 * Math.sin(t + i * 2), THREE.MathUtils.lerp(b.y, BOTN + 0.27, u) + 0.05 * Math.cos(t * 0.9 + i) * (1 - u), b.z); o.scale.set(1 + op * 0.7, 1 - op, 1 + op * 0.7); if (ny > 0) { o.position.set(b.x, b.y, b.z); o.scale.setScalar(ny) } }} />
      <Agnir n={(NV - 7) * 7} litur={litur} r={0.066} ljos={0.6} f={(i, t, o) => { const b = bl[7 + Math.floor(i / 7)], w = i % 7; o.position.set(b.x + 0.05 * Math.sin(t + (7 + Math.floor(i / 7)) * 2) + Math.cos(w * 2.4) * 0.14 * (w ? 1 : 0), b.y + 0.05 * Math.cos(t * 0.9 + 7 + Math.floor(i / 7)) + Math.sin(w * 2.4) * 0.14 * (w ? 1 : 0), b.z + (w % 3 - 1) * 0.1) }} />
      {/* Boðefnið sem losnar */}
      <Agnir n={NB} litur={litur} r={0.078} ljos={0.85} f={(i, t, o) => {
        const s = sam[i], T = TM.t, b = s.b, u0 = mjuk(b.t - 1.1, b.t, T), w = i % 12
        if (T < s.tl) { o.position.set(b.x + Math.cos(w * 0.52) * 0.13, THREE.MathUtils.lerp(b.y, BOTN + 0.27, u0) + Math.sin(w * 0.52) * 0.13, b.z + (w % 3 - 1) * 0.1); return }
        const u = mjuk(s.tl, s.tl + 1.25, T), v = vb(i), yf = golf(s.x, s.z) + 0.28 + s.y * (BOTN - golf(s.x, s.z) - 0.55), fl = 0.13
        const tx = s.bind ? v[0] + (i % 2 ? 0.12 : -0.12) : s.x + fl * Math.sin(t * 1.9 + i), ty = s.bind ? v[1] + 0.52 : yf + fl * Math.cos(t * 1.6 + i * 2), tz = s.bind ? v[2] + 0.06 : s.z
        o.position.set(THREE.MathUtils.lerp(b.x, tx, u), THREE.MathUtils.lerp(BOTN, ty, u), THREE.MathUtils.lerp(b.z, tz, u))
        const B = st.current.brottnam, tb = 7.2 + slembi(i, 9) * 1.5
        if (st.current.hindrad || T < tb) return
        const q = mjuk(tb, tb + 0.9, T)
        if (B === 'ensim') { o.scale.setScalar(1 - q); return }
        if (B === 'upptaka') { const s2 = i % 2 ? 1 : -1; o.position.set(THREE.MathUtils.lerp(o.position.x, s2 * 2.05, q), THREE.MathUtils.lerp(o.position.y, q > 0.6 ? 1.2 : 0.62, q), THREE.MathUtils.lerp(o.position.z, 0.55, q)); o.scale.setScalar(1 - mjuk(0.85, 1, q)); return }
        o.position.x += (s.x > 0 ? 1 : -1) * q * 3.2; o.scale.setScalar(1 - q)
      }} />
      {/* Viðtakar */}
      <group ref={vm}>{Array.from({ length: 12 }, (_, i) => { const p = vb(i); return <group key={i} position={[p[0], p[1] + 0.06, p[2]]}>{[-1, 1].map((s) => <mesh key={s} rotation={[0, 0, s * -0.12]}><capsuleGeometry args={[0.15, 0.55, 8, 18]} /><meshPhysicalMaterial color="#4f8fe8" emissive="#2a6fff" emissiveIntensity={0.25} roughness={0.35} clearcoat={0.6} envMapIntensity={0.3} /></mesh>)}</group> })}</group>
      {ahrif !== 0 && <Agnir n={60} litur={ahrif === 1 ? LJ.na : '#8fd0ff'} r={0.07} ljos={0.7} f={(i, t, o) => { if (TM.opin < 0.05 || slembi(i) > TM.opin) return false; const p = vb(i), u = (slembi(i, 1) + t * 0.45) % 1; o.position.set(p[0] + (slembi(i, 2) - 0.5) * 0.9 * Math.abs(u - 0.4), p[1] + 0.75 - u * 2, p[2] + 0.42); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 4)) }} />}
      {/* Ensím eða flutningsprótein */}
      {brottnam === 'ensim' && <Agnir n={9} litur="#e8d24a" r={0.17} ljos={0.3} f={(i, t, o) => { const x = -2.6 + i * 0.65, z = 0.85 - (i % 3) * 0.5; o.position.set(x, golf(x, z) + 0.2, z); o.rotation.y = t + i; o.scale.set(1, 0.8 + 0.12 * Math.sin(t * 3 + i), 1) }}><icosahedronGeometry args={[0.17, 1]} /></Agnir>}
      {brottnam === 'upptaka' && [-1, 1].map((s) => <group key={s} position={[s * 2.05, 0.66, 0.55]}>{[-0.16, 0.16].map((q) => <mesh key={q} position={[q, 0, 0]} rotation={[0, 0, q]}><capsuleGeometry args={[0.13, 0.45, 8, 16]} /><meshPhysicalMaterial color="#e8d24a" roughness={0.35} clearcoat={0.5} /></mesh>)}{hindrad && !ofug && <mesh position={[0, -0.32, 0.05]}><sphereGeometry args={[0.2, 22, 16]} /><meshPhysicalMaterial color="#fff" emissive="#ff4a5a" emissiveIntensity={0.7} /></mesh>}</group>)}
      {ofug && hindrad && <>
        <Agnir n={44} litur={litur} r={0.078} ljos={0.85} f={(i, t, o) => { if (slembi(i, 1) > mjuk(5.6, 8, TM.t)) return false; const s = i % 2 ? 1 : -1, u = (slembi(i) + t * 0.13) % 1, a = mjuk(0, 0.3, u), q = mjuk(0.25, 1, u), x = s * 2.05 - s * q * (0.3 + slembi(i, 2) * 2.6); o.position.set(x + 0.08 * Math.sin(t * 1.8 + i), THREE.MathUtils.lerp(1.5, 0.3, a) - q * (0.3 + slembi(i, 3) * 0.55) * (0.31 - golf(x, 0.5)) * 0.8, 0.6 - q * slembi(i, 4) * 0.9); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
        <Agnir n={18} litur="#ffd24a" ljos={0.9} f={(i, t, o) => { const s = i % 2 ? 1 : -1, u = (slembi(i, 5) + t * 0.11) % 1, k = mjuk(0.1, 0.55, u), q = mjuk(0.55, 1, u); o.position.set(THREE.MathUtils.lerp(s * (3.6 + slembi(i, 6) * 1.4), s * 2.12, k) - s * q * slembi(i, 7) * 1.5, THREE.MathUtils.lerp(-0.1 - slembi(i, 8) * 0.8, 0.5, k) + q * (0.8 + slembi(i, 9)), 0.7); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }}><octahedronGeometry args={[0.13, 0]} /></Agnir>
      </>}
      <Merki position={[0.7, 5.1, 0]} hlid={26} flokkur="lina" texti="Símaendi" /><Merki position={[2.6, 2.75, 0]} hlid={30} flokkur="lina" texti="Taugamótablöðrur" /><Merki position={[3.35, 1.35, 0.3]} hlid={34} flokkur="lina" texti="Ca²⁺ göng" /><Merki position={[3.1, -0.15, 0.6]} hlid={44} flokkur="lina" texti="Taugamótabil" /><Merki position={[2.5, -1.25, 0.6]} hlid={60} flokkur="lina" texti="Viðtakar" /><Merki position={[0, -1.75, 2]} texti="Eftirmótafruma" flokkur="daufur" />
      {brottnam !== 'flaedi' && <Merki position={brottnam === 'ensim' ? [-2.6, -1.1, 0.9] : [-2.05, 0.5, 0.6]} hlid={-34} flokkur="lina" texti={brottnam === 'ensim' ? 'Ensím sem brýtur boðefnið' : hindrad ? (ofug ? 'Ferjan snýst við' : 'Endurupptakan er hindruð') : 'Endurupptaka'} />}
    </group>
  )
}
