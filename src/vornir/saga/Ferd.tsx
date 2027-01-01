import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Fig, Hl, KUBBUR, Letur, LJOS, toon } from './form'
import { autt } from '../../svid/Simi'
import { AED, aedU, iAed, SMATT, STADIR, T } from './Stodvar'

/** Bíóferðin. Hvert skot er [byrjar, staður myndavélar, horft á, lengd]. Lengd 0 er klipping, annars rennur vélin þangað.
 *  Hnitin eru miðuð við stöðina og fjarlægðin við fov 32. Síðasta skotið sýnir alltaf alla stöðina. */
type P = [number, number, number]
type Skot = [number, P, P, number?]
const SKOT: Record<number, { t: Skot[]; a?: Skot[]; an?: Skot[] }> = {
  1: { t: [[-2, [1.6, -0.4, 5.6], [0.2, 0.7, 0]], [0.9, [-5.5, -1.5, 15.5], [0, 0.1, 0.6], 2.4], [4, [4, 1.8, 18], [0.3, 0, 0.6], 6]] },
  2: { t: [[-2, [5.5, 5, 6.5], [0.2, 1.8, 0]], [2.15, [-4, -2, 8.5], [-2, -1.6, 0.3], 0], [3.3, [2, -2.4, 13], [0.1, -0.9, 0.3], 1.6], [5.2, [-3.6, 1.2, 16], [0.2, -0.1, 0], 2]] },
  3: { t: [[-2, [2.6, 0.2, 7], [0, 2.4, 0]], [1.6, [-4.5, -1, 15], [0, 0, 0], 1.6], [5, [3.5, 0.6, 15], [0, 0, 0], 8]], a: [[0, [3, 0.9, 6.5], [0, 0, 0], 0.7], [2.6, [-3, 0.4, 14.5], [0, 0, 0], 1.6]] },
  4: { t: [[-2, [3.4, 0.4, 7.5], [-1, -0.2, 0]], [1.5, [-4, -1.4, 9.5], [-1.7, 1, 0], 0.6], [3, [5, -2, 13.5], [0.8, 0.1, 0], 0], [4.2, [-0.6, -3.4, 10], [2.5, -1.5, 0.4], 1.2], [6.4, [3.6, 1.6, 16.5], [0.7, 0, 0], 1.8]] },
  5: { t: [[-2, [-4.4, -1.2, 8], [0, 0, 0]], [1.4, [-2.8, 0.8, 14], [0.8, 0.1, 0], 2]], a: [[0, [-3, 2, 6.8], [1.6, 1.5, 0], 0], [1.15, [3.5, -2.8, 10], [0, -1.1, 0], 0], [3.8, [-3, 0.4, 15.5], [0.6, 0, 0], 1.8]], an: [[0, [1.6, -1.8, 6], [0, -0.6, 0], 0.8], [2, [-2, 1.5, 24], [0.5, 0, 0], 7]] },
  6: { t: [[-2, [3.6, -2, 7.5], [0, 0.9, 0]], [0.6, [-3.4, -1.4, 7.5], [0, 0.9, 0], 2.4], [9, [4, 0.6, 16], [0, -0.7, 0], 0], [10, [-3.4, 0.6, 16], [0, -0.7, 0], 9]] },
  7: { t: [[-2, [-0.4, -0.7, 7], [-3, 0.1, 0]], [0.5, [-5.6, 0.2, 6.8], [-3, 0, 0], 1.9], [2.4, [4.6, 1.4, 8.5], [1.9, 0, 0], 0], [4.6, [2.8, 1, 16], [-0.4, 0, 0], 2]], a: [[0, [4.6, 1.4, 8.5], [1.9, 0, 0], 0.7], [4, [2.8, 1, 16], [-0.4, 0, 0], 2]] },
  8: { t: [[-2, [-5.8, 2.2, 8.5], [-0.9, 0.1, 0]], [1.4, [-3.2, 0.5, 15], [0.3, 0.2, 0], 2.2]], a: [[0, [-3.4, -1.4, 9], [-0.8, 0.4, 0.3], 0.25], [0.75, [3.6, -1.6, 7], [0.5, -0.4, 0], 0], [2.4, [-4.4, 0.6, 11], [-0.5, -0.1, 0], 0], [3.7, [3.8, -1.8, 9.5], [0.2, -0.3, 0], 1], [6.4, [2.6, 0.7, 15.5], [0.3, 0.2, 0], 1.8]] },
  9: { t: [[-2, [2.4, 2.2, 8], [-1.2, 0.2, 0]], [1.2, [-4.8, 0.4, 9.5], [-1, 0, 0], 2], [3.4, [4.8, -1.2, 10], [1.9, -0.5, 0.4], 0], [6.8, [3.4, 1, 15.5], [0.4, 0, 0], 2]] },
  10: { t: [[-2, [-5, -7, 11], [-1.2, -0.4, 0]], [0.8, [4, -6, 15.5], [0, -0.1, 0], 4], [6.5, [-2.5, -2, 17], [0, 0.1, 0], 4]] },
}
/** Skotin í síma: [byrjar, rammi sem á að sjást (x0, x1, y0, y1), snúningur, halli, lengd]. Vélin fer eins nálægt og ramminn leyfir í auða svæðinu, svo skotin passa á alla skjái. */
type Skotm = [number, [number, number, number, number], number, number, number?]
const SKOTM: Record<number, { t: Skotm[]; a?: Skotm[]; an?: Skotm[] }> = {
  1: { t: [[-2, [-1.5, 1.9, -1, 2.4], 0.25, -0.15], [0.9, [-3.1, 3.5, -3.8, 2.9], -0.25, -0.08, 2.4], [4, [-3.1, 3.5, -3.8, 2.9], 0.2, 0.08, 6]] },
  2: { t: [[-2, [-1.8, 4.3, -0.4, 4.6], 0.3, 0.12], [2.15, [-3.6, 0.8, -3.6, 0.4], -0.2, 0, 0], [3.3, [-3.7, 3.7, -4.2, 0.6], 0.12, -0.05, 1.6], [5.2, [-3.7, 3.7, -4.2, 3.6], -0.2, 0.06, 2]] },
  3: { t: [[-2, [-2.2, 2.2, 0.2, 4.4], 0.3, 0], [1.6, [-3.6, 3.6, -3.1, 3.9], -0.25, -0.05, 1.6], [5, [-3.6, 3.6, -3.1, 3.9], 0.2, 0.05, 8]], a: [[0, [-1.8, 2.6, -2.5, 2.7], 0.35, 0.1, 0.7], [2.6, [-3.4, 3.4, -3.1, 3], -0.18, 0.03, 1.6]] },
  4: { t: [[-2, [-3.2, 3.2, -1, 3.8], 0.25, 0], [1.5, [-3.2, 1.2, -0.7, 4.4], -0.3, -0.1, 0.6], [3, [-3.2, 3.9, -2.8, 4.4], 0.2, -0.05, 0], [4.2, [-3, 3.4, -4.7, 0.6], -0.1, -0.2, 1.2], [6.4, [-3.4, 3.9, -4.8, 4.5], 0.16, 0.06, 1.8]] },
  5: { t: [[-2, [-1.8, 1.8, -2.7, 2.2], -0.4, -0.1], [1.4, [-2.2, 3.6, -3, 5], -0.15, 0.04, 2]], a: [[0, [-1.4, 3.7, 0.4, 5.2], -0.25, 0.08, 0], [1.6, [-2.9, 2.9, -2.9, 4.6], 0.2, -0.12, 0], [3.8, [-3.2, 3.7, -3, 5.1], -0.15, 0.03, 1.8]], an: [[0, [-1.9, 3.2, -2.9, 2.2], 0.2, -0.15, 0.8], [2, [-4, 4.6, -4.5, 3.6], -0.1, 0.06, 7]] },
  6: { t: [[-2, [-2.4, 2.4, -1.4, 3.2], 0.4, -0.2], [0.6, [-2.9, 2.9, -1.4, 3.2], -0.3, -0.15, 2.4], [9, [-3.4, 3.4, -4.3, 3.2], 0.2, 0.04, 0], [10, [-3.4, 3.4, -4.3, 3.2], -0.18, 0.04, 9]] },
  7: { t: [[-2, [-2.8, 2.8, 0.6, 5], 0.35, -0.1], [0.5, [-2.8, 2.8, 0.4, 4.7], -0.3, 0, 1.9], [2.4, [-2.9, 2.9, -4, 1.4], 0.25, 0.14, 0], [5, [-2.9, 3, -3.8, 4.1], 0.15, 0.04, 2]], a: [[0, [-3, 3, -4, 1.4], 0.25, 0.14, 0.7], [4.2, [-2.9, 3, -3.8, 4.1], 0.15, 0.04, 2]] },
  8: { t: [[-2, [-4, 0.6, -1.4, 2.8], -0.4, 0.15], [1.4, [-4.3, 3, -2.5, 4.4], -0.15, 0.03, 2.2]], a: [[0, [-4, 2.4, -2.3, 3], -0.3, -0.15, 0.25], [0.75, [-2.4, 2.5, -2.1, 2.8], 0.4, -0.18, 0], [2.4, [-4.3, 2.4, -2.4, 3], -0.35, 0.05, 0], [3.7, [-1.4, 3, -2.2, 1.6], 0.3, -0.12, 1], [6.4, [-4.3, 3, -2.5, 4.4], 0.12, 0.04, 1.8]] },
  9: { t: [[-2, [-2.3, 2.3, -0.6, 4.2], 0.3, 0.2], [1.2, [-2.7, 2.7, -0.8, 4.4], -0.3, 0.04, 2], [3.4, [-3, 3.2, -4.4, 0.4], 0.25, -0.08, 0], [6.8, [-3.3, 3.3, -4.4, 4.2], 0.15, 0.05, 2]] },
  10: { t: [[-2, [-3.4, 1, -3.4, 3.6], -0.3, -0.3], [0.8, [-3.5, 3.5, -3.8, 3.8], 0.15, -0.2, 4], [6.5, [-3.5, 3.5, -3.8, 3.8], -0.1, -0.06, 4]] },
}
/** Hvenær síðasta skotið í atriðinu er komið á sinn stað í síma. */
export const skotalok = (k: number, a: boolean, an: boolean) => { const S = SKOTM[k], l = (a ? (an && S?.an) || S?.a : S?.t)?.at(-1); return l ? l[0] + Math.min(3, l[4] ?? 0) : 0 }
const FOV = 45, HALF = Math.tan((16 * Math.PI) / 180), HL = Math.tan((16 * Math.PI) / 180) / Math.tan((FOV * Math.PI) / 360), L = (a: number, b: number, u: number) => a + (b - a) * u
const hreyf = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0)

