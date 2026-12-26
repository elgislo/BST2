import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Hluti, ror, Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { pudi } from '../magi/pudi'
import { useMjukt, useVef } from '../sjukdomar/Senur'
import { Agnir, Fljot } from '../svid/Agnir'
import { Leiksvid, mjuk, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Brjostid, MJO } from './Likon'

type Syn = 'glosin' | 'bladran'
/** Ein gjöf að meðaltali (Kent 2006) og hlutfall rjómans fyrst og síðast (Mizuno 2009). */
const GJOF = 76, FYRST = 3.7, SIDAST = 8.6, rjomi = (u: number) => FYRST + (SIDAST - FYRST) * u
const tala = (x: number) => x.toFixed(1).replace('.', ',')

/* ---------- Glösin ---------- */
const GLOS = 7, GH = 5, GR = 0.55, GY = -7.2, gz = (i: number) => 7.9 + i * 1.45
/** Glas með undanrennu og rjóma ofan á. Rjómalagið er í réttum hlutföllum. */
function Glas({ i, u }: { i: number; u: number }) {
  const fyllt = useMjukt(Math.max(0, Math.min(1, u * GLOS - i)), 5), m = useRef<THREE.Mesh>(null), r = useRef<THREE.Mesh>(null), k = rjomi((i + 0.5) / GLOS) / 100
  useFrame(() => { const h = Math.max(0.001, fyllt.current * GH * 0.92), c = h * k; if (!m.current || !r.current) return; m.current.visible = r.current.visible = fyllt.current > 0.01; m.current.scale.y = h - c; m.current.position.y = (h - c) / 2; r.current.scale.y = c; r.current.position.y = h - c / 2 })
  return <group position={[-0.1, GY, gz(i)]}>
    <mesh ref={m} raycast={() => null}><cylinderGeometry args={[GR * 0.9, GR * 0.9, 1, 36]} /><meshPhysicalMaterial color="#dfe6ea" roughness={0.35} clearcoat={0.4} envMapIntensity={0.35} /></mesh>
    <mesh ref={r} raycast={() => null}><cylinderGeometry args={[GR * 0.905, GR * 0.905, 1, 36]} /><meshPhysicalMaterial color="#ffc94a" emissive="#ffb020" emissiveIntensity={0.25} roughness={0.4} envMapIntensity={0.35} /></mesh>
    <mesh position={[0, GH / 2, 0]} renderOrder={4} raycast={() => null}><cylinderGeometry args={[GR, GR, GH, 40, 1, true]} /><meshPhysicalMaterial color="#cfe4f4" transparent opacity={0.16} roughness={0.08} clearcoat={1} side={THREE.DoubleSide} depthWrite={false} /></mesh>
    {[0, GH].map((y) => <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><torusGeometry args={[GR, 0.035, 10, 44]} /><meshPhysicalMaterial color="#e4f2ff" transparent opacity={0.55} roughness={0.1} /></mesh>)}
  </group>
}
function Glosin({ u, rennur }: { u: number; rennur: boolean }) {
  const n = Math.min(GLOS - 1, Math.floor(u * GLOS)), z = gz(n), bekkur = useMemo(() => pudi((a, b, c, p) => { p.set(a * 1.1, b * 0.18, c * (GLOS * 0.73 + 0.3)) }), [])
  return <group>
    <Brjostid stig={{ gangar: 1, bledlar: 0.9, mjolk: 1 - 0.67 * u, rennsli: rennur ? 1 : 0 }} />
    {rennur && <Fljot leid={[[-0.05, -0.95, 6.25], [-0.07, -0.85, 6.25 + (z - 6.25) * 0.5], [-0.1, -1.7, z - 0.12], [-0.1, GY + 0.4 + GH * 0.8 * (u * GLOS - n), z]]} n={70} litur="#fff2d8" magn={() => 1} r={0.09} hradi={0.6} dreif={0.05} ljos={0.35} />}
    {Array.from({ length: GLOS }, (_, i) => <Glas key={i} i={i} u={u} />)}
    <Hluti geo={bekkur} gerd={{ a: '#8a6a4e', b: '#5a422e', tid: 1.2, hryf: 0.01 }} stad={[-0.1, GY - 0.2, gz((GLOS - 1) / 2)]} />
    {!MJO && u > 0.12 && <Merki position={[-0.1, GY - 0.5, gz(0)]} texti="Fyrst" flokkur="daufur" />}{!MJO && u > 0.99 && <Merki position={[-0.1, GY - 0.5, gz(GLOS - 1)]} texti="Síðast" flokkur="daufur" />}
    {u > 0.12 && <Merki position={[-0.6, GY + GH * 0.92 * Math.min(1, u * GLOS) - 0.08, gz(0)]} hlid={-60} texti="Rjómi" flokkur="lina" />}
  </group>
}

