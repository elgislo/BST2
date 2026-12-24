import { bida, tifa } from '../svid/hradi'
import { Suspense, useEffect, useRef, useState } from 'react'
import { H } from '../components/Smatt'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { astandG, BETA, Betafruma, Eyja, LIT, Stjornbord, TLIT, type Teg } from './Senur'
import { EFRI, NEDRI, nulla, S, type Madur } from './likan'

type Ham = 'stjorn' | 'leikur' | 'beta' | 'eyja'
const HORN: Horn = { fra: [0.6, 0.1, 21], a: [0, -1.3, 0] }, NAER: Horn = { fra: [0.8, 0.8, 16.5], a: [0, -0.3, 0] }, EYJA: Horn = { fra: [1, 1.5, 13.5], a: [0, 0, 0] }
const FOLK: [Madur, string, string, string][] = [
  ['heill', 'Heilbrigt bris', 'Beta-frumur losa insúlín þegar blóðsykur er hár. Alfa-frumur losa glúkagon þegar hann er lágur.', '320, 321'],
  ['t1', 'Sykursýki 1', 'Ónæmiskerfið eyðir beta-frumum. Þegar einkenni koma fram eru 80–90% þeirra horfin, svo insúlín vantar. Prófaðu að gefa mat og sprauta svo insúlíni.', '321'],
  ['t2', 'Sykursýki 2', 'Insúlín bankar á dyrnar en frumurnar opna varla. Brisið þarf að losa meira og beta-frumurnar skemmast með tímanum. Hreyfing og lyf sem auka næmið hjálpa.', '321'],
]
const HRING = {
  hatt: ['Blóðsykur er of hár', 'Beta-frumur losa insúlín', 'Glúkósi fer inn í vöðva. Lifur og vöðvar mynda glýkógen', 'Blóðsykur lækkar'],
  lagt: ['Blóðsykur er of lágur', 'Alfa-frumur losa glúkagon', 'Lifrin brýtur niður glýkógen og myndar nýjan glúkósa', 'Blóðsykur hækkar'],
  edlilegt: ['Blóðsykur er eðlilegur', 'Lítið losnar af insúlíni og glúkagoni', 'Frumur nota jafn mikið og lifrin losar'],
}
const SKREF: { t: string; x: string; r: string[]; g: number }[] = [
  { t: 'Glúkósi fer inn', x: 'Glúkósi berst inn í beta-frumu manns um ferjupróteinin GLUT1 og GLUT2.', r: ['rorsman'], g: 0.2 },
  { t: 'Glúkókínasi skynjar', x: 'Ensímið glúkókínasi er hálfmettað við um 6 mmól/L af glúkósa. Hraði þess breytist því mikið nálægt því gildi og það virkar sem glúkósaskynjari.', r: ['wang97'], g: 0.35 },
  { t: 'ATP eykst', x: 'Efnaskipti glúkósa í hvatberum aukast og hlutfall ATP og ADP hækkar.', r: ['rorsman', 'choi'], g: 0.45 },
  { t: 'K⁺-göng lokast', x: 'ATP-næm K⁺-göng lokast. Við lágan glúkósa eru þau opin og halda himnuspennunni nálægt −70 til −80 mV.', r: ['rorsman'], g: 0.55 },
  { t: 'Himnan afskautast', x: 'Þegar göngin lokast afskautast himnan og rafvirkni frumunnar eykst.', r: ['choi', 'rorsman'], g: 0.68 },
  { t: 'Ca²⁺ hækkar', x: 'Rafvirknin veldur því að styrkur Ca²⁺ í umfrymi hækkar.', r: ['rorsman'], g: 0.8 },
  { t: 'Insúlín losnar', x: 'Ca²⁺ kemur af stað útfrymun. Seytikorn með insúlíni renna saman við himnuna og tæmast.', r: ['rorsman'], g: 1 },
]
const FRUMUR: Record<Teg, { n: string; h: string; x: string; b?: string; r?: string[] }> = {
  b: { n: 'Beta-fruma', h: 'Insúlín', x: 'Lækkar blóðsykur. Hár blóðsykur örvar losunina.', b: '317, 321' },
  a: { n: 'Alfa-fruma', h: 'Glúkagon', x: 'Hækkar blóðsykur. Lágur blóðsykur örvar losunina.', b: '317, 321' },
  d: { n: 'Delta-fruma', h: 'Sómatóstatín', x: 'Hamlar losun glúkagons. Það hefur verið sýnt í brisi rottu.', b: '467', r: ['xu'] },
  x: { n: 'Aðrar frumur', h: 'M.a. sómatóstatín og brisfjölpeptíð', x: 'Það sem eftir stendur af 100%. Delta-frumur eru taldar með.', b: '467', r: ['cabrera'] },
}

