import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#ff8a2a', 'Veira'], ['#d8a860', 'Taugafruma'], ['#5a8ae0', 'T-fruma'], ['#ffe45a', 'Verkjaboð'], ['#f0d890', 'Blöðruvökvi']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const ristill: Sjukdomur = {
  id: 'ristill', n: 'Ristill', flokkur: 'syking', lina: 'Hlaupabóluveiran vaknar í taug', litur: '#ff9a4a', leit: 'herpes zoster shingles hlaupabóla chickenpox varicella vzv útbrot blöðrur taugaverkur húðgeiri aciclovir bólusetning',
  hvar: {
    h: 'Í einni taug og húðinni hennar', x: 'Sama veira veldur hlaupabólu og ristli. Hún hverfur ekki eftir hlaupabóluna heldur liggur áfram í taugafrumum. Smelltu á stað.', b: '261; Ro 828', r: ['zos_del'],
    stadir: [
      { id: 'hnod', n: 'Bakrótarhnoð', p: [0.02, 3.6, -0.3], hl: 80, sv: 'blettur', d: 9, m: 'Felustaðurinn', an: { h: 'Hnúður við hverja mænutaug', x: 'Hér eru frumubolir skyntauganna. Símarnir ná alla leið út í húð.', b: 'Gr 109' }, med: { h: 'Veiran sefur hér', x: 'Hún getur legið áratugum saman í taugafrumunum án þess að valda neinu.', b: 'Ro 828; 261', r: ['zos_del'] } },
      { id: 'bolur', n: 'Bolurinn', p: [0.95, 2.9, 0.8], hl: 90, sv: 'blettur', d: 9, m: 'Belti öðrum megin', med: { h: 'Útbrotin stoppa við miðlínuna', x: 'Hver mænutaug þjónar einu belti af húð, einum húðgeira. Þess vegna eru útbrotin oftast aðeins öðrum megin.', b: 'Gu 590; Gr 109', r: ['zos_del'] } },
      { id: 'auga', n: 'Andlit og auga', p: [0.25, 6.65, 0.85], hl: -80, sv: 'blettur', d: 7, m: 'Getur skaðað sjónina', med: { h: 'Veiran getur líka búið í heilataug', x: 'Ef hún vaknar í þrenndartaug geta blöðrur komið við augað og hornhimnan bólgnað. Það þarf að meðhöndla fljótt.', b: 'Ro 828', r: ['zos_del'] } },
    ],
  },
  bilun: {
    sena: 'Hudgeiri', horn: HORN, lykill: LYKILL,
    heil: { h: 'Veiran sefur og T-frumur gæta hennar', x: 'Erfðaefni veirunnar liggur í kjarna taugafrumnanna. Engar nýjar veirur verða til.', b: 'Ro 310, 828', r: ['zos_del'] },
    sjuk: { h: 'Veiran fer út eftir símanum', x: 'Hún fjölgar sér í hnoðinu og berst með tauginni út í húð. Þar koma blöðrur í einum húðgeira.', b: 'Gu 590', r: ['zos_del'] },
  },
  framvinda: {
    sena: 'Hudgeiri', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Dvali', h: 'Hlaupabólan er löngu búin', x: 'Veiran faldi sig í bakrótarhnoðum. T-frumur halda henni niðri.', b: 'Ro 828; 261', r: ['zos_del'] },
      { n: 'Vörnin dvínar', h: 'Færri T-frumur þekkja veiruna', x: 'Þetta gerist með aldri eða þegar ónæmiskerfið er bælt, til dæmis af lyfjum eða sjúkdómi.', b: 'Ja 572, 587', r: ['zos_del'] },
      { n: 'Veiran vaknar', h: 'Verkurinn kemur oft fyrst', x: 'Taugafrumurnar sýkjast og senda verkjaboð. Um leið berst veiran út eftir símunum.', b: 'Gu 590', r: ['zos_del'] },
      { n: 'Útbrot', h: 'Blöðrur í einu belti', x: 'Þær koma á fáum dögum og fyllast af vökva með veirum í.', b: 'Gu 590; Ro 311', r: ['zos_del'] },
      { n: 'Eftir á', h: 'Húðin grær en taugin getur verið sködduð', x: 'Blöðrurnar hrúðra á 7–10 dögum. Hjá sumum heldur verkurinn áfram í mánuði eða ár.', b: 'Ro 828', r: ['zos_del', 'zos_utp'] },
    ],
    smatt: 'Vökvinn í blöðrunum smitar. Sá sem hefur ekki fengið hlaupabólu fær þá hlaupabólu, ekki ristil.',
  },
  einkenni: [
    { id: 'verkur', n: 'Brennandi verkur', p: [0.95, 2.9, 0.8], x: 'Hann nær hálfan hring um líkamann og kemur oft á undan útbrotunum.', kedja: ['Verkjaboð berast til mænunnar.', 'Taugafrumurnar í hnoðinu eru sýktar.', 'Veiran er vöknuð.'], b: 'Gu 590', r: ['zos_del'] },
    { id: 'blodrur', n: 'Blöðrur', p: [1, 3.2, 0.75], x: 'Þær eru í þyrpingu á rauðri húð.', kedja: ['Húðfrumur losna í sundur og vökvi safnast á milli.', 'Veiran sýkir húðþekjuna.', 'Hún kom út eftir skyntauginni.'], b: 'Gu 590; Ro 311', r: ['zos_del'] },
    { id: 'snerting', n: 'Sárt undan fötum', p: [0.9, 2.4, 0.8], x: 'Létt snerting getur meitt.', kedja: ['Mænan túlkar snertiboð sem verk.', 'Skemmdar taugar senda röng boð.', 'Bólgan skaðaði taugafrumur og mýli.'], r: ['zos_del'] },
    { id: 'langvinn', n: 'Verkur sem fer ekki', p: [0.6, 3.6, -0.5], x: 'Taugaverkur eftir ristil er verkur sem varir lengur en 90 daga frá útbrotum. Hann er algengari eftir því sem fólk er eldra.', kedja: ['Taugin sendir boð þó að húðin sé gróin.', 'Símar og mýli eru skemmd.', 'Bólgan í hnoðinu var mikil.'], b: 'Ro 828', r: ['zos_del'] },
  ],
  maeling: {
    h: 'Útlitið segir oftast nóg', x: 'Blöðrur í einum húðgeira öðrum megin eru dæmigerðar. Sýni er tekið ef vafi er.', r: ['zos_del'],
    lidir: [
      { id: 'dreif', n: 'Dreifing', heil: 'Engin útbrot.', x: 'Eitt belti öðrum megin. Hlaupabóla er dreifð um allan líkamann.', b: 'Gu 590', r: ['zos_del'], s: 0.9 },
      { id: 'pcr', n: 'PCR úr blöðru', heil: 'Ekkert erfðaefni úr veirunni.', x: 'Prófið finnur erfðaefni veirunnar í blöðruvökva. Það er nákvæmasta prófið.', r: ['zos_del'], s: 1 },
      { id: 'igg', n: 'IgG-mótefni', heil: 'Til staðar eftir hlaupabólu eða bólusetningu.', x: 'Sýnir að veiran hafi einhvern tímann verið í líkamanum. Það segir ekkert um hvort ristill sé í gangi.', r: ['zos_del'], s: 0.3 },
    ],
  },
  kedja: ['Veiran liggur í dvala í taugafrumum', 'T-frumuvörnin dvínar', 'Veiran fjölgar sér og fer út eftir tauginni', 'Blöðrur og verkur í einum húðgeira'],
  lyf: [],
  inngrip: [
    { id: 'aciklovir', n: 'Aciklóvír', hlekkur: 2, an: 3, med: 5, h: 'Lyfið virkjast í sýktum frumum', x: 'Ensím úr veirunni sjálfri breytir lyfinu í virkt form. Það sest í nýja DNA-keðju veirunnar og stöðvar hana. Ef meðferð hefst innan 72 klst. frá útbrotum styttast verkir og gróandi.', b: 'RD 685; GG 1600', r: ['zos_del'] },
    { id: 'bolusetning', n: 'Bólusetning', hlekkur: 1, an: 1, med: 6, h: 'Fleiri T-frumur á verði', x: 'Bóluefnið inniheldur eitt prótein af yfirborði veirunnar og ónæmisglæði. Ónæmiskerfið rifjar upp hvernig á að halda veirunni niðri.', r: ['zos_del'] },
  ],
  spurn: [
    { q: 'Hvar liggur veiran á milli hlaupabólu og ristils?', o: ['Í taugafrumum í bakrótarhnoðum', 'Í rauðum blóðkornum', 'Í ysta lagi húðarinnar', 'Í lifrarfrumum'], x: 'Hún getur líka legið í hnoðum heilatauga.', b: 'Ro 828; 261', r: ['zos_del'] },
    { q: 'Af hverju eru útbrotin aðeins öðrum megin?', o: ['Ein mænutaug þjónar einum húðgeira', 'Blóðið rennur aðeins þangað', 'Húðin er þykkari hinum megin', 'Mótefni verja vinstri hliðina'], x: 'Veiran vaknar yfirleitt í einu hnoði og fylgir tauginni þaðan.', b: 'Gu 590', r: ['zos_del'] },
    { q: 'Af hverju hefur aciklóvír lítil áhrif á heilbrigðar frumur?', o: ['Ensím úr veirunni þarf til að virkja það', 'Það kemst aldrei inn í þær', 'Það binst aðeins við blóðflögur', 'Lifrin eyðir því strax'], x: 'Auk þess hefur virka formið miklu meiri áhrif á DNA-pólýmerasa veirunnar en okkar.', b: 'RD 685' },
    { q: 'Hvað fær sá sem smitast af ristli og hefur aldrei fengið hlaupabólu?', o: ['Hlaupabólu', 'Ristil', 'Mislinga', 'Áblástur'], x: 'Ristill kemur aðeins þegar veira sem er þegar í taugunum vaknar.', r: ['zos_utp'] },
  ],
  visb: ['Næstum allir sem fá þetta fengu aðra sýkingu löngu áður.', 'Verkurinn kemur oft á undan útbrotunum.', 'Blöðrurnar fylgja einni taug.', 'Þær stoppa við miðlínu líkamans.'],
}
