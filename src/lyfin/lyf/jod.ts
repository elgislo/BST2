import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA, THVAG } from '../gogn'

const LYF = '#b08aff'

export const jod: Lyfjagogn = {
  id: 'jod', n: 'Joð (Lugols lausn)', efni: 'Joð og kalíumjoðíð', serheiti: ['Lugols lausn'], flokkur: 'hormon', lina: 'Ofvirkur skjaldkirtill og geislavarnir', litur: LYF,
  systur: [['Kalíumjoðíð'], 'GG 1153'],
  ferd: [
    { ...munnur('Dropar', 'Lugols lausn er joð leyst í vatni með kalíumjoðíði.'), b: 'RD 453; GG 1153' },
    { id: 'tharmar', n: 'Þarmar', h: 'Verður að joðíði', x: 'Joðið breytist í joðíð í þörmunum áður en það frásogast.', b: 'GG 1153', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    hjarta(),
    { id: 'skjaldkirtill', n: 'Skjaldkirtill', h: 'Kirtillinn sogar það til sín', x: 'Joðíð frásogast eins og klóríð. Skjaldkirtillinn tekur um fimmtung þess úr blóðinu og býr til hormón úr því.', b: 'Gu 907; GG 1152', vegur: 'kok', merki: 'Skjaldkirtill', fra: 'virkt', til: 'virkt', lif: ['skjaldkirtill'] },
    { id: 'nyru', n: 'Út aftur', h: 'Með þvagi', x: 'Nýrun skila mestu af joðíðinu fljótt út með þvagi.', b: 'Gu 907', vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'kirtill', n: 'Skjaldkirtill', p: [0, 5.15, 0.55], hl: 90, lif: ['skjaldkirtill'], d: 8, m: 'Hormónið kemst ekki út', an: { h: 'Ofvirkur skjaldkirtill', x: 'Kirtillinn losar of mikið T3 og T4.', b: 'RD 452' }, med: { h: 'Of mikið joð lokar kirtlinum', x: 'Mikið joðíð stöðvar losun hormóna úr kirtlinum og hægir á myndun þeirra. Einkennin minnka á einum til tveimur dögum. Áhrifin eru mest eftir um tvær vikur og dvína svo.', b: 'GG 1152, 1153; RD 453' } },
    { id: 'aedar', n: 'Fyrir aðgerð', p: [0.35, 5.3, 0.5], hl: -90, lif: ['skjaldkirtill'], m: 'Kirtillinn minnkar og harðnar', med: { h: 'Minna blóð í kirtlinum', x: 'Kirtillinn verður minni, stinnari og með færri æðum. Því er joð gefið fyrir aðgerð þar sem hann er fjarlægður, oftast eftir annað skjaldkirtilslyf.', b: 'GG 1153; RD 453' } },
    { id: 'geisli', n: 'Geislavörn', p: [0.1, 4.75, 0.6], hl: 90, lif: ['skjaldkirtill'], m: 'Ver gegn geislavirku joði', an: { h: 'Geislavirkt joð í loftinu', x: 'Eftir kjarnorkuslys getur geislavirkt joð borist í fólk með lofti og mjólk og safnast í skjaldkirtilinn.', b: 'GG 1153' }, med: { h: 'Kirtillinn er þegar fullur', x: 'Því meira venjulegt joð sem er í blóðinu, því minna tekur kirtillinn af geislavirka joðinu. Eftir slysið í Tsjernobyl árið 1986 fengu um 10 milljónir manna í Póllandi joð. Í Hvíta-Rússlandi og Rússlandi var hættan á skjaldkirtilskrabbameini af geisluninni um þrefalt minni hjá börnum sem fengu kalíumjoðíð, og þrefalt meiri þar sem joðskortur var.', b: 'GG 1153', r: ['jodcher'] } },
  ],
  auka: [
    { id: 'ofn', n: 'Ofnæmi', p: [2.1, 0.2, 0.5], kort: 'hud', alv: true, tala: 'Kemur fyrir', h: 'Ofnæmisviðbrögð', x: 'Ofsabjúgur, útbrot og lyfjahiti.', b: 'RD 453' },
    { id: 'tar', n: 'Tár og munnvatn', p: [0.33, 6.75, 0.65], tala: 'Fer eftir magni', h: 'Joð safnast í tár og munnvatn', x: 'Sömu flutningsprótein og í skjaldkirtlinum safna joði í tár og munnvatn. Það veldur táraflóði, tárubólgu, verk í munnvatnskirtlum og kvefeinkennum.', b: 'RD 453' },
    { id: 'aftur', n: 'Einkennin koma aftur', p: [0, 5.15, 0.55], tala: 'Ef haldið er áfram', h: 'Kirtillinn sleppur undan', x: 'Með tímanum hættir kirtillinn að svara. Ofvirknin getur þá komið aftur, jafnvel verri en áður.', b: 'GG 1152, 1153' },
  ],
  spurn: [
    { q: 'Hvað gerir mikið joð við ofvirkan skjaldkirtil?', o: ['Stöðvar losun hormóna úr kirtlinum', 'Eykur myndun hormóna', 'Eyðir kirtlinum', 'Breytir T4 í T3'], x: 'Áhrifin koma fljótt en dvína.', b: 'GG 1152' },
    { q: 'Hvers vegna ver joð gegn geislavirku joði?', o: ['Kirtillinn tekur minna af því geislavirka', 'Það eyðir geisluninni', 'Það lokar lungunum', 'Það skolar geislavirka joðinu út strax'], x: 'Venjulegt joð keppir við geislavirka joðið.', b: 'GG 1153' },
  ],
}
