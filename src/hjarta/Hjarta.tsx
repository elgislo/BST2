import { Blad, useSimavidmot } from '../svid/Blad'
import { Kastljos } from '../svid/kastljos'
import { Hledsla } from '../svid/Hledsla'
import { Haus } from '../svid/Haus'
import { Radval } from '../svid/Radval'
import { tilBaka } from '../svid/leid'
import { Kaflaforsida, useKaflaforsida } from '../svid/Kaflaforsida'
import { Hradastilling } from '../svid/hradi'
import { SimaBlad, Simastillingar, useNytt, useSnerting } from '../svid/Simi'
import { setjaFellt } from '../svid/Blad'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { alls, astand, ekg, ekgAlls, GATTASLAG, hlustendur, HV_FRA, HV_LENGD, HVOLFASLAG, klukka, lengd, rummal, slokun, TAKKAR, type Bilun, type Fasi } from './hringur'
import HjartaSena, { type SenuStada } from './HjartaSena'
import { FASAR, FLAEDI, FRAMAN, LEID, NOFN, PROFHLUTAR, RAFBOD, YFIRLIT, type Ham } from './gogn'
import { leidir, N } from './blod'

const HAMIR: [Ham, string][] = [['hlutar', 'Líffærið'], ['flaedi', 'Blóðflæði'], ['rafbod', 'Rafboð'], ['hringur', 'Hjartahringur'], ['prof', 'Prófa mig']]
export const LITIR: Record<Fasi, string> = { slokun: '#c9b3c0', gattir: '#ffc45a', hvolf: '#ff5a55' }

/** Rafritið er teiknað eftir sömu klukku og hjartað slær eftir. */
export function Rit({ skrubba }: { skrubba: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current!, x = c.getContext('2d')!
    let id = 0
    const teikna = () => {
      id = requestAnimationFrame(teikna)
      const d = Math.min(2, devicePixelRatio), w = c.clientWidth, h = c.clientHeight
      if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d) }
      x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, w, h)
      const T = lengd(), R = slokun(), fj = skrubba ? 1 : Math.max(2, Math.min(6, w / 230)), nu = klukka.t / T
      const botn = h * 0.76, Y = (v: number) => botn - v * h * 0.55
      const bilX = w / fj, B = klukka.bilun
      // Bakgrunnur fasa
      for (let k = 0; k < Math.ceil(fj); k++) for (const [f, a, b] of [['gattir', R, R + GATTASLAG], ['hvolf', R + GATTASLAG, T]] as const) {
        if (f === 'gattir' ? B === 'sa' || B === 'tif' : B === 'av') continue
        x.fillStyle = LITIR[f] + (skrubba ? '2e' : '66'); x.fillRect((k + a / T) * bilX, skrubba ? 0 : h - 3, ((b - a) / T) * bilX, skrubba ? h : 3)
      }
      const slag = skrubba ? 0 : klukka.slog % Math.ceil(fj), hofud = (slag + nu) * bilX, grunnur = skrubba ? 0 : (klukka.slog - slag) * T
      if (B === 'av') for (let a = HV_FRA + Math.floor((grunnur - HV_FRA) / HV_LENGD) * HV_LENGD; a < grunnur + fj * T; a += HV_LENGD) { x.fillStyle = LITIR.hvolf + '66'; x.fillRect(((a - grunnur) / T) * bilX, h - 3, (HVOLFASLAG / T) * bilX, 3) }
      const lina = (fra: number, til: number, st: string, br: number) => {
        x.beginPath()
        for (let p = Math.max(0, fra); p <= Math.min(w, til); p += 0.75) { const v = skrubba ? ekg((p / w) * T) : ekgAlls(grunnur + (p / bilX) * T); if (p === Math.max(0, fra)) x.moveTo(p, Y(v)); else x.lineTo(p, Y(v)) }
        x.strokeStyle = st; x.lineWidth = br; x.lineJoin = 'round'; x.stroke()
      }
      lina(0, w, 'rgba(255,235,230,.16)', 1.5)
      lina(hofud - bilX * (skrubba ? 1 : 1.6), hofud, '#ffd9cf', 2.2)
      x.fillStyle = '#fff'; x.shadowColor = '#ff6a5c'; x.shadowBlur = 16; x.beginPath(); x.arc(hofud, Y(skrubba ? ekg(klukka.t) : ekgAlls(alls())), 4, 0, 7); x.fill(); x.shadowBlur = 0
      if (skrubba) {
        x.font = "600 13px 'Schibsted Grotesk Variable', sans-serif"; x.textAlign = 'center'; x.fillStyle = 'rgba(255,240,235,.9)'
        for (const [n, t, v] of TAKKAR()) if (n !== 'P' || B !== 'tif') x.fillText(n, (t / T) * w + (n === 'QRS' ? 24 : 0), Y(v) - 10 + (n === 'QRS' ? 14 : 0))
      }
    }
    teikna()
    return () => cancelAnimationFrame(id)
  }, [skrubba])
  const faera = (e: React.PointerEvent) => {
    if (!skrubba || !(e.buttons & 1 || e.type === 'pointerdown')) return
    const r = e.currentTarget.getBoundingClientRect()
    klukka.stopp = true
    klukka.t = Math.min(0.999, Math.max(0, (e.clientX - r.left) / r.width)) * lengd()
  }
  return <canvas ref={ref} className={`rit ${skrubba ? 'skrubb' : ''}`} onPointerDown={(e) => { if (skrubba) e.currentTarget.setPointerCapture(e.pointerId); faera(e) }} onPointerMove={faera} role="img" aria-label="Skýringarteikning af hjartalínuriti sem fylgir hjartslættinum" />
}

