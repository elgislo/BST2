import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'
import { useLikanskra } from '../svid/net'
import { Merki } from '../svid/Merki'
import { Nofn } from '../svid/Nofn'
import { LAUST } from '../svid/Simi'

type Hluti = 'heili' | 'litliheili' | 'heilastofn' | 'heiladingull' | 'skyn' | 'maena' | 'maenutaugar' | 'taugahnod' | 'aedar'
const HLUTAR: Hluti[] = ['heili', 'litliheili', 'heilastofn', 'heiladingull', 'skyn', 'maena', 'maenutaugar', 'taugahnod', 'aedar']

const NOFN: Record<Hluti, string> = {
  heili: 'Stóri heili', litliheili: 'Litli heili', heilastofn: 'Heilastofn', heiladingull: 'Heiladingull',
  skyn: 'Sjóntaugar', maena: 'Mænan', maenutaugar: 'Mænutaugar', taugahnod: 'Bakrótarhnoð', aedar: 'Æðar',
}
const HOPUR_HLUTA: Partial<Record<Hluti, string>> = {
  heilastofn: 'taugarnar', maena: 'taugarnar', maenutaugar: 'taugarnar', taugahnod: 'taugarnar', skyn: 'skynfaeri',
}
const SLOD_HLUTA: Record<Hluti, string> = {
  heili: 'heilinn', litliheili: 'heilinn', heilastofn: 'heili', heiladingull: 'kirtlar',
  skyn: 'auga', maena: 'maena', maenutaugar: 'maena', taugahnod: 'taugar', aedar: 'heilinn',
}

/** Hvaða hlutar lýsast upp þegar bent er á kafla eða flokk í listanum. */
const VIRKT_KAFLI: Record<string, Hluti[]> = {
  heilinn: ['heili', 'litliheili', 'aedar'],
  kirtlar: ['heiladingull'],
  heili: ['heili', 'litliheili', 'heilastofn', 'maena', 'maenutaugar', 'taugahnod'],
  taugar: ['maenutaugar', 'taugahnod', 'skyn'],
  maena: ['maena', 'maenutaugar', 'taugahnod', 'heilastofn'],
  auga: ['skyn'],
  eyra: ['skyn', 'heilastofn'],
}
const VIRKT_HOPUR: Record<string, Hluti[]> = {
  taugarnar: ['heilastofn', 'maena', 'maenutaugar', 'taugahnod'],
  skynfaeri: ['skyn'],
}

/** Merkingar þegar flokkur er opnaður í listanum — sama snið og Líffæri og Stoðkerfi. */
const MERKI_HOPS: Record<string, [string, [number, number, number], string][]> = {
  taugarnar: [
    ['Heilastofn', [0.16, 2.78, 0.22], 'heili'],
    ['Mænan', [0.07, 1.05, -0.22], 'maena'],
    ['Mænutaugar', [0.46, 1.55, -0.02], 'taugar'],
    ['Mænutagl', [0.15, -2.55, -0.32], 'maena'],
  ],
  skynfaeri: [
    ['Sjóntaug', [0.22, 3.06, 0.72], 'auga'],
    ['Heyrnartaug', [0.28, 2.80, 0.14], 'eyra'],
  ],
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
    vertexColors: true, roughness: s.roughness, clearcoat: ljost ? s.gljai * 0.65 : s.gljai, clearcoatRoughness: 0.34, envMapIntensity: ljost ? 0.32 : 0.32,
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

export default function Taugakerfi({ bent, opinn, yfirHop, ljost, topp, nedst, opna, veljaHop }: {
  ljost: boolean; bent?: string; opinn?: string; yfirHop?: string; topp: number; nedst: number
  opna: (slod: string) => void; veljaHop: (id: string) => void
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
    const h = yfirHop ?? opinn
    if (h && VIRKT_HOPUR[h]) return new Set(VIRKT_HOPUR[h])
    return null
  }, [bent, opinn, yfirHop])

  useFrame(({ clock }, dt) => {
    if (g.current && !ro) {
      // Mjúk, tignarleg hreyfing í samræmi við líkamann og frumuna; hægir á þegar flokkur er opinn.
      const amp = opinn ? 0.10 : 0.24
      g.current.rotation.y = amp * Math.sin(clock.elapsedTime * 0.26)
    }
    const k = 1 - Math.exp(-dt * 6)
    for (const id of HLUTAR) {
      const u = efni[id].userData.u
      const erYfir = yfir === id, erVirk = !virkir || virkir.has(id)
      const markBirta = erYfir ? 1.12 : erVirk ? 1 : (opinn === 'skynfaeri' ? 0.44 : 0.28)
      const markLjos = erYfir ? 0.26 : virkir && virkir.has(id) && (bent || yfirHop) ? 0.22 : 0
      u.uBirta.value += (markBirta - u.uBirta.value) * k
      u.uLjos.value += (markLjos - u.uLjos.value) * k
    }
  })

  const smella = (id: Hluti) => {
    const h = HOPUR_HLUTA[id]
    if (h && opinn !== h) veljaHop(h)
    else opna(SLOD_HLUTA[id])
  }

  const merkiListi = useMemo(() => {
    if (!opinn || !MERKI_HOPS[opinn]) return []
    return MERKI_HOPS[opinn].map(([texti, p, s]) => ({ id: `${s}|${texti}`, texti, p, bent: s === bent }))
  }, [opinn, bent])

  return (
    <group ref={g}>
      {/* Mjúk hlýja frá hlið til að draga fram fellingar heilans og taugaræturnar án glampa */}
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
      {!opinn && yfir && midjur[yfir] && <Merki position={midjur[yfir]!} hlid={60} texti={NOFN[yfir]} flokkur="lina fremst" />}
      {merkiListi.length > 0 && <Nofn listi={merkiListi} onSmell={(id) => opna(id.split('|')[0])} bil={28} topp={topp + 14} nedst={nedan(nedst)} />}
    </group>
  )
}
