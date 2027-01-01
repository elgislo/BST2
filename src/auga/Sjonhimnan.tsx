import { useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Takkar, undirslod, type Rammi } from '../lifur/efni'
import { useMjukt, useTimi } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { Leiksvid, mjuk, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { vefjaefni } from '../svid/vefur'
import { MJO } from './Auga'
import './auga.css'

type Syn = 'jadar' | 'grof' | 'blettur'
type Lag = 'litar' | 'nemar' | 'tvi' | 'hnod' | 'hlidar'
const LOG: Record<Lag, { n: string; x: string; b: string; r?: string[] }> = {
  hnod: { n: 'Hnoðfrumur', x: 'Einu frumurnar hér sem senda alltaf boðspennur. Símar þeirra liggja efst, safnast saman og verða að sjóntaug.', b: 'Gu 617, 619' },
  tvi: { n: 'Tvískautafrumur', x: 'Þær bera boðin frá ljósnemunum til hnoðfrumnanna. Sumar örvast þegar ljós fellur á nemana en aðrar hamlast.', b: 'Gu 617, 618' },
  hlidar: { n: 'Láréttar frumur', x: 'Þær tengja ljósnema til hliðar og hamla nágrönnunum. Þess vegna skerpast brúnir þar sem ljóst mætir dökku.', b: 'Gu 618, 620' },
  nemar: { n: 'Stafir og keilur', x: 'Ljósnemarnir sjálfir. Um 92 milljónir stafa greina ljós í rökkri og um 4,6 milljónir keilna greina liti og smáatriði.', b: 'Gu 609, 619', r: ['curcio90'] },
  litar: { n: 'Litarþekja', x: 'Svarta litarefnið gleypir ljósið sem fer fram hjá nemunum, svo það endurkastist ekki um augað. Hér er líka A-vítamín í geymslu.', b: 'Gu 609, 611, 612' },
}
const W = 4.7, DZ = 1.75, Y = { sim: 3.0, hnod: 2.25, tvi: 0.72, hlid: 0.02, kjarni: -0.62, innri: -1.35, ytri: -2.35, litar: -3.1 }
interface Nemi { x: number; z: number; keila: number; r: number }
/** Gryfjan í miðjunni: innri lögin færast til hliðar og yfirborðið sígur. */
const ryma = (x: number, f: number, k: number) => { const d = Math.abs(x), s = Math.sign(x) || 1; return s * (d + f * k * 2.3 * Math.exp(-d * 0.55)) }
const dyfi = (x: number, f: number) => f * 1.9 * Math.exp(-((x / 1.55) ** 2))
function Frumur({ grof, lag, ljos }: { grof: boolean; lag: Lag | null; ljos: () => number }) {
  const f = useMjukt(grof ? 1 : 0, 2.2)
  const nemar = useMemo(() => { const u: Nemi[] = []; const s = 0.235; for (let j = 0; j < 15; j++) for (let i = 0; i < 40; i++) { const x = -W + 0.15 + i * s + (j % 2) * s * 0.5, z = -DZ + 0.12 + j * s * 1.02; if (x > W - 0.1 || z > DZ - 0.05) continue; u.push({ x: x + (slembi(i, j) - 0.5) * 0.05, z: z + (slembi(j, i + 3) - 0.5) * 0.05, keila: (i * 3 + j * 5) % 11 === 0 ? 1 : 0, r: slembi(i * 41 + j, 2) }) } return u }, [])
  const tvi = useMemo(() => Array.from({ length: 130 }, (_, i) => ({ x: (slembi(i, 1) - 0.5) * 2 * (W - 0.15), z: (slembi(i, 2) - 0.5) * 2 * (DZ - 0.12), y: (slembi(i, 3) - 0.5) * 0.7 })), []), hnod = useMemo(() => Array.from({ length: 26 }, (_, i) => ({ x: -W + 0.35 + ((i % 13) / 12) * (2 * W - 0.7) + (slembi(i, 4) - 0.5) * 0.3, z: (i < 13 ? -0.75 : 0.75) + (slembi(i, 5) - 0.5) * 1.1, r: 0.21 + 0.09 * slembi(i, 6) })), []), hlid = useMemo(() => Array.from({ length: 14 }, (_, i) => ({ x: -W + 0.5 + (i / 13) * (2 * W - 1), z: (slembi(i, 7) - 0.5) * 2.6 })), [])
  const E = useMemo(() => ({ stafur: vefjaefni({ a: '#b98ad8', b: '#7a4aa0', tid: 3, hryf: 0.01 }), kjarni: vefjaefni({ a: '#7a86d8', b: '#4a50a0', tid: 5, hryf: 0.01 }), keila: vefjaefni({ a: '#ffb45a', b: '#d87a2c', tid: 3, hryf: 0.01 }), tvi: vefjaefni({ a: '#5ac8b8', b: '#2c8a80', tid: 5, hryf: 0.01 }), hnod: vefjaefni({ a: '#f0d068', b: '#c09030', tid: 4, hryf: 0.012 }), hlid: vefjaefni({ a: '#ff7a8a', b: '#c04058', tid: 5, hryf: 0.01 }), litar: vefjaefni({ a: '#4a3028', b: '#150c0a', tid: 7, hryf: 0.03, gljai: 0.4 }), aeda: vefjaefni({ a: '#a83c34', b: '#6a1c1c', tid: 4, hryf: 0.02 }) }), [])
  const K = { stafur: 'nemar', kjarni: 'nemar', keila: 'nemar', tvi: 'tvi', hnod: 'hnod', hlid: 'hlidar', litar: 'litar', aeda: '' } as const, lit = useMemo(() => Object.fromEntries(Object.entries(E).map(([k, m]) => [k, m.color.clone()])), [E])
  const R = { ytri: useRef<THREE.InstancedMesh>(null), keila: useRef<THREE.InstancedMesh>(null), innri: useRef<THREE.InstancedMesh>(null), kj: useRef<THREE.InstancedMesh>(null), tvi: useRef<THREE.InstancedMesh>(null), hn: useRef<THREE.InstancedMesh>(null), hl: useRef<THREE.InstancedMesh>(null), lt: useRef<THREE.InstancedMesh>(null) }, thr = { nemi: useRef<THREE.InstancedMesh>(null), tvi: useRef<THREE.InstancedMesh>(null), hn: useRef<THREE.InstancedMesh>(null), hl: useRef<THREE.InstancedMesh>(null) }
  const g = useMemo(() => ({ sivalt: new THREE.CapsuleGeometry(1, 1, 5, 12), keila: new THREE.CylinderGeometry(0.35, 1, 1, 14), kula: new THREE.SphereGeometry(1, 18, 14), lina: new THREE.CylinderGeometry(1, 1, 1, 7, 1, true), litar: new THREE.CylinderGeometry(1, 1, 1, 6) }), []), v = useMemo(() => ({ o: new THREE.Object3D(), d: new THREE.Vector3(), a: new THREE.Vector3(), b: new THREE.Vector3(), up: new THREE.Vector3(0, 1, 0) }), []), fyrri = useRef(-1)
  const lina = (m: THREE.InstancedMesh, i: number, ax: number, ay: number, az: number, bx: number, by: number, bz: number, r: number) => { v.a.set(ax, ay, az); v.b.set(bx, by, bz); const l = v.d.subVectors(v.b, v.a).length(); v.o.position.copy(v.a).add(v.b).multiplyScalar(0.5); v.o.quaternion.setFromUnitVectors(v.up, v.d.divideScalar(l || 1)); v.o.scale.set(r, l, r); v.o.updateMatrix(); m.setMatrixAt(i, v.o.matrix) }
  const setja = (m: THREE.InstancedMesh, i: number, x: number, y: number, z: number, sx: number, sy = sx, sz = sx) => { v.o.position.set(x, y, z); v.o.quaternion.identity(); v.o.scale.set(sx, sy, sz); v.o.updateMatrix(); m.setMatrixAt(i, v.o.matrix) }
  useFrame((_, dt) => {
    const k = Math.min(1, dt * 6), q = f.current, p = ljos()
    for (const n in E) { const m = E[n as keyof typeof E], virkt = !lag || K[n as keyof typeof K] === lag; m.color.lerp(v_c.copy(lit[n]).multiplyScalar(virkt ? 1 : 0.22), k); m.emissive.copy(lit[n]); const l = K[n as keyof typeof K], bylgja = p <= 0 ? 0 : l === 'nemar' ? mjuk(1.1, 1.4, p) * (1 - mjuk(1.8, 2.4, p)) : l === 'tvi' ? mjuk(1.8, 2.1, p) * (1 - mjuk(2.5, 3, p)) : l === 'hnod' ? mjuk(2.5, 2.8, p) * (1 - mjuk(3.8, 4.4, p)) : 0; m.emissiveIntensity += ((lag && virkt ? 0.16 : 0.02) + bylgja * 0.85 - m.emissiveIntensity) * k }
    if (Math.abs(q - fyrri.current) < 0.002 || !R.ytri.current) return; fyrri.current = q
    let a = 0, b = 0, c = 0; const Ri = R as Record<string, React.RefObject<THREE.InstancedMesh>>, T = thr as unknown as Record<string, React.RefObject<THREE.InstancedMesh>>
    nemar.forEach((n, i) => {
      const inni = q * (1 - mjuk(0.9, 1.7, Math.abs(n.x))), keila = n.keila === 1 || inni > 0.5, gr = 1 - 0.36 * inni, ry = (keila && inni < 0.5 ? 0.125 : 0.078) * gr, kx = ryma(n.x, q, 0.5), ky = Y.kjarni + (n.r - 0.5) * 0.7 - 0.12 * q * Math.exp(-n.x * n.x)
      // ytri liður, innri liður og kjarni hvers ljósnema
      if (keila) { setja(Ri.keila.current, b++, n.x, Y.ytri + 0.12 - 0.12 * inni, n.z, ry, inni > 0.5 ? 1.15 : 0.72, ry); setja(R.ytri.current!, a++, 0, -50, 0, 0) } else { setja(Ri.keila.current, b++, 0, -50, 0, 0); setja(R.ytri.current!, a++, n.x, Y.ytri - 0.02, n.z, ry, 0.92, ry) }
      setja(Ri.innri.current, c++, n.x, Y.innri - 0.05, n.z, ry * 1.12, 0.42, ry * 1.12); setja(Ri.kj.current, i, kx, ky, n.z, 0.1)
      lina(T.nemi.current, i * 2, n.x, Y.innri + 0.2, n.z, kx, ky, n.z, 0.022); lina(T.nemi.current, i * 2 + 1, kx, ky, n.z, ryma(n.x, q, 0.8), Y.hlid + 0.05, n.z, 0.02)
    })
    tvi.forEach((n, i) => { const x = ryma(n.x, q, 1), y = Y.tvi + n.y - dyfi(x, q) * 0.4; setja(Ri.tvi.current, i, x, y, n.z, 0.115, 0.15, 0.115); lina(T.tvi.current, i * 2, ryma(n.x, q, 0.8), Y.hlid + 0.08, n.z, x, y, n.z, 0.022); const h = hnod[i % hnod.length], hx = ryma(h.x, q, 1.05), nae = Math.abs(hx - x) < 1.3; lina(T.tvi.current, i * 2 + 1, x, y, n.z, nae ? x + (hx - x) * 0.7 : x + (slembi(i, 8) - 0.5) * 0.4, Y.hnod - 0.35 - dyfi(x, q) * 0.8, nae ? n.z + (h.z - n.z) * 0.6 : n.z, 0.022) })
    hnod.forEach((n, i) => { const x = ryma(n.x, q, 1.05), y = Y.hnod - dyfi(x, q); setja(Ri.hn.current, i, x, y, n.z, n.r, n.r * 0.85, n.r); for (let j = 0; j < 4; j++) lina(T.hn.current, i * 6 + j, x, y, n.z, x + (slembi(i, j + 10) - 0.5) * 1.3, y - 0.5 - 0.12 * slembi(i, j), n.z + (slembi(i, j + 20) - 0.5) * 0.8, 0.028); const ve = n.x < 0 && q > 0.4 ? -1 : 1, yf = (u: number) => Y.sim - dyfi(u, q) * 1.12 + 0.05 * (i % 3); lina(T.hn.current, i * 6 + 4, x, y, n.z, x + 0.3 * ve, yf(x + 0.3 * ve), n.z, 0.035); lina(T.hn.current, i * 6 + 5, x + 0.3 * ve, yf(x + 0.3 * ve), n.z, ve * (W + 0.1), Y.sim + 0.05 * (i % 3), n.z, 0.035) })
    hlid.forEach((n, i) => { const x = ryma(n.x, q, 0.9); setja(Ri.hl.current, i, x, Y.hlid + 0.16, n.z, 0.16, 0.09, 0.13); for (let j = 0; j < 6; j++) { const w = (j / 6) * Math.PI * 2 + slembi(i, j); lina(T.hl.current, i * 6 + j, x, Y.hlid + 0.16, n.z, x + Math.cos(w) * 0.62, Y.hlid - 0.02, Math.max(-DZ, Math.min(DZ, n.z + Math.sin(w) * 0.62)), 0.02) } })
    if (R.lt.current) { let i = 0; for (let j = 0; j < 9; j++) for (let e = 0; e < 23; e++) { setja(R.lt.current, i, -W + 0.2 + e * 0.415 + (j % 2) * 0.207, Y.litar + 0.02 * slembi(i, 3), -DZ + 0.2 + j * 0.37, 0.225, 0.34, 0.225); i++ } R.lt.current.instanceMatrix.needsUpdate = true }
    for (const r of [...Object.values(R), ...Object.values(thr)]) if (r.current) r.current.instanceMatrix.needsUpdate = true
  })
  const n = nemar.length, I = ({ r, g: gg, m, n: k }: { r: React.RefObject<THREE.InstancedMesh | null>; g: THREE.BufferGeometry; m: THREE.Material; n: number }) => <instancedMesh ref={r} args={[gg, m, k]} frustumCulled={false} raycast={() => null} />
  return <group>
    {I({ r: R.ytri, g: g.sivalt, m: E.stafur, n })}{I({ r: R.keila, g: g.keila, m: E.keila, n })}{I({ r: R.innri, g: g.sivalt, m: E.kjarni, n })}{I({ r: R.kj, g: g.kula, m: E.kjarni, n })}{I({ r: thr.nemi, g: g.lina, m: E.kjarni, n: n * 2 })}
    {I({ r: R.tvi, g: g.kula, m: E.tvi, n: tvi.length })}{I({ r: thr.tvi, g: g.lina, m: E.tvi, n: tvi.length * 2 })}{I({ r: R.hn, g: g.kula, m: E.hnod, n: hnod.length })}{I({ r: thr.hn, g: g.lina, m: E.hnod, n: hnod.length * 6 })}{I({ r: R.hl, g: g.kula, m: E.hlid, n: hlid.length })}{I({ r: thr.hl, g: g.lina, m: E.hlid, n: hlid.length * 6 })}
    {I({ r: R.lt, g: g.litar, m: E.litar, n: 207 })}
    <mesh position={[0, Y.litar - 0.52, 0]} material={E.aeda}><boxGeometry args={[2 * W + 0.1, 0.62, 2 * DZ + 0.1]} /></mesh>
  </group>
}
const v_c = new THREE.Color()
/** Ljós kemur að ofan og fer í gegnum öll lögin áður en það hittir nemana. */
function Ljosfall({ t, grof }: { t: () => number; grof: boolean }) {
  return <Agnir n={70} litur="#fff2b0" r={0.05} ljos={2.2} f={(i, _t, o) => { const u = t() * 5.2 - slembi(i, 3) * 1.6; if (t() <= 0 || u < 0) return false; const y = 5.4 - u, b = grof ? 0.9 : 3.8, x = (slembi(i, 1) - 0.5) * 2 * b, z = (slembi(i, 2) - 0.5) * 2.6 + 0.3; if (y < Y.ytri + 0.3 * slembi(i, 6)) return false; o.position.set(x, y, z); o.scale.set(0.7, 2.6, 0.7) }} />
}
/** Blindi bletturinn fundinn með eigin auga: krossinn er kyrr og punkturinn færist út. */
function Blettprof({ bil, vinstra }: { bil: number; vinstra: boolean }) {
  const s = vinstra ? -1 : 1, x = useMjukt(s * (bil - 0.5) * 6, 14), r = useRef<THREE.Mesh>(null)
  useFrame(() => { if (r.current) r.current.position.x = x.current })
  return <group><mesh position={[-3 * s, 0, 0]}><boxGeometry args={[0.36, 0.07, 0.02]} /><meshBasicMaterial color="#fff" /></mesh><mesh position={[-3 * s, 0, 0]}><boxGeometry args={[0.07, 0.36, 0.02]} /><meshBasicMaterial color="#fff" /></mesh><mesh ref={r}><circleGeometry args={[0.17, 40]} /><meshBasicMaterial color="#ffc64a" /></mesh></group>
}
const HORN: Record<Syn, Horn> = { jadar: { fra: MJO ? [3.4, 1.6, 24] : [4.6, 3.4, 17.6], a: MJO ? [0, -2.2, 0] : [0.5, -0.3, 0] }, grof: { fra: MJO ? [1.4, 3, 24] : [1.6, 4.8, 17.6], a: MJO ? [0, -2.2, 0] : [0.5, -0.3, 0] }, blettur: { fra: [0, MJO ? -2 : 0, MJO ? 17.5 : 13], a: [0, MJO ? -2 : 0, 0] } }
export default function Sjonhimnan({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['jadar', 'grof', 'blettur'] as const, 'jadar')), [lag, setLag] = useState<Lag | null>(null), [skot, setSkot] = useState(0), [bil, setBil] = useState(0.2), [vinstra, setVinstra] = useState(false)
  const velja = (s: Syn) => { setSyn(s); setLag(null); setSkot(0) }
  const blad = <><Takkar merki="Sýn" kostir={[['jadar', 'Lögin'], ['grof', 'Miðgrófin'], ['blettur', 'Blindi bletturinn']]} gildi={syn} velja={velja} />
    {syn === 'blettur' ? <><h2>Finndu þinn eigin blinda blett</h2><Mal>Lokaðu {vinstra ? 'hægra' : 'vinstra'} auganu og horfðu stíft á krossinn með hinu. Dragðu punktinn hægt út á við. Á einum stað hverfur hann alveg. <H b="Gu 627" /></Mal>
      <div className="styrkur"><label><span>Færa punktinn</span><input type="range" min={0} max={1} step={0.002} value={vinstra ? 1 - bil : bil} onChange={(e) => setBil(vinstra ? 1 - +e.target.value : +e.target.value)} /></label></div>
      <div className="takkar"><button type="button" onClick={() => setVinstra(!vinstra)}>Prófa {vinstra ? 'hægra' : 'vinstra'} augað</button></div>
      <Mal className="smatt">Bletturinn er um 15 gráðum utan við það sem þú horfir á. Þar fer sjóntaugin út og hvorki stafir né keilur eru til staðar. Ef punkturinn hverfur ekki skaltu færa þig nær skjánum eða lengra frá. <H b="Gu 627; Gr 951" /></Mal></>
      : <><h2>{lag ? LOG[lag].n : syn === 'jadar' ? 'Sjónhimnan snýr öfugt' : 'Þar sem sjónin er skörpust'}</h2>
        <Mal>{lag ? LOG[lag].x : syn === 'jadar' ? 'Hér verður ljós að taugaboðum. Það kemur að ofan og þarf að fara í gegnum öll hin lögin áður en það hittir ljósnemana neðst. Boðin fara svo sömu leið til baka. Sendu ljós og sjáðu það gerast.' : 'Í miðgrófinni hafa innri lögin færst til hliðar svo ljósið kemst beint að keilunum. Þær eru grannar, þétt pakkaðar og næstum engir stafir eru á milli þeirra.'} <H b={lag ? LOG[lag].b : 'Gu 609'} r={lag ? LOG[lag].r : undefined} /></Mal>
        <Takkar merki="Frumugerð" kostir={Object.entries(LOG).map(([k, l]) => [k as Lag, l.n])} gildi={lag} velja={(l) => setLag(l === lag ? null : l)} />
        <div className="takkar"><button type="button" className="adal" onClick={() => { setLag(null); setSkot((x) => x + 1) }}>Senda ljós</button></div>
        <Mal className="smatt">{syn === 'jadar' ? 'Úti á jaðri senda allt að 200 stafir boð í sömu símaþræðina. Þess vegna er jaðarinn næmur í myrkri en sér illa smáatriði.' : 'Hér eru um 35.000 keilur og næstum ein hnoðfruma fyrir hverja þeirra. Þess vegna nærðu að lesa þetta.'} <H b="Gu 619" /></Mal></>}</>
  return <Leiksvid {...ramma} lykill={`${syn}${lag}`} blad={blad}>
    <Strigi horn={HORN[syn]} hlidrun={0.13} min={syn === 'blettur' ? 13 : 3} max={50} lysing="Lög sjónhimnunnar">
      {syn === 'blettur' ? <Blettprof bil={bil} vinstra={vinstra} /> : <Tjald skot={skot} grof={syn === 'grof'} lag={lag} />}
    </Strigi>
  </Leiksvid>
}
function Tjald({ skot, grof, lag }: { skot: number; grof: boolean; lag: Lag | null }) {
  const t = useTimi(skot), f = () => (skot ? t.current : 0)
  return <><Frumur grof={grof} lag={lag} ljos={f} /><Ljosfall t={f} grof={grof} />{!lag && <><Merki position={[W, Y.sim + 0.05, 1.2]} hlid={24} texti="Símar að sjóntaug" flokkur="lina" /><Merki position={[W - 0.1, Y.hnod - 0.1, 1.4]} hlid={24} texti="Hnoðfrumur" flokkur="lina" /><Merki position={[W - 0.1, Y.tvi, 1.5]} hlid={24} texti="Tvískautafrumur" flokkur="lina" /><Merki position={[W - 0.1, Y.ytri + 0.1, 1.6]} hlid={24} texti="Stafir og keilur" flokkur="lina" /><Merki position={[W - 0.1, Y.litar, 1.6]} hlid={24} texti="Litarþekja" flokkur="lina" /></>}</>
}

/* Senurnar eru líka notaðar í símaútgáfunni, src/simi. */
export { Blettprof, dyfi, ryma, W as HIMNUBREIDD, HORN as HIMNUHORN, type Lag, LOG, Tjald }
