import type { Heilkenni } from '../gerd'

/** Fremst í kaflanum: hvað orðin þýða og hvernig á að lesa vissumerkin. */
export const yfirlit: Heilkenni = {
  id: 'yfirlit', n: 'Hvað er þetta?', lina: 'Taugafjölbreytileiki, heilkenni og hve víst er það sem við vitum', litur: '#b98cf0', leit: 'taugafjölbreytileiki taugsegin neurodivergent neurodiversity taugaþroski',
  skref: [
    {
      t: 'Ólíkir heilar', h: 'Heilar þroskast á ólíka vegu', x: 'Það kallast taugafjölbreytileiki. Orðið varð til í samfélagi einhverfra á netinu á tíunda áratugnum.', r: ['hkord'], vissa: 'stadfest', sena: 'sam/Heilar',
      kostir: [
        { n: 'Sem röskun', x: 'Læknisfræðin flokkar einhverfu, ADHD og Tourette sem taugaþroskaraskanir. Hún leitar að orsök vandans og vill draga úr honum.', r: ['hkvidh'] },
        { n: 'Sem fjölbreytni', x: 'Þá er spurt hvernig umhverfið styður fólk eða heftir það. Fólkið sjálft tekur þátt í rannsóknunum.', r: ['hkvidh'] },
      ],
      smatt: 'Sjónarmiðin geta bæði átt við í einu.',
    },
    {
      t: 'Ekki sjúkdómar', h: 'Heilkenni er ekki sjúkdómur', x: 'Heilkenni er safn einkenna sem fylgjast að. Þessi tengjast því hvernig heilinn þroskast og sjást oftast fyrst í barnæsku. Sumir þurfa mikinn stuðning alla ævi og aðrir lítinn.', r: ['einh_nrdp', 'adhdcons', 'einh_lancet'], vissa: 'stadfest', sena: 'Skorun',
      kostir: [
        { n: 'Þau skarast', x: 'Sama manneskjan getur verið með fleiri en eitt.', r: ['hkfylgni', 'tour_yfirlit'] },
        { n: 'Einhverfa og ADHD', x: 'Um 28% einhverfra eru líka með ADHD.', r: ['hkfylgni'] },
        { n: 'Tourette og ADHD', x: 'ADHD og áráttu- og þráhyggjuröskun fylgja Tourette oftast.', r: ['tour_yfirlit'] },
      ],
      smatt: 'Stærð hringanna sýnir ekki hve algengt hvert heilkenni er.',
    },
    {
      t: 'Hve víst er það?', h: 'Þekkingin breytist hratt', x: 'Merki efst í hverju skrefi segir hve vel efnið er staðfest. Hver kúla er ein rannsókn.', sena: 'Rannsoknir',
      kostir: [
        { n: 'Vel staðfest', vissa: 'stadfest', x: 'Margar eða mjög stórar rannsóknir segja það sama.' },
        { n: 'Líklegt', vissa: 'liklegt', x: 'Rannsóknir benda í þessa átt en þær eru fáar, litlar eða nýjar.' },
        { n: 'Óvíst', vissa: 'ovist', x: 'Dæmi: Árið 2020 virtust sögur berast verr í blönduðum hópi einhverfra og annarra. Árið 2025 fannst enginn munur hjá 311 manns.', r: ['einh_kedja20', 'einh_kedja25'] },
      ],
      smatt: 'Myndin er til skýringar. Kúlurnar eru ekki raunverulegar rannsóknir.',
    },
  ],
  spurn: [
    { q: 'Hvað er heilkenni?', o: ['Safn einkenna sem fylgjast að', 'Sýking í heila', 'Sjúkdómur sem smitast', 'Skemmd eftir högg'], x: 'Orðið segir ekki til um orsökina.' },
    { q: 'Hvaðan kemur orðið taugafjölbreytileiki?', o: ['Úr samfélagi einhverfra á netinu', 'Úr erfðafræði á 19. öld', 'Frá lyfjafyrirtæki', 'Úr latneskri læknisfræði'], x: 'Hugtakið mótaðist hjá mörgum á tíunda áratugnum.', r: ['hkord'] },
    { q: 'Hve stór hluti einhverfra er líka með ADHD, samkvæmt safngreiningu frá 2019?', o: ['Um 28%', 'Nær enginn', 'Um 5%', 'Allir'], x: 'Heilkennin skarast oft.', r: ['hkfylgni'] },
  ],
}
