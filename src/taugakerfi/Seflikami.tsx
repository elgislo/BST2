import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { LIT_T } from '../heili/Senur'
import { useLikanskra } from '../svid/net'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { vefjaefni } from '../svid/vefur'
import { LEID } from '../tharmar/form'
import { LIDFYLKI } from './Flottalikami'
import { taugefni, uTimi } from './flottaefni'
import { LIDIR, FYLKI } from './flottahlaup'
import { slongur } from './flottaleidir'
import { beinagrind, lidanet } from './flottmot'
import { BLODRUHALS, BRIS, ferill, GALL, lidslanga, MAGAOP, MAGI, OPID, SEFTAUGAR, SKEIFA, VB, VELINDA } from './sefleidir'
import { stod, type Leikur, type Stod } from './sefhermun'

/** Það sem Sef bætir við lifandi líkamann: vélindað, munnvatnskirtlana, skeifugörnina með gallblöðrunni og brisinu, blöðruna, bitann og seftaugarnar með hnoðunum við líffærin. */
export interface Sefastand { s: Leikur; /** Hvað er skoðað, og null utan leiks. */ syn: Stod | 'vitt'; /** Boð á ferð eftir taugunum, 0–1. */ bod: { q: keyof typeof SEFTAUGAR; u: number }[]; /** Tími frá því eitthvað gerðist: munnvatn, gall, sýra. */ t: number; /** Hvar bitinn er á milli gaffals og munns: 0 á gafflinum, 1 í munninum. */ inn: number }
type K = keyof typeof SEFTAUGAR
const KEYS = Object.keys(SEFTAUGAR) as K[], MAUK = '#c9a052', SKINN = '#include <common>\n#include <skinning_pars_vertex>\n'
const LOK = '\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'

/** Vélindað: gagnsær vöðvi. Bitinn þenur það, bylgjan herpir það fyrir ofan hann og hringvöðvinn neðst opnast. */
const velindaefni = () => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, uniforms: { b: { value: -1 }, h: { value: -1 }, o: { value: 0 }, s: { value: 1 }, y: { value: 0 }, uTimi },
  vertexShader: `${SKINN}attribute float leid;uniform float b,h,o;varying float l,k;varying vec3 vN,vV;void main(){l=leid;float x=(l-b)/.055,y=(l-h)/.04,z=(l-.985)/.04;k=exp(-y*y)*step(0.,h+.5);
vec3 objectNormal=normal;vec3 transformed=position+normal*(.085*exp(-x*x)-.052*k-.045*exp(-z*z)*(1.-o)+.05*exp(-z*z)*o);
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <skinning_vertex>
vec4 mv=modelViewMatrix*vec4(transformed,1.);gl_Position=projectionMatrix*mv;vN=normalize(normalMatrix*objectNormal);vV=normalize(-mv.xyz);}`,
  fragmentShader: `uniform float s,y,uTimi;varying float l,k;varying vec3 vN,vV;void main(){float d=abs(dot(normalize(vN),normalize(vV))),f=pow(1.-d,1.6);float r=.5+.5*sin(l*190.);vec3 c=mix(vec3(.66,.17,.18),vec3(1.,.44,.38),r*.35+f*.5);c=mix(c,vec3(1.,.82,.62)*1.25,k*.85);float q=smoothstep(1.-y,1.04-y,l+.012*sin(uTimi*7.+l*60.))*step(.02,y);c=mix(c,vec3(.8,.95,.16)*1.25,q*.85);gl_FragColor=vec4(c*1.12,min(1.,.62+.4*f+.4*k)*s);${LOK}` })

const useNet = (n: string) => { const { scene } = useLikanskra(`./models/${n}.glb`); return useMemo(() => { const u: Record<string, THREE.BufferGeometry> = {}; scene.traverse((o) => { if ((o as THREE.Mesh).isMesh) u[o.name] = (o as THREE.Mesh).geometry }); return u }, [scene]) }

