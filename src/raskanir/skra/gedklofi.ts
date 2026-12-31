import type { Lykill, Roskun } from '../gerd'

const LYKILL: Lykill = [['#ff7ad0', 'Dópamín'], ['#e4ecf8', 'Áreiti'], ['#e8b25a', 'Stúkan'], ['#8fb6e8', 'Dópamínviðtaki'], ['#7fe0b0', 'Geðrofslyf']]
const HORN: Roskun['bilun']['horn'] = { fra: [1, 0.9, 14], a: [0.45, 0, 0] }
export const gedklofi: Roskun = {
  id: 'gedklofi', n: 'Geðklofi', flokkur: 'gedrof', lina: 'Heilinn á erfitt með að sía og túlka', litur: '#ff8ad0', leit: 'geðrof ranghugmyndir ofskynjanir raddir schizophrenia dópamín geðrofslyf',
  hvar: {
    h: 'Net sem tala illa saman', x: 'Geðklofi er ekki klofinn persónuleiki. Hugsun, skynjun og tilfinningar raskast og raunveruleikinn verður óljós. Smelltu á stað.', b: 'Me 634, 636; RD 592',
    stadir: [
      { id: 'djupt', n: 'Djúpt í heilanum', p: [-0.3, 6.78, 0.35], hl: -90, sv: 'blettur', d: 7, m: 'Of mikið dópamín', an: { h: 'Merkir það sem skiptir máli', x: 'Dópamín berst hingað úr miðheila og er í jafnvægi.', b: 'RD 593' }, med: { h: 'Of mikið dópamín', x: 'Boðin verða of sterk. Það tengist ofskynjunum og ranghugmyndum.', b: 'RD 593; Me 651' } },
      { id: 'ennis', n: 'Framheili', p: [0.2, 7.35, 0.75], hl: 90, lif: ['heili'], d: 7, m: 'Minni virkni', an: { h: 'Skipuleggur', x: 'Hann heldur þræði, skipuleggur og stýrir athygli.', b: 'Me 637' }, med: { h: 'Minni virkni', x: 'Minna af dópamíni og minna blóðflæði. Það tengist framtaksleysi og erfiðri einbeitingu.', b: 'Me 637, 651; RD 593' } },
      { id: 'stuka', n: 'Stúka', p: [-0.05, 7.14, 0.05], hl: -90, sv: 'blettur', d: 7, m: 'Sían lekur', an: { h: 'Sía heilans', x: 'Hún heldur óþarfa áreiti frá berkinum.', b: 'RD 594' }, med: { h: 'Of mikið kemst í gegn', x: 'Tif í klukku getur krafist jafn mikillar athygli og sá sem talar við þig.', b: 'RD 593, 594' } },
      { id: 'dreki', n: 'Dreki', p: [0.4, 6.85, 0], hl: 90, lif: ['dreki'], d: 7, m: 'Aðeins minni', an: { h: 'Minni og samhengi', x: 'Hann geymir nýjar minningar og setur þær í samhengi.', b: 'Me 584, 636' }, med: { h: 'Minni að meðaltali', x: 'Munurinn sést í hópum en segir ekki til um einstakling.', b: 'Me 636' } },
    ],
  },
  bilun: {
    sena: 'Gattin', horn: HORN, lykill: LYKILL,
    heil: { h: 'Sían velur', x: 'Stúkan stöðvar flest sem skiptir ekki máli. Dópamínið er hæfilegt á báðum stöðum.', b: 'RD 593, 594' },
    sjuk: { h: 'Of mikið hér, of lítið þar', x: 'Djúpt í heilanum losnar of mikið dópamín en of lítið í framheila. Allt áreiti virðist skipta máli.', b: 'RD 593; Me 651' },
  },
  framvinda: {
    sena: 'Gattin', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Næmni', h: 'Grunnurinn', x: 'Margir erfðaþættir og áhrif á þroska heilans auka líkurnar. Enginn einn þáttur ræður.', b: 'RD 593; Me 641, 644' },
      { n: 'Fyrirboðar', h: 'Eitthvað breytist', x: 'Oft á unglingsárum: fólk dregur sig í hlé og einbeitingin versnar. Dópamínið er þegar farið að aukast.', b: 'Me 645, 650' },
      { n: 'Geðrof', h: 'Raunveruleikinn brenglast', x: 'Fólk heyrir raddir eða er sannfært um hluti sem standast ekki. Upplifunin er alveg raunveruleg.', b: 'Me 635; RD 592' },
      { n: 'Milli lota', h: 'Raddirnar þagna en orkan líka', x: 'Framtak, gleði og tal geta minnkað. Þetta hindrar oft meira en raddirnar og lyfin ná síður til þess.', b: 'Me 635; RD 592, 598' },
      { n: 'Með meðferð', h: 'Aftur fótfesta', x: 'Lyf draga úr geðrofi. Stuðningur snemma fækkar bakslögum og innlögnum og fleiri komast í vinnu.', b: 'RD 593', r: ['ge_snemma'] },
    ],
    smatt: 'Gangurinn er mjög misjafn. Í bráðu geðrofi eða sjálfsvígshættu á að hringja í 112. Hjálparsíminn 1717 er opinn allan sólarhringinn.',
  },
  einkenni: [
    { id: 'raddir', n: 'Raddir', p: [0.75, 6.75, 0], x: 'Rödd heyrist þótt enginn tali. Hún er oft gagnrýnin.', kedja: ['Heilinn túlkar eigin virkni sem hljóð að utan.', 'Boð djúpt í heilanum fá of mikið vægi.', 'Of mikið dópamín losnar þar.'], b: 'Me 635, 651; RD 593' },
    { id: 'ranghugmyndir', n: 'Ranghugmyndir', p: [0.2, 7.35, 0.75], x: 'Sannfæring sem haggast ekki, til dæmis um að fylgst sé með manni.', kedja: ['Tilviljanir fá merkingu.', 'Of margt virðist mikilvægt.', 'Sían og dópamínið eru úr jafnvægi.'], b: 'Me 635; RD 593' },
    { id: 'framtak', n: 'Framtaksleysi', p: [0.1, 7.55, 0.6], x: 'Erfitt er að byrja á einföldustu hlutum. Það er ekki leti.', kedja: ['Framheilinn er minna virkur.', 'Of lítið dópamín berst þangað.'], b: 'Me 635, 651; RD 593' },
    { id: 'einbeiting', n: 'Erfið einbeiting', p: [0.45, 7.2, 0.4], x: 'Erfitt er að halda þræði í samtali eða námi.', kedja: ['Vinnsluminnið er veikara.', 'Framheilinn og önnur svæði vinna illa saman.', 'Tengingar þroskuðust öðruvísi.'], b: 'Me 635, 636, 645' },
  ],
  maeling: {
    h: 'Hvernig er þetta greint?', x: 'Ekkert blóðpróf eða heilamynd sker úr. Greiningin byggist á viðtali og tíma.', b: 'Me 635, 641',
    lidir: [
      { id: 'vidtal', n: 'Viðtal', heil: 'Hugsunin er skýr og í samhengi.', x: 'Spurt er um raddir, ranghugmyndir, framtak og einbeitingu.', b: 'Me 635; RD 592', s: 0.5 },
      { id: 'timi', n: 'Tíminn', heil: 'Engin geðrofseinkenni.', x: 'Einkennin breytast með tímanum og greiningin getur breyst líka.', b: 'Me 635', s: 0.75 },
      { id: 'annad', n: 'Aðrar skýringar', heil: 'Ekkert annað finnst.', x: 'Örvandi efni, sterar, geðhvörf og sjálfsofnæmi gegn NMDA-viðtökum geta líka valdið geðrofi.', b: 'RD 592; Me 646, 653', s: 0.5 },
      { id: 'erfdir', n: 'Ættarsaga', heil: 'Um 6 af hverjum 1.000 fá geðklofa.', x: 'Ef eineggja tvíburi er með geðklofa fær hinn hann í um þriðjungi tilvika samkvæmt danskri þjóðskrá. Aðrar rannsóknir segja 40 til 50%. Erfðir ráða því miklu en ekki öllu.', b: 'RD 593; Me 640', r: ['zhangged26', 'hilker18', 'pepper18'], s: 0.25 },
    ],
  },
  kedja: ['Erfðir og þroski heilans', 'Glútamat stýrir illa', 'Of mikið dópamín djúpt í heilanum', 'Ofskynjanir og ranghugmyndir'], lyf: [{ id: 'quetiapin', skref: 'Taugamótin', hlekkur: 2 }, { id: 'aripiprasol', skref: 'Jafnvægið', hlekkur: 2 }],
  inngrip: [
    { id: 'lyf', n: 'Geðrofslyf', hlekkur: 2, an: 2, med: 4, h: 'Setjast á dópamínviðtaka', x: 'Þau loka D2-viðtökum og boðin dofna. Virknin næst þegar um 80% viðtakanna eru setin. Lyfin loka þeim líka annars staðar, og því geta fylgt stirðleiki, hærra prólaktín og þyngdaraukning.', b: 'RD 593, 598–600' },
    { id: 'snemma', n: 'Stuðningur snemma', hlekkur: 3, an: 3, med: 4, h: 'Teymi strax í fyrstu lotu', x: 'Fólk fær lyf, samtöl, stuðning fyrir fjölskyldu og hjálp við nám og vinnu á sama stað. Lífsgæði urðu betri og bakslög færri.', r: ['ge_snemma'] },
    { id: 'ham', n: 'Hugræn atferlismeðferð', hlekkur: 3, an: 2, med: 3, h: 'Breytir viðbragðinu við röddunum', x: 'Fólk lærir að skoða upplifunina og bregðast við henni á annan hátt. Áhrifin í geðrofi eru minni en við kvíða.', r: ['ge_ham'] },
  ],
  spurn: [
    { q: 'Hvað er talið valda ofskynjunum í geðklofa?', o: ['Of mikið dópamín djúpt í heilanum', 'Of lítið insúlín', 'Skortur á asetýlkólíni í vöðvum', 'Bólga í sjóntaug'], x: 'Ofvirkni í brautinni úr miðheila í randkerfið tengist jákvæðu einkennunum.', b: 'RD 593; Me 651' },
    { q: 'Hvaða viðtaka loka geðrofslyf?', o: ['D2-viðtökum', 'Beta-1-viðtökum', 'Insúlínviðtökum', 'H2-viðtökum'], x: 'Virknin næst þegar um 80% viðtakanna eru setin.', b: 'RD 593, 598' },
    { q: 'Hvað er neikvætt einkenni?', o: ['Minna framtak og daufari tilfinningar', 'Raddir', 'Ranghugmyndir', 'Ruglingslegt tal'], x: 'Neikvætt merkir að eitthvað vantar sem venjulega er til staðar.', b: 'Me 635' },
    { q: 'Annar eineggja tvíbura er með geðklofa. Hverjar eru líkur hins?', o: ['Um 33 til 50%', '100%', 'Um 1%', 'Engar'], x: 'Dönsk þjóðskrá sýnir þriðjung en aðrar rannsóknir 40 til 50%. Erfðir skipta miklu en umhverfið líka.', b: 'RD 593; Me 640', r: ['hilker18', 'pepper18'] },
    { q: 'Hvaða efni líkja best eftir öllum hliðum geðklofa?', o: ['Efni sem loka NMDA-viðtökum, til dæmis ketamín', 'Koffein', 'Betablokkar', 'Sýklalyf'], x: 'Amfetamín kallar aðeins fram jákvæðu einkennin. Þetta bendir til að glútamat komi við sögu.', b: 'RD 594; Me 653' },
  ],
  visb: ['20 ára nemi hefur dregið sig í hlé í vetur og einkunnirnar hrapað.', 'Hann á erfitt með að halda þræði og truflast af öllum hljóðum.', 'Hann er sannfærður um að nágrannarnir hlusti á hugsanir hans.', 'Hann heyrir rödd sem gagnrýnir allt sem hann gerir.'],
}
