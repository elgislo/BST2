import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { Mott, Rammi, S } from '../Rammi'
import { Breytingin as Skiptingin } from './sturgeweber'
import { FRUMA } from './wiskottaldrich'

const VIN = '#a03058', BLA = '#5a70b8', BOD = '#e8a04a'

/* ---------- Fæturnir ---------- */
/** v 0: bletturinn. v 1: bláæðarnar bætast við. v 2: fóturinn er stærri. */
export function Faeturnir({ v }: Senueigindi) {
  const g = useNet('likami'), bl = useMjukt(v ? 0.75 : 1, 1.2), ae = useMjukt(v ? 1 : 0, 1), st = useMjukt(v === 2 ? 1 : 0, 0.7), snu = useRef<THREE.Group>(null), T = useRef(0)
  const e = useMemo(() => new THREE.ShaderMaterial({
    side: THREE.DoubleSide, uniforms: { b: { value: 0 }, a: { value: 0 }, s: { value: 0 } },
    vertexShader: `uniform float s;varying vec3 q,n,w;void main(){q=position;vec3 p=position;float k=step(0.,p.x)*(1.-smoothstep(-2.6,-.4,p.y))*s;
      p.x+=(p.x-.62)*.34*k;p.z+=(p.z-.1)*.34*k;p.y-=.3*k*(1.-smoothstep(-7.,-1.5,p.y));
      vec4 m=modelViewMatrix*vec4(p,1.);n=normalMatrix*normal;w=m.xyz;gl_Position=projectionMatrix*m;}`,
    fragmentShader: `uniform float b,a;varying vec3 q,n,w;
      float lina(float t,float y,float h){float m=h+.32*sin(y*1.9+h*3.)+.13*sin(y*5.3+h*7.);float d=t-m;return exp(-d*d*130.);}
      void main(){if(q.y>-1.75||abs(q.x)>1.95)discard;
        float h=step(0.,q.x),t=atan(q.x-.8,q.z-.15),y=q.y;
        float o=.5*sin(q.x*2.1+y*1.3)+.35*sin(y*2.9-q.z*2.)+.25*sin(q.z*5.1+y*4.3+q.x*3.);
        float r=h*smoothstep(-.1,.12,.44-length(vec2((t-.75)/1.9,(y+3.9)/5.2))+.24*o)*b;
        float l=max(lina(t,y,.9),max(lina(t,y,.25)*smoothstep(-5.4,-4.6,y)*(1.-smoothstep(-2.6,-2.,y)),lina(t,y,1.55)*(1.-smoothstep(-4.9,-4.2,y))));
        l*=h*a*smoothstep(-7.3,-6.8,y)*1.;
        vec3 k=normalize(gl_FrontFacing?n:-n);k=normalize(k+vec3(dFdx(l),dFdy(l),0.)*-3.5);
        float d=.3+.62*max(0.,dot(k,normalize(vec3(-.4,.6,.75)))),f=pow(1.-max(0.,dot(k,normalize(-w))),2.5);
        vec3 c=mix(vec3(.5,.33,.27),vec3(.4,.05,.13),r*.82);c=mix(c,vec3(.2,.2,.48),min(1.,l)*.85);
        c*=1.-.6*smoothstep(-2.5,-1.75,y);
        gl_FragColor=vec4(c*d+vec3(.12,.1,.18)*f,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }), [])
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05); e.uniforms.b.value = bl.current; e.uniforms.a.value = ae.current; e.uniforms.s.value = st.current; if (snu.current) snu.current.rotation.y = -0.35 + 0.3 * Math.sin(T.current * 0.45) })
  return <Rammi y={0.35} snu={[0.02, 0, 0]}>
    <group ref={snu} scale={0.66}><group position={[0, 5.4, 0]}><mesh geometry={g.hud} material={e} raycast={() => null} /></group></group>
    <Merki key={v} position={[0, -2.95, 0]} texti={['Blettur: 98 af 100', 'Víðar bláæðar: 72 af 100', 'Meiri vöxtur: 67 af 100'][v]} flokkur="fremst" />
  </Rammi>
}

export const Fosturvisir = () => <Skiptingin v={0} l={[]} p={{}} merki="Aðeins hluti frumnanna er breyttur" />

/* ---------- PI3K, AKT og mTOR ---------- */
const KY = [1.05, 0, -1.05], NOFN = ['PI3K', 'AKT', 'mTOR'], KL = Array.from({ length: 64 }, (_, i) => { const y = 1 - (2 * (i + 0.5)) / 64, r = Math.sqrt(1 - y * y), w = i * 2.39996, q = 0.55 + 0.6 * slembi(i, 1901); return [Math.cos(w) * r * q, y * q, Math.sin(w) * r * q] })
/** fast: PI3K er fast á. stopp 1: alpelisib við PI3K. stopp 2: sírólímus við mTOR. */
function Kedja({ fast, stopp = 0, vodvi, merki, lykill }: { fast: boolean; stopp?: number; vodvi: number; merki: string; lykill: string }) {
  const n = useMjukt(vodvi, 0.35), s1 = useMjukt(stopp === 1 ? 1 : 0, 0.9), s2 = useMjukt(stopp === 2 ? 1 : 0, 0.9), t = useRef(0), f = useMjukt(fast ? 1 : 0, 1.4), efni = useRef<THREE.MeshPhysicalMaterial>(null)
  const puls = () => S((t.current % 5) / 5, 0.28, 0.36) * (1 - S((t.current % 5) / 5, 0.6, 0.7)), virkt = () => Math.max(f.current, puls())
  useFrame((_, dt) => { t.current += Math.min(dt, 0.05); if (efni.current) { efni.current.emissiveIntensity = 0.55 * virkt() * (1 - 0.8 * s1.current) } })
  return <Rammi y={0.35} snu={[0.08, -0.14, 0]}><group scale={0.86}>
    <group position={[-1.5, 0, 0]}>
      <Agnir n={44} litur="#a890b8" ljos={0.03} r={0.09} f={(i, tt, o) => { const x = (i % 22) * 0.17 - 1.785; if (Math.abs(x) < 0.17) return false; o.position.set(x, (i < 22 ? 2.28 : 2.02) + 0.015 * Math.sin(tt * 2 + i), 0) }} />
      <mesh position={[0, 2.15, 0]} raycast={() => null}><capsuleGeometry args={[0.13, 0.5, 12, 24]} /><Mott c="#8a90b8" /></mesh>
      {/* Vaxtarþáttur sest á viðtakann og fer aftur */}
      <Agnir n={1} litur="#7ad8b0" ljos={0.2} f={(_i, _t, o) => { const u = (t.current % 5) / 5, k = S(u, 0.05, 0.28), b = S(u, 0.6, 0.8); o.position.set(0.8 * (1 - k) - 0.8 * b, 2.7 + 0.9 * (1 - k) + 0.9 * b, 0.1); o.scale.setScalar(Math.min(1, u * 12, (1 - u) * 6)) }}><dodecahedronGeometry args={[0.19, 0]} /></Agnir>
      {KY.map((y, i) => <group key={y} position={[0, y, 0]}><mesh raycast={() => null}><icosahedronGeometry args={[0.34, 4]} />{i ? <Mott c="#7a80b8" /> : <meshPhysicalMaterial ref={efni} color="#b0506a" emissive={BOD} emissiveIntensity={0} roughness={0.55} envMapIntensity={0.3} />}</mesh><Merki position={[-1, 0, 0]} texti={NOFN[i]} flokkur="daufur" /></group>)}
      <Agnir n={36} litur={BOD} ljos={0.45} r={0.06} f={(i, _t, o) => { if (slembi(i, 1902) > virkt() * (1 - 0.88 * s1.current)) return false; const u = (slembi(i, 1903) + t.current * 0.24) % 1; o.position.set(0.16 * Math.sin(i * 2.4), 1.05 - 2.1 * u, 0.36); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }} />
      <Agnir n={36} litur={BOD} ljos={0.45} r={0.06} f={(i, _t, o) => { if (slembi(i, 1904) > virkt() * (1 - 0.88 * s1.current) * (1 - 0.85 * s2.current)) return false; const u = (slembi(i, 1905) + t.current * 0.24) % 1; o.position.set(0.35 + 1.75 * u, -1.05 + 0.75 * u + 0.25 * Math.sin(Math.PI * u), 0.3); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
      <Agnir n={2} litur="#5ab0d8" ljos={0.15} f={(i, tt, o) => { const k = i ? s2.current : s1.current; if (k < 0.03) return false; o.position.set(0.32 + 1.2 * (1 - k), KY[i ? 2 : 0] - 0.05, 0.36); o.rotation.y = tt * 0.3; o.scale.setScalar(k) }}><icosahedronGeometry args={[0.24, 1]} /></Agnir>
    </group>
    <group position={[1.75, -0.2, 0]}><Agnir n={64} litur="#c88a9a" ljos={0.04} f={(i, tt, o) => { const k = S(n.current * 64 - i, 0, 1.5); if (k < 0.03) return false; const w = 0.15 * tt, q = KL[i]; o.position.set(q[0] * Math.cos(w) + q[2] * Math.sin(w), q[1], q[2] * Math.cos(w) - q[0] * Math.sin(w)); o.rotation.set(i, i * 2, 0); o.scale.setScalar(0.29 * k * (1 + 0.04 * Math.sin(tt * 2 + i))) }}><primitive object={FRUMA} attach="geometry" /></Agnir></group></group>
    <Merki key={lykill} position={[0, -2.75, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}
export const Rofinn = ({ v }: Senueigindi) => <Kedja fast={!!v} vodvi={v ? 0.95 : 0.3} lykill={'r' + v} merki={v ? 'PI3K er fast á' : 'Kviknar aðeins við boð að utan'} />
export const Lyfin = ({ v }: Senueigindi) => <Kedja fast stopp={v === 1 ? 2 : v === 2 ? 1 : 0} vodvi={v ? 0.45 : 0.95} lykill={'l' + v} merki={['Boðin ná alla leið', 'Sírólímus stöðvar mTOR', 'Alpelisib stöðvar PI3K'][v]} />

/* ---------- Bláæð með lokum ---------- */
const LOKUR = [-1.15, 0.85]
/** vidd 0: mjó æð og lokurnar mætast. vidd 1: víð æð og þær leka. */
function Aed({ vidd, tappi = 0, sokkur = 0, merki, lykill }: { vidd: number; tappi?: number; sokkur?: number; merki: string; lykill: string }) {
  const g = useNet('blodfrumur'), w = useMjukt(vidd, 0.8), k = useMjukt(tappi, 0.45), so = useMjukt(sokkur, 0.8), veggur = useRef<THREE.Mesh>(null), sokk = useRef<THREE.Mesh>(null), T = useRef(0), L = useRef(0)
  const R = () => 0.62 + 0.62 * w.current, slattur = () => Math.max(0, Math.sin(T.current * 2.4))
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); T.current += dt
    /* Vöðvarnir pumpa upp. Leki dregur blóðið niður aftur á milli. */
    L.current += dt * (0.5 * slattur() * (1 - 0.55 * w.current) - 0.15 * w.current * (slattur() > 0 ? 0 : 1)) * (1 - 0.93 * k.current)
    veggur.current?.scale.set(R(), 1, R()); if (sokk.current) { sokk.current.visible = so.current > 0.03; sokk.current.scale.set(R() + 0.16 + 0.7 * (1 - so.current), 1, R() + 0.16 + 0.7 * (1 - so.current)) }
  })
  return <Rammi y={0.35} snu={[0.12, -0.22, 0]}>
    <mesh ref={veggur} raycast={() => null}><cylinderGeometry args={[1, 1, 4.7, 56, 1, true, Math.PI / 2, Math.PI]} /><Mott c="#6a6aa8" /></mesh>
    <mesh ref={sokk} position={[0, 0, -0.02]} raycast={() => null}><cylinderGeometry args={[1, 1, 4.1, 56, 1, true, Math.PI / 2 - 0.15, Math.PI + 0.3]} /><Mott c="#c8a88a" /></mesh>
    {/* Lokublöðin */}
    <Agnir n={4} litur="#c8b8d8" ljos={0.02} f={(i, _t, o) => { const h = i % 2 ? 1 : -1, op = 0.35 + 0.75 * slattur(), r = R(); o.position.set(h * (r - 0.3 * Math.cos(op)), LOKUR[i >> 1] + 0.3 * Math.sin(op), 0); o.rotation.z = h * -op; o.scale.set(0.34, 0.045, 0.42) }}><sphereGeometry args={[1, 32, 20]} /></Agnir>
    <Agnir n={150} litur="#a83a48" ljos={0.05} f={(i, t, o) => { const u = (((slembi(i, 1911) + L.current * 0.55 * (0.8 + 0.4 * slembi(i, 1912))) % 1) + 1) % 1, r = R() * 0.8 * Math.sqrt(slembi(i, 1913)), q = slembi(i, 1914) * 3.1416; if (slembi(i, 1915) > 0.5 + 0.5 * w.current) return false; const y = -2.3 + 4.6 * u, m = Math.min(...LOKUR.map((a) => Math.abs(y - a - 0.2))), th = 1 - 0.55 * (1 - S(m, 0, 0.6)) * (1 - w.current); o.position.set(Math.cos(q) * r * th, y, -Math.sin(q) * r * 0.7 + 0.12); o.rotation.set(t * 0.5 + i, i, 0); o.scale.setScalar(0.13 * Math.min(1, u * 12, (1 - u) * 12)) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    {/* Blóðtappinn */}
    <Agnir n={46} litur="#5a1c2a" ljos={0.02} f={(i, _t, o) => { const s = S(k.current * 46 - i, 0, 2); if (s < 0.03) return false; const a = i * 2.39996, y = (i / 46) * 1.35, r = 0.95 * (1 - 0.45 * (i / 46)) * Math.sqrt(slembi(i, 1916)); o.position.set(Math.cos(a) * r, -1.0 + y, Math.sin(a) * r * 0.45); o.rotation.set(i, i * 2, 0); o.scale.setScalar(0.3 * s) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    <Merki position={[-1.95, 0.95, 0]} texti="Loka" flokkur="daufur" />
    <Merki key={lykill} position={[0, -2.9, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}
export const Blaaedin = ({ v }: Senueigindi) => <Aed vidd={v ? 1 : 0} tappi={v === 2 ? 1 : 0} lykill={'b' + v} merki={['Lokurnar halda við', 'Víð æð, lokurnar leka', 'Tappi í æðinni'][v]} />
export const Sokkurinn = ({ v }: Senueigindi) => <Aed vidd={v ? 0.35 : 1} sokkur={v} lykill={'s' + v} merki={v ? 'Sokkurinn þrýstir á æðina' : 'Blóðið safnast fyrir'} />

const FYLGI = [[45, 'Einhver fylgikvilli: 45 af 100', VIN], [22, 'Netjubólga: 22 af 100', BOD], [21, 'Sár: 21 af 100', BLA]] as const
export const Hudin = ({ v }: Senueigindi) => <Punktar key={v} n={100} b={20} lit={FYLGI[v][0]} c={FYLGI[v][2]} merki={FYLGI[v][1]} />
export const Fjoldinn = () => <Punktar n={1000} b={40} lit={1} c={VIN} merki="Einn í 100 svona hópum" />
