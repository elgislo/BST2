import { useEffect, useMemo, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { H } from '../components/Smatt'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Prof, type Spurn } from '../svid/Prof'
import MeiosaSena, { kynfrumur, mei, VIDMID } from './MeiosaSena'
import MitosaSena, { LITN, timi } from './MitosaSena'

type Ham = 'fylgja' | 'kyn' | 'saman' | 'prof'
const FASAR: { t: string; s: string; fra: number; x: string; b: string }[] = [
  { t: 'Interfasi', s: 'Interfasi', fra: 0, x: 'DNA-ið er afritað. Hver litningur verður tveir eins systurlitningsþræðir. Fruman er tvílitna, 2n.', b: '539' },
  { t: 'Prófasi I', s: 'Pró I', fra: 0.07, x: 'Samstæðir litningar parast, annar frá móður og hinn frá föður. Þræðir þeirra skiptast á bútum. Það heitir víxlun og gerist ekki í mítósu.', b: '539' },
  { t: 'Metafasi I', s: 'Meta I', fra: 0.3, x: 'Pörin raðast á miðjuna, samstæðir litningar hlið við hlið. Í mítósu raðast stakir litningar.', b: '539' },
  { t: 'Anafasi I', s: 'Ana I', fra: 0.38, x: 'Pörin skiljast að. Systurlitningsþræðirnir hanga áfram saman á þráðhaftinu. Hér helmingast litningafjöldinn.', b: '539' },
  { t: 'Telófasi I', s: 'Teló I', fra: 0.49, x: 'Frumurnar verða tvær og hvor er einlitna, n. Hver litningur er samt enn úr tveimur þráðum.', b: '539' },
  { t: 'Prófasi II', s: 'Pró II', fra: 0.59, x: 'Seinni skiptingin hefst í báðum frumunum. Hún líkist mítósu.', b: '539' },
  { t: 'Metafasi II', s: 'Meta II', fra: 0.66, x: 'Stakir litningar raðast á miðjuna í hvorri frumu.', b: '539, 540' },
  { t: 'Anafasi II', s: 'Ana II', fra: 0.71, x: 'Þráðhöftin klofna. Nú skiljast systurlitningsþræðirnir að.', b: '539' },
  { t: 'Telófasi II', s: 'Teló II', fra: 0.82, x: 'Kjarnahjúpur myndast um hvern hóp og frumurnar skiptast.', b: '539, 540' },
  { t: 'Fjórar frumur', s: 'Fjórar', fra: 0.94, x: 'Allar eru einlitna og engar tvær eins. Hjá manni hefur hver þeirra 23 litninga.', b: '537, 539' },
]
const EGG: Record<number, string> = {
  1: 'Þessi fasi hefst fyrir fæðingu. Svo bíður eggmóðurfruman þar til eftir kynþroska.', 4: 'Skiptingin er mjög ójöfn. Önnur fruman fær mestallt umfrymið, hin verður skautfruma.',
  6: 'Hér stöðvast fruman og losnar þannig við egglos. Hún lýkur skiptingunni aðeins ef sáðfruma kemst inn.', 9: 'Eftir verður ein eggfruma og litlar skautfrumur. Fyrsta skautfruman skiptist ekki alltaf.',
}
const fasi = (p: number) => FASAR.reduce((r, f, i) => (p >= f.fra ? i : r), 0)
const mitF = (p: number) => (p < 0.16 ? 'Interfasi' : p < 0.44 ? 'Prófasi' : p < 0.57 ? 'Metafasi' : p < 0.74 ? 'Anafasi' : p < 0.92 ? 'Telófasi' : 'Tvær frumur')
const HORN: Horn = { fra: [1.2, 1.1, 21], a: [0, -0.75, 0] }, NAER: Horn = { fra: [0.5, 0.5, 10.5], a: [0, -0.1, 0] }, SAMAN: Horn = { fra: [0.4, 0, 21], a: [0, -0.8, 0] }

