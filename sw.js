// Sér um að síðan virki sem app og án nets. scripts/sw.mjs setur listann SKRAR inn við smíði: slóð og stutt gildi úr innihaldi.
// Hver skrá er geymd undir slóð og gildi. Þegar ný útgáfa kemur sækjast aðeins þær skrár sem breyttust.
const SKRAR = {"ikon-180.png":"4b33366b64","ikon-192.png":"d6626125f4","ikon-512.png":"6ec7f84849","index.html":"c4842eede0","manifest.webmanifest":"6d8bf10129","assets/Aexlun-SWhq1m8N.js":"814fb4c238","assets/Agnir-ByxlYAlW.js":"5abdf5848d","assets/Ahrif-B1IqluVN.js":"c59f0d93b5","assets/Blodid-BnaCGqBC.js":"a1fb63dd08","assets/Blodras-5Ou3jKoY.js":"cf7dada69a","assets/Blodsykur-CLl1FH4a.js":"bca50af818","assets/Brisid-B-MH2xLu.js":"0e5b460580","assets/BufferGeometryUtils-BuspLSfD.js":"6298a19bc9","assets/Ensim-Bmx5_-FE.js":"09f5aeaceb","assets/EnsimSenur-BV3o9skw.js":"f10c91573e","assets/Ferd-D4EkrUJf.js":"2dea6079ca","assets/Ferdalag-CqMb-jtL.js":"967d5ceb8b","assets/Fruman-BYMnvwy6.js":"3491edaf3d","assets/gogn-CkR6Kpjg.js":"8f11c3f20b","assets/gogn-D3KdNQHB.js":"86e1f3dc3c","assets/gogn-D490OzTq.js":"33c749491d","assets/gogn-DdeokWrD.js":"8d0f3f0e10","assets/gogn-DDp8iHdG.js":"aa6a7f6844","assets/gogn-DgYnhjKo.js":"79da989146","assets/gogn-DKDtnGav.js":"736b20c8bc","assets/gogn-DMVHyblw.js":"e9b518cc54","assets/gogn-Dtc5hzbp.js":"a451407b28","assets/gogn-D_rc6tkG.js":"5512c59919","assets/Grunnur-DmyDIDnY.js":"a2ede2c130","assets/Heili-Bk892PRu.js":"602a96dd4c","assets/Himna-DTRowfjm.js":"59a5bb5732","assets/HimnaSena-DCZPWU1a.js":"8b60f1e767","assets/Hjarta--yHh4Rg2.js":"341dbe10b3","assets/Hormonar-BVvscXe_.js":"acc81ad864","assets/Hudin-DOC4DlpI.js":"bc2e8ae68b","assets/index-BKM0Lw0s.css":"2f4319338f","assets/index-D3gq2K5A.js":"e39ad0f567","assets/Jafnvaegi-BzlVewFR.js":"1943a04fa7","assets/Kubbar-DPheGJN8.js":"2a197d323f","assets/leidir-CZ3Nh9lY.js":"b7c371d90f","assets/Liffaerin-DYy4vWNW.js":"57daefad8e","assets/literata-cyrillic-ext-wght-normal-CGKlZYBf.woff2":"7be72c7ae5","assets/literata-cyrillic-wght-normal-DLqwHbi6.woff2":"df20f1a8ca","assets/literata-greek-ext-wght-normal-e3e57Shi.woff2":"1e1f541a6f","assets/literata-greek-wght-normal-CO1l-giJ.woff2":"393643556e","assets/literata-latin-ext-wght-normal-BnEbWgdZ.woff2":"46792f7cd1","assets/literata-latin-wght-normal-DLxlUchJ.woff2":"9adbeac5b1","assets/literata-vietnamese-wght-normal-LcSrhZ7T.woff2":"ceed7f68b3","assets/litir-PM9SFdLQ.js":"5d63c1f65f","assets/lyf-CIr1t59K.js":"ed56fdbcb8","assets/Lyfin-BbItEzH5.js":"6d957e0add","assets/MaltidSena-CTAjgslA.js":"d605a5deaa","assets/Medganga-Dq6Q3FgO.js":"d139fda5c3","assets/Meiosa-DiDxBO_p.js":"77340559c9","assets/Melting-CClBTnq_.js":"fb0920206b","assets/Mitosa-CIL211EF.js":"8d74e1f41f","assets/MitosaSena-C2PXeOcW.js":"3472517c79","assets/Nafnaleikur-DmNq4mzr.js":"5894b05599","assets/Nofn-C28yp6QO.js":"0a420a31ff","assets/Nyrun-CIQqWvLS.js":"1d995fc923","assets/Ondun-Z9jOAHeZ.js":"2fc5f5ed60","assets/ordabok-DJ88b_QA.js":"645315c8a5","assets/Prof-DLVZFBlW.js":"3fff51f684","assets/schibsted-grotesk-latin-ext-wght-normal-hsMS0n0O.woff2":"ee9eeb232c","assets/schibsted-grotesk-latin-wght-normal-Bb8VGrTG.woff2":"4c8b93f431","assets/Senur-BwTfE2AT.js":"dc56201cd7","assets/Senur-De-TE44P.js":"445507b038","assets/Senur-DPjSTwOF.js":"34cf9f6c84","assets/Senur-hyNjyUg7.js":"aa02a21502","assets/Sjukdomar-CksQBI7o.js":"3fc2d0fe43","assets/Sneid-BFijdgFo.js":"48d7ff664e","assets/Sogaedar-uencPBMu.js":"3b601d27b5","assets/spurn-BCnDcMTq.js":"42b13b4524","assets/spurn-BLqKBQ4h.js":"ade8d96562","assets/spurn-BOiwt27p.js":"02c7d34f61","assets/spurn-BvcDI7s-.js":"151ec36522","assets/spurn-Bxjl9pUd.js":"05e609b45c","assets/spurn-CEtgK89_.js":"765e9f8ee4","assets/spurn-CihMMTNr.js":"dcdcb0c8cb","assets/spurn-CVXZQh1E.js":"be98b664f6","assets/spurn-D896bky2.js":"3ecec4af4b","assets/spurn-DBXJG58r.js":"2c6436f103","assets/spurn-DRnGvHJQ.js":"726ffb5470","assets/spurnbris-CN87hafs.js":"5a6e992eda","assets/spurnensim-CCV65FRy.js":"a5b9bd60aa","assets/Taugar-Dl7uJCq3.js":"c3981ae416","assets/Upprifjun-D9cRk0tA.js":"0d6f3d8a78","assets/Varnir-DJLuZ0QR.js":"a561674daf","assets/Vefir-Bucp2ExY.js":"bacd9082c5","models/aedar.glb":"3d4d7234b2","models/aexlun.glb":"5751616aed","models/atlas.glb":"940c1f08ce","models/blodfrumur.glb":"3a1482ae52","models/blodrur.glb":"4a26109ee3","models/bris.glb":"b5f689d129","models/eitill.glb":"3cc7ecf2f9","models/fruma.glb":"07c1bcce78","models/heili.glb":"b93b5ea2e3","models/hjarta.glb":"be46efddb1","models/hne.glb":"dc75530965","models/holin.glb":"9a1e2a87a1","models/hud.glb":"ea19398a2b","models/karl.glb":"1ce6351d3c","models/kirtlar.glb":"c46b2500e0","models/kona.glb":"0a85339d45","models/kven.glb":"ee8cd311f4","models/liffaeri.glb":"096ace2ec0","models/likami.glb":"b01a0c03f0","models/loft.glb":"dfdc84da47","models/lyf.glb":"dbdd2f4ba1","models/nyra.glb":"0aae06dd90","models/ondun.glb":"82f43d790c","models/protein.glb":"4d7e5eb64f","models/sjuk.glb":"8bea05edcd","models/snid.glb":"c5abb690f1","models/sogaedar.glb":"64d3fb9c42","models/taug.glb":"1a94b7e1c3","models/vefir.glb":"aed753535b","models/vefjakubbar.glb":"617e5f3f9f","myndir/nyra-litur.webp":"379104798e","myndir/nyra-svaedi.png":"126f1c2959","myndir/nyra-vigur.webp":"c54d06b482"}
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
