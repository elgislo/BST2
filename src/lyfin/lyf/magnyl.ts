import { HJ, hjarta, munnur, SMA, THVAG } from '../gogn'
import { HOFUD, MAGI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'

export const magnyl: Lyfjagogn = {
  id: 'magnyl', n: 'Hjartamagnýl', efni: 'Asetýlsalisýlsýra (aspirín)', flokkur: 'hjarta', lina: 'Blóðflöguhemjandi', litur: '#ffb45a', form: { ovirkt: 'Salisýlat' },
  ferd: [
    munnur('Taflan er gleypt', 'Þetta er sama efni og í venjulegu magnýli en í litlum skammti.'),
    { id: 'tharmar', n: 'Smáþarmar', h: 'Lyfið kemst í blóðið', x: 'Blóðið frá þörmunum safnast í portæðina, sem liggur til lifrar. Flögurnar þar hitta lyfið fyrstar.', b: '396, 474', r: ['peders'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Um helmingur hverfur strax', x: 'Um helmingur af lyfinu tapast áður en það berst út um líkamann. Flögurnar í portæðinni hafa þá þegar orðið fyrir því.', r: ['peders'], vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    hjarta(' Á leiðinni hittir lyfið fleiri flögur.'),
    { id: 'nyru', n: 'Út aftur', h: 'Salisýlat fer með þvagi', x: 'Þegar asetýlhópurinn er farinn stendur salisýlat eftir. Það skilst út um nýrun.', r: ['pepsal'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ensímið', g: 'mark', h: 'Lyfið skilur eftir tappa', x: 'Lyfið klofnar inni í ensíminu. Asetýlhópurinn festist við vegg ganganna og fer ekki aftur. Salisýlatið flýtur burt. Arakídonsýra kemst þá ekki að.', r: ['loll', 'sidhu', 'roth'], an: ['COX-1 í blóðflögu', 'Ensímið breytir arakídonsýru úr frumuhimnunni. Úr því verður tromboxan, sem kallar á fleiri flögur.', '326, 342', ['evans91', 'sidhu']], lykill: [['#c49bff', 'Arakídonsýra'], ['#ff5ad0', 'Efni í tromboxan'], ['#ff8a3c', 'Asetýlhópur'], ['#ffd24a', 'Salisýlat']], smatt: 'Raunveruleg bygging COX-1 úr sauðfé eftir að aspirín hefur verkað á það, skorin í tvennt.' },
    { t: 'Slagæðin', g: 'vefur', sena: 'Slagtappi', horn: { fra: [1.4, 1.8, 14.2], a: [0.4, -0.1, 0] }, ked: 'slagtappi', h: 'Flögurnar kalla síður á aðrar', x: 'Fyrstu flögurnar festast enn við sárið. Þær búa ekki til tromboxan og því safnast færri að. Æðin dregst líka minna saman.', b: '344', r: ['roth'], an: ['Skella rifnar', 'Í æðakölkun safnast fita í vegg slagæðar. Ef skellan rifnar líma flögur sig við sárið. Þær losa tromboxan, sem laðar að fleiri. Þá getur æðin stíflast.', '342, 344, 355'], lykill: [['#e8bc62', 'Blóðflögur'], ['#ff5ad0', 'Tromboxan'], ['#c2a24a', 'Skella'], ['#b81a26', 'Rauð blóðkorn']], smatt: 'Flögur og tromboxan eru teiknuð miklu stærri en þau eru.' },
    { t: 'Dagarnir', g: 'vefur', sena: 'Flogudagar', horn: { fra: [1.2, 1.4, 14], a: [0.4, 0, 0] }, ked: 'flogudagar', rofi: ['Á lyfinu', 'Eftir síðustu töflu'], h: 'Nýjar flögur þarf til', x: 'Blóðflaga hefur engan kjarna og smíðar ekki nýtt ensím. Hún er því óvirk þar til henni er eytt. Beinmergurinn þarf að búa til nýjar.', b: '340, 341', r: ['roth'], an: ['Flögurnar eru merktar', 'Asetýlhópurinn situr í ensími flögunnar alla ævi hennar. Nýjar flögur sem koma úr mergnum hitta næstu töflu.', '341', ['roth']], lykill: [['#e8bc62', 'Virk flaga'], ['#7f86b8', 'Flaga með stíflað ensím'], ['#ff8a3c', 'Asetýlhópur']], smatt: 'Einfölduð mynd: nýjar flögur bætast jafnt við. Í mælingunni sást ekkert óstíflað ensím fyrstu tvo dagana og það tók um 12 daga til viðbótar að ná fyrra horfi.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    slagtappi: [['Skella í æðaveggnum rifnar.', 'Flögur festast við sárið.', 'Þær losa tromboxan.', 'Fleiri flögur koma og æðin þrengist.', 'Blóðið kemst ekki fram hjá.'], ['Skella í æðaveggnum rifnar.', 'Nokkrar flögur festast.', 'COX-1 er stíflað og tromboxan vantar.', 'Tappinn verður lítill og blóðið rennur.']],
    flogudagar: [['Risakjarnafruma losar nýjar flögur.', 'Næsta tafla stíflar ensímið í þeim.', 'Nær allar flögur eru óvirkar.'], ['Lyfið er farið úr blóðinu.', 'Gömlu flögurnar eru enn stíflaðar.', 'Þeim er eytt í milta og lifur.', 'Nýjar og virkar koma í staðinn.']],
  },
  mark: { skra: 'magnyl', teg: 'asetyl', skali: 1, y: 0, litir: ['#6f9ad8', '#2f4a8a', '#c2d6f4'], n: ['COX-1', [-1.3, 1.9, 0.4], -60], inn: ['#c49bff', 'Arakídonsýra'], ut: ['#ff5ad0', 'Efni í tromboxan'], lyf: ['Asetýlhópur', 40], fra: [-3, -1.3, 1.4], til: [3, -1.2, 1.4] },
  ahrif: [
    { id: 'heili', n: 'Heili', p: [0.05, 7.3, 0.6], hl: 90, lif: ['heili'], m: 'Færri heilaslög', an: { h: 'Stífluð æð í heila', x: 'Þegar tappi lokar slagæð í heila deyja frumur sem fá ekki súrefni. Það er algengasta gerð heilaslags.', b: '255' }, med: { h: 'Slag hjá þeim sem hafa sögu', x: 'Fólk með sögu um hjartaáfall eða slag tók lyfið í 16 rannsóknum. Á ári fengu um 21 af hverjum 1.000 slag en 25 án lyfsins.', r: ['att09'] } },
    { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 110, lif: ['hjarta'], m: 'Færri hjartaáföll', an: { h: 'Kransæð stíflast', x: 'Kransæðar næra hjartavöðvann. Ef blóðtappi lokar þeim deyr hluti vöðvans.', b: '365' }, med: { h: '43 í stað 53 af hverjum 1.000', x: 'Svo margir með sögu um hjarta- eða æðasjúkdóm fengu kransæðaáfall á ári. Hjá fólki án slíkrar sögu var ávinningurinn miklu minni.', r: ['att09'] } },
    { id: 'magi', n: 'Magi', p: [0.85, 2.6, 0.5], hl: 100, lif: ['magi'], m: 'Veikari vörn', an: { h: 'COX-1 ver magann', x: 'Prostaglandín hjálpar til við að vernda slímhúðina fyrir sýrunni.', r: ['ouellet'] }, med: { h: 'Lyfið gerir ekki greinarmun', x: 'COX-1 í maga stíflast líka. Aspirín er ein af þremur þekktum ástæðum magasárs.', b: '482' } },
    { id: 'flogur', n: 'Blóðflögur', p: [-0.42, -1.6, 0.45], hl: -90, sv: 'flogur', d: 9, m: 'Festast síður saman', an: { h: 'Blóðflögur loka sárum', x: 'Þær festast hver við aðra þegar æð rofnar. Tromboxan tekur þátt í því.', b: '342', r: ['evans91'] }, med: { h: 'Óvirkar alla ævina', x: 'Flaga lifir í 5 til 9 daga. Ensímið í henni kemst ekki aftur í gang.', b: '340', r: ['roth'] } },
  ],
  auka: [
    { id: 'blaed', n: 'Alvarleg blæðing', p: MAGI, alv: true, ley: 5, lyf: 7, af: 1000, hopur: '95.000 manns án hjarta- eða æðasjúkdóms, fylgt í tæp 7 ár. Samanburðarhópurinn tók lyfleysu eða ekkert.', rh: ['att09'], h: 'Sárin lokast hægar', x: 'Flögurnar festast verr saman og slímhúð magans missir hluta af vörn sinni. Flestar þessara blæðinga eru því í meltingarvegi.', b: '342, 482', r: ['att09', 'ouellet'] },
    { id: 'heilabl', n: 'Heilablæðing', p: HOFUD, alv: true, tala: 'Um 4 á móti 3 af hverjum 10.000 á ári', hopur: 'Sami hópur. Fyrri talan er á lyfinu.', rh: ['att09'], h: 'Blæðing og stífla togast á', x: 'Lyfið fækkar slögum vegna stíflu en fjölgar aðeins þeim sem verða vegna blæðingar.', b: '255', r: ['att09'] },
    { id: 'astmi', n: 'Versnandi astmi', p: [0.75, 4.3, 0.6], tala: 'Um 7 af hverjum 100 með astma', hopur: 'Samantekt á 27 rannsóknum á fullorðnum.', rh: ['aerd'], h: 'Sumir þola lyfið ekki', x: 'Hjá litlum hópi fólks með astma getur aspirín komið af stað kasti. Þetta fólk er oft líka með sepa í nefi.', b: '435', r: ['aerd'] },
    { id: 'reye', n: 'Reye-heilkenni', p: HOFUD, alv: true, tala: 'Tíðni ekki nefnd í heimildinni', h: 'Kemur helst hjá börnum og unglingum', x: 'Heilkennið kemur eftir veirusýkingu, oftast hjá þeim sem hafa tekið aspirín. Það veldur uppköstum og truflar heilann.', b: '262' },
  ],
  spurn: [
    { q: 'Hvernig stöðvar aspirín COX-1?', o: ['Það festir asetýlhóp við ensímið', 'Það brýtur ensímið í sundur', 'Það eyðir arakídonsýru', 'Það slekkur á geninu'], x: 'Hópurinn lokar göngunum að hvarfstöðinni.', r: ['loll'] },
    { q: 'Hvers vegna endast áhrifin á blóðflögur í daga?', o: ['Flögur hafa engan kjarna og smíða ekki nýtt ensím', 'Lyfið er í blóðinu í viku', 'Lyfið safnast í beinmerg', 'Flögur drepast strax'], x: 'Nýjar flögur þurfa að koma úr beinmergnum.', b: '340', r: ['roth'] },
    { q: 'Úr hvaða frumum verða blóðflögur til?', o: ['Risakjarnafrumum', 'Rauðum blóðkornum', 'Eitilfrumum', 'Daufkyrningum'], x: 'Risakjarnafruma í beinmerg brotnar í 2.000 til 3.000 búta.', b: '341' },
    { q: 'Hvað gerir tromboxan?', o: ['Laðar að fleiri blóðflögur', 'Leysir upp blóðtappa', 'Lækkar hita', 'Þynnir slím'], x: 'Flögurnar búa það til með hjálp COX-1.', b: '342', r: ['evans91'] },
  ],
}
