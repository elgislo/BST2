import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#e58a3c', 'HIV'], ['#5f94c8', 'Hjálpar-T-fruma'], ['#ff5a6a', 'RNA veirunnar'], ['#ffd24a', 'DNA veirunnar'], ['#7fd66a', 'Aðrir sýklar']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.4, 0, 17.5], a: [0.9, -0.75, 0] }
export const hiv: Sjukdomur = {
  id: 'hiv', n: 'Alnæmi', flokkur: 'syking', iBlodi: true, lina: 'HIV eyðir hjálpar-T-frumum', litur: '#7fb4ff', leit: 'hiv aids eyðni veira cd4 t-fruma víxlriti kaposi prep ónæmisbilun',
  hvar: {
    h: 'Í ónæmiskerfinu um allan líkamann', x: 'Alnæmi er lokastig HIV-sýkingar. Veiran smitast við kynmök, með blóði og frá móður til barns. Hún smitast ekki við snertingu eða faðmlag. Smelltu á stað.', b: '424',
    stadir: [
      { id: 'eitlar', n: 'Eitlar', p: [0.5, 5.2, 0.5], hl: 90, sv: 'blettur', d: 8, m: 'Hér fjölgar veiran sér', an: { h: 'Hér eru flestar T-frumur', x: 'Meira en 90% af T-frumum líkamans eru í eitilvef.', b: 'Ro 146' }, med: { h: 'Stækkaðir eitlar', x: 'Veiran fjölgar sér hér áfram þótt fólk finni ekki fyrir neinu.', b: '424; Ro 146, 150' } },
      { id: 'tharmar', n: 'Þarmar', p: [0, 0.95, 0.75], hl: 90, lif: ['asgorn', 'dausgorn'], d: 9, m: 'T-frumur hverfa snemma', med: { h: 'Mikið af T-frumum í slímhúðinni', x: 'Margar þeirra deyja strax á fyrstu stigum sýkingarinnar. Langvinnur niðurgangur er algengur í alnæmi.', b: 'Ro 146, 151' } },
      { id: 'lungu', n: 'Lungu', p: [-0.95, 3.9, 0.45], hl: -90, lif: ['lungu'], m: 'Tækifærissýkingar', med: { h: 'Lungnabólga af völdum svepps', x: 'Sveppurinn Pneumocystis jirovecii er meinlaus flestum. Hættan er mjög mikil þegar T-frumurnar eru færri en 200.', b: 'Ro 151' } },
      { id: 'heili', n: 'Heili', p: [0.4, 7.2, 0.4], hl: 90, lif: ['heili'], m: 'Minni og sjón', med: { h: 'Veiran berst í heilann', x: 'Hún sýkir ekki taugafrumurnar sjálfar heldur ónæmisfrumur heilans. Boðefni þeirra virðast skaða taugarnar.', b: '424; Ro 149' } },
    ],
  },
  bilun: {
    sena: 'Fruma', horn: HORN, lykill: LYKILL.slice(0, 2),
    heil: { h: 'Hjálpar-T-fruman stýrir vörninni', x: 'Hún sendir boð sem virkja nær allar aðrar ónæmisfrumur, meðal annars þær sem mynda mótefni.', b: 'Ro 149' },
    sjuk: { h: 'Fruman smíðar veirur þar til hún deyr', x: 'Nýjar veirur losna svo ört að himnan gefur sig. Meira en tíu milljarðar geta orðið til á dag.', b: '424' },
  },
  framvinda: {
    sena: 'Saga', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Nóg af hjálpar-T-frumum', x: 'Þær eru á ferð um blóðið og eitlana og svara þegar sýkill berst inn.', b: 'Ro 146, 149' },
      { n: 'Smit', h: 'Veiran opnar frumuna', x: 'Próteinið gp120 festist á CD4 og svo á annan viðtaka. Við það stingst gp41 í himnuna og veiran rennur saman við frumuna.', b: 'Ro 145, 146', r: ['xiao'] },
      { n: 'RNA í DNA', h: 'Víxlriti skrifar aftur á bak', x: 'Veiran kemur með ensímið með sér. Það les RNA hennar og smíðar DNA eftir því.', b: '424; Ro 144, 146' },
      { n: 'Innlimun', h: 'Veiran felur sig í genunum', x: 'Ensímið integrasi festir DNA veirunnar í DNA frumunnar. Þar getur það legið óvirkt mánuðum eða árum saman.', b: '424; Ro 146' },
      { n: 'Nýjar veirur', h: 'Fruman verður verksmiðja', x: 'Þegar T-fruman virkjast les hún líka gen veirunnar. Próteasi klippir próteinin til og nýjar veirur losna.', b: 'Ro 145, 146' },
      { n: 'Einkennalaust', h: 'Jafntefli í mörg ár', x: 'Fyrst koma oft flensulík einkenni. Svo heldur líkaminn lengi í við veiruna með því að búa til nýjar T-frumur en þeim fækkar smám saman.', b: '424; Ro 146, 150' },
      { n: 'Alnæmi', h: 'Varnirnar bresta', x: 'Án meðferðar gerist þetta oftast eftir 7 til 10 ár. Sýklar sem gera flestum lítið valda þá alvarlegum sýkingum. Sum krabbamein verða líka algengari.', b: '424; Ro 151' },
    ],
    smatt: 'Fjöldi veira og frumna er aðeins til að sýna muninn. Veiran er í raun margfalt minni en fruman.',
  },
  einkenni: [
    { id: 'flensa', n: 'Flensulík einkenni í byrjun', p: [0.1, 7.5, 0.75], x: 'Hiti, hálsbólga, útbrot og verkir koma hjá 50–70%, oftast 2 til 4 vikum eftir smit. Þau ganga yfir.', kedja: ['Ónæmiskerfið svarar sýkingunni.', 'Mikið er af veiru í blóðinu.', 'Veiran fjölgar sér hratt áður en mótefni myndast.'], b: '424; Ro 150', r: ['moschese24'] },
    { id: 'thyngd', n: 'Þyngdartap og langvinnur hiti', p: [0.6, 2.5, 0.8], x: 'Oft með þreytu, nætursvita og niðurgangi.', kedja: ['Sýkingar ná sér á strik.', 'Hjálpar-T-frumurnar eru orðnar fáar.', 'Veiran drepur þær hraðar en nýjar myndast.'], b: '424; Ro 150' },
    { id: 'munnur', n: 'Sveppasýking í munni', p: [0.05, 6.05, 0.75], x: 'Hún kallast þruska.', kedja: ['Gersveppurinn Candida fjölgar sér í slímhúðinni.', 'T-frumur halda honum ekki lengur niðri.'], b: '424; Ro 150, 151' },
    { id: 'maedi', n: 'Mæði og hósti', p: [-0.95, 3.9, 0.6], x: 'Lungnabólga af völdum svepps er oft fyrsta alvarlega sýkingin.', kedja: ['Sveppurinn fjölgar sér í lungunum.', 'Hann hefur legið þar í dvala.', 'T-frumurnar eru orðnar færri en 200.'], b: 'Ro 151' },
  ],
  maeling: {
    h: 'Fjöldi hjálpar-T-frumna', x: 'Hann sýnir hve langt sýkingin er gengin. Mótefni í blóði sýna hvort fólk er smitað og veirumagnið sýnir hvert stefnir.', b: '424; Ro 150, 151',
    heiti: 'Hjálpar-T-frumur í blóði', eining: 'frumur í míkrólítra', min: 0, max: 1200, skref: 10, byrjun: 900,
    bil: [
      { til: 200, n: 'Alnæmi', litur: '#ff6a5a', x: 'Undir 200 er ónæmiskerfið mikið skert. Greiningin er líka gerð ef tækifærissýking kemur fyrr.', s: 1 },
      { til: 500, n: 'Vörnin veikist', litur: '#ffc45a', x: 'Fyrstu einkenni koma oft fram á þessu bili.', s: 0.834 },
      { til: 1201, n: 'Yfirleitt engin einkenni', litur: '#7fe0b0', x: 'Talan segir ekki hvort fólk er smitað. Margir með HIV eru lengi á þessu bili.', s: 0 },
    ],
  },
  kedja: ['Veiran kemst inn í T-frumu', 'RNA hennar verður að DNA', 'DNA hennar festist í DNA frumunnar', 'Nýjar veirur eru klipptar til og losna', 'Hjálpar-T-frumum fækkar'],
  lyf: [{ id: 'tenofovir', skref: 'Víxlritinn', hlekkur: 1 }, { id: 'dolutegravir', skref: 'Fruman', hlekkur: 2 }],
  inngrip: [
    { id: 'samsett', n: 'Samsett meðferð', hlekkur: 4, an: 6, med: 9, h: 'Þrjú eða fleiri lyf saman', x: 'Veiran hverfur nær alveg úr blóðinu og T-frumunum fjölgar. Bæld veira smitaðist ekki við kynmök í rannsókn á karlapörum. DNA hennar leynist samt áfram í eitilvef.', b: '425; Ja 588, 589; Ro 151, 153', r: ['dolpartner', 'dolfelur'] },
    { id: 'proteasi', n: 'Próteasahemill', hlekkur: 3, an: 4, med: 8, h: 'Skæri veirunnar stöðvast', x: 'Próteinin eru smíðuð í löngum keðjum. Séu þær ekki klipptar geta nýju veirurnar ekki sýkt aðrar frumur.', b: '425; Ro 145; Ja 588' },
  ],
  spurn: [
    { q: 'Hvaða frumum eyðir HIV helst?', o: ['Hjálpar-T-frumum', 'Rauðum blóðkornum', 'Taugafrumum', 'Daufkyrningum'], x: 'Veiran festist á CD4 á yfirborði þeirra.', b: '424; Ro 146' },
    { q: 'Hvað gerir víxlriti?', o: ['Býr til DNA eftir RNA veirunnar', 'Býr til RNA eftir DNA', 'Klippir veiruprótein', 'Opnar frumuhimnuna'], x: 'DNA veirunnar getur svo fest í DNA frumunnar.', b: '424; Ro 146' },
    { q: 'Hvenær er HIV-sýking orðin að alnæmi?', o: ['Þegar hjálpar-T-frumur eru færri en 200 í míkrólítra', 'Um leið og mótefni mælast', 'Þegar hiti fer yfir 39 °C', 'Eftir nákvæmlega 10 ár'], x: 'Greiningin er líka gerð ef tækifærissýking kemur fyrr.', b: '424; Ro 151' },
    { q: 'Af hverju lækna lyfin ekki HIV?', o: ['DNA veirunnar leynist áfram í frumum í eitilvef', 'Þau komast ekki í blóðið', 'Þau virka aðeins á bakteríur', 'Veiran lifir utan frumna'], x: 'Lyfin halda veirunni niðri en hún kemur aftur ef þeim er hætt.', b: '425; Ro 151, 153' },
    { q: 'Hvernig smitast HIV ekki?', o: ['Með faðmlagi', 'Með blóði', 'Við kynmök', 'Frá móður til barns'], x: 'Veiran þolir illa að vera utan líkamans.', b: '424' },
  ],
  visb: ['Fyrst líkist ég flensu og svo er ég hljóður í mörg ár.', 'Veiran mín skrifar RNA yfir í DNA.', 'Meinlausir sýklar verða hættulegir.', 'Hjálpar-T-frumurnar eru færri en 200.'],
}
