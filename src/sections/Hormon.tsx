import { useMemo, useState } from 'react'
import { H, Kafli, Val } from '../components/Smatt'

type Teg = 'b' | 'a' | 'd' | 'x'
const LITUR: Record<Teg, string> = { b: '#d9981e', a: '#b3345f', d: '#3b8276', x: '#a9a3bd' }
const FRUMUR: Record<Teg, { nafn: string; hormon: string; texti: string; b?: string; r?: string[] }> = {
  b: { nafn: 'β-fruma', hormon: 'Insúlín', texti: 'Lækkar blóðsykur. Hár blóðsykur örvar seytinguna.', b: '317, 321' },
  a: { nafn: 'α-fruma', hormon: 'Glúkagon', texti: 'Hækkar blóðsykur. Lágur blóðsykur örvar seytinguna.', b: '317, 321' },
  d: { nafn: 'δ-fruma', hormon: 'Sómatóstatín', texti: 'Hamlar seytingu glúkagons. Það hefur verið sýnt í brisi rottu.', b: '467', r: ['xu'] },
  x: { nafn: 'Aðrar eyjafrumur', hormon: 'M.a. sómatóstatín og brisfjölpeptíð', texti: 'Lítill hluti eyjarinnar. Hér eru δ-frumur taldar með.', b: '467', r: ['cabrera'] },
}
const slembi = (s: number) => () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296 }

function Eyja({ teg, valin, onVelja }: { teg: 'madur' | 'mus'; valin: Teg; onVelja: (t: Teg) => void }) {
  const N = 150
  const frumur = useMemo(() => {
    const r = slembi(11)
    const p = Array.from({ length: N }, (_, i) => {
      const f = Math.sqrt((i + 0.5) / N) * 118, h = i * 2.39996
      return { x: 200 + f * Math.cos(h), y: 200 + f * Math.sin(h), f, t: 'b' as Teg }
    })
    const hlutf: [Teg, number][] = teg === 'madur' ? [['a', 0.326], ['d', 0.102]] : [['a', 0.18], ['x', 0.05]]
    // Mús: β-frumur í kjarna og hinar í möttli. Maður: blandað.
    const rod = p.map((q, i) => ({ i, k: teg === 'mus' ? -q.f + r() * 8 : r() })).sort((m, n) => m.k - n.k)
    let j = 0
    if (teg === 'mus') {
      const mottull = rod.slice(0, Math.round(0.23 * N)).map((q) => ({ ...q, k: r() })).sort((m, n) => m.k - n.k)
      for (const [t, h] of hlutf) for (let k = 0; k < Math.round(h * N) && j < mottull.length; k++) p[mottull[j++].i].t = t
    } else for (const [t, h] of hlutf) for (let k = 0; k < Math.round(h * N); k++) p[rod[j++].i].t = t
    return p
  }, [teg])
  const berjur = useMemo(() => {
    const ut: { x: number; y: number; h: number }[] = []
    for (let i = 0; i < 12; i++) { const h = (i / 12) * Math.PI * 2; ut.push({ x: 200 + 168 * Math.cos(h), y: 200 + 168 * Math.sin(h), h }) }
    return ut
  }, [])
  return (
    <svg viewBox="0 0 400 400" className="eyja" role="img" aria-label={teg === 'madur' ? 'Teikning af briseyju manns með blönduðum frumugerðum' : 'Teikning af briseyju músar með β-frumur í kjarna'}>
      {berjur.map((b, i) => (
        <g key={i} transform={`translate(${b.x} ${b.y}) rotate(${i * 23})`}>
          {Array.from({ length: 8 }, (_, k) => <path key={k} transform={`rotate(${k * 45})`} d="M0 -5 L10 -27 A29 29 0 0 0 -10 -27 Z" fill="#ecc3d0" stroke="#fff" strokeWidth="1.4" />)}
          {Array.from({ length: 8 }, (_, k) => <circle key={k} transform={`rotate(${k * 45})`} cy="-22" r="3" fill="#7a5a9a" />)}
          <circle r="4" fill="#fff" />
        </g>
      ))}
      <circle cx="200" cy="200" r="129" fill="#fbf3e4" />
      {frumur.map((c, i) => (
        <g key={i} onClick={() => onVelja(c.t)} style={{ cursor: 'pointer' }} opacity={c.t === valin ? 1 : 0.42}>
          <circle cx={c.x} cy={c.y} r="9.4" fill={LITUR[c.t]} stroke="#fff" strokeWidth="1" />
          <circle cx={c.x + 1} cy={c.y} r="3.2" fill="#2b2147" opacity=".65" />
        </g>
      ))}
    </svg>
  )
}

