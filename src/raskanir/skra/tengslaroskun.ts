import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ffcf7a', 'Tengsl'], ['#8fd0ff', 'Boð barnsins'], ['#6a6480', 'Boð sem enginn svarar']]
export const tengslaroskun: Roskun = {
  id: 'tengslaroskun', n: 'Tengslaröskun barna', flokkur: 'afall', lina: 'Barnið lærði aldrei að einhver kæmi þegar það grét', litur: '#e8b88a', leit: 'svörunartengslaröskun afhömluð tengslaröskun reactive attachment disorder RAD DSED tengslavandi vanræksla tengslarof geðtengsl', hjalp: 'afall', tenglar: [['Flókin áfallastreituröskun', '#/raskanir/flokinafallastreita'], ['Aðskilnaðarkvíði', '#/raskanir/adskilnadur']],
  hvar: {
    h: 'Heili sem þroskast í samskiptum', x: 'Röskunin verður til þegar barn fær mjög litla umönnun fyrstu árin. Hún er sjaldgæf. Smelltu á stað.', r: ['rask_ten_algengi', 'rask_ten_fostur'],
    stadir: [
      stad('mandla', 'Lærir hverjum má treysta', { h: 'Róast í fangi', x: 'Barnið lærir að hættan líður hjá þegar einhver kemur.', b: 'Me 561' }, { h: 'Mældist stærri', x: 'Hjá börnum sem voru lengi á stofnun var mandlan stærri og erfiðara að stilla tilfinningar. Aðrar rannsóknir gefa ólíka mynd.', r: ['rask_ten_mandla'], vissa: 'ovist' }),
      stad('heiladingull', 'Oxýtósín', { h: 'Tengist umhyggju', x: 'Það kemur af stað mjólkurflæði og virðist styrkja tengsl hjá sumum dýrategundum.', b: 'Me 114' }, { h: 'Óljóst hjá börnum', x: 'Ekki er vitað hvort oxýtósín skiptir máli í tengslaröskun.', b: 'Me 114', vissa: 'ovist' }),
      stad('framheili', 'Hemja og stilla', { h: 'Tekur ákvarðanir og hemur', x: 'Framheilinn fær boð úr tilfinningastöðvum og vegur þau áður en við gerum eitthvað.', b: 'Me 78' }, { h: 'Athygli og hömlur', x: 'Börn sem voru meira en hálft ár á slæmri stofnun áttu oftar í vanda með athygli og ókunnuga, líka sem fullorðin.', r: ['rask_ten_aettleid'], vissa: 'stadfest' }, undefined, 60),
    ],
  },
  bilun: {
    sena: 'Thradurinn', horn: HORN, lykill: LYKILL,
    heil: { h: 'Boð og svar', x: 'Barnið kallar, einhver svarar. Þráðurinn styrkist og barnið þorir að skoða heiminn.', r: ['rask_ten_oryggi'] },
    sjuk: { h: 'Barnið hættir að kalla', x: 'Það leitar ekki huggunar og tekur varla við henni þegar hún býðst.', r: ['rask_ten_fostur'], vissa: 'stadfest' },
  },
  framvinda: {
    sena: 'Thradurinn', horn: HORN, lykill: LYKILL, heiti: 'Tvær gerðir og leiðin til baka',
    stig: [
      { n: 'Örugg tengsl', h: 'Fer út og kemur aftur', x: 'Barnið á sér örugga höfn. Þess vegna getur það farið frá henni.', r: ['rask_ten_oryggi'] },
      { n: 'Svörunartengslaröskun', h: 'Lokað og dregur sig í hlé', x: 'Barnið leitar ekki til neins þótt því líði illa. Gleði sést sjaldan.', r: ['rask_ten_fostur'], vissa: 'stadfest' },
      { n: 'Afhömluð tengslaröskun', h: 'Allir eru jafn nánir', x: 'Barnið fer með ókunnugum án þess að líta til baka.', r: ['rask_ten_fostur'], vissa: 'stadfest' },
      { n: 'Nýtt heimili', h: 'Einhver svarar alltaf', x: 'Lokaða gerðin hvarf að mestu á fósturheimili. Sú afhamlaða lagaðist hægar.', r: ['rask_ten_fostur'], vissa: 'stadfest' },
      { n: 'Síðar', h: 'Flest má laga, ekki allt', x: 'Börn sem voru skemur en sex mánuði á stofnun stóðu jafn vel og önnur. Lengri dvöl skildi eftir sig spor.', r: ['rask_ten_aettleid'], vissa: 'stadfest' },
    ],
    smatt: 'Skýringarmynd. Rannsóknirnar eru mest á börnum af rúmenskum stofnunum. Ef þú veist af barni sem er vanrækt skaltu hringja í 112.',
  },
  einkenni: [
    { id: 'huggun', n: 'Leitar ekki huggunar', p: pt('andlit'), x: 'Dettur og meiðir sig en kallar ekki á neinn.', kedja: ['Enginn hefur svarað nógu oft.', 'Barnið lærði að það borgar sig ekki að kalla.'], r: ['rask_ten_fostur'] },
    { id: 'okunnug', n: 'Of kumpánlegt', p: pt('hond'), x: 'Sest í fang á ókunnugum og fer með þeim.', kedja: ['Enginn einn varð öruggasta manneskjan.', 'Varkárni við ókunnuga þroskaðist ekki.'], r: ['rask_ten_fostur', 'rask_ten_aettleid'] },
    { id: 'tilf', n: 'Erfitt að stilla sig', p: pt('mandla'), x: 'Óútskýrður pirringur, hræðsla eða depurð.', kedja: ['Barnið kann ekki að róa sig.', 'Það lærist í samskiptum við fullorðna.'], r: ['rask_ten_mandla', 'rask_ten_fostur'] },
    { id: 'annad', n: 'Annar vandi með', p: pt('framheili'), x: 'Kvíði, depurð og hegðunarvandi eru algengari.', kedja: ['Vanræksla hefur áhrif á marga þætti þroska.', 'Því þarf að skoða barnið í heild.'], r: ['rask_ten_lidan'] },
  ],
  maeling: {
    h: 'Hvað er skoðað?', x: 'Saga um mjög slæma umönnun er forsenda. Án hennar er leitað að öðru.', r: ['rask_ten_fostur'],
    lidir: [
      { id: 'saga', n: 'Umönnun', heil: 'Einhver sem svarar.', x: 'Vanræksla, tíð skipti á umönnunaraðilum eða dvöl á stofnun.', r: ['rask_ten_fostur', 'rask_ten_algengi'], s: 0.25 },
      { id: 'horft', n: 'Horft á barnið', heil: 'Leitar til síns fólks.', x: 'Til hvers fer barnið þegar því líður illa? Hvernig er það við ókunnuga?', r: ['rask_ten_oryggi', 'rask_ten_fostur'], s: 0.5 },
      { id: 'einhverfa', n: 'Er þetta einhverfa?', heil: 'Á ekki við.', x: 'Einkenni geta líkst. Einhverfa stafar ekki af slæmri umönnun og þá er sögu um vanrækslu ekki að finna.', r: ['rask_ten_lidan', 'rask_ten_fostur'], s: 0.25 },
    ],
  },
  kedja: ['Vanræksla eða stöðug skipti á umönnun', 'Enginn svarar boðum barnsins', 'Barnið tengist engum eða öllum', 'Vandi með traust og tilfinningar'],
  lyf: [],
  inngrip: [
    { id: 'heimili', n: 'Öruggt heimili', hlekkur: 0, an: 1, med: 3, h: 'Áhrifaríkasta meðferðin', x: 'Eftir 30 mánuði í fóstri var lokaða gerðin jafn sjaldgæf og hjá börnum sem aldrei voru á stofnun.', r: ['rask_ten_fostur'], vissa: 'stadfest' },
    { id: 'snemma', n: 'Snemma', hlekkur: 1, an: 1, med: 0, h: 'Fyrir tveggja ára aldur', x: 'Börn sem fóru í fóstur fyrir tveggja ára aldur mynduðu oftar örugg tengsl.', r: ['rask_ten_oryggi'], vissa: 'liklegt' },
    { id: 'thjalfun', n: 'Stuðningur við foreldra', hlekkur: 1, an: 2, med: 3, h: 'Læra að lesa boðin', x: 'Fósturforeldrar í rannsókninni fengu ráðgjöf reglulega. Fyrirsjáanleiki og hlýja skipta mestu.', r: ['rask_ten_fostur'], vissa: 'liklegt' },
  ],
  breytt: [
    { n: 'Öll ættleidd börn', adur: 'Fósturbörn og ættleidd börn eru með tengslaröskun.', nu: 'Flest þeirra mynda góð tengsl. Í mjög fátæku hverfi voru um 1,4% barna með röskunina.', vissa: 'stadfest', r: ['rask_ten_algengi', 'rask_ten_fostur'] },
    { n: 'Of seint', adur: 'Barn sem var vanrækt nær sér aldrei.', nu: 'Mörg ná sér mjög vel á góðu heimili. Því fyrr því betra, en það er aldrei gagnslaust.', vissa: 'liklegt', r: ['rask_ten_fostur', 'rask_ten_aettleid'] },
  ],
  spurn: [
    { q: 'Hvað þarf að vera í sögu barns til að greina tengslaröskun?', o: ['Mjög slæm umönnun', 'Erfið fæðing', 'Lágur blóðsykur', 'Margir tannlæknatímar'], x: 'Án hennar er leitað að annarri skýringu.', r: ['rask_ten_fostur'] },
    { q: 'Hvor gerðin batnaði hraðar á fósturheimili?', o: ['Sú lokaða', 'Sú afhamlaða', 'Báðar jafn hratt', 'Hvorug'], x: 'Eftir 30 mánuði voru einkennin eins og hjá öðrum börnum.', r: ['rask_ten_fostur'] },
    { q: 'Hvernig hegðar barn með afhamlaða tengslaröskun sér?', o: ['Það fer með ókunnugum án þess að hika', 'Það talar aldrei', 'Það sleppir aldrei foreldri sínu', 'Það sefur allan daginn'], x: 'Varkárni við ókunnuga þroskaðist ekki.', r: ['rask_ten_fostur'] },
    { q: 'Hvað skipti mestu um horfur barna af stofnunum?', o: ['Hve lengi þau voru þar', 'Hvaða tungumál þau töluðu', 'Hæð þeirra', 'Fæðingarmánuður'], x: 'Skemur en sex mánuðir skildu lítil spor eftir.', r: ['rask_ten_aettleid'] },
  ],
  visb: ['Fjögurra ára barn dettur illa en grætur ekki.', 'Það lítur ekki einu sinni á þann sem kemur að hugga.', 'Það bjó hjá mörgum fyrstu tvö árin.', 'Eftir ár á sama heimili hleypur það loks í fangið á fósturmömmu sinni.'],
}
