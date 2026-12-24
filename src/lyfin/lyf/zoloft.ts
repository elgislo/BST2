import { HOFUD, KVID } from '../aukaverkanir'
import { FERJA, JON } from '../efni/adhd'
import type { Lyfjagogn } from '../gerd'
import { GONG, hjarta, munnur, SMA, THVAG, type Braut, type Texti } from '../gogn'

type P3 = [number, number, number]
const SER = '#ffc24a', RAPHE: P3 = [0.01, 6.85, -0.15]
const ser = (id: string, n: string, leidir: P3[][], mark: Braut['mark'], hlutar: string[], an: Texti, med: Texti): Braut => ({ id, n, litur: SER, efni: 'Serótónín', upp: { p: RAPHE, n: 'Raphe-kjarnar', hl: 90 }, leidir, mark, hlutar, an, med })
const NYRU = '201 með langvinnan nýrnasjúkdóm og þunglyndi, í 12 vikur.'

export const zoloft: Lyfjagogn = {
  id: 'zoloft', n: 'Zoloft', efni: 'Sertralín', flokkur: 'heili', lina: 'Þunglyndi og kvíði', litur: '#ff5a8a',
  ferd: [
    munnur('Taflan er gleypt', 'Vélindað ýtir töflunni niður í maga með bylgjusamdrætti.'),
    { id: 'tharmar', n: 'Þarmar', h: 'Hæg upptaka', x: 'Sertralín frásogast hægt. Mest er af því í blóði 4 til 10 tímum eftir inntöku.', r: ['huddart'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Mörg ensím vinna á lyfinu', x: 'Portæðin ber lyfið til lifrar. Þar breyta nokkur CYP-ensím hluta þess í desmetýlsertralín. Það efni helmingast mjög hægt, á 56 til 120 tímum.', b: '396', r: ['huddart'], vegur: 'lifur', fra: 'virkt', til: 'ovirkt', hlut: 0.4, lif: ['lifur'] },
    hjarta(' Um 98% af sertralíni hanga á próteinum í blóðinu.', ['huddart']),
    { id: 'heili', n: 'Heili', h: 'Gegnum blóð-heila-þröskuldinn', x: 'Háræðar heilans eru þéttar en fituleysanleg efni komast yfir. Sertralín er fituleysanlegt og nær þannig að serótónínferjunum.', b: '245', r: ['huddart'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'nyru', n: 'Út aftur', h: 'Hægt út úr líkamanum', x: 'Lifrin brýtur lyfið niður og lítið fer óbreytt í þvag. Helmingunartíminn er 24 til 32 tímar. Um helmingur skammtsins er því enn í líkamanum daginn eftir.', r: ['huddart'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Taugamótin', g: 'vefur', sena: 'Mot', horn: { fra: [1.5, 2.4, 15], a: [0.2, 0.55, 0] }, ked: 'ser', h: 'Serótónínið staldrar lengur við', x: 'Zoloft er SSRI-lyf. Það hindrar sérstaklega endurupptöku serótóníns.', b: '234', an: ['Venjuleg endurupptaka', 'Serótónín tengist skapi, svefni og matarlyst. Endurupptakan ræður hve lengi hvert boð varir.', '234, 235'], endurtaka: true, lykill: [[SER, 'Serótónín'], [FERJA, 'Ferja'], ['#ff4a5a', 'Lyfið', { medLyfi: true }]] },
    { t: 'Ferjan', g: 'vefur', sena: 'Ferjan', horn: { fra: [1.6, 0.4, 13], a: [0.6, -0.5, 0] }, h: 'Sertralín í vasanum', x: 'Sertralín er virka efnið í Zoloft. Það læsir ferjunni með opið út. Serótónín kemst þá ekki inn.', r: ['wang13'], an: ['Serótónínferjan', 'Ferjan opnast út, tekur serótónín og natríum og opnast svo inn.', undefined, ['wang13']], lykill: [[SER, 'Serótónín'], [JON, 'Jónir']], smatt: 'Raunveruleg bygging, skorin í tvennt.' },
    { t: 'Heilinn', g: 'heili' },
    { t: 'Vikurnar', g: 'timi', horn: { fra: [1.6, 7, 6.5], a: [0, 6.7, 0] }, h: 'Af hverju vikur?', hluti: 'Vikugraf', timi: { eining: 'vika', bil: [
      { fra: 0, x: 'Ferjan lokast strax. En aukið serótónín kveikir líka á sjálfviðtökum sem hægja á taugafrumunni. Boðin aukast því lítið.', r: ['blier'], lysa: [{ id: 'heili', texti: 'Bremsan er á', hlid: 100 }] },
      { fra: 1.5, x: 'Sjálfviðtakarnir verða smám saman ónæmari. Taugafruman fer aftur að senda boð með eðlilegum hraða.', r: ['blier'], lysa: [{ id: 'heili', texti: 'Bremsan dofnar', hlid: 100 }] },
      { fra: 3.5, x: 'Nú er ferjan lokuð og bremsan farin. Þetta skýrir að hluta af hverju batinn kemur seint.', r: ['blier'], lysa: [{ id: 'heili', texti: 'Sterkari serótónínboð', hlid: 100 }] },
    ] }, smatt: [['Einfölduð mynd. SSRI-lyf slá lyfleysu við þunglyndi að meðaltali. Kynlífsvandi, þyngdaraukning og svefntruflun eru þekktar aukaverkanir.', ['cipriani', 'ferguson']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  brautir: [
    ser('skap', 'Skap', [[RAPHE, [0.07, 6.93, 0.1], [0.13, 7, 0.38], [0.2, 7.14, 0.6]], [RAPHE, [0.08, 7, 0], [0.16, 7.3, 0.25], [0.22, 7.52, 0.4]], [RAPHE, [0.08, 7, -0.2], [0.18, 7.35, -0.25], [0.25, 7.6, -0.3]]], [{ p: [0.2, 7.16, 0.6], r: [0.14, 0.24, 0.1], n: 'Heilabörkur', hl: 40 }, { p: [0.22, 7.52, 0.4], r: [0.12, 0.1, 0.14] }, { p: [0.25, 7.6, -0.3], r: [0.12, 0.08, 0.16] }], ['ennisblad'],
      { h: 'Serótónín á þátt í skapinu', x: 'Serótónínfrumur eru í raphe-kjörnum í miðjum heilastofninum. Þær teygja síma víða um heilann. Serótónín er talið taka þátt í að stjórna skapi.', b: '235', r: ['ohmura'] },
      { h: 'Meira serótónín í berkinum', x: 'Ferjurnar lokast og serótónín staldrar lengur við. Fyrst hægja frumurnar á sér til að vega á móti. Þegar sú bremsa dofnar styrkjast boðin. Það sést í skrefinu Vikurnar.', r: ['wang13', 'blier'] }),
    ser('tilfinningar', 'Tilfinningar', [[RAPHE, [0.1, 6.84, -0.05], [0.2, 6.86, 0.04], [0.27, 6.89, 0.1]], [RAPHE, [0.12, 6.88, -0.16], [0.24, 6.88, -0.16]]], [{ p: [0.27, 6.89, 0.09], r: [0.07, 0.06, 0.08], n: 'Mandla', hl: -70 }, { p: [0.25, 6.88, -0.15], r: [0.07, 0.06, 0.12], n: 'Dreki', hl: 80, m: [0.25, 6.98, -0.24] }], ['mandla', 'dreki'],
      { h: 'Randkerfið vinnur úr tilfinningum', x: 'Mandlan tengist ótta og drekinn nýjum minningum. Raphe-kjarnarnir taka þátt í tilfinningaviðbrögðum.', b: '253', r: ['mcdonald', 'ohmura'] },
      { h: 'Serótónín eykst líka hér', x: 'Lyfið virkar á serótónínferjur um allan heilann, ekki bara í berkinum. Ólíkir hópar serótónínfrumna hafa ólík áhrif á tilfinningar, svo heildarmyndin er flókin.', r: ['wang13', 'ohmura'] }),
    ser('svefn', 'Svefn og lyst', [[RAPHE, [0.04, 6.87, -0.02], [0.05, 6.9, 0.08], [0.05, 6.92, 0.12]]], [{ p: [0.05, 6.92, 0.12], r: [0.06, 0.07, 0.07], n: 'Undirstúka', hl: -70 }], ['undirstuka'],
      { h: 'Svefn, matarlyst og hiti', x: 'Undirstúkan stillir hungur, líkamshita og dægursveiflur. Serótónín er talið taka þátt í stjórn matarlystar, líkamshita og því að sofna.', b: '235, 251' },
      { h: 'Þess vegna getur svefninn breyst', x: 'Serótónín eykst alls staðar, líka í kerfum sem ekki var ætlunin að breyta. Svefntruflun og þyngdaraukning eru þekktar aukaverkanir.', r: ['ferguson'] }),
  ],
  kedjur: {
    ser: [['Boð kemur niður símann.', 'Serótónín losnar og sest á viðtaka.', 'Ferjur sækja serótónínið aftur.', 'Boðið stöðvast.'], ['Boð kemur og serótónín losnar.', 'Ferjurnar eru lokaðar, svo það safnast fyrir.', 'Það sest oftar á viðtakana.', 'Á nokkrum vikum laga frumurnar sig að þessu.']],
  },
  ahrif: [
    { id: 'skap', n: 'Skap', p: [0.3, 7.25, 0.6], hl: 90, lif: ['heili'], m: 'Einkenni minnka smám saman', an: { h: 'Skapið', x: 'Serótónín er talið taka þátt í stjórn skaps, matarlystar og svefns.', b: '235' }, med: { h: 'Batinn kemur smám saman', x: 'SSRI-lyf slá lyfleysu við þunglyndi að meðaltali. Ferjan lokast strax en það tekur tíma fyrir boðin að styrkjast.', r: ['cipriani', 'blier'] } },
    { id: 'svefn', n: 'Svefn og þyngd', p: [0, 6.95, -0.6], hl: -80, lif: ['heili'], sv: 'heilastofn', m: 'Getur raskast', med: { h: 'Svefn og þyngd geta breyst', x: 'Svefntruflun og þyngdaraukning eru þekktar aukaverkanir SSRI-lyfja. Sertralín seinkar draumsvefni.', r: ['ferguson'] } },
    { id: 'tharmar', n: 'Þarmar', p: GONG, hl: 100, lif: SMA, m: 'Ógleði', an: { h: 'Serótónín er líka í þörmunum', x: 'Þar eykur það hreyfingar þarmanna. Serótónínferjur í þarmaveggnum fjarlægja það svo aftur.', r: ['acharekar'] }, med: { h: 'Ferjurnar í þörmunum lokast líka', x: 'Lyfið velur ekki á milli heila og þarma. Ógleði af SSRI-lyfjum hefur verið tengd meiri serótónínvirkni.', r: ['acharekar', 'ueda'] } },
    { id: 'flogur', n: 'Blóðflögur', p: [-0.42, -1.6, 0.45], hl: -90, sv: 'flogur', d: 9, m: 'Festast síður saman', an: { h: 'Blóðflögur loka sárum', x: 'Þær geta ekki búið til serótónín. Þær sækja það úr blóðinu með serótónínferju og losa það þegar æð rofnar.', b: '342', r: ['kumar09'] }, med: { h: 'Flögurnar verða serótónínsnauðar', x: 'Ferjan er lokuð svo flögurnar fá minna serótónín. SSRI-lyf hafa verið tengd meiri blæðingum í meltingarvegi, og enn frekar þegar íbúfen eða aspirín er tekið með.', r: ['mccloskey', 'kumar09'] } },
    { id: 'kyn', n: 'Kynlíf', p: [0, -0.75, 0.55], hl: 100, d: 7, m: 'Kynlífsvandi', med: { h: 'Kynlífsvandi', x: 'Seinkuð fullnæging er algengust en minni kynlöngun sést líka. Ekki er vitað nákvæmlega hvernig lyfið veldur þessu.', r: ['ferguson'] } },
  ],
  auka: [
    { id: 'ogledi', n: 'Ógleði', p: KVID, ley: 10, lyf: 23, hopur: `${NYRU} Uppköst talin með.`, rh: ['hedayati'], h: 'Mest af serótóníninu er í þörmunum', x: 'Yfir 90% af serótóníni líkamans er í meltingarveginum. Lyfið lokar ferjunum þar líka. Þá verður meira serótónín við taugarnar í þarmaveggnum.', r: ['guzel', 'acharekar'], yfir: 'Líklega. Hjá börnum og unglingum á sertralíni minnkaði ógleðin á 12 vikum.', ry: ['strawn'] },
    { id: 'nidur', n: 'Niðurgangur', p: [0, 0.6, 0.85], ley: 3, lyf: 13, hopur: NYRU, rh: ['hedayati'], h: 'Þarmarnir hreyfast meira', x: 'Serótónín eykur hreyfingar þarmanna. Þegar ferjurnar lokast staldrar það lengur við í þarmaveggnum.', r: ['acharekar', 'guzel'], yfir: 'Óvíst. Hjá börnum og unglingum breyttist niðurgangur ekki marktækt á 12 vikum.', ry: ['strawn'] },
    { id: 'kyn', n: 'Kynlífsvandi', kort: 'kyn', h: 'Algengt en sjaldan nefnt', x: 'Fólk segir oft ekki frá þessu nema það sé spurt. Í samantekt voru tölurnar frá 26 til 80% á þeim þunglyndislyfjum sem höfðu þessi áhrif, og sertralín var þar efst. Seinkuð fullnæging er algengust.', r: ['serretti', 'ferguson'] },
    { id: 'haett', n: 'Þegar hætt er', p: HOFUD, ley: 17, lyf: 31, hopur: 'Samantekt á mörgum þunglyndislyfjum, ekki bara sertralíni. Fólk hætti ýmist á lyfi eða lyfleysu.', rh: ['henssler'], h: 'Heilinn hafði lagað sig að lyfinu', x: 'Taugafrumurnar laga sig að lyfinu á nokkrum vikum. Fyrstu dagana eftir að því er hætt geta komið einkenni eins og svimi, ógleði og taugaspenna. Svimi er algengastur.', r: ['blier', 'kalfas'] },
    { id: 'sjalf', n: 'Sjálfsvígshegðun', kort: 'skap', alv: true, h: 'Aldurinn skiptir máli', x: 'Hjá fólki undir 25 ára var sjálfsvígshegðun algengari á þunglyndislyfjum en á lyfleysu. Engin aukning sást hjá 25 til 64 ára og hjá 65 ára og eldri var hún fátíðari. Hjálparsími Rauða krossins er 1717.', r: ['stone09'] },
    { id: 'blaed', n: 'Blæðingar', kort: 'flogur', alv: true },
  ],
  spurn: [
    { q: 'Hvað stendur SSRI fyrir?', o: ['Sértækur serótónín-endurupptökuhemill', 'Sterkt sterabundið róandi lyf', 'Serótónínviðtakaörvi', 'Sértækur svefnlyfjahemill'], x: 'Á ensku: selective serotonin reuptake inhibitor.', b: '234' },
    { q: 'Af hverju tekur Zoloft oft vikur að virka?', o: ['Sjálfviðtakar þurfa fyrst að verða ónæmari', 'Lyfið safnast upp í beinum', 'Ferjan lokast ekki fyrr en eftir mánuð', 'Maginn þarf að venjast lyfinu'], x: 'Í byrjun hægja sjálfviðtakarnir á boðum taugafrumnanna. Sú bremsa dofnar með tímanum.', r: ['blier'] },
    { q: 'Af hverju getur Zoloft aukið hættu á blæðingu?', o: ['Blóðflögur nota sömu serótónínferju og taugafrumur', 'Það þynnir blóðvökvann', 'Það brýtur niður rauð blóðkorn', 'Það víkkar allar æðar'], x: 'Flögurnar geta ekki búið til serótónín sjálfar.', r: ['kumar09', 'mccloskey'] },
    { q: 'Af hverju veldur sertralín ógleði hjá sumum?', o: ['Mest af serótóníni líkamans er í meltingarveginum', 'Lyfið er sterk sýra', 'Það lokar gallrásinni', 'Það stöðvar munnvatnið'], x: 'Lyfið lokar serótónínferjum í þarmaveggnum, ekki bara í heilanum.', r: ['guzel', 'acharekar'] },
  ],
}
