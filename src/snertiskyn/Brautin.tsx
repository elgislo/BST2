import { Suspense, useMemo, useState } from 'react'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Aed, Hluti, MJO, ror, Takkar, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { HVITT, Sneid, stadir } from '../maena/Sneid'
import { useNet, type P3 } from '../sjukdomar/Senur'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { stokkva } from '../svid/leid'

type Syna = 'badar' | 'fin' | 'verk'
type Skemmd = 'engin' | 'halfur' | 'borkur'

const YL = -3.25
const YH = -1.55
const YK = 0.08
const YS = -2.4
const K = 0.78
const HS = 5
const LS = 23
const BK = 1.7
const h2 = (x: number, y: number, z: number): P3 => [x * BK, (y - 6.52) * BK + 0.95, (z + 0.1) * BK]
const s3 = (p: [number, number], y: number): P3 => [p[0] * K, y, -p[1] * K]

const HORN: Horn = {
  fra: MJO ? [4.5, 1.5, 16.2] : [5.2, 1.6, 13.4],
  a: [0, -0.7, 0],
}

/** Byggir tvær skynbrautir frá hægri fæti (-x) upp í vinstra heilahvel (+x). */
function brautirHægri() {
  const h = -1
  const a = stadir(LS, h)
  const g = stadir(LS, -h)
  const c = stadir(HS, h)
  const cg = stadir(HS, -h)
  const rx = 1.16 * K
  const inn: P3[] = [[h * (rx + 1.45), YL - 0.3, 0.35], [h * (rx + 0.92), YL - 0.06, 0.1], s3(a.rotA, YL)]
  const st = h2(-h * 0.13, 7.05, -0.1)
  const sk = h2(-h * 0.06, 7.68, -0.42)

  // Posterior column: upp sömu megin (-x), skiptir um frumu og víxlast í mænukylfu (YK), upp í vinstri stúku (+x) og vinstri skynbörk
  const finPts: P3[] = [
    ...inn,
    s3(a.innst, YL),
    s3(c.innst, YH),
    [h * 0.12, YK - 0.1, -0.34],
    [0, YK + 0.12, 0.02],
    [-h * 0.14, YK + 0.45, 0.16],
    h2(-h * 0.06, 6.75, -0.1),
    st,
    sk,
  ]

  // Anterolateral / spinothalamic: skiptir um frumu í afturhorni, víxlast STRAX í mænunni (YL), upp hinum megin (+x)
  const verkPts: P3[] = [
    ...inn,
    s3(a.afturhorn, YL),
    s3([0, -0.14], YL + 0.05),
    s3(g.verkja, YL + 0.14),
    s3(cg.verkja, YH),
    [-h * 0.42, YK, 0.08],
    h2(-h * 0.11, 6.75, -0.08),
    st,
    sk,
  ]

  return {
    fin: ror(finPts, 0.044, 140, 9),
    verk: ror(verkPts, 0.04, 140, 9),
    motFin: [[h * 0.12, YK - 0.1, -0.34] as P3, st],
    motVerk: [s3(a.afturhorn, YL), st],
  }
}

function Heilinn({ sk }: { sk: Skemmd }) {
  const g = useNet('heili')
  return (
    <group scale={BK} position={[0, -6.52 * BK + 0.95, 0.1 * BK]}>
      {(['ennisblad', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili'] as const).map((n) => (
        <Hluti key={n} geo={g[n]} gerd={{ a: '#d8a8a0', b: '#a06a6a', tid: 5, hryf: 0.02 }} birta={0.11} />
      ))}
      <Hluti geo={g.hreyfiborkur} gerd={{ a: '#f09a9a', b: '#a05056', tid: 5, hryf: 0.02 }} birta={0.2} />
      <Hluti geo={g.skynborkur} gerd={{ a: sk === 'borkur' ? '#ff6468' : '#7ec4ff', b: '#4070a8', tid: 5, hryf: 0.02 }} birta={0.42} />
      <Hluti geo={g.stuka} gerd={{ a: '#f0c8a0', b: '#b08a60', tid: 6, hryf: 0.02 }} birta={0.44} />
      {['midheili', 'bru'].map((n) => (
        <Hluti key={n} geo={g[n]} gerd={{ a: '#e6cdb0', b: '#a88a6a', tid: 6, hryf: 0.02 }} birta={0.26} />
      ))}
    </group>
  )
}

