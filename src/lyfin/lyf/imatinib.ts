import { KVID, LAERI } from '../aukaverkanir'
import { hjarta, munnur, SMA } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const LYF = '#ffb02e'
const GIST = 'Fólk sem tók ímatíníb eða lyfleysu í eitt ár eftir aðgerð vegna æxlis í meltingarvegi.'
const HORN = { fra: [0.8, 0.8, 14] as [number, number, number], a: [0.4, 0, 0] as [number, number, number] }

export const imatinib: Lyfjagogn = {
  id: 'imatinib', n: 'Ímatíníb', efni: 'Ímatíníb', serheiti: ['Glivec'], flokkur: 'krabbi', lina: 'Langvinnt mergfrumuhvítblæði (CML)', litur: LYF,
  systur: [['Dasatiníb', 'Nílótiníb'], 'RD 161, 721'],
  ferd: [
    munnur('Tafla á hverjum degi', 'Lyfið er oftast tekið árum saman.', ['imlangt', 'imeln']),
    { id: 'tharmar', n: 'Þarmar', h: 'Nær allt fer inn', x: '98% af lyfinu komast í blóðið, með mat eða án.', b: 'GG 1733', r: ['imlyfjahvorf'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Verður að öðru virku efni', x: 'Ensímið CYP3A4 breytir lyfinu í efni sem verkar líka. Mest af því fer svo út með galli og hægðum.', b: 'GG 1733; RD 728', r: ['imlyfjahvorf'], vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    hjarta(' Um 95% eru bundin próteinum í blóðinu. Lyfið helmingast á um 18 klukkustundum.', ['imlyfjahvorf']),
    { id: 'mergur', n: 'Beinmergur', h: 'Þar eru frumurnar', x: 'Lyfið þarf að komast inn í frumurnar, því kínasinn sem það stöðvar er innan í þeim.', b: 'Ro 446, 447', vegur: 'vefir', merki: 'Beinmergur', fra: 'virkt', til: 'virkt', lif: ['beinmergur'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Litningarnir', g: 'vefur', sena: 'Litningarnir', ked: 'litn', rofi: ['Heilbrigð fruma', 'Hvítblæðisfruma'], horn: HORN, h: 'Tvö gen renna saman', x: 'Endar litninga 9 og 22 skipta um stað. Þá verður til nýtt gen, BCR-ABL. Próteinin hanga saman fjögur og fjögur og kveikja hvert á öðru.', b: 'Ro 174, 180', r: ['imbcr'], an: ['ABL er undir stjórn', 'ABL er kínasi. Hann hvílir sig þar til fruman þarf á honum að halda.', 'Ro 180'], lykill: [['#5aa0f0', 'ABL'], ['#f08ab0', 'BCR'], ['#ffe14a', 'Fosfathópur', { medLyfi: true }]], smatt: 'Endinn sem brotnar af litningi 9 er mjög stuttur. Bútarnir eru í réttum hlutföllum.' },
    { t: 'Kínasinn', g: 'vefur', sena: 'Kinasinn', ked: 'kin', horn: { fra: [0.8, 0.6, 14], a: [0.4, 0, 0] }, h: 'Lyfið situr í sæti ATP', x: 'Ímatíníb festir kínasann í lokaðri stöðu. Þá kemst hvorki ATP né próteinið að.', b: 'GG 1732', r: ['imkristall', 'imbygg'], an: ['Kínasinn merkir önnur prótein', 'Hann tekur fosfathóp af ATP og festir á týrósín í öðru próteini. Þannig kveikir hann á því.', 'GG 1731, 1732; Ro 180', ['imperm']], lykill: [['#5aa0f0', 'Kínasi'], ['#ff7a4a', 'Lykkjan'], ['#c8a0ff', 'ATP'], ['#ffe14a', 'Fosfathópur'], ['#7fe0a0', 'Bútur úr próteini'], [LYF, 'Ímatíníb', { medLyfi: true }]], smatt: [['Báðar stöður lykkjunnar eru úr raunverulegum byggingum.', ['imdasat', 'imbygg']]] },
    { t: 'Boðin', g: 'vefur', sena: 'Bodin', ked: 'bod', horn: HORN, h: 'Skipunin hættir', x: 'Án boðanna hættir fruman að skipta sér og deyr. Hún hefur reitt sig alveg á þetta eina prótein.', b: 'Ro 180; GG 1667', an: ['Skiptu þér, aftur og aftur', 'BCR-ABL kveikir á sömu boðleiðum og vaxtarþættir. Fruman þarf þá engin boð að utan.', 'Ro 180, 446', ['imsameind']], lykill: [['#5aa0f0', 'ABL'], ['#f08ab0', 'BCR'], ['#8af0b0', 'Boðprótein'], ['#8a62b8', 'Kjarni'], [LYF, 'Ímatíníb', { medLyfi: true }]] },
    { t: 'Mergurinn', g: 'vefur', sena: 'Mergurinn', hluti: 'Svorun', horn: { fra: [1, 1, 14], a: [0.45, 0, 0] }, h: 'Blóðið verður eðlilegt', x: 'Hvítblæðisfrumurnar hverfa og venjulegar frumur fá pláss. Nokkrar stofnfrumur lifa af, því þær þurfa ekki á BCR-ABL að halda.', b: 'Ro 447', r: ['imstofn'], an: ['Of margir kyrningar', 'Frumurnar þroskast en þeim fjölgar stjórnlaust. Hvít blóðkorn fara oft yfir 100.000 í míkrólítra. Eðlilegt er 5.000 til 10.000.', '340; Ro 446'], lykill: [['#c890f0', 'Hvítblæðisfruma'], ['#ff9ae0', 'Stofnfruma með BCR-ABL'], ['#ee8a86', 'Forveri rauðkorna'], ['#f2e6c4', 'Kyrningur'], ['#d0242c', 'Rauðkorn']], smatt: [['Súlurnar eru um fólk sem fékk ímatíníb sem fyrsta lyf.', ['imlangt', 'imfimm']]] },
    { t: 'Ónæmið', g: 'vefur', sena: 'Onaemid', ked: 'on', rofi: ['Óbreyttur', 'Stökkbreyttur'], horn: { fra: [0.8, 0.5, 14], a: [0.4, 0, 0] }, h: 'Ein amínósýra ýtir lyfinu út', x: 'Ísóleusín er fyrirferðarmeira en treónín og nær inn í sæti lyfsins. ATP kemst samt að og kínasinn vinnur áfram.', b: 'GG 1732; RD 728; Ro 447', r: ['imt315', 'imt315b'], an: ['Treónín 315 heldur í lyfið', 'Vetnistengi tengir amínósýruna við lyfið.', 'GG 1732', ['imt315', 'imbygg']], lykill: [['#5aa0f0', 'Kínasi'], [LYF, 'Ímatíníb'], ['#7fe0a0', 'Treónín'], ['#ff5a8a', 'Ísóleusín', { medLyfi: true }]], smatt: [['Yngri lyf voru smíðuð til að komast fram hjá þessu. Pónatíníb og ascíminíb eru dæmi.', ['imeln', 'imasc']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    litn: [['Litningar 9 og 22 eru heilir.', 'ABL og BCR eru hvort á sínum stað.', 'ABL hvílir sig.'], ['Endarnir brotna af.', 'Þeir festast á rangan litning.', 'BCR-ABL verður til.', 'Kínasinn er alltaf virkur.']],
    kin: [['ATP sest í vasann.', 'Prótein leggst að lykkjunni.', 'Fosfathópur færist yfir.', 'Próteinið fer af stað með boðin.'], ['Lyfið sest í vasann.', 'Lykkjan lokast.', 'ATP og próteinið komast ekki að.']],
    bod: [['BCR-ABL er alltaf virkt.', 'Boðprótein kveikja hvert á öðru.', 'Kjarninn les vaxtargen.', 'Fruman skiptir sér.'], ['Lyfið stöðvar BCR-ABL.', 'Boðin þagna.', 'Fruman hættir að skipta sér og deyr.']],
    on: [['Lyfið sest í vasann.', 'Treónín 315 heldur í það.', 'Kínasinn er stopp.'], ['Ísóleusín er komið í staðinn.', 'Lyfið rekst í það.', 'Kínasinn vinnur áfram.']],
  },
  ahrif: [
    { id: 'mergur', n: 'Beinmergur', p: [0.95, -2.3, 0.2], hl: 90, lif: ['beinmergur'], d: 8, m: 'Jafnar sig', an: { h: 'Fullur af kyrningum', x: 'Forverar kyrninga og blóðflagna eru allt of margir.', b: 'Ro 446' }, med: { h: 'Litningurinn hverfur hjá flestum', x: 'Eftir fimm ár fannst hann ekki í merg hjá 87% þeirra sem byrjuðu á lyfinu.', r: ['imfimm'] } },
    { id: 'lifun', n: 'Lífslíkur', p: [0.25, 4.3, 0.6], hl: 90, lif: ['hjarta'], m: 'Miklu lengra líf', an: { h: 'Helmingur lifði í þrjú ár', x: 'Þannig var það án meðferðar. Að lokum breyttist sjúkdómurinn oft í bráðahvítblæði.', b: 'Ro 447' }, med: { h: '83% voru á lífi eftir 10 ár', x: 'Flestir sem greinast núna geta búist við að lifa næstum jafn lengi og jafnaldrar þeirra.', r: ['imlangt', 'imeln'] } },
    { id: 'milta', n: 'Milta', p: [0.95, 2.75, 0.2], hl: 90, lif: ['milta'], d: 8, m: 'Minnkar', an: { h: 'Verður mjög stórt', x: 'Kyrningar setjast þar að. Fólk finnur stundum þyngsli í kviðnum.', b: 'Ro 446, 447' }, med: { h: 'Minnkar þegar blóðið jafnar sig', x: 'Frumurnar sem fylltu miltað hverfa.', r: ['imeln'] } },
    { id: 'gist', n: 'Æxli í meltingarvegi', p: [0.5, 2.1, 0.9], hl: 90, lif: ['magi'], d: 8, m: 'Verkar líka á önnur æxli', an: { h: 'Annar kínasi er bilaður', x: 'Í bandvefsæxlum í maga og þörmum (GIST) er það oftast kínasinn KIT.', b: 'Ro 572; GG 1732' }, med: { h: 'Lyfið passar líka í KIT', x: 'Fólk sem tók lyfið í eitt ár eftir aðgerð fékk æxlið sjaldnar aftur en fólk á lyfleysu.', b: 'RD 728', r: ['imgist'] } },
    { id: 'haett', n: 'Að hætta', p: [0, 1, 0.9], hl: -90, m: 'Sumir geta hætt', med: { h: '46 af 100 héldu árangrinum', x: 'Tölurnar eru um fólk sem hafði lengi haft nær ekkert mælanlegt BCR-ABL og hætti undir eftirliti. Hjá hinum kom það aftur innan þriggja ára.', r: ['imstopp'] } },
    { id: 'lifur', n: 'Önnur lyf', p: [-0.6, 2.7, 0.75], hl: -90, lif: ['lifur'], m: 'Önnur lyf', an: { h: 'CYP3A4 brýtur lyfið niður', x: 'Sama ensím sér um mörg önnur lyf.', b: 'GG 1733' }, med: { h: 'Lyfin hafa áhrif hvert á annað', x: 'Rífampisín minnkaði magn ímatíníbs í blóði um 70%. Ímatíníb jók magn simvastatíns 3,5-falt.', b: 'GG 1733, 1734' } },
  ],
  auka: [
    { id: 'bjugur', n: 'Bjúgur', p: [0.33, 6.75, 0.65], ley: 30, lyf: 77, hopur: GIST, rh: ['imgist'], h: 'Oftast kringum augun', x: 'Lyfið hindrar líka PDGF-viðtakann. Það er talin líkleg skýring á því að vökvi safnast í vefinn.', r: ['imaev'] },
    { id: 'krampi', n: 'Vöðvakrampar', p: LAERI, tala: '38 af 100', hopur: 'Fólk með langvinnt mergfrumuhvítblæði á ímatíníbi.', rh: ['imaev'], h: 'Ástæðan er óþekkt', x: 'Kramparnir eru sjaldan alvarlegir en geta truflað daglegt líf.', r: ['imaev'] },
    { id: 'ogledi', n: 'Ógleði og niðurgangur', p: KVID, tala: 'Algengt', h: 'Oftast vægt', x: 'Þreyta, höfuðverkur og kviðverkir eru líka algeng.', b: 'RD 728', r: ['imgist'] },
    { id: 'utbrot', n: 'Útbrot', p: [-0.75, 4.35, 0.75], tala: '32 af 100', hopur: '532 manns á fyrsta stigi hvítblæðisins.', rh: ['imaev'], h: 'Koma oftast á fyrstu vikunum', x: 'Húðin getur líka lýst á meðan lyfið er tekið. Litfrumur nota KIT, sem lyfið hindrar.', r: ['imaev', 'imhud'] },
    { id: 'hvit', n: 'Fáir daufkyrningar', p: [0.95, -2.3, 0.2], ley: 7, lyf: 18, hopur: GIST, rh: ['imgist'], h: 'Lyfið dregur líka úr venjulegum frumum', x: 'Blóðið er mælt reglulega þess vegna.', r: ['imeln'] },
    { id: 'alvar', n: 'Alvarlegar aukaverkanir', p: [0.3, 4.35, 0.95], alv: true, tala: '9 af 100', hopur: '551 á ímatíníbi í tæp 11 ár.', rh: ['imlangt'], h: 'Flestar á fyrsta árinu', x: 'Tölurnar eru um tilvik sem læknar röktu til lyfsins.', r: ['imlangt'] },
    { id: 'fostur', n: 'Fósturskaði', p: [0, 0.35, 0.7], alv: true, tala: 'Tíðni óviss', h: 'Hættan er mest snemma á meðgöngu', x: 'Lyfið hindrar viðtaka sem fóstrið þarf þegar líffærin myndast.', r: ['imeln', 'immedg'] },
  ],
  spurn: [
    { q: 'Hvað er Fíladelfíulitningurinn?', o: ['Litningur 22 með bút af litningi 9', 'Auka eintak af litningi 21', 'Litningur 9 sem vantar', 'Kynlitningur með ABL'], x: 'Þar liggja BCR og ABL saman og mynda eitt gen.', b: 'Ro 174, 180' },
    { q: 'Hvernig stöðvar ímatíníb BCR-ABL?', o: ['Það sest í sæti ATP og læsir kínasanum í lokaðri stöðu', 'Það sest á viðtaka utan á frumunni', 'Það klippir genið úr DNA', 'Það eyðir ATP í frumunni'], x: 'Án ATP er enginn fosfathópur til að festa á önnur prótein.', b: 'GG 1732', r: ['imkristall'] },
    { q: 'Hvers vegna virkar lyfið ekki á T315I?', o: ['Ísóleusín rekst í lyfið og vetnistengið vantar', 'Lyfið kemst ekki úr þörmunum', 'Kínasinn er horfinn', 'Fruman dælir ATP út'], x: 'Ein amínósýra í vasanum skiptir öllu.', b: 'GG 1732', r: ['imt315'] },
    { q: 'Af hverju getur hvítblæðið komið aftur þegar lyfinu er hætt?', o: ['Stofnfrumur með BCR-ABL lifa lyfið af', 'Lyfið býr til nýjan litning', 'Mergurinn er tómur', 'Lyfið er enn í blóðinu'], x: 'Þær þurfa ekki á BCR-ABL að halda til að lifa.', r: ['imstofn'] },
  ],
}
