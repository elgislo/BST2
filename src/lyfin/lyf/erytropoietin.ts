import type { Lyfjagogn } from '../gerd'
import { HOFUD } from '../aukaverkanir'
import { hjarta, HJ } from '../gogn'

const LYF = '#ff7a7a'

export const erytropoietin: Lyfjagogn = {
  id: 'erytropoietin', n: 'Erýtrópóíetín', efni: 'Epóetín alfa', serheiti: ['Eprex'], flokkur: 'hjarta', lina: 'Blóðleysi í nýrnabilun', litur: LYF,
  systur: [['Epóetín beta', 'Epóetín þeta', 'Darbepóetín', 'Metoxýpólýetýlenglýkól-epóetín beta'], 'RD 340'],
  ferd: [
    { id: 'hud', n: 'Húð', h: 'Sprautað undir húð eða í æð', x: 'Lyfið er sama hormón og nýrun búa til, framleitt í frumum á rannsóknarstofu. Sykrurnar á því eru örlítið öðruvísi, en það virkar eins.', b: 'GG 1071', vegur: 'kvidur', fra: 'virkt', til: 'virkt', lif: [] },
    { ...hjarta(' Magnið í blóði helmingast á 4 til 8 tímum eftir gjöf í æð, en áhrifin á beinmerginn endast mun lengur.'), b: '367; GG 1071' },
    { id: 'vefir', n: 'Beinmergur', h: 'Fleiri rauð blóðkorn verða til', x: 'Í beinmergnum sest hormónið á forverafrumur rauðra blóðkorna. Þær fjölga sér og þroskast hraðar.', b: 'GG 1068, 1069; Gu 416', vegur: 'vefir', fra: 'virkt', til: 'ovirkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Hormónið tengir tvo viðtaka saman', x: 'Ein sameind af erýtrópóíetíni grípur tvo viðtaka í einu og dregur þá saman. Þá fer boð inn í frumuna um að skipta sér og verða að rauðu blóðkorni.', b: 'GG 1069', r: ['epobygg'], an: ['Nýrun nema súrefnisskort', 'Um 90% af hormóninu verða til í nýrunum. Þegar súrefni í vefjum minnkar búa nýrun til meira. Í nýrnabilun vantar hormónið og blóðleysi kemur.', 'Gu 416; GG 1071'], smatt: [['Raunveruleg bygging erýtrópóíetíns úr mönnum á utanfrumuhluta tveggja viðtaka. Himnan sjálf er ekki í byggingunni.', ['epobygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'erytropoietin', teg: 'kyrr', mot: LYF, skali: 0.5, y: -0.2, litir: ['#9ab8e0', '#33507a', '#d4e2f6'], n: ['EPO-viðtakar', [1.6, -0.9, 0.4], 60], inn: ['#ff7a7a', 'Erýtrópóíetín'], lyf: ['Erýtrópóíetín', -120] },
  ahrif: [
    { id: 'blod', n: 'Blóðið', p: HJ, hl: -90, lif: ['hjarta'], d: 8, m: 'Meira af rauðum blóðkornum', an: { h: 'Blóðleysi í nýrnabilun', x: 'Skemmd nýru búa til of lítið hormón. Beinmergurinn myndar þá of fá rauð blóðkorn.', b: 'GG 1071; Gu 416' }, med: { h: 'Tekur vikur', x: 'Blóðgildin breytast hægt, á 2 til 6 vikum, því rauð blóðkorn myndast og endurnýjast hægt. Lyfið er líka notað við blóðleysi vegna krabbameinslyfja. Nær allir þurfa líka járn, því nýju blóðkornin nota það.', b: 'GG 1071' } },
  ],
  auka: [
    { id: 'thrystingur', n: 'Blóðþrýstingur', p: HJ, tala: '20 til 30%', h: 'Hærri blóðþrýstingur', x: 'Algengasta aukaverkunin, mest þegar blóðgildin hækka hratt.', b: 'GG 1072' },
    { id: 'blodtappi', n: 'Æðarnar', p: [0.55, -2.6, 0.5], tala: 'Aukin áhætta', h: 'Blóðtappar', x: 'Áhætta á blóðtappa í bláæðum eykst. Hún er meiri þegar blóðgildi eru höfð há eða hækka hratt.', b: 'GG 1071' },
    { id: 'krampar', n: 'Heilinn', p: HOFUD, tala: 'Sjaldgæft', h: 'Krampar', x: 'Hjá fólki með nýrnabilun hafa komið krampar vegna hás blóðþrýstings, helst fyrstu 90 dagana.', b: 'GG 1072' },
  ],
  spurn: [
    { q: 'Hvers vegna fá margir með nýrnabilun blóðleysi?', o: ['Nýrun búa til of lítið erýtrópóíetín', 'Nýrun sía rauð blóðkorn út', 'Beinmergurinn hættir alveg að virka', 'Of mikið járn safnast'], x: 'Um 90% af hormóninu verða til í nýrunum.', b: 'Gu 416' },
    { q: 'Hvers vegna tekur nokkrar vikur að sjá áhrifin?', o: ['Rauð blóðkorn myndast hægt', 'Lyfið frásogast hægt', 'Lifrin geymir það fyrst', 'Viðtakarnir verða fyrst til'], x: 'Breyting á blóðgildum kemur fram 2 til 6 vikum síðar.', b: 'GG 1071' },
    { q: 'Hvað gerir ein sameind af hormóninu við viðtakana?', o: ['Dregur tvo saman', 'Brýtur þá niður', 'Lokar þeim', 'Flytur þá inn í kjarnann'], x: 'Þannig fer boðið af stað.', b: 'GG 1069', r: ['epobygg'] },
  ],
}
