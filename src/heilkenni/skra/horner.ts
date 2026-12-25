import type { Heilkenni } from '../gerd'

export const horner: Heilkenni = {
  id: 'horner', n: 'Horner', lina: 'Boð sem ná ekki til annars helmings andlitsins', litur: '#6fb4e8', leit: 'horner sjáaldur augnlok sigið auga lítið sjáaldur driftaug anisocoria ptosis miosis',
  skref: [
    {
      t: 'Augun', h: 'Annað sjáaldrið er minna', x: 'Í Horner vantar boð frá driftaugum öðrum megin. Sjáaldrið verður lítið og augnlokið sígur aðeins.', b: '269; Gu 632; Gr 931', r: ['horner_yfir'], vissa: 'stadfest', sena: 'Augun',
      kostir: [
        { n: 'Í björtu', x: 'Bæði sjáöldrin dragast saman. Þá er munurinn lítill og auðvelt að missa af honum.', r: ['horner_yfir'] },
        { n: 'Ljósin slokkna', x: 'Annað sjáaldrið opnast hratt. Hitt er lengi að því og munurinn verður meiri.', r: ['horner_yfir'] },
      ],
      smatt: 'Sjónin sjálf er í lagi. Lokið sígur aðeins um 1 til 2 mm, á myndinni meira til að það sjáist.',
    },
    {
      t: 'Leiðin', h: 'Þrjár taugar í röð', x: 'Boðin fara langa leið: úr heila, niður mænu, yfir lungað og upp hálsinn. Slitni hún einhvers staðar verður útkoman svipuð.', b: '269; Gr 931; Gu 632', vissa: 'stadfest', sena: 'Leidin',
      lykill: [['#ffd070', 'Fyrsta taug'], ['#7ad8b0', 'Önnur taug'], ['#8fb0ff', 'Þriðja taug']],
      kostir: [
        { n: 'Heil leið', x: 'Boðin byrja í heilanum og enda í auga og andliti sömu megin.', b: '269; Gu 632' },
        { n: 'Fyrsta taug', x: 'Hún liggur frá heila niður í mænu. Skaði á hvorum staðnum sem er getur rofið hana.', b: '269' },
        { n: 'Önnur taug', x: 'Hún fer hjá lungnatoppinum og upp hálsinn. Æxli efst í lunga er algengasta orsökin.', b: 'Gr 931; Ro 509' },
        { n: 'Þriðja taug', x: 'Hún fylgir hálsslagæðinni upp í höfuðið. Rifa í æðinni getur skemmt hana.', b: '269', r: ['horner_yfir'] },
      ],
      smatt: 'Taugarnar eru miklu mjórri en á myndinni. Sum fæðast með Horner.',
    },
    {
      t: 'Merkin', h: 'Fjögur merki, sama ástæða', x: 'Driftaugar stýra fleiru en auganu. Þegar þær þagna sést það á öðrum helmingi andlitsins.', b: 'Gu 632; Gr 931', vissa: 'stadfest', sena: 'Merkin',
      lykill: [['#8fd0ff', 'Sviti'], ['#e0584a', 'Víðar æðar']],
      kostir: [
        { n: 'Sjáaldrið', x: 'Vöðvinn sem stækkar sjáaldrið fær engin boð. Hringvöðvinn vinnur einn og sjáaldrið helst lítið.', b: '287; Gu 632; Gr 931' },
        { n: 'Augnlokið', x: 'Lítill sléttur vöðvi hjálpar til við að halda lokinu uppi. Hann lamast og lokið sígur aðeins.', b: 'Gu 632; Gr 931' },
        { n: 'Svitinn', x: 'Svitakirtlar þurfa boð frá driftaugum. Húðin helst þurr þeim megin.', b: 'Gu 632; Gr 931' },
        { n: 'Æðarnar', x: 'Æðar í húðinni víkka þegar boðin hætta. Meira blóð fer þá um húðina.', b: 'Gu 632; Gr 931' },
      ],
      smatt: 'Ekki sjást alltaf öll merkin. Liturinn er ýktur á myndinni.',
    },
    {
      t: 'Æðin', h: 'Þegar þetta kemur skyndilega', x: 'Horner er ekki hættulegt í sjálfu sér en getur verið fyrsta merkið um annað sem liggur á að finna.', r: ['horner_yfir'], vissa: 'stadfest', sena: 'Aedin',
      lykill: [['#ffd070', 'Driftaug'], ['#c03a44', 'Blóð']],
      kostir: [
        { n: 'Heil æð', x: 'Taugin liggur utan á hálsslagæðinni og boðin komast upp.', b: '269' },
        { n: 'Rifa í æðinni', x: 'Blóð treðst inn í vegginn og hann bungar út. Þá geta boðin í tauginni rofnað og sjáaldrið minnkar.', r: ['horner_yfir'] },
      ],
      smatt: 'Lítið sjáaldur og sigið lok sem kemur skyndilega þarf að skoða strax á bráðamóttöku.',
    },
    {
      t: 'Dropar', h: 'Dropar sem afhjúpa Horner', x: 'Augnlæknar geta notað dropa með apraklónidíni til að sjá hvort þetta sé Horner.', r: ['horner_yfir'], vissa: 'stadfest', sena: 'Dropar',
      kostir: [
        { n: 'Fyrir dropa', x: 'Vöðvinn sem stækkar sjáaldrið er án boða. Hann fjölgar því viðtökum fyrir noradrenalín og verður mjög næmur.', r: ['horner_yfir'] },
        { n: 'Eftir dropa', x: 'Lyfið kveikir dauft á þessum viðtökum. Næma augað svarar og sjáaldrið stækkar. Hitt minnkar aðeins og munurinn snýst við.', r: ['horner_yfir'] },
      ],
      smatt: 'Prófið er gott en ekki fullkomið. Það segir ekki hvað olli.',
    },
  ],
  breytt: [
    { n: 'Kókaíndropar', adur: 'Kókaíndropar eru besta prófið.', nu: 'Í samanburði fann apraklónidín um 93 af hverjum 100 en kókaín um 40.', vissa: 'liklegt', r: ['horner_yfir'] },
    { n: 'Innsokkið auga', adur: 'Augað sekkur inn í höfuðið.', nu: 'Það er sjaldgæft. Augað virðist oftast bara minna af því að efra lokið sígur og það neðra lyftist.', vissa: 'stadfest', b: 'Gr 931', r: ['horner_yfir'] },
  ],
  spurn: [
    { q: 'Hvaða taugar bregðast í Horner?', o: ['Driftaugar', 'Seftaugar', 'Sjóntaugin', 'Heyrnartaugin'], x: 'Þær stækka sjáaldrið, lyfta loki og stýra svita.', b: '269; Gu 632' },
    { q: 'Hvernig er sjáaldrið þeim megin sem taugin bregst?', o: ['Lítið', 'Stórt', 'Kantað', 'Hvítt'], x: 'Vöðvinn sem stækkar það fær engin boð.', b: 'Gr 931' },
    { q: 'Hvenær sést munurinn á sjáöldrunum best?', o: ['Í myrkri', 'Í sterku ljósi', 'Þegar horft er niður', 'Eftir svefn'], x: 'Þá á sjáaldrið að stækka en gerir það illa.', r: ['horner_yfir'] },
    { q: 'Hvers vegna getur æxli efst í lunga valdið Horner?', o: ['Taugin fer hjá lungnatoppinum', 'Lungað ýtir á augað', 'Súrefnið minnkar í auganu', 'Æxlið losar dropa'], x: 'Taugin fer þar um á leið upp hálsinn.', b: 'Gr 931; Ro 509' },
    { q: 'Hvernig er húðin þeim megin?', o: ['Þurr', 'Sveitt', 'Blá', 'Köld og hvít'], x: 'Svitakirtlar fá engin boð.', b: 'Gu 632; Gr 931' },
    { q: 'Hvað er rétt um sjónina?', o: ['Hún er í lagi', 'Hún hverfur öðrum megin', 'Hún verður svarthvít', 'Hún verður tvöföld'], x: 'Horner breytir sjáaldri og loki en ekki sjóninni.', r: ['horner_yfir'] },
  ],
}
