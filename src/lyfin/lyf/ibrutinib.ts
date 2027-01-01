import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA } from '../gogn'

const LYF = '#ffc0a0'

export const ibrutinib: Lyfjagogn = {
  id: 'ibrutinib', n: 'Íbrútíníb', efni: 'Íbrútíníb', flokkur: 'krabbi', lina: 'Langvinnt eitilfrumuhvítblæði', litur: LYF,
  systur: [['Akalabrútíníb', 'Zanúbrútiníb'], 'RD 728', ['zanalpine']],
  ferd: [
    { ...munnur('Hylki', 'Lyfið er tekið inn.'), b: '462', r: ['ibrres'] },
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast', x: 'Lyfið frásogast úr þörmunum og fer með blóðinu um líkamann.', r: ['ibrres'], vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { ...hjarta(' Það fer inn í B-eitilfrumur í eitlum, milta og beinmerg.'), b: '367; RD 728' },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'eitlar', n: 'Eitlar', p: [-0.95, 3.9, 0.4], hl: -80, lif: [], m: 'Krabbameinsfrumurnar missa festuna', an: { h: 'BTK heldur frumunum á sínum stað', x: 'Ensímið BTK (Bruton-týrósínkínasi) í B-eitilfrumum stýrir því að þær rati í eitla, milta og merg og festist þar. Þar fá þær boð sem halda þeim lifandi.', b: 'RD 728' }, med: { h: 'BTK lokast varanlega', x: 'Lyfið binst BTK varanlega. Krabbameinsfrumurnar komast ekki á sína staði og festast þar ekki.', b: 'RD 728' } },
    { id: 'blod', n: 'Blóð', p: [0.25, 3.8, 0.6], hl: -90, lif: ['hjarta'], m: '84 af 100 minni áhætta', an: { h: 'Eldra fólk', x: 'Langvinnt eitilfrumuhvítblæði leggst einkum á eldra fólk, sem hefur oft aðra sjúkdóma líka.', r: ['ibrres'] }, med: { h: '269 manns 65 ára og eldri', x: 'Þeir fengu íbrútíníb eða klórambúsíl sem fyrstu meðferð. Hætta á að sjúkdómurinn versnaði eða fólkið dæi var 84 af hundraði minni á íbrútíníbi.', r: ['ibrres'] } },
  ],
  auka: [
    { id: 'eitilfrumur', n: 'Fleiri eitilfrumur í blóði', p: [0.15, 2.2, 0.5], tala: 'Fyrstu áhrifin', h: 'Frumurnar flæða úr eitlunum', x: 'Í fyrstu fjölgar eitilfrumum í blóðinu. Þær hafa losnað úr eitlum, milta og merg. Þetta er merki um að lyfið verki, ekki að sjúkdómurinn versni.', b: 'RD 728' },
    { id: 'nidurgangur', n: 'Niðurgangur og þreyta', p: [0, 1, 0.9], tala: 'Minnst 20 af 100', h: 'Algengustu aukaverkanirnar', x: 'Niðurgangur, þreyta, hósti og ógleði komu fram hjá minnst fimmtungi.', r: ['ibrres'] },
    { id: 'blaeding', n: 'Blæðingar', p: [0.1, 4.05, 0.85], alv: true, tala: '5 manns í rannsókninni', h: 'Alvarlegar blæðingar', x: 'Fimm fengu alvarlega blæðingu á íbrútíníbi.', r: ['ibrres'] },
  ],
  spurn: [
    { q: 'Hvaða ensím hemur íbrútíníb?', o: ['Bruton-týrósínkínasa (BTK)', 'BCR-ABL', 'mTOR', 'EGFR'], x: 'Það binst ensíminu varanlega.', b: 'RD 728' },
    { q: 'Hvers vegna fjölgar eitilfrumum í blóði í byrjun meðferðar?', o: ['Þær losna úr eitlum, milta og merg', 'Sjúkdómurinn versnar', 'Beinmergurinn örvast', 'Lyfið veldur sýkingu'], x: 'Þetta er merki um verkun.', b: 'RD 728' },
  ],
}
