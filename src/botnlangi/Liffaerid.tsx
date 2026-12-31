import { Suspense, useMemo, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Aed, ror, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Bitur, Utlina } from '../magi/Likami'
import { useNet } from '../sjukdomar/Senur'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Maelar } from '../utkirtlar/Maelar'
import { Garnir } from '../tharmar/efni'
import { ahud, MJO, NAFLI, ODDI, PUNKTUR, type Lega, type P3 } from './form'
import { HENGI, Kvidur, Mjadmagrind, SLAG, Totan } from './Likon'

type Syn = 'lega' | 'punktur' | 'aedar'
const SYNIR: [Syn, string][] = [['lega', 'Legan'], ['punktur', 'Punkturinn'], ['aedar', 'Æðarnar']]
const LEGUR: Record<'bak' | 'grind' | 'dausg', { n: string; h: string; x: string }> = {
  bak: { n: 'Bak við ristilinn', h: 'Falinn á bak við botnristilinn', x: 'Þetta er algengasta legan. Bólginn botnlangi er þá langt frá kviðveggnum að framan.' },
  grind: { n: 'Niður í grind', h: 'Hangir niður í grindina', x: 'Næstalgengasta legan. Endinn liggur þá yfir brún grindarinnar.' },
  dausg: { n: 'Við dausgörnina', h: 'Liggur að miðlínunni', x: 'Þá vísar endinn inn að miðju og liggur framan eða aftan við enda smáþarmanna.' },
}
const HORN: Record<Syn, Horn> = { lega: { fra: [-0.2, 0.7, MJO ? 6 : 4.4], a: [MJO ? -0.6 : -0.45, MJO ? -0.15 : 0.3, 0.1] }, punktur: { fra: [-0.9, 1.1, MJO ? 7.6 : 5.8], a: [MJO ? -0.55 : -0.4, MJO ? 0.1 : 0.6, 0.3] }, aedar: { fra: [0.5, 0.9, MJO ? 5 : 3.7], a: [MJO ? -0.45 : -0.25, MJO ? 0.3 : 0.62, 0.2] } }
const BAKHORN: Horn = { fra: [-3.6, 0.9, MJO ? 3.8 : 2.6], a: [-0.75, MJO ? -0.1 : 0.3, 0] }

