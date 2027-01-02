import { Suspense, useMemo, useRef, useState, type MutableRefObject, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Aed, Hluti, ror, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useNet, type P3 } from '../sjukdomar/Senur'
import { Agnir, Fljot } from '../svid/Agnir'
import { glerefni, Leiksvid, mjuk, slembi, Strigi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { kjarnar, saman, bladraVerk, gangurVerk } from '../utkirtlar/frumur'
import { LIT } from '../utkirtlar/hlutar'
import { Brjostid, MJO } from './Likon'
import { Maelar } from '../utkirtlar/Maelar'
import { iSneidum } from '../svid/sneidar'

type Syn = 'leidin' | 'bladran'; type Kveikja = 'ekkert' | 'sog' | 'gratur'
const OXY = '#ffb24a', VPF = '#ff6a5a', HRADI = 7
/** Staða losunarinnar. t er tími frá því boðin byrjuðu, í sekúndum líkamans. */
interface Stada { t: number; bod: number; oxy: number; tak: number }
/** Oxýtósín fer að berast eftir um 25 sekúndur og mjólkin kemur á 56. sekúndu ef ekkert hamlar. */
function Klukka({ s, k, streita, setRennur }: { s: MutableRefObject<Stada>; k: Kveikja; streita: boolean; setRennur: (b: boolean) => void }) {
  const sidast = useRef(false)
  useFrame((_, dt0) => {
    const x = s.current, dt = Math.min(dt0, 0.05) * HRADI, a = k !== 'ekkert'
    x.t = a ? x.t + dt : 0; x.bod += ((a ? 1 : 0) - x.bod) * Math.min(1, dt * 0.5)
    const mark = a && x.t > 22 ? (streita ? 0.1 : k === 'sog' ? 1 : 0.85) : a ? x.oxy : 0
    x.oxy += (mark - x.oxy) * Math.min(1, dt / 22); x.tak += (mjuk(0.52, 0.86, x.oxy) - x.tak) * Math.min(1, dt / 5)
    const r = x.tak > 0.12; if (r !== sidast.current) { sidast.current = r; setRennur(r) }
  })
  return null
}
const HEILI: P3 = [0, -40, -11.5], H0 = 7
/** Staður úr heili.glb í senunni. */
const h = (x: number, y: number, z: number): P3 => [HEILI[0] + x * H0, HEILI[1] + y * H0, HEILI[2] + z * H0]
const INN: P3[] = [[-0.15, -0.95, 6], [-0.35, -1.5, 4.6], [-0.4, -2.3, 1.4], [-0.35, -2.55, -1.7], [-0.7, -2.1, -5], [-0.5, -1.2, -10], h(0, 5.56, -0.23), h(0, 6, -0.24), h(0, 6.35, -0.2), h(0, 6.66, -0.12), h(0, 6.86, -0.04), h(0, 6.92, 0.1)]
const AED: P3[] = [h(0, 6.78, 0.16), h(-0.09, 6.62, 0.3), [-0.9, 4.6, -7.2], [-1, 2.7, -4.6], [-0.7, 2.2, -2.6], [-0.35, 2, -0.4], [-0.3, 1.4, 1.6], [-0.3, 0.5, 3]]
const MAENA: P3[] = [h(0, 6.2, -0.24), h(0, 5.9, -0.27), h(0, 5.5, -0.24), h(0, 4.9, -0.22), h(0, 4.2, -0.3)]
function Pulsandi({ s, f, children }: { s: MutableRefObject<Stada>; f: (g: THREE.Group, x: Stada, t: number) => void; children: ReactNode }) { const g = useRef<THREE.Group>(null); useFrame(({ clock }) => { if (g.current) f(g.current, s.current, clock.elapsedTime) }); return <group ref={g}>{children}</group> }
function Leidin({ s, k, rennur, streita }: { s: MutableRefObject<Stada>; k: Kveikja; rennur: boolean; streita: boolean }) {
  const g = useNet('heili'), a = k !== 'ekkert', inn = useMemo(() => ror(INN, 0.09, 200, 10), []), ae = useMemo(() => ror(AED, 0.2, 120, 14), []), ma = useMemo(() => ror(MAENA, 0.5, 60, 18), []), gler = useMemo(() => glerefni('#ffc0b0', 0.5), []), hr = useMemo(() => new THREE.TorusGeometry(0.62, 0.035, 10, 60), [])
  return <group>
    <Brjostid stig={{ gangar: 1, bledlar: 0.9, mjolk: 1, rennsli: rennur ? 1 : 0 }} />
    <group position={HEILI} scale={H0}>{(['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili'] as const).map((n) => <mesh key={n} geometry={g[n]} material={gler} raycast={() => null} renderOrder={6} />)}
      {(['midheili', 'bru', 'maenukylfa'] as const).map((n) => <Hluti key={n} geo={g[n]} gerd={{ a: '#e8c8a8', b: '#a87e60', tid: 9 }} birta={0.45} />)}
      <Hluti geo={g.undirstuka} gerd={{ a: '#7ac8c0', b: '#3a7a78', tid: 9 }} valid={a} /><Hluti geo={g.heiladingull} gerd={{ a: '#e8a05a', b: '#a0602a', tid: 9 }} valid={a && !streita} /></group>
    <Hluti geo={ma} gerd={{ a: '#e8c8a8', b: '#a87e60', tid: 2 }} birta={0.4} />
    <Aed geo={inn} litur={LIT.taug} dokk="#c89a1a" puls={a ? 1.7 : 0.05} hradi={1.6} birta={k === 'gratur' ? 0.35 : 1} />
    <Aed geo={ae} litur="#c03a3a" dokk="#7a1a1e" ljos="#ff8a7a" puls={0.4} hradi={0.6} birta={0.55} />
    <Fljot leid={AED} n={70} litur={OXY} magn={() => s.current.oxy * 1.1} r={0.15} hradi={0.16} dreif={0.1} ljos={0.8} />
    {k === 'gratur' && <Fljot leid={[h(0, 7.02, 0.95), h(0, 7.1, 0.6), h(0, 7, 0.3), h(0, 6.93, 0.14)]} n={30} litur="#9ad0ff" magn={() => 0.9} r={0.12} hradi={0.4} dreif={0.35} />}
    <Pulsandi s={s} f={(o, x, t) => { o.visible = k === 'sog'; const u = (t * 1.1) % 1; o.position.set(-0.05, -0.95, 6.35 - 0.5 * u); o.scale.setScalar(1.35 - 0.5 * u); o.rotation.x = 0; void x }}><mesh geometry={hr} raycast={() => null}><meshBasicMaterial color="#ffe07a" transparent opacity={0.8} /></mesh></Pulsandi>
    <Fljot leid={[[-0.05, -0.95, 6.25], [-0.05, -1.1, 6.9], [-0.05, -2, 7.7], [-0.05, -4, 8.3], [-0.05, -7.5, 8.6]]} n={60} litur={LIT.mjolk} magn={() => s.current.tak} r={0.11} hradi={0.42} dreif={0.1} ljos={0.4} />
    {!MJO && <><Merki position={h(0, 6.93, 0.18)} hlid={150} texti="Undirstúka" flokkur="lina" /><Merki position={h(0, 6.77, 0.2)} hlid={170} texti="Heiladingull" flokkur="lina" /><Merki position={[-0.6, -1.2, -10]} hlid={-60} texti="Skyntaug" flokkur="lina" /><Merki position={h(-0.1, 5, -0.24)} hlid={-60} texti="Mæna" flokkur="lina" /><Merki position={[-1, 3.4, -5.6]} hlid={-110} texti="Blóð með oxýtósíni" flokkur="lina" /></>}
  </group>
}
/* ---------- Blaðran og vöðvaþekjufrumurnar ---------- */
const R1 = 2.55
/** Vöðvaþekjufrumur: bolur og sex mjókkandi armar sem liggja utan um blöðruna. */
function karfa(n: number, syna: (d: THREE.Vector3) => boolean) {
  const u: THREE.BufferGeometry[] = []
  for (let i = 0; i < n; i++) {
    const y = 1 - (2 * i + 1) / n, r = Math.sqrt(1 - y * y), w = i * 2.4 + 0.5, d = new THREE.Vector3(Math.cos(w) * r, y, Math.sin(w) * r); if (!syna(d)) continue
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), d), e = new THREE.Vector3(1, 0, 0).applyQuaternion(q), f = new THREE.Vector3(0, 1, 0).applyQuaternion(q)
    u.push(new THREE.SphereGeometry(1, 24, 18).scale(0.36, 0.3, 0.13).applyQuaternion(q).translate(...d.clone().multiplyScalar(R1 + 0.04).toArray()).toNonIndexed())
    for (let a = 0; a < 6; a++) { const v = a * 1.047 + 0.5 * slembi(i * 7 + a), l = 0.62 + 0.28 * slembi(i * 7 + a, 2), p: P3[] = []; for (let j = 0; j <= 8; j++) { const x = (j / 8) * l, b = v + 0.35 * Math.sin((j / 8) * 3 + a); p.push(d.clone().multiplyScalar(Math.cos(x)).addScaledVector(e, Math.sin(x) * Math.cos(b)).addScaledVector(f, Math.sin(x) * Math.sin(b)).multiplyScalar(R1 + 0.03).toArray() as P3) }
      const g = ror(p, 0.1, 30, 9), P = g.attributes.position, k = new THREE.CatmullRomCurve3(p.map((x) => new THREE.Vector3(...x)), false, 'centripetal'), m = new THREE.Vector3(), z = new THREE.Vector3()
      for (let j = 0; j <= 30; j++) { k.getPointAt(j / 30, m); for (let h = 0; h < 10; h++) { const o = j * 10 + h; z.fromBufferAttribute(P, o).sub(m).multiplyScalar(1 - 0.72 * (j / 30)).add(m); P.setXYZ(o, z.x, z.y, z.z) } }
      g.computeVertexNormals(); u.push(g.toNonIndexed()) }
  }
  return mergeGeometries(u)!
}
const A: P3 = [-3.1, 1.5, 0], B: P3 = [3.1, 1.5, 0]
function Bladran({ s }: { s: MutableRefObject<Stada> }) {
  const g = useMemo(() => iSneidum('mjólkurblaðra', function* () {
    const nidur = (c: THREE.Vector3) => c.y < 0 && Math.hypot(c.x, c.z) < 0.85, a = yield* bladraVerk(32, 1.45, R1, (c) => !nidur(c)), b = yield* bladraVerk(32, 1.45, R1, (c) => !nidur(c) && c.z < 0.75), kj = (c: THREE.Vector3) => c.clone().multiplyScalar(1.14).toArray() as P3
    const hals = (p: P3) => { const x = ror([[p[0], p[1] - 1.75, 0], [p[0], p[1] - 2.6, 0], [p[0], p[1] - 3.4, 0]], 0.6, 30, 26); return x }
    const gn = yield* gangurVerk(-6.6, 15.6, 0.75, 1.5, 12, 9, 1.2, { k: 0.13, bil: 0.02 })
    return { a: saman(a), b: saman(b), kb: kjarnar(b, 0.24, kj), ka: karfa(11, (d) => d.y > -0.8), kk: karfa(11, (d) => d.z < 0.1 && d.y > -0.8), hals: mergeGeometries([hals(A), hals(B)])!, g: saman(gn), mjolk: new THREE.SphereGeometry(1.42, 48, 32), ae: ror([[-9, 5.2, -2.4], [-4, 4.7, -2.2], [0, 3.4, -1.8], [4, 4.8, -2.3], [9, 5.4, -2.6]], 0.42, 90, 16) }
  }), [])
  const F = { a: '#e8a08c', b: '#b06a5c', tid: 1.8, hryf: 0.012, gljai: 0.5 }, V = { a: VPF, b: '#a8302a', tid: 3, hryf: 0.008, gljai: 0.6 }, G = { a: '#d8a48a', b: '#96644e', tid: 1.6, hryf: 0.012 }
  const kreista = (o: THREE.Group, x: Stada, t: number) => { const k = x.tak * (0.85 + 0.15 * Math.sin(t * 1.3)); o.scale.setScalar(1 - 0.17 * k) }
  return <group position={[0, 0.4, 0]}>
    <Hluti geo={g.hals} gerd={{ ...G, a: '#c89078' }} birta={0.45} /><group position={[0, -3, 0]} rotation={[-0.25, 0, 0]}><Hluti geo={g.g} gerd={G} /></group>
    <group position={A}><Pulsandi s={s} f={kreista}><Hluti geo={g.a} gerd={F} /><Hluti geo={g.ka} gerd={V} /></Pulsandi></group>
    <group position={B}><Pulsandi s={s} f={kreista}><Hluti geo={g.b} gerd={F} /><Hluti geo={g.kb} gerd={{ a: '#6a4a9a', b: '#3e2668', tid: 5 }} /><Hluti geo={g.kk} gerd={V} />
      <Pulsandi s={s} f={(o, x) => o.scale.setScalar(1 - 0.28 * x.tak)}><mesh geometry={g.mjolk} raycast={() => null} renderOrder={2}><meshPhysicalMaterial color="#fff0d0" roughness={0.3} clearcoat={0.8} transparent opacity={0.5} envMapIntensity={0.3} depthWrite={false} /></mesh></Pulsandi></Pulsandi></group>
    <Aed geo={g.ae} litur="#c03a3a" dokk="#7a1a1e" ljos="#ff8a7a" puls={0.4} hradi={0.6} />
    {[A, B].flatMap((q, j) => [-1, 1].map((e) => <Fljot key={`${j}${e}`} leid={[[q[0] + e * 1.6, 4.4, -1.7], [q[0] + e * 1.4, 3.9, -0.6 + e * 0.2], [q[0] + e * 1.7, 3.2, j ? -0.7 : 0.9], [q[0] + e * 1.9, 2.6, j ? -0.9 : 1.5]]} n={22} litur={OXY} magn={() => s.current.oxy} r={0.095} hradi={0.22} dreif={0.18} ljos={0.8} />))}
    {/* Fitudropar og prótein sem liggja í holinu og renna út þegar blaðran dregst saman */}
    <Agnir n={26} litur="#ffe08a" ljos={0.2} f={(i, t, o) => { const y = 1 - (2 * i + 1) / 26, r = Math.sqrt(1 - y * y), q = 1.1 * Math.cbrt(slembi(i, 4)) * (1 - 0.28 * s.current.tak); o.position.set(B[0] + Math.cos(i * 2.4 + t * 0.1) * r * q, B[1] + y * q, Math.sin(i * 2.4 + t * 0.1) * r * q); o.scale.setScalar(0.6 + 0.8 * slembi(i, 6)) }}><sphereGeometry args={[0.13, 16, 12]} /></Agnir>
    {[A, B].map((q, j) => <Fljot key={j} leid={[[q[0], q[1] - 0.6, 0], [q[0], q[1] - 2, 0], [q[0], q[1] - 3.4, 0.1], [q[0] + 0.7, -3, 0.15], [q[0] + 3, -3, 0.15], [j ? 9 : 5.5, -3, 0.15], [9, -3, 0.15]]} n={90} litur={LIT.mjolk} magn={() => s.current.tak} r={0.12} hradi={0.17} dreif={0.24} ljos={0.08} />)}
    {!MJO && <><Merki position={[A[0] - 0.9, A[1] + 0.6, 2.4]} hlid={-110} texti="Vöðvaþekjufruma" flokkur="lina" /><Merki position={[B[0], B[1], 0.6]} hlid={190} texti="Mjólk" flokkur="lina" /><Merki position={[6.6, -1.6, 0]} texti="Mjólkurgangur" flokkur="daufur" /><Merki position={[6.4, 5.4, -2.4]} texti="Háræð" flokkur="daufur" /></>}
  </group>
}
export default function Losunin({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['leidin', 'bladran'] as const, 'leidin')), [k, setK] = useState<Kveikja>('ekkert'), [streita, setStreita] = useState(false), [rennur, setRennur] = useState(false), s = useRef<Stada>({ t: 0, bod: 0, oxy: 0, tak: 0 })
  const byrja = (n: Kveikja) => { setK(k === n ? 'ekkert' : n) }, a = k !== 'ekkert'
  const T = streita && a ? ['Streita getur haldið aftur af mjólkinni', <>Mikil virkni í semjukerfinu getur hindrað að oxýtósín losni. Þá er mjólkin til en hún kemst ekki út. <H b="Gu 1016" /></>] : rennur ? ['Blöðrurnar kreistast og mjólkin kemur', <>Oxýtósín fær vöðvaþekjufrumurnar til að dragast saman. Mjólkin fer af stað í báðum brjóstum þótt barnið sjúgi bara annað. <H b="Gu 1016" /></>] : k === 'sog' ? ['Boðin fara fyrst upp í heila', <>Skyntaug ber boðin um mænuna upp í undirstúku. Þaðan berast þau í heiladingulinn sem losar oxýtósín í blóðið. <H b="Gu 906, 1016" /></>] : k === 'gratur' ? ['Gráturinn einn getur dugað', <>Heilinn getur kveikt á losuninni þegar foreldrið heyrir barnið gráta eða strýkur því. Þá lekur mjólkin þótt ekkert sjúgi. <H b="Gu 1016" /></>] : ['Mjólkin bíður í blöðrunum', <>Hún rennur ekki út af sjálfu sér. Fyrstu hálfu mínútuna fær barnið næstum ekkert. <H b="Gu 1015, 1016" /></>]
  return <Leiksvid {...ramma} lykill={`${syn}${k}${streita}${rennur}`} blad={<><Takkar merki="Sýn" kostir={[['leidin', 'Leið boðanna'], ['bladran', 'Blaðran']]} gildi={syn} velja={setSyn} /><h2>{T[0]}</h2><Mal>{T[1]}</Mal>
    <div className="takkar"><button type="button" className="adal" aria-pressed={k === 'sog'} onClick={() => byrja('sog')}>{k === 'sog' ? 'Hætta gjöf' : 'Barnið sýgur'}</button><button type="button" aria-pressed={k === 'gratur'} onClick={() => byrja('gratur')}>Barnið grætur</button><button type="button" aria-pressed={streita} onClick={() => setStreita(!streita)}>Streita</button></div>
    <Maelar merki={[['Tími', '#fff0e0'], ['Oxýtósín', OXY], ['Þrýstingur í göngum', VPF], ['Mjólk', LIT.mjolk]]} f={() => { const x = s.current; return [[x.t / 120, `${Math.floor(x.t / 60)}:${String(Math.floor(x.t % 60)).padStart(2, '0')}`], [x.oxy, x.oxy > 0.5 ? 'hátt' : x.oxy > 0.3 ? 'hækkar' : 'lágt'], [x.tak * 0.75, `+${Math.round(x.tak * 15)} mmHg`], [x.tak, x.tak > 0.12 ? 'rennur' : 'næstum engin']] }} />
    <Mal className="smatt">Í mælingum liðu að meðaltali 56 sekúndur þar til mjólkin kom. Hér gengur klukkan sjö sinnum hraðar. Þrýstingurinn hækkar um 10 til 20 mmHg.{syn === 'leidin' && ' Heilinn er færður nær brjóstinu.'} <H b="Gu 1016" r={['kent03']} /></Mal></>}>
    <Strigi key={syn} horn={syn === 'leidin' ? { fra: MJO ? [-70, 5, 7] : [-40, 4.5, 5], a: [0, MJO ? -4.2 : 1.4, MJO ? -4.8 : -3.6] } : { fra: MJO ? [1, 3, 36] : [0.4, 3, 22], a: [MJO ? 0.6 : -0.6, MJO ? -4.4 : -0.1, 0] }} hlidrun={0.12} min={6} max={90} ljomi={0.26} lysing={syn === 'leidin' ? 'Leið boðanna frá geirvörtu upp í undirstúku og oxýtósíns til baka með blóði' : 'Tvær mjólkurblöðrur með vöðvaþekjufrumum, önnur opnuð'}><Klukka s={s} k={k} streita={streita} setRennur={setRennur} /><Suspense fallback={null}>{syn === 'leidin' ? <Leidin s={s} k={k} rennur={rennur} streita={streita} /> : <Bladran s={s} />}</Suspense></Strigi>
  </Leiksvid>
}
