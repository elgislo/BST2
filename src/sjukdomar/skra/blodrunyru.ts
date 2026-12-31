import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#e0bc5c', 'Vökvi í blöðru'], ['#a868d0', 'Fruma með tvö gölluð gen'], ['#ff8a3c', 'cAMP'], ['#40d0a0', 'ADH']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const blodrunyru: Sjukdomur = {
  id: 'blodrunyru', n: 'Blöðrunýru', flokkur: 'nyru', lina: 'Píplur í nýrunum þenjast út í hundruð vökvafylltra blaðra', litur: '#d8a84a', leit: 'blöðrunýru blöðrunýrnasjúkdómur blöðrur í nýrum arfgengur pkd adpkd polycystic kidney tolvaptan',
  hvar: {
    h: 'Bæði nýrun stækka', x: 'Blöðrur geta líka myndast í lifur, brisi og milta. Smelltu á stað.', b: '520',
    stadir: [
      { id: 'nyru', n: 'Nýru', p: [0.55, 2.35, 0.1], hl: 90, lif: ['nyru'], d: 8, m: 'Hundruð blaðra', med: { h: 'Geta orðið 4 kg hvort', x: 'Heili vefurinn klemmist á milli blaðranna og rýrnar.', b: 'Ro 543; 520' } },
      { id: 'lifur', n: 'Lifur', p: [-0.95, 2.75, 0.6], hl: -90, lif: ['lifur'], d: 9, m: 'Blöðrur hjá flestum', med: { h: 'Yfirleitt án einkenna', x: 'Segulómun fann blöðrur í lifrinni hjá 58% ungs fólks og 94% þeirra sem voru komnir yfir 35 ára. Fæstir vita af þeim.', b: 'Ro 543', r: ['bae06'] } },
      { id: 'heili', n: 'Heilaslagæðar', p: [0.05, 6.6, 0.2], hl: 90, lif: ['heili'], d: 7, m: 'Æðagúlpar hjá sumum', med: { h: 'Gúlpur getur sprungið', x: 'Bókin segir að 10–30% séu með slíkan gúlp. Í rannsókn á 355 manns voru það 12%.', b: 'Ro 543', r: ['blo_gulp'] } },
      { id: 'aedar', n: 'Æðar', p: [0.4, 1.0, 0.2], hl: -90, sv: 'aedar', d: 12, m: 'Háþrýstingur', med: { h: 'Þrýstingurinn hækkar snemma', x: 'Um 75% fá háþrýsting, oft á meðan nýrun starfa enn vel.', b: 'Ro 543', r: ['blo_yfir'] } },
    ],
  },
  bilun: {
    sena: 'Blodrunyrad', horn: HORN, lykill: LYKILL,
    heil: { h: 'Bifhárin finna rennslið', x: 'Hver píplufruma er með eitt bifhár sem svignar í straumnum. Á því sitja próteinin polycystin-1 og polycystin-2.', b: 'Ro 542–543' },
    sjuk: { h: 'Píplan þenst út í blöðru', x: 'Frumurnar fjölga sér og dæla vökva inn. Blaðran stækkar og klemmir vefinn í kring.', b: 'Ro 543', r: ['blo_yfir'] },
  },
  framvinda: {
    sena: 'Blodrunyrad', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Þröngar píplur flytja þvagið', x: 'Genin PKD1 og PKD2 geyma uppskrift að próteinunum í bifhárunum.', b: 'Ro 542–543' },
      { n: 'Annað högg', h: 'Hitt eintak gensins skemmist líka', x: 'Gallað gen erfist í allar frumur. Blaðra byrjar aðeins þar sem heila eintakið bilar, í 1–3% nýrunga.', b: 'Ro 543', r: ['blo_yfir'] },
      { n: 'Litlar blöðrur', h: 'Nýrun stækka án einkenna', x: 'Blöðrurnar sjást oft á unglingsárum. Nýrun halda uppi síuninni í mörg ár.', b: 'Ro 543', r: ['blo_yfir'] },
      { n: 'Stór nýru', h: 'Verkur í síðu og háþrýstingur', x: 'Einkenni koma sjaldan fyrr en á fertugsaldri. Þá eru nýrun orðin mjög stór.', b: 'Ro 543' },
      { n: 'Nýrnabilun', h: 'Lítið er eftir af heilum vef', x: 'Algengt er að nýrun bili um fimmtugt en það er mjög misjafnt. Sumir ná nær eðlilegri ævilengd.', b: 'Ro 544' },
    ],
    smatt: 'Skyndilegur og mjög slæmur höfuðverkur getur verið blæðing úr æðagúlpi. Þá á að hringja í 112.',
  },
  einkenni: [
    { id: 'sida', n: 'Verkur í síðu', p: [0.85, 2.2, 0.1], x: 'Oft þungi eða tog. Verkurinn getur orðið mjög sár ef blæðir inn í blöðru.', kedja: ['Nýrað þenst út.', 'Blöðrurnar stækka.', 'Frumurnar dæla vökva inn í þær.'], b: 'Ro 543', r: ['blo_yfir'] },
    { id: 'blod', n: 'Blóð í þvagi', p: [0, -1.15, 0.55], x: 'Það kemur og fer.', kedja: ['Blóð berst út í þvagið.', 'Það blæðir í blöðrunum.', 'Blöðrurnar þenjast út.'], b: 'Ro 543; 520' },
    { id: 'thryst', n: 'Háþrýstingur', p: [-1.6, 3.3, 0.1], x: 'Hann flýtir fyrir því að nýrun bili.', kedja: ['Renín hækkar blóðþrýstinginn.', 'Nýrað losar meira renín.', 'Blöðrurnar þrengja að blóðflæði nýrans.'], b: 'Ro 543', r: ['blo_yfir'] },
    { id: 'thungi', n: 'Fyrirferð í kvið', p: [0.02, 1.6, 0.7], x: 'Læknir getur oft þreifað á nýrunum í gegnum kviðinn.', kedja: ['Nýrun ná niður í mjaðmagrind.', 'Hvort nýra getur orðið 4 kg.', 'Hundruð blaðra vaxa.'], b: 'Ro 543; 520' },
  ],
  maeling: {
    h: 'Hvernig greinist það?', x: 'Myndir sýna blöðrurnar og stærð nýrnanna. Oft er vitað um sjúkdóminn í ættinni.', r: ['blo_yfir'],
    lidir: [
      { id: 'omun', n: 'Ómskoðun', heil: 'Engar blöðrur sjást.', x: 'Vökvafylltar blöðrur með sléttum vegg sjást vel á ómun.', b: 'Ro 542', r: ['blo_yfir'], s: 0.5 },
      { id: 'mri', n: 'Segulómun', heil: 'Nýrun eru lítil.', x: 'Rúmmál nýrnanna er mælt. Það segir til um hve hratt þau muni bila.', r: ['blo_yfir'], s: 0.75 },
      { id: 'gfr', n: 'Síunarhraði', heil: 'Eðlilegur.', x: 'Hann helst eðlilegur í mörg ár því nýrungarnir sem eftir eru sía meira.', r: ['blo_yfir'], s: 1 },
    ],
  },
  kedja: ['PKD-gen bilar í píplufrumu', 'Vökvi safnast í píplunni', 'Blöðrur klemma heila vefinn', 'Nýrun bila'],
  lyf: [{ id: 'lisinopril', skref: 'Ensímið', hlekkur: 3 }],
  inngrip: [
    { id: 'tolvaptan', n: 'Tolvaptan', hlekkur: 1, an: 3, med: 5, h: 'ADH nær ekki til frumunnar', x: 'Lyfið sest á V2-viðtakann svo minna cAMP myndast. Nýrun stækkuðu um 2,8% á ári í stað 5,5%. Því fylgja þorsti og mikil þvaglát og lifrarensím geta hækkað.', b: 'GG 714', r: ['blo_tolv', 'blo_yfir'] },
    { id: 'igraedsla', n: 'Ígrætt nýra', hlekkur: 3, an: 4, med: 6, h: 'Nýra úr gjafa síar blóðið', x: 'Um 10% þeirra sem eru í skilun eða með ígrætt nýra eru með blöðrunýru.', b: 'Ro 544', r: ['blo_yfir'] },
  ],
  spurn: [
    { q: 'Hvers vegna myndast blöðrur aðeins í sumum píplum?', o: ['Bæði eintök gensins þurfa að bila', 'Aðeins sumar píplur fá blóð', 'Blöðrur smitast á milli pípla', 'Gallaða genið er bara í öðru nýranu'], x: 'Annað eintakið er gallað frá fæðingu. Hitt bilar síðar í stöku frumu.', b: 'Ro 543' },
    { q: 'Hvað gerir bifhárið á píplufrumunni?', o: ['Það skynjar rennslið', 'Það ýtir þvaginu áfram', 'Það síar blóðið', 'Það tekur upp sykur'], x: 'Það svignar í straumnum og kalsíum streymir inn í frumuna.', b: 'Ro 543' },
    { q: 'Hvernig hægir tolvaptan á blöðrunum?', o: ['Það lokar viðtaka fyrir ADH', 'Það lagar genið', 'Það tæmir blöðrurnar', 'Það eykur blóðflæði til nýrna'], x: 'ADH hækkar cAMP og það knýr vöxt og vökvadælingu.', r: ['blo_yfir'] },
    { q: 'Hve margir fá háþrýsting?', o: ['Um 75%', 'Um 5%', 'Um 20%', 'Allir'], x: 'Blöðrurnar þrengja að blóðflæði nýrans svo það losar renín.', b: 'Ro 543', r: ['blo_yfir'] },
  ],
  visb: ['Ég erfist og nóg er að annað foreldrið sé með mig.', 'Ég er lengi án einkenna, stundum fram á fertugsaldur.', 'Bifhárin í píplunum mínum virka ekki.', 'Nýrun fyllast af vökvafylltum hólfum.'],
}
