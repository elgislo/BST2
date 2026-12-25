import type { Heilkenni } from '../gerd'

export const west: Heilkenni = {
  id: 'west', n: 'West', lina: 'Snöggir kippir í hrinum hjá ungbörnum', litur: '#f0a040', leit: 'west infantile spasms iess hypsarrhythmia ungbarnaflog kippir flogaveiki vígabatrín acth heilarit',
  skref: [
    {
      t: 'Kippirnir', h: 'Stuttir kippir, hver á eftir öðrum', x: 'Hver kippur varir í eina til tvær sekúndur. Þeir koma í hrinum, oft þegar barnið er að vakna eða sofna.', r: ['wes_medferd', 'wes_yfirlit'], vissa: 'stadfest', sena: 'Kippirnir',
      kostir: [
        { n: 'Beygja', x: 'Höfuð, bolur og útlimir beygjast snöggt.', r: ['wes_yfirlit'] },
        { n: 'Rétta', x: 'Barnið réttir snöggt úr sér. Sum börn fá hvort tveggja.', r: ['wes_yfirlit'] },
      ],
      smatt: 'Punktarnir undir barninu sýna kippina í einni hrinu. Ungbörn kippast oft til af saklausum ástæðum. Hrinur af svona kippum þarf að láta skoða strax.',
    },
    {
      t: 'Heilaritið', h: 'Óreiða í heilaritinu', x: 'Á milli kippa eru bylgjurnar háar, hægar og óreglulegar. Þetta mynstur kallast hypsarrhythmia.', b: 'GG 605', r: ['wes_rit'], vissa: 'stadfest', sena: 'Ritid',
      kostir: [
        { n: 'Dæmigert rit', x: 'Bylgjurnar eru lágar og jafnar.' },
        { n: 'Hypsarrhythmia', x: 'Toppar koma víða að úr heilanum án takts.', b: 'GG 605', r: ['wes_rit'] },
        { n: 'Í kipp', x: 'Þá geta línurnar nær flast út um stund.', r: ['wes_rit'] },
      ],
      smatt: 'Línurnar eru teiknaðar til skýringar og eru ekki úr raunverulegu riti.',
    },
    {
      t: 'Aldurinn', h: 'Byrjar á fyrsta ári', x: 'Oftast koma fyrstu kippirnir þegar barnið er 3 til 12 mánaða. Heilinn þroskast þá mjög hratt.', r: ['wes_gen', 'wes_rit'], vissa: 'stadfest', sena: 'Aldurinn',
      smatt: 'Ferillinn sýnir lögun dreifingarinnar en ekki mældar tölur.',
    },
    {
      t: 'Þroskinn', h: 'Þroskinn getur staðnað', x: 'Barn getur hætt að bæta við sig færni eða misst hana. Bæði orsökin og óreiðan í heilanum hafa áhrif.', r: ['wes_gen', 'wes_medferd'], vissa: 'stadfest', sena: 'Throskinn',
      kostir: [
        { n: 'Dæmigerður þroski', x: 'Barnið bætir við sig færni jafnt og þétt.' },
        { n: 'Með West', x: 'Mjög misjafnt er hvernig gengur. Orsökin skiptir mestu. Í rannsóknum gekk betur þegar meðferð hófst fljótt.', r: ['wes_medferd', 'wes_orsok'], vissa: 'liklegt' },
      ],
      hlekkir: [['#/heilkenni/lennoxgastaut', 'Lennox-Gastaut']],
      smatt: 'Um 18 til 30 af hverjum 100 fá síðar Lennox-Gastaut syndrome. Ferlarnir eru til skýringar.',
    },
    {
      t: 'Orsakir', h: 'Margar leiðir að sama mynstri', x: 'Þekktar orsakir eru fleiri en 200. Hjá mörgum börnum finnst engin.', r: ['wes_orsok', 'wes_rit'], vissa: 'stadfest', sena: 'Orsakir',
      lykill: [['#f0a040', 'Breyting í byggingu heilans'], ['#8a78d0', 'Breyting í geni'], ['#c87aa0', 'Hvort tveggja'], ['#7a7098', 'Óþekkt']],
      hlekkir: [['#/heilkenni/down', 'Down']],
      smatt: 'Tölurnar eru frá 361 barni í Kína. Efnaskipti eða sýking skýrðu um 3 af hverjum 100. Súrefnisskortur við fæðingu var algengasta orsökin.',
    },
    {
      t: 'Hormón', h: 'Hormón geta stöðvað kippina', x: 'ACTH og sykursterar eins og prednisólón eru notuð. Ekki er vitað með vissu hvers vegna þau virka.', b: 'GG 605', r: ['wes_medferd', 'wes_rit'], vissa: 'liklegt', sena: 'Hormon',
      kostir: [
        { n: 'Án lyfs', x: 'Kippir og óreiða í heilaritinu halda áfram.', b: 'GG 605' },
        { n: 'Með lyfi', x: 'Í breskri rannsókn hættu kippirnir hjá 70 til 76 af hverjum 100 innan 14 daga. Stundum koma þeir aftur.', r: ['wes_medferd'] },
      ],
      smatt: 'Hormónin geta haft alvarlegar aukaverkanir, svo sem óróleika, svefntruflanir og Cushing-heilkenni.',
      hlekkir: [['#/innkirtlar', 'Innkirtlarnir']],
    },
    {
      t: 'Vígabatrín', h: 'Lyf sem ver hamlandi boðefni', x: 'GABA róar taugafrumur. Vígabatrín gerir ensímið sem brýtur GABA niður varanlega óvirkt.', b: 'GG 603, 605; Me 252', vissa: 'stadfest', sena: 'Lyfid',
      lykill: [['#5ab8c8', 'GABA']],
      kostir: [
        { n: 'Án lyfs', x: 'Ensímið GABA-transaminase brýtur GABA niður.', b: 'GG 603; Me 252' },
        { n: 'Með lyfi', x: 'GABA safnast upp og hömlunin eykst. Lyfið virkar einkum vel þegar orsökin er tuberous sclerosis.', b: 'GG 603, 605', r: ['wes_medferd'] },
      ],
    },
    {
      t: 'Sjónin', h: 'Lyfið getur skaðað sjónina', x: 'Vígabatrín getur skemmt sjónhimnuna. Þá þrengist sjónsviðið og það gengur ekki til baka.', b: 'GG 605', r: ['wes_medferd'], vissa: 'stadfest', sena: 'Sjonin',
      kostir: [
        { n: 'Fullt sjónsvið', x: 'Barnið sér líka það sem er úti á jöðrunum.' },
        { n: 'Þrengra sjónsvið', x: 'Skert sjónsvið var um fjórum sinnum algengara hjá þeim sem höfðu fengið lyfið.', r: ['wes_medferd'] },
      ],
      smatt: 'Þetta er vegið á móti skaðanum sem kippirnir geta valdið.',
    },
    {
      t: 'Fjöldinn', h: 'Um 3 til 5 af hverjum 10.000 börnum', x: 'Hver punktur er eitt barn.', r: ['wes_medferd'], vissa: 'stadfest', sena: 'Fjoldinn', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      smatt: 'Læknirinn William James West lýsti heilkenninu árið 1841 hjá syni sínum.',
    },
  ],
  breytt: [
    { n: 'Heitið', adur: 'West syndrome átti við þegar kippir, hypsarrhythmia og stöðnun í þroska fóru saman.', nu: 'Frá 2022 er líka notað víðara heiti, infantile epileptic spasms syndrome. Ekki þarf öll þrjú einkennin.', vissa: 'stadfest', r: ['wes_orsok', 'wes_gen'] },
    { n: 'Heilaritið', adur: 'Lýsingin frá 1841 byggðist aðeins á því sem sást.', nu: 'Hypsarrhythmia var lýst árið 1952 og ACTH var reynt undir lok sama áratugar.', vissa: 'stadfest', r: ['wes_saga'] },
  ],
  spurn: [
    { q: 'Hvernig koma kippirnir?', o: ['Í hrinum', 'Einu sinni á ári', 'Aðeins með hita', 'Aðeins í gráti'], x: 'Hver kippur varir í eina til tvær sekúndur.', r: ['wes_medferd'] },
    { q: 'Hvað er hypsarrhythmia?', o: ['Óreglulegt mynstur í heilariti', 'Hraður hjartsláttur', 'Hár blóðþrýstingur', 'Krampi í þörmum'], x: 'Bylgjurnar eru háar, hægar og óreglulegar.', b: 'GG 605', r: ['wes_rit'] },
    { q: 'Hvenær byrjar heilkennið oftast?', o: ['Á fyrsta ári', 'Við tíu ára aldur', 'Á unglingsárum', 'Á fullorðinsárum'], x: 'Oftast við 3 til 12 mánaða aldur.', r: ['wes_gen'] },
    { q: 'Hvað gerir vígabatrín?', o: ['Kemur í veg fyrir að GABA sé brotið niður', 'Lokar natríumgöngum', 'Eykur dópamín', 'Lækkar blóðsykur'], x: 'Ensímið GABA-transaminase verður óvirkt.', b: 'GG 603; Me 252' },
    { q: 'Hvað getur vígabatrín skaðað?', o: ['Sjónsviðið', 'Heyrnina', 'Tennurnar', 'Beinin'], x: 'Skaðinn getur verið varanlegur.', b: 'GG 605' },
    { q: 'Hver er orsökin?', o: ['Hún er mjög misjöfn', 'Alltaf sama genið', 'Alltaf sýking', 'Of lítill svefn'], x: 'Þekktar orsakir eru fleiri en 200.', r: ['wes_rit'] },
  ],
}
