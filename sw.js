// Sér um að síðan virki sem app og án nets. scripts/sw.mjs setur listann SKRAR inn við smíði: slóð og stutt gildi úr innihaldi.
// Hver skrá er geymd undir slóð og gildi. Þegar ný útgáfa kemur sækjast aðeins þær skrár sem breyttust.
const SKRAR = {"ikon-180.png":"4b33366b64","ikon-192.png":"d6626125f4","ikon-512.png":"6ec7f84849","index.html":"a00f641aed","manifest.webmanifest":"6d8bf10129","assets/Aexlun-D-FbvJl2.js":"48bd3e0709","assets/Agnir-CSo8Zgya.js":"013fd48cf1","assets/Ahrif-DgZlzBae.js":"c785063146","assets/Blodid-DB4cdhLR.js":"a6ffacb460","assets/Blodras-BRxrK3Lf.js":"b015fb135c","assets/Blodsykur-B_pYydfv.js":"b0230e104a","assets/Brisid-BCJUDYgH.js":"595cad05ac","assets/BufferGeometryUtils-BDGeGEQJ.js":"8e159232e3","assets/Ensim-DSw1R_DR.js":"0fbdbff350","assets/EnsimSenur-BE7k7YWZ.js":"a27d8c85af","assets/Ferdalag-B7hMqh8Q.js":"c93061b518","assets/Fruman-fzTevrah.js":"4746e3f59b","assets/gogn-CkR6Kpjg.js":"8f11c3f20b","assets/gogn-D3KdNQHB.js":"86e1f3dc3c","assets/gogn-D490OzTq.js":"33c749491d","assets/gogn-DdeokWrD.js":"8d0f3f0e10","assets/gogn-DDp8iHdG.js":"aa6a7f6844","assets/gogn-DgYnhjKo.js":"79da989146","assets/gogn-DKDtnGav.js":"736b20c8bc","assets/gogn-DMVHyblw.js":"e9b518cc54","assets/gogn-Dtc5hzbp.js":"a451407b28","assets/gogn-D_rc6tkG.js":"5512c59919","assets/Grunnur-DZO1yC1G.js":"9b98d89eb4","assets/Heili-DRAHQtWN.js":"6e70c8c5be","assets/Himna-mkPt8DUj.js":"7c531410ce","assets/HimnaSena-DD_tk-tB.js":"a81ef9c1f9","assets/Hjarta-BLr-VYkp.js":"e29d547247","assets/Hormonar-B2p5qz1o.js":"1e9b56c4de","assets/Hudin-KnJeJUbm.js":"f65b5e061c","assets/index-DbMAf05i.js":"618d05147d","assets/index-xsVJl1MV.css":"cc61090df1","assets/Jafnvaegi-CX9vIqXC.js":"6e835e0352","assets/Kubbar-CrykAm0m.js":"7b1ff196a3","assets/leidir-CZ3Nh9lY.js":"b7c371d90f","assets/Liffaerin-BQixQ0UC.js":"395e112ca9","assets/literata-cyrillic-ext-wght-normal-CGKlZYBf.woff2":"7be72c7ae5","assets/literata-cyrillic-wght-normal-DLqwHbi6.woff2":"df20f1a8ca","assets/literata-greek-ext-wght-normal-e3e57Shi.woff2":"1e1f541a6f","assets/literata-greek-wght-normal-CO1l-giJ.woff2":"393643556e","assets/literata-latin-ext-wght-normal-BnEbWgdZ.woff2":"46792f7cd1","assets/literata-latin-wght-normal-DLxlUchJ.woff2":"9adbeac5b1","assets/literata-vietnamese-wght-normal-LcSrhZ7T.woff2":"ceed7f68b3","assets/litir-DF1ayhoD.js":"180b517080","assets/lyf-CIr1t59K.js":"ed56fdbcb8","assets/Lyfin-BVaG_ghp.js":"c74aed522d","assets/Medganga-Cn1I2hjr.js":"12dfbcd6bf","assets/Meiosa-DMRz8q5h.js":"22575331d5","assets/Melting-BN445dAe.js":"553292c71f","assets/Mitosa-6MGbBmcR.js":"05dbccf124","assets/MitosaSena-CdkmRKeQ.js":"45ac91f09a","assets/Nafnaleikur-B-ToQ6n0.js":"7abd86da37","assets/Nofn-3jjapqYx.js":"4382aebec6","assets/Nyrun-CR5rap58.js":"76e4c7149b","assets/Ondun-CaRiU0Il.js":"e573ac1296","assets/ordabok-DJ88b_QA.js":"645315c8a5","assets/Prof-9psl8TvM.js":"51c12b3148","assets/schibsted-grotesk-latin-ext-wght-normal-hsMS0n0O.woff2":"ee9eeb232c","assets/schibsted-grotesk-latin-wght-normal-Bb8VGrTG.woff2":"4c8b93f431","assets/Senur-BkyWPqju.js":"0ff4345596","assets/Senur-BtjMCpxb.js":"fcd429fb3a","assets/Senur-CJFI-iN9.js":"998e6fc2b9","assets/Senur-DKGQta1Q.js":"a5b4b9d010","assets/Sjukdomar-B7FEbeIe.js":"9a7cc9579a","assets/Sneid-1aZdJA5G.js":"17edfb67fe","assets/Sogaedar-D8uBDO_W.js":"ff1ed2cd89","assets/spurn-BLqKBQ4h.js":"ade8d96562","assets/spurn-BOiwt27p.js":"02c7d34f61","assets/spurn-BvcDI7s-.js":"151ec36522","assets/spurn-Bxjl9pUd.js":"05e609b45c","assets/spurn-CEtgK89_.js":"765e9f8ee4","assets/spurn-CihMMTNr.js":"dcdcb0c8cb","assets/spurn-CmUjbRwL.js":"34df1032d1","assets/spurn-CVXZQh1E.js":"be98b664f6","assets/spurn-D896bky2.js":"3ecec4af4b","assets/spurn-DBXJG58r.js":"2c6436f103","assets/spurn-DRnGvHJQ.js":"726ffb5470","assets/spurnbris-CN87hafs.js":"5a6e992eda","assets/spurnensim-CCV65FRy.js":"a5b9bd60aa","assets/Taugar-Cqf5WNTz.js":"991340ea87","assets/Upprifjun-C8Havq7N.js":"3e40cb90e9","assets/Varnir-D5omI9h0.js":"5289e49b1b","assets/Vefir-46hliIvv.js":"a3057fbe7a","models/aedar.glb":"3d4d7234b2","models/aexlun.glb":"5751616aed","models/atlas.glb":"940c1f08ce","models/blodfrumur.glb":"3a1482ae52","models/blodrur.glb":"4a26109ee3","models/bris.glb":"b5f689d129","models/eitill.glb":"3cc7ecf2f9","models/fruma.glb":"07c1bcce78","models/heili.glb":"b93b5ea2e3","models/hjarta.glb":"be46efddb1","models/hne.glb":"dc75530965","models/holin.glb":"9a1e2a87a1","models/hud.glb":"ea19398a2b","models/karl.glb":"1ce6351d3c","models/kirtlar.glb":"c46b2500e0","models/kona.glb":"0a85339d45","models/kven.glb":"ee8cd311f4","models/liffaeri.glb":"096ace2ec0","models/likami.glb":"b01a0c03f0","models/loft.glb":"dfdc84da47","models/lyf.glb":"dbdd2f4ba1","models/nyra.glb":"0aae06dd90","models/ondun.glb":"82f43d790c","models/protein.glb":"4d7e5eb64f","models/sjuk.glb":"8bea05edcd","models/snid.glb":"c5abb690f1","models/sogaedar.glb":"64d3fb9c42","models/taug.glb":"1a94b7e1c3","models/vefir.glb":"aed753535b","models/vefjakubbar.glb":"617e5f3f9f","myndir/nyra-litur.webp":"379104798e","myndir/nyra-svaedi.png":"126f1c2959","myndir/nyra-vigur.webp":"c54d06b482"}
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
