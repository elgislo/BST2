import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ, THVAG } from '../gogn'

const LYF = '#d0e8e0'

export const bikarbonat: Lyfjagogn = {
  id: 'bikarbonat', n: 'Natríumbíkarbónat', efni: 'Natríumbíkarbónat', flokkur: 'verkir', lina: 'Súrt blóð og sumar eitranir', litur: LYF,
  ferd: [
    { id: 'aed', n: 'Æð', h: 'Í æð', x: 'Natríumbíkarbónat er gefið í æð. Það verkar strax en aðeins í nokkrar mínútur.', b: 'Go 567', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(),
    { id: 'nyru', n: 'Nýrun', h: 'Þvagið verður basískt', x: 'Bíkarbónat fer út með þvagi og gerir það basískt.', b: 'Go 569', vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'blod', n: 'Blóðið', p: [0.6, 1.1, 0.9], hl: 90, lif: [], d: 8, m: 'Blóðið verður minna súrt', an: { h: 'Súrt blóð skaðar', x: 'Sum eitur, til dæmis metanól og frostlögur, gera blóðið hættulega súrt. Þá bregðast blóðþrýstingur og líffæri.', b: 'Go 571' }, med: { h: 'Bindur sýruna', x: 'Bíkarbónatið tekur við vetnisjónum og dregur úr sýrustiginu. Í rannsókn á 389 gjörgæslusjúklingum með mjög súrt blóð breytti það ekki heildarútkomu. Hjá þeim sem höfðu bráðan nýrnaskaða lifðu þó 54% í 28 daga en 37% án þess.', b: 'Go 567, 571', r: ['bicaricu'] } },
    { id: 'heili', n: 'Heilinn', p: [0.05, 7.4, 0.6], hl: 90, lif: ['heili'], m: 'Ver heilann í salisýlateitrun', an: { h: 'Salisýlat fer í heilann', x: 'Salisýlat er veik sýra. Óhlaðið fer það auðveldlega í heilann, og það er skaðinn þar sem drepur.', b: 'Go 569' }, med: { h: 'Lokað í blóðinu', x: 'Í basísku blóði og þvagi verður salisýlatið hlaðið og kemst síður gegnum himnur. Það helst þá í blóðinu og fer út með þvagi.', b: 'Go 569' } },
    { id: 'hjarta', n: 'Hjartað', p: HJ, hl: 90, lif: ['hjarta'], m: 'Leiðni í hjartanu lagast', an: { h: 'Natríumgöng lokast', x: 'Í eitrun af þríhringlaga þunglyndislyfjum lokast natríumgöng í hjartanu. QRS-bylgjan breikkar og hjartsláttartruflanir koma.', b: 'Go 567, 568' }, med: { h: 'Natríum og hærra pH', x: 'Meira natríum fer gegnum göngin sem eru opin, og hærra pH lætur minna af lyfinu sitja í göngunum.', b: 'Go 568' } },
  ],
  auka: [
    { id: 'salt', n: 'Of mikið natríum og vökvi', p: [0.35, 5.3, 0.6], alv: true, tala: 'Kemur fyrir', h: 'Bjúgur', x: 'Natríum getur hækkað of mikið og vökvi safnast. Fara þarf varlega við hjartabilun og nýrnabilun.', b: 'Go 571' },
    { id: 'kal', n: 'Lágt kalíum og kalk', p: HJ, alv: true, tala: 'Kemur fyrir', h: 'Steinefni færast til', x: 'Kalíum og kalk geta lækkað í blóðinu og blóðið orðið of basískt.', b: 'Go 571' },
    { id: 'hud', n: 'Skaði við stungustað', p: [0.6, 1.1, 0.9], tala: 'Sjaldgæft', h: 'Ef það lekur úr æðinni', x: 'Lausnin skaðar vefinn ef hún lekur út fyrir æðina.', b: 'Go 571' },
  ],
  spurn: [
    { q: 'Hvernig ver bíkarbónat heilann í salisýlateitrun?', o: ['Salisýlatið verður hlaðið og helst í blóðinu', 'Það bindur salisýlatið í görninni', 'Það brýtur salisýlatið niður', 'Það lokar heilanum'], x: 'Hlaðnar sameindir fara síður gegnum himnur.', b: 'Go 569' },
    { q: 'Við hvaða lyfjaeitrun lagar bíkarbónat hjartsláttinn?', o: ['Þríhringlaga þunglyndislyf', 'Parasetamól', 'Insúlín', 'Járn'], x: 'Þau loka natríumgöngum í hjartanu.', b: 'Go 567' },
  ],
}
