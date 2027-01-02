import { Suspense, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Hluti, Sledi, Takkar, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useMjukt, type P3 } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { glerefni, Leiksvid, slembi, Strigi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { kjarnar, saman, type Fruman, bladraVerk, gangurVerk } from './frumur'
import { MJO } from './Likon'
import { iSneidum } from '../svid/sneidar'

type Kirtill = 'vanga' | 'kjalka' | 'tungu' | 'kinn'
/** thunnt er hlutfall frumna sem losa þunnan vökva með amýlasa. Hinar losa slím. */
const KIRTLAR: Record<Kirtill, { n: string; thunnt: number; x: string }> = {
  vanga: { n: 'Vanga', thunnt: 1, x: 'Næstum allar frumurnar losa þunnt munnvatn með amýlasa.' },
  kjalka: { n: 'Kjálkabarðs', thunnt: 0.7, x: 'Hér losa sumar frumur þunnt munnvatn og aðrar slím.' },
  tungu: { n: 'Tungudals', thunnt: 0.35, x: 'Líka blandaður kirtill. Slímið smyr matinn svo hann renni niður.' },
  kinn: { n: 'Smákirtlar í kinn', thunnt: 0, x: 'Örsmáir kirtlar í kinninni losa bara slím.' },
}
const NA = '#ffd24a', K = '#c58cff', CL = '#6fe08a', BIK = '#5ab8ff', THUNN = '#d86a7a', SLIM = '#c8d8e8'
const X0 = -4.6, LOK = 7.4, R0 = 0.78, R1 = 1.75, BYRJUN = -2.1
/** Styrkur í munnvatninu þegar það kemur út. s er 0 í hvíld og 1 við hámarksrennsli. Blóðvökvi er til samanburðar. */
const styrkur = (s: number) => ({ na: 15 + 68 * s, cl: 15 + 47 * s, k: 30 - 13 * s })
function Agnirnar({ s }: { s: number }) {
  const S = useMjukt(s, 1.2), f = useRef(0), n = 168
  useFrame((_, dt) => { f.current += Math.min(dt, 0.05) * (0.035 + 0.17 * S.current) })
  const teg = (i: number) => (i % 14 < 6 ? 0 : i % 14 < 11 ? 1 : i % 14 < 12 ? 2 : 3), lit = useMemo(() => [NA, CL, K, BIK].map((c) => new THREE.Color(c)), [])
  return <Agnir n={n} litur="#fff" ljos={0.5} lita={(i, c) => { c.copy(lit[teg(i)]) }} f={(i, t, o) => {
    const T = teg(i), u = (slembi(i) + f.current * (0.85 + 0.3 * slembi(i, 9))) % 1, x = X0 - 0.4 + u * (LOK - X0 + 0.4), w = slembi(i, 1) * 6.283, r = 0.55 * Math.sqrt(slembi(i, 2)), ut = BYRJUN + 0.6 + slembi(i, 3) * (LOK - BYRJUN - 2.2)
    let q = r, st = 1
    if (T < 2) { const eftir = T ? 0.14 + 0.45 * S.current : 0.11 + 0.47 * S.current; if (slembi(i, 4) > eftir) { const d = (x - ut) / 1.1; if (d > 1) return false; if (d > 0) { q = r + (2.3 - r) * d; st = d > 0.75 ? (1 - d) * 4 : 1 } } }
    else if (slembi(i, 4) > (T === 2 ? 0.12 : 0.2)) { const inn = T === 2 && slembi(i, 6) < 0.45 * S.current ? 99 : ut, d = (x - inn) / 1.1; if (d < 0) return false; if (d < 1) { q = 2.3 + (r - 2.3) * d; st = Math.min(1, d * 4) } }
    const v = w + 0.25 * Math.sin(t + i), bl = x < BYRJUN ? 1 : 0; if (bl && q > 0.7) q = 0.7
    o.position.set(x, Math.sin(v) * q, Math.cos(v) * q); o.scale.setScalar(st * 0.115 * Math.min(1, u / 0.04, (1 - u) / 0.05))
  }}><sphereGeometry args={[1, 16, 12]} /></Agnir>
}
/** Amýlasi eða slím sem frumurnar losa út í holið. */
function Afurdir({ s, thunnt }: { s: number; thunnt: number }) {
  const S = useMjukt(s, 1.2), f = useRef(0), a = useMemo(() => new THREE.Color('#ff7a90'), []), b = useMemo(() => new THREE.Color('#e6f2ff'), [])
  useFrame((_, dt) => { f.current += Math.min(dt, 0.05) * (0.03 + 0.14 * S.current) })
  return <Agnir n={46} litur="#fff" lita={(i, c) => { c.copy(slembi(i, 7) < thunnt ? a : b) }} f={(i, t, o) => { const u = (slembi(i, 8) + f.current) % 1, x = X0 + u * (LOK - X0), w = slembi(i, 5) * 6.283, q0 = 0.5 * slembi(i, 6), d = Math.min(1, u / 0.12), q = 1.6 + (q0 - 1.6) * d, slim = slembi(i, 7) >= thunnt; o.position.set(x + (1 - d) * (slembi(i, 9) - 0.5) * 1.5, Math.sin(w) * q, Math.cos(w) * q); o.rotation.set(t + i, i, 0); const k = Math.min(1, u / 0.03, (1 - u) / 0.05); o.scale.set(k * (slim ? 0.36 : 0.15), k * (slim ? 0.07 : 0.15), k * (slim ? 0.07 : 0.15)) }}><icosahedronGeometry args={[1, 1]} /></Agnir>
}
function Senan({ s, kirtill }: { s: number; kirtill: Kirtill }) {
  const th = KIRTLAR[kirtill].thunnt
  const { thunnar, slimug, kj, gg, gk, ytri } = useMemo(() => iSneidum(`munnvatn ${th}`, function* () {
    const b = yield* bladraVerk(30, 0.8, 2.35, (c) => c.z < 0.75 && !(c.x > 1.05 && Math.hypot(c.y, c.z) < 1.05)), flyt = (f: Fruman[]) => { f.forEach((x) => { x.geo.translate(X0, 0, 0); x.c.x += X0 }); return f }
    flyt(b); const A = b.filter((_, i) => slembi(i, 31) < th), B = b.filter((_, i) => slembi(i, 31) >= th), g = yield* gangurVerk(BYRJUN, LOK - BYRJUN, R0, R1, 9, 9, 1.05, { k: 0.13, bil: 0.02 }), m = new THREE.Vector3(X0, 0, 0)
    return { thunnar: saman(A), slimug: saman(B), kj: kjarnar(b, 0.26, (c) => { const d = c.clone().sub(m); return d.multiplyScalar(1.28).add(m).toArray() as P3 }), gg: saman(g), gk: kjarnar(g, 0.22, (c) => [c.x, c.y * 1.05, c.z * 1.05]), ytri: glerefni('#ffb0c0', 0.5) }
  }), [th])
  const auka = useMemo(() => [new THREE.Vector3(-6.6, 3.7, -2.6), new THREE.Vector3(-6.9, -3.5, -2.2), new THREE.Vector3(-3.2, 4.4, -4)], []), aukag = useMemo(() => iSneidum('munnvatn aukablöðrur', function* () { return saman(yield* bladraVerk(26, 0.6, 2, () => true)) }), [])
  return <group>
    <Hluti key={`a${th}`} geo={thunnar} gerd={{ a: THUNN, b: '#8a3a54', tid: 3.4, hryf: 0.012, blodrur: 0.5, btid: 7 }} birta={0.94} /><Hluti key={`b${th}`} geo={slimug} gerd={{ a: SLIM, b: '#8ea6bc', tid: 2, hryf: 0.01, blodrur: 0.7, btid: 4 }} birta={0.94} />
    <Hluti key={`k${th}`} geo={kj} gerd={{ a: '#5a3a8a', b: '#341e5c', tid: 5 }} /><Hluti key={`g${th}`} geo={gg} gerd={{ a: '#d8a070', b: '#8e5c3c', tid: 1.6, hryf: 0.012 }} birta={0.95} /><Hluti key={`h${th}`} geo={gk} gerd={{ a: '#5a3a8a', b: '#341e5c', tid: 5 }} />
    {auka.map((p, i) => <mesh key={i} position={p} geometry={aukag} material={ytri} raycast={() => null} renderOrder={6} />)}
    <Agnirnar s={s} /><Afurdir s={s} thunnt={th} />
    {!MJO && <><Merki position={[X0, 2.4, 0]} hlid={0} texti="Kirtilblaðra" flokkur="daufur" /><Merki position={[3, 1.9, 0]} texti="Gangur" flokkur="daufur" /></>}
  </group>
}
const RED = 142, REDCL = 106, REDK = 4.2
export default function Munnvatnid({ ramma }: { ramma: Rammi }) {
  const [s, setS] = useState(0), [k, setK] = useState<Kirtill>('vanga'), v = styrkur(s), ml = 0.5 * 20 ** s
  const maelar: [string, number, number, string, string][] = [['Natríum', v.na, RED, NA, `${Math.round(v.na)}`], ['Klóríð', v.cl, REDCL, CL, `${Math.round(v.cl)}`], ['Kalíum', v.k, REDK, K, `${Math.round(v.k)}`]]
  return <Leiksvid {...ramma} lykill={k} blad={<><Takkar merki="Kirtill" kostir={(Object.keys(KIRTLAR) as Kirtill[]).map((x) => [x, KIRTLAR[x].n])} gildi={k} velja={setK} /><h2>{s < 0.3 ? 'Gangurinn tekur saltið til baka' : s < 0.75 ? 'Munnvatnið fer hraðar hjá' : 'Gangurinn nær ekki að vinna'}</h2>
    {s === 0 && <Mal className="smatt">Gangurinn sparar líkamanum salt. Auktu rennslið og sjáðu hvenær hann hefur ekki undan. <H b="Gu 775, 776" /></Mal>}
    <Mal>{s < 0.55 ? <>Blaðran losar vökva sem er næstum jafn saltur og blóðvökvinn. Gangurinn dælir natríum burt, klóríð eltir og kalíum fer í staðinn. <H b="Gu 775" /></> : <>Blaðran getur losað tuttugufalt meira en í hvíld. Þá þýtur vökvinn um ganginn og meira salt verður eftir í munnvatninu. <H b="Gu 776" /></>}</Mal>
    <Sledi n="Rennsli" v={s} set={setS} gildi={s < 0.02 ? 'hvíld, um 0,5 ml á mínútu' : s > 0.98 ? 'hámark' : `um ${ml < 3 ? ml.toFixed(1).replace('.', ',') : Math.round(ml)} ml á mínútu`} />
    <div className="lifrarmaelar">{maelar.map(([n, g, r, c, t]) => <div key={n}><span>{n} <b style={{ color: c }}>{t}</b></span><i><em style={{ width: `${Math.min(100, (g / (n === 'Kalíum' ? 32 : 150)) * 100)}%`, background: c, opacity: 0.55 }} /><u style={{ left: `${(r / (n === 'Kalíum' ? 32 : 150)) * 100 - 1}%`, width: 4, background: '#ffe6dc' }} /></i></div>)}</div>
    <Mal className="smatt">{KIRTLAR[k].x} Ljósa strikið sýnir blóðvökva og tölurnar eru mEq/L. Í hvíld er bíkarbónat tvöfalt til þrefalt á við blóðvökva. <H b="Gu 775, 776" /></Mal></>}>
    <Strigi horn={{ fra: MJO ? [1.4, 7, 30] : [2.6, 6.4, 21], a: [MJO ? 1.2 : 0.6, MJO ? -3.4 : -0.2, 0] }} hlidrun={0.13} min={5} max={70} ljomi={0.24} lysing="Kirtilblaðra og gangur í munnvatnskirtli, opnuð framan frá"><Suspense fallback={null}><Senan s={s} kirtill={k} /></Suspense></Strigi>
  </Leiksvid>
}
