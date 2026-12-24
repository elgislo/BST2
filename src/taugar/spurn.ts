import type { Spurn } from '../svid/Prof'

export const SPURN: Spurn[] = [
  { q: 'Hver er hvíldarspenna taugafrumu?', o: ['Um −70 mV', 'Um −55 mV', '0 mV', 'Um +30 mV'], x: 'Mínusinn þýðir að innra borð himnunnar er neikvætt miðað við það ytra.', b: '229' },
  { q: 'Hvað veldur afskautun í boðspennu?', o: ['Na⁺ streymir inn', 'K⁺ streymir út', 'Ca²⁺ streymir út', 'Dælan stöðvast'], x: 'Spennustýrð Na⁺ göng opnast við þröskuld og spennan fer í +30 mV.', b: '230' },
  { q: 'Hvað veldur endurskautun?', o: ['K⁺ streymir út', 'Na⁺ streymir inn', 'K⁺ streymir inn', 'Boðefni losnar'], x: 'K⁺ göngin opnast hægar, um leið og Na⁺ göngin lokast.', b: '230' },
  { q: 'Áreiti er tvöfalt sterkara en þarf til að ná þröskuldi. Hvernig verður boðspennan?', o: ['Jafn stór og venjulega', 'Tvöfalt stærri', 'Aðeins stærri', 'Hún verður ekki til'], x: 'Boðspennan fylgir lögmálinu allt eða ekkert.', b: '231' },
  { q: 'Hvað er stökkleiðni?', o: ['Boðið virðist hoppa milli Raníver-hnúta', 'Boðið hoppar yfir taugamót', 'Boðið fer eftir síma án mýelíns', 'Boðið fer í báðar áttir'], x: 'Straumurinn fer aðeins yfir himnuna við hnútana í síma með mýelínslíðri.', b: '231' },
  { q: 'Hvaða sími leiðir boð hraðast?', o: ['Sver með mýelíni', 'Grannur með mýelíni', 'Sver án mýelíns', 'Grannur án mýelíns'], x: 'Sverustu símarnir hafa allir mýelín. Kuldi hægir á boðunum.', b: '231' },
  { q: 'Hvað myndar mýelínslíður í miðtaugakerfinu?', o: ['Oligodendrócýtar', 'Schwann-frumur', 'Astrócýtar', 'Míkróglía'], x: 'Schwann-frumur gera það í úttaugakerfinu.', b: '227, 228' },
  { q: 'Hvaða jón kemur blöðrunum til að losa boðefni?', o: ['Ca²⁺', 'Na⁺', 'K⁺', 'Cl⁻'], x: 'Ca²⁺ streymir inn í símaendann þegar boðið kemur.', b: '233' },
  { q: 'Hvers vegna berast boð aðeins í eina átt yfir taugamót með boðefnum?', o: ['Aðeins símaendinn losar boðefnið og aðeins hin fruman hefur viðtakana', 'Bilið er of breitt til baka', 'Mýelínið stöðvar þau', 'Ca²⁺ fer aðeins út'], x: 'Rafræn taugamót geta hins vegar borið boð í báðar áttir.', b: '233, 234' },
  { q: 'Hvað af þessu er hamlandi boðefni?', o: ['GABA', 'Glútamat', 'Aspartat', 'Asetýlkólín við vöðva'], x: 'GABA og glýsín eru helstu hamlandi boðefnin í miðtaugakerfinu.', b: '234' },
  { q: 'Hverjar þrjár leiðir fjarlægja boðefni úr taugamótabilinu?', o: ['Flæði, ensím og upptaka í frumur', 'Síun, seyting og bruni', 'Mýelín, dæla og blóð', 'Átfrumun, flæði og hiti'], x: 'Endurupptaka er þegar frumurnar sem losuðu efnið taka það upp aftur.', b: '233' },
  { q: 'Hvað gera SSRI-lyf?', o: ['Hindra endurupptöku serótóníns', 'Auka niðurbrot serótóníns', 'Loka viðtökum fyrir serótónín', 'Hindra losun dópamíns'], x: 'Serótónínið virkar þá lengur í taugamótunum.', b: '234' },
  { q: 'Hvar er frumubolur skyntaugafrumu úr húðinni?', o: ['Í taugahnoði utan miðtaugakerfis', 'Í kjarna í heila', 'Í húðinni', 'Í hvíta efninu'], x: 'Frumubolir utan miðtaugakerfis mynda taugahnoð. Innan þess heita þyrpingarnar kjarnar.', b: '227, 241' },
  { q: 'Hvað er grátt efni?', o: ['Frumubolir, griplur og símar án mýelíns', 'Knippi síma með mýelíni', 'Heila- og mænuvökvi', 'Skemmt mýelín'], x: 'Mýelínið gerir hvíta efnið hvítt.', b: '227' },
]
