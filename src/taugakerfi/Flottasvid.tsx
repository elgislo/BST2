import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Flottalikami, hvild, LIDFYLKI, type Likamsastand } from './Flottalikami'
import { Hundur, type Hundur as HundGogn } from './Flottahundur'
import { blanda, situr, stokk, uppi, type Hundastada } from './flotthund'
import { GOLF, hlaupa, skreflengd, TOM } from './flottahlaup'
import { bjork, EIN, GIRDING, girding, gluggar, grasefni, haed, himinefni, hlidhurd, hlidstolpar, husnet, kindarhaus, kindarnet, land, landefni, LEID, staurnet, THOKA, uT, uX } from './flottaheimur'
import { STADIR } from './flottaleidir'
import { BOD_T, BREKKA, FERD_T, halli, nyr, skref, vandi, type Leikur, type Lif, type Orsok } from './flotti'

/** Allt sem breytist í leiknum. Senan, takkarnir og stikan lesa þetta í hverjum ramma án þess að React teikni aftur. */
export interface Flotti { s: Leikur; fasi: 'byrjun' | 'spil' | 'lok'; /** Sekúndur síðan stigið hófst. */ t: number; /** Tími síðan sýningin á öllu kerfinu hófst, eða -1. */ flass: number; L: Likamsastand; vandi: Orsok | null; /** Skjástaða líffæranna og mænunnar, fyrir taugina frá fingrinum. */ skjar: Partial<Record<Lif | 'maena', [number, number]>> }
export const nyrFlotti = (): Flotti => ({ s: nyr(), fasi: 'byrjun', t: 0, flass: -1, L: hvild(TOM()), vandi: null, skjar: {} })
const MJO = innerWidth < 760 || (innerHeight <= 500 && matchMedia('(pointer: coarse)').matches), ROLEGT = matchMedia('(prefers-reduced-motion: reduce)').matches
const kl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x)), nalg = (a: number, b: number, dt: number, T: number) => a + (b - a) * (1 - Math.exp(-dt / T))

