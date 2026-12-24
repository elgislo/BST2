// Sér um að síðan virki sem app og án nets. scripts/sw.mjs setur listann SKRAR inn við smíði: slóð og stutt gildi úr innihaldi.
// Hver skrá er geymd undir slóð og gildi. Þegar ný útgáfa kemur sækjast aðeins þær skrár sem breyttust.
const SKRAR = {"ikon-180.png":"4b33366b64","ikon-192.png":"d6626125f4","ikon-512.png":"6ec7f84849","index.html":"21b5e7dc4c","manifest.webmanifest":"6d8bf10129","assets/Aexlun-DjJuZ4hJ.js":"c2bd62870a","assets/Agnir-BwyfcNiQ.js":"110321c322","assets/Ahrif-COq_0o6M.js":"287d024a01","assets/Blodid-BiRgKgjG.js":"9e1bfe699e","assets/Blodras-D0u6Z2v6.js":"dac528bcc5","assets/Blodsykur-BdfZuc02.js":"b48dfffe55","assets/Brisid-qu-cjo_m.js":"80ca056fbd","assets/BufferGeometryUtils-CBSVt89I.js":"72ce4aa83c","assets/Ensim-DIKR0wGj.js":"2d04f84e12","assets/EnsimSenur-BmkJm0Y4.js":"a555919537","assets/Ferdalag-CsEZhdch.js":"1398dc90dd","assets/Fruman-mtpcCl9T.js":"a07b5b0c7f","assets/gogn-CkR6Kpjg.js":"8f11c3f20b","assets/gogn-D3KdNQHB.js":"86e1f3dc3c","assets/gogn-D490OzTq.js":"33c749491d","assets/gogn-DdeokWrD.js":"8d0f3f0e10","assets/gogn-DDp8iHdG.js":"aa6a7f6844","assets/gogn-DgYnhjKo.js":"79da989146","assets/gogn-DKDtnGav.js":"736b20c8bc","assets/gogn-DMVHyblw.js":"e9b518cc54","assets/gogn-Dtc5hzbp.js":"a451407b28","assets/gogn-D_rc6tkG.js":"5512c59919","assets/Grunnur-BOE3H9vg.js":"45abfa00d1","assets/Heili-CHaskTRI.js":"1c180399bb","assets/Himna-CL2IZ8Ar.js":"076c34d46c","assets/HimnaSena-C7NsN6OD.js":"a751b7a3e8","assets/Hjarta-CuNxr3Ww.js":"8261787121","assets/Hormonar-BBNvE0ti.js":"de610213c1","assets/Hudin-BS-qNGw7.js":"ed01d9f759","assets/index-7M4OqLZd.js":"ccaad32bb4","assets/index-GoPeHDrs.css":"b81cfbd545","assets/Jafnvaegi-DlVHx4Ue.js":"3cb19b5d6b","assets/Kubbar-DNNHdBdi.js":"2ec82a5715","assets/leidir-CZ3Nh9lY.js":"b7c371d90f","assets/Liffaerin-DM26Q5f7.js":"d184302f51","assets/literata-cyrillic-ext-wght-normal-CGKlZYBf.woff2":"7be72c7ae5","assets/literata-cyrillic-wght-normal-DLqwHbi6.woff2":"df20f1a8ca","assets/literata-greek-ext-wght-normal-e3e57Shi.woff2":"1e1f541a6f","assets/literata-greek-wght-normal-CO1l-giJ.woff2":"393643556e","assets/literata-latin-ext-wght-normal-BnEbWgdZ.woff2":"46792f7cd1","assets/literata-latin-wght-normal-DLxlUchJ.woff2":"9adbeac5b1","assets/literata-vietnamese-wght-normal-LcSrhZ7T.woff2":"ceed7f68b3","assets/litir-CNzuw-my.js":"e3e23a7071","assets/lyf-CIr1t59K.js":"ed56fdbcb8","assets/Lyfin-Cm_fgYYA.js":"5d02a72b5b","assets/Medganga-Ba2DASH2.js":"c3ca34d55a","assets/Meiosa-DQFdt8cb.js":"761ec238e0","assets/Melting-DtADsz38.js":"393332f5d1","assets/Mitosa-DonWXAVD.js":"9704f992a9","assets/MitosaSena-CLsJC86e.js":"2f13d20f99","assets/Nafnaleikur-D8PbeJ5e.js":"fbdeb831a9","assets/Nofn-DM8SGydD.js":"e2c548b73d","assets/Nyrun-BzQJTCDg.js":"c50f3ef432","assets/Ondun-RAzQw64W.js":"02504b0122","assets/ordabok-DJ88b_QA.js":"645315c8a5","assets/Prof-uCmvGe8d.js":"ccae7be56e","assets/schibsted-grotesk-latin-ext-wght-normal-hsMS0n0O.woff2":"ee9eeb232c","assets/schibsted-grotesk-latin-wght-normal-Bb8VGrTG.woff2":"4c8b93f431","assets/Senur-BGp_4k9i.js":"44b126ef5e","assets/Senur-Bp0FOy6W.js":"461503c3e6","assets/Senur-CpmTWzzX.js":"423a044c11","assets/Senur-i8gklANk.js":"7d7dad5adb","assets/Sjukdomar-BCps_j9z.js":"0fb3ca18c3","assets/Sneid-pkgRdwFX.js":"bff370fa64","assets/Sogaedar-B5QYAFPB.js":"162f88e194","assets/spurn-BLqKBQ4h.js":"ade8d96562","assets/spurn-BOiwt27p.js":"02c7d34f61","assets/spurn-BvcDI7s-.js":"151ec36522","assets/spurn-Bxjl9pUd.js":"05e609b45c","assets/spurn-CEtgK89_.js":"765e9f8ee4","assets/spurn-CihMMTNr.js":"dcdcb0c8cb","assets/spurn-CmUjbRwL.js":"34df1032d1","assets/spurn-CVXZQh1E.js":"be98b664f6","assets/spurn-D896bky2.js":"3ecec4af4b","assets/spurn-DBXJG58r.js":"2c6436f103","assets/spurn-DRnGvHJQ.js":"726ffb5470","assets/spurnbris-CN87hafs.js":"5a6e992eda","assets/spurnensim-CCV65FRy.js":"a5b9bd60aa","assets/Taugar-dC-Rukcc.js":"c47570e98d","assets/Upprifjun-HnSGDpj1.js":"c29c4af9d4","assets/Varnir-BKjQbnTQ.js":"f6216d9e65","assets/Vefir-Bs2oeox6.js":"74be3796f8","models/aedar.glb":"3d4d7234b2","models/aexlun.glb":"5751616aed","models/atlas.glb":"940c1f08ce","models/blodfrumur.glb":"3a1482ae52","models/blodrur.glb":"4a26109ee3","models/bris.glb":"b5f689d129","models/eitill.glb":"3cc7ecf2f9","models/fruma.glb":"07c1bcce78","models/heili.glb":"b93b5ea2e3","models/hjarta.glb":"be46efddb1","models/hne.glb":"dc75530965","models/holin.glb":"9a1e2a87a1","models/hud.glb":"ea19398a2b","models/karl.glb":"1ce6351d3c","models/kirtlar.glb":"c46b2500e0","models/kona.glb":"0a85339d45","models/kven.glb":"ee8cd311f4","models/liffaeri.glb":"096ace2ec0","models/likami.glb":"b01a0c03f0","models/loft.glb":"dfdc84da47","models/lyf.glb":"dbdd2f4ba1","models/nyra.glb":"0aae06dd90","models/ondun.glb":"82f43d790c","models/protein.glb":"4d7e5eb64f","models/sjuk.glb":"8bea05edcd","models/snid.glb":"c5abb690f1","models/sogaedar.glb":"64d3fb9c42","models/taug.glb":"1a94b7e1c3","models/vefir.glb":"aed753535b","models/vefjakubbar.glb":"617e5f3f9f","myndir/nyra-litur.webp":"379104798e","myndir/nyra-svaedi.png":"126f1c2959","myndir/nyra-vigur.webp":"c54d06b482"}
const GEYMSLA = 'likaminn', ROT = new URL('./', self.location).href
const lykill = (s) => ROT + encodeURI(s) + '?g=' + SKRAR[s]
const slod = (u) => { const x = new URL(u); return x.origin + x.pathname === ROT ? 'index.html' : x.href.startsWith(ROT) ? decodeURI((x.origin + x.pathname).slice(ROT.length)) : null }
async function saekja(s) {
  const g = await caches.open(GEYMSLA), k = lykill(s), til = await g.match(k)
  if (til) return til
  const r = await fetch(ROT + encodeURI(s), { cache: 'no-cache' })
  if (r.ok) await g.put(k, r.clone())
  return r
}
self.addEventListener('install', (e) => e.waitUntil(saekja('index.html')))
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  const g = await caches.open(GEYMSLA), i = new Set(Object.keys(SKRAR).map(lykill))
  for (const r of await g.keys()) if (!i.has(r.url)) await g.delete(r)
  await self.clients.claim()
})()))
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return
  const s = slod(e.request.url)
  // Síðan sjálf er alltaf sótt fyrst af netinu svo ný útgáfa sjáist strax.
  if (e.request.mode === 'navigate') { if (s === 'index.html') e.respondWith(fetch(e.request).catch(() => saekja('index.html'))); return }
  if (s && SKRAR[s] && s !== 'index.html') e.respondWith(saekja(s))
})
// „Sækja allt“: sækir það sem vantar og lætur vita hvernig gengur.
self.addEventListener('message', (e) => {
  if (e.data !== 'allt' && e.data !== 'stada') return
  e.waitUntil((async () => {
    const g = await caches.open(GEYMSLA), allar = Object.keys(SKRAR), til = new Set((await g.keys()).map((r) => r.url)), vantar = allar.filter((s) => !til.has(lykill(s)))
    let n = allar.length - vantar.length; const segja = (villa) => e.source.postMessage({ n, af: allar.length, villa })
    segja(); if (e.data === 'stada') return
    const ein = async () => { for (let s; (s = vantar.pop()); ) { if (!(await saekja(s)).ok) throw new Error(s); n++; segja() } }
    try { await Promise.all([ein(), ein(), ein(), ein()]) } catch { segja(true) }
  })())
})
