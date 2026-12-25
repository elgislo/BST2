import { useMemo } from 'react'
import * as THREE from 'three'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt } from '../../sjukdomar/Senur'
import type { Senueigindi } from '../gerd'
import { ekki, Heili, Liffaeri, stada, Svid, useSima } from './sameiginlegt/Heilanet'

/** sk: skaði á háu tónunum, su: suð í berkinum, at: athygli og streita. */
const STIG = [
  { sk: 0, su: 0, at: 0.05, t: 'Boð á öllum sviðum', u: 'Heyrnarbörkur' },
  { sk: 1, su: 0.05, at: 0.1, t: 'Háu tónarnir detta út', u: 'Þögn á háa sviðinu' },
  { sk: 1, su: 0.85, at: 0.3, t: 'Háu tónarnir detta út', u: 'Börkurinn sendir boð sjálfur' },
  { sk: 1, su: 1, at: 1, t: 'Háu tónarnir detta út', u: 'Suðið yfirgnæfir' },
  { sk: 1, su: 0.38, at: 0.08, t: 'Háu tónarnir vantar áfram', u: 'Suðið í bakgrunni' },
]
const N = 16, X = (i: number) => -4.2 + (8.4 * i) / (N - 1), HATT = (i: number) => Math.min(1, Math.max(0, (i - 9.5) / 1.6)), Y0 = -2.95, Y1 = -0.75
/** Tíðnikortið: hárfrumur neðst, boð upp og súlur heyrnarbarkar fyrir ofan. */
export function Tonkort(e: Senueigindi) {
  const a = stada(STIG, e, 2), sima = useSima(), SK = useMjukt(a.sk, 0.8), SU = useMjukt(a.su, 0.8), m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#4a3a62', roughness: 0.5, clearcoat: 0.5 }), [])
  const inn = (i: number, t: number) => (0.55 + 0.45 * Math.sin(t * 2.1 + i * 1.7) * Math.sin(t * 0.9 + i * 0.6)) * (1 - 0.95 * SK.current * HATT(i)), sud = (i: number, t: number) => SU.current * HATT(i) * (0.82 + 0.18 * Math.sin(t * 17 + i * 0.2))
  return <Svid>
    <Heili p={[-1.9, 1.55, 0]} s={1.85} ljos={{ gagnaugablad: ['#ff9d5c', 0.35 + 0.6 * a.su], mandla: ['#ff5a7a', a.at], ennisblad: ['#ff5a7a', a.at * 0.5] }} merki={[{ p: [0.55, 6.95, 0], t: a.u, hlid: 60, f: a.su > 0.5 ? 'fremst' : 'daufur' }, { p: [0.25, 6.87, 0.1], t: a.at > 0.6 ? 'Hættumerki' : 'Mandla', hlid: -85, f: a.at > 0.6 ? 'fremst' : 'daufur' }]} />
    <Liffaeri skra="eyra" net="kudungur" a="#e8b7a6" b="#a05a5c" p={[2.7, 1.45, 0]} s={2.1} snun={[0.2, -0.5, 0]} f={(g, t) => { g.rotation.y = 0.35 * Math.sin(t * 0.4) }} /><Merki position={[2.7, 2.5, 0]} texti="Kuðungur" flokkur="daufur" />
    <mesh position={[0, Y0 - 0.12, 0]} rotation={[0, 0, Math.PI / 2]} material={m} raycast={ekki}><capsuleGeometry args={[0.12, 8.8, 10, 24]} /></mesh><mesh position={[0, Y1 - 0.1, 0]} rotation={[0, 0, Math.PI / 2]} material={m} raycast={ekki}><capsuleGeometry args={[0.1, 8.8, 10, 24]} /></mesh>
    {/* Hárfrumur: þrjú hár á hverri, þau hallast og hverfa við skaða. */}
    <Agnir n={N * 3} litur="#7ab8ff" ljos={0.4} f={(k, t, o) => { const i = Math.floor(k / 3), j = (k % 3) - 1, d = SK.current * HATT(i); o.position.set(X(i) + j * 0.1, Y0 + 0.22, 0.05); o.rotation.set(0, 0, j * -0.1 + 0.25 * Math.sin(t * 5 + i * 2) * (1 - d) - 1.25 * d); o.scale.set(1, 1 - 0.6 * d, 1) }}><capsuleGeometry args={[0.035, 0.42, 6, 12]} /></Agnir>
    <Agnir n={N * 7} litur="#7ab8ff" ljos={0.9} r={0.05} f={(k, t, o) => { const i = k % N, u = (slembi(k, 3) + t * 0.45) % 1; if (slembi(k, 5) > inn(i, t) + 0.05) return false; o.position.set(X(i), Y0 + 0.5 + u * (Y1 - Y0 - 0.75), 0.05); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    <Agnir n={N} litur="#ff9d5c" ljos={0.45} f={(i, t, o) => { const h = 0.08 + 0.85 * inn(i, t - 0.6); o.position.set(X(i) - 0.11 * SU.current * HATT(i), Y1 + h / 2, 0); o.scale.set(1, h, 1) }}><boxGeometry args={[0.2, 1, 0.26]} /></Agnir>
    <Agnir n={N} litur="#ff5a7a" ljos={0.6} f={(i, t, o) => { const h = 1.25 * sud(i, t); if (h < 0.03) return false; o.position.set(X(i), Y1 + h / 2, 0.02); o.scale.set(1, h, 1) }}><boxGeometry args={[0.3, 1, 0.3]} /></Agnir>
    <Merki position={[X(2), Y0 - 0.42, 0.2]} texti="Lágir tónar" flokkur="daufur" /><Merki position={[X(13), Y0 - 0.42, 0.2]} texti={a.sk ? a.t : 'Háir tónar'} flokkur={a.sk ? '' : 'daufur'} />
    {!sima && <Merki position={[-4.2, Y1 + 0.35, 0.2]} hlid={-10} texti="Börkur" flokkur="daufur" />}{a.su > 0.3 && <Merki position={[X(13), Y1 + 1.45, 0.2]} texti="Suð" flokkur={a.su > 0.6 ? 'fremst' : 'daufur'} />}
  </Svid>
}
