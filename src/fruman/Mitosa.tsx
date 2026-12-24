import { useEffect, useState } from 'react'
import { H } from '../components/Smatt'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import MitosaSena, { timi } from './MitosaSena'

type Ham = 'fylgja' | 'prof'
const FASAR: { t: string; fra: number; x: string }[] = [
  { t: 'Interfasi', fra: 0, x: 'Fruman er ekki að skipta sér. Hún vex og afritar DNA-ið. Erfðaefnið sést sem flækja af litni innan kjarnahjúps.' },
  { t: 'Prófasi', fra: 0.16, x: 'Litnið þéttist í litninga, hvern úr tveimur systurlitningsþráðum. Spóla myndast milli geislaskautanna og ýtir þeim hvoru að sínum enda. Loks leysast kjarnakorn og kjarnahjúpur upp.' },
  { t: 'Metafasi', fra: 0.44, x: 'Þráðhöft litninganna raðast nákvæmlega í miðju spólunnar. Sú slétta heitir metafasaplata.' },
  { t: 'Anafasi', fra: 0.57, x: 'Þráðhöftin klofna og systurlitningsþræðirnir dragast hvor að sínum enda. Spólan togar í þráðhaftið sjálft og því bognar litningurinn í V. Seint í anafasa fer umfrymið að skiptast.' },
  { t: 'Telófasi', fra: 0.74, x: 'Litningarnir rakna upp í litni. Nýr kjarnahjúpur myndast um hvort safn, kjarnakorn birtast og spólan leysist upp.' },
  { t: 'Tvær frumur', fra: 0.92, x: 'Örþræðir í skorunni hertu að uns umfrymið skiptist í tvennt. Frumurnar tvær hafa eins litninga.' },
]
const fasi = (p: number) => FASAR.reduce((r, f, i) => (p >= f.fra ? i : r), 0)
const HORN: Horn = { fra: [1.5, 3.2, 17], a: [0, 0, 0] }
/** Velur annan fasa en þann sem sést og stillir myndina þar sem hann er greinilegur. */
function nyrFasi() {
  const n = [0, 1, 2, 3, 4].filter((x) => x !== fasi(timi.p)), v = n[Math.floor(Math.random() * n.length)], a = FASAR[v].fra, b = FASAR[v + 1].fra
  timi.p = a + (b - a) * (v === 1 ? 0.55 + Math.random() * 0.2 : 0.45 + Math.random() * 0.2)
  timi.spilar = false
}

export default function Mitosa({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState<Ham>('fylgja')
  const [p, setP] = useState(0)
  const [spilar, setSpilar] = useState(true)
  const [q, setQ] = useState({ rett: 0, alls: 0, svar: -1 })
  useEffect(() => {
    timi.p = 0; timi.spilar = true
    const id = setInterval(() => { setP(timi.p); setSpilar(timi.spilar) }, 60)
    return () => clearInterval(id)
  }, [])
  const i = fasi(p), f = FASAR[i], svarad = q.svar >= 0
  const spila = (v: boolean) => { if (v && timi.p >= 0.999) timi.p = 0; timi.spilar = v; setSpilar(v) }
  const skipta = (h: Ham) => { setHam(h); setQ({ rett: 0, alls: 0, svar: -1 }); if (h === 'prof') nyrFasi(); else { timi.p = 0; spila(true) } }
  const fylgja = (
    <><h2>{f.t}</h2><p className="meginmal">{f.x} <H b="59" /></p>
      <p className="smatt">Hér eru teiknaðir fjórir litningar svo hægt sé að fylgja þeim. Líkamsfrumur manna hafa 46. <H b="55" /></p></>
  )
  const prof = (
    <><p className="talning">{q.rett} af {q.alls} rétt</p><h2>Hvaða fasi er þetta?</h2>
      <div className="valkostir">{FASAR.slice(0, 5).map((k, j) => <button key={k.t} type="button" disabled={svarad} className={svarad && j === i ? 'svar-rett' : q.svar === j ? 'svar-rangt' : ''} onClick={() => setQ({ rett: q.rett + (j === i ? 1 : 0), alls: q.alls + 1, svar: j })}>{k.t}</button>)}</div>
      {svarad && <><p className="meginmal">{f.x} <H b="59" /></p><div className="takkar"><button type="button" className="adal" onClick={() => { nyrFasi(); setP(timi.p); setQ({ ...q, svar: -1 }) }}>Næsta</button></div></>}</>
  )
  return (
    <Leiksvid titill="Mítósa" heim={heim} ham={ham} hamir={[['fylgja', 'Fylgjast með'], ['prof', 'Hvaða fasi er þetta?']]} onHam={skipta} lykill={ham === 'prof' ? `p${q.alls}` : `f${i}`} blad={ham === 'fylgja' ? fylgja : prof}
      nidri={ham === 'fylgja' && (
        <div className="timalina">
          <input type="range" min="0" max="1" step="0.001" value={p} aria-label="Framvinda frumuskiptingar" aria-valuetext={f.t} onChange={(e) => { timi.p = +e.target.value; setP(timi.p); spila(false) }} />
          <div>{FASAR.map((x, j) => <button key={x.t} type="button" aria-pressed={i === j} style={{ width: `${((FASAR[j + 1]?.fra ?? 1) - x.fra) * 100}%` }} onClick={() => { timi.p = x.fra + 0.001; spila(true) }}>{x.t}</button>)}</div>
        </div>
      )}
      stillingar={ham === 'fylgja' && <button type="button" onClick={() => spila(!spilar)}>{spilar ? 'Stöðva' : p >= 0.999 ? 'Spila aftur' : 'Spila'}</button>}>
      <Strigi horn={HORN} hlidrun={0.1} ljomi={0.35} min={5} lysing="Þrívíð fruma sem skiptir sér"><MitosaSena /></Strigi>
    </Leiksvid>
  )
}
