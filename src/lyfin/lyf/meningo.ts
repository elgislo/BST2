import type { Lyfjagogn } from '../gerd'

const LYF = '#d0b8f0'

export const meningo: Lyfjagogn = {
  id: 'meningo', n: 'Meningókokkabóluefni', efni: 'Sykur úr hylki meningókokka á próteini (gerð C) eða prótein úr bakteríunni (gerð B)', serheiti: ['NeisVac-C', 'Bexsero'], flokkur: 'syking', lina: 'Meningókokkasýkingar', litur: LYF,
  ferd: [
    { id: 'laeri', n: 'Sprautan', h: 'Tvær leiðir eftir gerð', x: 'Gegn gerð C er sykur úr hylki bakteríunnar tengdur próteini, eins og í pneumókokkabóluefni. Sykurinn í hylki gerðar B er eins og sykur á frumum manna, svo líkaminn svarar honum illa. Bóluefni gegn gerð B nota því prótein úr bakteríunni í staðinn.', b: 'Ja 738', vegur: 'laeri', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Ónæmiskerfið', h: 'Mótefni sem kveikja á magnakerfinu', x: 'B-frumur læra að búa til mótefni gegn bakteríunni. Mótefnin kveikja á magnakerfinu, sem gatar þunnan vegg meningókokka og drepur þá.', b: 'Ro 142', r: ['menbygg'], vegur: 'frumur', merki: 'Ónæmisfrumur', fra: 'virkt', til: 'virkt', lif: ['milta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Mótefnið', g: 'mark', h: 'Mótefnið tekur felubúninginn', x: 'Bakterían notar próteinið fHbp til að grípa factor H úr blóðinu. Factor H slekkur á magnakerfinu svo bakterían lifir í blóði. Mótefnið á myndinni sest þar sem factor H á að festast og ýtir honum frá. Þá drepur magnakerfið bakteríuna.', b: 'Ja 72', r: ['menbygg'], an: ['Ekkert mótefni', 'Bakterían grípur factor H og slekkur á magnakerfinu á yfirborði sínu. Hún lifir og fjölgar sér í blóðinu.', 'Ja 72', ['menbygg']], smatt: [['Raunveruleg bygging fHbp með Fab-hluta mótefnisins 4B3. Það kom úr fullorðnum sem hafði verið bólusettur gegn gerð B.', ['menbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'meningo', teg: 'kyrr', mot: LYF, skali: 0.5, y: -0.3, litir: ['#e8a8a0', '#5a2420', '#f6dcd8'], n: ['fHbp', [1.1, -0.9, 0.4], 60], inn: ['#e8a8a0', 'Baktería'], lyf: ['Mótefni', -120] },
  ahrif: [
    { id: 'heilahimnubolga', n: 'Heilahimnubólga', p: [0.1, 7.6, 0.6], hl: 90, d: 9, m: 'Yfir 80% vörn', an: { h: 'Algengust hjá ungu fólki', x: 'Hjá unglingum og ungu fullorðnu fólki eru meningókokkar algengasta orsök heilahimnubólgu af völdum baktería.', b: 'Ro 825' }, med: { h: 'Yfir 80% vörn gegn gerð B', x: 'Eftir að öll ungbörn í Bretlandi voru bólusett gegn gerð B veitti bóluefnið yfir 80% vörn. Bóluefni gegn gerð C fækkaði líka sýkingum af gerð C þar mikið.', b: 'Ja 738', r: ['menvorn'] } },
    { id: 'blodsyking', n: 'Blóðsýking', p: [0, 3.5, 0.6], hl: -90, d: 8, m: 'Magnakerfið virkar', an: { h: 'Getur drepið á fáum klukkustundum', x: 'Jafnvel ungt og hraust fólk getur dáið úr blóðsýkingu af völdum meningókokka á fáum klukkustundum.', b: 'Ro 96' }, med: { h: 'Mótefnin hjálpa magnakerfinu', x: 'Mótefnin ýta factor H frá, svo magnakerfið nær að drepa bakteríuna í blóðinu.', r: ['menbygg'] } },
  ],
  auka: [
    { id: 'magnakerfi', n: 'Galli í magnakerfi', p: [0, 3.5, 0.6], alv: true, tala: 'Sjaldgæft', h: 'Fólk með galla í magnakerfinu', x: 'Fólk sem vantar seinni prótein magnakerfisins, eða tekur lyf sem stöðva þau, fær oftar meningókokkasýkingar.', b: 'Ro 142, 417' },
  ],
  spurn: [
    { q: 'Af hverju er ekki hægt að nota sykur úr hylki meningókokka af gerð B í bóluefni?', o: ['Hann er eins og sykur á frumum manna', 'Hann er eitraður', 'Hann leysist upp í blóði', 'Hann er of stór'], x: 'Líkaminn svarar honum því illa.', b: 'Ja 738' },
    { q: 'Til hvers notar bakterían fHbp?', o: ['Til að grípa factor H og slökkva á magnakerfinu', 'Til að festa sig á heilafrumur', 'Til að búa til eitur', 'Til að fjölga sér'], x: 'Þá lifir hún í blóðinu.', b: 'Ja 72' },
    { q: 'Hvernig drepa mótefnin meningókokka?', o: ['Þau kveikja á magnakerfinu sem gatar vegginn', 'Þau leysa upp hylkið beint', 'Þau stöðva próteinsmíði', 'Þau loka fyrir súrefni'], x: 'Veggur meningókokka er þunnur.', b: 'Ro 142' },
  ],
}
