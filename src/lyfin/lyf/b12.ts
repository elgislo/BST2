import type { Lyfjagogn } from '../gerd'
import { HJ, hjarta } from '../gogn'

const LYF = '#ff5a8a', LIFUR: [number, number, number] = [-0.6, 2.7, 0.75]

export const b12: Lyfjagogn = {
  id: 'b12', n: 'B12-vítamín', efni: 'Hýdroxókóbalamín (B12-vítamín)', flokkur: 'hjarta', lina: 'B12-skortur', litur: LYF,
  ferd: [
    { id: 'laeri', n: 'Lærvöðvi', h: 'Sprautað í vöðva', x: 'B12-skortur stafar oftast af því að þarmarnir taka vítamínið ekki upp. Sprautan fer fram hjá þarmunum.', b: 'RD 338', vegur: 'laeri', fra: 'virkt', til: 'virkt', lif: [] },
    { ...hjarta(' Í blóðinu bera flutningsprótein vítamínið.'), b: '367; RD 338' },
    { id: 'lifur', n: 'Lifur', h: 'Forði til margra ára', x: 'Lifrin geymir um þúsundfalt það sem líkaminn notar á dag. Þess vegna líða 2 til 4 ár frá því upptakan stöðvast þar til skortur kemur fram.', b: 'Gu 417; RD 338', vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    { id: 'mergur', n: 'Beinmergur', h: 'Losað eftir þörfum', x: 'Lifrin losar vítamínið hægt til beinmergsins. Þar þarf það til að smíða DNA í nýjum blóðkornum.', b: 'Gu 417', vegur: 'vefir', merki: 'Beinmergur', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Innri þátturinn', g: 'mark', h: 'Prótein úr maganum grípur B12', x: 'Frumur í magaslímhúðinni mynda innri þátt. Hann grípur B12 úr fæðunni og ver það fyrir meltingunni. Neðst í smáþörmunum sest hann á viðtaka og frumurnar taka hvort tveggja inn.', b: 'Gu 417; RD 338', r: ['b12bygg'], an: ['Án innri þáttar', 'Í blóðkornafári eyðir ónæmiskerfið frumunum sem mynda innri þátt. Þá nýtist B12 ekki úr fæðunni, sama hve mikið er borðað.', 'RD 338; Gu 417'], smatt: [['Raunveruleg bygging innri þáttar úr mönnum með B12. Vítamínið situr á milli tveggja hluta próteinsins.', ['b12bygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'b12', teg: 'kyrr', skali: 1, y: 0, litir: ['#d89a6a', '#6a3a22', '#f4dcc4'], n: ['Innri þáttur', [0.9, 1.4, 0.4], 60], inn: [LYF, 'B12'], lyf: ['B12', 60] },
  ahrif: [
    { id: 'blod', n: 'Blóð', p: HJ, hl: 90, lif: ['hjarta'], d: 9, m: 'Eðlileg blóðkorn', an: { h: 'Fólatið festist', x: 'Án B12 situr fólat fast á óvirku formi og DNA-smíðin tefst. Rauðu blóðkornin verða stór og brothætt.', b: 'RD 338; Gu 417' }, med: { h: 'Fólatið losnar aftur', x: 'B12 tekur metýlhópinn af fólatinu, svo það nýtist aftur við DNA-smíð.', b: 'RD 338' } },
    { id: 'taugar', n: 'Taugar', p: [0, 6.6, 0.2], hl: 90, d: 8, m: 'Taugarnar varðar', an: { h: 'Taugarnar skemmast', x: 'B12-skortur getur valdið dofa í útlimum, skemmd í mænu og heilabilun. Talið er að truflun á fitusmíði í taugavef valdi því.', b: 'RD 337, 338' }, med: { h: 'Aðeins B12 ver taugarnar', x: 'Fólínsýra getur lagað blóðið en ekki taugarnar. Því þarf að gefa B12 þegar það vantar.', b: 'RD 337' } },
    { id: 'tafla', n: 'Töflur', p: [0.3, 1.0, 0.8], hl: -90, d: 8, m: 'Töflur duga líka', an: { h: 'Lítið kemst inn án innri þáttar', x: 'Án innri þáttar síast aðeins lítið af vítamíninu gegnum þarmavegginn.', b: 'GG 1091' }, med: { h: 'Svipað magn í blóði', x: 'Stórar töflur daglega gáfu svipað B12 í blóði og sprautur. Þrjár litlar rannsóknir með 153 manns.', r: ['b12munn'] } },
  ],
  auka: [
    { id: 'annad', n: 'Aukaverkanir', p: [0.5, -2.3, 0.6], tala: 'Ekki þekktar', h: 'Hýdroxókóbalamín þolist vel', x: 'Það veldur ekki þekktum aukaverkunum. Í einni rannsókn hættu 2 af 30 á töflum vegna aukaverkana.', b: 'RD 338', r: ['b12munn'] },
    { id: 'aevi', n: 'Ef meðferð hættir', p: LIFUR, kort: 'lifur', tala: 'Á við fólk með blóðkornafár', h: 'Skorturinn kemur aftur', x: 'Upptakan lagast ekki af lyfinu. Fólk með blóðkornafár þarf því B12 alla ævi.', b: 'RD 338' },
  ],
  spurn: [
    { q: 'Hvar er B12 tekið upp?', o: ['Neðst í smáþörmunum', 'Í maganum', 'Í ristlinum', 'Í munninum'], x: 'Þarmafrumurnar þar hafa viðtaka fyrir innri þátt með B12.', b: 'Gu 417; RD 338' },
    { q: 'Hvað gerir innri þáttur?', o: ['Ver B12 og ber það að þarmafrumunum', 'Brýtur B12 niður', 'Geymir B12 í lifrinni', 'Flytur B12 í blóðinu'], x: 'Hann myndast í magaslímhúðinni.', b: 'Gu 417' },
    { q: 'Af hverju líða ár áður en skortur kemur fram?', o: ['Lifrin geymir mikinn forða', 'Nýrun spara vítamínið', 'Bakteríur í þörmum búa það til', 'Beinmergurinn þarf það ekki'], x: 'Forðinn er um þúsundfalt það sem þarf á dag.', b: 'Gu 417' },
    { q: 'Hvað gerist í blóðkornafári?', o: ['Innri þátt vantar', 'Of mikið B12 safnast fyrir', 'Lifrin hættir að geyma B12', 'Beinmergurinn hættir að starfa'], x: 'Ónæmiskerfið eyðir frumunum í maganum sem mynda hann.', b: 'RD 338' },
  ],
}
