import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { useBodefni } from './sameiginlegt/bodefni'
import { BOGI, Lag, type Leid } from './sameiginlegt/pipa'

/** sl: slakur hringvöðvi. up: hve hátt sýran nær. ro: roði og sár. ba: ný þekja, Barrett. */
const STIG = [
  { sl: 0, up: 0, ro: 0, ba: 0, merki: 'Hringvöðvinn heldur lokuðu' },
  { sl: 0.7, up: 0.35, ro: 0.1, ba: 0, merki: 'Hringvöðvinn slaknar' },
  { sl: 0.9, up: 0.8, ro: 0.45, ba: 0, merki: 'Sýran brennir' },
  { sl: 1, up: 1, ro: 1, ba: 0, merki: 'Bólga og sár' },
  { sl: 1, up: 0.9, ro: 0.55, ba: 1, merki: 'Þekjan breytir um gerð' },
]
const LINA = new THREE.CatmullRomCurve3(([[0, 4.6], [0, 3], [0, 1.6], [0.08, 0.95], [0.5, 0.1], [0.85, -0.8], [0.5, -1.9], [-0.7, -2.45], [-1.9, -2.25], [-2.8, -1.8]] as const).map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal')
LINA.arcLengthDivisions = 400
const NP = 240, PUNKTAR = LINA.getSpacedPoints(NP)
/** Miðlína og þverstefna. Stóra bugðan er alltaf þeim megin sem k er 0. */
const leid: Leid = (u) => { const a = Math.max(0, Math.min(1, u)) * NP, i = Math.min(NP - 1, Math.floor(a)), p = PUNKTAR[i], q = PUNKTAR[i + 1], f = a - i, dx = q.x - p.x, dy = q.y - p.y, l = Math.hypot(dx, dy); return [lerp(p.x, q.x, f), lerp(p.y, q.y, f), -dy / l, dx / l] }
/** Hringvöðvinn neðst í vélinda. */
const UH = PUNKTAR.findIndex((p) => p.y < 1.05) / NP
const vidd = (u: number, k: number) => { const w = 0.5 + 0.5 * Math.cos(Math.PI * k), m = mjuk(UH + 0.02, UH + 0.13, u); return lerp(0.52, lerp(0.8, 1.85, w) * lerp(1, 0.36, mjuk(0.66, 0.97, u)), m) }
const SLIM = /* glsl */ `float n=vs(vO*3.1)*.6+vs(vO*8.)*.4;float t=vs(vec3(vO.x*3.2+4.,vO.z*3.2,1.));float upp=smoothstep(.72,.8,vO.y);
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.56,.3,.25)*(.8+.35*n),upp);
float ro=kR*upp*smoothstep(1.6+3.2*kR,1.2+1.6*kR,vO.y+n*1.3);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.5,.025,.02),ro*.92);
float s=smoothstep(.6,.72,vs(vec3(vO.x*5.,vO.y*1.1,vO.z*5.)))*smoothstep(.45,1.,kR)*upp*smoothstep(3.1,1.6,vO.y);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,.62,.36),s*.9);
float b=smoothstep(.1,-.02,vO.y-(.7+kB*(.7+1.5*t)))*upp*kB;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.07,.035)*(.75+.5*n),b);`
/** Skorið vélinda og magi. Matur kyngist niður og sýra leitar upp þegar hringvöðvinn er slakur. */
export function Vaelinda({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 2 : stig], sima = useThree((q) => q.size.width < q.size.height), S = useMjukt(a.sl, 0.7), U = useMjukt(a.up, 0.6), R = useMjukt(a.ro, 0.5), B = useMjukt(a.ba, 0.5), T = useRef(0), biti = useRef<THREE.Mesh>(null), opin = useRef(0), bylgja = useRef(0)
  const { e: slim, u: us } = useBodefni({ a: '#c4564c', b: '#8a2c2c', tid: 4, hryf: 0.05, gljai: 0.9, tvihlida: true }, 'velinda', SLIM, { kR: 0, kB: 0 })
  const { e: vokvi, u: uv } = useBodefni({ a: '#c8d83a', b: '#8c9a1c', tid: 2, hryf: 0.01, gljai: 1, gegn: 0.45, tvihlida: true }, 'magasyra', 'if(vO.y>kY+.05*sin(vO.x*4.+kT*2.)) discard;diffuseColor.rgb*=1.1;', { kY: -0.5, kT: 0 })
  const vodvi = useVef({ a: '#b0524a', b: '#742a2a', tid: 4, hryf: 0.03, gljai: 0.4, tvihlida: true }), hala = useVef({ a: '#e0b4a0', b: '#a87460', tid: 3, hryf: 0.01, gljai: 0.6, tvihlida: true }), thind = useVef({ a: '#a8403c', b: '#642024', tid: 5, hryf: 0.03, gljai: 0.3, tvihlida: true }), matur = useVef({ a: '#d8a860', b: '#94622c', tid: 5, hryf: 0.06, gljai: 0.5 })
  const plata = useMemo(() => { const p: THREE.Vector2[] = [], y = (r: number) => 0.12 - 0.13 * (r - 0.8) ** 1.6; for (let i = 0; i <= 24; i++) { const r = 0.8 + (i / 24) * 3.1; p.push(new THREE.Vector2(r, y(r) + 0.1)) } for (let i = 24; i >= 0; i--) { const r = 0.8 + (i / 24) * 3.1; p.push(new THREE.Vector2(r, y(r) - 0.1)) } p.push(p[0].clone()); return new THREE.LatheGeometry(p, 60, Math.PI / 2, Math.PI) }, [])
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const t = (T.current % 8) / 8, ub = lerp(-0.06, UH + 0.12, mjuk(0, 0.42, t)); bylgja.current = ub
    const kyng = mjuk(0.26, 0.34, t) * mjuk(0.5, 0.42, t), leki = S.current * mjuk(0.5, 0.58, t) * mjuk(1, 0.92, t); opin.current = Math.max(kyng, 0.28 * S.current, leki)
    const m = biti.current; if (m) { const [x, y] = leid(Math.max(0, ub)); m.position.set(x, y - Math.max(0, t - 0.42) * 14, 0.05); m.visible = ub > 0.005 && t < 0.5; m.scale.set(0.38, 0.46, 0.34).multiplyScalar(mjuk(0.5, 0.45, t)) }
    us.kR.value = R.current; us.kB.value = B.current; uv.kT.value = T.current; uv.kY.value = -0.55 + 0.06 * Math.sin(T.current * 0.8)
  })
  const inn = (u: number, k: number) => { const h = Math.exp(-(((u - UH) / 0.026) ** 2)), b = bylgja.current, vel = 1 - mjuk(UH, UH + 0.05, u), fell = mjuk(UH + 0.06, UH + 0.16, u) * 0.07 * Math.max(0, Math.sin(k * 34 + Math.sin(u * 30))); return vidd(u, k) * (1 - 0.86 * h * (1 - opin.current)) * (1 - vel * 0.55 * Math.exp(-(((u - b + 0.075) / 0.035) ** 2))) - fell }
  const l = () => T.current, skil = (u: number) => 0.14 + 0.2 * Math.exp(-(((u - UH) / 0.035) ** 2)) + 0.1 * mjuk(UH + 0.05, UH + 0.2, u)
  /** Punktur í holinu: u eftir lengdinni, k um bogann og q út frá miðju. */
  const iHoli = (u: number, k: number, q: number, o: THREE.Object3D) => { const [x, y, nx, ny] = leid(u), w = BOGI(k), r = Math.max(0.02, inn(u, k) - 0.08) * q, h = Math.sin(w) * r; o.position.set(x + nx * h, y + ny * h, Math.cos(w) * r + 0.12) }
  return <group position={sima ? [0.05, 0.9, 0] : [1.1, 0.45, 0]} scale={sima ? 0.44 : 0.78}>
    <Lag n={150} m={48} inn={inn} ut={(u, k) => inn(u, k) + 0.1} efni={slim} lykill={l} leid={leid} /><Lag n={150} m={36} inn={(u, k) => inn(u, k) + 0.1} ut={(u, k) => inn(u, k) + 0.1 + skil(u)} efni={vodvi} lykill={l} leid={leid} /><Lag n={110} m={30} inn={(u, k) => inn(u, k) + 0.1 + skil(u)} ut={(u, k) => inn(u, k) + 0.15 + skil(u)} efni={hala} lykill={l} leid={leid} />
    <Lag n={110} m={40} inn={() => 0} ut={(u, k) => (u > UH + 0.03 ? inn(u, k) - 0.01 : 0)} efni={vokvi} lykill={l} leid={leid} />
    <mesh geometry={plata} material={thind} position={[0.05, 1.05, -0.1]} raycast={() => null} /><mesh ref={biti} material={matur} raycast={() => null}><sphereGeometry args={[1, 36, 26]} /></mesh>
    <Agnir n={110} litur="#eaff5a" ljos={0.5} r={0.045} f={(i, t, o) => { const u = lerp(UH + 0.17, 0.97, slembi(i, 1)); iHoli(u, 0.06 + 0.88 * slembi(i, 2), Math.sqrt(slembi(i, 3)), o); o.position.x += 0.05 * Math.cos(t * 0.8 + i); o.position.y += 0.05 * Math.sin(t + i); if (o.position.y > uv.kY.value - 0.05) return false }} />
    {/* Sýra sem leitar upp í vélindað og sígur svo niður aftur */}
    <Agnir n={120} litur="#dcf04a" ljos={0.35} r={0.045} f={(i, t, o) => { const f = ((T.current % 8) / 8 - 0.52) / 0.46, x = f - 0.25 * slembi(i, 4); if (S.current * U.current < 0.02 || x <= 0 || x >= 0.75) return false; const h = Math.sin((x / 0.75) * Math.PI), u = lerp(UH + 0.09, UH - lerp(0.02, 0.36 * U.current, slembi(i, 5)), h); iHoli(u, 0.08 + 0.84 * slembi(i, 6), Math.sqrt(slembi(i, 7)), o); o.position.x += 0.02 * Math.sin(t * 5 + i); o.scale.setScalar(mjuk(0, 0.12, x) * mjuk(0.75, 0.66, x)) }} />
    <Merki position={[0.42, 1.12, 0.3]} hlid={sima ? 0 : 80} texti={a.sl > 0.8 ? 'Slakur hringvöðvi' : a.merki} flokkur={a.sl > 0.8 ? 'lina' : stig || s ? 'lina fremst' : 'lina'} />{a.sl > 0.8 && <Merki position={[-0.4, 2.1, 0.3]} hlid={-60} texti={a.merki} flokkur="lina fremst" />}
    <Merki position={[-0.45, 3.35, 0.2]} hlid={-50} texti="Vélinda" flokkur="lina daufur" /><Merki position={[1.9, -1.6, 0.3]} hlid={sima ? 0 : 40} texti="Magi með sýru" flokkur={sima ? 'daufur' : 'lina daufur'} />{!sima && <Merki position={[-2.3, 0.75, 0.3]} hlid={-30} texti="Þind" flokkur="lina daufur" />}
  </group>
}