/** Hljóðin tvö koma af lokunum: lúbb (AV-lokur) og dúbb (hálfmánalokur). Búin til í vafranum. */
export function useHljod(a: boolean) {
  useEffect(() => {
    if (!a) return
    const ac = new AudioContext()
    const f = (h: 'lubb' | 'dupp') => {
      const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(), l = h === 'lubb' ? 0.15 : 0.09
      o.frequency.setValueAtTime(h === 'lubb' ? 78 : 118, t); o.frequency.exponentialRampToValueAtTime(h === 'lubb' ? 42 : 64, t + l)
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(h === 'lubb' ? 0.9 : 0.6, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + l)
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + l + 0.02)
    }
    hlustendur.add(f)
    return () => { hlustendur.delete(f); void ac.close() }
  }, [a])
}

function Hringurinn({ tif, setTif }: { tif: boolean; setTif: (t: boolean) => void }) {
  const [s, setS] = useState(() => ({ ...astand(), ml: rummal(), stopp: klukka.stopp }))
  useEffect(() => { const id = setInterval(() => setS({ ...astand(), ml: rummal(), stopp: klukka.stopp }), 50); return () => clearInterval(id) }, [])
  const f = FASAR[s.fasi]
  return (
    <>
      <h2 style={tif ? undefined : { color: LITIR[s.fasi] }}>{tif ? 'Hvað ef gáttirnar titra?' : f.t}</h2>
      {tif ? <Mal>Rafboðin hringsóla um gáttirnar svo þær titra í stað þess að dragast saman. Blóðið rennur þá aðeins sjálft niður og hjartað dælir 20 til 30% minna. <H b="Gu 152" /></Mal> : <Mal>{f.x} <H b={f.b} r={f.r} /></Mal>}
      <div className="maelar">
        <div className="blodmaelir"><span>Blóð í hvoru hvolfi</span><b>{Math.round(s.ml)} mL</b><i><u style={{ width: `${(s.ml / 130) * 100}%` }} /></i></div>
      </div>
      <div className="takkar"><button type="button" className="adal" onClick={() => { klukka.stopp = !klukka.stopp; setS({ ...s, stopp: klukka.stopp }) }}>{s.stopp ? 'Spila' : 'Stöðva'}</button><button type="button" onClick={() => setTif(!tif)}>{tif ? 'Láta gáttirnar slá aftur' : 'Hvað ef gáttirnar titra?'}</button></div>
      {tif ? <Mal>Þetta heitir gáttatif. Fólk getur lifað með því árum saman, en púlsinn verður óreglulegur. Blóðið stendur kyrrt í gáttunum og getur storknað þar. <H b="Gu 152; Ro 86, 87" /></Mal>
        : <Mal className="smatt">Eitt slag í hvíld tekur 0,8 sekúndur. Á þeim tíma þarf hjartað bæði að fyllast og tæmast. <H b="Gu 105; 362" /></Mal>}
      <Mal className="smatt">Dragðu eftir línuritinu neðst til að fara fram og til baka í slaginu. Rúmmálið milli mældra gilda bókarinnar er teiknað.</Mal>
    </>
  )
}

