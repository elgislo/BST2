import { Suspense, useEffect, useState, type ReactNode } from 'react'
import { H } from '../components/Smatt'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof, type Spurn } from '../svid/Prof'
import { Taugamot } from '../taugar/Senur'
import { Aras, Cox, Ferja, gefa, KM, Likami, Magaslim, Medferd, nullaKM, Sar, type Krabbalyf } from './Senur'

type Ham = 'concerta' | 'zoloft' | 'ibufen' | 'krabbalyf' | 'prof'
interface T { t: string; h: string; x: string; b?: string; r?: string[]; an?: [string, string, string?, string[]?] }
const DOP = '#ff9ad0', SER = '#ffc24a'
const S: Record<Exclude<Ham, 'prof'>, T[]> = {
  concerta: [
    { t: 'Taugamótin', h: 'Dópamínið staldrar lengur við', x: 'Lyfið lokar ferjunum sem sækja dópamín aftur. Styrkurinn í taugamótabilinu hækkar og boðin verða sterkari.', r: ['volkow'], an: ['Venjuleg endurupptaka', 'Ferjur í símahnúðnum sækja dópamínið fljótt aftur. Þannig stöðvast boðið.', '234, 235'] },
    { t: 'Ferjan', h: 'Tappi í ferjunni', x: 'Metýlfenídat er virka efnið í Concerta. Það sest í miðju dópamínferjunnar. Lyfið lokar líka noradrenalínferjunni.', r: ['volkow', 'hannestad'], an: ['Dópamínferjan', 'Próteinið situr í himnu símahnúðsins. Það flytur dópamín inn með hjálp natríumjóna.', undefined, ['wang13']] },
    { t: 'Líkaminn', h: 'Einn dagur með Concerta', x: 'Dragðu klukkuna. Hylkið losar lyfið smám saman yfir daginn.', r: ['swanson'] },
  ],
  zoloft: [
    { t: 'Taugamótin', h: 'Serótónínið staldrar lengur við', x: 'Zoloft er SSRI-lyf. Það hindrar endurupptöku serótóníns, svo meira af því er eftir í taugamótabilinu.', b: '234', an: ['Venjuleg endurupptaka', 'Ferjur í símahnúðnum sækja serótónín aftur. Það tengist skapi, svefni og matarlyst.', '234, 235'] },
    { t: 'Ferjan', h: 'Sertralín í vasanum', x: 'Sertralín er virka efnið í Zoloft. Það læsir ferjunni með opið út. Serótónín kemst þá ekki inn.', r: ['wang13'], an: ['Serótónínferjan', 'Ferjan opnast út, tekur serótónín og natríum og opnast svo inn.', undefined, ['wang13']] },
    { t: 'Vikurnar', h: 'Af hverju vikur?', x: '', r: ['blier'] },
  ],
  ibufen: [
    { t: 'Sárið', h: 'Minna prostaglandín', x: 'Íbúfen hindrar ensímið COX. Minna verður til af prostaglandíni, svo verkjaneminn róast og bólgan minnkar.', b: '280, 326', r: ['ouellet'], an: ['Sár kallar á prostaglandín', 'Skaddaðar frumur mynda ensímið COX-2. Það býr til prostaglandín. Það æsir verkjanema og eykur bólgu.', '280, 326', ['ouellet']] },
    { t: 'Ensímið', h: 'Íbúprófen fyllir göngin', x: 'Lyfið sest þar sem arakídonsýran á að vera. Ekkert prostaglandín kemur út.', r: ['orlando'], an: ['COX-2 að störfum', 'Arakídonsýra úr frumuhimnunni fer inn um göng. Ensímið breytir henni og úr verður prostaglandín.', '325', ['orlando', 'ouellet']] },
    { t: 'Maginn', h: 'Aukaverkunin', x: 'Íbúfen gerir ekki greinarmun á COX-1 og COX-2. Slímhúðin missir vörnina og sýran nær til frumnanna. Stórir skammtar til langs tíma fjórfalda um það bil hættu á blæðingu og sári.', r: ['ouellet', 'bhala'], an: ['COX-1 ver magann', 'Í maganum er COX-1 alltaf að. Það myndar prostaglandín sem tekur þátt í að vernda slímhúðina.', undefined, ['ouellet']] },
    { t: 'Hitinn', h: 'Hiti lækkar', x: 'Lyfið minnkar prostaglandín við undirstúku. Hitastillirinn fer aftur niður á eðlilegt stig.', b: '500', an: ['Hvernig verður hiti til?', 'Átfrumur losa hitavald. Hann lætur frumur við undirstúku mynda prostaglandín sem stillir líkamshitann hærra.', '500'] },
  ],
  krabbalyf: [
    { t: 'Árásin', h: '', x: '' },
    { t: 'Meðferðin', h: '', x: '' },
  ],
}
const KL: Record<Krabbalyf, { n: string; an: string; x: string; r: string[] }> = {
  paklitaxel: { n: 'Paklítaxel', an: 'Frumuspólan er með tvö skaut. Hvor dótturfruma fær eitt eintak af hverjum litningi.', x: 'Spólan fær aukaskaut. Litningarnir dreifast ójafnt og dótturfrumurnar deyja.', r: ['zasadil'] },
  cisplatin: { n: 'Cisplatín', an: 'DNA er heilt og fruman getur afritað það fyrir næstu skiptingu.', x: 'Platína tengir saman púrínbasa í DNA. Viðgerð truflast og fruman fer í stýrðan frumudauða.', r: ['dasari'] },
  doxorubisin: { n: 'Doxórúbisín', an: 'DNA er heilt og fruman getur afritað það fyrir næstu skiptingu.', x: 'Lyfið skemmir DNA og ýtir undir hvarfgjarnt súrefni sem skemmir frumuna enn meira.', r: ['kciuk'] },
}
const SPURN: Spurn[] = [
  { q: 'Hvernig virkar Concerta á taugamótin?', o: ['Það lokar ferjum sem taka upp dópamín og noradrenalín', 'Það örvar dópamínviðtaka beint', 'Það brýtur niður dópamín', 'Það lokar kalsíumgöngum'], x: 'Boðefnið er þá lengur í taugamótabilinu.', r: ['volkow', 'hannestad'] },
  { q: 'Hvaða áhrif hefur metýlfenídat á hjarta og æðar að meðaltali?', o: ['Púls og blóðþrýstingur hækka lítillega', 'Púlsinn lækkar mikið', 'Engin mælanleg', 'Blóðþrýstingur hrynur'], x: 'Meðaltalið í rannsóknum á fullorðnum var 5,7 slög og 2,0 mmHg.', r: ['mick'] },
  { q: 'Hvað er algeng aukaverkun metýlfenídats?', o: ['Minni matarlyst', 'Hárlos', 'Magablæðing', 'Hósti'], x: 'Lystarleysi, kviðverkir og svefnvandi sjást oftar en með lyfleysu.', r: ['holmskov', 'faraone'] },
  { q: 'Hvað stendur SSRI fyrir?', o: ['Sértækur serótónín-endurupptökuhemill', 'Sterkt sterabundið róandi lyf', 'Serótónínviðtakaörvi', 'Sértækur svefnlyfjahemill'], x: 'Á ensku: selective serotonin reuptake inhibitor.', b: '234' },
  { q: 'Af hverju tekur Zoloft oft vikur að virka?', o: ['Sjálfviðtakar þurfa fyrst að verða ónæmari', 'Lyfið safnast upp í beinum', 'Ferjan lokast ekki fyrr en eftir mánuð', 'Maginn þarf að venjast lyfinu'], x: 'Í byrjun hægja sjálfviðtakarnir á boðum taugafrumnanna. Sú bremsa dofnar með tímanum.', r: ['blier'] },
  { q: 'Hvaða ensím hindrar íbúfen?', o: ['COX', 'Pepsín', 'Víxlrita', 'Amýlasa'], x: 'Bæði COX-1 og COX-2.', b: '326', r: ['ouellet'] },
  { q: 'Hvað gerir prostaglandín við verkjanema?', o: ['Æsir þá', 'Deyfir þá', 'Drepur þá', 'Ekkert'], x: 'Þess vegna minnkar verkur þegar myndun þess er stöðvuð.', b: '280' },
  { q: 'Af hverju getur íbúfen skaðað magann?', o: ['COX-1 hættir að vernda slímhúðina', 'Lyfið er sterk sýra sem brennir', 'Það stöðvar gall', 'Það drepur þarmabakteríur'], x: 'Lyfið velur ekki á milli COX-1 og COX-2.', r: ['ouellet'] },
  { q: 'Hvernig lækkar íbúfen hita?', o: ['Minna prostaglandín við undirstúku', 'Meiri sviti vegna adrenalíns', 'Hægari hjartsláttur', 'Minni skjaldkirtilshormón'], x: 'Hitastillirinn í undirstúku fer aftur niður.', b: '500' },
  { q: 'Af hverju missa margir hárið í krabbameinslyfjameðferð?', o: ['Frumur í hársekkjum skipta sér hratt', 'Lyfin leysa upp hárið', 'Blóðþrýstingur lækkar', 'Æxlið tekur næringu hársins'], x: 'Lyfin hitta allar frumur sem skipta sér hratt.', b: '63, 99' },
  { q: 'Af hverju eykst sýkingarhætta í krabbameinslyfjameðferð?', o: ['Beinmergurinn myndar færri hvít blóðkorn', 'Húðin þynnist', 'Lyfin innihalda bakteríur', 'Eitlarnir eru fjarlægðir'], x: 'Frumur í rauðum beinmerg skipta sér hratt.', b: '63' },
  { q: 'Af hverju eru oft notuð tvö eða fleiri krabbameinslyf saman?', o: ['Sumar æxlisfrumur þola eitt lyf en ekki annað', 'Þá þarf ekki skurðaðgerð', 'Annað lyfið er alltaf lyfleysa', 'Til að forðast allar aukaverkanir'], x: 'Eitt lyf drepur næmu frumurnar en þær þolnu fjölga sér áfram.', b: '63', r: ['dasari'] },
]
const HORN: Record<string, Horn> = { mot: { fra: [1.5, 2.4, 15], a: [0.2, 0.55, 0] }, ferja: { fra: [1.6, 0.4, 13], a: [0.6, -0.5, 0] }, cox: { fra: [1.2, 0, 13.5], a: [0.6, -0.6, 0] }, vefur: { fra: [1.2, 1.2, 15], a: [0.4, -0.5, 0] }, magi: { fra: [1.2, 1.2, 15], a: [0.3, -0.5, 0] }, lik: { fra: [1, 5.2, 12], a: [0, 4.6, 0] }, hofud: { fra: [1.6, 7, 6.5], a: [0, 6.7, 0] }, aras: { fra: [0.8, 0.6, 14.5], a: [0.7, -0.35, 0] }, med: { fra: [1.4, 0.4, 16], a: [1.6, -0.5, 0] } }
const Strengur = ({ s, i, fara }: { s: T[]; i: number; fara: (n: number) => void }) => <ol className="leidarkort">{s.map((x, n) => <li key={x.t} className={n < i ? 'rautt' : 'skipti'}><button type="button" aria-pressed={n === i} onClick={() => fara(n)}>{x.t}</button></li>)}</ol>

