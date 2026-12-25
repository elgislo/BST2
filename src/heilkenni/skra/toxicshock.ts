import type { Heilkenni } from '../gerd'

export const toxicshock: Heilkenni = {
  id: 'toxicshock', n: 'Toxic shock syndrome', lina: 'Eitur sem vekur of margar T-frumur', litur: '#f07048', leit: 'toxic shock syndrome tss tsst-1 superantigen staphylococcus aureus streptókokkar túrtappar tíðabikar lost eitrun klindamýsín',
  skref: [
    {
      t: 'Gripið', h: 'Eitur sem fer fram hjá prófinu', x: 'T-fruma á aðeins að vakna þegar hún hittir peptíð sem passar við hana. Superantigen kveikir á henni án þess.', b: 'Ja 240, 241', vissa: 'stadfest', sena: 'Gripid',
      lykill: [['#f07048', 'Superantigen'], ['#7a8ae0', 'T-frumuviðtaki'], ['#6aa890', 'MHC II'], ['#f0c850', 'Peptíð']],
      kostir: [
        { n: 'Venjulega', x: 'Átfruma sýnir peptíð í MHC II. Viðtaki T-frumunnar þreifar á því og bregst aðeins við ef það passar.', b: 'Ja 240' },
        { n: 'Með eitrinu', x: 'Eitrið sest utan á báðar sameindirnar og heldur þeim saman. Þá skiptir engu hvaða peptíð er í raufinni.', b: 'Ja 240, 241' },
      ],
      smatt: 'Lögun próteinanna er einfölduð. Þekktasta eitrið heitir TSST-1 og kemur úr bakteríunni Staphylococcus aureus.',
    },
    {
      t: 'T-frumurnar', h: 'Allt að fimmta hver vaknar', x: 'Vaknaðar T-frumur senda frá sér frumuboð. Þegar svona margar gera það í einu bregst allur líkaminn við.', b: 'Ja 241; Ro 321', vissa: 'stadfest', sena: 'Vakning',
      kostir: [
        { n: 'Venjuleg sýking', x: 'Aðeins örfáar T-frumur þekkja hvert peptíð. Hinar sofa áfram.', b: 'Ja 240' },
        { n: 'Með superantigen', x: 'Eitt eitur getur vakið 2 til 20% allra T-frumna.', b: 'Ja 241' },
      ],
      smatt: 'Svarið beinist ekki að bakteríunni sjálfri. Það gagnast henni frekar en líkamanum (Janeway 240, 241).',
    },
    {
      t: 'Æðarnar', h: 'Blóðþrýstingurinn fellur', x: 'Frumuboðin víkka æðarnar og losa um samskeyti frumnanna í veggnum. Það er sjálft lostið.', b: 'Ro 96, 321', vissa: 'stadfest', sena: 'Aedin',
      lykill: [['#a84c58', 'Æðaþel'], ['#e0c878', 'Blóðvökvi'], ['#b03440', 'Rauð blóðkorn']],
      kostir: [
        { n: 'Venjulega', x: 'Frumurnar í æðaveggnum liggja þétt saman.', b: '392' },
        { n: 'Í lostinu', x: 'Vökvi lekur út í vefina. Minna blóð nær til líffæranna.', b: 'Ro 96, 321' },
      ],
    },
    {
      t: 'Einkennin', h: 'Byrjar hratt', x: 'Hiti, útbrot og lágur blóðþrýstingur fara saman við truflun í mörgum líffærum. Smelltu á staðina.', r: ['tss_yfirlit'], vissa: 'stadfest',
      stadir: [
        { id: 'heili', n: 'Hiti og rugl', p: [0.2, 7.1, 0.5], hl: 90, lif: ['heili'], d: 7, m: 'Hiti, 38,9°C eða meira', med: { h: 'Hiti og rugl', x: 'Hitinn hækkar snögglega. Sumir ruglast eða verða sljóir.', r: ['tss_yfirlit'] } },
        { id: 'hud', n: 'Húð', p: [-1.65, 3, 0.1], hl: -90, sv: 'blettur', d: 7, m: 'Rauð húð', med: { h: 'Húð', x: 'Útbrotin eru dreifð og geta náð um mestallan líkamann.', b: 'Ro 96', r: ['tss_yfirlit'] } },
        { id: 'hendur', n: 'Lófar', p: [-2.88, -1.35, 0.45], hl: 90, sv: 'blettur', d: 10, m: 'Húðin flagnar síðar', med: { h: 'Lófar og iljar', x: 'Einni til tveimur vikum eftir að veikindin hefjast flagnar húðin, oftast í lófum og á iljum.', r: ['tss_yfirlit'] } },
        { id: 'kvidur', n: 'Kviður', p: [0.2, 1, 0.6], hl: 90, lif: ['asgorn'], d: 7, m: 'Uppköst og niðurgangur', med: { h: 'Kviður', x: 'Uppköst og niðurgangur koma oft strax í byrjun.', r: ['tss_yfirlit'] } },
        { id: 'nyru', n: 'Nýru', p: [-0.5, 1.95, 0.1], hl: -90, lif: ['nyru'], d: 7, m: 'Geta bilað', med: { h: 'Nýru og lifur', x: 'Lítið blóðflæði og bólga geta skaðað nýru og lifur.', r: ['tss_yfirlit'] } },
      ],
    },
    {
      t: 'Uppruni', h: 'Oftast ekki túrtappi', x: 'Í Bretlandi voru 180 tilfelli skoðuð frá 2008 til 2012. Upplýst fólk sýnir hlutfallið af hverjum 100.', r: ['tss_uk'], vissa: 'stadfest', sena: 'Uppruni', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      kostir: [
        { n: 'Ótengt blæðingum', x: 'Um 59 af hverjum 100. Bakterían var þá til dæmis í skurðsári, brunasári eða öðru sári.', r: ['tss_uk', 'tss_yfirlit'] },
        { n: 'Tengt tíðablæðingum', x: 'Um 39 af hverjum 100. Hin tilfellin var ekki hægt að flokka.', r: ['tss_uk'] },
      ],
      smatt: 'Streptókokkar geta líka búið til superantigen og valdið sama heilkenni (Robbins 321).',
    },
    {
      t: 'Mótefnin', h: 'Flestir eru varðir', x: 'Bakterían lifir á mörgum án þess að gera neitt af sér. Flestir fullorðnir hafa mótefni gegn TSST-1.', r: ['tss_yfirlit', 'tss_motefni'], vissa: 'stadfest', sena: 'Motefnin',
      lykill: [['#d0a040', 'Bakteríur'], ['#f07048', 'TSST-1'], ['#8a7ae0', 'Mótefni']],
      kostir: [
        { n: 'Með mótefni', x: 'Þau setjast á eitrið áður en það nær til T-frumnanna.', r: ['tss_motefni'] },
        { n: 'Án mótefna', x: 'Eitrið kemst á leiðarenda. Nær allir sem fá heilkennið við blæðingar hafa lítið eða ekkert af mótefnunum.', r: ['tss_yfirlit'] },
      ],
      smatt: 'Um helmingur þeirra sem veikjast myndar ekki mótefni gegn eitrinu á eftir (Weiss o.fl. 2023).',
    },
    {
      t: 'Tappar', h: 'Tíminn skiptir máli', x: 'Frönsk rannsókn bar notkun túrtappa hjá þeim sem fengu heilkennið saman við notkun annarra.', r: ['tss_tappar'], vissa: 'liklegt', sena: 'Tappar',
      kostir: [
        { n: 'Lengi í einu', x: '62% þeirra sem veiktust höfðu haft tappa lengur en sex tíma. Hjá hinum voru það 41%.', r: ['tss_tappar'] },
        { n: 'Yfir nótt', x: '77% þeirra sem veiktust notuðu tappa yfir nótt. Hjá hinum voru það 54%.', r: ['tss_tappar'] },
        { n: 'Eftir 1980', x: 'Mjög rakadrægir tappar voru teknir af markaði. Þá fækkaði tilfellum úr 13,7 í um 1 á hverjar 100.000 konur á ári.', r: ['tss_yfirlit'] },
      ],
      smatt: 'Tíðabikarar voru ekki öruggari í tilraunaglasi: bakterían óx líka þar og bjó til eitur (Nonfoux o.fl. 2018). Aðrar rannsóknir hafa ekki allar komist að sömu niðurstöðu.',
    },
    {
      t: 'Meðferðin', h: 'Neyðartilvik á sjúkrahúsi', x: 'Vökvi í æð heldur uppi blóðþrýstingi. Samtímis er reynt að stöðva eitrið.', r: ['tss_yfirlit'], vissa: 'liklegt', sena: 'Medferdin',
      lykill: [['#d0a040', 'Bakteríur'], ['#f07048', 'Eitur'], ['#70c8e0', 'Klindamýsín'], ['#8a7ae0', 'Mótefni']],
      kostir: [
        { n: 'Án meðferðar', x: 'Bakterían býr áfram til eitur og T-frumurnar halda áfram.', r: ['tss_yfirlit'] },
        { n: 'Upptökin fjarlægð', x: 'Tappi er tekinn út eða sár hreinsað. Þá hverfur uppspretta eitursins.', r: ['tss_yfirlit'], vissa: 'stadfest' },
        { n: 'Klindamýsín', x: 'Lyfið sest á ríbósóm bakteríunnar svo hún getur ekki búið til eitrið. Það er gefið með sýklalyfi sem drepur hana.', b: 'GG 1534; RD 671', r: ['tss_yfirlit'], vissa: 'liklegt' },
        { n: 'Mótefnagjöf', x: 'Mótefni úr blóðgjöfum gætu bundið eitrið. Rannsóknirnar eru of litlar til að skera úr um gagnið.', r: ['tss_yfirlit'], vissa: 'ovist' },
      ],
      smatt: 'Í einni tilraun dóu 10% með mótefnagjöf en 36% án hennar. Hún var stöðvuð snemma og munurinn gat verið tilviljun.',
    },
    {
      t: 'Fjöldinn', h: 'Mjög sjaldgæft', x: 'Í Bretlandi greindust um 0,07 af hverjum 100.000 á ári. Það er um 1 af hverjum 1,4 milljónum.', r: ['tss_uk'], vissa: 'liklegt', sena: 'Fjoldinn',
      smatt: 'Hver punktur á myndinni stendur fyrir 1.400 manns. Tölurnar ná aðeins yfir heilkennið af völdum S. aureus.',
    },
  ],
  breytt: [
    { n: 'Aðeins túrtappar', adur: 'Heilkennið varð þekkt um 1980 þegar margar konur veiktust af rakadrægum töppum.', nu: 'Fyrsta lýsingin, frá 1978, var um sjö börn. Nú eru flest tilfelli ótengd blæðingum.', vissa: 'stadfest', r: ['tss_yfirlit', 'tss_uk'] },
    { n: 'Bakterían í blóðinu', adur: 'Halda mætti að bakterían væri komin um allan líkamann.', nu: 'Oftast er hún á einum stað og aðeins eitrið berst út í blóðið. Þess vegna finnst hún sjaldan í blóðprufu.', vissa: 'stadfest', b: 'Ja 241', r: ['tss_yfirlit'] },
  ],
  spurn: [
    { q: 'Hvað gerir superantigen?', o: ['Klemmir T-frumu og átfrumu saman utan við raufina', 'Eyðir öllum T-frumum strax', 'Gatar rauð blóðkorn', 'Lokar viðtökum á B-frumum'], x: 'Þá skiptir ekki máli hvaða peptíð er í MHC II.', b: 'Ja 240' },
    { q: 'Hve stór hluti T-frumna getur vaknað af einu superantigen?', o: ['2 til 20%', 'Um 0,001%', 'Nákvæmlega 50%', 'Allar'], x: 'Eitrið passar við ákveðna gerð af viðtaka sem margar T-frumur hafa.', b: 'Ja 241' },
    { q: 'Hvers vegna fellur blóðþrýstingurinn?', o: ['Æðar víkka og vökvi lekur út', 'Hjartað stækkar', 'Nýrun mynda of mikið þvag', 'Blóðið storknar allt'], x: 'Frumuboð úr T-frumum valda því.', b: 'Ro 96, 321' },
    { q: 'Hvað kemur einni til tveimur vikum síðar?', o: ['Húð flagnar í lófum og á iljum', 'Hárið gránar', 'Neglur blána', 'Tennur losna'], x: 'Það hjálpar við að staðfesta greininguna eftir á.', r: ['tss_yfirlit'] },
    { q: 'Hvers vegna fá fáir heilkennið þótt margir beri bakteríuna?', o: ['Flestir hafa mótefni gegn eitrinu', 'Bakterían lifir aðeins í einn dag', 'Eitrið er óvirkt við líkamshita', 'Húðin eyðir eitrinu'], x: 'Þau sem veikjast hafa oftast lítið af þessum mótefnum.', r: ['tss_yfirlit', 'tss_motefni'] },
    { q: 'Hvernig hemur klindamýsín eitrið?', o: ['Það stöðvar próteinsmíði bakteríunnar', 'Það leysir eitrið upp í blóði', 'Það lokar æðunum', 'Það eyðir T-frumum'], x: 'Lyfið sest á ríbósóm hennar.', b: 'GG 1534; RD 671' },
  ],
}
