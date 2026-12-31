/** Flipinn Þarmarnir: klipptu á taugarnar frá heilanum, vertu svo netið í þarmaveggnum og tengdu taugarnar aftur.
 *  Hermunin er í tharma-likan.ts, senan í Tharmasena.tsx og mælarnir í Tharmatakkar.tsx. */
import { Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { Kafa } from '../heilinn/Kafa'
import type { Rammi } from '../lifur/efni'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { LAUST, useNytt } from '../svid/Simi'
import { stokkva } from '../svid/leid'
import { nyrHeimur, type Fasi, type Heimur } from './tharma-heimur'
import { L, nyr } from './tharma-likan'
import { Tharmasena } from './Tharmasena'
import { Maelar } from './Tharmatakkar'
import type { Taugaval } from './Tharmataugar'
import '../heilinn/heilinn.css'
import './tharma.css'

const HORN: Horn = { fra: [0, 2.6, 31], a: [0, 2.2, 0] }, HORN_L: Horn = { fra: [0, 0.4, 25], a: [0, -1.2, 0] }
const SPURT: [string, ReactNode][] = [
  ['Hvað eru margar taugafrumur í þarmaveggnum?', <>Þarmataugakerfið (enteric nervous system) er í þarmaveggnum sjálfum. Í því eru um 170 milljónir taugafrumna, litlu færri en í allri mænunni þar sem þær eru um 200 milljónir. Það nær frá vélinda alla leið að endaþarmsopi. <H b="Gu 755; Gr 47" r={['michel22', 'pavlov25', 'bahney17']} /></>],
  ['Hvað gera taugaflækjurnar tvær?', <>Myenteric plexus liggur á milli lengdar- og hringvöðvalagsins og stýrir mest hreyfingunum: tóninum, krafti samdráttanna, taktinum og hraða bylgjunnar. Submucosal plexus er undir slímhúðinni og stýrir mest seytinu og blóðflæðinu á staðnum. <H b="Gu 755, 756" /></>],
  ['Hvað er lögmál þarmanna?', <>Teygja á þarmaveggnum kallar á kreist um 2 til 3 sentimetra fyrir aftan bitann. Kreistið færist í átt að honum og ýtir innihaldinu 5 til 10 sentimetra í átt að endaþarmi. Þarmurinn slakar stundum á nokkra sentimetra fyrir framan (receptive relaxation). Án myenteric plexus er þetta veikt eða ekkert. <H b="Gu 759" /></>],
  ['Hvað gera flökkutaugin og driftaugarnar?', <>Seftaugarnar, þar á meðal flökkutaugin, auka virkni netsins og flest í meltingunni örvast. Driftaugarnar draga yfirleitt úr henni, mest með því að noradrenalín hamlar taugafrumum netsins. Mjög sterk örvun þeirra getur nánast stöðvað það sem er í þörmunum. <H b="Gu 757" /></>],
  ['Hvað gerist ef flökkutaugin er skorin?', <>Netið getur starfað án ytri tauga. Samt þarf tón frá seftaugakerfinu. Ef flökkutaugin er skorin geta maginn og þarmarnir orðið slappir og hægðatregða fylgt. <H b="Gu 737, 755, 759" /> Um 80% þráðanna í flökkutauginni flytja boð í hina áttina, til heilans. <H b="Gu 757" /></>],
  ['Hverju er sleppt í leiknum?', <>Bitarnir eru einfaldaðir sem kekkir á beinni línu, en í raun er innihaldið mauk og bylgjurnar eru fleiri. Hraðinn, þenslan og fjöldi bitanna eru stillingar í leik en ekki mælingar. Taugaflækjurnar liggja í raun um allan vegginn og sjást hér sem möskvar. Driftaugarnar koma í raun úr mænunni, T5 til L2, og skipta um frumu í hnoðum á leiðinni. Neðri helmingur ristilsins fær seftaugar frá S2–4 en ekki frá flökkutauginni. <H b="Gu 757" /></>],
]
/** Spjaldið í síma. Það segir myndavélinni hve mikið pláss það tekur og hverfur þegar leikurinn er í gangi. */
function Simaspjald({ tomt, children }: { tomt: boolean; children: ReactNode }) {
  const el = useRef<HTMLElement>(null)
  useLayoutEffect(() => { const e = el.current!, b = e.closest('.leiksvid')?.querySelector<HTMLElement>('.botn'), f = () => { LAUST.blad = tomt ? 0 : e.offsetHeight; if (b) LAUST.nedst = b.offsetHeight }, o = new ResizeObserver(f); f(); o.observe(e); if (b) o.observe(b); return () => o.disconnect() }, [tomt])
  return <section ref={el} className={`blad s-blad ${tomt ? 'tomt' : ''}`} aria-live="polite">{children}</section>
}
const TAP = {
  bid: ['Bitarnir hrúguðust upp', 'Bitar biðu of lengi við magann og þarmurinn þandist. Færðu bitann sem er næst maganum áfram áður en sá næsti kemur.'],
  trong: ['Veggurinn þandist of mikið', 'Bitar þrýstust hver á annan. Kreist fyrir framan bita ýtir honum til baka, svo ekki kreista fyrir framan þann sem er á leiðinni.'],
} as const

export default function Tharmar({ ramma }: { ramma: Rammi }) {
  const G = useRef<Heimur>(null as unknown as Heimur); G.current ??= nyrHeimur()
  const [fasi, setFasi] = useState<Fasi>('byrjun'), [, tikk] = useState(0), ny = useNytt(), g = G.current
  const bid = useRef<number[]>([])
  const nyttFasi = useCallback((f: Fasi) => { G.current.fasi = f; setFasi(f); (document.activeElement as HTMLElement | null)?.blur?.() }, [])
  useEffect(() => () => { bid.current.forEach(clearTimeout) }, [])
  const klippa = useCallback((t: Taugaval) => {
    const h = G.current, x = h[t]; if (h.fasi !== 'byrjun' || x.mark) return
    x.mark = 1; x.snip = 0; if (t === 'sef') h.s.flokku = 0
    if (h.sef.mark && h.drift.mark) bid.current.push(window.setTimeout(() => { h.ha = 0; nyttFasi('klipptur') }, 900))
  }, [nyttFasi])
  const klippaBada = () => { klippa('sef'); bid.current.push(window.setTimeout(() => klippa('drift'), 450)) }
  const byrja = () => { const h = G.current; h.s = nyr(true); h.s.stjorn = 'thu'; h.s.flokku = 0; h.lyk.virkt = false; h.lyk.x = -L / 2 + 0.4; h.lyk.nidri = false; nyttFasi('leikur'); tikk((n) => n + 1) }
  const tengja = () => { const h = G.current; h.s = nyr(false); h.s.flokku = 0; nyttFasi('tengja') }
  const lok = useCallback(() => { setFasi('lok'); tikk((n) => n + 1) }, [])
  const s = g.s, uppfaera = () => tikk((n) => n + 1), iLeik = fasi === 'leikur' || (fasi === 'lok' && s.leikur)
  // Í síma er mælaröðin efst og þarmurinn fær plássið fyrir neðan hana.
  useLayoutEffect(() => { if (!ny || fasi !== 'leikur') return; const t = LAUST.topp; LAUST.topp = 150; return () => { LAUST.topp = t } }, [ny, fasi])
  const setSef = (a: boolean) => { g.sef.mark = a ? 0 : 1; if (!a) g.sef.snip = 0; s.flokku = a ? 2 : 0; uppfaera() }
  const setDrift = (v: 0 | 1 | 2) => { g.drift.mark = v ? 0 : 1; if (!v) g.drift.snip = 0; s.drift = v; uppfaera() }
  const setNet = () => { s.net = s.net ? 0 : 1; uppfaera() }
  const stada = !s.net ? 'Netið er farið. Næstum ekkert hreyfist, sama hvað heilinn gerir.' : s.drift === 2 ? 'Sterk örvun driftauganna getur nánast stöðvað þarmana.' : s.drift === 1 && s.flokku === 2 ? 'Flökkutaugin herðir á og driftaugarnar hægja á. Þær toga hvor á móti annarri.' : s.drift === 1 ? 'Driftaugarnar hægja á hreyfingum þarmanna.' : s.flokku === 2 ? 'Flökkutaugin herðir á hreyfingum þarmanna.' : 'Netið vinnur eitt og sér, en án flökkutaugarinnar vantar tóninn og allt er heldur hægara.'
  const tengill = <div className="takkar th-tenglar"><button type="button" onClick={() => stokkva('/tharmar/hreyfing')}>Hreyfingin í þörmunum</button><button type="button" onClick={() => stokkva('/heili/sef')}>Sef</button><button type="button" onClick={() => stokkva('/heili/dul')}>Dul</button></div>
  const blad = fasi === 'byrjun'
    ? <div className="th-spjald"><h2>Klipptu á taugarnar</h2><Mal>Flökkutaugin og driftaugarnar tengja heilann við þarmana. Klipptu á báðar og sjáðu hvað verður um bitann.</Mal>
      <div className="takkar"><button type="button" className="adal" onClick={klippaBada} disabled={!!g.sef.mark}>Klippa á báðar</button></div><Mal className="smatt">Þú getur líka smellt á taugarnar sjálfar.</Mal></div>
    : fasi === 'klipptur'
    ? <div className="th-spjald"><p className="talning">Heilinn er úr sambandi</p><h2>Samt heldur bitinn áfram</h2><Mal>Í þarmaveggnum er þarmataugakerfið með um 170 milljónir taugafrumna. Teygja á veggnum nægir til að kreista fyrir aftan bitann. <H b="Gu 755, 759" r={['michel22', 'pavlov25']} /></Mal>
      <Mal className="smatt">Án flökkutaugarinnar vantar tóninn, svo ferðin er hægari og hægðatregða getur fylgt. <H b="Gu 737" /></Mal>
      <div className="takkar"><button type="button" className="adal" onClick={byrja}>Taka við af netinu</button></div></div>
    : fasi === 'leikur'
    ? <div className="th-spjald"><h2>Þú ert netið</h2></div>
    : fasi === 'lok'
    ? <div className="th-spjald">{s.lok === 'vann'
      ? <><p className="talning">Allir {s.fjoldi} bitarnir komust í gegn</p><h2>Þú varst netið</h2><Mal>Þetta gerir taugakerfið í þarmaveggnum í sífellu. Teygja kallar á kreist fyrir aftan bitann og þarmurinn getur slakað á fyrir framan hann. Það er kallað lögmál þarmanna. <H b="Gu 759" /></Mal></>
      : <><p className="talning">{s.komid} af {s.fjoldi} komust í gegn</p><h2>{TAP[s.orsok ?? 'bid'][0]}</h2><Mal>{TAP[s.orsok ?? 'bid'][1]}</Mal></>}
      <div className="takkar"><button type="button" className={s.lok === 'vann' ? '' : 'adal'} onClick={byrja}>Aftur</button><button type="button" className={s.lok === 'vann' ? 'adal' : ''} onClick={tengja}>Tengja taugarnar aftur</button></div>
      <Kafa sp={SPURT} />{tengill}</div>
    : <div className="th-spjald"><h2>Tengdu taugarnar aftur</h2><Mal>Netið vinnur verkið en heilinn stillir hraðann. Flökkutaugin herðir á, driftaugarnar hægja á.</Mal>
      <p className="th-stada" aria-live="polite">{stada}</p><Mal className="smatt">Netið getur stýrt sjálft, en án flökkutaugarinnar vantar tóninn. <H b="Gu 737, 755" /> Þar sem netið vantar eru bylgjurnar veikar eða engar. <H b="Gu 759" /></Mal>
      <Kafa sp={SPURT} />{tengill}</div>
  const nidri = fasi === 'tengja' ? <div className="th-stjorn" role="group" aria-label="Taugarnar og netið">
    <div role="group" aria-label="Flökkutaug"><b>Flökkutaug</b><button type="button" aria-pressed={!s.flokku} onClick={() => setSef(false)}>Klippt</button><button type="button" aria-pressed={s.flokku === 2} onClick={() => setSef(true)}>Tengd og örvar</button></div>
    <div role="group" aria-label="Driftaugar"><b>Driftaugar</b><button type="button" aria-pressed={!s.drift} onClick={() => setDrift(0)}>Klipptar</button><button type="button" aria-pressed={s.drift === 1} onClick={() => setDrift(1)}>Væg örvun</button><button type="button" aria-pressed={s.drift === 2} onClick={() => setDrift(2)}>Sterk örvun</button></div>
    <div role="group" aria-label="Netið"><b>Netið</b><button type="button" aria-pressed={!s.net} onClick={setNet}>{s.net ? 'Taka netið í burtu' : 'Setja netið aftur'}</button></div></div> : null
  return <div className={`tharma th-${fasi}`}>
    <Leiksvid {...ramma} stadur="Þarmarnir" lykill={`tharmar${fasi}`} blad={blad} simablad={fasi === 'leikur' ? <Simaspjald tomt>{blad}</Simaspjald> : undefined} nidri={nidri}>
      <Strigi horn={iLeik ? HORN_L : HORN} hlidrun={fasi === 'leikur' ? 0 : iLeik ? 0.14 : 0.16} ljomi={0.35} bakgrunnur="#12090f" min={12} max={60} simavidd={1} lysing="Opinn þarmur með taugaflækjum í veggnum, bitum inni í og tveimur taugum að heilanum.">
        <Suspense fallback={null}><Tharmasena G={g} lodrett={ny} leikur={fasi === 'leikur'} fela={iLeik} onLok={lok} onKlippa={klippa} /></Suspense></Strigi>
    </Leiksvid>
    <Maelar G={g} />
  </div>
}
