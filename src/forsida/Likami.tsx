import { useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'
import { glerefni } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { useLikanskra } from '../svid/net'
import type { Auka, Hlid } from './skipan'

const NET = new Map<string, THREE.BufferGeometry>()
/** Skráir net úr líkani svo línurnar rati á þau. */
export function Skra({ skra }: { skra: string }) {
  const { scene } = useLikanskra(`./models/${skra}.glb`)
  useMemo(() => scene.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh && !NET.has(m.name)) NET.set(m.name, m.geometry) }), [scene])
  return null
}

/** Líffæri sem Kroppur teiknar ekki, eins og lungun. Þau eru gegnsæ svo það sem er undir sjáist og sé smellanlegt. */
export function Aukaliffaeri({ a, birta, valid, ljost, onVelja, onYfir }: { a: Auka; birta: number; valid: boolean; ljost: boolean; onVelja: (n: string) => void; onYfir: (n: string | null) => void }) {
  const { scene } = useLikanskra(`./models/${a.skra}.glb`), hopur = useRef<THREE.Group>(null), [yfir, setYfir] = useState(false)
  const net = useMemo(() => { const u: THREE.BufferGeometry[] = []; scene.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh && a.net.includes(m.name)) u.push(m.geometry) }); return u }, [scene, a])
  const mid = useMemo(() => { const b = new THREE.Box3(); net.forEach((g) => { g.computeBoundingBox(); b.union(g.boundingBox!) }); return b.getCenter(new THREE.Vector3()) }, [net])
  const efni = useMemo(() => { const m = glerefni(a.litur, 0); m.side = THREE.FrontSide; return m }, [a])
  useEffect(() => { efni.uniforms.c.value.set(a.litur).multiplyScalar(ljost ? 0.5 : 1) }, [efni, a, ljost])
  useEffect(() => () => efni.dispose(), [efni])
  useFrame(({ clock }, dt) => {
    efni.uniforms.s.value += ((yfir || valid ? 1.5 : birta) - efni.uniforms.s.value) * (1 - Math.exp(-dt * 7))
    const k = a.andar ? 1 + 0.018 * Math.sin(clock.elapsedTime * 1.5) : 1
    hopur.current?.scale.setScalar(k); hopur.current?.position.copy(mid).multiplyScalar(1 - k)
  })
  // Líffæri inni í eða undir gleri hefur forgang, til dæmis hjartað undir lungunum.
  const undir = (e: ThreeEvent<PointerEvent | MouseEvent>) => e.intersections.some((i) => !net.includes((i.object as THREE.Mesh).geometry))
  const af = (bendill: boolean) => { if (!yfir) return; setYfir(false); if (bendill) { onYfir(null); document.body.style.cursor = '' } }
  return (
    <group ref={hopur}>
      {net.map((g) => <mesh key={g.uuid} geometry={g} material={efni} renderOrder={3}
        onClick={(e) => { if (e.delta < 6 && !undir(e)) { e.stopPropagation(); onVelja(a.n) } }}
        onPointerMove={(e) => { if (undir(e)) { af(false); return } e.stopPropagation(); if (!yfir) { setYfir(true); onYfir(a.n); document.body.style.cursor = 'pointer' } }}
        onPointerOut={() => af(true)} />)}
      {(yfir || valid) && <Merki position={mid} texti={a.heiti} />}
    </group>
  )
}

export interface Lina { id: string; hlid: Hlid; festa?: string[]; naerri?: [number, number, number] }
const punktar = new Map<string, THREE.Vector3>()
/** Punktur á yfirborði líffærisins, þeim megin sem kortið er. Miðja pars eins og nýrna er á milli þeirra og því ónothæf. */
function festupunktur(l: Lina): THREE.Vector3 | null {
  const nofn = (l.festa ?? []).filter((n) => NET.has(n))
  if (!nofn.length) return null
  const lyk = `${nofn}|${l.hlid}|${l.naerri ?? ''}`, til = punktar.get(lyk)
  if (til) return til
  const m = l.hlid === 'v' ? -1 : 1, mark = new THREE.Vector3(), v = new THREE.Vector3(), best = new THREE.Vector3()
  const hver = (f: (v: THREE.Vector3) => void) => nofn.forEach((n) => { const p = NET.get(n)!.attributes.position; for (let i = 0; i < p.count; i++) f(v.fromBufferAttribute(p, i)) })
  if (l.naerri) mark.set(...l.naerri)
  else {
    let n = 0, alls = 0
    hver((q) => { alls++; if (q.x * m > 0) { n++; mark.add(q) } })
    if (n < alls * 0.08) { mark.set(0, 0, 0); n = 0; hver((q) => { n++; mark.add(q) }) }
    mark.divideScalar(n); mark.z += 0.5
  }
  let d = Infinity
  hver((q) => { const e = q.distanceToSquared(mark); if (e < d) { d = e; best.copy(q) } })
  punktar.set(lyk, best)
  return best
}

