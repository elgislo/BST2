import { LAERI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta } from '../gogn'

const LYF = '#ffb070'

export const bortesomib: Lyfjagogn = {
  id: 'bortesomib', n: 'Bortesómíb', efni: 'Bortesómíb', serheiti: ['Velcade'], flokkur: 'krabbi', lina: 'Mergæxli', litur: LYF,
  ferd: [
    { id: 'aed', n: 'Æð í handlegg', h: 'Gefið í æð', x: 'Bortesómíb er stutt peptíð með bóri. Það er gefið í æð nokkrum sinnum í hverri lotu, með hléi á milli.', b: 'GG 1742, 1743; RD 729', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    { ...hjarta(' Lyfið berst inn í frumur um allan líkamann.'), b: '367; GG 1743' },
    { id: 'lifur', n: 'Lifur', h: 'Bórið losnar fyrst', x: 'Mest af lyfinu missir bórið og CYP3A4 og CYP2D6 brjóta það svo niður. Lyf sem hafa mikil áhrif á CYP3A4 geta því breytt magninu. Magnið í blóðinu fellur hratt fyrst því lyfið fer út í vefina. Það sem eftir er helmingast hægt, á 3 til 8 sólarhringum þegar lyfið hefur verið gefið nokkrum sinnum.', b: 'GG 1743', r: ['reece11'], vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Próteasómið', g: 'mark', h: 'Ruslið hleðst upp í frumunni', x: 'Bortesómíb sest í beta-5-eininguna innst í próteasóminu og lokar henni. Þá brotnar IκB ekki niður og NF-κB kemst ekki inn í kjarnann til að halda frumunni á lífi. Gölluð prótein safnast líka fyrir. Mergæxlisfrumur þola þetta illa og fara í stýrðan frumudauða.', b: 'GG 1743; RD 91', r: ['bortbygg'], an: ['Próteasómið brýtur prótein', 'Fruman merkir prótein sem hún þarf ekki lengur og próteasómið klippir þau í búta. Meðal þeirra er IκB, sem heldur NF-κB föstu. NF-κB heldur æxlisfrumum á lífi.', 'GG 1743'], smatt: [['Raunveruleg bygging próteasóms úr mönnum með bortesómíbi. Aðeins sá hluti sem er nálægt lyfinu er sýndur, skorinn í tvennt.', ['bortbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'bortesomib', teg: 'ensim', skali: 0.9, y: 0, litir: ['#5f9478', '#1e3e30', '#a8ccb8'], n: ['Próteasóm', [-1.3, 1.6, 0.4], -60], inn: ['#ffd24a', 'Prótein'], ut: ['#7fe3c0', 'Peptíðbútar'], lyf: ['Bortesómíb', 40], fra: [-3, -1.3, 1.4], til: [3, -1.2, 1.4] },
  ahrif: [
    { id: 'mergur', n: 'Beinmergur', p: [0, 3.4, 0.8], hl: 80, lif: [], d: 8, m: 'Æxlisfrumur deyja', an: { h: 'Mergæxli', x: 'Í mergæxli skipta plasmafrumur sér stjórnlaust í beinmergnum. NF-κB er mjög virkt í þeim.', b: 'GG 1743; RD 729' }, med: { h: 'Með öðrum lyfjum', x: 'Með öðrum lyfjum hverfa öll merki um meinið hjá allt að 30% sjúklinga. Lyfið gerir æxlisfrumur líka viðkvæmari fyrir öðrum krabbameinslyfjum.', b: 'GG 1743' } },
    { id: 'eitlar', n: 'Eitlar', p: [0.4, 5.3, 0.55], hl: -80, lif: [], m: 'Líka í eitilfrumukrabbameini', med: { h: 'Mantle cell lymphoma', x: 'Lyfið er líka notað við þessu eitilfrumukrabbameini þegar það hefur komið aftur.', b: 'GG 1743' } },
  ],
  auka: [
    { id: 'blodflogur', n: 'Beinmergur', p: [0, 3.4, 0.8], tala: '28 af 100', h: 'Færri blóðflögur', x: 'Blóðið storknar verr. Færri hvít og rauð blóðkorn geta líka fylgt.', b: 'GG 1743' },
    { id: 'taugar', n: 'Dofi í fótum og höndum', p: LAERI, tala: '12 af 100', h: 'Taugaskemmd', x: 'Hún varir lengst af aukaverkununum. Hún er algengari hjá þeim sem hafa áður fengið taugaskemmd, til dæmis af sykursýki.', b: 'GG 1742, 1743' },
    { id: 'threyta', n: 'Allur líkaminn', p: [0.25, 3.8, 0.6], tala: '12 af 100', h: 'Þreyta og ógleði', x: 'Uppköst og niðurgangur eru líka algeng.', b: 'GG 1743' },
  ],
  spurn: [
    { q: 'Hvaða hluta próteasómsins lokar bortesómíb?', o: ['Beta-5-einingunni', 'Lokinu sem þekkir úbíkvítín', 'Alfa-hringnum', 'Hringnum sem snýr út'], x: 'Hún er í kjarna próteasómsins, 20S-hlutanum.', b: 'GG 1743' },
    { q: 'Hvers vegna kemst NF-κB ekki inn í kjarnann?', o: ['IκB brotnar ekki niður', 'Kjarninn lokast', 'NF-κB er brotið niður', 'Lyfið sest á NF-κB'], x: 'IκB heldur NF-κB föstu úti í frymi.', b: 'GG 1743' },
    { q: 'Við hvaða krabbameini er lyfið helst notað?', o: ['Mergæxli', 'Brjóstakrabbameini', 'Húðkrabbameini', 'Heilaæxli'], x: 'Mergæxli er mein í plasmafrumum.', b: 'GG 1743; RD 729' },
  ],
}
