import { useEffect, useState } from 'react'
import { H, Kafli } from '../components/Smatt'
import { REFS } from '../data/refs'
import { SPJOLD } from '../data/prof'

const LYKILL = 'liffaerin-spjold'
type Stada = Record<string, 'kann' | 'aefa'>
const lesa = (): Stada => { try { return JSON.parse(localStorage.getItem(LYKILL) ?? '{}') } catch { return {} } }
const EFNI = [...new Set(SPJOLD.map((s) => s.efni))]

export function Profun() {
  const [efni, setEfni] = useState('Allt')
  const [k, setK] = useState(0)
  const [syna, setSyna] = useState(false)
  const [stada, setStada] = useState<Stada>(lesa)
  useEffect(() => { try { localStorage.setItem(LYKILL, JSON.stringify(stada)) } catch { /* geymsla lokuð */ } }, [stada])
  const bunki = efni === 'Allt' ? SPJOLD : efni === 'Æfa betur' ? SPJOLD.filter((s) => stada[s.sp] === 'aefa') : SPJOLD.filter((s) => s.efni === efni)
  const s = bunki.length ? bunki[k % bunki.length] : undefined
  const kann = SPJOLD.filter((x) => stada[x.sp] === 'kann').length
  const velja = (e: string) => { setEfni(e); setK(0); setSyna(false) }
  const meta = (m: 'kann' | 'aefa') => {
    if (!s) return
    // Í bunkanum „Æfa betur“ hverfur spjald sem nemandi kann, svo næsta spjald fær sama sæti.
    const hverfur = efni === 'Æfa betur' && m === 'kann'
    setStada({ ...stada, [s.sp]: m })
    setSyna(false)
    setK(hverfur ? k % Math.max(1, bunki.length - 1) : (k + 1) % bunki.length)
  }
  return (
    <Kafli id="aefing" titill="Æfingaspjöld" inngangur={<>{SPJOLD.length} stutt dæmi þar sem þú þarft að tengja saman það sem þú kannt. Svaraðu í huganum, snúðu svo spjaldinu og flettu upp á blaðsíðunni ef þú ert í vafa.</>}>
      <div className="val vefst" role="group" aria-label="Efni">
        {['Allt', ...EFNI, 'Æfa betur'].map((e) => <button key={e} type="button" aria-pressed={e === efni} onClick={() => velja(e)}>{e}</button>)}
      </div>
      <div className="framvinda"><progress max={SPJOLD.length} value={kann} aria-label="Spjöld sem þú kannt" /><span>Þú kannt {kann} af {SPJOLD.length}</span></div>
      {s ? (
        <div className="aefispjald">
          <p className="teljari">{s.efni}, spjald {(k % bunki.length) + 1} af {bunki.length}</p>
          <h3>{s.sp}</h3>
          <div aria-live="polite">
            {syna && <p className="svar">{s.svar} <H b={s.bls} /></p>}
          </div>
          <div className="takkar">
            {syna ? <><button type="button" onClick={() => meta('aefa')}>Æfa betur</button><button type="button" className="adal" onClick={() => meta('kann')}>Kann þetta</button></> : <button type="button" className="adal" onClick={() => setSyna(true)}>Sýna svar</button>}
          </div>
        </div>
      ) : <p className="aefispjald">Engin spjöld í bunkanum. Merktu spjald með „Æfa betur“ til að safna því hér.</p>}
    </Kafli>
  )
}

export function Heimildir() {
  const hopar = [['bok', 'Kennslubók'], ['grein', 'Greinar, staðfestar í Scite'], ['gogn', 'Líkön og gögn']] as const
  return (
    <Kafli id="heimildir" titill="Heimildir" inngangur="Efnið er úr kennslubókinni. Það sem ekki er þar er úr greinum sem voru staðfestar í Scite. Engin þeirra var merkt afturkölluð þegar þær voru athugaðar 23. desember 2026.">
      {hopar.map(([t, h]) => (
        <div key={t} className="heimildir">
          <h3>{h}</h3>
          <ul>{REFS.map((r, i) => r.tegund === t && <li key={r.id} id={`heimild-${r.id}`}><b>{i + 1}</b><span>{r.texti} {r.url && <a href={r.url} target="_blank" rel="noreferrer">{r.url.replace('https://', '')}</a>}</span></li>)}</ul>
        </div>
      ))}
      <p>© 2026 höfundur BST2. Síðuna má nota, breyta og deila ókeypis ef höfundar er getið, en bannað er að selja hana. Kóðinn er undir <a href="https://polyformproject.org/licenses/noncommercial/1.0.0" target="_blank" rel="noreferrer">PolyForm Noncommercial 1.0.0</a> og texti og eigin líkön undir <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.is" target="_blank" rel="noreferrer">CC BY-NC-SA 4.0</a>. BodyParts3D-líkönin eru undir <a href="https://creativecommons.org/licenses/by/4.0/deed.is" target="_blank" rel="noreferrer">CC BY 4.0</a>.</p>
      <p>Síðan er fræðsluefni og kemur ekki í stað ráðgjafar hjá lækni eða lyfjafræðingi. <a href="./leyfi.txt" target="_blank" rel="noreferrer">Leyfi kóðasafnanna</a>, <a href="./personuvernd.html">persónuverndarstefna</a> og <a href="./skilmalar.html">notkunarskilmálar</a>.</p>
    </Kafli>
  )
}
