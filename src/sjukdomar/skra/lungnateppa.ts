import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#bfe8ff', 'Loft'], ['#e89a94', 'Veggir lungnablaðra'], ['#d02a32', 'Blóð í háræðum'], ['#c9d06a', 'Slím'], ['#e8dcb0', 'Bólgufruma']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1, 1.2, 14], a: [0.4, 0, 0] }
export const lungnateppa: Sjukdomur = {
  id: 'lungnateppa', n: 'Langvinn lungnateppa', flokkur: 'ondun', lina: 'Loftið lokast inni', litur: '#c9d06a', leit: 'copd lungnaþemba berkjubólga reykingar emphysema bronchitis',
  hvar: {
    h: 'Tveir sjúkdómar sem fylgjast að', x: 'Langvinn berkjubólga fyllir loftvegina af slími. Lungnaþemba eyðir veggjum lungnablaðranna. Flestir hafa eitthvað af báðu. Smelltu á stað.', b: 'Ro 463, 466',
    stadir: [
      { id: 'berkjur', n: 'Berkjur', p: [0.05, 4.7, 0.5], hl: 100, lif: ['barki'], m: 'Of mikið slím', an: { h: 'Bifhár sópa', x: 'Bifhárin flytja slím og ryk upp úr loftvegunum.', b: 'Gu 517' }, med: { h: 'Slímkirtlarnir stækka', x: 'Reykur ertir berkjurnar og lamar bifhárin að hluta. Slímið safnast upp og sýkingar verða tíðari.', b: 'Ro 467; Gu 517' } },
      { id: 'lungu', n: 'Lungnablöðrur', p: [-0.95, 3.95, 0.45], hl: -80, lif: ['lungu'], m: 'Veggir hverfa', an: { h: 'Risastórt yfirborð', x: 'Súrefni fer um örþunna veggi yfir í blóðið.', b: '442' }, med: { h: 'Fáar og stórar blöðrur', x: 'Ensím frá bólgufrumum eyða teygjanlegu trefjunum. Yfirborðið minnkar og minna súrefni kemst í blóðið.', b: 'Ro 464, 465; Gu 517, 518' } },
      { id: 'hjarta', n: 'Hjarta', p: [0.3, 3.65, 0.75], hl: 100, lif: ['hjarta'], m: 'Álag á hægri hlið', med: { h: 'Þyngra að dæla til lungna', x: 'Háræðum fækkar þegar veggirnir hverfa. Þrýstingurinn í lungnaslagæðum hækkar og hægri slegill getur bilað.', b: 'Gu 518; Ro 466' } },
    ],
  },
  bilun: {
    sena: 'Lungnavefurinn', horn: HORN, lykill: LYKILL,
    heil: { h: 'Veggirnir halda loftveginum opnum', x: 'Teygjanlegar trefjar toga í litlu loftvegina. Loftið kemst óhindrað inn og út.', b: 'Ro 465' },
    sjuk: { h: 'Loftvegurinn fellur saman', x: 'Togið er horfið og slím þrengir að. Loft kemst inn en lokast inni við útöndun.', b: 'Ro 465, 467; Gu 517; 445' },
  },
  framvinda: {
    sena: 'Lungnavefurinn', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Þéttriðið net', x: 'Margar litlar blöðrur og háræðar í hverjum vegg.', b: 'Gu 518' },
      { n: 'Reykur', h: 'Slímið eykst', x: 'Hósti og slím koma fyrst. Loftið kemst enn greiðlega út.', b: 'Ro 467' },
      { n: 'Bólga', h: 'Bólgufrumur losa ensím', x: 'Elastasi klippir teygjanlegu trefjarnar. Varnarprótein ná ekki að stöðva hann.', b: 'Ro 464, 465' },
      { n: 'Lungnaþemba', h: 'Veggirnir hverfa', x: 'Blöðrur renna saman, fyrst næst loftvegunum. Skaðinn gengur ekki til baka.', b: 'Ro 463–465' },
      { n: 'Langt gengið', h: 'Loftið situr eftir', x: 'Lungun eru ofþanin. Súrefnið lækkar og koltvísýringur safnast upp í blóðinu.', b: 'Ro 466, 467; Gu 518' },
    ],
    smatt: 'Þetta gerist á mörgum árum. Þegar reykingum er hætt hægir á sjúkdómnum. Sumir fá hann ungir því þá vantar varnarpróteinið alfa-1-antitrypsín.',
  },
  einkenni: [
    { id: 'hosti', n: 'Hósti með slími', p: [0.05, 5.2, 0.4], x: 'Oft verstur á morgnana. Hósti í 3 mánuði tvö ár í röð telst langvinn berkjubólga.', kedja: ['Hóstinn losar slím sem situr fast.', 'Slímkirtlar eru stækkaðir og bifhár virka illa.', 'Reykur hefur ert loftvegina lengi.'], b: 'Ro 467; RD 379; Gu 517' },
    { id: 'maedi', n: 'Mæði', p: [-0.95, 3.95, 0.45], x: 'Fyrst við áreynslu en svo líka í hvíld.', kedja: ['Hver andardráttur kostar meiri vinnu.', 'Loftvegir falla saman við útöndun og loft situr eftir.', 'Veggirnir sem toguðu í þá eru horfnir.', 'Ensím frá bólgufrumum eyddu trefjunum.'], b: 'Gu 517, 518; Ro 465, 466' },
    { id: 'brjost', n: 'Tunnulaga brjóstkassi', p: [0.3, 3.9, 0.8], x: 'Brjóstkassinn er þaninn eins og eftir innöndun.', kedja: ['Lungun eru ofþanin.', 'Loft lokast inni í stórum blöðrum.'], b: 'Ro 466; Gu 517' },
    { id: 'blami', n: 'Blámi', p: [0, 6.3, 0.95], x: 'Varir og neglur geta orðið bláleitar.', kedja: ['Blóðið flytur of lítið súrefni.', 'Loft og blóð mætast illa í lungunum.', 'Slím stíflar og veggir hafa eyðst.'], b: 'Ro 466, 467; Gu 518' },
  ],
  maeling: {
    h: 'Hve hratt kemst loftið út?', x: 'Andað er eins hratt út og hægt er. Mælt er hve stór hluti loftsins fer á fyrstu sekúndunni. Dragðu sleðann.', b: 'Gu 517; Ro 466', heiti: 'Út á fyrstu sekúndu', eining: '%', min: 20, max: 90, skref: 1, byrjun: 80, auka: (v) => `${(4 * v / 100).toFixed(1).replace('.', ',')} lítrar af 4`,
    bil: [
      { til: 50, n: 'Mikil teppa', litur: '#ff6a5a', x: 'Guyton sýnir dæmi um teppu þar sem 47% komast út.', s: 1 },
      { til: 72, n: 'Loftið fer hægar út', litur: '#ffc45a', x: 'Loftvegirnir veita meiri mótstöðu. Bilin eru sett til skýringar og eru ekki greiningarmörk.', s: 0.5 },
      { til: 999, n: 'Venjulegt', litur: '#7fe0b0', x: 'Um 80% fara út á fyrstu sekúndunni.', s: 0 },
    ],
  },
  kedja: ['Reykur ertir loftvegina', 'Bólga og slím þrengja að', 'Sléttir vöðvar herpast', 'Ensím eyða veggjum lungnablaðra', 'Loft lokast inni'],
  lyf: [{ id: 'salbutamol', skref: 'Berklingurinn', hlekkur: 2 }, { id: 'prednisolon', skref: 'Viðtakinn', hlekkur: 1 }, { id: 'tiotropium', skref: 'Berkjan', hlekkur: 2 }],
  spurn: [
    { q: 'Hvers vegna falla litlir loftvegir saman við útöndun í lungnaþembu?', o: ['Teygjanlegu veggirnir sem toguðu í þá eru horfnir', 'Þeir fyllast af blóði', 'Þindin lamast', 'Barkinn lokast'], x: 'Veggir lungnablaðranna halda loftveginum opnum.', b: 'Ro 465' },
    { q: 'Hvað eyðir veggjum lungnablaðranna?', o: ['Ensím frá bólgufrumum', 'Magasýra', 'Mótefni gegn mýli', 'Of mikið súrefni'], x: 'Elastasi frá bólgufrumum klippir teygjanlegu trefjarnar.', b: 'Ro 464, 465' },
    { q: 'Hvað greinir langvinna lungnateppu frá astma?', o: ['Teppan gengur að mestu ekki til baka', 'Hún kemur bara á vorin', 'Hún er smitandi', 'Slím myndast aldrei'], x: 'Í astma gengur þrengingin að mestu til baka á milli kasta.', b: 'Ro 463' },
    { q: 'Hvers vegna getur hægri slegill bilað?', o: ['Færri háræðar hækka þrýsting í lungnaslagæðum', 'Kransæðarnar hverfa', 'Blóðið þynnist', 'Slím fer í hjartað'], x: 'Slegillinn þarf þá að dæla á móti meiri mótstöðu.', b: 'Gu 518; Ro 466' },
  ],
  visb: ['Manneskja hóstar upp slími á hverjum morgni.', 'Hún hefur reykt í áratugi.', 'Hún er lengi að anda frá sér og brjóstkassinn er þaninn.', 'Veggir lungnablaðranna hafa eyðst.'],
}
