import type { Heilkenni } from '../gerd'

export const tourette: Heilkenni = {
  id: 'tourette', n: 'Tourette', lina: 'Kippir og hljóð sem koma aftur og aftur', litur: '#5fd0b8', leit: 'tourette túrett tourettes kippir kækir hljóðkippir tics tic disorder coprolalia',
  skref: [
    {
      t: 'Hvar', h: 'Kippir í vöðvum og rödd', x: 'Tourette er margir hreyfikippir og að minnsta kosti einn hljóðkippur, í meira en ár. Um 0,5% barna eru með það. Smelltu á stað.', r: ['tour_nrdp', 'tour_algengi'], vissa: 'stadfest',
      stadir: [
        { id: 'djup', n: 'Djúpkjarnar', p: [-0.3, 7.12, 0.1], hl: -90, sv: 'blettur', d: 7, m: 'Tengjast kippunum', med: { h: 'Tengjast kippunum', x: 'Djúpkjarnarnir eiga þátt í að stjórna hreyfingum. Lyf sem draga úr dópamínboðum þar geta fækkað kippum.', b: 'GG 436; Gu 690' } },
        { id: 'andlit', n: 'Andlit', p: [0.3, 6.85, 0.72], hl: 90, sv: 'blettur', d: 7, m: 'Blikk og grettur', med: { h: 'Blikk og grettur', x: 'Kippir eru mest í andliti, höfði og öxlum. Augnkippir eru oft svo litlir að manneskjan tekur ekki eftir þeim.', r: ['tour_mat'] } },
        { id: 'hals', n: 'Háls og nef', p: [-0.12, 5.75, 0.42], hl: -90, sv: 'blettur', d: 7, m: 'Hljóðkippir', med: { h: 'Hljóðkippir', x: 'Loft fer um nef, munn eða kok og hljóð myndast. Það getur verið ræsking, sog upp í nef eða orð.', r: ['tour_mat'] } },
        { id: 'axlir', n: 'Axlir', p: [1.25, 5.05, 0.1], hl: 90, sv: 'blettur', d: 7, m: 'Snöggar hreyfingar', med: { h: 'Snöggar hreyfingar', x: 'Kippurinn er stuttur og snöggur, eins og brot úr venjulegri hreyfingu.', r: ['tour_mat'] } },
      ],
    },
    {
      t: 'Kippirnir', h: 'Snöggt, stutt og án takts', x: 'Kippir koma oft í hviðum. Fjöldi þeirra, styrkur og gerð breytast með tímanum.', r: ['tour_mat'], vissa: 'stadfest', sena: 'Kippir',
      kostir: [
        { n: 'Einfaldur', x: 'Einn vöðvi eða vöðvahópur hreyfist, til dæmis þegar augun blikka.', r: ['tour_mat'] },
        { n: 'Samsettur', x: 'Fleiri vöðvahópar vinna saman. Sumir snerta hluti aftur og aftur eða herma eftir öðrum.', r: ['tour_mat'] },
        { n: 'Hljóðkippur', x: 'Oft er það einfalt hljóð, eins og ræsking. Hljóðkippir koma oft einu til tveimur árum á eftir hreyfikippum.', r: ['tour_mat'] },
      ],
    },
    {
      t: 'Þörfin', h: 'Spenna sem byggist upp', x: 'Margir finna þörf rétt á undan kippnum og hún losnar þegar hann kemur. Um 24% barna á aldrinum 8 til 10 ára segja frá henni og 57% unglinga á aldrinum 15 til 19 ára.', r: ['tour_thorf'], vissa: 'liklegt', sena: 'Thorfin', leikur: 'Blikk',
      kostir: [
        { n: 'Leyfa kippinn', x: 'Þörfin minnkar en byggist svo upp aftur.', r: ['tour_thorf', 'tour_blikk'] },
        { n: 'Halda aftur', x: 'Margir geta haldið aftur af kippum um stund. Þá vaxa óþægindin.', r: ['tour_blikk'] },
        { n: 'Nota mótsvar', x: 'Oftast eru sömu vöðvar notaðir á annan hátt svo að kippurinn kemst ekki að. Þetta er æft í atferlismeðferð.', r: ['tour_evropa'] },
      ],
      smatt: 'Ferillinn er teiknaður til skýringar. Þörfin er ólík milli fólks og sumir finna hana ekki.',
    },
    {
      t: 'Heilinn', h: 'Hringrás fyrir hreyfingar', x: 'Boð fara frá heilaberki í djúpkjarna, þaðan í stúku og aftur upp í börk.', b: 'Gu 691', vissa: 'stadfest', sena: 'Hringras',
      lykill: [['#ffd84a', 'Hreyfing sem var valin'], ['#a8b6cc', 'Hreyfingar sem bíða'], ['#ff6a5a', 'Kippur']],
      kostir: [
        { n: 'Valin hreyfing', x: 'Hringrásin hjálpar til við að framkvæma æfðar hreyfingar og halda aftur af öðrum.', b: 'Gu 690, 691; Me 421' },
        { n: 'Boð sleppur', vissa: 'ovist', x: 'Ein kenning er að hömlunin bresti á litlum bletti í rákakjarna. Þá sleppur boð í gegn sem átti að bíða.', r: ['tour_likan'] },
        { n: 'Færri frumur sem tempra', vissa: 'liklegt', x: 'Tvær rannsóknir á heilum alls 11 látinna fundu um helmingi færri frumur í rákakjarna af gerðum sem tempra nágranna sína. Óvíst er hvort það er orsök eða afleiðing.', r: ['tour_milli', 'tour_milli25'] },
      ],
      smatt: 'Boðin eru teiknuð stór og hæg svo þau sjáist.',
    },
    {
      t: 'Erfðirnar', h: 'Ekki eitt Tourette-gen', x: 'Tourette liggur í ættum. Í hollenskri rannsókn á tvíburum og fjölskyldum þeirra skýrðu erfðir 25 til 37% af því hve ólíkt fólk var í kippum. Aðrar rannsóknir hafa fengið hærri tölur.', r: ['tour_arf'], vissa: 'stadfest', sena: 'sam/Genin', stilling: { n: 90, merki: 'Margir staðir saman' },
      kostir: [
        { n: 'Einn staður', vissa: 'liklegt', x: 'Rannsókn á 6.133 manns með Tourette fann einn stað í erfðamenginu sem stóðst ströngustu kröfur.', r: ['tour_stadur'] },
        { n: 'Margir saman', vissa: 'liklegt', x: 'Talið er að hundruð eða jafnvel þúsundir breytinga eigi þátt, hver með lítil áhrif.', r: ['tour_morg'] },
      ],
      smatt: 'Fjöldi punkta og hæð súlunnar eru til skýringar, ekki mæld gildi.',
    },
    {
      t: 'Í gegnum lífið', h: 'Kippirnir dofna oftast', x: 'Færðu sleðann og fylgstu með sama hópnum eldast.', r: ['tour_gangur'], vissa: 'liklegt', sena: 'Aevin', sledi: 'Aldur', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      kostir: [
        { n: '5 ára', x: 'Kippirnir byrja oftast á aldrinum 4 til 6 ára.', r: ['tour_gangur'] },
        { n: '11 ára', x: 'Þeir eru oftast mestir á aldrinum 10 til 12 ára.', r: ['tour_gangur'] },
        { n: '16 ára', x: 'Að meðaltali dregur úr þeim á unglingsárunum.', r: ['tour_gangur'] },
        { n: '20 ára', x: 'Um þrír af hverjum fjórum eru með miklu minni kippi en áður og meira en þriðjungur er laus við þá.', r: ['tour_gangur'] },
      ],
      lykill: [['#ff9a4a', 'Miklir kippir'], ['#5fd0b8', 'Litlir kippir'], ['#8f76a0', 'Engir kippir']],
      smatt: 'Fólkið á myndinni er tilbúið. Sumir sem segjast lausir við kippi eru með litla kippi sem sjást á myndbandi.',
    },
    {
      t: 'Stuðningur', h: 'Fræðsla kemur fyrst', x: 'Fyrsta skrefið er fræðsla, líka fyrir kennara og félaga. Oft er í lagi að bíða og sjá til.', r: ['tour_leidb', 'tour_evropa'], vissa: 'stadfest', sena: 'Studningur', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      kostir: [
        { n: 'Stuðningsviðtöl', x: 'Í rannsókn á 126 börnum og unglingum batnaði um 19% mikið með stuðningi og fræðslu á 10 vikum.', r: ['tour_atferli'] },
        { n: 'Atferlismeðferð', x: 'Um 53% batnaði mikið. Í slíkri meðferð lærir fólk að taka eftir þörfinni og nota mótsvar.', r: ['tour_atferli', 'tour_evropa'] },
        { n: 'Að fá að vera', vissa: 'liklegt', x: 'Fólk með Tourette lýsir því að stöðugt augnaráð annarra geri kippina erfiðari. Þá hjálpar umhverfi þar sem það fær að vera eins og það er.', r: ['tour_vera'] },
      ],
      smatt: 'Í fyrstu tveimur kostunum sýnir græni liturinn hve mörgum af hverjum 100 batnaði mikið.',
    },
    {
      t: 'Lyfin', h: 'Hvað gera lyfin?', x: 'Sum geðrofslyf draga úr dópamínboðum í djúpkjörnum og þar með úr kippum. Þau eru notuð við fleiru en geðrofi.', b: 'GG 436', vissa: 'stadfest', sena: 'Lyfin',
      lykill: [['#ff7ad0', 'Boð frá dópamíni'], ['#ff6a5a', 'Kippur']],
      kostir: [
        { n: 'Án lyfs', x: 'Dópamín sest á D2-viðtaka í djúpkjörnum og boð um kipp komast oftar í gegn.', b: 'GG 436' },
        { n: 'Með lyfi', x: 'Minna af D2-boðum kemst til skila og kippirnir minnka.', b: 'GG 436' },
      ],
      hlekkir: [['#/lyf/aripiprasol', 'Aripíprasól í Lyfjunum'], ['#/heilkenni/adhd', 'ADHD fylgir oft Tourette']],
      smatt: 'Myndin er einfölduð. Ekki er vitað nákvæmlega hvernig dópamín tengist kippum.',
    },
  ],
  breytt: [
    { n: 'Blótsyrði', adur: 'Fólk með Tourette blótar og hrópar ljót orð.', nu: 'Fæstir gera það. Af 597 manns sem leituðu til sérfræðinga höfðu 19% karla og 15% kvenna einhvern tíma haft slíka kippi.', vissa: 'stadfest', r: ['tour_blot'] },
    { n: 'Að halda aftur', adur: 'Ef kippum er haldið niðri springa þeir út af meiri krafti á eftir.', nu: 'Tvær litlar rannsóknir fundu ekki að kippum fjölgaði umfram það sem var fyrir.', vissa: 'liklegt', r: ['tour_nidri', 'tour_nidri2'] },
    { n: 'Að benda á kippina', adur: 'Það hjálpar að minna á kippina svo fólk hætti.', nu: 'Í tilraun með 16 fullorðnum voru kippirnir færri þegar athyglin var á öðru en þeim.', vissa: 'liklegt', r: ['tour_athygli'] },
    { n: 'ADHD-lyf', adur: 'Örvandi lyf gera kippi verri.', nu: 'Safngreining á 8 rannsóknum frá 2024 fann það ekki hjá börnum sem voru bæði með kippi og ADHD. Gögnin eru þó veik.', vissa: 'liklegt', r: ['tour_ord'] },
    { n: 'Faraldurinn', adur: 'Tourette breiddist út á samfélagsmiðlum í kórónufaraldrinum.', nu: 'Margir unglingar sem fengu skyndilega kippi þá voru með annað, svokallaða starfræna kippi. Þeir byrja seinna og snöggar en Tourette.', vissa: 'liklegt', r: ['tour_starfraen'] },
  ],
  spurn: [
    { q: 'Hvað einkennir Tourette?', o: ['Margir hreyfikippir og minnst einn hljóðkippur í meira en ár', 'Einn kippur sem varir í viku', 'Blótsyrði', 'Taktfastur skjálfti í höndum'], x: 'Blótsyrði eru hvorki algeng né nauðsynleg.', r: ['tour_nrdp', 'tour_blot'] },
    { q: 'Hvenær eru kippirnir oftast mestir?', o: ['10 til 12 ára', '2 til 3 ára', '18 til 20 ára', 'Eftir þrítugt'], x: 'Að meðaltali dregur úr þeim á unglingsárunum.', r: ['tour_gangur'] },
    { q: 'Hvaða leið fara boð um æfðar hreyfingar í hringrás djúpkjarnanna?', o: ['Börkur, djúpkjarnar, stúka og aftur í börk', 'Mæna, litli heili, hnakkablað', 'Sjónhimna, stúka, dreki', 'Heiladingull, undirstúka, mandla'], x: 'Boðin fara í hring og enda aftur í heilaberki.', b: 'Gu 691' },
    { q: 'Hvað er mótsvar í atferlismeðferð við kippum?', o: ['Hreyfing eða spenna sem kemur í veg fyrir kippinn', 'Að gera kippinn hraðar', 'Að taka lyf þegar þörfin kemur', 'Að láta aðra minna á kippinn'], x: 'Fyrst lærir fólk að taka eftir þörfinni sem kemur á undan.', r: ['tour_evropa'] },
    { q: 'Hvernig geta sum geðrofslyf fækkað kippum?', o: ['Þau draga úr boðum um D2-viðtaka í djúpkjörnum', 'Þau lama vöðvana', 'Þau auka dópamín í djúpkjörnum', 'Þau loka natríumgöngum í hjarta'], x: 'Áhrifin tengjast minni dópamínboðum í djúpkjörnum.', b: 'GG 436' },
    { q: 'Hve margir með Tourette, af þeim sem leituðu til sérfræðinga, höfðu einhvern tíma haft kippi með blótsyrðum?', o: ['Færri en 1 af 5', 'Um helmingur', 'Næstum allir', 'Enginn'], x: 'Það voru 19% karla og 15% kvenna.', r: ['tour_blot'] },
  ],
}
