/** Hlutar sneiðarinnar. p er [z, y] í mm og hl segir hvorum megin nafnið er. */
export interface Hlutinn { id: string; n: string; l: string; x: string; b: string; p: [number, number]; hl: -1 | 1 }
export const HLUTAR: Hlutinn[] = [
  { id: 'nefhol', n: 'Nefhol', l: 'Cavitas nasi', x: 'Loftið hitnar, rakamettast og síast hér á leiðinni niður. Þunnur skilveggur í miðjunni er tekinn burt svo hliðarveggurinn sjáist.', b: 'Gu 474; Gr 1071', p: [98, 2], hl: -1 },
  { id: 'skeljar', n: 'Nefskeljar', l: 'Conchae nasi', x: 'Þrjár bognar beinplötur með slímhúð. Þær stækka flötinn sem loftið strýkst við og skipta nefholinu í ganga.', b: 'Gr 1070, 1071', p: [76, -14], hl: -1 },
  { id: 'gombein', n: 'Harði gómur', l: 'Palatum durum', x: 'Beinplata sem skilur nefið frá munninum. Fremri þrír fjórðu eru úr kinnkjálkabeini en aftasti hlutinn úr gómbeini.', b: 'Gr 1105', p: [70, -29], hl: -1 },
  { id: 'varir', n: 'Varir', l: 'Labia oris', x: 'Hringvöðvi umlykur munnopið og lokar því. Varirnar eru rauðar af því að húðin þar er þunn og blóðið nálægt yfirborðinu.', b: 'Gr 1114', p: [108, -53], hl: -1 },
  { id: 'tunga', n: 'Tunga', l: 'Lingua', x: 'Næstum eintómir vöðvar sem liggja í allar áttir. Tunguhreyfitaugin stýrir þeim öllum nema einum.', b: 'Gr 1096', p: [62, -56], hl: -1 },
  { id: 'kjalki', n: 'Kjálki', l: 'Mandibula', x: 'Neðri tennurnar sitja í honum. Tungan er fest í hann að innanverðu og í málbeinið fyrir aftan.', b: 'Gr 1095, 1114', p: [84, -76], hl: -1 },
  { id: 'malbein', n: 'Málbein', l: 'Os hyoideum', x: 'Lítið bein sem heldur tungunni og barkakýlinu uppi. Rót tungunnar er fest í það.', b: 'Gr 1095, 1098', p: [42, -80], hl: -1 },
  { id: 'skjoldur', n: 'Skjaldbrjósk', l: 'Cartilago thyroidea', x: 'Stærsta brjósk barkakýlisins. Raddböndin festast innan á það, í horninu sem þú finnur framan á hálsinum.', b: 'Gr 1054, 1057', p: [38, -103], hl: -1 },
  { id: 'nefkokeitla', n: 'Kokeitla', l: 'Tonsilla pharyngea', x: 'Eitilvefur í þaki nefkoksins. Stækki hún mikið getur hún lokað fyrir og þá er bara hægt að anda um munninn.', b: 'Gr 1046, 1048', p: [19, -11], hl: 1 },
  { id: 'kokhlust', n: 'Op kokhlustar', l: 'Ostium pharyngeum tubae auditivae', x: 'Hér tengist miðeyrað kokinu. Opið er rétt aftan við góminn, í hliðarvegg nefkoksins.', b: 'Gr 1046', p: [26, -14.5], hl: 1 },
  { id: 'gomfilla', n: 'Mjúki gómur', l: 'Palatum molle', x: 'Loki úr vöðvum. Hann lyftist og lokar upp í nefið þegar þú kyngir og sígur til að loka munninum aftanverðum. Úfurinn hangir í honum.', b: 'Gr 1106', p: [30, -30], hl: 1 },
  { id: 'kokeitla', n: 'Gómeitla', l: 'Tonsilla palatina', x: 'Liggur á milli tveggja fellinga í hliðarvegg munnkoksins. Þetta eru „hálskirtlarnir“ sem sjást þegar munnurinn er opnaður.', b: 'Gr 1048', p: [24, -52], hl: 1 },
  { id: 'lok', n: 'Barkakýlislok', l: 'Epiglottis', x: 'Blað úr teygjanlegu brjóski bak við tunguna. Það sveiflast aftur yfir opið þegar þú kyngir.', b: 'Gu 764; Gr 1064, 1065', p: [28.5, -80], hl: 1 },
  { id: 'raddbond', n: 'Raddbönd', l: 'Plicae vocales', x: 'Tvær fellingar með teygjanlegu bandi í brúninni. Þær loka barkanum og búa til röddina.', b: 'Gu 474; Gr 1057', p: [22, -103.4], hl: -1 },
  { id: 'barki', n: 'Barki', l: 'Trachea', x: 'Leiðir loftið niður í lungun. Hann liggur framan við vélindað, svo maturinn þarf að fara þvert yfir öndunarveginn.', b: 'Gr 1047, 1048', p: [20, -132], hl: -1 },
  { id: 'velinda', n: 'Vélinda', l: 'Oesophagus', x: 'Tekur við af kokinu í hæð við sjötta hálsliðinn. Efst er hringvöðvi sem er lokaður á milli kyngja svo loft fari ekki niður.', b: 'Gr 1048; Gu 764', p: [4.6, -128], hl: 1 },
  { id: 'kokvodvi', n: 'Kokvöðvar', l: 'Musculi constrictores pharyngis', x: 'Þrír vöðvar sem skarast eins og staflaðir blómapottar. Þeir kreista matinn niður, sá efsti fyrst.', b: 'Gr 1042; Gu 764', p: [8.4, -66], hl: 1 },
  { id: 'maena', n: 'Mæna', l: 'Medulla spinalis', x: 'Liggur í gangi aftan við hálsliðina, rétt bak við kokið.', b: '238', p: [-17, -96], hl: 1 },
]
