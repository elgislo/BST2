import { ENNI, HOFUD, MAGI, MUNN } from '../aukaverkanir'
import { adhd, AEAN, AMF, athygli, DOP, FERJA, gedrof, HJAN, HJARTALANGT, JON, LYS, LYST, LYSTARLEYSI, svefn, THURR } from '../efni/adhd'
import type { Lyfjagogn } from '../gerd'
import { HJ, hjarta, munnur, SMA, THVAG } from '../gogn'

const FULLORDNIR = '159 fullorðnir með ADHD, í 10 vikur.'

export const elvanse: Lyfjagogn = {
  id: 'elvanse', n: 'Elvanse', efni: 'Lísdexamfetamín', serheiti: ['Vyvanse'], flokkur: 'heili', lina: 'ADHD', litur: '#ffd24a', virkt: 'Dexamfetamín',
  ferd: [
    munnur('Hylkið er gleypt', 'Vélindað ýtir hylkinu niður í maga með bylgjusamdrætti. Í því er lísdexamfetamín, óvirkt forlyf.', ['wigal']),
    { id: 'tharmar', n: 'Þarmar', h: 'Flutningsprótein sækir forlyfið', x: 'Forlyfið er tekið upp úr smáþörmunum með virkum flutningi. Líklega sér peptíðferjan PEPT1 um það. Mest er af forlyfinu í blóði eftir 1 til 2 tíma.', r: ['childress'], vegur: 'tharmar', fra: 'forlyf', til: 'forlyf', lif: SMA },
    { id: 'lifur', n: 'Blóðið', h: 'Rauðu blóðkornin kveikja á lyfinu', x: 'Forlyfið berst með portæð og lifur út í blóðrásina. Ensím í rauðum blóðkornum klippa lýsínið af og þá losnar dexamfetamín, virka efnið. Forlyfið helmingast á innan við klukkustund.', b: '396', r: ['childress', 'pennick13'], vegur: 'lifur', fra: 'forlyf', til: 'virkt', hlut: 0.85, lif: ['lifur'] },
    hjarta(),
    { id: 'heili', n: 'Heili', h: 'Virka efnið kemst inn', x: 'Forlyfið kemst illa yfir blóð-heila-þröskuldinn. Dexamfetamínið sem losnaði í blóðinu kemst hins vegar inn í heilann og að taugamótunum.', b: '245', r: ['childress'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'nyru', n: 'Nýru', h: 'Sýrustig þvagsins skiptir máli', x: 'Lifrin brýtur hluta af dexamfetamíninu niður. Um 30 til 40% fara óbreytt í þvag við venjulegt sýrustig. Það gengur hraðar í súru þvagi og hægar í basísku. Helmingunartíminn er 9 til 11 tímar.', r: ['childress'], vegur: 'nyru', fra: 'virkt', til: 'ovirkt', hlut: 0.65, lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Forlyfið', g: 'vefur', sena: 'Forlyfid', horn: { fra: [0.6, 0.4, 13.5], a: [0.4, 0, 0] }, h: 'Klippt í blóðinu', x: 'Ensím í rauðu blóðkorni klippir lýsínið af með hjálp vatns. Eftir verður dexamfetamín, og það er virka efnið.', r: ['pennick13', 'kammerer'], an: ['Lyfið er gleypt óvirkt', 'Elvanse inniheldur lísdexamfetamín. Það er dexamfetamín sem er fast við amínósýruna lýsín. Í þessu formi er það óvirkt.', undefined, ['wigal', 'kammerer']], rofi: ['Heilt', 'Klippa'], lykill: [[LYS, 'Lýsín'], [AMF, 'Dexamfetamín']], smatt: 'Raunveruleg lögun sameindarinnar. Vetni er sleppt og ensímið er einfaldað.' },
    { t: 'Taugamótin', g: 'vefur', sena: 'Mot', horn: { fra: [1.5, 2.4, 15], a: [0.2, 0.55, 0] }, ked: 'amf', h: 'Dópamín flæðir út um ferjurnar', x: 'Dópamín flæðir út þótt ekkert taugaboð komi. Lyfið hægir líka á endurupptökunni. Þetta er annað en Concerta gerir, sem lokar bara ferjunum.', r: ['delapena', 'sitte', 'childress'], an: ['Venjuleg endurupptaka', 'Dópamín tekur þátt í tilfinningum, ánægju og stjórn vöðva. Endurupptakan ræður hve lengi hvert boð varir.', '234, 235'], endurtaka: true, lykill: [[DOP, 'Dópamín'], [FERJA, 'Ferja'], [AMF, 'Dexamfetamín', { medLyfi: true, tigull: true }]] },
    { t: 'Ferjan', g: 'vefur', sena: 'Ferjan', horn: { fra: [1.6, 0.4, 13], a: [0.6, -0.5, 0] }, h: 'Lyfið inn, dópamín út', x: 'Dexamfetamín sest á sama stað í ferjunni og dópamín og er flutt inn. Dópamín fer þá öfuga leið út. Lyfið binst líka noradrenalínferjunni.', r: ['wang15', 'sitte', 'delapena'], an: ['Dópamínferjan', 'Próteinið situr í himnu símahnúðsins. Það flytur dópamín inn með hjálp natríumjóna.', undefined, ['wang13']], lykill: [[DOP, 'Dópamín'], [AMF, 'Dexamfetamín'], [JON, 'Jónir']], smatt: 'Raunveruleg bygging ferjunnar, skorin í tvennt. Ferð efnanna er einfölduð.' },
    { t: 'Heilinn', g: 'heili' }, { t: 'Áhrifin', g: 'ahrif' },
    { t: 'Dagurinn', g: 'timi', h: 'Einn dagur með Elvanse', hluti: 'Blodferill', timi: { eining: 'klukka', bil: [
      { fra: 0, x: 'Hylkið er gleypt klukkan 8. Fyrst er mest af óvirka forlyfinu í blóðinu.', r: ['ermer'], lysa: [{ id: 'heili', texti: 'Forlyfið er að klippast', hlid: 120 }] },
      { fra: 2, x: 'Í rannsókn á fullorðnum mældust áhrif frá 2 til 14 tímum eftir inntöku. Dexamfetamín er mest í blóði eftir 3 til 5 tíma.', r: ['wigal', 'pennick13'], lysa: [{ id: 'heili', texti: 'Betri athygli', hlid: 120 }, { id: 'hjarta', texti: 'Púls hækkar lítillega', hlid: 120 }, { id: 'magi', texti: 'Minni matarlyst', hlid: 120 }] },
      { fra: 14.5, x: 'Dexamfetamín helmingast á 9 til 10 tímum, svo eitthvað er enn í blóðinu um kvöldið. Svefnvandi er þekkt aukaverkun.', r: ['pennick13', 'coghill'], lysa: [{ id: 'heili', texti: 'Áhrifin dvína', hlid: 120 }] },
    ] }, smatt: [['Lögun ferlanna er einfölduð. Minni matarlyst sást hjá 25 til 39% og svefnvandi hjá 11 til 19% í stuttum rannsóknum.', ['coghill']], ['Hægt er að misnota lyfið þótt það sé forlyf.', ['kammerer']]] },
  ],
  brautir: adhd(false),
  kedjur: {
    amf: [['Boð kemur niður símann.', 'Dópamín losnar og sest á viðtaka.', 'Ferjur sækja dópamínið aftur.', 'Boðið stöðvast.'], ['Lyfið kemst inn í símahnúðinn.', 'Dópamín safnast upp þar inni, utan við blöðrurnar.', 'Ferjurnar snúast við og dópamín flæðir út.', 'Næsta taugafruma fær sterkara boð.']],
  },
  ahrif: [
    athygli(['arnsten', 'wigal']), svefn,
    { id: 'munnur', n: 'Munnur', p: [0.3, 6, 0.6], hl: 100, lif: ['munnvatn', 'tunga'], m: 'Munnþurrkur', med: { h: 'Munnurinn þornar', x: 'Munnþurrkur var meðal algengustu aukaverkana í rannsókn á fullorðnum.', r: ['wigal'] } },
    { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 110, lif: ['hjarta'], m: 'Púls hækkar lítillega', an: HJAN, med: { h: 'Hjartað slær aðeins hraðar', x: 'Púls hækkar lítillega að meðaltali. Amfetamín eykur noradrenalín, boðefnið sem hraðar hjartslættinum.', b: '272', r: ['coghill', 'childress'] } },
    { id: 'aedar', n: 'Æðar', p: [-0.45, 3.2, 0.2], hl: -90, sv: 'aedar', d: 11, m: 'Þrýstingur hækkar lítillega', an: AEAN, med: { h: 'Blóðþrýstingur hækkar lítillega', x: 'Meðalhækkunin er lítil í rannsóknum.', r: ['coghill'] } },
    { id: 'lyst', n: 'Matarlyst', p: [0.85, 2.6, 0.5], hl: 100, lif: ['magi'], m: 'Minni matarlyst', an: LYST, med: { h: 'Minni matarlyst', x: 'Þetta er ein algengasta aukaverkunin og sást hjá 25 til 39% í stuttum rannsóknum.', r: ['coghill'] } },
  ],
  auka: [
    { id: 'lyst', n: 'Minni matarlyst', p: MAGI, ley: 6, lyf: 33, hopur: FULLORDNIR, rh: ['adler13'], ...LYSTARLEYSI('Dexamfetamín'), yfir: 'Hjá börnum og unglingum varði lystarleysið oft lengi. Miðgildið var 169 dagar.', ry: ['coghill17'] },
    { id: 'munnur', n: 'Munnþurrkur', p: MUNN, ley: 8, lyf: 32, hopur: FULLORDNIR, rh: ['adler13'], ...THURR('Dexamfetamín') },
    { id: 'hofud', n: 'Höfuðverkur', p: HOFUD, ley: 3, lyf: 25, hopur: FULLORDNIR, rh: ['adler13'], h: 'Miklu algengari en á lyfleysu', x: 'Fjórði hver fékk höfuðverk á lyfinu en aðeins þrír af hverjum 100 á gervilyfi. Rannsóknin svarar ekki af hverju.', r: ['adler13'], yfir: 'Oftast fljótt. Hjá börnum og unglingum varði hann í 2 daga að miðgildi.', ry: ['coghill17'] },
    { id: 'eird', n: 'Eirðarleysi', p: [0, 3.8, 0.9], ley: 0, lyf: 13, hopur: FULLORDNIR, rh: ['adler13'], h: 'Líkaminn er í viðbragðsstöðu', x: 'Noradrenalín vekur og undirbýr líkamann fyrir átök. Þegar það eykst getur fólki fundist það vera á iði.', b: '234, 272' },
    { id: 'svefn', n: 'Svefnleysi', p: ENNI, ley: 4, lyf: 13, hopur: FULLORDNIR, rh: ['adler13'], h: 'Vakan er hluti af verkuninni', x: 'Lyfið eykur noradrenalín, sem á þátt í að halda þér vakandi. Dexamfetamín er enn í blóðinu um kvöldið.', b: '234', r: ['pennick13'], yfir: 'Hjá börnum og unglingum varði svefnleysið í um 43 daga að miðgildi.', ry: ['coghill17'] },
    { id: 'pirr', n: 'Pirringur', p: HOFUD, ley: 4, lyf: 10, hopur: FULLORDNIR, rh: ['adler13'], h: 'Boðefnin stýra líka skapinu', x: 'Dópamín tekur þátt í tilfinningum. Lyfið breytir því ekki bara í brautum athyglinnar.', b: '235' },
    gedrof(2, 'amfetamínlyfjum'), HJARTALANGT,
  ],
  spurn: [
    { q: 'Hvar verður Elvanse að virku lyfi?', o: ['Í rauðum blóðkornum', 'Í heilanum', 'Í nýrunum', 'Í munninum'], x: 'Ensím í blóðkornunum klippir lýsín af og dexamfetamín verður eftir.', r: ['pennick13', 'kammerer'] },
    { q: 'Hvað er forlyf?', o: ['Óvirkt efni sem líkaminn breytir í virkt lyf', 'Lyf sem er tekið á undan öðru lyfi', 'Lyf sem er enn í rannsókn', 'Lyf án aukaverkana'], x: 'Lísdexamfetamín er dæmi. Það verður fyrst virkt þegar lýsín er klippt af.', r: ['wigal'] },
    { q: 'Hvernig er verkun metýlfenídats og dexamfetamíns á dópamínferjuna ólík?', o: ['Metýlfenídat lokar henni en dexamfetamín snýr henni við', 'Metýlfenídat snýr henni við en dexamfetamín brýtur hana niður', 'Bæði örva dópamínviðtaka beint', 'Dexamfetamín hefur engin áhrif á hana'], x: 'Útkoman er meira dópamín í taugamótabilinu í báðum tilvikum.', r: ['delapena', 'sitte'] },
  ],
}
