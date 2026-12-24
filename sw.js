// Sér um að síðan virki sem app og án nets. scripts/sw.mjs setur listann SKRAR inn við smíði: slóð og stutt gildi úr innihaldi.
// Hver skrá er geymd undir slóð og gildi. Þegar ný útgáfa kemur sækjast aðeins þær skrár sem breyttust.
const SKRAR = {"ikon-180.png":"4b33366b64","ikon-192.png":"d6626125f4","ikon-512.png":"6ec7f84849","index.html":"ba7f6164a5","manifest.webmanifest":"6d8bf10129","assets/Aexlun-DVlSDm_z.js":"facfc0b4ad","assets/Agnir-Cl3fV-q4.js":"4ce6f65d0c","assets/Ahrif-Qz0fATDv.js":"e9251f6c72","assets/Blodid-Cx-Dymj7.js":"b0510f339f","assets/Blodras-K8UtPuIW.js":"cae6f360c3","assets/Blodsykur-DQLUIkJs.js":"bb77fc824b","assets/Brisid-CawGsQ4i.js":"09d8e8b08a","assets/BufferGeometryUtils-CHqlBCmS.js":"b456ea3d72","assets/Ensim-zwCdAblO.js":"393015085c","assets/EnsimSenur-BeR5xg2G.js":"de42369a26","assets/Ferdalag-CilsDL0D.js":"915d1862ca","assets/Fruman-DTVgojGy.js":"4da73b41f1","assets/gogn-CegJISeD.js":"15e98a9326","assets/gogn-D3KdNQHB.js":"86e1f3dc3c","assets/gogn-D490OzTq.js":"33c749491d","assets/gogn-DDp8iHdG.js":"aa6a7f6844","assets/gogn-DgYnhjKo.js":"79da989146","assets/gogn-DKDtnGav.js":"736b20c8bc","assets/gogn-DMVHyblw.js":"e9b518cc54","assets/gogn-DN_wvQSR.js":"fb36f76d95","assets/gogn-Dtc5hzbp.js":"a451407b28","assets/gogn-D_rc6tkG.js":"5512c59919","assets/Grunnur-Cdhat0B8.js":"052bc06287","assets/Heili-yuai5RjW.js":"de45b40a81","assets/Himna-BgA9JeBW.js":"1feab3a946","assets/HimnaSena-7kk3_Lwl.js":"7e295d92d8","assets/Hjarta-Me6i8Ofu.js":"1d79916ad6","assets/Hormonar-DxVXsFAA.js":"9df58fe61d","assets/Hudin-B0sNyjA1.js":"85c6acb7c1","assets/index-DtaH4u9w.js":"5462c192c7","assets/index-xsVJl1MV.css":"cc61090df1","assets/Jafnvaegi-DA-y9JrG.js":"31f8343002","assets/Kubbar-Coezd36y.js":"a05b40bf29","assets/leidir-CZ3Nh9lY.js":"b7c371d90f","assets/Liffaerin-DcghbByu.js":"9f2b3131aa","assets/literata-cyrillic-ext-wght-normal-CGKlZYBf.woff2":"7be72c7ae5","assets/literata-cyrillic-wght-normal-DLqwHbi6.woff2":"df20f1a8ca","assets/literata-greek-ext-wght-normal-e3e57Shi.woff2":"1e1f541a6f","assets/literata-greek-wght-normal-CO1l-giJ.woff2":"393643556e","assets/literata-latin-ext-wght-normal-BnEbWgdZ.woff2":"46792f7cd1","assets/literata-latin-wght-normal-DLxlUchJ.woff2":"9adbeac5b1","assets/literata-vietnamese-wght-normal-LcSrhZ7T.woff2":"ceed7f68b3","assets/litir-BZq6W26a.js":"4d8b107b08","assets/lyf-CIr1t59K.js":"ed56fdbcb8","assets/Lyfin-BRIj2ma-.js":"d486ed974f","assets/Medganga-Bv5KfJuW.js":"3e8b599415","assets/Meiosa-Cv37Ua5Z.js":"60370f75f0","assets/Melting-D3NkYCc8.js":"a8e7033881","assets/Mitosa-D3ZaBoGw.js":"cdc9df3ab5","assets/MitosaSena-BizLrpFL.js":"c730060fa3","assets/Nafnaleikur-D9WPkz7_.js":"c2d7bd7dfb","assets/Nofn-BZHL-WL4.js":"005262b64e","assets/Nyrun-BLxu90zn.js":"0f4727ef77","assets/Ondun-BzJ5QumI.js":"77d59b9164","assets/ordabok-B8dGfjky.js":"538f9a9ab2","assets/Prof-CmwMZKTX.js":"cb69c8ba38","assets/schibsted-grotesk-latin-ext-wght-normal-hsMS0n0O.woff2":"ee9eeb232c","assets/schibsted-grotesk-latin-wght-normal-Bb8VGrTG.woff2":"4c8b93f431","assets/Senur-D0yvIGg5.js":"f3c3e38f66","assets/Senur-D4eilV3U.js":"d446238f6f","assets/Senur-DHd_tuH6.js":"b1b6064d84","assets/Senur-G-MwMoSd.js":"0d991cfc6c","assets/Sjukdomar-Dewi5Q4D.js":"4c6d8ef88f","assets/Sneid-C6qVqa8f.js":"07b52e9e6a","assets/Sogaedar-DoljUqi_.js":"f27e752bec","assets/spurn-BLqKBQ4h.js":"ade8d96562","assets/spurn-BOiwt27p.js":"02c7d34f61","assets/spurn-BvcDI7s-.js":"151ec36522","assets/spurn-Bxjl9pUd.js":"05e609b45c","assets/spurn-CEtgK89_.js":"765e9f8ee4","assets/spurn-CihMMTNr.js":"dcdcb0c8cb","assets/spurn-CmUjbRwL.js":"34df1032d1","assets/spurn-CVXZQh1E.js":"be98b664f6","assets/spurn-D896bky2.js":"3ecec4af4b","assets/spurn-DBXJG58r.js":"2c6436f103","assets/spurn-DRnGvHJQ.js":"726ffb5470","assets/spurnbris-CN87hafs.js":"5a6e992eda","assets/spurnensim-CCV65FRy.js":"a5b9bd60aa","assets/Taugar-DL5nMcLi.js":"4e03555d08","assets/Upprifjun-C1DR9Nv7.js":"2240fcf1d6","assets/Varnir-H1z4PyJl.js":"37ee1c0239","assets/Vefir-BTZT_vhu.js":"21bcf72030","models/aedar.glb":"3d4d7234b2","models/aexlun.glb":"5751616aed","models/atlas.glb":"940c1f08ce","models/blodfrumur.glb":"3a1482ae52","models/blodrur.glb":"4a26109ee3","models/bris.glb":"b5f689d129","models/eitill.glb":"3cc7ecf2f9","models/fruma.glb":"07c1bcce78","models/heili.glb":"b93b5ea2e3","models/hjarta.glb":"be46efddb1","models/hne.glb":"dc75530965","models/holin.glb":"9a1e2a87a1","models/hud.glb":"ea19398a2b","models/karl.glb":"1ce6351d3c","models/kirtlar.glb":"c46b2500e0","models/kona.glb":"e57a96fe56","models/kven.glb":"9614c9d86a","models/liffaeri.glb":"096ace2ec0","models/likami.glb":"b01a0c03f0","models/loft.glb":"dfdc84da47","models/lyf.glb":"dbdd2f4ba1","models/nyra.glb":"0aae06dd90","models/ondun.glb":"82f43d790c","models/protein.glb":"4d7e5eb64f","models/sjuk.glb":"8bea05edcd","models/snid.glb":"c5abb690f1","models/sogaedar.glb":"64d3fb9c42","models/taug.glb":"1a94b7e1c3","models/vefir.glb":"aed753535b","models/vefjakubbar.glb":"617e5f3f9f","myndir/nyra-litur.webp":"379104798e","myndir/nyra-svaedi.png":"126f1c2959","myndir/nyra-vigur.webp":"c54d06b482"}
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
