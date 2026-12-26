/** Flipinn Prófa mig. Heilinn stendur í gleri og sá hluti sem spurt er um lýsir:
 *  gulur meðan hugsað er, grænn þegar svarið er rétt og rauður þegar það er rangt.
 *  Spurningarnar eru í spurn.ts. */
import { Suspense, useMemo, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { MJO, type Rammi } from '../lifur/efni'
import { Leiksvid, Strigi, glerefni, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Prof } from '../svid/Prof'
import { useNet } from '../sjukdomar/Senur'
import { SPURN } from './spurn'

const GLER = ['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili', 'bru', 'maenukylfa']
const NAFN: Record<string, string> = {
  ennisblad: 'Ennisblað', hreyfiborkur: 'Hreyfibörkur', skynborkur: 'Skynbörkur', hvirfilblad: 'Hvirfilblað',
  gagnaugablad: 'Gagnaugablað', hnakkablad: 'Hnakkablað', litliheili: 'Litli heili', bru: 'Brú', maenukylfa: 'Mænukylfa',
  midheili: 'Miðheili', stuka: 'Stúka', undirstuka: 'Undirstúka', dreki: 'Dreki', mandla: 'Mandla',
  gyrdill: 'Gyrðilfelling', djupkjarnar: 'Djúpkjarnar',
}

/** Hlutinn sem spurt er um. Hann andar meðan beðið er eftir svari og stendur kyrr eftir það. */
function Lysir({ net, litur, bidur }: { net: THREE.BufferGeometry; litur: string; bidur: boolean }) {
  const m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: litur, roughness: 0.35, clearcoat: 0.4, emissive: litur, emissiveIntensity: 0.3, transparent: true, opacity: 0.92 }), [])
  const t = useMemo(() => ({ v: 0 }), [])
  useFrame((_, dt) => {
    t.v += dt
    m.color.set(litur); m.emissive.set(litur)
    m.emissiveIntensity = bidur ? 0.35 + Math.sin(t.v * 2.2) * 0.2 : 0.75
  })
  return <mesh geometry={net} material={m} raycast={() => null} renderOrder={4} />
}

function Profsena({ net, svarad, rett }: { net?: string; svarad: boolean; rett: boolean }) {
  const g = useNet('heili')
  const gler = useMemo(() => glerefni('#ffb0a4', 0.08), [])
  const snu = useMemo(() => ({ t: 0 }), [])
  const litur = !svarad ? '#ffd84a' : rett ? '#7fe0b0' : '#ff8a7a'
  const [hopur, setHopur] = useState<THREE.Group | null>(null)
  useFrame((_, dt) => { snu.t += dt; if (hopur) hopur.rotation.y = Math.sin(snu.t * 0.22) * 0.3 })
  const mid = useMemo(() => {
    const geo = net ? g[net] : undefined
    if (!geo) return null
    geo.computeBoundingBox()
    return geo.boundingBox!.getCenter(new THREE.Vector3())
  }, [g, net])
  return <group ref={setHopur}>
    {GLER.map((n) => g[n] && <mesh key={n} geometry={g[n]} material={gler} raycast={() => null} renderOrder={6} />)}
    {/* Hluturinn lýsir fyrst eftir að svarað er. Annars gæfi myndin svarið. */}
    {net && svarad && g[net] && <Lysir key={net} net={g[net]} litur={litur} bidur={false} />}
    {net && svarad && mid && <Merki position={mid} texti={NAFN[net] ?? ''} hlid={-48} flokkur="lina fremst" />}
  </group>
}

const HORN: Horn = MJO ? { fra: [4.6, 1.1, 2.2], a: [0.08, -0.08, -0.04] } : { fra: [3.9, 0.95, 1.9], a: [0.08, -0.08, -0.04] }

export default function Profa({ ramma }: { ramma: Rammi }) {
  const [st, setSt] = useState<{ net?: string; svarad: boolean; rett: boolean }>({ svarad: false, rett: false })
  const blad = <Prof spurningar={SPURN} onStada={(i, svarad, rett) => setSt({ net: SPURN[i].net, svarad, rett })} />
  return <Leiksvid {...ramma} lykill="prof" blad={blad}>
    <Strigi horn={HORN} hlidrun={0.12} ljomi={0.3} min={1.2} max={9} lysing="Heilinn lýsir upp svæðið sem spurt er um"><Suspense fallback={null}>
      <group position={[0, -7, 0.08]}><Profsena {...st} /></group>
    </Suspense></Strigi>
  </Leiksvid>
}
