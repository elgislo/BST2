/** Íslensk heiti sem voru búin til fyrir þessa síðu því ekkert fannst fyrir. Fræðiheitið á alltaf að standa hjá svo enginn haldi að þau séu opinber.
 *  Ef opinbert heiti finnst: skipta því inn og taka orðið af listanum. */
const NYHEITI = new Set(['Eyrnabrún', 'Gagnbrún', 'Eyrnaskál', 'Hlustarflipi', 'Gagnflipi', 'Málbeinshimna', 'Könnu-loksvöðvi', 'Hornbrjósk og fleygbrjósk', 'Tannholukambur'])
export const latina = (n: string, l: string) => (NYHEITI.has(n) ? `${l} (íslenska heitið er nýyrði)` : l)
