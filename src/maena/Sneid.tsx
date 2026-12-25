import { useMemo } from 'react'
import * as THREE from 'three'
import { Hluti } from '../lifur/efni'
import type { Vefjagerd } from '../svid/vefur'

/* Þversnið af mænunni. x er til vinstri og hægri, y upp er aftur á bak og z er þykktin. */
export interface Form { rx: number; ry: number; fram: number; aftur: number; hlid: number }
const HAED: [number, Form][] = [
  [0, { rx: 1.2, ry: 0.95, fram: 0.22, aftur: 0.17, hlid: 0 }], [3, { rx: 1.28, ry: 0.95, fram: 0.3, aftur: 0.13, hlid: 0 }], [5.5, { rx: 1.42, ry: 0.98, fram: 0.46, aftur: 0.14, hlid: 0 }], [8, { rx: 1.25, ry: 0.94, fram: 0.38, aftur: 0.12, hlid: 0.05 }],
  [10, { rx: 1.04, ry: 0.88, fram: 0.17, aftur: 0.08, hlid: 0.15 }], [17, { rx: 1.02, ry: 0.88, fram: 0.18, aftur: 0.1, hlid: 0.16 }], [20, { rx: 1.1, ry: 0.92, fram: 0.28, aftur: 0.17, hlid: 0.12 }], [21.6, { rx: 1.16, ry: 0.98, fram: 0.42, aftur: 0.23, hlid: 0 }],
  [24, { rx: 1.16, ry: 1, fram: 0.47, aftur: 0.27, hlid: 0 }], [27, { rx: 0.94, ry: 0.86, fram: 0.42, aftur: 0.29, hlid: 0 }], [30, { rx: 0.66, ry: 0.62, fram: 0.26, aftur: 0.22, hlid: 0 }],
]
export function formid(i: number): Form { for (let k = 1; k < HAED.length; k++) if (i <= HAED[k][0]) { const [a, p] = HAED[k - 1], [b, q] = HAED[k], t = Math.max(0, (i - a) / (b - a)); return Object.fromEntries(Object.keys(p).map((n) => [n, p[n as keyof Form] + (q[n as keyof Form] - p[n as keyof Form]) * t])) as unknown as Form } return HAED.at(-1)![1] }
type P = [number, number]
const bogi = (p: P[], n = 10) => { const c = new THREE.CatmullRomCurve3(p.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal'); return c.getPoints(p.length * n).map((v) => [v.x, v.y] as P) }
/** Útlínur hægri helmings (x > 0). */
function linur(f: Form) {
  const { rx, ry, fram, aftur, hlid } = f, E = (a: number): P => [Math.sin(a) * rx, Math.cos(a) * ry], sporbogi = (a: number, b: number) => Array.from({ length: 25 }, (_, i) => E(a + ((b - a) * i) / 24)), aT = 0.62, aF = 2.55
  const T = E(aT).map((v) => v * 0.93) as P, s = rx / 1.2
  const innan: P[] = bogi([[0, 0.1 * ry], [0.1 * s, 0.13 * ry], [0.2 * s, 0.36 * ry], [T[0] - aftur * 0.62, T[1] - 0.06]]) // miðlægt meðfram afturhorni
  const utan: P[] = bogi([[T[0] + aftur * 0.35, T[1] - 0.1], [0.34 * s + aftur * 0.75, 0.34 * ry], [0.27 * s + aftur * 0.3, 0.12 * ry], [0.3 * s + hlid * 1.5, 0.0 - 0.01], [0.27 * s + fram * 0.4, -0.13 * ry]])
  const fy = -0.42 * ry, fx = 0.3 * s + fram * 0.12
  const horn: P[] = bogi([[0.27 * s + fram * 0.4, -0.13 * ry], [fx + fram * 0.82, fy + 0.02], [fx + fram * 0.5, fy - fram * 0.62 - 0.03], [fx - fram * 0.18, fy - fram * 0.6], [fx - fram * 0.45, fy + 0.04], [0.09 * s, -0.12 * ry], [0, -0.1 * ry]])
  const nedst = horn.reduce((m, p, i) => (p[1] < horn[m][1] ? i : m), 0)
  return { gratt: [...innan, T, ...utan, ...horn.slice(1)], aftur: [...innan, T, ...sporbogi(aT, 0.012).slice(1), [0.008, ry * 0.9] as P], hlid: [T, ...utan, ...horn.slice(1, nedst + 1), ...sporbogi(aF, aT)], fram: [...horn.slice(nedst), [0.0, -0.2 * ry] as P, [0.035, -0.32 * ry] as P, [0.05, -ry * 0.9] as P, ...sporbogi(Math.PI - 0.09, aF)] }
}
const lengja = (p: P[], s: 1 | -1, d: number, minnka = 0) => { const h = new THREE.Shape(p.map(([x, y]) => new THREE.Vector2(x * s, y))), g = new THREE.ExtrudeGeometry(h, { depth: d, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.008, bevelOffset: -0.012 - minnka, bevelSegments: 2, curveSegments: 6 }); g.translate(0, 0, -d / 2); g.computeVertexNormals(); return g }
export const HVITT: Vefjagerd = { a: '#d9c8ac', b: '#ab9270', tid: 9, hryf: 0.01, gljai: 0.3 }, GRATT: Vefjagerd = { a: '#c08a92', b: '#8a565e', tid: 12, hryf: 0.012, gljai: 0.3 }
export type Hlutasneid = 'gratt' | 'aftur' | 'hlid' | 'fram'
/** Sneiðin sjálf. lit skilar lit á hluta eða null og birta gegnsæi. */
export function Sneid({ i, d = 0.5, valid, onVelja, birta, sundur = 0 }: { i: number; d?: number; valid?: (h: Hlutasneid) => boolean; onVelja?: (h: Hlutasneid, x: number, y: number) => void; birta?: (h: Hlutasneid) => number; sundur?: number }) {
  const g = useMemo(() => { const l = linur(formid(i)); return (['gratt', 'aftur', 'hlid', 'fram'] as const).flatMap((h) => ([1, -1] as const).map((s) => ({ h, s, g: lengja(l[h] as P[], s, h === 'gratt' ? d * 1.12 : d) }))) }, [i, d])
  useMemo(() => () => g.forEach((x) => x.g.dispose()), [g])
  return <>{g.map((x) => <Hluti key={x.h + x.s} geo={x.g} gerd={x.h === 'gratt' ? GRATT : HVITT} birta={birta?.(x.h) ?? 1} valid={valid?.(x.h)} litur={valid?.(x.h) ? (x.h === 'gratt' ? '#e08a9a' : '#ffd98a') : undefined} stad={x.h === 'gratt' ? [0, 0, 0] : [x.s * (x.h === 'hlid' ? 0.5 : 0.12) * sundur, (x.h === 'aftur' ? 0.4 : x.h === 'fram' ? -0.4 : 0) * sundur, 0]} onVelja={onVelja && (() => onVelja(x.h, 0, 0))} />)}</>
}
/** Staðir innan sneiðarinnar sem taugaleiðir fara um. h er 1 eða -1. */
export const stadir = (i: number, h: number) => { const f = formid(i), s = f.rx / 1.2; return {
  afturhorn: [h * Math.sin(0.62) * f.rx * 0.72, Math.cos(0.62) * f.ry * 0.62] as P, framhorn: [h * (0.3 * s + f.fram * 0.3), -0.42 * f.ry - f.fram * 0.12] as P, hlidarhorn: [h * (0.27 * s + f.hlid * 0.9), 0] as P,
  innst: [h * 0.1 * s, 0.62 * f.ry] as P, utar: [h * 0.32 * s, 0.72 * f.ry] as P, hreyfi: [h * 0.62 * f.rx, 0.24 * f.ry] as P, verkja: [h * 0.7 * f.rx, -0.38 * f.ry] as P,
  rotA: [h * Math.sin(0.62) * f.rx, Math.cos(0.62) * f.ry] as P, rotF: [h * Math.sin(2.55) * f.rx, Math.cos(2.55) * f.ry] as P } }
