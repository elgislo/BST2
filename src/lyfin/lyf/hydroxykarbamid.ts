import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA } from '../gogn'

const LYF = '#a0f0e0'

export const hydroxykarbamid: Lyfjagogn = {
  id: 'hydroxykarbamid', n: 'Hýdroxýkarbamíð', efni: 'Hýdroxýkarbamíð (hýdroxýúrea)', flokkur: 'krabbi', lina: 'Of mikil blóðfrumumyndun og sigðkornablóðleysi', litur: LYF,
  ferd: [
    { ...munnur('Hylki', 'Lyfið er tekið inn.'), b: '462; GG 1721' },
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast nær allt', x: '80 til 100 af hundraði frásogast, jafnmikið og ef það væri gefið í æð.', b: 'GG 1721', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { ...hjarta(' Það kemst auðveldlega inn í heilann og í brjóstamjólk.'), b: '367; GG 1721' },
    { id: 'nyru', n: 'Nýru', h: 'Út með þvagi', x: '40 til 80 af hundraði fara út með þvagi innan hálfs sólarhrings.', b: 'GG 1721', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: ['nyru'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'dna', n: 'DNA', p: [0.15, 2.2, 0.5], hl: 100, lif: [], m: 'Byggingarefni DNA klárast', an: { h: 'Ríbónúkleótíðredúktasi', x: 'Þetta ensím breytir byggingareiningum RNA í byggingareiningar DNA. Það er hægasta skrefið í smíði DNA.', b: 'GG 1721' }, med: { h: 'Ensímið stöðvast', x: 'Lyfið bindur járnið sem ensímið þarf. Fruman fær ekki efni í nýtt DNA og stöðvast rétt áður en hún afritar það.', b: 'GG 1721' } },
    { id: 'mergur', n: 'Beinmergur', p: [0.85, -2.6, 0.5], hl: -90, lif: ['beinmergur'], m: 'Of margar blóðfrumur', an: { h: 'Of mikil blóðfrumumyndun', x: 'Í sumum sjúkdómum býr beinmergurinn til of mikið af blóðflögum, hvítum eða rauðum blóðkornum. Þá aukast líkur á blóðtappa.', b: 'GG 1721' }, med: { h: 'Færri blóðfrumur', x: 'Lyfið dregur úr frumuskiptingu í mergnum. Blóðfrumum fækkar og hættan á blóðtappa minnkar mikið.', b: 'GG 1721' } },
    { id: 'sigd', n: 'Rauð blóðkorn', p: [0.25, 3.8, 0.6], hl: -90, lif: ['hjarta'], m: 'Meira af fósturblóðrauða', an: { h: 'Sigðkornablóðleysi', x: 'Gallaður blóðrauði myndar þræði þegar súrefni vantar. Rauðu blóðkornin bogna og stífla æðar. Það veldur sárum verkjaköstum.', b: 'GG 1721' }, med: { h: 'Fósturblóðrauði kemur aftur', x: 'Líkaminn býr aftur til blóðrauða F. Hann heldur blóðrauðanum uppleystum, svo kornin bogna síður. Verkjaköstum, innlögnum og blóðgjöfum fækkar. Í rannsókn á 299 fullorðnum fækkaði verkjaköstum úr 4,5 í 2,5 á ári. Áhrifin komu fyrst fram eftir nokkra mánuði.', b: 'GG 1721; RD 341', r: ['hydmsh'] } },
  ],
  auka: [
    { id: 'blod', n: 'Mergbæling', p: [0.15, 2.2, 0.5], alv: true, tala: 'Helsta aukaverkunin', h: 'Færri blóðfrumur', x: 'Flestir þola lyfið vel, en hvítum og rauðum blóðkornum getur fækkað of mikið. Mergurinn nær sér fljótt þegar hlé er gert.', b: 'GG 1721, 1722' },
    { id: 'fotur', n: 'Sár á fótleggjum', p: [0.85, -2.6, 0.5], tala: 'Kemur fyrir', h: 'Sár og dekkri húð', x: 'Sársaukafull sár geta komið á fótleggi, einkum hjá öldruðum og þeim sem hafa skerta nýrnastarfsemi. Húð og neglur geta dökknað.', b: 'GG 1722' },
    { id: 'fostur', n: 'Fóstur', p: [-0.1, -0.1, 0.25], alv: true, tala: 'Í dýratilraunum', h: 'Skaðar fóstur', x: 'Lyfið veldur fósturskaða í öllum dýrategundum sem hafa verið prófaðar.', b: 'GG 1722' },
  ],
  spurn: [
    { q: 'Hvaða ensím hemur hýdroxýkarbamíð?', o: ['Ríbónúkleótíðredúktasa', 'Tópóísómerasa II', 'Týmidýlat-syntasa', 'Xanþínoxíðasa'], x: 'Lyfið bindur járn ensímsins.', b: 'GG 1721' },
    { q: 'Hvers vegna hjálpar hýdroxýkarbamíð við sigðkornablóðleysi?', o: ['Meira verður af fósturblóðrauða', 'Það eyðir gallaða blóðrauðanum', 'Það lagar genið', 'Það þynnir blóðið'], x: 'Kornin bogna síður.', b: 'GG 1721' },
  ],
}
