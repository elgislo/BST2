import { Suspense, useRef, useState, type RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { Nofn } from '../svid/Nofn'
import { MJO, type P3 } from './form'
import { kim, NK, Thversnid, type Eitlar, type Lag } from './Thversnid'

const LOG: { id: Lag; n: string; l: string; x: string; b: string; p: P3; hl: number }[] = [
  { id: 'slim', n: 'Slímhúð', l: 'tunica mucosa', x: 'Hér eru engar totur, líkt og í ristlinum. Frumur í djúpum kirtlum búa til slím sem rennur út um opið.', b: '477, 478; Ro 600', p: [-0.55, 0.55, 0.68], hl: -90 },
  { id: 'eitill', n: 'Eitilvefur', l: 'noduli lymphoidei aggregati', x: 'Mikið er af honum í veggnum. Ljósu blettirnir eru kímstöðvar þar sem B-frumur fjölga sér. Þess vegna er botnlanginn talinn til ónæmiskerfisins.', b: 'Gr 321; Ja 22, 497', p: [1.25, 0.75, 0.5], hl: 100 },
  { id: 'vodvi', n: 'Vöðvalag', l: 'tunica muscularis', x: 'Innra lagið liggur í hring og það ytra eftir lengdinni. Vöðvaböndin þrjú á ristlinum liggja að festingu botnlangans.', b: '478; Gr 321', p: [-1.4, -1.5, 0.28], hl: -80 },
  { id: 'himna', n: 'Hála', l: 'tunica serosa', x: 'Þunn og slétt himna yst. Hún er hluti af lífhimnunni og gerir botnlanganum kleift að renna til í kviðnum.', b: '458, 478', p: [0.5, 2.33, 0.05], hl: 90 },
  { id: 'hengi', n: 'Hengið', l: 'mesoappendix', x: 'Lítil felling með fitu og æðum. Slagæðin og bláæðin sem þjóna botnlanganum liggja hér.', b: 'Gr 321', p: [2.7, -1.5, -0.1], hl: 60 },
]
const ALDUR: Record<'barn' | 'full' | 'gamal', { n: string; e: Eitlar }> = { barn: { n: 'Barn', e: { n: NK, k: 1 } }, full: { n: 'Fullorðið fólk', e: { n: 7, k: 0.75 } }, gamal: { n: 'Eldra fólk', e: { n: 3, k: 0.15 } } }
export function Elding({ e, til }: { e: RefObject<Eitlar>; til: Eitlar }) { useFrame((_, dt) => { const k = Math.min(1, dt * 2.4), q = e.current!; q.n += (til.n - q.n) * k; q.k += (til.k - q.k) * k }); return null }
export default function Veggurinn({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<'log' | 'aldur'>(() => undirslod(['log', 'aldur'] as const, 'log')), [valid, setValid] = useState<Lag>('eitill'), [ald, setAld] = useState<keyof typeof ALDUR>('barn'), e = useRef<Eitlar>({ n: NK, k: 1 }), v = LOG.find((q) => q.id === valid)!, til = syn === 'log' ? ALDUR.barn.e : ALDUR[ald].e
  return <Leiksvid {...ramma} lykill={`${syn}${valid}${ald}`} blad={<><Takkar merki="Sýn" kostir={[['log', 'Lögin'], ['aldur', 'Aldurinn']]} gildi={syn} velja={setSyn} />
    {syn === 'log' ? <>{valid === 'eitill' && <Mal className="smatt">Veggurinn líkist ristlinum en hér er miklu meiri eitilvefur. Það skýrir bæði hlutverkið og af hverju opið getur lokast þegar vefurinn bólgnar. <H b="Gr 321, 322; Ro 600" /></Mal>}<h2>{v.n}</h2><p className="latina">{v.l}</p><Mal>{v.x} <H b={v.b} /></Mal><Mal className="smatt">Botnlanginn er um 6 mm sver. Smelltu á lag til að skoða það. <H r={['kacprzyk19']} /></Mal></>
      : <><Takkar merki="Aldur" kostir={(Object.keys(ALDUR) as (keyof typeof ALDUR)[]).map((k) => [k, ALDUR[k].n] as [typeof k, string])} gildi={ald} velja={setAld} /><h2>{ald === 'barn' ? 'Mikill eitilvefur í æsku' : ald === 'full' ? 'Enn virkur hjá fullorðnum' : 'Eitilvefurinn rýrnar'}</h2><Mal>{ald === 'gamal' ? <>Hjá eldra fólki voru kímstöðvarnar oftar færri og bandvefur hafði stundum lokað endanum. <H r={['quien25']} /></> : ald === 'full' ? <>Vefurinn er enn til staðar og svarar bakteríunum í ristlinum. <H b="477" r={['kooij16']} /></> : <>Eitilvefurinn er mestur hjá ungu fólki. Botnlangabólga er líka algengust hjá börnum og unglingum. <H b="Ro 600, 601" r={['quien25']} /></>}</Mal><Mal className="smatt">Þetta er skýringarmynd. Rannsóknin um aldurinn er lítil, aðeins 20 botnlangar. <H r={['quien25']} /></Mal></>}</>}>
    <Strigi horn={{ fra: MJO ? [-1.4, 1.6, 16] : [-1.9, 1.8, 11.2], a: [MJO ? 0.3 : 0.75, MJO ? -1.4 : -0.1, -0.2] }} hlidrun={0.13} min={3} max={30} lysing="Botnlanginn skorinn þvert"><Suspense fallback={null}>
      <Elding e={e} til={til} /><Thversnid eitlar={e} valid={syn === 'log' ? valid : 'eitill'} onVelja={syn === 'log' ? setValid : undefined} />
      {syn === 'log' ? <Nofn listi={LOG.map((q) => ({ id: q.id, p: q.p, texti: q.n, hlid: q.hl, bent: q.id === valid }))} onSmell={(id) => setValid(id as Lag)} /> : <Nofn listi={[{ id: 'k', p: [kim(0)[0], kim(0)[1], 0.6], texti: 'Kímstöð', hlid: 120, bent: true }, { id: 'h', p: [0, 0, 0.5], texti: 'Holið', hlid: 0, bent: false }]} />}
    </Suspense></Strigi>
  </Leiksvid>
}