/** Blóðsykurinn yfir tíma með grænu belti fyrir eðlilegt gildi. */
function Sykurrit() {
  const c = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    let id = 0
    const f = () => {
      id = requestAnimationFrame(f)
      const e = c.current, x = e?.getContext('2d')
      if (!e || !x) return
      const d = Math.min(2, devicePixelRatio), b = e.clientWidth, h = e.clientHeight
      if (e.width !== Math.round(b * d) || e.height !== Math.round(h * d)) { e.width = Math.round(b * d); e.height = Math.round(h * d) }
      x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, b, h)
      const y = (v: number) => h - 4 - (v / 2.3) * (h - 8), W = b - 96
      x.fillStyle = 'rgba(90,210,150,.2)'; x.fillRect(0, y(EFRI), W, y(NEDRI) - y(EFRI))
      x.font = '14px "Schibsted Grotesk Variable", sans-serif'; x.fillStyle = '#8fe0b6'; x.fillText('eðlilegt', 6, y(1) + 5)
      const s = S.saga, nofn: [string, string][] = [['Blóðsykur', LIT.g], ['Insúlín', LIT.i], ['Glúkagon', LIT.k]]
      const endar = [0, 1, 2].map((k) => ({ k, y: y((s.at(-1)?.[k] ?? 0) * (k ? 1.6 : 1)) })).sort((p, q) => p.y - q.y)
      endar.forEach((p, i) => { if (i) p.y = Math.max(p.y, endar[i - 1].y + 15) })
      for (let i = 2; i >= 0; i--) if (endar[i].y > h - 5 - (2 - i) * 15) endar[i].y = h - 5 - (2 - i) * 15
      for (const k of [2, 1, 0]) { x.strokeStyle = nofn[k][1]; x.lineWidth = k ? 1.8 : 3.5; x.beginPath(); s.forEach((p, i) => x.lineTo((i / 260) * W, y(p[k] * (k ? 1.6 : 1)))); x.stroke(); x.fillStyle = nofn[k][1]; x.fillText(nofn[k][0], (Math.max(0, s.length - 1) / 260) * W + 8, endar.find((p) => p.k === k)!.y + 4) }
    }
    f()
    return () => cancelAnimationFrame(id)
  }, [])
  return <canvas ref={c} className="rit" role="img" aria-label="Blóðsykur, insúlín og glúkagon yfir tíma" />
}
function useAstand() {
  const [s, setS] = useState({ a: 'edlilegt' as keyof typeof HRING, n: 0, hlaup: false })
  useEffect(() => {
    const id = setInterval(() => {
      const a = astandG(), h = a === 'hatt' ? S.i * (S.madur === 't1' ? 0.4 : 1) : S.k, fyrri = S.saga.at(-8)?.[0] ?? S.g, nidur = S.g < fyrri - 0.006, upp = S.g > fyrri + 0.006
      const n = a === 'edlilegt' ? -1 : h < 0.12 ? 0 : h < 0.25 ? 1 : (a === 'hatt' ? nidur : upp) ? 3 : 2
      setS({ a, n, hlaup: S.hlaup })
    }, 150)
    return () => clearInterval(id)
  }, [])
  return s
}
function Nuna() {
  const { a, n } = useAstand()
  return <ol className="radir" aria-live="off">{HRING[a].map((x, i) => <li key={a + i} className={n < 0 || i === n ? 'nu' : i < n ? 'buid' : ''}>{x}</li>)}</ol>
}

