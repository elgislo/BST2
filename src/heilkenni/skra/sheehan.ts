import type { Heilkenni } from '../gerd'

export const sheehan: Heilkenni = {
  id: 'sheehan', n: 'Sheehan', lina: 'Heiladingullinn skaddast eftir mikla blæðingu í fæðingu', litur: '#d88a70', leit: 'sheehan syndrome postpartum pituitary necrosis heiladingull vanstarfsemi hypopituitarism panhypopituitarism fæðing blæðing brjóstagjöf mjólk hormónaskortur',
  skref: [
    {
      t: 'Heiladingullinn', h: 'Stækkar á meðgöngu', x: 'Heiladingullinn liggur í lítilli beinskál undir heilanum. Á meðgöngu stækkar framhlutinn því frumum sem mynda prólaktín fjölgar. Þá þarf hann meira blóð en venjulega.', r: ['she_brad'], vissa: 'stadfest', sena: 'Dingullinn',
      lykill: [['#d88a70', 'Framhluti'], ['#c8b0d8', 'Afturhluti og stilkur'], ['#c8b898', 'Bein']],
      kostir: [
        { n: 'Fyrir meðgöngu', x: 'Framhlutinn myndar sex helstu hormónin sem stýra vexti og öðrum kirtlum.', b: 'Gu 895' },
        { n: 'Á meðgöngu', x: 'Framhlutinn stækkar en rýmið í beinskálinni er það sama.', r: ['she_brad'] },
        { n: 'Eftir Sheehan', x: 'Framhlutinn skreppur saman á nokkrum mánuðum. Skálin getur virst tóm á segulómmynd.', r: ['she_yfirlit', 'she_tilfelli'] },
      ],
    },
    {
      t: 'Blæðingin', h: 'Of lítið blóð nær til heiladingulsins', x: 'Við mikla blæðingu fellur blóðþrýstingurinn. Framhlutinn fær nær allt sitt blóð um grannar æðar niður stilkinn og þolir það illa. Frumurnar deyja úr súrefnisskorti.', b: 'Gu 897, 903; Ro 452', r: ['she_yfirlit', 'she_brad'], vissa: 'stadfest', sena: 'Blodid',
      lykill: [['#c83840', 'Blóð'], ['#6a6070', 'Dauðar frumur']],
      kostir: [
        { n: 'Nægur þrýstingur', x: 'Blóðið rennur niður stilkinn og nærir framhlutann.', b: 'Gu 897' },
        { n: 'Mikil blæðing', x: 'Rennslið minnkar og frumur deyja. Vefurinn skreppur svo saman.', b: 'Gu 903', r: ['she_brad'] },
      ],
      smatt: 'Afturhlutinn sleppur oftast betur.',
    },
    {
      t: 'Hormónin', h: 'Kirtlarnir missa stjórnandann', x: 'Heiladingullinn segir öðrum kirtlum að vinna. Þegar boðin hætta að koma dregur úr starfsemi þeirra þó að þeir séu sjálfir heilir.', b: 'Gu 895–896, 903', vissa: 'stadfest', sena: 'Hormonin',
      lykill: [['#5a9ae0', 'TSH'], ['#e8b040', 'ACTH'], ['#d878a8', 'LH og FSH'], ['#e8e0d0', 'Prólaktín']],
      kostir: [
        { n: 'Boðin berast', x: 'Skjaldkirtill, nýrnahettur, eggjastokkar og brjóst fá örvun.', b: 'Gu 895–896' },
        { n: 'Boðin vantar', x: 'Um 55 af hverjum 100 missa öll hormón framhlutans. Aðrir missa sum þeirra.', r: ['she_tilfelli'] },
      ],
      smatt: 'Vaxtarhormón er ekki sýnt á myndinni.',
    },
    {
      t: 'Einkennin', h: 'Mjólkin kemur ekki', x: 'Smelltu á staðina.', b: 'Gu 903', r: ['she_tilfelli', 'she_yfirlit'], vissa: 'stadfest',
      stadir: [
        { id: 'heili', n: 'Heili', p: [0.2, 7.35, 0.5], hl: 90, lif: ['heili'], d: 7, m: 'Mikil þreyta', med: { h: 'Heili', x: 'Þreyta er algengasta kvörtunin. Mörg hormón vantar í einu og það dregur úr orku.', r: ['she_tilfelli'] } },
        { id: 'andlit', n: 'Andlit', p: [-0.3, 6.25, 0.55], hl: -90, sv: 'blettur', d: 7, m: 'Föl og þurr húð', med: { h: 'Húð', x: 'Húðin verður föl og þurr og þolir illa kulda.', r: ['she_tilfelli'] } },
        { id: 'skjaldkirtill', n: 'Skjaldkirtill', p: [0.15, 5.4, 0.45], hl: 90, lif: ['skjaldkirtill'], d: 7, m: 'Of lítið þýroxín', med: { h: 'Skjaldkirtill', x: 'Án TSH myndar skjaldkirtillinn of lítið af hormónum og efnaskiptin hægja á sér.', b: 'Gu 903' } },
        { id: 'brjost', n: 'Brjóst', p: [-0.65, 3.9, 0.95], hl: -90, sv: 'blettur', d: 8, m: 'Engin mjólk', med: { h: 'Brjóst', x: 'Oft er fyrsta merkið að engin mjólk kemur eftir fæðinguna.', b: 'GG 1125', r: ['she_tilfelli'] } },
        { id: 'nyrnahettur', n: 'Nýrnahettur', p: [0.5, 2.25, 0.1], hl: 90, sv: 'blettur', d: 7, m: 'Of lítið kortisól', med: { h: 'Nýrnahettur', x: 'Kortisól vantar. Við álag eða sýkingu getur það orðið lífshættulegt.', b: 'Gu 903', r: ['she_yfirlit'] } },
        { id: 'leg', n: 'Leg', p: [0.1, -0.1, 0.6], hl: 90, lif: ['leg', 'eggjastokkar'], d: 7, m: 'Engar blæðingar', med: { h: 'Leg og eggjastokkar', x: 'Tíðablæðingar byrja ekki aftur eftir fæðinguna.', b: 'Gu 903', r: ['she_tilfelli'] } },
      ],
    },
    {
      t: 'Tölurnar', h: 'Hve oft einkennin koma', x: 'Tölurnar eru úr rannsókn á 60 konum með Sheehan.', r: ['she_tilfelli'], vissa: 'stadfest', sena: 'Tolur',
      kostir: [
        { n: 'Þreyta', x: 'Um 85 af hverjum 100.', r: ['she_tilfelli'] },
        { n: 'Engar tíðablæðingar', x: 'Um 73 af hverjum 100.', r: ['she_tilfelli'] },
        { n: 'Engin mjólk', x: 'Um 65 af hverjum 100.', r: ['she_tilfelli'] },
      ],
    },
    {
      t: 'Tíminn', h: 'Dagar eða áratugir', x: 'Oftast koma einkennin hægt og eru óljós. Þau eru auðveldlega skýrð með þreytu eftir barnsburð.', r: ['she_yfirlit', 'she_tilfelli'], vissa: 'stadfest', sena: 'Timinn',
      lykill: [['#e8b040', 'Eitt ár'], ['#d88a70', 'Ein kona']],
      kostir: [
        { n: 'Bráð einkenni', x: 'Sjaldgæft. Af 21 konu sem veiktist á fyrstu 6 vikunum fengu 16 einkenni innan 10 daga.', r: ['she_yfirlit'] },
        { n: 'Hæg einkenni', x: 'Í rannsókn á 114 konum liðu að meðaltali nær 20 ár þar til greining fékkst.', r: ['she_tilfelli'] },
      ],
      smatt: 'Stundum kemur þetta ekki í ljós fyrr en við sýkingu eða aðgerð.',
    },
    {
      t: 'Lyfin', h: 'Hormónin eru gefin í staðinn', x: 'Ekki er hægt að laga heiladingulinn en hægt er að gefa hormónin sem hinir kirtlarnir hefðu annars myndað.', b: 'Gu 903', r: ['she_medferd', 'she_tilfelli'], vissa: 'stadfest', sena: 'Lyfin',
      lykill: [['#5a9ae0', 'Þýroxín'], ['#e8b040', 'Kortisól'], ['#d878a8', 'Estrógen og prógesterón']],
      kostir: [
        { n: 'Án lyfs', x: 'Líkaminn ræður illa við álag og efnaskiptin eru hæg.', b: 'Gu 903' },
        { n: 'Með lyfi', x: 'Orkan eykst og líkaminn þolir álag betur. Kortisól og þýroxín þarf að taka ævilangt.', r: ['she_tilfelli', 'she_medferd'] },
      ],
      smatt: 'Kona í einni rannsókninni varð þunguð aftur með hjálp hormóna sem örva egglos.',
    },
    {
      t: 'Fjöldinn', h: 'Fáar konur á Íslandi', x: 'Á Íslandi voru um 5 af hverjum 100.000 konum með Sheehan árið 2009. Heilkennið er algengara þar sem fæðingarhjálp er lítil.', r: ['she_brad', 'she_tilfelli'], vissa: 'stadfest', sena: 'Fjoldinn', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      smatt: 'Íslenska tíðnin kemur úr rannsókn á skráðum tilfellum.',
    },
  ],
  breytt: [
    { n: 'Tíðnin', adur: 'Sheehan lýsti heilkenninu árið 1937. Þá var það mun algengara.', nu: 'Betri meðferð við blæðingu í fæðingu hefur gert það sjaldgæft í ríkari löndum.', vissa: 'stadfest', r: ['she_yfirlit'] },
    { n: 'Magn blæðingar', adur: 'Heilkennið var kennt við mjög mikla blæðingu.', nu: 'Lýst hefur verið konu sem missti lítið blóð en féll mikið í blóðþrýstingi. Alvarleiki einkenna virðist ekki fylgja magni blæðingarinnar.', vissa: 'liklegt', r: ['she_yfirlit', 'she_tilfelli'] },
  ],
  spurn: [
    { q: 'Hvaða líffæri skaddast í Sheehan?', o: ['Heiladingullinn', 'Skjaldkirtillinn', 'Legið', 'Lifrin'], x: 'Framhluti hans verður fyrir súrefnisskorti.', b: 'Ro 452', r: ['she_brad'] },
    { q: 'Hvers vegna er hann viðkvæmur við fæðingu?', o: ['Hann hefur stækkað á meðgöngunni', 'Hann er hættur að starfa', 'Hann er án æða', 'Hann færist úr stað'], x: 'Stærri kirtill þarf meira blóð.', r: ['she_brad'] },
    { q: 'Hvað er oft fyrsta merkið?', o: ['Engin mjólk kemur', 'Hár blóðþrýstingur', 'Gul húð', 'Mikil þyngdaraukning á einum degi'], x: 'Prólaktín vantar.', r: ['she_tilfelli'] },
    { q: 'Hvers vegna er skortur á kortisóli hættulegur?', o: ['Líkaminn ræður ekki við álag', 'Beinin leysast upp', 'Heyrnin hverfur', 'Blóðið storknar'], x: 'Þess vegna er kortisól gefið sem lyf.', r: ['she_yfirlit'] },
    { q: 'Hvers vegna líða oft mörg ár að greiningu?', o: ['Einkennin eru óljós og koma hægt', 'Engin próf eru til', 'Heilkennið smitast seint', 'Einkennin hverfa strax'], x: 'Nær 20 ár að meðaltali í einni rannsókn.', r: ['she_tilfelli'] },
    { q: 'Hvernig er meðferðin?', o: ['Hormón eru gefin í staðinn', 'Heiladingullinn er fjarlægður', 'Sýklalyf í viku', 'Engin meðferð er til'], x: 'Til dæmis kortisól og þýroxín.', b: 'Gu 903', r: ['she_yfirlit'] },
  ],
}
