import { Suspense, useState } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { MJO } from './Eyra'
import { BLADKA, HLUTAR } from './hlutar'
import { HORN, Nafnasyn, Opid, type Syn } from './Likon'

/** Kynningin: hvað eyrað er, til hvers og hvar. Smellur á hluta segir hvað hann gerir. */
export default function Liffaerid({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['utan', 'opid', 'innra'] as const, 'opid')), [v, setV] = useState('allt')
  const L = syn === 'utan' ? BLADKA : syn === 'innra' ? HLUTAR.filter((x) => !['blodka', 'hlust', 'kokhlust', 'taug7'].includes(x.id)) : HLUTAR, h = L.find((x) => x.id === v), heild = syn === 'utan' ? 'Öll blaðkan' : syn === 'opid' ? 'Allt eyrað' : 'Mið- og innra eyrað', smella = (id: string) => setV(id === v ? 'allt' : id)
  const blad = <><Takkar merki="Sýn" kostir={[['utan', 'Utan frá'], ['opid', 'Opnað'], ['innra', 'Mið- og innra eyrað']]} gildi={syn} velja={(s) => { setSyn(s); setV('allt') }} />
    {h ? <><h2>{h.n}</h2>{h.l && <p className="latina">{h.l}</p>}<Mal>{h.x} <H b={h.b} /></Mal></>
      : syn === 'opid' ? <><h2>Eyrað heyrir og heldur jafnvæginu</h2>
        <Mal>Ytra eyrað safnar hljóðinu, miðeyrað magnar það og innra eyrað breytir því í taugaboð til heilans. Innra eyrað skynjar líka stöðu og hreyfingu höfuðsins. <H b="Gr 953; Gu 633, 674" /></Mal>
        <Mal>Aðeins ytra eyrað sést á höfðinu. Mið- og innra eyrað liggja inni í gagnaugabeininu. <H b="Gr 953" /></Mal></>
        : syn === 'utan' ? <><h2>Blaðkan safnar hljóðinu</h2>
          <Mal>Fellingarnar breyta hljóðinu eftir því hvaðan það kemur. Þannig heyrir þú hvort það er fyrir ofan, neðan, framan eða aftan þig. <H b="Gr 954; Gu 641" /></Mal></>
          : <><h2>Beinin þrjú ýta á vökvann</h2>
            <Mal>Vökvi er miklu tregari en loft. Hljóðhimnan og heyrnarbeinin auka því þrýstinginn um 22-falt áður en hljóðið nær vökvanum í kuðungnum. Án þeirra yrði venjuleg rödd varla heyranleg. <H b="Gu 633, 634" /></Mal>
            <Mal>Forgarðurinn og bogagöngin heyra ekkert. Þau skynja halla, hröðun og snúning. <H b="Gu 674, 675" /></Mal></>}
    {MJO ? <Takkar merki="Hlutar" kostir={[['allt', heild], ...L.map((x) => [x.id, x.n] as [string, string])]} gildi={v} velja={setV} />
      : h && <div className="takkar"><button type="button" onClick={() => setV('allt')}>{heild}</button></div>}
    {!h && <Mal className="smatt">Smelltu á hluta til að sjá hvað hann gerir. {syn === 'utan' ? <>Þetta er eitt samhangandi brjósk klætt húð. <H b="Gr 954" /></> : 'Þetta er hægra eyrað, skorið opið og séð framan frá.'}</Mal>}
  </>
  return <Leiksvid {...ramma} lykill={`${syn}${v}`} blad={blad}>
    <Strigi horn={HORN[syn]} hlidrun={0.12} min={1.5} max={50} ljomi={0.2} lysing="Hægra eyrað skorið opið"><Suspense fallback={null}>
      <Opid syn={syn} valid={v} onVelja={smella} />
      <Nafnasyn syn={syn} valid={v} onSmell={smella} />
    </Suspense></Strigi>
  </Leiksvid>
}