// ---- Umhverfi
type Staks = [m: number, x: number, ry: number, st: number]
function Rod({ g, st, basic }: { g: () => THREE.BufferGeometry; st: Staks[]; basic?: boolean }) {
  const ref = useRef<THREE.InstancedMesh>(null), geo = useMemo(g, []), o = useMemo(() => new THREE.Object3D(), [])
  useEffect(() => () => geo.dispose(), [geo])
  useFrame(() => {
    const X = uX.value; st.forEach(([m, x, ry, k], i) => { const z = (m - X) * EIN; o.position.set(x, GOLF + land(x, m) - haed(X), z); o.rotation.set(0, ry, 0); o.scale.setScalar(z < -205 || z > 110 ? 0 : k); o.updateMatrix(); ref.current?.setMatrixAt(i, o.matrix) }); if (ref.current) ref.current.instanceMatrix.needsUpdate = true
  })
  return <instancedMesh ref={ref} args={[geo, undefined, st.length]} frustumCulled={false} raycast={() => null}>{basic ? <meshBasicMaterial vertexColors toneMapped={false} /> : <meshStandardMaterial vertexColors roughness={0.85} envMapIntensity={0.35} />}</instancedMesh>
}
const HUS: Staks[] = [[-14, -44, 0.2, 1], [16, -58, -0.1, 1.1], [52, -40, 0.35, 0.9], [84, -62, 0, 1.15], [196, -46, 0.1, 1], [232, -60, 0.3, 1.1], [268, -42, -0.15, 0.95], [306, -54, 0.1, 1.1], [30, 52, 3.1, 1], [150, 60, 3.3, 1], [250, 54, 3, 1], [338, -24, 0.5, 1.05], [352, 26, 2.7, 1]]
const STAURAR: Staks[] = Array.from({ length: 18 }, (_, i) => [(i - 1) * 24, -9.4, 0, 1])
const TRE: Staks[] = Array.from({ length: MJO ? 40 : 64 }, (_, i) => [-30 + i * (MJO ? 10 : 6.2) + 3 * slembi(i, 1), slembi(i, 5) > 0.72 ? 30 + 34 * slembi(i, 2) : -17 - 52 * slembi(i, 2) ** 1.3, 6.28 * slembi(i, 3), 0.75 + 0.6 * slembi(i, 4)])
const KINDUR: Staks[] = [[9, -13, 0.6, 1], [12.5, -16, 2.1, 0.8], [47, -14, -0.4, 1], [92, -12.5, 1.2, 1.05], [96, -17, 2.6, 0.85], [98.5, -14, 0.4, 0.62], [140, -13, 0.9, 1], [184, -14.5, -0.8, 1], [222, -12.5, 1.9, 1.05], [260, -15, 0.3, 1], [264, -13, 1.2, 0.65], [318, -14, 0.8, 1]]
/** Kindurnar bíta gras, líta upp og fylgja hlauparanum með augunum. */
function Kindahausar() {
  const ref = useRef<THREE.InstancedMesh>(null), g = useMemo(kindarhaus, []), o = useMemo(() => new THREE.Object3D(), []), t = useRef(0)
  useFrame((_, dt) => {
    t.current += dt; const X = uX.value
    KINDUR.forEach(([m, x, ry, k], i) => {
      const z = (m - X) * EIN, hx = x + Math.sin(ry) * 2.6 * k, hz = z + Math.cos(ry) * 2.6 * k, nalaegt = kl(1.6 - Math.hypot(x, z) / 60)
      let a = Math.atan2(-hx, -hz) - ry; a = Math.atan2(Math.sin(a), Math.cos(a)); a = Math.max(-2, Math.min(2, a)) * nalaegt
      o.position.set(hx, GOLF + land(x, m) - haed(X) + (1.2 + 3.4 * nalaegt) * k, hz); o.rotation.set(0.7 * (1 - nalaegt), ry + a, 0.05 * Math.sin(t.current * 3 + i), 'YXZ'); o.scale.setScalar(z < -205 || z > 110 ? 0 : k); o.updateMatrix(); ref.current?.setMatrixAt(i, o.matrix)
    }); if (ref.current) ref.current.instanceMatrix.needsUpdate = true
  })
  return <instancedMesh ref={ref} args={[g, undefined, KINDUR.length]} frustumCulled={false} raycast={() => null}><meshStandardMaterial vertexColors roughness={0.8} envMapIntensity={0.4} /></instancedMesh>
}
const ljosblettur = () => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: 'varying vec2 u;void main(){u=uv-.5;vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);float k=length(instanceMatrix[0].xyz);c.xy+=position.xy*k;gl_Position=projectionMatrix*c;}', fragmentShader: 'varying vec2 u;void main(){float d=length(u)*2.;gl_FragColor=vec4(vec3(1.,.68,.32),pow(max(0.,1.-d),2.6)*.8+smoothstep(.13,.07,d)*1.5);\n#include <colorspace_fragment>\n}' })
function Umhverfi({ G }: { G: Flotti }) {
  const D = useMemo(() => {
    const n = MJO ? 1500 : 4200, L = 210, b = new THREE.InstancedBufferGeometry(), P: number[] = [], S = new Float32Array(n * 3), T = new Float32Array(n * 2)
    for (let k = 0; k < 4; k++) { const a = k * 1.7, x = Math.cos(a) * 0.16, z = Math.sin(a) * 0.16, w = 0.07, hx = Math.cos(a) * 0.5, hz = Math.sin(a) * 0.5; P.push(x - w, 0, z, x + w, 0, z, x + hx * 0.4 + w * 0.6, 0.6, z + hz * 0.4, x - w, 0, z, x + hx * 0.4 + w * 0.6, 0.6, z + hz * 0.4, x + hx, 1, z + hz) }
    b.setAttribute('position', new THREE.Float32BufferAttribute(P, 3))
    for (let i = 0; i < n; i++) { const h = slembi(i, 1) > 0.3 ? -1 : 1; S.set([h * (6.6 + 40 * slembi(i, 2) ** 2.1), 0.7 + 1.1 * slembi(i, 3), L * slembi(i, 4)], i * 3); T.set([0.7 + 0.6 * slembi(i, 5), 6.28 * slembi(i, 6)], i * 2) }
    b.setAttribute('stad', new THREE.InstancedBufferAttribute(S, 3)); b.setAttribute('gerd', new THREE.InstancedBufferAttribute(T, 2)); b.instanceCount = n
    const j = new THREE.PlaneGeometry(260, 300, MJO ? 50 : 90, MJO ? 90 : 150).rotateX(-Math.PI / 2).translate(-10, 0, -60)
    return { gras: b, ge: grasefni(L, 165), land: j, le: landefni(), hi: himinefni(), bl: ljosblettur(), gi: girding(), hs: hlidstolpar(), hh: hlidhurd() }
  }, [])
  useEffect(() => () => { for (const x of Object.values(D)) x.dispose() }, [D])
  const himinn = useRef<THREE.Mesh>(null); useFrame(({ camera }) => himinn.current?.position.copy(camera.position))
  const gi = useRef<THREE.Group>(null), hl = useRef<THREE.Group>(null), hu = useRef<THREE.Group>(null), brot = useRef(0), sk = useRef({ a: 1, v: 0 })
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), X = uX.value; uT.value += dt
    if (gi.current) { gi.current.position.set(0, GOLF + haed(GIRDING) - haed(X), (GIRDING - X) * EIN); gi.current.visible = Math.abs(gi.current.position.z) < 200; brot.current = G.s.hras > 0 && G.s.x > GIRDING - 0.6 ? Math.min(1, brot.current + dt * 3.4) : G.s.x < GIRDING - 5 ? 0 : brot.current; gi.current.rotation.x = 1.42 * brot.current ** 1.6 }
    if (hl.current) { hl.current.position.set(0, GOLF - haed(X), (LEID - X) * EIN); hl.current.visible = hl.current.position.z > -200 && hl.current.position.z < 120 }
    // Hurðin stendur opin og skellur þegar hlauparinn er kominn í gegn.
    const h = sk.current; if (G.s.lok === 'vann' && G.t > 0.35) { h.v += (-h.a * 62 - h.v * 5) * dt; h.a += h.v * dt; if (h.a < 0) { h.a = 0; h.v *= -0.3 } } else if (G.s.lok !== 'vann') { h.a = 1; h.v = 0 } if (hu.current) hu.current.rotation.y = -1.75 * h.a
    const e = D.le.uniforms.uH.value as THREE.Vector4; e.set(HUND.x, HUND.z, 1, 0)
  })
  const ls = useMemo(() => STAURAR.map((x) => x[0]), []), li = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), [])
  useFrame(() => { const X = uX.value; ls.forEach((m, i) => { const z = (m - X) * EIN; o.position.set(-6.3, GOLF + haed(m) - haed(X) + 18.5, z); o.scale.setScalar(z < -205 || z > 100 ? 0 : 8); o.updateMatrix(); li.current?.setMatrixAt(i, o.matrix) }); if (li.current) li.current.instanceMatrix.needsUpdate = true })
  const m = <meshStandardMaterial vertexColors roughness={0.85} envMapIntensity={0.35} />
  return <>
    <fog attach="fog" args={[THOKA, 60, 230]} />
    <mesh ref={himinn} material={D.hi} renderOrder={-20} frustumCulled={false} raycast={() => null}><sphereGeometry args={[150, 48, 32]} /></mesh>
    <mesh geometry={D.land} material={D.le} frustumCulled={false} raycast={() => null} /><mesh geometry={D.gras} material={D.ge} frustumCulled={false} raycast={() => null} />
    {([['#b23a2c', '#3a3440'], ['#d9a93c', '#5a2a24'], ['#3f6f8f', '#2f2a34']] as const).map(([v, t], k) => <Rod key={v} g={() => husnet(v, t)} st={HUS.filter((_, i) => i % 3 === k)} />)}
    <Rod g={gluggar} st={HUS} basic /><Rod g={staurnet} st={STAURAR} /><Rod g={bjork} st={TRE} /><Rod g={kindarnet} st={KINDUR} /><Kindahausar />
    <instancedMesh ref={li} args={[undefined, undefined, STAURAR.length]} material={D.bl} frustumCulled={false} raycast={() => null} renderOrder={12}><planeGeometry args={[1, 1]} /></instancedMesh>
    <group ref={gi}><mesh geometry={D.gi}>{m}</mesh></group>
    <group ref={hl}><mesh geometry={D.hs}>{m}</mesh><group ref={hu} position={[-5, 0, 0]}><mesh geometry={D.hh}>{m}</mesh></group></group>
  </>
}

