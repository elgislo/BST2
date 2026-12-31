import { HOFUD, KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA } from '../gogn'

const LYF = '#ff5fa8', LEU = '#c88cff', ARA = '#f0c04a', ASP = '#ff6a4a'
const SKOLI = 'Börn með astma, 6 til 14 ára, í 8 vikur. 566 á lyfinu og 566 á lyfleysu.'

export const montelukast: Lyfjagogn = {
  id: 'montelukast', n: 'Montelúkast', efni: 'Montelúkast', serheiti: ['Singulair'], flokkur: 'ondun', lina: 'Astmi og ofnæmisnefbólga', litur: LYF,
  ferd: [
    munnur('Tafla, ekki innúði', 'Flest astmalyf eru andað inn. Þetta er gleypt og fer með blóðinu til lungnanna.'),
    { id: 'tharmar', n: 'Þarmar', h: 'Um 60% komast í blóðið', x: 'Hámarkið kemur um þremur tímum eftir töfluna.', b: 'GG 1956', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Helmingast á um 5 tímum', x: 'Ensímið CYP2C8 sér um mest af niðurbrotinu. Lyf sem hindra það geta margfaldað magnið í blóði.', b: 'GG 1956', r: ['moncyp'], vegur: 'lifur', fra: 'virkt', til: 'virkt', hlut: 0.4, lif: ['lifur'] },
    hjarta(' Yfir 99% hanga á próteinum í blóðinu.'),
    { id: 'lungu', n: 'Lungu', h: 'Úr blóðinu í vöðvann', x: 'Lyfið kemur að sléttum vöðva berkjanna utan frá.', b: 'RD 377', vegur: 'lungu', fra: 'virkt', til: 'virkt', lif: ['lungu'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Lyfið lokar CysLT1', x: 'Leukótríen komast ekki að. Vöðvinn fær ekki boð um að herpast.', b: 'RD 376, 377', r: ['monbygg'], an: ['Leukótríen kveikja á viðtakanum', 'Hvít blóðkorn losa þau í astmakasti og ofnæmi. Þau herpa berkjur og auka slím.', 'RD 240, 241; GG 1052'], lykill: [[LEU, 'Leukótríen'], ['#ffe27a', 'Boð um að herpast']], smatt: [['Myndin sýnir zafírlúkast, ekki montelúkast. Engin opin bygging er til með montelúkasti, svo hér situr zafírlúkast, skylt lyf, í raunverulegum viðtaka úr mönnum.', ['monbygg']]] },
    { t: 'Berkjan', g: 'vefur', sena: 'Berkja', horn: { fra: [0.4, 0.6, 17], a: [0.2, 0.1, 0] }, h: 'Berkjan helst opnari', x: 'Slím og bjúgur minnka líka. Histamín og önnur boðefni verka áfram, svo lyfið stöðvar ekki kast sem er byrjað.', b: 'GG 1052, 1053; RD 377', an: ['Mastfruma losar boðefni', 'Leukótríen fara að berkjunni og herpa hana. Áhrifin vara lengur en af histamíni.', 'RD 241; Ja 615'], lykill: [[LEU, 'Leukótríen'], ['#ff8a5c', 'Histamín'], [LYF, 'Lyfið', { medLyfi: true }]] },
    { t: 'Aspirín', g: 'vefur', sena: 'Aspirin', horn: { fra: [1, 1, 13.5], a: [0.45, 0, 0] }, ked: 'asp', h: 'Lyfið stöðvar síðasta skrefið', x: 'Leukótríen myndast áfram en ná ekki að viðtakanum. Hjá fólki með aspirínastma fækkaði versnunum um helming á fjórum vikum.', b: 'GG 1052', r: ['monasp'], an: ['Aspirín getur kveikt astmakast', 'Það gerist hjá færri en 10% fólks með astma. Þegar COX-1 er lokað hverfur PGE2, sem heldur aftur af leukótríenum.', 'RD 375', ['monpge']], lykill: [[ARA, 'Arakídonsýra'], [ASP, 'Aspirín'], [LEU, 'Leukótríen'], ['#6fdc9a', 'PGE2'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: [['Myndin sýnir ferlið. Hún þýðir ekki að aspirín verði öruggt með lyfinu. COX-1 er úr sauðfé og 5-LOX úr mönnum.', ['monlox', 'pdb']]] },
    { t: 'Dagurinn', g: 'timi', horn: { fra: [1.4, 3.4, 18.5], a: [0, 2.6, 0] }, h: 'Verkunin endist allan sólarhringinn', hluti: 'Dagur', timi: { eining: 'klukka', max: 15.5, bil: [
      { fra: 0, x: 'Tafla er tekin klukkan 8. Lyfið er fyrirbyggjandi og er tekið daglega.', b: 'GG 1054', lysa: [{ id: 'magi', texti: 'Taflan leysist upp', hlid: 90 }] },
      { fra: 2.5, x: 'Mest er af lyfinu í blóði eftir um þrjá tíma. Á fyrsta sólarhring kom nær öll verkunin fram.', b: 'GG 1956', r: ['monreiss'], lysa: [{ id: 'lungu', texti: 'Viðtakar lokaðir', hlid: 90 }] },
      { fra: 9, x: 'Lítið er eftir í blóði að kvöldi. Vörn gegn herpingi við áreynslu mældist samt 20 til 24 tímum eftir töflu.', r: ['monleff'], lysa: [{ id: 'lungu', texti: 'Vörnin helst', hlid: 90 }] },
    ] }, smatt: 'Kúrfan er reiknuð út frá helmingunartíma og er einfölduð.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: { asp: [['Himnan losar arakídonsýru.', 'Aspirín lokar COX-1 og PGE2 hverfur.', '5-LOX býr til meira af leukótríenum.', 'Berkjan herpist.'], ['Himnan losar arakídonsýru.', 'Leukótríen myndast áfram.', 'Lyfið situr á viðtökunum.', 'Berkjan svarar minna.']] },
  mark: { skra: 'montelukast', teg: 'blokki', skali: 0.95, y: 0.3, himna: 1.5, litir: ['#8f7ad8', '#3c2c78', '#d4caf4'], n: ['CysLT1-viðtaki', [1.2, 0.2, 0.4], 60], inn: [LEU, 'Leukótríen'], ut: ['#ffe27a', 'Boð um að herpast'], lyf: ['Zafírlúkast, ekki montelúkast', -120], uti: 'Utan frumu', inni: 'Inni í vöðvafrumu' },
  ahrif: [
    { id: 'lungu', n: 'Lungu', p: [-0.75, 4.1, 0.5], hl: -90, lif: ['lungu'], m: 'Færri köst', an: { h: 'Berkjur herpast og bólgna', x: 'Leukótríen eru eitt af mörgum boðefnum í astma. Rauðkyrningar og mastfrumur losa þau.', b: 'GG 1052; RD 375' }, med: { h: 'Versnunum fækkaði um 40%', x: 'Það var borið saman við lyfleysu. Innúðasterar vörðu betur gegn versnun sem þurfti sterameðferð.', b: 'GG 1053', r: ['monann', 'moncoch'] } },
    { id: 'areynsla', n: 'Áreynsla', p: [0.15, 5.15, 0.55], hl: 90, sv: 'blettur', d: 9, m: 'Ver við hlaup', an: { h: 'Berkjur geta herpst eftir hlaup', x: 'Leukótríen eiga þátt í þeim herpingi.', b: 'RD 377' }, med: { h: 'Herpingurinn um helmingi minni', x: 'Það mældist eftir áreynslupróf hjá fólki með vægan astma sem tók lyfið í 12 vikur.', r: ['monleff'] } },
    { id: 'nef', n: 'Nef', p: [0, 6.45, 0.9], hl: -90, sv: 'blettur', d: 7, m: 'Aðeins minna kvef', an: { h: 'Slímhúðin í nefinu bólgnar', x: 'Leukótríen finnast í nefslími fólks með ofnæmisnefbólgu. Þau eiga þátt í stíflunni.', b: 'RD 241' }, med: { h: 'Lítil verkun ein og sér', x: 'Nefúði með sterum verkaði betur. Bandaríska lyfjastofnunin mælir með að prófa önnur ofnæmislyf á undan.', r: ['monnef', 'monfda'] } },
  ],
  auka: [
    { id: 'hofud', n: 'Höfuðverkur', p: HOFUD, af: 1000, ley: 12, lyf: 14, hopur: SKOLI, rh: ['monskoli'], h: 'Álíka algengur og á lyfleysu', x: 'Munurinn er svo lítill að hann getur verið tilviljun. Í rannsóknum voru aukaverkanir í heild álíka margar og á lyfleysu.', r: ['monann', 'monskoli'] },
    { id: 'ogledi', n: 'Ógleði', p: KVID, af: 1000, ley: 0, lyf: 7, hopur: SKOLI, rh: ['monskoli'], h: 'Fá börn fundu fyrir henni', x: 'Fjögur börn af 566 fengu ógleði á lyfinu en ekkert á lyfleysu.', r: ['monskoli'] },
    { id: 'gedslag', n: 'Skap, hegðun og svefn', p: [-0.3, 7.3, 0.5], alv: true, tala: 'Um 2,4 af 100 á ári', hopur: 'Sænsk börn á lyfinu, greind eða komin á lyf. Hlutfallið var jafnt hjá börnum á öðru astmalyfi.', rh: ['monsve'], h: 'Varúðin er mikil en óvissan líka', x: 'Tilkynnt hefur verið um kvíða, reiði, svefnvanda og sjálfsvígshugsanir. Bandaríska lyfjastofnunin setti því sterkustu viðvörun sína á lyfið árið 2020. Sumar stórar rannsóknir finna aukna hættu en aðrar ekki.', r: ['monfda', 'monsve', 'mondan', 'monadhd'] },
    { id: 'martrod', n: 'Martraðir', p: [0.35, 7.35, 0.45], alv: true, tala: '1.118 tilkynningar', hopur: 'Í gagnagrunni Alþjóðaheilbrigðismálastofnunarinnar til maí 2020. Tíðnin er ekki þekkt.', rh: ['monmar'], h: 'Tveir af þremur voru börn', x: 'Oftast hurfu þær þegar lyfinu var hætt. Örlítið af lyfinu kemst inn í miðtaugakerfið.', r: ['monmar', 'moncsf'] },
    { id: 'egpa', n: 'Æðabólga með rauðkyrningum', p: [-0.6, 4.3, 0.75], alv: true, tala: 'Örfá tilvik', hopur: 'Tilkynningar til lyfjaeftirlits.', rh: ['monegpa'], h: 'Óvíst hvort lyfið veldur henni', x: 'Sjúkdómurinn leggst á taugar, hjarta og nýru. Stundum kom hann fram þegar sterar voru minnkaðir og gæti þá hafa leynst undir.', b: 'GG 1053, 1054', r: ['monegpa'] },
    { id: 'lifur', n: 'Lifrarbólga', p: [-0.62, 2.9, 0.75], alv: true, tala: 'Mjög sjaldgæft', h: 'Lifrarfrumur skemmast', x: 'Gula, dökkt þvag og mikil þreyta geta verið merki um það.', b: 'GG 1053' },
    { id: 'medganga', n: 'Meðganga', p: [0, 0.6, 0.8], tala: 'Engin aukin hætta sást', hopur: '44.435 þunganir kvenna með astma. Hluti þeirra tók lyfið á fyrsta þriðjungi.', rh: ['monmed'], h: 'Fæðingargallar voru ekki algengari', x: 'Skarð í vör var aðeins algengara þegar lyfið var tekið með innúðasterum. Tilvikin voru færri en fimm.', r: ['monmed'] },
  ],
  spurn: [
    { q: 'Hvaða viðtaka lokar montelúkast?', o: ['CysLT1', 'H1', 'Beta-2', 'Múskarínviðtaka'], x: 'Leukótríenin C4, D4 og E4 verka á hann.', b: 'RD 377' },
    { q: 'Hvers vegna getur aspirín kveikt astmakast?', o: ['COX-1 lokast og leukótríenum fjölgar', 'Það sest á CysLT1', 'Það lokar beta-viðtökum', 'Það þurrkar slímhúðina'], x: 'PGE2 hverfur þegar COX-1 er lokað. Það heldur annars aftur af leukótríenum.', b: 'RD 375', r: ['monpge'] },
    { q: 'Hvers vegna er montelúkast ekki notað til að stöðva astmakast?', o: ['Það lokar aðeins fyrir eitt af mörgum boðefnum', 'Það herpir berkjur fyrst', 'Það verkar bara í nefi', 'Það kemst ekki í blóðið'], x: 'Beta-2-örvi slakar á vöðvanum sama hvaða boðefni herpir hann.', b: 'GG 1054' },
    { q: 'Hvað er rétt um montelúkast og innúðastera?', o: ['Sterarnir verja betur gegn versnun', 'Montelúkast ver betur', 'Þau verka á sama viðtakann', 'Bæði eru andað inn'], x: 'Sterar hemja marga þætti bólgunnar en montelúkast aðeins einn.', b: 'GG 1053, 1054', r: ['moncoch'] },
  ],
}
