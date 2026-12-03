import fs from'node:fs';
var e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
var J=c=>({e:c}),U=v=>v&&v.e<7;
let G;
var TR=/\s*(?:(\d+\.?\d*)|("([^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(:\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
var k=s=>[...s.matchAll(TR)].map(m=>m[1]?[0,+m[1]]:m[2]?[1,m[2].replace(/""/g,'"').slice(1,-1)]:m[4]?[2,m[4].replace(/\$/g,'')]:m[6]?[3,m[6].toUpperCase()]:[4,m[7]]);
var W=s=>[s.charCodeAt()-64,+s.slice(1)];
var BP=o=>+'111233445'['=<>&+-*/^'.indexOf(o[0])];
var P=s=>{G=[];var t=k(s),i=0,o=v=>t[i]?.[0]==4&&t[i][1]==v;
var pr=()=>{var x=t[i++];if(!x)throw 0;if(x[0]<2)return[0,x[1]];if(x[0]==2){var p=x[1].split(':');if(p.length<2){var q=W(p[0]),n=[1,q[0],q[1]];G.push(q);return n}var a=W(p[0]),b=W(p[1]),q=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])],n=[2,...q];G.push(q);return n}if(x[0]==3){if(o('(')){i++;var g=[];while(!o(')'))g.push(ex(1)),i+=o(',')?1:0;if(!o(')'))throw 0;i++;return[6,x[1],g]}return{'TRUE':[0,!0],'FALSE':[0,!1]}[x[1]]||[3,x[1]]}if(x[1]=='('){var y=ex(1);if(!o(')'))throw 0;i++;return y}throw 0};
var u=()=>o('-')||o('+')?[4,t[i++][1],u()]:pr();
var c=()=>{var a=u();for(;o('%');i++)a=[5,a];return a};
var ex=p=>{var a=c();while(t[i]?.[0]==4&&BP(t[i][1])>=p){var o=t[i++][1];a=[7,o,a,ex(BP(o)+1)]}return a};
var y=ex(1);if(t[i])throw 0;return y};
var w=t=>{
var at=[],fs=[];
for(var l of t.split('\n')){if(!l)continue;var b=l.indexOf('\t'),[c,r]=W(l.slice(0,b)),d=l.slice(b+1),f=d[0]=='=',y=f?P(d.slice(1)):null,x={c,r,s:l.slice(0,b),a:y,g:G,v:f?void 0:d[0]=="'"?d.slice(1):d=='TRUE'?!0:d=='FALSE'?!1:+d==d&&d?+d:d};at[r*32+c]=x;if(f)fs.push(x)}
for(var x of fs){x.d=[];for(var n of x.g){if(!n[2]){var g=at[n[1]*32+n[0]];if(g&&g.a)x.d.push(g)}else for(var g of fs)if(g.c>=n[0]&&g.c<=n[2]&&g.r>=n[1]&&g.r<=n[3])x.d.push(g)}}
var ci=new Set();
for(var x of fs){var s=[x],q=[...x.d];while(q.length){var v=q.pop();if(v===x){ci.add(x);break}if(s.includes(v))continue;s.push(v);q.push(...v.d)}}
var F=x=>isFinite(x)?x:J(5);
var C=(c,r)=>{var x=at[r*32+c];return!x?null:!x.a?x.v:ci.has(x)?J(6):x.v??(x.v=E(x.a)??0)};
var NT=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
var m,z,N=v=>v==null?0:v*1===v?v:U(v)?v:v===!!v?+v:(m=NT.exec(v))?+m[1]/(m[4]?100:1):J(1);
var T=v=>v+''===v?v:v==null?'':U(v)?v:v===!!v?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
var CN=(v,f)=>(z=N(v),U(z)?z:f(z));
var CT=(v,f)=>(z=T(v),U(z)?z:f(z));
var B=v=>v===!!v?v:U(v)?v:v==null?!1:v*1===v?!!v:{'TRUE':!0,'FALSE':!1}[v.toUpperCase()]??J(1);
var L=v=>v*1===v?0:v+''===v?1:U(v)?3:2;
var bl=(v,w)=>v===null?(w*1===w?0:w+''===w?'':!1):v;
var Q=(a,b)=>{a=bl(a,b),b=bl(b,a);var x=L(a),y=L(b),l,q;return x!==y?x-y:x-1?(a>b)-(a<b):(l=a.toLowerCase(),q=b.toLowerCase(),(l>q)-(l<q))};
var R=n=>n[0]==2?n.slice(1):n[0]==1?[n[1],n[2],n[1],n[2]]:0;
var S=q=>{var o=[];for(var r=q[1];r<=q[3];r++)for(var c=q[0];c<=q[2];)o.push(C(c++,r));return o};
var Y=a=>{var o=[];for(var x of a){var q=R(x);if(q){for(var v of S(q)){if(U(v))return v;if(v*1===v)o.push(v)}}else{o.push(v=N(E(x)));if(U(v))return v}}return o};
var K=(v,l,t)=>{var f=-1,k=-1;for(var x of l){k++;if(x===null||L(x)!==L(v))continue;var o=Q(x,v);if(!t){if(!o)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
var A=(a,f)=>(z=Y(a),U(z)?z:z.length?z.reduce(f):0);
var ia=a=>(z=N(E(a)),U(z)?z:Math.trunc(z));
var D=(a,l)=>CT(E(a[0]),t=>{var n=a[1]?ia(a[1]):1;return U(n)?n:n<0?J(1):l?t.slice(0,n):n==0?'':t.slice(-n)});
var Z=(a,k)=>CN(E(a[0]),n=>{if(n<61||n>=2958466)return J(5);n|=0;return+new Date((n-25569)*864e5).toISOString().slice(0,10).split('-')[k]});
var FN={
SUM:a=>{var x=A(a,(s,v)=>s+v);return U(x)?x:F(x)},
AVERAGE:a=>{var x=Y(a);return U(x)?x:x.length?F(x.reduce((s,v)=>s+v)/x.length):J(0)},
MIN:a=>A(a,(s,v)=>v<s?v:s),
MAX:a=>A(a,(s,v)=>v>s?v:s),
COUNT:a=>{var n=0;for(var x of a){var q=R(x),vs=q?S(q):[E(x)];for(var v of vs)if(v*1===v)n++;else if(!q&&(v===!!v||v+''===v&&!U(N(v))))n++}return n},
IF:[2,3,a=>{var c=B(E(a[0]));return U(c)?c:c?E(a[1]):a.length==3?E(a[2]):!1}],
VLOOKUP:[3,4,a=>{var v=E(a[0]);if(U(v))return v;if(v===null)return J(4);var q=R(a[1]);if(!q)return J(1);var c=ia(a[2]);if(U(c))return c;var p=B(E(a[3]??[0,1]));if(U(p))return p;if(c<1||c>q[2]-q[0]+1)return J(c<1?1:2);var k=K(v,S([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?J(4):C(q[0]+c-1,q[1]+k)}],
INDEX:[2,3,a=>{var q=R(a[0]);if(!q)return J(1);var r=ia(a[1]);if(U(r))return r;var c=1;if(a.length==3){c=ia(a[2]);if(U(c))return c}else if(q[1]==q[3]&&q[2]>q[0])c=r,r=1;if(r<1||c<1||r>q[3]-q[1]+1||c>q[2]-q[0]+1)return J(r<1||c<1?1:2);return C(q[0]+c-1,q[1]+r-1)}],
MATCH:[2,3,a=>{var v=E(a[0]);if(U(v))return v;if(v===null)return J(4);var q=R(a[1]);if(!q)return J(1);var t=1;if(a.length==3){t=ia(a[2]);if(U(t))return t;t=Math.sign(t)}if(q[1]-q[3]&&q[0]-q[2])return J(4);var k=K(v,S(q),t);return k<0?J(4):k+1}],
CONCAT:a=>{var s='';for(var x of a){var q=R(x);for(var v of q?S(q):[E(x)]){var t=T(v);if(U(t))return t;s+=t}}return s},
LEFT:[1,2,a=>D(a,1)],RIGHT:[1,2,a=>D(a,0)],
LEN:[1,1,a=>CT(E(a[0]),t=>t.length)],
DATE:[3,3,a=>{var p=a.map(ia),e=p.find(U);if(e)return e;var[y,m,d]=p;if(y<1900||y>9999)return J(5);var o=y*12+m-1,z=(o/12)|0;var s=Date.UTC(z,o-z*12,1)/864e5+d-1+25569;return s<61||s>2958465||s!=s?J(5):s}],
YEAR:[1,1,a=>Z(a,0)],MONTH:[1,1,a=>Z(a,1)],DAY:[1,1,a=>Z(a,2)]};
var F2=(n,a)=>{var f=FN[n];return!f?J(3):!f[2]?f(a):a.length<f[0]||a.length>f[1]?J(1):f[2](a)};
var X=[n=>n[1],n=>C(n[1],n[2]),()=>J(1),()=>J(3),n=>n[1]=='+'?E(n[2]):CN(E(n[2]),x=>-x||0),n=>CN(E(n[1]),x=>x/100),n=>F2(n[1],n[2]),n=>{var o=n[1],a=E(n[2]),b=E(n[3]);if(o=='&')return CT(a,s=>CT(b,t=>s+t));if(BP(o)==1){if(U(a))return a;if(U(b))return b;var d=Q(a,b);return o=='='?d==0:o=='<>'?d!=0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0}return CN(a,x=>CN(b,y=>o=='/'?y==0?J(0):F(x/y):o=='^'?x==0?y==0?J(5):y<0?J(0):0:F(x**y):F(o=='+'?x+y:o=='-'?x-y:x*y)))}];
var E=n=>X[n[0]](n);
var V=v=>U(v)?['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'][v.e]:v===!!v?v?'TRUE':'FALSE':v+''===v?JSON.stringify(v):v||0;
return fs.map(x=>x.s+'\t'+V(C(x.c,x.r))+'\n').join('')};
for(var id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',w(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
