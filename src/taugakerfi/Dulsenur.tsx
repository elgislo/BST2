/** Senurnar í Dul: hjartað og æðin með tónninn stilltan, og líkaminn sem rís upp. */
import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import Kroppur, { type KroppStada } from '../heim/Kroppur'
import { astand, klukka, tif } from '../hjarta/hringur'
import { Aed, Hluti, ror } from '../lifur/efni'
import { useMjukt, useNet, type P3 } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { HR } from '../svid/hradi'
import { mjuk, slembi } from '../svid/Leiksvid'

export const DRIFL = '#ff8a4a', SEFL = '#58b6ff'
const TAKT = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.35 : 1

/** Jafnt dreifðir punktar eftir ferli, svo boðin renni á jöfnum hraða. */
const punktar = (p: P3[], n: number) => new THREE.CatmullRomCurve3(p.map((x) => new THREE.Vector3(...x)), false, 'centripetal').getSpacedPoints(n)

/** Boð sem renna eftir taug. magn er 0 til 1 og ræður fjöldanum. */
function Bod({ p, litur, magn, n = 16, r = 0.085 }: { p: P3[]; litur: string; magn: number; n?: number; r?: number }) {
  const k = useMemo(() => punktar(p, 140), [p]), m = useMjukt(magn, 3), t = useRef(0)
  useFrame((_, dt) => { if (!HR.stopp) t.current += Math.min(dt, 0.05) * 0.2 * TAKT })
  return <Agnir n={n} litur={litur} ljos={1.5} r={r} f={(i, _t, o) => {
    if (((i * 5) % n) / n >= m.current - 0.01) return false
    const u = ((i / n + t.current) % 1) * 139, a = Math.floor(u)
    o.position.copy(k[a]).lerp(k[a + 1], u - a)
    o.scale.setScalar(Math.min(1, (u / 139) * 12, (1 - u / 139) * 12))
  }} />
}

/* ---------- Hjartað ---------- */
const VAGUS: P3[] = [[-2.5, 5, 0.6], [-2.25, 3.6, 0.8], [-1.75, 2.4, 0.95], [-1.3, 1.5, 1.15], [-1.05, 0.75, 1.2]]
const VAGUS_OFAN: P3[] = [VAGUS[0], [-2.37, 4.3, 0.7], [-2.27, 3.75, 0.78]]
const KEDJA: P3[] = [[3.4, 4.6, -0.2], [3.35, 3, 0], [3.2, 2.1, 0.4], [2.4, 1.2, 1.1], [1.5, 0.45, 1.5], [0.95, 0.1, 1.5]]

/** Hjartað með flökkutaug og driftaug. drif og sef eru virknin í hvorri taug, 0 til 1. */
export function Tonhjarta({ drif, sef, takt, klippt }: { drif: number; sef: number; takt: number; klippt: boolean }) {
  const g = useNet('liffaeri'), r = useRef<THREE.Group>(null)
  const geo = useMemo(() => ({
    v: ror(VAGUS, 0.13, 90, 16),
    vk: mergeGeometries([ror(VAGUS_OFAN, 0.13, 40, 16), ror([[-1.88, 2.7, 0.9], [-1.65, 2.2, 1], VAGUS[3], VAGUS[4]], 0.13, 40, 16)])!,
    k: ror(KEDJA, 0.13, 100, 16),
    kedja: ror([[3.4, 5.2, -0.5], [3.4, 4.6, -0.2], [3.35, 1.5, -0.3], [3.35, -2.6, -0.5]], 0.1, 60, 14),
    hn: mergeGeometries([4.4, 2.75, 1, -0.8].map((y) => { const s = new THREE.SphereGeometry(1, 26, 20); s.scale(0.27, 0.42, 0.25); s.translate(3.37, y, y > 3 ? -0.15 : -0.1); return s }))!,
  }), [])
  useEffect(() => () => { klukka.pulsslog = 75 }, [])
  useFrame((_, dt) => {
    tif(HR.stopp ? 0 : dt)
    klukka.pulsslog += (takt - klukka.pulsslog) * Math.min(1, dt * 1.6)
    r.current?.scale.setScalar(3.6 * (1 - (0.045 + 0.04 * drif) * astand().hvolf))
  })
  return <group>
    <group ref={r} position={[0, -0.6, 0]}><group position={[-0.214, -3.769, -0.334]}><Hluti geo={g.hjarta} gerd={{ a: '#c8383c', b: '#7c1a22', tid: 7, hryf: 0.02, gljai: 0.6 }} /></group></group>
    <Hluti key={klippt ? 'klippt' : 'heil'} geo={klippt ? geo.vk : geo.v} gerd={{ a: '#2f7fc0', b: '#1c4a78', tid: 4 }} />
    <Hluti geo={geo.k} gerd={{ a: '#c05a34', b: '#7a3018', tid: 4 }} />
    <Hluti geo={geo.kedja} gerd={{ a: '#d89a5a', b: '#96602c', tid: 4 }} />
    <Hluti geo={geo.hn} gerd={{ a: '#e8a868', b: '#a4622e', tid: 4 }} />
    <Bod p={klippt ? VAGUS_OFAN : VAGUS} litur={SEFL} magn={klippt ? 0.2 : sef} r={0.17} />
    <Bod p={KEDJA} litur={DRIFL} magn={drif} r={0.17} />
  </group>
}

