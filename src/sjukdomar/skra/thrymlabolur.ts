import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#f0c860', 'Fitukirtill og húðfita'], ['#e0c090', 'Hornfrumur'], ['#8fe05a', 'Baktería'], ['#f4ecd0', 'Daufkyrningur'], ['#6a4024', 'Hár']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.9, 1, 14], a: [0.45, 0, 0] }
export const thrymlabolur: Sjukdomur = {
  id: 'thrymlabolur', n: 'Þrymlabólur', flokkur: 'onaemi', lina: 'Stíflaður hársekkur sem bólgnar', litur: '#f0b070', leit: 'acne vulgaris unglingabólur gelgjubólur fílapensill fílapenslar bólur húð cutibacterium propionibacterium',
  hvar: {
    h: 'Þar sem fitukirtlar eru stórir', x: 'Flestir fá einhvern tíma bólur á unglingsárum. Smelltu á stað.', r: ['bol_vasam'],
    stadir: [
      { id: 'andlit', n: 'Andlit', p: [0.3, 6.35, 0.85], hl: 90, sv: 'blettur', d: 8, m: 'Algengast', an: { h: 'Húðfita mýkir húðina', x: 'Hver fitukirtill tæmir sig í hársekk og fitan berst þaðan upp á yfirborðið.', b: '99' }, med: { h: 'Fitan kemst ekki út', x: 'Hársekkurinn stíflast og bólgnar.', b: 'RD 364' } },
      { id: 'bringa', n: 'Bringa', p: [0.25, 4.3, 0.95], hl: 90, sv: 'blettur', d: 8, m: 'Oft bólur', med: { h: 'Líka hér', x: 'Bólur koma helst í andlit, á háls, bringu og efri hluta baks.', r: ['bol_vasam'] } },
      { id: 'eistu', n: 'Kynkirtlar', p: [0, -0.75, 0.4], hl: -90, sv: 'blettur', d: 9, m: 'Andrógen', med: { h: 'Hormónin örva fitukirtla', x: 'Eistu, eggjastokkar og nýrnahettur búa til andrógen. Magn þeirra eykst við kynþroska.', b: 'Gu 982; RD 364', r: ['bol_popa'] } },
    ],
  },
  bilun: {
    sena: 'Harsekkur', horn: HORN, lykill: LYKILL,
    heil: { h: 'Opinn hársekkur', x: 'Húðfita rennur upp með hárinu. Dauðar hornfrumur losna og fara með.', b: '99', r: ['bol_popa'] },
    sjuk: { h: 'Tappi, fita, bakteríur og bólga', x: 'Þessir fjórir þættir magna hver annan. Daufkyrningar streyma að og gröftur myndast.', r: ['bol_popa', 'bol_kuro'] },
  },
  framvinda: {
    sena: 'Harsekkur', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Fitan kemst út', x: 'Lítið er af bakteríum og þær gera ekkert af sér.', b: 'Ro 311' },
      { n: 'Stífla', h: 'Hornfrumur festast saman', x: 'Andrógen stækka fitukirtlana. Um leið hlaðast hornfrumur upp og loka hársekknum smám saman.', b: 'RD 364', r: ['bol_popa'] },
      { n: 'Fílapensill', h: 'Fitan safnast fyrir', x: 'Bakterían C. acnes þrífst vel í fitunni þar sem lítið er um súrefni. Ef opið er lokað sést hvítur hnúður, annars svartur punktur.', r: ['bol_popa', 'bol_vasam'] },
      { n: 'Graftarbóla', h: 'Ónæmiskerfið bregst við', x: 'Boð frá bakteríunum og húðfrumunum laða að daufkyrninga. Húðin roðnar, bólgnar og fyllist greftri.', r: ['bol_popa'] },
      { n: 'Hnútur', h: 'Djúp bólga', x: 'Bólgan nær niður í leðurhúðina. Slæmar þrymlabólur geta skilið eftir varanleg ör.', b: 'RD 364', r: ['bol_vasam'] },
    ],
    smatt: 'Myndin sýnir einn hársekk í þversniði. Bólur segja ekkert um hreinlæti: stíflan verður til inni í húðinni.',
  },
  einkenni: [
    { id: 'filapensill', n: 'Fílapenslar', p: [0.05, 6.45, 0.95], x: 'Litlir svartir eða hvítir punktar án roða.', kedja: ['Hornfrumur og fita sitja fast í opinu.', 'Hornfrumurnar losna ekki eins og þær eiga að gera.', 'Andrógen auka húðfituna.'], r: ['bol_popa', 'bol_vasam'] },
    { id: 'bola', n: 'Rauðar bólur með greftri', p: [0.4, 6.25, 0.8], x: 'Aumar og bólgnar.', kedja: ['Daufkyrningar safnast saman.', 'Boðefni kalla þá á staðinn.', 'Bakteríum hefur fjölgað í stífluðum hársekk.'], r: ['bol_popa'] },
    { id: 'or', n: 'Ör', p: [0.02, 3.9, -0.55], x: 'Koma helst eftir djúpar bólur.', kedja: ['Leðurhúðin skemmdist og bandvefur kom í staðinn.', 'Bólgan náði djúpt.'], b: 'RD 364', r: ['bol_vasam'] },
    { id: 'lidan', n: 'Vanlíðan', p: [0.4, 7.2, 0.4], x: 'Bólur í andliti geta haft mikil áhrif á líðan.', kedja: ['Þær sjást og geta varað árum saman.'], b: 'RD 364' },
  ],
  maeling: {
    h: 'Hvað er skoðað?', x: 'Greiningin fæst með því að skoða húðina. Gerð bólanna skiptir mestu máli.', r: ['bol_vasam'],
    lidir: [
      { id: 'oll', n: 'Fílapenslar', heil: 'Hársekkir eru opnir.', x: 'Fílapenslar án roða sýna stíflu en litla bólgu.', r: ['bol_vasam'], s: 0.5 },
      { id: 'bolga', n: 'Bólgnar bólur', heil: 'Enginn roði.', x: 'Rauðir hnúðar og graftarbólur sýna að ónæmiskerfið er komið á staðinn.', r: ['bol_vasam', 'bol_popa'], s: 0.75 },
      { id: 'djup', n: 'Hnútar og ör', heil: 'Slétt húð.', x: 'Hnútar og blöðrur ná djúpt og geta skilið eftir ör.', r: ['bol_vasam'], s: 1 },
    ],
  },
  kedja: ['Andrógen auka húðfituna', 'Hornfrumur stífla hársekkinn', 'C. acnes fjölgar sér', 'Bólga og gröftur'],
  lyf: [],
  inngrip: [
    { id: 'retin', n: 'Retínóíð', hlekkur: 1, an: 2, med: 5, h: 'Hornfrumurnar losna aftur', x: 'Efnin eru skyld A-vítamíni og stýra vexti húðfrumna. Ísótretínóín er tekið inn við slæmum bólum og minnkar líka fitukirtlana. Það getur valdið alvarlegum fósturskaða.', b: 'GG 1812; RD 368; Ro 298', r: ['bol_vasam'] },
    { id: 'bensoyl', n: 'Bensóýlperoxíð', hlekkur: 2, an: 3, med: 6, h: 'Súrefni drepur bakteríurnar', x: 'Efnið losar súrefni sem skemmir prótein bakteríunnar. Það er borið á húðina.', r: ['bol_vasam'] },
    { id: 'syklalyf', n: 'Sýklalyf', hlekkur: 2, an: 3, med: 6, h: 'Bakteríunum fækkar', x: 'Sýklalyf eru borin á húðina eða tekin inn. Bakteríur geta orðið ónæmar fyrir þeim.', b: 'RD 363, 366' },
  ],
  spurn: [
    { q: 'Hvað örvar fitukirtlana við kynþroska?', o: ['Andrógen', 'Insúlín', 'Melatónín', 'Kalsítónín'], x: 'Þess vegna byrja bólur oftast á unglingsárum.', b: 'Gu 982; RD 364' },
    { q: 'Hvað stíflar hársekkinn?', o: ['Hornfrumur og húðfita', 'Sviti', 'Rauðkorn', 'Ryk að utan'], x: 'Dauðar hornfrumur losna ekki heldur hlaðast upp.', r: ['bol_popa'] },
    { q: 'Af hverju þrífst C. acnes vel í stífluðum hársekk?', o: ['Þar er mikil fita og lítið súrefni', 'Þar er kalt', 'Þar er mikið sólarljós', 'Þar er mikið salt'], x: 'Bakterían er á húð flestra án þess að valda skaða.', b: 'Ro 311', r: ['bol_popa'] },
    { q: 'Hvaða hvít blóðkorn mynda gröftinn að mestu?', o: ['Daufkyrningar', 'B-frumur', 'Blóðflögur', 'Rauðkorn'], x: 'Þeir laðast að vegna boðefna úr bólgunni.', b: 'Ja 83', r: ['bol_popa'] },
  ],
  visb: ['Fjórtán ára unglingur er kominn á kynþroskaskeið.', 'Húðin er orðin feitari en áður.', 'Svartir punktar sjást á nefinu.', 'Rauðar graftarbólur koma á enni og bringu.'],
}
