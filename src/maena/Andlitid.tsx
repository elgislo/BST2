import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useNet, type P3 } from '../sjukdomar/Senur'
import { mjuk } from '../svid/Leiksvid'
import { vefjaefni } from '../svid/vefur'

/** Svipurinn á hverju augnabliki. Fyrra gildið er alltaf hægri hlið sjúklingsins, sem er vinstra megin á skjánum. */
export interface Svipur { /** Augnaráð í radíönum: [til vinstri, upp] */ h: [number, number]; v: [number, number]; /** 0 opið, 1 lokað */ lok: [number, number]; /** 1 þröngt, 3 vítt */ op: [number, number]; bros: [number, number]; brun: [number, number]; /** Slappt andlit */ sig: [number, number]; /** Tungan: [hversu langt út, til vinstri] */ tunga: [number, number] }
export const svipur = (): Svipur => ({ h: [0, 0], v: [0, 0], lok: [0, 0], op: [1.7, 1.7], bros: [0, 0], brun: [0, 0], sig: [0, 0], tunga: [0, 0] })
const HUDLIT = { a: '#c08e7a', b: '#ae7c69', tid: 0.12, hryf: 0, gljai: 0.3 }
/* Vöðvar andlitsins færa húðina. Hrukkurnar á enninu sjást aðeins þegar ennisvöðvinn togar. */
const FAERSLA = `uniform vec2 uBros,uBrun,uSig;uniform float uOp;varying vec3 vQ;
float r2(float a){return a*a;}
vec3 faersla(vec3 p){float f=smoothstep(2.,5.,p.z),s=smoothstep(-.6,.6,p.x),x=abs(p.x),h=p.x<0.?-1.:1.;if(f<=0.)return vec3(0.);
 float br=mix(uBros.x,uBros.y,s),bn=mix(uBrun.x,uBrun.y,s),sg=mix(uSig.x,uSig.y,s);
 float mv=exp(-r2((x-2.5)/1.5)-r2((p.y+5.1)/1.25)),kv=exp(-r2((x-4.)/1.8)-r2((p.y+2.7)/1.7)),bv=exp(-r2((x-2.9)/2.4)-r2((p.y-3.)/1.05)),av=exp(-r2((x-4.2)/2.6)-r2((p.y+5.8)/2.6));
 vec3 d=br*(mv*vec3(h*.75,.62,-.35)+kv*vec3(h*.12,.35,.32));
 d+=bn*bv*vec3(0.,.75,.05);d+=sg*(mv*vec3(-h*.14,-.66,0.)+av*vec3(0.,-.28,-.05)-bv*vec3(0.,.3,0.));
 d.y-=uOp*.75*exp(-r2(p.x/2.6)-r2((p.y+6.1)/.8));return d*f;}`
