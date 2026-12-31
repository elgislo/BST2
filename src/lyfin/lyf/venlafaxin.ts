import { HOFUD, KVID } from '../aukaverkanir'
import { GONG, hjarta, HJ, munnur, SMA, THVAG, type Braut } from '../gogn'
import type { Lyfjagogn } from '../gerd'

type P3 = [number, number, number]
const RAPHE: P3 = [0.01, 6.85, -0.15], LC: P3 = [0.05, 6.75, -0.2], SER = '#ffc24a', NOR = '#7fd4ff'
const SKAP: Braut = {
  id: 'skap', n: 'Serótónín', litur: SER, efni: 'Serótónín', upp: { p: RAPHE, n: 'Raphe-kjarnar', hl: 90 }, hlutar: ['ennisblad', 'mandla'],
  leidir: [[RAPHE, [0.07, 6.93, 0.1], [0.13, 7, 0.38], [0.2, 7.14, 0.6]], [RAPHE, [0.08, 7, 0], [0.16, 7.3, 0.25], [0.22, 7.52, 0.4]], [RAPHE, [0.1, 6.84, -0.05], [0.2, 6.86, 0.04], [0.27, 6.89, 0.1]]],
  mark: [{ p: [0.2, 7.16, 0.6], r: [0.14, 0.24, 0.1], n: 'Heilabörkur', hl: 40 }, { p: [0.27, 6.89, 0.09], r: [0.07, 0.06, 0.08], n: 'Mandla', hl: -70 }],
  an: { h: 'Serótónín á þátt í skapinu', x: 'Serótónínfrumur í heilastofninum teygja síma víða um heilann. Serótónín er talið taka þátt í stjórn skaps, svefns og matarlystar.', b: '235' },
  med: { h: 'Serótónín staldrar lengur við', x: 'Lyfið lokar flestum serótónínferjum strax við lítinn skammt. Það sást í heilamyndatöku.', r: ['vensert', 'rdvenla'] },
}
const VAKA: Braut = {
  id: 'vaka', n: 'Noradrenalín', litur: NOR, efni: 'Noradrenalín', upp: { p: LC, n: 'Locus coeruleus' }, hlutar: ['ennisblad', 'hvirfilblad', 'hreyfiborkur', 'skynborkur'],
  leidir: [[LC, [0.08, 6.92, -0.1], [0.13, 7.0, 0.2], [0.18, 7.1, 0.6]], [LC, [0.09, 6.98, -0.12], [0.18, 7.3, 0.2], [0.24, 7.6, 0.25]], [LC, [0.09, 7, -0.2], [0.2, 7.35, -0.2], [0.26, 7.65, -0.25]], [LC, [0.09, 6.95, -0.3], [0.2, 7.2, -0.55], [0.24, 7.4, -0.75]]],
  mark: [{ p: [0.2, 7.12, 0.6], r: [0.12, 0.2, 0.1] }, { p: [0.25, 7.6, 0.22], r: [0.12, 0.08, 0.16], n: 'Nær allur börkurinn', hl: 40 }, { p: [0.26, 7.63, -0.25], r: [0.12, 0.08, 0.16] }],
  an: { h: 'Noradrenalín heldur þér vakandi', x: 'Lítill kjarni í heilastofni, locus coeruleus, sendir noradrenalín um nær allan heilann. Það á þátt í að vekja þig.', b: '234', r: ['carter'] },
  med: { h: 'Bætist við með stærri skammti', x: 'Noradrenalínferjan þarf mun meira lyf til að lokast. Hjá sjúklingum á lyfinu voru 8 til 61% hennar lokuð, og meira eftir því sem skammturinn var stærri.', r: ['venpet'] },
}

