import type { Lyfjagogn } from '../gerd'
import { hjarta, THVAG } from '../gogn'

const LYF = '#f4e4a0'

export const glukosi: Lyfjagogn = {
  id: 'glukosi', n: 'Glúkósi', efni: 'Glúkósi í vatni', flokkur: 'hjarta', lina: 'Vökvi og næring í æð', litur: LYF,
  ferd: [
    { id: 'aed', n: 'Æð', h: 'Dreypi í æð', x: 'Glúkósi 5% hefur sama styrk og blóðið þegar hann fer inn í æðina.', b: 'Gu 292', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(),
    { id: 'vefir', n: 'Frumurnar', h: 'Sykurinn er brenndur', x: 'Frumurnar taka sykurinn og nota hann sem orku. Eftir verður hreint vatn.', b: 'Gu 294', vegur: 'vefir', fra: 'virkt', til: 'ovirkt', lif: [] },
    { id: 'nyru', n: 'Nýrun', h: 'Umframvatn fer með þvagi', x: 'Nýrun skila venjulega út vatninu sem verður eftir, sem mjög þunnu þvagi.', b: 'Gu 294', vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'orka', n: 'Orkan', p: [0.6, 1.1, 0.9], hl: 90, lif: [], d: 8, m: 'Frumurnar fá sykur', an: { h: 'Getur ekki borðað', x: 'Fólk sem getur ekki nærst fær ekki orku.', b: 'Gu 294' }, med: { h: 'Næring í æð', x: 'Glúkósalausnir eru mikið notaðar til að gefa næringu í æð, oft með amínósýrum og fitu.', b: 'Gu 294' } },
    { id: 'vatn', n: 'Vatnið', p: [0.55, 2.35, 0.1], hl: 90, lif: ['nyru'], m: 'Gefur vatn án salts', med: { h: 'Fer bæði inn og út úr frumum', x: 'Þegar sykurinn er farinn dreifist vatnið um allan líkamann, líka inn í frumurnar, en saltvatn helst utan þeirra.', b: 'Gu 293, 294' } },
  ],
  auka: [
    { id: 'natrium', n: 'Of lítið natríum', p: [0.05, 7.4, 0.6], alv: true, tala: 'Sjaldgæft', h: 'Of mikið vatn', x: 'Ef nýrun losa ekki vatnið þynnist natríum í blóðinu. Heilafrumur bólgna og valda höfuðverk, ógleði og rugli. Í alvarlegum tilfellum koma krampar, dá og heilaskaði.', b: 'Gu 294, 295' },
  ],
  spurn: [
    { q: 'Hvað verður eftir þegar glúkósinn hefur verið brenndur?', o: ['Hreint vatn', 'Salt', 'Prótein', 'Fita'], x: 'Nýrun skila því venjulega út.', b: 'Gu 294' },
    { q: 'Hvað gerist ef líkaminn losar ekki vatnið?', o: ['Natríum þynnist og heilafrumur bólgna', 'Blóðsykur fellur', 'Beinin veikjast', 'Húðin þornar'], x: 'Heilinn þolir illa að bólgna inni í höfuðkúpunni.', b: 'Gu 295' },
  ],
}
