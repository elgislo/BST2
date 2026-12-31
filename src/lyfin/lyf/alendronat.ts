import { KVID, LAERI } from '../aukaverkanir'
import { hjarta, munnur, SMA, THVAG } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const LYF = '#4fd8ff', HORN = { fra: [0.8, 0.8, 14] as [number, number, number], a: [0.4, 0, 0] as [number, number, number] }
const FIT = '2.027 konur með samfallinn hryggjarlið og lága beinþéttni, í þrjú ár.'

export const alendronat: Lyfjagogn = {
  id: 'alendronat', n: 'Alendrónat', efni: 'Alendrónat', serheiti: ['Fosamax'], flokkur: 'gigt', lina: 'Beinþynning', litur: LYF,
  systur: [['Rísedrónat', 'Zóledrónsýra'], 'RD 475'],
  ferd: [
    munnur('Tafla sem þarf að komast hratt niður', 'Taflan ertir slímhúðina í vélindanu ef hún situr þar föst.', ['alevel']),
    { id: 'tharmar', n: 'Þarmar', h: 'Mjög lítið kemst inn', x: 'Minna en 1% fer í blóðið. Með mat fer enn minna, því lyfið festist við kalsíum í fæðunni.', b: 'GG 1294, 1296', r: ['alekin'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', hlut: 0.1, lif: SMA },
    hjarta(' Lyfið er aðeins nokkra klukkutíma í blóðinu.', ['alekin']),
    { id: 'bein', n: 'Beinin', h: 'Um helmingur sest í beinin', x: 'Lyfið leitar þangað sem verið er að skipta út beini. Þar getur það setið í mörg ár.', b: 'RD 476; GG 1295', r: ['alekin'], vegur: 'laeri', merki: 'Bein', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'nyru', n: 'Út aftur', h: 'Hinn helmingurinn fer með þvagi', x: 'Líkaminn breytir lyfinu ekki. Það sem sest ekki í bein fer óbreytt út um nýrun.', b: 'RD 476; GG 1296', r: ['alekin'], vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Steinefnið', g: 'vefur', sena: 'Steinefnid', horn: HORN, h: 'Lyfið grípur í kalsíum', x: 'Alendrónat er með tvo fosfónathópa sem halda fast í kalsíum. Þess vegna sest það á bein en ekki í aðra vefi.', b: 'GG 1294; RD 475', an: ['Bein er kristallar og prótein', 'Kristallarnir eru úr kalsíum og fosfati. Þeir gera beinið hart.', '114; Gu 957, 958'], lykill: [['#6fae90', 'Kalsíum'], ['#b57f2c', 'Fosfór'], ['#94534c', 'Súrefni'], [LYF, 'Alendrónat', { medLyfi: true }]], smatt: 'Raunveruleg röð atóma í hýdroxýapatíti. Lega lyfsins á yfirborðinu er reiknuð.' },
    { t: 'Beinætan', g: 'vefur', sena: 'Beinaetan', ked: 'aeta', horn: HORN, h: 'Beinætan fær lyfið í sig', x: 'Sýran leysir beinið og lyfið losnar um leið. Beinætan tekur það upp, missir úfna jaðarinn og hættir að leysa upp bein.', b: 'GG 1295; RD 475', r: ['alerat', 'alesyn'], an: ['Beinæta grefur gryfju', 'Frumuhimnan sem snýr að beininu er öll í fellingum. Þaðan kemur sýra sem leysir steinefnin og kalsíum losnar.', '114, 120; Gu 959'], lykill: [['#e8737c', 'Beinæta'], ['#fff07a', 'Sýra'], ['#a6e8c4', 'Kalsíum'], [LYF, 'Alendrónat', { medLyfi: true }]], smatt: [['Að jaðarinn hverfi sást í rottum.', ['alerat']], ['Aðrar frumur fá lítið af lyfinu því þær leysa ekki upp bein.', ['alesyn']]] },
    { t: 'Ensímið', g: 'vefur', sena: 'Ensimid', ked: 'ensim', horn: HORN, h: 'Engir fituhalar verða til', x: 'Lyfið stíflar FPP-synþasa. Þá vantar efnið í fituhalana og próteinin losna frá himnunni. Beinætan getur ekki haldið jaðrinum við.', b: 'GG 1295; RD 475', r: ['alebygg', 'aleyfir'], an: ['Fituhali festir prótein í himnu', 'Ensímið setur saman tvo litla búta. Úr þeim verður fituhali sem heldur próteini á sínum stað í himnunni.', 'GG 1295', ['alebygg', 'aleyfir']], lykill: [['#6fa088', 'FPP-synþasi'], ['#ffc46a', 'Bútar og fituhali'], ['#a98be0', 'Prótein'], [LYF, 'Alendrónat', { medLyfi: true }]], smatt: [['Raunveruleg bygging ensímsins úr mönnum með lyfinu, skorin að framan.', ['alebygg']], ['Annað ensím lengir oft halann áður en hann er festur á próteinið.', ['aleyfir']]] },
    { t: 'Beinið', g: 'vefur', sena: 'Beinid', horn: { fra: [1, 1, 14], a: [0.45, 0, 0] }, h: 'Tapið hægir á sér', x: 'Beinæturnar grafa minna og gryfjurnar ná að fyllast betur. Liður sem er fallinn saman réttir sig ekki aftur.', b: 'RD 475; Ro 770', an: ['Gryfjurnar fyllast ekki', 'Í beinþynningu er meira brotið niður en byggt upp. Bjálkarnir þynnast og liðir geta fallið saman.', '122; Ro 768, 769'], lykill: [['#e6d3aa', 'Bein'], ['#e86a72', 'Beinæta'], ['#7ac8d8', 'Beinmyndunarfruma'], ['#ffffff', 'Kalk']], smatt: 'Einfölduð mynd. Hver umferð tekur nokkra mánuði í raun.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    aeta: [['Beinætan leggst á beinið.', 'Hún dælir út sýru.', 'Steinefnin leysast upp.', 'Kalsíum fer í blóðið.'], ['Lyfið situr á beininu.', 'Sýran losar það.', 'Beinætan tekur það í sig.', 'Jaðarinn hverfur og niðurbrotið stöðvast.']],
    ensim: [['Ensímið setur saman tvo búta.', 'Úr þeim verður fituhali.', 'Hann er festur á prótein.', 'Próteinið situr í himnunni.'], ['Lyfið sest í ensímið.', 'Bútarnir komast ekki að.', 'Enginn fituhali verður til.', 'Próteinið losnar frá himnunni.']],
  },
  ahrif: [
    { id: 'hryggur', n: 'Hryggur', p: [0.02, 1.6, -0.3], hl: -90, sv: 'blettur', d: 10, m: 'Færri liðir falla saman', an: { h: '15 af 100 fengu nýtt samfall', x: 'Þetta sást á röntgenmyndum eftir þrjú ár á lyfleysu. Allar höfðu brotnað áður.', r: ['alefit'] }, med: { h: '8 af 100', x: 'Brot sem ollu einkennum voru líka færri, 2,3% í stað 5%.', r: ['alefit'] } },
    { id: 'mjodm', n: 'Mjöðm', p: [0.95, -0.4, 0], hl: 90, sv: 'blettur', d: 9, m: 'Færri mjaðmabrot', an: { h: 'Um 2 af 100 brotnuðu', x: 'Konurnar voru í mikilli brothættu og fylgst var með þeim í eitt til þrjú ár.', r: ['alecoch'] }, med: { h: 'Um 1 af 100', x: 'Hjá konum í minni hættu sást ekki öruggur munur á mjaðmabrotum.', r: ['alecoch'] } },
    { id: 'ulnlidur', n: 'Úlnliður', p: [2, 0.55, 0.5], hl: 60, sv: 'blettur', d: 9, m: 'Færri brot í áhættuhópi', med: { h: 'Um helmingi færri brot', x: 'Það átti við um konur í mikilli brothættu. Hjá öðrum sást ekki munur.', r: ['alecoch'] } },
    { id: 'eftir', n: 'Þegar lyfinu er hætt', p: [-0.72, 0.5, 0.25], hl: -90, sv: 'blettur', d: 10, m: 'Verkar áfram um tíma', an: { h: 'Beinið þynnist með aldri', x: 'Eftir tíðahvörf er meira brotið niður en byggt upp.', b: '122; Ro 769' }, med: { h: 'Lyfið situr enn í beininu', x: 'Konur sem hættu eftir fimm ár misstu 2,4% af beinþéttni í mjöðm á næstu fimm árum. Þær voru samt ekki verr settar en áður en þær byrjuðu.', r: ['aleflex'] } },
    { id: 'kalk', n: 'Kalsíum í blóði', p: [0.5, 3.2, 0.6], hl: 90, sv: 'aedar', d: 9, m: 'Minna losnar úr beinum', an: { h: 'Beinið er kalkbanki', x: 'Líkaminn sækir kalsíum í beinin þegar það vantar í blóðið.', b: '122; Gu 957' }, med: { h: 'Bankinn lokast að hluta', x: 'Lyf í þessum flokki eru líka notuð þegar of mikið kalsíum er í blóði.', b: 'GG 1296; RD 476' } },
  ],
  auka: [
    { id: 'velinda', n: 'Sviði og sár í vélinda', p: [0.05, 4.4, 0.4], tala: 'Enginn marktækur munur', hopur: FIT, rh: ['alefit'], h: 'Taflan getur ert slímhúðina', x: 'Efnið sjálft ertir slímhúð vélindans og getur valdið brjóstsviða og bólgu. Fylgikvillarnir eru fátíðir þegar taflan berst greiðlega niður í maga.', b: 'GG 1296; RD 476', r: ['alevel'] },
    { id: 'kvid', n: 'Magaverkir og niðurgangur', p: KVID, tala: 'Lítill eða enginn munur', hopur: 'Samantekt á 119 rannsóknum á konum eftir tíðahvörf.', rh: ['alecoch'], h: 'Svipað og á lyfleysu', x: 'Óþægindi í meltingarvegi eru algeng í báðum hópum.', b: 'GG 1296', r: ['alecoch'] },
    { id: 'verkir', n: 'Verkir í beinum og vöðvum', p: LAERI, tala: 'Tíðni ekki gefin upp', h: 'Geta orðið slæmir', x: 'Þeir geta komið fram löngu eftir að lyfjagjöfin hófst.', b: 'RD 476; GG 1296' },
    { id: 'kjalki', n: 'Beindrep í kjálka', p: [0.05, 5.85, 0.7], alv: true, tala: '1 til 10 af 100.000', hopur: 'Fólk með beinþynningu. Hjá fólki sem fékk stóra skammta í æð við krabbameini var það 1 til 15 af 100.', rh: ['alekjalki'], h: 'Bein sem grær ekki', x: 'Þetta gerist helst eftir að tönn er dregin. Beinið í kjálkanum er lengi að endurnýjast þegar beinæturnar eru bældar.', b: 'RD 476', r: ['alekjalki'] },
    { id: 'laerleggur', n: 'Óvenjulegt brot á lærlegg', p: [-0.85, -1.6, 0.2], alv: true, tala: '2 af 10.000 eftir þrjú ár', hopur: 'Reiknað fyrir hvítar konur. Á sama tíma var komið í veg fyrir 149 mjaðmabrot. Hjá konum af asískum uppruna voru tölurnar 8 og 91.', rh: ['alelaer'], h: 'Hættan vex með árunum', x: 'Hún minnkar hratt þegar lyfinu er hætt.', b: 'RD 476', r: ['alelaer'] },
  ],
  spurn: [
    { q: 'Af hverju sest alendrónat í bein en ekki aðra vefi?', o: ['Fosfónathóparnir grípa í kalsíum', 'Það leysist upp í fitu', 'Beinmergurinn dælir því inn', 'Það binst kollageni í húð'], x: 'Bein er eini vefurinn með svona mikið af kalsíumfosfati á yfirborði.', b: 'GG 1294' },
    { q: 'Af hverju verða beinætur fyrir áhrifum en aðrar frumur lítið?', o: ['Þær leysa beinið upp og losa lyfið', 'Þær einar hafa kjarna', 'Þær eru í blóðinu', 'Þær framleiða lyfið sjálfar'], x: 'Lyfið losnar í sýrunni undir beinætunni og hún tekur það upp.', b: 'GG 1295', r: ['alesyn'] },
    { q: 'Hvaða ensím stíflar alendrónat?', o: ['FPP-synþasa', 'COX-2', 'Prótónudæluna', 'Víxlrita'], x: 'Þá vantar fituhala til að festa prótein í himnuna.', r: ['alebygg'] },
    { q: 'Hvers vegna verkar lyfið áfram eftir að töku er hætt?', o: ['Það situr í beininu í mörg ár', 'Nýrun geyma það', 'Það breytist í estrógen', 'Lifrin endurnýjar það'], x: 'Það losnar aftur þegar beini er skipt út.', b: 'RD 476', r: ['alekin'] },
  ],
}
