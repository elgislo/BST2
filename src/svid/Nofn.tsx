import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { HR } from './hradi'
import { KASTLJOS, loka, lysaUpp, ordabok } from './kastljos'

export interface Nafn { id: string; p: [number, number, number]; texti: string; hlid?: number; bent?: boolean }
/** Nöfn í tveimur dálkum með línum að líffærunum, eins og á líffæraspjaldi. Þau raðast sjálf svo ekkert skarast. */
export function Nofn({ listi, onSmell, bil = 29, jadar, topp, nedst = 100 }: { /** Það sem er ofan og neðan við auða svæðið, í punktum. */ topp?: number; nedst?: number | (() => number); listi: Nafn[]; onSmell?: (id: string) => void; bil?: number; jadar?: number }) {
  const { gl, camera, size } = useThree(), g = useRef<THREE.Group>(null), smell = useRef(onSmell); smell.current = onSmell
  const lykill = listi.map((x) => x.id + x.texti + !!x.bent).join()
  const d = useMemo(() => {
    const rot = document.createElement('div'), svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); rot.className = 'nafnaspjald'; rot.append(svg)
    const m = listi.map((x) => { const l = document.createElementNS(svg.namespaceURI, 'polyline') as SVGPolylineElement, c = document.createElementNS(svg.namespaceURI, 'circle') as SVGCircleElement, b = document.createElement('button'); c.setAttribute('r', '2.6'); b.type = 'button'; b.textContent = x.texti; if (x.bent) { b.className = 'valinn'; l.setAttribute('class', 'valinn') } b.addEventListener('click', (ev) => { ev.stopPropagation(); if (smell.current) { loka(); smell.current(x.id) } else void ordabok().then(({ skyra }) => { const s = skyra(x.texti); if (s && b.isConnected) lysaUpp(b, s) }) }); if (!onSmell) b.classList.add('skyring'); svg.append(l, c); rot.append(b); return { x, l, c, b, y: NaN, x0: NaN, X: 0, Y: 0, w: 0, h: 0, v: false } })
    return { rot, m }
  }, [lykill])
  useEffect(() => { gl.domElement.parentElement?.appendChild(d.rot); return () => { if (d.m.some((a) => a.b === KASTLJOS.e)) loka(); d.rot.remove() } }, [d, gl])
  const v = useMemo(() => new THREE.Vector3(), []), dalk = useRef([NaN, NaN])
  useFrame(() => {
    if (!g.current) return; const W = size.width, Hh = size.height, mjo = W < 760, ned = typeof nedst === 'function' ? nedst() : nedst, k = 1 - Math.exp(-HR.raun * 12), kX = 1 - Math.exp(-HR.raun * 9)
    g.current.updateWorldMatrix(true, false)
    for (const a of d.m) { v.set(...a.x.p).applyMatrix4(g.current.matrixWorld).project(camera); a.X = ((v.x + 1) / 2) * W; a.Y = ((1 - v.y) / 2) * Hh; if (KASTLJOS.e === a.b) { KASTLJOS.x = a.X; KASTLJOS.y = a.Y } a.v = v.z < 1 && a.X > -20 && a.X < W + 20 && a.Y > 0 && a.Y < Hh }
    const s = d.m.filter((a) => a.v), xs = s.map((a) => a.X), mid = xs.reduce((a, c) => a + c, 0) / (xs.length || 1), lo = Math.min(...xs), ha = Math.max(...xs), u = mjo ? 14 : jadar ?? Math.max(46, Math.min(120, (ha - lo) * 0.45))
    // Nafn heldur sinni hlið þegar líkaninu er snúið þar til líffærið er komið vel yfir miðjuna. Þá rennur það yfir í stað þess að stökkva.
    const slaki = Math.max(24, (ha - lo) * 0.16)
    for (const a of d.m) if (!a.v) { a.h = 0; a.y = a.x0 = NaN }
    for (const a of s) { if (!a.w) a.w = a.b.offsetWidth; a.h = a.x.hlid ? Math.sign(a.x.hlid) : !a.h || Math.abs(a.X - mid) > slaki ? (a.X < mid ? -1 : 1) : a.h }
    ;[-1, 1].forEach((h, hi) => {
      const L = s.filter((a) => a.h === h).sort((a, b) => a.Y - b.Y), n = L.length, B = Math.min(bil, (Hh - (topp ?? 90) - ned) / Math.max(1, n)); if (!n) return
      const x = Math.min(W - 12, Math.max(12, h < 0 ? lo - u : ha + u)); dalk.current[hi] = Number.isNaN(dalk.current[hi]) ? x : dalk.current[hi] + (x - dalk.current[hi]) * k
      const y = L.map((a) => a.Y); for (let r = 0; r < 24; r++) for (let i = 1; i < n; i++) { const e = B - (y[i] - y[i - 1]); if (e > 0) { y[i - 1] -= e / 2; y[i] += e / 2 } }
      const fr = topp ? 0 : Math.max(0, (topp ?? (mjo && h < 0 ? 122 : 70)) - y[0]) - Math.max(0, y[n - 1] - (Hh - ned))
      // Þegar plássið er þekkt fer ekkert nafn út fyrir það, hvorki að ofan né neðan.
      if (topp) { for (let i = 0; i < n; i++) y[i] = Math.max(y[i], i ? y[i - 1] + B : topp); for (let i = n - 1; i >= 0; i--) y[i] = Math.min(y[i], i < n - 1 ? y[i + 1] - B : Hh - ned) }
      L.forEach((a, i) => {
        // x0 er vinstri brún merkisins, svo færslan milli hliða er samfelld.
        const Y = y[i] + fr, br = mjo ? a.w + 8 : 0, D = dalk.current[hi], X = !mjo ? D : h < 0 ? Math.max(br, D) : Math.min(W - br, D), vill = h < 0 ? X - a.w : X
        a.y = Number.isNaN(a.y) ? Y : a.y + (Y - a.y) * k
        a.x0 = Number.isNaN(a.x0) ? vill : Math.abs(vill - a.x0) < 1.5 ? vill : a.x0 + (vill - a.x0) * kX
        const hr = a.X < a.x0 + a.w / 2 ? 1 : -1, E = hr > 0 ? a.x0 : a.x0 + a.w
        a.b.style.transform = `translate(${a.x0}px,${a.y}px) translate(0,-50%)`; a.l.setAttribute('points', `${E},${a.y} ${E - hr * 16},${a.y} ${a.X},${a.Y}`); a.c.setAttribute('cx', String(a.X)); a.c.setAttribute('cy', String(a.Y))
      })
    })
    for (const a of d.m) { const o = a.v ? '' : 'hidden'; a.b.style.visibility = o; a.l.style.visibility = o; a.c.style.visibility = o }
  })
  return <group ref={g} />
}
