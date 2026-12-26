import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Agnir } from '../../svid/Agnir'
import { Slanga, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { vefjaefni } from '../../svid/vefur'
import { FLUG, KIRTLAR, mj, TOPPTIMI } from './egg-likan'
import { LITIR, stadur, vinnur, type Stada } from './egg-svid'

const v = new THREE.Vector3(), w = new THREE.Vector3(), BR = 0.42
/** x-hnit kirtils i í sviðinu. */
const breidd = (L: Stada) => L.u.lb - 2 * BR - 0.1
export const kirtilX = (L: Stada, i: number) => L.u.leg[0] + ((i + 0.5) / KIRTLAR - 0.5) * breidd(L)

/** Sneið úr leginu: vöðvaveggur opinn til vinstri og neðst legslíman sem vex, fyllist og losnar. */
export function Legid({ L }: { L: Stada }) {
  const u = L.u, B = breidd(L), D = 1.05
  const [veggur, fodur, bak] = useMemo(() => {
    const X = u.lb / 2, Y = u.lh / 2, n = Y - BR / 2, midja = new THREE.SplineCurve([[-X + 0.05, -n + 0.02], [-X * 0.4, -n], [X * 0.3, -n], [X * 0.8, -n + 0.22], [X - 0.24, -n * 0.45], [X - 0.2, n * 0.2], [X * 0.72, n * 0.78], [X * 0.18, n], [-X * 0.18, n * 0.93]].map((p) => new THREE.Vector2(p[0], p[1])))
    const lag = (inn: number, ut: number, d: number, z: number, bev: number) => { const N = 90, a: THREE.Vector2[] = [], b: THREE.Vector2[] = []; for (let i = 0; i <= N; i++) { const t = i / N, q = midja.getPoint(t), v = midja.getTangent(t), k = 0.72 + 0.28 * Math.sin(Math.min(1, (1 - t) * 6) * 1.571) + 0.04 * Math.sin(t * 40); a.push(new THREE.Vector2(q.x + v.y * ut * k, q.y - v.x * ut * k)); b.push(new THREE.Vector2(q.x - v.y * inn * k, q.y + v.x * inn * k)) } const e = new THREE.ExtrudeGeometry(new THREE.Shape([...a, ...b.reverse()]), { depth: d, bevelEnabled: true, bevelThickness: bev, bevelSize: bev * 0.8, bevelSegments: 5 }); e.translate(0, 0, z); return e }
    const bk = new THREE.ShapeGeometry(new THREE.Shape(Array.from({ length: 60 }, (_, i) => midja.getPoint(i / 59))), 8); bk.translate(0, 0, -D + 0.24)
    return [lag(BR / 2, BR / 2 + 0.1, D, -D + 0.25, 0.12), lag(BR / 2 + 0.17, -BR / 2 + 0.05, D - 0.12, -D + 0.3, 0.06), bk]
  }, [u.lb, u.lh])
  const vm = useMemo(() => vefjaefni({ a: '#c25a62', b: '#7d2836', tid: 1.9, hryf: 0.05, gljai: 0.5, brun: 0.45 }), []), sm = useMemo(() => vefjaefni({ a: '#f08d8f', b: '#c2495c', tid: 2.6, hryf: 0.03, gljai: 0.8, brun: 0.5 }), []), gyllt = useMemo(() => [new THREE.Color('#f08d8f'), new THREE.Color('#f7a878')], [])
  const bm = useMemo(() => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: 'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform vec2 e;varying vec2 p;float s(vec2 q){return sin(q.x*3.1+sin(q.y*2.3))*sin(q.y*2.7+sin(q.x*1.9));}void main(){float f=s(p*1.2)*.5+s(p*2.9+4.)*.25;vec3 l=mix(vec3(.13,.014,.03),vec3(.27,.045,.06),.5+f*.6);gl_FragColor=vec4(l,.94*smoothstep(0.,1.9,p.x-mix(-e.x,-e.x*.18,(p.y+e.y)/(2.*e.y))+f*.3));}', uniforms: { e: { value: new THREE.Vector2(u.lb / 2, u.lh / 2 - BR / 2) } } }), [u.lb, u.lh])
  const NX = 72, NZ = 8, slima = useMemo(() => { const g = new THREE.BoxGeometry(B, 1, D - 0.1, NX, 6, NZ); g.translate(0, 0.5, -0.28); g.userData.b = Float32Array.from(g.attributes.position.array); return g }, [B])
  const K = useMemo(() => Array.from({ length: KIRTLAR }, () => ({ s: new Slanga(46, 12), m: new THREE.MeshPhysicalMaterial({ color: '#7d1f45', emissive: '#ffb02e', emissiveIntensity: 0, roughness: 0.28, clearcoat: 0.9, envMapIntensity: 0.5 }), f: 0 })), []), A = useMemo(() => Array.from({ length: KIRTLAR - 1 }, () => new Slanga(70, 8)), []), am = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#e8262e', emissive: '#9c0c14', emissiveIntensity: 0.35, roughness: 0.32, clearcoat: 0.8 }), [])
  const h = useRef(0.3), sidast = useRef(-1), yb = u.botn + 0.12, y0 = u.botn - u.leg[1], haed = useRef(0)
  useFrame((_, dt) => {
    const e = L.e; h.current += (Math.max(0.12, e.mm * u.mm) - h.current) * (1 - Math.exp(-dt * 5)); const H = h.current; haed.current = H
    const los = e.blaedir * mj(0, 0.3, e.blaedir)
    if (Math.abs(H - sidast.current) > 0.002 || los > 0.02) { sidast.current = H; const p = slima.attributes.position, b = slima.userData.b as Float32Array; for (let i = 0; i < p.count; i++) { const x = b[i * 3], y = b[i * 3 + 1], z = b[i * 3 + 2], hn = 0.05 * Math.sin(x * 7.5) + 0.035 * Math.sin(x * 15 + z * 6) + 0.03 * Math.sin(z * 9), rif = los * 0.32 * (slembi(Math.floor((x + 9) * 5), 3) - 0.3) * (0.5 + 0.5 * Math.sin(x * 31 + z * 17)); p.setY(i, y * (H + (hn - rif) * Math.min(1, H * 1.6))) } p.needsUpdate = true; slima.computeVertexNormals() }
    const tomt = e.dEgglos ? 1 - mj(11.8, 13.4, e.d - e.dEgglos) : 1, f = (tomt * e.kirtlar.reduce((a, b) => a + b, 0)) / KIRTLAR; sm.color.lerpColors(gyllt[0], gyllt[1], f * 0.8); sm.emissive.set('#ff8a4a'); sm.emissiveIntensity = 0.12 * f
    K.forEach((q, i) => {
      q.f += (e.kirtlar[i] * tomt - q.f) * (1 - Math.exp(-dt * 6)); const fy = q.f, x = kirtilX(L, i) - u.leg[0], a = 0.02 + 0.14 * fy, l = Math.max(0.02, H - 0.1)
      for (let j = 0; j < q.s.n; j++) { const t = j / (q.s.n - 1); q.s.p[j * 3] = x + a * Math.sin(t * 19 + i) * mj(0, 0.15, t) * (1 - 0.6 * mj(0.85, 1, t)); q.s.p[j * 3 + 1] = 0.08 + t * l; q.s.p[j * 3 + 2] = 0.3 + 0.05 * Math.cos(t * 19 + i) * fy }
      q.s.uppfaera((t) => (0.075 + 0.05 * fy) * (0.85 + 0.35 * t) * (1 + 0.18 * fy * Math.sin(t * 24 + L.t * 2)) * Math.min(1, H * 2.2)); q.m.color.setRGB(0.49 + 0.5 * fy, 0.12 + 0.52 * fy, 0.27 - 0.1 * fy); q.m.emissiveIntensity = 0.55 * fy
    })
    const vind = 0.02 + 0.06 * mj(1.5, 4, e.mm) + 0.05 * f
    A.forEach((s, i) => { const x = (kirtilX(L, i) + kirtilX(L, i + 1)) / 2 - u.leg[0], l = Math.max(0.02, H * 0.86); for (let j = 0; j < s.n; j++) { const t = j / (s.n - 1); s.p[j * 3] = x + vind * Math.sin(t * 34 + i); s.p[j * 3 + 1] = -0.25 + t * (l + 0.25); s.p[j * 3 + 2] = 0.27 + vind * 0.7 * Math.cos(t * 34 + i) } s.uppfaera((t) => 0.032 * (1 - 0.35 * t) * (1 - 0.55 * mj(11.5, 13, e.dEgglos ? e.d - e.dEgglos : 0))) })
  })
  const yfir = () => u.botn + haed.current
  return <group>
    <group position={[u.leg[0], u.leg[1], 0]}><mesh geometry={bak} material={bm} raycast={() => null} /><mesh geometry={fodur} material={sm} raycast={() => null} /><mesh geometry={veggur} material={vm} raycast={() => null} /></group>
    <group position={[u.leg[0], u.leg[1] + y0, 0]}><mesh geometry={slima} material={sm} raycast={() => null} />{K.map((q, i) => <mesh key={i} geometry={q.s.geo} material={q.m} frustumCulled={false} raycast={() => null} />)}{A.map((s, i) => <mesh key={i} geometry={s.geo} material={am} frustumCulled={false} raycast={() => null} />)}</group>
    {/* Estrógen fellur á slímuna fyrir egglos */}
    <Agnir n={34} litur={LITIR.est} ljos={0.7} f={(i, t, o) => { const e = L.e; if ((e.fasi !== 'fsh' && e.fasi !== 'gul') || slembi(i, 6) > (e.est - 0.12) * (e.fasi === 'gul' ? 0.7 : 1.1)) return false; const q = (slembi(i) + t * 0.42) % 1; o.position.set(u.leg[0] + (slembi(i, 2) - 0.5) * B, u.leg[1] + u.lh / 2 - BR - 0.1 + (yfir() - (u.leg[1] + u.lh / 2 - BR)) * q, 0.1 + 0.3 * slembi(i, 3)); o.scale.setScalar(0.06 * Math.min(1, q * 6, (1 - q) * 6)) }}><sphereGeometry args={[1, 12, 8]} /></Agnir>
    {/* Slíman losnar */}
    <Agnir n={90} litur="#c81824" ljos={0.25} f={(i, t, o) => { const m = L.e.blaedir; if (slembi(i, 4) > m) return false; const q = (slembi(i) + t * 0.16) % 1, x = u.leg[0] + (slembi(i, 1) - 0.5) * B * 0.96 + 0.25 * Math.sin(q * 5 + i); o.position.set(x, yfir() + 0.05 + q * Math.min(1.6, u.leg[1] + u.lh / 2 - BR - yfir() - 0.2), -0.35 + 0.75 * slembi(i, 2)); o.rotation.set(i + t, i, t * 0.5); const s = (i % 4 === 0 ? 0.13 : 0.055) * Math.min(1, q * 9, (1 - q) * 2.5); o.scale.set(s, s * 0.6, s) }}><sphereGeometry args={[1, 12, 8]} /></Agnir>
    <Slimumerki L={L} yfir={yfir} />
    <Merki position={[u.leg[0], u.leg[1] - u.lh / 2 - (u.simi ? -0.18 : 0.12), 0.5]} texti="Legið í sneið" ord="Legslíma" flokkur="daufur egg-leg" />
  </group>
}
function Slimumerki({ L, yfir }: { L: Stada; yfir: () => number }) {
  const r = useRef<THREE.Group>(null), u = L.u
  useFrame(() => { if (r.current) r.current.position.y = yfir() + (u.simi ? 0.3 : 0.34) })
  // Tölurnar birtast fyrst þegar slíman er komin á það bil sem bókin gefur upp.
  return <group ref={r} position={[u.leg[0], 0, 0]}><Merki position={[0, 0, 0.5]} texti="Legslíma" flokkur="daufur egg-leg" breyta={(e) => { const m = L.e.mm, t = m >= 3 ? `Legslíma ${Math.round(m)} mm` : 'Legslíma'; if (e.textContent !== t) e.textContent = t }} /></group>
}

