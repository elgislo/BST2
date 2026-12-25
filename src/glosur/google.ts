import { hlustaSkrif, naGogn, sameina, taka, lesaGogn, type Gogn } from './geymsla'
import { docx, type Kafli } from './skjal'

/** Opinbert auðkenni úr Google Cloud (OAuth, Web application). Tómt þýðir að Google-tengingin sést ekki. */
export const AUDKENNI: string = '1067454433507-b47sun2sc553bhv1o93td5qkno4j31tp.apps.googleusercontent.com'
// Aðeins skrár sem síðan býr til sjálf og falin gagnamappa hennar. Önnur skjöl notandans sjást aldrei.
const LEYFI = 'https://www.googleapis.com/auth/drive.file https://www.googleapis.com/auth/drive.appdata'
const LYKILL = 'bst2.google', TOKI = 'bst2.google.toki', DRIF = 'https://www.googleapis.com/drive/v3/files', UPP = 'https://www.googleapis.com/upload/drive/v3/files'
export interface Google { stada: 'engin' | 'tengist' | 'tengt' | 'utrunnid' | 'villa'; hvenaer: number; skjal: string }
interface Svar { access_token?: string; expires_in?: number; error?: string }
interface Gis { initTokenClient(o: object): { requestAccessToken(o?: object): void }; hasGrantedAllScopes(s: Svar, ...l: string[]): boolean; revoke(t: string, f?: () => void): void }
interface Skjal { id: string; mt: string }
const gis = () => (window as unknown as { google?: { accounts?: { oauth2?: Gis } } }).google?.accounts?.oauth2
const slod = (id: string) => `https://docs.google.com/document/d/${id}/edit`

let toki = { t: '', til: 0 }; try { toki = { ...toki, ...JSON.parse(sessionStorage.getItem(TOKI) ?? '{}') as object } } catch { /* geymsla lokuð */ }
let minni: { tengt: boolean; skjal: string; samt: Record<string, number> } = { tengt: false, skjal: '', samt: {} }; try { minni = { ...minni, ...JSON.parse(localStorage.getItem(LYKILL) ?? '{}') as object } } catch { /* geymsla lokuð */ }
const gildur = () => !!toki.t && toki.til > Date.now() + 60_000
let g: Google = { stada: !AUDKENNI || !minni.tengt ? 'engin' : gildur() ? 'tengt' : 'utrunnid', hvenaer: 0, skjal: minni.skjal }
const hl = new Set<() => void>()
export const hlustaGoogle = (f: () => void) => { hl.add(f); return () => { hl.delete(f) } }
export const naGoogle = () => g
const breyta = (s: Partial<Google>) => { g = { ...g, ...s }; hl.forEach((f) => f()) }
const muna = () => { try { localStorage.setItem(LYKILL, JSON.stringify(minni)) } catch { /* geymsla lokuð */ } }

let hledsla: Promise<void> | null = null
/** Skriftan frá Google er aðeins sótt þegar glósuboxið er tengt eða á að tengja. */
export const undirbua = () => hledsla ??= new Promise<void>((ja, nei) => { if (gis()) { ja(); return } const s = document.createElement('script'); s.src = 'https://accounts.google.com/gsi/client'; s.async = true; s.onload = () => ja(); s.onerror = () => { hledsla = null; s.remove(); nei(new Error('Google náðist ekki')) }; document.head.append(s) })
export async function tengja() {
  breyta({ stada: 'tengist' })
  try {
    await undirbua(); const o = gis(); if (!o) throw new Error('Google náðist ekki')
    const sv = await new Promise<Svar>((ja, nei) => o.initTokenClient({ client_id: AUDKENNI, scope: LEYFI, callback: ja, error_callback: nei }).requestAccessToken({ prompt: '' }))
    if (!sv.access_token || !o.hasGrantedAllScopes(sv, ...LEYFI.split(' '))) throw new Error('Leyfi vantar')
    toki = { t: sv.access_token, til: Date.now() + (Number(sv.expires_in) || 3600) * 1000 }; try { sessionStorage.setItem(TOKI, JSON.stringify(toki)) } catch { /* geymsla lokuð */ }
    minni.tengt = true; muna(); await samstilla(true)
  } catch { breyta({ stada: minni.tengt ? 'utrunnid' : 'villa' }) }
}
export function aftengja() {
  clearTimeout(bidur); if (toki.t) try { gis()?.revoke(toki.t) } catch { /* gildir hvort eð er ekki lengi */ }
  toki = { t: '', til: 0 }; minni = { ...minni, tengt: false, skjal: '' }; muna(); try { sessionStorage.removeItem(TOKI) } catch { /* geymsla lokuð */ }
  breyta({ stada: 'engin', skjal: '', hvenaer: 0 })
}

async function kalla(u: string, o: RequestInit = {}) {
  const r = await fetch(u, { ...o, headers: { ...o.headers as Record<string, string>, Authorization: `Bearer ${toki.t}` } })
  if (r.status === 401) toki.til = 0
  if (!r.ok) throw Object.assign(new Error(`Drive ${r.status}`), { kodi: r.status })
  return r
}
const TEG = { skjal: 'application/vnd.google-apps.document' }
async function senda(lysing: object | null, gogn: Blob, id = '', svid = 'id,modifiedTime'): Promise<{ id: string; modifiedTime: string }> {
  if (!lysing) return (await kalla(`${UPP}/${id}?uploadType=media&fields=${svid}`, { method: 'PATCH', headers: { 'Content-Type': gogn.type }, body: gogn })).json()
  const m = 'glosur' + Math.random().toString(36).slice(2), body = new Blob([`--${m}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(lysing)}\r\n--${m}\r\nContent-Type: ${gogn.type}\r\n\r\n`, gogn, `\r\n--${m}--`])
  return (await kalla(`${UPP}?uploadType=multipart&fields=${svid}`, { method: 'POST', headers: { 'Content-Type': `multipart/related; boundary=${m}` }, body })).json()
}

