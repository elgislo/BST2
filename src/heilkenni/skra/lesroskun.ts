import type { Heilkenni } from '../gerd'

export const lesroskun: Heilkenni = {
  id: 'lesroskun', n: 'Lesröskun', lina: 'Þegar tengslin milli stafa og hljóða eru lengi að festast', litur: '#7fb8ff', leit: 'lesröskun lesblinda dyslexía dyslexia lestur lestrarörðugleikar lestrarerfiðleikar stafir hljóðkerfisvitund',
  skref: [
    {
      t: 'Hvar', h: 'Lestur er lærður, ekki meðfæddur', x: 'Lesröskun, oft kölluð lesblinda, er taugaþroskaröskun. Erfitt er að lesa orð rétt og hratt og stafsetja þau. Um 7% grunnskólabarna eru með hana. Smelltu á stað.', r: ['lesr_yfirlit', 'lesr_skilgr', 'lesr_algengi'], vissa: 'stadfest',
      stadir: [
        { id: 'augu', n: 'Augu', p: [0.3, 6.75, 0.72], hl: 90, sv: 'blettur', d: 7, m: 'Stafirnir sjást', med: { h: 'Stafirnir sjást', x: 'Lestur byrjar í augunum. Þaðan fara boð aftur í sjónbörk í hnakkablaði.', b: '254; Gu 704' } },
        { id: 'wernicke', n: 'Wernicke-svæði', p: [0.5, 7.35, -0.3], hl: 90, sv: 'blettur', d: 7, m: 'Orðin fá merkingu', med: { h: 'Orðin fá merkingu', x: 'Hér er mál túlkað, hvort sem það er heyrt eða lesið. Svæðið er oftast vinstra megin.', b: '255; Gu 699, 701' } },
        { id: 'broca', n: 'Broca-svæði', p: [0.5, 7.1, 0.45], hl: -90, sv: 'blettur', d: 7, m: 'Orðin mótuð', med: { h: 'Orðin mótuð', x: 'Hér verður til áætlun um hvernig á að segja orðið. Hjá flestum er svæðið í vinstra hveli.', b: '255; Gu 700, 704', r: ['mazoyer14'] } },
      ],
    },
    {
      t: 'Leið orðsins', h: 'Frá staf að rödd', x: 'Fylgdu orðinu sól um vinstra heilahvel þegar það er lesið upphátt.', b: 'Gu 704', vissa: 'stadfest', sena: 'Lesleid',
      lykill: [['#7fb8ff', 'Sjón'], ['#ffb45a', 'Hljóð og merking'], ['#7fe0a0', 'Orðið mótað'], ['#ff8fb0', 'Talið']],
      kostir: [
        { n: 'Sjá stafina', x: 'Sjónbörkur tekur við. Neðan á vinstra hveli er blettur sem lærir að þekkja orðmyndir þegar fólk lærir að lesa. Hann heitir visual word form area.', b: 'Gu 704', r: ['lesr_vwfa', 'lesr_laerir'] },
        { n: 'Tengja', x: 'Stafirnir tengjast hljóðum og merkingu. Boðin fara meðal annars um angular gyrus til Wernicke-svæðis.', b: 'Gu 699, 704' },
        { n: 'Móta orðið', x: 'Boðin fara eftir arcuate fasciculus fram í Broca-svæði.', b: 'Gu 704' },
        { n: 'Segja það', x: 'Hreyfibörkur stýrir vörum, tungu og barkakýli.', b: 'Gu 704' },
      ],
      smatt: 'Leiðirnar eru einfaldaðar. Mörg svæði vinna samtímis og í báðar áttir.',
    },
    {
      t: 'Hljóðin', h: 'Orð eru gerð úr hljóðum', x: 'Til að tengja stafi við hljóð þarf að heyra hljóðin í orðinu hvert fyrir sig. Það kallast hljóðkerfisvitund. Hjá flestum með lesröskun er hún veikari hliðin.', r: ['lesr_yfirlit', 'lesr_evropa'], vissa: 'stadfest', sena: 'Hljodin', leikur: 'Hljodaleikur',
      smatt: 'Leikurinn sýnir hvað hljóðkerfisvitund er. Hann segir ekkert um hvort einhver er með lesröskun.',
    },
    {
      t: 'Lesturinn', h: 'Hægara og erfiðara', x: 'Berðu saman tvær leiðir til að lesa sömu setningu.', vissa: 'stadfest', r: ['lesr_yfirlit'], sena: 'Lestur',
      kostir: [
        { n: 'Orðið þekkist', x: 'Með æfingu þekkjast algeng orð í einu lagi og lesturinn rennur.', r: ['lesr_vwfa'] },
        { n: 'Hljóð fyrir hljóð', x: 'Þegar orðgreiningin er hæg og ónákvæm fer mikil vinna í hvert orð. Það getur orðið flöskuháls á leiðinni að efninu.', r: ['lesr_yfirlit', 'lesr_skilgr'] },
      ],
      smatt: 'Hraðinn á myndinni er til skýringar. Með lesröskun eru stafirnir ekki á hreyfingu.',
    },
    {
      t: 'Lestrarnetið', h: 'Minni virkni vinstra megin', x: 'Myndir af heilanum við lestur sýna mun á hópum. Hann er meðaltal og segir ekki til um einstakling.', r: ['lesr_myndir'], vissa: 'stadfest', sena: 'Netid',
      lykill: [['#7fb8ff', 'Sjón og orðmyndir'], ['#ffb45a', 'Hljóð og merking'], ['#7fe0a0', 'Talmyndun'], ['#ff8fb0', 'Meira hægra megin']],
      kostir: [
        { n: 'Aðrir', x: 'Svæði aftarlega í vinstra hveli vinna saman þegar lesið er.', r: ['lesr_myndir', 'lesr_vwfa'] },
        { n: 'Með lesröskun', x: 'Virknin er að meðaltali minni aftarlega vinstra megin og sums staðar meiri hægra megin.', r: ['lesr_myndir'] },
        { n: 'Fyrir lestrarnám', vissa: 'liklegt', x: 'Hjá börnum í fjölskyldum þar sem lesröskun er algeng sést munur áður en þau læra að lesa. Hann er því ekki aðeins afleiðing af litlum lestri.', r: ['lesr_fyrir'] },
      ],
      smatt: 'Birtan sýnir stefnu munarins, ekki mæld gildi.',
    },
    {
      t: 'Erfðirnar', h: 'Liggur í ættum', x: 'Í breskri rannsókn voru 66% barna úr fjölskyldum með lesröskun með lestrarörðugleika 8 ára, en 13% í samanburðarhópi.', r: ['lesr_aett'], vissa: 'stadfest', sena: 'sam/Genin', stilling: { n: 42, merki: '42 staðir saman' },
      kostir: [
        { n: 'Einn staður', x: 'Hver staður í erfðamenginu breytir mjög litlu.', r: ['lesr_erfdir'] },
        { n: 'Margir saman', x: 'Rannsókn á rúmlega 50.000 manns með lesröskun og meira en milljón öðrum fann 42 staði. Saman skýra algengar breytingar enn aðeins lítinn hluta.', r: ['lesr_erfdir'] },
      ],
      smatt: 'Hæð súlunnar er til skýringar, ekki mælt gildi.',
    },
    {
      t: 'Stuðningur', h: 'Þjálfun breytir lestrinum', x: 'Lesröskun hverfur ekki, en lestur batnar með markvissri kennslu.', r: ['lesr_kennsla', 'lesr_skilgr'], vissa: 'stadfest', sena: 'Studningur',
      kostir: [
        { n: 'Hljóð og stafir', x: 'Bein kennsla í tengslum hljóða og stafa var eina aðferðin sem sannanlega bætti lestur í safngreiningu frá 2014. Áhrifin voru að meðaltali lítil en raunveruleg.', r: ['lesr_kennsla'] },
        { n: 'Í heilanum', vissa: 'liklegt', x: 'Eftir 8 vikur af mikilli lestrarkennslu mældust breytingar í brautum hjá börnum með lestrarörðugleika, meðal annars í arcuate fasciculus.', r: ['lesr_brautir'] },
        { n: 'Upplestur', vissa: 'liklegt', x: 'Þegar tæki les textann upphátt berast orðin líka um eyrað. Það getur bætt lesskilning.', r: ['lesr_upplestur'] },
      ],
      hlekkir: [['#/heilkenni/adhd', 'ADHD fylgir stundum lesröskun']],
      smatt: 'Myndirnar eru til skýringar.',
    },
  ],
  breytt: [
    { n: 'Stafir á hvolfi', adur: 'Fólk með lesröskun sér stafina spegilsnúna.', nu: 'Speglun er algeng hjá öllum börnum sem byrja að skrifa og minnkar með aldri. Kjarninn í lesröskun er tengsl stafa og hljóða. Lítil rannsókn fann þó fleiri slíkar villur hjá hluta fullorðinna með lesröskun.', vissa: 'liklegt', r: ['lesr_spegill', 'lesr_spegill2', 'lesr_yfirlit'] },
    { n: 'Greind', adur: 'Lesröskun er aðeins til hjá þeim sem eru með háa greind miðað við lestur.', nu: 'Lestrarvandinn og virknin í heilanum eru svipuð hvort sem greindarvísitalan er há eða lág.', vissa: 'stadfest', r: ['lesr_greind', 'lesr_skilgr'] },
    { n: 'Litaðar glærur', adur: 'Litaðar glærur eða gleraugu laga lesturinn.', nu: 'Kerfisbundin yfirferð frá 2016 fann ekki áhrif umfram lyfleysu og æfingu.', vissa: 'liklegt', r: ['lesr_glaerur'] },
    { n: 'Sérstakt letur', adur: 'Letur sem er hannað fyrir lesblinda gerir lesturinn auðveldari.', nu: 'Safngreining frá 2026 fann engin áreiðanleg áhrif á hraða eða nákvæmni hjá börnum.', vissa: 'liklegt', r: ['lesr_letur'] },
    { n: 'Önnur tungumál', adur: 'Lesblinda er aðallega til í ensku.', nu: 'Hún finnst í mörgum málum. Þar sem stafsetning er regluleg, eins og í ítölsku, gengur lesturinn betur en í ensku en er samt erfiðari en hjá öðrum sem tala sama mál.', vissa: 'stadfest', r: ['lesr_mal', 'lesr_algengi'] },
    { n: 'Kynin', adur: 'Fjórir drengir eru með lesröskun á móti einni stúlku.', nu: 'Það hlutfall sést hjá þeim sem er vísað í greiningu. Þegar heilir hópar eru prófaðir er munurinn minni, um 1,2 til 2 drengir á móti einni stúlku.', vissa: 'liklegt', r: ['lesr_kyn', 'lesr_algengi'] },
  ],
  spurn: [
    { q: 'Hvað er oftast veikasta hliðin hjá fólki með lesröskun?', o: ['Að greina hljóðin í orðum og tengja þau við stafi', 'Að sjá stafina skýrt', 'Að heyra lág hljóð', 'Að halda á blýanti'], x: 'Hljóðkerfisvitund er oftast veikari. Sjón og heyrn geta verið í góðu lagi.', r: ['lesr_yfirlit', 'lesr_evropa'] },
    { q: 'Í hvaða röð fara boðin þegar orð er lesið upphátt?', o: ['Sjónbörkur, Wernicke-svæði, Broca-svæði, hreyfibörkur', 'Broca-svæði, sjónbörkur, Wernicke-svæði, hreyfibörkur', 'Heyrnarbörkur, sjónbörkur, hreyfibörkur, Broca-svæði', 'Hreyfibörkur, Broca-svæði, Wernicke-svæði, sjónbörkur'], x: 'Orðið sést fyrst, fær svo merkingu, er mótað og loks sagt.', b: 'Gu 704' },
    { q: 'Hvaða braut tengir Wernicke-svæði við Broca-svæði?', o: ['Arcuate fasciculus', 'Hvelatengsl', 'Mænubrautin', 'Sjóntaugin'], x: 'Arcuate fasciculus liggur í boga milli svæðanna. Hvelatengsl tengja heilahvelin saman.', b: 'Gu 703, 704' },
    { q: 'Hvað gerir visual word form area?', o: ['Þekkir orðmyndir sem fólk hefur lært að lesa', 'Hreyfir augun eftir línunni', 'Býr til hljóð í barkakýli', 'Geymir minningar um andlit'], x: 'Svæðið er neðan á vinstra hveli og mótast við lestrarnám.', r: ['lesr_vwfa', 'lesr_laerir'] },
    { q: 'Hvaða aðferð bætti lestur sannanlega í safngreiningu frá 2014?', o: ['Bein kennsla í tengslum hljóða og stafa', 'Litaðar glærur', 'Hreyfiæfingar', 'Sérstakt letur'], x: 'Aðrar aðferðir höfðu ekki marktæk áhrif eða voru of lítið rannsakaðar.', r: ['lesr_kennsla'] },
    { q: 'Hvað er rétt um lesröskun og greind?', o: ['Lesröskun finnst óháð greind', 'Lesröskun er merki um litla greind', 'Lesröskun er aðeins til hjá fólki með háa greind', 'Greind mælir hve hratt fólk les'], x: 'Virknin í heilanum við lestur var svipuð hjá börnum með lestrarörðugleika, hvort sem greindarvísitalan var há eða lág.', r: ['lesr_greind'] },
  ],
}
