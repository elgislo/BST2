import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Lag } from './sameiginlegt/pipa'

/** bl: stífla í síunni. fr: framleiðsla á augnvökva. th: þrýstingur. ta: taugaþræðir á lífi. sv: skert sjónsvið. */
const STIG = [
  { bl: 0, fr: 1, th: 0, ta: 1, sv: 0, merki: 'Jafn mikið inn og út' },
  { bl: 0.55, fr: 1, th: 0.45, ta: 1, sv: 0, merki: 'Vökvinn kemst hægar út' },
  { bl: 0.85, fr: 1, th: 0.95, ta: 0.85, sv: 0.12, merki: 'Þrýstingurinn hækkar' },
  { bl: 0.88, fr: 1, th: 1, ta: 0.5, sv: 0.5, merki: 'Taugaþræðir deyja' },
  { bl: 0.9, fr: 1, th: 1, ta: 0.18, sv: 0.88, merki: 'Fáir þræðir eftir' },
  { bl: 0.35, fr: 1, th: 0.12, ta: 0.5, sv: 0.5, merki: 'Vökvinn kemst betur út' },
  { bl: 0.88, fr: 0.4, th: 0.15, ta: 0.5, sv: 0.5, merki: 'Minna er búið til af vökva' },
]
const R = 2.3, LIM = 1.88, hr = (r: number, x: number, c = 0) => Math.sqrt(Math.max(0, r * r - (x - c) * (x - c))), NT = 20, LJOS = new THREE.Color('#ffe08a'), DAUTT = new THREE.Color('#5a4a48')
/** Taugaþræðir liggja eftir sjónhimnunni að sjóntaugarósinni og þaðan út í sjóntaugina. */
const THRAEDIR = Array.from({ length: NT }, (_, i) => {
  const upp = i % 2 ? -1 : 1, k = Math.floor(i / 2) / (NT / 2 - 1), z = -0.1 - 1.15 * slembi(i, 1) * (0.35 + 0.65 * k), P: THREE.Vector3[] = [], r = R - 0.28
  for (let j = 0; j <= 7; j++) { const w = lerp(2.05 + 0.25 * k, Math.PI - 0.1, j / 7), zz = z * Math.sin((1 - j / 7) * 1.57), h = Math.sqrt(Math.max(0.0025, (r * Math.sin(w)) ** 2 - zz * zz)); P.push(new THREE.Vector3(r * Math.cos(w), upp * h, zz)) }
  const y = upp * (0.05 + 0.2 * k); P.push(new THREE.Vector3(-R - 0.12, y, -0.04 + 0.1 * Math.sin(i)), new THREE.Vector3(-R - 0.9, y * 0.95, 0.02 * Math.sin(i * 2)), new THREE.Vector3(-R - 2.1, y * 0.95 - 0.1, 0.05 * Math.sin(i * 3)))
  return new THREE.CatmullRomCurve3(P, false, 'centripetal')
})
const LEID = [1, -1].map((m) => new THREE.CatmullRomCurve3(([[1.05, 1.18, 0], [1.38, 0.98, 0.05], [1.45, 0.66, 0.08], [1.62, 0.3, 0.1], [2.05, 0.35, 0.1], [2.1, 0.8, 0.08], [1.82, 1.13, 0.06], [1.98, 1.32, 0.05], [2.12, 1.62, 0.02], [1.95, 1.95, 0]] as P3[]).map(([x, y, z]) => new THREE.Vector3(x, m * y, z))))
/** Dæmi um sjónsvið. Blettirnir stækka eftir því sem fleiri þræðir deyja. */
const SVID = { v: 'varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', f: `varying vec2 q;uniform float k,t;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 c=mix(vec3(.55,.8,.98),vec3(.2,.45,.85),smoothstep(-.2,1.,q.y));c=mix(c,vec3(1.,.95,.7),smoothstep(.2,.17,length(q-vec2(.35,.5))));float f1=.12+.34*n(vec2(q.x*2.2+3.,1.))-.1;c=mix(c,vec3(.33,.42,.6),step(q.y,f1));float f2=-.12+.16*n(vec2(q.x*3.+9.,4.));c=mix(c,vec3(.2,.5,.26),step(q.y,f2));float v=abs(q.x-.12*(q.y+.2))-(.05+.32*max(0.,-.1-q.y));c=mix(c,vec3(.86,.78,.6),step(q.y,-.1)*step(v,0.));
float hus=step(abs(q.x+.34),.13)*step(abs(q.y+.06),.1);c=mix(c,vec3(.95,.93,.88),hus);c=mix(c,vec3(.75,.2,.16),step(abs(q.x+.34),.17*(1.-(q.y-.04)/.13))*step(.04,q.y)*step(q.y,.17));
float d=length(q*vec2(1.,1.12)),m=.75*d+.42*n(q*3.4+2.)-.12,dk=smoothstep(1.12-1.08*k,.92-1.08*k,m);c*=mix(.03,1.,k<.01?1.:dk);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` }
/** Auga skorið í tvennt. Augnvökvinn rennur fram um ljósopið og út um síuna í horninu. */
export function Augnthrystingur({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), BL = useMjukt(a.bl, 0.7), FR = useMjukt(a.fr, 0.8), TH = useMjukt(a.th, 0.6), TA = useMjukt(a.ta, 0.5), SV = useMjukt(a.sv, 0.5), gryfja = useRef<THREE.Mesh>(null), lins = useRef<THREE.Mesh>(null)
  const hvita = useVef({ a: '#f2ebe0', b: '#cfbfb0', tid: 3, hryf: 0.01, gljai: 0.5, tvihlida: true }), aeda = useVef({ a: '#a8402e', b: '#5e1c1a', tid: 6, hryf: 0.03, tvihlida: true }), sjonh = useVef({ a: '#f0a070', b: '#c06a48', tid: 5, hryf: 0.012, gljai: 0.5, tvihlida: true }), iris = useVef({ a: '#4aa0b0', b: '#1c5568', tid: 9, hryf: 0.05, gljai: 0.5, tvihlida: true }), bra = useVef({ a: '#b8584a', b: '#702a28', tid: 7, hryf: 0.06, gljai: 0.4, tvihlida: true }), slidur = useVef({ a: '#e8d8b0', b: '#b09a68', tid: 4, hryf: 0.02, tvihlida: true })
  const e = useMemo(() => ({ glaera: new THREE.MeshPhysicalMaterial({ color: '#cfeaf8', transparent: true, opacity: 0.38, roughness: 0.04, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }), linsa: new THREE.MeshPhysicalMaterial({ color: '#f4ecc8', transparent: true, opacity: 0.62, roughness: 0.05, clearcoat: 1, depthWrite: false }), hlaup: new THREE.MeshPhysicalMaterial({ color: '#9fc8e8', transparent: true, opacity: 0.1, roughness: 0.1, depthWrite: false }), rasir: new THREE.MeshPhysicalMaterial({ color: '#5a9ae8', emissive: '#2a62c8', emissiveIntensity: 0.4, roughness: 0.4 }) }), [])
  const thr = useMemo(() => THRAEDIR.map((c) => ({ g: new THREE.TubeGeometry(c, 90, 0.03, 8), e: new THREE.MeshPhysicalMaterial({ color: LJOS, emissive: '#ffb040', emissiveIntensity: 0.12, roughness: 0.5 }) })), [])
  const svid = useMemo(() => new THREE.ShaderMaterial({ uniforms: { k: { value: 0 }, t: { value: 0 } }, vertexShader: SVID.v, fragmentShader: SVID.f }), [])
  /** Þráður i deyr þegar hlutfall lifandi fer undir mörk hans. */
  const lifir = (i: number) => mjuk(slembi(i, 4) - 0.05, slembi(i, 4) + 0.04, TA.current * 1.08)
  useFrame(() => { svid.uniforms.k.value = SV.current; thr.forEach((q, i) => { const k = lifir(i); q.e.color.copy(DAUTT).lerp(LJOS, k); q.e.emissiveIntensity = 0.12 * k }); gryfja.current?.scale.set(lerp(0.03, 0.1, 1 - TA.current), lerp(0.14, 0.34, 1 - TA.current), lerp(0.14, 0.34, 1 - TA.current)); if (lins.current) lins.current.position.x = 1.02 - 0.06 * TH.current })
  const opnun = (i: number) => slembi(i, 7) > BL.current * 0.92
  return <group position={sima ? [0.35, 1.05, 0] : [0.85, 0.3, 0]} rotation={[0.1, -0.12, 0]} scale={sima ? 0.52 : 0.92}>
    <group position={[-0.5, 0, 0]}>
      <Lag x0={-R} x1={LIM} n={170} inn={(u) => hr(R - 0.1, lerp(-R, LIM, u))} ut={(u) => hr(R, lerp(-R, LIM, u))} efni={hvita} lykill={() => 1} />
      <Lag x0={-R + 0.1} x1={1.25} n={150} inn={(u) => hr(R - 0.17, lerp(-R + 0.1, 1.25, u))} ut={(u) => hr(R - 0.1, lerp(-R + 0.1, 1.25, u))} efni={aeda} lykill={() => 1} />
      <Lag x0={-R + 0.17} x1={0.75} n={150} inn={(u) => hr(R - 0.26, lerp(-R + 0.17, 0.75, u))} ut={(u) => hr(R - 0.17, lerp(-R + 0.17, 0.75, u))} efni={sjonh} lykill={() => 1} />
      <Lag x0={LIM - 0.02} x1={2.62} n={90} inn={(u) => hr(1.38, lerp(LIM, 2.62, u), 1.13)} ut={(u) => hr(1.5, lerp(LIM, 2.62, u), 1.13)} efni={e.glaera} lykill={() => 1} />
      <Lag x0={0.75} x1={1.55} n={40} inn={(u) => lerp(1.95, 1.12, Math.sin(u * 2.6))} ut={(u) => hr(R - 0.12, lerp(0.75, 1.55, u))} efni={bra} lykill={() => 1} />
      <Lag x0={1.5} x1={1.6} n={6} inn={() => 0.45} ut={() => 1.52} efni={iris} lykill={() => 1} />
      <mesh ref={lins} scale={[0.4, 0.88, 0.88]} position={[1.02, 0, 0]} material={e.linsa} renderOrder={3} raycast={() => null}><sphereGeometry args={[1, 48, 32]} /></mesh>
      <mesh position={[-0.35, 0, -0.2]} material={e.hlaup} renderOrder={2} raycast={() => null}><sphereGeometry args={[1.75, 48, 32]} /></mesh>
      {/* Sían í horninu og skurðurinn sem tekur við vökvanum */}
      <mesh position={[1.87, 0, 0]} rotation={[0, Math.PI / 2, 0]} material={e.rasir} raycast={() => null}><torusGeometry args={[1.32, 0.07, 14, 60, Math.PI]} /></mesh>
      {[1, -1].map((m) => <mesh key={m} position={[1.95, m * 1.32, 0.05]} material={e.rasir} raycast={() => null}><sphereGeometry args={[0.1, 20, 14]} /></mesh>)}
      <Agnir n={36} litur="#fff" lita={(_i, c) => { c.set('#e8d8b8').lerp(new THREE.Color('#8a4a2a'), BL.current) }} f={(i, _t, o) => { const m = i % 2 ? -1 : 1; o.position.set(1.78 + 0.16 * slembi(i, 8), m * (1.06 + 0.2 * slembi(i, 9)), 0.02 + 0.1 * slembi(i, 10)); o.rotation.set(i, i * 2, i * 3); o.scale.setScalar(lerp(0.7, 1.6, BL.current)) }}><capsuleGeometry args={[0.022, 0.1, 4, 8]} /></Agnir>
      {/* Augnvökvinn: framleiddur í fellingunum, út um síuna eða fastur í framhólfinu */}
      <Agnir n={150} litur="#6fd8ff" ljos={0.8} r={0.045} f={(i, t, o) => {
        const c = LEID[i % 2], ut = opnun(i); if (slembi(i, 11) > FR.current) return false
        if (ut) { const u = (slembi(i, 12) + t * 0.09) % 1; c.getPoint(u, o.position); o.position.z += 0.06 + 0.12 * (slembi(i, 13) - 0.5); o.position.x += 0.07 * (slembi(i, 14) - 0.5); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 7)); return }
        const w = slembi(i, 15) * 6.283, r = Math.sqrt(slembi(i, 16)); o.position.set(1.98 + 0.26 * r * Math.cos(w) + 0.03 * Math.sin(t * 2 + i), 0.88 * r * Math.sin(w) + 0.04 * Math.cos(t * 1.7 + i), 0.15 + 0.1 * slembi(i, 17))
      }} />
      {/* Þrýstingurinn ýtir út á við alls staðar */}
      <Agnir n={18} litur="#ff8a5a" ljos={0.8} gegn={0.85} f={(i, t, o) => { const w = lerp(1.15, 5.13, (i + 0.5) / 18), u = (t * 0.55 + (i % 3) * 0.12) % 1, r = lerp(0.9, 1.85, u); if (TH.current < 0.06) return false; o.position.set(Math.cos(w) * r - 0.1, Math.sin(w) * r, 0.1); o.rotation.z = w - Math.PI / 2; o.scale.setScalar(TH.current * Math.min(1, u * 5, (1 - u) * 5)) }}><coneGeometry args={[0.09, 0.24, 16]} /></Agnir>
      {/* Sjóntaugin */}
      <Lag x0={-R - 2.05} x1={-R + 0.03} n={30} inn={(u) => lerp(0.36, 0.3, u)} ut={(u) => lerp(0.46, 0.42, u)} efni={slidur} lykill={() => 1} />
      {thr.map((q, i) => <mesh key={i} geometry={q.g} material={q.e} raycast={() => null} />)}
      <mesh ref={gryfja} position={[-R + 0.22, 0, 0.02]} raycast={() => null}><sphereGeometry args={[1, 28, 20]} /><meshPhysicalMaterial color="#d8bfa0" roughness={0.8} emissive="#8a6a40" emissiveIntensity={0.15} /></mesh>
      <Agnir n={60} litur="#fff6d0" ljos={0.7} r={0.045} f={(i, t, o) => { const j = i % NT; if (lifir(j) < 0.5) return false; const u = (slembi(i, 18) + t * 0.3) % 1; THRAEDIR[j].getPoint(u, o.position); o.position.z += 0.03; o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }} />
    </group>
    {/* Það sem augað sér */}
    <group position={sima ? [2.9, -3.1, 0.4] : [3.42, -1.75, 0.4]} rotation={[-0.1, 0.12, 0]} scale={sima ? 1.3 : 1}><mesh material={svid} raycast={() => null}><circleGeometry args={[1, 72]} /></mesh><mesh raycast={() => null}><torusGeometry args={[1.02, 0.045, 14, 80]} /><meshPhysicalMaterial color="#c8b8a8" roughness={0.3} clearcoat={1} /></mesh>{!sima && <Merki position={[0, 1.25, 0]} texti={a.sv > 0.3 ? 'Blettir hverfa úr sjóninni' : 'Það sem augað sér'} flokkur={a.sv > 0.3 ? 'fremst' : 'daufur'} />}</group>
    <Merki position={[1.45, 1.42, 0.2]} hlid={sima ? 0 : 60} texti={a.merki === 'Taugaþræðir deyja' || a.merki === 'Fáir þræðir eftir' ? 'Sían er stífluð' : a.merki} flokkur={sima ? (stig || s ? 'fremst' : '') : stig || s ? 'lina fremst' : 'lina'} />
    <Merki position={[-R - 1.2, a.ta < 0.6 ? 0.75 : -0.75, 0.3]} texti={a.ta < 0.6 ? a.ta < 0.3 ? 'Fáir þræðir eftir' : 'Taugaþræðir deyja' : 'Sjóntaug'} flokkur={a.ta < 0.6 ? 'fremst' : 'daufur'} />
    {!sima && <><Merki position={[0.5, 0, 0.9]} texti="Augasteinn" flokkur="daufur" /><Merki position={[-1.6, 1.75, 0.1]} hlid={-46} texti="Sjónhimna" flokkur="lina daufur" /></>}
  </group>
}
