import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#ff9a2a', 'Glútenbrot'], ['#ff3a6a', 'Breytt brot'], ['#8f7cf0', 'T-fruma'], ['#c05ae0', 'Eitilfruma í þekju'], ['#ffc23a', 'Bólguboð'], ['#6fe0a0', 'Næring']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1, 1, 14], a: [0.45, 0, 0] }
export const glutenothol: Sjukdomur = {
  id: 'glutenothol', n: 'Glútenóþol', flokkur: 'melting', lina: 'Ónæmiskerfið slípar þarminn sléttan', litur: '#ffa53a', leit: 'selíak celiac coeliac glúten hveiti bygg rúgur þarmatotur niðurgangur',
  hvar: {
    h: 'Efst í smáþörmunum', x: 'Glúten kveikir á ónæmissvari í slímhúðinni. Afleiðingarnar koma fram víða. Smelltu á stað.', b: 'Ja 634; Ro 577, 578',
    stadir: [
      { id: 'gorn', n: 'Skeifugörn og ásgörn', p: [-0.2, 1.85, 0.5], hl: -90, lif: ['skeifugorn', 'asgorn'], d: 8, m: 'Hér er mest glúten', an: { h: 'Totur taka upp næringu', x: 'Fingurlaga totur gera yfirborðið margfalt stærra.', b: 'Ja 634' }, med: { h: 'Toturnar hverfa', x: 'Þá minnkar flöturinn sem tekur upp næringu.', b: 'Ro 578' } },
      { id: 'mergur', n: 'Beinmergur', p: [0.95, -2.3, 0.2], hl: 90, lif: ['beinmergur'], d: 8, m: 'Vantar járn', med: { h: 'Blóðleysi', x: 'Oftast vegna járnskorts en stundum vantar fólat eða B12.', b: 'Ro 579' } },
      { id: 'hud', n: 'Húð', p: [2.2, 1.15, 0.35], hl: 80, sv: 'blettur', d: 9, m: 'Kláði og blöðrur', med: { h: 'Blöðruútbrot', x: 'Allt að 10% fá útbrot með kláða og litlum blöðrum.', b: 'Ro 579' } },
    ],
  },
  bilun: {
    sena: 'Totur', horn: HORN, lykill: LYKILL,
    heil: { h: 'Totur drekka í sig næringu', x: 'Glúten fer í gegnum meltingarveginn án þess að ónæmiskerfið svari.', b: 'Ja 634, 636' },
    sjuk: { h: 'Toturnar eru horfnar', x: 'T-frumur svara glúteni með bólgu og þekjufrumurnar deyja. Kirtlarnir dýpka við að reyna að fylla í skörðin.', b: 'Ja 634, 635; Ro 578' },
  },
  framvinda: {
    sena: 'Totur', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Háar totur', x: 'Frumurnar á totunum melta og taka upp næringu.', b: 'Ja 634' },
      { n: 'Glúten', h: 'Brot sem meltist ekki', x: 'Ensímin ná ekki að kljúfa eitt brot úr glíadíni. Vefjatransglútamínasi breytir því í vefnum.', b: 'Ro 578; Ja 635' },
      { n: 'Ónæmissvar', h: 'T-frumur vakna', x: 'Breytta brotið passar í sameindina HLA-DQ2 eða DQ8. Þannig sjá T-frumur það.', b: 'Ro 578; Ja 635' },
      { n: 'Skemmd', h: 'Toturnar styttast', x: 'Eitilfrumur drepa þekjufrumur hraðar en nýjar þroskast.', b: 'Ro 578' },
      { n: 'Slétt slímhúð', h: 'Næringin fer fram hjá', x: 'Fáar þroskaðar frumur eru eftir til að taka hana upp.', b: 'Ro 578, 579; Ja 634' },
    ],
    smatt: 'Sumir eru með skemmdir í slímhúðinni án þess að finna fyrir neinu. Einkenni ein og sér duga ekki til greiningar.',
  },
  einkenni: [
    { id: 'nidur', n: 'Niðurgangur og uppþemba', p: [0.1, 0.9, 0.75], x: 'Algengt en ekki hjá öllum.', kedja: ['Ómelt næring situr eftir í þarminum.', 'Toturnar eru horfnar.', 'Ónæmiskerfið svarar glúteni.'], b: 'Ro 578, 579' },
    { id: 'threyta', n: 'Þreyta', p: [0.4, 7.2, 0.4], x: 'Getur verið helsta einkenni fullorðinna.', kedja: ['Blóðið ber minna súrefni.', 'Það vantar járn.', 'Skeifugörnin tekur illa upp járn.'], b: 'Ro 579' },
    { id: 'thyngd', n: 'Barn þyngist illa', p: [0.6, 2.5, 0.8], x: 'Kemur oft fram við 6 til 24 mánaða aldur.', kedja: ['Líkaminn fær of litla næringu.', 'Yfirborð þarmanna er lítið.', 'Glúten er komið í fæðuna.'], b: 'Ro 579' },
  ],
  maeling: {
    h: 'Hvernig finnst glútenóþol?', x: 'Blóðprufa og sýni úr görninni segja mest saman.', b: 'Ro 579',
    lidir: [
      { id: 'motefni', n: 'Mótefni í blóði', heil: 'Engin mótefni gegn vefjatransglútamínasa.', x: 'IgA-mótefni gegn ensíminu finnast.', b: 'Ro 579; Ja 635', s: 0.5 },
      { id: 'syni', n: 'Sýni úr skeifugörn', heil: 'Háar totur og fáar eitilfrumur.', x: 'Stuttar totur, djúpir kirtlar og margar eitilfrumur í þekjunni.', b: 'Ro 578', s: 1 },
      { id: 'gen', n: 'Vefjaflokkur', heil: 'Án DQ2 og DQ8 er glútenóþol mjög ólíklegt.', x: 'Nær allir eru með DQ2 eða DQ8. Flestir með þá gerð veikjast samt aldrei.', b: 'Ro 578, 579; Ja 634', s: 0.25 },
    ],
  },
  kedja: ['Glúten er í fæðunni', 'T-frumur svara brotinu', 'Bólgan eyðir totunum', 'Næringin nýtist illa'],
  lyf: [],
  inngrip: [
    { id: 'faedi', n: 'Glútenlaust fæði', hlekkur: 0, an: 4, med: 5, h: 'Kveikjan hverfur', x: 'Án glútens hætta T-frumurnar að svara og þarmurinn starfar aftur eðlilega. Svarið gleymist ekki, svo fæðið þarf að vera glútenlaust ævilangt.', b: 'Ja 634; Ro 578' },
  ],
  spurn: [
    { q: 'Hvað gerir vefjatransglútamínasi við glíadín?', o: ['Breytir því svo það bindist HLA-DQ2', 'Klýfur það í stakar amínósýrur', 'Flytur það út með hægðum', 'Breytir því í sykur'], x: 'Breytta brotið sést þá betur af T-frumum.', b: 'Ja 635' },
    { q: 'Hvað einkennir slímhúðina?', o: ['Stuttar totur og djúpir kirtlar', 'Háar totur og grunnir kirtlar', 'Djúpt sár í vöðvalagið', 'Þykkt lag af fitu'], x: 'Eitilfrumum í þekjunni fjölgar líka.', b: 'Ro 578' },
    { q: 'Hvers vegna veldur glútenóþol oft blóðleysi?', o: ['Járn nýtist illa úr fæðunni', 'Rauðkornin springa', 'Nýrun hætta að búa til EPO', 'Mergurinn fyllist af T-frumum'], x: 'Það vantar flötinn sem tekur járnið upp.', b: 'Ro 579' },
    { q: 'Er glútenóþol það sama og bráðaofnæmi fyrir hveiti?', o: ['Nei, IgE kemur þar ekki við sögu', 'Já, hvort tveggja er IgE-ofnæmi', 'Já, bæði losa histamín úr mastfrumum', 'Nei, glútenóþol er sýking'], x: 'T-frumur stýra svarinu í glútenóþoli.', b: 'Ja 601, 635' },
  ],
  visb: ['Manneskja er þreytt og oft með uppþembu.', 'Hún er með járnskort þótt hún borði fjölbreytt.', 'Einkennin versna af brauði og pasta.', 'Í blóði eru mótefni gegn vefjatransglútamínasa.'],
}
