# Líkaminn

Gagnvirk heimildarsíða í líffærafræði á íslensku. Þrívíður líkami er efnisyfirlitið og hver kafli er sérsvið.

- `src/forsida` forsíðan. Fliparnir efst eru Grunnurinn, Fruman, Heilinn, Líffæri og Stoðkerfi. `skipan.ts` segir í hvaða flipa og flokki hver kafli er
- `src/heim` þrívíði líkaminn (`Kroppur.tsx`), listi yfir kafla (`kaflar.ts`) og heimildalisti
- `src/svid` sameiginlegur rammi (`Leiksvid`, `Strigi`, `Merki`, `Nofn`, `Prof`, `Agnir`, `vefur`)
- Hver kafli á sína möppu: senur í `*Senur.tsx`, spurningar í `spurn*.ts`, efni í `gogn.ts`
- `src/upprifjun` safnar spurningum allra kafla í eitt próf
- `scripts` smíðar líkönin. `.py` skrárnar keyra í Blender: `blender -b -P scripts/build-fruma.py`

Teiknað eftir lýsingu bókarinnar, ekki mælt: leiðslukerfi hjartans, hjartalínuritið, frumuhimnan, frumurnar, vefirnir, húðin, eitlarnir, mænan og himnur hennar, leiðir heilatauganna, húðgeirarnir og hermanirnar á blóðsykri, blóðþrýstingi, sýrustigi og þvagblöðru.

Ef ekkert íslenskt heiti fannst á líkamshluta stendur enska heitið á síðunni. Engin nýyrði eru búin til.

## Keyrsla

    npm.cmd install
    npm.cmd run dev  # þróun, opnar á http://localhost:5173 (eða tvísmelltu á Opna-sidu.cmd)
    npm.cmd run build    # tilbúin síða í dist/
    npm.cmd run thjappa -- <nafn>  # þjappar líkani úr likon/ í public/models/ eftir að því er breytt

## Heimildir

Hver fullyrðing vísar í blaðsíðu í kennslubókinni (Tortora, 11. útg.) eða í grein sem var staðfest í Scite.
Textinn er endursagður. Kennslubókin er varin höfundarrétti og hvorki texti né myndir úr henni fylgja verkefninu.

## Leyfi

© 2026 höfundur BST2. Þú mátt nota, breyta og deila síðunni ókeypis og geta höfundar. **Bannað er að selja hana eða nota í atvinnuskyni.** Nánar í [LICENSE](LICENSE).

- Kóði: [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0).
- Námstexti, spurningar, námsglósur og eigin líkön: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).

Efni frá öðrum heldur sínu leyfi:

- Líffæramódel: BodyParts3D, © The Database Center for Life Science licensed under [CC Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). Einfölduð hér. Þaðan koma `aedar`, `atlas`, `auga`, `bris`, `eyru`, `heili`, `hjarta`, `hne`, `hofud`, `karl`, `liffaeri`, `lifur`, `likami`, `ondun`, `sjonbraut`, `stod-armur`, `stod-bein`, `stod-fotur`, `stod-heim`, `stod-hond`, `stod-hryggur`, `stod-kupa`, `stod-leggur`, `stod-oxl`, `stod-rif`, `stod-vodvar`, `tharmar` og `vefir`, og `folk`, `holin`, `loft`, `snid` og `sogaedar` eru reiknuð út frá þeim. Lögun magans og skeifugarnarinnar í kaflanum um magann (`src/magi/form.json` og `skeif.json`) er líka reiknuð út frá þeim og breytt, og sömuleiðis lega þarmanna í kaflanum um þarmana (`src/tharmar/leid.json`). Í `eyra` er bara ytra eyrað þaðan, með þéttara og mýkra yfirborði. Í `utkirtlar` er allt þaðan og breytt nema vangakirtillinn og tyggjavöðvinn, sem eru mótaðir hér. `brjost` er mótað hér. `munnsnid`, `barkakyli` og `tennur` eru reiknuð út frá þeim, breytt og mýkt, og sumt í `munnsnid` er mótað hér: slímhúðin í nefi, munni og koki, varirnar og raddböndin. `tonn` og `raddop` eru mótuð hér. `nef` er húðin á nefinu, skorin úr höfðinu og mýkt. Í `nefsnid` og `nefskutar` er húðin þaðan, í `nefskutar` líka táragöngin, og í `nefytra` brjóskið og nefbeinin, öll breytt, en nefholið, nefskeljarnar, slímhúðin, skútarnir og miðsnesið eru mótuð hér. `nefthver` er mótað hér eftir málum sem voru lesin af sneiðum úr BodyParts3D. Lega botnlangans (`src/botnlangi/form.ts`) og þversniðið í gegnum hann eru reiknuð hér. `geirar` (lungnageirar og fleiðra), `lungnaaedar` og lungnablöðin í `ondun` eru reiknuð út frá þeim og breytt. `lungnablodra` og `ondunarhimna` eru mótuð hér. `hryggjarsula` og lega mænuganganna (`src/maena/gongin.json`) eru reiknuð út frá þeim og einfölduð. Mænan, taugarnar, himnurnar og húðgeirarnir í `src/maena` eru reiknuð í kóða hér. Í `stod-heim` eru breiði bakvöðvinn, neðsti hluti sjalvöðvans, tyggivöðvinn og gagnaugavöðvinn mótaðir hér ofan á beinagrindina.
- Próteinbyggingar: RCSB Protein Data Bank (CC0). Lega í himnu: OPM, Lomize o.fl. (2006), [doi 10.1093/bioinformatics/btk023](https://doi.org/10.1093/bioinformatics/btk023), © The Regents of the University of Michigan. [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Gögnunum var breytt: hlutar valdir úr, þeim snúið og lögunin einfölduð. Færslurnar eru taldar upp á heimildasíðunni.
- Kóðasöfn: React, Vite, TypeScript, three.js, React Three Fiber og Drei, öll með opin leyfi.
- Letur: Schibsted Grotesk og Literata (SIL Open Font License).
