import { HOFUD } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA } from '../gogn'

const LYF = '#ff9fd0'

export const efavirens: Lyfjagogn = {
  id: 'efavirens', n: 'Efavírens', efni: 'Efavírens', flokkur: 'syking', lina: 'HIV', litur: LYF,
  systur: [['Nevírapín'], 'GG 1640'],
  ferd: [
    { ...munnur('Tafla', 'Lyfið er alltaf gefið með tveimur öðrum HIV-lyfjum. Eitt og sér verður veiran ónæm á fáum dögum eða vikum.'), b: '462; GG 1640' },
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast vel', x: 'Lyfið frásogast vel og nær hámarki í blóði eftir um fimm tíma. Feitur matur eykur frásogið.', b: 'GG 1643', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { ...hjarta(' Meira en 99% binst prótínum í blóðinu, og lítið kemst í mænuvökvann.'), b: '367; GG 1643' },
    { id: 'lifur', n: 'Lifur', h: 'Lifrin brýtur það hægt niður', x: 'Ensímið CYP2B6 brýtur lyfið niður. Magnið í blóði helmingast á 40 til 55 tímum, svo ein tafla á dag dugar. Algengt genaafbrigði af CYP2B6 hægir enn meira á niðurbrotinu. Lyfið örvar líka ensím sem brjóta niður önnur lyf.', b: 'GG 1643', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'blod', n: 'Blóð', p: [0.25, 3.8, 0.6], hl: 90, lif: ['hjarta'], m: 'Veiran hættir að fjölga sér', an: { h: 'Veiran afritar sig', x: 'HIV notar víxlritann til að breyta RNA sínu í DNA sem fer inn í erfðaefni frumunnar.', b: 'GG 1640' }, med: { h: 'Víxlritinn skekkist', x: 'Lyfið sest í vasa á víxlritanum, fjarri virka staðnum. Ensímið skekkist og verður nær óvirkt. Lyfið verkar á HIV-1, ekki HIV-2.', b: 'GG 1640, 1643' } },
    { id: 'medferd', n: 'Meðferðin', p: [-0.95, 3.9, 0.4], hl: -80, lif: ['lungu'], m: 'Veiran mælist ekki', an: { h: 'Áður fyrsta val WHO', x: 'Efavírens var fyrsta val WHO við HIV þar til 2018. Síðan tók dólútegravír við.', r: ['efvnamsal'] }, med: { h: 'Lítið síðra en dólútegravír', x: 'Í rannsókn á 613 manns mældist veiran ekki eftir ár hjá 69 af 100 á minni skammti af efavírensi, og hjá 75 af 100 á dólútegravíri. Fleiri á efavírensi fengu bakslag.', r: ['efvnamsal'] } },
  ],
  auka: [
    { id: 'heili', n: 'Svimi og draumar', p: HOFUD, tala: 'Allt að 53 af 100', h: 'Svimi, einbeitingarleysi og skrýtnir draumar', x: 'Lyfið hefur mest áhrif á heilann. Einkennin byrja oft strax og lagast flest á fyrstu fjórum vikunum. Færri en 5 af 100 hætta á lyfinu vegna þeirra. Sjaldan koma geðrof eða þunglyndi.', b: 'GG 1643' },
    { id: 'hud', n: 'Útbrot', p: [2.1, 0.2, 0.5], kort: 'hud', tala: 'Allt að 27 af 100', h: 'Útbrot fyrstu vikurnar', x: 'Útbrotin hverfa oftast af sjálfu sér. Lífshættuleg útbrot eru mjög sjaldgæf.', b: 'GG 1643' },
    { id: 'fostur', n: 'Meðganga', p: [0, -0.45, 0.6], kort: 'fostur', tala: '1,6 af 100', hopur: '2.026 börn sem fæddust eftir að móðirin tók lyfið fyrstu 12 vikurnar. Áhættan var ekki meiri en á öðrum HIV-lyfjum.', rh: ['efvmedg'], h: 'Ekki meiri hætta á fæðingargöllum', x: 'Í öpum olli lyfið göllum í heila og mænu. Í nýrri samantekt á rannsóknum á fólki fannst engin aukin hætta.', b: 'GG 1643', r: ['efvmedg'] },
  ],
  spurn: [
    { q: 'Hvar sest efavírens á víxlritann?', o: ['Í vasa fjarri virka staðnum', 'Í virka staðinn', 'Á RNA veirunnar', 'Á CD4-viðtakann'], x: 'Ensímið skekkist og verður nær óvirkt.', b: 'GG 1640' },
    { q: 'Hvers vegna er það aldrei gefið eitt?', o: ['Veiran verður fljótt ónæm', 'Það frásogast ekki', 'Það virkar aðeins á HIV-2', 'Það skemmir lifrina'], x: 'Ónæmi getur myndast á fáum dögum eða vikum.', b: 'GG 1640' },
    { q: 'Hvaða aukaverkanir eru algengastar?', o: ['Svimi og skrýtnir draumar', 'Hárlos', 'Hósti', 'Liðverkir'], x: 'Þær lagast flestar á fyrstu fjórum vikunum.', b: 'GG 1643' },
  ],
}
