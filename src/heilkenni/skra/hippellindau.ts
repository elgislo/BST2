import type { Heilkenni } from '../gerd'

export const hippellindau: Heilkenni = {
  id: 'hippellindau', n: 'Von Hippel-Lindau-heilkenni', lina: 'Frumur halda að þær vanti súrefni', litur: '#5aa8c0', leit: 'von hippel lindau syndrome vhl hif hemangioblastoma nýrnakrabbamein æxli súrefni belzutifan',
  skref: [
    {
      t: 'Skynjarinn', h: 'Rangt boð um súrefnisskort', x: 'Fruman býr stöðugt til próteinið HIF. Það kveikir á genum sem hjálpa í súrefnisskorti. VHL-próteinið sér um að eyða því þegar nóg er af súrefni.', b: 'Ro 192', r: ['vhl_nytt'], vissa: 'stadfest', sena: 'Skynjarinn',
      lykill: [['#e8904a', 'HIF'], ['#5aa8c0', 'VHL-prótein'], ['#e86a6a', 'Súrefni'], ['#e8d870', 'Boð']],
      kostir: [
        { n: 'Nóg súrefni', x: 'VHL merkir HIF og það er brotið niður.', b: 'Ro 192', r: ['vhl_nytt'] },
        { n: 'Lítið súrefni', x: 'HIF er látið í friði, fer inn í kjarnann og biður meðal annars um nýjar æðar.', b: 'Ro 192', r: ['vhl_nytt'] },
        { n: 'Án VHL', x: 'HIF er alltaf virkt þótt nóg sé af súrefni.', b: 'Ro 847', r: ['vhl_nytt'] },
      ],
    },
    {
      t: 'Nýjar æðar', h: 'Hnútar fullir af æðum', x: 'Eitt af því sem HIF kveikir á er VEGF, sem örvar vöxt æða. Æxlin eru því mjög æðarík.', b: 'Ro 192, 847', r: ['vhl_nytt'], vissa: 'stadfest', sena: 'Aedarnar',
      lykill: [['#c8505a', 'Æðar'], ['#d8b0b8', 'Æxlisfrumur'], ['#e8d870', 'VEGF']],
      kostir: [
        { n: 'Án boða', x: 'Vefurinn hefur þær æðar sem hann þarf.', b: 'Ro 192' },
        { n: 'Með stöðugum boðum', x: 'Fínar æðar vaxa þétt saman. Slíkur hnútur í taugakerfinu heitir hemangioblastoma og er góðkynja.', b: 'Ro 847', r: ['vhl_taug'] },
      ],
    },
    {
      t: 'Litli heilinn', h: 'Góðkynja en þarf pláss', x: 'Hemangioblastoma í litla heila er oft fyrsta merkið. Það getur truflað jafnvægi og valdið höfuðverk.', b: 'Ro 847', r: ['vhl_taug'], vissa: 'stadfest', sena: 'Litliheili',
      lykill: [['#e05060', 'Hnútur'], ['#7ab8d8', 'Vökvablaðra']],
      kostir: [
        { n: 'Hnúturinn', x: 'Hann getur verið lítill og óbreyttur árum saman.', r: ['vhl_taug'] },
        { n: 'Með blöðru', x: 'Vökvi safnast oft í blöðru við hnútinn. Blaðran getur orðið stærri en hnúturinn og þrýst á vefinn í kring.', b: 'Ro 847', r: ['vhl_taug'] },
      ],
    },
    {
      t: 'Staðirnir', h: 'Mörg líffæri geta átt í hlut', x: 'Fyrstu merkin koma oftast fram á unglingsárum eða upp úr tvítugu. Smelltu á staðina.', b: 'Ro 847', r: ['vhl_taug'], vissa: 'stadfest',
      stadir: [
        { id: 'augu', n: 'Augu', p: [0.25, 6.85, 0.6], hl: 90, lif: ['augu'], d: 7, m: 'Sjónhimna', med: { h: 'Sjónhimna', x: 'Hnútar úr æðum geta lekið og skert sjón. Oft er hægt að eyða þeim með leysi.', b: 'Ro 847', r: ['vhl_taug'] } },
        { id: 'nyru', n: 'Nýru', p: [-0.5, 1.95, 0.1], hl: -90, lif: ['nyru'], d: 7, m: 'Blöðrur og æxli', med: { h: 'Nýru', x: 'Blöðrur eru algengar og hættan á nýrnakrabbameini er aukin.', b: 'Ro 847', r: ['vhl_taug'] } },
        { id: 'bris', n: 'Bris', p: [0.2, 2.3, 0.6], hl: 90, lif: ['bris'], d: 7, m: 'Blöðrur', med: { h: 'Bris', x: 'Þar myndast helst blöðrur og stundum æxli úr hormónafrumum.', b: 'Ro 847', r: ['vhl_taug'] } },
      ],
      smatt: 'Í sumum fjölskyldum myndast líka æxli í nýrnahettum, pheochromocytoma, sem losar adrenalín.',
    },
    {
      t: 'Erfðirnar', h: 'Annað höggið kemur síðar', x: 'Börn fólks með heilkennið erfa breytta genið í helmingi tilfella. Æxli myndast þó ekki fyrr en hitt eintakið bilar líka í einhverri frumu.', b: 'Ro 847', r: ['vhl_taug'], vissa: 'stadfest', sena: 'Arfur', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      hlekkir: [['#/heilkenni/lifraumeni', 'Li-Fraumeni-heilkenni']],
      smatt: 'Hjá allt að einum af hverjum fimm er breytingin ný og hvorugt foreldrið með hana.',
    },
    {
      t: 'Lyf', h: 'Lyf sem stöðvar HIF-2', x: 'HIF-2 er úr tveimur hlutum sem þurfa að festast saman. Belzutifan sest í vasa á öðrum þeirra.', r: ['vhl_surefni'], vissa: 'liklegt', sena: 'Lyfid',
      lykill: [['#e8904a', 'HIF-2'], ['#a87ac0', 'Hinn hlutinn'], ['#6ad0a0', 'Belzutifan']],
      kostir: [
        { n: 'Án lyfs', x: 'Hlutarnir sitja saman á DNA og kveikja á genum.', r: ['vhl_surefni'] },
        { n: 'Með lyfi', x: 'Próteinið breytir um lögun og hlutarnir ná ekki saman. Boðin um nýjar æðar dvína.', r: ['vhl_surefni'] },
      ],
      smatt: 'Í rannsókn á 61 manni með heilkennið minnkuðu nýrnaæxli greinilega hjá um helmingi. Enginn samanburðarhópur var í rannsókninni.',
    },
    {
      t: 'Fjöldinn', h: 'Sjaldgæft og reglulega vaktað', x: 'Um 1 af hverjum 40.000 fæðist með heilkennið. Fylgst er með augum, taugakerfi og kviðarholi svo æxli finnist snemma.', b: 'Ro 847', r: ['vhl_taug'], vissa: 'stadfest', sena: 'Fjoldinn',
      smatt: 'Hver punktur stendur fyrir 40 fædd börn.',
    },
  ],
  breytt: [
    { n: 'Auga og heili', adur: 'Hnútum í auga var lýst 1904 og í heila 1927, hvorum í sínu lagi.', nu: 'Sama genið veldur hvoru tveggja. Það fannst árið 1993.', vissa: 'stadfest', r: ['vhl_nytt', 'vhl_taug'] },
    { n: 'Ekki hægt að stöðva HIF?', adur: 'Talið var að lyf gætu ekki haft áhrif á prótein eins og HIF-2.', nu: 'Vasi fannst í próteininu og lyf sem passar í hann er komið í notkun.', vissa: 'stadfest', r: ['vhl_surefni'] },
  ],
  spurn: [
    { q: 'Hvað gerir VHL-próteinið við HIF?', o: ['Merkir það til niðurbrots', 'Býr það til', 'Flytur það úr blóðinu', 'Breytir því í súrefni'], x: 'Þetta gerist aðeins þegar nóg er af súrefni.', b: 'Ro 192' },
    { q: 'Hvað gerist þegar VHL vantar?', o: ['HIF er alltaf virkt', 'HIF hverfur', 'Fruman hættir að nota súrefni', 'Æðar hverfa'], x: 'Fruman hegðar sér eins og hana vanti súrefni.', b: 'Ro 847', r: ['vhl_nytt'] },
    { q: 'Hvað örvar VEGF?', o: ['Vöxt nýrra æða', 'Meltingu', 'Beinvöxt', 'Svefn'], x: 'Þess vegna eru æxlin æðarík.', b: 'Ro 192' },
    { q: 'Hvernig er hemangioblastoma?', o: ['Góðkynja og æðaríkt', 'Illkynja og æðalaust', 'Sýking', 'Beinæxli'], x: 'Það getur samt þrýst á vefinn í kring.', b: 'Ro 847', r: ['vhl_taug'] },
    { q: 'Hvenær myndast æxli?', o: ['Þegar bæði eintök gensins bila í frumu', 'Strax við fæðingu í öllum frumum', 'Aðeins eftir sýkingu', 'Þegar súrefni er of mikið'], x: 'Fyrra eintakið er breytt frá byrjun.', r: ['vhl_taug'] },
    { q: 'Í hvaða líffæri er aukin hætta á krabbameini?', o: ['Nýrum', 'Hjarta', 'Milta', 'Þvagblöðru'], x: 'Þess vegna er fylgst reglulega með þeim.', b: 'Ro 847' },
  ],
}
