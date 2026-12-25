/** Það sem Concerta og Elvanse eiga sameiginlegt: brautir í heilanum, áhrif á líffærin og aukaverkanir. */
import { HOFUD, type Aukaverkun } from '../aukaverkanir'
import type { Ahrif, Braut, Texti } from '../gogn'

type P3 = [number, number, number]
/** Litir boðefnis og lyfja í senum, línuritum og skýringum. */
export const DOP = '#ff9ad0', AMF = '#ffd24a', LYS = '#7fb2ff', CON = '#5fdcc8', JON = '#b98cff', FERJA = '#e8d24a'

/* ---------- Brautir í heilanum ---------- */
const VTA: P3 = [0.04, 6.85, 0], LC: P3 = [0.05, 6.75, -0.2]
const NORLIT = '#7fd4ff'
const einb = (med: Texti): Braut => ({
  id: 'einbeiting', n: 'Einbeiting', litur: DOP, efni: 'Dópamín', upp: { p: VTA, n: 'Miðheili' }, hlutar: ['ennisblad'], med,
  leidir: [[VTA, [0.08, 6.93, 0.18], [0.13, 7.0, 0.4], [0.2, 7.12, 0.6]], [VTA, [0.08, 6.94, 0.2], [0.15, 7.12, 0.42], [0.22, 7.4, 0.55]], [VTA, [0.08, 6.92, 0.16], [0.12, 6.95, 0.4], [0.18, 6.95, 0.62]]],
  mark: [{ p: [0.2, 7.16, 0.6], r: [0.16, 0.28, 0.12], n: 'Framheilabörkur', hl: 40 }],
  an: { h: 'Framheilinn heldur þér við efnið', x: 'Framhluti ennisbarkar sér um áætlanir, dómgreind og rökhugsun. Dópamínfrumur í miðheila teygja síma þangað og boð þeirra skipta miklu fyrir hugsun og athygli.', b: '255', r: ['engert'] },
})
const hvot = (med: Texti): Braut => ({
  id: 'ahugi', n: 'Áhugi', litur: DOP, efni: 'Dópamín', upp: { p: VTA, n: 'Miðheili' }, hlutar: ['djupkjarnar'], med,
  leidir: [[VTA, [0.07, 6.89, 0.1], [0.11, 6.94, 0.22], [0.13, 6.97, 0.3]], [VTA, [0.09, 6.92, 0.08], [0.16, 6.98, 0.18], [0.19, 7.03, 0.27]]],
  mark: [{ p: [0.15, 6.99, 0.3], r: [0.08, 0.08, 0.08], n: 'Accumbens-kjarni', hl: 40 }],
  an: { h: 'Umbun gefur drifkraft', x: 'Önnur dópamínbraut úr miðheila fer í accumbens-kjarnann. Hún tengist hvöt: hvað dregur þig áfram og hvað þér finnst þess virði að gera.', r: ['engert'] },
})
const vaka = (med: Texti): Braut => ({
  id: 'vaka', n: 'Vaka', litur: NORLIT, efni: 'Noradrenalín', upp: { p: LC, n: 'Bláskák (locus coeruleus)' }, hlutar: ['ennisblad', 'hvirfilblad', 'hreyfiborkur', 'skynborkur'], med,
  leidir: [[LC, [0.08, 6.92, -0.1], [0.13, 7.0, 0.2], [0.18, 7.1, 0.6]], [LC, [0.09, 6.98, -0.12], [0.18, 7.3, 0.2], [0.24, 7.6, 0.25]], [LC, [0.09, 7, -0.2], [0.2, 7.35, -0.2], [0.26, 7.65, -0.25]], [LC, [0.09, 6.95, -0.3], [0.2, 7.2, -0.55], [0.24, 7.4, -0.75]], [LC, [0.12, 6.72, -0.35], [0.2, 6.68, -0.5]]],
  mark: [{ p: [0.2, 7.12, 0.6], r: [0.12, 0.2, 0.1] }, { p: [0.25, 7.6, 0.22], r: [0.12, 0.08, 0.16], n: 'Nær allur heilinn', hl: 40 }, { p: [0.26, 7.63, -0.25], r: [0.12, 0.08, 0.16] }, { p: [0.24, 7.36, -0.74], r: [0.12, 0.16, 0.1] }, { p: [0.2, 6.68, -0.52], r: [0.12, 0.1, 0.1] }],
  an: { h: 'Kveikt á árvekninni', x: 'Lítill kjarni í heilastofni, bláskák (locus coeruleus), sendir noradrenalín um nær allan heilann. Noradrenalín á þátt í að vekja þig. Í tilraunum á músum réð virkni kjarnans því hvort þær vöknuðu eða sofnuðu.', b: '234', r: ['carter'] },
})
export const adhd = (c: boolean) => [
  einb({ h: 'Skýrari boð í framheilanum', x: `${c ? 'Lyfið lokar ferjunum, svo dópamín og noradrenalín hækka' : 'Lyfið losar dópamín og noradrenalín, svo bæði hækka'} í framheilaberkinum. Hóflegt magn styrkir athyglina. Of mikið magn hefur öfug áhrif og truflar hana.`, r: ['arnsten', c ? 'hannestad' : 'childress'] }),
  hvot({ h: 'Meira dópamín í umbunarbrautinni', x: c ? 'Dópamín hækkar líka í djúpkjörnum heilans. Það tengist hvöt og drifkrafti. Um leið virðist matur höfða minna til manns.' : 'Dópamín hækkar líka hér. Það tengist hvöt og drifkrafti. Sömu áhrif skýra af hverju hægt er að misnota lyfið.', r: c ? ['volkow', 'engert', 'vedrenne'] : ['delapena', 'engert', 'kammerer'] }),
  vaka({ h: 'Meira noradrenalín, meiri vaka', x: `${c ? 'Metýlfenídat lokar líka noradrenalínferjunni' : 'Dexamfetamín virkar líka á noradrenalínferjuna'}, svo boðefnið staldrar lengur við. Börn og unglingar á örvandi lyfjum voru lengur að sofna og sváfu skemur.`, r: [c ? 'hannestad' : 'childress', 'kidwell'] }),
]

