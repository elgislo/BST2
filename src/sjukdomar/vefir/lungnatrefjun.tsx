import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { BERKJA } from '../../ondun/Likon'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { vefjaefni } from '../../svid/vefur'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Bordi } from './sameiginlegt/bordi'
import { Gluggi } from './sameiginlegt/gluggi'

/** fi: örvefur. sk: skemmdir á þekjunni. bo: TGF-β. fr: virkar bandvefsfrumur. su: súrefni sem kemst í gegn. au: aukið súrefni í lofti. ig: ígrætt lunga. */
const STIG = [
  { fi: 0, sk: 0, bo: 0, fr: 0.1, su: 1, au: 0, ig: 0, merki: 'Lungun þenjast vel út', nar: 'Örþunnur veggur' },
  { fi: 0.12, sk: 0.7, bo: 0.5, fr: 0.3, su: 0.92, au: 0, ig: 0, merki: 'Lungun virka enn vel', nar: 'Þekjan skemmist' },
  { fi: 0.42, sk: 0.8, bo: 1, fr: 0.8, su: 0.68, au: 0, ig: 0, merki: 'Örvefur yst og neðst', nar: 'Kollagen hleðst upp' },
  { fi: 0.72, sk: 0.8, bo: 1, fr: 1, su: 0.42, au: 0, ig: 0, merki: 'Lungun stífna', nar: 'Veggurinn þykknar' },
  { fi: 1, sk: 0.9, bo: 0.9, fr: 1, su: 0.2, au: 0, ig: 0, merki: 'Lítil og hnúðótt lungu', nar: 'Lítið súrefni kemst í gegn' },
  { fi: 0.68, sk: 0.7, bo: 0.8, fr: 0.3, su: 0.45, au: 0, ig: 0, merki: 'Örvefurinn vex hægar', nar: 'Bandvefsfrumurnar róast' },
  { fi: 1, sk: 0.9, bo: 0.9, fr: 1, su: 0.55, au: 1, ig: 0, merki: 'Örvefurinn er óbreyttur', nar: 'Meira súrefni þrýstist í gegn' },
  { fi: 1, sk: 0, bo: 0, fr: 0.1, su: 1, au: 0, ig: 1, merki: 'Annað lungað er nýtt', nar: 'Þunnur veggur í nýja lunganu' },
]
/** Yfirborð lungans. Örin breiðast út neðan frá og utan frá og gera það hnúðótt eins og steinlagða götu. */
function lungnaefni() {
  const m = vefjaefni({ a: '#b4665e', b: '#803e40', tid: 5, hryf: 0.006, blodrur: 0.3, btid: 13, gljai: 0.45 }), f = m.onBeforeCompile, u = { uF: { value: 0 } }
  m.customProgramCacheKey = () => 'trefjalungu'
  m.onBeforeCompile = (q, r) => {
    f.call(m, q, r); Object.assign(q.uniforms, u)
    q.fragmentShader = q.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uF;').replace('normal=vhalla(', `{float hd=smoothstep(5.1,2.9,vO.y)*.62+smoothstep(.3,1.1,abs(vO.x))*.3+(vf(vO*2.6)-.5)*.5;float k=smoothstep(-.1,.14,hd-(1.05-1.25*uF))*smoothstep(0.,.08,uF);
float w=vw(vO*7.5+vf(vO*4.)*.7),o=smoothstep(.38,.72,w);vec3 hn=mix(vec3(.30,.10,.09),vec3(.42,.17,.14),vf(vO*8.));diffuseColor.rgb=mix(diffuseColor.rgb,mix(hn,vec3(.56,.42,.30),o),k);float h=k*(1.-w*w);normal=vhalla(-vViewPosition,normal,vec2(dFdx(h),dFdy(h)),.05);}
normal=vhalla(`)
  }
  return { m, u }
}
const HLID = [['lungaHE', 'lungaHM', 'lungaHN'], ['lungaVE', 'lungaVN']], NID = -0.24, NT = 34, NO = 90
/** Lungun í heild og stækkuð mynd af veggnum á milli lungnablöðru og háræðar. */
export function Trefjalungu({ s, stig }: Senueigindi) {
  const n = s === 1 && stig === 1 ? 3 : stig, a = STIG[n], sima = useThree((q) => q.size.width < q.size.height), g = useNet('ondun'), bf = useNet('blodfrumur')
  const FI = useMjukt(a.fi, 0.55), FV = useMjukt(a.ig ? 0 : a.fi, a.ig ? 1.2 : 0.55), VE = useMjukt(a.ig ? 0 : a.fi, a.ig ? 1.2 : 0.55), SKE = useMjukt(a.sk, 0.7), BO = useMjukt(a.bo, 0.8), FR = useMjukt(a.fr, 0.7), SU = useMjukt(a.su, 0.7), AU = useMjukt(a.au, 0.9), T = useRef(0), and = useRef(0), l = useRef<(THREE.Group | null)[]>([])
  const L = useMemo(() => [lungnaefni(), lungnaefni()], []), berkja = useVef(BERKJA), millivef = useVef({ a: '#c89484', b: '#8c5a50', tid: 5, hryf: 0.02, gljai: 0.4 }), thekja = useVef({ a: '#e8b0a0', b: '#b87870', tid: 5, hryf: 0.01, gljai: 0.6 }), aedv = useVef({ a: '#c8484e', b: '#8c2430', tid: 5, hryf: 0.01, gljai: 0.6 }), bandv = useVef({ a: '#e08a3c', b: '#a8581c', tid: 6, hryf: 0.01, gljai: 0.5 })
  const E = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.4, clearcoat: 0.6, envMapIntensity: 0.4, ...x }); return { koll: m('#d8c494', { roughness: 0.5 }), rbk: m('#ffffff'), kj: m('#5c2a5c'), fr2: m('#dc9c88') } }, [])
  const G = useMemo(() => {
    const spola = new THREE.SphereGeometry(1, 30, 16), P = spola.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), k = 1 - 0.55 * Math.abs(x); P.setXYZ(i, x, P.getY(i) * k + 0.12 * Math.sin(x * 4), P.getZ(i) * k) } spola.computeVertexNormals()
    const thr = [0, 1, 2].map((k) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 9 }, (_, i) => new THREE.Vector3(-0.32 + i * 0.08, 0.035 * Math.sin(i * 1.5 + k * 2), 0.02 * Math.cos(i * 1.2 + k)))), 40, 0.0125, 7))
    return { spola, thr, kula: new THREE.SphereGeometry(1, 22, 16), teg2: new RoundedBoxGeometry(0.17, 0.15, 0.16, 4, 0.05) }
  }, []), DO = useMemo(() => new THREE.Color('#5c1a48'), []), BJ = useMemo(() => new THREE.Color('#dc2c28'), [])
  /** Aðeins stofnberkjurnar. Fínni greinarnar stæðu út úr lungunum þegar þau skreppa saman. */
  const stofn = useMemo(() => { const q = g.berkjur.index ? g.berkjur.toNonIndexed() : g.berkjur.clone(), P = q.attributes.position, i: number[] = []; for (let k = 0; k < P.count; k += 3) if ([0, 1, 2].every((j) => Math.abs(P.getX(k + j)) < 0.42 && P.getY(k + j) > 3.95)) i.push(k, k + 1, k + 2); q.setIndex(i); return q }, [g])
  /** Þykkt millivefjarins á staðnum x. */
  const thykkt = (x: number) => 0.045 + 0.44 * VE.current * (1 + 0.14 * Math.sin(x * 5 + 1)), topp = (x: number) => NID + thykkt(x)
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05); T.current += d; and.current += d * lerp(1.25, 2.3, FI.current); const w = 0.5 - 0.5 * Math.cos(and.current)
    L[0].u.uF.value = FI.current; L[1].u.uF.value = FV.current
    ;[FI.current, FV.current].forEach((f, i) => { const k = (1 - 0.16 * f) * (1 + 0.075 * (1 - 0.75 * f) * w); l.current[i]?.scale.set(k, k, k) })
  })
  const virk = stig || s, IP: P3 = sima ? [-1.2, -3.15, 0] : [4.1, 0.4, 0], IK = sima ? 1 : 1.1, K = sima ? 1.62 : 1.78, st = (u: number) => Math.min(1, u * 9, (1 - u) * 9)
  return <group position={sima ? [0, 2.2, 0] : [0, 0, 0]} scale={sima ? 0.72 : 1}>
    <group position={[0, sima ? 0.55 : 0.4, 0]} rotation={[0.04, sima ? 0 : 0.1, 0]} scale={K}><group position={[0, -4.05, 0]}>
      <mesh geometry={g.barki} material={berkja} raycast={() => null} /><mesh geometry={stofn} material={berkja} raycast={() => null} />
      {HLID.map((h, i) => <group key={i} position={[i ? 0.17 : -0.17, 4.2, 0]}><group ref={(q) => { l.current[i] = q }}><group position={[i ? -0.17 : 0.17, -4.2, 0]}>{h.map((x) => <mesh key={x} geometry={g[x]} material={L[i].m} raycast={() => null} />)}</group></group></group>)}
    </group></group>
    <Merki position={sima ? [1.2, -2.55, 0.8] : [0, -2.55, 1]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />{n === 7 && <Merki position={sima ? [1.1, 3.0, 0.8] : [1.5, 2.75, 0.8]} texti="Ígrætt lunga" flokkur="daufur" />}
    <Gluggi p={IP} k={IK} sima={sima} botn="#33384c">
      {/* Háræðin undir veggnum */}
      <Bordi n={50} dypt={0.1} bunga={0.02} f={(u) => { const x = lerp(-0.86, 0.86, u), b = -Math.sqrt(Math.max(0, 0.9 * 0.9 - x * x)); return [x, b, x, Math.min(NID - 0.02, Math.max(b + 0.01, NID - 0.04))] }} efni={aedv} lykill={() => 0} />
      {/* Millivefurinn sem örin fylla */}
      <Bordi n={60} dypt={0.1} bunga={0.07} f={(u) => { const x = lerp(-0.88, 0.88, u), h = Math.sqrt(Math.max(0, 0.91 * 0.91 - x * x)); return [x, Math.max(-h, NID - 0.02), x, Math.min(h, topp(x))] }} efni={millivef} lykill={() => VE.current * 4} />
      <Bordi n={60} dypt={0.12} bunga={0.05} f={(u) => { const x = lerp(-0.88, 0.88, u), h = Math.sqrt(Math.max(0, 0.91 * 0.91 - x * x)), y = topp(x), e = 0.035 * (1 - 0.75 * SKE.current * mjuk(0.35, 0.8, Math.sin(x * 9 + 0.5))); return [x, Math.min(h, y - 0.005), x, Math.min(h, y + e)] }} efni={thekja} lykill={() => VE.current * 4 + SKE.current} />
      <Eintok n={2} geo={G.teg2} efni={E.fr2} f={(i, o, t) => { const x = [-0.52, 0.42][i]; o.position.set(x, topp(x) + 0.075, 0.05); o.scale.setScalar(1 + 0.02 * Math.sin(t * 1.5 + i)) }} /><Eintok n={2} geo={G.kula} efni={E.kj} f={(i, o) => { const x = [-0.52, 0.42][i]; o.position.set(x, topp(x) + 0.075, 0.13); o.scale.set(0.04, 0.036, 0.02) }} />
      {G.thr.map((x, k) => <Eintok key={k} n={12} geo={x} efni={E.koll} f={(i, o) => { const j = i * 3 + k, v = mjuk((j / NT) * 0.8, (j / NT) * 0.8 + 0.2, VE.current); if (v < 0.03) return false; const px = -0.55 + 1.1 * slembi(j, 1); o.position.set(px, lerp(NID + 0.03, topp(px) - 0.04, slembi(j, 2)), 0.1 + 0.03 * slembi(j, 3)); o.rotation.z = (slembi(j, 4) - 0.5) * 0.7; o.scale.set(v, 1, 1) }} />)}
      {/* Bandvefsfrumur. Þær stækka og fjölga sér þegar TGF-β kveikir á þeim. */}
      <Eintok n={5} geo={G.spola} efni={bandv} f={(i, o, t) => { const v = mjuk(i / 6 - 0.08, i / 6 + 0.15, FR.current) * mjuk(0.05, 0.35, VE.current + 0.2 * (i === 0 ? 1 : 0)); if (v < 0.05) return false; const px = [0.05, -0.36, 0.5, -0.62, 0.28][i]; o.position.set(px, lerp(NID, topp(px), [0.5, 0.4, 0.42, 0.62, 0.72][i]), 0.13); o.rotation.z = [0.12, -0.2, 0.25, 0.1, -0.15][i]; o.scale.set((0.16 + 0.02 * Math.sin(t * 1.4 + i)) * v, 0.05 * v, 0.035) }} />
      <Eintok n={5} geo={G.kula} efni={E.kj} f={(i, o) => { const v = mjuk(i / 6 - 0.08, i / 6 + 0.15, FR.current) * mjuk(0.05, 0.35, VE.current + 0.2 * (i === 0 ? 1 : 0)); if (v < 0.2) return false; const px = [0.05, -0.36, 0.5, -0.62, 0.28][i]; o.position.set(px, lerp(NID, topp(px), [0.5, 0.4, 0.42, 0.62, 0.72][i]), 0.165); o.rotation.z = [0.12, -0.2, 0.25, 0.1, -0.15][i]; o.scale.set(0.04 * v, 0.02 * v, 0.012) }} />
      <Agnir n={40} litur="#a080f0" ljos={0.35} f={(i, t, o) => { if (slembi(i, 5) > BO.current) return false; const u = (slembi(i, 6) + t * 0.13) % 1, x = -0.7 + 1.4 * slembi(i, 7); o.position.set(x + 0.05 * Math.sin(u * 5 + i), lerp(topp(x), lerp(NID, topp(x), 0.25), u), 0.19); o.scale.setScalar(0.02 * st(u)) }}><dodecahedronGeometry args={[1, 0]} /></Agnir>
      <Eintok n={6} geo={bf.raudkorn_ein} efni={E.rbk} lita={(i, c) => { const u = (i / 6 + T.current * 0.07) % 1; c.copy(DO).lerp(BJ, SU.current * mjuk(0.12, 0.7, u)) }} f={(i, o, t) => { const u = (i / 6 + t * 0.07) % 1, x = lerp(-0.8, 0.8, u); o.position.set(x, -0.5 + 0.03 * Math.sin(i * 2), 0.1); o.rotation.set(0.9 + 0.3 * Math.sin(t + i), 0.4, 0); o.scale.setScalar(0.135 * Math.min(1, u * 7, (1 - u) * 7)) }} />
      {/* Súrefni. Hluti þess snýr við í þykkum vegg. */}
      <Agnir n={NO + 50} litur="#ff5a4a" ljos={0.45} f={(i, t, o) => { if (i >= NO && slembi(i, 8) > AU.current) return false; const u = (slembi(i, 9) + t * 0.12) % 1, x = -0.72 + 1.44 * slembi(i, 10), y0 = Math.sqrt(Math.max(0, 0.86 * 0.86 - x * x)), y1 = topp(x) + 0.06, fer = slembi(i, 11) < SU.current * (i >= NO ? 0.6 : 1); let y: number; if (fer) y = u < 0.4 ? lerp(y0, y1, u / 0.4) : u < 0.8 ? lerp(y1, NID - 0.05, (u - 0.4) / 0.4) : lerp(NID - 0.05, -0.46, (u - 0.8) / 0.2); else { const d = lerp(y1, NID, 0.15 + 0.3 * slembi(i, 12)); y = u < 0.45 ? lerp(y0, d, u / 0.45) : lerp(d, y0, (u - 0.45) / 0.55) } if (y0 < y1) return false; o.position.set(x + 0.03 * Math.sin(t * 1.3 + i), y, 0.21); o.scale.setScalar(0.022 * st(u)) }}><sphereGeometry args={[1, 10, 8]} /></Agnir>
    </Gluggi>
    {!sima && <><Merki position={[IP[0], IP[1] + 1.3 * IK, 0.4]} texti="Loft í lungnablöðru" flokkur="daufur" /></>}
    <Merki position={[IP[0], IP[1] - (sima ? 1.14 : 1.24) * IK, 0.4]} texti={a.nar} flokkur={virk ? '' : 'daufur'} />
  </group>
}
