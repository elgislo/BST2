import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useVef } from '../sjukdomar/Senur'
import { Leiksvid, mjuk, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import './eyra.css'
import { MJO } from './Eyra'
import { hz, stadur, tidni, Tonn } from './hljod'

type Syn = 'skerding' | 'desibel' | 'toppur'; type Orsok = 'aldur' | 'havadi' | 'lyf' | 'leidni'
const l2 = (f: number, m: number) => Math.log2(f / m)
/** Einfölduð heyrnarskerðing í dB eftir tíðni. st er 0 til 1. */
const TAUG: Record<Orsok, (f: number, st: number) => number> = {
  aldur: (f, st) => 78 * st * mjuk(-1.6, 1.6, l2(f, 3400)) + 8 * st,
  havadi: (f, st) => st * (62 * Math.exp(-((l2(f, 4300) / 0.95) ** 2)) + 26 * mjuk(0.2, 1.4, l2(f, 4300))),
  lyf: (f, st) => 88 * mjuk(-0.4, 0.8, l2(f, 14000 * 0.09 ** st)) * Math.min(1, st * 2),
  leidni: () => 0,
}
const LOFT = (o: Orsok, f: number, st: number) => (o === 'leidni' ? st * (56 - 5 * l2(f, 250)) : TAUG[o](f, st))
const RODUR = 4, N = 112
/** Teppið liggur í boga eins og í kuðungnum. u er fjarlægð út frá miðlínu þess. */
const stadar = (s: number, u: number, y = 0): [number, number, number] => { const r = 3.15 - 1.75 * s + u, w = Math.PI + 7.2 * s; return [r * Math.cos(w), y, -r * Math.sin(w)] }
const hornid = (s: number) => Math.PI + 7.2 * s
/** Undirlagið: ferhyrnt þversnið dregið eftir boganum. */
function undirlag() { const p = [[-0.72, -0.1], [-0.66, -0.03], [0.66, -0.03], [0.72, -0.1], [0.72, -0.34], [-0.72, -0.34]], P: number[] = [], I: number[] = [], n = 260, m = p.length; for (let i = 0; i <= n; i++) for (let j = 0; j < m; j++) { const s = -0.012 + (i / n) * 1.024; for (const [u, y] of [p[j], p[(j + 1) % m]]) P.push(...stadar(s, u, y)) } for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = (i * m + j) * 2, b = a + m * 2; I.push(a, a + 1, b, a + 1, b + 1, b) } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g }
function Teppi({ orsok, st, hljod, stad }: { orsok: Orsok; st: number; hljod: number; stad: number }) {
  const n = RODUR * N, a = useRef<THREE.InstancedMesh>(null), b = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), []), lif = useMemo(() => new Float32Array(n).fill(1), []), c = useMemo(() => new THREE.Color(), []), C = useMemo(() => ({ ytri: new THREE.Color('#9a86e0'), innri: new THREE.Color('#f0a060'), daud: new THREE.Color('#3a2a34'), ljos: new THREE.Color('#fff0b0') }), [])
  const har = useMemo(() => { const p: THREE.BufferGeometry[] = []; for (let r = 0; r < 3; r++) for (let k = -4; k <= 4; k++) p.push(new THREE.CapsuleGeometry(0.0058, 0.05 + 0.028 * r, 3, 6).translate(k * 0.0105, (0.05 + 0.028 * r) / 2, -Math.abs(k) * 0.007 + r * 0.013)); return mergeGeometries(p)! }, []), lok = useMemo(() => new THREE.CylinderGeometry(0.046, 0.04, 0.04, 20), []), botn = useVef({ a: '#8a5a72', b: '#54304a', tid: 1.8, hryf: 0.012, gljai: 0.6, tvihlida: true }), undir = useMemo(undirlag, [])
  useFrame(({ clock }, dt) => { if (!a.current || !b.current) return; const t = clock.elapsedTime
    for (let r = 0; r < RODUR; r++) for (let k = 0; k < N; k++) { const i = r * N + k, s = (k + 0.5 + (r % 2) * 0.5) / (N + 0.5), f = tidni(s), L = TAUG[orsok](f, st), inn = r === 0, d = inn ? (L - 48) / 62 : L / (orsok === 'lyf' ? 44 + 10 * r : 54), lifir = d < 0.08 + 0.9 * slembi(i, 3) ? 1 : 0
      lif[i] += (lifir - lif[i]) * Math.min(1, dt * 3.5); const u = inn ? -0.38 : -0.02 + (r - 1) * 0.19, bylgja = hljod * Math.exp(-(((s - stad) / (s < stad ? 0.12 : 0.035)) ** 2)), y = 0.07 * bylgja * Math.sin(t * 9 - s * 40)
      o.position.set(...stadar(s, u, y)); o.rotation.set(0, hornid(s) + Math.PI / 2, 0); o.scale.setScalar(1.5 * (0.55 + 0.45 * lif[i])); o.updateMatrix(); a.current.setMatrixAt(i, o.matrix); a.current.setColorAt(i, c.copy(C.daud).lerp(inn ? C.innri : C.ytri, lif[i]).lerp(C.ljos, Math.min(0.8, bylgja) * lif[i]))
      o.position.y += 0.03; o.scale.setScalar(Math.max(0.001, 1.5 * lif[i])); if (inn) o.scale.x *= 1.1; o.updateMatrix(); b.current.setMatrixAt(i, o.matrix) }
    for (const m of [a.current, b.current]) m.instanceMatrix.needsUpdate = true; if (a.current.instanceColor) a.current.instanceColor.needsUpdate = true })
  return <group><mesh geometry={undir} material={botn} raycast={() => null} />
    <instancedMesh ref={a} args={[lok, undefined, n]} frustumCulled={false} raycast={() => null}><meshPhysicalMaterial color="#fff" roughness={0.4} clearcoat={0.6} /></instancedMesh><instancedMesh ref={b} args={[har, undefined, n]} frustumCulled={false} raycast={() => null}><meshPhysicalMaterial color="#ffe6f0" roughness={0.35} clearcoat={0.7} emissive="#c86a90" emissiveIntensity={0.18} /></instancedMesh></group>
}
const TID = [250, 500, 1000, 2000, 4000, 8000]
/** Heyrnarlínurit: loftleiðni sem hringir og beinleiðni sem krossar. */
function Linurit({ o, st }: { o: Orsok; st: number }) {
  const x = (f: number) => 34 + (l2(f, 250) / 5) * 224, y = (d: number) => 12 + (d / 100) * 112, lina = (g: (f: number) => number) => Array.from({ length: 41 }, (_, i) => { const f = 250 * 2 ** ((i / 40) * 5); return `${i ? 'L' : 'M'}${x(f).toFixed(1)},${y(g(f)).toFixed(1)}` }).join('')
  return <figure className="heyrnarlinurit"><svg viewBox="0 0 270 142" role="img" aria-label="Heyrnarlínurit"><rect x="34" y={y(-4)} width="224" height={y(20) - y(-4)} fill="#7fe0b0" opacity=".12" />{[0, 20, 40, 60, 80, 100].map((d) => <g key={d}><line x1="34" x2="258" y1={y(d)} y2={y(d)} stroke="#fff" opacity=".1" /><text x="28" y={y(d) + 3.5} textAnchor="end" style={{ fill: '#bfa09b' }} fontSize="9.5">{d}</text></g>)}{TID.map((f) => <text key={f} x={x(f)} y="138" textAnchor="middle" style={{ fill: '#bfa09b' }} fontSize="9.5">{f >= 1000 ? `${f / 1000}k` : f}</text>)}
    <path d={lina((f) => LOFT(o, f, st))} fill="none" stroke="#ffbe4a" strokeWidth="2.2" /><path d={lina((f) => TAUG[o](f, st) + 2.5)} fill="none" stroke="#7fc4ff" strokeWidth="1.8" strokeDasharray="5 4" />{TID.map((f) => <circle key={f} cx={x(f)} cy={y(LOFT(o, f, st))} r="3.4" fill="#1b1420" stroke="#ffbe4a" strokeWidth="1.8" />)}</svg><figcaption><span style={{ color: '#ffbe4a' }}>Í gegnum loft</span> <span style={{ color: '#7fc4ff' }}>Í gegnum bein</span></figcaption></figure>
}
const HLJOD: [number, string][] = [[20, 'Hvísl'], [65, 'Venjulegt samtal'], [80, 'Ryksuga'], [95, 'Neðanjarðarlest'], [110, 'Vélsög'], [115, 'Rokktónleikar'], [145, 'Byssuskot']]
const LEYFT = (d: number) => (d < 85 ? null : d <= 85 ? '16 klst.' : d <= 90 ? '8 klst.' : d <= 95 ? '4 klst.' : d <= 100 ? '2 klst.' : d <= 105 ? '1 klst.' : d <= 110 ? '30 mínútur' : d <= 115 ? '15 mínútur eða minna' : 'engin')
const TXT: Record<Orsok, [string, string, string, string[]?]> = {
  aldur: ['Heyrnin breytist með aldri', 'Hárfrumurnar við gluggana tapast fyrst og þá hverfa háu tónarnir. Þetta gerist að einhverju marki hjá næstum öllu eldra fólki.', 'Gu 639, 642'],
  havadi: ['Hávaðaskemmd', 'Ytri hárfrumurnar deyja fyrst, verst þar sem 3.000 til 6.000 Hz lenda. Í meiri hávaða fara innri frumurnar líka og svo taugaþræðirnir.', 'Go 369'],
  lyf: ['Lyf sem skemma hárfrumur', 'Sum sýklalyf, eins og gentamísín, og krabbameinslyfið cisplatín geta drepið ytri hárfrumurnar. Það byrjar við gluggana og færist innar.', 'Go 367', ['schacht12']],
  leidni: ['Hljóðið kemst ekki inn', 'Hárfrumurnar eru heilar en miðeyrað skilar hljóðinu ekki. Þess vegna heyrist vel þegar titringurinn er sendur beint í beinið.', 'Gu 642'],
}
const HORN: Record<Syn, Horn> = { skerding: { fra: [0, 9, MJO ? 10 : 8.4], a: [0, MJO ? -1.4 : -0.2, 0.2] }, desibel: { fra: [0, 7.4, MJO ? 11 : 9.6], a: [0, MJO ? -1.4 : -0.2, 0.2] }, toppur: { fra: [-2.2, 6.2, MJO ? 11 : 10], a: [-0.3, MJO ? -1.2 : -0.1, 0.8] } }
export default function Heyrnin({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['skerding', 'desibel', 'toppur'] as const, 'skerding')), [o, setO] = useState<Orsok>('havadi'), [st, setSt] = useState(0.7), [db, setDb] = useState(3), [f, setF] = useState(8000), [spilar, setSpilar] = useState(false), t = useRef<Tonn | null>(null)
  useEffect(() => { if (spilar && syn === 'toppur') { if (!t.current) t.current = new Tonn(f, { v: 0.04 }); else t.current.tidni(f) } else { t.current?.haetta(); t.current = null } }, [spilar, f, syn])
  useEffect(() => () => t.current?.haetta(), [])
  const [d, nafn] = HLJOD[db], leyft = LEYFT(d), T = TXT[o]
  const blad = <><Takkar merki="Sýn" kostir={[['skerding', 'Skert heyrn'], ['desibel', 'Desibel'], ['toppur', 'Hæsti tónninn']]} gildi={syn} velja={(s) => { setSyn(s); setSpilar(false) }} />
    {syn === 'skerding' ? <><Takkar merki="Orsök" kostir={[['havadi', 'Hávaði'], ['aldur', 'Aldur'], ['lyf', 'Lyf'], ['leidni', 'Miðeyrað']]} gildi={o} velja={setO} /><h2>{T[0]}</h2><Mal>{T[1]} <H b={T[2]} r={T[3]} /></Mal><Linurit o={o} st={st} /><Sledi n="Hve mikið" v={st} set={setSt} />
      <Mal className="smatt">{o === 'leidni' ? 'Bil á milli línanna segir að vandinn sé í hlust eða miðeyra.' : 'Línurnar fylgjast að þegar vandinn er í kuðungnum eða tauginni. Dauð hárfruma kemur ekki aftur.'} Línuritið er einfaldað. <H b={o === 'leidni' ? 'Gu 642' : 'Gu 642; Go 367'} /></Mal></>
      : syn === 'desibel' ? <><h2>{nafn}, um {d} dB</h2><Mal>{d >= 140 ? 'Svona högg getur rofið hljóðhimnuna, slitið heyrnarbeinin í sundur og rifið himnuna sem hárfrumurnar sitja á.' : leyft ? `Í vinnuverndarviðmiðum í Bandaríkjunum er hámarkið ${leyft} á dag við þennan styrk.` : 'Þetta er undir þeim mörkum sem miðað er við í vinnuvernd.'} <H b="Go 369" /></Mal><div className="valkostir i-rod">{HLJOD.map(([x, n], i) => <button key={n} type="button" aria-pressed={i === db} onClick={() => setDb(i)}>{n}</button>)}</div>
        <Mal className="smatt">Hver 10 dB þýða tíu sinnum meiri hljóðorku. Frá samtali upp í rokktónleika eru 50 dB, eða hundrað þúsund sinnum meiri orka. Heyrn sem dofnar eftir hávaða kemur oft til baka á klukkustundum til vikum. Endurtekinn hávaði getur valdið skaða sem gengur ekki til baka. <H b="Gu 638; Go 369" /></Mal></>
        : <><h2>{hz(f)}</h2><Mal>Ungt fólk heyrir frá 20 upp í 20.000 Hz. Á gamals aldri er bilið oft komið niður í 50 til 8.000 Hz. <H b="Gu 638, 639" /></Mal><Sledi n="Tónn" min={6000} max={20000} step={250} v={f} set={setF} gildi={hz(f)} /><div className="takkar"><button type="button" className="adal" aria-pressed={spilar} onClick={() => setSpilar(!spilar)}>{spilar ? 'Slökkva á tóninum' : 'Spila tóninn'}</button></div><Mal className="smatt">Færðu sleðann upp þar til tónninn hverfur. Hafðu lágt stillt. Þetta er ekki heyrnarmæling, því margir hátalarar ráða illa við hæstu tónana.</Mal></>}</>
  return <Leiksvid {...ramma} lykill={`${syn}${o}${db}`} blad={blad}>
    <Strigi horn={HORN[syn]} hlidrun={0.13} min={1.2} max={30} ljomi={0.25} lysing="Hárfrumurnar í röðum eftir öllum kuðungnum">
      <group position={[0, MJO ? 0.3 : 0, 0]} ><Teppi orsok={syn === 'skerding' ? o : syn === 'desibel' ? 'havadi' : 'aldur'} st={syn === 'skerding' ? st : syn === 'desibel' ? (d >= 140 ? 1 : 0) : 0} hljod={syn === 'desibel' ? Math.min(2.2, 0.12 + (d / 60) ** 2) : syn === 'toppur' ? (spilar ? 1.6 : 0.5) : 0.35} stad={syn === 'toppur' ? stadur(f) : stadur(syn === 'desibel' ? 3000 : 1000)} />
        {(syn === 'toppur' ? [20000, 14000, 10000, 8000, 6000] : [16000, 4000, 1000, 250]).map((x) => <Merki key={x} position={stadar(stadur(x), 1.0)} texti={hz(x)} flokkur="daufur" />)}
        {syn === 'skerding' && !MJO && <><Merki position={stadar(0.3, 0.2, 0.2)} hlid={70} texti="Ytri hárfrumur" flokkur="lina" /><Merki position={stadar(0.33, -0.38, 0.2)} hlid={-70} texti="Innri hárfrumur" flokkur="lina" /></>}</group>
    </Strigi>
  </Leiksvid>
}
