import { hjarta, HJ, munnur, SMA, THVAG } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const FRE = '843 manns með MS í tveggja ára rannsókn. Annar hópurinn fékk lyfið í venjulegum skammti og hinn lyfleysu.'

export const fingolimod: Lyfjagogn = {
  id: 'fingolimod', n: 'Fingólímóð', efni: 'Fingólímóð', serheiti: ['Gilenya'], flokkur: 'heili', lina: 'MS', litur: '#ffa05a',
  virkt: 'Fingólímóðfosfat',
  ferd: [
    munnur('Hylkið er gleypt', 'Lyfið líkist fituefni sem frumur líkamans nota sem boðefni.', ['finhvorf']),
    { id: 'tharmar', n: 'Þarmar', h: 'Hægt en næstum allt', x: 'Yfir 90% komast í blóðið. Upptakan er hæg og matur breytir engu.', r: ['finhvorf'], vegur: 'tharmar', fra: 'forlyf', til: 'forlyf', lif: SMA },
    { ...hjarta(' Ensím í líkamanum festa fosfathóp á lyfið og þá verður það virkt.', ['finhvorf']), fra: 'forlyf', til: 'virkt' },
    { id: 'lifur', n: 'Lifur', h: 'Hægt niðurbrot', x: 'Ensímið CYP4F2 brýtur mest af lyfinu niður. Það helmingast á 6 til 9 dögum, svo magnið í blóðinu er að byggjast upp í einn til tvo mánuði.', r: ['finhvorf'], vegur: 'lifurslag', fra: 'virkt', til: 'ovirkt', hlut: 0.9, lif: ['lifur'] },
    { id: 'nyru', n: 'Út aftur', h: 'Mest með þvagi', x: 'Niðurbrotsefnin eru óvirk og fara aðallega út með þvagi.', r: ['finnidur'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Lyfið kveikir og svo hverfur viðtakinn', x: 'Virka lyfið sest í S1P1-viðtakann á eitilfrumum og kveikir á honum. Fruman dregur hann þá inn til sín og hefur fáa sem enga eftir á yfirborðinu.', r: ['finpdb', 'finutgangur'], an: ['Viðtaki sem vísar leiðina út', 'Boðefnið S1P er í miklu magni í blóði en litlu í eitlum. Eitilfrumur nota S1P1-viðtakann til að finna leiðina út í blóðið.', undefined, ['finleid']], smatt: 'Raunveruleg bygging S1P1-viðtakans úr mönnum með virka lyfinu, skorin í tvennt.' },
    { t: 'Eitillinn', g: 'vefur', sena: 'Eitill', horn: { fra: [1.2, 0.9, 14.5], a: [0.45, -0.25, 0] }, ked: 'eitill', h: 'Eitilfrumurnar komast ekki út', x: 'Frumurnar finna ekki lengur útganginn og bíða í eitlinum. Innan tveggja vikna eru um 24 til 30% af venjulegum fjölda eftir í blóðinu.', r: ['finfjoldi', 'finutgangur'], an: ['Stöðug umferð', 'T- og B-frumur ferðast á milli eitla, vessa og blóðs í leit að sýklum. Í MS ráðast sumar þeirra á taugarnar.', '235, 406'], lykill: [['#6fc4f0', 'Eitilfruma'], ['#7dffb0', 'S1P-viðtaki'], ['#ffa05a', 'Lyfið', { medLyfi: true }]], smatt: 'Eitillinn er teiknaður einfaldur með einn útgang. Fjöldi frumna er aðeins til að sýna muninn.' },
    { t: 'Taugin', g: 'vefur', sena: 'Myli', horn: { fra: [1.2, 0.9, 14.5], a: [0.45, -0.25, 0] }, ked: 'myli', h: 'Færri árásir', x: 'Færri eitilfrumur ná til heilans. Fólk á lyfinu fékk um 0,2 köst á ári en 0,4 á lyfleysu. Lyfið gerir ekki við mýli sem er þegar skemmt.', r: ['finfreedoms'], an: ['Árás á mýlið', 'Mýli einangrar taugasíma svo boðin berist hratt. Í MS skemmir ónæmiskerfið mýlið. Boðin hægja á sér og stöðvast jafnvel.', '235'], lykill: [['#c89a4a', 'Mýli'], ['#ffe27a', 'Taugaboð'], ['#6fc4f0', 'Eitilfruma']], smatt: 'Einfölduð mynd af einum taugasíma í miðtaugakerfinu.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    eitill: [['Eitilfruma skynjar S1P með viðtaka sínum.', 'S1P er mest í blóði og vessa.', 'Fruman eltir það út úr eitlinum.', 'Hún getur komist alla leið til heilans.'], ['Lyfið kveikir á viðtakanum.', 'Fruman dregur viðtakann inn.', 'Hún skynjar ekki lengur leiðina út.', 'Hún bíður í eitlinum.']],
    myli: [['Eitilfrumur komast úr blóði að taugasímanum.', 'Þær ráðast á mýlið.', 'Taugaboðin hægja á sér.', 'Einkenni kastsins koma fram.'], ['Fáar eitilfrumur eru í blóðinu.', 'Færri komast að taugasímanum.', 'Mýlið helst oftar heilt.', 'Köstin verða færri.']],
  },
  mark: { skra: 'fingolimod', teg: 'orvi', deyfir: true, skali: 0.72, y: 0.8, himna: 1.6, litir: ['#3f8f6e', '#174636', '#7fc4a4'], n: ['S1P1-viðtaki', [1.1, 1.3, 0.3], 60], inn: ['#ffe27a', 'cAMP'], lyf: ['Fingólímóðfosfat', -120], uti: 'Utan frumu', inni: 'Inni í eitilfrumu' },
  ahrif: [
    { id: 'heili', n: 'Heili og mæna', p: [0.3, 7.25, 0.6], hl: 90, lif: ['heili'], d: 8, m: 'Færri köst', an: { h: 'Ör í hvíta efninu', x: 'Þar sem mýli eyðist myndast örvefur. Einkennin fara eftir því hvaða taugar verða fyrir: máttleysi, dofi eða tvísýni.', b: '235' }, med: { h: 'Um helmingi færri köst', x: 'Tvær stórar rannsóknir sýndu þetta. Í annarri versnaði fötlun líka sjaldnar en í hinni var enginn munur á henni.', r: ['finfreedoms', 'finfreedoms2'] } },
    { id: 'blod', n: 'Hvít blóðkorn', p: [0.9, 1.5, 0.5], hl: 90, sv: 'aedar', d: 9, m: 'Færri í blóði', med: { h: 'Þau eru ekki horfin', x: 'Frumurnar eru lifandi en fastar í eitlunum. Þremur mánuðum eftir að lyfinu er hætt er fjöldinn í blóði orðinn um 80% af því sem var.', r: ['finfjoldi'] } },
    { id: 'hjarta', n: 'Fyrsti skammturinn', p: HJ, hl: 100, lif: ['hjarta'], d: 7, m: 'Hægari púls í nokkra tíma', an: { h: 'Hjartað hefur líka S1P-viðtaka', x: 'Þess vegna finnur hjartað fyrir lyfinu alveg eins og eitilfrumurnar.', r: ['finhjarta'] }, med: { h: 'Lægstur eftir 4 til 5 tíma', x: 'Púlsinn lækkaði um 8 slög að meðaltali eftir fyrsta skammt. Áhrifin dvína þegar viðtökunum fækkar. Þess vegna er fylgst með hjartanu fyrstu klukkustundirnar.', r: ['finfreedoms', 'finhjarta'] } },
    { id: 'haett', n: 'Eftir að hætt er', p: [0.1, 7.4, 0.7], hl: -90, lif: ['heili'], d: 8, m: 'MS getur blossað upp', med: { h: 'Frumurnar streyma aftur út', x: 'Af 46 manns sem hættu á lyfinu fengu 5 slæmt kast 4 til 16 vikum síðar. Þetta var á einni deild, svo talan er óviss.', r: ['finrebound'] } },
  ],
  auka: [
    { id: 'lifur', n: 'Hækkuð lifrargildi', p: [-0.7, 2.7, 0.7], ley: 2, lyf: 9, hopur: FRE, rh: ['finfreedoms'], h: 'Sést í blóðprufu', x: 'Ensím leka úr lifrarfrumum út í blóðið. Hér var talið þegar gildið varð þrefalt hærra en eðlilegt er. Það var algengara hjá körlum.', r: ['finfreedoms'] },
    { id: 'lungu', n: 'Berkjubólga og lungnabólga', p: [-0.55, 4.45, 0.7], ley: 6, lyf: 10, hopur: FRE, rh: ['finfreedoms'], h: 'Færri verðir á ferð', x: 'Eitilfrumur í blóði verja líka gegn sýkingum. Sýkingar voru þó jafn algengar í heildina í báðum hópum.', r: ['finfreedoms'] },
    { id: 'puls', n: 'Of hægur púls', p: HJ, ley: 1, lyf: 2, hopur: FRE, rh: ['finfreedoms'], h: 'Nær alltaf á fyrsta degi', x: 'Lyfið kveikir á viðtökum í hjartanu og hægir á því. Boðin milli gátta og slegla geta líka tafist.', r: ['finfreedoms', 'finhjarta'], yfir: 'Já, hjá öllum sem fundu fyrir einkennum gekk það yfir á sólarhring.', ry: ['finfreedoms'] },
    { id: 'auga', n: 'Bjúgur í sjónubletti', p: [0.27, 6.78, 0.85], alv: true, tala: 'Um 2 af hverjum 100', hopur: '188 manns á lyfinu hjá einni augndeild. Enginn samanburðarhópur var.', rh: ['finauga'], h: 'Vökvi safnast í miðju sjónhimnunnar', x: 'Sjónin getur orðið óskýr. Þetta kom oftast fram á fyrstu þremur mánuðunum.', r: ['finfreedoms', 'finauga'], yfir: 'Í stórri rannsókn fengu 7 bjúg, allir á stærri skammti en nú er notaður. Hjá 6 þeirra hvarf hann 1 til 6 mánuðum eftir að lyfinu var hætt.', ry: ['finfreedoms'] },
    { id: 'syking', n: 'Alvarlegar sýkingar', p: [0.9, 1.5, 0.5], alv: true, tala: '14 af 1.000 á ári', hopur: 'Fólk með MS í Svíþjóð sem lagðist inn vegna sýkingar. Á eldri sprautulyfjum voru það 9 af 1.000. Munurinn var ekki marktækur eftir leiðréttingu.', rh: ['finsyking'], h: 'Ónæmiskerfið er veikara í blóðinu', x: 'Með færri eitilfrumur á ferð er erfiðara að ráða við sumar sýkingar.', r: ['finsyking'] },
  ],
  spurn: [
    { q: 'Hvar halda eitilfrumurnar til þegar lyfið er tekið?', o: ['Í eitlunum', 'Í lifrinni', 'Í heilanum', 'Í þvaginu'], x: 'Þær finna ekki útganginn af því að viðtakinn er horfinn af yfirborðinu.', r: ['finutgangur'] },
    { q: 'Hvað skemmist í MS?', o: ['Mýli í miðtaugakerfinu', 'Vöðvafrumur', 'Liðbrjósk', 'Rauð blóðkorn'], x: 'Boðin berast þá hægar eftir taugasímunum.', b: '235' },
    { q: 'Af hverju hægir á púlsinum eftir fyrsta skammt?', o: ['Hjartað hefur líka S1P-viðtaka', 'Lyfið þynnir blóðið', 'Hjartað fær minna súrefni', 'Lyfið stöðvar öndun'], x: 'Áhrifin eru mest eftir 4 til 5 tíma og dvína svo.', r: ['finfreedoms', 'finhjarta'] },
    { q: 'Hvernig verður fingólímóð virkt?', o: ['Fosfathópur festist á það í líkamanum', 'Magasýra klýfur það', 'Það oxast í lungum', 'Bakteríur í þörmum breyta því'], x: 'Þá líkist það boðefninu S1P.', r: ['finhvorf'] },
  ],
}