/** Myndavélin. Dregið er til að líta í kringum sig, skrunað til að færa sig nær. */
export function Ferd() {
  const { camera, size, gl, set } = useThree(), cam = camera as THREE.PerspectiveCamera
  const s = useRef({ n: -1, p0: new THREE.Vector3(), a0: new THREE.Vector3(), f0: 32, p: new THREE.Vector3(), a: new THREE.Vector3(), q: new THREE.Vector3(), r: new THREE.Vector3(), b: 0, lengd: 1, langt: false, az: 0, pol: 0, zoom: 1, y: 0.1, til: false }).current
  const mjo = SMATT(), fj = useMemo(() => ({ distance: 15 }), [])
  useEffect(() => { set({ controls: fj as unknown as THREE.EventDispatcher }); return () => { set({ controls: null }); cam.clearViewOffset(); cam.fov = 32; cam.updateProjectionMatrix() } }, [set, fj, cam])

  useEffect(() => {
    const e = gl.domElement, f = new Map<number, [number, number]>(); let bil = 0
    const nidur = (v: PointerEvent) => { f.set(v.pointerId, [v.clientX, v.clientY]); bil = 0 }
    const faera = (v: PointerEvent) => {
      const a = f.get(v.pointerId); if (!a) return
      if (f.size === 1) { s.az = Math.max(-1.1, Math.min(1.1, s.az - (v.clientX - a[0]) * 0.005)); s.pol = Math.max(-0.7, Math.min(0.7, s.pol + (v.clientY - a[1]) * 0.004)) }
      f.set(v.pointerId, [v.clientX, v.clientY])
      if (f.size === 2) { const [x, y] = [...f.values()], d = Math.hypot(x[0] - y[0], x[1] - y[1]); if (bil) s.zoom = Math.max(0.45, Math.min(1.8, (s.zoom * bil) / d)); bil = d }
    }
    const upp = (v: PointerEvent) => { f.delete(v.pointerId); bil = 0 }
    const hjol = (v: WheelEvent) => { v.preventDefault(); s.zoom = Math.max(0.45, Math.min(1.8, s.zoom * Math.exp(v.deltaY * 0.001))) }
    const snerting = e.style.touchAction; e.style.touchAction = 'none'
    e.addEventListener('pointerdown', nidur); addEventListener('pointermove', faera); addEventListener('pointerup', upp); addEventListener('pointercancel', upp); e.addEventListener('wheel', hjol, { passive: false })
    return () => { e.style.touchAction = snerting; e.removeEventListener('pointerdown', nidur); removeEventListener('pointermove', faera); removeEventListener('pointerup', upp); removeEventListener('pointercancel', upp); e.removeEventListener('wheel', hjol) }
  }, [gl, s])
  useFrame(({ clock }, dt) => {
    const K = T.k, [sx, sy] = STADIR[K], hlutf = size.width / size.height, S = SKOT[K], A = autt(size.height)
    if (s.n !== T.n) { s.n = T.n; s.az = s.pol = 0; s.zoom = 1; s.p0.copy(cam.position); s.a0.copy(s.til ? s.a : hreyf.set(cam.position.x, cam.position.y, 0)); s.f0 = cam.fov; s.b = 0; s.langt = s.p0.distanceTo(hreyf.set(sx, sy, 12)) > 11; s.lengd = !s.til ? 0.01 : s.langt ? 1.5 : 0.5 }
    s.b = Math.min(1, s.b + dt / s.lengd)
    const kast = (o: THREE.Vector3, h: THREE.Vector3, p: P, a: P) => {
      h.set(a[0], a[1], a[2]); o.set(p[0], p[1], p[2]).sub(h); const d = o.length(), vitt = mjuk(8, 14, d)
      o.multiplyScalar(HL * (mjo ? L(1.5, 1.16 / hlutf, vitt) : Math.max(1, 1.6 / hlutf)))
    }
    /** Fjarlægð þar sem w × h einingar fylla auða hlutann af símaskjánum. */
    const passa = (w: number, h: number, v: number) => (Math.max(w / (0.96 * size.width), h / (0.98 * A.h)) * size.height) / (2 * Math.tan((v * Math.PI) / 360))
    const kastm = (o: THREE.Vector3, h: THREE.Vector3, [, [x0, x1, y0, y1], az, pol]: Skotm) => {
      h.set((x0 + x1) / 2, (y0 + y1) / 2, 0.2); o.set(Math.sin(az) * Math.cos(pol), Math.sin(pol), Math.cos(az) * Math.cos(pol)).multiplyScalar(passa(x1 - x0, y1 - y0, FOV) + 0.4)
    }
    let fov = FOV
    if (!S) { // Yfirlitið yfir alla teikninguna
      const d = mjo ? passa(20, 14, 32) : 88, m = Math.sin(clock.elapsedTime * 0.25)
      s.a.set(sx, sy, 0); s.p.set(m * (mjo ? 6 : 14), Math.cos(clock.elapsedTime * 0.2) * 5, d); fov = 32
      if (mjo) { const h = Math.max(0, 22.5 - (A.h * d * HALF) / size.height); s.a.y = -8.7 + h * Math.cos(clock.elapsedTime * 0.14) } // Rennt niður eftir teikningunni
    } else if (K === 6 && iAed()) { // Inni í æðinni
      const u = aedU(); AED.getPoint(u, s.p); AED.getPoint(Math.min(1, u + 0.07), s.a); s.p.z = s.a.z = -1; s.p.y += 0.06; fov = 82; s.p.sub(s.a)
      s.a.x += sx; s.a.y += sy
    } else {
      const l = T.a >= 0 ? (T.an && S.an) || S.a || S.t : S.t, t = T.a >= 0 && l !== S.t ? T.a : T.t
      if (mjo) {
        const q = SKOTM[K], r = l === S.t ? q.t : (T.an && q.an) || q.a || q.t
        kastm(s.p, s.a, r[0])
        for (let i = 1; i < r.length && t >= r[i][0]; i++) { const e = r[i][4] ?? 1.5, u = e ? mjuk(r[i][0], r[i][0] + e, t) : 1; kastm(s.q, s.r, r[i]); s.p.lerp(s.q, u); s.a.lerp(s.r, u) }
      } else {
      kast(s.p, s.a, l[0][1], l[0][2])
      for (let i = 1; i < l.length; i++) { const [t0, p, a, e = 1.5] = l[i]; if (t < t0) break; const u = e ? mjuk(t0, t0 + e, t) : 1; kast(s.q, s.r, p, a); s.p.lerp(s.q, u); s.a.lerp(s.r, u) }
      }
      // Örlítill handskjálfti, og hnykkur þegar hnífurinn fer inn
      const c = clock.elapsedTime, h = K === 8 && T.a > 0.55 && T.a < 0.95 ? (0.95 - T.a) * 0.5 : 0
      s.p.x += Math.sin(c * 0.7) * 0.07 + Math.sin(c * 91) * h; s.p.y += Math.sin(c * 0.53 + 1) * 0.05 + Math.sin(c * 77) * h
      s.a.x += sx; s.a.y += sy
    }
    const d = s.p.length() * s.zoom; fj.distance = fov > 60 ? 2.4 : d * (fov === 32 ? 1 : 1 / HL)
    const pol = Math.max(-1.35, Math.min(1.35, Math.asin(s.p.y / s.p.length()) + s.pol)), az = Math.atan2(s.p.x, s.p.z) + s.az
    s.p.set(Math.sin(az) * Math.cos(pol), Math.sin(pol), Math.cos(az) * Math.cos(pol)).multiplyScalar(d).add(s.a)
    if (s.b < 1) { // Flugið á milli stöðva sveigir út frá myndinni
      const u = mjuk(0, 1, s.b), bogi = s.langt ? Math.sin(u * Math.PI) * Math.min(12, s.p0.distanceTo(s.p) * 0.45) : 0
      s.p.lerpVectors(s.p0, s.p, u); s.p.z += bogi; s.a.lerpVectors(s.a0, s.a, u); fov = L(s.f0, fov, u)
    }
    s.til = true; cam.position.copy(s.p); cam.up.copy(Y); cam.lookAt(s.a); cam.fov = fov
    s.y += ((mjo ? 0.5 - A.midja / size.height : 0) - s.y) * Math.min(1, dt * 5)
    cam.setViewOffset(size.width, size.height, mjo ? 0 : -0.135 * size.width * Math.min(1, hlutf / 1.6), s.y * size.height, size.width, size.height)
    document.querySelector('.saga')?.classList.toggle('flug', !!S && T.t < 0)
  }, -1)
  return null
}

