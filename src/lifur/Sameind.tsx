import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import SAM from '../data/lifrarsameindir.json'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'

export interface Sam { a: [string, number, number, number][]; t: number[][]; ny: number[]; fer: number[] }
export const S3 = SAM as unknown as Record<string, Sam[]>
const YY = new THREE.Vector3(0, 1, 0)
const FRUM: Record<string, string> = { C: '#8d93a5', N: '#5a8cff', O: '#ff4a4a', H: '#f4f6ff', S: '#ffc83a' }

/* ---------- Sameindir ---------- */
/** Raunveruleg sameind úr atómhnitum. koma: 0 til 1, hópurinn sem bætist við flýgur inn. fara: hópurinn sem losnar flýgur burt. */
export function Sameind({ s, koma, fara, glod, r = 0.32, merkt = [], kol }: { s: Sam; koma?: () => number; fara?: () => number; glod?: string; r?: number; merkt?: number[]; kol?: string }) {
  const D = useMemo(() => { const v = s.a.map((a) => new THREE.Vector3(a[1], a[2], a[3])); return { v, t: s.t.map(([i, j]) => ({ i, j, p: v[i].clone().add(v[j]).multiplyScalar(0.5), l: v[i].distanceTo(v[j]), q: new THREE.Quaternion().setFromUnitVectors(YY, v[j].clone().sub(v[i]).normalize()) })), c: s.a.map((a) => new THREE.Color(a[0] === 'C' && kol ? kol : FRUM[a[0]] ?? '#c0c0c0')), g: new THREE.Color(glod ?? '#6fd0ff') } }, [s, glod, kol])
  const ny = useMemo(() => new Set(s.ny), [s]), fer = useMemo(() => new Set(s.fer), [s]), mk = new Set(merkt)
  const faersla = (i: number, o: THREE.Vector3) => { if (ny.has(i) && koma) { const k = 1 - koma(); o.y += k * 5; o.x += k * 2.5 } if (fer.has(i) && fara) { const k = fara(); o.y += k * 4; o.x += k * 4; o.z += k * 2 } }
  const st = (i: number) => (ny.has(i) && koma ? mjuk(0, 0.25, koma()) : fer.has(i) && fara ? 1 - mjuk(0.75, 1, fara()) : 1)
  return <group>
    <Agnir n={s.a.length} litur="#fff" lita={(i, c) => { c.copy(D.c[i]); if (ny.has(i)) c.lerp(D.g, 0.5) }} f={(i, _t, o) => { o.position.copy(D.v[i]); faersla(i, o.position); o.scale.setScalar(st(i) * (s.a[i][0] === 'H' ? 0.62 : 1) * (mk.has(i) ? 1.25 : 1)) }}><sphereGeometry args={[r, 22, 16]} /></Agnir>
    <Agnir n={D.t.length} litur="#aeb6cc" ljos={0.12} f={(i, _t, o) => { const b = D.t[i], skil = ny.has(b.i) !== ny.has(b.j) ? (koma ? koma() : 1) : fer.has(b.i) !== fer.has(b.j) ? 1 - (fara ? fara() : 0) : 1; if (skil < 0.95) return false; o.position.copy(b.p); faersla(b.i, o.position); o.quaternion.copy(b.q); const k = Math.min(st(b.i), st(b.j)); o.scale.set(k, b.l, k) }}><cylinderGeometry args={[r * 0.36, r * 0.36, 1, 10]} /></Agnir>
  </group>
}
/** Hnoðri með hrjúfu yfirborði og vasa framan á, eins og kúluprótein. */
export function useHnodri(k: number, r = 1.9) {
  return useMemo(() => {
    const g0 = new THREE.IcosahedronGeometry(r, 40); g0.deleteAttribute('uv'); g0.deleteAttribute('normal'); const g = mergeVertices(g0, 0.0005), p = g.attributes.position, v = new THREE.Vector3()
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const n = v.clone().normalize(), s = 0.16 * Math.sin(n.x * 5 + k) * Math.sin(n.y * 6 + k * 2) + 0.1 * Math.sin(n.x * 11 + n.z * 9 + k) * Math.sin(n.y * 12 + 1) + 0.05 * Math.sin(n.x * 23 + k) * Math.sin(n.y * 25) * Math.sin(n.z * 21), d = n.distanceTo(new THREE.Vector3(0, 0.12, 0.99)); v.multiplyScalar(1 + s * 0.8 - 0.42 * Math.exp(-((d / 0.52) ** 4))); p.setXYZ(i, v.x, v.y, v.z) }
    g.computeVertexNormals(); return g
  }, [k, r])
}
export function Himna({ y, b = 8, d = 1.9 }: { y: number; b?: number; d?: number }) {
  const nx = Math.floor((b * 2) / 0.42), nz = Math.floor((d * 2) / 0.42), n = nx * nz
  const f = (i: number, t: number, o: THREE.Object3D, h: number) => { const k = i % n, e = i < n ? 1 : -1, x = -b + (k % nx) * 0.42, z = -d + Math.floor(k / nx) * 0.42; o.position.set(x + 0.06 * (slembi(i, 1) - 0.5), y + e * h + 0.05 * Math.sin(t * 1.4 + x * 1.3 + z), z) }
  return <><Agnir n={n * 2} litur="#e8a06a" ljos={0.1} f={(i, t, o) => f(i, t, o, 0.52)}><sphereGeometry args={[0.2, 12, 9]} /></Agnir><Agnir n={n * 2} litur="#f6dcae" ljos={0.05} f={(i, t, o) => { f(i, t, o, 0.24); o.rotation.z = 0.12 * Math.sin(t + i) }}><capsuleGeometry args={[0.055, 0.34, 4, 8]} /></Agnir></>
}

