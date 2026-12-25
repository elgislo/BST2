import type { Heilkenni } from '../gerd'

export const klinefelter: Heilkenni = {
  id: 'klinefelter', n: 'Klinefelter', lina: 'Auka X-litningur hjá strákum', litur: '#6fc4f0', leit: 'klinefelter xxy 47xxy testósterón ófrjósemi eistu',
  skref: [
    {
      t: 'Litningarnir', h: 'Tveir X og einn Y', x: 'Flestir strákar eru með einn X og einn Y. Í Klinefelter er auka X. Um 1 af hverjum 600 strákum fæðist með það.', b: 'Ro 239', r: ['kline_ung'], vissa: 'stadfest', sena: 'Litningarnir',
      kostir: [
        { n: 'XXY', x: 'Litningarnir eru 47. Þannig er það hjá langflestum.', b: 'Ro 239', r: ['kline_nyt'] },
        { n: 'Blandaðar frumur', x: 'Sumar frumur eru XY og aðrar XXY. Áhrifin eru þá oft minni.', b: 'Ro 239' },
      ],
      smatt: 'Y ræður því að líkaminn þroskast sem karlkyns, sama hve margir X eru með.',
    },
    {
      t: 'Hvernig', h: 'Auka X frá móður eða föður', x: 'Litningar parsins skiljast ekki að þegar kynfruma verður til. Það getur gerst hjá báðum foreldrum.', b: 'Ro 239; Al 656', vissa: 'stadfest', sena: 'Skiptingin',
      kostir: [
        { n: 'Rétt skipting', x: 'Hver sáðfruma fær annaðhvort X eða Y.', b: 'Al 656' },
        { n: 'Hjá föður', x: 'X og Y fara saman. Sáðfruma með báðum og egg með X gefa XXY.', b: 'Ro 239' },
        { n: 'Hjá móður', x: 'Báðir X fara saman í eggið. Með sáðfrumu sem ber Y verður úr því XXY.', b: 'Ro 239' },
      ],
    },
    {
      t: 'Slökkt á X', h: 'Slökkt á mestu, ekki öllu', x: 'Fruma með tvo X slekkur á flestum genum annars þeirra. Þess vegna eru áhrifin minni en ella.', b: 'Ro 239', vissa: 'stadfest', sena: 'Slokkt',
      lykill: [['#ffe066', 'Virkt gen'], ['#a884d8', 'RNA sem slekkur']],
      kostir: [
        { n: 'XY', x: 'X og Y eru báðir með SHOX. Virku eintökin eru tvö.', b: 'Ro 240' },
        { n: 'XXY', x: 'Nú eru þrjú virk eintök af SHOX. Það er talið skýra hvers vegna margir eru hávaxnir.', b: 'Ro 239, 240', r: ['kline_nyt'] },
      ],
      smatt: 'Genin á myndinni eru miklu færri en í raun.',
    },
    {
      t: 'Eistun', h: 'Píplurnar lokast smám saman', x: 'Sáðfrumur verða til í örmjóum píplum í eistunum. Við kynþroska breytast þær flestar.', b: '537; Ro 239', r: ['kline_ung'], vissa: 'stadfest', sena: 'Eistun',
      lykill: [['#ff9a6a', 'Kímfrumur'], ['#ffd84a', 'Leydig-frumur']],
      kostir: [
        { n: 'Virkar píplur', x: 'Kímfrumur skipta sér yst og verða að sáðfrumum í miðjunni.', b: '537' },
        { n: 'Klinefelter', x: 'Flestar píplur missa kímfrumurnar, skreppa saman og fyllast af stífu efni. Yfir 90% eru ekki með sáðfrumur í sæðinu.', b: 'Ro 239', r: ['kline_ung'] },
        { n: 'Leitað í smásjá', x: 'Stundum vinna fáeinar píplur enn. Með aðgerð finnast sáðfrumur hjá tæpum helmingi.', r: ['kline_ung', 'kline_tese'] },
      ],
    },
    {
      t: 'Hormónin', h: 'Testósterón nær ekki upp', x: 'Heiladingull biður eistun um testósterón. Í Klinefelter ráða þau oft ekki við það þegar líður á kynþroskann.', b: '541', r: ['kline_ung'], vissa: 'stadfest', sena: 'Hormonin',
      kostir: [
        { n: 'Virkur hringur', x: 'Testósterón heldur aftur af LH. Hringurinn er í jafnvægi.', b: '541; Gu 984' },
        { n: 'Klinefelter', x: 'Testósterón verður lágt eða í lægri kantinum. LH og FSH hækka því hemilinn vantar.', b: 'Ro 239', r: ['kline_nyt'] },
        { n: 'Með testósteróni', x: 'Testósterón er oft gefið frá seinni hluta kynþroska. Vöðvar og bein styrkjast en eistun fara ekki að búa til fleiri sáðfrumur.', b: 'Gu 982, 984', r: ['kline_ung', 'kline_horm'] },
      ],
    },
    {
      t: 'Hvar', h: 'Áhrif víða en oft væg', x: 'Flestir líta út eins og aðrir. Smelltu á stað.', r: ['kline_ung'], vissa: 'liklegt',
      stadir: [
        { id: 'heili', n: 'Heili', p: [0.25, 7.35, 0.5], hl: 90, lif: ['heili'], d: 7, m: 'Tal og mál', med: { h: 'Tal og mál', x: 'Um tveir af þremur þurfa stuðning við tal eða þroska. Sjónræn verkefni eru oft styrkur.', r: ['kline_ung', 'kline_nyt'] } },
        { id: 'brjost', n: 'Brjóst', p: [-0.75, 4.05, 0.75], hl: -90, sv: 'blettur', d: 7, m: 'Brjóstvefur', med: { h: 'Brjóstvefur', x: 'Hann vex hjá mörgum strákum í kynþroska en hverfur síður í Klinefelter. Brjóstakrabbamein er sjaldgæft en þó algengara en hjá öðrum körlum.', b: 'Ro 239', r: ['kline_ung'] } },
        { id: 'blod', n: 'Bláæðar', p: [0.72, -2.2, 0.25], hl: 90, sv: 'blettur', d: 9, m: 'Blóðtappar', med: { h: 'Blóðtappar', x: 'Um 1 af hverjum 5 hafði fengið blóðtappa í bláæð um sjötugt í sænskri rannsókn.', r: ['kline_nyt'] } },
        { id: 'bein', n: 'Bein', p: [-1.75, 2.9, 0.1], hl: -90, sv: 'blettur', d: 8, m: 'Minni beinmassi', med: { h: 'Minni beinmassi', x: 'Lítið testósterón í langan tíma getur gert beinin veikari og fitu meiri en vöðva.', r: ['kline_horm'] } },
      ],
    },
    {
      t: 'Greining', h: 'Flestir vita aldrei af því', x: 'Hér standa 100 manns með Klinefelter. Hve margir fá að vita það?', r: ['kline_nyt', 'kline_heild'], vissa: 'liklegt', sena: 'Greining', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      kostir: [
        { n: 'Fyrir kynþroska', x: 'Innan við 10 af hverjum 100. Þá er það oft vegna seinkunar í tali.', r: ['kline_nyt', 'kline_ung'] },
        { n: 'Einhvern tíma', x: 'Um 25 til 36 af hverjum 100, oft þegar leitað er skýringa á ófrjósemi.', r: ['kline_nyt', 'kline_heild'] },
      ],
      smatt: 'Myndin sýnir hærri töluna, 36.',
    },
  ],
  breytt: [
    { n: 'Útlitið', adur: 'Allir með Klinefelter eru mjög hávaxnir og grannir.', nu: 'Ekkert eitt útlit er til. Margir verða hærri en foreldrarnir en mjög mikil hæð er óvenjuleg.', vissa: 'liklegt', r: ['kline_nyt', 'kline_ung'] },
    { n: 'Kynþroskinn', adur: 'Kynþroskinn byrjar seint.', nu: 'Hann byrjar á sama aldri og hjá öðrum strákum. Testósterón staðnar oftast fyrst undir lokin.', vissa: 'liklegt', r: ['kline_ung'] },
    { n: 'Kynvitundin', adur: 'Auka X gerir stráka kvenlega.', nu: 'Y ræður líkamlegum þroska. Kynama er ekki algengari en hjá öðrum körlum.', vissa: 'liklegt', b: 'Ro 239', r: ['kline_ung'] },
    { n: 'Testósterón', adur: 'Testósterón bætir líka nám og mál.', nu: 'Í tveggja ára rannsókn á strákum breytti lágskammta meðferð með karlhormóni flestum þáttum hugsunar lítið.', vissa: 'ovist', r: ['kline_nyt'] },
  ],
  spurn: [
    { q: 'Hvaða litningagerð er algengust í Klinefelter?', o: ['47,XXY', '45,X', '47,XYY', '46,XY'], x: 'Auka X-litningur bætist við XY.', b: 'Ro 239' },
    { q: 'Hvaða gen ræður því að eistu myndast?', o: ['SRY á Y-litningi', 'SHOX á X-litningi', 'APP á litningi 21', 'TBX1 á litningi 22'], x: 'Það er á stutta armi Y.', b: 'Ro 239' },
    { q: 'Hvernig eru hormónin oftast hjá fullorðnum með Klinefelter?', o: ['Testósterón lágt, LH og FSH há', 'Testósterón hátt, LH og FSH lág', 'Öll há', 'Öll lág'], x: 'Hemill testósteróns á heiladingulinn er þá veikur.', b: 'Ro 239' },
    { q: 'Af hverju eru áhrif auka X-litnings minni en búast mætti við?', o: ['Slökkt er á flestum genum hans', 'Hann er tómur', 'Hann fer úr frumunum', 'Hann breytist í Y'], x: 'Sum gen sleppa þó og eru virk áfram.', b: 'Ro 239' },
    { q: 'Hvað gerist oftast í sáðpíplunum í Klinefelter?', o: ['Kímfrumum fækkar og píplurnar skreppa saman', 'Þær fyllast af eggjum', 'Þær lengjast', 'Þær framleiða of margar sáðfrumur'], x: 'Leydig-frumurnar á milli þeirra verða þá áberandi.', b: 'Ro 239' },
    { q: 'Hvaðan kemur auka X-litningurinn?', o: ['Frá móður eða föður', 'Alltaf frá móður', 'Alltaf frá föður', 'Úr veiru'], x: 'Litningar skiljast ekki að þegar kynfruma verður til.', b: 'Ro 239' },
  ],
}
