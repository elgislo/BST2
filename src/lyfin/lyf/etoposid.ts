import { KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta } from '../gogn'

const LYF = '#ffd08a'

export const etoposid: Lyfjagogn = {
  id: 'etoposid', n: 'Etópósíð', efni: 'Etópósíð', flokkur: 'krabbi', lina: 'Eistnakrabbamein og smáfrumukrabbamein í lungum', litur: LYF,
  systur: [['Teníposíð', 'Írínótekan'], 'GG 1716; RD 721'],
  ferd: [
    { id: 'handleggur', n: 'Æð eða töflur', h: 'Hægt í æð', x: 'Lyfið er gefið hægt í æð, annars getur blóðþrýstingur fallið. Í töflum frásogast að meðaltali um helmingur.', b: 'GG 1715, 1716', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    { ...hjarta(' Það er smíðað úr efni sem finnst í plöntunni Podophyllum peltatum.'), b: '367; GG 1715' },
    { id: 'nyru', n: 'Nýru', h: 'Hluti fer óbreyttur út', x: 'Um 40 af hundraði fara óbreytt út með þvagi.', b: 'GG 1715', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: ['nyru'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'dna', n: 'DNA', p: [0.15, 2.2, 0.5], hl: 100, lif: [], m: 'DNA-strengir brotna', an: { h: 'DNA flækist við afritun', x: 'Ensímið tópóísómerasi II klippir DNA og límir það aftur saman.', b: 'GG 1715; RD 726' }, med: { h: 'Brotin límast ekki aftur', x: 'Lyfið sest á ensímið og DNA og hindrar að brotið sé límt aftur. Brotin safnast upp og fruman deyr.', b: 'GG 1715' } },
    { id: 'eistu', n: 'Eistu', p: [0, -0.45, 0.6], hl: -90, lif: [], m: 'Hluti af læknandi meðferð', an: { h: 'Eistnakrabbamein', x: 'Lyfið er einkum notað við æxlum í eistum.', b: 'GG 1716' }, med: { h: 'Með bleómýcíni og cisplatíni', x: 'Saman geta þessi lyf læknað eistnakrabbamein sem hefur dreift sér. Í rannsókn á 261 karli kom etópósíð í stað vínblastíns. Hjá þeim sem höfðu mikið æxli urðu 77% laus við það en 61% áður, og færri fengu náladofa og vöðvaverki.', b: 'GG 1716, 1717', r: ['bepwill'] } },
    { id: 'lungu', n: 'Lungu', p: [-0.95, 3.9, 0.4], hl: -80, lif: ['lungu'], m: 'Smáfrumukrabbamein', an: { h: 'Smáfrumukrabbamein í lungum', x: 'Lyfið er notað við þessari tegund lungnakrabbameins.', b: 'GG 1716' }, med: { h: 'Með platínulyfjum', x: 'Lyfið er gefið með cisplatíni og ífosfamíði.', b: 'GG 1716' } },
  ],
  auka: [
    { id: 'mergur', n: 'Færri hvít blóðkorn', p: [0.25, 3.8, 0.6], alv: true, tala: 'Takmarkar skammtinn', h: 'Lægst eftir tvær vikur', x: 'Hvítum blóðkornum fækkar mest eftir 10 til 14 daga og þau ná sér á þremur vikum.', b: 'GG 1716' },
    { id: 'magi', n: 'Ógleði og uppköst', p: KVID, tala: 'Um 15 af 100', h: 'Ógleði og munnsár', x: 'Ógleði, uppköst, munnsár og niðurgangur.', b: 'GG 1716' },
    { id: 'hvitblaedi', n: 'Nýtt hvítblæði', p: [0.15, 2.2, 0.5], alv: true, tala: 'Síðbúin', h: 'Kemur á einu til þremur árum', x: 'Sérstök tegund hvítblæðis getur komið fram skömmu eftir meðferð. Hún kemur fyrr en hvítblæði eftir sum önnur krabbameinslyf.', b: 'GG 1716' },
    { id: 'har', n: 'Hárlos', p: [0, 7.9, 0], tala: 'Algengt', h: 'Gengur til baka', x: 'Hárið vex aftur.', b: 'GG 1716; RD 726' },
  ],
  spurn: [
    { q: 'Á hvaða ensím verkar etópósíð?', o: ['Tópóísómerasa II', 'Tópóísómerasa I', 'DNA-pólýmerasa', 'Týmidýlat-syntasa'], x: 'DNA-strengir brotna.', b: 'RD 726' },
  ],
}
