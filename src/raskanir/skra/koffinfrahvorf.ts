import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#6fa8ff', 'Adenósín, þreytuboðin'], ['#e0a45c', 'Koffín'], ['#5d5870', 'Laust sæti á viðtaka'], ['#ff6a5a', 'Höfuðverkur']]
export const koffinfrahvorf: Roskun = {
  id: 'koffinfrahvorf', n: 'Koffínfráhvörf', flokkur: 'fikn', lina: 'Höfuðverkurinn þegar kaffibollann vantar', litur: '#e0a45c', leit: 'koffín kaffi te orkudrykkir kóladrykkir gos höfuðverkur þreyta hætta að drekka kaffi koffínfíkn koffínröskun fráhvörf adenósín caffeine withdrawal caffeine use disorder', hjalp: 'lidan', tenglar: [['Svefnleysi', '#/raskanir/svefnleysi'], ['Heilinn', '#/heili'], ['Nikótínfíkn og fráhvörf', '#/raskanir/nikotinfrahvorf']],
  hvar: {
    h: 'Koffín sest í sæti þreytunnar', x: 'Heilinn mælir þreytu með efninu adenósín. Koffín sest á sömu viðtaka og felur boðin. Smelltu á stað.', b: 'Me 460, 461',
    stadir: [
      stad('framheili', 'Árveknin', { h: 'Þreytan safnast upp', x: 'Adenósín hækkar eftir því sem vakan verður lengri og dregur úr árvekni.', b: 'Me 461' }, { h: 'Þoka og syfja', x: 'Þegar koffínið hverfur kemst adenósínið aftur að. Einbeiting og orka minnka.', b: 'Go 239; Me 458', r: ['rask_kof_yfir'], vissa: 'stadfest' }, undefined, 80),
      stad('djupkjarnar', 'Drifkrafturinn', { h: 'Dópamín hvetur', x: 'Adenósín stillir hve vel dópamín nær til frumna í djúpkjörnum.', b: 'Me 461' }, { h: 'Bremsan er á', x: 'Adenósín gerir dópamínviðtaka daufari. Þá verður erfiðara að koma sér af stað.', b: 'Me 461', vissa: 'liklegt' }, undefined, -100),
      stad('hvirfill', 'Æðar heilans', { h: 'Víddin fylgir þörfinni', x: 'Adenósín víkkar æðar. Koffín kemur í veg fyrir það og æðarnar þrengjast.', b: 'Go 239', r: ['rask_kof_aedar'] }, { h: 'Víkka', x: 'Sólarhring eftir síðasta koffínið streymir blóðið hraðar um æðar heilans. Það er talin líkleg skýring á höfuðverknum.', b: 'Go 239', r: ['rask_kof_blodfl'], vissa: 'liklegt' }, undefined, -50),
      stad('hjarta', 'Blóðþrýstingurinn', { h: 'Koffín hækkar hann', x: 'Mest hjá þeim sem eru óvanir koffíni.', b: 'Me 459' }, { h: 'Þolið gengur til baka', x: 'Vani deyfir áhrifin á hjarta og öndun. Eftir hlé finnst fyrir þeim á ný.', b: 'Me 458, 459', vissa: 'liklegt' }),
    ],
  },
  bilun: {
    sena: 'Bollinn', horn: HORN, lykill: LYKILL,
    heil: { h: 'Þreytan kemur að kvöldi', x: 'Adenósín sest í sætin smátt og smátt yfir daginn og fer aftur í svefni.', b: 'Me 461', r: ['rask_kof_svefn'] },
    sjuk: { h: 'Adenósín kemst í öll sætin', x: 'Heilinn var orðinn næmari fyrir adenósíni til að vega upp á móti koffíninu. Þegar það vantar verða boðin of sterk og æðarnar víkka.', b: 'Go 239', vissa: 'liklegt' },
  },
  framvinda: {
    sena: 'Bollinn', horn: HORN, lykill: LYKILL, heiti: 'Frá fyrsta bolla að jafnvægi',
    stig: [
      { n: 'Án koffíns', h: 'Þreytan safnast upp', x: 'Adenósín er lítið að morgni og mest að kvöldi. Svefninn jafnar það.', b: 'Me 461', r: ['rask_kof_svefn'] },
      { n: 'Fyrsti bollinn', h: 'Sætið er upptekið', x: 'Koffín sest á viðtakana án þess að kveikja á þeim. Þreytan er enn til staðar en heyrist verr. Helmingurinn er farinn eftir um fjóra tíma.', b: 'Me 456, 461', r: ['rask_kof_saeti'], vissa: 'stadfest' },
      { n: 'Daglegur vani', h: 'Heilinn svarar á móti', x: 'Viðtakarnir verða næmari og þeim getur fjölgað. Þá þarf koffín til að líða eins og áður.', b: 'Go 239; Me 458', r: ['rask_kof_syfja'], vissa: 'liklegt' },
      { n: 'Eftir 12 til 24 tíma', h: 'Fyrstu merkin', x: 'Þreyta, þoka og byrjandi höfuðverkur. Oft gerist þetta fyrsta morguninn án koffíns.', b: 'Go 989', r: ['rask_kof_yfir'], vissa: 'stadfest' },
      { n: 'Annar dagurinn', h: 'Toppurinn', x: 'Einkennin eru mest 20 til 51 tíma eftir síðasta koffínið. Um helmingur fékk höfuðverk í tilraunum.', r: ['rask_kof_yfir'], vissa: 'stadfest' },
      { n: 'Eftir rúma viku', h: 'Gengið yfir', x: 'Fráhvörfin standa í 2 til 9 daga. Heilinn hefur þá stillt sig aftur.', b: 'Me 458', r: ['rask_kof_yfir'], vissa: 'stadfest' },
    ],
    smatt: 'Ferlarnir sýna tímasetninguna og eru ekki mæling. Fjöldi viðtaka og vídd æðarinnar eru ýkt til að sjást. Fjölgun viðtaka er best þekkt úr dýrarannsóknum.',
  },
  einkenni: [
    { id: 'hofud', n: 'Höfuðverkur', p: pt('ennisblad'), x: 'Algengasta einkennið. Um helmingur fær hann.', kedja: ['Koffín hélt æðunum þröngum.', 'Þegar það fer víkkar adenósín þær.'], b: 'Go 239, 989', r: ['rask_kof_yfir', 'rask_kof_blodfl'] },
    { id: 'syfja', n: 'Þreyta og syfja', p: pt('framheili'), x: 'Lítil orka, geispar og löngun til að leggja sig.', kedja: ['Adenósín kemst í sætin á ný.', 'Þreytuboðin verða sterkari en áður.'], b: 'Go 239, 989', r: ['rask_kof_yfir'] },
    { id: 'skap', n: 'Depurð og pirringur', p: pt('mandla'), x: 'Stuttur þráður og minni gleði í nokkra daga.', kedja: ['Dópamín nær verr til frumnanna.', 'Hvatning og skap dala í bili.'], b: 'Me 458, 461', r: ['rask_kof_yfir', 'rask_kof_blind'] },
    { id: 'oglatt', n: 'Ógleði og stirðleiki', p: pt('magi'), x: 'Sumum finnst eins og flensa sé að byrja.', kedja: ['Adenósínviðtakar eru víða í líkamanum.', 'Ekki er vitað nákvæmlega hvað veldur.'], b: 'Go 989', r: ['rask_kof_yfir'] },
  ],
  maeling: {
    h: 'Hvernig þetta var sannað', x: 'Fráhvörfin sjást ekki á blóðprufu. Saga og tímasetning skipta mestu, en rannsóknir sýna hvað gerist.', r: ['rask_kof_yfir'],
    lidir: [
      { id: 'saga', n: 'Hvenær var síðasti bollinn?', heil: 'Höfuðverkur óháður koffíni.', x: 'Einkenni sem byrja innan sólarhrings frá síðasta koffíni og hverfa þegar það kemur aftur benda til fráhvarfa.', b: 'Go 989; Me 458', s: 0.6 },
      { id: 'blind', n: 'Hylki sem enginn þekkir', heil: '6% fengu talsverðan höfuðverk með koffínhylki.', x: '62 tóku hylki án þess að vita hvort koffín væri í þeim. 52% fengu talsverðan höfuðverk þegar koffínið vantaði.', r: ['rask_kof_blind'], s: 0.8 },
      { id: 'omun', n: 'Ómun af æðum heilans', heil: 'Jafnt streymi.', x: 'Sólarhring eftir síðasta koffínið mældist hraðara blóðstreymi í tveimur af stóru æðum heilans.', r: ['rask_kof_blodfl'], s: 0.8 },
      { id: 'pet', n: 'Heilamynd af viðtökum', heil: 'Adenósín hefur sætin.', x: 'Koffín ryður merkiefni úr sætunum. Fólk sem fær sér kaffi oft yfir daginn gæti haft koffín í allt að helmingi þeirra.', r: ['rask_kof_saeti'], s: 0.4 },
    ],
  },
  kedja: ['Koffín sest í sæti adenósíns', 'Heilinn verður næmari fyrir adenósíni', 'Koffínið hverfur', 'Æðar víkka og þreytan skellur á'],
  lyf: [],
  inngrip: [
    { id: 'smam', n: 'Minnka smám saman', hlekkur: 2, an: 4, med: 5, h: 'Heilinn fær tíma', x: 'Í lítilli blindaðri rannsókn fékk þriðjungur einkenni þegar koffínið var tekið í einu lagi. Þau voru lítil sem engin þegar dregið var úr því í þrepum.', r: ['rask_kof_smam'], vissa: 'liklegt' },
    { id: 'koffin', n: 'Koffín aftur', hlekkur: 3, an: 4, med: 2, h: 'Einkennin hverfa, vaninn heldur áfram', x: 'Koffín sest aftur í sætin og fráhvörfin ganga til baka. Þessi léttir er stór hluti af því hvers vegna fyrsti bolli dagsins er svona góður.', b: 'Me 458', vissa: 'stadfest' },
    { id: 'svefn', n: 'Svefn', hlekkur: 3, an: 3, med: 5, h: 'Jafnar þreytuna sjálfa', x: 'Koffín felur þreytu en eyðir henni ekki. Eftir langa vöku fjölgaði lausum adenósínviðtökum í heila og góður svefn færði þá í fyrra horf.', r: ['rask_kof_svefn'], vissa: 'liklegt' },
  ],
  breytt: [
    { n: 'Ímyndun eða ekki?', adur: 'Fráhvörf af kaffi þóttu varla vera til.', nu: 'Þau koma líka fram þegar fólk veit ekki að koffínið vantar. Þau eru nú viðurkennd greining í DSM-5.', vissa: 'stadfest', b: 'Me 271', r: ['rask_kof_blind', 'rask_kof_yfir'] },
    { n: 'Er þetta fíkn?', adur: 'Vaninn var ýmist kallaður fíkn eða skaðlaus siður.', nu: 'Koffínröskun er í DSM-5 sem efni til frekari rannsókna en ekki sem greining. Flestir sem fá fráhvörf eru ekki með fíkn.', vissa: 'ovist', b: 'Me 271, 458, 459', r: ['rask_kof_roskun'] },
    { n: 'Skerpir kaffi hugann?', adur: 'Koffín gerir alla skarpari en ella.', nu: 'Deilt er um það. Hjá vönum gæti það að miklu leyti verið léttir frá fráhvörfum, en sumar rannsóknir sýna líka áhrif hjá óvönum.', vissa: 'ovist', b: 'Me 457', r: ['rask_kof_skerpa', 'rask_kof_syfja'] },
    { n: 'Bara stórneytendur?', adur: 'Aðeins þeir sem drekka mjög mikið kaffi fá fráhvörf.', nu: 'Einn bolli á dag getur dugað. Þau verða þó oftar og meiri eftir því sem neyslan er meiri.', vissa: 'stadfest', b: 'Me 458', r: ['rask_kof_yfir'] },
  ],
  spurn: [
    { q: 'Hvernig heldur koffín okkur vakandi?', o: ['Það sest á adenósínviðtaka og felur þreytuboðin', 'Það eyðir öllu adenósíni', 'Það er orka sem heilinn brennir', 'Það lokar augunum'], x: 'Koffín kveikir ekki á viðtakanum. Það situr bara í sætinu.', b: 'Me 460, 461' },
    { q: 'Hvenær eru koffínfráhvörf oftast mest?', o: ['Á öðrum degi', 'Eftir tíu mínútur', 'Eftir mánuð', 'Eftir eitt ár'], x: 'Toppurinn er 20 til 51 tíma eftir síðasta koffínið.', r: ['rask_kof_yfir'] },
    { q: 'Hvað er talin líkleg skýring á höfuðverknum?', o: ['Æðar heilans víkka', 'Heilinn stækkar', 'Koffín safnast fyrir í enninu', 'Eyrun lokast'], x: 'Adenósín víkkar æðar og koffínið er ekki lengur í veginum.', b: 'Go 239', r: ['rask_kof_blodfl'] },
    { q: 'Hvernig svarar heilinn daglegu koffíni?', o: ['Verður næmari fyrir adenósíni', 'Hættir að sofa', 'Losar sig við alla viðtaka', 'Myndar sitt eigið koffín'], x: 'Þess vegna finnst þreytan meiri en áður þegar koffínið vantar.', b: 'Go 239' },
    { q: 'Hvað segir DSM-5 um koffín?', o: ['Fráhvörf eru greining en koffínröskun þarf meiri rannsóknir', 'Allt kaffi er fíkn', 'Koffín hefur engin áhrif', 'Aðeins börn fá fráhvörf'], x: 'Koffín er eini efnaflokkurinn af níu nefndum þar sem röskunin sjálf er ekki greining.', b: 'Me 271, 459' },
  ],
  visb: ['Manneskja sem drekkur kaffi daglega fór í ferðalag og fékk ekkert kaffi.', 'Seinni daginn er hún með höfuðverk og þoku í höfðinu.', 'Hún geispar og er pirruð.', 'Verkurinn hverfur skömmu eftir kaffibolla.'],
}
