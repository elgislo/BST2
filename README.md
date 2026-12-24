# Líkaminn

Gagnvirk heimildarsíða í líffærafræði á íslensku. Þrívíður líkami er efnisyfirlitið og hver kafli er sérsvið.

- `src/heim` forsíðan, listi yfir kafla (`kaflar.ts`), æfingaspjöld og heimildalisti
- `src/svid` sameiginlegur rammi (`Leiksvid`, `Strigi`, `Merki`, `Nofn`, `Prof`, `Agnir`, `vefur`)
- Hver kafli á sína möppu: senur í `*Senur.tsx`, spurningar í `spurn*.ts`, efni í `gogn.ts`
- `src/upprifjun` safnar spurningum allra kafla í eitt próf
- `scripts` smíðar líkönin. `.py` skrárnar keyra í Blender: `blender -b -P scripts/build-fruma.py`

Teiknað eftir lýsingu bókarinnar, ekki mælt: leiðslukerfi hjartans, hjartalínuritið, frumuhimnan, frumurnar, vefirnir, húðin, eitlarnir og hermanirnar á blóðsykri, blóðþrýstingi, sýrustigi og þvagblöðru.

## Keyrsla

    npm.cmd install
    npm.cmd run dev  # þróun, opnar á http://localhost:5173 (eða tvísmelltu á Opna-sidu.cmd)
    npm.cmd run build    # tilbúin síða í dist/
    npm.cmd run thjappa  # þjappar líkönum úr likon/ í public/models/ eftir að þeim er breytt

## Heimildir

Hver fullyrðing vísar í blaðsíðu í kennslubókinni (Tortora, 11. útg.) eða í grein sem var staðfest í Scite.
Textinn er endursagður. Kennslubókin er varin höfundarrétti og hvorki texti né myndir úr henni fylgja verkefninu.

## Leyfi

- Líffæramódel: BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International. Einfölduð hér.
- Próteinbyggingar: RCSB Protein Data Bank og OPM. Færslurnar eru taldar upp á heimildasíðunni.
- Eigin líkön eru gerð í Blender og fylgja MIT-leyfi verkefnisins.
- Kóðasöfn: React, Vite, TypeScript, three.js, React Three Fiber og Drei, öll með opin leyfi.
- Letur: Schibsted Grotesk og Literata (SIL Open Font License).
