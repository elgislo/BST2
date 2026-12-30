import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useNet } from '../sjukdomar/Senur'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import './eyra.css'
import { MJO } from './Eyra'
import { Voelundur } from './Hofud'
import { tala, Tonn } from './hljod'

type Syn = 'kanna' | 'oliva' | 'leikur'; type Hljod = 'djupt' | 'hatt' | 'sud'
/** Hornið er 0 beint fram undan, 90 beint til hægri og 180 fyrir aftan. */
const RAD = Math.PI / 180, R0 = 17.5, RH = 7.9, MESTI = 750
const HLJOD: Record<Hljod, { n: string; f: number | 'suð'; bylgja: number; munur: number; lekur: number }> = { djupt: { n: 'Djúpur tónn', f: 300, bylgja: 30, munur: 1.5, lekur: 0.012 }, hatt: { n: 'Hár tónn', f: 5000, bylgja: 3.4, munur: 18, lekur: 0.17 }, sud: { n: 'Suð', f: 'suð', bylgja: 9, munur: 9, lekur: 0.08 } }
const seinkun = (h: number) => MESTI * Math.sin(h * RAD), styrkmunur = (h: number, k: Hljod) => HLJOD[k].munur * Math.sin(h * RAD)
const stadur = (h: number, r = R0): [number, number, number] => [-r * Math.sin(h * RAD), 0, r * Math.cos(h * RAD)]
const spila = (h: number, k: Hljod, t?: number) => new Tonn(HLJOD[k].f, { v: k === 'sud' ? 0.09 : 0.06, itd: seinkun(h) * 1e-6, ild: styrkmunur(h, k), t })

