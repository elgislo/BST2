import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#e6ff4a', 'Magasýra'], ['#a8e0e8', 'Slím'], ['#3fd0a8', 'H. pylori'], ['#e8e2f8', 'Hvítt blóðkorn'], ['#c2202a', 'Blóð']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1.2, 1.4, 14], a: [0.4, 0, 0] }
export const magasar: Sjukdomur = {
  id: 'magasar', n: 'Magasár', flokkur: 'melting', lina: 'Sýran kemst í gegnum vörnina', litur: '#e6ff4a', leit: 'ulcer helicobacter pylori skeifugarnarsár magabólga sýra',
  hvar: {
    h: 'Þar sem sýran nær til', x: 'Sár myndast þegar vörn slímhúðarinnar ræður ekki við sýruna. Smelltu á stað.', b: 'Ro 565, 568',
    stadir: [
      { id: 'magi', n: 'Magi', p: [0.85, 2.6, 0.5], hl: 100, lif: ['magi'], m: 'Sár í slímhúð', an: { h: 'Slím og bíkarbónat', x: 'Sýrustigið í maganum er nálægt 1. Þykkt slím heldur sýrunni frá frumunum.', b: 'Ro 564' }, med: { h: 'Vörnin brestur', x: 'Bakterían H. pylori eða bólgueyðandi lyf veikja slímhúðina. Þá brennir sýran holu í hana.', b: '482; Ro 565, 568' } },
      { id: 'skeifa', n: 'Skeifugörn', p: [-0.35, 2.15, 0.6], hl: -90, lif: ['skeifugorn'], m: 'Algengasti staðurinn', an: { h: 'Tekur við súrum mat', x: 'Fæðan kemur súr úr maganum og blandast þar bíkarbónati.', b: 'Ro 568' }, med: { h: 'Fjórum sinnum algengara hér', x: 'Sárið er oftast fremst í skeifugörninni, nokkra sentimetra frá magaopinu.', b: 'Ro 568' } },
      { id: 'blod', n: 'Blóð', p: [0.9, 1.5, 0.5], hl: 90, sv: 'aedar', d: 9, m: 'Blóðleysi', med: { h: 'Hæg eða hröð blæðing', x: 'Sár sem blæðir hægt getur valdið járnskorti. Ef stærri æð opnast er blæðingin lífshættuleg.', b: 'Ro 568' } },
    ],
  },
  bilun: {
    sena: 'Slimhud', horn: HORN, lykill: LYKILL,
    heil: { h: 'Slímið ver magann', x: 'Slím og bíkarbónat halda sýrunni frá. Gott blóðflæði skolar burt því sem sleppur í gegn.', b: 'Ro 564, 565' },
    sjuk: { h: 'Sýran nær til frumnanna', x: 'H. pylori skaddar slímið og bólga veikir vefinn. Sýra og pepsín éta sig niður úr slímhúðinni.', b: '482; Ro 565, 568' },
  },
  framvinda: {
    sena: 'Slimhud', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Jafnvægi', x: 'Vörnin er jafnsterk og sýran.', b: 'Ro 564, 565' },
      { n: 'Smit', h: 'Bakterían sest að', x: 'H. pylori syndir um slímið með svipum. Hún myndar ammoníak sem ver hana fyrir sýrunni. Smitið verður oft í æsku.', b: '482; Ro 566' },
      { n: 'Magabólga', h: 'Bólga og meiri sýra', x: 'Hvít blóðkorn streyma í slímhúðina. Flestir finna lítið.', b: 'Ro 566, 567' },
      { n: 'Sár', h: 'Hola í slímhúðinni', x: 'Sárið er kringlótt með skörpum brúnum. Aðeins 5 til 10% þeirra sem eru smitaðir fá sár.', b: 'Ro 568' },
      { n: 'Fylgikvillar', h: 'Æð opnast', x: 'Sárið nær niður í æð og blæðir. Það getur líka farið alveg í gegnum vegginn.', b: 'Ro 568' },
    ],
    smatt: 'Hér er sýnt sár vegna H. pylori. Aspirín og bólgueyðandi lyf eru hin aðalorsökin. Þau draga úr prostaglandínum sem styrkja vörnina.',
  },
  einkenni: [
    { id: 'svidi', n: 'Sviði ofarlega í kvið', p: [0.85, 2.6, 0.5], x: 'Kemur oft 1 til 3 klukkustundum eftir mat og er verri á nóttunni.', kedja: ['Sýran ertir opið sár.', 'Hola er í slímhúðinni.', 'Slímið var orðið þunnt.', 'H. pylori eða lyf veiktu vörnina.'], b: 'Ro 568' },
    { id: 'matur', n: 'Skánar við mat', p: [0.85, 2.6, 0.5], x: 'Verkurinn minnkar um stund þegar borðað er.', kedja: ['Maturinn deyfir sýruna.', 'Minni sýra nær þá niður í sárið.'], b: 'Ro 568' },
    { id: 'threyta', n: 'Þreyta og fölvi', p: [0.9, 1.5, 0.5], x: 'Stundum er blóðleysi fyrsta merkið.', kedja: ['Blóðið flytur minna súrefni.', 'Líkaminn á ekki nóg járn í ný blóðkorn.', 'Lítið blæðir úr sárinu í langan tíma.'], b: 'Ro 568' },
  ],
  maeling: {
    h: 'Er H. pylori í maganum?', x: 'Bakterían klippir þvagefni með ensími. Það má nota til að finna hana.', b: '482; Ro 566, 567',
    lidir: [
      { id: 'blastur', n: 'Útöndunarpróf', heil: 'Merkt þvagefni fer ósnert í gegn.', x: 'Bakterían klippir þvagefnið í ammoníak og koltvísýring. Merkti koltvísýringurinn finnst í útöndun.', b: '482; Ro 567', s: 0.25 },
      { id: 'saur', n: 'Blóð og hægðir', heil: 'Engin mótefni og engin baktería.', x: 'Mótefni finnast í blóði og bakterían sjálf í hægðum.', b: 'Ro 567', s: 0.5 },
      { id: 'speglun', n: 'Magaspeglun', heil: 'Slímhúðin er heil.', x: 'Sárið sést og taka má sýni úr því. Í sýninu sjást bakteríurnar í slíminu.', b: 'Ro 566–568', s: 0.75 },
    ],
  },
  kedja: ['H. pylori sest að í slíminu', 'Bólgan veikir slímhúðina', 'Frumur í maganum mynda sýru', 'Sýran brennir sár'],
  lyf: [{ id: 'amoxicillin', skref: 'Veggurinn', hlekkur: 0 }, { id: 'omeprazol', skref: 'Sýrufruman', hlekkur: 2 }, { id: 'famotidin', skref: 'Sýrufruman', hlekkur: 2 }],
  spurn: [
    { q: 'Hvernig lifir H. pylori af í súrum maga?', o: ['Myndar ammoníak sem deyfir sýruna', 'Felur sig í blóðkornum', 'Hefur þykka skel úr kalki', 'Stöðvar alla sýrumyndun'], x: 'Ensímið úreasi klippir þvagefni og ammoníakið hækkar sýrustigið í kringum bakteríuna.', b: '482; Ro 566' },
    { q: 'Hvar eru þessi sár algengust?', o: ['Fremst í skeifugörn', 'Í vélinda', 'Í ristli', 'Í munni'], x: 'Þau eru um fjórum sinnum algengari þar en í maga.', b: 'Ro 568' },
    { q: 'Hvernig auka bólgueyðandi lyf hættu á magasári?', o: ['Þau draga úr prostaglandínum sem verja slímhúðina', 'Þau eru bakteríur', 'Þau auka slímið', 'Þau loka magaopinu'], x: 'Prostaglandín örva slím og bíkarbónat.', b: 'Ro 564, 568' },
    { q: 'Hve margir af þeim sem eru smitaðir af H. pylori fá sár?', o: ['5 til 10%', 'Allir', 'Um 70%', 'Enginn'], x: 'Fæstir smitaðir fá sár. Bakterían er samt algengasta orsök þeirra. Í Suður-Kóreu átti hún þátt í 42% sára á árunum 2010 til 2019 og hlutfallið fór lækkandi.', b: 'Ro 568', r: ['choi23sar'] },
  ],
  visb: ['Manneskja vaknar um nótt með sviða ofarlega í kviðnum.', 'Verkurinn skánar þegar hún fær sér að borða.', 'Hún hefur oft tekið bólgueyðandi lyf.', 'Útöndunarpróf finnur bakteríu í maganum.'],
}
