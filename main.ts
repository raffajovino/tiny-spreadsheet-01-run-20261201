import fs from"node:fs";
const F=c=>({e:c}),e=v=>v&&typeof v=="object";
const V="#VALUE!",U="#DIV/0!",X="#REF!",Y="#NUM!",A="#N/A";
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][A-Za-z0-9_.]*)|([<>=]+|[-+*/^&%,()]))/y;
const N=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const fi=x=>Number.isFinite(x)?x:F(Y);
let M;
const tn=v=>e(v)?v:typeof v=="string"?(M=N.exec(v))?+M[1]/(M[2]?100:1):F(V):+v;
const tt=v=>typeof v=="string"?v:v==null?"":e(v)?v:typeof v=="boolean"?v?"TRUE":"FALSE":String(+v.toPrecision(15));
const tb=v=>typeof v=="boolean"?v:e(v)?v:v==null?false:typeof v=="number"?!!v:(v=v.toUpperCase())=="TRUE"?true:v=="FALSE"?false:F(V);
const rk=v=>"nsb".indexOf((typeof v)[0]);
const nz=(v,t)=>v==null?(typeof t=="number"?0:typeof t=="string"?"":false):v;
const od=(a,b)=>{a=nz(a,b);b=nz(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)};
const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const tk=s=>{const o=[];let a=0;while(a<s.length){if(!s.slice(a).trim())break;R.lastIndex=a;const m=R.exec(s);if(!m)throw 0;a=R.lastIndex;let g=0;while(m[++g]===void 0);o.push(g==1?[0,+m[1]]:g==2?[1,m[2].slice(1,-1).replace(/""/g,'"')]:g==3?[2,m[3].replace(/\$/g,"")]:g==4?[3,m[4].toUpperCase()]:[4,m[5]])}return o};
let T,i;
const is=v=>T[i]&&T[i][0]==4&&T[i][1]==v;
const up=()=>{let a;if(is("-")){i++;a=["b","-",["l",0],up()]}else if(is("+")){i++;a=up()}else a=pri();while(is("%")){i++;a=["b","/",a,["l",100]]}return a};
const PR={"=":1,"<>":1,"<":1,">":1,"<=":1,">=":1,"&":2,"+":3,"-":3,"*":4,"/":4,"^":5};
const ex=p=>{let a=up();while(T[i]){const o=T[i][1],q=PR[o];if(!q||q<p)break;i++;a=["b",o,a,ex(q+1)]}return a};
const pri=()=>{const t=T[i++];if(!t)throw 0;if(t[0]<2)return["l",t[1]];if(t[0]==2){const[a,b]=t[1].split(":").map(cc);if(!b)return["r",a[0],a[1]];return["R",a[0],a[1],b[0],b[1]]}if(t[0]==3){if(is("(")){i++;const g=[];while(!is(")")){g.push(ex(1));if(!is(","))break;i++}if(!is(")"))throw 0;i++;return["f",t[1],g]}return["l",{"TRUE":true,"FALSE":false}[t[1]]??F("#NAME?")]}if(t[1]=="("){const a=ex(1);if(!is(")"))throw 0;i++;return a}throw 0};
const pf=s=>{T=tk(s);i=0;const t=ex(1);if(T[i]!==void 0)throw 0;return t};
const nm=(n,o)=>{const ad=(c,r)=>{const y=at[r*32+c];if(y&&y[2])o.add(y)};if(n[0]=="r")ad(n[1],n[2]);else if(n[0]=="R")for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)ad(c,r);else if(n[0]=="b"){nm(n[2],o);nm(n[3],o)}else if(n[0]=="f")for(const a of n[2])nm(a,o)};
const rc=n=>n[0]=="R"?n:n[0]=="r"?["R",n[1],n[2],n[1],n[2]]:null;
const cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(val(c,r));return o};
const ns=a=>{const o=[];for(const n of a){const q=rc(n);if(q)for(const v of cs(q)){if(e(v))return v;typeof v=="number"&&o.push(v)}else{const v=tn(ev(n));if(e(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||e(x)||rk(x)!==rk(v))continue;const o=od(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const num=a=>{const v=tn(ev(a));return e(v)?v:Math.trunc(v)};
const H=(a,f)=>{const x=ns(a);return x&&x.e?x:f(x)};
const sd=(a,l)=>{if(a.length<1||a.length>2)return F(V);const t=tt(ev(a[0]));if(e(t))return t;const n=a.length>1?num(a[1]):1;if(e(n))return n;if(n<0)return F(V);return l?t.slice(0,n):t.slice(-n||1/0)};
const pt=(a,k)=>{if(a.length!==1)return F(V);let n=num(a[0]);if(e(n))return n;if(n<61||n>2958465)return F(Y);const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const W=(a,l,h)=>{if(a.length<l||a.length>h)return F(V);const v=ev(a[0]);if(e(v))return v;if(v==null)return F(A);const q=rc(a[1]);return q?[v,q]:F(V)};
const G={
SUM:a=>H(a,x=>fi(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>H(a,x=>x.length?fi(x.reduce((s,v)=>s+v,0)/x.length):F(U)),
MIN:a=>H(a,x=>x.length?Math.min(...x):0),
MAX:a=>H(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const t of a){const q=rc(t);if(q){for(const v of cs(q))n+=typeof v=="number";continue}const v=ev(t);n+=v!=null&&!e(tn(v))}return n},
IF:a=>{if(a.length<2||a.length>3)return F(V);const c=tb(ev(a[0]));return e(c)?c:c?ev(a[1]):a.length>2?ev(a[2]):false},
VLOOKUP:a=>{const w=W(a,3,4);if(w.e)return w;const[v,q]=w;const c=num(a[2]),p=a.length>3?tb(ev(a[3])):true;if(e(c))return c;if(e(p))return p;if(c<1)return F(V);if(c>q[3]-q[1]+1)return F(X);const k=lk(v,cs(["R",q[1],q[2],q[1],q[4]]),p?1:0);return k<0?F(A):val(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(a.length<2||a.length>3)return F(V);const q=rc(a[0]);if(!q)return F(V);let r=num(a[1]);if(e(r))return r;let c=1;if(a.length>2){c=num(a[2]);if(e(c))return c}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return F(V);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return F(X);return val(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{const w=W(a,2,3);if(w.e)return w;const[v,q]=w;let t=1;if(a.length>2){t=num(a[2]);if(e(t))return t;t=Math.sign(t)}if(q[2]!==q[4]&&q[1]!==q[3])return F(A);const k=lk(v,cs(q),t);return k<0?F(A):k+1},
CONCAT:a=>{let s="";for(const n of a){const q=rc(n);for(const v of q?cs(q):[ev(n)]){const t=tt(v);if(e(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(a.length!==1)return F(V);const t=tt(ev(a[0]));return e(t)?t:t.length},
DATE:a=>{if(a.length!==3)return F(V);const p=a.map(num);const w=p.find(e);if(w)return w;if(p[0]<1900||p[0]>9999)return F(Y);const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return s<61||s>2958465?F(Y):s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const bi=(o,a,b)=>{if(o=="&")return e(a=tt(a))?a:e(b=tt(b))?b:a+b;if(/^[=<>]/.test(o)){if(e(a))return a;if(e(b))return b;const c=od(a,b);return o=="="? !c:o=="<>"? !!c:o=="<"?c<0:o==">"?c>0:o=="<="?c<=0:c>=0}const x=tn(a),y=tn(b);if(e(x))return x;if(e(y))return y;const z=o=="/"?y===0?F(U):x/y:o=="^"?x===0&&y<=0?(y?F(U):F(Y)):Math.pow(x,y):{"+":x+y,"-":x-y,"*":x*y}[o];return e(z)?z:z!==z?F(Y):fi(z)};
const ev=n=>n[0]=="l"?n[1]:n[0]=="r"?val(n[1],n[2]):n[0]=="R"?F(V):n[0]=="f"?(typeof G[n[1]]=="function"?G[n[1]](n[2]):F("#NAME?")):bi(n[1],ev(n[2]),ev(n[3]));
const fv=v=>e(v)?v.e:typeof v=="boolean"?v?"TRUE":"FALSE":typeof v=="string"?JSON.stringify(v):""+(v??0);
let at;
const val=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x[2])return x[4];if(x[4]!==void 0)return x[4];return x[4]=ev(x[3])};
for(const id of fs.readdirSync("/input")){const t=fs.readFileSync("/input/"+id+"/workbook.txt","utf8");at=[];const cells=[];for(const line of t.split("\n")){if(line){const[ref,ct]=line.split("\t"),f=ct[0]=="=",x=[...cc(ref),f,null,,,,,ref];if(f)x[3]=pf(ct.slice(1));else x[4]=ct[0]=="'"?ct.slice(1):{"TRUE":true,"FALSE":false}[ct]??(ct!==""&&!isNaN(+ct)?+ct:ct);cells.push(x);at[x[1]*32+x[0]]=x}}
const stk=[];const dfs=v=>{if(!v[7]){const o=new Set();nm(v[3],o);v[7]=[...o]}stk.push(v);v[5]=1;for(const w of v[7]){if(!w[5])dfs(w);else if(w[5]==1)stk.slice(stk.indexOf(w)).forEach(u=>u[4]=F("#CIRC!"))}stk.pop();v[5]=2};for(const x of cells)if(x[2]&&!x[5])dfs(x);
let o="";for(const x of cells)if(x[2])o+=x[8]+"\t"+fv(val(x[0],x[1]))+"\n";fs.mkdirSync("/output/"+id,{recursive:true});fs.writeFileSync("/output/"+id+"/values.txt",o)}
