import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#d8b84a', 'Teygjuþráður'], ['#c0605c', 'Sléttvöðvafruma'], ['#8a78c8', 'Átfruma'], ['#5ae0c8', 'Ensím'], ['#7a2228', 'Blóðsegi']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const osaedargulpur: Sjukdomur = {
  id: 'osaedargulpur', n: 'Ósæðargúlpur', flokkur: 'hjarta', lina: 'Veggur ósæðarinnar gefur eftir', litur: '#d8685c', leit: 'aorta aneurysm aaa kviðarhol æðagúlpur flysjun rof gúll reykingar ómskoðun stoðnet marfan',
  hvar: {
    h: 'Oftast í kviðnum, neðan við nýrun', x: 'Þar víkkar stærsta slagæð líkamans. Flestir finna ekkert og gúlpurinn finnst oft fyrir tilviljun. Smelltu á stað.', b: 'Gr 389; Ro 345', r: ['aaa_spr'],
    stadir: [
      { id: 'osaed', n: 'Ósæð', p: [0.05, 0.95, 0.25], hl: 90, sv: 'blettur', d: 9, m: 'Æðin þenst út', an: { h: 'Teygjanlegur veggur', x: 'Veggurinn þenst við hvern hjartslátt og dregst svo saman aftur.', b: 'Ro 328; Gu 167' }, med: { h: 'Veggurinn er orðinn þunnur', x: 'Miðlagið missir teygjuþræði og vöðvafrumur. Stundum finnst sláttur í kviðnum.', b: 'Ro 345, 346' } },
      { id: 'bak', n: 'Bak', p: [0.02, 1.7, -0.3], hl: -90, sv: 'blettur', d: 8, m: 'Verkur þegar hann stækkar', med: { h: 'Gúlpurinn þrýstir á það sem er fyrir aftan', x: 'Ósæðin liggur þétt við hrygginn. Stækkandi gúlpur getur valdið bakverk þótt hann hafi ekki rofnað.', b: 'Gr 110; Ro 346' } },
      { id: 'faetur', n: 'Fætur', p: [0.95, -4.9, 0.25], hl: 90, sv: 'blettur', m: 'Segi getur borist hingað', med: { h: 'Blóðsegi losnar og stíflar æð', x: 'Blóðið hringsólar í gúlpnum og storknar við vegginn. Bútar geta borist niður í fótleggi.', b: 'Ro 346' } },
    ],
  },
  bilun: {
    sena: 'Gulpur', horn: HORN, lykill: LYKILL,
    heil: { h: 'Veggurinn gefur eftir og dregst saman', x: 'Teygjuþræðir liggja í lögum í miðlagi æðarinnar. Sléttvöðvafrumur á milli þeirra halda þeim við.', b: 'Ro 328, 345' },
    sjuk: { h: 'Niðurbrotið er hraðara en viðgerðin', x: 'Bólgufrumur seyta ensímum sem brjóta þræðina. Vöðvafrumum fækkar og blóðþrýstingurinn ýtir veggnum út.', b: 'Ro 345' },
  },
  framvinda: {
    sena: 'Gulpur', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Jafnvíð æð', x: 'Veggurinn endurnýjar þræðina jafnóðum.', b: 'Ro 345' },
      { n: 'Æðakölkun', h: 'Veggurinn fær minni næringu', x: 'Fituskellur gera leiðina úr blóðinu inn í miðlagið lengri. Átfrumur safnast fyrir í þeim.', b: 'Ro 345' },
      { n: 'Lítill gúlpur', h: 'Þræðirnir brotna', x: 'Veggurinn þynnist og æðin víkkar hringinn í kring. Undir 4 cm rofnar gúlpurinn nær aldrei.', b: 'Ro 345, 346' },
      { n: 'Stór gúlpur', h: 'Hættan vex með stærðinni', x: 'Um 1 af hverjum 100 rofnar á ári þegar hann er 4–5 cm. Í rannsókn á 3.248 manns rofnuðu 2 af 100 á þremur árum við 5,5–6 cm en 18 af 100 yfir 7 cm.', b: 'Ro 346', r: ['lancaster22'] },
      { n: 'Rof', h: 'Mikil blæðing á skömmum tíma', x: 'Skyndilegur, mikill verkur í kvið eða baki og lost. Þetta er bráð lífshætta.', b: 'Ro 346; 402' },
    ],
    smatt: 'Skyndilegur, mikill verkur í kvið eða baki með yfirliði eða svita er neyðartilvik og þá er hringt í 112. Flysjun ósæðar er annað ástand: þá rifnar innsta lagið og blóð flettir veggnum í sundur.',
  },
  einkenni: [
    { id: 'ekkert', n: 'Oftast engin einkenni', p: [0.05, 1.1, 0.8], x: 'Gúlpurinn getur stækkað árum saman án þess að finnast.', kedja: ['Æðin víkkar hægt og blóðið kemst áfram.', 'Fáir verkjanemar láta vita af hægri þenslu.', 'Teygjuþræðir í veggnum hverfa smám saman.'], b: 'Ro 345', r: ['aaa_spr'] },
    { id: 'slattur', n: 'Sláttur í kvið', p: [0.05, 0.75, 0.8], x: 'Stundum finnst fyrirferð sem slær í takt við hjartað.', kedja: ['Víð æðin liggur nær kviðveggnum.', 'Hver hjartsláttur þenur gúlpinn.', 'Veggurinn hefur gefið eftir.'], b: 'Ro 346' },
    { id: 'bak', n: 'Bakverkur', p: [0.35, 1.7, -0.1], x: 'Getur komið þegar gúlpurinn stækkar.', kedja: ['Þrýst er á hrygg og vefi þar við.', 'Gúlpurinn vex aftur á bak.', 'Veggurinn hefur gefið eftir.'], b: 'Gr 110; Ro 346' },
    { id: 'lost', n: 'Lost við rof', p: [0.3, 3.9, 0.8], x: 'Hraður hjartsláttur, föl og köld húð og lágur blóðþrýstingur.', kedja: ['Of lítið blóð kemst til líffæranna.', 'Blóðið streymir út í kviðinn.', 'Gúlpurinn rifnaði.'], b: '402; Ro 346' },
  ],
  maeling: {
    h: 'Þvermálið er mælt', x: 'Stærðin ræður mestu um hættuna. Þess vegna er fylgst með því hvort gúlpurinn stækkar.', b: 'Ro 346', r: ['aaa_spr'],
    lidir: [
      { id: 'omun', n: 'Ómskoðun', heil: 'Æðin er jafnvíð alla leið niður.', x: 'Hljóðbylgjur sýna þvermálið án geislunar. Sums staðar er boðið upp á eina ómskoðun við 65 ára aldur.', r: ['aaa_spr'], s: 0.7 },
      { id: 'ts', n: 'Tölvusneiðmynd', heil: 'Jafn veggur og greinar opnar.', x: 'Sýnir nákvæma lögun, blóðsega og hvar greinarnar til nýrna koma út. Það þarf að vita áður en stoðnet er sett.', b: 'Gr 389; Ro 346', s: 0.9 },
      { id: 'thukl', n: 'Þreifing á kvið', heil: 'Daufur eða enginn sláttur finnst.', x: 'Fyrirferð sem slær. Litlir gúlpar finnast oft ekki þannig.', b: 'Ro 346', r: ['aaa_spr'], s: 0.4 },
    ],
  },
  kedja: ['Æðakölkun og bólga í veggnum', 'Ensím brjóta teygjuþræði', 'Blóðþrýstingur ýtir veggnum út', 'Gúlpurinn stækkar og getur rofnað'],
  lyf: [],
  inngrip: [
    { id: 'stodnet', n: 'Stoðnet innan í æðina', hlekkur: 3, an: 3, med: 5, h: 'Blóðið hættir að þrýsta á gúlpinn', x: 'Samanbrotið net með dúk er þrætt upp úr nára og opnað inni í gúlpnum. Blóðið rennur um netið og álagið á vegginn minnkar.', b: 'Gr 389; Ro 346' },
    { id: 'adgerd', n: 'Opin aðgerð', hlekkur: 3, an: 3, med: 6, h: 'Gerviæð kemur í stað gúlpsins', x: 'Kviðurinn er opnaður og ofin gerviæð saumuð við heila æð fyrir ofan og neðan. Aðgerðin er stærri og það tekur lengri tíma að jafna sig.', b: 'Gr 389; Ro 346', r: ['aaa_all'] },
  ],
  spurn: [
    { q: 'Hvað brotnar niður í vegg ósæðarinnar?', o: ['Teygjuþræðir í miðlaginu', 'Rauð blóðkorn', 'Lokurnar í æðinni', 'Bein við hrygginn'], x: 'Bólgufrumur seyta ensímum sem brjóta þræðina hraðar en veggurinn býr til nýja.', b: 'Ro 345' },
    { q: 'Hvað segir mest um hættuna á rofi?', o: ['Þvermál gúlpsins', 'Hve lengi hann hefur sést', 'Fjöldi rauðra blóðkorna', 'Hvort bakverkur er til staðar'], x: 'Undir 4 cm er rof mjög sjaldgæft en yfir 5 cm vex hættan hratt.', b: 'Ro 346' },
    { q: 'Hvar er gúlpurinn oftast?', o: ['Í kviðnum, neðan við nýrnaslagæðarnar', 'Í ósæðarboganum', 'Í hálsslagæðinni', 'Í lungnaslagæðinni'], x: 'Þar er æðakölkun oft mest.', b: 'Gr 389; Ro 345' },
    { q: 'Hvað gerir stoðnet í gúlpnum?', o: ['Leiðir blóðið fram hjá veikum veggnum', 'Leysir upp fituskellur', 'Lætur teygjuþræði vaxa aftur', 'Þynnir blóðið'], x: 'Veggurinn er enn veikur en þrýstingurinn lendir ekki lengur á honum.', b: 'Gr 389; Ro 346' },
  ],
  visb: ['Finnst oft fyrir tilviljun á mynd.', 'Er algengara hjá körlum og þeim sem reykja.', 'Þvermálið ræður mestu um hættuna.', 'Stærsta slagæð líkamans gefur eftir.'],
}
