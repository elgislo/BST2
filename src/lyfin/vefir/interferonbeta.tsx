import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Hlutaeigindi, Senueigindi } from '../sena'
import { Bodleid } from './sameiginlegt/bodleid'
import type { P3 } from './sameiginlegt/grunnur'
import { Heilaaed } from './sameiginlegt/heilaaed'
import { Fitulag } from './sameiginlegt/himna'
import { Kurfa } from './sameiginlegt/kurfa'

export { Myli } from './fingolimod'
const LYF = '#ff9a4a', R1 = '#5f8fd0', R2 = '#58b0a0'
/** Neðstu endarnir á hlutunum sem sjást í byggingunni. Þaðan er stilkurinn teiknaður niður í himnuna. */
const E1: P3 = [0.72, -1.04, -0.01], E2: P3 = [-1.4, -2.98, -0.01]
function Vidtaki({ h, stilkur = 1 }: { h: 0 | 1; stilkur?: number }) {
  const g = useNet('mark-interferon'), a = useVef({ a: R1, b: '#23406c', tid: 2.4, hryf: 0.02 }), b = useVef({ a: R2, b: '#1f5048', tid: 2.4, hryf: 0.02 })
  return h ? <><mesh geometry={g.r2} material={b} raycast={() => null} /><mesh position={[E2[0], E2[1] - 0.45 * stilkur, 0]} material={b} raycast={() => null}><capsuleGeometry args={[0.2, 0.9 * stilkur, 8, 20]} /></mesh></>
    : <><mesh geometry={g.r1} material={a} raycast={() => null} /><mesh position={[E1[0], -1.95, 0]} scale={[0.5, 1, 0.5]} material={a} raycast={() => null}><sphereGeometry args={[1, 32, 24]} /></mesh><mesh position={[E1[0], E2[1] - 0.45 * stilkur, 0]} material={a} raycast={() => null}><capsuleGeometry args={[0.2, 0.9 * stilkur, 8, 20]} /></mesh></>
}
const Ifn = () => { const g = useNet('mark-interferon'), m = useVef({ a: LYF, b: '#94420e', tid: 2.4, hryf: 0.02 }); return <mesh geometry={g.ifn} material={m} raycast={() => null} /> }

/* ---------- Interferónið tengir viðtakann saman ---------- */
const HY = -2.85
export function Vidtakinn({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), T = useTimi(lyf), S = useMjukt(lyf ? 1 : 0, 1.2), a = useRef<THREE.Group>(null), b = useRef<THREE.Group>(null), l = useRef<THREE.Group>(null), t = useRef(0), sam = useRef(0)
  useFrame((_, dt) => {
    t.current += Math.min(dt, 0.05); const u = lyf ? mjuk(0.3, 2, T.current) : 0, v = lyf ? mjuk(2, 3.4, T.current) : 0, s = lyf ? v : S.current; sam.current = v
    const x = 0.75 * (1 - s), rek = 0.12 * (1 - s)
    a.current?.position.set(x + rek * Math.sin(t.current * 0.7), 0.8, 0); a.current?.rotation.set(0, 0.5 * (1 - s), 0); b.current?.position.set(-x + rek * Math.sin(t.current * 0.6 + 2), 0.8, 0)
    if (l.current) { l.current.visible = u > 0.01; l.current.position.set(-0.5 * (1 - u), 3.6 * (1 - u), 1.2 * (1 - u)); l.current.rotation.z = 0.9 * (1 - u); l.current.scale.setScalar(Math.min(1, u * 4)) }
  })
  return <group position={sima ? [0.05, 1, 0] : [0.85, 0.3, 0]} scale={sima ? 0.37 : 0.68}>
    <Fitulag w={sima ? 9 : 12} d={1.8} y={HY} k={0.9} gat={(x, z) => Math.abs(x) < 2.4 && Math.abs(x) > 0.2 && Math.abs(z) < 0.35} />
    <group ref={a}><Vidtaki h={0} stilkur={2} /></group><group ref={b}><Vidtaki h={1} stilkur={2} /><group ref={l}><Ifn /></group></group>
    {/* Boðið inn í frumuna þegar hlutarnir mætast */}
    <Agnir n={18} litur="#ffe070" ljos={0.8} f={(i, tt, o) => { if (sam.current < 0.9) return false; const w = (i / 18 + tt * 0.35) % 1; o.position.set((i % 2 ? 0.75 : -1.4) + 0.2 * Math.sin(i * 3), HY - 0.75 - 1.2 * w, 0.3); o.scale.setScalar(Math.min(1, w * 6, (1 - w) * 4)) }}><sphereGeometry args={[0.075, 16, 12]} /></Agnir>
    <Merki position={[2.5, 1.2, 0.4]} hlid={sima ? 10 : 40} texti="IFNAR1" flokkur="lina daufur" /><Merki position={[-1.75, -0.9, 0.9]} hlid={sima ? -14 : -60} texti="IFNAR2" flokkur="lina daufur" />
    {lyf ? <Merki position={[-1.1, 1.3, 1]} hlid={sima ? -14 : -80} texti="Interferón beta" flokkur="lina fremst" /> : <Merki position={[-1.6, 3.3, 0.4]} texti="Hlutarnir eru aðskildir" flokkur="" />}
    <Merki position={[3.6, HY, 1]} texti="Frumuhimna" flokkur="daufur" />
  </group>
}

