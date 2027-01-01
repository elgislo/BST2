import { MAGI } from '../aukaverkanir'
import { hjarta, munnur, SMA, THVAG } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const LYF = '#a8e05a', IFN = '#ff7a6a'

export const hydroxyklorokin: Lyfjagogn = {
  id: 'hydroxyklorokin', n: 'Hýdroxýklórókín', efni: 'Hýdroxýklórókín', serheiti: ['Plaquenil'], flokkur: 'gigt', lina: 'Rauðir úlfar og liðagigt', litur: LYF,
  systur: [['Klórókín', 'Amódíakín'], 'RD 352, 702'],
  ferd: [
    munnur('Taflan er gleypt', 'Lyfið var upphaflega búið til gegn malaríu. Nú er það mest notað við gigt og rauðum úlfum.', ['goodman', 'hcqverk']),
    { id: 'tharmar', n: 'Þarmar', h: 'Kemst vel inn', x: 'Um 70 til 80% af lyfinu komast í blóðið.', r: ['hcqkin'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    hjarta(' Um 30 til 40% hanga á próteinum í blóðinu.', ['hcqkin']),
    { id: 'vefir', n: 'Frumurnar', h: 'Safnast í súrar bólur', x: 'Lyfið er veikur basi. Í súrum bólum inni í frumum hleðst það og kemst illa út aftur. Mest safnast í lifur, milta, nýru og litarefni augans.', b: 'RD 119, 124; GG 1404', r: ['hcqverk'], vegur: 'frumur', fra: 'virkt', til: 'virkt', lif: ['lifur', 'milta'] },
    { id: 'nyru', n: 'Út aftur', h: 'Helmingast á 40 til 50 dögum', x: 'Vefirnir skila lyfinu hægt. Nýrun losa um 40 til 50% þess. Leifar geta fundist löngu eftir að töku er hætt.', b: 'GG 1405', r: ['hcqkin'], vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Bólan', g: 'vefur', sena: 'Bolan', horn: { fra: [1.4, 1.4, 15], a: [0.45, 0, 0] }, h: 'Lyfið felur DNA fyrir viðtakanum', x: 'Það safnast í bóluna og sest á DNA. Þá þekkir TLR9 það síður og fruman sendir minna interferón.', r: ['hcqtlr', 'hcqverk'], an: ['Fruman bregst við eigin DNA', 'Í rauðum úlfum gleypa ónæmisfrumur DNA úr dauðum frumum. TLR9 á að finna veirur en kviknar þá á röngu efni. Fruman sendir interferón sem kyndir undir bólgunni.', 'Ja 122, 648, 664'], lykill: [['#5aa8ff', 'DNA'], ['#b08ad0', 'TLR9'], [IFN, 'Interferón'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: [['TLR9 er raunveruleg bygging úr hesti.', ['tlr9bygg']], ['Rannsóknum ber ekki saman um hvort lyfið geri bóluna líka minna súra.', ['hcqtlr', 'hcqverk']]] },
    { t: 'Augað', g: 'vefur', sena: 'Sjonhimna', horn: { fra: [1.4, 3.2, 14], a: [0.45, 0, 0] }, rofi: ['Heilbrigt', 'Skemmt'], h: 'Hringur af ljósnemum deyr', x: 'Eftir mörg ár getur lyfið skaðað ljósnemana. Skemmdin byrjar oftast í hring utan við miðjuna og gengur ekki til baka.', r: ['hcqauga', 'hcqskod'], an: ['Miðja sjónhimnunnar', 'Í gulblettinum er sjónin skörpust. Undir ljósnemunum er þekja full af melaníni, dökku litarefni.', 'Gu 609, 611'], lykill: [['#d8a860', 'Keilur'], ['#c86a58', 'Stafir'], ['#5c3a24', 'Litarþekja'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: [['Lyfið binst melaníni. Það er talin líkleg ástæða þess að augað er viðkvæmt.', ['hcqmel', 'rangdale']]] },
    { t: 'Mánuðirnir', g: 'timi', horn: { fra: [1.4, 3.4, 18.5], a: [0, 2.6, 0] }, h: 'Verkunin kemur hægt', hluti: 'Uppsofnun', timi: { eining: 'vika', max: 36, bil: [
      { fra: 0, x: 'Fyrstu vikurnar fer lyfið mest í að fylla vefina. Lítið finnst á liðunum.', r: ['hcqpop'], lysa: [{ id: 'lifur', texti: 'Vefir fyllast', hlid: -90 }] },
      { fra: 5, x: 'Áhrif á liði koma ekki fram fyrr en eftir mánuð eða meira. Um helmingur þeirra sem taka lyfið svarar því.', r: ['rangdale'], lysa: [{ id: 'hjarta', texti: 'Bólgan byrjar að minnka', hlid: 90 }] },
      { fra: 24, x: 'Nú bætist jafnmikið við og fer út. Magnið er orðið stöðugt.', r: ['hcqkin'], lysa: [{ id: 'lifur', texti: 'Jafnvægi', hlid: -90 }] },
      { fra: 35, x: 'Eftir 36 vikur höfðu verkir og bólga minnkað meira en á lyfleysu hjá fólki með nýlega liðagigt.', r: ['hcqhera'], lysa: [{ id: 'hjarta', texti: 'Minni bólga', hlid: 90 }] },
    ] }, smatt: 'Kúrfan er reiknuð með 45 daga helmingunartíma.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'ulfar', n: 'Rauðir úlfar', p: [0.15, 3.75, 0.7], hl: 80, lif: ['hjarta', 'nyru'], m: 'Færri köst', an: { h: 'Köstin koma og fara', x: 'Í rauðum úlfum ræðst ónæmiskerfið á marga vefi í einu. Húð, liðir og nýru verða oft fyrir því.', b: 'Ja 664, 665' }, med: { h: 'Köstum fjölgar ef lyfinu er hætt', x: 'Eftir 24 vikur höfðu 9 af 25 á lyfinu fengið kast en 16 af 22 sem skiptu yfir í lyfleysu.', r: ['hcqhaett', 'hcqslicc'] } },
    { id: 'hendur', n: 'Liðir', p: [2.3, -0.75, 0.3], hl: 80, sv: 'blettur', d: 9, m: 'Minni bólga', an: { h: 'Liðagigt', x: 'Ónæmisfrumur safnast í liðhimnuna og liðurinn bólgnar.', b: 'RD 351' }, med: { h: 'Oft notað með öðrum lyfjum', x: 'Þegar metótrexat, súlfasalasín og þetta lyf voru gefin saman náðu 77 af 100 góðum árangri. Með metótrexati einu voru það 33 af 100.', r: ['hcqthren'] } },
    { id: 'lif', n: 'Lífslíkur', p: [-0.3, 5.3, 0.6], hl: -80, m: 'Færri létust', an: { h: 'Alvarlegur sjúkdómur', x: 'Rauðir úlfar geta skaðað nýru, hjarta og heila.', b: 'Ja 665' }, med: { h: 'Tengt lægri dánartíðni', x: 'Í hópi 608 manns með rauða úlfa létust færri sem tóku lyfið. Þetta var ekki slembirannsókn.', r: ['hcqlif'] } },
  ],
  auka: [
    { id: 'magi', n: 'Ógleði og magaóþægindi', p: MAGI, tala: 'Tíðni óviss', hopur: 'Í rannsókn á 120 manns með liðagigt sást enginn mikilvægur munur á lyfinu og lyfleysu.', rh: ['hcqhera'], h: 'Oftast væg', x: 'Ógleði og uppköst eru þekkt af klórókíni, náskyldu lyfi, einkum af stórum skömmtum.', b: 'RD 702; GG 1405' },
    { id: 'litur', n: 'Dökkir blettir á húð', p: [-1.45, 2.1, 0.5], tala: '21 af 41', hopur: 'Fólk sem hafði tekið lyfið lengur en 6 mánuði. Lítil rannsókn án samanburðar.', rh: ['hcqhud'], h: 'Lyfið dregst að litarefni', x: 'Blettirnir geta líka sest í slímhúð og neglur.', r: ['hcqhud', 'hcqmel'] },
    { id: 'auga', n: 'Skemmd í sjónhimnu', p: [0.27, 6.78, 0.85], alv: true, tala: 'Undir 2 af 100 á 10 árum', hopur: 'Fólk á ráðlögðum skömmtum. Eftir 20 ár er talan nærri 20 af 100.', rh: ['hcqauga', 'hcqskod'], h: 'Þess vegna er fylgst með augunum', x: 'Augnskoðun getur fundið skemmdina áður en sjónin versnar. Hættan er meiri ef nýrun starfa illa.', b: 'RD 353', r: ['hcqskod'] },
    { id: 'hjarta', n: 'Hjartavöðvi og leiðslukerfi', p: [0.15, 3.75, 0.7], alv: true, tala: '127 tilfelli skráð', hopur: 'Af báðum lyfjunum, klórókíni og hýdroxýklórókíni, í 86 greinum til ársins 2017.', rh: ['hcqhjarta'], h: 'Mjög sjaldgæft', x: 'Flestir höfðu tekið lyfin í mörg ár. Hjartað náði sér hjá tæplega helmingi þeirra sem hættu.', r: ['hcqhjarta'] },
    { id: 'azi', n: 'Með azítrómýsíni', kort: 'hjarta', alv: true, tala: 'Tvöföld hætta', hopur: 'Dauðsföll vegna hjarta og æða á 30 dögum, borið saman við lyfið með amoxicillíni.', rh: ['hcqoryggi'], h: 'Tvö lyf sem reyna á hjartað', x: 'Hættan var ekki aukin fyrstu 30 dagana þegar hýdroxýklórókín var tekið eitt og sér. Við langa notkun er það óvissara.', r: ['hcqoryggi'] },
    { id: 'medganga', n: 'Meðganga', p: [0, 0.35, 0.7], tala: '55 á móti 35 af 1000', hopur: 'Börn með fæðingargalla. Fyrri talan er eftir töku lyfsins snemma á meðgöngu.', rh: ['hcqfost'], h: 'Lítill munur', x: 'Hluti munarins skýrist af sjúkdómi móðurinnar. Eftir leiðréttingu var hættan um 26% meiri. Köst í rauðum úlfum geta líka skaðað meðgöngu.', r: ['hcqfost'] },
  ],
  spurn: [
    { q: 'Af hverju safnast lyfið í bólur inni í frumum?', o: ['Það hleðst í súru umhverfi og festist þar', 'Það er stórt prótein', 'Bólurnar búa það til', 'Það er dregið inn af sykri'], x: 'Lyfið er veikur basi. Hlaðin sameind kemst illa út um himnu.', b: 'RD 119', r: ['hcqverk'] },
    { q: 'Hvað nemur viðtakinn TLR9?', o: ['DNA', 'Histamín', 'Glúkósa', 'Kortisól'], x: 'Hann á að finna DNA úr veirum og bakteríum.', b: 'Ja 122' },
    { q: 'Hvaða líffæri er skoðað reglulega við langa notkun?', o: ['Augun', 'Eyrun', 'Lungun', 'Magi'], x: 'Lyfið getur skaðað ljósnema í sjónhimnu eftir mörg ár.', b: 'RD 353', r: ['hcqskod'] },
    { q: 'Hvenær fer að gæta áhrifa á liðagigt?', o: ['Eftir mánuð eða meira', 'Eftir hálftíma', 'Strax næsta dag', 'Aldrei'], x: 'Lyfið safnast hægt upp í vefjum.', b: 'RD 353', r: ['hcqpop'] },
  ],
}
