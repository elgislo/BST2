import type { Spurn } from '../svid/Prof'

/** Spurningar um botnlangann, samdar fyrir þessa síðu. Rétta svarið er alltaf fyrst og svörunum er ruglað í Prof. */
export const SPURN: Spurn[] = [
  { q: 'Hvar er festing botnlangans?', o: ['Neðst á botnristlinum, rétt undir opi dausgarnarinnar', 'Á miðri dausgörninni', 'Efst á risristlinum', 'Á bugaristlinum'], x: 'Festingin er á sama stað hjá flestum en endinn getur legið á marga vegu.', b: 'Gr 321' },
  { q: 'Þú ert í aðgerð og sérð ristilinn en ekki botnlangann. Hverju fylgirðu til að finna hann?', o: ['Vöðvaböndunum þremur niður eftir ristlinum', 'Þvagleiðaranum niður í blöðru', 'Gallganginum að skeifugörninni', 'Ósæðinni niður í grind'], x: 'Böndin liggja öll að festingu botnlangans.', b: 'Gr 321' },
  { q: 'Hvar er McBurney’s point?', o: ['Þar sem ysti þriðjungur línunnar frá mjaðmarbeini að nafla endar', 'Mitt á milli nafla og bringubeins', 'Beint undir neðsta rifbeini vinstra megin', 'Tveimur fingurbreiddum fyrir neðan naflann'], x: 'Festing botnlangans er þar undir.', b: 'Gr 321' },
  { q: 'Hvaða lega botnlangans er algengust?', o: ['Bak við botnristilinn', 'Niður í grindina', 'Við dausgörnina', 'Framan við magann'], x: 'Um þriðjungur fólks er með hann þar.', r: ['kacprzyk19'] },
  { q: 'Hvaðan fær botnlanginn blóð?', o: ['Úr efri hengisslagæð', 'Úr neðri hengisslagæð', 'Úr nýrnaslagæð', 'Úr lifrarslagæð'], x: 'Greinin til hans kemur úr ileocolic artery.', b: 'Gr 321' },
  { q: 'Hvaða vefur einkennir vegg botnlangans?', o: ['Eitilvefur', 'Brjósk', 'Flöguþekja', 'Rákóttir vöðvar'], x: 'Þar eru kímstöðvar með B-frumum.', b: 'Gr 321; Ja 22' },
  { q: 'Hvað gera M-frumur?', o: ['Grípa bakteríur og rétta þær ónæmisfrumum', 'Framleiða magasýru', 'Taka upp vatn', 'Draga saman vegginn'], x: 'Þær eru í þekjunni yfir eitilvefnum.', b: 'Ja 497, 498' },
  { q: 'Hvers vegna fær veggurinn of lítið súrefni þegar botnlanginn þenst út?', o: ['Þrýstingurinn klemmir bláæðarnar saman', 'Hjartað slær hægar', 'Bakteríurnar anda súrefninu frá honum', 'Slagæðin færist til'], x: 'Blóðið kemst inn en ekki út. Þá verður veggurinn veikari fyrir bakteríum.', b: 'Ro 600' },
  { q: 'Sjúklingur fékk óljósan verk við naflann í nótt. Nú er verkurinn sár og neðst til hægri. Hvað breyttist?', o: ['Bólgan snertir nú lífhimnuna á kviðveggnum', 'Botnlanginn færðist til', 'Stíflan losnaði', 'Bólgan barst í smáþarmana'], x: 'Taugarnar í lífhimnunni segja nákvæmlega hvar ertingin er.', b: 'Gr 50; Gu 590' },
  { q: 'Hvar koma verkjaboðin frá botnlanganum inn í mænuna?', o: ['Við T10', 'Við C5', 'Við L4', 'Við S2'], x: 'Þangað koma líka boð frá húðinni við naflann.', b: 'Gr 50; Gu 590' },
  { q: 'Hundrað manns með órofinn botnlanga fá sýklalyf. Um það bil hve margir fara samt í aðgerð innan fimm ára?', o: ['39', '5', '75', '95'], x: 'Flestir þeirra fóru á fyrsta árinu.', r: ['salminen18'] },
  { q: 'Hvað er satt um þá hugmynd að botnlanginn geymi góðar bakteríur?', o: ['Hún er tilgáta sem er ekki sönnuð', 'Hún hefur verið sönnuð', 'Hún hefur verið afsönnuð', 'Hún á aðeins við um börn'], x: 'Rannsóknum um þarmasýkingar eftir botnlanganám ber ekki saman.', r: ['smith09b', 'shaikh21', 'sadik22'] },
]
