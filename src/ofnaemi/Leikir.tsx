import { useEffect, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Aed, L, lerp, Mast, Passa, useMjukt, useNet, useVef, type P3 } from './grunnur'
import { Berklingur, Hudsneid, THROTI } from './Leidir'

/* ================= Leikur 1: Greindu tilfellið ================= */
export type Prof = 'prik' | 'plastur' | 'ige' | 'othol' | 'ekkert'
const PROF: Record<Prof, { n: string; tim: string }> = {
  prik: { n: 'Húðprikpróf', tim: '15 mínútur' }, plastur: { n: 'Plástrapróf', tim: '48 klukkustundir' },
  ige: { n: 'Sértækt IgE í blóði', tim: 'Svar úr rannsóknastofu' }, othol: { n: 'Óþolspróf', tim: 'Mæling eftir máltíð' }, ekkert: { n: 'Ekkert þeirra', tim: '' },
}
interface Tilfelli { n: string; saga: string; svar: Prof; gerd: string; x: string; b?: string; r?: string[]; hud: 'throti' | 'exem' | 'ekkert' }
export const TILFELLI: Tilfelli[] = [
  { n: 'Eplið', saga: 'Kona með frjókornaofnæmi á vorin finnur kláða og dofa í vörum og gómi um leið og hún borðar hrátt epli. Eplakaka og eplasafi úr suðu gera ekkert.', svar: 'prik', gerd: 'Gerð I, krossofnæmi', x: 'Eplavakinn Mal d 1 er svo líkur birkivakanum að sama IgE grípur í báða. Prikpróf með fersku epli kallar fram þrota á fimmtán mínútum, því hér er IgE á mastfrumum að verki. Suðan eyðileggur formið sem IgE þekkir, og þess vegna er bakað epli í lagi.', b: 'Ja 618, 619, 621', r: ['ahammer17', 'bohle06'], hud: 'throti' },
  { n: 'Úrólin', saga: 'Maður fær kláða og rauð, flagnandi útbrot nákvæmlega þar sem ólin á úrinu liggur. Þau komu í ljós tveimur dögum eftir að hann fór að nota úrið.', svar: 'plastur', gerd: 'Gerð IV, snertiofnæmi', x: 'Hér eru engin mótefni að verki heldur T-frumur, svo prikpróf á fimmtán mínútum sýnir ekkert. Plásturinn situr á húðinni í tvo sólarhringa og þá fyrst sést exemið, því minnis-T-frumur þurfa að berast á staðinn og kalla á stórætur.', b: 'Ja 630–633; Ro 118, 119', hud: 'exem' },
  { n: 'Mjólkurglasið', saga: 'Unglingur fær uppþembu, garnagaul og niðurgang einni til tveimur klukkustundum eftir mjólkurglas. Engin útbrot, enginn þroti og aldrei andþyngsli.', svar: 'othol', gerd: 'Óþol, ekki ofnæmi', x: 'Ónæmiskerfið kemur hvergi nálægt. Laktasa vantar, svo mjólkursykurinn situr eftir, dregur til sín vatn og bakteríur í ristlinum gerja hann í gas. Húðpróf og IgE-mæling eru eðlileg og segja ekkert um óþol.', b: 'Ja 624; Ro 577, 579; Gu 804', hud: 'ekkert' },
  { n: 'Hnetan', saga: 'Barn fékk ofsakláða, þrota í vörum og andþyngsli tíu mínútum eftir að hafa borðað jarðhnetu og þurfti adrenalín. Foreldrarnir vilja vita hvað olli viðbragðinu.', svar: 'ige', gerd: 'Gerð I, bráðaofnæmi', x: 'Viðbragðið var lífshættulegt, svo það er ekki gert aftur til að staðfesta það. Mæling á sértæku IgE í blóði þarf enga snertingu við vakann. Prikpróf er líka notað, en mæling í blóði er öruggari leið strax eftir svona viðbragð.', b: 'Ja 618, 619, 624, 625', hud: 'ekkert' },
  { n: 'Sermið', saga: 'Maður fær hita, liðverki og útbrot níu dögum eftir að hafa fengið framandi mótefnasermi í æð. Hann hafði ekkert fundið fyrstu dagana.', svar: 'ekkert', gerd: 'Gerð III, sermiveiki', x: 'Hér eru það IgG-mótefni í fléttum með vakanum sem setjast í æðar, nýru og liði og kalla á daufkyrninga. Hvorki IgE-mæling né húðpróf ná utan um það. Tíminn sjálfur er vísbendingin: um tíu dagar, ekki mínútur og ekki tveir sólarhringar.', b: 'Ro 116, 117; Ja 628–630', hud: 'ekkert' },
]
/** Hvað sést í húðinni þegar þetta próf er gert á þessu tilfelli. */
const utkoma = (t: Tilfelli, p: Prof): 'throti' | 'exem' | 'ekkert' => p === 'prik' ? (t.hud === 'throti' || t.svar === 'ige' ? 'throti' : 'ekkert') : p === 'plastur' ? (t.hud === 'exem' ? 'exem' : 'ekkert') : 'ekkert'
const DOMUR = (t: Tilfelli, p: Prof) => p === t.svar ? `Rétt. ${t.gerd}.` : p === 'prik' ? (utkoma(t, p) === 'throti' ? 'Prófið er jákvætt en þetta var ekki besta leiðin hér.' : 'Ekkert gerist. Prikpróf finnur aðeins það sem IgE á mastfrumum svarar.') : p === 'plastur' ? (utkoma(t, p) === 'exem' ? 'Plásturinn sýnir viðbragðið.' : 'Ekkert kemur fram undir plástrinum eftir tvo sólarhringa.') : p === 'ige' ? 'IgE-mælingin segir ekki það sem þarf í þessu tilfelli.' : p === 'othol' ? 'Óþolspróf á ekki við hér.' : 'Eitt prófanna hefði svarað þessu.'

