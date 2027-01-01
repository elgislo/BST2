import { hjarta, HJ, munnur, SMA } from '../gogn'
import { KVID, LAERI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'

export const atorvastatin: Lyfjagogn = {
  id: 'atorvastatin', n: 'Atorvastatín', efni: 'Atorvastatín', serheiti: ['Lipitor'], flokkur: 'hjarta', lina: 'Kólesteról í blóði', litur: '#ffb14a',
  systur: [['Rósuvastatín', 'Simvastatín', 'Pravastatín', 'Flúvastatín', 'Lóvastatín'], 'RD 314; GG 109'],
  ferd: [
    munnur('Taflan er gleypt', 'Vélindað ýtir töflunni niður í maga með bylgjusamdrætti.'),
    { id: 'tharmar', n: 'Þarmar', h: 'Allt frásogast, ekki allt kemst áfram', x: 'Atorvastatín frásogast nær allt úr þörmunum. En ensímið CYP3A4 er líka í þarmaveggnum og brýtur hluta lyfsins niður strax þar.', r: ['lennernas'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Lyfið er komið á áfangastað', x: 'Portæðin ber lyfið beint til lifrar. Flutningsprótein draga það inn í lifrarfrumurnar og þar verkar það. Lifrin brýtur líka mikið niður. Aðeins 12 til 14% af skammtinum komast áfram út í blóðrásina.', b: '396', r: ['lennernas', 'zubiaur'], vegur: 'lifur', fra: 'virkt', til: 'ovirkt', hlut: 0.86, lif: ['lifur'] },
    hjarta(' Yfir 98% af atorvastatíni hanga á próteinum í blóðinu.', ['lennernas']),
    { id: 'gall', n: 'Út með galli', h: 'Út með galli, ekki þvagi', x: 'Lifrin skilar lyfinu og niðurbrotsefnum þess út í gall. Gallið rennur í skeifugörn og lyfið fer út með hægðum. Innan við 1% fer út með þvagi. Helmingunartíminn mælist 7 til 14 tímar.', r: ['lennernas', 'zubiaur'], vegur: 'gall', fra: 'ovirkt', til: 'ovirkt', lif: ['lifur', 'skeifugorn'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ensímið', g: 'mark', h: 'Lyfið situr í sætinu', x: 'Atorvastatín sest þar sem HMG-CoA á að bindast. Hráefnið kemst ekki að og ensímið stöðvast. Þá verður minna til af kólesteróli.', r: ['istvan', 'corsetti'], an: ['Hér byrjar kólesterólið', 'Ensímið HMG-CoA-redúktasi breytir HMG-CoA í mevalónat. Fruman smíðar svo kólesteról úr því. Þetta skref ræður hraðanum.', undefined, ['istvan', 'corsetti']], lykill: [['#8fd0ff', 'HMG-CoA'], ['#ffd84a', 'Mevalónat']], smatt: 'Raunveruleg bygging ensímsins úr mönnum, skorin í tvennt.' },
    { t: 'Lifrarfruman', g: 'vefur', sena: 'Ldl', horn: { fra: [1.2, 1.6, 15.5], a: [0.4, -0.45, 0] }, ked: 'ldl', h: 'Lifrin sækir LDL úr blóðinu', x: 'Lyfið tekur ekki kólesteról úr blóðinu sjálft. Það fær lifrina til að gera það.', r: ['corsetti'], an: ['LDL ber kólesterólið um blóðið', 'LDL er fitukorn sem flytur um 75% af öllu kólesteróli í blóði. Frumur þurfa kólesteról í himnur sínar.', '491'], smatt: 'Fjöldi viðtaka og korna á myndinni er einfaldaður.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: { ldl: [['Lifrarfruman býr til sitt eigið kólesteról.', 'Hún þarf þá fáa LDL-viðtaka.', 'LDL er lengi á ferð í blóðinu.'], ['Lyfið stöðvar ensímið og fruman býr til minna kólesteról.', 'Hún setur fleiri LDL-viðtaka á yfirborðið.', 'Viðtakarnir grípa LDL og draga það inn.', 'LDL í blóðinu lækkar.']] },
  mark: { skra: 'atorvastatin', teg: 'ensim', skali: 1.04, litir: ['#6fa86a', '#2f5e3a', '#b9d8a8'], n: ['HMG-CoA-redúktasi', [1.75, 1.75, 0.4], 50], inn: ['#8fd0ff', 'HMG-CoA'], ut: ['#ffd84a', 'Mevalónat'], lyf: ['Atorvastatín', -120], fra: [-2.9, 1.9, 0.8], til: [3.2, 0.2, 0.9] },
  ahrif: [
    { id: 'lifur', n: 'Lifur', p: [-0.85, 2.75, 0.6], hl: -90, lif: ['lifur'], m: 'Fleiri LDL-viðtakar', an: { h: 'Lifrin býr til kólesteról', x: 'Lifrin býr til kólesteról og notar það meðal annars í gallsölt.', b: '470, 491' }, med: { h: 'Lifrin grípur meira LDL', x: 'Lifrarfruman býr til minna kólesteról. Hún setur þá fleiri LDL-viðtaka á yfirborðið og sækir kólesterólið í blóðið.', r: ['corsetti'] } },
    { id: 'aedar', n: 'Æðar', p: [-0.35, 4.75, 0.1], hl: -90, sv: 'aedar', d: 11, m: 'Minna LDL í blóði', an: { h: 'Þegar LDL er of mikið', x: 'Of mikið LDL skilur kólesteról eftir í veggjum slagæða. Þar myndast fituskellur.', b: '492' }, med: { h: 'Minna sest í æðaveggina', x: 'LDL í blóðinu lækkar. Þá er minna til að búa til skellur úr.', b: '492', r: ['corsetti'] } },
    { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 110, lif: ['hjarta'], m: 'Færri áföll', an: { h: 'Kransæðarnar næra hjartað', x: 'Skellur í kransæðum minnka blóðflæði til hjartavöðvans. Ef blóðtappi lokar æðinni verður hjartaáfall.', b: '355, 356' }, med: { h: 'Færri hjarta- og æðaáföll', x: 'Í samantekt margra rannsókna fækkaði stórum hjarta- og æðaáföllum um 21% fyrir hverja 1 mmól/l lækkun á LDL.', r: ['sivash'] } },
    { id: 'vodvar', n: 'Vöðvar', p: [0.85, -1.9, 0.35], hl: 80, sv: 'blettur', d: 10, m: 'Stundum vöðvaverkir', med: { h: 'Vöðvaverkir eru sjaldnar af lyfinu en margir halda', x: 'Í stórri samantekt ollu statín um 11 fleiri tilkynningum um vöðvaverki eða máttleysi á hverja 1000 á fyrsta ári. Eftir það var munurinn lítill sem enginn. Alvarleg vöðvaskemmd er mjög sjaldgæf.', r: ['reith', 'sivash'] } },
  ],
  auka: [
    { id: 'vodvar', n: 'Vöðvaverkir', p: LAERI, ley: 5, lyf: 4, hopur: '2.838 með sykursýki 2, í tæp 4 ár.', rh: ['newman08'], h: 'Verkirnir eru sjaldnast af lyfinu', x: 'Hér voru vöðvaverkir álíka algengir á gervilyfi. Stærsta samantektin fann um 11 fleiri tilfelli á hverja 1.000 á fyrsta ári. Svo lítill munur sést ekki á 100 manns.', r: ['newman08', 'reith'], yfir: 'Eftir fyrsta árið var munurinn á lyfi og lyfleysu lítill sem enginn.', ry: ['reith'] },
    { id: 'melting', n: 'Melting', p: KVID, ley: 10, lyf: 9, hopur: '2.838 með sykursýki 2, í tæp 4 ár. Aðeins það sem læknar töldu geta tengst lyfinu.', rh: ['newman08'], h: 'Enginn munur á maga og þörmum', x: 'Óþægindi í meltingarvegi voru algengasta kvörtunin í báðum hópum. Lyfið bætti engu við þau.', r: ['newman08'] },
    { id: 'skemmd', n: 'Vöðvaskemmd', p: LAERI, lyf: 1, af: 1000, tala: '1 af 1.000 til 10.000', alv: true, hopur: 'Mat evrópskra sérfræðinga á venjulegum skömmtum af statínum.', rh: ['stroes'], h: 'Vöðvafrumur leka', x: 'Skaddaðar vöðvafrumur missa ensímið kreatínkínasa út í blóðið. Þar er hægt að mæla það. Tilraunir benda til að statín trufli hvatbera í vöðvum.', r: ['stroes'] },
    { id: 'sykur', n: 'Sykursýki 2', p: [0.2, 2.3, 0.7], lyf: 4, af: 1000, tala: '4 fleiri af 1.000', alv: true, hopur: 'Samantekt á 13 rannsóknum með 91.140 manns, í 4 ár. Myndin sýnir þá sem bætast við.', rh: ['sattar', 'gastaldi'], h: 'Lítil viðbót við þekkta hættu', x: 'Næmi fyrir insúlíni og losun þess virðast minnka lítillega. Í sömu rannsóknum fækkaði hjartaáföllum og dauðsföllum meira en sykursýkistilfellum fjölgaði.', r: ['gastaldi'] },
  ],
  spurn: [
    { q: 'Hvaða ensím stöðvar atorvastatín?', o: ['HMG-CoA-redúktasa', 'COX-2', 'Pepsín', 'Lípasa'], x: 'Þetta ensím ræður hraðanum þegar fruman býr til kólesteról.', r: ['istvan', 'corsetti'] },
    { q: 'Hvernig lækkar atorvastatín LDL í blóði?', o: ['Lifrarfrumur fá fleiri LDL-viðtaka og sækja LDL úr blóðinu', 'Lyfið leysir LDL upp í blóðinu', 'Nýrun sía LDL út í þvag', 'Lyfið stöðvar upptöku allrar fitu í þörmum'], x: 'Fruman býr til minna kólesteról sjálf og bætir sér það upp úr blóðinu.', r: ['corsetti'] },
    { q: 'Hvernig fer atorvastatín aðallega út úr líkamanum?', o: ['Með galli', 'Með þvagi', 'Með svita', 'Með útöndun'], x: 'Innan við 1% fer út með þvagi.', r: ['lennernas'] },
  ],
}
