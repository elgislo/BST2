import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { useSima } from '../Litningar'
import { K, Mott, Rammi, S, slanga, type P3 } from '../Rammi'

const VEGGUR = '#c98a86', BLOD = '#a83c48', VOKVI = '#c8a060', HIMNA = '#d86a8a', HVIT = '#b8a0e0', SUR = '#7ac0e8', SURF = '#8ad0a0', OR = '#c8b088', BOD = '#f0a040'

/* ---------- Ein lungnablaðra í sneið ---------- */
const R = 1.7, OP = 0.42, NF = 22
/** Horn meðfram veggnum. 0 er öðrum megin við opið efst og 1 hinum megin. */
const horn = (u: number) => Math.PI / 2 + OP + u * (Math.PI * 2 - 2 * OP)
const bogi = (r: number, a: number, b: number, bylgja = 0, n = 60): P3[] => Array.from({ length: n + 1 }, (_, i) => { const w = horn(a + (b - a) * (i / n)), q = r + bylgja * Math.sin(i * 0.9) * Math.sin(i * 0.37); return [Math.cos(w) * q, Math.sin(w) * q, 0] })
const HARAED = slanga(bogi(R + 0.42, 0, 1), 0.21, 160), LOFT = [-1, 1].map((h) => slanga([[h * 0.72, 1.6, 0], [h * 0.5, 2.05, 0], [h * 0.46, 2.9, 0]], 0.09, 30))
const HIMNUR = [slanga(bogi(R - 0.2, 0.06, 0.36, 0.05), 0.11, 90), slanga(bogi(R - 0.2, 0.41, 0.63, 0.05), 0.12, 90), slanga(bogi(R - 0.2, 0.68, 0.95, 0.05), 0.11, 90)]
interface Stada { vatn?: number; hvit?: number; himna?: number; surf?: number; orv?: number; dau?: number; bod?: number; sur: number }
function Bladra({ a, merki, lykill }: { a: Stada; merki: string; lykill: number }) {
  const vatn = useMjukt(a.vatn ?? 0, 0.7), hvit = useMjukt(a.hvit ?? 0, 0.7), himna = useMjukt(a.himna ?? 0, 0.8), surf = useMjukt(a.surf ?? 0, 1), orv = useMjukt(a.orv ?? 0, 0.7), dau = useMjukt(a.dau ?? 0, 0.8), bod = useMjukt(a.bod ?? 0, 1), sur = useMjukt(a.sur, 1)
  const g = useNet('blodfrumur'), hopur = useRef<THREE.Group>(null), himnuefni = useMemo(() => new THREE.MeshPhysicalMaterial({ color: HIMNA, transparent: true, opacity: 0, roughness: 0.5, clearcoat: 0.3, envMapIntensity: 0.3 }), []), litaheil = useMemo(() => new THREE.Color(VEGGUR), []), litadau = useMemo(() => new THREE.Color('#5a4450'), [])
  const vokvi = useMemo(() => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { y: { value: -2 }, t: { value: 0 }, l: { value: new THREE.Color(VOKVI) } }, vertexShader: 'varying vec3 q;void main(){q=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `uniform float y,t;uniform vec3 l;varying vec3 q;void main(){float h=y+.04*sin(q.x*4.+t*1.6)+.02*sin(q.x*9.-t*2.1);if(q.y>h)discard;float b=smoothstep(h-.07,h,q.y);gl_FragColor=vec4(l*(.5+.35*b+.12*(q.y+1.7)/2.),.72);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }` }), [])
  const haed = () => -R + 0.05 + 2.1 * vatn.current
  useFrame(({ clock }) => { const t = clock.elapsedTime; vokvi.uniforms.y.value = haed(); vokvi.uniforms.t.value = t; himnuefni.opacity = 0.95 * himna.current; if (hopur.current) hopur.current.scale.setScalar(1 + (0.035 - 0.025 * Math.max(vatn.current, orv.current)) * Math.sin(t * 1.4)) })
  return <Rammi y={0.2} snu={[0.1, -0.2, 0]}><group ref={hopur}>
    {/* Bakhlið blöðrunnar */}
    <mesh rotation={[Math.PI / 2, 0, 0]} renderOrder={1} raycast={() => null}><sphereGeometry args={[R, 56, 30, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} /><meshPhysicalMaterial color="#8a5a68" transparent opacity={0.28} side={THREE.DoubleSide} depthWrite={false} roughness={0.8} envMapIntensity={0.2} /></mesh>
    {LOFT.map((q, i) => <mesh key={i} geometry={q} raycast={() => null}><Mott c={VEGGUR} /></mesh>)}
    <mesh geometry={HARAED} renderOrder={5} raycast={() => null}><meshPhysicalMaterial color="#c05a68" transparent opacity={0.3} depthWrite={false} side={THREE.DoubleSide} roughness={0.5} envMapIntensity={0.3} /></mesh>
    <Agnir n={34} litur={BLOD} ljos={0.08} f={(i, t, o) => { const w = horn((i / 34 + t * 0.025) % 1); o.position.set(Math.cos(w) * (R + 0.42), Math.sin(w) * (R + 0.42), 0.02); o.rotation.set(0.5, i, w); o.scale.setScalar(0.125) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    {/* Frumurnar í veggnum. Fjórar þeirra eru gildari og búa til yfirborðsspennuefni. */}
    <Agnir n={NF} litur="#fff" ljos={0} lita={(i, c) => { c.copy(litaheil).lerp(litadau, slembi(i, 141) < 0.55 ? dau.current : 0) }} f={(i, t, o) => { const w = horn((i + 0.5) / NF), d = slembi(i, 141) < 0.55 ? dau.current : 0, gild = i % 6 === 2, r = R - 0.02 - 0.12 * d; o.position.set(Math.cos(w) * r, Math.sin(w) * r, 0.03 * Math.sin(t + i) * d); o.rotation.z = w + d * 0.5 * (slembi(i, 142) - 0.5); o.scale.set(gild ? 2.1 : 1 + 0.9 * orv.current, 1 - 0.35 * d, 1.6) }}><capsuleGeometry args={[0.065, 0.33, 8, 16]} /></Agnir>
    {/* Yfirborðsspennuefni innan á veggnum */}
    <Agnir n={64} litur={SURF} ljos={0.15} r={0.042} f={(i, t, o) => { if (slembi(i, 143) > surf.current) return false; const w = horn((i + 0.5) / 64), r = R - 0.19 + 0.015 * Math.sin(t * 2 + i); o.position.set(Math.cos(w) * r, Math.sin(w) * r, 0.1) }} />
    <mesh material={vokvi} position={[0, 0, 0.06]} renderOrder={3} raycast={() => null}><circleGeometry args={[R - 0.09, 80]} /></mesh>
    {HIMNUR.map((q, i) => <mesh key={i} geometry={q} material={himnuefni} position={[0, 0, 0.12]} renderOrder={4} raycast={() => null} />)}
    {/* Örvefur í veggnum og inni í blöðrunni */}
    <Agnir n={90} litur={OR} ljos={0.03} f={(i, _t, o) => { const k = S(orv.current, slembi(i, 144) * 0.6, slembi(i, 144) * 0.6 + 0.3); if (k < 0.03) return false; const w = horn(slembi(i, 145)), r = R - 0.42 + 0.5 * slembi(i, 146); o.position.set(Math.cos(w) * r, Math.sin(w) * r, 0.1 + 0.15 * slembi(i, 147)); o.rotation.z = w + (slembi(i, 148) - 0.5) * 0.9; o.scale.set(k, k, k) }}><capsuleGeometry args={[0.022, 0.5, 5, 8]} /></Agnir>
    {/* Átfruma sendir boð og daufkyrningar elta þau úr blóðinu */}
    <Agnir n={1} litur="#c88a58" ljos={0.05} f={(_i, t, o) => { if (bod.current < 0.03) return false; o.position.set(-0.45 + 0.05 * Math.sin(t), -0.75, 0.3); o.rotation.set(0.2 * t, 0.3 * t, 0); o.scale.setScalar(0.52 * bod.current) }}><primitive object={g.einkirningur} attach="geometry" /></Agnir>
    <Agnir n={46} litur={BOD} ljos={0.3} r={0.045} f={(i, t, o) => { if (slembi(i, 149) > bod.current) return false; const u = (slembi(i, 150) + t * 0.16) % 1, w = i * 2.4, r = 0.3 + 1.7 * u, x = -0.45 + Math.cos(w) * r, y = -0.75 + Math.sin(w) * r; if (Math.hypot(x, y) > R + 0.3) return false; o.position.set(x, y, 0.35); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
    <Agnir n={14} litur={HVIT} ljos={0.08} f={(i, t, o) => { const k = S(hvit.current * 14 - i, 0, 1); if (k < 0.03) return false; const u = Math.min(1, ((t * 0.09 + slembi(i, 151)) % 1.6)), w = horn(0.12 + 0.76 * ((i * 0.618) % 1)), inn = S(u, 0.15, 0.8), r = R + 0.42 - inn * (0.75 + 0.95 * slembi(i, 152)); o.position.set(Math.cos(w) * r, Math.sin(w) * r, 0.22); o.rotation.set(t * 0.3 + i, i, 0); o.scale.setScalar(0.3 * k * (0.75 + 0.25 * Math.min(1, u * 6))) }}><primitive object={g.neutrofill} attach="geometry" /></Agnir>
    {/* Súrefni kemur inn um opið og fer yfir í blóðið þar sem leiðin er greið */}
    <Agnir n={70} litur={SUR} ljos={0.3} r={0.055} f={(i, t, o) => {
      const u = (slembi(i, 153) + t * 0.13) % 1, w = horn(slembi(i, 154)), kemst = slembi(i, 155) < sur.current, a1 = S(u, 0, 0.32), b1 = S(u, 0.3, 0.95), r = kemst ? R + 0.42 : R - 0.32
      let x = 0.22 * (slembi(i, 156) - 0.5) * (1 - b1) + Math.cos(w) * r * b1, y = (3 - 2.2 * a1) * (1 - b1) + Math.sin(w) * r * b1; const h = haed() + 0.06; if (y < h && Math.hypot(x, y) < R - 0.05) { x += 0.02 * Math.sin(t * 3 + i); y = h }
      o.position.set(x, y, 0.28); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9))
    }} />
  </group>
    <Merki key={lykill} position={[0, -2.75, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}
export const Bladran = ({ v }: Senueigindi) => <Bladra lykill={v} a={[{ surf: 1, sur: 0.95 }, { vatn: 0.62, hvit: 0.5, dau: 0.7, sur: 0.25 }][v]} merki={['Súrefnið á greiða leið', 'Vökvinn heftir leiðina'][v]} />
export const Bolgan = ({ v }: Senueigindi) => <Bladra lykill={v} a={[{ bod: 1, surf: 0.9, sur: 0.8 }, { bod: 0.7, hvit: 1, dau: 0.5, surf: 0.4, vatn: 0.18, sur: 0.5 }, { hvit: 0.6, dau: 1, himna: 1, vatn: 0.42, sur: 0.12 }][v]} merki={['Átfruma sendir boð', 'Daufkyrningar streyma inn', 'Himnur klæða blöðruna'][v]} />
export const Batinn = ({ v }: Senueigindi) => <Bladra lykill={v} a={[{ himna: 1, dau: 1, hvit: 0.6, vatn: 0.5, sur: 0.12 }, { surf: 0.9, himna: 0.05, sur: 0.9 }, { orv: 1, surf: 0.4, sur: 0.35 }][v]} merki={['Bráð bólga', 'Veggurinn grær', 'Örvefur gerir lungun stíf'][v]} />

/* ---------- Bolurinn og lungun ---------- */
const LUNGU = ['lungaHE', 'lungaHM', 'lungaHN', 'lungaVE', 'lungaVN'], MIDJA = 4
/** Húð bolsins fjarar út við mitti og hendur svo lungun fái að njóta sín. */
function useBolur() {
  return useMemo(() => new THREE.ShaderMaterial({ transparent: true, depthWrite: false,
    vertexShader: 'varying vec3 n,v,q;void main(){q=position;vec4 e=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-e.xyz);gl_Position=projectionMatrix*e;}',
    fragmentShader: `varying vec3 n,v,q;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),1.8),a=smoothstep(-.6,1.4,q.y);gl_FragColor=vec4(vec3(.5,.42,.68)*(.35+.65*f),(.12+.5*f)*a);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` }), [])
}
function useLungu() {
  return useMemo(() => { const e = new THREE.ShaderMaterial({ uniforms: { k: { value: 0 }, m: { value: 0 }, d: { value: 0 } },
    vertexShader: 'varying vec3 n,v,w;uniform float m;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;vec4 e=viewMatrix*q;n=normalize(normalMatrix*normal);v=normalize(-e.xyz);gl_Position=projectionMatrix*e;}',
    /* k: hve hátt samfallið nær neðan frá. m: hæð miðjunnar. d: jöfn dökkun. */
    fragmentShader: `uniform float k,m,d;varying vec3 n,v,w;void main(){vec3 a=normalize(n);float l=.3+.65*max(0.,dot(a,normalize(vec3(-.3,.8,.6)))),f=pow(1.-max(0.,dot(a,normalize(v))),2.5);
      float y=w.y-m+.05*sin(w.x*9.)+.04*sin(w.z*11.+w.x*5.),s=max(d,1.-smoothstep(k-.12,k+.12,y));vec3 c=mix(vec3(.86,.5,.48),vec3(.28,.08,.16),s);gl_FragColor=vec4(c*l+f*.12,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` }); return e }, [])
}
const LEIDIR: P3[][] = [[[0, 6.3, 0.75], [0, 5.9, 0.3], [0, 4.9, 0.05], [-0.35, 4.3, 0.1], [-0.7, 3.5, 0.2]], [[0, 6.3, 0.75], [0, 5.9, 0.3], [0, 4.9, 0.05], [0.35, 4.3, 0.1], [0.7, 3.5, 0.2]], [[-0.4, 0.7, 0.5], [-0.12, 1.6, 0.1], [-0.05, 3.2, 0.2], [-0.3, 3.9, 0.2], [-0.75, 4.1, 0.3]], [[0.5, 0.7, 0.5], [0.05, 1.6, 0.1], [0.05, 3.2, 0.2], [0.35, 3.9, 0.2], [0.75, 4.1, 0.3]]]
/** v: 0 skaðinn kemur um loftveginn, 1 hann berst með blóðinu. */
export function Orsakir({ v }: Senueigindi) {
  const sima = useSima(), l = useNet('likami'), o = useNet('ondun'), hud = useBolur(), lungu = useLungu(), t0 = useTimi(v), snu = useRef<THREE.Group>(null), F = useMemo(() => LEIDIR.map((p) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)))), []), w = useMemo(() => new THREE.Vector3(), [])
  useFrame(({ clock }) => { lungu.uniforms.k.value = -9; lungu.uniforms.d.value = 0.85 * S(t0.current, 1.5, 6); if (snu.current) snu.current.rotation.y = 0.3 * Math.sin(clock.elapsedTime * 0.4) })
  return <group position={sima ? [0.1, 1.1, 0] : [1.05, 0.3, 0]} scale={sima ? 0.33 : 0.68}><group ref={snu}><group position={[0, -MIDJA, 0]}>
    <mesh geometry={l.hud} material={hud} renderOrder={5} raycast={() => null} />
    {LUNGU.map((n) => <mesh key={n} geometry={o[n]} material={lungu} raycast={() => null} />)}
    {['barki', 'barkakyli'].map((n) => <mesh key={n} geometry={o[n]} raycast={() => null}><Mott c="#a8909c" /></mesh>)}
    <Agnir key={v} n={80} litur={v ? '#e0584a' : '#d8b04a'} ljos={0.25} r={0.07} f={(i, t, q) => { const u = (slembi(i, 161) + t * 0.16) % 1; F[(v ? 2 : 0) + (i % 2)].getPoint(u, w); q.position.set(w.x + (slembi(i, 162) - 0.5) * (0.12 + 0.6 * S(u, 0.7, 1)), w.y + (slembi(i, 163) - 0.5) * (0.1 + 0.9 * S(u, 0.7, 1)), w.z + 0.75 * S(u, 0.35, 0.8)); q.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
  </group></group>
    <Merki key={v} position={[0, sima ? -5 : -4.1, 0]} texti={v ? 'Bólguefni berast með blóðinu' : 'Skaðinn kemur um loftveginn'} flokkur="fremst" />
  </group>
}

/* ---------- Öndunarvélin ---------- */
const KLASI: { p: P3; r: number; full: boolean }[] = [{ p: [0, 0.75, 0], r: 0.78, full: false }, { p: [-1.45, 0.45, -0.1], r: 0.66, full: false }, { p: [1.45, 0.4, 0], r: 0.7, full: true }, { p: [-0.85, -0.75, 0.1], r: 0.7, full: true }, { p: [0.75, -0.75, 0], r: 0.68, full: true }, { p: [2.05, -0.75, -0.2], r: 0.58, full: true }, { p: [-2.15, -0.6, -0.2], r: 0.58, full: true }]
const PIPUR = KLASI.map((q) => slanga([[0, 2.6, -0.45], [0, 2, -0.5], [q.p[0] * 0.45, 1.35 + q.p[1] * 0.3, -0.55], [q.p[0], q.p[1], -0.4]], 0.11, 40))
/** v: 0 stór andartök, 1 lítil. Aðeins opnu blöðrurnar taka við loftinu. */
export function Velin({ v }: Senueigindi) {
  const k = useMjukt(v ? 0.13 : 0.5, 1.4), rf = useRef<(THREE.Mesh | null)[]>([]), heil = useMemo(() => new THREE.Color('#d8a098'), []), thanin = useMemo(() => new THREE.Color('#e0483c'), [])
  const andar = (t: number) => 0.5 - 0.5 * Math.cos(t * 1.7)
  useFrame(({ clock }) => { const a = andar(clock.elapsedTime); KLASI.forEach((q, i) => { const m = rf.current[i]; if (!m) return; m.scale.setScalar(q.r * (q.full ? 0.94 + 0.02 * a : 0.95 + k.current * a)); if (!q.full) { const e = m.material as THREE.MeshPhysicalMaterial; e.color.copy(heil).lerp(thanin, K((k.current * a - 0.18) * 3, 0, 1)) } }) })
  return <Rammi y={0.3} snu={[0.08, -0.18, 0]}>
    {PIPUR.map((g, i) => <mesh key={i} geometry={g} raycast={() => null}><Mott c="#8a6a78" /></mesh>)}
    {KLASI.map((q, i) => <mesh key={i} ref={(m) => { rf.current[i] = m }} position={q.p} scale={q.r} renderOrder={q.full ? 0 : 4} raycast={() => null}><sphereGeometry args={[1, 48, 36]} />{q.full ? <meshStandardMaterial color="#6a2a3c" roughness={0.75} envMapIntensity={0.25} /> : <meshPhysicalMaterial color="#d8a098" transparent opacity={0.5} depthWrite={false} roughness={0.45} envMapIntensity={0.3} />}</mesh>)}
    <Agnir n={60} litur={SUR} ljos={0.25} r={0.05} f={(i, t, o) => { const a = andar(t); if (slembi(i, 171) > 0.25 + k.current * 1.5) return false; const m = i % 2, q = KLASI[m], w = i * 2.4, r = q.r * 0.75 * Math.sqrt(slembi(i, 172)) * (0.8 + k.current * a), y = 1 - a, d = S(slembi(i, 173) * 0.7 + 0.3 - y, 0, 0.3); o.position.set(q.p[0] * d + Math.cos(w) * r * d, 2.7 * (1 - d) + (q.p[1] + Math.sin(w) * r) * d, 0.1 * d - 0.3 * (1 - d)); o.scale.setScalar(Math.min(1, d * 6 + 0.15)) }} />
    <Merki position={[2.55, 1.35, 0]} texti="Fullar af vökva" flokkur="daufur" /><Merki position={[-2.35, 1.35, 0]} texti="Opnar" flokkur="daufur" />
    <Merki key={v} position={[0, -2.6, 0]} texti={v ? 'Lítil andartök hlífa þeim opnu' : 'Opnu blöðrurnar ofþenjast'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Grúfulega ---------- */
/** v: 0 á baki, 1 á grúfu. Dökkt er samanfallið. */
export function Grufan({ v }: Senueigindi) {
  const sima = useSima(), l = useNet('likami'), o = useNet('ondun'), hud = useBolur(), lungu = useLungu(), velta = useRef<THREE.Group>(null), midja = useRef<THREE.Group>(null), x = useMjukt(v, 1.1), w = useMemo(() => new THREE.Vector3(), []), sk = 0.72
  useFrame(({ clock }) => { if (velta.current) { velta.current.rotation.x = Math.PI * S(x.current, 0, 1); velta.current.position.y = 0.55 * Math.sin(Math.PI * K(x.current, 0, 1)) + 0.02 * Math.sin(clock.elapsedTime * 1.6) } if (midja.current) { midja.current.getWorldPosition(w); const q = midja.current.matrixWorld.getMaxScaleOnAxis(); lungu.uniforms.m.value = w.y; lungu.uniforms.k.value = (0.16 - 0.72 * x.current) * q * sk; lungu.uniforms.d.value = 0.1 } })
  return <group position={sima ? [0.1, 1, 0] : [1.05, 0.35, 0]} scale={sima ? 0.42 : 0.9} rotation={[0.3, -0.22, 0]}>
    <group ref={velta}><group ref={midja} /><group rotation={[-Math.PI / 2, 0, -Math.PI / 2]}><group scale={sk} position={[0, -MIDJA * sk, 0]}>
      <mesh geometry={l.hud} material={hud} renderOrder={5} raycast={() => null} />{LUNGU.map((n) => <mesh key={n} geometry={o[n]} material={lungu} raycast={() => null} />)}
    </group></group></group>
    <mesh position={[0.4, -1.25, 0]} raycast={() => null}><boxGeometry args={[6.6, 0.22, 3.2]} /><meshStandardMaterial color="#454a68" roughness={0.95} envMapIntensity={0.2} /></mesh>
    <Merki key={v} position={[0, -2.6, 0]} texti={v ? 'Fleiri lungnablöðrur opnast' : 'Baklægi hlutinn fellur saman'} flokkur="fremst" />
  </group>
}

export const Horfur = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={[35, 40, 46][v]} lit={['#d8a860', '#d8804a', '#c8586a'][v]} />
export const Fjoldinn = () => <Hundrad hlutlaust fjoldi={10} lit="#6ab0d0" />
