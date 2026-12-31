import { Suspense, useState, type ReactNode } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Sledi, Takkar, type Rammi } from '../lifur/efni'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { HORN, Kort, RISTILL, SMA } from './Kort'
import { Simaspjald } from './Sima'

type Syn = 'notkun' | 'jafnvaegi' | 'hlutfoll'
type Hluti = 'grunn' | 'hreyfing' | 'melting'
const MELT = ['magi', ...SMA, 'lifur', 'bris']
const HLUTAR: Record<Hluti, { n: string; p: string; x: string; b: string; lif: string[]; hud: number }> = {
  grunn: { n: 'Grunnefnaskipti', p: 'um 60%', x: 'Heili, hjarta, nýru og lifur vinna allan sólarhringinn, líka í svefni. Vöðvarnir nota 20 til 30% af grunnorkunni jafnvel í hvíld. Þess vegna eru grunnefnaskiptin hærri hjá þeim sem hafa meiri vöðva.', b: 'Gu 863', lif: ['heili', 'hjarta', 'nyru', 'lifur'], hud: 0.9 },
  hreyfing: { n: 'Hreyfing', p: 'um 30%', x: 'Þessi hluti breytist mest milli fólks. Að ganga upp stiga kostar um 17 sinnum meiri orku en að liggja sofandi, og erfiðisvinna getur þrefaldað orkunotkun dagsins.', b: 'Gu 863, 864', lif: ['hjarta'], hud: 1.6 },
  melting: { n: 'Melting matarins', p: 'um 8%', x: 'Það kostar orku að melta, taka upp og vinna úr matnum. Eftir próteinríka máltíð getur efnaskiptahraðinn hækkað um 30% í 3 til 12 klukkustundir.', b: 'Gu 865', lif: MELT, hud: 0.9 },
}

/** Orkan: hvert hún fer, hvað gerist þegar inn og út stemmir ekki, og ráðlögð skipting. */
export default function Orkan({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>('notkun'), [hluti, setHluti] = useState<Hluti>('grunn'), [mun, setMun] = useState(0)
  const h = HLUTAR[hluti]
  const jafn = mun > 5 ? { h: 'Afgangurinn verður að fitu', x: 'Fyrir hverjar 9,3 kkal umfram notkun geymist um 1 g af fitu. Hún safnast mest undir húðina og í kviðarholið, en líka í lifrina.', b: 'Gu 850', lif: ['lifur'], hud: 1.6 }
    : mun < -5 ? { h: 'Líkaminn gengur á forðann', x: `Glýkógenið í lifur og vöðvum dugar aðeins í um hálfan dag. Síðan brennir líkaminn fitu og lifrin breytir hluta hennar í ketóna, sem heilinn getur notað. Þegar fitan er búin er gengið á próteinin.${mun < -30 ? ' Í langvarandi vannæringu hægja efnaskiptin á sér um 20 til 30%.' : ''}`, b: mun < -30 ? 'Gu 852, 864' : 'Gu 852', lif: ['lifur', 'heili'], hud: 0.9 }
      : { h: 'Inn og út stemmir', x: 'Þegar orkan úr matnum er jöfn orkunni sem líkaminn notar helst þyngdin og samsetning líkamans stöðug.', b: 'Gu 843', lif: ['lifur'], hud: 0.9 }
  const synir: Record<Syn, { blad: ReactNode; lif: string[]; hud: number }> = {
    notkun: { lif: h.lif, hud: h.hud, blad: <>
      <h2>{h.n}: {h.p} af orku dagsins</h2><Mal>{h.x} <H b={h.b} /></Mal>
      <Takkar merki="Hluti" kostir={Object.entries(HLUTAR).map(([k, x]) => [k, x.n] as [Hluti, string])} gildi={hluti} velja={setHluti} />
      <Mal className="smatt">Skiptingin á við fólk sem hreyfir sig lítið. Hreyfingin skiptist í æfingar (um 25%) og aðra hreyfingu yfir daginn (um 7%). <H b="Gu 863" /></Mal>
    </> },
    jafnvaegi: { lif: jafn.lif, hud: jafn.hud, blad: <>
      <h2>{jafn.h}</h2><Mal>{jafn.x} <H b={jafn.b} /></Mal>
      <Sledi n="Orka úr mat miðað við notkun" v={mun} set={setMun} min={-50} max={50} step={5} gildi={`${mun > 0 ? '+' : ''}${mun}%`} />
      <Mal className="smatt">Kyrrsetumaður sem er 70 kg notar um 2000 kkal á dag. <H b="Gu 863" /></Mal>
    </> },
    hlutfoll: { lif: [...SMA, ...RISTILL], hud: 0.9, blad: <>
      <h2>Ráðlögð skipting orkunnar</h2>
      <Mal>Kolvetni gefi 45 til 60% af orkunni, fita 25 til 40% og prótein 10 til 20%. Mettuð fita og viðbættur sykur séu hvort um sig undir 10%. <H r={['nnr23']} /></Mal>
      <Mal>Trefjar meltast ekki í smáþörmunum heldur fara í ristilinn. Ráðlagt er 25 til 35 g á dag. <H r={['nnr23']} /></Mal>
      <Mal className="smatt">Prótein: 0,83 g á hvert kíló líkamsþyngdar á dag fyrir fullorðna. Skiptingin byggir á rannsóknum á því hvaða mataræði fylgir minnst hætta á sjúkdómum til langs tíma. <H r={['nnr23']} /></Mal>
    </> },
  }
  const s = synir[syn]
  const synval = <Takkar merki="Sýn" kostir={[['notkun', 'Hvert orkan fer'], ['jafnvaegi', 'Inn og út'], ['hlutfoll', 'Ráðlögð skipting']]} gildi={syn} velja={setSyn} />
  return <Leiksvid {...ramma} lykill={`${syn}${hluti}${Math.sign(Math.round(mun / 6))}`} blad={<>{synval}{s.blad}</>} simablad={<Simaspjald><div className="aukaflokkar">{synval}</div>{s.blad}</Simaspjald>}>
    <Strigi horn={HORN} hlidrun={0.08} simavidd={1.5} ljomi={0.35} lysing="Líkaminn með þeim líffærum sem nota orkuna eða geyma hana"><Suspense fallback={null}>
      <Kort lyst={s.lif} hud={s.hud} />
    </Suspense></Strigi>
  </Leiksvid>
}