/* ---------- Blaðran tæmist ---------- */
const N = 120, R0 = 3, R1 = 1.9, T0 = 0.45, KULUR = 150
const geisli = (u: number) => R0 + (R1 - R0) * u
/** Frumurnar halda rúmmáli sínu: þær eru flatar þegar blaðran er full og háar þegar hún er tóm. */
const thykkt = (R: number) => Math.cbrt((R0 + T0) ** 3 - R0 ** 3 + R ** 3) - R
const att = (i: number, n: number, o: THREE.Vector3) => { const y = 1 - (2 * i + 1) / n, r = Math.sqrt(1 - y * y), w = i * 2.399963; return o.set(Math.cos(w) * r, y, Math.sin(w) * r) }
const opid = (d: THREE.Vector3) => d.y < -0.93
function Bladran({ u }: { u: number }) {
  const U = useMjukt(u, 4), g = useRef<THREE.Group>(null), F = useRef<THREE.InstancedMesh>(null), mj = useRef<THREE.Mesh>(null), geo = useMemo(() => pudi((a, b, c, p) => { p.set(a / 2, b / 2, c / 2) }), []), ef = useVef({ a: '#e8a08c', b: '#b06a5c', tid: 1.8, hryf: 0.012, gljai: 0.5 })
  const o = useMemo(() => new THREE.Object3D(), []), d = useMemo(() => new THREE.Vector3(), []), Z = useMemo(() => new THREE.Vector3(0, 0, 1), []), hals = useMemo(() => ror([[0, 0.25, 0], [0, -1.6, 0], [0.2, -3.2, 0.1], [0.9, -4.8, 0.2]], 0.62, 50, 30), [])
  /** Kúlurnar sitja á veggnum. Flestar losna seint. */
  const K = useMemo(() => Array.from({ length: KULUR }, (_, i) => ({ d: att(i, KULUR, new THREE.Vector3()), los: 0.02 + 0.95 * Math.sqrt(slembi(i, 3)) })).filter((k) => k.d.z < 0.3 && !opid(k.d)), [])
  useFrame(() => {
    const R = geisli(U.current), t = thykkt(R), s = Math.sqrt((4 * Math.PI * (R + t * 0.45) ** 2) / N) * 1.02
    if (g.current) g.current.position.y = R + t * 0.5
    if (mj.current) mj.current.scale.setScalar(R * 0.97)
    if (!F.current) return
    for (let i = 0; i < N; i++) { att(i, N, d); if (d.z > 0.38 || opid(d)) o.scale.setScalar(0); else { o.position.copy(d).multiplyScalar(R + t / 2); o.quaternion.setFromUnitVectors(Z, d); o.scale.set(s, s, t) } o.updateMatrix(); F.current.setMatrixAt(i, o.matrix) }
    F.current.instanceMatrix.needsUpdate = true
  })
  return <group position={[0, -0.6, 0]} scale={1.15}>
    <Hluti geo={hals} gerd={{ a: '#d8a48a', b: '#96644e', tid: 1.6, hryf: 0.012 }} birta={0.42} />
    <group ref={g}>
      <instancedMesh ref={F} args={[geo, ef, N]} frustumCulled={false} raycast={() => null} />
      <Agnir n={N} litur="#6a4a9a" ljos={0.1} f={(i, _t, q) => { att(i, N, d); if (d.z > 0.3 || d.z < -0.35 || opid(d)) return false; const R = geisli(U.current), t = thykkt(R); q.position.copy(d).multiplyScalar(R + t * 0.62); q.position.z += 0.33; q.quaternion.setFromUnitVectors(Z, d); q.scale.set(0.2, 0.2, Math.min(0.2, t * 0.32)) }}><sphereGeometry args={[1, 18, 14]} /></Agnir>
      <mesh ref={mj} raycast={() => null} renderOrder={2}><sphereGeometry args={[1, 48, 32]} /><meshPhysicalMaterial color="#e6ecee" transparent opacity={0.2} roughness={0.25} clearcoat={0.8} envMapIntensity={0.3} depthWrite={false} /></mesh>
      <Agnir n={K.length} litur="#ffc94a" ljos={0.25} f={(i, t, q) => {
        const { d: e, los } = K[i], R = geisli(U.current), p = (U.current - los) / 0.13; if (p > 1) return false
        q.position.copy(e).multiplyScalar(R - 0.15); if (p > 0) { const a = mjuk(0, 0.5, p), b = Math.max(0, (p - 0.5) * 2); q.position.lerp(d.set(0.12 * Math.sin(i), -R - 0.2, 0.1), a); q.position.y -= b * 4; q.position.x += b * 0.6 } else q.position.multiplyScalar(1 + 0.006 * Math.sin(t * 2 + i))
        q.scale.setScalar(0.135)
      }}><sphereGeometry args={[1, 20, 16]} /></Agnir>
    </group>
    {!MJO && <><Merki position={[-R0 * 0.8, 5.2 - u * 2, 0.6]} hlid={-70} texti={u > 0.6 ? 'Háar mjólkurfrumur' : 'Flatar mjólkurfrumur'} flokkur="lina" /><Merki position={[1, 1.3, 0.9]} hlid={150} texti={u > 0.9 ? 'Hol' : 'Fitukúla'} flokkur="lina" /><Merki position={[0.6, -3.6, 0.4]} hlid={110} texti="Út í gang" flokkur="lina" /></>}
  </group>
}

