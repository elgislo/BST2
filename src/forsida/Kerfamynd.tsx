import { Suspense, useMemo } from 'react'
import * as THREE from 'three'
import { useLikanskra } from '../svid/net'
import { Nofn, type Nafn } from '../svid/Nofn'
import { LIFFAERI, type Liffaeri } from '../liffaerin/gogn'
import { Eitt } from '../liffaerin/Senur'
import { HEITI } from '../heim/Kroppur'
import { LAUST } from '../svid/Simi'
import { sidaFyrir } from './sidur'
import { AUKA, kafliFyrir, type Hopur } from './skipan'

/** Líffæri sem eru aðeins á þessari mynd. */
const SER: Liffaeri[] = [
  { id: 'eitlar', n: 'Eitlar', k: ['eitlar'], x: '', b: '', net: ['kjalki', 'hals', 'holhond', 'nari', 'mjodm', 'gorn', 'brjost'].map((n) => ['sogaedar', `eitlar_${n}`]), e: { a: '#9ad6a6', b: '#4f8f6a', tid: 12, hryf: 0.006 }, hl: 100, slod: 'sogaedar', p: [1.4, 4.08, 0.1] },
  { id: 'sogaedar', n: 'Sogæðar', k: ['eitlar'], x: '', b: '', net: ['aedar_v', 'aedar_h', 'stofnar_v', 'stofnar_h', 'brjostras', 'haegriras'].map((n) => ['sogaedar', n]), e: { a: '#7fc49a', b: '#4a8a68', tid: 12, hryf: 0.002 }, hl: -100, slod: 'sogaedar', p: [-0.6, 0.6, 0.3] },
]
const finna = (id: string) => SER.find((l) => l.id === id) ?? LIFFAERI.find((l) => l.id === id)
/** Kroppur og AUKA teikna þessi líffæri sjálf, hin eru sótt þegar flokkurinn er opnaður. */
const HEIMA = new Set([...Object.keys(HEITI), ...AUKA.map((a) => a.n)])
/** Hvar línan frá nafninu endar, fyrir líffæri sem Kroppur teiknar í heilu lagi. */
const PUNKTAR: Record<string, [string, [number, number, number]]> = {
  smatharmar: ['Smáþarmar', [0.3, 0.8, 0.9]], ristill: ['Ristill', [-0.95, 1.2, 0.5]], lungu: ['Lungu', [-0.8, 3.9, 0.7]], hjarta: ['Hjartað', [0.25, 3.8, 0.7]], hostarkirtill: ['Hóstarkirtill', [0, 4.45, 0.6]], milta: ['Milta', [0.95, 2.4, 0.2]], bris: ['Bris', [0.38, 2.12, 0.4]],
  eggjastokkar: ['Eggjastokkar', [0.3, -0.2, 0.18]], eggjaleidarar: ['Eggjaleiðarar', [-0.51, -0.1, 0.1]],
  nyru: ['Nýru', [-0.65, 1.8, 0.1]], thvagbladra: ['Þvagblaðra', [0.1, -0.35, 0.35]], undirstuka: ['Undirstúka', [0, 6.93, 0.12]], heiladingull: ['Heiladingull', [0, 6.78, 0.18]], heilakongull: ['Heilaköngull', [0, 6.94, -0.25]], eistu: ['Eistu', [0.15, -1.47, 0.7]],
  munnvatn: ['Munnvatnskirtlar', [0.24, 5.98, 0.55]], tunga: ['Tunga', [0, 6.05, 0.75]], tennur: ['Tennur', [-0.15, 6.15, 0.9]], gallbladra: ['Gallblaðra', [-0.45, 2.15, 0.8]], barkakyli: ['Barkakýli', [0, 5.6, 0.3]], sadblodrur: ['Sáðblöðrur', [-0.25, -0.45, -0.2]], blodruhals: ['Blöðruhálskirtill', [0, -0.68, 0.05]], lyppur: ['Eistnalyppur', [-0.2, -1.35, 0.6]], thvagras: ['Þvagrás', [0, -1.0, 0.6]],
}

/** Í síma ræður hæð skúffunnar því hvað er autt að neðan. */
const nedan = (n: number) => (innerWidth <= 760 ? () => LAUST.blad + 22 : n + 14)

