import { useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { ror, Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useMjukt } from '../sjukdomar/Senur'
import { glerefni, Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { glas, MJO, Snidauga } from './Auga'
import './auga.css'
import { AUGA, HORN_X, MM, Snid, type P2 } from './form'
import { Geislar } from './Geislar'
import { D, metrar, stilla, stillingEftirAldri } from './ljosfraedi'

type Syn = 'stilla' | 'gler'
const lita = (g: THREE.BufferGeometry, c: string) => { const k = new THREE.Color(c), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) k.toArray(a, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g }
/** Túlípani, 1 á hæð með miðju í uppruna. Upp og niður sést strax á honum og því sést að myndin á sjónhimnunni er á hvolfi. */
function tulipani() {
  const u: THREE.BufferGeometry[] = [lita(ror([[0, -0.5, 0], [0.012, -0.2, 0], [0, 0.12, 0]], 0.02, 14, 8), '#5f9a45')]
  const blad = (b: number, h: number, sv: number, c: string, s: number, y: number, r: number, hall: number) => { const g = new THREE.SphereGeometry(1, 18, 14); g.scale(b, h, 0.022); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const v = p.getY(i) / h; p.setX(i, p.getX(i) * (v > 0 ? 1 - 0.45 * v * v : 1)); p.setZ(i, p.getZ(i) - (p.getX(i) / b) ** 2 * b * 0.55 - sv * v * v) } g.translate(0, h, 0); g.rotateX(hall); g.translate(0, y, r); g.rotateY(s); g.computeVertexNormals(); return lita(g, c) }
  for (let i = 0; i < 3; i++) u.push(blad(0.105, 0.17, 0.05, '#ff4f5e', (i * 2 * Math.PI) / 3, 0.13, 0.045, 0.16), blad(0.1, 0.165, 0.045, '#ff7a6a', ((i + 0.5) * 2 * Math.PI) / 3, 0.13, 0.03, 0.05))
  u.push(blad(0.055, 0.25, 0.06, '#6fae52', 0.6, -0.48, 0.01, 0.42), blad(0.05, 0.21, 0.06, '#5f9a45', 3.5, -0.46, 0.01, 0.5))
  return mergeGeometries(u.map((g) => { const h = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(h.attributes)) if (!['position', 'normal', 'color'].includes(k)) h.deleteAttribute(k); return h }))
}
const NODE = (AUGA.SJ - 1000 / 59) * MM, HAED = 0.62, NG = 5, AFRIT = 19
/** Fjarlægð í senunni: raunveruleg fjarlægð er þjöppuð svo allt rúmist. */
const senux = (v: number, gler: boolean) => (gler ? -6.1 : -4.9) - 4.6 * (1 - Math.min(1, v / 14)) ** 1.6
interface Astand { v: number; e: number; g: number; hamark: number }
function Sena({ a, gler, syna }: { a: Astand; gler: boolean; syna: Syn }) {
  const v = useMjukt(a.v, 5), e = useMjukt(a.e, 4), g = useMjukt(gler ? a.g : 0, 4), hm = useMjukt(a.hamark, 5), s = useRef({ x: -9, acc: 0, m: 17, sj: 17, b: 0 })
  const T = useMemo(tulipani, []), M = useMemo(() => ({ hlutur: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.45, clearcoat: 0.4, side: THREE.DoubleSide }), mynd: new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide }), gler: glas('#dff2ff', 0.2), brun: glerefni('#dff4ff', 1) }), [])
  const hl = useRef<THREE.Group>(null), my = useRef<THREE.InstancedMesh>(null), gl = useMemo(() => new Snid(64, 72, true), []), gg = useRef<THREE.Group>(null), o = useMemo(() => new THREE.Object3D(), []), sidast = useRef(99)
  useFrame(() => {
    const r = stilla({ e: e.current, g: g.current, v: v.current, hamark: hm.current }), S = s.current; S.x = senux(v.current, syna === 'gler'); S.acc = r.a; S.m = r.mynd; S.sj = r.sjona; S.b = Math.abs(r.skekkja)
    if (hl.current) { hl.current.position.x = S.x; hl.current.scale.setScalar(HAED * 2) }
    // Myndin á sjónhimnunni er á hvolfi og hvert ljósop dreifir henni í skífu þegar fókusinn missir marks.
    const xr = NODE + S.sj * MM, k = ((xr - NODE) / (NODE - S.x)) * HAED * 2, br = Math.min(0.5, (S.b / 59) * 2.6), m = my.current
    if (m) { M.mynd.opacity = br < 0.004 ? 1 : Math.max(0.1, 0.62 - br * 2.4); for (let i = 0; i < AFRIT; i++) { const w = i * 2.39996, R = br * Math.sqrt(i / (AFRIT - 1)); o.position.set(xr - 0.1 - i * 0.0012, R * Math.sin(w), 0.05 + R * Math.cos(w) * 0.4); o.rotation.set(0, Math.PI / 2, Math.PI); o.scale.setScalar(i && br < 0.004 ? 0 : k); o.updateMatrix(); m.setMatrixAt(i, o.matrix) } m.instanceMatrix.needsUpdate = true }
    const G = g.current; if (gg.current) gg.current.visible = Math.abs(G) > 0.05 && syna === 'gler'
    if (Math.abs(G - sidast.current) > 0.02) { sidast.current = G; const p: P2[] = [], f = (y: number) => 0.55 + (G < 0 ? (-G / 6) * 1.5 * (y / 9) ** 2 : 0.1 + (G / 6) * 1.7 * (1 - (y / 9) ** 2)); for (let i = 0; i < 32; i++) { const y = (9 * i) / 31; p.push([-19.5 - 0.35 * f(y) + 0.02 * y * y, y]) } for (let i = 0; i < 32; i++) { const y = 9 * (1 - i / 31); p.push([-19.5 + 0.65 * f(y) + 0.02 * y * y, y]) } gl.set(p) }
  })
  const geisli = (i: number, p: THREE.Vector3[]) => {
    const S = s.current, topp = i < NG ? 1 : -1, u = ((i % NG) / (NG - 1)) * 2 - 1, y0 = topp * HAED * 0.86, op = (2.3 - 0.75 * Math.min(1, S.acc / 14)) * MM, fjar = Math.min(1, Math.max(0, 1 - v.current / 1.2)), z = 0.04
    const h = y0 / (NODE - S.x), qx = NODE + S.m * MM, qy = -h * S.m * MM, xl = -7.9 * MM, yk = u * op * 1.12 - h * (HORN_X(2) * MM - NODE), xk = HORN_X(yk / MM) * MM
    const inn = (yk - y0 - fjar * u * op * 1.05) / (xk - S.x), ut = (qy - yk) / (qx - xk), yl = yk + (inn * 0.33 + ut * 0.67) * (xl - xk), G = g.current
    // Glerið beygir geislana áður en þeir ná hornhimnunni.
    const xg = -19.5 * MM, yg = y0 + fjar * u * op * 1.05 + inn * (xg - S.x) + (Math.abs(G) > 0.05 && syna === 'gler' ? u * op * G * 0.016 : 0)
    p[0].set(S.x, y0 + fjar * u * op * 1.05, z); p[1].set(xg, yg, z); p[2].set(xk, yk, z); p[3].set(xl, yl, z)
    const xr = NODE + S.sj * MM - 0.02, t = (xr - xl) / (qx - xl); p[4].set(xr, yl + (qy - yl) * t, z)
  }
  const st = useMemo(() => ({ linsa: () => Math.min(1, s.current.acc / 14), ljosop: () => 2.3 - 0.75 * Math.min(1, s.current.acc / 14) }), []), lengd = useMemo(() => () => s.current.sj - 1000 / 59, [])
  return <group>
    <Snidauga stada={st} lengd={lengd} aedasyn />
    <group ref={hl}><mesh geometry={T} material={M.hlutur} rotation={[0, 0.5, 0]} /></group>
    <instancedMesh ref={my} args={[T, M.mynd, AFRIT]} frustumCulled={false} raycast={() => null} renderOrder={9} />
    <group ref={gg}><mesh geometry={gl.geo} material={M.gler} renderOrder={8} /><mesh geometry={gl.geo} material={M.brun} renderOrder={9} /></group>
    <Geislar n={NG * 2} lidir={4} f={geisli} litur={(i) => (i < NG ? '#ff9a7a' : '#8fe07a')} />
    <Fokuspunktur f={(q) => { const S = s.current, h = (HAED * 0.86) / (NODE - S.x); q.set(NODE + S.m * MM, -h * S.m * MM, 0.05); return S.b > 0.25 && S.m < S.sj }} />
  </group>
}
function Fokuspunktur({ f }: { f: (v: THREE.Vector3) => boolean }) { const r = useRef<THREE.Mesh>(null); useFrame(() => { if (r.current) r.current.visible = f(r.current.position) }); return <mesh ref={r} renderOrder={13}><sphereGeometry args={[0.045, 16, 12]} /><meshBasicMaterial color="#fff2c8" toneMapped={false} /></mesh> }
/** Það sem augað sér: fjall í fjarska og túlípani í valinni fjarlægð, hvort um sig með sinni þoku. */
function Sjonin({ fjall, blom, staerd }: { fjall: number; blom: number; staerd: number }) {
  const b = (d: number) => ({ filter: `blur(${Math.min(11, d * 1.5).toFixed(1)}px)`, transition: 'filter .35s' })
  return <figure className="sjonin"><svg viewBox="0 0 320 130" role="img" aria-label={`Fjallið er ${fjall < 0.3 ? 'skýrt' : 'óskýrt'} og túlípaninn ${blom < 0.3 ? 'skýr' : 'óskýr'}`}>
    <defs><linearGradient id="himinn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f6fa8" /><stop offset="1" stopColor="#f0b48a" /></linearGradient></defs>
    <g style={b(fjall)}><rect x="-20" y="-20" width="360" height="170" fill="url(#himinn)" /><path d="M-20 92 L40 48 L66 64 L112 22 L150 60 L176 46 L236 90 L262 74 L340 100 V150 H-20Z" fill="#3c4a68" /><path d="M112 22 L94 38 L104 40 L110 34 L118 44 L128 38Z M40 48 L30 55 L38 58 L48 53Z" fill="#f4f7fb" /><path d="M-20 104 Q80 92 170 102 T340 98 V150 H-20Z" fill="#4f7a4a" /><g fill="#f5e9d8"><rect x="42" y="94" width="13" height="8" /><path d="M40 94 l8.500 -7 l8.500 7z" fill="#c8453e" /></g></g>
    <g style={b(blom)} transform={`translate(218 ${132 - 8 * staerd}) scale(${staerd})`}><path d="M0 10 C2 -20 -2 -36 0 -52" stroke="#4f8a3a" strokeWidth="4.500" fill="none" /><path d="M0 4 C-20 -8 -24 -26 -20 -40 C-10 -28 -2 -16 0 4Z M0 6 C16 -4 22 -18 20 -32 C8 -24 2 -10 0 6Z" fill="#5f9a45" /><path d="M-17 -84 C-22 -62 -14 -50 0 -50 C14 -50 22 -62 17 -84 L8 -70 L0 -90 L-8 -70Z" fill="#f04a58" /><path d="M0 -90 L-8 -70 C-9 -58 -4 -51 0 -50 C4 -51 9 -58 8 -70Z" fill="#ff7a72" /></g>
  </svg><figcaption>Það sem augað sér</figcaption></figure>
}
const HORN: Record<Syn, Horn> = { stilla: { fra: MJO ? [2.6, 3, 21.5] : [3.4, 2.8, 14], a: MJO ? [-0.6, -2.1, 0] : [-0.7, 0, 0] }, gler: { fra: MJO ? [2.4, 3, 22] : [3, 2.8, 15.4], a: MJO ? [-0.7, -2.1, 0] : [-1.1, 0, 0] } }
export default function Fokus({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['stilla', 'gler'] as const, 'stilla')), [nal, setNal] = useState(0), [aldur, setAldur] = useState(20), [e, setE] = useState(-4), [gler, setGler] = useState(false), [vinnur, setVinnur] = useState(false), [naer, setNaer] = useState(false)
  const st = syn === 'stilla', v = st ? nal * 14 : naer ? 4 : 0, hamark = st ? stillingEftirAldri(aldur) : vinnur ? 10 : 0, a: Astand = { v: v < 0.18 ? 0 : v, e: st ? 0 : e, g: st ? 0 : e, hamark }
  const r = stilla({ e: a.e, g: gler && !st ? a.g : 0, v: a.v, hamark }), fjall = r.a - a.e + (gler && !st ? a.g : 0), oskyr = Math.abs(r.skekkja), m = a.v ? 1 / a.v : 99
  const naerst = hamark > 0.17 ? 1 / hamark : 99
  const blad = <><Takkar merki="Sýn" kostir={[['stilla', 'Að stilla'], ['gler', 'Nærsýni og fjarsýni']]} gildi={syn} velja={setSyn} />
    {st ? <><h2>{!a.v ? 'Langt í burtu er augað slakt' : oskyr < 0.3 ? 'Augasteinninn kýtist saman' : 'Of nálægt til að ná fókus'}</h2>
      {!a.v && <Mal className="smatt">Mynd er aðeins skörp ef geislarnir mætast á sjónhimnunni. Dragðu túlípanann nær og sjáðu hvernig augað nær því. <H b="Gu 600, 601" /></Mal>}
      <Sjonin fjall={Math.abs(fjall)} blom={oskyr} staerd={0.42 + 0.9 * nal} />
      <Sledi n="Túlípaninn er" v={nal} set={setNal} gildi={metrar(m)} /><Sledi n="Aldur" min={8} max={75} step={1} v={aldur} set={setAldur} gildi={`${aldur} ára`} />
      {!a.v ? <Mal>Beltisþræðirnir halda augasteininum strekktum og flötum. Hornhimnan sér um tvo þriðju af öllu ljósbrotinu, því munurinn á lofti og hornhimnu er svo mikill. <H b="Gu 600, 601" /></Mal>
        : oskyr < 0.3 ? <Mal>Brárvöðvinn dregst saman og hringurinn sem þræðirnir hanga í þrengist. Þá slaknar á þeim og augasteinninn verður kúptari af sjálfum sér. Hann bætir við {D(r.a)}. <H b="Gu 601; Gr 950" /></Mal>
          : <Mal>Hér þyrfti {D(r.tharf)} en augasteinninn nær {hamark < 0.05 ? 'engu' : D(hamark)}. {naerst < 5 ? `Við ${aldur} ára aldur er styst hægt að sjá skýrt í um ${metrar(naerst)} fjarlægð.` : 'Hann er orðinn stífur og fókusinn situr fastur.'} <H b="Gu 601" /></Mal>}
      <Mal className="smatt">{aldur < 40 ? 'Barn getur bætt við um 14 D. Færðu aldurinn til og sjáðu hvað verður eftir.' : 'Þetta er ellifjarsýni. Próteinin í augasteininum breytast, hann stækkar og missir teygjanleikann. Um 45 til 50 ára er minna en 2 D eftir og ekkert við sjötugt.'} <H b="Gu 601" /></Mal></>
      : <><h2>{Math.abs(e) < 0.25 ? 'Rétt sjónlag' : e < 0 ? 'Nærsýni' : 'Fjarsýni'}{gler && Math.abs(e) >= 0.25 ? ' með gleri' : ''}</h2>
        {!gler && !vinnur && !naer && <Mal className="smatt">Lengd augans ræður hvar geislarnir mætast. Breyttu henni, sjáðu myndina verða óskýra og lagaðu hana með gleraugum. <H b="Gu 602, 603" /></Mal>}
        <Sjonin fjall={Math.abs(fjall)} blom={oskyr} staerd={naer ? 0.95 : 0.42} />
        <Sledi n="Augað er" min={-6} max={5} step={0.5} v={e} set={setE} gildi={Math.abs(e) < 0.25 ? 'hæfilega langt' : `${e < 0 ? 'of langt' : 'of stutt'}, ${D(e)}`} />
        <div className="takkar"><button type="button" className="adal" aria-pressed={gler} onClick={() => setGler(!gler)}>{gler ? 'Taka gleraugun af' : 'Setja upp gleraugu'}</button><button type="button" aria-pressed={vinnur} onClick={() => setVinnur(!vinnur)}>{vinnur ? 'Slaka á brárvöðvanum' : 'Láta brárvöðvann vinna'}</button><button type="button" aria-pressed={naer} onClick={() => setNaer(!naer)}>{naer ? 'Horfa langt' : 'Horfa í 25 cm'}</button></div>
        {Math.abs(e) < 0.25 ? <Mal>Geislar úr fjarska mætast nákvæmlega á sjónhimnunni þótt brárvöðvinn sé alveg slakur. <H b="Gu 602" /></Mal>
          : e < 0 ? <Mal>{gler ? 'Dreifilinsa er þynnst í miðjunni. Hún dreifir geislunum örlítið svo þeir mætast aftar.' : 'Oftast er augnknötturinn of langur og geislarnir mætast áður en þeir ná alla leið. Augað getur ekki dregið úr ljósbrotinu, en það sem er nógu nálægt sést skýrt.'} <H b="Gu 602, 603" /></Mal>
            : <Mal>{gler ? 'Safnlinsa er þykkust í miðjunni. Hún hjálpar til við að safna geislunum svo þeir mætast framar.' : 'Oftast er augnknötturinn of stuttur og geislarnir ná ekki að mætast í tæka tíð. Ungt auga bjargar sér með því að láta brárvöðvann vinna, líka þegar horft er langt.'} <H b="Gu 602, 603" /></Mal>}
        {(gler || vinnur || naer) && <Mal className="smatt">Sjónskekkja er annað: þá er hornhimnan kúptari í eina átt en aðra og geislarnir mætast ekki í einum punkti. Glerið þarf þá líka að vera sveigt misjafnlega. <H b="Gu 603" /></Mal>}</>}</>
  return <Leiksvid {...ramma} lykill={`${syn}${gler}`} blad={blad}>
    <Strigi horn={HORN[syn]} hlidrun={0.13} min={4} max={40} lysing="Augað í þverskurði og ljósgeislar frá túlípana"><Sena a={a} gler={gler} syna={syn} />
      <Merki position={[-2.0, 1.55, 0.05]} hlid={-46} texti="Brárvöðvi" flokkur="lina" /><Merki position={[-1.95, -0.7, 0.1]} hlid={-60} texti="Augasteinn" flokkur="lina" /><Merki position={[2.55, 0.05, 0]} hlid={70} texti="Sjónhimna" flokkur="lina" />{!st && gler && Math.abs(e) > 0.2 && <Merki position={[-4.9, 2.25, 0]} texti={e < 0 ? 'Dreifilinsa' : 'Safnlinsa'} />}
    </Strigi>
  </Leiksvid>
}

/* Senurnar eru líka notaðar í símaútgáfunni, src/simi. */
export { HAED, HORN as FOKUSHORN, NG, NODE, Sena as Fokussena, senux, Sjonin }
