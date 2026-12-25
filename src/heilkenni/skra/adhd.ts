import type { Heilkenni } from '../gerd'

export const adhd: Heilkenni = {
  id: 'adhd', n: 'ADHD', lina: 'Athygli, hvatir og hreyfing vinna öðruvísi', litur: '#ffd84a', leit: 'athyglisbrestur ofvirkni add einbeiting dópamín noradrenalín',
  skref: [
    {
      t: 'Hvar', h: 'Stjórnstöðin fremst í heilanum', x: 'Netin sem stýra athygli, hvötum og hreyfingu vinna öðruvísi í ADHD. Smelltu á stað.', b: 'Me 420, 421', vissa: 'stadfest',
      stadir: [
        { id: 'ennis', n: 'Framheilabörkur', p: [0.2, 7.35, 0.75], hl: 90, lif: ['heili'], d: 7, m: 'Velur hvað skiptir máli', med: { h: 'Velur hvað skiptir máli', x: 'Hann heldur athygli, raðar verkefnum og stöðvar hvatir.', b: 'Me 421' } },
        { id: 'djup', n: 'Djúpkjarnar', p: [-0.3, 7.05, 0.1], hl: -90, sv: 'blettur', d: 7, m: 'Hjálpa við að stöðva', med: { h: 'Hjálpa við að stöðva', x: 'Þeir vinna með berkinum að því að velja hreyfingar og halda aftur af öðrum. Það net virðist starfa öðruvísi í ADHD.', b: 'Me 421' } },
        { id: 'stofn', n: 'Heilastofn', p: [0.05, 6.55, -0.1], hl: 90, sv: 'blettur', d: 7, m: 'Upptök boðefnanna', med: { h: 'Upptök boðefnanna', x: 'Litlir kjarnar senda dópamín og noradrenalín um langa síma fram í ennisblað.', b: 'Me 421' } },
      ],
    },
    {
      t: 'Athyglin', h: 'Hvaða boð komast í gegn?', x: 'Noradrenalín styrkir boðið sem skiptir máli og dópamín dempar truflunina.', b: 'Me 421', vissa: 'liklegt', sena: 'Athygli',
      lykill: [['#ffd84a', 'Boð sem skiptir máli'], ['#8fa0b8', 'Truflun'], ['#ff7ad0', 'Dópamín'], ['#6fc4f0', 'Noradrenalín']],
      kostir: [
        { n: 'Skýr boð', x: 'Hæfilegt magn boðefnanna heldur athyglinni á einum stað.', b: 'Me 421' },
        { n: 'Hugurinn reikar', x: 'Þegar boðefnin virka of lítið sleppur truflun í gegn. Stelpur sýna frekar þessa mynd en ofvirkni.', b: 'Me 420, 421' },
        { n: 'Erfitt að bíða', x: 'Hreyfiþörf og hvatvísi eru algengari hjá strákum. Margir hafa hvort tveggja.', b: 'Me 420' },
        { n: 'Undir álagi', x: 'Of mikið af boðefnunum spillir líka einbeitingu.', b: 'Me 421' },
      ],
      smatt: 'Myndin sýnir eina kenningu. Orsökin er ekki að fullu þekkt.',
    },
    {
      t: 'Heilinn', h: 'Heilamynd sker ekki úr', x: 'Að meðaltali eru sumir djúpkjarnar aðeins minni hjá börnum með ADHD. Hóparnir skarast nær alveg og munurinn sást ekki hjá fullorðnum.', r: ['adhdheili', 'adhdcons'], vissa: 'stadfest', sena: 'sam/Dreifing', leikur: 'sam/Giskad', horn: { fra: [0.8, 1.6, 14], a: [0.45, -0.1, 0] },
      stilling: { d: 0.15, a: 'Með ADHD', b: 'Án ADHD', m: 'Rúmmál djúpkjarna' }, lykill: [['#ffb84a', 'Með ADHD'], ['#6fc4f0', 'Án ADHD']],
      smatt: 'Hver kúla er ein manneskja. Kúlurnar eru búnar til úr meðaltalsmuninum (um 0,15 staðalfrávik).',
    },
    {
      t: 'Erfðirnar', h: 'Mörg gen, hvert með lítil áhrif', x: 'ADHD liggur í ættum. Yfirleitt leggst margt saman, bæði í erfðum og umhverfi snemma á ævinni.', r: ['adhdcons'], vissa: 'stadfest', sena: 'sam/Genin', stilling: { n: 27, merki: '27 staðir saman' },
      kostir: [
        { n: 'Einn staður', x: 'Ein breyting í erfðaefninu segir nær ekkert um hvort manneskja er með ADHD.', r: ['adhdcons'] },
        { n: 'Allir saman', x: 'Rannsókn frá 2023 fann 27 staði í erfðamenginu sem tengjast ADHD.', r: ['adhdgen'] },
      ],
      smatt: 'Súlan er til skýringar og sýnir ekki mælda stærð.',
    },
    {
      t: 'Í gegnum lífið', h: 'ADHD kemur og fer í sveiflum', x: 'Í rannsókn var 558 börnum með ADHD fylgt fram á fullorðinsár.', r: ['adhdsveifl'], vissa: 'liklegt', sena: 'Sveiflur',
      kostir: [
        { n: 'Allir', x: 'Hver lína sýnir einkenni einnar manneskju með árunum.', r: ['adhdsveifl'] },
        { n: 'Sveiflast', x: 'Hjá um 64% hurfu einkennin að hluta eða öllu og komu svo aftur.', r: ['adhdsveifl'] },
        { n: 'Stöðugt', x: 'Um 11% voru með ADHD í hverri einustu mælingu.', r: ['adhdsveifl'] },
        { n: 'Hvarf', x: 'Hjá um 9% hurfu einkennin og höfðu ekki komið aftur við 25 ára aldur.', r: ['adhdsveifl'] },
      ],
      smatt: 'Línurnar eru teiknaðar til skýringar í þessum hlutföllum. Gráu línurnar fylgdu öðru mynstri.',
    },
    {
      t: 'Lyfin', h: 'Hvað gera lyfin?', x: 'Metýlfenídat og amfetamínlyf láta dópamín og noradrenalín staldra lengur við í framheila.', b: 'Me 421; RD 626', vissa: 'stadfest', sena: 'Lyfin',
      kostir: [
        { n: 'Án lyfs', x: 'Boðefnin eru tekin hratt upp aftur og truflun kemst frekar í gegn.', b: 'Me 421' },
        { n: 'Með lyfi', x: 'Meira er af boðefnunum og boðið sem skiptir máli sker sig betur úr.', b: 'Me 421; RD 626' },
      ],
      hlekkir: [['#/lyf/concerta', 'Concerta í Lyfjunum'], ['#/lyf/elvanse', 'Elvanse í Lyfjunum']],
    },
  ],
  breytt: [
    { n: 'Aldurinn', adur: 'ADHD er barnaröskun sem eldist af fólki.', nu: 'Hjá flestum sveiflast einkennin. Aðeins um 9% voru laus við þau til frambúðar við 25 ára aldur.', vissa: 'liklegt', r: ['adhdsveifl'] },
    { n: 'Fjölgunin', adur: 'ADHD er orðið miklu algengara en áður.', nu: 'Greiningum hefur fjölgað af því að fagfólk þekkir ADHD betur. Safngreining frá 2014 fann enga fjölgun hjá börnum á þremur áratugum.', vissa: 'liklegt', r: ['adhdcons'] },
    { n: 'Parasetamól', adur: 'Parasetamól á meðgöngu veldur ADHD og einhverfu.', nu: 'Í sænskri rannsókn á 2,5 milljónum barna hvarf tengingin þegar systkini voru borin saman. Það bendir til að annað í fjölskyldunni skýri hana.', vissa: 'liklegt', r: ['hkpar'] },
    { n: 'Heilamyndir', adur: 'Hægt er að sjá ADHD á heilamynd.', nu: 'Munurinn er of lítill til að greina einstakling. Greining byggist á viðtali og sögu.', vissa: 'stadfest', r: ['adhdcons'] },
  ],
  spurn: [
    { q: 'Hvaða svæði er talið gegna lykilhlutverki í ADHD?', o: ['Framheilabörkur', 'Hnakkablað', 'Mænukylfa', 'Heiladingull'], x: 'Hann stýrir athygli og heldur aftur af hvötum.', b: 'Me 421' },
    { q: 'Hvernig hanga boðefnin og einbeitingin saman?', o: ['Best er hæfilegt magn, hvorki of lítið né of mikið', 'Því meira því betra', 'Því minna því betra', 'Þau tengjast ekki'], x: 'Ferillinn er eins og U á hvolfi.', b: 'Me 421' },
    { q: 'Hvað var algengast þegar börnum með ADHD var fylgt til fullorðinsára?', o: ['Einkennin sveifluðust', 'Einkennin hurfu fyrir fullt og allt', 'Einkennin voru alltaf eins', 'Einkennin versnuðu stöðugt'], x: 'Það átti við um 64% hópsins.', r: ['adhdsveifl'] },
    { q: 'Hvernig er ADHD greint?', o: ['Með viðtali og sögu', 'Með heilamynd', 'Með blóðprufu', 'Með erfðaprófi'], x: 'Hvorki heilamynd né próf eitt og sér sker úr.', r: ['adhdcons'] },
    { q: 'Hvað gerir metýlfenídat við taugamótin?', o: ['Það lokar ferjunum sem taka boðefnin upp', 'Það brýtur niður dópamín', 'Það lokar dópamínviðtökum', 'Það eykur serótónín eitt og sér'], x: 'Dópamín og noradrenalín staldra þá lengur við.', b: 'Me 419, 421; RD 626' },
  ],
}
