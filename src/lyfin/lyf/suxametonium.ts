import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ } from '../gogn'

const LYF = '#7fe0c8'

export const suxametonium: Lyfjagogn = {
  id: 'suxametonium', n: 'Súxametóníum', efni: 'Súxametóníum (súksínýlkólín)', serheiti: ['Celocurin', 'Anectine'], flokkur: 'heili', lina: 'Stutt vöðvalömun í svæfingu', litur: LYF,
  ferd: [
    { id: 'handleggur', n: 'Æð', h: 'Sprautað í æð', x: 'Lyfið er gefið í æð í svæfingu, oftast til að koma slöngu niður í barkann. Það svæfir ekki.', b: 'RD 189, 190', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(' Á leiðinni brýtur ensím í blóðinu mikið af lyfinu niður.'),
    { id: 'vodvar', n: 'Vöðvarnir', h: 'Kippir, svo lömun', x: 'Fyrst kippast vöðvarnir til. Síðan lamast þeir.', b: 'RD 189', vegur: 'laeri', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'lifur', n: 'Blóðið', h: 'Ensím brýtur það niður', x: 'Kólínesterasi í blóðvökvanum, ensím sem lifrin býr til, brýtur lyfið hratt niður. Lömunin varir því aðeins í 2 til 6 mínútur.', b: 'RD 190; GG 263', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'vodvar', n: 'Vöðvarnir', p: [0.85, -2.6, 0.5], hl: 90, lif: [], d: 8, m: 'Lömun eftir kippi', an: { h: 'Boðin koma í stuttum skömmtum', x: 'Asetýlkólín opnar nikótínviðtaka á vöðvanum í brot úr sekúndu og er svo brotið niður. Vöðvinn getur þá tekið við næstu boðum.', b: 'GG 188; RD 188' }, med: { h: 'Kveikt allan tímann', x: 'Lyfið opnar viðtakana eins og asetýlkólín en situr lengur. Himnan helst afskautuð og natríumgöngin festast í lokaðri stöðu. Vöðvinn svarar þá engum boðum. Neostigmín rýfur ekki þessa lömun, heldur getur gert hana verri.', b: 'RD 180, 186, 189' } },
    { id: 'barki', n: 'Barkinn', p: [0.05, 5.55, 0.7], hl: -80, lif: [], m: 'Stutt og hratt', med: { h: 'Notað þegar hraði skiptir máli', x: 'Lyfið er enn notað í stuttar aðgerðir af því vöðvarnir ná sér svo fljótt. Í yfirliti yfir 50 rannsóknir á 4.151 manni gaf það oftar mjög góðar aðstæður til að setja barkarennu en rókúróníum.', b: 'RD 189, 190', r: ['suxroc'] } },
  ],
  auka: [
    { id: 'lomun', n: 'Löng lömun', p: [-0.95, 3.9, 0.4], alv: true, tala: 'Um 1 af 3.500', h: 'Ensímið vantar', x: 'Sumir erfa ensím sem virkar illa. Þá getur lömunin varað í tvo tíma eða lengur og vél þarf að anda. Nýburar hafa líka stundum lítið af ensíminu.', b: 'RD 157, 190' },
    { id: 'kalium', n: 'Kalíum', p: HJ, alv: true, tala: 'Eftir bruna og áverka', h: 'Kalíum lekur úr vöðvunum', x: 'Opin göng hleypa kalíum úr vöðvunum. Eftir bruna, áverka eða taugaskaða dreifast viðtakar um allan vöðvann. Þá getur kalíum hækkað svo mikið að hjartað fer í hættulega takttruflun eða stöðvast.', b: 'RD 189' },
    { id: 'hiti', n: 'Illkynja ofurhiti', p: [0.1, 7.25, 0.7], alv: true, tala: 'Mjög sjaldgæft', h: 'Erfður galli í vöðvunum', x: 'Hjá fólki með galla í kalsíumgöngum vöðvans getur lyfið valdið miklum vöðvakrampa og hröðum hitahækkun. Ástandið er lífshættulegt og dantrólen er gefið við því.', b: 'RD 55, 190' },
    { id: 'auga', n: 'Augnþrýstingur', p: [0.33, 6.75, 0.65], tala: 'Alltaf', h: 'Augnvöðvarnir herpast', x: 'Vöðvarnir sem hreyfa augað hafa viðtaka eftir allri lengdinni og dragast saman. Það hækkar þrýsting í auganu, sem skiptir máli ef augað er sært.', b: 'RD 189' },
    { id: 'hjarta', n: 'Hægur hjartsláttur', p: [0.15, 3.75, 0.7], tala: 'Kemur fyrir', h: 'Múskarínviðtakar', x: 'Lyfið verkar líka beint á múskarínviðtaka. Atrópín kemur í veg fyrir það.', b: 'RD 189' },
  ],
  spurn: [
    { q: 'Hvers vegna varir lömunin aðeins í nokkrar mínútur?', o: ['Ensím í blóðvökva brýtur lyfið hratt niður', 'Nýrun skila því strax', 'Lifrin geymir það', 'Það fer í heilann'], x: 'Kólínesterasi í blóðvökva.', b: 'RD 190' },
    { q: 'Hvers vegna kippast vöðvarnir til fyrst?', o: ['Lyfið opnar viðtakana áður en þeir hætta að svara', 'Það lokar viðtökunum strax', 'Það losar adrenalín', 'Það veldur kulda'], x: 'Fyrst örvun, svo lömun.', b: 'RD 180, 189' },
    { q: 'Hvenær er hættulegt að gefa lyfið vegna kalíums?', o: ['Eftir bruna, áverka eða taugaskaða', 'Hjá börnum', 'Eftir máltíð', 'Hjá fólki með háan blóðþrýsting'], x: 'Viðtakar hafa dreifst um allan vöðvann.', b: 'RD 189' },
  ],
}
