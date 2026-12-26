import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { vefjaefni } from '../../svid/vefur'
import { Andlit, Eggid, svipur, type Svipur } from './EggAndlit'
import { FJOLDI, FLUG, mj, ROSKINN, thorf, TOPPTIMI } from './egg-likan'
import { buefni, geisli, gulbustaerd, LITIR, RZ, stadur, vinnur, yfirbord, type P2, type Stada } from './egg-svid'

const v = new THREE.Vector3(), w = new THREE.Vector3(), c = new THREE.Vector3()
/** Hnúðótt yfirborð eggjastokksins með skugga undir hverju eggbúi. */
function useStokkefni() {
  return useMemo(() => {
    const m = vefjaefni({ a: '#dd8f8c', b: '#b8606c', tid: 0.95, hryf: 0.05, gljai: 0.55, brun: 0.4 }), f = m.onBeforeCompile, bs = { value: Array.from({ length: FJOLDI }, () => new THREE.Vector4(0, 0, 0, 0)) }
    m.userData.bs = bs; m.customProgramCacheKey = () => 'eggstokkur'
    m.onBeforeCompile = (s, r) => { f.call(m, s, r); s.uniforms.bs = bs; s.fragmentShader = s.fragmentShader.replace('varying vec3 vO;', `varying vec3 vO;uniform vec4 bs[${FJOLDI}];`).replace('#include <map_fragment>', `#include <map_fragment>\nfloat sk=1.;for(int i=0;i<${FJOLDI};i++){float r=bs[i].w;sk*=mix(1.,smoothstep(r*.72,r*1.5+.12,length(vO-bs[i].xyz)),step(.01,r));}diffuseColor.rgb*=mix(vec3(.4,.2,.26),vec3(1.),sk);`) }
    return m
  }, [])
}
const hnudar = (x: number, y: number, z: number) => 1 + 0.028 * Math.sin(x * 3.1 + 1) * Math.sin(y * 3.7) + 0.02 * Math.sin(x * 6.3 + z * 4) * Math.sin(y * 5.9 + 2)
function Stokkur({ L }: { L: Stada }) {
  const u = L.u, m = useStokkefni(), r = useRef<THREE.Group>(null)
  const g = useMemo(() => { const g = new THREE.SphereGeometry(1, 120, 80), p = g.attributes.position; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const k = hnudar(v.x, v.y, v.z); p.setXYZ(i, v.x * u.rx * k, v.y * u.ry * k, v.z * RZ * k) } g.computeVertexNormals(); return g }, [u.rx, u.ry])
  const aedar = useMemo(() => Array.from({ length: 9 }, (_, i) => { const a0 = 2.6 + i * 0.72; let x = Math.cos(a0) * 0.93, y = Math.sin(a0) * 0.93, a = a0 + Math.PI + (slembi(i) - 0.5); const p: THREE.Vector3[] = []; for (let k = 0; k < 9; k++) { const z = yfirbord([x, y]); p.push(new THREE.Vector3(x * u.rx, y * u.ry, z).multiplyScalar(1.004)); a += (slembi(i, k + 2) - 0.5) * 1.3; x += Math.cos(a) * 0.085; y += Math.sin(a) * 0.085 } return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 40, 0.013 + 0.01 * slembi(i, 30), 7) }), [u.rx, u.ry]), am = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#a8384c', roughness: 0.4, clearcoat: 0.5, envMapIntensity: 0.4 }), [])
  useFrame(() => {
    const b = m.userData.bs.value as THREE.Vector4[], e = L.e
    b.forEach((q, i) => { stadur(u, e, i, v); const p = gulbustaerd(e), er = e.dEgglos && e.bu[i].s > ROSKINN; q.set(v.x - u.ov[0], v.y - u.ov[1], v.z - 0.1, er ? u.br * Math.max(0.3, 0.95 * p) : geisli(u, e.bu[i].s) * (e.bu[i].visnar ? 0.8 : 1)) })
    if (r.current) { const s = 1 + 0.004 * Math.sin(L.t * 1.7) + 0.02 * L.skjalfti * Math.sin(L.t * 34); r.current.scale.set(s, 2 - s, s) }
  })
  return <group ref={r} position={[u.ov[0], u.ov[1], 0]}><mesh geometry={g} material={m} raycast={() => null} />{aedar.map((a, i) => <mesh key={i} geometry={a} material={am} raycast={() => null} />)}</group>
}

