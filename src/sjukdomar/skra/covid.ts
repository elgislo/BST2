import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#e8484a', 'Gaddaprótein'], ['#8f9fb8', 'Hjúpur veirunnar'], ['#4fb89a', 'ACE2'], ['#ff8a6a', 'RNA veirunnar'], ['#7fd0ff', 'Mótefni'], ['#e8b06a', 'Vökvi']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.4, 0, 17.5], a: [0.8, -0.75, 0] }
export const covid: Sjukdomur = {
  id: 'covid', n: 'Covid-19', flokkur: 'syking', lina: 'Veiran, bóluefnið og lungun', litur: '#8f9fb8', leit: 'kórónuveira kórónaveira sars-cov-2 corona covid langvinnt covid bóluefni mrna ace2 gaddaprótein lyktarskyn',
  hvar: {
    h: 'Byrjar í nefi og koki', x: 'Veiran berst einkum með dropum þegar fólk er nálægt hvert öðru. Framan af faraldrinum komu einkenni að jafnaði eftir fimm daga. Smelltu á stað.', r: ['cov_jama'],
    stadir: [
      { id: 'nef', n: 'Nef', p: [0.05, 6.2, 0.75], hl: 90, sv: 'blettur', d: 7, m: 'Lyktarskynið getur horfið', an: { h: 'Lyktarfrumur með stuðningsfrumum', x: 'Lyktarþekjan er efst í nefholinu. Stuðningsfrumur næra taugafrumurnar.', b: '281' }, med: { h: 'Stuðningsfrumurnar sýkjast', x: 'Veiran fannst í þeim en ekki í taugafrumunum sem skynja lykt.', r: ['cov_lykt'] } },
      { id: 'lungu', n: 'Lungu', p: [-0.95, 3.9, 0.45], hl: -90, lif: ['lungu'], m: 'Alvarlegustu veikindin', med: { h: 'Blöðrurnar skemmast', x: 'Í krufningum á 38 manns fannst bjúgur hjá 37. Þunn himna lá líka innan á blöðrunum hjá flestum.', r: ['carsana'] } },
      { id: 'aedar', n: 'Smáar æðar', p: [1, 3.3, 0.6], hl: 90, sv: 'blettur', d: 8, m: 'Blóðtappar', med: { h: 'Tappar í smáum slagæðum lungna', x: 'Þeir fundust hjá 33 af þeim 38 sem voru krufin.', r: ['carsana'] } },
    ],
  },
  bilun: {
    sena: 'Lungun', horn: { fra: [0.8, 0.2, 14.5], a: [0.3, -0.3, 0] }, lykill: [['#8f9fb8', 'Veira'], ['#e8b06a', 'Vökvi'], ['#ff9ab8', 'Himna innan á blöðrum'], ['#3a0a16', 'Blóðtappi'], ['#bfe8ff', 'Súrefni']],
    heil: { h: 'Opnar lungnablöðrur', x: 'Súrefnið fer beint yfir í háræðarnar.', b: '435' },
    sjuk: { h: 'Þrennt tefur súrefnið', x: 'Vökvi í blöðrunum, himna innan á veggjunum og tappar í æðunum. Flestir verða aldrei svona veikir.', r: ['carsana', 'cov_jama'] },
  },
  framvinda: {
    sena: 'Ferill', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Engin veira', x: 'Lungnablöðrurnar eru opnar. Sumar frumur í öndunarvegi bera próteinið ACE2 á yfirborðinu.', r: ['hoffmann', 'jackson'] },
      { n: 'Veiran', h: 'SARS-CoV-2', x: 'Hún er RNA í hjúp úr fitu. Gaddapróteinin standa út úr honum og eru lykillinn að frumunum.', r: ['jackson'] },
      { n: 'Festing', h: 'Gaddurinn hittir ACE2', x: 'Hér sjást raunverulegar byggingar próteinanna tveggja.', r: ['hoffmann', 'jackson'] },
      { n: 'Samruni', h: 'Inn í frumuna', x: 'Ensímið TMPRSS2 á frumunni klippir gaddinn. Þá rennur hjúpurinn saman við frumuhimnuna og RNA fer inn.', r: ['hoffmann', 'jackson'] },
      { n: 'Fjölgun', h: 'Fruman smíðar nýjar veirur', x: 'Hún les RNA veirunnar, býr til prótein eftir því og afritar það. Nýjar veirur fara í næstu frumur.', r: ['jackson'] },
      { n: 'Alvarleg veikindi', h: 'Lungun fyllast', x: 'Um 5% þurftu gjörgæslu árið 2020, áður en bóluefni komu.', r: ['carsana', 'cov_jama'] },
    ],
    smatt: 'Mikil mæði, verkur fyrir brjósti eða rugl þarf læknishjálp strax. Þá er hringt í 112.',
  },
  einkenni: [
    { id: 'hiti', n: 'Hiti og þurr hósti', p: [0.05, 5.1, 0.6], x: 'Þetta voru algengustu einkennin í byrjun faraldursins. Sumir fá engin.', kedja: ['Ónæmiskerfið svarar með bólgu.', 'Frumur í öndunarvegi sýkjast.', 'Gaddapróteinið opnar þær.'], r: ['cov_jama', 'jackson'] },
    { id: 'lykt', n: 'Minna lyktarskyn', p: [0.05, 6.2, 0.75], x: 'Það er algengt og stundum eina einkennið. Oftast gengur það yfir.', kedja: ['Líklega fá lyktartaugafrumurnar ekki nægan stuðning.', 'Stuðningsfrumurnar í þekjunni eru sýktar.'], r: ['cov_lykt'] },
    { id: 'maedi', n: 'Mæði', p: [-0.95, 3.9, 0.6], x: 'Meira en 75% þeirra sem lögðust inn á sjúkrahús þurftu súrefni.', kedja: ['Minna súrefni kemst í blóðið.', 'Vökvi og himnur eru í blöðrunum og tappar í æðunum.', 'Veggur blaðranna er skemmdur.'], r: ['cov_jama', 'carsana'] },
    { id: 'langt', n: 'Langvinn einkenni', p: [0.05, 7.4, 0.6], x: 'Þreyta og erfiðleikar með einbeitingu geta varað mánuðum saman. Talið er að minnst 10% sýkinga leiði til þessa.', kedja: ['Orsökin er ekki þekkt að fullu.', 'Leifar af veiru, breytt ónæmissvar og truflun í æðum eru til rannsóknar.'], r: ['cov_langt'] },
  ],
  maeling: {
    h: 'Hvernig greinist það?', x: 'Leitað er að erfðaefni veirunnar.', r: ['cov_jama'],
    lidir: [
      { id: 'pcr', n: 'PCR-próf', heil: 'Ekkert RNA úr veirunni finnst.', x: 'RNA úr stroki er afritað þar til nóg er til að mæla. Prófið getur verið neikvætt þótt fólk sé smitað. Það fer eftir sýninu og hvenær það er tekið.', r: ['cov_jama'], s: 0.8 },
      { id: 'mettun', n: 'Súrefnismettun', heil: 'Rauðu blóðkornin eru nær fullhlaðin súrefni.', x: 'Nemi á fingri sýnir hvort lungun ná að hlaða blóðið.', b: '444', r: ['cov_jama'], s: 1 },
      { id: 'mynd', n: 'Myndir og blóðprufur', heil: 'Lungun eru dökk á röntgenmynd.', x: 'Skuggar í lungum og færri eitilfrumur í blóði eru algeng. Hvorugt sannar þó að þetta sé Covid-19.', r: ['cov_jama'], s: 1 },
    ],
  },
  kedja: ['Gaddurinn festist á ACE2', 'Veiran rennur inn í frumuna', 'Fruman smíðar nýjar veirur', 'Bólga skemmir lungnablöðrurnar', 'Minna súrefni í blóði'],
  lyf: [{ id: 'nirmatrelvir', skref: 'Keðjan', hlekkur: 2 }],
  inngrip: [
    { id: 'boluefni', n: 'Bóluefni', hlekkur: 0, an: 2, med: 6, h: 'Mótefni setjast á gaddinn', x: 'mRNA-bóluefni er uppskrift að gaddapróteini. Líkaminn smíðar það og lærir að þekkja það. Í rannsókn frá 2020 veiktust 8 af þeim sem fengu bóluefnið en 162 í jafn stórum lyfleysuhópi.', r: ['polack', 'jackson'] },
    { id: 'dexa', n: 'Dexametasón', hlekkur: 3, an: 5, med: 7, h: 'Steri dregur úr bólgunni', x: 'Af fólki á sjúkrahúsi sem fékk lyfið dóu 22,9% innan 28 daga en 25,7% án þess. Færri dóu aðeins í hópnum sem þurfti súrefni eða öndunarvél.', r: ['cov_dexa'] },
    { id: 'surefni', n: 'Súrefni', hlekkur: 4, an: 5, med: 8, h: 'Meira súrefni í hverjum andardrætti', x: 'Þá fer meira súrefni í blóðið á meðan lungun jafna sig. Veiran og bólgan eru áfram.', r: ['cov_jama'] },
  ],
  spurn: [
    { q: 'Hvaða prótein á frumum notar SARS-CoV-2 til að festa sig?', o: ['ACE2', 'CD4', 'IgE', 'Insúlínviðtaka'], x: 'Gaddapróteinið passar við það.', r: ['hoffmann'] },
    { q: 'Hvað kennir mRNA-bóluefni líkamanum að þekkja?', o: ['Gaddaprótein veirunnar', 'Allt RNA veirunnar', 'ACE2', 'Fituhjúpinn'], x: 'Frumurnar smíða gaddapróteinið og ónæmiskerfið svarar því.', r: ['polack'] },
    { q: 'Hvaða frumur í nefinu sýkjast og geta skýrt minna lyktarskyn?', o: ['Stuðningsfrumur í lyktarþekjunni', 'Frumur í lyktarklumbunni', 'Rauð blóðkorn', 'Beinfrumur'], x: 'Taugafrumurnar sjálfar virtust ekki sýktar.', r: ['cov_lykt'] },
    { q: 'Hjá hverjum fækkaði dexametasón dauðsföllum?', o: ['Fólki sem þurfti súrefni eða öndunarvél', 'Öllum smituðum', 'Þeim sem voru einkennalausir', 'Engum'], x: 'Lyfið dregur úr bólgu.', r: ['cov_dexa'] },
  ],
  visb: ['Ég berst með dropum þegar fólk er nálægt hvert öðru.', 'Lyktin getur horfið.', 'Gaddarnir á mér passa við ACE2.', 'Bóluefnið gegn mér er oft úr mRNA.'],
}
