import type { Spurn } from '../svid/Prof'

/** Spurningar um útkirtlana, samdar fyrir þessa síðu. Rétta svarið er alltaf fyrst og svörunum er ruglað í Prof. */
export const SPURN: Spurn[] = [
  { q: 'Hvar opnast gangur vangakirtilsins?', o: ['Innan á kinninni við annan jaxl í efri gómi', 'Undir tungunni við tunguhaftið', 'Aftast í kokinu', 'Framan við eyrað'], x: 'Gangurinn fer yfir tyggivöðvann og beygir svo inn í gegnum kinnina.', b: 'Gr 911, 1102' },
  { q: 'Hvaða munnvatnskirtill losar næstum bara þunnt munnvatn með amýlasa?', o: ['Vangakirtillinn', 'Tungudalskirtillinn', 'Kjálkabarðskirtillinn', 'Smákirtlarnir í kinninni'], x: 'Hinir stóru kirtlarnir losa bæði þunnt munnvatn og slím og smákirtlarnir í kinninni bara slím.', b: 'Gu 775' },
  { q: 'Hvers vegna er munnvatn í hvíld mun minna salt en blóðvökvi?', o: ['Gangurinn dælir natríum burt og klóríð eltir', 'Blaðran losar hreint vatn', 'Amýlasi brýtur niður saltið', 'Vatn bætist við í ganginum'], x: 'Blaðran losar vökva sem líkist blóðvökva. Saltið er tekið upp í ganginum.', b: 'Gu 775' },
  { q: 'Hvað breytist þegar munnvatnið rennur mjög hratt?', o: ['Meira natríum og klóríð verða eftir í því', 'Næstum allt natríum hverfur', 'Kalíum margfaldast', 'Amýlasi hættir að losna'], x: 'Gangurinn hefur ekki tíma til að vinna saltið úr vökvanum.', b: 'Gu 776' },
  { q: 'Hvaða taug örvar vangakirtilinn?', o: ['Tungu- og koktaugin (IX)', 'Andlitstaugin (VII)', 'Flökkutaugin (X)', 'Hypoglossal nerve (XII)'], x: 'Andlitstaugin liggur í gegnum vangakirtilinn en stjórnar hinum tveimur stóru kirtlunum og tárakirtlinum.', b: 'Gr 912, 1104, 1105' },
  { q: 'Sjúklingur missir hreyfigetu öðrum megin í andliti eftir aðgerð á vangakirtli. Hvað skaddaðist líklega?', o: ['Andlitstaugin', 'Tungu- og koktaugin', 'Hypoglossal nerve', 'Sjóntaugin'], x: 'Hún greinist inni í kirtlinum í fimm greinahópa.', b: 'Gr 912, 913' },
  { q: 'Hvers vegna rennur úr nefinu þegar þú grætur?', o: ['Tárin renna um táragöng niður í nefholið', 'Tárakirtillinn opnast í nefið', 'Nefslímhúðin býr til tár', 'Munnvatn þrýstist upp í nefið'], x: 'Leiðin er um lacrimal canaliculi, tárapoka og táragöng.', b: 'Gr 932; 286' },
  { q: 'Hvaða ensím í tárum og munnvatni drepur bakteríur?', o: ['Lýsósím', 'Amýlasi', 'Laktasi', 'Lípasi'], x: 'Það er líka ein ástæða þess að tennur skemmast frekar þegar munnvatnið vantar.', b: '286; Gu 776' },
  { q: 'Manneskja fær sáran verk framan við eyrað í hvert sinn sem hún borðar eitthvað súrt. Hvað er líklegast?', o: ['Steinn í gangi vangakirtilsins', 'Miðeyrnabólga', 'Heilkenni Sjögrens', 'Stífluð táragöng'], x: 'Sýra kveikir á munnvatninu en það kemst ekki fram hjá steininum.', b: 'Gr 913' },
  { q: 'Hvað einkennir heilkenni Sjögrens?', o: ['Þurr augu og þurr munnur', 'Stöðugt táraflóð', 'Mjólk úr brjóstum án meðgöngu', 'Steinar í munnvatnsgöngum'], x: 'Ónæmiskerfið eyðileggur tára- og munnvatnskirtlana.', b: 'Ro 131, 132' },
]