export const venlafaxin: Lyfjagogn = {
  id: 'venlafaxin', n: 'Venlafaxín', efni: 'Venlafaxín', serheiti: ['Effexor'], flokkur: 'heili', lina: 'Þunglyndi og kvíði', litur: '#ff6f91',
  systur: [['Desvenlafaxín'], 'RD 606'],
  ferd: [
    munnur('Hylki eða tafla', 'Lyfið er oftast í forðahylki sem losar það hægt. Þá verður ógleðin minni.', ['rdvenla']),
    { id: 'tharmar', n: 'Þarmar', h: 'Forðinn tæmist smám saman', x: 'Úr venjulegri töflu er mest af lyfinu í blóði eftir um 2 tíma. Forðahylkið dreifir upptökunni yfir daginn.', r: ['ggvenkin', 'rdvenla'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Lifrin býr til annað virkt efni', x: 'Ensímið CYP2D6 breytir venlafaxíni í desvenlafaxín, sem verkar eins. Fólk sem erfir óvirkt ensím hefur meira af venlafaxíni og minna af desvenlafaxíni.', b: '396', r: ['vencyp', 'rdvenla'], vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    hjarta(),
    { id: 'heili', n: 'Heili', h: 'Finnur tvær ferjur', x: 'Í heilanum sest lyfið á serótónínferjuna og noradrenalínferjuna.', b: '234', r: ['vensert', 'venpet'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'nyru', n: 'Út aftur', h: 'Fer hratt úr líkamanum', x: 'Venlafaxín helmingast á um 5 tímum og desvenlafaxín á um 11. Nýrun skila þeim út.', r: ['ggvenkin'], vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Taugamótin', g: 'vefur', sena: 'Tvoendar', horn: { fra: [1.4, 1.6, 15], a: [0.45, -0.1, 0] }, ked: 'mot', h: 'Tvö boðefni staldra lengur við', x: 'Lyfið lokar ferjum á tvenns konar taugaendum. Þess vegna kallast það SNRI-lyf.', r: ['rdvenla'], an: ['Ferjurnar taka til', 'Taugaendinn sækir boðefnið aftur þegar það hefur skilað sér. Þá er bilið tilbúið fyrir næsta boð.', '234'], lykill: [[SER, 'Serótónín'], [NOR, 'Noradrenalín'], ['#ff6f91', 'Lyfið', { medLyfi: true }]], smatt: 'Fjöldi og stærðir eru einfölduð.' },
    { t: 'Skammturinn', g: 'vefur', sena: 'Skammtar', hluti: 'Binding', rofi: ['Lítill skammtur', 'Stór skammtur'], horn: { fra: [1.4, 1.6, 15], a: [0.45, -0.1, 0] }, h: 'Noradrenalínið bætist við', x: 'Lyfið situr áfram í serótónínferjunum. Nú lokast líka um helmingur noradrenalínferjanna.', r: ['venpet'], an: ['Aðallega serótónín', 'Lítill skammtur lokar um 80% serótónínferjanna. Fáar noradrenalínferjur lokast.', undefined, ['vensert', 'venpet']], lykill: [[SER, 'Serótónín'], [NOR, 'Noradrenalín'], ['#ff6f91', 'Lyfið']], smatt: [['Mælt í heila fólks með jáeindaskanna. Aðeins 12 sjúklingar voru í mælingunni á noradrenalínferjunni. Línurnar eru einfaldaðar.', ['venpet', 'vensert']]] },
    { t: 'Ferjan', g: 'mark', h: 'Lyfið situr í vasanum', x: 'Hér er desvenlafaxín, efnið sem lifrin býr til. Það sest þar sem boðefnið átti að setjast og ferjan festist opin út.', r: ['venbygg'], an: ['Ferjan sækir boðefnið', 'Boðefnið sest í vasa í miðri ferjunni. Hún lokast að utan, opnast inn og skilar því í taugaendann.', undefined, ['wang13']], smatt: [['Raunveruleg bygging, skorin í tvennt. Þetta er ferja úr bakteríu sem var breytt svo hún líkist ferjum manna.', ['venbygg']]] },
    { t: 'Heilinn', g: 'heili' },
    { t: 'Tafla gleymist', g: 'vefur', sena: 'Gleymd', hluti: 'Eftir', rofi: ['Tekið daglega', 'Tafla gleymist'], horn: { fra: [2, 1.3, 15], a: [0.45, -0.1, 0] }, h: 'Ferjurnar opnast hratt', x: 'Lyfið fer svo hratt út að flestar ferjur opnast áður en taugarnar ná að laga sig. Þá geta komið svimi, ógleði, höfuðverkur og kvíði.', r: ['ggvenla', 'rdvenla'], an: ['Stöðugt magn', 'Næsta tafla kemur áður en sú fyrri er horfin. Ferjurnar haldast lokaðar og boðin jöfn.', undefined, ['ggvenkin']], lykill: [[SER, 'Serótónín'], ['#ff6f91', 'Lyfið']], smatt: [['Línuritið er reiknað út frá helmingunartíma virku niðurbrotsefnanna, ekki mælt.', ['ggvenkin']]] },
    { t: 'Æðarnar', g: 'vefur', sena: 'Aedin', horn: { fra: [1.2, 1.6, 14.5], a: [0.5, 0.2, 0] }, h: 'Blóðþrýstingur getur hækkað', x: 'Sama ferja er á taugum sem liggja að æðum. Þegar noradrenalín hleðst þar upp þrengist æðin. Þetta gerist einkum við stóran skammt.', b: '272', r: ['venthr', 'ggvenla'], an: ['Driftaugar stilla æðarnar', 'Driftaugar losa noradrenalín á vöðvann í æðaveggnum. Það þrengir æðina. Ferjurnar sækja svo mest af því aftur.', '272'], lykill: [[NOR, 'Noradrenalín'], ['#ff6f91', 'Lyfið', { medLyfi: true }]], smatt: 'Þrengingin er ýkt á myndinni.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  brautir: [SKAP, VAKA],
  kedjur: { mot: [['Boð kemur niður símann.', 'Boðefnið losnar og sest á viðtaka.', 'Ferjur sækja það aftur.', 'Boðið stöðvast.'], ['Boð kemur og boðefnið losnar.', 'Margar ferjur eru lokaðar.', 'Boðefnið sest oftar á viðtakana.', 'Boðin styrkjast hjá báðum taugum.']] },
  mark: { skra: 'venlafaxin', teg: 'sog', skali: 1, y: -0.35, himna: 1.62, litir: ['#5f9c8a', '#24504a', '#b9e0d2'], n: ['Boðefnisferja', [1.35, -0.9, 0.3], 60], inn: [SER, 'Boðefni'], lyf: ['Desvenlafaxín', -120], uti: 'Taugamótabil', inni: 'Inni í taugaendanum' },
  ahrif: [
    { id: 'skap', n: 'Skap', p: [0.3, 7.25, 0.6], hl: 90, lif: ['heili'], m: 'Einkenni minnka smám saman', an: { h: 'Skapið', x: 'Serótónín og noradrenalín eru talin taka þátt í stjórn skaps.', b: '234, 235' }, med: { h: 'Verkar betur en lyfleysa', x: 'Í samanburði á 21 þunglyndislyfi var venlafaxín meðal þeirra sem verkuðu betur en önnur. Það var líka meðal þeirra sem flestir hættu að taka.', r: ['cipriani'] } },
    { id: 'kvidi', n: 'Kvíði', p: [0.27, 6.89, 0.1], hl: -90, lif: ['heili'], m: 'Minni kvíði', an: { h: '42 til 46 af 100 skánaði', x: 'Þetta er hlutfallið á lyfleysu í sex mánaða rannsókn á fólki með almenna kvíðaröskun.', r: ['venkvidi'] }, med: { h: 'Að minnsta kosti 69 af 100 skánaði', x: 'Munurinn hélst frá sjöttu viku og út sjötta mánuðinn.', r: ['venkvidi'] } },
    { id: 'kof', n: 'Hitakóf', p: [-1.45, 2.1, 0.5], hl: -90, sv: 'blettur', d: 9, m: 'Færri og vægari', an: { h: 'Minnkuðu um 27%', x: 'Hitakóf minnkuðu líka á lyfleysu hjá konum sem höfðu fengið brjóstakrabbamein eða vildu ekki hormón.', r: ['venkof'] }, med: { h: 'Minnkuðu um 61%', x: 'Þetta mældist á fjórum vikum. Lyfið er ekki hormón.', r: ['venkof'] } },
    { id: 'hjarta', n: 'Hjarta og æðar', p: HJ, hl: 90, lif: ['hjarta'], m: 'Blóðþrýstingur getur hækkað', an: { h: 'Noradrenalín stýrir þrýstingnum', x: 'Það lætur hjartað slá hraðar og fastar og þrengir æðar.', b: '272' }, med: { h: 'Fer eftir skammtinum', x: 'Í gögnum um 3744 sjúklinga hækkaði neðri mörk blóðþrýstings hjá fleirum eftir því sem skammturinn var stærri. Munurinn skipti aðeins máli við stærstu skammtana.', r: ['venthr'] } },
    { id: 'tharmar', n: 'Þarmar', p: GONG, hl: 100, lif: SMA, m: 'Ógleði', an: { h: 'Serótónín er líka í þörmunum', x: 'Þar eykur það hreyfingar þarmanna. Ferjur í þarmaveggnum fjarlægja það svo aftur.', r: ['acharekar'] }, med: { h: 'Ferjurnar lokast þar líka', x: 'Ógleðin kemur oftast fyrst og líður hjá.', r: ['venauk', 'rdvenla'] } },
  ],
  auka: [
    { id: 'ogledi', n: 'Ógleði', p: KVID, tala: 'Um 20 fleiri af hverjum 100', hopur: 'Miðað við lyfleysu. Samantekt á 23 rannsóknum, mest 12 vikur.', rh: ['venauk'], h: 'Serótónín örvar þarmana', x: 'Lyfið lokar líka serótónínferjunum í þarmaveggnum. Forðahylki valda minni ógleði en venjulegar töflur.', r: ['acharekar', 'rdvenla'] },
    { id: 'sviti', n: 'Sviti og munnþurrkur', p: [-1.45, 2.1, 0.5], tala: 'Um 9 til 10 fleiri af hverjum 100', hopur: 'Miðað við lyfleysu, hvort um sig. Samantekt á rannsóknum á þunglyndi.', rh: ['venauk'], h: 'Semjuhlutinn herðir á sér', x: 'Þegar semjuhlutinn hefur yfirhöndina, til dæmis í streitu, eykst sviti og munnurinn þornar. Noradrenalín er boðefni hans.', b: '272, 460' },
    { id: 'svefn', n: 'Svimi, svefnhöfgi eða svefnleysi', p: HOFUD, tala: 'Allt algengara en með lyfleysu', hopur: 'Samantekt á 28 rannsóknum með 6.253 þátttakendum. Höfundar telja gæði þeirra lítil.', rh: ['venauk'], h: 'Boðefnin stýra líka vöku', x: 'Bæði boðefnin taka þátt í svefni og vöku. Áhrifin eru misjöfn milli fólks.', b: '234, 235' },
    { id: 'kyn', n: 'Kynlífsvandi', p: [0, -0.75, 0.55], h: 'Algengt með þessum lyfjum', x: 'Minni löngun og seinkuð fullnæging eru þekktar aukaverkanir lyfja sem loka serótónínferjunni.', r: ['ggvenla', 'venauk'] },
    { id: 'haett', n: 'Þegar hætt er', p: HOFUD, ley: 22, lyf: 78, hopur: 'Mjög lítil rannsókn: 9 á lyfi og 9 á lyfleysu, fyrstu 3 dagana eftir að töku var hætt.', rh: ['venhaett'], h: 'Lyfið hverfur hratt', x: 'Svimi, höfuðverkur, taugaspenna, ógleði og svefnleysi geta komið. Einkennin eru mest áberandi með lyfjum sem fara hratt út, eins og venlafaxíni.', r: ['ggvenla'] },
    { id: 'thrystingur', n: 'Hækkaður blóðþrýstingur', kort: 'hjarta', alv: true, tala: '10 til 15 af 100 við stóran skammt', hopur: 'Á við venjulegar töflur. Fátíðara með forðahylkjum.', rh: ['ggvenla'], h: 'Noradrenalín þrengir æðar', x: 'Hjá eldra fólki getur þrýstingurinn líka fallið þegar staðið er upp. Það gerðist hjá 20 af 100 í einni rannsókn og jók hættu á byltum.', b: '272', r: ['venthr', 'venaldr'] },
    { id: 'heilkenni', n: 'Serótónínheilkenni', p: HOFUD, alv: true, h: 'Of mikið serótónín', x: 'Þetta getur gerst ef lyfið er tekið með MAO-hemlum, sem hindra niðurbrot serótóníns. Merkin eru hár hiti, stífir vöðvar, vöðvakippir og rugl. Þetta er bráðatilfelli.', r: ['ggvenla'] },
    { id: 'sjalf', n: 'Sjálfsvígshegðun', kort: 'skap', alv: true, h: 'Aldurinn skiptir máli', x: 'Hjá fólki undir 25 ára var sjálfsvígshegðun algengari á þunglyndislyfjum en á lyfleysu. Engin aukning sást hjá 25 til 64 ára. Hjálparsími Rauða krossins er 1717.', r: ['stone09'] },
    { id: 'eitrun', n: 'Of stór skammtur', p: HJ, alv: true, h: 'Reynir á hjartað', x: 'Hraður hjartsláttur, hár blóðþrýstingur og truflun á rafleiðni hjartans sáust hjá fólki sem tók of mikið. Slíkt þarf tafarlausa aðstoð. Neyðarnúmerið er 112.', r: ['veneitr'] },
  ],
  spurn: [
    { q: 'Hvaða ferjum lokar venlafaxín?', o: ['Fyrir serótónín og noradrenalín', 'Fyrir dópamín og GABA', 'Fyrir glúkósa', 'Fyrir asetýlkólín'], x: 'Þess vegna kallast það SNRI-lyf.', r: ['rdvenla'] },
    { q: 'Hvað breytist þegar skammturinn stækkar?', o: ['Fleiri noradrenalínferjur lokast', 'Serótónínferjurnar opnast', 'Lyfið hættir að komast í heilann', 'Fleiri taugafrumur myndast'], x: 'Serótónínferjurnar eru flestar lokaðar strax við lítinn skammt.', r: ['venpet', 'vensert'] },
    { q: 'Af hverju finna sumir fyrir því ef tafla gleymist?', o: ['Lyfið fer hratt úr líkamanum', 'Lyfið safnast upp í fitu', 'Lifrin hættir að starfa', 'Ferjurnar eyðileggjast'], x: 'Venlafaxín helmingast á um 5 tímum og virka niðurbrotsefnið á um 11.', r: ['ggvenkin'] },
    { q: 'Hvernig getur lyfið hækkað blóðþrýsting?', o: ['Noradrenalín hleðst upp við æðar', 'Blóðið þykknar', 'Nýrun hætta að skila vatni', 'Hjartað stækkar'], x: 'Noradrenalín þrengir æðarnar.', b: '272', r: ['venthr'] },
  ],
}
