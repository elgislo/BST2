import { Suspense, useEffect, useMemo, useRef, useState, type PointerEvent, type ReactNode, type RefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../../components/Mal'
import { H } from '../../components/Smatt'
import { Kafa } from '../../heilinn/Kafa'
import { Ljomi, SKERPA } from '../../hjarta/Ljomi'
import type { Rammi } from '../../lifur/efni'
import { setjaFellt } from '../../svid/Blad'
import { Klukkan } from '../../svid/hradi'
import { stokkva } from '../../svid/leid'
import { Leiksvid } from '../../svid/Leiksvid'
import { useNytt } from '../../svid/Simi'
import { Kirtill } from './EggKirtill'
import { kalla, kla, Lokarit, Maelar, Rit, Skyring, type Reitir } from './EggMaelar'
import { Legid, Leidari, Proghond } from './EggSlima'
import { Eggjastokkurinn } from './EggStokkur'
import { byrja, FLUG, halda, mj, nytt, skref, TOPPTIMI, type Egg, type Lok } from './egg-likan'
import { bakefni, FOV, nystada, stadur, TAN, utlit, vinnur, type Stada, type Utlit } from './egg-svid'
import './egg.css'

const ROLEGT = matchMedia('(prefers-reduced-motion: reduce)')
type Bod = 'bid' | 'oll' | 'eitt' | 'hatt' | 'lh' | 'toppur' | 'laust' | 'pro' | 'dvin' | 'blaed'
/** Síminn sýnir aðeins fyrirsögnina og fyrstu setninguna. */
const BOD: Record<Exclude<Bod, 'bid'>, string[]> = {
  oll: ['Þú ert FSH', 'Haltu niðri og dældu.', 'Nú vaxa öll eggbúin sem fá nóg.'],
  eitt: ['Eitt tekur forystuna', 'Haltu FSH í græna beltinu.', 'Þá vex aðeins það stærsta og hin dragast aftur úr. Estrógen og inhibín setjast á heiladingulinn og dælan verður stífari.'],
  hatt: ['Estrógenið er orðið hátt', 'Haltu því uppi í einn og hálfan dag.', 'Hringurinn utan um heiladingulinn sýnir hve lengi það hefur verið nógu hátt.'],
  lh: ['Nú ertu LH!', 'Haltu niðri, slepptu á gullna bilinu.', 'Estrógenið heldur ekki lengur aftur af heiladinglinum heldur ýtir undir hann. Komdu LH upp í sexfalt.'],
  toppur: ['LH-toppurinn', 'Um 16 klukkustundir í egglos.', 'Hjúpurinn um eggbúið veikist og vökvi safnast í það.'],
  laust: ['Eggið er laust!', 'Kögrið á eggjaleiðaranum tekur við því.'],
  pro: ['Nú ertu prógesterón', 'Strjúktu yfir slímuna, fylltu kirtlana.', 'Tóma eggbúið er orðið að gulbúi og það losar þig út í blóðið.'],
  dvin: ['Gulbúið slokknar', 'Enginn fósturvísir kom. Þetta á að gerast.', 'Án boða frá fósturvísi endist gulbúið í um 12 daga.'],
  blaed: ['Blæðingar byrja', 'Prógesterónið er fallið og slíman losnar.', 'Ekkert heldur lengur aftur af heiladinglinum og hann losar aftur meira FSH.'],
}
const hvada = (e: Egg): Bod => {
  const q = e.d - e.dEgglos
  if (e.fasi === 'fsh') return e.hatt > 0.05 ? 'hatt' : e.forysta >= 0 ? 'eitt' : 'oll'
  if (e.fasi === 'gul') return q < 8.6 ? 'pro' : q < 14 ? 'dvin' : 'blaed'
  if (e.fasi === 'lok') return e.lok === 'lagt' ? (e.forysta < 0 ? 'oll' : 'eitt') : e.lok === 'veikur' ? 'lh' : 'blaed'
  return e.fasi === 'egglos' ? 'laust' : e.fasi
}

/** Rekur hermunina áfram og breytir atvikum í kipp, blossa og upphrópanir. Er á undan öllu öðru í hverjum ramma. */
function Stjorn({ L, lyklar, ord, onBod, onLok }: { L: Stada; lyklar: RefObject<Set<string>>; ord: RefObject<HTMLParagraphElement | null>; onBod: (b: Bod) => void; onLok: (l: Lok) => void }) {
  const bod = useRef<Bod>('bid')
  useFrame((_, dt0) => {
    const e = L.e, dt = Math.min(dt0, 0.1), k = lyklar.current; L.t += dt; L.hoggT += dt
    if (e.fasi === 'gul') { const x = (k.has('ArrowRight') || k.has('d') ? 1 : 0) - (k.has('ArrowLeft') || k.has('a') ? 1 : 0); if (x) L.bendMark = THREE.MathUtils.clamp(L.bendMark + (x * dt * (L.bil[1] - L.bil[0])) / 0.9, L.bil[0], L.bil[1]) }
    for (let r = dt; r > 0; r -= 1 / 60) skref(e, Math.min(r, 1 / 60))
    L.atvik = e.atvik; e.atvik = []; L.skjalfti *= Math.exp(-dt * 5); L.blossi *= Math.exp(-dt * 3.5)
    if (e.fasi === 'toppur') L.skjalfti = Math.max(L.skjalfti, 0.35 * mj(0.5, 1, e.tf / TOPPTIMI))
    for (const a of L.atvik) {
      const o = ord.current
      if (a.t === 'forysta') kalla(o, 'Þetta er komið lengst!')
      else if (a.t === 'throskad') kalla(o, 'Nógu mikið estrógen!', 'est')
      else if (a.t === 'snyst') { kalla(o, 'Nú snýst allt við!', 'lh'); L.blossi = 1; L.skjalfti = 0.8 }
      else if (a.t === 'hogg') { L.hoggT = 0; L.hoggG = a.g ?? 0; L.skjalfti = 0.25 + 0.75 * L.hoggG; if (L.hoggG === 1) { kalla(o, 'Í mark!', 'gull'); L.blossi = Math.max(L.blossi, 0.4) } else kalla(o, L.hoggG === 0.2 ? 'Of seint' : 'Of snemmt', 'dauft') }
      else if (a.t === 'springur') { L.skjalfti = 1.2; L.blossi = 0.9 } else if (a.t === 'gripid') kalla(o, e.egg > 1 ? `${e.egg} egg losnuðu` : 'Gripið!', 'gull')
      else if (a.t === 'lok') onLok(e.lok!)
    }
    const nu = hvada(e); if (nu !== bod.current) { bod.current = nu; onBod(nu) }
  }, -2)
  return null
}
/** Myndavélin fer nær þegar eggbúið er að springa og eltir eggið. */
function Myndavel({ L }: { L: Stada }) {
  const { camera, size } = useThree(), s = useRef({ x: 0, y: 0, z: 1, byrjad: false }), v = useMemo(() => new THREE.Vector3(), []), w = useMemo(() => new THREE.Vector3(), [])
  useFrame((_, dt) => {
    const e = L.e, u = L.u, q = s.current; let x = 0, y = 0, z = 1, k = 2.2; stadur(u, e, vinnur(e), v)
    if (e.fasi === 'lh') { x = (u.kir[0] + v.x) * 0.28; y = u.simi ? 0.2 : 0.35; z = u.simi ? 1.03 : 1.08 }
    else if (e.fasi === 'toppur') { x = v.x * 0.6 + L.mynni.x * 0.4; y = v.y * 0.6 + L.mynni.y * 0.4 + (u.simi ? 0 : 0.2); z = 1.15 + (u.simi ? 0.3 : 0.38) * mj(0, 1, e.tf / TOPPTIMI) }
    else if (e.fasi === 'egglos') { w.copy(L.egg).lerp(L.mynni, 0.45); x = w.x; y = w.y; z = (u.simi ? 1.35 : 1.48) - 0.25 * mj(FLUG - 1, FLUG, e.tf); k = 3 }
    else if (e.fasi === 'gul') { x = u.simi ? 0 : 0.75; y = u.simi ? 0 : -0.25; z = u.simi ? 1 : 1.06; k = 1.6 }
    if (ROLEGT.matches) { x = y = 0; z = 1 }
    const m = q.byrjad ? 1 - Math.exp(-dt * k) : 1; q.byrjad = true; q.x += (x - q.x) * m; q.y += (y - q.y) * m; q.z += (z - q.z) * m
    const D = size.height / u.lp / (2 * TAN) / q.z, h = ROLEGT.matches ? 0 : L.skjalfti * 0.05
    camera.position.set(q.x + u.cx / q.z + h * Math.sin(L.t * 61), q.y + u.cy / q.z + h * Math.cos(L.t * 53), D); camera.rotation.set(0, 0, 0); camera.updateMatrixWorld()
  }, -1)
  return null
}
function Bakgrunnur({ L }: { L: Stada }) {
  const { m, u } = useMemo(bakefni, []), litir = useMemo(() => ({ fsh: new THREE.Color('#6d2a52'), lh: new THREE.Color('#2c4a92'), gul: new THREE.Color('#8a4a2a'), blaed: new THREE.Color('#7a2236') }), [])
  useFrame((_, dt) => { const e = L.e, f = e.fasi; u.t.value += dt; u.m.value.set(L.u.simi ? 0 : -1.4, L.u.simi ? 1 : 0); u.h.value.lerp(f === 'lh' || f === 'toppur' ? litir.lh : f === 'gul' ? (e.blaedir > 0.1 ? litir.blaed : litir.gul) : litir.fsh, 1 - Math.exp(-dt * 2)); u.b.value = ROLEGT.matches ? 0 : L.blossi * 0.5 })
  return <mesh material={m} position={[0, 0, -5]} raycast={() => null}><planeGeometry args={[60, 40]} /></mesh>
}

const KAFA: [string, ReactNode][] = [
  ['Hvers vegna nær bara eitt eggbú alla leið?', <>Í hverjum hring fara 6 til 12 eggbú að vaxa. Estrógen úr því sem vex hraðast heldur aftur af losun FSH. Það eggbú er orðið svo næmt fyrir FSH að það vex áfram þótt lítið sé eftir, en hin fá ekki nóg og rýrna. Þetta er líkleg skýring en ekki sönnuð. Inhibín frá eggbúum í vexti hjálpar til. Það hemur FSH og í minna mæli LH. <H b="Gu 989, 990; 551, 553" /></>],
  ['Hvernig getur estrógen bæði hamið og ýtt undir?', <>Lítið estrógen hemur FSH og LH. Haldist það yfir um 150 til 200 pg/ml í um 36 klukkustundir snúast áhrifin við í stuttan tíma og heiladingullinn losar mikið LH. Ekki er vitað að fullu hvers vegna. Eftir egglos koma estrógen, prógesterón og inhibín úr gulbúinu. Saman halda þau FSH og LH niðri þar til gulbúið slokknar. <H b="Gu 990, 991, 997, 998; GG 1167" /></>],
  ['Hvað gerir LH við eggbúið?', <>LH sex- til tífaldast og nær hámarki um 16 klukkustundum fyrir egglos. FSH tvö- til þrefaldast um leið. Ensím veikja hjúpinn og eggbúið bólgnar af vökva. Lítill blettur á yfirborðinu bungar út og eftir um hálftíma seytlar vökvi þar í gegn. Um tveimur mínútum síðar rifnar gat og eggið berst út. <H b="Gu 990" /></>],
  ['Hvað gerir prógesterón við slímuna?', <>Fyrir egglos lætur estrógen slímuna vaxa upp aftur. Eftir egglos tekur prógesterón við og hún þykknar úr 3 til 5 mm í 5 til 6 mm á um viku. Kirtlarnir hlykkjast og fyllast, æðarnar vindast upp og frumurnar safna fitu og glýkógeni. Allt er þetta næring handa fósturvísi sem gæti komið. <H b="Gu 995" /></>],
  ['Hvers vegna byrja blæðingar?', <>Án boða frá fósturvísi rýrnar gulbúið um 12 dögum eftir egglos. Boðin eru hormónið hCG. Það líkist LH og heldur lífi í gulbúinu ef þungun verður. Þá falla estrógen og prógesterón, æðarnar í slímunni dragast saman og ytri lögin deyja og losna. Venjulega fara um 40 ml af blóði og 35 ml af öðrum vökva. <H b="Gu 991, 995, 996; 553" /></>],
  ['Hverju er sleppt í leiknum?', <>Hringurinn er 28 dagar að meðaltali en getur verið 20 til 45. Eggið lifir ekki nema um sólarhring eftir egglos ef það frjóvgast ekki. GnRH úr undirstúkunni stýrir FSH og LH og kemur í púlsum, en hér rennur FSH jafnt á meðan þú heldur. LH hjálpar eggbúinu líka að vaxa fyrir toppinn. Estrógen og prógesterón berast með blóðinu um æðarnar í alla slímuna í einu. Þau falla ekki ofan á hana og koma ekki undan hendi. Styrkur hormónanna, græna beltið og tíminn sem þú færð eru valin fyrir leikinn. <H b="Gu 988, 989, 990, 996, 1000" /></>],
]
const LEIDIR: [string, string][] = [['Tíðahringurinn', '/aexlun/hringur'], ['Eggið og frjóvgunin', '/aexlun/egg'], ['Getnaðarvarnir', '/aexlun/varnir']]
const TALA = ['', '', 'Tvö', 'Þrjú', 'Fjögur', 'Fimm', 'Sex', 'Sjö', 'Átta']

function Lokablad({ e, aftur }: { e: Egg; aftur: () => void }) {
  const l = e.lok!, pr = Math.round(e.tilbuin * 100), engin = !e.bu.some((b) => !b.visnar)
  return <>
    <h2>{l === 'sigur' ? 'Eitt egg, alla leið út' : l === 'lagt' ? 'Estrógenið var ekki nógu hátt nógu lengi' : l === 'veikur' ? 'LH-toppurinn var of lágur' : l === 'morg' ? `${TALA[e.egg]} egg í stað eins` : 'Eggið losnaði en slíman var ekki tilbúin'}</h2>
    <Mal>{l === 'sigur' ? <>Egglos varð á degi {Math.round(e.dEgglos)} og slíman náði {Math.round(e.mmMest)} mm. Enginn fósturvísir kom, svo gulbúið slokknaði og blæðingar byrjuðu. Þannig endar hringurinn þegar ekki verður þungun. <H b="Gu 990, 991, 995" /></>
      : l === 'lagt' ? <>{engin ? 'Eggbúin fengu of lítið FSH og hættu öll að vaxa.' : 'Stærsta eggbúið fékk of lítið FSH til að halda estrógeninu uppi í einn og hálfan dag.'} Þess vegna kom enginn LH-toppur og ekkert egg losnaði. <H b="Gu 990, 997, 998; GG 1167" /></>
        : l === 'veikur' ? <>LH fór hæst í {kla(Math.floor(e.lhTopp * 10) / 10)}-falt en þurfti hér að ná sexföldu. Ef toppurinn er ekki nógu hár verður ekkert egglos, ekkert gulbú myndast og nær ekkert prógesterón. Þannig eru fyrstu hringirnir á kynþroskaskeiðinu oftast. <H b="Gu 990, 998" /></>
          : l === 'morg' ? <>FSH var of hátt of lengi og fleiri en eitt eggbú náði fullum þroska. Venjulega fellur FSH í tæka tíð og hin rýrna. Þegar kynstýrihormón eins og FSH eru gefin sem lyf aukast líkur á fleirburum. <H b="Gu 990; GG 1843" /></>
            : <>Kirtlarnir í slímunni fylltust aðeins að {pr}%. Það er prógesterón frá gulbúinu sem undirbýr slímuna fyrir fósturvísi. <H b="Gu 994, 995" /></>}</Mal>
    <div className="takkar"><button type="button" className="adal" onClick={aftur}>{l === 'sigur' ? 'Nýr hringur' : 'Reyna aftur'}</button></div>
    <Lokarit e={e} />
    <Kafa sp={KAFA} />
    <div className="takkar eggleidir">{LEIDIR.map(([n, s]) => <button key={s} type="button" onClick={() => stokkva(s)}>{n}</button>)}</div>
  </>
}
const useStaerd = () => { const [s, setS] = useState(() => [innerWidth, innerHeight]); useEffect(() => { const f = () => setS([innerWidth, innerHeight]); addEventListener('resize', f); return () => removeEventListener('resize', f) }, []); return s }

export default function Eggid({ ramma }: { ramma: Rammi }) {
  const [umferd, setUmferd] = useState(0), [bod, setBod] = useState<Bod>('bid'), [lok, setLok] = useState<Lok | null>(null), [opid, setOpid] = useState(false), ny = useNytt(), [w, h] = useStaerd(), u: Utlit = useMemo(() => utlit(w, h), [w, h])
  const L = useMemo(() => nystada(nytt(1 + Math.floor(Math.random() * 1e6)), utlit(innerWidth, innerHeight)), [umferd]); L.u = u
  const lyklar = useRef(new Set<string>()), R: Reitir = { rit: useRef(null), dag: useRef(null), maelir: useRef(null), flis: useRef(null), hring: useRef(null), ord: useRef(null) }
  const hefja = () => { byrja(L.e); if (ny) setjaFellt(true) }, aftur = () => { setLok(null); setOpid(false); setBod('bid'); setUmferd((n) => n + 1) }
  useEffect(() => { if (umferd) hefja() }, [umferd])
  // Niðurstaðan bíður þar til atriðið er búið að njóta sín.
  useEffect(() => { if (!lok) return; const id = setTimeout(() => { setOpid(true); if (ny) requestAnimationFrame(() => setjaFellt(false)) }, lok === 'lagt' || lok === 'veikur' ? 2200 : 3600); return () => clearTimeout(id) }, [lok, ny])
  useEffect(() => {
    if (import.meta.env.DEV) Object.assign(window, { EGG: L, EGGH: halda })
    const iReit = (e: KeyboardEvent) => !!(e.target as Element).closest?.('button, a, input, dialog, .merki'), takki = (e: KeyboardEvent) => e.key === ' ' || e.key === 'ArrowDown' || e.key === 'Enter'
    const n = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      if (takki(e)) { if (iReit(e) || L.e.fasi === 'lok') return; e.preventDefault(); if (e.repeat) return; if (L.e.fasi === 'bid') hefja(); halda(L.e, true) }
      else if (['ArrowLeft', 'ArrowRight', 'a', 'd'].includes(e.key) && L.e.fasi === 'gul') { lyklar.current.add(e.key); e.preventDefault() }
    }
    const upp = (e: KeyboardEvent) => { lyklar.current.delete(e.key); if (takki(e)) halda(L.e, false) }, blur = () => { lyklar.current.clear(); halda(L.e, false) }, sleppa = () => halda(L.e, false)
    addEventListener('keydown', n); addEventListener('keyup', upp); addEventListener('blur', blur); addEventListener('pointerup', sleppa); addEventListener('pointercancel', sleppa)
    return () => { removeEventListener('keydown', n); removeEventListener('keyup', upp); removeEventListener('blur', blur); removeEventListener('pointerup', sleppa); removeEventListener('pointercancel', sleppa) }
  }, [L, ny])
  const faera = (e: PointerEvent<HTMLDivElement>) => { const r = e.currentTarget.getBoundingClientRect(); L.bendMark = THREE.MathUtils.clamp((e.clientX - r.left) / r.width, 0, 1) }
  const nidur = (e: PointerEvent<HTMLDivElement>) => { if (e.button || (e.target as HTMLElement).closest('.merki.smellur')) return; faera(e); if (L.e.fasi !== 'bid' && L.e.fasi !== 'lok') halda(L.e, true) }
  const er = bod === 'bid', [h2, ...x] = er ? ['Eggið'] : BOD[bod]
  return (
    <Leiksvid {...ramma} stadur="Eggið" lykill={`eggid${opid ? 'lok' : er ? 'bid' : ''}`} blad={opid ? <Lokablad e={L.e} aftur={aftur} /> : er ? <>
      <h2>Eggið</h2><p className="meginmal">Þú ert FSH og LH. Komdu einu eggi út úr eggjastokknum á réttum tíma.</p><div className="takkar"><button type="button" className="adal eggbyrja" onClick={hefja}>Byrja hringinn</button></div></>
      : <><h2>{h2}</h2>{x.map((t, i) => <p key={t} className={i ? 'meginmal' : 'meginmal eggfyrst'}>{t}</p>)}</>}>
      <div className={`eggsvid ${er ? 'bid' : ''} ${lok ? 'lokid' : ''} ${opid ? 'opid' : ''} ${bod === 'toppur' || bod === 'laust' ? 'naer' : ''}`} onPointerDown={nidur} onPointerMove={faera} onContextMenu={(e) => e.preventDefault()}>
        <Canvas key={umferd} dpr={SKERPA} camera={{ fov: FOV, near: 0.5, far: 120 }} gl={{ antialias: false, toneMapping: THREE.ACESFilmicToneMapping }} scene={{ environmentIntensity: 0.3 }} role="img" aria-label="Eggjastokkur með vaxandi eggbúum, heiladingull fyrir ofan og leg í sneið við hliðina">
          <Klukkan /><color attach="background" args={['#170a14']} /><hemisphereLight args={['#ffd9d0', '#4a1a3a', 0.4]} /><directionalLight position={[-5, 8, 9]} intensity={1.75} color="#fff0e2" /><directionalLight position={[7, 3, -4]} intensity={1.5} color="#8fa6ff" /><directionalLight position={[-6, -4, -3]} intensity={1.1} color="#ff6a8c" />
          <Stjorn L={L} lyklar={lyklar} ord={R.ord} onBod={setBod} onLok={setLok} /><Myndavel L={L} /><Bakgrunnur L={L} />
          <Suspense fallback={null}><Kirtill L={L} /></Suspense><Eggjastokkurinn L={L} /><Legid L={L} /><Leidari L={L} /><Proghond L={L} />
          <Maelar L={L} R={R} /><Ljomi styrkur={0.3} throskuldur={1} />
        </Canvas>
        <div className="egghud">
          <div ref={R.maelir} className="eggmaelir" style={{ left: u.maelir.x, top: u.maelir.y, height: u.maelir.h }} role="img" aria-label="FSH í blóði og græna beltið"><b>FSH</b><div className="eggror"><i className="eggbelti" /><i className="eggfyll" /><i className="eggnal" /></div><span ref={R.flis} className="eggflis" /></div>
          <div className="eggritkassi" style={{ left: u.rit.x, top: u.rit.y, width: u.rit.b, height: u.rit.h }}><p className="eggdagur">Dagur <b ref={R.dag as RefObject<HTMLElement>}>1</b></p><Skyring /><Rit r={R.rit} b={u.rit.b} h={u.rit.h} simi={u.simi} /></div>
          <svg ref={R.hring} className="egghringur" viewBox="-60 -60 120 120" style={{ width: u.kr * u.lp * 3.4, height: u.kr * u.lp * 3.4 }} aria-hidden="true">
            <circle r="50" className="gr" /><circle r="50" className="gu" pathLength={100} strokeDasharray="28 100" strokeDashoffset={-64} /><circle data-h="a" r="50" className="hl" pathLength={100} /><circle r="57" className="gr mjo" /><circle data-h="m" r="57" className="ma" pathLength={100} />
            <g className="tx"><text data-h="x" y="44" /><text data-h="t" y="54" className="sm" /></g></svg>
          <p ref={R.ord} className="eggord" style={{ left: u.w / 2 - u.cx * u.lp, top: u.h * (u.simi ? 0.6 : 0.4) }} aria-live="polite" />
        </div>
      </div>
    </Leiksvid>
  )
}
