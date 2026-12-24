import { useLayoutEffect, useMemo, useRef, type ReactNode } from 'react'
import * as THREE from 'three'
import { slembi } from '../svid/Leiksvid'

export type P2 = [number, number]
/** Kyrrir hlutir í einni teikningu. Stærð er s, snúningur er frá +y að n. */
export function Kyrrt({ stadir, litur, children, hrjuf = 0.45 }: { stadir: { p: THREE.Vector3; n?: THREE.Vector3; s?: number; l?: string }[]; litur: string; children: ReactNode; hrjuf?: number }) {
  const ref = useRef<THREE.InstancedMesh>(null)
  useLayoutEffect(() => {
    const m = ref.current; if (!m) return; const o = new THREE.Object3D(), y = new THREE.Vector3(0, 1, 0), c = new THREE.Color()
    stadir.forEach((x, i) => { o.position.copy(x.p); if (x.n) o.quaternion.setFromUnitVectors(y, x.n); else o.quaternion.identity(); o.scale.setScalar(x.s ?? 1); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, c.set(x.l ?? litur)) })
    m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true
  }, [stadir, litur])
  return <instancedMesh ref={ref} args={[undefined, undefined, stadir.length]} frustumCulled={false} raycast={() => null}>{children}<meshPhysicalMaterial roughness={hrjuf} clearcoat={0.4} envMapIntensity={0.35} /></instancedMesh>
}
/** Jafndreifðir punktar á ferli með þverlum. */
export function ferill(p: P2[], n: number) {
  const k = new THREE.CatmullRomCurve3(p.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal'); k.arcLengthDivisions = 1200
  const u = k.getSpacedPoints(n - 1); return { p: u, n: u.map((_, i) => { const a = u[Math.max(0, i - 1)], b = u[Math.min(n - 1, i + 1)]; return new THREE.Vector3(-(b.y - a.y), b.x - a.x, 0).normalize() }), l: k.getLength() }
}
/** Lokuð útlína utan um miðlínu, ávöl í báða enda. t er hálf þykkt. */
export function utlina(m: ReturnType<typeof ferill>, t: (u: number) => number): P2[] {
  const n = m.p.length, a: P2[] = [], b: P2[] = []
  for (let i = 0; i < n; i++) { const T = t(i / (n - 1)); a.push([m.p[i].x + m.n[i].x * T, m.p[i].y + m.n[i].y * T]); b.push([m.p[i].x - m.n[i].x * T, m.p[i].y - m.n[i].y * T]) }
  const bogi = (i: number, s: number) => { const c = m.p[i], N = m.n[i], T = t(i / (n - 1)), tx = N.y * s, ty = -N.x * s; return Array.from({ length: 7 }, (_, k): P2 => { const w = ((k + 1) / 8) * Math.PI; return [c.x + (N.x * Math.cos(w) * s + tx * Math.sin(w)) * T, c.y + (N.y * Math.cos(w) * s + ty * Math.sin(w)) * T] }) }
  return [...a, ...bogi(n - 1, 1), ...b.reverse(), ...bogi(0, -1)]
}
/** Útlína dregin aftur í myndina. sveigja hnikar hverju lagi svo himnan bylgist. */
export function utdregid(o: P2[], dypt: number, lag = 14, sveigja: (x: number, y: number, d: number) => P2 = (x, y) => [x, y]) {
  const P: number[] = [], I: number[] = [], n = o.length
  for (let j = 0; j <= lag; j++) for (const [x, y] of o) { const d = (j / lag) * dypt, [a, b] = sveigja(x, y, d); P.push(a, b, -d) }
  for (let j = 0; j < lag; j++) for (let i = 0; i < n; i++) { const a = j * n + i, b = j * n + ((i + 1) % n); I.push(a, b, a + n, b, b + n, a + n) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g
}
/** Hálfur snúningshlutur um x-ásinn. Framhliðin er skorin burt. */
export function snuid(h: P2[], hringur = 40) {
  const P: number[] = [], I: number[] = [], n = h.length
  for (let j = 0; j <= hringur; j++) { const a = (j / hringur) * Math.PI; for (const [x, y] of h) P.push(x, y * Math.cos(a), -y * Math.sin(a)) }
  for (let j = 0; j < hringur; j++) for (let i = 0; i < n - 1; i++) { const a = j * n + i, b = a + 1; I.push(a, a + n, b, b, a + n, b + n) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g
}
export const lok = (o: P2[]) => new THREE.ShapeGeometry(new THREE.Shape(o.map(([x, y]) => new THREE.Vector2(x, y))))
export const jadar = (o: P2[], r: number) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(o.map(([x, y]) => new THREE.Vector3(x, y, 0)), true, 'centripetal'), o.length * 2, r, 8, true)

/** Tvöfalt fitulag í þversniði: hausar beggja vegna og halar á milli. */
export function Tvilag({ midlina, dypt = 2.2, haus = '#f0a878', halar = '#8a4a36', bil = 0.15, t = 0.13, sleppa }: { midlina: ReturnType<typeof ferill>; dypt?: number; haus?: string; halar?: string; bil?: number; t?: number; sleppa?: (p: THREE.Vector3) => boolean }) {
  const g = useMemo(() => {
    const st: { p: THREE.Vector3; s: number }[] = [], n = Math.round(midlina.l / bil), rad = Math.round(dypt / bil)
    for (let i = 0; i <= n; i++) { const k = Math.min(midlina.p.length - 1, Math.round((i / n) * (midlina.p.length - 1))), p = midlina.p[k], N = midlina.n[k]; for (let j = 0; j <= rad; j++) for (const s of [1, -1]) { const z = -(j + (i % 2) * 0.5) * bil, q = new THREE.Vector3(p.x + N.x * t * s, p.y + N.y * t * s, z); if (!sleppa?.(q)) st.push({ p: q, s: 0.92 + 0.16 * slembi(i * 31 + j, 3) }) } }
    return { st, band: utdregid(utlina(midlina, () => t * 0.92), dypt, 2), lok: lok(utlina(midlina, () => t * 0.92)) }
  }, [midlina, dypt, bil, t])
  return <>
    <mesh geometry={g.band}><meshPhysicalMaterial color={halar} roughness={0.7} envMapIntensity={0.2} side={THREE.DoubleSide} /></mesh><mesh geometry={g.lok}><meshPhysicalMaterial color={halar} roughness={0.8} envMapIntensity={0.15} side={THREE.DoubleSide} /></mesh>
    <Kyrrt stadir={g.st} litur={haus}><sphereGeometry args={[bil * 0.5, 14, 10]} /></Kyrrt>
  </>
}

/** Mjúkur bakgrunnur: innan frumu vinstra megin við x, utan frumu hægra megin. */
export function umhverfi(inni: string, uti: string, x: number) {
  return new THREE.ShaderMaterial({ depthWrite: false, uniforms: { a: { value: new THREE.Color(inni) }, b: { value: new THREE.Color(uti) }, x: { value: x } }, vertexShader: 'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 p;uniform vec3 a,b;uniform float x;float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
    void main(){float k=n(p*.35)*.55+n(p*.9)*.3+n(p*2.3)*.15;vec3 c=mix(a,b,smoothstep(x-.5,x+.5,p.x))*(.45+1.1*k)*smoothstep(19.,4.,abs(p.y));gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }` })
}
