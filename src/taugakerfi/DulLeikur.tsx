/** Leikurinn „Upp úr rúminu“: manneskjan fer á fætur og notandinn heldur þrýstingnum í höfðinu mátulegum með reipinu. */
import { Suspense, useCallback, useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { Kafa } from '../heilinn/Kafa'
import type { Rammi } from '../lifur/efni'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { useNytt } from '../svid/Simi'
import { stokkva } from '../svid/leid'
import { nyr, rettTog, type Hvad, type Leikur, type Orsok } from './dulherma'
import { DulLeiksena, nyttLeikgogn, type Leikgogn } from './DulLeiksvid'
import { SLAG } from './DulReipi'
import { iTexta, Simaspjald, useBotn, useDrag } from './DulSpjald'

const HORN: Horn = { fra: [-36.6, 9.2, 20], a: [0, 2.1, 0] }, HORN_S: Horn = { fra: [-26, 6, 17], a: [0, 0, 0] }
const TAP: Record<Orsok, [string, ReactNode]> = {
  hemlad: ['Sefið togaði of fast', <>Þá hægir á hjartanu og það dælir minna. Mjög sterk boð um flökkutaugina geta jafnvel stöðvað það í nokkrar sekúndur. <H b="Gu 736" /></>],
  upp: ['Blóðið varð eftir í fótunum', <>Þegar staðið er upp dregur þyngdaraflið blóðið niður og þrýstingurinn í höfðinu fellur. Drifið átti að herða á hjartanu og þrengja æðarnar strax. <H b="Gu 173, 207" /></>],
  seint: ['Rétt tog, en of seint', <>Þrýstingurinn var þegar fallinn þegar drifið tók við sér. Heilbrigt þrýstingsviðbragð er byrjað áður en þú finnur fyrir nokkru. <H b="Gu 207" /></>],
  slakt: ['Of laust tog', <>Drifið togaði, en ekki nóg til að ná blóðinu upp í höfuðið. <H b="Gu 205, 207" /></>],
  blod: ['Það leið yfir manneskjuna við að sjá blóð', <>Sefið hægði á hjartanu og æðarnar í vöðvunum víkkuðu á sama tíma. Þá fellur þrýstingurinn hratt. Þetta getur gerst í miklu uppnámi. <H b="Gu 204, 233" r={['gilchrist12']} /></>],
  lengi: ['Drifið togaði of lengi', <>Höfuðið var ekki nógu hátt uppi til að þurfa svona mikið drif. Þrýstinemarnir eiga að slaka á því um leið og þrýstingurinn hækkar. <H b="Gu 205, 206" /></>],
  bregda: ['Þrýstingurinn rauk upp', <>Þegar okkur bregður rýkur drifið upp og þrýstingurinn með. Sefið þurfti að toga á móti þar til viðbragðið rann af. <H b="Gu 205, 206" /></>],
  nidur: ['Of hár þrýstingur í höfðinu', <>Þegar höfuðið er niðri þarf ekkert að dæla blóðinu upp. Þá á sefið að hægja á hjartanu og æðarnar að víkka. <H b="Gu 173, 206" /></>],
}
/** Þrýstingurinn og togið frá upphafi til enda. */
function Saga({ s }: { s: Leikur }) {
  const T = Math.max(1, s.t), X = (t: number) => (t / T) * 300, Y = (v: number) => 40 - Math.max(-1.25, Math.min(1.25, v)) * 28, L = (k: 'p' | 'u') => s.saga.map((q, i) => `${i ? 'L' : 'M'}${X(q.t).toFixed(1)} ${Y(q[k]).toFixed(1)}`).join('')
  return <figure className="dl-saga"><svg viewBox="0 0 300 80" role="img" aria-label="Þrýstingurinn í höfðinu og togið þitt í leiknum"><rect x="0" y={Y(0.5)} width="300" height={Y(-0.5) - Y(0.5)} rx="4" fill="#2f7a58" opacity=".45" />{s.rod.filter((v) => v.t < s.t).map((v) => <line key={v.t} x1={X(v.t)} x2={X(v.t)} y1="4" y2="76" stroke="#fdeee9" opacity=".16" />)}<path d={L('u')} fill="none" stroke="#ffc45a" strokeWidth="1.6" opacity=".85" /><path d={L('p')} fill="none" stroke="#ff5a5a" strokeWidth="2.6" strokeLinejoin="round" /></svg><figcaption><span><i className="dl-p" />Þrýstingur</span><span><i className="dl-u" />Togið þitt</span><span><i className="dl-g" />Mátulegt</span></figcaption></figure>
}
const SPURT: [string, ReactNode][] = [
  ['Hver sér um þetta í alvöru?', <>Þrýstingsviðbragðið. Í veggjum hálsslagæða og ósæðarboga eru nemar sem finna hvað þrýstingurinn teygir á þeim. Þeir senda boð í mænukylfuna, sem herðir þá á drifinu eða sefinu. <H b="Gu 205, 206" /></>],
  ['Hve fljótt gerist það?', <>Á sekúndum. Dultaugakerfið getur tvöfaldað púlsinn á 3 til 5 sekúndum og blóðþrýstinginn á 10 til 15. Það getur líka fellt þrýstinginn svo hratt að það líði yfir mann eftir 10 til 15 sekúndur. <H b="Gu 729" /></>],
  ['Hvað gerist ef viðbragðið vantar?', <>Þá sveiflast þrýstingurinn miklu meira yfir daginn. Hjá hundum þar sem taugarnar frá nemunum voru skornar sveiflaðist hann frá 50 og upp fyrir 160 mmHg við daglegar athafnir. Venjulega hélst hann milli 85 og 115. <H b="Gu 207" /></>],
  ['Af hverju hjálpar að detta?', <>Þegar við liggjum er höfuðið í sömu hæð og hjartað. Þá þarf ekki lengur að dæla blóðinu upp í móti og það ratar aftur í heilann. <H b="Gu 173, 207" /></>],
  ['Hverju er sleppt í leiknum?', <>Hér stýrir eitt reipi bæði hjarta og æðum. Í alvöru fá flestar æðar bara driftaugar og þær víkka þegar drifið slakar á. Seftaugarnar ná aðallega til hjartans. Mælirinn sýnir engar mældar tölur. <H b="Gu 201, 202" /></>],
]
const TAKN: Record<Hvad, ReactNode> = {
  liggja: <path d="M3 18h18M4 14.500h10l6-1M5.500 10a1.700 1.700 0 1 0 .1 0" />, sitja: <path d="M9 3.500a1.700 1.700 0 1 0 .1 0M9 9v6h6v6M5 21v-6" />, standa: <path d="M12 2.500a1.700 1.700 0 1 0 .1 0M12 8v7M8.500 21l3.500-6 3.500 6M8 11h8" />,
  beygja: <path d="M18 9.500a1.700 1.700 0 1 0 .1 0M15 9.500L8 8M8 8v13M14 10v6" />, bregda: <path d="M12 4v10M12 18.500v1M5 6l2 2M19 6l-2 2" />, blod: <path d="M12 4c4 5.500 5.500 8 5.500 10.500a5.500 5.500 0 0 1-11 0C6.500 12 8 9.500 12 4z" />,
}
/** Mælirinn efst: þrýstingurinn í höfðinu frá yfirliði til of hás, og það sem kemur næst. */
function Maelir({ G }: { G: RefObject<Leikgogn> }) {
  const nal = useRef<HTMLSpanElement>(null), rot = useRef<HTMLDivElement>(null), naest = useRef<HTMLDivElement>(null), rad = useRef<HTMLParagraphElement>(null), [n, setN] = useState(0)
  useEffect(() => {
    let id = 0, f0 = -1
    const f = () => {
      id = requestAnimationFrame(f); const s = G.current.s, r = rot.current; if (!r) return
      nal.current!.style.left = `${50 + Math.max(-1.3, Math.min(1.3, s.p)) * 36}%`; r.style.setProperty('--svimi', s.svimi.toFixed(3)); r.style.setProperty('--hiti', s.hiti.toFixed(3)); r.classList.toggle('graent', Math.abs(s.p) < 0.5)
      if (s.naest !== f0) { f0 = s.naest; setN(f0) }
      const v = s.rod[s.naest], b = v ? v.t - s.t : 9, bil = v ? v.t - (s.rod[s.naest - 1]?.t ?? 0) : 1, q = naest.current; q?.style.setProperty('--b', `${Math.max(0, Math.min(1, b / bil)) * 100}%`); q?.classList.toggle('nu', b < 0.9)
      const mis = rettTog(s) - s.u, x = s.lok ? '' : s.p < -0.55 ? 'Togaðu til hægri!' : s.p > 0.55 ? 'Togaðu til vinstri!' : s.dagur === 1 && s.t < 3 ? 'Haltu nálinni í græna reitnum' : Math.abs(mis) < 0.3 || s.dagur > 1 ? '' : mis > 0 ? 'Meira drif' : 'Meira sef', p = rad.current; if (p) { if (p.textContent !== x) p.textContent = x; p.className = `dl-radgjof ${s.p < -0.55 || (Math.abs(s.p) <= 0.55 && mis > 0) ? 'drif' : 'sef'}` }
    }
    f(); return () => cancelAnimationFrame(id)
  }, [G])
  const v = G.current.s.rod[n]
  return <><div className="dl-maelir" ref={rot} role="img" aria-label="Þrýstingurinn í höfðinu"><b>Þrýstingur í höfðinu</b><div className="dl-braut"><i className="dl-graent" /><span ref={nal} /></div><div className="dl-endar"><span>Yfirlið</span><span>Mátulegt</span><span>Of hátt</span></div></div>
    {v && <div className={`dl-naest ${v.hvad === 'bregda' || v.hvad === 'blod' ? 'ovaent' : ''}`} ref={naest}><small>Næst</small><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{TAKN[v.hvad]}</svg><b>{v.hvad === 'bregda' ? 'Eitthvað óvænt' : v.texti}</b><i /></div>}
    <p className="dl-radgjof" ref={rad} /></>
}

export function DulLeikur({ ramma, haetta }: { ramma: Rammi; haetta: () => void }) {
  const G = useRef<Leikgogn>(null as unknown as Leikgogn); G.current ??= nyttLeikgogn(); const botn = useBotn(), ny = useNytt(), x0 = useRef(0)
  const [fasi, setFasi] = useState<'byrjun' | 'spil' | 'lok'>('byrjun'), [dagur, setDagur] = useState(1), [ferd, setFerd] = useState(0), [meira, setMeira] = useState(false), s = G.current.s
  const byrja = useCallback((d: number) => { const g = G.current; g.s = nyr(d, 1 + Math.floor(Math.random() * 1e6)); g.fasi = 'spil'; g.t = 0; g.lykill = 0; setDagur(d); setFerd((n) => n + 1); setMeira(false); setFasi('spil') }, [])
  const lok = useCallback(() => setFasi('lok'), []), vann = s.lok === 'vann', naesti = vann ? dagur + 1 : dagur
  useDrag({ byrja: () => { const g = G.current; if (g.fasi !== 'spil') return false; x0.current = g.s.u; g.s.mark = g.s.u; g.s.haldid = true; return true }, dreg: (dx) => { const g = G.current; g.s.mark = Math.max(-1, Math.min(1, x0.current + dx / (g.L0 * SLAG))) }, sleppa: () => { G.current.s.haldid = false } })
  useEffect(() => {
    const n = (e: KeyboardEvent) => { if (iTexta(e)) return; const g = G.current; if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); if (!g.lykill) g.s.mark = g.s.u; g.lykill = e.key === 'ArrowRight' ? 1 : -1 } else if ((e.key === ' ' || e.key === 'Enter') && fasi !== 'spil' && !(e.target instanceof HTMLElement && e.target.closest('button, a'))) { e.preventDefault(); byrja(fasi === 'lok' ? naesti : 1) } }
    const u = (e: KeyboardEvent) => { const g = G.current; if ((e.key === 'ArrowLeft' && g.lykill < 0) || (e.key === 'ArrowRight' && g.lykill > 0)) { g.lykill = 0; g.s.haldid = false } }, b = () => { G.current.lykill = 0; G.current.s.haldid = false }
    addEventListener('keydown', n); addEventListener('keyup', u); addEventListener('blur', b); return () => { removeEventListener('keydown', n); removeEventListener('keyup', u); removeEventListener('blur', b) }
  }, [byrja, fasi, naesti])
  const pr = Math.round((s.graent / Math.max(1, s.t)) * 100)
  const blad = fasi === 'spil' ? null : fasi === 'byrjun' ? <div className="dl-blad"><h2>Upp úr rúminu</h2><Mal>Þú ert dultaugakerfið. Haltu þrýstingnum í höfðinu mátulegum á meðan manneskjan fer á fætur.</Mal><p className="dl-rad">Dragðu til hægri þegar þrýstingurinn fellur og til vinstri þegar hann er of hár.</p><div className="takkar"><button type="button" className="adal dl-leika" onClick={() => byrja(1)}>Góðan daginn</button><button type="button" onClick={haetta}>Til baka</button></div></div>
    : <div className="dl-blad"><p className="talning">{vann ? `Dagur ${dagur}: ${pr}% af morgninum í græna reitnum` : `Dagur ${dagur}: ${Math.round(s.t)} sekúndur`}</p><h2>{vann ? 'Blóðið hélst í höfðinu' : TAP[s.orsok ?? 'upp'][0]}</h2>
      <Mal>{vann ? <>Þetta gerir þrýstingsviðbragðið fyrir þig í hvert sinn sem þú stendur upp, án þess að þú vitir af því. <H b="Gu 207" /></> : TAP[s.orsok ?? 'upp'][1]}</Mal>
      <div className="takkar"><button type="button" className="adal dl-leika" onClick={() => byrja(naesti)}>{vann ? `Dagur ${naesti}: hraðari` : 'Aftur á fætur'}</button><button type="button" onClick={haetta}>Til baka</button></div>
      {(!ny || meira || !vann) && <Saga s={s} />}
      {ny && !meira ? <button type="button" className="dl-meira" onClick={() => setMeira(true)}>Hvað gerist í alvöru?</button> : <><Kafa sp={SPURT} /><div className="takkar dl-tenglar"><button type="button" onClick={() => stokkva('/heili/drif')}>Drif: Flóttinn</button><button type="button" onClick={() => stokkva('/heili/sef')}>Sef</button></div></>}</div>
  return <div className={`dl-leikur dl-${fasi}`}>
    <Leiksvid {...ramma} stadur="Upp úr rúminu" lykill={`rumid${fasi}`} blad={blad} simablad={<Simaspjald tomt={fasi === 'spil'} auka={fasi === 'spil' ? 110 : 0}>{blad}</Simaspjald>}>
      <Strigi horn={ny ? HORN_S : HORN} hlidrun={fasi === 'spil' ? 0 : 0.07} ljomi={0.34} bakgrunnur="#2a1826" min={14} max={90} maela={false} simavidd={1.05} lysing="Manneskja fer á fætur úr rúmi. Líffærin og blóðið sjást í gegnum húðina.">
        <Suspense fallback={null}><DulLeiksena G={G} botn={botn} onLok={lok} /></Suspense></Strigi>
    </Leiksvid>
    {fasi === 'spil' && <Maelir key={ferd} G={G} />}
  </div>
}
