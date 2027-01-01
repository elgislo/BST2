import type { Lyfjagogn } from '../gerd'

export const rutf: Lyfjagogn = {
  id: 'rutf', n: 'RUTF', efni: 'Ready-to-use therapeutic food', flokkur: 'melting', lina: 'Alvarleg bráð vannæring barna', litur: '#c89050',
  ferd: [
    { id: 'munnur', n: 'Munnur', h: 'Borðað heima', x: 'RUTF er tilbúin næring sem börn með alvarlega vannæringu fá heima. Hún fylgir kröfum WHO um næringarefni.', r: ['rutfcoch'], vegur: 'munnur', fra: 'tafla', til: 'tafla', lif: ['tunga', 'velinda'] },
    { id: 'tharmar', n: 'Þarmar', h: 'Næringin frásogast', x: 'Orka, prótein, vítamín og steinefni frásogast í þörmunum.', r: ['rutfcoch'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: ['asgorn', 'dausgorn'] },
    { id: 'vefir', n: 'Vefirnir', h: 'Barnið þyngist', x: 'Barnið þarf miklu meiri orku og prótein en venjulega til að ná upp vextinum.', r: ['rutfcoch'], vegur: 'vefir', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'vefir', n: 'Líkaminn', p: [0.35, 2.2, 0.9], hl: 90, d: 9, m: 'Fleiri ná bata', an: { h: 'Alvarleg vannæring', x: 'Fyrst eru vökvaskortur, sölt og sýkingar meðhöndluð. Síðan þarf barnið að ná upp vextinum.', r: ['rutfcoch'] }, med: { h: 'Þriðjungi fleiri náðu bata', x: 'Í 6 rannsóknum á 1852 börnum náðu um þriðjungi fleiri bata með RUTF en með öðru fæði. Börnin þyngdust líka aðeins hraðar. Óvíst er um áhrif á dauða.', r: ['rutfcoch'] }, lif: [] },
  ],
  auka: [
    { id: 'ekki', n: 'Aukaverkanir', p: [0.1, 3.5, 0.8], tala: 'Ekki lýst', h: 'Lítið lýst í heimildunum', x: 'Rannsóknirnar sem hér er vísað í segja lítið um aukaverkanir.', r: ['rutfcoch'] },
  ],
  spurn: [
    { q: 'Hvað gerði RUTF miðað við annað fæði?', o: ['Fleiri börn náðu bata', 'Færri náðu bata', 'Enginn munur', 'Fleiri dóu'], x: 'Um þriðjungi fleiri.', r: ['rutfcoch'] },
    { q: 'Hvar fá börnin RUTF?', o: ['Heima', 'Aðeins á gjörgæslu', 'Í æð', 'Aðeins í skóla'], x: 'Það er tilbúið og þarf ekki eldun.', r: ['rutfcoch'] },
  ],
}
