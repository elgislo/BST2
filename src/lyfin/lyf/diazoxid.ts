import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ, munnur, SMA } from '../gogn'

const LYF = '#9ad8ff'

export const diazoxid: Lyfjagogn = {
  id: 'diazoxid', n: 'Díasoxíð', efni: 'Díasoxíð', serheiti: ['Proglycem'], flokkur: 'hormon', lina: 'Of lágur blóðsykur af of miklu insúlíni', litur: LYF,
  ferd: [
    { ...munnur('Mixtúra eða hylki', 'Díasoxíð er tekið inn. Það veldur oft ógleði og er því tekið með mat.'), b: 'GG 1270, 1271' },
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast', x: 'Lyfið kemst í blóðið úr þörmunum.', b: 'GG 1270', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { ...hjarta(' Mest af lyfinu binst próteinum í blóðinu. Magnið helmingast á um tveimur sólarhringum.'), b: '367; GG 1271' },
    { id: 'bris', n: 'Bris', h: 'Betafrumurnar', x: 'Lyfið verkar á betafrumur í briseyjunum, sem mynda insúlín.', b: 'GG 1271', vegur: 'kvidur', fra: 'virkt', til: 'virkt', lif: ['bris'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'bris', n: 'Bris', p: [0.2, 2.2, 0.8], hl: 90, lif: ['bris'], d: 8, m: 'Minna insúlín', an: { h: 'Of mikið insúlín', x: 'Sum æxli í brisi og sumir sjúkdómar nýbura láta frumurnar losa insúlín án þess að þess þurfi. Blóðsykurinn fellur aftur og aftur.', b: 'GG 1271' }, med: { h: 'Kalíumgöngin haldast opin', x: 'ATP-næm kalíumgöng tengja blóðsykur við losun insúlíns. Lyfið heldur göngunum opnum. Frumurnar losa þá minna insúlín og blóðsykurinn hækkar. Súlfónýlúrealyf gera hið gagnstæða.', b: 'GG 1271; RD 47, 297' } },
    { id: 'aedar', n: 'Æðar', p: HJ, hl: -90, lif: ['hjarta'], m: 'Æðar víkka', med: { h: 'Sömu göng í æðaveggnum', x: 'Opin kalíumgöng í sléttum vöðva æðanna loka kalsíumgöngum. Vöðvinn slaknar og blóðþrýstingurinn lækkar.', b: 'RD 297; GG 1270' } },
  ],
  auka: [
    { id: 'bjugur', n: 'Bjúgur', p: [0.85, -2.6, 0.5], tala: 'Algengt', h: 'Líkaminn heldur í salt og vatn', x: 'Natríum og vatn safnast fyrir.', b: 'GG 1271' },
    { id: 'har', n: 'Hárvöxtur', p: [0.05, 7.4, 0.6], tala: 'Einkum hjá börnum', h: 'Hár vex víða', x: 'Aukinn hárvöxtur um líkamann, eins og af mínoxídíli sem opnar sömu göng.', b: 'GG 1271; RD 297' },
    { id: 'blod', n: 'Blóðið', p: [0.15, 2.2, 0.5], alv: true, tala: 'Kemur fyrir', h: 'Blóðkornum fækkar', x: 'Blóðflögum og hvítum blóðkornum getur fækkað. Þvagsýra getur líka hækkað.', b: 'GG 1271' },
  ],
  spurn: [
    { q: 'Hvernig hækkar díasoxíð blóðsykurinn?', o: ['Heldur kalíumgöngum betafrumna opnum svo minna insúlín losnar', 'Losar glúkósa úr lifur', 'Eykur glúkagon', 'Hægir á frásogi sykurs'], x: 'Öfugt við súlfónýlúrealyf.', b: 'GG 1271' },
    { q: 'Hvaða lyf opnar sömu göng og veldur líka hárvexti?', o: ['Mínoxídíl', 'Metformín', 'Insúlín', 'Glúkagon'], x: 'Bæði opna ATP-næm kalíumgöng.', b: 'RD 297' },
  ],
}