const HORN: Record<Syn, Horn> = { glosin: { fra: MJO ? [-60, 4, 18] : [-34, 3, 15], a: [0, MJO ? -2.4 : -0.2, 6.6] }, bladran: { fra: MJO ? [1, 3, 30] : [1, 3, 25], a: [0, MJO ? 0.4 : 1.1, 0] } }
export default function Gjofin({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['glosin', 'bladran'] as const, 'glosin')), [u, setU] = useState(0), [i, setI] = useState(false), buid = u >= 1
  useEffect(() => { if (!i) return; const id = setInterval(() => setU((x) => Math.min(1, x + 0.008)), 100); return () => clearInterval(id) }, [i])
  useEffect(() => { if (buid) setI(false) }, [buid])
  const T = syn === 'glosin'
    ? buid ? ['Síðasta mjólkin er feitust', <>Rjóminn hefur rúmlega tvöfaldast frá fyrsta glasi. Prótein og mjólkursykur breytast lítið. <H r={['mizuno09', 'saarela05']} /></>] : u > 0.02 ? ['Fitan eykst jafnt og þétt', <>Fyrsta mjólkin er þunn. Eftir því sem brjóstið tæmist verður mjólkin feitari. <H r={['saarela05']} /></>] : ['Mjólkin er ekki eins allan tímann', <>Hér fer ein gjöf í sjö glös í stað þess að fara í barnið. Fylgstu með rjómanum efst í þeim. <H r={['saarela05']} /></>]
    : buid ? ['Fleiri kúlur en ekki stærri', <>Fitukúlurnar mældust jafn stórar fyrst og síðast, rúmir 4 míkrómetrar. Það er fjöldinn sem eykst. <H r={['mizuno09']} /></>] : u > 0.02 ? ['Blaðran skreppur saman', <>Frumurnar rísa upp þegar holið minnkar. Þá er minni flötur fyrir fituna að loða við og kúlurnar losna. <H r={['mizuno09']} /></>] : ['Fitan loðir við vegginn', <>Þegar blaðran er full af mjólk eru frumurnar flatar og fitukúlurnar sitja á þeim. Vökvinn rennur út á undan. <H r={['mizuno09']} /></>]
  return <Leiksvid {...ramma} lykill={`${syn}${i}${buid}`} blad={<><Takkar merki="Sýn" kostir={[['glosin', 'Glösin sjö'], ['bladran', 'Inni í blöðrunni']]} gildi={syn} velja={(x) => { setSyn(x); setU(0); setI(false) }} /><h2>{T[0]}</h2><Mal>{T[1]}</Mal>
    <div className="takkar"><button type="button" className="adal" onClick={() => { if (buid) setU(0); setI(!i) }}>{i ? 'Stöðva' : buid ? 'Ný gjöf' : u > 0 ? 'Halda áfram' : 'Hefja gjöf'}</button></div>
    <Sledi n="Komið úr brjóstinu" v={u} set={(x) => { setU(x); setI(false) }} gildi={`${Math.round(GJOF * u)} ml`} />
    <div className="lifrarmaelar"><div><span>Rjómi í mjólkinni</span><i><em style={{ width: `${rjomi(u) * 10}%`, background: '#ffc94a', opacity: 0.7 }} /></i><span><b style={{ color: '#ffc94a' }}>{tala(rjomi(u))}%</b></span></div><div><span>Mjólk eftir</span><i><em style={{ width: `${100 - 67 * u}%`, background: '#fff2d8', opacity: 0.6 }} /></i><span><b style={{ color: '#fff2d8' }}>{Math.round(100 - 67 * u)}%</b></span></div></div>
    <Mal className="smatt">{syn === 'glosin' ? <>Í einni rannsókn drukku börn að meðaltali 11 sinnum á sólarhring, um 76 grömm í hvert sinn. Þau tæmdu brjóstið sjaldnast heldur tóku um tvo þriðju af mjólkinni. Heildarfitan yfir daginn var óháð því hve oft þau drukku. <H r={['kentmj06']} /></> : <>Að kúlurnar losni af veggnum er tilgáta sem byggir meðal annars á rannsóknum á svínum. Talning kúlnanna er hins vegar mæld í konum. <H r={['mizuno09']} /></>}</Mal></>}>
    <Strigi key={syn} horn={HORN[syn]} hlidrun={0.12} min={5} max={90} ljomi={0.2} lysing={syn === 'glosin' ? 'Brjóst í sniði og sjö glös sem fyllast af mjólk með vaxandi rjóma' : 'Mjólkurblaðra í sniði sem tæmist, með fitukúlum á veggnum'}><Suspense fallback={null}>{syn === 'glosin' ? <Glosin u={u} rennur={i} /> : <Bladran u={u} />}</Suspense></Strigi>
  </Leiksvid>
}
