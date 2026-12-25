import { KVID, MUNN } from '../aukaverkanir'
import { hjarta, munnur, SMA, THVAG } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const NIR = '#35dba0', RIT = '#ffb02a', HORN = { fra: [0.8, 0.8, 14] as [number, number, number], a: [0.4, 0, 0] as [number, number, number] }
const HR = '2.246 óbólusettir fullorðnir í áhættuhópi, í fimm daga.'

export const nirmatrelvir: Lyfjagogn = {
  id: 'nirmatrelvir', n: 'Nirmatrelvír og rítónavír', efni: 'Nirmatrelvír og rítónavír', serheiti: ['Paxlovid'], flokkur: 'syking', lina: 'COVID-19', litur: NIR, heiti: 'Lyfin',
  ferd: [
    munnur('Tvö lyf tekin saman', 'Nirmatrelvír vinnur á veirunni. Rítónavír er með til að hitt lyfið endist lengur.', ['nirkin']),
    { id: 'tharmar', n: 'Þarmar', h: 'Fara inn í blóðið úr þörmunum', x: 'Mest er af nirmatrelvíri í blóðinu um þremur tímum eftir að það er tekið.', r: ['nirkin'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Rítónavír ver hitt lyfið', x: 'Lifrin myndi annars brjóta nirmatrelvír hratt niður með ensíminu CYP3A4. Rítónavír stíflar ensímið.', b: 'RD 685', r: ['nirkin'], vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    hjarta(' Um 69% af nirmatrelvíri eru bundin próteinum í blóðinu.', ['nirkin']),
    { id: 'lungu', n: 'Lungu og öndunarvegur', h: 'Inn í sýktar frumur', x: 'Kórónuveiran fjölgar sér í frumum öndunarvegarins. Þar inni hittir lyfið próteasa hennar.', r: ['nirupp', 'nirpro'], vegur: 'lungu', fra: 'virkt', til: 'virkt', lif: ['lungu'] },
    { id: 'nyru', n: 'Út aftur', h: 'Mest út um nýrun', x: 'Þegar CYP3A4 er stíflað sjá nýrun að mestu um að losa nirmatrelvír. Um 55% þess fundust óbreytt í þvagi.', r: ['nirkin'], vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Skærin', g: 'vefur', sena: 'Skaerin', horn: HORN, h: 'Lyfið festist þar sem klippt er', x: 'Nirmatrelvír passar í sömu kvos og keðjan. Það myndar efnatengi við amínósýruna sem klippir og keðjan kemst ekki að.', r: ['nirupp', 'nirpro'], an: ['Veiran á sín eigin skæri', 'Aðalpróteasinn er ensím veirunnar. Keðjan leggst í kvos á honum og er klippt í tvennt á ákveðnum stað.', undefined, ['nirpro', 'nirpep']], lykill: [['#6f94cf', 'Aðalpróteasi'], ['#ffc46a', 'Keðjan fyrir framan skurðinn'], ['#ff86b8', 'Keðjan fyrir aftan hann'], ['#fff07a', 'Amínósýran sem klippir'], [NIR, 'Nirmatrelvír', { medLyfi: true }]], smatt: [['Raunveruleg bygging próteasa SARS-CoV-2 með lyfinu og með bút úr keðjunni. Hann virkar aðeins sem par.', ['nirbygg', 'nirpep', 'nirpro']], ['Endum keðjunnar er bætt við.', ['nirpep']]] },
    { t: 'Keðjan', g: 'vefur', sena: 'Fjolprotein', ked: 'kedja', horn: HORN, h: 'Keðjan verður aldrei að vinnandi próteinum', x: 'Ríbósómin smíða fjölpróteinið áfram en próteasinn er stíflaður. Þá vantar vélina sem afritar RNA veirunnar.', r: ['nirupp', 'nirpro'], an: ['Mörg prótein í einni keðju', 'Ríbósóm frumunnar lesa RNA veirunnar og smíða eina langa keðju, fjölprótein. Próteasinn klippir hana í prótein sem afrita síðan RNA.', 'RD 680', ['nirpro']], lykill: [['#ff5a6a', 'RNA veirunnar'], ['#6f94cf', 'Aðalpróteasi'], ['#7d93c9', 'Ríbósóm'], [NIR, 'Nirmatrelvír', { medLyfi: true }]], smatt: [['Einfölduð mynd með tíu próteinum. Þau eru 16 og annar próteasi klippir þau fremstu frá.', ['nirpro']]] },
    { t: 'Hjálparlyfið', g: 'vefur', sena: 'Hjalparlyfid', hluti: 'Magnid', rofi: ['Eitt sér', 'Með rítónavíri'], horn: HORN, h: 'Rítónavír stíflar ensímið', x: 'Rítónavír sest á járnið í CYP3A4 og situr þar. Nirmatrelvír helmingast þá á um 7 tímum og nær að halda veirunni niðri milli skammta.', b: 'RD 685', r: ['nircyp', 'nirkin'], an: ['Lifrin eyðir lyfinu hratt', 'CYP3A4 breytir nirmatrelvíri í niðurbrotsefni. Eitt sér helmingast það á um tveimur tímum.', 'GG 129', ['nirkin']], lykill: [['#b98a5a', 'CYP3A4'], ['#e2483a', 'Hem með járni'], [NIR, 'Nirmatrelvír'], [RIT, 'Rítónavír', { medLyfi: true }]], smatt: [['Raunveruleg bygging CYP3A4 úr mönnum með rítónavíri, skorin að framan.', ['nircyp']], ['Kúrfan er reiknuð út frá helmingunartímanum.', ['nirkin']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    kedja: [['RNA veirunnar kemst inn í frumu.', 'Ríbósóm smíða langa keðju.', 'Próteasinn klippir hana í prótein.', 'Próteinin afrita RNA veirunnar.'], ['RNA veirunnar kemst inn í frumu.', 'Ríbósóm smíða langa keðju.', 'Lyfið stíflar próteasann.', 'Keðjan er óklippt og ekkert afritað.']],
  },
  ahrif: [
    { id: 'alvarleg', n: 'Alvarleg veikindi, óbólusettir', p: [-0.95, 3.9, 0.4], hl: -90, lif: ['lungu'], d: 6, m: 'Miklu færri á sjúkrahús', an: { h: '7 af 100 á sjúkrahús eða dóu', x: 'Þetta fólk var óbólusett, í áhættuhópi og fékk lyfleysu. Rannsóknin var gerð árið 2021.', r: ['nirhr'] }, med: { h: 'Færri en 1 af 100', x: 'Þau byrjuðu á lyfinu innan þriggja daga frá fyrstu einkennum. Allir 13 sem dóu í rannsókninni voru í lyfleysuhópnum.', r: ['nirhr'] } },
    { id: 'bolusett', n: 'Alvarleg veikindi, bólusettir', p: [0.85, 4.5, 0.4], hl: 90, lif: ['lungu'], m: 'Enginn munur sást', an: { h: '0,7 af 100 á sjúkrahús eða dóu', x: 'Ónæmiskerfið þekkti veiruna af bólusetningu eða fyrri sýkingu og fáir veiktust alvarlega.', r: ['nirbol'] }, med: { h: '0,8 af 100', x: 'Þetta sást í breskri rannsókn á um 3.400 manns í áhættuhópi. Kanadísk rannsókn á um 670 manns fann heldur ekki mun.', r: ['nirbol'] } },
    { id: 'veiran', n: 'Veiran í nefi og koki', p: [0.05, 6.2, 0.75], hl: 90, sv: 'blettur', blettur: 0.35, d: 7, m: 'Minna af veirunni', an: { h: 'Veiran fjölgar sér hratt', x: 'Mikið er af henni í nefi og koki fyrstu dagana.', r: ['nirhr'] }, med: { h: 'Um sjöfalt minna á fimmta degi', x: 'Miðað er við lyfleysu og fólk sem byrjaði innan þriggja daga.', r: ['nirhr'] } },
    { id: 'einkenni', n: 'Hiti, hósti og slappleiki', p: [0, 5.1, 0.6], hl: -90, sv: 'bolga', m: 'Hverfa ekki hraðar', an: { h: '13 dagar þar til einkennin voru farin', x: 'Þetta er miðgildið á lyfleysu hjá 1.296 manns. Sumir voru bólusettir en aðrir ekki.', r: ['nirsr'] }, med: { h: '12 dagar með lyfinu', x: 'Munurinn var ekki marktækur.', r: ['nirsr'] } },
    { id: 'langt', n: 'Langvinn einkenni eftir COVID-19', p: [0.05, 7.4, 0.6], hl: -90, lif: ['heili'], m: 'Óvíst', an: { h: '43 af 100 með einkenni eftir 3 mánuði', x: 'Spurt var um þreytu, mæði og minni eða einbeitingu. Þetta var lítil norsk rannsókn á 144 manns.', r: ['nirlangt'] }, med: { h: '26 af 100', x: 'Rannsóknin var stöðvuð snemma því of fáir skráðu sig. Þegar einkennin voru orðin langvinn hjálpaði lyfið ekki í annarri rannsókn á 155 manns.', r: ['nirlangt', 'nirstop'] } },
    { id: 'heimili', n: 'Fólk á sama heimili', p: [0.9, 2.2, 0.6], hl: 100, sv: 'blettur', blettur: 0.3, m: 'Kemur ekki í veg fyrir smit', an: { h: '3,9 af 100 veiktust', x: 'Allir í rannsókninni bjuggu með einhverjum sem var með COVID-19.', r: ['nirfor'] }, med: { h: '2,4 til 2,6 af 100', x: 'Munurinn var ekki marktækur, hvort sem lyfið var tekið í fimm eða tíu daga.', r: ['nirfor'] } },
  ],
  auka: [
    { id: 'bragd', n: 'Breytt bragð', p: MUNN, ley: 3, lyf: 56, af: 1000, hopur: HR, rh: ['nirhr'], h: 'Matur bragðast öðruvísi', x: 'Þetta er algengasta aukaverkunin sem er talin lyfjunum að kenna. Í annarri rannsókn fundu 5,8% fyrir henni.', r: ['nirhr', 'nirsr'] },
    { id: 'nidur', n: 'Niðurgangur', p: KVID, ley: 16, lyf: 31, af: 1000, hopur: HR, rh: ['nirhr'], h: 'Aðeins fleiri en á lyfleysu', x: 'Óþægindi í meltingarvegi eru þekkt af lyfjum sem stífla próteasa, líka þeim sem eru notuð við HIV.', b: 'RD 684', r: ['nirhr'] },
    { id: 'einhver', n: 'Aukaverkanir í heild', p: KVID, ley: 24, lyf: 23, hopur: HR, rh: ['nirhr'], h: 'Jafn margir í báðum hópum', x: 'Mörg einkennin sem voru skráð koma af sýkingunni sjálfri.', r: ['nirhr'] },
    { id: 'aftur', n: 'Veiran eykst aftur', p: [0.05, 6.2, 0.75], tala: '6 til 8 af 100', hopur: 'Tvær rannsóknir. Á lyfleysu voru það um 6 af 100.', rh: ['nirbak'], h: 'Gerist líka án lyfs', x: 'Veiran getur aukist á ný eftir fimmta dag. Það tengdist ekki sjúkrahúsvist eða dauða.', r: ['nirbak'] },
    { id: 'milli', n: 'Önnur lyf safnast upp', p: [-0.6, 2.7, 0.75], alv: true, tala: 'Á við um mörg lyf', hopur: 'Simvastatín, sum blóðþynningarlyf, hjartsláttarlyf og fleiri.', rh: ['nirhja'], h: 'CYP3A4 brýtur niður mörg önnur lyf', x: 'Rítónavír stíflar ensímið fyrir þau líka. Þá getur magn þeirra í blóði orðið hættulega mikið. Mest af áhrifunum er horfið þremur dögum eftir síðustu töku.', b: 'RD 138; GG 129', r: ['nirhja', 'nirkin'] },
    { id: 'nyru', n: 'Skert nýrnastarfsemi', p: [0.75, 2.55, 0.1], tala: 'Þrefalt meira í blóði', hopur: '8 manns með mikið skerta nýrnastarfsemi, borin saman við 10 með eðlilega.', rh: ['nirnyru'], h: 'Lyfið kemst hægar út', x: 'Nýrun sjá að mestu um að losa nirmatrelvír þegar rítónavír er með.', r: ['nirnyru', 'nirkin'] },
  ],
  spurn: [
    { q: 'Hvað stíflar nirmatrelvír?', o: ['Próteasa veirunnar', 'Gaddaprótein veirunnar', 'Ríbósóm frumunnar', 'Viðtakann ACE2'], x: 'Það festist í kvosinni þar sem keðjan er klippt.', r: ['nirupp'] },
    { q: 'Af hverju getur veiran ekki afritað RNA sitt?', o: ['Próteinin sem sjá um það eru föst í óklipptri keðju', 'RNA hennar er brotið niður', 'Kjarni frumunnar lokast', 'Veiran kemst ekki inn í frumuna'], x: 'Keðjan er smíðuð en ekki klippt.', r: ['nirpro'] },
    { q: 'Hvert er hlutverk rítónavírs í þessari meðferð?', o: ['Það stíflar CYP3A4 svo hitt lyfið endist', 'Það drepur bakteríur', 'Það opnar frumuhimnuna', 'Það lækkar hita'], x: 'Helmingunartíminn fer úr um 2 tímum í um 7.', b: 'RD 685', r: ['nirkin'] },
    { q: 'Hvað sýndi stór rannsókn á bólusettu fólki í áhættuhópi?', o: ['Jafn fáir fóru á sjúkrahús með og án lyfsins', 'Lyfið helmingaði sjúkrahúsvist', 'Lyfið jók sjúkrahúsvist mikið', 'Allir losnuðu við einkenni á einum degi'], x: 'Það voru 0,8% með lyfinu og 0,7% án þess.', r: ['nirbol'] },
  ],
}
