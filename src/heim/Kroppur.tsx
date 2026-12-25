import { useMemo, useRef, useState, type ReactNode } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { useLikanskra } from '../svid/net'
import * as THREE from 'three'
import { astand, klukka, lengd, tif } from '../hjarta/hringur'
import { hreinsa, Merki } from '../svid/Merki'
import { vefjaefni, type Vefjagerd } from '../svid/vefur'

const LITIR: Record<string, string> = { hjarta: '#d8343a', berkjur: '#c4b07f', heili: '#c98882', thvagbladra: '#e2c25a', smatharmar: '#c96f60', ristill: '#a95845', lifur: '#8a2f2a', magi: '#c45f5a', bris: '#f0b45c', nyru: '#b9483f', milta: '#8e4a78', hostarkirtill: '#8fd0c3', nyrnahettur: '#ffc14d', undirstuka: '#f0b84d', heiladingull: '#ef7f9c', heilakongull: '#b9a2ff', eistu: '#d8b4e8' }
/** Áferð hvers líffæris. tid og btid eru á hverja einingu líkansins, sem er 10 cm. */
const GERD: Record<string, Partial<Vefjagerd>> = {
  hjarta: { b: '#7c1a22', tid: 7, hryf: 0.02 }, lifur: { b: '#5a1a1a', tid: 6, hryf: 0.01, blodrur: 0.25, btid: 34 }, bris: { b: '#c07f38', tid: 9, hryf: 0.02, blodrur: 1, btid: 24 }, nyru: { b: '#7e2a28', tid: 7, hryf: 0.012 }, milta: { b: '#5c2850', tid: 8, hryf: 0.014 },
  heili: { b: '#8e4a48', tid: 5, hryf: 0.012 }, magi: { b: '#93373a', tid: 6, hryf: 0.02 }, smatharmar: { b: '#9d4038', tid: 8, hryf: 0.018 }, ristill: { b: '#7c3a2c', tid: 7, hryf: 0.018 }, hostarkirtill: { a: '#d9b6a4', b: '#b07a70', tid: 9, hryf: 0.016, blodrur: 0.9, btid: 22 },
  nyrnahettur: { a: '#e0a03c', b: '#a9661e', tid: 12, hryf: 0.012, blodrur: 0.5, btid: 40 }, undirstuka: { a: '#d8a878', b: '#a9704c', tid: 20, hryf: 0.006 }, heilakongull: { b: '#7a5fc0', tid: 40, hryf: 0.003, blodrur: 0.6, btid: 90 }, eistu: { a: '#e3bcb0', b: '#b9807c', tid: 9, hryf: 0.01 }, thvagbladra: { b: '#b78a34', tid: 7, hryf: 0.014 }, berkjur: { b: '#9c8350', tid: 12, hryf: 0.008 },
}
export const HEITI: Record<string, string> = { hjarta: 'Hjartað', berkjur: 'Berkjur', heili: 'Heilinn', thvagbladra: 'Þvagblaðra', smatharmar: 'Smáþarmar', ristill: 'Ristill', lifur: 'Lifrin', magi: 'Maginn', bris: 'Brisið', nyru: 'Nýrun', milta: 'Miltað', hostarkirtill: 'Hóstarkirtill', nyrnahettur: 'Nýrnahettur', undirstuka: 'Undirstúka', heiladingull: 'Heiladingull', heilakongull: 'Heilaköngull', eistu: 'Eistu' }
const AEDAR: Record<string, [string, number]> = { slagaedar: ['#ff3b34', 1], blaaedar: ['#3f7dff', -1], lungnaslagaedar: ['#3f7dff', 1], lungnablaaedar: ['#ff3b34', -1] }
const HJARTA = new THREE.Vector3(0.15, 3.85, 0.3)
const uBylgja = { value: 0 }

