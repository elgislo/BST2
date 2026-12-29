import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { pudi } from '../magi/pudi'
import { useMjukt, useVef } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { Leiksvid, mjuk, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { GERD, LITIR, MJO, TAUGAR } from './efni'

/* ---------- Leiðin frá botni kirtils upp á topp totu ---------- */
const RKI = 0.36, RT = 1.35, XT = 2.05, TH = 0.62, YB = -2.7, YT = 3.9, BREIDD = 0.45
/** Yfirborðið frá miðjum kirtilbotni að miðjum totutoppi, fyrir einn helming. */
const LEID = (() => {
  const p: [number, number][] = []; for (let i = 0; i <= 10; i++) { const a = (i / 10) * (Math.PI / 2); p.push([Math.sin(a) * RKI, YB - Math.cos(a) * RKI]) }
  p.push([RKI, -0.75]); for (let i = 1; i <= 10; i++) { const u = i / 10; p.push([RKI + (XT - RT - RKI) * mjuk(0, 1, u), -0.75 + 0.9 * u]) }
  for (let i = 0; i <= 20; i++) { const a = (i / 20) * (Math.PI / 2); p.push([XT - Math.cos(a) * RT, YT + Math.sin(a) * RT]) }
  const l = [0]; for (let i = 1; i < p.length; i++) l.push(l[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); return { p, l, S: l[l.length - 1] }
})()
const S = LEID.S, S0 = 0.92, FASTAR = 2, NM = Math.round((S - S0) / BREIDD), OPID = 0.57 + 1.95 + 0.4
interface Punktur { x: number; y: number; nx: number; ny: number }
/** Staður á yfirborðinu og þverillinn inn í vefinn. */
function a(s: number, o: Punktur) {
  const { p, l } = LEID, q = Math.min(S - 1e-3, Math.max(1e-3, s)); let i = 1; while (l[i] < q) i++
  const u = (q - l[i - 1]) / (l[i] - l[i - 1]), dx = (p[i][0] - p[i - 1][0]) / (l[i] - l[i - 1]), dy = (p[i][1] - p[i - 1][1]) / (l[i] - l[i - 1])
  o.x = p[i - 1][0] + (p[i][0] - p[i - 1][0]) * u; o.y = p[i - 1][1] + (p[i][1] - p[i - 1][1]) * u; o.nx = dy; o.ny = -dx; return o
}
const BIL = 2 * XT, HALF = MJO ? [-1, 0] : [-2, -1, 0, 1]
/** Hver helmingur: miðja kirtils og í hvora átt totan er. */
const HL = HALF.flatMap((k) => [{ c: k * BIL + (MJO ? XT : XT), s: 1 }, { c: k * BIL + (MJO ? XT : XT) + BIL, s: -1 }])
/** Horn í kringum ás kirtils eða totu. Fyrsta röðin er í skurðfletinum. */
const HORN_K = [0, 0.27, 0.5], DAGAR = 5, FERD = 22
type Syn = 'frumur' | 'vokvi' | 'kolera'
type Teg = 'stofn' | 'paneth' | 'bikar' | 'fruma'
const erBikar = (i: number, r: number, h: number) => (i * 7 + r * 5 + h * 3) % 9 === 2
function Frumur({ syn, valin, setValin }: { syn: Syn; valin: number; setValin: (n: number) => void }) {
  const NR = HORN_K.length, N = HL.length * NR * (NM + FASTAR), T0 = useRef(0), f = useMemo(() => pudi((u, v, w, p) => { p.set(u * BREIDD * 0.51, -(v + 1) * 0.5 * TH, w * 0.23) }), []), m = useVef({ a: '#ffffff', b: '#c9a8a4', tid: 2.6, hryf: 0.02, gljai: 0.8 }), k = useVef(GERD.kjarni)
  const A = useRef<THREE.InstancedMesh>(null), K = useRef<THREE.InstancedMesh>(null), G = useRef<THREE.Group>(null), dagur = useRef(0), o = useMemo(() => new THREE.Object3D(), []), q = useMemo<Punktur>(() => ({ x: 0, y: 0, nx: 0, ny: 0 }), []), c = useMemo(() => ({ ung: new THREE.Color('#8fe08a'), full: new THREE.Color('#f0b4a0'), gomul: new THREE.Color('#a08c94'), stofn: new THREE.Color('#5fd46a'), paneth: new THREE.Color('#c86ad0'), bikar: new THREE.Color('#8fd4dc'), val: new THREE.Color(TAUGAR), l: new THREE.Color() }), [])
  useFrame((_, dt) => {
    T0.current += Math.min(dt, 0.05); if (!A.current || !K.current) return
    const fasi = (T0.current / FERD) * NM; let i = 0, synd = false
    HL.forEach((h, hi) => { for (let r = 0; r < NR; r++) for (let j = 0; j < NM + FASTAR; j++, i++) {
      const fast = j < FASTAR, u = fast ? 0 : (((j - FASTAR + fasi + r * 0.5 + hi * 0.37) % NM) + NM) % NM, s = fast ? 0.2 + j * 0.45 : S0 + (u / NM) * (S - S0), t: Teg = fast ? (j ? 'paneth' : 'stofn') : erBikar(j, r, hi) && u > 3 ? 'bikar' : 'fruma'
      a(s, q); let x = q.x, y = q.y, z = 0, sk = 1, ry = 0
      if (r) { // Aftari raðir snúast um ás kirtilsins eða totunnar.
        const w = HORN_K[r] * Math.PI; if (s < OPID) { x = q.x * Math.cos(w); z = -(q.x + 0.02) * Math.sin(w); ry = w } else { x = XT - (XT - q.x) * Math.cos(w); z = -(XT - q.x) * Math.sin(w); ry = -w }
        sk = 1 - 0.95 * (1 - mjuk(0.1, 0.5, Math.abs(s - OPID)))
        if (r === 2 && h.s < 0) sk = 0
      }
      const los = mjuk(S - 0.55, S, s); if (los && !fast) { y += los * 1.1; x += los * 0.35 * (slembi(j, hi) - 0.8); sk *= 1 - mjuk(0.55, 1, los) }
      if (!fast) sk *= mjuk(0, 0.9, u)
      o.position.set(h.c + h.s * x, y, z); const hx = h.s * q.nx, hy = q.ny
      // Fruman snýr yfirborðinu að holinu. Aftari raðir snúast líka um lóðrétta ásinn.
      o.rotation.set(0, h.s * ry, Math.atan2(-hy, -hx) - Math.PI / 2, 'YXZ'); o.scale.set(sk, sk, sk * (r ? 1.25 : 1)); o.updateMatrix(); A.current!.setMatrixAt(i, o.matrix)
      const v = i === valin && !fast; if (v) { synd = true; dagur.current = (u / NM) * DAGAR; G.current?.position.set(h.c + h.s * (x + q.nx * TH * 0.5), y + q.ny * TH * 0.5, 0.3) }
      c.l.copy(t === 'stofn' ? c.stofn : t === 'paneth' ? c.paneth : t === 'bikar' ? c.bikar : c.ung); if (t === 'fruma') { c.l.lerp(c.full, mjuk(0.05, 0.42, u / NM)); c.l.lerp(c.gomul, mjuk(0.86, 1, u / NM) * 0.7) } if (v) c.l.copy(c.val).multiplyScalar(1.5)
      A.current!.setColorAt(i, c.l)
      o.position.x += hx * TH * 0.62; o.position.y += hy * TH * 0.62; o.position.z += r ? 0 : 0.17; if (r) o.scale.setScalar(0); o.updateMatrix(); K.current!.setMatrixAt(i, o.matrix)
    } })
    A.current.instanceMatrix.needsUpdate = true; K.current.instanceMatrix.needsUpdate = true; if (A.current.instanceColor) A.current.instanceColor.needsUpdate = true
    if (G.current) G.current.visible = synd
  })
  const smella = (e: ThreeEvent<MouseEvent>) => { if (e.delta < 6 && e.instanceId !== undefined && e.instanceId % (NM + FASTAR) >= FASTAR && syn === 'frumur') { e.stopPropagation(); setValin(e.instanceId) } }
  return <><instancedMesh ref={A} args={[f, m, N]} frustumCulled={false} onClick={smella} onPointerOver={() => { document.body.style.cursor = 'pointer' }} onPointerOut={() => { document.body.style.cursor = '' }} />
    <instancedMesh ref={K} args={[undefined, k, N]} frustumCulled={false} raycast={() => null}><sphereGeometry args={[0.115, 18, 14]} /></instancedMesh>
    <group ref={G} visible={false}><Merki position={[0, 0, 0]} hlid={50} texti="Dagur 1" flokkur="lina fremst i-leik" breyta={(e) => { const t = `Dagur ${Math.min(DAGAR, 1 + Math.floor(dagur.current))}`; if (e.textContent !== t) e.textContent = t }} /></group></>
}
/** Vefurinn innan við frumurnar: kjarni totanna og bandvefurinn í kringum kirtlana. */
function Vefur() {
  const g = useMemo(() => {
    const s = new THREE.Shape(), q: Punktur = { x: 0, y: 0, nx: 0, ny: 0 }, P: [number, number][] = []
    for (const h of [...HL].sort((x, y) => x.c + x.s * 0.1 - (y.c + y.s * 0.1))) { const l: [number, number][] = []; for (let i = 0; i <= 60; i++) { a((i / 60) * S, q); l.push([h.c + h.s * Math.min(XT, q.x + q.nx * TH * 0.97), q.y + q.ny * TH * 0.97]) } if (h.s < 0) l.reverse(); P.push(...l) }
    s.moveTo(P[0][0], -4.6); for (const p of P) s.lineTo(p[0], p[1]); s.lineTo(P[P.length - 1][0], -4.6); s.closePath()
    const e = new THREE.ExtrudeGeometry(s, { depth: 0.3, bevelEnabled: false }); e.translate(0, 0, -0.42); return e
  }, []), m = useVef({ a: '#c4605c', b: '#7c2c38', tid: 1.4, hryf: 0.05, gljai: 0.35 }), w = MJO ? 9 : 17.4
  return <><mesh geometry={g} material={m} raycast={() => null} /><mesh position={[MJO ? 0 : 0, -3.1, -1.9]} material={m} raycast={() => null}><boxGeometry args={[w, 5.4, 1.4]} /></mesh></>
}
const KIRTLAR = [...new Set(HL.map((h) => h.c))]
/** Vatn og klóríð úr kirtlunum. up segir hve stór hluti er tekinn upp aftur á totunum. */
function Vokvi({ syn, lausn }: { syn: Syn; lausn: boolean }) {
  const magn = useMjukt(syn === 'frumur' ? 0 : syn === 'vokvi' ? 0.26 : 1, 1.4), up = useMjukt(syn === 'kolera' ? (lausn ? 0.5 : 0.14) : 1, 1.4), n = MJO ? 170 : 420
  const ferd = (i: number, t: number, p: THREE.Object3D, r: number) => {
    if (slembi(i, 1) > magn.current) return false
    const u = (slembi(i) + t * (syn === 'kolera' ? 0.13 : 0.075)) % 1, c = KIRTLAR[i % KIRTLAR.length], s = slembi(i, 2) < 0.5 ? -1 : 1, inn = slembi(i, 3) < up.current, yx = inn ? 0.6 + slembi(i, 4) * 3.6 : 7.6, L = THREE.MathUtils.lerp, v = mjuk(0, 0.35, u), w = mjuk(0.3, inn ? 0.72 : 1, u), x = inn ? mjuk(0.68, 1, u) : 0, br = 0.12 + 0.28 * w
    p.position.set(c + s * (br * (0.3 + slembi(i, 5)) + x * 1.5) + 0.05 * Math.sin(t * 2 + i), L(L(YB, -0.2, v), yx, w), 0.12 + 0.5 * slembi(i, 6) * w); p.scale.setScalar(r * Math.min(1, u * 9, (1 - u) * 6))
  }
  return <><Agnir n={n} litur={LITIR.vatn} ljos={0.55} r={0.075} f={(i, t, p) => ferd(i, t, p, 1)} /><Agnir n={n >> 1} litur={LITIR.cl} ljos={0.6} r={0.06} f={(i, t, p) => ferd(i + 900, t, p, 1)} /></>
}
const TXT: Record<Syn, { h: string; x: string; b: string; r?: string[] }> = {
  frumur: { h: 'Ný þekja á fimm dögum', x: 'Stofnfrumur neðst í kirtlunum skipta sér stöðugt. Dætur þeirra ýtast upp hliðina á totunni, þroskast á leiðinni og losna af toppnum eftir þrjá til sex daga.', b: 'Al 706–708; Gu 787' },
  vokvi: { h: 'Vökvi í hringferð', x: 'Kirtlarnir gefa frá sér nær tvo lítra af vökva á dag. Toturnar taka hann jafnóðum upp aftur. Næringarefnin leysast í honum og fylgja með.', b: 'Gu 786, 787, 796' },
  kolera: { h: 'Kólera opnar allar flóðgáttir', x: 'Eitur kólerubakteríunnar opnar klóríðgöngin í kirtilfrumunum. Klóríð streymir út, natríum og vatn fylgja á eftir. Fimm til tíu lítrar geta tapast á dag og toturnar hafa ekki undan.', b: 'Gu 796' },
}
export default function Endurnyjun({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['frumur', 'vokvi', 'kolera'] as const, 'frumur')), [valin, setValin] = useState(-1), [lausn, setLausn] = useState(false), t = TXT[syn]
  useEffect(() => { if (syn !== 'kolera') setLausn(false); if (syn !== 'frumur') setValin(-1) }, [syn])
  const merkja = () => setValin((HL.findIndex((h) => h.s === 1 && h.c === (MJO ? KIRTLAR[0] : -XT)) * HORN_K.length) * (NM + FASTAR) + FASTAR + Math.floor(Math.random() * NM))
  const HORN: Horn = MJO ? { fra: [2.4, 2, 31], a: [1.2, -1.2, 0] } : { fra: [1.6, 2.4, 19.5], a: [0, 0.9, 0] }
  const blad = <><Takkar merki="Sýn" kostir={[['frumur', 'Frumurnar'], ['vokvi', 'Vökvinn'], ['kolera', 'Kólera']]} gildi={syn} velja={setSyn} />{syn === 'frumur' && <Mal className="smatt">Fullþroska frumurnar á totunum geta ekki skipt sér. Þær eldast og losna og því þarf sífellt nýjar. Þess vegna grær slímhúðin líka hratt ef hún særist. <H b="Al 705; Gu 787" /></Mal>}<h2>{t.h}</h2><Mal>{t.x} <H b={t.b} /></Mal>
    {syn === 'frumur' && <><ul className="lykill i-rod">{([['#5fd46a', 'Stofnfruma'], ['#c86ad0', 'Paneth-fruma'], ['#8fd4dc', 'Bikarfruma'], ['#f0b4a0', 'Þarmafruma']]).map(([c, n]) => <li key={n}><i style={{ background: c }} />{n}</li>)}</ul><div className="takkar"><button type="button" className="adal" onClick={merkja}>Merkja frumu</button></div><Mal className="smatt">Smelltu á frumu og fylgdu henni upp. Paneth-frumurnar fara hvergi. Þær sitja við botninn og losa efni sem drepa bakteríur. <H b="Al 707; Ja 517" /></Mal></>}
    {syn === 'kolera' && <><div className="takkar"><button type="button" className="adal" aria-pressed={lausn} onClick={() => setLausn(!lausn)}>{lausn ? 'Taka lausnina burt' : 'Gefa sykur- og saltlausn'}</button></div><Mal className="smatt">{lausn ? <>Natríum og glúkósi fara enn saman inn í frumurnar á totunum og vatnið eltir. Lausnin bætir upp tapið þótt niðurgangurinn sjálfur minnki lítið. <H b="Gu 795" r={['cheuvront21']} /></> : <>Vökvinn skolar bakteríunum burt en tapið sjálft er það sem drepur. Blóðið minnkar og fólk getur farið í lost og dáið á nokkrum dögum. Án meðferðar deyr allt að helmingur en nær enginn ef vökvinn og söltin eru bætt upp og sýklalyf gefin. <H b="Gu 279, 796, 802" /></>}</Mal></>}</>
  return <Leiksvid {...ramma} lykill={`${syn}${lausn}`} blad={blad}><Strigi horn={HORN} hlidrun={0.12} lysing="Þarmatotur og kirtlar í þversniði"><Suspense fallback={null}><Vefur /><Frumur syn={syn} valin={valin} setValin={setValin} /><Vokvi syn={syn} lausn={lausn} />
    <Merki position={[MJO ? 0 : 0, 3.2, 0.2]} texti="Þarmatota" flokkur="daufur" /><Merki position={[-XT, -3.95, 0.2]} texti="Kirtill" flokkur="daufur" /></Suspense></Strigi></Leiksvid>
}
