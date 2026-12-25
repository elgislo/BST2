import type { Heilkenni } from '../gerd'

export const osler: Heilkenni = {
  id: 'osler', n: 'Osler-Weber-Rendu', lina: 'Æðar tengjast beint og háræðarnar vantar', litur: '#e0607a', leit: 'osler weber rendu hht hereditary hemorrhagic telangiectasia blóðnasir æðar avm arteriovenous malformation blæðing',
  skref: [
    {
      t: 'Æðarnar', h: 'Háræðarnar vantar', x: 'Venjulega liggja háræðar á milli slagæðar og bláæðar. Hér tengjast æðarnar sums staðar beint. Slík tenging kallast arteriovenous malformation, eða AVM.', b: 'Ro 357–358', r: ['osl_avm'], vissa: 'stadfest', sena: 'Flaekjan',
      lykill: [['#d83a44', 'Súrefnisríkt blóð'], ['#5a62b8', 'Súrefnissnautt blóð']],
      kostir: [
        { n: 'Með háræðum', x: 'Blóðið hægir á sér í grönnum háræðum og skilar súrefni til vefjanna.', b: '370–372' },
        { n: 'Bein tenging', x: 'Blóðið streymir hratt í gegn og skilar litlu súrefni. Veggur flækjunnar er veikur og getur rofnað.', r: ['osl_avm'] },
      ],
      smatt: 'Heilkennið heitir líka hereditary hemorrhagic telangiectasia, skammstafað HHT.',
    },
    {
      t: 'Nefið', h: 'Blóðnasir eru algengasta einkennið', x: 'Litlar, víðar æðar liggja rétt undir slímhúðinni í nefinu. Þær kallast telangiectasia og rofna auðveldlega.', b: 'Ro 358', r: ['osl_nef'], vissa: 'stadfest', sena: 'Nefid',
      lykill: [['#e0607a', 'Telangiectasia'], ['#8ab8d8', 'Loft']],
      kostir: [
        { n: 'Flestir', x: 'Grannar háræðar liggja undir slímhúðinni.', r: ['osl_nef'] },
        { n: 'Með heilkennið', x: 'Meira en 90 af hverjum 100 fá blóðnasir einhvern tíma. Járn getur tapast með blóðinu og valdið blóðleysi.', r: ['osl_nef'] },
      ],
      hlekkir: [['#/sjukdomar/blodleysi', 'Blóðleysi']],
    },
    {
      t: 'Aldurinn', h: 'Einkennin koma smátt og smátt', x: 'Blóðnasir byrja oft í æsku. Þess vegna getur liðið langur tími þar til fólk veit að það er með heilkennið.', r: ['osl_avm'], vissa: 'stadfest', sena: 'Aldurinn',
      smatt: 'Einkennin eru mjög misjöfn, líka innan sömu fjölskyldu.',
    },
    {
      t: 'Einkennin', h: 'Æðarnar geta verið víða', x: 'Litlu æðarnar sjást á húð og slímhúð. Stærri tengingar geta verið í lungum, lifur og heila. Smelltu á staðina.', b: 'Ro 358', r: ['osl_avm'], vissa: 'stadfest',
      stadir: [
        { id: 'andlit', n: 'Varir og andlit', p: [-0.3, 6.4, 0.55], hl: -90, sv: 'blettur', d: 7, m: 'Rauðir blettir', med: { h: 'Varir og andlit', x: 'Blettirnir eru um 1 mm að stærð. Þeir hvítna þegar þrýst er á þá.', r: ['osl_avm'] } },
        { id: 'heili', n: 'Heili', p: [0.2, 7.1, 0.5], hl: 90, lif: ['heili'], d: 7, m: 'Beinar tengingar', med: { h: 'Heili', x: 'Sumir eru með beina tengingu milli æða í heilanum. Hún getur blætt.', r: ['osl_avm'] } },
        { id: 'lungu', n: 'Lungu', p: [-0.55, 4.1, 0.7], hl: -90, lif: ['lungu'], d: 7, m: 'Minna súrefni', med: { h: 'Lungu', x: 'Hluti blóðsins fer í gegnum lungun án þess að sækja súrefni.', r: ['osl_avm'] } },
        { id: 'lifur', n: 'Lifur', p: [-0.35, 2.7, 0.65], hl: -90, lif: ['lifur'], d: 7, m: 'Álag á hjartað', med: { h: 'Lifur', x: 'Stórar tengingar í lifur auka blóðflæðið til hjartans. Það getur valdið hjartabilun.', r: ['osl_avm'] } },
        { id: 'magi', n: 'Magi og þarmar', p: [0.35, 2.4, 0.6], hl: 90, lif: ['magi', 'skeifugorn', 'asgorn'], d: 7, m: 'Blæðing', med: { h: 'Magi og þarmar', x: 'Æðar í slímhúðinni geta blætt hægt og lengi. Þá getur blóðleysi verið fyrsta merkið.', b: 'Ro 358', r: ['osl_avm'] } },
      ],
    },
    {
      t: 'Lungun', h: 'Lungun eru líka sía', x: 'Litlir blóðkekkir úr bláæðum stoppa venjulega í háræðum lungnanna. Bein tenging hleypir þeim áfram.', r: ['osl_avm'], vissa: 'stadfest', sena: 'Sian',
      lykill: [['#a02838', 'Blóðkökkur']],
      kostir: [
        { n: 'Sían virkar', x: 'Kökkurinn festist í grannri æð í lungum og kemst ekki lengra.', r: ['osl_avm'] },
        { n: 'Gat í síunni', x: 'Kökkur eða bakteríur geta borist til heilans. Það getur valdið heilablóðfalli eða ígerð í heila.', r: ['osl_avm'] },
      ],
      hlekkir: [['#/sjukdomar/heilablodfall', 'Heilablóðfall'], ['#/heilkenni/hepatopulmonary', 'Hepatopulmonary syndrome']],
    },
    {
      t: 'Lokunin', h: 'Hægt er að loka tengingu í lungum', x: 'Grönn slanga er þrædd eftir æðum að tengingunni. Þar er skilinn eftir gormur sem stíflar æðina.', r: ['osl_avm'], vissa: 'stadfest', sena: 'Lokunin',
      lykill: [['#5a62b8', 'Súrefnissnautt blóð'], ['#d83a44', 'Súrefnisríkt blóð']],
      kostir: [
        { n: 'Fyrir', x: 'Súrefnissnautt blóð fer í gegnum flækjuna og blandast súrefnisríku blóði.', r: ['osl_avm'] },
        { n: 'Eftir', x: 'Flækjan fær ekki blóð. Það fer um háræðarnar í kring og sækir súrefni.', r: ['osl_avm'] },
      ],
      smatt: 'Tengingar í lungum finnast oft með ómun af hjarta. Loftbólum er sprautað í bláæð og fylgst er með því hvort þær sleppa í gegnum lungun.',
    },
    {
      t: 'Erfðir', h: 'Eitt breytt gen dugar', x: 'Erfðirnar eru ríkjandi. Oftast er breytingin í geninu ENG eða ACVRL1. Bæði tengjast TGF-β, sem stýrir vexti æða.', b: 'Ro 357–358', r: ['osl_avm'], vissa: 'stadfest', sena: 'Erfdir',
      lykill: [['#f0a040', 'Breytt gen'], ['#e8dcf0', 'Heilt gen']],
      kostir: [
        { n: 'Heilt gen', x: 'Barnið fær heila genið og er ekki með heilkennið.', b: 'Ro 358' },
        { n: 'Breytt gen', x: 'Barnið er með heilkennið. Einkennin geta samt orðið önnur en hjá foreldrinu.', b: 'Ro 358', r: ['osl_nef'] },
      ],
      smatt: 'Tengingar í lungum og heila eru algengari með breytingu í ENG. Tengingar í lifur eru algengari með breytingu í ACVRL1.',
    },
    {
      t: 'Lyfin', h: 'Lyf sem hægja á nýjum æðum', x: 'Boðefnið VEGF er hækkað hjá mörgum. Það ýtir undir vöxt nýrra æða. Bevacizumab er mótefni sem grípur VEGF.', b: 'GG 1738; RD 728', r: ['osl_nef', 'osl_poma'], vissa: 'liklegt', sena: 'Lyfid',
      lykill: [['#e8d870', 'VEGF'], ['#6ac0a8', 'Bevacizumab']],
      kostir: [
        { n: 'Án lyfs', x: 'VEGF binst æðaþelinu og æðar vaxa.', b: 'GG 1738; RD 728' },
        { n: 'Með lyfi', x: 'Í lítilli rannsókn þurftu færri blóðgjöf. Meginmarkmið hennar náðist þó ekki.', r: ['osl_nef'] },
      ],
      smatt: 'Lyfið pomalidomide dró úr blóðnösum í rannsókn með 144 þátttakendum. Fækkun daufkyrninga, hægðatregða og útbrot voru algengari en með lyfleysu.',
    },
    {
      t: 'Fjöldinn', h: 'Um einn af hverjum 5.000', x: 'Hver punktur er ein manneskja. Líklega eru margir með heilkennið án þess að vita af því.', r: ['osl_nef', 'osl_avm'], vissa: 'liklegt', sena: 'Fjoldinn', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      smatt: 'Á eyjunni Curaçao í Karíbahafi er það miklu algengara, um einn af hverjum 1.330.',
    },
  ],
  breytt: [
    { n: 'Genin', adur: 'Talið var að svæði á litningi 5 ylli einni gerð heilkennisins.', nu: 'Nýrri rannsóknir hafa útilokað það svæði.', vissa: 'stadfest', r: ['osl_nef'] },
    { n: 'Nefúði', adur: 'Vonir voru bundnar við bevacizumab sem nefúða.', nu: 'Í rannsóknum virkaði úðinn ekki betur en lyfleysa.', vissa: 'stadfest', r: ['osl_nef'] },
  ],
  spurn: [
    { q: 'Hvað vantar á milli æðanna?', o: ['Háræðar', 'Hjartalokur', 'Sogæðar', 'Taugar'], x: 'Slagæð og bláæð tengjast beint.', r: ['osl_avm'] },
    { q: 'Hvert er algengasta einkennið?', o: ['Blóðnasir', 'Hárlos', 'Heyrnartap', 'Hósti'], x: 'Meira en 90 af hverjum 100 fá þær einhvern tíma.', r: ['osl_nef'] },
    { q: 'Hvers vegna getur blóðkökkur komist til heilans?', o: ['Hann sleppur fram hjá háræðum lungna', 'Hann fer um meltingarveginn', 'Hann verður til í mænunni', 'Hann fer með sogæðum'], x: 'Háræðar lungnanna sía venjulega kekki úr blóðinu.', r: ['osl_avm'] },
    { q: 'Hverjar eru líkurnar ef annað foreldrið er með heilkennið?', o: ['50%', '0%', '25%', '100%'], x: 'Erfðirnar eru ríkjandi og eitt breytt gen dugar.', b: 'Ro 358' },
    { q: 'Hvað gerir gormurinn?', o: ['Stíflar beinu tenginguna', 'Víkkar berkjurnar', 'Styrkir hjartað', 'Leysir upp kekki'], x: 'Blóðið fer þá um háræðarnar í kring.', r: ['osl_avm'] },
    { q: 'Hvað grípur bevacizumab?', o: ['VEGF', 'Insúlín', 'Kalsíum', 'Súrefni'], x: 'VEGF ýtir undir vöxt nýrra æða.', b: 'GG 1738; RD 728' },
  ],
}
