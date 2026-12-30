import { Suspense, useMemo, useState } from 'react'
import { SphereGeometry } from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Aed, Hluti, ror, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useMjukt, type P3 } from '../sjukdomar/Senur'
import { Agnir, Fljot } from '../svid/Agnir'
import { Leiksvid, slembi, Strigi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { frumusnid, SKURD, SNIDMID as M, ut } from './frumur'
import { MJO } from './Likon'

const NA = '#ffd24a', CL = '#6fe08a', VATN = '#6fc8ff', CA = '#ff9a3a', ACH = '#ffe06a'
/** Prótein í himnu: tveir helmingar með opi á milli. */
function Hlid({ p, w = 0, litur, opid, k = 1 }: { p: P3; w?: number; litur: string; opid: boolean; k?: number }) {
  const b = useMjukt(opid ? 1 : 0, 3)
  return <Agnir n={2} litur={litur} ljos={opid ? 0.4 : 0.1} f={(i, _t, o) => { const s = i ? 1 : -1, d = (0.15 + 0.1 * b.current) * k; o.position.set(p[0] + Math.cos(w) * d * s, p[1] + Math.sin(w) * d * s, p[2]); o.rotation.set(0, 0, w + s * 0.12 * (1 - b.current)) }}><capsuleGeometry args={[0.14 * k, 0.5 * k, 8, 16]} /></Agnir>
}
type Skref = 0 | 1 | 2 | 3 | 4
const SKREF: { t: string; h: string; x: string; b: string; r?: string[] }[] = [
  { t: 'Hvíld', h: 'Fruman bíður', x: 'Saltdælan heldur natríum úti. Það knýr ferju neðst í frumunni sem dregur klóríð inn, svo fruman er hlaðin klóríði.', b: '', r: ['elaziz26'] },
  { t: 'Boðið', h: 'Taugin losar asetýlkólín', x: 'Það sest á M3-viðtaka á botni frumunnar. Sams konar viðtaki er í tárakirtlinum.', b: 'RD 166', r: ['elaziz26'] },
  { t: 'Kalsíum', h: 'Kalsíum flæðir úr geymslunni', x: 'Viðtakinn opnar kalsíumgeymsluna inni í frumunni og kalsíum dreifist um hana.', b: '', r: ['elaziz26'] },
  { t: 'Klóríð', h: 'Klóríð streymir út', x: 'Kalsíum opnar klóríðgöng við holið. Þau ráða mestu um hve mikið munnvatn verður til.', b: '', r: ['elaziz26'] },
  { t: 'Vatnið', h: 'Natríum og vatn elta', x: 'Klóríð er neikvætt og togar natríum með sér á milli frumnanna. Vatn fylgir saltinu og munnvatnið rennur af stað.', b: '', r: ['elaziz26'] },
]
const LOK = '#ff4a6a'
function Senan({ s, lokad }: { s: Skref; lokad: boolean }) {
  const f = useMemo(frumusnid, []), e = lokad ? Math.min(s, 1) : s, kj = useMemo(() => new SphereGeometry(0.95, 40, 28), []), ae = useMemo(() => ror([[-9, -5.4, -0.6], [-4, -5.75, -0.2], [1, -5.6, 0], [5, -5.3, -0.3], [9, -4.6, -1]], 0.62, 80, 18), []), ta = useMemo(() => ror([[-7.6, -3.9, 1.2], [-5.6, -4.3, 1.1], [-3.8, -4.5, 0.9], [-2.4, -4.45, 0.8]], 0.17, 50, 12), [])
  const er = useMemo(() => [0, 1, 2].map((i) => ror([[-1.35 + i * 0.1, -0.5 + i * 0.42, SKURD], [-0.5, -0.1 + i * 0.42, SKURD + 0.05], [0.5, -0.12 + i * 0.42, SKURD + 0.05], [1.35 - i * 0.1, -0.55 + i * 0.42, SKURD]], 0.13, 40, 12)), []), ca = useMjukt(e >= 2 ? 1 : 0, 0.9), los = useMjukt(e >= 2 ? 1 : 0, 0.6)
  const G = { cl: useMjukt(e >= 3 ? 1 : 0.0, 1.2), clinn: useMjukt(e >= 3 ? 0.9 : 0.12, 1.2), na: useMjukt(e >= 4 ? 0.9 : 0, 1), v: useMjukt(e >= 4 ? 1 : 0, 1), a: useMjukt(s >= 1 ? 1 : 0, 2) }, hl = (r: number, z = SKURD + 0.12): P3 => [Math.sin(0.3) * r, M.y - Math.cos(0.3) * r, z]
  return <group position={[0, -1.4, 0]}>
    {f.map((x, i) => <Hluti key={i} geo={x.geo} gerd={i === 4 ? { a: '#e89a96', b: '#c0686a', tid: 1.1, hryf: 0.01, gljai: 0.5 } : { a: '#b86a74', b: '#7c3c4c', tid: 1.1, hryf: 0.014, gljai: 0.4 }} />)}
    <Hluti geo={kj} gerd={{ a: '#7a5ab8', b: '#4a2e84', tid: 2.4, hryf: 0.02 }} stad={[0, -1.95, SKURD - 0.1]} />
    {er.map((g, i) => <Hluti key={i} geo={g} gerd={{ a: '#f0c070', b: '#b07a30', tid: 3 }} valid={e >= 2} />)}
    <Aed geo={ae} litur="#c03a3a" dokk="#7a1a1e" ljos="#ff8a7a" puls={0.4} hradi={0.6} />
    <Aed geo={ta} litur="#e8c85a" dokk="#a8842a" ljos="#fff2a0" puls={s >= 1 ? 1.3 : 0.05} hradi={1.6} /><mesh position={[-2.1, -4.4, 0.85]}><sphereGeometry args={[0.42, 28, 20]} /><meshPhysicalMaterial color="#e8c85a" roughness={0.4} clearcoat={0.6} envMapIntensity={0.4} /></mesh>
    {/* Amýlasakorn við holið: nokkur renna saman við himnuna og tæmast þegar kalsíum hækkar */}
    <Agnir n={26} litur="#ff7a9a" ljos={0.2} f={(i, t, o) => { const w = (slembi(i, 1) - 0.5) * 0.42, r = 4.1 + slembi(i, 2) * 2.4, u = (slembi(i, 3) + t * 0.09) % 1, laus = slembi(i, 4) < 0.55 * los.current, q = laus ? r - (r - 2.4) * u : r, p = ut(w * (q < 3.4 ? 1.5 : 1), q, SKURD + 0.1); o.position.copy(p); o.scale.setScalar(laus ? Math.min(1, (1 - u) * 5, u * 8) * (q < 3.3 ? 0.55 : 1) : 1) }}><sphereGeometry args={[0.2, 18, 14]} /></Agnir>
    <Agnir n={70} litur={CA} ljos={0.9} f={(i, t, o) => { const k = ca.current * 1.2 - slembi(i, 6) * 0.2; if (k <= 0.02) return false; const w = (slembi(i, 1) - 0.5) * 0.48, r = 4 + slembi(i, 2) * 6.4, z = ut(w, r, SKURD + 0.12), a = Math.min(1, k); o.position.set((slembi(i, 3) - 0.5) * 2, 0.1, SKURD + 0.1).lerp(z, a); o.position.x += 0.08 * Math.sin(t * 2 + i); o.position.y += 0.08 * Math.cos(t * 1.7 + i * 2); o.scale.setScalar(Math.min(1, k * 2)) }}><sphereGeometry args={[0.075, 12, 10]} /></Agnir>
    <Fljot leid={lokad ? [[-2, -4.2, 0.95], [-1.6, -4.05, 1.1], [-1.5, -4.2, 1.5], [-0.4, -4.9, 1.7]] : [[-2, -4.2, 0.95], [-1.6, -3.95, 1], [-1.25, -3.7, 0.95]]} n={22} litur={ACH} magn={() => G.a.current} r={0.08} hradi={0.3} dreif={0.16} />
    <Fljot leid={[[1.5, -5.3, 0.6], [1.35, -4.2, 0.9], [1.3, -3.2, 0.95], [1.1, -0.6, 0.95], [0.2, 1.9, 0.95], [-0.42, 3.4, 0.95]]} n={40} litur={CL} magn={() => G.clinn.current} r={0.1} hradi={0.12} dreif={0.16} />
    <Fljot leid={[[-0.42, 3.2, 0.95], [-0.42, 4.2, 0.95], [-0.7, 5.6, 0.7], [-1.2, 7.4, 0.3]]} n={26} litur={CL} magn={() => G.cl.current} r={0.1} hradi={0.2} dreif={0.14} />
    <Fljot leid={[hl(12.4), hl(11), hl(8), hl(5), hl(3), [0.4, 6, 0.6], [0.2, 7.6, 0.3]]} n={30} litur={NA} magn={() => G.na.current} r={0.1} hradi={0.12} dreif={0.04} />
    <Fljot leid={[[0.4, -5, 1], [0.6, -3.4, 1.1], [0.7, 0.4, 1.1], [0.5, 3, 1.05], [0.45, 4.2, 1], [0.6, 6, 0.6], [0.9, 7.8, 0]]} n={90} litur={VATN} magn={() => G.v.current} r={0.07} hradi={0.17} dreif={0.13} ljos={0.8} />
    <Hlid p={[-1.25, -3.52, SKURD + 0.1]} w={-0.12} litur="#ffcf5a" opid={s >= 1 && !lokad} k={0.9} /><Hlid p={[1.3, -3.52, SKURD + 0.1]} w={0.12} litur="#5ad0a0" opid k={0.9} /><Hlid p={[-0.42, 4.02, SKURD + 0.1]} litur="#4ab06a" opid={e >= 3} k={0.85} /><Hlid p={[0.45, 4.02, SKURD + 0.1]} litur="#4a90e8" opid k={0.85} />
    {lokad && <mesh position={[-1.25, -3.95, SKURD + 0.35]}><icosahedronGeometry args={[0.26, 1]} /><meshPhysicalMaterial color={LOK} emissive={LOK} emissiveIntensity={0.5} roughness={0.35} /></mesh>}
    <Merki position={[-1.25, -3.6, 1]} hlid={-70} texti="M3-viðtaki" flokkur="lina" /><Merki position={[-0.42, 4.1, 1]} hlid={-90} texti="Klóríðgöng" flokkur="lina" />
    {!MJO && <><Merki position={[1.3, -3.6, 1]} hlid={120} texti="Ferja fyrir klóríð" flokkur="lina" /><Merki position={[0.45, 4.1, 1]} hlid={90} texti="Vatnsgöng" flokkur="lina" /><Merki position={[1.2, 0.1, 1]} hlid={130} texti="Kalsíumgeymsla" flokkur="lina" /><Merki position={[0.4, 2.1, 1]} hlid={150} texti="Amýlasakorn" flokkur="lina" /><Merki position={[0, 6.6, 0]} texti="Holið" flokkur="daufur" /><Merki position={[-5.6, -4.1, 1.1]} texti="Taug" flokkur="daufur" /><Merki position={[4.4, -5.4, 0]} texti="Háræð" flokkur="daufur" /></>}
  </group>
}
export default function Kirtilfruman({ ramma }: { ramma: Rammi }) {
  const [s, setS] = useState<Skref>(0), [lokad, setL] = useState(false), S = SKREF[s], stopp = lokad && s > 0
  return <Leiksvid {...ramma} lykill={`${s}${lokad}`} blad={<><p className="talning">{s + 1} / 5</p><h2>{stopp ? 'Hvað ef viðtakinn lokast?' : S.h}</h2>{s === 0 && <Mal className="smatt">Munnvatnið skolar burt bakteríum og ver tennurnar. Hér sérðu hvernig ein kirtilfruma býr það til, skref fyrir skref. <H b="Gu 776" /></Mal>}
    <Mal>{stopp ? <>Þá kemst boðið ekki inn. Þetta gera lyf sem loka múskarínviðtökum. Kalsíum hækkar ekki, klóríðgöngin haldast lokuð og munnurinn þornar. <H b="Ro 555; RD 184" /></> : <>{S.x} <H b={S.b} r={S.r} /></>}</Mal>
    <div className="valkostir i-rod" role="group" aria-label="Skref">{SKREF.map((x, i) => <button key={x.t} type="button" aria-pressed={i === s} onClick={() => setS(i as Skref)}>{x.t}</button>)}</div>
    <div className="takkar"><button type="button" className="adal" onClick={() => setS(((s + 1) % 5) as Skref)}>{s === 4 ? 'Byrja aftur' : 'Næsta skref'}</button><button type="button" aria-pressed={lokad} onClick={() => { setL(!lokad); if (!s) setS(4) }}>{lokad ? 'Opna viðtakann' : 'Hvað ef viðtakinn lokast?'}</button></div>
    <ul className="lykill i-rod">{([['Klóríð', CL], ['Natríum', NA], ['Vatn', VATN], ['Kalsíum', CA]] as const).map(([n, c]) => <li key={n}><i style={{ background: c }} />{n}</li>)}</ul></>}>
    <Strigi horn={{ fra: MJO ? [-2, 2, 31] : [-3.2, 1.6, 25], a: [0, MJO ? -3.4 : -1.7, 0] }} hlidrun={0.12} min={4} max={60} ljomi={0.24} lysing="Kirtilfruma í munnvatnskirtli, skorin eftir endilöngu"><Suspense fallback={null}><Senan s={s} lokad={lokad} /></Suspense></Strigi>
  </Leiksvid>
}
