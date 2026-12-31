import type { Heilkenni } from '../gerd'

export const sefunar: Heilkenni = {
  id: 'sefunar', n: 'Illkynja sefunarheilkenni', lina: 'Sjaldgæf svörun við lyfjum sem loka á dópamín', litur: '#a898f0', leit: 'illkynja sefunarheilkenni neuroleptic malignant syndrome nms geðrofslyf dópamín stífni hiti',
  skref: [
    {
      t: 'Dópamínið', h: 'Dópamínboðin detta niður', x: 'Geðrofslyf loka D2-viðtökum. Örsjaldan bregst líkaminn við með stífni og háum hita.', b: 'Go 215, 1037; Me 659', r: ['nms_loraz'], vissa: 'stadfest', sena: 'Dopamin',
      lykill: [['#5ac0b8', 'Dópamín'], ['#a898f0', 'D2-viðtakar'], ['#e05a4a', 'Lyf']],
      kostir: [
        { n: 'Án lyfs', x: 'Dópamín nær til viðtakanna og boðin berast áfram.', b: 'Go 1037' },
        { n: 'Viðtakar lokaðir', x: 'Lyfið sest á viðtakana. Dópamínið er til staðar en skilar engum boðum.', b: 'Go 1037', r: ['nms_loraz'] },
        { n: 'Dópamínlyfi hætt', x: 'Það sama getur gerst ef lyf við Parkinson-sjúkdómi er stöðvað skyndilega.', b: 'Go 215, 1037' },
      ],
      smatt: 'Orðið illkynja þýðir hér hættulegt. Þetta er ekki krabbamein. Flest sem taka geðrofslyf fá þetta aldrei.',
    },
    {
      t: 'Í heilanum', h: 'Tveir staðir skipta mestu', x: 'Dópamín hjálpar til við að stýra bæði vöðvaspennu og líkamshita.', b: 'Go 1037', r: ['nms_loraz'], vissa: 'liklegt', sena: 'Stadirnir',
      kostir: [
        { n: 'Djúpkjarnar', x: 'Þar minnka boðin sem losa um vöðvana. Þeir verða stífir og skjálfa.', b: 'Go 1037' },
        { n: 'Undirstúka', x: 'Hún er hitastillir líkamans. Án dópamíns ruglast stillingin og hitinn hækkar.', b: 'Go 1037' },
      ],
      smatt: 'Ekki er vitað hvers vegna sum fá þetta en önnur ekki.',
    },
    {
      t: 'Merkin', h: 'Fjögur aðalmerki', x: 'Merkin koma oft hvert á fætur öðru á nokkrum dögum.', b: 'Go 1037, 1038; Me 659; GG 439', vissa: 'stadfest', sena: 'Merkin',
      kostir: [
        { n: 'Stífni', x: 'Vöðvar verða mjög stífir um allan líkamann.', b: 'Me 659; GG 439' },
        { n: 'Hiti', x: 'Hitinn fer yfir 38 gráður og getur orðið lífshættulegur.', b: 'Go 1038' },
        { n: 'Meðvitund', x: 'Manneskjan verður rugluð eða sljó og svarar lítið.', b: 'Go 1038; GG 439' },
        { n: 'Ósjálfráð merki', x: 'Sviti, hraður púls og blóðþrýstingur sem sveiflast upp og niður.', b: 'Go 1038; GG 439' },
      ],
      smatt: 'Stífni og hiti hjá manneskju sem tekur geðrofslyf er bráðatilvik. Hringdu í 112.',
    },
    {
      t: 'Vöðvinn', h: 'Þegar vöðvafrumur brotna', x: 'Vöðvar sem slaka aldrei á geta byrjað að brotna niður. Þá lekur innihald þeirra í blóðið.', b: 'GG 439; Go 393, 1038', vissa: 'stadfest', sena: 'Vodvinn',
      lykill: [['#e0705a', 'Mýóglóbín']],
      kostir: [
        { n: 'Stíf spenna', x: 'Vöðvinn vinnur stöðugt og hitnar.', b: 'Go 393' },
        { n: 'Lekinn', x: 'Ensímið kreatínkínasi og próteinið mýóglóbín fara í blóðið. Þess vegna er tekin blóðprufa.', b: 'GG 439; Go 1038' },
        { n: 'Nýrun', x: 'Mikið mýóglóbín getur skemmt nýrun. Vökvi í æð hjálpar til við að verja þau.', b: 'GG 439; Go 1038' },
      ],
    },
    {
      t: 'Tíminn', h: 'Dagar en ekki klukkustundir', x: 'Þetta þróast oftast á 2 til 10 dögum, oft eftir nýtt lyf eða stærri skammt.', b: 'Go 1037, 1059', vissa: 'liklegt', sena: 'Timinn',
      lykill: [['#9a8ae8', 'Illkynja sefunarheilkenni'], ['#f0b050', 'Serótónínheilkenni']],
      kostir: [
        { n: 'Illkynja sefunar', x: 'Kemur smám saman og getur varað í allt að tvær vikur eftir að lyfinu er hætt.', b: 'Go 1038, 1059' },
        { n: 'Serótónín', x: 'Serótónínheilkenni líkist þessu en kemur oftast og fer miklu hraðar. Þar eru kippir meira áberandi en stífni.', b: 'Go 1059' },
      ],
      smatt: 'Línurnar sýna dæmigerðan gang.',
    },
    {
      t: 'Meðferð', h: 'Lyfið stöðvað strax', x: 'Flest þurfa að vera á gjörgæslu á meðan líkaminn jafnar sig.', b: 'Go 1038', r: ['nms_dauda'], vissa: 'stadfest', sena: 'Medferdin',
      kostir: [
        { n: 'Lyfið stöðvað', x: 'Það skiptir mestu. Í safni 683 tilvika dóu mun fleiri þegar lyfinu var ekki hætt.', b: 'Go 1038', r: ['nms_dauda'] },
        { n: 'Kæling og vökvi', x: 'Líkaminn er kældur hratt og vökvi gefinn í æð. Hitalækkandi lyf virka ekki hér.', b: 'Go 1038' },
        { n: 'Lyf sem hjálpa', x: 'Róandi lyf slaka á vöðvum og lyf sem líkja eftir dópamíni eru stundum gefin. Rannsóknir á þeim eru fáar.', b: 'GG 439; Go 1037, 1038', r: ['nms_loraz'] },
      ],
      smatt: 'Ef ástæðan er sú að dópamínlyfi var hætt er byrjað aftur á því. Aldrei hætta á geðlyfi án þess að tala við lækni.',
    },
    {
      t: 'Hve margir', h: 'Sjaldgæft en alvarlegt', x: 'Tölur eru misjafnar því þetta er sjaldgæft og væg tilvik greinast ekki alltaf.', b: 'Go 1037', r: ['nms_dauda', 'nms_loraz'], vissa: 'liklegt', sena: 'Fjoldinn',
      kostir: [
        { n: 'Af þúsund á lyfinu', x: 'Um 1 af hverjum 1000 eða færri í þremur stórum rannsóknum. Eldri tölur eru 2 til 14 af 1000.', b: 'Go 1037', r: ['nms_hongkong', 'nms_danmork', 'nms_moskva', 'nms_skekkja'] },
        { n: 'Lifa ekki af', x: 'Um 8 af hverjum 100 dóu í safni 683 birtra tilvika.', r: ['nms_dauda'] },
      ],
      smatt: 'Stóru rannsóknirnar náðu til 79 til 298 þúsund manns hver. Samantekt á 26 mælingum sýndi að því minni sem rannsóknin var, því hærri varð talan.',
    },
  ],
  breytt: [
    { n: 'Bara gömul lyf', adur: 'Aðeins eldri geðrofslyf valda þessu.', nu: 'Nær öll geðrofslyf geta gert það, líka þau nýrri.', vissa: 'stadfest', b: 'Go 1037; Me 662', r: ['nms_loraz'] },
    { n: 'Alltaf stífni og hiti', adur: 'Án hita og stífni er þetta ekki illkynja sefunarheilkenni.', nu: 'Til er vægari mynd þar sem annað eða bæði vantar. Hana er auðvelt að missa af.', vissa: 'liklegt', r: ['nms_loraz'] },
    { n: 'Lórazepam', adur: 'Engin lyf flýta fyrir bata.', nu: 'Í 15 birtum tilvikum batnaði 12 eftir lórazepam. Þetta eru fá tilvik og enginn samanburður var gerður.', vissa: 'ovist', r: ['nms_loraz'] },
  ],
  spurn: [
    { q: 'Hvaða boðefni skortir áhrif í illkynja sefunarheilkenni?', o: ['Dópamín', 'Serótónín', 'Histamín', 'Adrenalín'], x: 'Viðtakar þess eru lokaðir eða of lítið er af því.', b: 'Go 1037' },
    { q: 'Hvaða fjögur merki einkenna það?', o: ['Stífni, hiti, breytt meðvitund og óstöðugt ósjálfráða taugakerfi', 'Hósti, nefrennsli, hiti og hálsbólga', 'Útbrot, kláði, bjúgur og hnerri', 'Verkur, dofi, sjóntruflun og svimi'], x: 'Þau koma oft á nokkrum dögum.', b: 'Me 659; GG 439' },
    { q: 'Hver er munurinn á tímanum miðað við serótónínheilkenni?', o: ['Þetta kemur hægar og varir lengur', 'Þetta kemur hraðar', 'Enginn munur', 'Þetta kemur aðeins á nóttunni'], x: 'Dagar til vikur á móti klukkustundum.', b: 'Go 1059' },
    { q: 'Hvers vegna eru nýrun í hættu?', o: ['Mýóglóbín úr vöðvum getur skemmt þau', 'Lyfið stíflar þvagrásina', 'Dópamín eyðir þeim', 'Þau kólna'], x: 'Vökvi í æð ver þau.', b: 'GG 439; Go 1038' },
    { q: 'Hvað er mikilvægast að gera fyrst?', o: ['Stöðva lyfið sem olli þessu', 'Tvöfalda skammtinn', 'Gefa hitalækkandi lyf', 'Gefa sýklalyf'], x: 'Síðan þarf að kæla og styðja við líffærin.', b: 'Go 1038', r: ['nms_dauda'] },
    { q: 'Hvað annað en geðrofslyf getur valdið þessu?', o: ['Að hætta skyndilega á Parkinsonlyfi', 'Að drekka of mikið vatn', 'Að sofa of lengi', 'Að borða mikinn sykur'], x: 'Þá fellur dópamínið skyndilega.', b: 'Go 215, 1037' },
  ],
}
