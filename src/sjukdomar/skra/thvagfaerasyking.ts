import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#8fe05a', 'Baktería'], ['#ffd93a', 'Þvag'], ['#f6ecc8', 'Daufkyrningur'], ['#f2b6a2', 'Þekjufruma'], ['#f4e08a', 'Ígerð']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1, 1, 14], a: [0.45, 0, 0] }
export const thvagfaerasyking: Sjukdomur = {
  id: 'thvagfaerasyking', n: 'Þvagfærasýking', flokkur: 'syking', lina: 'Bakteríur klifra á móti straumnum', litur: '#8fe05a', leit: 'blöðrubólga nýrnasýking cystitis pyelonephritis uti e. coli sviði þvag',
  hvar: {
    h: 'Neðan frá og upp', x: 'Sýkingin byrjar oftast í þvagrásinni og getur farið alla leið í nýrun. Smelltu á stað.', b: 'Ro 533, 534',
    stadir: [
      { id: 'bladra', n: 'Þvagblaðra', p: [0.1, -0.3, 0.55], hl: 90, lif: ['thvagbladra'], d: 8, m: 'Blöðrubólga', an: { h: 'Þvag er sótthreint', x: 'Slímhúðin drepur bakteríur og þvagið skolar þeim út.', b: 'Ro 534' }, med: { h: 'Bólga í slímhúð', x: 'Bakteríur fjölga sér ef þvag situr eftir í blöðrunni.', b: 'Ro 534' } },
      { id: 'leidari', n: 'Þvagleiðarar', p: [-0.55, 0.7, 0.2], hl: -90, lif: ['thvagleidarar'], d: 8, m: 'Leiðin upp', an: { h: 'Loka við blöðruna', x: 'Opið á að hindra að þvag fari aftur upp.', b: 'Ro 534' }, med: { h: 'Bakflæði', x: 'Ef opið er lekt berast bakteríur með þvaginu upp í nýrað.', b: 'Ro 534' } },
      { id: 'nyru', n: 'Nýru', p: [0.75, 1.8, 0.1], hl: 95, lif: ['nyru'], d: 8, m: 'Nýrnasýking', med: { h: 'Ígerðir', x: 'Gulleitir graftarblettir myndast. Oftast sýkist aðeins annað nýrað.', b: 'Ro 534, 535' } },
    ],
  },
  bilun: {
    sena: 'Uppleid', horn: HORN, lykill: LYKILL,
    heil: { h: 'Þvagið skolar þeim út', x: 'Bakteríur komast stundum inn í þvagrásina en fara út aftur með næstu bunu.', b: 'Ro 534' },
    sjuk: { h: 'Bakteríurnar ná festu', x: 'Þær fjölga sér í blöðrunni. Daufkyrningar streyma að og þvagið verður gruggugt.', b: 'Ro 534, 535' },
  },
  framvinda: {
    sena: 'Uppleid', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Straumurinn ver', x: 'Blaðran tæmist og bakteríurnar fara með.', b: 'Ro 534' },
      { n: 'Inn', h: 'Upp þvagrásina', x: 'Þetta eru oftast þarmabakteríur. Konur eru með stutta þvagrás nálægt endaþarmi og fá þetta oftar.', b: 'Ro 534; GG 1489' },
      { n: 'Blaðra', h: 'Blöðrubólga', x: 'Bakteríunum fjölgar. Slímhúðin bólgnar og daufkyrningar koma.', b: 'Ro 534, 535' },
      { n: 'Þvagleiðari', h: 'Ferðin heldur áfram', x: 'Bakflæði ber bakteríurnar upp í nýrnaskjóðuna.', b: 'Ro 534' },
      { n: 'Nýra', h: 'Nýrnasýking', x: 'Gröftur safnast í vefinn og berst í píplurnar.', b: 'Ro 534' },
    ],
    smatt: 'Fáar blöðrubólgur ná svona langt. Hiti, hrollur og verkur í síðu benda til nýrnasýkingar og þá þarf að leita læknis strax.',
  },
  einkenni: [
    { id: 'svidi', n: 'Sviði við þvaglát', p: [0.1, -0.3, 0.55], x: 'Þörfin kemur oft og skyndilega.', kedja: ['Slímhúðin er bólgin.', 'Ónæmisfrumur ráðast á bakteríurnar.', 'Bakteríur fjölga sér í blöðrunni.'], b: 'Ro 535' },
    { id: 'gruggugt', n: 'Gruggugt þvag', p: [0.1, -0.75, 0.55], x: 'Gröftur er í þvaginu.', kedja: ['Daufkyrningar fara út í þvagið.', 'Þeir elta bakteríurnar.', 'Slímhúðin er sýkt.'], b: 'Ro 535' },
    { id: 'sida', n: 'Hiti og verkur í síðu', p: [0.95, 1.8, -0.2], x: 'Kemur snögglega við nýrnasýkingu.', kedja: ['Nýrað er bólgið.', 'Ígerðir myndast í vefnum.', 'Bakteríurnar komust upp þvagleiðarann.'], b: 'Ro 534, 535' },
  ],
  maeling: {
    h: 'Hvað segir þvagprufan?', x: 'Þvag úr heilbrigðri blöðru er sótthreint.', b: 'Ro 534',
    lidir: [
      { id: 'bakt', n: 'Bakteríur', heil: 'Engar í blöðrunni.', x: 'E. coli er algengasta tegundin.', b: 'Ro 534; GG 1489', s: 0.5 },
      { id: 'hvit', n: 'Hvít blóðkorn', heil: 'Mjög fá.', x: 'Daufkyrningar gera þvagið gruggugt.', b: 'Ro 535', s: 0.5 },
      { id: 'afst', n: 'Afsteypur', heil: 'Engar úr hvítum blóðkornum.', x: 'Daufkyrningar mótast í píplum nýrans. Afsteypurnar sýna að sýkingin er komin þangað.', b: 'Ro 534', s: 1 },
    ],
  },
  kedja: ['Bakteríur komast í þvagrásina', 'Þær fjölga sér í blöðrunni', 'Slímhúðin bólgnar', 'Sýkingin fer upp í nýra'],
  lyf: [{ id: 'amoxicillin', skref: 'Veggurinn', hlekkur: 1 }, { id: 'ciprofloxacin', skref: 'Ensímið', hlekkur: 1 }],
  spurn: [
    { q: 'Hvaða leið fara bakteríurnar oftast?', o: ['Upp þvagrásina', 'Með blóðinu í nýrun', 'Beint í gegnum húðina', 'Með fæðunni í blöðruna'], x: 'Sýking með blóði er til en er sjaldgæfari.', b: 'Ro 534' },
    { q: 'Hvers vegna fá konur þetta oftar?', o: ['Þvagrásin er stutt', 'Nýrun eru stærri', 'Þvagið er sætara', 'Blaðran er án slímhúðar'], x: 'Hún er líka nálægt endaþarminum.', b: 'Ro 534' },
    { q: 'Hvers vegna eykur þvagteppa hættuna?', o: ['Bakteríum er ekki skolað út', 'Blaðran verður súrari', 'Nýrun hætta að sía', 'Daufkyrningar deyja'], x: 'Stækkaður blöðruhálskirtill getur valdið þessu.', b: 'Ro 534' },
    { q: 'Hvað bendir til þess að nýrað sé sýkt?', o: ['Hiti, hrollur og verkur í síðu', 'Aðeins tíð þvaglát', 'Tært þvag', 'Lágur blóðsykur'], x: 'Afsteypur úr hvítum blóðkornum benda líka til þess.', b: 'Ro 534, 535' },
  ],
  visb: ['Manneskja þarf sífellt á klósettið.', 'Lítið kemur í hvert sinn.', 'Það svíður og þvagið er gruggugt.', 'E. coli ræktast úr þvaginu.'],
}
