import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#d06a72', 'Slímhúð'], ['#b8c85a', 'Slím'], ['#ff8a2a', 'Veira'], ['#7a4ac0', 'Baktería'], ['#c8b8d8', 'Daufkyrningur']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const skutabolga: Sjukdomur = {
  id: 'skutabolga', n: 'Skútabólga', flokkur: 'syking', lina: 'Slímið kemst ekki út úr kinnholunni', litur: '#c0c860', leit: 'sinusitis rhinosinusitis kinnholubólga kinnholur ennisholur skútar nef kvef höfuðverkur tannverkur sýklalyf',
  hvar: {
    h: 'Í holum í andlitsbeinunum', x: 'Skútarnir eru loftfylltar holur með slímhúð. Þær opnast allar út í nefholið. Smelltu á stað.', b: '128; Gr 1074',
    stadir: [
      { id: 'kinn', n: 'Kinnhola', p: [0.3, 6.3, 0.85], hl: 95, sv: 'blettur', d: 6, m: 'Slím safnast fyrir', an: { h: 'Stærsti skútinn', x: 'Opið er ofarlega í vegg holunnar. Bifhár flytja slímið þangað upp á móti þyngdaraflinu.', b: 'Gr 1074, 1075, 1076', r: ['skut_max'] }, med: { h: 'Opið lokast', x: 'Kinnholan bólgnar oftar en aðrir skútar. Hún tæmist ekki sjálf þótt setið sé uppréttur.', b: 'Gr 1074, 1075, 1076', r: ['skut_dic'] } },
      { id: 'enni', n: 'Ennishola', p: [0.18, 7.15, 0.95], hl: 90, sv: 'blettur', d: 6, m: 'Verkur yfir augum', med: { h: 'Skútinn í enninu', x: 'Hann tæmist niður í nefholið um þröngan gang.', b: 'Gr 1074, 1075, 1076' } },
      { id: 'nef', n: 'Nefhol', p: [0.02, 6.35, 1.05], hl: -85, sv: 'blettur', d: 6, m: 'Hér byrjar það', med: { h: 'Kvefið kemur fyrst', x: 'Sama slímhúðin þekur nefið og skútana og bólgan nær auðveldlega á milli.', b: 'Gr 1071; Ro 512' } },
      { id: 'heili', n: 'Heili', p: [0.4, 7.4, 0.4], hl: 90, lif: ['heili'], m: 'Mjög sjaldgæft', med: { h: 'Sýkingin getur farið lengra', x: 'Örsjaldan nær hún í gegnum beinið og ígerð myndast við heilann eða í honum.', b: 'Ro 824, 826' } },
    ],
  },
  bilun: {
    sena: 'Kinnhola', horn: HORN, lykill: LYKILL,
    heil: { h: 'Slímið fer upp og út', x: 'Bifhárin sópa slími og ryki að opinu efst í holunni. Þaðan fer það í nefið.', b: 'Gr 1074, 1075, 1076', r: ['skut_max'] },
    sjuk: { h: 'Holan er lokuð og fyllist', x: 'Bólgin slímhúð lokar opinu og bifhárin hægja á sér. Bakteríur fjölga sér í slíminu.', r: ['skut_dic', 'skut_max'] },
  },
  framvinda: {
    sena: 'Kinnhola', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Loftfyllt hola', x: 'Slímlagið er þunnt og alltaf á ferð. Opið er aðeins um 2 til 3 mm vítt.', b: 'Gr 1074, 1075, 1076', r: ['skut_max'] },
      { n: 'Kvef', h: 'Skútarnir bólgna með nefinu', x: 'Í rannsókn á fólki með nýtt kvef voru 87% með breytingar í kinnholum á sneiðmynd. Flestir jafna sig án sýklalyfja.', b: 'Ro 512', r: ['skut_ct'] },
      { n: 'Opið lokast', h: 'Slímið situr fast', x: 'Súrefni eyðist í lokaðri holunni og undirþrýstingur myndast. Vökvi síast inn og bifhárin virka verr.', r: ['skut_dic'] },
      { n: 'Bakteríur', h: 'Slímið verður að greftri', x: 'Bakteríur úr nefinu fjölga sér í kyrrstæðu slímnu. Daufkyrningar streyma að og þrýstingurinn eykst.', b: 'Ro 512', r: ['skut_dic', 'skut_bak'] },
      { n: 'Bati', h: 'Opið opnast og holan tæmist', x: 'Án sýklalyfja var um helmingur fullorðinna orðinn góður eftir viku og um tveir af hverjum þremur eftir tvær vikur.', r: ['skut_coc'] },
    ],
    smatt: 'Bólga eða roði við auga, sjóntruflun, mjög slæmur höfuðverkur eða sljóleiki geta bent til að sýkingin hafi breiðst út. Þá þarf læknishjálp strax.',
  },
  einkenni: [
    { id: 'kinn', n: 'Þrýstingur í kinn', p: [0.33, 6.3, 0.85], x: 'Hann getur versnað þegar maður beygir sig fram.', kedja: ['Þrenndartaugin ber verkjaboð frá slímhúðinni.', 'Holan er full og slímhúðin bólgin.', 'Opið er lokað.'], b: 'Gr 1075; Gu 592', r: ['skut_dic'] },
    { id: 'tonn', n: 'Tannverkur', p: [0.22, 6.05, 0.85], x: 'Hann er í jöxlum í efri gómi þótt ekkert sé að tönnunum.', kedja: ['Sama taugin þjónar tönnunum og holunni.', 'Rætur jaxlanna ná næstum upp í gólf kinnholunnar.', 'Slímhúðin þar er bólgin.'], b: 'Gr 1074, 1075, 1076', r: ['skut_max'] },
    { id: 'nef', n: 'Stíflað nef og gröftur', p: [0.02, 6.35, 1.05], x: 'Litaður gröftur sannar ekki að bakteríur séu á ferð.', kedja: ['Slímið þykknar af daufkyrningum.', 'Slímhúðin í nefinu er bólgin.', 'Oftast byrjaði þetta sem kvef.'], b: 'Ro 512', r: ['skut_leid', 'skut_bak'] },
    { id: 'hofud', n: 'Höfuðverkur', p: [0.1, 7.35, 0.85], x: 'Hann finnst í enninu eða á bak við augun.', kedja: ['Verkurinn finnst í enninu þótt upptökin séu dýpra.', 'Slímhúð í skútunum er ert.', 'Bólgan lokar opunum.'], b: 'Gu 591, 592' },
  ],
  maeling: {
    h: 'Er það veira eða baktería?', x: 'Einkennin eru lík og tíminn segir oftast mest.', r: ['skut_leid'],
    lidir: [
      { id: 'timi', n: 'Tíminn', heil: 'Kvef er á batavegi innan 10 daga.', x: 'Bakteríur eru líklegri ef ekkert hefur skánað eftir 10 daga eða ef einkennin versna aftur eftir að þau voru farin að lagast.', r: ['skut_leid', 'skut_dic'], s: 0.75 },
      { id: 'mynd', n: 'Sneiðmynd', heil: 'Holurnar eru svartar af lofti.', x: 'Vökvi sést grár. Hann sést líka í venjulegu kvefi og myndin greinir því ekki á milli veiru og bakteríu.', r: ['skut_ct', 'skut_leid'], s: 0.5 },
      { id: 'raektun', n: 'Ræktun', heil: 'Lítið af bakteríum.', x: 'Sýni er sogað úr holunni en það er sjaldan gert. Bakteríur uxu í um helmingi sýna hjá fólki sem talið var með skútabólgu.', r: ['skut_bak'], s: 0.75 },
    ],
  },
  kedja: ['Kvef eða ofnæmi bólgnar upp í nefinu', 'Opið úr holunni lokast', 'Slím safnast fyrir og bakteríur fjölga sér', 'Þrýstingur og verkur'],
  lyf: [{ id: 'amoxicillin', skref: 'Veggurinn', hlekkur: 2 }, { id: 'parasetamol', skref: 'Hitinn', hlekkur: 3 }, { id: 'ibufen', skref: 'Verkurinn', hlekkur: 3 }],
  inngrip: [
    { id: 'steri', n: 'Nefsteri og saltvatn', hlekkur: 1, an: 3, med: 5, h: 'Bólgan við opið minnkar', x: 'Nefsteri dregur úr bólgu í slímhúðinni og saltvatn skolar slími og skorpum burt. Þá verður greiðara út úr holunni.', b: 'GG 1057', r: ['skut_leid'] },
    { id: 'timi', n: 'Að bíða', hlekkur: 2, an: 3, med: 4, h: 'Líkaminn hreinsar holuna sjálfur', x: 'Sýklalyf flýttu batanum hjá 5 til 11 af hverjum 100 fullorðnum. Hjá flestum breyttu þau litlu.', r: ['skut_coc', 'skut_leid'] },
  ],
  spurn: [
    { q: 'Af hverju tæmist kinnholan illa af sjálfu sér?', o: ['Opið er ofarlega í veggnum', 'Hún hefur ekkert op', 'Hún er full af beini', 'Slímið er of þunnt'], x: 'Bifhárin þurfa að flytja slímið upp á móti þyngdaraflinu.', b: 'Gr 1074, 1075, 1076', r: ['skut_max'] },
    { q: 'Hvað kemur skútabólgu oftast af stað?', o: ['Kvef', 'Tannburstun', 'Kalt veður', 'Mikil birta'], x: 'Veirusýkingin lætur slímhúðina bólgna og opið lokast.', b: 'Ro 512' },
    { q: 'Af hverju getur skútabólga valdið tannverk?', o: ['Rætur jaxlanna liggja við gólf kinnholunnar', 'Bakteríurnar éta glerunginn', 'Slímið rennur á milli tannanna', 'Kjálkinn læsist'], x: 'Stundum er það öfugt og sýking í tönn nær upp í holuna.', b: 'Gr 1074, 1075, 1076', r: ['skut_max'] },
    { q: 'Hvað segir sneiðmynd hjá fólki með venjulegt kvef?', o: ['Flestir eru með breytingar í kinnholum', 'Holurnar eru alltaf tómar', 'Allir þurfa sýklalyf', 'Beinin eru brotin'], x: 'Breytingarnar voru horfnar eða mun minni hjá flestum tveimur vikum síðar.', r: ['skut_ct'] },
  ],
  visb: ['Kemur oft í kjölfarið á kvefi.', 'Verkurinn getur versnað þegar maður beygir sig fram.', 'Verkur getur komið í jaxla í efri gómi.', 'Slím situr fast í holu í kinnbeininu.'],
}
