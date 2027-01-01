import { Suspense, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { forsaekja } from '../heim/forsott'
import { hopurSidu } from './skipan'
import { SkynSena, TaugarSena } from './Taugakerfi'
import { Haus } from '../svid/Haus'
import { Hledsla } from '../svid/Hledsla'
import { Mal } from '../components/Mal'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { LAUST, useNytt, useSnerting } from '../svid/Simi'
import { Skuffa } from '../svid/Skuffa'
import '../svid/kaflaforsida.css'

const HORN_TAUGAR: Horn = { fra: [0, 0.4, 42], a: [0, -0.8, 0] }
const HORN_SKYN: Horn = { fra: [22, 2.2, 42], a: [0, 0.4, 0.4] }

/** Síðan sem var farin úr með listann opinn í síma, svo hann sé enn opinn þegar notandinn kemur til baka, líka eftir endurhleðslu. */
const OPIN = 'opinn-listi'
const lesaOpinn = () => { try { return sessionStorage.getItem(OPIN) } catch { return null } }
const munaOpinn = (s: string) => { try { sessionStorage.setItem(OPIN, s) } catch { /* geymsla lokuð */ } }

function HopSida({ slod, lysing, heim, horn, min, max, ljomi, sena }: {
  slod: 'taugarnar' | 'skynfaeri'
  lysing: string
  heim: () => void
  horn: Horn
  min: number
  max: number
  ljomi: number
  sena: (bent: string | undefined, opna: (s: string) => void) => ReactNode
}) {
  const [inn, setInn] = useState(false)
  const [bent, setBent] = useState<string | undefined>()
  const [opin, setOpin] = useState(() => lesaOpinn() === slod)
  const rot = useRef<HTMLDivElement>(null)
  const ny = useNytt()
  const gogn = hopurSidu(slod)
  const kaflar = gogn?.h.k ?? []
  const titill = gogn?.h.nafn ?? (slod === 'taugarnar' ? 'Taugarnar' : 'Skynfæri')

  useSnerting(rot, ny)
  useLayoutEffect(() => { if (ny) LAUST.nedst = 0 }, [ny])
  useEffect(() => {
    const id = setTimeout(() => setInn(true), 60)
    const f = (e: KeyboardEvent) => { if (e.key === 'Escape') heim() }
    addEventListener('keydown', f)
    return () => { clearTimeout(id); removeEventListener('keydown', f) }
  }, [heim])

  const opna = (s: string) => { munaOpinn(opin ? slod : ''); forsaekja(s); location.hash = `/${s}` }

  const listi = (
    <ol className="k-sidur t-kaflar">
      {kaflar.map((k) => (
        <li key={k.slod}>
          <button
            type="button"
            onPointerEnter={(e) => { forsaekja(k.slod); if (e.pointerType === 'mouse') setBent(k.slod) }}
            onPointerLeave={() => setBent(undefined)}
            onFocus={(e) => { if (e.currentTarget.matches(':focus-visible')) { forsaekja(k.slod); setBent(k.slod) } }}
            onBlur={() => setBent(undefined)}
            onClick={() => opna(k.slod)}
          >
            {k.nafn}
            <small>{k.x}</small>
          </button>
        </li>
      ))}
    </ol>
  )

  // Í síma er þetta eitt spjald eins og í köflunum. Áfram opnar fyrsta kaflann.
  if (ny) return (
    <Leiksvid titill={titill} heim={heim} hamir={[['yfirlit', titill]]} ham="yfirlit" onHam={() => {}} lykill={slod} blad={<>
      <h2>{titill}</h2><Mal>{lysing}</Mal>
      <div className="takkar kaflarod">{kaflar.map((k) => <button key={k.slod} type="button" onClick={() => opna(k.slod)}><b>{k.nafn}</b><small>{k.x}</small></button>)}</div>
      <div className="takkar"><button type="button" onClick={() => opna(kaflar[0].slod)}>Áfram</button></div></>}>
      <Strigi horn={horn} hlidrun={0.14} min={min} max={max} ljomi={ljomi} lysing={`Þrívíddarmynd: ${titill}. Smelltu á hluta til að opna kafla.`}><Suspense fallback={null}>{sena(bent, opna)}</Suspense></Strigi>
    </Leiksvid>
  )
  return (
    <div className={`leiksvid k-fram ${ny ? 's-ny' : ''}`} ref={rot}>
      <div className={`svidsmynd ${inn ? 'inn' : ''}`}>
        <Strigi horn={horn} hlidrun={0.14} min={min} max={max} ljomi={ljomi} bakgrunnur="#100a18" lysing={`Þrívíddarmynd: ${titill}. Smelltu á hluta til að opna kafla.`}>
          <Suspense fallback={null}>{sena(bent, opna)}</Suspense>
        </Strigi>
      </div>
      <Hledsla />
      <Haus titill={titill} bak={{ heiti: 'Heilinn', fara: heim }} hamir={[['yfirlit', titill]]} ham="yfirlit" onHam={() => {}} fram />
      {ny ? (
        <Skuffa
          heiti="Kaflar"
          haus={<b className="k-lysing">{lysing}</b>}
          lokud={116}
          takki={`Allir kaflar (${kaflar.length})`}
          adal={kaflar[0] ? <button type="button" className="k-byrja" onClick={() => opna(kaflar[0].slod)}>Byrja</button> : undefined}
          opin={opin}
          setOpin={setOpin}
        >
          <div className="k-rulla">{listi}</div>
        </Skuffa>
      ) : (
        <section className="blad k-blad">
          <p>{lysing}</p>
          <h2>Kaflar</h2>
          {listi}
        </section>
      )}
    </div>
  )
}

export function TaugarnarSida({ heim }: { heim: () => void }) {
  return (
    <HopSida
      slod="taugarnar"
      lysing="Taugar líkamans tengja heilann við vöðva, húð og líffæri. Veldu kafla til að skoða taugakerfið, taugafrumuna eða mænuna."
      heim={heim}
      horn={HORN_TAUGAR}
      min={10}
      max={85}
      ljomi={0.35}
      sena={(bent, opna) => <TaugarSena bent={bent} ljost={false} topp={96} nedst={44} opna={opna} />}
    />
  )
}

export function SkynfaeriSida({ heim }: { heim: () => void }) {
  return (
    <HopSida
      slod="skynfaeri"
      lysing="Skynfærin breyta ljósi, hljóði, snertingu, lykt og bragði í taugaboð sem heilinn túlkar."
      heim={heim}
      horn={HORN_SKYN}
      min={14}
      max={90}
      ljomi={0}
      sena={(bent, opna) => <SkynSena bent={bent} topp={96} nedst={44} opna={opna} />}
    />
  )
}