/* ---------- Æðin ---------- */
const AN = 90, AM = 44, AL = 9.4, AH = Math.PI * 1.3, AH0 = Math.PI * 0.62
const AETAUG: P3[] = [[5.6, 4.7, 0.4], [4.2, 3.6, 0.9], [2.6, 3, 1.2], [0.5, 2.85, 1.35], [-1.8, 2.8, 1.4], [-4, 2.8, 1.3]]
const innri = (v: number) => 0.35 + 1.45 * v

/** Opin hálfrör með ytra og innra borði og lokuðum brúnum. Punktarnir eru settir jafnóðum. */
function halfror() {
  const g = new THREE.BufferGeometry(), I: number[] = [], w = AM + 1, o = (AN + 1) * w
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(o * 6), 3))
  g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(o * 4), 2))
  for (let i = 0; i < AN; i++) for (let j = 0; j < AM; j++) { const a = i * w + j, b = a + w; I.push(a, b, a + 1, b, b + 1, a + 1, a + o, a + 1 + o, b + o, b + o, a + 1 + o, b + 1 + o) }
  for (let i = 0; i < AN; i++) for (const j of [0, AM]) { const a = i * w + j, b = a + w; if (j) I.push(a, b, a + o, b, b + o, a + o); else I.push(a, a + o, b, b, a + o, b + o) }
  for (let j = 0; j < AM; j++) for (const i of [0, AN]) { const a = i * w + j; if (i) I.push(a, a + o, a + 1, a + 1, a + o, a + 1 + o); else I.push(a, a + 1, a + o, a + 1, a + 1 + o, a + o) }
  g.setIndex(I)
  return g
}
/** Taugin með hnúðum þar sem hún losar boðefnið. */
function hnudataug() {
  const g = ror(AETAUG, 0.1, 160, 14), u = g.attributes.uv, p = g.attributes.position, n = g.attributes.normal
  for (let i = 0; i < p.count; i++) { const h = u.getX(i) * 10, b = h > 4 ? 0.16 * Math.max(0, Math.sin(h * 4)) ** 4 : 0; p.setXYZ(i, p.getX(i) + n.getX(i) * b, p.getY(i) + n.getY(i) * b, p.getZ(i) + n.getZ(i) * b) }
  g.computeVertexNormals()
  return g
}
/** Slagæðlingur með hringvöðva og driftaug. vidd er hlutfall af mestu vídd. */
export function Tonaed({ drif, vidd }: { drif: number; vidd: number }) {
  const v = useMjukt(vidd, 1.6), sid = useRef(-1), lag = useMemo(() => [halfror(), halfror()], []), taug = useMemo(hnudataug, [])
  useFrame(() => {
    const V = v.current
    if (Math.abs(V - sid.current) < 0.001) return
    sid.current = V
    // Vöðvinn heldur flatarmáli sínu, svo veggurinn þykknar þegar æðin þrengist.
    const r0 = innri(V), th = Math.sqrt(r0 * r0 + 1.5) - r0, w = AM + 1, o = (AN + 1) * w
    lag.forEach((q, L) => {
      const p = q.attributes.position as THREE.BufferAttribute, a0 = L ? r0 + 0.1 : r0, a1 = L ? r0 + 0.1 + th : r0 + 0.1
      for (let i = 0; i <= AN; i++) for (let j = 0; j <= AM; j++) {
        const x = -AL / 2 + (AL * i) / AN, h = AH0 + (AH * j) / AM, b = L ? 0.09 * Math.abs(Math.sin(x * 3.2)) ** 0.6 : 0, k = i * w + j
        p.setXYZ(k, x, Math.sin(h) * (a1 + b), Math.cos(h) * (a1 + b)); p.setXYZ(k + o, x, Math.sin(h) * a0, Math.cos(h) * a0)
      }
      p.needsUpdate = true; q.computeVertexNormals(); q.computeBoundingSphere()
    })
  })
  return <group>
    <Hluti geo={lag[1]} gerd={{ a: '#c0605a', b: '#7e2e30', tid: 3, hryf: 0.03, tvihlida: true }} />
    <Hluti geo={lag[0]} gerd={{ a: '#f0a898', b: '#c4685e', tid: 3, hryf: 0.01, gljai: 0.8, tvihlida: true }} />
    <Agnir n={70} litur="#d8323a" ljos={0.25} f={(i, t, o) => {
      if (slembi(i, 3) > 0.22 + 0.85 * v.current) return false
      const u = (slembi(i) + t * 0.09 * TAKT) % 1, a = slembi(i, 1) * 6.28, q = Math.sqrt(slembi(i, 2)) * Math.max(0, innri(v.current) - 0.24)
      o.position.set(-AL / 2 + u * AL, Math.sin(a) * q, Math.cos(a) * q); o.rotation.set(i, i * 2 + t * 0.4, 0)
      o.scale.setScalar(Math.min(1, u * 12, (1 - u) * 12))
    }}><cylinderGeometry args={[0.21, 0.21, 0.075, 20]} /></Agnir>
    <Hluti geo={taug} gerd={{ a: '#d0683c', b: '#7a3018', tid: 4 }} />
    <Bod p={AETAUG} litur={DRIFL} magn={drif} n={22} r={0.15} />
    <Agnir n={110} litur="#ffb52e" ljos={1} r={0.05} f={(i, t, o) => {
      if (slembi(i, 4) > drif) return false
      const u = (slembi(i, 5) + t * 0.35 * TAKT) % 1, ut = innri(v.current) + 0.9
      o.position.set(-4 + 6.6 * slembi(i, 6) + 0.4 * u * (slembi(i, 7) - 0.5), 2.65 + (ut - 2.65) * u, 1.3 - 0.8 * u * slembi(i, 8))
      o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 5))
    }} />
  </group>
}

