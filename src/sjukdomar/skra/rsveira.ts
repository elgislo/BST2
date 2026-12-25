import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#5cc050', 'RS-veira'], ['#ffb43c', 'F-prótein'], ['#a4b468', 'Sýkt fruma'], ['#b8c070', 'Slím'], ['#9ad8ff', 'Loft'], ['#6cc8e8', 'Mótefni']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const rsveira: Sjukdomur = {
  id: 'rsveira', n: 'RS-veira', flokkur: 'syking', iBlodi: false, lina: 'Veira sem stíflar minnstu loftvegi ungbarna', litur: '#7cc070', leit: 'rs veira rsv berkjungabólga ungbarn hvæs hósti kvef respiratory syncytial virus bronchiolitis nirsevimab',
  hvar: {
    h: 'Úr nefinu niður í berklinga', x: 'Nánast öll börn smitast fyrir tveggja ára aldur. Hjá flestum er þetta kvef. Smelltu á stað.', r: ['rsv_frum', 'rsv_lancet'],
    stadir: [
      { id: 'nef', n: 'Nef', p: [0.05, 6.15, 0.75], hl: 90, sv: 'blettur', d: 7, m: 'Byrjar sem kvef', med: { h: 'Nefrennsli í nokkra daga', x: 'Ung börn anda með nefinu. Stíflað nef gerir þeim því erfitt fyrir að drekka.', r: ['rsv_lancet'] } },
      { id: 'berklingar', n: 'Berklingar', p: [-0.95, 3.7, 0.6], hl: -90, lif: ['berkjur', 'lungu'], d: 8, m: 'Stíflast', an: { h: 'Mjóstu loftvegirnir', x: 'Þeir liggja að lungnablöðrunum. Í ungbörnum eru þeir um helmingi mjórri en í fullorðnum.', b: '435', r: ['rsv_vefur'] }, med: { h: 'Bjúgur, slím og dauðar frumur', x: 'Það þarf lítið til að loka svona mjóum loftvegi.', r: ['rsv_vefur'] } },
      { id: 'blodrur', n: 'Lungnablöðrur', p: [0.95, 3.6, 0.6], hl: 90, lif: ['lungu'], d: 8, m: 'Loftið lokast inni', med: { h: 'Sumar þenjast, aðrar falla saman', x: 'Þá kemst minna súrefni í blóðið.', r: ['rsv_vefur'] } },
    ],
  },
  bilun: {
    sena: 'Berklingur', horn: HORN, lykill: LYKILL,
    heil: { h: 'Loftið fer inn og út', x: 'Bifhárin flytja slím upp á við og lungnablöðrurnar tæmast í útöndun.', b: '432, 435' },
    sjuk: { h: 'Tappi í berklingnum', x: 'Sýktar frumur losna og blandast slími. Veggurinn bólgnar um leið. Loft kemst inn en illa út.', r: ['rsv_vefur'] },
  },
  framvinda: {
    sena: 'Berklingur', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Opinn berklingur', x: 'Í 2–4 mánaða barni er hann um 0,12 mm í þvermál. Í fullorðnum er hann um 0,25 mm.', r: ['rsv_vefur'] },
      { n: 'Smit', h: 'F-próteinið opnar leiðina', x: 'Það skýst fram og dregur himnur veiru og frumu saman. Erfðaefnið kemst þá inn.', r: ['rsv_f'] },
      { n: 'Sýkt þekja', h: 'Bifhárin hætta að slá', x: 'Sýktar frumur bólgna og losna. Þær geta líka runnið saman í risafrumur.', r: ['rsv_vefur', 'rsv_f'] },
      { n: 'Berkjungabólga', h: 'Barnið á erfitt með að anda', x: 'Það andar hratt, húðin sogast inn á milli rifbeina og það hvæsir. Börn á fyrstu mánuðunum veikjast mest.', r: ['rsv_lancet'] },
      { n: 'Bati', h: 'Um tvær vikur', x: 'Hjá 10–20% standa einkennin enn eftir þrjár vikur.', r: ['rsv_lancet'] },
    ],
    smatt: 'Öndunarhlé, blár litur á vörum eða barn sem vill ekki drekka eða er mjög slappt þarf læknishjálp strax.',
  },
  einkenni: [
    { id: 'hvaes', n: 'Hvæs og hröð öndun', p: [-0.95, 3.9, 0.6], x: 'Loftið kemst illa út úr lungunum.', kedja: ['Það þrýstist um þröngan loftveg.', 'Slím, frumur og bjúgur þrengja hann.', 'Veiran skemmir bifhárafrumur.'], r: ['rsv_lancet', 'rsv_vefur'] },
    { id: 'inndraettir', n: 'Húðin sogast inn á milli rifbeina', p: [0.9, 3.2, 0.6], x: 'Barnið notar meiri kraft til að anda.', kedja: ['Mótstaðan í loftvegunum er mikil.', 'Berklingarnir eru stíflaðir.'], r: ['rsv_lancet'] },
    { id: 'drekka', n: 'Drekkur illa', p: [0.05, 5.95, 0.75], x: 'Þá getur vantað vökva.', kedja: ['Barnið nær ekki að anda og sjúga í einu.', 'Nefið er stíflað og öndunin erfið.'], r: ['rsv_lancet'] },
    { id: 'hle', n: 'Öndunarhlé', p: [0.02, 5.2, 0.45], x: 'Þau koma helst hjá yngstu börnunum og fyrirburum, stundum áður en önnur einkenni sjást.', kedja: ['Öndunin stöðvast um stund.', 'Mjög ungt barn hefur smitast.'], r: ['rsv_lancet'] },
  ],
  maeling: {
    h: 'Hvernig greinist það?', x: 'Sagan og hlustun duga yfirleitt.', r: ['rsv_lancet'],
    lidir: [
      { id: 'hlustun', n: 'Hlustun og öndunartíðni', heil: 'Hljóðlát öndun.', x: 'Hvæs og brak heyrist. Öndunin er hröð og hljóðin breytast frá einni mínútu til annarrar þegar slím færist til.', r: ['rsv_lancet'], s: 0.75 },
      { id: 'mettun', n: 'Súrefnismettun', heil: 'Rauðu blóðkornin eru nær fullhlaðin súrefni.', x: 'Nemi á fingri eða tá sýnir hvort súrefnið nær út í blóðið.', b: '444', r: ['rsv_lancet'], s: 0.75 },
      { id: 'strok', n: 'Strok úr nefi', heil: 'Engin veira finnst.', x: 'Strokið sýnir hvaða veira er á ferð. Leiðbeiningar sumra landa mæla aðeins með því á sjúkrahúsum.', r: ['rsv_lancet'], s: 0.25 },
    ],
  },
  kedja: ['F-prótein opnar frumuna', 'Þekjan sýkist og losnar', 'Berklingurinn stíflast', 'Minna súrefni í blóði'],
  lyf: [],
  inngrip: [
    { id: 'nirsevimab', n: 'Nirsevimab', hlekkur: 0, an: 3, med: 5, h: 'Tilbúið mótefni gegn F-próteini', x: 'Mótefnið sest á próteinið svo það getur ekki skotist fram. Eftir eina sprautu þurftu 1,2% barna læknishjálp vegna sýkingar neðri loftvega en 5,0% án hennar.', r: ['rsv_nirs', 'rsv_f'] },
    { id: 'bolusetning', n: 'Bólusetning á meðgöngu', hlekkur: 0, an: 3, med: 6, h: 'Mótefni frá móðurinni', x: 'Hún myndar mótefni sem fara yfir fylgjuna. Alvarlegum veikindum fækkaði um 82% fyrstu 90 dagana eftir fæðingu.', b: 'Ja 426', r: ['rsv_bolu'] },
    { id: 'surefni', n: 'Súrefni og vökvi', hlekkur: 3, an: 3, med: 7, h: 'Stuðningur á meðan barnið jafnar sig', x: 'Berkjuvíkkandi lyf og sterar gagnast ekki við fyrsta kast. Tappinn og bjúgurinn eru áfram þótt vöðvinn slakni.', r: ['rsv_lancet', 'rsv_vefur'] },
  ],
  spurn: [
    { q: 'Hvað stíflar berklingana?', o: ['Dauðar frumur, slím og bjúgur', 'Matur', 'Blóðtappi', 'Krabbamein'], x: 'Sýktar bifhárafrumur losna og safnast í þröngan loftveg.', r: ['rsv_vefur'] },
    { q: 'Hvers vegna veikjast ungbörn mest?', o: ['Loftvegir þeirra eru mjög mjóir', 'Þau hafa engin bifhár', 'Þau hafa engar lungnablöðrur', 'Veiran lifir aðeins í mjólk'], x: 'Lítil bólga lokar mjóu röri.', r: ['rsv_vefur'] },
    { q: 'Hvað gerir F-próteinið?', o: ['Lætur himnur veiru og frumu renna saman', 'Klippir erfðaefnið', 'Flytur súrefni', 'Myndar slím'], x: 'Mótefni gegn því koma í veg fyrir að veiran komist inn.', r: ['rsv_f'] },
    { q: 'Hvernig ver bólusetning á meðgöngu barnið?', o: ['Mótefni móðurinnar fara yfir fylgjuna', 'Barnið fær veiruna í litlum skammti', 'Lungun þroskast hraðar', 'Loftvegirnir víkka'], x: 'Barnið fæðist með mótefnin.', b: 'Ja 426', r: ['rsv_bolu'] },
  ],
  visb: ['Ég er á ferðinni á veturna.', 'Nánast öll börn hitta mig fyrir tveggja ára aldur.', 'Flestir fá kvef en ungbörn geta átt erfitt með að anda.', 'Ég get látið frumur renna saman og stíflað berklinga.'],
}