function Dagslina({ k }: { k: number }) {
  const X = (h: number) => 12 + h * 19.6
  return <svg viewBox="0 0 340 74" className="ferilgraf" role="img" aria-label="Lyfið virkar frá um 1 til 2 klukkustundum eftir inntöku og í 10 til 12 klukkustundir">
    <rect x={X(0)} y="22" width={X(16) - X(0)} height="18" rx="9" fill="#3a1c28" /><defs><linearGradient id="dl"><stop offset="0" stopColor="#ff9ad0" stopOpacity=".1" /><stop offset=".1" stopColor="#ff9ad0" /><stop offset=".84" stopColor="#ff9ad0" /><stop offset="1" stopColor="#ff9ad0" stopOpacity=".1" /></linearGradient></defs>
    <rect x={X(1)} y="22" width={X(12) - X(1)} height="18" fill="url(#dl)" /><circle cx={X(k)} cy="31" r="8" fill="#fff" />{[0, 4, 8, 12, 16].map((h) => <text key={h} x={X(h)} y="62" textAnchor={h ? (h === 16 ? 'end' : 'middle') : 'start'}>{h + 8 > 23 ? '24' : h + 8}:00</text>)}<text x={X(6.5)} y="14" textAnchor="middle">Lyfið virkar</text>
  </svg>
}
function Vikugraf({ v }: { v: number }) {
  const X = (w: number) => 14 + w * 52, Y = (y: number) => 112 - y * 92, br = (w: number) => 0.12 + 0.78 * Math.exp(-((w / 2.4) ** 2)), bod = (w: number) => 0.2 + 0.7 * (1 - br(w)) , d = (f: (w: number) => number, m: number) => Array.from({ length: 61 }, (_, i) => (i / 60) * m).map((w, i) => `${i ? 'L' : 'M'}${X(w).toFixed(1)},${Y(f(w)).toFixed(1)}`).join('')
  return <svg viewBox="0 0 340 140" className="ferilgraf" role="img" aria-label="Bremsan dofnar og boðin styrkjast á nokkrum vikum"><path className="as" d="M14 14V112H330" />{[[br, '#8fb8ff'], [bod, '#ffc24a']].map(([f, c]) => <g key={c as string}><path d={d(f as (w: number) => number, 6)} fill="none" stroke={c as string} strokeWidth="2" opacity=".28" /><path d={d(f as (w: number) => number, Math.max(0.05, v))} fill="none" stroke={c as string} strokeWidth="3.5" /><circle cx={X(v)} cy={Y((f as (w: number) => number)(v))} r="5.5" fill={c as string} /></g>)}<text x="252" y="88" style={{ fill: "#8fb8ff" }}>Bremsa</text><text x="200" y="22" style={{ fill: '#ffc24a' }}>Serótónínboð</text><text x="14" y="132">Byrjun</text><text x="326" y="132" textAnchor="end">6 vikur</text></svg>
}
function Medferdargraf() {
  const T = Math.max(126, KM.t), X = (t: number) => 12 + (t / T) * 316, Y = (n: number) => 108 - (Math.max(0, Math.log10(Math.max(n, 3e-4)) + 3.52) / 3.52) * 92, YH = (h: number) => 108 - h * 92, d = (k: 1 | 2) => KM.saga.map((p, i) => `${i ? 'L' : 'M'}${X(p[0]).toFixed(1)},${(k === 1 ? Y(p[1]) : YH(p[2])).toFixed(1)}`).join('')
  return <svg viewBox="0 0 340 134" className="ferilgraf" role="img" aria-label="Stærð æxlis og fjöldi hvítra blóðkorna yfir tíma"><path className="as" d="M12 12V108H330" /><path d={`M12 ${YH(0.17)}H328`} stroke="#efe2b8" strokeDasharray="4 5" opacity=".5" />{KM.skammtar.map((t) => <path key={t} d={`M${X(t)} 12V108`} stroke="#5ff0e0" strokeWidth="1.5" opacity=".6" />)}<path d={d(1)} fill="none" stroke="#c48aff" strokeWidth="3.5" /><path d={d(2)} fill="none" stroke="#efe2b8" strokeWidth="2.5" /><text x="150" y="20" style={{ fill: '#c48aff' }}>Æxli</text><text x="196" y="20" style={{ fill: '#efe2b8' }}>Hvít blóðkorn</text><text x="12" y="127">Dagur 0</text><text x="328" y="127" textAnchor="end">Dagur {Math.round(T)}</text></svg>
}

