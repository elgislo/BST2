/** Flipinn Út: strengjabrúðan. Taugarnar eru strengirnir og þú ert viltaugakerfið. Hermunin er í ut-likan.ts, senan í Utsvid.tsx og takkarnir í Uttakkar.tsx. */
import { Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { Kafa } from '../heilinn/Kafa'
import type { Rammi } from '../lifur/efni'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { LAUST, useNytt } from '../svid/Simi'
import { stokkva } from '../svid/leid'
import { STRENGIR, VERK, byrja, nyttLeikur, tengjaAllt, verk, type Leikur } from './ut-likan'
import { Utsvid } from './Utsvid'
import { Takkar } from './Uttakkar'
import '../heilinn/heilinn.css'
import './ut.css'

/** Sjónarhornin í heimsstærð. Brúðan stendur í miðjunni og snýr að myndavélinni, lítið eitt til hægri. */
const HORN: Record<string, [Horn, Horn]> = {
  allt: [{ fra: [5.6, 2.0, 9.6], a: [0.6, 0.1, 0] }, { fra: [3.9, 1.3, 11], a: [0.5, -0.4, 0] }],
  bolti: [{ fra: [9.6, 1.8, 11], a: [-0.6, -0.5, 1.9] }, { fra: [8.4, 1.2, 13], a: [-1.4, -0.9, 2.4] }],
  stjarna: [{ fra: [6.4, 2.1, 11.8], a: [0.6, -0.3, 0] }, { fra: [4.4, 1.4, 13], a: [0.5, -1.2, 0] }],
  bolli: [{ fra: [4.2, 2.6, 7.6], a: [1.0, 0.5, 0] }, { fra: [3.4, 2.4, 10.4], a: [0.9, 0.3, 0] }],
  epli: [{ fra: [5.6, 2.8, 10.4], a: [1.3, 0.6, 0] }, { fra: [4.2, 2, 12], a: [1.0, 0.4, 0] }],
}
const sek = (t: number) => t.toFixed(1).replace('.', ',')
const SPURT: [string, ReactNode][] = [
  ['Hvernig kemst boðið úr tauginni í vöðvann?', <>Þegar boð kemur að enda taugarinnar opnast kalsíumgöng og kalsíum streymir inn. Þá tæmast blöðrur með asetýlkólíni út í bilið á milli taugar og vöðvaþráðar. Asetýlkólínið festist á viðtaka á vöðvanum, göng opnast og natríum streymir inn. Það kveikir boð í vöðvaþræðinum og hann dregst saman. <H b="Gu 83, 84" /></>],
  ['Af hverju slaknar vöðvinn þegar þú sleppir?', <>Ensím sem heitir asetýlkólínesterasi brýtur asetýlkólínið niður á nokkrum millisekúndum. Þegar boðin hætta fær vöðvaþráðurinn ekki fleiri og slaknar. Taugin kemur aldrei með boð um að slaka. Hömlunin gerist í mænunni, þar sem frumur hemja hreyfitaugafrumurnar og vöðvann á móti. <H b="Gu 85, 566, 656, 663" /></>],
  ['Hvað er ein hreyfitaugafruma stór?', <>Fruman liggur með bolinn í framhorni mænunnar og sendir einn taugasíma alla leið út í vöðvann. Hann getur verið mjög langur. Í vöðvanum greinist hann og örvar frá þremur upp í nokkur hundruð vöðvaþræði. Fruman og þræðirnir hennar heita hreyfieining. <H b="Gr 34; Gu 83, 656" /></>],
  ['Hvað gerist þegar taug skaddast?', <>Vöðvinn fær engin boð, svo hann missir kraftinn og rýrnar. Ef taugin vex fljótt aftur getur starfsemin komið aftur á um þremur mánuðum í besta falli. Eftir eitt til tvö ár bætist ekkert við. Sé geislabeinstaugin skorin lamast vöðvarnir sem rétta úlnliðinn, en vöðvarnir sem lyfta ristinni ef það er dálkstaugin. <H b="Gu 82; Gr 633, 763" /></>],
  ['Hverju er sleppt í leiknum?', <>Hver hreyfing er í raun samvinna fleiri tauga og vöðva sem eru ekki sýndir hér. Ein sköflungstaug hreyfir báða fætur svo brúðan geti staðið á tám, og lærtaugin ein sparkar. Tölurnar og hraði boltans eru valdar fyrir leikinn og eru ekki mælingar. Strengirnir eru ekki dregnir í alvörunni: boðin koma úr heilanum um mænuna. <H b="Gr 698, 699; Gu 655" /></>],
]
function Simaspjald({ tomt, children }: { tomt: boolean; children: ReactNode }) {
  const el = useRef<HTMLElement>(null)
  useLayoutEffect(() => { const e = el.current!, b = e.closest('.leiksvid')?.querySelector<HTMLElement>('.botn'), f = () => { LAUST.blad = tomt ? 0 : e.offsetHeight; if (b) LAUST.nedst = b.offsetHeight }, o = new ResizeObserver(f); f(); o.observe(e); if (b) o.observe(b); return () => o.disconnect() }, [tomt])
  return <section ref={el} className={`blad s-blad ${tomt ? 'tomt' : ''}`} aria-live="polite">{children}</section>
}

/** Verkefnið, framvindan og tíminn efst. */
function Hud({ G }: { G: React.RefObject<Leikur> }) {
  const t = useRef<HTMLSpanElement>(null), p = useRef<HTMLSpanElement>(null)
  useEffect(() => { let id = 0; const f = () => { id = requestAnimationFrame(f); const L = G.current; if (t.current) t.current.textContent = `${sek(L.t)} s`; if (p.current) p.current.style.setProperty('--p', String(L.p)) }; f(); return () => cancelAnimationFrame(id) }, [G])
  const L = G.current, V = verk(L)
  return <div className="ut-hud" aria-live="polite">
    <div className="ut-punktar" role="img" aria-label={`Verkefni ${L.i + 1} af ${VERK.length}`}>{VERK.map((v, i) => <i key={v.id} className={i < L.i || L.lokid[i] != null ? 'lokid' : i === L.i ? 'nu' : ''} />)}<span ref={t}>0,0 s</span></div>
    <Mal className="ut-verk" sem="p">{V.texti}</Mal><span ref={p} className="ut-stika" />
    {L.ath && <p className="ut-ath" role="status">{L.ath}</p>}
  </div>
}

export default function Ut({ ramma }: { ramma: Rammi }) {
  const G = useRef<Leikur>(null as unknown as Leikur); G.current ??= nyttLeikur()
  const [, ra] = useState(0), [skaer, setSkaer] = useState(false), ny = useNytt(), sig = useRef('')
  useEffect(() => {
    const L = G.current, m = matchMedia('(prefers-reduced-motion: reduce)'), f = () => { L.roleg = m.matches }; f(); m.addEventListener('change', f)
    const id = setInterval(() => { const s = `${L.fasi}|${L.i}|${L.klippt.join()}|${L.ath}|${L.tafir > 0}|${L.lokid.length}`; if (s !== sig.current) { sig.current = s; ra((n) => n + 1) } }, 90)
    return () => { clearInterval(id); m.removeEventListener('change', f) }
  }, [])
  const hefja = useCallback(() => { byrja(G.current); ra((n) => n + 1) }, [])
  useEffect(() => { const f = (e: KeyboardEvent) => { if ((e.key === ' ' || e.key === 'Enter') && !(e.target instanceof HTMLElement && e.target.closest('button, a, input')) && G.current.fasi !== 'spil') { e.preventDefault(); hefja() } }; addEventListener('keydown', f); return () => removeEventListener('keydown', f) }, [hefja])
  const L = G.current, fasi = L.fasi, kl = STRENGIR.filter((_, i) => L.klippt[i]), sidasta = kl[kl.length - 1]
  const horn = useMemo(() => { const k = fasi === 'spil' ? ({ bolti: 'bolti', epli: 'epli', bolli: 'bolli', stjarna: 'stjarna' } as Record<string, string>)[verk(L).id] ?? 'allt' : 'allt'; return HORN[k][ny ? 1 : 0] }, [fasi, L.i, ny])
  const skaerSpjald = skaer && <div className="ut-skaer"><h2>{sidasta ? sidasta.klippaFyrirsogn : 'Skærin'}</h2>{sidasta && <p className="latina">{sidasta.n}, {sidasta.la}</p>}
    <Mal className="meginmal">{sidasta ? <>{sidasta.klippaTexti} <H b={sidasta.b} /></> : <>Smelltu á streng til að klippa hann. Þá hangir limurinn slakur sama hvað togað er. Smelltu aftur til að tengja.</>}</Mal>
    {sidasta && <Mal className="smatt">Í leiknum tengir þú strenginn strax. Í líkamanum þarf taugin að vaxa aftur út í vöðvann. Gerist það fljótt getur fullur máttur komið aftur á um þremur mánuðum, en eftir eitt til tvö ár bætist ekkert við. <H b="Gu 82" /></Mal>}
    <div className="takkar">{kl.length > 0 && <button type="button" onClick={() => { tengjaAllt(L); ra((n) => n + 1) }}>Tengja alla</button>}<button type="button" className="adal" onClick={() => setSkaer(false)}>Hætta að klippa</button></div></div>
  const blad = skaerSpjald || (fasi === 'byrjun' ? <div className="ut-byrjun"><h2>Strengjabrúðan</h2>
    <Mal>Brúðan hangir slök. Taugarnar eru strengirnir og þú ert viljinn. Haltu streng niðri og vöðvinn dregst saman.</Mal>
    <div className="takkar"><button type="button" className="adal ut-byrja" onClick={hefja}>Byrja</button></div>
    {!ny && <Mal className="smatt">Þú getur líka haldið niðri tölunum 1 til 7.</Mal>}</div>
    : fasi === 'spil' ? null
    : <div className="ut-lok"><p className="talning">{`${VERK.length} verkefni á ${sek(L.t)} sekúndum`}</p><h2>Þú hélst í alla þræði</h2>
      <Mal>Í hverri taug eru símar margra hreyfitaugafrumna. Hver þeirra nær frá mænunni alla leið út í vöðvann og losar þar asetýlkólín. Hún sendir vöðvanum aðeins boð um að dragast saman. Hann slaknar þegar boðin hætta. <H b="Gr 34; Gu 83, 85" /></Mal>
      <ul className="ut-yfirlit">{STRENGIR.map((s) => <li key={s.id} style={{ '--c': s.litur } as React.CSSProperties}><b>{s.n}</b> {s.hreyfir.charAt(0).toLowerCase() + s.hreyfir.slice(1)}</li>)}</ul>
      <div className="takkar"><button type="button" className="adal" onClick={hefja}>Aftur</button><button type="button" onClick={() => setSkaer(true)}>Skærin</button></div>
      <Kafa sp={SPURT} />
      <div className="takkar ut-tenglar"><button type="button" onClick={() => stokkva('/stod-vodvar/taug')}>Taugarnar í vöðvunum</button><button type="button" onClick={() => stokkva('/heilinn/hreyfing')}>Hreyfing í heilanum</button><button type="button" onClick={() => stokkva('/maena/brautir')}>Brautir í mænunni</button></div></div>)
  return <div className={`ut ut-${skaer ? 'skaer' : fasi}`}>
    <Leiksvid {...ramma} stadur="Strengjabrúðan" lykill={`ut${fasi}${skaer}${sidasta?.id ?? ''}`} blad={blad} simablad={<Simaspjald tomt={blad === null}>{blad}</Simaspjald>} nidri={<Takkar G={G} skaer={skaer} setSkaer={(f) => { setSkaer(f); ra((n) => n + 1) }} virkt />}>
      <Strigi horn={horn} hlidrun={0.12} ljomi={0.3} bakgrunnur="#14101e" min={6} max={40} simavidd={1.3} maela={false} lysing="Brúða sem hangir slök. Litaðir strengir liggja frá mænunni út í vöðvana, og þegar haldið er í streng dregst vöðvinn saman og limurinn hreyfist.">
        <Suspense fallback={null}><Utsvid G={G} /></Suspense></Strigi>
    </Leiksvid>
    {fasi === 'spil' && <Hud G={G} />}
  </div>
}
