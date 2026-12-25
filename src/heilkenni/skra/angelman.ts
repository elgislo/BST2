import type { Heilkenni } from '../gerd'

export const angelman: Heilkenni = {
  id: 'angelman', n: 'Angelman', lina: 'Eitt gen frá móður þagnar í taugafrumum', litur: '#a878f0', leit: 'angelman ube3a litningur 15 erfðamerking imprinting flog flogaveiki heilarit antisense',
  skref: [
    {
      t: 'Genið', h: 'Taugafrumur treysta á eitt eintak', x: 'Genið UBE3A er á litningi 15. Í taugafrumum er aðeins eintak móður lesið.', b: 'Ro 244', r: ['an_svefn'], vissa: 'stadfest', sena: 'Genin',
      lykill: [['#a878f0', 'UBE3A'], ['#ff5a6a', 'RNA sem þaggar genið'], ['#ffe9a0', 'mRNA']],
      kostir: [
        { n: 'Aðrar frumur', x: 'Í flestum öðrum frumum líkamans eru bæði eintökin lesin.', b: 'Ro 244', r: ['an_mys'] },
        { n: 'Taugafruma', x: 'Langt RNA er lesið á móti geni föður og þaggar það. Aðeins eintak móður er eftir.', r: ['an_svefn', 'an_mys'] },
        { n: 'Angelman', x: 'Eintak móður vantar eða er bilað. Eintak föður er heilt en þaggað.', b: 'Ro 244', r: ['an_mys'] },
      ],
      smatt: 'Myndin er einfölduð. Gylltu kubbarnir eru genin sem skipta máli í Prader-Willi. Þar er þessu öfugt farið og það vantar framlag föður.',
    },
    {
      t: 'Hvernig', h: 'Nokkrar leiðir að sama stað', x: 'Um 1 af hverjum 12.000 til 20.000 er með Angelman. Alltaf vantar virkt UBE3A frá móður.', r: ['an_svefn', 'an_minni'], vissa: 'stadfest', sena: 'Leidir',
      kostir: [
        { n: 'Bútur dettur út', x: 'Hjá um 70 af hverjum 100 vantar bút í litning 15 frá móður. Þá vantar fleiri gen og áhrifin verða oft meiri.', r: ['an_minni', 'an_mys'] },
        { n: 'Villa í geninu', x: 'Hjá um 10 af hverjum 100 er stafavilla í UBE3A frá móður.', r: ['an_minni'] },
        { n: 'Tveir frá föður', x: 'Hjá um 5 af hverjum 100 koma báðir litningar 15 frá föður. Hjá öðrum 5 er litningur móður ranglega merktur eins og föður.', r: ['an_minni'] },
      ],
    },
    {
      t: 'Tiltektin', h: 'UBE3A merkir prótein til niðurrifs', x: 'Frumur henda stöðugt gömlum próteinum. UBE3A er ensím sem festir á þau miða sem heitir úbíkvitín.', b: 'Al 251, 252; Ro 244', r: ['an_svefn'], vissa: 'liklegt', sena: 'Tiltekt',
      lykill: [['#6fb0e8', 'Prótein'], ['#8ae06a', 'Úbíkvitín'], ['#a878f0', 'UBE3A']],
      kostir: [
        { n: 'Með UBE3A', x: 'Merkt prótein fara í próteasóm sem tætir þau niður.', b: 'Al 251, 252' },
        { n: 'Án UBE3A', x: 'Færri prótein fá miða og niðurrifið minnkar. Ekki er ljóst hvaða prótein skipta mestu.', b: 'Ro 244', r: ['an_svefn'] },
      ],
      smatt: 'Önnur ensím merkja líka prótein, svo tiltektin stöðvast ekki alveg eins og hér sýnist.',
    },
    {
      t: 'Heilaritið', h: 'Hægar bylgjur og flog', x: 'Heilarit sýnir takt margra taugafrumna í einu. Í Angelman er meira af hægum bylgjum.', b: 'Gu 723, 724', r: ['an_mys', 'an_svefn'], vissa: 'stadfest', sena: 'Heilarit',
      kostir: [
        { n: 'Vakandi', x: 'Frumurnar vinna hver að sínu. Bylgjurnar verða lágar og hraðar.', b: 'Gu 723, 724' },
        { n: 'Angelman', x: 'Hægu bylgjurnar eru sterkari, líka á milli floga.', r: ['an_mys', 'an_svefn'] },
        { n: 'Í flogi', x: 'Margar frumur senda boð samtímis. Um 80 til 90 af hverjum 100 fá flog, oftast fyrst fyrir þriggja ára aldur.', b: 'Gu 725, 726', r: ['an_fullord', 'an_mys'] },
      ],
      smatt: 'Línurnar eru teiknaðar til skýringar en ekki teknar af raunverulegu heilariti.',
    },
    {
      t: 'Fullorðnir', h: 'Fátt um orð, margt sagt', x: 'Hér standa 100 manns. Tölurnar eru úr rannsókn á 110 manns á aldrinum 16 til 50 ára.', r: ['an_fullord'], vissa: 'stadfest', sena: 'Hundradid', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      kostir: [
        { n: 'Tala', x: '13 af hverjum 100 nota fimm orð eða fleiri.', r: ['an_fullord'] },
        { n: 'Tjá sig samt', x: 'Í eldri rannsókn gátu um 68 af hverjum 100 látið vita hvað þau þurftu, mest með látbragði.', r: ['an_fullord'] },
        { n: 'Ganga', x: '68 af hverjum 100 ganga án stuðnings. Göngulagið er oft óstöðugt.', b: 'Ro 244', r: ['an_fullord'] },
        { n: 'Sofa illa', x: '72 af hverjum 100 eiga erfitt með svefn. Hann er samt oft betri en í æsku.', r: ['an_fullord'] },
      ],
    },
    {
      t: 'Hvar', h: 'Mest í taugakerfinu', x: 'Smelltu á stað.', r: ['an_fullord'], vissa: 'stadfest',
      stadir: [
        { id: 'heili', n: 'Heili', p: [0.25, 7.35, 0.5], hl: 90, lif: ['heili'], d: 7, m: 'Þroski og gleði', med: { h: 'Þroski og gleði', x: 'Þroskahömlunin er mikil og börn fara seint að ganga, að meðaltali á fjórða ári. Mörg brosa og hlæja oft.', b: 'Ro 244', r: ['an_fullord'] } },
        { id: 'bak', n: 'Hryggur', p: [0, 3.2, 0.1], hl: -90, sv: 'blettur', d: 8, m: 'Hryggskekkja', med: { h: 'Hryggskekkja', x: 'Um helmingur fullorðinna er með skekkju í hrygg.', r: ['an_fullord'] } },
        { id: 'ristill', n: 'Ristill', p: [0.6, 1.9, 0.6], hl: 90, lif: ['risristill', 'thverristill', 'fallristill'], d: 7, m: 'Hægðatregða', med: { h: 'Hægðatregða', x: 'Um 85 af hverjum 100 fullorðnum fá hægðatregðu.', r: ['an_fullord'] } },
      ],
    },
    {
      t: 'Ný meðferð', h: 'Að vekja gen föður', x: 'Eintak föður er heilt. Reynt er að vekja það með stuttum þráðum sem setjast á RNA-ið sem þaggar.', r: ['an_mys', 'an_svefn'], vissa: 'ovist', sena: 'Lyfin',
      lykill: [['#ff5a6a', 'RNA sem þaggar'], ['#7ae0a0', 'Lyfið'], ['#a878f0', 'UBE3A']],
      kostir: [
        { n: 'Án lyfs', x: 'RNA-ið þaggar gen föður og ekkert UBE3A verður til.', r: ['an_mys'] },
        { n: 'Með lyfi', x: 'Lyfið lætur frumuna eyða RNA-inu og genið vaknar. Í músum löguðust heilarit og svefn.', r: ['an_mys'] },
      ],
      smatt: 'Fyrstu rannsóknir á fólki lofa góðu en eru litlar. Enn er ekki vitað hve mikið þetta hjálpar.',
    },
  ],
  breytt: [
    { n: 'Nafnið', adur: 'Heilkennið var kennt við glaðar brúður.', nu: 'Nú er það kennt við lækninn Harry Angelman sem lýsti því árið 1965.', vissa: 'stadfest', b: 'Ro 244', r: ['an_svefn'] },
    { n: 'Tal', adur: 'Sá sem talar ekki skilur ekki.', nu: 'Mörg skilja talsvert meira en þau geta sagt og tjá sig með látbragði.', vissa: 'stadfest', r: ['an_fullord'] },
    { n: 'Tíminn', adur: 'Meðferð kemur aðeins að gagni rétt eftir fæðingu.', nu: 'Heilarit og svefn löguðust líka í ungum og fullorðnum músum. Óvíst er hvort það sama á við um fólk.', vissa: 'ovist', r: ['an_mys'] },
  ],
  spurn: [
    { q: 'Hvaða gen skiptir öllu í Angelman?', o: ['UBE3A frá móður', 'UBE3A frá föður', 'FMR1', 'TBX1'], x: 'Í taugafrumum er eintak föður þaggað.', b: 'Ro 244' },
    { q: 'Hvað þaggar UBE3A frá föður í taugafrumum?', o: ['RNA sem er lesið á móti geninu', 'Genið vantar', 'Kalk', 'Próteasóm'], x: 'Nýju lyfin beinast að þessu RNA.', r: ['an_mys', 'an_svefn'] },
    { q: 'Hvað gerir próteinið UBE3A?', o: ['Festir úbíkvitín á prótein', 'Smíðar mRNA', 'Flytur súrefni', 'Opnar natríumgöng'], x: 'Merktu próteinin fara í próteasóm.', b: 'Al 251, 252' },
    { q: 'Sami bútur dettur úr litningi 15. Hvað ræður því hvort úr verður Angelman eða Prader-Willi?', o: ['Frá hvoru foreldri litningurinn kom', 'Kyn barnsins', 'Aldur móður', 'Hvort barnið er fyrirburi'], x: 'Vanti bútinn frá móður verður það Angelman, frá föður Prader-Willi.', b: 'Ro 244' },
    { q: 'Hvað einkennir heilaritið á milli floga?', o: ['Sterkar hægar bylgjur', 'Engar bylgjur', 'Aðeins mjög hraðar bylgjur', 'Það er alltaf eins og hjá öðrum'], x: 'Þetta sést bæði hjá fólki og músum.', r: ['an_mys'] },
    { q: 'Hvernig eiga nýju þræðirnir að virka?', o: ['Þeir vekja gen föður', 'Þeir bæta við nýjum litningi', 'Þeir loka próteasómum', 'Þeir slökkva á geni móður'], x: 'Genið er heilt og þarf aðeins að losna við þöggunina.', r: ['an_mys'] },
  ],
}
