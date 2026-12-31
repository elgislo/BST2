import { HOFUD, MAGI, MUNN } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { HJ, hjarta, munnur, SMA, THVAG } from '../gogn'

const LYF = '#5cf0b8', LAN = '#ff9430', LIFUR: [number, number, number] = [-0.6, 2.7, 0.75]

export const flukonazol: Lyfjagogn = {
  id: 'flukonazol', n: 'Flúkónazól', efni: 'Flúkónazól', serheiti: ['Diflucan'], flokkur: 'syking', lina: 'Sveppasýkingar, til dæmis í munni og leggöngum', litur: LYF,
  systur: [['Ítrakónazól', 'Vórikónazól', 'Klótrímasól', 'Míkónasól'], 'RD 363, 691; GG 1573'],
  ferd: [
    munnur('Lyfið er gleypt', 'Það er líka til sem dreypi í æð.'),
    { id: 'tharmar', n: 'Þarmar', h: 'Fer nær allt í blóðið', x: 'Hvorki matur né magasýra breyta því hve mikið kemst inn.', b: 'GG 1579', r: ['flulyfhvarf'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', hlut: 0.95, lif: SMA },
    hjarta(),
    { id: 'vefir', n: 'Vefir', h: 'Berst í alla vökva líkamans', x: 'Lyfið leysist í vatni. Jafnmikið verður af því í slími legganga og í blóðinu, og það kemst líka í mænuvökva.', b: 'GG 1580', r: ['fluslim'], vegur: 'vefir', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'nyru', n: 'Út aftur', h: 'Nýrun skila því í þvag', x: 'Magnið í blóði helmingast á 25 til 30 tímum. Þess vegna endist ein tafla í marga daga.', b: 'GG 1580', r: ['flulyfhvarf'], vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ensímið', g: 'vefur', sena: 'Ensimid', horn: { fra: [0.8, 0.8, 14.5], a: [0.4, 0, 0] }, ked: 'ens', h: 'Lyfið sest á járnið', x: 'Köfnunarefni í lyfinu binst járninu í ensíminu. Þá kemst lanósteról ekki að og sveppurinn getur ekki búið til ergósteról.', b: 'GG 1576; RD 693', r: ['flubygg'], an: ['Sveppurinn smíðar ergósteról', 'Ensímið tekur metýlhóp af lanósteróli. Það er eitt skref á leiðinni að ergósteróli, sem sveppurinn þarf í himnur sínar.', 'GG 1576; RD 691', ['fluheil']], lykill: [['#7d8ad0', 'Ensím í gersvepp'], [LAN, 'Lanósteról'], ['#ff5a78', 'Metýlhópur'], ['#d8303c', 'Hem með járni'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: [['Raunverulegt ensím úr gersvepp, skorið að framan. Leiðin sem sterólið fer er teiknuð. ', ['flubygg', 'fluheil']], ['Dýrafrumur nota kólesteról í stað ergósteróls.', []]] },
    { t: 'Himnan', g: 'vefur', sena: 'Himnan', horn: { fra: [0.8, 0.8, 14.5], a: [0.4, 0, 0] }, ked: 'him', h: 'Rangt steról í himnunni', x: 'Steról með metýlhóp safnast upp og raðast illa. Dælan í himnu safabólunnar þarf ergósteról og hægir á sér.', b: 'GG 1576', r: ['fluvatp'], an: ['Ergósteról heldur himnunni í lagi', 'Það gerir sama gagn í sveppum og kólesteról í okkur. Í safabólunni knýr ATP snúð sem dælir prótónum inn.', 'RD 691', ['fluvatp']], lykill: [['#e6bd2c', 'Ergósteról'], [LAN, 'Steról með metýlhóp', { medLyfi: true }], ['#4fbf92', 'Snúður'], ['#6f8fcf', 'Dælan'], ['#ff4a5a', 'Prótónur']], smatt: [['Raunveruleg prótónudæla úr gersvepp, skorin að framan. Hreyfingin er teiknuð og hægð. ', ['fludaela']], ['Fleira fer úrskeiðis: eitt sterólið sem verður til er eitrað fyrir sveppinn.', ['fluerg']]] },
    { t: 'Sveppurinn', g: 'vefur', sena: 'Sveppurinn', horn: { fra: [0.8, 0.8, 14.5], a: [0.4, 0, 0] }, ked: 'sve', h: 'Vöxturinn stöðvast', x: 'Lyfið hindrar vöxt en drepur sveppinn yfirleitt ekki. Hvít blóðkorn og flögnun þekjunnar sjá um að hreinsa hann burt.', b: 'GG 1576', r: ['fluvatp', 'fluslimhud'], an: ['Candida vex í þræði', 'Sveppurinn lifir oft á slímhúð án vandræða. Þegar varnir veikjast myndar hann þræði sem stinga sér í þekjuna. Eitur úr þeim kallar á daufkyrninga.', 'Ja 39; RD 690', ['fluslimhud', 'flueitur']], lykill: [['#c0d054', 'Candida'], ['#e8a8a4', 'Þekja'], ['#8a6ad0', 'Daufkyrningur'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: [['Stærðir og hraði eru ekki í réttum hlutföllum.', []]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    ens: [['Lanósteról fer inn í ensímið.', 'Járnið hjálpar til við að klippa metýlhóp af.', 'Sterólið fer aftur í himnuna.', 'Önnur ensím breyta því í ergósteról.'], ['Lyfið fer inn í ensímið.', 'Það binst járninu.', 'Lanósteról kemst ekki að.', 'Ergósteról hættir að myndast.']],
    him: [['Ergósteról raðast þétt í himnuna.', 'Dælan snýst.', 'Prótónur safnast í safabóluna.', 'Þar verður súrt og fruman dafnar.'], ['Steról með metýlhóp safnast upp.', 'Himnan raðast illa.', 'Dælan hægir á sér.', 'Fruman hættir að vaxa.']],
    sve: [['Varnir slímhúðar veikjast.', 'Candida fjölgar sér.', 'Þræðir vaxa niður í þekjuna.', 'Slímhúðin bólgnar.'], ['Sveppurinn hættir að vaxa.', 'Hvít blóðkorn ráðast á hann.', 'Þekjan flagnar af með sveppnum.', 'Slímhúðin jafnar sig.']],
  },
  ahrif: [
    { id: 'kyn', n: 'Leggöng', p: [0, -0.75, 0.85], hl: 80, sv: 'blettur', d: 8, m: 'Sýkingin kemur sjaldnar aftur', an: { h: 'Sveppurinn býr oft þar', x: '70 af 100 einkennalausum konum báru gersvepp að minnsta kosti einu sinni á ári.', r: ['fluber'] }, med: { h: '91 af 100 án sýkingar í stað 36', x: 'Konur með endurteknar sýkingar tóku lyfið eða lyfleysu vikulega í hálft ár. Hálfu ári eftir að því var hætt var munurinn minni, 43 á móti 22.', r: ['fluaftur'] } },
    { id: 'munnur', n: 'Munnur og kok', p: MUNN, hl: 90, sv: 'blettur', d: 8, m: 'Hvít skán hverfur', an: { h: 'Þruska er hvít skán', x: 'Hún kemur helst hjá þeim sem hafa veikar varnir eða anda að sér sterum.', b: 'RD 443, 690' }, med: { h: 'Slímhúðin hreinsast', x: 'Lyfið nær til munnsins bæði með blóði og munnvatni.', b: 'GG 1580' } },
    { id: 'blod', n: 'Blóð', p: HJ, hl: 90, lif: ['hjarta'], m: 'Færri alvarlegar sýkingar', an: { h: 'Hættulegt í blóði', x: 'Eftir beinmergsskipti eru varnirnar litlar. Þá getur Candida komist í blóð og líffæri.', b: 'RD 690' }, med: { h: '3 af 100 sýktust í stað 16', x: 'Fólk fékk lyfið eða lyfleysu eftir beinmergsskipti. Jafnmargir létust þó í hópunum tveimur.', r: ['flumergur'] } },
    { id: 'heili', n: 'Heilahimnur', p: [0.05, 7.4, 0.6], hl: 90, lif: ['heili'], m: 'Heldur sveppnum niðri', an: { h: 'Sveppur getur valdið heilahimnubólgu', x: 'Cryptococcus gerir það, einkum hjá fólki með alnæmi.', b: 'RD 691; GG 1580' }, med: { h: 'Lyfið nær í mænuvökvann', x: 'Þar verður styrkurinn 50 til 90% af því sem er í blóðinu. Annað sveppalyf er þó gefið fyrst.', b: 'GG 1580' } },
    { id: 'lifur', n: 'Lifur', p: LIFUR, hl: -90, lif: ['lifur'], m: 'Önnur lyf endast lengur', an: { h: 'Lifrin brýtur niður lyf', x: 'Það gera skyld ensím og það sem lyfið stöðvar í sveppnum.', b: 'RD 133, 134; GG 1576' }, med: { h: 'Lyfið hægir á CYP2C9 og CYP3A4', x: 'Hjá fólki á blóðþynningarlyfinu warfaríni voru líkur á blæðingu í meltingarvegi um tvöfaldar.', b: 'GG 1580', r: ['fluwarf'] } },
  ],
  auka: [
    { id: 'magi', n: 'Ógleði og magaverkir', p: MAGI, tala: '2 til 4 af 100', hopur: 'Fólk sem tók lyfið lengur en viku', h: 'Algengasta aukaverkunin', x: 'Sumir fá líka uppköst eða niðurgang.', b: 'GG 1580' },
    { id: 'hofud', n: 'Höfuðverkur', p: HOFUD, tala: 'Um 2 af 100', hopur: 'Fólk sem tók lyfið lengur en viku', h: 'Gengur yfir', x: 'Hann er algengari af töflum en af kremi í leggöng.', b: 'GG 1580', r: ['flucochrane'] },
    { id: 'utbrot', n: 'Útbrot', p: [-0.75, 4.35, 0.75], tala: 'Um 2 af 100', hopur: 'Fólk sem tók lyfið lengur en viku', h: 'Oftast væg', x: 'Örsjaldan verða þau alvarleg með blöðrum og sárum á slímhúð. Það er kallað Stevens-Johnson-heilkenni.', b: 'GG 1580' },
    { id: 'har', n: 'Hárlos', p: [0, 7.8, 0.2], tala: 'Tíðni ekki þekkt', h: 'Eftir langa notkun', x: 'Hárið vex aftur þegar lyfinu er hætt.', b: 'GG 1580' },
    { id: 'lifur', n: 'Lifrarskaði', p: LIFUR, kort: 'lifur', tala: 'Um 2 af 1000 á ári', hopur: 'Fólk á sveppalyfi í töflum', rh: ['flulifur'], alv: true, h: 'Alvarlegur en sjaldgæfur', x: 'Lifrargildi í blóði hækka oftar en það, hjá um 13 af 1000 á ári.', b: 'GG 1580', r: ['flulifur'] },
    { id: 'medganga', n: 'Á meðgöngu', p: [0, 0.2, 0.9], tala: 'Um 1,6 sinnum meiri líkur á fósturláti', alv: true, h: 'Fósturlát eru algengari', x: 'Rannsóknirnar bera saman hópa og sanna ekki að lyfið sé orsökin. Gallar á stoðkerfi barns voru 52 af 10.000 í stað 37.', b: 'GG 1580', r: ['flumed', 'flustod'] },
    { id: 'takttruflun', n: 'Hjartsláttartruflun', p: HJ, tala: 'Örfá tilfelli', alv: true, h: 'QT-bilið lengist', x: 'Þetta hefur komið fyrir hjá mikið veiku fólki á stórum skömmtum.', r: ['fluqt'] },
    { id: 'onaemi', n: 'Ónæmir sveppir', p: MUNN, kort: 'munnur', tala: 'Um 14 af 100 Candida-stofnum', hopur: 'Sýni úr blóði í eftirliti Alþjóðaheilbrigðismálastofnunar, ónæm fyrir minnst einu sveppalyfi', rh: ['fluonaemi'], h: 'Sveppurinn verst', x: 'Hann breytir ensíminu eða dælir lyfinu út. Sumar tegundir þola lyfið frá náttúrunnar hendi.', b: 'GG 1576, 1580', r: ['fluonaemi'] },
  ],
  spurn: [
    { q: 'Hvað stöðvar flúkónazól?', o: ['Smíði ergósteróls', 'Smíði frumuveggjar', 'Afritun DNA', 'Netkorn sveppsins'], x: 'Það sest á járnið í ensími sem vinnur úr lanósteróli.', b: 'GG 1576; RD 693', r: ['flubygg'] },
    { q: 'Hvaða steról er í frumuhimnum fólks í stað ergósteróls?', o: ['Kólesteról', 'Lanósteról', 'Kortisól', 'Estrógen'], x: 'Þessi munur gerir sveppalyfjum kleift að hitta sveppinn.', b: 'RD 691' },
    { q: 'Hvað gerir ergósteról fyrir dæluna í safabólunni?', o: ['Dælan þarf það til að starfa', 'Það er eldsneyti hennar', 'Það lokar henni', 'Það flytur hana út úr frumunni'], x: 'Án þess dælir hún færri prótónum og safabólan súrnar síður.', r: ['fluvatp'] },
    { q: 'Hvers vegna getur warfarín orðið sterkara með flúkónazóli?', o: ['Lifrin brýtur það hægar niður', 'Lyfin eru sama efnið', 'Warfarín er sveppalyf', 'Nýrun hætta að sía'], x: 'Lyfið hægir á ensíminu CYP2C9.', b: 'GG 1580', r: ['fluwarf'] },
  ],
}
