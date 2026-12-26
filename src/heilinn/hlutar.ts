/** Stuttar lýsingar á hlutum heilans. Þær birtast í Líffærinu þegar smellt er á hluta og leikurinn Hvar gerist það? notar nöfnin. */
import type { Syn } from '../heili/Senur'

export interface Hluti1 { n: string; t: string; b?: string; r?: string[] }
export const HLUTAR: Record<string, Hluti1> = {
  ennisblad: { n: 'Ennisblað', t: 'Fremst er framhluti ennisbarkar sem heldur utan um vinnsluminni, áætlanagerð, dómgreind og afleiðingar gjörða. Broca-svæðið er hér líka.', b: 'Gu 700, 703; Me 78' },
  hreyfiborkur: { n: 'Hreyfibörkur', t: 'Fellingin framan við miðskoruna. Sendir hreyfiboð niður mænubrautir til viljastýrðra vöðva á gagnstæðri hlið líkamans.', b: 'Gu 669; Me 77, 78' },
  skynborkur: { n: 'Líkamsskynbörkur', t: 'Fellingin aftan við miðskoruna í hvirfilblaði. Tekur við snertingu, sársauka, hita og stöðuskyni um stúkuna og staðsetur áreitið.', b: 'Gu 698; Me 77' },
  hvirfilblad: { n: 'Hvirfilblað', t: 'Túlkar líkamsskyn og rýmisskipan líkamans, svo þú þekkir lögun og áferð hlutar með þreifingu einni saman.', b: 'Gu 698, 699; Me 77' },
  gagnaugablad: { n: 'Gagnaugablað', t: 'Hýsir heyrnarbörkinn og úrvinnslu hljóða, og lyktarsvæðið liggur falið í innri fellingum blaðsins.', b: 'Gu 698, 701; Me 77' },
  hnakkablad: { n: 'Hnakkablað', t: 'Tekur við sjónboðum um stúkuna. Sjóntengslasvæðin greina liti, form og hreyfingu og bera saman við minni.', b: 'Gu 698; Me 77' },
  gyrdill: { n: 'Gyrðilfelling', t: 'Hluti randbarkarins sem tengir framennisbörkum við djúp randkerfissvæði og tekur þátt í tilfinningum, hegðun og sársaukaupplifun.', b: 'Gu 700, 720; Me 75', r: ['rolls'] },
  dreki: { n: 'Dreki', t: 'Lykilstöð í randkerfinu fyrir flutning skammtímaminnis í langtímaminni. Án hans festast nýjar minningar ekki.', b: 'Gu 719; Me 75', r: ['mcdonald'] },
  mandla: { n: 'Mandla', t: 'Kjarnaklasi í randkerfinu sem tengir skynáreiti við tilfinningar, einkum ótta, árvekni og viðbrögð við hættu.', b: 'Gu 719, 720; Me 75, 76', r: ['mcdonald'] },
  hvelatengsl: { n: 'Hvelatengsl', t: 'Þétt knippi hvíts efnis sem tengir samsvarandi svæði beggja heilahvela svo þau geti deilt upplýsingum og samstillt verk sín.', b: 'Gu 704; Me 77' },
  djupkjarnar: { n: 'Djúpkjarnar', t: 'Gráir kjarnar djúpt í hvelunum sem vinna með hreyfiberki og stúku að því að skipuleggja, hefja og fínstilla flókin hreyfimynstur.', b: 'Gu 689, 690; Me 75' },
  stuka: { n: 'Stúka', t: 'Helsta tengistöðin á leið nær allra skynboða (nema hluta lyktar) upp í heilabörkinn; síar áreiti og heldur berkinum vakandi.', b: 'Gu 698; Me 74' },
  undirstuka: { n: 'Undirstúka', t: 'Stjórnstöð samvægis: stýrir dultaugakerfinu og heiladingli, og stillir líkamshita, vatnsjafnvægi, þorsta, hungur og dægursveiflur.', b: 'Gu 715, 716; Me 74' },
  heiladingull: { n: 'Heiladingull', t: 'Innkirtill undir undirstúkunni. Framhlutinn seytir stýrihormónum að boði hennar en afturhlutinn losar ADH og oxýtósín frá taugaendum hennar.', b: 'Gu 716, 717; Me 74' },
  heilakongull: { n: 'Heilaköngull', t: 'Lítill innkirtill sem fær ljósboð um undirstúku og seytir melatóníni í myrkri.', b: 'Gu 986' },
  midheili: { n: 'Miðheili', t: 'Efsti hluti heilastofnsins. Efri og neðri hólar stýra sjón- og heyrnarviðbrögðum, og hér eru einnig sortukjarninn og VTA, sem losa dópamín.', b: 'Me 73, 74' },
  bru: { n: 'Brú', t: 'Tengir litla heila og hærri svæði, stillir lengd innöndunar með mænukylfunni og hýsir noradrenalín- og serótónínkjarna.', b: 'Gu 506; Me 72, 73' },
  maenukylfa: { n: 'Mænukylfa', t: 'Neðsti hluti heilastofnsins með lífsnauðsynlegum stjórnstöðvum fyrir hjartslátt, æðavídd, öndun, uppköst og hósta. Hér víxlast flestar hreyfibrautir.', b: 'Gu 669, 673; Me 72' },
  litliheili: { n: 'Litli heili', t: 'Ber ætlaðar hreyfingar saman við raunverulega stöðu líkamans, samhæfir jafnvægi og tímasetningu. Áfengi hamlar honum svo göngulag verður reikað.', b: 'Gu 681, 689; Me 73' },
}
export const NOFN_HLUTA: Record<string, string> = Object.fromEntries(Object.entries(HLUTAR).map(([k, v]) => [k, v.n]))
/** Hvar hver hluti er skoðaður nánar í kaflanum Heilinn. */
export const DYPRA: Record<string, [string, string]> = {
  ennisblad: ['liffaerid', 'Líffærið'], hreyfiborkur: ['hreyfing', 'Hreyfingin'], skynborkur: ['skynjun', 'Skynjunin'], hvirfilblad: ['skynjun', 'Skynjunin'],
  gagnaugablad: ['mal', 'Málið'], hnakkablad: ['liffaerid', 'Líffærið'], gyrdill: ['tilfinningar', 'Tilfinningar'], dreki: ['minni', 'Minnið'],
  mandla: ['tilfinningar', 'Tilfinningar'], hvelatengsl: ['liffaerid', 'Líffærið'], djupkjarnar: ['hreyfing', 'Hreyfingin'], stuka: ['skynjun', 'Skynjunin'],
  undirstuka: ['tilfinningar', 'Tilfinningar'], heilakongull: ['svefn', 'Svefninn'], midheili: ['tilfinningar', 'Tilfinningar'], bru: ['svefn', 'Svefninn'],
  maenukylfa: ['blodflaedi', 'Blóðflæðið'], litliheili: ['hreyfing', 'Hreyfingin'],
}
export const LEIKUR: { q: string; s: string[]; syn: Syn; x: string; b: string; r?: string[] }[] = [
  { q: 'Fluga sest á höndina og þú veist nákvæmlega hvar hún er.', s: ['skynborkur'], syn: 'utan', x: 'Líkamsskynbörkurinn staðsetur snertinguna á líkamskorti sínu.', b: 'Me 77; Gu 698' },
  { q: 'Þú ákveður að hreyfa stórutána.', s: ['hreyfiborkur'], syn: 'utan', x: 'Hreyfibörkurinn sendir boð niður pýramídabrautina til vöðva á gagnstæðri hlið.', b: 'Gu 669; Me 78' },
  { q: 'Þú sérð rautt ljós.', s: ['hnakkablad'], syn: 'utan', x: 'Frumsjónbörkurinn er aftast í hnakkablaðinu.', b: 'Me 77; Gu 698' },
  { q: 'Þú heyrir uppáhaldslagið þitt.', s: ['gagnaugablad'], syn: 'utan', x: 'Heyrnarbörkurinn er í gagnaugablaðinu.', b: 'Me 77; Gu 698' },
  { q: 'Þú hugsar um afleiðingarnar og hættir við.', s: ['ennisblad'], syn: 'utan', x: 'Framhluti ennisbarkar metur afleiðingar, skipuleggur fram í tímann og hemur skyndihvatir.', b: 'Gu 703; Me 78' },
  { q: 'Þú stendur á einum fæti án þess að detta.', s: ['litliheili'], syn: 'utan', x: 'Litli heili samhæfir jafnvægi og fínstillir vöðvasamdrátt í rauntíma.', b: 'Gu 681; Me 73' },
  { q: 'Blóðþrýstingurinn fellur og hjartað þarf að slá hraðar.', s: ['maenukylfa'], syn: 'midja', x: 'Hjarta- og æðastjórnstöðin situr í mænukylfunni.', b: 'Gu 673; Me 72' },
  { q: 'Þér er of heitt og þig þyrstir.', s: ['undirstuka'], syn: 'midja', x: 'Undirstúkan skynjar blóðhita og styrk líkamsvökva og kveikir á svita og þorsta.', b: 'Gu 715, 716; Me 74' },
  { q: 'Skynboð frá líkamanum eru send áfram til barkarins.', s: ['stuka'], syn: 'midja', x: 'Nær öll skynboð fara um stúkuna áður en þau ná heilaberkinum.', b: 'Gu 698; Me 74' },
  { q: 'Hægra hvelið fær að vita hvað það vinstra gerði.', s: ['hvelatengsl'], syn: 'midja', x: 'Milljónir síma í hvelatengslunum flytja upplýsingar í báðar áttir milli hvela.', b: 'Gu 704; Me 77' },
  { q: 'Þú lítur ósjálfrátt í átt að leiftri.', s: ['midheili'], syn: 'midja', x: 'Efri hólar miðheilans stýra sjónviðbrögðum og ósjálfráðum augn- og höfuðhreyfingum.', b: 'Me 73, 74' },
  { q: 'Öndunarstöðin í mænukylfunni fær aðstoð úr næstu hæð fyrir ofan.', s: ['bru'], syn: 'midja', x: 'Öndunarstöð í efri brú stillir lengd innöndunar og öndunartíðni með mænukylfunni.', b: 'Gu 506' },
  { q: 'Það dimmir og melatónín losnar.', s: ['heilakongull'], syn: 'midja', x: 'Heilaköngullinn seytir melatóníni þegar ljósboð frá augum minnka.', b: 'Gu 986' },
  { q: 'Handleggirnir sveiflast af sjálfu sér þegar þú gengur.', s: ['djupkjarnar'], syn: 'sundur', x: 'Djúpkjarnarnir keyra lærð og ómeðvituð hreyfimynstur í bakgrunninum.', b: 'Gu 690; Me 75' },
  { q: 'Þú verður skyndilega hrædd eða hræddur.', s: ['mandla'], syn: 'sundur', x: 'Mandlan metur hættu í umhverfinu og kveikir á óttaviðbrögðum um undirstúku.', b: 'Gu 719; Me 75, 76', r: ['mcdonald'] },
]
