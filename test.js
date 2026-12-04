const {solve}=require('./lib');const a=require('assert');
const x=solve([[2,1],[1,3]],[5,10]);a.ok(Math.abs(x[0]-1)<1e-9&&Math.abs(x[1]-3)<1e-9);
a.throws(()=>solve([[1,2],[2,4]],[1,2]));a.throws(()=>solve([[1,2]],[1]));
let seed=11;const rnd=()=>(seed=(seed*1103515245+12345)%2147483648)/2147483648;
for(let t=0;t<300;t++){const n=2+Math.floor(rnd()*4);const A=[],b=[];for(let i=0;i<n;i++){A.push(Array.from({length:n},()=>rnd()*10-5));A[i][i]+=20;}
 const xt=Array.from({length:n},()=>rnd()*10-5);for(let i=0;i<n;i++)b.push(A[i].reduce((s,v,j)=>s+v*xt[j],0));
 const xs=solve(A,b);xs.forEach((v,i)=>a.ok(Math.abs(v-xt[i])<1e-8))}
console.log('linsolve tests passed')