/** Æð með bylgjum sem berast frá hjartanu (stefna 1) eða að því (-1). Bylgjurnar sýna stefnu, ekki raunhraða. */
function aedaefni(litur: string, stefna: number) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { c: { value: new THREE.Color(litur) }, s: { value: 0 }, fl: { value: 0 }, st: { value: stefna }, uBylgja, mid: { value: HJARTA } },
    vertexShader: 'uniform vec3 mid;varying vec3 n,v;varying float d;void main(){vec4 p=modelViewMatrix*vec4(position,1.);d=distance(position,mid);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',
    fragmentShader: `uniform vec3 c;uniform float s,fl,st,uBylgja;varying vec3 n,v;varying float d;void main(){
      float f=pow(1.-abs(dot(normalize(n),normalize(v))),1.6);
      float x=fract(d*.32-st*uBylgja); float b=st>0.?smoothstep(.55,1.,x)*(1.-smoothstep(.985,1.,x)):smoothstep(.45,0.,x)*smoothstep(0.,.015,x);
      gl_FragColor=vec4(c*(1.+b*fl*2.2),(.22+f*.5+b*fl*.7)*s);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`,
  })
}
function hud() {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { s: { value: 1 }, k: { value: 0 } },
    vertexShader: 'varying vec3 n,v,o;varying float y;void main(){vec4 p=modelViewMatrix*vec4(position,1.);y=position.y;o=position;n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',
    fragmentShader: 'uniform float s,k;varying vec3 n,v,o;varying float y;void main(){float g=1.;if(k>.5){float d=length((o-vec3(0.,-1.15,.75))/vec3(.4,.65,.5));if(d<1.)discard;g=smoothstep(1.,1.35,d);}float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.6);gl_FragColor=vec4(mix(vec3(.75,.32,.42),vec3(.5,.46,.85),smoothstep(-6.,7.,y)),(.025+f*.5)*s*g);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}',
  })
}

const geo = (url: string) => {
  const { scene } = useLikanskra(url)
  return useMemo(() => { const u: Record<string, THREE.BufferGeometry> = {}; scene.traverse((o) => { if ((o as THREE.Mesh).isMesh) u[o.name] = o.name === 'lungnaslagaedar' ? hreinsa((o as THREE.Mesh).geometry, 2.4) : (o as THREE.Mesh).geometry }); return u }, [scene])
}

function Liffaeri({ n, g, birta, valid, puls, merki, onVelja, onYfir }: { n: string; g: THREE.BufferGeometry; birta: number; valid: boolean; puls?: boolean; merki: boolean; onVelja?: (n: string) => void; onYfir?: (n: string | null) => void }) {
  const ref = useRef<THREE.Mesh>(null)
  const [yfir, setYfir] = useState(false), tp = useRef(0)
  const m = useMemo(() => { const m = vefjaefni({ a: LITIR[n], ...GERD[n], gegn: 0.99 }); m.opacity = 0; return m }, [n])
  const mid = useMemo(() => { g.computeBoundingBox(); return g.boundingBox!.getCenter(new THREE.Vector3()) }, [g])
  useFrame((_, dt) => {
    const k = 1 - Math.exp(-dt * 7), o = ref.current
    if (!o) return
    m.opacity += ((valid || yfir ? Math.max(1, birta) : birta) - m.opacity) * k
    m.depthWrite = m.opacity > 0.6
    o.visible = m.opacity > 0.015
    if (puls) tp.current += dt; else tp.current = 0
    m.emissiveIntensity += ((yfir ? 0.6 : puls ? 0.12 + 0.42 * (0.5 - 0.5 * Math.cos(tp.current * 3.4)) : valid ? 0.22 : 0.03) - m.emissiveIntensity) * (puls ? Math.min(1, k * 2) : k)
    const a = n === 'hjarta' ? 1 - 0.07 * astand().hvolf : n === 'berkjur' ? 1 + 0.018 * Math.sin(performance.now() / 1000 * 1.5) : 1
    o.scale.setScalar(a); o.position.copy(mid).multiplyScalar(1 - a)
  })
  const smell = onVelja && birta > 0.1
  return (
    <mesh ref={ref} geometry={g} material={m} key={smell ? 's' : 'o'} renderOrder={1} {...(smell ? {
      onClick: (e: ThreeEvent<MouseEvent>) => { if (e.delta < 6) { e.stopPropagation(); onVelja(n) } },
      onPointerOver: (e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); setYfir(true); onYfir?.(n); document.body.style.cursor = 'pointer' },
      onPointerOut: () => { setYfir(false); onYfir?.(null); document.body.style.cursor = '' },
    } : { raycast: () => null })}>
      {merki && (yfir || valid) && <Merki position={mid} texti={HEITI[n]} />}
    </mesh>
  )
}
function Aed({ g, efni, s, fl }: { g: THREE.BufferGeometry; efni: THREE.ShaderMaterial; s: number; fl: number }) {
  useFrame((_, dt) => { const k = 1 - Math.exp(-dt * 5); efni.uniforms.s.value += (s - efni.uniforms.s.value) * k; efni.uniforms.fl.value += (fl - efni.uniforms.fl.value) * k })
  return <mesh geometry={g} material={efni} renderOrder={2} raycast={() => null} />
}

