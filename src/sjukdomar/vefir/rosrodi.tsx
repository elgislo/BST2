import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { useBodefni } from './sameiginlegt/bodefni'

/** kv: roði sem kemur og fer. ro: stöðugur roði. ae: víðar æðar sem sjást. ta: taugaboð. bo: bólur. mi: mítlar. ph: þykknun. */
const STIG = [
  { kv: 0, ro: 0, ae: 0, ta: 0.05, bo: 0, mi: 0.3, ph: 0, merki: 'Grannar háræðar', nd: 'Jafn húðlitur' },
  { kv: 1, ro: 0.2, ae: 0.15, ta: 1, bo: 0, mi: 0.45, ph: 0, merki: 'Taugar víkka æðarnar', nd: 'Roðinn kemur og fer' },
  { kv: 0.25, ro: 0.85, ae: 1, ta: 0.7, bo: 0, mi: 0.6, ph: 0, merki: 'Æðarnar haldast víðar', nd: 'Roðinn situr eftir' },
  { kv: 0.2, ro: 1, ae: 1, ta: 0.7, bo: 1, mi: 1, ph: 0, merki: 'Bólga við hársekk', nd: 'Bólur í miðju andliti' },
  { kv: 0.15, ro: 1, ae: 1, ta: 0.5, bo: 0.4, mi: 1, ph: 1, merki: 'Fitukirtillinn stækkar', nd: 'Nefið þykknar' },
  { kv: 0, ro: 0.15, ae: 0.35, ta: 0.4, bo: 0, mi: 0.6, ph: 0, merki: 'Æðarnar dragast saman', nd: 'Roðinn minnkar tímabundið' },
  { kv: 0.1, ro: 0.55, ae: 0, ta: 0.4, bo: 0, mi: 0.6, ph: 0, merki: 'Víðu æðarnar lokast', nd: 'Færri æðar sjást' },
]
const RODI = `vec3 p=vO;vec3 q=p*vec3(1.,.9,.5);
float m=max(max(exp(-dot((p.xy-vec2(4.,-2.9))/vec2(2.7,2.5),(p.xy-vec2(4.,-2.9))/vec2(2.7,2.5))),exp(-dot((p.xy-vec2(-4.,-2.9))/vec2(2.7,2.5),(p.xy-vec2(-4.,-2.9))/vec2(2.7,2.5)))),max(exp(-dot((p.xy-vec2(0.,-1.5))/vec2(1.7,2.),(p.xy-vec2(0.,-1.5))/vec2(1.7,2.))),max(.8*exp(-dot((p.xy-vec2(0.,-8.6))/vec2(2.2,1.2),(p.xy-vec2(0.,-8.6))/vec2(2.2,1.2))),.6*exp(-dot((p.xy-vec2(0.,5.))/vec2(3.,1.7),(p.xy-vec2(0.,5.))/vec2(3.,1.7))))));
m*=smoothstep(5.,7.5,p.z);float n=.7+.6*vf(q*.9);m=clamp(m*n*1.55,0.,1.);
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.6,.075,.06),m*kR*.88);
vec3 w=q*1.5+vec3(vs(q*1.1),vs(q*1.1+9.),0.)*2.2;float l=1.-smoothstep(0.,.035,abs(vs(w)-.5));float l2=1.-smoothstep(0.,.03,abs(vs(w*1.7+4.)-.5));
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.01,.03),smoothstep(.35,.75,m)*max(l,l2*.8)*kA*.85);`
const AUGU: P3[] = [[-3.1, 1.05, 7.05], [3.1, 1.05, 7.05]]
/** Miðja bólunnar í húðsneiðinni og munni hársekksins. */
const BX = -1.25, BZ = -0.25
const LOG = ['hornlag', 'kornalag', 'thyrnalag', 'grunnlag', 'nabbalag', 'netlag', 'harsekkur', 'fitukirtill', 'harrot'] as const
const AEDAR = ['haraed_a', 'haraed_b', 'slagaed', 'blaaed'] as const
/** Andlitið og húðsneið úr kinninni. */
export function Rodinn({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), g = useNet('hofud'), h = useNet('hud'), bf = useNet('blodfrumur')
  const KV = useMjukt(a.kv, 0.9), RO = useMjukt(a.ro, 0.7), AE = useMjukt(a.ae, 0.7), TA = useMjukt(a.ta, 0.8), BO = useMjukt(a.bo, 0.6), MI = useMjukt(a.mi, 0.7), PH = useMjukt(a.ph, 0.5), T = useRef(0), ny = useRef(0), lok = useRef<(THREE.Mesh | null)[]>([]), hofud = useRef<THREE.Group>(null), sidA = useRef(-9), sidB = useRef(-9), sidN = useRef(-9)
  const { e: hud, u } = useBodefni({ a: '#c08c78', b: '#a87060', tid: 0.12, hryf: 0, gljai: 0.32 }, 'rosrodi', RODI, { kR: 0, kA: 0 }), augnlok = useVef({ a: '#b88470', b: '#a06a5a', tid: 0.12, hryf: 0, gljai: 0.3 })
  const e = { hornlag: useVef({ a: '#e6c49c', b: '#c09870', tid: 5, hryf: 0.02, gljai: 0.3 }), kornalag: useVef({ a: '#dca080', b: '#b07460', tid: 5, hryf: 0.02 }), thyrnalag: useVef({ a: '#d08a78', b: '#a86058', tid: 6, hryf: 0.03 }), grunnlag: useVef({ a: '#a85a68', b: '#7c3c50', tid: 6, hryf: 0.03 }), nabbalag: useVef({ a: '#bc6c62', b: '#8a4444', tid: 3, hryf: 0.04 }), netlag: useVef({ a: '#a85650', b: '#743236', tid: 3, hryf: 0.05 }), harsekkur: useVef({ a: '#c88a78', b: '#8e5248', tid: 4, hryf: 0.02 }), harrot: useVef({ a: '#6a4024', b: '#3a2010', tid: 7, hryf: 0.01, gljai: 0.7 }), fitukirtill: useVef({ a: '#ecc254', b: '#a87426', tid: 4, hryf: 0.03, gljai: 0.6 }), haraed_a: useVef({ a: '#dc3038', b: '#9a141c', tid: 3, hryf: 0.01, gljai: 0.7 }), haraed_b: useVef({ a: '#b83058', b: '#741838', tid: 3, hryf: 0.01, gljai: 0.7 }), slagaed: useVef({ a: '#d02c34', b: '#8a141c', tid: 3, hryf: 0.01, gljai: 0.7 }), blaaed: useVef({ a: '#5a68b0', b: '#343e78', tid: 3, hryf: 0.01, gljai: 0.7 }), fita: useVef({ a: '#e2b85c', b: '#a87c34', tid: 3, hryf: 0.05 }), taug: useVef({ a: '#f0dc9a', b: '#b09048', tid: 5, hryf: 0.01 }), mast: useVef({ a: '#9a5ab0', b: '#542a6c', tid: 6, hryf: 0.09, gljai: 0.4 }), mitill: useVef({ a: '#e4e8d8', b: '#a0a890', tid: 8, hryf: 0.03, gljai: 0.7 }), hv: useVef({ a: '#f4ecd0', b: '#b8a86a', tid: 5, hryf: 0.05 }), ef: useVef({ a: '#a88ae0', b: '#5c3ea0', tid: 5, hryf: 0.05 }) }
  const M = useMemo(() => ({ hvita: new THREE.MeshPhysicalMaterial({ color: '#e6dcd6', roughness: 0.35, clearcoat: 0.6, envMapIntensity: 0.3 }), bola: new THREE.MeshPhysicalMaterial({ color: '#c0302c', roughness: 0.4, clearcoat: 0.5 }), kupa: new THREE.SphereGeometry(1.36, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), kula: new THREE.SphereGeometry(1, 24, 16) }), []), w = useMemo(() => [new THREE.Color('#e6dcd6'), new THREE.Color('#dc9a94'), new THREE.Color('#bc6c62'), new THREE.Color('#c8262c')], [])
  /** Demodex: aflangur mítill með átta stutta fætur framan til. */
  const mitill = useMemo(() => mergeGeometries([new THREE.CapsuleGeometry(0.075, 0.5, 8, 18).scale(1, 1, 0.9), new THREE.SphereGeometry(0.095, 18, 14).scale(1, 1.6, 0.9).translate(0, -0.24, 0), ...Array.from({ length: 8 }, (_, i) => new THREE.CapsuleGeometry(0.022, 0.06, 4, 8).rotateZ(i % 2 ? 1.2 : -1.2).translate((i % 2 ? 1 : -1) * 0.11, -0.12 - 0.075 * (i >> 1), 0.03))]), [])
  const G = useMemo(() => { const k = (n: string, q: THREE.BufferGeometry) => ({ n, g: q.clone(), p: (q.attributes.position.array as Float32Array).slice(), v: (q.attributes.normal.array as Float32Array) }); return { log: LOG.map((n) => k(n, h[n])), aedar: AEDAR.map((n) => k(n, h[n])), nef: k('hud', g.hud) } }, [h, g])
  /** Staðir fyrir bólur á andlitinu, teknir af yfirborði líkansins. */
  const bolur = useMemo(() => { const p = g.hud.attributes.position, l: P3[] = []; for (let i = 0; i < 6000 && l.length < 34; i++) { const j = Math.floor(slembi(i, 1) * p.count), x = p.getX(j), y = p.getY(j), z = p.getZ(j), kinn = Math.hypot(Math.abs(x) - 4, y + 2.9) < 2.1, haka = Math.hypot(x, y + 8.6) < 1.7, enni = Math.hypot(x * 0.7, y - 5) < 1.7, nef = Math.abs(x) < 1.3 && y > -2.8 && y < 0.6; if (z > 7 && (kinn || haka || enni || nef) && !l.some((q) => Math.hypot(q[0] - x, q[1] - y, q[2] - z) < 0.65)) l.push([x, y, z]) } return l }, [g])
  const bunga = (x: number, z: number) => 0.42 * BO.current * Math.exp(-((x - BX) ** 2 + (z - BZ) ** 2) / 0.8)
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const t = T.current, r = Math.min(1.1, RO.current + KV.current * Math.max(0, Math.sin(t * 0.9)) ** 1.5 * 0.85); ny.current = r; u.kR.value = Math.min(1, r); u.kA.value = AE.current
    M.hvita.color.copy(w[0]).lerp(w[1], 0.6 * Math.min(1, r)); e.nabbalag.color.copy(w[2]).lerp(w[3], 0.6 * Math.min(1, r)); e.thyrnalag.color.set('#d08a78').lerp(w[3], 0.35 * Math.min(1, r))
    const b = Math.max(0, 1 - Math.abs((t % 4.6) - 0.15) / 0.13); lok.current.forEach((m, i) => { if (m) m.rotation.x = i % 2 ? 3.54 - 0.12 * b : -0.3 + 0.83 * b }); if (hofud.current) hofud.current.rotation.y = 0.28 + 0.16 * Math.sin(t * 0.4)
    if (Math.abs(r - sidA.current) + Math.abs(AE.current - sidN.current) > 0.004) { sidA.current = r; sidN.current = AE.current; G.aedar.forEach(({ g: q, p, v }, i) => { const o = q.attributes.position.array as Float32Array, d = i < 2 ? 0.05 * r + 0.045 * AE.current : 0.02 * r; for (let j = 0; j < o.length; j += 3) { const f = d * (0.75 + 0.5 * Math.sin(p[j] * 9) * AE.current); o[j] = p[j] + v[j] * f; o[j + 1] = p[j + 1] + v[j + 1] * f; o[j + 2] = p[j + 2] + v[j + 2] * f } q.attributes.position.needsUpdate = true }) }
    const l = BO.current * 5 + PH.current * 11; if (Math.abs(l - sidB.current) < 0.004) return; sidB.current = l
    /* Bólan lyftir lögunum og í þykknun stækka kirtlarnir og yfirborðið verður ójafnt. */
    G.log.forEach(({ n, g: q, p }) => { const o = q.attributes.position.array as Float32Array, k = n === 'fitukirtill' ? 1 + 0.55 * PH.current : 1; for (let j = 0; j < o.length; j += 3) { const x = p[j], y = p[j + 1], z = p[j + 2], f = mjuk(-2.6, 0, y); o[j] = -1 + (x + 1) * k; o[j + 1] = (k > 1 ? -1.5 + (y + 1.5) * k : y) + f * (bunga(x, z) + PH.current * (0.2 + 0.13 * Math.sin(x * 2.3) * Math.cos(z * 2.1))); o[j + 2] = z * k } q.attributes.position.needsUpdate = true; q.computeVertexNormals() })
    const { g: q, p, v } = G.nef, o = q.attributes.position.array as Float32Array; for (let j = 0; j < o.length; j += 3) { const x = p[j], y = p[j + 1], z = p[j + 2], f = z < 8.5 ? 0 : PH.current * Math.exp(-((x / 2) ** 2) - ((y + 1.9) / 1.5) ** 2) * (0.75 + 0.35 * Math.sin(x * 3.1 + 1) * Math.sin(y * 3.4)); o[j] = x + v[j] * f; o[j + 1] = y + v[j + 1] * f; o[j + 2] = z + v[j + 2] * f } q.attributes.position.needsUpdate = true; q.computeVertexNormals()
  })
  const skaf = (y: number) => -1.24 - 0.2 * Math.min(0, y) * -1
  return <group position={sima ? [0, 1, 0] : [0.75, 0.2, 0]}>
    <group position={sima ? [-1.05, 0.15, 0] : [-1.65, 0.1, 0]} scale={sima ? 0.105 : 0.205}><group ref={hofud} rotation={[0.03, 0.28, 0]}>
      <mesh geometry={G.nef.g} material={hud} frustumCulled={false} raycast={() => null} /><mesh geometry={g.eyru} material={augnlok} raycast={() => null} />
      {AUGU.map((p, i) => <group key={i} position={p}>
        <mesh material={M.hvita} raycast={() => null}><sphereGeometry args={[1.22, 40, 32]} /></mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><sphereGeometry args={[1.235, 40, 12, 0, Math.PI * 2, 0, 0.5]} /><meshPhysicalMaterial color="#4a7a5a" roughness={0.25} clearcoat={1} envMapIntensity={0.3} /></mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><sphereGeometry args={[1.25, 40, 12, 0, Math.PI * 2, 0, 0.25]} /><meshPhysicalMaterial color="#0a060a" roughness={0.25} clearcoat={1} envMapIntensity={0.3} /></mesh>
        {[0, 1].map((j) => <mesh key={j} ref={(m) => { lok.current[i * 2 + j] = m }} geometry={M.kupa} material={augnlok} raycast={() => null} />)}
      </group>)}
      <Eintok n={bolur.length} geo={M.kula} efni={M.bola} f={(i, o) => { const k = mjuk(slembi(i, 2) * 0.7, slembi(i, 2) * 0.7 + 0.3, BO.current); if (k < 0.03) return false; const p = bolur[i]; o.position.set(p[0], p[1], p[2]); o.scale.set(1, 1, 0.75).multiplyScalar((0.17 + 0.13 * slembi(i, 3)) * k) }} />
      <Eintok n={bolur.length} geo={M.kula} efni={e.hv} f={(i, o) => { const k = mjuk(0.75, 1, BO.current); if (i % 3 || k < 0.03) return false; const p = bolur[i]; o.position.set(p[0], p[1], p[2] + 0.17); o.scale.setScalar(0.1 * k) }} />
    </group></group>
    <Merki position={sima ? [-1.05, -1.6, 0.4] : [-1.65, -2.85, 0.4]} texti={a.nd} flokkur={stig || s ? 'fremst' : ''} />
    {/* Húðsneið úr kinn */}
    <group position={sima ? [1.2, 1.05, 0] : [2.32, 1.2, 0]} rotation={[0.2, -0.22, 0]} scale={sima ? 0.34 : 0.58}>
      {G.log.map(({ n, g: q }) => <mesh key={n} geometry={q} material={e[n as (typeof LOG)[number]]} frustumCulled={false} raycast={() => null} />)}
      <mesh geometry={h.fita} material={e.fita} raycast={() => null} /><mesh geometry={h.harleggur} material={e.harrot} raycast={() => null} /><mesh geometry={h.taugar} material={e.taug} raycast={() => null} />
      {G.aedar.map(({ n, g: q }) => <mesh key={n} geometry={q} material={e[n as (typeof AEDAR)[number]]} frustumCulled={false} raycast={() => null} />)}
      {/* Mítlar í hársekknum. Þeir snúa höfðinu niður. */}
      <Eintok n={6} geo={mitill} efni={e.mitill} f={(i, o, t) => { const k = mjuk(i / 6, i / 6 + 0.12, MI.current); if (k < 0.03) return false; const y = -0.28 - 0.42 * i + 0.05 * Math.sin(t * 0.6 + i); o.position.set(skaf(y) + (i % 2 ? 0.13 : -0.13), y + bunga(BX, BZ) * mjuk(-2.6, 0, y), 0.24); o.rotation.set(0.1 * Math.sin(t * 1.3 + i), 0.3 * Math.sin(t * 0.7 + i), -0.2 + 0.12 * Math.sin(t * 1.7 + i)); o.scale.setScalar(k) }} />
      {/* Taugapeptíð frá taugaendum og mastfrumur við æðarnar */}
      <Agnir n={110} litur="#ffd23a" ljos={0.35} r={0.048} f={(i, t, o) => { if (slembi(i, 4) > TA.current * (0.55 + 0.45 * Math.min(1, ny.current * 2))) return false; const v = (slembi(i, 5) + t * 0.16) % 1, x = -3.1 + 6.3 * slembi(i, 6); o.position.set(x + 0.3 * v * Math.sin(i), lerp(-0.72, -1.62, v) + 0.08 * Math.sin(t * 2 + i), 0.3); o.scale.setScalar(Math.min(1, v * 7, (1 - v) * 5)) }} />
      <Eintok n={7} geo={M.kula} efni={e.mast} f={(i, o, t) => { const k = i < 3 ? 1 : mjuk(0.2 + i * 0.08, 0.4 + i * 0.08, ny.current); if (k < 0.03) return false; o.position.set([-0.35, 1.1, 2.7, 0.4, -2.75, 1.9, 0.75][i], [-2.05, -2.2, -2.1, -2.45, -2.15, -2.6, -1.95][i], 0.16); o.rotation.set(i, i * 2, t * 0.1); o.scale.set(0.2, 0.16, 0.16).multiplyScalar(k * (1 + 0.04 * Math.sin(t * 2 + i))) }} />
      <Agnir n={60} litur="#c07ae0" ljos={0.2} r={0.035} f={(i, t, o) => { if (slembi(i, 7) > Math.min(1, ny.current) * 0.9) return false; const j = i % 7, v = (slembi(i, 8) + t * 0.2) % 1, c = slembi(i, 9) * 6.283; if (j > 2 && ny.current < 0.75) return false; o.position.set([-0.35, 1.1, 2.7, 0.4, -2.75, 1.9, 0.75][j] + Math.cos(c) * (0.2 + 0.45 * v), [-2.05, -2.2, -2.1, -2.45, -2.15, -2.6, -1.95][j] + Math.sin(c) * (0.18 + 0.4 * v), 0.3); o.scale.setScalar(1 - v) }} />
      {/* Hvít blóðkorn safnast við hársekkinn */}
      {(['neutrofill', 'eitilfruma'] as const).map((n, m) => <Eintok key={n} n={22} geo={bf[n]} efni={m ? e.ef : e.hv} f={(i, o, t) => { const q = i + m * 22, k = mjuk(slembi(q, 10) * 0.75, slembi(q, 10) * 0.75 + 0.25, BO.current); if (k < 0.03) return false; const y = -0.35 - 1.5 * slembi(q, 11), hl = q % 2 ? 1 : -1, x = skaf(y) + hl * (0.42 + 0.55 * slembi(q, 12)); o.position.set(lerp(x * 0.6, x, k) + 0.03 * Math.sin(t + i), lerp(-1.75, y, k) + bunga(x, 0) * 0.6, 0.18 + 0.08 * slembi(q, 13)); o.rotation.set(i, t * 0.2 + i, 0); o.scale.setScalar(0.12 * k) }} />)}
      <Merki position={a.ph ? [-0.7, -1.4, 0.5] : a.bo > 0.9 ? [BX + 0.1, 0.5, 0.4] : [1.4, -1.55, 0.35]} hlid={sima ? 0 : a.bo > 0.9 || a.ph ? 60 : 50} texti={a.merki} flokkur={`${sima ? '' : 'lina '}${stig || s ? 'fremst' : ''}`} />
      {!sima && <Merki position={[-1.45, -0.75, 0.4]} hlid={-60} texti="Mítlar" flokkur="lina daufur" />}{!sima && a.ta > 0.5 && <Merki position={[2.7, -2.1, 0.4]} hlid={-46} texti="Mastfruma" flokkur="lina daufur" />}
    </group>
  </group>
}
