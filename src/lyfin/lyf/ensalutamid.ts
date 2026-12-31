import { HOFUD, KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur } from '../gogn'

const LYF = '#8fb6ff'

export const ensalutamid: Lyfjagogn = {
  id: 'ensalutamid', n: 'Ensalútamíð', efni: 'Ensalútamíð', heiti: 'Ensalútamíð', flokkur: 'krabbi', lina: 'Andandrógen við blöðruhálskirtilskrabbameini', litur: LYF,
  systur: [['Bíkalútamíð', 'Flútamíð', 'Nílútamíð'], 'RD 721, 727; GG 1205, 1766'],
  ferd: [
    munnur('Tafla', 'Ensalútamíð er gleypt. Það er oftast gefið með lyfi sem lækkar testósterón, til dæmis GnRH-lyfi.', ['enzaffirm']),
    hjarta(),
    { id: 'frumur', n: 'Krabbameinsfrumurnar', h: 'Andrógenviðtakinn er lokaður', x: 'Lyfið grípur andrógenviðtakann fastar en eldra lyfið bíkalútamíð. Testósterón kemst þá ekki að, viðtakinn berst síður inn í kjarnann og nær ekki að bindast DNA. Frumurnar fá ekki boð um að vaxa.', b: 'GG 1766', r: ['enzverk'], vegur: 'frumur', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'blodruh', n: 'Blöðruhálskirtill', p: [0, -0.35, 0.55], hl: 90, lif: [], d: 9, m: 'Lengra líf', an: { h: 'Krabbameinið hættir að svara', x: 'Eftir nokkurn tíma vex krabbameinið áfram þótt testósterón sé lágt. Frumurnar búa þá til meira af andrógenviðtakanum og hann knýr enn vöxtinn.', r: ['enzverk'] }, med: { h: 'Um 5 mánuðum lengra líf', x: 'Í rannsókn á 1.199 körlum sem höfðu fengið krabbameinslyf lifðu þeir á ensalútamíði í 18,4 mánuði að miðgildi en 13,6 á lyfleysu. PSA lækkaði um helming eða meira hjá 54 af 100 á móti 2 af 100.', r: ['enzaffirm'] } },
  ],
  auka: [
    { id: 'threyta', n: 'Þreyta, niðurgangur og hitakóf', p: KVID, tala: 'Algengara en á lyfleysu', hopur: '1.199 karlar með langt gengið krabbamein', rh: ['enzaffirm'], h: 'Testósterón nær ekki til frumnanna', x: 'Þreyta, niðurgangur og hitakóf voru algengari á lyfinu en lyfleysu.', r: ['enzaffirm'] },
    { id: 'krampi', n: 'Krampar', p: HOFUD, alv: true, tala: '6 af 1.000', hopur: '800 karlar á lyfinu í sömu rannsókn', rh: ['enzaffirm'], h: 'Sjaldgæft en alvarlegt', x: 'Fimm af 800 á lyfinu fengu krampa.', r: ['enzaffirm'] },
  ],
  spurn: [
    { q: 'Á hvað verkar ensalútamíð?', o: ['Andrógenviðtakann', 'Framleiðslu testósteróns í eistum', 'DNA beint', 'Estrógenviðtakann'], x: 'Það lokar viðtakanum svo testósterón kemst ekki að.', b: 'GG 1766' },
    { q: 'Hvers vegna vex krabbameinið stundum þótt testósterón sé lágt?', o: ['Frumurnar búa til meira af viðtakanum', 'Testósterón hækkar aftur', 'Lyfið hættir að frásogast', 'Krabbameinið verður að sýkingu'], x: 'Viðtakinn knýr þá enn vöxtinn.', r: ['enzverk'] },
  ],
}
