import{readFileSync,readdirSync,mkdirSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const E=c=>({E:c}),D0=Date.UTC(1899,11,30);
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const RX=/\s+|(\d+(?:\.\d+)?)|"((?:""|[^"])*)"|\$?([A-Z])\$?(\d+)|([A-Za-z][A-Za-z0-9_.]*)|(<>|<=|>=|.)/y;
const OP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const AG={SUM:0,AVERAGE:1,MIN:2,MAX:3,COUNT:4};
let B,T,P,G,S,D,M,V;
function tk(s){const t=[];RX.lastIndex=0;let m;while(m=RX.exec(s)){if(m[1]!=null)t.push([0,+m[1]]);else if(m[2]!=null)t.push([1,m[2].replace(/""/g,'"')]);else if(m[3]!=null)t.push([2,m[4]*32+m[3].charCodeAt(0)-64]);else if(m[5]!=null)t.push([3,m[5].toUpperCase()]);else if(m[6]!=null)t.push(m[6]);}return t;}
function ps(s){G=[];T=tk(s);P=0;return ex(0);}
function ex(p){let l=un();for(;;){const t=T[P],q=typeof t==='string'?OP[t]:0;if(!q||q<p)break;P++;l=[t,l,ex(q+1)];}return l;}
function un(){const t=T[P];return t==='-'||t==='+'?(P++,t==='-'?['u',un()]:un()):pr();}
function pr(){const t=T[P++];let a;
if(typeof t==='string'){if(t==='('){a=ex(0);P++;}else a=['N'];}
else if(t[0]===0)a=['n',t[1]];
else if(t[0]===1)a=['s',t[1]];
else if(t[0]===2){const k=t[1];G.push(k);if(T[P]===':'){P++;const j=T[P++][1];G.push(...rk(['R',k,j]));a=['R',k,j];}else a=['r',k];}
else{const w=t[1];if(T[P]==='('){P++;const y=[];if(T[P]!==')')do y.push(ex(0));while(T[P]===','&&P++);P++;a=['f',w,y];}else a=w==='TRUE'?['b',true]:w==='FALSE'?['b',false]:['N'];}
for(;T[P]==='%';P++)a=['%',a];
return a;}
function rc(n){const a=n[1],b=n[0]==='r'?a:n[2],x=a%32,y=b%32,u=a/32|0,v=b/32|0;return[Math.min(x,y),Math.min(u,v),Math.max(x,y),Math.max(u,v)];}
function rk(n){const q=rc(n),o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(r*32+c);return o;}
const cv=k=>{const c=B[k];return!c?null:!c.f?c.v:c.y?E('#CIRC!'):c.x!==undefined?c.x:c.x=(V=ev(c.a))===null?0:V;};
const num=v=>typeof v==='number'?v:v===null?0:v?.E?v:typeof v==='boolean'?(v?1:0):(M=NT.exec(v))?+M[1]*(M[2]?0.01:1):E('#VALUE!');
const txt=v=>typeof v==='string'?v:v===null?'':v?.E?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):String(Number(v.toPrecision(15)));
const bol=v=>typeof v==='boolean'?v:v===null?false:v?.E?v:typeof v==='number'?v!==0:{true:true,false:false}[v.toLowerCase()]??E('#VALUE!');
const ty=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const cv2=(a,b)=>{const x=ty(a),y=ty(b);return x!==y?x-y:x===0?a-b:x===1?(a=a.toLowerCase(),b=b.toLowerCase(),(a<b)-(a>b)):(a?1:0)-(b?1:0);};
const df=v=>typeof v==='number'?0:typeof v==='string'?'':false;
const cp=(t,a,b)=>{a??=df(b);b??=df(a);const c=cv2(a,b);return{'=':c===0,'<>':c!==0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[t];};
const W=g=>(V=num(ev(g)),V?.E?V:Math.trunc(V));
const tb=g=>g[0]==='r'||g[0]==='R'?rc(g):0;
function lk(v,cs,y){let f=-1;for(let i=0;i<cs.length;i++){const c=cs[i];if(c===null||c?.E||ty(c)!==ty(v))continue;const d=cv2(c,v);if(y===0){if(!d)return i;}else{if(y===1?d>0:d<0)break;f=i;}}return f;}
const xp=g=>g[0]==='r'?[cv(g[1])]:g[0]==='R'?rk(g).map(cv):[ev(g)];
function agg(a,k){let s=0,n=0,m=1/0,M=-1/0;for(const g of a){const f=g[0]==='r'||g[0]==='R';for(let v of xp(g)){if(v?.E){if(k===4)continue;return v;}if(!f){if(k===4){if(v!==null&&typeof num(v)==='number')n++;continue;}v=num(v);if(v?.E)return v;}if(typeof v!=='number')continue;n++;if(k<2&&!isFinite(s+=v))return E('#NUM!');if(v<m)m=v;if(v>M)M=v;}}return k===1?n?s/n:E('#DIV/0!'):k===4?n:k===2?n?m:0:k===3?n?M:0:s;}
function cnc(a){let s='';for(const g of a)for(const v of xp(g)){if(v?.E)return v;s+=txt(v);}return s;}
function fn(n,a){
if(n in AG)return agg(a,AG[n]);
if(n==='CONCAT')return cnc(a);
if(n==='IF'){if(a.length<2||a.length>3)return E('#VALUE!');const c=bol(ev(a[0]));if(c?.E)return c;return c?ev(a[1]):a.length>2?ev(a[2]):false;}
if(n==='VLOOKUP'){if(a.length<3||a.length>4)return E('#VALUE!');const v=ev(a[0]);if(v?.E)return v;if(v===null)return E('#N/A');const q=tb(a[1]);if(!q)return E('#VALUE!');const c=W(a[2]);if(c?.E)return c;const p=a.length>3?bol(ev(a[3])):true;if(p?.E)return p;if(c<1)return E('#VALUE!');if(c>q[2]-q[0]+1)return E('#REF!');const f=lk(v,rk(['R',q[0]+q[1]*32,q[0]+q[3]*32]).map(cv),p?1:0);return f<0?E('#N/A'):cv((q[1]+f)*32+q[0]+c-1);}
if(n==='INDEX'){if(a.length<2||a.length>3)return E('#VALUE!');const q=tb(a[0]);if(!q)return E('#VALUE!');const w=q[2]-q[0]+1,h=q[3]-q[1]+1;let r,c;if(a.length===3){r=W(a[1]);if(r?.E)return r;c=W(a[2]);if(c?.E)return c;}else{const x=W(a[1]);if(x?.E)return x;if(h===1&&w>1){r=1;c=x;}else{r=x;c=1;}}if(r<1||c<1)return E('#VALUE!');if(r>h||c>w)return E('#REF!');return cv((q[1]+r-1)*32+q[0]+c-1);}
if(n==='MATCH'){if(a.length<2||a.length>3)return E('#VALUE!');const v=ev(a[0]);if(v?.E)return v;if(v===null)return E('#N/A');const q=tb(a[1]);if(!q)return E('#VALUE!');let ty=1;if(a.length>2){const x=W(a[2]);if(x?.E)return x;ty=Math.sign(x);}if(q[3]-q[1]>0&&q[2]-q[0]>0)return E('#N/A');const f=lk(v,rk(a[1]).map(cv),ty);return f<0?E('#N/A'):f+1;}
if(n==='LEFT'||n==='RIGHT'){if(a.length<1||a.length>2)return E('#VALUE!');const t=txt(ev(a[0]));if(t?.E)return t;const x=a.length>1?W(a[1]):1;if(x?.E)return x;if(x<0)return E('#VALUE!');return n==='LEFT'?t.slice(0,x):x?t.slice(-x):'';}
if(n==='LEN'){if(a.length!==1)return E('#VALUE!');const t=txt(ev(a[0]));return t?.E?t:t.length;}
if(n==='DATE'){if(a.length!==3)return E('#VALUE!');const p=a.map(W);for(const x of p)if(x?.E)return x;if(p[0]<1900||p[0]>9999)return E('#NUM!');const d0=Date.UTC(p[0],p[1]-1,p[2]),s=((d0-D0)/864e5|0)-(d0<-2203891200000?1:0);if(s<61||s>2958465)return E('#NUM!');return s;}
if(n==='YEAR'||n==='MONTH'||n==='DAY'){if(a.length!==1)return E('#VALUE!');const x=num(ev(a[0]));if(x?.E)return x;const s=Math.floor(x);if(s<61||s>2958465)return E('#NUM!');const d=new Date(D0+s*864e5);return n==='YEAR'?d.getUTCFullYear():n==='MONTH'?d.getUTCMonth()+1:d.getUTCDate();}
return E('#NAME?');
}
function ev(n){const t=n[0];
if(t==='n'||t==='s'||t==='b')return n[1];
if(t==='N')return E('#NAME?');
if(t==='r')return cv(n[1]);
if(t==='R')return E('#VALUE!');
if(t==='%'){const x=num(ev(n[1]));return x?.E?x:x/100;}
if(t==='u'){const x=num(ev(n[1]));return x?.E?x:x===0?0:-x;}
if(t==='f')return fn(n[1],n[2]);
let a=ev(n[1]);if(a?.E)return a;let b=ev(n[2]);if(b?.E)return b;
if(t==='&')return txt(a)+txt(b);
if(t==='='||t==='<>'||t==='<'||t==='>'||t==='<='||t==='>=')return cp(t,a,b);
a=num(a);if(a?.E)return a;b=num(b);if(b?.E)return b;let x;
if(t==='+')x=a+b;else if(t==='-')x=a-b;else if(t==='*')x=a*b;else if(t==='/'){if(b===0)return E('#DIV/0!');x=a/b;}
else{if(a===0&&b===0)return E('#NUM!');if(a===0&&b<0)return E('#DIV/0!');x=Math.pow(a,b);if(Number.isNaN(x))return E('#NUM!');}
return isFinite(x)?x:E('#NUM!');
}
const fmt=v=>v?.E?v.E:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):v===null?'0':String(v);
function R(k,t){for(const x of D[k]||[]){if(x===t)return 1;if(!S[x]){S[x]=1;if(R(x,t))return 1;}}return 0;}
for(const id of readdirSync(I)){
B={};D={};const F=[];
for(const l of readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){
if(!l)continue;const t=l.indexOf('\t'),s=l.slice(0,t),c=l.slice(t+1),k=+s.slice(1)*32+s.charCodeAt(0)-64;
let v,a;if(c[0]==='='){a=ps(c.slice(1));D[k]=G;B[k]={f:1,a,r:s};F.push(k);}else{v=c[0]==="'"?c.slice(1):c==='TRUE'?true:c==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c;B[k]={v};}
}
for(const k of F){S={};if(R(k,k))B[k].y=1;}
mkdirSync(O+'/'+id,{recursive:true});
writeFileSync(O+'/'+id+'/values.txt',F.map(k=>B[k].r+'\t'+fmt(cv(k))+'\n').join(''));
}