/** Mjúkir rykhnoðrar undan fótunum. f setur staðinn og skilar styrknum. */
function Ryk({ f }: { f: (i: number, o: THREE.Object3D) => number }) {
  const ref = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), []), fall = useRef(f); fall.current = f
  const D = useMemo(() => { const g = new THREE.PlaneGeometry(1, 1); g.setAttribute('al', new THREE.InstancedBufferAttribute(new Float32Array(18), 1)); return { g, m: new THREE.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'attribute float al;varying vec2 u;varying float s;void main(){u=uv-.5;s=al;vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);c.xy+=position.xy*length(instanceMatrix[0].xyz);gl_Position=projectionMatrix*c;}', fragmentShader: 'varying vec2 u;varying float s;void main(){float d=length(u)*2.;gl_FragColor=vec4(vec3(.62,.52,.56),smoothstep(1.,.1,d)*s);\n#include <colorspace_fragment>\n}' }) } }, [])
  useEffect(() => () => { D.g.dispose(); D.m.dispose() }, [D])
  useFrame(() => { const al = D.g.attributes.al as THREE.InstancedBufferAttribute; for (let i = 0; i < 18; i++) { al.setX(i, fall.current(i, o)); o.updateMatrix(); ref.current?.setMatrixAt(i, o.matrix) } al.needsUpdate = true; if (ref.current) ref.current.instanceMatrix.needsUpdate = true })
  return <instancedMesh ref={ref} args={[D.g, D.m, 18]} frustumCulled={false} raycast={() => null} renderOrder={11} />
}

