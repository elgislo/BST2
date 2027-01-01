import type { Lyfjagogn } from '../gerd'
import { hjarta } from '../gogn'
import { HOFUD } from '../aukaverkanir'

export const meropenem: Lyfjagogn = {
  id: 'meropenem', n: 'Merópenem', efni: 'Merópenem', serheiti: ['Meronem'], flokkur: 'syking', lina: 'Bakteríusýkingar', litur: '#ffd27a',
  systur: [['Ímípenem', 'Ertapenem', 'Meropenem og vaborbaktam'], 'RD 665', ['vabtango']],
  ferd: [
    { id: 'aed', n: 'Æð í handlegg', h: 'Aðeins gefið í æð', x: 'Lyfið frásogast ekki úr þörmunum og er því gefið í æð. Það er notað við alvarlegar sýkingar, oftast á sjúkrahúsi.', b: 'GG 1500; RD 665', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(' Þannig nær það til sýkinga víða í líkamanum.'),
    { id: 'nyru', n: 'Nýru', h: 'Nýrun brjóta það ekki niður', x: 'Ensím í nýrunum brýtur skylda lyfið ímípenem niður, svo það þarf annað lyf með. Merópenem þolir þetta ensím og er gefið eitt.', b: 'GG 1500; RD 665', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: ['nyru'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ensímið', g: 'mark', h: 'Lyfið festist í ensíminu', x: 'Merópenem er beta-laktamlyf eins og penisillín. Það festist í PBP-ensímunum sem krosstengja vegg bakteríunnar. Veggurinn hangir ekki saman og bakterían drepst.', b: 'GG 1500', r: ['merobygg'], an: ['Ensímið saumar vegginn saman', 'PBP-ensím tengja sykurþræði frumuveggjarins saman með stuttum krosstengjum.', undefined, ['murein', 'pbpbygg']], smatt: [['Raunveruleg bygging PBP3 úr bakteríunni Pseudomonas aeruginosa með merópenemi föstu í virka setinu.', ['merobygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'meropenem', teg: 'ensim', skali: 0.95, litir: ['#7fae6a', '#34582c', '#c8e0b0'], n: ['PBP3 úr Pseudomonas', [0.8, 1.55, 0.4], 50], inn: ['#ff9f5a', 'Lausir þræðir'], ut: ['#4fd0e0', 'Krosstengi'], lyf: ['Merópenem', -120], fra: [-2.9, 1.9, 0.8], til: [3.2, 0.2, 0.9] },
  ahrif: [
    { id: 'vitt', n: 'Sýkingin', p: [-0.75, 3.9, 0.7], hl: -90, lif: ['lungu'], d: 8, m: 'Breiðasta virknin', an: { h: 'Bakteríur sem þola önnur lyf', x: 'Margar bakteríur búa til beta-laktamasa sem klippir penisillín og mörg skyld lyf í sundur.', b: 'GG 1481' }, med: { h: 'Þolir flesta beta-laktamasa', x: 'Lyf af þessari gerð hafa breiðustu virkni allra sýklalyfja. Þau hitta flestar gram-jákvæðar og gram-neikvæðar bakteríur, líka Pseudomonas og loftfælnar bakteríur.', b: 'GG 1477, 1500; RD 669' } },
    { id: 'onaemi', n: 'Ónæmi', p: [0.6, 0.4, 0.85], hl: 90, lif: [], d: 8, m: 'KPC-ensímið', med: { h: 'Sumar bakteríur klippa lyfið samt', x: 'Ensímið KPC klippir líka merópenem og skyld lyf. Bakteríur með það þola næstum öll beta-laktamlyf. Það breiðist hratt út í þarmabakteríum.', b: 'GG 1481, 1500' } },
  ],
  auka: [
    { id: 'ogledi', n: 'Magi', p: [0.2, 2.6, 0.85], tala: 'Algengast', h: 'Ógleði og uppköst', x: 'Algengustu aukaverkanir lyfja af þessari gerð.', b: 'GG 1500' },
    { id: 'krampar', n: 'Heili', p: HOFUD, alv: true, tala: '0,5%', h: 'Krampar', x: 'Sjaldgæfara en af ímípenemi, þar sem 1,5% fá krampa.', b: 'GG 1500' },
  ],
  spurn: [
    { q: 'Hvers vegna þarf ekki að gefa annað lyf með merópenemi, eins og með ímípenemi?', o: ['Ensím í nýrunum brýtur það ekki niður', 'Það frásogast úr þörmunum', 'Það fer ekki í nýrun', 'Það er sterkara'], x: 'Ímípenem þarf cílastatín með.', b: 'GG 1500; RD 665' },
    { q: 'Hvað gerir merópenem við bakteríuna?', o: ['Stöðvar ensímin sem krosstengja frumuvegginn', 'Stöðvar próteinsmíði', 'Brýtur DNA', 'Lokar jónagöngum'], x: 'Eins og önnur beta-laktamlyf.', b: 'GG 1500' },
    { q: 'Hvað er KPC?', o: ['Ensím sem klippir líka merópenem', 'Viðtaki í nýrum', 'Önnur tegund sýklalyfs', 'Bóluefni'], x: 'Það finnst í þarmabakteríum og breiðist hratt út.', b: 'GG 1481' },
  ],
}