/** Eggjaleiðarinn með kögrinu. Endinn eltir stærsta eggbúið og grípur eggið. */
export function Leidari({ L }: { L: Stada }) {
  const u = L.u, NF = 15, S = useMemo(() => new Slanga(90, 22), []), F = useMemo(() => Array.from({ length: NF }, () => new Slanga(12, 8)), []), m = useMemo(() => vefjaefni({ a: '#f0a08f', b: '#c25f62', tid: 2.4, hryf: 0.03, gljai: 0.7, brun: 0.5 }), []), fm = useMemo(() => vefjaefni({ a: '#ff9c98', b: '#d4556e', tid: 5, hryf: 0.012, gljai: 0.8, brun: 0.6 }), []), dokk = useMemo(() => new THREE.MeshStandardMaterial({ color: '#5c1428', roughness: 0.7 }), [])
  const c = useMemo(() => new THREE.CatmullRomCurve3(u.leid.map((p) => new THREE.Vector3(p[0], p[1], 0)), false, 'centripetal'), [u]), op = useRef<THREE.Mesh>(null), stefna = useMemo(() => new THREE.Vector3(), []), a1 = useMemo(() => new THREE.Vector3(), []), a2 = useMemo(() => new THREE.Vector3(), []), ljos = useRef<THREE.Mesh>(null), lm = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ffc451', transparent: true, opacity: 0, depthWrite: false }), [])
  useFrame((_, dt) => {
    const e = L.e, p = c.points, k = vinnur(e), forv = e.fasi === 'lh' ? 0.45 : e.fasi === 'toppur' ? 0.45 + 0.5 * mj(0, TOPPTIMI, e.tf) : e.fasi === 'egglos' ? 0.95 * (1 - 0.8 * mj(FLUG - 0.6, FLUG, e.tf)) : e.fasi === 'fsh' && e.forysta >= 0 ? 0.2 : 0
    stadur(u, e, k, v); w.set(u.leid[0][0], u.leid[0][1], 0.25); const dx = v.x - w.x, dy = v.y - w.y, d = Math.hypot(dx, dy) || 1, bil = Math.max(0, d - u.br * 2.35) * forv
    w.x += (dx / d) * bil + 0.05 * Math.sin(L.t * 0.9); w.y += (dy / d) * bil + 0.05 * Math.cos(L.t * 1.1); p[0].lerp(w, 1 - Math.exp(-dt * 3.2)); p[1].set(u.leid[1][0] + (p[0].x - u.leid[0][0]) * 0.45, u.leid[1][1] + (p[0].y - u.leid[0][1]) * 0.3, 0.12); c.updateArcLengths()
    // Eggið sést sem gyllt bunga í leiðaranum. Það dofnar innan sólarhrings ef engin sáðfruma kemur.
    const q = e.dEgglos ? e.d - e.dEgglos : 0, inni = e.fasi === 'gul' ? 1 - mj(1, 2.6, q) : 0, hvar = 0.1 + 0.42 * mj(0, 1.6, q)
    for (let j = 0; j < S.n; j++) { c.getPoint(j / (S.n - 1), v); v.toArray(S.p, j * 3) }
    S.uppfaera((t) => 0.17 + 0.27 * (1 - mj(0, 0.17, t)) + 0.06 * (1 - mj(0.1, 0.5, t)) + 0.13 * inni * Math.exp(-(((t - hvar) / 0.045) ** 2)) + 0.008 * Math.sin(t * 40 - L.t * 3))
    c.getPoint(hvar, v); if (ljos.current) { ljos.current.position.set(v.x, v.y, v.z + 0.34); ljos.current.scale.setScalar(0.2 + 0.02 * Math.sin(L.t * 4)); lm.opacity = 0.75 * inni; ljos.current.visible = inni > 0.02 }
    c.getPoint(0.05, v); stefna.copy(p[0]).sub(v).normalize(); L.mynni.copy(p[0]).addScaledVector(stefna, 0.12)
    if (op.current) { op.current.position.copy(p[0]).addScaledVector(stefna, 0.2); op.current.scale.set(1, 1, 0.42); op.current.quaternion.setFromUnitVectors(v.set(0, 0, 1), stefna) }
    a1.set(-stefna.y, stefna.x, 0).normalize(); a2.crossVectors(stefna, a1)
    const grip = e.fasi === 'egglos' ? mj(FLUG - 0.7, FLUG - 0.05, e.tf) : e.fasi === 'gul' ? 1 - mj(0.2, 1.4, q) : 0, spennt = e.fasi === 'toppur' || e.fasi === 'egglos' ? 1 : 0
    F.forEach((s, i) => { const a = (i / NF) * 6.283, ca = Math.cos(a), sa = Math.sin(a), l = (0.62 + 0.22 * slembi(i, 2)) * (1 + 0.12 * spennt); for (let j = 0; j < s.n; j++) { const t = j / (s.n - 1), ut = 0.4 + (0.5 * t - 0.95 * grip * t * t) * (1 - 0.15 * spennt) + 0.06 * Math.sin(L.t * (2.2 + spennt * 3) + i * 1.7 + t * 3) * t, fr = 0.02 + l * t * (0.75 + 0.35 * grip); s.p[j * 3] = p[0].x + stefna.x * fr + (a1.x * ca + a2.x * sa) * ut; s.p[j * 3 + 1] = p[0].y + stefna.y * fr + (a1.y * ca + a2.y * sa) * ut; s.p[j * 3 + 2] = p[0].z + stefna.z * fr + (a1.z * ca + a2.z * sa) * ut } s.uppfaera((t) => 0.12 * (1 - 0.35 * t) * (1 + 0.22 * Math.sin(t * 13 + i))) })
  })
  return <><mesh geometry={S.geo} material={m} frustumCulled={false} raycast={() => null} />{F.map((s, i) => <mesh key={i} geometry={s.geo} material={fm} frustumCulled={false} raycast={() => null} />)}<mesh ref={op} material={dokk} raycast={() => null}><sphereGeometry args={[0.34, 28, 18]} /></mesh><mesh ref={ljos} material={lm} visible={false} renderOrder={4} raycast={() => null}><sphereGeometry args={[1, 20, 14]} /></mesh>
    <Merki position={u.simi ? [2.75, -0.75, 0.2] : [u.leid[2][0] + 0.3, u.leid[2][1] + 0.5, 0.2]} texti="Eggjaleiðari" flokkur="daufur" /></>
}

