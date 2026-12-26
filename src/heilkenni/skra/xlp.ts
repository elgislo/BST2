import type { Heilkenni } from '../gerd'

export const xlp: Heilkenni = {
  id: 'xlp', n: 'X-linked lymphoproliferative', lina: 'Algeng veira verður lífshættuleg', litur: '#b060c0', leit: 'x-linked lymphoproliferative syndrome xlp duncan sap sh2d1a xiap epstein-barr ebv einkirningasótt hlh ónæmisgalli eitlakrabbamein drengir',
  skref: [
    {
      t: 'Veiran', h: 'Epstein-Barr-veira sem ekki tekst að hemja', x: 'Nær allir smitast af Epstein-Barr-veiru einhvern tímann og hún leggst í dvala í B-frumum. Í þessu heilkenni ráða drápsfrumurnar ekki við sýktu B-frumurnar.', b: 'Ja 550', r: ['xlp_nytt'], vissa: 'stadfest', sena: 'Veiran',
      lykill: [['#c88a58', 'B-fruma'], ['#b060c0', 'Veira'], ['#5a98d8', 'T-drápsfruma']],
      kostir: [
        { n: 'Flestir', x: 'T-drápsfrumur og NK-frumur eyða sýktum frumum. Veiran liggur svo í dvala.', b: 'Ja 550' },
        { n: 'Með heilkennið', x: 'Sýktum B-frumum fjölgar og T-frumum líka en þær ná ekki að klára verkið.', b: 'Ja 550' },
      ],
    },
    {
      t: 'Tengiliðurinn', h: 'Próteinið SAP vantar', x: 'Ónæmisfrumur þreifa hver á annarri með viðtökum sem heita SLAM. SAP tengir viðtakann við boðleiðina inni í T-frumum og NK-frumum.', b: 'Ja 550', r: ['xlp_nytt', 'xlp_eldra'], vissa: 'stadfest', sena: 'Tengilidurinn',
      lykill: [['#58b098', 'SLAM'], ['#f0b840', 'SAP'], ['#a878d0', 'Fyn'], ['#c05a50', 'Hemill']],
      kostir: [
        { n: 'Með SAP', x: 'SAP sest á viðtakann og sækir ensímið Fyn. Þá berast örvandi boð inn.', b: 'Ja 550' },
        { n: 'Án SAP', x: 'Hamlandi prótein setjast á viðtakann í staðinn og fruman dregur úr sér.', r: ['xlp_nytt'] },
      ],
      smatt: 'Þetta á við gerð 1. Í gerð 2 er SAP heilt en annað prótein vantar.',
    },
    {
      t: 'Mótefnin', h: 'B-frumur fá litla hjálp', x: 'T-hjálparfrumur þurfa að halda sig þétt að B-frumum í eitlum svo góð mótefni verði til. Án SAP losna þær of fljótt og mótefnin verða oft of fá.', b: 'Ja 551', r: ['xlp_nytt'], vissa: 'stadfest', sena: 'Motefnin',
      lykill: [['#70b8d8', 'Mótefni'], ['#c88a58', 'B-fruma'], ['#5a98d8', 'T-hjálparfruma']],
      kostir: [
        { n: 'Þétt saman', x: 'B-fruman fær boð um að þroskast og búa til mótefni.', b: 'Ja 551' },
        { n: 'Slitnar í sundur', x: 'Lítið verður til af mótefnum og sýkingar í öndunarfærum verða tíðari.', r: ['xlp_nytt', 'xlp_eldra'] },
      ],
      hlekkir: [['#/heilkenni/hyperigm', 'Hyper-IgM: annar galli í samtali T- og B-frumna']],
    },
    {
      t: 'Ofsinn', h: 'Ónæmiskerfið fer úr böndunum', x: 'T-frumur sem ná ekki að eyða veirunni halda áfram að fjölga sér. Þær æsa upp átfrumur sem gleypa blóðfrumur. Þetta heitir HLH og er hættulegasti fylgikvillinn.', b: 'Ja 550', r: ['xlp_nytt'], vissa: 'stadfest', sena: 'Ofsinn',
      lykill: [['#5a98d8', 'T-fruma'], ['#c89ac0', 'Átfruma'], ['#c03038', 'Rauðkorn']],
      kostir: [
        { n: 'Rólegt', x: 'Rauðkornin streyma óáreitt fram hjá.' },
        { n: 'HLH', x: 'Hiti, stækkuð lifur og milta og fækkun blóðfrumna.', b: 'Ja 550', r: ['xlp_eldra'] },
      ],
      smatt: 'Um 21 af hverjum 100 sem hafa ekki fengið veiruna fá samt HLH. Af þeim sem hafa fengið hana er það um helmingur.',
      hlekkir: [['#/heilkenni/griscelli', 'Griscelli: HLH af annarri orsök']],
    },
    {
      t: 'Einkennin', h: 'Strákur sem veikist mun meira en aðrir', x: 'Smelltu á staðina.', b: 'Ja 550', r: ['xlp_eldra', 'xlp_nytt'], vissa: 'stadfest',
      stadir: [
        { id: 'hals', n: 'Háls', p: [0.15, 5.45, 0.35], hl: 90, sv: 'blettur', d: 7, m: 'Stækkaðir eitlar', med: { h: 'Háls', x: 'Veikindin geta byrjað eins og svæsin einkirningasótt með hita, hálsbólgu og stórum eitlum.', b: 'Ja 550', r: ['xlp_nytt'] } },
        { id: 'lungu', n: 'Lungu', p: [-0.55, 4.1, 0.7], hl: -90, lif: ['lungu'], d: 7, m: 'Sýkingar', med: { h: 'Lungu', x: 'Sýkingar koma aftur og aftur þegar mótefni vantar.', r: ['xlp_eldra'] } },
        { id: 'lifur', n: 'Lifur', p: [-0.35, 2.7, 0.65], hl: -90, lif: ['lifur'], d: 7, m: 'Getur bilað', med: { h: 'Lifur', x: 'Ónæmisfrumur safnast í lifrina. Hún getur skemmst hratt.', r: ['xlp_eldra', 'xlp_nytt'] } },
        { id: 'milta', n: 'Milta', p: [0.85, 2.4, 0.3], hl: 90, lif: ['milta'], d: 7, m: 'Stækkar', med: { h: 'Milta', x: 'Miltað stækkar í HLH.', r: ['xlp_eldra'] } },
        { id: 'tharmur', n: 'Þarmar', p: [-0.6, 1.35, 0.6], hl: -90, lif: ['dausgorn'], d: 7, m: 'Eitilfrumuæxli', med: { h: 'Þarmar', x: 'Illkynja æxli úr B-frumum verða oftast til þar sem smágirni og ristill mætast.', r: ['xlp_nytt'] } },
        { id: 'mergur', n: 'Beinmergur', p: [0.35, 0.6, 0.4], hl: 90, lif: ['beinmergur'], d: 7, m: 'Blóðfrumum fækkar', med: { h: 'Beinmergur', x: 'Rauðkornum, hvítfrumum og blóðflögum getur fækkað.', r: ['xlp_eldra'] } },
      ],
    },
    {
      t: 'Tölurnar', h: 'Þrjár ólíkar myndir', x: 'Bræður með sömu genabreytingu geta fengið ólík einkenni og sá sami getur fengið fleiri en eitt.', r: ['xlp_eldra', 'xlp_nytt'], vissa: 'stadfest', sena: 'Tolur',
      kostir: [
        { n: 'HLH', x: 'Um 35 af hverjum 100 fá HLH. Það er algengara ef Epstein-Barr-veira hefur fundist.', r: ['xlp_nytt', 'xlp_eldra'] },
        { n: 'Of lítið af mótefnum', x: 'Allt að 50 af hverjum 100 eru með óeðlilegt magn mótefna, oftast of lítið.', r: ['xlp_nytt'] },
        { n: 'Æxli úr eitilfrumum', x: 'Nær 30 af hverjum 100 fá slíkt æxli.', r: ['xlp_nytt'] },
      ],
      smatt: 'Tölurnar eiga við gerð 1.',
    },
    {
      t: 'Horfurnar', h: 'Fleiri lifa nú en áður', x: 'Betri lyf, þéttara eftirlit og stofnfrumuígræðsla skýra breytinguna að mestu.', r: ['xlp_eldra'], vissa: 'stadfest', sena: 'Horfur',
      kostir: [
        { n: 'Fyrstu skráningar', x: 'Um 25 af hverjum 100 lifðu. Flestir dóu fyrir 10 ára aldur.', r: ['xlp_eldra'] },
        { n: 'Seinni rannsókn', x: 'Um 71 af hverjum 100 lifði.', r: ['xlp_eldra'] },
      ],
    },
    {
      t: 'Meðferðin', h: 'Stofnfrumur geta læknað gallann', x: 'Fyrst þarf að ná tökum á veirunni og HLH. Stofnfrumuígræðsla er eina meðferðin sem læknar.', r: ['xlp_nytt'], vissa: 'stadfest', sena: 'Medferdin',
      kostir: [
        { n: 'Lyf og mótefni', x: 'Rituximab eyðir B-frumum sem veiran er í. Mótefnagjöf ver gegn sýkingum.', r: ['xlp_nytt'] },
        { n: 'Stofnfrumuígræðsla', x: 'Í stórri rannsókn lifðu um 81 af hverjum 100 sem fengu nýjar stofnfrumur.', r: ['xlp_nytt'] },
        { n: 'Genameðferð', x: 'Heilt gen er sett í eigin frumur. Þetta hefur aðeins verið reynt í frumum á rannsóknarstofu og í músum.', vissa: 'ovist', r: ['xlp_nytt'] },
      ],
    },
    {
      t: 'Erfðir', h: 'Genið er á X-litningi', x: 'Strákar eru með einn X-litning og því nægir eitt breytt gen. Stelpur eru oftast einkennalausir arfberar.', b: 'Ja 550', r: ['xlp_nytt'], vissa: 'stadfest', sena: 'Erfdir',
      lykill: [['#f0a040', 'Breytt gen'], ['#e8dcf0', 'Heilt gen']],
      kostir: [
        { n: 'Sonur', x: 'Helmingslíkur eru á að sonur arfbera fái heilkennið.' },
        { n: 'Dóttir', x: 'Helmingslíkur eru á að dóttir arfbera verði arfberi.' },
      ],
      smatt: 'XLP er stytting á enska heitinu. Örfáum konum með einkenni hefur verið lýst.',
    },
    {
      t: 'Gerðirnar', h: 'Tvö gen, tvær gerðir', x: 'Um 80 af hverjum 100 eru með gerð 1 þar sem SAP vantar. Í gerð 2 vantar XIAP, prótein sem ver frumur gegn því að deyja of snemma.', b: 'Ja 550–551', vissa: 'stadfest', sena: 'Gerdirnar', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      smatt: 'Í gerð 2 er bólga í ristli algengari. Eitilfrumuæxli eru einkum tengd gerð 1.',
    },
  ],
  breytt: [
    { n: 'Orsökin', adur: 'Heilkenninu var lýst á áttunda áratugnum í Duncan-fjölskyldunni. Margir drengjanna dóu í kjölfar einkirningasóttar en orsökin var óþekkt.', nu: 'Genið fyrir SAP fannst árið 1998. Um 35 af hverjum 100 hafa aldrei fengið veiruna svo vitað sé en geta samt veikst.', vissa: 'stadfest', r: ['xlp_eldra'] },
    { n: 'Greiningin', adur: 'Áður en genið fannst varð að byggja á einkennum og fjölskyldusögu.', nu: 'Nú er hægt að mæla SAP í blóðfrumum og skoða genið. Strákar í sömu fjölskyldu geta þá greinst áður en þeir veikjast.', vissa: 'stadfest', r: ['xlp_nytt', 'xlp_eldra'] },
  ],
  spurn: [
    { q: 'Hvaða veira er hættulegust í þessu heilkenni?', o: ['Epstein-Barr-veira', 'Inflúensa', 'Mislingar', 'Rótaveira'], x: 'Hún sýkir B-frumur.', b: 'Ja 550' },
    { q: 'Hvaða prótein vantar í gerð 1?', o: ['SAP', 'XIAP', 'CD40L', 'Perforín'], x: 'SAP tengir SLAM-viðtaka við Fyn.', b: 'Ja 550' },
    { q: 'Hvers vegna eru það nær eingöngu strákar sem veikjast?', o: ['Þeir eru með einn X-litning', 'Veiran sýkir bara stráka', 'Stelpur eru bólusettar', 'Genið er á Y-litningi'], x: 'Eitt breytt gen nægir þá.', b: 'Ja 550' },
    { q: 'Hvers vegna eru mótefnin oft of fá?', o: ['T-hjálparfrumur losna of fljótt frá B-frumum', 'B-frumur vantar alveg', 'Nýrun skilja þau út', 'Mótefnin storkna'], x: 'B-frumurnar fá þá ekki boðin sem þær þurfa.', b: 'Ja 551', r: ['xlp_nytt'] },
    { q: 'Hvar koma eitilfrumuæxlin oftast fram?', o: ['Þar sem smágirni og ristill mætast', 'Í heila', 'Í húð', 'Í hjarta'], x: 'Um þrjú af hverjum fjórum æxlum eru þar.', r: ['xlp_nytt'] },
    { q: 'Hvað getur læknað heilkennið?', o: ['Stofnfrumuígræðsla', 'Sýklalyf', 'Bólusetning eftir smit', 'Járngjöf'], x: 'Genameðferð er enn á tilraunastigi.', r: ['xlp_nytt'] },
  ],
}