// --- Sviðin í kringum persónurnar. Ekkert hér er á lagi pennans, svo það situr eins og málaður bakgrunnur ---
interface Svid { a: string; b: string; kula?: [string, number, number, number]; net?: [string, number, number] }
/** a er ljóminn í miðju og b skugginn. kula: litur, fjöldi, minnsta og stærsta stærð. net: litur, fjöldi, gildleiki. */
const SVID: Record<number, Svid> = {
  1: { a: '#4a1526', b: '#1a0a16', kula: ['#7c2438', 60, 0.25, 0.8], net: ['#76655c', 34, 0.34] },
  2: { a: '#35244d', b: '#130b20', kula: ['#4c3868', 46, 0.7, 2] },
  3: { a: '#3a1a3c', b: '#130a1c', kula: ['#5b2850', 26, 0.6, 1.8], net: ['#5a2c4c', 26, 0.09] },
  4: { a: '#17383a', b: '#0a1219', kula: ['#2f5a5c', 70, 0.35, 0.8], net: ['#3f6f64', 40, 0.1] },
  5: { a: '#1b3341', b: '#0a111b', kula: ['#345870', 70, 0.35, 0.8], net: ['#3f6478', 40, 0.1] },
  6: { a: '#3c1522', b: '#150911', kula: ['#5c2433', 40, 0.4, 1.1], net: ['#5b3040', 30, 0.1] },
  7: { a: '#402014', b: '#160b10', kula: ['#5e3024', 22, 0.6, 1.9], net: ['#6a3d2c', 34, 0.08] },
  8: { a: '#4a1430', b: '#170813', kula: ['#6d2747', 34, 1.1, 2.4] },
  9: { a: '#2b2150', b: '#0e0a1d' },
  10: { a: '#24253f', b: '#0d0b18', kula: ['#34365a', 40, 0.3, 0.9] },
}
const HVEL = new THREE.SphereGeometry(34, 40, 28), RUSL = new THREE.SphereGeometry(1, 18, 12)
const hvelefni = (a: string, b: string) => new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { a: { value: new THREE.Color(a) }, b: { value: new THREE.Color(b) }, t: { value: 0 } },
  vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  // Fáein máluð þrep í stað mjúkrar blöndu, eins og skugginn á persónunum
  fragmentShader: 'uniform vec3 a,b;uniform float t;varying vec3 p;void main(){float w=sin(p.x*5.+t)*sin(p.y*7.-t*.7)*.5+sin(p.x*11.-p.y*6.+t*.5)*.25;float f=smoothstep(-.35,1.,-p.z)+w*.13;f=floor(f*6.)/6.;gl_FragColor=vec4(mix(b,a,clamp(f,0.,1.)),1.);\n#include <colorspace_fragment>\n}' })
