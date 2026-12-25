import type { Heilkenni } from '../gerd'

export const praderwilli: Heilkenni = {
  id: 'praderwilli', n: 'Prader-Willi', lina: 'Genin frá föður vantar og seddan kemur ekki', litur: '#ffb84a', leit: 'prader willi pws matarlyst svengd hungur ghrelín litningur 15 erfðamerking imprinting vaxtarhormón',
  skref: [
    {
      t: 'Merktu genin', h: 'Aðeins eintak föður er lesið', x: 'Flest gen eru lesin af báðum litningum. Á litningi 15 eru nokkur sem slökkt er á hjá móður. Þetta heitir erfðamerking.', b: 'Ro 243', r: ['pw_rann'], vissa: 'stadfest', sena: 'Genin',
      lykill: [['#ffb84a', 'Genin sem skipta máli hér'], ['#ff7a6a', 'Metýlhópar sem slökkva'], ['#a878f0', 'UBE3A']],
      kostir: [
        { n: 'Venjulega', x: 'Slökkt er á eintaki móður en eintak föður er lesið. Eitt virkt eintak nægir.', b: 'Ro 243, 244' },
        { n: 'Prader-Willi', x: 'Eintak föður vantar. Eintak móður er á sínum stað en fruman les það ekki.', b: 'Ro 243, 244' },
      ],
      smatt: 'Merkin eru sett í eggi og sæðisfrumu og fylgja svo öllum frumum líkamans. Myndin er einfölduð: genin eru fleiri og litningurinn miklu lengri.',
    },
    {
      t: 'Hvernig', h: 'Þrjár leiðir að sama stað', x: 'Um 1 af hverjum 15.000 til 30.000 er með Prader-Willi. Alltaf vantar virku genin frá föður.', r: ['pw_hegd', 'pw_rann'], vissa: 'stadfest', sena: 'Leidir',
      kostir: [
        { n: 'Bútur dettur út', x: 'Hjá um 60 af hverjum 100 vantar bút í litning 15 frá föður.', r: ['pw_rann', 'pw_innk'] },
        { n: 'Tveir frá móður', x: 'Hjá um 35 af hverjum 100 koma báðir litningar 15 frá móður. Ekkert vantar í þá, en slökkt er á genunum í báðum.', b: 'Ro 244', r: ['pw_rann', 'pw_innk'] },
        { n: 'Röng merking', x: 'Hjá 1 til 3 af hverjum 100 er litningur föður merktur eins og hann væri frá móður.', r: ['pw_rann', 'pw_innk'] },
      ],
    },
    {
      t: 'Aldurinn', h: 'Fyrst lítil matarlyst, svo mikil', x: 'Færðu sleðann. Matarlystin breytist í skrefum og aldurinn er mismunandi milli barna.', r: ['pw_lyst'], vissa: 'stadfest', sena: 'Skeidin', sledi: 'Aldur',
      kostir: [
        { n: '0 til 9 mánaða', x: 'Vöðvarnir eru slakir og barnið sýgur illa. Það þarf oft hjálp við að nærast.', r: ['pw_lyst'] },
        { n: '9 mánaða til 2 ára', x: 'Barnið nærist og vex eins og flest önnur.', r: ['pw_lyst'] },
        { n: '2 til 4 ára', x: 'Þyngdin eykst þótt barnið borði ekki meira en áður. Líkaminn brennir hægar.', r: ['pw_lyst'] },
        { n: '4 til 8 ára', x: 'Matarlystin eykst en barnið getur enn orðið satt.', r: ['pw_lyst'] },
        { n: 'Eftir um 8 ára', x: 'Hungrið verður stöðugt og seddan kemur seint eða ekki.', r: ['pw_lyst'] },
        { n: 'Sumir fullorðnir', x: 'Hjá sumum dregur aftur úr hungrinu.', r: ['pw_lyst'] },
      ],
      smatt: 'Súlurnar eru teiknaðar eftir lýsingu á skeiðunum. Þær sýna engar mældar tölur.',
    },
    {
      t: 'Hungrið', h: 'Heilinn fær ekki að vita að nóg sé komið', x: 'Undirstúkan vegur saman boð um hungur og seddu. Í Prader-Willi vinnur hún öðruvísi úr þeim.', b: 'Gu 846, 847', r: ['pw_lyst'], vissa: 'liklegt', sena: 'Hungur',
      lykill: [['#ff9a5a', 'Ghrelín, hungurboð'], ['#6fd0f0', 'Mettunarboð']],
      kostir: [
        { n: 'Fyrir mat', x: 'Tómur magi losar ghrelín. Það berst með blóðinu til heilans og kveikir hungur.', b: 'Gu 848; RD 426' },
        { n: 'Eftir mat', x: 'Ghrelín fellur. Þarmarnir senda boð um seddu og hungrið hverfur.', b: 'Gu 846, 848' },
        { n: 'Prader-Willi', x: 'Heilinn svarar seddu illa og sækir áfram í mat. Ghrelín er líka hátt, en óvíst er hve mikið það skýrir.', r: ['pw_lyst'] },
      ],
      smatt: 'Hjá sumum hafa líka fundist færri frumur í undirstúku sem mynda oxýtósín.',
    },
    {
      t: 'Vöðvarnir', h: 'Vaxtarhormón byggir vöðva', x: 'Hjá 40 til 100 af hverjum 100 börnum með Prader-Willi mælist lítið vaxtarhormón. Rannsóknum ber ekki saman.', r: ['pw_innk'], vissa: 'stadfest', sena: 'Laeri',
      lykill: [['#a83c48', 'Vöðvi'], ['#d8a850', 'Fita'], ['#7ae0a0', 'Vaxtarhormón']],
      kostir: [
        { n: 'Án hormónsins', x: 'Vöðvarnir eru litlir og slakir en fitan meiri, líka hjá ungbörnum.', r: ['pw_vaxt', 'pw_innk'] },
        { n: 'Með hormóninu', x: 'Vöðvinn stækkar, fitan minnkar og börn ná betri hreyfifærni.', r: ['pw_vaxt', 'pw_rann'] },
      ],
      smatt: 'Myndin er þversnið af læri. Munurinn er ýktur svo hann sjáist.',
    },
    {
      t: 'Hvar', h: 'Undirstúkan kemur víða við', x: 'Hún stýrir hungri, svefni og mörgum hormónum. Smelltu á stað.', b: 'Gu 846', r: ['pw_innk'], vissa: 'stadfest',
      stadir: [
        { id: 'heili', n: 'Heili', p: [0.25, 7.35, 0.5], hl: 90, lif: ['heili'], d: 7, m: 'Nám og líðan', med: { h: 'Nám og líðan', x: 'Greind er allt frá meðalgreind að miðlungs þroskahömlun. Margir vilja hafa hlutina í föstum skorðum. Óvæntar breytingar geta kallað fram kvíða og reiðiköst.', r: ['pw_hegd'] } },
        { id: 'lungu', n: 'Lungu', p: [-0.75, 3.9, 0.7], hl: -90, lif: ['lungu'], d: 7, m: 'Öndun í svefni', med: { h: 'Öndun í svefni', x: 'Öndunin stöðvast stundum í svefni. Það gerist ýmist af því að hálsinn þrengist eða heilinn sendir ekki boð.', r: ['pw_innk'] } },
        { id: 'magi', n: 'Magi', p: [0.45, 2.5, 0.7], hl: 90, lif: ['magi'], d: 7, m: 'Hægur gangur', med: { h: 'Hægur gangur', x: 'Matur fer hægar í gegnum meltingarveginn.', r: ['pw_hegd'] } },
        { id: 'arm', n: 'Húð', p: [-1.75, 2.9, 0.1], hl: -90, sv: 'blettur', d: 7, m: 'Finnur minna til', med: { h: 'Finnur minna til', x: 'Sársauki finnst oft síður. Þess vegna geta meiðsli og veikindi farið fram hjá fólki.', r: ['pw_hegd'] } },
      ],
      smatt: 'Kynkirtlarnir vinna líka hægt hjá flestum og kynþroskinn verður þá ekki allur.',
    },
    {
      t: 'Lyfin', h: 'Fyrsta lyfið við hungrinu', x: 'Díazoxíðkólín opnar kalíumgöng í frumum. Talið er að það rói taugafrumur í undirstúku sem kveikja hungur.', r: ['pw_rann', 'pw_lyst'], vissa: 'liklegt', sena: 'Lyfin',
      kostir: [
        { n: 'Í upphafi', x: '77 manns höfðu verið á lyfinu. Þeim var skipt í tvo hópa af handahófi.', r: ['pw_dccr'] },
        { n: 'Eftir 16 vikur', x: 'Hungurstigin hækkuðu um 2,6 hjá þeim sem héldu áfram en um 7,6 hjá þeim sem fengu lyfleysu.', r: ['pw_dccr'] },
      ],
      smatt: 'Súlurnar sýna hvor hópurinn fann meira hungur. Aðeins hækkunin er úr rannsókninni, upphafshæðin er valin.',
    },
  ],
  breytt: [
    { n: 'Hungrið', adur: 'Þetta er spurning um viljastyrk.', nu: 'Hungrið á upptök í heilanum. Aðhald eitt og sér dugar því illa. Undirstaðan er að matur og matartímar séu í föstum skorðum.', vissa: 'stadfest', r: ['pw_lyst'] },
    { n: 'Lyf', adur: 'Ekkert lyf er til við hungrinu.', nu: 'Díazoxíðkólín var samþykkt í Bandaríkjunum árið 2025, fyrst lyfja.', vissa: 'stadfest', r: ['pw_lyst', 'pw_leyfi'] },
    { n: 'Þyngdin', adur: 'Börnin þyngjast af því að þau borða of mikið.', nu: 'Þyngdin fer að aukast áður en matarlystin gerir það.', vissa: 'stadfest', r: ['pw_lyst'] },
  ],
  spurn: [
    { q: 'Hvað er sameiginlegt öllum með Prader-Willi?', o: ['Virk gen frá föður vantar á litning 15', 'Virkt UBE3A frá móður vantar', 'Auka litningur 15', 'Bút vantar í litning 22'], x: 'Leiðirnar þangað eru þrjár.', b: 'Ro 243, 244' },
    { q: 'Af hverju bjarga genin frá móður ekki málunum?', o: ['Slökkt er á þeim', 'Þau eru á öðrum litningi', 'Þau vantar alltaf', 'Þau virka aðeins í lifur'], x: 'Þau voru merkt í egginu.', b: 'Ro 243' },
    { q: 'Báðir litningar 15 koma frá móður. Hvað verður úr því?', o: ['Prader-Willi', 'Angelman', 'Down', 'Ekkert, genin eru öll til'], x: 'Ekkert eintak er þá lesið af genunum sem slökkt er á hjá móður.', b: 'Ro 244' },
    { q: 'Hvernig er matarlyst nýbura með Prader-Willi?', o: ['Lítil, og barnið sýgur illa', 'Óseðjandi', 'Eins og hjá öðrum', 'Breytileg eftir dögum'], x: 'Mikla hungrið kemur mörgum árum síðar.', r: ['pw_lyst'] },
    { q: 'Hvaða hormón losar tómur magi?', o: ['Ghrelín', 'Leptín', 'Insúlín', 'Kólesystókínín'], x: 'Það nær hámarki rétt fyrir mat.', b: 'Gu 848' },
    { q: 'Hvað gerir vaxtarhormón fyrir börn með Prader-Willi?', o: ['Eykur vöðva og minnkar fitu', 'Kveikir á genum móður', 'Slekkur á hungrinu', 'Stöðvar vöxt'], x: 'Hreyfifærni batnar líka.', r: ['pw_vaxt'] },
  ],
}
