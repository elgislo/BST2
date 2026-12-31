import { HOFUD, KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA } from '../gogn'

const LYF = '#c0a0ff'

export const risperidon: Lyfjagogn = {
  id: 'risperidon', n: 'Risperidón', efni: 'Risperidón', serheiti: ['Risperdal'], flokkur: 'heili', lina: 'Geðklofi og geðhvörf', litur: LYF,
  systur: [['Palíperídón'], 'RD 597'],
  ferd: [
    { ...munnur('Tafla, mixtúra eða forðasprauta', 'Risperidón er sefandi lyf af nýrri gerð. Það er líka til sem forðasprauta í vöðva á tveggja vikna fresti.'), b: '462; GG 426, 428' },
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast vel', x: 'Flest sefandi lyf frásogast vel úr görninni.', b: 'GG 436', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Breytist í efni sem virkar líka', x: 'CYP2D6 breytir risperidóni í 9-hýdroxýrisperidón, sem virkar eins og er sjálft selt sem lyfið paliperidón. Lyf sem hamla CYP2D6, eins og flúoxetín, hækka magnið.', b: 'GG 433', vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    hjarta(' Lyfið og virka niðurbrotsefnið berast til heilans.'),
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Dópamín kemst ekki að', x: 'Risperidón sest í D2-viðtakann og stíflar hann. Það lokar líka serótónínviðtakanum 5-HT2A, eins og önnur sefandi lyf af nýrri gerð. Því sterkar sem lyfið lokar D2, því líklegri eru hreyfitruflanir og hækkað prólaktín.', b: 'GG 429, 436', r: ['quebygg'], an: ['Of mikið dópamínboð', 'Í geðrofi er dópamínboð of sterkt í ákveðnum brautum heilans.', 'GG 429'], smatt: [['Raunveruleg bygging D2-viðtaka úr mönnum með risperidóni.', ['quebygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'quetiapin', teg: 'blokki', skali: 0.95, y: 0.5, himna: 1.5, litir: ['#8f8ad8', '#3a3478', '#cfccf4'], n: ['D2-viðtaki', [1.2, 0.2, 0.4], 60], inn: ['#ff7ad0', 'Dópamín'], ut: ['#ffe27a', 'Boð'], lyf: ['Risperidón', -120], uti: 'Taugamótabil', inni: 'Inni í taugafrumu' },
  ahrif: [
    { id: 'gedrof', n: 'Heili', p: HOFUD, hl: 80, lif: ['heili'], d: 8, m: 'Minna geðrof', med: { h: 'Geðklofi og geðhvörf', x: 'Lyfið er notað við geðklofa og oflæti. Forðasprautan dregur úr því að fólk veikist aftur.', b: 'GG 420, 428' } },
  ],
  auka: [
    { id: 'prolaktin', n: 'Heiladingull', p: [0.02, 6.85, 0.45], tala: 'Algengt', h: 'Hækkað prólaktín', x: 'Dópamín heldur aftur af prólaktíni frá heiladingli. Risperidón hækkar það meira en flest önnur lyf af nýrri gerð. Brjóst geta stækkað og mjólk komið úr þeim.', b: 'GG 439' },
    { id: 'hreyfing', n: 'Hreyfingar', p: HOFUD, tala: 'Stærri skammtar', h: 'Hreyfitruflanir', x: 'Þegar D2 lokast í brautum sem stýra hreyfingum getur fólk fengið stífleika, skjálfta eða eirðarleysi.', b: 'GG 436' },
    { id: 'thyngd', n: 'Kviður', p: KVID, tala: 'Stundum', h: 'Þyngdaraukning', x: 'Minni en af ólanzapíni og klózapíni.', b: 'GG 423, 426' },
  ],
  spurn: [
    { q: 'Hvaða viðtaka lokar risperidón helst?', o: ['D2 og 5-HT2A', 'H1 eingöngu', 'GABA-A', 'Múskarínviðtaka'], x: 'Eins og önnur sefandi lyf af nýrri gerð.', b: 'GG 429' },
    { q: 'Hvers vegna hækkar prólaktín?', o: ['Dópamín heldur venjulega aftur af því', 'Lyfið er prólaktín', 'Lifrin býr það til', 'Nýrun skila því ekki'], x: 'Lokaður D2 í heiladingli sleppir prólaktíninu.', b: 'GG 439' },
  ],
}