const STIGMA = new THREE.Vector3(0.34, 0.62, 0.7).normalize()
function Bu({ L, i }: { L: Stada; i: number }) {
  const r = useRef<THREE.Group>(null), k = useRef<THREE.Group>(null), e2 = useRef<THREE.Group>(null), sv = useRef<Svipur>(svipur()), { m, u } = useMemo(buefni, []), st = useRef({ s: 0, v: 0 })
  useMemo(() => { u.st.value.copy(STIGMA); u.t.value = i * 3.3 }, [u, i])
  useFrame((_, dt) => {
    const e = L.e, b = e.bu[i], q = st.current, g = r.current, S = sv.current; if (!g || !k.current || !e2.current) return
    const sprakk = !!e.dEgglos && b.s > ROSKINN, nyr = e.fasi === 'lok' && !!e.dEgglos && !sprakk ? mj(0.3 + i * 0.14, 1.5 + i * 0.14, e.tf) : 0, erF = i === e.forysta && !b.visnar
    L.puls[i] = Math.max(0, L.puls[i] - dt * 2.6)
    const mark = nyr ? 0.17 * nyr : b.s; q.s += (mark - q.s) * (1 - Math.exp(-dt * 7)); q.v += ((b.visnar && !nyr ? 1 : 0) - q.v) * (1 - Math.exp(-dt * 1.6))
    const topp = e.fasi === 'toppur' && erF ? e.tf / TOPPTIMI : 0, lh = e.fasi === 'lh' && erF ? 1 : 0
    g.visible = !(sprakk && (e.fasi !== 'egglos' || e.tf > 0.25)); stadur(L.u, e, i, g.position)
    const kast = L.hoggT < 0.7 ? Math.sin(L.hoggT * 22) * Math.exp(-L.hoggT * 5) * (0.1 + 0.1 * L.hoggG) * (erF ? 1.3 : 0.6) : 0, R = geisli(L.u, q.s) * (1 + 0.05 * L.puls[i] * Math.sin(L.puls[i] * 3.14) + 0.012 * Math.sin(L.t * 2 + i)) * (nyr || !b.visnar || !e.dEgglos ? 1 : 0.8)
    k.current.scale.set(R * (1 + kast), R * (1 - kast * 0.8), R * (1 + kast * 0.4)); if (sprakk && e.fasi === 'egglos') k.current.scale.multiplyScalar(1 + e.tf * 1.2)
    u.t.value += dt * (topp ? 2.6 : 1); u.v.value = q.v; u.p.value = L.puls[i] + 0.35 * lh; u.s.value = q.s; u.b.value = topp ? mj(0.35, 1, topp) * 1.25 : 0; u.hr.value = topp > 0.6 ? (topp - 0.6) * 2 : 0
    // Eggið situr framan í eggbúinu og er alltaf svipað að stærð.
    const er = Math.min(R * 0.66, L.u.br * 0.36); e2.current.scale.setScalar(er); e2.current.position.set(R * 0.04, -R * 0.06, R * 0.93 + Math.min(0, kast) * R); e2.current.visible = !sprakk
    const vex = b.v > 0, x = L.u.kir[0] - g.position.x, y = L.u.kir[1] - g.position.y, h = Math.hypot(x, y)
    if (nyr) { S.opin = nyr > 0.9 ? 1 : 0; S.bros = 0.6; S.undrun = 0; S.hx = 0; S.hy = 0.2 }
    else if (b.visnar) { S.opin = 0; S.bros = -0.35; S.undrun = 0; S.hy = -0.5; S.hx = 0 }
    else if (e.fasi === 'bid') { S.opin = 0; S.bros = 0.3; S.hy = -0.25 }
    else if (topp) { S.opin = 1.15; S.undrun = topp > 0.3 ? 0.7 + topp * 0.5 : 0; S.bros = 0.8; S.hx = 0.55; S.hy = 0.7 }
    else if (e.fasi === 'lok') { S.opin = 0.35; S.bros = -0.8; S.undrun = 0; S.hx = 0; S.hy = -0.4 }
    else { const svangt = e.fsh < thorf(b); S.opin = erF ? 1.05 : svangt && e.fasi === 'fsh' ? 0.55 : 0.95; S.bros = lh ? 0.9 : svangt ? -0.7 : vex ? 0.95 : 0.3; S.undrun = 0; S.hx = (x / h) * 0.7; S.hy = (y / h) * (svangt ? 0.9 : 0.5) }
  })
  return <group ref={r}><group ref={k}><mesh material={m} raycast={() => null}><sphereGeometry args={[1, 72, 52]} /></mesh></group><group ref={e2}><Eggid sv={sv} fra={i} kragi={0} /></group></group>
}

