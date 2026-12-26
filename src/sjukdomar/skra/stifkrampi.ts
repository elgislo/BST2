import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#b8c81c', 'Eitur'], ['#7a5ab8', 'Bakterían'], ['#3f9a64', 'Hömlunarfruma'], ['#4a9cf0', 'Glýsín og GABA'], ['#d84890', 'Synaptobrevin'], ['#ff9a4a', 'Tvíhöfði og taugin í hann'], ['#5aa8ff', 'Þríhöfði og taugin í hann']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const stifkrampi: Sjukdomur = {
  id: 'stifkrampi', n: 'Stífkrampi', flokkur: 'syking', lina: 'Eitur slekkur á hömlun í mænunni', litur: '#b8c81c', leit: 'stífkrampi tetanus lockjaw ginklofi clostridium tetani eitur sár bólusetning kjálkar læsast krampar',
  hvar: {
    h: 'Úr litlu sári upp í mænu', x: 'Bakterían situr kyrr í sárinu. Það er eitrið sem ferðast og veldur krömpum. Smelltu á stað.', b: 'Ja 44', r: ['stk_lancet'],
    stadir: [
      { id: 'sar', n: 'Sár á hendi', p: [2.88, -1.35, 0.45], hl: 40, sv: 'blettur', d: 9, m: 'Bakterían vex hér', an: { h: 'Húðin heldur sýklum úti', x: 'Gró bakteríunnar eru um allt í jarðvegi og saur. Heil húð hleypir þeim ekki inn.', b: '101, 411', r: ['stk_lancet'] }, med: { h: 'Gróin vakna þar sem súrefni vantar', x: 'Djúpt sár eða dauður vefur hentar þeim vel. Oft er sárið samt lítið og jafnvel gróið.', b: '442; Ro 312', r: ['stk_lancet'] } },
      { id: 'maena', n: 'Mæna', p: [0.05, 2.9, -0.3], hl: -110, sv: 'blettur', d: 9, m: 'Hömlunin hverfur', an: { h: 'Örvun og hömlun í jafnvægi', x: 'Þegar einn vöðvi spennist sér mænan til þess að vöðvinn á móti slaki á.', b: 'Gu 566, 662' }, med: { h: 'Eitrið sest í hömlunarfrumur', x: 'Þær hætta að losa glýsín og GABA. Hreyfifrumurnar senda þá boð án hvíldar.', b: 'RD 497', r: ['stk_lancet'] } },
      { id: 'kjalki', n: 'Kjálki', p: [0.42, 5.95, 0.55], hl: 90, sv: 'blettur', d: 8, m: 'Læsist oft fyrst', an: { h: 'Tyggivöðvinn', x: 'Hann lokar munninum og er mjög kraftmikill.', b: '195' }, med: { h: 'Munnurinn opnast ekki', x: 'Yfir 90% eru með læsta kjálka við komu á sjúkrahús. Andlitið getur stífnað í glotti.', b: 'RD 497', r: ['stk_lancet'] } },
      { id: 'hals', n: 'Barkakýli', p: [0.05, 5.3, 0.45], hl: -90, lif: ['barki'], d: 8, m: 'Getur lokast', an: { h: 'Leiðin niður í lungu', x: 'Loftið fer á milli raddbandanna.', b: '432' }, med: { h: 'Krampi hér stöðvar öndun', x: 'Þetta var lengi helsta dánarorsökin. Um helmingur fullorðinna þarf öndunarvél.', b: 'Ro 321', r: ['stk_lancet'] } },
      { id: 'bak', n: 'Bak og kviður', p: [0.1, 1.2, 0.8], hl: 100, sv: 'blettur', d: 11, m: 'Hart eins og borð', an: { h: 'Vöðvar halda okkur uppréttum', x: 'Bak- og kviðvöðvar togast á og halda bolnum beinum.', b: '190' }, med: { h: 'Bakið sveigist aftur', x: 'Bakvöðvarnir eru sterkari og hafa betur þegar allt spennist. Það sést sjaldnar nú því fólk fær fyrr hjálp.', b: '', r: ['stk_lancet'] } },
    ],
  },
  bilun: {
    sena: 'Stifur', horn: HORN, lykill: LYKILL,
    heil: { h: 'Annar spennist, hinn slakar á', x: 'Hömlunarfrumur í mænunni losa glýsín og GABA. Þannig fær þríhöfðinn frí á meðan tvíhöfðinn beygir olnbogann.', b: '190, 234; Gu 566' },
    sjuk: { h: 'Báðir vöðvar spennast í einu', x: 'Eitrið klippir synaptobrevin, próteinið sem blöðrurnar þurfa til að tæmast. Ekkert hemur þá hreyfifrumurnar og handleggurinn læsist.', b: 'RD 497; GG 188; Me 94', r: ['stk_lancet'] },
  },
  framvinda: {
    sena: 'Stifur', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Hömlunin virkar', x: 'Vöðvarnir skiptast á. Á ritinu sést að annar er rólegur þegar hinn er virkur.', b: '190; Gu 566' },
      { n: 'Sárið', h: 'Gró verða að bakteríum', x: 'Clostridium tetani þolir ekki súrefni en vex í dauðum vef. Fyrstu einkenni koma oftast um átta dögum síðar, sjaldan eftir þrjár vikur.', b: '442; Ro 312', r: ['stk_lancet'] },
      { n: 'Upp taugina', h: 'Eitrið ferðast öfuga leið', x: 'Taugaendar í vöðvanum taka það upp. Það er flutt eftir tauginni inn í mænu og heilastofn og þaðan í hömlunarfrumurnar.', b: 'Go 341', r: ['stk_lancet'] },
      { n: 'Stífleiki', h: 'Kjálkarnir læsast', x: 'Stífleikinn byrjar oft í andliti og færist niður. Erfitt verður að kyngja. Fólk er með fulla meðvitund.', b: 'RD 497', r: ['stk_lancet'] },
      { n: 'Krampar', h: 'Hljóð eða snerting kveikir kast', x: 'Köstin eru mjög sár og ná oft hámarki í annarri viku. Eitrið truflar líka ósjálfráða taugakerfið svo blóðþrýstingur sveiflast.', b: 'RD 497', r: ['stk_lancet'] },
    ],
    smatt: 'Ef kjálkar læsast, erfitt er að kyngja eða vöðvar stífna á dögunum eftir sár þarf að hringja strax í 112. Taugarnar og mænan eru sýnd miklu stærri en þau eru.',
  },
  einkenni: [
    { id: 'kjalki', n: 'Læstir kjálkar', p: [0.42, 5.95, 0.55], x: 'Oft fyrsta merkið.', kedja: ['Tyggivöðvinn slakar aldrei á.', 'Hreyfifrumurnar í heilastofni fá enga hömlun.', 'Eitrið hefur stöðvað losun glýsíns og GABA.'], b: '195; RD 497', r: ['stk_lancet'] },
    { id: 'kyngja', n: 'Erfitt að kyngja', p: [0.05, 5.3, 0.45], x: 'Munnvatn getur farið ofan í lungu.', kedja: ['Vöðvar í koki herpast saman.', 'Hömlunin er horfin.', 'Eitrið barst upp í heilastofn.'], b: '', r: ['stk_lancet'] },
    { id: 'kvidur', n: 'Harður kviður og bakverkur', p: [0.1, 1.2, 0.8], x: 'Þessu hefur verið ruglað saman við lífhimnubólgu.', kedja: ['Kvið- og bakvöðvar eru spenntir allan sólarhringinn.', 'Hreyfifrumurnar fá enga hvíld.', 'Eitrið er í mænunni.'], b: '', r: ['stk_lancet'] },
    { id: 'kast', n: 'Krampaköst', p: [-2.25, 1.2, 0.3], x: 'Þau koma við hávaða, ljós eða snertingu.', kedja: ['Boðin fara í vöðva báðum megin við liðinn.', 'Lítið áreiti nægir því ekkert dempar viðbragðið.', 'Eitrið hefur slökkt á hömlunarfrumunum.'], b: 'RD 497; Gu 662', r: ['stk_lancet'] },
    { id: 'sviti', n: 'Sviti og hraður hjartsláttur', p: [0.3, 3.65, 0.75], x: 'Blóðþrýstingur rýkur upp og getur fallið skyndilega.', kedja: ['Ósjálfráða taugakerfið er hömlulaust.', 'Eitrið truflar líka frumur sem stýra því.'], b: '', r: ['stk_lancet'] },
  ],
  maeling: {
    h: 'Hvernig þekkist sjúkdómurinn?', x: 'Engin blóðprufa sannar hann. Læknir þekkir hann á einkennunum.', r: ['stk_lancet'],
    lidir: [
      { id: 'skodun', n: 'Skoðun', heil: 'Munnurinn opnast vel og vöðvar slaka á.', x: 'Kjálkar eru læstir, erfitt er að kyngja og vöðvar stífir. Meðvitundin er skýr og hiti sjaldgæfur í byrjun.', r: ['stk_lancet'], s: 0.75 },
      { id: 'sar', n: 'Leit að sári', heil: 'Ekkert sár síðustu vikur.', x: 'Oft finnst lítil rispa eða flís. Hjá allt að 30% finnst ekkert sár.', r: ['stk_lancet'], s: 0.25 },
      { id: 'pcr', n: 'Sýni úr sári', heil: 'Engin baktería.', x: 'Leitað er að geni eitursins. Neikvætt svar útilokar ekki sjúkdóminn.', r: ['stk_lancet'], s: 0.5 },
      { id: 'kalk', n: 'Kalk í blóði', heil: 'Eðlilegt.', x: 'Það er líka eðlilegt hér. Of lítið kalk í blóði getur valdið svipuðum krömpum og þess vegna er það mælt.', b: 'Gu 956', r: ['stk_lancet'], s: 1 },
    ],
  },
  kedja: ['Gró úr jarðvegi komast í sár', 'Bakterían losar eitur', 'Eitrið berst upp taugina í mænu', 'Glýsín og GABA losna ekki', 'Vöðvar spennast án hvíldar'],
  lyf: [{ id: 'diazepam', skref: 'Vöðvinn', hlekkur: 4 }],
  inngrip: [
    { id: 'hreinsun', n: 'Sárahreinsun og sýklalyf', hlekkur: 1, an: 4, med: 5, h: 'Verksmiðjan stöðvuð', x: 'Dauður vefur er skorinn burt svo bakterían missi skjólið. Metrónídasól eða penisillín drepur hana. Eitrið sem er komið inn í taugafrumur situr eftir, svo kramparnir hætta ekki strax.', b: '442; GG 1485', r: ['stk_lancet'] },
    { id: 'motefni', n: 'Mótefni gegn eitrinu', hlekkur: 2, an: 3, med: 6, h: 'Laust eitur bundið', x: 'Mótefni úr bólusettu fólki eða hestum festast á eitrið í blóði og vef. Þau ná ekki eitri sem er komið inn í frumurnar. Að gefa þau líka í mænuvökva fækkaði ekki marktækt þeim sem þurftu öndunarvél í rannsókn á 272 manns.', b: 'RD 71; GG 1024', r: ['stk_lancet', 'stk_vietnam'] },
    { id: 'ondun', n: 'Öndunarvél og vöðvaslakandi lyf', hlekkur: 4, an: 4, med: 7, h: 'Vélin andar á meðan taugarnar gróa', x: 'Lyfin stöðva boð frá taug í vöðva svo krampar geta ekki lokað öndunarveginum. Það tekur oftast 4 til 6 vikur þar til hömlunin kemur aftur. Þá þarf fruman nýtt synaptobrevin og líklega nýja taugaenda.', b: '179', r: ['stk_lancet'] },
    { id: 'bolusetning', n: 'Bólusetning', hlekkur: 2, an: 4, med: 8, h: 'Mótefnin bíða tilbúin', x: 'Bóluefnið er eitrið sjálft, gert óvirkt. Líkaminn lærir að búa til mótefni sem binda það áður en það nær í taugina. Þeir sem fá sjúkdóminn verða ekki ónæmir af honum og þurfa því líka bólusetningu.', b: '422; Ja 428; Gu 442', r: ['stk_lancet'] },
  ],
  tenglar: [['Díazepam', '#/lyf/diazepam'], ['Blóðsýking', '#/sjukdomar/blodsyking']],
  spurn: [
    { q: 'Hvað gerir eitrið í mænunni?', o: ['Stöðvar losun á glýsíni og GABA', 'Losar meira asetýlkólín', 'Eyðir vöðvafrumum', 'Leysir upp mýli'], x: 'Hömlunin hverfur og hreyfifrumurnar senda boð án hvíldar.', b: 'RD 497', r: ['stk_lancet'] },
    { q: 'Bótúlíneitur klippir sum sömu próteinin en veldur lömun. Hvers vegna?', o: ['Það verkar úti í vöðvanum og stöðvar asetýlkólín', 'Það er veikara', 'Það drepur vöðvann', 'Það fer aðeins í heilann'], x: 'Stífkrampaeitrið er flutt upp í mænu og slekkur á hömlun. Bótúlíneitur verður eftir við vöðvann og slekkur á örvun.', b: '179; RD 191', r: ['stk_lancet'] },
    { q: 'Hvers vegna duga mótefni illa þegar kramparnir eru byrjaðir?', o: ['Eitrið er þá komið inn í taugafrumur', 'Bakterían breytir sér', 'Mótefnin eyðast strax', 'Eitrið er þá horfið'], x: 'Þau binda aðeins laust eitur. Þess vegna skiptir tíminn miklu.', r: ['stk_lancet'] },
    { q: 'Hvað er ginklofi, sem var algengur í Vestmannaeyjum á 19. öld?', o: ['Stífkrampi nýbura', 'Kíghósti', 'Heilahimnubólga', 'Barnaveiki'], x: 'Allt að 60 til 70% nýbura dóu á fyrstu tveimur vikunum. Danski læknirinn Schleisner bætti hreinlæti og umhirðu naflans árið 1847 og dauðsföllum fækkaði um helming á níu mánuðum.', r: ['stk_eyjar', 'stk_eyjar2'] },
  ],
  visb: ['71 árs kona stakk sig á rósagrein í garðinum fyrir níu dögum.', 'Hún getur varla opnað munninn og á erfitt með að kyngja.', 'Hurð skellur og allur líkaminn stífnar, en hún er með fulla meðvitund.', 'Hún man ekki eftir að hafa verið bólusett.'],
}