const LENGD = 60
const VIDBURDIR = [['Máltíð', () => { S.matur += 0.75 }], ['Hlaup', () => { S.hlaup = true; bida(() => { S.hlaup = false }, 6500) }], ['Sætur drykkur', () => { S.matur += 0.5 }], ['Langt á milli máltíða', () => { S.fasta = 7 }]] as const
function Leikur() {
  const [s, setS] = useState({ gangur: false, t: LENGD, inni: 0, alls: 0, nu: '', buid: false })
  const met = Number(localStorage.getItem('sykurmet') ?? 0)
  const byrja = () => { nulla('heill', true); setS({ gangur: true, t: LENGD, inni: 0, alls: 0, nu: 'Haltu línunni í græna beltinu', buid: false }) }
  useEffect(() => { nulla('heill', true); return () => { S.handvirkt = false } }, [])
  useEffect(() => {
    if (!s.gangur) return
    let t = LENGD, inni = 0, alls = 0, i = 0, naest = LENGD - 4, nu = 'Haltu línunni í græna beltinu'
    const haetta = tifa(() => {
      t -= 0.1; alls++; if (S.g < EFRI && S.g > NEDRI) inni++
      if (t < naest) { const v = VIDBURDIR[i === 0 ? 0 : Math.floor(Math.random() * 4)]; v[1](); nu = v[0]; i++; naest -= 9 }
      if (t <= 0) { haetta(); const p = Math.round((inni / alls) * 100); if (p > Number(localStorage.getItem('sykurmet') ?? 0)) localStorage.setItem('sykurmet', String(p)); setS({ gangur: false, t: 0, inni, alls, nu, buid: true }) } else setS({ gangur: true, t, inni, alls, nu, buid: false })
    }, 100)
    return haetta
  }, [s.gangur])
  const gefa = (h: 'i' | 'k') => { S[h] = Math.min(1, S[h] + 0.22) }
  useEffect(() => { const f = (e: KeyboardEvent) => { if (e.repeat) return; if (e.key === 'ArrowLeft') gefa('i'); if (e.key === 'ArrowRight') gefa('k') }; addEventListener('keydown', f); return () => removeEventListener('keydown', f) }, [])
  const p = s.alls ? Math.round((s.inni / s.alls) * 100) : 0
  if (!s.gangur) return <>{s.buid ? <><p className="talning">Besti árangur {Math.max(met, p)}%</p><h2>{p}% tímans í jafnvægi</h2><p className="meginmal">Bris í heilbrigðum líkama gerir þetta allan sólarhringinn með neikvæðri afturvirkni. <H b="320, 321" /></p></> : <><h2>Vertu brisið</h2><p className="meginmal">Matur og hreyfing breyta blóðsykrinum. Þú losar hormónin. Haltu grænu línunni í beltinu í eina mínútu.</p><p className="smatt">Tvö hormón togast á: insúlín niður á við og glúkagon upp á við. Örvatakkarnir virka líka.</p></>}
    <div className="takkar"><button type="button" className="adal" onClick={byrja}>{s.buid ? 'Aftur' : 'Byrja'}</button></div></>
  return <><p className="talning">{Math.ceil(s.t)} sekúndur eftir, {p}% í jafnvægi</p><h2>{s.nu}</h2>
    <div className="hormonatakkar"><button type="button" style={{ ['--c' as string]: LIT.i }} onPointerDown={() => gefa('i')} onClick={(e) => { if (e.detail === 0) gefa('i') }}><b>Insúlín</b><span>lækkar</span></button><button type="button" style={{ ['--c' as string]: LIT.k }} onPointerDown={() => gefa('k')} onClick={(e) => { if (e.detail === 0) gefa('k') }}><b>Glúkagon</b><span>hækkar</span></button></div></>
}

