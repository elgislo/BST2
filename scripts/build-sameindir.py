# Forlyfið lísdexamfetamín úr PubChem (CID 11597698, almenningseign) -> src/data/elvanse.json
# python scripts/build-sameindir.py <11597698.sdf>
import sys, json
L = open(sys.argv[1]).read().split('\n'); n, b = int(L[3][:3]), int(L[3][3:6])
A = [(l[31:34].strip(), float(l[:10]), float(l[10:20]), float(l[20:30])) for l in L[4:4 + n]]
B = [(int(l[:3]) - 1, int(l[3:6]) - 1) for l in L[4 + n:4 + n + b]]
B = [x for x in B if A[x[0]][0] != 'H' and A[x[1]][0] != 'H']
KLIPP = (10, 1)  # amíðtengið sem ensímið rýfur
amf = {1}
while True:
    m = {j for x in B if set(x) != set(KLIPP) for i, j in (x, x[::-1]) if i in amf}
    if m <= amf: break
    amf |= m
lys = [i for i in range(n) if A[i][0] != 'H' and i not in amf]; amf = sorted(amf)
def hluti(I, c): return {'a': [[A[i][0], *[round(A[i][k + 1] - c[k], 3) for k in range(3)]] for i in I], 't': [[I.index(i), I.index(j)] for i, j in B if i in I and j in I]}
m = lambda I: [sum(A[i][k + 1] for i in I) / len(I) for k in range(3)]
allt = m(lys + amf); ca = m(amf)
json.dump({'lysin': hluti(lys, allt), 'amf': hluti(amf, allt), 'tengi': [[round(A[i][k + 1] - allt[k], 3) for k in range(3)] for i in KLIPP], 'dex': hluti(amf, ca)}, open('src/data/elvanse.json', 'w'), separators=(',', ':'))
print(len(lys), len(amf))