// ---- Hlauparinn
const HUND = { x: 0, z: -60 }
/** Þegar leik lýkur: hundurinn sem náði í skóinn fer í boga fram fyrir og sest þar með fenginn. */
const BOGI = new THREE.CatmullRomCurve3((MJO ? [[3, -6], [5.6, -7], [7.4, -2], [6.8, 2.4], [5.7, 4]] : [[0, -6], [5, -8], [9.6, -3], [9.8, 3.4], [8.2, 6]]).map(([x, z]) => new THREE.Vector3(x, 0, z))), bv = new THREE.Vector3(), bs = new THREE.Vector3()
const TAKA = 0.42, EINKENNI: Record<Orsok, [Lif, string]> = { loft: ['berkjur', 'Vantar loft'], hjarta: ['hjarta', 'Hjartað er of hægt'], aedar: ['aedar', 'Of lítið blóð í fæturna'], melting: ['melting', 'Maturinn tekur blóðið'], orka: ['lifur', 'Orkan er að klárast'] }

export function Flottasvid({ G, onLok }: { G: Flotti; onLok: () => void }) {
  const v = useRef({ u: 0, k: 0, t: 0, X: 0, vX: 0, hu: 0.3, hk: 0, tt: 0, bodad: false }), skj = useRef<THREE.Group>(null), hl = useRef<THREE.Group>(null), inni = useRef<THREE.Group>(null), hun = useRef<THREE.Group>(null), ein = useRef<THREE.Group>(null), voff = useRef<THREE.Group>(null)
  const { camera, size } = useThree(), hund = useRef<HundGogn>({ s: situr(0), skor: false, reidi: 1 }), w = useMemo(() => new THREE.Vector3(), []), HH = useMemo(() => ({ hvild: hvild(TOM()) }), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), s = G.s, V = v.current, L = G.L; G.t += dt; V.tt += dt
    if (G.fasi === 'spil') { for (let r = dt; r > 1e-6; r -= 1 / 60) skref(s, Math.min(r, 1 / 60)); if (s.lok) { G.fasi = 'lok'; G.t = 0; V.bodad = false } }
    if (G.fasi === 'lok' && !V.bodad && G.t > (s.lok === 'vann' ? 2.4 : 3)) { V.bodad = true; onLok() }
    if (G.flass >= 0) { G.flass += dt; if (G.flass > 2.4) G.flass = -1 }
    // Hraði landsins. Eftir leikslok hægir hlauparinn á sér og stoppar.
    const spil = G.fasi === 'spil', lok = G.fasi === 'lok', tap = lok && s.lok === 'tapadi', vann = lok && s.lok === 'vann'
    if (G.fasi === 'byrjun') { V.X = 0; V.vX = 0 } else if (spil) { V.X = s.x; V.vX = s.v } else { V.vX = nalg(V.vX, 0, dt, tap ? 0.35 : 0.75); V.X += V.vX * dt }
    uX.value = V.X
    const hr = V.vX, threyta = spil ? kl(1.25 - s.kraftur * 1.2) : lok ? 0.6 : 0
    V.k = nalg(V.k, kl(hr / 3.4), dt, 0.18); V.t = nalg(V.t, threyta, dt, 0.4); V.u += (hr * EIN * dt) / skreflengd(V.k, V.t)
    const S = L.stada; hlaupa({ u: V.u, k: V.k, t: V.t }, V.tt, S)
    const hall = Math.atan((haed(V.X + 0.5) - haed(V.X - 0.5)) / EIN); S.rot[0] += (hall * 57.3) * (hall > 0 ? 1.25 : 0.8)
    if (s.stokk > 0 && spil) { const b = Math.sin((1 - s.stokk / 0.85) * Math.PI); S.upp += 5.6 * b; S.f[0].mx += (78 - S.f[0].mx) * b; S.f[0].hne += (20 - S.f[0].hne) * b; S.f[1].mx += (30 - S.f[1].mx) * b; S.f[1].hne += (110 - S.f[1].hne) * b; S.a[0].z += 40 * b; S.a[1].z += 40 * b }
    if (s.hras > 0 && spil) { const b = Math.sin(kl((1.5 - s.hras) / 1.5) * Math.PI), h = Math.sin(V.tt * 17); S.rot[0] += 26 * b; S.brj[0] += 12 * b; S.rot[2] += 9 * h * b; for (const i of [0, 1]) { S.a[i].z += 62 * b; S.a[i].x += (i ? -1 : 1) * 40 * h * b; S.a[i].oln *= 1 - 0.7 * b } }
    if (tap) { // Stendur á öðrum skónum, móður, og horfir á eftir hinum.
      const b = mjuk(0.7, 1.5, G.t), m = Math.sin(V.tt * 5.4); S.rot[0] += 8 * b; S.kvi[0] += 17 * b + 1.5 * m * b; S.brj[0] += 17 * b + 2.5 * m * b; S.hof[0] -= 34 * b; S.hof[1] += 30 * mjuk(1.1, 1.9, G.t); for (const i of [0, 1]) { S.f[i].mx += 24 * b; S.f[i].hne += 30 * b; S.a[i].x += 52 * b; S.a[i].oln += 22 * b; S.a[i].inn += 16 * b }
      const hik = Math.sin(kl((G.t - TAKA + 0.05) / 0.5) * Math.PI); S.f[1].hne += 40 * hik; S.rot[0] -= 14 * hik; for (const i of [0, 1]) S.a[i].z += 46 * hik }
    if (vann) { const b = mjuk(0.9, 1.5, G.t), m = Math.sin(V.tt * 9); S.rot[0] -= 4 * b; S.hof[0] -= 12 * b; for (const i of [0, 1]) { S.a[i].x += (158 + 7 * m - S.a[i].x) * b; S.a[i].z += (26 - S.a[i].z) * b; S.a[i].oln += (16 - S.a[i].oln) * b } S.upp += 0.9 * b * Math.max(0, m) }

    // Líffærin fylgja hermuninni.
    const e = s.e, al = G.flass < 0 ? 0 : mjuk(0, 0.22, G.flass) * (1 - mjuk(1.5, 2.4, G.flass))
    if (G.fasi === 'byrjun') { const h = HH.hvild; for (const k of ['puls', 'kraftur', 'berkjur', 'ondun', 'dypt', 'vodvablod', 'kvidblod', 'melting', 'lifur', 'adr', 'ljosop', 'sviti', 'sur', 'orka'] as const) L[k] = nalg(L[k], h[k], dt, 0.3); L.bod.length = 0; L.ferd.length = 0; L.taug = {} }
    else {
      L.puls = nalg(L.puls, 82 + 104 * e.hjarta, dt, 0.2); L.kraftur = e.hjarta; L.berkjur = e.berkjur; L.ondun = nalg(L.ondun, 24 + 14 * s.kraftur + 34 * (1 - s.f.loft), dt, 0.5); L.dypt = 0.25 + 0.75 * e.berkjur * (0.5 + 0.5 * s.f.loft)
      L.vodvablod = nalg(L.vodvablod, kl((s.f.blod - 0.52) / 0.4), dt, 0.25); L.kvidblod = kl(1 - 0.92 * e.melting); L.melting = kl(1 - 1.05 * e.melting); L.lifur = e.lifur; L.adr = s.adr
      L.ljosop = nalg(L.ljosop, 0.45 + 0.55 * kl((e.hjarta + s.adr + e.melting) / 1.4), dt, 0.4); L.sviti = kl(s.t / 26) * (0.35 + 0.65 * s.kraftur); L.sur = s.sur; L.orka = kl(Math.max(s.ork * 1.5, s.fordi * 0.9))
      L.bod = s.bod.map((b) => ({ l: b.l, u: kl((b.t / BOD_T - 0.28) / 0.72) })); L.ferd = s.ferd.map((f) => ({ u: f.t / FERD_T, m: f.m }))
      for (const l of ['hjarta', 'berkjur', 'aedar', 'melting', 'lifur'] as const) L.taug[l] = nalg(L.taug[l] ?? 0, s.halda[l] || s.bod.some((b) => b.l === l) ? 1 : 0, dt, 0.12); L.taug.mergur = nalg(L.taug.mergur ?? 0, s.halda.mergur ? s.hledsla : s.bod.some((b) => b.l === 'mergur') ? 1 : 0, dt, 0.1)
    }
    L.allt = al; if (al > 0) { L.puls = 182; for (const k of ['kraftur', 'berkjur', 'dypt', 'vodvablod', 'lifur', 'ljosop', 'adr'] as const) L[k] = Math.max(L[k], al); L.kvidblod = Math.min(L.kvidblod, 1 - al); L.melting = Math.min(L.melting, 1 - al) }
    L.skor[1] = !(tap && G.t > TAKA)
    if (hl.current) hl.current.rotation.x = -hall

    // Hundurinn.
    const bil = s.x - s.hundur; let hs: Hundastada, x = MJO ? 3.4 : 0, z = -(6 + 5 * 12.4), ry = 0, y = 0, reidi = 0.15, skor = false
    if (G.fasi === 'byrjun') { hs = situr(V.tt); V.hk = 0; V.hu = 0.3 }
    else if (spil) { V.hk = nalg(V.hk, 1, dt, 0.16); V.hu += (s.vh * EIN * dt) / 27; hs = V.hk < 0.98 ? blanda(situr(V.tt), stokk(V.hu, 1, V.tt), mjuk(0, 1, V.hk)) : stokk(V.hu, 1, V.tt); z = -(6.4 + 5 * Math.max(0, bil)); reidi = 1; const d = s.hundur - GIRDING; if (Math.abs(d) < 3.6) y = 5.4 * (1 - (d / 3.6) ** 2) }
    else if (tap) {
      skor = G.t > TAKA; reidi = skor ? 0 : 1; V.hu += dt * 1.5
      if (!skor) { hs = stokk(V.hu, 1, V.tt); z = -6.4 + 1.2 * mjuk(0, TAKA, G.t) }
      else { const u = mjuk(TAKA, 2.3, G.t); BOGI.getPointAt(u, bv); BOGI.getTangentAt(Math.min(0.999, u), bs); x = bv.x; z = bv.z; const st = mjuk(1.95, 2.6, G.t), a = Math.atan2(bs.x, bs.z), marki = MJO ? 0.15 : 0.72; ry = a + Math.atan2(Math.sin(marki - a), Math.cos(marki - a)) * mjuk(1.7, 2.5, G.t); hs = blanda(stokk(V.hu, 1, V.tt), situr(V.tt), st) }
    } else { // Hann stoppar við hliðið og stendur upp við það.
      const mark = (LEID - V.X) * EIN - 6.6, b = mjuk(1.1, 1.7, G.t), z0 = -(6.4 + 5 * Math.max(0, bil)); V.hu += dt * 1.4 * (1 - b); z = Math.min(mark, z0 + (mark - z0) * mjuk(0, 1.3, G.t)); reidi = 1 - b; hs = blanda(stokk(V.hu, 1, V.tt), uppi(V.tt), b) }
    hund.current = { s: hs, skor, reidi }; HUND.x = x; HUND.z = z
    const mh = V.X + z / EIN; if (hun.current) { hun.current.position.set(x, GOLF + haed(mh) - haed(V.X) + y, z); hun.current.rotation.set(-Math.atan((haed(mh + 0.5) - haed(mh - 0.5)) / EIN), ry, 0) }
    if (voff.current) { const a = spil && (G.t < 1.1 || (bil < 4.5 && (V.tt * 0.8) % 1 < 0.42)); voff.current.visible = a; voff.current.position.y = 11.8 }
    if (skj.current && !ROLEGT) { const h = kl(1 - bil / 7) * (spil ? 1 : 0); skj.current.position.y = 0.09 * h * Math.sin(V.tt * 41) - 0.1 * V.k * Math.abs(Math.sin(V.u * 6.283)); skj.current.position.x = 0.07 * h * Math.sin(V.tt * 37) }

    // Merki við líffærið sem vantar boð og staður líffæranna á skjánum.
    G.vandi = spil && s.t > 2.5 ? vandi(s) : null
    const F = LIDFYLKI.F; if (F && hl.current) {
      for (const l of Object.keys(STADIR) as Lif[]) { STADIR[l].a(F, w); if (ein.current && G.vandi && EINKENNI[G.vandi][0] === l) ein.current.position.copy(w); w.applyMatrix4(inni.current!.matrixWorld).project(camera); G.skjar[l] = [((w.x + 1) / 2) * size.width, ((1 - w.y) / 2) * size.height] }
      w.set(0, 3.4, -0.5).applyMatrix4(F[2]).applyMatrix4(inni.current!.matrixWorld).project(camera); G.skjar.maena = [((w.x + 1) / 2) * size.width, ((1 - w.y) / 2) * size.height]
    }
    if (ein.current) ein.current.visible = !!G.vandi
  }, -1)
  const ryk = (kvi: number) => (i: number, o: THREE.Object3D) => { const V = v.current; if (V.k < 0.5 || G.fasi === 'byrjun') return 0; const u = (V.tt * 1.9 + i / 18) % 1, h = kvi ? HUND.z : 0; o.position.set((kvi ? HUND.x : 0) + (slembi(i, 1) - 0.5) * 3.4, GOLF + 0.4 + u * (0.5 + 1.7 * slembi(i, 2)), h - 1 - u * (9 + 9 * slembi(i, 3))); o.scale.setScalar((1.6 + 4 * u) * (0.6 + slembi(i, 4))); return 0.2 * (1 - u) * Math.min(1, u * 6) }
  return <group ref={skj}>
    <Umhverfi G={G} />
    {/* Rótin er við jörðina svo hallinn snúi líkamanum um fæturna. */}
    <group ref={hl} position={[0, GOLF, 0]}><group ref={inni} position={[0, -GOLF, 0]}><Flottalikami f={() => G.L} /><group ref={ein} visible={false}><Merki position={[0, 0, 0]} texti="." flokkur="fremst fl-vandi i-leik" hlid={MJO ? -14 : -54} breyta={(e) => { const x = G.vandi && EINKENNI[G.vandi][1]; if (x && e.textContent !== x) e.textContent = x }} /></group></group></group>
    <group ref={hun}><Hundur f={() => hund.current} /><group ref={voff} visible={false}><Merki position={[0, 0, 4]} texti="VOFF!" flokkur="fl-voff i-leik" /></group></group>
    <Ryk f={ryk(0)} /><Ryk f={ryk(1)} />
  </group>
}
export { BREKKA, GIRDING, halli, LEID }