/** Hvað hjartað er að gera á þessu augnabliki, í einni línu. */
function Nuna() {
  const [f, setF] = useState<Fasi>(() => astand().fasi)
  useEffect(() => { const id = setInterval(() => setF(astand().fasi), 40); return () => clearInterval(id) }, [])
  const T: Record<Fasi, [string, string]> = { slokun: ['Hjartað slakar á', 'Blóð rennur um opnar AV-lokur niður í hvolfin'], gattir: ['Gáttir dragast saman', 'Síðasta blóðið þrýstist niður í hvolfin'], hvolf: ['Hvolf dragast saman', 'AV-lokur lokast og blóð fer út um hálfmánalokur'] }
  return <Mal sem="div" className="nuna">{(['slokun', 'gattir', 'hvolf'] as Fasi[]).map((x) => <p key={x} className={x === f ? 'virkt' : ''} style={{ ['--c' as string]: LITIR[x] }}><b>{T[x][0]}</b><span>{T[x][1]}</span></p>)}</Mal>
}

const stokka = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] } return b }

export default function Hjarta({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState<Ham>('hlutar')
  const [k, setK] = useState(-1)
  const [valid, setValid] = useState<string | null>(null)
  const [opidH, setOpid] = useState(false), [gegn, setGegn] = useState(false)
  const [flug, setFlug] = useState(false)
  const [hljod, setHljod] = useState(false), [bilun, setBilun] = useState<Bilun>('')
  const [puls, setPuls] = useState(75)
  const [tilbuid, setTilbuid] = useState(false)
  const [rod, setRod] = useState(() => stokka(PROFHLUTAR))
  const [prof, setProf] = useState({ i: 0, rett: 0, svar: null as null | { rett: boolean; n: string } })
  const [gerd, setGerd] = useState<'finna' | 'naest'>('finna')
  const [leid, setLeid] = useState({ i: 0, rett: 0, rangt: '' })
  const kostir = useMemo(() => { const r = LEID[leid.i + 1]; return r ? stokka([r, ...stokka(LEID.filter((x) => x !== r && x !== LEID[leid.i])).slice(0, 2)]) : [] }, [leid.i])
  const flugstada = useRef(0)
  const rot = useRef<HTMLDivElement>(null)
  const ny = useNytt(), Spjald = ny ? SimaBlad : Blad
  useSimavidmot(rot, `${ham}-${k}`)
  useSnerting(rot, ny)
  useHljod(hljod)
  useEffect(() => { klukka.pulsslog = puls }, [puls])
  useEffect(() => { klukka.hradi = flug ? 0.6 : ham === 'rafbod' ? 0.1 : ham === 'hringur' ? 0.25 : ham === 'hlutar' ? 1 : 0.5 }, [ham, flug])
  useEffect(() => { klukka.bilun = bilun }, [bilun])
  useEffect(() => () => { klukka.stopp = false; klukka.hradi = 1; klukka.bilun = '' }, [])
  const hvadEf = (b: Bilun) => { setK(-1); setBilun(b) }

  const skref = ham === 'flaedi' ? FLAEDI : ham === 'rafbod' ? RAFBOD : null
  const nu = skref && k >= 0 ? skref[k] : null
  const skipta = (h: Ham) => {
    setHam(h); setK(-1); setBilun(''); setValid(null); setFlug(false); klukka.stopp = false
    setOpid(false)
    // Prófið opnar spjaldið svo hægt sé að velja gerð. Það víkur aftur þegar smellt er á hjartað.
    if (ny && h === 'prof') setjaFellt(false)
    if (h === 'prof') { setLeid({ i: 0, rett: 0, rangt: '' }); setRod(stokka(PROFHLUTAR)); setProf({ i: 0, rett: 0, svar: null }) }
  }
  const faersla = useCallback((i: number) => {
    const g = leidir[0].hlid, m = [g.gatt - 20, g.thri - 14, g.lungna - 40, g.lungna + 40, g.vgatt - 30, g.mitur - 16, g.osaed - 60, g.osaed + 14]
    let r = 0
    m.forEach((v, j) => { if (i >= v) r = j })
    setK(i > N ? 0 : r)
  }, [])
  const svaraLeid = (n: string) => { if (leid.i >= LEID.length - 1) return; if (n === LEID[leid.i + 1]) setLeid({ i: leid.i + 1, rett: leid.rett + (leid.rangt ? 0 : 1), rangt: '' }); else setLeid({ ...leid, rangt: n }) }
  const smella = (n: string) => {
    if (ham !== 'prof') { if (ham === 'flaedi') setK(-1); setValid(n === valid ? null : n); return }
    if (gerd === 'naest') { svaraLeid(n.replace(/gattveggur$/, 'gatt')); return }
    if (prof.svar || prof.i >= rod.length) return
    const n2 = /gattveggur/.test(n) ? n.replace('veggur', '') : n
    const rett = n2 === rod[prof.i]
    setProf({ ...prof, rett: prof.rett + (rett ? 1 : 0), svar: { rett, n } }); setValid(rod[prof.i])
    if (ny) setjaFellt(true)
  }
  const naesta = () => { setProf({ ...prof, i: prof.i + 1, svar: null }); setValid(null) }
  const F = useKaflaforsida(HAMIR, ham, skipta, `${ham}-${valid}`), bak = tilBaka(heim, F.a ? undefined : F.yfirlit), upp = useRef(bak.fara)
  upp.current = bak.fara
  // Gegnsætt sýnir öll hólfin í einu. Í „Hlutar“ má líka opna hjartað án þess að það verði gegnsætt.
  const opid = gegn || (ham === 'hlutar' && opidH)
  const s: SenuStada = useMemo(() => ({ ham, bil: ham === 'flaedi' && k >= 0 ? k : ham === 'prof' && gerd === 'naest' ? [0, 1, 2, 2, 3, 3, 4, 4, 5, 6, 6, 7][leid.i] : null, valid: ham === 'prof' && gerd === 'naest' ? LEID[leid.i] : nu ? nu.valid : ham === 'rafbod' && bilun ? 'av' : valid, opid: ham === 'hringur' || (ham === 'prof' && gerd === 'finna') || opid, allt: gegn, flug, hofn: ham === 'prof' && gerd === 'finna' && !prof.svar }), [ham, bilun, nu, valid, opid, gegn, flug, prof.svar, k, gerd, leid.i])
  const horn = nu ? nu.horn : !opid && ham !== 'rafbod' && s.valid && ham !== 'hringur' && !(ham === 'prof' && gerd === 'finna') ? FLAEDI.find((x) => x.valid === s.valid || x.holf === s.valid)?.horn ?? YFIRLIT : ham === 'rafbod' || (!opid && (ham === 'hlutar' || ham === 'flaedi')) ? FRAMAN : YFIRLIT
  const v = valid && !nu ? NOFN[valid] : null

  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === 'INPUT') return
      if (skref && e.key === 'ArrowRight') setK((x) => Math.min(skref.length - 1, x + 1))
      if (skref && e.key === 'ArrowLeft') setK((x) => Math.max(-1, x - 1))
      if (e.key === 'Escape') { if (flug) setFlug(false); else upp.current() }
    }
    addEventListener('keydown', f)
    return () => removeEventListener('keydown', f)
  }, [skref, flug])

  const leidarkort = <ol className="leidarkort" aria-label="Leið blóðsins">{FLAEDI.map((x, i) => <li key={x.k} className={i < 3 ? 'blatt' : i === 3 ? 'skipti' : 'rautt'}><button type="button" aria-pressed={i === k || (k < 0 && !!valid && (x.valid === valid || x.holf === valid))} onClick={() => { setFlug(false); setValid(null); setK(i) }}>{x.k}</button></li>)}</ol>
  return (
    <div className={`leiksvid ${flug ? 'flug' : ''} ${ny ? 's-ny' : ''} ${F.a ? 'k-fram' : ''}`} ref={rot} data-ham={F.a ? undefined : ham}>
      <div className={`svidsmynd ${tilbuid ? 'inn' : ''}`}><HjartaSena ny={ny} s={s} sjonarhorn={horn} onVelja={ham === 'rafbod' || flug ? undefined : smella} flug={flugstada} faersla={faersla} tilbuid={() => setTilbuid(true)} /></div>
      {!tilbuid && <p className="hledsla">Sæki hjartað</p>}
      <Haus titill="Hjartað" bak={bak} hamir={HAMIR} ham={ham} onHam={F.velja} fram={F.a} yfirlit={F.yfirlit} />

      {F.a ? <Kaflaforsida hamir={HAMIR} velja={F.velja} ny={ny} /> : <Spjald lykill={`${ham}-${k}-${valid}-${flug}-${bilun}`}>
        {ham === 'flaedi' && !nu && !v && <><h2>Fylgdu blóðinu</h2><Mal>Blóðið fer alltaf sömu leið, því lokurnar hleypa því aðeins í aðra áttina. Leki loka rennur hluti þess til baka og hjartað þarf að dæla honum aftur. <H b="Gu 106, 268" /></Mal><Mal className="smatt">{opid ? 'Hér sjást öll hólfin og lokurnar í einu.' : 'Smelltu á hjartað. Veggurinn opnast þar sem þú smellir.'} Blá blóðkorn eru súrefnissnauð og rauð súrefnisrík.</Mal><Nuna />
          <div className="takkar"><button type="button" className="adal" onClick={() => setK(0)}>Rekja leiðina</button><button type="button" onClick={() => { flugstada.current = 0; setFlug(true); if (ny) setjaFellt(true) }}>Fljúga með blóðinu</button><button type="button" aria-pressed={gegn} onClick={() => setGegn(!gegn)}>Gegnsætt</button></div>
          </>}
        {ham === 'rafbod' && !nu && bilun === 'sa' && <><h2>Hvað ef SA-hnúturinn þagnar?</h2><Mal>Þá tekur AV-hnúturinn við. Hann getur líka kveikt á sér sjálfur, en aðeins 40 til 60 sinnum á mínútu. Venjulega er SA-hnúturinn alltaf á undan honum. <H b="Gu 119" /></Mal><Mal>Hjartað slær því áfram, en hægar. Gáttirnar standa kyrrar og P-takkinn hverfur af línuritinu. Þetta er sjaldgæft. <H b="Gu 144" /></Mal><div className="takkar"><button type="button" className="adal" onClick={() => hvadEf('')}>Til baka</button><button type="button" onClick={() => hvadEf('av')}>Hvað ef boðið kemst ekki niður?</button></div></>}
        {ham === 'rafbod' && !nu && bilun === 'av' && <><h2>Hvað ef boðið kemst ekki niður?</h2><Mal>Gáttirnar slá áfram á sínum hraða en boðið stoppar hjá AV-hnútnum. Purkinje-þræðirnir í hvolfunum taka þá við og slá 15 til 40 sinnum á mínútu, óháð gáttunum. <H b="Gu 119, 145" /></Mal><Mal>Það tekur þá 5 til 20 sekúndur að fara af stað. Á meðan fær heilinn ekkert blóð og það líður yfir fólk. Þetta gerist til dæmis þegar kransæð þrengist eða ör þrýstir á leiðina. Flestir fá gangráð. <H b="Gu 119, 144, 145" /></Mal><div className="takkar"><button type="button" className="adal" onClick={() => hvadEf('')}>Til baka</button><button type="button" onClick={() => hvadEf('sa')}>Hvað ef SA-hnúturinn þagnar?</button></div></>}
        {ham === 'rafbod' && !nu && !bilun && <><h2>Hvað lætur hjartað slá?</h2><Mal>Hjartað ræsir sig sjálft. Sérhæfðar vöðvafrumur kveikja boð aftur og aftur og aðrar bera það hratt um hjartað. Röðin skiptir öllu: gáttirnar fyrst og hvolfin rétt á eftir. <H b="Gu 115" /></Mal>
          <div className="takkar"><button type="button" className="adal" onClick={() => setK(0)}>Rekja boðið</button><button type="button" onClick={() => hvadEf('sa')}>Hvað ef SA-hnúturinn þagnar?</button><button type="button" onClick={() => hvadEf('av')}>Hvað ef boðið kemst ekki niður?</button></div>
          <Mal className="smatt">Sýnt á tíunda hluta hraðans. Leiðslukerfið er teiknað eftir lýsingu bókarinnar.</Mal></>}
        {nu && skref && <><p className="talning">{k + 1} / {skref.length}</p><h2>{nu.t}</h2><Mal>{nu.x} <H b={nu.b} /></Mal>{ham === 'flaedi' && !flug && <Nuna />}
          <div className="takkar">{flug ? <button type="button" onClick={() => setFlug(false)}>Hætta flugi</button> : <><button type="button" onClick={() => setK(k - 1)}>{k === 0 ? 'Yfirlit' : 'Til baka'}</button><button type="button" className="adal" onClick={() => setK(k === skref.length - 1 ? -1 : k + 1)}>{k === skref.length - 1 ? 'Ljúka' : 'Áfram'}</button>{ham === 'flaedi' && <button type="button" aria-pressed={gegn} onClick={() => setGegn(!gegn)}>Gegnsætt</button>}{ham === 'rafbod' && (k === 0 || k === 2) && <button type="button" onClick={() => hvadEf(k ? 'av' : 'sa')}>{k ? 'Hvað ef boðið stoppar hér?' : 'Hvað ef hann þagnar?'}</button>}</>}</div></>}
        {ham === 'hringur' && !v && <Hringurinn tif={bilun === 'tif'} setTif={(t) => setBilun(t ? 'tif' : '')} />}
        {ham === 'hlutar' && !v && <><h2>Hjartað er tvær dælur</h2><Mal>Hægri helmingurinn sendir blóðið til lungnanna eftir súrefni og sá vinstri út um allan líkamann. Í hvorum helmingi er gátt sem tekur við blóðinu og hvolf sem dælir því áfram. <H b="Gu 101" /></Mal>
          <Mal>Það liggur á milli lungnanna, á bak við bringubeinið. Hætti það að dæla fær heilinn ekkert blóð og fólk missir meðvitund á 5 til 10 sekúndum. <H b="Gr 128" r={['whinnery13', 'anoxia24']} /></Mal></>}
        {v && ham !== 'prof' && <><h2>{v.nafn}</h2>{v.latina && <p className="latina">{v.latina}</p>}<Mal>{v.x} <H b={v.b} /></Mal>{ham !== 'hlutar' && <div className="takkar"><button type="button" onClick={() => setValid(null)}>Loka</button>{ham === 'flaedi' && <button type="button" aria-pressed={gegn} onClick={() => setGegn(!gegn)}>Gegnsætt</button>}</div>}</>}
        {ham === 'hlutar' && <div className="takkar">{v && <button type="button" onClick={() => setValid(null)}>Allt hjartað</button>}<button type="button" className="adal" onClick={() => { setOpid(!opidH); setGegn(false); setValid(null) }}>{opidH ? 'Loka hjartanu' : 'Skera í tvennt'}</button><button type="button" aria-pressed={gegn} onClick={() => setGegn(!gegn)}>Gegnsætt</button></div>}
        {ham === 'hlutar' && !v && <Mal className="smatt">Smelltu á hluta til að sjá hvað hann gerir. Veggurinn opnast þar sem þú smellir.</Mal>}
        {ham === 'prof' && <div className="takkar s-val"><button type="button" aria-pressed={gerd === 'finna'} onClick={() => { setGerd('finna'); if (ny) setjaFellt(true) }}>Finndu hlutann</button><button type="button" aria-pressed={gerd === 'naest'} onClick={() => { setGerd('naest'); if (ny) setjaFellt(false) }}>Hvert næst?</button></div>}
        {ham === 'prof' && gerd === 'naest' && (leid.i < LEID.length - 1 ? <><p className="talning">{leid.i + 1} / {LEID.length - 1}, {leid.rett} rétt í fyrstu tilraun</p><h2>Blóðið er hér: {NOFN[LEID[leid.i]].nafn.toLowerCase()}</h2><Mal>Hvert fer það næst?</Mal>
          <div className="valkostir">{kostir.map((x) => <button key={x} type="button" className={x === leid.rangt ? 'svar-rangt' : ''} onClick={() => svaraLeid(x)}>{NOFN[x].nafn}</button>)}</div>{leid.rangt && <p className="domur rangt">Ekki þangað. Reyndu aftur.</p>}</>
          : <><h2>Hringnum er lokað</h2><Mal>{leid.rett} af {LEID.length - 1} rétt í fyrstu tilraun. Úr ósæðinni fer blóðið um líkamann og aftur í hægri gátt. <H b="Gu 101" /></Mal><div className="takkar"><button type="button" className="adal" onClick={() => setLeid({ i: 0, rett: 0, rangt: '' })}>Aftur</button></div></>)}
        {ham === 'prof' && gerd === 'finna' && (prof.i < rod.length ? <><p className="talning">{prof.i + 1} / {rod.length}, {prof.rett} rétt</p><h2>Finndu: {NOFN[rod[prof.i]].nafn.toLowerCase()}</h2>
          {prof.svar ? <><p className={`domur ${prof.svar.rett ? 'rett' : 'rangt'}`}>{prof.svar.rett ? 'Rétt.' : `Þetta var ${(NOFN[prof.svar.n]?.nafn ?? 'annar hluti').toLowerCase()}. Rétti hlutinn lýsist upp.`}</p><Mal>{NOFN[rod[prof.i]].x} <H b={NOFN[rod[prof.i]].b} /></Mal><div className="takkar"><button type="button" className="adal" onClick={naesta}>Næsta</button></div></> : <Mal>Smelltu á réttan stað á hjartanu.</Mal>}</>
          : <><h2>{prof.rett} af {rod.length} rétt</h2><div className="takkar"><button type="button" className="adal" onClick={() => skipta('prof')}>Aftur</button></div></>)}
      </Spjald>}
      <Kastljos lykill={`${ham}-${k}-${valid}-${flug}`} />
      <Hledsla />{!ny && <Hradastilling />}
      {ny ? <Simastillingar>
        <label className="s-reitur" htmlFor="puls"><span>Púls</span><b>{puls}</b><input id="puls" type="range" min="50" max="120" value={puls} onChange={(e) => setPuls(+e.target.value)} /></label>
        <div className="s-reitur"><span>Hjartahljóð</span><button type="button" aria-pressed={hljod} onClick={() => setHljod(!hljod)}>{hljod ? 'Á' : 'Af'}</button></div>
      </Simastillingar> : !F.a && <aside className="stillingar">
        <label htmlFor="puls"><span>Púls</span><b>{puls}</b><input id="puls" type="range" min="50" max="120" value={puls} onChange={(e) => setPuls(+e.target.value)} /></label>
        <button type="button" aria-pressed={hljod} onClick={() => setHljod(!hljod)}>Hljóð</button>
      </aside>}

      <footer className="botn">
        {(ham === 'rafbod' || ham === 'hringur') && <Rit skrubba={ham === 'hringur'} />}
        {ham === 'flaedi' && !ny && !F.a && leidarkort}
        {ny && ham === 'flaedi' && (k >= 0 || flug) && <div className="s-leid"><button type="button" aria-label="Hætta að rekja leiðina" onClick={() => { setFlug(false); setValid(null); setK(-1) }}><span aria-hidden="true">×</span></button>{leidarkort}</div>}
        {ny && <Radval />}
      </footer>
    </div>
  )
}
