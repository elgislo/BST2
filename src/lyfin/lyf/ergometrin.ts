import { HOFUD } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ } from '../gogn'

const LYF = '#c8a0ff'

export const ergometrin: Lyfjagogn = {
  id: 'ergometrin', n: 'Ergómetrín', efni: 'Ergómetrín', flokkur: 'hormon', lina: 'Blæðing eftir fæðingu', litur: LYF,
  systur: [['Metýlergómetrín'], 'GG 349'],
  ferd: [
    { id: 'aed', n: 'Vöðvi eða æð', h: 'Sprautað', x: 'Ergómetrín kemur úr sveppnum Claviceps purpurea, sem vex á rúgi. Því má sprauta í vöðva eða æð og það má líka taka inn. Það verkar mjög fljótt.', b: 'RD 466', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(),
    { id: 'leg', n: 'Legið', h: 'Slakt leg dregst saman', x: 'Áhrifin eru mest á leg sem hefur slaknað um of eftir fæðingu.', b: 'RD 466', vegur: 'leg', fra: 'virkt', til: 'virkt', lif: ['leg'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'leg', n: 'Legið', p: [-0.1, -0.1, 0.25], hl: -90, lif: ['leg'], d: 8, m: 'Fastur samdráttur', an: { h: 'Slakt leg blæðir', x: 'Eftir fæðingu dregst legið venjulega saman. Ef það slaknar blæðir úr sárinu þar sem fylgjan sat.', b: 'RD 466' }, med: { h: 'Legið helst samandregið', x: 'Lyfið eykur grunnspennu legsins svo það slakar ekki á milli samdrátta. Þess vegna hentar það ekki til að koma fæðingu af stað, en dregur úr blæðingu eftir fæðingu. Ekki er vitað nákvæmlega hvernig það verkar, líklega á alfaviðtaka og serótónínviðtaka.', b: 'GG 348, 349; RD 466, 467' } },
    { id: 'aedar', n: 'Æðar', p: HJ, hl: 90, lif: ['hjarta'], m: 'Æðar þrengjast', med: { h: 'Skylt mígrenilyfjum', x: 'Lyfið þrengir líka æðar, eins og ergotamín, skylt efni úr sama svepp.', b: 'RD 466; GG 348' } },
  ],
  auka: [
    { id: 'ogledi', n: 'Uppköst', p: HOFUD, tala: 'Algengt', h: 'Verkar á uppsölustöðina', x: 'Lyfið veldur uppköstum, líklega með því að setjast á dópamínviðtaka í heilanum.', b: 'RD 466' },
    { id: 'thryst', n: 'Blóðþrýstingur', p: HJ, alv: true, tala: 'Kemur fyrir', h: 'Æðar þrengjast', x: 'Blóðþrýstingur getur hækkað með höfuðverk og þokusýn. Kransæðar geta herpst saman og valdið hjartaöng.', b: 'RD 466' },
  ],
  spurn: [
    { q: 'Hvers vegna er ergómetrín ekki notað til að koma fæðingu af stað?', o: ['Legið slakar ekki á milli samdrátta', 'Það verkar of hægt', 'Það mýkir leghálsinn', 'Það verkar ekki á legið'], x: 'Fastur samdráttur hentar eftir fæðingu.', b: 'GG 348' },
    { q: 'Úr hverju kemur ergómetrín?', o: ['Svepp sem vex á rúgi', 'Fylgjunni', 'Heiladingli', 'Jurt'], x: 'Sveppurinn heitir Claviceps purpurea.', b: 'RD 466' },
  ],
}
