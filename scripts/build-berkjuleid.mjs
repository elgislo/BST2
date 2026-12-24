import { NodeIO } from '@gltf-transform/core'
import fs from 'node:fs'
const io=new NodeIO(),d=await io.read('public/models/ondun.glb'),l=await io.read('public/models/likami.glb')
const m=(D,n)=>{const p=D.getRoot().listNodes().find(x=>x.getName()===n).getMesh().listPrimitives()[0];return{P:p.getAttribute('POSITION').getArray(),I:p.getIndices().getArray()}}
const h=m(l,'hud').P;for(let y=5.6;y<7.6;y+=.1){let z=-9;for(let i=0;i<h.length;i+=3)if(Math.abs(h[i+1]-y)<.06&&Math.abs(h[i])<.12)z=Math.max(z,h[i+2]);process.stdout.write(y.toFixed(1)+':'+z.toFixed(2)+' ')}
const {P,I}=m(d,'berkjur'),n=P.length/3,nag=Array.from({length:n},()=>new Set());for(let i=0;i<I.length;i+=3)for(let a=0;a<3;a++){nag[I[i+a]].add(I[i+(a+1)%3]);nag[I[i+a]].add(I[i+(a+2)%3])}
const q=i=>[P[i*3],P[i*3+1],P[i*3+2]],dd=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])
// tengja nálæga lausa hluta
const kl=new Map(),K=p=>p.map(v=>Math.floor(v/.06)).join();for(let i=0;i<n;i++){const k=K(q(i));kl.set(k,(kl.get(k)??[]).concat(i))}
for(let i=0;i<n;i++){const c=q(i).map(v=>Math.floor(v/.06));for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(let e=-1;e<2;e++)for(const j of kl.get([c[0]+a,c[1]+b,c[2]+e].join())??[])if(j!==i&&dd(q(i),q(j))<.05)nag[i].add(j)}
let s=0,best=9;for(let i=0;i<n;i++){const e=dd(q(i),[0,4.4,0]);if(e<best){best=e;s=i}}
const D=new Float64Array(n).fill(1e9),f=new Int32Array(n).fill(-1),v=new Uint8Array(n);D[s]=0;for(;;){let c=-1,b=1e9;for(let i=0;i<n;i++)if(!v[i]&&D[i]<b){b=D[i];c=i}if(c<0)break;v[c]=1;for(const j of nag[c]){const e=D[c]+dd(q(c),q(j));if(e<D[j]){D[j]=e;f[j]=c}}}
const enda=(skil)=>{let c=-1;for(let i=0;i<n;i++)if(D[i]<1e8&&skil(q(i))&&(c<0||D[i]>D[c]))c=i;const L=[];while(c>=0){L.unshift(q(c));c=f[c]}
 let M=L.map(p=>{let r=p;for(let u=0;u<4;u++){let S=[0,0,0],k=0;const R=.1;for(let i=0;i<n;i++)if(dd(q(i),r)<R){const w=q(i);S[0]+=w[0];S[1]+=w[1];S[2]+=w[2];k++}if(k)r=S.map(x=>x/k)}return r})
 for(let u=0;u<30;u++)M=M.map((p,i)=>i===0||i===M.length-1?p:p.map((x,k)=>(M[i-1][k]+2*x+M[i+1][k])/4));const o=[];for(let i=0;i<24;i++)o.push(M[Math.round(i/23*(M.length-1))].map(x=>+x.toFixed(3)));return o}
const ut={hn:enda(p=>p[0]<-.3&&p[1]<3.2),he:enda(p=>p[0]<0&&p[1]>4.4),vn:enda(p=>p[0]>.3&&p[1]<3.2),ve:enda(p=>p[0]>0&&p[1]>4.4)}
fs.writeFileSync('src/data/berkjuleid.json',JSON.stringify(ut));console.log('\n',JSON.stringify(ut))
