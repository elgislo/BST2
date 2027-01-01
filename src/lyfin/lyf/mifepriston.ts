import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA } from '../gogn'

const LYF = '#e0a8ff'

export const mifepriston: Lyfjagogn = {
  id: 'mifepriston', n: 'Mífepristón', efni: 'Mífepristón', serheiti: ['Mifegyne'], flokkur: 'hormon', lina: 'Þungunarrof', litur: LYF,
  systur: [['Úlipristal'], 'GG 1184, 1185'],
  ferd: [
    { ...munnur('Tafla', 'Mífepristón er tekið inn og frásogast vel.'), b: 'GG 1185' },
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast', x: 'Mest af lyfinu kemst í blóðið.', b: 'GG 1185', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { ...hjarta(' Í blóðinu binst lyfið próteini og er því lengi að hverfa. Magnið helmingast á 20 til 40 tímum.'), b: '367; GG 1185' },
    { id: 'leg', n: 'Legið', h: 'Sest í stað prógesteróns', x: 'Lyfið sest á prógesterónviðtaka í leginu.', b: 'GG 1184', vegur: 'leg', fra: 'virkt', til: 'virkt', lif: ['leg'] },
    { id: 'lifur', n: 'Lifur', h: 'Brotið niður', x: 'CYP3A4 í lifrinni brýtur lyfið niður. Leifarnar fara út með hægðum.', b: 'GG 1185', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'leg', n: 'Legið', p: [-0.1, -0.1, 0.25], hl: -90, lif: ['leg'], d: 8, m: 'Slímhúðin losnar', an: { h: 'Prógesterón heldur þunguninni', x: 'Snemma á meðgöngu heldur prógesterón slímhúð legsins við svo fósturvísirinn haldist fastur.', b: 'GG 1184' }, med: { h: 'Vítahringur fer af stað', x: 'Þegar viðtakarnir eru lokaðir brotnar slímhúðin niður og fósturvísirinn losnar. Þá minnkar hCG og gulbúið losar minna prógesterón. Slímhúðin brotnar þá enn meira niður.', b: 'GG 1184' } },
    { id: 'samdr', n: 'Næmara leg', p: [0.35, -0.6, 0.4], hl: 90, lif: ['leg'], m: 'Prostaglandín virka betur', med: { h: 'Leghálsinn mýkist', x: 'Prostaglandínum fjölgar í leginu og vöðvinn svarar þeim betur. Leghálsinn mýkist. Prostaglandín eins og mísóprostól er síðan gefið til að tæma legið. Hjá konum sem eru komnar sjö vikur eða skemur tekst það í yfir 90 af 100 skiptum. Hjá konum sem höfðu misst fóstur snemma tæmdist legið hjá 84% sem fengu mífepristón á undan mísóprostóli en 67% sem fengu mísóprostól eitt.', b: 'GG 1184, 1185', r: ['mifeplos'] } },
    { id: 'nyrnah', n: 'Nýrnahettur', p: [0.55, 2, 0.1], hl: 90, lif: ['nyrnahettur'], m: 'Hamlar líka kortisóli', med: { h: 'Annar viðtaki', x: 'Lyfið sest líka á viðtaka fyrir sykurstera. Heiladingullinn fær þá ekki boð um að kortisól sé nóg og losar meira ACTH. Konur sem taka sykurstera að staðaldri eiga því ekki að fá lyfið.', b: 'GG 1185' } },
  ],
  auka: [
    { id: 'blaed', n: 'Blæðing', p: [-0.1, -0.1, 0.25], alv: true, tala: 'Mjög sjaldan þarf blóðgjöf', h: 'Alvarlegasta aukaverkunin', x: 'Það blæðir úr leggöngum, oft í meira en viku. Blæðingin er sjaldan svo mikil að gefa þurfi blóð.', b: 'GG 1185' },
    { id: 'verkir', n: 'Verkir og ógleði', p: [0, 1, 0.9], tala: 'Algengt', h: 'Af prostaglandíninu', x: 'Kviðverkir, krampar í leginu, ógleði, uppköst og niðurgangur koma flest af prostaglandíninu sem fylgir.', b: 'GG 1185' },
  ],
  spurn: [
    { q: 'Hvaða viðtaka lokar mífepristón í leginu?', o: ['Prógesterónviðtakanum', 'Estrógenviðtakanum', 'Oxýtósínviðtakanum', 'Prostaglandínviðtakanum'], x: 'Án prógesteróns brotnar slímhúðin niður.', b: 'GG 1184' },
    { q: 'Hvers vegna er prostaglandín gefið á eftir?', o: ['Það lætur legið dragast saman og tæmast', 'Það stöðvar blæðingu', 'Það brýtur lyfið niður', 'Það hækkar prógesterón'], x: 'Mífepristón gerir legið næmara fyrir því.', b: 'GG 1185' },
    { q: 'Hvers vegna eiga konur á sykursterum ekki að fá lyfið?', o: ['Það lokar líka viðtaka sykurstera', 'Það eykur kortisól', 'Það skaðar lifur', 'Það veldur sykursýki'], x: 'Það getur valdið skorti á sykursterum.', b: 'GG 1185' },
  ],
}