/* ---------- Boðið að genunum ---------- */
const LAG = { position: [0, -0.5, 0] as P3, scale: 0.66 }
export function Bodid({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height)
  return <Bodleid virkt={lyf} svif={60} lyflitur={LYF} vidtaki={(h) => <group {...LAG}><Vidtaki h={h} stilkur={1.1} /></group>} bodefni={<group {...LAG}><Ifn /></group>}>
    <Merki position={[-0.55, 3.7, 0.8]} texti={sima ? (lyf ? 'Interferón' : 'Viðtaki') : lyf ? 'Interferón á viðtakanum' : 'Viðtakinn er laus'} flokkur={lyf ? 'lina fremst' : 'lina'} hlid={sima ? -12 : -50} />
    <Merki position={[4.15, 1.3, 0.3]} texti={lyf ? 'Mörg gen kveikja á sér' : 'Genin bíða'} flokkur={lyf ? 'fremst' : ''} />
    {sima && <Merki position={[4.15, -3.85, 0.3]} texti="Kjarni" flokkur="daufur" />}
  </Bodleid>
}

/* ---------- Æðin í heilanum ---------- */
export const Throskuldur = ({ lyf }: Senueigindi) => <Heilaaed lyf={lyf} laust textar={['T-frumur festast og smeygja sér út', 'Færri T-frumur komast í gegn']} />

/* Langvirka gerðin á tveggja vikna fresti: hámark eftir 1 til 1,5 dag, helmingunartími 2 til 3 dagar. Neópterín helst hækkað í 10 til 14 daga. */
const KE = Math.LN2 / 2.5, KA = 1.6, D = 1.95
const MAGN = (w: number) => { let s = 0; for (let k = 0; k < 4; k++) { const d = (w - k * 2) * 7; if (d > 0) s += Math.exp(-KE * d) - Math.exp(-KA * d) } return 0.62 * s * D }
const NEO = (w: number) => { const d = (w % 2) * 7, fyrri = w >= 2 ? 0.12 * Math.exp(-d) : 0; return 0.05 + fyrri + 0.8 * (1 - Math.exp(-d / 0.7)) * (1 - 0.97 * mjuk(3.5, 14, d)) }
export const Vikur = ({ gildi: v }: Hlutaeigindi) => <Kurfa v={v} max={8} linur={[{ f: MAGN, litur: LYF, nafn: 'Interferón í blóði' }, { f: NEO, litur: '#8ad0f0', nafn: 'Svar frumnanna' }]} mork={[[2, ''], [4, ''], [6, '']]} lysing="Styrkur lyfsins fellur á nokkrum dögum eftir hverja sprautu en svar frumnanna endist í tíu til fjórtán daga" vinstri="Fyrsta sprauta" haegri="8 vikur" />
