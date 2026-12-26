import { Suspense, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Hluti, ror, Sledi, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useMjukt, type P3 } from '../sjukdomar/Senur'
import { Agnir, Fljot } from '../svid/Agnir'
import { glerefni, Leiksvid, slembi, Strigi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Brjostid, MJO } from './Likon'
import { BLEDLAR, GREINAR } from './mjolkurtre'

const LOBUS = 6
/** Klasi af hnettlum. */
const klasi = () => mergeGeometries([[0, 0, 0], [0.15, 0.05, 0.02], [-0.08, 0.13, 0.04], [0.05, -0.14, 0.06], [0.08, 0.1, 0.14], [-0.13, -0.05, 0.1]].map((p) => new THREE.SphereGeometry(0.085, 14, 10).translate(p[0], p[1], p[2])))!
function Senan({ p, lyf }: { p: number; lyf: boolean }) {
  const { leidir, mid } = useMemo(() => { const g = GREINAR.filter((x) => x.lobus === LOBUS), b = BLEDLAR.filter((x) => x.lobus === LOBUS), m = b.reduce((a, x) => a.add(x.p), new THREE.Vector3()).divideScalar(b.length); return { mid: m, leidir: b.map((x): P3[] => [g[0].p[0], g[0].p[2], g[1].p[g[1].p.length - 1], [x.p.x - 0.15, x.p.y, x.p.z]]) } }, [])
  const B = useMjukt(lyf ? 0 : Math.min(1, p * 2.2), lyf ? 0.5 : 1.4), I = useMjukt(Math.max(0, (p - 0.3) / 0.7) * (lyf ? 0.25 : 1), 0.8), G = useMemo(klasi, []), raud = useRef<THREE.Group>(null), gler = useMemo(() => glerefni('#ff4a3a', 1), [])
  const sp = useMemo(() => mergeGeometries([ror([[-0.12, -0.62, 6.0], [-0.16, -0.75, 6.22], [-0.14, -0.86, 6.3]], 0.03, 20, 6), ror([[-0.14, -1.3, 5.9], [-0.17, -1.15, 6.18], [-0.14, -1.02, 6.32]], 0.03, 20, 6)])!, [])
  useFrame(({ clock }) => { if (raud.current) { raud.current.visible = I.current > 0.02; raud.current.scale.setScalar((0.6 + 0.4 * I.current) * (1 + 0.025 * Math.sin(clock.elapsedTime * 4))) } })
  return <group><Brjostid stig={{ gangar: 1, bledlar: 0.9, mjolk: 0.9 }} />
    <Hluti geo={sp} gerd={{ a: '#ff4a3a', b: '#8a1a14', tid: 6 }} valid />
    {leidir.map((l, i) => <Fljot key={i} leid={l} n={14} litur="#f0c840" magn={() => B.current * 0.8} hradi={0.08} dreif={0.07} ljos={0.25}><primitive object={G} attach="geometry" /></Fljot>)}
    <Agnir n={90} litur="#f0c840" ljos={0.2} f={(i, t, o) => { if (i / 90 > B.current * 1.6 - 0.5) return false; const b = leidir[i % leidir.length][3], w = i * 2.4; o.position.set(-0.3 - 0.25 * slembi(i, 1), b[1] + Math.cos(w) * 0.4 * slembi(i, 2), b[2] + Math.sin(w) * 0.4 * slembi(i, 2)); o.rotation.set(i, t * 0.2, i) }}><primitive object={G} attach="geometry" /></Agnir>
    {/* Daufkyrningar koma úr blóðinu í brjóstveggnum */}
    <Agnir n={60} litur="#ece6ff" gegn={0.85} ljos={0.15} f={(i, t, o) => { const u = (slembi(i, 3) + t * 0.05) % 1; if (slembi(i, 4) > I.current) return false; const e = Math.min(1, u * 1.6), a = i * 2.4; o.position.set(-0.45, 1.2 + e * (mid.y - 1.2) + Math.cos(a) * (0.5 + 1.1 * e * slembi(i, 5)), 0.2 + e * (mid.z - 0.2) + Math.sin(a) * (0.3 + 1.2 * e * slembi(i, 6))); o.scale.set(1 + 0.2 * Math.sin(t * 2 + i), 1 - 0.15 * Math.sin(t * 2 + i), 1).multiplyScalar(Math.min(1, u * 8, (1 - u) * 6)) }}><sphereGeometry args={[0.17, 18, 14]} /></Agnir>
    <group ref={raud} position={[-0.1, mid.y, mid.z]}><mesh material={gler} raycast={() => null} renderOrder={5}><sphereGeometry args={[2.1, 40, 28]} /></mesh></group>
    {!MJO && <><Merki position={[-0.2, -0.9, 6.3]} hlid={70} texti="Sprungur í geirvörtu" flokkur="lina" />{p > 0.25 && !lyf && <Merki position={[-0.4, mid.y, mid.z]} hlid={190} texti="S. aureus" flokkur="lina" />}{p > 0.6 && !lyf && <Merki position={[-0.5, mid.y - 1.6, mid.z - 1]} hlid={-150} texti="Daufkyrningar" flokkur="lina" />}</>}
  </group>
}

export default function Bolgan({ ramma }: { ramma: Rammi }) {
  const [p, setP] = useState(0.2), [lyf, setLyf] = useState(false)
  return <Leiksvid {...ramma} lykill={`${p < 0.3 ? 0 : p < 0.7 ? 1 : 2}${lyf}`} blad={<><h2>{lyf ? 'Bakteríunum fækkar' : p < 0.3 ? 'Bakteríur komast inn um sprungur' : p < 0.7 ? 'Þær setjast að í kirtlinum' : 'Hluti brjóstsins bólgnar'}</h2>
      <Mal>{lyf ? <>Sýklalyf stöðva bakteríurnar og bólgan hjaðnar. Án meðferðar geta myndast graftarkýli í brjóstinu. <H b="Ro 707" /></> : p < 0.3 ? <>Húðin á geirvörtunni getur sprungið á fyrstu vikum brjóstagjafar. Þá eiga bakteríur greiða leið inn um gangana, oftast Staphylococcus aureus. <H b="Ro 707" /></> : p < 0.7 ? <>Bakteríurnar berast eftir göngunum inn í kirtilvefinn og fjölga sér þar. <H b="Ro 707" /></> : <>Daufkyrningar streyma úr blóðinu að bakteríunum. Svæðið verður aumt og stundum myndast eitt eða fleiri graftarkýli. <H b="Ro 707" /></>}</Mal>
      <Sledi n="Framvinda" v={p} set={(x) => { setP(x); setLyf(false) }} gildi={p < 0.3 ? 'byrjun' : p < 0.7 ? 'sýking' : 'bólga'} />
      <div className="takkar"><button type="button" className="adal" aria-pressed={lyf} onClick={() => setLyf(!lyf)}>Sýklalyf</button></div>
      <Mal className="smatt">Bráð brjóstabólga eykur ekki hættu á krabbameini. <H b="Ro 707" /></Mal></>}>
    <Strigi horn={{ fra: MJO ? [-34, 5, 13] : [-24, 4, 10], a: MJO ? [0, -3.4, 1.8] : [0, 0.4, 2] }} hlidrun={0.12} min={6} max={90} ljomi={0.22} lysing="Brjóst með bólgu í einum hluta kirtilsins"><Suspense fallback={null}><Senan p={p} lyf={lyf} /></Suspense></Strigi>
  </Leiksvid>
}
