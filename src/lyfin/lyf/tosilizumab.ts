import { KVID } from '../aukaverkanir'
import { hjarta } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const LYF = '#58c8d8', IL6 = '#e05a7a', CRP = '#ffb04a'

export const tosilizumab: Lyfjagogn = {
  id: 'tosilizumab', n: 'Tósílízúmab', efni: 'Tósílízúmab', serheiti: ['RoActemra', 'Actemra'], flokkur: 'gigt', lina: 'Liðagigt, barnagigt og risafrumuæðabólga', litur: LYF,
  ferd: [
    { id: 'hud', n: 'Húð', h: 'Sprautað undir húðina', x: 'Lyfið er mótefni, stórt prótein sem maginn myndi melta. Það er líka gefið beint í æð, þá á fjögurra vikna fresti.', b: 'RD 73, 74, 355', r: ['tczsubq'], vegur: 'kvidur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(' Mest er af lyfinu í blóði 2 til 3 dögum eftir sprautu. Um 80% skammtsins skila sér.', ['tczkin', 'tczsubq']),
    { id: 'vidtaki', n: 'Frumurnar', h: 'Finnur IL-6-viðtakann', x: 'Viðtakinn er á lifrarfrumum og mörgum ónæmisfrumum. Hluti þeirra flýtur laus í blóðinu og lyfið sest líka á þá.', r: ['tczbygg', 'tczser'], vegur: 'frumur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    { id: 'nidur', n: 'Niðurbrot', h: 'Því minna sem er eftir, því hraðar hverfur það', x: 'Frumur gleypa mótefnið með viðtakanum sem það situr á. Þegar allir viðtakar eru uppteknir endist lyfið lengur.', b: 'RD 74', r: ['tczpk'], vegur: 'frumur', merki: 'Blóðrás', fra: 'virkt', til: 'ovirkt', lif: ['hjarta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'vefur', sena: 'Bodid', horn: { fra: [1.4, 1.2, 14.5], a: [0.45, 0, 0] }, h: 'Mótefnið tekur sætið', x: 'Það sest á viðtakann þar sem IL-6 á að vera. Boðefnið svífur hjá og ekkert boð fer inn í frumuna.', b: 'Ja 712', r: ['tczbygg'], an: ['IL-6 tengir viðtakana saman', 'Tvö IL-6 binda saman sex prótein. Við það mætast JAK-kínasar undir himnunni og STAT fer með boðið að genunum.', 'Ja 109, 110', ['tczgp']], lykill: [[IL6, 'IL-6'], ['#6fa85a', 'IL-6-viðtaki'], ['#8f9fc0', 'gp130'], ['#4fa8a4', 'STAT'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: [['Raunverulegar byggingar. Sýndir eru armar mótefnisins, sem hefur tvo. JAK er úr mús og STAT1 er sýnt þótt IL-6 noti mest STAT3.', ['tczgp', 'tczbygg', 'tofjak', 'tofstat']]] },
    { t: 'Lifrin', g: 'vefur', sena: 'Lifur', horn: { fra: [1.2, 0.8, 12.5], a: [0.4, 0, 0] }, h: 'Bólguprófið hættir að virka', x: 'Án boða frá IL-6 framleiðir lifrin nánast ekkert CRP. Prófið getur þá verið eðlilegt þótt fólk sé með alvarlega sýkingu.', r: ['tczser', 'tczcrp'], an: ['Lifrin svarar með CRP', 'IL-6 fer með blóðinu til lifrar. Hún býr þá til CRP, prótein sem sest á bakteríur og merkir þær. Læknar mæla CRP til að finna bólgu.', 'Ja 120, 121', ['tczpent']], lykill: [[IL6, 'IL-6'], [CRP, 'CRP'], ['#7fae4a', 'Baktería']], smatt: [['CRP er raunveruleg bygging úr fimm eins hlutum, stækkuð margfalt.', ['tczpent']]] },
    { t: 'Hnúinn', g: 'vefur', sena: 'Hnui', horn: { fra: [1.4, 1.2, 12.5], a: [0.45, 0, 0] }, h: 'Skemmdir verða minni', x: 'Eftir eitt ár höfðu liðskemmdir á röntgenmyndum aukist um 0,3 stig en 1,1 á metótrexati einu.', r: ['tczlithe'], an: ['IL-6 er eitt af bólguboðunum', 'Frumur í liðhimnunni senda það út. Það ræsir ónæmisfrumur og heldur bólgunni gangandi.', 'RD 351; Ja 111'], lykill: [['#8f7ae8', 'T-frumur'], ['#e8a04a', 'Stórfrumur'], ['#5fb8d8', 'B-frumur'], ['#c65aa8', 'Beinætur']] },
    { t: 'Vikurnar', g: 'timi', horn: { fra: [1.4, 3.4, 18.5], a: [0, 2.6, 0] }, h: 'CRP fellur strax en lyfið safnast upp', hluti: 'Vikur', timi: { eining: 'vika', max: 16, bil: [
      { fra: 0, x: 'Fyrsta sprautan. CRP var komið niður í eðlilegt gildi eftir einn skammt hjá þeim sem fengu lyfið vikulega.', r: ['tczkin'], lysa: [{ id: 'lifur', texti: 'Minna CRP', hlid: -90 }] },
      { fra: 2, x: 'Hver sprauta bætist ofan á þá fyrri. Lægsta magnið milli sprauta fimmfaldast.', r: ['tczsubq'], lysa: [{ id: 'hjarta', texti: 'Lyfið safnast upp', hlid: 90 }] },
      { fra: 12, x: 'Magnið er orðið stöðugt. Eftir 24 vikur höfðu 59 af 100 svarað meðferð í æð en 26 af 100 á lyfleysu.', r: ['tczsubq', 'tczopt'], lysa: [{ id: 'hjarta', texti: 'Jafnvægi', hlid: 90 }] },
    ] }, smatt: 'Kúrfurnar eru einfaldaðar og miðast við vikulegar sprautur.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'hendur', n: 'Liðir', p: [2.3, -0.75, 0.3], hl: 80, sv: 'blettur', d: 9, m: 'Minni bólga', an: { h: 'Liðagigt', x: 'Á lyfleysu og metótrexati höfðu 26 af 100 svarað eftir 24 vikur.', b: 'RD 351', r: ['tczopt'] }, med: { h: 'Fleiri svara', x: 'Með lyfinu voru það 59 af 100. Virkni gigtarinnar minnkaði líka meira en með adalímúmabi þegar lyfin voru notuð ein og sér.', r: ['tczopt', 'tczada'] } },
    { id: 'gagnauga', n: 'Gagnaugaslagæð', p: [0.55, 7.05, 0.55], hl: 90, sv: 'blettur', d: 7, m: 'Færri köst', an: { h: 'Risafrumuæðabólga', x: 'Bólga í stórum slagæðum, oft við gagnaugað. Eftir ár voru 14 af 100 í hléi án stera á lyfleysu.', r: ['tczgca'] }, med: { h: 'Fleiri losna við sterana', x: 'Með vikulegum sprautum voru 56 af 100 í hléi án stera eftir ár.', r: ['tczgca'] } },
    { id: 'bodefni', n: 'Boðefnafár', p: [0.25, 3.8, 0.6], hl: 90, sv: 'blettur', d: 11, m: 'Fárið stöðvast', an: { h: 'Ónæmiskerfið á yfirsnúningi', x: 'Eftir CAR-T-meðferð við krabbameini geta T-frumur losað svo mikið af boðefnum að líffæri bila.', r: ['tczcar'] }, med: { h: 'Notað í neyð', x: 'Flestir svöruðu einum eða tveimur skömmtum í æð.', r: ['tczcar'] } },
    { id: 'blod', n: 'Blóðleysi', p: [-0.95, 0.6, 0.1], hl: -80, sv: 'blettur', d: 8, m: 'Járnið losnar', an: { h: 'Bólga lokar járnið inni', x: 'IL-6 lætur lifrina framleiða hepsidín. Það hindrar upptöku járns og losun þess úr geymslum.', b: 'GG 1079', r: ['tczhep'] }, med: { h: 'Hepsidín lækkar', x: 'Í litlum hópi með Castleman-sjúkdóm lækkaði hepsidín hratt og járnbúskapurinn lagaðist á mánuðum.', r: ['tczhep'] } },
  ],
  auka: [
    { id: 'kvef', n: 'Kvef og aðrar sýkingar', p: [0, 5.3, 0.6], tala: '113 á móti 106', hopur: 'Sýkingar á hver 100 ár í meðferð, á fullum skammti og án lyfsins.', rh: ['tczsafe'], h: 'Oftast í efri öndunarvegi', x: 'Munurinn er lítill þegar allar sýkingar eru taldar saman.', r: ['tczsafe'] },
    { id: 'lifrargildi', n: 'Hækkuð lifrargildi', p: [-0.55, 2.7, 0.8], tala: '12 af 100', hopur: 'ALT meira en þrefalt yfir mörkum, á 4 árum að meðaltali. Margir tóku líka metótrexat.', rh: ['tczalt'], h: 'Gengur oftast til baka', x: 'Hjá 80 af 100 urðu gildin eðlileg aftur. Alvarlegur lifrarskaði var mjög sjaldgæfur.', r: ['tczalt'] },
    { id: 'fita', n: 'Hærra kólesteról', kort: 'hjarta', tala: 'Um 11% hærra LDL', hopur: 'Eftir 4 vikur, borið saman við etanersept hjá 3080 manns.', rh: ['tczent'], h: 'Þegar bólgan hverfur hækkar fitan', x: 'Hækkunin sást strax. Rannsóknin fann ekki greinilega fleiri hjartaáföll en gat ekki útilokað litla aukningu.', r: ['tczent'] },
    { id: 'hvit', n: 'Fækkun hvítra blóðkorna', p: [-0.95, 0.6, 0.1], tala: '5 af 100', hopur: 'Daufkyrningar undir 1,0 × 10⁹ í lítra. Alls 3992 manns á lyfinu.', rh: ['tczsafe'], h: 'Sést á blóðprufu', x: 'Fækkunin kemur á fyrstu tveimur vikum og stendur svo í stað. Blóðkornin eru mæld reglulega.', r: ['tczsafe'] },
    { id: 'syking', n: 'Alvarleg sýking', p: [-0.75, 3.9, 0.5], alv: true, tala: '4,9 á móti 3,5', hopur: 'Tilfelli á hver 100 ár í meðferð, á fullum skammti og án lyfsins.', rh: ['tczsafe'], h: 'Lungnabólga var algengust', x: 'Hættan er meiri hjá eldra fólki og fólki með lungnasjúkdóm eða sykursýki.', r: ['tczsafe'] },
    { id: 'dulin', n: 'Dulin sýking', kort: 'syking', alv: true, tala: 'Tíðni óþekkt', hopur: 'Byggt á sjúkratilfellum.', rh: ['tczcrp'], h: 'CRP getur verið eðlilegt', x: 'Einn maður var með bakteríusýkingu í hné og í blóði en CRP hækkaði aldrei. Heilbrigðisfólk þarf að vita af lyfinu.', r: ['tczcrp', 'tczser'] },
    { id: 'gat', n: 'Gat á þörmum', p: KVID, alv: true, tala: '16 á móti 8', hopur: 'Af 10.000 á ári, borið saman við TNF-hemla.', rh: ['tofgat'], h: 'Hættan er meiri með sarpabólgu', x: 'Flest götin urðu á ristli hjá fólki með sarpabólgu. Skyndilegur og mikill kviðverkur er hættumerki.', r: ['tczsafe', 'tofgat'] },
    { id: 'ofnaemi', n: 'Ofnæmislost', p: [-1.45, 2.1, 0.5], alv: true, tala: '8 af 4009', hopur: 'Fólk sem fékk lyfið í æð. Sjö af átta tilfellum urðu í fyrstu fjórum gjöfunum.', rh: ['tczsafe'], h: 'Oftast í byrjun', x: 'Ofsakláði, uppköst og blóðþrýstingsfall. Lyfinu er þá hætt strax.', r: ['tczsafe'] },
    { id: 'medganga', n: 'Meðganga', p: [0, 0.35, 0.7], alv: true, tala: '31 af 100', hopur: 'Fæddust fyrir tímann, af þungunum sem fylgst var með. Fæðingargallar voru 4,5%.', rh: ['tczmed'], h: 'Fleiri fyrirburar', x: 'Gigtin sjálf og önnur lyf geta átt þátt í því. Skýr aukning á fæðingargöllum sást ekki en gögnin eru takmörkuð.', r: ['tczmed'] },
  ],
  spurn: [
    { q: 'Hvar sest tósílízúmab?', o: ['Á IL-6-viðtakann', 'Á IL-6 sjálft', 'Á TNF', 'Á JAK-kínasa'], x: 'Það tekur sætið sem IL-6 þarf á viðtakanum.', b: 'Ja 712', r: ['tczbygg'] },
    { q: 'Hvað hækkar í blóði eftir að meðferð hefst?', o: ['IL-6', 'CRP', 'Hepsidín', 'TNF'], x: 'Frumur nota IL-6 ekki upp þegar viðtakarnir eru lokaðir. Það safnast því fyrir.', r: ['tczser'] },
    { q: 'Af hverju er CRP óáreiðanlegt á lyfinu?', o: ['Lifrin þarf boð frá IL-6 til að búa það til', 'Lyfið eyðir CRP í blóðinu', 'Nýrun losa CRP hraðar', 'Mælingin ruglast á lyfinu og CRP'], x: 'Sýking getur því verið alvarleg þótt CRP mælist lágt.', b: 'Ja 120, 121', r: ['tczcrp'] },
    { q: 'Hvernig tengist IL-6 blóðleysi?', o: ['Það eykur hepsidín sem lokar járn inni', 'Það brýtur rauð blóðkorn', 'Það stöðvar B12-upptöku', 'Það veldur blæðingum'], x: 'Hepsidín kemur frá lifrinni og heldur járni frá mergnum.', b: 'GG 1079', r: ['tczhep'] },
  ],
}