export default function Blodsykur({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState<Ham>('stjorn'), [hver, setHver] = useState<Madur>('heill'), [hlaup, setHlaup] = useState(false)
  const [skref, setSkref] = useState(0), [g, setG] = useState(0.2)
  const [teg, setTeg] = useState<'madur' | 'mus'>('madur'), [valin, setValin] = useState<Teg | null>(null), [sneid, setSneid] = useState(0)
  useEffect(() => { nulla('heill') }, [])
  const glu = (v: number) => { BETA.g = v; setG(v) }
  const skipta = (h: Ham) => { setHam(h); setHlaup(false); if (h === 'stjorn') { nulla('heill'); setHver('heill') } if (h === 'beta') { setSkref(0); glu(0.2) } }
  const velja = (m: Madur) => { setHver(m); setHlaup(false); nulla(m) }
  const f = FOLK.find((x) => x[0] === hver)!, sk = SKREF[skref]
  const hl: [Teg, string][] = teg === 'madur' ? [['b', '57,1%'], ['a', '32,6%'], ['d', '10,2%']] : [['b', '77%'], ['a', '18%'], ['x', 'um 5%']]
  const fr = valin ? FRUMUR[valin] : null
  const blad = ham === 'leikur' ? <Leikur /> : ham === 'stjorn' ? (
    <><div className="valkostir i-rod" role="group" aria-label="Hver">{FOLK.map(([m, t]) => <button key={m} type="button" aria-pressed={m === hver} onClick={() => velja(m)}>{t}</button>)}</div>
      <p className="meginmal">{f[2]} <H b={f[3]} /></p>
      <h3 className="lidan">Hvað á að gera?</h3>
      <div className="takkar"><button type="button" className="adal" onClick={() => { S.matur = Math.min(2, S.matur + 0.9) }}>Borða máltíð</button><button type="button" aria-pressed={hlaup} onClick={() => { S.hlaup = !hlaup; setHlaup(!hlaup) }}>{hlaup ? 'Hætta að hlaupa' : 'Hlaupa'}</button><button type="button" onClick={() => { S.matur = 0; S.fasta = 10 }}>Fasta</button>{hver !== 'heill' && <button type="button" onClick={() => { S.i = Math.min(1.6, S.i + (hver === 't2' ? 1.2 : 0.55)) }}>Sprauta insúlíni</button>}</div>
      <Nuna /></>
  ) : ham === 'beta' ? (
    <><p className="talning">{skref + 1} / {SKREF.length}</p><h2>{sk.t}</h2><p className="meginmal">{sk.x} <H r={sk.r} /></p>
      <div className="takkar"><button type="button" disabled={!skref} onClick={() => { setSkref(skref - 1); glu(SKREF[skref - 1].g) }}>Til baka</button><button type="button" className="adal" onClick={() => { const n = (skref + 1) % SKREF.length; setSkref(n); glu(SKREF[n].g) }}>{skref === SKREF.length - 1 ? 'Byrja aftur' : 'Áfram'}</button></div>
      <div className="styrkur"><label><span>Glúkósi í blóði</span><input type="range" min="0" max="1" step="0.01" value={g} onChange={(e) => glu(+e.target.value)} /></label></div>
      <p className="smatt">Dragðu sleðann og sjáðu hvenær göngin lokast og insúlín losnar.</p></>
  ) : (
    <><div className="valkostir i-rod" role="group" aria-label="Tegund"><button type="button" aria-pressed={teg === 'madur'} onClick={() => { setTeg('madur'); setValin(null) }}>Maður</button><button type="button" aria-pressed={teg === 'mus'} onClick={() => { setTeg('mus'); setValin(null) }}>Mús</button></div>
      <ul className="hormonaval">{hl.map(([t, h]) => <li key={t}><button type="button" aria-pressed={t === valin} onClick={() => setValin(t === valin ? null : t)}><i style={{ background: TLIT[t] }} /><b>{FRUMUR[t].n} {h}</b><span>{FRUMUR[t].h}</span></button></li>)}</ul>
      {fr ? <p className="meginmal">{fr.x} <H b={fr.b} r={fr.r} /></p> : <p className="meginmal">{teg === 'madur' ? <>Um 1% kirtilfrumna brissins er í briseyjum. Í manni eru frumugerðirnar dreifðar um eyjuna. <H b="467" r={['cabrera']} /></> : <>Í nagdýrum mynda beta-frumur kjarna með möttli úr öðrum frumum. Sneiddu eyjuna til að sjá það. <H r={['cabrera']} /></>}</p>}
      <div className="styrkur"><label><span>Sneiða eyjuna</span><input type="range" min="0" max="1" step="0.01" value={sneid} onChange={(e) => setSneid(+e.target.value)} /></label></div>
      <p className="smatt">{teg === 'madur' ? <>Hlutföll úr brisi eins heilbrigðs gjafa. <H r={['ionescu']} /> Þau eru breytileg milli eyja. </> : null}Skýringarmynd.</p></>
  )
  const rit = ham === 'stjorn' || ham === 'leikur'
  return (
    <Leiksvid titill="Blóðsykurinn" heim={heim} ham={ham} hamir={[['stjorn', 'Stjórnborðið'], ['leikur', 'Vertu brisið'], ['beta', 'Inni í beta-frumu'], ['eyja', 'Briseyjan']]} onHam={skipta} lykill={ham === 'leikur' ? ham : `${ham}${skref}${hver}${teg}${valin}`} blad={blad} nidri={rit && <Sykurrit />}>
      {rit ? <Strigi key="s" horn={HORN} hlidrun={0.13} ljomi={0.3} min={5} lysing="Smáþarmar, lifur, bris og vöðvi tengd með æð. Glúkósi og hormón ferðast á milli."><Suspense fallback={null}><Stjornbord /></Suspense></Strigi>
        : ham === 'beta' ? <Strigi key="b" horn={NAER} hlidrun={0.13} ljomi={0.3} min={4} lysing="Beta-fruma með jónagöngum, hvatbera og seytikornum"><Betafruma skref={skref} /></Strigi>
          : <Strigi key="e" horn={EYJA} hlidrun={0.13} ljomi={0.2} min={4} lysing="Briseyja úr hundruðum frumna"><Eyja teg={teg} valin={valin} sneid={sneid} /></Strigi>}
    </Leiksvid>
  )
}
