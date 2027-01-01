import { HOFUD, KVID, MAGI } from '../aukaverkanir'
import { hjarta, munnur, SMA, THVAG } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const DOP = '#ff7ad0'

export const metoklopramid: Lyfjagogn = {
  id: 'metoklopramid', n: 'Metóklópramíð', efni: 'Metóklópramíð', serheiti: [], flokkur: 'melting', lina: 'Ógleði og hægar magahreyfingar', litur: '#8fd0ff',
  systur: [['Domperidón'], 'RD 401'],
  ferd: [
    { ...munnur('Taflan er gleypt', 'Lyfið er líka til í æð og vöðva.'), b: '462; GG 1326' },
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast hratt', x: 'Mest er af lyfinu í blóði innan klukkutíma.', b: 'GG 1325', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { ...hjarta(' Lyfið kemst inn í heilann, ólíkt skyldu lyfi sem heitir domperidón.'), b: '367; RD 403' },
    { id: 'nyru', n: 'Út aftur', h: 'Helmingast á 4 til 6 tímum', x: 'Lifrin hengir hópa á lyfið og það fer út með þvagi.', b: 'GG 1325; RD 403', vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: ['lifur', ...THVAG] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Dópamín kemst ekki að', x: 'Metóklópramíð stíflar D2-viðtaka fyrir dópamín. Í heilastofni minnkar það boð um að kasta upp. Í maganum hættir dópamín að halda aftur af taugunum sem láta vegginn herpast.', b: 'GG 1325; RD 402', an: ['Dópamín bremsar magann', 'Dópamín heldur aftur af taugum í magaveggnum. Í svæði í heilastofni sem nemur eitur í blóði kveikir það á ógleði.', 'GG 1325; RD 401'], smatt: [['Myndin sýnir risperidón, ekki metóklópramíð. Engin bygging er til með metóklópramíði á D2-viðtakanum, svo hér er D2-viðtaki úr mönnum með risperidóni, öðru lyfi sem stíflar hann.', ['quebygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'quetiapin', teg: 'blokki', skali: 0.95, y: 0.5, himna: 1.5, litir: ['#8f8ad8', '#3a3478', '#cfccf4'], n: ['D2-viðtaki', [1.2, 0.2, 0.4], 60], inn: [DOP, 'Dópamín'], ut: ['#ffe27a', 'Boð'], lyf: ['Risperidón, ekki metóklópramíð', -120], uti: 'Taugamótabil', inni: 'Inni í taugafrumu' },
  ahrif: [
    { id: 'ogledi', n: 'Ógleði', p: HOFUD, hl: 90, lif: ['heili'], d: 8, m: 'Minni ógleði', an: { h: 'Heilastofninn fær boð um eitur', x: 'Svæði í heilastofni nemur efni í blóðinu og sendir boð til uppkastsstöðvarinnar. Krabbameinslyf og svæfing geta kveikt á því.', b: 'RD 401, 402' }, med: { h: 'Boðin veikjast', x: 'D2-viðtakarnir á svæðinu eru stíflaðir. Lyfið stíflar líka 5-HT3-viðtaka, sem ondansetrón stíflar. Í stórri rannsókn eftir skurðaðgerðir fækkaði ógleði og uppköstum úr 23% í 15 til 21% þegar lyfinu var bætt við dexametasón.', b: 'GG 1325; RD 402', r: ['metodex'] } },
    { id: 'magi', n: 'Magi', p: MAGI, hl: -90, lif: ['magi'], m: 'Tæmist hraðar', an: { h: 'Maginn tæmist hægt', x: 'Í sumum sjúkdómum, til dæmis sykursýki, hreyfist maginn of lítið og maturinn situr lengi.', b: 'GG 1325; RD 126' }, med: { h: 'Samhæfðir samdrættir', x: 'Lyfið örvar líka 5-HT4-viðtaka á taugum í magaveggnum. Neðri hluti magans og smáþarmar herpast í takt og maturinn berst áfram. Áhrifin á ristilinn eru lítil.', b: 'GG 1325; RD 220' } },
    { id: 'frasog', n: 'Önnur lyf', p: KVID, hl: 90, lif: SMA, m: 'Frásogast fyrr', med: { h: 'Önnur lyf ná fyrr í þarmana', x: 'Flest lyf frásogast í smáþörmum. Þegar maginn tæmist hraðar komast þau fyrr út í blóðið.', b: 'RD 119, 130' } },
  ],
  auka: [
    { id: 'kippir', n: 'Ósjálfráðar hreyfingar', p: [0.05, 6.2, 0.6], alv: true, tala: 'Algengari hjá börnum og ungu fólki', h: 'Dópamín vantar í hreyfikjörnunum', x: 'Lyfið stíflar líka D2-viðtaka í djúpkjörnum heilans. Hálsinn getur snúist eða augun leitað upp. Einkennin hverfa þegar lyfinu er hætt.', b: 'GG 1326; RD 403' },
    { id: 'parkinson', n: 'Stirðleiki og skjálfti', p: HOFUD, tala: 'Eftir nokkrar vikur', h: 'Líkist parkinsonsveiki', x: 'Sama stífla í djúpkjörnunum. Einkennin hverfa yfirleitt þegar lyfinu er hætt.', b: 'GG 611, 1326' },
    { id: 'sidkomnar', n: 'Síðkomnar hreyfitruflanir', p: [0.05, 6, 0.75], alv: true, tala: 'Eftir mánaða eða ára notkun', h: 'Geta orðið varanlegar', x: 'Ósjálfráðar hreyfingar í andliti og munni geta komið eftir langa notkun og horfið ekki aftur.', b: 'GG 495, 1326' },
    { id: 'mjolk', n: 'Mjólk úr brjóstum', p: [0.35, 4.3, 0.6], tala: 'Fátítt', h: 'Prólaktín hækkar', x: 'Dópamín heldur aftur af prólaktíni úr heiladingli. Þegar það er stíflað hækkar prólaktín, og blæðingar geta raskast.', b: 'GG 1111, 1326; RD 403' },
  ],
  spurn: [
    { q: 'Hvaða viðtaka stíflar metóklópramíð?', o: ['D2-viðtaka fyrir dópamín', 'Múskarínviðtaka', 'H2-viðtaka', 'Ópíóíðviðtaka'], x: 'Það stíflar þá bæði í heilastofni og í magaveggnum.', b: 'RD 402' },
    { q: 'Af hverju tæmist maginn hraðar?', o: ['Taugar í magaveggnum fá meiri örvun', 'Magasýran minnkar', 'Maginn stækkar', 'Hringvöðvinn lokast'], x: 'Dópamín bremsar þær ekki lengur og 5-HT4-viðtakar örvast.', b: 'GG 1325' },
    { q: 'Af hverju getur lyfið valdið ósjálfráðum hreyfingum?', o: ['Það stíflar líka D2-viðtaka í djúpkjörnum heilans', 'Það eyðir dópamíni', 'Það skemmir vöðvana', 'Það lækkar kalíum'], x: 'Lyfið kemst inn í heilann, ólíkt domperidóni.', b: 'GG 1326; RD 403' },
  ],
}
