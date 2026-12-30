import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Aed, MJO, ror, Takkar, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { stokkva } from '../svid/leid'
import { vefjaefni } from '../svid/vefur'

type Hamur = 'tvofaldur' | 'deyfing' | 'kladi' | 'utleiddur'

const HORN: Horn = {
  fra: MJO ? [1.2, 1.8, 14.5] : [2.0, 1.4, 11.4],
  a: MJO ? [0, -0.3, 0] : [0, 0.05, 0],
}

function SarsaukaSena({ hamur, nudd, heiliDeyf, stingT }: {
  hamur: Hamur
  nudd: boolean
  heiliDeyf: boolean
  stingT: number
}) {
  const pAd = useRef<THREE.Mesh>(null)
  const pC = useRef<THREE.Mesh>(null)
  const [tNuna, setTNuna] = useState(99)

  const efni = useMemo(() => ({
    hud: vefjaefni({ a: '#d49680', b: '#a86a58', tid: 2.0, hryf: 0.012, gljai: 0.14 }),
    maena: vefjaefni({ a: '#e6d8c8', b: '#b8a290', tid: 2.4, hryf: 0.015, gljai: 0.25, gegn: 0.72 }),
    stofn: vefjaefni({ a: '#d8b4d0', b: '#946a8c', tid: 2.2, hryf: 0.014, gljai: 0.25, gegn: 0.78 }),
    hjarta: vefjaefni({ a: '#d84a54', b: '#96222c', tid: 2.5, hryf: 0.015, gljai: 0.35 }),
    fruma: vefjaefni({ a: '#fff0d0', b: '#d4a85a', tid: 2.0, hryf: 0.01, gljai: 0.5 }),
    hemil: vefjaefni({ a: '#6ee0a8', b: '#2a8c5c', tid: 2.0, hryf: 0.01, gljai: 0.5 }),
  }), [])

  useEffect(() => () => { Object.values(efni).forEach((m) => m.dispose()) }, [efni])

  const brautir = useMemo(() => {
    const adPts: [number, number, number][] = [[-2.9, -0.7, 0.25], [-1.4, -0.5, 0.25], [-0.15, -0.15, 0.1]]
    const cPts: [number, number, number][] = [[-2.9, -1.25, 0.15], [-1.4, -1.15, 0.15], [-0.15, -0.45, 0.1]]
    const abPts: [number, number, number][] = [[-2.9, 0.1, 0.3], [-1.4, 0.15, 0.3], [-0.15, 0.15, 0.1]]
    const uppPts: [number, number, number][] = [[0.2, -0.25, 0.1], [1.1, 0.05, 0.05], [2.25, 1.05, 0]]
    const nidurPts: [number, number, number][] = [[2.0, 1.45, -0.1], [1.3, 0.72, -0.1], [0.25, 0.2, -0.05]]
    const innyfliPts: [number, number, number][] = [[-2.6, -2.05, 0.1], [-1.2, -1.6, 0.1], [-0.15, -0.45, 0.1]]
    return {
      adCurve: new THREE.CatmullRomCurve3(adPts.map((p) => new THREE.Vector3(...p))),
      cCurve: new THREE.CatmullRomCurve3(cPts.map((p) => new THREE.Vector3(...p))),
      ad: ror(adPts, 0.055, 36, 8),
      c: ror(cPts, 0.036, 36, 8),
      ab: ror(abPts, 0.075, 36, 8),
      upp: ror(uppPts, 0.06, 40, 8),
      nidur: ror(nidurPts, 0.05, 40, 8),
      innyfli: ror(innyfliPts, 0.045, 36, 8),
    }
  }, [])

  useFrame(() => {
    const dt = (performance.now() - stingT) / 1000
    if (hamur === 'tvofaldur') {
      // Aδ ferðast ~10x hraðar en C
      const uAd = Math.min(1, Math.max(0, dt / 0.55))
      const uC = Math.min(1, Math.max(0, dt / 2.6))
      if (pAd.current) {
        pAd.current.visible = dt >= 0 && uAd < 1
        if (pAd.current.visible) brautir.adCurve.getPointAt(uAd, pAd.current.position)
      }
      if (pC.current) {
        pC.current.visible = dt >= 0 && uC < 1
        if (pC.current.visible) brautir.cCurve.getPointAt(uC, pC.current.position)
      }
      const sec = dt < 4 ? Math.floor(dt * 4) : 99
      if (sec !== tNuna) setTNuna(sec)
    } else {
      if (pAd.current) pAd.current.visible = false
      if (pC.current) pC.current.visible = false
    }
  })

  const hemilStyrkur = (nudd ? 0.48 : 0) + (heiliDeyf ? 0.52 : 0)
  const uppPuls = hamur === 'deyfing' ? Math.max(0.12, 2.2 * (1 - hemilStyrkur * 0.88)) : hamur === 'kladi' ? (nudd ? 0.25 : 1.7) : 1.8

  return (
    <group position={[0.1, 0.15, 0]}>
      {/* Húðbútur vinstra megin */}
      <mesh position={[-3.05, -0.55, 0.2]} material={efni.hud} raycast={() => null}>
        <boxGeometry args={[0.75, 2.35, 1.5]} />
      </mesh>
      <Merki position={[-3.05, 0.82, 0.2]} hlid={-55} texti="Húð" flokkur="lina" />

      {/* Mænusneið (afturhorn) í miðjunni */}
      <mesh position={[0, -0.15, 0]} rotation={[0, 0, Math.PI / 2]} material={efni.maena} renderOrder={4} raycast={() => null}>
        <cylinderGeometry args={[0.92, 0.92, 0.55, 28]} />
      </mesh>
      <mesh position={[0.05, -0.3, 0.1]} material={efni.fruma} raycast={() => null}>
        <sphereGeometry args={[0.16, 18, 14]} />
      </mesh>
      <Merki position={[0, -1.22, 0]} hlid={60} texti="Afturhorn mænu" flokkur="lina" />

      {/* Heilastofn / PAG + raphe magnus efst hægra megin */}
      <mesh position={[2.25, 1.22, -0.05]} material={efni.stofn} renderOrder={4} raycast={() => null}>
        <sphereGeometry args={[0.72, 24, 18]} />
      </mesh>
      <Merki position={[1.85, 1.95, 0]} hlid={-85} texti={hamur === 'deyfing' ? 'Periaqueductal gray og raphe magnus' : 'Heilastofn og stúka'} flokkur="lina" />

      {/* Aδ hraður sársauki */}
      {(hamur === 'tvofaldur' || hamur === 'deyfing') && (
        <>
          <Aed geo={brautir.ad} litur="#ff9a50" dokk="#783e18" ljos="#ffe0b4" puls={hamur === 'tvofaldur' ? 1.8 : 1.5} hradi={2.4} />
          <Merki position={[-1.65, -0.35, 0.25]} hlid={-55} texti="Aδ-þráður (hvass, 6–30 m/s)" flokkur="lina" />
        </>
      )}

      {/* C hægur sársauki / kláði */}
      <Aed
        geo={brautir.c}
        litur={hamur === 'kladi' ? '#ff96d8' : '#ff4d5c'}
        dokk="#6e1a24"
        ljos="#ffccd2"
        puls={hamur === 'utleiddur' ? 0.35 : 1.7}
        hradi={0.75}
      />
      <Merki
        position={[-1.65, -1.35, 0.15]}
        hlid={-55}
        texti={hamur === 'kladi' ? 'C-þráður (kláði)' : 'C-þráður (seiðingur, 0,5–2 m/s)'}
        flokkur="lina"
      />

      {/* Aβ snertiþráður (nudd / klór) */}
      {(hamur === 'deyfing' || hamur === 'kladi') && (
        <>
          <Aed geo={brautir.ab} litur="#6ad2ff" dokk="#225878" ljos="#d4f4ff" puls={nudd ? 2.4 : 0.15} hradi={2.7} />
          <mesh position={[-0.08, 0.15, 0.1]} material={efni.hemil} raycast={() => null}>
            <sphereGeometry args={[0.14, 16, 12]} />
          </mesh>
          <Merki position={[-1.55, 0.42, 0.3]} hlid={-55} texti={hamur === 'kladi' ? 'Klór / hliðarhömlun' : 'Aβ snerting (nudd)'} flokkur="lina" />
        </>
      )}

      {/* Niðurleið verkjastillingarkerfis (enkefalín + serótónín) */}
      {hamur === 'deyfing' && (
        <>
          <Aed geo={brautir.nidur} litur="#74f0b0" dokk="#246e48" ljos="#d8ffec" puls={heiliDeyf ? 2.3 : 0.15} hradi={1.6} />
          <Merki position={[1.15, 1.55, -0.1]} hlid={-60} texti="Enkefalín og serótónín" flokkur="lina" />
        </>
      )}

      {/* Innýfli -> sama boðfruma í mænunni (útleiddur verkur) */}
      {hamur === 'utleiddur' && (
        <>
          <mesh position={[-2.75, -2.1, 0.1]} scale={[1.1, 1.2, 0.9]} material={efni.hjarta} raycast={() => null}>
            <sphereGeometry args={[0.42, 22, 18]} />
          </mesh>
          <Aed geo={brautir.innyfli} litur="#ff5a62" dokk="#781c24" ljos="#ffd0d4" puls={2.1} hradi={0.9} />
          <Merki position={[-2.75, -2.7, 0.1]} hlid={-60} texti="Innýfli (t.d. hjarta C3–T5)" flokkur="lina fremst" />
        </>
      )}

      {/* Upp í heila (anterolateral / spinothalamic) */}
      <Aed geo={brautir.upp} litur="#ffb868" dokk="#784a1c" ljos="#fff0c8" puls={uppPuls} hradi={1.35} />
      <Merki position={[1.45, 0.32, 0.05]} hlid={75} texti="Spinothalamic tract upp" flokkur="lina" />

      {/* Hlaupandi boðkúlur í tvöföldum sársauka */}
      <mesh ref={pAd} visible={false} raycast={() => null}>
        <sphereGeometry args={[0.15, 16, 14]} />
        <meshBasicMaterial color="#ffe490" />
      </mesh>
      <mesh ref={pC} visible={false} raycast={() => null}>
        <sphereGeometry args={[0.15, 16, 14]} />
        <meshBasicMaterial color="#ff4a5c" />
      </mesh>
    </group>
  )
}

