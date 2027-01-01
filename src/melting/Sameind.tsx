import { useMemo } from 'react'
import { H } from '../components/Smatt'
import type { Matur, Stod } from './MaltidSena'

type Efni = Exclude<Matur, 'samloka'>
/** Mjólkursykur: glúkósi og galaktósi saman. Án laktasa helst hann heill og bakteríur ristilsins gerja hann í gas. */
function Laktosi({ klofid, gas }: { klofid: boolean; gas: boolean }) {
  const sex = '13,0 6.5,11.3 -6.5,11.3 -13,0 -6.5,-11.3 6.5,-11.3'
  return <>{gas ? [0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => <circle key={k} className="eining" cx={Math.cos(k * 2.4) * (20 + k * 7)} cy={Math.sin(k * 2.4) * (20 + k * 7)} r={6 + (k % 3) * 4} fill="#dff1ff" fillOpacity={0.25} stroke="#dff1ff" strokeWidth={1.5} />) : <>
    <g className="eining" style={{ transform: `translate(${klofid ? -34 : -15}px, ${klofid ? -8 : 0}px)` }}><polygon points={sex} fill="#ffc83d" /></g>
    <line x1={-2} x2={2} y1={0} y2={0} stroke="#b98a1c" strokeWidth={4} style={{ opacity: klofid ? 0 : 1, transition: 'opacity .6s' }} />
    <g className="eining" style={{ transform: `translate(${klofid ? 34 : 15}px, ${klofid ? 8 : 0}px)` }}><polygon points={sex} fill="#f3efe2" /></g></>}</>
}
const N = 24, D = 15
/** Lengdir bútanna sem keðjan er í eftir hverja stöð. */
const HEIL = [24], EITT = Array.from({ length: 24 }, () => 1)
const KEDJA: Record<'kolvetni' | 'protein', Record<Stod, number[]>> = {
  kolvetni: { munnur: [8, 3, 7, 2, 4], velinda: [8, 3, 7, 2, 4], magi: [5, 3, 3, 3, 4, 2, 2, 2], skeifa: [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2], tharmar: EITT, frasog: EITT, ristill: EITT },
  protein: { munnur: HEIL, velinda: HEIL, magi: [7, 5, 6, 6], skeifa: [3, 2, 4, 2, 3, 3, 2, 3, 2], tharmar: [1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 3, 1, 1, 1, 1, 1, 2, 1, 1, 1], frasog: EITT, ristill: EITT },
}
interface Pkt { x: number; y: number; s: number; tengt: boolean }
function stada(b: number[], brotid: boolean): Pkt[] {
  const u: Pkt[] = []
  if (b.length === 1) {
    for (let i = 0; i < N; i++) { const r = Math.floor(i / 8), k = r % 2 ? 7 - (i % 8) : i % 8; if (brotid) { const a = i * 0.62, q = 9 + i * 2.1; u.push({ x: Math.cos(a) * q, y: Math.sin(a) * q, s: 0, tengt: i < N - 1 }) } else u.push({ x: (k - 3.5) * D, y: (r - 1) * 26, s: 0, tengt: i < N - 1 }) }
  } else {
    const rod: { l: number; n: number }[][] = [[]]; let w = 0
    for (const n of b) { const l = n * D + 9; if (w + l > 158) { rod.push([]); w = 0 } rod.at(-1)!.push({ l, n }); w += l }
    rod.forEach((R, r) => { let x = -R.reduce((a, c) => a + c.l, 0) / 2; const y = (r - (rod.length - 1) / 2) * Math.min(27, 120 / rod.length); for (const { l, n } of R) { const h = ((u.length * 37) % 11) - 5; for (let k = 0; k < n; k++) u.push({ x: x + 12 + k * D, y: y + h * 0.7 + (n > 1 ? (k % 2 ? 3 : -3) : 0), s: 0, tengt: k < n - 1 }); x += l } })
  }
  u.forEach((p, i) => { const q = u[i + 1]; p.s = q ? Math.atan2(q.y - p.y, q.x - p.x) : 0 })
  return u
}
const AS = ['#ff6f91', '#ff9ab0', '#d94f80', '#ffb38a']
function Kedja({ e, stod, gert }: { e: 'kolvetni' | 'protein'; stod: Stod; gert: boolean }) {
  const rod: Stod[] = ['munnur', 'velinda', 'magi', 'skeifa', 'tharmar', 'frasog'], fyrri = rod[Math.max(0, rod.indexOf(stod) - 1)], b = gert ? KEDJA[e][stod] : stod === 'munnur' ? HEIL : KEDJA[e][fyrri]
  const samanbrotid = e === 'protein' && b.length === 1, p = useMemo(() => stada(b, samanbrotid), [b, samanbrotid])
  return <>{p.map((q, i) => { const r = p[i + 1], L = r && q.tengt ? Math.hypot(r.x - q.x, r.y - q.y) : D; return (
    <g key={i} className="eining" style={{ transform: `translate(${q.x}px, ${q.y}px)`, transitionDelay: `${(i % 6) * 60}ms` }}>
      <line x1={0} x2={L} y1={0} y2={0} style={{ transform: `rotate(${q.s}rad)`, opacity: q.tengt ? 1 : 0 }} stroke={e === 'kolvetni' ? '#b98a1c' : '#a34660'} strokeWidth={3} />
      {e === 'kolvetni' ? <polygon points="6.5,0 3.2,5.6 -3.2,5.6 -6.5,0 -3.2,-5.6 3.2,-5.6" fill="#ffc83d" /> : <circle r={6.2} fill={AS[(i * 7) % 4]} />}
    </g>) })}</>
}
const HALI = 'M0 0l5 3l5 -3l5 3l5 -3l5 3l5 -3'
/** Fjögur þríglýseríð: glýseról með þremur fitusýrum. */
function Fita({ stod, gert }: { stod: Stod; gert: boolean }) {
  const klofid = (stod === 'tharmar' && gert) || (stod === 'frasog' && !gert), dropar = stod === 'skeifa' ? gert : stod === 'tharmar' && !gert, hylki = stod === 'frasog' && gert
  const M = [[-42, -36], [40, -36], [-42, 38], [40, 38]], thett = [[-20, -21], [20, -21], [-20, 21], [20, 21]]
  return (
    <>
      <circle r={dropar || klofid ? 30 : 62} style={{ opacity: dropar || klofid ? 0 : 1, transition: 'all .9s' }} fill="#cfe88a" fillOpacity={0.14} stroke={hylki ? '#ff9ab0' : '#cfe88a'} strokeWidth={hylki ? 7 : 1.5} strokeDasharray={hylki ? '9 7' : undefined} />
      {M.map(([x, y], i) => { const [a, b] = dropar || klofid ? [x, y] : thett[i]; return (
        <g key={i} className="eining" style={{ transform: `translate(${a}px, ${b}px)` }}>
          <circle r={27} fill="#cfe88a" fillOpacity={0.14} stroke="#cfe88a" style={{ opacity: dropar ? 1 : 0, transition: 'opacity .9s' }} />
          {[0, 1, 2, 3, 4, 5, 6].map((k) => <circle key={k} r={3} cx={Math.cos(k * 0.9) * 29} cy={Math.sin(k * 0.9) * 29} fill="#8fae2a" style={{ opacity: dropar ? 1 : 0, transition: 'opacity .9s' }} />)}
          <rect x={-17} y={-13} width={5} height={26} rx={2.5} fill="#f4f7da" />
          {[-9, 0, 9].map((h, k) => <path key={k} d={HALI} fill="none" stroke="#cfe88a" strokeWidth={2.6} strokeLinecap="round" className="eining" style={{ transform: klofid && k !== 1 ? `translate(${-6 + i * 3}px, ${h * 2.7}px) rotate(${k ? 16 : -16}deg)` : `translate(-12px, ${h}px)` }} />)}
        </g>) })}
    </>
  )
}
export interface Skref { ur: string; ens?: string; ph?: string; hormon?: string; timi?: string }
const TIMI: Partial<Record<Stod, string>> = { magi: '2 til 4 klst.', tharmar: '3 til 5 klst. í smáþörmum', ristill: 'oftast sólarhringur eða lengur' }
const PH: Partial<Record<Stod, string>> = { magi: 'um 2', skeifa: 'brissafi um 8' }
const SKREF: Record<Efni, Record<Exclude<Stod, 'ristill'>, Skref>> = {
  kolvetni: { munnur: { ur: 'Sterkja verður maltósi, maltótríósi og dextrín', ens: 'Munnvatnsamýlasi' }, velinda: { ur: 'Amýlasinn heldur áfram í tuggunni' }, magi: { ur: 'Amýlasinn virkar í um klukkustund, þar til sýran stöðvar hann' }, skeifa: { ur: 'Það sem eftir er af sterkju verður maltósi', ens: 'Brisamýlasi', hormon: 'Sekretín' }, tharmar: { ur: 'Maltósi verður tveir glúkósar', ens: 'Maltasi, súkrasi, laktasi' }, frasog: { ur: 'Glúkósi fer í blóðið' } },
  protein: { munnur: { ur: 'Próteinið er óbreytt, aðeins tuggið' }, velinda: { ur: 'Próteinið er óbreytt' }, magi: { ur: 'Próteinið afmyndast og klofnar í peptíð', ens: 'Pepsín', hormon: 'Gastrín' }, skeifa: { ur: 'Styttri peptíð', ens: 'Trypsín, kýmótrypsín, karboxýpeptíðasi', hormon: 'CCK og sekretín' }, tharmar: { ur: 'Amínósýrur, tvípeptíð og þrípeptíð', ens: 'Peptíðasar' }, frasog: { ur: 'Amínósýrur fara í blóðið' } },
  mjolk: { munnur: { ur: 'Mjólkursykurinn er óbreyttur' }, velinda: { ur: 'Mjólkursykurinn er óbreyttur' }, magi: { ur: 'Ekkert ensím í maganum klýfur mjólkursykur' }, skeifa: { ur: 'Brissafinn klýfur ekki mjólkursykur' }, tharmar: { ur: 'Mjólkursykur verður glúkósi og galaktósi', ens: 'Laktasi' }, frasog: { ur: 'Glúkósi og galaktósi fara í blóðið' } },
  fita: { munnur: { ur: 'Fitan er í stórum dropa' }, velinda: { ur: 'Fitan er í stórum dropa' }, magi: { ur: 'Lítill hluti verður fitusýrur og tvíglýseríð', ens: 'Tungulípasi og magalípasi' }, skeifa: { ur: 'Gall sundrar dropanum í marga litla', hormon: 'CCK' }, tharmar: { ur: 'Þríglýseríð verður einglýseríð og tvær fitusýrur', ens: 'Brislípasi' }, frasog: { ur: 'Þríglýseríð sett saman aftur og pakkað í kýlómíkrón' } },
}
const HEITI: Record<Efni, string> = { kolvetni: 'Sterkja', protein: 'Prótein', fita: 'Fita', mjolk: 'Mjólkursykur' }

