import { Suspense, useMemo, useRef, useState, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Hluti, MJO, Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import type { P3 } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { Leiksvid, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { ENDI, gangz } from './likan'
import { Hryggur, Maena } from './Likon'

const SYNIR = [['himnur', 'Himnurnar'], ['stunga', 'Mænustunga']] as const
type Syn = (typeof SYNIR)[number][0]
/* ---------- Mænuhólkurinn með himnunum, opnaður eins og ermi ---------- */
/** Hólkur með sporöskjulaga þversniði. op er hornið sem vantar og skarð lengist upp. */
function holkur(rx: number, ry: number, y0: number, y1: number, th: number, op: number, bylgja = 0.03) {
  const n = 80, m = 36, P: number[] = [], I: number[] = [], W = 2 * (n + 1)
  for (let j = 0; j <= m; j++) { const t = j / m, y = y0 + (y1 - y0) * t + 0, o = op * (0.35 + 0.65 * t); for (const r of [0, th]) for (let i = 0; i <= n; i++) { const a = -Math.PI / 2 + o + (Math.PI * 2 - o * 2) * (i / n), b = 1 + bylgja * Math.sin(a * 5 + y * 2) * 0.5; P.push(Math.cos(a) * (rx + r) * b, y + (j === m ? 0.06 * Math.sin(a * 7) : 0), -Math.sin(a) * (ry + r) * b) } }
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const a = j * W + i, b = a + W, q = a + n + 1, s = q + W; I.push(a, a + 1, b, a + 1, b + 1, b, q, s, q + 1, q + 1, s, s + 1) }
  for (let j = 0; j < m; j++) for (const i of [0, n]) { const a = j * W + i, q = a + n + 1, b = a + W, s = q + W; if (i) I.push(a, q, b, q, s, b); else I.push(a, b, q, q, b, s) }
  for (const j of [0, m]) for (let i = 0; i < n; i++) { const a = j * W + i, q = a + n + 1; if (j) I.push(a, q, a + 1, q, q + 1, a + 1); else I.push(a, a + 1, q, q, a + 1, q + 1) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g
}
const HIMNUR = [
  { id: 'hord', n: 'Heilahimna, ytri og hörð', heiti: 'Hörð himna', x: 'Ysta og sterkasta himnan. Á milli hennar og beinsins er fita með bláæðum og það bil heitir utanbast.', b: 'Gr 103, 104', litur: '#c9b48a' },
  { id: 'skum', n: 'Skúmhimna', heiti: 'Skúmhimna', x: 'Þunn himna sem leggst upp að þeirri hörðu. Innan við hana er mænuvökvinn og örfínir þræðir ganga þvert yfir hann.', b: 'Gr 103', litur: '#8fd0e8' },
  { id: 'reifa', n: 'Reifahimna', heiti: 'Reifahimna', x: 'Hún er föst við mænuna sjálfa og full af æðum. Á hliðunum myndar hún tennt band sem heldur mænunni í miðjunni.', b: 'Gr 104', litur: '#e88a8a' },
]
function Himnuholkur({ v, setV }: { v: string; setV: (x: string) => void }) {
  const g = useMemo(() => {
    const kj = new THREE.CapsuleGeometry(1, 0.01, 4, 8); kj.dispose()
    const maena = holkur(0.62, 0.48, -3, 2.6, -0.3, 0.001, 0.01), t: THREE.BufferGeometry[] = []
    for (const h of [1, -1]) for (const [a, z] of [[1, -0.26], [0, 0.26]] as const) for (let k = -2; k <= 2; k++) for (let r = 0; r < 5; r++) { const y = k * 1.15 + 0.35, p = [[h * 0.5, y + (r - 2) * 0.13 + 0.12, z * 1.3], [h * 0.8, y + (r - 2) * 0.06 - 0.05, z * 1.05], [h * 1.12, y - 0.25, z * 0.5], [h * 1.45, y - 0.42, 0.02]].map((q) => new THREE.Vector3(q[0], q[1], -q[2])), c = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 20, 0.035, 7); c.userData.a = a; t.push(c) }
    const band = new THREE.Shape(); band.moveTo(0.55, -3); for (let k = 0; k < 5; k++) { const y = -2.55 + k * 1.15; band.lineTo(0.66, y - 0.42); band.quadraticCurveTo(0.72, y - 0.1, 1.13, y); band.quadraticCurveTo(0.72, y + 0.1, 0.66, y + 0.42) } band.lineTo(0.55, 2.4); band.closePath()
    return { maena, t, band: new THREE.ExtrudeGeometry(band, { depth: 0.012, bevelEnabled: false, curveSegments: 14 }), reifa: holkur(0.635, 0.495, -3, 1.7, 0.012, 0.5, 0.01), skum: holkur(1.13, 0.95, -3, 0.9, 0.018, 0.95), hord: holkur(1.2, 1.02, -3, 0.0, 0.06, 1.05) }
  }, [])
  const val = (id: string) => () => setV(id)
  return <group position={[0, 0.1, 0]}>
    <Hluti geo={g.maena} gerd={{ a: '#f2e2c8', b: '#cdb08c', tid: 5, hryf: 0.01 }} />
    {g.t.map((x, i) => <Hluti key={i} geo={x} gerd={{ a: x.userData.a ? '#f07a70' : '#6fb0f0', tid: 6, hryf: 0.01 }} />)}
    {[1, -1].map((h) => <group key={h} scale={[h, 1, 1]}><Hluti geo={g.band} gerd={{ a: '#f0a8a0', b: '#b86a68', tid: 5, hryf: 0.01, tvihlida: true }} valid={v === 'reifa'} onVelja={val('reifa')} /></group>)}
    <Hluti geo={g.reifa} gerd={{ a: '#e88a8a', b: '#a84a50', tid: 5, hryf: 0.01, tvihlida: true }} birta={0.92} valid={v === 'reifa'} onVelja={val('reifa')} />
    <Hluti geo={g.skum} gerd={{ a: '#a8dcee', b: '#5a9ab8', tid: 4, hryf: 0.01, tvihlida: true }} birta={0.5} valid={v === 'skum'} onVelja={val('skum')} />
    <Hluti geo={g.hord} gerd={{ a: '#cdb98e', b: '#8a7450', tid: 5, hryf: 0.02, tvihlida: true }} birta={v === 'hord' ? 1 : 0.94} valid={v === 'hord'} onVelja={val('hord')} />
    <Agnir n={70} litur="#9fe4ff" ljos={0.8} f={(i, t, o) => { const a = slembi(i) * 6.28, r = 0.79 + slembi(i, 1) * 0.24, u = (slembi(i, 2) + t * 0.035 * (i % 2 ? 1 : -1) + 9) % 1; o.position.set(Math.cos(a) * r * 1.05, -2.9 + u * 3.7, Math.sin(a) * r * 0.86); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }}><sphereGeometry args={[0.032, 10, 8]} /></Agnir>
  </group>
}

/* ---------- Nálin ---------- */
const NY = 1.29, LOG: { t: number; n: string; x: ReactNode }[] = [
  { t: 0, n: 'Húðin', x: <>Nálinni er stungið í miðlínu, á milli tveggja hryggtinda í mjóbaki. <H b="Gr 104, 106" /></> },
  { t: 0.24, n: 'Liðbönd á milli tinda', x: <>Nálin fer um böndin sem tengja hryggtindana. Bogarnir skarast ekki í mjóbaki svo þar er bil. <H b="Gr 104" /></> },
  { t: 0.66, n: 'Utanbast', x: <>Rýmið utan við hörðu himnuna. Hér stöðvast nálin þegar deyft er í utanbast og lyfið dreifist að taugarótunum. <H b="Gr 104, 106" /></> },
  { t: 0.8, n: 'Mænuvökvinn', x: <>Nálin er komin í gegnum hörðu himnuna og skúmhimnuna. Vökvinn drýpur út og ræturnar víkja flestar undan oddinum. <H b="Gr 104, 106" /></> },
]
function Nalin({ d }: { d: number }) {
  const r = useRef<THREE.Group>(null), z = useRef(0), g = useMemo(() => { const a = new THREE.CylinderGeometry(0.0085, 0.0085, 1.06, 14), b = new THREE.ConeGeometry(0.0085, 0.05, 14), c = new THREE.CylinderGeometry(0.045, 0.03, 0.16, 20); a.rotateX(Math.PI / 2); a.translate(0, 0, -0.53); b.rotateX(Math.PI / 2); b.translate(0, 0, 0.025); c.rotateX(-Math.PI / 2); c.translate(0, 0, -1.12); return { a, b, c } }, [])
  const mid = gangz(NY), z0 = mid - 1.0
  useFrame((_, dt) => { z.current += (d - z.current) * Math.min(1, dt * 5); if (r.current) r.current.position.set(0, NY + 0.02, z0 + z.current * 1.0) })
  return <><group ref={r}><mesh geometry={g.a}><meshStandardMaterial color="#dfe6ee" metalness={0.9} roughness={0.22} /></mesh><mesh geometry={g.b}><meshStandardMaterial color="#dfe6ee" metalness={0.9} roughness={0.22} /></mesh><mesh geometry={g.c}><meshPhysicalMaterial color="#5fd0ff" roughness={0.2} transparent opacity={0.8} /></mesh>{d > 0.8 && <Agnir n={5} litur="#bfeaff" ljos={0.5} f={(i, t, o) => { const u = (i / 5 + t * 0.35) % 1; o.position.set(0, -u * u * 0.8, -1.2 - 0.02 * u); o.scale.setScalar(0.6 + 0.4 * u) }}><sphereGeometry args={[0.022, 12, 10]} /></Agnir>}</group></>
}
/** Harða himnan sem poki utan um mænu og tagl, og húðin á bakinu. */
function Pokinn({ birta }: { birta: number }) {
  const g = useMemo(() => { const c = new THREE.CatmullRomCurve3(Array.from({ length: 30 }, (_, i) => { const y = 3 - i * 0.1; return new THREE.Vector3(0, y, gangz(y)) })); const t = new THREE.TubeGeometry(c, 90, 0.105, 24); return t }, [])
  const hud = useMemo(() => { const p = new THREE.PlaneGeometry(0.7, 2.6, 16, 30), a = p.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i) + NY; a.setXYZ(i, x, y, gangz(NY) - 0.95 + 0.12 * x * x + 0.05 * Math.exp(-((x / 0.12) ** 2)) + 0.06 * (y - NY) ** 2) } p.computeVertexNormals(); return p }, [])
  return <><Hluti geo={g} gerd={{ a: '#cdb98e', b: '#8a7450', tid: 6, hryf: 0.01, tvihlida: true }} birta={birta} rod={4} /><Hluti geo={hud} gerd={{ a: '#d8a88e', b: '#a8705a', tid: 6, hryf: 0.01, tvihlida: true }} birta={0.3} rod={6} /></>
}
export default function Himnur({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(SYNIR.map((x) => x[0]), 'himnur')), [v, setV] = useState('hord'), [d, setD] = useState(0), V = HIMNUR.find((x) => x.id === v)!, L = [...LOG].reverse().find((x) => d >= x.t)!
  const horn: Horn = syn === 'himnur' ? { fra: [2.8, 2.6, -8.4], a: [0, 0.15, 0] } : { fra: [-3.7, 1.8, -1.1], a: [0, NY, gangz(NY) - 0.42] }
  const nofn: [string, P3, number][] = [['hord', [-0.95, -1.4, -0.85], 110], ['skum', [-0.85, 0.35, -0.72], 110], ['reifa', [-0.3, 1.35, -0.48], 110]]
  return <Leiksvid {...ramma} lykill={syn === 'himnur' ? v : L.n} blad={<><Takkar merki="Sýn" kostir={SYNIR as unknown as [Syn, string][]} gildi={syn} velja={setSyn} />
    {syn === 'himnur' ? <><h2>{V.heiti}</h2><Mal>{V.x} <H b={V.b} /></Mal><Takkar merki="Himna" kostir={HIMNUR.map((x) => [x.id, x.heiti] as [string, string])} gildi={v} velja={setV} /><Mal className="smatt">Himnurnar þrjár halda áfram upp og umlykja líka heilann. Bláu agnirnar sýna vökvann sem mænan flýtur í. <H b="Gr 103" /></Mal></>
      : <><p className="talning">Nálin er í</p><h2>{L.n}</h2><Mal>{L.x}</Mal><Sledi n="Ýta nálinni inn" v={d} set={setD} max={0.93} /><Mal className="smatt">Stungið er neðan við mænuna. Hún endar við annan lendalið en vökvinn nær niður á móts við annan spjaldlið. Þar eru aðeins rætur í vökvanum. <H b="Gr 103, 106" /></Mal></>}</>}>
    <Strigi key={syn} horn={horn} hlidrun={0.12} min={1} max={16} ljomi={0.22} lysing={syn === 'himnur' ? 'Himnurnar utan um mænuna' : 'Mænustunga í mjóbaki'}><Suspense fallback={null}>
      {syn === 'himnur' ? <><Himnuholkur v={v} setV={setV} />{nofn.map(([id, p, h]) => <Merki key={id} position={[-p[0], p[1], p[2]]} hlid={h} texti={HIMNUR.find((x) => x.id === id)!.heiti} flokkur={`lina ${id === v ? 'fremst' : ''}`} onSmell={() => setV(id)} />)}{!MJO && <Merki position={[-0.62, -0.95, -0.5]} hlid={-110} texti="Mænuvökvi" flokkur="lina" />}</>
        : <><Hryggur birtaF={(id) => (/^(l|t1[12])/.test(id) || id === 'spjald' ? 0.42 : id === 'thofar' ? 0.4 : 0)} /><Maena litud={0.7} /><Pokinn birta={0.26} /><Nalin d={d} /><Merki position={[0, ENDI + 0.1, gangz(ENDI)]} hlid={-120} texti="Mænan endar hér" flokkur="lina" />{!MJO && <Merki position={[0, 0.95, gangz(0.95)]} hlid={120} texti="Mænutagl" flokkur="lina" />}</>}
    </Suspense></Strigi>
  </Leiksvid>
}