/** Eggið á leiðinni: þeytist út, svífur í átt að áhorfandanum og sogast inn í kögrið. */
export function flugleid(L: Stada, i: number, t: number, o: THREE.Vector3) {
  const n = THREE.MathUtils.clamp(t / FLUG, 0, 1), a = 0.5 * (1 - (1 - n) ** 5) + 0.5 * n ** 2.6
  stadur(L.u, L.e, i, w); w.addScaledVector(STIGMA, L.u.br * 0.7); c.copy(w).add(L.mynni).multiplyScalar(0.5); c.y += L.u.simi ? 1.7 : 2; c.z += 2.4; c.x -= 0.2
  const b = 1 - a; return o.set(b * b * w.x + 2 * a * b * c.x + a * a * L.mynni.x, b * b * w.y + 2 * a * b * c.y + a * a * L.mynni.y, b * b * w.z + 2 * a * b * c.z + a * a * L.mynni.z)
}
function Laust({ L, i }: { L: Stada; i: number }) {
  const r = useRef<THREE.Group>(null), sv = useRef<Svipur>(svipur())
  useFrame((_, dt) => {
    const e = L.e, g = r.current; if (!g) return
    const er = e.fasi === 'egglos' && e.bu[i].s > ROSKINN; g.visible = er; if (!er) return
    const tof = i === e.forysta ? 0 : 0.35, t = Math.max(0, e.tf - tof), S = sv.current, inn = mj(FLUG - 0.5, FLUG - 0.02, t + tof)
    flugleid(L, i, t, g.position); g.scale.setScalar(L.u.br * 0.36 * (1 + 0.35 * Math.sin(Math.min(1, t / FLUG) * Math.PI)) * (1 - inn * 0.75)); g.rotation.z += dt * (t < 0.6 ? -5 : -0.7) * (1 - mj(0.7, 1.4, t)); if (t > 1) g.rotation.z *= 1 - dt * 3
    S.opin = 1.2; S.undrun = t < 1.5 ? 1.1 : 0; S.bros = 1; S.hx = 0.4; S.hy = t < 1.2 ? 0.1 : 0.3; if (i === e.forysta) L.egg.copy(g.position)
  })
  return <group ref={r} visible={false}><Eggid sv={sv} fra={i} /></group>
}
/** Gulbúið sem verður úr tóma eggbúinu. */
function Gulbu({ L, i }: { L: Stada; i: number }) {
  const r = useRef<THREE.Group>(null), sv = useRef<Svipur>(svipur()), m = useMemo(() => vefjaefni({ a: '#ffcf3f', b: '#e08a1c', tid: 2.4, hryf: 0.05, blodrur: 0.7, btid: 4.6, gljai: 0.6, brun: 0.5 }), []), gult = useMemo(() => [new THREE.Color('#ffcf3f'), new THREE.Color('#eadfce'), new THREE.Color('#e08a1c'), new THREE.Color('#b9a48e')], [])
  const g = useMemo(() => { const g = new THREE.IcosahedronGeometry(1, 24), p = g.attributes.position; for (let k = 0; k < p.count; k++) { v.fromBufferAttribute(p, k); const a = 1 + 0.07 * Math.sin(v.x * 5 + 1) * Math.sin(v.y * 6) + 0.05 * Math.sin(v.z * 8 + v.x * 4); p.setXYZ(k, v.x * a, v.y * a, v.z * a) } g.computeVertexNormals(); return g }, [])
  useFrame(() => {
    const e = L.e, q = r.current; if (!q) return
    const er = !!e.dEgglos && e.bu[i].s > ROSKINN && (e.fasi !== 'egglos' || e.tf > 0.4); q.visible = er; if (!er) return
    const s = gulbustaerd(e), d = e.d - e.dEgglos, hvitt = mj(8.6, 13, d), S = sv.current; stadur(L.u, e, i, q.position)
    const R = L.u.br * Math.max(0.34, 0.96 * s) * (1 + 0.025 * Math.sin(L.t * 3.4) * (1 - hvitt)); q.scale.set(R * 1.04, R, R * 0.9)
    m.color.copy(gult[0]).lerp(gult[1], hvitt); (m.userData.u.vB.value as THREE.Color).copy(gult[2]).lerp(gult[3], hvitt); m.emissive.set('#ff9a1c'); m.emissiveIntensity = 0.34 * e.pro
    S.opin = d < 0.6 ? 0.2 : 1 - 0.95 * mj(8.4, 11.6, d); S.bros = hvitt > 0.6 ? 0.25 : 0.95; S.hx = 0.6 * (1 - hvitt); S.hy = -0.1 - 0.5 * hvitt; if (i === vinnur(e)) L.gul.copy(q.position)
  })
  return <group ref={r} visible={false}><mesh geometry={g} material={m} raycast={() => null} /><group position={[0, 0, 0.12]} scale={0.94}><Andlit sv={sv} /></group></group>
}

