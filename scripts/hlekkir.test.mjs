import { test } from 'node:test'
import assert from 'node:assert/strict'
import { lyfjahlekkir, tilvisanir } from './hlekkir.mjs'
const LYF = [{ id: 'a', skref: [{ t: 'Ferðin' }] }], s = (h) => [{ id: 's', kedja: ['x', 'y'], lyf: [{ id: 'a', skref: 'Ferðin', hlekkur: 1, ...h }] }]
const ids = new Set(['til']), klyfa = (b) => { if (b.startsWith('Zz')) throw new Error() }, H = (x) => tilvisanir(`const a = <p>${x}</p>`, 'x.tsx', ids, klyfa)
test('réttur hlekkur', () => assert.deepEqual(lyfjahlekkir(s({}), LYF), []))
test('skref sem fékk nýtt heiti', () => assert.match(lyfjahlekkir(s({ skref: 'Leiðin' }), LYF)[0], /skrefið „Leiðin“/))
test('lyf sem er ekki til', () => assert.match(lyfjahlekkir(s({ id: 'b' }), LYF)[0], /lyfið „b“/))
test('hlekkur utan keðju', () => assert.match(lyfjahlekkir(s({ hlekkur: 2 }), LYF)[0], /hlekkur 2/))
test('réttar tilvísanir', () => assert.deepEqual(H(`<H b="Gu 1" r={['til']} /><H b="12" r={x} /><H r={v ? ['til'] : undefined} />`), []))
test('heimild vantar', () => assert.equal(H(`<H r={['til', 'nei']} />`).length, 1))
test('heimild vantar í öðru tilviki skilyrðis', () => assert.equal(H(`<H r={v === 'x' ? ['til'] : ['nei']} />`).length, 1))
test('óþekkt bók', () => assert.equal(H(`<H b="Zz 1" />`).length, 1))
