import type { Heilkenni } from '../gerd'

export const criduchat: Heilkenni = {
  id: 'criduchat', n: 'Cri du chat', lina: 'Bút vantar á stutta arm litnings 5', litur: '#e0a040', leit: 'cri du chat syndrome 5p deletion 5p- cat cry grátur kattar litningur 5 lejeune úrfelling FISH CTNND2',
  skref: [
    {
      t: 'Búturinn', h: 'Endann vantar á annan litning 5', x: 'Við eigum tvö eintök af litningi 5. Í Cri du chat vantar bút af stutta arminum á öðru þeirra. Genin þar eru þá aðeins til í einu eintaki.', b: 'Ro 237', r: ['cri_yfirlit'], vissa: 'stadfest', sena: 'Buturinn',
      lykill: [['#6a94c8', 'Litningur 5'], ['#ffb84a', 'Endinn'], ['#e09a50', 'Afgangur stutta armsins']],
      kostir: [
        { n: 'Heill', x: 'Báðir litningar eru jafn langir.' },
        { n: 'Lítill bútur', x: 'Minnstu bútarnir eru um 5 milljónir basapara.', r: ['cri_yfirlit'] },
        { n: 'Stór bútur', x: 'Þeir stærstu eru um 40 milljónir. Stærri bútur hefur oftast meiri áhrif.', r: ['cri_yfirlit'] },
      ],
    },
    {
      t: 'Gráturinn', h: 'Hár tónn sem minnir á kött', x: 'Nafnið er franska og þýðir grátur kattar. Hann heyrist strax eftir fæðingu og er hár og einsleitur.', r: ['cri_yfirlit', 'cri_ryni'], vissa: 'liklegt', sena: 'Graturinn',
      kostir: [
        { n: 'Flest börn', x: 'Gráturinn er dýpri og blandaður fleiri tónum.' },
        { n: 'Cri du chat', x: 'Barkakýlið er lítið og þröngt. Líklega skiptir stjórn heilans á röddinni líka máli.', r: ['cri_yfirlit'] },
      ],
      smatt: 'Bylgjurnar sýna muninn en eru ekki upptaka. Gráturinn heyrist ekki hjá öllum.',
    },
    {
      t: 'Svæðin', h: 'Hvert svæði á sinn þátt', x: 'Einkennin fara eftir því hvaða hluti armsins tapast. Sumir eru þess vegna með grátinn en fá af hinum einkennunum.', r: ['cri_yfirlit'], vissa: 'liklegt', sena: 'Svaedin',
      kostir: [
        { n: '5p15.3', x: 'Þegar þetta svæði vantar kemur gráturinn.', r: ['cri_yfirlit'] },
        { n: '5p15.2', x: 'Þetta svæði tengist andlitinu, litlu höfði og þroskanum. Þar er genið CTNND2 sem taugafrumur nota.', r: ['cri_yfirlit'] },
      ],
      smatt: 'Myndin sýnir aðeins efri enda litningsins.',
    },
    {
      t: 'Einkennin', h: 'Breytast með aldrinum', x: 'Smelltu á staðina.', r: ['cri_yfirlit'], vissa: 'stadfest',
      stadir: [
        { id: 'hofud', n: 'Höfuð', p: [0.2, 7.35, 0.5], hl: 90, lif: ['heili'], d: 7, m: 'Lítið', med: { h: 'Höfuð', x: 'Höfuðið er lítið og það verður greinilegra með aldrinum. Krampar eru sjaldgæfir.', r: ['cri_yfirlit'] } },
        { id: 'andlit', n: 'Andlit', p: [-0.3, 6.6, 0.55], hl: -90, sv: 'blettur', d: 7, m: 'Kringlótt í fyrstu', med: { h: 'Andlit', x: 'Andlitið er kringlótt hjá ungbörnum og bilið á milli augna breitt.', r: ['cri_yfirlit'] } },
        { id: 'hals', n: 'Barkakýli', p: [0.15, 5.45, 0.35], hl: 90, sv: 'blettur', d: 7, m: 'Lítið og þröngt', med: { h: 'Barkakýli', x: 'Lögun þess á líklega þátt í grátnum.', r: ['cri_yfirlit'] } },
        { id: 'magi', n: 'Næring', p: [0.35, 2.55, 0.6], hl: 90, lif: ['magi'], d: 7, m: 'Erfitt að nærast', med: { h: 'Næring', x: 'Ungbörn sjúga oft illa og fá bakflæði. Þau þyngjast hægt.', r: ['cri_yfirlit'] } },
        { id: 'bak', n: 'Bak', p: [-0.15, 2.3, 0.3], hl: -90, sv: 'blettur', d: 8, m: 'Getur sveigst', med: { h: 'Bak', x: 'Hryggurinn getur sveigst til hliðar þegar barnið stækkar.', r: ['cri_yfirlit'] } },
        { id: 'vodvar', n: 'Vöðvar', p: [-0.85, -1.9, 0.4], hl: -90, sv: 'blettur', d: 10, m: 'Slappir, síðar stífir', med: { h: 'Vöðvar', x: 'Vöðvarnir eru slappir hjá ungbörnum en verða stífari síðar.', r: ['cri_yfirlit'] } },
      ],
    },
    {
      t: 'Tölurnar', h: 'Gráturinn er algengastur', x: 'Þetta kom fram í ítalskri skrá um fólk með Cri du chat.', r: ['cri_yfirlit'], vissa: 'stadfest', sena: 'Tolur',
      kostir: [
        { n: 'Hár grátur', x: 'Um 96 af hverjum 100.', r: ['cri_yfirlit'] },
        { n: 'Kringlótt andlit', x: 'Um 84 af hverjum 100.', r: ['cri_yfirlit'] },
        { n: 'Breitt bil á milli augna', x: 'Um 81 af hverjum 100.', r: ['cri_yfirlit'] },
      ],
    },
    {
      t: 'Þroskinn', h: 'Hægar en áfram', x: 'Börnin læra margt þótt það taki lengri tíma. Þau skilja meira en þau geta sagt. Þjálfun frá unga aldri skiptir miklu og sum nota tákn eða tæki til að tjá sig.', r: ['cri_yfirlit', 'cri_ryni'], vissa: 'stadfest', sena: 'Afangar',
      kostir: [
        { n: 'Ganga', x: 'Um helmingur gengur sjálfur þriggja ára og hin læra það síðar.', r: ['cri_yfirlit'] },
        { n: 'Klæða sig', x: 'Um helmingur getur það fimm ára.', r: ['cri_yfirlit'] },
        { n: 'Tala', x: 'Um helmingur notar stuttar setningar fimm og hálfs árs.', r: ['cri_yfirlit'] },
        { n: 'Við tíu ára aldur', x: 'Þá nota nær öll stuttar setningar.', r: ['cri_yfirlit'] },
      ],
      smatt: 'Munurinn á milli barna er mikill.',
    },
    {
      t: 'Heilinn', h: 'Brúin er oft lítil', x: 'Í rannsókn á 14 manns sáust breytingar aftast í höfuðkúpunni hjá öllum.', r: ['cri_heili'], vissa: 'liklegt', sena: 'Heilinn',
      kostir: [
        { n: 'Brúin', x: 'Hún var lítil hjá 13 af 14.', r: ['cri_heili'] },
        { n: 'Hvelatengslin', x: 'Þau voru breytt hjá 11 af 14.', r: ['cri_heili'] },
      ],
      smatt: 'Hópurinn var lítill svo tölurnar geta breyst.',
      hlekkir: [['#/heilkenni/dandywalker', 'Dandy-Walker: litli heilinn']],
    },
    {
      t: 'Upphafið', h: 'Oftast ný breyting', x: 'Hjá um 85 af hverjum 100 er breytingin ný og finnst ekki hjá foreldrunum. Þá eru hverfandi líkur á að það gerist aftur í sömu fjölskyldu.', r: ['cri_yfirlit', 'cri_ryni'], vissa: 'stadfest', sena: 'Uppruninn',
      kostir: [
        { n: 'Ný breyting', x: 'Oftast er það litningurinn frá föður sem hefur brotnað.', r: ['cri_yfirlit'] },
        { n: 'Flutningur hjá foreldri', x: 'Foreldrið er með allt erfðaefnið en bút á röngum stað. Barnið getur þá fengið of lítið. Hér eru líkurnar mun meiri á að það endurtaki sig.', r: ['cri_yfirlit'] },
      ],
      hlekkir: [['#/heilkenni/digeorge', '22q11: annar litningur sem missir bút']],
    },
    {
      t: 'Greiningin', h: 'Litningarnir skoðaðir', x: 'Gráturinn vekur grun en litningarnir skera úr.', r: ['cri_yfirlit'], vissa: 'stadfest', sena: 'Greiningin',
      kostir: [
        { n: 'Litningarannsókn', x: 'Í smásjá sést að annar litningurinn er styttri. Mjög litlir bútar geta þó leynst.', r: ['cri_yfirlit'] },
        { n: 'FISH', x: 'Lýsandi merki festist við svæðið sem leitað er að. Ef það vantar lýsir aðeins annar litningurinn þar.', r: ['cri_yfirlit'] },
      ],
      smatt: 'Rauða merkið er til viðmiðunar og sést á báðum.',
    },
    {
      t: 'Fjöldinn', h: 'Einn af 15.000 til 50.000', x: 'Þetta er með fyrstu heilkennum sem voru rakin til litningagalla.', b: 'Ro 237', r: ['cri_yfirlit'], vissa: 'liklegt', sena: 'Fjoldinn', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
    },
  ],
  breytt: [
    { n: 'Horfurnar', adur: 'Eldri rannsóknir lýstu mjög mikilli skerðingu hjá öllum.', nu: 'Börn sem alast upp heima og fá þjálfun snemma ná betri árangri.', vissa: 'stadfest', r: ['cri_yfirlit'] },
    { n: 'Kortið', adur: 'Talið var að eitt lítið svæði, 5p15.2, réði öllu.', nu: 'Svæðin eru að minnsta kosti tvö. Annað tengist grátnum og hitt öðrum einkennum.', vissa: 'liklegt', r: ['cri_yfirlit'] },
  ],
  spurn: [
    { q: 'Hvaða litning vantar bút á?', o: ['Litning 5', 'Litning 21', 'Litning 22', 'X-litninginn'], x: 'Búturinn er af stutta arminum.', b: 'Ro 237' },
    { q: 'Hvað þýðir nafnið Cri du chat?', o: ['Grátur kattar', 'Auga kattar', 'Lítill köttur', 'Þögult barn'], x: 'Ungbörnin gráta með háum tóni.', r: ['cri_yfirlit'] },
    { q: 'Hvað á líklega þátt í grátnum?', o: ['Lítið og þröngt barkakýli', 'Stór tunga', 'Stífla í nefi', 'Of stór lungu'], x: 'Líklega á taugakerfið líka þátt í honum.', r: ['cri_yfirlit'] },
    { q: 'Hvaða svæði tengist grátnum?', o: ['5p15.3', '5q31', '22q11', '7q11'], x: '5p15.2 tengist andliti og þroska.', r: ['cri_yfirlit'] },
    { q: 'Hvernig verður þetta oftast til?', o: ['Sem ný breyting á litningi', 'Með sýkingu á meðgöngu', 'Báðir foreldrar eru arfberar', 'Við fæðinguna'], x: 'Það á við um 85 af hverjum 100.', r: ['cri_ryni'] },
    { q: 'Hvað sýnir FISH?', o: ['Hvort ákveðið svæði er á litningnum', 'Hve hratt hjartað slær', 'Styrk hormóna', 'Stærð barkakýlis'], x: 'Lýsandi merki festist við svæðið ef það er til staðar.', r: ['cri_yfirlit'] },
  ],
}
