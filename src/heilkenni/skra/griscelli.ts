import type { Heilkenni } from '../gerd'

export const griscelli: Heilkenni = {
  id: 'griscelli', n: 'Griscelli', lina: 'Korn sem komast ekki á áfangastað', litur: '#b0a8c8', leit: 'griscelli rab27a myo5a mlph melanophilin silfrað hár albinism hlh ónæmisgalli drápsfruma melanosome myosin',
  skref: [
    {
      t: 'Hárið', h: 'Silfrað hár frá fæðingu', x: 'Litarefnið dreifist ekki jafnt um hárið. Það liggur í kekkjum og hárið verður silfurgrátt. Húðin er oft ljós.', b: 'Ja 549', r: ['gri_barn'], vissa: 'stadfest', sena: 'Harid',
      kostir: [
        { n: 'Flestir', x: 'Fínleg litarkorn dreifast jafnt um hárið.' },
        { n: 'Griscelli', x: 'Kekkirnir sjást í smásjá og eru misstórir.', r: ['gri_barn', 'gri_mexiko'] },
      ],
      smatt: 'Sumir með gerð 2 eru með venjulegan lit á hári og húð. Þá getur greiningin tafist.',
    },
    {
      t: 'Litfruman', h: 'Litarkornin sitja eftir við kjarnann', x: 'Litfruman býr til melanín og geymir það í kornum. Þau eiga að fara út í armana og þaðan yfir í húðfrumur og hár.', b: '95; Ja 549', r: ['gri_rab'], vissa: 'stadfest', sena: 'Litfruman',
      lykill: [['#3a1c12', 'Litarkorn'], ['#7a62a8', 'Kjarni']],
      kostir: [
        { n: 'Kornin berast út', x: 'Kornin safnast fremst í armana og eru afhent þar.', b: '95', r: ['gri_rab'] },
        { n: 'Kornin sitja föst', x: 'Litarefnið er til en kemst ekki út í armana.', r: ['gri_mexiko', 'gri_rab'] },
      ],
    },
    {
      t: 'Keðjan', h: 'Þrjú prótein halda í kornið', x: 'RAB27A situr á korninu, myosin Va gengur eftir aktínþræði og melanophilin tengir þau saman. Ef eitt vantar losnar kornið.', r: ['gri_rab'], vissa: 'stadfest', sena: 'Kedjan',
      lykill: [['#e8a840', 'RAB27A'], ['#58b098', 'Melanophilin'], ['#a878d0', 'Myosin Va']],
      kostir: [
        { n: 'Heil', x: 'Kornið er dregið eftir þræðinum.', r: ['gri_rab'] },
        { n: 'Gerð 1', x: 'Myosin Va vantar. Það er líka notað í taugafrumum og því fylgja einkenni frá taugakerfi.', r: ['gri_rab', 'gri_barn'] },
        { n: 'Gerð 2', x: 'RAB27A vantar. Ónæmisfrumur þurfa það líka og því bilar ónæmiskerfið.', b: 'Ja 549', r: ['gri_rab'] },
        { n: 'Gerð 3', x: 'Melanophilin vantar. Aðeins litur á hári og húð breytist.', r: ['gri_rab', 'gri_barn'] },
      ],
    },
    {
      t: 'Drápið', h: 'Drápsfruman getur ekki tæmt kornin', x: 'T-drápsfruma eyðir sýktum frumum með efnum sem hún geymir í kornum. RAB27A festir kornin við frumuhimnuna svo þau tæmist. Þetta bilar í gerð 2.', b: 'Ja 548–549', r: ['gri_rab'], vissa: 'stadfest', sena: 'Drapid',
      lykill: [['#e0784a', 'Drápskorn'], ['#5a98d8', 'T-drápsfruma'], ['#8aa060', 'Sýkt fruma']],
      kostir: [
        { n: 'Með RAB27A', x: 'Kornin festast við himnuna og tæmast. Sýkta fruman deyr.', b: 'Ja 548–549' },
        { n: 'Án RAB27A', x: 'Kornin komast að snertifletinum en tæmast ekki. Sýkta fruman lifir.', r: ['gri_rab'] },
      ],
    },
    {
      t: 'Ofsinn', h: 'Ónæmiskerfið fer úr böndunum', x: 'Sýkingin heldur áfram að örva T-frumur sem geta ekki klárað verkið. Þeim fjölgar og þær örva átfrumur sem gleypa blóðfrumur. Þetta heitir HLH og er lífshættulegt.', b: 'Ja 549–550', r: ['gri_heili'], vissa: 'stadfest', sena: 'Ofsinn',
      lykill: [['#5a98d8', 'T-fruma'], ['#c89ac0', 'Átfruma'], ['#c03038', 'Rauðkorn']],
      kostir: [
        { n: 'Rólegt', x: 'Rauðkornin streyma óáreitt fram hjá.' },
        { n: 'HLH', x: 'Átfrumurnar gleypa rauðkorn. Hvítfrumum og blóðflögum fækkar líka.', b: 'Ja 549', r: ['gri_heili'] },
      ],
    },
    {
      t: 'Einkennin', h: 'Gerð 2 leggst á mörg líffæri', x: 'Smelltu á staðina.', b: 'Ja 549–550', r: ['gri_barn'], vissa: 'stadfest',
      stadir: [
        { id: 'har', n: 'Hár', p: [-0.2, 7.3, 0.4], hl: -90, sv: 'blettur', d: 7, m: 'Silfrað', med: { h: 'Hár', x: 'Hár, augabrúnir og augnhár geta verið silfurgrá.', r: ['gri_barn'] } },
        { id: 'heili', n: 'Taugakerfi', p: [0.2, 7.35, 0.5], hl: 90, lif: ['heili'], d: 7, m: 'Krampar', med: { h: 'Taugakerfi', x: 'Í gerð 1 er þroska seinkað og vöðvar slakir. Í gerð 2 geta ónæmisfrumur komist í heilann og valdið krömpum.', r: ['gri_barn', 'gri_heili'] } },
        { id: 'lungu', n: 'Lungu', p: [-0.55, 4.1, 0.7], hl: -90, lif: ['lungu'], d: 7, m: 'Sýkingar', med: { h: 'Lungu', x: 'Sýkingar koma aftur og aftur í gerð 2.', r: ['gri_barn'] } },
        { id: 'lifur', n: 'Lifur', p: [-0.35, 2.7, 0.65], hl: -90, lif: ['lifur'], d: 7, m: 'Stækkar', med: { h: 'Lifur', x: 'Ónæmisfrumur safnast í lifrina og hún stækkar.', b: 'Ja 549', r: ['gri_barn'] } },
        { id: 'milta', n: 'Milta', p: [0.85, 2.4, 0.3], hl: 90, lif: ['milta'], d: 7, m: 'Stækkar', med: { h: 'Milta', x: 'Miltað stækkar af sömu ástæðu.', r: ['gri_barn', 'gri_heili'] } },
        { id: 'mergur', n: 'Beinmergur', p: [0.35, 0.6, 0.4], hl: 90, lif: ['beinmergur'], d: 7, m: 'Blóðfrumur gleyptar', med: { h: 'Beinmergur', x: 'Átfrumur með blóðfrumur innan í sér geta sést í sýni.', b: 'Ja 549', r: ['gri_heili'] } },
      ],
    },
    {
      t: 'Smásjáin', h: 'Líkist Chediak-Higashi en kornin segja til', x: 'Bæði heilkennin gefa silfrað hár og ónæmisgalla. Í Griscelli eru kornin í hvítfrumunum af venjulegri stærð.', b: 'Ja 549–550', r: ['gri_barn'], vissa: 'stadfest', sena: 'Kornin',
      kostir: [
        { n: 'Kornin í Griscelli', x: 'Kornin eru mörg og smá.', b: 'Ja 549–550', r: ['gri_barn'] },
        { n: 'Kornin í Chediak-Higashi', x: 'Kornin renna saman og verða risastór.', b: 'Ja 549–550' },
      ],
      hlekkir: [['#/heilkenni/chediakhigashi', 'Chediak-Higashi: risastór korn']],
    },
    {
      t: 'Meðferðin', h: 'Nýjar stofnfrumur í merginn', x: 'Í gerð 2 er HLH fyrst dempað með lyfjum. Stofnfrumur úr gjafa geta læknað ónæmisgallann. Hárið heldur sínum lit.', r: ['gri_barn', 'gri_heili'], vissa: 'stadfest', sena: 'Medferdin',
      kostir: [
        { n: 'Lyf', x: 'Þau róa ónæmiskerfið en laga ekki gallann.', r: ['gri_heili'] },
        { n: 'Stofnfrumur', x: 'Frumur gjafans búa til T-frumur með heilt RAB27A.', r: ['gri_barn', 'gri_heili'] },
      ],
      smatt: 'Gerð 3 þarf enga slíka meðferð. Í gerð 1 er hún ekki notuð þar sem ónæmiskerfið er heilt.',
    },
    {
      t: 'Erfðir', h: 'Tvö breytt eintök þarf til', x: 'Erfðirnar eru víkjandi í öllum þremur gerðum. Yfir 60 breytingar eru þekktar í RAB27A. Sama breyting getur gefið ólík einkenni.', r: ['gri_mexiko', 'gri_barn'], vissa: 'stadfest', sena: 'Erfdir',
      lykill: [['#f0a040', 'Breytt gen'], ['#e8dcf0', 'Heilt gen']],
      kostir: [
        { n: 'Engin breyting', x: 'Barnið er ekki með heilkennið og ber það ekki áfram.' },
        { n: 'Arfberi', x: 'Eitt gen er heilt og það dugar.' },
        { n: 'Tvö breytt gen', x: 'Barnið er með Griscelli.', r: ['gri_barn'] },
      ],
      smatt: 'Myndin sýnir litning 15 þar sem RAB27A er. Það á við gerð 2.',
    },
    {
      t: 'Fjöldinn', h: 'Meðal þeirra sjaldgæfustu', x: 'Um 160 höfðu verið skráðir í heiminum öllum í ágúst 2023. Líklega eru fleiri ógreindir.', r: ['gri_barn'], vissa: 'liklegt', sena: 'Fjoldinn', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      smatt: 'Hver punktur er einn einstaklingur.',
      hlekkir: [['#/heilkenni/wiskottaldrich', 'Wiskott-Aldrich: annar ónæmisgalli']],
    },
  ],
  breytt: [
    { n: 'Gerðirnar', adur: 'Fyrst var Griscelli lýst sem einu heilkenni með ljósu hári og ónæmisgalla.', nu: 'Nú eru gerðirnar þrjár og hver með sitt gen. Aðeins gerð 2 veldur ónæmisgalla.', vissa: 'stadfest', b: 'Ja 549', r: ['gri_barn'] },
    { n: 'Hárið', adur: 'Silfrað hár var talið fylgja alltaf.', nu: 'Sumir með gerð 2 eru með venjulegan háralit. Genapróf skiptir því máli þegar HLH kemur fram.', vissa: 'stadfest', r: ['gri_rab'] },
  ],
  spurn: [
    { q: 'Hvers vegna er hárið silfrað?', o: ['Litarkornin komast ekki á réttan stað', 'Ekkert melanín myndast', 'Hárið vex of hratt', 'Járn vantar'], x: 'Þau sitja eftir við kjarna litfrumunnar.', b: 'Ja 549', r: ['gri_rab'] },
    { q: 'Hvaða gerð veldur ónæmisgalla?', o: ['Gerð 2', 'Gerð 1', 'Gerð 3', 'Allar jafnt'], x: 'Þar vantar RAB27A sem ónæmisfrumur nota líka.', b: 'Ja 549' },
    { q: 'Hvað bilar í T-drápsfrumunni?', o: ['Kornin tæmast ekki', 'Kornin myndast ekki', 'Hún þekkir ekki sýktar frumur', 'Hana vantar kjarna'], x: 'Kornin komast að himnunni en festast þar ekki.', b: 'Ja 549', r: ['gri_rab'] },
    { q: 'Hvað gera átfrumur í HLH?', o: ['Gleypa blóðfrumur', 'Búa til mótefni', 'Breytast í rauðkorn', 'Sofna'], x: 'Þess vegna fækkar blóðfrumum.', b: 'Ja 549' },
    { q: 'Hvernig má greina Griscelli frá Chediak-Higashi í smásjá?', o: ['Risastóru kornin vantar', 'Rauðkornin eru sigðlaga', 'Bakteríur sjást í blóði', 'Hvítfrumur vantar'], x: 'Risastór korn í hvítfrumum benda til Chediak-Higashi.', b: 'Ja 549–550', r: ['gri_barn'] },
    { q: 'Hvað læknar ónæmisgallann í gerð 2?', o: ['Stofnfrumur úr gjafa', 'Járntöflur', 'Sólarljós', 'Sýklalyf ein og sér'], x: 'T-frumur gjafans eru með heilt RAB27A.', r: ['gri_barn', 'gri_heili'] },
  ],
}
