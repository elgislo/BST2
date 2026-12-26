import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#8a52c4', 'Æxlisfruma'], ['#ff4ab0', 'M-prótein'], ['#d87848', 'Beinátfruma'], ['#cdb890', 'Bein'], ['#c08a38', 'Próteintappi í nýra']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const mergaexli: Sjukdomur = {
  id: 'mergaexli', n: 'Mergæxli', flokkur: 'krabbi', lina: 'Plasmafrumur fjölga sér í beinmerg og beinin gisna', litur: '#b07ae0', leit: 'mergæxli mergfrumuæxli multiple myeloma mgus smoldering mallandi mergæxli plasmafrumur m-prótein bence jones crab blóðkrabbamein góðkynja einstofna mótefnahækkun blóðskimun',
  hvar: {
    h: 'Í merg um alla beinagrindina', x: 'Þetta er krabbamein í plasmafrumum, frumunum sem búa til mótefni. Miðgildi aldurs við greiningu er um sjötugt. Smelltu á stað.', b: 'Ro 437; 420',
    stadir: [
      { id: 'hryggur', n: 'Hryggur', p: [0.05, 2.2, -0.2], hl: 95, sv: 'blettur', d: 9, m: 'Beinin gisna', an: { h: 'Rauður mergur í hverjum lið', x: 'Þar verða blóðfrumurnar til.', b: '114, 335' }, med: { h: 'Göt og samfallsbrot', x: 'Hryggjarliðir, rif, höfuðkúpa og mjaðmagrind verða oftast fyrir þessu.', b: 'Ro 438' } },
      { id: 'nyru', n: 'Nýru', p: [0.75, 1.8, 0.1], hl: 95, lif: ['nyru'], d: 10, m: 'Pípurnar stíflast', an: { h: 'Sía blóðið', x: 'Heil mótefni eru of stór til að fara í gegn.', b: '510' }, med: { h: 'Prótein skemmir pípurnar', x: 'Stakar léttar keðjur síast út og kekkjast. Allt að helmingur fær skerta nýrnastarfsemi.', b: 'Ro 437, 439' } },
      { id: 'blod', n: 'Blóðið', p: [0.55, 3.5, 0.45], hl: 90, sv: 'blettur', d: 9, m: 'Of mikið af einu mótefni', an: { h: 'Mótefni af mörgum gerðum', x: 'Hver stofn plasmafrumna býr til sína gerð.', b: '416, 420' }, med: { h: 'Mikið prótein en lítil vörn', x: 'Mótefnin frá æxlinu eru öll eins. Hinum fækkar og sýkingar verða tíðari.', b: 'Ro 438' } },
    ],
  },
  bilun: {
    sena: 'Mergaexli', horn: HORN, lykill: LYKILL,
    heil: { h: 'Fáar plasmafrumur, sterkt bein', x: 'Mótefnin í blóðinu eru af mörgum gerðum og línan á mælinum hækkar þar í breiðri bungu.', b: 'Ro 437; 416' },
    sjuk: { h: 'Einn stofn fyllir merginn', x: 'Frumurnar senda boð til beinátfrumna sem éta göt í beinið. Eins mótefni koma fram sem mjór toppur.', b: 'Ro 438, 439' },
  },
  framvinda: {
    sena: 'Mergaexli', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Blandaður mergur', x: 'Plasmafrumur eru innan um aðrar blóðfrumur í mergnum.', b: '335, 420' },
      { n: 'Forstig', h: 'Góðkynja einstofna mótefnahækkun', x: 'Lítill stofn býr til M-prótein en skaðar ekkert. Um 1% fólks á þessu stigi fær sjúkdóm á hverju ári.', b: 'Ro 438' },
      { n: 'Mallandi', h: 'Mallandi mergæxli', x: 'Æxlisfrumur eru orðnar 10 til 60% af mergnum en engin líffæri hafa skaðast.', r: ['mm_island'] },
      { n: 'Virkt', h: 'Bein, blóð og nýru skaðast', x: 'Beinátfrumur éta göt og kalk fer út í blóðið. Rauðkornum fækkar og prótein stíflar nýrnapíplur.', b: 'Ro 438, 439', r: ['mm_yfir'] },
      { n: 'Brot', h: 'Hryggjarliður fellur saman', x: 'Beinið þolir ekki venjulegt álag. Brotið getur þrýst á mænuna og það er bráðatilvik.', b: 'Ro 438, 439' },
    ],
    smatt: 'Flestir með forstigið fá aldrei mergæxli. Á Íslandi var fólki fæddu fyrir 1976 boðin skimun fyrir því og rúmlega 80 þúsund samþykktu þátttöku. Mallandi mergæxli fannst hjá um 0,5% þeirra sem voru skimaðir. Skyndilegt máttleysi eða dofi í fótum með bakverk þarf hjálp strax.',
  },
  einkenni: [
    { id: 'verkur', n: 'Verkur í baki eða rifjum', p: [0.05, 2.4, 0.4], x: 'Beinskemmdir sjást hjá um 79% við greiningu.', kedja: ['Beinið brotnar eða gefur eftir.', 'Beinátfrumur éta göt í það.', 'Æxlisfrumur senda þeim boð.'], b: 'Ro 438, 439', r: ['mm_jama'] },
    { id: 'threyta', n: 'Þreyta og mæði', p: [0.1, 7.2, 0.7], x: 'Um 73% eru með blóðleysi við greiningu.', kedja: ['Vefir fá minna súrefni.', 'Rauðkornum fækkar.', 'Æxlisfrumur þrengja að blóðmyndun í mergnum.'], b: 'Ro 439', r: ['mm_jama'] },
    { id: 'syking', n: 'Endurteknar sýkingar', p: [0.45, 3.8, 0.6], x: 'Til dæmis lungnabólga og þvagfærasýkingar.', kedja: ['Bakteríur mæta lítilli mótstöðu.', 'Heilbrigð mótefni eru fá.', 'Æxlið truflar venjulegar plasmafrumur.'], b: 'Ro 438, 439' },
    { id: 'thorsti', n: 'Þorsti, hægðatregða og rugl', p: [0.15, 1.2, 0.8], x: 'Merki um of mikið kalsíum í blóði.', kedja: ['Kalsíum hækkar í blóðinu.', 'Beinið leysist upp hraðar en það myndast.', 'Beinátfrumur eru of virkar.'], b: 'Ro 439, 737' },
  ],
  maeling: {
    h: 'Hvernig finnst það?', x: 'Leitað er að einstofna mótefni, æxlisfrumum í merg og skaða á líffærum.', b: 'Ro 439', r: ['mm_yfir'],
    lidir: [
      { id: 'rafdr', n: 'Rafdráttur próteina', heil: 'Breið og lág bunga þar sem mótefnin eru.', x: 'M-prótein sést sem mjór og hár toppur. Það finnst í blóði eða þvagi hjá um 99%.', b: 'Ro 439', s: 0.75 },
      { id: 'mergsyni', n: 'Mergsýni', heil: 'Plasmafrumur eru undir 10%.', x: 'Miðað er við að minnsta kosti 10% æxlisfrumur og merki um skaða, eða að minnsta kosti 60%.', r: ['mm_yfir'], s: 0.75 },
      { id: 'mynd', n: 'Mynd af beinagrind', heil: 'Bein án gata.', x: 'Götin eru skörp og líta út eins og þau hafi verið stönsuð út.', b: 'Ro 439', r: ['mm_jama'], s: 0.75 },
      { id: 'blod', n: 'Blóðprufa', heil: 'Eðlilegt blóðrauða, kalsíum og kreatínín.', x: 'Lágt blóðrauða, hátt kalsíum og hátt kreatínín benda til skaða.', b: 'Ro 439', r: ['mm_jama'], s: 1 },
    ],
  },
  kedja: ['Stofn plasmafrumna fjölgar sér í mergnum', 'Beinátfrumur fá boð og éta göt', 'M-prótein og léttar keðjur safnast fyrir', 'Brot, blóðleysi og nýrnaskaði'],
  lyf: [],
  inngrip: [
    { id: 'bortezomib', n: 'Bortezómíb', hlekkur: 0, an: 3, med: 5, h: 'Próteinrusl hleðst upp', x: 'Lyfið stöðvar próteasómið sem klippir niður ónýt prótein. Plasmafrumur búa til mikið af próteini og þola það illa. Dofi í höndum og fótum er þekkt aukaverkun.', b: 'GG 1743; RD 729' },
    { id: 'lena', n: 'Lenalídómíð', hlekkur: 0, an: 3, med: 6, h: 'Tvö lykilprótein eyðast', x: 'Fruman merkir óvart próteinin IKZF1 og IKZF3 til eyðingar en án þeirra getur hún ekki vaxið. Lyfið er skylt talídómíði sem olli fósturskaða.', b: 'GG 1742; Ro 440', r: ['mm_lena'] },
    { id: 'dara', n: 'Daratúmúmab', hlekkur: 0, an: 3, med: 7, h: 'Mótefni merkir frumurnar', x: 'Það sest á CD38 á yfirborði þeirra. Eftir fjögur ár hafði sjúkdómurinn ekki versnað hjá 84% þegar því var bætt við þrjú önnur lyf, en 68% án þess.', r: ['mm_perseus'] },
    { id: 'skipti', n: 'Háskammtalyf og eigin stofnfrumur', hlekkur: 0, an: 3, med: 8, h: 'Mergurinn hreinsaður og byggður upp', x: 'Stofnfrumum er safnað fyrst og þeim skilað eftir lyfin. Sjúkdómnum var haldið niðri í 50 mánuði í stað 36, en fólk lifði ekki marktækt lengur.', r: ['mm_skipti'] },
    { id: 'zol', n: 'Beinverndandi lyf', hlekkur: 1, an: 3, med: 9, h: 'Beinátfrumurnar hægja á sér', x: 'Zóledrónsýra sest í beinið og hemur frumurnar sem éta það. Drep í kjálka er sjaldgæf aukaverkun og kom fram hjá um 4%.', b: 'RD 476', r: ['mm_zol'] },
    { id: 'cart', n: 'CAR-T-meðferð', hlekkur: 0, an: 3, med: 10, h: 'Eigin T-frumur fá nýjan viðtaka', x: 'Viðtakinn þekkir BCMA á æxlisfrumunum. Hætta á versnun eða dauða var um 74% minni en af annarri meðferð eftir að lenalídómíð hætti að virka.', b: 'Ja 723', r: ['mm_cart'] },
  ],
  spurn: [
    { q: 'Hvaða frumur mynda mergæxli?', o: ['Plasmafrumur', 'Beinátfrumur', 'Rauðkorn', 'T-frumur'], x: 'Þær eiga að búa til mótefni gegn sýklum.', b: 'Ro 437; 420' },
    { q: 'Hvers vegna koma göt í beinin?', o: ['Beinátfrumur fá boð um að brjóta meira niður', 'Æxlisfrumur naga beinið sjálfar', 'Kalsíum vantar í fæðuna', 'Blóðið hættir að renna um beinið'], x: 'Boðin auka RANK-bindil sem örvar beinátfrumur.', b: 'Ro 438' },
    { q: 'Af hverju fjölgar sýkingum þó mikið sé af mótefnum?', o: ['Mótefnin eru öll eins og heilbrigðum fækkar', 'Mótefnin eru of stór', 'Mótefnin eyða hvítum blóðkornum', 'Sýklar nærast á mótefnum'], x: 'Magnið er mikið en vörnin lítil.', b: 'Ro 438' },
    { q: 'Hvað gerist hjá flestum með forstigið?', o: ['Þeir fá aldrei mergæxli', 'Þeir fá mergæxli innan árs', 'Þeir þurfa strax lyf', 'Beinin brotna'], x: 'Um 1% á ári fær sjúkdóm.', b: 'Ro 438' },
  ],
  visb: ['Sjötugur maður er með bakverk sem lagast ekki við hvíld.', 'Hann er blóðlaus og hefur fengið lungnabólgu tvisvar.', 'Kalsíum í blóði er of hátt.', 'Rafdráttur sýnir mjóan og háan topp.'],
}
