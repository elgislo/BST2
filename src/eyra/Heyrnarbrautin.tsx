import { Suspense, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Aed, Hluti, ror, Takkar, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useNet, type P3 } from '../sjukdomar/Senur'
import { glerefni, Leiksvid, slembi, Strigi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { KUD, MJO, TAUG } from './Eyra'

type Hlid = -1 | 1; type Skemmd = 'taug' | 'borkur' | 'badir' | 'wernicke'
/** Hnit heilans eins og í heili.glb: hægri hlið er við -x og 1 eining = 10 cm. Eyrun setjast á sinn rétta stað. */
const K = 10, O: P3 = [0, 6.8, -0.1], EYRA: P3 = [-0.385, 6.576, -0.074], GUL = '#ffb24a', BLA = '#5ab0ff', DAUD = '#4a444c'
const V = { taug: [0.286, 6.57, -0.06], kuml: [0.125, 6.56, -0.2], oliva: [0.055, 6.6, -0.1], brun: [0.1, 6.74, -0.15], holl: [0.055, 6.86, -0.21], hne: [0.17, 6.9, -0.16], borkur: [0.5, 6.99, -0.17] } as Record<string, P3>
interface Leid { eyra: Hlid; hvel: Hlid; taug: THREE.BufferGeometry; upp: THREE.BufferGeometry }
/** Flestir þræðir fara yfir miðjuna í heilastofninum en nokkrir halda sig sömu megin. */
function leidir(): Leid[] {
  const u: Leid[] = []
  for (const e of [-1, 1] as Hlid[]) for (const yfir of [true, false]) { const h = (yfir ? -e : e) as Hlid, a: THREE.BufferGeometry[] = [], b: THREE.BufferGeometry[] = []
    for (let i = 0; i < (yfir ? 7 : 2); i++) { const d = (p: P3, s: Hlid, k = 1): P3 => [s * p[0] + (slembi(i, 1 + (yfir ? 0 : 5)) - 0.5) * 0.022 * k, p[1] + (slembi(i, 2 + (yfir ? 0 : 5)) - 0.5) * 0.022 * k, p[2] + (slembi(i, 3) - 0.5) * 0.012 * k]
      a.push(ror([d(V.taug, e, 0.6), d([0.2, 6.57, -0.13], e, 0.6), d(V.kuml, e)], 0.0034, 40, 7)); b.push(ror([d(V.kuml, e), ...(yfir ? [d([0.02, 6.585, -0.13], e, 0.8)] : [d([0.09, 6.58, -0.14], e, 0.6)]), d(V.oliva, h), d(V.brun, h), d(V.holl, h), d(V.hne, h), d([0.3, 6.92, -0.13], h, 1.6), d(V.borkur, h, 3.4)], 0.0034, 130, 7)) }
    u.push({ eyra: e, hvel: h, taug: mergeGeometries(a)!, upp: mergeGeometries(b)! }) }
  return u
}
const SK: Record<Skemmd, { n: string; h: string; x: string; b: string; p: P3 }> = {
  taug: { n: 'Hægri heyrnartaug', h: 'Hægra eyrað er heyrnarlaust', x: 'Ekkert kemst frá eyranu inn í heilann. Ofar í heilanum dugar ein skemmd ekki til þess, því boðin fara eftir brautum beggja vegna.', b: 'Gu 641, 642', p: [-0.2, 6.57, -0.13] },
  borkur: { n: 'Hægri heyrnarbörkur', h: 'Heyrnin er næstum heil', x: 'Boð úr báðum eyrum komast enn upp í vinstra hvelið. Heyrn á vinstra eyra versnar aðeins en erfiðara verður að finna hvaðan hljóð kemur.', b: 'Gu 641', p: [-0.5, 6.99, -0.17] },
  badir: { n: 'Heyrnarbörkur beggja vegna', h: 'Heyrnin er mjög skert', x: 'Hávaði getur enn vakið viðbragð en tónar og mynstur renna saman. Áttin hverfur næstum alveg.', b: 'Gu 640, 641', p: [0.5, 6.99, -0.17] },
  wernicke: { n: 'Svæði Wernickes', h: 'Heyrir orðin en skilur þau ekki', x: 'Svæðið er aftast í efsta gagnaugafellingnum. Manneskjan heyrir vel og getur jafnvel endurtekið orðin en merkingin er horfin.', b: 'Gu 641', p: [0.52, 7.02, -0.4] },
}
type Stig = 0 | 1 | 2 | 3
const ORD: [string, string][] = [['eðlilegt', '#7fe0b0'], ['aðeins skert', '#e8d070'], ['mjög skert', '#ff9a5a'], ['ekkert', '#ff5a5a']]
const AHRIF: Record<Skemmd | 'heil', [Stig, Stig, Stig, Stig]> = { heil: [0, 0, 0, 0], taug: [3, 0, 2, 0], borkur: [0, 1, 1, 0], badir: [2, 2, 2, 2], wernicke: [0, 0, 0, 2] }
function Hringur({ p, r = 0.045 }: { p: P3; r?: number }) { const m = useRef<THREE.Mesh>(null); useFrame(({ clock, camera }) => { if (m.current) { m.current.scale.setScalar(1 + 0.12 * Math.sin(clock.elapsedTime * 4)); m.current.lookAt(camera.position) } }); return <mesh ref={m} position={p} raycast={() => null}><torusGeometry args={[r, 0.005, 12, 48]} /><meshStandardMaterial color="#ff3a4a" emissive="#ff2a3a" emissiveIntensity={1.3} /></mesh> }
const STODVAR: [string, P3, number][] = [['Kuðungskjarni', V.kuml, -120], ['Superior olive', V.oliva, 150], ['Neðri hóll', V.holl, 140], ['Medial geniculate body', V.hne, 120], ['Heyrnarbörkur', V.borkur, 60]]
function Senan({ eyra, sk }: { eyra: 'baedi' | 'h' | 'v'; sk: Skemmd | null }) {
  const h = useNet('heili'), e = useNet('eyra'), L = useMemo(leidir, []), gler = useMemo(() => glerefni('#ff9a90', 0.07), []), stofn = useMemo(() => glerefni('#ffd0a0', 0.32), []), gagn = useMemo(() => glerefni('#ffa8c8', 0.2), [])
  const birtist = (l: Leid) => (eyra === 'baedi' || (eyra === 'h') === (l.eyra < 0)), kul = useMemo(() => new THREE.SphereGeometry(1, 28, 20), [])
  const dautt = (l: Leid) => sk === 'taug' && l.eyra < 0, stopp = (l: Leid) => (sk === 'borkur' && l.hvel < 0) || sk === 'badir'
  return <group scale={K} position={O.map((x) => -x * K) as P3}>
    {['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'hnakkablad', 'litliheili'].map((n) => <mesh key={n} geometry={h[n]} material={gler} raycast={() => null} renderOrder={6} />)}<mesh geometry={h.gagnaugablad} material={gagn} raycast={() => null} renderOrder={6} />{['bru', 'maenukylfa', 'midheili'].map((n) => <mesh key={n} geometry={h[n]} material={stofn} raycast={() => null} renderOrder={5} />)}
    {([-1, 1] as Hlid[]).map((s) => <group key={s} scale={[-s, 1, 1]}><group position={EYRA} scale={0.1}><Hluti geo={e.kudungur} gerd={KUD} birta={1} /><Hluti geo={e.taug8k} gerd={TAUG} birta={0.001} /></group></group>)}
    {L.map((l, i) => { const a = birtist(l) && !dautt(l), lit = l.eyra < 0 ? GUL : BLA; return <group key={i}><Aed geo={l.taug} litur={a ? lit : DAUD} ljos={a ? lit : DAUD} dokk={a ? undefined : '#241f26'} puls={a ? 1.1 : 0} hradi={0.8} /><Aed geo={l.upp} litur={a ? lit : DAUD} ljos={a ? lit : DAUD} dokk={a ? undefined : '#241f26'} puls={a ? 1.1 : 0} hradi={0.8} birta={stopp(l) ? 0.5 : 1} /></group> })}
    {([-1, 1] as Hlid[]).map((s) => STODVAR.map(([n, p]) => { const ut = n === 'Heyrnarbörkur' && (sk === 'badir' || (sk === 'borkur' && s < 0)); return <mesh key={n + s} geometry={kul} position={[s * p[0], p[1], p[2]]} scale={n === 'Heyrnarbörkur' ? [0.05, 0.028, 0.075] : 0.019} raycast={() => null}><meshPhysicalMaterial color={ut ? '#5a3038' : n === 'Heyrnarbörkur' ? '#ff8ab4' : '#f0dcff'} emissive={ut ? '#200008' : '#c080ff'} emissiveIntensity={0.15} transparent opacity={n === 'Heyrnarbörkur' ? 0.75 : 0.9} roughness={0.35} /></mesh> }))}
    {sk && <Hringur p={SK[sk].p} r={sk === 'taug' ? 0.04 : 0.095} />}{sk === 'badir' && <Hringur p={[-0.5, 6.99, -0.17]} r={0.095} />}
    {!MJO && !sk && STODVAR.map(([n, p, hl]) => <Merki key={n} position={p} hlid={hl} texti={n} flokkur="lina" />)}{!MJO && !sk && <Merki position={[-0.286, 6.55, -0.05]} hlid={-90} texti="Hægri kuðungur" flokkur="lina" />}
  </group>
}
export default function Heyrnarbrautin({ ramma }: { ramma: Rammi }) {
  const [eyra, setE] = useState<'baedi' | 'h' | 'v'>('h'), [sk, setSk] = useState<Skemmd | null>(null), s = sk && SK[sk], A = AHRIF[sk ?? 'heil']
  return <Leiksvid {...ramma} lykill={`${eyra}${sk}`} blad={<><Takkar merki="Eyra" kostir={[['h', 'Hægra eyra'], ['v', 'Vinstra eyra'], ['baedi', 'Bæði']]} gildi={eyra} velja={setE} /><h2>{s ? s.h : 'Hvort eyra á sér tvö hvel'}</h2>
    <Mal>{s ? <>{s.x} <H b={s.b} /></> : <>Boðin fara um kjarna í heilastofninum og þar færast flestir þræðir yfir á hina hliðina. Sumir halda sig sömu megin, svo báðar hliðar heilans heyra í báðum eyrum. <H b="Gu 639" /></>}</Mal>
    <div className="lifrarmaelar">{(['Hægra eyra', 'Vinstra eyra', 'Finna áttina', 'Skilja orð'] as const).map((n, i) => <div key={n}><span>{n} <b style={{ color: ORD[A[i]][1] }}>{ORD[A[i]][0]}</b></span><i><u style={{ left: `calc(${[94, 66, 26, 0][A[i]]}%)`, background: ORD[A[i]][1] }} /></i></div>)}</div>
    <div className="valkostir" role="group" aria-label="Skemmd">{(Object.keys(SK) as Skemmd[]).map((k) => <button key={k} type="button" aria-pressed={k === sk} onClick={() => { setSk(sk === k ? null : k); setE('baedi') }}>{SK[k].n}</button>)}</div>
    <Mal className="smatt">{s ? 'Smelltu aftur á skemmdina til að laga hana. Mælarnir eru einfaldaðir.' : <>Hvað ef brautin skemmist? Veldu stað og sjáðu hvað breytist. Í berkinum eiga djúpir tónar oftast sinn stað framar en háir. <H b="Gu 640" /></>}</Mal></>}>
    <Strigi horn={{ fra: MJO ? [0, 8, -37] : [-9, 8.5, -26], a: [0, MJO ? -2.4 : 0.9, 0] }} hlidrun={0.12} min={6} max={100} ljomi={0.26} lysing="Heyrnarbrautin frá kuðungi að heyrnarberki, séð aftan frá"><Suspense fallback={null}><Senan eyra={eyra} sk={sk} /></Suspense></Strigi>
  </Leiksvid>
}
