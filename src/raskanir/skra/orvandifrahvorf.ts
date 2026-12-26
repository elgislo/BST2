import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ff9ad0', 'Dópamín'], ['#6fb0ff', 'D2-viðtaki'], ['#8fd0ff', 'Löngun sem fólk finnur'], ['#ffb347', 'Svar heilans við kveikju']]
export const orvandifrahvorf: Roskun = {
  id: 'orvandifrahvorf', n: 'Fíkn í örvandi efni og fráhvörf', flokkur: 'fikn', lina: 'Löngunin dofnar en heilinn man', litur: '#ffb347', leit: 'kókaín amfetamín metamfetamín spítt örvandi efni kókaínfíkn amfetamínfíkn niðurtúr hrun crash fráhvörf löngun kveikja bakslag stimulant cocaine withdrawal', hjalp: 'fikn', tenglar: [['Kókaín', '#/vimuefni/kokain'], ['Amfetamín', '#/vimuefni/amfetamin'], ['Geðrof af völdum efna', '#/raskanir/efnagedrof'], ['Vímuefnafíkn', '#/raskanir/fikn']],
  hvar: {
    h: 'Fráhvörf sem sjást varla utan frá', x: 'Líkaminn er rólegur en skapið og orkan hrynja. Smelltu á stað.', b: 'GG 662; Me 404', r: ['rask_orv_skapid'],
    stadir: [
      stad('umbun', 'Umbunin er dauf', { h: 'Dópamín merkir það sem skiptir máli', x: 'Matur, vinir og tónlist losa hóflegt dópamín.', b: 'Me 171' }, { h: 'Hversdagurinn dugar ekki', x: 'Taugaendarnir hafa tæmst og D2-viðtakar eru færri. Þess vegna gleður fátt fyrstu vikurnar.', b: 'RD 625; Ko 125', vissa: 'liklegt' }, undefined, 110),
      stad('undirstuka', 'Svefn og hungur', { h: 'Stýrir matarlyst og svefni', x: 'Undirstúkan heldur jafnvægi á báðu.', b: 'Gu 716, 722' }, { h: 'Allt kemur í einu', x: 'Efnið hélt fólki vakandi og án matarlystar. Þegar það hverfur koma djúpur svefn og mikið hungur.', b: 'RD 625', r: ['rask_orv_metam'], vissa: 'stadfest' }, undefined, 75),
      stad('framheili', 'Bremsan', { h: 'Stöðvar hvatir', x: 'Framheilinn metur afleiðingar.', b: 'Me 294' }, { h: 'Virkar öðruvísi', x: 'Starfsemin mælist öðruvísi hjá fólki með kókaínfíkn. Svipuð frávik sáust hjá systkinum sem höfðu aldrei ánetjast.', b: 'Me 411', r: ['rask_orv_systkin'], vissa: 'liklegt' }),
      stad('hjarta', 'Hjartað hægir á sér', { h: 'Jafn sláttur', x: 'Adrenalín og noradrenalín eru hófleg.' }, { h: 'Hægur sláttur', x: 'Í vímu er hjartað rekið áfram. Í fráhvörfum getur það slegið hægar en venjulega.', b: 'GG 662', vissa: 'liklegt' }),
    ],
  },
  bilun: {
    sena: 'Kveikjan', horn: HORN, lykill: LYKILL,
    heil: { h: 'Dópamín í hæfilegum skömmtum', x: 'Blöðrurnar í taugaendanum eru fullar og viðtakarnir margir.', b: 'Me 171' },
    sjuk: { h: 'Kveikja vekur heilann', x: 'Skilaboð frá gömlum félaga duga. Dópamín losnar þótt ekkert efni sé í líkamanum.', b: 'Me 404', r: ['rask_orv_eeg'], vissa: 'stadfest' },
  },
  framvinda: {
    sena: 'Kveikjan', horn: HORN, lykill: LYKILL, heiti: 'Fyrsta árið án efnis',
    stig: [
      { n: 'Án efnis', h: 'Venjulegur dagur', x: 'Losunin er hófleg og svefninn reglulegur.', b: 'Me 171' },
      { n: 'Lotan', h: 'Dagur og nótt renna saman', x: 'Neysla í lotum getur staðið dögum saman með litlum eða engum svefni. Sama magn gefur þá sífellt minni vímu.', b: 'Me 404; GG 662' },
      { n: 'Hrunið', h: 'Sofið og borðað', x: 'Djúpur svefn og síðan þreyta, depurð og hungur. Eftir metamfetamín eru einkennin verst fyrsta sólarhringinn.', b: 'RD 625', r: ['rask_orv_metam'], vissa: 'stadfest' },
      { n: 'Næstu vikur', h: 'Fátt gleður', x: 'Orkan er lítil og ánægjan dauf. Á lokaðri deild batnaði skapið jafnt og þétt á fjórum vikum.', b: 'Me 404; GG 662', r: ['rask_orv_skapid'], vissa: 'stadfest' },
      { n: 'Einn til sex mánuðir', h: 'Lúmskasti tíminn', x: 'Fólk finnur minni löngun en áður. Samt svaraði heilinn myndum af kókaíni sterkast á þessum tíma.', b: 'Me 404', r: ['rask_orv_eeg'], vissa: 'liklegt' },
      { n: 'Eitt ár', h: 'Kveikjan dofnar', x: 'Svar heilans var orðið lítið. Dópamínferjum hafði líka fjölgað aftur hjá fólki sem hætti á metamfetamíni.', r: ['rask_orv_eeg', 'rask_orv_ferja'], vissa: 'liklegt' },
    ],
    smatt: 'Línurnar tvær fylgja meðaltölum úr mælingu á 76 manns. Hver var mældur einu sinni, svo þær sýna ólíka hópa en ekki sama fólkið. Vond líðan eftir neyslu getur orðið hættuleg: 1717 og 112 eru alltaf opin.',
  },
  einkenni: [
    { id: 'depurd', n: 'Depurð', p: pt('umbun'), x: 'Getur orðið mjög djúp fyrstu dagana, jafnvel með sjálfsvígshugsunum. Þá á að leita hjálpar strax.', kedja: ['Dópamín og noradrenalín hafa klárast úr taugaendum.', 'Umbunarbrautin svarar lítið.'], b: 'RD 625; GG 662' },
    { id: 'svefn', n: 'Mikill svefn', p: pt('undirstuka'), x: 'Fólk getur sofið lengi og verið þreytt á eftir.', kedja: ['Lotan hélt svefninum frá.', 'Líkaminn vinnur hann upp.'], b: 'RD 625; Go 343' },
    { id: 'hungur', n: 'Svengd', p: pt('magi'), x: 'Matarlystin kemur af krafti til baka.', kedja: ['Efnið dró úr matarlyst.', 'Dempunin hverfur með efninu.'], b: 'RD 625', r: ['rask_orv_metam'] },
    { id: 'longun', n: 'Löngun við kveikju', p: pt('framheili'), x: 'Staður, lag eða skilaboð geta vakið hana löngu síðar.', kedja: ['Heilinn lærði að tengja kveikjuna við efnið.', 'Dópamín losnar við að sjá hana.'], b: 'Me 404', r: ['rask_orv_eeg'] },
  ],
  maeling: {
    h: 'Það sem fólk segir og það sem heilinn sýnir', x: 'Í rannsóknum er spurt um líðan og heilinn mældur um leið. Svörin fara ekki alltaf saman.', r: ['rask_orv_eeg'],
    lidir: [
      { id: 'samtal', n: 'Samtal um líðan', heil: 'Skapið sveiflast lítið.', x: 'Spurt er um svefn, depurð, löngun og hugsanir um að vilja ekki lifa.', b: 'RD 625; GG 662', s: 0.6 },
      { id: 'eeg', n: 'Heilarit við myndum', heil: 'Myndir af kókaíni vekja lítið svar.', x: 'Bylgja sem sýnir athygli var stærst einum til sex mánuðum eftir að fólk hætti. Aðeins notað í rannsóknum.', r: ['rask_orv_eeg'], s: 0.8 },
      { id: 'pet', n: 'PET-mynd', heil: 'Margir D2-viðtakar.', x: 'Viðtakarnir mældust færri hjá fólki með kókaínfíkn, jafnvel mánuðum eftir að það hætti.', b: 'Ko 125', s: 0.6 },
      { id: 'thvag', n: 'Þvagprufa', heil: 'Ekkert efni finnst.', x: 'Sýnir hvort efni hafi verið tekið nýlega. Hún segir ekkert um líðan eða löngun.', b: 'Me 411', s: 0.4 },
    ],
  },
  kedja: ['Dópamínflóð aftur og aftur', 'Forðinn tæmist og viðtökum fækkar', 'Þreyta og depurð', 'Kveikja vekur löngun síðar'],
  lyf: [],
  inngrip: [
    { id: 'umbunarmedferd', n: 'Umbunarmeðferð', hlekkur: 3, an: 4, med: 5, h: 'Heilinn fær aðra umbun', x: 'Hrein þvagprufa gefur inneign. Ásamt stuðningi við vinnu, fjölskyldu og áhugamál skilaði þetta bestum árangri í 50 rannsóknum.', b: 'Me 411', r: ['rask_orv_medferd'], vissa: 'stadfest' },
    { id: 'hvild', n: 'Hvíld, matur og öryggi', hlekkur: 2, an: 2, med: 3, h: 'Hrunið gengur yfir', x: 'Fráhvörfin sjálf þurfa sjaldnast lyf. Fylgjast þarf vel með depurð og leita læknis ef hún lagast ekki.', b: 'GG 662', vissa: 'stadfest' },
    { id: 'ham', n: 'Hugræn atferlismeðferð', hlekkur: 3, an: 4, med: 5, h: 'Þekkja kveikjurnar', x: 'Fólk æfir sig í að forðast aðstæður sem vekja löngun eða bregðast öðruvísi við þeim.', b: 'Me 410', vissa: 'liklegt' },
  ],
  breytt: [
    { n: 'Ekki ávanabindandi', adur: 'Kókaín var ekki talið valda fíkn því fráhvörfin líkjast ekki fráhvörfum af ópíóíðum.', nu: 'Fíkn snýst um stjórn og löngun. Hún getur verið sterk þótt líkamleg fráhvörf séu væg.', vissa: 'stadfest', b: 'Me 270' },
    { n: 'Þrjú skýr þrep', adur: 'Fráhvörfin koma í þremur þrepum: hrun, fráhvörf og útfjörun.', nu: 'Í rólegu umhverfi sást jafn bati frá fyrsta degi en engin skýr þrep. Umhverfi og kveikjur gætu skýrt muninn.', vissa: 'liklegt', b: 'Ko 111; Me 404', r: ['rask_orv_threp', 'rask_orv_skapid'] },
    { n: 'Orsök eða afleiðing', adur: 'Efnið eitt fækkar D2-viðtökunum.', nu: 'Hvort tveggja. Apar með færri viðtaka sóttu meira í kókaín og viðtökunum fækkaði svo enn meira við neysluna.', vissa: 'stadfest', r: ['rask_orv_apar'] },
    { n: 'Lyf við fíkninni', adur: 'Lyf hlýtur að finnast fljótlega.', nu: 'Ekkert lyf hefur sannað sig. Naltrexón með búprópíóni hjálpaði 13,6% við metamfetamínfíkn en lyfleysa 2,5%.', vissa: 'ovist', r: ['rask_orv_lyf', 'rask_orv_tvo'] },
  ],
  spurn: [
    { q: 'Hvað gerðist við svar heilans á fyrstu mánuðum án kókaíns?', o: ['Það styrktist þótt fólk fyndi minni löngun', 'Það hvarf á öðrum degi', 'Það breyttist aldrei', 'Það fylgdi lönguninni nákvæmlega'], x: 'Þess vegna getur kveikja komið fólki á óvart löngu eftir að því fer að líða betur.', r: ['rask_orv_eeg'] },
    { q: 'Hver eru algengustu einkennin fyrstu dagana eftir lotu?', o: ['Svefn, svengd og depurð', 'Krampar og hiti', 'Þröng sjáöldur og hægur andardráttur', 'Roði og kláði'], x: 'Forði dópamíns og noradrenalíns í taugaendum hefur minnkað.', b: 'RD 625' },
    { q: 'Hvers vegna var kókaín lengi ekki talið ávanabindandi?', o: ['Líkamlegu fráhvörfin eru væg', 'Enginn notaði það tvisvar', 'Það hefur engin áhrif á heilann', 'Það fer aldrei í blóðið'], x: 'Nú er horft á löngun og stjórnleysi en ekki aðeins líkamleg fráhvörf.', b: 'Me 270' },
    { q: 'Hvaða meðferð hefur skilað bestum árangri?', o: ['Umbunarmeðferð með félagslegum stuðningi', 'Svefnlyf', 'Vítamín', 'Bóluefni'], x: 'Hún skaraði fram úr venjulegri meðferð bæði strax og við síðustu eftirfylgd.', b: 'Me 411', r: ['rask_orv_medferd'] },
    { q: 'Hvað gerist í heilanum þegar kveikja birtist?', o: ['Dópamín losnar þótt ekkert efni sé til staðar', 'Dópamín hverfur alveg', 'Heilinn sofnar', 'Blóðflæði til heilans stöðvast'], x: 'Þetta hefur sést á PET-myndum þegar fólk horfði á myndskeið sem minntu á neyslu.', b: 'Me 404' },
  ],
  visb: ['Manneskja á þrítugsaldri hefur sofið í nær sólarhring.', 'Hún vaknar þreytt, döpur og mjög svöng.', 'Hún hafði vakað í þrjá daga um helgina.', 'Tveimur mánuðum síðar líður henni betur, en skilaboð í símanum vekja sterka löngun.'],
}