const S = (p: number, i: number, o: string[]): [Spurn, number] => [{ q: 'Hvaða fasi er á myndinni?', o: [FASAR[i].t, ...o], x: FASAR[i].x, b: FASAR[i].b }, p]
const T = (q: string, o: string[], x: string, b: string, p = 1): [Spurn, number] => [{ q, o, x, b }, p]
const SP: [Spurn, number][] = [
  S(0.27, 1, ['Prófasi II', 'Metafasi I', 'Interfasi']), S(0.35, 2, ['Metafasi II', 'Anafasi I', 'Prófasi I']), S(0.45, 3, ['Anafasi II', 'Telófasi I', 'Metafasi I']), S(0.69, 6, ['Metafasi I', 'Anafasi II', 'Prófasi II']), S(0.78, 7, ['Anafasi I', 'Telófasi II', 'Metafasi II']),
  T('Hvað skilst að í anafasa I?', ['Samstæðir litningar', 'Systurlitningsþræðir', 'Kjarnakorn', 'Deilikorn'], 'Systurlitningsþræðirnir skiljast ekki að fyrr en í anafasa II.', '539', 0.44),
  T('Hvenær verður víxlun?', ['Í prófasa I', 'Í prófasa II', 'Í metafasa I', 'Í interfasa'], 'Víxlun verður þegar samstæðir litningar eru paraðir.', '539', 0.28),
  T('Hve marga litninga hefur sáðfruma manns?', ['23', '46', '92', '22'], 'Kynfrumur eru einlitna. Við frjóvgun verða litningarnir aftur 46.', '537'),
  T('Hver er útkoma mítósu?', ['Tvær eins tvílitna frumur', 'Fjórar ólíkar einlitna frumur', 'Tvær einlitna frumur', 'Fjórar eins tvílitna frumur'], 'Meiósa gefur hins vegar fjórar ólíkar einlitna frumur.', '59, 539'),
  T('Hve margar eggfrumur verða úr einni eggmóðurfrumu?', ['Ein', 'Tvær', 'Fjórar', 'Átta'], 'Hinar verða skautfrumur. Ein sáðmóðurfruma gefur aftur á móti fjórar sáðfrumur.', '546'),
  T('Hvenær lýkur eggfruman meiósu II?', ['Þegar sáðfruma kemst inn í hana', 'Fyrir fæðingu', 'Við egglos', 'Við kynþroska'], 'Hún byrjar á meiósu II og stöðvast þar þangað til frjóvgun verður.', '546'),
  T('Hvað eru samstæðir litningar?', ['Litningar með sömu gen, einn frá hvoru foreldri', 'Tveir eins þræðir á sama þráðhafti', 'Litningar í tveimur systurfrumum', 'Tveir X-litningar'], 'Genin eru í sömu röð en útgáfur þeirra geta verið ólíkar. Tveir eins þræðir á sama þráðhafti eru systurlitningsþræðir.', '537', 0.28),
]
const ANNAR = [['#8a5cf0', '#c05cf0'], ['#3fae5a', '#8fbe3a']]
/** Litningar kynfrumu sem litaðar stikur. */
function Kyn({ g, hinn, staerd = 44 }: { g: number[]; hinn?: number[]; staerd?: number }) {
  const lit = (k: number, f: number) => LITN[k * 2 + f].c, r = (x: number, k: number, a: string, b: string) => { const h = k ? 17 : 27; return <g key={x}><clipPath id={`k${x}${a.slice(1)}${b.slice(1)}`}><rect x={x} y={22 - h / 2} width="6" height={h} rx="3" /></clipPath><g clipPath={`url(#k${x}${a.slice(1)}${b.slice(1)})`}><rect x={x} y={22 - h / 2} width="6" height={h * 0.74} fill={b === a ? a : a} /><rect x={x} y={22 - h / 2 + h * 0.74} width="6" height={h * 0.26} fill={b} /></g></g> }
  return <svg width={staerd} height={staerd} viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="20.5" fill="rgba(150,90,200,.18)" stroke="rgba(230,190,255,.6)" />{r(hinn ? 8 : 13, 0, lit(0, g[0]), lit(0, g[1]))}{r(hinn ? 24 : 25, 1, lit(1, g[2]), lit(1, g[3]))}{hinn && <>{r(15, 0, ANNAR[hinn[0]][0], ANNAR[hinn[1]][0])}{r(31, 1, ANNAR[hinn[2]][1], ANNAR[hinn[3]][1])}</>}</svg>
}
const Samstilling = () => { useFrame(() => { timi.spilar = false; timi.p = mei.p }, -1); return null }

