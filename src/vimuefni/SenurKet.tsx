/** Senur ketamíns: boðin sem ná ekki til heilabarkarins og blaðran sem skemmist. Heilinn er úr BodyParts3D, annað er eigin smíð. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useGler } from '../hormon/Ahrif'
import { useNet } from '../sjukdomar/Senur'
import { useVef } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { skifa, useMjor, useVaegi, type Senulisti } from './Senur'
import { BORKUR, HS, MS } from './SenurAf'

type P3 = [number, number, number]
const lerp = THREE.MathUtils.lerp, KET = '#a9b8ff', BOD = '#ffe07a'

/* ---------- Sambandið: skynboð frá líkamanum ná ekki til barkarins ---------- */
const STUKUR: P3[] = [HS(0.1, 7.04, -0.1), HS(-0.1, 7.04, -0.1)], INN: P3 = HS(0, 6.3, -0.2)
const ENDAR = Array.from({ length: 60 }, (_, i): P3 => { const a = Math.acos(1 - 2 * (0.06 + 0.5 * slembi(i, 31))), b = slembi(i, 32) * 6.283; return HS(0.5 * Math.sin(a) * Math.cos(b), 7.02 + 0.44 * Math.cos(a), -0.1 + 0.66 * Math.sin(a) * Math.sin(b)) })
function Samband({ st }: { st: number }) {
  const mjor = useMjor(), v = useVaegi(st), net = useNet('heili'), gler = useGler('#b9a4e8', 0.45), stuka = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ff944d', emissive: '#ff944d', roughness: 0.45, clearcoat: 0.4 }), [])
  useFrame(({ clock }) => { stuka.emissiveIntensity = 0.12 + v.a.current * (0.3 + 0.25 * Math.sin(clock.elapsedTime * 3)) })
  return (
    <group position={mjor ? [0, 0.85, 0] : [0.7, 0.35, 0]} scale={mjor ? 0.5 : 0.95} rotation={[0.08, -0.95, 0]}>
      <group scale={MS} position={[0, -7 * MS, 0.08 * MS]}>
        {BORKUR.map((n) => net[n] && <mesh key={n} geometry={net[n]} material={gler} renderOrder={6} raycast={() => null} />)}
        {net.stuka && <mesh geometry={net.stuka} material={stuka} raycast={() => null} />}
      </group>
      {/* Skynboð upp í stúku og þaðan út í börk. Í vímu stöðvast flest við stúkuna. */}
      <Agnir n={110} litur={BOD} ljos={1} r={0.075} f={(i, t, o) => {
        const u = (slembi(i, 33) + t * 0.13) % 1, s = STUKUR[i % 2], m = ENDAR[i % 60], b = v.b.current, q = mjuk(0, 0.45, u), r = mjuk(0.5, 1, u), stopp = slembi(i, 34) < 0.88 * b
        o.position.set(lerp(lerp(INN[0], s[0], q) + 0.1 * Math.sin(i * 7 + t), m[0], r), lerp(lerp(INN[1], s[1], q), m[1], r), lerp(lerp(INN[2], s[2], q), m[2], r))
        o.scale.setScalar(Math.min(1, u * 10, (1 - u) * 8) * (stopp ? 1 - mjuk(0.42, 0.56, u) : 1))
      }} />
      <Agnir n={60} litur={BOD} ljos={0.85} r={0.07} f={(i, t, o) => { const k = v.a.current + 0.25 * v.b.current * (i % 4 ? 0 : 1); if (k < 0.04) return false; o.position.set(...ENDAR[i]); o.scale.setScalar(k * (0.8 + 0.3 * Math.sin(t * 2.4 + i))) }} />
      <Agnir n={70} litur={KET} ljos={0.6} f={(i, t, o) => { if (slembi(i, 35) > v.b.current) return false; const e = i % 3 ? ENDAR[i % 60] : STUKUR[i % 2], a = slembi(i, 36) * 6.283 + t * 0.3, r = i % 3 ? 0.2 : 0.45; o.position.set(e[0] + Math.cos(a) * r, e[1] + 0.25 * Math.sin(a * 1.4 + i), e[2] + Math.sin(a) * r); o.rotation.set(t * 0.4 + i, i, 0) }}><octahedronGeometry args={[0.085, 0]} /></Agnir>
      <Merki position={STUKUR[0]} hlid={mjor ? 40 : 150} texti={st ? 'Boðin stoppa við stúku' : 'Stúka'} flokkur={st ? 'lina fremst' : 'lina'} />
      <Merki position={HS(0.1, 7.45, 0.2)} hlid={mjor ? 0 : -40} texti={st ? 'Börkurinn fær lítið að vita' : 'Börkurinn vinnur úr boðunum'} flokkur={st ? 'lina fremst' : 'lina'} />
      <Merki position={HS(0, 6.42, -0.2)} hlid={mjor ? 10 : 60} texti="Skynboð frá líkamanum" flokkur="lina daufur" />
    </group>
  )
}

