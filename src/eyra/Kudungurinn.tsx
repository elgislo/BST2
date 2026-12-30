import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Sledi, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useMjukt } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { vefjaefni } from '../svid/vefur'
import { MJO } from './Eyra'
import { hz, stadur, tala, tidni, Tonn } from './hljod'
import { brun, GB, Renningur, RO, Spirall } from './spirall'

/** Bylgjan vex hægt inn að sínum stað og deyr þar snögglega út. */
const hjupur = (s: number, s0: number) => (s < s0 ? Math.exp(-(((s - s0) / 0.13) ** 2)) + 0.12 * Math.max(0, 1 - Math.abs(s - s0 + 0.1) / 0.5) : Math.exp(-(((s - s0) / 0.028) ** 2)))
const fasinn = (s: number, s0: number) => 7 * (s / Math.max(0.12, s0)) + 13 * (s / Math.max(0.12, s0)) ** 5
const L0 = new THREE.Color('#5a3a8c'), L1 = new THREE.Color('#ffb84a'), L2 = new THREE.Color('#fff2c0')
function Kud({ rul, stadurinn, synt, onStad, merki }: { rul: number; stadurinn: number; synt: boolean; onStad?: (s: number) => void; merki: { s: number; t: string; f?: string }[] }) {
  const m = useMjukt(rul, 1.6), s0 = useMjukt(stadurinn, 5), afl = useMjukt(synt ? 1 : 0, 3)
  const S = useMemo(() => new Spirall(), []), r = useRef<THREE.Group>(null), g1 = useRef<THREE.Mesh>(null), g2 = useRef<THREE.Mesh>(null), M = useRef<(THREE.Group | null)[]>([]), v = useMemo(() => new THREE.Vector3(), []), fasi = useRef(0), c = useMemo(() => new THREE.Color(), [])
  const R = useMemo(() => ({ botn: new Renningur(300, 14), gler: new Renningur(300, 22), plata: new Renningur(300, 4), grunn: new Renningur(420, 10, true), thak: new Renningur(300, 6) }), [])
  const E = useMemo(() => ({ botn: Object.assign(vefjaefni({ a: '#a88a62', b: '#6a4c34', tid: 9, hryf: 0.008, gljai: 0.4, tvihlida: true })), gler: new THREE.MeshPhysicalMaterial({ color: '#8fb8ff', transparent: true, opacity: 0.13, roughness: 0.1, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }), plata: vefjaefni({ a: '#b89a6c', b: '#7a5c3c', tid: 12, hryf: 0.006, gljai: 0.4, tvihlida: true }), grunn: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.4, clearcoat: 0.6, side: THREE.DoubleSide, emissive: '#ffffff', emissiveIntensity: 0 }), thak: new THREE.MeshPhysicalMaterial({ color: '#f0a8c8', transparent: true, opacity: 0.28, roughness: 0.2, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }), gluggi: new THREE.MeshPhysicalMaterial({ color: '#f0a08a', roughness: 0.4, clearcoat: 0.6, side: THREE.DoubleSide }) }), [])
  // Grunnhimnan lýsir sjálf þar sem hún sveiflast.
  useMemo(() => { E.grunn.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vColor.rgb*max(0.,vColor.r-.42)*.8;') } }, [E])
  const y = (s: number) => afl.current! * hjupur(s, s0.current!) * Math.sin(fasi.current - fasinn(s, s0.current!))
  useFrame((_, dt) => {
    fasi.current += Math.min(dt, 0.05) * 7; const nytt = S.setja(m.current!), hr = r.current; if (hr) { hr.rotation.x = -Math.PI / 2 * (1 - m.current!) * 0.66 - 0.42 * m.current!; hr.scale.setScalar(THREE.MathUtils.lerp(MJO ? 0.95 : 1.55, MJO ? 3 : 3.9, m.current!)) }
    if (nytt) { const hring = (a: number, b: number) => (s: number, k: number): [number, number] => { const w = a + (b - a) * k; return [RO(s) * Math.cos(w), RO(s) * Math.sin(w)] }; R.botn.uppfaera(S, hring(Math.PI * 0.94, Math.PI * 1.62)); R.gler.uppfaera(S, hring(-Math.PI * 0.38, Math.PI * 0.94)); R.plata.uppfaera(S, (s, k) => [-RO(s) + (brun(s) + RO(s)) * k, 0]) }
    R.grunn.uppfaera(S, (s, k) => [brun(s) + (RO(s) * 1.0 - brun(s)) * k, 0.42 * y(s) * Math.sin(Math.PI * Math.min(1, k * 1.05))])
    R.thak.uppfaera(S, (s, k) => { const u0 = brun(s) - 0.12, w = 0.9; return [u0 + (RO(s) * Math.cos(w) - u0) * k, RO(s) * Math.sin(w) * k + 0.25 * y(s) * Math.sin(Math.PI * k)] })
    const C = R.grunn.geo.attributes.color as THREE.BufferAttribute; for (let i = 0; i <= 420; i++) { const s = i / 420, q = Math.min(1, afl.current! * hjupur(s, s0.current!) * 1.15); c.copy(L0).lerp(L1, Math.min(1, q * 1.5)).lerp(L2, Math.max(0, q - 0.6) * 1.6); for (let j = 0; j <= 10; j++) C.setXYZ(i * 11 + j, c.r, c.g, c.b) } C.needsUpdate = true
    const p = 0.055 * afl.current! * Math.sin(fasi.current); for (const [g, a, st] of [[g1.current, 0.48, 1], [g2.current, -0.48, -1]] as const) if (g) { S.punktur(0, 0, a, v); const o = S.o; g.position.copy(v); g.position.x += -o[1] * (p * st - 0.01); g.position.y += o[0] * (p * st - 0.01); g.rotation.set(Math.PI / 2, 0, 0); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(-o[1], o[0], 0)) }
    merki.forEach((x, i) => { const g = M.current[i]; if (g) S.punktur(x.s, RO(x.s) * (x.f ? 0.7 : 1.5), 0, g.position) })
  })
  const smella = onStad ? { onClick: (e: ThreeEvent<MouseEvent>) => { if (e.delta > 6) return; e.stopPropagation(); const p = r.current!.worldToLocal(e.point.clone()); let b = 0, d = 9; for (let i = 0; i < S.n; i++) { const q = Math.hypot(S.c[i * 3] - p.x, S.c[i * 3 + 1] - p.y, S.c[i * 3 + 2] - p.z); if (q < d) { d = q; b = i } } onStad(b / (S.n - 1)) }, onPointerOver: () => { document.body.style.cursor = 'pointer' }, onPointerOut: () => { document.body.style.cursor = '' } } : { raycast: () => null }
  return <group ref={r}>
    <mesh geometry={R.botn.geo} material={E.botn} frustumCulled={false} raycast={() => null} /><mesh geometry={R.plata.geo} material={E.plata} frustumCulled={false} raycast={() => null} /><mesh geometry={R.grunn.geo} material={E.grunn} frustumCulled={false} raycast={() => null} /><mesh geometry={R.thak.geo} material={E.thak} renderOrder={2} frustumCulled={false} raycast={() => null} /><mesh key={onStad ? 's' : 'o'} geometry={R.gler.geo} material={E.gler} renderOrder={3} frustumCulled={false} {...smella} />
    <mesh ref={g1} material={E.gluggi} raycast={() => null}><circleGeometry args={[0.045, 32]} /></mesh><mesh ref={g2} material={E.gluggi} raycast={() => null}><circleGeometry args={[0.045, 32]} /></mesh>
    <Agnir n={600} litur="#ffd8a0" r={0.0035} ljos={0.5} f={(i, _t, o) => { const s = (Math.floor(i / 4) + 0.5) / 150, k = i % 4; S.punktur(s, brun(s) + GB(s) * [0.2, 0.5, 0.65, 0.8][k], 0.05 + 0.42 * y(s) * Math.sin(Math.PI * [0.2, 0.5, 0.65, 0.8][k]), o.position) }} />
    {merki.map((x, i) => <group key={x.f ? `f${i}` : x.t} ref={(g) => { M.current[i] = g }}><Merki position={[0, 0, 0]} texti={x.t} flokkur={x.f ?? 'daufur'} hlid={0} breyta={x.f ? (e) => { e.style.marginTop = '-46px' } : undefined} /></group>)}
  </group>
}
const HORN: Horn = { fra: [0, 0.4, MJO ? 11 : 10], a: [0, MJO ? -1.5 : 0, 0] }
const DAEMI: [string, number][] = [['Bassatromma', 60], ['Kammertónn', 440], ['Fuglasöngur', 4000]]
const SPIL = [100, 300, 1000, 3000, 9000]
export default function Kudungurinn({ ramma }: { ramma: Rammi }) {
  const [rul, setRul] = useState(() => (location.hash.split('/')[3] === 'beinn' ? 0 : 1)), [lf, setLf] = useState(Math.log10(1000)), [hljod, setHljod] = useState(false), [leikur, setLeikur] = useState<{ i: number; rod: number[]; svar: number | null; rett: number } | null>(null), t = useRef<Tonn | null>(null)
  const nu = leikur && leikur.i < leikur.rod.length ? leikur.rod[leikur.i] : null, f = nu ? nu : 10 ** lf, s0 = stadur(f), synt = !leikur || leikur.svar !== null
  useEffect(() => { if (hljod) { if (!t.current) t.current = new Tonn(f); else t.current.tidni(f) } else { t.current?.haetta(); t.current = null } }, [hljod, f])
  useEffect(() => () => t.current?.haetta(), [])
  const byrja = () => { setHljod(false); setRul(0); setLeikur({ i: 0, rod: SPIL.map((x) => [Math.random(), x * 2 ** (Math.random() - 0.5)] as const).sort((a, b) => a[0] - b[0]).map((x) => Math.round(x[1] / 10) * 10), svar: null, rett: 0 }) }
  const attund = leikur?.svar != null && nu ? Math.log2(tidni(leikur.svar) / nu) : 0, hitti = Math.abs(attund) < 1
  const kv = [20000, 5000, 1000, 200].map((x) => ({ s: stadur(x), t: hz(x) }))
  return <Leiksvid {...ramma} lykill={leikur ? `l${leikur.i}${leikur.svar !== null}` : `${rul > 0.5}${s0 < 0.25}${s0 > 0.75}`} blad={leikur ? (nu ? <><p className="talning">{leikur.i + 1} / {leikur.rod.length}, {leikur.rett} rétt</p><h2>Hvar lendir {hz(nu)}?</h2>
      {leikur.svar === null ? <><Mal>Smelltu á staðinn á himnunni sem svarar þessum tóni.</Mal><div className="takkar"><button type="button" onClick={() => new Tonn(nu, { t: 1.2 })}>Spila tóninn</button><button type="button" onClick={() => setLeikur(null)}>Hætta</button></div></> : <><p className={`domur ${hitti ? 'rett' : 'rangt'}`}>{hitti ? 'Rétt svæði' : attund > 0 ? 'Of nálægt gluggunum' : 'Of nálægt toppnum'}</p><Mal>Þú smelltir þar sem {hz(tidni(leikur.svar))} lenda. {hz(nu)} lenda um {tala(s0 * 35)} mm frá gluggunum. <H b="Gu 636" r={['greenwood90']} /></Mal><div className="takkar"><button type="button" className="adal" onClick={() => setLeikur({ ...leikur, i: leikur.i + 1, svar: null, rett: leikur.rett + (hitti ? 1 : 0) })}>Næsta</button></div></>}</>
      : <><h2>{leikur.rett} af {leikur.rod.length} rétt</h2><Mal>Háir tónar lenda við gluggana og djúpir tónar við toppinn. <H b="Gu 635, 636" /></Mal><div className="takkar"><button type="button" className="adal" onClick={byrja}>Aftur</button><button type="button" onClick={() => setLeikur(null)}>Skoða</button></div></>)
    : <><h2>{s0 < 0.25 ? 'Hár tónn, fremst' : s0 > 0.75 ? 'Djúpur tónn, innst' : 'Hver tónn á sinn stað'}</h2>
      <Mal>{s0 < 0.25 ? 'Þræðirnir næst gluggunum eru stuttir og stífir. Þeir sveiflast bara með háum tónum og bylgjan deyr þar út.' : s0 > 0.75 ? 'Þræðirnir við toppinn eru langir og meira en hundrað sinnum linari. Djúpir tónar fara alla leið þangað.' : 'Kuðungurinn greinir hljóð í sundur eftir tónhæð. Ístaðið ýtir á vökvann og bylgja fer eftir grunnhimnu kuðungsins. Hún nær hámarki á einum stað og heilinn les tónhæðina af honum.'} <H b="Gu 635, 636, 638" /></Mal>
      <Sledi n="Tónn" min={Math.log10(25)} max={Math.log10(20000)} step={0.005} v={lf} set={setLf} gildi={hz(10 ** lf)} /><Sledi n="Rúlla upp" min={0} max={1} v={rul} set={setRul} gildi={rul > 0.95 ? 'eins og í eyranu' : rul < 0.05 ? 'beinn' : ''} />
      <div className="takkar"><button type="button" className="adal" aria-pressed={hljod} onClick={() => setHljod(!hljod)}>{hljod ? 'Slökkva á tóninum' : 'Spila tóninn'}</button><button type="button" onClick={() => setRul(rul > 0.5 ? 0 : 1)}>{rul > 0.5 ? 'Rétta úr honum' : 'Rúlla upp'}</button><button type="button" onClick={byrja}>Leikur</button></div>
      <div className="valkostir i-rod">{DAEMI.map(([n, x]) => <button key={n} type="button" aria-pressed={Math.abs(lf - Math.log10(x)) < 0.01} onClick={() => setLf(Math.log10(x))}>{n}</button>)}</div>
      <Mal className="smatt">Kuðungurinn er um 35 mm langur. Þegar ístaðið ýtir inn bungar kringlótti glugginn út, því vökvinn þjappast ekki. Hreyfingin er hægð og ýkt. <H b="Gu 635, 636" r={['greenwood90']} /></Mal></>}>
    <Strigi horn={HORN} hlidrun={0.13} min={2} max={34} ljomi={0.35} lysing="Kuðungurinn með bylgju á grunnhimnunni">
      <Kud rul={rul} stadurinn={s0} synt={synt} onStad={leikur && nu && leikur.svar === null ? (s) => setLeikur({ ...leikur, svar: s }) : undefined} merki={leikur ? (leikur.svar !== null ? [{ s: leikur.svar, t: 'Þú', f: ' ' }, { s: s0, t: hz(f), f: 'valinn' }] : [{ s: 0.01, t: 'Gluggarnir' }, { s: 0.99, t: 'Toppurinn' }]) : [{ s: s0, t: hz(f), f: 'valinn' }, ...kv.filter((x) => Math.abs(x.s - s0) > 0.07)]} />
    </Strigi>
  </Leiksvid>
}
