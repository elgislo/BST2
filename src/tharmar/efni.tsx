import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { smellur } from '../lifur/efni'
import { vefjaefni, type Vefjagerd } from '../svid/vefur'
import { BOTNL, BOTNLANGI, geisli, HLUTAR, Pipa, rak, stadur, type Hluti } from './form'

export type { P3 } from './form'
export const MJO = innerWidth < 760 || (innerHeight <= 500 && matchMedia('(pointer: coarse)').matches)
export const LITIR = { mauk: '#c9a45a', slim: '#a8e4ec', glu: '#ffcf4a', na: '#c48bff', k: '#7fe0a0', cl: '#6fe08a', vatn: '#6fc8ff', amino: '#ff7a5c', fita: '#ffd27a', blod: '#c8323c', vessi: '#e8e2a8', kjarni: '#6a4a96' }
export const TAUGAR = '#ffd84a'

/** Einn hluti þarmsins, til dæmis ásgörnin. rakt segir hve mikið er búið að rekja upp. */
export function Hlutinn({ h, rakt, birta, valid, onVelja }: { h: Hluti; rakt: () => number; birta: number; valid: boolean; onVelja?: () => void }) {
  const n = (h.id === 'dausgorn' || h.id === 'endatharmur' ? h.til - 1 : h.til) - h.fra, p = useMemo(() => new Pipa(n, h.fra > 440 ? 36 : 16), [n, h.fra]), sidast = useRef(-1), [yfir, setYfir] = useState(false)
  const m = useMemo(() => { const m = vefjaefni({ a: h.a, b: h.b, tid: 5, hryf: 0.006, gljai: 0.7, gegn: 0.99 }); m.opacity = 0; m.vertexColors = true; return m }, [h])
  useEffect(() => { const w = p.m + 1, C = new Float32Array((n + 1) * w * 3); for (let k = 0; k <= n; k++) for (let j = 0; j < w; j++) { const r = rak(h.fra + k, p.horn(j)), i = (k * w + j) * 3; C[i] = 1 + r * 0.45; C[i + 1] = 1 + r * 0.95; C[i + 2] = 1 + r * 1.1 } p.geo.setAttribute('color', new THREE.BufferAttribute(C, 3)); sidast.current = -1; return () => { p.geo.dispose() } }, [p, n, h])
  const r = useRef<THREE.Mesh>(null)
  useFrame((_, dt) => {
    const k = Math.min(1, dt * 5), t = rakt(); m.opacity += (birta - m.opacity) * k; m.depthWrite = m.opacity > 0.5; m.emissiveIntensity += ((valid ? 0.3 : yfir ? 0.14 : 0.015) - m.emissiveIntensity) * k; if (r.current) r.current.visible = m.opacity > 0.015
    if (Math.abs(t - sidast.current) > 1e-4) { sidast.current = t; const s = 1 + 0.55 * t; p.uppfaera((i, ut) => { stadur(h.fra + i, t, ut) }, (i, w) => geisli(h.fra + i, w) * s) }
  })
  return <mesh key={onVelja ? 's' : 'o'} ref={r} geometry={p.geo} material={m} renderOrder={birta > 0.6 ? 1 : 3} {...smellur({ onVelja, yfir: setYfir })} />
}
function Langinn({ rakt, birta, valid, onVelja }: { rakt: () => number; birta: number; valid: boolean; onVelja?: () => void }) {
  const m = useMemo(() => { const m = vefjaefni({ a: BOTNL.a, b: BOTNL.b, tid: 6, hryf: 0.006, gegn: 0.99 }); m.opacity = 0; return m }, []), r = useRef<THREE.Mesh>(null), g = useMemo(() => { const p = new Pipa(BOTNLANGI.length - 2, 16); p.uppfaera((k, ut) => { ut.copy(BOTNLANGI[k + 1]) }, (k) => 0.052 * Math.sqrt(Math.max(0.02, 1 - (k / (BOTNLANGI.length - 2)) ** 6))); return p.geo }, [])
  useFrame((_, dt) => { const k = Math.min(1, dt * 5); m.opacity += (birta * (1 - Math.min(1, rakt() * 4)) - m.opacity) * k; m.depthWrite = m.opacity > 0.5; m.emissiveIntensity += ((valid ? 0.35 : 0.015) - m.emissiveIntensity) * k; if (r.current) r.current.visible = m.opacity > 0.015 })
  return <mesh key={onVelja ? 's' : 'o'} ref={r} geometry={g} material={m} {...smellur({ onVelja })} />
}
/** Allur þarmurinn. birta tekur auðkenni hluta og skilar gegnsæi. smellanlegt tekur smelli af hlutum sem eru glærir, svo þeir ná í gegn á þann sem er á bak við. */
export function Garnir({ rakt = () => 0, birta = () => 1, valid = '', onVelja, smellanlegt = () => true }: { rakt?: () => number; birta?: (id: string) => number; valid?: string; onVelja?: (id: string) => void; smellanlegt?: (id: string) => boolean }) {
  const velja = (id: string) => (onVelja && smellanlegt(id) ? () => onVelja(id) : undefined)
  return <>{HLUTAR.map((h) => <Hlutinn key={h.id} h={h} rakt={rakt} birta={birta(h.id)} valid={valid === h.id} onVelja={velja(h.id)} />)}<Langinn rakt={rakt} birta={birta('botnlangi')} valid={valid === 'botnlangi'} onVelja={velja('botnlangi')} /></>
}
export const GERD: Record<string, Vefjagerd> = {
  slim: { a: '#e88f80', b: '#b04a48', tid: 3, hryf: 0.03, gljai: 0.9 }, vodvi: { a: '#b8434a', b: '#701c26', tid: 5, hryf: 0.04, gljai: 0.4 }, hala: { a: '#dc8f80', b: '#a85050', tid: 1.4, hryf: 0.015, gljai: 0.8 }, bandv: { a: '#f0d8c0', b: '#c89a80', tid: 3, hryf: 0.03, gljai: 0.4 },
  fruma: { a: '#f0b8a4', b: '#c8787a', tid: 2.4, hryf: 0.02, gljai: 0.8 }, kjarni: { a: '#6a4a96', b: '#3a2464', tid: 5, hryf: 0.02 }, bikar: { a: '#9fd8dc', b: '#5a9aa8', tid: 3, hryf: 0.02, gljai: 0.9 },
}
