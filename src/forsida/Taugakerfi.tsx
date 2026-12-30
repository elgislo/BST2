import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'
import { Taugalikami, type Taugahopur } from '../heili/Senur'
import { Merki } from '../svid/Merki'
import { useLikanskra } from '../svid/net'
import { Nofn } from '../svid/Nofn'
import { LAUST } from '../svid/Simi'
import { vefjaefni } from '../svid/vefur'

type Hluti = 'heili' | 'litliheili' | 'heilastofn' | 'heiladingull' | 'skyn' | 'maena' | 'maenutaugar' | 'taugahnod' | 'aedar'
const HLUTAR: Hluti[] = ['heili', 'litliheili', 'heilastofn', 'heiladingull', 'skyn', 'maena', 'maenutaugar', 'taugahnod', 'aedar']

const NOFN: Record<Hluti, string> = {
  heili: 'Stóri heili', litliheili: 'Litli heili', heilastofn: 'Heilastofn', heiladingull: 'Heiladingull',
  skyn: 'Sjóntaugar', maena: 'Mænan', maenutaugar: 'Mænutaugar', taugahnod: 'Bakrótarhnoð', aedar: 'Æðar',
}
const SLOD_HLUTA: Record<Hluti, string> = {
  heili: 'heilinn', litliheili: 'heilinn', heilastofn: 'taugarnar', heiladingull: 'kirtlar',
  skyn: 'skynfaeri', maena: 'taugarnar', maenutaugar: 'taugarnar', taugahnod: 'taugarnar', aedar: 'heilinn',
}

/** Hvaða hlutar lýsast upp þegar bent er á kafla eða flokk á yfirlitinu (heili + mæna). */
const VIRKT_KAFLI: Record<string, Hluti[]> = {
  heilinn: ['heili', 'litliheili', 'aedar'],
  kirtlar: ['heiladingull'],
  heili: ['heili', 'litliheili', 'heilastofn', 'maena', 'maenutaugar', 'taugahnod'],
  taugar: ['maenutaugar', 'taugahnod', 'skyn'],
  maena: ['maena', 'maenutaugar', 'taugahnod', 'heilastofn'],
  auga: ['skyn'],
  eyra: ['skyn', 'heilastofn'],
  snertiskyn: ['maenutaugar', 'taugahnod', 'maena'],
  // Heiladingullinn stýrir báðum kirtlunum.
  'innkirtlar/liffaerin/hals': ['heiladingull'],
  'innkirtlar/nyrnahettan': ['heiladingull'],
}
const VIRKT_HOPUR: Record<string, Hluti[]> = {
  taugarnar: ['heilastofn', 'maena', 'maenutaugar', 'taugahnod'],
  skynfaeri: ['skyn'],
  hormonin: ['heiladingull'],
}

const GLSL = /* glsl */ `
float hm_h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float hm_s(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hm_h(i),hm_h(i+vec3(1,0,0)),f.x),mix(hm_h(i+vec3(0,1,0)),hm_h(i+vec3(1,1,0)),f.x),f.y),mix(mix(hm_h(i+vec3(0,0,1)),hm_h(i+vec3(1,0,1)),f.x),mix(hm_h(i+vec3(0,1,1)),hm_h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float hm_f(vec3 p){return hm_s(p)*.56+hm_s(p*2.4+5.3)*.29+hm_s(p*5.3+1.7)*.15;}
vec3 hm_bump(vec3 e,vec3 n,vec2 d,float s){vec3 x=normalize(dFdx(e)),y=normalize(dFdy(e));float l=length(dFdx(e))+1e-7,m=length(dFdy(e))+1e-7;vec3 a=cross(y,n),b=cross(n,x);float k=dot(x,a);vec3 g=sign(k)*(d.x/l*a+d.y/m*b);return normalize(abs(k)*n-s*g);}`

