import { useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { useBodefni } from './sameiginlegt/bodefni'
import { Jardlag } from './sameiginlegt/jardlag'

/** uv: útfjólublátt ljós. r: vöxtur til hliðar. d: vöxtur niður. ae: frumur í æðinni. sk: skurður þar sem meinið var. */
const STIG = [
  { uv: 0.25, r: 0, d: 0, ae: 0, sk: 0, merki: 'Litfruma' },
  { uv: 1, r: 0.1, d: 0, ae: 0, sk: 0, merki: 'Stökkbreytt litfruma' },
  { uv: 0.25, r: 1, d: 0, ae: 0, sk: 0, merki: 'Vex til hliðar' },
  { uv: 0.25, r: 1, d: 0.8, ae: 0, sk: 0, merki: 'Vex niður í leðurhúð' },
  { uv: 0.25, r: 1, d: 1, ae: 1, sk: 0, merki: 'Komið að æð' },
  { uv: 0.1, r: 0, d: 0, ae: 0, sk: 1, merki: 'Meinið skorið burt' },
]
const Y0 = 1.25, CX = 0.5, BR = 2.7, AED = -2.45, ZM = -0.75
const NEDRI = (x: number) => 0.18 - 0.16 * Math.cos(x * 4)
/** Frumur í þekjunni og í hnútnum undir henni, raðað eftir fjarlægð frá upptökunum. */
const THEKJA: { p: P3; d: number }[] = [], HNUTUR: { p: P3; d: number }[] = []
for (let i = 0; i < 1500; i++) { const x = (slembi(i, 1) - 0.5) * 2 * BR, y = lerp(NEDRI(CX + x) - 0.05, Y0 - 0.12, slembi(i, 2) ** 1.4), z = 0.16 - 0.3 * slembi(i, 3); if (THEKJA.every((q) => Math.hypot(q.p[0] - x - CX, q.p[1] - y, (q.p[2] - z) * 1.5) > 0.215)) THEKJA.push({ p: [CX + x, y, z], d: Math.abs(x) / BR }) }
for (let i = 0; i < 2600; i++) { const w = slembi(i, 4) * 6.283, r = Math.sqrt(slembi(i, 5)), x = Math.cos(w) * r * 1.5, y = -0.75 + Math.sin(w) * r * 1.55, z = 0.2 - 0.35 * slembi(i, 6); if (y < 0.15 && HNUTUR.every((q) => Math.hypot(q.p[0] - x - CX, q.p[1] - y, (q.p[2] - z) * 1.5) > 0.235)) HNUTUR.push({ p: [CX + x, y, z], d: (0.15 - y) / 2.6 }) }
const ALLAR = [...THEKJA, ...HNUTUR], NTH = THEKJA.length, LITIR = ['#3a221c', '#5a3222', '#2a2230', '#7a4630', '#46506e', '#8a3a32'].map((c) => new THREE.Color(c)), NL = 122
/** Bletturinn á yfirborðinu: ójafn jaðar og margir litir. */
const BLETTUR = /* glsl */ `
if(vO.y>.75){vec2 q=vec2(vO.x-kX,(vO.z-kZ)*1.15);float w=atan(q.y,q.x);float j=1.+.22*sin(w*3.+1.)+.13*sin(w*7.+2.)+.35*(vs(vO*2.2)-.5);float m=smoothstep(kR*j+.05,kR*j-.09,length(q))*step(.03,kR);float n=vs(vO*3.1+4.),o=vs(vO*5.3+9.);vec3 c=mix(vec3(.1,.055,.045),vec3(.36,.17,.09),smoothstep(.35,.65,n));c=mix(c,vec3(.13,.16,.27),smoothstep(.62,.78,o)*.8);c=mix(c,vec3(.42,.1,.09),smoothstep(.72,.85,1.-o)*.7);diffuseColor.rgb=mix(diffuseColor.rgb,c,m*.95);}
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.1,.1)*(.7+.6*vs(vO*6.)),kS*smoothstep(1.15,.95,length(vec2((vO.x-kX)/3.,(vO.z-kZ)/1.9))));`
export function Litfrumur({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), g = useNet('sjuk'), bf = useNet('blodfrumur'), UV = useMjukt(a.uv, 1), R = useMjukt(a.r, 0.45), D = useMjukt(a.d, 0.4), AE = useMjukt(a.ae, 0.6), SK = useMjukt(a.sk, 0.9)
  const { e: hud, u } = useBodefni({ a: '#eebf9f', b: '#c8896a', tid: 4, hryf: 0.02, gljai: 0.35, tvihlida: true }, 'sortublettur', BLETTUR, { kX: CX, kZ: ZM, kR: 0, kS: 0 }), { e: le, u: ul } = useBodefni({ a: '#cc8074', b: '#84404a', tid: 2, hryf: 0.04, gljai: 0.2, tvihlida: true }, 'sortusar', 'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.6,.1,.1)*(.7+.6*vs(vO*6.)),kS*step(-1.9,vO.y)*smoothstep(2.9,2.4,abs(vO.x-kX))*.7);', { kX: CX, kS: 0 })
  const illt = useVef({ a: '#ffffff', b: '#a08078', tid: 3, hryf: 0.04, gljai: 0.6 }), lifr = useVef({ a: '#7a4a2e', b: '#4a2818', tid: 5, hryf: 0.03, gljai: 0.5 })
  const M = useMemo(() => ({ aed: new THREE.MeshPhysicalMaterial({ color: '#d8504a', transparent: true, opacity: 0.34, roughness: 0.3, clearcoat: 0.6, depthWrite: false }), raud: new THREE.MeshPhysicalMaterial({ color: '#d0282e', roughness: 0.4, clearcoat: 0.4 }), armur: new THREE.ConeGeometry(0.05, 0.42, 10) }), [])
  useFrame(() => { u.kR.value = 1.75 * R.current * (1 - SK.current); u.kS.value = ul.kS.value = SK.current })
  /** Dældin eftir skurðinn. */
  const skal = (x: number, z: number) => SK.current * Math.max(0, 1 - ((x - CX) / 3.05) ** 2 - ((z - ZM) / 1.95) ** 2) ** 0.55
  const topp = (x: number, z: number) => Y0 + 0.55 * D.current * Math.exp(-(((x - CX) / 0.95) ** 2) - ((z - ZM) / 0.8) ** 2) + 0.05 * R.current * mjuk(2, 1.4, Math.hypot(x - CX, z - ZM)) + 0.015 * Math.sin(x * 9 + z * 4) - skal(x, z) * 2.3
  const l = () => R.current + D.current * 3 + SK.current * 7
  const tilstada = (i: number) => { const c = ALLAR[i], m = i < NTH ? R.current * 1.12 - 0.07 : D.current * 1.12 - 0.1; return mjuk(c.d - 0.02, c.d + 0.08, m) * (i < NTH && R.current < 0.02 ? 0 : 1) }
  const opin = (x: number, y: number) => y > topp(x, 0) - 0.12
  return <group position={sima ? [-0.15, 1.05, 0] : [0.55, 0.35, 0]} rotation={[0.3, -0.12, 0]} scale={sima ? 0.52 : 0.94}>
    <Jardlag x0={-5.6} x1={5.6} n={150} m={44} topp={topp} botn={(x) => NEDRI(x)} efni={hud} lykill={l} />
    <Jardlag x0={-5.6} x1={5.6} n={170} m={30} topp={(x, z) => Math.min(NEDRI(x), topp(x, z))} botn={() => -3.05} efni={le} lykill={l} />
    {/* Hyrnisfrumur í húðþekjunni */}
    <Agnir n={NL * 5} litur="#f3b8a0" ljos={0.05} f={(i, t, o) => { const r = i % 5, k = Math.floor(i / 5), x = -5.5 + (k / NL) * 11 + (r % 2) * 0.045, y = lerp(NEDRI(x) + 0.13, Y0 - 0.16, r / 4), q = Math.abs(x - CX) / BR; if (opin(x, y) || (q < 1 && R.current * 1.12 - 0.07 > q)) return false; o.position.set(x, y + 0.008 * Math.sin(t + i), 0.02); o.scale.set(lerp(0.85, 1.25, r / 4), lerp(1.15, 0.6, r / 4), 0.8) }}><sphereGeometry args={[0.125, 16, 12]} /></Agnir>
    <Agnir n={NL * 4} litur="#7a4a9a" ljos={0.05} f={(i, _t, o) => { const r = i % 4, k = Math.floor(i / 4), x = -5.5 + (k / NL) * 11 + (r % 2) * 0.045, y = lerp(NEDRI(x) + 0.13, Y0 - 0.16, r / 4), q = Math.abs(x - CX) / BR; if (opin(x, y) || (q < 1 && R.current * 1.12 - 0.07 > q)) return false; o.position.set(x, y, 0.115) }}><sphereGeometry args={[0.045, 12, 9]} /></Agnir>
    {/* Litfrumur með arma á milli grunnfrumnanna */}
    <Agnir n={11} litur="#7a4a2e" ljos={0.08} f={(i, t, o) => { const x = -5.2 + i * 1.05, y = NEDRI(x) + 0.1; if (opin(x, y) || (Math.abs(x - CX) / BR < R.current * 1.1 - 0.05)) return false; o.position.set(x, y, 0.14); o.scale.set(1, 0.85 + 0.03 * Math.sin(t + i), 0.8) }}><sphereGeometry args={[0.17, 22, 16]} /></Agnir>
    <Eintok n={44} geo={M.armur} efni={lifr} f={(i, o, t) => { const k = i >> 2, x = -5.2 + k * 1.05, y = NEDRI(x) + 0.1, w = ((i % 4) - 1.5) * 0.62 + 0.05 * Math.sin(t + i); if (opin(x, y) || (Math.abs(x - CX) / BR < R.current * 1.1 - 0.05)) return false; o.position.set(x + Math.sin(w) * 0.29, y + Math.cos(w) * 0.29, 0.14); o.rotation.z = -w }} />
    {/* Krabbameinsfrumur */}
    {[0, 1, 2].map((h) => <Eintok key={h} n={Math.ceil(ALLAR.length / 3)} geo={g[`krabbi${h}`]} efni={illt} lita={(i, c) => { c.copy(LITIR[(i * 3 + h) % LITIR.length]) }} f={(i, o, t) => { const j = i * 3 + h, c = ALLAR[j]; if (!c) return false; const k = tilstada(j); if (k < 0.02) return false; o.position.set(c.p[0], c.p[1] + 0.012 * Math.sin(t * 1.3 + j), c.p[2]); o.rotation.set(j, j * 2 + t * 0.04, 0); o.scale.setScalar((j < NTH ? 0.135 : 0.165) * (0.85 + 0.35 * slembi(j, 7)) * k) }} />)}
    {/* Útfjólubláir geislar */}
    <Agnir n={26} litur="#b48aff" ljos={2.2} f={(i, t, o) => { if (slembi(i, 8) > UV.current) return false; const v = (slembi(i, 9) + t * 0.5) % 1, x = -3.8 + 8.6 * slembi(i, 10); o.position.set(x + (1 - v) * 1.1, lerp(3.5, 0.45, v), 0.3); o.rotation.z = -0.35; o.scale.setScalar(Math.min(1, v * 6, (1 - v) * 5)) }}><capsuleGeometry args={[0.03, 0.55, 6, 10]} /></Agnir>
    {/* Æð í leðurhúðinni */}
    <mesh position={[0, AED, 0.04]} rotation={[0, 0, Math.PI / 2]} material={M.aed} renderOrder={5} raycast={() => null}><cylinderGeometry args={[0.36, 0.36, 11.3, 32]} /></mesh>
    <Eintok n={56} geo={bf.raudkorn_ein} efni={M.raud} f={(i, o, t) => { const v = (slembi(i, 11) + t * 0.05) % 1; o.position.set(lerp(-5.5, 5.5, v), AED + (slembi(i, 12) - 0.5) * 0.46, 0.1); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.12) }} />
    <Eintok n={16} geo={g.krabbi0} efni={useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#4a2a22', emissive: '#6a3420', emissiveIntensity: 0.35, roughness: 0.5, clearcoat: 0.5 }), [])} f={(i, o, t) => { if (slembi(i, 13) > AE.current) return false; const v = (i / 16 + t * 0.05) % 1, k = Math.min(1, v / 0.25); o.position.set(v < 0.25 ? CX + 0.5 * Math.sin(i) : lerp(CX + 0.5 * Math.sin(i), 5.4, (v - 0.25) / 0.75), v < 0.25 ? lerp(-1.6, AED, k) : AED + 0.14 * Math.sin(i * 3), 0.34); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.17 * Math.min(1, v * 14, (1 - v) * 12)) }} />
    <Merki position={stig === 2 ? [CX + 1.2, 0.75, 0.4] : a.sk ? [CX, 0.1, 0.4] : a.d ? [CX, -0.8, 0.4] : [stig === 1 ? CX - 0.05 : 2.15, 0.12, 0.4]} hlid={a.sk ? 0 : sima ? 30 : 90} texti={a.merki} flokkur={`${a.sk ? '' : 'lina '}${stig || s ? 'fremst' : ''}`} />
    <Merki position={[-3.1, 0.75, 0.4]} texti="Húðþekja" flokkur="daufur" /><Merki position={[-3.1, -1.2, 0.4]} texti="Leðurhúð" flokkur="daufur" />{!sima && <Merki position={[-3.1, AED, 0.5]} texti="Æð" flokkur="daufur" />}
    {a.ae > 0 && <Merki position={[3.5, AED + 0.62, 0.5]} texti="Berst burt með blóðinu" flokkur="fremst" />}{stig === 1 && s === 0 && <Merki position={[2.8, 2.3, 0.3]} texti="Útfjólublátt ljós" flokkur="" />}
  </group>
}
