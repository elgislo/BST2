import { Suspense, useState } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Takkar, type Rammi } from '../lifur/efni'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { HORN, Kort, SMA } from './Kort'
import { Simaspjald } from './Sima'

type Flokkur = 'allt' | 'orka' | 'vitamin' | 'steinefni'
const FLOKKAR: Record<Exclude<Flokkur, 'allt'>, { n: string; h: string; x: string; b: string; r?: string[]; lif: string[] }> = {
  orka: { n: 'Orkuefnin', h: 'Orkuefnin gefa orku og byggingarefni', x: 'Kolvetni, fita og prótein eru brotin niður í smáþörmunum. Gramm af kolvetnum eða próteini gefur um 4 kkal en gramm af fitu um 9. Próteinin þarf líka sem byggingarefni, því líkaminn brýtur niður 20 til 30 g af eigin próteinum á hverjum degi.', b: 'Gu 789, 843, 844', lif: [...SMA, 'lifur'] },
  vitamin: { n: 'Vítamín', h: 'Vítamín: lítið magn sem ræður miklu', x: 'Líkaminn getur ekki búið til flest vítamín og þau verða því að koma úr matnum. Flest hjálpa ensímum að vinna. A, D, E og K leysast í fitu, eru tekin upp með henni og geymast í lifrinni. B-vítamínin og C-vítamín leysast í vatni og birgðirnar endast stutt.', b: 'Gu 852, 853; GG 878', lif: [...SMA, 'lifur'] },
  steinefni: { n: 'Steinefni', h: 'Steinefni: byggingarefni og boðberar', x: 'Kalk og fosfór byggja beinin, járn ber súrefni og joð fer í skjaldkirtilshormónin. Sum þarf aðeins í míkrógrömmum og þau heita snefilefni.', b: 'Gu 856', lif: [...SMA, 'beinmergur', 'skjaldkirtill'] },
}

/** Kynningin: hvað næring er, til hvers og hvar líkaminn tekur hana upp. */
export default function Naeringin({ ramma }: { ramma: Rammi }) {
  const [v, setV] = useState<Flokkur>('allt'), f = v === 'allt' ? null : FLOKKAR[v]
  const blad = <>
    <div className="aukaflokkar"><Takkar merki="Flokkar" kostir={[['allt', 'Allt'], ...Object.entries(FLOKKAR).map(([k, x]) => [k, x.n] as [Flokkur, string])]} gildi={v} velja={setV} /></div>
    {f ? <><h2>{f.h}</h2><Mal>{f.x} <H b={f.b} /></Mal></>
      : <><h2>Næringin heldur frumunum gangandi</h2>
        <Mal>Maturinn gefur orku og efnin sem frumurnar eru byggðar úr. Smáþarmarnir taka efnin upp í blóðið. Vanti eitt þeirra stöðvast ákveðin efnaskipti. <H b="Gu 789, 843, 852" /></Mal></>}
    <Mal className="smatt">{f ? 'Upplýstu líffærin taka efnin upp eða geyma þau.' : 'Veldu flokk til að sjá hvar líkaminn tekur hann upp.'}</Mal>
  </>
  return <Leiksvid {...ramma} lykill={v} blad={blad} simablad={<Simaspjald>{blad}</Simaspjald>}>
    <Strigi horn={HORN} hlidrun={0.08} simavidd={1.5} ljomi={0.35} lysing="Líkaminn með meltingarfærunum og líffærunum sem geyma næringarefnin"><Suspense fallback={null}>
      <Kort lyst={f ? f.lif : [...SMA, 'lifur']} nofn={!!f} />
    </Suspense></Strigi>
  </Leiksvid>
}
