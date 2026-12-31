import { KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { munnur, SMA } from '../gogn'

const LYF = '#f0c27a', BRIS: [number, number, number] = [0.15, 2.3, 0.7]

export const brisensim: Lyfjagogn = {
  id: 'brisensim', n: 'Brisensím', efni: 'Brisensím (pancrelipase)', serheiti: ['Creon'], flokkur: 'melting', lina: 'Skortur á ensímum úr brisi', litur: LYF, stadbundid: 'Ensímin verka inni í þörmunum', ekkiBlod: true,
  ferd: [
    { ...munnur('Hylki með mat', 'Í hylkinu eru ensím eins og brisið býr til: lípasi sem klýfur fitu, próteasar sem kljúfa prótein og amýlasi sem klýfur sterkju. Þau eru tekin með mat svo þau hitti fæðuna.'), b: 'GG 1346; Gu 801' },
    { id: 'tharmar', n: 'Skeifugörn', h: 'Húðin ver ensímin fyrir sýrunni', x: 'Magasýran myndi skemma ensímin. Þess vegna eru kúlurnar í hylkinu húðaðar og opnast ekki fyrr en í görninni. Þar vinna ensímin á fæðunni, eins og ensím brisins sjálfs.', b: 'GG 1346', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ensímið', g: 'mark', h: 'Lípasinn klýfur fituna', x: 'Fita í mat er að mestu þríglýseríð. Lípasi úr brisinu klýfur þau í fitusýrur sem þarmurinn tekur upp. Hér er lokið yfir virka setinu opið og þar situr efni sem líkist fitu.', b: 'Gu 792', r: ['brisbygg'], an: ['Ensímin vantar', 'Ef brisið sendir ekki ensím út í görnina getur allt að 60% fitunnar farið ómelt í gegn, og þriðjungur til helmingur próteina og kolvetna. Hægðirnar verða miklar og feitar.', 'Gu 801'], smatt: [['Raunveruleg bygging lípasa úr brisi manna með hjálparpróteini úr svíni og fitulíku hemilsefni.', ['brisbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'brisensim', teg: 'kyrr', skali: 0.9, y: 0, litir: ['#c08a3e', '#5a3a14', '#ecc98e'], n: ['Lípasi', [1, 1.6, 0.4], 60], inn: ['#ffffff', 'Fita'], lyf: ['Efni sem líkist fitu', -120] },
  ahrif: [
    { id: 'fita', n: 'Smágirni', p: [0, 1, 0.9], hl: -80, lif: SMA, d: 9, m: 'Meiri fita nýtist', an: { h: 'Fitan fer ómelt í gegn', x: 'Þegar brisið hefur misst meira en 90% af getu sinni til að búa til ensím sogast fita og prótein illa upp. Það veldur niðurgangi og fitu í hægðum.', b: 'GG 1346; Gu 801' }, med: { h: '83% fitunnar nýttust, en 67% á lyfleysu', x: 'Í safngreiningu á rannsóknum á fólki með langvinna brisbólgu jókst hlutfall fitunnar sem líkaminn tók upp. Minna prótein og minni fita fór út með hægðum.', r: ['brismeta'] } },
    { id: 'bris', n: 'Langvinn brisbólga', p: BRIS, hl: 90, lif: ['bris'], d: 8, m: 'Verkir: óvíst', an: { h: 'Brisið bilar smám saman', x: 'Bólgan eyðir kirtlinum og hann hættir að búa til ensím og hormón. Hún veldur líka verkjum. Engin lækning er til.', b: 'GG 1346' }, med: { h: 'Rök eru fyrir, en sönnunin veik', x: 'Próteasar í görninni eiga að slökkva á boðum sem örva brisið, svo það hvílist og verkurinn minnki. Í samantekt Goodmans voru sannanirnar óljósar. Safngreining frá 2017 fann minni kviðverki.', b: 'GG 1346', r: ['brismeta'] } },
  ],
  auka: [
    { id: 'vel', n: 'Kviðurinn', p: KVID, tala: 'Tíðni ekki gefin upp', h: 'Þolast yfirleitt mjög vel', x: 'Í safngreiningunni komu ekki fram marktækar aukaverkanir.', b: 'GG 1346', r: ['brismeta'] },
    { id: 'ristill', n: 'Ristill', p: [0.6, 0.4, 0.85], alv: true, tala: 'Sjaldgæft', h: 'Örvefur í ristli', x: 'Mjög mikill lípasi hefur verið tengdur við örvefsmyndun og þrengsli í ristli.', b: 'GG 1346' },
    { id: 'thvagsyra', n: 'Nýru', p: [0.5, 1.9, -0.3], tala: 'Í slímseigjusjúkdómi', h: 'Þvagsýra í þvagi', x: 'Hjá fólki með slímseigjusjúkdóm getur þvagsýra í þvagi aukist. Einnig hefur verið lýst lélegri upptöku fólats og járns.', b: 'GG 1346' },
  ],
  spurn: [
    { q: 'Af hverju eru kúlurnar í brisensímhylkjum húðaðar?', o: ['Svo magasýran skemmi ekki ensímin', 'Svo þær fari í blóðið', 'Svo þær bragðist betur', 'Svo þær verki í lifrinni'], x: 'Húðin opnast í görninni.', b: 'GG 1346' },
    { q: 'Hvað klýfur lípasi?', o: ['Fitu', 'Sterkju', 'Prótein', 'Mjólkursykur'], x: 'Hann klýfur þríglýseríð í fitusýrur.', b: 'Gu 792' },
    { q: 'Af hverju skiptir minni amýlasi úr brisinu litlu máli?', o: ['Munnvatnskirtlar búa líka til amýlasa', 'Líkaminn þarf ekki sterkju', 'Lifrin býr hann til', 'Amýlasi er ekki ensím'], x: 'Aðrar uppsprettur bæta það upp.', b: 'GG 1346' },
  ],
}
