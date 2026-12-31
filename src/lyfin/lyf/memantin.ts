import { HOFUD, KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA, THVAG } from '../gogn'

const KALK = '#7fd4ff', LYF = '#ffb35a'

export const memantin: Lyfjagogn = {
  id: 'memantin', n: 'Memantín', efni: 'Memantín', serheiti: ['Ebixa', 'Namenda'], flokkur: 'heili', lina: 'Alzheimer', litur: LYF,
  ferd: [
    { ...munnur('Tafla eða dropar', 'Memantín var fyrst lýst fyrir um 40 árum. Það er annað tveggja lyfjaflokka sem eru samþykktir við Alzheimer.'), b: 'RD 516, 521' },
    { id: 'tharmar', n: 'Þarmar', h: 'Nær allt nýtist', x: 'Nær allt lyfið í töflunni kemst inn í blóðið.', b: 'GG 1950', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    hjarta(' Innan við helmingur er bundinn próteinum í blóðinu.'),
    { id: 'heili', n: 'Heili', h: 'Fer í gegnum blóð-heilaþröskuldinn', x: 'Lyfið leysist í fitu og kemst því inn í heilann.', b: 'RD 492', vegur: 'heili', merki: 'Heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'nyru', n: 'Út aftur', h: 'Nýrun skila því', x: 'Um helmingur fer óbreyttur út með þvagi. Magnið helmingast á um 64 tímum. Ef nýrun starfa illa safnast lyfið upp.', b: 'GG 622, 1950', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Gangurinn', g: 'mark', h: 'Lyfið situr í ganginum', x: 'Memantín sest í gang NMDA-viðtakans, á sama stað og magnesíum situr í hvíld. Það dregur úr of mikilli virkni viðtakans en lætur eðlileg boð að mestu í friði.', b: 'GG 622; RD 488, 492', r: ['membygg'], an: ['Glútamat opnar NMDA-viðtakann', 'Viðtakinn er göng fyrir kalsíum og natríum. Í hvíld stíflar magnesíum ganginn. Þegar fruman fær sterkt boð ýtist magnesíum út og kalsíum streymir inn.', 'RD 489, 491'], smatt: [['Raunveruleg bygging NMDA-viðtaka úr mönnum með memantíni, skorin í tvennt. Aðeins hlutinn í himnunni er sýndur.', ['membygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'memantin', teg: 'gong', skali: 0.95, y: 0, himna: 2.4, leki: 0.35, litir: ['#c08a5a', '#5f3a1e', '#e8cba8'], n: ['NMDA-viðtaki', [2.4, 0.9, 0.3], 60], inn: [KALK, 'Kalsíum'], lyf: ['Memantín', 120], uti: 'Utan frumu', inni: 'Inni í taugafrumu' },
  ahrif: [
    { id: 'minni', n: 'Alzheimer', p: HOFUD, hl: 90, lif: ['heili'], d: 8, m: 'Hægir lítillega á hnignun', an: { h: 'Taugafrumur deyja', x: 'Í Alzheimer deyja taugafrumur smám saman. Of mikið glútamat er talið geta átt þátt í því.', b: 'GG 610; RD 516' }, med: { h: 'Lítil áhrif, aðeins á síðari stigum', x: 'Í 14 rannsóknum á um 3.700 manns með miðlungs til alvarlegan Alzheimer skoruðu þeir sem fengu lyfið um 3 stigum hærra á 100 stiga prófi eftir hálft ár. Hjá fólki með vægan Alzheimer sást enginn munur.', b: 'GG 622', r: ['memcoch'] } },
    { id: 'oroi', n: 'Órói', p: [-0.35, 7.3, 0.6], hl: -90, lif: ['heili'], m: 'Ögn færri urðu órólegir', med: { h: 'Um 25 færri af hverjum 1.000', x: 'Færri á lyfinu fengu óróa en á lyfleysu. Jafn margir hættu á lyfinu og lyfleysu.', r: ['memcoch'] } },
  ],
  auka: [
    { id: 'svimi', n: 'Svimi og höfuðverkur', p: HOFUD, tala: 'Stundum', h: 'Oftast vægt', x: 'Aukaverkanirnar eru yfirleitt vægar og ganga til baka.', b: 'GG 622' },
    { id: 'nyru', n: 'Uppsöfnun', p: KVID, tala: 'Ef nýrun starfa illa', h: 'Nýrun skila lyfinu', x: 'Lyfið safnast upp ef nýrun skila því hægt.', b: 'GG 622' },
  ],
  spurn: [
    { q: 'Hvar sest memantín?', o: ['Í ganginum í NMDA-viðtakanum', 'Á asetýlkólínesterasa', 'Á dópamínviðtaka', 'Í natríumgöng'], x: 'Á sama stað og magnesíum situr í hvíld.', b: 'GG 622' },
    { q: 'Hvers vegna truflar memantín ekki eðlileg boð?', o: ['Það hindrar of mikla virkni en sleppir eðlilegri', 'Það fer ekki inn í heilann', 'Það örvar glútamat', 'Það virkar aðeins á nóttunni'], x: 'Það situr á sama stað og magnesíum í ganginum.', b: 'GG 622' },
    { q: 'Hjá hverjum sást gagn af memantíni?', o: ['Fólki með miðlungs til alvarlegan Alzheimer', 'Fólki með vægan Alzheimer', 'Öllum með minnisleysi', 'Engum'], x: 'Lítið gagn sást á síðari stigum, ekkert á vægu stigi.', r: ['memcoch'] },
  ],
}
