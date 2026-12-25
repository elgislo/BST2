import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#d08c74', 'Yfirhúð'], ['#f08030', 'Hlaupabóluveira'], ['#5a8ae0', 'T-fruma'], ['#c88ac0', 'Risafruma'], ['#d0aa50', 'Taug']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const hlaupabola: Sjukdomur = {
  id: 'hlaupabola', n: 'Hlaupabóla', flokkur: 'syking', lina: 'Veira sem fyllir húðina af blöðrum og fer svo í dvala', litur: '#f08030', leit: 'varicella zoster chickenpox VZV barnasjúkdómur útbrot blöðrur kláði bólusetning ristill',
  hvar: {
    h: 'Frá öndunarfærum út í húð', x: 'Veiran berst í lofti og sest fyrst að í slímhúð og kokeitlum. Smelltu á stað.', r: ['hlb_yfir', 'hlb_smit'],
    stadir: [
      { id: 'kok', n: 'Kokeitlar', p: [0.05, 5.6, 0.6], hl: 90, sv: 'blettur', d: 9, m: 'Fyrsta sýkingin', an: { h: 'Verðir í kokinu', x: 'Hér mæta ónæmisfrumur því sem kemur inn um nef og munn.', b: '410' }, med: { h: 'T-frumur sýkjast', x: 'Veiran fer inn í T-frumur. Þær bera hana með blóðinu út í húð.', r: ['hlb_yfir'] } },
      { id: 'hud', n: 'Húð', p: [0.1, 3.2, 0.95], hl: -90, sv: 'blettur', m: 'Útbrotin', med: { h: 'Blettir verða að blöðrum', x: 'Þau geta komið um allan líkamann en eru oft mest í andliti og á bol.', r: ['hlb_yfir', 'hlb_smit'] } },
      { id: 'taug', n: 'Taugahnoð við mænu', p: [0.25, 1.4, 0.2], hl: 90, sv: 'blettur', d: 9, m: 'Veiran í dvala', med: { h: 'Fer aldrei alveg', x: 'Veiran leggst í dvala í taugafrumum. Hún getur vaknað áratugum síðar sem ristill.', b: 'Ro 828', r: ['hlb_yfir'] } },
    ],
  },
  bilun: {
    sena: 'Hlaupabolan', horn: HORN, lykill: LYKILL,
    heil: { h: 'Heil húð', x: 'Frumur yfirhúðarinnar sitja þétt saman og halda veirum úti.', b: '94, 96' },
    sjuk: { h: 'Blöðrur í yfirhúðinni', x: 'Veiran fjölgar sér í húðfrumum. Þær renna saman og losna sundur, og vökvi fullur af veirum safnast fyrir.', b: 'Ro 311', r: ['hlb_yfir'] },
  },
  framvinda: {
    sena: 'Hlaupabolan', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Engin sýking', x: 'Sá sem hefur aldrei fengið veiruna er óvarinn. Hún er bráðsmitandi.', r: ['hlb_smit'] },
      { n: 'Meðganga', h: 'Veiran berst með T-frumum', x: 'Tíu til 21 dagur líður frá smiti að útbrotum. Fólk smitar frá um tveimur dögum fyrir útbrotin.', r: ['hlb_smit'] },
      { n: 'Blettir', h: 'Veiran kemur í húðina', x: 'Rauðir blettir verða að litlum bólum. Hiti og slappleiki geta fylgt.', r: ['hlb_smit'] },
      { n: 'Blöðrur', h: 'Öll stig í einu', x: 'Nýjar bólur bætast við á meðan þær elstu þorna. Þess vegna sjást blettir, blöðrur og hrúður á sama tíma.', r: ['hlb_smit'] },
      { n: 'Bati', h: 'Hrúðrið dettur af', x: 'Húðin er oftast gróin á um tveimur vikum. Veiran situr eftir í taugahnoðum.', b: 'Ro 828', r: ['hlb_smit'] },
    ],
    smatt: 'Sjúkdómurinn er oftast vægur hjá börnum. Fullorðnir, ungbörn, barnshafandi og fólk með veikar varnir geta orðið alvarlega veik.',
  },
  einkenni: [
    { id: 'kladi', n: 'Blöðrur sem klæjar í', p: [0.1, 3.2, 1], x: 'Þær eru eins og dropi á rauðum grunni.', kedja: ['Tær vökvi safnast í yfirhúðina.', 'Sýktar frumur renna saman og losna í sundur.', 'Veiran fjölgar sér í húðfrumum.', 'T-frumur báru hana þangað.'], b: 'Ro 311', r: ['hlb_yfir', 'hlb_smit'] },
    { id: 'hiti', n: 'Hiti og slappleiki', p: [0.1, 7.5, 0.75], x: 'Hitinn er oft vægur og kemur stundum alls ekki.', kedja: ['Ónæmisfrumur losa boðefni sem hækka hitann.', 'Veiran er komin í blóðið.'], b: '500', r: ['hlb_smit'] },
    { id: 'syking', n: 'Rauð og aum bóla', p: [1.5, 2.2, 0.5], x: 'Bakteríusýking í húð er algengasti alvarlegi fylgikvillinn.', kedja: ['Bakteríur komast inn.', 'Gat er á húðinni eftir blöðru eða klór.'], r: ['hlb_yfir'] },
  ],
  maeling: {
    h: 'Hvernig þekkist hún?', x: 'Oftast nægir að líta á útbrotin.', r: ['hlb_yfir'],
    lidir: [
      { id: 'utbrot', n: 'Útbrotin', heil: 'Engin útbrot.', x: 'Blettir, blöðrur og hrúður sjást hlið við hlið. Læknar líkja því við stjörnubjartan himin.', r: ['hlb_smit'], s: 0.75 },
      { id: 'pcr', n: 'Erfðaefni veirunnar', heil: 'Finnst ekki.', x: 'Strok úr blöðru er sent í próf ef vafi leikur á eða sjúklingurinn er í hættu.', r: ['hlb_yfir'], s: 0.75 },
      { id: 'moti', n: 'Mótefni í blóði', heil: 'Engin mótefni.', x: 'Þau sýna hvort fólk hefur fengið veiruna áður. Þau finnast lengi eftir að húðin er gróin.', r: ['hlb_yfir'], s: 1 },
    ],
  },
  kedja: ['Veiran berst í lofti í öndunarfæri', 'T-frumur bera hana með blóðinu', 'Hún fjölgar sér í húðfrumum', 'Blöðrur myndast'],
  lyf: [{ id: 'aciclovir', skref: 'DNA-smíðin', hlekkur: 2 }, { id: 'parasetamol', skref: 'Hitinn', hlekkur: 3 }],
  inngrip: [
    { id: 'bolusetning', n: 'Bólusetning', hlekkur: 1, an: 3, med: 6, h: 'Minnisfrumur bíða tilbúnar', x: 'Bóluefnið er lifandi en veikluð veira. Tveir skammtar koma í veg fyrir um 92% tilfella og einn skammtur fyrir um 98% af alvarlegum veikindum.', r: ['hlb_boluefni', 'hlb_yfir'] },
    { id: 'veirulyf', n: 'Veirulyf snemma', hlekkur: 2, an: 3, med: 5, h: 'Færri nýjar bólur', x: 'Aciclóvír stytti hitann og myndun nýrra bóla um það bil einn dag hjá börnum. Það er helst notað hjá þeim sem eru í meiri hættu.', b: 'GG 1600' },
  ],
  spurn: [
    { q: 'Hvað ber veiruna út í húðina?', o: ['T-frumur', 'Rauðkorn', 'Blóðflögur', 'Taugaboð'], x: 'Hún sýkir þær í kokeitlum og þær ferðast með blóðinu.', r: ['hlb_yfir'] },
    { q: 'Af hverju sjást blettir, blöðrur og hrúður á sama tíma?', o: ['Nýjar bólur bætast sífellt við', 'Þetta eru þrjár veirur', 'Húðin er misþykk', 'Lyfin valda því'], x: 'Elstu bólurnar þorna á meðan nýjar byrja.', r: ['hlb_smit'] },
    { q: 'Hvar er veiran eftir að húðin grær?', o: ['Í dvala í taugahnoðum', 'Í nýrum', 'Hvergi', 'Í hárinu'], x: 'Þaðan getur hún komið aftur sem ristill.', b: 'Ro 828' },
    { q: 'Hvenær byrjar fólk að smita?', o: ['Um tveimur dögum fyrir útbrot', 'Þegar hrúðrið dettur af', 'Viku eftir útbrot', 'Aldrei'], x: 'Það smitar þangað til allar bólur eru komnar með hrúður.', r: ['hlb_smit'] },
  ],
  visb: ['Þetta smitast í lofti á milli barna.', 'Hitinn kemur og svo rauðir blettir.', 'Mig klæjar um allan búk.', 'Tærar blöðrur og hrúður hlið við hlið.'],
}
