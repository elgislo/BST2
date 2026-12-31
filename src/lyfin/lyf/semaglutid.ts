import { hjarta, THVAG } from '../gogn'
import { MUNN, MAGI, KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'

const STEP = '3.379 fullorðnir með offitu eða ofþyngd, í 68 vikur.'

export const semaglutid: Lyfjagogn = {
  id: 'semaglutid', n: 'Ozempic og Wegovy', efni: 'Semaglútíð', serheiti: ['Wegovy', 'Rybelsus'], flokkur: 'hormon', lina: 'Sykursýki 2 og offita', litur: '#ff7ad0',
  systur: [['Líraglútíð', 'Dúlaglútíð'], 'RD 418'],
  ferd: [
    { id: 'hud', n: 'Húð', h: 'Sprautað undir húðina', x: 'Lyfið er peptíð og fer í fituna undir húðinni einu sinni í viku. Þar eru æðar sem taka það hægt upp. Það er líka til í töflum en þá kemst innan við 1% í blóðið.', b: '93', r: ['jensen17', 'orals'], vegur: 'kvidur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(),
    { id: 'blod', n: 'Blóð', h: 'Situr á albúmíni í viku', x: 'GLP-1 úr líkamanum helmingast á nokkrum mínútum. Semaglútíð er með fitusýruhala sem festir það við próteinið albúmín í blóðinu. Þess vegna er helmingunartíminn um ein vika.', r: ['lau15', 'meloni', 'semanyru'], vegur: 'frumur', merki: 'Blóðrás', fra: 'virkt', til: 'virkt', lif: ['hjarta'] },
    { id: 'heili', n: 'Heili', h: 'Nær til svæða sem stýra hungri', x: 'Í nagdýrum komst lyfið inn á svæði í undirstúku og heilastofni þar sem það nær beint til taugafrumna. Það fór ekki í gegnum heilablóðþröskuldinn sjálfan.', r: ['gabery'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'nyru', n: 'Út aftur', h: 'Brotnar niður eins og prótein', x: 'Ensím um allan líkamann klippa peptíðið í búta. Bútarnir fara út með þvagi og hægðum. Aðeins um 3% af skammtinum fara óbreytt í þvag.', r: ['jensen17'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Lyfið líkir eftir hormóninu', x: 'Semaglútíð sest í GLP-1-viðtakann og kveikir á honum. G-prótein losnar, cAMP myndast inni í frumunni og boðið heldur áfram miklu lengur en frá hormóninu sjálfu.', r: ['meloni', 'lau15'], an: ['Þarmarnir senda boð um mat', 'Þegar þú borðar losa frumur í þörmunum hormónið GLP-1. Það kveikir á viðtakanum en hverfur á fáeinum mínútum.', undefined, ['meloni']], lykill: [['#ff7ad0', 'Semaglútíð'], ['#ffe27a', 'cAMP']], smatt: 'Raunveruleg bygging GLP-1-viðtakans úr mönnum með semaglútíði og G-próteini.' },
    { t: 'Betafruman', g: 'vefur', sena: 'Beta', horn: { fra: [1.2, 1.3, 15.5], a: [0.4, -0.25, 0] }, ked: 'beta', h: 'Meira insúlín, en bara þegar þarf', x: 'Lyfið eykur losun insúlíns þegar blóðsykur er hár. Þegar hann er lágur gerist lítið. Fylgstu með sykrinum í blóðinu hækka og lækka.', r: ['meloni', 'nauck21'], an: ['Brisið skynjar sykurinn', 'Þegar blóðsykur hækkar losa betafrumur insúlín út í blóðið. Þegar hann lækkar hætta þær því. Í sykursýki 2 dugar insúlínið ekki til.', '320–321'], lykill: [['#ffffff', 'Glúkósi'], ['#7df09a', 'Insúlín'], ['#ff7ad0', 'Lyfið']], smatt: 'Blóðsykurinn sveiflast hér á nokkrum sekúndum. Í líkamanum tekur það klukkustundir.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: { beta: [['Blóðsykur hækkar eftir máltíð.', 'Betafruman losar insúlín.', 'Frumur líkamans taka upp glúkósa.', 'Blóðsykurinn lækkar og losunin hættir.'], ['Lyfið kveikir á GLP-1-viðtakanum.', 'cAMP hækkar í betafrumunni.', 'Hár blóðsykur losar nú meira insúlín en áður.', 'Þegar sykurinn lækkar stöðvast losunin.']] },
  mark: { skra: 'semaglutid', teg: 'orvi', skali: 0.62, y: 0.35, himna: 1.6, litir: ['#d98a5a', '#7a3f22', '#f4c9a8'], n: ['GLP-1-viðtaki', [1.1, 2.9, 0.3], 60], inn: ['#ffe27a', 'cAMP'], lyf: ['Semaglútíð', -120], uti: 'Utan frumu', inni: 'Inni í betafrumu' },
  ahrif: [
    { id: 'hungur', n: 'Hungur', p: [0.1, 7.25, 0.7], hl: 90, lif: ['heili'], m: 'Minna hungur', an: { h: 'Undirstúkan stýrir matarlyst', x: 'Þar er svæði sem vekur hungur og annað sem gefur seddutilfinningu.', b: '251' }, med: { h: 'Södd fyrr', x: 'Fólk með offitu borðaði 35% minni orku í frjálsri máltíð á lyfinu en fólk á lyfleysu. Það fann minna hungur og færri matarlanganir.', r: ['friedri', 'gabery'] } },
    { id: 'bris', n: 'Bris', p: [-0.05, 2.2, 0.5], hl: -90, lif: ['bris'], d: 7, m: 'Meira insúlín', an: { h: 'Brisið stillir blóðsykurinn', x: 'Betafrumur losa insúlín og alfafrumur losa glúkagon.', b: '320–321' }, med: { h: 'Insúlín upp og glúkagon niður', x: 'Áhrifin fylgja blóðsykrinum. Lyfið eitt og sér veldur því sjaldan blóðsykurfalli.', r: ['meloni', 'nauck21'] } },
    { id: 'lifur', n: 'Lifur', p: [-0.6, 2.9, 0.6], hl: -90, lif: ['lifur'], d: 9, m: 'Minni sykur úr lifur', an: { h: 'Glúkagon opnar sykurforðann', x: 'Það lætur lifrina brjóta niður glýkógen og smíða nýjan glúkósa.', b: '320–321' }, med: { h: 'Boðið dofnar', x: 'Minna glúkagon berst til lifrarinnar og hún losar þá minni sykur.', b: '321', r: ['nauck21'] } },
    { id: 'magi', n: 'Magi', p: [0.6, 2.6, 0.8], hl: 90, lif: ['magi'], d: 8, m: 'Tæmist hægar í fyrstu', an: { h: 'Maginn skammtar matinn', x: 'Hann hleypir aðeins um 3 ml af maukinu í einu inn í skeifugörnina.', b: '466' }, med: { h: 'Áhrif sem dvína', x: 'Lyf af þessari gerð hægja á tæmingu magans í byrjun. Eftir 20 vikur á semaglútíði sást enginn skýr munur.', r: ['nauck21', 'friedri'] } },
    { id: 'thyngd', n: 'Þyngd', p: [-0.4, 1.1, 0.9], hl: -90, sv: 'blettur', d: 10, m: 'Þyngdartap', med: { h: 'Um 15% á 16 mánuðum', x: 'Í stórri rannsókn á fólki með offitu eða ofþyngd léttist hópurinn á lyfinu um 14,9% en hópurinn á lyfleysu um 2,4%. Allir fengu líka hjálp með mataræði og hreyfingu. Ári eftir að lyfinu var hætt voru um tveir þriðju af þyngdinni komnir til baka.', r: ['step1', 'step1b'] } },
    { id: 'hjarta', n: 'Hjarta og æðar', p: [0.15, 3.75, 0.7], hl: 90, lif: ['hjarta'], d: 9, m: 'Færri hjartaáföll', med: { h: 'Færri áföll hjá fólki í hættu', x: 'Rannsókn á 17.604 manns með hjarta- eða æðasjúkdóm og ofþyngd. Á rúmum 3 árum fengu 6,5% á lyfinu hjartaáfall eða slag eða dóu úr hjartasjúkdómi, en 8,0% á lyfleysu.', r: ['select23'] } },
  ],
  auka: [
    { id: 'ogledi', n: 'Ógleði', p: MAGI, ley: 16, lyf: 44, hopur: STEP, rh: ['wharton'], h: 'Algengast á meðan skammturinn er aukinn', x: 'Ekki er vitað nákvæmlega hvers vegna. Líklega skipta bæði GLP-1-viðtakar í heila og meltingarvegi máli og það að maginn tæmist hægar.', r: ['semafaers'], yfir: 'Oftast. Ógleðin var yfirleitt væg eða miðlungs og stóð að miðgildi í 8 daga.', ry: ['semafaers', 'step1'] },
    { id: 'nidur', n: 'Niðurgangur', p: KVID, ley: 16, lyf: 30, hopur: STEP, rh: ['wharton'], h: 'Oftast stutt í einu', x: 'Hvert skipti stóð að miðgildi í 3 daga. Einkennin voru algengust fyrst eftir að skammtur var aukinn.', r: ['semafaers', 'wharton'] },
    { id: 'uppkost', n: 'Uppköst', p: MUNN, ley: 6, lyf: 25, hopur: STEP, rh: ['wharton'], h: 'Fjórum sinnum algengari en á lyfleysu', x: 'Hvert skipti stóð að miðgildi í 2 daga. Um 5 af hverjum 100 hættu á lyfinu vegna einkenna frá meltingarvegi.', r: ['semafaers', 'step1'] },
    { id: 'haegd', n: 'Hægðatregða', p: KVID, ley: 11, lyf: 24, hopur: STEP, rh: ['wharton'], h: 'Hægari ferð um þarmana', x: 'Hægðatregða verður þegar hreyfingar þarmanna minnka. Þá sogast meira vatn úr hægðunum og þær harðna.', b: '479', r: ['obr24'] },
    { id: 'gall', n: 'Gallsteinar', p: [-0.45, 2.45, 0.8], ley: 12, lyf: 26, af: 1000, alv: true, hopur: '1.961 fullorðinn með offitu eða ofþyngd, í 68 vikur. Talan nær yfir alla kvilla í gallblöðru, mest gallsteina.', rh: ['step1'], h: 'Tengist líka hröðu þyngdartapi', x: 'Hætta á gallsteinum eykst þegar fólk léttist hratt, líka án lyfja. Í samantekt á 9 rannsóknum voru gallsteinar um tvöfalt líklegri en á lyfleysu.', r: ['step1', 'obr24'] },
    { id: 'brisbolga', n: 'Brisbólga', p: [0.25, 2.45, 0.7], ley: 3, lyf: 3, af: 1000, alv: true, hopur: '17.604 manns með hjarta- eða æðasjúkdóm og ofþyngd, í um 3 ár.', rh: ['select23'], h: 'Rannsóknum ber ekki alveg saman', x: 'Í þessari stóru rannsókn var enginn munur. Samantekt á 62 rannsóknum á lyfjum af sömu gerð fann örlítið meiri hættu. Brisbólga er sjaldgæf en getur verið hættuleg.', r: ['select23', 'semabris'] },
  ],
  spurn: [
    { q: 'Hvaða hormóni líkir semaglútíð eftir?', o: ['GLP-1', 'Insúlíni', 'Glúkagoni', 'Leptíni'], x: 'GLP-1 kemur úr þörmunum þegar þú borðar. Lyfið sest á sama viðtaka.', r: ['meloni'] },
    { q: 'Hvers vegna veldur lyfið sjaldan blóðsykurfalli eitt og sér?', o: ['Það eykur insúlín aðeins þegar blóðsykur er hár', 'Það inniheldur glúkósa', 'Það eykur glúkagon', 'Það virkar bara á nóttunni'], x: 'Þegar sykurinn lækkar hættir betafruman að losa insúlín.', r: ['meloni'] },
    { q: 'Hvað lætur lyfið endast í viku?', o: ['Fitusýruhali sem festir það við albúmín', 'Taflan leysist hægt upp', 'Það safnast í bein', 'Nýrun taka það aftur upp'], x: 'Á albúmíni er lyfið varið fyrir niðurbroti.', r: ['lau15'] },
  ],
}
