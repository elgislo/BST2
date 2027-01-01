import type { Lyfjagogn } from '../gerd'

export const glyserol: Lyfjagogn = {
  id: 'glyserol', n: 'Glýseról', efni: 'Glýseról (glýserín)', flokkur: 'hud', lina: 'Þurr húð', litur: '#e8f0f8', stadbundid: 'Lyfið verkar á húðinni', ekkiBlod: true,
  ferd: [
    { id: 'hud', n: 'Húð', h: 'Í rakakremi', x: 'Glýseról er í mörgum rakakremum. Það dregur úr því hve hratt vatn gufar upp af húðinni.', r: ['glyhyd'], vegur: 'hud', merki: 'Húð', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Hornlagið', h: 'Myndar forða í húðinni', x: 'Glýseról smýgur inn í hornlagið, ysta lag húðarinnar, og myndar þar forða. Þess vegna helst húðin slétt í að minnsta kosti sólarhring.', r: ['glyhyd'], vegur: 'frumur', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'hud', n: 'Þurr húð', p: [2.1, 0.2, 0.5], hl: 90, sv: 'blettur', d: 9, m: 'Rakari húð', med: { h: 'Glýseról og vaselín', x: 'Í slembirannsókn á 51 manns með þurra húð jók glýseról raka í húðinni. Vaselín bætti frekar varnarlag hennar. Saman gerðu þau hvort tveggja.', r: ['glyvas'] } },
    { id: 'exem', n: 'Exem á framhandlegg', p: [-1.7, 1.3, 0.6], hl: -70, sv: 'blettur', m: 'Varnarlagið styrkist', an: { h: 'Veikt varnarlag', x: 'Í exemi ver húðin sig illa, svo ertandi efni, ofnæmisvakar og sýklar komast inn.', r: ['glyexem'] }, med: { h: 'Úrea með glýseróli', x: 'Hjá 49 fullorðnum með exem varði krem með úrea og glýseróli húðina betur gegn ertandi sápuefni en krem með glýseróli einu eða paraffínkrem.', r: ['glyexem'] } },
  ],
  auka: [
    { id: 'ekki', n: 'Aukaverkanir', p: [2.1, 0.2, 0.5], kort: 'hud', tala: 'Ekki lýst', h: 'Ekki lýst í heimildunum', x: 'Rannsóknirnar sem hér er vísað í lýsa ekki aukaverkunum.', r: ['glyvas', 'glyexem'] },
  ],
  spurn: [
    { q: 'Hvar myndar glýseról forða?', o: ['Í hornlaginu', 'Í blóðinu', 'Í fitulaginu', 'Í svitakirtlunum'], x: 'Hornlagið er ysta lag húðarinnar.', r: ['glyhyd'] },
    { q: 'Hvað gerði vaselín í rannsókninni?', o: ['Bætti varnarlag húðarinnar', 'Jók raka meira en glýseról', 'Ekkert', 'Erti húðina'], x: 'Glýserólið jók rakann.', r: ['glyvas'] },
  ],
}