/** Hljóðbylgjan sem vatnsflötur. Hún sveigir fyrir höfuðið og dofnar í skugganum, mest þegar bylgjan er stutt. */
function Bylgjur({ horn, hljod }: { horn: React.RefObject<number>; hljod: Hljod }) {
  const n = MJO ? 150 : 260, g = useMemo(() => { const p = new THREE.CircleGeometry(1, 3); p.dispose(); return new THREE.PlaneGeometry(58, 58, n, n).rotateX(-Math.PI / 2) }, [])
  const m = useMemo(() => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { s: { value: new THREE.Vector2() }, t: { value: 0 }, k: { value: 1 }, a: { value: 0.05 } },
    vertexShader: `uniform vec2 s;uniform float t,k,a;varying float h;varying vec2 q;varying float d1;
      float leid(vec2 p0,out float bogi){const float R=${RH.toFixed(1)};vec2 p=p0*max(1.,R/max(length(p0),.01));float ds=length(s),dp=max(length(p),R);bogi=0.;vec2 e=p-s;float u=clamp(-dot(s,e)/dot(e,e),0.,1.);if(length(s+e*u)>=R-.001)return length(e);float w=acos(clamp(dot(s,p)/(ds*dp),-1.,1.))-acos(R/ds)-acos(R/dp);bogi=R*max(w,0.);return sqrt(ds*ds-R*R)+sqrt(dp*dp-R*R)+bogi;}
      void main(){vec3 p=position;q=p.xz;float b;d1=leid(q,b);float st=exp(-b*a)*7./(7.+d1*.35);h=sin(d1*k-t)*st;p.y+=h*.55-1.2;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
    fragmentShader: `varying float h;varying vec2 q;varying float d1;void main(){float r=length(q);if(r<6.2||r>28.)discard;float x=smoothstep(-1.,1.,h*1.6);vec3 c=mix(vec3(.03,.05,.13),vec3(.35,.72,1.),x);c+=vec3(1.,.85,.6)*pow(max(h,0.),3.)*1.1;float e=1.-smoothstep(21.,28.,r);gl_FragColor=vec4(c,(.22+.62*x)*e);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}` }), [])
  useFrame((_, dt) => { const p = stadur(horn.current); m.uniforms.s.value.set(p[0], p[2]); m.uniforms.t.value += Math.min(dt, 0.05) * 5.5; const K = (2 * Math.PI) / HLJOD[hljod].bylgja; m.uniforms.k.value += (K - m.uniforms.k.value) * Math.min(1, dt * 5); m.uniforms.a.value += (HLJOD[hljod].lekur - m.uniforms.a.value) * Math.min(1, dt * 5) })
  return <mesh geometry={g} material={m} raycast={() => null} renderOrder={2} />
}
function Hatalari({ litur = '#ffb04a', s = 1 }: { litur?: string; s?: number }) {
  const r = useRef<THREE.Mesh>(null); useFrame(({ clock }) => r.current?.scale.setScalar(1 + 0.07 * Math.sin(clock.elapsedTime * 9)))
  return <group scale={s}><mesh><sphereGeometry args={[1.25, 40, 32]} /><meshPhysicalMaterial color="#2a2230" roughness={0.3} clearcoat={1} /></mesh><mesh ref={r} raycast={() => null} position={[0, 0, -0.55]} rotation={[-Math.PI / 2, 0, 0]}><sphereGeometry args={[1.02, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2.6]} /><meshPhysicalMaterial color={litur} emissive={litur} emissiveIntensity={0.5} roughness={0.35} /></mesh></group>
}
/** Hátalarinn sem má draga í kringum höfuðið. */
function Uppspretta({ horn, setHorn, dregst }: { horn: React.RefObject<number>; setHorn: (h: number) => void; dregst: boolean }) {
  const g = useRef<THREE.Group>(null), { controls } = useThree(), flotur = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), []), p = useMemo(() => new THREE.Vector3(), []), dreg = useRef(false)
  useFrame(() => { if (!g.current) return; const [x, y, z] = stadur(horn.current); g.current.position.set(x, y, z); g.current.rotation.y = Math.atan2(x, z) })
  const las = (b: boolean) => { dreg.current = b; if (controls) (controls as unknown as { enabled: boolean }).enabled = !b }
  const f = dregst ? { onPointerDown: (e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); (e.target as Element).setPointerCapture(e.pointerId); las(true) }, onPointerUp: () => las(false), onPointerCancel: () => las(false), onPointerMove: (e: ThreeEvent<PointerEvent>) => { if (dreg.current && e.ray.intersectPlane(flotur, p)) setHorn(Math.round(Math.atan2(-p.x, p.z) / RAD / 5) * 5) }, onPointerOver: () => { document.body.style.cursor = 'grab' }, onPointerOut: () => { document.body.style.cursor = '' } } : {}
  return <group ref={g} {...f}><Hatalari /></group>
}
function Eyrnaljos({ horn }: { horn: React.RefObject<number> }) {
  const r = useRef<(THREE.Mesh | null)[]>([])
  useFrame(() => { const x = Math.sin(horn.current * RAD); r.current.forEach((m, i) => { if (m) (m.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.25 + 1.6 * Math.max(0, i ? -x : x) }) })
  return <>{[-1, 1].map((s, i) => <mesh key={s} ref={(e) => { r.current[i] = e }} position={[s * 8.6, 0.2, -0.6]} rotation={[0, 0, Math.PI / 2]} raycast={() => null}><torusGeometry args={[1.3, 0.1, 14, 48]} /><meshStandardMaterial color="#ffbe4a" emissive={i ? '#6ab8ff' : '#ffae3a'} /></mesh>)}</>
}
/** Smellur sem kemur á hvort eyra á sínum tíma og með sínum styrk. */
function Koma({ horn, hljod }: { horn: number; hljod: Hljod }) {
  const d = seinkun(horn), m = styrkmunur(horn, hljod), x = (us: number) => 24 + (us + 150) * 0.2, bolir: [string, string, number, number, number][] = [['Hægra', '#ffbe4a', Math.max(0, -d), Math.min(0, m), 34], ['Vinstra', '#7fc4ff', Math.max(0, d), Math.min(0, -m), 86]]
  const l = (t0: number, a: number, y: number) => Array.from({ length: 161 }, (_, i) => { const t = -150 + i * 7.5, u = (t - t0) / 52; return `${i ? 'L' : 'M'}${x(t).toFixed(1)},${(y - 27 * a * Math.exp(-u * u) * Math.cos(u * 1.6)).toFixed(1)}` }).join('')
  return <figure className="heyrnarlinurit"><svg viewBox="0 0 270 114" role="img" aria-label="Hvenær hljóðið kemur í hvort eyra">{Math.abs(d) > 20 && <><rect x={x(0)} width={x(Math.abs(d)) - x(0)} y="4" height="90" fill="#fff" opacity=".07" /><path d={`M${x(0)} 4V94M${x(Math.abs(d))} 4V94`} stroke="#fff" opacity=".35" strokeDasharray="3 3" /></>}{bolir.map(([n, c, t, db, y]) => <g key={n}><path d={l(t, 10 ** (db / 20), y)} fill="none" stroke={c} strokeWidth="2.2" /><text x="262" y={y - 6} textAnchor="end" style={{ fill: c }} fontSize="10">{n}</text></g>)}<text x={x(Math.abs(d) / 2)} y="109" textAnchor="middle" style={{ fill: '#e8d4ce' }} fontSize="10.5">{Math.abs(d) > 20 ? `${tala(Math.round(Math.abs(d) / 10) * 10)} µs` : 'á sama tíma'}</text></svg></figure>
}
/* ---------- Superior olive ---------- */
const NT = 9, BIL = 1.9
/** Taugafrumur sem bíða hver eftir sinni seinkun. Sú sem fær boðin úr báðum eyrum á sama tíma svarar mest. */
function Oliva({ horn }: { horn: React.RefObject<number> }) {
  const r = useRef<(THREE.Group | null)[]>([]), bod = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), []), t = useRef(0), c = useMemo(() => new THREE.Color(), []), H = useMemo(() => new THREE.Color('#ffae3a'), []), V = useMemo(() => new THREE.Color('#6ab8ff'), [])
  useFrame((_, dt) => { t.current = (t.current + Math.min(dt, 0.05) * 0.42) % 1; const i0 = ((Math.sin(horn.current * RAD) + 1) / 2) * (NT - 1), T = t.current
    r.current.forEach((g, i) => { if (!g) return; const a = Math.exp(-((i - i0) ** 2) / 0.55), blik = a * Math.exp(-(((T - 0.62) / 0.09) ** 2)); g.scale.setScalar(1 + 0.18 * blik + 0.12 * a); const m = (g.children[0] as THREE.Mesh).material as THREE.MeshPhysicalMaterial; m.emissiveIntensity = 0.08 + 0.25 * a + 1.3 * blik })
    if (!bod.current) return; for (let i = 0; i < NT; i++) for (const h of [0, 1]) { const k = i * 2 + h, x = (i - (NT - 1) / 2) * BIL, sd = (h ? 1 : -1) * ((i - i0) / NT) * 0.32, u = (T - 0.12 + sd) / 0.5, s = h ? 1 : -1; o.position.set(x, 0, s * (6.2 - 5.2 * Math.min(1, u))); o.scale.setScalar(u > 0 && u < 1 ? 1 : 0); o.updateMatrix(); bod.current.setMatrixAt(k, o.matrix); bod.current.setColorAt(k, c.copy(h ? V : H)) } bod.current.instanceMatrix.needsUpdate = true; if (bod.current.instanceColor) bod.current.instanceColor.needsUpdate = true })
  const angi = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, 0, 0.5], [0.07, 0.06, 2.2], [-0.05, 0, 4.2], [0, 0.03, 6.2]].map((p) => new THREE.Vector3(p[0], p[1], p[2]))), 40, 0.1, 10), [])
  return <group rotation={[0, Math.PI, 0]}>{Array.from({ length: NT }, (_, i) => { const x = (i - (NT - 1) / 2) * BIL; return <group key={i} position={[x, 0, 0]}><group ref={(e) => { r.current[i] = e }}><mesh raycast={() => null} scale={[0.62, 0.55, 0.85]}><sphereGeometry args={[1, 36, 28]} /><meshPhysicalMaterial color="#e8c8d8" emissive="#ffd27a" roughness={0.35} clearcoat={0.8} /></mesh></group>{[1, -1].map((s) => <mesh key={s} geometry={angi} scale={[1, 1, s]} raycast={() => null}><meshPhysicalMaterial color={s > 0 ? '#5a90c0' : '#c08a48'} roughness={0.4} clearcoat={0.6} /></mesh>)}</group> })}
    <instancedMesh ref={bod} args={[undefined, undefined, NT * 2]} frustumCulled={false} raycast={() => null}><sphereGeometry args={[0.26, 20, 14]} /><meshStandardMaterial color="#fff" emissive="#fff" emissiveIntensity={0.25} /></instancedMesh></group>
}
/** Höfuðið skorið þvert í hæð við eyrun svo nef og eyru sjáist að ofan. Innra eyrað er stækkað inni í því. */
const HS = 0.6, SK = MJO ? 0.6 : 1
/** Ytri útlína höfuðsins í einni hæð: lengsti skurðpunktur í hverja átt frá miðju. */
function utlina(g: THREE.BufferGeometry) {
  const p = g.attributes.position, ix = g.index!, N = 540, R = new Float32Array(N), a = new THREE.Vector3(), b = new THREE.Vector3()
  for (let i = 0; i < ix.count; i += 3) { const s: [number, number][] = []; for (let k = 0; k < 3; k++) { a.fromBufferAttribute(p, ix.getX(i + k)); b.fromBufferAttribute(p, ix.getX(i + ((k + 1) % 3))); if (a.y > HS === b.y > HS) continue; const u = (HS - a.y) / (b.y - a.y); s.push([a.x + (b.x - a.x) * u, a.z + (b.z - a.z) * u]) }
    if (s.length === 2) for (let j = 0; j <= 6; j++) { const x = s[0][0] + ((s[1][0] - s[0][0]) * j) / 6, z = s[0][1] + ((s[1][1] - s[0][1]) * j) / 6, w = Math.floor(((Math.atan2(x, z) / (2 * Math.PI) + 1) % 1) * N); R[w] = Math.max(R[w], Math.hypot(x, z)) } }
  for (let i = 0; i < N; i++) if (!R[i]) { let j = 1; while (!R[(i + j) % N] && j < 40) j++; R[i] = R[(i - 1 + N) % N] + (R[(i + j) % N] - R[(i - 1 + N) % N]) / (j + 1) }
  for (const vidd of [11, 5]) { const Q = R.slice(); for (let i = 0; i < N; i++) { const v = Array.from({ length: 2 * vidd + 1 }, (_, j) => Q[(i + j - vidd + N) % N]).sort((x, y) => x - y); const nef = Math.min(i, N - i) < 60; R[i] = nef ? Q[i] : v[vidd] } }
  const G = (k: number) => new THREE.Shape(Array.from(R, (r, i) => { const w = ((i + 0.5) / N) * 2 * Math.PI; return new THREE.Vector2(r * k * Math.sin(w), -r * k * Math.cos(w)) }))
  return [G(1), G(0.93)].map((s) => new THREE.ShapeGeometry(s).rotateX(-Math.PI / 2))
}
function Sneitt() {
  const g = useNet('hofud'), { gl } = useThree(), [ytri, innri] = useMemo(() => utlina(g.hud), [g]), ut = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#c08e7a', roughness: 0.5, clearcoat: 0.2, clippingPlanes: [new THREE.Plane(new THREE.Vector3(0, -1, 0), HS * SK), new THREE.Plane(new THREE.Vector3(0, 1, 0), 6.5 * SK)] }), []), eyru = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#c08e7a', roughness: 0.5, clearcoat: 0.2 }), [])
  useEffect(() => { gl.localClippingEnabled = true; return () => { gl.localClippingEnabled = false } }, [gl])
  return <><mesh geometry={g.hud} material={ut} raycast={() => null} /><mesh geometry={g.eyru} material={eyru} raycast={() => null} />
    <mesh geometry={ytri} position={[0, HS, 0]} raycast={() => null}><meshStandardMaterial color="#e0a890" roughness={0.7} /></mesh><mesh geometry={innri} position={[0, HS + 0.03, 0]} raycast={() => null}><meshStandardMaterial color="#3a1d28" roughness={0.8} /></mesh>
    <group position={[0, 2.6, 0]}><Voelundur hlid={-1} k={2.3} /><Voelundur hlid={1} k={2.3} /></group></>
}
const STADIR = [-90, -60, -30, 0, 30, 60, 90], UMF = 6, nafn = (h: number) => { const a = Math.abs(h), s = h > 0 ? 'hægri' : 'vinstri'; return a < 8 ? 'Beint fram undan' : a > 172 ? 'Beint fyrir aftan' : a < 75 ? `Fram og til ${s}` : a <= 105 ? `Til ${s}` : `Aftan og til ${s}` }
const nyttHorn = (sidast?: number) => { const l = STADIR.filter((h) => h !== sidast); return l[Math.floor(Math.random() * l.length)] }
export default function Attin({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['kanna', 'oliva', 'leikur'] as const, 'kanna')), [horn, setHorn] = useState(60), [hljod, setHljod] = useState<Hljod>('djupt'), [spilar, setSpilar] = useState(false), h = useRef(60), t = useRef<Tonn | null>(null)
  const [mark, setMark] = useState(() => nyttHorn()), [svar, setSvar] = useState<number | null>(null), [stig, setStig] = useState<number[]>([])
  h.current = syn === 'leikur' ? (svar === null ? 0 : mark) : horn
  useEffect(() => { t.current?.haetta(); t.current = null; if (spilar && syn !== 'leikur') t.current = spila(horn, hljod); return () => { t.current?.haetta(); t.current = null } }, [spilar, horn, hljod, syn])
  const buid = stig.length >= UMF && svar !== null, rett = stig.filter((x) => x === 0).length, nalaegt = stig.filter((x) => x === 30).length, x = Math.abs(Math.sin(horn * RAD)), sidu = horn > 0 ? 'hægra' : 'vinstra', aftan = Math.abs(horn) > 90
  const svara = (v: number) => { if (svar !== null) return; setSvar(v); setStig([...stig, Math.abs(v - mark)]) }, naest = () => { if (buid) setStig([]); const m = nyttHorn(mark); setMark(m); setSvar(null); spila(m, 'sud', 1.1) }
  const blad = <><Takkar merki="Sýn" kostir={[['kanna', 'Hvaðan?'], ['oliva', 'Í heilastofni'], ['leikur', 'Leikur']]} gildi={syn} velja={(s) => { setSyn(s); setSpilar(false) }} />
    {syn === 'leikur' ? <><p className="talning">{Math.min(UMF, stig.length + (svar === null ? 1 : 0))} af {UMF}</p><h2>{buid ? `${rett} rétt og ${nalaegt} nálægt` : svar === null ? 'Hvaðan kemur hljóðið?' : svar === mark ? 'Rétt' : mark ? `Nei, það var ${Math.abs(mark)}° til ${mark > 0 ? 'hægri' : 'vinstri'}` : 'Nei, það var beint fram undan'}</h2><Mal>{svar === null ? 'Settu á þig heyrnartól og snúðu þeim rétt. Spilaðu hljóðið og veldu hátalara.' : <>Hljóðið kom {mark === 0 ? 'á sama tíma í bæði eyrun' : `${tala(Math.round(Math.abs(seinkun(mark)) / 10) * 10)} µs fyrr í ${mark > 0 ? 'hægra' : 'vinstra'} eyrað og var sterkara þar`}. <H b="Gu 641" r={['smith14itd']} /></>}</Mal>
      <div className="takkar"><button type="button" className={svar === null ? 'adal' : ''} onClick={() => spila(mark, 'sud', 1.1)}>Spila hljóðið</button>{svar !== null && <button type="button" className="adal" onClick={naest}>{buid ? 'Aftur' : 'Næsta'}</button>}</div>{svar === null && <div className="valkostir i-rod">{STADIR.map((s) => <button key={s} type="button" onClick={() => svara(s)}>{s === 0 ? 'Beint fram' : `${Math.abs(s)}° ${s > 0 ? 'hægri' : 'vinstri'}`}</button>)}</div>}
      <Mal className="smatt">Leikurinn er bara fyrir framan þig. Seinkun og styrkmunur segja ekki til um fram eða aftur, upp eða niður. Þar hjálpar skelin utan á höfðinu. <H b="Gu 641" /></Mal></>
      : <><h2>{syn === 'oliva' ? 'Fruma fyrir hverja átt' : nafn(horn)}</h2><Mal>{syn === 'oliva' ? <>Í superior olive í heilastofninum fær hver fruma boð úr báðum eyrum. Hver þeirra svarar mest við sinni seinkun og þannig verður áttin að stað í kjarnanum. <H b="Gu 641" /></> : x < 0.12 ? <>Hljóðið kemur á sama tíma og með sama styrk í bæði eyrun. {aftan ? 'Eins og það væri beint fram undan.' : 'Eins og það væri beint fyrir aftan.'} <H b="Gu 641" /></> : <>Hljóðið nær {sidu === 'hægra' ? 'hægra' : 'vinstra'} eyranu fyrst. {hljod === 'djupt' ? 'Djúpir tónar sveigja fram hjá höfðinu og eru næstum jafn sterkir beggja vegna. Þá skiptir seinkunin mestu.' : hljod === 'hatt' ? 'Háir tónar komast illa fram hjá höfðinu. Hitt eyrað er í skugga og heyrir minna.' : 'Í suði eru bæði djúpir og háir tónar og heilinn notar hvort tveggja.'} <H b="Gu 641" r={['smith14itd']} /></>}</Mal>
        {syn === 'kanna' && horn === 60 && <Mal className="smatt">Heilinn ber eyrun tvö saman og finnur þannig hvaðan hljóðið kemur. Dragðu hátalarann um hringinn. <H b="Gu 641" /></Mal>}
        <Koma horn={horn} hljod={hljod} /><Sledi n="Átt" min={-180} max={180} step={5} v={horn} set={setHorn} gildi={nafn(horn)} />{syn === 'kanna' && <Takkar merki="Hljóð" kostir={(Object.keys(HLJOD) as Hljod[]).map((k) => [k, HLJOD[k].n])} gildi={hljod} velja={setHljod} />}
        <div className="takkar"><button type="button" className="adal" aria-pressed={spilar} onClick={() => setSpilar(!spilar)}>{spilar ? 'Slökkva' : 'Hlusta með heyrnartólum'}</button></div>
        <Mal className="smatt">{syn === 'oliva' ? <>Miðhluti kjarnans les seinkunina og hliðlægi hlutinn styrkmuninn. Áttin glatast næstum alveg ef heyrnarbörkurinn skemmist báðum megin. <H b="Gu 641" /></> : <>Mesta seinkunin er um 750 milljónustu úr sekúndu, þegar hljóðið er beint út frá öðru eyranu. <H r={['smith14itd']} /></>}</Mal></>}</>
  return <Leiksvid {...ramma} lykill={`${syn}${hljod}${syn === 'leikur' ? `${stig.length}${svar}` : x < 0.12 ? aftan : sidu}`} blad={blad}>
    <Strigi horn={syn === 'oliva' ? { fra: MJO ? [0, 37, -30] : [0, 29, -23], a: [0, MJO ? -3 : 0, MJO ? -4 : 0] } : { fra: MJO ? [0, 66, -33] : [0, 52, -22], a: [0, 0, MJO ? -10 : 1] }} hlidrun={0.12} min={8} max={110} ljomi={0.3} lysing="Hljóðbylgja sem berst að höfðinu, séð að ofan"><Suspense fallback={null}>
      {syn === 'oliva' ? <><Oliva horn={h} /><Merki position={[-7.6, 0, 1.9]} texti="Hljóð frá hægri" flokkur="daufur" /><Merki position={[7.6, 0, 1.9]} texti="Hljóð frá vinstri" flokkur="daufur" /><Merki position={[0, 0, 7]} texti="Boð úr hægra eyra" flokkur="daufur" /><Merki position={[0, 0, -7]} texti="Boð úr vinstra eyra" flokkur="daufur" /></>
        : <group scale={SK} position={[0, 0, MJO ? -2.5 : 0]}><Sneitt /><Eyrnaljos horn={h} />{(syn === 'kanna' || svar !== null) && <Bylgjur horn={h} hljod={syn === 'leikur' ? 'sud' : hljod} />}{syn === 'kanna' && <Uppspretta horn={h} setHorn={setHorn} dregst />}
          {syn === 'leikur' && STADIR.map((s) => { const p = stadur(s), l = svar === null ? '#8a7a9a' : s === mark ? '#6fe08a' : s === svar ? '#ff5a5a' : '#4a4252'; return <group key={s} position={p} rotation={[0, Math.atan2(p[0], p[2]), 0]} onClick={(e) => { e.stopPropagation(); svara(s) }}><Hatalari litur={l} /></group> })}
          {!MJO && <><Merki position={[-9.6, 0, -4]} texti="Hægra eyra" flokkur="daufur" /><Merki position={[9.6, 0, -4]} texti="Vinstra eyra" flokkur="daufur" /><Merki position={[0, 0, 12.6]} texti="Nef" flokkur="daufur" /></>}</group>}
    </Suspense></Strigi>
  </Leiksvid>
}
