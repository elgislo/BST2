import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#f0d08a', 'Mýli'], ['#d9a6d8', 'Taugasími'], ['#fff08a', 'Taugaboð'], ['#6fc4f0', 'T-fruma'], ['#ff9a5a', 'Átfruma'], ['#9fb8a0', 'Ör']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1.3, 0.8, 14], a: [0.45, 0, 0] }
export const ms: Sjukdomur = {
  id: 'ms', n: 'MS', flokkur: 'heili', lina: 'Ónæmiskerfið skemmir mýlið', litur: '#f0d08a', leit: 'multiple sclerosis heila- og mænusigg mýli myelin',
  hvar: {
    h: 'Blettir hér og þar', x: 'Ónæmiskerfið ræðst á mýlið í heila og mænu. Einkennin fara eftir því hvar bletturinn er. Smelltu á stað.', b: '235; Ro 833',
    stadir: [
      { id: 'heili', n: 'Heili', p: [0.3, 7.4, 0.5], hl: 90, lif: ['heili'], m: 'Blettir í hvíta efninu', an: { h: 'Mýlið hraðar boðum', x: 'Hvíta efnið er taugasímar með mýli. Boðið stekkur á milli hnúta og fer því hratt.', b: '231, 232' }, med: { h: 'Oft við heilahólfin', x: 'Blettirnir eru skýrt afmarkaðir. Oft eru þeir fleiri en einkennin gefa til kynna.', b: 'Ro 833, 834' } },
      { id: 'auga', n: 'Sjóntaug', p: [-0.27, 6.78, 0.85], hl: -90, sv: 'blettur', d: 8, m: 'Sjónin truflast', an: { h: 'Boð frá auga til heila', x: 'Sjóntaugin flytur boð frá sjónhimnunni.', b: '260' }, med: { h: 'Algengur staður', x: 'Blettir myndast oft í sjóntaugum. Þá getur sjónin versnað á öðru auga.', b: 'Ro 833' } },
      { id: 'maena', n: 'Mæna', p: [0, 4.6, -0.2], hl: 100, sv: 'taugar', m: 'Dofi og máttleysi', an: { h: 'Brautir upp og niður', x: 'Skynboð fara upp mænuna og hreyfiboð niður.', b: '235' }, med: { h: 'Boðin hægja á sér', x: 'Skemmd í mænu getur valdið dofa eða máttleysi neðan við hana.', b: '235; Ro 833' } },
    ],
  },
  bilun: {
    sena: 'Taugasimi', horn: HORN, lykill: LYKILL,
    heil: { h: 'Boðið stekkur áfram', x: 'Mýlið einangrar símann. Boðið endurnýjast aðeins í hnútunum á milli og fer því hratt.', b: 'Gu 68' },
    sjuk: { h: 'Boðið silast yfir skemmdina', x: 'T-frumur ráðast inn og átfrumur éta mýlið. Þar sem það vantar hægist á boðinu eða það stöðvast.', b: '235; Ro 833' },
  },
  framvinda: {
    sena: 'Taugasimi', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Heilt mýli', x: 'Boðin berast hratt eftir símanum.', b: 'Gu 68' },
      { n: 'Árásin hefst', h: 'T-frumur komast inn', x: 'Þær þekkja mýli ranglega sem framandi. Oft liggur bólgan í kringum litla bláæð.', b: 'Ro 833' },
      { n: 'Kast', h: 'Mýlið brotnar niður', x: 'Einkenni koma á dögum: dofi, máttleysi eða tvísýni.', b: '235; Ro 833' },
      { n: 'Hlé', h: 'Bólgan hjaðnar', x: 'Einkennin ganga til baka að hluta eða öllu leyti. Stjarnfrumur mynda ör þar sem mýlið var.', b: '235; Ro 833' },
      { n: 'Skaði safnast', h: 'Símarnir skemmast líka', x: 'Hvert kast getur skilið eitthvað eftir. Smám saman tapast færni þótt köstunum fækki.', b: 'Ro 832, 833' },
    ],
    smatt: 'Hér er sýnd algengasta gerðin, með köstum og hléum. Gangurinn er mjög misjafn og erfitt er að spá fyrir um næsta kast.',
  },
  einkenni: [
    { id: 'sjon', n: 'Tvísýni eða þokusýn', p: [-0.27, 6.78, 0.85], x: 'Oft meðal fyrstu einkenna.', kedja: ['Boð frá auga eða til augnvöðva seinka.', 'Mýli vantar í sjóntaug eða heilastofni.', 'T-frumur og átfrumur brutu það niður.'], b: '235; Ro 833' },
    { id: 'mattur', n: 'Þungir vöðvar', p: [1, -4.9, 0.3], x: 'Fóturinn hlýðir illa og þreytist fljótt.', kedja: ['Boðin til vöðvans berast hægt eða alls ekki.', 'Bletturinn er á braut niður mænuna.', 'Ónæmiskerfið réðst á mýlið þar.'], b: '235; Ro 833' },
    { id: 'dofi', n: 'Dofi', p: [2.88, -1.35, 0.45], x: 'Undarleg tilfinning, náladofi eða dofi.', kedja: ['Skynboðin brenglast á leiðinni.', 'Mýli vantar á braut upp til heilans.', 'Bólga er í hvíta efninu.'], b: '235' },
    { id: 'kost', n: 'Kemur og fer', p: [0.3, 7.4, 0.5], x: 'Köst með hléum á milli, oft með eins eða tveggja ára bili.', kedja: ['Boðin komast aftur um símann.', 'Bólgan hjaðnar af sjálfu sér.', 'Ný árás getur hafist á öðrum stað.'], b: '235; Ro 833' },
  ],
  maeling: {
    h: 'Hvernig finnast blettirnir?', x: 'Þeir þurfa að sjást á fleiri en einum stað og tíma.', b: '235; Ro 832, 834',
    lidir: [
      { id: 'mri', n: 'Segulómun', heil: 'Hvíta efnið er jafnt á litinn.', x: 'Margir blettir sjást í hvítu efni heila og mænu. Þeir koma og fara oftar en einkennin.', b: '235; Ro 834', s: 0.5 },
      { id: 'vokvi', n: 'Mænuvökvi', heil: 'Lítið er af próteini og mótefnum.', x: 'Aðeins meira prótein og hærra hlutfall mótefna. Þau raðast oftast í fáar skýrar rendur í rafdrætti.', b: 'Ro 834', s: 0.5 },
    ],
  },
  kedja: ['Eitilfrumur fara út í blóðið', 'T-frumur komast inn í heila og mænu', 'Mýlið skemmist', 'Boðin hægja á sér'],
  lyf: [{ id: 'fingolimod', skref: 'Eitillinn', hlekkur: 0 }, { id: 'okrelizumab', skref: 'Drápið', hlekkur: 0 }, { id: 'interferonbeta', skref: 'Æðaveggurinn', hlekkur: 1 }, { id: 'dimetylfumarat', skref: 'Taugin', hlekkur: 2 }],
  spurn: [
    { q: 'Hvað skemmist fyrst og fremst í MS?', o: ['Mýlið í heila og mænu', 'Vöðvafrumurnar', 'Mýlið í úttaugum', 'Æðar heilans'], x: 'Úttaugar hafa mýli úr annarri frumugerð og sleppa.', b: '235; Ro 832, 833' },
    { q: 'Hvers vegna hægist á boðum þegar mýlið vantar?', o: ['Boðið getur ekki lengur stokkið milli hnúta', 'Síminn styttist', 'Taugaboðefnið klárast', 'Blóðið kólnar'], x: 'Stökkleiðni byggist á því að síminn sé einangraður á milli hnúta.', b: '231, 235' },
    { q: 'Hverjir fá oftast MS?', o: ['Fólk á milli tvítugs og fertugs', 'Börn undir tíu ára', 'Fólk yfir áttrætt', 'Aðeins karlar'], x: 'Konur fá sjúkdóminn oftar en karlar. Á Íslandi voru 73 af hverjum 100 með MS konur, nærri þrjár á móti einum karli. Tortora segir tvöfalt oftar.', b: '235', r: ['eliasdottir18'] },
    { q: 'Hvað mynda stjarnfrumur þar sem bólgan er gengin yfir?', o: ['Ör', 'Nýjar taugafrumur', 'Dópamín', 'Blóðkorn'], x: 'Nafnið sclerosis vísar í þessa hörðu bletti.', b: '235; Ro 833' },
  ],
  visb: ['Þrítug manneskja sér allt í einu tvöfalt.', 'Einkennin hverfa á nokkrum vikum.', 'Ári síðar dofnar annar fóturinn.', 'Segulómun sýnir marga bletti í hvíta efninu.'],
}
