import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { FYRRI, SEINNI, Skel } from '../../lyfin/vefir/sameiginlegt/taugaendi'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { useSima } from '../Litningar'
import { Mott, Rammi, Rit, S } from '../Rammi'

const GONG = '#4ab08a', CA = '#e8e0a0', ACH = '#e08a4a', MOT = '#e06a8a', KGONG = '#c8a0e0', LYF = '#d04a3c'
/** Mótefni sem vísar niður: armarnir grípa í það sem er undir. */
const YGR = mergeGeometries([new THREE.CapsuleGeometry(0.055, 0.26, 6, 12).translate(0, 0.17, 0), new THREE.CapsuleGeometry(0.05, 0.22, 6, 12).rotateZ(-0.62).translate(-0.1, -0.1, 0), new THREE.CapsuleGeometry(0.05, 0.22, 6, 12).rotateZ(0.62).translate(0.1, -0.1, 0)])!

/** Taugaendi og vöðvi. gong: hve mörg kalsíumgöng virka, los: hve margar blöðrur tæmast, mot: mótefni, lyf: kalíumgöng lokuð. */
const GX = Array.from({ length: 8 }, (_, i) => -1.54 + i * 0.44), VX = [-1.6, -0.95, -0.3, 0.35, 1, 1.65], KX = [-2.02, 2.02]
interface Endi { gong: number; ca: number; los: number; mot: number; lyf?: number; merki: string; lykill: number; kalium?: boolean }
function Endir({ gong, ca, los, mot, lyf = 0, merki, lykill, kalium }: Endi) {
  const g = useMjukt(gong, 1), c = useMjukt(ca, 1), l = useMjukt(los, 1), m = useMjukt(mot, 0.9), ly = useMjukt(lyf, 1.2), fas = useRef(0), glod = useRef<(THREE.MeshPhysicalMaterial | null)[]>([])
  useFrame((_, dt) => { fas.current += Math.min(dt, 0.05) * 0.55; glod.current.forEach((e, i) => { if (e) e.emissiveIntensity = 0.04 + 0.45 * l.current * (0.6 + 0.4 * Math.sin(fas.current * 9 + i * 1.7)) }) })
  const opid = (i: number) => S(g.current * 8 - ((i * 5) % 8), 0, 1)
  return <Rammi y={0.1} snu={[0.08, 0, 0]}><group scale={0.98}>
    <Skel pk={FYRRI} a="#6a7ab8" b="#45558e" /><Skel pk={SEINNI} a="#b06068" b="#7e3a44" />
    {/* Kalsíumgöngin í himnunni */}
    {[-1, 1].map((h) => <Agnir key={h} n={8} litur={GONG} ljos={0.14} f={(i, _t, o) => { const k = opid(i); if (k < 0.03) return false; o.position.set(GX[i] + h * 0.085 * (0.6 + 0.4 * k), 0.36, 0.95); o.scale.setScalar(k) }}><capsuleGeometry args={[0.065, 0.24, 8, 14]} /></Agnir>)}
    <Agnir n={72} litur={CA} ljos={0.3} r={0.055} f={(i, _t, o) => { const e = i % 8; if (opid(e) < 0.5 || slembi(i, 11) > c.current) return false; const u = (slembi(i, 12) + fas.current * 0.6) % 1; o.position.set(GX[e] + (slembi(i, 13) - 0.5) * 0.7 * Math.abs(u - 0.3), -0.25 + u * 1.7, 0.95 - 0.3 * u); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 4)) }} />
    {/* Blöðrur: sumar bíða, hinar tæmast */}
    <Agnir n={16} litur="#a8a0d0" ljos={0.05} gegn={0.5} r={0.25} f={(i, t, o) => { const e = slembi(i, 14) < l.current, u = e ? (slembi(i, 15) + fas.current * 0.35) % 1 : 0.2, x = (slembi(i, 16) - 0.5) * 3; o.position.set(x, 1.6 - S(u, 0.4, 1) * 1.15 - 0.35 * slembi(i, 17) + 0.02 * Math.sin(t + i), 0.1 + 0.4 * slembi(i, 18)); o.scale.setScalar(e ? Math.min(1, u * 5, (1 - u) * 9) : 1) }} />
    <Agnir n={90} litur={ACH} ljos={0.22} r={0.075} f={(i, t, o) => { if (slembi(i, 19) > l.current) return false; const u = (slembi(i, 20) + fas.current * 0.4) % 1; o.position.set((slembi(i, 21) - 0.5) * 3.8 + 0.1 * Math.sin(t + i), 0.12 - u * 0.62, 0.25 + slembi(i, 22) * 1.1); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 5)) }} />
    {/* Mótefni á göngunum */}
    <Agnir n={8} litur={MOT} ljos={0.16} f={(i, t, o) => { const k = S(m.current, i * 0.08, i * 0.08 + 0.35); if (k < 0.03) return false; const fast = i % 2; o.position.set(GX[i], -0.02 - (1 - k) * 1.2 + (fast ? 0 : 0.03 * Math.sin(t * 2 + i)), 1.05 + (1 - k) * 0.8); o.rotation.z = Math.PI + 0.12 * Math.sin(t * 1.4 + i); o.scale.setScalar(k * 0.95) }}><primitive object={YGR} attach="geometry" /></Agnir>
    {/* Kalíumgöng til hliðar sem lyfið lokar */}
    {kalium && KX.map((x, i) => <group key={x} position={[x, 1.05, 0.75]} rotation={[0, 0, i ? -0.25 : 0.25]}><mesh rotation={[0, 0, Math.PI / 2]} raycast={() => null}><cylinderGeometry args={[0.2, 0.2, 0.46, 28, 1, true]} /><Mott c={KGONG} /></mesh></group>)}
    {kalium && <Agnir n={2} litur={LYF} ljos={0.12} f={(i, t, o) => { if (ly.current < 0.03) return false; const h = i ? 1 : -1; o.position.set(KX[i] + h * (0.34 + (1 - ly.current)), 1.05, 0.8); o.rotation.y = t * 0.3; o.scale.setScalar(ly.current) }}><icosahedronGeometry args={[0.2, 1]} /></Agnir>}
    {VX.map((x, i) => <group key={x} position={[x, -0.82, 0.85 - 0.12 * Math.abs(x)]}><mesh raycast={() => null}><capsuleGeometry args={[0.12, 0.36, 10, 18]} /><meshPhysicalMaterial ref={(e) => { glod.current[i] = e }} color="#5aa0c0" emissive={ACH} emissiveIntensity={0.1} roughness={0.55} envMapIntensity={0.3} /></mesh></group>)}
  </group>
    <Merki position={[-1.7, 2.6, 0.5]} texti="Taugaendi" flokkur="daufur" /><Merki position={[2.4, -1.85, 0.6]} texti="Vöðvi" flokkur="daufur" />
    <Merki key={lykill} position={[0, -2.75, 1]} texti={merki} flokkur="fremst" />
  </Rammi>
}
export const Endinn = ({ v }: Senueigindi) => <Endir gong={v ? 0.35 : 1} ca={1} los={v ? 0.18 : 1} mot={v ? 1 : 0} lykill={v} merki={v ? 'Fá göng og veikt boð' : 'Sterkt boð til vöðvans'} />
export const Medferdin = ({ v }: Senueigindi) => <Endir kalium gong={[0.38, 0.75, 0.75][v]} ca={1} los={[0.65, 0.75, 0.75][v]} mot={[1, 0.3, 0.3][v]} lyf={v ? 0 : 1} lykill={v} merki={['Boðið varir lengur', 'Minna kveikir á mótefnum', 'Færri mótefni ná til taugarinnar'][v]} />

