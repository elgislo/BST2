import { useMemo, useRef, useState, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { smellur } from '../lifur/efni'
import { useNet, type P3 } from '../sjukdomar/Senur'
import type { Horn } from '../svid/Leiksvid'
import { vefjaefni, type Vefjagerd } from '../svid/vefur'

export { MJO } from '../lifur/efni'
export const SLIM: Vefjagerd = { a: '#db7f82', b: '#a94d56', tid: 1.8, hryf: 0.012, gljai: 0.9 }, BEIN: Vefjagerd = { a: '#ecdfc2', b: '#c2a77e', tid: 3, hryf: 0.02, blodrur: 0.55, btid: 9, gljai: 0.2 }, HEILI: Vefjagerd = { a: '#dcb9b0', b: '#a97f80', tid: 1.4, hryf: 0.02, gljai: 0.5 }, TAUG: Vefjagerd = { a: '#f6dc7a', b: '#c79a3a', tid: 3, hryf: 0.006, gljai: 0.7 }, BRJOSK: Vefjagerd = { a: '#b9d6de', b: '#7fa2b0', tid: 4, hryf: 0.004, gljai: 0.7 }
/** Hlutar sneiðarinnar: útlit og heitið sem á við þegar smellt er. */
const G: Record<string, [Vefjagerd, string?]> = {
  hold: [{ a: '#d0907a', b: '#b56c5e', tid: 1, hryf: 0.012, gljai: 0.3 }], hud: [{ a: '#dcaa8e', b: '#bb7f66', tid: 0.6, hryf: 0.003, gljai: 0.25 }], bein: [BEIN], heili: [HEILI], klumba: [TAUG, 'klumba'], dingull: [{ a: '#ef8fa4', b: '#b85068', tid: 3, hryf: 0.01, gljai: 0.7 }, 'heiladingull'],
  slim: [SLIM], nedri: [{ ...SLIM, a: '#e0777c', b: '#a23f4c' }, 'nedri'], mid: [{ ...SLIM, a: '#de7f82', b: '#a4485a' }, 'mid'], efri: [{ ...SLIM, a: '#dc8a86', b: '#a85460' }, 'efri'], lykt: [{ ...SLIM, a: '#dcae6e', b: '#a9763f' }, 'lykt'], ondyri: [{ a: '#dba68a', b: '#b57860', tid: 2, hryf: 0.006, gljai: 0.35 }, 'ondyri'], kok: [{ ...SLIM, a: '#cf7276', b: '#96404a' }, 'kok'], ennishola: [{ ...SLIM, a: '#d98f8a' }, 'ennishola'], fleyghola: [{ ...SLIM, a: '#d98f8a' }, 'fleyghola'],
}
export const SKIL: Record<string, Vefjagerd> = { s_brjosk: BRJOSK, s_plata: BEIN, s_vomer: { ...BEIN, a: '#e6d2a6', b: '#b2925f' } }
export function Partur({ geo, gerd, valid, onVelja, birta = 1, rodi = 0 }: { geo: THREE.BufferGeometry; gerd: Vefjagerd; valid?: boolean; onVelja?: () => void; birta?: number; rodi?: number }) {
  const m = useMemo(() => { const m = vefjaefni({ ...gerd, gegn: 0.99 }); m.opacity = birta; return m }, []), [yfir, setYfir] = useState(false), r = useRef<THREE.Mesh>(null), c = useMemo(() => [new THREE.Color(gerd.a), new THREE.Color('#c22a34')], [])
  useFrame((_, dt) => { const k = Math.min(1, dt * 5); m.color.lerp(c[0].clone().lerp(c[1], rodi), k); m.emissive.copy(m.color); m.emissiveIntensity += ((valid ? 0.32 : yfir ? 0.16 : 0.01) - m.emissiveIntensity) * k; m.opacity += (birta - m.opacity) * k; const heil = m.opacity > 0.985; if (m.transparent === heil) { m.transparent = !heil; m.needsUpdate = true } m.depthWrite = m.opacity > 0.5; if (r.current) r.current.visible = m.opacity > 0.015 })
  return <mesh key={onVelja ? 's' : 'o'} ref={r} geometry={geo} material={m} frustumCulled={false} renderOrder={birta < 0.9 ? 3 : 0} {...smellur({ onVelja, yfir: setYfir })} />
}
/** Nefið skorið í miðju og horft á hliðarvegginn hægra megin. */
export const MIDJA: P3 = [0, -0.1, -6.2]
export const HORN: Horn = { fra: [27.5, 1.4, 4.5], a: [0, 0, 0] }
/** Staður í sneiðinni eftir hnitum höfuðsins í mm. */
export const stadur = (z: number, y: number, x = 0): P3 => [x / 10 + MIDJA[0], y / 10 + MIDJA[1], z / 10 + MIDJA[2]]
export type Skil = 'burt' | 'slim' | 'bert'
export function Nefsnid({ valid, onVelja, skil = 'burt', rodi = 0, children }: { valid?: string; onVelja?: (id: string) => void; skil?: Skil; rodi?: number; children?: ReactNode }) {
  const g = useNet('nefsnid')
  return <group position={MIDJA}>
    {Object.keys(G).filter((k) => g[k]).map((k) => { const [gerd, id] = G[k]; return <Partur key={k} geo={g[k]} gerd={gerd} valid={!!id && id === valid} onVelja={onVelja && id ? () => onVelja(id) : undefined} rodi={['nedri', 'mid', 'slim'].includes(k) ? rodi : 0} /> })}
    <Partur geo={g.s_slim} gerd={{ ...SLIM, a: '#df8886' }} birta={skil === 'slim' ? 1 : 0} />
    {Object.entries(SKIL).map(([k, gerd]) => <Partur key={k} geo={g[k]} gerd={gerd} birta={skil === 'bert' ? 1 : 0} />)}
    {children}
  </group>
}
