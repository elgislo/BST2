import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#ffc84a', 'Orka'], ['#9ab0ff', 'Hormón frá heiladingli'], ['#b48ad8', 'Eggbú']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1, 0.9, 14], a: [0.45, 0, 0] }
export const lystarstol: Sjukdomur = {
  id: 'lystarstol', n: 'Lystarstol', flokkur: 'gedheilsa', lina: 'Líkaminn fer að spara orku', litur: '#ffc84a', iBlodi: true, leit: 'átröskun anorexia lotugræðgi búlimía svelti matur',
  hvar: {
    h: 'Allur líkaminn sparar', x: 'Lystarstol er geðröskun sem hefur áhrif á flest líffæri. Það er ekki val og getur komið fyrir hvern sem er. Smelltu á stað.', b: 'Ro 295, 296', r: ['ge_lystgen'],
    stadir: [
      { id: 'undirstuka', n: 'Undirstúka', p: [0.05, 6.92, 0.2], hl: 90, lif: ['undirstuka'], d: 7, m: 'Dregur úr hormónum', an: { h: 'Fylgist með orkunni', x: 'Hún nemur hormónið leptín úr fituvef og veit þannig hve mikill forðinn er.', b: 'Gu 849' }, med: { h: 'Skiptir í sparnað', x: 'Hún losar minna GnRH og þá hætta eggjastokkarnir að fá boð.', b: 'Ro 296', r: ['ge_lyststart'] } },
      { id: 'hjarta', n: 'Hjarta', p: [0.2, 3.95, 0.8], hl: 90, lif: ['hjarta'], d: 9, m: 'Slær hægt', an: { h: 'Jafn taktur', x: 'Kalíum heldur hjartsláttartaktinum stöðugum.', b: 'Gu 361' }, med: { h: 'Hægt og viðkvæmt', x: 'Lítið kalíum í blóði getur valdið lífshættulegum takttruflunum.', b: 'Ro 296' } },
      { id: 'bein', n: 'Bein', p: [0.95, -0.55, 0], hl: 90, sv: 'blettur', d: 9, m: 'Þéttnin minnkar', an: { h: 'Byggt upp og brotið niður', x: 'Estrógen hjálpar til við að halda beinunum þéttum.', b: 'Ro 296' }, med: { h: 'Þynnri bein', x: 'Estrógenið er lágt og beinin tapa þéttni eins og eftir tíðahvörf.', b: 'Ro 296' } },
      { id: 'skjaldkirtill', n: 'Skjaldkirtill', p: [0.05, 5.25, 0.6], hl: -90, sv: 'blettur', d: 8, m: 'Hægir á', an: { h: 'Stillir hraðann', x: 'Hormón hans ráða því hve hratt frumurnar brenna.', b: 'Gu 907' }, med: { h: 'Hægari brennsla', x: 'Þá verður fólki kalt, hægðir tregar og hjartslátturinn hægur.', b: 'Ro 296' } },
    ],
  },
  bilun: {
    sena: 'Sparnadur', horn: HORN, lykill: LYKILL,
    heil: { h: 'Nóg handa öllum', x: 'Blóðið ber orku til allra líffæra og hormónin halda tíðahringnum gangandi.', b: 'Gu 849; Ro 296' },
    sjuk: { h: 'Slökkt á því sem getur beðið', x: 'Orkan dugar ekki. Heilinn dregur úr hormónum, hjartað hægir á sér og beinin þynnast.', b: 'Ro 296', r: ['ge_fazeli'] },
  },
  framvinda: {
    sena: 'Sparnadur', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Áður en það byrjar', h: 'Margt kemur saman', x: 'Erfðir skipta miklu og tengjast bæði geðheilsu og efnaskiptum. Enginn einn á sökina.', r: ['ge_lystgen'] },
      { n: 'Fyrstu merkin', h: 'Hugsunin þrengist', x: 'Hugsanir um mat og líkamann taka sífellt meira pláss. Orkan minnkar.', b: 'Ro 295, 296' },
      { n: 'Svelti', h: 'Líkaminn sparar', x: 'Tíðir hætta, fólki verður kalt og hjartað slær hægt. Truflun á söltum getur orðið lífshættuleg.', b: 'Ro 296' },
      { n: 'Næring á ný', h: 'Varlega af stað', x: 'Fosfat í blóði getur fallið hratt þegar næring hefst eftir mikið svelti. Þess vegna er fylgst náið með.', r: ['ge_fosfat'] },
      { n: 'Bati', h: 'Kerfin fara aftur í gang', x: 'Hormón og flest annað jafnar sig þegar líkaminn fær næga orku. Beinin eru undantekning og ná sér oft ekki að fullu.', r: ['ge_lyststart', 'ge_lystbein'] },
    ],
    smatt: 'Ef þú þekkir þetta hjá þér eða öðrum er gott að tala við heilsugæsluna. Hjálparsíminn 1717 er opinn allan sólarhringinn og 112 í neyð.',
  },
  einkenni: [
    { id: 'kuldi', n: 'Kulvísi', p: [2.88, -1.35, 0.45], x: 'Hendurnar eru kaldar þótt hlýtt sé inni.', kedja: ['Frumurnar mynda minni hita.', 'Skjaldkirtillinn losar minna af hormónum.', 'Líkaminn sparar orku.'], b: 'Ro 296' },
    { id: 'tidir', n: 'Tíðir hætta', p: [0.05, 0.1, 0.6], x: 'Blæðingar verða óreglulegar eða hætta.', kedja: ['Eggjastokkarnir fá ekki boð.', 'Heiladingullinn losar minna LH og FSH.', 'Undirstúkan losar minna GnRH.', 'Orkuna vantar.'], b: 'Ro 296', r: ['ge_lyststart'] },
    { id: 'svimi', n: 'Hægur hjartsláttur', p: [0.2, 3.95, 0.8], x: 'Púlsinn er hægur þótt fólk sé ekki í þjálfun.', kedja: ['Minna er af skjaldkirtilshormónum.', 'Líkaminn sparar orku.'], b: 'Ro 296' },
    { id: 'har', n: 'Fíngerð líkamshár', p: [2.2, 1.15, 0.35], x: 'Húðin er þurr og fíngerð, ljós hár vaxa á líkamanum.', kedja: ['Húð og hár breytast þegar næringu vantar.', 'Skjaldkirtillinn hægir líka á sér.'], b: 'Ro 296' },
  ],
  maeling: {
    h: 'Hvað er skoðað?', x: 'Greiningin byggist á viðtali. Líkaminn er skoðaður til að sjá hvort hætta sé á ferð. Útlitið segir ekki allt.', b: 'Ro 295, 296',
    lidir: [
      { id: 'vidtal', n: 'Viðtal', heil: 'Matur er bara matur.', x: 'Spurt er um hugsanir, hræðslu við mat og líðan.', b: 'Ro 295, 296', s: 0.25 },
      { id: 'hjarta', n: 'Hjartalínurit', heil: 'Jafn og eðlilegur taktur.', x: 'Hægur taktur eða truflanir.', b: 'Ro 296', s: 0.5 },
      { id: 'solt', n: 'Sölt í blóði', heil: 'Kalíum og fosfat eru eðlileg.', x: 'Of lítið kalíum er hættulegt hjartanu. Fosfat getur fallið þegar næring hefst.', b: 'Ro 296', r: ['ge_fosfat'], s: 0.75 },
      { id: 'bein', n: 'Beinþéttni', heil: 'Þétt bein.', x: 'Þéttnin er minni og hætta á brotum eykst.', b: 'Ro 296', r: ['ge_fazeli'], s: 0.5 },
    ],
  },
  kedja: ['Of lítil orka', 'Undirstúkan sparar', 'Hormónin falla', 'Hjarta, bein og tíðahringur líða fyrir'], lyf: [],
  inngrip: [
    { id: 'naering', n: 'Næring undir eftirliti', hlekkur: 0, an: 2, med: 3, h: 'Orkan kemur aftur', x: 'Þegar næring hefst kallar insúlín fosfat inn í frumurnar og þá getur það fallið í blóði. Þess vegna er farið varlega og blóðið mælt.', r: ['ge_fosfat'] },
    { id: 'fjolskylda', n: 'Fjölskyldumeðferð', hlekkur: 0, an: 2, med: 4, h: 'Fjölskyldan hjálpar til', x: 'Foreldrar unglings taka tímabundið þátt í máltíðunum með stuðningi teymis. Í rannsóknum þyngdust unglingar meira en í einstaklingsviðtölum, en munurinn var óljós þegar frá leið.', r: ['ge_lystfjol'] },
  ],
  spurn: [
    { q: 'Af hverju hætta tíðir í lystarstoli?', o: ['Undirstúkan losar minna GnRH', 'Legið hættir að vaxa', 'Estrógen verður of hátt', 'Skjaldkirtillinn verður ofvirkur'], x: 'Þá losar heiladingullinn minna LH og FSH.', b: 'Ro 296' },
    { q: 'Hvaða truflun á söltum er sérlega hættuleg hjartanu?', o: ['Of lítið kalíum', 'Of mikið járn', 'Of mikið joð', 'Of lítið flúor'], x: 'Hún getur valdið takttruflunum og skyndidauða.', b: 'Ro 296' },
    { q: 'Af hverju minnkar beinþéttnin?', o: ['Estrógen er lágt', 'Of mikið kalk í fæðu', 'Of mikið D-vítamín', 'Of mikil hvíld'], x: 'Áhrifin líkjast því sem gerist eftir tíðahvörf.', b: 'Ro 296' },
    { q: 'Hvað getur fallið í blóði þegar næring hefst aftur?', o: ['Fosfat', 'Blóðrauði', 'Kólesteról', 'Súrefni'], x: 'Þess vegna er næring aukin varlega og blóðið mælt.', r: ['ge_fosfat'] },
  ],
  visb: ['17 ára stúlka er alltaf í peysu og kalt þótt sumar sé.', 'Hún er hætt að borða með fjölskyldunni.', 'Tíðir hafa ekki komið í hálft ár og púlsinn er hægur.', 'Hún er mjög hrædd við að þyngjast.'],
}
