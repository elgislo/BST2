import { useEffect, useRef, useState } from 'react'
import { H, Kafli, Val } from '../components/Smatt'

const SMAX = 20
function MichaelisMenten() {
  const [Vmax, setVmax] = useState(80)
  const [Km, setKm] = useState(4)
  const [S, setS] = useState(4)
  const v = (s: number) => (Vmax * s) / (Km + s)
  const X = (s: number) => 52 + (s / SMAX) * 430
  const Y = (h: number) => 270 - (h / 100) * 240
  const lina = Array.from({ length: 101 }, (_, i) => { const s = (i / 100) * SMAX; return `${i ? 'L' : 'M'}${X(s).toFixed(1)} ${Y(v(s)).toFixed(1)}` }).join('')
  const f = (n: number) => String(Math.round(n * 10) / 10).replace('.', ',')
  return (
    <div className="svid jafnt">
      <svg viewBox="0 0 500 320" className="graf" role="img" aria-label={`Michaelis-Menten ferill, hraði ${f(v(S))} við styrk ${f(S)}`}>
        {[0, 25, 50, 75, 100].map((h) => <g key={h}><line x1="52" x2="482" y1={Y(h)} y2={Y(h)} className="net" /><text x="44" y={Y(h) + 4} textAnchor="end">{h}</text></g>)}
        {[0, 5, 10, 15, 20].map((s) => <text key={s} x={X(s)} y="290" textAnchor="middle">{s}</text>)}
        <line x1="52" x2="482" y1={Y(Vmax)} y2={Y(Vmax)} className="vmax" /><text x="478" y={Y(Vmax) - 7} textAnchor="end" className="feitt">Vmax</text>
        <path d={`M${X(Km)} ${Y(0)}V${Y(Vmax / 2)}H52`} className="km" /><text x={X(Km) + 6} y={Y(0) - 8} className="feitt">Km</text>
        <path d={lina} className="ferill" />
        <circle cx={X(S)} cy={Y(v(S))} r="7" className="punktur" />
        <text x="267" y="312" textAnchor="middle">Styrkur hvarfefnis [S]</text>
        <text transform="translate(12 150) rotate(-90)" textAnchor="middle">Hraði v</text>
      </svg>
      <div className="hlid">
        <p className="jafna">v = Vmax · [S] / (Km + [S]) = <b>{f(v(S))}</b></p>
        <label className="sledi" htmlFor="mm-s"><span>[S] <b>{f(S)}</b></span><input id="mm-s" type="range" min="0" max={SMAX} step="0.5" value={S} onChange={(e) => setS(+e.target.value)} /></label>
        <label className="sledi" htmlFor="mm-km"><span>Km <b>{f(Km)}</b></span><input id="mm-km" type="range" min="1" max="12" step="0.5" value={Km} onChange={(e) => setKm(+e.target.value)} /></label>
        <label className="sledi" htmlFor="mm-v"><span>Vmax <b>{f(Vmax)}</b></span><input id="mm-v" type="range" min="20" max="95" step="5" value={Vmax} onChange={(e) => setVmax(+e.target.value)} /></label>
        <p>Þegar [S] er jafnt Km er hraðinn nákvæmlega helmingur af Vmax. Stilltu [S] á sama gildi og Km og berðu saman. Hraðinn er í réttu hlutfalli við styrk ensím-hvarfefnisflókans. <H r={['johnson']} /></p>
        <p className="aths">Gildin eru valin til útskýringar og eiga ekki við tiltekið ensím.</p>
      </div>
    </div>
  )
}

const VIRKJUN = [
  { t: 'Brisið', x: 'Prótínkljúfandi ensím eru mynduð óvirk. Það kemur í veg fyrir að þau melti brisið sjálft.', b: '467' },
  { t: 'Skeifugörn', x: 'Enterópeptíðasi, sem áður hét enterókínasi, situr í himnu slímhúðarfrumna og klýfur trypsínógen í virkt trypsín.', b: '467', r: ['lu'] },
  { t: 'Keðjan', x: 'Trypsín virkjar síðan hin prótínkljúfandi brisensímin, t.d. kýmótrypsínógen og prókarboxýpeptíðasa.', b: '467', r: ['lu'] },
]
const TAFLA: [string, string, string, string][] = [
  ['Brisamýlasi', 'Sterkja', 'Maltósi, maltótríósi og dextrín', '467, 474'],
  ['Trypsín, kýmótrypsín og karboxýpeptíðasi', 'Prótín', 'Peptíð (og amínósýrur)', '467, 474'],
  ['Brislípasi', 'Þríglýseríð sem gallsölt hafa ýrt', 'Fitusýrur og mónóglýseríð', '467, 474'],
  ['Ríbónúkleasi og deoxýríbónúkleasi', 'RNA og DNA', 'Núkleótíð', '467, 474'],
]

type Prot = '4INS' | '1GCN' | '1TRN'
const PROTEIN: Record<Prot, { nafn: string; x: string }> = {
  '4INS': { nafn: 'Insúlín', x: 'Kristalbygging insúlíns úr svíni með sinkjónum (gráar kúlur). A- og B-keðjur eru í ólíkum litum.' },
  '1GCN': { nafn: 'Glúkagon', x: 'Röntgenkristalbygging glúkagons úr svíni. Hormónið er ein stutt peptíðkeðja.' },
  '1TRN': { nafn: 'Trypsín', x: 'Kristalbygging trypsíns 1 úr manni. Tvö eintök sameindarinnar eru í færslunni en hér er eitt sýnt.' },
}

