/** Síða 2: Miðtaugakerfið (uppfært Inn í sama sniði og Lifrin).
 * Sýnir hvernig þrenns konar skynboð (Aβ, Aδ, C) berast inn í mænu og heila á ólíkum hraða
 * og hvernig snertiboð við nudd hemja verkjaboðin í afturhorninu. */
import { Suspense, useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { Takkar, undirslod, type Rammi } from '../lifur/efni'
import { HR } from '../svid/hradi'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { useNytt } from '../svid/Simi'
import { stokkva } from '../svid/leid'
import { Innsena, type Komid } from './Innsvid'
import { endurstilla, nyttInn, type Inn as InnG } from './inn-heimur'
import { GERDIR, HALD, HEILD, MORK, SEINKUN, THRAEDIR, vegur, type Gerd, type Stig } from './inn-likan'
import type { Linsusyn } from './Innlinsa'
import './inn.css'

const HORN_Y: Horn = { fra: [-22, 2.4, 29], a: [0.6, -1.1, 0] }
const HORN_N: Horn = { fra: [-7.5, -5.4, 17.5], a: [1.6, -6.7, 0.8] }
const HORN_YS: Horn = { fra: [-18.3, 2.0, 24.2], a: [0.6, -0.9, 0] }
const HORN_NS: Horn = { fra: [-6.6, -5.1, 15.2], a: [0.35, -6.2, 0.8] }

const t1 = (s: number) => s.toFixed(s < 10 ? 3 : 1).replace('.', ',')
const stutt = (s: number) => (s < 1 ? `${Math.round(s * 1000)} ms` : `${s.toFixed(2).replace('.', ',')} s`)

const TEXTI_HLAUP = (k: Komid): [string, React.ReactNode] => !k.ab
  ? ['Kapphlaupið', <>Boðin þrjú eru farin af stað úr tánni upp í mænu og heila. Klukkan sýnir rauntíma í líkamanum. <H b="Gu 563, 584" /></>]
  : !k.ad
    ? ['Snertingin kom fyrst', <>Aβ-þræðirnir skila sér fyrst upp í skynbörkinn: þú finnur að táin rakst í, en ekki enn að það sé vont. <H b="Gu 572" /></>]
    : ['Stingurinn kom næstur', <>Aδ-þræðirnir skila skörpum sting. Seiðingurinn á hægu C-þráðunum er enn á leiðinni upp fótinn. <H b="Gu 584" /></>]

/** Mælarnir inni í spjaldinu í sama útliti og Lifrin (.bilimagn og .maelar). Les G beint á hverjum ramma. */
function SpjaldMaelar({ G, stig }: { G: RefObject<InnG>; stig: Stig }) {
  const klukka = useRef<HTMLElement>(null)
  const stika = useRef<(HTMLElement | null)[]>([])
  const tid = useRef<(HTMLElement | null)[]>([])
  const verk = useRef<HTMLElement>(null)
  const tala = useRef<HTMLElement>(null)
  const hald = useRef<HTMLElement>(null)

  useEffect(() => {
    let id = 0
    const f = () => {
      id = requestAnimationFrame(f)
      const h = G.current.h
      if (klukka.current) {
        const hra = h.stig === 'hlaup' ? (HR.stopp ? 'Hlé' : `Hægt ×${SEINKUN}`) : HR.stopp ? 'Hlé' : 'Raunhraði'
        klukka.current.textContent = `${t1(h.t)} s · ${hra}`
      }
      GERDIR.forEach((q, i) => {
        const p = h.puls.find((x) => x.leidtogi && x.g === q), c = h.koma[q]
        const u = c !== null ? 1 : p ? Math.min(1, vegur(h, p) / HEILD) : 0
        if (stika.current[i]) stika.current[i]!.style.width = `${(u * 100).toFixed(1)}%`
        if (tid.current[i]) tid.current[i]!.textContent = c !== null ? stutt(c) : `${Math.round(u * 100)}%`
      })
      if (verk.current) {
        verk.current.style.width = `${(h.verkur * 100).toFixed(1)}%`
        verk.current.style.background = h.verkur < MORK ? '#7fe0b0' : '#ff5a5a'
      }
      if (tala.current) tala.current.textContent = `${Math.round(h.verkur * 100)}`
      if (hald.current) hald.current.style.width = `${(Math.min(1, h.nidri / HALD) * 100).toFixed(1)}%`
    }
    f()
    return () => cancelAnimationFrame(id)
  }, [G])

  return <>
    <p className="talning"><span ref={klukka}>0,000 s</span></p>
    <div className="bilimagn" aria-label="Staða boðanna þriggja og verkjamælir">
      {GERDIR.map((g, i) => (
        <div key={g} style={{ gridTemplateColumns: '104px 1fr 54px' }}>
          <span>{THRAEDIR[g].nafn} <small style={{ color: THRAEDIR[g].litur }}>{THRAEDIR[g].stafur}</small></span>
          <i><u ref={(e) => { stika.current[i] = e }} style={{ width: '0%', background: THRAEDIR[g].litur }} /></i>
          <b ref={(e) => { tid.current[i] = e }}>0%</b>
        </div>
      ))}
      {(stig === 'nudda' || stig === 'unnid') && <>
        <div style={{ gridTemplateColumns: '104px 1fr 54px', marginTop: 4 }}>
          <span>Verkur</span>
          <i style={{ position: 'relative' }}>
            <u ref={verk} style={{ width: '0%', background: '#ff5a5a' }} />
            <em style={{ position: 'absolute', left: `${MORK * 100}%`, top: 0, bottom: 0, width: 2, background: '#fdeee9' }} />
          </i>
          <b ref={tala}>0</b>
        </div>
        <div style={{ gridTemplateColumns: '104px 1fr 54px' }}>
          <span>Hlið lokað</span>
          <i><u ref={hald} style={{ width: '0%', background: '#7fe0b0' }} /></i>
          <b>{HALD} s</b>
        </div>
      </>}
    </div>
  </>
}

export default function Midtaugakerfi({ ramma, rod }: { ramma: Rammi; /** Kaflarnir í Miðtaugakerfinu, svo hægt sé að fara til baka úr leiknum. */ rod?: ReactNode }) {
  const G = useRef<InnG>(null as unknown as InnG)
  G.current ??= nyttInn()
  const [stig, setStig] = useState<Stig>('bid')
  const [komid, setKomid] = useState<Komid>({ ab: false, ad: false, c: false })
  const [texti, setTexti] = useState<Gerd | null>(null)
  const [vala, setVala] = useState<Linsusyn | null>(() => {
    const u = undirslod(['yfir', 'nudd', 'inn'] as const, 'inn')
    return u === 'yfir' || u === 'nudd' ? u : null
  })
  const ny = useNytt(), rot = useRef<HTMLDivElement>(null)
  const sjalfvirk: Linsusyn = stig === 'nudda' || stig === 'unnid' ? 'nudd' : 'yfir'
  const syn: Linsusyn = vala ?? sjalfvirk

  useEffect(() => { setVala(null) }, [stig])
  const bidja = useRef({ stig: setStig, komid: setKomid, texti: setTexti }).current

  const byrja = useCallback(() => {
    const g = G.current
    if (g.h.stig === 'bid' && g.sveifla === null) g.sveifla = g.sc
  }, [])
  const aftur = useCallback(() => {
    endurstilla(G.current)
    setKomid({ ab: false, ad: false, c: false })
    setTexti(null)
    setStig('bid')
  }, [])

  /** Smellur og nudd beint á tánni, auk bilstöngar. */
  useEffect(() => {
    const s = rot.current?.querySelector<HTMLElement>('.svidsmynd')
    if (!s) return
    let virkt: { id: number; x: number; y: number } | null = null
    const nalaegt = (x: number, y: number, k: number) => {
      const j = G.current.skjar
      return Math.hypot(x - j.x, y - j.y) <= Math.max(j.r * k, 30 * k)
    }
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
    return () => {
      s.removeEventListener('pointerdown', nidur, true)
      removeEventListener('pointermove', hreyfa); removeEventListener('pointerup', upp); removeEventListener('pointercancel', upp)
      removeEventListener('keydown', lykill); removeEventListener('keyup', lykill); removeEventListener('blur', sleppa)
    }
  }, [byrja])

  const hlaup = TEXTI_HLAUP(komid)
  const nuddTakki = (
    <button
      type="button"
      className="adal"
      style={{ touchAction: 'none', userSelect: 'none' } as CSSProperties}
      onContextMenu={(e) => e.preventDefault()}
      onPointerDown={(p) => { try { p.currentTarget.setPointerCapture(p.pointerId) } catch { /* gervismellur */ } G.current.tak = true }}
      onPointerUp={() => { G.current.tak = false }}
      onPointerCancel={() => { G.current.tak = false }}
      onLostPointerCapture={() => { G.current.tak = false }}
      onBlur={() => { G.current.tak = false }}
      onKeyDown={(k) => { if ((k.key === ' ' || k.key === 'Enter') && !k.repeat) { k.preventDefault(); G.current.tak = true } }}
      onKeyUp={(k) => { if (k.key === ' ' || k.key === 'Enter') G.current.tak = false }}
    >
      {ny ? 'Nudda' : 'Nudda tána (haltu inni)'}
    </button>
  )

  const blad = <>
    {rod}
    <Takkar merki="Sýn á miðtaugakerfið" kostir={[['yfir', 'Líkaminn'], ['nudd', 'Afturhornið']]} gildi={syn} velja={setVala} />
    {stig === 'bid' ? <>
      <h2>Skynboð inn í miðtaugakerfið</h2>
      <p className="latina">systema nervosum centrale</p>
      <Mal>Þú rekur tána í. Úr tánni fara þrenns konar boð af stað á sama augnabliki upp í mænu og heila, en þau berast ekki jafn hratt. <H b="Gu 584" /></Mal>
      <div className="maelar thett">
        <div><span>Snerting (Aβ)</span><b>50 m/s</b></div>
        <div><span>Stingur (Aδ)</span><b>20 m/s</b></div>
        <div><span>Seiðingur (C)</span><b>1,5 m/s</b></div>
      </div>
      <div className="takkar"><button type="button" className="adal" onClick={byrja}>Reka tána í</button></div>
      <Mal className="smatt">Smelltu á takkann eða beint á tána til að ræsa boðin.</Mal>
    </>
    : stig === 'hlaup' ? <>
      <h2>{hlaup[0]}</h2>
      <Mal>{hlaup[1]}</Mal>
      <SpjaldMaelar G={G} stig={stig} />
      <Mal className="smatt">Snertingin fer upp sömu megin í posterior column en verkurinn fer strax yfir í afturhorninu og upp hinum megin. <H b="Gu 573, 585" /></Mal>
    </>
    : <>
      <h2>{stig === 'unnid' ? 'Verkurinn dofnaði' : 'Nuddaðu tána'}</h2>
      <Mal>{stig === 'nudda'
        ? <>Seiðingurinn er kominn og verkurinn situr eftir. Nuddaðu tána eða haltu bilstönginni: snertiboðin virkja hamlandi taugafrumu í afturhorninu sem dregur úr verkjaboðunum upp í heilann. <H b="Gu 587, 588" /></>
        : <>Þú hélst verknum undir mörkunum í {HALD} sekúndur. Hættu að nudda og sjáðu hvað gerist: hliðarhömlunin hverfur og verkurinn kemur aftur. <H b="Gu 587, 588" /></>}</Mal>
      <SpjaldMaelar G={G} stig={stig} />
      <div className="takkar">
        {stig === 'unnid' ? <button type="button" className="adal" onClick={aftur}>Aftur</button> : <>{nuddTakki}<button type="button" onClick={aftur}>Byrja aftur</button></>}
      </div>
      <div className="takkar">
        <button type="button" onClick={() => stokkva('/maena/brautir')}>Brautirnar í mænunni</button>
        <button type="button" onClick={() => stokkva('/heilinn/skynjun')}>Skynjunin í heilanum</button>
      </div>
    </>}
  </>

  return <div ref={rot}>
    <Leiksvid {...ramma} stadur="Miðtaugakerfið" lykill={`mtk-${stig}-${syn}`} blad={blad}>
      <Strigi horn={syn === 'nudd' ? (ny ? HORN_NS : HORN_N) : ny ? HORN_YS : HORN_Y} hlidrun={0.12} ljomi={0.35} bakgrunnur="#100a18" min={7} max={70} simavidd={ny && stig !== 'bid' && syn === 'yfir' ? 1.2 : 1} maela={false} lysing="Líkami sem rekur tána í. Þrenns konar skynboð berast upp í mænu og heila á ólíkum hraða.">
        <Suspense fallback={null}>
          <Innsena G={G.current} syn={syn} bidja={bidja} merki={stig !== 'hlaup'} texti={texti} stig={stig} simi={ny} />
        </Suspense>
      </Strigi>
    </Leiksvid>
  </div>
}
