import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#d8a83c', 'Skella með fitu'], ['#a8443c', 'Vöðvalag í slagæð'], ['#c8323a', 'Rauð blóðkorn'], ['#5aa8ff', 'Súrefni, og þrýstingur í handlegg'], ['#ff8a4a', 'Þrýstingur í ökkla'], ['#c8d84a', 'Mjólkursýra']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const utaedasjukdomur: Sjukdomur = {
  id: 'utaedasjukdomur', n: 'Útæðasjúkdómur', flokkur: 'hjarta', lina: 'Slagæðar til fótanna þrengjast', litur: '#ff8a4a', iBlodi: true, leit: 'útæðasjúkdómur slagæðasjúkdómur í fótum peripheral artery disease pad claudication æðakölkun í fótum verkur í kálfum við göngu drep sár reykingar cilostazol aflimun hjáveita stoðnet',
  hvar: {
    h: 'Slagæðarnar niður í fætur', x: 'Þetta er sama æðakölkun og í hjarta og hálsi. Um 230 milljónir manna í heiminum eru með hana í fótum. Smelltu á stað.', b: 'Ro 341, 342; Gr 603', r: ['pad_far'],
    stadir: [
      { id: 'laeri', n: 'Læri', p: [0.85, -3.6, 0.45], hl: 90, sv: 'blettur', d: 9, m: 'Algengur staður', an: { h: 'Lærslagæðin', x: 'Hún flytur blóð úr náranum niður innanvert lærið. Púlsinn finnst í náranum.', b: 'Gr 671' }, med: { h: 'Þrengsli í læri, verkur í kálfa', x: 'Verkurinn kemur neðan við þrengslin því þangað vantar blóðið.', b: 'Gr 603' } },
      { id: 'hnesbot', n: 'Hnésbót', p: [0.95, -5.1, -0.2], hl: 90, sv: 'blettur', d: 8, m: 'Skella', an: { h: 'Slagæðin fer aftur fyrir hné', x: 'Hún liggur djúpt í hnésbótinni og greinist svo niður í fótlegginn.', b: 'Gr 671' }, med: { h: 'Skellur setjast oft hér', x: 'Aðeins neðsti hluti ósæðar og kransæðarnar fá oftar slæmar skellur.', b: 'Ro 341' } },
      { id: 'mjodm', n: 'Mjaðmagrind', p: [0.45, -0.4, 0.3], hl: -90, sv: 'blettur', d: 9, m: 'Verkur ofar', an: { h: 'Ósæðin greinist í tvennt', x: 'Önnur greinin fer í hvorn fót. Hún nærir líka rassvöðva.', b: 'Gr 529' }, med: { h: 'Verkur í rassvöðvum', x: 'Þrengsli hér valda verk í rassi við göngu. Risvandamál geta fylgt.', b: 'Gr 529, 603' } },
      { id: 'fotur', n: 'Fótur', p: [1.05, -8.9, 1.1], hl: 90, sv: 'blettur', d: 9, m: 'Lengst frá hjarta', an: { h: 'Púls á ristinni', x: 'Slagæð liggur ofan á ristinni og önnur aftan við innri ökklann.', b: 'Gr 671' }, med: { h: 'Fær minnst blóð', x: 'Tær og hæll verða fyrst fyrir sárum og drepi. Um 134 misstu fót ofan ökkla á Íslandi 2010–2019 vegna útæðasjúkdóms eða sykursýki.', b: 'Gr 603', r: ['pad_island2'] } },
    ],
  },
  bilun: {
    sena: 'Gangan', horn: HORN, lykill: LYKILL,
    heil: { h: 'Blóðflæðið eltir álagið', x: 'Þegar þú gengur víkka slagæðarnar og vöðvinn fær margfalt meira blóð en í hvíld.', b: '374; Gu 243' },
    sjuk: { h: 'Þrengslin hleypa ekki nógu í gegn', x: 'Í hvíld dugar blóðið. Í göngu vantar súrefni, verkurinn kemur og fóturinn þarf að stoppa.', b: 'GG 764; Gr 603' },
  },
  framvinda: {
    sena: 'Gangan', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Sléttur æðaveggur', x: 'Blóðið rennur greiðlega og þrýstingurinn í ökkla er svipaður og í handlegg.', b: 'Ro 339', r: ['pad_leid'] },
      { n: 'Enginn verkur', h: 'Skellan vex hljóðlaust', x: 'Fæstir með sjúkdóminn fá dæmigerðan verk. Margir finna ekkert en ganga hægar með árunum.', b: 'Gr 603', r: ['pad_jama'] },
      { n: 'Verkur við göngu', h: 'Vöðvann vantar súrefni', x: 'Krampaverkur kemur í kálfann eftir svipaða vegalengd í hvert sinn. Hann hverfur á innan við tíu mínútum í hvíld.', b: 'Gr 603; GG 764', r: ['pad_jama'] },
      { n: 'Verkur í hvíld', h: 'Blóðið dugar ekki einu sinni í kyrrstöðu', x: 'Verkurinn er í fætinum sjálfum. Hann versnar oft þegar fætinum er lyft og skánar þegar hann hangir niður.', b: 'Gr 603', r: ['pad_far'] },
      { n: 'Sár og drep', h: 'Vefurinn deyr', x: 'Sár gróa ekki og tær geta orðið svartar. Um 11% fólks með útæðasjúkdóm fá svona alvarlegan blóðskort.', b: 'Gr 603; GG 764', r: ['pad_jama'] },
    ],
    smatt: 'Ef fótur verður skyndilega kaldur, fölur, sár og dofinn getur æðin hafa lokast alveg. Hringdu strax í 112, því það þarf að opna hana á nokkrum klukkustundum. Myndin er einfölduð og æðin er sýnd miklu stærri en hún er.',
  },
  einkenni: [
    { id: 'kalfi', n: 'Verkur í kálfa við göngu', p: [0.95, -6.6, -0.1], x: 'Hann minnkar við hvíld og kemur aftur eftir svipaða vegalengd.', kedja: ['Mjólkursýra og fleiri efni safnast líklega upp og erta taugar.', 'Vöðvinn fær of lítið súrefni í göngu.', 'Lærslagæðin er þröng.', 'Skella hefur vaxið í veggnum.'], b: 'Gr 603; GG 764; Gu 584' },
    { id: 'kaldur', n: 'Kaldur og fölur fótur', p: [1.05, -8.6, 0.8], x: 'Oft er annar fóturinn kaldari en hinn og púlsinn daufur.', kedja: ['Lítið af heitu blóði kemst niður.', 'Þrýstingurinn fellur við þrengslin.', 'Skella hefur vaxið í veggnum.'], b: 'Gr 529, 671', r: ['pad_far'] },
    { id: 'hvild', n: 'Verkur í fæti á nóttunni', p: [1.05, -8.9, 1.1], x: 'Sumum líður betur ef fóturinn hangir fram af rúminu.', kedja: ['Þyngdaraflið hjálpar ekki lengur blóðinu niður.', 'Blóðið dugar ekki einu sinni í hvíld.', 'Æðin er næstum lokuð.'], b: 'Gr 603', r: ['pad_far'] },
    { id: 'sar', n: 'Sár sem grær ekki', p: [1.15, -8.95, 1.3], x: 'Oft á tá, hæl eða þar sem skór nuddar.', kedja: ['Húðin fær ekki efni til að gera við sig.', 'Of lítið blóð berst í fótinn.', 'Æðin er næstum lokuð.'], b: 'Gr 603; GG 764', r: ['pad_far'] },
  ],
  maeling: {
    h: 'Er þrýstingurinn sá sami í ökkla og handlegg?', x: 'Blóðþrýstingur er mældur á báðum stöðum og tölunni úr ökkla deilt með hinni. Dragðu sleðann.', r: ['pad_far', 'pad_leid'],
    heiti: 'Ökkli deilt með handlegg', eining: '', min: 0.2, max: 1.6, skref: 0.05, byrjun: 1.1,
    bil: [
      { til: 0.4, n: 'Mjög lágt', litur: '#c8323a', x: 'Alvarlegur blóðskortur. Hætta er á sárum sem gróa ekki.', s: 0.75 },
      { til: 0.9, n: 'Þrengsli', litur: '#ff8a4a', x: 'Við 0,9 eða minna er útæðasjúkdómur staðfestur.', s: 0.5 },
      { til: 0.99, n: 'Á mörkunum', litur: '#e8c840', x: 'Þá er stundum mælt aftur eftir göngu.', s: 0.25 },
      { til: 1.4, n: 'Eðlilegt', litur: '#4cc88a', x: 'Þrýstingurinn heldur sér alla leið niður.', s: 0 },
      { til: 1.6, n: 'Of hátt', litur: '#9a8ad8', x: 'Kalkaðar æðar láta ekki undan þrýstingi. Það er algengt í sykursýki og getur falið þrengsli. Þá er mælt í tá.', s: 0.25 },
    ],
  },
  kedja: ['Reykingar og kólesteról skemma æðavegginn', 'Skella þrengir slagæðina', 'Vöðvinn fær of lítið súrefni í göngu', 'Tappi lokar æðinni', 'Sár og drep í fæti'],
  lyf: [{ id: 'atorvastatin', skref: 'Lifrarfruman', hlekkur: 0 }, { id: 'klopidogrel', skref: 'Kallið', hlekkur: 3 }, { id: 'rivaroxaban', skref: 'Á blóðflögunni', hlekkur: 3 }],
  inngrip: [
    { id: 'ganga', n: 'Gönguþjálfun', hlekkur: 2, an: 2, med: 5, h: 'Vöðvinn lærir að nýta blóðið', x: 'Fólk gengur þar til verkurinn kemur, hvílir sig og gengur svo aftur. Háræðum og hvatberum í vöðvanum fjölgar og smærri æðar víkka. Hámarksvegalengd lengdist um 150 metra að meðaltali í samantekt rannsókna.', b: 'Gu 198; GG 764', r: ['pad_ganga', 'pad_ganga2'] },
    { id: 'cilostazol', n: 'Cílostazól', hlekkur: 2, an: 2, med: 6, h: 'Meira cAMP í æðaveggnum', x: 'Lyfið stöðvar ensímið PDE3 sem brýtur cAMP niður. Æðin víkkar og blóðflögur loða síður saman. Vegalengdin lengdist um 63 metra umfram lyfleysu. Höfuðverkur er algengur og fólk með hjartabilun má ekki taka það.', b: 'GG 765', r: ['pad_cilo', 'pad_leid'] },
    { id: 'belgur', n: 'Belgur og stoðnet', hlekkur: 1, an: 2, med: 7, h: 'Æðin þanin út innan frá', x: 'Belgur er þræddur að þrengslunum og blásinn upp. Stoðnetið heldur æðinni svo opinni. Hún getur þrengst aftur þegar vöðvafrumur vaxa inn í netið.', b: 'Gr 529; Ro 362', r: ['pad_opna'] },
    { id: 'hjaveita', n: 'Hjáveituaðgerð', hlekkur: 1, an: 4, med: 8, h: 'Ný leið fram hjá', x: 'Bláæð úr fætinum er oftast saumuð við slagæðina ofan og neðan við stífluna. Í einni stórri rannsókn misstu færri fót eða þurftu nýja aðgerð eftir hana en eftir belg, en í annarri kom belgurinn betur út.', b: 'Gr 529, 603', r: ['pad_best', 'pad_basil'], vissa: 'ovist' },
  ],
  hjalp: 'bradagedi',
  tenglar: [['Æðakölkun og hjartaáfall', '#/sjukdomar/aedakolkun'], ['Sykursýki 2', '#/sjukdomar/sykursyki2']],
  spurn: [
    { q: 'Hvers vegna kemur verkurinn við göngu en ekki í hvíld?', o: ['Vöðvinn þarf þá meira súrefni en þröng æðin flytur', 'Þrengslin hverfa í hvíld', 'Bláæðarnar lokast við göngu', 'Taugin klemmist í hverju skrefi'], x: 'Í hvíld dugar blóðið. Í göngu margfaldast þörfin.', b: 'GG 764; Gu 243' },
    { q: 'Verkur kemur í kálfa við göngu. Hvar eru þrengslin líklegast?', o: ['Í lærslagæð', 'Í ristarslagæð', 'Í kransæð', 'Í bláæð í kálfa'], x: 'Verkurinn kemur neðan við þrengslin. Ef þau eru ofar, í mjaðmagrind, er hann oft í rassvöðvum.', b: 'Gr 603' },
    { q: 'Þrýstingur er 84 í ökkla og 140 í handlegg. Hvað segir það?', o: ['Útæðasjúkdómur, hlutfallið er 0,6', 'Eðlilegt, hlutfallið er 1,7', 'Of hár blóðþrýstingur í fæti', 'Kalkaðar æðar'], x: '84 deilt með 140 er 0,6. Mörkin eru við 0,9.', r: ['pad_leid'] },
    { q: 'Hvaða áhættuþáttur vó þyngst hjá íslenskum körlum fyrir utan aldur?', o: ['Reykingar', 'Hæð', 'Kaffi', 'Langar stöður'], x: 'Í Hóprannsókn Hjartaverndar voru reykingamenn í 8 til 10 sinnum meiri hættu á verk við göngu.', b: 'Ro 280', r: ['pad_island'] },
  ],
  visb: ['Maður stoppar alltaf við sama búðarglugga á göngunni.', 'Kálfinn herpist en jafnar sig á nokkrum mínútum.', 'Hann hefur reykt í 40 ár og púlsinn á ristinni finnst varla.', 'Þrýstingurinn í ökkla er aðeins 60% af þrýstingnum í handlegg.'],
}
