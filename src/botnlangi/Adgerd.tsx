import { Suspense, useMemo, useState } from 'react'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Botnlanginn } from '../sjukdomar/vefir/botnlangi'
import { Eintok } from '../stodkerfi/sameiginlegt/Eintok'
import { Leiksvid, slembi, Strigi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { MJO } from './form'

type Syn = 'adgerd' | 'lyf' | 'tolur'
const SYNIR: [Syn, string][] = [['adgerd', 'Aðgerð'], ['lyf', 'Sýklalyf'], ['tolur', 'Af hverjum 100']]
/** APPAC: hlutfall þeirra sem byrjuðu á sýklalyfjum en höfðu farið í aðgerð eftir 1 til 5 ár. */
const AR = [27.3, 34, 35.2, 37.1, 39.1]
/** Hundrað manneskjur. Röðin er slembin svo þær sem fara í aðgerð dreifist. */
const SAETI = (() => { const s = new Array<number>(100); Array.from({ length: 100 }, (_, i) => i).sort((a, b) => slembi(a, 7) - slembi(b, 7)).forEach((q, i) => { s[q] = i }); return s })()
function Folkid({ n }: { n: number }) {
  const g = useMemo(() => { const h = new THREE.SphereGeometry(0.17, 24, 18), b = new THREE.CapsuleGeometry(0.19, 0.34, 10, 22); h.translate(0, 0.52, 0); return mergeGeometries([h, b])! }, []), m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#fff', roughness: 0.42, clearcoat: 0.6, envMapIntensity: 0.45 }), []), c = useMemo(() => [new THREE.Color('#5fc8b4'), new THREE.Color('#ff8a4a')], []), v = useMemo(() => new Float32Array(100), [])
  return <group position={[MJO ? 0 : 0.4, MJO ? 1.6 : 0.5, 0]}><Eintok n={100} geo={g} efni={m} f={(i, o, t) => { v[i] += ((SAETI[i] < n ? 1 : 0) - v[i]) * 0.09; o.position.set(((i % 10) - 4.5) * 0.9, (4.5 - Math.floor(i / 10)) * 1.2 + 0.1 * v[i], 0.35 * v[i]); o.rotation.y = 0.25 * Math.sin(t * 0.8 + i); o.scale.setScalar(1 + 0.08 * v[i]) }} lita={(i, l) => { l.copy(c[0]).lerp(c[1], v[i]) }} /></group>
}
export default function Adgerd({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(SYNIR.map(([k]) => k), 'adgerd')), [ar, setAr] = useState(1), n = Math.round(AR[ar - 1])
  return <Leiksvid {...ramma} lykill={`${syn}${ar}`} blad={<><Takkar merki="Sýn" kostir={SYNIR} gildi={syn} velja={setSyn} />
    {syn === 'adgerd' && <><h2>Botnlanginn er tekinn</h2><p className="latina">Appendectomia</p><Mal>Mælt er með að fara inn um lítil göt á kviðnum. Lokað er fyrir slagæðina og opið inn í ristilinn og botnlanginn er tekinn út. <H b="Gr 321; 482" r={['botn_baa']} /></Mal><Mal className="smatt">Aðgerð læknar oftar en sýklalyf ein og sér. Í samantekt á tólf rannsóknum var hlutfallið 98% á móti 73%. <H r={['botn_zag']} /></Mal><Mal className="smatt">Æxli í botnlanga eru sjaldgæf. Það algengasta er krabbalíki. Það er nær alltaf góðkynja og finnst oftast fyrir tilviljun þegar botnlanginn er tekinn. <H b="Ro 572, 601" /></Mal></>}
    {syn === 'lyf' && <><h2>Stundum duga sýklalyf</h2><Mal>Sé botnlanginn órofinn geta sýklalyf stöðvað bólguna. Þá þarf ekki að skera strax. <H r={['botn_baa', 'salminen18']} /></Mal><Mal className="smatt">Sitji köggull í opinu eru meiri líkur á að lyfin dugi ekki. <H r={['botn_baa']} /></Mal></>}
    {syn === 'tolur' && <><Takkar merki="Ár" kostir={AR.map((_, i) => [String(i + 1), `${i + 1} ár`] as [string, string])} gildi={String(ar)} velja={(k) => setAr(+k)} /><h2>{n} af 100 fóru samt í aðgerð</h2><Mal>Þetta fólk fékk sýklalyf í stað aðgerðar. Eftir {ar === 1 ? 'eitt ár' : `${ar} ár`} höfðu {100 - n} af hverjum 100 ekki þurft aðgerð. <H r={['salminen18']} /></Mal><ul className="lykill i-rod"><li><i style={{ background: '#5fc8b4' }} />Sýklalyf dugðu</li><li><i style={{ background: '#ff8a4a' }} />Fóru í aðgerð</li></ul>
      <Mal className="smatt">Aðeins fólk með órofinn botnlanga tók þátt. Eftir fimm ár höfðu 24% fengið fylgikvilla eftir opna aðgerð en 7% þeirra sem byrjuðu á lyfjum. <H r={['salminen18']} /></Mal></>}</>}>
    <Strigi key={syn === 'tolur' ? 't' : 'b'} horn={syn === 'tolur' ? { fra: [MJO ? 0 : -2, 0.8, MJO ? 34 : 33], a: [0, MJO ? -2.4 : 0, 0] } : { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }} hlidrun={0.12} lysing={SYNIR.find(([k]) => k === syn)![1]}><Suspense fallback={null}>{syn === 'tolur' ? <><Folkid n={n} />{!MJO && <Merki position={[0.4, 7.2, 0]} texti={`Eftir ${ar} ár`} flokkur="fremst" />}</> : <Botnlanginn s={1} stig={syn === 'adgerd' ? 5 : 6} />}</Suspense></Strigi>
  </Leiksvid>
}