export function Vefjafraedi() {
  const [teg, setTeg] = useState<'madur' | 'mus'>('madur')
  const [valin, setValin] = useState<Teg>('b')
  const hlutf: [Teg, number][] = teg === 'madur' ? [['b', 57.1], ['a', 32.6], ['d', 10.2]] : [['b', 77], ['a', 18], ['x', 5]]
  const f = FRUMUR[valin]
  const skipta = (t: 'madur' | 'mus') => { setTeg(t); setValin('b') }
  return (
    <Kafli id="eyjar" titill="Briseyjar og berjur" inngangur={<>Um 99% af kirtilfrumum brissins mynda berjur (acini), sem seyta brissafa. Um 1% er í briseyjum (Langerhanseyjum), sem seyta hormónum. <H b="467" /></>}>
      <div className="svid jafnt">
        <Eyja teg={teg} valin={valin} onVelja={setValin} />
        <div className="hlid">
          <Val merki="Tegund" gildi={teg} kostir={[['madur', 'Maður'], ['mus', 'Mús']]} onVelja={skipta} />
          <div className="hlutfoll">
            {hlutf.map(([t, h]) => (
              <button key={t} type="button" aria-pressed={t === valin} onClick={() => setValin(t)}>
                <span>{FRUMUR[t].nafn}</span><b>{t === 'x' ? 'um 5%' : String(h).replace('.', ',') + '%'}</b>
                <i style={{ width: `${h}%`, background: LITUR[t] }} />
              </button>
            ))}
          </div>
          <div className="lysing" aria-live="polite">
            <h3>{f.nafn}: {f.hormon}</h3>
            <p>{f.texti} <H b={f.b} r={f.r} /></p>
          </div>
          <p className="aths">{teg === 'madur' ? <>Hlutföllin eru mæld í brisi eins heilbrigðs gjafa. <H r={['ionescu']} /> Þau eru breytileg milli eyja og einstaklinga. <H r={['cabrera']} /></> : <>„Aðrar“ er það sem eftir stendur af 100%. <H r={['cabrera']} /></>} Teikningin er skýringarmynd en ekki smásjármynd.</p>
        </div>
      </div>
      <div className="abending">
        <h3>Eyjar manns eru ekki eins og eyjar músar</h3>
        <p>Í nagdýrum mynda β-frumur kjarna með möttli úr öðrum frumum. Í manni eru frumugerðirnar dreifðar um eyjuna. Í sömu rannsókn voru β-frumur 55% í manni en 77% í mús, og α-frumur 38% á móti 18%. <H r={['cabrera']} /></p>
      </div>
    </Kafli>
  )
}