/** Prógesterónið í höndunum á þér: gylltur svermur sem eltir bendilinn og fyllir kirtlana. */
export function Proghond({ L }: { L: Stada }) {
  const { camera } = useThree(), hopur = useMemo(() => Array.from({ length: 46 }, () => new THREE.Vector3()), []), byrjad = useRef(false)
  useFrame((_, dt) => {
    const e = L.e; if (e.fasi !== 'gul') { byrjad.current = false; return }
    if (!byrjad.current) { byrjad.current = true; hopur.forEach((p) => p.copy(L.gul)) }
    v.set((L.bendMark - 0.5) * 2, 0, 0.5).unproject(camera); w.copy(v).sub(camera.position); const x = camera.position.x + (w.x / w.z) * (0.5 - camera.position.z), B = breidd(L), xx = THREE.MathUtils.clamp(x, L.u.leg[0] - B / 2, L.u.leg[0] + B / 2); for (const i of [0, 1]) L.bil[i] = v.set(L.u.leg[0] + (i - 0.5) * B, 0, 0.5).project(camera).x / 2 + 0.5
    L.bendill.x += (xx - L.bendill.x) * (1 - Math.exp(-dt * 16)); L.bendill.y = L.u.botn + e.mm * L.u.mm + 0.55; L.bendill.z = 0.6; e.x = e.pro > 0.02 ? (L.bendill.x - L.u.leg[0]) / B + 0.5 : -1
    hopur.forEach((p, i) => { const a = i * 2.4 + L.t * (1.4 + slembi(i)), r = 0.42 * Math.sqrt(slembi(i, 3)); w.set(L.bendill.x + Math.cos(a) * r, L.bendill.y + Math.sin(a * 1.3) * r * 0.7 - 0.25 * slembi(i, 7), 0.55 + 0.3 * Math.sin(a)); p.lerp(w, 1 - Math.exp(-dt * (5 + 9 * slembi(i, 5)))) })
  })
  return <>
    <Agnir n={46} litur={LITIR.pro} ljos={0.9} f={(i, _t, o) => { const e = L.e; if (e.fasi !== 'gul' || slembi(i, 8) > 0.15 + e.pro) return false; o.position.copy(hopur[i]); o.scale.setScalar((0.05 + 0.06 * slembi(i, 4)) * Math.min(1, 0.3 + e.pro)) }}><sphereGeometry args={[1, 14, 10]} /></Agnir>
    {/* Straumurinn frá gulbúinu að hendinni og úr hendinni niður í kirtlana */}
    <Agnir n={54} litur={LITIR.pro} ljos={0.8} f={(i, t, o) => { const e = L.e; if (e.fasi !== 'gul' || slembi(i, 8) > e.pro * 1.1) return false; const nidur = i % 3 === 0, q = (slembi(i) + t * (nidur ? 1.6 : 0.5)) % 1; if (nidur) o.position.set(L.bendill.x + (slembi(i, 1) - 0.5) * 0.6, L.bendill.y - 0.2 - q * 1.1, 0.55); else { o.position.lerpVectors(L.gul, L.bendill, q); o.position.y += Math.sin(q * 3.14) * (L.u.simi ? 0.2 : 1.2) + (slembi(i, 2) - 0.5) * 0.4; o.position.x += L.u.simi ? Math.sin(q * 3.14) * (slembi(i, 1) - 0.5) * 1.6 : 0; o.position.z += Math.sin(q * 3.14) * 1.2 + 0.4 } o.scale.setScalar(0.055 * Math.min(1, q * 7, (1 - q) * 5)) }}><sphereGeometry args={[1, 12, 8]} /></Agnir>
    <Agnir n={KIRTLAR * 4} litur="#ffe08a" ljos={1.2} f={(i, t, o) => { const e = L.e, k = i % KIRTLAR, fy = e.kirtlar[k]; if (e.fasi !== 'gul' || fy < 0.72 || e.pro < 0.05) return false; const q = (slembi(i) + t * 0.55) % 1; o.position.set(kirtilX(L, k) + 0.16 * Math.sin(q * 7 + i), L.u.botn + e.mm * L.u.mm + q * 0.6, 0.45); o.scale.setScalar(0.035 * (1 - q) * (fy - 0.4) * 1.6) }}><sphereGeometry args={[1, 10, 8]} /></Agnir>
  </>
}
