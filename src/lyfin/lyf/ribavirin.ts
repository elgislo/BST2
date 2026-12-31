import { HOFUD } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA, THVAG } from '../gogn'

const LYF = '#7fe0c0'

export const ribavirin: Lyfjagogn = {
  id: 'ribavirin', n: 'Ríbavírín', efni: 'Ríbavírín', flokkur: 'syking', lina: 'Lifrarbólga C og Lassa-veira', litur: LYF,
  ferd: [
    { ...munnur('Töflur', 'Ríbavírín er líka til í æð og sem úði sem andað er inn.'), b: '462; GG 1614' },
    { id: 'tharmar', n: 'Þarmar', h: 'Helmingur fer inn', x: 'Ferjur í efsta hluta smáþarma taka lyfið upp. Um helmingur kemst í blóðið.', b: 'GG 1614', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { ...hjarta(' Frumur taka mikið af því til sín.'), b: '367; GG 1614' },
    { id: 'frumur', n: 'Frumur', h: 'Frumurnar virkja það', x: 'Ensím frumunnar setja fosfathópa á lyfið, og þá fyrst verður það virkt. Rauð blóðkorn safna virka forminu og sleppa því hægt, á vikum.', b: 'GG 1614', vegur: 'frumur', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'nyru', n: 'Út aftur', h: 'Mjög hægt út', x: 'Lifrin og nýrun losa líkamann við lyfið. Eftir langa meðferð helmingast magnið í blóði á 200 til 300 tímum. Ef nýrun eru veik safnast það upp.', b: 'GG 1614', vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'lifur', n: 'Lifur', p: [-0.6, 2.7, 0.6], hl: -90, lif: ['lifur'], m: 'Veirunni fjölgar hægar', an: { h: 'Veiran afritar RNA sitt', x: 'Lyfið hemur margar RNA-veirur í tilraunaglasi, meðal annars lifrarbólgu C-veiruna og RS-veiruna.', b: 'GG 1613' }, med: { h: 'Margar árásir í einu', x: 'Lyfið líkist byggingareiningu í RNA. Það minnkar GTP í frumunni, truflar hettuna á mRNA veirunnar og getur valdið svo mörgum villum í erfðaefni veirunnar að hún fjölgar sér ekki. Áður var það með interferóni aðalmeðferð við lifrarbólgu C. Nú hafa nýrri lyf tekið við.', b: 'GG 1614, 1615; RD 683' } },
    { id: 'blod', n: 'Blóð', p: [0.25, 3.8, 0.6], hl: 90, lif: ['hjarta'], m: 'Óvíst gegn Lassa-veiru', an: { h: 'Veira sem getur valdið blæðingum', x: 'Lassa-veiran berst frá nagdýrum í Vestur-Afríku. Ríbavírín er eina lyfið sem notað er við henni.', r: ['ribalassa'] }, med: { h: 'Byggt á einni gamalli rannsókn', x: 'Notkunin byggir á einni rannsókn frá 9. áratugnum. Endurskoðun bendir til að lyfið geti jafnvel skaðað suma. Algengir skammtar ná líklega sjaldan nógu miklu magni í blóði til að hemja veiruna.', r: ['ribalassa', 'ribalassa2'] } },
  ],
  auka: [
    { id: 'blodleysi', n: 'Blóðleysi', p: [0.25, 3.8, 0.6], kort: 'blod', alv: true, tala: 'Fer eftir skammti', h: 'Rauð blóðkorn skemmast', x: 'Virka formið safnast í rauðum blóðkornum og skemmir himnu þeirra. Milta og lifur fjarlægja þau og beinmergurinn hægir á sér. Blóðleysið gengur til baka.', b: 'GG 1615' },
    { id: 'fostur', n: 'Fóstur', p: [0, -0.45, 0.6], kort: 'fostur', alv: true, tala: 'Í dýrum', h: 'Skaðar fóstur í dýrum', x: 'Í dýratilraunum olli lyfið fósturgöllum. Það getur tekið allt að hálft ár að losna við lyfið eftir langa meðferð.', b: 'GG 1615' },
    { id: 'threyta', n: 'Þreyta og hósti', p: HOFUD, tala: 'Algengt', h: 'Þreyta, hósti, kláði og svefnleysi', x: 'Með interferóni hættu um 20 af 100 meðferð snemma vegna aukaverkana.', b: 'GG 1615' },
  ],
  spurn: [
    { q: 'Hvenær verður ríbavírín virkt?', o: ['Þegar frumur setja á það fosfathópa', 'Strax í maganum', 'Þegar lifrin brýtur það niður', 'Aldrei, það er óvirkt'], x: 'Ensím frumunnar virkja það.', b: 'GG 1614' },
    { q: 'Hvers vegna veldur það blóðleysi?', o: ['Það safnast í rauðum blóðkornum og skemmir þau', 'Það stöðvar járnupptöku', 'Það veldur blæðingum', 'Það eyðir B12-vítamíni'], x: 'Himna blóðkornanna skemmist.', b: 'GG 1615' },
    { q: 'Hvað segja nýlegar rannsóknir um ríbavírín við Lassa-veiru?', o: ['Gögnin eru veik og það gæti skaðað suma', 'Það læknar alla', 'Það kemur í veg fyrir smit', 'Það er bannað'], x: 'Notkunin byggir á einni gamalli rannsókn.', r: ['ribalassa'] },
  ],
}