const SKREF = [
  { t: 'Glúkósi fer inn', x: 'Glúkósi berst inn í β-frumu manns um flutningsprótínin GLUT1 og GLUT2.', r: ['rorsman'] },
  { t: 'Glúkókínasi skynjar', x: 'Ensímið glúkókínasi er hálfmettað við um 6 mmól/L af glúkósa. Hraði þess breytist því mikið við styrk nálægt því gildi og það virkar sem glúkósaskynjari.', r: ['wang97'] },
  { t: 'ATP eykst', x: 'Efnaskipti glúkósa í hvatberum aukast og hlutfall ATP/ADP hækkar.', r: ['rorsman', 'choi'] },
  { t: 'K⁺-göng lokast', x: 'ATP-næm K⁺-göng (Kir6.2 og SUR1) lokast. Við lágan glúkósa eru þau opin og halda himnuspennunni nálægt −70 til −80 mV.', r: ['rorsman'] },
  { t: 'Himnan afskautast', x: 'Þegar göngin lokast afskautast himnan og rafvirkni frumunnar eykst.', r: ['choi', 'rorsman'] },
  { t: 'Ca²⁺ hækkar', x: 'Rafvirknin leiðir til þess að styrkur Ca²⁺ í umfrymi hækkar.', r: ['rorsman'] },
  { t: 'Insúlín losnar', x: 'Ca²⁺ kemur af stað útfrymun: seytikorn með insúlíni renna saman við himnuna og tæmast.', r: ['rorsman'] },
]

