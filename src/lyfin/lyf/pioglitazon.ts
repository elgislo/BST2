import { KVID, LAERI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ, munnur, SMA } from '../gogn'

const LYF = '#7fe0c0', FITA = '#ffd36a'

export const pioglitazon: Lyfjagogn = {
  id: 'pioglitazon', n: 'Píóglítazón', efni: 'Píóglítazón', serheiti: ['Actos'], flokkur: 'hormon', lina: 'Sykursýki 2', litur: LYF,
  ferd: [
    munnur('Ein tafla á dag', 'Píóglítazón er glítazón. Það eykur ekki insúlínið sjálft heldur lætur frumurnar svara því betur.', undefined),
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast á 2 til 3 tímum', x: 'Matur virðist ekki breyta upptökunni.', b: 'GG 1260', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    hjarta(' Meira en 99% af lyfinu hanga á próteinum í blóðinu.'),
    { id: 'lifur', n: 'Lifur', h: 'Ensím í lifrinni brjóta það niður', x: 'Ensímin CYP2C8 og CYP3A4 breyta lyfinu. Rífampisín hraðar niðurbrotinu en gemfíbrósíl hægir á því.', b: 'GG 1260, 1964', vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    { id: 'fita', n: 'Fituvefur', h: 'Verkar hægt', x: 'Lyfið breytir því hvaða gen eru lesin. Þess vegna tekur það 1 til 3 mánuði að ná fullum áhrifum á blóðsykurinn.', b: 'GG 1260', vegur: 'kvidur', merki: 'Fituvefur', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Lyfið kveikir á genum fitufrumunnar', x: 'Píóglítazón sest í PPARγ, viðtaka í kjarnanum. Þá víkur bælirinn og prótein sem virkja gen koma í staðinn. Gen sem stýra fitufrumum og upptöku fitusýra eru lesin.', b: 'GG 1260; RD 46, 418', an: ['Genin eru í hvíld', 'PPARγ situr á DNA með öðrum viðtaka, RXR. Án lyfs heldur hann í bæli, prótein sem slekkur á genunum.', 'GG 1260; RD 46'], lykill: [['#7ce0ff', 'RNA'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: 'Raunveruleg bygging þess hluta PPARγ úr mönnum sem heldur í lyfið (2XKW, óbirt færsla í PDB). DNA, bælir og virkjar eru einfölduð.' },
    { t: 'Fitan', g: 'vefur', sena: 'Fitan', horn: { fra: [0.8, 0.9, 14], a: [0.4, 0.05, 0] }, ked: 'fita', h: 'Fitan fer á réttan stað', x: 'Fleiri litlar fitufrumur verða til og þær draga fitusýrur úr blóðinu. Minna lendir í vöðvum og lifur, sem svara þá insúlíni betur.', b: 'GG 1260; RD 418', an: ['Fitusýrur fara á rangan stað', 'Í sykursýki 2 er mikið af fitusýrum í blóðinu. Þær safnast í vöðva og lifur, sem svara insúlíni verr fyrir vikið.', 'GG 1260; RD 418'], lykill: [[FITA, 'Fitusýrur']], smatt: 'Frumurnar eru einfaldaðar og stærðir ýktar.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: { fita: [['Mikið er af fitusýrum í blóðinu.', 'Þær safnast í vöðva og lifur.', 'Frumurnar þar svara insúlíni verr.', 'Blóðsykurinn helst hár.'], ['Lyfið kveikir á PPARγ í fitufrumum.', 'Nýjar fitufrumur verða til og taka upp fitusýrur.', 'Minna fer í vöðva og lifur.', 'Frumurnar svara insúlíni betur.']] },
  mark: { skra: 'pioglitazon', teg: 'kjarni', skali: 0.86, y: 0.95, litir: ['#6fbfa0', '#2d6a56', '#c8eedd'], n: ['PPARγ', [-1.35, 1.2, 0.5], -60], inn: ['#7ce0ff', 'RNA'], lyf: ['Píóglítazón', 60], inni: 'Kjarni fitufrumu', kol: LYF },
  ahrif: [
    { id: 'vodvar', n: 'Vöðvar', p: LAERI, hl: 80, sv: 'blettur', d: 10, m: 'Taka upp meiri sykur', an: { h: 'Vöðvarnir svara insúlíni illa', x: 'Vöðvar taka upp mest af þeim sykri sem insúlín kemur inn í frumur.', b: 'GG 1260' }, med: { h: '30 til 50% meiri upptaka', x: 'Insúlínið kemur meiri sykri inn í frumurnar. Langtímasykurinn lækkar um 0,5 til 1,4 prósentustig.', b: 'GG 1260; RD 419' } },
    { id: 'lifur', n: 'Lifur', p: [-0.6, 2.6, 0.6], hl: -90, lif: ['lifur'], m: 'Minni fita og minni sykur', an: { h: 'Lifrin býr til sykur', x: 'Þegar lifrin svarar insúlíni illa heldur hún áfram að losa sykur út í blóðið.', b: 'GG 1260' }, med: { h: 'Minni sykur frá lifrinni', x: 'Lifrin losar minna af sykri og fita í henni minnkar.', b: 'GG 1260, 1261' } },
    { id: 'aedar', n: 'Hjarta og æðar', p: HJ, hl: 90, lif: ['hjarta'], m: 'Færri áföll', an: { h: 'Æðarnar þrengjast', x: 'Insúlínviðnám og sykursýki auka hættu á hjartaáfalli og heilablóðfalli.', b: 'GG 1237, 1247' }, med: { h: 'Færri heilablóðföll og hjartaáföll', x: 'Hjá 3.876 manns með insúlínviðnám eftir heilablóðfall fengu 9 af 100 nýtt áfall á lyfinu en 12 af 100 á lyfleysu á fimm árum.', r: ['pioiris'] } },
    { id: 'fita', n: 'Fita undir húð', p: KVID, hl: -90, sv: 'blettur', d: 10, m: 'Fitan færist', an: { h: 'Fita inni í kviðnum', x: 'Fita sem safnast í kringum líffærin í kviðnum fylgir insúlínviðnámi.', b: 'GG 1260' }, med: { h: 'Meira undir húð, minna inni í kviðnum', x: 'Fitan færist úr kviðarholinu og líffærum yfir í fituvef undir húðinni.', b: 'GG 1260; RD 418' } },
  ],
  auka: [
    { id: 'bjugur', n: 'Bjúgur', p: [0.75, -7.6, 0.3], ley: 25, lyf: 36, hopur: '3.876 manns án sykursýki með insúlínviðnám eftir heilablóðfall, í fimm ár.', rh: ['pioiris'], h: 'Líkaminn heldur í vatn', x: 'Blóðvökvinn getur aukist um allt að hálfan lítra. Hættan tvöfaldast ef insúlín er tekið með.', b: 'GG 1261; RD 418', r: ['pioiris'] },
    { id: 'vigt', n: 'Þyngdaraukning yfir 4,5 kg', p: KVID, ley: 34, lyf: 52, hopur: '3.876 manns án sykursýki með insúlínviðnám eftir heilablóðfall, í fimm ár.', rh: ['pioiris'], h: 'Fita og vatn', x: 'Hluti er vatn og hluti ný fita undir húðinni. Algengast er að fólk þyngist um 2 til 4 kg á fyrsta ári.', b: 'GG 1261; RD 418', r: ['pioiris'] },
    { id: 'hjartabilun', n: 'Hjartabilun', p: HJ, alv: true, ley: 4, lyf: 6, hopur: '5.238 manns með sykursýki 2 og æðasjúkdóm, í þrjú ár. Talan er innlögn vegna hjartabilunar.', rh: ['pioproactive'], h: 'Meira vatn reynir á hjartað', x: 'Lyfið veikir ekki hjartavöðvann, en aukinn blóðvökvi getur fellt hjarta sem er veikt fyrir. Fólk með verulega hjartabilun á ekki að taka það.', b: 'GG 1261', r: ['pioproactive'] },
    { id: 'beinbrot', n: 'Beinbrot', p: [-0.72, 0.35, 0.25], alv: true, ley: 3, lyf: 5, hopur: 'Brot sem þurfti aðgerð eða innlögn. 3.876 manns í fimm ár.', rh: ['pioiris'], h: 'Stofnfrumur verða frekar fitufrumur', x: 'Talið er að PPARγ beini stofnfrumum í beinmerg frá því að verða beinfrumur. Hættan er mest hjá konum.', b: 'GG 1261', r: ['pioiris'] },
    { id: 'augu', n: 'Bjúgur í augnbotni', p: [0.1, 7.25, 0.7], tala: 'Sjaldgæft', h: 'Sjónin breytist', x: 'Þetta fylgir oftast vökvasöfnun annars staðar í líkamanum.', b: 'GG 1261' },
  ],
  spurn: [
    { q: 'Hvar sest píóglítazón?', o: ['Á PPARγ, viðtaka í kjarnanum', 'Á insúlínviðtakann í himnunni', 'Á kalíumgöng í brisinu', 'Á ensímið DPP-4'], x: 'Viðtakinn stýrir því hvaða gen eru lesin.', b: 'GG 1260; RD 418' },
    { q: 'Hvers vegna tekur það vikur að fá full áhrif?', o: ['Lyfið breytir genum og nýjar frumur þurfa að myndast', 'Það frásogast hægt', 'Lifrin þarf að virkja það', 'Það safnast í beinum'], x: 'Full áhrif koma á 1 til 3 mánuðum.', b: 'GG 1260' },
    { q: 'Hvers vegna getur lyfið gert hjartabilun verri?', o: ['Líkaminn heldur í vatn og blóðvökvinn eykst', 'Það veikir hjartavöðvann beint', 'Það hægir á hjartslætti', 'Það lokar kransæðum'], x: 'Meiri vökvi reynir á hjarta sem er veikt fyrir.', b: 'GG 1261' },
    { q: 'Hvers vegna veldur píóglítazón sjaldan blóðsykurfalli eitt og sér?', o: ['Það eykur ekki losun insúlíns', 'Það inniheldur sykur', 'Það stöðvar insúlínið', 'Það verkar aðeins á nóttunni'], x: 'Það lætur frumurnar svara insúlíni betur en kallar ekki á meira.', b: 'GG 1260' },
  ],
}
