import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { vefjaefni } from '../svid/vefur'
import type { P3 } from '../sjukdomar/Senur'

/* Þekjan er reiknuð jafnóðum: hver fruma er marghyrningur milli granna sinna, skorinn slétt af fremst og til hliðanna. */
interface Lag { w: number; h: number; d?: number; horn?: number; kj?: number }
export interface Gerd { lag: Lag[]; bylgja?: number; falsk?: number; bikar?: number; bif?: number; tot?: number }
export const W = 2.6, D = 2.3
const MAX = 9, K = 20, HR = 14, tomt: Lag = { w: 0.9, h: 0 }
const hyrnt: Lag[] = [{ w: 0.46, h: 0.46 }, { w: 0.5, h: 0.4 }, { w: 0.56, h: 0.36 }, { w: 0.64, h: 0.28 }, { w: 0.78, h: 0.2 }, { w: 0.95, h: 0.12, horn: 0.5, kj: 0.6 }, { w: 1.1, h: 0.08, horn: 1, kj: 0 }, { w: 1.15, h: 0.08, horn: 1, kj: 0 }, { w: 1.2, h: 0.08, horn: 1, kj: 0, d: 0.03 }]
export const GERDIR: Record<string, Gerd> = {
  flogu1: { lag: [{ w: 1.15, h: 0.12, d: 0.16 }] },
  ten1: { lag: [{ w: 0.78, h: 0.78, d: 0.04 }] },
  stu1: { lag: [{ w: 0.5, h: 1.65, d: 0.04 }], bikar: 1, tot: 1 },
  stu1b: { lag: [{ w: 0.5, h: 1.65, d: 0.04 }], bikar: 0.7, bif: 1 },
  floguM: { lag: [{ w: 0.46, h: 0.46 }, { w: 0.5, h: 0.4 }, { w: 0.56, h: 0.36 }, { w: 0.64, h: 0.3 }, { w: 0.78, h: 0.22 }, { w: 0.95, h: 0.16 }, { w: 1.1, h: 0.12 }, { w: 1.2, h: 0.1, d: 0.06 }], bylgja: 0.34 },
  floguH: { lag: hyrnt, bylgja: 0.34 },
  tenM: { lag: [{ w: 0.58, h: 0.55 }, { w: 0.66, h: 0.66, d: 0.07 }] },
  stuM: { lag: [{ w: 0.5, h: 0.42 }, { w: 0.52, h: 0.42 }, { w: 0.5, h: 1.15, d: 0.05 }] },
  falskB: { lag: [{ w: 0.44, h: 2, d: 0.04 }], falsk: 1, bikar: 1, bif: 1 },
  falskO: { lag: [{ w: 0.44, h: 1.8, d: 0.04 }], falsk: 1 },
  breytiS: { lag: [{ w: 0.48, h: 0.46 }, { w: 0.52, h: 0.46 }, { w: 0.6, h: 0.5 }, { w: 0.86, h: 0.62, d: 0.3 }] },
  breytiT: { lag: [{ w: 0.78, h: 0.2 }, { w: 0.86, h: 0.18 }, { w: 1.0, h: 0.16 }, { w: 1.35, h: 0.2, d: 0.03 }] },
}
const flat = (g: Gerd) => { const o: number[] = [g.bylgja ?? 0, g.falsk ?? 0, g.bikar ?? 0, g.bif ?? 0, g.tot ?? 0]; for (let i = 0; i < MAX; i++) { const l = g.lag[i] ?? { ...tomt, w: g.lag[g.lag.length - 1].w }; o.push(l.w, l.h, l.d ?? 0, l.horn ?? 0, l.kj ?? 1) } return o }
export const blanda = (a: string, b: string, t: number): number[] => { const x = flat(GERDIR[a]), y = flat(GERDIR[b]); return x.map((v, i) => v + (y[i] - v) * t) }
const bylgjan = (x: number, z: number) => Math.sin(x * 3.1 + 0.6) * 0.62 + Math.sin(z * 3.7 + x * 1.1) * 0.38

