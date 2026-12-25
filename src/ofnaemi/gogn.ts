import type { Gerd } from './Gerdir'
import type { Rid } from './Leidir'
import type { Leid } from './Naeming'

export interface Texti { t: string; x: string; b: string; r?: string[] }
export const SKREF = ['Fyrsta snerting', 'IgE sest', 'Krossbinding', 'Snemmviðbragð', 'Síðviðbragð']
export const NAEMING: Record<Leid, Texti[]> = {
  ige: [
    { t: 'Fyrsta snerting', x: 'Ofnæmisvaki úr frjókorni smýgur gegnum slímhúðina. Angafruma tekur hann upp og sýnir T-frumum í eitli. Boðefnið IL-4 beinir þeim í Th2-frumur, sem láta B-frumu skipta yfir í IgE. Engin einkenni finnast enn.', b: 'Ja 603–605' },
    { t: 'IgE bíður á mastfrumunni', x: 'IgE sest á FcεRI-viðtaka mastfrumna áður en vakinn kemur aftur. Ein fruma getur borið allt að hálfa milljón IgE. Nú er líkaminn næmur.', b: 'Gu 443; Ja 613' },
    { t: 'Vakinn tengir tvö IgE', x: 'Við næstu snertingu grípur sami vakinn í tvö IgE í einu og dregur viðtakana saman. Ensímin Lyn og Syk kveikja þá á boðum inn í frumuna.', b: 'Ja 613' },
    { t: 'Snemmviðbragð', x: 'Mastfruman tæmir kornin á sekúndum. Histamín víkkar æðar og gerir þær lekar, og nýmynduð leukótríen bætast við. Einkennin standa hæst eftir 5 til 30 mínútur og hjaðna á um klukkustund.', b: 'Ro 112; Ja 614, 615' },
    { t: 'Síðviðbragð', x: 'Boðefni kalla á rauðkyrninga og Th2-frumur úr blóðinu. Vefurinn bólgnar aftur eftir 2 til 8 klukkustundir og prótein rauðkyrninganna skemma þekjuna. Barksterar hemja þetta viðbragð en ekki snemmviðbragðið.', b: 'Ro 112, 113; Ja 616–618' },
  ],
  treg: [
    { t: 'Líkaminn lærir að þola', x: 'Oftast lætur ónæmiskerfið skaðlausan vaka í friði. Angafruman kveikir þá á bælifrumum (Treg) sem halda aftur af Th2-svarinu, og B-fruman gerir ekki IgE gegn birki.', b: 'Ja 604, 611' },
    { t: 'Viðtakarnir eru ekki tómir', x: 'IgE situr líka á mastfrumum þeirra sem hafa ekki ofnæmi. Það þekkir bara eitthvað annað en birki.', b: 'Ro 112; Ja 613' },
    { t: 'Ekkert til að grípa í', x: 'Birkivakinn rekur fram hjá. Án krossbindingar fer ekkert boð inn í frumuna.', b: 'Ja 613' },
    { t: 'Engin losun', x: 'Mastfruman heldur kornunum sínum og æðin helst þétt. Sama frjókornið, ekkert viðbragð.', b: 'Ja 604, 613' },
    { t: 'Ekkert síðviðbragð', x: 'Mastfruman sendi engin boð í byrjun, svo rauðkyrningar og Th2-frumur eru ekki kallaðar á staðinn.', b: 'Ro 112; Ja 616–618' },
  ],
}
export const LEIDIRNAR: Record<Rid, Texti & { n: string; d: string; a: string; e: string }> = {
  innondun: { n: 'Innöndun', t: 'Andað inn', d: 'Frjókorn, rykmaurar, kettir', x: 'Í nefi kemur kláði, hnerri og nefrennsli. Neðar í öndunarvegi dregst sléttur vöðvi berkjanna saman og slím hleðst upp. Það er ofnæmisastmi. Ensím úr rykmaurum klippir auk þess á þéttitengi þekjunnar.', b: 'Ja 602, 606, 620, 621', a: 'Vakinn kemur', e: 'Hreinsa loftið' },
  inntaka: { n: 'Inntaka', t: 'Borðað', d: 'Jarðhnetur, mjólk, egg, skelfiskur', x: 'Algengir fæðuvakar þola pepsínið í maganum. Mastfrumur í slímhúðinni valda uppköstum og niðurgangi. Fari vakinn í blóðið getur hann valdið ofsakláða í húð eða ofnæmislosti.', b: 'Ja 620, 624, 625', a: 'Vakinn kemur', e: 'Tæma þarminn' },
  hud: { n: 'Húð', t: 'Um húðina', d: 'Stungur, dýrahár, prikpróf', x: 'Vökvi lekur úr æðunum undir og lyftir húðinni í fölan þrota á nokkrum mínútum. Taugaviðbragð víkkar æðarnar í kring svo þar verður roði. Prikprófið byggir á þessu.', b: 'Ja 602, 618, 619; RD 233', a: 'Stinga', e: 'Láta jafna sig' },
  blod: { n: 'Blóðrás', t: 'Beint í blóðið', d: 'Lyf í æð, stungur, fæða sem frásogast hratt', x: 'Vakinn nær til mastfrumna um allan líkamann í einu. Æðar víkka og leka svo blóðþrýstingur fellur, og loftvegir þrengjast. Þetta er ofnæmislost og getur orðið lífshættulegt á mínútum.', b: 'Ja 602, 620, 621; Gu 280', a: 'Vakinn kemur', e: 'Aftur í hvíld' },
}
export const GERDIR: Record<Gerd, Texti & { n: string; hvad: string; daemi: string; timi: string }> = {
  I: { n: 'Strax', t: 'Gerð I: IgE og mastfrumur', hvad: 'IgE', x: 'Vakinn tengir IgE á mastfrumum, sem losa histamín og leukótríen. Einkennin koma á mínútum og síðviðbragð getur fylgt.', daemi: 'Frjókornaofnæmi, ofnæmisastmi, ofnæmislost', timi: '5 til 30 mínútur', b: 'Ro 110–113; Ja 613, 614' },
  II: { n: 'Mótefni á frumu', t: 'Gerð II: mótefni á frumunni sjálfri', hvad: 'IgG og IgM', x: 'Mótefni sest á frumu, til dæmis rautt blóðkorn með penisillíni á. Stórætur í milta grípa í mótefnið og éta frumuna. Mótefni geta líka kveikt á viðtaka eða lokað honum.', daemi: 'Blóðleysi af lyfjum, Graves-sjúkdómur, vöðvaslensfár', timi: 'Ræðst af mótefnunum', b: 'Ro 114, 115; Ja 628' },
  III: { n: 'Fléttur', t: 'Gerð III: fléttur í æðaveggnum', hvad: 'IgG í fléttum', x: 'Þegar vakinn er í ofgnótt myndast litlar mótefnafléttur sem setjast í æðar, nýru og liði. Þáttakerfið kallar á daufkyrninga, og ensím þeirra skemma vegginn.', daemi: 'Sermiveiki, bóndalunga, staðbundið Arthus-viðbragð', timi: 'Arthus-viðbragð 4 til 10 klst., sermiveiki um 10 dagar', b: 'Ro 116, 117; Ja 628–630' },
  IV: { n: 'T-frumur', t: 'Gerð IV: T-frumur, engin mótefni', hvad: 'T-frumur', x: 'Nikkel úr skartgrip breytir MHC-sameindum svo T-frumur þekkja þær sem framandi. Minnis-T-frumur þurfa að berast á staðinn og kalla á stórætur, og því kemur svarið ekki fyrr en eftir sólarhring eða meira.', daemi: 'Snertiofnæmi, berklapróf (Mantoux)', timi: '1 til 3 dagar', b: 'Ja 630–633; Ro 118, 119' },
}
