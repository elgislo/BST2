import { useMemo, useRef, useState, type ReactNode } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'
import { useNet, type P3 } from '../sjukdomar/Senur'
import { vefjaefni, type Vefjagerd } from '../svid/vefur'
import { Undirsidur } from '../svid/Haus'

/** Það sem allir flipar kaflans fá frá Lifur.tsx og setja beint á Leiksvid. */
export interface Rammi { titill: string; heim: () => void; hamir: [string, string][]; ham: string; onHam: (h: string) => void }
export const MJO = innerWidth < 760 || (innerHeight <= 500 && matchMedia('(pointer: coarse)').matches)
export const useLifur = () => useNet('lifur')
export const LITIR = { lifur: '#8c3a30', lifur2: '#5a1d1a', port: '#5f63cf', slag: '#dc3b3b', blaaed: '#3d6cc0', gall: '#93b83c', glu: '#ffcf4a', nh: '#c48bff', bili: '#ff9d2e', thvag: '#6fd0ff', bakt: '#6fe08a' }
export const LIFRARGERD: Vefjagerd = { a: LITIR.lifur, b: LITIR.lifur2, tid: 2.6, hryf: 0.012, blodrur: 0.22, btid: 15, gljai: 0.55 }
export const GALLGERD: Vefjagerd = { a: '#7fa348', b: '#47682a', tid: 5, hryf: 0.01, gljai: 0.7 }

