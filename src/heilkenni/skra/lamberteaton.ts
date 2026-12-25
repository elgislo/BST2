import type { Heilkenni } from '../gerd'

export const lamberteaton: Heilkenni = {
  id: 'lamberteaton', n: 'Lambert-Eaton heilkenni', lina: 'Boðin frá taug í vöðva eru of veik í fyrstu', litur: '#6aa0c8', leit: 'lambert eaton lems vöðvaslensfár máttleysi fætur smáfrumukrabbamein kalsíumgöng mótefni taugamót amifampridín',
  skref: [
    {
      t: 'Taugamótin', h: 'Of lítið kalsíum kemst inn', x: 'Þegar boð kemur niður taug opnast kalsíumgöng. Kalsíum fær blöðrur til að tæma asetýlkólín sem segir vöðvanum að herpast.', b: 'Gu 84; Ro 801', r: ['le_yfirlit'], vissa: 'stadfest', sena: 'Endinn',
      lykill: [['#4ab08a', 'Kalsíumgöng'], ['#e8e0a0', 'Kalsíum'], ['#e08a4a', 'Asetýlkólín'], ['#e06a8a', 'Mótefni']],
      kostir: [
        { n: 'Venjulega', x: 'Mikið kalsíum streymir inn og margar blöðrur tæmast.', b: 'Gu 84' },
        { n: 'Í Lambert-Eaton', x: 'Mótefni hafa sest á göngin og þeim fækkar. Fáar blöðrur tæmast og vöðvinn fær veikt boð.', b: 'Ro 801', r: ['le_yfirlit'] },
      ],
    },
    {
      t: 'Orsökin', h: 'Ónæmiskerfið ruglast á æxli og taug', x: 'Hjá um 60 af hverjum 100 er æxli á bak við, langoftast smáfrumukrabbamein í lunga.', b: 'Ro 801; RD 196', r: ['le_yfirlit'], vissa: 'stadfest', sena: 'Orsokin',
      lykill: [['#9a5fb0', 'Æxlisfruma'], ['#4ab08a', 'Kalsíumgöng'], ['#e06a8a', 'Mótefni']],
      kostir: [
        { n: 'Á æxlinu', x: 'Æxlisfrumurnar bera sams konar kalsíumgöng og taugar. Líkaminn myndar mótefni gegn þeim.', b: 'RD 196', r: ['le_yfirlit'] },
        { n: 'Á tauginni', x: 'Sömu mótefnin finna göngin á taugaendum og ráðast á þau líka.', b: 'RD 196', r: ['le_yfirlit'] },
      ],
      smatt: 'Þegar ekkert æxli er kemur sjálfsofnæmið af öðrum ástæðum sem eru ekki þekktar að fullu.',
    },
    {
      t: 'Styrkurinn', h: 'Vöðvinn eflist við að reyna', x: 'Stutt átak getur gert vöðvann sterkari um stund. Það er sérkenni Lambert-Eaton.', b: 'Ro 801; Go 577', r: ['le_yfirlit'], vissa: 'stadfest', sena: 'Styrkurinn',
      kostir: [
        { n: 'Í hvíld', x: 'Svarið í vöðvanum er lágt.', r: ['le_yfirlit'] },
        { n: 'Eftir átak', x: 'Eftir 10 til 30 sekúndna átak hefur kalsíum safnast fyrir í taugaendanum. Fleiri blöðrur tæmast og svarið hækkar.', b: 'Ro 801', r: ['le_yfirlit'] },
        { n: 'Vöðvaslensfár', x: 'Þar er það öfugt. Svarið dofnar þegar vöðvinn er notaður aftur og aftur.', b: 'Ro 801' },
      ],
      smatt: 'Bylgjurnar eru teiknaðar til skýringar og eru ekki mæling.',
    },
    {
      t: 'Líkaminn', h: 'Fæturnir fyrst', x: 'Smelltu á staðina. Mótefnin trufla líka taugar sem stjórna munnvatni og svita.', b: 'Go 577', r: ['le_yfirlit'], vissa: 'stadfest',
      stadir: [
        { id: 'laeri', n: 'Læri og mjaðmir', p: [-0.85, -1.9, 0.4], hl: -90, sv: 'blettur', d: 7, m: 'Máttlausir fætur', med: { h: 'Læri og mjaðmir', x: 'Þetta er fyrsta einkennið hjá um 60 af hverjum 100. Erfitt verður að standa upp og ganga stiga.', b: 'Go 577', r: ['le_yfirlit'] } },
        { id: 'hne', n: 'Viðbrögð í hné', p: [0.75, -4.2, 0.35], hl: 90, sv: 'blettur', d: 7, m: 'Dauf viðbrögð', med: { h: 'Viðbrögð í hné', x: 'Þegar slegið er á sinina kippist fóturinn lítið til. Viðbragðið getur styrkst rétt eftir átak.', r: ['le_yfirlit'] } },
        { id: 'munnur', n: 'Munnur', p: [-0.2, 6.35, 0.65], hl: -90, sv: 'blettur', d: 7, m: 'Þurr munnur', med: { h: 'Munnur', x: 'Ósjálfráða taugakerfið notar líka asetýlkólín. Munnþurrkur er algengasta merkið þaðan.', r: ['le_yfirlit'] } },
        { id: 'augu', n: 'Augnlok', p: [0.25, 6.9, 0.6], hl: 90, sv: 'blettur', d: 7, m: 'Stundum sigin', med: { h: 'Augnlok', x: 'Augnlok geta sigið en augu og kok sleppa oftar en í vöðvaslensfári.', b: 'Go 577', r: ['le_yfirlit'] } },
      ],
    },
    {
      t: 'Tvennt líkt', h: 'Hvor leiðin?', x: 'Lambert-Eaton og vöðvaslensfár gera bæði vöðva máttlausa. Þau byrja hvort á sínum enda.', b: 'Ro 800–801', r: ['le_yfirlit'], vissa: 'stadfest', sena: 'Leidirnar',
      kostir: [
        { n: 'Lambert-Eaton', x: 'Byrjar í fótum og færist upp. Bilunin er í taugaendanum.', b: 'Ro 801', r: ['le_yfirlit'] },
        { n: 'Vöðvaslensfár', x: 'Byrjar oftast við augun og færist niður. Þar loka mótefni viðtökunum á vöðvanum.', b: 'Ro 800–801', r: ['le_yfirlit'] },
      ],
      hlekkir: [['#/sjukdomar/vodvaslensfar', 'Vöðvaslensfár í Sjúkdómum']],
    },
    {
      t: 'Leitin', h: 'Heilkennið getur komið á undan', x: 'Einkennin birtast oft mánuðum áður en krabbamein finnst, stundum tveimur árum. Þess vegna er leitað vandlega.', r: ['le_yfirlit'], vissa: 'stadfest', sena: 'Leitin', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      kostir: [
        { n: 'Með æxli', x: 'Um 60 af hverjum 100 með Lambert-Eaton eru með æxli.', r: ['le_yfirlit'] },
        { n: 'Fundin á 3 mánuðum', x: 'Endurteknar myndatökur fundu 91 af hverjum 100 lungnaæxlum innan þriggja mánaða.', r: ['le_yfirlit'] },
        { n: 'Fundin á einu ári', x: 'Eftir ár voru þau orðin 96 af hverjum 100.', r: ['le_yfirlit'] },
      ],
      smatt: 'Leitinni er haldið áfram í um tvö ár ef ekkert finnst í fyrstu.',
    },
    {
      t: 'Meðferð', h: 'Styrkja boðið eða stöðva árásina', x: 'Hægt er að lengja boðið í tauginni, fjarlægja æxlið eða draga úr mótefnum.', b: 'RD 196; Go 207; Ro 801', r: ['le_lyf', 'le_yfirlit'], vissa: 'stadfest', sena: 'Medferdin',
      lykill: [['#d04a3c', 'Amifampridín'], ['#c8a0e0', 'Kalíumgöng'], ['#4ab08a', 'Kalsíumgöng'], ['#e06a8a', 'Mótefni']],
      kostir: [
        { n: 'Amifampridín', x: 'Lyfið lokar kalíumgöngum. Boðið í tauginni varir lengur, meira kalsíum kemst inn og fleiri blöðrur tæmast.', b: 'Go 207; RD 196', r: ['le_lyf'] },
        { n: 'Meðferð við æxlinu', x: 'Þegar æxlið minnkar hverfur það sem kveikti á mótefnunum. Þá batnar styrkurinn oft líka.', b: 'Ro 801', r: ['le_yfirlit'] },
        { n: 'Færri mótefni', x: 'Plasmaskipti taka mótefni úr blóðinu og ónæmisbælandi lyf draga úr framleiðslunni.', b: 'Ro 801' },
      ],
      smatt: 'Lyf sem hamla kólínesterasa hjálpa í vöðvaslensfári en gera lítið hér. Vöðvaslakandi lyf við svæfingu geta lamað öndunina.',
    },
    {
      t: 'Hve margir', h: 'Mjög sjaldgæft', x: 'Áætlað er að einn af hverjum 100.000 í Bandaríkjunum sé með Lambert-Eaton.', r: ['le_yfirlit'], vissa: 'liklegt', sena: 'Fjoldinn',
      smatt: 'Myndin sýnir aðeins þúsund punkta og í raun þyrfti hundrað slíkar. Með lungnaæxli byrjar það oftast um sextugt. Án æxlis eru tveir toppar, um 35 ára og um sextugt.',
    },
  ],
  breytt: [
    { n: 'Eigið heilkenni', adur: 'Árið 1953 var lýst manni með lungnaæxli og óvenjulegt máttleysi.', nu: 'Eaton og Lambert lýstu heilkenninu sjálfu 1956 til 1957. Nú er vitað að mótefni gegn kalsíumgöngum finnast hjá 80 til 90 af hverjum 100.', vissa: 'stadfest', r: ['le_yfirlit'] },
    { n: 'Lyfið', adur: 'Lengi voru aðeins til litlar rannsóknir á amifampridíni.', nu: 'Slembuð þriðja stigs rannsókn staðfesti 2016 að styrkurinn héldist betur með lyfinu en lyfleysu.', vissa: 'stadfest', r: ['le_yfirlit', 'le_lyf'] },
    { n: 'Horfur', adur: 'Heilkennið var aðeins slæm viðbót við krabbameinið.', nu: 'Fólk með smáfrumukrabbamein og Lambert-Eaton lifir að jafnaði lengur en aðrir með krabbamein á sama stigi.', vissa: 'liklegt', r: ['le_yfirlit'] },
  ],
  spurn: [
    { q: 'Á hvað ráðast mótefnin í Lambert-Eaton?', o: ['Kalsíumgöng í taugaendanum', 'Viðtaka á vöðvanum', 'Mýelín', 'Aktín'], x: 'Þá losnar minna asetýlkólín.', b: 'Ro 801' },
    { q: 'Hvaða æxli er oftast á bak við?', o: ['Smáfrumukrabbamein í lunga', 'Sortuæxli', 'Ristilkrabbamein', 'Gastrínæxli'], x: 'Æxlisfrumurnar bera sömu göng og taugar.', b: 'Ro 801', r: ['le_yfirlit'] },
    { q: 'Hvað gerist eftir stutt átak?', o: ['Styrkurinn eykst um stund', 'Styrkurinn hverfur alveg', 'Mótefnin losna af', 'Ekkert breytist'], x: 'Kalsíum safnast fyrir í taugaendanum.', b: 'Ro 801', r: ['le_yfirlit'] },
    { q: 'Hvar byrjar máttleysið oftast?', o: ['Í fótum', 'Við augun', 'Í fingrum', 'Í andliti'], x: 'Í vöðvaslensfári byrjar það oftast við augun.', b: 'Go 577', r: ['le_yfirlit'] },
    { q: 'Hvernig virkar amifampridín?', o: ['Það lokar kalíumgöngum svo boðið varir lengur', 'Það eyðir mótefnum', 'Það er asetýlkólín', 'Það opnar göng á vöðvanum'], x: 'Þá kemst meira kalsíum inn.', b: 'Go 207; RD 196' },
    { q: 'Hvers vegna er leitað að krabbameini?', o: ['Heilkennið getur komið á undan greiningu æxlis', 'Lyfið veldur krabbameini', 'Allir með heilkennið eru með krabbamein', 'Krabbamein læknar heilkennið'], x: 'Um 60 af hverjum 100 eru með æxli.', r: ['le_yfirlit'] },
  ],
}