function Hudprof({ prof, stig, vidbragd }: { prof: Prof; stig: number; vidbragd: boolean }) {
  const o = useNet('ofnaemi'), T = useMjukt(stig, 0.7)
  const ut = useRef(0), K = useRef(0), E = useRef(0)
  const stal = useVef({ a: '#d8dde6', b: '#8a92a0', tid: 6, hryf: 0.01, gljai: 1 }), lim = useVef({ a: '#e8d8bc', b: '#b09a76', tid: 6, hryf: 0.02 }), holf = useVef({ a: '#c8ccd4', b: '#8a8e98', tid: 6, hryf: 0.02 })
  const nal = useRef<THREE.Group>(null), pl = useRef<THREE.Group>(null)
  useFrame(() => {
    const t = T.current; ut.current = t
    K.current = prof === 'prik' ? mjuk(0.45, 1, t) : 0
    E.current = prof === 'plastur' ? mjuk(0.5, 1, t) : 0
    if (nal.current) { nal.current.visible = prof === 'prik' && t < 0.82; nal.current.position.set(THROTI[0], 0.1 + 1.2 * (1 - mjuk(0, 0.3, t)) + 1.1 * mjuk(0.45, 0.72, t), THROTI[2]) }
    if (pl.current) { pl.current.visible = prof === 'plastur' && t < 0.9; pl.current.position.set(THROTI[0], 0.1 + 1.4 * (1 - mjuk(0, 0.3, t)) + 1.4 * mjuk(0.78, 0.9, t), THROTI[2]) }
  })
  const synir = prof === 'prik' || prof === 'plastur'
  return <Passa b={7.4} d={16}><group position={[0.5, 1.4, 0]} rotation={[0.24, -0.12, 0]} scale={1.12}>
    <Hudsneid k={() => K.current} rodi={() => Math.max(K.current * 0.8, E.current)} r={prof === 'plastur' ? 2.1 : 1.5} hattur={prof === 'plastur' ? 0.14 : 0.72} />
    <group ref={nal} scale={0.42}><mesh geometry={o.prik_nal} material={stal} raycast={() => null} /></group>
    <group ref={pl}><mesh geometry={o.plastur} material={lim} scale={0.5} raycast={() => null} /><mesh geometry={o.plastur_holf} material={holf} scale={0.5} position={[0, 0.03, 0]} raycast={() => null} /></group>
    {[[-0.35, -2.1, 0.2], [2.05, -2.25, 0.2]].map((p, i) => <Mast key={i} p={p as P3} k={0.19} losun={() => K.current} korn={40} />)}
    {/* Vökvi úr æðinni lyftir húðinni í þrota */}
    <Agnir n={90} litur={L.leki} ljos={0.4} r={0.045} f={(i, t, q) => { if (K.current < 0.12 || slembi(i, 611) > K.current) return false; const u = (slembi(i, 612) + t * 0.12) % 1; q.position.set(THROTI[0] + (slembi(i, 613) - 0.5) * 2.6, lerp(-2.8, -0.6, u), 0.25); q.scale.setScalar(Math.min(1, u * 7, (1 - u) * 4)) }} />
    {/* T-frumur safnast undir plásturinn */}
    <Agnir n={40} litur={L.th1} ljos={0.5} r={0.08} f={(i, t, q) => { if (E.current < 0.15 || slembi(i, 614) > E.current) return false; const u = (slembi(i, 615) + t * 0.08) % 1; q.position.set(THROTI[0] + (slembi(i, 616) - 0.5) * 3.2, lerp(-2.6, -0.45, u), 0.2 + 0.3 * slembi(i, 617)); q.scale.setScalar(Math.min(1, u * 6, (1 - u) * 4)) }} />
    {/* Merkin skiptast á eftir því hvar prófið er statt, því texti breytist ekki á hverjum ramma */}
    {synir && <Merki position={[THROTI[0] + 1.3, 0.5, THROTI[2]]} hlid={55} texti={prof === 'prik' ? 'Prikið' : 'Plásturinn á'} flokkur="lina fremst" breyta={(e) => { e.style.opacity = String(1 - mjuk(0.35, 0.6, ut.current)) }} />}
    {synir && <Merki position={[THROTI[0] + 1.3, 0.5, THROTI[2]]} hlid={55} texti={prof === 'prik' ? (vidbragd ? 'Fölur þroti, 15 mínútur' : 'Ekkert kemur fram á 15 mínútum') : vidbragd ? 'Exem, 48 klukkustundir' : 'Ekkert kemur fram á tveimur sólarhringum'} flokkur="lina fremst" breyta={(e) => { e.style.opacity = String(mjuk(prof === 'prik' ? 0.5 : 0.75, prof === 'prik' ? 0.7 : 0.92, ut.current)) }} />}
    {!synir && stig > 0 && <Merki position={[THROTI[0] + 1.3, 0.5, THROTI[2]]} hlid={55} texti="Ekkert gerist í húðinni" flokkur="lina fremst" />}
    <Merki position={[-2.6, -2.95, 0.3]} hlid={-40} texti="Æð í leðurhúð" flokkur="lina daufur" />
  </group></Passa>
}