function hudefni() {
  const m = vefjaefni(HUDLIT), f = m.onBeforeCompile, u = { uBros: { value: new THREE.Vector2() }, uBrun: { value: new THREE.Vector2() }, uSig: { value: new THREE.Vector2() }, uOp: { value: 0 } }
  m.customProgramCacheKey = () => 'svipur'
  m.onBeforeCompile = (s, r) => {
    f.call(m, s, r); Object.assign(s.uniforms, u)
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${FAERSLA}`).replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
{vec3 a=normalize(cross(objectNormal,abs(objectNormal.y)<.9?vec3(0.,1.,0.):vec3(1.,0.,0.))),b=cross(objectNormal,a);float e=.12;vec3 d0=faersla(position);objectNormal=normalize(cross(a*e+faersla(position+a*e)-d0,b*e+faersla(position+b*e)-d0));}`).replace('#include <begin_vertex>', '#include <begin_vertex>\nvQ=position;transformed+=faersla(position);')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vQ;uniform vec2 uBros,uBrun;').replace('#include <color_fragment>', `#include <color_fragment>
{float s=smoothstep(-.6,.6,vQ.x),x=abs(vQ.x),z=smoothstep(4.,6.,vQ.z),bn=mix(uBrun.x,uBrun.y,s),br=mix(uBros.x,uBros.y,s);
float w=smoothstep(4.,4.9,vQ.y)*(1.-smoothstep(7.6,8.8,vQ.y))*(1.-smoothstep(3.4,5.2,x));float l=pow(.5+.5*sin(vQ.y*5.4+.5*cos(vQ.x*.9)),5.);diffuseColor.rgb*=1.-.42*bn*w*l*z;
vec2 a=vec2(1.95,-2.7),b=vec2(3.75,-5.6),q=vec2(x,vQ.y);float t=clamp(dot(q-a,b-a)/dot(b-a,b-a),0.,1.);float d=length(q-mix(a,b,t)-vec2(.28*sin(t*3.14),0.));diffuseColor.rgb*=1.-.4*br*z*exp(-d*d*22.)*(1.-.6*t);}`)
  }
  return { m, u }
}
/** Höfuð með svipbrigðum. f er kallað í hverjum ramma og skilar svipnum. */
export function Andlitid({ f }: { f: (dt: number) => Svipur }) {
  const g = useNet('hofud'), e = useMemo(hudefni, []), lokefni = useMemo(() => vefjaefni(HUDLIT), []), aug = useRef<(THREE.Group | null)[]>([]), lok = useRef<(THREE.Mesh | null)[]>([]), op = useRef<(THREE.Mesh | null)[]>([]), tunga = useRef<THREE.Group>(null), fall = useRef(f)
  fall.current = f
  const [kupa, tg] = useMemo(() => { const t = new THREE.SphereGeometry(1, 40, 30); t.scale(1.35, 0.5, 2.9); t.translate(0, 0, 2.2); return [new THREE.SphereGeometry(1.36, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), t] }, []), te = useMemo(() => vefjaefni({ a: '#d87c7a', b: '#a04e54', tid: 2.4, hryf: 0.05, gljai: 0.8 }), [])
  useFrame((_, dt) => {
    const s = fall.current(Math.min(dt, 0.05)); e.u.uBros.value.set(...s.bros); e.u.uBrun.value.set(...s.brun); e.u.uSig.value.set(...s.sig); e.u.uOp.value = s.tunga[0]
    ;[s.h, s.v].forEach((a, i) => {
      aug.current[i]?.rotation.set(-a[1], a[0], 0); const k = s.lok[i], e1 = lok.current[i * 2], e2 = lok.current[i * 2 + 1], p = op.current[i]
      if (e1) e1.rotation.x = -0.35 + 0.88 * k - 0.35 * a[1] * (1 - k); if (e2) e2.rotation.x = 3.54 - 0.12 * k - 0.2 * a[1] * (1 - k); if (p) p.scale.set(s.op[i], 1, s.op[i])
    })
    if (tunga.current) { tunga.current.visible = s.tunga[0] > 0.02; tunga.current.position.set(0, -5.2, 5.4 + 4.1 * s.tunga[0]); tunga.current.rotation.set(0.24 * s.tunga[0], s.tunga[1], 0) }
  })
  return <group><mesh geometry={g.hud} material={e.m} raycast={() => null} /><mesh geometry={g.eyru} material={lokefni} raycast={() => null} />
    {([[-3.1, 0], [3.1, 1]] as const).map(([x, i]) => <group key={x} position={[x, 1.05, 7.05]}>
      <group ref={(q) => { aug.current[i] = q }}>
        <mesh raycast={() => null}><sphereGeometry args={[1.22, 40, 32]} /><meshPhysicalMaterial color="#ddd3cd" roughness={0.35} clearcoat={0.6} envMapIntensity={0.3} /></mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><sphereGeometry args={[1.235, 40, 14, 0, Math.PI * 2, 0, 0.5]} /><meshPhysicalMaterial color="#3a8a90" roughness={0.25} clearcoat={1} envMapIntensity={0.3} /></mesh>
        <group rotation={[Math.PI / 2, 0, 0]}><mesh ref={(q) => { op.current[i] = q }} raycast={() => null}><sphereGeometry args={[1.255, 40, 10, 0, Math.PI * 2, 0, 0.125]} /><meshPhysicalMaterial color="#0a060a" roughness={0.25} clearcoat={1} envMapIntensity={0.3} /></mesh></group>
      </group>
      {[0, 1].map((j) => <mesh key={j} ref={(m) => { lok.current[i * 2 + j] = m }} geometry={kupa} material={lokefni} raycast={() => null} />)}
    </group>)}
    <group ref={tunga}><mesh geometry={tg} material={te} raycast={() => null} /></group></group>
}

/* ---------- Kokið séð inn um opinn munn ---------- */
const net = (n: number, k: number, F: (a: number, b: number) => P3) => {
  const P: number[] = [], V: number[] = [], I: number[] = []
  for (let i = 0; i <= n; i++) for (let j = 0; j <= k; j++) { P.push(...F(i / n, j / k)); V.push(i / n, j / k) }
  for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) { const a = i * (k + 1) + j, b = a + k + 1; I.push(a, b, a + 1, b, b + 1, a + 1) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(V, 2)); g.setIndex(I); g.computeVertexNormals(); return g
}
/** Bogi með tveimur súlum. b fer frá ytri brún að neðri brún gómsins og bungar fram á við. */
const bogi = (r0: number, r1: number, z: number) => net(90, 18, (a, b) => { const w = Math.PI * a, r = r0 + (r1 - r0) * b, c = -Math.cos(w), s = Math.sin(w); return [c * r * 1.05, s * r * 0.92 - (s < 0.35 ? (0.35 - s) * 5 * (0.2 + 0.8 * b) : 0) - 0.2, z + 0.32 * Math.sin(b * Math.PI) - 0.25 * b] })
function kokhlutar() {
  const m = vefjaefni({ a: '#cf6a68', b: '#96404a', tid: 1.4, hryf: 0.05, gljai: 0.9, tvihlida: true }), g0 = m.onBeforeCompile, U = { uL: { value: new THREE.Vector2() } }
  m.customProgramCacheKey = () => 'gomur'
  m.onBeforeCompile = (s, r) => { g0.call(m, s, r); Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform vec2 uL;').replace('#include <begin_vertex>', '#include <begin_vertex>\n{float k=uv.y,x=position.x,q=(abs(x)-.75)/1.05,l=mix(uL.x,uL.y,smoothstep(-.5,.5,x));transformed.y+=l*.85*k*exp(-q*q);transformed.x+=(uL.y-uL.x)*.42*k*exp(-x*x*.6);}') }
  const t = new THREE.SphereGeometry(1, 60, 40); t.scale(2.15, 0.95, 2.6)
  const uf = new THREE.CapsuleGeometry(0.2, 0.42, 12, 24); uf.translate(0, -0.3, 0)
  const varir = new THREE.TorusGeometry(3.35, 0.42, 24, 110); varir.scale(1, 0.93, 1)
  const tennur = [1, -1].flatMap((s) => Array.from({ length: 10 }, (_, i) => { const w = ((i - 4.5) / 10) * 1.75, g = new THREE.CapsuleGeometry(0.24, 0.34, 8, 16); g.scale(i > 2 && i < 7 ? 1.12 : 0.95, 1, 0.6); g.rotateZ(-w * s); g.translate(Math.sin(w) * 2.95, s * Math.cos(w) * 2.72, 0.05); return g }))
  return { m, U, gomur: bogi(3.3, 1.42, -0.9), aftari: bogi(2.6, 1.15, -1.7), t, uf, varir, tennur, veggur: new THREE.CircleGeometry(3.3, 60), v: vefjaefni({ a: '#8a3038', b: '#5a1a26', tid: 1.6, hryf: 0.06, gljai: 0.9, tvihlida: true }), tu: vefjaefni({ a: '#d88080', b: '#a85a60', tid: 3, hryf: 0.06, gljai: 0.6 }), va: vefjaefni({ a: '#b8646a', b: '#944a54', tid: 1.2, hryf: 0.03, gljai: 0.6 }), to: vefjaefni({ a: '#eee6d4', b: '#c8b894', tid: 2, hryf: 0.003, gljai: 0.8 }) }
}
/** Gómurinn. Fyrra gildið segir hve mikið hægri hliðin lyftist og það seinna sú vinstri, frá 0 til 1. */
export function Kokid({ f }: { f: () => [number, number] }) {
  const u = useRef<THREE.Group>(null), fall = useRef(f), E = useMemo(kokhlutar, [])
  fall.current = f
  useFrame(() => { const [h, v] = fall.current(); E.U.uL.value.set(h, v); if (u.current) { u.current.position.set((v - h) * 0.42, 1.02 + 0.25 * (h + v), -0.95); u.current.rotation.z = (v - h) * 0.35 } })
  return <group><mesh geometry={E.veggur} material={E.v} position={[0, 0, -2.6]} raycast={() => null} /><mesh geometry={E.aftari} material={E.v} raycast={() => null} /><mesh geometry={E.gomur} material={E.m} raycast={() => null} /><group ref={u}><mesh geometry={E.uf} material={E.tu} raycast={() => null} /></group>
    <mesh geometry={E.t} material={E.tu} position={[0, -2.35, -0.3]} raycast={() => null} /><mesh geometry={E.varir} material={E.va} position={[0, 0, 0.35]} raycast={() => null} />{E.tennur.map((g, i) => <mesh key={i} geometry={g} material={E.to} raycast={() => null} />)}</group>
}

/* ---------- Axlir og háls ---------- */
function bolefni() {
  const m = vefjaefni({ a: '#c08e7a', b: '#ae7c69', tid: 1.2, hryf: 0, gljai: 0.3 }), g0 = m.onBeforeCompile, U = { uL: { value: new THREE.Vector2() }, uS: { value: 0 } }
  m.transparent = true; m.customProgramCacheKey = () => 'axlir'
  m.onBeforeCompile = (s, r) => {
    g0.call(m, s, r); Object.assign(s.uniforms, U)
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform vec2 uL;uniform float uS;').replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n{float a=uS*smoothstep(5.25,6.15,position.y);mat2 R=mat2(cos(a),-sin(a),sin(a),cos(a));objectNormal.xz=R*objectNormal.xz;}').replace('#include <begin_vertex>', `#include <begin_vertex>
{float a=uS*smoothstep(5.25,6.15,position.y);mat2 R=mat2(cos(a),-sin(a),sin(a),cos(a));transformed.xz=R*transformed.xz;float x=abs(position.x),k=position.x<0.?uL.x:uL.y,l=smoothstep(.45,1.4,x)*smoothstep(-1.5,1.,position.y+2.*max(0.,x-1.2))*(1.-smoothstep(5.6,6.2,position.y));transformed.y+=k*l*.6;transformed.x-=sign(position.x)*k*l*.14;}`)
    s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'diffuseColor.a*=smoothstep(1.,2.6,vO.y);\n#include <opaque_fragment>')
  }
  return { m, U }
}
/** l lyftir hægri og vinstri öxl og s snýr höfðinu, jákvætt til vinstri. */
export function Axlirnar({ f }: { f: () => { l: [number, number]; s: number } }) {
  const g = useNet('likami'), fall = useRef(f), e = useMemo(bolefni, [])
  fall.current = f
  useFrame(() => { const s = fall.current(); e.U.uL.value.set(...s.l); e.U.uS.value = s.s })
  return <mesh geometry={g.hud} material={e.m} raycast={() => null} />
}
/** Púls sem rís og fellur einu sinni á bilinu a til b. */
export const puls = (t: number, a: number, b: number, m = 0.35) => mjuk(a, a + m, t) * (1 - mjuk(b - m, b, t))
