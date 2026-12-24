/** Bifhárin í berkjunum. Nikótín og kannabis deila þessari senu, taflan BIF segir hvað breytist. */
import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useVef } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { useVaegi } from './Senur'

type P3 = [number, number, number]
const lerp = THREE.MathUtils.lerp

/** Mjúkur reykur eða gufa: hringlaga skífur með mjúkum brúnum sem reka yfir myndina. */
export function Reykur({ magn, litur, y = [2.75, 4.1], n = 90 }: { magn: { current: number }; litur: string; y?: [number, number]; n?: number }) {
  const m = useRef<THREE.PointsMaterial>(null), t = useRef(0)
  const { g, map } = useMemo(() => {
    const c = document.createElement('canvas'); c.width = c.height = 64
    const x = c.getContext('2d')!, q = x.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.5, 'rgba(255,255,255,.35)'); q.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = q; x.fillRect(0, 0, 64, 64)
    return { g: new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)), map: new THREE.CanvasTexture(c) }
  }, [n])
  useEffect(() => () => { g.dispose(); map.dispose() }, [g, map])
  useFrame((_, dt) => {
    t.current += Math.min(dt, 0.05); const p = g.attributes.position
    for (let i = 0; i < n; i++) { const u = (slembi(i, 22) + t.current * (0.05 + 0.03 * slembi(i, 26))) % 1; p.setXYZ(i, lerp(6.5, -6.5, u), lerp(y[0], y[1], slembi(i, 23)) + 0.3 * Math.sin(u * 11 + i), 0.9 - slembi(i, 24) * 2) }
    p.needsUpdate = true; if (m.current) m.current.opacity = 0.17 * magn.current
  })
  return <points geometry={g} frustumCulled={false} raycast={() => null} renderOrder={5}><pointsMaterial ref={m} map={map} color={litur} size={3.6} transparent opacity={0} depthWrite={false} /></points>
}

