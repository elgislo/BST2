import { Suspense, useEffect, useState, type ReactNode } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { bida } from '../svid/hradi'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { GerdI, GerdII, GerdIII, GerdIV, type Gerd } from './Gerdir'
import { GERDIR, LEIDIRNAR, MEDFERD, NAEMING, SAMAN, SKREF, TEGUNDIR } from './gogn'
import { useKrossleikur } from './Krossleikur'
import { useGreining, useLost } from './Leikir'
import { Prof } from '../svid/Prof'
import { SPURN } from './spurn'
import { Medferdin, type Med } from './Medferd'
import { Binding, FyrstaSnerting, Krossbinding, Vefur, type Leid } from './Naeming'
import { Blodleid, HORNL, Hudin, Innondun, Inntaka, Likaminn, type Rid } from './Leidir'
import { AnIge, Birki, Hveiti, Mjolk, Sjalfsofnaemi, type Sam } from './Samanburdur'
import { Einkennatafla, TEG, Tegundin, Tvotafla, type Teg } from './Tegundir'
import { Gerdatimi, Inngripskedja, Samtafla, Timastika } from './Timastikur'
import './ofnaemi.css'

type Ham = 'naeming' | 'leidir' | 'tegund' | 'gerdir' | 'saman' | 'medferd' | 'leikur' | 'prof'
type Leikur = 'kross' | 'greining' | 'lost'
const LEIKIR: [Leikur, string][] = [['kross', 'Krossbinding'], ['greining', 'Greindu tilfellið'], ['lost', 'Ofnæmislost']]
const VEF: Horn = { fra: [0.8, 0.5, 17], a: [0, 0, 0] }, SAM: Horn = { fra: [1.6, 2.4, 20], a: [0, 0.6, 0] }, KROSS: Horn = { fra: [1.4, 2.4, 25], a: [0, 0.4, 0] }, HUD: Horn = { fra: [0.4, 1.6, 16], a: [0, 0, 0] }, TEG1: Horn = { fra: [1.3, 3.8, 19], a: [0.2, 2.8, 0] }, TEG2: Horn = { fra: [0, 4, 21.5], a: [0, 2.95, 0] }, LEIK: Horn = { fra: [0, 0, 17], a: [0, 0, 0] }, MADUR: Horn = { fra: [1.6, 4.2, 17.5], a: [0, 3, 0] }
const Strengur = ({ i, fara }: { i: number; fara: (i: number) => void }) => <ol className="leidarkort">{SKREF.map((n, k) => <li key={n} className={k > 2 ? 'rautt' : ''}><button type="button" aria-pressed={k === i} onClick={() => fara(k)}>{n}</button></li>)}</ol>
const Litir = ({ l }: { l: [string, string][] }) => <ul className="lykill i-rod">{l.map(([c, n]) => <li key={n}><span className="doppa" style={{ background: c }} />{n}</li>)}</ul>

