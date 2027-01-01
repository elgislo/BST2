import { HOFUD, MAGI } from '../aukaverkanir'
import { hjarta, munnur, SMA, THVAG } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const LYF = '#ff9ad0'

export const linezolid: Lyfjagogn = {
  id: 'linezolid', n: 'Linezólíð', efni: 'Linezólíð', flokkur: 'syking', lina: 'Ónæmar bakteríur', litur: LYF, form: { virkt: 'Linezólíð', ovirkt: 'Oxað niðurbrotsefni' },
  systur: [['Tedísólíð'], '', ['tedizest']],
  ferd: [
    { ...munnur('Tafla eða í æð', 'Nær allt lyfið kemst í blóðið úr töflu, svo taflan gerir sama gagn og lyf í æð.', undefined), b: '462; GG 1537' },
    { id: 'tharmar', n: 'Þarmar', h: 'Nær 100% frásog', x: 'Matur breytir litlu. Hæsta þéttni næst eftir 1 til 2 tíma.', b: 'GG 1537', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { ...hjarta(' Aðeins 30% hanga á próteinum og lyfið dreifist vel í vefi með gott blóðflæði.'), b: '367; GG 1537' },
    { id: 'hud', n: 'Sýkingin', h: 'Gegn gram-jákvæðum bakteríum', x: 'Lyfið hittir klasakokka, keðjukokka og iðrakokka, líka stofna sem þola penisillín, metisillín og vankómýcín. Það hittir illa gram-neikvæðar bakteríur.', b: 'GG 1537', vegur: 'vefir', merki: 'Sýkingin', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'nyru', n: 'Út aftur', h: 'Oxast án ensíma', x: 'Lyfið brotnar niður við oxun sem þarf engin ensím. Um 80% fara út með þvagi, þar af 30% óbreytt. Það helmingast á 4 til 6 tímum.', b: 'GG 1537', vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Netkornið', g: 'mark', h: 'Próteinsmíðin kemst ekki af stað', x: 'Linezólíð sest í stóru einingu netkornsins, þar sem amínósýrur eru tengdar saman. Netkornið getur þá ekki hafið smíði nýs próteins. Sætið er annað en hjá öðrum sýklalyfjum, svo lyfið hittir bakteríur sem þola þau.', b: 'GG 1537', r: ['linbygg'], an: ['Netkornið smíðar prótein', 'Stóra einingin tengir amínósýrurnar saman eftir uppskriftinni í mRNA. Án nýrra próteina getur bakterían hvorki vaxið né skipt sér.', 'GG 1537; RD 668'], smatt: [['Raunveruleg bygging af hluta stóru einingar netkorns úr Staphylococcus aureus með linezólíði. Aðeins svæðið næst lyfinu sést, skorið í tvennt.', ['linbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'linezolid', teg: 'kyrr', skali: 1, y: 0, litir: ['#c9a070', '#5e3e1c', '#f0dcc0'], n: ['Netkorn', [0.9, 1.3, 0.4], 60], inn: [LYF, 'Linezólíð'], lyf: ['Linezólíð', -120] },
  ahrif: [
    { id: 'hud', n: 'Húð og lungu', p: [-0.75, 3.9, 0.7], hl: -90, m: 'Ónæmum bakteríum fækkar', an: { h: 'Sýkingar sem önnur lyf ráða ekki við', x: 'MÓSA og iðrakokkar sem þola vankómýcín geta valdið sýkingum í húð, lungum og blóði.', b: 'GG 1537' }, med: { h: 'Heldur aftur af eða drepur', x: 'Lyfið stöðvar vöxt klasakokka og iðrakokka en drepur keðjukokka. Það er geymt fyrir fjölónæmar bakteríur svo ónæmi breiðist síður út.', b: 'GG 1537, 1538' } },
    { id: 'onaemi', n: 'Ónæmi', p: [0.6, 0.4, 0.85], hl: 90, m: 'Kemur hægt', med: { h: 'Fleiri en ein stökkbreyting þarf', x: 'Ónæmi stafar af breytingu í 23S-RNA netkornsins. Bakteríur hafa mörg eintök af geninu og þurfa breytingu í tveimur eða fleirum.', b: 'GG 1537' } },
  ],
  auka: [
    { id: 'blod', n: 'Blóðflögum fækkar', p: [0.25, 3.8, 0.6], tala: 'Um 2 af 100', h: 'Mergurinn býr til minna', x: 'Blóðflögum, rauðum og hvítum blóðkornum getur fækkað. Hættan vex eftir því sem meðferðin varir lengur.', b: 'GG 1538' },
    { id: 'taugar', n: 'Taugar og augu', p: HOFUD, h: 'Eftir langa meðferð', x: 'Eftir meira en 8 vikur hafa komið taugaskemmdir í höndum og fótum, bólga í sjóntaug og mjólkursýrublóðsýring. Talið er að lyfið skaði hvatbera, sem líkjast bakteríum. Skaðinn gengur ekki alltaf til baka.', b: 'GG 1538' },
    { id: 'serot', n: 'Serótónínheilkenni', p: [0.05, 5.5, 0.55], alv: true, h: 'Lyfið hemur MAO veikt', x: 'MAO brýtur niður serótónín og noradrenalín. Með SSRI-lyfjum eða miklu týramíni úr mat getur orðið hjartsláttur, höfuðverkur eða mjög hár blóðþrýstingur.', b: 'GG 1538' },
    { id: 'magi', n: 'Óþægindi í maga', p: MAGI, h: 'Oftast vægt', x: 'Höfuðverkur og útbrot koma líka fyrir.', b: 'GG 1538' },
  ],
  spurn: [
    { q: 'Hvar sest linezólíð?', o: ['Í stóru einingu netkornsins', 'Á frumuvegginn', 'Á DNA-gýrasa', 'Í frumuhimnuna'], x: 'Netkornið getur þá ekki hafið smíði próteina.', b: 'GG 1537' },
    { q: 'Af hverju hittir lyfið bakteríur sem þola önnur lyf?', o: ['Það notar annað sæti en þau', 'Það er sterkara', 'Það fer inn í frumurnar okkar', 'Það drepur veirur líka'], x: 'Fátt ónæmi var til fyrir þegar lyfið kom á markað.', b: 'GG 1537' },
    { q: 'Hvað getur gerst eftir langa meðferð?', o: ['Taugaskemmdir og bólga í sjóntaug', 'Heyrnarleysi eingöngu', 'Nýrnasteinar', 'Hárlos'], x: 'Talið er að hvatberar skaddist.', b: 'GG 1538' },
  ],
}
