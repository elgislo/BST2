import type { Heilkenni } from '../gerd'

export const chediakhigashi: Heilkenni = {
  id: 'chediakhigashi', n: 'Chediak-Higashi-heilkenni', lina: 'Risastór korn í frumunum og silfrað hár', litur: '#b06ac0', leit: 'chediak higashi syndrome lyst leysikorn ónæmisgalli silfrað hár albinism hlh hvítfrumur',
  skref: [
    {
      t: 'Kornin', h: 'Litlu kornin verða risastór', x: 'Frumur geyma ensím og fleiri efni í litlum kornum. Leysikorn eru ein gerð þeirra. Hér verða kornin fá og risastór.', b: 'Ja 549', r: ['chs_yfirlit'], vissa: 'stadfest', sena: 'Kornin',
      lykill: [['#b85ac0', 'Korn'], ['#6a4a98', 'Kjarni']],
      kostir: [
        { n: 'Flestir', x: 'Mörg lítil korn eru dreifð um frumuna.', b: 'Ja 549' },
        { n: 'Chediak-Higashi', x: 'Kornin eru risastór og oftast við kjarnann. Þau sjást í smásjá í venjulegu blóðsýni.', b: 'Ja 549', r: ['chs_yfirlit'] },
      ],
      smatt: 'Þetta sést í öllum gerðum frumna. Fjöldi og stærð korna er skýringarmynd.',
    },
    {
      t: 'Varnirnar', h: 'Bakterían sleppur', x: 'Átfruma gleypir bakteríu í litla bólu. Kornin eiga að renna saman við bóluna og tæma ensím í hana.', b: 'Ro 41; Ja 549', vissa: 'stadfest', sena: 'Drapid',
      lykill: [['#90b850', 'Baktería'], ['#b85ac0', 'Korn með ensímum']],
      kostir: [
        { n: 'Flestir', x: 'Kornin tæmast í bóluna og bakterían deyr.', b: 'Ja 549' },
        { n: 'Chediak-Higashi', x: 'Risakornin renna illa saman við bóluna. Bakterían getur lifað og sýkingar koma aftur og aftur.', b: 'Ro 41; Ja 549' },
      ],
      smatt: 'T-drápsfrumur og NK-frumur eiga í sama vanda. Þær ná ekki að losa innihald kornanna á sýktar frumur.',
    },
    {
      t: 'Hárið', h: 'Litarefnið kekkjast', x: 'Litur í hári, húð og augum kemur úr melaníni sem er líka geymt í kornum.', b: 'Ja 549', r: ['chs_yfirlit'], vissa: 'stadfest', sena: 'Harid',
      lykill: [['#4a2a20', 'Melanín']],
      kostir: [
        { n: 'Flestir', x: 'Kornin eru lítil og liturinn dreifist jafnt.', r: ['chs_yfirlit'] },
        { n: 'Chediak-Higashi', x: 'Melanínið situr í kekkjum. Hárið verður ljósara og oft með silfraðan gljáa.', b: 'Ja 549', r: ['chs_yfirlit'] },
      ],
      smatt: 'Húð og augu geta líka verið ljósari. Birta getur þá verið óþægileg.',
    },
    {
      t: 'Blóðflögur', h: 'Marblettir af litlu tilefni', x: 'Blóðflögur geyma boðefni í kornum. Þau kalla á fleiri flögur þegar æð skemmist.', r: ['chs_yfirlit'], vissa: 'stadfest', sena: 'Flogurnar',
      lykill: [['#d8c0a0', 'Blóðflögur'], ['#f0a848', 'Boð úr kornum']],
      kostir: [
        { n: 'Flestir', x: 'Boðin berast hratt og þéttur tappi lokar gatinu.', r: ['chs_yfirlit'] },
        { n: 'Chediak-Higashi', x: 'Flögurnar eru oftast nógu margar en kornin fá eða engin. Tappinn verður veikari.', b: 'Ja 549', r: ['chs_yfirlit'] },
      ],
    },
    {
      t: 'Einkennin', h: 'Ein orsök, margir staðir', x: 'Korn eru í svo mörgum frumum að einkennin virðast ótengd. Smelltu á staðina.', b: 'Ja 549', r: ['chs_yfirlit'], vissa: 'stadfest',
      stadir: [
        { id: 'heili', n: 'Taugakerfi', p: [-0.2, 7.1, 0.5], hl: -90, lif: ['heili'], d: 7, m: 'Jafnvægi og nám', med: { h: 'Taugakerfi', x: 'Námserfiðleikar geta komið snemma. Síðar getur jafnvægi, styrkur og hugsun versnað.', r: ['chs_yfirlit', 'chs_taugar'] } },
        { id: 'augu', n: 'Augu', p: [0.25, 6.85, 0.6], hl: 90, lif: ['augu'], d: 7, m: 'Ljósfælni', med: { h: 'Augu', x: 'Lítið litarefni er í auganu. Sjónin getur verið skert og birta óþægileg.', b: 'Ja 549', r: ['chs_yfirlit'] } },
        { id: 'lungu', n: 'Lungu', p: [-0.55, 4.1, 0.7], hl: -90, lif: ['lungu'], d: 7, m: 'Sýkingar', med: { h: 'Lungu og húð', x: 'Bakteríusýkingar koma oftast í húð og öndunarfæri.', r: ['chs_yfirlit'] } },
        { id: 'milta', n: 'Lifur og milta', p: [0.85, 2.4, 0.3], hl: 90, lif: ['lifur', 'milta'], d: 7, m: 'Stækkun', med: { h: 'Lifur og milta', x: 'Þau stækka þegar ónæmiskerfið fer úr böndunum í HLH.', r: ['chs_yfirlit'] } },
        { id: 'hud', n: 'Húð', p: [-2.88, -1.35, 0.45], hl: 90, sv: 'blettur', d: 10, m: 'Marblettir', med: { h: 'Húð', x: 'Húðin er oft ljósari en hjá fjölskyldunni og marblettir koma auðveldlega.', r: ['chs_yfirlit'] } },
      ],
      smatt: 'Sumir eru með væga gerð sem finnst ekki fyrr en á unglings- eða fullorðinsárum.',
    },
    {
      t: 'Erfðirnar', h: 'Breytt gen frá báðum foreldrum', x: 'Genið heitir LYST. Prótein þess hefur áhrif á stærð kornanna. Foreldrarnir eru oftast arfberar og finna ekkert.', r: ['chs_yfirlit'], vissa: 'stadfest', sena: 'Erfdir',
      lykill: [['#f0a040', 'Breytt gen'], ['#e8dcf0', 'Heilt gen']],
      kostir: [
        { n: 'Tvö heil', x: 'Barnið er ekki með heilkennið og ber ekki breytinguna.', r: ['chs_yfirlit'] },
        { n: 'Arfberi', x: 'Eitt heilt gen dugar. Barnið er ekki með heilkennið en getur borið breytinguna áfram.', r: ['chs_yfirlit'] },
        { n: 'Tvö breytt', x: 'Barnið er með heilkennið.', r: ['chs_yfirlit'] },
      ],
      smatt: 'Líkurnar eiga við hvert barn þegar báðir foreldrar eru arfberar. Ekki er vitað nákvæmlega hvernig LYST vinnur.',
    },
    {
      t: 'Meðferðin', h: 'Nýjar frumur úr beinmerg', x: 'Flestir fá á endanum HLH, þar sem ónæmisfrumur fjölga sér stjórnlaust. Það er lífshættulegt og því er oft reynt að skipta um stofnfrumur áður.', r: ['chs_yfirlit'], vissa: 'stadfest', sena: 'Medferdin',
      kostir: [
        { n: 'Stuðningur', x: 'Sýklalyf eru gefin við sýkingum og stundum til að fyrirbyggja þær.', r: ['chs_yfirlit'] },
        { n: 'Stofnfrumur úr gjafa', x: 'Nýjar blóðfrumur með heilt gen taka við. Varnirnar og storknunin batna.', r: ['chs_yfirlit'] },
      ],
      smatt: 'Ígræðslan stöðvar ekki einkenni frá taugakerfinu því taugafrumurnar eru áfram með breytt gen.',
    },
    {
      t: 'Fjöldinn', h: 'Eitt af þeim sjaldgæfustu', x: 'Færri en 500 tilfellum hefur verið lýst í heiminum.', r: ['chs_yfirlit'], vissa: 'stadfest', sena: 'Fjoldinn', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      smatt: 'Hver kúla er ein manneskja. Líklega eru einhverjir með væga gerð sem enginn veit af.',
    },
  ],
  breytt: [
    { n: 'Dæmigert eða vægt', adur: 'Fólki var skipt í tvo hópa, með dæmigerða og ódæmigerða gerð.', nu: 'Hóparnir skarast mikið. Vísindamenn sem fylgja fólki eftir telja skiptinguna tilviljanakennda.', vissa: 'liklegt', r: ['chs_yfirlit'] },
    { n: 'Taugakerfið', adur: 'Heilkennið var helst talið galli í ónæmiskerfi, húð og blóði.', nu: 'Taugakerfið á líka í hlut, einnig hjá þeim sem hafa væga gerð. Í rannsókn á níu ungum fullorðnum sáust merki um það hjá þeim.', vissa: 'liklegt', r: ['chs_taugar', 'chs_yfirlit'] },
  ],
  spurn: [
    { q: 'Hvað einkennir frumurnar í Chediak-Higashi?', o: ['Risastór korn', 'Enginn kjarni', 'Tveir kjarnar', 'Of margir hvatberar'], x: 'Þau sjást í hvítfrumum í blóðsýni.', b: 'Ja 549' },
    { q: 'Hvers vegna eru sýkingar tíðar?', o: ['Kornin tæmast illa á bakteríurnar', 'Húðin er of þykk', 'Blóðið er of kalt', 'Mótefni ráðast á lungun'], x: 'Bakterían getur lifað af inni í átfrumunni.', b: 'Ro 41; Ja 549' },
    { q: 'Hvers vegna er hárið oft silfrað?', o: ['Melanínið safnast í kekki', 'Hárið vantar kollagen', 'Hárið er fullt af járni', 'Hárið vex of hratt'], x: 'Melanín er geymt í kornum eins og ensímin.', b: 'Ja 549', r: ['chs_yfirlit'] },
    { q: 'Hvernig erfist heilkennið?', o: ['Breytt gen kemur frá báðum foreldrum', 'Aðeins frá móður', 'Aðeins frá föður', 'Það smitast'], x: 'Hvert barn tveggja arfbera er með 25% líkur.', r: ['chs_yfirlit'] },
    { q: 'Hverju breytir stofnfrumuígræðsla ekki?', o: ['Einkennum frá taugakerfinu', 'Vörnum gegn bakteríum', 'Storknun blóðs', 'Virkni NK-frumna'], x: 'Taugafrumurnar koma ekki úr beinmergnum.', r: ['chs_yfirlit'] },
    { q: 'Hvers vegna blæðir auðveldlega?', o: ['Blóðflögurnar vantar korn með boðefnum', 'Æðarnar eru of stuttar', 'Hjartað slær of hratt', 'Lifrin hverfur'], x: 'Flögurnar eru oftast nógu margar.', r: ['chs_yfirlit'] },
  ],
}
