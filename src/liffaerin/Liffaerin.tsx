import { Suspense, useEffect, useMemo, useState } from 'react'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { useNafnaleikur } from '../svid/Nafnaleikur'
import { KERFI, LIFFAERI, type Kerfi } from './gogn'
import { Atlas, hornFyrir, useLikan } from './Senur'

const HEILL: Horn = { fra: [0.5, 2.6, 21], a: [0, 2.4, 0] }
const HORN: Partial<Record<Kerfi, Horn>> = { innkirtlar: { fra: [0.4, 3, 20], a: [0, 2.7, 0] }, tauga: { fra: [4.4, 6, 13], a: [0, 4.8, 0] }, kona: { fra: [0.6, 0.5, 4.6], a: [0, -0.25, 0.1] }, karl: { fra: [2.4, 0, 6.4], a: [0, -0.7, 0.2] }, thvag: { fra: [0.5, 1.2, 9.5], a: [0, 0.8, 0] }, ondun: { fra: [0.6, 4.4, 9.5], a: [0, 4, 0] }, melting: { fra: [0.6, 3, 19], a: [0, 2.5, 0] }, blodras: { fra: [0.5, 3.2, 11], a: [0, 3, 0] }, eitlar: { fra: [0.6, 2.6, 14], a: [0, 2.2, 0] } }
const KAFLI: Record<string, string> = { melting: 'Meltingin', lifur: 'Lifrin', bris: 'Brisið', ondun: 'Lungun', hjarta: 'Hjartað', blodras: 'Blóðrásin', nyrun: 'Nýrun', kirtlar: 'Hormónin', varnir: 'B- og T-frumur', blodid: 'Blóðið', heili: 'Taugakerfið', maena: 'Mænan', aexlun: 'Æxlunin', sogaedar: 'Sogæðar og eitlar' }

function Svid({ kerfi, valid, nofn, leikur, onVelja }: { kerfi: Kerfi | 'allt'; valid: string | null; nofn: boolean; leikur: boolean; onVelja: (id: string) => void }) {
  const L = useLikan(), l = LIFFAERI.find((x) => x.id === valid)
  const horn = useMemo(() => (l ? hornFyrir(L.kassi[l.id], l, leikur ? 4.2 : 0) : (kerfi !== 'allt' && HORN[kerfi]) || HEILL), [l, leikur, kerfi, L])
  return <Strigi horn={horn} hlidrun={0.1} min={0.5} max={34} ljomi={0.3} lysing="Líkami með öllum helstu líffærum. Smelltu á líffæri til að sjá nafn og hlutverk."><Atlas L={L} kerfi={kerfi} valid={valid} nofn={nofn} leikur={leikur} onVelja={onVelja} /></Strigi>
}
/** Kerfið og líffærið eru í slóðinni, `#/liffaerin/melting/magi`, svo til baka úr kafla líffærisins skili á sama stað. */
const urSlod = () => { const [, k, id] = location.hash.replace(/^#\/?/, '').split('/'); return { k: (k && k in KERFI ? k : 'allt') as Kerfi | 'allt', id: LIFFAERI.some((x) => x.id === id) ? id : null } }

export default function Liffaerin({ heim }: { heim: () => void }) {
  const [kerfi, setKerfi] = useState(() => urSlod().k), [valid, setValid] = useState(() => urSlod().id), [nofn, setNofn] = useState(true)
  useEffect(() => { history.replaceState(history.state, '', kerfi === 'allt' && !valid ? '#/liffaerin' : `#/liffaerin/${kerfi}${valid ? `/${valid}` : ''}`) }, [kerfi, valid])
  const listi = useMemo(() => LIFFAERI.filter((l) => (kerfi === 'allt' ? l.k[0] !== 'karl' && l.id !== 'tennur' && l.id !== 'augu' : l.k.includes(kerfi))), [kerfi]), leikur = useNafnaleikur(listi, { fjoldi: 12 }), l = LIFFAERI.find((x) => x.id === valid)
  const blad = leikur.virkt ? leikur.blad : l ? (
    <><button type="button" className="til-baka" onClick={() => setValid(null)}>{kerfi === 'allt' ? 'Allur líkaminn' : KERFI[kerfi]}</button><h2>{l.n}</h2><p className="undirtitill">{l.k.map((k) => KERFI[k]).join(', ')}</p><Mal>{l.x} <H b={l.b} /></Mal>
      <div className="takkar"><button type="button" className="adal" onClick={() => setValid(listi[(listi.indexOf(l) + 1) % listi.length].id)}>Næsta líffæri</button>{l.slod && <button type="button" onClick={() => { location.hash = `/${l.slod}` }}>Kaflinn {KAFLI[l.slod]}</button>}</div></>
  ) : (
    <><h2>{kerfi === 'allt' ? 'Veldu kerfi eða smelltu á líffæri' : KERFI[kerfi]}</h2>
      <div className="valkostir i-rod"><button type="button" aria-pressed={kerfi === 'allt'} onClick={() => setKerfi('allt')}>Allt</button>{(Object.keys(KERFI) as Kerfi[]).map((k) => <button key={k} type="button" aria-pressed={kerfi === k} onClick={() => setKerfi(k)}>{KERFI[k]}</button>)}</div>
      <div className="takkar"><button type="button" className="adal" onClick={() => { setValid(null); leikur.byrja() }}>Nafnaleikur, {Math.min(12, listi.length)} líffæri</button></div></>
  )
  return (
    <Leiksvid titill="Líffærin" stadur={l?.n} heim={heim} ham="a" hamir={[['a', '']]} onHam={() => {}} lykill={leikur.lykill || `${kerfi}${valid}`} blad={blad} stillingar={leikur.virkt || valid ? undefined : kerfi !== 'allt' && <button type="button" aria-pressed={nofn} onClick={() => setNofn(!nofn)}>Nöfn</button>}>
      <Suspense fallback={null}><Svid kerfi={kerfi === 'allt' && leikur.virkt && leikur.finna ? LIFFAERI.find((x) => x.id === leikur.nu)!.k[0] : kerfi} valid={leikur.virkt ? leikur.lyst : valid} nofn={leikur.virkt ? leikur.nofn : nofn} leikur={leikur.virkt} onVelja={(id) => { if (leikur.virkt) leikur.smella(id); else setValid(valid === id ? null : id) }} /></Suspense>
    </Leiksvid>
  )
}