export default function Ofnaemi({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState<Ham>('naeming'), [i, setI] = useState(0), [leid, setLeid] = useState<Leid>('ige'), [r, setR] = useState<Rid | null>(null), [naer, setNaer] = useState(false), [virkt, setVirkt] = useState(false), [g, setG] = useState<Gerd>('I'), [um, setUm] = useState(0), [sam, setSam] = useState<Sam>('mjolk'), [kv, setKv] = useState(false), [lak, setLak] = useState(false), [med, setMed] = useState<Med>('afnaeming'), [lyf, setLyf] = useState(false)
  const [tg, setTg] = useState<Teg>('frjo'), [tg2, setTg2] = useState<Teg | null>(null)
  const [lk, setLk] = useState<Leikur>('kross')
  const kross = useKrossleikur(), greining = useGreining(), lost = useLost()
  const leikur = lk === 'kross' ? kross : lk === 'greining' ? greining : lost
  // Fyrst er horft á leiðina inn í líkamann, svo á vefinn sjálfan.
  useEffect(() => { if (!r || naer) return; return bida(() => setNaer(true), 2600) }, [r, naer])
  useEffect(() => { if (!naer) return; return bida(() => setVirkt(true), 1400) }, [naer, r])
  const velja = (x: Rid | null) => { setR(x); setNaer(false); setVirkt(false) }
  let blad: ReactNode, sena: ReactNode, horn: Horn, nidri: ReactNode, lykill = '', lysing = ''
  if (ham === 'naeming') {
    const s = NAEMING[leid][i]; lykill = `${leid}${i}`; lysing = `${s.t}. ${s.x}`
    horn = i === 1 ? SAM : i === 2 ? KROSS : VEF
    sena = i === 0 ? <FyrstaSnerting leid={leid} /> : i === 1 ? <Binding leid={leid} /> : i === 2 ? <Krossbinding leid={leid} /> : <Vefur leid={leid} />
    blad = <><div className="valkostir i-rod" role="group" aria-label="Hvernig ónæmiskerfið svarar"><button type="button" aria-pressed={leid === 'ige'} onClick={() => setLeid('ige')}>Ofnæmi</button><button type="button" aria-pressed={leid === 'treg'} onClick={() => setLeid('treg')}>Þol</button></div>
      <p className="talning">{i + 1} / {SKREF.length}</p><h2>{s.t}</h2><Mal>{s.x} <H b={s.b} /></Mal>
      {i === 0 && leid === 'ige' && <Mal className="smatt">Um helmingur áhættunnar liggur í erfðum og hinn helmingurinn í umhverfinu. <H b="Ja 609" /></Mal>}
      {i > 2 && leid === 'ige' && <Litir l={[['#ff8a5c', 'Histamín'], ['#c88cff', 'Leukótríen'], ['#f0cf7a', 'Vökvi úr blóði'], ['#ff7f8c', 'Rauðkyrningur'], ['#e88a4a', 'Th2-fruma']]} />}
      <div className="takkar"><button type="button" disabled={!i} onClick={() => setI(i - 1)}>Til baka</button><button type="button" className="adal" onClick={() => { if (i < 4) setI(i + 1); else { setI(0); setLeid(leid === 'ige' ? 'treg' : 'ige') } }}>{i < 4 ? 'Áfram' : leid === 'ige' ? 'Sjá þol til samanburðar' : 'Byrja aftur'}</button></div></>
    nidri = <>{i > 2 && <Timastika skref={i} virkt={leid === 'ige'} />}<Strengur i={i} fara={setI} /></>
  } else if (ham === 'leidir') {
    const s = r ? LEIDIRNAR[r] : null; lykill = `${r}${naer}`; lysing = s ? `${s.t}. ${s.x}` : 'Líkaminn með fjórum leiðum ofnæmisvaka'
    horn = r && naer ? (r === 'hud' ? HUD : r === 'blod' ? MADUR : VEF) : HORNL[r ?? 'allt']
    sena = !r || !naer ? <Likaminn val={r} onVelja={velja} /> : r === 'innondun' ? <Innondun virkt={virkt} /> : r === 'inntaka' ? <Inntaka virkt={virkt} /> : r === 'hud' ? <Hudin virkt={virkt} /> : <Blodleid virkt={virkt} />
    blad = <><div className="valkostir i-rod" role="group" aria-label="Leið vakans">{(Object.keys(LEIDIRNAR) as Rid[]).map((k) => <button key={k} type="button" aria-pressed={k === r} onClick={() => velja(k)}>{LEIDIRNAR[k].n}</button>)}</div>
      {s ? <><p className="talning">{s.d}</p><h2>{s.t}</h2><Mal>{s.x} <H b={s.b} /></Mal>
        <div className="takkar"><button type="button" className="adal" disabled={!naer} onClick={() => setVirkt(!virkt)}>{virkt ? s.e : s.a}</button><button type="button" onClick={() => velja(null)}>Allur líkaminn</button></div></>
        : <><h2>Hvar kemst vakinn inn?</h2><Mal>Leiðin inn og magnið ráða því hvaða mastfrumur bregðast við og hver einkennin verða. Veldu leið hér eða á líkamanum. <H b="Ja 602, 620" /></Mal></>}</>
  } else if (ham === 'tegund') {
    const s = TEGUNDIR[tg], velja1 = (k: Teg) => { if (!tg2) setTg(k); else if (k !== tg) setTg2(k) }
    lykill = `${tg}${tg2}`; horn = tg2 ? TEG2 : TEG1; lysing = tg2 ? `${s.t} og ${TEGUNDIR[tg2].t} hlið við hlið` : `${s.t}. ${s.x}`; sena = <Tegundin a={tg} b={tg2} />
    blad = <>{tg2 && <p className="talning">{s.n} borið saman við</p>}<div className="valkostir i-rod" role="group" aria-label={tg2 ? 'Bera saman við' : 'Ofnæmi fyrir'}>{TEG.filter((k) => !tg2 || k !== tg).map((k) => <button key={k} type="button" aria-pressed={k === (tg2 ?? tg)} onClick={() => velja1(k)}>{TEGUNDIR[k].n}</button>)}</div>
      {tg2 ? <><Tvotafla a={tg} b={tg2} /><Mal className="smatt"><H b={`${s.b}; ${TEGUNDIR[tg2].b}`} /></Mal></> : <><h2>{s.t}</h2><Mal>{s.x} <H b={s.b} /></Mal><Mal className="smatt"><b>Hvenær:</b> {s.timi}</Mal><Mal className="smatt"><b>Versta útkoma:</b> {s.verst}</Mal></>}
      <div className="takkar"><button type="button" className={tg2 ? '' : 'adal'} onClick={() => setTg2(tg2 ? null : tg === 'hneta' ? 'frjo' : 'hneta')}>{tg2 ? 'Skoða eitt í einu' : 'Bera saman við annað'}</button></div>{!tg2 && <Einkennatafla valin={[tg]} onVelja={velja1} />}</>
    nidri = <Einkennatafla valin={tg2 ? [tg, tg2] : [tg]} onVelja={velja1} />
  } else if (ham === 'saman') {
    const s = SAMAN[sam]; lykill = `${sam}${kv}${lak}`; horn = VEF; lysing = `${s.t} ${s.x}`
    sena = sam === 'mjolk' ? <Mjolk virkt={kv} laktasi={lak} /> : sam === 'hveiti' ? <Hveiti virkt={kv} /> : sam === 'birki' ? <Birki bakad={kv} /> : sam === 'sjalfs' ? <Sjalfsofnaemi virkt={kv} /> : <AnIge virkt={kv} />
    blad = <><div className="valkostir i-rod" role="group" aria-label="Hvað á að bera saman">{(Object.keys(SAMAN) as Sam[]).map((k) => <button key={k} type="button" aria-pressed={k === sam} onClick={() => { setSam(k); setKv(false); setLak(false) }}>{SAMAN[k].n}</button>)}</div>
      <h2>{s.t}</h2>{lak && s.xl ? <Mal>{s.xl} <H b={s.bl} /></Mal> : kv ? <Mal>{s.xv} <H b={s.bv} r={s.rv} /></Mal> : <Mal>{s.x} <H b={s.b} r={s.r} /></Mal>}
      <div className="takkar"><button type="button" className="adal" onClick={() => setKv(!kv)}>{kv ? s.e : s.a}</button>{sam === 'mjolk' && <button type="button" aria-pressed={lak} onClick={() => { setLak(!lak); setKv(true) }}>Með laktasa</button>}</div>{sam === 'birki' && <Mal className="smatt">Mæld lögun úr Protein Data Bank. Bakaða formið er teiknað. <H r={['pdbofn']} /></Mal>}{sam === 'sjalfs' && <p className="smatt"><a href="#/sjukdomar/ms">Sjá MS í Sjúkdómum</a></p>}<Samtafla k={sam} /></>
    nidri = <Samtafla k={sam} />
  } else if (ham === 'leikur') {
    ({ blad, sena, nidri, lykill, lysing } = leikur); horn = lk === 'kross' ? LEIK : lk === 'greining' ? HUD : VEF; lykill = `${lk}${lykill}`
    blad = <><div className="valkostir i-rod" role="group" aria-label="Leikur">{LEIKIR.map(([k, n]) => <button key={k} type="button" aria-pressed={k === lk} onClick={() => setLk(k)}>{n}</button>)}</div>{blad}</>
  } else if (ham === 'prof') {
    horn = VEF; lykill = 'prof'; lysing = 'Mastfruma með IgE'; sena = <Krossbinding leid="ige" />; blad = <Prof spurningar={SPURN} />
  } else if (ham === 'medferd') {
    const s = MEDFERD[med]; lykill = `${med}${lyf}`; horn = VEF; lysing = `${s.t}. ${lyf ? s.m : s.x}`; sena = <Medferdin val={med} med={lyf} />
    blad = <><div className="valkostir i-rod" role="group" aria-label="Meðferð">{(Object.keys(MEDFERD) as Med[]).map((k) => <button key={k} type="button" aria-pressed={k === med} onClick={() => { setMed(k); setLyf(false) }}>{MEDFERD[k].n}</button>)}</div>
      <h2>{s.t}</h2><div className="takkar" role="group" aria-label="Með eða án meðferðar">{(s.rofi ?? ['Án lyfs', 'Með lyfi']).map((n, j) => <button key={n} type="button" aria-pressed={lyf === !!j} onClick={() => setLyf(!!j)}>{n}</button>)}</div>
      {lyf ? <Mal>{s.m} <H b={s.bm} r={s.r} /></Mal> : <Mal>{s.x} <H b={s.bx} /></Mal>}
      <Mal className="smatt">{s.lyf && <><a href={`#/lyf/${s.lyf[0]}`}>Sjá {s.lyf[1]} í Lyfjunum</a>. </>}Fræðsla, ekki læknisráð.</Mal></>
    nidri = <Inngripskedja hvar={s.hvar} virkt={lyf} />
  } else {
    const s = GERDIR[g]; lykill = `${g}${um}`; horn = g === 'IV' ? HUD : VEF; lysing = `${s.t}. ${s.x}`
    sena = g === 'I' ? <GerdI key={um} /> : g === 'II' ? <GerdII key={um} /> : g === 'III' ? <GerdIII key={um} /> : <GerdIV key={um} />
    blad = <><div className="valkostir i-rod" role="group" aria-label="Gerð viðbragðs">{(Object.keys(GERDIR) as Gerd[]).map((k) => <button key={k} type="button" aria-pressed={k === g} onClick={() => setG(k)}>{k}</button>)}</div>
      <h2>{s.t}</h2><Mal>{s.x} <H b={s.b} /></Mal>
      <Mal className="smatt"><b>Kemur fram:</b> {s.timi}</Mal><Mal className="smatt"><b>Dæmi:</b> {s.daemi}</Mal>
      <div className="takkar"><button type="button" onClick={() => setUm(um + 1)}>Spila aftur</button></div></>
    nidri = <Gerdatimi g={g} onVelja={setG} />
  }
  return <Leiksvid titill="Ofnæmi" heim={heim} ham={ham} hamir={[['naeming', 'Hvernig verður til'], ['leidir', 'Leiðirnar inn'], ['tegund', 'Algeng ofnæmi'], ['gerdir', 'Gerðirnar fjórar'], ['saman', 'Ofnæmi eða annað?'], ['medferd', 'Meðferð'], ['leikur', 'Leikur'], ['prof', 'Prófa mig']]} onHam={(h) => { setHam(h); velja(null) }} lykill={lykill} blad={blad} nidri={nidri}>
    <Strigi key={ham === 'leidir' ? `l${naer ? r : ''}` : ham === 'leikur' ? `k${lk}` : `${ham}${ham === 'naeming' ? (i > 2 ? 'v' : i) : ham === 'tegund' ? !!tg2 : g === 'IV'}`} horn={horn} hlidrun={0.12} ljomi={0.3} min={3} max={60} lysing={lysing}><Suspense fallback={null}>{sena}</Suspense></Strigi>
    {ham === 'naeming' && (i === 1 || i === 2) && <p className="heimildarlina">Mæld lögun IgE á viðtakanum, Protein Data Bank <H r={['pdbofn']} /></p>}
  </Leiksvid>
}
