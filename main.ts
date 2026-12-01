import fs from"node:fs";
const{MAKEFUN_INPUT_DIR:I="/input",MAKEFUN_OUTPUT_DIR:O="/output"}=process.env;
const[D,V,R,N,A,U,G]=["#DIV/0!","#VALUE!","#REF!","#NAME?","#N/A","#NUM!","#CIRC!"].map(c=>({e:c}));
const isE=v=>v&&typeof v.e=="string";
const{floor:F,trunc:T,min:Mn,max:Mx,pow:Pw,sign:Sg}=Math;
const TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function tok(s){const o=[];let a=0;while(a<s.length){TR.lastIndex=a;const m=TR.exec(s);if(!m)break;a=TR.lastIndex;let k=1;while(m[k]==null)k++;o.push(k<2?{t:0,v:+m[1]}:k<3?{t:1,v:m[2].slice(1,-1).replaceAll('""','"')}:k<4?{t:2,v:m[3].replaceAll("$","")}:k<5?{t:3,v:m[4].toUpperCase()}:{t:4,v:m[5]})}return o}
function prs(src,rf){const ts=tok(src);let i=0;const P={"=":1,"<>":1,"<":1,">":1,"<=":1,">=":1,"&":2,"+":3,"-":3,"*":4,"/":4,"^":5};
const op=v=>ts[i]&&ts[i].t===4&&ts[i].v===v;
const pri=()=>{if(op("-")||op("+")){const o=ts[i++].v;return{k:"u",o,a:pri()}}const t=ts[i++];let a;
if(t.t<2)a={k:"l",v:t.v};
else if(t.t===2){const p=t.v.split(":"),g=s=>({c:s.charCodeAt(0)-64,r:+s.slice(1)}),x=g(p[0]),y=g(p[1]||p[0]);a={k:"R",c1:Mn(x.c,y.c),r1:Mn(x.r,y.r),c2:Mx(x.c,y.c),r2:Mx(x.r,y.r)};rf.push(a)}
else if(t.t===3){if(op("(")){i++;const b=op(")")?[]:[ex(1)];while(op(",")){i++;b.push(ex(1))}i++;a={k:"f",n:t.v,a:b}}else a=t.v==="TRUE"||t.v==="FALSE"?{k:"l",v:t.v==="TRUE"}:{k:"f",n:t.v,a:[]}}
else{a=ex(1);i++}
while(op("%")){i++;a={k:"u",o:"%",a}}return a};
const ex=m=>{let a=pri();while(ts[i]&&ts[i].t===4){const o=ts[i].v,p=P[o];if(p===void 0||p<m)break;i++;a={k:"b",o,a,b:ex(p+1)}}return a};
return ex(1)}
const EP=Date.UTC(1899,11,30);
const cmp=(x,y)=>x<y?-1:x>y?1:0;
for(const id of fs.readdirSync(I)){const cells=[...fs.readFileSync(I+"/"+id+"/workbook.txt","utf8").matchAll(/([A-Z])(\d+)\t(.*)/g)].map(m=>({ref:m[1]+m[2],c:m[1].charCodeAt(0)-64,r:+m[2],content:m[3]}));
const at={},Fs=[];
for(const c of cells){const s=c.content,f=s[0]==="=",q=[];const x=at[c.r*32+c.c]={...c,f,a:f?prs(s.slice(1),q):null,q,v:f?void 0:s[0]==="'"?s.slice(1):s==="TRUE"?true:s==="FALSE"?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s};if(f)Fs.push(x)}
for(const x of Fs)x.d=Fs.filter(g=>x.q.some(q=>g.c>=q.c1&&g.c<=q.c2&&g.r>=q.r1&&g.r<=q.r2));
const cy=(f,t,sn)=>f.d.some(w=>w===t||!sn.includes(w)&&sn.push(w)&&cy(w,t,sn));
const circ=new Set(Fs.filter(f=>cy(f,f,[])));
const cv=(c,r)=>{const x=at[r*32+c];if(!x||!x.f)return x?x.v:null;if(circ.has(x))return G;if(x.v===void 0)try{x.v=ev(x.a)??0}catch(e){x.v=e}return x.v};
const NTR=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const tN=v=>{if(v===+v)return v;if(v===null)return 0;if(isE(v))return v;if(typeof v=="boolean")return v?1:0;
const m=NTR.exec(v);return m?m[4]?+m[1]/100:+m[1]:V};
const tN2=v=>{const x=tN(v);if(isE(x))throw x;return x};
const tT=v=>{if(typeof v=="string")return v;if(v===null)return"";if(isE(v))throw v;if(typeof v=="boolean")return v?"TRUE":"FALSE";
return""+Number(v.toPrecision(15))};
const tB=v=>{if(typeof v=="boolean")return v;if(isE(v))throw v;if(v===null)return false;if(v===+v)return v!==0;
return{TRUE:true,FALSE:false}[v.toUpperCase()]??(()=>{throw V})()};
const rk=v=>v===+v?0:typeof v=="string"?1:2;
const df=(x,y)=>x===null?(y===+y?0:typeof y=="string"?"":false):x;
const ord=(a,b)=>{a=df(a,b);b=df(b,a);const q=rk(a)-rk(b);if(q)return q<0?-1:1;
if(rk(a)===1)return cmp(a.toLowerCase(),b.toLowerCase());return cmp(+a,+b)};
const cls=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(cv(c,r));return o};
const ag=(r,z)=>a=>{const o=[];for(const x of a){const q=x.k==="R"?cls(x):[tN(ev(x))];for(const v of q){if(isE(v))return v;if(v===+v)o.push(v)}}return o.length?fin(r(o)):z};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rk(x)!==rk(v))continue;const o=ord(x,v);
if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const g1=x=>T(tN2(ev(x))),fin=x=>isFinite(x)?x:U;
const F2=(f,l,h)=>a=>a.length>=l&&a.length<=h?f(a):V;
const FN={
SUM:ag(x=>x.reduce((s,v)=>s+v,0),0),
AVERAGE:ag(x=>x.reduce((s,v)=>s+v,0)/x.length,D),
MIN:ag(x=>Mn(...x),0),
MAX:ag(x=>Mx(...x),0),
COUNT:a=>{let n=0;for(const x of a){if(x.k==="R"){for(const v of cls(x))n+=v===+v;continue}
const v=ev(x);if(v===+v||typeof v=="boolean")n++;else if(typeof v=="string"&&!isE(tN(v)))n++}return n},
IF:F2(a=>{const c=tB(ev(a[0]));return c?ev(a[1]):a.length===3?ev(a[2]):false},2,3),
VLOOKUP:F2(a=>{const v=ev(a[0]);if(isE(v))return v;if(v===null)return A;
const q=a[1];if(q.k!=="R")return V;const c=g1(a[2]);
const p=a.length===4?tB(ev(a[3])):true;if(c<1||c>q.c2-q.c1+1)return c<1?V:R;
const k=lk(v,cls({...q,c2:q.c1}),p?1:0);return k<0?A:cv(q.c1+c-1,q.r1+k)},3,4),
INDEX:F2(a=>{const q=a[0];if(q.k!=="R")return V;let r=g1(a[1]);
let c=a.length===3?g1(a[2]):1;if(a.length<3&&q.r1===q.r2&&q.c2>q.c1){c=r;r=1}
if(r<1||c<1||r>q.r2-q.r1+1||c>q.c2-q.c1+1)return r<1||c<1?V:R;return cv(q.c1+c-1,q.r1+r-1)},2,3),
MATCH:F2(a=>{const v=ev(a[0]);if(isE(v))return v;if(v===null)return A;
const q=a[1];if(q.k!=="R")return V;let t=a.length===3?g1(a[2]):1;if(a.length===3)t=Sg(t);
if(q.r1!==q.r2&&q.c1!==q.c2)return A;const k=lk(v,cls(q),t);return k<0?A:k+1},2,3),
CONCAT:a=>{let s="";for(const v of a.flatMap(x=>x.k==="R"?cls(x):[ev(x)]))s+=tT(v);return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:F2(a=>tT(ev(a[0])).length,1,1),
DATE:F2(a=>{const p=a.map(g1);
if(p[0]<1900||p[0]>9999)return U;const s=(Date.UTC(p[0],p[1]-1,p[2])-EP)/864e5;
return s<61||s>2958465?U:s},3,3),
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function sd(a,l){if(!a.length||a.length>2)return V;const t=tT(ev(a[0]));
const n=a.length===2?g1(a[1]):1;if(n<0)return V;return l?t.slice(0,n):n===0?"":t.slice(-n)}
function pt(a,k){if(a.length-1)return V;let n=F(tN2(ev(a[0])));
if(n<61||n>2958465)return U;return+new Date(n*864e5+EP).toISOString().slice(0,10).split("-")[k]}
function ev(n){switch(n.k){
case"l":return n.v;
case"R":return n.c1===n.c2&&n.r1===n.r2?cv(n.c1,n.r1):V;
case"u":{if(n.o==="+")return ev(n.a);const x=tN2(ev(n.a));return n.o==="%"?x/100:-x||0}
case"f":{const f=FN[n.n];return f?f(n.a):N}
case"b":{const o=n.o,a=ev(n.a),b=ev(n.b);
if(o==="&"){const s=tT(a),t=tT(b);return s+t}
if("=<>".includes(o[0])){if(isE(a))return a;if(isE(b))return b;const r=ord(a,b);
return{"=":r===0,"<>":r!==0,"<":r<0,">":r>0,"<=":r<=0,">=":r>=0}[o]}
const x=tN2(a),y=tN2(b);
if(o==="/")return y===0?D:fin(x/y);
if(o==="^"){if(x===0&&y===0)return U;if(x===0&&y<0)return D;const p=Pw(x,y);return Number.isNaN(p)?U:fin(p)}
return fin(eval("x"+o+"y"))}}}
const fmt=v=>isE(v)?v.e:typeof v=="boolean"?v?"TRUE":"FALSE":typeof v=="string"?JSON.stringify(v):v==null?"0":""+(v||0);
fs.mkdirSync(O+"/"+id,{recursive:true});let o="";
for(const x of cells)if(x.content[0]==="=")o+=x.ref+"\t"+fmt(cv(x.c,x.r))+"\n";
fs.writeFileSync(O+"/"+id+"/values.txt",o)}
