import { useEffect, useRef, useSyncExternalStore } from 'react'
import { hr } from './hradi'
import { LAUST } from './Simi'
import { agnamagn, useAgnir } from './agnastilling'

/** Agnaský á bak við líkanið í svarta stílnum. Agnirnar streyma eftir hvirflum um bjagaða skel, leita alltaf í hana aftur
 *  og fingurinn ýtir þeim til. Teiknað á venjulegan striga svo síminn þurfi ekki annað þrívíddarsvæði. */
const er = () => document.documentElement.classList.contains('axon')
const useAxon = () => useSyncExternalStore((f) => { const o = new MutationObserver(f); o.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] }); return () => o.disconnect() }, er)
const ROLEGT = matchMedia('(prefers-reduced-motion: reduce)')
const N = 11000

export function Agnasky() { useAgnir(); return useAxon() && agnamagn() ? <Sky /> : null }
function Sky() {
  const c = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const e = c.current!, x = e.getContext('2d')!, P = new Float32Array(N * 3), V = new Float32Array(N * 2), F = new Float32Array(N * 2), S = new Float32Array(N), U = new Float32Array(N * 3)
    for (let i = 0; i < N; i++) {
      const z = Math.random() * 2 - 1, a = Math.random() * 6.283, r = Math.sqrt(1 - z * z)
      P.set([r * Math.cos(a), r * Math.sin(a), z], i * 3); S[i] = Math.random()
    }
    U.set(P)
    let id = 0, t = 0, sidast = performance.now(), mynd: ImageData | null = null, cx = 0, cy = 0
    const fingur = { x: 0, y: 0, vx: 0, vy: 0 }
    const hreyfa = (q: { clientX: number; clientY: number }) => { const b = e.getBoundingClientRect(), nx = q.clientX - b.left, ny = q.clientY - b.top, dx = nx - fingur.x, dy = ny - fingur.y; if (Math.hypot(dx, dy) < 120) { fingur.vx += dx; fingur.vy += dy } fingur.x = nx; fingur.y = ny }
    // Þegar skrunað er hættir pointermove að berast en touchmove ekki.
    const snerta = (q: TouchEvent) => { if (q.touches[0]) hreyfa(q.touches[0]) }
    addEventListener('pointermove', hreyfa, { passive: true }); addEventListener('touchmove', snerta, { passive: true })
    // Ný síða: skýið springur út og safnast aftur saman.
    let bylgja = 0; const ny = () => { bylgja = 1 }
    addEventListener('agnabylgja', ny)
    const rammi = (n: number) => {
      id = requestAnimationFrame(rammi)
      const dt = Math.min(0.05, (n - sidast) / 1000), k = ROLEGT.matches ? 0 : hr(); sidast = n
      if (mynd && !dt) return
      t += dt * k
      const q = Math.min(2, devicePixelRatio || 1), W = Math.round(e.clientWidth * q), H = Math.round(e.clientHeight * q)
      if (!W || !H) return
      if (!mynd || mynd.width !== W || mynd.height !== H) { e.width = W; e.height = H; mynd = x.createImageData(W, H) }
      // Fyrri rammi dofnar í stað þess að hverfa og agnirnar skilja eftir sig slóð.
      const D = mynd.data, dofnar = Math.exp(-dt * 11); for (let i = 0; i < D.length; i += 4) { D[i] = (D[i] * dofnar) | 0; D[i + 1] = (D[i + 1] * dofnar) | 0; D[i + 2] = (D[i + 2] * dofnar) | 0; D[i + 3] = 255 }
      const nedst = e.clientHeight - LAUST.blad - LAUST.nedst, my = (LAUST.topp + nedst) / 2, R = Math.min(e.clientWidth * 0.4, Math.max(90, (nedst - LAUST.topp) * 0.46))
      cx ||= e.clientWidth / 2; cy += (my - cy) * (cy ? 0.12 : 1)
      const ca = Math.cos(t * 0.11), sa = Math.sin(t * 0.11), dempa = Math.exp(-dt * 2.2), fx = fingur.vx, fy = fingur.vy, sterkt = Math.hypot(fx, fy) > 0.2
      fingur.vx *= 0.7; fingur.vy *= 0.7
      const springa = bylgja > 0 && !ROLEGT.matches; bylgja = 0; const heima = Math.min(1, dt * k * 0.35)
      for (let i = 0, n = N * agnamagn(); i < n; i++) {
        const a = i * 3, b = i * 2, s = S[i]; let px = P[a], py = P[a + 1], pz = P[a + 2]
        // Hvirflar: hver ás fylgir sveiflum hinna, svo agnirnar elta hver aðra í straumum.
        const h = 0.22 * dt * k * (0.5 + s)
        px += h * (Math.sin(py * 3.1 + t * 0.6) + Math.cos(pz * 2.3 - t * 0.4)); py += h * (Math.sin(pz * 2.9 + t * 0.5) + Math.cos(px * 2.1 + t * 0.3)); pz += h * (Math.sin(px * 3.3 - t * 0.5) + Math.cos(py * 2.5 + t * 0.4))
        // Hver ögn leitar hægt á sinn stað svo þær hrúgist ekki allar í sömu strauma.
        px += (U[a] - px) * heima; py += (U[a + 1] - py) * heima; pz += (U[a + 2] - pz) * heima
        const l = Math.hypot(px, py, pz) || 1, mal = 1 + 0.34 * Math.sin(px * 4.2 / l + t * 0.35) * Math.cos(py * 3.6 / l - t * 0.28) + 0.16 * Math.sin(pz * 6 / l + t * 0.2) + (s > 0.93 ? (s - 0.93) * 5 : 0), m = 1 + (mal / l - 1) * Math.min(1, dt * 2.5 + 0.004)
        P[a] = px *= m; P[a + 1] = py *= m; P[a + 2] = pz *= m
        const X = px * ca + pz * sa, Z = pz * ca - px * sa, d = 1 / (1 - Z * 0.22)
        let sx = cx + X * R * d + F[b], sy = cy + py * R * d + F[b + 1]
        if (springa) { const g = (160 + 420 * s) * (0.6 + 0.4 * Math.sin(s * 91)); V[b] += px * g; V[b + 1] += py * g }
        if (sterkt) { const ux = sx - fingur.x, uy = sy - fingur.y, g = Math.exp(-(ux * ux + uy * uy) / 900) * (6 + 11 * s); V[b] += fx * g; V[b + 1] += fy * g }
        V[b] = V[b] * dempa - F[b] * dt * 2.4; V[b + 1] = V[b + 1] * dempa - F[b + 1] * dt * 2.4; F[b] += V[b] * dt; F[b + 1] += V[b + 1] * dt
        sx = (sx * q) | 0; sy = (sy * q) | 0
        if (sx < 1 || sy < 1 || sx >= W - 2 || sy >= H - 2) continue
        const fjola = s * 97 % 1 > 0.9, glit = fjola ? 0.55 + 0.45 * Math.sin(t * 3 + s * 400) : 1, L = (0.35 + 0.65 * (Z + 1.3) / 2.6) * glit
        const rr = (fjola ? 96 : 40) * L, gg = (fjola ? 72 : 38) * L, bb = (fjola ? 150 : 50) * L, st = fjola || q > 1 ? 2 : 1
        for (let yy = 0; yy < st; yy++) for (let xx = 0; xx < st; xx++) { const o = ((sy + yy) * W + sx + xx) * 4; D[o] += rr; D[o + 1] += gg; D[o + 2] += bb }
      }
      x.putImageData(mynd, 0, 0)
    }
    id = requestAnimationFrame(rammi)
    return () => { cancelAnimationFrame(id); removeEventListener('pointermove', hreyfa); removeEventListener('touchmove', snerta); removeEventListener('agnabylgja', ny) }
  }, [])
  return <canvas ref={c} className="agnir" aria-hidden="true" />
}