interface Bif { slattur: P3; har: P3; slim: P3; ryk: P3; efni: [string, string, string]; litur: string }
const BIF: Record<string, Bif> = {
  sig: { slattur: [1, 0.12, 0.1], har: [1, 1, 0.3], slim: [0.3, 0.55, 1], ryk: [0.4, 1, 1], efni: ['Slímið berst upp í kok', 'Bifhárin lamast', 'Bifhárin eyðast og slímið situr eftir'], litur: '#6b5a4c' },
  veip: { slattur: [1, 0.5, 0.6], har: [1, 1, 0.92], slim: [0.3, 0.45, 0.55], ryk: [0.4, 0.7, 0.7], efni: ['Slímið berst upp í kok', 'Slímið þykknar', 'Slímið berst hægar'], litur: '#b8d8e8' },
  kan: { slattur: [1, 0.7, 0.3], har: [1, 1, 0.5], slim: [0.3, 0.45, 0.9], ryk: [0.4, 0.9, 0.9], efni: ['Slímið berst upp í kok', 'Reykurinn ertir', 'Bifhár hverfa og slímið situr eftir'], litur: '#6b5a4c' },
}
const FRU = 9, FB = 0.92, bikar = (k: number) => k === 2 || k === 6, FX = (k: number) => (k - (FRU - 1) / 2) * FB
const HAR = Array.from({ length: FRU * 4 * 7 }, (_, i) => { const k = Math.floor(i / 28), a = i % 7, r = Math.floor((i % 28) / 7); return { k, x: FX(k) + (a - 3) * 0.115, z: 0.85 - r * 0.42 } }).filter((h) => !bikar(h.k)), LID = 5
function frumur(b: boolean) {
  const p = b ? [[0, -1.05], [0.18, -1.02], [0.2, -0.55], [0.3, -0.1], [0.43, 0.35], [0.44, 0.7], [0.3, 0.93], [0, 0.98]] : [[0, -1.05], [0.36, -1.02], [0.42, -0.9], [0.44, 0], [0.44, 0.78], [0.36, 0.92], [0, 0.95]]
  return new THREE.LatheGeometry(new THREE.SplineCurve(p.map(([x, y]) => new THREE.Vector2(x, y))).getPoints(40).map((q) => new THREE.Vector2(Math.max(0, q.x), q.y)), 32)
}
export function Bifhar({ st, teg }: { st: number; teg: string }) {
  const B = BIF[teg], v = useVaegi(st), T = useRef(0), fl = useRef(0), slim = useRef<THREE.Mesh>(null)
  const vf = useVef({ a: '#e6a08e', b: '#a85a56', tid: 2.2, hryf: 0.03 }), vb = useVef({ a: '#e8c98e', b: '#a88046', tid: 2.2, hryf: 0.03 }), g = useMemo(() => [frumur(false), frumur(true)], [])
  const m = (p: P3) => p[0] * v.a.current + p[1] * v.b.current + p[2] * v.c.current
  const sg = useMemo(() => new THREE.BoxGeometry(FRU * FB + 0.5, 1, 1.9, 90, 5, 18), []), sp = useMemo(() => (sg.attributes.position.array as Float32Array).slice(), [sg])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), s = m(B.slattur), h = m(B.slim); T.current += dt * (1.2 + 5.5 * s); fl.current += dt * 0.11 * s
    const p = sg.attributes.position
    for (let i = 0; i < p.count; i++) { const x = sp[i * 3], y = sp[i * 3 + 1], u = y + 0.5; p.setY(i, u * h + (y > 0 ? 1 : 0.4) * 0.07 * (1 + h) * Math.sin(x * 2.1 - fl.current * 40) + 0.05 * Math.sin(x * 4.3 + sp[i * 3 + 2] * 3)) }
    p.needsUpdate = true; sg.computeVertexNormals(); if (slim.current) slim.current.position.y = 1.72 - 0.14 * v.c.current * (teg === 'sig' ? 1 : 0)
  })
  /** Staða punkts á hári: snöggt slag fram, hægt til baka, í bylgju. */
  const sveigja = (x: number, z: number) => { const f = (T.current * 0.32 - x * 0.24 + z * 0.1) % 1, q = f < 0 ? f + 1 : f; return (q < 0.3 ? lerp(-0.55, 0.75, mjuk(0, 0.3, q)) : lerp(0.75, -0.55, mjuk(0.3, 1, q))) * (0.18 + 0.82 * m(B.slattur)) + 0.35 * (1 - m(B.slattur)) }
  const ferskt = (i: number) => (slembi(i, 9) < m(B.ryk) ? 1 : 0)
  return (
    <group position={[0.75, -0.35, 0]} rotation={[0.12, -0.12, 0]} scale={0.98}>
      {Array.from({ length: FRU }, (_, k) => [0, 1].map((r) => <mesh key={`${k}${r}`} geometry={g[bikar(k) ? 1 : 0]} material={bikar(k) ? vb : vf} position={[FX(k), 0, 0.42 - r * 0.84]} raycast={() => null} />))}
      <Agnir n={FRU * 2} litur="#6a2f52" ljos={0.12} f={(i, _t, o) => { const k = Math.floor(i / 2); o.position.set(FX(k), bikar(k) ? -0.62 : -0.35, (i % 2 ? -0.42 : 0.42) + 0.37); o.scale.set(0.8, 1.15, 0.6) }}><sphereGeometry args={[0.19, 20, 14]} /></Agnir>
      {/* Hárin. Hvert er keðja af liðum sem svigna. */}
      <Agnir n={HAR.length * LID} litur="#ffe0c8" ljos={0.12} f={(i, _t, o) => {
        const h = HAR[Math.floor(i / LID)], j = i % LID, hh = m(B.har); if (slembi(Math.floor(i / LID), 40) > hh + 0.02) return false
        const lengd = 0.155 * (0.55 + 0.45 * hh), a = sveigja(h.x, h.z); let x = h.x, y = 0.92, r = 0
        for (let q = 0; q <= j; q++) { r = a * (q + 0.5) * 0.3; if (q < j) { x += Math.sin(r) * lengd; y += Math.cos(r) * lengd } }
        o.position.set(x + (Math.sin(r) * lengd) / 2, y + (Math.cos(r) * lengd) / 2, h.z); o.rotation.set(0, 0, -r); o.scale.set(1 - j * 0.1, lengd / 0.155, 1 - j * 0.1)
      }}><capsuleGeometry args={[0.027, 0.13, 4, 8]} /></Agnir>
      <mesh ref={slim} geometry={sg} position={[0, 1.72, 0]} renderOrder={4} raycast={() => null}><meshPhysicalMaterial color={teg === 'sig' && st === 2 ? '#c9b36a' : '#cfe6b0'} transparent opacity={0.4} depthWrite={false} roughness={0.42} clearcoat={0.25} envMapIntensity={0.3} side={THREE.DoubleSide} /></mesh>
      {/* Ryk og agnir fastar í slíminu berast með því. */}
      <Agnir n={60} litur={B.litur} ljos={0.12} f={(i, t, o) => {
        if (!ferskt(i)) return false
        const L = FRU * FB, x = ((slembi(i, 1) + fl.current * (0.9 + 0.2 * slembi(i, 5))) % 1) * L - L / 2, h = m(B.slim); o.position.set(x, 1.78 + slembi(i, 2) * h * 0.9 + 0.03 * Math.sin(t + i), 0.85 - slembi(i, 3) * 1.6); o.rotation.set(i, i * 2, i); o.scale.setScalar((0.6 + 0.9 * slembi(i, 4)) * Math.min(1, (L / 2 - Math.abs(x)) * 5))
      }}><icosahedronGeometry args={[0.075, 0]} /></Agnir>
      {/* Reykur eða gufa streymir yfir. */}
      <Reykur magn={v.b} litur={teg === 'veip' ? '#d5ecfa' : '#a89c92'} />
      <Merki position={[0.5, 3.35, 0.8]} texti={B.efni[st]} flokkur={st ? 'fremst' : ''} />
      <Merki position={[FX(8) + 0.2, 1.25, 0.9]} hlid={-90} texti="Bifhár" flokkur="lina" /><Merki position={[FX(6), 0.1, 0.85]} hlid={110} texti="Slímfruma" flokkur="lina daufur" />
    </group>
  )
}
