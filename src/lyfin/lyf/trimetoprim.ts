import { MAGI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA, THVAG } from '../gogn'

const LYF = '#ffb35a'

export const trimetoprim: Lyfjagogn = {
  id: 'trimetoprim', n: 'Trímetóprím og súlfametoxasól', efni: 'Trímetóprím og súlfametoxasól', serheiti: ['Bactrim'], flokkur: 'syking', lina: 'Þvagfærasýkingar', litur: LYF,
  ferd: [
    { ...munnur('Tvö lyf í einni töflu', 'Bæði lyfin hamla sömu efnaleið í bakteríum, hvort á sínu skrefi. Saman verka þau mun betur en hvort fyrir sig.'), b: '462; GG 1468; RD 662' },
    { id: 'tharmar', n: 'Þarmar', h: 'Bæði fara vel inn', x: 'Trímetóprím frásogast vel og kemst fyrr í blóðið en súlfametoxasól.', b: 'RD 663; GG 1469', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { ...hjarta(' Trímetóprím dreifist víða, líka í lungun og í heila- og mænuvökva.'), b: '367; RD 663; GG 1469' },
    { id: 'nyru', n: 'Út með þvagi', h: 'Mikið safnast í þvaginu', x: 'Á sólarhring fara um 60% af trímetóprími og 25 til 50% af súlfametoxasóli út með þvagi. Því er mikið af lyfjunum einmitt þar sem þvagfærasýkingin er. Magnið í blóði helmingast á 10 til 11 tímum.', b: 'GG 1469', vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ensímið', g: 'mark', h: 'Bakterían fær ekki virkt fólat', x: 'Trímetóprím líkist hluta af fólati. Ensímið DHFR í bakteríunni grípur það í misgripum og hættir að búa til virkt fólat. Án þess getur bakterían ekki smíðað DNA og hættir að skipta sér. Súlfametoxasól lokar skrefinu á undan, svo leiðin er lokuð á tveimur stöðum.', b: 'RD 662; GG 1468', r: ['tmpbygg'], an: ['Bakterían býr til eigið fólat', 'Bakteríur smíða fólat sjálfar. Við fáum fólat úr fæðunni og búum það ekki til. Þess vegna snertir súlfametoxasól ekki frumur okkar.', 'GG 1468'], smatt: [['Raunveruleg bygging DHFR úr E. coli með trímetóprími, skorin í tvennt. Rauða sameindin er NADPH, sem ensímið notar við verkið. DHFR í mönnum þarf um 100.000 sinnum meira af lyfinu til að hamlast.', ['tmpbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'trimetoprim', teg: 'ensim', skali: 1, y: 0.1, litir: ['#7fae6a', '#34582c', '#c8e0b0'], n: ['DHFR', [0.75, 1.35, 0.4], 60], inn: ['#8fd0ff', 'Fólat'], ut: ['#6fe0a0', 'Virkt fólat'], lyf: ['Trímetóprím', -110], fra: [-3.1, 0.5, 0.9], til: [3.1, -1.3, 0.9] },
  ahrif: [
    { id: 'thvag', n: 'Þvagfæri', p: [0.55, 2.35, 0.1], hl: 70, lif: ['nyru', 'thvagbladra'], d: 8, m: 'Bakteríur hætta að fjölga sér', an: { h: 'Bakteríur berast upp', x: 'Þarmabakteríur í kringum þvagrásaropið komast upp í blöðruna og valda sýkingu.', b: 'GG 1469' }, med: { h: 'Betra saman en hvort fyrir sig', x: 'Gegn þarmabakteríum virkar blandan betur en hvort lyfið eitt. Hún nýtist sérstaklega við þrálátum og endurteknum sýkingum. Ónæmi bakteríanna fer þó vaxandi.', b: 'GG 1469' } },
    { id: 'lungu', n: 'Lungu', p: [-0.95, 3.9, 0.4], hl: -80, lif: ['lungu'], m: 'Sveppurinn hættir að vaxa', med: { h: 'Lungnabólga hjá fólki með veikt ónæmiskerfi', x: 'Blandan er líka notuð gegn Pneumocystis jirovecii, sveppi sem veldur lungnabólgu þegar ónæmiskerfið er veikt, til dæmis í alnæmi.', b: 'RD 669; GG 1435' } },
  ],
  auka: [
    { id: 'hud', n: 'Húðin', p: [0.5, 4.2, 0.6], tala: 'Algengast', h: 'Útbrot', x: 'Um þrjár af hverjum fjórum aukaverkunum eru í húðinni. Sjaldan koma alvarleg útbrot eins og Stevens-Johnson-heilkenni, oftast hjá eldra fólki.', b: 'GG 1469' },
    { id: 'magi', n: 'Maginn', p: MAGI, tala: 'Algengt', h: 'Ógleði og uppköst', x: 'Þetta eru algengustu einkennin frá meltingarvegi. Niðurgangur er sjaldgæfur.', b: 'GG 1469' },
    { id: 'blod', n: 'Blóðið', p: [-0.3, 3.4, 0.6], tala: 'Sjaldan', h: 'Of fáar blóðfrumur', x: 'Ef fólk skortir fólat fyrir getur lyfið líka hamlað frumum okkar. Þá getur fækkað rauðum og hvítum blóðkornum og blóðflögum.', b: 'GG 1469; RD 663' },
  ],
  spurn: [
    { q: 'Hvers vegna virka lyfin tvö betur saman?', o: ['Þau loka tveimur skrefum á sömu leið', 'Annað eykur frásog hins', 'Annað hægir á niðurbroti hins', 'Þau verka á tvær ólíkar bakteríur'], x: 'Bakterían kemst ekki fram hjá báðum lokunum.', b: 'GG 1468' },
    { q: 'Hvers vegna snertir súlfametoxasól ekki frumur okkar?', o: ['Við fáum fólat úr fæðunni og búum það ekki til', 'Frumur okkar hafa engan kjarna', 'Lyfið kemst ekki inn í blóðið', 'Frumur okkar brjóta það niður'], x: 'Lyfið lokar skrefi sem frumur okkar nota ekki.', b: 'GG 1468' },
    { q: 'Hvers vegna nær lyfið vel til sýkingar í blöðrunni?', o: ['Mikið af því fer út með þvagi', 'Það safnast í lifrinni', 'Það fer aldrei úr blóðinu', 'Það brotnar niður í þörmum'], x: 'Þvagið ber lyfið þangað sem bakteríurnar eru.', b: 'GG 1469' },
  ],
}
