import { Suspense, useMemo, useRef, useState, type MutableRefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Augu, Hofud } from '../eyra/Hofud'
import { Hluti, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useNet, type P3 } from '../sjukdomar/Senur'
import { Agnir, Fljot } from '../svid/Agnir'
import { Leiksvid, mjuk, slembi, Strigi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { vefjaefni } from '../svid/vefur'
import { HUD } from './hlutar'
import { GERDIR, MJO } from './Likon'
import { Maelar } from './Maelar'

type Hamur = 'venju' | 'ryk' | 'gratur' | 'stifla' | 'thurrt'
/** p er framleiðsla og op er hve opin leiðin niður í nef er. */
const HAMIR: Record<Hamur, { n: string; h: string; x: string; b: string; p: number; op: number }> = {
  venju: { n: 'Venjulegt', h: 'Hvert blikk dreifir tárum', x: 'Tárin hreinsa augað og halda því röku. Tárakirtillinn seytlar stöðugt. Augnlokin draga tárin yfir augað frá gagnauga að nefi, þar sem þau safnast í krókinn og sogast burt.', b: 'Gr 932; 286', p: 0.24, op: 1 },
  ryk: { n: 'Ryk í auga', h: 'Tárin skola rykinu burt', x: 'Ertingin fær kirtilinn til að losa miklu meira en venjulega. Tárin þynna og skola burt því sem ertir.', b: '286', p: 1.1, op: 1 },
  gratur: { n: 'Grátur', h: 'Leiðin niður í nef yfirfyllist', x: 'Kirtillinn losar meira en gangurinn ræður við. Hluti fer niður í nef, svo það rennur úr því, og hluti niður kinnina.', b: '286', p: 1.5, op: 1 },
  stifla: { n: 'Hvað ef gangurinn stíflast?', h: 'Tárin komast ekki niður', x: 'Kirtillinn losar ekki meira en venjulega. Tárin komast bara ekki niður í nefið og renna því út af hvarminum.', b: 'Gr 932', p: 0.34, op: 0 },
  thurrt: { n: 'Hvað ef tárin vantar?', h: 'Tárafilman slitnar', x: 'Þegar kirtillinn losar of lítið þornar þekjan á hornhimnunni. Hún getur þá bólgnað og fengið sár.', b: 'Ro 132', p: 0.03, op: 1 },
}
interface Vokvi { /** magn á auga */ v: number; nef: number; kinn: number; blikk: number; rod: number }
const MID: P3 = [-3.1, 1.05, 6.8], GR = Math.PI / 180
/** Augnlok sem hluti úr kúlu. Brúnin sveigist og færist þegar blikkað er. */
function Lok({ efra, s }: { efra: boolean; s: MutableRefObject<Vokvi> }) {
  const U = 44, V = 12, geo = useMemo(() => { const g = new THREE.BufferGeometry(), I: number[] = []; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array((U + 1) * (V + 1) * 3), 3)); for (let j = 0; j < V; j++) for (let i = 0; i < U; i++) { const a = j * (U + 1) + i, b = a + 1, c = a + U + 1, d = c + 1; I.push(...(efra ? [a, b, c, b, d, c] : [a, c, b, b, c, d])) } g.setIndex(I); return g }, [efra]), m = useMemo(() => vefjaefni({ ...HUD, a: '#c08a72', b: '#a06a56', tvihlida: true }), [])
  useFrame(() => {
    const P = geo.attributes.position, b = s.current.blikk, brun = efra ? 24 - 38 * b : -15 - 1 * b
    for (let j = 0; j <= V; j++) for (let i = 0; i <= U; i++) { const u = (i / U) * 2 - 1, k = j / V, a = u * 80 * GR, e0 = (brun * Math.max(0, 1 - (u / 0.78) ** 2) - 2 * (1 - Math.max(0, 1 - (u / 0.78) ** 2))) * GR, e = e0 + ((efra ? 82 : -78) * GR - e0) * k ** 1.15, r = 1.27 + 0.1 * Math.sin(Math.PI * Math.min(1, k * 2.4)) ** 2 * (k < 0.42 ? 1 : 0) + (k === 0 ? 0 : 0.055); P.setXYZ(j * (U + 1) + i, r * Math.cos(e) * Math.sin(a), r * Math.sin(e), r * Math.cos(e) * Math.cos(a)) }
    P.needsUpdate = true; geo.computeVertexNormals()
  })
  return <mesh geometry={geo} material={m} position={MID} raycast={() => null} />
}
/** Tárafilman: gljáandi himna sem þykknar með vökvanum og þornar í flekkjum. */
function Filma({ s }: { s: MutableRefObject<Vokvi> }) {
  const m = useMemo(() => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { v: { value: 0.3 }, t: { value: 0 } }, vertexShader: 'varying vec3 n,p,o;void main(){o=position;vec4 q=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);p=normalize(-q.xyz);gl_Position=projectionMatrix*q;}', fragmentShader: `uniform float v,t;varying vec3 n,p,o;
float h(vec2 a){return fract(sin(dot(a,vec2(12.98,78.23)))*43758.5);}float s(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){float w=s(o.xy*4.+t*.12)*.6+s(o.xy*9.-t*.1)*.4,r=1.-abs(dot(n,p)),th=smoothstep(.0,.35,v)*1.1,opin=smoothstep(w-.08,w+.08,th);float poll=smoothstep(-.55,-1.1,o.y+.25*v)*v;float g=pow(max(0.,dot(reflect(-p,normalize(n+.12*vec3(w-.5,w-.5,0.))),normalize(vec3(.3,.7,.8)))),40.);vec3 c=mix(vec3(.45,.8,1.),vec3(1.),g);gl_FragColor=vec4(c,opin*(.07+.35*r*r+.85*g+.35*poll*min(1.,v)));}` }), [])
  useFrame((_, dt) => { m.uniforms.v.value = s.current.v; m.uniforms.t.value += dt })
  return <mesh position={MID} material={m} raycast={() => null} renderOrder={4}><sphereGeometry args={[1.262, 48, 32]} /></mesh>
}
function Rykid({ virkt, s }: { virkt: boolean; s: MutableRefObject<Vokvi> }) { const f = useRef(0); return <Agnir n={virkt ? 9 : 0} litur="#5a4632" ljos={0.05} f={(i, _t, o, dt) => { if (!i) f.current = (f.current + dt * (0.02 + 0.05 * Math.min(1, s.current.v))) % 1; const u = Math.min(1, f.current * 1.6), a = (-38 + slembi(i, 1) * 40 + u * (52 + 20 * slembi(i, 4))) * GR, e = (-10 + slembi(i, 2) * 26) * (1 - u) * GR - 3 * GR * u, r = 1.28; o.position.set(MID[0] + r * Math.cos(e) * Math.sin(a), MID[1] + r * Math.sin(e), MID[2] + r * Math.cos(e) * Math.cos(a)); o.rotation.set(i, i * 2, 0); o.scale.setScalar((0.5 + slembi(i, 3)) * mjuk(1, 0.9, u)) }}><dodecahedronGeometry args={[0.045, 0]} /></Agnir> }
function Senan({ h, s, blikka }: { h: Hamur; s: MutableRefObject<Vokvi>; blikka: MutableRefObject<number> }) {
  const g = useNet('utkirtlar'), d = HAMIR[h], naest = useRef(1.4), bt = useRef(9), kyrr = useMemo(() => new THREE.Vector3(), []), skh = useRef<THREE.Mesh>(null)
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), x = s.current; naest.current -= dt; bt.current += dt
    if (naest.current < 0 || blikka.current) { blikka.current = 0; bt.current = 0; naest.current = h === 'ryk' ? 0.9 + Math.random() * 0.5 : h === 'gratur' ? 1.5 : 2.8 }
    const b = bt.current; x.blikk = b < 0.13 ? b / 0.13 : b < 0.2 ? 1 : b < 0.42 ? 1 - (b - 0.2) / 0.22 : 0
    const sog = d.op * (0.16 + (b < 0.5 ? 1.3 : 0)) * Math.min(1, x.v * 1.6), yfir = Math.max(0, x.v - 0.95) * 2.6
    x.v = Math.max(0.02, x.v + dt * (d.p - sog * 0.62 - yfir - 0.05 * x.v)); x.nef += (Math.min(1, sog * 1.1) - x.nef) * dt * 1.6; x.kinn += (Math.min(1, yfir * 2.2) - x.kinn) * dt * 1.2; x.rod += ((h === 'thurrt' ? 1 : h === 'ryk' || h === 'gratur' ? 0.45 : 0) - x.rod) * dt * 0.6
    if (skh.current) (skh.current.material as THREE.MeshBasicMaterial).opacity = x.rod * 0.42
  })
  return <group>
    <Hofud gler styrkur={0.42} /><Augu f={() => kyrr} />
    <mesh ref={skh} position={MID} rotation={[Math.PI / 2, 0, 0]} raycast={() => null} renderOrder={3}><sphereGeometry args={[1.247, 40, 24, 0, Math.PI * 2, 0.52, 1.2]} /><meshBasicMaterial color="#e03a3a" transparent opacity={0} depthWrite={false} /></mesh>
    <Filma s={s} />{[1, -1].map((x) => <group key={x} scale={[x, 1, 1]}><Lok efra s={s} /><Lok efra={false} s={s} /></group>)}<Rykid virkt={h === 'ryk'} s={s} />
    <Hluti geo={g.tarakirtill} gerd={GERDIR.tar} valid={d.p > 0.8} />{(['tarapiplur', 'tarapoki', 'taragangur'] as const).map((n) => <Hluti key={n} geo={g[n]} gerd={{ a: '#66b8e8', b: '#3a78a8', tid: 3, gljai: 0.8 }} birta={0.55} litur={h === 'stifla' && n === 'taragangur' ? '#c8605a' : undefined} />)}
    <Hluti geo={g.nefskel} gerd={{ a: '#d08078', b: '#98504c', tid: 2.4 }} birta={0.8} />
    {[0, 1, 2, 3, 4].map((i) => <Fljot key={i} leid={[0, 1, 2, 3].map((k) => { const a = (-30 + i * 7) * GR, e = (62 - k * 14) * GR, r = 1.29; return [MID[0] + r * Math.cos(e) * Math.sin(a), MID[1] + r * Math.sin(e), MID[2] + r * Math.cos(e) * Math.cos(a)] as P3 })} n={9} litur="#a8e2ff" magn={() => Math.min(1, d.p * 0.9)} r={0.03} hradi={0.3} dreif={0.02} />)}
    {[14, 2, -9].map((e0, i) => <Fljot key={`y${i}`} leid={[-34, -14, 8, 28, 47].map((a0, k) => { const e = (e0 * (1 - k * 0.2) - 1) * GR, a = a0 * GR, r = 1.285; return [MID[0] + r * Math.cos(e) * Math.sin(a), MID[1] + r * Math.sin(e), MID[2] + r * Math.cos(e) * Math.cos(a)] as P3 })} n={16} litur="#c8eeff" magn={() => Math.min(1, s.current.v * 0.9)} r={0.028} hradi={0.22} dreif={0.02} />)}
    <Fljot leid={[[-2, 0.85, 8.22], [-1.75, 0.9, 8.15], [-1.55, 0.6, 8], [-1.45, -0.2, 7.7], [-1.45, -1.2, 7.4], [-1.45, -2, 7.1]]} n={44} litur="#d8f4ff" magn={() => (d.op ? s.current.nef : 0)} r={0.045} hradi={0.24} dreif={0.03} ljos={0.9} />
    <Fljot leid={[[-1.4, -2, 7.2], [-1.2, -2.5, 8], [-1, -2.6, 9.2], [-0.95, -3, 10.2], [-0.95, -3.6, 10.9]]} n={34} litur="#d8f4ff" magn={() => mjuk(0.55, 1, s.current.nef) * (d.op ? 1 : 0)} r={0.055} hradi={0.18} dreif={0.05} ljos={0.6} />
    {[-2.7, -3.4].map((x, i) => <Fljot key={x} leid={[[x, 0.62, 8.05], [x - 0.05, 0.1, 8.75], [x - 0.1, -0.6, 9.16], [x - 0.12, -1.6, 9.5], [x - 0.05, -3, 9.6], [x, -4.6, 9.4], [x + 0.05, -6, 9]]} n={26} litur="#d8f4ff" magn={() => s.current.kinn * (i ? 0.7 : 1)} hradi={0.1} dreif={0.03} ljos={0.06}><sphereGeometry args={[0.095, 20, 16]} /></Fljot>)}
    {h === 'stifla' && <mesh position={[-1.45, -0.7, 7.55]}><sphereGeometry args={[0.2, 24, 18]} /><meshPhysicalMaterial color="#d8483a" roughness={0.5} emissive="#80180a" emissiveIntensity={0.4} /></mesh>}
    {!MJO && <><Merki position={[-4.3, 2.35, 7.5]} hlid={-70} texti="Tárakirtill" flokkur="lina" /><Merki position={[-1.75, 0.95, 8.15]} hlid={130} texti="Tárasmugur" flokkur="lina" /><Merki position={[-1.5, 0.3, 7.95]} hlid={150} texti="Tárapoki" flokkur="lina" /><Merki position={[-1.45, -1.3, 7.4]} hlid={150} texti="Táragöng" flokkur="lina" /></>}
  </group>
}
export default function Tarin({ ramma }: { ramma: Rammi }) {
  const [h, setH] = useState<Hamur>('venju'), s = useRef<Vokvi>({ v: 0.35, nef: 0.2, kinn: 0, blikk: 0, rod: 0 }), blikka = useRef(0), d = HAMIR[h]
  return <Leiksvid {...ramma} lykill={h} blad={<><h2>{d.h}</h2><Mal>{d.x} <H b={d.b} /></Mal><Maelar merki={[['Á auganu', '#8fdcff'], ['Niður í nef', '#5ab8ff'], ['Niður kinnina', '#c8b0ff']]} f={() => { const x = s.current; return [[x.v / 1.3], [x.nef], [x.kinn]] }} />
    <div className="valkostir i-rod" role="group" aria-label="Aðstæður">{(Object.keys(HAMIR) as Hamur[]).map((k) => <button key={k} type="button" aria-pressed={k === h} onClick={() => setH(k)}>{HAMIR[k].n}</button>)}</div>
    <div className="takkar"><button type="button" className="adal" onClick={() => { blikka.current = 1 }}>Blikka</button></div>
    <Mal className="smatt">Þegar þú blikkar getur vöðvi víkkað tárapokann svo hann sogi til sín tárin. Í þeim er lýsósím, ensím sem drepur bakteríur. <H b="Gr 932; 286" /></Mal></>}>
    <Strigi horn={{ fra: MJO ? [-5.6, 0.9, 27] : [-6.6, 1.2, 21], a: MJO ? [-2.5, -2.4, 8] : [-2.3, -0.3, 8] }} hlidrun={0.12} min={4} max={60} ljomi={0.24} lysing="Hægra auga með tárakirtli og leiðinni niður í nef"><Suspense fallback={null}><Senan h={h} s={s} blikka={blikka} /></Suspense></Strigi>
  </Leiksvid>
}
