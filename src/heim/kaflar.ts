export interface Kaflaheiti { slod: string; nafn: string; x: string; hluti: string[] }
export const KAFLAR: { hopur: string; k: Kaflaheiti[] }[] = [
  { hopur: 'Líffæri og kerfi', k: [
    { slod: 'grunnur', nafn: 'Grunnurinn', x: 'Áttir, snið, líkamshol, samvægi og öldrun', hluti: [] },
    { slod: 'liffaerin', nafn: 'Líffærin', x: 'Lærðu nöfnin á öllum helstu líffærunum', hluti: [] },
    { slod: 'hjarta', nafn: 'Hjartað', x: 'Opnaðu það, fylgdu rafboðinu og fljúgðu með blóðinu', hluti: ['hjarta'] },
    { slod: 'blodras', nafn: 'Blóðrásin', x: 'Vertu blóðkorn og rataðu um æðarnar', hluti: ['aedar'] },
    { slod: 'blodid', nafn: 'Blóðið', x: 'Settu það í skilvindu, stöðvaðu blæðingu og gefðu blóð', hluti: ['aedar'] },
    { slod: 'hudin', nafn: 'Húðin', x: 'Lögin, kirtlarnir, neglur, húðlitur, sól, bruni og sár', hluti: [] },
    { slod: 'sogaedar', nafn: 'Sogæðar og eitlar', x: 'Fylgdu vessanum úr vefnum aftur í blóðið', hluti: ['hostarkirtill', 'milta'] },
    { slod: 'ondun', nafn: 'Öndunin', x: 'Andaðu, fylgdu loftinu og sjáðu hvað fer úrskeiðis', hluti: ['berkjur'] },
    { slod: 'taugar', nafn: 'Taugafruman', x: 'Sendu boð, opnaðu göngin og fylgdu boðefninu', hluti: ['heili'] },
    { slod: 'heili', nafn: 'Taugakerfið', x: 'Taktu heilann í sundur, flýðu hund og sláðu á hné', hluti: ['heili'] },
    { slod: 'melting', nafn: 'Meltingin', x: 'Sendu samloku alla leið í blóðið', hluti: ['magi', 'smatharmar', 'ristill', 'lifur'] },
    { slod: 'nyrun', nafn: 'Nýrun', x: 'Síaðu blóðið, stilltu þrýstinginn og fylltu blöðruna', hluti: ['nyru', 'thvagbladra'] },
    { slod: 'aexlun', nafn: 'Æxlunin', x: 'Frá sáðfrumu og eggi að fæðingu', hluti: ['eistu'] },
    { slod: 'bris', nafn: 'Brisið', x: 'Fylgdu brissafa og galli, stíflaðu rásina með gallsteini', hluti: ['bris'] },
    { slod: 'kirtlar', nafn: 'Hormónin', x: 'Veldu kirtil og fylgdu hormóninu á markstað', hluti: ['heiladingull', 'undirstuka', 'nyrnahettur', 'hostarkirtill', 'milta'] },
    { slod: 'hormon', nafn: 'Blóðsykurinn', x: 'Insúlín og glúkagon. Stýrðu brisinu í eina mínútu', hluti: ['bris'] },
    { slod: 'ensim', nafn: 'Ensím', x: 'Gefðu raunverulegum ensímum að borða', hluti: ['smatharmar', 'magi'] },
    { slod: 'varnir', nafn: 'B- og T-frumur', x: 'Hvernig þær þekkja óvininn', hluti: ['hostarkirtill', 'milta'] },
    { slod: 'jafnvaegi', nafn: 'Jafnvægið', x: 'Raskaðu blóðþrýstingi og sýrustigi og sjáðu líkamann svara', hluti: [] },
  ] },
  { hopur: 'Þegar eitthvað bregst', k: [
    { slod: 'sjukdomar', nafn: 'Sjúkdómar', x: 'Krabbamein, alnæmi, lungnabólga, Covid og ofnæmi', hluti: ['berkjur'] },
    { slod: 'lyf', nafn: 'Lyfin', x: 'Concerta, Elvanse, Zoloft, Íbúfen og krabbameinslyf', hluti: ['heili', 'magi'] },
    { slod: 'vimuefni', nafn: 'Vímuefnin', x: 'Hvað þau gera í líkamanum, skaðinn og fíknin', hluti: ['heili', 'hjarta'] },
  ] },
  { hopur: 'Frumur og vefir', k: [
    { slod: 'fruman', nafn: 'Fruman', x: 'Frumulíffærin og leið próteins frá geni og út', hluti: [] },
    { slod: 'himna', nafn: 'Frumuhimnan', x: 'Flæði, osmósa, dælan og blöðrur', hluti: [] },
    { slod: 'vefir', nafn: 'Vefirnir', x: 'Byggðu þekju, togaðu í bandvef og greindu sýni', hluti: [] },
    { slod: 'mitosa', nafn: 'Mítósa', x: 'Frumuskipting sem þú dregur áfram', hluti: [] },
    { slod: 'meiosa', nafn: 'Meiósa', x: 'Víxlaðu litningum og búðu til kynfrumur', hluti: [] },
  ] },
  { hopur: 'Upprifjun', k: [
    { slod: 'upprifjun', nafn: 'Prófundirbúningur', x: 'Stóra prófið, námsglósur, samanburður, tölur, hormónakort og orðasafn', hluti: [] },
    { slod: 'spjold', nafn: 'Æfingaspjöld', x: 'Dæmi þar sem þú tengir efnið saman', hluti: [] },
    { slod: 'heimildir', nafn: 'Heimildir', x: 'Bókin, greinar og líkön', hluti: [] },
  ] },
]
export const SLOD_LIFFAERIS: Record<string, string> = { hjarta: 'hjarta', bris: 'bris', hostarkirtill: 'sogaedar', milta: 'sogaedar', nyrnahettur: 'kirtlar', undirstuka: 'kirtlar', heiladingull: 'kirtlar', heilakongull: 'kirtlar', eistu: 'kirtlar', nyru: 'nyrun', thvagbladra: 'nyrun', berkjur: 'ondun', heili: 'heili', magi: 'melting', smatharmar: 'melting', ristill: 'melting', lifur: 'melting' }
