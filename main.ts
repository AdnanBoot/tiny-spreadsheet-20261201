import fs from'node:fs';
let{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,
E=e=>({e}),Z=v=>v&&v.e,V=E('#VALUE!'),N=E('#NUM!'),A=E('#N/A'),D=E('#DIV/0!'),R=E('#REF!'),M=E('#NAME?'),C=E('#CIRC!'),
t=v=>{throw v},{min:m,max:X,floor:F}=Math,T=v=>(typeof v)[0],U=s=>[s.charCodeAt(0)-64,+s.slice(1)],
Y=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,
P=s=>{
let k=[],i=0,o=v=>k[i]===v,b=(n,z)=>()=>{let a=n();while(z.includes(k[i]))a=[7,k[i++],a,n()];return a};
s.replace(/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g,(_,a,b,c,d,e)=>k.push(a?[0,+a]:b?[1,b.slice(1,-1).replaceAll('""','"')]:c?[2,c.replaceAll('$','')]:d?[3,d.toUpperCase()]:e));
let p=()=>{let x=k[i++],p,q,c,r,d,u,g,z;return x[0]<2?[0,x[1]]:x[0]==2?([p,q]=x[1].split(':'),[c,r]=U(p),q?([d,u]=U(q),[2,m(c,d),m(r,u),X(c,d),X(r,u)]):[1,c,r]):x[0]==3?(o('(')?(i++,g=[],!o(')')&&(g.push(e()),(()=>{while(o(','))i++,g.push(e())})()),i++,[6,x[1],g]):x[1]=='TRUE'||x[1]=='FALSE'?[0,x[1]=='TRUE']:[3]):(z=e(),i++,z)},
u=()=>o('-')||o('+')?[4,k[i++],u()]:p(),c=()=>{let a=u();while(o('%'))i++,a=[5,a];return a},e=b(b(b(b(b(c,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);return e();
},
Q=(n,s,g)=>{n[0]==1?s.push(n):n[0]==2?g.push(n):n[0]==7?(Q(n[2],s,g),Q(n[3],s,g)):n[0]==4||n[0]==5?Q(n[n[0]==4?2:1],s,g):n[0]==6&&n[2].map(a=>Q(a,s,g))},
run=txt=>{
let G=[],H=[],K=(c,r)=>r*32+c;
for(let l of txt.split('\n'))if(l){
let b=l.indexOf('\t'),q=l.slice(0,b),z=l.slice(b+1),[c,r]=U(q),f=z[0]=='=',
v=f?undefined:z[0]=="'"?z.slice(1):z=='TRUE'?!0:z=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(z)?+z:z,
x={q,c,r,f,a:f?P(z.slice(1)):0,v};if(f)H.push(x);G[K(c,r)]=x;
}
for(let f of H){
let s=[],g=[],o=new Set();Q(f.a,s,g);
for(let x of s){let y=G[K(x[1],x[2])];y&&y.f&&o.add(y)}
for(let q of g)for(let y of H)y.c>=q[1]&&y.c<=q[3]&&y.r>=q[2]&&y.r<=q[4]&&o.add(y);
f.d=[...o];
}
let n=0,S=[],J=v=>{v.i=v.l=n++;S.push(v);v.o=1;for(let w of v.d)w.i==null?(J(w),v.l=m(v.l,w.l)):w.o&&(v.l=m(v.l,w.i));if(v.l==v.i){let p=[],w;do{w=S.pop();w.o=0;p.push(w)}while(w!==v);(p.length>1||v.d.includes(v))&&p.map(x=>x.k=1)}};
for(let f of H)f.i==null&&J(f);
let h=x=>isFinite(x)?x:t(N),
c=(a,r)=>{let x=G[K(a,r)];if(!x)return null;if(!x.f)return x.v;if(x.k)return C;if(x.v===undefined)try{x.v=e(x.a)??0}catch(z){x.v=z}return x.v},
j=v=>(v=v??0,T(v)=='n'?v:T(v)=='b'?+v:(v=Y.exec(v))?(v[2]?+v[1]/100:+v[1]):t(V)),
s=v=>(v=v??'',T(v)=='s'?v:T(v)=='b'?(v?'TRUE':'FALSE'):!v?'0':String(+v.toPrecision(15))),
b=v=>(v=v??!1,T(v)=='b'?v:T(v)=='n'?!!v:(v=v.toUpperCase())=='TRUE'?!0:v=='FALSE'?!1:t(V)),
r=v=>T(v)=='n'?0:T(v)=='s'?1:2,
d=(a,b)=>a??(T(b)=='n'?0:T(b)=='s'?'':!1),
u=(a,b)=>{if(a===b)return 0;a=d(a,b);b=d(b,a);let x=r(a),y=r(b);return x!=y?(x<y?-1:1):x==1?(a=a.toLowerCase(),b=b.toLowerCase(),a<b?-1:a>b?1:0):+a<+b?-1:+a>+b?1:0},
q=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:0,
l=g=>{let o=[];for(let i=g[2];i<=g[4];i++)for(let a=g[1];a<=g[3];a++)o.push(c(a,i));return o},
y=g=>{let o=[];for(let a of g){let z=q(a);if(z)for(let v of l(z))Z(v)?t(v):T(v)=='n'&&o.push(v);else o.push(j(e(a)))}return o},
k=(v,z,w)=>{let f=-1;for(let i=0;i<z.length;i++){let x=z[i];if(x==null||Z(x)||r(x)!=r(v))continue;let o=u(x,v);if(!w){if(!o)return i}else if(w==1?o<=0:o>=0)f=i;else break}return f},
W=a=>Math.trunc(j(e(a))),L=(g,a,b)=>(g.length<a||g.length>b)&&t(V),
w=x=>x.reduce((a,b)=>a+b,0),
z=(g,f)=>{L(g,1,2);let x=s(e(g[0])),n=g.length==2?W(g[1]):1;return n<0?t(V):f?x.slice(0,n):!n?'':x.slice(-n)},
p=(g,i)=>{L(g,1,1);let n=F(j(e(g[0])));(n<61||n>2958465)&&t(N);let x=new Date((n-25569)*864e5);return[x.getUTCFullYear(),x.getUTCMonth()+1,x.getUTCDate()][i]},
_,B={
__proto__:null,
SUM:g=>h(w(y(g))),AVERAGE:g=>(_=y(g)).length?h(w(_)/_.length):t(D),
MIN:g=>(_=y(g)).length?_.reduce((a,b)=>b<a?b:a):0,MAX:g=>(_=y(g)).length?_.reduce((a,b)=>b>a?b:a):0,
COUNT:g=>{let n=0;for(let a of g){let i=q(a);if(i)for(let v of l(i))T(v)=='n'&&n++;else try{let v=e(a);(T(v)=='n'||T(v)=='b'||T(v)=='s'&&(j(v),1))&&n++}catch{}}return n},
IF:g=>(L(g,2,3),b(e(g[0]))?e(g[1]):g.length==3?e(g[2]):!1),
VLOOKUP:g=>{L(g,3,4);let v=e(g[0]);v==null&&t(A);let i=q(g[1])||t(V),a=W(g[2]),x=g.length==4?b(e(g[3])):!0;a<1&&t(V);a>i[3]-i[1]+1&&t(R);let o=k(v,l([2,i[1],i[2],i[1],i[4]]),x?1:0);return o<0?t(A):c(i[1]+a-1,i[2]+o)},
INDEX:g=>{L(g,2,3);let i=q(g[0])||t(V),r=W(g[1]),a=1;g.length==3?a=W(g[2]):i[2]==i[4]&&i[3]>i[1]&&(a=r,r=1);(r<1||a<1)&&t(V);(r>i[4]-i[2]+1||a>i[3]-i[1]+1)&&t(R);return c(i[1]+a-1,i[2]+r-1)},
MATCH:g=>{L(g,2,3);let v=e(g[0]);v==null&&t(A);let i=q(g[1])||t(V),o=g.length==3?Math.sign(W(g[2])):1;i[2]!=i[4]&&i[1]!=i[3]&&t(A);let f=k(v,l(i),o);return f<0?t(A):f+1},
CONCAT:g=>{let o='';for(let a of g){let i=q(a);for(let v of i?l(i):[e(a)])o+=Z(v)?t(v):s(v)}return o},
LEFT:g=>z(g,1),RIGHT:g=>z(g,0),LEN:g=>(L(g,1,1),s(e(g[0])).length),
DATE:g=>{L(g,3,3);let[y,m,d]=g.map(W);(y<1900||y>9999)&&t(N);m+=y*12-1;y=F(m/12);y<100&&t(N);let o=Date.UTC(y,m-y*12,d)/864e5+25569;return o>=61&&o<=2958465?o:t(N)},
YEAR:g=>p(g,0),MONTH:g=>p(g,1),DAY:g=>p(g,2)
};
function e(n){
let k=n[0],v,a,i,o,x,y,p;
return k==0?n[1]:k==1?(Z(v=c(n[1],n[2]))?t(v):v):k==2?t(V):k==3?t(M):k==4?(v=e(n[2]),n[1]=='+'?v:(x=j(v))?-x:0):k==5?j(e(n[1]))/100:k==6?(B[n[1]]?B[n[1]](n[2]):t(M)):(a=e(n[2]),i=e(n[3]),o=n[1],o=='&'?s(a)+s(i):'=<>'.includes(o[0])?(v=u(a,i),{'=':!v,'<>':!!v,'<':v<0,'>':v>0,'<=':v<=0,'>=':v>=0}[o]):(x=j(a),y=j(i),o=='+'?h(x+y):o=='-'?h(x-y):o=='*'?h(x*y):o=='/'?(y?h(x/y):t(D)):!x&&!y?t(N):!x&&y<0?t(D):isNaN(p=x**y)?t(N):h(p)));
}
let f=v=>Z(v)?v.e:T(v)=='b'?(v?'TRUE':'FALSE'):T(v)=='s'?JSON.stringify(v):''+(v||0);
return H.map(x=>`${x.q}\t${f(c(x.c,x.r))}\n`).join('');
};
for(let n of fs.readdirSync(I).sort())if(fs.statSync(`${I}/${n}`).isDirectory()){
let o=`${O}/${n}`;fs.mkdirSync(o,{recursive:!0});
fs.writeFileSync(`${o}/values.txt`,run(fs.readFileSync(`${I}/${n}/workbook.txt`,'utf8')));
}