/* ---------- Áhrif á líffærin ---------- */
export const athygli = (r: string[]): Ahrif => ({ id: 'athygli', n: 'Athygli', p: [0.3, 7.25, 0.6], hl: 90, lif: ['heili'], m: 'Betri athygli', an: { h: 'Athyglin', x: 'Framhluti ennisbarkar sér um áætlanir, dómgreind og rökhugsun.', b: '255' }, med: { h: 'Einkenni ADHD minnka', x: 'Meira dópamín og noradrenalín í framheila styrkir athyglina. Í rannsóknum minnka einkennin að meðaltali meira en með lyfleysu.', r } })
export const svefn: Ahrif = { id: 'svefn', n: 'Svefn', p: [0, 6.75, -0.6], hl: -90, lif: ['heili'], sv: 'heilastofn', m: 'Lengur að sofna', an: { h: 'Svefn og vaka', x: 'Noradrenalín á þátt í að vekja þig úr djúpum svefni.', b: '234' }, med: { h: 'Erfiðara að sofna', x: 'Lyfið eykur noradrenalín, sem heldur manni vakandi. Börn og unglingar á örvandi lyfjum voru lengur að sofna og sváfu skemur.', b: '234', r: ['kidwell'] } }
export const HJAN: Texti = { h: 'Venjulegur hjartsláttur', x: 'Driftaugar losa noradrenalín. Það sest á beta-viðtaka og lætur hjartað slá hraðar og fastar.', b: '272' }
export const AEAN: Texti = { h: 'Æðarnar', x: 'Noradrenalín frá driftaugum sest líka á viðtaka í æðum og hefur þannig áhrif á blóðþrýstinginn.', b: '272' }
export const LYST: Texti = { h: 'Matarlystin', x: 'Undirstúkan stýrir hungri og seddu.', b: '251' }

/* ---------- Aukaverkanir ---------- */
export const THURR = (n: string): Partial<Aukaverkun> => ({ h: 'Af hverju þornar munnurinn?', x: `${n} eykur noradrenalín, boðefni semjuhluta taugakerfisins. Þegar semjuhlutinn hefur yfirhöndina, til dæmis í streitu, þornar munnurinn.`, b: '272, 460' })
export const LYSTARLEYSI = (n: string): Partial<Aukaverkun> => ({ h: 'Hungrið byrjar í heilanum', x: `Dópamín og noradrenalín hafa áhrif á hungur, seddu og hversu freistandi matur er. ${n} eykur bæði boðefnin.`, b: '251', r: ['vangestel'] })
export const HJARTALANGT: Aukaverkun = { id: 'hjarta', n: 'Hjarta og æðar', alv: true, kort: 'hjarta', h: 'Tengsl við háþrýsting eftir langa notkun', x: 'Í sænskri rannsókn á fólki með ADHD var háþrýstingur algengari hjá þeim sem höfðu notað ADHD-lyf í mörg ár. Slík rannsókn sýnir tengsl en sannar ekki að lyfin séu orsökin.', r: ['zhang24'] }
export const gedrof = (n: number, t: string): Aukaverkun => ({ id: 'gedrof', n: 'Geðrof', p: HOFUD, lyf: n, af: 1000, alv: true, hopur: `110.923 á aldrinum 13 til 25 ára á ${t}. Enginn lyfleysuhópur.`, rh: ['moran'], h: 'Mjög sjaldgæft en alvarlegt', x: 'Í geðrofi missir fólk tengsl við raunveruleikann, sér til dæmis eða heyrir það sem er ekki til staðar. Tölurnar segja hve margir greindust. Þær sanna ekki að lyfið hafi valdið því.' })
