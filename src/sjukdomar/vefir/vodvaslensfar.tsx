import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok, efni } from '../../stodkerfi/sameiginlegt/Eintok'
import { bordi, kula, saman, stong, V } from '../../stodkerfi/sameiginlegt/form'
import { Agnir } from '../../svid/Agnir'
import { glerefni, mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { IRIS, Lok } from './sameiginlegt/auga'
import { useBodefni } from './sameiginlegt/bodefni'

/** v: hlutur viðtaka sem virkar. m: mótefni. */
const STIG = [
  { v: 1, m: 0, merki: 'Sterkt boð' },
  { v: 0.58, m: 0.35, merki: 'Mótefni á viðtökum' },
  { v: 0.4, m: 0.8, merki: 'Boðin bregðast' },
  { v: 0.28, m: 1, merki: 'Boðið er of veikt' },
  { v: 0.72, m: 0.25, merki: 'Boðið nær í gegn' },
]
/** Fimm boð í lotu og svo hvíld. Minna losnar af asetýlkólíni í hverju boði þegar þau koma þétt. */
const LOTA = 11, BIL = 1.35, LOSUN = [1, 0.86, 0.74, 0.65, 0.58], ORYGGI = 3
const XC = -1.35, YH = -0.35, FELL = [-2.6, -2.1, -1.6, -1.1, -0.6, -0.1], VID: [number, number][] = []; for (let i = 0; i < 5; i++) for (const s of [0, 1, 2]) VID.push([(FELL[i] + FELL[i + 1]) / 2, 0.35 - s * 0.5])
const FERILL = (): [number, number][] => { const L: [number, number][] = [[-8, YH], [-5, YH], [-3.75, YH - 0.02], [-3.2, YH - 0.3], [-2.87, YH - 0.55]]; for (const x of FELL) L.push([x - 0.13, YH - 0.62], [x - 0.07, YH - 0.95], [x - 0.05, YH - 1.25], [x + 0.05, YH - 1.25], [x + 0.07, YH - 0.95], [x + 0.13, YH - 0.62]); L.push([0.17, YH - 0.55], [0.5, YH - 0.3], [1.05, YH - 0.02], [2.5, YH], [5, YH], [8, YH]); return L }
const AUGA: P3 = [3.6, 1.95, 0], VODVI = -2.75, NBL = 20
/** Taugamót við vöðva. Boðið þarf að ná þröskuldi til að vöðvinn svari og augnlokið haldist uppi. */
export function Taugamot({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 2 : stig], sima = useThree((q) => q.size.width < q.size.height), VI = useMjukt(a.v, 0.7), MO = useMjukt(a.m, 0.7), T = useRef(0), lok = useRef<THREE.Group>(null), L = useRef(1), sv = useRef(0), bod = useRef<THREE.Mesh>(null), bylgja = useRef<{ t: number; ok: boolean; n: number }>({ t: 9, ok: true, n: -1 })
  const form = useMemo(() => { const y = saman([stong(V(0, 0, 0), V(0, 0.26, 0), 0.036, 8), stong(V(0, 0.26, 0), V(-0.15, 0.46, 0), 0.036, 8), stong(V(0, 0.26, 0), V(0.15, 0.46, 0), 0.036, 8), kula([-0.15, 0.46, 0], 0.055), kula([0.15, 0.46, 0], 0.055)]); y.rotateZ(Math.PI); y.translate(0, 0.55, 0); return { himna: bordi(FERILL(), 0.13, -1.5, 0.75, 14).g, hn: new THREE.LatheGeometry(new THREE.SplineCurve([[0, 0], [0.9, 0], [1.35, 0.1], [1.6, 0.42], [1.62, 0.85], [1.4, 1.35], [1, 1.75], [0.6, 2.1], [0.42, 2.6], [0.36, 5]].map(([x, h]) => new THREE.Vector2(x, h))).getPoints(70), 72), vt: saman([-1, 1].map((q) => new THREE.CapsuleGeometry(0.08, 0.27, 8, 14).rotateZ(q * -0.16).translate(q * 0.088, 0, 0))), y } }, [])
  const { e: himna, u: hu } = useBodefni({ a: '#c06a88', b: '#7a3450', tid: 3, hryf: 0.02, gljai: 0.5, tvihlida: true }, 'endaplata', /* glsl */ `float d=abs(vO.x+1.35);totalEmissiveRadiance+=vec3(1.,.42,.16)*kE*exp(-d*d*.55)*.9+vec3(1.,.55,.16)*smoothstep(kB+.2,kB-.3,d)*smoothstep(kB-2.4,kB-.4,d)*1.3;`, { kE: 0, kB: -9 })
  const { e: vodvi, u: vu } = useBodefni({ a: '#d0606a', b: '#8a2a38', tid: 2, hryf: 0.012, gljai: 0.35 }, 'randir', /* glsl */ `float l=mix(.62,.46,kS),x=fract(vO.y/l);float z=smoothstep(.06,.02,abs(x-.5)),h=smoothstep(.3,.36,abs(x-.5));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.9,.62,.6),h*.7);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.04,.14),z*.8);totalEmissiveRadiance+=vec3(.7,.2,.1)*kS*.18;`, { kS: 0 })
  const { e: hvita } = useBodefni({ a: '#f4efe6', b: '#dcc8bc', tid: 3, hryf: 0.004, gljai: 1 }, 'augnhvita', IRIS, { kR: 0 }), hud = useVef({ a: '#c98a6c', b: '#96583f', tid: 6, hryf: 0.03, gljai: 0.3, tvihlida: true }), lyftir = useVef({ a: '#c0504a', b: '#7a2428', tid: 6, hryf: 0.04, gljai: 0.5 })
  const gler = useMemo(() => glerefni('#a89bff', 1.1), []), mV = useMemo(() => efni('#4f8fe8', { emissiveIntensity: 0.25 }), []), mM = useMemo(() => efni('#8ff0c0', { emissiveIntensity: 0.35 }), []), vr = useRef<THREE.Group>(null)
  const bl = useMemo(() => Array.from({ length: NBL }, (_, i) => ({ x: i < 6 ? -1.05 + i * 0.42 : (slembi(i) - 0.5) * 2, y: i < 6 ? 0.2 : 0.5 + slembi(i, 1) * 1, z: i < 6 ? 0.2 + (i % 2) * 0.3 : (slembi(i, 2) - 0.5) * 1.4 })), [])
  /** Hvenær viðtaki í er virkur. Sá sem er óvirkur er annaðhvort horfinn eða með mótefni á sér. */
  const virkur = (i: number) => slembi(i, 30) < VI.current
  /** Staða boðsins sem er í gangi: númer þess og tími frá því það lagði af stað. */
  const nuna = () => { const t = T.current % LOTA, n = Math.floor(t / BIL); return n < LOSUN.length ? { n, t: t - n * BIL } : { n: -1, t: 9 } }
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05); T.current += d; const { n, t } = nuna(), styrkur = n < 0 ? 0 : VI.current * LOSUN[n] * ORYGGI, ok = styrkur >= 1, epp = mjuk(0.42, 0.6, t) * (1 - mjuk(0.8, 1.15, t)) * Math.min(1.4, styrkur)
    if (n >= 0 && t > 0.6 && bylgja.current.n !== n) bylgja.current = { t: 0, ok, n }; if (n < 0) bylgja.current.n = -1; bylgja.current.t += d
    const b = bylgja.current; hu.kE.value = epp; hu.kB.value = b.ok && b.t < 1.2 ? b.t * 7 : -9
    const mark = b.ok && b.t < BIL + 0.05 && n >= 0 ? 1 : 0; sv.current += (mark - sv.current) * Math.min(1, d * (mark ? 9 : 2.6)); vu.kS.value = sv.current; vr.current?.scale.set(1 + 0.14 * sv.current, 1, 1 + 0.14 * sv.current)
    // Lokið sígur þegar vöðvinn hættir að svara og lyftist aftur eftir hvíld.
    const opid = n < 0 ? Math.min(1, VI.current * 1.7) : ok ? Math.min(1, 0.35 + VI.current * 1.2) : Math.max(0.12, VI.current * 0.5); L.current += (opid - L.current) * Math.min(1, d * (opid < L.current ? 0.75 : 0.9)); if (lok.current) lok.current.rotation.z = 0.66 * L.current - 0.02
    if (bod.current) { const u = t / 0.42; bod.current.visible = u < 1; bod.current.position.y = YH - 0.42 + lerp(5, 1.4, Math.min(1, u)) }
  })
  const YB = YH - 0.42
  return <group position={sima ? [0.1, 0.95, 0] : [0.7, 0.3, 0]} scale={sima ? 0.47 : 0.92}>
    <mesh geometry={form.himna} material={himna} raycast={() => null} /><mesh geometry={form.hn} material={gler} position={[XC, YB, -0.1]} renderOrder={6} raycast={() => null} />
    <mesh ref={bod} position={[XC, 9, 0]} raycast={() => null}><sphereGeometry args={[0.28, 24, 18]} /><meshBasicMaterial color={[2.6, 1.3, 0.35]} toneMapped={false} transparent opacity={0.85} /></mesh>
    {/* Blöðrur með asetýlkólíni og efnið á leið yfir bilið */}
    <Agnir n={NBL} litur="#cfc2ff" r={0.17} ljos={0.12} gegn={0.45} f={(i, t, o) => { const b = bl[i], u = i < 6 ? mjuk(0.38, 0.62, nuna().t) * (1 - mjuk(0.95, 1.25, nuna().t)) : 0; o.position.set(XC + b.x + 0.03 * Math.sin(t + i * 2), YB + b.y + 0.03 * Math.cos(t * 0.9 + i), b.z); o.scale.set(1 + 0.4 * u, 1 - u, 1 + 0.4 * u) }} />
    <Agnir n={NBL * 5} litur="#ff8ab8" r={0.042} ljos={0.75} f={(i, t, o) => { const k = i % NBL, b = bl[k], w = Math.floor(i / NBL) * 1.257; if (k < 6 && nuna().t > 0.45 && nuna().t < 1.15) return false; o.position.set(XC + b.x + 0.03 * Math.sin(t + k * 2) + Math.cos(w) * 0.085, YB + b.y + Math.sin(w) * 0.085, b.z + 0.03) }} />
    <Agnir n={130} litur="#ff8ab8" r={0.052} ljos={0.95} f={(i, t, o) => { const { n, t: q } = nuna(); if (n < 0 || slembi(i, 3) > LOSUN[n] || q < 0.45 || q > 1.2) return false; const u = mjuk(0.45, 0.75, q), v = VID[i % VID.length], bind = i < 60 && virkur(i % VID.length); o.position.set(lerp(XC + bl[i % 6].x, bind ? v[0] + (i % 2 ? 0.08 : -0.08) : XC + (slembi(i, 4) - 0.5) * 2.9, u) + 0.03 * Math.sin(t * 3 + i), lerp(YB, bind ? YH - 0.4 : YH - 0.42 + 0.05 * Math.sin(t * 2 + i * 3), u), bind ? v[1] + 0.1 : (slembi(i, 5) - 0.4) * 1.4); o.scale.setScalar(1 - mjuk(0.95, 1.2, q)) }} />
    {/* Viðtakarnir. Sumir eru horfnir og á öðrum situr mótefni. */}
    <Eintok n={VID.length} geo={form.vt} efni={mV} f={(i, o) => { const v = virkur(i), farinn = !v && slembi(i, 31) < 0.45 * MO.current; if (farinn) return false; const q = nuna().t, op = v ? mjuk(0.6, 0.72, q) * (1 - mjuk(0.9, 1.15, q)) : 0; o.position.set(VID[i][0], YH - 0.62, VID[i][1]); o.scale.set(1 + 0.4 * op, 1, 1) }} />
    <Eintok n={VID.length} geo={form.y} efni={mM} f={(i, o, t) => { if (virkur(i) || slembi(i, 31) < 0.45 * MO.current || MO.current < 0.05) return false; o.position.set(VID[i][0], YH - 0.42 + 0.02 * Math.sin(t * 2 + i), VID[i][1] + 0.05); o.rotation.y = i }} />
    <Eintok n={16} geo={form.y} efni={mM} f={(i, o, t) => { if (slembi(i, 32) > MO.current) return false; const u = (slembi(i, 33) + t * 0.05) % 1; o.position.set(lerp(3.2, 0.3, u) + 0.2 * Math.sin(t + i), YH + 0.55 + 0.75 * slembi(i, 34) * (1 - 0.6 * u) + 0.08 * Math.sin(t * 1.3 + i), 0.3 + 0.5 * slembi(i, 35)); o.rotation.set(0.3 * Math.sin(t + i), i, Math.sin(t * 0.6 + i)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    <Agnir n={70} litur="#ffb347" r={0.05} ljos={0.9} f={(i, t, o) => { const k = i % VID.length, q = nuna().t; if (!virkur(k) || slembi(i, 6) > mjuk(0.6, 0.72, q) * (1 - mjuk(0.9, 1.15, q))) return false; const u = (slembi(i, 7) + t * 0.9) % 1; o.position.set(VID[k][0] + (slembi(i, 8) - 0.5) * 0.3 * u, YH - 0.3 - u * 1.1, VID[k][1] + 0.12); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 4)) }} />
    {/* Vöðvaþráðurinn undir himnunni */}
    <group position={[0, VODVI, -0.45]} rotation={[0, 0, Math.PI / 2]}><group ref={vr}><mesh material={vodvi} raycast={() => null}><cylinderGeometry args={[0.78, 0.78, 15, 56, 90]} /></mesh></group></group>
    {/* Auga frá hlið og vöðvinn sem lyftir lokinu */}
    <group position={AUGA} rotation={[0.05, -0.95, 0]} scale={1.15}>
      <mesh material={hvita} scale={0.72} raycast={() => null}><sphereGeometry args={[1, 64, 48]} /></mesh><mesh position={[0.3, 0, 0]} raycast={() => null}><sphereGeometry args={[0.47, 40, 28]} /><meshPhysicalMaterial color="#ffffff" transparent opacity={0.14} roughness={0.02} clearcoat={1} depthWrite={false} /></mesh>
      <group ref={lok}><mesh material={hud} scale={0.81} raycast={() => null}><Lok nedra={false} /></mesh></group><group rotation={[0, 0, -0.62]}><mesh material={hud} rotation={[0, Math.PI, 0]} scale={0.8} raycast={() => null}><Lok nedra /></mesh></group>
      <mesh material={lyftir} position={[-0.75, 0.82, 0]} rotation={[0, 0, 1.25]} raycast={() => null}><capsuleGeometry args={[0.12, 1.3, 10, 20]} /></mesh>
    </group>
    <Merki position={[AUGA[0] + 0.1, AUGA[1] - 1.3, 0.6]} texti={a.v < 0.5 ? 'Augnlokið sígur' : 'Augnlokið helst uppi'} flokkur={a.v < 0.5 ? 'fremst' : 'daufur'} />
    <Merki position={[XC - 1.35, YB + 1.1, 0.3]} hlid={sima ? 0 : -40} texti={a.merki} flokkur={sima ? (stig || s ? 'fremst' : '') : stig || s ? 'lina fremst' : 'lina'} />{!sima && <Merki position={[XC + 0.42, YB + 3.2, 0]} hlid={40} texti="Hreyfitaug" flokkur="lina daufur" />}
    <Merki position={[1.05, YH - 0.75, 0.8]} hlid={sima ? 0 : 50} texti="Viðtakar" flokkur={sima ? 'daufur' : 'lina daufur'} /><Merki position={[3.6, VODVI, 0.5]} texti="Vöðvi" flokkur="daufur" />
  </group>
}