interface Rennsli { rT: { value: number }; rC: { value: THREE.Color }; rM: { value: number }; rF: { value: number }; rD: { value: number } }
/** Æðavefur með ljóspúlsum sem renna eftir æðinni. Fjarlægð frá upptökum er í u-hniti líkansins (sjá scripts/build-lifur.py). */
export function rennsliefni(gerd: Vefjagerd, puls: string, bil = 1.1) {
  const m = vefjaefni(gerd), f = m.onBeforeCompile, u: Rennsli = { rT: { value: 0 }, rC: { value: new THREE.Color(puls) }, rM: { value: 0 }, rF: { value: 0 }, rD: { value: bil } }
  m.userData.r = u; m.customProgramCacheKey = () => 'rennsli'
  m.onBeforeCompile = (s, r) => {
    f.call(m, s, r); Object.assign(s.uniforms, u)
    s.vertexShader = s.vertexShader.replace('varying vec3 vO;', 'varying vec3 vO;varying float vU;uniform float rF;').replace('vO=position;', 'vO=position;vU=uv.x*10.;transformed+=normal*rF*(1.+.55*sin(vU*7.+position.y*2.));')
    s.fragmentShader = s.fragmentShader.replace('varying vec3 vO;', 'varying vec3 vO;varying float vU;uniform float rT,rM,rD;uniform vec3 rC;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{float q=fract(vU*rD-rT);totalEmissiveRadiance+=rC*rM*smoothstep(0.,.3,q)*(1.-smoothstep(.3,.62,q));}')
  }
  return m
}
export const smellur = ({ onVelja, yfir }: { onVelja?: () => void; yfir?: (b: boolean) => void }) => onVelja ? {
  onClick: (e: ThreeEvent<MouseEvent>) => { if (e.delta < 6) { e.stopPropagation(); onVelja() } },
  onPointerOver: (e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); yfir?.(true); document.body.style.cursor = 'pointer' }, onPointerOut: () => { yfir?.(false); document.body.style.cursor = '' },
} : { raycast: () => null }
/** Æð með rennsli. birta er gegnsæi, puls er styrkur og att er 1 frá upptökum eða -1 að þeim. */
export function Aed({ geo, litur, dokk, ljos, birta = 1, puls = 0.6, hradi = 0.9, att = 1, thensla = 0, onVelja }: { geo: THREE.BufferGeometry; litur: string; dokk?: string; ljos?: string; birta?: number; puls?: number; hradi?: number; att?: 1 | -1; thensla?: number; onVelja?: () => void }) {
  const m = useMemo(() => { const m = rennsliefni({ a: litur, b: dokk, tid: 5, hryf: 0.006, gegn: 0.99, gljai: 0.6 }, ljos ?? litur); m.opacity = 0; return m }, [litur, dokk, ljos]), r = useRef<THREE.Mesh>(null), v = useRef(false)
  useFrame((_, dt) => { const k = Math.min(1, dt * 5), u = m.userData.r as Rennsli; m.opacity += (birta - m.opacity) * k; m.depthWrite = m.opacity > 0.5; u.rT.value += dt * hradi * att; u.rM.value += (puls * (v.current ? 1.5 : 1) - u.rM.value) * k; u.rF.value += (thensla - u.rF.value) * Math.min(1, dt * 1.6); m.emissiveIntensity = v.current ? 0.2 : 0.02; if (r.current) r.current.visible = m.opacity > 0.015 })
  return <mesh key={onVelja ? 's' : 'o'} ref={r} geometry={geo} material={m} renderOrder={birta > 0.6 ? 1 : 2} {...smellur({ onVelja, yfir: (b) => { v.current = b } })} />
}
/** Hluti með mjúku gegnsæi og lit sem eltir. */
export function Hluti({ geo, gerd, birta = 1, litur, dokk, valid, onVelja, stad, rod, children }: { geo: THREE.BufferGeometry; gerd: Vefjagerd; birta?: number; litur?: string; dokk?: string; valid?: boolean; onVelja?: () => void; stad?: P3; rod?: number; children?: ReactNode }) {
  const m = useMemo(() => { const m = vefjaefni({ ...gerd, gegn: 0.99 }); m.opacity = 0; return m }, []), r = useRef<THREE.Group>(null), [yfir, setYfir] = useState(false), c = useMemo(() => [new THREE.Color(litur ?? gerd.a), new THREE.Color(dokk ?? (litur ? new THREE.Color(litur).multiplyScalar(0.5) : gerd.b ?? new THREE.Color(gerd.a).multiplyScalar(0.55)))], [litur, dokk])
  useFrame((_, dt) => {
    const k = Math.min(1, dt * 6); m.opacity += (birta - m.opacity) * k; m.depthWrite = m.opacity > 0.5; m.color.lerp(c[0], k); (m.userData.u.vB.value as THREE.Color).lerp(c[1], k); m.emissive.copy(m.color); m.emissiveIntensity += ((valid ? 0.24 : yfir ? 0.16 : 0.01) - m.emissiveIntensity) * k
    if (r.current) { r.current.visible = m.opacity > 0.015 || !!onVelja; if (stad) { r.current.position.x += (stad[0] - r.current.position.x) * k; r.current.position.y += (stad[1] - r.current.position.y) * k; r.current.position.z += (stad[2] - r.current.position.z) * k } }
  })
  return <group ref={r}><mesh key={onVelja ? 's' : 'o'} geometry={geo} material={m} renderOrder={rod ?? (birta > 0.6 ? 1 : 3)} {...smellur({ onVelja, yfir: setYfir })} />{children}</group>
}
/** Rör eftir punktum, með lengd í u-hniti eins og æðarnar í líkaninu. */
export function ror(p: P3[], r: number, n = 60, hl = 10) {
  const c = new THREE.CatmullRomCurve3(p.map((x) => new THREE.Vector3(...x)), false, 'centripetal'), g = new THREE.TubeGeometry(c, n, r, hl), u = g.attributes.uv, l = c.getLength()
  for (let i = 0; i < u.count; i++) u.setX(i, (u.getX(i) * l) / 10)
  return g
}
/** Val í spjaldinu. Heiti það „Sýn“ eru þetta undirsíður og þá birtist það í röðinni neðst á skjánum. */
export const Takkar = <T extends string>({ kostir, gildi, velja, merki }: { kostir: [T, string][]; gildi: T | null; velja: (v: T) => void; merki: string }) => {
  const rod = <div className="valkostir i-rod" role="group" aria-label={merki}>{kostir.map(([k, t]) => <button key={k} type="button" aria-pressed={k === gildi} onClick={() => velja(k)}>{t}</button>)}</div>
  return /^Sýn( |$)/.test(merki) ? <Undirsidur>{rod}</Undirsidur> : rod
}
export const Sledi = ({ n, v, set, min = 0, max = 1, step = 0.01, gildi }: { n: string; v: number; set: (v: number) => void; min?: number; max?: number; step?: number; gildi?: string }) => <div className="styrkur"><label><span>{n}{gildi ? `: ${gildi}` : ''}</span><input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(+e.target.value)} aria-valuetext={gildi} /></label></div>
/** Undirsýn úr slóðinni: #/lifur/flipi/undirsyn */
export const undirslod = <T extends string>(til: readonly T[], sjalf: T, n = 3): T => { const u = location.hash.split('/')[n] as T; return til.includes(u) ? u : sjalf }
