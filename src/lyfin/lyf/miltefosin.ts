import { KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA } from '../gogn'

const LYF = '#ffcf8a'
const MILTA: [number, number, number] = [0.95, 2.75, 0.2]

export const miltefosin: Lyfjagogn = {
  id: 'miltefosin', n: 'Miltefósín', efni: 'Miltefósín', flokkur: 'syking', lina: 'Leishmania', litur: LYF,
  ferd: [
    { ...munnur('Hylki', 'Fyrsta Leishmania-lyfið sem tekið er inn. Það var upphaflega þróað sem krabbameinslyf.'), b: '462; GG 1430, 1431' },
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast vel', x: 'Lyfið frásogast vel og dreifist um allan líkamann.', b: 'GG 1431', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { ...hjarta(' Það helmingast á um viku og er vikum saman að hverfa alveg.'), b: '367; GG 1431' },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'milta', n: 'Milta', p: MILTA, hl: 90, lif: ['milta'], m: '94 af 100 læknuðust', an: { h: 'Leishmania í innri líffærum', x: 'Sandflugur bera sníkjudýrið. Það býr inni í átfrumum, skiptir sér þar og sýkir fleiri. Sýkingin sest í innri líffæri, svo sem miltað, og dregur nær alla til dauða án meðferðar.', b: 'GG 1423', r: ['miltind'] }, med: { h: 'Töflur jafngóðar og sprautur', x: 'Í Indlandi fengu 299 manns miltefósín og 99 amfóterisín B í æð. Hálfu ári síðar voru 94 af 100 læknaðir á miltefósíni og 97 af 100 á amfóterisíni.', r: ['miltind'] } },
    { id: 'frumur', n: 'Átfrumur', p: [-0.6, 2.7, 0.75], hl: -90, lif: ['lifur'], m: 'Himna sníkjudýrsins raskast', an: { h: 'Felur sig í átfrumum', x: 'Sníkjudýrið lifir inni í átfrumum, sem eiga annars að eyða sýklum.', b: 'GG 1423' }, med: { h: 'Fituefnin í himnunni', x: 'Lyfið líkist fituefnum í frumuhimnum. Talið er að það trufli fituefni og boðleiðir sníkjudýrsins. Nákvæmur gangur er ekki þekktur.', b: 'GG 1431' } },
    { id: 'hud', n: 'Húð', p: [2.1, 0.2, 0.5], hl: -70, sv: 'blettur', d: 8, m: 'Sár í húð gróa', an: { h: 'Sár í húð', x: 'Aðrar tegundir valda sárum í húð. Þau gróa oft sjálf á mánuðum en geta skilið eftir ör.', b: 'GG 1423' }, med: { h: 'Fer eftir tegund', x: 'Í Kólumbíu greru sárin hjá 84 til 91 af 100, á móti 37 af 100 á lyfleysu. Gegn annarri tegund í Gvatemala verkaði lyfið miklu verr.', b: 'GG 1431' } },
  ],
  auka: [
    { id: 'magi', n: 'Uppköst og niðurgangur', p: KVID, tala: 'Uppköst 38, niðurgangur 20 af 100', hopur: '299 manns á miltefósíni', rh: ['miltind'], h: 'Stóð oftast í einn til tvo daga', x: 'Þetta gengur yfir þegar lyfinu er hætt.', b: 'GG 1431', r: ['miltind'] },
    { id: 'fostur', n: 'Fóstur', p: [-0.1, -0.1, 0.25], alv: true, tala: 'Skaðar fóstur', h: 'Ekki gefið á meðgöngu', x: 'Lyfið veldur fósturskaða. Konur nota getnaðarvörn meðan á meðferð stendur og í minnst tvo mánuði á eftir, því lyfið er lengi að fara.', b: 'GG 1431' },
    { id: 'lifur', n: 'Lifur og nýru', p: [-0.6, 2.7, 0.75], tala: 'Gengur til baka', h: 'Gildi hækka í blóði', x: 'Lifrarensím og kreatínín geta hækkað. Það lagast fljótt þegar lyfinu er hætt.', b: 'GG 1431' },
  ],
  spurn: [
    { q: 'Hvað gerir miltefósín sérstakt meðal Leishmania-lyfja?', o: ['Það er tekið inn', 'Það er gefið í mænu', 'Það drepur sandflugur', 'Það er bóluefni'], x: 'Hin þurfti að gefa með sprautu.', b: 'GG 1430, 1431' },
    { q: 'Hvers vegna þarf getnaðarvörn í tvo mánuði eftir meðferð?', o: ['Lyfið skaðar fóstur og er lengi að fara', 'Það dregur úr frjósemi til frambúðar', 'Það veikir getnaðarvarnapillu', 'Það berst í sæði'], x: 'Lyfið helmingast á um viku og síðustu leifarnar enn hægar.', b: 'GG 1431' },
    { q: 'Hvar býr Leishmania í líkamanum?', o: ['Inni í átfrumum', 'Í rauðum blóðkornum', 'Í þarmaholi', 'Í taugafrumum'], x: 'Það skiptir sér þar og sýkir fleiri átfrumur.', b: 'GG 1423' },
  ],
}
