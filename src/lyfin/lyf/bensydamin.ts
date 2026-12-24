import { KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'

export const bensydamin: Lyfjagogn = {
  id: 'bensydamin', n: 'Bensýdamín', efni: 'Bensýdamín', flokkur: 'verkir', lina: 'Særindi í hálsi', litur: '#7fe9b8', stadbundid: 'Lyfið virkar í munni og koki',
  ferd: [
    { id: 'munnur', n: 'Munnur', h: 'Molinn leysist hægt upp', x: 'Lyfið blandast munnvatni og leggst á slímhúðina. Það er líka til sem úði og munnskol.', b: '460', r: ['bensyhradi'], vegur: 'munnur', fra: 'virkt', til: 'virkt', lif: ['tunga'] },
    { id: 'kok', n: 'Kok', h: 'Hér á það að virka', x: 'Lyfið kemst beint í bólgna slímhúðina. Flestir fundu mun innan tveggja mínútna.', r: ['bensyhradi'], vegur: 'kok', fra: 'virkt', til: 'virkt', lif: ['velinda'] },
    { id: 'hjarta', n: 'Blóðrás', h: 'Lítið fer í blóðið', x: 'Innan við 10% af munnskoli komust í blóðið. Ef lyfinu er kyngt kemst hins vegar mest af því þangað. Það helmingast á um 8 tímum.', r: ['bensyferd'], vegur: 'hjarta', fra: 'virkt', til: 'virkt', lif: ['hjarta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Taugin', g: 'vefur', sena: 'Natrium', horn: { fra: [1.2, 1.4, 14.5], a: [0.45, -0.1, 0] }, ked: 'natrium', h: 'Hliðin lokast og boðin stoppa', x: 'Bensýdamín lokar natríumgöngum í taugum sem flytja sársauka. Þá kemst boðið ekki áfram. Þess vegna dofnar hálsinn hratt.', r: ['bensyverkun'], an: ['Sársauki er rafboð', 'Natríum streymir inn um göng í himnunni og kveikir á næstu göngum. Þannig ferðast boðið eftir tauginni upp í heila.', '232'], lykill: [['#ffe27a', 'Natríum'], ['#7aa8ff', 'Natríumgöng'], ['#7fe9b8', 'Lyfið', { medLyfi: true }]], smatt: 'Göngin eru teiknuð einföld og mikið stækkuð. Staðdeyfilyf virka á sama hátt.' },
    { t: 'Bólgan', g: 'vefur', sena: 'Slimhud', horn: { fra: [1.4, 1.2, 14.5], a: [0.45, -0.1, 0] }, ked: 'slimhud', h: 'Færri kallmerki um bólgu', x: 'Lyfið dregur úr TNF-alfa og MCP-1. Þau kalla hvít blóðkorn á staðinn. Íbúprófen virkar öðruvísi, það minnkar prostaglandín.', r: ['bensytnf', 'bensymcp', 'bensyverkun'], an: ['Hálsinn er bólginn', 'Slímhúðin roðnar og þrútnar. Hvít blóðkorn losa boðefni sem laða að fleiri og gera taugaendana viðkvæma.', '412'], lykill: [['#ff7a6a', 'Boðefni bólgu'], ['#e8e0ff', 'Hvítt blóðkorn'], ['#7fe9b8', 'Lyfið', { medLyfi: true }]], smatt: [['Boðefnin voru mæld í blóðfrumum úr fólki í tilraunaglasi. ', ['bensytnf', 'bensymcp']], ['Í hálsfrumum voru áhrifin hægari og ójöfn.', ['bensyfrumur']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    natrium: [['Bólgan ertir taugaenda í kokinu.', 'Natríumgöng opnast hver af öðrum.', 'Boðið ferðast til heilans.', 'Þú finnur sviða þegar þú kyngir.'], ['Lyfið sest í natríumgöngin.', 'Natríum kemst ekki inn.', 'Boðið deyr út.', 'Hálsinn dofnar.']],
    slimhud: [['Veira sýkir slímhúðina.', 'Hvít blóðkorn losa TNF-alfa og MCP-1.', 'Fleiri blóðkorn koma að.', 'Slímhúðin þrútnar.'], ['Lyfið kemst í slímhúðina.', 'Minna verður til af boðefnunum.', 'Færri blóðkorn koma.', 'Þrotinn getur minnkað.']],
  },
  ahrif: [
    { id: 'hals', n: 'Hálsinn', p: [0.05, 5.95, 0.75], hl: 80, lif: ['tunga'], d: 6, m: 'Minni sviði', an: { h: 'Sárt að kyngja', x: 'Oft er það kvefveira sem veldur en stundum bakteríur.', r: ['bensyhradi'] }, med: { h: 'Hratt en ekki lengi', x: 'Eftir tvær mínútur fundu 9 af 10 einhvern mun. Mest var hjálpin eftir 15 til 30 mínútur. Enginn fékk lyfleysu, svo hluti af þessu getur verið molinn sjálfur.', r: ['bensyhradi'] } },
    { id: 'sykill', n: 'Sýkingin', p: [0.05, 6.3, 0.9], hl: -80, d: 6, m: 'Veiran er áfram', an: { h: 'Líkaminn vinnur á veirunni', x: 'Bólgan er hluti af vörninni. Hún heldur sýklinum á sínum stað og undirbýr viðgerð.', b: '412' }, med: { h: 'Lyfið deyfir einkennin', x: 'Það er við verkjum og ertingu en ekki við veirunni sjálfri. Ef streptókokkar valda hálsbólgunni er gefið sýklalyf.', r: ['bensyverkun', 'bensystrep'] } },
    { id: 'slanga', n: 'Eftir svæfingu', p: [0.02, 5.3, 0.6], hl: 95, d: 6, m: 'Hjálpar ekki alltaf', an: { h: 'Slangan ertir barkann', x: 'Margir fá særindi í háls eftir svæfingu með barkaslöngu.', r: ['bensyborn'] }, med: { h: 'Enginn munur hjá börnum', x: '142 börn fengu úða með lyfinu eða án þess fyrir svæfingu. Um helmingur þeirra varð sár í hálsi í báðum hópum.', r: ['bensyborn'] } },
  ],
  auka: [
    { id: 'dofi', n: 'Dofi í munni', p: [0.05, 5.95, 0.75], h: 'Sama áhrif og hjálpa', x: 'Lyfið deyfir allar taugar sem það nær til, ekki bara þær sem bera sársauka. Dofinn gengur til baka.', r: ['bensyverkun'] },
    { id: 'annad', n: 'Einhver óþægindi', p: KVID, lyf: 6, hopur: '363 manns með hálsbólgu notuðu úða eða mola í viku. Enginn samanburðarhópur var.', rh: ['bensyhradi'], h: 'Ekkert þeirra var alvarlegt', x: 'Nær öll tilfellin voru hjá þeim sem fengu mola. Greinin segir ekki hver einkennin voru.', r: ['bensyhradi'], yfir: 'Já, allt gekk yfir.', ry: ['bensyhradi'] },
    { id: 'ljos', n: 'Útbrot í sólarljósi', p: [0.3, 6.15, 0.8], alv: true, h: 'Ofnæmi sem sólin vekur', x: 'Hjá stöku fólki verður til ofnæmi þegar sól skín á húð þar sem lyfið er. Lýst hefur verið bólgnum vörum eftir munnskol.', r: ['bensyljos'] },
  ],
  spurn: [
    { q: 'Hvernig deyfir bensýdamín háls?', o: ['Það lokar natríumgöngum í taugum', 'Það drepur veirur', 'Það þykkir slímið', 'Það kælir slímhúðina'], x: 'Þá kemst sársaukaboðið ekki áfram eftir tauginni.', r: ['bensyverkun'] },
    { q: 'Hvaða jón streymir inn þegar taugaboð ferðast?', o: ['Natríum', 'Klóríð', 'Járn', 'Joð'], x: 'Natríum kemur inn um spennustýrð göng og kveikir á þeim næstu.', b: '232' },
    { q: 'Hvernig er bensýdamín ólíkt íbúprófeni?', o: ['Það minnkar TNF-alfa frekar en prostaglandín', 'Það virkar aðeins í lifur', 'Það er sýklalyf', 'Það er hormón'], x: 'Bæði draga úr bólgu en á ólíkan hátt.', r: ['bensyverkun', 'bensymcp'] },
  ],
}