/** Stækkunargler sem sýnir hvað gerist við sameindirnar á hverri stöð. */
export function Staekkun({ matur, stod, gert, vantar = false }: { matur: Matur; stod: Stod; gert: boolean; vantar?: boolean }) {
  if (matur === 'mjolk' && vantar && (stod === 'tharmar' || stod === 'ristill')) return <aside className="staekkun"><div className="linsur"><figure><svg viewBox="-100 -100 200 200" role="img" aria-label={stod === 'ristill' ? 'Bakteríur gerja mjólkursykurinn í gas' : 'Mjólkursykurinn helst óklofinn'}><circle r={97} fill="#190b13" stroke="#fdeee9" strokeOpacity={0.35} strokeWidth={2} /><Laktosi klofid={false} gas={stod === 'ristill' && gert} /></svg><figcaption>{stod === 'ristill' ? (gert ? 'Vetni, koltvísýringur og stuttar fitusýrur' : 'Mjólkursykur') : 'Óklofinn, enginn laktasi'}</figcaption></figure></div><dl><div><dt>Ensím</dt><dd>{stod === 'ristill' ? 'Ensím baktería' : 'Laktasa vantar'}</dd></div></dl></aside>
  if (stod === 'ristill') return <aside className="staekkun"><dl><div><dt>Dvalartími</dt><dd>{TIMI.ristill} <H r={['jiang20']} /></dd></div><div><dt>Tekið upp</dt><dd>Vatn og jónir</dd></div><div><dt>Bakteríur mynda</dt><dd>B- og K-vítamín</dd></div></dl></aside>
  const allt = matur === 'samloka', efni: Efni[] = allt ? ['kolvetni', 'protein', 'fita'] : [matur], s = efni.map((e) => SKREF[e][stod])
  return (
    <aside className={`staekkun ${allt ? 'thrjar' : ''}`}>
      <div className="linsur">{efni.map((e, i) => (
        <figure key={e}><svg viewBox="-100 -100 200 200" role="img" aria-label={`${HEITI[e]}: ${s[i].ur}`}><circle r={97} fill="#190b13" stroke="#fdeee9" strokeOpacity={0.35} strokeWidth={2} />{e === 'fita' ? <Fita stod={stod} gert={gert} /> : e === 'mjolk' ? <Laktosi klofid={(stod === 'tharmar' && gert) || stod === 'frasog'} gas={false} /> : <Kedja e={e} stod={stod} gert={gert} />}
          {s[i].ens && gert && <g className="klippir" key={stod}><path d="M0 0L15 -9A17.5 17.5 0 1 0 15 9Z" fill="#7fd6ff" /></g>}</svg>
          <figcaption>{allt && <b>{HEITI[e]}</b>}{gert ? s[i].ur : allt ? '' : HEITI[e]}</figcaption></figure>))}</div>
      <dl style={{ opacity: gert ? 1 : 0, transition: 'opacity .6s' }}>{[['Ensím', [...new Set(s.map((x) => x.ens).filter(Boolean))].join(', ')], ['Hormón', [...new Set(s.flatMap((x) => x.hormon?.split(' og ') ?? []))].join(', ')], ['pH', PH[stod]], ['Dvalartími', TIMI[stod]]].filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    </aside>
  )
}
