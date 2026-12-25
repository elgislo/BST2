import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#c85048', 'Hjartavöðvafruma'], ['#6fd06a', 'Veira'], ['#6aa0e0', 'T-fruma'], ['#f0c050', 'Trópónín'], ['#d8cdb8', 'Örvefur']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const hjartavodvabolga: Sjukdomur = {
  id: 'hjartavodvabolga', n: 'Hjartavöðvabólga', flokkur: 'hjarta', lina: 'Veira og varnir líkamans særa hjartavöðvann', litur: '#d8605a', leit: 'myocarditis hjartavöðvi veirusýking trópónín hjartabilun íþróttir coxsackie dilated cardiomyopathy',
  hvar: {
    h: 'Í vöðvanum sjálfum', x: 'Bólgan er í hjartavöðvanum, ekki í æðunum eða pokanum utan um. Smelltu á stað.', b: 'Ro 401–402; 366',
    stadir: [
      { id: 'hjarta', n: 'Hjartavöðvi', p: [0.2, 3.95, 0.8], hl: 90, lif: ['hjarta'], m: 'Bólgnir blettir', an: { h: 'Sterkur vöðvi', x: 'Frumurnar eru tengdar saman og dragast saman sem ein heild.', b: 'Gu 101–102' }, med: { h: 'Blettótt bólga', x: 'Hvítfrumur safnast í bletti og vöðvafrumur deyja. Þar á milli getur vöðvinn verið heill.', b: 'Ro 402' } },
      { id: 'lungu', n: 'Lungu', p: [-0.95, 4.35, 0.45], hl: 90, lif: ['lungu'], m: 'Mæði', med: { h: 'Blóðið safnast fyrir', x: 'Dæli hjartað illa getur vökvi safnast í lungum. Milli 19 og 49% finna fyrir mæði.', b: 'Ro 402–403', r: ['hvb_jama'] } },
      { id: 'hals', n: 'Öndunarvegur', p: [0.05, 5.5, 0.6], hl: 90, sv: 'blettur', m: 'Byrjar oft hér', med: { h: 'Sýkingin á undan', x: 'Veirusýking er algengasta orsökin, til dæmis inflúensa eða kórónuveira.', b: '366; Ro 401', r: ['hvb_jama'] } },
    ],
  },
  bilun: {
    sena: 'Hjartavodvinn', horn: HORN, lykill: LYKILL,
    heil: { h: 'Frumurnar toga saman', x: 'Þræðirnir sýna hjartavöðvann stækkaðan. Þeir styttast í hverju slagi.', b: 'Gu 101–102' },
    sjuk: { h: 'Frumur deyja og slagið dofnar', x: 'Veiran skemmir sumar frumur. T-frumur ráðast svo á þær sem eru sýktar.', b: 'Ro 401' },
  },
  framvinda: {
    sena: 'Hjartavodvinn', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Taktfastur vöðvi', x: 'Allar frumurnar dragast saman í einu.', b: 'Gu 101–102' },
      { n: 'Sýking', h: 'Veira fer í vöðvann', x: 'Coxsackie-veirur eru þekktar fyrir þetta. Lyf og sjálfsofnæmi geta líka valdið bólgunni.', b: 'Ro 401', r: ['hvb_jama', 'hvb_fasar'] },
      { n: 'Bólga', h: 'Varnirnar valda líka tjóni', x: 'T-frumur drepa sýktar vöðvafrumur. Trópónín lekur úr þeim út í blóðið.', b: 'Ro 382, 401', r: ['hvb_jama', 'hvb_fasar'] },
      { n: 'Bati', h: 'Bólgan hjaðnar', x: 'Um 75% þeirra sem leggjast inn fá vægan gang. Margir ná sér alveg á nokkrum vikum.', b: 'Ro 402', r: ['hvb_jama', 'hvb_fasar'] },
      { n: 'Ör', h: 'Örvefur í stað vöðva', x: 'Hjá sumum grær vöðvinn með örvef. Hann dregst ekki saman og hjartað getur víkkað.', b: 'Ro 402', r: ['hvb_fasar'] },
    ],
    smatt: 'Þetta er sjaldgæft, um 4 til 14 af hverjum 100.000 á ári. Brjóstverkur, mæði eða yfirlið eftir veirusýkingu þarf að skoða strax.',
  },
  einkenni: [
    { id: 'verkur', n: 'Brjóstverkur', p: [0.2, 3.95, 0.95], x: 'Hann er hjá 82 til 95% fullorðinna.', kedja: ['Hjartavöðvinn er bólginn.', 'T-frumur ráðast á sýktar vöðvafrumur.', 'Veira komst í hjartavöðvann.'], b: 'Ro 401', r: ['hvb_jama'] },
    { id: 'maedi', n: 'Mæði og þreyta', p: [-0.95, 4.35, 0.6], x: 'Stundum er þetta fyrsta merkið um að hjartað dæli illa.', kedja: ['Blóð safnast fyrir í lungunum.', 'Hvert slag er veikara en áður.', 'Vöðvafrumur eru dauðar eða lamaðar.', 'Bólga er í hjartavöðvanum.'], b: 'Ro 402–403', r: ['hvb_jama'] },
    { id: 'yfirlid', n: 'Hjartsláttarónot og yfirlið', p: [0.1, 7.2, 0.7], x: 'Yfirlið er hjá 5 til 7%.', kedja: ['Of lítið blóð berst til heilans.', 'Hjartað slær óreglulega.', 'Bólgan truflar rafboðin í vöðvanum.'], b: 'Ro 402–403', r: ['hvb_jama'] },
  ],
  maeling: {
    h: 'Hvernig þekkist hún?', x: 'Einkennin líkjast hjartaáfalli. Þess vegna þarf nokkrar rannsóknir.', b: 'Ro 402–403', r: ['hvb_jama'],
    lidir: [
      { id: 'troponin', n: 'Trópónín í blóði', heil: 'Nánast ekkert mælist.', x: 'Það hækkar þegar hjartavöðvafrumur skemmast, sama hver orsökin er.', b: 'Ro 382–383', r: ['hvb_jama'], s: 0.5 },
      { id: 'linurit', n: 'Hjartalínurit', heil: 'Reglulegar bylgjur.', x: 'ST-bilið getur breyst og takturinn orðið óreglulegur.', r: ['hvb_jama'], s: 0.5 },
      { id: 'omun', n: 'Ómskoðun', heil: 'Veggirnir hreyfast jafnt.', x: 'Hún sýnir hvort hlutar af veggnum hreyfast illa eða eru bólgnir.', r: ['hvb_jama'], s: 0.5 },
      { id: 'segul', n: 'Segulómun eða vefjasýni', heil: 'Jafn vöðvi.', x: 'Segulómun sýnir bjúg og ör. Hún eða vefjasýni staðfestir greininguna.', b: 'Ro 402', r: ['hvb_jama', 'hvb_ithrott'], s: 1 },
    ],
  },
  kedja: ['Veira fer í hjartavöðvann', 'T-frumur ráðast á sýktar frumur', 'Vöðvafrumur deyja', 'Hjartað dælir verr'],
  lyf: [{ id: 'metoprolol', skref: 'Hjartað', hlekkur: 3 }, { id: 'lisinopril', skref: 'Áhrifin', hlekkur: 3 }],
  inngrip: [
    { id: 'hvild', n: 'Hvíld frá íþróttum', hlekkur: 2, an: 2, med: 3, h: 'Vöðvinn fær að jafna sig', x: 'Mælt er með að sleppa æfingum á meðan bólgan gengur yfir. Hjartað er svo metið aftur eftir 3 til 6 mánuði.', r: ['hvb_ithrott'] },
    { id: 'daela', n: 'Hjartadæla', hlekkur: 3, an: 5, med: 6, h: 'Dæla hjálpar á meðan', x: 'Milli 2 og 9% verða svo veik að blóðrásin bregst. Dæla getur þá haldið henni uppi á meðan hjartað jafnar sig.', r: ['hvb_jama'] },
  ],
  spurn: [
    { q: 'Hvað veldur oftast hjartavöðvabólgu?', o: ['Veira', 'Kólesteról', 'Blóðtappi', 'Kalk í lokum'], x: 'Lyf og sjálfsofnæmi eru sjaldnar orsökin.', b: 'Ro 401', r: ['hvb_jama'] },
    { q: 'Hvers vegna hækkar trópónín í blóði?', o: ['Það lekur úr skemmdum vöðvafrumum', 'Veiran framleiðir það', 'Lifrin býr það til í sýkingu', 'T-frumur losa það'], x: 'Trópónín er prótein í vöðvaþráðunum.', b: 'Ro 382–383' },
    { q: 'Hvað gera T-frumur í bólgunni?', o: ['Drepa sýktar hjartavöðvafrumur', 'Laga rafboðin', 'Búa til nýjar vöðvafrumur', 'Stífla kransæðar'], x: 'Varnirnar valda þannig hluta af tjóninu.', b: 'Ro 401' },
    { q: 'Hvers vegna er örvefur slæmur í hjartanu?', o: ['Hann dregst ekki saman', 'Hann framleiðir veirur', 'Hann leysist upp í blóði', 'Hann eyðir trópóníni'], x: 'Vöðvinn sem eftir er þarf að vinna meira.', b: 'Ro 402' },
  ],
  visb: ['Hún getur komið í kjölfar venjulegrar pestar.', 'Trópónín hækkar þótt æðarnar séu opnar.', 'Þá á ekki að æfa íþróttir í nokkra mánuði.', 'Bólga í hjartavöðvanum sjálfum.'],
}
