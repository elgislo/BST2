import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, THVAG } from '../gogn'

const LYF = '#ffd98a'

export const fludrokortison: Lyfjagogn = {
  id: 'fludrokortison', n: 'Flúdrókortisón', efni: 'Flúdrókortisón', serheiti: ['Florinef'], flokkur: 'hormon', lina: 'Barksterar', litur: LYF,
  ferd: [
    { ...munnur('Tafla', 'Lyfið er tekið inn sem tafla.'), b: 'GG 1225; RD 445' },
    hjarta(' Það berst til nýrnanna.'),
    { id: 'nyru', n: 'Nýru', h: 'Inn í kjarna píplufrumunnar', x: 'Lyfið smýgur inn í frumur safnrásanna og sest á aldósterónviðtakann. Það virkar 125 sinnum sterkar á hann en kortisól, en aðeins 10 sinnum sterkar á sykursteraviðtakann.', b: 'GG 1216, 1224', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Nýrun halda í salt', x: 'Viðtakinn kveikir á genum. Fruman setur fleiri natríumgöng í himnuna sem snýr að þvaginu og fleiri natríum-kalíum-dælur í hina hliðina. Natríum fer aftur í blóðið, vatn fylgir og kalíum fer út í þvagið.', b: 'RD 445', r: ['mrbygg'], an: ['Aldósterón stýrir saltinu', 'Nýrnahetturnar mynda aldósterón. Það fær nýrun til að halda í natríum og losa kalíum. Ef nýrnahetturnar bregðast tapast salt og vatn og blóðþrýstingur fellur.', 'RD 444, 445'], smatt: [['Raunveruleg bygging bindihluta aldósterónviðtakans úr mönnum með aldósteróni. Þetta er ekki flúdrókortisón, heldur hormónið sem það líkir eftir.', ['mrbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'fludrokortison', teg: 'kjarni', fylgd: true, skali: 0.86, y: 0.95, litir: ['#6fae7a', '#2a5a3a', '#bfe0c4'], n: ['Aldósterónviðtaki', [-1.35, 1.2, 0.5], -60], inn: ['#7ce0ff', 'RNA'], lyf: ['Aldósterón, ekki flúdrókortisón', 60], inni: 'Kjarni frumunnar' },
  ahrif: [
    { id: 'addison', n: 'Nýrnahettur', p: [0.35, 2.3, -0.2], hl: 90, lif: ['nyru'], d: 9, m: 'Kemur í stað aldósteróns', an: { h: 'Addisons-sjúkdómur', x: 'Nýrnahetturnar mynda hvorki kortisól né aldósterón.', b: 'RD 445' }, med: { h: 'Með sykurstera', x: 'Flúdrókortisón er helsta lyfið til að bæta upp aldósterón. Það er gefið með hýdrókortisóni eða öðrum sykurstera sem kemur í stað kortisólsins.', b: 'RD 439, 445' } },
    { id: 'thrystingur', n: 'Æðar', p: [0.9, 3.2, 0.3], hl: -90, lif: [], d: 7, m: 'Meira blóð í æðunum', med: { h: 'Við blóðþrýstingsfalli þegar staðið er upp', x: 'Meira salt og vatn eykur blóðmagnið. Lyfið er notað þegar blóðþrýstingur fellur við að standa upp, til dæmis þegar ósjálfráða taugakerfið bregst.', b: 'GG 302, 749' } },
  ],
  auka: [
    { id: 'kalium', n: 'Hjarta', p: [0.25, 3.8, 0.6], alv: true, tala: 'Ef of mikið', h: 'Lágt kalíum', x: 'Nýrun losa meira kalíum. Of lítið kalíum getur truflað hjartsláttinn og veikt vöðva.', b: 'RD 445' },
    { id: 'bjugur', n: 'Fætur', p: [0.3, -3.6, 0.4], tala: 'Ef of mikið', h: 'Bjúgur og hár blóðþrýstingur', x: 'Of mikið salt og vatn safnast fyrir.', b: 'RD 445; GG 749' },
  ],
  spurn: [
    { q: 'Á hvaða viðtaka virkar flúdrókortisón mest?', o: ['Aldósterónviðtakann', 'Insúlínviðtakann', 'Beta-viðtaka', 'Estrógenviðtakann'], x: '125 sinnum sterkar en kortisól.', b: 'GG 1224' },
    { q: 'Hvað gera nýrun þegar viðtakinn er virkur?', o: ['Halda í natríum og losa kalíum', 'Losa natríum og halda í kalíum', 'Hætta að mynda þvag', 'Losa glúkósa'], x: 'Vatn fylgir natríuminu.', b: 'RD 445' },
    { q: 'Hvað er gefið með flúdrókortisóni við Addisons-sjúkdómi?', o: ['Sykursteri, t.d. hýdrókortisón', 'Insúlín', 'Þvagræsilyf', 'Ekkert'], x: 'Nýrnahetturnar mynda hvorugt hormónið.', b: 'RD 445' },
  ],
}
