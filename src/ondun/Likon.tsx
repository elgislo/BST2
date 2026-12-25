import { useMemo, useRef, type MutableRefObject, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Aed, Hluti } from '../lifur/efni'
import { useNet, type P3 } from '../sjukdomar/Senur'
import { HR } from '../svid/hradi'
import { glerefni } from '../svid/Leiksvid'
import type { Vefjagerd } from '../svid/vefur'
import { BLODIN, GEIRAR, ROT, type Hlid } from './geirar'

export const LUNGA: Vefjagerd = { a: '#d98a80', b: '#a85a5c', tid: 5, hryf: 0.012, blodrur: 0.35, btid: 13, gljai: 0.45 }
export const BERKJA: Vefjagerd = { a: '#e6cf98', b: '#b89a5c', tid: 12, hryf: 0.004 }
/** Lætur ref elta gildi mjúklega. Verður að vera inni í strignum. */
export function Elta({ r, til, hradi = 1.6 }: { r: MutableRefObject<number>; til: number; hradi?: number }) { useFrame((_, dt) => { r.current += (til - r.current) * Math.min(1, Math.min(HR.stopp ? HR.raun : dt, 0.05) * hradi) }); return null }
export const BLATT = '#4f7be0', RAUTT = '#e0403c'
/** Slagæðar lungnanna eru bláar því blóðið í þeim er súrefnissnautt. Bláæðarnar eru rauðar. */
export function Aedar({ hlid, birta = 1, puls = 0.6, bla = 1, rau = 1, stofn = true, hradi = 0.8 }: { hlid?: Hlid; birta?: number; puls?: number; bla?: number; rau?: number; stofn?: boolean; hradi?: number }) {
  const a = useNet('lungnaaedar'), H = hlid ? [hlid] : (['H', 'V'] as const)
  return <>{stofn && <Aed geo={a.stofn} litur={BLATT} dokk="#2b448f" ljos="#a8c4ff" birta={birta * bla} puls={puls} hradi={hradi} />}{H.map((h) => <group key={h}><Aed geo={a['slag' + h]} litur={BLATT} dokk="#2b448f" ljos="#a8c4ff" birta={birta * bla} puls={puls} hradi={hradi} /><Aed geo={a['blaa' + h]} litur={RAUTT} dokk="#8f2024" ljos="#ffb0a0" birta={birta * rau} puls={puls} hradi={hradi} att={-1} /></group>)}</>
}
/** Hluti líkans öðrum megin við miðjuna. */
export function helft(g: THREE.BufferGeometry, hlid: Hlid, mork = 0.03) {
  const p = g.attributes.position, J = g.index!.array, s = hlid === 'H' ? -1 : 1, I: number[] = []
  for (let i = 0; i < J.length; i += 3) if (Math.min(p.getX(J[i]) * s, p.getX(J[i + 1]) * s, p.getX(J[i + 2]) * s) > mork) I.push(J[i], J[i + 1], J[i + 2])
  const u = new THREE.BufferGeometry(); for (const n in g.attributes) u.setAttribute(n, g.attributes[n]); u.setIndex(I); return u
}
export function Berkjuhelft({ hlid, birta = 1 }: { hlid: Hlid; birta?: number }) {
  const g = useNet('loft'), l = useMemo(() => ['adalberkja' + hlid, 'bladberkjur', 'geiraberkjur'].map((n) => helft(g[n], hlid)), [g, hlid])
  return <>{l.map((x, i) => <Hluti key={i} geo={x} gerd={{ ...BERKJA, tvihlida: true }} birta={birta} />)}</>
}
export function Berkjur({ birta = 1, hlid, smaar = true }: { birta?: number; hlid?: Hlid; smaar?: boolean }) {
  const g = useNet('loft'), N = ['barki', 'adalberkjaH', 'adalberkjaV', 'bladberkjur', 'geiraberkjur', ...(smaar ? ['smaberkjur'] : [])].filter((n) => !hlid || n !== `adalberkja${hlid === 'H' ? 'V' : 'H'}`)
  return <>{N.map((n) => <Hluti key={n} geo={g[n]} gerd={BERKJA} birta={birta} />)}</>
}
/** Lungnablöðin. sundur frá 0 til 1 dregur þau í sundur um skorurnar. */
export function Blodin({ valid, sundur = 0, birta = 1, hlid, onVelja }: { valid?: string | null; sundur?: number; birta?: number; hlid?: Hlid; onVelja?: (id: string) => void }) {
  const g = useNet('ondun')
  return <>{BLODIN.filter((x) => !hlid || x.hlid === hlid).map((x) => <Hluti key={x.id} geo={g[x.id]} gerd={LUNGA} litur={x.litur} birta={birta} valid={valid === x.id} stad={x.stad.map((v) => v * sundur) as P3} onVelja={onVelja && (() => onVelja(x.id))} />)}</>
}
/** Lungnageirarnir. Hver geiri færist beint út frá lungnahliðinu og tekinn geiri hverfur. */
export function Geirarnir({ valid, sundur = 0, tekinn = [], hlid, daufir, onVelja }: { valid?: string | null; sundur?: number; tekinn?: string[]; hlid?: Hlid; daufir?: boolean; onVelja?: (id: string) => void }) {
  const g = useNet('geirar')
  return <>{GEIRAR.filter((x) => !hlid || x.hlid === hlid).map((x) => { const r = ROT[x.hlid], t = tekinn.includes(x.id), k = t ? 1.9 : sundur * 0.75, s = [0, 1, 2].map((i) => (x.m[i] - r[i]) * k) as P3; return <Hluti key={x.id} geo={g[x.id]} gerd={{ ...LUNGA, a: x.litur }} litur={x.litur} birta={t ? 0 : daufir && valid !== x.id ? 0.16 : 1} valid={valid === x.id} stad={s} onVelja={onVelja && !t ? () => onVelja(x.id) : undefined} /> })}</>
}
export function Hjarta({ birta = 1 }: { birta?: number }) { const g = useNet('liffaeri'); return <Hluti geo={g.hjarta} gerd={{ a: '#b03a38', b: '#6e1c20', tid: 5, hryf: 0.02 }} birta={birta} /> }

