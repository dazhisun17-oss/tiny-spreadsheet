import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E=c=>({e:c});
const EP=Date.UTC(1899,11,30);
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const co=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){const T=[];let m;R.lastIndex=0;while(m=R.exec(s))T.push(m[1]?['n',+m[1]]:m[2]?['s',m[2].slice(1,-1)]:m[3]?['r',m[3].replaceAll('$','')]:m[4]?['w',m[4].toUpperCase()]:['o',m[5]]);let i=0;
const op=v=>T[i]&&T[i][0]=='o'&&T[i][1]==v;
const bin=(nx,ops)=>()=>{let a=nx();while(T[i]&&T[i][0]=='o'&&ops.includes(T[i][1])){const o=T[i++][1];a=['b',o,a,nx()];}return a;};
const prim=()=>{const t=T[i++];if(!t)throw 0;if(t[0]=='n'||t[0]=='s')return['l',t[1]];
if(t[0]=='r'){const[p,q]=t[1].split(':');const a=co(p);if(!q)return['r',a[0],a[1]];const b=co(q);return['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];}
if(t[0]=='w'){if(op('(')){i++;const A=[];if(!op(')')){A.push(cmp());while(op(',')){i++;A.push(cmp());}}i++;return['f',t[1],A];}return t[1]=='TRUE'||t[1]=='FALSE'?['l',t[1]=='TRUE']:['x',t[1]];}
if(t[1]=='('){const e=cmp();return i++,e;}throw 0;};
const un=()=>op('-')||op('+')?['n',T[i++][1],un()]:prim();
const pc=()=>{let a=un();while(op('%')){i++;a=['p',a];}return a;};
const cmp=bin(bin(bin(bin(bin(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cmp();}
function W(text){const at=new Map();
for(const L of text.split('\n')){if(!L)continue;const[ref,s]=L.split('\t'),c=ref.charCodeAt(0)-64,r=+ref.slice(1),f=s[0]=='=';const x={ref,c,r,v:f?undefined:s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:+s==s?+s:s};if(f)x.a=P(s.slice(1));at.set(r*32+c,x);}
const Fs=[...at.values()].filter(x=>x.a);
for(const f of Fs){const S=new Set();const wk=n=>{if(!Array.isArray(n))return;if(n[0]=='r'){const g=at.get(n[2]*32+n[1]);if(g?.a)S.add(g);}else if(n[0]=='g'){for(const g of Fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])S.add(g);}else for(const a of n)wk(a);};wk(f.a);f.d=S;}
for(const f of Fs){const seen=new Set(),st=[...f.d];while(st.length){const w=st.pop();if(w===f){f.z=1;break;}if(seen.has(w))continue;seen.add(w);st.push(...w.d);}}
const get=(c,r)=>{const x=at.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(x.z)return E('#CIRC!');if(x.v===undefined){const v=ev(x.a);x.v=v===null?0:v;}return x.v;};
const fin=x=>isFinite(x)?x:E('#NUM!');
const TN=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(v?.e)return v;if(typeof v=='boolean')return v?1:0;const m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+))\s*(%?)\s*$/.exec(v);return m?m[2]=='%'?+m[1]/100:+m[1]:E('#VALUE!');};
const TT=v=>{if(typeof v=='string')return v;if(v===null)return'';if(v?.e)return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return v===0?'0':''+ +v.toPrecision(15);};
const TB=v=>{if(typeof v=='boolean')return v;if(v?.e)return v;if(v===null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:E('#VALUE!');};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const odr=(a,b)=>{a??=typeof b=='number'?0:typeof b=='string'?'':false;b??=typeof a=='number'?0:typeof a=='string'?'':false;const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0;};
const rc=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null;
const cl=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(get(c,r));return o;};
const nums=A=>{const o=[];for(const a of A){const q=rc(a);if(q){for(const v of cl(q)){if(v?.e)return v;if(typeof v=='number')o.push(v);}}else{const v=TN(ev(a));if(v?.e)return v;o.push(v);}}return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||x?.e||rk(x)!==rk(v))continue;const o=odr(x,v);if(t==0){if(o==0)return k;}else if(t==1?o<=0:o>=0)f=k;else break;}return f;};
const wh=v=>v?.e?v:Math.trunc(v);
const cnt=(A,a,b)=>A.length<a||A.length>b;
const ag=(A,d)=>{const x=nums(A);if(x?.e)return x;const s=x.reduce((a,b)=>a+b,0);return d?x.length?fin(s/x.length):E('#DIV/0!'):fin(s);};
const ex=(A,h)=>{const x=nums(A);if(x?.e)return x;let m=x.length?x[0]:0;for(const v of x)if(h?v>m:v<m)m=v;return m;};
function side(A,l){if(cnt(A,1,2))return E('#VALUE!');const t=TT(ev(A[0]));if(t?.e)return t;const n=A.length==2?wh(TN(ev(A[1]))):1;if(n?.e)return n;if(n<0)return E('#VALUE!');return l?t.slice(0,n):n==0?'':t.slice(-n);}
function part(A,k){if(cnt(A,1,1))return E('#VALUE!');let n=TN(ev(A[0]));if(n?.e)return n;n=Math.floor(n);if(n<61||n>2958465)return E('#NUM!');const t=new Date(EP+n*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k];}
const F={
SUM:A=>ag(A),AVERAGE:A=>ag(A,1),MIN:A=>ex(A),MAX:A=>ex(A,1),
COUNT:A=>{let n=0;for(const a of A){const q=rc(a);if(q){for(const v of cl(q))if(typeof v=='number')n++;continue;}const v=ev(a);if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&!TN(v)?.e))n++;}return n;},
IF:A=>{if(cnt(A,2,3))return E('#VALUE!');const c=TB(ev(A[0]));if(c?.e)return c;return c?ev(A[1]):A.length==3?ev(A[2]):false;},
VLOOKUP:A=>{if(cnt(A,3,4))return E('#VALUE!');const v=ev(A[0]);if(v?.e)return v;if(v===null)return E('#N/A');const q=rc(A[1]);if(!q)return E('#VALUE!');const c=wh(TN(ev(A[2])));if(c?.e)return c;const ap=A.length==4?TB(ev(A[3])):true;if(ap?.e)return ap;if(c<1)return E('#VALUE!');if(c>q[3]-q[1]+1)return E('#REF!');const k=lk(v,cl(['g',q[1],q[2],q[1],q[4]]),ap?1:0);return k<0?E('#N/A'):get(q[1]+c-1,q[2]+k);},
INDEX:A=>{if(cnt(A,2,3))return E('#VALUE!');const q=rc(A[0]);if(!q)return E('#VALUE!');let r=wh(TN(ev(A[1])));if(r?.e)return r;let c=1;if(A.length==3){c=wh(TN(ev(A[2])));if(c?.e)return c;}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)return E('#VALUE!');if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return E('#REF!');return get(q[1]+c-1,q[2]+r-1);},
MATCH:A=>{if(cnt(A,2,3))return E('#VALUE!');const v=ev(A[0]);if(v?.e)return v;if(v===null)return E('#N/A');const q=rc(A[1]);if(!q)return E('#VALUE!');let t=1;if(A.length==3){t=wh(TN(ev(A[2])));if(t?.e)return t;t=Math.sign(t);}if(q[2]!=q[4]&&q[1]!=q[3])return E('#N/A');const k=lk(v,cl(q),t);return k<0?E('#N/A'):k+1;},
CONCAT:A=>{let s='';for(const a of A){const q=rc(a);for(const v of q?cl(q):[ev(a)]){const t=TT(v);if(t?.e)return t;s+=t;}}return s;},
LEFT:A=>side(A,1),RIGHT:A=>side(A,0),
LEN:A=>{if(cnt(A,1,1))return E('#VALUE!');const t=TT(ev(A[0]));return t?.e?t:t.length;},
DATE:A=>{if(cnt(A,3,3))return E('#VALUE!');const p=A.map(a=>wh(TN(ev(a))));for(const x of p)if(x?.e)return x;const[y,m,d]=p;if(y<1900||y>9999)return E('#NUM!');const s=(Date.UTC(y,m-1,d)-EP)/864e5|0;return s<61||s>2958465?E('#NUM!'):s;},
YEAR:A=>part(A,0),MONTH:A=>part(A,1),DAY:A=>part(A,2)};
function bn(o,a,b){if(o=='&'){const s=TT(a);if(s?.e)return s;const t=TT(b);return t?.e?t:s+t;}
if(o[0]=='='||o[0]=='<'||o[0]=='>'){if(a?.e)return a;if(b?.e)return b;const d=odr(a,b);return{'=':d==0,'<>':d!=0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o];}
const x=TN(a);if(x?.e)return x;const y=TN(b);if(y?.e)return y;
if(o=='+')return fin(x+y);if(o=='-')return fin(x-y);if(o=='*')return fin(x*y);if(o=='/')return y==0?E('#DIV/0!'):fin(x/y);
if(x==0&&y==0)return E('#NUM!');if(x==0&&y<0)return E('#DIV/0!');const p=x**y;return p!==p?E('#NUM!'):fin(p);}
function ev(n){switch(n[0]){
case'l':return n[1];
case'r':return get(n[1],n[2]);
case'g':return E('#VALUE!');
case'x':return E('#NAME?');
case'n':{const v=ev(n[2]);if(n[1]=='+')return v;const x=TN(v);return x?.e?x:x==0?0:-x;}
case'p':{const x=TN(ev(n[1]));return x?.e?x:x/100;}
case'f':return F[n[1]]?F[n[1]](n[2]):E('#NAME?');
case'b':return bn(n[1],ev(n[2]),ev(n[3]));}}
return Fs.map(x=>{const v=get(x.c,x.r);return x.ref+'\t'+(v?.e?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':String(v))+'\n'}).join('');}
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
