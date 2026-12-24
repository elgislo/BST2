import { useEffect, useState } from 'react'
import { H } from '../components/Smatt'
import { SPJOLD } from '../data/prof'

const LYKILL = 'liffaerin-spjold'
type Stada = Record<string, 'kann' | 'aefa'>
const lesa = (): Stada => { try { return JSON.parse(localStorage.getItem(LYKILL) ?? '{}') } catch { return {} } }
const EFNI = [...new Set(SPJOLD.map((s) => s.efni))]

export function Spjold() {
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
    const hverfur = efni === 'Æfa betur' && m === 'kann'
    setStada({ ...stada, [s.sp]: m })
    setSyna(false)
    setK(hverfur ? k % Math.max(1, bunki.length - 1) : (k + 1) % bunki.length)
  }
  return (
    <>
      <p className="talning">Þú kannt {kann} af {SPJOLD.length} spjöldum</p>
      <div className="valkostir i-rod" role="group" aria-label="Efni">
        {['Allt', ...EFNI, 'Æfa betur'].map((e) => <button key={e} type="button" aria-pressed={e === efni} onClick={() => velja(e)}>{e}</button>)}
      </div>
      {s ? (
        <>
          <p className="undirtitill">{s.efni} · spjald {(k % bunki.length) + 1} af {bunki.length}</p>
          <h2>{s.sp}</h2>
          <div aria-live="polite">
            {syna && <p className="meginmal">{s.svar} <H b={s.bls} /></p>}
          </div>
          <div className="takkar">
            {syna ? (
              <>
                <button type="button" onClick={() => meta('aefa')}>Æfa betur</button>
                <button type="button" className="adal" onClick={() => meta('kann')}>Kann þetta</button>
              </>
            ) : (
              <button type="button" className="adal" onClick={() => setSyna(true)}>Sýna svar</button>
            )}
          </div>
        </>
      ) : (
        <p className="meginmal">Engin spjöld í bunkanum. Merktu spjald með „Æfa betur“ til að safna því hér.</p>
      )}
      <p className="smatt">Svaraðu í huganum, snúðu svo spjaldinu og flettu upp á blaðsíðunni ef þú ert í vafa.</p>
    </>
  )
}
