import fs from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
const J=c=>({e:c}),U=v=>v&&v.e<7;
let G;
const TR=/\s*(?:(\d+\.?\d*)|("([^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(:\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const k=s=>[...s.matchAll(TR)].map(m=>m[1]?[0,+m[1]]:m[2]?[1,m[2].replace(/""/g,'"').slice(1,-1)]:m[4]?[2,m[4].replaceAll('$','')]:m[6]?[3,m[6].toUpperCase()]:[4,m[7]]);
const W=s=>[s.charCodeAt()-64,+s.slice(1)];
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const P=s=>{G=[];const t=k(s);let i=0;const o=v=>t[i]&&t[i][0]==4&&t[i][1]==v;
const pr=()=>{const x=t[i++];if(!x)throw 0;if(x[0]<2)return[0,x[1]];if(x[0]==2){const p=x[1].split(':');if(p.length<2){const q=W(p[0]),n=[1,q[0],q[1]];G.push(q);return n}const a=W(p[0]),b=W(p[1]),q=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])],n=[2,...q];G.push(q);return n}if(x[0]==3){if(o('(')){i++;const g=[];while(!o(')'))g.push(ex(1)),i+=o(',')?1:0;if(!o(')'))throw 0;i++;return[6,x[1],g]}return{'TRUE':[0,true],'FALSE':[0,false]}[x[1]]||[3,x[1]]}if(x[1]=='('){const y=ex(1);if(!o(')'))throw 0;i++;return y}throw 0};
const u=()=>o('-')||o('+')?[4,t[i++][1],u()]:pr();
const c=()=>{let a=u();for(;o('%');i++)a=[5,a];return a};
const ex=p=>{let a=c();while(t[i]&&t[i][0]==4&&BP[t[i][1]]>=p){const o=t[i++][1];a=[7,o,a,ex(BP[o]+1)]}return a};
const y=ex(1);if(t[i])throw 0;return y};
const w=t=>{
const at=[],fs=[];
for(const l of t.split('\n')){if(!l)continue;const b=l.indexOf('\t'),c=l.charCodeAt()-64,r=+l.slice(1,b),d=l.slice(b+1),f=d[0]=='=',y=f?P(d.slice(1)):null,x={c,r,s:l.slice(0,b),a:y,g:G,v:f?undefined:d[0]=="'"?d.slice(1):d=='TRUE'?true:d=='FALSE'?false:+d==d&&d?+d:d};at[r*32+c]=x;if(f)fs.push(x)}
for(const x of fs){x.d=[];for(const n of x.g){if(n.length==2){const g=at[n[1]*32+n[0]];if(g&&g.a)x.d.push(g)}else for(const g of fs)if(!(g.c<n[0]||g.c>n[2]||g.r<n[1]||g.r>n[3]))x.d.push(g)}}
const ci=new Set();
for(const x of fs){const s=[x],q=[...x.d];while(q.length){const v=q.pop();if(v===x){ci.add(x);break}if(s.includes(v))continue;s.push(v);q.push(...v.d)}}
const F=x=>isFinite(x)?x:J(5);
const C=(c,r)=>{const x=at[r*32+c];return!x?null:!x.a?x.v:ci.has(x)?J(6):x.v??(x.v=E(x.a)??0)};
const NT=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
let m;const N=v=>v==null?0:v*1===v?v:U(v)?v:v===!!v?+v:(m=NT.exec(v))?+m[1]/(m[4]?100:1):J(1);
const T=v=>v+''===v?v:v==null?'':U(v)?v:v===!!v?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
const CN=(v,f)=>{const x=N(v);return U(x)?x:f(x)};
const CT=(v,f)=>{const t=T(v);return U(t)?t:f(t)};
const B=v=>v===!!v?v:U(v)?v:v==null?false:v*1===v?!!v:{'TRUE':true,'FALSE':false}[v.toUpperCase()]??J(1);
const L=v=>v*1===v?0:v+''===v?1:U(v)?3:2;
const bl=(v,w)=>v===null?(w*1===w?0:w+''===w?'':false):v;
const Q=(a,b)=>{a=bl(a,b);b=bl(b,a);const x=L(a),y=L(b);if(x!==y)return x-y;if(x==1){const l=a.toLowerCase(),q=b.toLowerCase();return(l>q)-(l<q)}return(a>b)-(a<b)};
const R=n=>n[0]==2?n.slice(1):n[0]==1?[n[1],n[2],n[1],n[2]]:0;
const S=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(C(c,r));return o};
const Y=a=>{const o=[];for(const x of a){const q=R(x);if(q){for(const v of S(q)){if(U(v))return v;if(v*1===v)o.push(v)}}else{const v=N(E(x));o.push(v);if(U(v))return v}}return o};
const K=(v,l,t)=>{let f=-1,k=-1;for(const x of l){k++;if(x===null||L(x)!==L(v))continue;const o=Q(x,v);if(!t){if(!o)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const H=v=>U(v)?v:Math.trunc(v);
const A=(a,f)=>{const x=Y(a);return U(x)?x:x.length?x.reduce(f):0};
const ia=a=>H(N(E(a)));
const D=(a,l)=>CT(E(a[0]),t=>{const n=a[1]?ia(a[1]):1;return U(n)?n:n<0?J(1):l?t.slice(0,n):n==0?'':t.slice(-n)});
const Z=(a,k)=>CN(E(a[0]),n=>{if(n<61||n>=2958466)return J(5);n|=0;return+new Date((n-25569)*864e5).toISOString().slice(0,10).split('-')[k]});
const FN={
SUM:a=>{const x=A(a,(s,v)=>s+v);return U(x)?x:F(x)},
AVERAGE:a=>{const x=Y(a);if(U(x))return x;return x.length?F(A(a,(s,v)=>s+v)/x.length):J(0)},
MIN:a=>A(a,(s,v)=>v<s?v:s),
MAX:a=>A(a,(s,v)=>v>s?v:s),
COUNT:a=>{let n=0;for(const x of a){const q=R(x),vs=q?S(q):[E(x)];for(const v of vs)if(v*1===v)n++;else if(!q&&(v===!!v||v+''===v&&!U(N(v))))n++}return n},
IF:[2,3,a=>{const c=B(E(a[0]));return U(c)?c:c?E(a[1]):a.length==3?E(a[2]):false}],
VLOOKUP:[3,4,a=>{const v=E(a[0]);if(U(v))return v;if(v===null)return J(4);const q=R(a[1]);if(!q)return J(1);const c=ia(a[2]);if(U(c))return c;const p=B(E(a[3]??[0,1]));if(U(p))return p;if(c<1||c>q[2]-q[0]+1)return J(c<1?1:2);const k=K(v,S([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?J(4):C(q[0]+c-1,q[1]+k)}],
INDEX:[2,3,a=>{const q=R(a[0]);if(!q)return J(1);let r=ia(a[1]);if(U(r))return r;let c=1;if(a.length==3){c=ia(a[2]);if(U(c))return c}else if(q[1]==q[3]&&q[2]>q[0])c=r,r=1;if(r<1||c<1||r>q[3]-q[1]+1||c>q[2]-q[0]+1)return J(r<1||c<1?1:2);return C(q[0]+c-1,q[1]+r-1)}],
MATCH:[2,3,a=>{const v=E(a[0]);if(U(v))return v;if(v===null)return J(4);const q=R(a[1]);if(!q)return J(1);let t=1;if(a.length==3){t=ia(a[2]);if(U(t))return t;t=Math.sign(t)}if(q[1]-q[3]&&q[0]-q[2])return J(4);const k=K(v,S(q),t);return k<0?J(4):k+1}],
CONCAT:a=>{let s='';for(const x of a){const q=R(x);for(const v of q?S(q):[E(x)]){const t=T(v);if(U(t))return t;s+=t}}return s},
LEFT:[1,2,a=>D(a,1)],RIGHT:[1,2,a=>D(a,0)],
LEN:[1,1,a=>CT(E(a[0]),t=>t.length)],
DATE:[3,3,a=>{const p=a.map(ia),e=p.find(U);if(e)return e;const[y,m,d]=p;if(y<1900||y>9999)return J(5);const o=y*12+m-1,z=(o/12)|0;const s=Date.UTC(z,o-z*12,1)/864e5+d-1+25569;return s<61||s>2958465||s!=s?J(5):s}],
YEAR:[1,1,a=>Z(a,0)],MONTH:[1,1,a=>Z(a,1)],DAY:[1,1,a=>Z(a,2)]};
const F2=(n,a)=>{const f=FN[n];if(!f)return J(3);if(!f[2])return f(a);if(a.length<f[0]||a.length>f[1])return J(1);return f[2](a)};
const X=[n=>n[1],n=>C(n[1],n[2]),()=>J(1),()=>J(3),n=>n[1]=='+'?E(n[2]):CN(E(n[2]),x=>-x||0),n=>CN(E(n[1]),x=>x/100),n=>F2(n[1],n[2]),n=>{const o=n[1],a=E(n[2]),b=E(n[3]);if(o=='&')return CT(a,s=>CT(b,t=>s+t));if(BP[o]==1){if(U(a))return a;if(U(b))return b;const d=Q(a,b);return o=='='?d==0:o=='<>'?d!=0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0}return CN(a,x=>CN(b,y=>o=='/'?y==0?J(0):F(x/y):o=='^'?x==0?y==0?J(5):y<0?J(0):0:F(x**y):F(o=='+'?x+y:o=='-'?x-y:x*y)))}];
const E=n=>X[n[0]](n);
const V=v=>U(v)?['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'][v.e]:v===!!v?v?'TRUE':'FALSE':v+''===v?JSON.stringify(v):v||0;
return fs.map(x=>x.s+'\t'+V(C(x.c,x.r))+'\n').join('')};
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',w(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
