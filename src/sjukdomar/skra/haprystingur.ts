import type { Sjukdomur } from '../gerd'

export const haprystingur: Sjukdomur = {
  id: 'haprystingur', n: 'Háþrýstingur', flokkur: 'hjarta', lina: 'Þögult álag á æðar og hjarta', litur: '#ff8a6a', leit: 'blóðþrýstingur hypertension', iBlodi: true,
  hvar: {
    h: 'Of mikill þrýstingur á æðarnar', x: 'Þrýstingurinn sjálfur finnst sjaldnast en hann skemmir æðar, hjarta, heila og nýru með tímanum. Smelltu á stað.', b: 'Ro 332; 399',
    stadir: [
      { id: 'hjarta', n: 'Hjarta', p: [0.3, 3.65, 0.75], hl: 100, lif: ['hjarta'], m: 'Vinnur á móti þrýstingi', an: { h: 'Dælir á móti hóflegum þrýstingi', x: 'Vinstri slegill þarf að yfirvinna þrýstinginn í ósæðinni í hverju slagi.', b: '399' }, med: { h: 'Veggurinn þykknar', x: 'Slegillinn þarf að ýta fastar. Vöðvafrumurnar stækka og veggurinn þykknar. Á endanum getur hjartað bilað.', b: 'Ro 332, 367; 399' } },
      { id: 'heili', n: 'Heili', p: [0.4, 7.2, 0.4], hl: 80, lif: ['heili'], m: 'Hætta á slagi', an: { h: 'Þarf stöðugt blóðflæði', x: 'Slagæðar flytja blóð til heilans án afláts.' }, med: { h: 'Heilaslag', x: 'Þrýstingurinn flýtir fyrir æðakölkun og getur líka látið æð í heilanum bresta.', b: 'Ro 332, 333' } },
      { id: 'nyru', n: 'Nýru', p: [-0.75, 1.75, 0.1], hl: -80, lif: ['nyru'], m: 'Síurnar örast', an: { h: 'Stilla þrýstinginn', x: 'Nýrun stjórna salti og vatni og þar með blóðrúmmálinu.', b: 'Ro 332, 333' }, med: { h: 'Bæði orsök og fórnarlamb', x: 'Ef nýrun losa of lítið af salti hækkar þrýstingurinn. Þrengdir slagæðlingar í nýrunum valda svo örum í síunum.', b: 'Ro 333, 334' } },
      { id: 'aedar', n: 'Slagæðar', p: [-0.7, -2.2, 0.3], hl: -80, sv: 'aedar', d: 12, m: 'Veggirnir þykkna', an: { h: 'Víddin ræður viðnáminu', x: 'Litlir slagæðlingar víkka og þrengjast og stilla þannig viðnámið gegn blóðinu.', b: 'Gu 164' }, med: { h: 'Þykkari og þrengri', x: 'Æðaveggirnir þykkna og æðakölkun gengur hraðar. Viðnámið eykst og þrýstingurinn helst hár.', b: 'Ro 333, 334; 399' } },
    ],
  },
  bilun: {
    sena: 'Alag', horn: { fra: [1.4, 1, 14], a: [0.4, 0, 0] }, lykill: [['#d02a32', 'Blóð'], ['#c0453f', 'Hjartavöðvi']],
    heil: { h: 'Slegillinn tæmir sig auðveldlega', x: 'Þrýstingurinn í ósæðinni er hóflegur. Veggur vinstri slegils er mátulega þykkur og slegillinn fyllist vel á milli slaga.', b: 'Gu 106' },
    sjuk: { h: 'Hjartað byggir upp vöðva', x: 'Slegillinn þarf að yfirvinna hærri þrýsting. Veggurinn þykknar og getur þrengt að holinu. Þykkari vöðvi þarf meira súrefni en háræðunum fjölgar ekki að sama skapi.', b: 'Ro 367; 399' },
  },
  framvinda: {
    sena: 'Slagaedlingur', horn: { fra: [1.6, 1.4, 13.5], a: [0.5, 0, 0] }, lykill: [['#eaa596', 'Æðaþel'], ['#c8564e', 'Sléttur vöðvi'], ['#e8a0c0', 'Prótein úr blóðvökva']],
    stig: [
      { n: 'Heilbrigt', h: 'Víður slagæðlingur', x: 'Veggurinn er þunnur og blóðið rennur auðveldlega í gegn.', b: 'Ro 334' },
      { n: 'Herptur', h: 'Vöðvinn spennist', x: 'Æðin dregst saman og viðnámið eykst.', b: 'Ro 333' },
      { n: 'Þykkur', h: 'Þrengslin festast', x: 'Langvinnur herpingur getur látið vegginn þykkna varanlega.', b: 'Ro 333' },
      { n: 'Glerkennd hersli', h: 'Prótein leka í vegginn', x: 'Þrýstingurinn skaddar æðaþelið. Prótein úr blóðvökva síast inn í vegginn, hann verður einsleitur og holið þröngt.', b: 'Ro 334' },
    ],
    smatt: 'Hjá um 90 til 95% finnst engin ein orsök. Erfðir, salt, streita, offita og reykingar eiga þátt í því.',
  },
  einkenni: [
    { id: 'ekkert', n: 'Oftast engin', p: [0.25, 3.8, 0.7], x: 'Þrýstingurinn getur skemmt líffæri árum saman án þess að neitt finnist.', kedja: ['Skemmdirnar koma hægt og valda ekki verkjum.', 'Þrýstingurinn er of hár árum saman.', 'Viðnám í slagæðlingum er aukið eða nýrun halda í of mikið salt.'], b: '399; Ro 333' },
    { id: 'maedi', n: 'Mæði', p: [-0.9, 3.9, 0.5], x: 'Seint merki um að hjartað sé farið að gefa eftir.', kedja: ['Blóð safnast fyrir í lungunum.', 'Vinstri slegill er stífur eða þreyttur.', 'Veggur hans þykknaði af álaginu.', 'Blóðþrýstingurinn var of hár lengi.'], b: 'Ro 332, 366, 367' },
    { id: 'slag', n: 'Skyndileg lömun', p: [0.4, 7.2, 0.4], x: 'Getur verið heilaslag. Það þarf hjálp strax.', kedja: ['Hluti heilans fær ekki blóð eða þar blæðir.', 'Æð stíflast eða brestur.', 'Þrýstingurinn hefur skemmt æðavegginn og flýtt fyrir æðakölkun.'], b: 'Ro 332, 333' },
  ],
  maeling: {
    h: 'Blóðþrýstingur', x: 'Efri talan er þrýstingurinn þegar hjartað dregst saman. Dragðu sleðann og fylgstu með æðinni. Mörkin eru úr evrópskum leiðbeiningum frá 2024 og stigin tvö úr Tortora. Tortora setur forstig við 80 í neðri tölu, ekki 70.', b: '399', r: ['mccarthy25'], heiti: 'Efri tala blóðþrýstings', eining: 'mmHg', min: 90, max: 200, skref: 1, byrjun: 115,
    bil: [
      { til: 120, n: 'Eðlilegt', litur: '#7fe0b0', x: 'Undir 120 og neðri talan undir 70.', s: 0 },
      { til: 140, n: 'Forstig', litur: '#ffe27a', x: 'Frá 120 til 139, eða neðri tala frá 70 til 89.', s: 0.34 },
      { til: 160, n: 'Háþrýstingur, 1. stig', litur: '#ffb14a', x: 'Frá 140 til 159, eða neðri tala frá 90 til 99.', s: 0.67 },
      { til: 999, n: 'Háþrýstingur, 2. stig', litur: '#ff6a5a', x: 'Frá 160, eða neðri tala frá 100.', s: 1 },
    ],
  },
  kedja: ['Hjartað dælir kröftuglega', 'Angíótensín II verður til', 'Angíótensín II sest á æðavegginn', 'Slagæðlingar herpast', 'Þrýstingurinn helst hár'],
  lyf: [{ id: 'amlodipin', skref: 'Æðin', hlekkur: 3 }, { id: 'lisinopril', skref: 'Lungun', hlekkur: 1 }, { id: 'losartan', skref: 'Æðin', hlekkur: 2 }, { id: 'metoprolol', skref: 'Hjartað', hlekkur: 0 }, { id: 'hydroklortiazid', skref: 'Æðarnar', hlekkur: 3 }, { id: 'verapamil', skref: 'Æðin', hlekkur: 3 }, { id: 'spironolakton', skref: 'Safnpíplan', hlekkur: 4 }],
  spurn: [
    { q: 'Hver er orsök háþrýstings hjá flestum?', o: ['Engin ein orsök finnst', 'Æxli í nýrnahettu', 'Þrengd nýrnaslagæð', 'Ofvirkur skjaldkirtill'], x: 'Hjá um 90% er hann frumkominn og margt leggst á eitt. Algengasta þekkta orsökin er of mikið aldósterón úr nýrnahettum. Hún fannst hjá um 6% í rannsókn á 1.672 manns.', b: 'Ro 333, 334; 399', r: ['omura04', 'monticone17'] },
    { q: 'Hvað verður um vinstri slegil við langvinnan háþrýsting?', o: ['Veggurinn þykknar', 'Veggurinn þynnist strax', 'Hann hættir að slá', 'Hann færist til hægri'], x: 'Hann þarf að yfirvinna hærri þrýsting og vöðvafrumurnar stækka.', b: 'Ro 367; 399' },
    { q: 'Hvaða þrýstingur telst háþrýstingur á 1. stigi hjá Tortora?', o: ['140–159 / 90–99', '120–139 / 80–89', '110–119 / 70–79', '100–109 / 60–69'], x: '120–139 er forstig en 140 og hærra er háþrýstingur.', b: '399' },
    { q: 'Hvað einkennir glerkennd hersli í slagæðlingum?', o: ['Prótein úr blóðvökva síast inn í vegginn', 'Fita myndar skellu', 'Bakteríur setjast í vegginn', 'Æðin víkkar út'], x: 'Skaddað æðaþel lekur og sléttir vöðvar mynda meira millifrumuefni.', b: 'Ro 334' },
  ],
  visb: ['Manneskjan finnur ekki fyrir neinu.', 'Hún er samt í aukinni hættu á hjartabilun, nýrnabilun og slagi.', 'Veggur vinstri slegils hefur þykknað.', 'Mæling á handlegg sýnir 165 yfir 102.'],
}
