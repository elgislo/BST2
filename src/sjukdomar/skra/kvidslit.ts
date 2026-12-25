import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#c4766c', 'Görn'], ['#c8a0a8', 'Lífhimna'], ['#a8483e', 'Vöðvi'], ['#ff3a3a', 'Blóð að görninni'], ['#6a5ad8', 'Blóð frá henni']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const kvidslit: Sjukdomur = {
  id: 'kvidslit', n: 'Kviðslit í nára', flokkur: 'melting', lina: 'Görnin smeygir sér út um gat á kviðveggnum', litur: '#e08a6a', leit: 'náraslit haull hernia inguinal kviðarhol nári kúla hnúður garnastífla net skurðaðgerð naflaslit lærisslit',
  hvar: {
    h: 'Þar sem kviðveggurinn er veikastur', x: 'Kviðslit er þegar líffæri eða lífhimna þrýstist út um op eða veikan blett. Algengast er það í nára. Smelltu á stað.', b: 'Gr 301; 197',
    stadir: [
      { id: 'nari', n: 'Nári', p: [0.75, -1.05, 0.35], hl: 90, sv: 'blettur', m: 'Algengasti staðurinn', an: { h: 'Göng í gegnum vegginn', x: 'Náragöngin eru um 4 cm löng. Um þau liggur sáðstrengurinn hjá körlum en sívalaband legsins hjá konum.', b: 'Gr 294, 296' }, med: { h: 'Kúla sem kemur og fer', x: 'Karlar fá þetta miklu oftar en konur því göngin eru víðari hjá þeim.', b: '197; Gr 302' } },
      { id: 'laeri', n: 'Efst á læri', p: [0.72, -1.45, 0.4], hl: 90, sv: 'blettur', m: 'Lærisslit', med: { h: 'Þröngt op', x: 'Þetta er sjaldgæfara og kemur oftar fyrir hjá konum. Hálsinn er þröngur og görnin festist frekar.', b: 'Gr 302', r: ['kvi_leid'] } },
      { id: 'nafli', n: 'Nafli', p: [0.02, 1.2, 0.95], hl: -90, sv: 'blettur', m: 'Naflaslit', med: { h: 'Oft hjá ungbörnum', x: 'Naflaopið hefur þá ekki lokast alveg eftir fæðingu. Flest lokast sjálf á fyrsta ári.', b: 'Gr 302' } },
      { id: 'smagirni', n: 'Smágirni', p: [-0.15, 0.3, 0.6], hl: -90, sv: 'blettur', m: 'Fer oftast út', med: { h: 'Lykkja úr smágirninu', x: 'Hún fer oftast út. Netja eða ristill geta líka lent í sekknum.', b: 'Ro 574' } },
    ],
  },
  bilun: {
    sena: 'Narinn', horn: HORN, lykill: LYKILL,
    heil: { h: 'Veggurinn heldur görnunum inni', x: 'Vöðvar og sinafell þola þrýstinginn þegar við hóstum og lyftum. Hér sést náranum skipt þvert, húðin er hægra megin.', b: 'Gr 296; 197' },
    sjuk: { h: 'Görnin er kyrkt', x: 'Hálsinn á sekknum þrengir að æðunum og blóðið kemst ekki út í lykkjuna.', b: 'Gr 301; Ro 574' },
  },
  framvinda: {
    sena: 'Narinn', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Lokuð göng', x: 'Vöðvi liggur fyrir framan annað opið og sin fyrir aftan hitt. Þannig styrkja þau veiku blettina.', b: 'Gr 296' },
      { n: 'Sekkur', h: 'Lífhimnan fer á undan', x: 'Stundum er það skjóða frá fósturskeiði sem lokaðist aldrei. Hjá öðrum gefur bakveggurinn sig með aldrinum.', b: 'Gr 299, 300', r: ['kvi_ors'] },
      { n: 'Út og inn', h: 'Kúlan stækkar við hósta', x: 'Lykkja rennur út þegar þrýstingurinn í kviðnum eykst. Hún fer oft til baka þegar lagst er niður eða ýtt er á.', b: 'Gr 301', r: ['kvi_leid'] },
      { n: 'Föst', h: 'Lykkjan kemst ekki til baka', x: 'Bláæðarnar þrengjast við hálsinn. Lykkjan bólgnar og situr þá enn fastar. Görnin getur stíflast.', b: 'Ro 574; Gr 301' },
      { n: 'Kyrkt', h: 'Vefurinn deyr', x: 'Slagæðarnar lokast líka. Án blóðs drepst görnin og getur rofnað.', b: 'Ro 574; Gr 301' },
    ],
    smatt: 'Kúla sem fer ekki til baka, mikill verkur, uppköst eða roði yfir kúlunni er bráðatilfelli. Þá er hringt í 112.',
  },
  einkenni: [
    { id: 'kula', n: 'Kúla í nára', p: [0.75, -1.05, 0.4], x: 'Hún sést best standandi og stækkar við hósta.', kedja: ['Görnin ýtir húðinni fram.', 'Þrýstingurinn í kviðnum rekur hana út um gatið.', 'Veggurinn er veikur á einum stað.'], b: 'Gr 301; 197' },
    { id: 'verkur', n: 'Seiðingur eða þyngsli', p: [0.7, -0.75, 0.4], x: 'Hann versnar við að lyfta, rembast eða standa lengi. Sumir finna ekkert.', kedja: ['Það togar í lífhimnuna og vefina í kring.', 'Sekkurinn fyllist.', 'Veggurinn er veikur á einum stað.'], r: ['kvi_leid'] },
    { id: 'uppkost', n: 'Uppköst og krampar', p: [0.2, 1.3, 0.75], x: 'Þau koma ef görnin stíflast.', kedja: ['Magi og garnir fyllast fyrir ofan stífluna.', 'Innihaldið kemst ekki í gegnum klemmdu lykkjuna.', 'Lykkjan er föst í hálsinum á sekknum.'], b: 'Gr 326, 301' },
  ],
  maeling: {
    h: 'Hvernig finnst kviðslit?', x: 'Skoðun dugar oftast. Hún er gerð standandi.', b: 'Gr 301', r: ['kvi_leid'],
    lidir: [
      { id: 'hosti', n: 'Hóstaprófið', heil: 'Ekkert bungar út.', x: 'Hönd er lögð yfir kúluna og beðið um hósta. Hún þrýstist þá út undir fingurna.', b: 'Gr 301', s: 0.5 },
      { id: 'inn', n: 'Er hægt að ýta henni inn?', heil: 'Engin kúla.', x: 'Mjúk kúla sem fer inn er laus. Hörð og aum kúla sem haggast ekki getur verið klemmd.', b: 'Gr 301', s: 0.9 },
      { id: 'omun', n: 'Ómskoðun', heil: 'Lögin í kviðveggnum eru heil.', x: 'Hún er aðeins notuð þegar skoðunin sker ekki úr.', r: ['kvi_leid'], s: 0.5 },
    ],
  },
  kedja: ['Veikur blettur í kviðveggnum', 'Þrýstingur rekur lífhimnu og görn út', 'Lykkjan festist í þröngum hálsi', 'Blóðflæðið stöðvast'],
  lyf: [],
  inngrip: [
    { id: 'net', n: 'Aðgerð með neti', hlekkur: 0, an: 2, med: 5, h: 'Gatið er styrkt', x: 'Görnin er sett aftur inn og net saumað eða lagt yfir veika blettinn. Það er gert um skurð í nára eða með kviðsjá. Minna er um langvinna verki eftir kviðsjá en slitið kemur álíka oft aftur.', b: '197', r: ['kvi_net', 'kvi_leid'] },
    { id: 'bida', n: 'Að bíða og fylgjast með', hlekkur: 1, an: 2, med: 2, h: 'Slitið lagast ekki sjálft', x: 'Í rannsókn á körlum með lítil einkenni klemmdist görnin hjá um 2 af hverjum 1000 á ári. Um 7 af hverjum 10 höfðu samt farið í aðgerð eftir tíu ár, oftast út af verkjum.', r: ['kvi_bida', 'kvi_sidar'] },
    { id: 'brad', n: 'Bráðaaðgerð', hlekkur: 3, an: 4, med: 5, h: 'Lykkjan er losuð', x: 'Hálsinn er víkkaður svo blóðið komist að. Ef görnin er dauð þarf að taka þann bút.', b: 'Gr 301' },
  ],
  spurn: [
    { q: 'Af hverju er kviðslit í nára algengara hjá körlum?', o: ['Náragöngin eru víðari', 'Þeir hafa enga lífhimnu', 'Garnirnar eru lengri', 'Vöðvarnir eru þynnri'], x: 'Sáðstrengurinn liggur um göngin og þarf pláss.', b: '197; Gr 302' },
    { q: 'Hvað er hættulegast við kviðslit?', o: ['Að blóðflæði til garnarinnar stöðvist', 'Að húðin dökkni', 'Að vöðvinn stækki', 'Að naflinn færist'], x: 'Þá deyr vefurinn og görnin getur rofnað.', b: 'Gr 301; Ro 574' },
    { q: 'Hvað myndar sekkinn?', o: ['Lífhimnan', 'Húðin', 'Þindin', 'Magaveggurinn'], x: 'Hún klæðir kviðarholið að innan og ýtist út á undan görninni.', b: 'Ro 574; Gr 299' },
    { q: 'Af hverju festist görn frekar í lærissliti?', o: ['Opið er mjög þröngt', 'Görnin er lengri þar', 'Þar er engin fita', 'Þar er meiri þrýstingur'], x: 'Þess vegna er oftar mælt með aðgerð þar en í náraslitum án einkenna.', b: 'Gr 302', r: ['kvi_leid'] },
  ],
  visb: ['Sumir finna ekkert fyrir þessu.', 'Það stækkar við hósta og þegar lyft er.', 'Karlar fá þetta oftar en konur.', 'Kúla í nára með görn innan í.'],
}