function BetaFruma({ s }: { s: number }) {
  const v = (i: number) => (s >= i ? 1 : 0.18)
  const lokud = s >= 3
  return (
    <svg viewBox="0 0 560 380" className="beta" role="img" aria-label={`β-fruma, skref ${s + 1}: ${SKREF[s].t}`}>
      <rect x="70" y="50" width="420" height="280" rx="110" fill="#fdf1d8" stroke="#d9981e" strokeWidth="7" />
      <circle cx="318" cy="258" r="42" fill="#d8cdea" stroke="#7a62a8" strokeWidth="3" /><text x="318" y="262" textAnchor="middle">kjarni</text>
      <g>
        <rect x="56" y="150" width="30" height="16" rx="5" fill="#4b7f52" /><rect x="56" y="180" width="30" height="16" rx="5" fill="#4b7f52" />
        <text x="8" y="140">GLUT1/2</text>
        {[[18, 162], [32, 182], [14, 192], [118, 172]].map(([x, y], i) => <path key={i} transform={`translate(${x} ${y})`} d="M0 -7 L6 -3.5 L6 3.5 L0 7 L-6 3.5 L-6 -3.5Z" fill="#fff" stroke="#4b7f52" strokeWidth="2.4" />)}
      </g>
      <g opacity={v(1)}><path d="M132 173 H176" className="or" /><text x="122" y="206">glúkókínasi</text></g>
      <g opacity={v(2)}>
        <ellipse cx="222" cy="173" rx="42" ry="23" fill="#f3b79c" stroke="#b55a3c" strokeWidth="3" />
        <path d="M192 173 q8 -18 15 0 t15 0 t15 0 t15 0" fill="none" stroke="#b55a3c" strokeWidth="2.5" />
        <text x="222" y="140" textAnchor="middle">hvatberi</text><text x="222" y="216" textAnchor="middle" className="feitt">ATP ↑</text>
      </g>
      <g opacity={v(3)}><path d="M244 146 Q262 110 262 76" className="or" /></g>
      <g>
        <rect x="244" y="36" width="13" height="30" rx="5" fill="#5a4a9c" /><rect x={lokud ? 258 : 269} y="36" width="13" height="30" rx="5" fill="#5a4a9c" />
        <text x="262" y="22" textAnchor="middle">K⁺-göng: {lokud ? 'lokuð' : 'opin'}</text>
      </g>
      <g opacity={v(4)}><path d="M300 58 q12 -16 24 0 t24 0 t24 0" fill="none" stroke="#c2306a" strokeWidth="4" /><text x="336" y="88" textAnchor="middle">afskautun</text></g>
      <g opacity={v(5)}>
        <rect x="425" y="66" width="12" height="28" rx="5" fill="#2f7f86" transform="rotate(38 431 80)" /><rect x="443" y="80" width="12" height="28" rx="5" fill="#2f7f86" transform="rotate(38 449 94)" />
        <text x="462" y="64">Ca²⁺</text>{[[412, 116], [396, 132], [420, 138]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5" fill="#2f7f86" />)}
      </g>
      <g>
        {[[396, 186], [420, 216], [388, 226]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="13" fill="#fff" stroke="#d9981e" strokeWidth="2.5" /><circle cx={x} cy={y} r="6" fill="#d9981e" /></g>)}
        <text x="352" y="204" textAnchor="end">seytikorn</text>
      </g>
      <g opacity={v(6)}>{[[506, 196], [522, 214], [508, 230], [530, 190]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5.5" fill="#d9981e" />)}<path d="M438 210 H494" className="or" /><text x="500" y="260">insúlín</text></g>
    </svg>
  )
}

const HRINGUR = {
  hatt: {
    heiti: 'Hár blóðsykur',
    skref: ['Blóðsykur hækkar, t.d. eftir máltíð', 'β-frumur brissins seyta insúlíni', 'Glúkósi fer inn í frumur, einkum beinagrindarvöðva. Myndun glýkógens og prótína eykst', 'Blóðsykur lækkar', 'Lágur blóðsykur hamlar losun insúlíns'],
  },
  lagt: {
    heiti: 'Lágur blóðsykur',
    skref: ['Blóðsykur lækkar, t.d. milli mála', 'α-frumur brissins seyta glúkagoni', 'Lifrarfrumur brjóta niður glýkógen og mynda glúkósa úr mjólkursýru og tilteknum amínósýrum', 'Lifrin losar glúkósa og blóðsykur hækkar', 'Hár blóðsykur hamlar losun glúkagons'],
  },
}

export function Blodsykur() {
  const [s, setS] = useState(0)
  const [h, setH] = useState<'hatt' | 'lagt'>('hatt')
  return (
    <Kafli id="hormon" titill="Insúlín, glúkagon og blóðsykur" inngangur={<>Insúlín og glúkagon hafa gagnstæð áhrif og blóðsykurinn stýrir seytingu beggja með neikvæðri afturvirkni. <H b="320–321" /></>}>
      <h3>Hvernig β-fruma losar insúlín</h3>
      <div className="svid jafnt">
        <BetaFruma s={s} />
        <div className="hlid">
          <ol className="skref">
            {SKREF.map((x, i) => <li key={x.t}><button type="button" aria-current={i === s ? 'step' : undefined} className={i <= s ? 'buid' : ''} onClick={() => setS(i)}>{x.t}</button></li>)}
          </ol>
          <div className="lysing" aria-live="polite"><p>{SKREF[s].x} <H r={SKREF[s].r} /></p></div>
          <div className="takkar">
            <button type="button" disabled={s === 0} onClick={() => setS(s - 1)}>Til baka</button>
            <button type="button" className="adal" onClick={() => setS(s === SKREF.length - 1 ? 0 : s + 1)}>{s === SKREF.length - 1 ? 'Byrja aftur' : 'Næsta skref'}</button>
          </div>
        </div>
      </div>
      <h3>Afturvirknin</h3>
      <Val merki="Ástand" gildi={h} kostir={[['hatt', 'Hár blóðsykur'], ['lagt', 'Lágur blóðsykur']]} onVelja={setH} />
      <ol className={`hringur ${h}`}>{HRINGUR[h].skref.map((x) => <li key={x}>{x}</li>)}</ol>
      <p><H b="320–321" /></p>
      <div className="dalkar">
        <div><h3>Insúlín í vöðva og fituvef</h3><p>Insúlín örvar upptöku glúkósa aðallega með því að flytja glúkósaflutningsprótínið GLUT4 úr geymslu inni í frumunni upp að frumuhimnunni. <H r={['khan']} /></p></div>
        <div><h3>Glúkagon í lifur</h3><p>Glúkagon binst viðtaka sínum og virkjar adenýlat sýklasa. Styrkur cAMP hækkar og prótínkínasi A virkjast, sem eykur að lokum glúkósamyndun. <H r={['han']} /></p></div>
        <div><h3>Dultaugakerfið</h3><p>Seftaugakerfið (parasympatíska kerfið) örvar losun insúlíns við meltingu. Sympatíska kerfið örvar losun glúkagons, t.d. við áreynslu. <H b="321" /></p></div>
      </div>
    </Kafli>
  )
}
