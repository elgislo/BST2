import type { Heilkenni } from '../gerd'

export const hus: Heilkenni = {
  id: 'hus', n: 'HUS', lina: 'Blóðkorn rifna og nýrun stíflast', litur: '#e88a78', leit: 'hus hemolytic uremic syndrome e. coli shiga eitur nýrnabilun börn niðurgangur blóðleysi matareitrun',
  skref: [
    {
      t: 'Bakterían', h: 'Byrjar oftast í þörmunum', x: 'Algengasta orsökin er sýking í þörmum af E. coli-bakteríu sem býr til Shiga-eitur.', b: 'Go 598; Ro 541', r: ['hus_eitur'], vissa: 'stadfest', sena: 'Bakterian',
      lykill: [['#78a85a', 'E. coli'], ['#b8d850', 'Shiga-eitur']],
      kostir: [
        { n: 'Smitið', x: 'Bakterían kemur oft úr nautgripum. Hún getur verið í hakki, ógerilsneyddri mjólk og menguðu vatni.', b: 'Go 598' },
        { n: 'Eitrið', x: 'Eitrið fer úr þörmunum í blóðið og berst til nýrnanna.', b: 'Go 598' },
      ],
      smatt: 'Flestar E. coli-bakteríur eru skaðlausar. Sjaldgæfari gerð af HUS er arfgeng og byrjar ekki á niðurgangi.',
    },
    {
      t: 'Æðin', h: 'Litlar æðar stíflast', x: 'Eitrið drepur frumur innan á æðunum. Þá fer blóðið að storkna þar.', b: 'Go 598; Ro 541', vissa: 'stadfest', sena: 'Aedarnar',
      lykill: [['#a8d050', 'Shiga-eitur'], ['#e8d8b0', 'Blóðflögur'], ['#d04850', 'Rauð blóðkorn']],
      kostir: [
        { n: 'Eitrið', x: 'Það binst frumunum og stöðvar próteinsmíði þeirra. Frumurnar deyja.', b: 'Go 598' },
        { n: 'Tappar', x: 'Blóðflögur festast við skemmdina og litlir tappar myndast. Við það fækkar flögum í blóðinu.', b: 'Ro 540, 541' },
        { n: 'Rifin blóðkorn', x: 'Rauð blóðkorn rifna þegar þau troðast fram hjá töppunum. Það veldur blóðleysi.', b: 'Ro 540; Go 317' },
      ],
    },
    {
      t: 'Nýrað', h: 'Nýrun bila', x: 'Æðahnoðrarnir í nýrunum eru úr mjög fínum æðum. Þess vegna verða þeir verst úti.', b: 'Go 598; Ro 541', vissa: 'stadfest', sena: 'Nyrad',
      kostir: [
        { n: 'Heilt nýra', x: 'Blóð streymir í gegn og vökvi síast út.', b: 'Gu 312' },
        { n: 'Í HUS', x: 'Tappar loka háræðunum. Lítið þvag myndast og úrgangsefni safnast fyrir í blóðinu.', b: 'Ro 541' },
      ],
      smatt: 'HUS er ein helsta orsök bráðrar nýrnabilunar hjá börnum. Eitrið getur líka haft áhrif á heilann.',
    },
    {
      t: 'Tíminn', h: 'Kemur eftir niðurganginn', x: 'HUS kemur yfirleitt í kjölfar niðurgangs en ekki um leið og hann.', b: 'Go 598; Ro 541', r: ['hus_syklalyf'], vissa: 'stadfest', sena: 'Timinn',
      kostir: [
        { n: 'Niðurgangur', x: 'Hann stendur í 3 til 4 daga og verður oft blóðugur.', b: 'Go 598' },
        { n: 'HUS', x: 'Um það bil viku eftir að niðurgangurinn byrjaði verður barnið fölt og þreytt og pissar lítið.', b: 'Ro 541', r: ['hus_syklalyf'] },
      ],
      smatt: 'Blóðugan niðurgang hjá barni þarf að skoða strax. Línurnar sýna dæmigerðan gang.',
    },
    {
      t: 'Hve margir', h: 'Flest fá ekki HUS', x: 'Punktarnir sýna hve mörg fá HUS af þeim sem smitast af þessari gerð af E. coli.', r: ['hus_tilfelli', 'hus_eitur', 'hus_tysk'], vissa: 'liklegt', sena: 'Fjoldinn',
      kostir: [
        { n: 'Yfirleitt', x: 'Um 5 til 15 af hverjum 100. Hættan er mest hjá börnum yngri en fimm ára.', r: ['hus_tilfelli', 'hus_eitur'] },
        { n: 'Þýskaland 2011', x: 'Óvenju skæð gerð olli stórum faraldri. Þá fengu meira en 20 af hverjum 100 HUS.', r: ['hus_tysk'] },
      ],
    },
    {
      t: 'Meðferð', h: 'Að styðja líkamann', x: 'Líkaminn þarf stuðning á meðan hann jafnar sig. Fylgst er náið með vökva, söltum og nýrum.', b: 'Ro 541', r: ['hus_tilfelli', 'hus_syklalyf'], vissa: 'liklegt', sena: 'Medferdin',
      kostir: [
        { n: 'Skilun', x: 'Vél hreinsar blóðið á meðan nýrun hvílast. Með henni ná flest börn sér á nokkrum vikum.', b: 'Ro 541' },
        { n: 'Sýklalyf', x: 'Þau eru yfirleitt ekki gefin við þessari sýkingu. Vandaðri rannsóknir benda til þess að þau auki hættuna á HUS.', r: ['hus_syklalyf'] },
      ],
      smatt: 'Myndin af vélinni er einfölduð.',
    },
    {
      t: 'Eftir á', h: 'Fylgst með nýrunum', x: 'Í Þýskalandi voru 72 börn skoðuð um þremur árum eftir HUS. Punktarnir sýna hve mörg voru enn með merki.', r: ['hus_eftir'], vissa: 'liklegt', sena: 'Eftir',
      kostir: [
        { n: 'Prótein í þvagi', x: 'Það getur verið merki um ör í nýrum.', r: ['hus_eftir'] },
        { n: 'Hár blóðþrýstingur', x: 'Hann þarf að meðhöndla til að hlífa nýrunum.', r: ['hus_eftir'] },
        { n: 'Skert nýru', x: 'Fá börn voru með langvinna nýrnabilun.', r: ['hus_eftir'] },
      ],
      smatt: 'Þess vegna er mælt með reglulegu eftirliti eftir HUS.',
    },
  ],
  breytt: [
    { n: 'Sýklalyf', adur: 'Sýklalyf lækna sýkinguna og koma í veg fyrir HUS.', nu: 'Safn 17 rannsókna sýndi ekki að þau hjálpuðu. Í þeim vönduðustu var hættan meiri með sýklalyfjum.', vissa: 'liklegt', r: ['hus_syklalyf'] },
    { n: 'Bara börn', adur: 'HUS eftir E. coli er barnasjúkdómur.', nu: 'Það er algengast hjá börnum. Í faraldrinum í Þýskalandi 2011 voru flest samt fullorðin.', vissa: 'stadfest', r: ['hus_tysk'] },
  ],
  spurn: [
    { q: 'Hvað veldur HUS oftast?', o: ['Shiga-eitur úr E. coli', 'Flensuveira', 'Of mikið salt', 'Ofnæmi'], x: 'Bakterían veldur fyrst niðurgangi.', b: 'Go 598; Ro 541' },
    { q: 'Hvaða þrennt einkennir HUS?', o: ['Blóðleysi, fáar blóðflögur og nýrnabilun', 'Hiti, hósti og nefrennsli', 'Gula, kláði og verkur', 'Hár blóðsykur, þorsti og svimi'], x: 'Allt stafar af töppum í litlum æðum.', b: 'Ro 540; Go 598' },
    { q: 'Hvers vegna rifna rauðu blóðkornin?', o: ['Þau troðast fram hjá töppum í litlum æðum', 'Þau verða of gömul', 'Sýklalyf sprengja þau', 'Nýrun borða þau'], x: 'Bútarnir sjást í smásjá.', b: 'Ro 540; Go 317' },
    { q: 'Hvenær byrjar HUS oftast?', o: ['Um viku eftir að niðurgangur byrjar', 'Á fyrstu mínútunum', 'Ári síðar', 'Áður en sýkingin byrjar'], x: 'Þess vegna er fylgst með börnum eftir blóðugan niðurgang.', r: ['hus_syklalyf'] },
    { q: 'Hvers vegna eru sýklalyf yfirleitt ekki gefin?', o: ['Þau geta aukið hættuna á HUS', 'Þau eru of dýr', 'Bakterían er veira', 'Þau lækka blóðþrýsting'], x: 'Það sást í vönduðustu rannsóknunum.', r: ['hus_syklalyf'] },
    { q: 'Hvað gerir skilun?', o: ['Hreinsar blóðið á meðan nýrun hvílast', 'Drepur bakteríuna', 'Býr til blóðflögur', 'Stöðvar niðurgang'], x: 'Flest börn ná sér á nokkrum vikum.', b: 'Ro 541' },
  ],
}
