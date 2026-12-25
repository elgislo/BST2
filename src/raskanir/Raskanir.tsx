import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { RFLOKKAR } from '../sjukdomar/gerd'
import { Skrarkafli, type Kaflagerd } from '../sjukdomar/Skrarkafli'
import { RASKANIR } from './skra'

const K: Kaflagerd = {
  slod: 'raskanir', titill: 'Raskanir', listi: RASKANIR, fyrstu: [], flokkar: RFLOKKAR, byrjun: 'thunglyndi', leikur: 'Hvaða röskun?', spurn: [],
  efst: <Mal className="skapinngangur">Röskun er greind út frá einkennum og áhrifum þeirra á lífið, ekki með blóðprufu eða mynd. Hvað gerist í heilanum er enn að miklu leyti óljóst. <H b="Me 120, 603, 641" /></Mal>,
  nedst: <>Þetta er fræðsla en ekki greining á eigin einkennum. ADHD og taugafjölbreytileiki eru í kaflanum <a href="#/heilkenni">Heilkenni</a> og sjúkdómar í heila eru í <a href="#/sjukdomar">Sjúkdómum</a>.</>,
}
export default function Raskanir({ heim }: { heim: () => void }) { return <Skrarkafli K={K} heim={heim} /> }
