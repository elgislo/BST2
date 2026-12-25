import { useMemo, useRef, useState, type MutableRefObject, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { smellur } from '../lifur/efni'
import { useNet, type P3 } from '../sjukdomar/Senur'
import type { Vefjagerd } from '../svid/vefur'
import { hreyfiefni, setja, vaegi, type Hvad, type Stada } from './hreyfing'

export { MJO } from '../lifur/efni'
export const SLIM: Vefjagerd = { a: '#d8757a', b: '#a84850', tid: 1.6, hryf: 0.01, gljai: 0.85 }, TONN: Vefjagerd = { a: '#f4eee0', b: '#d8ccb0', tid: 2, hryf: 0.002, gljai: 0.9 }, BRJOSK: Vefjagerd = { a: '#b4d2dc', b: '#7fa0b0', tid: 4, hryf: 0.004, gljai: 0.6 }, BEIN: Vefjagerd = { a: '#e8dcc0', b: '#c0a47c', tid: 3, hryf: 0.02, blodrur: 0.5, btid: 9, gljai: 0.2 }, VODVI: Vefjagerd = { a: '#b84a4c', b: '#7e2a30', tid: 2, hryf: 0.02, gljai: 0.5 }
/** Hlutar sneiðarinnar: útlit, hvernig þeir hreyfast og hvaða heiti á við þegar smellt er. */
const G: Record<string, [Vefjagerd, Hvad, string?]> = {
  hold: [{ a: '#cf9078', b: '#b87060', tid: 1, hryf: 0.012, gljai: 0.3 }, 'vefur'], hud: [{ a: '#d8a488', b: '#b87a62', tid: 0.6, hryf: 0.003, gljai: 0.25 }, 'vefur'], varir: [{ a: '#c8716c', b: '#a04c4c', tid: 1.6, hryf: 0.006, gljai: 0.5 }, 'vefur', 'varir'], slim: [SLIM, 'vefur'],
  bein: [BEIN, 'bein'], thof: [{ a: '#9fb8c0', b: '#6a8894', tid: 4, gljai: 0.5 }, 'fast'], brjosk: [BRJOSK, 'bark', 'skjoldur'], hringir: [BRJOSK, 'vefur', 'barki'], konnur: [BRJOSK, 'bark'],
  tunga: [VODVI, 'vefur', 'tunga'], botn: [{ a: '#a8403c', b: '#6e2424', tid: 2, hryf: 0.02 }, 'vefur'], kokvodvi: [{ a: '#a8403c', b: '#6e2424', tid: 2, hryf: 0.02 }, 'vefur', 'kokvodvi'], heili: [{ a: '#d8b8b0', b: '#b08a88', tid: 1.5, hryf: 0.02 }, 'fast'], maena: [{ a: '#f0dca0', b: '#c8ac68', tid: 2, hryf: 0.006 }, 'fast', 'maena'],
  eitlur: [{ a: '#e8a08a', b: '#b8604e', tid: 2, hryf: 0.02, blodrur: 0.6, btid: 6 }, 'fast', 'kokeitla'], lok: [{ a: '#e08a86', b: '#b05a5a', tid: 3, gljai: 0.8 }, 'lok', 'lok'], lokb: [{ a: '#e8dca0', b: '#c0ac6a', tid: 4 }, 'lok', 'lok'], raddband: [{ a: '#f4e8d4', b: '#d8bca0', tid: 4, gljai: 0.9 }, 'bark', 'raddbond'], fold: [SLIM, 'bark'],
  efritennur: [TONN, 'fast'], nedritennur: [TONN, 'kjalki'],
}
function Partur({ geo, gerd, lok, valid, onVelja }: { geo: THREE.BufferGeometry; gerd: Vefjagerd; lok: boolean; valid: boolean; onVelja?: () => void }) {
  const m = useMemo(() => hreyfiefni(gerd, lok), []), [yfir, setYfir] = useState(false)
  useFrame((_, dt) => { m.emissive.copy(m.color); m.emissiveIntensity += ((valid ? 0.26 : yfir ? 0.14 : 0.01) - m.emissiveIntensity) * Math.min(1, dt * 6) })
  return <mesh key={onVelja ? 's' : 'o'} geometry={geo} material={m} frustumCulled={false} {...smellur({ onVelja, yfir: setYfir })} />
}
/** Höfuðið skorið í miðju. Miðja myndarinnar er við kokið. */
export const MIDJA: P3 = [0, 6.4, -4]
export const stadur = (z: number, y: number, x = 0): P3 => [x / 10 + MIDJA[0], y / 10 + MIDJA[1], z / 10 + MIDJA[2]]
export function Snid({ s, valid, onVelja, children }: { s: MutableRefObject<Stada>; valid?: string; onVelja?: (id: string) => void; children?: ReactNode }) {
  const g = useNet('munnsnid'), l = useMemo(() => Object.keys(G).map((k) => [k, vaegi(g[k], G[k][1])] as const), [g]), r = useRef(null)
  useFrame(() => setja(s.current))
  return <group ref={r} position={MIDJA}>{l.map(([k, geo]) => { const [gerd, hv, id] = G[k]; return <Partur key={k} geo={geo} gerd={gerd} lok={hv === 'lok'} valid={!!id && id === valid} onVelja={onVelja && id ? () => onVelja(id) : undefined} /> })}{children}</group>
}
