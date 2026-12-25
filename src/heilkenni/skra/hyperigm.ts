import type { Heilkenni } from '../gerd'

export const hyperigm: Heilkenni = {
  id: 'hyperigm', n: 'Hyper-IgM syndrome', lina: 'Mótefnin festast á fyrsta stigi', litur: '#c07ac8', leit: 'hyper igm syndrome cd40l cd40 ligand cd154 ónæmisgalli mótefni class switching x-tengt pneumocystis cryptosporidium',
  skref: [
    {
      t: 'Handabandið', h: 'B-fruman bíður eftir skipun', x: 'B-fruma býr fyrst til IgM. Til að skipta yfir í önnur mótefni þarf hún snertingu frá T-hjálparfrumu.', b: 'Ja 418; Ro 141', vissa: 'stadfest', sena: 'Handabandid',
      lykill: [['#f0c850', 'CD40L'], ['#70c0a0', 'CD40'], ['#c07ac8', 'IgM'], ['#70b8d8', 'IgG']],
      kostir: [
        { n: 'Venjulega', x: 'CD40L á T-frumunni sest á CD40 á B-frumunni. Þá skiptir hún yfir í IgG, IgA eða IgE.', b: 'Ja 418' },
        { n: 'Án CD40L', x: 'B-fruman er heil en fær ekki boðin. Hún heldur áfram að búa til IgM.', b: 'Ja 543; Ro 141' },
      ],
      smatt: 'Gallinn er oftast í T-frumunni, þótt hann sjáist í mótefnunum.',
    },
    {
      t: 'Mótefnin', h: 'Of lítið af þremur flokkum', x: 'IgG er venjulega langmest í blóði. Það merkir bakteríur svo átfrumur gleypi þær.', b: '416; Ro 141', vissa: 'stadfest', sena: 'Flokkarnir',
      kostir: [
        { n: 'Venjulega', x: 'IgG er um 80% af mótefnum í blóði, IgA 10 til 15% og IgM 5 til 10%.', b: '416' },
        { n: 'Í heilkenninu', x: 'Lítið er af IgG, IgA og IgE. IgM er óbreytt eða meira en venjulega.', b: 'Ro 141; Ja 543' },
      ],
      smatt: 'Seinni myndin er til skýringar en ekki mæld gildi. IgE er svo lítið í blóði að það sæist ekki á henni.',
    },
    {
      t: 'Átfruman', h: 'Sýklar lifa af innan í frumum', x: 'Átfrumur hafa líka CD40. T-frumur nota sömu snertingu til að skipa þeim að eyða því sem þær hafa gleypt.', b: 'Ro 141; Ja 543', vissa: 'stadfest', sena: 'Atfruman',
      lykill: [['#f0c850', 'CD40L'], ['#70c0a0', 'CD40'], ['#a8b850', 'Sýklar']],
      kostir: [
        { n: 'Venjulega', x: 'Átfruman virkjast og brýtur sýklana niður.', b: 'Ro 141' },
        { n: 'Án CD40L', x: 'Skipunin kemur ekki. Sveppurinn Pneumocystis jirovecii getur þá valdið alvarlegri lungnabólgu.', b: 'Ro 141; Ja 543' },
      ],
      smatt: 'Þess vegna er þetta meira en skortur á mótefnum: bæði mótefnin og frumubundnu varnirnar bregðast.',
    },
    {
      t: 'Einkennin', h: 'Sýkingar snemma á ævinni', x: 'Tölurnar eru úr hópi 176 drengja og karla með X-tengdu gerðina. Smelltu á staðina.', r: ['him_176'], vissa: 'stadfest',
      stadir: [
        { id: 'lungu', n: 'Lungu', p: [-0.55, 4.1, 0.7], hl: -90, lif: ['lungu'], d: 7, m: 'Lungnabólga', med: { h: 'Lungu', x: 'Lungnabólga af völdum Pneumocystis jirovecii var fyrsta merkið hjá 43 af hverjum 100.', r: ['him_176'] } },
        { id: 'lifur', n: 'Lifur', p: [-0.35, 2.7, 0.65], hl: -90, lif: ['lifur'], d: 7, m: 'Bólga í gallgöngum', med: { h: 'Lifur og gallgöng', x: 'Um 20 af hverjum 100 fengu einkenni frá lifur. Cryptosporidium fannst hjá fjórðungi þeirra.', r: ['him_176'] } },
        { id: 'mergur', n: 'Beinmergur', p: [0.55, 0.6, 0.4], hl: 90, lif: ['beinmergur'], d: 7, m: 'Fáir daufkyrningar', med: { h: 'Beinmergur', x: 'Hjá meira en helmingi fækkaði daufkyrningum, sem eru fyrsta vörnin gegn bakteríum.', r: ['him_176'] } },
        { id: 'munnur', n: 'Munnur', p: [-0.2, 6.35, 0.65], hl: 90, sv: 'blettur', d: 7, m: 'Sár', med: { h: 'Munnur', x: 'Sár í munni geta fylgt því að daufkyrningar eru fáir.', r: ['him_kina'] } },
      ],
    },
    {
      t: 'Erfðirnar', h: 'Oftast á X-litningi', x: 'Genið fyrir CD40L er á X-litningi. Um 70% allra með heilkennið hafa þá gerð.', b: 'Ro 141', vissa: 'stadfest', sena: 'Erfdir',
      lykill: [['#f0a040', 'Breytt gen'], ['#c87aa8', 'X-litningur'], ['#6aa8d8', 'Y-litningur']],
      kostir: [
        { n: 'Synir', x: 'Þeir hafa einn X-litning og því ekkert varaeintak.', b: 'Ro 141; Ja 543' },
        { n: 'Dætur', x: 'Þær geta orðið arfberar en eru oftast einkennalausar.', r: ['him_vaegt'] },
      ],
      smatt: 'Hinar gerðirnar eru til dæmis gallar í CD40 eða í ensíminu sem klippir mótefnagenin. Þær erfast víkjandi og koma jafnt fram hjá öllum kynjum.',
    },
    {
      t: 'Meðferðin', h: 'Verja fyrst, laga svo', x: 'Meðferðin bætir upp það sem vantar eða skiptir um frumurnar sem gallinn er í.', r: ['him_176'], vissa: 'stadfest', sena: 'Medferdin',
      kostir: [
        { n: 'Stuðningur', x: 'IgG úr blóðgjöfum og fyrirbyggjandi sýklalyf verja gegn sýkingum.', r: ['him_176'], vissa: 'stadfest' },
        { n: 'Frumur úr gjafa', x: 'Nýjar stofnfrumur mynda T-frumur með CD40L. Betur gengur ef það er gert áður en líffæri skemmast.', r: ['him_130'], vissa: 'stadfest' },
        { n: 'Genaviðgerð', x: 'Eigin frumur eru lagaðar og þeim skilað. Þetta hefur gengið vel í músum og í frumum úr fólki.', r: ['him_gen'], vissa: 'ovist' },
      ],
    },
    {
      t: 'Horfur', h: 'Lík lifun, betri líðan', x: 'Upplýst fólk sýnir þau sem voru á lífi þegar 176 manna hópurinn var skoðaður.', r: ['him_176'], vissa: 'liklegt', sena: 'Lifun', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      kostir: [
        { n: 'Með stofnfrumuskiptum', x: '85 af hverjum 100, eða 57 af 67.', r: ['him_176'] },
        { n: 'Án þeirra', x: '80 af hverjum 100, eða 87 af 109.', r: ['him_176'] },
      ],
      smatt: 'Munurinn á lifun gat verið tilviljun. Þeim sem fengu nýjar stofnfrumur leið þó betur. Hóparnir voru ekki valdir af handahófi.',
    },
    {
      t: 'Fjöldinn', h: 'Afar sjaldgæft', x: 'Talið er að X-tengda gerðin finnist hjá um 1 af hverri milljón.', r: ['him_vaegt'], vissa: 'liklegt', sena: 'Fjoldinn',
      smatt: 'Hver punktur á myndinni stendur fyrir þúsund manns.',
    },
  ],
  breytt: [
    { n: 'Nafnið', adur: '„Hyper“ gefur til kynna að IgM sé alltaf mikið.', nu: 'Oft er það innan venjulegra marka. Það sem sker sig úr er hve lítið er af hinum flokkunum.', vissa: 'stadfest', b: 'Ro 141', r: ['him_176'] },
    { n: 'Galli í B-frumum', adur: 'Mótefnin vantar, svo gallinn virtist vera í B-frumunum.', nu: 'Í algengustu gerðinni eru B-frumurnar heilar. Það er T-fruman sem getur ekki gefið skipunina.', vissa: 'stadfest', b: 'Ja 543; Ro 141' },
  ],
  spurn: [
    { q: 'Hvað vantar oftast í heilkenninu?', o: ['CD40L á T-frumum', 'IgM', 'Rauð blóðkorn', 'Insúlín'], x: 'Án þess fær B-fruman ekki skipun um að skipta um flokk.', b: 'Ro 141; Ja 543' },
    { q: 'Hvaða mótefni getur B-fruman samt búið til?', o: ['IgM', 'IgG', 'IgA', 'IgE'], x: 'IgM er fyrsti flokkurinn og þarf ekki skiptin.', b: 'Ro 141' },
    { q: 'Hvers vegna lifa sumir sýklar inni í átfrumum?', o: ['Átfruman fær ekki virkjun í gegnum CD40', 'Átfrumurnar eru of litlar', 'Sýklarnir borða IgM', 'Átfrumurnar hafa engan kjarna'], x: 'T-frumur nota CD40L líka til að virkja átfrumur.', b: 'Ro 141' },
    { q: 'Hvaða mótefni er venjulega mest af í blóði?', o: ['IgG', 'IgM', 'IgE', 'IgD'], x: 'Það er um 80% allra mótefna í blóði.', b: '416' },
    { q: 'Á hvaða litningi er genið fyrir CD40L?', o: ['X-litningi', 'Y-litningi', 'Litningi 21', 'Litningi 5'], x: 'Þess vegna eru flestir með heilkennið drengir.', b: 'Ro 141' },
    { q: 'Hvaða sveppur veldur oft fyrstu alvarlegu sýkingunni?', o: ['Pneumocystis jirovecii', 'Candida í nöglum', 'Penicillium', 'Gersveppur í brauði'], x: 'Hann veldur lungnabólgu.', b: 'Ro 141', r: ['him_176'] },
  ],
}