export default function Lyfin({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState<Ham>('concerta'), [i, setI] = useState(0), [lyf, setLyf] = useState(false), [k, setK] = useState(1), [kl, setKl] = useState(0), [vika, setVika] = useState(0), [teg, setTeg] = useState<Krabbalyf>('paklitaxel'), [, tik] = useState(0)
  const med = ham === 'krabbalyf' && i === 1
  useEffect(() => { if (!med) return; const id = setInterval(() => tik((n) => n + 1), 120); return () => clearInterval(id) }, [med])
  const fara = (n: number) => { setI(n); setLyf(false); setK(k + 1) }
  const Rofi = <div className="takkar" role="group" aria-label="Lyf"><button type="button" aria-pressed={!lyf} onClick={() => { setLyf(false); setK(k + 1) }}>Án lyfs</button><button type="button" aria-pressed={lyf} onClick={() => { setLyf(true); setK(k + 1) }}>Með lyfi</button></div>
  let blad: ReactNode, sena: ReactNode, horn = HORN.mot
  if (ham === 'prof') { blad = <Prof spurningar={SPURN} />; sena = <Ferja hver="sert" lyf={false} litur={SER} />; horn = HORN.ferja }
  else {
    const s = S[ham][i], [h, x, b, r] = !lyf && s.an ? s.an : [s.h, s.x, s.b, s.r]
    blad = <><h2>{h}</h2>{x && <p className="meginmal">{x} <H b={b} r={r} /></p>}{s.an && Rofi}</>
    if (ham === 'concerta' || ham === 'zoloft') {
      const con = ham === 'concerta', c = con ? DOP : SER
      if (i === 0) { sena = <Taugamot litur={c} ahrif={1} brottnam="upptaka" hindrad={lyf} keyrsla={k} />; blad = <>{blad}<div className="takkar"><button type="button" className="adal" onClick={() => setK(k + 1)}>Senda boð aftur</button></div><ul className="lykill i-rod"><li><i style={{ background: c }} />{con ? 'Dópamín' : 'Serótónín'}</li><li><i style={{ background: '#e8d24a' }} />Ferja</li>{lyf && <li><i style={{ background: '#ff4a5a' }} />Lyfið</li>}</ul></> }
      else if (i === 1) { sena = <Ferja hver={con ? 'dat' : 'sert'} lyf={lyf} litur={c} />; horn = HORN.ferja; blad = <>{blad}<ul className="lykill i-rod"><li><i style={{ background: c }} />{con ? 'Dópamín' : 'Serótónín'}</li><li><i style={{ background: '#b98cff' }} />Jónir</li></ul><p className="smatt">Raunveruleg bygging, skorin í tvennt.</p></> }
      else if (con) {
        const v = kl >= 1 && kl <= 12
        horn = HORN.lik; sena = <Likami lysa={v ? [{ id: 'heili', texti: 'Betri athygli', hlid: 120 }, { id: 'hjarta', texti: 'Púls um 6 slögum hraðari', hlid: 120 }, { id: 'magi', texti: 'Minni matarlyst', hlid: 120 }] : [{ id: 'heili', texti: kl < 1 ? 'Lyfið er að frásogast' : 'Áhrifin dvína', hlid: 120 }]} />
        blad = <><h2>{s.h}</h2><p className="meginmal">{kl < 1 ? 'Hylkið er gleypt klukkan 8. Áhrifin byrja eftir 1 til 2 tíma.' : kl <= 12 ? 'Einkenni ADHD minnka að meðaltali meira en með lyfleysu. Púls hækkar um 5,7 slög og efri mörk blóðþrýstings um 2,0 mmHg hjá fullorðnum.' : 'Áhrifin endast í 10 til 12 tíma. Svefnvandi er þekkt aukaverkun, þess vegna er lyfið tekið að morgni.'} <H r={kl < 1 ? ['swanson'] : kl <= 12 ? ['cortese', 'mick'] : ['swanson', 'faraone']} /></p><Dagslina k={kl} /><label className="styrkur"><span>Klukkan {Math.floor(8 + kl)}:{kl % 1 ? '30' : '00'}</span><input type="range" min={0} max={15.5} step={0.5} value={kl} onChange={(e) => setKl(+e.target.value)} aria-label="Tími dags" /></label><p className="smatt">Lystarleysi og kviðverkir eru algengari en með lyfleysu hjá börnum. <H r={['holmskov']} /></p></>
      } else {
        horn = HORN.hofud; sena = <Likami lysa={[{ id: 'heili', texti: vika < 1.5 ? 'Bremsan er á' : vika < 3.5 ? 'Bremsan dofnar' : 'Sterkari serótónínboð', hlid: 100 }]} />
        blad = <><h2>{s.h}</h2><p className="meginmal">{vika < 1.5 ? 'Ferjan lokast strax. En aukið serótónín kveikir líka á sjálfviðtökum sem hægja á taugafrumunni. Boðin aukast því lítið.' : vika < 3.5 ? 'Sjálfviðtakarnir verða smám saman ónæmari. Taugafruman fer aftur að senda boð með eðlilegum hraða.' : 'Nú er ferjan lokuð og bremsan farin. Þetta skýrir að hluta af hverju batinn kemur seint.'} <H r={['blier']} /></p><Vikugraf v={vika} /><label className="styrkur"><span>Vika {vika.toFixed(1).replace('.', ',')}</span><input type="range" min={0} max={6} step={0.1} value={vika} onChange={(e) => setVika(+e.target.value)} aria-label="Vikur frá byrjun" /></label><p className="smatt">Einfölduð mynd. SSRI-lyf slá lyfleysu við þunglyndi að meðaltali. Kynlífsvandi, þyngdaraukning og svefntruflun eru þekktar aukaverkanir. <H r={['cipriani', 'ferguson']} /></p></>
      }
    } else if (ham === 'ibufen') {
      sena = i === 0 ? <Sar lyf={lyf} /> : i === 1 ? <Cox lyf={lyf} /> : i === 2 ? <Magaslim lyf={lyf} /> : <Likami lysa={[{ id: 'undirstuka', texti: lyf ? 'Hitastillir á 37 °C' : 'Hitastillir á 39 °C', hlid: 110 }, { id: 'heili', texti: 'Heili', hlid: -90 }]} />
      horn = [HORN.vefur, HORN.cox, HORN.magi, HORN.hofud][i]
    } else if (i === 0) {
      const L = KL[teg]; horn = HORN.aras; sena = <Aras hver={teg} lyf={lyf} />
      blad = <><h2>{lyf ? L.n : 'Áður en lyfið kemur'}</h2><p className="meginmal">{lyf ? L.x : L.an} <H b={lyf ? undefined : '58, 59'} r={lyf ? L.r : []} /></p>{Rofi}<div className="kirtlaval"><h3>Veldu lyf</h3><div>{(Object.keys(KL) as Krabbalyf[]).map((t) => <button key={t} type="button" aria-pressed={t === teg} onClick={() => { setTeg(t); setLyf(true) }}>{KL[t].n}</button>)}</div></div></>
    } else {
      horn = HORN.med; sena = <Medferd />
      const st = KM.stada, n = KM.skammtar.length, sid = n ? KM.t - KM.skammtar[n - 1] : 99, thol = KM.R / (KM.S + KM.R)
      blad = <><h2>{st === 'laeknad' ? 'Æxlið er horfið' : st === 'syking' ? 'Alvarleg sýking' : st === 'vaxid' ? 'Æxlið vann' : n === 0 ? 'Þú stýrir meðferðinni' : thol > 0.6 ? 'Þolnar frumur taka yfir' : KM.hvit < 0.75 ? 'Mergurinn þarf hvíld' : 'Tími fyrir næsta skammt'}</h2>
        <p className="meginmal">{st === 'laeknad' ? `Það tók ${n} skammta. Hvíldin á milli bjargaði hvítu blóðkornunum.` : st === 'syking' ? 'Skammtarnir komu of þétt. Hvítu blóðkornin kláruðust og líkaminn réð ekki við sýkingu.' : st === 'vaxid' ? (KM.tvo ? 'Of langt leið á milli skammta.' : 'Eitt lyf drap næmu frumurnar en þær þolnu fjölguðu sér. Prófaðu tvö lyf saman.') : n === 0 ? 'Lyfin hitta frumur sem skipta sér hratt. Það eru líka frumur í beinmerg, hársekkjum og meltingarvegi. Eyddu æxlinu án þess að hvítu blóðkornin klárist.' : thol > 0.6 ? 'Appelsínugulu frumurnar þola lyfið. Fleiri skammtar af því sama breyta engu.' : KM.hvit < 0.75 ? `${Math.round(sid)} dagar frá síðasta skammti. Hvítum blóðkornum fjölgar aftur á um þremur vikum hér.` : 'Hvítu blóðkornin hafa náð sér. Ekki bíða of lengi, æxlið vex líka.'} <H b="63" /></p>
        <Medferdargraf />
        <div className="takkar">{st === 'gengur' ? <button type="button" className="adal" onClick={() => gefa()}>Gefa skammt</button> : <button type="button" className="adal" onClick={() => nullaKM()}>Reyna aftur</button>}<button type="button" aria-pressed={KM.tvo} disabled={st !== 'gengur' || n > 0} onClick={() => { KM.tvo = !KM.tvo }}>Tvö lyf saman</button></div><p className="smatt">Leikur með tilbúnum tölum.</p></>
    }
  }
  return (
    <Leiksvid titill="Lyfin" heim={heim} ham={ham} hamir={[['concerta', 'Concerta'], ['zoloft', 'Zoloft'], ['ibufen', 'Íbúfen'], ['krabbalyf', 'Krabbameinslyf'], ['prof', 'Prófa mig']]} onHam={(h) => { setHam(h); fara(0); setKl(0); setVika(0) }} lykill={`${ham}${i}${lyf}${teg}`} blad={blad} nidri={ham !== 'prof' && <Strengur s={S[ham]} i={i} fara={fara} />}>
      <Strigi horn={horn} hlidrun={0.1} ljomi={0.35} lysing="Þrívíddarmynd af því hvernig lyfið verkar"><Suspense fallback={null}>{sena}</Suspense></Strigi>
      <p className="heimildarlina">Fræðsla, ekki læknisráð.</p>
    </Leiksvid>
  )
}
