import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#eaa296', 'Slímhúð'], ['#f0c8b0', 'Slímhúðarbeður'], ['#b04c46', 'Vöðvalag'], ['#c8506a', 'Sepi'], ['#9a4a9a', 'Krabbameinsfruma'], ['#d02a32', 'Blóð']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1, 1, 14], a: [0.45, 0, 0] }
export const ristilkrabbamein: Sjukdomur = {
  id: 'ristilkrabbamein', n: 'Ristilkrabbamein', flokkur: 'krabbi', lina: 'Sepi sem breytist í krabbamein', litur: '#d86a9a', leit: 'colon cancer colorectal separ ristilspeglun endaþarmur blóð í hægðum apc kras',
  hvar: {
    h: 'Í ristli og endaþarmi', x: 'Æxlið vex hægt og getur verið einkennalaust lengi. Einkennin fara eftir staðnum. Smelltu á stað.', b: '482; Ro 598, 599',
    stadir: [
      { id: 'haegri', n: 'Hægri hluti ristils', p: [-1.05, 0.7, 0.6], hl: -90, lif: ['ristill'], d: 8, m: 'Blæðir í leyni', med: { h: 'Þreyta og blóðleysi', x: 'Hér er ristillinn víður, svo æxlið stíflar hann sjaldan.', b: 'Ro 598' } },
      { id: 'vinstri', n: 'Vinstri hluti ristils', p: [1.05, 0.5, 0.5], hl: 90, lif: ['ristill'], d: 8, m: 'Þrengir að', med: { h: 'Breyttar hægðir', x: 'Hér vex æxlið oft í hring og þrengir ristilinn.', b: 'Ro 598' } },
      { id: 'lifur', n: 'Lifur', p: [-0.95, 2.75, 0.6], hl: -90, lif: ['lifur'], d: 8, m: 'Meinvörp', med: { h: 'Fyrsta stopp', x: 'Blóð frá ristlinum fer beint til lifrar. Þar eru meinvörp algengust.', b: 'Ro 599' } },
    ],
  },
  bilun: {
    sena: 'Separ', horn: HORN, lykill: LYKILL,
    heil: { h: 'Slímhúðin endurnýjast', x: 'APC-próteinið heldur aftur af frumuskiptingu.', b: 'Ro 597' },
    sjuk: { h: 'Vöxturinn stöðvast ekki', x: 'Æxlið fer í gegnum vegginn, þrengir ristilinn og blæðir.', b: 'Ro 597, 598' },
  },
  framvinda: {
    sena: 'Separ', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Slétt slímhúð', x: 'Gamlar frumur losna og nýjar taka við.', b: 'Ro 597' },
      { n: 'APC', h: 'Bremsan bilar', x: 'Þegar bæði eintök APC-gensins eru óvirk safnast β-katenín fyrir. Það kveikir á frumuskiptingu.', b: 'Ro 597' },
      { n: 'Lítill sepi', h: 'Góðkynja æxli', x: 'Krabbamein er mjög sjaldgæft í sepa sem er minni en 1 cm.', b: 'Ro 595' },
      { n: 'Stór sepi', h: 'Fleiri gen bila', x: 'KRAS er stökkbreytt í um helmingi stærri sepa. TP53 bilar yfirleitt seint.', b: 'Ro 597, 598' },
      { n: 'Krabbamein', h: 'Í gegnum vegginn', x: 'Horfurnar ráðast mest af dýptinni og því hvort meinið er komið í eitla.', b: 'Ro 599, 600' },
    ],
    smatt: 'Flestir separ verða aldrei að krabbameini. Þessi leið á við um 80% ristilkrabbameina sem eru ekki arfgeng. Hin leiðin byrjar í genum sem gera við DNA.',
  },
  einkenni: [
    { id: 'blod', n: 'Blóð í hægðum', p: [0.1, -0.6, -0.4], x: 'Sést ekki alltaf með berum augum.', kedja: ['Yfirborð æxlisins blæðir.', 'Æxlið vex inn í holið.', 'Frumuskiptingin er stjórnlaus.'], b: '482; Ro 598' },
    { id: 'threyta', n: 'Þreyta', p: [0.4, 7.2, 0.4], x: 'Járnskortur hjá eldra fólki getur verið fyrsta merkið.', kedja: ['Rauðkornin eru fá.', 'Járnið tapast hægt og rólega.', 'Æxlið blæðir í leyni.'], b: 'Ro 598' },
    { id: 'haegdir', n: 'Breyttar hægðir', p: [1.05, 0.5, 0.5], x: 'Hægðatregða, niðurgangur eða krampar.', kedja: ['Innihaldið kemst illa fram hjá.', 'Ristillinn er þröngur.', 'Æxlið vex í hring.'], b: '482; Ro 598' },
  ],
  maeling: {
    h: 'Stærð sepans skiptir máli', x: 'Dragðu sleðann. Líkur á krabbameini í sepa aukast með stærðinni.', b: 'Ro 595', r: ['ahlawat11'], heiti: 'Þvermál sepa', eining: 'mm', min: 0, max: 50, skref: 1, byrjun: 6,
    bil: [
      { til: 1, n: 'Enginn sepi', litur: '#5fd6a0', x: 'Slímhúðin er slétt.', s: 0 },
      { til: 10, n: 'Lítill sepi', litur: '#ffd24a', x: 'Krabbamein er mjög sjaldgæft í svona litlum sepa.', s: 0.5 },
      { til: 40, n: 'Stærri sepi', litur: '#ff9a4a', x: 'Líkurnar aukast eftir því sem sepinn stækkar.', s: 0.75 },
      { til: 50, n: 'Mjög stór sepi', litur: '#ff5a6a', x: 'Í eldri rannsóknum fannst krabbamein í nærri 40% sepa yfir 4 cm. Þar voru líka separ sem þurfti skurðaðgerð til að fjarlægja. Í 183 sepum, 2 cm eða stærri, sem teknir voru í ristilspeglun var hlutfallið 10%.', s: 0.75 },
    ],
  },
  kedja: ['APC-genið bilar', 'Sepi vex', 'Sepinn verður illkynja', 'Meinið fer í gegnum vegginn og dreifist'],
  lyf: [],
  inngrip: [
    { id: 'speglun', n: 'Sepi fjarlægður', hlekkur: 1, an: 3, med: 5, h: 'Keðjan rofin snemma', x: 'Flest ristilkrabbamein byrja í sepa. Hann sést í ristilspeglun og þegar hann er fjarlægður getur hann ekki orðið að krabbameini.', b: '482; Ro 598' },
    { id: 'adgerd', n: 'Skurðaðgerð', hlekkur: 2, an: 4, med: 0, h: 'Hluti ristilsins tekinn', x: 'Búturinn með æxlinu er fjarlægður. Horfurnar eru mun betri ef meinið er ekki komið í gegnum vegginn eða í eitla.', b: 'Ro 599, 600' },
  ],
  spurn: [
    { q: 'Hvað gerir APC-próteinið venjulega?', o: ['Lætur brjóta niður β-katenín', 'Kveikir á frumuskiptingu', 'Býr til slím', 'Flytur járn'], x: 'Án þess kveikir β-katenín á vaxtargenum.', b: 'Ro 597' },
    { q: 'Hvert dreifist ristilkrabbamein oftast?', o: ['Til lifrar', 'Til heila', 'Til húðar', 'Til nýrna'], x: 'Portæðin flytur blóð frá ristlinum þangað.', b: 'Ro 599' },
    { q: 'Hvers vegna veldur æxli hægra megin oft blóðleysi?', o: ['Það blæðir hægt án þess að stífla', 'Það eyðir járni úr mergnum', 'Það stíflar ristilinn strax', 'Það brýtur niður rauðkorn'], x: 'Þess vegna er leitað að orsök járnskorts hjá eldra fólki.', b: 'Ro 598' },
    { q: 'Hvers vegna eru separ fjarlægðir?', o: ['Þeir geta orðið að krabbameini', 'Þeir eru allir illkynja', 'Þeir smita aðra', 'Þeir valda alltaf verkjum'], x: 'Flestir verða þó aldrei illkynja.', b: '482; Ro 595, 598' },
  ],
  visb: ['Manneskja á sjötugsaldri er óvenju þreytt.', 'Hún er með járnskort sem enginn skilur.', 'Hægðirnar hafa breyst og í þeim leynist blóð.', 'Stór sepi sést í ristilspeglun.'],
}