export function useGreining() {
  const [i, setI] = useState(0), [valid, setValid] = useState<Prof | null>(null), [stig, setStig] = useState(0), [rett, setRett] = useState(0), [umf, setUmf] = useState(0)
  const t = TILFELLI[i]
  useEffect(() => { if (!valid) return; setStig(0); const a = setTimeout(() => setStig(1), 60); return () => clearTimeout(a) }, [valid, i, umf])
  const velja = (p: Prof) => { if (valid) return; setValid(p); if (p === t.svar) setRett((n) => n + 1) }
  const naest = () => { setValid(null); setStig(0); setI((k) => (k + 1) % TILFELLI.length); setUmf((u) => u + 1) }
  const blad = <><p className="talning">Tilfelli {i + 1} af {TILFELLI.length}, {rett} rétt</p><h2>{t.n}</h2>
    <Mal>{t.saga}</Mal>
    {valid ? <div aria-live="polite"><p className={`domur ${valid === t.svar ? 'rett' : 'rangt'}`}>{DOMUR(t, valid)}</p><Mal>{t.x} <H b={t.b} r={t.r} /></Mal>
      <p className="smatt">Rétt próf: {PROF[t.svar].n}{PROF[t.svar].tim && `, ${PROF[t.svar].tim.toLowerCase()}`}.</p>
      <div className="takkar"><button type="button" className="adal" onClick={naest}>Næsta tilfelli</button></div></div>
      : <><p className="smatt">Hvaða próf á við? Húðin sýnir það sem gerist.</p><div className="valkostir">{(Object.keys(PROF) as Prof[]).map((p) => <button key={p} type="button" onClick={() => velja(p)}>{PROF[p].n}{PROF[p].tim && ` (${PROF[p].tim})`}</button>)}</div></>}</>
  const nidri = <ol className="leidarkort">{TILFELLI.map((x, k) => <li key={x.n}><button type="button" aria-pressed={k === i} onClick={() => { setI(k); setValid(null); setStig(0); setUmf((u) => u + 1) }}>{x.n}</button></li>)}</ol>
  return { blad, nidri, sena: <Hudprof key={`${i}.${valid}.${umf}`} prof={valid ?? 'ekkert'} stig={stig} vidbragd={!!valid && utkoma(t, valid) !== 'ekkert'} />, lykill: `gr${i}${valid}`, lysing: `Húðsneið. ${t.saga}` }
}