function Kylfan() {
  const g = useMemo(() => {
    const s = new THREE.Shape()
    const n = 90
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 2
      const x = Math.sin(a)
      const y = Math.cos(a)
      const p = 1 + 0.13 * Math.exp(-(((Math.abs(a - Math.PI) - 0.42) / 0.2) ** 2)) - 0.16 * Math.exp(-(((a - Math.PI) / 0.12) ** 2)) - 0.07 * Math.exp(-((Math.min(a, Math.PI * 2 - a) / 0.14) ** 2))
      if (i) s.lineTo(x * 0.62 * p, y * 0.47 * p)
      else s.moveTo(x * 0.62 * p, y * 0.47 * p)
    }
    const e = new THREE.ExtrudeGeometry(s, { depth: 0.36, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2 })
    e.translate(0, 0, -0.18)
    return e
  }, [])
  return <group position={[0, YK, 0]} rotation={[-Math.PI / 2, 0, 0]}><Hluti geo={g} gerd={HVITT} birta={0.42} /></group>
}

function BrautaSena({ syna, sk }: { syna: Syna; sk: Skemmd }) {
  const B = useMemo(brautirHægri, [])
  const finVirk = sk !== 'halfur'
  const finBorkur = sk !== 'borkur'
  const kula = useMemo(() => new THREE.SphereGeometry(0.085, 20, 16), [])

  return (
    <group>
      <Heilinn sk={sk} />
      <Kylfan />
      {([[YH, HS], [YL, LS]] as const).map(([y, i]) => (
        <group key={y} position={[0, y, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={K}>
          <Sneid i={i} d={0.3} birta={(q) => (q === 'gratt' ? 0.6 : 0.34)} />
        </group>
      ))}

      {/* Posterior column (fín snerting, titringur, stöðuskyn) */}
      {(syna === 'badar' || syna === 'fin') && (
        <>
          <Aed
            geo={B.fin}
            litur={finVirk ? '#5fb4ff' : '#585060'}
            dokk={finVirk ? '#1e4a7a' : '#2a2430'}
            ljos={finVirk ? '#cceaff' : '#585060'}
            puls={finVirk ? (finBorkur ? 2.1 : 0.8) : 0}
            hradi={1.9}
          />
          {B.motFin.map((m, i) => (
            <mesh key={i} position={m} geometry={kula} raycast={() => null}>
              <meshStandardMaterial color="#fff" emissive="#5fb4ff" emissiveIntensity={finVirk ? 0.9 : 0.15} />
            </mesh>
          ))}
        </>
      )}

      {/* Anterolateral / spinothalamic (sársauki, hiti, kuldi, gróf snerting) */}
      {(syna === 'badar' || syna === 'verk') && (
        <>
          <Aed
            geo={B.verk}
            litur="#ffb84a"
            dokk="#7a4c14"
            ljos="#fff0c0"
            puls={1.7}
            hradi={0.95}
          />
          {B.motVerk.map((m, i) => (
            <mesh key={i} position={m} geometry={kula} raycast={() => null}>
              <meshStandardMaterial color="#fff" emissive="#ffb84a" emissiveIntensity={0.85} />
            </mesh>
          ))}
        </>
      )}

      {/* Skurður á hægri helmingi mænu (Brown-Séquard) */}
      {sk === 'halfur' && (
        <mesh position={[0, YS, 0]} rotation={[-Math.PI / 2, 0, 0]} raycast={() => null}>
          <circleGeometry args={[1.15, 48, Math.PI / 2, Math.PI]} />
          <meshBasicMaterial color="#ff3244" transparent opacity={0.55} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
      )}

      <Merki position={[-2.25, YL - 0.3, 0.35]} hlid={-55} texti="Hægri fótur" flokkur="lina fremst" />
      {!MJO && (
        <>
          <Merki position={[-0.65, YK, 0]} hlid={-95} texti="Mænukylfa (víxlun fínnar snertingar)" flokkur="lina" />
          <Merki position={[0.25, h2(0.13, 7.05, -0.1)[1], -0.1]} hlid={120} texti="Stúka (ventrobasal complex)" flokkur="lina" />
          <Merki position={[h2(0.18, 7.62, -0.35)[0], h2(0.18, 7.62, -0.35)[1], -0.35]} hlid={100} texti="Vinstri skynbörkur" flokkur="lina" />
          {sk === 'halfur' && <Merki position={[-0.95, YS, 0.25]} hlid={-95} texti="Skemmd hægra megin" flokkur="lina fremst" />}
        </>
      )}
    </group>
  )
}

export default function Brautin({ ramma }: { ramma: Rammi }) {
  const [syna, setSyna] = useState<Syna>('badar')
  const [sk, setSk] = useState<Skemmd>('engin')

  const titill = {
    engin: 'Tvær þjóðbrautir upp í heilann',
    halfur: 'Hvað ef hægri helmingur mænunnar skemmist?',
    borkur: 'Hvað ef vinstri skynbörkurinn skemmist?',
  }[sk]

  const blad = (
    <>
      <Takkar merki="Braut" kostir={[['badar', 'Báðar'], ['fin', 'Posterior column'], ['verk', 'Anterolateral']]} gildi={syna} velja={setSyna} />
      <h2>{titill}</h2>
      <Mal>
        {sk === 'engin' && (
          <>
            Snertiboð úr líkamanum fara tvær ólíkar leiðir upp í heilann. <b>Posterior column</b> ber fína snertingu, tveggja punkta aðgreiningu, titring og stöðuskyn hratt (30–110 m/s) upp sömu megin og víxlast fyrst í mænukylfunni. <b>Anterolateral</b> (spinothalamic tract) ber sársauka, hita, kulda, kláða og grófa snertingu hægar (8–40 m/s) og víxlast strax í mænunni. Þess vegna sést á því sem tapast hvar skemmdin er. <H b="Gu 573, 574, 580, 581" />
          </>
        )}
        {sk === 'halfur' && (
          <>
            Þetta heitir Brown-Séquard-heilkenni. Fín snerting, titringur og stöðuskyn tapast <b>hægra megin</b> (því þau höfðu ekki víxlast enn), en sársauki og hitaskyn tapast <b>vinstra megin</b> fyrir neðan skaðann (því þau höfðu þegar farið yfir miðlínuna í mænunni). <H b="Gu 590" />
          </>
        )}
        {sk === 'borkur' && (
          <>
            Þá tapast nákvæm staðsetning snertingar, mat á áferð, þyngd og lögun hluta í hægri hendi og fæti (astereognosis). Sársauki og hitaskyn haldast hins vegar að miklu leyti, því stúkan og heilastofninn skynja þau þótt staðsetningin verði grófari. <H b="Gu 577, 581" />
          </>
        )}
      </Mal>

      <div className="takkar">{sk !== 'engin' && <button type="button" onClick={() => setSk('engin')}>Laga brautina</button>}
        {([['halfur', 'Hvað ef hálf mænan skemmist?'], ['borkur', 'Hvað ef skynbörkurinn skemmist?']] as [Skemmd, string][]).filter(([k]) => k !== sk).map(([k, n]) => <button key={k} type="button" onClick={() => setSk(k)}>{n}</button>)}
        
      </div>

      <div className="maelar">
        <div><span>Fín snerting (hægri fótur)</span><b className={sk === 'engin' ? 'opin' : 'rangt'}>{sk === 'engin' ? 'Eðlileg' : 'Töpuð'}</b></div>
        <div><span>Sársauki og hiti (hægri fótur)</span><b className="opin">{sk === 'borkur' ? 'Helst (gróf staðsetning)' : 'Eðlileg'}</b></div>
        <div><span>Sársauki og hiti (vinstri fótur)</span><b className={sk === 'halfur' ? 'rangt' : 'opin'}>{sk === 'halfur' ? 'Töpuð' : 'Eðlileg'}</b></div>
      </div>

      <div className="takkar">
        <button type="button" onClick={() => stokkva('/heilinn/skynjun')}>Líkamskortið í berkinum</button>
        <button type="button" onClick={() => stokkva('/maena/brautir')}>Fleiri mænubrautir</button>
      </div>

      {sk === 'engin' && syna === 'fin' && <Mal className="smatt">
        Á fingurgómum finnur fólk tvo odda í 1 til 2 millimetra fjarlægð í tveggja punkta prófi en á bakinu þurfa þeir að vera 30 til 70 millimetra í sundur. Hliðarhömlun í mænukylfu, stúku og berki skerpir mörkin. <H b="Gu 578" />
      </Mal>}
    </>
  )

  return (
    <Leiksvid {...ramma} stadur="Leiðin í heilann" lykill={`${syna}${sk}`} blad={blad}>
      <Strigi horn={HORN} hlidrun={0.12} min={3} max={24} ljomi={0.3} lysing="Tvær skynbrautir frá mænu upp í stúku og skynbörk heilans">
        <Suspense fallback={null}>
          <BrautaSena syna={syna} sk={sk} />
        </Suspense>
      </Strigi>
    </Leiksvid>
  )
}
