import { hjarta, munnur, SMA, THVAG } from '../gogn'
import { HOFUD, ENNI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'

export const zolpidem: Lyfjagogn = {
  id: 'zolpidem', n: 'Zolpidem', efni: 'Zolpidem', serheiti: ['Stilnoct', 'Ambien'], flokkur: 'heili', lina: 'Svefnlyf', litur: '#ffd24a',
  systur: [['Zópíklón', 'Eszópíklón'], 'RD 571, 577'],
  ferd: [
    munnur('Taflan er gleypt', 'Vélindað ýtir töflunni niður í maga með bylgjusamdrætti.'),
    { id: 'tharmar', n: 'Þarmar', h: 'Fljótt inn í blóðið', x: 'Hjá flestum er mest af lyfinu í blóðinu innan við klukkustund eftir töku.', r: ['zolkyn'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Um 70% komast í gegn', x: 'Ensím í lifur gera lyfið óvirkt. CYP3A4 sér um rúman helming af því.', r: ['zolpk', 'zolkyn'], vegur: 'lifur', fra: 'virkt', til: 'ovirkt', hlut: 0.3, lif: ['lifur'] },
    hjarta(' Mestur hluti lyfsins er bundinn próteinum í blóðinu.', ['zolauka']),
    { id: 'heili', n: 'Heili', h: 'Gegnum blóð-heila-þröskuldinn', x: 'Háræðar heilans eru þéttar en fituleysanleg efni komast yfir. Þar sest lyfið á viðtaka fyrir boðefnið GABA.', b: '234, 245', r: ['zolbygg'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'nyru', n: 'Út aftur', h: 'Að mestu farið að morgni', x: 'Magnið í blóði helmingast á um 3 tímum. Niðurbrotsefnin eru óvirk.', r: ['zolkyn', 'zolpk'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Göngin opnast oftar', x: 'Zolpidem sest á milli tveggja eininga í viðtakanum, á öðrum stað en GABA. Það opnar ekki göngin sjálft. Það styrkir áhrif GABA og meira klóríð kemst inn.', b: '234', r: ['zolbygg'], an: ['GABA opnar klóríðgöng', 'GABA er helsta boðefnið sem róar taugafrumur. Þegar það sest á viðtakann opnast göng í miðjunni og klóríð streymir inn.', '234', ['zolbygg']], lykill: [['#6fe08a', 'Klóríð'], ['#ff8ad0', 'GABA'], ['#ffd24a', 'Zolpidem']], smatt: 'Raunveruleg bygging GABA-A-viðtaka úr mönnum með zolpidemi, skorin í tvennt. Sætin fyrir GABA eru aftar og sjást ekki í skurðinum.' },
    { t: 'Fruman', g: 'vefur', sena: 'Rofrumur', horn: { fra: [0.8, 0.8, 12.8], a: [0.4, 0.05, 0] }, ked: 'rofrumur', h: 'Fruman sendir færri boð', x: 'Klóríð er neikvætt hlaðið. Þegar meira af því kemst inn þarf sterkari hvatningu til að fruman sendi boð. Þegar margar frumur róast sígur svefninn á.', b: '234', r: ['zolbygg'], an: ['Hvatning og hömlun takast á', 'Taugafruma fær stöðugt boð frá öðrum frumum. Sum hvetja hana og önnur letja. GABA letur.', '234'], lykill: [['#fff0a8', 'Hvatning'], ['#6fe08a', 'Klóríð'], ['#ffd24a', 'Taugaboð'], ['#ffe15a', 'Zolpidem']], smatt: 'Einfölduð mynd. Viðtakarnir eru teiknaðir miklu stærri en þeir eru.' },
    { t: 'Nóttin', g: 'vefur', sena: 'Nottin', horn: { fra: [0.9, 1.1, 12.4], a: [0.4, 0, 0] }, ked: 'nottin', rofi: ['Karlar', 'Konur'], h: 'Meira situr eftir hjá konum', x: 'Sami skammtur gaf konum um þriðjungi meira lyf í blóði yfir nóttina. Að morgni var enn meira eftir hjá þeim að meðaltali. Þá getur fólk verið syfjað og með hægari viðbrögð.', r: ['zolkyn'], an: ['Fellur hratt yfir nóttina', 'Mest er af lyfinu fyrsta klukkutímann. Átta tímum eftir töku var rúmlega tíundi hluti eftir hjá körlum.', undefined, ['zolkyn']], lykill: [['#7fb8ff', 'Karlar'], ['#ff9ac0', 'Konur']], smatt: 'Teiknað eftir meðaltölum hjá 15 körlum og 15 konum sem fengu eina 10 mg töflu. Munur milli einstaklinga var mikill.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    rofrumur: [['Boð frá öðrum frumum hvetja frumuna.', 'GABA hleypir inn svolitlu klóríði.', 'Hvatningin hefur yfirhöndina.', 'Fruman sendir boð áfram.'], ['Zolpidem situr á viðtökunum.', 'Hvert GABA-boð hleypir inn meira klóríði.', 'Fruman verður neikvæðari að innan.', 'Sama hvatning dugar sjaldnar.']],
    nottin: [['Taflan er tekin klukkan 23.', 'Mest er í blóði fyrir miðnætti.', 'Klukkan 7 er lítið eftir.'], ['Taflan er tekin klukkan 23.', 'Toppurinn er aðeins hærri.', 'Klukkan 7 er meira eftir en hjá körlum.']],
  },
  mark: { skra: 'zolpidem', teg: 'klorid', skali: 0.86, y: -1.15, himna: 1.35, litir: ['#7fa6d8', '#34517f', '#b4c8e6'], n: ['GABA-A-viðtaki', [1.5, 1.7, 0.3], 60], inn: ['#6fe08a', 'Klóríð'], ut: ['#ff8ad0', 'GABA'], lyf: ['Zolpidem', -100], uti: 'Utan frumu', inni: 'Inni í taugafrumu' },
  ahrif: [
    { id: 'svefn', n: 'Svefn', p: [0.1, 7.8, 0.4], hl: 90, lif: ['heili'], m: 'Svefninn kemur fyrr', an: { h: 'Vakan er virkt ástand', x: 'Heilinn heldur sér vakandi með stöðugum boðum. Þegar þau dvína tekur svefninn við. GABA hjálpar til við það.', b: '234', r: ['zolbygg'] }, med: { h: 'Um 20 mínútum fyrr en á lyfleysu', x: 'Í 13 rannsóknum á zolpidemi og skyldum lyfjum styttist tíminn þar til fólk sofnaði um 22 mínútur umfram lyfleysu. Lyfleysan hjálpaði líka.', r: ['zfda'] } },
    { id: 'minni', n: 'Minni', p: [-0.27, 6.8, 0.45], hl: -90, lif: ['dreki'], m: 'Minnisgloppur', an: { h: 'Drekinn geymir nýjar minningar', x: 'Drekinn er hluti af randkerfinu og tekur þátt í að festa minningar.', b: '253' }, med: { h: 'Það sem gerist eftir töku getur gleymst', x: 'Sumir muna ekki eftir því sem þeir gerðu eftir að lyfið fór að virka.', r: ['zolauka', 'zolkedj'] } },
    { id: 'jafnvaegi', n: 'Jafnvægi', p: [0.05, 6.6, -0.1], hl: 90, lif: ['litliheili'], m: 'Óstöðugleiki', an: { h: 'Litli heilinn samhæfir hreyfingar', x: 'Hann ber saman það sem við ætlum að gera og það sem gerist, og leiðréttir. Hann sér líka um jafnvægið.', b: '259' }, med: { h: 'Svimi og reikult göngulag', x: 'GABA-viðtakar eru um allan heilann og lyfið nær líka til þeirra sem stýra hreyfingum. Það skiptir máli ef farið er fram úr um nóttina.', r: ['zolbygg', 'sunrise'] } },
    { id: 'morgunn', n: 'Morguninn eftir', p: [-0.2, 7.6, 0.6], hl: -90, lif: ['heili'], m: 'Hægari viðbrögð', an: { h: 'Úthvíldur eftir svefn', x: 'Þegar svefninn er nægur er athyglin skörp að morgni.', r: ['zolakst'] }, med: { h: 'Akstur versnaði', x: 'Fólk á aldrinum 55 til 65 ára ók í hermi morguninn eftir 10 mg. Það rásaði meira og fór oftar út af en eftir lyfleysu.', r: ['zolakst'] } },
  ],
  auka: [
    { id: 'hofud', n: 'Höfuðverkur', p: HOFUD, ley: 6, lyf: 5, hopur: '472 manns, 55 ára og eldri, með langvarandi svefnleysi. Forðatafla eða lyfleysa í einn mánuð.', rh: ['sunrise'], h: 'Jafn algengur á lyfleysu', x: 'Munurinn á hópunum er innan skekkjumarka. Höfuðverkur er algengur hjá fólki almennt.', r: ['sunrise'] },
    { id: 'svimi', n: 'Svimi', p: HOFUD, ley: 2, lyf: 3, hopur: '472 manns, 55 ára og eldri, með langvarandi svefnleysi. Forðatafla eða lyfleysa í einn mánuð.', rh: ['sunrise'], h: 'Lyfið róar líka jafnvægiskerfin', x: 'GABA-viðtakar eru um allan heilann. Þegar frumur sem stýra jafnvægi róast verður fólk óstöðugt.', b: '259', r: ['zolbygg', 'sunrise'] },
    { id: 'syfja', n: 'Syfja daginn eftir', p: ENNI, h: 'Leifar af lyfinu að morgni', x: 'Fólk er misfljótt að brjóta lyfið niður. Akstur í hermi var verri morguninn eftir 10 mg en eftir lyfleysu.', r: ['zolakst', 'zolkyn'] },
    { id: 'minni', n: 'Minnisgloppur', p: HOFUD, h: 'Eyður í minninu', x: 'Sumir muna ekki eftir því sem gerðist eftir að lyfið fór að virka. Hættan vex með skammtinum.', r: ['zolauka'] },
    { id: 'ganga', n: 'Athafnir í svefni', p: [0, 3.8, 0.9], alv: true, lyf: 5, tala: 'Um 5 af 100 í þremur rannsóknum', hopur: '1.454 manns sem tóku zolpidem. Enginn lyfleysuhópur, svo talan er óviss.', rh: ['zolkedj'], h: 'Líkaminn vakir en hugurinn ekki', x: 'Fólk hefur gengið, borðað eða ekið sofandi og ekki munað eftir því. Ganga og át í svefni eru algengust.', r: ['zolkedj'] },
    { id: 'ofskyn', n: 'Ofskynjanir', p: HOFUD, alv: true, tala: 'Tíðni ekki nefnd í heimildinni', h: 'Sjaldgæft en þekkt', x: 'Fólk sér eða heyrir það sem er ekki til staðar. Hættan er meiri þegar mikið er af lyfinu í blóðinu.', r: ['zolauka'] },
  ],
  spurn: [
    { q: 'Hvað gerist þegar GABA sest á GABA-A-viðtaka?', o: ['Klóríðgöng opnast og fruman róast', 'Natríumgöng opnast og fruman sendir boð', 'Kalsíum losnar úr frymisneti', 'Viðtakinn fer inn í kjarnann'], x: 'Klóríð er neikvætt og gerir frumuna ólíklegri til að senda boð.', b: '234', r: ['zolbygg'] },
    { q: 'Hvernig verkar zolpidem?', o: ['Það styrkir áhrif GABA á viðtakann', 'Það sest í sæti GABA og lokar því', 'Það býr til meira GABA', 'Það lokar klóríðgöngunum'], x: 'Lyfið situr á öðrum stað en GABA og þarf GABA til að virka.', b: '234', r: ['zolbygg'] },
    { q: 'Hve lengi er magnið af zolpidemi í blóði að helmingast?', o: ['Um 3 klukkustundir', 'Um 3 mínútur', 'Um 3 daga', 'Um 3 vikur'], x: 'Þess vegna er mest af lyfinu farið að morgni.', r: ['zolkyn'] },
  ],
}