interface EfniStilling { hryf: number; tid: number; gljai: number; roughness: number; sss: string; sssStyrk: number }
const STILLING: Record<Hluti, EfniStilling> = {
  heili: { hryf: 0.011, tid: 18, gljai: 0.42, roughness: 0.46, sss: '#d9584a', sssStyrk: 0.22 },
  litliheili: { hryf: 0.008, tid: 24, gljai: 0.36, roughness: 0.50, sss: '#c84d42', sssStyrk: 0.20 },
  heilastofn: { hryf: 0.007, tid: 20, gljai: 0.34, roughness: 0.44, sss: '#e0b090', sssStyrk: 0.16 },
  heiladingull: { hryf: 0.010, tid: 26, gljai: 0.48, roughness: 0.40, sss: '#e85a5a', sssStyrk: 0.28 },
  skyn: { hryf: 0.005, tid: 26, gljai: 0.30, roughness: 0.42, sss: '#e8c496', sssStyrk: 0.16 },
  maena: { hryf: 0.006, tid: 22, gljai: 0.34, roughness: 0.44, sss: '#e2b898', sssStyrk: 0.15 },
  maenutaugar: { hryf: 0.004, tid: 28, gljai: 0.26, roughness: 0.44, sss: '#e6c496', sssStyrk: 0.14 },
  taugahnod: { hryf: 0.006, tid: 30, gljai: 0.32, roughness: 0.42, sss: '#e08b68', sssStyrk: 0.20 },
  aedar: { hryf: 0.003, tid: 34, gljai: 0.55, roughness: 0.32, sss: '#9a1c22', sssStyrk: 0.18 },
}

