import { useEffect, useState } from 'react'

interface Bod extends Event { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> }
let bod: Bod | null = null
/** Heildarstærð efnisins í MB. */
const STAERD = 26
const hlusta = new Set<() => void>()
const app = () => matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true

/** Skráir þjóninn sem geymir skrárnar og grípur boð vafrans um uppsetningu. Keyrt einu sinni. */
export function raesaApp() {
  addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); bod = e as Bod; hlusta.forEach((f) => f()) })
  addEventListener('appinstalled', () => { bod = null; hlusta.forEach((f) => f()) })
  if (import.meta.env.PROD && 'serviceWorker' in navigator) addEventListener('load', () => { navigator.serviceWorker.register('./sw.js').catch(() => {}) })
  // Ef ný útgáfa er komin út á meðan síðan er opin finnast gömlu skrárnar ekki. Þá er síðan sótt aftur, einu sinni.
  addEventListener('vite:preloadError', (e) => { const t = Number(sessionStorage.getItem('endurhladid') ?? 0); if (navigator.onLine && Date.now() - t > 30000) { e.preventDefault(); sessionStorage.setItem('endurhladid', String(Date.now())); location.reload() } })
}

/** Setja upp sem app og sækja allt efnið svo það virki án nets. */
export function Uppsetning() {
  const [opid, setOpid] = useState(false), [, tik] = useState(0), [st, setSt] = useState<{ n: number; af: number; villa?: boolean } | null>(null), [saeki, setSaeki] = useState(false)
  useEffect(() => { const f = () => tik((n) => n + 1); hlusta.add(f); return () => { hlusta.delete(f) } }, [])
  useEffect(() => {
    if (!opid || !('serviceWorker' in navigator)) return
    const f = (e: MessageEvent) => { setSt(e.data); if (e.data.villa || e.data.n === e.data.af) setSaeki(false) }
    navigator.serviceWorker.addEventListener('message', f)
    navigator.serviceWorker.getRegistration().then((r) => r?.active?.postMessage('stada'))
    return () => navigator.serviceWorker.removeEventListener('message', f)
  }, [opid])
  const buid = st && st.n === st.af, ios = /iphone|ipad/i.test(navigator.userAgent) || (/mac/i.test(navigator.platform) && navigator.maxTouchPoints > 1)
  if (!('serviceWorker' in navigator)) return null
  return (
    <div className="appid">
      <button type="button" aria-expanded={opid} onClick={() => setOpid(!opid)}>{opid ? 'Loka' : app() ? 'Án nets' : 'Fá sem app'}</button>
      {opid && <div className="appspjald">
        {!app() && <><h2>Setja upp sem app</h2>
          {bod ? <button type="button" className="adal" onClick={async () => { await bod?.prompt(); await bod?.userChoice; bod = null; tik((n) => n + 1) }}>Setja upp</button>
            : <p>{ios ? 'Opnaðu síðuna í Safari, ýttu á deilihnappinn og veldu „Bæta á heimaskjá“.' : 'Opnaðu valmynd vafrans og veldu „Setja upp“ eða „Bæta á heimaskjá“.'}</p>}</>}
        <h2>Nota án nets</h2>
        {buid ? <p>Allt efnið er komið í tækið.</p> : <><p>Allir kaflar og líkön, um {STAERD} MB.</p>
          {st && saeki && <i className="appmaelir"><u style={{ width: `${(st.n / st.af) * 100}%` }} /></i>}
          {st?.villa && <p>Niðurhalið stöðvaðist. Reyndu aftur, það heldur áfram þar sem frá var horfið.</p>}
          <button type="button" disabled={saeki || !st} onClick={() => { setSaeki(true); navigator.serviceWorker.getRegistration().then((r) => r?.active?.postMessage('allt')) }}>{saeki && st ? `Sæki ${Math.round((st.n / st.af) * 100)}%` : 'Sækja allt'}</button></>}
      </div>}
    </div>
  )
}