function Aukalif({ l, birta, onVelja }: { l: Liffaeri; birta: number; onVelja: () => void }) {
  const skrar = useMemo(() => [...new Set(l.net.map(([f]) => f))], [l]), s = skrar.map((n) => useLikanskra(`./models/${n}.glb`).scene)
  const g = useMemo(() => { const u: Record<string, THREE.BufferGeometry> = {}; s.forEach((sc, i) => sc.traverse((o) => { if ((o as THREE.Mesh).isMesh) u[`${skrar[i]}/${o.name}`] = (o as THREE.Mesh).geometry })); return u }, s)
  return <Eitt l={l} g={g} birta={birta} valid={false} onVelja={onVelja} />
}

/** Það sem bætist við líkamann þegar flokkur er opinn: líffæri sem Kroppur á ekki og nöfn sem opna kaflann. */
export default function Kerfamynd({ lif, kafli, onVelja, topp, nedst }: { lif: string[]; /** Kaflinn sem bent er á í listanum. */ kafli?: string; onVelja: (slod: string) => void; topp: number; nedst: number }) {
  const nofn = useMemo(() => lif.flatMap((id): Nafn[] => { const l = finna(id), [texti, p] = PUNKTAR[id] ?? [l?.n, l?.p]; return texti && p ? [{ id, texti, p }] : [] }), [lif])
  const slod = (id: string) => finna(id)?.slod ?? kafliFyrir(id)
  const velja = (id: string) => { const s = sidaFyrir(id) ?? slod(id); if (s) onVelja(s) }
  const eins = (id: string) => slod(id) === kafli
  return <>
    {lif.filter((id) => !HEIMA.has(id)).map((id) => { const l = finna(id); return l && <Suspense key={id} fallback={null}><Aukalif l={l} birta={!kafli || !lif.some(eins) || eins(id) ? 1 : 0.25} onVelja={() => velja(id)} /></Suspense> })}
    <Nofn listi={nofn.map((x) => ({ ...x, bent: !!kafli && eins(x.id) }))} onSmell={velja} bil={27} topp={topp + 14} nedst={nedan(nedst)} />
  </>
}

/** Staðir á beinagrindinni og vöðvunum með kaflanum sem segir frá þeim. */
const STOD: Record<string, [string, [number, number, number], string][]> = {
  bein: [['Höfuðkúpa', [0.5, 7.3, 0.5], 'stod-beinvoxtur'], ['Rifbein', [-1.1, 3.4, 0.7], 'stod-beinagrind'], ['Hryggur', [0.1, 1.3, 0.1], 'stod-beinagrind'], ['Mjaðmagrind', [-0.9, 0.4, 0.2], 'stod-beinagrind'], ['Lærleggur', [0.95, -2.6, 0.1], 'stod-beinvefur'], ['Fótleggur', [-0.75, -6.6, 0.1], 'stod-beinvoxtur'], ['Fótbogi', [0.9, -8.9, 0.7], 'stod-beinagrind']],
  lidir: [['Öxl', [1.5, 4.7, 0], 'stod-alag'], ['Olnbogi', [-2.1, 1.9, -0.1], 'stod-lidir'], ['Hryggþófar', [0.1, 1.6, 0.1], 'stod-alag'], ['Mjöðm', [-0.95, -0.3, 0], 'stod-alag'], ['Fingur', [2.9, -1.3, 0.8], 'stod-lidir'], ['Hné', [0.75, -4.6, 0.2], 'stod-alag']],
  vodvar: [['Brjóstvöðvar', [0.8, 4.1, 1], 'stod-vodvar'], ['Axlarvöðvar', [-1.9, 4.5, 0], 'stod-vodvar'], ['Upphandleggur', [2.1, 3, 0], 'stod-samdrattur'], ['Framhandleggur', [-2.7, 0.7, 0.4], 'stod-kraftur'], ['Kviðvöðvar', [0.4, 1.4, 1.1], 'stod-vodvar'], ['Lærvöðvar', [-0.95, -2.6, 0.5], 'stod-orka'], ['Hásin', [0.75, -7.9, -0.4], 'stod-sinar']],
}
export function Stodnofn({ hopur, kafli, onVelja, topp, nedst }: { hopur: Hopur; kafli?: string; onVelja: (slod: string) => void; topp: number; nedst: number }) {
  const listi = useMemo(() => (STOD[hopur.id!] ?? []).filter(([, , s]) => hopur.k.some((k) => k.slod === s)).map(([texti, p, s]) => ({ id: `${s}|${texti}`, texti, p, bent: s === kafli })), [hopur, kafli])
  return listi.length ? <Nofn listi={listi} onSmell={(id) => onVelja(id.split('|')[0])} topp={topp + 14} nedst={nedan(nedst)} /> : null
}
