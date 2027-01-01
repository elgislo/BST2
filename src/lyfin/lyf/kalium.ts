import type { Lyfjagogn } from '../gerd'
import { HJ, hjarta, munnur, THVAG } from '../gogn'

const LYF = '#b070ff', NYRU: [number, number, number] = [-0.82, 1.75, 0]

export const kalium: Lyfjagogn = {
  id: 'kalium', n: 'Kalíum', efni: 'Kalíumklóríð', flokkur: 'hjarta', lina: 'Kalíumskortur', litur: LYF,
  ferd: [
    { ...munnur('Tafla eða mixtúra', 'Kalíum er gefið sem salt, oftast kalíumklóríð.'), b: 'RD 692' },
    { ...hjarta(' Aðeins um 2% af kalíumi líkamans er í blóði og vefjavökva.'), b: '367; Gu 361' },
    { id: 'frumur', n: 'Frumurnar', h: 'Mest fer inn í frumur', x: 'Yfir 98% af kalíumi líkamans er inni í frumum. Insúlín, aldósterón og adrenalín flytja það þangað inn.', b: 'Gu 361, 362; GG 316', vegur: 'frumur', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'nyru', n: 'Nýrun', h: 'Nýrun stilla magnið', x: 'Nýrun skila umframkalíumi í þvagið og aldósterón eykur útskilnaðinn. Ef nýrun starfa illa getur kalíum safnast upp.', b: 'Gu 362, 925; GG 691', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 90, lif: ['hjarta'], d: 9, m: 'Jafnari hjartsláttur', an: { h: 'Þvagræsilyf skola kalíum út', x: 'Lágt kalíum eykur hættu á hjartsláttartruflunum, sérstaklega með digoxíni eða amíódaróni. Hjá sjúklingum með brátt hjartadrep var dánartíðni lægst þegar kalíum í blóði var 3,5 til 4,5 mmól/l. Sleglatif og hjartastopp voru algengari undir 3,0 og yfir 5,0.', b: 'RD 389, 391; GG 50', r: ['kalami'] }, med: { h: 'Kalíum í blóði hækkar', x: 'Þá minnkar hættan á truflunum sem lágt kalíum veldur.', b: 'RD 389, 391' } },
    { id: 'vodvar', n: 'Vöðvar', p: [0.5, -2.3, 0.6], hl: 90, d: 8, m: 'Minni slappleiki', an: { h: 'Vöðvarnir slappast', x: 'Lágt kalíum veldur vöðvaslappleika og eykur hættu á krömpum.', b: 'Gu 925; GG 43' }, med: { h: 'Orsökin lagast', x: 'Slappleikinn stafar af skortinum sjálfum. Hann minnkar þegar kalíum í blóði hækkar.', b: 'Gu 925' } },
  ],
  auka: [
    { id: 'hatt', n: 'Of mikið kalíum í blóði', p: HJ, kort: 'hjarta', alv: true, tala: 'Meiri hætta við nýrnabilun', h: 'Hjartað getur stöðvast', x: 'Hækkun um aðeins 3 til 4 mmól/l getur valdið hjartsláttartruflunum. Meiri hækkun getur stöðvað hjartað.', b: 'Gu 361' },
    { id: 'saman', n: 'Með ACE-hemlum og fleiri lyfjum', p: NYRU, tala: 'Á við alla á þessum lyfjum', h: 'Nýrun skila minna kalíumi', x: 'ACE-hemlar, angíótensínblokkar, kalíumsparandi þvagræsilyf og bólgueyðandi verkjalyf draga úr útskilnaði kalíums. Með kalíumtöflum getur það orðið hættulegt.', b: 'GG 736, 739, 769; RD 391' },
  ],
  spurn: [
    { q: 'Hvar er mest af kalíumi líkamans?', o: ['Inni í frumum', 'Í blóðinu', 'Í beinunum', 'Í vefjavökva'], x: 'Yfir 98% er inni í frumum.', b: 'Gu 361' },
    { q: 'Hvaða lyf geta valdið kalíumskorti?', o: ['Þvagræsilyf eins og fúrósemíð', 'ACE-hemlar', 'Spírónólaktón', 'Parasetamól'], x: 'Þau auka útskilnað kalíums í þvagi.', b: 'RD 389' },
    { q: 'Hvaða hormón eykur útskilnað kalíums í nýrum?', o: ['Aldósterón', 'Insúlín', 'Kortisól', 'Melatónín'], x: 'Of mikið aldósterón veldur kalíumskorti.', b: 'Gu 925' },
    { q: 'Hvað getur gerst ef kalíum í blóði verður of hátt?', o: ['Hjartsláttartruflanir', 'Beinþynning', 'Blóðleysi', 'Svefnleysi'], x: 'Lítil hækkun getur dugað.', b: 'Gu 361' },
  ],
}
