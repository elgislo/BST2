/** Síða 3: Úttaugakerfið (uppfært Út í sama sniði og Lifrin).
 * Strengjabrúðan og Skærin sem tvær hreinar undirsýnir í botnstikunni, mælar og framvinda inni í spjaldinu. */
import { Suspense, useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { Takkar as ValTakkar, undirslod, type Rammi } from '../lifur/efni'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { useNytt } from '../svid/Simi'
import { stokkva } from '../svid/leid'
import { STRENGIR, VERK, byrja, fara, naesta, nr, nyttLeikur, tengjaAllt, verk, type Leikur } from './ut-likan'
import { Utsvid } from './Utsvid'
import { Takkar } from './Uttakkar'
import './ut.css'

type Syn = 'strengir' | 'skaer'

const HORN: Record<string, [Horn, Horn]> = {
  allt: [{ fra: [5.6, 2.0, 9.6], a: [0.6, 0.1, 0] }, { fra: [3.9, 1.3, 11], a: [0.5, -0.4, 0] }],
  bolti: [{ fra: [-15, 2.6, 13], a: [0, -0.6, 3.4] }, { fra: [8.4, 1.2, 13], a: [-1.4, -0.9, 2.4] }],
  stjarna: [{ fra: [6.4, 2.1, 11.8], a: [0.6, -0.3, 0] }, { fra: [4.4, 1.4, 13], a: [0.5, -1.2, 0] }],
  bolli: [{ fra: [-3.8, 3.1, 8.2], a: [0.2, 0.9, 0.3] }, { fra: [-3.8, 2.8, 10.4], a: [0.2, 0.3, 0] }],
  epli: [{ fra: [6.4, 2.8, 12.4], a: [1.3, 0.7, 0] }, { fra: [4.2, 2, 12], a: [1.0, 0.4, 0] }],
}
/** Öll verkin í einni röð. Hægt er að fara í hvaða verk sem er hvenær sem er. */
function Verkin({ L, velja }: { L: Leikur; velja: (i: number) => void }) {
  return <div className="takkar ut-verkin" role="group" aria-label="Verkefnin">{VERK.map((v, i) => <button key={v.id} type="button" aria-pressed={L.fasi === 'spil' && L.i === i} onClick={() => velja(i)}>{v.n}{L.lokid[i] && <span aria-label="búið"> ✓</span>}</button>)}</div>
}
/** Verkefnið sem er í gangi. Þegar það tekst stendur hvað taugarnar gerðu. */
function SpilSpjald({ L, ny, tengja, velja, afram }: { L: Leikur; ny: boolean; tengja: () => void; velja: (i: number) => void; afram: () => void }) {
  const V = verk(L), tveir = V.rett.length > 1
  return <>
    <h2>{L.buid ? 'Þetta tókst' : tveir ? 'Togaðu í tvo strengi' : 'Stýrðu hreyfitaugunum'}</h2>
    <Mal>{L.buid ? V.rett.map((id) => { const s = STRENGIR[nr(id)]; return `${s.n} ${s.hreyfir.charAt(0).toLowerCase()}${s.hreyfir.slice(1)}` }).join(' ') : ny && L.ath ? L.ath : V.texti}</Mal>
    {!ny && L.ath && <p className="domur" role="status">{L.ath}</p>}
    {!L.buid && <Mal className="smatt">Smelltu á streng og hann helst togaður. Smelltu aftur til að sleppa.{ny ? '' : ' Þú getur líka haldið tölunum 1 til 7 niðri.'}</Mal>}
    <div className="takkar">
      {L.klippt.some(Boolean) ? <button type="button" className="adal" onClick={tengja}>Tengja aftur</button> : <button type="button" className="adal" onClick={afram}>{L.lokid.every(Boolean) ? 'Ljúka' : 'Næsta'}</button>}
    </div>
    <Verkin L={L} velja={velja} />
  </>
}

export default function Uttaugakerfi({ ramma, rod }: { ramma: Rammi; /** Kaflarnir í Úttaugakerfinu, svo hægt sé að fara til baka úr leiknum. */ rod?: ReactNode }) {
  const G = useRef<Leikur>(null as unknown as Leikur)
  G.current ??= nyttLeikur()
  const [, ra] = useState(0)
  const [syn, setSyn] = useState<Syn>(() => undirslod(['strengir', 'skaer'] as const, 'strengir'))
  const ny = useNytt(), sig = useRef('')
  const skaer = syn === 'skaer'

  useEffect(() => {
    const L = G.current, m = matchMedia('(prefers-reduced-motion: reduce)'), f = () => { L.roleg = m.matches }
    f(); m.addEventListener('change', f)
    const id = setInterval(() => {
      const s = `${L.fasi}|${L.i}|${L.klippt.join()}|${L.ath}|${L.buid}|${L.umf}|${L.lokid.join()}`
      if (s !== sig.current) { sig.current = s; ra((n) => n + 1) }
    }, 90)
    return () => { clearInterval(id); m.removeEventListener('change', f) }
  }, [])

  useEffect(() => { G.current.hle = skaer }, [skaer])
  const hefja = useCallback(() => { setSyn('strengir'); byrja(G.current); ra((n) => n + 1) }, [])
  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if ((e.key === ' ' || e.key === 'Enter') && !(e.target instanceof HTMLElement && e.target.closest('button, a, input')) && G.current.fasi !== 'spil' && !skaer) {
        e.preventDefault(); hefja()
      }
    }
    addEventListener('keydown', f)
    return () => removeEventListener('keydown', f)
  }, [hefja, skaer])

  const L = G.current, fasi = L.fasi, kl = STRENGIR.filter((_, i) => L.klippt[i]), sidasta = kl[kl.length - 1]
  const horn = useMemo(() => {
    const k = fasi === 'spil' && !skaer ? ({ bolti: 'bolti', epli: 'epli', bolli: 'bolli', stjarna: 'stjarna' } as Record<string, string>)[verk(L).id] ?? 'allt' : 'allt'
    return HORN[k][ny ? 1 : 0]
  }, [fasi, L.i, ny, skaer])

  const velja = (i: number) => { fara(L, i); ra((n) => n + 1) }
  const blad = <>
    {rod}
    <ValTakkar merki="Sýn á úttaugakerfið" kostir={[['strengir', 'Strengjabrúðan'], ['skaer', 'Skærin']]} gildi={syn} velja={(s) => { setSyn(s); ra((n) => n + 1) }} />
    {skaer ? <>
      <h2>{sidasta ? sidasta.klippaFyrirsogn : 'Klippa á úttaugar'}</h2>
      {sidasta && <p className="latina">{sidasta.n} · {sidasta.la}</p>}
      <Mal>{sidasta
        ? <>{sidasta.klippaTexti} <H b={sidasta.b} /></>
        : <>Smelltu á taug neðst eða beint á líkamanum til að klippa hana. Þá hangir limurinn slakur sama hvað togað er. Smelltu aftur til að tengja hana á ný. <H b="Gu 82; Gr 633, 763" /></>}</Mal>
      {sidasta && <Mal className="smatt">Í líkamanum þarf taugin að vaxa aftur út í vöðvann: fullur máttur getur komið aftur á um þremur mánuðum, en eftir eitt til tvö ár bætist ekkert við. <H b="Gu 82" /></Mal>}
      <div className="takkar">
        {kl.length > 0 && <button type="button" onClick={() => { tengjaAllt(L); ra((n) => n + 1) }}>Tengja alla</button>}
        <button type="button" className="adal" onClick={() => setSyn('strengir')}>Aftur í strengina</button>
      </div>
    </>
    : fasi === 'byrjun' ? <>
      <h2>Skipanir út um úttaugakerfið</h2>
      <p className="latina">systema nervosum periphericum</p>
      <Mal>Hver hreyfitaugafruma nær samfellt frá framhorni mænunnar út í beinagrindarvöðva og losar asetýlkólín. Togaðu í streng til að draga vöðvann saman. Hann slaknar um leið og boðin hætta. <H b="Gr 34; Gu 83, 85" /></Mal>
      <div className="maelar">
        <div><span>Úttaugar í leik</span><b>7 taugar</b></div>
        <div><span>Boðefni í vöðva</span><b>Asetýlkólín</b></div>
      </div>
      <div className="takkar">
        <button type="button" className="adal" onClick={hefja}>Byrja</button>
        <button type="button" onClick={() => setSyn('skaer')}>Prófa skærin</button>
      </div>
      {!ny && <Mal className="smatt">Þú getur líka haldið tölunum 1 til 7 niðri eða smellt beint á taugarnar.</Mal>}
    </>
    : fasi === 'spil' ? <SpilSpjald L={L} ny={ny} tengja={() => { tengjaAllt(L); ra((n) => n + 1) }} velja={velja} afram={() => { naesta(L); ra((n) => n + 1) }} />
    : <>
      <h2>Þú hélst í alla þræði</h2>
      <Mal>Í hverri úttaug eru símar margra hreyfitaugafrumna. Hver þeirra losar asetýlkólín við vöðvaþræðina og sendir aðeins skipun um samdrátt — vöðvinn slaknar þegar boðin hætta. <H b="Gr 34; Gu 83, 85" /></Mal>
      <div className="takkar">
        <button type="button" className="adal" onClick={hefja}>Aftur</button>
        <button type="button" onClick={() => setSyn('skaer')}>Skærin</button>
      </div>
      <div className="takkar">
        <button type="button" onClick={() => stokkva('/stod-vodvar/taug')}>Taugarnar í vöðvunum</button>
        <button type="button" onClick={() => stokkva('/heilinn/hreyfing')}>Hreyfing í heilanum</button>
      </div>
      <Verkin L={L} velja={velja} />
      <ul className="ut-yfirlit">{STRENGIR.map((s) => <li key={s.id} style={{ '--c': s.litur } as CSSProperties}><b>{s.n}</b> {s.hreyfir.charAt(0).toLowerCase() + s.hreyfir.slice(1)}</li>)}</ul>
    </>}
  </>

  return <div className={skaer ? 'ut ut-skaer' : 'ut'}>
    <Leiksvid {...ramma} stadur="Úttaugakerfið" lykill={`utk-${syn}-${fasi}-${sidasta?.id ?? ''}`} blad={blad} nidri={<Takkar G={G} skaer={skaer} setSkaer={(f) => { setSyn(f ? 'skaer' : 'strengir'); ra((n) => n + 1) }} virkt />}>
      <Strigi horn={horn} hlidrun={0.12} ljomi={0.3} bakgrunnur="#100a18" min={6} max={40} simavidd={1.3} maela={false} lysing="Líkami með lituðum úttaugum frá mænunni út í vöðvana. Þegar togað er í streng dregst vöðvinn saman.">
        <Suspense fallback={null}><Utsvid G={G} /></Suspense>
      </Strigi>
    </Leiksvid>
  </div>
}
