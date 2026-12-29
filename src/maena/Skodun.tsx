import { Suspense, useMemo, useRef, useState, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { MJO, Takkar, type Rammi } from '../lifur/efni'
import { Agnir } from '../svid/Agnir'
import { Leiksvid, mjuk, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Andlitid, Axlirnar, Kokid, puls, svipur, type Svipur } from './Andlitid'
import { HEILATAUGAR } from './tolf'

type Taug = 'I' | 'II' | 'III' | 'IV' | 'V' | 'VI' | 'VII' | 'VIII' | 'IX' | 'X' | 'XI' | 'XII'
interface Profun { h: string; prof: string; heil: string; skodd: string; b: string; tid: number }
/** Skaðinn er alltaf hægra megin á sjúklingnum. */
const PROF: Record<Taug, Profun> = {
  I: { h: 'Finnur þú lyktina?', prof: 'Kaffi er haldið að annarri nösinni í einu.', heil: 'Lyktin finnst báðum megin.', skodd: 'Lyktin finnst aðeins vinstra megin. Högg á höfuðið getur slitið þræðina í nefþakinu.', b: 'Gr 901', tid: 6 },
  II: { h: 'Ljós í augun til skiptis', prof: 'Ljósi er beint í eitt auga í einu og horft á bæði ljósopin.', heil: 'Bæði ljósopin þrengjast, sama í hvort augað er lýst.', skodd: 'Ljós í hægra augað nær ekki til heilans og ljósopin víkka. Ljós í vinstra augað þrengir þau bæði.', b: 'Gr 901; Gu 632', tid: 6 },
  III: { h: 'Fylgdu fingrinum', prof: 'Augun fylgja fingri upp, niður og til beggja hliða.', heil: 'Augun fylgjast alveg að.', skodd: 'Hægra augað vísar niður og út. Augnlokið hangir og ljósopið er vítt.', b: 'Gr 901, 938', tid: 8 },
  IV: { h: 'Horfðu inn að nefi og svo niður', prof: 'Augað er látið leita að nefinu og svo niður.', heil: 'Bæði augun komast alla leið.', skodd: 'Hægra augað kemst að nefinu en ekki niður þaðan.', b: 'Gr 901, 940', tid: 6 },
  V: { h: 'Bómull við augað', prof: 'Bómull er látin snerta augað létt.', heil: 'Bæði augun blikka við hverja snertingu. Þrenndartaugin ber boðin inn og andlitstaugin ber þau út.', skodd: 'Ekkert gerist þegar hægra augað er snert því það finnur ekki fyrir því. Snerting vinstra megin lokar báðum augum.', b: 'Gr 901', tid: 6 },
  VI: { h: 'Horfðu til hliðanna', prof: 'Augun fylgja fingri til hægri og vinstri.', heil: 'Bæði augun komast út í ystu stöðu.', skodd: 'Hægra augað kemst ekki út til hliðar. Það stoppar í miðjunni.', b: 'Gr 901', tid: 7 },
  VII: { h: 'Brostu, lyftu brúnum, lokaðu augum', prof: 'Hver hreyfing er borin saman á milli hliða.', heil: 'Andlitið hreyfist jafnt báðum megin.', skodd: 'Öll hægri hliðin er slöpp. Ennið hrukkast ekki, augað lokast ekki og munnvikið hangir.', b: 'Gr 901, 921', tid: 8 },
  VIII: { h: 'Heyrir þú þetta?', prof: 'Lágt hljóð er haft við annað eyrað í einu.', heil: 'Hljóðið heyrist báðum megin.', skodd: 'Heyrnin er verri hægra megin. Suð fyrir eyranu fylgir oft.', b: 'Gr 901', tid: 6 },
  IX: { h: 'Pinni aftast í kokið', prof: 'Pinni snertir kokið fyrst öðrum megin og svo hinum megin.', heil: 'Gómurinn kippist upp í bæði skiptin.', skodd: 'Ekkert gerist þegar hægri hliðin er snert því boðin komast ekki inn. Snerting vinstra megin virkar.', b: 'Gr 901', tid: 6 },
  X: { h: 'Segðu aaa', prof: 'Horft er á góminn og úfinn á meðan.', heil: 'Gómurinn lyftist jafnt og úfurinn helst í miðjunni.', skodd: 'Hægri hlið gómsins lyftist ekki. Úfurinn dregst því til vinstri, yfir á heilbrigðu hliðina.', b: 'Gr 901', tid: 5 },
  XI: { h: 'Yptu öxlum og snúðu höfðinu', prof: 'Axlirnar lyftast og svo snýr höfuðið til beggja hliða.', heil: 'Axlirnar lyftast jafnt og höfuðið snýst alla leið.', skodd: 'Hægri öxlin hangir. Höfuðið snýst illa til vinstri því hægri hálsvöðvinn snýr því í þá átt.', b: 'Gr 714, 901, 1024', tid: 9 },
  XII: { h: 'Rektu út úr þér tunguna', prof: 'Tungan er rekin beint fram.', heil: 'Tungan kemur beint út.', skodd: 'Tungan sveigir til hægri, í átt að sködduðu hliðinni.', b: 'Gr 901', tid: 5 },
}
const TAUGAR = Object.keys(PROF) as Taug[], KOK: Taug[] = ['IX', 'X']
const LEITA: [number, number][] = [[0, 0], [0, 0.42], [0, 0], [0, -0.42], [0, 0], [-0.55, 0], [0, 0], [0.55, 0], [0, 0]]
/** Reiknar svipinn á tíma t og skilar stað fingursins ef hann er notaður. sk segir hvort hægri taugin sé sködduð. */
function reikna(n: Taug, sk: boolean, t: number, s: Svipur): THREE.Vector3 | null {
  for (const k of [0, 1]) { s.lok[k] = 0; s.op[k] = 1.7; s.bros[k] = s.brun[k] = s.sig[k] = s.h[k] = s.v[k] = s.tunga[k] = 0 }
  const m = (x: number, y: number) => { s.h[0] = s.v[0] = x; s.h[1] = s.v[1] = y; return new THREE.Vector3(x * 15, 1 + y * 15, 19) }
  if (n === 'II') { const a = puls(t, 0.3, 2.9, 0.4), b = puls(t, 3.3, 5.9, 0.4), l = sk ? b : Math.max(a, b); s.op[0] = s.op[1] = 2.3 - 1.25 * l; return null }
  if (n === 'III') {
    const q = Math.min(7.999, t), k = Math.floor(q), u = mjuk(0.15, 0.7, q - k), A = LEITA[k], B = LEITA[k + 1], p = m(A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u)
    if (sk) { s.h[0] = -0.46 + Math.min(0, s.h[0]) * 0.15; s.h[1] = -0.27 + Math.min(0, s.h[1]) * 0.12; s.lok[0] = 0.42; s.op[0] = 2.4 }
    return p
  }
  if (n === 'IV') { const a = puls(t, 0.4, 5.8, 1), b = puls(t, 2, 5, 0.8), p = m(0.42 * a, -0.46 * b); if (sk) s.h[1] = 0.07 * a - 0.05 * b; return p }
  if (n === 'VI') { const p = m(-0.62 * puls(t, 0.4, 3.2, 0.8) + 0.62 * puls(t, 3.7, 6.5, 0.8), 0); if (sk && s.h[0] < 0) s.h[0] = 0.05; return p }
  if (n === 'V') { const h = puls(t, 1.05, 1.6, 0.14), v = puls(t, 4.05, 4.6, 0.14); s.lok[0] = s.lok[1] = sk ? v : Math.max(h, v); return null }
  if (n === 'VII') { const a = puls(t, 0.4, 2.5), b = puls(t, 2.9, 4.9), c = puls(t, 5.3, 7.4); s.bros[0] = sk ? 0 : a; s.bros[1] = a; s.brun[0] = sk ? 0 : b; s.brun[1] = b; s.lok[0] = sk ? 0.12 * c : c; s.lok[1] = c; s.sig[0] = sk ? 1 : 0; return null }
  if (n === 'VIII') { const h = sk ? 0 : puls(t, 0.8, 2.7), v = puls(t, 3.8, 5.7); m(0.3 * (v - h), 0); s.brun[0] = s.brun[1] = 0.6 * Math.max(h, v); return null }
  if (n === 'I') { const g = Math.max(sk ? 0 : puls(t, 1, 2.8), puls(t, 4, 5.8)); s.bros[0] = s.bros[1] = 0.45 * g; s.brun[0] = s.brun[1] = 0.55 * g; return null }
  if (n === 'XII') { s.tunga[0] = puls(t, 0.5, 4.4, 0.6); s.tunga[1] = sk ? -0.5 * s.tunga[0] : 0 }
  s.lok[0] = s.lok[1] = puls(t, 0.1, 0.4, 0.12); return null
}
const Bomull = () => <>{Array.from({ length: 22 }, (_, i) => <mesh key={i} position={[(slembi(i, 1) - 0.5) * 1.1, (slembi(i, 2) - 0.5) * 1.1, 0.45 + (slembi(i, 3) - 0.5) * 0.9]} raycast={() => null}><sphereGeometry args={[0.36 + 0.16 * slembi(i, 4), 16, 12]} /><meshPhysicalMaterial color="#d8d2ce" roughness={1} envMapIntensity={0.3} /></mesh>)}<mesh position={[0, -0.7, 3.4]} rotation={[1.35, 0, 0]} raycast={() => null}><cylinderGeometry args={[0.12, 0.12, 6, 14]} /><meshPhysicalMaterial color="#c8a878" roughness={0.6} /></mesh></>
function Hringur({ k, t, tid }: { k: number; t: { current: number }; tid: number }) {
  const r = useRef<THREE.Mesh>(null)
  useFrame(() => { const m = r.current; if (!m) return; const T = t.current, h = T < tid / 2, on = h ? puls(T, 0.8, 2.7) : puls(T, 3.8, 5.7), u = (T * 1.1 + k / 3) % 1; m.position.x = (h ? 1 : -1) * (u * 3.4 - 2); m.scale.setScalar(2.2 * (1 - u) + 0.6); (m.material as THREE.MeshBasicMaterial).opacity = 0.85 * on * Math.min(1, u * 4, (1 - u) * 4) })
  return <mesh ref={r} rotation={[0, Math.PI / 2, 0]} raycast={() => null}><torusGeometry args={[1, 0.07, 12, 60]} /><meshBasicMaterial color="#7fe8d0" transparent opacity={0} depthWrite={false} toneMapped={false} /></mesh>
}
const Kaffi = () => <><mesh raycast={() => null}><cylinderGeometry args={[1.5, 1.1, 2.2, 40]} /><meshPhysicalMaterial color="#d8ccc0" roughness={0.3} clearcoat={0.8} envMapIntensity={0.4} /></mesh><mesh position={[0, 1.06, 0]} raycast={() => null}><cylinderGeometry args={[1.38, 1.38, 0.1, 40]} /><meshPhysicalMaterial color="#3a1e12" roughness={0.2} clearcoat={1} /></mesh>
  <Agnir n={46} litur="#e8b070" ljos={0.5} r={0.13} gegn={0.7} f={(i, tm, o) => { const u = (slembi(i, 1) + tm * 0.42) % 1; o.position.set((slembi(i, 2) - 0.5) * 2 * (1 - u) + 0.3 * Math.sin(tm * 2 + i), 1.2 + u * 3.4, -3.6 * u * u + (slembi(i, 3) - 0.5) * 1.6 * (1 - u)); o.scale.setScalar(Math.min(1, u * 5, (1 - u) * 5)) }} /></>
const Ljosid = () => <><pointLight intensity={5} distance={9} color="#fff2c8" position={[0, 0, -2.4]} /><mesh raycast={() => null}><sphereGeometry args={[0.5, 24, 18]} /><meshBasicMaterial color="#fff6d8" toneMapped={false} /></mesh><mesh position={[0, -0.2, -2.6]} rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><coneGeometry args={[1.3, 5, 40, 1, true]} /><meshBasicMaterial color="#fff0b8" transparent opacity={0.14} depthWrite={false} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} /></mesh></>
/** Ein skoðun í gangi. merki segir hvort nöfn megi sjást, þau eru falin í leiknum. */
function Skodunin({ n, sk, merki }: { n: Taug; sk: boolean; merki: boolean }) {
  const t = useRef(0), s = useMemo(svipur, []), P = PROF[n], fing = useRef<THREE.Mesh>(null), hlutur = useRef<THREE.Group>(null), ko = useRef<[number, number]>([0, 0]), pinni = useRef<THREE.Mesh>(null), ax = useRef({ l: [0, 0] as [number, number], s: 0 })
  const G = useMemo(() => { const g = new THREE.CapsuleGeometry(0.13, 7, 8, 16); g.rotateX(Math.PI / 2); g.translate(0, 0, 3.6); return g }, [])
  useFrame((_, dt) => {
    t.current = (t.current + Math.min(dt, 0.05)) % P.tid; const T = t.current, fyrri = T < P.tid / 2, h = fyrri ? -1 : 1, o = hlutur.current
    if (o) {
      if (n === 'V') { const a = 1 - Math.max(puls(T, 0.4, 2, 0.6), puls(T, 3.4, 5, 0.6)); o.position.set(h * (3.4 + 3 * a), 0.9 - 1.2 * a, 8.7 + 4 * a) }
      else if (n === 'VIII') o.position.set(h * 12.5, 0, 0.5); else if (n === 'I') o.position.set(h * 1.7, -7.4, 13.6)
      else if (n === 'II') { o.position.set(h * 3.6, 1.6, 14); o.visible = (T > 0.25 && T < 2.8) || (T > 3.25 && T < 5.8) }
    }
    if (n === 'X') { const l = puls(T, 0.7, 4.2, 0.5) * (1 + 0.03 * Math.sin(T * 24)); ko.current = [sk ? 0.04 * l : l, l] }
    if (n === 'IX') { const l = Math.max(sk ? 0 : puls(T, 1.05, 1.9, 0.18), puls(T, 4.05, 4.9, 0.18)); ko.current = [l, l]; pinni.current?.position.set(h * 1.45, -0.7, -1.3 + 4 * (1 - Math.max(puls(T, 0.8, 2.2, 0.3), puls(T, 3.8, 5.2, 0.3)))) }
    if (n === 'XI') { const l = Math.max(puls(T, 0.4, 1.5), puls(T, 1.8, 2.9)); ax.current.l = [sk ? -0.22 + 0.06 * l : l, l]; ax.current.s = (sk ? 0.18 : 0.85) * puls(T, 3.5, 5.6, 0.7) - 0.85 * puls(T, 6, 8.4, 0.7) }
  })
  const f = () => { const p = reikna(n, sk, t.current, s); if (fing.current) { fing.current.visible = !!p; if (p) fing.current.position.copy(p) } return s }
  const nemur = (e: HTMLElement) => { const T = t.current, h = T < P.tid / 2, on = h ? T > 0.9 && T < 2.8 : T > 3.9 && T < 5.8, x = !on ? (n === 'I' ? 'Lykt' : 'Hljóð') : h && sk ? (n === 'I' ? 'Finnst ekki' : 'Heyrist illa') : n === 'I' ? 'Finnst' : 'Heyrist'; if (e.textContent !== x) e.textContent = x }
  if (KOK.includes(n)) return <group scale={0.62}><Kokid f={() => ko.current} />{n === 'IX' && <mesh ref={pinni} geometry={G} raycast={() => null}><meshPhysicalMaterial color="#c8a878" roughness={0.6} /></mesh>}{merki && <><Merki position={[-3.4, 0.4, 0.5]} hlid={-50} texti="Hægri hlið" flokkur="lina" /><Merki position={[3.4, 0.4, 0.5]} hlid={50} texti="Vinstri hlið" flokkur="lina" /></>}</group>
  if (n === 'XI') return <group position={[0, -5.15, 0]} scale={1.05}><Axlirnar f={() => ax.current} />{merki && <><Merki position={[-1.75, 4.4, 0.3]} hlid={-50} texti="Hægri öxl" flokkur="lina" /><Merki position={[1.75, 4.4, 0.3]} hlid={50} texti="Vinstri öxl" flokkur="lina" /></>}</group>
  return <group scale={0.2}><Andlitid f={f} /><mesh ref={fing} visible={false} raycast={() => null}><sphereGeometry args={[0.55, 24, 18]} /><meshStandardMaterial color="#ffd06a" emissive="#ffb030" emissiveIntensity={0.9} /></mesh>
    {(n === 'I' || n === 'II' || n === 'V' || n === 'VIII') && <group ref={hlutur}>{n === 'I' ? <Kaffi /> : n === 'II' ? <Ljosid /> : n === 'V' ? <Bomull /> : [0, 1, 2].map((k) => <Hringur key={k} k={k} t={t} tid={P.tid} />)}</group>}
    {(n === 'I' || n === 'VIII') && <Merki position={n === 'I' ? [4, -7.4, 13.6] : [0, 12, 8]} texti={n === 'I' ? 'Lykt' : 'Hljóð'} breyta={nemur} flokkur="fremst i-leik" />}
    {merki && n !== 'I' && n !== 'VIII' && <Merki position={[-6.2, n === 'VII' || n === 'XII' ? -1 : -2.5, 4]} hlid={-46} texti="Hægri hlið" flokkur="lina" />}</group>
}
const horn = (n: Taug): Horn => { const k = MJO ? 1.45 : 1; return KOK.includes(n) ? { fra: [0, 0.2, 10.5 * k], a: [0, 0, 0] } : n === 'XI' ? { fra: [0, 0.4, 15.5 * k], a: [0, -0.25, 0] } : ['II', 'III', 'IV', 'V', 'VI'].includes(n) ? { fra: [0, 0.25, 9.2 * k], a: [0, 0.1, 0.9] } : { fra: [0, 0, 12.2 * k], a: [0, 0, 0.6] } }
const LEIKUR: [Taug, string][] = [['III', 'Fylgst er með augunum'], ['VII', 'Beðið er um bros, lyftar brúnir og lokuð augu'], ['XII', 'Tungan er rekin út'], ['X', 'Sagt er aaa'], ['II', 'Ljós er haft í hvort auga'], ['VI', 'Fylgst er með augunum'], ['XI', 'Öxlum er ypt og höfðinu snúið'], ['V', 'Bómull snertir augun']]
const stokka = <T,>(a: T[]) => a.map((x) => [Math.random(), x] as const).sort((p, q) => p[0] - q[0]).map((x) => x[1])
const nafn = (n: Taug) => `${n}, ${HEILATAUGAR.find((x) => x.id === n)!.n.toLowerCase()}`
export default function Skodun({ ramma }: { ramma: Rammi }) {
  const [n, setN] = useState<Taug>(() => { const u = location.hash.split('/')[3] as Taug; return u in PROF ? u : 'VII' }), [sk, setSk] = useState(true), [rod, setRod] = useState<[Taug, string, Taug[]][] | null>(null), [i, setI] = useState(0), [svar, setSvar] = useState<Taug | null>(null), [rett, setRett] = useState(0), q = rod?.[i], P = PROF[n], syna = q ? q[0] : n
  const byrja = () => { setRod(stokka(LEIKUR).map(([a, b]) => [a, b, stokka([a, ...stokka(TAUGAR.filter((x) => x !== a && x !== 'I' && x !== 'VIII')).slice(0, 3)])])); setI(0); setSvar(null); setRett(0) }
  const leikur: ReactNode = !rod ? null : !q ? <><h2>{rett} af {rod.length} rétt</h2><div className="takkar"><button type="button" className="adal" onClick={byrja}>Aftur</button><button type="button" onClick={() => setRod(null)}>Skoða</button></div></> : <><p className="talning">{i + 1} / {rod.length}, {rett} rétt</p><h2>Hvaða taug er sködduð?</h2><Mal>{q[1]}.</Mal>
    {!svar ? <div className="valkostir">{q[2].map((x) => <button key={x} type="button" onClick={() => { setSvar(x); if (x === q[0]) setRett(rett + 1) }}>{nafn(x)}</button>)}</div> : <><p className={`domur ${svar === q[0] ? 'rett' : 'rangt'}`}>{svar === q[0] ? 'Rétt' : `Rétt svar er ${nafn(q[0])}`}</p><Mal>{PROF[q[0]].skodd} <H b={PROF[q[0]].b} /></Mal></>}
    <div className="takkar">{svar && <button type="button" className="adal" onClick={() => { setI(i + 1); setSvar(null) }}>Næsta</button>}<button type="button" onClick={() => setRod(null)}>Hætta</button></div></>
  return <Leiksvid {...ramma} lykill={rod ? `l${i}${svar}` : `${n}${sk}`} blad={leikur ?? <><Takkar merki="Taug" kostir={TAUGAR.map((x) => [x, x] as [Taug, string])} gildi={n} velja={setN} /><h2>{P.h}</h2><Mal className="smatt">{nafn(n)}</Mal><Mal>{P.prof}</Mal><Takkar merki="Ástand" kostir={[['heil', 'Heil taug'], ['skodd', 'Sködduð hægra megin']]} gildi={sk ? 'skodd' : 'heil'} velja={(x) => setSk(x === 'skodd')} /><Mal>{sk ? P.skodd : P.heil} <H b={P.b} /></Mal>
    <div className="takkar"><button type="button" className="adal" onClick={byrja}>Finndu sködduðu taugina</button></div><Mal className="smatt">Hægri hlið sjúklingsins er vinstra megin á skjánum.</Mal></>}>
    <Strigi horn={horn(syna)} hlidrun={0.12} min={3} max={26} ljomi={0.2} lysing="Skoðun á heilataug"><Suspense fallback={null}><Skodunin key={syna + i} n={syna} sk={!!q || sk} merki={!q || !!svar} /></Suspense></Strigi>
  </Leiksvid>
}
