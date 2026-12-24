import { HJ, hjarta, munnur, SMA, THVAG } from '../gogn'
import type { NyttLyf } from '../skra'

export const empagliflozin: NyttLyf = {
  id: 'empagliflozin', n: 'Empagliflózín', efni: 'Empagliflózín (Jardiance)', flokkur: 'hormon', lina: 'Sykursýki 2, hjarta og nýru', litur: '#8fe0b0',
  ferd: [
    munnur('Taflan er gleypt', 'Vélindað ýtir töflunni niður í maga með bylgjusamdrætti.'),
    { id: 'tharmar', n: 'Smáþarmar', h: 'Fljótt í blóðið', x: 'Mest er af lyfinu í blóðinu eftir einn og hálfan til tvo tíma.', r: ['kanada13'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    hjarta(' Magnið í blóði helmingast á um 13 til 18 tímum.'),
    { id: 'nyru', n: 'Nýru', h: 'Hér er skotmarkið', x: 'Ferjan sem lyfið stíflar er í fyrsta hluta nýrnapíplunnar. Lyfið verkar því á sykurinn eftir að hann er síaður úr blóðinu.', b: '512', r: ['niu22'], vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', h: '', x: '', g: 'ferd' },
    { t: 'Sykurferjan', g: 'mark', h: 'Lyfið situr í sæti sykursins', x: 'Annar endi lyfsins líkist glúkósa og sest í sætið hans. Hinn endinn fyllir innganginn. Ferjan festist opin út og flytur ekkert.', r: ['niu22'], an: ['Natríum dregur sykur með sér', 'Ferjan SGLT2 sækir glúkósa úr þvagvökvanum. Natríum rennur inn í frumuna og sykurinn fylgir með.', '512', ['niu22']], lykill: [['#ffa06a', 'Natríum'], ['#ffc83d', 'Glúkósi'], ['#ffd24a', 'Empagliflózín']], smatt: 'Raunveruleg bygging SGLT2 úr mönnum með empagliflózíni, skorin í tvennt.' },
    { t: 'Nýrungurinn', g: 'vefur', sena: 'sykurlykkjan', ked: 'sykurlykkjan', h: 'Hluti sykursins fer út með þvagi', x: 'Fólk með sykursýki missti um 80 grömm af sykri á dag í rannsókn. Sykurinn heldur vatni hjá sér og þvagið verður meira.', b: '513', r: ['kanada13'], an: ['Ekkert fer til spillis', 'Glúkósi síast úr blóðinu í æðahnoðranum. Fyrsti hluti píplunnar sækir hann allan aftur. Ef blóðsykur er mjög hár hafa ferjurnar ekki undan.', '512, 513'], lykill: [['#ffc83d', 'Glúkósi'], ['#ffa06a', 'Natríum'], ['#ffd23d', 'Þvag']], smatt: 'Einn nýrungur. Önnur ferja neðar í píplunni nær hluta af sykrinum.' },
    { t: 'Æðahnoðrinn', g: 'vefur', sena: 'hnodrinn', ked: 'hnodrinn', h: 'Nýrað lækkar þrýstinginn sjálft', x: 'Nú berst meira salt að þéttidílnum (macula densa). Hann sendir boð til slagæðlingsins, sem þrengist. Þrýstingurinn í hnoðranum lækkar og hann endist lengur.', b: '511', r: ['sglttgf', 'cherney14'], an: ['Of mikið álag á síuna', 'Í sykursýki sækir píplan óvenju mikið salt og sykur strax í byrjun. Þéttidíllinn fær þá lítið salt og heldur slagæðlingnum víðum. Hár þrýstingur slítur síunni.', '511', ['sglttgf']], lykill: [['#ffa06a', 'Natríum'], ['#6fc8ff', 'Síuvökvi'], ['#8ff0c0', 'Boð'], ['#e8b46a', 'Þéttidíll']], smatt: 'Þetta er talin helsta skýringin en fleira kemur líklega til. Hlutföll eru einfölduð.' },
    { t: 'Áhrifin', h: '', x: '', g: 'ahrif' },
  ],
  kedjur: {
    sykurlykkjan: [['Glúkósi síast úr blóðinu.', 'Ferjur sækja hann allan aftur.', 'Enginn sykur er í þvaginu.'], ['Glúkósi síast úr blóðinu.', 'Ferjan er stífluð.', 'Hluti sykursins verður eftir.', 'Sykur og vatn fara út með þvagi.', 'Blóðsykur lækkar.']],
    hnodrinn: [['Lítið salt nær að þéttidílnum.', 'Slagæðlingurinn er víður.', 'Mikið blóð þrýstist inn.', 'Hnoðrinn slitnar með tímanum.'], ['Meira salt nær að þéttidílnum.', 'Hann sendir boð.', 'Slagæðlingurinn þrengist.', 'Þrýstingurinn lækkar.']],
  },
  mark: { skra: 'empagliflozin', teg: 'samferja', skali: 0.95, y: -0.1, himna: 2.1, farmur: ['#ffa06a', '#ffc83d'], litir: ['#8a8fd8', '#434a92', '#cdd0f6'], n: ['Sykurferjan SGLT2', [-1.3, 1.2, 0.6], -60], inn: ['#ffc83d', 'Þvagvökvi með sykri'], lyf: ['Empagliflózín', 40], uti: 'Í nýrnapíplu', inni: 'Inni í frumu' },
  ahrif: [
    { id: 'blod', n: 'Blóðsykur', p: [0.25, 3.8, 0.7], hl: 90, lif: ['hjarta'], d: 9, m: 'Blóðsykur lækkar', an: { h: 'Of mikill sykur í blóði', x: 'Í sykursýki 2 svara frumurnar insúlíni illa. Sykurinn hleðst þá upp og skemmir æðar með tímanum.', b: '321' }, med: { h: 'Lækkar án insúlíns', x: 'Sykurinn fer út um nýrun, óháð insúlíni. Fastandi blóðsykur lækkaði um rúmlega 2 mmól á lítra á fjórum vikum en tæplega 1 á lyfleysu.', r: ['kanada13'] } },
    { id: 'hjarta', n: 'Hjarta', p: HJ, hl: -100, lif: ['hjarta'], m: 'Færri innlagnir', an: { h: 'Hjartabilun', x: 'Hjarta sem hefur ekki undan skilur eftir vökva í lungum og fótum.', b: '363' }, med: { h: '19 í stað 25 af hverjum 100', x: 'Svo margir með hjartabilun létust úr hjartasjúkdómi eða lögðust inn vegna hennar á 16 mánuðum. Þetta átti líka við um fólk án sykursýki.', r: ['emperor'] } },
    { id: 'nyru', n: 'Nýru', p: [-0.75, 1.8, 0], hl: -90, lif: ['nyru'], m: 'Endast lengur', an: { h: 'Langvinnur nýrnasjúkdómur', x: 'Háþrýstingur og sykursýki slíta nýrungunum. Þeir endurnýjast ekki.', b: '321' }, med: { h: '13 í stað 17 af hverjum 100', x: 'Svo margir með nýrnasjúkdóm versnuðu að ráði eða létust úr hjartasjúkdómi á tveimur árum.', r: ['empakidney'] } },
  ],
  spurn: [
    { q: 'Hvað gerir empagliflózín?', o: ['Stíflar ferju sem sækir glúkósa úr þvagvökva', 'Eykur insúlín úr brisi', 'Hindrar niðurbrot sterkju', 'Lokar glúkósa inni í lifur'], x: 'Ferjan heitir SGLT2 og er í bugapíplu nær.', r: ['niu22'] },
    { q: 'Hvar í nýrungnum er glúkósi sóttur aftur hjá heilbrigðum?', o: ['Í bugapíplu nær', 'Í safnpíplu', 'Í æðahnoðra', 'Í þvagblöðru'], x: 'Þar er allur síaður glúkósi tekinn upp.', b: '512' },
    { q: 'Hvað er glúkósumiga?', o: ['Glúkósi í þvagi', 'Prótein í þvagi', 'Blóð í þvagi', 'Of lítið þvag'], x: 'Algengasta orsökin er sykursýki. Með þessu lyfi er hún hluti af verkuninni.', b: '513' },
    { q: 'Hvers vegna lækkar þrýstingur í æðahnoðranum?', o: ['Aðfærsluslagæðlingurinn þrengist', 'Hjartað hættir að slá', 'Safnpíplan lokast', 'Blóðið storknar'], x: 'Þéttidíllinn fær meira salt og sendir boð.', r: ['sglttgf', 'cherney14'] },
  ],
}