function buaEfni(id: Hluti, ljost: boolean) {
  const s = STILLING[id]
  const m = new THREE.MeshPhysicalMaterial({
    color: ljost && (id === 'maena' || id === 'maenutaugar' || id === 'heilastofn' || id === 'skyn') ? '#dfd4c4' : '#ffffff',
    vertexColors: true, roughness: s.roughness, clearcoat: ljost ? s.gljai * 0.65 : s.gljai, clearcoatRoughness: 0.34, envMapIntensity: 0.32,
  })
  const u = {
    uBirta: { value: 1 }, uLjos: { value: 0 }, uTid: { value: s.tid }, uHryf: { value: s.hryf },
    uSss: { value: new THREE.Color(s.sss) }, uSssK: { value: s.sssStyrk },
  }
  m.userData.u = u
  m.customProgramCacheKey = () => `heilamaena_${id}`
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u)
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vHM;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvHM=position;')
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vHM;uniform float uBirta,uLjos,uTid,uHryf,uSssK;uniform vec3 uSss;float hmH;\n${GLSL}`)
      .replace('#include <color_fragment>', '#include <color_fragment>\n{float n=hm_f(vHM*uTid);hmH=n;diffuseColor.rgb*=(.93+.14*n)*uBirta;}')
      .replace('#include <clearcoat_normal_fragment_begin>', 'normal=hm_bump(-vViewPosition,normal,vec2(dFdx(hmH),dFdy(hmH)),uHryf);\n#include <clearcoat_normal_fragment_begin>\nclearcoatNormal=normalize(mix(nonPerturbedNormal,normal,.55));')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{float ndv=max(0.,dot(normalize(normal),normalize(vViewPosition)));float rim=pow(1.-ndv,2.3);totalEmissiveRadiance+=uSss*uSssK*rim*uBirta+diffuseColor.rgb*(uLjos*(.28+rim*.95));}')
  }
  return m
}

const nedan = (n: number) => (innerWidth <= 760 ? () => LAUST.blad + 22 : n + 14)

/** Yfirlitssýnin á Heilaflipanum: raunverulegur heili tengdur við mænu. */
function HeiliMaena({ bent, yfirHop, ljost, opna }: {
  ljost: boolean; bent?: string; yfirHop?: string; opna: (slod: string) => void
}) {
  const { scene } = useLikanskra('./models/heilamaena.glb')
  const g = useRef<THREE.Group>(null), [ro] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [yfir, setYfir] = useState<Hluti | null>(null)

  const net = useMemo(() => {
    const m: Partial<Record<Hluti, THREE.BufferGeometry>> = {}
    scene.traverse((o) => { const x = o as THREE.Mesh; if (x.isMesh && HLUTAR.includes(x.name as Hluti)) m[x.name as Hluti] = x.geometry })
    return m
  }, [scene])

  const midjur = useMemo(() => {
    const u: Partial<Record<Hluti, [number, number, number]>> = {}
    for (const id of HLUTAR) {
      const geo = net[id]; if (!geo) continue
      geo.computeBoundingBox()
      const c = geo.boundingBox!.getCenter(new THREE.Vector3())
      u[id] = [c.x, c.y, c.z]
    }
    return u
  }, [net])

  const efni = useMemo(() => Object.fromEntries(HLUTAR.map((id) => [id, buaEfni(id, ljost)])) as Record<Hluti, THREE.MeshPhysicalMaterial>, [ljost])
  useEffect(() => () => { Object.values(efni).forEach((m) => m.dispose()); document.body.style.cursor = '' }, [efni])

  const virkir = useMemo(() => {
    if (bent && VIRKT_KAFLI[bent]) return new Set(VIRKT_KAFLI[bent])
    if (yfirHop && VIRKT_HOPUR[yfirHop]) return new Set(VIRKT_HOPUR[yfirHop])
    return null
  }, [bent, yfirHop])

  useFrame(({ clock }, dt) => {
    if (g.current && !ro) g.current.rotation.y = 0.24 * Math.sin(clock.elapsedTime * 0.26)
    const k = 1 - Math.exp(-dt * 6)
    for (const id of HLUTAR) {
      const u = efni[id].userData.u
      const erYfir = yfir === id, erVirk = !virkir || virkir.has(id)
      u.uBirta.value += ((erYfir ? 1.12 : erVirk ? 1 : 0.28) - u.uBirta.value) * k
      u.uLjos.value += ((erYfir ? 0.26 : virkir && virkir.has(id) && (bent || yfirHop) ? 0.22 : 0) - u.uLjos.value) * k
    }
  })

  const smella = (id: Hluti) => {
    opna(SLOD_HLUTA[id])
  }

  return (
    <group ref={g}>
      <directionalLight position={[-5, 5, 6]} intensity={ljost ? 0.24 : 0.45} color="#ffe3d2" />
      <directionalLight position={[0, -5, 5]} intensity={ljost ? 0.14 : 0.28} color="#f5d9c6" />
      {HLUTAR.map((id) => {
        const geo = net[id]
        if (!geo) return null
        const klikkanlegt = id !== 'aedar'
        return (
          <mesh
            key={id}
            geometry={geo}
            material={efni[id]}
            raycast={klikkanlegt ? undefined : () => null}
            onClick={klikkanlegt ? (e: ThreeEvent<MouseEvent>) => { if (e.delta > 6) return; e.stopPropagation(); smella(id) } : undefined}
            onPointerOver={klikkanlegt ? (e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); setYfir(id); document.body.style.cursor = 'pointer' } : undefined}
            onPointerOut={klikkanlegt ? () => { setYfir((x) => (x === id ? null : x)); document.body.style.cursor = '' } : undefined}
          />
        )
      })}
      {yfir && midjur[yfir] && <Merki position={midjur[yfir]!} hlid={60} texti={NOFN[yfir]} flokkur="lina fremst" />}
    </group>
  )
}

/* ---------- Taugarnar: líkaminn með taugakerfinu ---------- */
const TAUGA_LJOS: Record<string, Partial<Record<Taugahopur, number>>> = {
  heili: { heili: 1, maena: 1, maenut: 1, heilat: 1 },
  taugar: { heili: 0.25, maena: 0.4, maenut: 1, heilat: 1 },
  maena: { heili: 0.25, maena: 1, maenut: 0.9 },
}
const TAUGA_OLL: Partial<Record<Taugahopur, number>> = { heili: 0.9, maena: 1, maenut: 0.9, heilat: 0.85 }
const TAUGA_NOFN: [string, [number, number, number], string][] = [
  ['Taugakerfið', [0.35, 7.2, 0.3], 'heili'],
  ['Mænan', [0, 3.6, -0.4], 'maena'],
  ['Taugafruman', [-2.15, 2.2, 0], 'taugar'],
]

export function TaugarSena({ bent, ljost = false, topp, nedst, opna }: { ljost?: boolean; bent?: string; topp: number; nedst: number; opna: (slod: string) => void }) {
  const g = useRef<THREE.Group>(null), [ro] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const synd = useMemo(() => (bent && TAUGA_LJOS[bent]) || TAUGA_OLL, [bent])
  const listi = useMemo(() => TAUGA_NOFN.map(([texti, p, s]) => ({ id: s, texti, p, bent: s === bent })), [bent])
  useFrame(({ clock }) => { if (g.current && !ro) g.current.rotation.y = 0.22 * Math.sin(clock.elapsedTime * 0.28) })
  return (
    <group ref={g}>
      <Taugalikami synd={synd} valid={null} stada={null} svar={false} hud={ljost ? 2 : 1} />
      <Nofn listi={listi} onSmell={opna} bil={28} topp={topp + 14} nedst={nedan(nedst)} />
    </group>
  )
}

/* ---------- Skynfæri: höfuðið (hofud.glb) með augum, eyrum, snertiskyni, nefi og munni ---------- */
const SKYN_NOFN: [string, [number, number, number], string][] = [
  ['Augað', [-3.1, 1.05, 7.6], 'auga'],
  ['Eyrað', [7.8, 0.2, 0.2], 'eyra'],
  ['Snertiskynið', [3.2, 5.6, 8.9], 'snertiskyn'],
  ['Lyktin', [0, -2, 12.4], 'nef/lyktin'],
  ['Bragðið', [0, -5.6, 10.6], 'munnur/bragd'],
]
/** Nefið og munnurinn eru hluti af húðinni í líkaninu. Smellur nálægt þeim opnar lyktina og bragðið. */
const A_HUD: [string, THREE.Vector3, number][] = [['nef/lyktin', new THREE.Vector3(0, -1.6, 11.4), 1.9], ['munnur/bragd', new THREE.Vector3(0, -5.6, 10.4), 1.9]]

export function SkynSena({ bent, topp, nedst, opna }: { bent?: string; topp: number; nedst: number; opna: (slod: string) => void }) {
  const { scene } = useLikanskra('./models/hofud.glb')
  const g = useRef<THREE.Group>(null), [ro] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [yfir, setYfir] = useState<string | null>(null)

  const net = useMemo(() => {
    const m: Record<string, THREE.BufferGeometry> = {}
    scene.traverse((o) => { const x = o as THREE.Mesh; if (x.isMesh) m[x.name] = x.geometry })
    return m
  }, [scene])

  const hudEfni = useMemo(() => vefjaefni({ a: '#c08e7a', b: '#a87866', tid: 0.12, hryf: 0, gljai: 0.08 }), [])
  const eyraEfni = useMemo(() => vefjaefni({ a: '#c4927e', b: '#ac7b68', tid: 0.12, hryf: 0, gljai: 0.10 }), [])
  const lokEfni = useMemo(() => vefjaefni({ a: '#b48270', b: '#9c6c5c', tid: 0.12, hryf: 0, gljai: 0.08 }), [])
  useEffect(() => () => { hudEfni.dispose(); eyraEfni.dispose(); lokEfni.dispose(); document.body.style.cursor = '' }, [hudEfni, eyraEfni, lokEfni])

  const virkt = yfir ?? bent ?? null

  useFrame(({ clock }, dt) => {
    if (g.current && !ro) g.current.rotation.y = 0.18 * Math.sin(clock.elapsedTime * 0.26)
    const k = 1 - Math.exp(-dt * 6)
    hudEfni.emissiveIntensity += ((virkt === 'snertiskyn' ? 0.18 : 0) - hudEfni.emissiveIntensity) * k
    eyraEfni.emissiveIntensity += ((virkt === 'eyra' ? 0.28 : 0) - eyraEfni.emissiveIntensity) * k
    lokEfni.emissiveIntensity += ((virkt === 'auga' ? 0.28 : 0) - lokEfni.emissiveIntensity) * k
  })

  const listi = useMemo(() => SKYN_NOFN.map(([texti, p, s]) => ({ id: s, texti, p, bent: s === virkt })), [virkt])
  const hud = (e: ThreeEvent<MouseEvent>) => { const p = g.current!.worldToLocal(e.point.clone()); return A_HUD.find(([, m, r]) => p.distanceTo(m) < r)?.[0] ?? 'snertiskyn' }
  const smell = (id: 'auga' | 'eyra') => ({
    onClick: (e: ThreeEvent<MouseEvent>) => { if (e.delta > 6) return; e.stopPropagation(); opna(id) },
    onPointerOver: (e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); setYfir(id); document.body.style.cursor = 'pointer' },
    onPointerOut: () => { setYfir((x) => (x === id ? null : x)); document.body.style.cursor = '' },
  })

  return (
    <group ref={g}>
      {net.hud && <mesh geometry={net.hud} material={hudEfni}
        onClick={(e) => { if (e.delta > 6) return; e.stopPropagation(); opna(hud(e)) }}
        onPointerMove={(e) => { e.stopPropagation(); setYfir(hud(e)); document.body.style.cursor = 'pointer' }}
        onPointerOut={() => { setYfir((x) => (x === 'auga' || x === 'eyra' ? x : null)); document.body.style.cursor = '' }} />}
      {net.eyru && <mesh geometry={net.eyru} material={eyraEfni} {...smell('eyra')} />}
      {/* Lokuð augnlok í sama stíl og höfuðstyttan — engin óeðlileg augnkúlulíkön */}
      {[-3.1, 3.1].map((x) => (
        <mesh key={x} position={[x, 1.05, 6.75]} material={lokEfni} {...smell('auga')}>
          <sphereGeometry args={[1.34, 32, 24]} />
        </mesh>
      ))}
      <Nofn listi={listi} onSmell={opna} bil={28} topp={topp + 14} nedst={nedan(nedst)} />
    </group>
  )
}

export default function Taugakerfi({ bent, yfirHop, ljost, opna }: {
  ljost: boolean; bent?: string; yfirHop?: string; opna: (slod: string) => void
}) {
  return <HeiliMaena bent={bent} yfirHop={yfirHop} ljost={ljost} opna={opna} />
}