/** Hæð líffærisins á líkamanum, svo myndin geti færst að því á síma. */
export const haed = (festa?: string, naerri?: [number, number, number]) => festupunktur({ id: '', hlid: 'h', festa: festa ? [festa] : [], naerri })?.y ?? 0

/** Dregur línu frá hverju korti að líffærinu í hverjum ramma, svo hún fylgi líkamanum þegar hann snýst. */
export function Linur({ linur, svg, rot }: { linur: Lina[]; svg: RefObject<SVGSVGElement | null>; rot: RefObject<HTMLElement | null> }) {
  const g = useRef<THREE.Group>(null), { camera, gl } = useThree(), v = useMemo(() => new THREE.Vector3(), []), nu = useRef(new Map<string, THREE.Vector3>())
  useFrame((_, dt) => {
    if (!g.current || !svg.current || !rot.current) return
    const r = gl.domElement.getBoundingClientRect(), k = 1 - Math.exp(-Math.max(dt, 0.001) * 9)
    // Fyrst er allt mælt, svo er allt teiknað. Annars þarf vafrinn að raða síðunni upp aftur fyrir hverja línu.
    const ut = linur.map((l) => {
      const p = festupunktur(l), e = rot.current!.querySelector<HTMLElement>(`[data-kort="${l.id}"]`)
      if (!p || !e) return null
      const s = nu.current.get(l.id) ?? p.clone()
      nu.current.set(l.id, s.lerp(p, k))
      g.current!.localToWorld(v.copy(s)).project(camera)
      const b = e.getBoundingClientRect(), vinstri = l.hlid === 'v'
      return b.width ? { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height, kx: vinstri ? b.right : b.left, ky: b.top + Math.min(24, b.height / 2), m: vinstri ? 1 : -1 } : null
    })
    linur.forEach((l, i) => {
      const e = svg.current!.querySelector<SVGGElement>(`[data-lina="${l.id}"]`), u = ut[i]
      if (!e) return
      e.style.visibility = u ? 'visible' : 'hidden'
      if (!u) return
      e.firstElementChild!.setAttribute('points', `${u.kx.toFixed(1)},${u.ky.toFixed(1)} ${(u.kx + u.m * 30).toFixed(1)},${u.ky.toFixed(1)} ${u.x.toFixed(1)},${u.y.toFixed(1)}`)
      e.lastElementChild!.setAttribute('cx', u.x.toFixed(1)); e.lastElementChild!.setAttribute('cy', u.y.toFixed(1))
    })
  })
  return <group ref={g} />
}

/** ACES-kúrfan úr three. Hún dekkir dökka liti næstum í svart. */
const aces = (c: number[]) => {
  const [r, g, b] = c.map((x) => x / 0.6)
  const f = (v: number) => (v * (v + 0.0245786) - 0.000090537) / (v * (0.983729 * v + 0.432951) + 0.238081)
  const x = f(0.59719 * r + 0.35458 * g + 0.04823 * b), y = f(0.076 * r + 0.90834 * g + 0.01566 * b), z = f(0.0284 * r + 0.13383 * g + 0.83777 * b)
  return [1.60475 * x - 0.53108 * y - 0.07367 * z, -0.10208 * x + 1.10813 * y - 0.00605 * z, -0.00327 * x - 0.07276 * y + 1.07602 * z]
}
/** Liturinn sem þarf að setja inn svo hann komi réttur út úr kúrfunni. Fundinn með ítrun. */
function motACES(litur: string) {
  const mark = new THREE.Color(litur).toArray() as number[]; let c = mark.map((x) => x + 0.02)
  for (let i = 0; i < 200; i++) { const u = aces(c); c = c.map((x, j) => Math.min(1, Math.max(0, x + (mark[j] - u[j]) * 0.6))) }
  return `#${new THREE.Color(...c as [number, number, number]).getHexString()}`
}
/** Beinin eru ljós og þola ekki jafn mikla birtu og líffærin. */
const birta = (stod: boolean) => (stod ? 0.95 : 1.45)
/** Bakgrunnurinn eins og hann þarf að vera á undan litvinnslunni svo hann verði nákvæmlega litur þemans. */
export const bakgrunnurFyrir = (litur: string, ljost: boolean, stod: boolean) => (ljost ? `#${new THREE.Color(litur).multiplyScalar(1 / birta(stod)).getHexString()}` : motACES(litur))
/** Á ljósum grunni er litvinnslan línuleg, annars yrði bakgrunnurinn grár og líffærin föl. */
export function Litvinnsla({ ljost, stod }: { ljost: boolean; stod: boolean }) {
  const gl = useThree((s) => s.gl)
  useEffect(() => { gl.toneMapping = ljost ? THREE.LinearToneMapping : THREE.ACESFilmicToneMapping; gl.toneMappingExposure = ljost ? birta(stod) : 1 }, [gl, ljost, stod])
  return null
}
