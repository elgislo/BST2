import { HOFUD, KVID, MUNN } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ, THVAG } from '../gogn'

const KALK = '#7fd4ff', LYF = '#ff8a5a'

export const ketamin: Lyfjagogn = {
  id: 'ketamin', n: 'Ketamín', efni: 'Ketamín', serheiti: ['Ketalar', 'Spravato'], flokkur: 'heili', lina: 'Svæfing og verkir', litur: LYF,
  ferd: [
    { id: 'aed', n: 'Bláæð', h: 'Oftast gefið í æð', x: 'Ketamín leysist í vatni og veldur ekki sviða í æðinni. Það má líka gefa í vöðva. Esketamín, annar helmingur sameindarinnar, er líka til sem nefúði.', b: 'GG 538; RD 610', r: ['ketcoch'], vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    { ...hjarta(' Minna af því binst próteinum en af öðrum svæfingarlyfjum.'), b: '367; GG 539' },
    { id: 'heili', n: 'Heili', h: 'Verkar á 1 til 2 mínútum', x: 'Lyfið leysist í fitu og fer yfir blóð-heilaþröskuldinn, en þó hægar en sum önnur svæfingarlyf.', b: 'RD 492, 535', vegur: 'heili', merki: 'Heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'lifur', n: 'Lifur', h: 'Verður að norketamíni', x: 'Lifrin breytir ketamíni í norketamín, sem verkar minna á heilann. Það er svo brotið frekar niður.', b: 'GG 539', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
    { id: 'nyru', n: 'Út aftur', h: 'Með þvagi og galli', x: 'Magnið helmingast á 2 til 4 tímum.', b: 'GG 539; RD 610', vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Gangurinn', g: 'mark', h: 'Lyfið stíflar ganginn', x: 'Ketamín fer inn í opinn gang NMDA-viðtakans og sest í holrými milli hliðsins og síunnar. Kalsíum og natríum komast þá ekki inn. Boð um glútamat dofna, og með þeim sársauki og meðvitund.', b: 'RD 490, 492; GG 532', r: ['ketbygg'], an: ['Glútamat opnar NMDA-viðtakann', 'Viðtakinn er göng fyrir kalsíum og natríum. Glútamat og glýsín þurfa bæði að setjast á hann svo göngin opnist.', 'RD 488, 494'], smatt: [['Raunveruleg bygging NMDA-viðtaka úr mönnum með S-ketamíni, skorin í tvennt. Aðeins hlutinn í himnunni og rétt ofan hennar er sýndur.', ['ketbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'ketamin', teg: 'gong', skali: 0.95, y: 0, himna: 2.4, leki: 0.25, litir: ['#c08a5a', '#5f3a1e', '#e8cba8'], n: ['NMDA-viðtaki', [2.4, 0.9, 0.3], 60], inn: [KALK, 'Kalsíum'], lyf: ['Ketamín', 120], uti: 'Utan frumu', inni: 'Inni í taugafrumu' },
  ahrif: [
    { id: 'svaefing', n: 'Svæfing', p: HOFUD, hl: 90, lif: ['heili'], d: 8, m: 'Sérstök svæfing', med: { h: 'Augun geta verið opin', x: 'Fólk finnur ekki til, svarar ekki og man ekkert. Samt getur það haft augun opin, hreyft útlimina og andað sjálft. Á ensku heitir þetta dissociative anaesthesia.', b: 'GG 538; RD 535' } },
    { id: 'verkir', n: 'Verkir', p: [-0.35, 7.3, 0.6], hl: -90, lif: ['heili'], m: 'Mikil verkjastilling', med: { h: 'Minni skammtur við verkjum', x: 'Ketamín deyfir sársauka mjög vel. Það getur líka dregið úr því að fólk þoli ópíóíða sífellt verr.', b: 'GG 538; RD 535, 552' } },
    { id: 'thung', n: 'Þunglyndi', p: [0.3, 6.8, 0.6], hl: 90, lif: ['heili'], m: 'Hratt á þunglyndi', an: { h: 'Þunglyndi', x: 'Í þunglyndi virðist vera of mikið glútamat í heilaberkinum.', b: 'RD 605' }, med: { h: 'Innan sólarhrings', x: 'Í 31 rannsókn svöruðu fleiri meðferð sólarhring eftir eina gjöf en á lyfleysu. Önnur þunglyndislyf þurfa vikur. Óvissan er samt mikil og áhrifin endast í nokkra daga.', b: 'RD 607, 610', r: ['ketcoch'] } },
  ],
  auka: [
    { id: 'ofsk', n: 'Uppvöknun', p: HOFUD, tala: 'Algengt', h: 'Ofskynjanir og draumar', x: 'Þegar fólk vaknar sér það oft ofsjónir, dreymir ljóslifandi drauma eða verður ruglað. Þetta er mest fyrsta klukkutímann.', b: 'GG 539; RD 536' },
    { id: 'thryst', n: 'Blóðþrýstingur', p: HJ, tala: 'Algengt', h: 'Hækkar', x: 'Ketamín örvar óbeint semjukerfið. Blóðþrýstingurinn helst því uppi, sem nýtist þegar hætta er á að hann falli.', b: 'GG 538, 539' },
    { id: 'munnv', n: 'Munnvatn', p: MUNN, tala: 'Algengt', h: 'Meira munnvatn og tár', x: 'Sjáöldrin víkka, augun kippast til og meira er af munnvatni og tárum.', b: 'GG 539' },
    { id: 'blodra', n: 'Þvagblaðra', p: KVID, tala: 'Við mikla notkun', h: 'Blöðrubólga', x: 'Mikil notkun lengi getur valdið bólgu í þvagblöðrunni.', b: 'RD 610' },
  ],
  spurn: [
    { q: 'Hvar sest ketamín á NMDA-viðtakann?', o: ['Inni í ganginum', 'Á sama stað og glútamat', 'Á sama stað og glýsín', 'Inni í frumunni'], x: 'Það sest í holrými milli hliðsins og síunnar og stíflar ganginn.', r: ['ketbygg'] },
    { q: 'Hvað er sérstakt við svæfingu með ketamíni?', o: ['Augun geta verið opin og fólk andar sjálft', 'Fólk vaknar strax', 'Blóðþrýstingurinn fellur mikið', 'Hún verkar ekki á verki'], x: 'Á ensku heitir þetta dissociative anaesthesia.', b: 'GG 538' },
    { q: 'Hvað er óvenjulegt við áhrif ketamíns á þunglyndi?', o: ['Þau koma innan sólarhrings', 'Þau koma eftir 6 vikur', 'Þau eru varanleg', 'Þau koma aðeins með töflum'], x: 'Önnur þunglyndislyf þurfa vikur.', b: 'RD 607' },
  ],
}
