import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#d89a80', 'Ytri hluti'], ['#c4766c', 'Innri hluti'], ['#9a5ac8', 'Krabbameinsfrumur'], ['#5ae0c8', 'PSA'], ['#ff9a3a', 'Karlhormón']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const hvekkkrabbi: Sjukdomur = {
  id: 'hvekkkrabbi', n: 'Krabbamein í blöðruhálskirtli', flokkur: 'krabbi', lina: 'Vex oftast hægt og án einkenna', litur: '#a878d8', leit: 'prostate cancer psa blöðruhálskirtilskrabbamein hvekkur gleason testósterón andrógen karlar',
  hvar: {
    h: 'Í kirtlinum undir þvagblöðrunni', x: 'Algengasta krabbamein karla í Bandaríkjunum en veldur um 6% dauðsfalla úr krabbameini þar. Flestir sem greinast eru 65–75 ára. Smelltu á stað.', b: 'Ro 665, 668', r: ['hvekktol25', 'krabbtol25'],
    stadir: [
      { id: 'kirtill', n: 'Blöðruhálskirtill', p: [0.05, -0.75, 0.4], hl: 90, sv: 'blettur', d: 8, m: 'Upptökin', an: { h: 'Kirtill sem býr til sáðvökva', x: 'Hann umlykur þvagrásina. PSA er ensím úr honum sem gerir sæðið þynnra.', b: '542; Ro 667' }, med: { h: 'Oftast í ytri hlutanum', x: 'Um 70–80% meina byrja þar, fjarri þvagrásinni.', b: 'Ro 667; Gr 474' } },
      { id: 'hryggur', n: 'Hryggur', p: [0.02, 1.3, -0.3], hl: -90, sv: 'blettur', d: 9, m: 'Meinvörp', med: { h: 'Frumur setjast oft að í beini', x: 'Þar örva þær beinmyndun svo beinið verður þéttara á blettum.', b: 'Ro 667' } },
    ],
  },
  bilun: {
    sena: 'Hvekkmein', horn: HORN, lykill: LYKILL,
    heil: { h: 'Kirtillinn í þversniði', x: 'Þvagrásin liggur í gegnum miðjuna og endaþarmurinn er rétt fyrir aftan. Lítið PSA lekur út í blóðið.', b: '542; Ro 667' },
    sjuk: { h: 'Meinið vex út við jaðarinn', x: 'Þvagrásin er enn opin og því finnst oft ekkert. Meira PSA kemst nú út í blóðið.', b: 'Ro 667' },
  },
  framvinda: {
    sena: 'Hvekkmein', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Kirtilgangar í röðum', x: 'Karlhormón halda frumunum við.', b: 'Ro 666' },
      { n: 'Lítið mein', h: 'Margir vita aldrei af því', x: 'Miklu fleiri karlar deyja með þetta mein en úr því. Oft er nóg að fylgjast með.', b: 'Ro 666, 667; 558' },
      { n: 'Innan kirtils', h: 'Litlir og þéttir gangar', x: 'Í sýni sést hve líkt meinið er venjulegum vef. Gleason-stigun byggir á því og segir til um hve ágengt það er.', b: 'Ro 666, 667' },
      { n: 'Út fyrir hýðið', h: 'Vex inn í vefinn í kring', x: 'Meinið getur farið í sáðblöðrur og blöðruvegg. Þá geta þvaglátin breyst.', b: 'Ro 667' },
      { n: 'Meinvörp', h: 'Í bein', x: 'Frumurnar setjast oftast að í hrygg og öðrum beinum nálægt miðju líkamans.', b: 'Ro 667, 668' },
    ],
    smatt: 'Góðkynja stækkun byrjar innst við þvagrásina og er annar sjúkdómur.',
  },
  einkenni: [
    { id: 'engin', n: 'Oftast engin', p: [0.05, -0.75, 0.4], x: 'Flest mein finnast við blóðprufu eða skoðun.', kedja: ['Ekkert þrengir að þvagrásinni.', 'Meinið er lítið og úti við jaðarinn.'], b: 'Ro 667, 668' },
    { id: 'thvag', n: 'Breytt þvaglát', p: [0.1, -0.3, 0.55], x: 'Kemur seint. Góðkynja stækkun er líklegri skýring.', kedja: ['Bunan verður slappari.', 'Meinið hefur vaxið að þvagrásinni eða blöðrunni.', 'Það er orðið stórt.'], b: 'Ro 667; Gr 474' },
    { id: 'bak', n: 'Verkir í beinum', p: [0.02, 1.3, -0.3], x: 'Geta komið þegar meinið hefur dreift sér.', kedja: ['Nýtt bein myndast á röngum stað.', 'Krabbameinsfrumur örva beinfrumurnar.', 'Þær bárust í beinið með blóði.'], b: 'Ro 667; GG 1764' },
  ],
  maeling: {
    h: 'Hvernig finnst þetta?', x: 'Blóðprufa og þreifing gefa vísbendingu. Sýni úr kirtlinum sker úr um það.', b: '558; Gr 474; Ro 667',
    lidir: [
      { id: 'psa', n: 'PSA í blóði', heil: 'Oft miðað við undir 4 ng/mL.', x: 'Hækkar oft, en líka við góðkynja stækkun og bólgu. Hjá 20–40% með mein innan kirtilsins er það undir mörkunum.', b: 'Ro 667', s: 0.6 },
      { id: 'threifing', n: 'Þreifing um endaþarm', heil: 'Mjúkur og jafn kirtill.', x: 'Harður hnútur í ytri hlutanum. Lítil mein finnast ekki svona.', b: 'Ro 667; Gr 474', s: 0.7 },
      { id: 'syni', n: 'Sýni', heil: 'Stórir gangar með tveimur frumulögum.', x: 'Litlir þéttir gangar með einu frumulagi. Sýnin eru tekin með nál og ómun sýnir leiðina.', b: 'Ro 666; Gr 474', s: 1 },
    ],
  },
  kedja: ['Stökkbreytingar í frumum kirtilsins', 'Karlhormón örva vöxtinn', 'Meinið vex út fyrir hýðið', 'Frumur setjast að í beinum'],
  lyf: [],
  inngrip: [
    { id: 'adgerd', n: 'Skurðaðgerð', hlekkur: 2, an: 2, med: 5, h: 'Kirtillinn er tekinn', x: 'Blaðran er tengd beint við þvagrásina. Ristruflanir og þvagleki geta fylgt. Eftir aðgerð á PSA að vera nær ekkert og hækkun bendir til að frumur hafi orðið eftir.', b: 'Ro 667' },
    { id: 'geislar', n: 'Geislar', hlekkur: 2, an: 2, med: 6, h: 'Geislar mætast í meininu', x: 'Erfðaefni frumnanna skemmist svo þær hætta að skipta sér. Í einni rannsókn á meinum sem fundust snemma voru um 97 af 100 ekki dánir úr meininu eftir 15 ár, hvort sem fylgst var með, skorið eða geislað.', b: 'Ro 290, 667', r: ['hvk_rod'] },
    { id: 'hormon', n: 'Hormónameðferð', hlekkur: 1, an: 4, med: 7, h: 'Slökkt er á karlhormónum', x: 'Lyf sem líkja eftir GnRH hækka testósterón fyrst en svo hættir heiladingullinn að svara og það fellur á 3–4 vikum. Meinið hopar oft um tíma en frumur sem þurfa minna hormón geta tekið við.', b: 'GG 1763, 1764; Ro 667, 668' },
  ],
  spurn: [
    { q: 'Af hverju finnast oft engin einkenni?', o: ['Meinið er fjarri þvagrásinni', 'Kirtillinn hefur engar æðar', 'Meinið er alltaf góðkynja', 'PSA deyfir verkinn'], x: 'Flest mein byrja í ytri hluta kirtilsins.', b: 'Ro 667' },
    { q: 'Hvað segir hátt PSA eitt og sér?', o: ['Eitthvað er um að vera í kirtlinum', 'Það er örugglega krabbamein', 'Meinið er komið í bein', 'Nýrun eru biluð'], x: 'Góðkynja stækkun og bólga hækka það líka.', b: 'Ro 667' },
    { q: 'Hvaða hormón örva vöxt meinsins?', o: ['Karlhormón', 'Insúlín', 'Skjaldkirtilshormón', 'Adrenalín'], x: 'Þess vegna hopar meinið oft þegar slökkt er á þeim.', b: 'Ro 666; GG 1763' },
    { q: 'Hvað gera meinvörp þess oftast við bein?', o: ['Örva myndun á nýju beini', 'Breyta því í brjósk', 'Fylla það af vökva', 'Ekkert'], x: 'Þessir þéttu blettir sjást á beinaskanni.', b: 'Ro 667' },
  ],
  visb: ['Þetta er oftast alveg einkennalaust í byrjun.', 'Blóðprufan mælir ensím sem á heima í sæði.', 'Harður hnútur finnst við þreifingu um endaþarm.', 'Þetta er algengast hjá körlum yfir 65 ára.'],
}
