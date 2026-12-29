import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { useLikanskra } from '../svid/net'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { useGler } from '../hormon/Ahrif'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'

type P3 = [number, number, number]
const useGeo = () => { const { scene } = useLikanskra('./models/blodfrumur.glb'); return useMemo(() => { const m: Record<string, THREE.BufferGeometry> = {}; scene.traverse((o) => { if ((o as THREE.Mesh).isMesh) m[o.name] = (o as THREE.Mesh).geometry }); return m }, [scene]) }
const lerp = THREE.MathUtils.lerp

/* ---------- Skilvindan ---------- */
export const SV = { s: 0, snun: 0 }
const HD = 7, RD = 1
export type Lag = 'vokvi' | 'hvit' | 'raud'
export function Skilvinda({ hct, keyrsla, valid, onVelja }: { hct: number; keyrsla: number; valid: Lag | null; onVelja: (l: Lag) => void }) {
  const g = useGeo(), hop = useRef<THREE.Group>(null), arm = useRef<THREE.Group>(null), gler = useGler('#cfe4ff', 0.42), ha = useRef(hct)
  const lathe = useMemo(() => { const p: THREE.Vector2[] = []; for (let i = 0; i <= 24; i++) { const w = (i / 24) * Math.PI / 2; p.push(new THREE.Vector2(Math.sin(w) * 0.9, -HD / 2 + 0.9 - Math.cos(w) * 0.9)) } p.push(new THREE.Vector2(0.9, HD / 2 - 0.55), new THREE.Vector2(0, HD / 2 - 0.55)); return new THREE.LatheGeometry(p, 72) }, [])
  const skel = useMemo(() => { const p: THREE.Vector2[] = []; for (let i = 0; i <= 24; i++) { const w = (i / 24) * Math.PI / 2; p.push(new THREE.Vector2(Math.sin(w) * RD, -HD / 2 + 0.9 - Math.cos(w) * RD)) } p.push(new THREE.Vector2(RD, HD / 2 + 0.2), new THREE.Vector2(RD + 0.14, HD / 2 + 0.26), new THREE.Vector2(RD + 0.14, HD / 2 + 0.38), new THREE.Vector2(RD - 0.06, HD / 2 + 0.38)); return new THREE.LatheGeometry(p, 72) }, [])
  const u = useMemo(() => ({ s: { value: 0 }, h: { value: hct }, val: { value: -1 }, t: { value: 0 } }), [])
  const m = useMemo(() => {
    const m = new THREE.MeshPhysicalMaterial({ color: '#fff', roughness: 0.55, clearcoat: 0.35, envMapIntensity: 0.18, transparent: true })
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 hp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nhp=position;')
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 hp;uniform float s,h,val,t;').replace('#include <color_fragment>', `#include <color_fragment>
        float y=(hp.y+3.5)/6.45, w=.006*sin(atan(hp.z,hp.x)*3.+t)*(1.-s);
        float ofan=1.-(1.-h)*s, a=h+(1.-h)*(1.-s)*.0; float k1=mix(1.,h,s)+w, k2=mix(1.,h+.022,s)+w;
        vec3 raud=mix(vec3(.55,.035,.04),vec3(.34,.012,.022),s), hv=vec3(.93,.86,.76), gul=vec3(.86,.5,.09);
        float inn=smoothstep(k1-.004,k1+.004,y), upp=smoothstep(k2-.004,k2+.004,y); vec3 c=mix(raud,mix(hv,gul,upp),inn);
        float l=y>k2?0.:y>k1?1.:2.; float dimm=(val>-.5&&s>.95&&abs(l-val)>.5)?.35:1.;
        diffuseColor.rgb=c*dimm; diffuseColor.a=mix(1.,.8,inn*upp);`).replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=diffuseColor.rgb*.12;')
    }
    return m
  }, [u])
  useEffect(() => { SV.s = keyrsla ? 0 : 1; SV.snun = keyrsla ? 3.4 : 0 }, [keyrsla])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); if (SV.snun > 0) SV.snun = Math.max(0, SV.snun - dt)
    const v = SV.snun > 0 ? mjuk(3.4, 2.9, SV.snun) * mjuk(0, 0.8, SV.snun) : 0; SV.s = SV.snun > 0 ? mjuk(3.1, 0.7, SV.snun) : 1; ha.current += (hct - ha.current) * Math.min(1, dt * 6)
    u.s.value = SV.s; u.h.value = ha.current; u.t.value += dt * 3; u.val.value = valid === 'vokvi' ? 0 : valid === 'hvit' ? 1 : valid === 'raud' ? 2 : -1
    if (arm.current) { arm.current.rotation.y = SV.snun > 0 ? arm.current.rotation.y + dt * 26 * v : lerp(arm.current.rotation.y % (Math.PI * 2), 0, Math.min(1, dt * 5)) }
    if (hop.current) { hop.current.rotation.z = 0.62 * v; hop.current.position.x = 1.3 * v }
  })
  const y = (n: number) => -3.5 + n * 6.45
  const lag = (e: ThreeEvent<MouseEvent>) => { if (e.delta > 6 || SV.snun > 0) return; const l = hop.current!.worldToLocal(e.point.clone()).y, n = (l + 3.5) / 6.45; onVelja(n > hct + 0.05 ? 'vokvi' : n > hct - 0.04 ? 'hvit' : 'raud') }
  return (
    <group ref={arm}><group ref={hop}>
      <mesh geometry={lathe} material={m} onClick={lag} onPointerOver={() => { document.body.style.cursor = 'pointer' }} onPointerOut={() => { document.body.style.cursor = '' }} /><mesh geometry={skel} material={gler} renderOrder={6} raycast={() => null} />
      <Agnir n={90} litur="#c8202a" ljos={0.25} f={(i, t, o) => { const a = slembi(i) * 6.28 + t * 0.2, r = 0.92 + 0.02 * slembi(i, 1), y0 = slembi(i, 2), y1 = lerp(y0, y0 * hct * 0.96, SV.s); o.position.set(Math.cos(a) * r, y(y1 * 0.98 + 0.01), Math.sin(a) * r); o.rotation.set(a, i, 0); o.scale.setScalar(y1 < 0.13 ? 0 : 0.075) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
      {([['vokvi', (1 + hct) / 2, 'Blóðvökvi'], ['hvit', hct + 0.012, 'Hvít blóðkorn og flögur'], ['raud', hct / 2, 'Rauð blóðkorn']] as const).map(([k, n, t]) => <Merki key={k} position={[0.95, y(n * 0.92 + 0.02), 0]} hlid={46} flokkur={valid === k ? 'lina fremst' : 'lina'} texti={t} onSmell={() => onVelja(k)} breyta={(e) => { e.style.opacity = SV.s > 0.97 ? '1' : '0'; e.style.transition = 'opacity .4s' }} />)}
    </group></group>
  )
}

/* ---------- Frumurnar á ættartré ---------- */
export type FrumuId = 'stofn' | 'myeloid' | 'lymphoid' | 'raud' | 'flogur' | 'neutro' | 'eosino' | 'baso' | 'mono' | 'b' | 't' | 'nk'
interface FT { n: string; p: P3; r: number; umf: string; kj?: string; kjl?: string; korn?: [string, number, number]; af?: FrumuId }
export const FR: Record<FrumuId, FT> = {
  stofn: { n: 'Fjölhæf stofnfruma', p: [0.6, 3.1, 0], r: 0.72, umf: '#c8b4ff', kj: 'stofnfruma', kjl: '#7a4fc0' },
  myeloid: { n: 'Mergstofnfruma', p: [-1.9, 1.35, 0], r: 0.6, umf: '#ffb4a0', kj: 'stofnfruma', kjl: '#a24a6a', af: 'stofn' }, lymphoid: { n: 'Eitilstofnfruma', p: [4.4, 1.35, 0], r: 0.6, umf: '#9ad2ff', kj: 'stofnfruma', kjl: '#4a5fc0', af: 'stofn' },
  raud: { n: 'Rautt blóðkorn', p: [-5.4, -1.1, 0], r: 0.6, umf: '#d0262c', af: 'myeloid' }, flogur: { n: 'Blóðflögur', p: [-3.85, -1.1, 0], r: 0.6, umf: '#d9a7e0', af: 'myeloid' },
  neutro: { n: 'Neutrófíll', p: [-2.3, -1.1, 0], r: 0.68, umf: '#e2c4ee', kj: 'neutrofill', kjl: '#6b3fa8', korn: ['#d9a8e8', 0.028, 130], af: 'myeloid' }, eosino: { n: 'Eósínófíll', p: [-0.7, -1.1, 0], r: 0.68, umf: '#ffc9b0', kj: 'eosinofill', kjl: '#6a3f9e', korn: ['#ff6a3a', 0.068, 120], af: 'myeloid' },
  baso: { n: 'Basófíll', p: [0.85, -1.1, 0], r: 0.6, umf: '#c5b8f2', kj: 'basofill', kjl: '#7d58c8', korn: ['#3f2fb0', 0.082, 80], af: 'myeloid' }, mono: { n: 'Einkirningur', p: [2.5, -1.1, 0], r: 0.82, umf: '#b9c4dc', kj: 'einkirningur', kjl: '#6a5ab8', korn: ['#dfe6f6', 0.04, 60], af: 'myeloid' },
  b: { n: 'B-eitilfruma', p: [4.1, -1.1, 0], r: 0.52, umf: '#8fd0ff', kj: 'eitilfruma', kjl: '#4a3f9e', af: 'lymphoid' }, t: { n: 'T-eitilfruma', p: [5.4, -1.1, 0], r: 0.52, umf: '#8ff0d0', kj: 'eitilfruma', kjl: '#3f4a9e', af: 'lymphoid' }, nk: { n: 'NK-fruma', p: [6.75, -1.1, 0], r: 0.58, umf: '#ffd48f', kj: 'eitilfruma', kjl: '#6a4a8e', korn: ['#ff9a5a', 0.045, 26], af: 'lymphoid' },
}
function Kula({ id, g, valid, daufur, onVelja, onYfir }: { id: FrumuId; g: Record<string, THREE.BufferGeometry>; valid: boolean; daufur: boolean; onVelja: () => void; onYfir: (a: boolean) => void }) {
  const F = FR[id], gl = useGler(F.umf, 1.25), h = useRef<THREE.Group>(null), sn = useRef<THREE.Group>(null), yf = useRef(false), t0 = useMemo(() => slembi(F.p[0] * 7) * 6, [])
  const kj = useMemo(() => new THREE.MeshPhysicalMaterial({ color: F.kjl ?? '#fff', roughness: 0.45, clearcoat: 0.4, envMapIntensity: 0.4, emissive: F.kjl ?? '#000', emissiveIntensity: 0.18 }), [F]), um = useMemo(() => new THREE.MeshPhysicalMaterial({ color: F.umf, transparent: true, opacity: 0.2, depthWrite: false, roughness: 0.3, clearcoat: 1, envMapIntensity: 0.5 }), [F])
  const punktar = useMemo(() => Array.from({ length: F.korn?.[2] ?? 0 }, (_, i) => { const a = slembi(i, 1) * 6.283, z = slembi(i, 2) * 2 - 1, r = 0.66 + slembi(i, 3) * 0.26, q = Math.sqrt(1 - z * z); return [Math.cos(a) * q * r, z * r, Math.sin(a) * q * r] as P3 }), [F])
  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime + t0; if (sn.current) { sn.current.rotation.y += dt * (valid ? 0.5 : 0.18); sn.current.rotation.x = 0.3 * Math.sin(t * 0.4) }
    if (h.current) { const s = (valid ? 1.12 : yf.current ? 1.08 : 1) * (daufur ? 0.96 : 1), k = Math.min(1, dt * 7); h.current.scale.setScalar(h.current.scale.x + (s - h.current.scale.x) * k); h.current.position.y = F.p[1] + 0.05 * Math.sin(t * 0.9) }
  })
  const vb = { onClick: (e: ThreeEvent<MouseEvent>) => { if (e.delta < 6) { e.stopPropagation(); onVelja() } }, onPointerOver: () => { yf.current = true; onYfir(true); document.body.style.cursor = 'pointer' }, onPointerOut: () => { yf.current = false; onYfir(false); document.body.style.cursor = '' } }
  return (
    <group ref={h} position={F.p}>
      <mesh visible={false} {...vb}><sphereGeometry args={[Math.max(0.7, F.r), 16, 12]} /></mesh>
      <group ref={sn} scale={F.r}>
        {id === 'raud' ? <mesh geometry={g.raudkorn} rotation={[1.0, 0.3, 0]}><meshPhysicalMaterial color="#c71f28" roughness={0.38} clearcoat={0.6} envMapIntensity={0.45} emissive="#8a0a12" emissiveIntensity={0.25} /></mesh>
          : id === 'flogur' ? <group>{Array.from({ length: 9 }, (_, i) => <mesh key={i} geometry={g.flaga} position={[(slembi(i) - 0.5) * 1.5, (slembi(i, 1) - 0.5) * 1.5, (slembi(i, 2) - 0.5) * 1.2]} rotation={[i, i * 2, 0]} scale={0.24 + slembi(i, 3) * 0.08}><meshPhysicalMaterial color="#c98ad6" roughness={0.45} clearcoat={0.5} envMapIntensity={0.4} emissive="#8a4aa0" emissiveIntensity={0.2} /></mesh>)}</group>
            : <><mesh geometry={g[F.kj!]} material={kj} /><mesh material={um} renderOrder={3}><sphereGeometry args={[0.98, 48, 32]} /></mesh><mesh material={gl} renderOrder={4}><sphereGeometry args={[1, 48, 32]} /></mesh>{F.korn && <Agnir n={F.korn[2]} litur={F.korn[0]} ljos={0.25} r={F.korn[1]} f={(i, t, o) => { const p = punktar[i]; o.position.set(p[0] + 0.012 * Math.sin(t + i), p[1], p[2]) }} />}</>}
      </group>
    </group>
  )
}
export function Aettartre({ valid, nofn, bent, onVelja }: { valid: FrumuId | null; nofn: boolean; bent: FrumuId | null; onVelja: (f: FrumuId) => void }) {
  const g = useGeo(), [yfir, setYfir] = useState<FrumuId | null>(null)
  useEffect(() => () => { document.body.style.cursor = '' }, [])
  const linur = useMemo(() => (Object.keys(FR) as FrumuId[]).filter((k) => FR[k].af).map((k) => { const a = FR[FR[k].af!].p, b = FR[k].p, m = (a[1] + b[1]) / 2 + 0.15; return { k, g: new THREE.TubeGeometry(new THREE.CubicBezierCurve3(new THREE.Vector3(a[0], a[1] - 0.75, -0.2), new THREE.Vector3(a[0], m, -0.2), new THREE.Vector3(b[0], m, -0.2), new THREE.Vector3(b[0], b[1] + 0.8, -0.2)), 40, 0.022, 8) } }), [])
  const nu = valid ?? bent, leid = new Set<FrumuId>(); for (let k: FrumuId | undefined = nu ?? undefined; k; k = FR[k].af) leid.add(k)
  return (
    <group>
      {linur.map(({ k, g: q }) => <mesh key={k} geometry={q}><meshBasicMaterial color={leid.has(k) ? '#ffc45a' : '#6d5a68'} toneMapped={false} /></mesh>)}
      {(Object.keys(FR) as FrumuId[]).map((k) => <Kula key={k} id={k} g={g} valid={valid === k || bent === k} daufur={!!nu && !leid.has(k)} onVelja={() => onVelja(k)} onYfir={(a) => setYfir(a ? k : null)} />)}
      {(Object.keys(FR) as FrumuId[]).filter((k) => nofn || k === bent || ['stofn', 'myeloid', 'lymphoid'].includes(k)).map((k, _i) => { const nedst = FR[k].p[1] < 0, i = ['raud', 'flogur', 'neutro', 'eosino', 'baso', 'mono', 'b', 't', 'nk'].indexOf(k); return <Merki key={k} position={[FR[k].p[0], FR[k].p[1] + (nedst ? -1.05 - (i % 2) * 0.42 : 1), 0]} texti={FR[k].n} flokkur={k === valid || k === bent || k === yfir ? 'fremst' : 'daufur'} onSmell={() => onVelja(k)} /> })}
    </group>
  )
}

/* ---------- Storknun ---------- */
export type Truflun = 'engin' | 'aspirin' | 'warfarin' | 'dreyrasyki'
export const ST = { t: -1, /** Hreyfingin stoppar hér þar til beðið er um næsta skref. */ stopp: 99, leki: 0, tap: 0, leyst: 0, tr: 'engin' as Truflun }
/** Endir hvers skrefs og blóðtapið sem þá er orðið. */
export const STMORK = [0, 0.85, 3.9, 8.3, 14.5]
export const stSkref = () => (ST.t < 0 ? 0 : ST.leyst > 0 ? 5 : ST.t < 1 ? 1 : ST.t < 4.2 ? 2 : ST.t < 8.5 ? 3 : ST.t < 14 ? 4 : 4)
const RA = 1.75, SAR = 0.62
const spasmi = () => mjuk(0.9, 2.4, ST.t) * (1 - ST.leyst) * 0.26, tappi = () => mjuk(4, 7.6, ST.t) * (ST.tr === 'aspirin' ? 0.3 : 1) * (1 - ST.leyst), net = () => (ST.tr === 'warfarin' || ST.tr === 'dreyrasyki' ? 0.06 : 1) * mjuk(8.5, 12.5, ST.t) * (ST.tr === 'aspirin' ? 0.5 : 1) * (1 - ST.leyst)
const threng = (x: number) => 1 - spasmi() * Math.exp(-(x * x) / 5)
export function Storknun({ tr }: { tr: Truflun }) {
  const g = useGeo(), u = useMemo(() => ({ sp: { value: 0 }, sar: { value: 0 } }), [])
  useEffect(() => { ST.tr = tr; ST.t = -1; ST.tap = 0; ST.leyst = 0; ST.leki = 0 }, [tr])
  const veggur = useMemo(() => {
    const L = 15, T0 = 0.16, T1 = 3.75, N = 120, M = 60, lag = (r0: number, r1: number, inni: boolean) => {
      const P: number[] = [], I: number[] = [], pt = (x: number, th: number, r: number) => P.push(x, Math.cos(th) * r, -Math.sin(th) * r), n = M + 1
      const blad = (r: number, snu: boolean) => { const b = P.length / 3; for (let i = 0; i <= N; i++) for (let j = 0; j <= M; j++) pt(-L / 2 + (i / N) * L, T0 + (j / M) * (T1 - T0), r); for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = b + i * n + j, c = a + n; if (snu) I.push(a, c, a + 1, a + 1, c, c + 1); else I.push(a, a + 1, c, a + 1, c + 1, c) } }
      if (inni) blad(r0, false); blad(r1, true)
      for (const th of [T0, T1]) { const b = P.length / 3; for (let i = 0; i <= N; i++) { pt(-L / 2 + (i / N) * L, th, r0); pt(-L / 2 + (i / N) * L, th, r1) } for (let i = 0; i < N; i++) { const a = b + i * 2; if (th === T0) I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); else I.push(a, a + 2, a + 1, a + 1, a + 2, a + 3) } }
      const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); q.setIndex(I); q.computeVertexNormals(); return q
    }
    return [lag(RA, RA + 0.1, true), lag(RA + 0.1, RA + 0.5, false), lag(RA + 0.5, RA + 0.68, false)]
  }, [])
  const efni = useMemo(() => ([['#c4545c', 0.72], ['#b0433f', 0.55], ['#dccbb4', 0.7]] as const).map(([c, r], k) => {
    const m = new THREE.MeshPhysicalMaterial({ color: c, roughness: r, clearcoat: k ? 0.15 : 0.12, envMapIntensity: k ? 0.3 : 0.12, side: THREE.DoubleSide })
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 hp;uniform float sp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nhp=position;transformed.yz*=1.-sp*exp(-position.x*position.x/5.);')
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 hp;uniform float sar;').replace('#include <color_fragment>', `#include <color_fragment>
        float th=atan(-hp.z,hp.y); th=th<0.?th+6.2832:th; float dx=hp.x, dy=(th-3.1416)*1.9, a=atan(dy,dx); float d=length(vec2(dx,dy))-${SAR.toFixed(2)}*sar*(1.+.13*sin(a*5.+${k}.)+.08*sin(a*9.+2.));
        if(sar>.01&&d<0.) discard; ${k === 0 ? 'vec2 q=vec2(hp.x*1.5,th*3.6); q.x+=.5*mod(floor(q.y),2.); vec2 f=fract(q)-.5; float br=smoothstep(.36,.5,max(abs(f.x),abs(f.y))); diffuseColor.rgb*=1.-.2*br; diffuseColor.rgb+=.05*smoothstep(.2,.0,length(f*vec2(1.,1.4)));' : k === 1 ? 'diffuseColor.rgb*=.84+.16*sin(hp.x*26.+sin(th*7.)*1.2);' : 'diffuseColor.rgb*=.9+.1*sin(hp.x*7.+th*22.);'}
        diffuseColor.rgb=mix(vec3(.55,.05,.05),diffuseColor.rgb,sar>.01?smoothstep(0.,.16,d):1.);`)
    }
    return m
  }), [u])
  const thraedir = useMemo(() => mergeGeometries(Array.from({ length: 74 }, (_, i) => { const a = slembi(i) * 6.283, b = a + Math.PI * (0.65 + slembi(i, 1) * 0.7), r = 0.75 + slembi(i, 2) * 0.35, h = slembi(i, 3) * 0.75, k = (w: number, y: number, s: number) => new THREE.Vector3(Math.cos(w) * r * s, y, Math.sin(w) * r * s * 0.85); return new THREE.TubeGeometry(new THREE.CatmullRomCurve3([k(a, 0, 1), k(a + 0.2, h * 0.7, 0.6), new THREE.Vector3((slembi(i, 4) - 0.5) * 0.5, h, (slembi(i, 5) - 0.5) * 0.5), k(b, h * 0.6, 0.6), k(b, 0, 1)]), 26, 0.014 + slembi(i, 6) * 0.012, 6) }))!, [])
  const nm = useRef<THREE.Mesh>(null), kol = useRef<THREE.Mesh>(null), fl = useMemo(() => Array.from({ length: 90 }, (_, i) => { const a = slembi(i, 11) * 6.283, r = Math.sqrt(slembi(i, 12)) * 0.82; return { x: Math.cos(a) * r, z: Math.sin(a) * r * 0.8, y: slembi(i, 13) * 0.62 * (1 - (r / 0.95) ** 2) - 0.12, t: slembi(i, 14) } }), [])
  const botn = () => -RA * (1 - spasmi())
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); const fyrr = ST.t; if (ST.t >= 0) ST.t = Math.min(14.5, Math.max(ST.t, Math.min(ST.stopp, ST.t + dt)))
    u.sp.value = spasmi(); u.sar.value = ST.t < 0 ? 0 : Math.min(1, ST.t * 3) * (1 - 0.18 * net()) * (1 - mjuk(0, 0.4, ST.leyst)); ST.leki = ST.t < 0 || ST.leyst > 0 ? 0 : Math.min(1, ST.t * 2) * (1 - 0.35 * (spasmi() / 0.26)) * (1 - 0.8 * tappi()) * (1 - net()); if (ST.t > fyrr && ST.t < 14.4) ST.tap += ST.leki * dt
    if (nm.current) { const n = net(); nm.current.visible = n > 0.02; nm.current.position.y = botn() - 0.03; nm.current.scale.set(1.15 * (1 - 0.14 * mjuk(12.5, 14.4, ST.t)), Math.max(0.01, n), 1.15 * (1 - 0.14 * mjuk(12.5, 14.4, ST.t))); (nm.current.material as THREE.MeshPhysicalMaterial).opacity = Math.min(1, n * 1.4) }
    if (kol.current) { kol.current.visible = ST.t > 0 && ST.leyst < 0.2; kol.current.position.y = botn() - 0.36 }
  })
  return (
    <group>
      {veggur.map((q, i) => <mesh key={i} geometry={q} material={efni[i]} raycast={() => null} />)}
      <mesh ref={kol} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[SAR + 0.02, 0.1, 14, 60]} /><meshPhysicalMaterial color="#f2e2c4" roughness={0.7} /></mesh>
      <Agnir n={150} litur="#c4202a" ljos={0.2} f={(i, t, o) => {
        const u0 = (slembi(i) + t * (0.075 + slembi(i, 1) * 0.025)) % 1, a = slembi(i, 2) * 6.283, r = Math.sqrt(slembi(i, 3)) * (RA - 0.38), x = -8 + u0 * 16, k = threng(x); let y = Math.cos(a) * r * k, z = Math.sin(a) * r * k
        if (z > 1.1) z = 1.1; const lekur = slembi(i, 5) < 0.36 * ST.leki && x > -0.2; o.rotation.set(t * 0.7 + i, i, t * 0.5)
        if (lekur) { const q = Math.min(1, (x + 0.2) / 6), sx = (slembi(i, 6) - 0.5) * 0.7, sz = (slembi(i, 7) - 0.5) * 0.6; const inn = Math.min(1, q * 7), n = Math.max(0, q - 0.14); o.position.set(lerp(x < 0.3 ? x : 0.3, sx, inn) + sx * n * 3, lerp(y, botn() - 0.2, inn) - n * 7, lerp(z, sz, inn) + sz * n * 2); o.scale.setScalar(0.24 * (1 - mjuk(0.5, 0.75, q))); return }
        o.position.set(x, y, z); if (tappi() + net() > 0.2 && Math.abs(x) < 1.2 && y < botn() + 0.95) o.position.y = lerp(y, botn() + 1.05, 1 - Math.abs(x) / 1.2); o.scale.setScalar(0.24 * Math.min(1, u0 / 0.05, (1 - u0) / 0.05))
      }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
      <Agnir n={90} litur="#e6b8f2" ljos={0.35} f={(i, t, o) => {
        const f = fl[i], T = tappi(), k = mjuk(f.t * 0.8, f.t * 0.8 + 0.2, T), u0 = (slembi(i, 21) + t * 0.09) % 1, x = -8 + u0 * 16, a = slembi(i, 22) * 6.283, r = Math.sqrt(slembi(i, 23)) * (RA - 0.3), q = threng(x)
        if (i > 34 && k <= 0) return false; o.position.set(lerp(x, f.x, k), lerp(Math.cos(a) * r * q, botn() + f.y, k), lerp(Math.min(1.1, Math.sin(a) * r * q), f.z, k)); o.rotation.set(i + t * (1 - k), i * 2, t * 0.4 * (1 - k)); const v = 1 + 0.25 * k; o.scale.set(0.12 * v, 0.12 * v, 0.12)
      }}><primitive object={g.flaga} attach="geometry" /></Agnir>
      <mesh ref={nm} geometry={thraedir}><meshPhysicalMaterial color="#fbe7b8" emissive="#e8b860" emissiveIntensity={0.35} roughness={0.4} transparent /></mesh>
      <Agnir n={16} litur="#b81a24" ljos={0.2} f={(i, _t, o) => { const n = mjuk(0.15 + slembi(i, 31) * 0.5, 0.5 + slembi(i, 31) * 0.5, net()); if (n <= 0) return false; const a = i * 2.4, r = 0.2 + slembi(i, 32) * 0.55; o.position.set(Math.cos(a) * r, botn() + 0.18 + slembi(i, 33) * 0.4, Math.sin(a) * r * 0.8); o.rotation.set(i, i * 1.7, 0); o.scale.setScalar(0.2 * n) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
      <Merki position={[-3.4, 1.72, -0.5]} texti="Æðaþel" flokkur="daufur" /><Merki position={[4.3, 2.28, -0.4]} texti="Sléttur vöðvi" flokkur="daufur" />
      <Merki position={[0.9, -1.35, 0.6]} hlid={56} flokkur="lina" texti="Blóðflögutappi" breyta={(e) => { e.style.opacity = tappi() > 0.25 ? '1' : '0' }} /><Merki position={[-0.7, -1.2, 0.6]} hlid={-56} flokkur="lina" texti="Fíbrínþræðir" breyta={(e) => { e.style.opacity = net() > 0.3 ? '1' : '0' }} />
    </group>
  )
}

/* ---------- Blóðflokkar ---------- */
export type Flokkur = { a: boolean; b: boolean; d: boolean }
export const GJ = { t: 0 }
export function Blodgjof({ gjafi, thegi, keyrsla }: { gjafi: Flokkur | null; thegi: Flokkur; keyrsla: string }) {
  const g = useGeo(), mA = !thegi.a, mB = !thegi.b, rekst = !!gjafi && ((gjafi.a && mA) || (gjafi.b && mB)), st = useRef({ rekst }); st.current = { rekst }
  useEffect(() => { GJ.t = 0 }, [keyrsla])
  const yy = useMemo(() => { const c = (a: P3, b: P3) => new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(...a), new THREE.Vector3(...b)), 1, 0.055, 10); return mergeGeometries([c([0, -0.3, 0], [0, 0.02, 0]), c([0, 0, 0], [0.2, 0.26, 0]), c([0, 0, 0], [-0.2, 0.26, 0]), new THREE.SphereGeometry(0.07, 12, 8).translate(0.2, 0.28, 0), new THREE.SphereGeometry(0.07, 12, 8).translate(-0.2, 0.28, 0)].map((q) => { q.deleteAttribute('uv'); return q }))! }, [])
  const N = 11, korn = useMemo(() => Array.from({ length: N }, (_, i) => { const a = i * 2.4, r = 0.75 * Math.sqrt(i + 0.4); return { fra: [(slembi(i, 1) - 0.5) * 8.6, (slembi(i, 2) - 0.5) * 5.6, (slembi(i, 3) - 0.5) * 2.4] as P3, til: [Math.cos(a) * r, Math.sin(a) * r * 0.9, (slembi(i, 4) - 0.5) * 1.1] as P3, s: slembi(i, 5) * 6 } }), [])
  const yf = useMemo(() => { const P: { p: THREE.Vector3; n: THREE.Vector3 }[] = [], q = g.raudkorn.attributes.position, m = g.raudkorn.attributes.normal; for (let i = 0; i < 27; i++) { const k = Math.floor(((i + 0.5) / 27) * q.count); P.push({ p: new THREE.Vector3().fromBufferAttribute(q, k), n: new THREE.Vector3().fromBufferAttribute(m, k) }) } return P }, [g])
  const fylki = useRef(Array.from({ length: N }, () => new THREE.Matrix4())), v = useMemo(() => ({ o: new THREE.Object3D(), q: new THREE.Quaternion(), Y: new THREE.Vector3(0, 1, 0), a: new THREE.Vector3() }), [])
  const k = () => (st.current.rekst ? mjuk(1.2, 4, GJ.t) : 0), ry = () => (st.current.rekst ? mjuk(4.6, 7, GJ.t) : 0)
  useFrame((_, dt) => { GJ.t += Math.min(dt, 0.05) })
  const vakar = (gerd: 0 | 1 | 2, litur: string, geo: React.ReactNode) => <Agnir n={N * 9} litur={litur} ljos={0.45} f={(i, _t, o) => { const c = Math.floor(i / 9), p = yf[(i % 9) * 3 + gerd], r = c < 5 ? ry() : 0; if (r > 0.9) return false; v.a.copy(p.p).addScaledVector(p.n, 0.06).applyMatrix4(fylki.current[c]); o.position.copy(v.a); v.q.setFromUnitVectors(v.Y, p.n); o.quaternion.setFromRotationMatrix(fylki.current[c]).multiply(v.q); o.scale.setScalar(1 - r) }}>{geo}</Agnir>
  const motef = (gerd: 0 | 1, litur: string) => <Agnir n={26} litur={litur} ljos={0.4} f={(i, t, o) => { const K = gjafi && (gerd ? gjafi.b : gjafi.a) ? k() : 0, a = korn[i % N], x0 = (slembi(i, 41 + gerd) - 0.5) * 9.5, y0 = (slembi(i, 43 + gerd) - 0.5) * 6.4, z0 = (slembi(i, 45 + gerd) - 0.5) * 3; const b = korn[(i * 3 + 1) % N], mx = (a.til[0] + b.til[0]) / 2, my = (a.til[1] + b.til[1]) / 2; o.position.set(lerp(x0 + 0.25 * Math.sin(t * 0.7 + i), mx + (slembi(i, 47) - 0.5) * 0.7, K), lerp(y0 + 0.25 * Math.cos(t * 0.6 + i * 2), my + (slembi(i, 48) - 0.5) * 0.7, K), lerp(z0, 0.85 * (slembi(i, 49) - 0.2), K)); o.rotation.set(slembi(i, 50) * 3 + t * 0.2 * (1 - K), i, i * 2 + t * 0.3 * (1 - K)); o.scale.setScalar(1.15) }}><primitive object={yy} attach="geometry" /></Agnir>
  return (
    <group>
      <Agnir n={N} litur="#c4202a" ljos={0.2} f={(i, t, o) => { if (!gjafi) return false; const c = korn[i], K = k(), inn = mjuk(0, 1.1, GJ.t), r = i < 5 ? ry() : 0; o.position.set(lerp(c.fra[0] + 0.3 * Math.sin(t * 0.4 + c.s), c.til[0], K), lerp(c.fra[1] + 0.3 * Math.cos(t * 0.35 + c.s) + 7 * (1 - inn), c.til[1], K), lerp(c.fra[2], c.til[2], K)); o.rotation.set(0.7 + 0.5 * Math.sin(c.s) + t * 0.12 * (1 - K), c.s + t * 0.15 * (1 - K), 0); const s = 0.82 * (r < 0.25 ? 1 + r * 0.5 : Math.max(0, 1.12 - (r - 0.25) * 1.6)); o.scale.setScalar(s); o.updateMatrix(); fylki.current[i].copy(o.matrix) }}><primitive object={g.raudkorn} attach="geometry" /></Agnir>
      {gjafi?.a && vakar(0, '#ffc45a', <coneGeometry args={[0.1, 0.2, 4]} />)}{gjafi?.b && vakar(1, '#7fd0ff', <sphereGeometry args={[0.085, 16, 12]} />)}{gjafi?.d && vakar(2, '#b8f07a', <boxGeometry args={[0.13, 0.15, 0.13]} />)}
      {mA && motef(0, '#ff9a3a')}{mB && motef(1, '#4a9fff')}
      <Agnir n={150} litur="#ff5a52" r={0.04} ljos={0.6} f={(i, _t, o) => { const r = ry(); if (r <= 0.12) return false; const c = korn[i % 5], a = slembi(i, 61) * 6.283, z = slembi(i, 62) * 2 - 1, q = 0.4 + r * (1 + slembi(i, 63) * 2.4); o.position.set(c.til[0] + Math.cos(a) * q, c.til[1] + Math.sin(a) * q, z * q * 0.6); o.scale.setScalar(1.2 - r * 0.6) }} />
      {gjafi && <Merki position={[0, 3.5, 0]} texti={rekst ? 'Kornin kekkjast og rofna' : 'Engin kekkjun'} flokkur={rekst ? 'fremst' : 'daufur'} breyta={(e) => { e.style.opacity = GJ.t > (st.current.rekst ? 3.4 : 1.6) ? '1' : '0' }} />}
    </group>
  )
}