/** Teiknar línurit sem fylgir gögnum í hverjum ramma. */
export function Ritid({ linur, xm, ym, x0, lysing }: { linur: () => { n: string; l: string; p: [number, number][]; feit?: boolean }[]; xm: number; ym: number; x0: string; lysing: string }) {
  const c = useRef<HTMLCanvasElement>(null), f0 = useRef(linur); f0.current = linur
  useEffect(() => {
    let id = 0
    const f = () => {
      id = requestAnimationFrame(f); const e = c.current, x = e?.getContext('2d'); if (!e || !x) return
      const d = Math.min(2, devicePixelRatio), b = e.clientWidth, h = e.clientHeight; if (e.width !== Math.round(b * d) || e.height !== Math.round(h * d)) { e.width = Math.round(b * d); e.height = Math.round(h * d) }
      x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, b, h); const B = b - 128, y = (v: number) => h - 20 - (v / ym) * (h - 30); x.font = '13.5px "Schibsted Grotesk Variable", sans-serif'
      x.strokeStyle = 'rgba(255,225,215,.25)'; x.lineWidth = 1; x.beginPath(); x.moveTo(0, h - 19); x.lineTo(B, h - 19); x.stroke(); x.fillStyle = '#bfa09b'; x.fillText(x0, 0, h - 4)
      const L = f0.current().filter((l) => l.p.length > 1), e2 = L.map((l) => ({ l, y: y(l.p.at(-1)![1]) })).sort((p, q) => p.y - q.y); e2.forEach((p, i) => { if (i) p.y = Math.max(p.y, e2[i - 1].y + 16) }); for (let i = e2.length - 1; i >= 0; i--) e2[i].y = Math.min(e2[i].y, h - 22 - (e2.length - 1 - i) * 16)
      for (const { l, y: Y } of e2) { x.strokeStyle = x.fillStyle = l.l; x.lineWidth = l.feit ? 3.4 : 1.8; x.beginPath(); l.p.forEach(([a, v]) => x.lineTo((a / xm) * B, y(v))); x.stroke(); x.fillText(l.n, (l.p.at(-1)![0] / xm) * B + 8, Y + 4) }
    }
    f(); return () => cancelAnimationFrame(id)
  }, [xm, ym, x0])
  return <canvas ref={c} className="rit ha" role="img" aria-label={lysing} />
}