export interface KroppStada { birta: (n: string) => number; valid: string[]; puls?: string[]; aed: (n: string) => [number, number]; portaed?: boolean; vagga?: boolean; merki?: boolean; hud?: number; /** Líkanið er af karli. Þetta felur kynfærin á húðinni þegar kvenlíffærin sjást. */ kona?: boolean }
export default function Kroppur({ s, onVelja, onYfir, children }: { s: KroppStada; children?: ReactNode; onVelja?: (n: string) => void; onYfir?: (n: string | null) => void }) {
  const lik = geo('./models/likami.glb'), lif = geo('./models/liffaeri.glb'), aed = geo('./models/aedar.glb')
  const hopur = useRef<THREE.Group>(null)
  const efni = useMemo(() => Object.fromEntries(Object.entries(AEDAR).map(([n, [l, st]]) => [n, aedaefni(l, st)])), [])
  const skinn = useMemo(hud, [])
  const t = useRef(0)
  useFrame((_, dt) => {
    tif(dt)
    uBylgja.value = (klukka.slog + klukka.t / lengd()) * 0.5
    skinn.uniforms.s.value += ((s.hud ?? 1) - skinn.uniforms.s.value) * (1 - Math.exp(-dt * 4))
    skinn.uniforms.k.value = s.kona ? 1 : 0
    if (!hopur.current) return
    t.current += dt
    const m = s.vagga && !matchMedia('(prefers-reduced-motion: reduce)').matches ? Math.sin(t.current * 0.22) * 0.5 : 0
    hopur.current.rotation.y += (m - hopur.current.rotation.y) * (1 - Math.exp(-dt * 2.5))
  })
  const oll = { ...lik, ...lif }
  return (
    <group ref={hopur}>
      <mesh geometry={lik.hud} material={skinn} renderOrder={4} raycast={() => null} />
      {Object.keys(LITIR).filter((n) => oll[n]).map((n) => <Liffaeri key={n} n={n} g={oll[n]} birta={s.birta(n)} valid={s.valid.includes(n)} puls={s.puls?.includes(n)} merki={s.merki !== false} onVelja={onVelja} onYfir={onYfir} />)}
      {Object.keys(AEDAR).map((n) => { const [a, b] = s.aed(n); return <Aed key={n} g={aed[n]} efni={efni[n]} s={a} fl={b} /> })}
      {s.portaed && <Portaed />}
      {children}
    </group>
  )
}
function Portaed() {
  const g = geo('./models/bris.glb')
  const m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#8f6bff', emissive: '#8f6bff', emissiveIntensity: 0.9, roughness: 0.4 }), [])
  useFrame(() => { m.emissiveIntensity = 0.7 + 0.5 * Math.sin(uBylgja.value * 12.566) })
  return <group position={[0.12, 1.95, 0.3]}>{['portaed', 'miltisblaaed', 'hengisblaaed'].map((n) => <mesh key={n} geometry={g[n]} material={m} raycast={() => null} />)}</group>
}
