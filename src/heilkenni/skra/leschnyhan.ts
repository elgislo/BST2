import type { Heilkenni } from '../gerd'

export const leschnyhan: Heilkenni = {
  id: 'leschnyhan', n: 'Lesch-Nyhan-heilkenni', lina: 'Þegar endurvinnsla púrína bregst', litur: '#e8b86a', leit: 'lesch nyhan hgprt hprt1 þvagsýra púrín dystónía sjálfsskaði dópamín allópúrínól nýrnasteinar',
  skref: [
    {
      t: 'Endurvinnslan', h: 'Púrín fara til spillis', x: 'Púrín eru byggingarefni í DNA og RNA. Ensímið HGPRT tekur notuð púrín og skilar þeim aftur í vinnslu.', b: 'Al 76; Ro 787', r: ['les_steinar'], vissa: 'stadfest', sena: 'Endurvinnslan',
      lykill: [['#6aa8d8', 'Púrín'], ['#7ab89a', 'HGPRT'], ['#e8b86a', 'Þvagsýra']],
      kostir: [
        { n: 'Venjulega', x: 'HGPRT grípur púrínin og frumurnar nota þau aftur. Afgangurinn verður að þvagsýru.', b: 'GG 994', r: ['les_steinar'] },
        { n: 'Í Lesch-Nyhan', x: 'Ensímið vantar nánast alveg. Púrínin brotna öll niður og líkaminn myndar of mikla þvagsýru.', b: 'Ro 787', r: ['les_steinar'] },
      ],
      smatt: 'Hlutföllin á myndinni eru teiknuð til skýringar.',
    },
    {
      t: 'Þvagsýran', h: 'Kristallar eins og sandur', x: 'Þvagsýra leysist illa. Þegar of mikið er af henni myndast nálarlaga kristallar.', b: 'GG 994; Ro 787', r: ['les_steinar'], vissa: 'stadfest', sena: 'Kristallar',
      kostir: [
        { n: 'Í nýrum', x: 'Steinar geta stíflað þvagvegina og skemmt nýrun. Appelsínugulur sandur í bleyju getur verið snemmbúið merki.', r: ['les_steinar', 'les_greining'] },
        { n: 'Í liðum', x: 'Kristallar valda sárri bólgu, þvagsýrugigt.', b: 'Ro 787', r: ['les_steinar'] },
      ],
      hlekkir: [['#/lyf/allopurinol', 'Allópúrínól']],
    },
    {
      t: 'Lyfið', h: 'Allópúrínól lokar leiðinni', x: 'Ensímið xantínoxídasi breytir púrínum í þvagsýru. Allópúrínól hindrar það.', b: 'GG 996', r: ['les_steinar'], vissa: 'stadfest', sena: 'Lyfid',
      lykill: [['#d04a4c', 'Allópúrínól'], ['#a090c8', 'Xantín og hýpóxantín'], ['#e8b86a', 'Þvagsýra']],
      kostir: [
        { n: 'Án lyfs', x: 'Þvagsýran hleðst upp í blóði og þvagi.', b: 'Ro 787' },
        { n: 'Með lyfi', x: 'Forverarnir fara út með þvagi og þvagsýran lækkar. Nýrun hlífast, en hreyfingar og hegðun breytast ekki.', b: 'GG 994, 996', r: ['les_steinar'] },
      ],
      smatt: 'Einn forverinn, xantín, leysist líka illa. Hann getur í sjaldgæfum tilfellum myndað steina.',
      hlekkir: [['#/lyf/allopurinol', 'Allópúrínól']],
    },
    {
      t: 'Heilinn', h: 'Dópamínið vantar', x: 'Djúpkjarnar heilans fá 60 til 80% minna dópamín. Frumurnar sem eiga að búa það til eru samt á sínum stað.', r: ['les_frumur'], vissa: 'stadfest', sena: 'Dopaminid',
      kostir: [
        { n: 'Venjulega', x: 'Dópamín stillir hreyfingar og hvatir í djúpkjörnum.', b: 'Gu 689; Me 166' },
        { n: 'Í Lesch-Nyhan', x: 'Frumurnar mynda lítið af ensíminu sem býr til dópamín. Þær þroskast öðruvísi en deyja ekki.', r: ['les_frumur'], vissa: 'liklegt' },
      ],
      smatt: 'Enginn veit enn hvernig skortur á HGPRT leiðir til þessa.',
    },
    {
      t: 'Einkennin', h: 'Heili, nýru og liðir', x: 'Barnið virðist oftast frískt við fæðingu. Einkennin koma fram á fyrstu árunum. Smelltu á staðina.', r: ['les_snemma', 'les_greining'], vissa: 'stadfest',
      stadir: [
        { id: 'heili', n: 'Heili', p: [0.2, 7.1, 0.5], hl: 90, lif: ['heili'], d: 7, m: 'Nám og einbeiting', med: { h: 'Heili', x: 'Þroskahömlun er misjafnlega mikil. Erfitt er að meta hana því hreyfingar og hegðun trufla prófin.', r: ['les_hegdun', 'les_snemma'] } },
        { id: 'munnur', n: 'Munnur', p: [-0.2, 6.35, 0.65], hl: -90, sv: 'blettur', d: 7, m: 'Bit sem ræðst ekki við', med: { h: 'Munnur', x: 'Ómótstæðileg hvöt til að bíta varir og fingur er sérkenni heilkennisins. Hún er ekki val.', r: ['les_snemma', 'les_hegdun'] } },
        { id: 'vodvar', n: 'Vöðvar', p: [-1.65, 3, 0.1], hl: -90, sv: 'blettur', d: 7, m: 'Dystónía', med: { h: 'Vöðvar', x: 'Vöðvar eru slakir í hvíld en spennast óviljandi við hreyfingu. Flestir geta ekki gengið og nota hjólastól.', r: ['les_snemma', 'les_hegdun'] } },
        { id: 'nyru', n: 'Nýru', p: [0.5, 1.95, 0.1], hl: 90, lif: ['nyru'], d: 7, m: 'Steinar', med: { h: 'Nýru', x: 'Þvagsýra myndar steina og kristalla. Án meðferðar geta nýrun bilað.', r: ['les_steinar'] } },
        { id: 'hne', n: 'Liðir', p: [0.75, -4.2, 0.35], hl: 90, sv: 'blettur', d: 7, m: 'Þvagsýrugigt', med: { h: 'Liðir', x: 'Kristallar geta sest í liði og valdið sárri bólgu.', b: 'Ro 787' } },
      ],
    },
    {
      t: 'Hvötin', h: 'Líkaminn gegn eigin vilja', x: 'Fólk með heilkennið finnur sársauka eins og aðrir og vill ekki meiða sig. Hvötin kemur því sjálfu á óvart.', r: ['les_hegdun'], vissa: 'liklegt', sena: 'Hlifarnar',
      kostir: [
        { n: 'Án hlífa', x: 'Ótti og kvíði vaxa þegar hendur eru lausar. Skammir gera illt verra.', r: ['les_hegdun'] },
        { n: 'Með hlífum', x: 'Margir biðja sjálfir um hlífar á hendur eða ermar sem halda við. Þær veita öryggi.', r: ['les_hegdun'] },
      ],
      smatt: 'Lýsingin byggist á 90 klukkustundum með þremur börnum. Aldrei sást að barni liði betur eftir að hafa meitt sig.',
    },
    {
      t: 'Aldurinn', h: 'Hvenær byrjar það?', x: 'Upplýst fólk sýnir hve margir með sjálfsskaða höfðu byrjað á honum við hvern aldur.', r: ['les_snemma'], vissa: 'stadfest', sena: 'Aldurinn', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] }, sledi: 'Aldur',
      kostir: [
        { n: '2 ára', x: 'Helmingur var byrjaður.', r: ['les_snemma'] },
        { n: '8 ára', x: '95 af hverjum 100 voru byrjuð.', r: ['les_snemma'] },
      ],
      smatt: 'Tölurnar eru úr 264 tilfellum sem lýst hefur verið. Yngsta barnið var sex mánaða og sá elsti tvítugur.',
    },
    {
      t: 'Litrófið', h: 'Hve mikið ensím er eftir?', x: 'Meira en 600 breytingar eru þekktar í geninu. Einkennin ráðast af því hve mikið ensímið getur unnið.', r: ['les_greining', 'les_hvitt'], vissa: 'stadfest', sena: 'Litrofid', sledi: 'Virkni HGPRT',
      kostir: [
        { n: 'Full', x: 'Púrín eru endurnýtt og þvagsýra helst í skefjum.', r: ['les_steinar'] },
        { n: 'Að hluta', x: 'Þvagsýran hækkar og getur valdið þvagsýrugigt. Sjálfsskaði fylgir ekki.', b: 'Ro 787', r: ['les_hvitt', 'les_snemma'] },
        { n: 'Nánast engin', x: 'Þá kemur heilkennið fram í heild sinni.', r: ['les_snemma', 'les_hvitt'] },
      ],
      smatt: 'Hlutföllin á myndinni eru teiknuð til skýringar.',
    },
    {
      t: 'Erfðirnar', h: 'Genið er á X-litningi', x: 'Genið heitir HPRT1. Nær eingöngu drengir fá heilkennið því þeir hafa aðeins eitt eintak.', r: ['les_greining'], vissa: 'stadfest', sena: 'Erfdir',
      lykill: [['#f0a040', 'Breytt gen'], ['#c87aa8', 'X-litningur'], ['#6aa8d8', 'Y-litningur']],
      kostir: [
        { n: 'Synir', x: 'Hver sonur móður sem ber genið hefur helmingslíkur á að fá það.', r: ['les_greining'] },
        { n: 'Dætur', x: 'Þær verða oftast arfberar án einkenna. Örfáar hafa þó fengið heilkennið.', r: ['les_greining'] },
      ],
    },
    {
      t: 'Tilraunin', h: 'Að byrja nógu snemma', x: 'Levódópa verður að dópamíni í heilanum. Eldri börnum hjálpaði það ekki. Þrjú börn fengu það um eins árs aldur.', r: ['les_snemma'], vissa: 'ovist', sena: 'Snemma',
      smatt: 'Tvö þeirra höfðu ekki skaðað sig við 14 og 15 ára aldur. Dystónían var þó áfram til staðar. Þrjú börn eru of fá til að sanna neitt.',
      hlekkir: [['#/lyf/levodopa', 'Levódópa']],
    },
    {
      t: 'Fjöldinn', h: 'Afar sjaldgæft', x: 'Um 1 af hverjum 235.000 til 380.000 börnum fæðist með heilkennið.', r: ['les_greining'], vissa: 'liklegt', sena: 'Fjoldinn',
      smatt: 'Myndin sýnir þúsund punkta. Það þyrfti meira en 200 slíkar myndir til að finna eitt barn. Góð umönnun getur lengt ævina í 20 til 40 ár.',
    },
  ],
  breytt: [
    { n: 'Sársaukinn', adur: 'Fólk með heilkennið finnur ekki til.', nu: 'Það finnur sársauka og verður skelkað þegar það meiðir sig.', vissa: 'liklegt', r: ['les_hegdun'] },
    { n: 'Frumurnar', adur: 'Dópamínfrumurnar deyja, eins og í Parkinson.', nu: 'Þær fundust á sínum stað við krufningu en mynduðu lítið dópamín.', vissa: 'liklegt', r: ['les_frumur'] },
    { n: 'Þvagsýran', adur: 'Hún veldur öllum einkennunum.', nu: 'Lyf sem lækka þvagsýru verja nýrun en breyta ekki einkennum frá heila.', vissa: 'stadfest', r: ['les_steinar'] },
  ],
  spurn: [
    { q: 'Hvað gerir ensímið HGPRT?', o: ['Endurnýtir púrín', 'Myndar aktínþræði', 'Brýtur niður mjólkursykur', 'Flytur kalk'], x: 'Án þess brotna púrínin niður í þvagsýru.', r: ['les_steinar'] },
    { q: 'Hvernig virkar allópúrínól?', o: ['Það hindrar xantínoxídasa', 'Það bætir upp HGPRT', 'Það hækkar dópamín', 'Það leysir upp steina'], x: 'Þá myndast minni þvagsýra.', b: 'GG 996' },
    { q: 'Hvaða boðefni er lágt í djúpkjörnum?', o: ['Dópamín', 'Histamín', 'Adrenalín', 'Insúlín'], x: 'Það mældist 60 til 80% lægra við krufningu.', r: ['les_frumur'] },
    { q: 'Hvaða einkenni lagast ekki af allópúrínóli?', o: ['Dystónía og sjálfsskaði', 'Þvagsýrugigt', 'Þvagsýrusteinar', 'Há þvagsýra í blóði'], x: 'Lyfið hefur aðeins áhrif á þvagsýruna.', r: ['les_steinar'] },
    { q: 'Hvað er rétt um sjálfsskaðann?', o: ['Hann er gegn vilja fólksins sjálfs', 'Hann er leið til að fá athygli', 'Fólk finnur ekki til', 'Skammir draga úr honum'], x: 'Margir biðja sjálfir um hlífar.', r: ['les_hegdun'] },
    { q: 'Hvað fylgir oft breytingu sem skilur eftir hluta af ensíminu?', o: ['Þvagsýrugigt án sjálfsskaða', 'Engin hækkun á þvagsýru', 'Alvarlegri einkenni', 'Blinda'], x: 'Virknin sem er eftir ræður miklu.', b: 'Ro 787', r: ['les_hvitt'] },
  ],
}