function Punkturinn() {
  const L = useNet('likami'), hr = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ffd84a', transparent: true, depthWrite: false, side: THREE.DoubleSide }), [])
  const q = useMemo(() => { const a = ahud(L.hud, 0.02), M = (t: number): P3 => a(ODDI[0] + (NAFLI[0] - ODDI[0]) * t, ODDI[1] + (NAFLI[1] - ODDI[1]) * t); return { oddi: M(0), nafli: M(1), p: a(...PUNKTUR), ut: ror(Array.from({ length: 9 }, (_, i) => M(i / 24)), 0.012, 50, 8), inn: ror(Array.from({ length: 17 }, (_, i) => M(1 / 3 + i / 24)), 0.012, 90, 8) } }, [L])
  const strik = useMemo(() => [new THREE.MeshBasicMaterial({ color: '#ffd84a' }), new THREE.MeshBasicMaterial({ color: '#7fd8ff' })], []), hringur = useMemo(() => new THREE.RingGeometry(0.85, 1, 48), [])
  useFrame(({ clock }) => { hr.opacity = 0.35 + 0.35 * Math.sin(clock.elapsedTime * 2.6) })
  return <><mesh geometry={q.ut} material={strik[0]} renderOrder={9} /><mesh geometry={q.inn} material={strik[1]} renderOrder={9} />{[q.oddi, q.nafli].map((p, i) => <mesh key={i} position={p} renderOrder={9}><sphereGeometry args={[0.03, 20, 14]} /><meshBasicMaterial color="#fff" /></mesh>)}
    <mesh position={q.p} renderOrder={10}><sphereGeometry args={[0.05, 26, 18]} /><meshBasicMaterial color="#ffd84a" /></mesh><mesh position={[q.p[0], q.p[1], q.p[2] + 0.04]} geometry={hringur} material={hr} scale={0.14} renderOrder={10} />
    <Merki position={q.oddi} hlid={MJO ? 0 : -50} texti="Mjaðmarbein" flokkur="lina" /><Merki position={q.nafli} hlid={40} texti="Nafli" flokkur="lina" /><Merki position={q.p} hlid={-90} texti="Hér undir" flokkur="lina fremst" /></>
}
function Aedarnar({ syn }: { syn: boolean }) {
  const g = useNet('tharmar'), a = useMemo(() => ror([[-0.55, 0.65, 0.237], [-0.53, 0.55, 0.226], [-0.5, 0.47, 0.258], [-0.45, 0.385, 0.238], [-0.4, 0.325, 0.195], [-0.35, 0.29, 0.13], [-0.3, 0.265, 0.06], [-0.25, 0.24, 0]], 0.0145, 90, 10), [])
  return <><Bitur geo={g.botnlangahengi} gerd={HENGI} birta={syn ? 0.5 : 0} /><Bitur geo={g.hengisslagaed} gerd={SLAG} birta={syn ? 1 : 0} ljos={0.12} /><Aed geo={a} litur="#e83a44" ljos="#ffb08a" birta={syn ? 1 : 0} puls={1} hradi={0.6} /></>
}
export default function Liffaerid({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(SYNIR.map(([k]) => k), 'lega')), [lega, setLega] = useState<keyof typeof LEGUR>('bak'), l = LEGUR[lega], hvar: Lega = syn === 'lega' ? lega : 'likan', bak = syn === 'lega' && lega === 'bak'
  return <Leiksvid {...ramma} lykill={`${syn}${lega}`} blad={<><Takkar merki="Sýn" kostir={SYNIR} gildi={syn} velja={setSyn} />
    {syn === 'lega' && <><Takkar merki="Lega" kostir={(Object.keys(LEGUR) as (keyof typeof LEGUR)[]).map((k) => [k, LEGUR[k].n] as [typeof k, string])} gildi={lega} velja={setLega} /><h2>{l.h}</h2><p className="latina">Appendix vermiformis</p><Mal>{l.x} <H b="Gr 321" r={['kacprzyk19']} /></Mal><Maelar merki={[['Bak við ristil', '#e8a860'], ['Í grindinni', '#e8a860'], ['Við dausgörn', '#e8a860']]} f={() => [[0.32 * 2.4, '32%'], [0.285 * 2.4, '28,5%'], [0.145 * 2.4, '14,5%']]} /><Mal className="smatt">Hann er að meðaltali 7 til 8 cm langur. Festingin er alltaf á sama stað, neðst á botnristlinum rétt undir opi dausgarnarinnar. Vöðvaböndin þrjú á ristlinum mætast þar. <H b="Gr 320, 321" r={['singh23', 'mwachaka14']} /></Mal></>}
    {syn === 'punktur' && <><h2>Þriðjungur leiðarinnar að naflanum</h2><p className="latina">McBurney's point</p><Mal>Dragðu línu frá fremsta odda mjaðmarbeinsins að naflanum. Þar sem ysti þriðjungurinn endar er festing botnlangans undir. <H b="Gr 321" /></Mal><Mal className="smatt">Hér eru eymslin oftast mest þegar botnlanginn er bólginn. Endinn getur samt legið annars staðar og þá finnst verkurinn þar. <H b="Gr 321, 322; Ro 601" /></Mal></>}
    {syn === 'aedar' && <><h2>Ein grein nærir botnlangann</h2><p className="latina">Arteria appendicularis</p><Mal>Hún á upptök sín í efri hengisslagæðinni og liggur í litlu hengi sem heldur botnlanganum uppi. <H b="Gr 321" /></Mal><Mal className="smatt">Bláæðarnar liggja sömu leið til baka. Ef botnlanginn þenst út lokast þær fyrst og þá kemst blóðið ekki burt. <H b="Ro 600" /></Mal></>}</>}>
    <Strigi horn={bak ? BAKHORN : HORN[syn]} hlidrun={0.12} min={1.4} max={40} lysing={`Botnlanginn: ${syn === 'lega' ? l.h : SYNIR.find(([k]) => k === syn)![1]}`}><Suspense fallback={null}>
      <Utlina styrkur={syn === 'punktur' ? 0.6 : 0.16} /><Mjadmagrind birta={syn === 'aedar' ? 0.1 : syn === 'punktur' ? 0.75 : bak ? 0.13 : 0.36} />
      <Kvidur birta={0.07} dausgorn={syn === 'lega' ? 0.13 : 0.1} ristill={syn === 'aedar' ? 0.35 : bak ? 0.5 : 0.78} />
      <Totan lega={hvar} ljos={0.16} /><Aedarnar syn={syn === 'aedar'} />{syn === 'punktur' && <Punkturinn />}
      {syn === 'lega' && <><Merki position={lega === 'bak' ? [-0.98, 0.56, -0.24] : lega === 'grind' ? [-0.42, -0.28, 0.08] : [-0.2, 0.42, 0.46]} hlid={lega === 'bak' ? -70 : 70} texti="Botnlangi" flokkur="lina fremst" /><Merki position={[-1.05, 0.45, 0.4]} hlid={lega === 'bak' ? 60 : -50} texti="Botnristill" flokkur="lina" />{!MJO && lega !== 'bak' && <Merki position={[0.9, 0.55, 0.3]} texti="Mjaðmagrind" flokkur="daufur" />}</>}
      {syn === 'aedar' && <><Merki position={[-0.1, 1.1, 0.5]} hlid={70} texti="Efri hengisslagæð" flokkur="lina" /><Merki position={[-0.47, 0.41, 0.25]} hlid={90} texti="Appendicular artery" flokkur="lina fremst" /><Merki position={[-0.62, 0.42, 0.32]} hlid={-90} texti="Hengið" flokkur="lina" /></>}
    </Suspense></Strigi>
  </Leiksvid>
}
