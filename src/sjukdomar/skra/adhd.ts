import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#ffd84a', 'Boð sem skiptir máli'], ['#8fa0b8', 'Truflun'], ['#ff7ad0', 'Dópamín'], ['#6fc4f0', 'Noradrenalín'], ['#c9a8e0', 'Taugafruma í framheila']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1, 0.8, 14], a: [0.45, 0, 0] }
export const adhd: Sjukdomur = {
  id: 'adhd', n: 'ADHD', flokkur: 'gedheilsa', lina: 'Sían í framheilanum hleypir of miklu í gegn', litur: '#ffd84a', leit: 'athyglisbrestur ofvirkni add einbeiting dópamín noradrenalín',
  hvar: {
    h: 'Stjórnstöðin fremst í heilanum', x: 'ADHD er taugaþroskaröskun. Netin sem stýra athygli, hvötum og hreyfingu vinna öðruvísi. Smelltu á stað.', b: 'Me 420, 421',
    stadir: [
      { id: 'ennis', n: 'Framheilabörkur', p: [0.2, 7.35, 0.75], hl: 90, lif: ['heili'], d: 7, m: 'Sían er óstöðug', an: { h: 'Velur hvað skiptir máli', x: 'Hann heldur athygli, raðar verkefnum og stöðvar hvatir.', b: 'Me 421' }, med: { h: 'Truflun kemst í gegn', x: 'Ein kenning er að þar sé of lítil virkni dópamíns og noradrenalíns.', b: 'Me 421, 422; RD 626' } },
      { id: 'djup', n: 'Djúpkjarnar', p: [-0.3, 7.05, 0.1], hl: -90, sv: 'blettur', d: 7, m: 'Bremsan er veik', an: { h: 'Hjálpa við að stöðva', x: 'Þeir vinna með berkinum að því að velja hreyfingar og halda aftur af öðrum.', b: 'Me 421' }, med: { h: 'Hvatir sleppa út', x: 'Netið milli barkar og djúpkjarna virðist starfa öðruvísi. Þá er erfiðara að bíða.', b: 'Me 421' } },
      { id: 'stofn', n: 'Heilastofn', p: [0.05, 6.55, -0.1], hl: 90, sv: 'blettur', d: 7, m: 'Upptök boðefnanna', an: { h: 'Sendir boð fram', x: 'Litlir kjarnar senda dópamín og noradrenalín um langa síma fram í ennisblað.', b: 'Me 421' }, med: { h: 'Magnið skiptir máli', x: 'Bæði of lítið og of mikið af þessum boðefnum spillir einbeitingu.', b: 'Me 421' } },
    ],
  },
  bilun: {
    sena: 'Athygli', horn: HORN, lykill: LYKILL,
    heil: { h: 'Boðið sker sig úr', x: 'Noradrenalín styrkir boðið sem skiptir máli. Dópamín dempar truflunina.', b: 'Me 421' },
    sjuk: { h: 'Allt hljómar jafn hátt', x: 'Þegar boðefnin virka of lítið dofnar aðalboðið og truflunin sleppur í gegn.', b: 'Me 421, 422' },
  },
  framvinda: {
    sena: 'Athygli', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Skýr boð', h: 'Sían virkar', x: 'Hæfilegt magn dópamíns og noradrenalíns heldur athyglinni á einum stað.', b: 'Me 421' },
      { n: 'Athyglin', h: 'Hugurinn reikar', x: 'Fólk gleymir, týnir hlutum og á erfitt með að klára verk. Stelpur sýna frekar þessa mynd en ofvirkni.', b: 'Me 420' },
      { n: 'Hvatirnar', h: 'Erfitt að bíða og sitja kyrr', x: 'Mikil hreyfing og hvatvísi eru algengari hjá strákum. Margir hafa hvort tveggja.', b: 'Me 420' },
      { n: 'Streita', h: 'Of mikið er líka verra', x: 'Undir miklu álagi flæðir of mikið af boðefnunum. Þá versnar einbeitingin líka.', b: 'Me 421' },
      { n: 'Fullorðinsár', h: 'Myndin breytist', x: 'Einkennin dofna hjá mörgum. Um 40% barna með ADHD hafa þau enn á fullorðinsárum, oft sem innri óróa.', b: 'Me 420' },
    ],
    smatt: 'Þetta eru ólíkar hliðar, ekki stig sem versna hvert af öðru. Orsökin er ekki að fullu þekkt og myndin sýnir eina kenningu.',
  },
  einkenni: [
    { id: 'einb', n: 'Erfitt að halda athygli', p: [0.2, 7.35, 0.75], x: 'Einkum við verk sem reyna lengi á hugann.', kedja: ['Truflun fær jafn mikið vægi og verkefnið.', 'Framheilinn síar illa.', 'Dópamín og noradrenalín virka þar of lítið.'], b: 'Me 420, 421' },
    { id: 'gleymska', n: 'Gleymska og óskipulag', p: [-0.35, 7.3, 0.5], x: 'Hlutir týnast og tíminn hleypur frá manni.', kedja: ['Framheilinn heldur illa utan um verkefnið.', 'Netin í framheila eru óstöðug.'], b: 'Me 420, 421' },
    { id: 'oroi', n: 'Eirðarleysi', p: [2.88, -1.35, 0.45], x: 'Hendur og fætur eru á sífelldri hreyfingu.', kedja: ['Hreyfingar sem ætti að halda aftur af fara af stað.', 'Netið milli barkar og djúpkjarna bremsar minna.'], b: 'Me 420, 421' },
    { id: 'hvat', n: 'Hvatvísi', p: [0.05, 6.05, 0.75], x: 'Svarið kemur áður en spurningunni er lokið.', kedja: ['Hvötin nær fram áður en framheilinn stöðvar hana.', 'Stjórnboðin eru veik.'], b: 'Me 420, 421' },
  ],
  maeling: {
    h: 'Hvernig er ADHD greint?', x: 'Engin blóðprufa eða heilamynd sker úr. Sérfræðingur metur sögu og hegðun í mismunandi aðstæðum.', b: 'Me 420; RD 626',
    lidir: [
      { id: 'saga', n: 'Saga frá barnæsku', heil: 'Athyglin sveiflast hjá öllum.', x: 'Einkennin byrja í æsku og hafa staðið lengi.', b: 'Me 420', s: 0.25 },
      { id: 'ahrif', n: 'Áhrif á daglegt líf', heil: 'Truflun við og við.', x: 'Einkennin trufla nám, vinnu eða samskipti, ekki bara á einum stað.', b: 'Me 420', s: 0.5 },
      { id: 'algengi', n: 'Hve algengt?', heil: 'Flest börn eru stundum óróleg.', x: 'Um 5 til 7% barna á skólaaldri í heiminum. Fleiri strákar en stelpur fá greiningu.', b: 'Me 420', s: 0.25 },
      { id: 'annad', n: 'Annað útilokað', heil: 'Streita og þreyta trufla alla.', x: 'Sérfræðingur metur hvort eitthvað annað skýri einkennin áður en greining er staðfest.', b: 'RD 626; Me 421', s: 0.75 },
    ],
  },
  kedja: ['Boðefni frá heilastofni', 'Dópamín hverfur hratt úr taugamótunum', 'Sían í framheila er veik', 'Truflun og hvatir ná í gegn'],
  lyf: [{ id: 'concerta', skref: 'Ferjan', hlekkur: 1 }, { id: 'elvanse', skref: 'Taugamótin', hlekkur: 1 }],
  spurn: [
    { q: 'Hvaða svæði er talið gegna lykilhlutverki í ADHD?', o: ['Framheilabörkur', 'Hnakkablað', 'Mænukylfa', 'Heiladingull'], x: 'Hann stýrir athygli og heldur aftur af hvötum.', b: 'Me 421' },
    { q: 'Hvernig hanga boðefnin og einbeitingin saman?', o: ['Best er hæfilegt magn, hvorki of lítið né of mikið', 'Því meira því betra', 'Því minna því betra', 'Þau tengjast ekki'], x: 'Ferillinn er eins og U á hvolfi.', b: 'Me 421' },
    { q: 'Hve stór hluti barna með ADHD hefur enn einkenni á fullorðinsárum?', o: ['Um 40%', 'Nær enginn', 'Um 5%', 'Allir'], x: 'Ofvirknin minnkar oft en athyglisvandinn getur haldist.', b: 'Me 420' },
    { q: 'Hvað gerir metýlfenídat við taugamótin?', o: ['Það lokar ferjunum sem taka boðefnin upp', 'Það brýtur niður dópamín', 'Það lokar dópamínviðtökum', 'Það eykur serótónín eitt og sér'], x: 'Dópamín og noradrenalín staldra þá lengur við.', b: 'Me 419, 421; RD 626' },
  ],
  visb: ['Tólf ára stelpa horfir mikið út um gluggann í tímum.', 'Hún týnir úlpunni sinni aftur og aftur.', 'Hún byrjar á mörgu en klárar fátt, bæði heima og í skóla.', 'Blóðprufur og sjón eru í lagi og þetta hefur verið svona frá því hún var lítil.'],
}
