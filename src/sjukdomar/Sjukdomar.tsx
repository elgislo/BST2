import { FLOKKAR } from './gerd'
import { FYRSTU, SJUKDOMAR } from './skra'
import { Skrarkafli, type Kaflagerd } from './Skrarkafli'
import { SPURN } from './spurn'

const K: Kaflagerd = {
  slod: 'sjukdomar', titill: 'Sjúkdómar', listi: SJUKDOMAR, fyrstu: FYRSTU, flokkar: FLOKKAR, byrjun: 'sykursyki2', leikur: 'Hvað er að?', spurn: SPURN,
  nedst: <>Lýst er hvað gerist í líkamanum. Þetta er fræðsla en ekki greining á eigin einkennum. Kvíði, þunglyndi og fleira er í kaflanum <a href="#/raskanir">Raskanir</a>. ADHD og taugafjölbreytileiki eru í <a href="#/heilkenni">Heilkennum</a>.</>,
}
export default function Sjukdomar({ heim }: { heim: () => void }) { return <Skrarkafli K={K} heim={heim} /> }
