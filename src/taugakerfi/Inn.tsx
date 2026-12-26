/** Flipinn Inn: hvernig skynboð fara inn í miðtaugakerfið. Þú rekur tána í og boðin þrjú fara í kapphlaup. Svo nuddarðu tána og verkurinn dofnar.
 * Hermunin er í inn-likan.ts, staðsetningar í inn-heimur.ts, senan í Innsvid.tsx og Innlinsa.tsx, mælarnir í Innmaelar.tsx. */
import { Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { Kafa } from '../heilinn/Kafa'
import { Takkar, type Rammi } from '../lifur/efni'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { LAUST, useNytt } from '../svid/Simi'
import { stokkva } from '../svid/leid'
import { Innsena, type Komid } from './Innsvid'
import { Maelar } from './Innmaelar'
import { endurstilla, nyttInn, type Inn as InnG } from './inn-heimur'
import { HALD, MORK, type Gerd, type Stig } from './inn-likan'
import type { Linsusyn } from './Innlinsa'
import '../heilinn/heilinn.css'
import './inn.css'

const HORN_Y: Horn = { fra: [-22, 2.4, 29], a: [0.6, -1.1, 0] }, HORN_N: Horn = { fra: [-7.5, -5.4, 17.5], a: [1.6, -6.7, 0.8] }
const HORN_YS: Horn = { fra: [-18.3, 2.0, 24.2], a: [0.6, -0.9, 0] }, HORN_NS: Horn = { fra: [-6.6, -5.1, 15.2], a: [0.35, -6.2, 0.8] }

const SPURT: [string, React.ReactNode][] = [
  ['Af hverju kemur verkurinn í tveimur bylgjum?', <>Stingurinn berst með Aδ-þráðum á 6 til 30 metra hraða á sekúndu en seiðingurinn með C-þráðum á 0,5 til 2 metra hraða. Sama höggið skilar sér því tvisvar: hvassur verkur fyrst og sljór verkur um það bil sekúndu síðar. <H b="Gu 584" /></>],
  ['Af hverju venst verkurinn ekki?', <>Sársaukanemar aðlagast mjög lítið, stundum alls ekki, og verkurinn getur jafnvel aukist á meðan áreitið heldur áfram. Það er gagnlegt: verkurinn minnir á skaðann eins lengi og hann varir. <H b="Gu 583, 584" /></>],
  ['Af hverju hjálpar að nudda?', <>Snertiþræðirnir senda boð inn í afturhornið á sama stað og verkjaþræðirnir. Þar draga þau úr því sem verkjaboðin skila áfram upp, svo færri komast í heilann. Líklega er þetta hliðarhömlun í mænunni, og nudd nálægt sára staðnum dugar oft. <H b="Gu 587, 588" /> Hamlandi taugafruman á myndinni er einföldun.</>],
  ['Fara boðin sömu leið upp?', <>Nei. Nákvæm snerting fer upp sömu megin í posterior column og yfir í mænukylfunni. Verkurinn skiptir um taugafrumu í afturhorninu og fer yfir strax í mænunni, upp hinum megin. Gróf snerting og þrýstingur fara sömu leið og verkurinn. Boð úr hægri tá enda því í vinstra heilahveli. Á myndinni lýsast báðir helmingar. <H b="Gu 573, 585" /></>],
  ['Hvað gerist ef verkjaskynið vantar?', <>Þá skiptir fólk ekki um stellingu þegar vefur er í hættu. Eftir mænuskaða getur húð sem situr undir þrýstingi brotnað niður án þess að það finnist. <H b="Gu 583" /></>],
]

const TEXTI_HLAUP = (k: Komid): [string, React.ReactNode] => !k.ab
  ? ['Kapphlaupið', <>Boðin þrjú eru farin af stað. Klukkan sýnir hve langan tíma þetta tæki í líkamanum. <H b="Gu 563, 584" /></>]
  : !k.ad ? ['Snertingin kom fyrst', <>Hún segir að eitthvað snerti tána, ekki að það sé vont. <H b="Gu 572" /></>]
    : ['Stingurinn kom næstur', <>Nú finnst þér þetta vont. Seiðingurinn er enn á leiðinni upp fótinn. <H b="Gu 584" /></>]

export default function Inn({ ramma }: { ramma: Rammi }) {
  const G = useRef<InnG>(null as unknown as InnG)
  G.current ??= nyttInn()
  const [stig, setStig] = useState<Stig>('bid'), [komid, setKomid] = useState<Komid>({ ab: false, ad: false, c: false }), [texti, setTexti] = useState<Gerd | null>(null), [vala, setVala] = useState<Linsusyn | null>(null)
  const ny = useNytt(), rot = useRef<HTMLDivElement>(null)
  const sjalfvirk: Linsusyn = stig === 'nudda' || stig === 'unnid' ? 'nudd' : 'yfir', syn = vala ?? sjalfvirk
  useEffect(() => { setVala(null) }, [stig])
  const bidja = useRef({ stig: setStig, komid: setKomid, texti: setTexti }).current
  const byrja = useCallback(() => { const g = G.current; if (g.h.stig === 'bid' && g.sveifla === null) g.sveifla = g.sc }, [])
  const aftur = useCallback(() => { endurstilla(G.current); setKomid({ ab: false, ad: false, c: false }); setTexti(null); setStig('bid') }, [])
  /** Nudd á tánni með fingri eða mús, og bilstöngin. Smellur á tána í byrjun rekur hana í. */
  useEffect(() => {
    const s = rot.current?.querySelector<HTMLElement>('.svidsmynd')
    if (!s) return
    let virkt: { id: number; x: number; y: number } | null = null
    const nalaegt = (x: number, y: number, k: number) => { const j = G.current.skjar; return Math.hypot(x - j.x, y - j.y) <= Math.max(j.r * k, 30 * k) }
    const nidur = (p: PointerEvent) => {
      if ((p.target instanceof Element && p.target.closest('button, a, [role=button], .smellur')) || !nalaegt(p.clientX, p.clientY, 1.6)) return
      const st = G.current.h.stig
      if (st === 'bid') { p.stopPropagation(); byrja() }
      else if (st === 'nudda' || st === 'unnid') { p.stopPropagation(); virkt = { id: p.pointerId, x: p.clientX, y: p.clientY } }
    }
    const hreyfa = (p: PointerEvent) => {
      if (!virkt || virkt.id !== p.pointerId) return
      if (nalaegt(p.clientX, p.clientY, 2.6)) G.current.dist += Math.hypot(p.clientX - virkt.x, p.clientY - virkt.y)
      virkt.x = p.clientX; virkt.y = p.clientY
    }
    const upp = (p: PointerEvent) => { if (virkt?.id === p.pointerId) virkt = null }
    const lykill = (e: KeyboardEvent) => {
      const t = e.target
      if (e.key !== ' ' || e.ctrlKey || e.metaKey || e.altKey || (t instanceof HTMLElement && t.closest('button, a, input, summary, [role=button]'))) return
      const st = G.current.h.stig
      if (e.type === 'keydown') { if (st === 'bid') { e.preventDefault(); byrja() } else if (st === 'nudda' || st === 'unnid') { e.preventDefault(); G.current.tak = true } }
      else G.current.tak = false
    }
    const sleppa = () => { G.current.tak = false; virkt = null }
    s.addEventListener('pointerdown', nidur, true)
    addEventListener('pointermove', hreyfa); addEventListener('pointerup', upp); addEventListener('pointercancel', upp)
    addEventListener('keydown', lykill); addEventListener('keyup', lykill); addEventListener('blur', sleppa)
    return () => { s.removeEventListener('pointerdown', nidur, true); removeEventListener('pointermove', hreyfa); removeEventListener('pointerup', upp); removeEventListener('pointercancel', upp); removeEventListener('keydown', lykill); removeEventListener('keyup', lykill); removeEventListener('blur', sleppa) }
  }, [byrja])

  useEffect(() => { if (import.meta.env.DEV) (window as unknown as { __inn?: InnG }).__inn = G.current }, [])
  /** Mælarnir eru efst í síma. Myndavélin þarf að vita það svo líkaminn hverfi ekki undir þá. */
  useEffect(() => {
    const e = rot.current?.querySelector<HTMLElement>('.inn-maelar')
    if (!ny || !e) return
    const f = () => { LAUST.topp = stig === 'bid' ? 64 : 64 + e.offsetHeight + 6 }, o = new ResizeObserver(f)
    f(); o.observe(e)
    return () => { o.disconnect(); LAUST.topp = 64 }
  }, [ny, stig])
  const hlaup = TEXTI_HLAUP(komid)
  const nuddTakki = <button type="button" className="adal inn-nudda" onContextMenu={(e) => e.preventDefault()}
    onPointerDown={(p) => { try { p.currentTarget.setPointerCapture(p.pointerId) } catch { /* gervismellur */ } G.current.tak = true }}
    onPointerUp={() => { G.current.tak = false }} onPointerCancel={() => { G.current.tak = false }} onLostPointerCapture={() => { G.current.tak = false }} onBlur={() => { G.current.tak = false }}
    onKeyDown={(k) => { if ((k.key === ' ' || k.key === 'Enter') && !k.repeat) { k.preventDefault(); G.current.tak = true } }} onKeyUp={(k) => { if (k.key === ' ' || k.key === 'Enter') G.current.tak = false }}>{ny ? 'Nudda' : 'Nudda tána (haltu inni)'}</button>
  const blad = stig === 'bid'
    ? <>
      <h2>Reka tána í</h2>
      <Mal>Þú rekur tána í borðfót. Úr tánni fara þrenns konar boð af stað á sama augnabliki upp í heilann, en þau eru ekki jafn fljót. <H b="Gu 584" /></Mal>
      <div className="takkar"><button type="button" className="adal inn-reka" onClick={byrja}>Reka tána í</button></div>
      <Mal className="smatt">Þú getur líka smellt á tána.</Mal>
    </>
    : stig === 'hlaup'
      ? <>
        <h2>{hlaup[0]}</h2>
        <Mal>{hlaup[1]}</Mal>
        <Mal className="smatt">Hér er hægt á öllu átta sinnum. Hraðinn er valinn innan bilsins í bókinni og sami hraði er notaður alla leiðina, það er einföldun. <H b="Gu 563, 572, 584" /></Mal>
        <Takkar merki="Myndavél" kostir={[['yfir', 'Líkaminn'], ['nudd', 'Afturhornið']]} gildi={syn} velja={setVala} />
      </>
      : <>
        <h2>{stig === 'unnid' ? 'Verkurinn dofnaði' : 'Nuddaðu tána'}</h2>
        {stig === 'nudda'
          ? <Mal>Seiðingurinn er kominn og verkurinn situr eftir. Nuddaðu tána með fingri eða mús, eða haltu bilstönginni. Snertiboðin hemja verkjaboðin í afturhorninu. <H b="Gu 587, 588" /></Mal>
          : <Mal>Þú hélst verknum niðri í {HALD} sekúndur. Hættu að nudda og sjáðu hvað gerist: hliðið opnast aftur og verkurinn kemur til baka. <H b="Gu 587, 588" /></Mal>}
        <div className="takkar">{stig === 'unnid' ? <button type="button" className="adal" onClick={aftur}>Aftur</button> : <>{nuddTakki}<button type="button" onClick={aftur}>Byrja upp á nýtt</button></>}</div>
        <Takkar merki="Myndavél" kostir={[['yfir', 'Líkaminn'], ['nudd', 'Afturhornið']]} gildi={syn} velja={setVala} />
        <Mal className="smatt">Verkurinn dofnar á myndinni af því að snertiboðin hemja verkjaboðin. Tölurnar eru stilltar svo þú sjáir áhrifin, þær eru ekki mælingar. Markið er {Math.round(MORK * 100)} af 100.</Mal>
        <Kafa sp={SPURT} />
        <div className="takkar inn-tenglar"><button type="button" onClick={() => stokkva('/maena/brautir')}>Brautirnar í mænunni</button><button type="button" onClick={() => stokkva('/maena/vidbragd')}>Viðbragðið</button><button type="button" onClick={() => stokkva('/heilinn/skynjun')}>Skynjunin í heilanum</button></div>
      </>
  return <div className={`inn inn-${stig}`} ref={rot}>
    <Leiksvid {...ramma} stadur="Inn" lykill={`inn${stig}`} blad={blad}>
      <Strigi horn={syn === 'nudd' ? (ny ? HORN_NS : HORN_N) : ny ? HORN_YS : HORN_Y} hlidrun={0.14} ljomi={0.38} bakgrunnur="#100a18" min={7} max={70} simavidd={ny && stig !== 'bid' && syn === 'yfir' ? 1.2 : 1} maela={false} lysing="Líkami sem rekur tána í borðfót. Taugaboð fara úr tánni upp fótinn, í mænuna og upp í heilann, og eru ekki jafn fljót.">
        <Suspense fallback={null}><Innsena G={G.current} syn={syn} bidja={bidja} merki={stig !== 'hlaup'} texti={texti} stig={stig} simi={ny} /></Suspense>
      </Strigi>
    </Leiksvid>
    <Maelar G={G} />
  </div>
}
