import type { ComponentType } from 'react'
import { saekja } from '../svid/net'

type Kafli = () => Promise<{ default: ComponentType<{ heim: () => void }> }>
export const SAEKJA: Record<string, Kafli> = {
  bris: () => import('../bris/Brisid'),
  lifur: () => import('../lifur/Lifur'),
  magi: () => import('../magi/Maginn'),
  tharmar: () => import('../tharmar/Tharmarnir'),
  botnlangi: () => import('../botnlangi/Botnlanginn'),
  auga: () => import('../auga/Augad'),
  eyra: () => import('../eyra/Eyrad'),
  snertiskyn: () => import('../snertiskyn/Snertiskyn'),
  taugarnar: () => import('../forsida/Taugasidur').then((m) => ({ default: m.TaugarnarSida })),
  skynfaeri: () => import('../forsida/Taugasidur').then((m) => ({ default: m.SkynfaeriSida })),
  nef: () => import('../nef/Nefid'),
  utkirtlar: () => import('../utkirtlar/Utkirtlar'),
  brjostid: () => import('../brjostid/Brjostid'),
  fitan: () => import('../fitan/Fitan'),
  naering: () => import('../naering/Naering'),
  innkirtlar: () => import('../innkirtlar/Innkirtlar'),
  munnur: () => import('../munnur/Munnur'),
  rodd: () => import('../munnur/Raddkafli'),
  maena: () => import('../maena/Maena'),
  hjarta: () => import('../hjarta/Hjarta'),
  blodras: () => import('../blodras/Blodras'),
  himna: () => import('../fruman/Himna'),
  kirtlar: () => import('../hormon/Hormonar'),
  ensim: () => import('../melting/Ensim'),
  varnir: () => import('../vornir/Varnir'),
  onaemissaga: () => import('../vornir/saga/Saga'),
  sagapersonur: () => import('../vornir/saga/Personur'),
  frumuskipting: () => import('../fruman/Frumuskipting'),
  melting: () => import('../melting/Melting'),
  nyrun: () => import('../nyru/Nyrun'),
  ondun: () => import('../ondun/Ondun'),
  taugar: () => import('../taugar/Taugar'),
  heili: () => import('../taugakerfi/Taugakerfi'),
  heilinn: () => import('../heilinn/Heilinn'),
  blodid: () => import('../blodid/Blodid'),
  liffaerin: () => import('../liffaerin/Liffaerin'),
  ofnaemi: () => import('../ofnaemi/Ofnaemi'),
  sjukdomar: () => import('../sjukdomar/Sjukdomar'),
  raskanir: () => import('../raskanir/Raskanir'),
  heilkenni: () => import('../heilkenni/Heilkenni'),
  lyf: () => import('../lyfin/Lyfin'),
  vimuefni: () => import('../vimuefni/Vimuefni'),
  aexlun: () => import('../aexlun/Aexlun'),
  sogaedar: () => import('../sogaedar/Sogaedar'),
  fruman: () => import('../fruman/Fruman'),
  grunnur: () => import('../grunnur/Grunnur'),
  upprifjun: () => import('../upprifjun/Upprifjun'),
  jafnvaegi: () => import('../jafnvaegi/Jafnvaegi'),
  vefir: () => import('../vefir/Vefir'),
  hudin: () => import('../hudin/Hudin'),
  'stod-beinvefur': () => import('../stodkerfi/beinvefur/Beinvefur'),
  'stod-beinvoxtur': () => import('../stodkerfi/beinvoxtur/Beinvoxtur'),
  'stod-beinagrind': () => import('../stodkerfi/beinagrind/Beinagrind'),
  'stod-lidir': () => import('../stodkerfi/lidir/Lidir'),
  'stod-alag': () => import('../stodkerfi/alag/Alag'),
  'stod-samdrattur': () => import('../stodkerfi/samdrattur/Samdrattur'),
  'stod-kraftur': () => import('../stodkerfi/kraftur/Kraftur'),
  'stod-orka': () => import('../stodkerfi/orka/Orka'),
  'stod-vodvar': () => import('../stodkerfi/vodvar/Vodvar'),
  'stod-sinar': () => import('../stodkerfi/sinar/Sinar'),
  'stod-sjukdomar': () => import('../stodkerfi/bregst/Bregst'),
}
/** Líkönin sem fyrsti flipi hvers kafla notar. */
const LIK = ['atlas', 'likami', 'liffaeri', 'ondun', 'loft', 'kirtlar', 'kona', 'karl', 'vefir', 'aedar', 'eyru', 'nef']
const LIKON: Record<string, string[]> = {
  grunnur: [...LIK, 'vefjakubbar', 'hud', 'blodfrumur', 'taug'], liffaerin: LIK, jafnvaegi: LIK, upprifjun: LIK, hjarta: ['hjarta'], blodras: ['likami', 'liffaeri', 'aedar'], blodid: ['blodfrumur'], hudin: ['hud'], sogaedar: ['sjuk', 'eitill'], ondun: ['loft', 'ondun', 'geirar', 'lungnaaedar', 'lungnablodra', 'ondunarhimna', 'mark-hemo', 'liffaeri'], taugar: ['taug'], heili: ['heili'], heilinn: ['heili', 'stod-vodvar', 'stod-hond', 'stod-leggur', 'stod-heim'], heilkenni: ['heili'], raskanir: ['heili'],
  maena: ['likami', 'hryggjarsula', 'heili', 'hofud'], taugarnar: ['likami', 'heili', 'hryggjarsula'], skynfaeri: ['hofud'], snertiskyn: ['hud', 'heili', 'hryggjarsula', 'likami'], melting: ['likami', 'liffaeri', 'aedar', 'atlas'], naering: LIK, aexlun: ['kven', 'aexlun'], bris: ['bris', 'liffaeri', 'likami'], lifur: ['lifur', 'lifrarfrumur'], magi: ['atlas', 'likami', 'heili', 'ondun', 'stod-heim', 'mark-omeprazol'], tharmar: ['likami', 'tharmar'], botnlangi: ['likami', 'tharmar', 'stod-heim', 'blodfrumur'], auga: ['auga', 'heili', 'sjonbraut'], eyra: ['eyra', 'heili', 'hofud'], nef: ['nefsnid', 'nefthver', 'nefskutar', 'hofud', 'heili'], utkirtlar: ['utkirtlar', 'hofud', 'heili'], brjostid: ['brjost', 'heili'], fitan: ['likami', 'liffaeri', 'heili', 'lifur', 'hryggjarsula'], munnur: ['munnsnid', 'tennur', 'tonn'], rodd: ['barkakyli', 'raddop', 'munnsnid'], innkirtlar: ['kirtlar', 'atlas', 'loft', 'likami', 'nyrnahetta', 'liffaeri'], kirtlar: ['likami', 'liffaeri', 'aedar', 'kirtlar', 'kona', 'vefir'], ensim: ['protein'], varnir: ['protein'], sjukdomar: ['sjuk'], ofnaemi: ['ofnaemi', 'sjuk', 'vefjakubbar'], fruman: ['fruma'], vefir: ['vefjakubbar'],
  'stod-kraftur': ['stod-armur'],
  'stod-vodvar': ['stod-vodvar', 'stod-hond', 'stod-leggur', 'stod-heim'],
  'stod-sinar': ['stod-leggur', 'stod-vodvar', 'stod-hond', 'stod-heim'],
  'stod-beinvefur': ['stod-bein'],
  'stod-beinvoxtur': ['stod-bein'],
  'stod-beinagrind': ['stod-heim', 'stod-hryggur'],
  'stod-lidir': ['stod-kupa', 'stod-hryggur', 'stod-hond'],
  'stod-alag': ['stod-hond', 'stod-hryggur', 'stod-leggur', 'stod-oxl'],
  'stod-sjukdomar': ['stod-hryggur', 'stod-kupa'],
}
const buid = new Set<string>()
/** Líkaminn á Stoðkerfisflipanum og heila- og mænulíkanið á Heilaflipanum. */
export const forsaekjaStod = () => saekja('stod-heim')
export const forsaekjaHeila = () => { saekja('heilamaena'); saekja('hofud') }
/** Byrjar að sækja kafla um leið og músin fer yfir hann eða fingur snertir hann. */
export function forsaekja(sida: string) {
  const slod = sida.split('/')[0]
  if (buid.has(slod) || !SAEKJA[slod]) return
  buid.add(slod); SAEKJA[slod]().catch(() => buid.delete(slod)); LIKON[slod]?.forEach(saekja)
}