/** Skvettan þegar eggbúið rofnar og vökvinn sem seytlar rétt á undan. */
function Skvetta({ L }: { L: Stada }) {
  return <Agnir n={64} litur="#ffcf8a" ljos={0.5} r={0.07} f={(i, _t, o) => {
    const e = L.e, k = vinnur(e); if (e.fasi === 'toppur') { const t = e.tf / TOPPTIMI; if (t < 0.72 || i > 9) return false; const u = (t * 5 + slembi(i)) % 1; stadur(L.u, e, k, o.position); o.position.addScaledVector(STIGMA, L.u.br * (1.42 + 0.1 * u)); o.position.x += (slembi(i, 1) - 0.4) * 0.3 * u; o.position.y -= u * u * 0.9; o.scale.setScalar((0.5 + slembi(i, 3)) * (1 - u)); return }
    if (e.fasi !== 'egglos' || e.tf > 1.5) return false
    const t = e.tf, a = 1.05 + (slembi(i) - 0.5) * 2.2, h = 2.2 + 4 * slembi(i, 1), z = (1 - Math.exp(-t * 3)) / 3; stadur(L.u, e, k, o.position); o.position.addScaledVector(STIGMA, L.u.br); o.position.x += Math.cos(a) * h * z; o.position.y += Math.sin(a) * h * z - 1.3 * t * t; o.position.z += (slembi(i, 2) - 0.2) * 3 * z
    o.scale.setScalar((0.5 + 1.5 * slembi(i, 4)) * (1 - t / 1.5)) }} />
}
/** Dropar milli heiladinguls og eggjastokks. FSH og LH niður, estrógen og inhibín upp aftur. */
function Dropar({ L }: { L: Stada }) {
  const n = 70, st = useMemo(() => ({ u: new Float32Array(n).fill(-1), m: new Int8Array(n), bid: 0, n: 0 }), []), a = useMemo(() => new THREE.Vector3(), [])
  const nedan = (i: number) => { a.set(L.u.kir[0] + (slembi(i, 1) - 0.5) * L.u.kr * 1.1, L.u.kir[1] - L.u.kr * 0.75, 0.35 + 0.3 * slembi(i, 2)); return a }
  useFrame((_, dt) => {
    const e = L.e, dr = st, ma = e.fasi === 'fsh' && e.haldid; dr.bid -= dt * (ma ? 26 * (1 - 0.5 * e.hemlun) : 1.2)
    if (e.fasi === 'fsh' && dr.bid <= 0) { dr.bid = 1; const j = dr.n++ % n; if (dr.u[j] < 0) { dr.u[j] = 0; let k = Math.floor(Math.random() * FJOLDI); for (let q = 0; q < FJOLDI && e.bu[k].visnar; q++) k = (k + 1) % FJOLDI; dr.m[j] = k } }
    for (let j = 0; j < n; j++) if (dr.u[j] >= 0) { dr.u[j] += dt * 1.55; if (dr.u[j] >= 1) { dr.u[j] = -1; const k = dr.m[j]; if (!e.bu[k].visnar) L.puls[k] = Math.min(1, L.puls[k] + 0.5) } }
  })
  return <>
    <Agnir n={n} litur={LITIR.fsh} ljos={0.85} f={(i, _t, o) => { const u = st.u[i]; if (u < 0) return false; nedan(i); stadur(L.u, L.e, st.m[i], w); w.z += geisli(L.u, L.e.bu[st.m[i]].s) * 0.8; const q = u * u * 0.6 + u * 0.4; o.position.lerpVectors(a, w, q); o.position.x += Math.sin(u * 3.14) * (slembi(i, 5) - 0.5) * 0.9; o.position.z += Math.sin(u * 3.14) * 0.6; const s = 0.085 * Math.min(1, u * 6, (1 - u) * 7 + 0.25); o.scale.set(s, s * 1.5, s) }}><sphereGeometry args={[1, 14, 10]} /></Agnir>
    {/* LH-höggið: bylgja sem fellur á eggjastokkinn */}
    <Agnir n={110} litur={LITIR.lh} ljos={1.1} f={(i, _t, o) => { const t = L.hoggT * 2.1 - 0.25 * slembi(i); if (t < 0 || t > 1 || slembi(i, 9) > 0.25 + 0.75 * L.hoggG) return false; nedan(i); const x = L.u.ov[0] + (slembi(i, 3) - 0.5) * L.u.rx * 1.7, y = L.u.ov[1] + (slembi(i, 4) - 0.25) * L.u.ry; o.position.lerpVectors(a, w.set(x, y, 1.5), t * t); const s = 0.1 * Math.min(1, t * 6, (1 - t) * 6); o.scale.set(s, s * 1.7, s) }}><sphereGeometry args={[1, 12, 8]} /></Agnir>
    {/* Estrógen frá eggbúunum og gulbúinu upp í heiladingul */}
    {(['est', 'inh'] as const).map((h) => <Agnir key={h} n={h === 'est' ? 26 : 12} litur={LITIR[h]} ljos={0.7} f={(i, t, o) => { const e = L.e, m = h === 'est' ? e.est * 0.95 : e.inh * 0.8; if (e.fasi === 'bid' || e.fasi === 'egglos' || e.fasi === 'lok' || (h === 'inh' && e.fasi === 'lh') || slembi(i, 6) > m - 0.12) return false; const u = (slembi(i) + t * 0.32) % 1, k = vinnur(e); if (e.fasi === 'gul') w.copy(L.gul); else stadur(L.u, e, k, w); w.z += 0.9; const hl = i % 2 ? 1 : -1; a.set(L.u.kir[0] + hl * L.u.kr * 0.7, L.u.kir[1] + L.u.kr * 0.3, 0.6); o.position.lerpVectors(w, a, u); o.position.x += Math.sin(u * 3.14) * hl * (L.u.simi ? 0.9 : 1.5); o.scale.setScalar(0.075 * Math.min(1, u * 6, (1 - u) * 6)) }}><sphereGeometry args={[1, 12, 10]} /></Agnir>)}
  </>
}
/** Bylgjan sem fer niður með hverju LH-höggi. */
function Bylgja({ L }: { L: Stada }) {
  const r = useRef<THREE.Mesh>(null), m = useMemo(() => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { k: { value: 0 } }, vertexShader: 'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform float k;varying vec2 p;void main(){float d=length(p);float b=smoothstep(.72,.96,d)*smoothstep(1.,.97,d);gl_FragColor=vec4(vec3(.35,.68,1.)*b*k*1.6,b*k);}' }), [])
  useFrame(() => { const t = L.hoggT, q = r.current; if (!q) return; q.visible = t < 0.8; q.position.set(L.u.kir[0], L.u.kir[1], 1.6); q.scale.setScalar(0.6 + t * 9); m.uniforms.k.value = (1 - t / 0.8) * (0.25 + 0.75 * L.hoggG) })
  return <mesh ref={r} material={m} renderOrder={6} raycast={() => null}><circleGeometry args={[1, 72]} /></mesh>
}
const NAFN: P2 = [-0.62, -0.92]
export function Eggjastokkurinn({ L }: { L: Stada }) {
  const u = L.u, i8 = Array.from({ length: FJOLDI }, (_, i) => i), nafn = useRef<THREE.Group>(null), gn = useRef<THREE.Group>(null)
  useFrame(() => { const e = L.e; if (nafn.current) { nafn.current.visible = e.forysta >= 0 && (e.fasi === 'fsh' || e.fasi === 'lh'); if (e.forysta >= 0) { stadur(u, e, e.forysta, nafn.current.position); nafn.current.position.y += geisli(u, e.bu[e.forysta].s) * 1.16 } } if (gn.current) { gn.current.visible = e.fasi === 'gul' && e.d - e.dEgglos > 1; gn.current.position.copy(L.gul); gn.current.position.y -= u.br * 1.18 * Math.max(0.5, gulbustaerd(e)) } })
  return <>
    <Stokkur L={L} />{i8.map((i) => <Bu key={i} L={L} i={i} />)}{i8.map((i) => <Laust key={i} L={L} i={i} />)}{i8.map((i) => <Gulbu key={i} L={L} i={i} />)}
    <Skvetta L={L} /><Dropar L={L} /><Bylgja L={L} />
    <Merki position={[u.ov[0] + NAFN[0] * u.rx, u.ov[1] + NAFN[1] * u.ry, 0.6]} texti="Eggjastokkur" flokkur="daufur egg-ov" />
    <group ref={nafn} visible={false}><Merki position={[0, 0, 0.8]} texti="Stærsta eggbúið" ord="Eggbú" flokkur="daufur" breyta={(e) => { e.style.opacity = L.u.simi && L.e.fasi === 'lh' ? '0' : '' }} /></group><group ref={gn} visible={false}><Merki position={[0, 0, 0.8]} texti="Gulbú" flokkur="daufur" breyta={(e) => { const t = L.e.d - L.e.dEgglos > 11.6 ? 'Ljósabú' : 'Gulbú'; if (e.textContent !== t) e.textContent = t }} /></group>
  </>
}
