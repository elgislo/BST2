# kafli.py slod skrá heiti lýsing hluti(komma) hópur á-eftir-slod
import sys
slod,skra,heiti,lys,hluti,eftir=sys.argv[1:7]
K=heiti if False else skra.split('/')[-1]
f='src/main.tsx';s=open(f,encoding='utf8').read()
if f"{slod}: {K}" not in s:
    s=s.replace("const Mitosa =",f"const {K} = lazy(() => import('./{skra}'))\nconst Mitosa =",1).replace("mitosa: Mitosa,",f"mitosa: Mitosa, {slod}: {K},",1); open(f,'w',encoding='utf8',newline='\n').write(s)
f='src/heim/kaflar.ts';L=open(f,encoding='utf8').read().split('\n')
if not any(f"slod: '{slod}'" in l for l in L):
    i=next(i for i,l in enumerate(L) if f"slod: '{eftir}'" in l)
    h=', '.join(f"'{x}'" for x in hluti.split(',') if x)
    L.insert(i+1,f"    {{ slod: '{slod}', nafn: '{heiti}', x: '{lys}', hluti: [{h}] }},"); open(f,'w',encoding='utf8',newline='\n').write('\n'.join(L))