/** Æxlisfruma og taugaendi með sams konar göng. Mótefnin fara fyrst á æxlið og svo á taugina. */
const AX = Array.from({ length: 11 }, (_, i) => { const w = -1.5 + i * 0.3; return [-1.95 + Math.cos(w + Math.PI / 2) * 0.98, 0.1 + Math.sin(w + Math.PI / 2) * 0.98, w] as const }), TX = Array.from({ length: 6 }, (_, i) => [0.95 + i * 0.4, -0.12, Math.PI] as const)
export function Orsokin({ v }: Senueigindi) {
  const g = useNet('sjuk'), t0 = useTimi(v), illt = useVef({ a: '#9a5fb0', b: '#4e2a66', tid: 2.4, hryf: 0.03, gljai: 0.3 }), taug = useMemo(() => new THREE.LatheGeometry(new THREE.CatmullRomCurve3([[0.001, 0], [0.8, 0.03], [1.25, 0.2], [1.3, 0.65], [0.85, 1.15], [0.35, 1.7], [0.26, 3]].map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal').getPoints(60).map((p) => new THREE.Vector2(Math.max(0.001, p.x), p.y)), 56), []), r = useRef<THREE.Mesh>(null)
  const stk = useMemo(() => { g.krabbi0.computeBoundingSphere(); return 1.02 / (g.krabbi0.boundingSphere?.radius ?? 1) }, [g])
  useFrame(({ clock }) => { if (r.current) r.current.rotation.y = 0.3 * Math.sin(clock.elapsedTime * 0.4) })
  return <Rammi y={0.35} snu={[0.1, -0.1, 0]}>
    <group position={[-1.95, 0.1, 0]}><mesh ref={r} geometry={g.krabbi0} material={illt} scale={stk * 1.02} raycast={() => null} /></group>
    <mesh geometry={taug} position={[1.95, 0, 0]} raycast={() => null}><Mott c="#5a6ab0" /></mesh>
    {[...AX, ...TX].length > 0 && [-1, 1].map((h) => <Agnir key={h} n={17} litur={GONG} ljos={0.14} f={(i, _t, o) => { const [x, y, w] = i < 11 ? AX[i] : TX[i - 11]; o.position.set(x + Math.cos(w) * h * 0.08, y + Math.sin(w) * h * 0.08 + (i < 11 ? 0 : 0.16), i < 11 ? 0.35 : 0.6); o.rotation.z = w; o.scale.setScalar(1) }}><capsuleGeometry args={[0.06, 0.22, 8, 14]} /></Agnir>)}
    {/* Mótefni sem setjast. Þau á tauginni koma aðeins í seinni stöðunni. */}
    <Agnir n={17} litur={MOT} ljos={0.16} f={(i, t, o) => { const a = i < 11; if (!a && !v) return false; const k = a && v ? 1 : S(t0.current, 0.3 + slembi(i, 31) * 1.6, 1.7 + slembi(i, 31) * 1.6); if (k < 0.02) return false; const [x, y, w] = a ? AX[i] : TX[i - 11], nx = -Math.sin(w), ny = Math.cos(w), f = 0.42 + (1 - k) * 2.2; o.position.set(x + nx * f, y + ny * f, a ? 0.35 : 0.6); o.rotation.z = w + 0.1 * Math.sin(t * 1.5 + i); o.scale.setScalar(Math.min(1, k * 2)) }}><primitive object={YGR} attach="geometry" /></Agnir>
    <Agnir n={12} litur={MOT} ljos={0.12} f={(i, t, o) => { const u = (slembi(i, 32) + t * 0.05) % 1; o.position.set(-0.3 + slembi(i, 33) * 3.6, -1.25 - 0.6 * slembi(i, 34) + 0.15 * Math.sin(t + i), -0.3 + slembi(i, 35)); o.rotation.set(0, 0, i + t * 0.3); o.scale.setScalar(0.75 * Math.min(1, u * 8, (1 - u) * 8)) }}><primitive object={YGR} attach="geometry" /></Agnir>
    <Merki position={[-1.95, -1.35, 0.8]} texti="Æxlisfruma" flokkur="daufur" /><Merki position={[3.15, 1.75, 0]} texti="Taugaendi" flokkur="daufur" />
    <Merki key={v} position={[0, -2.7, 0]} texti={v ? 'Sömu mótefni á tauginni' : 'Mótefni gegn göngum æxlisins'} flokkur="fremst" />
  </Rammi>
}

/** Svar vöðvans við endurteknum boðum. Hæðin vex eftir átak en dofnar í vöðvaslensfári. */
export function Styrkurinn({ v }: Senueigindi) {
  const T = useTimi(v), BIL = 0.62, upphaf = useRef(0), nu = useRef(0)
  useFrame((_, dt) => { nu.current += Math.min(dt, 0.05); if (T.current < 0.06) upphaf.current = nu.current })
  const haed = (t: number) => { const s = t - upphaf.current; if (s < 0) return 0; const n = Math.floor(s / BIL), h = v === 0 ? 0.55 : v === 1 ? 0.55 + 1.9 * S(n, 1, 6) : 2.4 - 1.2 * S(n % 9, 0, 5), u = (s % BIL) / BIL; return h * (Math.exp(-(((u - 0.35) / 0.09) ** 2)) - 0.55 * Math.exp(-(((u - 0.58) / 0.09) ** 2))) }
  const fr = useMemo(() => new THREE.Color('#e8b04a'), []), til = useMemo(() => new THREE.Color(v === 2 ? '#c86a6a' : '#6ac0a0'), [v])
  return <Rammi y={0.2} snu={[0.02, -0.1, 0]}>
    <Rit b={6.8} hradi={1.7} y={haed} nu={() => nu.current} lita={(t, c) => { const s = Math.floor((t - upphaf.current) / BIL); c.copy(fr).lerp(til, v === 0 || t < upphaf.current ? 0 : v === 1 ? S(s, 1, 6) : S(s % 9, 0, 5)) }} />
    <mesh position={[0, -1.55, 0]} raycast={() => null}><boxGeometry args={[6.8, 0.04, 0.3]} /><Mott c="#6a5a88" /></mesh>
    <Merki key={v} position={[0, -2.4, 0]} texti={['Lágt svar í hvíld', 'Svarið hækkar eftir átak', 'Svarið dofnar við notkun'][v]} flokkur="fremst" />
  </Rammi>
}

/** Líkami þar sem máttleysið færist upp úr fótum eða niður frá augum. */
export function Leidirnar({ v }: Senueigindi) {
  const sima = useSima(), g = useNet('likami'), T = useTimi(v), snu = useRef<THREE.Group>(null)
  const e = useMemo(() => new THREE.ShaderMaterial({
    uniforms: { k: { value: 0 }, nidur: { value: 0 }, t: { value: 0 } },
    vertexShader: 'varying vec3 n,v,q;void main(){q=position;vec4 e=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-e.xyz);gl_Position=projectionMatrix*e;}',
    fragmentShader: `uniform float k,nidur,t;varying vec3 n,v,q;
      void main(){vec3 a=normalize(n);float f=pow(1.-max(0.,dot(a,normalize(v))),2.2),d=.25+.6*max(0.,dot(a,normalize(vec3(-.4,.7,.7))));
        float upp=1.-smoothstep(mix(-8.,4.6,k)-1.2,mix(-8.,4.6,k)+1.2,q.y),nid=smoothstep(mix(6.9,-1.,k)-.9,mix(6.9,-1.,k)+.9,q.y);
        float m=mix(upp,nid,nidur);
        vec3 c=mix(vec3(.4,.36,.56),mix(vec3(.25,.6,.85),vec3(.85,.42,.45),nidur),m*(.8+.2*sin(t*2.+q.y*1.5)));
        gl_FragColor=vec4(c*(d*.75+f*.55),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }), [])
  useFrame(({ clock }) => { const u = e.uniforms, h = T.current % 9; u.k.value = S(h, 0.6, 5.5); u.nidur.value = v; u.t.value = clock.elapsedTime; if (snu.current) snu.current.rotation.y = 0.3 * Math.sin(clock.elapsedTime * 0.4) })
  return <group position={sima ? [0.1, 1.15, 0] : [1.05, 0.15, 0]}><group ref={snu} scale={sima ? 0.145 : 0.32}><group position={[0, 0.7, 0]}><mesh geometry={g.hud} material={e} raycast={() => null} /></group></group>
    <Merki key={v} position={sima ? [0, -1.6, 0] : [2.3, v ? 1.7 : -1.2, 0]} texti={v ? 'Frá augum og niður' : 'Frá fótum og upp'} flokkur="fremst" />
  </group>
}

export const Leitin = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={[60, 91, 96][v]} lit={['#9a7ac8', '#e8b04a', '#6ac0a0'][v]} />
export const Fjoldinn = () => <Punktar n={1000} b={40} lit={1} c="#7ab8e0" merki="Um 1 af 100.000" />