/* ---------- Að standa upp ---------- */
export interface Uppris { t: number; upp: boolean; nemar: boolean; hall: number; thryst: number; svar: number; drif: number }
export const nyttUppris = (): Uppris => ({ t: 99, upp: false, nemar: true, hall: 1, thryst: 1, svar: 0, drif: 0.3 })
/** 0 liggur, 1 þrýstingurinn fellur, 2 heilinn svarar, 3 jafnvægi, 4 of lítið blóð til heilans. */
export const upprisSkref = (s: Uppris) => (!s.upp ? 0 : s.t < 3.6 ? 1 : s.nemar ? (s.t < 9 ? 2 : 3) : 4)
/** Setur hópinn í rétta stöðu: 1 er liggjandi, 0 er standandi. */
export function reisa(g: THREE.Group | null, hall: number) {
  if (!g) return
  g.rotation.z = (Math.PI / 2) * mjuk(0, 1, hall); g.position.set(-0.4 * hall, -1 * hall, 0)
}
export const NEMASTADIR: P3[] = [[-0.2, 5.85, 0.22], [0.2, 5.85, 0.22], [0.08, 4.62, 0.1]]
const INN: P3[][] = [
  [NEMASTADIR[0], [-0.22, 6.1, 0.12], [-0.12, 6.35, -0.08], [-0.05, 6.45, -0.16]],
  [NEMASTADIR[1], [0.22, 6.1, 0.12], [0.12, 6.35, -0.08], [0.05, 6.45, -0.16]],
  [NEMASTADIR[2], [0.2, 5.1, 0.12], [0.24, 5.9, 0.02], [0.06, 6.42, -0.16]],
]
const UT: P3[][] = [
  [[0, 6.4, -0.2], [0, 5.5, -0.38], [0, 4.6, -0.5], [0.27, 4.5, -0.3], [0.32, 4.2, 0.1], [0.28, 3.95, 0.4]],
  ...[1, -1].map((h): P3[] => [[0, 4.4, -0.52], [0, 2.4, -0.3], [h * 0.27, 2.2, -0.05], [h * 0.35, 1.2, 0], [h * 0.62, 0.2, 0.1], [h * 0.82, -1.6, 0.15], [h * 0.85, -4, 0.05]]),
]

