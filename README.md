# Líkaminn

Gagnvirk heimildarsíða í líffærafræði á íslensku. Þrívíður líkami er efnisyfirlitið og hver kafli er sérsvið.

- `src/heim` forsíðan og listi yfir kafla (`kaflar.ts`)
- `src/hjarta`, `src/blodras`, `src/fruman` þrívíddarkaflarnir
- `src/svid` sameiginlegur rammi fyrir nýja kafla (`Leiksvid`, `Strigi`, `Merki`)
- `src/sections` lestrarkaflarnir

Teiknað eftir lýsingu bókarinnar, ekki mælt: leiðslukerfi hjartans, hjartalínuritið, rúmmálsferill hvolfanna, háræðin, frumuhimnan og mítósan.

## Keyrsla

    npm.cmd install
    npm.cmd run dev  # þróun, opnar á http://localhost:5173 (eða tvísmelltu á Opna-sidu.cmd)
    npm.cmd run build    # tilbúin síða í dist/

## Heimildir

Hver fullyrðing vísar í blaðsíðu í kennslubókinni (Tortora, 11. útg.) eða í grein sem var staðfest í Scite.
Textinn er endursagður. Kennslubókin er varin höfundarrétti og hvorki texti né myndir úr henni fylgja verkefninu.

## Leyfi

- Líffæramódel: BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International. Einfölduð hér.
- Prótínbyggingar: RCSB Protein Data Bank (4INS, 1GCN, 1TRN).
- Kóðasöfn: React, Vite, TypeScript, three.js, React Three Fiber, Drei og 3Dmol.js, öll með opin leyfi.
- Letur: Schibsted Grotesk og Literata (SIL Open Font License).
