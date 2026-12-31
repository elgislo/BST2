import { HOFUD, MUNN } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ, THVAG } from '../gogn'

const LYF = '#a080e0'

export const atropin: Lyfjagogn = {
  id: 'atropin', n: 'Atrópín', efni: 'Atrópín', serheiti: [], flokkur: 'verkir', lina: 'Eitrun og hægur hjartsláttur', litur: LYF,
  systur: [['Hómatrópín', 'Cýklópentólat', 'Trópíkamíð'], 'RD 184; GG 225'],
  ferd: [
    { id: 'aed', n: 'Æð eða vöðvi', h: 'Gefið með sprautu', x: 'Atrópín kemur úr jurtinni sem heitir belladonna. Við eitrun er það gefið í æð, eða í vöðva ef ekki næst í æð.', b: 'GG 224, 249; RD 184', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(' Lyfið berst að líffærum sem ósjálfráða taugakerfið stýrir.'),
    { id: 'nyru', n: 'Út aftur', h: 'Lifur og nýru deila verkinu', x: 'Magnið í blóðinu helmingast á um 4 tímum. Lifrin brýtur um helming niður og afgangurinn fer óbreyttur í þvagið.', b: 'GG 230', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Asetýlkólín kemst ekki að', x: 'Atrópín sest í sama vasa og asetýlkólín á múskarínviðtökum og stíflar hann. Það gerir ekkert sjálft, en asetýlkólín nær ekki að kveikja á viðtakanum. Þetta er keppni: ef nóg er af asetýlkólíni vinnur það. Atrópín hittir allar gerðir múskarínviðtaka eins.', b: 'GG 225; RD 184', r: ['atrbygg'], an: ['Asetýlkólín ræsir viðtakann', 'Sefkerfið losar asetýlkólín. Það hægir á hjartanu, þrengir sjáaldrið og eykur munnvatn, slím og hreyfingar í görnum.', 'GG 225, 228'], smatt: [['Raunveruleg bygging M1-viðtaka úr mönnum með atrópíni. Hjartað hefur M2-viðtaka, en atrópín sest eins á þá.', ['atrbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'atropin', teg: 'blokki', skali: 0.8, y: 0, himna: 1.5, litir: ['#8a9ad0', '#2e3a70', '#c8d0ec'], n: ['M1-viðtaki', [1.3, 0.8, 0.3], 60], inn: ['#ffe27a', 'Asetýlkólín'], ut: ['#ff9a6a', 'Boð'], lyf: ['Atrópín', -120], uti: 'Utan frumu', inni: 'Inni í frumu' },
  ahrif: [
    { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 80, lif: ['hjarta'], d: 8, m: 'Hraðari hjartsláttur', an: { h: 'Of hægur hjartsláttur', x: 'Þegar flökkutaugin hægir of mikið á hjartanu, til dæmis eftir hjartaáfall, getur blóðþrýstingur fallið.', b: 'GG 233' }, med: { h: 'Hjartað slær hraðar', x: 'Atrópín lokar M2-viðtökum í gangráð hjartans og flökkutaugin nær ekki að hægja á því.', b: 'GG 228, 233' } },
    { id: 'lungu', n: 'Lungu', p: [-0.95, 3.9, 0.4], hl: -80, lif: ['lungu'], m: 'Minna slím', an: { h: 'Eitrun af lífrænum fosfórsamböndum', x: 'Skordýraeitur og taugagas loka asetýlkólínesterasa. Asetýlkólín hleðst þá upp: berkjur herpast, slím flæðir og hjartað hægir á sér.', b: 'GG 248' }, med: { h: 'Fyrsta lyfið við eitruninni', x: 'Atrópín lokar múskarínviðtökunum svo slímið minnkar, berkjurnar opnast og hjartað hraðar á sér. Það lagar ekki vöðvalömunina, því þar eru aðrir viðtakar.', b: 'GG 248, 249' } },
    { id: 'auga', n: 'Auga', p: [0.2, 6.85, 0.75], hl: 80, lif: [], m: 'Sjáaldrið víkkar', med: { h: 'Víkkar sjáaldrið', x: 'Vöðvinn sem þrengir sjáaldrið og vöðvinn sem stillir augasteininn hætta að herpast. Augað sér þá illa nálægt.', b: 'GG 228' } },
  ],
  auka: [
    { id: 'munnur', n: 'Munnur', p: MUNN, tala: 'Algengt', h: 'Munnþurrkur', x: 'Munnvatnskirtlar eru viðkvæmastir fyrir lyfinu. Munnurinn þornar og getur orðið erfitt að kyngja og tala.', b: 'GG 229; RD 184' },
    { id: 'hiti', n: 'Húð', p: [0.5, 4.2, 0.6], tala: 'Stærri skammtar', h: 'Heit og þurr húð', x: 'Svitakirtlarnir hætta að svitna. Líkamshiti getur hækkað, sérstaklega hjá börnum.', b: 'GG 229, 230; RD 185' },
    { id: 'heili', n: 'Heili', p: HOFUD, tala: 'Eitrun', h: 'Óróleiki og ofskynjanir', x: 'Í eitrun verður fólk órólegt, ruglað og getur fengið ofskynjanir. Börn hafa eitrast af berjum jurtarinnar.', b: 'GG 230; RD 185' },
    { id: 'thvag', n: 'Þvagblaðra', p: [0, 0.35, 0.7], tala: 'Algengt', h: 'Erfitt að pissa', x: 'Blaðran herpist minna og þvag getur setið eftir.', b: 'GG 229; RD 184' },
  ],
  spurn: [
    { q: 'Hvað gerir atrópín á múskarínviðtakanum?', o: ['Stíflar hann svo asetýlkólín kemst ekki að', 'Ræsir hann', 'Brýtur niður asetýlkólín', 'Eyðir viðtakanum'], x: 'Það keppir við asetýlkólín um sama vasa.', b: 'GG 225' },
    { q: 'Hvers vegna hraðar hjartað á sér?', o: ['Flökkutaugin nær ekki að hægja á því', 'Lyfið örvar adrenalínviðtaka', 'Blóðþrýstingur lækkar', 'Hjartað fær meira kalsíum'], x: 'M2-viðtakar í gangráðnum eru lokaðir.', b: 'GG 228' },
    { q: 'Hvað lagar atrópín ekki í eitrun af lífrænum fosfórsamböndum?', o: ['Vöðvalömunina', 'Slímið í lungunum', 'Hægan hjartslátt', 'Herptar berkjur'], x: 'Vöðvarnir hafa nikótínviðtaka.', b: 'GG 248' },
  ],
}
