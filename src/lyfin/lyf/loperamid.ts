import { HOFUD, KVID } from '../aukaverkanir'
import { hjarta, HJ, munnur, THVAG } from '../gogn'
import type { Lyfjagogn } from '../gerd'

export const loperamid: Lyfjagogn = {
  id: 'loperamid', n: 'Lóperamíð', efni: 'Lóperamíð', serheiti: ['Imodium'], flokkur: 'melting', lina: 'Niðurgangur', litur: '#7fe0d0', stadbundid: 'Lyfið verkar í þarmaveggnum',
  ferd: [
    munnur('Hylkið er gleypt', 'Lyfið er ópíóíð, í sömu ætt og morfín. Það verkar samt nær eingöngu í þörmunum.', ['lopmor']),
    { id: 'tharmar', n: 'Þarmar', h: 'Hér á lyfið að verka', x: 'Lyfið fer inn í þarmavegginn og sest á taugafrumur þar. Dælur í þekjunni henda hluta þess aftur út í þarminn, svo lítið kemst í blóðið.', r: ['lopmor'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', hlut: 0.6, lif: ['asgorn', 'dausgorn', 'risristill', 'thverristill', 'fallristill'] },
    { id: 'lifur', n: 'Lifur', h: 'Lifrin tekur við', x: 'Tvö ensím, CYP3A4 og CYP2C8, sjá um mest af niðurbrotinu. Lyf sem hemja þau geta hækkað magn lóperamíðs í blóði mikið.', b: '396', r: ['lopcyp', 'lopmilli'], vegur: 'lifur', fra: 'virkt', til: 'ovirkt', hlut: 0.8, lif: ['lifur'] },
    hjarta(' Örlítið af lyfinu nær svona langt.'),
    { id: 'nyru', n: 'Út aftur', h: 'Helmingast á um 11 tímum', x: 'Mest er í blóðinu um 5 tímum eftir að hylki er gleypt. Aðeins um 1% af skammtinum fer óbreytt út í þvagi.', r: ['lopkin'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Taugin', g: 'vefur', sena: 'Garnataug', horn: { fra: [1.4, 0.9, 14.5], a: [0.45, -0.1, 0] }, ked: 'taug', h: 'Taugin losar minna boðefni', x: 'Lyfið sest á µ-ópíóíðviðtaka á tauginni. Þá losar hún minna asetýlkólín og vöðvinn dregst sjaldnar og veikar saman.', r: ['lopmor', 'lopyfir'], an: ['Þarmurinn hefur eigið taugakerfi', 'Taugafrumur í þarmaveggnum losa asetýlkólín á slétta vöðva. Vöðvarnir dragast saman og ýta innihaldinu áfram.', undefined, ['lopmor']], lykill: [['#ffd24a', 'Asetýlkólín'], ['#5f8fd0', 'µ-ópíóíðviðtaki'], ['#7fe0d0', 'Lyfið', { medLyfi: true }]], smatt: 'Viðtakinn er raunveruleg bygging. Lega lóperamíðs í honum er einfölduð.' },
    { t: 'Þarmurinn', g: 'vefur', sena: 'Thrystibylgja', horn: { fra: [1.6, 1.6, 14.5], a: [0.45, -0.1, 0] }, ked: 'bylgja', h: 'Innihaldið fær lengri tíma', x: [['Bylgjurnar verða hægari og vökvinn staldrar lengur við.', ['lopflaedi', 'lopibs']], ['Þarmurinn seytir líka minna vatni. Meira vatn nær að fara inn í blóðið og hægðirnar þéttast.', ['lopmor', 'lopvatn']]], an: ['Allt fer of hratt í gegn', 'Í niðurgangi þjóta þunnar hægðir áfram. Þarmurinn nær ekki að taka vatnið upp í blóðið.', '479'], lykill: [['#5fb8ff', 'Vatn'], ['#b98a4a', 'Innihald þarmsins']], smatt: 'Þarmurinn er opnaður að framan og hraðinn ýktur.' },
    { t: 'Heilinn', g: 'vefur', sena: 'Heilaveggur', horn: { fra: [1.2, 0.8, 14.5], a: [0.45, 0, 0] }, rofi: ['Morfín', 'Lóperamíð'], h: 'Dælan hendir því út', x: 'Frumur í æðavegg heilans hafa dælu sem heitir P-glýkóprótein. Hún grípur lóperamíð og skilar því í blóðið. Venjulegur skammtur slævir því hvorki verki né öndun.', r: ['lopheili', 'loppgp', 'lopmor'], an: ['Morfín kemst inn í heilann', 'Sama dæla nær aðeins litlu taki á morfíni. Það fer því inn í heilann, sest á sams konar viðtaka og dregur úr verkjum.', undefined, ['loppgp', 'opmor']], lykill: [['#c9a0ff', 'Morfín'], ['#7fe0d0', 'Lóperamíð'], ['#d8923e', 'P-glýkóprótein']], smatt: 'Dælan er raunveruleg bygging úr mönnum. Fjöldi sameinda er einfaldaður.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    taug: [['Boð kemur eftir tauginni.', 'Asetýlkólín losnar.', 'Vöðvinn dregst saman.', 'Innihaldið færist áfram.'], ['Lyfið sest á viðtaka á tauginni.', 'Fáar blöðrur losna.', 'Vöðvinn slakar á.', 'Innihaldið hægir á sér.']],
    bylgja: [['Þarmurinn seytir vatni.', 'Hraðar bylgjur ýta því áfram.', 'Lítið vatn næst til baka.', 'Hægðirnar verða þunnar.'], ['Bylgjurnar verða hægar.', 'Vatnið fer inn í blóðið.', 'Hægðirnar þéttast.']],
  },
  ahrif: [
    { id: 'ristill', n: 'Niðurgangur', p: [0.75, 1.1, 0.9], hl: 90, lif: ['risristill', 'thverristill', 'fallristill'], d: 7, m: 'Hættir fyrr', an: { h: 'Bráður niðurgangur gengur yfir', x: 'Helmingur þeirra sem fengu lyfleysu hafði fengið síðustu þunnu hægðirnar eftir 29 tíma.', r: ['lopbrad'] }, med: { h: '11,5 tímar í stað 29,4', x: 'Þetta er miðgildi tímans fram að síðustu þunnu hægðunum. Um 120 fullorðnir voru í hvorum hópi.', r: ['lopbrad'] } },
    { id: 'smagirni', n: 'Smáþarmar', p: [-0.3, 0.7, 1], hl: -90, lif: ['asgorn', 'dausgorn'], d: 7, m: 'Lengri ferðatími', an: { h: 'Rúmir 4 tímar', x: 'Svo lengi var máltíð á leið um smáþarmana hjá fólki með iðraólgu sem fékk lyfleysu.', r: ['lopibs'] }, med: { h: 'Rúmir 6 tímar', x: 'Sama fólk tók lyfið í 5 vikur. Leiðin í gegnum allan meltingarveginn lengdist úr 42 í 56 tíma.', r: ['lopibs'] } },
    { id: 'heili', n: 'Heili', p: HOFUD, hl: 90, lif: ['heili'], d: 8, m: 'Dælan heldur því úti', an: { h: 'Önnur ópíóíð ná hingað', x: 'Morfín sest á viðtaka í heila og getur hægt á öndun.', r: ['loppgp', 'lopmor'] }, med: { h: 'Nema dælan sé stöðvuð', x: 'Átta karlar tóku stóran skammt og öndunin hélst eðlileg. Þegar þeir tóku líka kínidín, sem lokar dælunni, hægði á önduninni.', r: ['lopheili'] } },
    { id: 'lyf', n: 'Önnur lyf', p: [-0.7, 2.7, 0.7], hl: -90, lif: ['lifur'], m: 'Magnið getur aukist', med: { h: 'Ensímin geta stíflast', x: 'Sveppalyfið ítrakónasól þrefaldaði næstum mesta magn lóperamíðs í blóði. Það hemur CYP3A4 og dæluna.', r: ['lopmilli'] } },
  ],
  auka: [
    { id: 'haegd', n: 'Hægðatregða', p: KVID, tala: '8 á móti 1', hopur: '219 námsmenn með niðurgang á ferðalagi. 8 sem tóku lóperamíð fengu hægðatregðu en 1 sem tók bismútlyf.', rh: ['lopferd'], h: 'Sama verkun, bara of mikil', x: 'Ef þarmarnir róast of mikið tekur ristillinn of mikið vatn úr hægðunum.', b: '479', r: ['lopmor'] },
    { id: 'born', n: 'Alvarleg áhrif hjá ungum börnum', p: KVID, alv: true, tala: '8 af 927 börnum', hopur: 'Samantekt rannsókna á börnum yngri en 12 ára. Ekkert af 764 börnum á lyfleysu varð fyrir þessu.', rh: ['lopborn'], h: 'Öll voru yngri en þriggja ára', x: 'Lömun þarma, sljóleiki og dauði eru talin saman. Alþjóðaheilbrigðismálastofnunin hefur ráðið frá lyfinu handa börnum með bráðan niðurgang.', r: ['lopborn'] },
    { id: 'hjarta', n: 'Hjartsláttartruflun', p: HJ, alv: true, tala: 'Eftir mjög stóra skammta', h: 'Jónagöng í hjartanu lokast', x: 'Í miklu magni lokar lyfið kalíum- og natríumgöngum í hjartavöðvanum. Þá raskast takturinn og fólk hefur látist.', r: ['lophjarta', 'lopmor'] },
  ],
  spurn: [
    { q: 'Á hvað sest lóperamíð í þarmaveggnum?', o: ['µ-ópíóíðviðtaka á taugafrumum', 'Insúlínviðtaka', 'Prótónudælur', 'H2-viðtaka'], x: 'Taugin losar þá minna asetýlkólín.', r: ['lopmor'] },
    { q: 'Af hverju dregur lóperamíð ekki úr verkjum eins og morfín?', o: ['P-glýkóprótein heldur því úti úr heilanum', 'Það er ekki ópíóíð', 'Það brotnar niður í munni', 'Það sest á aðra viðtaka'], x: 'Dælan er í æðavegg heilans.', r: ['lopheili'] },
    { q: 'Af hverju þéttast hægðirnar?', o: ['Innihaldið fer hægar og meira vatn næst upp', 'Lyfið drekkur í sig vatnið', 'Lyfið drepur bakteríur', 'Maginn hættir að tæmast'], x: 'Lengri tími gefur þarminum færi á að taka upp vatn. Hann seytir líka minna.', r: ['lopflaedi', 'lopmor'] },
    { q: 'Hvaða boðefni fær slétta vöðva þarmsins til að dragast saman?', o: ['Asetýlkólín', 'Dópamín', 'GABA', 'Insúlín'], x: 'Taugafrumur í þarmaveggnum losa það.', r: ['lopmor'] },
  ],
}