function frumuefni() {
  const m = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.42, clearcoat: 0.55, clearcoatRoughness: 0.3, envMapIntensity: 0.4 })
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aL;varying vec2 vL;varying vec3 vO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position;vL=aL;')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec2 vL;varying vec3 vO;
      float vh(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      float vs(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(vh(i),vh(i+vec3(1,0,0)),f.x),mix(vh(i+vec3(0,1,0)),vh(i+vec3(1,1,0)),f.x),f.y),mix(mix(vh(i+vec3(0,0,1)),vh(i+vec3(1,0,1)),f.x),mix(vh(i+vec3(0,1,1)),vh(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\nfloat skurd=max(step(-.004,vO.z),step(${(W - 0.004).toFixed(3)},abs(vO.x)));float n=vs(vO*17.)*.6+vs(vO*41.)*.4;
        float brun=max(smoothstep(.72,.98,abs(vL.x)),smoothstep(.8,.99,abs(vL.y)));
        diffuseColor.rgb*=.82+.36*n;diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb*1.16+.05,diffuseColor.rgb*vec3(.62,.36,.5),brun),skurd);`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*(.05*skurd+.3*(1.-skurd)*pow(1.-abs(dot(normal,normalize(vViewPosition))),2.5));')
  }
  return m
}
const RINGIR = [[0, 1, 0], [0, 1, 1], [0.3, 0.55, 1], [0.75, 0.12, 1], [1, 0, 1]] // [hæð í rúnnun, innfelling, radíus]
const LIT = { fruma: new THREE.Color('#e58ea6'), djup: new THREE.Color('#d4749a'), grunn: new THREE.Color('#c878b0'), horn: new THREE.Color('#e2b98a'), slim: new THREE.Color('#8fd8c9') }

class Reikni {
  geo = new THREE.BufferGeometry()
  private P = new Float32Array(520 * K * HR * 3); private C = new Float32Array(520 * K * HR * 3); private L = new Float32Array(520 * K * HR * 2); private I = new Uint32Array(520 * K * HR * 6)
  haed = 0; toppar: { x: number; z: number; r: number; y: number; bikar: boolean; i: number }[] = []; kjarnar: number[] = []
  constructor() { const g = this.geo; g.setAttribute('position', new THREE.BufferAttribute(this.P, 3)); g.setAttribute('color', new THREE.BufferAttribute(this.C, 3)); g.setAttribute('aL', new THREE.BufferAttribute(this.L, 2)); g.setIndex(new THREE.BufferAttribute(this.I, 1)) }
  reikna(q: number[]) {
    const { P, C, L, I } = this, [byl, falsk, bikar] = q; let nv = 0, ni = 0, y0 = 0, H = 0, efst = 0
    for (let l = 0; l < MAX; l++) { H += q[5 + l * 5 + 1]; if (q[5 + l * 5 + 1] > 0.03) efst = l }
    this.haed = H; this.toppar = []; this.kjarnar = []
    const cos = Array.from({ length: K }, (_, k) => Math.cos((k / K) * 6.28318)), sin = Array.from({ length: K }, (_, k) => Math.sin((k / K) * 6.28318)), c = new THREE.Color(), c2 = new THREE.Color()
    for (let l = 0; l <= efst; l++) {
      const [w, h, dome, horn, kj] = q.slice(5 + l * 5, 10 + l * 5); if (h < 0.012) continue
      const nx = Math.ceil(W / w) + 1, nz = Math.ceil(D / (w * 0.87)) + 1
      const reitir = new Map<number, [number, number, number]>(), gerdir = new Map<number, { bas: boolean; bik: boolean; s6: number }>()
      const mid = (i: number, j: number) => { const l0 = (i + 500) * 1000 + j + 500; let m = reitir.get(l0); if (!m) { m = midja(i, j); reitir.set(l0, m) } return m }
      const midja = (i: number, j: number): [number, number, number] => { const id = (i + 40) * 97 + (j + 9) * 13 + l * 311; return [(i + (((j % 2) + 2) % 2) * 0.5 + (slembi(id, 1) - 0.5) * 0.36) * w + (l % 3) * 0.13, -(j + 0.12 + (slembi(id, 2) - 0.5) * 0.36) * w * 0.87, id] }
      const gerd = (id: number) => { let g = gerdir.get(id); if (!g) { const s = slembi(id, 5); g = { bas: falsk > 0 && s < 0.36, bik: bikar > 0 && s > 1 - 0.17 * bikar, s6: slembi(id, 6) }; gerdir.set(id, g) } return g }
      // Grannaþungi: grunnfrumur í falskri þekju mjókka upp og hverfa, bikarfrumur bólgna efst.
      const thungi = (g: { bas: boolean; bik: boolean; s6: number }, u: number) => (g.bas ? falsk * w * w * (0.32 - 1.55 * mjuk(0.05, 0.3 + g.s6 * 0.2, u)) : 0) + (g.bik ? w * w * 0.34 * (mjuk(0.45, 0.8, u) - 0.55 * (1 - mjuk(0.1, 0.5, u))) : 0)
      for (let j = -1; j <= nz; j++) for (let i = -nx; i <= nx; i++) {
        const [cx, cz, id] = mid(i, j); if (Math.abs(cx) > W + w * 0.7 || cz > w * 0.7 || cz < -D - w * 0.7) continue
        const ox = Math.max(-W + 0.03, Math.min(W - 0.03, cx)), oz = Math.max(-D + 0.03, Math.min(-0.03, cz))
        const fremst = cz > -w * 1.9 || Math.abs(cx) > W - w * 1.6; if (l < efst && !fremst) continue
        const g = gerd(id), gr: { a: number; b: number; d2: number; d: number; g: ReturnType<typeof gerd> }[] = []
        for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) { if (!a && !b) continue; const [mx, mz, mid2] = mid(i + a, j + b), dx = mx - cx, dz = mz - cz, d2 = dx * dx + dz * dz; if (d2 < w * w * 4.5) { const d = Math.sqrt(d2); gr.push({ a: dx / d, b: dz / d, d2, d, g: gerd(mid2) }) } }
        const hc = g.bas ? h * (1 + falsk * (0.28 + slembi(id, 6) * 0.2 - 1)) : h * (l === efst ? 1 : 1), rc = Math.min(0.07, hc * 0.45), bil = Math.min(0.014, w * 0.03), gN = gr.length, cc = new Float32Array(gN), start = nv
        // Hringir: botn, rúnnun, sex í miðju, rúnnun og hvolfþak
        let ok = true; const rmax = new Float32Array(K), birta = 0.9 + slembi(id, 8) * 0.2
        // Stefna hvers geisla að hverjum granna er sú sama í öllum hringjum
        const att = new Float64Array(K * gN); for (let k = 0; k < K; k++) for (let n = 0; n < gN; n++) att[k * gN + n] = gr[n].a * cos[k] + gr[n].b * sin[k]
        for (let R = 0; R < HR; R++) {
          let y: number, inn: number, rs: number
          if (R < 5) { y = RINGIR[R][0] * rc; inn = RINGIR[R][1] * rc; rs = RINGIR[R][2] } else if (R < 9) { y = rc + ((hc - 2 * rc) * (R - 4)) / 5; inn = 0; rs = 1 } else { const S = RINGIR[HR - 1 - R]; y = hc - S[0] * rc; inn = S[1] * rc; rs = S[2] }
          const u = y / h, ti = thungi(g, u)
          for (let n = 0; n < gN; n++) { const e = gr[n]; cc[n] = (e.d2 + ti - thungi(e.g, u)) / (2 * e.d) - (e.a * (ox - cx) + e.b * (oz - cz)) - bil - inn; if (cc[n] < 0.004) { if (R === 4) ok = false; cc[n] = 0.004 } }
          for (let k = 0; k < K; k++) {
            let s = 0; const ca = cos[k], sa = sin[k]
            for (let n = 0; n < gN; n++) { const v = att[k * gN + n]; if (v > 0) { const z = v / cc[n], z2 = z * z, z4 = z2 * z2; s += z4 * z4 * z2 } }
            let r = s > 0 ? Math.pow(s, -0.1) : w
            if (sa > 0) r = Math.min(r, -oz / sa); else if (sa < 0) r = Math.min(r, (-D - oz) / sa)
            if (ca > 0) r = Math.min(r, (W - ox) / ca); else if (ca < 0) r = Math.min(r, (-W - ox) / ca)
            if (R === 6) rmax[k] = r
            r *= rs; const x = ox + r * ca, z = oz + r * sa, b = nv * 3
            const hv = R >= 9 ? dome * (l === efst ? 1 : 0.2) * (1 - Math.min(1, ((x - cx) ** 2 + (z - cz) ** 2) / (w * w * 0.3))) : 0
            const yy = y0 + y + hv
            P[b] = x; P[b + 1] = byl ? yy + byl * bylgjan(x, z) * Math.max(0, 1 - yy / H) : yy; P[b + 2] = z
            const upp = yy / H; c.copy(l === 0 ? LIT.grunn : LIT.djup).lerp(LIT.fruma, l === 0 ? (efst === 0 ? 0.75 : 0.15) : 0.3 + 0.7 * upp); if (g.bas) c.lerp(LIT.grunn, 0.8 * falsk); if (horn > 0) c.lerp(LIT.horn, horn); if (g.bik) c.lerp(LIT.slim, mjuk(0.4, 0.55, u) * 0.95)
            c2.copy(c).multiplyScalar(birta); C[b] = c2.r; C[b + 1] = c2.g; C[b + 2] = c2.b
            L[nv * 2] = rs === 0 ? 0 : Math.abs(cx) > W - w * 0.6 && cz < -w * 0.6 ? sa : ca; L[nv * 2 + 1] = (y / hc) * 2 - 1; nv++
          }
        }
        if (!ok) { nv = start; continue }
        for (let R = 0; R < HR - 1; R++) for (let k = 0; k < K; k++) { const k1 = (k + 1) % K, a = start + R * K + k, b = start + R * K + k1, d = a + K, e = b + K; I[ni++] = a; I[ni++] = d; I[ni++] = b; I[ni++] = b; I[ni++] = d; I[ni++] = e }
        if (l === efst && !g.bas) this.toppar.push({ x: ox, z: oz, r: Math.min(...rmax.filter((v) => v > 0.05), w * 0.5), y: y0 + hc, bikar: g.bik, i: id })
        // Kjarni sést þar sem skorið er í gegnum frumuna
        const inF = Math.abs(cz) < w * 0.46, inH = Math.abs(cx - W) < w * 0.46 || Math.abs(cx + W) < w * 0.46
        if (kj > 0.05 && (inF || inH) && hc > 0.03) {
          const st = hc > w * 1.3, rx = Math.min(w * 0.27, st ? 0.15 : 1), ry = st ? Math.min(0.24, hc * 0.2) : Math.min(hc * 0.36, w * 0.27), yk = g.bas ? hc * 0.45 : falsk > 0.4 ? hc * (0.36 + slembi(id, 9) * 0.3) : g.bik ? hc * 0.17 : st ? hc * 0.3 : hc * 0.5 + (hc < 0.2 ? dome * 0.4 : 0)
          const px = inF ? Math.max(-W + rx * 0.96, Math.min(W - rx * 0.96, cx)) : Math.sign(cx) * W, pz = inF ? 0 : oz, yv = y0 + yk
          this.kjarnar.push(px, yv + byl * bylgjan(px, pz) * Math.max(0, 1 - yv / H), pz, (inF ? rx : 0.05) * kj * (g.bik ? 0.8 : 1), Math.max(ry, hc < 0.2 ? 0.055 : 0) * kj, (inF ? 0.05 : rx) * kj)
        }
      }
      y0 += h
    }
    const g = this.geo; g.setDrawRange(0, ni); for (const a of ['position', 'color', 'aL']) g.attributes[a].needsUpdate = true; g.index!.needsUpdate = true
    // vigrar aðeins fyrir það sem er teiknað
    let N = g.attributes.normal as THREE.BufferAttribute; if (!N) { N = new THREE.BufferAttribute(new Float32Array(P.length), 3); g.setAttribute('normal', N) }
    const V = N.array as Float32Array; V.fill(0, 0, nv * 3)
    for (let t = 0; t < ni; t += 3) { const a = I[t] * 3, b = I[t + 1] * 3, d = I[t + 2] * 3, ax = P[b] - P[a], ay = P[b + 1] - P[a + 1], az = P[b + 2] - P[a + 2], bx = P[d] - P[a], by = P[d + 1] - P[a + 1], bz = P[d + 2] - P[a + 2], x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx; for (const o of [a, b, d]) { V[o] += x; V[o + 1] += y; V[o + 2] += z } }
    for (let k = 0; k < nv; k++) { const o = k * 3, m = Math.hypot(V[o], V[o + 1], V[o + 2]) || 1; V[o] /= m; V[o + 1] /= m; V[o + 2] /= m }
    N.needsUpdate = true
  }
}

/** Kassi með bylgjóttu yfirborði: bandvefurinn undir og grunnhimnan ofan á honum. */
function kassi() {
  const n = 70, g = new THREE.BufferGeometry(), P: number[] = [], I: number[] = []
  const fl = (f: (a: number, b: number) => [number, number, number], u = n, v = 1) => { const s = P.length / 3; for (let b = 0; b <= v; b++) for (let a = 0; a <= u; a++) P.push(...f(a / u, b / v)); for (let b = 0; b < v; b++) for (let a = 0; a < u; a++) { const i = s + b * (u + 1) + a; I.push(i, i + 1, i + u + 1, i + 1, i + u + 2, i + u + 1) } }
  fl((a, b) => [-W + a * 2 * W, 1, -b * D], n, 40); fl((a, b) => [-W + a * 2 * W, b, 0], n, 8); fl((a, b) => [W, b, -a * D], 40, 8); fl((a, b) => [-W, b, -D + a * D], 40, 8); fl((a, b) => [W - a * 2 * W, b, -D], n, 8); fl((a, b) => [-W + a * 2 * W, 0, -D + b * D], n, 1)
  g.setIndex(I); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); return { g, g0: Float32Array.from(P) }
}
const setja = (k: ReturnType<typeof kassi>, byl: number, nedan: number | null, ofan: number) => { const p = k.g.attributes.position as THREE.BufferAttribute, a = p.array as Float32Array; for (let i = 0; i < a.length; i += 3) { const t = byl * bylgjan(k.g0[i], k.g0[i + 2]) + ofan, b = nedan ?? t - 0.055; a[i + 1] = b + (t - b) * k.g0[i + 1] } p.needsUpdate = true; k.g.computeVertexNormals() }
const HARVERT = `attribute vec4 aB;uniform float t,afl,lengd;varying float vh;varying vec3 vN;void main(){float k=position.y;float f=t*5.2-aB.x*2.6+aB.z*.7;float s=sin(f);float sl=s>0.?s*1.05:s*.65;vec3 p=position*vec3(1.,lengd,1.);p.x+=(sl*.55*k*k)*lengd*afl;p.y-=abs(sl)*k*k*.16*lengd*afl;vh=k;vec4 q=instanceMatrix*vec4(p,1.);vN=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*q;}`
const HARFRAG = `uniform vec3 c;varying float vh;varying vec3 vN;void main(){float l=.55+.45*max(0.,dot(normalize(vN),normalize(vec3(.4,.7,.6))));gl_FragColor=vec4(c*l*(.55+vh*.75),1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}`
const harefni = (c: string, lengd: number, afl: number) => new THREE.ShaderMaterial({ uniforms: { t: { value: 0 }, afl: { value: afl }, lengd: { value: lengd }, c: { value: new THREE.Color(c) } }, vertexShader: HARVERT, fragmentShader: HARFRAG })
const NH = 2600

export function Thekja({ mark, naering, nofn, merki = [] }: { mark: number[]; naering?: boolean; nofn?: boolean; merki?: { p: P3; t: string; h?: number }[] }) {
  const R = useMemo(() => { const r = new Reikni(); r.reikna(mark); return r }, []), nu = useRef([...mark]), sidast = useRef(''), harN = useRef(0)
  const ef = useMemo(() => ({ fr: frumuefni(), kj: vefjaefni({ a: '#6b3fa0', b: '#3d1f70', tid: 16, hryf: 0.01, brun: 0.4 }), band: vefjaefni({ a: '#c4807f', b: '#8f4a5c', tid: 3, hryf: 0.02, gljai: 0.35 }), him: new THREE.MeshPhysicalMaterial({ color: '#7fe0ef', emissive: '#2fa8c0', emissiveIntensity: 0.55, roughness: 0.4 }), thr: vefjaefni({ a: '#dcaea2', b: '#b67f7c', tid: 6, hryf: 0.01 }), aed: new THREE.MeshPhysicalMaterial({ color: '#d8455a', transparent: true, opacity: 0.34, roughness: 0.2, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }), rbk: vefjaefni({ a: '#d3202f', b: '#8d0f1d', tid: 6, brun: 0.5 }), bif: harefni('#ffd9c9', 0.42, 1), tot: harefni('#ffc2cf', 0.09, 0), agn: new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd27a').multiplyScalar(1.6) }) }), [])
  const band = useMemo(kassi, []), him = useMemo(kassi, []), kjg = useMemo(() => new THREE.SphereGeometry(1, 20, 14), []), harg = useMemo(() => { const g = new THREE.CylinderGeometry(0.006, 0.013, 1, 5, 7); g.translate(0, 0.5, 0); g.setAttribute('aB', new THREE.InstancedBufferAttribute(new Float32Array(NH * 4), 4)); return g }, []), totg = useMemo(() => { const g = new THREE.CylinderGeometry(0.009, 0.011, 1, 5, 1); g.translate(0, 0.5, 0); g.setAttribute('aB', new THREE.InstancedBufferAttribute(new Float32Array(NH * 4), 4)); return g }, [])
  const kj = useRef<THREE.InstancedMesh>(null), har = useRef<THREE.InstancedMesh>(null), tot = useRef<THREE.InstancedMesh>(null), rbk = useRef<THREE.InstancedMesh>(null), agn = useRef<THREE.InstancedMesh>(null), ryk = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), [])
  const thr = useMemo(() => Array.from({ length: 15 }, (_, i) => { const y = -0.62 - slembi(i, 1) * 1.15, a = slembi(i, 2) * 0.09 + 0.03, f = 1.4 + slembi(i, 3) * 2, s = slembi(i, 4) * 6; return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 22 }, (_, k) => { const x = -W + 0.02 + (k / 21) * (2 * W - 0.04); return new THREE.Vector3(x, y + Math.sin(x * f + s) * a + (slembi(i, 7) - 0.5) * 0.12 * x, 0.012) })), 80, 0.018 + slembi(i, 5) * 0.03, 7) }), [])
  const aedY = -0.62, aedg = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 16 }, (_, k) => { const x = -W + (k / 15) * 2 * W; return new THREE.Vector3(x, aedY + Math.sin(x * 1.3) * 0.07, 0.03) })), 90, 0.2, 18), []), rbkg = useMemo(() => { const p: THREE.Vector2[] = []; for (let i = 0; i <= 16; i++) { const a = -Math.PI / 2 + (i / 16) * Math.PI; const r = Math.cos(a); p.push(new THREE.Vector2(r * 0.125, Math.sin(a) * 0.036 * (0.45 + 0.75 * Math.sin(Math.min(1, r) * Math.PI)))) } return new THREE.LatheGeometry(p, 20) }, [])
  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime, n = nu.current; let br = 0
    const k = 1 - Math.exp(-Math.min(dt, 0.05) * 5.5); for (let i = 0; i < n.length; i++) { const d = mark[i] - n[i]; if (Math.abs(d) > 0.0015) { n[i] += d * k; br = 1 } else n[i] = mark[i] }
    const lyk = n.map((v) => v.toFixed(3)).join()
    if (lyk !== sidast.current) {
      sidast.current = lyk; R.reikna(n); setja(band, n[0], -1.95, -0.05); setja(him, n[0], null, 0.0)
      const m = kj.current!; m.count = R.kjarnar.length / 6; for (let i = 0; i < m.count; i++) { const [x, y, z, a, b, c] = R.kjarnar.slice(i * 6, i * 6 + 6); o.position.set(x, y, z); o.scale.set(a, b, c); o.rotation.set(0, 0, 0); o.updateMatrix(); m.setMatrixAt(i, o.matrix) } m.instanceMatrix.needsUpdate = true
      let h = 0, s = 0; const hb = harg.attributes.aB as THREE.InstancedBufferAttribute, setjaHar = (M: THREE.InstancedMesh, fj: number, i0: number, uti: number) => { let i = i0; for (const c of R.toppar) { if (c.bikar) continue; for (let q = 0; q < fj && i < NH; q++) { const a = q * 2.399 + c.i, r = c.r * uti * Math.sqrt((q + 0.5) / fj), x = c.x + Math.cos(a) * r, z = c.z + Math.sin(a) * r; if (x > W || x < -W || z > 0 || z < -D) continue; o.position.set(x, c.y - 0.01, z); o.rotation.set(0, 0, 0); o.scale.set(1, 1, 1); o.updateMatrix(); M.setMatrixAt(i, o.matrix); if (M === har.current) hb.setXYZW(i, x, 0, z, 0); i++ } } M.count = i; M.instanceMatrix.needsUpdate = true; return i }
      if (n[3] > 0.02) { h = setjaHar(har.current!, 26, 0, 0.86); hb.needsUpdate = true } else har.current!.count = 0
      if (n[4] > 0.02) s = setjaHar(tot.current!, 24, 0, 0.92); else tot.current!.count = 0
      harN.current = h + s; ef.bif.uniforms.lengd.value = 0.42 * n[3]; ef.tot.uniforms.lengd.value = 0.1 * n[4]
    }
    void br; ef.bif.uniforms.t.value = t
    for (let i = 0; i < 11; i++) { const u = (i / 11 + t * 0.045) % 1, x = -W + 0.1 + u * (2 * W - 0.2); o.position.set(x, aedY + Math.sin(x * 1.3) * 0.07, 0.03); o.rotation.set(1.1 + slembi(i, 1) * 0.9, i, 1.3 + Math.sin(t + i) * 0.3); o.scale.setScalar(Math.min(1, u * 12, (1 - u) * 12)); o.updateMatrix(); rbk.current!.setMatrixAt(i, o.matrix) } rbk.current!.instanceMatrix.needsUpdate = true
    for (let i = 0; i < 46; i++) { const u = (slembi(i, 2) + t * (0.12 + slembi(i, 3) * 0.08)) % 1, x = -W + 0.25 + slembi(i, 1) * (2 * W - 0.5), y = aedY + 0.15 + u * (R.haed * 0.75 + 0.6); o.position.set(x + Math.sin(t * 0.9 + i) * 0.06, y, 0.06); o.rotation.set(0, 0, 0); o.scale.setScalar(naering ? 0.026 * Math.min(1, u * 6, (1 - u) * 4) : 0); o.updateMatrix(); agn.current!.setMatrixAt(i, o.matrix) } agn.current!.instanceMatrix.needsUpdate = true
    for (let i = 0; i < 7; i++) { const u = (i / 7 + t * 0.05) % 1, x = -W + 0.15 + u * (2 * W - 0.3); o.position.set(x, R.haed + 0.52 + Math.abs(Math.sin(t * 5.2 - x * 2.6)) * 0.05, -0.25 - slembi(i, 4) * (D - 0.5)); o.rotation.set(i, t * 0.4 + i, 0); o.scale.setScalar(0.075 * (0.6 + slembi(i, 5) * 0.7) * n[3] * Math.min(1, u * 9, (1 - u) * 9)); o.updateMatrix(); ryk.current!.setMatrixAt(i, o.matrix) } ryk.current!.instanceMatrix.needsUpdate = true
  })
  const H = mark.reduce((a, v, i) => a + (i >= 5 && (i - 5) % 5 === 1 ? v : 0), 0)
  return <group>
    <mesh geometry={R.geo} material={ef.fr} frustumCulled={false} />
    <instancedMesh ref={kj} args={[kjg, ef.kj, 420]} frustumCulled={false} />
    <instancedMesh ref={har} args={[harg, ef.bif, NH]} frustumCulled={false} /><instancedMesh ref={tot} args={[totg, ef.tot, NH]} frustumCulled={false} />
    <mesh geometry={band.g} material={ef.band} frustumCulled={false} /><mesh geometry={him.g} material={ef.him} frustumCulled={false} scale={[1.002, 1, 1]} position-z={0.004} />
    {thr.map((g, i) => <mesh key={i} geometry={g} material={ef.thr} />)}
    <instancedMesh ref={rbk} args={[rbkg, ef.rbk, 11]} frustumCulled={false} /><mesh geometry={aedg} material={ef.aed} renderOrder={3} />
    {[[-1.7, -1.15, 0.1], [0.2, -1.5, -0.15], [1.8, -1.2, 0.2], [-0.7, -1.65, 0.1]].map(([x, y, r], i) => <mesh key={i} geometry={kjg} material={ef.kj} position={[x, y, 0.02]} rotation-z={r} scale={[0.2, 0.045, 0.035]} />)}
    <instancedMesh ref={agn} args={[kjg, ef.agn, 46]} frustumCulled={false} /><instancedMesh ref={ryk} args={[kjg, ef.kj, 7]} frustumCulled={false} />
    {nofn && <><Merki position={[W + 0.02, Math.max(0.42, H * 0.55), 0.05]} hlid={46} flokkur="lina" texti="Þekjuvefur" /><Merki position={[W + 0.02, mark[0] * bylgjan(W, 0) - 0.02, 0.05]} hlid={46} flokkur="lina" texti="Grunnhimna" /><Merki position={[W + 0.02, -1.3, 0.05]} hlid={46} flokkur="lina" texti="Bandvefur" /><Merki position={[W - 0.1, aedY + 0.02, 0.2]} hlid={54} flokkur="lina" texti="Háræð" /></>}
    {merki.map((m) => <Merki key={m.t} position={m.p} hlid={m.h ?? 50} flokkur="lina" texti={m.t} />)}
  </group>
}