/** Blátt blóð sem safnast í bláæðarnar neðan við hjartað þegar staðið er upp. */
function Blaaed({ s }: { s: React.RefObject<Uppris> }) {
  const g = useNet('aedar')
  const m = useMemo(() => new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { p: { value: 0 } },
    vertexShader: 'uniform float p;varying float y;varying vec3 n,v;void main(){y=position.y;float k=smoothstep(1.5,-6.,y)*p;vec4 q=modelViewMatrix*vec4(position+normal*(.05*k),1.);n=normalize(normalMatrix*normal);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}',
    fragmentShader: 'uniform float p;varying float y;varying vec3 n,v;void main(){float k=smoothstep(1.8,-5.,y)*p;if(k<.02)discard;float f=.45+.55*abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(vec3(.22,.42,1.)*f*1.5,k*.95);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}',
  }), [])
  useEffect(() => () => m.dispose(), [m])
  useFrame(() => { const x = s.current; m.uniforms.p.value = (1 - x.hall) * (1 - 0.55 * x.svar) })
  return <mesh geometry={g.blaaedar} material={m} renderOrder={5} raycast={() => null} />
}
function Straumur({ p, f, litur, n }: { p: P3[]; f: () => number; litur: string; n: number }) {
  const k = useMemo(() => punktar(p, 120), [p])
  return <Agnir n={n} litur={litur} ljos={2.4} r={0.055} f={(i, t, o) => {
    if (((i * 3) % n) / n >= f()) return false
    const u = ((i / n + t * 0.35 * TAKT) % 1) * 119, a = Math.floor(u)
    o.position.copy(k[a]).lerp(k[a + 1], u - a)
  }} />
}
export function Upprisan({ s }: { s: React.RefObject<Uppris> }) {
  const r = useRef<THREE.Group>(null), geo = useMemo(() => ({ inn: INN.map((p) => ror(p, 0.03, 50, 10)), ut: UT.map((p) => ror(p, 0.035, 110, 10)) }), [])
  const st = useMemo<KroppStada>(() => ({ birta: (n) => (n === 'hjarta' ? 1 : n === 'heili' ? 0.75 : 0.08), valid: [], aed: (n) => (n === 'slagaedar' ? [0.55, 0.8] : n === 'blaaedar' ? [0.22, 0.3] : [0, 0]), merki: false }), [])
  useEffect(() => () => { klukka.pulsslog = 75 }, [])
  useFrame((_, dt0) => {
    const dt = HR.stopp ? 0 : Math.min(dt0, 0.05), x = s.current, k = (h: number) => 1 - Math.exp(-dt * h)
    x.t += dt
    x.hall += ((x.upp ? 0 : 1) - x.hall) * k(1.5)
    x.svar += ((x.upp && x.nemar ? mjuk(3.4, 7.6, x.t) : 0) - x.svar) * k(3)
    x.drif = 0.3 + 0.6 * x.svar
    x.thryst += ((x.upp ? 1 - 0.55 * mjuk(0.5, 3.2, x.t) * (1 - 0.9 * x.svar) : 1) - x.thryst) * k(4)
    klukka.pulsslog += (75 + 25 * x.svar - klukka.pulsslog) * k(1.4)
    reisa(r.current, x.hall)
  })
  return <group ref={r}>
    <Kroppur s={st} /><Blaaed s={s} />
    <Agnir n={3} litur="#7fe0b0" ljos={0.9} f={(i, t, o) => { const q = s.current; o.position.set(...NEMASTADIR[i]); o.scale.setScalar(q.nemar ? 1 + 0.3 * q.thryst * Math.abs(Math.sin(t * 4 * TAKT)) : 0.5) }}><sphereGeometry args={[0.085, 20, 14]} /></Agnir>
    {geo.inn.map((g, i) => <Aed key={i} geo={g} litur="#4fc48c" ljos="#ffffff" puls={0} birta={0.8} />)}
    {geo.ut.map((g, i) => <Aed key={i} geo={g} litur={DRIFL} ljos="#ffffff" puls={0} birta={0.75} />)}
    {INN.map((p, i) => <Straumur key={i} p={p} f={() => (s.current.nemar ? s.current.thryst ** 2 : 0)} litur="#aaffd8" n={8} />)}
    {UT.map((p, i) => <Straumur key={i} p={p} f={() => s.current.drif} litur="#ffd0a0" n={14} />)}
  </group>
}