/* ================= Leikur 2: Ofnæmislost í rauntíma ================= */
export type Stig = 'hvild' | 'lost' | 'h1' | 'beta' | 'adr'
interface Inngrip { n: string; t: string; x: string; b: string; m: [number, number, number] }
/** Mælarnir þrír: blóðþrýstingur, þéttleiki æðanna og loftflæði, 0 til 1. */
export const INNGRIP: Record<Stig, Inngrip> = {
  hvild: { n: 'Hvíld', t: 'Allt í jafnvægi', x: 'Æðarnar halda blóðinu inni, þrýstingurinn er eðlilegur og loftið kemst óhindrað niður í lungun.', b: 'Gu 280', m: [1, 1, 1] },
  lost: { n: 'Vakinn í blóðið', t: 'Ofnæmislost', x: 'Vakinn nær til mastfrumna um allan líkamann í einu. Histamín og leukótríen víkka æðarnar og gera þær lekar, svo vökvi fer úr blóðrásinni og þrýstingurinn fellur. Á sama tíma dregst sléttur vöðvi berkjanna saman.', b: 'Ja 620, 621; Gu 280', m: [0.34, 0.3, 0.32] },
  h1: { n: 'H1-blokki', t: 'Histamínið stöðvað, en bara histamínið', x: 'Lyfið situr á H1-viðtakanum svo kláði og roði minnka og æðin lekur minna. Leukótríen halda berkjunni þröngri og þrýstingurinn réttir sig varla við. H1-blokki einn og sér dugar ekki í ofnæmislosti.', b: 'Ja 626; Gu 444; RD 379', m: [0.46, 0.56, 0.36] },
  beta: { n: 'β2-lyf í innöndun', t: 'Berkjan opnast, æðarnar ekki', x: 'β2-viðtakar slaka á sléttum vöðva berkjanna og loftflæðið batnar. Lyfið berst í loftvegi og nær ekki að þrengja æðarnar aftur, svo blóðþrýstingurinn liggur áfram niðri.', b: 'RD 377, 379; Ja 626', m: [0.4, 0.34, 0.86] },
  adr: { n: 'Adrenalín í vöðva', t: 'Allir þrír mælarnir snúa við', x: 'α-viðtakar draga æðarnar saman svo þrýstingurinn hækkar og þelið þéttist. β-viðtakar opna berkjurnar, örva hjartað og draga úr frekari losun mastfrumna. Þess vegna er adrenalín fyrsta inngripið í ofnæmislosti, ekki ofnæmistöflur.', b: 'Ja 621, 625, 626; RD 234', m: [0.92, 0.9, 0.9] },
}
const MAELAR: [string, string][] = [['Blóðþrýstingur', '#ff6a6a'], ['Þéttar æðar', '#f0cf7a'], ['Loftflæði', '#7fd0ff']]

