// Sér um að síðan virki sem app og án nets. scripts/sw.mjs setur listann SKRAR inn við smíði: slóð og stutt gildi úr innihaldi.
// Hver skrá er geymd undir slóð og gildi. Þegar ný útgáfa kemur sækjast aðeins þær skrár sem breyttust.
const SKRAR = {"ikon-180.png":"4b33366b64","ikon-192.png":"d6626125f4","ikon-512.png":"6ec7f84849","index.html":"bdee3bf1a7","manifest.webmanifest":"6d8bf10129","assets/Aexlun-BHi-l2JO.js":"360bf92db0","assets/Agnir-MWYBMsrb.js":"84753c54d4","assets/Ahrif-X24P-6ps.js":"b84f99213c","assets/Blodid-BW5j0K9f.js":"4b1c017ec3","assets/Blodras-ChQ4fZpq.js":"6fafe17539","assets/Blodsykur-9vde-2Yg.js":"3e2056b951","assets/Brisid-DOWFbyUx.js":"ea92a0c559","assets/BufferGeometryUtils-C6OTL557.js":"90335179ad","assets/Ensim-DMiYuEeY.js":"c28a73b23d","assets/EnsimSenur-tvh3L0xH.js":"acf9fc5a37","assets/Ferdalag-DAdlvFfl.js":"8db649c19d","assets/Fruman-Db5T0SSv.js":"7cb96bfb32","assets/gogn-D3KdNQHB.js":"86e1f3dc3c","assets/gogn-D490OzTq.js":"33c749491d","assets/gogn-DDp8iHdG.js":"aa6a7f6844","assets/gogn-DEFdlpM1.js":"637e9df66d","assets/gogn-DgYnhjKo.js":"79da989146","assets/gogn-DKDtnGav.js":"736b20c8bc","assets/gogn-DMVHyblw.js":"e9b518cc54","assets/gogn-Dtc5hzbp.js":"a451407b28","assets/gogn-DWu0fqc0.js":"5890415ff9","assets/gogn-D_rc6tkG.js":"5512c59919","assets/Grunnur-63pE5vqj.js":"9e83748d3e","assets/Heili-D6ZBl2QT.js":"a203fa84e7","assets/Himna-BAasc_Cc.js":"28529e2b6b","assets/HimnaSena-B1cHLUjN.js":"8c1f8f9352","assets/Hjarta-xzMHCMtH.js":"99ad2d58e4","assets/Hormonar-koXfrQR-.js":"7f05198062","assets/Hudin-BMeLYHki.js":"3bedcdc17f","assets/index-CIOckBzQ.css":"66bddf591b","assets/index-DU66GzcD.js":"819528884e","assets/Jafnvaegi-OJiG2WWE.js":"2f832861b1","assets/Kubbar-D0l3xGy_.js":"ff8b5ec57b","assets/leidir-CZ3Nh9lY.js":"b7c371d90f","assets/Liffaerin-U9ehnSl4.js":"c75cdd5bff","assets/literata-cyrillic-ext-wght-normal-CGKlZYBf.woff2":"7be72c7ae5","assets/literata-cyrillic-wght-normal-DLqwHbi6.woff2":"df20f1a8ca","assets/literata-greek-ext-wght-normal-e3e57Shi.woff2":"1e1f541a6f","assets/literata-greek-wght-normal-CO1l-giJ.woff2":"393643556e","assets/literata-latin-ext-wght-normal-BnEbWgdZ.woff2":"46792f7cd1","assets/literata-latin-wght-normal-DLxlUchJ.woff2":"9adbeac5b1","assets/literata-vietnamese-wght-normal-LcSrhZ7T.woff2":"ceed7f68b3","assets/litir-DVmdlpPR.js":"d21916fb01","assets/lyf-CIr1t59K.js":"ed56fdbcb8","assets/Lyfin-Dldxg_s4.js":"54e0df20ad","assets/Medganga-BmhS8Eoa.js":"9a5befd63f","assets/Meiosa-DQqi7w1d.js":"0af34e07a9","assets/Melting-nSX849Zu.js":"22f1a56023","assets/Mitosa-CS1H_quy.js":"a9e56d06f2","assets/MitosaSena-B0XXMLWa.js":"8cca4a6383","assets/Nafnaleikur-Bv7XB6-A.js":"11a62ff331","assets/Nofn-B7HueGk7.js":"c9c32b7a42","assets/Nyrun-p5JK4_Wz.js":"649649790c","assets/Ondun-B4-3VcGG.js":"d61fe7f299","assets/ordabok-ISnLBkSf.js":"a26e101a8f","assets/Prof-CO3ipDWx.js":"82995c42d0","assets/schibsted-grotesk-latin-ext-wght-normal-hsMS0n0O.woff2":"ee9eeb232c","assets/schibsted-grotesk-latin-wght-normal-Bb8VGrTG.woff2":"4c8b93f431","assets/Senur-BJBT7G8p.js":"9fca3c6763","assets/Senur-CYPgsUVO.js":"e0ff509911","assets/Senur-DaSY_PuW.js":"00ef2b0458","assets/Senur-DLrXTrMs.js":"758255de68","assets/Sjukdomar-zkNAJCFk.js":"18867b0670","assets/Sneid-BkSMEwHl.js":"064b43766f","assets/Sogaedar-CAJahef9.js":"2e041f4f38","assets/spurn-BLqKBQ4h.js":"ade8d96562","assets/spurn-BOiwt27p.js":"02c7d34f61","assets/spurn-BvcDI7s-.js":"151ec36522","assets/spurn-Bxjl9pUd.js":"05e609b45c","assets/spurn-CEtgK89_.js":"765e9f8ee4","assets/spurn-CihMMTNr.js":"dcdcb0c8cb","assets/spurn-CmUjbRwL.js":"34df1032d1","assets/spurn-CVXZQh1E.js":"be98b664f6","assets/spurn-D896bky2.js":"3ecec4af4b","assets/spurn-DBXJG58r.js":"2c6436f103","assets/spurn-DRnGvHJQ.js":"726ffb5470","assets/spurnbris-CN87hafs.js":"5a6e992eda","assets/spurnensim-CCV65FRy.js":"a5b9bd60aa","assets/Taugar-D0vKuomA.js":"2e668cdc4b","assets/Upprifjun-N5MoW44v.js":"b12c49acdc","assets/Varnir-DLNWwwpY.js":"3f0a5884f8","assets/Vefir-UUeNOgcU.js":"2722c2301e","models/aedar.glb":"3d4d7234b2","models/aexlun.glb":"5751616aed","models/atlas.glb":"940c1f08ce","models/blodfrumur.glb":"3a1482ae52","models/blodrur.glb":"4a26109ee3","models/bris.glb":"b5f689d129","models/eitill.glb":"3cc7ecf2f9","models/fruma.glb":"07c1bcce78","models/heili.glb":"b93b5ea2e3","models/hjarta.glb":"be46efddb1","models/hne.glb":"dc75530965","models/holin.glb":"9a1e2a87a1","models/hud.glb":"ea19398a2b","models/karl.glb":"1ce6351d3c","models/kirtlar.glb":"c46b2500e0","models/kona.glb":"e6f861fb3b","models/kven.glb":"11dc90c711","models/liffaeri.glb":"096ace2ec0","models/likami.glb":"b01a0c03f0","models/loft.glb":"dfdc84da47","models/lyf.glb":"dbdd2f4ba1","models/nyra.glb":"0aae06dd90","models/ondun.glb":"82f43d790c","models/protein.glb":"4d7e5eb64f","models/sjuk.glb":"8bea05edcd","models/snid.glb":"c5abb690f1","models/sogaedar.glb":"64d3fb9c42","models/taug.glb":"1a94b7e1c3","models/vefir.glb":"aed753535b","models/vefjakubbar.glb":"617e5f3f9f","myndir/nyra-litur.webp":"379104798e","myndir/nyra-svaedi.png":"126f1c2959","myndir/nyra-vigur.webp":"c54d06b482"}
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
