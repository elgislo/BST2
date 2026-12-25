import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#a884ff', 'Kalíum'], ['#3ae0b8', 'Kalsíum'], ['#ff6a9a', 'Glútamat'], ['#ffe04a', 'ATP'], ['#d8884a', 'Dæla']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const heilahristingur: Sjukdomur = {
  id: 'heilahristingur', n: 'Heilahristingur', flokkur: 'heili', lina: 'Höggið sést ekki en heilinn er orkulaus', litur: '#b89af0', leit: 'concussion höfuðhögg höfuðáverki mtbi heilaáverki íþróttir minnisleysi rotaðist ógleði svimi',
  hvar: {
    h: 'Um allan heilann', x: 'Þetta er áverki á starfsemi heilans. Oftast sést ekkert á venjulegum myndum. Smelltu á stað.', b: 'Gr 893; Ro 821', r: ['hris_rai'],
    stadir: [
      { id: 'heili', n: 'Heili', p: [0.4, 7.2, 0.4], hl: 90, lif: ['heili'], m: 'Slæst til í höfuðkúpunni', an: { h: 'Heilinn flýtur', x: 'Heila- og mænuvökvi umlykur hann og dregur úr venjulegum hnykkjum.', b: 'Gu 746' }, med: { h: 'Hann stoppar seinna en höfuðið', x: 'Við snöggan hnykk eða snúning togna taugasímar. Það getur gerst án þess að neitt lendi á höfðinu.', b: 'Gr 893; Ro 820; Gu 746' } },
      { id: 'minni', n: 'Minni', p: [0.05, 6.9, 0.15], hl: -90, sv: 'blettur', d: 8, m: 'Atvikið gleymist', med: { h: 'Minningin festist ekki', x: 'Heilinn þarf ótruflaðan tíma til að festa nýjar minningar. Höggið rýfur það.', b: 'Gu 708; Ro 821' } },
      { id: 'augu', n: 'Augu og jafnvægi', p: [0.25, 6.65, 0.85], hl: 90, sv: 'blettur', d: 7, m: 'Ljósfælni og svimi', med: { h: 'Skynboðin ruglast', x: 'Birta verður óþægileg og hreyfingar geta orðið klaufalegar.', b: 'Gr 893' } },
    ],
  },
  bilun: {
    sena: 'Hristingur', horn: HORN, lykill: LYKILL,
    heil: { h: 'Jónirnar eru á réttum stað', x: 'Kalíum er mest inni í taugasímanum og kalsíum mest úti. Dælur sem ganga fyrir ATP sjá um það.', b: 'Gu 46, 53' },
    sjuk: { h: 'Þörf umfram framboð', x: 'Dælurnar reyna að laga jónirnar og þurfa mikla orku. Á sama tíma minnkar blóðflæðið.', r: ['hris_giz', 'hris_rai'] },
  },
  framvinda: {
    sena: 'Hristingur', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Fyrir högg', h: 'Þörf og orka í jafnvægi', x: 'Taugasímar og örpíplur eru heil og dælurnar vinna rólega.', b: 'Gu 53' },
      { n: 'Höggið', h: 'Símarnir teygjast', x: 'Heilinn snýst og slæst til í höfuðkúpunni. Himna símanna verður lek.', b: 'Gu 746; Ro 820', r: ['hris_giz'] },
      { n: 'Jónaflóð', h: 'Kalíum út og kalsíum inn', x: 'Glútamat losnar stjórnlaust og opnar enn fleiri göng. Þetta gerist á fyrstu mínútunum.', r: ['hris_giz', 'hris_rai'] },
      { n: 'Orkukreppa', h: 'Heilinn hægir á sér', x: 'Fyrst er brennt miklum sykri en svo dettur brennslan niður, oft í nokkra daga. Þá er heilinn viðkvæmastur fyrir öðru höggi.', r: ['hris_giz', 'hris_rai'] },
      { n: 'Bati', h: 'Jafnvægið kemst á', x: 'Börn og unglingar jafna sig oftast á 2–4 vikum. Hjá sumum vara einkennin lengur.', r: ['hris_rai'] },
    ],
    smatt: 'Margt af þessu er þekkt úr dýrarannsóknum og ferlið er ekki fullrannsakað hjá fólki. Vaxandi höfuðverkur, endurtekin uppköst, minnkandi meðvitund eða máttleysi geta bent til blæðingar og þá þarf hjálp strax.',
  },
  einkenni: [
    { id: 'hofud', n: 'Höfuðverkur', p: [0.35, 7.4, 0.5], x: 'Algengt einkenni og líkist stundum mígreni.', kedja: ['Verkjanæmar taugar við heilahimnur eru virkar.', 'Jónir og boðefni eru úr jafnvægi.', 'Heilinn varð fyrir snöggum hnykk.'], b: 'Gr 893', r: ['hris_giz'] },
    { id: 'minni', n: 'Minnisleysi', p: [0.1, 6.95, 0.2], x: 'Atvikið sjálft gleymist oft og kemur ekki aftur.', kedja: ['Minningin var ekki orðin föst.', 'Boð á milli taugafrumna rofnuðu.', 'Höggið truflaði jónirnar um allan heilann.'], b: 'Ro 821; Gu 708' },
    { id: 'svimi', n: 'Svimi og ógleði', p: [0.6, 6.6, 0], x: 'Uppköst geta fylgt.', kedja: ['Heilinn túlkar jafnvægisboð illa.', 'Boðin berast hægar og ruglast.', 'Taugasímar tognuðu.'], b: 'Gr 893', r: ['hris_giz'] },
    { id: 'einbeiting', n: 'Erfitt að einbeita sér', p: [0.25, 7.55, 0.7], x: 'Hugsunin verður hæg og fólk þreytist fljótt.', kedja: ['Taugafrumurnar spara orku.', 'Orkan dugar ekki fyrir dælurnar.', 'Blóðflæði og sykurbrennsla minnkuðu.'], r: ['hris_giz', 'hris_rai'] },
  ],
  maeling: {
    h: 'Greint eftir atvikinu og einkennum', x: 'Engin ein mæling sýnir heilahristing. Myndir eru teknar til að útiloka blæðingu.', b: 'Gr 893', r: ['hris_rai'],
    lidir: [
      { id: 'gcs', n: 'Glasgow-kvarði', heil: '15 stig: vakandi og áttaður.', x: '13–15 stig. Lægri tala bendir til alvarlegri áverka.', b: 'Gr 893', r: ['hris_rai'], s: 0.35 },
      { id: 'ts', n: 'Tölvusneiðmynd', heil: 'Eðlileg.', x: 'Líka eðlileg. Truflunin er í starfsemi frumnanna og hún sést ekki. Blæðing sæist hins vegar.', b: 'Ro 821', r: ['hris_rai'], s: 0.05 },
      { id: 'prof', n: 'Minni og jafnvægi', heil: 'Man röð orða og stendur stöðugt.', x: 'Viðbrögð og minni eru hægari en venjulega. Þetta er prófað aftur á meðan fólk jafnar sig.', b: 'Gr 893', r: ['hris_rai'], s: 0.8 },
    ],
  },
  kedja: ['Hnykkur togar í taugasíma', 'Jónir flæða og glútamat losnar', 'Orkuþörfin fer fram úr framboðinu', 'Heilinn er viðkvæmur á meðan hann jafnar sig'],
  lyf: [],
  inngrip: [
    { id: 'hvild', n: 'Stutt hvíld, svo róleg hreyfing', hlekkur: 2, an: 3, med: 5, h: 'Þörfin lækkar á meðan orkan kemur aftur', x: 'Rólegheit í 24–48 klst. draga úr álagi á frumurnar. Eftir það er létt hreyfing talin betri en löng hvíld í myrkri, svo lengi sem einkennin versna ekki.', r: ['hris_rai'] },
    { id: 'vernd', n: 'Ekkert annað högg', hlekkur: 3, an: 6, med: 4, h: 'Frumurnar fá frið til að jafna sig', x: 'Annað högg áður en jafnvægið er komið á getur valdið miklu meiri skaða. Þess vegna er enginn látinn halda áfram í leik sama dag.', r: ['hris_rai', 'hris_giz'] },
  ],
  spurn: [
    { q: 'Af hverju er tölvusneiðmynd oftast eðlileg?', o: ['Truflunin er í starfsemi frumna, ekki útliti heilans', 'Heilinn sést aldrei á slíkum myndum', 'Myndin er tekin of seint', 'Blóðið hylur skaðann'], x: 'Myndin er samt gagnleg til að útiloka blæðingu.', b: 'Ro 821', r: ['hris_rai'] },
    { q: 'Hvað flæðir út úr taugafrumunum rétt eftir höggið?', o: ['Kalíum', 'Kalsíum', 'Glúkósi', 'Insúlín'], x: 'Kalsíum fer í hina áttina, inn í frumurnar.', r: ['hris_giz', 'hris_rai'] },
    { q: 'Í hvað fer aukaorkan?', o: ['Dælur sem koma jónunum á sinn stað', 'Vöxt á nýjum heilafrumum', 'Hitamyndun í höfuðkúpunni', 'Að búa til heila- og mænuvökva'], x: 'Dælurnar ganga fyrir ATP.', b: 'Gu 53', r: ['hris_giz'] },
    { q: 'Af hverju er annað högg fljótt á eftir hættulegt?', o: ['Frumurnar eru enn orkulausar', 'Höfuðkúpan er orðin mjúk', 'Blóðið storknar ekki lengur', 'Heilinn hefur stækkað varanlega'], x: 'Þá geta frumurnar ekki varist nýju jónaflóði.', r: ['hris_giz', 'hris_rai'] },
  ],
  visb: ['Myndir af heilanum eru oftast eðlilegar.', 'Atvikið sjálft gleymist oft.', 'Þetta er algengt í snertiíþróttum.', 'Þetta kemur eftir högg eða hnykk á höfuðið.'],
}