export default function Sarsauki({ ramma }: { ramma: Rammi }) {
  const [hamur, setHamur] = useState<Hamur>('tvofaldur')
  const [nudd, setNudd] = useState(false)
  const [heiliDeyf, setHeiliDeyf] = useState(false)
  const [stingT, setStingT] = useState(() => performance.now())

  const titill = {
    tvofaldur: 'Tveir hraðar, tvöfaldur sársauki',
    deyfing: 'Nudd og innri verkjastilling',
    kladi: 'Kláði og hvers vegna klór virkar',
    utleiddur: 'Hvers vegna hjartaverkur finnst í handlegg',
  }[hamur]
  const efH2 = hamur === 'kladi' && nudd ? 'Hvað ef þú klórar?' : hamur === 'deyfing' && nudd !== heiliDeyf ? (nudd ? 'Hvað ef þú nuddar húðina?' : 'Hvað ef heilinn hemur verkinn?') : null

  const blad = (
    <>
      <Takkar
        merki="Efni"
        kostir={[
          ['tvofaldur', 'Tvöfaldur'],
          ['deyfing', 'Verkjastilling'],
          ['kladi', 'Kláði'],
          ['utleiddur', 'Útleiddur'],
        ]}
        gildi={hamur}
        velja={(h) => { setHamur(h); setNudd(false); setHeiliDeyf(false); if (h === 'tvofaldur') setStingT(performance.now()) }}
      />
      <h2>{efH2 ?? titill}</h2>
      {hamur === 'tvofaldur' && <Mal className="smatt">Sársauki er vörn. Hann fær þig til að hætta því sem skemmir vefinn. Sá sem hefur misst sársaukaskynið situr of lengi í sömu stellingu án þess að færa sig og fær sár. <H b="Gu 583" /></Mal>}
      <Mal>
        {hamur === 'tvofaldur' && (
          <>Allir sársaukanemar eru lausir taugaendar sem aðlagast nánast ekkert. Skyndilegur skaði sendir tvær bylgjur: hvassan sting eftir Aδ-þráðum (6–30 m/s, finnst á um 0,1 sekúndu, glútamat) og brennandi seiðing sekúndu síðar eftir ómyeluðum C-þráðum (0,5–2 m/s, glútamat og substance P). <H b="Gu 583–586" /></>
        )}
        {hamur === 'deyfing' && (
          <>Mænan hleypir ekki öllum verkjaboðum óbreyttum í gegn. Stórir Aβ-snertiþræðir við nudd hemja verkjaboðin staðbundið í afturhorninu. Að ofan sendir verkjastillingarkerfi heilans (periaqueductal gray og raphe magnus) boð með enkefalíni og serótóníni sem loka á verkinn við innganginn í mænuna. <H b="Gu 586–588" /></>
        )}
        {hamur === 'kladi' && (
          <>Yfirborðslög húðarinnar geyma sérstaklega næma lausa taugaenda fyrir kláða og fiðring sem senda eftir grönnum C-þráðum. Klór getur losað ertandi efni eða vakið vægan verk sem bælir kláðaboðin í mænunni með hliðarhömlun. <H b="Gu 572, 573" /></>
        )}
        {hamur === 'utleiddur' && (
          <>Verkjaþræðir úr innýflum enda oft á sömu boðfrumum í afturhorni mænunnar og verkjaþræðir úr húðinni á sama fóstursvæði. Þess vegna getur hjartaverkur (C3–T5) fundist í vinstri öxl og handlegg og bólga í botnlanga byrjað umhverfis naflann. <H b="Gu 588–590" /></>
        )}
      </Mal>

      {hamur === 'tvofaldur' && (
        <div className="takkar">
          <button type="button" className="adal" onClick={() => setStingT(performance.now())}>Sendu sársaukaboð</button>
          <button type="button" onClick={() => stokkva('/heili/mtk/tain')}>Reka tána í</button>
        </div>
      )}

      {hamur === 'deyfing' && (
        <>
          <div className="takkar">
            <button type="button" aria-pressed={nudd} onClick={() => setNudd(!nudd)}>{nudd ? 'Hætta að nudda' : 'Hvað ef þú nuddar húðina?'}</button>
            <button type="button" aria-pressed={heiliDeyf} onClick={() => setHeiliDeyf(!heiliDeyf)}>{heiliDeyf ? 'Slökkva á hömlun heilans' : 'Hvað ef heilinn hemur verkinn?'}</button>
          </div>
          <div className="maelar">
            <div>
              <span>Boð upp í heilann</span>
              <b>{nudd && heiliDeyf ? 'Mjög dauft' : nudd || heiliDeyf ? 'Dempast verulega' : 'Fullur styrkur'}</b>
            </div>
          </div>
        </>
      )}

      {hamur === 'kladi' && (
        <div className="takkar">
          <button type="button" aria-pressed={nudd} onClick={() => setNudd(!nudd)}>{nudd ? 'Hætta að klóra' : 'Hvað ef þú klórar?'}</button>
        </div>
      )}

      <Mal className="smatt">
        {hamur === 'tvofaldur' && <>Við vefjaskaða losna efni eins og bradýkínín, histamín og kalíumjónir sem vekja sársauka, og prostaglandín gera nemana enn næmari (hyperalgesia). <H b="Gu 583, 584, 590" /></>}
        {hamur === 'deyfing' && <>Morfín og önnur ópíóíðalyf virka á sömu viðtaka og innri endorfín og enkefalín heilans í þessu kerfi. <H b="Gu 587" /></>}
        {hamur === 'kladi' && <>Kláði á að beina athyglinni að vægu yfirborðsáreiti, eins og skordýri sem skríður á húðinni, og kveikja á klórviðbragðinu. <H b="Gu 573" /></>}
        {hamur === 'utleiddur' && <>Hægt er að skera í þarmavegg án mikils sársauka, en blóðþurrð, krampi eða mikil útþensla á stóru svæði vekur sterkan C-þráðaverk. <H b="Gu 588, 589" /></>}
      </Mal>
    </>
  )

  return (
    <Leiksvid {...ramma} stadur="Sársauki og kláði" lykill={`${hamur}${nudd}${heiliDeyf}`} blad={blad}>
      <Strigi horn={HORN} hlidrun={0.12} min={4} max={24} ljomi={0.32} lysing="Sársaukabrautir frá húð og innýflum inn í afturhorn mænunnar og upp í heilastofn">
        <SarsaukaSena hamur={hamur} nudd={nudd} heiliDeyf={heiliDeyf} stingT={stingT} />
      </Strigi>
    </Leiksvid>
  )
}
