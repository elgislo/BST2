import { Suspense, useCallback, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Aed, ror, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useVef } from '../sjukdomar/Senur'
import { Leiksvid, mjuk, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { GERD, MJO, type P3 } from './efni'
import { Pipa } from './form'
import { Renna } from './renna'

/** Þversnið frá hlið: kviðurinn er til vinstri og spjaldhryggurinn til hægri. */
const MID = new THREE.CatmullRomCurve3(([[-3.6, 3.1], [-2.3, 4], [-0.6, 3.9], [0.9, 3.1], [1.9, 1.7], [2, 0.1], [1.2, -1.3], [0.35, -2.15], [0.75, -3.05], [1.35, -4.2]] as [number, number][]).map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal')
MID.arcLengthDivisions = 400
const NK = MJO ? 110 : 170, OP = 0.815, pt = (s: number, ut: THREE.Vector3) => MID.getPointAt(Math.min(1, Math.max(0, s)), ut)
type Stig = 'tomur' | 'fyllist' | 'thorf' | 'halda' | 'losa'
/** Sameiginleg staða senunnar og blaðsins. m er miðja hægðanna á leiðinni, i og e hve opnir hringvöðvarnir eru. */
interface Stada { stig: Stig; t: number; m: number; i: number; e: number; g: number; thurr: number }
function Sena({ q, skipta }: { q: { current: Stada }; skipta: (s: Stig) => void }) {
  const g = useMemo(() => [new Renna(NK, 34), new Renna(NK, 34), new Renna(NK, 34), new Renna(46, 34)], []), h = useMemo(() => new Pipa(60, 26), []), p = useMemo(() => new THREE.Vector3(), [])
  const m = [useVef({ ...GERD.slim, tvihlida: true }), useVef({ ...GERD.vodvi, tvihlida: true }), useVef({ ...GERD.hala, tvihlida: true }), useVef({ a: '#8e3a9a', b: '#521a5e', tid: 8, hryf: 0.05, gljai: 0.4, tvihlida: true })], mh = useVef({ a: '#8a5c30', b: '#5a381a', tid: 4, hryf: 0.05, gljai: 0.5 }), c = useMemo(() => [new THREE.Color('#8a5c30'), new THREE.Color('#4a3220')], [])
  const ta = useMemo(() => ({ inn: ror([[2.5, 0.6, 0.1], [3.3, 0.9, 0.2], [4.3, 1.5, 0]], 0.055), ut: ror([[4.3, 0.9, 0], [3.5, -0.4, 0.2], [2.6, -1.6, 0.2], [1.9, -2.8, 0.1]], 0.055), sjal: ror([[4.7, 6, 0], [4.72, 3.5, 0.05], [4.75, 0.6, 0.1], [4.1, -1.8, 0.2], [2.9, -3.2, 0.2], [2.15, -3.5, 0.1]], 0.055), lykkja: ror([[-2.9, -1.7, -1], [-0.8, -1.95, -1.15], [0.75, -2.15, -0.95], [1.28, -2.05, -0.3], [1.32, -2.05, 0.02]], 0.2, 70, 18), maena: ror([[4.65, 6, -0.25], [4.7, 3, -0.25], [4.6, 0.2, -0.25]], 0.26, 60, 20) }), [])
  const ml = useVef({ a: '#b04858', b: '#6a2034', tid: 5, hryf: 0.05, gljai: 0.4 }), mm = useVef({ a: '#f0d8a0', b: '#b08a4a', tid: 4, hryf: 0.02, gljai: 0.6 })
  const [puls, setPuls] = useState({ inn: 0, ut: 0, sjal: 1 }), sp = useRef('')
  useFrame((_, dt0) => {
    const d = Math.min(dt0, 0.05), S = q.current; S.t += d; const k = Math.min(1, d * 2.2)
    if (S.stig === 'fyllist') { S.m += (0.6 - S.m) * Math.min(1, d * 0.9); S.g += (0.8 - S.g) * k; if (S.m > 0.565) skipta('thorf') }
    if (S.stig === 'thorf') { S.m = Math.min(0.655, S.m + d * 0.03); S.i += (0.85 - S.i) * k * 0.6; S.g = 0.5 + 0.4 * Math.sin(S.t * 1.6) }
    if (S.stig === 'halda') { S.i += (0 - S.i) * k * 0.4; S.g += (0 - S.g) * k * 0.5; S.m += (0.57 - S.m) * k * 0.3; S.thurr = Math.min(1, S.thurr + d * 0.05) }
    if (S.stig === 'losa') { S.i += (1 - S.i) * k; S.e += (1 - S.e) * k; S.g += (1 - S.g) * k; if (S.t > 0.9) S.m += d * (0.05 + 0.12 * mjuk(0.9, 2.5, S.t)); if (S.m > 1.24) { S.thurr = 0; skipta('tomur') } } else S.e += (0 - S.e) * k
    if (S.stig === 'tomur') { S.i += (0 - S.i) * k; S.g += (0 - S.g) * k }
    const HL = 0.145 * (1 - 0.15 * S.thurr), hr = 0.86 * (1 - 0.14 * S.thurr), syn = S.stig !== 'tomur'
    /** Geisli hægðanna á staðnum s. Þær mjókka þegar þær fara í gegnum endaþarmsopið. */
    const haegd = (s: number) => { if (!syn) return 0; const e = (s - S.m) / HL; return Math.abs(e) >= 1 ? 0 : hr * (1 - 0.52 * mjuk(OP - 0.03, OP + 0.05, s)) * Math.sqrt(1 - e ** 4) * (1 + 0.04 * Math.sin(s * 70)) }
    const hol = (k: number) => { const s = k / NK, op = Math.min(S.i, S.e), hv = 0.34 + 0.12 * mjuk(0.45, 0.6, s) * (1 - mjuk(0.68, 0.8, s)), kreist = syn ? S.g * 0.2 * Math.exp(-(((s - S.m + 0.2) / 0.07) ** 2)) : 0, l = THREE.MathUtils.lerp(hv - kreist, 0.05 + 0.05 * S.i + 0.22 * op, mjuk(OP - 0.05, OP + 0.01, s)); return Math.max(l, haegd(s) + 0.03) }
    const vod = (k: number) => { const s = k / NK; return 0.16 + 0.24 * mjuk(OP - 0.03, OP + 0.03, s) * (1 - mjuk(0.94, 0.985, s)) * (1 - 0.4 * S.i) }
    const set = (k: number, ut: THREE.Vector3) => { pt(k / NK, ut) }
    g[0].uppfaera(set, hol, (k) => hol(k) + 0.1); g[1].uppfaera(set, (k) => hol(k) + 0.1, (k) => hol(k) + 0.1 + vod(k)); g[2].uppfaera(set, (k) => hol(k) + 0.1 + vod(k), (k) => hol(k) + 0.15 + vod(k))
    const yk = (k: number) => (OP + 0.005 + (k / 46) * (0.995 - OP - 0.005)) * NK; g[3].uppfaera((k, ut) => { pt(yk(k) / NK, ut) }, (k) => hol(yk(k)) + 0.18 + vod(yk(k)), (k) => hol(yk(k)) + 0.18 + vod(yk(k)) + 0.4 * Math.sin((0.08 + 0.84 * (k / 46)) * Math.PI) ** 0.4 * (1 - 0.4 * S.e))
    m[1].emissiveIntensity = 0; m[3].emissive.set('#c45ad8'); m[3].emissiveIntensity = 0.28 * (1 - S.e) + (S.stig === 'halda' ? 0.25 : 0)
    h.uppfaera((k, ut) => { const s = S.m + (k / 60 - 0.5) * 2 * HL; if (s > 1) { pt(1, ut); p.copy(MID.getTangentAt(1)); ut.addScaledVector(p, (s - 1) * MID.getLength()) } else pt(s, ut) }, (k) => Math.max(0.001, haegd(S.m + (k / 60 - 0.5) * 2 * HL * 0.999)), [0, 0, 1]); mh.color.copy(c[0]).lerp(c[1], S.thurr); mh.visible = syn && S.m < 1.12
    const n = { inn: S.stig === 'thorf' ? 1 : S.stig === 'losa' ? 0.7 : 0, ut: S.stig === 'thorf' ? 0.8 : S.stig === 'losa' ? 1 : 0, sjal: S.stig === 'losa' ? 0.15 : S.stig === 'halda' ? 1.3 : 0.7 }, l = JSON.stringify(n); if (l !== sp.current) { sp.current = l; setPuls(n) }
  })
  return <group>{g.map((x, i) => <mesh key={i} geometry={x.geo} material={m[i]} raycast={() => null} frustumCulled={false} />)}<mesh geometry={h.geo} material={mh} raycast={() => null} frustumCulled={false} />
    <mesh geometry={ta.lykkja} material={ml} raycast={() => null} /><mesh geometry={ta.maena} material={mm} raycast={() => null} />
    <Aed geo={ta.inn} litur="#6fc8ff" puls={puls.inn} hradi={1.6} /><Aed geo={ta.ut} litur="#ffd84a" puls={puls.ut} hradi={1.6} /><Aed geo={ta.sjal} litur="#d88aff" puls={puls.sjal} hradi={1.6} />
    <Merki position={[1.2, 0.1, 0.1]} hlid={-60} texti="Endaþarmur" flokkur="lina" /><Merki position={[0.62, -3.3, 0.1]} hlid={-60} texti="Innri hringvöðvi" flokkur="lina" /><Merki position={[0.6, -3.95, 0.1]} hlid={-70} texti="Ytri hringvöðvi" flokkur="lina" /><Merki position={[4.7, 2.2, 0.2]} hlid={24} texti="Mæna" flokkur="lina" /><Merki position={[-2.1, 4.75, 0]} texti="Bugaristill" flokkur="daufur" />{!MJO && <Merki position={[-2.2, -1.8, -0.8]} hlid={-30} texti="Grindarbotnsvöðvi" flokkur="lina" />}</group>
}
const TXT: Record<Stig, { h: string; x: string; b: string }> = {
  tomur: { h: 'Endaþarmurinn er oftast tómur', x: 'Hægðirnar bíða í ristlinum fyrir ofan. Tveir hringvöðvar halda lokuðu. Þú ræður ekki yfir þeim innri, en þeim ytri stýrir þú.', b: 'Gu 771' },
  fyllist: { h: 'Stór færsla í ristlinum', x: 'Ristillinn dregst saman á löngum kafla og ýtir hægðum niður í endaþarminn.', b: 'Gu 771' },
  thorf: { h: 'Þér er mál', x: 'Veggurinn teygist og skynjararnir senda boð. Taugavefurinn í veggnum og mænan svara: endaþarmurinn dregst saman og innri hringvöðvinn slaknar. Nú er það bara ytri vöðvinn sem heldur.', b: 'Gu 771' },
  halda: { h: 'Þú heldur í þér', x: 'Viðbragðið dofnar og innri vöðvinn lokast aftur. Hægðirnar bíða næstu færslu. Á meðan heldur ristillinn áfram að draga úr þeim vatn og þær harðna.', b: 'Gu 770–772, 802' },
  losa: { h: 'Ytri vöðvinn slaknar', x: 'Þú andar djúpt, lokar raddglufunni og spennir kviðinn. Þrýstingurinn hjálpar viðbragðinu, grindarbotninn sígur og leiðin er opin.', b: 'Gu 771, 772' },
}
const HORN: Horn = { fra: [1.6, 0.6, MJO ? 22 : 20], a: [0.7, MJO ? -1.4 : -0.25, 0] }
export default function Endastodin({ ramma }: { ramma: Rammi }) {
  const q = useRef<Stada>({ stig: 'tomur', t: 0, m: 0.1, i: 0, e: 0, g: 0, thurr: 0 }), [stig, setStig] = useState<Stig>('tomur'), t = TXT[stig]
  const skipta = useCallback((s: Stig) => { const S = q.current; if (S.stig === s) return; if (s === 'fyllist' && S.stig === 'tomur') S.m = 0.1; S.stig = s; S.t = 0; setStig(s) }, [])
  const blad = <><h2>{t.h}</h2><Mal>{t.x} <H b={t.b} /></Mal>
    <div className="takkar">{stig === 'tomur' && <button type="button" className="adal" onClick={() => skipta('fyllist')}>Koma ristlinum af stað</button>}
      {stig === 'thorf' && <><button type="button" className="adal" onClick={() => skipta('losa')}>Fara á klósettið</button><button type="button" onClick={() => skipta('halda')}>Halda í sér</button></>}
      {stig === 'halda' && <><button type="button" className="adal" onClick={() => skipta('fyllist')}>Næsta færsla</button><button type="button" onClick={() => skipta('losa')}>Fara á klósettið</button></>}</div>
    <Mal className="smatt">{stig === 'halda' ? <>Hægðatregða er algengari hjá þeim sem halda oft í sér. <H b="Gu 772, 802" /></> : <>Vöðvalykkja úr grindarbotninum togar mótin fram á við. Þar myndast beygja. <H b="Gr 460" /></>}</Mal></>
  return <Leiksvid {...ramma} lykill={stig} blad={blad}><Strigi horn={HORN} hlidrun={0.12} lysing="Endaþarmur og hringvöðvar í þversniði frá hlið"><Suspense fallback={null}><Sena q={q} skipta={skipta} /></Suspense></Strigi></Leiksvid>
}
