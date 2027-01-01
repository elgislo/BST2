import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ } from '../gogn'

const LYF = '#f0c050'

export const tiamin: Lyfjagogn = {
  id: 'tiamin', n: 'B1-vítamín', efni: 'Þíamín (B1-vítamín)', flokkur: 'melting', lina: 'Skortur á B1-vítamíni', litur: LYF,
  ferd: [
    { id: 'aed', n: 'Æð', h: 'Oft gefið í æð', x: 'Þíamín er vatnsleysanlegt vítamín. Úr töflum nýtist aðeins lítill hluti, svo í bráðum skorti er það gefið í æð.', b: 'Go 1157, 1158', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(),
    { id: 'heili', n: 'Heilinn', h: 'Frumurnar nota það við orkuvinnslu', x: 'Í frumunum verður þíamín að þíamínpýrófosfati. Það er hjálparefni ensíma sem vinna orku úr sykri.', b: 'Gu 853; Go 1157', vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'heili', n: 'Heilinn', p: [0.05, 7.4, 0.6], hl: 90, lif: ['heili'], d: 8, m: 'Heilinn fær orku úr sykri', an: { h: 'Wernicke-Korsakoff', x: 'Heilinn lifir nær eingöngu á sykri. Án þíamíns kemst pýruvat ekki inn í sítrónusýruhringinn og orkan úr hverri sykursameind fellur úr 36 ATP í 2. Þá koma óstöðugt göngulag, rugl og lömun augnvöðva.', b: 'Gu 853; Go 1157' }, med: { h: 'Orkuvinnslan fer aftur af stað', x: 'Með þíamíni geta ensímin aftur breytt pýruvati svo frumurnar vinna fulla orku úr sykri.', b: 'Go 1157' } },
    { id: 'hjarta', n: 'Hjartað', p: HJ, hl: 90, lif: ['hjarta'], m: 'Hjartavöðvinn styrkist', an: { h: 'Taugakröm (beriberi)', x: 'Í miklum skorti veikist hjartavöðvinn og æðar víkka um allan líkamann. Hjartað fær of mikið blóð og getur bilað, og bjúgur safnast.', b: 'Gu 853' }, med: { h: 'Vöðvinn fær orku', x: 'Þegar þíamín bætist við fær hjartavöðvinn orku á ný.', b: 'Gu 853' } },
    { id: 'taugar', n: 'Taugarnar', p: [0.5, -2.3, 0.6], hl: 90, lif: [], m: 'Taugarnar varðar', an: { h: 'Verkir í taugum', x: 'Mýlið utan um taugarnar getur skemmst. Taugarnar verða aumar og vöðvar rýrna.', b: 'Gu 853' }, med: { h: 'Taugarnar fá orku', x: 'Þíamín gefur taugafrumunum aftur orku úr sykri.', b: 'Gu 853' } },
  ],
  auka: [
    { id: 'engin', n: 'Aukaverkanir', p: [0.6, 1.1, 0.9], tala: 'Ekki þekktar', h: 'Umframmagn skaðar ekki', x: 'Ekki er vitað um eitrun af of miklu þíamíni. Það sem líkaminn notar ekki fer út með þvagi.', b: 'Go 654, 1157, 1158' },
  ],
  spurn: [
    { q: 'Hvað gerir þíamín í frumunum?', o: ['Hjálpar ensímum að vinna orku úr sykri', 'Ber súrefni', 'Byggir upp bein', 'Stjórnar blóðsykri'], x: 'Það verður að þíamínpýrófosfati.', b: 'Gu 853' },
    { q: 'Af hverju fer heilinn verst út úr skortinum?', o: ['Hann lifir nær eingöngu á sykri', 'Hann geymir ekkert vatn', 'Hann fær ekkert blóð', 'Hann notar mikla fitu'], x: 'Án þíamíns fæst lítil orka úr sykri.', b: 'Gu 853' },
  ],
}
