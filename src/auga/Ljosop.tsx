import { useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Aed, ror, Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import { useMjukt, useVef, type P3 } from '../sjukdomar/Senur'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { MJO } from './Auga'
import './auga.css'
import { Framauga } from './Framauga'
import { tala } from './ljosfraedi'

type Syn = 'vodvar' | 'vidbragd'
type Skadi = 'enginn' | 'sjontaug' | 'taug3'
/** Þvermál sjáaldurs í mm. Mörkin eru 1,5 og 8 mm. */
const thvermal = (sef: number, drif: number) => Math.min(8, Math.max(1.5, 4.6 - 3.1 * sef + 3.4 * drif))
function Eitt({ sef, drif, sig, vodvar }: { sef: number; drif: number; sig: number; vodvar: boolean }) {
  const s = useMjukt(sef, 6), d = useMjukt(drif, 2.4), g = useMjukt(sig, 3), v = useMjukt(vodvar ? 1 : 0, 4)
  return <Framauga p={() => thvermal(s.current, d.current) / 2} sig={() => g.current} vodvar={() => v.current} drif={() => d.current} sef={() => s.current} />
}
const X = 3.75, HAEKK = (p: P3[]): P3[] => p.map(([x, y, z]) => [x, y + 3.4 * Math.max(0, (-z - 2.8) / 6.6), z]), EW: P3 = [0, 3.8, -9.4]
/** Leið ljósviðbragðsins: frá auga að forþekju í miðheila, þaðan báðum megin í kjarna III. taugar og til baka. Hægri hlið líkamans er vinstra megin á skjánum. */
const LEID = {
  inn: (h: number): P3[] => [[h * X, -0.2, -2.8], [h * 2.9, -0.4, -5], [h * 1.1, -0.2, -7.2], [h * 0.75, 0.9, -9.1]],
  kross: (h: number): P3[] => [[h * 0.75, 0.9, -9.1], [0, 1.35, -9.5], [-h * 0.75, 0.2, -9.3]],
  beint: (h: number): P3[] => [[h * 0.75, 0.9, -9.1], [h * 1.05, 0.55, -9.4], [h * 0.75, 0.2, -9.3]],
  ut: (h: number): P3[] => [[h * 0.75, 0.2, -9.3], [h * 1.7, -1.5, -7.2], [h * 3.6, -1.7, -4.7], [h * (X + 0.4), -1.1, -2.7]],
}
function Vasaljos({ hlid }: { hlid: number }) {
  const r = useRef<THREE.Group>(null), x = useMjukt(hlid * X, 6), st = useMjukt(hlid ? 1 : 0, 6), m = useMemo(() => new THREE.MeshBasicMaterial({ color: '#fff0b8', transparent: true, opacity: 0.16, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false }), [])
  useFrame(() => { if (r.current) { r.current.position.set(x.current, -2.6 - 2.5 * (1 - st.current), 6.4); r.current.visible = st.current > 0.03 } m.opacity = 0.16 * st.current })
  return <group ref={r} rotation={[-1.15, 0, 0]}>
    <mesh><cylinderGeometry args={[0.32, 0.32, 2, 32]} /><meshPhysicalMaterial color="#3a3f4c" roughness={0.35} metalness={0.7} /></mesh><mesh position={[0, 1.2, 0]}><cylinderGeometry args={[0.5, 0.34, 0.5, 32]} /><meshPhysicalMaterial color="#59606f" roughness={0.3} metalness={0.7} /></mesh><mesh position={[0, 1.46, 0]}><cylinderGeometry args={[0.44, 0.44, 0.02, 32]} /><meshBasicMaterial color="#fff6d8" toneMapped={false} /></mesh>
    <mesh position={[0, 3, 0]} material={m} renderOrder={12}><cylinderGeometry args={[1.25, 0.44, 3, 40, 1, true]} /></mesh>
  </group>
}
function Vidbragd({ ljos, skadi }: { ljos: number; skadi: Skadi }) {
  const S = (h: number) => (skadi !== 'enginn' && h === -1 ? skadi : ''), inn = ljos && S(ljos) !== 'sjontaug' ? 1 : 0, g = useMemo(() => Object.fromEntries([-1, 1].map((h) => [h, { inn: ror(HAEKK(LEID.inn(h)), 0.17, 50, 16), kross: ror(HAEKK(LEID.kross(h)), 0.09, 24, 10), beint: ror(HAEKK(LEID.beint(h)), 0.09, 20, 10), ut: ror(HAEKK(LEID.ut(h)), 0.11, 60, 14) }])), []), midh = useVef({ a: '#c8988a', b: '#96605a', tid: 1.6, hryf: 0.02, gegn: 0.42 }), hn = useVef({ a: '#ffd37a', b: '#c88a34', tid: 4, hryf: 0.01 })
  return <group>
    {[-1, 1].map((h) => { const sef = inn && S(h) !== 'taug3' ? 1 : 0, lok = S(h) === 'taug3'; return <group key={h}>
      <group position={[h * X, 0, 0]} rotation={[-0.4, 0, 0]}><Eitt sef={lok ? 0 : 0.18 + 0.72 * sef} drif={lok ? 0.5 : ljos ? 0.05 : 0.35} sig={lok ? 1.2 : 0} vodvar={false} /></group>
      <Aed geo={g[h].inn} litur="#e8c87a" dokk="#a8803c" ljos="#ffe08a" puls={ljos === h && S(h) !== 'sjontaug' ? 1.6 : 0} hradi={1.6} />
      <Aed geo={g[h].beint} litur="#e8b45a" ljos="#ffe08a" puls={ljos === h && inn ? 1.6 : 0} hradi={1.6} /><Aed geo={g[h].kross} litur="#e8b45a" ljos="#ffe08a" puls={ljos === h && inn ? 1.6 : 0} hradi={1.6} />
      <Aed geo={g[h].ut} litur="#d88a62" dokk="#8c4a34" ljos="#ffab7a" puls={inn && !lok ? 1.6 : 0} hradi={1.6} />
      <mesh position={[h * 3.6, -0.72, -4.7]} material={hn} scale={[0.34, 0.26, 0.34]}><sphereGeometry args={[1, 24, 18]} /></mesh>
      {S(h) && <mesh position={S(h) === 'sjontaug' ? [h * 3.05, 0.6, -4.7] : [h * 2.6, -0.06, -5.9]} rotation={[0, h * 0.45, 0]}><boxGeometry args={[0.7, 0.75, 0.1]} /><meshBasicMaterial color="#ff4a5a" transparent opacity={0.8} toneMapped={false} /></mesh>}
    </group> })}
    <mesh position={EW} material={midh} scale={[2.1, 1.5, 1.2]} renderOrder={4}><sphereGeometry args={[1, 48, 32]} /></mesh>
    <Vasaljos hlid={ljos} />
  </group>
}
const HORN: Record<Syn, Horn> = { vodvar: { fra: [1.2, 0.5, MJO ? 13 : 10.6], a: [0, MJO ? -1.3 : 0, 1.5] }, vidbragd: { fra: MJO ? [0, 12, 26] : [0, 11, 20.5], a: MJO ? [0, -2.6, -3] : [0.7, 0.4, -3] } }
export default function Ljosop({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['vodvar', 'vidbragd'] as const, 'vodvar')), [sef, setSef] = useState(0.35), [drif, setDrif] = useState(0.15), [innan, setInnan] = useState(true), [horner, setHorner] = useState(false), [ljos, setLjos] = useState(0), [skadi, setSkadi] = useState<Skadi>('enginn')
  const D = thvermal(sef, horner ? 0 : drif), sinnum = (D / 1.5) ** 2
  const dom = skadi === 'enginn' ? (ljos ? 'Bæði sjáöldrin þrengjast, þótt ljósið sé aðeins í öðru auganu. Boðin úr hvoru auga fara í kjarna beggja vegna í miðheilanum.' : 'Lýstu í annað augað og fylgstu með hinu. Svörin sýna hvort boðin stoppa á leiðinni inn í heilann eða út úr honum.')
    : skadi === 'sjontaug' ? (ljos === -1 ? 'Ekkert gerist í hvorugu auganu. Hægra augað nemur ljósið en boðin komast ekki til heilans.' : ljos === 1 ? 'Bæði þrengjast, líka það hægra. Leiðin út í vöðvann er heil, það er leiðin inn sem er rofin.' : 'Hægri sjóntaugin er rofin. Prófaðu ljósið á báðum megin og berðu saman.')
      : ljos ? 'Aðeins vinstra sjáaldrið þrengist, sama í hvort augað er lýst. Heilinn fær boðin en þau komast ekki út í hringvöðvann hægra megin.' : 'Hægri III. heilataug er rofin. Augnlokið sígur því sama taug lyftir því, og sjáaldrið er vítt.'
  const blad = <><Takkar merki="Sýn" kostir={[['vodvar', 'Vöðvarnir tveir'], ['vidbragd', 'Ljósviðbragðið']]} gildi={syn} velja={setSyn} />
    {syn === 'vodvar' ? <><h2>{horner ? 'Hvað ef driftaugin rofnar?' : `Sjáaldrið er ${tala(D)} mm`}</h2>
      <Mal>{horner ? 'Geislavöðvinn fær engin boð, svo sjáaldrið helst þröngt. Efra augnlokið sígur dálítið og sá helmingur andlitsins hættir að svitna, því driftaugar stjórna því líka. Þetta heitir Horner-heilkenni.' : 'Sjáaldrið stillir hve mikið ljós kemst inn, svo þú sjáir bæði í sól og rökkri. Lithimnan er gerð úr tveimur vöðvum sem toga hvor á móti öðrum. Hringvöðvinn þrengir opið og geislavöðvinn víkkar það.'} <H b={horner ? 'Gr 931' : 'Gu 602; Gr 950, 951'} /></Mal>
      <Sledi n="Seftaugar á hringvöðvann" v={sef} set={setSef} gildi={sef < 0.1 ? 'þögular' : sef > 0.75 ? 'á fullu' : 'virkar'} /><Sledi n="Driftaugar á geislavöðvann" v={horner ? 0 : drif} set={(x) => { setHorner(false); setDrif(x) }} gildi={horner ? 'rofnar' : drif < 0.1 ? 'þögular' : drif > 0.75 ? 'á fullu' : 'virkar'} />
      <div className="takkar"><button type="button" className="adal" aria-pressed={innan} onClick={() => setInnan(!innan)}>{innan ? 'Sýna yfirborðið' : 'Sýna vöðvana'}</button><button type="button" aria-pressed={horner} onClick={() => setHorner(!horner)}>{horner ? 'Laga driftaugina' : 'Hvað ef driftaugin rofnar?'}</button></div>
      <Mal className="smatt">{sinnum < 1.15 ? 'Þrengra verður það ekki.' : `Nú kemst um ${tala(sinnum, 0)} sinnum meira ljós inn en þegar opið er þrengst.`} Milli minnsta og stærsta ops munar um 30-földu. <H b="Gu 602, 632" /></Mal>
      <Mal className="smatt">Seftaugaboðin berast með III. heilataug og verka á múskarínviðtaka. Driftaugaboðin koma frá efsta hluta brjóstmænu og verka á alfa-1 viðtaka. <H b="Gr 944, 946; GG 178" /></Mal></>
      : <><h2>{skadi !== 'enginn' ? `Hvað ef ${skadi === 'sjontaug' ? 'hægri sjóntaugin' : 'hægri III. heilataugin'} rofnar?` : ljos ? `Ljós í ${ljos < 0 ? 'hægra' : 'vinstra'} auga` : 'Tvö augu, ein ákvörðun'}</h2><Mal>{dom} <H b="Gu 632; Gr 938, 946" r={['hall18']} /></Mal>
        <Takkar merki="Vasaljós" kostir={[['-1', 'Hægra auga'], ['1', 'Vinstra auga'], ['0', 'Slökkva']]} gildi={String(ljos)} velja={(x) => setLjos(+x)} />
        <div className="takkar">{skadi !== 'enginn' && <button type="button" onClick={() => { setSkadi('enginn'); setLjos(0) }}>Laga taugina</button>}{([['sjontaug', 'Hvað ef hægri sjóntaugin rofnar?'], ['taug3', 'Hvað ef hægri III. taugin rofnar?']] as [Skadi, string][]).filter(([k]) => k !== skadi).map(([k, n]) => <button key={k} type="button" onClick={() => { setSkadi(k); setLjos(-1) }}>{n}</button>)}</div>
        <Mal className="smatt">Nokkrar hnoðfrumur í sjónhimnunni nema ljós sjálfar með litarefninu melanópsíni. Þær halda sjáaldrinu þröngu í langvarandi birtu og stilla líkamsklukkuna. <H b="Gu 632" r={['markwell10']} /></Mal></>}</>
  return <Leiksvid {...ramma} lykill={`${syn}${horner}${skadi}${ljos}`} blad={blad}>
    <Strigi horn={HORN[syn]} hlidrun={0.13} min={3} max={50} lysing="Lithimnan og sjáaldrið framan frá">
      {syn === 'vodvar' ? <><Eitt sef={sef} drif={horner ? 0 : drif} sig={horner ? 0.42 : 0} vodvar={innan} />{innan && <><Merki position={[0.62, -0.5, 2.6]} hlid={70} texti="Hringvöðvi" flokkur="lina" /><Merki position={[1.25, 0.35, 2.55]} hlid={70} texti="Geislavöðvi" flokkur="lina" /></>}</>
        : <><Vidbragd ljos={ljos} skadi={skadi} /><Merki position={[0, 5.6, -9.4]} texti="Miðheili" flokkur="daufur" /><Merki position={[2.2, 1.3, -6]} hlid={90} texti="Sjóntaug" flokkur="lina" /></>}
    </Strigi>
  </Leiksvid>
}

/* Senurnar eru líka notaðar í símaútgáfunni, src/simi. */
export { Eitt, HAEKK, HORN as LJOSOPSHORN, LEID as VIDBRAGDSLEID, thvermal, Vidbragd }
