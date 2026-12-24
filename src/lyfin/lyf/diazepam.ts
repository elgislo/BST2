import { hjarta, munnur, SMA, THVAG } from '../gogn'
import type { NyttLyf } from '../skra'

export const diazepam: NyttLyf = {
  id: 'diazepam', n: 'Díazepam', efni: 'Díazepam', flokkur: 'heili', lina: 'Kvíði, flog og vöðvakrampar', litur: '#7fd6ff', form: { virkt: 'Díazepam', ovirkt: 'Niðurbrotsefni' },
  ferd: [
    munnur('Taflan er gleypt', 'Vélindað ýtir töflunni niður í maga með bylgjusamdrætti.'),
    { id: 'tharmar', n: 'Þarmar', h: 'Nær allt frásogast', x: 'Á fastandi maga kemst nær allt lyfið hratt inn í blóðið. Matur getur tafið það.', r: ['diafras'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Niðurbrotsefnið virkar líka', x: 'Ensím í lifur, meðal annars CYP3A, breyta lyfinu smám saman. Um helmingur verður að efninu desmetýldíazepam, sem er líka róandi.', b: '396', r: ['diacyp', 'diahelm', 'benzdep'], vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    hjarta(' Lyfið er fituleysanlegt og dreifist víða um vefi.', ['diahelm']),
    { id: 'heili', n: 'Heili', h: 'Gegnum blóð-heila-þröskuldinn', x: 'Fituleysanleg efni komast yfir þéttar háræðar heilans. Þar sest lyfið á viðtaka fyrir boðefnið GABA, líka í mænunni.', b: '234, 245', r: ['diabygg', 'diamaena'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili', 'maena'] },
    { id: 'nyru', n: 'Út aftur', h: 'Er marga daga að fara', x: 'Í hópi fólks sem var að meðaltali 62 ára helmingaðist magnið í blóði á þremur til fjórum dögum. Niðurbrotsefnið var álíka lengi. Við daglega notkun safnast lyfið því upp.', r: ['diahelm'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', h: '', x: '', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'GABA fær meiri áhrif', x: 'Díazepam sest á milli tveggja eininga í viðtakanum, á öðrum stað en GABA. Þá opnast göngin oftar þegar GABA kemur og meira klóríð streymir inn. Án GABA gerir lyfið lítið.', b: '234', r: ['diabygg'], an: ['GABA opnar klóríðgöng', 'GABA er helsta boðefnið sem róar taugafrumur. Þegar það sest á viðtakann opnast göng í miðjunni og klóríð streymir inn.', '234', ['diabygg']], lykill: [['#6fe08a', 'Klóríð'], ['#ff8ad0', 'GABA'], ['#ffd24a', 'Díazepam']], smatt: 'Raunveruleg bygging GABA-A-viðtaka úr mönnum með díazepami, skorin í tvennt. Lyfið sest líka á staði í himnunni sem eru ekki sýndir hér.' },
    { t: 'Flogið', g: 'vefur', sena: 'flogid', ked: 'flogid', h: 'Frumurnar falla úr takti', x: 'Meira klóríð inn í hverja frumu gerir hana tregari til að senda boð. Þá hætta nágrannar að draga hver annan með sér. Í rannsókn á löngum flogum höfðu 43 af 100 hætt við komu á sjúkrahús eftir lyfið en 21 eftir lyfleysu.', b: '234, 258', r: ['diaflog', 'diabygg'], an: ['Fjöldi frumna skýtur í takt', 'Í flogi verður virkni taugafrumna of mikil eða of samstillt. Á heilariti sést hún sem háir, reglulegir toppar.', '258', ['flogdef']], lykill: [['#ffcf5a', 'Taugaboð'], ['#6fe08a', 'Klóríð']], smatt: 'Einfölduð mynd með fáum frumum. Línan er teiknuð eftir virkni frumnanna á skjánum en er ekki heilarit úr sjúklingi.' },
    { t: 'Vöðvinn', g: 'vefur', sena: 'vidbragd', ked: 'vidbragd', h: 'Mænan sendir færri boð í vöðvann', x: 'GABA-frumur í mænunni dempa skynboðin áður en þau ná til hreyfifrumunnar. Lyfið styrkir þá dempun og vöðvinn slaknar. Það verkar því á taugarnar en ekki á vöðvann sjálfan.', b: '234, 244', r: ['diamaena'], an: ['Skynboð sem spennir vöðvann', 'Skynjarar í vöðvanum senda boð inn í mænuna þegar hann teygist. Þar kveikja þau beint á hreyfifrumu og vöðvinn spennist. Við sumar skemmdir í heila og mænu verður þetta viðbragð of sterkt.', '244, 256'], lykill: [['#9fdcff', 'Skynboð'], ['#ffcf5a', 'Hreyfiboð'], ['#6fe08a', 'Dempun frá GABA']], smatt: 'Þverskurður af mænu og einn vöðvi. Stærðir og fjöldi fruma eru einfölduð.' },
    { t: 'Áhrifin', h: '', x: '', g: 'ahrif' },
  ],
  kedjur: {
    flogid: [['Ein fruma örvar margar aðrar.', 'Hópurinn fer að skjóta í takt.', 'Heilaritið sýnir háa toppa.', 'Líkaminn kippist til eða meðvitundin dvínar.'], ['Lyfið styrkir hvert GABA-boð.', 'Klóríð streymir inn í frumurnar.', 'Þær svara nágrönnum sínum sjaldnar.', 'Takturinn brotnar upp.']],
    vidbragd: [['Vöðvinn teygist og skynjarinn sendir boð.', 'Boðið fer inn í mænuna að aftan.', 'Hreyfifruman kviknar strax.', 'Vöðvinn spennist.'], ['Skynboðin koma eins og áður.', 'GABA dempar þau meira við hreyfifrumuna.', 'Færri boð fara út í vöðvann.', 'Vöðvinn slaknar.']],
  },
  mark: { skra: 'diazepam', teg: 'klorid', skali: 0.86, y: -1.15, himna: 1.35, litir: ['#9a8fd6', '#41377f', '#c4bce8'], n: ['GABA-A-viðtaki', [1.5, 1.7, 0.3], 60], inn: ['#6fe08a', 'Klóríð'], ut: ['#ff8ad0', 'GABA'], lyf: ['Díazepam', -45], uti: 'Utan frumu', inni: 'Inni í taugafrumu' },
  ahrif: [
    { id: 'kvidi', n: 'Kvíði', p: [0.1, 7.8, 0.4], hl: 90, lif: ['heili'], m: 'Kvíðinn dvínar', an: { h: 'Randkerfið mótar ótta', x: 'Randkerfið í heilanum tekur þátt í ótta, reiði og fleiri tilfinningum.', b: '253' }, med: { h: 'Fljót áhrif', x: 'Í átta vikna rannsókn á almennri kvíðaröskun batnaði fólki mest á díazepami fyrstu tvær vikurnar. Af þeim sem luku rannsókninni batnaði 66 af 100 talsvert en 47 á lyfleysu.', r: ['diakvidi'] } },
    { id: 'minni', n: 'Minni', p: [-0.27, 6.8, 0.45], hl: -90, lif: ['dreki'], m: 'Nýjar minningar festast illa', an: { h: 'Drekinn festir minningar', x: 'Drekinn er hluti af randkerfinu og tekur þátt í að breyta reynslu í varanlegar minningar.', b: '253' }, med: { h: 'Gleymska fram á við', x: 'Fólk sem heyrði sögur undir áhrifum lyfsins mundi mjög lítið úr þeim síðar. Skammtímaminnið hélst.', r: ['diaminni'] } },
    { id: 'vodvi', n: 'Vöðvar', p: [-1.5, 2.9, 0.3], hl: -90, sv: 'blettur', d: 9, m: 'Vöðvar slakna', an: { h: 'Vöðvar eru alltaf svolítið spenntir', x: 'Heili og mæna halda uppi vægri vöðvaspennu. Eftir skemmd í efri hreyfitaugum getur hún orðið of mikil.', b: '253, 256' }, med: { h: 'Minni boð frá mænunni', x: 'Lyfið jók hömlun í mænu hjá fólki með mænuskaða að hluta. Hjá fólki með alveg slitna mænu mældist það ekki.', r: ['diamaena'] } },
    { id: 'jafnvaegi', n: 'Jafnvægi', p: [0.05, 6.6, -0.1], hl: 90, lif: ['litliheili'], m: 'Óstöðugleiki', an: { h: 'Litli heilinn samhæfir hreyfingar', x: 'Hann ber saman það sem við ætlum að gera og það sem gerist, og leiðréttir. Hann sér líka um jafnvægið.', b: '259' }, med: { h: 'Byltum fjölgar', x: 'Meðal fólks yfir sextugu var notkun lyfja úr þessum flokki tengd fleiri byltum.', r: ['benzfall'] } },
  ],
  spurn: [
    { q: 'Hvernig verkar díazepam?', o: ['Það styrkir áhrif GABA á viðtakann', 'Það kemur í stað GABA og opnar göngin eitt og sér', 'Það stöðvar endurupptöku á serótóníni', 'Það lokar kalsíumgöngum í vöðvum'], x: 'Lyfið situr á öðrum stað en GABA og göngin opnast oftar þegar GABA kemur.', b: '234', r: ['diabygg'] },
    { q: 'Af hverju slakna vöðvar af díazepami?', o: ['Mænan sendir þeim færri boð', 'Lyfið leysir upp mýósín', 'Asetýlkólín eyðist í taugamótum', 'Mjólkursýran minnkar'], x: 'GABA dempar skynboð í mænunni og lyfið styrkir þá dempun.', b: '234', r: ['diamaena'] },
    { q: 'Hvað einkennir flog?', o: ['Of mikil eða of samstillt virkni taugafrumna', 'Of lítið blóð í heila', 'Bólga í heilahimnum', 'Engin virkni á heilariti'], x: 'Á heilariti sést samstillt virkni sem háir toppar.', b: '258', r: ['flogdef'] },
  ],
}
