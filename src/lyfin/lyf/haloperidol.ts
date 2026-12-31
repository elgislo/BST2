import { HOFUD, KVID, LAERI, MUNN } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA, THVAG } from '../gogn'

const DOP = '#ffe27a'

export const haloperidol: Lyfjagogn = {
  id: 'haloperidol', n: 'Halóperídól', efni: 'Halóperídól', serheiti: ['Haldol'], flokkur: 'heili', lina: 'Geðrof', litur: '#f09a1e',
  systur: [['Klórprómasín', 'Flúfenasín', 'Súklópentixól'], 'RD 595'],
  ferd: [
    { ...munnur('Tafla, dropar eða sprauta', 'Halóperídól er eitt af eldri geðrofslyfjunum. Það var smíðað út frá verkjalyfinu petidíni.'), b: 'GG 429; RD 595' },
    { id: 'tharmar', n: 'Þarmar', h: 'Rúmur helmingur nýtist', x: 'Um 60% af lyfinu í töflunni komast inn í blóðið.', b: 'GG 1937', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    hjarta(' Um 92% eru bundin próteinum í blóðinu.'),
    { id: 'heili', n: 'Heili', h: 'Sest fast á D2-viðtaka', x: 'Lyfið binst D2-viðtökum mun fastar en öðrum viðtökum. Það snertir varla H1- og múskarínviðtaka.', b: 'GG 427', vegur: 'heili', merki: 'Heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'lifur', n: 'Lifur', h: 'Mörg ensím brjóta það niður', x: 'Einkum CYP2D6 og CYP3A4. Hjá fólki með hæga gerð af CYP2D6 helst lyfið lengur í blóðinu. Lyf sem örva ensímin, eins og karbamazepín, lækka styrkinn.', b: 'GG 431, 434', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
    { id: 'nyru', n: 'Út aftur', h: 'Nær ekkert óbreytt', x: 'Aðeins um 1% fer óbreytt út með þvagi. Magnið helmingast á um 18 tímum.', b: 'GG 1937', vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'D2-viðtakinn', g: 'mark', h: 'Lyfið fyllir vasann', x: 'Halóperídól sest í vasann þar sem dópamín ætti að setjast. Viðtakinn fær þá ekki boð. Því fastar sem geðrofslyf binst D2-viðtakanum, því minna þarf af því.', b: 'GG 427; RD 594', r: ['halbygg'], an: ['Dópamín kveikir á viðtakanum', 'D2-viðtakinn situr í himnu taugafrumna. Dópamín sest í vasann og frumunni er gefið merki.', 'RD 593'], smatt: [['Raunveruleg bygging D2-viðtaka úr mönnum með halóperídóli, skorin í tvennt.', ['halbygg']]] },
    { t: 'Brautirnar', g: 'vefur', sena: 'Brautir', horn: { fra: [1.2, 1.2, 14.5], a: [0.45, -0.1, 0] }, ked: 'brautir', h: 'Sami viðtaki á fjórum stöðum', x: 'Lyfið lokar D2-viðtökum alls staðar í heilanum. Í randkerfinu dregur það úr geðrofi. Í rákakjarnanum truflar það hreyfingar, í heiladinglinum eykur það prólaktín og í heilastofninum dregur það úr ógleði.', b: 'GG 436; RD 402, 599–600', smatt: 'Sama bygging á öllum fjórum stöðum. Hún er einfölduð mynd af því sem gerist í hverri braut.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: { brautir: [['Dópamín sest á D2-viðtaka á fjórum stöðum.', 'Í rákakjarnanum heldur það hreyfingum mjúkum.', 'Í heiladinglinum heldur það prólaktíni niðri.'], ['Lyfið lokar viðtökunum á öllum stöðunum.', 'Geðrofið og ógleðin dvína.', 'Hreyfingar stirðna og prólaktín hækkar.']] },
  mark: { skra: 'haloperidol', teg: 'blokki', skali: 0.9, y: 0.6, himna: 1.5, litir: ['#8f8ad8', '#3a3478', '#cfccf4'], n: ['D2-viðtaki', [1.2, 0.2, 0.4], 60], inn: [DOP, 'Dópamín'], ut: ['#ffe27a', 'Boð'], lyf: ['Halóperídól', -120], uti: 'Taugamótabil', inni: 'Inni í taugafrumu' },
  ahrif: [
    { id: 'gedrof', n: 'Geðrof', p: HOFUD, hl: 90, lif: ['heili'], d: 8, m: 'Dregur úr ofskynjunum og ranghugmyndum', an: { h: 'Of mikið dópamín', x: 'Helsta kenningin er að of mikið dópamín í hluta heilans valdi ofskynjunum og ranghugmyndum.', b: 'RD 593–594' }, med: { h: 'Virkar vel á ofskynjanir', x: 'Í samantekt 402 rannsókna á 53.463 fullorðnum með geðklofa var halóperídól meðal lyfjanna sem drógu mest úr ofskynjunum og ranghugmyndum.', r: ['quenet'] } },
    { id: 'ogledi', n: 'Ógleði', p: KVID, hl: -90, lif: ['heili'], m: 'Dregur úr ógleði og uppköstum', med: { h: 'D2-viðtakar í heilastofni', x: 'Lyfið lokar D2-viðtökum á svæðinu í heilastofninum sem skynjar efni í blóðinu og kveikir uppköst.', b: 'RD 401–402' } },
  ],
  auka: [
    { id: 'stirdleiki', n: 'Stirðleiki og skjálfti', p: [0.85, 1.3, 0.4], tala: 'Algengt', hopur: 'Í samantekt á 24.911 manns þurftu þeir sem fengu halóperídól oftar lyf við parkinsonseinkennum en með 18 öðrum geðrofslyfjum.', rh: ['quenet'], h: 'Eins og parkinsonsveiki', x: 'Hreyfingar hægjast, svipbrigði minnka og fólk getur skolfið. Þetta kemur á dögum til vikna. Aldraðir eru í mestri hættu.', b: 'GG 437–438', r: ['quenet'] },
    { id: 'kramp', n: 'Vöðvakrampar', p: [0.1, 6.6, 0.6], tala: 'Fyrstu dagana', h: 'Bráð vöðvaspenna', x: 'Vöðvar í hálsi, andliti eða augum herpast skyndilega. Þetta gerist oftast fyrstu klukkustundir eða daga og mest hjá ungu fólki.', b: 'GG 436' },
    { id: 'sidkomin', n: 'Síðkomin hreyfitruflun', p: MUNN, alv: true, tala: '4 til 5 af 100 á ári', h: 'Getur orðið varanleg', x: 'Ósjálfráðar hreyfingar, oft í munni og tungu. Á allri ævinni fá um 20 af 100 hana. Talið er að heilinn fjölgi D2-viðtökum á móti lyfinu.', b: 'GG 423, 435; RD 599' },
    { id: 'prolaktin', n: 'Meira prólaktín', p: [0.3, 4.4, 0.6], tala: 'Algengt', h: 'Brjóstin bólgna og mjólk getur lekið', x: 'Dópamín heldur prólaktíni niðri í heiladinglinum. Þegar lyfið lokar viðtökunum þar hækkar prólaktín, bæði hjá körlum og konum.', b: 'RD 600' },
    { id: 'nms', n: 'Illkynja sefunarheilkenni', p: HOFUD, alv: true, tala: 'Sjaldgæft', h: 'Hiti, stirðleiki og sljóleiki', x: 'Líkist mjög slæmri parkinsonsveiki með háum hita og óstöðugum púlsi og blóðþrýstingi. Vöðvar brotna niður og nýrun geta skemmst.', b: 'GG 439' },
    { id: 'thyngd', n: 'Þyngdaraukning', p: LAERI, tala: 'Lítil', hopur: 'Um hálft kíló umfram lyfleysu, minnst af 26 lyfjum.', rh: ['quenet'], h: 'Minna en með nýrri lyfjum', x: 'Lyfið snertir varla H1-viðtaka, sem tengjast þyngdaraukningu.', b: 'GG 427, 440', r: ['quenet'] },
  ],
  spurn: [
    { q: 'Hvers vegna veldur halóperídól stirðleika?', o: ['Það lokar D2-viðtökum í rákakjarnanum', 'Það skemmir vöðvana', 'Það hindrar múskarínviðtaka', 'Það lækkar kalsíum í blóði'], x: 'Dópamín í rákakjarnanum heldur hreyfingum mjúkum.', b: 'GG 436; RD 599' },
    { q: 'Hvers vegna hækkar prólaktín með halóperídóli?', o: ['Dópamín heldur því niðri og lyfið lokar viðtökunum', 'Lyfið er sjálft prólaktín', 'Lifrin hættir að brjóta það niður', 'Nýrun skila því ekki út'], x: 'D2-viðtakar í heiladinglinum hemja losun prólaktíns.', b: 'RD 600' },
    { q: 'Hvaða aukaverkun getur orðið varanleg?', o: ['Síðkomin hreyfitruflun', 'Bráð vöðvaspenna', 'Ógleði', 'Syfja'], x: 'Um 4 til 5 af 100 fá hana á ári.', b: 'GG 423' },
  ],
}
