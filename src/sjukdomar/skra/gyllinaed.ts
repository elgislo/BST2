import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#a83a58', 'Æðapúði'], ['#c86a58', 'Slétti hringvöðvinn'], ['#8e2c34', 'Ytri hringvöðvinn'], ['#8a6238', 'Hægðir']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const gyllinaed: Sjukdomur = {
  id: 'gyllinaed', n: 'Gyllinæð', flokkur: 'melting', lina: 'Æðapúðar í endaþarmi þenjast og síga', litur: '#d86a80', leit: 'hemorrhoids piles gyllinæðar endaþarmur blóð í hægðum hægðatregða rembingur meðganga trefjar blæðing kláði',
  hvar: {
    h: 'Neðst í endaþarmi', x: 'Allir eru með æðapúða þarna. Það er kallað gyllinæð þegar þeir stækka og færast úr stað. Smelltu á stað.', b: 'Ro 576; Gr 501', r: ['gyll_pud'],
    stadir: [
      { id: 'endath', n: 'Endaþarmsgangur', p: [0.02, -1.05, 0.25], hl: 95, sv: 'blettur', d: 8, m: 'Púðarnir bólgna', an: { h: 'Púðar sem þétta', x: 'Bláæðar liggja í mjúkum púðum undir slímhúðinni. Þeir leggjast saman þegar gangurinn er lokaður.', b: 'Gr 501', r: ['gyll_pud'] }, med: { h: 'Púðarnir fyllast og síga', x: 'Innri gyllinæð er fyrir ofan tannlínuna og sú ytri fyrir neðan hana, undir húð.', b: 'Gr 501; Ro 576' } },
      { id: 'ristill', n: 'Ristill', p: [0.5, -0.45, 0.55], hl: 85, sv: 'blettur', d: 8, m: 'Harðar hægðir', med: { h: 'Rembingur hækkar þrýstinginn', x: 'Þegar hægðir eru harðar þarf að rembast. Þá hækkar þrýstingur í kviðnum og í bláæðunum.', b: 'Ro 576; 480' } },
      { id: 'lifur', n: 'Lifur', p: [-0.95, 2.75, 0.6], hl: -80, lif: ['lifur'], m: 'Stundum orsökin', med: { h: 'Blóðið leitar framhjá lifrinni', x: 'Bláæðarnar í endaþarmi tengja portæðina við holæðina. Ef þrýstingur er hár í portæðinni, til dæmis í skorpulifur, geta þær þanist út.', b: 'Ro 576, 356' } },
    ],
  },
  bilun: {
    sena: 'Endatharmur', horn: HORN, lykill: LYKILL,
    heil: { h: 'Púðarnir fylla út í ganginn', x: 'Þeir sitja á sínum stað og hægðirnar renna fram hjá.', b: 'Gr 501', r: ['gyll_pud'] },
    sjuk: { h: 'Púðarnir hafa losnað og sigið', x: 'Æðarnar eru þandar og vefurinn sem hélt þeim er slakur. Hægðirnar rífa slímhúðina og það blæðir.', b: 'Ro 576', r: ['gyll_pud'] },
  },
  framvinda: {
    sena: 'Endatharmur', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Mjúkir púðar', x: 'Þeir þenjast aðeins við hverja klósettferð og hjaðna svo aftur.', r: ['gyll_pud'] },
      { n: 'Rembingur', h: 'Þrýstingurinn hækkar', x: 'Blóðið kemst treglega burt og æðarnar þenjast. Hægðatregða, meðganga, kyrrseta og offita geta ýtt undir þetta.', b: 'Ro 576; Gr 504' },
      { n: 'Blæðing', h: 'Ljósrautt blóð', x: 'Slímhúðin er þunn og rifnar þegar hægðir nuddast við hana. Það sést á pappírnum eða í skálinni.', b: 'Ro 576; Gr 504', r: ['gyll_rev'] },
      { n: 'Framfall', h: 'Púðinn fer út um opið', x: 'Fyrst gengur hann sjálfur inn aftur. Síðar þarf að ýta honum inn og á síðasta stigi er hann alltaf úti.', b: 'Gr 504', r: ['gyll_rev'] },
      { n: 'Blóðsegi', h: 'Blóðið storknar í æðinni', x: 'Skyndilega kemur harður, blár og mjög sár hnúður. Það gerist oftast í ytri gyllinæð.', b: 'Ro 576; Gr 504', r: ['gyll_rev'] },
    ],
    smatt: 'Blóð í hægðum getur átt sér aðrar orsakir, til dæmis æxli í ristli. Þess vegna þarf læknir að skoða það þótt gyllinæð sé til staðar.',
  },
  einkenni: [
    { id: 'blod', n: 'Ljósrautt blóð', p: [0.02, -1.05, 0.25], x: 'Það er oftast lítið og verkjalaust.', kedja: ['Slímhúðin rifnar.', 'Hægðir nuddast við þandar æðar.', 'Púðarnir hafa stækkað.', 'Rembingur hækkaði þrýsting í bláæðum.'], b: 'Ro 576; Gr 504', r: ['gyll_rev'] },
    { id: 'hnudur', n: 'Hnúður við opið', p: [0.2, -1.2, 0.2], x: 'Finnst þegar þurrkað er eða setið.', kedja: ['Púðinn sígur út um opið.', 'Vefurinn sem hélt honum er slakur.', 'Þrýstingur hefur verið hár lengi.'], b: 'Gr 504', r: ['gyll_pud'] },
    { id: 'verkur', n: 'Skyndilegur verkur', p: [-0.15, -1.2, 0.2], x: 'Hann er mestur í ytri gyllinæð með blóðsega.', kedja: ['Húðin þenst yfir blóðseganum og bólgnar.', 'Blóðið storknaði í æðinni.', 'Það stóð kyrrt í þandri bláæð.'], b: 'Ro 576', r: ['gyll_rev'] },
  ],
  maeling: {
    h: 'Hvernig finnst þetta?', x: 'Sagan og skoðun duga oftast.', r: ['gyll_rev'],
    lidir: [
      { id: 'skodun', n: 'Skoðun', heil: 'Slétt húð og engir hnúðar.', x: 'Ytri gyllinæð og framfall sjást utan frá. Blóðsegi er blár og harður.', b: 'Gr 504', r: ['gyll_rev'], s: 1 },
      { id: 'speglun', n: 'Stutt speglun', heil: 'Púðarnir eru litlir og á sínum stað.', x: 'Stuttu röri er rennt inn til að sjá innri púðana. Þeir sjást ekki utan frá fyrr en þeir síga.', r: ['gyll_rev'], s: 0.5 },
      { id: 'ristilsp', n: 'Ristilspeglun', heil: 'Slétt slímhúð í öllum ristlinum.', x: 'Hún er gerð ef eitthvað bendir til að blóðið komi ofar að.', b: 'Gr 504', r: ['gyll_rev'], s: 0.5 },
    ],
  },
  kedja: ['Harðar hægðir og rembingur', 'Þrýstingur hækkar í bláæðum', 'Púðarnir þenjast og síga', 'Blæðing, framfall eða blóðsegi'],
  lyf: [],
  inngrip: [
    { id: 'trefjar', n: 'Trefjar og vökvi', hlekkur: 0, an: 2, med: 5, h: 'Hægðirnar verða mjúkar', x: 'Trefjar draga í sig vatn. Þá þarf minna að rembast og minna nuddast við púðana. Í samantekt á rannsóknum helminguðust líkurnar á blæðingu.', b: '482', r: ['gyll_tre', 'gyll_rev'] },
    { id: 'teygja', n: 'Teygja', hlekkur: 2, an: 3, med: 6, h: 'Blóðflæðið stöðvast', x: 'Lítil gúmmíteygja er sett um hálsinn á innri púða. Hann fær ekkert blóð, visnar og dettur af. Einkennin hverfa hjá um 9 af hverjum 10 en allt að 2 af 10 þurfa aftur meðferð síðar.', b: 'Ro 576', r: ['gyll_rev'] },
  ],
  spurn: [
    { q: 'Hvað er gyllinæð?', o: ['Eðlilegir æðapúðar sem hafa þanist og sigið', 'Æxli í endaþarmi', 'Sýking í ristli', 'Rifa í vöðva'], x: 'Allir eru með púðana en þeir valda ekki öllum óþægindum.', b: 'Ro 576', r: ['gyll_pud'] },
    { q: 'Hvað skilur á milli innri og ytri gyllinæðar?', o: ['Tannlínan', 'Ytri hringvöðvinn', 'Botnlanginn', 'Lífhimnan'], x: 'Innri gyllinæð er fyrir ofan línuna og þakin slímhúð. Sú ytri er undir húð.', b: 'Gr 501' },
    { q: 'Af hverju getur skorpulifur þanið þessar æðar?', o: ['Þrýstingur hækkar í portæðinni og blóðið leitar aðra leið', 'Lifrin hættir að mynda gall', 'Lifrin þrýstir á endaþarminn', 'Blóðið þykknar'], x: 'Æðarnar í endaþarmi eru ein af leiðunum framhjá lifrinni.', b: 'Ro 576, 356' },
    { q: 'Hvernig virkar teygjan?', o: ['Hún stöðvar blóðflæði til púðans', 'Hún herðir hringvöðvann', 'Hún mýkir hægðirnar', 'Hún drepur bakteríur'], x: 'Púðinn visnar og dettur af.', r: ['gyll_rev'] },
  ],
  visb: ['Er algengt á meðgöngu.', 'Rembingur og harðar hægðir ýta undir það.', 'Ljósrautt blóð sést á pappírnum.', 'Æðapúðar hafa sigið í endaþarminum.'],
}