export default function Meiosa({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState<Ham>('fylgja'), [p, setP] = useState(0), [spilar, setSpilar] = useState(true), [egg, setEgg] = useState(false)
  const [val, setVal] = useState({ snua: [0, 0], vixl: [false, false] }), [fundnar, setFundnar] = useState<string[]>([]), [valin, setValin] = useState<number[] | null>(null), [ok, setOk] = useState<number[] | null>(null)
  useEffect(() => { const id = setInterval(() => { setP(mei.p); setSpilar(mei.spilar) }, 60); return () => { clearInterval(id); mei.hand = false } }, [])
  const spila = (v: boolean) => { if (v && mei.p >= 0.999) mei.p = 0; mei.spilar = v; setSpilar(v) }
  const nyKyn = (v = val) => { Object.assign(mei, { p: VIDMID, spilar: false, hand: true, egg: false, snua: [...v.snua], vixl: [...v.vixl], radad: [1, 1, 1, 1].map(() => (Math.random() < 0.5 ? -1 : 1)) }); setVal(v); setValin(null); setOk(null); setP(VIDMID) }
  const skipta = (h: Ham) => {
    setHam(h); Object.assign(mei, { hand: false, egg: false, snua: [0, 0], vixl: [true, true], radad: [1, 1, 1, 1] }); setEgg(false)
    if (h === 'kyn') { setFundnar([]); mei.kx = [0, 0]; nyKyn({ snua: [0, 0], vixl: [false, false] }) } else { mei.p = 0; spila(h !== 'prof') }
  }
  useEffect(() => { mei.hand = false; mei.egg = false; mei.snua = [0, 0]; mei.vixl = [true, true]; mei.radad = [1, 1, 1, 1]; mei.p = 0; mei.spilar = true }, [])
  const i = fasi(p), f = FASAR[i], buid = ham === 'kyn' && p >= 0.999
  const nu = useMemo(() => (buid ? kynfrumur() : []), [buid])
  useEffect(() => { if (nu.length) setFundnar((x) => [...new Set([...x, ...nu.map((g) => g.join(''))])]) }, [nu])
  const setja = (v: typeof val) => { if (mei.p > VIDMID + 0.01) return; mei.snua = [...v.snua]; mei.vixl = [...v.vixl]; setVal(v) }
  const stika = (
    <div className="timalina meiosa">
      <input type="range" min="0" max="1" step="0.001" value={p} aria-label="Framvinda meiósu" aria-valuetext={f.t} onChange={(e) => { mei.p = +e.target.value; setP(mei.p); spila(false) }} />
      <div>{FASAR.map((x, j) => <button key={x.t} type="button" aria-pressed={i === j} title={x.t} style={{ width: `${((FASAR[j + 1]?.fra ?? 1) - x.fra) * 100}%` }} onClick={() => { mei.p = x.fra + 0.001; spila(true) }}>{x.s}</button>)}</div>
    </div>
  )
  const blad = ham === 'fylgja' ? (
    <><div className="valkostir i-rod" role="group" aria-label="Kynfrumur"><button type="button" aria-pressed={!egg} onClick={() => { mei.egg = false; setEgg(false) }}>Sáðfrumur</button><button type="button" aria-pressed={egg} onClick={() => { mei.egg = true; setEgg(true) }}>Eggfruma</button></div>
      <h2>{f.t}</h2><p className="meginmal">{f.x} <H b={f.b} /></p>{egg && EGG[i] && <p className="meginmal">{EGG[i]} <H b="546" /></p>}
      <p className="smatt">Rautt og appelsínugult er frá móður, blátt og grænt frá föður. Fjórir litningar eru teiknaðir í stað 46.</p></>
  ) : ham === 'kyn' ? (
    p <= VIDMID + 0.005 ? (
      <><p className="talning">{fundnar.length} af 16 gerðum fundnar</p><h2>Raðaðu litningunum</h2>
        <p className="meginmal">Smelltu á par til að snúa því. Tilviljun ræður hvor litningurinn snýr hvert í raun. <H r={['pajpach']} /></p>
        <div className="takkar"><button type="button" aria-pressed={val.vixl[0]} onClick={() => setja({ ...val, vixl: [!val.vixl[0], val.vixl[1]] })}>Víxla langa parinu</button><button type="button" aria-pressed={val.vixl[1]} onClick={() => setja({ ...val, vixl: [val.vixl[0], !val.vixl[1]] })}>Víxla stutta parinu</button></div>
        <div className="takkar"><button type="button" className="adal" onClick={() => spila(true)}>Skipta frumunni</button></div>
        {fundnar.length > 0 && <div className="kynfrumur sma">{fundnar.map((g) => <Kyn key={g} g={[...g].map(Number)} staerd={30} />)}</div>}</>
    ) : !buid ? <><p className="talning">Fruman skiptist</p><h2>{f.t}</h2><p className="meginmal">{f.x} <H b={f.b} /></p></> : ok && valin ? (
      <><h2>Okfruma, 2n</h2><div className="kynfrumur"><Kyn g={valin} hinn={ok} staerd={110} /></div><p className="meginmal">Kjarnarnir renna saman. Litningarnir eru aftur í pörum, einn frá hvoru foreldri. Hjá manni eru þeir 46. <H b="537, 546" /></p><div className="takkar"><button type="button" className="adal" onClick={() => nyKyn()}>Ný skipting</button></div></>
    ) : (
      <><p className="talning">{fundnar.length} af 16 gerðum fundnar</p><h2>{val.vixl[0] || val.vixl[1] ? 'Fjórar kynfrumur' : 'Tvær gerðir, tvær af hvorri'}</h2>
        <div className="kynfrumur">{nu.map((g, j) => <button key={j} type="button" aria-label={`Kynfruma ${j + 1}`} aria-pressed={valin === g} onClick={() => setValin(g)}><Kyn g={g} staerd={52} /></button>)}</div>
        <p className="meginmal">{val.vixl[0] || val.vixl[1] ? 'Víxlunin bjó til litninga sem hvorki móðirin né faðirinn hafði.' : 'Án víxlunar eru aðeins fjórar gerðir mögulegar með tveimur pörum. Prófaðu að víxla.'} <H b="539" /></p>
        <div className="takkar"><button type="button" className="adal" onClick={() => nyKyn()}>Ný skipting</button><button type="button" disabled={!valin} onClick={() => setOk([0, 1].flatMap(() => { const a = +(Math.random() < 0.5); return [a, Math.random() < 0.5 ? a : 1 - a] }))}>{valin ? 'Frjóvga þessa' : 'Veldu eina til að frjóvga'}</button></div></>
    )
  ) : ham === 'saman' ? (
    <><h2>Hvað er ólíkt?</h2><table className="berasaman"><thead><tr><th /><th>Mítósa</th><th>Meiósa</th></tr></thead><tbody>
      {[['Hvar', 'líkamsfrumur', 'kynkirtlar'], ['Skiptingar', '1', '2'], ['Pörun og víxlun', 'nei', 'já'], ['Frumur', '2', '4'], ['Litningar', '46, 2n', '23, n'], ['Erfðaefni', 'eins', 'ólíkt']].map((r) => <tr key={r[0]}><th>{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td></tr>)}
    </tbody></table><p className="smatt">Dragðu stikuna og berðu saman. <H b="59, 537, 539" /></p></>
  ) : <Prof spurningar={SP.map((x) => x[0])} onStada={(n) => { mei.spilar = false; mei.p = SP[n][1] }} />
  return (
    <Leiksvid titill="Meiósa" heim={heim} ham={ham} hamir={[['fylgja', 'Fylgjast með'], ['kyn', 'Búa til kynfrumur'], ['saman', 'Mítósa eða meiósa'], ['prof', 'Prófa mig']]} onHam={skipta} blad={blad}
      lykill={ham === 'fylgja' ? `f${i}` : ham === 'kyn' ? `k${p <= VIDMID + 0.005}${buid ? 'b' : i}${!!ok}` : ham}
      nidri={(ham === 'fylgja' || ham === 'saman') && stika}
      stillingar={(ham === 'fylgja' || ham === 'saman') && <button type="button" onClick={() => spila(!spilar)}>{spilar ? 'Stöðva' : p >= 0.999 ? 'Spila aftur' : 'Spila'}</button>}>
      <Strigi horn={ham === 'saman' ? SAMAN : ham === 'kyn' && p <= VIDMID + 0.005 ? NAER : HORN} hlidrun={ham === 'saman' ? 0.13 : 0.12} ljomi={0.35} min={5} lysing="Þrívíð fruma sem skiptir sér tvisvar">
        {ham === 'saman' ? <><Samstilling /><group position={[0, 2.55, 0]} scale={0.62}><MitosaSena /></group><group position={[0, -2.15, 0]} scale={0.5}><MeiosaSena merki={false} /></group>
          <Merki position={[-3.6, 4.2, 0]} texti="" breyta={(e) => { e.textContent = `Mítósa: ${mitF(mei.p)}` }} /><Merki position={[-3.6, 0.2, 0]} texti="" breyta={(e) => { e.textContent = `Meiósa: ${FASAR[fasi(mei.p)].t}` }} /></>
          : <MeiosaSena key={ham} merki={ham !== 'prof'} onPar={ham === 'kyn' && p <= VIDMID + 0.005 ? (k) => setja({ ...val, snua: val.snua.map((x, j) => (j === k ? 1 - x : x)) }) : undefined} />}
      </Strigi>
    </Leiksvid>
  )
}
