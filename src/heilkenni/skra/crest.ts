import type { Heilkenni } from '../gerd'

export const crest: Heilkenni = {
  id: 'crest', n: 'CREST', lina: 'Örvefur í húð og æðar sem herpast', litur: '#d08aa0', leit: 'crest systemic sclerosis scleroderma limited calcinosis raynaud esophageal sclerodactyly telangiectasia centromere kaldir fingur hvítir fingur kollagen vélinda',
  skref: [
    {
      t: 'Stafirnir', h: 'Fimm einkenni, fimm stafir', x: 'CREST er vægari gerð af systemic sclerosis. Heitið er sett saman úr fyrstu stöfum fimm einkenna. Smelltu á staðina.', b: 'Ro 132', r: ['cre_tilfelli'], vissa: 'stadfest',
      stadir: [
        { id: 't', n: 'T: Telangiectasia', p: [-0.3, 6.25, 0.55], hl: -90, sv: 'blettur', d: 7, m: 'T: rauðir blettir', med: { h: 'Telangiectasia', x: 'Litlar, víðar æðar sjást í gegnum húðina, oft í andliti og á höndum.', b: 'Ro 132', r: ['cre_tilfelli'] } },
        { id: 'e', n: 'E: Esophageal dysmotility', p: [0.1, 5, 0.5], hl: 90, lif: ['velinda'], d: 7, m: 'E: vélinda', med: { h: 'Vélinda', x: 'Vélindað stífnar og flytur mat illa niður.', b: 'Ro 132–133' } },
        { id: 'c', n: 'C: Calcinosis', p: [2.88, -1.35, 0.45], hl: 90, sv: 'blettur', d: 10, m: 'C: kalk í húð', med: { h: 'Calcinosis', x: 'Harðir hnúðar úr kalki myndast í húð og undir henni, oftast á fingrum. Kalsíum í blóði er samt innan marka.', b: 'Ro 133', r: ['cre_kalk'] } },
        { id: 's', n: 'S: Sclerodactyly', p: [-2.6, -0.8, 0.4], hl: 90, sv: 'blettur', d: 10, m: 'S: stíf húð', med: { h: 'Sclerodactyly', x: 'Húðin á fingrunum þykknar og stífnar. Þá verður erfitt að rétta úr þeim.', b: 'Ro 132–133' } },
        { id: 'r', n: 'R: Raynauds-fyrirbæri', p: [-3.05, -1.7, 0.5], hl: 90, sv: 'blettur', d: 10, m: 'R: kaldir fingur', med: { h: 'Raynauds-fyrirbæri', x: 'Æðar í fingrum og tám herpast í kulda eða við álag.', b: 'Ro 355; RD 307' } },
      ],
      smatt: 'Ekki þarf öll fimm. Oft er miðað við að minnsta kosti þrjú.',
    },
    {
      t: 'Fingurnir', h: 'Hvítir, bláir og svo rauðir', x: 'Raynauds-fyrirbæri er oft fyrsta einkennið. Það getur komið mörgum árum á undan hinum.', b: 'Ro 355', r: ['cre_tilfelli'], vissa: 'stadfest', sena: 'Fingurnir',
      kostir: [
        { n: 'Hvítir', x: 'Slagæðarnar herpast í kuldanum og lítið blóð kemst fram í fingurna.', b: 'Ro 355; RD 307' },
        { n: 'Bláir', x: 'Blóðið situr kyrrt og súrefnið í því klárast.', b: 'Ro 355; RD 307' },
        { n: 'Rauðir', x: 'Æðarnar opnast og blóðið streymir aftur inn.', b: 'Ro 355; RD 307' },
      ],
      smatt: 'Flestir með Raynauds-fyrirbæri eru ekki með CREST. Litirnir eru ýktir á myndinni og sjást misvel eftir húðlit.',
    },
    {
      t: 'Húðin', h: 'Of mikið kollagen', x: 'Æðaþelið skaddast og T-frumur safnast að. Þær senda boð sem örva bandvefsfrumur til að búa til kollagen. Húðin þykknar og festist við vefinn undir.', b: 'Ro 133', vissa: 'liklegt', sena: 'Hudin',
      lykill: [['#d8b890', 'Kollagen'], ['#7a90d0', 'Bandvefsfruma'], ['#c8a050', 'Fita']],
      kostir: [
        { n: 'Mjúk', x: 'Kollagenþræðir liggja í lausu neti og húðin er teygjanleg.', b: '97–98' },
        { n: 'Stíf', x: 'Þétt kollagen fyllir leðurhúðina. Hár og kirtlar rýrna og yfirhúðin þynnist.', b: 'Ro 133' },
        { n: 'Með kalki', x: 'Kalk sest í vef sem hefur skaddast. Það sést hjá um 1 af hverjum 4 með systemic sclerosis.', b: 'Ro 133', r: ['cre_kalk'] },
      ],
      smatt: 'Ekki er vitað hvað kemur þessu af stað. Röðin sem hér er lýst er tilgáta sem margt styður.',
    },
    {
      t: 'Vélindað', h: 'Bylgjan hverfur', x: 'Vöðvinn í neðri hluta vélindans rýrnar og kollagen kemur í staðinn. Hringvöðvinn við magann lokar illa og sýra kemst upp.', b: 'Ro 133', vissa: 'stadfest', sena: 'Velindad',
      lykill: [['#c89a58', 'Matur'], ['#b8c840', 'Magasýra']],
      kostir: [
        { n: 'Sveigjanlegt', x: 'Vöðvinn dregst saman fyrir ofan bitann og ýtir honum niður.', b: '462–463' },
        { n: 'Stíft', x: 'Neðri tveir þriðju verða eins og gúmmíslanga. Matur situr lengur og brjóstsviði er algengur.', b: 'Ro 133' },
      ],
    },
    {
      t: 'Lungun', h: 'Hár þrýstingur í lungnaæðum', x: 'Litlar slagæðar í lungum þykkna og þrengjast. Hægri helmingur hjartans þarf þá að dæla af meira afli. Þetta kemur oftast seint.', b: 'Ro 133', r: ['cre_hjarta'], vissa: 'stadfest', sena: 'Lungun',
      kostir: [
        { n: 'Víð æð', x: 'Blóðið rennur létt í gegnum lungun.' },
        { n: 'Þröng æð', x: 'Allt að 12 af hverjum 100 með systemic sclerosis fá þetta. Það er ein helsta dánarorsökin í vægari gerðinni.', r: ['cre_hjarta'] },
      ],
      smatt: 'Fylgst er með þessu með ómskoðun af hjarta, líka hjá þeim sem finna ekki fyrir neinu.',
    },
    {
      t: 'Mótefnið', h: 'Ónæmiskerfið merkir litningana', x: 'Í blóðinu eru mótefni gegn efnum í eigin kjarna. Þau hjálpa til við greiningu. Ekki er sýnt að þau valdi einkennunum sjálf.', b: 'Ro 133', vissa: 'stadfest', sena: 'Motefnid',
      lykill: [['#58b0d0', 'Mótefni'], ['#a87ab8', 'Litningur']],
      kostir: [
        { n: 'CREST', x: 'Mótefni gegn centromere finnast hjá allt að 90 af hverjum 100.', b: 'Ro 133' },
        { n: 'Útbreidd gerð', x: 'Hjá allt að 70 af hverjum 100 eru mótefnin gegn ensími sem vindur ofan af DNA. Þá er meiri hætta á örvef í lungum.', b: 'Ro 133' },
      ],
      smatt: 'Myndin sýnir hvar efnin sem mótefnin þekkja eru í kjarnanum. Hún sýnir ekki að mótefnin fari þangað í líkamanum.',
    },
    {
      t: 'Lyfin', h: 'Hvert einkenni fær sína meðferð', x: 'Engin lækning er til. Lyf sem víkka æðar geta fækkað köstum í fingrum. Önnur lyf draga úr magasýru eða lækka þrýsting í lungnaæðum.', b: 'RD 307', r: ['cre_tilfelli', 'cre_hjarta'], vissa: 'stadfest', sena: 'Lyfin',
      lykill: [['#6ac890', 'Æðavíkkandi lyf'], ['#a8c8e0', 'Kuldi']],
      kostir: [
        { n: 'Án lyfs', x: 'Æðarnar herpast í kulda og fingurnir hvítna.', b: 'RD 307' },
        { n: 'Með lyfi', x: 'Slétti vöðvinn í æðaveggnum slaknar og meira blóð kemst fram. Verkunin er í meðallagi og köstin hverfa sjaldan alveg.', b: 'RD 307' },
      ],
      hlekkir: [['#/lyf/sildenafil', 'Sildenafil: hvernig æðarnar slakna'], ['#/lyf/amlodipin', 'Amlódipín: kalsíumgangalokar']],
    },
    {
      t: 'Fjöldinn', h: 'Þrjár konur á móti einum karli', x: 'Systemic sclerosis er sjaldgæft. Af hverri milljón eru 38 til 341 með það. Algengast er að það komi fram á sextugsaldri.', b: 'Ro 134', r: ['cre_tilfelli'], vissa: 'stadfest', sena: 'Fjoldinn', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      smatt: 'Tölurnar eiga við systemic sclerosis í heild, ekki aðeins CREST.',
    },
  ],
  breytt: [
    { n: 'Heitið', adur: 'Gerðin var kölluð CREST eftir einkennunum fimm.', nu: 'Nú er oftar talað um limited cutaneous systemic sclerosis. Fleiri líffæri en stafirnir fimm segja til um geta átt í hlut.', vissa: 'stadfest', b: 'Ro 132', r: ['cre_hjarta'] },
    { n: 'Horfurnar', adur: 'Meðalævi eftir greiningu á háum þrýstingi í lungnaæðum var um þrjú ár.', nu: 'Horfur hafa batnað með nýrri lyfjum. Reglulegar hjartaómanir geta fundið þetta fyrr.', vissa: 'stadfest', r: ['cre_hjarta'] },
    { n: 'CAR-T-meðferð', adur: 'Meðferð hefur einkum beinst að einkennunum.', nu: 'Verið er að prófa T-frumur sem eyða B-frumum. Húð mýktist hjá þeim fáu sem hafa fengið þær, en flestir voru með útbreiddu gerðina.', vissa: 'ovist', r: ['cre_cart'] },
  ],
  spurn: [
    { q: 'Hvað stendur R í CREST fyrir?', o: ['Raynauds-fyrirbæri', 'Reflux', 'Rauða hunda', 'Rýrnun vöðva'], x: 'Æðar í fingrum og tám herpast í kulda.', b: 'Ro 132, 355' },
    { q: 'Hvaða mótefni er algengast í CREST?', o: ['Gegn centromere', 'Gegn rauðkornum', 'Gegn insúlíni', 'Gegn acetýlkólínviðtökum'], x: 'Þau finnast hjá allt að 90 af hverjum 100.', b: 'Ro 133' },
    { q: 'Hvað safnast upp í húðinni?', o: ['Kollagen', 'Glýkógen', 'Melanín', 'Vatn eingöngu'], x: 'Bandvefsfrumur búa til of mikið af því.', b: 'Ro 133' },
    { q: 'Hvers vegna er brjóstsviði algengur?', o: ['Hringvöðvinn við magann lokar illa', 'Maginn vex upp í brjósthol', 'Of mikið munnvatn myndast', 'Gallblaðran stíflast'], x: 'Vélindað er auk þess stíft og hreinsar sig illa.', b: 'Ro 133' },
    { q: 'Í hvaða röð breytist litur fingranna oftast?', o: ['Hvítir, bláir, rauðir', 'Rauðir, hvítir, gulir', 'Bláir, grænir, gulir', 'Rauðir, bláir, svartir'], x: 'Hvítt er blóðleysi, blátt súrefnisskortur og rautt þegar blóðið kemur aftur.', b: 'Ro 355; RD 307' },
    { q: 'Hvers vegna er tekin ómskoðun af hjarta?', o: ['Til að finna háan þrýsting í lungnaæðum', 'Til að mæla kalk í húð', 'Til að skoða vélindað', 'Til að finna mótefni'], x: 'Hann kemur oftast mörgum árum eftir fyrstu einkennin.', r: ['cre_hjarta'] },
  ],
}