export function Seflikami({ g }: { g: () => Sefastand }) {
  const atl = useNet('atlas'), utk = useNet('utkirtlar'), lif = useNet('liffaeri'), ref = useRef(g); ref.current = g
  const D = useMemo(() => {
    const b = beinagrind(LIDIR), ny = (q: THREE.BufferGeometry, m: THREE.Material, rod: number) => { const x = lidanet(q, m, b.sk); x.renderOrder = rod; return x }
    const taugar = {} as Record<K, { f: THREE.ShaderMaterial; e: THREE.ShaderMaterial; net: THREE.Mesh[] }>
    for (const k of KEYS) { const f = taugefni(LIT_T.sefF), e = taugefni('#ffe9a8'), L = SEFTAUGAR[k]; taugar[k] = { f, e, net: [ny(slongur(L.map((x) => x.p), 0.026, 70), f, 9), ny(slongur(L.map((x) => x.e), 0.03, 14), e, 9.2)] } }
    const ve = velindaefni(), vel = ny(lidslanga([...VELINDA, MAGAOP], (u) => 0.088 + 0.012 * Math.sin(u * 3)), ve, 6)
    // Vangakirtillinn er til öðrum megin. Hann er færður úr höfuðlíkaninu í hnit líkamans og speglaður.
    const v = utk.vangakirtill.clone().scale(0.1, 0.1, 0.1).translate(0, 6.55, -0.1), sp = v.clone().scale(-1, 1, 1), i = sp.index!.clone(); for (let j = 0; j < i.count; j += 3) { const a = i.getX(j); i.setX(j, i.getX(j + 1)); i.setX(j + 1, a) } sp.setIndex(i); sp.computeVertexNormals()
    const kirtlar = vefjaefni({ a: '#e8b878', b: '#b07a42', tid: 9, hryf: 0.02, blodrur: 1, btid: 26 })
    const skeifa = vefjaefni({ a: '#f0a888', b: '#c06a50', tid: 8, hryf: 0.018, gegn: 0.62 }), gall = vefjaefni({ a: '#6f9a3a', b: '#3f6420', tid: 7, hryf: 0.012, gljai: 1 }), bris = vefjaefni({ a: '#f0b45c', b: '#c07f38', tid: 9, hryf: 0.02, blodrur: 1, btid: 24 }), bladra = vefjaefni({ a: '#e8c866', b: '#b78a34', tid: 7, hryf: 0.014, gegn: 0.6 })
    skeifa.depthWrite = false; bladra.depthWrite = false; bladra.depthTest = false
    const mid = (q: THREE.BufferGeometry) => { q.computeBoundingBox(); return q.boundingBox!.getCenter(new THREE.Vector3()) }
    return { b, F0: FYLKI(), taugar, ve, vel, v, sp, kirtlar, skeifa, gall, bris, bladra, mg: mid(atl.gallbladra), mb: mid(lif.thvagbladra), sk: ferill(SKEIFA), gl: ferill(GALL), br: ferill(BRIS), tonn: new THREE.MeshPhysicalMaterial({ color: '#b8ae9b', roughness: 0.4, clearcoat: 0.8 }), tunga: vefjaefni({ a: '#d9606a', b: '#a63c48', tid: 14, hryf: 0.01 }), hnod: new THREE.MeshPhysicalMaterial({ color: '#f2b84e', emissive: '#ffb84a', emissiveIntensity: 0.22, roughness: 0.4, clearcoat: 0.8, depthTest: false, transparent: true }), vodvi: vefjaefni({ a: '#f0323c', b: '#a81420', tid: 12, hryf: 0.02 }) }
  }, [atl, utk, lif])
  useEffect(() => () => { for (const x of [D.v, D.sp, D.vel.geometry, D.ve, D.kirtlar, D.skeifa, D.gall, D.bris, D.bladra, D.tonn, D.tunga, D.hnod, D.vodvi]) x.dispose(); for (const k of KEYS) { D.taugar[k].net.forEach((n) => n.geometry.dispose()); D.taugar[k].f.dispose(); D.taugar[k].e.dispose() } }, [D])
  useEffect(() => { D.vodvi.depthTest = false; D.vodvi.transparent = true }, [D])
  const hopar = useRef<(THREE.Group | null)[]>([]), hn = useRef<(THREE.Mesh | null)[]>([]), biti = useRef<THREE.Group>(null), kj = useRef<THREE.Group>(null), opl = useRef<THREE.Mesh>(null), gb = useRef<THREE.Group>(null), sg = useRef<THREE.Group>(null), bl = useRef<THREE.Group>(null), blop = useRef<THREE.Mesh>(null), op2 = useRef<THREE.Mesh>(null), mg = useRef<THREE.Group>(null), kjg = useRef<THREE.Group>(null), sync = useRef<Record<string, number>>({}), A = useRef<Sefastand | null>(null)
  const w = useMemo(() => ({ v: new THREE.Vector3(), p: new THREE.Vector3() }), [])
  const HN = useMemo(() => KEYS.flatMap((k) => SEFTAUGAR[k].map((x) => ({ k, p: x.hnod, l: k === 'munnur' ? 3 : k === 'bladra' ? 0 : k === 'tharmar' ? 1 : 2 }))), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), a = ref.current(), s = a.s, F = LIDFYLKI.F ?? D.F0, q = stod(s), Y = sync.current; A.current = a
    D.b.stilla(F); hopar.current.forEach((h, i) => h?.matrix.copy(F[i]))
    const synd = (n: string, m: boolean, T = 0.25) => (Y[n] = (Y[n] ?? 0) + ((m ? 1 : 0) - (Y[n] ?? 0)) * (1 - Math.exp(-dt / T))), leik = a.syn !== 'vitt'
    // Taugarnar: aðeins sú sem er í notkun lýsir, auk þeirrar sem fer í hjartað.
    for (const k of KEYS) { const x = D.taugar[k], v = synd(`t${k}`, k === 'hjarta' || (leik && a.syn === k)), pf = x.f.uniforms.p.value as number[], pe = x.e.uniforms.p.value as number[]; let i = 0
      for (const b of a.bod) if (b.q === k && i < 5) { pf[i] = Math.min(1.4, b.u / 0.72); pe[i++] = b.u > 0.7 ? ((b.u - 0.7) / 0.3) * 1.35 : -1 } for (; i < 5; i++) pf[i] = pe[i] = -1
      x.f.uniforms.s.value = (k === 'hjarta' ? 0.42 : 0.7) * v; x.e.uniforms.s.value = 0.9 * v; x.net.forEach((n) => { n.visible = v > 0.03 }) }
    HN.forEach((h, i) => { const m = hn.current[i]; if (!m) return; const v = Y[`t${h.k}`]; let g = 0; for (const b of a.bod) if (b.q === h.k) g = Math.max(g, 1 - Math.abs(b.u - 0.76) / 0.2); m.scale.setScalar(v * (0.9 + 0.9 * Math.max(0, g))); m.visible = v > 0.03 })
    // Munnurinn og bitinn.
    const tygg = q === 'munnur' && a.inn >= 1 ? 0.5 + 0.5 * Math.sin(a.t * 9) : 0; kj.current?.position.set(0, -0.05 * tygg, 0)
    if (kjg.current) { const v = synd('kirtlar', leik && a.syn === 'munnur'); kjg.current.scale.setScalar(1); kjg.current.visible = v > 0.02; D.kirtlar.emissiveIntensity = 0; D.kirtlar.userData.u.vR.value = 0.25 + 1.6 * s.kirtlar }
    if (biti.current) { const B = biti.current, i = s.i; B.visible = i >= 1 && i <= 3 && a.inn >= 1; let r = 1
      if (i === 1) { w.v.set(0.05 * Math.sin(a.t * 4.5), 6.09 + 0.02 * Math.sin(a.t * 9), 0.7).applyMatrix4(F[3]); r = 0.95 }
      else if (i === 2) VB.a(s.biti, F, w.v)
      else { VB.a(1, F, w.v); w.p.set(...MAGI).applyMatrix4(F[2]); w.v.lerp(w.p, mjuk(0.15, 1, s.fr)) }
      const x = i === 1 ? tygg : 0; B.position.copy(w.v); B.scale.set(r * (1 + 0.16 * x), r * (1 - 0.22 * x) * (i === 2 ? 1.25 : 1), r * (1 + 0.1 * x)); B.rotation.set(0, a.t * (i === 1 ? 1.4 : 0.2), 0.3) }
    const v2 = D.ve.uniforms; v2.b.value = s.i === 2 ? s.biti : s.i === 3 && s.fr < 1 ? 1 + s.fr * 0.2 : -1; v2.h.value = s.i === 2 && (s.nidri || s.slapp > 0) ? Math.min(1.02, s.hringur) : -1; v2.o.value = s.i === 3 ? s.op : 0; v2.y.value += ((s.i === 3 ? s.syra * 0.5 : s.i === 4 && s.skila?.k === 'syra' ? 0.5 * Math.max(0, 1 - (s.t - s.skila.t) / 2.4) : 0) - v2.y.value) * (1 - Math.exp(-dt / 0.12)); v2.s.value = synd('vel', leik && (a.syn === 'velinda' || a.syn === 'loka' || a.syn === 'munnur')) * 0.82 + 0.18
    if (opl.current) { const v = synd('lok', leik && (a.syn === 'loka' || a.syn === 'velinda')); opl.current.visible = v > 0.03; opl.current.scale.setScalar((0.8 + 0.55 * s.op * (s.i === 3 ? 1 : 0)) * v); D.vodvi.userData.u.vR.value = 0.3 + 0.8 * s.op }
    // Skeifugörnin.
    if (sg.current) { const v = synd('sk', leik && a.syn === 'skeifa'); sg.current.visible = v > 0.03; D.skeifa.opacity = 0.62 * v; D.gall.transparent = D.bris.transparent = true; D.gall.opacity = D.bris.opacity = v; if (op2.current) { const nal = s.i === 5 ? s.mauk.some((m) => !m.hitt && Math.abs(m.u - 0.5) < 0.125) : false; op2.current.scale.setScalar(nal ? 1.35 + 0.12 * Math.sin(a.t * 16) : 1); (op2.current.material as THREE.MeshBasicMaterial).color.set(nal ? '#ffe45a' : '#b8d46a') } }
    if (gb.current) { const k = s.i === 5 ? s.kreist : 0, h = 1 - 0.28 * Math.sin(Math.min(1, k * 1.4) * Math.PI) - 0.08 * s.hittir; gb.current.scale.set(h, 1 - (1 - h) * 0.6, h) }
    // Maukið í maganum.
    if (mg.current) { const v = s.i === 4 ? s.fr : s.i > 4 ? Math.max(0, 1 - (s.i - 4) * 0.55) : 0; mg.current.scale.setScalar(0.001 + v ** 0.5) ; mg.current.rotation.z -= dt * s.hradi * (s.i === 4 ? 0.8 : 0) }
    // Blaðran: full þar til hún fær boðin, þá dregst veggurinn saman og innri hringvöðvinn opnast.
    if (bl.current) { const v = synd('bl', leik && a.syn === 'bladra'), fullt = s.i === 7 ? 1 - s.fr : 0.5; bl.current.visible = v > 0.03; const r = (0.75 + 0.75 * fullt) * (1 + (s.i === 7 && s.fr <= 0 ? 0.025 * Math.sin(a.t * 6) : 0) - 0.05 * s.samdr); bl.current.scale.set(r, r * (0.85 + 0.35 * fullt), r); bl.current.position.set(D.mb.x, -0.62 + 0.34 * r * (0.85 + 0.35 * fullt), D.mb.z); D.bladra.opacity = 0.7 * v; D.bladra.userData.u.vR.value = 0.2 + 0.6 * s.samdr * v }
    if (blop.current) { const v = synd('bo', leik && a.syn === 'bladra'); blop.current.visible = v > 0.03; blop.current.scale.setScalar(v * (0.85 + 0.75 * (s.i === 7 ? s.op : 0))) }
  })
  const n0 = 25, SM = useMemo(() => LEID.slice(n0, LEID.length).filter((p, i, L) => i < L.findIndex((x) => x.y < 0.62 && x.x < -0.55 && x.z < 0.42)), []), glans = (i: number, o: THREE.Object3D, u: number, r: number) => { const k = Math.max(0, Math.min(SM.length - 2, u * (SM.length - 1))), j = Math.floor(k); o.position.copy(SM[j]).lerp(SM[j + 1], k - j); o.position.x += (slembi(i, 1) - 0.5) * r; o.position.y += (slembi(i, 2) - 0.5) * r; o.position.z += (slembi(i, 3) - 0.5) * r }
  const lykk = useRef(0), leik = (q: Stod) => A.current?.syn === q
  useFrame((_, dt) => { const s = A.current?.s; if (s) { const m = s.i === 6 ? s.lykkjur / 6 : s.i > 6 ? 1.2 : 0; lykk.current += (m - lykk.current) * (1 - Math.exp(-Math.min(dt, 0.05) / 0.28)); if (s.i < 6) lykk.current = 0 } })
  return <>
    <primitive object={D.vel} />{KEYS.flatMap((k) => D.taugar[k].net.map((n, i) => <primitive key={`${k}${i}`} object={n} />))}
    <group ref={biti}><mesh scale={[0.15, 0.13, 0.15]} renderOrder={7}><icosahedronGeometry args={[1, 4]} /><meshPhysicalMaterial color="#a8562e" roughness={0.45} clearcoat={0.8} emissive="#a8562e" emissiveIntensity={0.25} depthTest={false} transparent /></mesh>{[[0.08, 0.06, 0.08, '#f0d060'], [-0.09, -0.03, 0.09, '#7fae44'], [0.02, -0.08, 0.11, '#f0d060'], [-0.04, 0.09, 0.08, '#c8402e']].map(([x, y, z, c], i) => <mesh key={i} position={[x as number, y as number, z as number]} renderOrder={7.1}><sphereGeometry args={[0.045, 14, 10]} /><meshPhysicalMaterial color={c as string} roughness={0.4} clearcoat={0.8} emissive={c as string} emissiveIntensity={0.25} depthTest={false} transparent /></mesh>)}</group>
    {[0, 1, 2, 3].map((l) => <group key={l} ref={(x) => { hopar.current[l] = x }} matrixAutoUpdate={false}>
      {HN.map((h, i) => (h.l === l ? <mesh key={i} ref={(m) => { hn.current[i] = m }} position={h.p} material={D.hnod} renderOrder={9.4} raycast={() => null}><sphereGeometry args={[0.054, 20, 16]} /></mesh> : null))}
      {l === 3 && <><mesh geometry={atl.tennur} material={D.tonn} renderOrder={1} /><group ref={kj}><mesh geometry={atl.tunga} material={D.tunga} renderOrder={1} /></group><group ref={kjg}><mesh geometry={atl.munnvatnskirtlar} material={D.kirtlar} renderOrder={1} /><mesh geometry={D.v} material={D.kirtlar} renderOrder={1} /><mesh geometry={D.sp} material={D.kirtlar} renderOrder={1} /></group>
        <Agnir n={64} litur="#a8e4ff" ljos={0.7} r={0.034} f={(i, t, o) => { const s = A.current?.s; if (!s || !leik('munnur') || slembi(i, 9) > s.kirtlar * 1.6) return false; const h = i % 2 ? 1 : -1, vangi = i % 4 < 2, u = (slembi(i, 1) + t * 2.1) % 1, a = vangi ? [h * 0.5, 6.18, 0.25] : [h * 0.2, 5.92, 0.42]; o.position.set(a[0] * (1 - u) + (slembi(i, 2) - 0.5) * 0.1, a[1] + (6.1 - a[1]) * u + 0.06 * Math.sin(u * 3.1), a[2] + (0.72 - a[2]) * u + (slembi(i, 3) - 0.5) * 0.08); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5) * (0.7 + 0.7 * slembi(i, 4))) }} />
        <Agnir n={9} litur="#b8eaff" ljos={0.5} r={0.05} f={(i, _t, o) => { const s = A.current?.s; if (!s || !(s.skila?.k === 'slef')) return false; const u = s.t - s.skila.t - i * 0.05; if (u < 0 || u > 1.3) return false; o.position.set(0.12 + 0.01 * i, 6 - Math.min(u, 0.35) * 0.5 - Math.max(0, u - 0.35) ** 2 * 6, 1.0 + 0.05 * u); o.scale.set(1, 1 + 1.3 * u, 1) }} /></>}
      {l === 2 && <>
        <mesh ref={opl} position={MAGAOP} rotation={[1.02, 0.35, 0]} material={D.vodvi} renderOrder={6.5}><torusGeometry args={[0.15, 0.056, 18, 48]} /></mesh>
        {/* Magasýra og mauk. Sýran leitar upp ef hringvöðvinn er of lengi opinn. */}
        <Agnir n={46} litur="#d8ea4a" ljos={0.75} r={0.045} f={(i, t, o) => { const s = A.current?.s; if (!s || s.i !== 3) return false; const k = i / 46, upp = Math.min(1, s.syra * 1.25), u = (k + t * 0.35) % 1; if (i % 3 === 0 && upp > 0.02) { const y = u * upp; o.position.set(0.14 - 0.12 * Math.min(1, y * 2) + (slembi(i, 1) - 0.5) * 0.12, 2.85 + y * 1.5, 0.12 - 0.25 * Math.min(1, y * 1.6) + (slembi(i, 2) - 0.5) * 0.1); o.scale.setScalar(1.15 * Math.min(1, u * 6, (1 - u) * 5)) } else { o.position.set(0.52 + (slembi(i, 3) - 0.5) * 0.62, 2.12 + 0.34 * slembi(i, 4) + 0.03 * Math.sin(t * 3 + i), 0.52 + (slembi(i, 5) - 0.5) * 0.4); o.scale.setScalar(0.9 + 0.6 * slembi(i, 6)) } }} />
        <group position={[0.5, 2.42, 0.52]}><group ref={mg}><Agnir n={110} litur={MAUK} ljos={0.28} r={0.075} f={(i, t, o) => { const u = 1 - (2 * (i + 0.5)) / 110, a = i * 2.39996, r = Math.sqrt(1 - u * u); o.position.set(Math.cos(a) * r * 0.33, Math.sin(a) * r * 0.36, u * 0.24); o.scale.setScalar(1.1 + 0.3 * Math.sin(t * 3 + i)) }} /></group></group>
        <Agnir n={26} litur="#e8f06a" ljos={0.8} r={0.03} f={(i, t, o) => { const s = A.current?.s; if (!s || s.i !== 4 || slembi(i, 5) > 0.25 + s.hradi * 0.16) return false; const u = (slembi(i, 1) + t * 0.9) % 1, a = slembi(i, 2) * 6.28; o.position.set(0.5 + Math.cos(a) * 0.52 * (1 - u * 0.6), 2.44 + Math.sin(a) * 0.5 * (1 - u * 0.6), 0.55 + 0.25 * slembi(i, 3)); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 5)) }} />
        <group ref={sg}><mesh geometry={atl.skeifugorn} material={D.skeifa} renderOrder={3} />
          <mesh ref={op2} position={OPID} renderOrder={8}><torusGeometry args={[0.075, 0.018, 12, 36]} /><meshBasicMaterial color="#b8d46a" depthTest={false} transparent toneMapped={false} /></mesh>
          {[0, 1].map((k) => <Agnir key={k} n={22} litur={k ? '#ffd27a' : '#8fc22e'} ljos={0.9} r={0.034} f={(i, _t, o) => { const s = A.current?.s; if (!s || s.kreist <= 0.02) return false; const u = (1 - s.kreist) * 1.5 - i * 0.022; if (u <= 0 || u >= 1) return false; (k ? D.br : D.gl).getPointAt(u, o.position); o.position.x += (slembi(i, 1) - 0.5) * 0.05; o.position.y += (slembi(i, 2) - 0.5) * 0.05 }} />)}
          {[0, 1].map((k) => <Agnir key={k} n={48} litur={k ? '#9bb83a' : MAUK} ljos={k ? 0.6 : 0.3} r={0.052} f={(i, t, o) => { const s = A.current?.s, m = s?.mauk[Math.floor(i / 16)]; if (!m || s!.i !== 5) return false; if ((m.hitt && m.u > 0.45 ? 1 : 0) !== k) return false; const j = i % 16, u = m.u + (slembi(j, 1) - 0.5) * 0.07; if (u <= 0 || u >= 1) return false; D.sk.getPointAt(u, o.position); o.position.x += (slembi(j, 2) - 0.5) * 0.13; o.position.y += (slembi(j, 3) - 0.5) * 0.13; o.position.z += (slembi(j, 4) - 0.5) * 0.13; o.scale.setScalar(Math.min(1, m.u * 9, (1 - m.u) * 9) * (0.8 + 0.4 * Math.sin(t * 5 + j) ** 2)) }} />)}
          <group position={D.mg}><group ref={gb}><mesh geometry={atl.gallbladra} material={D.gall} position={[-D.mg.x, -D.mg.y, -D.mg.z]} renderOrder={2} /></group></group><Brisid efni={D.bris} /></group></>}
      {l === 1 && <Agnir n={90} litur="#ffd45a" ljos={1} r={0.062} f={(i, t, o) => { const s = A.current?.s; if (!s || !(leik('tharmar') || s.i === 6)) return false; const u = lykk.current * 0.92 + 0.02 - slembi(i, 7) * 0.075; if (u < 0 || u > 1) return false; glans(i, o, u, 0.12); o.scale.setScalar(0.8 + 0.35 * Math.sin(t * 6 + i)) }}><icosahedronGeometry args={[0.062, 2]} /></Agnir>}
      {l === 0 && <><group ref={bl}><mesh geometry={lif.thvagbladra} material={D.bladra} position={[-D.mb.x, -D.mb.y, -D.mb.z]} renderOrder={6} /></group><mesh ref={blop} position={BLODRUHALS} rotation={[1.45, 0, 0]} material={D.vodvi} renderOrder={6.5}><torusGeometry args={[0.1, 0.045, 16, 40]} /></mesh>
        <Agnir n={40} litur="#ffe25a" ljos={0.7} r={0.035} f={(i, t, o) => { const s = A.current?.s; if (!s || s.i !== 7 || s.samdr < 0.5 || !(s.fr > 0 || s.leki > 0)) return false; const u = (i / 40 + t * 1.5) % 1; o.position.set(BLODRUHALS[0] + (slembi(i, 1) - 0.5) * 0.05, BLODRUHALS[1] - 0.05 - u * 1.25, BLODRUHALS[2] + 0.12 * u); o.scale.set(1, 1.7, 1); o.scale.multiplyScalar(Math.min(1, u * 9, (1 - u) * 6)) }} /></>}
    </group>)}
  </>
}
function Brisid({ efni }: { efni: THREE.Material }) { return <mesh geometry={useNet('likami').bris} material={efni} renderOrder={2} /> }