interface Skodari { clear(): void; addModel(d: string, f: string): void; setStyle(s: object, t: object): void; zoomTo(s?: object): void; render(): void; resize(): void; spin(a: string | boolean, h?: number): void }
function Sameind() {
  const ref = useRef<HTMLDivElement>(null)
  const sk = useRef<Skodari | null>(null)
  const [p, setP] = useState<Prot>('4INS')
  const [stada, setStada] = useState<'saeki' | 'tilbuid' | 'villa'>('saeki')
  const [nalaegt, setNalaegt] = useState(false)
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNalaegt(true); o.disconnect() } }, { rootMargin: '300px' })
    o.observe(ref.current!)
    return () => o.disconnect()
  }, [])
  useEffect(() => {
    if (!nalaegt) return
    let haett = false
    setStada('saeki')
    ;(async () => {
      try {
        const m = (await import('3dmol')) as unknown as { createViewer?: (e: HTMLElement, o: object) => Skodari; default?: { createViewer: (e: HTMLElement, o: object) => Skodari } }
        const svar = await fetch(`./protein/${p}.pdb`)
        if (!svar.ok) throw new Error(String(svar.status))
        const gogn = await svar.text()
        if (haett || !ref.current) return
        sk.current ??= (m.createViewer ?? m.default!.createViewer)(ref.current, { backgroundColor: '#251d47' })
        const v = sk.current
        v.clear()
        v.addModel(gogn, 'pdb')
        v.setStyle({}, {})
        const litir: [string, string][] = p === '4INS' ? [['A', '#f2c14e'], ['B', '#ef7f9c'], ['C', '#f2c14e'], ['D', '#ef7f9c']] : [['A', p === '1GCN' ? '#ef7f9c' : '#8fd0c3']]
        for (const [chain, color] of litir) v.setStyle({ chain, hetflag: false }, { cartoon: { color } })
        if (p === '4INS') v.setStyle({ resn: 'ZN' }, { sphere: { color: '#c9c6d6', radius: 1.2 } })
        v.zoomTo({ hetflag: false })
        v.render()
        setStada('tilbuid')
      } catch (e) { console.error(e); if (!haett) setStada('villa') }
    })()
    return () => { haett = true }
  }, [p, nalaegt])
  return (
    <div className="svid jafnt">
      <div className="sameind"><div ref={ref} className="strigi" role="img" aria-label={`Þrívíð bygging: ${PROTEIN[p].nafn}`} />{stada !== 'tilbuid' && <span className="merki3d stada">{stada === 'saeki' ? 'Sæki byggingu…' : 'Ekki tókst að sýna bygginguna. Endurhladdu síðuna.'}</span>}</div>
      <div className="hlid">
        <Val merki="Prótín" gildi={p} kostir={[['4INS', 'Insúlín'], ['1GCN', 'Glúkagon'], ['1TRN', 'Trypsín']]} onVelja={setP} />
        <div className="lysing"><h3>{PROTEIN[p].nafn}</h3><p>{PROTEIN[p].x} <H r={['pdb']} /></p></div>
        <p className="aths">Mældar byggingar úr Protein Data Bank, færsla {p}. Dragðu til að snúa.</p>
      </div>
    </div>
  )
}

export function Ensim() {
  const [i, setI] = useState(0)
  return (
    <Kafli id="ensim" titill="Ensím" inngangur={<>Ensím hraða efnahvörfum án þess að eyðast sjálf. Flest eru prótín og þau eru mjög sértæk: hvert ensím hvatar tiltekið hvarf með tilteknum hvarfefnum. <H b="34–35" /></>}>
      <h3>Hraði og styrkur hvarfefnis</h3>
      <MichaelisMenten />
      <h3>Virkjun brisensíma</h3>
      <div className="virkjun">
        {VIRKJUN.map((v, k) => (
          <button key={v.t} type="button" aria-pressed={k === i} onClick={() => setI(k)}><b>{v.t}</b><span>{['trypsínógen (óvirkt)', 'trypsín (virkt)', 'kýmótrypsín, karboxýpeptíðasi'][k]}</span></button>
        ))}
      </div>
      <p className="lysing" aria-live="polite">{VIRKJUN[i].x} <H b={VIRKJUN[i].b} r={VIRKJUN[i].r} /></p>
      <h3>Brisensímin og hvað þau kljúfa</h3>
      <div className="toflurammi"><table><thead><tr><th>Ensím</th><th>Hvarfefni</th><th>Myndefni</th><th>Heimild</th></tr></thead><tbody>{TAFLA.map((r) => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td><td><H b={r[3]} /></td></tr>)}</tbody></table></div>
      <div className="dalkar">
        <div><h3>Sýrustig</h3><p>Pepsín virkar best í mjög súru umhverfi magans, við pH 2. Brissafi er lítillega basískur, pH 7,1 til 8,2. Hann stöðvar pepsín og skapar kjöraðstæður fyrir ensím smáþarmanna. <H b="467" /></p></div>
        <div><h3>Sekretín</h3><p>Súrt magamauk í skeifugörn örvar losun sekretíns. Það eykur flæði brissafa sem er ríkur af bíkarbónati. <H b="480" /></p></div>
        <div><h3>Kólesystókínín (CCK)</h3><p>Losnar úr CCK-frumum í þarmakirtlum smáþarma og örvar seytingu brissafa. Það stýrir líka losun galls úr gallblöðru og veldur seddutilfinningu. <H b="326, 479–480" /></p></div>
      </div>
      <h3>Sameindirnar sjálfar</h3>
      <Sameind />
    </Kafli>
  )
}
