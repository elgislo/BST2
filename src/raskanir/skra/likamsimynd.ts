import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#7ab8ff', 'Heildarmynd'], ['#ff7ab0', 'Smáatriði'], ['#ffb347', 'Áráttuhringur']]
export const likamsimynd: Roskun = {
  id: 'likamsimynd', n: 'Líkamsímyndarröskun', flokkur: 'aratta', lina: 'Augað festist í smáatriði og heildarmyndin týnist', litur: '#ff9ac0', leit: 'body dysmorphic disorder BDD útlit spegill vöðvaímynd muscle dysmorphia útlitsáhyggjur', hjalp: 'lidan', tenglar: [['Árátta og þráhyggja', '#/raskanir/aratta'], ['Lystarstol', '#/raskanir/lystarstol']],
  hvar: {
    h: 'Sér smáatriðin, ekki andlitið', x: 'Þetta er ekki hégómi. Heilinn vinnur myndina öðruvísi og áhyggjurnar ganga í hring. Smelltu á stað.', r: ['rask_lik_skyn', 'rask_lik_and'],
    stadir: [
      stad('hnakki', 'Heildin verður dauf', { h: 'Sér andlit sem heild', x: 'Sjónbörkurinn vinnur bæði grófar línur og fín smáatriði.', b: 'Gu 623' }, { h: 'Minni virkni fyrir heildarmynd', x: 'Þegar fólk sá grófa mynd af eigin andliti var virknin minni en hjá öðrum.', r: ['rask_lik_and'], vissa: 'liklegt' }, undefined, 105),
      stad('framheili', 'Getur ekki hætt að hugsa', { h: 'Metur hvað skiptir máli', x: 'Framheilinn setur hugsanir í samhengi.', b: 'Me 78' }, { h: 'Ofvirkur við eigin spegilmynd', x: 'Virkni í augntóttarberki var aukin þegar fólk horfði á eigið andlit.', r: ['rask_lik_and'], vissa: 'liklegt' }),
      stad('djupkjarnar', 'Hringurinn heldur áfram', { h: 'Velur og stöðvar hegðun', x: 'Rófukjarninn vinnur með framheilanum í lykkju.', b: 'Me 585' }, { h: 'Svipuð lykkja og í áráttu', x: 'Virkni í rófukjarna var líka aukin. Lykkjan er sú sama og í áráttu- og þráhyggjuröskun.', b: 'Me 585', r: ['rask_lik_and'], vissa: 'liklegt' }, undefined, 60),
      stad('andlit', 'Oftast húð, nef eða hár', { h: 'Fáir taka eftir gallanum', x: 'Aðrir sjá andlit, ekki einstakan blett.', r: ['rask_lik_skyn'] }, { h: 'Sýnist áberandi', x: 'Það sem fólk sér sem stóran galla er lítið eða ósýnilegt öðrum.', r: ['rask_lik_skyn', 'rask_lik_tidni'], vissa: 'stadfest' }),
    ],
  },
  bilun: {
    sena: 'Spegill', horn: HORN, lykill: LYKILL,
    heil: { h: 'Andlit í heild', x: 'Heilinn sér fyrst heildina og svo smáatriðin ef þörf er á.', r: ['rask_lik_skyn'] },
    sjuk: { h: 'Einn punktur tekur yfir', x: 'Smáatriðin yfirgnæfa heildina. Galli sem aðrir sjá varla sýnist risastór.', r: ['rask_lik_skyn', 'rask_lik_and'], vissa: 'liklegt' },
  },
  framvinda: {
    sena: 'Spegill', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heildarmynd', h: 'Litið í spegil og farið', x: 'Flestir eru einhvern tíma óánægðir með útlit sitt. Það er ekki röskun.', r: ['rask_lik_tidni'] },
      { n: 'Athyglin festist', h: 'Alltaf sami staðurinn', x: 'Augun leita aftur og aftur á sama punktinn.', r: ['rask_lik_skyn'], vissa: 'liklegt' },
      { n: 'Röskunin', h: 'Tekur marga tíma á dag', x: 'Um 2% fullorðinna eru með líkamsímyndarröskun.', r: ['rask_lik_tidni'], vissa: 'stadfest' },
      { n: 'Árátta', h: 'Spegill, samanburður, farði', x: 'Hver athugun róar í augnablik en festir hringinn. Sumir forðast alla spegla.', b: 'Me 585', r: ['rask_lik_ham'], vissa: 'liklegt' },
      { n: 'Meðferð', h: 'Heildin kemur aftur', x: 'Fólk æfir sig í að horfa á allt andlitið og sleppa athugunum.', r: ['rask_lik_ham'], vissa: 'stadfest' },
    ],
    smatt: 'Skýringarmynd. Bletturinn sýnir hvernig smáatriðið er upplifað. Rannsóknir á sjónvinnslu eru litlar og niðurstöður ekki alltaf samhljóða.',
  },
  einkenni: [
    { id: 'spegill', n: 'Speglar', p: pt('auga'), x: 'Leitar í hvern spegil eða forðast þá alla.', kedja: ['Athugun gefur stuttan létti.', 'Efinn kemur fljótt aftur.'], r: ['rask_lik_ham'] },
    { id: 'fela', n: 'Felur og lagar', p: pt('andlit'), x: 'Húfa, farði eða ákveðið sjónarhorn á myndum.', kedja: ['Smáatriðið sýnist áberandi.', 'Heildarmyndin nær ekki að leiðrétta það.'], r: ['rask_lik_skyn'] },
    { id: 'hugs', n: 'Hugsanir í marga tíma', p: pt('framheili'), x: 'Áhyggjurnar ryðjast inn í nám, vinnu og samtöl.', kedja: ['Lykkja milli framheila og djúpkjarna er of virk.'], b: 'Me 585', r: ['rask_lik_and'] },
    { id: 'einangrun', n: 'Dregur sig í hlé', p: pt('mandla'), x: 'Fólk heldur að allir horfi á gallann.', kedja: ['Skömm og kvíði vaxa.', 'Forðun kemur í veg fyrir að fólk sjái viðbrögð annarra.'], r: ['rask_lik_ham'] },
  ],
  maeling: {
    h: 'Hvað er skoðað?', x: 'Margir segja ekki frá nema spurt sé beint. Skömmin er mikil.', r: ['rask_lik_tidni'],
    lidir: [
      { id: 'timi', n: 'Tími', heil: 'Hugsar stundum um útlit.', x: 'Yfirleitt klukkustund eða meira á dag.', r: ['rask_lik_flu'], s: 0.5 },
      { id: 'aratta', n: 'Endurtekin hegðun', heil: 'Lítur í spegil og fer.', x: 'Athugar, ber saman, felur eða spyr aðra aftur og aftur.', r: ['rask_lik_ham'], s: 0.75 },
      { id: 'adgerd', n: 'Fegrunaraðgerðir', heil: 'Á ekki við.', x: 'Um 13% þeirra sem fara í almennar fegrunaraðgerðir eru með röskunina.', r: ['rask_lik_tidni'], s: 0.5 },
    ],
  },
  kedja: ['Smáatriði fangar athyglina', 'Heildarmyndin dofnar', 'Kvíði og skömm vaxa', 'Athugun róar stutt og festir hringinn'],
  lyf: [{ id: 'fluoxetin', skref: 'Ferjan', hlekkur: 2 }],
  inngrip: [
    { id: 'ham', n: 'Hugræn atferlismeðferð', hlekkur: 3, an: 3, med: 4, h: 'Athugunum er sleppt', x: 'Fólk fer út án þess að fela og æfir að lýsa allri spegilmyndinni. Áhrifin voru mikil í samantekt á sjö rannsóknum.', r: ['rask_lik_ham'], vissa: 'stadfest' },
    { id: 'ssri', n: 'Serótónínlyf', hlekkur: 2, an: 2, med: 4, h: 'Hringurinn slaknar', x: 'Flúoxetín virkaði betur en lyfleysa í slembaðri rannsókn.', r: ['rask_lik_flu'], vissa: 'liklegt' },
  ],
  breytt: [
    { n: 'Hégómi', adur: 'Fólk með þessar áhyggjur er of upptekið af sjálfu sér.', nu: 'Þetta er röskun á skynjun og áráttu. Hún veldur mikilli vanlíðan.', vissa: 'stadfest', r: ['rask_lik_skyn', 'rask_lik_tidni'] },
    { n: 'Flokkunin', adur: 'Röskunin var talin með líkamlegum kvörtunum án skýringar.', nu: 'Hún er nú flokkuð með áráttu- og þráhyggjuröskun.', vissa: 'stadfest', r: ['rask_lik_ham'] },
  ],
  spurn: [
    { q: 'Hvað einkennir sjónvinnslu í líkamsímyndarröskun?', o: ['Smáatriði yfirgnæfa heildarmyndina', 'Litblinda', 'Sjónin er of dauf', 'Augun hreyfast ekki'], x: 'Heilinn vinnur meira úr smáatriðum.', r: ['rask_lik_skyn'] },
    { q: 'Með hvaða röskun er hún flokkuð?', o: ['Áráttu- og þráhyggjuröskun', 'Geðklofa', 'Svefnröskunum', 'Fíkniröskunum'], x: 'Lykkjan milli framheila og djúpkjarna er sameiginleg.', b: 'Me 585', r: ['rask_lik_and'] },
    { q: 'Hvers vegna viðheldur spegilskoðun vandanum?', o: ['Léttirinn er stuttur og hringurinn festist', 'Ljósið skemmir augun', 'Hún hækkar blóðþrýsting', 'Hún eyðir serótóníni'], x: 'Sama gerist í áráttu.', r: ['rask_lik_ham'] },
    { q: 'Hve algeng er röskunin hjá fullorðnum?', o: ['Um 2%', 'Um 0,01%', 'Um 25%', 'Um 50%'], x: 'Hún er algengari í fegrunaraðgerðum, um 13%.', r: ['rask_lik_tidni'] },
  ],
  visb: ['Ungur maður fer alltaf út með húfu.', 'Hann er viss um að nefið sé afmyndað.', 'Enginn annar sér neitt athugavert.', 'Hann athugar nefið í símanum mörgum sinnum á klukkustund.'],
}
