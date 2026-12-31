import { HOFUD } from '../aukaverkanir'
import { hjarta, THVAG } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const LYF = '#7ad8c0'

export const flumazenil: Lyfjagogn = {
  id: 'flumazenil', n: 'Flúmazeníl', efni: 'Flúmazeníl', flokkur: 'verkir', lina: 'Móteitur gegn bensódíasepínum', litur: LYF, form: { virkt: 'Flúmazeníl', ovirkt: 'Óvirkt niðurbrotsefni' },
  ferd: [
    { id: 'aed', n: 'Bláæð', h: 'Aðeins gefið í æð', x: 'Úr töflu kæmust innan við 25% í blóðið, því lifrin brýtur mest niður í fyrstu umferð. Því er það gefið í æð í smáum skömmtum.', b: 'GG 469', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    { ...hjarta(' Það nær til heilans á fáeinum mínútum.'), b: '367; GG 469' },
    { id: 'heili', n: 'Heili', h: 'Ýtir bensódíasepíninu burt', x: 'Lyfið sest á sama stað á GABA-A-viðtakanum og díazepam og keppir við það um sætið.', b: 'GG 468', vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'lifur', n: 'Lifur', h: 'Endist stutt', x: 'Lifrin brýtur lyfið hratt niður og það helmingast á um klukkustund. Áhrifin vara aðeins í 30 til 60 mínútur, oft skemur en bensódíasepínið sem það vinnur á móti. Þá getur sljóleikinn komið aftur.', b: 'GG 469', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
    { id: 'nyru', n: 'Út aftur', h: 'Óvirk niðurbrotsefni', x: 'Niðurbrotsefnin fara út úr líkamanum.', b: 'GG 469', vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Lyfið situr í sætinu en gerir ekkert', x: 'Flúmazeníl sest milli alfa- og gamma-einingar GABA-A-viðtakans, þar sem bensódíasepín setjast. Það breytir ekki virkni viðtakans sjálft. En á meðan það situr þar kemst díazepam ekki að og GABA opnar rásina aftur aðeins eins og venjulega.', b: 'GG 461, 468', r: ['flmbygg'], an: ['Bensódíasepín magna GABA', 'Díazepam og skyld lyf setjast milli alfa- og gamma-einingar. Þá opnar GABA klóríðrásina oftar og taugafruman róast. Of mikið veldur djúpri slævingu.', 'GG 461'], smatt: [['Raunveruleg bygging GABA-A-viðtaka úr mönnum með flúmazeníli og GABA.', ['flmbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'flumazenil', teg: 'blokki', skali: 0.8, y: -1.15, himna: 1.35, litir: ['#9a8fd6', '#41377f', '#c4bce8'], n: ['GABA-A-viðtaki', [1.5, 1.7, 0.3], 60], inn: ['#ff8ad0', 'Díazepam'], ut: ['#6fe08a', 'Meiri slæving'], lyf: ['Flúmazeníl', -45], uti: 'Utan frumu', inni: 'Inni í taugafrumu' },
  ahrif: [
    { id: 'heili', n: 'Heili', p: [0.05, 6.9, 0.2], hl: 90, lif: ['heili'], d: 8, m: 'Fólk vaknar', an: { h: 'Of mikið af bensódíasepíni', x: 'Djúp slæving eftir of stóran skammt eða eftir svæfingu og aðgerð.', b: 'GG 469' }, med: { h: 'Slævingin hverfur á mínútum', x: 'Ef ekkert gerist er bensódíasepín líklega ekki orsökin.', b: 'GG 469' } },
    { id: 'annad', n: 'Önnur lyf', p: [-0.6, 3.5, 0.8], hl: -90, m: 'Engin áhrif', med: { h: 'Virkar ekki á barbítúröt eða þríhringlaga lyf', x: 'Þau setjast ekki í sama sæti.', b: 'GG 469' } },
  ],
  auka: [
    { id: 'krampar', n: 'Krampar', p: HOFUD, alv: true, h: 'Einkum ef fleiri lyf eru með', x: 'Krampar geta komið hjá þeim sem hafa líka tekið þríhringlaga þunglyndislyf. Hjá fólki sem hefur lengi tekið bensódíasepín geta komið fráhvarfseinkenni og krampar.', b: 'GG 469' },
    { id: 'hofud', n: 'Höfuðverkur og svimi', p: [0.1, 7.0, 0.7], h: 'Þekkt við stærri skammta', x: 'Við skammta sem duga um munn verða höfuðverkur og svimi algengir.', b: 'GG 469' },
  ],
  spurn: [
    { q: 'Hvað gerir flúmazeníl á viðtakanum?', o: ['Situr í bensódíasepínsætinu án þess að virkja það', 'Opnar klóríðrásina', 'Lokar GABA-sætinu', 'Brýtur díazepam niður'], x: 'Það keppir við bensódíasepín um sætið.', b: 'GG 468' },
    { q: 'Af hverju getur sljóleikinn komið aftur?', o: ['Flúmazeníl endist skemur en bensódíasepínið', 'Lyfið veldur sljóleika sjálft', 'Nýrun safna díazepami', 'Viðtakinn hverfur'], x: 'Áhrif þess vara í 30 til 60 mínútur.', b: 'GG 469' },
  ],
}
