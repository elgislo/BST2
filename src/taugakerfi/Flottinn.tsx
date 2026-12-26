/** Flipinn Drif: Flóttinn. Hundur eltir hlaupara og notandinn er driftaugakerfið hans. Hermunin er í flotti.ts, senan í Flottasvid.tsx og takkarnir í Flottatakkar.tsx. */
import { Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { Kafa } from '../heilinn/Kafa'
import type { Rammi } from '../lifur/efni'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { LAUST, useNytt } from '../svid/Simi'
import { stokkva } from '../svid/leid'
import { TAUGLITUR } from './Flottalikami'
import { Flottasvid, nyrFlotti, type Flotti } from './Flottasvid'
import { Leidin, Takkar } from './Flottatakkar'
import { nyr, type Leikur, type Orsok } from './flotti'
import '../heilinn/heilinn.css'
import './flottinn.css'

const HORN: Horn = { fra: [23, 4.6, 34.5], a: [-0.4, -2.7, -3] }, HORN_S: Horn = { fra: [5.4, 4.7, 26.7], a: [1.9, -0.3, 0] }
/** Besti tíminn lifir aðeins á meðan síðan er opin. Ekkert er geymt í tækinu. */
let besti = 0
const sek = (t: number) => t.toFixed(1).replace('.', ',')
const TAP: Record<Orsok, [string, ReactNode]> = {
  loft: ['Loftið kláraðist', 'Berkjurnar voru of þröngar fyrir allt loftið sem þurfti. Taugin nær lítið til þeirra. Adrenalín opnar þær.'],
  hjarta: ['Hjartað hafði ekki undan', 'Það sló of hægt og of laust til að koma blóðinu út í fæturna.'],
  aedar: ['Fæturnir fengu of lítið blóð', 'Hjartað dældi, en blóðið fór annað. Æðarnar þurftu að beina því í vöðvana.'],
  melting: ['Maturinn hélt blóðinu', 'Maginn og þarmarnir voru enn að melta og tóku blóð sem fæturnir þurftu.'],
  orka: ['Orkan kláraðist', 'Vöðvarnir brenndu glúkósanum hraðar en lifrin losaði hann í blóðið.'],
}
const LINUR: [keyof Leikur['saga'][0], string, string][] = [['h', 'Hjarta', TAUGLITUR.hjarta], ['a', 'Æðar', TAUGLITUR.aedar], ['l', 'Lifur', TAUGLITUR.lifur], ['b', 'Berkjur', TAUGLITUR.berkjur], ['m', 'Melting stöðvuð', TAUGLITUR.melting], ['A', 'Adrenalín', TAUGLITUR.mergur]]
/** Hvenær hvert líffæri fékk boð og hve lengi þau entust. */
function Saga({ s }: { s: Leikur }) {
  const n = s.saga, T = Math.max(1, s.t), stig = (k: keyof Leikur['saga'][0]) => `M0 16L${n.map((q) => `${((q.t / T) * 200).toFixed(1)} ${(16 - 14.5 * Math.min(1, q[k])).toFixed(1)}`).join('L')}L200 16Z`
  return <figure className="fl-saga"><figcaption>Boðin þín</figcaption>{LINUR.map(([k, t, c]) => <div key={k}><span>{t}</span><svg viewBox="0 0 200 16" preserveAspectRatio="none" role="img" aria-label={`${t}: ${n.some((q) => q[k] > 0.25) ? `virkt frá ${sek(n.find((q) => q[k] > 0.25)!.t)} s` : 'fékk lítil eða engin boð'}`}><path d={stig(k)} fill={c} /><path d="M0 15.500H200" stroke="rgba(255,225,215,.2)" strokeWidth="1" vectorEffect="non-scaling-stroke" /></svg></div>)}</figure>
}
const SPURT: [string, ReactNode][] = [
  ['Hvernig þekkja líffærin boðin?', <>Taugaendarnir losa noradrenalín og nýrnahetturnar senda adrenalín með blóðinu. Viðtakinn á líffærinu ræður svarinu. β1-viðtakar herða á hjartanu, β2-viðtakar víkka berkjurnar og losa glúkósa úr lifrinni, og α-viðtakar þrengja æðar í maga og þörmum. <H b="Gu 731, 733, 735, 736" /></>],
  ['Af hverju dugði taugin illa á berkjurnar?', <>Fáar driftaugar ná djúpt inn í lungun, svo bein áhrif þeirra á berkjurnar eru frekar veik. Adrenalín kemst þangað með blóðinu og sest á β2-viðtakana. <H b="Gu 473, 733" /></>],
  ['Hvað opnar æðarnar í vöðvunum?', <>Aðallega vöðvarnir sjálfir. Þegar þeir vinna verður lítið um súrefni og efni eins og adenósín safnast upp, og þá víkka æðarnar. Driftaugakerfið þrengir æðar víða annars staðar svo meira blóð verði eftir handa þeim. Adrenalín getur líka víkkað þær aðeins. <H b="Gu 243, 244" /></>],
  ['Af hverju kemur adrenalín seinna en endist lengur?', <>Það fer með blóðinu í stað þess að losna beint við líffærið. Á móti er það 2 til 4 mínútur að hverfa, svo áhrifin endast 5 til 10 sinnum lengur en eftir bein taugaboð. <H b="Gu 736" /></>],
  ['Hverju er sleppt í leiknum?', <>Boðin fara miklu hægar hér svo þú sjáir þau og adrenalínið hverfur hraðar. Sama kerfið stýrir æðunum og meltingunni þótt takkarnir séu tveir, og hlauparinn þreytist hraðar en í alvöru. Tölurnar eru stillingar í leik en ekki mælingar.<br /><br />Á svona stuttu hlaupi brenna vöðvarnir mest eigin glýkógeni. Hjá heilbrigðu fólki setur hjartað yfirleitt mörkin en ekki loftið, og taugarnar komast að mestu af án adrenalíns úr nýrnahettunum. <H b="Gu 736, 1033, 1034, 1037" /></>],
]
/** Spjaldið í síma. Það segir myndavélinni hve mikið pláss það tekur. */
function Simaspjald({ tomt, children }: { tomt: boolean; children: ReactNode }) {
  const el = useRef<HTMLElement>(null)
  useLayoutEffect(() => { const e = el.current!, b = e.closest('.leiksvid')?.querySelector<HTMLElement>('.botn'), f = () => { LAUST.blad = tomt ? 0 : e.offsetHeight; if (b) LAUST.nedst = b.offsetHeight }, o = new ResizeObserver(f); f(); o.observe(e); if (b) o.observe(b); return () => o.disconnect() }, [tomt])
  return <section ref={el} className={`blad s-blad ${tomt ? 'tomt' : ''}`} aria-live="polite">{children}</section>
}

export default function Flottinn({ ramma }: { ramma: Rammi }) {
  const G = useRef<Flotti>(null as unknown as Flotti); G.current ??= nyrFlotti()
  const [fasi, setFasi] = useState<'byrjun' | 'spil' | 'lok'>('byrjun'), [flass, setFlass] = useState(0), [nytt, setNytt] = useState(false), ny = useNytt(), s = G.current.s
  const byrja = useCallback(() => { const g = G.current; g.s = nyr(); g.fasi = 'spil'; g.t = 0; g.flass = -1; g.L.skor = [true, true]; setFlass(0); setNytt(false); setFasi('spil') }, [])
  const lok = useCallback(() => { const v = G.current.s; if (v.lok === 'vann' && (!besti || v.t < besti)) { setNytt(besti > 0); besti = v.t } setFasi('lok') }, [])
  const lysa = useCallback(() => { G.current.flass = 0; setFlass((n) => n + 1) }, [])
  useEffect(() => { if (fasi !== 'lok') return; const id = setTimeout(lysa, 900); return () => clearTimeout(id) }, [fasi, lysa])
  useEffect(() => { const f = (e: KeyboardEvent) => { if ((e.key === ' ' || e.key === 'Enter') && !(e.target instanceof HTMLElement && e.target.closest('button, a, input')) && fasi !== 'spil') { e.preventDefault(); byrja() } }; addEventListener('keydown', f); return () => removeEventListener('keydown', f) }, [fasi, byrja])
  const blad = fasi === 'byrjun' ? <div className="fl-byrjun"><h2>Flóttinn</h2><Mal>Hundurinn er með augun á þér. Hlauparinn sér um fæturna, en þú ert driftaugakerfið og stýrir líffærunum.</Mal><p className="fl-rad">Boðin dofna, svo sendu þau aftur og aftur.</p><div className="takkar"><button type="button" className="adal fl-hlaupa" onClick={byrja}>Hlaupa!</button></div></div>
    : fasi === 'spil' ? null
    : <div className="fl-lok"><p className="talning">{s.lok === 'vann' ? `Heim á ${sek(s.t)} sekúndum` : `Hundurinn náði í skóinn eftir ${sek(s.t)} sekúndur`}</p><h2>{s.lok === 'vann' ? 'Þú slappst!' : TAP[s.orsok ?? 'hjarta'][0]}</h2>
      <Mal>{s.lok === 'vann' ? (nytt ? 'Nýr besti tími.' : besti < s.t ? `Besti tíminn þinn er ${sek(besti)} s.` : 'Hundurinn kemst ekki lengra en að hliðinu. Hann vildi bara leika.') : TAP[s.orsok ?? 'hjarta'][1]}</Mal>
      <div className="takkar"><button type="button" className="adal" onClick={byrja}>Aftur</button></div>
      <Saga s={s} />
      <div className="fl-alvoru"><Mal>Þú þurftir að velja. Þegar hættan er raunveruleg sendir næstum allt driftaugakerfið boð í einu, og líkaminn er tilbúinn á augabragði. <H b="Gu 729, 738, 739" /></Mal><button type="button" onClick={lysa}>Sjá allt kvikna í einu</button></div>
      <Kafa sp={SPURT} />
      <div className="takkar fl-tenglar"><button type="button" onClick={() => stokkva('/innkirtlar/mergurinn')}>Nýrnahettumergurinn</button><button type="button" onClick={() => stokkva('/kirtlar/streita')}>Streita</button><button type="button" onClick={() => stokkva('/heili/sef')}>Sef: hættan er liðin</button></div></div>
  return <div className={`flotti fl-${fasi}`}>
    <Leiksvid {...ramma} stadur="Flóttinn" lykill={`flottinn${fasi}`} blad={blad} simablad={<Simaspjald tomt={fasi === 'spil'}>{blad}</Simaspjald>} nidri={<Takkar G={G} spil={fasi === 'spil'} />}>
      <Strigi horn={ny ? HORN_S : HORN} hlidrun={0} ljomi={0.4} bakgrunnur="#1a1024" min={14} max={70} simavidd={1.36} maela={false} lysing="Hlaupari með sýnileg líffæri á flótta undan hundi. Taugaboð fara úr mænunni í líffærin.">
        <Suspense fallback={null}><Flottasvid G={G.current} onLok={lok} /></Suspense></Strigi>
    </Leiksvid>
    {fasi !== 'byrjun' && <Leidin G={G} />}{flass > 0 && <p key={flass} className="fl-allt" role="status">Allt í einu</p>}
  </div>
}
