import * as THREE from 'three'
import { nytt, type Inn, type Stada } from './kalk-likan'

/** Skjánum er skipt í sal þjónsins og þrjá reiti inni í líkamanum. Allt er reiknað í punktum hér svo myndin, snertisvæðin og textinn haldist saman. */
export interface Reitur { cx: number; cy: number; w: number; h: number }
export interface Utlit { simi: boolean; w: number; h: number; sal: Reitur; /** Sviðið sjálft, án mælisins. */ stage: Reitur; reitir: Reitur[]; /** Punktar á hverja einingu í reit. */ kv: number; /** Hve mikið reitirnir eru snúnir, 0 í síma og hálfur hringur í tölvu. */ snua: number; /** Einingar á punkt í z = 0. */ k: number; salKv: number }
/** Reitur er 1 á breidd og 1,6 á hæð í sinni eigin hnitum. Flæðið er niður á við. */
export const RB = 1, RH = 1.6
export const FOV = 30, FJARLAEGD = 30
/** Salurinn er 3,0 á breidd og 3,2 á hæð. */
export const SB = 3.0, SH = 3.2
export const K = (h: number) => (2 * Math.tan((FOV * Math.PI) / 360) * FJARLAEGD) / h

export function utlit(w: number, h: number, nedst: number): Utlit {
  const k = K(h)
  if (w < 760) {
    const brei = 8, rb = (w - 2 * 10 - 2 * brei) / 3, kv = rb / (RB + 0.1), rh = RH * kv + 8, cyR = h - nedst - 38 - rh / 2
    const sh = cyR - rh / 2 - 44 - 58, sal = { cx: w / 2, cy: 58 + sh / 2, w: w - 8, h: sh }, stage = { ...sal, cx: sal.cx + 22, w: sal.w - 44 }
    return { simi: true, w, h, sal, stage, reitir: [0, 1, 2].map((i) => ({ cx: 10 + rb / 2 + i * (rb + brei), cy: cyR, w: rb, h: rh })), kv, snua: 0, k, salKv: Math.min(stage.w / (SB + 0.1), stage.h / (SH + 0.1)) }
  }
  const x0 = 32 + Math.min(350, w * 0.3) + 34, fri = w - 24 - x0, salB = Math.round(fri * 0.54), dalkB = fri - salB - 16
  const topp = 76, botn = h - nedst - 22, hh = botn - topp, rh = (hh - 2 * 12) / 3
  const kv = Math.min(dalkB / (RH + 0.1), rh / (RB + 0.1)), sal = { cx: x0 + salB / 2, cy: topp + hh / 2, w: salB, h: hh }, stage = { ...sal, cx: sal.cx + 22, w: sal.w - 44 }
  return { simi: false, w, h, sal, stage, reitir: [0, 1, 2].map((i) => ({ cx: x0 + salB + 16 + dalkB / 2, cy: topp + rh / 2 + i * (rh + 12), w: dalkB, h: rh })), kv, snua: Math.PI / 2, k, salKv: Math.min(stage.w / (SB + 0.1), stage.h / (SH + 0.1)) }
}
/** Punktur á skjánum yfir í hnit reitsins, þar sem flæðið er niður á við. */
export function tilReits(U: Utlit, i: number, px: number, py: number): [number, number] {
  const r = U.reitir[i], dx = (px - r.cx) / U.kv, dy = -(py - r.cy) / U.kv, c = Math.cos(-U.snua), s = Math.sin(-U.snua)
  return [dx * c - dy * s, dx * s + dy * c]
}
export const reitUr = (U: Utlit, x: number, y: number): [number, number] => { const c = Math.cos(U.snua), s = Math.sin(U.snua); return [x * c - y * s, x * s + y * c] }

/** Allt sem senurnar deila og breytist í hverjum ramma. React sér þetta ekki. */
export interface Bord {
  S: Stada; inn: Inn; lokT: number; t: number
  /** Fingurinn í hverjum reit, í hnitum reitsins. */
  fingur: { x: number; y: number; a: number; hradi: number }[]
  /** D-vítamín sameindin sem er dregin: hnit í reit 3 eða null. */
  dreg: { x: number; y: number } | null
  /** Hver sameind er í lifrinni (0), á leiðinni í nýrað (1) eða farin (2). */
  orbar: { s: number; t: number }[]
  /** Þessir tímar í sekúndum síðan leikur hófst. */
  skjalfti: number; hendur: number
  atvik: { t: string; x?: number; y?: number; i?: number }[]
  ostur: number; fasta: number; nidurg: number
  U: Utlit
}
export const nyttBord = (fra?: number): Bord => ({ S: nytt(fra), inn: { bein: 0, nyra: false }, lokT: 0, t: 0, fingur: [0, 1, 2].map(() => ({ x: 0, y: 0, a: 0, hradi: 0 })), dreg: null, orbar: [], skjalfti: 0, hendur: 0, atvik: [], ostur: 0, fasta: 0, nidurg: 0, U: utlit(1440, 900, 90) })

/** Skjátexti, tölur og litir sem nokkrir hlutar nota. */
export const LITIR = { bein: '#e8dcc0', beinDokk: '#8a6b4a', blod: '#c8283a', kalk: '#fff1b8', fosfat: '#ff9a3c', dvit: '#ffd24a', nyra: '#6fd3c9', gut: '#f0a8b0' }
export const glow = (() => {
  let t: THREE.CanvasTexture | null = null
  return () => {
    if (t) return t
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d')!, g = x.createRadialGradient(32, 32, 0, 32, 32, 32)
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64)
    return (t = new THREE.CanvasTexture(c))
  }
})()
