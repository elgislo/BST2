import type { Lyfjagogn } from '../gerd'
import { munnur } from '../gogn'

const LYF = '#f07a30'

export const retinol: Lyfjagogn = {
  id: 'retinol', n: 'A-vítamín', efni: 'Retínól (A-vítamín)', flokkur: 'melting', lina: 'Skortur á A-vítamíni', litur: LYF,
  ferd: [
    { ...munnur('Hylki', 'Retínól er fituleysanlegt vítamín úr dýraafurðum. Í grænmeti eru gul og rauð karótín sem lifrin getur breytt í A-vítamín.'), b: 'Gu 853' },
    { id: 'tharmar', n: 'Þarmar', h: 'Fer með fitunni', x: 'Vítamínið er tekið upp með fitu í smáþörmunum og fer með fituögnum, kýlómíkronum, út í blóðið og til lifrarinnar.', b: 'Go 656', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: ['dausgorn'] },
    { id: 'lifur', n: 'Lifur', h: 'Forði til margra mánaða', x: 'Lifrin geymir 50 til 80 af hverjum 100 hlutum af A-vítamíni líkamans. Forðinn getur dugað í 5 til 10 mánuði.', b: 'Go 656; Gu 852', vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'augu', n: 'Augun', p: [0.33, 6.75, 0.65], hl: 90, lif: [], d: 8, m: 'Sjónin í myrkri batnar', an: { h: 'Náttblinda', x: 'Augað þarf A-vítamín til að búa til ljósnæmu litarefnin í sjónhimnunni. Án þess sést illa í rökkri. Í miklum skorti verður glæran hörð og ógagnsæ og blinda getur orðið.', b: 'Gu 853' }, med: { h: 'Litarefnin myndast', x: 'Með A-vítamíni getur sjónhimnan aftur búið til litarefnin.', b: 'Gu 853' } },
    { id: 'thekja', n: 'Þekjan', p: [0.35, 5.3, 0.6], hl: 90, lif: ['lungu', 'barki'], m: 'Slímhúðin ver sig', an: { h: 'Sýkingar', x: 'Þekjufrumur þurfa A-vítamín til að vaxa rétt. Í skorti verða þær harðar og hreistraðar, og slímhúð í augum, öndunarvegi og þvagvegum sýkist auðveldlega.', b: 'Gu 853' }, med: { h: 'Þekjan vex eðlilega', x: 'Vítamínið hefur verið kallað vörn gegn sýkingum af þessum sökum.', b: 'Gu 853' } },
  ],
  auka: [
    { id: 'lifur', n: 'Lifrarskaði', p: [-0.6, 2.7, 0.75], alv: true, tala: 'Sjaldgæft', h: 'Eftir mikið magn lengi', x: 'Umframmagn safnast í lifrinni. Frumurnar sem geyma það stækka, þrengja að æðum lifrarinnar og geta valdið skorpulifur.', b: 'Go 656, 657', kort: 'lifur' },
    { id: 'hofud', n: 'Höfuðverkur og ógleði', p: [0.05, 7.4, 0.6], alv: true, tala: 'Sjaldgæft', h: 'Eftir mjög mikið í einu', x: 'Höfuðverkur, þrýstingur við sjóntaug, ljósfælni, uppköst og húðflögnun innan tveggja daga.', b: 'Go 657' },
    { id: 'fostur', n: 'Fósturskaði', p: [0.41, -0.14, 0.2], alv: true, tala: 'Á við þungaðar konur', h: 'Skylt efni skaðar fóstur', x: 'Ísótretínóín, skylt efni, veldur fósturgöllum og er bannað á meðgöngu.', b: 'Go 656' },
  ],
  spurn: [
    { q: 'Hvaða einkenni kemur fyrst fram í A-vítamínskorti?', o: ['Náttblinda', 'Blæðingar í tannholdi', 'Krampar', 'Roði í andliti'], x: 'Sjónhimnan þarf A-vítamín í litarefnin.', b: 'Gu 853' },
    { q: 'Hvar geymir líkaminn A-vítamín?', o: ['Í lifrinni', 'Í nýrunum', 'Í beinunum', 'Í vöðvunum'], x: 'Forðinn dugar í marga mánuði.', b: 'Go 656; Gu 852' },
  ],
}
