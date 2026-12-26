/** Flipinn Sef: hættan er liðin. Notandinn er seftaugakerfið og fylgir einum munnbita í gegnum líkamann. Hermunin er í sefhermun.ts, senan í Sefsvid.tsx og stjórntækin í Sefstjorn.tsx. */
import { Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { Kafa } from '../heilinn/Kafa'
import type { Rammi } from '../lifur/efni'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { LAUST, useNytt } from '../svid/Simi'
import { stokkva } from '../svid/leid'
import { nyrSef, Sefsvid, type Sef as Gogn, type Syn } from './Sefsvid'
import { Leidin, Stjorn, VERK } from './Sefstjorn'
import { nyr, ROD, ROLEGT, rolegt, stod, type Leikur, type Orsok, type Stod } from './sefhermun'
import '../heilinn/heilinn.css'
import './flottinn.css'
import './sef.css'

/** Sjónarhorn í tölvu og í síma. Myndavélin fylgir bitanum og bakkar þegar höfuðið sígur í diskinn. */
const HORN: Record<Syn, Horn> = {
  vitt: { fra: [6, 3.4, 27], a: [-4.6, -2.4, 0] }, fall: { fra: [9, 3.4, 20], a: [-1, -1.6, 1] }, lok: { fra: [6, 3, 27], a: [-5.6, -2.4, 0] },
  ro: { fra: [6.5, 1.8, 17], a: [-0.6, -0.6, 0.4] }, munnur: { fra: [3.2, 2.2, 7], a: [0, 1.55, 0.6] }, velinda: { fra: [2.8, 0.9, 8.7], a: [0, 0, 0.2] }, loka: { fra: [1.8, -0.4, 5.9], a: [0.1, -1.4, 0.2] }, magi: { fra: [1.7, -1.1, 6.3], a: [0.4, -2.1, 0.5] }, skeifa: { fra: [0.5, -1.5, 5.4], a: [-0.2, -2.5, 0.4] }, tharmar: { fra: [0.8, -1.4, 7.6], a: [0, -3.5, 0.5] }, bladra: { fra: [2.4, 0.7, 9.6], a: [0.1, -4.05, 0.4] },
}
const HORN_S: Partial<Record<Syn, Horn>> = { vitt: { fra: [4, 3, 24], a: [-2.2, -2, 0] }, fall: { fra: [8, 3, 17], a: [-1, -1.4, 1] }, lok: { fra: [5, 3, 21], a: [-1.4, -1.6, 0] }, ro: { fra: [4.5, 1.6, 13], a: [-0.5, -0.4, 0.4] } }
let besti = 0
const TAP: Record<Orsok, [string, ReactNode]> = {
  hratt: ['Hjartað róaðist aldrei', 'Adrenalínið var enn í blóðinu og flökkutaugin sendi of fá boð. Það er erfitt að borða á harðahlaupum.'],
  stopp: ['Hjartað stoppaði of oft', <>Of mörg boð komu í einu. Sterk boð frá flökkutauginni geta stöðvað hjartað í nokkrar sekúndur. Þá fær heilinn ekki blóð og höfuðið sígur í matinn. <H b="Gu 111, 145, 736" /></>],
  hundur: ['Hundurinn kláraði matinn', ''],
}
const hvar: Record<Stod, string> = { ro: 'við hjartað', munnur: 'í munninum', velinda: 'í vélindanu', loka: 'við magaopið', magi: 'í maganum', skeifa: 'í skeifugörninni', tharmar: 'í þörmunum', bladra: 'við blöðruna' }
const GERDIST: Record<Stod, [taug: string, texti: string, klur: string]> = {
  ro: ['X', 'Sló hægar og hvíldist.', ''], munnur: ['VII, IX', 'Munnvatnið rann og bleytti bitann.', 'Boðin komu of ört og það lak.'], velinda: ['X', 'Vöðvinn herptist fyrir ofan bitann og ýtti honum niður.', 'Bylgjan fór fram úr bitanum.'], loka: ['X', 'Slakaði á svo bitinn kæmist í magann.', 'Var of lengi opinn og sýra fór upp.'], magi: ['X', 'Losaði sýru og hrærði bitann í mauk.', ''], skeifa: ['X', 'Gall og brissafi komu á maukið.', 'Boðin hittu ekki alltaf á maukið.'], tharmar: ['X', 'Hreyfingin jókst og maukið þokaðist áfram.', ''], bladra: ['S2–4', 'Þvagið kom úr nýrunum en ekki bitanum. Veggurinn dróst saman og innri hringvöðvinn slaknaði.', 'Fékk boðin áður en klósettið kom.'],
}
/** Púls leiksins með græna beltinu og stöðvunum undir. */
function Saga({ s }: { s: Leikur }) {
  const n = s.saga, T = Math.max(1, s.t), X = (t: number) => ((t / T) * 200).toFixed(1), Y = (p: number) => (56 - Math.min(170, Math.max(0, p)) * 0.31).toFixed(1), bil = ROD.map((k, i) => { const v = n.filter((q) => q.i === i); return v.length ? { k, a: v[0].t - 0.25, b: v[v.length - 1].t } : null })
  return <figure className="sf-saga"><figcaption>Hjartað á meðan</figcaption><svg viewBox="0 0 200 64" preserveAspectRatio="none" role="img" aria-label={`Hjartað var rólegt ${Math.round(rolegt(s) * 100)}% tímans`}><rect x="0" width="200" y={Y(ROLEGT[1])} height={+Y(ROLEGT[0]) - +Y(ROLEGT[1])} fill="#59d38a" opacity=".22" />{bil.map((b) => b && <rect key={b.k} x={X(Math.max(0, b.a))} width={Math.max(0.5, +X(b.b) - +X(Math.max(0, b.a)) - 0.6)} y="59" height="5" fill={VERK[b.k].litur} />)}<path d={`M${n.map((q) => `${X(q.t)} ${Y(q.p)}`).join('L')}`} fill="none" stroke="#ff8a98" strokeWidth="2.500" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /></svg>
    <ol>{ROD.slice(0, s.lok === 'vann' ? 8 : s.i + 1).map((k, i) => { const bid = s.lok !== 'vann' && i === s.i, m = s.mistok[k], [taug, t, kl] = GERDIST[k]; return <li key={k} style={{ '--c': VERK[k].litur } as CSSProperties}><b>{VERK[k].stutt}</b><i>{taug}</i><Mal>{bid ? 'Hér stoppaði ferðin.' : m && kl ? <>{t} <em>{kl}</em></> : t}</Mal></li> })}</ol></figure>
}
const SPURT: [string, ReactNode][] = [
  ['Af hverju er hægt að senda á eitt líffæri í einu?', <>Taugarnar skiptast í tvær frumur sem tengjast í hnoði. Í sefi er hnoðið yfirleitt í vegg líffærisins sjálfs, svo fyrri fruman er löng og sú seinni örstutt. Fjögur hnoð í höfðinu eru sér. Seinni fruman losar asetýlkólín, og það er klofið á fáeinum sekúndum. <H b="Gu 731, 732, 738; Gr 45, 46" /></>],
  ['Hvað gerist ef flökkutaugin sendir of mikið?', <>Hjartað getur stoppað í nokkrar sekúndur. Síðan tekur annar staður í hjartanu við og það slær hægt þótt boðin haldi áfram. Vægari boð hægja bara á því, og þannig hvílist það. <H b="Gu 111, 120, 735, 736" /></>],
  ['Er það flökkutaugin sem tæmir gallblöðruna?', <>Hún hjálpar til, en hormónið CCK gerir mest. Það losnar úr skeifugörninni þegar fita kemur þangað og berst með blóðinu. Brisið fær líka boð frá flökkutauginni, en mest af safanum kemur þegar CCK og sekretín losna. <H b="Gu 782, 783, 785" /></>],
  ['Ræð ég engu um blöðruna?', <>Jú, að hluta. Taugar frá S2–4 draga vegginn saman. Ytri hringvöðvinn er úr beinagrindarvöðva og honum ræður þú, þess vegna er hægt að halda í sér. <H b="Gu 308, 309; Gr 45" /></>],
  ['Hverju er sleppt í leiknum?', <>Tímanum. Bitinn er 5 til 8 sekúndur niður vélindað þegar setið er upprétt, en bylgjan sjálf 8 til 10. Maukið er 3 til 5 klukkustundir í gegnum smáþarmana. Þarmarnir hafa líka eigið taugakerfi sem vinnur mikið sjálft og sefið herðir aðeins á því. Kyngingunni stýra fleiri taugar en flökkutaugin. Bitinn fer ekki í blöðruna. Þangað kemur þvag úr nýrunum og hún er hér af því að sef tæmir hana. Ristlinum er sleppt. Tölurnar eru stillingar í leik en ekki mælingar. <H b="Gu 308, 309, 755, 756, 764, 765, 769" /></>],
]
function Simaspjald({ tomt, children }: { tomt: boolean; children: ReactNode }) {
  const el = useRef<HTMLElement>(null)
  useLayoutEffect(() => { const e = el.current!, b = e.closest('.leiksvid')?.querySelector<HTMLElement>('.botn'), f = () => { LAUST.blad = tomt ? 0 : e.offsetHeight; if (b) LAUST.nedst = b.offsetHeight }, o = new ResizeObserver(f); f(); o.observe(e); if (b) o.observe(b); return () => o.disconnect() }, [tomt])
  return <section ref={el} className={`blad s-blad ${tomt ? 'tomt' : ''}`} aria-live="polite">{children}</section>
}

export default function Sef({ ramma }: { ramma: Rammi }) {
  const G = useRef<Gogn>(null as unknown as Gogn); G.current ??= nyrSef()
  const [fasi, setFasi] = useState<'byrjun' | 'spil' | 'lok'>('byrjun'), [syn, setSyn] = useState<Syn>('vitt'), [nytt, setNytt] = useState(false), ny = useNytt(), s = G.current.s
  if (import.meta.env.DEV) (window as unknown as { __sef: Gogn }).__sef = G.current
  const byrja = useCallback(() => { const g = G.current; g.s = nyr(); g.fasi = 'spil'; g.t = 0; g.bod = []; setNytt(false); setFasi('spil') }, [])
  const lok = useCallback(() => { const v = G.current.s, r = Math.round(rolegt(v) * 100); if (v.lok === 'vann') { setNytt(besti > 0 && r > besti); besti = Math.max(besti, r) } setFasi('lok') }, [])
  useEffect(() => { const f = (e: KeyboardEvent) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat && !(e.target instanceof HTMLElement && e.target.closest('button, a, input')) && fasi !== 'spil') { e.preventDefault(); byrja() } }; addEventListener('keydown', f); return () => removeEventListener('keydown', f) }, [fasi, byrja])
  const vann = s.lok === 'vann', q = stod(s), t = TAP[s.orsok ?? 'hundur']
  const blad = fasi === 'byrjun' ? <div className="fl-byrjun"><h2>Hættan er liðin</h2><Mal>Nú er kvöldmatur, en hjartað hamast enn eftir hundinn. Þú ert seftaugakerfið. Róaðu hjartað og komdu einum bita alla leið.</Mal><div className="takkar"><button type="button" className="adal fl-hlaupa" onClick={byrja}>Borða</button></div></div>
    : fasi === 'spil' ? null
    : <div className="fl-lok"><p className="talning">{vann ? `Hjartað var rólegt ${Math.round(rolegt(s) * 100)}% tímans` : s.i ? `Bitinn komst að stöð ${s.i} af 7` : 'Bitinn komst aldrei af stað'}</p><h2>{vann ? 'Bitinn komst alla leið' : t[0]}</h2>
      <Mal>{vann ? (nytt ? 'Þetta er það besta hingað til. Hundurinn fékk ekki neitt og ætlar að reyna aftur á morgun.' : 'Hundurinn fékk ekki neitt og ætlar að reyna aftur á morgun.') : s.orsok === 'hundur' ? `Bitinn sat of lengi ${hvar[q]}. Hundurinn getur beðið, en ekki endalaust.` : t[1]}</Mal>
      <div className="takkar"><button type="button" className="adal" onClick={byrja}>Aftur</button></div>
      <Saga s={s} />
      <Mal>Drif getur sent næstum öllum líffærum boð í einu, til dæmis við hræðslu. Sef sendir oftast einu líffæri í senn, og um 75% sefþráðanna eru í flökkutauginni. <H b="Gu 730, 738" /></Mal>
      <Kafa sp={SPURT} />
      <div className="takkar fl-tenglar"><button type="button" onClick={() => stokkva('/heili/drif')}>Flóttinn aftur</button><button type="button" onClick={() => stokkva('/heili/dul')}>Dul: togstreitan</button></div></div>
  return <div className={`flotti sefid fl-${fasi}`}>
    <Leiksvid {...ramma} stadur="Sef" lykill={`sef${fasi}`} blad={blad} simablad={<Simaspjald tomt={fasi === 'spil'}>{blad}</Simaspjald>} nidri={<Stjorn G={G} spil={fasi === 'spil'} />}>
      <Strigi horn={(ny && HORN_S[syn]) || HORN[syn]} hlidrun={0} ljomi={0.4} bakgrunnur="#160c14" min={4} max={60} simavidd={0.8} maela={false} lysing="Manneskja við matarborð með sýnileg líffæri. Seftaugar fara úr heilastofni og neðst úr mænunni að líffærunum. Hundur situr og horfir á matinn.">
        <Suspense fallback={null}><Sefsvid G={G.current} onLok={lok} onSyn={setSyn} /></Suspense></Strigi>
    </Leiksvid>
    {fasi === 'spil' && <Leidin G={G} />}
  </div>
}