/* ---------- Blaðran: skorin í tvennt ---------- */
const NA = 72, NB = 28, PI = Math.PI
/** Innra form blöðrunnar. a er hornið frá toppi, s stærðin og f hve full hún er. Tóm blaðra leggst í fellingar. */
const innra = (a: number, s: number, f: number) => s * (1 + 0.06 * Math.cos(a) + 0.05 * Math.cos(3 * a)) + 0.3 * Math.exp(-(((PI - a) / 0.2) ** 2)) + 0.05 * (1 - f) * Math.sin(a * 24) * mjuk(0, 0.4, PI - a)
function skel() {
  // Þrír fletir: innra borð, ytra borð og skurðflöturinn á milli þeirra.
  const g = new THREE.BufferGeometry(), idx: number[] = [], W = NB + 1
  for (let k = 0; k < 2; k++) for (let i = 0; i < NA; i++) for (let j = 0; j < NB; j++) { const p = k * (NA + 1) * W + i * W + j, q = p + W; idx.push(...(k ? [p, q, p + 1, q, q + 1, p + 1] : [p, p + 1, q, q, p + 1, q + 1])) }
  const s0 = 2 * (NA + 1) * W
  for (let h = 0; h < 2; h++) for (let i = 0; i < NA; i++) { const p = s0 + h * (NA + 1) * 2 + i * 2; idx.push(...(h ? [p, p + 1, p + 2, p + 1, p + 3, p + 2] : [p, p + 2, p + 1, p + 1, p + 2, p + 3])) }
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array((s0 + (NA + 1) * 4) * 3), 3)); g.setIndex(idx); return g
}
function motaSkel(g: THREE.BufferGeometry, R: (a: number) => number, V: number) {
  const p = g.attributes.position as THREE.BufferAttribute, W = NB + 1, s0 = 2 * (NA + 1) * W
  for (let i = 0; i <= NA; i++) {
    const a = (i / NA) * PI, r = R(a), S = Math.sin(a), C = Math.cos(a)
    for (let k = 0; k < 2; k++) for (let j = 0; j <= NB; j++) { const b = (j / NB) * PI, q = r + k * V; p.setXYZ(k * (NA + 1) * W + i * W + j, S * Math.cos(b) * q, C * q, -S * Math.sin(b) * q) }
    for (let h = 0; h < 2; h++) for (let k = 0; k < 2; k++) p.setXYZ(s0 + h * (NA + 1) * 2 + i * 2 + k, (h ? -1 : 1) * S * (r + k * V), C * (r + k * V), 0)
  }
  p.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere()
}
/** Þvagið: flatur flötur í skurðinum. */
function flotur() { const g = new THREE.BufferGeometry(), idx: number[] = []; for (let i = 0; i < NA; i++) idx.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array((NA + 1) * 6), 3)); g.setIndex(idx); return g }
const SAR = [0.75, 1.55, 2.2], ROD = 46
function Bladran({ st }: { st: number }) {
  const mjor = useMjor(), v = useVaegi(st), klukka = useRef(0), G = useMemo(() => ({ s: skel(), f: flotur(), rbc: skifa() }), []), S = useRef({ s: 1.5, f: 0.5, V: 0.2 }), vef = useVef({ a: '#d98a86', b: '#8f3f45', tid: 2.6, hryf: 0.04, tvihlida: true }), l = useMemo(() => ({ heil: new THREE.Color('#f6cfc0'), sar: new THREE.Color('#e03a3a') }), [])
  useFrame((_, dt) => {
    const a = v.a.current, b = v.b.current, c = v.c.current
    klukka.current = (klukka.current + Math.min(dt, 0.05) * (0.09 * a + 0.16 * b + 0.34 * c)) % 1
    const u = klukka.current, f = mjuk(0, 0.78, u) * (1 - mjuk(0.8, 0.97, u)), hvild = 0.95 * a + 0.85 * b + 0.62 * c, mest = 2.05 * a + 1.5 * b + 0.88 * c, s = lerp(hvild, mest, f)
    // Veggurinn þynnist þegar blaðran þenst. Bólga og örvefur þykkja hann.
    S.current = { s, f, V: lerp(0.34, 0.16, f) * a + lerp(0.46, 0.34, f) * b + 0.78 * c }
    const R = (x: number) => innra(x, s, f); motaSkel(G.s, R, S.current.V)
    const p = G.f.attributes.position as THREE.BufferAttribute; for (let i = 0; i <= NA; i++) { const x = (i / NA) * PI, r = R(x) * 0.985; p.setXYZ(i * 2, -Math.sin(x) * r, Math.cos(x) * r, -0.04); p.setXYZ(i * 2 + 1, Math.sin(x) * r, Math.cos(x) * r, -0.04) } p.needsUpdate = true; G.f.computeBoundingSphere()
  })
  const kant = (a: number, h: number, d: number, o: THREE.Object3D, z: number) => { const q = innra(a, S.current.s, S.current.f) + d; o.position.set(h * Math.sin(a) * q, Math.cos(a) * q, z) }
  const iSari = (a: number) => Math.min(...SAR.map((s) => Math.abs(a - s))) < 0.17
  const inni = (i: number, t: number, o: THREE.Object3D, k: number) => { const a = slembi(i, k) * 6.283 + t * 0.12, r = Math.sqrt(slembi(i, k + 1)) * 0.82 * S.current.s; o.position.set(Math.cos(a) * r, Math.sin(a) * r, 0.05 + 0.25 * slembi(i, k + 2)) }
  return (
    <group position={mjor ? [0, 0.8, 0] : [0.9, 0.35, 0]} scale={mjor ? 0.56 : 1.12} rotation={[0.1, -0.32, 0]}>
      <mesh geometry={G.s} material={vef} frustumCulled={false} raycast={() => null} />
      <mesh geometry={G.f} frustumCulled={false} renderOrder={4} raycast={() => null}><meshPhysicalMaterial color="#ffd86a" emissive="#ffc23a" emissiveIntensity={0.12} transparent opacity={0.32} roughness={0.2} side={THREE.DoubleSide} depthWrite={false} /></mesh>
      {/* Þekjan sem klæðir blöðruna að innan. Hún losnar af þar sem sár myndast. */}
      <Agnir n={ROD * 2} litur="#fff" ljos={0.12} r={0.075} lita={(i, c) => { const a = 0.05 + ((i % ROD) / ROD) * 2.8; c.copy(l.heil).lerp(l.sar, (iSari(a) ? 1 : 0.35) * (1 - v.a.current)) }} f={(i, _t, o) => { const a = 0.05 + ((i % ROD) / ROD) * 2.8, sjuk = 1 - v.a.current; if (iSari(a) && sjuk > 0.5) return false; if (slembi(i, 41) < 0.35 * v.c.current) return false; kant(a, i < ROD ? 1 : -1, 0.04, o, 0.03); o.scale.set(1, 1, 0.8) }} />
      {/* Sárin */}
      <Agnir n={SAR.length * 2 * 9} litur="#c81e2a" ljos={0.35} r={0.085} f={(i, t, o) => { const sjuk = 1 - v.a.current; if (sjuk < 0.1) return false; const k = Math.floor(i / 9), a = SAR[k % 3] + ((i % 9) / 8 - 0.5) * 0.32; kant(a, k < 3 ? 1 : -1, 0.1, o, 0.02); o.scale.setScalar(sjuk * (0.85 + 0.15 * Math.sin(t * 2 + i))) }} />
      {/* Bólgufrumur í veggnum */}
      <Agnir n={64} litur="#dfe4f5" ljos={0.03} r={0.05} f={(i, t, o) => { if (slembi(i, 42) > v.b.current + 0.6 * v.c.current) return false; kant(0.2 + slembi(i, 43) * 2.6, i % 2 ? 1 : -1, (0.25 + 0.6 * slembi(i, 44)) * S.current.V, o, 0.03 + 0.01 * Math.sin(t + i)) }} />
      {/* Örvefur þegar frá líður */}
      <Agnir n={80} litur="#e2cdb0" ljos={0} f={(i, _t, o) => { if (slembi(i, 45) > v.c.current) return false; const a = 0.15 + slembi(i, 46) * 2.7, h = i % 2 ? 1 : -1; kant(a, h, (0.2 + 0.7 * slembi(i, 47)) * S.current.V, o, 0.02); o.rotation.set(0, 0, -h * a + PI / 2 + (slembi(i, 48) - 0.5) * 0.5) }}><capsuleGeometry args={[0.016, 0.26, 4, 8]} /></Agnir>
      <Agnir n={46} litur={KET} ljos={0.7} f={(i, t, o) => { if (slembi(i, 49) > 1 - v.a.current) return false; inni(i, t, o, 50); o.rotation.set(t * 0.5 + i, i, 0) }}><octahedronGeometry args={[0.075, 0]} /></Agnir>
      <Agnir n={26} litur="#e03a3a" ljos={0.25} f={(i, t, o) => { if (slembi(i, 53) > 1 - v.a.current) return false; inni(i, -t, o, 54); o.rotation.set(t * 0.6 + i, i, 0); o.scale.setScalar(0.55) }}><primitive object={G.rbc} attach="geometry" /></Agnir>
      {/* Þvagrásin */}
      <Merki position={([[1.45, 1.15, 0.1], [0.95, 0.85, 0.1], [0.9, 1, 0.1]] as P3[])[st]} hlid={mjor ? 20 : 80} texti={['Þekjan er heil', 'Sár í þekjunni', 'Þykkur veggur og örvefur'][st]} flokkur={st ? 'lina fremst' : 'lina'} />
      <Merki position={[0, 0, 0.3]} texti={['Rúmar 700 til 800 ml', 'Blóð í þvaginu', 'Rúmar 20 til 200 ml'][st]} flokkur={st ? 'fremst' : ''} />
      <Merki position={st ? [-0.75, -1, 0.1] : [-1.15, -1.35, 0.1]} hlid={mjor ? -20 : -70} texti="Þvagblaðra" flokkur="lina daufur" />
    </group>
  )
}

export const SENUR_KET: Senulisti = {
  samband: { S: Samband, horn: { fra: [1, 1, 13.5], a: [0.6, 0, 0] } },
  bladran: { S: Bladran, horn: { fra: [0.8, 0.8, 13], a: [0.6, 0, 0] } },
}
