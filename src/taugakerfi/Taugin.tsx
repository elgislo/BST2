/** Úttaug sem er skorin þvert og flett í sundur: himnurnar þrjár, knippin, æðarnar og þræðirnir. */
import { useMemo } from 'react'
import * as THREE from 'three'
import { Aed, Hluti, ror } from '../lifur/efni'
import type { P3 } from '../sjukdomar/Senur'
import { slembi } from '../svid/Leiksvid'
import { saman } from '../stodkerfi/sameiginlegt/form'

export type Taugahluti = 'epi' | 'peri' | 'endo' | 'aedar' | 'myelin' | 'skyn' | 'hreyfi'
const R = 1.7, X0 = -4.6, XE = -1.1
/** Knippin: y, z, geisli og hve langt þau standa út úr hjúpnum. */
const KNIPPI: [number, number, number, number][] = [[0.1, 0.62, 0.66, 0.9], [0.92, -0.35, 0.5, 0.25], [-0.95, -0.2, 0.52, 0.3], [0.02, -0.98, 0.46, 0], [1.1, 0.62, 0.3, 0.15], [-0.98, 0.78, 0.32, 0.2]]
/** Sívalningur eftir x-ásnum með mjúkri brún á endanum. */
function hjupur(r: number, x0: number, x1: number, thykkt: number) {
  const p = [[r - thykkt, x1 - 0.5], [r - thykkt, x1 - 0.03], [r - thykkt * 0.75, x1], [r - thykkt * 0.25, x1], [r, x1 - 0.04], [r, x0], [0.01, x0]].reverse().map(([a, b]) => new THREE.Vector2(a, b))
  const g = new THREE.LatheGeometry(p, 72); g.rotateZ(-Math.PI / 2); g.computeVertexNormals(); return g
}
const skifa = (r: number, x: number, d = 0.3) => { const g = new THREE.CylinderGeometry(r, r, d, 64); g.rotateZ(-Math.PI / 2); g.translate(x - d / 2, 0, 0); return g }
const vid = (g: THREE.BufferGeometry, y: number, z: number) => { g.translate(0, y, z); return g }
/** Þræðirnir sem standa út úr stærsta knippinu. inn er skynþráður, hinir eru hreyfiþræðir. */
const THRAEDIR: { p: P3[]; inn: boolean }[] = Array.from({ length: 9 }, (_, i) => {
  const [y0, z0, r, x] = KNIPPI[0], w = i ? ((i - 1) / 8) * Math.PI * 2 + 0.2 : 0, k = i ? r * 0.62 : 0, y = y0 + Math.sin(w) * k, z = z0 + Math.cos(w) * k, s = 1.7
  return { inn: i % 2 === 0, p: [[XE + x - 0.5, y, z], [XE + x + 0.2, y, z], [XE + x + 1.5, y0 + (y - y0) * s, z0 + (z - z0) * s], [XE + x + 3.1 + slembi(i) * 0.5, y0 + (y - y0) * 2.9 + (slembi(i, 1) - 0.5) * 0.3, z0 + (z - z0) * 2.6]] }
})
const LITIR = { skyn: '#5fb4ff', hreyfi: '#ff7d5c' }
const aThraedi = (i: number, u: number): P3 => new THREE.CatmullRomCurve3(THRAEDIR[i].p.map((q) => new THREE.Vector3(...q)), false, 'centripetal').getPointAt(u).toArray() as P3
/** Staðirnir sem nöfnin benda á. */
export const STADIR: Record<Taugahluti, P3> = {
  epi: [-2.6, 1.3, 1.1], peri: [XE + 0.55, 0.6, 1.05], endo: [XE + 0.91, 0.1, 0.42], aedar: [XE + 0.3, -0.42, 1.32],
  myelin: aThraedi(3, 0.6), skyn: aThraedi(8, 0.92), hreyfi: aThraedi(7, 0.92),
}
export function Taugin({ valid, onVelja }: { valid: Taugahluti | null; onVelja: (h: Taugahluti) => void }) {
  const G = useMemo(() => {
    const endo = saman(KNIPPI.map(([y, z, r, x]) => vid(skifa(r * 0.9, XE + x - 0.05), y, z)))
    const peri = saman(KNIPPI.map(([y, z, r, x]) => vid(hjupur(r, X0, XE + x, r * 0.1), y, z)))
    // Þverskornir þræðir í hverju knippi: mýelínhringur og sími í miðju.
    const myl: THREE.BufferGeometry[] = [], sim: THREE.BufferGeometry[][] = [[], []]
    KNIPPI.forEach(([y, z, r, x], k) => { const n = Math.round(r * r * 95); for (let i = 0; i < n; i++) {
      const a = Math.sqrt((i + 0.5) / n) * r * 0.8, w = i * 2.39996, yy = y + Math.sin(w) * a, zz = z + Math.cos(w) * a, q = 0.042 + slembi(i, k) * 0.016
      if (!k && THRAEDIR.some((t) => Math.hypot(t.p[0][1] - yy, t.p[0][2] - zz) < 0.15)) continue
      myl.push(vid(skifa(q, XE + x - 0.005, 0.1).toNonIndexed(), yy, zz)); sim[i % 2].push(vid(skifa(q * 0.48, XE + x + 0.012, 0.1).toNonIndexed(), yy, zz))
    } })
    const slidur: THREE.BufferGeometry[] = []
    for (const t of THRAEDIR) {
      const c = new THREE.CatmullRomCurve3(t.p.map((q) => new THREE.Vector3(...q)), false, 'centripetal'), n = 5
      for (let i = 0; i < n; i++) { const a = i * 0.165 + 0.006, b = a + 0.15, P = Array.from({ length: 7 }, (_, j) => c.getPointAt(a + ((b - a) * j) / 6)), g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 22, 0.1, 18), po = g.attributes.position
        // Endarnir mjókka svo bilið á milli kaflanna sjáist.
        for (let u = 0; u <= 22; u++) { const m = new THREE.CatmullRomCurve3(P).getPointAt(u / 22), f = 0.45 + 0.55 * Math.min(1, Math.min(u, 22 - u) / 2.5); for (let v = 0; v <= 18; v++) { const o = u * 19 + v; po.setXYZ(o, m.x + (po.getX(o) - m.x) * f, m.y + (po.getY(o) - m.y) * f, m.z + (po.getZ(o) - m.z) * f) } }
        g.computeVertexNormals(); slidur.push(g.toNonIndexed()) }
    }
    const aed = (y: number, z: number, x: number, r: number) => ror([[X0, y, z], [XE - 1, y, z], [XE + x * 0.6, y, z], [XE + x, y * 1.04, z * 1.05]], r, 40, 16)
    return { epi: hjupur(R, X0, XE, 0.16), fylling: skifa(R - 0.12, XE - 0.12), endo, peri, myl: saman(myl), simI: saman(sim[0]), simU: saman(sim[1]), slidur: saman(slidur), th: THRAEDIR.map((t) => ({ inn: t.inn, g: ror(t.p, 0.05, 70, 12) })), sl: [aed(-0.42, 1.3, 0.55, 0.1), aed(0.62, -0.95, 0.35, 0.08)], bl: [aed(-0.62, 1.08, 0.4, 0.12), aed(-0.48, -0.72, 0.3, 0.1)] }
  }, [])
  const b = (h: Taugahluti[]) => (valid && !h.includes(valid) ? 0.999 : 1), s = (h: Taugahluti) => () => onVelja(h)
  return <group>
    <Hluti geo={G.epi} gerd={{ a: '#d8b48c', b: '#94684a', tid: 5, hryf: 0.02, gljai: 0.3 }} valid={valid === 'epi'} onVelja={s('epi')} />
    <Hluti geo={G.fylling} gerd={{ a: '#c79a72', b: '#8a5a40', tid: 9, hryf: 0.02, gljai: 0.2 }} valid={valid === 'epi'} onVelja={s('epi')} />
    <Hluti geo={G.peri} gerd={{ a: '#eec878', b: '#a8763a', tid: 7, hryf: 0.012, gljai: 0.4 }} valid={valid === 'peri'} onVelja={s('peri')} />
    <Hluti geo={G.endo} gerd={{ a: '#b9727c', b: '#7c3f4c', tid: 12, hryf: 0.015, gljai: 0.25 }} valid={valid === 'endo'} onVelja={s('endo')} />
    <Hluti geo={G.myl} gerd={{ a: '#d9c9a2', b: '#a8925f', tid: 8 }} valid={valid === 'myelin'} onVelja={s('myelin')} />
    <Hluti geo={G.simI} gerd={{ a: LITIR.skyn }} valid={valid === 'skyn'} /><Hluti geo={G.simU} gerd={{ a: LITIR.hreyfi }} valid={valid === 'hreyfi'} />
    <Hluti geo={G.slidur} gerd={{ a: '#dccda8', b: '#a8925f', tid: 6, hryf: 0.008, gljai: 0.5 }} birta={b(['myelin'])} valid={valid === 'myelin'} onVelja={s('myelin')} />
    {/* Skynboðin fara inn í taugina og hreyfiboðin út. */}
    {G.th.map((t, i) => <Aed key={i} geo={t.g} litur={t.inn ? LITIR.skyn : LITIR.hreyfi} ljos={t.inn ? '#d6f0ff' : '#ffe0c8'} att={t.inn ? -1 : 1} hradi={1} puls={valid === (t.inn ? 'skyn' : 'hreyfi') ? 1.1 : 0.45} onVelja={s(t.inn ? 'skyn' : 'hreyfi')} />)}
    {G.sl.map((g, i) => <Aed key={`s${i}`} geo={g} litur="#e0443c" puls={0.4} onVelja={s('aedar')} />)}{G.bl.map((g, i) => <Aed key={`b${i}`} geo={g} litur="#4a62c8" att={-1} puls={0.3} onVelja={s('aedar')} />)}
  </group>
}
