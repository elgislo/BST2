import type { Lyfjagogn } from '../gerd'
import { munnur, hjarta } from '../gogn'

const LYF = '#f0a020'

export const askorbinsyra: Lyfjagogn = {
  id: 'askorbinsyra', n: 'C-vítamín', efni: 'Askorbínsýra (C-vítamín)', flokkur: 'melting', lina: 'Skyrbjúgur', litur: LYF,
  ferd: [
    { ...munnur('Tafla', 'Askorbínsýra er vatnsleysanlegt vítamín sem líkaminn getur ekki búið til sjálfur.'), b: 'Gu 852' },
    hjarta(),
    { id: 'vefir', n: 'Bandvefurinn', h: 'Virkjar ensím sem smíðar kollagen', x: 'Í frumum bandvefs virkjar C-vítamín ensímið prólýlhýdroxýlasa. Það er skref í smíði kollagens.', b: 'Gu 855', vegur: 'vefir', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'aedar', n: 'Háræðarnar', p: [0.6, 1.1, 0.9], hl: 90, lif: [], d: 8, m: 'Æðaveggirnir styrkjast', an: { h: 'Skyrbjúgur', x: 'Án C-vítamíns verða kollagenþræðir veikir. Háræðar springa og litlar blæðingar koma undir húðinni. Skyrbjúgur kemur eftir 20 til 30 vikna skort.', b: 'Gu 853, 855' }, med: { h: 'Kollagenið verður sterkt', x: 'Ensímið getur aftur gert kollagenið sterkt og æðaveggirnir halda.', b: 'Gu 855' } },
    { id: 'sar', n: 'Sár og bein', p: [0.5, -2.3, 0.6], hl: 90, lif: [], m: 'Sár og brot gróa', an: { h: 'Sár gróa ekki', x: 'Án kollagens tekur sár marga mánuði að gróa í stað nokkurra daga. Bein hætta að vaxa og brot gróa ekki.', b: 'Gu 855' }, med: { h: 'Kollagen leggst í sárið', x: 'Frumurnar geta aftur lagt kollagen í sár og bein.', b: 'Gu 855' } },
    { id: 'munn', n: 'Tannholdið', p: [0.05, 6.4, 0.75], hl: 90, lif: ['tunga'], m: 'Tannholdið lagast', an: { h: 'Lausar tennur', x: 'Í miklum skorti skemmist tannholdið, tennur losna og sýkingar koma í munninn.', b: 'Gu 855' }, med: { h: 'Tannholdið styrkist', x: 'Kollagenið í tannholdinu verður sterkt á ný.', b: 'Gu 855' } },
  ],
  auka: [
    { id: 'nidur', n: 'Niðurgangur', p: [0.2, 1.9, 0.9], tala: 'Kemur fyrir', h: 'Í miklu magni', x: 'Mikið magn dregur vatn í þarmana og veldur niðurgangi.', b: 'Go 663' },
    { id: 'steinar', n: 'Nýrnasteinar', p: [0.55, 2.35, 0.1], alv: true, tala: 'Sjaldgæft', h: 'Oxalatsteinar', x: 'Rannsóknum ber ekki saman. Í einni stórri rannsókn tvöfaldaðist áhættan hjá körlum sem tóku mikið C-vítamín. Líkurnar eru meiri hjá fólki með nýrnasjúkdóm.', b: 'Go 662, 663' },
  ],
  spurn: [
    { q: 'Hvað gerist í skyrbjúg?', o: ['Kollagen verður veikt svo háræðar springa og sár gróa ekki', 'Beinin fyllast af kalki', 'Blóðið verður of þykkt', 'Taugarnar hætta að leiða'], x: 'C-vítamín þarf í smíði kollagens.', b: 'Gu 855' },
    { q: 'Hvaða ensím þarf C-vítamín?', o: ['Prólýlhýdroxýlasa', 'Alkóhóldehýdrógenasa', 'Kolsýruanhýdrasa', 'Laktasa'], x: 'Það smíðar hýdroxýprólín í kollageni.', b: 'Gu 855' },
  ],
}