/** Staður í skel fyrir aftan og í kringum sviðið, aldrei fyrir framan persónurnar. */
const bak = (i: number, f: number): P => { const h = (slembi(i, f) - 0.5) * 2.5, r = 8 + slembi(i, f + 1) * 12; return [Math.sin(h) * r * 1.15, (slembi(i, f + 2) - 0.5) * 17, -Math.cos(h) * r * 0.75 - 2.5] }
function Kulur({ c, n, r0, r1, k }: { c: string; n: number; r0: number; r1: number; k: number }) {
  const m = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), [])
  useFrame(({ clock }) => { if (!m.current) return; const t = clock.elapsedTime; for (let i = 0; i < n; i++) { const [x, y, z] = bak(i, k * 7), r = L(r0, r1, slembi(i, k + 40) ** 2); o.position.set(x + Math.sin(t * 0.3 + i) * 0.25, y + Math.sin(t * 0.37 + i * 2) * 0.3, z); o.scale.set(r, r * (0.85 + 0.2 * slembi(i, 3)), r); o.updateMatrix(); m.current.setMatrixAt(i, o.matrix) } m.current.instanceMatrix.needsUpdate = true })
  return <instancedMesh ref={m} args={[RUSL, toon(c), n]} frustumCulled={false} raycast={() => null} />
}
/** Þræðir eða bjálkar sem tengjast í net: bandvefur, netþræðir í eitli eða frauðbein. */
function Net({ c, n, r, k }: { c: string; n: number; r: number; k: number }) {
  const l = useMemo(() => { const p = Array.from({ length: n }, (_, i) => new THREE.Vector3(...bak(i, k * 5 + 60))); return p.flatMap((a, i) => p.map((b, j) => [a.distanceTo(b), j] as const).filter(([, j]) => j > i).sort((x, y) => x[0] - y[0]).slice(0, 2).map(([, j]) => { const b = p[j], m = a.clone().lerp(b, 0.5); m.y -= 0.6 - slembi(i, j); return new THREE.TubeGeometry(new THREE.CatmullRomCurve3([a, m, b]), 10, r * (0.6 + 0.8 * slembi(i, 9)), 7) })) }, [n, r, k])
  useEffect(() => () => l.forEach((g) => g.dispose()), [l])
  return <>{l.map((g, i) => <mesh key={i} geometry={g} material={toon(c)} raycast={() => null} />)}</>
}
const DEPILL = (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d')!; x.fillStyle = '#fff'; x.arc(16, 16, 14, 0, 7); x.fill(); return new THREE.CanvasTexture(c) })()
/** Örsmátt ryk um allt sviðið, líka fyrir framan. Það sýnir dýptina þegar vélin hreyfist. */
function Ryk() {
  const g = useMemo(() => { const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.BufferAttribute(new Float32Array(Array.from({ length: 160 * 3 }, (_, i) => (slembi(i, 77) - 0.5) * [24, 16, 20][i % 3])), 3)); return b }, [])
  useEffect(() => () => g.dispose(), [g])
  return <Fig f={(o, s) => { o.position.set(Math.sin(s * 0.13) * 0.8, Math.sin(s * 0.17) * 0.8, 0); o.rotation.y = Math.sin(s * 0.05) * 0.2 }}><points geometry={g} raycast={() => null}><pointsMaterial color={LJOS} map={DEPILL} size={0.06} transparent opacity={0.45} depthWrite={false} /></points></Fig>
}
const BOKLITIR = ['#6d3440', '#3d5570', '#6b5a34', '#3f6350', '#5a4478', '#7a5138']
/** Gagnabankinn: hillur með bók fyrir hvern sýkil sem líkaminn hefur hitt. */
function Hillur() {
  const m = useRef<THREE.InstancedMesh>(null), N = 5 * 34
  useEffect(() => {
    const o = new THREE.Object3D(), c = new THREE.Color(); if (!m.current) return
    for (let h = 0; h < 5; h++) for (let i = 0; i < 34; i++) { const n = h * 34 + i, H = 1.5 + slembi(n, 1) * 0.7, x = (i - 16.5) * 0.72; o.position.set(x, -5.6 + h * 2.75 + H / 2, -5.6 - 0.012 * x * x * -1 - 3); o.scale.set(0.42 + slembi(n, 2) * 0.2, H, 1.2); o.rotation.z = slembi(n, 4) > 0.88 ? 0.16 : 0; o.updateMatrix(); m.current.setMatrixAt(n, o.matrix); m.current.setColorAt(n, c.set(BOKLITIR[Math.floor(slembi(n, 5) * 6)]).multiplyScalar(0.55 + slembi(n, 6) * 0.3)) }
    m.current.instanceMatrix.needsUpdate = true; if (m.current.instanceColor) m.current.instanceColor.needsUpdate = true
  }, [])
  return <><instancedMesh ref={m} args={[KUBBUR, undefined, N]} frustumCulled={false} raycast={() => null}><primitive object={toon('#fffffe')} attach="material" /></instancedMesh>{[0, 1, 2, 3, 4, 5].map((h) => <mesh key={h} geometry={KUBBUR} material={toon('#3d2c3c')} position={[0, -5.75 + h * 2.75, -8.3]} scale={[27, 0.2, 2.4]} />)}</>
}
/** Skólastofan í hóstarkirtlinum. */
const Tafla = () => <group position={SMATT() ? [2.7, 3.1, -2.6] : [4.7, 1.9, -2.6]} scale={SMATT() ? 0.72 : 1} rotation-y={-0.3}><Hl g={KUBBUR} c="#8a6243" scale={[4.1, 2.5, 0.14]} /><Hl g={KUBBUR} c="#2c4f43" position={[0, 0, 0.06]} scale={[3.8, 2.2, 0.12]} /><Letur t={'Ekki ráðast á\neigin líkama!'} litur="#e8f0e4" st={1.8} position={[0, 0, 0.16]} /></group>
export function Umhverfi({ k }: { k: number }) {
  const s = SVID[k], e = useMemo(() => hvelefni(s.a, s.b), [s])
  useEffect(() => () => e.dispose(), [e])
  useFrame(({ clock }) => { e.uniforms.t.value = clock.elapsedTime * 0.12 })
  return <group position={[...STADIR[k], 0]}><mesh geometry={HVEL} material={e} renderOrder={-5} raycast={() => null} />{s.kula && <Kulur c={s.kula[0]} n={s.kula[1]} r0={s.kula[2]} r1={s.kula[3]} k={k} />}{s.net && <Net c={s.net[0]} n={s.net[1]} r={s.net[2]} k={k} />}<Ryk />{k === 2 && <Tafla />}{k === 9 && <Hillur />}</group>
}