let kaflar: () => Kafli[] = () => [], bidur = 0, gangur = false, aftur = false, sidast = 0
export const setjaKafla = (f: () => Kafli[]) => { kaflar = f }
/** Stillingar eru í eigin skrá í földu möppunni, óháðar glósunum. Fallið fær það sem er í Drive og skilar því sem á að skrifa, eða null. */
let stillingar: ((sky: unknown) => object | null) | null = null
export const setjaStillingar = (f: (sky: unknown) => object | null) => { stillingar = f; bidjaUmSamstillingu() }
export const bidjaUmSamstillingu = () => { if (minni.tengt && gildur()) seinna(1500) }
async function samstillaStillingar() {
  if (!stillingar) return
  const l = await (await kalla(`${DRIF}?spaces=appDataFolder&orderBy=createdTime&fields=files(id)&q=${encodeURIComponent("name='stillingar.json' and trashed=false")}`)).json() as { files: { id: string }[] }, id = l.files[0]?.id
  const nytt = stillingar(id ? await (await kalla(`${DRIF}/${id}?alt=media`)).json() : null)
  if (nytt) await senda(id ? null : { name: 'stillingar.json', parents: ['appDataFolder'] }, new Blob([JSON.stringify(nytt)], { type: 'application/json' }), id)
}
/** Sækir glósur úr Drive, sameinar þær við þessa vél og skrifar báðum megin. */
export async function samstilla(syna = false) {
  if (!minni.tengt) return
  if (!gildur()) { breyta({ stada: 'utrunnid' }); return }
  if (gangur) { aftur = true; return }
  gangur = true; clearTimeout(bidur); bidur = 0; if (syna) breyta({ stada: 'tengist' })
  try {
    const l = await (await kalla(`${DRIF}?spaces=appDataFolder&orderBy=createdTime&fields=files(id)&q=${encodeURIComponent("name='glosur.json' and trashed=false")}`)).json() as { files: { id: string }[] }
    const id = l.files[0]?.id; let sky: Gogn & { skjal?: Skjal } = { sidur: {}, eldri: [] }
    if (id) { const o = await (await kalla(`${DRIF}/${id}?alt=media`)).json() as { skjal?: Skjal }; sky = { ...lesaGogn(o), skjal: o.skjal } }
    taka(sky, minni.samt)
    const mitt = naGogn(), breytt = JSON.stringify(sameina(sky, mitt)) !== JSON.stringify({ sidur: sky.sidur, eldri: sky.eldri }); let skjal = sky.skjal
    // Ef skjalinu var eytt eða því breytt í Google Docs er það látið í friði og nýtt búið til.
    if (skjal) try { const s = await (await kalla(`${DRIF}/${skjal.id}?fields=trashed,modifiedTime`)).json() as { trashed: boolean; modifiedTime: string }; if (s.trashed || Date.parse(s.modifiedTime) - Date.parse(skjal.mt) > 60_000) skjal = undefined } catch (e) { if ((e as { kodi?: number }).kodi !== 404) throw e; skjal = undefined }
    const k = kaflar()
    if (k.length && (breytt || !skjal)) { const b = docx(k), s = await senda(skjal ? null : { name: 'Glósur, Líkaminn', mimeType: TEG.skjal }, b, skjal?.id); skjal = { id: s.id, mt: s.modifiedTime } }
    if (breytt || skjal?.id !== sky.skjal?.id || !id) { const b = new Blob([JSON.stringify({ ...mitt, skjal })], { type: 'application/json' }); await senda(id ? null : { name: 'glosur.json', parents: ['appDataFolder'] }, b, id) }
    minni.samt = Object.fromEntries(Object.entries(mitt.sidur).map(([s, v]) => [s, v.t])); sidast = Date.now(); minni.skjal = skjal ? slod(skjal.id) : ''; muna(); breyta({ stada: 'tengt', hvenaer: sidast, skjal: minni.skjal })
    // Glósurnar eru komnar í höfn. Villa í stillingum á ekki að líta út eins og villa í glósum.
    try { await samstillaStillingar() } catch { /* reynt aftur við næstu samstillingu */ }
  } catch { breyta({ stada: gildur() ? 'villa' : 'utrunnid' }) } finally { gangur = false; if (aftur) { aftur = false; seinna(3000) } }
}
const seinna = (ms: number) => { clearTimeout(bidur); bidur = window.setTimeout(() => { void samstilla() }, ms) }
if (AUDKENNI) {
  hlustaSkrif(() => { if (minni.tengt) { if (gildur()) seinna(5000); else if (g.stada !== 'utrunnid') breyta({ stada: 'utrunnid' }) } })
  document.addEventListener('visibilitychange', () => { if (!minni.tengt || !gildur()) return; if (document.visibilityState === 'hidden') { if (bidur) void samstilla() } else if (Date.now() - sidast > 60_000) void samstilla() })
  if (minni.tengt && gildur()) seinna(1500)
}
