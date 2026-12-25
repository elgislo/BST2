import type { Heilkenni } from '../gerd'

export const digeorge: Heilkenni = {
  id: 'digeorge', n: '22q11 (DiGeorge)', lina: 'Örlítinn bút vantar í litning 22', litur: '#7ad8b0', leit: '22q11 digeorge velocardiofacial vcfs úrfelling hóstarkirtill kalkkirtlar fallot tbx1',
  skref: [
    {
      t: 'Búturinn', h: 'Örlítill bútur, mörg gen', x: 'Bút vantar í annan af litningum 22. Þar eru 46 gen sem geyma uppskrift að próteini. Um 1 af hverjum 4000 fæðist svona.', b: 'Ro 237', r: ['dg_heili'], vissa: 'stadfest', sena: 'Buturinn',
      kostir: [
        { n: 'Báðir heilir', x: 'Eitt eintak af hverju geni kemur frá hvoru foreldri.' , b: 'Ro 237' },
        { n: '22q11 vantar', x: 'Nú er aðeins eitt eintak eftir af þessum genum. Hjá um 9 af hverjum 10 vantar þrjár milljónir stafapara.', r: ['dg_heili', 'dg_mol'] },
      ],
      smatt: 'Nafnið er heimilisfang: litningur 22, langi armurinn (q), svæði 11.',
    },
    {
      t: 'Hvernig', h: 'Litningarnir raðast skakkt', x: 'Báðum megin við bútinn eru nær eins kaflar. Þeir geta ruglast saman þegar kynfrumur verða til.', r: ['dg_mol', 'dg_heili'], vissa: 'stadfest', sena: 'Vixl',
      lykill: [['#ffb84a', 'Nær eins kaflar'], ['#5fb8ff', 'Genin á milli']],
      kostir: [
        { n: 'Rétt röðun', x: 'Sömu kaflar mætast og litningarnir skiptast á bútum. Ekkert tapast.', r: ['dg_mol'] },
        { n: 'Skökk röðun', x: 'Fremri kaflinn parast við þann aftari. Genin á milli detta út.', r: ['dg_mol'] },
      ],
      smatt: 'Hjá um 9 af hverjum 10 er þetta nýtt og hvorugt foreldrið er með úrfellinguna.',
    },
    {
      t: 'Kokpokarnir', h: 'Sama uppspretta, mörg líffæri', x: 'Í fósturvísi myndast litlir pokar í kokinu. Úr þeim þriðja og fjórða verða hóstarkirtill og kalkkirtlar.', b: 'Ro 141', r: ['dg_mol'], vissa: 'stadfest', sena: 'Kokpokar',
      lykill: [['#ffb84a', 'Hóstarkirtill'], ['#7ad88a', 'Kalkkirtlar']],
      kostir: [
        { n: 'Venjulegur þroski', x: 'Vefurinn ferðast niður hálsinn og verður að kirtlum. Hlutar andlits og stóru æða hjartans koma af sama svæði.', b: 'Ro 141' },
        { n: '22q11', x: 'Kirtlarnir verða litlir eða vantar. Þess vegna fylgjast hjarta, gómur, ónæmi og kalk að.', b: 'Ro 141, 237' },
      ],
    },
    {
      t: 'Hjartað', h: 'Æðarnar út úr hjartanu', x: 'Um 60 til 80 af hverjum 100 fæðast með hjartagalla. Ferna Fallots er einn þeirra.', b: 'Ro 372; Gu 271', r: ['dg_hjarta'], vissa: 'stadfest', sena: 'Hjartad',
      lykill: [['#6f8cf0', 'Súrefnissnautt blóð'], ['#ff6a5a', 'Súrefnisríkt blóð']],
      kostir: [
        { n: 'Venjulegt hjarta', x: 'Blátt blóð fer til lungna og rautt út í líkamann.', b: 'Gu 271' },
        { n: 'Ferna Fallots', x: 'Op er á milli slegla, þröngt er til lungna og ósæðin liggur yfir opinu. Hægri slegill þykknar. Blátt blóð fer beint út í líkamann.', b: 'Gu 271; Ro 372' },
        { n: 'Eftir aðgerð', x: 'Bót lokar opinu og leiðin til lungna er víkkuð.', b: 'Gu 271' },
      ],
    },
    {
      t: 'Ónæmið', h: 'Skóli T-frumnanna er lítill', x: 'T-frumur þroskast í hóstarkirtli. Sé hann lítill verða þær fáar.', b: 'Ro 141; Ja 540', vissa: 'stadfest', sena: 'Tfrumur',
      lykill: [['#b8a8c8', 'Óþroskaðar frumur'], ['#5fb8ff', 'T-frumur']],
      kostir: [
        { n: 'Fullur kirtill', x: 'Óþroskaðar frumur koma úr mergnum og fara út sem T-frumur.', b: '427' },
        { n: 'Lítill kirtill', x: 'Færri T-frumur fara út og sýkingar verða tíðari. Skerðingin er mismikil.', b: 'Ro 141; Ja 540', r: ['dg_hjarta'] },
        { n: 'Enginn kirtill', x: 'Án T-frumna geta sýkingar orðið hættulegar. Ígræddur hóstarkirtilsvefur hefur hjálpað sumum börnum.', b: 'Ro 141' },
      ],
    },
    {
      t: 'Kalkið', h: 'Lítið kalk, vöðvar kippast til', x: 'Kalkkirtlar halda kalki í blóði uppi með hormóninu PTH. Séu þeir litlir getur kalkið fallið.', b: '316; Ro 237', vissa: 'stadfest', sena: 'Kalkid',
      lykill: [['#7ad88a', 'PTH'], ['#f0ead8', 'Kalk']],
      kostir: [
        { n: 'Nóg PTH', x: 'PTH losar kalk úr beinum og dregur úr tapi í nýrum. Vöðvinn er rór.', b: '121, 316' },
        { n: 'Lítið PTH', x: 'Kalkið fellur og taugar senda boð af sjálfu sér. Vöðvar kippast til eða festast í krampa.', b: 'Gu 956; Ro 141' },
      ],
    },
    {
      t: 'Hvar', h: 'Víða um líkamann', x: 'Fæstir eru með allt. Smelltu á stað.', r: ['dg_throski', 'dg_yfir'], vissa: 'stadfest',
      stadir: [
        { id: 'heili', n: 'Heili', p: [0.25, 7.35, 0.5], hl: 90, lif: ['heili'], d: 7, m: 'Nám og líðan', med: { h: 'Nám og líðan', x: 'Námserfiðleikar eru algengir og um þriðjungur barna er með væga eða miðlungs þroskahömlun. Kvíði, ADHD og einhverfa eru algengari en hjá öðrum.', r: ['dg_throski'] } },
        { id: 'gomur', n: 'Gómur', p: [-0.3, 6.35, 0.55], hl: -90, sv: 'blettur', d: 7, m: 'Nefmælt tal', med: { h: 'Nefmælt tal', x: 'Mjúki gómurinn lokar oft illa upp í nefið. Loft sleppur þá þangað þegar talað er. Stundum er gómurinn klofinn.', b: 'Ro 237', r: ['dg_throski', 'dg_gen'] } },
        { id: 'hjarta', n: 'Hjarta', p: [0.25, 3.8, 0.7], hl: 90, lif: ['hjarta'], d: 7, m: 'Hjartagallar', med: { h: 'Hjartagallar', x: 'Þeir eru oftast í æðunum út úr hjartanu eða í veggnum á milli hólfanna.', r: ['dg_hjarta'] } },
        { id: 'nyru', n: 'Nýru', p: [0.75, 1.8, 0.1], hl: 95, lif: ['nyru'], d: 8, m: 'Stundum öðruvísi', med: { h: 'Stundum öðruvísi', x: 'Nýru og þvagfæri geta myndast öðruvísi.', r: ['dg_throski', 'dg_yfir'] } },
      ],
    },
    {
      t: 'Hve margir', h: 'Sami bútur, ólíkt fólk', x: 'Hér standa 100 manns með 22q11. Flesta vantar sama bútinn en áhrifin eru mjög ólík, jafnvel hjá systkinum.', r: ['dg_gen', 'dg_mol'], vissa: 'stadfest', sena: 'Margir', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      kostir: [
        { n: 'Hjartagalli', x: 'Um 70 af hverjum 100. Tölur eru á bilinu 60 til 80.', r: ['dg_hjarta', 'dg_mol'] },
        { n: 'Geðklofi', x: 'Um 25 af hverjum 100 fá geðklofa einhvern tíma á ævinni. Flest fá hann því ekki.', r: ['dg_heili'] },
        { n: 'Frá foreldri', x: 'Hjá um 10 af hverjum 100 er annað foreldrið líka með úrfellinguna.', r: ['dg_heili'] },
      ],
    },
  ],
  breytt: [
    { n: 'Nafnið', adur: 'DiGeorge og velocardiofacial eru tvö ólík heilkenni.', nu: 'Sama úrfelling veldur báðum. Því er nú oftast talað um 22q11.2.', vissa: 'stadfest', b: 'Ro 237', r: ['dg_gen'] },
    { n: 'Eitt gen', adur: 'Genið TBX1 skýrir allt.', nu: 'TBX1 skiptir miklu fyrir hjarta og kirtla. Yfirferð á 41 geni bendir þó til að mörg gen vinni saman.', vissa: 'liklegt', b: 'Ja 540', r: ['dg_gen', 'dg_mol'] },
    { n: 'Greining', adur: 'Heilkennið sést alltaf á ungbarni.', nu: 'Einkennin geta verið væg og greining dregst þá oft. Hún fæst aðeins með því að finna úrfellinguna í erfðaefninu.', vissa: 'stadfest', b: 'Ro 239', r: ['dg_yfir'] },
  ],
  spurn: [
    { q: 'Hvað veldur 22q11 heilkenni?', o: ['Bút vantar í litning 22', 'Auka litningur 22', 'CGG endurtekur sig of oft', 'Einn X-litning vantar'], x: 'Úrfellingin er á langa arminum, svæði 11.', b: 'Ro 237' },
    { q: 'Úr hverju myndast hóstarkirtill og kalkkirtlar?', o: ['Þriðja og fjórða kokpoka', 'Fyrsta kokpoka', 'Taugapípunni', 'Lungnabrumi'], x: 'Hlutar andlits og ósæðarboga koma af sama svæði.', b: 'Ro 141' },
    { q: 'Hvaða frumum fækkar þegar hóstarkirtillinn er lítill?', o: ['T-frumum', 'Rauðum blóðkornum', 'Blóðflögum', 'Fitufrumum'], x: 'Þær þroskast í kirtlinum.', b: 'Ro 141' },
    { q: 'Af hverju kippast vöðvar til þegar kalkkirtlarnir eru litlir?', o: ['Kalk í blóði fellur og taugar verða of næmar', 'Kalk í blóði hækkar', 'Vöðvar fá of mikið súrefni', 'Insúlín fellur'], x: 'Taugar geta þá sent boð af sjálfu sér.', b: 'Gu 956' },
    { q: 'Hvað er ekki hluti af fernu Fallots?', o: ['Op á milli gátta', 'Op á milli slegla', 'Þröng leið til lungna', 'Þykkur hægri slegill'], x: 'Fjórða atriðið er ósæð sem liggur yfir opinu.', b: 'Gu 271; Ro 372' },
    { q: 'Hvernig er greiningin staðfest?', o: ['Með því að finna úrfellinguna í erfðaefninu', 'Með röntgenmynd', 'Með blóðþrýstingsmælingu', 'Með útlitinu einu'], x: 'Það má til dæmis gera með FISH.', b: 'Ro 239' },
  ],
}
