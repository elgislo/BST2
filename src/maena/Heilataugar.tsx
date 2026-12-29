import { Suspense, useMemo, useState, type ReactNode } from 'react'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Hluti, MJO, ror, Takkar, type Rammi } from '../lifur/efni'
import { useNet, type P3 } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { glerefni, Leiksvid, Strigi } from '../svid/Leiksvid'
import type { useNafnaleikur } from '../svid/Nafnaleikur'
import { Nofn } from '../svid/Nofn'
import { HEILATAUGAR, HOF, TEGLIT, TEGNAFN, type Heilataug, type Teg } from './tolf'

const spegla = (p: P3): P3 => [-p[0], p[1], p[2]]
function Taugin({ t, birta, valid, onVelja }: { t: Heilataug; birta: number; valid: boolean; onVelja?: () => void }) {
  const g = useMemo(() => mergeGeometries([1, -1].flatMap((s) => t.leid.map((l, i) => ror(s > 0 ? l : l.map(spegla), t.gildi * 10 * (i && t.leid.length > 2 ? 0.72 : 1), 70, 10))))!, [t]), c = useMemo(() => t.leid.map((l) => new THREE.CatmullRomCurve3(l.map((p) => new THREE.Vector3(...p)), false, 'centripetal')), [t]), inn = t.teg === 'skyn'
  return <><Hluti geo={g} gerd={{ a: TEGLIT[t.teg], tid: 1.2, hryf: 0.01, gljai: 0.6 }} birta={birta} valid={valid} onVelja={onVelja} />
    {valid && <Agnir n={c.length * 6} litur="#fff" ljos={0.6} f={(i, tm, o) => { const k = i % c.length, u = ((i / c.length / 6) + tm * 0.16) % 1, inni = inn ? (t.r === 'II' || t.r === 'I' ? k > 0 : false) : t.teg === 'bland' && i % 2; c[k].getPointAt((t.r === 'II' ? false : inn !== inni) ? 1 - u : u, o.position); if (i % 4 > 1) o.position.x *= -1; o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }}><sphereGeometry args={[t.gildi * 14, 12, 10]} /></Agnir>}</>
}
/** Höfuðið úr gleri með heilastofninum, augunum og tungunni. */
function Hofudid({ heili }: { heili: number }) {
  const h = useNet('heili'), g = useNet('hofud'), m = useMemo(() => { const m = glerefni('#ffb9a0', 0.55); m.side = THREE.FrontSide; return m }, []), T = useMemo(() => { const g = new THREE.SphereGeometry(1, 40, 30); g.scale(1.9, 1.3, 3.1); g.translate(...HOF([0, 5.98, 0.48])); return g }, []), auga = useMemo(() => new THREE.SphereGeometry(1.2, 36, 28), [])
  return <><group scale={10} position={[0, -65.8, 0.7]}>{(['midheili', 'bru', 'maenukylfa'] as const).map((n) => <Hluti key={n} geo={h[n]} gerd={{ a: '#ecd4b4', b: '#a88a68', tid: 7, hryf: 0.02 }} />)}<Hluti geo={h.litliheili} gerd={{ a: '#d8a8a0', b: '#8a5a5a', tid: 5, hryf: 0.02 }} birta={0.45} />{(['ennisblad', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'hreyfiborkur', 'skynborkur'] as const).map((n) => <Hluti key={n} geo={h[n]} gerd={{ a: '#d8a8a0', b: '#8a5a5a', tid: 5, hryf: 0.02 }} birta={heili} />)}</group>
    <Hluti geo={T} gerd={{ a: '#cf7a78', b: '#96484c', tid: 2, hryf: 0.04 }} birta={0.5} />
    {[-3.1, 3.1].map((x) => <group key={x} position={[x, 1.05, 6.6]}><mesh geometry={auga} raycast={() => null}><meshPhysicalMaterial color="#c8beb8" roughness={0.4} clearcoat={0.6} envMapIntensity={0.3} /></mesh>{([[1.215, 0.5, '#3a7aa8'], [1.23, 0.23, '#0a060a']] as const).map(([r, w, c]) => <mesh key={c} rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><sphereGeometry args={[r, 36, 12, 0, Math.PI * 2, 0, w]} /><meshPhysicalMaterial color={c} roughness={0.25} clearcoat={1} envMapIntensity={0.3} /></mesh>)}</group>)}
    <mesh geometry={g.hud} material={m} raycast={() => null} renderOrder={6} /><mesh geometry={g.eyru} material={m} raycast={() => null} renderOrder={6} /></>
}
export const HLUTIR = HEILATAUGAR.map((t) => ({ id: t.id, n: `${t.r}, ${t.n.toLowerCase()}`, x: t.x, b: t.b }))
type Sia = 'allar' | Teg
/** Með `leikur` er þetta nafnaleikurinn í „Prófa mig“ og `val` er þá takkaröðin efst í spjaldinu. */
export default function Heilataugar({ ramma, leikur, val }: { ramma: Rammi; leikur?: ReturnType<typeof useNafnaleikur>; val?: ReactNode }) {
  const [v, setV] = useState('III'), [sia, setSia] = useState<Sia>('allar'), t = HEILATAUGAR.find((x) => x.id === v)!, lyst = leikur ? leikur.lyst : v
  const nofn = HEILATAUGAR.filter((x) => (leikur ? leikur.nofn && x.id === lyst : sia === 'allar' || x.teg === sia)).map((x) => ({ id: x.id, p: (x.hl < 0 ? spegla(x.p) : x.p), texti: x.id === lyst ? `${x.r} ${x.n}` : x.r, hlid: x.hl, bent: x.id === lyst }))
  const blad: ReactNode = leikur ? <>{val}{leikur.blad}</> : <><Takkar merki="Taug" kostir={HEILATAUGAR.map((x) => [x.id, x.r] as [string, string])} gildi={v} velja={(k) => { setV(k); setSia('allar') }} /><h2>{t.n}</h2><Mal className="smatt"><i style={{ color: TEGLIT[t.teg], fontStyle: 'normal' }}>{TEGNAFN[t.teg]}</i>, {t.l}</Mal><Mal>{t.x} <H b={t.b} /></Mal>
    <Takkar merki="Sýna" kostir={[['allar', 'Allar'], ['skyn', 'Skyn'], ['hreyfi', 'Hreyfing'], ['bland', 'Blandaðar']]} gildi={sia} velja={(s) => { setSia(s); if (s !== 'allar' && t.teg !== s) setV(HEILATAUGAR.find((x) => x.teg === s)!.id) }} />
    <Mal className="smatt">Pörin eru tólf og númerin eru rómversk. Öll koma úr heilanum nema aukataugin. Fleiri en ein taug ber skyn eða hreyfingu á hverjum stað og hér eru aðalatriðin sýnd. <H b="Gr 894, 902" /></Mal></>
  return <Leiksvid {...ramma} lykill={`${leikur?.lykill ?? ''}${v}`} blad={blad}>
    <Strigi horn={{ fra: MJO ? [22, 2, 48] : [18, 1.5, 43], a: [0, -0.1, 1] }} hlidrun={0.12} min={6} max={70} ljomi={0.15} lysing="Heilataugarnar tólf í gegnsæju höfði"><Suspense fallback={null}>
      <Hofudid heili={0.05} />{HEILATAUGAR.map((x) => { const v = x.id === lyst, s = !!leikur || sia === 'allar' || x.teg === sia; return <Taugin key={x.id} t={x} valid={v} birta={v ? 1 : !s ? 0.05 : leikur?.finna ? 0.9 : leikur ? 0.14 : 0.45} onVelja={leikur ? () => leikur.smella(x.id) : () => setV(x.id)} /> })}
      {nofn.length > 0 && <Nofn listi={nofn} onSmell={leikur ? undefined : setV} />}
    </Suspense></Strigi>
  </Leiksvid>
}
