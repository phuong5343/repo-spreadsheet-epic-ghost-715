import*as q from'node:fs';
const[V,N,D,A,F,G,H]=['#VALUE!','#NUM!','#DIV/0!','#N/A','#REF!','#NAME?','#CIRC!'].map(c=>({e:c}));
const th=e=>{throw e};
const NT=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const TR=/\s*(?:([\d.]+)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|(\w[\w.]*)|([<>=]+|[-+*/^&%(),]))/g;
const fin=x=>isFinite(x)?x:th(N);
const toN=v=>typeof v=='string'?(m=>m?+m[1]/(m[4]?100:1):th(V))(NT.exec(v)):typeof v=='number'?v:v===null?0:+v;
const toT=v=>typeof v=='number'?v===0?'0':''+ +v.toPrecision(15):typeof v=='string'?v:v===null?'':v?'TRUE':'FALSE';
const toB=v=>typeof v=='string'?{TRUE:true,FALSE:false}[v.toUpperCase()]??th(V):typeof v=='boolean'?v:v===null?false:!!v;
const kk=(v,o)=>v===null?(typeof o=='number'?[0,0]:typeof o=='string'?[1,'']:[2,0]):typeof v=='number'?[0,v]:typeof v=='string'?[1,v.toLowerCase()]:[2,+v];
const ord=(a,b)=>{const x=kk(a,b),y=kk(b,a);return x[0]-y[0]||(x[1]<y[1]?-1:x[1]>y[1]?1:0);};
const ni=x=>Math.trunc(toN(ev(x)));
const ct=(a,l,h)=>a.length>=l&&a.length<=h;
let AT,CI;
const cv=(c,r)=>{const x=AT[r*32+c];if(!x)return null;if(!x.f)return x.v;if(CI.has(x))throw H;x.v??=ev(x.a)??0;return x.v;};
const co=(q,t)=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){let v;try{v=cv(c,r)}catch(e){if(t)throw e;v=e}o.push(v)}return o;};
const rc=n=>n[0]===2?n.slice(1):n[0]===1?[n[1],n[2],n[1],n[2]]:null;
const nm=a=>{const o=[];for(const x of a){const q=rc(x);for(const v of q?co(q,1):[toN(ev(x))])if(typeof v=='number')o.push(v);}return o;};
const st=(x,r)=>x!==null&&!x.e&&kk(x)[0]===r;
const lk=(v,ls,t)=>{let f=-1,k=-1;const r=kk(v)[0];for(const x of ls){k++;if(!st(x,r))continue;const o=ord(x,v);if(!t){if(!o)return k;}else if(o*t<=0)f=k;else break;}return f;};
const ag=(a,f)=>f(nm(a));
const cn=v=>typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&NT.test(v);
const sd=(a,l)=>{if(!ct(a,1,2))throw V;const t=toT(ev(a[0]));const n=a[1]?ni(a[1]):1;if(n<0)throw V;return l?t.slice(0,n):t.slice(-n||1/0);};
const pt=(a,k)=>{if(!ct(a,1,1))throw V;const x=toN(ev(a[0]));const n=x|0;if(n<61||n>2958465)throw N;const s=new Date((n-25569)*864e5).toISOString().slice(0,10).split('-');return+s[k];};
const FN={__proto__:null,
SUM:a=>ag(a,x=>fin(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>ag(a,x=>fin(x.reduce((s,v)=>s+v,0)/(x.length||th(D)))),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of co(q))if(typeof v=='number')n++;}else{try{if(cn(ev(x)))n++;}catch{}}}return n;},
IF:a=>{if(!ct(a,2,3))throw V;const c=toB(ev(a[0]));return c?ev(a[1]):a.length===3?ev(a[2]):false;},
VLOOKUP:a=>{if(!ct(a,3,4))throw V;const v=ev(a[0]);if(v===null)throw A;const q=rc(a[1]);if(!q)throw V;const c=ni(a[2]);const p=a[3]?toB(ev(a[3])):true;if(c<1||c>q[2]-q[0]+1)throw(c<1?V:F);const k=lk(v,co([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)throw A;return cv(q[0]+c-1,q[1]+k);},
INDEX:a=>{if(!ct(a,2,3))throw V;const q=rc(a[0]);if(!q)throw V;let r=ni(a[1]);let c=a[2]?ni(a[2]):1;if(!a[2]&&q[1]===q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1||r>q[3]-q[1]+1||c>q[2]-q[0]+1)throw(r<1||c<1?V:F);return cv(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{if(!ct(a,2,3))throw V;const v=ev(a[0]);if(v===null)throw A;const q=rc(a[1]);if(!q)throw V;let t=Math.sign(a[2]?ni(a[2]):1);const k=q[1]!==q[3]&&q[0]!==q[2]?-1:lk(v,co(q),t);if(k<0)throw A;return k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?co(q,1):[ev(x)])s+=toT(v);}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(!ct(a,1,1))throw V;return toT(ev(a[0])).length;},
DATE:a=>{if(!ct(a,3,3))throw V;const[y,m,d]=a.map(ni);if(y<1900||y>9999)throw N;const s=Date.UTC(y,m-1,d)/864e5+25569;if(!(s>=61&&s<=2958465))throw N;return s;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const bn=(o,a,b)=>{
if('<>=<=>=<'.includes(o)){const c=ord(a,b);return{'=':c===0,'<>':c!==0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o];}
if(o==='&')return toT(a)+toT(b);
const x=toN(a),y=toN(b);
if(o==='%')return fin(x/100);
if(o==='+'||o==='-'||o==='*')return fin({'+':x+y,'-':x-y,'*':x*y}[o]);
if(o==='/')return y===0?th(D):fin(x/y);
if(x===0)return y===0?th(N):y<0?th(D):0;
const p=x**y;return p!==p?th(N):fin(p);};
function ev(n){switch(n[0]){
case 0:return n[1];
case 1:return cv(n[1],n[2]);
case 2:throw V;
case 7:throw G;
case 6:return(FN[n[1]]||th(G))(n[2]);
default:return bn(n[1],ev(n[2]),ev(n[3]));}}
function ps(s){
const T=[...s.matchAll(TR)];
let i=0;const ds=[];
const is=v=>T[i]&&T[i][5]===v,cl=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const pm=()=>{const t=T[i++];
if(t[1]!==undefined)return[0,+t[1]];
if(t[2]!==undefined)return[0,t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]!==undefined){const p=t[3].replaceAll('$','').split(':'),u=cl(p[0]),z=p[1]?cl(p[1]):u,q=[Math.min(u[0],z[0]),Math.min(u[1],z[1]),Math.max(u[0],z[0]),Math.max(u[1],z[1])];ds.push(q);return p[1]?[2,...q]:[1,u[0],u[1]];}
if(t[4]!==undefined){const w=t[4].toUpperCase();if(is('(')){i++;const g=[];while(!is(')')){g.push(pe(0));if(is(','))i++;}i++;return[6,w,g];}return w==='TRUE'?[0,true]:w==='FALSE'?[0,false]:[7,w];}
const e=pe(0);i++;return e;};
const pr=()=>{let a=is('-')?[5,'-',[0,0],(i++,pr())]:is('+')?(i++,pr()):pm();while(is('%')){i++;a=[5,'%',a,[0,1]];}return a;};
const pe=d=>{let a=d>3?pr():pe(d+1);const o=['=<><><=>=','&','+-','*/','^'][d];while(T[i]&&o.includes(T[i][5])){a=[5,T[i++][5],a,d>3?pr():pe(d+1)];}return a;};
const t=pe(0);t.ds=ds;return t;}
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
for(const id of q.readdirSync(I)){
const cs=[];AT=[];
for(const ln of q.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(!ln)continue;const[rf,ct]=ln.split('\t'),x={ref:rf,c:rf.charCodeAt(0)-64,r:+rf.slice(1),f:ct[0]==='='};x.f?(x.a=ps(ct.slice(1))):(x.v=ct[0]==="'"?ct.slice(1):ct==='TRUE'?true:ct==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct);cs.push(x);AT[x.r*32+x.c]=x;}
const fs=cs.filter(x=>x.f);
const cy=x=>{const s=new Set([x]),q=[x];while(q.length){const g=q.pop();for(const t of g.a.ds)for(const h of fs)if(h.c>=t[0]&&h.c<=t[2]&&h.r>=t[1]&&h.r<=t[3]){if(h===x)return 1;if(!s.has(h))q.push(h),s.add(h);}}return 0;};
CI=new Set(fs.filter(cy));
let o='';
for(const x of fs){let v;try{v=cv(x.c,x.r)}catch(e){v=e}o+=x.ref+'\t'+(v&&v.e?v.e:typeof v=='boolean'?toT(v):JSON.stringify(v))+'\n';}
const P=O+'/'+id;q.mkdirSync(P,{recursive:!0});q.writeFileSync(P+'/values.txt',o);}
