import { Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { useMjukt, type P3 } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { tifa } from '../svid/hradi'
import { glerefni, Leiksvid, mjuk, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Aed, GALLGERD, Hluti, LIFRARGERD, LITIR, MJO, Sledi, Takkar, undirslod, useLifur, type Rammi } from './efni'
import { beita, HAMARK, ILagi, L, nullaL, nullaW, ohreint, SYKUR, tifL, tifW, VIDBURDIR, W, type Adgerd, type Endir } from './likan'

type Syn = 'leikur' | 'voruhus' | 'skapur'
const LYF = '#ff6fae', lerp = THREE.MathUtils.lerp
const TAKKAR: { a: Adgerd; n: string; x: string; c: string }[] = [
  { a: 'geyma', n: 'Geyma', x: 'glúkósa í glýkógen', c: LITIR.glu }, { a: 'losa', n: 'Losa', x: 'glúkósa í blóðið', c: '#ffe08a' }, { a: 'thvag', n: 'Þvagefni', x: 'úr ammóníaki', c: LITIR.nh },
  { a: 'gall', n: 'Tengja', x: 'bilirúbín og út í gall', c: LITIR.bili }, { a: 'kupffer', n: 'Kupffer', x: 'étur bakteríur', c: LITIR.bakt }, { a: 'afeitra', n: 'Afeitra', x: 'áfengi og lyf', c: LYF },
]
const ENDIR: Record<Exclude<Endir, null>, { n: string; x: string; b: string }> = {
  sykurfall: { n: 'Blóðsykurinn hrundi', x: 'Þegar lifrin losar ekki glúkósa milli mála fellur blóðsykurinn og heilinn missir eldsneytið sitt.', b: 'Gu 839; Go 327' },
  ammoniak: { n: 'Ammóníakið náði til heilans', x: 'Ef lifrin breytir ekki ammóníaki í þvagefni hækkar það hratt í blóðinu og getur leitt til lifrardás.', b: 'Gu 839; Ro 607' },
  syking: { n: 'Bakteríurnar komust í gegn', x: 'Blóðið úr þörmunum ber með sér bakteríur. Kupffer-frumurnar stöðva venjulega meira en 99% þeirra.', b: 'Gu 839' },
}
const FRODLEIKUR = [
  { n: 'Blóðsykur', x: 'Hann fór mest úr skorðum. Eftir kolvetnaríka máltíð hækkar blóðsykur tvöfalt til þrefalt meira ef lifrin starfar illa.', b: 'Gu 839' },
  { n: 'Ammóníak', x: 'Það fór mest úr skorðum. Nærri því allt þvagefni líkamans verður til í lifrinni, úr tveimur ammóníakssameindum og koltvísýringi.', b: 'Gu 835, 839' },
  { n: 'Bilirúbín', x: 'Það fór mest úr skorðum. Lifrin tengir það oftast við glúkúrónsýru svo það leysist í vatni og komist út með gallinu.', b: 'Gu 840' },
  { n: 'Hreinsunin', x: 'Hún fór mest úr skorðum. Bakteríur þurfa Kupffer-frumur en lyf og áfengi þurfa ensímin í lifrarfrumunum.', b: 'Gu 839, 840; Go 327' },
]

/* ---------- Senan ---------- */
/** Punktar inni í lifrinni, valdir úr heila líkaninu svo ekkert standi út úr. */
function useInni(n: number, k0: number) {
  const g = useLifur()
  return useMemo(() => { const p = g.heil.attributes.position, m = new THREE.Vector3(-0.55, 0.35, 0.75), v = new THREE.Vector3(); return Array.from({ length: n }, (_, i) => { v.fromBufferAttribute(p, Math.floor(slembi(i, k0) * p.count)); return v.lerp(m, 0.18 + 0.72 * Math.sqrt(slembi(i, k0 + 1))).toArray() as P3 }) }, [g, n, k0])
}
const INN = new THREE.CatmullRomCurve3([[-3.6, -3.6, 1], [-1.6, -2.9, 1.1], [-0.35, -1.9, 1], [-0.33, -0.95, 0.95], [0, -0.1, 0.8]].map((p) => new THREE.Vector3(...(p as P3)))), UT = new THREE.CatmullRomCurve3([[-0.3, 0.6, 0.6], [0, 1.2, 0], [0, 2.2, -0.15], [0.05, 3.6, -0.2]].map((p) => new THREE.Vector3(...(p as P3))))
const THVAG = new THREE.CatmullRomCurve3([[0.4, 0.2, 1.2], [1.4, -0.8, 1.7], [2.3, -2, 1.4], [2.8, -3.6, 1]].map((p) => new THREE.Vector3(...(p as P3)))), GALLIN = new THREE.CatmullRomCurve3([[-0.6, 0.3, 1.4], [-0.4, -0.4, 1.3], [-0.75, -0.8, 1.3], [-0.55, -1.4, 0.9], [-0.7, -2.6, 0.8]].map((p) => new THREE.Vector3(...(p as P3))))
/** Agnir í blóðinu: fara inn um portæð, í gegnum lifrina og út um holæðina. magn() segir hve margar sjást. */
function Blodagnir({ n, litur, magn, k, r = 0.075, children }: { n: number; litur: string; magn: () => number; k: number; r?: number; children?: ReactNode }) {
  const P = useInni(n, k), a = useMemo(() => new THREE.Vector3(), []), s = useMemo(() => new Float32Array(n), [n])
  return <Agnir n={n} litur={litur} r={r} ljos={0.6} f={(i, t, o, dt) => {
    s[i] += ((slembi(i, k + 2) < magn() ? 1 : 0) - s[i]) * Math.min(1, dt * 4); if (s[i] < 0.03) return false
    const u = (slembi(i, k + 3) + t * 0.1) % 1, q = P[i]
    if (u < 0.36) { INN.getPoint(u / 0.36, o.position); if (u > 0.3) o.position.lerp(a.set(...q), (u - 0.3) / 0.06) } else if (u < 0.68) o.position.set(q[0], q[1] + (u - 0.52) * 0.5, q[2]); else { UT.getPoint((u - 0.68) / 0.32, o.position); if (u < 0.74) o.position.lerp(a.set(q[0], q[1] + 0.08, q[2]), 1 - (u - 0.68) / 0.06) }
    o.position.x += 0.16 * (slembi(i, k + 4) - 0.5); o.position.z += 0.16 * (slembi(i, k + 5) - 0.5); o.rotation.set(t + i, i, t * 0.6); o.scale.setScalar(s[i] * Math.min(1, u * 14, (1 - u) * 14))
  }}>{children}</Agnir>
}
/** Agnaskot þegar ýtt er á takka: hver aðgerð sendir afurðina sína út rétta leið. */
function Skot({ a, litur, leid, n = 9, r = 0.09 }: { a: Adgerd; litur: string; leid: (u: number, i: number, o: THREE.Object3D) => void; n?: number; r?: number }) {
  return <Agnir n={n * 6} litur={litur} r={r} ljos={0.9} f={(i, _t, o) => { const t0 = L.skot[a][Math.floor(i / n)]; if (t0 === undefined) return false; const u = (L.t - t0) / 1.5 - (i % n) * 0.045; if (u <= 0 || u >= 1) return false; leid(u, i, o); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
}
const eftir = (c: THREE.CatmullRomCurve3, d = 0.3) => (u: number, i: number, o: THREE.Object3D) => { c.getPoint(u, o.position); o.position.x += d * (slembi(i, 1) - 0.5); o.position.y += d * (slembi(i, 2) - 0.5); o.position.z += d * (slembi(i, 3) - 0.5) }
const SEX = <cylinderGeometry args={[0.105, 0.105, 0.05, 6]} />
function Vinnan({ leikur }: { leikur: boolean }) {
  const g = useLifur(), gl = useInni(150, 60), ku = useInni(12, 80), hudin = useRef<THREE.Group>(null), gler = useMemo(() => glerefni('#ff8f8f', 0.8), []), ror = useMemo(() => [INN, UT].map((c) => new THREE.TubeGeometry(c, 60, 0.24, 18)), []), gula = useRef(0), m = useMemo(() => ({ l: new THREE.Color(LITIR.lifur), g: new THREE.Color('#b98a2a'), f: new THREE.Color('#6a4a8a') }), []), efni = useRef<THREE.Material | null>(null)
  useFrame((_, dt) => {
    // Lifrin gulnar þegar bilirúbín safnast upp og dökknar af ammóníaki.
    const b = leikur ? mjuk(0.45, 1, L.bili) : 0; gula.current += (b - gula.current) * Math.min(1, dt * 2); if (!efni.current) hudin.current?.traverse((o) => { if ((o as THREE.Mesh).isMesh) efni.current = (o as THREE.Mesh).material as THREE.Material })
    const e = efni.current as THREE.MeshPhysicalMaterial | null; if (e && leikur) e.color.copy(m.l).lerp(m.g, gula.current).lerp(m.f, 0.5 * mjuk(0.5, 1, L.nh))
  })
  const gly = () => (leikur ? L.gly : W.gly)
  return <group>
    <group ref={hudin}><Hluti geo={g.heil} gerd={LIFRARGERD} birta={0.34} rod={4} /></group>
    {ror.map((x, i) => <mesh key={i} geometry={x} material={gler} raycast={() => null} renderOrder={5} />)}
    <Aed geo={g.p0} litur={LITIR.port} birta={0.5} /><Aed geo={g.holaed} litur={LITIR.blaaed} birta={0.35} />
    {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => <Aed key={i} geo={g[`p${i}`]} litur={LITIR.port} birta={0.3} puls={0.4} />)}
    <Hluti geo={g.gallbladra} gerd={GALLGERD} birta={0.8} /><Aed geo={g.r0} litur={LITIR.gall} birta={0.9} att={-1} />
    {/* Glýkógenbirgðirnar */}
    <Agnir n={150} litur="#f0a92e" r={0.085} ljos={0.3} f={(i, t, o) => { if (i / 150 > gly()) return false; const p = gl[i]; o.position.set(p[0], p[1] + 0.01 * Math.sin(t + i), p[2]); o.scale.setScalar(0.8 + 0.5 * slembi(i, 7)) }}><icosahedronGeometry args={[0.085, 1]} /></Agnir>
    <Blodagnir n={80} k={10} litur={LITIR.glu} magn={() => (leikur ? L.glu / 2 : W.glu / 2)}>{SEX}</Blodagnir>
    <Blodagnir n={50} k={20} litur={LITIR.nh} magn={() => (leikur ? L.nh : W.thvag * 0.35)} />
    {leikur ? <>
      <Blodagnir n={50} k={30} litur={LITIR.bili} magn={() => L.bili} /><Blodagnir n={36} k={40} litur={LITIR.bakt} magn={() => L.bakt}><capsuleGeometry args={[0.06, 0.14, 6, 12]} /></Blodagnir><Blodagnir n={44} k={50} litur={LYF} magn={() => L.lyf}><octahedronGeometry args={[0.1, 0]} /></Blodagnir>
      <Skot a="geyma" litur={LITIR.glu} leid={(u, i, o) => { const p = gl[Math.floor(slembi(i, 9) * 140)]; o.position.set(lerp(-0.3, p[0], u), lerp(-0.9, p[1], u), lerp(1, p[2], u)) }} />
      <Skot a="losa" litur="#ffe08a" leid={eftir(UT)} /><Skot a="thvag" litur={LITIR.thvag} leid={eftir(THVAG)} /><Skot a="gall" litur="#c8d83a" leid={eftir(GALLIN, 0.16)} /><Skot a="afeitra" litur="#d8f0ff" leid={eftir(THVAG, 0.5)} />
      <Agnir n={12} litur="#f2c14e" ljos={0.4} f={(i, t, o) => { const l = L.skot.kupffer.at(-1), k = l === undefined ? 0 : Math.max(0, 1 - (L.t - l) / 0.9); o.position.set(...ku[i]); o.rotation.set(t * 0.3 + i, i, t * 0.2); o.scale.setScalar(0.75 + 1.1 * k) }}><icosahedronGeometry args={[0.13, 0]} /></Agnir>
    </> : <>
      <Agnir n={40} litur={LITIR.thvag} r={0.07} ljos={0.7} f={(i, t, o) => { if (slembi(i, 1) > W.thvag) return false; const u = (slembi(i, 2) + t * 0.16) % 1; eftir(THVAG)(u, i, o); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
      <Agnir n={50} litur="#7df0c0" r={0.075} ljos={0.8} f={(i, t, o) => { if (slembi(i, 3) > W.ket) return false; const u = (slembi(i, 4) + t * 0.16) % 1; eftir(UT)(u, i, o); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }}><tetrahedronGeometry args={[0.11, 0]} /></Agnir>
    </>}
    <Merki position={[-2.2, -3.1, 1]} hlid={-30} texti="Frá þörmunum" flokkur="lina daufur" /><Merki position={[0.05, 3.1, -0.2]} hlid={50} texti="Til hjartans" flokkur="lina daufur" /><Merki position={[2.45, -2.5, 1.3]} hlid={36} texti="Þvagefni, til nýrna" flokkur="lina daufur" /><Merki position={[-0.7, -2.1, 0.85]} hlid={-50} texti="Gall" flokkur="lina daufur" />
  </group>
}

/* ---------- Leikurinn ---------- */
const LENGD = 75, MET = 'lifrarmet'
const lesaMet = () => { try { return Number(localStorage.getItem(MET) ?? 0) } catch { return 0 } }
interface Stada { gangur: boolean; buid: boolean; t: number; stig: number; nu: string; x: string; endir: Endir; verst: number; met: number; g: number[]; orka: number; gly: number }
const nyStada = (): Stada => ({ gangur: false, buid: false, t: LENGD, stig: 0, nu: 'Byrjaðu á að fylgjast með mælunum', x: 'Haltu öllum fjórum á græna svæðinu', endir: null, verst: 0, met: lesaMet(), g: [1, 0.15, 0.2, 0.05], orka: 1, gly: 0.6 })
function Maelir({ n, v, lagi, texti, fra = 0, til, c }: { n: string; v: number; lagi: boolean; texti: string; fra?: number; til: number; c: string }) {
  return <div className={lagi ? '' : 'illa'}><span>{n}<b>{texti}</b></span><i><em style={{ left: `${fra * 100}%`, width: `${(til - fra) * 100}%` }} /><u style={{ left: `calc(${Math.min(1, Math.max(0, v)) * 100}% - 5px)`, background: c }} /></i></div>
}
function Leikur() {
  const [s, setS] = useState<Stada>(nyStada)
  useEffect(() => { nullaL(); return nullaL }, [])
  useEffect(() => {
    if (!s.gangur) return
    nullaL(); let t = LENGD, alls = 0, inni = 0, naest = LENGD - 3, i = 0, nu = s.nu, x = s.x, sidast = -1; const ut = [0, 0, 0, 0]
    const haetta = tifa(() => {
      t -= 0.1; const thungi = 1 + 1.2 * (1 - t / LENGD); tifL(0.1, thungi); alls += 4; ILagi().forEach((b, k) => { if (b) inni++; else ut[k]++ })
      if (t < naest && t > 4) { let k = i === 0 ? 0 : Math.floor(Math.random() * VIDBURDIR.length); if (k === sidast) k = (k + 1) % VIDBURDIR.length; sidast = k; const v = VIDBURDIR[k]; v.f(); nu = v.n; x = v.x; i++; naest -= 7.5 - 0.04 * (LENGD - t) }
      const stig = Math.round((inni / alls) * 100), g = [L.glu, L.nh, L.bili, ohreint()], sam = { t, stig, nu, x, g, orka: L.orka, gly: L.gly }
      if (t <= 0 || L.endir) { haetta(); const loka = L.endir ? Math.round(stig * (1 - t / LENGD)) : stig, met = Math.max(lesaMet(), loka); try { localStorage.setItem(MET, String(met)) } catch { /* geymsla lokuð */ } setS({ ...sam, stig: loka, gangur: false, buid: true, endir: L.endir, verst: ut.indexOf(Math.max(...ut)), met }) }
      else setS((f) => ({ ...f, ...sam }))
    }, 100)
    return haetta
  }, [s.gangur])
  const yta = (a: Adgerd) => { if (s.gangur) beita(a) }
  useEffect(() => { if (!s.gangur) return; const f = (e: KeyboardEvent) => { const k = '123456'.indexOf(e.key); if (k >= 0 && !e.repeat) beita(TAKKAR[k].a) }; addEventListener('keydown', f); return () => removeEventListener('keydown', f) }, [s.gangur])
  if (!s.gangur) {
    const e = s.endir && ENDIR[s.endir], F = FRODLEIKUR[s.verst]
    return <>{s.buid ? <div aria-live="polite"><p className="talning">Besti árangur {s.met} stig</p><h2>{e ? e.n : s.stig > 90 ? 'Lifur í toppformi' : 'Líkaminn lifði af'}</h2><Mal>{e ? <>{e.x} <H b={e.b} /></> : s.stig > 95 ? <>Þú hélst nærri því öllu í lagi allan tímann. Lifrin gerir þetta allan sólarhringinn án þess að þú takir eftir því.</> : <><b>{F.n}.</b> {F.x} <H b={F.b} /></>}</Mal><Mal className="smatt">Þú fékkst {s.stig} stig af 100. {e ? 'Leikurinn endaði of snemma og því dragast stig frá.' : 'Stigin sýna hve lengi mælarnir voru í lagi.'}</Mal></div>
      : <><h2>Vertu lifrin!</h2><Mal>Allt sem þú borðar kemur fyrst til þín. Haltu fjórum mælum á græna svæðinu í {LENGD} sekúndur meðan máltíðir, sprettir og bakteríur dynja á þér.</Mal><Mal className="smatt">Hver takki kostar orku. Tölutakkarnir 1 til 6 virka líka. Hraðinn í leiknum er ekki raunverulegur.{s.met ? ` Metið þitt er ${s.met} stig.` : ''}</Mal></>}
      <div className="takkar"><button type="button" className="adal" onClick={() => setS({ ...nyStada(), gangur: true })}>{s.buid ? 'Aftur' : 'Byrja'}</button></div></>
  }
  const [glu, nh, bili, oh] = s.g
  return <div className="lifrarleikur"><p className="talning">{Math.ceil(s.t)} sekúndur eftir, {s.stig} stig</p><h2>{s.nu}</h2><p className="smatt">{s.x}</p>
    <div className="lifrarmaelar">
      <Maelir n="Blóðsykur" v={glu / 2.1} fra={SYKUR[0] / 2.1} til={SYKUR[1] / 2.1} lagi={glu > SYKUR[0] && glu < SYKUR[1]} texti={glu < SYKUR[0] ? 'of lágur' : glu > SYKUR[1] ? 'of hár' : 'í lagi'} c={LITIR.glu} />
      <Maelir n="Ammóníak" v={nh} til={HAMARK} lagi={nh < HAMARK} texti={nh < HAMARK ? 'í lagi' : 'of hátt'} c={LITIR.nh} />
      <Maelir n="Bilirúbín" v={bili} til={HAMARK} lagi={bili < HAMARK} texti={bili < HAMARK ? 'í lagi' : 'gula'} c={LITIR.bili} />
      <Maelir n="Óhreinindi" v={oh} til={HAMARK} lagi={oh < HAMARK} texti={oh < HAMARK ? 'í lagi' : L.bakt > L.lyf ? 'bakteríur' : 'lyf og áfengi'} c={L.bakt > L.lyf ? LITIR.bakt : LYF} />
    </div>
    <div className="lifrartakkar">{TAKKAR.map((t, i) => <button key={t.a} type="button" style={{ ['--c' as string]: t.c }} disabled={s.orka < 0.13} onPointerDown={() => yta(t.a)} onClick={(e) => { if (e.detail === 0) yta(t.a) }}><b>{t.n}</b><span>{t.a === 'losa' && s.gly < 0.03 ? 'nýmynda glúkósa' : t.x}</span><kbd>{i + 1}</kbd></button>)}</div>
    <div className="lifrarorka"><span>Orka</span><i><u style={{ width: `${s.orka * 100}%` }} /></i><span>Glýkógen</span><i><u style={{ width: `${s.gly * 100}%`, background: '#f0a92e' }} /></i></div></div>
}

/* ---------- Vöruhúsið ---------- */
const LINUR: [string, string, number][] = [['Blóðsykur', LITIR.glu, 0.6], ['Glýkógen', '#f08a2e', 1], ['Ketónar', '#7df0c0', 1], ['Þvagefni', LITIR.thvag, 0.8]]
function Rit() {
  const c = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    let id = 0
    const f = () => {
      id = requestAnimationFrame(f); const e = c.current, x = e?.getContext('2d'); if (!e || !x) return
      const d = Math.min(2, devicePixelRatio), b = e.clientWidth, h = e.clientHeight; if (e.width !== Math.round(b * d) || e.height !== Math.round(h * d)) { e.width = Math.round(b * d); e.height = Math.round(h * d) }
      x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, b, h); const s = W.saga, B = b - 92, y = (v: number, m: number) => h - 5 - Math.min(1.05, v * m) * (h - 14)
      x.font = '14px "Schibsted Grotesk Variable", sans-serif'
      const endar = LINUR.map(([, , m], k) => ({ k, y: y(s.at(-1)?.[k] ?? 0, m) })).sort((p, q) => p.y - q.y); endar.forEach((p, i) => { if (i) p.y = Math.max(p.y, endar[i - 1].y + 16) }); for (let i = 3; i >= 0; i--) endar[i].y = Math.min(endar[i].y, h - 5 - (3 - i) * 16)
      LINUR.forEach(([n, l, m], k) => { x.strokeStyle = x.fillStyle = l; x.lineWidth = k ? 2.2 : 3.4; x.beginPath(); s.forEach((p, i) => x.lineTo((i / 300) * B, y(p[k], m))); x.stroke(); x.fillText(n, (Math.max(0, s.length - 1) / 300) * B + 8, endar.find((p) => p.k === k)!.y + 5) })
    }
    f(); return () => cancelAnimationFrame(id)
  }, [])
  return <canvas ref={c} className="rit ha" role="img" aria-label="Blóðsykur, glýkógen, ketónar og þvagefni yfir tíma" />
}
function Voruhus({ spola, setSpola }: { spola: boolean; setSpola: (b: boolean) => void }) {
  const [s, setS] = useState({ klst: 0, a: 0, hlaup: false })
  useEffect(() => { nullaW(); const h = tifa(() => { const n = SPOLA.a ? 5 : 1; for (let i = 0; i < n; i++) tifW(0.1); const a = W.ket > 0.3 ? 4 : W.matur > 0.02 || W.geymt > 0.05 ? 0 : W.protein > 0.02 ? 1 : W.gly > 0.12 ? 2 : 3; setS({ klst: W.klst, a, hlaup: W.hlaup > 0 }) }, 100); return () => { h(); SPOLA.a = false } }, [])
  SPOLA.a = spola
  const T = [
    { n: 'Geymir umframsykur', x: 'Glúkósi streymir inn. Lifrin raðar honum í glýkógen, sem getur orðið 5 til 8% af þyngd hennar.', b: 'Gu 811, 839' },
    { n: 'Losar sig við ammóníak', x: 'Þegar prótein er brotið niður til orku losnar ammóníak. Lifrin tengir það við koltvísýring og úr verður þvagefni.', b: 'Gu 835, 839' },
    { n: 'Skilar sykrinum aftur', x: 'Ekkert kemur inn. Lifrin brýtur glýkógenið niður. Hún á ensímið sem losar fosfatið af glúkósa svo hann komist út í blóðið.', b: 'Gu 811, 839' },
    { n: 'Býr til nýjan glúkósa', x: 'Glýkógenið er á þrotum. Lifrin býr nú til glúkósa úr amínósýrum og glýseróli og þá eykst þvagefnið.', b: 'Gu 839, 852' },
    { n: 'Sendir ketóna til heilans', x: 'Lifrin brýtur niður fitusýrur og sendir frá sér ketóna sem hún getur lítið notað sjálf. Í langri föstu fær heilinn um tvo þriðju af orku sinni úr þeim.', b: 'Gu 823, 852' },
  ][s.a], d = Math.floor(s.klst / 24), k = Math.floor(s.klst % 24)
  return <><p className="talning">{d ? `${d} ${d === 1 ? 'dagur' : 'dagar'} og ` : ''}{k} klst.</p><h2>{T.n}</h2><Mal>{T.x} <H b={T.b} /></Mal>
    <div className="takkar"><button type="button" className="adal" onClick={() => { W.matur += 1.1; setSpola(false) }}>Máltíð</button><button type="button" onClick={() => { W.protein += 1; W.matur += 0.15; setSpola(false) }}>Prótein</button><button type="button" aria-pressed={s.hlaup} onClick={() => { W.hlaup = W.hlaup > 0 ? 0 : 3 }}>Hlaup</button><button type="button" aria-pressed={spola} onClick={() => setSpola(!spola)}>{spola ? 'Hægja á' : 'Fasta og spóla'}</button></div>
    <ul className="lykill i-rod"><li><i style={{ background: '#f0a92e' }} />Glýkógen</li><li><i style={{ background: '#7df0c0' }} />Ketónar</li><li><i style={{ background: LITIR.thvag }} />Þvagefni</li></ul><Mal className="smatt">Ein sekúnda er ein klukkustund. Línurnar sýna stefnuna, ekki mældar tölur.</Mal></>
}
const SPOLA = { a: false }

/* ---------- Birgðaskápurinn ---------- */
type Krukka = 'a' | 'd' | 'b12' | 'jarn' | 'k'
/** x og b: venjulega. tom: þegar krukkan er tóm (h fyrirsögn). af: af hverju birgðirnar klárast. */
const KRUKKUR: Record<Krukka, { n: string; s: string; c: string; p: P3; man: number; x: string; b: string; r?: string[]; tom: { h: string; x: string; b: string }; af: { x: string; b: string } }> = {
  d: { n: 'D-vítamín', s: 'D', c: '#ffd84a', p: [-3.6, 0, 0], man: 3.5, x: 'Líkaminn þarf D-vítamín til að taka upp kalk úr mat. Húðin býr það til í sólarljósi og lifrin geymir það. Birgðirnar duga í 3 til 4 mánuði.', b: 'Gu 840, 855, 960', r: ['datta17'],
    tom: { h: 'Beinin verða mjúk og veik', x: 'Nú kemst of lítið kalk úr matnum. Líkaminn heldur kalkinu í blóðinu uppi með því að taka það úr beinunum. Börn geta fengið beinkröm og fullorðnir beinmeyru.', b: 'Gu 967, 968, 969; Ro 299' },
    af: { x: 'Birgðir frá sumrinu endast fram á vetur. Beinkröm kemur því helst fram á vorin hjá börnum sem eru lítið úti.', b: 'Gu 968' } },
  a: { n: 'A-vítamín', s: 'A', c: '#ff9a3c', p: [-1.8, 0, 0.35], man: 10, x: 'Augað þarf A-vítamín til að sjá í litlu ljósi og þekjuvefur til að vaxa eðlilega. Mest er geymt af þessu vítamíni og það er í Ito-frumunum. Birgðirnar endast mjög misjafnlega. Þær voru reiknaðar um 9 mánuðir hjá hópi í Kína en tæp 3 ár hjá hópi í Bandaríkjunum.', b: 'Gu 840, 853; Go 327', r: ['green19'],
    tom: { h: 'Augað hættir að sjá í rökkri', x: 'Sjónhimnan getur ekki búið til nóg af ljósnæma efninu. Það kallast náttblinda. Húðin verður hreistruð, sýkingar verða algengari og hornhimnan getur orðið ógegnsæ.', b: 'Gu 612, 853' },
    af: { x: 'Af því að lifrin geymir svona mikið þarf fæðan að vera snauð af A-vítamíni mánuðum saman áður en náttblinda kemur fram.', b: 'Gu 612' } },
  b12: { n: 'B12-vítamín', s: 'B12', c: '#ff5a78', p: [0, 0, 0.5], man: 36, x: 'Beinmergurinn þarf B12 til að rauð blóðkorn þroskist. Birgðirnar duga í að minnsta kosti ár og oft í nokkur ár. Þess vegna kemur skortur seint í ljós.', b: 'Gu 417, 840',
    tom: { h: 'Rauðu blóðkornin þroskast ekki', x: 'Þau verða stór og brothætt og lifa stutt, og úr verður blóðleysi. Mýlið utan um taugaþræði í mænunni skemmist líka. Þá minnkar tilfinning og í verstu tilfellum kemur lömun.', b: 'Gu 417, 854' },
    af: { x: 'Þegar B12 vantar er oftast nóg af því í matnum. Vandinn er að maginn býr ekki til innri þátt, og án hans kemst vítamínið ekki inn í líkamann.', b: 'Gu 854' } },
  jarn: { n: 'Járn', s: 'Járn', c: '#c8693a', p: [1.8, 0, 0.35], man: 0, x: 'Járn er í blóðrauðanum sem ber súrefnið. Próteinið apóferritín grípur járn þegar mikið er af því og heitir þá ferritín. Þegar járn lækkar í blóðinu losnar það aftur.', b: 'Gu 419, 840',
    tom: { h: 'Lifrin lánar járn', x: 'Ferritínið skilar járninu út í blóðið og krukkan tæmist smám saman. Dugi birgðirnar ekki verða rauðu blóðkornin lítil og með of lítinn blóðrauða. Það er járnskortsblóðleysi.', b: 'Gu 420, 840' },
    af: { x: 'Birgðirnar klárast til dæmis þegar blæðir lengi. Þarmarnir ná þá ekki að taka upp járn jafnhratt og það tapast.', b: 'Gu 420' } },
  k: { n: 'Storkuþættir', s: 'Storka', c: '#a8d86a', p: [3.6, 0, 0], man: 0, x: 'Lifrin býr til flesta storkuþættina. Hún þarf K-vítamín til að búa til prótrombín og þætti VII, IX og X. Þeir stöðva blæðingu með því að láta blóðið storkna.', b: 'Gu 840',
    tom: { h: 'Blóðið storknar illa', x: 'Styrkur storkuþáttanna fellur og blóðið nær varla að storkna. Þá blæðir meira og lengur.', b: 'Gu 453, 840' },
    af: { x: 'Bakteríur í ristlinum búa til K-vítamín. Stórir skammtar af sýklalyfjum geta drepið þær og þá kemur skorturinn fljótt.', b: 'Gu 855' } },
}
function Skapur({ man, k, blaeding, valin, velja }: { man: number; k: boolean; blaeding: boolean; valin: Krukka; velja: (v: Krukka) => void }) {
  const g = useLifur(), gler = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#dfefff', transparent: true, opacity: 0.16, roughness: 0.05, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }), []), lok = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#8a5a3a', roughness: 0.5, clearcoat: 0.4 }), [])
  const kf = useMjukt(k ? 1 : 0.08, 0.5), jf = useMjukt(blaeding ? 0.08 : 0.85, 0.7), mf = useMjukt(man, 6), M = useMemo(() => Array.from({ length: 90 }, (_, i) => { const lag = Math.floor(i / 10), j = i % 10, w = j * 0.698 + lag * 0.35, r = j < 7 ? 0.42 : 0.16; return [Math.cos(j < 7 ? w * 1.286 : w * 3) * r, -0.88 + lag * 0.2, Math.sin(j < 7 ? w * 1.286 : w * 3) * r] as P3 }), [])
  const full = (id: Krukka) => (id === 'k' ? kf.current : id === 'jarn' ? jf.current : Math.max(0, 1 - mf.current / KRUKKUR[id].man))
  return <group position={[0, -0.3, 0]}>
    <group position={[0.2, 1.35, -3.2]} scale={1.25}><Hluti geo={g.heil} gerd={LIFRARGERD} /><Hluti geo={g.gallbladra} gerd={GALLGERD} /></group>
    <mesh position={[0, -1.28, 0]} material={lok} raycast={() => null}><boxGeometry args={[9.6, 0.22, 2.2]} /></mesh>
    {(Object.keys(KRUKKUR) as Krukka[]).map((id) => { const q = KRUKKUR[id]; return <group key={id} position={q.p} scale={valin === id ? 1.08 : 1}>
      <mesh material={gler} renderOrder={6} onClick={(e) => { e.stopPropagation(); velja(id) }}><cylinderGeometry args={[0.66, 0.66, 2.2, 40, 1, true]} /></mesh><mesh material={lok} position={[0, 1.2, 0]} raycast={() => null}><cylinderGeometry args={[0.7, 0.7, 0.2, 40]} /></mesh>
      <Agnir n={90} litur={q.c} r={0.125} ljos={0.28} f={(i, t, o) => { const f = full(id) * 90; if (i > f) return false; o.position.set(...M[i]); o.position.y += 0.008 * Math.sin(t * 2 + i); o.scale.setScalar(Math.min(1, f - i) * (0.9 + 0.2 * slembi(i, 2))) }}>{id === 'k' ? <icosahedronGeometry args={[0.13, 0]} /> : undefined}</Agnir>
      <Merki position={[0, -1.7, 0.7]} texti={MJO ? q.s : q.n} flokkur={valin === id ? 'fremst' : ''} onSmell={() => velja(id)} />
    </group> })}
  </group>
}

/* ---------- Flipinn ---------- */
const HORN: Record<Syn, Horn> = { leikur: { fra: MJO ? [0.4, 0.4, 16] : [1, 0.8, 15.5], a: [0, MJO ? -0.4 : -0.1, 0.5] }, voruhus: { fra: MJO ? [0.4, 0.4, 16] : [1, 0.8, 16.5], a: [0, -0.7, 0.5] }, skapur: { fra: MJO ? [0, 1.2, 22] : [0.6, 1.6, 15.5], a: [0, 0.3, 0] } }
export default function Vertu({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['leikur', 'voruhus', 'skapur'] as const, 'leikur')), [spola, setSpola] = useState(false), [man, setMan] = useState(0), [k, setK] = useState(true), [blaeding, setBlaeding] = useState(false), [valin, setValin] = useState<Krukka>('d'), q = KRUKKUR[valin]
  const eftirman = q.man ? Math.max(0, 1 - man / q.man) : 0
  // Krukkan er tóm: sleðinn hefur gengið á birgðirnar, járnið er lánað út eða K-vítamínið er tekið burt.
  const tom = q.man ? eftirman === 0 : valin === 'jarn' ? blaeding : valin === 'k' ? !k : false, t = tom ? { ...q.tom, r: undefined } : { h: q.n, x: q.x, b: q.b, r: q.r }
  const blad = <><Takkar merki="Sýn" kostir={[['leikur', 'Leikurinn'], ['voruhus', 'Vöruhúsið'], ['skapur', 'Birgðaskápurinn']]} gildi={syn} velja={setSyn} />
    {syn === 'leikur' ? <Leikur /> : syn === 'voruhus' ? <Voruhus spola={spola} setSpola={setSpola} /> : <>
      <h2>{t.h}</h2><Mal>{t.x} <H b={t.b} r={t.r} /></Mal>
      {q.man > 0 && <><Sledi n="Mánuðir án nýrra birgða" gildi={String(man)} v={man} set={setMan} max={36} step={1} /><Mal className="smatt">{tom ? 'Krukkan er tóm.' : `Um ${Math.round(eftirman * 100)}% eftir ef birgðirnar minnka jafnt og þétt. Dragðu sleðann til að sjá hvað gerist þegar krukkan tæmist.`}</Mal></>}
      {valin === 'jarn' && <div className="takkar"><button type="button" className="adal" onClick={() => setBlaeding(!blaeding)}>{blaeding ? 'Borða járnríkan mat' : 'Hvað ef járn vantar í blóðið?'}</button></div>}
      {valin === 'k' && <div className="takkar"><button type="button" className="adal" onClick={() => setK(!k)}>{k ? 'Hvað ef K-vítamín vantar?' : 'Gefa K-vítamín'}</button></div>}
      <Mal className="smatt">{q.af.x} <H b={q.af.b} /></Mal></>}</>
  return <Leiksvid {...ramma} lykill={syn === 'skapur' ? `s${valin}` : syn} blad={blad} nidri={syn === 'voruhus' && <Rit />}>
    <Strigi key={syn} horn={HORN[syn]} hlidrun={0.11} ljomi={0.3} min={5} max={34} lysing={syn === 'skapur' ? 'Fimm glerkrukkur með birgðum lifrarinnar' : 'Glær lifur með glýkógeni og ögnum sem streyma inn með portæð og út með holæð, galli og þvagefni'}><Suspense fallback={null}>
      {syn === 'skapur' ? <Skapur man={man} k={k} blaeding={blaeding} valin={valin} velja={setValin} /> : <Vinnan leikur={syn === 'leikur'} />}
    </Suspense></Strigi>
  </Leiksvid>
}