function Lostsena({ stig }: { stig: Stig }) {
  const m = INNGRIP[stig].m, bl = useMjukt(m[0], 0.9), le = useMjukt(m[1], 0.9), lo = useMjukt(m[2], 0.9)
  const his = useMjukt(stig === 'hvild' ? 0 : 1, 0.7)
  return <Passa b={11} d={18}><group position={[0, 0.2, 0]}>
    <group position={[-3.1, 1.5, 0]}><Berklingur p={[0, 0, 0]} op={() => lo.current} slim={() => (1 - lo.current) * 0.7} k={0.72} /></group>
    <Merki position={[-3.1, 3.5, 0.4]} hlid={0} texti={m[2] > 0.7 ? 'Berkjan opin' : 'Berkjan þröng'} flokkur="fremst" />
    <Aed y={-2.2} r={1} b={5.6} vidd={() => 0.55 + 0.5 * bl.current} bil={() => 1 - le.current} korn={70} />
    <Merki position={[-4.4, -2.2, 0.6]} hlid={-40} texti={m[1] > 0.7 ? 'Æðin heldur blóðinu' : 'Vökvi lekur út'} flokkur="lina fremst" />
    {/* Vökvinn sem fer úr blóðrásinni */}
    <Agnir n={120} litur={L.leki} ljos={0.4} r={0.05} f={(i, t, q) => { const k = 1 - le.current; if (k < 0.15 || slembi(i, 631) > k) return false; const u = (slembi(i, 632) + t * 0.22) % 1; q.position.set((slembi(i, 633) - 0.5) * 10.5, lerp(-2.2, -4.3, u), 0.3 * (slembi(i, 634) - 0.5)); q.scale.setScalar(Math.min(1, u * 7, (1 - u) * 4)) }} />
    {/* Histamín og leukótríen á ferð */}
    <Agnir n={90} litur={L.his} ljos={0.6} r={0.05} f={(i, t, q) => { if (slembi(i, 635) > his.current * 0.9) return false; const u = (slembi(i, 636) + t * 0.16) % 1; q.position.set(lerp(-5.4, 5.4, (slembi(i, 637) + t * 0.05) % 1), lerp(-1.6, 1.4, u), 0.4); q.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
    {[-1.2, 1.4].map((x, i) => <Mast key={i} p={[x, -0.3, 0.1]} k={0.2} losun={() => his.current} korn={40} />)}
    <Merki position={[2.6, 0.4, 0.5]} hlid={50} texti="Mastfrumur" flokkur="lina daufur" />
  </group></Passa>
}

export function useLost() {
  const [stig, setStig] = useState<Stig>('hvild'), [reynt, setReynt] = useState<Stig[]>([]), s = INNGRIP[stig]
  const velja = (x: Stig) => { setStig(x); if (x !== 'hvild' && x !== 'lost' && !reynt.includes(x)) setReynt([...reynt, x]) }
  const blad = <><p className="talning">{stig === 'hvild' ? 'Í hvíld' : `Inngrip reynd: ${reynt.length} af 3`}</p><h2>{s.t}</h2>
    <ul className="lykill">{MAELAR.map(([n, c], j) => <li key={n}><span className="doppa" style={{ background: c }} />{n}: {Math.round(s.m[j] * 100)}%</li>)}</ul>
    <Mal>{s.x} <H b={s.b} /></Mal>
    {stig === 'hvild' ? <div className="takkar"><button type="button" className="adal" onClick={() => velja('lost')}>Vakinn fer í blóðið</button></div>
      : <><p className="smatt">Prófaðu inngripin og sjáðu hvaða mælar hreyfast.</p>
        <div className="takkar" role="group" aria-label="Inngrip">{(['h1', 'beta', 'adr'] as Stig[]).map((x) => <button key={x} type="button" className={x === stig ? 'adal' : ''} onClick={() => velja(x)}>{INNGRIP[x].n}</button>)}
          <button type="button" onClick={() => velja('lost')}>Ekkert gefið</button><button type="button" onClick={() => { setStig('hvild'); setReynt([]) }}>Byrja aftur</button></div>
        {reynt.length === 3 && <p className="smatt">Aðeins adrenalín snýr öllum þremur mælunum við í einu. <a href="#/lyf/adrenalin">Sjá adrenalín í Lyfjunum</a>.</p>}</>}</>
  const nidri = <ol className="leidarkort maelarod">{MAELAR.map(([n, c], j) => <li key={n}><span className="maeling">{n}<span className="maelir"><span style={{ width: `${s.m[j] * 100}%`, background: c }} /></span></span></li>)}</ol>
  return { blad, nidri, sena: <Lostsena stig={stig} />, lykill: `lost${stig}`, lysing: `Berkja og æð í ofnæmislosti. ${s.x}` }
}