const FLSKYRA = 'float b=uB*smoothstep(4.3,2.95,p.y);p.y-=b*.27;p.y+=uV*step(p.x,0.)*smoothstep(4.6,2.8,p.y)*.95;p.xz*=1.-.12*uV*step(p.x,0.);p.z+=uB*.03*smoothstep(-.2,1.,p.z);p.x*=1.+.012*uB;'
/** Lungu innan í fleiðrunni. b er 0 í útöndun og 1 í djúpri innöndun. */
export function IFleidru({ b, valid, vokvi, onVelja, children }: { b: () => number; valid?: string | null; /** Vökvi í hægra fleiðruholi, 0 til 1. */ vokvi?: () => number; onVelja?: (id: string) => void; children?: ReactNode }) {
  const g = useNet('ondun'), f = useNet('geirar'), uB = useRef({ value: 0 }), uV = useRef({ value: 0 })
  const e = useMemo(() => { const m = new THREE.MeshPhysicalMaterial({ color: '#d98a80', roughness: 0.5, clearcoat: 0.6, envMapIntensity: 0.35, side: THREE.DoubleSide }); m.onBeforeCompile = (s) => { s.uniforms.uB = uB.current; s.uniforms.uV = uV.current; s.vertexShader = 'uniform float uB,uV;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>\n{vec3 p=transformed;${FLSKYRA}transformed=p;}`) }; m.customProgramCacheKey = () => 'fleidra'; const gl = glerefni('#8fd4ff', 0.9), th = new THREE.MeshPhysicalMaterial({ color: '#b04440', roughness: 0.5, transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false }); th.color.set('#e0c05a'); th.roughness = 0.15; th.onBeforeCompile = (s) => { s.uniforms.uV = uV.current; s.vertexShader = 'varying vec3 vP;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=position;'); s.fragmentShader = 'varying vec3 vP;uniform float uV;\n' + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\nif(vP.y>2.55+1.45*uV+.02*sin(vP.x*9.))discard;') }; return { m, gl, th } }, [])
  useFrame((_, dt) => { uB.current.value += (b() - uB.current.value) * Math.min(1, dt * 5); uV.current.value += ((vokvi?.() ?? 0) - uV.current.value) * Math.min(1, dt * 3); e.gl.uniforms.s.value += ((valid === 'vegg' ? 1.9 : 0.9) - e.gl.uniforms.s.value) * Math.min(1, dt * 5); e.m.emissive.set('#d98a80'); e.m.emissiveIntensity += ((valid === 'idra' ? 0.28 : 0.01) - e.m.emissiveIntensity) * Math.min(1, dt * 5) })
  const sm = (id: string) => (onVelja ? { onClick: (q: { delta: number; stopPropagation: () => void }) => { if (q.delta < 6) { q.stopPropagation(); onVelja(id) } } } : { raycast: () => null })
  return <group>{BLODIN.map((x) => <mesh key={x.id} geometry={g[x.id]} material={e.m} {...sm('idra')} />)}{['fleidraH', 'fleidraV'].map((n) => <mesh key={n} geometry={f[n]} material={e.gl} renderOrder={6} raycast={() => null} />)}{vokvi && <mesh geometry={f.fleidraH} material={e.th} renderOrder={5} raycast={() => null} />}{children}</group>
}

/** Rautt blóðkorn: skífa sem er þynnst í miðju. Radíusinn er 1. */
export const korngeo = (() => { let g: THREE.BufferGeometry | null = null; return () => { if (g) return g; const p: THREE.Vector2[] = []; for (let i = 0; i <= 40; i++) { const a = (i / 40) * Math.PI, r = Math.sin(a), h = Math.cos(a), k = 0.13 + 0.62 * r * r - 0.42 * r ** 4; p.push(new THREE.Vector2(Math.max(0.0001, r), h * k * 1.05)) } g = new THREE.LatheGeometry(p, 48); g.computeVertexNormals(); return g } })()
/** Mettun blóðrauða við hlutþrýsting súrefnis, 0 til 1. hl er hliðrun til hægri, 1 er eðlilegt. */
export const mettun = (p: number, hl = 1) => { const q = Math.max(0.01, p / hl); return 1 / (23400 / (q ** 3 + 150 * q) + 1) }
export const DOKKT = new THREE.Color('#5a1e48'), BJART = new THREE.Color('#ee2c26')
