import { RFLOKKAR } from '../sjukdomar/gerd'
import { Skrarkafli, type Kaflagerd } from '../sjukdomar/Skrarkafli'
import { Kerfasida } from './Kerfi'
import { Samanburdur } from './Samanburdur'
import { RASKANIR } from './skra'
import { Tilfelli } from './Tilfelli'
import { KYNNING, RodListans } from './Yfirlit'

const K: Kaflagerd = {
  kynning: KYNNING, rodListans: <RodListans />, slod: 'raskanir', titill: 'Raskanir', listi: RASKANIR, fyrstu: [], flokkar: RFLOKKAR, skra: 'Raskanirnar', leikur: 'Hvaða röskun?', spurn: [],
  aukasidur: [{ id: 'samanburdur', n: 'Bera saman', Sida: Samanburdur }, { id: 'kerfi', n: 'Eitt kerfi, margar raskanir', Sida: Kerfasida }, { id: 'tilfelli', n: 'Tilfelli', Sida: Tilfelli }],
  nedst: <>Þetta er fræðsla en ekki greining á eigin einkennum. ADHD og taugafjölbreytileiki eru í kaflanum <a href="#/heilkenni">Heilkenni</a> og sjúkdómar í heila eru í <a href="#/sjukdomar">Sjúkdómum</a>.</>,
}
export default function Raskanir({ heim }: { heim: () => void }) { return <Skrarkafli K={K} heim={heim} /> }
