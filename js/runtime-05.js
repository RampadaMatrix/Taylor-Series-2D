"use strict";
var ulr=new Set(["Less","LessEqual","Greater","GreaterEqual","Equal","NotEqual"]);












var Ilr=Si("indexed_collection<boolean | missing>"),Hse=Si("boolean | missing");

var IJt=-1;




























var wlr=16;







var Wlr=new WeakMap,Wot=new WeakMap,Rlr=new WeakMap,Rot=new WeakMap;
var qVi=new WeakSet;


















var Vot=new Set(["Nothing","Missing","Module"]);



var zlr=new Set(["Comprehension","Loop","ParallelComprehension","ParallelLoop","Sum","Product","Integrate","CircularIntegrate","ContourIntegrate","D","Series"]),Klr=new Set(["Element","Limits","Tuple","Triple","Pair","Single","Set"]);









var GO=new WeakMap;









var Ulr=class{ce;defs;mine;constructor(t,e,i){this.ce=t,this.defs=i.map(n=>{let r=e?.bindings.get(n);return r!==void 0&&oi(r)&&!r.value.isConstant?r.value:void 0}),this.mine=i.map(()=>{})}install(){this.ce._ephemeralWriteDepth+=1;try{this.defs.forEach((t,e)=>{t&&t.value!==this.mine[e]&&(t.value=this.mine[e])})}finally{this.ce._ephemeralWriteDepth-=1}}capture(){this.mine=this.defs.map(t=>t?.value)}subs(t){let e;return this.mine.forEach((i,n)=>{i!==void 0&&((e??={})[t[n]]=i)}),e}};
















var GJt=new WeakMap;


var _ne=1e6,Kot=20n,ngr=Math.log10((1+Math.sqrt(5))/2);




var d9i=1e3;



var BJt=ltr(([t,e],{numericApproximation:i,engine:n,expression:r})=>{let o=r!==void 0&&y(r)&&r.nops===2?r.ops.map((s,a)=>E(s)&&s.isExact?s:[t,e][a]):void 0;return fo([t,e],ggr(t,e,i,n,o))});




var hgr=[{Choose:{description:"Binomial coefficient: number of ways to choose k items from n. Agrees with Binomial for all defined values.",examples:["Choose(5, 2)","Choose(-3, 2)"],parameters:{n:{description:"The size of the pool; a negative or non-integer value extends the coefficient through the Gamma function.",sample:"5"},m:{description:"The number of items chosen; with a non-negative integer `n`, the result is 0 for a negative integer or an integer greater than `n`.",sample:"2"}},complexity:1200,signature:"(n: broadcastable<complex | infinity>, m: broadcastable<complex | infinity>) -> number",nanBehavior:"propagate",type:([t,e],i)=>ye.forResult(NJt(t,e),i.engine._typeResolver),evaluate:BJt}},{Fibonacci:{description:"Compute the nth Fibonacci number. With a second operand, `Fibonacci(n, x)` is the Fibonacci polynomial `F_n(x)`, with `F_n(1) = Fibonacci(n)`.",wikidata:"Q47577",examples:["Fibonacci(10)","Fibonacci(5, x)"],signature:"(n: broadcastable<integer>, x: broadcastable<number>?) -> number",parameters:{n:{description:"The index; `Fibonacci(0)` is 0, and a negative index follows `F_{-n} = (-1)^{n+1} F_n`.",sample:"10"},x:{description:"The variable of the Fibonacci polynomial; without it the result is the Fibonacci number.",sample:"2"}},type:([,t],e)=>ye.forResult(t===void 0?"integer":"number",e.engine._typeResolver),evaluate:ks(([t,e],{engine:i})=>{let n=An(t);if(n===null)return;if(e!==void 0)return agr(n,e,i);let r=n<0n?-n:n;if(Number(r)*ngr>_ne)return;let o;if(r===0n)o=0n;else if(r===1n)o=1n;else{let s=0n,a=1n,l=0;for(let g=2n;g<=r;g++){(++l&65535)===0&&Ht(i._deadlineFrame);let u=s+a;s=a,a=u}o=a}return n<0n&&r%2n===0n&&(o=-o),i.number(o)})},Binomial:{description:"Compute the binomial coefficient C(n, k) = n! / (k! (n-k)!). Agrees with Choose for all defined values.",keywords:["choose","nCr","combination"],wikidata:"Q209875",signature:"(n: broadcastable<complex | infinity>, k: broadcastable<complex | infinity>) -> number",examples:["Binomial(10, 3)","Binomial(n, 2)"],parameters:{n:{description:"The size of the pool; a negative or non-integer value extends the coefficient through the Gamma function.",sample:"10"},k:{description:"The number of items chosen; with a non-negative integer `n`, the result is 0 for a negative integer or an integer greater than `n`.",sample:"3"}},nanBehavior:"propagate",type:([t,e],i)=>ye.forResult(NJt(t,e),i.engine._typeResolver),evaluate:BJt},Pochhammer:{description:"Rising factorial (Pochhammer symbol) (x)_n = x(x+1)…(x+n-1).",wikidata:"Q2339261",examples:["Pochhammer(3, 4)","Pochhammer(x, 3)"],parameters:{x:{description:"The first factor of the product.",sample:"3"},n:{description:"The number of factors; 0 gives 1, and a negative or non-integer value extends the product through the Gamma function.",sample:"4"}},signature:"(x: broadcastable<complex | infinity>, n: broadcastable<complex | infinity>) -> number",nanBehavior:"propagate",type:([t,e],i)=>{let n=LWe(t),r=LWe(e);if(!(n&&ie(n.type,"nan")||r&&ie(r.type,"nan"))){if(!n||!r||sm(n)||sm(r))return ye.forResult("number",i.engine._typeResolver);if(ie(r.type,"integer")&&Ad(bg(r))===!0){if(ie(n.type,"integer"))return ye.forResult("integer",i.engine._typeResolver);if(ie(n.type,"rational"))return ye.forResult("rational",i.engine._typeResolver);if(ie(n.type,"real"))return ye.forResult("real",i.engine._typeResolver)}return ye.forResult("number",i.engine._typeResolver)}},evaluate:([t,e],{numericApproximation:i,engine:n})=>fo([t,e],dgr(t,e,n,i))},CartesianProduct:{description:"Return the Cartesian product of input sets.",examples:['Count(CartesianProduct(Set(1, 2), Set("a", "b", "c")))'],parameters:[{description:"A factor of the product; each element of the result is a tuple with one component from each factor.",sample:"Set(1, 2)"}],wikidata:"Q173740",signature:"(set<any>+) -> set",collection:{isEnumerable:y3e,contains:(t,e)=>{if(!y(t))return!1;let i=t.ops;if(!e.isCollection||!y(e)||e.ops.length!==i.length)return!1;let n=e.ops;return Gzt(i,(r,o)=>r.contains(n[o]))},countOf:(t,e)=>{if(!y(t))return;let i=t.ops;if(!y(e,"Tuple")||e.nops!==i.length)return 0;let n=1n;for(let r=0;r<i.length;r++){let o=Bgr(i[r],e.ops[r]);if(o===void 0)return;n*=BigInt(o)}return Tf(n)},count:t=>{if(!y(t))return 0;let e=t.ops.map(i=>i.count);if(e.includes(1/0))return 1/0;if(!e.some(i=>i===void 0||typeof i=="number"&&!Number.isInteger(i)))return e.reduce((i,n)=>i*BigInt(n),1n)},iterator:mgr}},PowerSet:{description:"Return the power set of a set (set of all subsets).",examples:["Count(PowerSet(Set(1, 2, 3)))"],parameters:[{description:"The set whose subsets are listed; the power set of the empty set holds the empty set alone.",sample:"Set(1, 2, 3)"}],wikidata:"Q205170",signature:"(set<any>) -> set",collection:{isEnumerable:qh,contains:(t,e)=>{if(!y(t))return!1;let i=t.ops[0];return!e.isCollection||!y(e)?!1:Gzt(e.ops,n=>i.contains(n))},countOf:(t,e)=>{if(!y(t))return;let i=t.ops[0];if(!$n(i))return;if(U(e,"EmptySet"))return 1;if(!y(e,"Set")||e.nops===0)return 0;let n=h9i(i);return Tf(lk("Set",e.ops)?Ngr(n,e.ops):DJt(n,e.ops))},count:t=>{if(!y(t))return 0;let e=t.ops[0];if(e.isEmptyCollection)return 1;if(e.isFiniteCollection===!1)return 1/0;let i=e.count;if(i!==void 0&&!(typeof i=="bigint"||i+1>eyt))return i>=53?1n<<BigInt(i):2**i},isFinite:t=>{if(!y(t))return;let e=t.ops[0];return e.isEmptyCollection?!0:e.isFiniteCollection},iterator:pgr}},Permutations:{description:"Return all permutations of length k (default full length) of a collection. `Permutations(n)` for a non-negative integer n is the permutations of `Range(1, n)`, as lists, and `Permutations(n, k)` its arrangements of length k.",keywords:["nPr"],examples:["Permutations([1, 2, 3])","Permutations(3, 2)"],parameters:{xs:{description:"The collection to arrange; the elements of a string are its characters, and each arrangement is a string.",sample:"[1, 2, 3]"},n:{description:"A non-negative integer that stands for the collection `Range(1, n)`.",sample:"3"},k:{description:"The length of each arrangement, the whole length by default; 0 gives one empty arrangement, and a length past the size of the collection none.",sample:"2"}},signature:"((xs: S, k: integer?) -> list<string> where S: string) & ((n: integer<0..>, k: integer?) -> list<list<integer>>) & ((xs: collection, k: integer?) -> list<list>)",collection:{isEnumerable:t=>y(t)&&t.op1.isInteger===!0?Bce(t).isEnumerableCollection:qh(t),isLazy:()=>!0,count:t=>CAe(t),isEmpty:t=>{let e=CAe(t);return e===void 0?void 0:e===0},isFinite:t=>{if(!y(t))return;let e=Bce(t);if((t.ops[1]?Zc(t.ops[1]):e.count)===0)return!0;let i=e.isFiniteCollection;return i===!1?void 0:i},iterator:Cgr,at:(t,e)=>bAe(t,e,!0,kJt,CAe),atBigint:(t,e)=>bAe(t,e,!0,kJt,CAe),indexOf:(t,e)=>yAe(t,e,!0,YJt),contains:(t,e)=>{let i=yAe(t,e,!0,YJt);return i===void 0?f6e(t,e):i!==0},countOf:(t,e)=>{let i=EWe(t,!0);if(i===void 0)return;let n=Jot(i,e);if(n!==void 0)return n===null?0:Tf(xgr(i.all,n))}}},Combinations:{description:"Return all k-element combinations of a collection.",wikidata:"Q202805",examples:["Combinations([1, 2, 3, 4], 2)",'Combinations("abc", 2)'],parameters:{xs:{description:"The collection to choose from, in its order; the elements of a string are its characters, and each combination is a string.",sample:"[1, 2, 3, 4]"},k:{description:"The number of elements of each combination; 0 gives one empty combination, and a number past the size of the collection none.",sample:"2"}},signature:"((xs: S, k: integer) -> list<string> where S: string) & ((xs: collection, k: integer) -> list<list>)",collection:{isEnumerable:qh,isLazy:()=>!0,count:t=>AAe(t),isEmpty:t=>{let e=AAe(t);return e===void 0?void 0:e===0},isFinite:t=>{if(!y(t))return;if((t.ops[1]?Zc(t.ops[1]):t.op1.count)===0)return!0;let e=t.op1.isFiniteCollection;return e===!1?void 0:e},iterator:Agr,at:(t,e)=>bAe(t,e,!1,VJt,AAe),atBigint:(t,e)=>bAe(t,e,!1,VJt,AAe),indexOf:(t,e)=>yAe(t,e,!1,FJt),contains:(t,e)=>{let i=yAe(t,e,!1,FJt);return i===void 0?f6e(t,e):i!==0},countOf:(t,e)=>{let i=EWe(t,!1);if(i===void 0)return;let n=Jot(i,e);if(n!==void 0)return n===null?0:Tf(DJt(i.all,n))}}},IntegerPartitions:{description:"Return the partitions of n, each a list of its positive parts in non-increasing order, in reverse lexicographic order. The second operand limits the number of parts: `IntegerPartitions(n, k)` keeps those of at most k parts, a list `[k]` exactly k parts, and `[kmin, kmax]` or `[kmin, kmax, step]` a range of numbers of parts (kmax may be `Infinity`, and `All` is no limit). `IntegerPartitions(n, kspec, [s1, s2, ...])` draws the parts from the given positive integers, and a fourth operand m keeps the first m partitions. There is no partition of a negative n, and the only one of 0 is the empty list.",keywords:["partition","partitions of an integer"],examples:["IntegerPartitions(4)  // [[4],[3,1],[2,2],[2,1,1],[1,1,1,1]]","IntegerPartitions(8, [3])  // exactly three parts","Count(IntegerPartitions(100, 100, [1, 5, 10, 25, 50]))  // 292"],signature:"(n: integer, k: any?, parts: list<integer>?, count: integer?) -> list<list<integer>>",parameters:{n:{description:"The integer to partition; a negative one has no partition, and 0 has one, the empty list.",sample:"4"},k:{description:"The number of parts: `k` keeps the partitions of at most k parts, `[k]` exactly k, `[kmin, kmax]` or `[kmin, kmax, step]` a range, and `All` sets no limit.",sample:"2"},parts:{description:"The positive integers that the parts are drawn from.",sample:"[1, 5, 10]"},count:{description:"The number of partitions kept, the first ones.",sample:"3"}},collection:{isEnumerable:t=>x4(t)===void 0?void 0:!0,isLazy:()=>!0,count:t=>Eot(t),isEmpty:t=>{let e=Eot(t);return e===void 0?void 0:e===0},isFinite:t=>x4(t)===void 0?void 0:!0,iterator:f9i,at:(t,e)=>RJt(t,e),atBigint:(t,e)=>RJt(t,e),indexOf:(t,e)=>jJe(t,e),contains:(t,e)=>{let i=jJe(t,e);return i===void 0?void 0:i!==0},countOf:(t,e)=>{let i=jJe(t,e);return i===void 0?void 0:i===0?0:1}}},Multinomial:{description:"Compute the multinomial coefficient for multiple integers.",examples:["Multinomial(2, 1, 1)"],parameters:[{description:"The size of one group; the result is `(k1 + k2 + ...)! / (k1! k2! ...)`, and it stays unevaluated when a size is negative.",sample:"2"}],wikidata:"Q20820114",signature:"(integer+) -> integer",evaluate:ks((t,{engine:e})=>{let i=t.map(Gg);if(i.some(s=>s===null||s<0))return;let n=i.reduce((s,a)=>s+(a??0),0);if(Uz(n)>_ne)return;let r=s=>{let a=1n,l=0;for(let g=2n;g<=BigInt(s);g++)(++l&65535)===0&&Ht(e._deadlineFrame),a*=g;return a},o=r(n);for(let s of i)o/=r(s);return e.number(o)})},Subfactorial:{description:"Compute the number of derangements (subfactorial) of n items.",wikidata:"Q2361661",examples:["Subfactorial(4)"],parameters:[{description:"The number of items; `Subfactorial(0)` is 1, and a negative integer stays unevaluated.",sample:"4"}],signature:"(broadcastable<integer>) -> integer",evaluate:ks(([t],{engine:e})=>{if(t.isInteger!==!0)return;let i=Gg(t);if(i===null||i<0||Uz(i)>_ne)return;let n=1n,r=1n,o=0;for(let s=1;s<=i;s++)(++o&65535)===0&&Ht(e._deadlineFrame),r=-r,n=BigInt(s)*n+r;return e.number(n)})},BellNumber:{description:"Compute the Bell number B(n), the number of partitions of a set of n elements. With a second operand, `BellNumber(n, x)` is the Bell (Touchard) polynomial `B_n(x)`, with `B_n(1) = BellNumber(n)`.",wikidata:"Q816063",examples:["BellNumber(5)","BellNumber(3, x)"],signature:"(n: broadcastable<integer>, x: broadcastable<number>?) -> number",parameters:{n:{description:"The number of elements of the set; `BellNumber(0)` is 1, and a negative integer stays unevaluated.",sample:"5"},x:{description:"The variable of the Bell polynomial; without it the result is the Bell number.",sample:"2"}},type:([,t],e)=>ye.forResult(t===void 0?"integer":"number",e.engine._typeResolver),evaluate:ks(([t,e],{engine:i})=>{if(t.isInteger!==!0)return;let n=Gg(t);if(n===null||n<0)return;if(e!==void 0)return lgr(n,e,i);if(rgr(n)>_ne)return;let r=[1n],o=0;for(let s=1;s<=n;s++){let a=[r[r.length-1]];for(let l=0;l<r.length;l++)(++o&65535)===0&&Ht(i._deadlineFrame),a.push(a[l]+r[l]);r=a}return i.number(r[0])})}}];


var m9i=1e4,eyt=2e5;






var tyt=5e6,bgr=1e5,ygr=64n;











var WJt=new WeakMap;































var Wgr=24;



var kgr=(t,e,i)=>t<e?e:t>i?i:t,Ygr=1e-13;




var Fgr=(t,e,i)=>t<e?e:t>i?i:t;
var Xgr=8,Hgr=1;



var ryt=class{constructor(t){this.kernel=t}kernel;run(t){return qD(this.runSteps(t,!1))}*runSteps(t,e=!0){let i=[],n=!0;for(let r of t){n||(yield),n=!1;try{if(r.kind==="linear"){let a=e&&this.kernel.linearSolveAtSteps!==void 0?yield*this.kernel.linearSolveAtSteps(r.point,r.allRows===!0):this.kernel.linearSolveAt(r.point,r.allRows===!0);if(i.push({kind:"linear",index:r.index,solved:a}),a==="nonlinear")break;continue}let o=NaN;if(r.checkStart&&(o=e&&this.kernel.startRssSteps!==void 0?yield*this.kernel.startRssSteps(r.theta0):this.kernel.startRss(r.theta0),!Number.isFinite(o))){i.push({kind:"start",index:r.index,startRss:o});continue}let s;try{s=e&&this.kernel.lmSteps!==void 0?yield*this.kernel.lmSteps(r.theta0):this.kernel.lm(r.theta0)}catch(a){if(!Uf(a))throw a}if(i.push({kind:"start",index:r.index,startRss:o,lm:s}),s===void 0||s.timedOut)return{results:i,timedOut:!0}}catch(o){if(!Uf(o))throw o;return{results:i,timedOut:!0}}}return{results:i,timedOut:!1}}};
var B9i=class{constructor(t,e,i=n=>n()){this.pacer=e,this.inStep=i,this.inline=new ryt(t)}pacer;inStep;inline;run(t){return $O(this.inline.runSteps(t),this.pacer,this.inStep)}};
var Lgr=class{constructor(t,e,i,n={}){this.pool=e,this.problem=i,this.options=n,this.inline=n.pacer!==void 0?new B9i(t,n.pacer,n.inStep):new ryt(t)}pool;problem;options;inline;slicesOnPool=0;slicesDeclined=0;async run(t){this.throwIfAborted();let e=t.filter(o=>o.kind==="linear"),i=t.filter(o=>o.kind==="start"),n=[],r=!1;if(e.length>0){let o=await this.runLinear(e);n.push(...o.results),r=o.timedOut}if(this.throwIfAborted(),i.length>0&&!r){let o=await this.inline.run(i);n.push(...o.results),r=o.timedOut}return{results:n,timedOut:r}}throwIfAborted(){let t=this.options.signal;if(t?.aborted)throw new Bn({cause:t.reason})}async runLinear(t){let e=this.problem.gridIdx.length,i=t[0].allRows===!0;if(e===0||t.some(d=>d.allRows===!0!==i))return await this.inline.run(t);let n=this.problem.start.length,r=Tgr(n),o=Math.min(Math.max(1,this.pool.size),t.length),s=Math.ceil(t.length/o),a=[];for(let d=0;d<t.length;d+=s)a.push(t.slice(d,d+s));let l=await Promise.allSettled(a.map(async d=>{let I=new Float64Array(d.length*e);return d.forEach((h,m)=>I.set(h.point,m*e)),this.pool.runFitSlice(this.problem,I,i,this.options.deadline,this.options.iterationLimit,this.options.signal)})),g=[],u=!1,c=!1;for(let d=0;d<a.length;d++){let I=a[d],h=l[d];if(h.status==="fulfilled"){this.slicesOnPool+=1;let{out:p,done:f}=h.value,C;for(let A=0;A<f;A++){let b=zgr(p,A*r,n);g.push({kind:"linear",index:I[A].index,solved:b}),C=b}C==="nonlinear"?c=!0:f<I.length&&!c&&(u=!0);continue}if(this.slicesDeclined+=1,u||c)continue;let m=await this.inline.run(I);g.push(...m.results),m.timedOut&&(u=!0),m.results.some(p=>p.kind==="linear"&&p.solved==="nonlinear")&&(c=!0)}return{results:g,timedOut:u}}};








var LJt=2;
var Ogr=32;





var Y9i=new Set(["Sin","Cos","Tan","Cot","Sec","Csc"]);

var Qgr=new Map([["Sin",[1,0]],["Cos",[0,1]],["Tan",[1,-1]],["Cot",[-1,1]],["Sec",[0,-1]],["Csc",[-1,0]]]);


var $gr=new Set(["Cos","Sec","Cosh","Sech"]);



var _Jt=t=>t.symbol("False"),PJe=t=>t.symbol("True");




var tur=64*Number.EPSILON;
var iur=8,nur=1;



var our=[400,40],sur=[24,6],jJt=6,OJt=4e3,J9i=8e3,aur=8,PJt=300,lur=24;
var uur=.6180339887498949;









var Wce=(t,e,i)=>t<e?e:t>i?i:t;
















var n6={canonical:!1,structural:!1},w5=0,vAe=!1,xur=200;










var Sur=3;



var Rur=1023;
var kur=new Set(["Hold","Error","ErrorCode"]);















var zse=new WeakMap;





















var Qur=new Set([...fYe,"boolean","character","string","color","regexp","type",...M9]);





























var mFi=new Set(["Nothing","Missing"]),pFi="Module";


























































var GFi=Si("collection<any>");










var Kcr=new Set(["Return","Assign","AddTo","Declare","Loop","ParallelLoop","Break","Continue"]);







var SFi=/[\u0009-\u000d\u0020\u0085\u00a0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000]+/,Ocr=new RegExp(`^(?:${SFi.source})$`);






var Ucr=/^[+-]?(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+)(?:[eE][+-]?[0-9]+)?$/,Qcr=/^[+-]?[0-9a-zA-Z]+$/,$cr=/^[+-]?0([xb])/i,qcr=1e6;






var S_t=new WeakMap;



var idr=Si("dictionary<any>");
















var R_t=new WeakMap,k_t=new Set,Y_t=new Map;





var D_t=new Set(["type","value","constant","holdUntil"]);







var gR=new WeakMap;cN(gR);












var __t=new Set(["InvisibleOperator","Number","Multiply","Add","Power","Divide","Flatten","Order"]);



dZn(PWe);var pdr=[{Block:HVi,Program:$ar,Import:qar,Export:elr,Nothing:{description:"The value of an empty block or of a statement with no value; the sole member of the unit type. A list keeps it as an element.",type:"nothing",examples:["[1, Nothing, 2]"]},Missing:{description:"A value that is absent but whose position is preserved (Julia `missing`, R `NA`); the sole member of the `missing` type.",type:"missing",examples:["Missing + 1"]}},{InvisibleOperator:{description:"Implicit operator used for juxtapositions such as function application or multiplication.",complexity:9e3,lazy:!0,signature:"function",examples:["InvisibleOperator(2, x)"],canonical:(t,{engine:e})=>{let i=q0t(t,{engine:e});return i?y(i,"Multiply")&&i.isValid?(kVe(e,i.ops),K0(e,i.ops)):i:e.Nothing}},Sequence:{description:"Ordered sequence of expressions.",lazy:!0,signature:"function",examples:["[0, Sequence(1, 2), 3]"],type:(t,e)=>t.length===0?ye.forResult("nothing",e.engine._typeResolver):t.length===1?ye.forResult(t[0].type,e.engine._typeResolver):ye.forResult({kind:"tuple",elements:t.map(i=>({type:F1(i)}))},e.engine._typeResolver),canonical:(t,{engine:e})=>{let i=So(t);return i.length===0?e._fn("Sequence",[]):i.length===1?i[0]:e._fn("Sequence",i)}},Delimiter:{description:"Group expressions with explicit delimiters.",complexity:9e3,lazy:!0,signature:"(any, string?) -> any",examples:["Delimiter(1 + 2)"],type:(t,e)=>t.length===0?ye.forResult("nothing",e.engine._typeResolver):ye.forResult(t[0].type,e.engine._typeResolver),canonical:(t,{engine:e})=>{if(t.length===0)return e._fn("Tuple",[]);if(t.length>2)return e._fn("Delimiter",Ra(e,t,2));for(;t.length>0&&t.length<=2;){let r=dt(t[1])?t[1].string:void 0;if(r&&!(r.startsWith("(")&&r.endsWith(")")))break;let o=t[0];if(!y(o,"Delimiter")||o.isCanonical)break;t=o.ops}if(t.length===0)return e._fn("Tuple",[]);if(t.length>2)return e._fn("Delimiter",Ra(e,t,2));let i=t[0],n=dt(t[1])?t[1].string:void 0;if(y(i,"Sequence")){let r=yK(e,So(wZ(e,So(i.ops,void 0,!1)),void 0,!0));return(n===void 0||n==="(,)")&&hpi(r,o=>Acr(e,o))?e._fn("PointList",r):e._fn("Tuple",r)}return i=i.canonical,!n||n.startsWith("(")&&n.endsWith(")")?i:(n?.length??0)>3?e._fn("Delimiter",[i,e.error("invalid-delimiter",t[1].toString())]):e._fn("Delimiter",[i,jp(e,t[1],"string")])},evaluate:(t,e)=>{let i=e.engine;return t.length===0?i.Nothing:(t=c_t(t),t.length===1?t[0].evaluate(e):i._fn("Tuple",t.map(n=>n.evaluate(e))))},evaluateAsync:async(t,e)=>{let i=e.engine;if(t.length===0)return i.Nothing;t=c_t(t);let n=Ag(e);if(t.length===1)return t[0].evaluateAsync(n);let r=[];for(let o of t)r.push(await o.evaluateAsync(n));return i._fn("Tuple",r)}},Error:{description:"Represent an error expression.",lazy:!0,operands:Cv(rEe),complexity:500,signature:"((string|expression<ErrorCode>), expression?) -> nothing",parameters:[{description:"The nature of the error: a code string, or an `ErrorCode` expression with arguments.",sample:'"oops"'},{description:"The context of the error, such as the expression where it occurs.",sample:"x + 1"}],examples:['[1, RuntimeError("zero")]'],canonical:(t,{engine:e})=>e._fn("Error",t)},ErrorCode:{description:"Structured error code with optional arguments.",complexity:500,lazy:!0,operands:Cv(rEe),signature:"(string, any*) -> error",examples:['[1, RuntimeError(ErrorCode("out-of-range", 5))]'],canonical:(t,{engine:e})=>{let i=jp(e,t[0],"string"),n=dt(i)?i.string:void 0;return n==="incompatible-type"?e._fn("ErrorCode",[e.string(n),t[1],t[2]]):e._fn("ErrorCode",t)}},RuntimeError:{description:"Construct an error value when evaluated: the runtime counterpart of a written `Error(…)`, which is a static diagnostic node. Evaluates to `Error(code)`.",complexity:500,signature:"(string|expression<ErrorCode>) -> never",examples:['IsError(RuntimeError("oops"))'],evaluate:([t],{engine:e})=>{if(t!==void 0){if(dt(t))return e.error(t.string);if(y(t,"ErrorCode"))return e._fn("Error",[t])}}},Unevaluated:{description:"Prevent an expression from being evaluated",lazy:!0,signature:"(any) -> unknown",type:([t],e)=>ye.forResult(t.type,e.engine._typeResolver),canonical:(t,{engine:e,scope:i})=>e._fn("Unevaluated",wZ(e,t,i)),evaluate:([t],e)=>t.evaluate(e)},IsMissing:{description:"True for `Missing`, `NaN`, or a point whose coordinates are all `NaN`, regardless of provenance. `Nothing` is not an absent datum.",complexity:500,signature:"(any) -> boolean",parameters:[{description:"The value to test.",sample:"NaN"}],examples:["[IsMissing(Missing), IsMissing(NaN), IsMissing(0)]"],canonical:(t,{engine:e})=>{let i=wP(t);return i.length===1||!e.strict&&i.length>0?e._fn("IsMissing",i):e._fn("IsMissing",[i[0]??e.error("missing"),...i.slice(1).map(n=>e.error("unexpected-argument",n.toString()))])},evaluate:([t],{engine:e})=>t!==void 0&&SR(t)?void 0:t!==void 0&&QKe(t)?e.True:e.False},Coalesce:{description:"Return the first operand that is not ABSENT (`Missing`, `NaN`, or a point whose coordinates are all `NaN`), evaluated left-to-right. If every operand is absent, the last operand’s value is returned verbatim (still absent). `Nothing` passes through without selecting a fallback.",complexity:500,lazy:!0,selectsOperands:!0,missingBehavior:"handle",signature:"(any+) -> unknown",examples:["Coalesce(Missing, NaN, 3, 4)"],type:(t,e)=>ye.forResult(Sgr(t.map(i=>i.type)),e.engine._typeResolver),canonical:(t,{engine:e,scope:i})=>t.length===0?e.error("missing"):e._fn("Coalesce",wZ(e,t,i)),evaluate:(t,{engine:e,numericApproximation:i})=>{if(t.length===0)return e.error("missing");let n;for(let r=0;r<t.length;r++){let o=t[r].evaluate({numericApproximation:i});if(n=o,!QKe(o)){if(d_t(o.type.type)&&!SR(o))return o;if(o.freeVariables.length>0){let s=[o,...t.slice(r+1)];return s.length===1?s[0]:e._fn("Coalesce",s)}return o}}return n}},AssertPresent:{description:"Assert that a value is present: return it unchanged, or an `expected-present` error when it is ABSENT (`Missing`, `NaN`, or a point whose coordinates are all `NaN`). `Nothing` is the value of an empty block, not an absent datum, and passes through; an error operand propagates. Epsil spells it `x?!`. Only the value itself is checked, never the cells of a collection.",complexity:500,lazy:!0,missingBehavior:"handle",signature:"(any) -> unknown",examples:["[1, 2][1]?!"],type:([t],e)=>ye.forResult(nyt(t.type),e.engine._typeResolver),canonical:(t,{engine:e,scope:i})=>{let n=wP(t);return n.length===1||!e.strict&&n.length>0?e._fn("AssertPresent",wZ(e,n,i)):e._fn("AssertPresent",[n[0]===void 0?e.error("missing"):wZ(e,[n[0]],i)[0],...n.slice(1).map(r=>e.error("unexpected-argument",r.toString()))])},evaluate:([t],{engine:e,numericApproximation:i})=>{if(t===void 0)return e.error("missing");let n=t.evaluate({numericApproximation:i});return QKe(n)?e.error("expected-present",t.toString()):d_t(n.type.type)&&!SR(n)?n:n.freeVariables.length>0?e._fn("AssertPresent",[n]):n}},Hold:{description:"Hold an expression, preventing it from being canonicalized or evaluated until `ReleaseHold` is applied to it",lazy:!0,operands:Cv(rEe),holdClass:"quote",inspectsErrors:!0,signature:"(any) -> unknown",examples:["Hold(1 + 2)"],type:([t],e)=>{let i=t?.structureOf?.();if(i===void 0)return ye.forResult("unknown",e.engine._typeResolver);switch(i.kind){case"symbol":return ye.forResult("symbol",e.engine._typeResolver);case"string":return ye.forResult("string",e.engine._typeResolver);case"number":return ye.forResult(t.type,e.engine._typeResolver);default:return ye.forResult(Er(t.type)??"unknown",e.engine._typeResolver)}},eq:(t,e)=>{if(y(e,"Hold")){if(e.nops!==1)return!1;e=e.ops[0]}return!y(t)||t.nops!==1?!1:t.ops[0].isSame(e)},evaluate:(t,{engine:e})=>t.length===1?e.hold(t[0]):void 0},ReleaseHold:{description:"Release an expression held by `Hold`",lazy:!0,holdClass:"release",signature:"(any) -> unknown",examples:["ReleaseHold(Hold(1 + 2))"],type:([t],e)=>{let i=t?.structureOf?.();return i?.kind==="application"&&i.head==="Hold"?ye.forResult(i.children[0]?.type??"nothing",e.engine._typeResolver):ye.forResult(t?.type??"unknown",e.engine._typeResolver)},evaluate:([t],e)=>{if(y(t,"Hold"))return t.op1.canonical.evaluate(e);let i=t.canonical.evaluate(e);return y(i,"Hold")?i.op1.canonical.evaluate(e):i},evaluateAsync:async([t],{numericApproximation:e,signal:i,effects:n,_contextStack:r,_precisionWindow:o})=>{let s={numericApproximation:e,signal:i,_effects:n,_contextStack:r,_precisionWindow:o};if(y(t,"Hold"))return t.op1.canonical.evaluateAsync(s);let a=await t.canonical.evaluateAsync(s);return y(a,"Hold")?a.op1.canonical.evaluateAsync(s):a}},HorizontalSpacing:{description:"Horizontal spacing annotation.",signature:"(number) -> nothing",canonical:(t,{engine:e})=>t.length===2?t[0].canonical:e.Nothing},Annotated:{description:"Attach metadata or style annotations to an expression.",signature:"(expression, dictionary<any>) -> expression",examples:['Annotated(x^2, {"color" -> "blue"})'],type:([t],e)=>ye.forResult(t.type,e.engine._typeResolver),complexity:9e3,lazy:!0,canonical:(t,{engine:e})=>{if(t.length<2)return e._fn("Annotated",Ra(e,t.map(r=>r.canonical),2));let[i,n]=t;return i=i.canonical,n=n.canonical,!pv(n)||n.keys.length===0?i:e._fn("Annotated",[i,n])},evaluate:([t,e],i)=>t.evaluate(i),evaluateAsync:([t,e],i)=>t.evaluateAsync(Ag(i))},Typed:{description:"Ascribe a type to an expression. The type is asserted for the type system. At evaluation, a concrete value that does not conform to the type is an `incompatible-type` error; any other value is returned unchanged. Used to annotate `Function` literal parameters and return types.",complexity:9e3,lazy:!0,operands:t=>t.map((e,i)=>i===0?kT:Kp),invokes:!1,signature:"(any, string | symbol) -> unknown",examples:['Typed(2 + 3, "integer")'],type:([t,e],{engine:i})=>{if(!e)return ye.forResult(t?.type??"unknown",i._typeResolver);let n=tdr(e),r;try{r=Si(n,i._typeResolver)}catch{r=void 0}return ye.forResult(r??t?.type??"unknown",i._typeResolver)},canonical:([t,e],{engine:i})=>{if(e===void 0)return t?.canonical??i.Nothing;let n=Se(e),r=dt(e)?e:n!==void 0?i.string(n):e;if(dt(r)&&r.string.includes("=")&&!uCn(r)){let o;try{o=Si(r.string,i._typeResolver)}catch{o=void 0}if(o!==void 0&&DI(o))return i._fn("Typed",[t.canonical,i.error(YQ,r.string)])}return i._fn("Typed",[t.canonical,r])},evaluate:([t,e],i)=>{let n=t?.evaluate(i);if(n===void 0||e===void 0)return n;let r=W_t(i.engine,t,e);return r!==void 0?n.isValid?r:n:i.expression!==void 0&&N$e(i.expression)?n:M_t(i.engine,n,e)??n},evaluateAsync:async([t,e],i)=>{let n=await t?.evaluateAsync(Ag(i));if(n===void 0||e===void 0)return n;let r=W_t(i.engine,t,e);return r!==void 0?n.isValid?r:n:i.expression!==void 0&&N$e(i.expression)?n:M_t(i.engine,n,e)??n}},Object:{description:`Provenance head for the snapshot of a mutable object: \`["Object", <record>, "'TypeName'"]\`. The record holds the object's stored fields at the moment it was serialized; the second operand names the nominal type the object had. Not a constructor and not an ascription — it wraps data, it does not make an object.`,complexity:9e3,signature:"(any, string?) -> unknown",type:([t],e)=>ye.forResult(t?.type??"unknown",e.engine._typeResolver),evaluate:([t],e)=>t?.evaluate(e)},Text:{description:"A sequence of strings, annotated expressions and other Text expressions",signature:"(any*) -> string",examples:['Text("Total: ", 42)'],evaluate:(t,{engine:e})=>{if(t.length===0)return e.string("");let i=[];for(let n of t){let r=y(n,"Annotated")?n.op1:n;if(dt(r))i.push(r.string);else{let o=r;dt(o)?i.push(o.string):i.push(o.toString())}}return e.string(i.join(""))}}},{About:{description:"Return information about an expression as a dictionary: its kind (symbol, constant, function, number, string, expression), its static type and, when applicable, its name, value, signature, clause listing, attributes (the algebraic flags and `lazy`), description, examples, keywords, wikidata and url.",lazy:!0,signature:"(any) -> dictionary<any>",parameters:[{description:"The expression to describe; it is not evaluated, so a name describes its definition.",sample:"pi"}],examples:["About(Pi)"],evaluate:([t],{engine:e})=>{let i=[],n=(s,a)=>{i.push([s,typeof a=="string"?e.string(a):a])},r=(s,a)=>{a.length>0&&n(s,e.function("List",a.map(l=>e.string(l))))},o=s=>{let a=["commutative","associative","idempotent","involution"].filter(l=>s[l]===!0);s.lazy===!0&&a.push("lazy"),r("attributes",a)};if(dt(t))n("kind","string"),n("type","string"),n("value",t);else if(U(t)){n("name",t.symbol);let s=JEn(e,t.symbol);if(s!==void 0){let a=e.lookupDefinition(t.symbol);if(s.length===1&&a!==void 0&&Ti(a)&&a.operator.lazy===!0?n("kind","hold function (arguments are bound unevaluated)"):n("kind",`multi-clause function (${s.length} clauses)`),n("clauses",e.function("List",s.map(l=>e.string(l)))),a!==void 0&&Ti(a)){let l=a.operator;o(l);let g=l.description;typeof g=="string"&&!g.startsWith("Multi-clause function")&&!g.startsWith("Hold function")&&n("description",g)}}else{let a=e.lookupDefinition(t.symbol);if(a!==void 0&&oi(a)){let l=a.value;n("kind",l.isConstant?"constant":"symbol");let g=t.canonical;n("type",g.type.toString());let u=g.evaluate();(!U(u)||u.symbol!==t.symbol)&&n("value",u),typeof l.description=="string"?n("description",l.description):Array.isArray(l.description)&&n("description",l.description.join(`
`)),r("examples",l.examples??[]),r("keywords",l.keywords??[]),l.wikidata&&n("wikidata",l.wikidata),l.url&&n("url",l.url)}else if(a!==void 0&&Ti(a)){let l=a.operator;n("kind","function"),n("signature",l.signature.toString()),o(l),typeof l.description=="string"?n("description",l.description):Array.isArray(l.description)&&n("description",l.description.join(`
`)),r("examples",l.examples??[]),r("keywords",l.keywords??[]),l.wikidata&&n("wikidata",l.wikidata),l.url&&n("url",l.url)}else{n("kind","symbol");let l=t.canonical;n("type",l.type.toString());let g=l.evaluate();(!U(g)||g.symbol!==t.symbol)&&n("value",g)}}}else E(t)?(n("kind","number"),n("type",t.type.toString()),n("value",t)):y(t)?(n("kind","expression"),n("type",t.canonical.type.toString())):n("kind","unknown");return e.function("Dictionary",i.map(([s,a])=>e.function("KeyValuePair",[e.string(s),a]))).evaluate()}},Head:{description:"Return the head of an expression, the name of the operator",lazy:!0,signature:"(any) -> symbol",parameters:[{description:"The expression; a number gives its kind (`Integer`, `Real`, `Rational`, …), a symbol `Symbol`.",sample:"x^2"}],examples:["Head(x^2)"],canonical:(t,{engine:e})=>{if(t.length!==1)return null;let i=t[0];return U(i)?e._fn("Head",wZ(e,t)):e.expr(i.operator)},evaluate:([t],{engine:e})=>t===void 0?e.Missing:e.symbol(J_t(t).operator)},Tail:{description:"Return the tail of an expression, the operands of the expression",lazy:!0,signature:"(any) -> collection",parameters:[{description:"The expression whose operands are returned; an expression with no operands gives `Nothing`.",sample:"max(a, b, c)"}],examples:["[Tail(Max(a, b, c))]"],canonical:(t,{engine:e})=>{if(t.length!==1)return null;let i=t[0];return y(i)?e._fn("Sequence",i.ops):e._fn("Tail",wZ(e,t))},evaluate:([t],{engine:e})=>(t=J_t(t),y(t)?e._fn("Sequence",t.ops):e.Nothing)},Spread:{description:["Spread(t): splice the elements of the tuple `t` into the enclosing","argument list (Epsil surface syntax: `f(...t)`).","A literal tuple splices at canonicalization; a symbolic argument is","spliced by the enclosing call at evaluation (step 0 of the evaluate","path), which re-validates the resulting arity."],lazy:!0,signature:"(any) -> unknown",examples:["Max(...(4, 9, 2))"],canonical:(t,{engine:e})=>{if(t.length!==1)return null;let i=t[0].canonical;return y(i,"Tuple")?e._fn("Sequence",[...i.ops]):e._fn("Spread",[i])},evaluate:([t],{engine:e})=>{let i=t.canonical.evaluate();if(y(i,"Tuple"))return e._fn("Sequence",[...i.ops])}},NamedArgument:{description:["NamedArgument(name, value): one named argument of a call (Epsil","surface syntax: `f(rate: 0.05)`).","A parse-level carrier, like `Spread`, but one that never","survives: the enclosing call consumes it at canonicalization,","permuting the written arguments into the order its callee declares.","Reaching this definition therefore means the carrier was NOT","consumed — the callee supplied no parameter names to match — which","is the `argument-names-unavailable` error."],lazy:!0,signature:"(string, any) -> nothing",examples:["((x, y) => x - y)(y: 2, x: 10)"],canonical:(t,{engine:e})=>{let i=t[0],n=i!==void 0&&dt(i)?i.string??void 0:void 0;return e.error(["argument-names-unavailable",n??"","the callee has no declaration with parameter names to match; call it with positional arguments"])}},Optional:{description:["Optional(param, default): a parameter of a function literal with a","default value (Epsil surface syntax: `(x, k = 2) => x * k`).","A call that leaves out the argument of the parameter receives the","default. `param` is a symbol or `Typed(symbol, type)`; `default` is a","number, a string, `True`, `False`, a symbol, `[]` or `{}`.","A parse-level carrier, like `Spread`: only the parameter list of a","`Function` literal reads it. Anywhere else it is the","`unexpected-argument` error."],lazy:!0,signature:"(any, any) -> nothing",examples:["((x, k = 2) => x * k)(3)"],canonical:(t,{engine:e})=>e.error(["unexpected-argument","a default value is allowed only on a parameter of a function literal"],e._fn("Optional",[...t],{canonical:!1}).toString())},Identity:{description:"Return the argument unchanged",signature:"(T) -> T where T",parameters:[{description:"The value to return.",sample:"x + 1"}],examples:["Identity(x + 1)"],evaluate:([t])=>t},Composition:{description:"The composition of functions, applied right to left: `Composition(f, g, h)(x)` is `f(g(h(x)))`",examples:["Composition(Sin, Exp)(0)","Composition(f, g)(x)"],invokes:!1,signature:"(function*) -> function",parameters:[{description:"A step of the composition; the rightmost step is applied first, and no step gives the identity function.",sample:"sin"}],type:(t,{engine:e})=>{if(t.length===0)return;let i=t.map(u=>Rl(u.type)),n=i.reduce((u,c)=>(c??[]).reduce((d,I)=>tI(d,I.effects),u),void 0),r=n==="any"||n!==void 0&&n.length>0,o=r?ye.forResult({kind:"signature",variadicArg:{type:"any"},variadicMin:0,effects:n,result:"any"},e._typeResolver):void 0;if(i.some(u=>u===void 0||u.length!==1))return o;let s=i[0][0],a=i[t.length-1][0];if(s.typeParams?.length||a.typeParams?.length)return o;let l=u=>{let c=u.args?.length??0,d=u.optArgs?.length??0;if(u.variadicArg!==void 0){let I=u.variadicMin??0;return(I>0?c+d+I:c)<=1}return c<=1&&c+d>=1};if(i.slice(0,-1).some(u=>!l(u[0])))return o;for(let u=0;u<i.length-1;u++){let c=i[u][0],d=c.args?.[0]??c.optArgs?.[0]??c.variadicArg,I=i[u+1][0].result;if(d===void 0||!(ie(I,d.type)||ie(I,"number")&&Zm(I,d.type)))return o}let g={...a,result:s.result};return delete g.effects,r&&(g.effects=n),ye.forResult(g,e._typeResolver)},canonical:(t,{engine:e})=>{let i=t.flatMap(n=>{let r=n.canonical;return y(r,"Composition")?r.ops:[r]}).filter(n=>!U(n,"Identity"));if(i.length===0)return e.symbol("Identity");if(i.length===1){let[n]=i;return n.type.isUnknown||n.type.type==="any"?n:jp(e,n,"function")}return e._fn("Composition",i)}}},{Module:{description:"The definition of a name in the standard library, also where a local definition shadows the name",lazy:!0,signature:"(symbol) -> unknown",examples:["Module(Pi)","Apply(Module(Floor), 2.5)"],canonical:(t,{engine:e})=>{if(t.length!==1)return e._fn("Module",[...t.length===0?[e.error("missing")]:[t[0]],...t.slice(1).map(r=>e.error("unexpected-argument",r.toString()))]);let i=Se(t[0]);if(i===void 0)return e._fn("Module",[e.typeError("symbol",t[0].type,t[0])]);let n=e._librarySymbol(i);if(n===void 0)return e.function("Error",[e.string("not-a-library-name"),t[0]]);if(U(n)&&ko(e,i)){let r=e._bindingSymbol(i,e._evalContextStack[0].lexicalScope);if(r!==void 0)return Ufn(r),r}return n}},Apply:{description:"Apply a function to a list of arguments",inspectsErrors:!0,signature:"(name:any, arguments:any*) -> unknown",parameters:[{description:"The function: a name or a function literal; another expression is read as a function of its free variables.",sample:"sqrt"},{description:"An argument; a function literal maps over a list argument at a parameter declared broadcastable<T>.",sample:"16"}],examples:["Apply(Sqrt, 16)"],type:([t,...e],i)=>ye.forResult(PWe(t,e,i),i.engine._typeResolver),canonical:(t,{engine:e})=>{if(t.length===0)return e._fn("Apply",Ra(e,t,1));let i=Se(t[0]);if(i){let r=e._evalContextStack[0]?.lexicalScope.bindings.get(i),o=t[0];if(r!==void 0&&U(o)&&(o.operatorDefinition!==void 0?"operator"in r&&o.operatorDefinition===r.operator:"value"in r&&o.valueDefinition===r.value)&&k$e(e,i,r,e.context.lexicalScope)){if(!("operator"in r))return e._fn("Apply",t);let s=r.operator;if(s.scoped||s.bindingSites!==void 0||(s.operands!==void 0?!s.operands(t.slice(1)).every(l=>l.kind==="value"):s.lazy))return e.error(["qualified-call-arguments-canonical",i]);let a=e._libraryCall(i,t.slice(1));if(a!==void 0)return a}return e.function(i,t.slice(1))}let n=t.slice(1);return y(t[0],"Function")&&!n.some(r=>y(r,"Spread"))&&(n=J0i(t[0].ops.slice(1),n)),e._fn("Apply",[t[0],...Pur(e,t[0],n)??n])},evaluate:(t,{numericApproximation:e,engine:i,expression:n})=>{let r=f_t(i,n,t.slice(1));if(r!==void 0)return r.evaluate({numericApproximation:e});let o=zEt(n,t.slice(1));if(o!==void 0)return e?o.N():o;let s=C_t(i,t,e);if(m_t(s)){let g=[],u=d=>d.evaluate({numericApproximation:e}),c=e?u:Voe(t[0],u);for(let d=s.nextCall();d!==void 0;d=s.nextCall())g.push(c!==u&&d.isPure?c(d):u(d));return p_t(i,s,g,e)}if(s!==void 0)return s;let a=YI(t[0],t.slice(1),A_t(i,t,n,e)),l=KEt(n,t.slice(1),a);return l!==void 0?e?l.N():l:b_t(a,t,e)},evaluateAsync:async(t,e)=>{let{numericApproximation:i,engine:n,expression:r}=e,o=u=>n.withEvaluationContext(e,u),s=f_t(n,r,t.slice(1));if(s!==void 0)return s.evaluateAsync(Ag(e));let a=zEt(r,t.slice(1));if(a!==void 0)return i?a.N():a;let l=C_t(n,t,i);if(m_t(l)){let u=[];for(;;){let c=o(()=>l.nextCall());if(c===void 0)break;u.push(await o(()=>c.evaluateAsync(Ag(e))))}return o(()=>p_t(n,l,u,i))}if(l!==void 0)return l;let g=await YI(t[0],t.slice(1),{...Ag(e),...A_t(n,t,r,i),awaitStatements:!0});return o(()=>{let u=KEt(r,t.slice(1),g);return u!==void 0?i?u.N():u:b_t(g,t,i)})}},ApplyWhole:{description:"Apply a function to arguments, each bound whole (engine-internal).",inspectsErrors:!0,signature:"(name:any, arguments:any*) -> unknown",parameters:[{description:"The function: a name or a function literal.",sample:"x => (x, x)"},{description:"An argument, bound whole: a list argument is not mapped over.",sample:"[1, 2]"}],examples:["ApplyWhole(x => (x, x), [1, 2])"],type:([t],{engine:e})=>ye.forResult((t&&Er(t.type))??"unknown",e._typeResolver),evaluate:(t,e)=>{let{numericApproximation:i}=e,n=bDt(t[0],t.slice(1));if(n!==void 0)return n.evaluate(Ag(e));let r=YI(t[0],t.slice(1),{mapElement:!0});return i?r.N():r},evaluateAsync:async(t,e)=>{let i=bDt(t[0],t.slice(1));if(i!==void 0)return i.evaluateAsync(Ag(e));let n=await YI(t[0],t.slice(1),{...Ag(e),awaitStatements:!0,mapElement:!0});return e.engine.withEvaluationContext(e,()=>e.numericApproximation?n.N():n)}},Pipe:{description:"Apply a function to a value: `Pipe(x, f)` evaluates to `f(x)`.",lazy:!0,inspectsErrors:!0,signature:"(value, function) -> unknown",examples:["Pipe([3, 1, 2], Sort)","16 |> Sqrt"],type:([t,e],i)=>ye.forResult(e?Vcr(i,t,e)??Tcr(i,t,e)??Fcr(i,t,e)??Hcr(i,t,e)??Er(e.type)??"unknown":void 0,i.engine._typeResolver),canonical:(t,{engine:e})=>{if(t.length!==2)return e._fn("Pipe",Ra(e,t,2));if(e.strict&&hyt(t[1]))return e._fn("Pipe",[t[0],e.typeError("function",t[1].type,t[1].toString())]);let i=Ycr(t[1]);if(i!==void 0)return e._fn("Pipe",[t[0],i]);let n=wFi(e,t[1]),r=y(t[0],"Pipe")?t[0].canonical:t[0];if(n!==void 0)return e._fn("Pipe",[r,n]);let o=Xcr(e,t[1])??t[1];return r!==t[0]||o!==t[1]?e._fn("Pipe",[r,o]):e._fn("Pipe",t)},evaluate:(t,{engine:e,numericApproximation:i})=>{let n=t[0]?.canonical,r=t[1];if(n===void 0||r===void 0)return;y(n,"Pipe")&&(n=n.evaluate({numericApproximation:i}));let o=y_t(e,n,r,i);if(o.kind==="evaluateStage"&&(o=o.next(o.stage.evaluate())),o.kind==="value")return o.value;if(o.kind==="evaluate")return v_t(o,o.expr.evaluate({numericApproximation:i}));let s=YI(o.callee,o.args,o.options);return Z_t(s,i)},evaluateAsync:async(t,e)=>{let{engine:i,numericApproximation:n}=e,r=u=>i.withEvaluationContext(e,u),o=t[0]?.canonical,s=t[1];if(o===void 0||s===void 0)return;y(o,"Pipe")&&(o=await o.evaluateAsync(Ag(e)));let a=o,l=r(()=>y_t(i,a,s,n));if(l.kind==="evaluateStage"){let{stage:u,next:c}=l,d=await r(()=>u.evaluateAsync(Ag(e,{numericApproximation:!1})));l=r(()=>c(d))}if(l.kind==="value")return l.value;if(l.kind==="evaluate"){let u=await r(()=>l.expr.evaluateAsync(Ag(e)));return r(()=>v_t(l,u))}let g=await r(()=>YI(l.callee,l.args,{...Ag(e),...l.options,awaitStatements:!0}));return r(()=>Z_t(g,n))}},DefineFunction:{description:"Define one clause of a (possibly multi-clause) function: `DefineFunction(f, Function(body, params…))`. Unlike `Assign` — which replaces the binding wholesale — `DefineFunction` ACCUMULATES: a clause with the same parameter domain replaces the earlier clause in place, any other clause is appended, and calls dispatch to the most specific clause admitting the arguments.",lazy:!0,signature:"(symbol, function, dictionary<any>?) scope -> nothing",examples:[`fact(0) = 1
fact(n) = n * fact(n - 1)
fact(5)`],invokes:!1,canonical:(t,{engine:e})=>{if(t.length!==2&&t.length!==3)return null;let i=U(t[0])?t[0]:jp(e,t[0],"symbol"),n=t[2]!==void 0?[t[2].canonical]:[],r=E_t(t[2]),o=Se(i);if(o!==void 0&&(mFi.has(o)||o===pFi))return e._fn("DefineFunction",[i,t[1].canonical,...n]);if(!y(t[1],"Function"))return e._fn("DefineFunction",[i,t[1].canonical,...n]);let s=Se(i),a=e.context.lexicalScope,l=s!==void 0?e._typeRegistry[s]:void 0,g=l?.def!==void 0&&l.alias!==!0,u=l?.def!==void 0&&l.alias===!0;if(F_t(e,s)!==void 0)return e._fn("DefineFunction",[i,t[1].canonical,...n]);let c=s!==void 0&&!e.context.lexicalScope.bindings.has(s)&&j1i(s,e.context.lexicalScope),d=s!==void 0&&!g&&udr(e,s),I=s===void 0||c||d?void 0:_9e(e.lookupDefinition(s));if(s!==void 0&&!g){let A=e.lookupDefinition(s),b=e.contextStack[0]?.lexicalScope,v=A!==void 0&&b!==void 0&&b.bindings.get(s)===A&&e.context.lexicalScope!==b,G=Mw(A)&&e.context.lexicalScope.bindings.get(s)!==A;A===void 0?e.symbol(s):c||d||v&&Ti(A)&&ufi()?e._declareSymbolValue(s,{type:"unknown",inferred:!0}):(v||G)&&e.declare(s,"function");let w=e.lookupDefinition(s);if(w&&oi(w)&&w.value.inferredType){let x=jI(w.value.type.type);w.value._setType(()=>e.type("function")),e._noteStateEvent({kind:"type-write",callableBefore:x,callableAfter:!0})}}let h;if(s!==void 0){let A=a.bindings.get(s),b=A!==void 0&&px(A);h=g||u&&b?Nqe(e,a,s):TEn(e,s)}let m,p=s!==void 0&&I===void 0?s:void 0;if(p!==void 0){let A=e._recursionKnots.get(p);if(A!==void 0)A.depth+=1,A.signature=void 0;else{let b=e.lookupDefinition(p),v=aVi(e,t[1]);b!==void 0?e._recursionKnots.set(p,{depth:1,binding:b,signature:v}):e._recursionKnots.set(p,{depth:1,binding:e.context.lexicalScope,signature:v})}}let f=()=>{if(p!==void 0){let A=e._recursionKnots.get(p);A!==void 0&&A.depth>1?A.depth-=1:e._recursionKnots.delete(p)}},C=!1;try{let A=I===void 0?t[1]:G8(e,t[1],I,{includeScalar:!0});m=A===t[1]?t[1].canonical:A,C=!0}finally{h?.(),C||f()}try{if(g&&s!==void 0&&y(m,"Function"))try{JBe(a,s,"constructor-function"),Bqe(e,a,s,l,m)}catch{}if(u&&s!==void 0&&y(m,"Function")){let v=a.bindings.get(s);if(v!==void 0&&px(v)){let G=w8(e,m);G!==void 0&&(Cm(e,s,v,G),e._noteStateEvent({kind:"redefine",callableBefore:!0,callableAfter:!0}))}}let A=!1;if(!g&&!u&&s!==void 0&&y(m,"Function")){let v=e.lookupDefinition(s),G=v===void 0?e.context.lexicalScope:void 0;if(bne(m)||MEn(v)||UDn(v)||G!==void 0&&$Dn(G,s))iXt(v),G!==void 0&&QDn(G,s);else try{let w;EG(e,N=>{w=Yce(e,t[0],N),Ott(e,s,m,w,r)});let x=e.lookupDefinition(s);x!==void 0&&ddr(e,x,{anchor:t[0],literal:m,origin:w,attributes:r}),A=!0}catch(w){w instanceof LF||iXt(v)}}let b=e._fn("DefineFunction",[i,m,...n]);if(A){let v=t[1];eXn(b,I===void 0?{selfCallUntyped:!0}:{selfCallUntyped:!1,readAgain:()=>{let G=G8(e,v,I,{includeScalar:!0});return G===v?void 0:G}})}return b}finally{f()}},evaluate:([t,e,i],{engine:n})=>{let r=Se(t),o=dyt(n,r)??Iyt(n,r);if(o!==void 0)return o;let s=E_t(i);if(r===void 0)return n._fn("Error",[n.string("invalid-clause-definition"),t??n.Nothing]);let a=F_t(n,r);if(a!==void 0)return a.value=e.evaluate(),n.Nothing;try{XEn(n,r),EG(n,g=>Ott(n,r,e,Yce(n,t,g),s));let l=n.lookupDefinition(r);l!==void 0&&TFi(n,l,void 0)}catch(l){if(l instanceof LF)return n._fn("Error",[n.string(l.code),n.string(l.message)]);if(l instanceof mc)return n._fn("Error",[n.string(l.code),n.string(l.message)]);if(Ev(l))return EV(n,l);if(_5(l))return l.bodyError??j5(n,l);if(S3e(l))return l.errorValue;throw l}return n.Nothing}},Assign:{description:"Assign a value to a symbol or define a sequence. The RHS is evaluated immediately and `ce.assign(name, val)` mutates the binding in the current scope chain. When used inside a `Block`, the assignment is visible to subsequent statements in the block (sequential semantics).",lazy:!0,signature:"(symbol | expression, any) scope -> any",examples:[`let x = 3
x = x + 1
x`],invokes:!1,type:([t,e],i)=>ye.forResult(e.type,i.engine._typeResolver),canonical:(t,{engine:e})=>{if(t.length!==2)return null;let i=t[0];if(y(i,"Subscript"))return e._fn("Assign",[i,t[1]]);if(y(i,"ProtocolProperty"))return e._fn("Assign",t);if(y(i,"At")&&i.nops>=2)return P_t(e,i.ops[0],i.ops.slice(1),t[1]);let n=e$n(e,i),r=n?"defer":t$n(e,i);if(r!==void 0&&r!=="defer")return r;let o=n||r==="defer",s=i;!o&&!U(s)&&!y(s,"Tuple")&&(s=jp(e,i,"symbol"));let a=Se(s),l=y(s,"Tuple")?_g(s):a!==void 0?[a]:[];if(Y3e()){let d=l.find(I=>I!=="Nothing"&&!FFe(e,I)&&!e._isShadowedParameter(I));if(d!==void 0)return e.error(["assignment-to-undeclared-variable",d])}for(let d of l){let I=e._isFunctionLiteralParameter(d)?e.symbol(d).valueDefinition:void 0,h=e.lookupDefinition(d),m=I??(h!==void 0&&oi(h)?h.value:void 0);m!==void 0&&nbn(m)}if(a!==void 0&&y(t[1],"ReplaceAt")&&t[1].nops>=3&&Se(t[1].op1)===a&&iDi(e,a,t[1].nops-2))return P_t(e,s,t[1].ops.slice(1,-1),t[1].ops[t[1].nops-1]);if(a&&y(t[1],"Function")){let d=kce(e,a,e.type("function"));if(d!==void 0)return d}a&&y(t[1],"Function")&&V_t(e,a);let g;if(a!==void 0&&y(t[1],"Function")){let d=e.context.lexicalScope;e._typeRegistry[a]?.def!==void 0&&(g=Nqe(e,d,a))}let u=a!==void 0&&y(t[1],"Function")?fcr(e,a,t[1]):void 0,c;try{c=u!==void 0&&!t[1].isCanonical?qI(t[1],{inferredParamTypes:u,declaredParamTypes:u})??t[1].canonical:t[1].canonical}finally{g?.()}if(a!==void 0&&y(c,"Function")){let d=e.context.lexicalScope,I=e._typeRegistry[a];if(I?.def!==void 0)try{if(I.alias!==!0)JBe(d,a,"constructor-function"),Bqe(e,d,a,I,c);else{let h=d.bindings.get(a);if(h!==void 0&&px(h)){let m=w8(e,c);m!==void 0&&(Cm(e,a,h,m),e._noteStateEvent({kind:"redefine",callableBefore:!0,callableAfter:!0}))}}}catch{}}if(a!==void 0&&c.isValid){let d=kce(e,a,c.type,c);if(d!==void 0)return d}if(y(s,"Tuple")&&c.isValid){let d=XFi(e,s,c);if(d!==void 0)return d}return e._fn("Assign",[s,c])},evaluate:([t,e],{engine:i,numericApproximation:n})=>hot(gst(i,t,e,n)),evaluateAsync:([t,e],i)=>mot(gst(i.engine,t,e,i.numericApproximation),i)},Assume:{description:'Record an assumption about a symbol. Evaluates to the outcome as a string: "ok", "tautology", "contradiction", "not-a-predicate" or "internal-error".',lazy:!0,signature:"(any) scope -> string",parameters:[{description:'The predicate to assume, such as an inequality or a membership; another expression gives "not-a-predicate".',sample:"x > 0"}],examples:["Assume(x > 0)"],evaluate:(t,{engine:e})=>e.string(e.assume(t[0]))},Declare:{description:"Declare a symbol in the current scope, optionally assigning a type and an initial value. An optional trailing attributes dictionary (with keys `type`, `value`, `constant` and `holdUntil`) can further describe the definition, e.g. to declare a constant. Another key in that dictionary is the error `invalid-declaration-attribute`: a dictionary given as the initial value is the `value` attribute, or is followed by an attributes dictionary. With a value, evaluates to that value; otherwise evaluates to `Nothing`.",lazy:!0,inspectsErrors:!0,signature:"(symbol, type: (string | symbol)?, value: any?, attributes: dictionary<any>?) scope -> any",examples:[`let x: integer = 5
x + 1`],invokes:!1,type:(t,e)=>ye.forResult(t[2]&&!ndr(t[2])?t[2].type:"nothing",e.engine._typeResolver),canonical:(t,{engine:e})=>{let i=t[0];if(!U(i)&&!y(i,"Tuple")&&(i=jp(e,t[0],"symbol")),vyn())return e.error(["declaration-below-statement",(y(i,"Tuple")?_g(i)[0]:Se(i))??"Nothing"]);let n=cdr(t);if(n!==void 0)return e.error(["invalid-declaration-attribute",n]);let r=Gyn(),o=U(i)?e.context.lexicalScope.bindings.get(i.symbol):void 0;if(!aT(t)&&!(o&&oi(o)&&o.value._blockLocal)&&(!(U(i)&&ycr(e,t[1]))||!r?.has(Se(i)??"")))return e.error(["declaration-without-value",Se(i)??"Nothing"]);U(i)&&y(X_t(t),"Function")&&V_t(e,i.symbol);let s=(u,c,d=!1)=>{if(u!==void 0&&!(dt(u)&&u.string==="unknown")&&!U(u,"unknown")||c===void 0)return;let I=c.isValid?d2i(c)??"unknown":"unknown";if(U(i)){voe(e,i.symbol,I,d);let h=e.context.lexicalScope.bindings.get(i.symbol);h&&oi(h)&&h.value._blockLocal&&(h.value._mappedNumberInitializer=c.isValid&&YVe(c)?c:void 0)}else if(y(i,"Tuple")){let h=OWe(i,I);for(let m of _g(i))voe(e,m,h?.get(m)??"unknown",d)}},a=u=>{U(u)?bRt(e,u.symbol,void 0):y(u,"Tuple")&&u.ops.forEach(a)},l=(u,c)=>{U(i)?bRt(e,i.symbol,u,c):a(i)},g=u=>y(t.length>=3?t[2]:void 0,"Function")||y(X_t(t),"Function")?u.canonical:bcr(e,i,()=>u.canonical);if(t.length===2){let u=t[1].operator==="Dictionary"?g(t[1]):t[1];return pv(u)&&u.get("type")===void 0&&s(void 0,u.get("value"),ost(u)),pv(u)&&pGe(e,i,u),l(pv(u)?u:void 0),e._fn("Declare",[i,u])}if(t.length===3){let u=g(t[2]);return s(t[1],u),pv(u)&&pGe(e,i,u),l(pv(u)?u:void 0),e._fn("Declare",[i,t[1],u])}if(t.length===4){let u=g(t[3]),c=g(t[2]);return s(t[1],c,ost(u)),pGe(e,i,u),l(pv(u)?u:void 0,c),e._fn("Declare",[i,t[1],c,u])}return null},evaluate:(t,{engine:e})=>hot(Q_t(e,t)),evaluateAsync:(t,e)=>mot(Q_t(e.engine,t),e)},DeclareType:{description:'Declare a type. Types are engine-global (not lexically scoped), so this is only valid at the top level of a program — inside a block or function body it is an error. The name is a symbol (or a string) and the type a string holding a type expression, e.g. `"tuple<x: integer, y: integer>"`. The type is nominal by default; an optional trailing attributes dictionary with `alias -> True` makes it a structural alias instead, and an additional `typeParams -> "T, U: number"` entry makes it a GENERIC alias whose uses must be applied (`Pair<integer>`). The declaration also mints a value constructor of the same name — `["point", 1, 2]`, an inert tagged value for a nominal type, a checked identity for an alias — except for a `record` body, which mints none. Evaluates to `Nothing`.',lazy:!0,signature:"(symbol|string, type: string|symbol|type, attributes: dictionary<any>?) scope -> nothing",examples:[`type point = tuple<x: number, y: number>
point(1, 2)`],invokes:!1,canonical:(t,{engine:e})=>{let i=t[2]?.canonical,n={},r=EG(e,a=>T_t(e,t[0],t[1],i,a,n));if(r)return r;let o=n.typeText!==void 0?e._fn("TypeFrom",[e.string(n.typeText)]):t[1],s=[t[0],o];return i&&s.push(i),e._fn("DeclareType",s)},evaluate:(t,{engine:e})=>EG(e,i=>T_t(e,t[0],t[1],t[2],i))??e.Nothing},DeclareSumType:{description:'Declare a SUM TYPE: N nominal variants plus the transparent union that names them, in one statement — the lowering of the Epsil sugar `type node = lit(num: number) | plus(op1: node, op2: node)`. The name is a symbol (or a string); each variant is a `["Tuple", name, payload]` pair whose payload is a type string (`"nothing"` for a nullary variant). An optional attributes dictionary at operand 1 — ahead of the variants — carries `typeParams -> "T"` for a generic sum, whose parameters are distributed to each variant by usage. The sum name is forward-registered before the variants are declared, so a payload may name it bare. A variant name that already names a type, is reserved, or is a builtin is rejected and NOTHING is declared. Types are engine-global, so this is only valid at the top level of a program. Evaluates to `Nothing`.',lazy:!0,signature:"(symbol|string, any*) scope -> nothing",examples:[`type shape = circle(r: number) | square(s: number)
match square(3) {
  circle(r) => pi * r^2
  square(s) => s^2
}`],invokes:!1,canonical:(t,{engine:e})=>{let i=[...t];return i.length>1&&!y(i[1],"Tuple")&&(i[1]=i[1].canonical),EG(e,r=>z_t(e,i,r))||e._fn("DeclareSumType",i)},evaluate:(t,{engine:e})=>EG(e,i=>z_t(e,t,i))??e.Nothing},DeclareProtocol:{description:'Declare a PROTOCOL: a set of function and property requirements a type may declare itself to satisfy. Protocols are engine-global (not lexically scoped) and are NOT types, so this is only valid at the top level of a program. The name is a symbol (or a string); the optional members ride as a dictionary of `member -> ["Pair", "function"|"readonly"|"readwrite", signature]`, with the signature as a type-expression string. A `function` member\'s first parameter must be typed `Self`, the substitution token standing for the conforming type. A protocol with no members is a SEMANTIC protocol (a marker). An optional third operand `["List", parent, …]` names the protocols this one EXTENDS: a type that conforms to it conforms to each of them, and its implementation block may implement their members. The members operand is then required (`["Dictionary"]` when there are none). An optional fourth operand documents the protocol: `["Dictionary", description: string, members: ["Dictionary", member: string]]` (the `///` comments of an Epsil `protocol` statement); the two operands before it are then required. Evaluates to `Nothing`.',lazy:!0,signature:"(symbol|string, members: dictionary<any>?, parents: any?, attributes: dictionary<any>?) scope -> nothing",examples:[`protocol Area { function area(self: Self) -> number }
type square = tuple<side: number> is Area {
  function area(self: square) -> number { self.side^2 }
}
area(square(3))`],invokes:!1,canonical:(t,{engine:e})=>EG(e,n=>K_t(e,t[0],t[1],t[2],t[3],n))||e._fn("DeclareProtocol",t),evaluate:(t,{engine:e})=>EG(e,i=>K_t(e,t[0],t[1],t[2],t[3],i))??e.Nothing},DeclareConformance:{description:'Declare that a type CONFORMS to one or more protocols — the lowering of the Epsil `type string is Hashable & Comparable` statement. The target rides as a type-expression string and must be named and ground (not a union, an anonymous structural type or a `type alias` name); the protocols ride as a `List` of names. An optional trailing dictionary carries the implementation block, member name -> function literal (property handlers under the mangled keys `__get__x` / `__set__x`); it may only accompany a SINGLE protocol. A CONDITIONAL conformance carries, ahead of that block, the source text of its trailing `where` clause as a string: the target is then a head pattern naming the variables the clause binds (`list<T>` with `"where T is Comparable"`). Conformance is monotone — it can be added but never removed — and a re-declaration is a no-op. Evaluates to `Nothing`.',lazy:!0,signature:"(target: string|symbol, protocols: any, whereClauseOrImplementation: any?, implementation: dictionary<any>?) scope -> nothing",examples:[`protocol Copyable {}
type string is Copyable
"abc" is Copyable`],invokes:!1,canonical:(t,{engine:e})=>EG(e,n=>L_t(e,t[0],t[1],t[2],t[3],n))||e._fn("DeclareConformance",t),evaluate:(t,{engine:e})=>EG(e,i=>L_t(e,t[0],t[1],t[2],t[3],i))??e.Nothing},ProtocolMember:{description:'Invoke a protocol member on a value — the lowering of a QUALIFIED protocol call (`Comparable.compare(x, y)` in Epsil, whose parse, a `MemberCall` on the protocol name, canonicalizes to `Apply(Field(Comparable, "compare"), x, y)`). The first two operands name the protocol and the member; the rest are the call arguments. Dispatch is dynamic and restricted to the named protocol: the most specific conformance implementation for the runtime type of the first argument is invoked. Several equally specific implementations are `protocol-call-ambiguous`; none is `protocol-implementation-missing`; an argument whose type cannot decide the question leaves the call symbolic.',signature:"(protocol: string, member: string, arguments: any*) -> unknown",examples:[`protocol Negatable { function negated(self: Self) -> Self }
type number is Negatable { function negated(self) -> number { -self } }
Negatable.negated(5)`],canonical:(t,{engine:e})=>NDn(e,t),type:(t,{engine:e})=>ye.forResult(XDn(e,t),e._typeResolver),evaluate:(t,e)=>FDn(e.engine,t,e)},ProtocolDefault:{description:"Stands for the default value of a parameter in a call of a protocol member: the call receives the default that the selected requirement declares for that parameter.",examples:[`protocol Scaled { function scale(self: Self, by: real = 2, shift: real = 0) -> real }
type number is Scaled { function scale(self, by, shift) -> real { self * by + shift } }
scale(5, shift: 1)`],type:"unknown",isConstant:!0},ProtocolProperty:{invokes:!1,description:"Read (or write) a protocol PROPERTY through a NAMED protocol — the lowering of the qualified field form `person.(Nameable.name)` (protocols design P6, amending the D16 field grammar). The first two operands name the protocol and the property; the third is the receiver. A fourth operand makes it a property STORE — the qualified write `person.(Nameable.name) = v` — which invokes the `set` accessor against the receiver, discards what it returns, and evaluates to the value assigned; a receiver that is not an object is `immutable-value-assignment`. Dispatch is dynamic and restricted to the named protocol: the most specific conformance implementation for the runtime type of the receiver is invoked.",signature:"(protocol: string, property: string, receiver: any, value: any?) -> unknown",examples:[`protocol Signed { readonly sign: string }
type number is Signed {
  get sign(self) -> string { if (self < 0) { "-" } else { "+" } }
}
let x = -12
x.(Signed.sign)`],type:(t,{engine:e})=>ye.forResult(KDn(e,t),e._typeResolver),evaluate:(t,e)=>LDn(e.engine,t,e)},Type:{description:'The STATIC type of an expression, as a type value: `Type("hi")` is `TypeFrom("string")`. The observer does not evaluate its operand, except a name with no declared type, which gives the widened type of the value it holds. Recover the text with `StringFrom(Type(x))`; in a string interpolation a type value renders as its text directly. BREAKING (2026-08-19, ruling R3 of `docs/TYPE-SYSTEM.md`): the result used to be a STRING, and `Type(x) == "some text"` is now always `False` — use `x is T`, `Subtype(Type(x), u)`, or compare `StringFrom` text.',lazy:!0,inspectsErrors:!0,signature:"(any) -> type",parameters:[{description:"The expression whose static type is returned; it is not evaluated.",sample:"[1, 2, 3]"}],examples:['Type("hi")',"Type([1, 2, 3])"],canonical:(t,{engine:e})=>{let i=wP(t);if(i.length===1)return e._fn("Type",i);let n=Ra(e,i,1);return n.slice(Math.min(1,i.length)).find(r=>y(r,"Error"))??e._fn("Type",n)},evaluate:([t],{engine:e})=>{let i=t.canonical,n=i.type;if(U(i)&&ou(i)){let s=i.evaluate();U(s,i.symbol)||(n=L$e(e,s))}let r=n.toString()??"unknown",o=yB(e,r);return"error"in o?e.error(["invalid-value",o.error],t.toString()):e._fn("TypeFrom",[e.string(o.canonicalText)])}},TypeFrom:{description:'A type expression as a first-class value, constructed from its text: `TypeFrom("list<integer>")`. The value SETTLES at construction — the text is parsed, reduced, and stored back as its canonical form — so two values built from equivalent spellings (`"integer|real"`, `"real|integer"`) are the same value. `==` between two type values is mutual subtyping (it also equates an alias with its body); `==` between a type value and anything else, a string included, is `False`. Construction never touches the type registry: a forward reference (`type X`) or an unknown name is an error, not a registration.',signature:"(text: string) -> type",parameters:{text:{description:"The text of the type; an unknown type name is an error.",sample:'"list<integer>"'}},examples:['TypeFrom("integer | real") == TypeFrom("real")'],invokes:!1,canonical:(t,{engine:e})=>{let i=Ra(e,t,1),n=i.find(o=>y(o,"Error"));if(n!==void 0)return n;let[r]=i;if(r!==void 0&&dt(r)){let o=yB(e,r.string);return"error"in o?e.error(["invalid-value",o.error],r.toString()):e._fn("TypeFrom",[e.string(o.canonicalText)])}return e._fn("TypeFrom",i)},evaluate:([t],{engine:e})=>{if(t===void 0||!dt(t))return;let i=yB(e,t.string);return"error"in i?e.error(["invalid-value",i.error],t.toString()):e._fn("TypeFrom",[e.string(i.canonicalText)])},eq:(t,e)=>{let i=t1(t);if(i===void 0)return;let n=t1(e);if(n===void 0)return e.type.couldMatch("type")?void 0:!1;let r=t.engine;return r.type(i).matches(r.type(n))&&r.type(n).matches(r.type(i))}},Subtype:{description:'True iff the FIRST operand is a subtype of the second — `Subtype("integer", "number")` is `True`, `Subtype("number", "integer")` is `False`. This is the same compatibility relation annotations and signatures use. Operands are type values or type text; a quantified (`where`) type is not comparable and errors.',signature:"(subtype: string|type, supertype: string|type) -> boolean",examples:['Subtype("integer", "number")'],canonical:(t,{engine:e})=>{let i=Ra(e,t,2).map(r=>{if(!dt(r))return r;let o=yB(e,r.string);return"error"in o?e.error(["invalid-value",o.error],r.toString()):e._fn("TypeFrom",[e.string(o.canonicalText)])}),n=i.find(r=>y(r,"Error"));return n!==void 0?n:e._fn("Subtype",i)},evaluate:([t,e],{engine:i})=>{let n=[];for(let s of[t,e]){let a=t1(s)??(dt(s)?s.string:null);if(a===null)return;let l=yB(i,a);if("error"in l)return i.error(["invalid-value",l.error],s.toString());n.push(l.type)}let[r,o]=n;return aO(r)||aO(o)?i.error(["polytype-comparison-unsupported",'a quantified ("where") type cannot be compared with Subtype'],(aO(r)?t:e).toString()):i.type(r).matches(i.type(o))?i.True:i.False}},MatchesType:{description:'True iff the first operand, EVALUATED, is a value of the given type — the engine form of the Epsil `x is T` test and of `match` type patterns, which both lower here. The subject is never unwrapped: a type VALUE is a value like any other, so `MatchesType(TypeFrom("integer"), "number")` is `False` while `MatchesType(TypeFrom("integer"), "type")` is `True`; the type-to-type question is `Subtype`. A settled subject is decided both ways; a valueless or unresolved subject answers from its static type when that decides it, and stays symbolic otherwise.',lazy:!0,inspectsErrors:!0,signature:"(subject: any, type: string|type) -> boolean",examples:['MatchesType([1, 2], "list<integer>")'],canonical:(t,{engine:e})=>{let i=Ra(e,t,2),n=i.find(o=>y(o,"Error"));if(n!==void 0&&i.length!==2)return n;let r=i[1];if(r!==void 0&&dt(r)){let o=yB(e,r.string);return"error"in o?e.error(["invalid-value",o.error],r.toString()):e._fn("MatchesType",[i[0],e._fn("TypeFrom",[e.string(o.canonicalText)])])}return e._fn("MatchesType",i)},evaluate:([t,e],{engine:i})=>{if(t===void 0||e===void 0)return;let n=e.canonical.evaluate();if(y(n,"Error"))return n;let r=t1(n)??(dt(n)?n.string:void 0);if(r===void 0)return;let o=yB(i,r);if("error"in o)return i.error(["invalid-value",o.error],n.toString());if(aO(o.type))return i.error(["polytype-comparison-unsupported",'a quantified ("where") type cannot be the target of a type test'],n.toString());let s=t.canonical.evaluate(),a=a5n(i,s,o.type);if(a!==void 0)return a?i.True:i.False}},Conforms:{description:"True iff the subject conforms to EVERY named protocol. A `type` VALUE subject asks whether that type conforms (the branch is unambiguous because the `type` primitive itself declares no conformances); any other subject is evaluated once and its precise type is asked. This is the lowering of the Epsil `x is Hashable & Comparable` test. A valueless or unresolved subject stays symbolic; an unknown protocol name is an error; an Error-valued subject answers `False` (the `error` type declares no conformances). Conformance is monotone but late-bound: the answer reflects the registry at the moment of evaluation.",lazy:!0,inspectsErrors:!0,signature:"(subject: any, protocols: string+) -> boolean",parameters:[{description:"The value whose type is tested, or a type value to test that type.",sample:'"abc"'},{description:"The name of a protocol; an unknown name is an error.",sample:'"Copyable"'}],examples:[`protocol Copyable {}
type string is Copyable
Conforms("abc", "Copyable")`],canonical:(t,{engine:e})=>{if(t.length<2){let i=Ra(e,t,2);return i.find(n=>y(n,"Error"))??e._fn("Conforms",i)}return e._fn("Conforms",t)},evaluate:(t,{engine:e})=>{let[i,...n]=t;if(i===void 0||n.length===0)return;let r=[];for(let g of n){let u=g.canonical.evaluate();if(y(u,"Error"))return u;if(!dt(u))return;if(e._protocolRegistry[u.string]===void 0)return e.error(["unknown-protocol",`there is no protocol named "${u.string}"`],g.toString());r.push(u.string)}let o=e._typeResolver.conformsTo;if(o===void 0)return;let s=i.canonical.evaluate(),a=t1(s),l;if(a!==void 0){let g=yB(e,a);if("error"in g)return e.error(["invalid-value",g.error],s.toString());if(l=g.type,aO(l))return e.error(["polytype-comparison-unsupported",'a quantified ("where") type cannot be tested for conformance'],s.toString())}else if(qBe(e,s))l=s.type.type;else return;for(let g of r)if(!o(l,g))return e.False;return e.True}},IsError:{description:'True if the expression is an `Error` value, or a frozen expression embedding one (`"a" + 1`). False otherwise. Total.',lazy:!0,inspectsErrors:!0,signature:"(any) -> boolean",parameters:[{description:"The expression to test; it is held, so an error in it is inspected, not propagated.",sample:'ln("a")'}],examples:['IsError(Ln("a"))',"IsError(1 + 1)"],canonical:(t,{engine:e})=>{if(t.length!==1){let i=Ra(e,t,1);return i.find(n=>y(n,"Error"))??e._fn("IsError",i)}return e._fn("IsError",t)},evaluate:([t],{engine:e})=>t!==void 0&&Qs(t.canonical.evaluate())!==void 0?e.True:e.False,evaluateAsync:async([t],e)=>{let i=t===void 0?void 0:await t.canonical.evaluateAsync(Ag(e,{numericApproximation:!1}));return i!==void 0&&Qs(i)!==void 0?e.engine.True:e.engine.False}},Evaluate:{description:"Evaluate an expression.",lazy:!0,signature:"(any) -> unknown",parameters:[{description:"The expression to evaluate.",sample:"x + x"}],examples:["Evaluate(x + x)"],type:([t],e)=>ye.forResult(t.type,e.engine._typeResolver),canonical:(t,{engine:e})=>{let i=Ra(e,t,1);if(i.length===1){let n=i[0].operator;if(n==="Evaluate"||n==="N")return i[0]}return e._fn("Evaluate",i)},evaluate:([t],e)=>t.evaluate(e),evaluateAsync:([t],{numericApproximation:e,signal:i,effects:n,_contextStack:r,_precisionWindow:o})=>t.evaluateAsync({numericApproximation:e,signal:i,_effects:n,_contextStack:r,_precisionWindow:o})},EvaluateAt:{description:"Evaluate a function at one point or between two bounds.",lazy:!0,signature:"(f: function, lower: expression, upper: expression?) -> unknown",parameters:{f:{description:"The function, or an expression of its free variables.",sample:"x => x^2"},lower:{description:"The lower bound; without `upper`, the point at which `f` is evaluated.",sample:"1"},upper:{description:"The upper bound: the result is `f(upper) - f(lower)`.",sample:"3"}},examples:["EvaluateAt(x => x^2, 1, 3)"],type:([t],e)=>ye.forResult(Er(t.type)??"number",e.engine._typeResolver),canonical:(t,{engine:e})=>{if(t.length===0)return null;let i=qI(t[0]);if(!i)return null;let n=t.slice(1).map(s=>s.canonical),r=n.length===1?n[0]:void 0;if(r!==void 0&&Ccr(t[0],i,r))return e._fn("EvaluateAt",[t[0].canonical,r]);let o=g_t(e,t[0],n.length,y(r,"Tuple")?r.nops:1,i);return o?e._fn("EvaluateAt",[o,...n]):null},evaluate:(t,e)=>{let[i,n,r]=t,o=e.engine;if(i===void 0||n===void 0||t.length>3)return;let s,a=i;if(r===void 0&&!U(i)&&!y(i,"Function")){let S=qI(i);y(S,"Function")&&(s=n.evaluate(),a=g_t(o,i,1,y(s,"Tuple")?s.nops:1,S)??S)}let l=U(a)?a.canonical:a,g=mcr(l),u=U(l)&&l.operatorDefinition?.lazy===!0,c=S=>l_t(g,S),d=y(l,"Function")?pcr(l):g!==void 0&&g.max===0,I=S=>u?S:S.evaluate(),h=S=>u||!e.numericApproximation?S:mP(o,S,e),m=y(l,"Function")?l:U(l)?l.operatorDefinition?._lambdaLiteral:void 0,p=new Set(y(m,"Function")?m.ops.slice(1).flatMap(S=>oc(S)):[]),f=y(m,"Function")?m.ops[0]:void 0,C=S=>{if(d)return h(YI(l,[]));if(!c(S.length))return;let M=YI(l,S);if(!M)return;if(u)return M;let R=f!==void 0?ZAe([f]):[],Y=ZAe(S).filter(k=>!R.some(X=>X.isSame(k)));if(!QJe(M,Y)&&!(f!==void 0&&$ot(f,p)&&$ot(M,p,Y)))return h(M)},A=r===void 0?s??I(n):void 0;if(A!==void 0&&g!==void 0&&(y(l,"Function")?g.slots>1:g.min>1)&&y(A,"Tuple")&&l_t(g,A.nops))return C(A.ops)??o._fn("EvaluateAt",[...t]);if(r!==void 0&&l.has("Integrate"))return o._fn("EvaluateAt",[...t]);if(r!==void 0&&d){let S=YI(l,[]),M=YI(l,[]);return o.function("Subtract",[M,S]).evaluate(e)}if(r!==void 0&&!c(1))return o._fn("EvaluateAt",[...t]);if(r===void 0)return C([A])??o._fn("EvaluateAt",[...t]);let b=I(n),v=YI(l,[b]),G=I(r),w=YI(l,[G]),x=f!==void 0?ZAe([f]):[],N=ZAe([b,G]).filter(S=>!x.some(M=>M.isSame(S)));return v&&w&&!QJe(v,N)&&!QJe(w,N)?o.function("Subtract",[w,v]).evaluate(e):o._fn("EvaluateAt",[...t])}},BuiltinFunction:{description:"Return a built-in function symbol by name.",complexity:9876,lazy:!0,signature:"(symbol | string) -> symbol",examples:['BuiltinFunction("Sqrt")(16)'],canonical:([t],{engine:e})=>e.symbol(Se(t)??(dt(t)?t.string:void 0)??"Missing")},Function:{description:["Function(body, param1, param2, …): a function literal.","A parameter is a symbol, `Typed(symbol, type)`, a rest parameter","`Spread(symbol)` (last), a destructuring pattern `Tuple(…)`, or a","parameter with a default value `Optional(param, default)`, where","`param` is a symbol or `Typed(symbol, type)` and `default` is a","number, a string, `True`, `False`, a symbol, `List()` or","`Dictionary()`. The parameters with a default come after the","required ones. A call that supplies the required parameters is a","full call: each parameter it leaves out receives its default."],complexity:9876,lazy:!0,signature:"(expression, (symbol | function)*) -> function",examples:["(x => x^2 + 1)(3)","((x, k = 2) => x * k)(3)"],canonical:(t,{engine:e})=>Omt(e,t)??null,evaluate:(t,{engine:e,expression:i})=>yGn(e,i)??i},Rule:{description:["Rule(match, replace, predicate): a pattern replacement rule.","With a predicate, `ReplaceAll` replaces a match only when the","predicate gives `True`. The predicate receives one argument for each","named wildcard of `match`, in the order of their first occurrence; the","capture of a sequence wildcard (`__x`) is a list. A predicate that is","not decided (`x > 0` for an unknown `x`) does not replace."],lazy:!0,signature:"(match: expression, replace: expression, predicate: function?) -> expression",examples:["ReplaceAll(x + y, Rule(x, 2))","ReplaceAll(Sin(1) + Sin(2) + Sin(3), Rule(Sin(_x), 0, x => x > 1))"],evaluate:([t,e,i],{engine:n})=>{}},Simplify:{description:["Simplify(expr): simplify an expression.","Simplify(expr, assumptions): simplify under one or more boolean","assumptions (e.g. `x > 0`), or a `List`/`And` of them. The assumptions","hold only for the duration of the simplification."],lazy:!0,inspectsErrors:!0,signature:"(any, assumptions: any?) -> expression",parameters:[{description:"The expression to simplify.",sample:"sin(x)^2 + cos(x)^2"},{description:"A boolean assumption, or a list of them, that holds during the simplification only.",sample:"x > 0"}],examples:["Simplify(Sin(x)^2 + Cos(x)^2)","Simplify(Sqrt(x^2), x > 0)"],type:([t],e)=>ye.forResult(Ux(e,t),e.engine._typeResolver),canonical:(t,{engine:e})=>t.length===0?e._fn("Simplify",Ra(e,t,1)):t.length>2?e._fn("Simplify",Ra(e,t,2)):e._fn("Simplify",t),evaluate:(t,{engine:e})=>{let i=t[0];if(i!==void 0)return u_t(e,i.canonical.evaluate(),t[1])},evaluateAsync:async(t,e)=>{let i=t[0];if(i===void 0)return;let n=await i.canonical.evaluateAsync(Ag(e,{numericApproximation:!1}));return ds(e.engine,e.effects,()=>u_t(e.engine,n,t[1]),e._contextStack,e._precisionWindow)}},HoldValues:{description:["HoldValues(body): evaluate `body` with its assigned free symbols","shielded — each such symbol becomes a pure symbol (its declared type","and in-scope assumptions apply, its assigned value does NOT) for the","duration. The value-blind counterpart of evaluating `body` directly;","analogous to Mathematica's `Block[{x}, …]`.","HoldValues(body, [x, y]): shield only the listed symbols (a List,","Set, Tuple, or a single symbol); every other symbol resolves normally.","Constants (`Pi`, `ExponentialE`, …) are never shielded, assumptions","survive the shield, and the global values are intact afterwards."],lazy:!0,signature:"(any, any?) -> expression",examples:[`let x = 5
let y = 2
(x + y, HoldValues(x + y), HoldValues(x + y, [y]))`],type:([t],e)=>ye.forResult(Ux(e,t),e.engine._typeResolver),canonical:(t,{engine:e})=>{let i=t.map(n=>n.canonical);return i.length===0?e._fn("HoldValues",Ra(e,i,1)):i.length>2?e._fn("HoldValues",Ra(e,i,2)):e._fn("HoldValues",i)},evaluate:(t,{engine:e,numericApproximation:i})=>{let n=t[0];if(n===void 0)return;let r=n.canonical,o=t[1],s=o===void 0?vhe(r):_cr(o.canonical);return rGn(XI(e,s,()=>r.evaluate({numericApproximation:i})),s)}},WithRandomSeed:{description:["WithRandomSeed(seed, body): evaluate `body` with a random seed frame","seeded by `seed` (a finite real or a string). The block replays","identically, while repeated draws WITHIN the frame differ (the n-th","draw is hash(seed, n)).","Scoping is dynamic: the frame is active through user-function calls,","not just lexically inside `body`. Frames nest and the innermost wins.","Counters are per-frame, so a nested frame does not perturb its","parent's subsequent draws.","Outside any frame, draws are live (non-deterministic)."],frameProtocol:"seed",discharges:{1:["random"]},lazy:!0,signature:"(seed: real | string, body: any) -> expression",parameters:{seed:{description:"The seed: a finite real or a string; the same seed gives the same draws.",sample:"42"},body:{description:"The expression to evaluate, held until the seed frame exists.",sample:"random(1..6)"}},examples:["WithRandomSeed(42, [Random(1..6), Random(1..6), Random(1..6)])"],type:([,t],e)=>ye.forResult(t?.type??void 0,e.engine._typeResolver),canonical:(t,{engine:e})=>{let i=t.map(n=>n.canonical);return i.length!==2?e._fn("WithRandomSeed",Ra(e,i,2)):e._fn("WithRandomSeed",i)},evaluate:(t,{engine:e,numericApproximation:i})=>{let[n,r]=t;if(n===void 0||r===void 0)return;let o=n.canonical.evaluate(),s;if(dt(o))s=o.string;else if(E(o)){if(o.isComplex||!Number.isFinite(o.re))return e.error(["out-of-range","a finite real number or a string",o.toString()]);s=o.re}else return;return cxn(e,s,()=>{let a=r.canonical.evaluate({numericApproximation:i});if(y(a,"Error")||!hGe(a))return a})}},ArbitraryConstant:{description:["ArbitraryConstant(k): an arbitrary number, the k-th of a result: a","constant of integration, the free parameter of an identity. Inside one","result, two calls with the same index are the same value, and two","calls with different indexes are independent. It has no value."],broadcastable:!1,signature:"(integer) -> number",parameters:[{description:"The index `k` of the constant, a positive integer; the same index is the same value.",sample:"1"}],examples:["ArbitraryConstant(1) - ArbitraryConstant(1)"],canonical:(t,{engine:e})=>b9t(e,"ArbitraryConstant",t)},ArbitraryInteger:{description:["ArbitraryInteger(k): an arbitrary integer, the k-th of a result: the","parameter of a family of roots, of a diophantine or a congruence","solution. Inside one result, two calls with the same index are the","same value, and two calls with different indexes are independent. It","has no value."],broadcastable:!1,signature:"(integer) -> integer",parameters:[{description:"The index `k` of the integer, a positive integer; the same index is the same value.",sample:"1"}],examples:["Solve(Sin(x) == 0, x)"],canonical:(t,{engine:e})=>b9t(e,"ArbitraryInteger",t)},Solve:{description:["Solve(equation, unknown): the list of solutions of an equation for the","unknown. The equation may be an `Equal` expression or a bare expression","(read as `= 0`), e.g. `Solve(x^2 - 1 == 0, x)` or `Solve(x^2 - 1, x)`.","The unknown may be omitted: it defaults to the equation's single free","variable, or to `x` when there are several and one of them is `x`.","Solve([eq1, eq2, …], [x, y, …]): solve a system of equations; each","solution is a tuple of values in the order of the variable list,","e.g. Solve([x + y == 3, x - y == 1], [x, y]) → [(2, 1)]."],keywords:["roots","zeros","equation","solve equation"],lazy:!0,signature:"(any, any*) -> list",parameters:[{description:"An equation, a bare expression read as `= 0`, or a list of equations.",sample:"x^2 - 1 == 0"},{description:"The unknown, or a list of unknowns for a system; by default, the equation's single free variable.",sample:"x"}],examples:["Solve(x^2 - 1 == 0, x)","Solve([x + y == 3, x - y == 1], [x, y])"],canonical:(t,{engine:e})=>fet(e,t),evaluate:(t,{engine:e})=>Cet(e,t)},FindRoot:{description:["FindRoot(equations, params): numerically find parameter values that","zero the residuals. `equations` is an equation (`lhs == rhs`), a bare","residual expression (read as `= 0`), or a list of either. `params` is","a list of specs (a bare symbol, `(a, a0)`, or `(a, a0, lo, hi)` with","box constraints), matching `FindFit`. Returns a record","{parameters, converged, stationary, residualNorm, iterations}.","`converged` is true only at a root: every residual is within the","engine's tolerance scaled by its own equation,","`|r_i| ≤ tolerance · (1 + Σ_j |J_ij| · max(1, |θ_j|))`, with `J` the","Jacobian and `θ` the parameters, so a minimum of the sum of squared","residuals that is not a root (`a^2 + 1 = 0`) is `converged: False`.","When the residual is above `tolerance`, the residual itself must","confirm the Jacobian term: with each parameter moved by","`±2 · tolerance · max(1, |θ_j|)` toward and away from the zero, the","change of the residual is the change the Jacobian predicts to within","half, and the residual reaches `tolerance`, changes sign, or touches","0 to within the rounding of the parameters. So a steep equation with","no root (`2 - sin(10^18 a) = 0`) is not `converged` either.","`stationary` is the solver's own stop test, true at such a minimum","too; a stacked system of data rows next to an equation reads it as","`FindFit` reads `converged`. An optional third argument is the options","dictionary of `FindFit`: `{global: {b: [lo, hi]}}` searches the","named parameters (at most two) over the range for the lowest sum","of squared residuals of the whole system; the constant phase","coefficients of the equations (`3.22` in `cos(3.22 b + c)`) space","the grid as the span of a variable does for a fit. With a kernel","pool on the engine (`ce.workers`), `evaluateAsync()` scans the grid","on the workers."],keywords:["roots","zeros"],lazy:!0,signature:"(equations: any, params: any, options: dictionary?) -> dictionary",parameters:{equations:{description:"An equation, a residual expression read as `= 0`, or a list of either.",sample:"x^2 - 2"},params:{description:"The list of parameter specs: a symbol, `(a, a0)` with a start value, or `(a, a0, lo, hi)` with bounds.",sample:"[(x, 1)]"},options:{description:"The options of the search; an unknown key is an error.",sample:"{global -> {x -> [0, 2]}}",keys:{global:{type:"dictionary<list<real>>",description:"The parameters (at most two) to search over a range `[lo, hi]` or `[lo, hi, step]` for the lowest sum of squared residuals.",sample:"{x -> [0, 2]}"}}}},examples:["FindRoot(x^2 - 2, [(x, 1)])"],type:(t,e)=>ye.forResult(W9i("FindRoot",t[1]),e.engine._typeResolver),evaluate:(t,{engine:e})=>vur(e,t),evaluateAsync:(t,e)=>yur(e.engine,t,Ag(e))},NSolve:{description:["NSolve(equation, unknown): the solutions of an equation as floats.","It is Mathematica `NSolve`: it takes the same operands as `Solve`,","including domain specs and systems of equations, and gives the `N` of","each solution of `Solve`, so","`NSolve(x^2 == 2, x)` → `[1.414…, -1.414…]`. When `Solve` finds no","solution set, `NSolve` stays unevaluated: for a polynomial `Solve`","already gives numeric roots when there is no closed form, and","`FindRoot` gives one local root from a start value."],keywords:["roots","zeros","numeric"],lazy:!0,signature:"(any, any*) -> list",parameters:[{description:"The equation, an expression read as `= 0`, or a list of equations.",sample:"x^2 == 2"},{description:"An unknown, a list of unknowns, or a domain spec as for `Solve`; by default, the free variable of the equation.",sample:"x"}],examples:["NSolve(x^2 == 2, x)"],canonical:(t,{engine:e})=>{let i=fet(e,t);return y(i,"Solve")?e._fn("NSolve",i.ops):i},evaluate:(t,{engine:e})=>{let i=Cet(e,t);return y(i,"Solve")?e._fn("NSolve",i.ops):i.N()}},ReplaceAll:{description:["ReplaceAll(expr, rules): apply one or more replacement rules to `expr`,","then evaluate the result (Mathematica `expr /. rules`).","A rule is `Rule(lhs, rhs)`, or `lhs -> rhs` in LaTeX (parsed as `To`;","in Epsil `->` builds a dictionary entry, which is not a rule). Several","rules may be given as extra arguments or as a `List`/`Set` of rules;","they are applied simultaneously in a single pass.","A rule whose left side is a sum or a product, with no term or factor","that is a wildcard, also replaces some of the terms of a longer sum,","or some of the factors of a longer product, and keeps the others, so","`ReplaceAll(a*b*c, Rule(a*b, z))` is `c*z`. Each call replaces one","group of terms or factors of a sum or product. A product that has a","matrix factor keeps the order of its factors, so it is replaced whole","only."],lazy:!0,keywords:["substitute","substitution"],signature:"(any, any+) -> any",parameters:[{description:"The expression in which to replace; it is evaluated after the replacement.",sample:"x^2 + x"},{description:"A rule, or a list of rules; all the rules are applied at once, in a single pass.",sample:"Rule(x, 3)"}],examples:["ReplaceAll(x^2 + x, Rule(x, 3))","ReplaceAll(a*b*c, Rule(a*b, z))"],canonical:(t,{engine:e})=>t.length<2?e._fn("ReplaceAll",Ra(e,t,2)):e._fn("ReplaceAll",t),evaluate:(t,{engine:e})=>{let i=t[0]?.canonical;if(i===void 0)return;let n=WT(e,i),r=[];for(let l of t.slice(1)){let g=U(l)?WT(e,l.canonical):l;y(g,"List")||y(g,"Set")||y(g,"Sequence")?r.push(...g.ops):r.push(g)}let o=Object.create(null),s=[],a=[];for(let l of r){if(!y(l,"To")&&!y(l,"Rule"))return;let g=WT(e,l.op1.canonical,{keepWildcards:!0}),u=WT(e,l.op2.canonical),c;if(y(l,"Rule")&&l.nops>2&&(c=Mdr(g,WT(e,l.op3.canonical)),c===void 0))return;let d=Se(g);if(d!==void 0&&c===void 0)Object.hasOwn(o,d)||(o[d]=u,a.push({symbol:d}));else{let I=Bdr(g,u,c);s.push(I),a.push(I)}}return Object.keys(o).length>0?s.length===0?n.subs(o).evaluate():Wdr(n,o,a)?.evaluate():lst(n,s).evaluate()}},CanonicalForm:{description:["Return the canonical form of an expression.","Can be used to sort arguments of an expression.",'Sorting arguments of commutative functions is a weak form of canonicalization that can be useful in some cases, for example to accept "x+1" and "1+x" while rejecting "x+1" and "2x-x+1"'],complexity:8200,lazy:!0,signature:"(any, (string | symbol)*) -> any",parameters:[{description:"The expression, as written; with no form, its full canonical form is returned.",sample:"1 + x"},{description:'A canonical form to apply: "InvisibleOperator", "Number", "Multiply", "Add", "Power", "Divide", "Flatten" or "Order".',sample:'"Order"'}],examples:['CanonicalForm(Hold(1 + x), "Order")'],canonical:(t,{engine:e})=>{if(t.length===0)return e._fn("CanonicalForm",Ra(e,t,1));if(t.length===1)return t[0].canonical;let i=t.slice(1).map(n=>Se(n)??(dt(n)?n.string:void 0)).filter(n=>n!==void 0);return i.some(n=>!__t.has(n))?e._fn("CanonicalForm",[t[0],...t.slice(1).map(n=>{let r=Se(n)??(dt(n)?n.string:void 0);return r!==void 0&&__t.has(r)?n:e.error("unexpected-argument",n.toString())})]):vU(t[0],i)}},N:{description:["N(expr): numerically evaluate an expression.","N(expr, precision): evaluate to `precision` significant digits.","N(expr, [precision, accuracy]): evaluate with a precision goal and an accuracy goal."],lazy:!0,signature:"(any, (integer | list<number>)?) -> unknown",examples:["N(Pi)","N(1/3, 4)","N(Exp(100), [PositiveInfinity, 20])"],type:([t,e],i)=>ye.forResult(EMe(e===void 0?t.type:za(t.type)),i.engine._typeResolver),canonical:(t,{engine:e})=>{if(t.length===0)return e._fn("N",Ra(e,t,1));if(t.length>2)return e._fn("N",Ra(e,t,2));let i=t.map(n=>n.canonical);if(y(i[0],"Evaluate")&&i[0].nops===1&&(i[0]=i[0].op1),i.length===1&&i[0].operator==="N")return i[0];if(y(i[1],"Set"))i[1]=e.typeError(Si("tuple<number, number>"),i[1].type,i[1]);else if(y(i[1],"List")||y(i[1],"Tuple")){let n=i[1];n.nops!==2?i[1]=e.typeError(Si("tuple<number, number>"),n.type,n):n.ops.some(r=>!r.type.matches("number"))&&(i[1]=e._fn(n.operator,n.ops.map(r=>jp(e,r,"number"))))}return e._fn("N",i)},evaluate:Rdr,evaluateAsync:Fdr},NumericApproximation:{description:"Numerically evaluate an expression, as the `.N()` method does (engine-internal).",lazy:!0,signature:"(any) -> unknown",parameters:[{description:"The expression to approximate.",sample:"sqrt(2)"}],examples:["NumericApproximation(Sqrt(2))"],type:([t],e)=>ye.forResult(EMe(t.type),e.engine._typeResolver),canonical:(t,{engine:e})=>t.length!==1?e._fn("NumericApproximation",Ra(e,t,1)):e._fn("NumericApproximation",[t[0].canonical]),evaluate:([t])=>t.canonical.N()},Random:{description:["Random(): non-deterministic real in [0, 1)","Random(Interval(a, b)): a real in [a, b) (endpoint markers ignored)","Random(Range(...)): an element of the range.","Random(xs): an element of the finite collection `xs`."],signature:"((collection<any> | set<real>)?) random -> any",parameters:[{description:"The domain: a real is drawn from an interval, an element from a range or a finite non-empty collection; by default, a real in [0, 1).",sample:"1..6"}],examples:["Random()","Random(1..6)"],type:([t],e)=>t===void 0?ye.forResult("real",e.engine._typeResolver):ye.forResult(YFi(t),e.engine._typeResolver),sgn:([t])=>{if(t===void 0)return"non-negative";if(y(t,"Interval")){let[e,i]=zgn(t);return!Number.isNaN(e)&&!Number.isFinite(e)||!Number.isNaN(i)&&!Number.isFinite(i)||!Number.isNaN(e)&&!Number.isNaN(i)&&!(e<i)?void 0:e>=0?"non-negative":i<=0?"negative":void 0}if(y(t,"Range")){let[e,i,n]=dRi(t);if(Number.isNaN(e)||Number.isNaN(i)||Number.isNaN(n)||n===0||!Number.isFinite(e)||!Number.isFinite(i))return;let r=X8(t,!1)?.n??$f(e,i,n);if(r===0||r===0n)return;let o=Cse([e,i,n],r);if(e>=0&&o>=0)return"non-negative";if(e<=0&&o<=0)return"non-positive"}},evaluate:(t,{engine:e})=>{if(t.length===0)return e.number(e._random());let i=x_t(e,t[0]);if(i.kind==="error")return i.error;if(i.kind!=="symbolic")return U$e(e,()=>{let n=e._random();return i.kind==="sequential"?B_t(e,i.xs,[Math.floor(n*i.n)])[0]:N_t(e,i,n)})}},RandomChoice:{description:["RandomChoice(domain, k): a list of k independent draws from `domain`, with replacement. `k` may exceed the size of the domain — that is what replacement means. Choosing from a string yields a string."],signature:"((T, k: number) random -> T where T: string) & ((collection<any> | set<real>, k: number) random -> list<any>)",parameters:[{description:"The domain to draw from, as for `Random`; a string gives a string of its characters.",sample:'["a", "b", "c"]'},{description:"The number of draws, from 0 to 1,000,000; it may exceed the size of the domain.",sample:"5"}],examples:['RandomChoice(["a", "b", "c"], 5)'],type:([t,e],i)=>ye.forResult(sdr(t,e),i.engine._typeResolver),canEnumerate:t=>{if(y(t))return t.op1.isEnumerableCollection===!1?!1:void 0},evaluate:([t,e],{engine:i})=>{let n=x_t(i,t);if(n.kind==="error")return n.error;if(n.kind==="symbolic")return;let r=w9i(i,e);if(r!==null)return typeof r!="number"?r:r===0?dt(t)?i.string(""):i.function("List",[]):U$e(i,()=>{if(n.kind==="sequential"){let s=[];for(let a=0;a<r;a++)(a&1023)===0&&Ht(i._deadlineFrame),s.push(Math.floor(i._random()*n.n));return i.function("List",B_t(i,n.xs,s))}let o=[];for(let s=0;s<r;s++){(s&1023)===0&&Ht(i._deadlineFrame);let a=N_t(i,n,i._random());if(a===void 0)return;o.push(a)}return dt(t)?C4(i,o):i.function("List",o)})}},Signature:{description:"Return the signature string of an operator.",lazy:!0,signature:"(symbol) -> string | nothing",examples:["Signature(StringRepeat)"],evaluate:([t],{engine:e})=>{let i=Jcr(e,t);return i?e.string(ni(i.signature.type)):e.Nothing}},Subscript:{description:"Subscript notation for indexing or compound symbols.",lazy:!0,signature:"(collection<any>, any) -> any",examples:["Subscript([10, 20, 30], 2)"],type:([t,e],{engine:i})=>{let n=t?.structureOf?.();if(n?.kind==="string"){let o=WFi(e);return ye.forResult(o!==null&&o>1&&o<=36?"integer":"error",i._typeResolver)}if(rdr(t))return ye.forResult(t5i([t,e]),i._typeResolver);if(t?.facts.indexed===!0)return ye.forResult(xi(t.type)??"any",i._typeResolver);let r=n?.kind==="symbol"?n.name:void 0;if(r){let o=xi(t.type);if(o)return ye.forResult(o,i._typeResolver)}if(r){if(i.lookupDefinition(r)?.value?.subscriptEvaluate)return ye.forResult("number",i._typeResolver);if(odr(e))return ye.forResult("symbol",i._typeResolver);let o=e?.structureOf?.();return o?.kind==="application"&&o.head==="InvisibleOperator"&&o.children.map(s=>RFi(s)).every(s=>s!=null)?ye.forResult("symbol",i._typeResolver):ye.forResult("unknown",i._typeResolver)}return ye.forResult("expression",i._typeResolver)},canonical:(t,{engine:e})=>{if(t.length<2)return e._fn("Subscript",Ra(e,t.map(g=>g.canonical),2));let[i]=t,n=y(t[1],"Delimiter")&&t[1].isCanonical&&t[1].nops===1?t[1].op1:t[1],r=GAe(i)??(y(i,"Delimiter")&&i.nops===1?GAe(i.op1):void 0);if(i=i.canonical,dt(i)){let g=Rn(n.canonical);if(g!==null&&g>1&&g<=36){let[u,c,d]=Qre(i.string,g);return c?e.error(["unexpected-digit",c[0]],i.toString()):e.number(a_t(u,d))}return e._fn("Baseform",[i,e.error(["invalid-base",n.toString()])])}if(GAt(i))return e._fn("QuotientRing",[i,n.canonical]);if(i.isIndexedCollection)return e._fn("At",[i,n.canonical]);let o=Se(i);if(o&&xi(i.type.type))return(n.operator==="Sequence"||n.operator==="Tuple")&&y(n)?e._fn("At",[i,...n.ops.map(g=>g.canonical)]):e._fn("At",[i,n.canonical]);if(o){let g=e.lookupDefinition(o);if(oi(g)&&g.value.subscriptEvaluate)return e._fn("Subscript",[i,n.canonical])}let s=r??GAe(i),a=Se(n)!==void 0&&!(n.isCanonical&&n.canonical===n);if(s&&a&&vcr(e,Se(n))&&!Zcr(e,`${s}_${Se(n)}`))return e._fn("Subscript",[i,e._fn("Delimiter",[n.canonical])]);if(s){let g=(dt(n)?n.string:void 0)??(a?Se(n):void 0)??One(Rn(n));if(g)return e.symbol(s+"_"+g);if(y(n,"InvisibleOperator")){let u=n.ops.map(c=>Se(c)??One(Rn(c)));if(u.every(c=>c!=null))return e.symbol(s+"_"+u.join(""))}}let l=(y(n,"Delimiter")?n.op1:n).canonical;if(s){if(Se(l)!==void 0)return e._fn("Subscript",[i,e._fn("Delimiter",[l])]);let g=(dt(l)?l.string:void 0)??One(Rn(l));if(g)return e.symbol(s+"_"+g)}return e._fn("Subscript",[i,l])},evaluate:(t,{engine:e,numericApproximation:i})=>{let[n,r]=t,o=GAe(n);if(U(n)){let s=n.valueDefinition;if(s?.subscriptEvaluate){let a=r.evaluate({numericApproximation:i});return iyn(s.subscriptEvaluate)||K1(e),s.subscriptEvaluate(a,{engine:e,numericApproximation:i})}}if(o!==void 0){let s=r.evaluate({numericApproximation:i}),a=(dt(s)?s.string:void 0)??kFi(s)??One(Rn(s));if(a!==void 0&&a!=="")return e.symbol(`${o}_${a}`).evaluate({numericApproximation:i});if(!s.isSame(r))return e._fn("Subscript",[n,s])}}},Symbol:{complexity:500,description:"Construct a new symbol with a name formed by concatenating the arguments",broadcastable:!0,lazy:!0,signature:"function",examples:['Symbol("x", 2)'],type:(t,e)=>t.length===0?ye.forResult("nothing",e.engine._typeResolver):ye.forResult("symbol",e.engine._typeResolver),canonical:(t,{engine:e})=>t.length===0?e.Nothing:e._fn("Symbol",t.map(i=>U(i)?i:i.canonical)),evaluate:(t,{engine:e})=>{t.length>0;let i=t.map(n=>Se(n)??(dt(n)?n.string:void 0)??Rn(n)?.toString()??"").join("");return e.symbol(i)}},Timing:{description:"`Timing(expr)` evaluates `expr` and returns a pair: the time the evaluation took, in microseconds, then the value; read them as `Timing(expr)[1]` and `Timing(expr)[2]`. `Timing(expr, n)` evaluates `expr` n times (at least 3), drops the fastest and the slowest run, and returns the mean time of the others",signature:"(value, repeat: integer?) -> tuple<number, value>",parameters:[{description:"The expression to evaluate and time.",sample:"2 + 2"},{description:"The number of evaluations; a count below 3 counts as 3, and the fastest and the slowest are dropped from the mean.",sample:"10"}],examples:["Timing(2 + 2)[2]"],lazy:!0,evaluate:(t,{engine:e})=>{let i=t[0].canonical,n=t[1]?.canonical.evaluate();if(n===void 0||Se(n)==="Nothing"){let u=globalThis.performance.now(),c=i.evaluate(),d=1e3*(globalThis.performance.now()-u);return e.tuple(e.number(d),c)}let r=Math.max(3,Gg(n)??3),o=[],s;for(;r>0;){let u=globalThis.performance.now();s=i.evaluate(),o.push(1e3*(globalThis.performance.now()-u)),r-=1}let a=Math.max(...o),l=Math.min(...o);o=o.filter(u=>u>l&&u<a);let g=o.reduce((u,c)=>u+c,0);return g===0?e.tuple(e.number(a),s):e.tuple(e.number(g/o.length),s)}}},{Wildcard:{description:"Single-expression pattern wildcard.",signature:"(symbol) -> symbol",examples:["Wildcard(x)"],canonical:(t,{engine:e})=>t.length!==1?e.symbol("_"):e.symbol("_"+(Se(t[0])??""))},WildcardSequence:{description:"Pattern wildcard matching one or more expressions.",signature:"(symbol) -> symbol",examples:["WildcardSequence(x)"],canonical:(t,{engine:e})=>t.length!==1?e.symbol("__"):e.symbol("__"+(Se(t[0])??""))},WildcardOptionalSequence:{description:"Pattern wildcard matching zero or more expressions.",signature:"(symbol) -> symbol",examples:["WildcardOptionalSequence(x)"],canonical:(t,{engine:e})=>t.length!==1?e.symbol("___"):e.symbol("___"+(Se(t[0])??""))}},{LatexString:{description:"Value preserving type conversion/tag indicating the string is a LaTeX string",signature:"(string) -> string",examples:['Parse(LatexString(#"\\frac{1}{2}"#))'],evaluate:([t])=>t},Latex:{description:"Serialize an expression to LaTeX",signature:"(any+) -> string",examples:["Latex(Sqrt(x) / 2)"],evaluate:(t,{engine:e})=>e.expr(["LatexString",e.string(en(t.map(i=>CIt(i.json))))])},Parse:{description:"Parse a LaTeX string and evaluate to a corresponding expression",signature:"(string) any -> any",parameters:[{description:"The LaTeX source; an empty string gives `Nothing`.",sample:'"x^2 + 1"'}],examples:['Parse(#"\\frac{\\pi}{2}"#)'],evaluate:([t],e)=>O$e(e.engine,dt(t)?t.string:"").evaluate(e),evaluateAsync:([t],e)=>O$e(e.engine,dt(t)?t.string:"").evaluateAsync(Ag(e))}},{String:{description:"A string created by joining its arguments. The arguments are converted to their default string representation.",broadcastable:!0,broadcastExemptions:["single-collection-join"],signature:"(any*) -> string",examples:['String("x", 2)'],evaluate:(t,{engine:e})=>t.length===0?e.string(""):t.length===1&&!dt(t[0])&&!yo(t[0])&&t[0].isCollection?$n(t[0])?e.string([...t[0].each()].map(i=>dt(i)||yo(i)?i.string:t1(i)??i.toString()).join("")):void 0:e.string(t.map(i=>dt(i)||yo(i)?i.string:t1(i)??i.toString()).join(""))},StringJoin:{description:["StringJoin(xs): join the elements of the finite collection `xs` (strings or characters) into a string.",'StringJoin(xs, sep): the same, with `sep` between consecutive elements. The inverse of StringSplit. An empty collection joins to "", a one-element collection to that element. A non-text element, or a non-finite collection, leaves the expression unevaluated. For variadic concatenation use Join(a, b, …) or string interpolation.'],signature:"(collection<string | character>, separator: (string | character)?) -> string",parameters:[{description:'The finite collection of strings or characters to join; an empty collection gives `""`.',sample:'["a", "b", "c"]'},{description:"The text placed between consecutive elements; by default, none.",sample:'"-"'}],examples:['StringJoin(["a", "b", "c"], "-")'],evaluate:([t,e],{engine:i})=>{if(t===void 0)return;let n="";if(e!==void 0){let o=ld(e);if(o===void 0)return;n=o}if(!t.isCollection||!$n(t))return;let r=[];for(let o of t.each()){if(Pn(o))return MFi(o);if(!dt(o)&&!yo(o))return;r.push(o.string)}return i.string(r.join(n))}},CharacterFrom:{description:["CharacterFrom(s): the character `s` denotes. `s` must be exactly one user-perceived character (one grapheme cluster) after NFC normalization; an empty or multi-character string is an error."],signature:"(string | character) -> character",parameters:[{description:"The text of exactly one character (one grapheme cluster).",sample:'"é"'}],examples:['CharacterFrom("é")'],canonical:(t,{engine:e})=>{let i=So(t);return i.length===1&&yo(i[0])?i[0]:i.length===1&&dt(i[0])?EBe(i[0].string)?e.character(i[0].string):e.error(["incompatible-type","character","string"],i[0].toString()):e._fn("CharacterFrom",Ra(e,i,1))},evaluate:([t],{engine:e})=>{if(yo(t))return t;if(dt(t))return EBe(t.string)?e.character(t.string):e.error(["incompatible-type","character","string"],t.toString())}},Characters:{description:["Characters(s): split a string into a list of user-perceived characters (grapheme clusters). Synonym: GraphemeClusters. For stable integer decompositions see UnicodeScalars, Utf8 and Utf16. A non-string argument leaves the expression unevaluated."],signature:"(string | character) -> list<character>",parameters:[{description:"The text to split; an empty string gives `[]`.",sample:'"héllo"'}],examples:['Characters("héllo")'],canEnumerate:t=>y(t)?xb(t.op1,sH):void 0,evaluate:([t],{engine:e})=>{let i=ld(t);if(i!==void 0)return e.function("List",Oc(i).map(n=>e.character(n)))}},StringSplit:{description:["StringSplit(s): split a string on runs of whitespace (the Unicode White_Space code points), dropping empty parts.","StringSplit(s, sep): split a string on the separator string `sep` (empty parts are kept). An empty separator splits into user-perceived characters (grapheme clusters), like Characters. A non-string argument leaves the expression unevaluated.","StringSplit(s, pattern): split on each match of a regular expression, with the host dialect's own semantics — including splitting at a zero-width match. Captures are not interleaved into the result; use StringMatchAll for those."],signature:"((string | character, (string | character)?) -> list<string>) & ((string | character, regexp) -> list<string>)",parameters:[{description:"The string to split.",sample:'"a,b,c"'},{description:"The separator string, with the empty parts kept, or a regular expression; an empty separator splits into characters, and by default the split is on runs of whitespace.",sample:'","'}],examples:['StringSplit("a,b,c", ",")','StringSplit("  one two  three ")'],canEnumerate:t=>{if(!y(t))return;let e=xb(t.ops[0],sH);return e!==!0?e:t.ops[1]===void 0||t.ops[1].type.matches("regexp")?!0:xb(t.ops[1],sH)},evaluate:([t,e],{engine:i})=>{let n=ld(t);if(n===void 0)return;let r,o=e!==void 0?Qsr(n,e):void 0;if(o!==void 0)return i.function("List",o.map(s=>i.string(s)));if(e===void 0)r=n.split(SFi).filter(s=>s.length>0);else{let s=ld(e);if(s===void 0)return;s===""?r=Oc(n):r=n.split(s)}return i.function("List",r.map(s=>i.string(s)))}},StringReplace:{description:["StringReplace(s, target, replacement): replace every non-overlapping occurrence of `target` in `s`, scanning left to right over whole characters.",'StringReplace(s, target, replacement, count): replace at most `count` occurrences, from the left. An empty `target` is an error (the "insert at every boundary" behavior is deliberately not inherited); an empty `replacement` means deletion. `count` must be a positive integer.',"StringReplace(s, pattern, replacement, count?): `target` may be a regular expression, matched with the host dialect. `$1`-style templates are NOT expanded in `replacement`.","StringReplace(s, pattern, f, count?): `replacement` may be a function, called with the same match record StringMatch returns, so each replacement can be computed from its captures."],signature:"((string | character, string | character, string | character, count: integer?) -> string) & ((string | character, regexp, string | character, count: integer?) -> string) & ((string | character, regexp, function, count: integer?) -> string)",parameters:[{description:"The string in which to replace.",sample:'"banana"'},{description:"The text to find, which must not be empty, or a regular expression.",sample:'"a"'},{description:"The replacement text, empty to delete, or, with a regular expression, a function of the match record that returns it.",sample:'"o"'},{description:"The largest number of occurrences to replace, from the left, a positive integer; by default, all of them.",sample:"1"}],examples:['StringReplace("banana", "a", "o")','StringReplace("banana", "a", "o", 1)'],evaluate:([t,e,i,n],{engine:r})=>{let o=ld(t);if(o===void 0)return;if(e!==void 0&&e.type.matches("regexp"))return $sr(r,o,e,i,n);let s=ld(e),a=ld(i);if(s===void 0||a===void 0)return;if(s==="")return r.error("unexpected-argument","StringReplace: the target must not be empty");let l=1/0;if(n!==void 0){let h=Rn(n);if(h===null||h<1)return r.error("unexpected-argument","StringReplace: count must be a positive integer");l=h}let g=Oc(o),u=Oc(s),c=[],d=0,I=0;for(;d<g.length;)I<l&&d+u.length<=g.length&&u.every((h,m)=>g[d+m]===h)?(c.push(a),d+=u.length,I+=1):(c.push(g[d]),d+=1);return r.string(c.join(""))}},Trim:{description:["Trim(s): remove leading and trailing whitespace (the Unicode White_Space characters).","Trim(s, chars): remove leading and trailing characters that belong to `chars` — a SET of characters, given as a character, a string (meaning the set of that string's characters) or a collection whose elements each contribute their own characters."],signature:"(string | character, chars: (string | character | collection<string | character>)?) -> string",parameters:[{description:"The string to trim.",sample:'"  hi  "'},{description:"The characters to remove at both ends, as a character, a string or a collection of them; by default, whitespace.",sample:'"-"'}],examples:['Trim("  hi  ")','Trim("--hi--", "-")'],evaluate:([t,e],{engine:i})=>{let n=ld(t);if(n===void 0)return;let r=$Je(e);if(r!==void 0)return r!==null&&!(r instanceof Set)?r:i.string(wAe(n,r,!0,!0))}},TrimStart:{description:["TrimStart(s): remove leading whitespace (the Unicode White_Space characters).","TrimStart(s, chars): remove leading characters that belong to `chars` — a SET of characters, as for Trim."],signature:"(string | character, chars: (string | character | collection<string | character>)?) -> string",parameters:[{description:"The string to trim.",sample:'"  hi  "'},{description:"The characters to remove at the start, as a character, a string or a collection of them; by default, whitespace.",sample:'"-"'}],examples:['TrimStart("007", "0")'],evaluate:([t,e],{engine:i})=>{let n=ld(t);if(n===void 0)return;let r=$Je(e);if(r!==void 0)return r!==null&&!(r instanceof Set)?r:i.string(wAe(n,r,!0,!1))}},TrimEnd:{description:["TrimEnd(s): remove trailing whitespace (the Unicode White_Space characters).","TrimEnd(s, chars): remove trailing characters that belong to `chars` — a SET of characters, as for Trim."],signature:"(string | character, chars: (string | character | collection<string | character>)?) -> string",parameters:[{description:"The string to trim.",sample:'"  hi  "'},{description:"The characters to remove at the end, as a character, a string or a collection of them; by default, whitespace.",sample:'"-"'}],examples:['TrimEnd("hi!!", "!")'],evaluate:([t,e],{engine:i})=>{let n=ld(t);if(n===void 0)return;let r=$Je(e);if(r!==void 0)return r!==null&&!(r instanceof Set)?r:i.string(wAe(n,r,!1,!0))}},StringRepeat:{description:['StringRepeat(s, n): `n` copies of the string `s`, concatenated. StringRepeat(s, 0) is "". A negative or non-integer `n` is an error.'],signature:"(string | character, n: integer) -> string",parameters:[{description:"The string to repeat.",sample:'"ab"'},{description:'The number of copies, a non-negative integer; 0 gives `""`.',sample:"3"}],examples:['StringRepeat("ab", 3)'],evaluate:([t,e],{engine:i})=>{let n=ld(t);if(n===void 0)return;let r=Rn(e);return r===null||r<0?i.error("unexpected-argument","StringRepeat: n must be a non-negative integer"):i.string(n.repeat(r))}},PadStart:{description:['PadStart(s, n, pad=" "): `s` padded at the START to `n` characters by repeating `pad` (its final copy truncated on a character boundary). Returned unchanged when `s` already has `n` or more characters. `n` must be a non-negative integer; an empty `pad` is an error; a non-string `pad` leaves the expression unevaluated.'],signature:"(s: string | character, n: integer, pad: (string | character)?) -> string",parameters:{s:{description:"The text to pad.",sample:'"42"'},n:{description:"The length of the result, in characters, a non-negative integer; a shorter `s` is padded, a longer one returned unchanged.",sample:"5"},pad:{description:"The padding, repeated and cut to fit, a space by default; it must not be empty.",sample:'"0"'}},examples:['PadStart("42", 5, "0")'],evaluate:([t,e,i],{engine:n})=>{let r=ld(t);if(r===void 0)return;let o=Rn(e);if(o===null||o<0)return n.error("unexpected-argument","PadStart: n must be a non-negative integer");let s=i===void 0?" ":ld(i);if(s!==void 0)return s===""?n.error("unexpected-argument","PadStart: the padding must not be empty"):n.string(w_t(r,o,s,!0))}},PadEnd:{description:['PadEnd(s, n, pad=" "): `s` padded at the END to `n` characters by repeating `pad` (its final copy truncated on a character boundary). Returned unchanged when `s` already has `n` or more characters. `n` must be a non-negative integer; an empty `pad` is an error; a non-string `pad` leaves the expression unevaluated.'],signature:"(s: string | character, n: integer, pad: (string | character)?) -> string",parameters:{s:{description:"The text to pad.",sample:'"abc"'},n:{description:"The length of the result, in characters, a non-negative integer; a shorter `s` is padded, a longer one returned unchanged.",sample:"6"},pad:{description:"The padding, repeated and cut to fit, a space by default; it must not be empty.",sample:'"."'}},examples:['PadEnd("abc", 6, ".")'],evaluate:([t,e,i],{engine:n})=>{let r=ld(t);if(r===void 0)return;let o=Rn(e);if(o===null||o<0)return n.error("unexpected-argument","PadEnd: n must be a non-negative integer");let s=i===void 0?" ":ld(i);if(s!==void 0)return s===""?n.error("unexpected-argument","PadEnd: the padding must not be empty"):n.string(w_t(r,o,s,!1))}},ToUpperCase:{description:['ToUpperCase(s): the string `s` mapped to upper case using the Unicode default (locale-independent) mappings. The character count can change ("ß" uppercases to "SS").'],signature:"(string | character) -> string",parameters:[{description:"The string to convert.",sample:'"straße"'}],examples:['ToUpperCase("straße")'],evaluate:([t],{engine:e})=>{let i=ld(t);if(i!==void 0)return e.string(i.toUpperCase())}},ToLowerCase:{description:["ToLowerCase(s): the string `s` mapped to lower case using the Unicode default (locale-independent) mappings."],signature:"(string | character) -> string",parameters:[{description:"The string to convert.",sample:'"Hello World"'}],examples:['ToLowerCase("Hello World")'],evaluate:([t],{engine:e})=>{let i=ld(t);if(i!==void 0)return e.string(i.toLowerCase())}},CaseFold:{description:["CaseFold(s): a case-folded form of `s`, for case-insensitive comparison — `CaseFold(a) == CaseFold(b)` tests equality ignoring case. An approximation of Unicode full case folding."],signature:"(string | character) -> string",parameters:[{description:"The text to fold.",sample:'"Straße"'}],examples:['CaseFold("Straße")','CaseFold("Hello") == CaseFold("HELLO")'],evaluate:([t],{engine:e})=>{let i=ld(t);if(i!==void 0)return e.string(i.toUpperCase().toLowerCase().replace(/ς/g,"σ"))}},StringCompare:{description:["StringCompare(a, b): -1 when `a` sorts before `b`, 0 when they are equal, 1 when `a` sorts after `b`. The order compares Unicode scalar sequences code point by code point (NOT UTF-16 code units, which would sort astral characters below U+E000..U+FFFF)."],signature:"(string | character, string | character) -> integer",parameters:[{description:"The first string.",sample:'"apple"'},{description:"The second string.",sample:'"banana"'}],examples:['StringCompare("apple", "banana")'],evaluate:([t,e],{engine:i})=>{if(!(!(dt(t)||yo(t))||!(dt(e)||yo(e))))return i.number(Pcr(t.unicodeScalars,e.unicodeScalars))}},StringFrom:{description:'StringFrom(value, format?): create a string from `value`. With no format, a number or a list of numbers is read as Unicode scalar values (`StringFrom(65)` is `"A"`), and any other value is printed (`StringFrom(True)` is `"True"`). The formats are `"default"` (print the value), `"unicode-scalars"`, `"utf-8"` and `"utf-16"`.',signature:"(any, format:string?) -> string",parameters:[{description:"The value to convert; with no format, an integer or a list of integers is read as Unicode scalar values.",sample:"65"},{description:'The format: `"default"`, `"unicode-scalars"`, `"utf-8"` or `"utf-16"`.',sample:'"utf-8"'}],examples:["StringFrom(65)","StringFrom([72, 105])"],evaluate:([t,e],{engine:i})=>{if(t===void 0)return i.string("");let n=(dt(e)?e.string:void 0)??"default";if(e===void 0&&Ndr(t)&&(n="unicode-scalars"),n==="default"){let o=t1(t);if(o!==void 0)return i.string(o);if(dt(t)||yo(t))return i.string(t.string);let s=t.toString();return U(t)&&s===`"${t.symbol}"`?i.string(t.symbol):i.string(s)}let r=()=>{if(dt(t)||!t.isIndexedCollection)return;let o=[];for(let s of t.each()){let a=Gg(s);if(a===null)return;o.push(a)}return o};if(n==="utf-8"){let o=r();return o===void 0?i.typeError(Si("indexed_collection<integer>"),t.type):i.string(new TextDecoder("utf-8").decode(new Uint8Array(o)))}if(n==="utf-16"){let o=r();return o===void 0?i.typeError(Si("indexed_collection<integer>"),t.type):i.string(new TextDecoder("utf-16").decode(new Uint16Array(o)))}if(n==="unicode-scalars"){let o=Gg(t);if(o!==null)return i.string(String.fromCodePoint(o));let s=r();return s===void 0?i.typeError(Si("indexed_collection<integer>|integer"),t.type):i.string(String.fromCodePoint(...s))}return i.string(t.toString())}},Utf8:{description:"A collection of UTF-8 code units from a string.",signature:"(string | character) -> list<integer>",parameters:[{description:"The string to encode.",sample:'"A€"'}],examples:['Utf8("A€")'],canEnumerate:t=>y(t)?xb(t.op1,sH):void 0,evaluate:([t],{engine:e})=>{let i=dt(t)?t.buffer:yo(t)?new TextEncoder().encode(t.string):void 0;if(i!==void 0)return e.function("List",Array.from(i,n=>e.number(n)))}},Utf16:{description:"A collection of UTF-16 code units from a string.",signature:"(string | character) -> list<integer>",parameters:[{description:"The string to encode.",sample:'"A😀"'}],examples:['Utf16("A😀")'],canEnumerate:t=>y(t)?xb(t.op1,sH):void 0,evaluate:([t],{engine:e})=>{let i=ld(t);if(i===void 0)return;let n=[];for(let r=0;r<i.length;r++){let o=i.charCodeAt(r);n.push(o)}return e.function("List",n.map(r=>e.number(r)))}},UnicodeScalars:{description:"A collection of Unicode scalars from a string, same as UTF-32",signature:"(string | character) -> list<integer>",parameters:[{description:"The string to decompose.",sample:'"A😀"'}],examples:['UnicodeScalars("A😀")'],canEnumerate:t=>y(t)?xb(t.op1,sH):void 0,evaluate:([t],{engine:e})=>{if(!dt(t)&&!yo(t))return;let i=t.unicodeScalars;return e.function("List",i.map(n=>e.number(n)))}},GraphemeClusters:{description:"A collection of grapheme clusters from a string. Synonym of Characters.",signature:"(string | character) -> list<character>",parameters:[{description:"The text to split; an empty string gives `[]`.",sample:'"héllo"'}],examples:['GraphemeClusters("héllo")'],canEnumerate:t=>y(t)?xb(t.op1,sH):void 0,evaluate:([t],{engine:e})=>{let i=ld(t);if(i!==void 0)return e.function("List",Oc(i).map(n=>e.character(n)))}},BaseForm:{description:["BaseForm(x, base): the number `x` unchanged, marked to be written in","`base` (10 by default). In LaTeX, a numeral with a base subscript,","`10111_2` or `161_b`, parses to it."],complexity:9e3,signature:"(x: T, base: (string|number)?) -> T where T: number",parameters:{x:{description:"The number.",sample:"255"},base:{description:"The base in which the number is written, 10 by default; a symbol for a symbolic base.",sample:"16"}},examples:["BaseForm(23, 2)"],evaluate:([t])=>t},DigitsFrom:{description:"Return an integer representation of the string `s` in base `base`.",signature:"(s: string | character, base: (string|character|integer)?) -> integer",parameters:{s:{description:"The digits, with an optional sign; with a base, a digit not valid in it is an error; without one, the longest prefix of decimal digits is read (a 0x or 0b prefix is accepted), and text with none gives `NaN`.",sample:'"ff"'},base:{description:"The base, from 2 to 36, 10 by default; a numeric string is read as a number.",sample:"16"}},examples:['DigitsFrom("ff", 16)','DigitsFrom("1010", 2)'],evaluate:(t,{engine:e})=>{let i=ld(t[0]);if(i===void 0)return;let n=e;i=i.trim();let r=t[1]??n.Nothing,o=ld(r),s=Se(r)==="Nothing"?void 0:o!==void 0?G_t(o):Rn(r)??NaN;if(s!==void 0&&(!Number.isInteger(s)||s<2||s>36)){let u=Number.isNaN(s)?r.toString():`${s}`;return n.error(["unexpected-base",u],r.toString())}if(s===void 0){let u=/^([+-]?)0([xb])(.*)$/is.exec(i);if(u){let[,c,,d]=u,I=u[2].toLowerCase(),h=(I==="x"?/^[0-9a-f]+/i:/^[01]+/).exec(d);if(!h)return n.number(NaN);let m=BigInt(`0${I}${h[0]}`);return n.number(c==="-"?-m:m)}return/^[+-]?\d+$/.test(i)?n.number(BigInt(i)):n.number(Number.parseInt(i,10))}let[a,l,g]=Qre(i,s);return l?n.error(["unexpected-digit",l[0]],l):n.number(a_t(a,g))}},NumberFrom:{description:['NumberFrom(s): the number the string `s` denotes — optional surrounding whitespace, an optional sign, then ASCII digits with an optional "." fraction and an optional e/E exponent, or one of "oo", "+oo", "-oo", "NaN", "Indeterminate". The integer part may be omitted before a fraction (".5" is 0.5); a trailing "." with no fraction digits ("5.") is not accepted. Any other text, including "", is an error value (never NaN).',"NumberFrom(s, base): the integer `s` denotes in `base` (2 to 36); only integer numerals are accepted."],signature:"(s: string | character, base: (string|character|integer)?) -> number",parameters:{s:{description:"The numeral; text that is not a numeral is an error value.",sample:'"3.25"'},base:{description:"The base, from 2 to 36; with a base, only an integer numeral is accepted.",sample:"16"}},examples:['NumberFrom("3.25")','NumberFrom("ff", 16)'],evaluate:([t,e],{engine:i})=>{let n=ld(t);if(n===void 0)return;let r=()=>i.error(["invalid-number",n],t.toString()),o=wAe(n,null,!0,!0);if(e!==void 0&&Se(e)!=="Nothing"){let s=ld(e),a=s!==void 0?G_t(s):Rn(e)??NaN;if(!Number.isInteger(a)||a<2||a>36){let h=Number.isNaN(a)?e.toString():`${a}`;return i.error(["unexpected-base",h],e.toString())}if(!Qcr.test(o))return r();let l=$cr.exec(o);if(l&&Number.parseInt(l[1],36)>=a)return r();let[,g]=Qre(o,a);if(g)return i.error(["unexpected-digit",g[0]],g);let u=o.startsWith("-"),c=/^[+-]/.test(o)?o.slice(1):o,d=BigInt(a),I=0n;for(let h of c)I=I*d+BigInt(Number.parseInt(h,36));return i.number(u?-I:I)}return o==="NaN"||o==="Indeterminate"?i.NaN:o==="oo"||o==="+oo"?i.PositiveInfinity:o==="-oo"?i.NegativeInfinity:Ucr.test(o)?i.box({num:o}):r()}},IntegerString:{description:"`IntegerString(n, base=10, length)`       return a string representation of the integer `n` in base `base`.       With `length`, the digits of |n| are padded on the left with zeros,       or cut to the last `length` digits.",signature:"(n: broadcastable<integer>, base: broadcastable<integer>?, length: broadcastable<integer>?) -> string",parameters:{n:{description:"The integer; a negative one keeps its sign.",sample:"255"},base:{description:"The base, from 2 to 36, 10 by default.",sample:"16"},length:{description:"The number of digits: fewer digits are padded on the left with zeros, more are cut to the last ones.",sample:"8"}},examples:["IntegerString(255, 16)","IntegerString(10, 2)",'IntegerString(5, 2, 8)  // "00000101"'],evaluate:(t,{engine:e})=>{let i=e,n=t[0];if(n.isInteger===!1)return i.typeError("integer",n.type,n);let r=tC(n);if(r===null)return;let o=t[1]??i.Nothing;if(Se(o)==="Nothing")return i.string(r.toString());let s=t[2];if(o.isInteger===!1)return i.typeError("integer",o.type,o);let a=Rn(o);if(a===null&&!E(o))return;if(a===null||a<2||a>36)return i.error(["out-of-range","2","36",o.toString()],o.toString());if(s===void 0)return i.string(r.toString(a));let l=Rn(s);if(l===null||l<0||l>qcr)return;let g=(r<0n?-r:r).toString(a);return i.string(g.length>=l?g.slice(g.length-l):g.padStart(l,"0"))}}},{RandomExpression:{description:"Generate a random expression.",signature:"() entropy -> expression",examples:["RandomExpression()"],evaluate:(t,{engine:e,effects:i})=>{let n=i.entropy;return n===null?qJe(e,"entropy"):e.expr(Z5(()=>n.random()))}}},{Print:{description:"Print the operands to the host console, separated by spaces and followed by a newline. String operands print their content (without quotes); other expressions print their text form, with the booleans and the absence markers written `true`, `false`, `nothing` and `missing`, also inside a collection. Evaluates to `Nothing`. On a host without a console, prints nothing. When the host denies console access, evaluates to a `capability-denied` error.",signature:"(any*) console -> nothing",parameters:[{description:"A value to print; a string prints its content, without the quotes.",sample:'"Hello"'}],examples:['Print("Hello", 42)'],evaluate:(t,{engine:e,effects:i})=>{let n=i.console;return n===null?qJe(e,"console"):(n.log(t.map(r=>dt(r)||yo(r)?r.string:DAi(r,{symbols:qGn})).join(" ")),e.Nothing)}},Input:{description:"Read one line of text from the host: the terminal in a command-line host, the `prompt()` dialog in a browser. The optional operand is a prompt string, displayed before reading. Evaluates to the line read, without the trailing newline; to `Nothing` at end-of-input (or a canceled dialog). On a host with no interactive input, stays unevaluated. When the host denies console access, evaluates to a `capability-denied` error.",signature:"(prompt: string?) console -> string | nothing",parameters:{prompt:{description:"The text displayed before the line is read.",sample:'"Your name? "'}},examples:['Input("Your name? ")'],evaluate:(t,{engine:e,effects:i})=>{let n=i.console;if(n===null)return qJe(e,"console");let r=t[0],o=n.readLine(dt(r)?r.string:void 0);if(o!==void 0)return o===null?e.Nothing:e.string(o)}}},{Triangle:{description:"Triangle primitive — opaque typed head.",signature:"(any+) -> expression",parameters:[{description:"A vertex of the triangle.",sample:"A"}],examples:["Triangle(A, B, C)"]},Angle:{description:"Angle mark / measure (`\\angle ABC`, `\\varangle XYZ`, `∠ABC`) — opaque typed head; not evaluated.",signature:"(any+) -> number",parameters:[{description:"A point of the angle, in order; the vertex is the middle one of three.",sample:"A"}],examples:["Angle(A, B, C)"]},IndexedSequence:{description:"Indexed sequence `\\{a_n\\}_{n=1}^{\\infty}` — inert head `IndexedSequence(term, index, lower, upper?)`; not evaluated.",lazy:!0,signature:"(any, symbol, any, any?) -> expression",examples:["IndexedSequence(1/n, n, 1, oo)"]},Quadrilateral:{description:"Quadrilateral mark (`\\square ABCD`) — opaque typed head; not evaluated.",signature:"(any+) -> expression",parameters:[{description:"A vertex of the quadrilateral.",sample:"A"}],examples:["Quadrilateral(A, B, C, D)"]},Perpendicular:{description:"Perpendicularity relation (`AB \\perp CD`) — opaque typed head; not evaluated.",signature:"(any, any) -> expression",parameters:[{description:"A line or a segment.",sample:"l"},{description:"The other line or segment.",sample:"m"}],examples:["Perpendicular(l, m)"]},Parallel:{description:"Parallelism relation (`AB \\parallel CD`) — opaque typed head; not evaluated.",signature:"(any, any) -> expression",parameters:[{description:"A line or a segment.",sample:"l"},{description:"The other line or segment.",sample:"m"}],examples:["Parallel(l, m)"]},Arc:{description:"Arc / wide-hat accent measure (`\\widehat{ABC}`) — opaque typed head; not evaluated.",signature:"(any+) -> number",parameters:[{description:"A point of the arc, in order.",sample:"A"}],examples:["Arc(A, B, C)"]},OverParen:{description:"Over-paren accent (`\\overparen{BC}`) — opaque typed head; not evaluated.",signature:"(any+) -> expression",examples:["OverParen(B, C)"]},To:{description:"Action arrow / mapping (`a \\to b`) — opaque typed head.",signature:"(any, any) -> nothing",parameters:[{description:"The left side of the arrow.",sample:"x"},{description:"The right side of the arrow.",sample:"3"}],examples:["ReplaceAll(x^2 + x, To(x, 3))"]},Colon:{description:"Type annotation (`a : b`) — opaque typed head.",signature:"(any, any) -> expression"},Prime:{description:"Derivative or prime notation (`f'`, `f^{(n)}`) — opaque typed head until a derivative library handler runs.",signature:"(T, integer?) -> T where T",parameters:[{description:"The primed expression, often a function.",sample:"f"},{description:"The order of the derivative; by default, 1.",sample:"2"}],examples:["Prime(f)"]}}];











var EFi=17;



var wU=1e3,bdr=10,ydr=3,vdr=10;





















var Sdr=1e4;




















var HT=1e4,e_e=1e4,Tdr=1e5,LFe=1e5,zdr=Si("number | nothing");










var oDi=1e4;

var tjt=16;


var aDi=290;





var Pdr=Object.freeze({kind:"list",elements:"any"});















var ojt=(t,e)=>{let i=t[0];return i===void 0?ye.forResult("value",e.engine._typeResolver):ye.forResult(uDi(i.type,t),e.engine._typeResolver)};
var tIr=new Set(["Pair","Triple","Single","PointList"]);




var ujt=Object.freeze({kind:"broadcastable",elements:"number"});


















var Fce=["integer","rational","real","complex"];













var dIr=[{Matrix:{examples:["Matrix([[1, 2], [3, 4]])"],description:["Return the matrix whose rows are the elements of a list of lists.","The delimiters and the column format change only how the matrix is displayed in LaTeX."],complexity:9e3,lazy:!0,signature:"(matrix, delimiters: string?, format: string?) -> matrix",parameters:[{description:"The rows of the matrix.",sample:"[[1, 2], [3, 4]]"},{description:'The opening and closing delimiters, `"()"` by default; `"[]"` and `"{}"` are the other common choices.',sample:'"[]"'},{description:"The alignment of each column: `<` left, `=` center, `>` right, with `|` or `:` for a vertical rule between columns.",sample:'"=="'}],type:([t],e)=>ye.forResult(t?.type,e.engine._typeResolver),canonical:UIr,evaluate:(t,e)=>t[0].evaluate(e),evaluateAsync:(t,e)=>t[0].evaluateAsync(Ag(e))},Vector:{examples:["Vector(1, 2, 3)"],description:"Return the column vector of the arguments: an n×1 matrix with one argument in each row.",complexity:9e3,lazy:!0,signature:"(any+) -> vector",parameters:[{description:"An element of the vector.",sample:"1"}],type:(t,{engine:e})=>ye.forResult(t.every(i=>ie(i.type,"number"))?Si(`vector<${t.length}>`,e._typeResolver):"list",e._typeResolver),canonical:(t,{engine:e})=>e._fn("Matrix",[e.function("List",t.map(i=>e.function("List",[i])))])}},{Shape:{examples:["Shape([[1, 2, 3], [4, 5, 6]])"],description:"Return the shape tuple of an expression. A ragged list has the axes that its items have in common: `Shape([[1, 2], [3]])` is `(2)`.",complexity:8200,signature:"(value) -> tuple",parameters:[{description:"The tensor, list or string to measure; a scalar has the empty shape `()`.",sample:"[[1, 2, 3], [4, 5, 6]]"}],type:([t],e)=>{if(t===void 0||ie(t.type,"never"))return;let i=cy(t.type);if(!(i===null||i.length===0))return ye.forResult({kind:"tuple",elements:i.map(()=>({type:"integer"}))},e.engine._typeResolver)},canEnumerate:t=>{if(!y(t))return;let e=t.op1;if(e!==void 0){if(e.shape.some(i=>i<0))return!1;if(e.shape.length>0||ie(e.type.type,"number")||Ur(e.type.type))return!0;if(y(e,"List"))return AGe(e)!==void 0?!0:void 0;if(e.isCollection===!0&&e.isIndexedCollection===!1||e.isFiniteCollection===!1)return!1}},evaluate:([t],{engine:e})=>{let i=jse(e,t);if(!(i===void 0||i.some(n=>n<0)))return e.tuple(...i)}},Rank:{examples:["Rank([[1, 2, 3], [4, 5, 6]])"],description:"The length of the shape of the expression. Note this is not the matrix rank (the number of linearly independent rows or columns in the matrix)",complexity:8200,signature:"(value) -> integer",parameters:[{description:"The tensor, list or string whose number of axes is counted; a scalar has rank 0.",sample:"[[1, 2, 3], [4, 5, 6]]"}],sgn:()=>"non-negative",evaluate:([t],{engine:e})=>{let i=jse(e,t);return i===void 0?void 0:e.number(i.length)}},Reshape:{examples:["Reshape([1, 2, 3, 4, 5, 6], (2, 3))"],description:["Return the elements of a tensor or collection, in row-major order, arranged in a target shape.","Too few elements are repeated from the start, extra elements are dropped, and a scalar fills the whole shape."],complexity:8200,signature:"(value, tuple) -> value",parameters:[{description:"The tensor, collection or scalar whose elements are arranged; a string stays unevaluated.",sample:"[1, 2, 3, 4, 5, 6]"},{description:"The extent of each axis of the result.",sample:"(2, 3)"}],type:([t,e],i)=>{let n=qdr(e);if(ie(t.type,"number")){let o=t.structureOf?.();return ye.forResult(rjt(n,o?.kind==="number"?o.tier:t.type),i.engine._typeResolver)}if(!ie(t.type,Pdr))return ye.forResult("value",i.engine._typeResolver);let r=$dr(t.type);return ie(r,"number")?ye.forResult(rjt(n,r),i.engine._typeResolver):ye.forResult("value",i.engine._typeResolver)},evaluate:(t,{engine:e})=>{let i=t[0],n=Y0(e,i);if(n===void 0)return;i=n;let r=[];if(y(t[1]))for(let o of t[1].ops){if(!E(o)||o.im!==0)return;let s=o.re;if(!Number.isInteger(s)||s<0)return;r.push(s)}if(r.length===0){if(i.isNumber)return i;if(ar(i)){let o=vW(e,i);if(!o)return;let s=o.flatten();return s.length>0?Wa(e,s[0],o.holdsFloat):e.Zero}return}if(i.isNumber)return bjt(e,[i],r);if(!dt(i)&&(!ar(i)&&QI(i)&&(i=e.function("List",[...i.each()])),ar(i))){let o=vW(e,i);if(!o)return;if(r.join("x")===i.shape.join("x"))return i;let s=o.flatten().map(a=>Wa(e,a,o.holdsFloat));return bjt(e,s,r)}}},Flatten:{examples:["Flatten([[1, 2], [3, 4]])"],description:"Flatten a tensor or collection into a list.",complexity:8200,signature:"(value, depth: integer | +oo?) -> list",parameters:[{description:"The tensor or collection to flatten; a scalar gives a list of one element.",sample:"[[1, 2], [3, 4]]"},{description:"The number of levels to flatten, a non-negative integer or `oo`; by default, all levels.",sample:"1"}],type:([t,e],i)=>{if(t===void 0)return;let n=e===void 0?1/0:Qo(e),r=n===1/0||n!==void 0&&Number.isInteger(n)&&n>=0?yDi(t.type,n):void 0;return r!==void 0&&r!=="never"?ye.forResult({kind:"list",elements:r},i.engine._typeResolver):qv(t.type)?ye.forResult("list<any>",i.engine._typeResolver):void 0},canEnumerate:t=>{if(!y(t))return;let e=t.op1;if(e!==void 0&&e.isNumber!==!0&&(e.isEnumerableCollection===!1||e.isFiniteCollection===!1))return!1},evaluate:(t,{engine:e})=>{let i=t[0];if(t.length>=2){let n=t[1].isSame(e.PositiveInfinity)?1/0:Gg(t[1]);if(n===null||n<0)return;if(i.isNumber)return e.expr(["List",i]);if(dt(i))return e.expr(["List",i]);if(!QI(i)&&!ar(i))return;let r=Ast(i,n);return r===void 0?void 0:e.function("List",r)}if(i.isNumber)return e.expr(["List",i]);if(dt(i))return e.expr(["List",i]);if(ar(i)){let n=vW(e,i);return n?e.expr(["List",...n.flatten().map(r=>Wa(e,r,n.holdsFloat))]):void 0}if(QI(i)){let n=Ast(i,1/0);return n===void 0?void 0:e.function("List",n)}}},Transpose:{examples:["Transpose([[1, 2, 3], [4, 5, 6]])"],description:"Transpose a matrix or swap two tensor axes.",complexity:8200,signature:"(value, axis1: integer?, axis2: integer?) -> value",parameters:[{description:"The matrix or tensor to transpose; a scalar, a vector or a string is returned as it is.",sample:"[[1, 2, 3], [4, 5, 6]]"},{description:"The first of the two axes to swap, counted from 1; the axes apply only when both are given, and by default they are the last two.",sample:"1"},{description:"The second of the two axes to swap, counted from 1.",sample:"2"}],type:ojt,evaluate:(t,{engine:e})=>{let i=t[0];if(i.isNumber||dt(i))return i;!ar(i)&&QI(i)&&(i=e.function("List",[...i.each()]));let n=Y0(e,i);if(n!==void 0){i=n;{let r=vW(e,i);if(!r)return;let o=r.shape.length;if(o===1)return i;let s=sjt(t,o);if(!s)return;let[a,l]=s;return a===l?i:r.transpose(a,l)?.expression}}}},ConjugateTranspose:{examples:["ConjugateTranspose([[1, 2 + i], [3 - i, 4]])"],description:"Conjugate transpose (Hermitian adjoint) of a matrix or tensor.",complexity:8200,signature:"(value, axis1: integer?, axis2: integer?) -> value",parameters:[{description:"The matrix or tensor; a vector gives the conjugate of each element, and a number its conjugate.",sample:"[[1, 2 + i], [3 - i, 4]]"},{description:"The first of the two axes to swap, counted from 1; the axes apply only when both are given, and by default they are the last two.",sample:"1"},{description:"The second of the two axes to swap, counted from 1.",sample:"2"}],type:ojt,evaluate:(t,{engine:e})=>{let i=t[0];if(i.isNumber)return e.expr(["Conjugate",i]).evaluate();let n=Y0(e,i);if(n!==void 0){if(i=n,eIr(i))return e.expr(["Conjugate",i]).evaluate();{let r=vW(e,i);if(!r)return;let o=r.shape.length;if(o===1){let g=[...i.each()].map(u=>e.expr(["Conjugate",u]).evaluate());return e.expr(["List",...g])}let s=sjt(t,o);if(!s)return;let[a,l]=s;return r.conjugateTranspose(a,l)?.expression}}}},Determinant:NI({examples:["Determinant([[1, 2], [3, 4]])"],description:"Determinant of a square matrix.",complexity:8200,signature:"(matrix) -> number",parameters:[{description:"The square matrix; a matrix that is not square gives an error.",sample:"[[1, 2], [3, 4]]"}],nanBehavior:"reject",type:([t],e)=>{if(t===void 0||ie(t.type,"never"))return;let i=t.type;if(typeof i=="string"||i.kind!=="list"||ie(i.elements,"never"))return;let n=i.dimensions;if(n?.length===2&&n[0]>=0&&n[1]>=0&&n[0]!==n[1])return;let r=Fce.find(o=>ie(i.elements,o));if(r!==void 0)return ye.forResult(ov(r,"ring"),e.engine._typeResolver)},evaluate:(t,{engine:e})=>{let i=pP(e,t[0]);if(i.isNumber)return i;if(ar(i)){let n=gg(e,i);if(!n)return;let r=i.shape;if(r.length===1||r.length>2||r.length===2&&r[0]!==r[1])return e.error("expected-square-matrix",i.toString());if(n.dtype==="expression"){let s=LIr(i,r[0],e);if(s!==void 0)return s}let o=n.determinant();return o===void 0?void 0:q_t(n.field.expression(o))}}}),Det:{examples:["Det([[1, 2], [3, 4]])  // -2"],description:"`Det` is an alias for `Determinant`, which is the preferred name. Determinant of a square matrix.",signature:"(matrix) -> number",parameters:[{description:"The square matrix; a matrix that is not square gives an error.",sample:"[[1, 2], [3, 4]]"}],canonical:(t,{engine:e})=>e.function("Determinant",t)},Inverse:NI({examples:["Inverse([[1, 2], [3, 4]])"],description:"Multiplicative inverse of a square matrix.",complexity:8200,signature:"(matrix) -> matrix",parameters:[{description:"The square matrix; a matrix that is not square gives an error, and a singular matrix leaves the call unevaluated.",sample:"[[1, 2], [3, 4]]"}],type:([t],e)=>i_e(t,"integer",e),evaluate:([t],{engine:e,numericApproximation:i})=>{let n=pP(e,t);if(ar(n)){let r=gg(e,n,{numeric:i});if(!r)return;let o=n.shape;if(o.length===1||o.length>2||o.length===2&&o[0]!==o[1])return e.error("expected-square-matrix",n.toString());let s=o[0],a=i?void 0:tw(n,s,s);if(a){let u=OIr(a);return u===void 0?void 0:e.expr(["List",...u.map(c=>e.expr(["List",...c.map(([d,I])=>e.number([d,I]))]))])}let l=r.inverse();if(l===void 0)return;let g=l.expression;return y(g)?e.function("List",g.ops):g}}}),PseudoInverse:NI({examples:["PseudoInverse([[1, 2], [3, 4], [5, 6]])"],description:"Return the Moore-Penrose pseudoinverse of a matrix: an n×m matrix for an m×n matrix.",complexity:8200,signature:"(matrix) -> matrix",parameters:[{description:"The matrix to invert, of any shape; a rank-deficient matrix stays unevaluated.",sample:"[[1, 2], [3, 4], [5, 6]]"}],type:([t],e)=>aH(t,"field",([i,n])=>[n,i],e),evaluate:([t],{engine:e,numericApproximation:i})=>{let n=t;if(ar(n)){let r=gg(e,n,{numeric:i});return r?r.pseudoInverse()?.expression:void 0}}}),LinearSolve:NI({examples:["LinearSolve([[2, 1], [1, 3]], [3, 5])"],description:"Return the solution x of the linear system A·x = b, of the shape of b.",keywords:["linear system","solve"],complexity:8300,signature:"(matrix, matrix|vector) -> value",parameters:[{description:"The square matrix A of the coefficients; a singular matrix leaves the call unevaluated.",sample:"[[2, 1], [1, 3]]"},{description:"The right-hand side b: a vector with one element for each row of A, or a matrix with one row for each row of A.",sample:"[3, 5]"}],type:([t,e],i)=>{let n=N0(t),r=N0(e);if(n===void 0||r===void 0)return;let o=c3(n.dims);if(o===void 0||r.dims.length>2)return;let s=GU(o,r.dims[0]);if(s===void 0)return;let a=BAe(n.tier,r.tier);return ye.forResult($h(ov(a,"field"),r.dims.length===1?[s]:[s,r.dims[1]]),i.engine._typeResolver)},evaluate:([t,e],{engine:i,numericApproximation:n})=>{let r=t,o=e;if(!ar(r)||!ar(o))return;if(r.shape.length!==2||r.shape[0]!==r.shape[1])return i.error("expected-square-matrix",r.toString());let s=i.function("Inverse",[r]).evaluate({numericApproximation:n});if(ar(s))return i.function("MatrixMultiply",[s,o]).evaluate({numericApproximation:n})}}),AdjugateMatrix:NI({examples:["AdjugateMatrix([[1, 2], [3, 4]])"],description:"Adjugate (classical adjoint) of a square matrix.",complexity:8200,signature:"(matrix) -> matrix",parameters:[{description:"The square matrix; a matrix that is not square leaves the call unevaluated.",sample:"[[1, 2], [3, 4]]"}],type:([t],e)=>aH(t,"ring",i=>{let n=c3(i);return n===void 0?void 0:[n,n]},e),evaluate:(t,{numericApproximation:e})=>{let i=t[0];if(ar(i)){let n=gg(i.engine,i,{numeric:e});return n?n.adjugateMatrix()?.expression:void 0}}}),Trace:NI({examples:["Trace([[1, 2], [3, 4]])"],description:"Return the sum of the diagonal elements of a square matrix, or the tensor of the traces over two axes of a tensor.",complexity:8200,signature:"(number | tensor, axis1: integer?, axis2: integer?) -> number | tensor",parameters:[{description:"The square matrix, or the tensor whose traces over two axes of equal extent are taken; a scalar is its own trace.",sample:"[[1, 2], [3, 4]]"},{description:"The first of the two axes of the trace, counted from 1; the axes apply only when both are given, and by default they are the last two.",sample:"1"},{description:"The second of the two axes of the trace, counted from 1 and different from the first.",sample:"2"}],nanBehavior:["handle","reject","reject"],missingBehavior:"propagate",missingStrip:[0],type:([t],e)=>{if(t===void 0)return;let i=t.type;if(i==="missing")return ye.forResult("number",e.engine._typeResolver);if(typeof i!="string"&&i.kind==="list")return i.dimensions?.length===2?ye.forResult("number",e.engine._typeResolver):void 0;if(ie(i,"number"))return ye.forResult("number",e.engine._typeResolver)},evaluate:(t,{engine:e})=>{let i=Y0(e,t[0]);if(i===void 0)return;let n=pP(e,i);if(n.isNumber)return n;let r=dz(n);if(r?.length===2&&r.includes(0)&&t.length<3)return r[0]===r[1]?e.Zero:e.error("expected-square-matrix",n.toString());if(ar(n)){let o=gg(e,n);if(!o)return;let s=n.shape;if(s.length===1)return e.error("expected-matrix-or-tensor",n.toString());let a=s.length-1,l=s.length;if(t.length>=3&&(a=t[1].re??a,l=t[2].re??l),a<=0||a>s.length)return e.error("invalid-axis",a.toString());if(l<=0||l>s.length)return e.error("invalid-axis",l.toString());if(a===l)return e.error("invalid-axis","axes must be different");if(s[a-1]!==s[l-1])return e.error("expected-square-matrix",n.toString());let g=o.trace(a,l);return g===void 0?void 0:typeof g=="number"?Wa(e,g,o.holdsFloat):typeof g=="boolean"?g?e.True:e.False:"expression"in g?g.expression:Wa(e,g,o.holdsFloat)}}}),Kernel:{examples:["Kernel([[1, 2], [2, 4]])"],description:"Return a basis of the kernel (null space) of a matrix, as a list of vectors; the list is empty when the columns are independent.",complexity:8200,signature:"(value) -> list",parameters:[{description:"The matrix of the linear map; a vector is read as a matrix of one row.",sample:"[[1, 2], [2, 4]]"}],type:([t],e)=>{if(t===void 0||ie(t.type,"never"))return;let i;if(ie(t.type,"number"))i=$h("integer",[1]);else{let n=N0(t);if(n===void 0||n.dims.length>2)return;i=$h(ov(n.tier,"numeric"),[n.dims[n.dims.length-1]])}return ye.forResult({kind:"list",elements:i},e.engine._typeResolver)},evaluate:([t],{engine:e})=>{let i=Y0(e,t);if(i===void 0)return;if(i.isNumber){let g=E(i)?i.isSame(0):i.sgn==="zero"?!0:i.sgn==="positive"||i.sgn==="negative"||i.sgn==="not-zero"?!1:void 0;return g===void 0?void 0:g?e.expr(["List",["List",1]]):e.expr(["List"])}if(!ar(i))return;let n=i.shape;if(n.length>2)return e.error("expected-matrix",i.toString());let r=n.length===1?1:n[0],o=n.length===1?n[0]:n[1],s=tw(i,r,o);if(s){let g=ADi(s);return e.expr(["List",...g.map(u=>e.expr(["List",...u.map(([c,d])=>e.number([c,d]))]))])}let a=IM(i,r,o);if(!a)return;let l=fst(a);return e.expr(["List",...l.map(g=>e.expr(["List",...g.map(u=>e.number(e.chop(u)))]))])}},Dimension:{examples:["Dimension([[1, 2, 3], [4, 5, 6]])"],description:"Return the dimension of a vector space: the number of elements of a vector, matrix or tensor, the product of the dimensions of the two objects of a `Hom`, or the number of basis vectors of a `Kernel` written as the argument.",complexity:8200,signature:"(value) -> integer",parameters:[{description:"The vector, matrix or tensor whose number of elements is returned, a `Hom(V, W)`, whose dimension is the product of the dimensions of V and W, or a `Kernel(M)`, whose dimension is the number of vectors of its basis; a scalar gives 1. A variable that holds the basis of a kernel is a matrix, and gives its number of elements.",sample:"[[1, 2, 3], [4, 5, 6]]"}],sgn:()=>"non-negative",operands:t=>[t[0]!==void 0&&y(t[0],"Kernel")?{kind:"held"}:{kind:"value"}],evaluate:([t],{engine:e,numericApproximation:i})=>{if(y(t,"Kernel")){let o=t.evaluate({numericApproximation:i});return y(o,"List")?e.number(o.ops.length):o.operator==="Error"?o:o.isSame(t)?void 0:e._fn("Dimension",[o])}let n=Y0(e,t);if(n===void 0)return;if(y(t,"Hom")&&t.ops.length>=2){let o=u_e(t.ops[0]),s=u_e(t.ops[1]);if(o!==void 0&&s!==void 0)return e.number(o*s)}let r=u_e(n);if(r!==void 0)return e.number(r)}},Degree:{examples:["Degree(x^3 + 2 * x + 1)"],description:"Degree of an object",complexity:8200,signature:"(value) -> integer",parameters:[{description:"The polynomial, whose total degree is returned; a constant gives 0, and a lone symbol leaves the call unevaluated.",sample:"x^2 + 1"}],sgn:()=>"non-negative",evaluate:([t],{engine:e})=>{let i=t;if(i.isConstant)return e.Zero;if(!(U(i)&&!i.isConstant)&&Pne(i))return e.number(Ff(i))}},Hom:{examples:["Dimension(Hom([1, 2], [3, 4, 5]))"],description:"Hom-set of morphisms between objects",complexity:8200,signature:"(value*) -> value",parameters:[{description:"An object: the first argument is the domain and the second the codomain.",sample:"[1, 2]"}],evaluate:(t,{engine:e})=>e._fn("Hom",t)},MatrixMultiply:NI({examples:["MatrixMultiply([[1, 2], [3, 4]], [[5, 6], [7, 8]])"],description:"Return the matrix product of two matrices, of a matrix and a vector, or of two vectors (their inner product).",complexity:8300,signature:"(matrix|vector, matrix|vector) -> matrix|vector|number",parameters:[{description:"The left factor; its number of columns is the number of rows of the right factor.",sample:"[[1, 2], [3, 4]]"},{description:"The right factor; the product of two vectors is their inner product.",sample:"[[5, 6], [7, 8]]"}],type:([t,e],i)=>{let n=N0(t),r=N0(e);if(n===void 0||r===void 0)return;if(n.dims.length===1&&r.dims.length===1)return GU(n.dims[0],r.dims[0])===void 0?void 0:ye.forResult(ov(BAe(n.tier,r.tier),"ring"),i.engine._typeResolver);let o=cIr(n.dims,r.dims);if(o!==void 0)return ye.forResult($h(ov(BAe(n.tier,r.tier),"ring"),o),i.engine._typeResolver)},canEnumerate:NAe,evaluate:(t,{engine:e})=>{let i=t[0],n=t[1];if(!ar(i)||!ar(n))return;let r=gg(e,i),o=gg(e,n);if(!r||!o)return;let s=i.shape,a=n.shape;if(s.length===1&&a.length===1){if(s[0]!==a[0])return e.error("incompatible-dimensions",`${s[0]} vs ${a[0]}`);let l=s[0];if(l===0)return e.Zero;let g=[];for(let u=0;u<l;u++){let c=r.at(u+1)??e.Zero,d=o.at(u+1)??e.Zero;g.push(Wa(e,c,r.holdsFloat).mul(Wa(e,d,o.holdsFloat)))}return qn(...g).evaluate()}if(s.length===2&&a.length===1){let[l,g]=s;if(g!==a[0])return e.error("incompatible-dimensions",`${g} vs ${a[0]}`);if(g===0)return e.expr(["List",...Array.from({length:l},()=>e.Zero)]);let u=[];for(let c=0;c<l;c++){let d=[];for(let I=0;I<g;I++){let h=r.at(c+1,I+1)??e.Zero,m=o.at(I+1)??e.Zero;d.push(Wa(e,h,r.holdsFloat).mul(Wa(e,m,o.holdsFloat)))}u.push(qn(...d).evaluate())}return e.expr(["List",...u])}if(s.length===1&&a.length===2){let[l,g]=a;if(s[0]!==l)return e.error("incompatible-dimensions",`${s[0]} vs ${l}`);if(l===0)return e.expr(["List",...Array.from({length:g},()=>e.Zero)]);let u=[];for(let c=0;c<g;c++){let d=[];for(let I=0;I<l;I++){let h=r.at(I+1)??e.Zero,m=o.at(I+1,c+1)??e.Zero;d.push(Wa(e,h,r.holdsFloat).mul(Wa(e,m,o.holdsFloat)))}u.push(qn(...d).evaluate())}return e.expr(["List",...u])}if(s.length===2&&a.length===2){let[l,g]=s,[u,c]=a;if(g!==u)return e.error("incompatible-dimensions",`${g} vs ${u}`);let d=g;if(d===0){let h=e.expr(["List",...Array.from({length:c},()=>e.Zero)]);return e.expr(["List",...Array.from({length:l},()=>h)])}let I=[];for(let h=0;h<l;h++){let m=[];for(let p=0;p<c;p++){let f=[];for(let C=0;C<d;C++){let A=r.at(h+1,C+1)??e.Zero,b=o.at(C+1,p+1)??e.Zero;f.push(Wa(e,A,r.holdsFloat).mul(Wa(e,b,o.holdsFloat)))}m.push(qn(...f).evaluate())}I.push(e.expr(["List",...m]))}return e.expr(["List",...I])}}}),Dot:NI({examples:["Dot([1, 2, 3], [4, 5, 6])"],description:"Dot product (vector inner product) or matrix product.",keywords:["dot product","inner product","scalar product"],complexity:8300,signature:"(matrix|vector|tuple|list<tuple>, matrix|vector|tuple|list<tuple>) -> value",parameters:[{description:"The first vector, point or matrix.",sample:"[1, 2, 3]"},{description:"The second vector, point or matrix, whose length matches the inner extent of the first.",sample:"[4, 5, 6]"}],missingBehavior:"propagate",threadsConditionals:!0,canEnumerate:t=>{if(!y(t))return;let e=t.type.type;if(ie(e,"number"))return!1;if(!EFe(e))return NAe(t)},type:([t,e],{derive:i,engine:n})=>{if(!t||!e)return ye.forResult("value",n._typeResolver);let r=ljt(t),o=ljt(e);if([r,o].every(a=>gjt(a)||ie(a.type,"vector")&&!ie(a.type,"matrix")||rIr(a)))return ye.forResult(ajt(r,o,i)??"number",n._typeResolver);if(cjt(r)&&cjt(o)){let a=iIr(r,o,i);if(a!==void 0)return ye.forResult(a,n._typeResolver)}let s=[r,o].map(a=>oIr(a,n));if(s[0]||s[1]){let a=[r,o].map((l,g)=>s[g]?sIr(l):l);if(a.every(l=>l!==void 0&&gjt(l))){let l=ajt(a[0],a[1],i)??"number",g={kind:"list",elements:l},u=[r,o].every((c,d)=>!s[d]||h6e(c.type));return ye.forResult(u?mi({kind:"union",types:[l,g]}):g,n._typeResolver)}}return ye.forResult("value",n._typeResolver)},evaluate:(t,{engine:e,numericApproximation:i,expression:n})=>{if(t.some(g=>Pn(g)))return GS(e,n);let r=gIr(e,t,i);if(r!==void 0)return r;if(Ijt(t))return;let o=g=>Hr(g)||y(g,"List")&&g.ops.every(u=>u.staticShape===void 0);if(t.some(Uee)&&t.every(g=>!Uee(g)||o(g))&&t.some(g=>!o(g)))return e.function("Dot",t.map(g=>y(g,"List")&&Uee(g)?e.function("List",g.ops.map(u=>Pn(u)?e.NaN:u)):g)).evaluate({numericApproximation:i});if(t.some(Uee)){let g=t.map(u=>u.count);return g[0]!==g[1]?e.error("incompatible-dimensions",`${g[0]} vs ${g[1]}`):e.Missing}if(n!==void 0&&t.length===2&&t.every(g=>y(g,"List")&&g.nops===0))return n.type.matches("number")?y(n)&&n.ops.every(g=>g.type.matches("list<number>")&&!g.type.matches("list<never>"))?e.Zero:void 0:e.function("List",[]);let s=nIr(t);if(s!==void 0)return e.function("Add",s.map(([g,u])=>e.function("Multiply",[g,u]))).evaluate({numericApproximation:i});let a=lIr(e,t,i);if(a!==void 0)return a;if(t.some(g=>!Hr(g)&&RNe(g)))return;if(t.some(g=>Hr(g)?uR(g)?.some(u=>Pn(u))===!0:!1)){let g=t.map(u=>Hr(u)?uR(u)?.length:y(u,"List")&&u.ops.every(c=>c.staticShape===void 0)?u.nops:void 0);if(g[0]!==void 0&&g[1]!==void 0)return g[0]!==g[1]?e.error("incompatible-dimensions",`${g[0]} vs ${g[1]}`):e.Missing}let l=[];for(let g of t)if(Hr(g)){if(!y(g)||!SM(g))return;if(g.ops.some(u=>Pn(u))){if(!g.ops.every(u=>Pn(u)||E(u)))return;l.push(e.function("List",g.ops.map(u=>Pn(u)?e.NaN:u)));continue}if(!l6e(g))return;l.push(e.function("List",g.ops))}else l.push(g);return e.function("MatrixMultiply",l).evaluate()}}),HadamardProduct:NI({examples:["HadamardProduct([[1, 2], [3, 4]], [[5, 6], [7, 8]])"],description:"Hadamard (element-wise) product of two vectors or matrices of the same shape.",complexity:8300,signature:"(matrix|vector, matrix|vector) -> matrix|vector",parameters:[{description:"The first vector or matrix.",sample:"[1, 2]"},{description:"The second vector or matrix, of the same shape as the first.",sample:"[3, 4]"}],type:([t,e],i)=>{let n=N0(t),r=N0(e);if(n===void 0||r===void 0||n.dims.length!==r.dims.length||n.dims.length>2)return;let o=[];for(let s=0;s<n.dims.length;s++){let a=GU(n.dims[s],r.dims[s]);if(a===void 0)return;o.push(a)}return ye.forResult($h(ov(BAe(n.tier,r.tier),"ring"),o),i.engine._typeResolver)},canEnumerate:NAe,evaluate:(t,{engine:e})=>{let i=t[0],n=t[1];if(!ar(i)||!ar(n))return;let r=gg(e,i),o=gg(e,n);if(!r||!o)return;let s=i.shape,a=n.shape;return s.length!==a.length||s.some((l,g)=>l!==a[g])?e.error("incompatible-dimensions",`${s.join("x")} vs ${a.join("x")}`):r.multiply(o).expression}}),MatrixRank:{examples:["MatrixRank([[1, 2], [2, 4]])"],description:"Rank of a matrix (number of linearly independent rows/columns).",complexity:8200,signature:"(value) -> integer",parameters:[{description:"The matrix whose independent rows are counted; a vector is read as a matrix of one row.",sample:"[[1, 2], [2, 4]]"}],sgn:()=>"non-negative",evaluate:([t],{engine:e})=>{let i=Y0(e,t);if(i===void 0)return;if(i.isNumber)return e.number(i.isSame(0)?0:1);if(!ar(i))return;let n=i.shape;if(n.length>2)return e.error("expected-matrix",i.toString());let r=n.length===1?1:n[0],o=n.length===1?n[0]:n[1],s=tw(i,r,o);if(s){let{pivotCols:u}=S4(s);return e.number(u.length)}let a=IM(i,r,o);if(a){let u=fst(a).length;return e.number(o-u)}let l=_Ir(i,r,o);if(l!==void 0)return l;if(r!==o||r<2||r>3)return;let g=e.function("Determinant",[i]).evaluate().simplify();if(!g.isSame(0)){let u=e.function("TrigReduce",[g]).evaluate();u.isSame(0)&&(g=u)}if(g.isSame(0))return r===2?e.number(1):void 0;if(E(g))return e.number(r)}},IsSquareMatrix:{examples:["IsSquareMatrix([[1, 2], [3, 4]])"],description:"Whether the value is a square matrix.",complexity:8200,signature:"(value) -> boolean",parameters:[{description:"The value to test; a value that is not a matrix gives `False`.",sample:"[[1, 2], [3, 4]]"}],evaluate:([t],{engine:e})=>{let i=Y0(e,t);if(i===void 0)return;let n=vW(e,i);return n&&n.isSquare?e.True:e.False}},IsSymmetric:{examples:["IsSymmetric([[1, 2], [2, 3]])"],description:"Whether the matrix is symmetric (A equals its transpose).",complexity:8200,signature:"(value) -> boolean",parameters:[{description:"The value to test; a value that is not a square matrix gives `False`.",sample:"[[1, 2], [2, 3]]"}],evaluate:([t],{engine:e})=>{let i=Y0(e,t);if(i===void 0)return;let n=vW(e,i);return n&&n.isSymmetric?e.True:e.False}},IsDiagonal:{examples:["IsDiagonal([[1, 0], [0, 5]])"],description:"Whether the matrix is diagonal (all off-diagonal entries are zero).",complexity:8200,signature:"(value) -> boolean",parameters:[{description:"The value to test; a value that is not a square matrix gives `False`.",sample:"[[1, 0], [0, 5]]"}],evaluate:([t],{engine:e})=>{let i=Y0(e,t);if(i===void 0)return;let n=vW(e,i);return n&&n.isDiagonal?e.True:e.False}},Cross:{examples:["Cross([1, 0, 0], [0, 1, 0])"],description:"Cross product of two 3-vectors.",complexity:8300,signature:"(vector|tuple, vector|tuple) -> vector | tuple",parameters:[{description:"The first vector, of three elements.",sample:"[1, 0, 0]"},{description:"The second vector, of three elements.",sample:"[0, 1, 0]"}],missingBehavior:"propagate",threadsConditionals:!0,type:([t,e],{engine:i})=>ye.forResult(i.type(t!==void 0&&e!==void 0&&njt(t,i)&&njt(e,i)?"tuple<number, number, number>":"vector"),i._typeResolver),canEnumerate:NAe,evaluate:(t,{engine:e,expression:i})=>{if(t.some(f=>Pn(f)))return GS(e,i);if(Ijt(t))return;if(t.some(Uee)){let f=t.map(C=>C.count);return f.some(C=>C!==3)?e.error("incompatible-dimensions",`${f[0]} vs ${f[1]}`):e.function("List",[e.NaN,e.NaN,e.NaN])}let[n,r]=t,o=Hr(n)&&Hr(r)?"Tuple":"List",s=f=>{if(!Hr(f))return f;if(!(!y(f)||!SM(f)||!l6e(f)))return e.function("List",f.ops)},a=s(n),l=s(r);if(a===void 0||l===void 0||!ar(a)||!ar(l))return;let g=gg(e,a),u=gg(e,l);if(!g||!u)return;if(a.shape.length!==1||a.shape[0]!==3||l.shape.length!==1||l.shape[0]!==3)return e.error("incompatible-dimensions","cross product requires two 3-vectors");let c=Wa(e,g.at(1)??e.Zero,g.holdsFloat),d=Wa(e,g.at(2)??e.Zero,g.holdsFloat),I=Wa(e,g.at(3)??e.Zero,g.holdsFloat),h=Wa(e,u.at(1)??e.Zero,u.holdsFloat),m=Wa(e,u.at(2)??e.Zero,u.holdsFloat),p=Wa(e,u.at(3)??e.Zero,u.holdsFloat);return e.function(o,[d.mul(p).sub(I.mul(m)),I.mul(h).sub(c.mul(p)),c.mul(m).sub(d.mul(h))]).evaluate()}},MatrixPower:NI({examples:["MatrixPower([[1, 1], [1, 0]], 10)"],description:"Square matrix raised to a power. Integer powers are the repeated matrix product; a half-integer power (e.g. 1/2) of an exact 2×2 positive-semidefinite matrix is the principal matrix square root.",complexity:8300,signature:"(matrix, real) -> matrix",parameters:[{description:"The square matrix to raise to a power.",sample:"[[1, 1], [1, 0]]"},{description:"The exponent: 0 gives the identity matrix, and a negative integer a power of the inverse.",sample:"10"}],nanBehavior:"reject",type:([t,e],i)=>i_e(t,e===void 0?"any":ie(e.type,zB("integer"))?"non-negative-integer":ie(e.type,"integer")?"integer":"any",i),evaluate:([t,e],{engine:i,numericApproximation:n,expression:r})=>{let o=t,s=dz(o);if(s?.length===2&&s.includes(0)&&s[0]!==s[1])return i.error("expected-square-matrix",o.toString());if(y(o,"MatrixPower")&&E(o.op2)&&o.op2.isExact&&o.op2.isInteger===!0&&o.op2.re>0&&E(e)&&e.isExact&&e.isInteger===!0&&e.re>0)return i.function("MatrixPower",[o.op1,o.op2.mul(e)]);if(!ar(o))return;let a=gg(i,o,{numeric:n});if(!a)return;if(!a.isSquare)return i.error("expected-square-matrix",o.toString());let l=o.shape[0],g=e.re;if(g===void 0)return;if(!Number.isInteger(g)){let I;if(E(e)&&e.isExact){let m=e.denominator?.re,p=e.numerator?.re;m===2&&p!==void 0&&Number.isInteger(p)&&(I=p)}else Number.isInteger(2*g)&&(I=2*g);if(I===void 0||l!==2)return;let h=mjt(o,i);return h===void 0&&n&&r!==void 0&&y(r)&&r.nops===2&&(h=mjt(r.op1.evaluate(),i)),h===void 0?void 0:I===1?n?h.N():h:i.function("MatrixPower",[h,i.number(I)]).evaluate({numericApproximation:n})}if(g===0)return i.function("IdentityMatrix",[i.number(l)]).evaluate();if(Math.abs(g)>1e6)return;let u=(I,h)=>i.function("MatrixMultiply",[I,h]).evaluate(),c,d=o;for(let I=Math.abs(g);I>0;I=Math.floor(I/2))I%2===1&&(c=c===void 0?d:u(c,d)),I>1&&(d=u(d,d));return c=c,g<0?i.function("Inverse",[c]).evaluate({numericApproximation:n}):c}}),MatrixExp:NI({examples:["MatrixExp([[0, 1], [-1, 0]])","MatrixExp(t * [[0, 1], [-1, 0]])","N(MatrixExp([[1, 2, 0], [0, 1, 1], [1, 0, 1]]))"],description:"Matrix exponential e^A of a square matrix: the sum of the series Σ A^k/k!. `Exp` of a matrix is the exponential of each element, not this. The value is exact for a diagonal matrix and for a triangular matrix with equal diagonal entries; and, for a matrix of rational numbers (complex ones included, as 1 + i/2) or an expression times one (e^(tA)), for a 2×2 matrix, a triangular matrix with distinct diagonal entries, and a nilpotent matrix plus a multiple of the identity. Any other matrix of numbers has a value under `N`, computed in machine precision.",complexity:8300,signature:"(matrix) -> matrix",parameters:[{description:"The square matrix; a matrix that is not square gives an error.",sample:"[[0, 1], [-1, 0]]"}],type:([t],e)=>i_e(t,"any",e),evaluate:([t],{engine:e,numericApproximation:i,expression:n})=>{let r=dz(t);if(r?.length===2&&r.includes(0)&&r[0]!==r[1])return e.error("expected-square-matrix",t.toString());if(!ar(t))return;let o=gg(e,t);if(!o)return;if(!o.isSquare)return e.error("expected-square-matrix",t.toString());let s=t.shape[0];if(!i)return fjt(e,t,s)??Cjt(e,t,s,i);if(n!==void 0&&y(n)&&n.nops===1&&ur(n.op1)){let a=n.op1.evaluate();if(ar(a)&&a.shape.length===2&&a.shape[0]===s&&a.shape[1]===s){let l=fjt(e,a,s);if(l!==void 0)return l.N()}}return Cjt(e,t,s,i)}}),CharacteristicPolynomial:NI({examples:["CharacteristicPolynomial([[2, 1], [1, 2]], x)"],description:"Characteristic polynomial det(x·I − A) of a square matrix (monic).",complexity:8700,signature:"(matrix, variable: any?) -> expression",parameters:[{description:"The square matrix.",sample:"[[2, 1], [1, 2]]"},{description:"The variable of the polynomial; by default, `x`.",sample:"t"}],type:([t,e],i)=>{if(e!==void 0&&e.type!=="unknown"&&!(ie(e.type,"number")&&!ie(e.type,"never")))return;let n=N0(t);if(n!==void 0&&c3(n.dims)!==void 0)return ye.forResult("number",i.engine._typeResolver)},evaluate:([t,e],{engine:i})=>{let n=t;if(!ar(n))return;let r=gg(i,n);if(!r)return;if(!r.isSquare)return i.error("expected-square-matrix",n.toString());let o=e&&U(e)?e:i.symbol("x"),s=n.shape[0],a=[];for(let u=0;u<s;u++){let c=[];for(let d=0;d<s;d++){let I=Wa(i,r.at(u+1,d+1)??i.Zero,r.holdsFloat);c.push(u===d?o.sub(I):I.neg())}a.push(i.function("List",c))}if(!o.type.isUnknown&&!o.type.matches("number"))return i.function("Determinant",[i.function("List",a)]).evaluate();let l=vW(i,i.function("List",a)),g=l?.determinant();return g===void 0?void 0:q_t(l.field.expression(g))}}),RowReduce:NI({examples:["RowReduce([[1, 2, 3], [4, 5, 6]])"],description:"Return the reduced row echelon form (RREF) of a matrix.",complexity:8200,signature:"(matrix) -> matrix",parameters:[{description:"The matrix to reduce, of any shape; exact entries give an exact result.",sample:"[[1, 2, 3], [4, 5, 6]]"}],type:([t],e)=>aH(t,"numeric",i=>i,e),evaluate:([t],{engine:e})=>{let i=t;if(!ar(i))return;let n=i.shape;if(n.length!==2)return e.error("expected-matrix",i.toString());let r=tw(i,n[0],n[1]);if(r){let{matrix:a}=S4(r);return e.expr(["List",...a.map(l=>e.expr(["List",...l.map(([g,u])=>e.number([g,u]))]))])}let o=IM(i,n[0],n[1]);if(!o)return;let{matrix:s}=CDi(o);return e.expr(["List",...s.map(a=>e.expr(["List",...a.map(l=>e.number(e.chop(l)))]))])}}),Diagonal:{examples:["Diagonal([[1, 2], [3, 4]])","Diagonal([1, 2, 3])"],description:"Extract a matrix diagonal or build a diagonal matrix.",complexity:8200,signature:"(value) -> value",parameters:[{description:"A matrix, whose diagonal is returned, or a vector, which gives the diagonal matrix of its elements; a number is returned as is.",sample:"[1, 2, 3]"}],type:([t],e)=>{if(t===void 0||ie(t.type,"never"))return;if(ie(t.type,"number"))return ye.forResult(t.type,e.engine._typeResolver);let i=N0(t);if(i===void 0)return;let n=ov(i.tier,"copy"),{dims:r}=i;if(r.length===1){let a=r[0];return a<0||a*a>HT?void 0:ye.forResult($h(n,[a,a]),e.engine._typeResolver)}if(r.length!==2)return;let[o,s]=r;return ye.forResult($h(n,[o>=0&&s>=0?Math.min(o,s):-1]),e.engine._typeResolver)},evaluate:(t,{engine:e})=>{let i=Y0(e,t[0]);if(i!==void 0){if(i.isNumber)return i;if(ar(i)){let n=gg(e,i);if(!n)return;let r=i.shape;if(r.length===1){let o=r[0];if(o*o>HT)return xAe(e,o,o,["Multiply",["KroneckerDelta","i","j"],["At",i,"i"]]);let s=[],a=[...i.each()];for(let l=0;l<o;l++){let g=[];for(let u=0;u<o;u++)g.push(l===u?a[l]:e.Zero);s.push(e.expr(["List",...g]))}return e.expr(["List",...s])}if(r.length===2){let[o,s]=r,a=Math.min(o,s),l=[];for(let g=0;g<a;g++)l.push(Wa(e,n.at(g+1,g+1)??e.Zero,n.holdsFloat));return e.expr(["List",...l])}return e.error("expected-square-matrix",i.toString())}}}},IdentityMatrix:{examples:["IdentityMatrix(3)"],description:"n-by-n identity matrix.",complexity:8100,signature:"(integer) -> matrix",parameters:[{description:"The number of rows and columns, at least 1.",sample:"3"}],type:([t],e)=>{let i=Qee(t);return r_e(i,i,e)},evaluate:(t,{engine:e})=>{let i=t[0];if(!E(i))return;let n=i.re;if(n===void 0||!Number.isSafeInteger(n)||n<1)return e.error("expected-positive-integer",i.toString());if(n*n>HT)return xAe(e,n,n,["KroneckerDelta","i","j"]);let r=[];for(let o=0;o<n;o++){let s=[];for(let a=0;a<n;a++)s.push(o===a?e.One:e.Zero);r.push(e.expr(["List",...s]))}return e.expr(["List",...r])}},ZeroMatrix:{examples:["ZeroMatrix(2, 3)"],description:"Return a matrix of the given size whose every element is 0.",complexity:8100,signature:"(rows: integer, columns: integer?) -> matrix",parameters:{rows:{description:"The number of rows, at least 1; a symbol with no value leaves the call unevaluated.",sample:"2"},columns:{description:"The number of columns, at least 1; `rows` by default.",sample:"3"}},type:([t,e],i)=>{let n=Qee(t),r=e===void 0?n:Qee(e);return r_e(n,r,i)},evaluate:(t,{engine:e})=>{let i=t[0];if(t.some(s=>!E(s)))return;let n=i.re;if(n===void 0||!Number.isSafeInteger(n)||n<1)return e.error("expected-positive-integer",i.toString());let r=n;if(t.length>1){let s=t[1];if(r=s.re??n,!Number.isSafeInteger(r)||r<1)return e.error("expected-positive-integer",s.toString())}if(n*r>HT)return xAe(e,n,r,0);let o=[];for(let s=0;s<n;s++){let a=[];for(let l=0;l<r;l++)a.push(e.Zero);o.push(e.expr(["List",...a]))}return e.expr(["List",...o])}},Fill:{examples:["Fill(7, 3)","Fill(7, 2, 3)"],description:"List or tensor with each element equal to a value. Each operand after the value is the length of one axis.",complexity:8100,invokes:!1,signature:"(value: any, integer+) -> list",parameters:[{description:"The value of each element.",sample:"7"},{description:"The length of one axis: one length gives a list, two give a matrix, and a length of 0 gives an empty list.",sample:"3"}],type:([t,...e],i)=>o_e(Hwe([F1(t)]),e,i),evaluate:([t,...e],{engine:i})=>s_e(i,e,t)},Zeros:{examples:["Zeros(3)","Zeros(2, 3)"],description:"Return a list, or a tensor of any rank, whose every element is 0. Each argument is the length of one axis.",complexity:8100,signature:"(integer+) -> list",parameters:[{description:"The length of one axis; 0 or a negative length gives an empty axis.",sample:"3"}],type:(t,e)=>o_e("integer",t,e),evaluate:(t,{engine:e})=>s_e(e,t,e.Zero)},Ones:{examples:["Ones(3)","Ones(2, 3)"],description:"Return a list, or a tensor of any rank, whose every element is 1. Each argument is the length of one axis.",complexity:8100,signature:"(integer+) -> list",parameters:[{description:"The length of one axis; 0 or a negative length gives an empty axis.",sample:"3"}],type:(t,e)=>o_e("integer",t,e),evaluate:(t,{engine:e})=>s_e(e,t,e.One)},OnesMatrix:{examples:["OnesMatrix(2, 3)"],description:"Return a matrix of the given size whose every element is 1.",complexity:8100,signature:"(rows: integer, columns: integer?) -> matrix",parameters:{rows:{description:"The number of rows, at least 1; a symbol with no value leaves the call unevaluated.",sample:"2"},columns:{description:"The number of columns, at least 1; `rows` by default.",sample:"3"}},type:([t,e],i)=>{let n=Qee(t),r=e===void 0?n:Qee(e);return r_e(n,r,i)},evaluate:(t,{engine:e})=>{let i=t[0];if(t.some(s=>!E(s)))return;let n=i.re;if(n===void 0||!Number.isSafeInteger(n)||n<1)return e.error("expected-positive-integer",i.toString());let r=n;if(t.length>1){let s=t[1];if(r=s.re??n,!Number.isSafeInteger(r)||r<1)return e.error("expected-positive-integer",s.toString())}if(n*r>HT)return xAe(e,n,r,1);let o=[];for(let s=0;s<n;s++){let a=[];for(let l=0;l<r;l++)a.push(e.One);o.push(e.expr(["List",...a]))}return e.expr(["List",...o])}},Norm:NI({examples:["Norm([3, 4])","Norm([3, 4], 1)"],description:"Return the norm of a vector, a matrix or a point, or the absolute value of a number.",complexity:8200,signature:"(number | tensor | tuple | list<tuple>, real | +oo | string?) -> real | +oo | nan",parameters:[{description:"The vector, matrix, point or number to measure; a list of points gives the norm of each point.",sample:"[3, 4]"},{description:'The order p, by default 2 for a vector and `"Frobenius"` for a matrix: a positive real or `+oo` for a vector; 1, 2, `+oo` (or `"Infinity"`) or `"Frobenius"` for a matrix, and another order leaves a matrix norm unevaluated.',sample:"1"}],nanBehavior:["handle","reject"],missingBehavior:"propagate",missingStrip:[0],threadsConditionals:[0],requires:([,t])=>{if(t!==void 0){if(dt(t))return t.string==="Frobenius"||t.string==="Infinity";if(E(t)&&t.type.matches("real | +oo"))return(t.re??0)>0}},type:([t],{engine:e})=>{if(t!==void 0){if(hFe([t]))return ye.forResult("error",e._typeResolver);if(Vce(t,e))return ye.forResult(ejt(Qdr(t,e)),e._typeResolver);if(cst(t,e))return ye.forResult(h6e(t.type)?Si("number | list<number>"):{kind:"list",elements:"number"},e._typeResolver);if(Ige(t.type))return ye.forResult({kind:"list",elements:"number"},e._typeResolver);if(t.structureOf?.()?.kind==="list-literal")return ye.forResult(ejt(gDi(yyt(t)??[])),e._typeResolver)}},evaluate:(t,{engine:e,numericApproximation:i,expression:n})=>{let r=Y0(e,t[0]);if(r===void 0)return;let o=t.length>1?t[1]:void 0,s=2,a=!1;if(o){let d=dt(o)?o.string:void 0,I=U(o)?o.symbol:void 0,h;if(d==="Infinity"||I==="Infinity"||o.re===1/0?h="infinity":d==="Frobenius"?h=2:o.re!==void 0&&(h=o.re),h===void 0||typeof h=="number"&&!(h>0))return;s=h,a=h===2&&d!=="Frobenius"}if(r.isNumber)return e.expr(["Abs",r]).evaluate({numericApproximation:i});let l=d=>{if(d.length===0)return e.Zero;if(!(s==="infinity"||typeof s=="number"&&s>0))return;let I=p=>!dt(p)&&!yo(p)&&p.isCollection,h=!1;for(let p of d)if(!I(p)){if(Pn(p)){h=!0;continue}if(Rh(p,"number")==="refute")return e.typeError("number",p.type,p)}if(h)return e.Missing;let m=ec(e,d);if(m!==void 0)return m;for(let p of d)if(I(p)&&!Hr(p)&&p.isFiniteCollection===!0&&p.count===0)return e.function("List",[]);if(t_e(d))return e.PositiveInfinity;if(s===1)return LR(d.map(p=>e.expr(["Abs",p]).evaluate())).evaluate({numericApproximation:i});if(s===2){let p=Wne(e,d,2,i);if(p!==void 0)return p;let f=LR(d.map(C=>{let A=e.expr(["Abs",C]).evaluate();return e.function("Power",[A,e.number(2)]).evaluate()}));return e.expr(["Sqrt",f]).evaluate({numericApproximation:i})}if(s==="infinity"){let p=A=>I(A)&&!Hr(A);if(d.some(p)){let A=[],b=0;for(let G of d){if(!p(G)){A.push(void 0);continue}let w=G.isFiniteCollection===!0&&G.isIndexedCollection===!0?G.count:void 0;if(w===void 0||w>e_e)return;let x=[...G.each()];if(x.length!==w)return;b=w,A.push(x)}let v=[];for(let G=0;G<b;G++){let w=l(d.map((x,N)=>{let S=A[N];return S===void 0?x:S[G]}));if(w===void 0)return;if(y(w,"Error"))return w;v.push(w)}return e.function("List",v)}let f=d.map(A=>e.expr(["Abs",A]).evaluate());if(f.some(A=>A.isCollection))return;if(f.some(A=>E(A)&&A.isNaN===!0))return e.NaN;let C=e.Zero;for(let A of f){if(!E(A)&&!A.isConstant)return;let b=ef(A,C);if(b===void 0)return;b>0&&(C=A)}return i?C.N():C}if(typeof s=="number"&&s>0){let p=s,f=Wne(e,d,p,!0);if(f!==void 0)return f;let C=LR(d.map(A=>{let b=e.expr(["Abs",A]).evaluate();return e.expr(["Power",b,p]).evaluate()}));return Number.isInteger(p)?e.expr(["Root",C,p]).N():e.expr(["Power",C,e.expr(["Divide",1,p])]).N()}};if(y(r,"Tuple"))return l(r.ops);if(y(r,"List")&&r.nops<=e_e&&r.ops.some(d=>!Hr(d))&&r.ops.some(d=>!Pn(d))&&r.ops.every(IDi)){let d=[];for(let I of r.ops){if(Pn(I)){d.push(e.Missing);continue}let h=y(I,"Tuple")?l(I.ops):e.function("Norm",[I,...t.slice(1)]).evaluate({numericApproximation:i});if(h===void 0)return;if(y(h,"Error"))return h;d.push(h)}return e.function("List",d)}if(RNe(r)){let d=$n(r)?r.count:void 0;if(d===void 0||d>e_e)return;let I=[];for(let h of r.each()){if(!y(h,"Tuple"))return;let m=l(h.ops);if(m===void 0)return;I.push(m)}return e.function("List",I)}if(r.isFiniteCollection===!0&&r.count===0){let d=y(n)&&n.nops===t.length?n.ops[0]:void 0;if(d!==void 0){let I=Ua(d);if(!Vce(I,e)&&(cst(I,e)||Ige(I.type)))return e.function("List",[])}return e.Zero}let g=dz(r);if(g!==null&&g.length>=2&&g.includes(0)&&(s==="infinity"||typeof s=="number"&&s>0))return e.Zero;if(!ar(r)&&r.isFiniteCollection===!0){if(r.count===void 0||r.count>Tdr)return;let d=[];for(let m of r.each())d.push(m);if(d.length!==r.count)return;let I=m=>dt(m)||yo(m)||!m.isCollection;if(d.every(I))return l(d);if(!d.every(m=>m.isCollection))return;let h=e.function("List",d.map(m=>m.evaluate()));if(!ar(h)){if(!y(h))return;let m=h.ops[0];if(!y(m,"List"))return;let p=m.nops,f=[];for(let C of h.ops){if(!y(C,"List")||C.nops!==p||!C.ops.every(I))return;f.push(...C.ops)}if(!f.some(C=>Pn(C))||s!==1&&s!==2&&s!=="infinity")return;for(let C of f)if(!Pn(C)&&Rh(C,"number")==="refute")return e.typeError("number",C.type,C);return e.Missing}return e.function("Norm",[h,...t.slice(1)]).evaluate({numericApproximation:i})}if(!ar(r))return;let u=gg(e,r);if(!u)return;let c=r.shape;if(c.length===1){let d=[],I=c[0];for(let h=0;h<I;h++){let m=u.at(h+1);d.push(m!==void 0?Wa(e,m,u.holdsFloat):e.Zero)}return l(d)}if(c.length===2){let[d,I]=c;if(s!==1&&s!==2&&s!=="infinity")return;let h=[];for(let p=0;p<d;p++)for(let f=0;f<I;f++){let C=u.at(p+1,f+1);h.push(C!==void 0?Wa(e,C,u.holdsFloat):e.Zero)}if(t_e(h))return e.PositiveInfinity;if(s===2&&a)return _dr(e,h,d,I,l,i);if(s===2){let p=Wne(e,h,2,i);if(p!==void 0)return p;let f=e.Zero;for(let C of h){let A=e.expr(["Abs",C]).evaluate();f=f.add(A.mul(A))}return e.expr(["Sqrt",f]).evaluate({numericApproximation:i})}let m=[];if(s===1)for(let p=0;p<I;p++)m.push(Array.from({length:d},(f,C)=>C*I+p));else for(let p=0;p<d;p++)m.push(Array.from({length:I},(f,C)=>p*I+C));return Odr(e,h,m,i)}if(s===2){let d=u.flatten().map(m=>m!==void 0?Wa(e,m,u.holdsFloat):e.Zero);if(t_e(d))return e.PositiveInfinity;let I=Wne(e,d,2,i);if(I!==void 0)return I;let h=e.Zero;for(let m of d){let p=e.expr(["Abs",m]).evaluate();h=h.add(p.mul(p))}return e.expr(["Sqrt",h]).evaluate({numericApproximation:i})}}}),Eigenvalues:NI({examples:["Eigenvalues([[2, 1], [1, 2]])"],description:"Eigenvalues of a square matrix.",complexity:8500,signature:"(matrix) -> list",parameters:[{description:"The square matrix.",sample:"[[2, 1], [1, 2]]"}],type:([t],e)=>aH(t,"numeric",i=>{let n=c3(i);return n===void 0?void 0:[n]},e),canEnumerate:Mf,evaluate:(t,{engine:e,numericApproximation:i})=>{let n=t[0];if(!ar(n))return;let r=gg(e,n);if(!r)return;let o=n.shape;if(o.length!==2||o[0]!==o[1])return e.error("expected-square-matrix",n.toString());let s=o[0];if(s===1){let l=r.at(1,1);return e.expr(["List",l!==void 0?Wa(e,l,r.holdsFloat):e.Zero])}if(NIr(n,s)){let l=[];for(let g=0;g<s;g++){let u=r.at(g+1,g+1);l.push(u!==void 0?Wa(e,u,r.holdsFloat):e.Zero)}return e.expr(["List",...l])}if(s===2){let l=dS(n,1,1,e),g=dS(n,1,2,e),u=dS(n,2,1,e),c=dS(n,2,2,e),d=l.add(c),I=l.mul(c).sub(g.mul(u)),h=d.mul(d).sub(I.mul(e.number(4))),m=e.expr(["Sqrt",h]).evaluate(),p=e.function("Divide",[e.function("Add",[d,m]),e.number(2)]).evaluate(),f=e.function("Divide",[e.function("Subtract",[d,m]),e.number(2)]).evaluate(),C=e.expr(["List",p,f]);return i?C.N():C}if(s===3){let l=SIr(n,e);return i?l?.N():l}let a=WIr(n,s,e);return i?a?.N():a}}),Eigenvectors:NI({examples:["Eigenvectors([[2, 1], [1, 2]])"],description:"Eigenvectors of a square matrix.",complexity:8600,signature:"(matrix) -> list",parameters:[{description:"The square matrix.",sample:"[[2, 1], [1, 2]]"}],type:([t],e)=>aH(t,"numeric",i=>{let n=c3(i);return n===void 0?void 0:[n,n]},e),canEnumerate:Mf,evaluate:(t,{engine:e})=>{let i=t[0];if(!ar(i))return;let n=i.shape;if(n.length!==2||n[0]!==n[1])return e.error("expected-square-matrix",i.toString());let r=n[0],o=e.expr(["Eigenvalues",i]).evaluate();if(o.operator!=="List"||!y(o)||o.ops.length===0)return;let s=o.ops,a=[];for(let l=0;l<s.length;l++){let g=s[l],u=0;for(let d=0;d<l;d++)XIr(s[d],g)&&(u+=1);let c=HIr(i,g,r,e,u);if(c)a.push(c);else return}return e.expr(["List",...a])}}),Eigen:NI({examples:["Eigen([[2, 1], [1, 2]])"],description:"Eigenvalue-eigenvector decomposition of a square matrix.",complexity:8700,signature:"(matrix) -> tuple",parameters:[{description:"The square matrix.",sample:"[[2, 1], [1, 2]]"}],type:([t],e)=>{let i=N0(t);if(i===void 0)return;let n=c3(i.dims);if(n===void 0)return;let r=ov(i.tier,"numeric");return ye.forResult({kind:"tuple",elements:[{type:$h(r,[n])},{type:$h(r,[n,n])}]},e.engine._typeResolver)},canEnumerate:Mf,evaluate:(t,{engine:e})=>{let i=t[0];if(!ar(i))return;let n=i.shape;if(n.length!==2||n[0]!==n[1])return e.error("expected-square-matrix",i.toString());let r=e.expr(["Eigenvalues",i]).evaluate(),o=e.expr(["Eigenvectors",i]).evaluate();if(r.operator==="Error")return r;if(o.operator==="Error")return o;if(!(r.operator==="Eigenvalues"||o.operator==="Eigenvectors"))return e.expr(["Tuple",r,o])}}),LUDecomposition:NI({examples:["LUDecomposition([[4, 3], [2, 1]])"],description:"Return the LU decomposition of a square matrix A: the tuple (P, L, U) with P·A = L·U, where P is a permutation matrix, L is lower triangular with ones on its diagonal and U is upper triangular.",complexity:8600,signature:"(matrix) -> tuple",parameters:[{description:"The square matrix to decompose.",sample:"[[4, 3], [2, 1]]"}],type:([t],e)=>{let i=N0(t);if(i===void 0)return;let n=c3(i.dims);if(n===void 0)return;let r=n_e(t)?"rational":ov(i.tier,"numeric");return ye.forResult({kind:"tuple",elements:[{type:$h("integer",[n,n])},{type:$h(r,[n,n])},{type:$h(r,[n,n])}]},e.engine._typeResolver)},canEnumerate:Mf,evaluate:(t,{engine:e,numericApproximation:i})=>{let n=t[0];if(!ar(n))return;let r=n.shape;if(r.length!==2||r[0]!==r[1])return e.error("expected-square-matrix",n.toString());let o=r[0],s=i||Wv(n)?IIr(n,o,e):fIr(n,o,e);if(!s)return;let{P:a,L:l,U:g}=s;return e.expr(["Tuple",a,l,g])}}),QRDecomposition:NI({examples:["QRDecomposition([[0, 1], [1, 1]])"],description:"Return the QR decomposition of an m×n matrix A: the tuple (Q, R) with A = Q·R, where Q is an m×m orthogonal matrix and R is an m×n upper triangular matrix.",complexity:8600,signature:"(matrix) -> tuple",parameters:[{description:"The matrix to decompose, of any shape.",sample:"[[1, 2], [3, 4], [5, 6]]"}],type:([t],e)=>{let i=N0(t);if(i===void 0||i.dims.length!==2)return;let[n,r]=i.dims,o=n_e(t)?"real":ov(i.tier,"numeric");return ye.forResult({kind:"tuple",elements:[{type:$h(o,[n,n])},{type:$h(o,[n,r])}]},e.engine._typeResolver)},canEnumerate:Mf,evaluate:(t,{engine:e,numericApproximation:i})=>{let n=t[0];if(!ar(n))return;let r=n.shape;if(r.length!==2)return e.error("expected-matrix",n.toString());let[o,s]=r,a=i||Wv(n)?hIr(n,o,s,e):CIr(n,o,s,e);if(!a)return;let{Q:l,R:g}=a;return e.expr(["Tuple",l,g])}}),CholeskyDecomposition:NI({examples:["CholeskyDecomposition([[4, 2], [2, 5]])"],description:"Cholesky decomposition of a positive-definite matrix.",complexity:8600,signature:"(matrix) -> matrix",parameters:[{description:"The symmetric positive-definite matrix; another matrix gives an error.",sample:"[[4, 2], [2, 5]]"}],type:([t],e)=>{let i=o=>{let s=c3(o);return s===void 0?void 0:[s,s]};if(!n_e(t))return aH(t,"numeric",i,e);let n=N0(t);if(n===void 0||n.dims.length!==2)return;let r=i(n.dims);if(r!==void 0)return ye.forResult($h("real",r),e.engine._typeResolver)},evaluate:(t,{engine:e,numericApproximation:i})=>{let n=t[0];if(!ar(n))return;let r=n.shape;if(r.length!==2||r[0]!==r[1])return e.error("expected-square-matrix",n.toString());let o=r[0];return i||Wv(n)?mIr(n,o,e):AIr(n,o,e)}}),SVD:NI({examples:["N(SVD([[3, 0], [0, 4]]))"],description:"Return the singular value decomposition of an m×n matrix A, computed in machine precision: the tuple (U, S, V) with A = U·S·Vᵀ, where U and V are orthogonal and S is diagonal.",complexity:8700,signature:"(matrix) -> tuple",parameters:[{description:"The matrix to decompose, of any shape; a matrix of exact entries stays unevaluated outside `N`.",sample:"[[3, 0], [0, 4]]"}],type:([t],e)=>{let i=N0(t);if(i===void 0||i.dims.length!==2)return;let[n,r]=i.dims,o=ov(i.tier,"numeric");return ye.forResult({kind:"tuple",elements:[{type:$h(o,[n,n])},{type:$h(o,[n,r])},{type:$h(o,[r,r])}]},e.engine._typeResolver)},canEnumerate:Mf,evaluate:(t,{engine:e,numericApproximation:i})=>{let n=t[0];if(!ar(n))return;let r=n.shape;if(r.length!==2)return e.error("expected-matrix",n.toString());let[o,s]=r,a=(i||Wv(n)?hjt(n,o,s,e):void 0)??yIr(n,o,s,e,i);if(!a)return;let{U:l,S:g,V:u}=a;return e.expr(["Tuple",l,g,u])}}),SingularValues:NI({examples:["SingularValues([[3, 0], [0, 4]])"],description:"The singular values of a matrix, sorted in descending order (including any zero values). Exact for a matrix whose Gram matrix A^T·A (or A·A^T) is at most 2×2 with exact rational entries; numeric otherwise.",complexity:8700,signature:"(matrix) -> list",parameters:[{description:"The matrix of any shape; an m×n matrix has min(m, n) singular values.",sample:"[[3, 0], [0, 4]]"}],type:([t],e)=>aH(t,"numeric",([i,n])=>[i>=0&&n>=0?Math.min(i,n):-1],e),canEnumerate:Mf,evaluate:(t,{engine:e,numericApproximation:i})=>{let n=t[0];if(!ar(n))return;let r=n.shape;if(r.length!==2)return e.error("expected-matrix",n.toString());let[o,s]=r,a=GIr(n,o,s,e);if(a!==void 0)return i?a.N():a;if(i){let c=jIr(n,o,s);if(c!==void 0){let d=pDi(c,o,s,e);if(d!==void 0){let I=d.N();if(!y(I,"List")||I.ops.every(h=>h.isFinite===!0))return I}}}let l=i||Wv(n)?hjt(n,o,s,e):void 0;if(!l)return bIr(n,o,s,e,i);let g=l.singularValues.slice().sort((c,d)=>d-c).slice(0,Math.min(o,s)),u=Wv(n);return e.expr(["List",...g.map(c=>bme(e,c,0,u))])}})}];














var vIr=8;
















var RIr=16;


















var EIr=400,JIr=4,g_e=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71];











var PIr=Si("number | boolean | string | tuple | set | dictionary | record | function | missing | nothing");




var $ee=Bv([$V],Kp),qee=[{description:"The bound variable, or an `Element` clause that gives it a domain; over a finite domain the quantifier tests each value, otherwise it stays unevaluated unless the predicate decides it.",sample:"x in [1, 2, 3]"},{description:"The predicate on the bound variable.",sample:"x > 0"}];




var yjt=(t,e)=>Zyt(e)?t.False:void 0,vjt=(t,e)=>Se(e)==="True"?t.True:void 0,Zjt=(t,e)=>Zyt(e)?t.True:void 0,wjt=(t,e)=>Se(e)==="True"?t.False:void 0,Gjt=(t,e,i)=>i===0&&Zyt(e)||i===1&&Se(e)==="True"?t.True:void 0;



var $Ir={True:{description:"The boolean truth value true.",wikidata:"Q16751793",type:"boolean",isConstant:!0},False:{description:"The boolean truth value false.",wikidata:"Q5432619",type:"boolean",isConstant:!0},And:{type:(t,e)=>ye.forResult(SAe("And",t),e.engine._typeResolver),description:"Logical conjunction (AND): true when all operands are true. Short-circuits: operands are evaluated left to right and evaluation stops at the first `False`.",wikidata:"Q191081",lazy:!0,complexity:1e4,signature:"(broadcastable<boolean>+) -> boolean",missingBehavior:"handle",invokes:!1,commutativeMatch:!0,eq:(t,e,i)=>Zzt("And",t,e,i),selectsOperands:!0,canonical:tte("And",!0),evaluate:ite("And",yjt,cnt),evaluateAsync:nte("And",yjt,cnt)},Or:{type:(t,e)=>ye.forResult(SAe("Or",t),e.engine._typeResolver),description:"Logical disjunction (OR): true when at least one operand is true. Short-circuits: operands are evaluated left to right and evaluation stops at the first `True`.",wikidata:"Q1651704",lazy:!0,complexity:1e4,signature:"(broadcastable<boolean>+) -> boolean",missingBehavior:"handle",invokes:!1,commutativeMatch:!0,eq:(t,e,i)=>Zzt("Or",t,e,i),selectsOperands:!0,canonical:tte("Or",!0),evaluate:ite("Or",vjt,dnt),evaluateAsync:nte("Or",vjt,dnt)},Not:{type:(t,e)=>ye.forResult(SAe("Not",t),e.engine._typeResolver),description:"Logical negation (NOT).",wikidata:"Q190558",involution:!0,complexity:10100,signature:"(broadcastable<boolean>) -> boolean",missingBehavior:"handle",evaluate:dWi},Equivalent:{examples:["Equivalent(True, False)","Equivalent(p, p)"],type:(t,e)=>ye.forResult("boolean",e.engine._typeResolver),description:"Logical equivalence (if and only if): true when both operands have the same truth value.",wikidata:"Q220433",complexity:10200,signature:"(broadcastable<boolean>, broadcastable<boolean>) -> boolean",parameters:[{description:"The first proposition.",sample:"x > 0"},{description:"The second proposition.",sample:"x >= 1"}],missingBehavior:"handle",canonical:(t,{engine:e})=>{let i=Se(t[0]),n=Se(t[1]);return i==="True"&&n==="True"||i==="False"&&n==="False"?e.True:i==="True"&&n==="False"||i==="False"&&n==="True"?e.False:e._fn("Equivalent",t)},evaluate:IWi},Implies:{examples:["Implies(True, False)","Implies(False, x)"],type:(t,e)=>ye.forResult("boolean",e.engine._typeResolver),description:"Logical implication: false only when the antecedent is true and the consequent is false. Short-circuits: a `False` antecedent decides (`True`) without evaluating the consequent.",wikidata:"Q7881229",missingBehavior:"handle",lazy:!0,invokes:!1,complexity:10200,signature:"(antecedent: broadcastable<boolean>, consequent: broadcastable<boolean>) -> boolean",parameters:{antecedent:{description:"The condition; when it is `False`, the result is `True` and the consequent is not evaluated.",sample:"x > 1"},consequent:{description:"The proposition that must hold when the antecedent does.",sample:"x > 0"}},selectsOperands:!0,canonical:tte("Implies",!1),evaluate:ite("Implies",Gjt,Int),evaluateAsync:nte("Implies",Gjt,Int)},Xor:{examples:["Xor(True, False)","Xor(True, False, True)"],type:(t,e)=>ye.forResult(SAe("Xor",t),e.engine._typeResolver),description:"Exclusive or: true when an odd number of operands are true",wikidata:"Q498186",associative:!0,commutative:!0,complexity:10200,signature:"(broadcastable<boolean>+) -> boolean",parameters:[{description:"A proposition; an absent operand reads as `False`.",sample:"x > 0"}],missingBehavior:"handle",evaluate:hWi},Nand:{examples:["Nand(True, True)","Nand(True, False)"],type:(t,e)=>ye.forResult("boolean",e.engine._typeResolver),description:"Logical NAND: the negation of AND (n-ary). Short-circuits: operands are evaluated left to right and evaluation stops at the first `False`.",wikidata:"Q3874243",missingBehavior:"handle",lazy:!0,invokes:!1,complexity:10200,signature:"(broadcastable<boolean>+) -> boolean",parameters:[{description:"A proposition; the operands after the first one that is `False` are not evaluated.",sample:"x > 0"}],selectsOperands:!0,canonical:tte("Nand",!1),evaluate:ite("Nand",Zjt,hnt),evaluateAsync:nte("Nand",Zjt,hnt)},Nor:{examples:["Nor(False, False)","Nor(False, True)"],type:(t,e)=>ye.forResult("boolean",e.engine._typeResolver),description:"Logical NOR: the negation of OR (n-ary). Short-circuits: operands are evaluated left to right and evaluation stops at the first `True`.",wikidata:"Q574946",missingBehavior:"handle",lazy:!0,invokes:!1,complexity:10200,signature:"(broadcastable<boolean>+) -> boolean",parameters:[{description:"A proposition; the operands after the first one that is `True` are not evaluated.",sample:"x > 0"}],selectsOperands:!0,canonical:tte("Nor",!1),evaluate:ite("Nor",wjt,mnt),evaluateAsync:nte("Nor",wjt,mnt)},Exists:{examples:["Exists(Element(x, [1, 2, 3]), x > 2)"],description:"Existential quantifier (there exists): true when the predicate holds for at least one value.",signature:"(value, boolean) -> boolean",parameters:qee,lazy:!0,operands:$ee,canonical:ete("Exists"),evaluate:Njt},NotExists:{examples:["NotExists(Element(x, [1, 2, 3]), x > 5)"],description:"Negated existential quantifier (there does not exist): true when the predicate holds for no value.",signature:"(value, boolean) -> boolean",parameters:qee,lazy:!0,operands:$ee,canonical:ete("NotExists"),evaluate:(t,e)=>{let i=Njt(t,e);if(Se(i)==="True")return e.engine.False;if(Se(i)==="False")return e.engine.True;if(i!==void 0&&!i.isValid)return i}},ExistsUnique:{examples:["ExistsUnique(Element(x, [1, 2, 3]), x > 2)","ExistsUnique(Element(x, [1, 2, 3]), x > 1)"],description:"Unique existential quantifier (there exists exactly one value satisfying the predicate).",signature:"(value, boolean) -> boolean",parameters:qee,lazy:!0,operands:$ee,canonical:ete("ExistsUnique"),evaluate:qIr},ForAll:{examples:["ForAll(Element(x, [1, 2, 3]), x > 0)","ForAll(Element(n, Range(1, 10)), n^2 >= n)"],description:"Universal quantifier (for all): true when the predicate holds for every value.",signature:"(value, boolean) -> boolean",parameters:qee,lazy:!0,operands:$ee,canonical:ete("ForAll"),evaluate:xjt},NotForAll:{examples:["NotForAll(Element(x, [1, 2, 3]), x > 1)"],description:"Negated universal quantifier (not for all): true when the predicate fails for at least one value.",signature:"(value, boolean) -> boolean",parameters:qee,lazy:!0,operands:$ee,canonical:ete("NotForAll"),evaluate:(t,e)=>{let i=xjt(t,e);if(Se(i)==="True")return e.engine.False;if(Se(i)==="False")return e.engine.True;if(i!==void 0&&!i.isValid)return i}},Predicate:{description:"Apply a predicate to arguments, returning a boolean",signature:"(symbol, value+) -> boolean",lazy:!0,evaluate:(t,{engine:e})=>{if(t.length===0)return;let i=t[0];U(i)}},KroneckerDelta:{examples:["KroneckerDelta(2, 2)","KroneckerDelta(2, 3)"],description:"Return 1 if the arguments are equal, 0 otherwise. With a single argument n, this is δ_{n,0}: 1 if n = 0, 0 otherwise.",signature:"(value+) -> integer",parameters:[{description:"A value compared with the others; the result stays unevaluated when the difference of two values is not a constant.",sample:"2"}],evaluate:(t,{engine:e})=>{let i=(r,o)=>{if(r.isSame(o))return 1;let s=r.sub(o).simplify();if(s.isSame(0))return 1;if(s.isConstant)return 0};if(t.length===1){let r=i(t[0],e.Zero);return r===void 0?void 0:r===1?e.One:e.Zero}if(t.length===2){let r=i(t[0],t[1]);return r===void 0?void 0:r===1?e.One:e.Zero}let n=!1;for(let r=1;r<t.length;r++){let o=i(t[0],t[r]);if(o===0)return e.Zero;o===void 0&&(n=!0)}return n?void 0:e.One}},Boole:{examples:["Boole(3 > 2)","Boole([True, False, True])"],description:"Return 1 if the argument is true, 0 otherwise. Also known as the Iverson bracket",signature:"(broadcastable<boolean>) -> integer",parameters:[{description:"The proposition; one that is neither `True` nor `False` leaves the result unevaluated.",sample:"x > 0"}],evaluate:(t,{engine:e})=>{let i=Se(t[0]);if(i==="True")return e.One;if(i==="False")return e.Zero}},IsTrue:{examples:["IsTrue(1 + 1 == 2)","IsTrue(x == 0)"],description:["Return True if the argument evaluates to True, and False otherwise.","A test that is neither True nor False, such as `x == 0` for an `x` with no value, gives False, so `Filter(xs, t => Not(IsTrue(t == 0)))` keeps every element that is not known to be 0.",'For "not known to be false", write `Not(IsTrue(Not(p)))`.'],signature:"(any) -> boolean",parameters:[{description:"The test, evaluated first.",sample:"x == 0"}],missingBehavior:"handle",evaluate:([t],{engine:e})=>t!==void 0&&Se(t)==="True"?e.True:e.False}};




var ehr={ToCNF:{examples:["ToCNF(Or(And(a, b), c))","ToCNF(Implies(p, q))"],description:"Convert a boolean expression to conjunctive normal form (CNF), an AND of ORs.",signature:"(boolean) -> boolean",parameters:[{description:"The boolean expression to convert.",sample:"(a && b) || c"}],evaluate:([t],{engine:e})=>{if(t)return wUn(t.evaluate(),e)}},ToDNF:{examples:["ToDNF(And(Or(a, b), c))"],description:"Convert a boolean expression to disjunctive normal form (DNF), an OR of ANDs.",signature:"(boolean) -> boolean",parameters:[{description:"The boolean expression to convert.",sample:"(a || b) && c"}],evaluate:([t],{engine:e})=>{if(t)return GUn(t.evaluate(),e)}},IsSatisfiable:{examples:["IsSatisfiable(And(p, Not(p)))","IsSatisfiable(And(p, Or(q, Not(p))))"],description:["Return `True` when some assignment of truth values to the variables of a boolean expression makes it true, `False` otherwise.","The search tries every assignment: O(2^n) for n variables, at most 20 variables."],signature:"(boolean) -> boolean",parameters:[{description:"The boolean expression; with more than 20 variables, or with an operand that is not a symbol or a connective (a comparison such as `x > 0`), the result stays unevaluated.",sample:"p && !q"}],evaluate:([t],{engine:e})=>{if(t)return SUn(t,e)}},IsTautology:{examples:["IsTautology(Or(p, Not(p)))","IsTautology(Or(p, q))"],description:["Return `True` when a boolean expression is true for every assignment of truth values to its variables, `False` otherwise.","The search tries every assignment: O(2^n) for n variables, at most 20 variables."],signature:"(boolean) -> boolean",parameters:[{description:"The boolean expression; with more than 20 variables, or with an operand that is not a symbol or a connective (a comparison such as `x > 0`), the result stays unevaluated.",sample:"p || !p"}],evaluate:([t],{engine:e})=>{if(t)return MUn(t,e)}},TruthTable:{examples:["TruthTable(And(p, q))"],description:["Return the truth table of a boolean expression, as a list of rows.",'The first row holds the names of the variables and `"Result"`; each other row holds one assignment of truth values and the value of the expression.',"O(2^n) rows for n variables, at most 10 variables."],signature:"(boolean) -> list",parameters:[{description:"The boolean expression; with more than 10 variables, or with an operand that is not a symbol or a connective (a comparison such as `x > 0`), the result stays unevaluated.",sample:"p && q"}],evaluate:([t],{engine:e})=>{if(t)return WUn(t,e)}},PrimeImplicants:{examples:["PrimeImplicants(Or(And(a, b), And(Not(a), c), And(b, c)))"],description:["Return the list of the prime implicants of a boolean expression: the minimal conjunctions of literals that imply it.","Uses the Quine-McCluskey algorithm, at most 12 variables."],signature:"(boolean) -> list",parameters:[{description:"The boolean expression; with more than 12 variables, or with an operand that is not a symbol or a connective (a comparison such as `x > 0`), the result stays unevaluated.",sample:"(a && b) || (a && !b)"}],evaluate:([t],{engine:e})=>{if(!t)return;let i=kUn(t,e);return i===null?e._fn("PrimeImplicants",[t]):e._fn("List",i)}},PrimeImplicates:{examples:["PrimeImplicates(And(Or(a, b), Or(Not(a), c)))"],description:["Return the list of the prime implicates of a boolean expression: the minimal disjunctions of literals that it implies.","Uses the Quine-McCluskey algorithm, at most 12 variables."],signature:"(boolean) -> list",parameters:[{description:"The boolean expression; with more than 12 variables, or with an operand that is not a symbol or a connective (a comparison such as `x > 0`), the result stays unevaluated.",sample:"a && b"}],evaluate:([t],{engine:e})=>{if(!t)return;let i=YUn(t,e);return i===null?e._fn("PrimeImplicates",[t]):e._fn("List",i)}},MinimalDNF:{examples:["MinimalDNF(Or(And(a, b), And(a, Not(b)), And(Not(a), b)))"],description:["Return a minimal disjunctive normal form (DNF) of a boolean expression: an OR of ANDs of its prime implicants with the fewest terms (for a large expression, the search for the fewest can stop at a budget and give a few more).","Uses the Quine-McCluskey algorithm, at most 12 variables."],signature:"(boolean) -> boolean",parameters:[{description:"The boolean expression to minimize; with more than 12 variables, or with an operand that is not a symbol or a connective (a comparison such as `x > 0`), the result stays unevaluated.",sample:"(a && b) || (a && !b) || (!a && b)"}],evaluate:([t],{engine:e})=>{if(!t)return;let i=VUn(t,e);return i===null?e._fn("MinimalDNF",[t]):i}},MinimalCNF:{examples:["MinimalCNF(And(Or(a, b), Or(a, Not(b))))"],description:["Return a minimal conjunctive normal form (CNF) of a boolean expression: an AND of ORs of its prime implicates with the fewest clauses (for a large expression, the search for the fewest can stop at a budget and give a few more).","Uses the Quine-McCluskey algorithm, at most 12 variables."],signature:"(boolean) -> boolean",parameters:[{description:"The boolean expression to minimize; with more than 12 variables, or with an operand that is not a symbol or a connective (a comparison such as `x > 0`), the result stays unevaluated.",sample:"(a || b) && (a || !b)"}],evaluate:([t],{engine:e})=>{if(!t)return;let i=FUn(t,e);return i===null?e._fn("MinimalCNF",[t]):i}}},GDi=1e5;



var Bjt=new Map;




var ohr=24,shr=1e-17;

var Gyt=1e5;


var a9=(t,e)=>i2(t[0]*e[1]+e[0]*t[1],t[1]*e[1]),zp=(t,e)=>i2(t[0]*e[0],t[1]*e[1]),VS=t=>t[0]===0n,Dce=[0n,1n];














var AZ=1e7;
var Ihr=1e9;


var d_e=1e6,hhr=Math.log10((1+Math.sqrt(5))/2),mhr=Math.log10(4),gH=1e6,phr=1e4;

var Chr=1e6;


var Ahr=2e4;










var Yjt=[Si("rational | list<rational>"),Si("rational | list<rational>"),Si("integer | list<integer>")],xhr="(base: rational | list<rational>, exponent: rational | list<rational>, modulus: integer | list<integer>) -> integer | list<integer>",Nhr="(base: rational | list<rational>, exponent: rational | list<rational>, modulus: integer | list<integer>) -> list<integer> | list<list<integer>>";


var Bhr=[{FactorInteger:{description:"Return the prime factorization of an integer `n` as a list of `[prime, exponent]` tuples, ordered by ascending prime. For a negative `n`, a leading `[-1, 1]` tuple carries the sign. A rational `p/q` is factored as `p` and `q`, the exponents of the primes of `q` being negative.",signature:"(broadcastable<rational>) -> list<tuple<integer, integer>>",parameters:[{description:"The integer or rational to factor; 0 and ±1 give `[(0, 1)]`, `[(1, 1)]` and `[(-1, 1)]`.",sample:"360"}],examples:["FactorInteger(360)  // [(2, 3), (3, 2), (5, 1)]","FactorInteger(12/35)  // [(2, 2), (3, 1), (5, -1), (7, -1)]"],canEnumerate:t=>y(t)?xb(t.op1,e=>An(e)!==null):void 0,evaluate:ks(([t],{engine:e})=>{let i=(a,l)=>e._fn("Tuple",[e.number(a),e.number(l)]),n=bGe(t);if(n!==void 0&&n[1]!==1n){let[a,l]=n,g=[];a<0n&&g.push([-1n,1]);let u=(c,d)=>{if(c!==1n)for(let[I,h]of Hc(c,e._deadlineFrame))g.push([I,d*h])};return u(a<0n?-a:a,1),u(l,-1),g.sort(([c],[d])=>c<d?-1:c>d?1:0),e.function("List",g.map(([c,d])=>i(c,d)))}let r=An(t);if(r===null)return;if(r===0n)return e.function("List",[i(0n,1)]);if(r===1n)return e.function("List",[i(1n,1)]);let o=[],s=r;if(s<0n&&(o.push(i(-1n,1)),s=-s),s>1n){let a=Hc(s,e._deadlineFrame),l=[...a.keys()].sort((g,u)=>g<u?-1:g>u?1:0);for(let g of l)o.push(i(g,a.get(g)))}return e.function("List",o)})},Divides:{description:"`Divides(a, b)` returns `True` if `a` divides `b` (i.e. `b` is an integer multiple of `a`), corresponding to the notation `a ∣ b`. Both operands are integers; a symbolic operand keeps the relation unevaluated.",complexity:1200,signature:"(broadcastable<integer>, broadcastable<integer>) -> boolean",parameters:[{description:"The divisor; 0 divides only 0.",sample:"3"},{description:"The integer to test for divisibility.",sample:"12"}],examples:['Divides(3, 12)  // "True"'],evaluate:([t,e],{engine:i})=>{if(t.isInteger!==!0||e.isInteger!==!0)return;let n=An(t),r=An(e);if(!(n===null||r===null))return n===0n?r===0n?i.True:i.False:r%n===0n?i.True:i.False}},NotDivides:{description:"`NotDivides(a, b)` returns `True` if `a` does not divide `b`, corresponding to the notation `a ∤ b`.",complexity:1200,signature:"(broadcastable<integer>, broadcastable<integer>) -> boolean",parameters:[{description:"The divisor `a`; 0 divides only 0.",sample:"3"},{description:"The integer `b` to divide.",sample:"10"}],examples:["NotDivides(3, 10)  // True"],canonical:(t,{engine:e})=>e.expr(["Not",["Divides",...t]])},Divisors:{description:"Return the sorted list of positive divisors of an integer `n`. The sign of `n` is ignored.",signature:"(broadcastable<integer>) -> list<integer>",examples:["Divisors(12)  // [1, 2, 3, 4, 6, 12]"],parameters:[{description:"The integer whose divisors are listed; its sign is ignored, and 0 stays unevaluated.",sample:"12"}],canEnumerate:t=>y(t)?xb(t.op1,whr):void 0,evaluate:ks(([t],{engine:e})=>{let i=An(t);if(i===null)return;let n=i<0n?-i:i;if(n!==0n){if(VDi(n))return e.function("List",Rhr(n,e._deadlineFrame).map(r=>e.number(r)));try{let r=Hc(n,e._deadlineFrame),o=khr(r,e._deadlineFrame);return o===void 0?void 0:e.function("List",o.map(s=>e.number(s)))}catch(r){if(r instanceof Bn&&r.cause==="iteration-limit-exceeded")return;throw r}}})},NthPrime:{description:"Return the nth prime number (1-based): `NthPrime(1)` is 2, `NthPrime(2)` is 3, …",signature:"(broadcastable<integer>) -> integer",parameters:[{description:"The rank of the prime, from 1; it stays unevaluated below 1.",sample:"10"}],examples:["NthPrime(10)  // 29"],evaluate:ks(([t],{engine:e})=>{let i=An(t);if(i===null||i<1n)return;if(i===1n)return e.number(2);let n=1n,r=1n,o=0;for(;n<i;){if(r+=2n,(++o&1023)===0&&(Ht(e._deadlineFrame),o>AZ))throw new Bn({message:`NthPrime: exceeded ${AZ} iterations`,cause:"iteration-limit-exceeded"});vZ(r)&&(n+=1n)}return e.number(r)})},NextPrime:{description:"Return the smallest prime greater than `n`. With a second argument `k`, return the kth prime after `n` (`k < 0` returns the |k|th prime before `n`). A non-integer real or rational `n` is allowed: `NextPrime(7/2)` is 5.",signature:"(n: broadcastable<real>, k: broadcastable<integer>?) -> integer",parameters:{n:{description:"The starting point, which is not counted even when it is prime.",sample:"10"},k:{description:"Which prime after `n` to return, 1 by default; a negative `k` counts the primes before `n`, and 0 stays unevaluated.",sample:"2"}},examples:["NextPrime(10)  // 11","NextPrime(10, -1)  // 7","NextPrime(7/2)  // 5"],evaluate:ks(([t,e],{engine:i})=>{let n=e===void 0?1n:An(e);if(n===null||n===0n)return;let r=t.isInteger===!0?An(t):t.isInteger===!1?Xhr(t,n>0n?1:-1):null;if(r==null)return;let o=r,s=0,a=()=>{if((++s&1023)===0&&(Ht(i._deadlineFrame),s>AZ))throw new Bn({message:`NextPrime: exceeded ${AZ} iterations`,cause:"iteration-limit-exceeded"})};if(n>0n)for(let l=0n;l<n;l++)do o+=1n,a();while(!vZ(o));else for(let l=0n;l>n;l--)do if(o-=1n,a(),o<2n)return;while(!vZ(o));return i.number(o)})},PrimeFactors:{description:"Return the sorted list of distinct prime factors of an integer `n`. The sign of `n` is ignored; `PrimeFactors(1)` is the empty list.",signature:"(broadcastable<integer>) -> list<integer>",examples:["PrimeFactors(360)  // [2, 3, 5]"],parameters:[{description:"The integer to factor. Its sign is ignored; it stays unevaluated at 0.",sample:"360"}],canEnumerate:t=>y(t)?xb(t.op1,Zhr):void 0,evaluate:ks(([t],{engine:e})=>{let i=An(t);if(i===null)return;let n=i<0n?-i:i;if(n===0n)return;let r=[...Hc(n,e._deadlineFrame).keys()].filter(o=>o!==1n).sort((o,s)=>o<s?-1:o>s?1:0);return e.function("List",r.map(o=>e.number(o)))})},PrimeNu:{description:"Return ω(n), the number of distinct prime factors of `n`. The sign of `n` is ignored; `PrimeNu(1)` is 0.",signature:"(broadcastable<integer>) -> integer",examples:["PrimeNu(360)  // 3"],parameters:[{description:"The integer whose distinct prime factors are counted. Its sign is ignored; it stays unevaluated at 0.",sample:"360"}],evaluate:ks(([t],{engine:e})=>{let i=An(t);if(i===null)return;let n=i<0n?-i:i;if(n!==0n)return n===1n?e.number(0):e.number(Hc(n,e._deadlineFrame).size)})},PrimeOmega:{description:"Return Ω(n), the number of prime factors of `n` counted with multiplicity. The sign of `n` is ignored; `PrimeOmega(1)` is 0.",signature:"(broadcastable<integer>) -> integer",examples:["PrimeOmega(360)  // 6"],parameters:[{description:"The integer whose prime factors are counted. Its sign is ignored; it stays unevaluated at 0.",sample:"360"}],evaluate:ks(([t],{engine:e})=>{let i=An(t);if(i===null)return;let n=i<0n?-i:i;if(n===0n)return;if(n===1n)return e.number(0);let r=0;for(let o of Hc(n,e._deadlineFrame).values())r+=o;return e.number(r)})},MoebiusMu:{description:"Return the Möbius function μ(n): 0 if `n` is divisible by a perfect square > 1, otherwise (-1) raised to the number of distinct prime factors. The sign of `n` is ignored.",signature:"(broadcastable<integer>) -> integer",examples:["MoebiusMu(30)  // -1"],parameters:[{description:"The argument of μ. Its sign is ignored; it stays unevaluated at 0.",sample:"30"}],evaluate:ks(([t],{engine:e})=>{let i=An(t);if(i===null)return;let n=i<0n?-i:i;if(n===0n)return;if(n===1n)return e.number(1);let r=Hc(n,e._deadlineFrame);for(let o of r.values())if(o>1)return e.number(0);return e.number(r.size%2===0?1:-1)})},IsSquareFree:{description:'Return `"True"` if `n` is square-free (not divisible by any perfect square > 1). The sign of `n` is ignored. A rational is square-free when its numerator and denominator are.',signature:"(broadcastable<rational>) -> boolean",parameters:[{description:"The integer or rational to test; its sign is ignored, and 0 is not square-free.",sample:"30"}],examples:['IsSquareFree(30)  // "True"','IsSquareFree(6/35)  // "True"'],evaluate:([t],{engine:e})=>{let i=bGe(t);if(i===void 0)return;let n=r=>{let o=r<0n?-r:r;if(o===1n)return!0;for(let s of Hc(o,e._deadlineFrame).values())if(s>1)return!1;return!0};return i[0]===0n?e.False:e.symbol(n(i[0])&&n(i[1])?"True":"False")}},Radical:{description:"Return the radical of `n` (its square-free kernel): the product of its distinct prime factors. The sign of `n` is ignored; `Radical(1)` is 1.",signature:"(broadcastable<integer>) -> integer",examples:["Radical(360)  // 30"],parameters:[{description:"The integer whose radical is returned. Its sign is ignored; it stays unevaluated at 0.",sample:"360"}],evaluate:ks(([t],{engine:e})=>{let i=An(t);if(i===null)return;let n=i<0n?-i:i;if(n===0n)return;if(n===1n)return e.number(1);let r=1n;for(let o of Hc(n,e._deadlineFrame).keys())r*=o;return e.number(r)})},PowerMod:{description:"Return `a^b mod m` (modular exponentiation). A negative `b` uses the modular inverse of `a`; the result is undefined when that inverse does not exist (i.e. when `a` and `m` are not coprime). The result is in the range [0, m). A rational base `p/q` is `p` times the modular inverse of `q`, so `PowerMod(1/2, 2, 7)` is 2. A rational exponent `s/r` gives the least `x` with `x^r ≡ a^s (mod m)`, the first entry of `PowerModList(a, s/r, m)`. It is undefined when there is none, when `m` cannot be factored, or when there are too many roots to list and none of them is less than 100000. A list operand threads: `PowerMod([2, 3], 2, 7)` is `[4, 2]`.",signature:xhr,parameters:{base:{description:"The base `a`; a rational `p/q` is `p` times the modular inverse of `q`.",sample:"2"},exponent:{description:"The exponent `b`; a negative one uses the inverse of the base, and a rational `s/r` asks for an `r`-th root of `a^s`.",sample:"10"},modulus:{description:"The modulus `m`, at least 1; the result is in [0, m).",sample:"1000"}},type:([t,e,i],n)=>ye.forResult(Vjt(t,e,i)?"list<integer>":"integer",n.engine._typeResolver),examples:["PowerMod(2, 10, 1000)  // 24","PowerMod(4, 1/2, 7)  // 2","PowerMod(1/2, 2, 7)  // 2"],lazy:!0,canonical:(t,{engine:e})=>e._fn("PowerMod",Iue(e,t.map(i=>i.canonical),Yjt)),evaluatesOperands:!0,evaluate:(t,{engine:e,numericApproximation:i})=>{if(!i){let p=u5n(t,e);if(p!==void 0)return p}let n=t.map(p=>p.evaluate()),[r,o,s]=n,a=Fjt(e,"PowerMod",n);if(a!==void 0)return a;let l=p=>eqe(n,e.number(p));if(o.isInteger!==!0){let p=xn(o),f=s.isInteger===!0?An(s):null,C=f===null?null:h_e(r,f);if(p===void 0||C===null||f===null)return;let A=aWn(C,BigInt(p[0]),BigInt(p[1]),f,e._deadlineFrame);return A===void 0?void 0:l(A)}if(s.isInteger!==!0)return;let g=An(o),u=An(s);if(g===null||u===null||u<=0n)return;let c=h_e(r,u);if(c===null)return;if(u===1n)return l(0);if(g>=0n)return l(As(c,g,u));let d=(c%u+u)%u,[I,h]=T1e(d,u);if(I!==1n)return;let m=(h%u+u)%u;return l(As(m,-g,u))}},PowerModList:{description:"Return the sorted list of every `x` in [0, m) with `x^r ≡ a^s (mod m)`, for the exponent `s/r`. An integer exponent gives the single value `a^s mod m`, a negative one using the modular inverse of `a`. A rational base is read as `p` times the inverse of `q`. A list operand threads: `PowerModList([2, 3], 2, 7)` is `[[4], [2]]`. The list is empty when `a^s` is not an `r`-th power mod `m`. Undefined for a modulus `m < 1`, when the inverse of `a` does not exist, or when `m` cannot be factored or there are too many roots to list.",signature:Nhr,parameters:{base:{description:"The base `a`; a rational `p/q` is `p` times the modular inverse of `q`.",sample:"3"},exponent:{description:"The exponent `s/r`: the result lists the `x` with `x^r` congruent to `a^s`; an integer exponent gives one value.",sample:"1/2"},modulus:{description:"The modulus `m`, at least 1; the roots are in [0, m).",sample:"11"}},type:([t,e,i],n)=>ye.forResult(Vjt(t,e,i)?"list<list<integer>>":"list<integer>",n.engine._typeResolver),examples:["PowerModList(3, 1/2, 11)  // [5, 6]","PowerModList(1, 1/3, 7)  // [1, 2, 4]"],lazy:!0,canonical:(t,{engine:e})=>e._fn("PowerModList",Iue(e,t.map(i=>i.canonical),Yjt)),evaluatesOperands:!0,evaluate:(t,{engine:e})=>{let i=t.map(c=>c.evaluate()),[n,r,o]=i,s=Fjt(e,"PowerModList",i);if(s!==void 0)return s;let a=xn(r),l=o.isInteger===!0?An(o):null,g=l===null||l<1n?null:h_e(n,l);if(a===void 0||g===null||l===null)return;let u=sWn(g,BigInt(a[0]),BigInt(a[1]),l,e._deadlineFrame);if(u!==void 0)return eqe(i,e.function("List",u.map(c=>e.number(c))))}},ModularInverse:{description:"Return the modular multiplicative inverse of `a` modulo `m`: the integer `x` with `a·x ≡ 1 (mod m)`. The sign of `x` follows the sign of `m` (the same floored-division convention as `Mod`). Undefined when `a` and `m` are not coprime.",signature:"(a: broadcastable<integer>, modulus: broadcastable<integer>) -> integer",parameters:{a:{description:"The integer to invert; it must be coprime to the modulus.",sample:"3"},modulus:{description:"The modulus `m`, not 0; a negative modulus gives a result in (m, 0].",sample:"7"}},examples:["ModularInverse(3, 7)  // 5","ModularInverse(3, -7)  // -2"],evaluate:ks(([t,e],{engine:i})=>{let n=An(t),r=An(e);if(n===null||r===null||r===0n)return;if(r===1n||r===-1n)return i.number(0);let o=ry(n,r);if(o!==null)return i.number(o)})},ExtendedGCD:{description:"Return the extended GCD of `a` and `b` as a tuple `(g, x, y)` where `g = gcd(a, b)` is non-negative and `a·x + b·y = g` (Bézout coefficients). With more operands, `ExtendedGCD(a₁, …, aₙ)` is the tuple `(g, x₁, …, xₙ)` with `g = gcd(a₁, …, aₙ)` and `Σ aᵢ·xᵢ = g`.",signature:"(broadcastable<integer>, broadcastable<integer>, broadcastable<integer>*) -> tuple",parameters:[{description:"The first integer; its Bézout coefficient is the second entry of the result.",sample:"12"},{description:"The second integer; its Bézout coefficient is the third entry of the result.",sample:"18"},{description:"A further integer; its Bézout coefficient follows those of the integers before it.",sample:"27"}],type:(t,e)=>ye.forResult(`tuple<${Array(t.length+1).fill("integer").join(", ")}>`,e.engine._typeResolver),examples:["ExtendedGCD(12, 18)  // (6, -1, 1)","ExtendedGCD(12, 18, 27)  // (3, 4, -4, 1)"],canEnumerate:t=>{if(y(t)){for(let e of t.ops){let i=xb(e,n=>An(n)!==null);if(i!==!0)return i}return!0}},evaluate:ks((t,{engine:e})=>{let i=t.map(o=>An(o));if(i.some(o=>o===null))return;let n=i[0],r=[1n];for(let o of i.slice(1)){let[s,a,l]=T1e(n,o);r=[...r.map(g=>g*a),l],n=s}return n<0n&&(n=-n,r=r.map(o=>-o)),e._fn("Tuple",[n,...r].map(o=>e.number(o)))})},IntegerSqrt:{description:"Return the integer square root of `n`, i.e. the largest integer `m` such that `m² ≤ n`. Undefined for negative `n`.",signature:"(broadcastable<integer>) -> integer",examples:["IntegerSqrt(17)  // 4"],parameters:[{description:"The integer whose square root is rounded down; a negative one stays unevaluated.",sample:"17"}],evaluate:ks(([t],{engine:e})=>{let i=An(t);if(!(i===null||i<0n))return e.number(Djt(i))})},ChineseRemainder:{description:"Solve a system of simultaneous congruences: return the smallest non-negative integer `x` such that `x ≡ residues[i] (mod moduli[i])` for every `i`. With a third argument `lower`, return the smallest solution `x ≥ lower`. Undefined if the system is inconsistent or the two lists differ in length.",signature:"(residues: collection<any>, moduli: collection<any>, lower: integer?) -> integer",parameters:{residues:{description:"The integer residues, one for each modulus.",sample:"[2, 3, 2]"},moduli:{description:"The integer moduli, as many as residues; they need not be coprime, and an inconsistent system stays unevaluated.",sample:"[3, 5, 7]"},lower:{description:"The least value of the solution; without it the solution is the smallest non-negative one.",sample:"100"}},examples:["ChineseRemainder([2, 3, 2], [3, 5, 7])  // 23","ChineseRemainder([2, 3, 2], [3, 5, 7], 100)  // 128"],evaluate:([t,e,i],{engine:n})=>{let r=NO(t),o=NO(e);if(r===void 0||o===void 0)return;let s=c=>c.isInteger===!0?An(c):null,a=r.map(s),l=o.map(s);if(a.length===0||a.length!==l.length||a.includes(null)||l.includes(null))return;let g=Zct(a,l);if(g===null)return;let u=g;if(i!==void 0){let c=i.isInteger===!0?An(i):null;if(c===null)return;let d=l.reduce(z6,1n),I=c-g,h=I>=0n?(I+d-1n)/d:-(-I/d);u=g+h*d}return fo([...r,...o],n.number(u))}},CarmichaelLambda:{description:"Return the Carmichael function λ(n) (the reduced totient): the smallest positive integer `m` such that `a^m ≡ 1 (mod n)` for every `a` coprime to `n`. Defined for `n ≥ 1`.",signature:"(broadcastable<integer>) -> integer",examples:["CarmichaelLambda(15)  // 4"],parameters:[{description:"The modulus, at least 1; a smaller one stays unevaluated.",sample:"15"}],evaluate:ks(([t],{engine:e})=>{let i=An(t);if(!(i===null||i<1n))return e.number(Hjt(i,e._deadlineFrame))})},LucasL:{description:"Return the nth Lucas number: `LucasL(0)` is 2, `LucasL(1)` is 1, and `LucasL(n) = LucasL(n-1) + LucasL(n-2)`. Negative indices follow `LucasL(-n) = (-1)^n · LucasL(n)`.",signature:"(broadcastable<integer>) -> integer",examples:["LucasL(10)  // 123"],parameters:[{description:"The index of the Lucas number, which may be negative.",sample:"10"}],evaluate:ks(([t],{engine:e})=>{let i=An(t);if(i===null)return;let n=i<0n,r=n?-i:i;if(Number(r)*hhr>d_e)return;let o=2n,s=1n,a=0;for(let l=0n;l<r;l++)(++a&4095)===0&&Ht(e._deadlineFrame),[o,s]=[s,o+s];return e.number(n&&r%2n===1n?-o:o)})},Lucas:{description:"`Lucas` is an alias for `LucasL`, which is the preferred name. Returns the nth Lucas number.",signature:"(broadcastable<integer>) -> integer",parameters:[{description:"The index of the Lucas number, which may be negative.",sample:"10"}],examples:["Lucas(10)  // 123"],canonical:(t,{engine:e})=>e.function("LucasL",t)},CatalanNumber:{description:"Return the nth Catalan number `C(n) = (2n)! / ((n+1)! · n!)`: 1, 1, 2, 5, 14, 42, … Defined for `n ≥ 0`. A positive rational `n` is taken through the Gamma function, `C(n) = Γ(2n+1) / (Γ(n+1) Γ(n+2))`: `CatalanNumber(1/2)` is `8/(3π)`.",signature:"(broadcastable<real>) -> number",parameters:[{description:"The index, an integer at least 0 or a positive rational; a negative value stays unevaluated.",sample:"5"}],type:([t],e)=>ye.forResult(t!==void 0&&ie(uY(t),"integer")?"integer":"number",e.engine._typeResolver),examples:["CatalanNumber(5)  // 42","CatalanNumber(1/2)  // 8/(3π)"],evaluate:ks(([t],{engine:e,numericApproximation:i})=>{if(t.isInteger===!1&&t.isPositive===!0){let s=bGe(t);if(s!==void 0&&!i)return Dhr(s,e);if(!E(t)||t.isExact&&!i)return;let a=l=>e.function("Gamma",[l]);return e.function("Divide",[a(t.mul(2).add(1)),e.function("Multiply",[a(t.add(1)),a(t.add(2))])]).N()}if(t.isInteger!==!0)return;let n=An(t);if(n===null||n<0n||Number(n)*mhr>d_e)return;let r=1n,o=0;for(let s=0n;s<n;s++)(++o&4095)===0&&Ht(e._deadlineFrame),r=r*2n*(2n*s+1n)/(s+2n);return e.number(r)})},IsPerfectPower:{description:'Return `"True"` if `n` is a perfect power `a^b` for integers `a` and `b ≥ 2` (a negative `n` requires an odd exponent). The smallest perfect power is 4.',signature:"(broadcastable<integer>) -> boolean",examples:['IsPerfectPower(64)  // "True"'],parameters:[{description:"The integer to test; 0 and ±1 are not perfect powers, and a negative one is a perfect power when it is an odd power.",sample:"64"}],evaluate:([t],{engine:e})=>{let i=An(t);if(i===null)return;let n=i<0n?-i:i;return n<4n?e.False:e.symbol(Mhr(n,i<0n,e._deadline)?"True":"False")}},ContinuedFraction:{description:"Return the continued-fraction expansion of `x` as a list of integer terms `[a0, a1, …]`. An exact rational is expanded fully. An exact quadratic irrational (`Sqrt(2)`) is expanded to its periodic form `[a0, …, [period]]` (`[1, [2]]`), or to the optional `count` terms. Another exact real (`ExponentialE`) is expanded to `count` terms (default 20), each computed at a precision that vouches for it. An inexact value is expanded as its best rational approximation at working precision (see `Rationalize`), truncated to `count` terms (default 20).",signature:"(x: broadcastable<real>, count: broadcastable<integer>?) -> list<integer | list<integer>>",parameters:{x:{description:"The finite real number to expand.",sample:"sqrt(2)"},count:{description:"The largest number of terms, at least 1; a periodic expansion is then written out term by term.",sample:"5"}},nanBehavior:["reject","reject"],requires:([,t])=>{if(!(t===void 0||!E(t)||t.isInteger!==!0))return t.re>=1},examples:["ContinuedFraction(43/19)  // [2, 3, 1, 4]","ContinuedFraction(Sqrt(2))  // [1, [2]]"],canEnumerate:t=>{if(y(t)){if(rS(t.ops[0])===null)return!1;if(t.ops[1]!==void 0){let e=rS(t.ops[1]);if(e!==void 0){let i=e===null?null:An(e);if(i===null||i<1n)return!1}}}},evaluate:ks(([t,e],i)=>{let{engine:n,expression:r}=i;if(t===void 0)return;let o=e===void 0?void 0:Number(An(e)??0n);if(o!==void 0&&o<1)return;let s=t;if(i.numericApproximation&&y(r)){let d=r.ops[0]?.evaluate();d!==void 0&&!Yd([d])&&(s=d)}let a=yhr(n,s,o);if(a!==null)return a;let l,g,u=o;if(s.isRational)l=An(s.numerator),g=An(s.denominator);else{let d=s.re;if(!Number.isFinite(d))return;let I=ple(d);typeof I=="number"?(l=BigInt(I),g=1n):(l=BigInt(I[0]),g=BigInt(I[1])),u??=20}if(l===null||g===null||g===0n)return;g<0n&&(l=-l,g=-g);let c=[];for(;g!==0n;){let d=l/g;if(l%g!==0n&&l<0n!=g<0n&&(d-=1n),c.push(d),[l,g]=[g,l-d*g],u!==void 0&&c.length>=u)break}return n.function("List",c.map(d=>n.number(d)))})},FromContinuedFraction:{description:"Reconstruct the value of a continued fraction given its list of integer terms `[a0, a1, …]`. A last element that is a list is the repeating period, `[1, [2]]`: the quadratic irrational `Sqrt(2)`.",signature:"(collection<any>) -> number",parameters:[{description:"The integer terms, from the integer part on; a last element that is a list is the period, and an empty list stays unevaluated.",sample:"[1, [2]]"}],examples:["FromContinuedFraction([2, 3, 1, 4])  // 43/19","FromContinuedFraction([1, [2]])  // Sqrt(2)"],evaluate:([t],{engine:e,numericApproximation:i})=>{let n=NO(t);if(n===void 0)return;let r=vhr(e,n,i);if(r!==null)return r;let o=n.map(g=>g.isInteger===!0?An(g):null);if(o.length===0||o.includes(null))return;let s=1n,a=0n;for(let g=o.length-1;g>=0;g--)[s,a]=[o[g]*s+a,s];if(a===0n)return;let l=e.number([s,a]);return fo(n,i?l.N():l)}},IntegerDigits:{description:"Return the digits of `n` in the given `base` (default 10), most-significant first. The sign of `n` is ignored. With a third argument `length`, the result is zero-padded on the left (or truncated to its least-significant digits) to that length.",signature:"(n: broadcastable<integer>, base: broadcastable<integer>?, length: broadcastable<integer>?) -> list<integer>",parameters:{n:{description:"The integer whose digits are listed; its sign is ignored.",sample:"255"},base:{description:"The base, at least 2; 10 by default.",sample:"16"},length:{description:"The length of the result, at least 0: zeros pad it on the left, or its most-significant digits are dropped.",sample:"8"}},examples:["IntegerDigits(255, 16)  // [15, 15]"],canEnumerate:t=>{if(!y(t))return;let e=rS(t.ops[0]);if(e===void 0)return;let i=e===null?null:An(e);if(i===null)return!1;let n=10n;if(t.ops[1]!==void 0){let o=rS(t.ops[1]);if(o===void 0)return;let s=o===null?null:An(o);if(s===null||s<2n)return!1;n=s}let r=i<0n?-i:i;if(WAe(r,n)>gH)return!1;if(t.ops[2]!==void 0){let o=rS(t.ops[2]);if(o===void 0)return;let s=o===null?null:An(o);if(s===null||s<0n||s>gH)return!1}return!0},evaluate:ks(([t,e,i],{engine:n})=>{let r=An(t);if(r===null)return;let o=e===void 0?10n:An(e);if(o===null||o<2n)return;let s=r<0n?-r:r;if(WAe(s,o)>gH)return;let a=I_e(s,o,n._deadline).reverse();if(i!==void 0){let l=An(i);if(l===null||l<0n||l>gH)return;let g=Number(l);a.length>g?a.splice(0,a.length-g):a=[...Array(g-a.length).fill(0n),...a]}return n.function("List",a.map(l=>n.number(l)))})},DigitCount:{description:"Count digits of `n` in the given `base` (default 10); the sign of `n` is ignored. With a third argument `digit`, return how many times that digit occurs. Otherwise return a list `[count of 1, count of 2, …, count of base-1, count of 0]`. With a fourth argument `length`, the digits are first zero-padded on the left (or cut to their last `length`), so `DigitCount(5, 2, 0, 8)` is 6.",signature:"(n: broadcastable<integer>, base: broadcastable<integer>?, digit: broadcastable<integer>?, length: broadcastable<integer>?) -> integer | list<integer>",parameters:{n:{description:"The integer whose digits are counted; its sign is ignored.",sample:"122"},base:{description:"The base, at least 2; 10 by default.",sample:"10"},digit:{description:"The digit to count, from 0 to `base - 1`; without it the result lists the count of every digit.",sample:"2"},length:{description:"The number of digits counted, at least 0: zeros pad the digits on the left, or their most-significant ones are dropped.",sample:"8"}},type:([,,t],e)=>ye.forResult(t!==void 0?"integer":"list<integer>",e.engine._typeResolver),examples:["DigitCount(122, 10, 2)  // 2","DigitCount(5, 2, 0, 8)  // 6"],evaluate:ks(([t,e,i,n],{engine:r})=>{let o=An(t);if(o===null)return;let s=e===void 0?10n:An(e);if(s===null||s<2n)return;let a=o<0n?-o:o;if(WAe(a,s)>gH)return;let l=new Map,g=I_e(a,s,r._deadline);if(n!==void 0){let c=An(n);if(c===null||c<0n||c>gH)return;let d=Number(c);g=g.length>=d?g.slice(0,d):[...g,...Array(d-g.length).fill(0n)]}for(let c of g)l.set(c,(l.get(c)??0)+1);if(i!==void 0){let c=An(i);return c===null||c<0n||c>=s?void 0:r.number(l.get(c)??0)}let u=[];for(let c=1n;c<s;c++)u.push(r.number(l.get(c)??0));return u.push(r.number(l.get(0n)??0)),r.function("List",u)})},RandomPrime:{description:"Return a random prime. `RandomPrime(n)` draws a prime in [2, n]; `RandomPrime(m, n)` draws a prime in [m, n]. Undefined if the range contains no prime.",signature:"(integer, integer?) random -> integer",parameters:[{description:"Alone, the upper bound `n` of the range; with a second argument, its lower bound `m` (a lower bound below 2 is read as 2).",sample:"100"},{description:"The upper bound `n` of the range.",sample:"200"}],examples:["RandomPrime(100)  // e.g. 47"],evaluate:ks(([t,e],{engine:i})=>{let n,r;if(e===void 0?(n=2n,r=An(t)):(n=An(t),r=An(e)),n===null||r===null||(n<2n&&(n=2n),r<n))return;let o=r-n+1n,s=100+20*r.toString().length;for(let a=0;a<s;a++){let l=n+Whr(o,()=>i._random());if(vZ(l))return i.number(l)}for(let a=n;a<=r;a++)if(Ht(i._deadlineFrame),vZ(a))return i.number(a)})},PrimePi:{description:"Return π(n), the prime-counting function: the number of primes less than or equal to `n`.",signature:"(broadcastable<real>) -> integer",examples:["PrimePi(10)  // 4"],parameters:[{description:"The upper bound, which need not be an integer; below 2 the count is 0.",sample:"10"}],evaluate:ks(([t],{engine:e})=>{let i=t?.re;if(i===void 0||!Number.isFinite(i))return;let n=BigInt(Math.floor(i));if(n<2n)return e.number(0);let r=1,o=0;for(let s=3n;s<=n;s+=2n){if((++o&1023)===0&&(Ht(e._deadlineFrame),o>AZ))throw new Bn({message:`PrimePi: exceeded ${AZ} iterations`,cause:"iteration-limit-exceeded"});vZ(s)&&r++}return e.number(r)})},BernoulliB:{description:"Return the nth Bernoulli number Bₙ as an exact rational, using the convention B₁ = -1/2. Odd `n > 1` give 0.",signature:"(broadcastable<integer>) -> rational",parameters:[{description:"The index, at least 0; a negative one stays unevaluated.",sample:"2"}],examples:["BernoulliB(2)  // 1/6"],evaluate:ks(([t],{engine:e,numericApproximation:i})=>{let n=An(t);if(n===null||n<0n)return;if(n===0n)return e.number(1);if(n===1n)return i?e.number(-.5):e.number([-1,2]);if(n%2n===1n)return e.number(0);let r=Number(n);if(lH(r*r/2,MAe(r)))return;let[o,s]=nmr(r,e._deadline),a=e.number([o,s]);return i?a.N():a})},EulerE:{description:"Return the nth Euler number Eₙ (1, 0, -1, 0, 5, 0, -61, …) for `EulerE(n)`, or the Euler polynomial Eₙ(x) for `EulerE(n, x)`. Odd-index Euler numbers are 0. Eₙ = 2ⁿ·Eₙ(1/2). A negative or non-integer `n` stays symbolic.",signature:"(n: broadcastable<integer>, x: broadcastable<number>?) -> number",parameters:{n:{description:"The index, at least 0; a negative one stays unevaluated.",sample:"4"},x:{description:"The point at which the Euler polynomial is evaluated, a number or a symbol; without it the result is the Euler number.",sample:"1/2"}},type:([,t],e)=>ye.forResult(t===void 0?"integer":"number",e.engine._typeResolver),examples:["EulerE(4)  // 5","EulerE(2, x)  // x^2 - x"],evaluate:ks(([t,e],{engine:i,numericApproximation:n})=>{let r=An(t);if(r===null||r<0n)return;let o;if(e!==void 0&&E(e)&&(e.isFinite!==!0||(o=amr(e),o===void 0&&!e.isExact)))return;if(e===void 0&&r%2n===1n)return i.number(0);let s=Number(r);if(lH(s*s/2,MAe(s)))return;let a=rmr(s,i._deadline),l;if(e===void 0)l=i.number(a[s]);else if(o!==void 0){let[g,u]=omr(a,s,o);l=u[0]===0n?i.number(g):i.number(g).add(i.number(u).mul(i.I))}else{let g=smr(a,s,i._deadline).flatMap(([u,c],d)=>u===0n?[]:[d===0?i.number([u,c]):i.function("Multiply",[i.number([u,c]),d===1?e:i.function("Power",[e,i.number(d)])])]);return i.function("Add",g)}return n?l.N():l})},FromDigits:{description:"Reconstruct a number from its digits (most-significant first) in the given `base` (default 10). The inverse of `IntegerDigits`. Digits outside `[0, base)` are combined positionally, and the base may be any number or symbol: `FromDigits([1, 1, 0], -2)` is 2 and `FromDigits([a, b, c], x)` is `a x^2 + b x + c`.",signature:"(digits: collection<any>, base: number?) -> number",parameters:{digits:{description:"The digits, most-significant first; an empty list gives 0.",sample:"[1, 2, 3, 4]"},base:{description:"The base, 10 by default; any number or symbol.",sample:"2"}},type:([t,e],i)=>ye.forResult(fhr(t,e)?"integer":"number",i.engine._typeResolver),examples:["FromDigits([1, 2, 3, 4])  // 1234","FromDigits([1, 1, 0], -2)  // 2","FromDigits([a, b, c], x)  // a x^2 + b x + c"],evaluate:([t,e],{engine:i,numericApproximation:n})=>{let r=NO(t);if(r===void 0)return;let o=e??i.number(10),s=r.map(u=>u.isInteger===!0?An(u):null),a=o.isInteger===!0?An(o):null;if(a!==null&&!s.includes(null)){let u=0n;for(let c of s)u=u*a+c;return fo([...r,e],i.number(u))}if(r.length>phr||!Rjt(o)||!r.every(Rjt))return;let l=r.length,g=i.function("Add",r.map((u,c)=>{let d=l-1-c;if(d===0)return u;let I=d===1?o:i.function("Power",[o,i.number(d)]);return i.function("Multiply",[u,I])}));return n?g.N():g.evaluate()}},DigitSum:{description:"Return the sum of the digits of `n` in the given `base` (default 10). The sign of `n` is ignored. With a third argument `count`, sum only the first `count` digits (most-significant first), or the last `|count|` when `count` is negative; a `count` past the digit count sums them all.",signature:"(n: broadcastable<integer>, base: broadcastable<integer>?, count: broadcastable<integer>?) -> integer",parameters:{n:{description:"The integer whose digits are summed; its sign is ignored.",sample:"1234"},base:{description:"The base, at least 2; 10 by default.",sample:"10"},count:{description:"The number of digits summed, the first ones, or the last ones when it is negative.",sample:"2"}},examples:["DigitSum(1234)  // 10","DigitSum(1234, 10, 2)  // 3"],evaluate:ks(([t,e,i],{engine:n})=>{let r=An(t);if(r===null)return;let o=e===void 0?10n:An(e);if(o===null||o<2n)return;let s=r<0n?-r:r;if(!(WAe(s,o)>gH)){if(i!==void 0){let a=An(i);if(a===null)return;let l=I_e(s,o,n._deadline).reverse(),g=a>=0n?l.slice(0,a>BigInt(l.length)?l.length:Number(a)):l.slice(-a>BigInt(l.length)?0:l.length+Number(a));return n.number(g.reduce((u,c)=>u+c,0n))}return n.number(Ghr(s,o,n._deadline))}})},DivisorSigma:{description:"The divisor function σ_k(n) = Σ_{d | n} dᵏ over the positive divisors of `n`. σ₀ counts divisors, σ₁ sums them. A negative `k` sums reciprocal powers, a rational: `DivisorSigma(-1, 12)` is 7/3. The sign of `n` is ignored, as for `Divisors` and `PrimeOmega`; `DivisorSigma(k, 0)` is undefined.",signature:"(k: broadcastable<integer>, n: broadcastable<integer>) -> rational",parameters:{k:{description:"The power of each divisor; 0 counts the divisors, and a negative one sums reciprocal powers.",sample:"2"},n:{description:"The integer whose positive divisors are summed; its sign is ignored, and 0 stays unevaluated.",sample:"6"}},type:([t],e)=>ye.forResult(t!==void 0&&Ad(bg(t))===!0?"integer":"rational",e.engine._typeResolver),examples:["DivisorSigma(2, 6)  // 50","DivisorSigma(-1, 12)  // 7/3"],evaluate:ks(([t,e],{engine:i})=>{let n=An(t),r=An(e);if(n===null||r===null)return;let o=r<0n?-r:r;if(o===0n)return;if(o===1n)return i.number(1);let s=n<0n?-n:n;if(n<0n&&Number(s)*Math.log10(Number(o))>d_e)return;let a=1n;for(let[u,c]of Hc(o,i._deadlineFrame))if(s===0n)a*=BigInt(c+1);else{let d=u**s;a*=(d**BigInt(c+1)-1n)/(d-1n)}if(n>=0n)return i.number(a);let[l,g]=uD(a,o**s);return i.number([l,g])})},JacobiSymbol:{description:"The Jacobi symbol (a/n) for an odd `n > 0`. Returns -1, 0, or 1. Undefined when `n` is even or non-positive.",signature:"(a: broadcastable<integer>, n: broadcastable<integer>) -> integer",parameters:{a:{description:"The integer on top of the symbol.",sample:"5"},n:{description:"The odd positive integer at the bottom of the symbol; another one stays unevaluated.",sample:"21"}},examples:["JacobiSymbol(5, 21)  // 1"],evaluate:ks(([t,e],{engine:i})=>{let n=An(t),r=An(e);if(!(n===null||r===null)&&!(r<=0n||r%2n===0n))return i.number(NUe(n,r))})},LegendreSymbol:{description:"The Legendre symbol (a/p) for an odd prime `p`. Returns -1, 0, or 1. Undefined when `p` is not an odd prime.",signature:"(a: broadcastable<integer>, p: broadcastable<integer>) -> integer",parameters:{a:{description:"The integer on top of the symbol; 0 when `p` divides it.",sample:"3"},p:{description:"The odd prime at the bottom of the symbol; another integer stays unevaluated.",sample:"7"}},examples:["LegendreSymbol(3, 7)  // -1"],evaluate:ks(([t,e],{engine:i})=>{let n=An(t),r=An(e);if(!(n===null||r===null)&&!(r<=2n||r%2n===0n||!vZ(r)))return i.number(NUe(n,r))})},MultiplicativeOrder:{description:"The multiplicative order of `a` modulo `n`: the smallest `k > 0` such that `a^k ≡ 1 (mod n)`. Undefined unless `a` and `n` are coprime. With a list of residues, `MultiplicativeOrder(a, n, [r1, r2, …])` is the smallest `k > 0` such that `a^k ≡ r_i (mod n)` for some `i` (a discrete logarithm), and is undefined when no `r_i` is a power of `a`. The sign of `n` is ignored. Undefined for `n = 0`.",signature:"(a: integer, modulus: integer, residues: list<integer>?) -> integer",parameters:{a:{description:"The base whose powers are taken.",sample:"2"},modulus:{description:"The modulus; its sign is ignored, and 0 stays unevaluated.",sample:"7"},residues:{description:"The target residues: the result is the least `k > 0` with `a^k` congruent to one of them; by default, 1.",sample:"[3, 11]"}},examples:["MultiplicativeOrder(2, 7)  // 3","MultiplicativeOrder(5, 7, [3, 11])  // 2"],evaluate:ks(([t,e,i],{engine:n})=>{let r=An(t),o=An(e);if(r===null||o===null||o===0n)return;let s=o<0n?-o:o;if(i!==void 0){let u=NO(i);if(u===void 0||u.length===0)return;let c=[];for(let I of u){let h=I.isInteger===!0?An(I):null;if(h===null)return;c.push(h)}let d=gWn(r,s,c,n._deadlineFrame);return d===void 0?void 0:n.number(d)}if(s===1n)return n.number(1);let a=(r%s+s)%s;if(tg(a,s)!==1n)return;let l=Hjt(s,n._deadlineFrame);if(l===1n)return n.number(1);let g=l;for(let[u]of Hc(l,n._deadlineFrame))for(;g%u===0n&&As(a,g/u,s)===1n;)Ht(n._deadlineFrame),g/=u;return n.number(g)})},PrimitiveRoot:{description:"The smallest primitive root modulo `n` (a generator of the multiplicative group of integers mod `n`), or undefined if none exists (which happens unless `n` is 1, 2, 4, pᵏ, or 2pᵏ for an odd prime p). The sign of `n` is ignored, and `PrimitiveRoot(1)` is 0. Undefined for `n = 0`.",signature:"(broadcastable<integer>) -> integer",examples:["PrimitiveRoot(7)  // 3"],parameters:[{description:"The modulus. Its sign is ignored; it stays unevaluated at 0.",sample:"7"}],evaluate:ks(([t],{engine:e})=>{let i=An(t);if(i===null||i===0n)return;let n=i<0n?-i:i;if(n===1n)return e.number(0);if(n===2n)return e.number(1);if(n===4n)return e.number(3);if(!Vhr(n,e._deadlineFrame))return;let r=Xjt(n,e._deadlineFrame),o=[...Hc(r,e._deadlineFrame).keys()],s=0;for(let a=2n;a<n;a++){if((++s&1023)===0&&(Ht(e._deadlineFrame),s>AZ))throw new Bn({message:`PrimitiveRoot: exceeded ${AZ} iterations`,cause:"iteration-limit-exceeded"});if(tg(a,n)===1n&&o.every(l=>As(a,r/l,n)!==1n))return e.number(a)}})},PrimitiveRootList:{description:"The sorted list of all primitive roots modulo `n`: the generators of the multiplicative group of integers mod `n`. The list is empty when there is none (unless `n` is 1, 2, 4, pᵏ, or 2pᵏ for an odd prime p), and for `n = 0`. `PrimitiveRootList(1)` is `[0]`, as `PrimitiveRoot(1)` is 0. The sign of `n` is ignored. Undefined when `n` cannot be factored or there are too many roots to list.",signature:"(broadcastable<integer>) -> list<integer>",parameters:[{description:"The modulus. Its sign is ignored; 0 gives the empty list.",sample:"7"}],examples:["PrimitiveRootList(7)  // [3, 5]","PrimitiveRootList(8)  // []"],evaluate:ks(([t],{engine:e})=>{let i=t.isInteger===!0?An(t):null;if(i===null)return;let n=cWn(i,e._deadlineFrame);if(n!==void 0)return e.function("List",n.map(r=>e.number(r)))})},RationalReconstruction:{description:"The rational `p/q` with `p ≡ a·q (mod m)` and `|p|, q ≤ ⌊√((m − 1)/2)⌋`, the unique such fraction in lowest terms when it exists (Wang's algorithm). Undefined for `m < 1` or when there is none.",signature:"(a: broadcastable<integer>, modulus: broadcastable<integer>) -> rational",parameters:{a:{description:"The residue to reconstruct.",sample:"6"},modulus:{description:"The modulus `m`, at least 1; it bounds the numerator and the denominator by the square root of `(m - 1)/2`.",sample:"11"}},examples:["RationalReconstruction(6, 11)  // 1/2"],evaluate:ks(([t,e],{engine:i,numericApproximation:n})=>{let r=t.isInteger===!0?An(t):null,o=e.isInteger===!0?An(e):null;if(r===null||o===null)return;let s=dWn(r,o);if(s===void 0)return;let a=i.number([s[0],s[1]]);return n?a.N():a})},DirichletCharacter:{description:"The Dirichlet character χ_j(n) modulo `k`, the `j`-th of the φ(k) characters (Wolfram's indexing, `j = 1` the principal character). Zero where gcd(n, k) > 1; otherwise a root of unity.",signature:"(k: broadcastable<integer>, j: broadcastable<integer>, n: broadcastable<integer>) -> number",parameters:{k:{description:"The modulus of the character, at least 1.",sample:"5"},j:{description:"The index of the character, from 1 (the principal character) to φ(k); another one stays unevaluated.",sample:"2"},n:{description:"The integer at which the character is evaluated.",sample:"2"}},examples:["DirichletCharacter(5, 2, 2)  // i","DirichletCharacter(7, 3, 3)  // e^(2πi/3)"],evaluate:ks(([t,e,i],{engine:n,numericApproximation:r})=>{let o=Tjt(t,e),s=An(i);if(o===void 0||s===null||i.isInteger!==!0)return;let[a,l]=o,g=XDi(n,z$(a,l,Number((s%BigInt(a)+BigInt(a))%BigInt(a))));return r?g.N():g})},DirichletL:{description:"The Dirichlet L-function L(s, χ) = Σ χ(n)/nˢ (n ≥ 1) of the character χ_j modulo `k` (`DirichletCharacter(k, j, ·)`): `k^(−s) Σ_{r=1}^{k} χ(r) ζ(s, r/k)`. Entire for a non-principal character; the principal one is `ζ(s) Π_{p|k} (1 − p^(−s))`.",signature:"(k: broadcastable<integer>, j: broadcastable<integer>, s: broadcastable<number>) -> number",parameters:{k:{description:"The modulus of the character, at least 1.",sample:"4"},j:{description:"The index of the character, from 1 (the principal character) to φ(k).",sample:"2"},s:{description:"The point at which the L-function is evaluated.",sample:"2"}},examples:["DirichletL(1, 1, 2)  // π²/6","DirichletL(3, 2, -2)  // −2/9","DirichletL(5, 2, 0)  // 3/5 + i/5"],evaluate:([t,e,i],{engine:n,numericApproximation:r})=>{let o=Tjt(t,e);if(o!==void 0)return Ehr(n,o[0],o[1],i,r)}},PrimeNumber:{description:"The nth prime number. `PrimeNumber` is an alias for `NthPrime`, which is the preferred name.",signature:"(broadcastable<integer>) -> integer",parameters:[{description:"The rank of the prime, from 1; it stays unevaluated below 1.",sample:"10"}],examples:["PrimeNumber(10)  // 29"],canonical:(t,{engine:e})=>e.function("NthPrime",t)},Totient:{wikidata:"Q190026",description:"Euler's totient function φ(n): count of positive integers ≤ n that are coprime to n, for n ≥ 1; φ(0) = 0 and φ(−n) = φ(n).",signature:"(broadcastable<integer>) -> integer",parameters:[{description:"The integer `n`; φ(0) is 0, and the sign of `n` is ignored.",sample:"12"}],examples:["Totient(12)  // 4","Totient(36)  // 12"],evaluate:ks(([t],{engine:e})=>{if(t.isInteger!==!0)return;let i=An(t);if(i!==null)return i===0n?e.number(0):e.number(Xjt(i<0n?-i:i,e._deadlineFrame))})},EulerPhi:{description:"`EulerPhi` is an alias for `Totient`, which is the preferred name. Euler's totient function φ(n): count of positive integers ≤ n that are coprime to n, for n ≥ 1; φ(0) = 0 and φ(−n) = φ(n).",signature:"(broadcastable<integer>) -> integer",parameters:[{description:"The integer whose totient is computed; its sign is ignored, and φ(0) is 0.",sample:"12"}],examples:["EulerPhi(12)  // 4"],canonical:(t,{engine:e})=>e.function("Totient",t)},Sigma0:{description:"Number of positive divisors of n.",signature:"(broadcastable<integer>) -> integer",parameters:[{description:"The integer whose divisors are taken; it stays unevaluated below 1.",sample:"12"}],examples:["Sigma0(12)  // 6"],evaluate:ks(([t],{engine:e})=>{let i=An(t);if(!(i===null||i<1))return e.number(Yhr(i,e._deadlineFrame))})},Sigma1:{description:"Sum of positive divisors of n.",signature:"(broadcastable<integer>) -> integer",parameters:[{description:"The integer whose divisors are taken; it stays unevaluated below 1.",sample:"12"}],examples:["Sigma1(12)  // 28","Sigma1(6)  // 12"],evaluate:ks(([t],{engine:e})=>{let i=An(t);if(!(i===null||i<1))return e.number(m_e(i,e._deadlineFrame))})},SigmaMinus1:{description:"Sum of reciprocals of positive divisors of n.",signature:"(broadcastable<integer>) -> rational",parameters:[{description:"The integer whose divisors are taken; it stays unevaluated below 1.",sample:"12"}],examples:["SigmaMinus1(12)  // 7/3","SigmaMinus1(6)  // 2"],evaluate:ks(([t],{engine:e,numericApproximation:i})=>{let n=An(t);if(n===null||n<1)return;let r=e.number([m_e(n,e._deadlineFrame),n]);return i?r.N():r})},IsPerfect:{wikidata:"Q170043",description:'Returns "True" if n is a perfect number, a positive integer which equals the sum of all its divisors.',signature:"(broadcastable<integer>) -> boolean",parameters:[{description:"The integer to test; one below 1 is not perfect.",sample:"28"}],examples:['IsPerfect(28)  // "True"'],evaluate:([t],{engine:e})=>{let i=An(t);if(i!==null)return i<1n?e.False:e.symbol(m_e(i,e._deadlineFrame)===2n*i?"True":"False")}},Eulerian:{description:"Eulerian number A(n, m): number of permutations of {1..n} with exactly m ascents.",signature:"(n: broadcastable<integer>, m: broadcastable<integer>) -> integer",parameters:{n:{description:"The number of elements permuted, at least 0.",sample:"4"},m:{description:"The number of ascents, at least 0; the value is 0 from `m = n` on (for `n ≥ 1`).",sample:"1"}},examples:["Eulerian(4, 1)  // 11","Eulerian(5, 2)  // 66"],evaluate:ks(([t,e],{engine:i})=>{let n=An(t),r=An(e);if(n===null||r===null||n<0n||r<0n)return;if(n===0n)return i.number(r===0n?1:0);if(r>=n)return i.number(0);if(r===0n)return i.number(1);let o=Number(n),s=Number(r);if(lH(c_e(o-1,s),MAe(o)))return;let a=[1n],l=0;for(let g=2;g<=o;g++){let u=Math.min(g-1,s),c=new Array(u+1);c[0]=1n;for(let d=1;d<=u;d++){Z1("Eulerian",++l,i._deadlineFrame);let I=a[d]??0n,h=a[d-1]??0n;c[d]=BigInt(d+1)*I+BigInt(g-d)*h}a=c}return i.number(a[s]??0n)})},Stirling:{description:"Stirling number of the second kind S(n, m): ways to partition n elements into m non-empty subsets.",signature:"(n: broadcastable<integer>, m: broadcastable<integer>) -> integer",parameters:{n:{description:"The number of elements, at least 0.",sample:"5"},m:{description:"The number of subsets, at least 0; past `n` the value is 0.",sample:"2"}},examples:["Stirling(5, 2)  // 15"],evaluate:ks(([t,e],{engine:i})=>{let n=An(t),r=An(e);if(n===null||r===null||n<0n||r<0n)return;if(r>n)return i.number(0);if(n===0n)return i.number(1);if(r===0n)return i.number(0);if(r===1n||r===n)return i.number(1);let o=Number(n),s=Number(r);if(lH(c_e(o,s),o*Math.log10(Math.max(s,2))))return;let a=[1n],l=0;for(let g=1;g<=o;g++){let u=Math.min(g,s),c=new Array(u+1);c[0]=0n;for(let d=1;d<=u;d++){Z1("Stirling",++l,i._deadlineFrame);let I=a[d]??0n,h=a[d-1]??0n;c[d]=BigInt(d)*I+h}a=c}return i.number(a[s]??0n)})},StirlingS2:{description:"`StirlingS2` is an alias for `Stirling`, which is the preferred name. Returns the Stirling number of the second kind S(n, m).",signature:"(n: broadcastable<integer>, m: broadcastable<integer>) -> integer",parameters:{n:{description:"The number of elements, at least 0.",sample:"5"},m:{description:"The number of subsets, at least 0; past `n` the value is 0.",sample:"2"}},examples:["StirlingS2(6, 3)  // 90"],canonical:(t,{engine:e})=>e.function("Stirling",t)},StirlingS1:{description:"Signed Stirling number of the first kind s(n, m): the coefficient of x^m in the falling factorial x(x−1)…(x−n+1). Its absolute value counts the permutations of n elements with exactly m disjoint cycles.",signature:"(n: broadcastable<integer>, m: broadcastable<integer>) -> integer",parameters:{n:{description:"The number of elements, at least 0.",sample:"5"},m:{description:"The number of cycles, at least 0; past `n` the value is 0.",sample:"2"}},examples:["StirlingS1(5, 2)  // -50"],evaluate:ks(([t,e],{engine:i})=>{let n=An(t),r=An(e);if(n===null||r===null||n<0n||r<0n)return;if(r>n)return i.number(0);if(n===0n)return i.number(1);if(r===0n)return i.number(0);if(r===n)return i.number(1);let o=Number(n),s=Number(r);if(lH(c_e(o,s),MAe(o)))return;let a=[1n],l=0;for(let g=1;g<=o;g++){let u=Math.min(g,s),c=new Array(u+1);c[0]=0n;for(let d=1;d<=u;d++){Z1("StirlingS1",++l,i._deadlineFrame);let I=a[d]??0n,h=a[d-1]??0n;c[d]=h-BigInt(g-1)*I}a=c}return i.number(a[s]??0n)})},NPartition:{description:"Number of integer partitions of n, for n ≥ 0; it is 0 for n < 0.",signature:"(broadcastable<integer>) -> integer",parameters:[{description:"The integer to partition; a negative one gives 0.",sample:"5"}],examples:["NPartition(5)  // 7","NPartition(10)  // 42"],evaluate:ks(([t],{engine:e})=>{if(t.isInteger!==!0)return;let i=An(t);if(i===null)return;if(i<0n)return e.number(0);let n=Number(i),r=Math.PI*Math.sqrt(2*n/3)/Math.LN10+1;if(lH(n*(2*Math.sqrt(n)+2),r))return;let o=new Array(n+1);o[0]=1n;let s=0;for(let a=1;a<=n;a++){let l=0n;for(let g=1;;g++){Z1("NPartition",++s,e._deadlineFrame);let u=g*(3*g-1)/2,c=g*(3*g+1)/2;if(u>a)break;let d=g%2===0?-1n:1n;l+=d*o[a-u],c<=a&&(l+=d*o[a-c])}o[a]=l}return e.number(o[n])})},PartitionsQ:{description:"Number of partitions of n into distinct parts (equivalently, into odd parts), q(n); it is 0 for n < 0. The Wolfram Language `PartitionsQ`.",signature:"(broadcastable<integer>) -> integer",examples:["PartitionsQ(10)  // 10"],parameters:[{description:"The integer to partition; a negative one gives 0.",sample:"10"}],evaluate:ks(([t],{engine:e})=>{if(t.isInteger!==!0)return;let i=An(t);if(i===null)return;if(i<0n)return e.number(0);let n=Number(i),r=Math.PI*Math.sqrt(n/3)/Math.LN10+1;if(lH(n*(2*Math.sqrt(n)+2),r))return;let o=new Array(n+1);o[0]=1n;let s=0;for(let a=1;a<=n;a++){let l=0n;for(let g=1;;g++){Z1("PartitionsQ",++s,e._deadlineFrame);let u=g*(3*g-1)/2,c=g*(3*g+1)/2;if(u>a)break;let d=g%2===0?-1n:1n;l+=d*o[a-u],c<=a&&(l+=d*o[a-c]),a===2*u&&(l-=d),a===2*c&&(l-=d)}o[a]=l}return e.number(o[n])})},PartitionsP:{description:"`PartitionsP` is an alias for `NPartition`, which is the preferred name. Number of integer partitions of n, for n ≥ 0; it is 0 for n < 0.",signature:"(broadcastable<integer>) -> integer",examples:["PartitionsP(5)  // 7"],parameters:[{description:"The integer to partition; a negative one gives 0.",sample:"5"}],canonical:(t,{engine:e})=>e.function("NPartition",t)},IsTriangular:{description:"True if n is a triangular number.",signature:"(broadcastable<integer>) -> boolean",parameters:[{description:"The integer to test; one below 1 is not triangular.",sample:"10"}],examples:['IsTriangular(10)  // "True"'],evaluate:([t],{engine:e})=>{if(!E(t))return;let i=An(t);if(i===null||i<1n)return e.False;let n=8n*i+1n,r=BigInt(e.bignum(n).sqrt(e.precision).toFixed(0));return e.symbol(r*r===n&&(r-1n)%2n===0n?"True":"False")}},IsSquare:{description:"True if n is a perfect square.",signature:"(broadcastable<integer>) -> boolean",parameters:[{description:"The integer to test; 0 is a square, a negative integer is not.",sample:"49"}],examples:['IsSquare(49)  // "True"'],evaluate:([t],{engine:e})=>{if(!E(t))return;let i=An(t);if(i===null||i<0n)return e.False;let n=BigInt(e.bignum(i).sqrt(e.precision).toFixed(0));return e.symbol(n*n===i?"True":"False")}},IsOctahedral:{description:"True if n is an octahedral number.",signature:"(broadcastable<integer>) -> boolean",parameters:[{description:"The integer to test; one below 1 is not octahedral.",sample:"19"}],examples:['IsOctahedral(19)  // "True"'],evaluate:([t],{engine:e})=>{if(!E(t))return;let i=An(t);if(i===null||i<1n)return e.False;let n=3n*i,r=BigInt(e.bignum(n/2n).cbrt(e.precision).toFixed(0));for(let o=r-2n;o<=r+2n;o++)if(!(o<1n)&&2n*o*o*o+o===n)return e.True;return e.False}},IsCenteredSquare:{description:"True if n is a centered square number, n = t² + (t + 1)² for an integer t ≥ 0: 1, 5, 13, 25, 41, ...",signature:"(broadcastable<integer>) -> boolean",parameters:[{description:"The integer to test; one below 1 is not a centered square.",sample:"25"}],examples:['IsCenteredSquare(25)  // "True"'],evaluate:([t],{engine:e})=>{if(!E(t))return;let i=An(t);if(i===null||i<1n)return e.False;let n=2n*i-1n,r=Djt(n);return r*r===n?e.True:e.False}},IsHappy:{wikidata:"Q44535",description:"True if n is a happy number, a number which eventually reaches 1 when the number is replaced by the sum of the square of each digit",signature:"(broadcastable<integer>) -> boolean",parameters:[{description:"The integer to test; one below 1 is not happy.",sample:"19"}],examples:['IsHappy(19)  // "True"','IsHappy(4)  // "False"'],evaluate:([t],{engine:e})=>{let i=new Set;if(!E(t))return;let n=An(t);if(n===null||n<1n)return e.False;for(;!i.has(n);){if(n===1n)return e.True;i.add(n),n=lmr(n)}return e.False}},IsAbundant:{description:"True if n is an abundant number (sum of divisors > 2n).",signature:"(broadcastable<integer>) -> boolean",parameters:[{description:"The integer to test; one below 1 is not abundant.",sample:"12"}],examples:['IsAbundant(12)  // "True"'],evaluate:([t],{engine:e})=>{if(!E(t))return;let i=An(t);if(i===null||i<1n)return e.False;let n=1n,r=0;for(let o=2n;o*o<=i;o++)if(Z1("IsAbundant",++r,e._deadlineFrame),i%o===0n){n+=o;let s=i/o;s!==o&&(n+=s)}return e.symbol(n>i?"True":"False")}}}];











var Fhr=1000n;


var Hhr=1e3,Thr=100,zhr=1e5,Khr=.25;



var Jhr=27,_hr=2e3;


var Uhr=1e3,Qhr=1e5;














var TDi=256,zjt=new Set(["Abs","Sign","Min","Max","Heaviside"]),Nyt=class extends Error{},zDi={">=":"GreaterEqual",">":"Greater","<":"Less","<=":"LessEqual"};








var mmr=new Set(["Add","Multiply","List","Equal","NotEqual","Less","LessEqual","Greater","GreaterEqual"]);








var ymr=[{Expand:{description:["Expand out products and positive integer powers.","The arguments of other functions are left as they are: `ExpandAll` expands them too."],examples:["Expand((x + 1) * (x - 2))","Expand((a + b)^3)"],parameters:[{description:"The expression to expand.",sample:"(x + 1)^2"}],lazy:!0,inspectsErrors:!0,signature:"(value)-> value",evaluate:([t])=>rte(la(Nf(t.canonical)))},ExpandAll:{description:["Recursively expand out products and positive integer powers, including those in the arguments of other functions."],examples:["ExpandAll(Sin((x + 1)^2))"],parameters:[{description:"The expression to expand.",sample:"sin((x + 1)^2)"}],lazy:!0,inspectsErrors:!0,signature:"(value)-> value",evaluate:([t])=>rte(vk(Nf(t.canonical)))},PiecewiseExpand:{description:"`PiecewiseExpand(expr)` rewrites `Abs`, `Sign`, `Min`, `Max` and `Heaviside`, wherever they occur in `expr`, into a conditional value `Which(c1, v1, …, True, vd)`. `Abs` and `Sign` split only for an argument known to be real. Nested occurrences combine their conditions, and the assumptions set by `ce.assume()` decide what they can: with `x > 0` assumed, `Abs(x)` is `x`. An expression with none of these functions is returned unchanged.",examples:["PiecewiseExpand(Max(x, y))","PiecewiseExpand(Heaviside(x) + Max(x, 1))"],parameters:[{description:"The expression whose absolute values, signs, minimums, maximums and Heaviside steps are rewritten.",sample:"max(x, 0)"}],lazy:!0,inspectsErrors:!0,signature:"(value) -> value",evaluate:([t])=>fmr(Nf(t.canonical))},AlgebraicGenerator:{description:"Deprecated: `AlgebraicGenerator(List(c₀, …, cₙ))` is `PolynomialRoot(c₀ + c₁t + … + cₙtⁿ, t)`, the abstract root of an irreducible polynomial with no complex embedding selected.",examples:["AlgebraicGenerator([-2, 0, 1])"],parameters:[{description:"The rational coefficients of an irreducible polynomial, from the constant term to the leading coefficient; a reducible polynomial is an error.",sample:"[-2, 0, 1]"}],lazy:!0,signature:"(list<number>) -> number",canonical:(t,{engine:e})=>{let i=e._fn("AlgebraicGenerator",[...Ra(e,t.map(n=>n.canonical),1).map(n=>jp(e,n,"list"))]);return Vxn(i)??i},evaluate:(t,{engine:e,expression:i})=>{let n=i??e.function("AlgebraicGenerator",t);return Abi(n)??n}},Factor:{description:"Factor a polynomial expression into a product of irreducible factors. Uses exact modular factorization for univariate rational polynomials within its work limits, with structural methods for other expressions. Without a variable, a factor common to every term of a sum is taken out, a term that is not a polynomial (such as sin(t)) is treated as a variable, and like terms are collected. An optional third argument selects the generator of an exact number field.",examples:["Factor(x^2 + 5x + 6)","Factor(x^4 - 1, x)","Factor(x^2 - 2, x, Sqrt(2))"],parameters:{expr:{description:"The expression to factor.",sample:"x^2 + 5x + 6"},variable:{description:"The variable of the polynomial; without it, the expression is factored in all its unknowns.",sample:"x"},generator:{description:"An algebraic number whose field the factors may use, such as `sqrt(2)` or `i`; it requires a variable, and without it the factors are over the rationals.",sample:"sqrt(2)"}},lazy:!0,inspectsErrors:!0,signature:"(expr: value, variable: symbol?, generator: value?) -> value",evaluate:([t,e,i],{expression:n})=>{if(!t)return t;if(i){n&&y(n)&&([t,e,i]=n.ops);let r=()=>t.engine._fn("Factor",[t.canonical,e.canonical,i.canonical]),o=Se(e.canonical);if(!o)return r();let s=new Set([o]);return Fxn(Nf(t.canonical,s),o,Nf(i.canonical,s))??r()}if(e){let r=Se(e.canonical);return r?rte(Zk(QO(Nf(t.canonical,new Set([r]))),r)):Nf(t.canonical)}return rte(wSn(Nf(t.canonical)))}},Together:{description:["Combine rational expressions into a single fraction over a common denominator."],examples:["Together(1 / x + 1 / (x + 1))"],parameters:[{description:"The sum of fractions to combine.",sample:"1 / x + 1 / y"}],lazy:!0,inspectsErrors:!0,signature:"(value)-> value",evaluate:([t])=>{let e=Nf(t.canonical);return e.isValid?QO(ZVe(e)):e}},Distribute:{description:["Distribute multiplication over addition.","Powers of sums are not expanded: `Expand` does that."],examples:["Distribute((a + b) * (c + d))"],parameters:[{description:"The product to distribute.",sample:"x * (y + z)"}],lazy:!0,inspectsErrors:!0,signature:"(value)-> value",evaluate:([t])=>t&&rte(gmr(Nf(t.canonical)))},PolynomialDegree:{description:"Return the degree of a polynomial with respect to a variable. A constant, `0` included, has degree 0; an expression that is not a polynomial in the variable stays unevaluated.",examples:["PolynomialDegree(x^3 + 2x + 1, x)","PolynomialDegree(x^2 * y^3, y)"],parameters:{polynomial:{description:"The polynomial.",sample:"x^3 + 2x + 1"},variable:{description:"The variable of the polynomial; without it, the variable is the only unknown, or `x` among several.",sample:"x"}},lazy:!0,signature:"(polynomial: value, variable: symbol?) -> integer",evaluate:([t,e])=>{if(!t)return;let i=vG(e,t);if(!i)return;let[n]=i.targets,{variable:r}=i,o=Tn(n,r);return o>=0?t.engine.number(o):void 0}},CoefficientList:{description:"Return the list of coefficients of a polynomial, from highest to lowest degree. A missing power has the coefficient 0, and the other unknowns go into the coefficients.",examples:["CoefficientList(x^3 + 2x + 1, x)","CoefficientList(x^2 * y + y, y)"],parameters:{polynomial:{description:"The polynomial.",sample:"x^3 + 2x + 1"},variable:{description:"The variable of the polynomial; without it, the variable is the only unknown, or `x` among several.",sample:"x"}},lazy:!0,signature:"(polynomial: value, variable: symbol?) -> list<value>",evaluate:([t,e])=>{if(!t)return;let i=vG(e,t);if(!i)return;let[n]=i.targets,{variable:r}=i,o=Sn(n,r);if(o)return t.engine.expr(["List",...o.reverse()])}},PolynomialQuotient:{description:"Return the quotient of polynomial division of dividend by divisor.",examples:["PolynomialQuotient(x^3 - 1, x - 1, x)"],parameters:{dividend:{description:"The polynomial to divide.",sample:"x^3 - 1"},divisor:{description:"The polynomial to divide by; a zero divisor leaves the call unevaluated.",sample:"x - 1"},variable:{description:"The variable of the polynomials; without it, the variable is the only unknown, or `x` among several.",sample:"x"}},lazy:!0,signature:"(dividend: value, divisor: value, variable: symbol?) -> value",evaluate:([t,e,i])=>{if(!t||!e)return;let n=vG(i,t,e);if(!n)return;let[r,o]=n.targets,{variable:s}=n;return m2(r,o,s)?.[0]}},PolynomialRemainder:{description:"Return the remainder of polynomial division of dividend by divisor.",examples:["PolynomialRemainder(x^3 + 2x + 1, x + 1, x)"],parameters:{dividend:{description:"The polynomial to divide.",sample:"x^3 + 2x + 1"},divisor:{description:"The polynomial to divide by; a zero divisor leaves the call unevaluated.",sample:"x + 1"},variable:{description:"The variable of the polynomials; without it, the variable is the only unknown, or `x` among several.",sample:"x"}},lazy:!0,signature:"(dividend: value, divisor: value, variable: symbol?) -> value",evaluate:([t,e,i])=>{if(!t||!e)return;let n=vG(i,t,e);if(!n)return;let[r,o]=n.targets,{variable:s}=n;return m2(r,o,s)?.[1]}},PolynomialGCD:{description:"Return the greatest common divisor of two polynomials, with leading coefficient 1.",examples:["PolynomialGCD(x^2 - 1, x^2 + 2x + 1, x)"],parameters:{a:{description:"The first polynomial.",sample:"x^2 - 1"},b:{description:"The second polynomial.",sample:"x^2 + 2x + 1"},variable:{description:"The variable of the polynomials; without it, the variable is the only unknown, or `x` among several.",sample:"x"}},lazy:!0,signature:"(a: value, b: value, variable: symbol?) -> value",evaluate:([t,e,i])=>{if(!t||!e)return;let n=vG(i,t,e);if(!n)return;let[r,o]=n.targets,{variable:s}=n;return XI(t.engine,[s],()=>hSn(r,o,s))}},Resultant:{description:"Return the resultant of two polynomials with respect to a variable. It is zero iff the polynomials share a common factor.",examples:["Resultant(x^2 - 1, x - 1, x)","Resultant(x^2 + y, x - y, x)"],parameters:{a:{description:"The first polynomial.",sample:"x^2 - 1"},b:{description:"The second polynomial.",sample:"x - 2"},variable:{description:"The variable of the polynomials; without it, the variable is the only unknown, or `x` among several.",sample:"x"}},lazy:!0,signature:"(a: value, b: value, variable: symbol?) -> value",evaluate:([t,e,i])=>{if(!t||!e)return;let n=vG(i,t,e);if(!n)return;let[r,o]=n.targets,{variable:s}=n;return mSn(r,o,s)}},GroebnerBasis:{description:["Return the reduced Gröbner basis of the ideal generated by a list of polynomials, as a list of polynomials sorted by decreasing leading monomial.","Over the rationals each element is a polynomial with integer coefficients and a positive leading coefficient whose coefficients have no common factor; over the integers modulo a prime each element has leading coefficient 1 and coefficients from 0 to the prime minus 1.","The basis of an inconsistent system is `[1]`, and the basis of the zero ideal is `[]`.","The expression stays unevaluated when a polynomial is not a polynomial in the variables with rational coefficients, when an option is not valid, or when the computation exceeds its work limit."],examples:["GroebnerBasis([x^2 + y^2 - 1, x - y], [x, y])",'GroebnerBasis([x^2 + y + z - 1, x + y^2 + z - 1, x + y + z^2 - 1], [x, y, z], {order -> "lex"})',"GroebnerBasis([x^2 + 1, x*y - 1], [x, y], {modulus -> 5})"],parameters:{polynomials:{description:"The generators of the ideal.",sample:"[x^2 + y^2 - 1, x - y]"},variables:{description:"The variables of the polynomials, from the largest to the smallest in the monomial order; any other symbol makes the expression stay unevaluated.",sample:"[x, y]"},options:{description:'A dictionary with the keys `order`, the monomial order `"grevlex"` (graded reverse lexicographic, the default) or `"lex"` (lexicographic), and `modulus`, `0` for the rationals (the default) or a prime `p` for the integers modulo `p`.',sample:'{order -> "lex"}'}},lazy:!0,signature:"(polynomials: value, variables: value, options: value?) -> list",evaluate:([t,e,i])=>{if(!t||!e)return;let n=t.engine,r=rbi(e.canonical);if(!y(r,"List"))return;let o=[];for(let c of r.ops){let d=Se(c);if(d===void 0||o.includes(d))return;o.push(d)}let s=i?.canonical.evaluate(),a=c=>n._fn("GroebnerBasis",[c,r,...s?[s]:[]]),l=Amr(s);if(l===void 0)return a(t.canonical);let[g,u]=XI(n,o,()=>{let c=Nf(t.canonical,new Set(o));if(!y(c,"List"))return[c,null];let d=[];for(let I of c.ops){let h=Ppt(la(I),o);if(h===null)return[c,null];if(l.modulus!==0n&&h.denominator%l.modulus===0n)return[c,null];d.push(h.poly)}return[c,d]});if(u===null)return a(g);try{let c=$Zi(u,o,{order:l.order,characteristic:l.modulus,deadline:n._deadlineFrame});return n.function("List",c.map(d=>TBe(n,d)))}catch(c){if(c instanceof Bn&&c.cause==="iteration-limit-exceeded"||c instanceof oCt)return a(g);throw c}}},Cancel:{description:"Cancel common polynomial factors in the numerator and denominator of a rational expression.",examples:["Cancel((x^2 - 1) / (x - 1), x)"],parameters:{expr:{description:"The rational expression.",sample:"(x^2 - 1) / (x - 1)"},variable:{description:"The variable of the polynomials; without it, the variable is the only unknown, or `x` among several.",sample:"x"}},lazy:!0,signature:"(expr: value, variable: symbol?) -> value",evaluate:([t,e])=>{if(!t)return;let i=vG(e,t);if(!i)return e===void 0?QO(Nf(t.canonical)):void 0;let[n]=i.targets,{variable:r}=i;return XI(t.engine,[r],()=>QO(xhe(n,r)))}},PartialFraction:{description:"Decompose a rational expression into partial fractions. A denominator that does not factor over the rationals stays as it is.",examples:["PartialFraction(1 / ((x + 1) * (x + 2)), x)","PartialFraction((x^3 + 1) / (x^2 - 1), x)"],parameters:{expr:{description:"The rational expression.",sample:"1 / ((x + 1) * (x + 2))"},variable:{description:"The variable of the polynomials; without it, the variable is the only unknown, or `x` among several.",sample:"x"}},lazy:!0,signature:"(expr: value, variable: symbol?) -> value",evaluate:([t,e])=>{if(!t)return;let i=vG(e,t);if(!i)return;let[n]=i.targets,{variable:r}=i;return KBe(n,r)}},Apart:{description:"Alias for PartialFraction. Decompose a rational expression into partial fractions.",examples:["Apart((x + 3) / ((x + 1) * (x + 2)), x)"],parameters:{expr:{description:"The rational expression.",sample:"1 / ((x + 1) * (x + 2))"},variable:{description:"The variable of the polynomials; without it, the variable is the only unknown, or `x` among several.",sample:"x"}},lazy:!0,signature:"(expr: value, variable: symbol?) -> value",evaluate:([t,e])=>{if(!t)return;let i=vG(e,t);if(!i)return;let[n]=i.targets,{variable:r}=i;return KBe(n,r)}},PolynomialRoots:{description:"Return the set of the roots of a polynomial expression. A repeated root appears once, a root with no exact form found is a numeric approximation, and a polynomial with no root stays unevaluated.",examples:["PolynomialRoots(x^2 - 5x + 6, x)","PolynomialRoots(x^2 + 1, x)"],parameters:{polynomial:{description:"The polynomial.",sample:"x^2 - 5x + 6"},variable:{description:"The variable of the polynomial; without it, the variable is the only unknown, or `x` among several.",sample:"x"}},lazy:!0,signature:"(polynomial: value, variable: symbol?) -> set<value>",evaluate:([t,e])=>{if(!t)return;let i=vG(e,t);if(!i)return;let[n]=i.targets,{variable:r}=i,o=n.polynomialRoots(r);if(!(!o||o.length===0))return t.engine.expr(["Set",...o.map(s=>s.json)])}},Discriminant:{description:"Return the discriminant of a polynomial of degree 2, 3 or 4; another degree stays unevaluated.",examples:["Discriminant(x^2 - 5x + 6, x)","Discriminant(a * x^2 + b * x + c, x)"],parameters:{polynomial:{description:"The polynomial.",sample:"x^2 - 5x + 6"},variable:{description:"The variable of the polynomial; without it, the variable is the only unknown, or `x` among several.",sample:"x"}},lazy:!0,signature:"(polynomial: value, variable: symbol?) -> value",evaluate:([t,e])=>{if(!t)return;let i=vG(e,t);if(!i)return;let[n]=i.targets,{variable:r}=i,o=Sn(n,r);if(!o)return;let s=[...o].reverse(),a=s.length-1,l=t.engine;if(a===2){let[g,u,c]=s;return u.mul(u).sub(l.number(4).mul(g).mul(c))}if(a===3){let[g,u,c,d]=s;return u.mul(u).mul(c).mul(c).sub(l.number(4).mul(g).mul(c).mul(c).mul(c)).sub(l.number(4).mul(u).mul(u).mul(u).mul(d)).add(l.number(18).mul(g).mul(u).mul(c).mul(d)).sub(l.number(27).mul(g).mul(g).mul(d).mul(d))}if(a===4){let[g,u,c,d,I]=s;return l.number(256).mul(g).mul(g).mul(g).mul(I).mul(I).mul(I).sub(l.number(192).mul(g).mul(g).mul(u).mul(d).mul(I).mul(I)).sub(l.number(128).mul(g).mul(g).mul(c).mul(c).mul(I).mul(I)).add(l.number(144).mul(g).mul(g).mul(c).mul(d).mul(d).mul(I)).sub(l.number(27).mul(g).mul(g).mul(d).mul(d).mul(d).mul(d)).add(l.number(144).mul(g).mul(u).mul(u).mul(c).mul(I).mul(I)).sub(l.number(6).mul(g).mul(u).mul(u).mul(d).mul(d).mul(I)).sub(l.number(80).mul(g).mul(u).mul(c).mul(c).mul(d).mul(I)).add(l.number(18).mul(g).mul(u).mul(c).mul(d).mul(d).mul(d)).add(l.number(16).mul(g).mul(c).mul(c).mul(c).mul(c).mul(I)).sub(l.number(4).mul(g).mul(c).mul(c).mul(c).mul(d).mul(d)).sub(l.number(27).mul(u).mul(u).mul(u).mul(u).mul(I).mul(I)).add(l.number(18).mul(u).mul(u).mul(u).mul(c).mul(d).mul(I)).sub(l.number(4).mul(u).mul(u).mul(u).mul(d).mul(d).mul(d)).sub(l.number(4).mul(u).mul(u).mul(c).mul(c).mul(c).mul(I)).add(u.mul(u).mul(c).mul(c).mul(d).mul(d))}}},Polynomial:{description:"Construct a polynomial from a list of coefficients (highest to lowest degree) and a variable.",examples:["Polynomial([1, 0, 2, 1], x)","Polynomial([a, b, c], t)"],parameters:{coefficients:{description:"The coefficients, from the highest degree to the constant term; an empty list leaves the call unevaluated.",sample:"[1, 0, 2, 1]"},variable:{description:"The variable of the polynomial.",sample:"x"}},lazy:!0,signature:"(coefficients: list<value>, variable: symbol) -> value",evaluate:([t,e])=>{if(!t||!e)return;let i=Se(e.canonical);if(!i)return;let n=t.canonical;if(!y(n,"List"))return;let r=n.ops;if(r.length===0)return;let o=[...r].reverse();return h2(o,i)}}}],Ejt=15,vmr=400,JDi=1e3,Zmr=.01,o6=new ne(3),w1=new ne(4);
















var Smr=1e3,Mmr=40,ODi=2e4,Wmr=3;




var Fmr=500,Dmr=.001,Jjt=20,Xmr=2e3,Hmr=2e4,Une=(t,e,i)=>({re:t.re.mul(e.re).sub(t.im.mul(e.im),i),im:t.re.mul(e.im).add(t.im.mul(e.re),i)});




var _jt=20,Emr=2e3,Jmr=5e3,_mr=Math.LN10;

var Omr=[[1,0],[0,1],[-1,0],[0,-1]];



var Pjt=(()=>{let t=[0];for(let e=1;e<=12;e++){let[i,n]=AA(2*e+2);t[e]=Number(i)/Number(n)/(4*e*(e+1))}return t})(),Qmr=-.16542114370045094,UDi=20,$mr=100;



var QDi=10,$Di=1e3,qDi=2;
var ipr=3;





var opr=(t,e)=>ye.forResult(hQn(t[1])===!0?Zh(t):"number",e.engine._typeResolver);

var lpr={description:"Spherical harmonic Yₗᵐ(θ, φ) = √((2l+1)/(4π) · (l−m)!/(l+m)!) Pₗᵐ(cos θ) e^(imφ), with θ the polar angle, φ the azimuth and the Condon–Shortley phase of LegendreP(l, m, x). θ and φ are in radians in every angular unit. Yₗᵐ = 0 for |m| > l. A negative or non-integer degree, or a non-integer order, stays unevaluated.",complexity:8e3,signature:"(l: broadcastable<real>, m: broadcastable<real>, theta: broadcastable<complex>, phi: broadcastable<complex>) -> number",parameters:{l:{description:"The degree l, an integer at least 0.",sample:"2"},m:{description:"The order m, an integer; |m| > l gives 0.",sample:"1"},theta:{description:"The polar angle θ.",sample:"1/2"},phi:{description:"The azimuth φ.",sample:"0"}},examples:["SphericalHarmonicY(1, 0, theta, phi)","SphericalHarmonicY(2, 1, theta, phi)","SphericalHarmonicY(1, 0, 0.5, 0)"],nanBehavior:["reject","reject","propagate","propagate"],evaluate:Bs(apr)},gpr=1e3,$jt=200;
var upr={real:[Sc(-1/0,!1,1,!1)],complex:[Sc(1,!1,1/0,!1)],poles:[1],poleType:qs},cpr={real:[Sc(-1/0,!1,1,!0)],complex:[Sc(1,!1,1/0,!1)],poles:[],poleType:"number"};




var Ipr=[{LogGamma:{description:"The analytic continuation of ln Γ(z), with its branch cut on (−∞, 0]; not `GammaLn`, the principal logarithm of Γ(z), which jumps by 2πi across the zeros of Im Γ.",complexity:8e3,signature:"(broadcastable<complex | infinity>) -> number",parameters:[{description:"The argument; the value is `+oo` at the poles of Γ, the non-positive integers.",sample:"5"}],examples:["LogGamma(5)","N(LogGamma(-2.5 + 1.5i))"],nanBehavior:"propagate",type:(t,e)=>ye.forResult("number",e.engine._typeResolver),evaluate:Xne((t,e)=>{let[i]=t,{numericApproximation:n,engine:r}=e;if(E(i)&&!i.isComplex&&i.isInteger&&i.isNonPositive)return r.PositiveInfinity;let o=o9(i,r);if(o!==void 0)return o;let s=Rn(i);if(s!==null&&s>=1&&s<=gpr&&_V(i)){let a=r.expr(["Ln",["Factorial",s-1]]);return n?a.N():a.evaluate()}if(!n&&s===null&&!(E(i)&&i.isSame(.5))){let a=BYi(r,i,"continuous");if(a!==void 0)return a}if(!n&&E(i)&&i.isSame(.5)&&_V(i))return ko(r,"Pi")?void 0:r.function("Divide",[r.function("Ln",[r.Pi]),r.number(2)]).evaluate();if(xr(n,i)&&zn(r)&&E(i)&&!i.isComplex&&Number.isFinite(i.re)&&i.re<0){let a=jin(r,i.bignumRe??r.bignum(i.re),r.precision,Jwe(e,t,0));return a===void 0?void 0:r.number(r._inexactNumericValue(a))}return xr(n,i)?Uu([i],a=>a>0?Nd(a):NaN,a=>a.isPositive()?TB(r,a,r.precision):ne.NAN,rM):void 0})},BarnesG:{description:"The Barnes G-function, the double gamma function G(z+1) = Γ(z)·G(z), G(1) = 1. G(n) is the superfactorial 1!·2!⋯(n−2)! at a positive integer n; G is entire, with zeros at the non-positive integers.",wikidata:"Q808463",complexity:8600,signature:"(broadcastable<complex | infinity>) -> number",parameters:[{description:"The argument; the value is 0 at the non-positive integers.",sample:"5"}],examples:["BarnesG(5)","N(BarnesG(1/2))"],nanBehavior:"propagate",type:(t,e)=>ye.forResult("number",e.engine._typeResolver),evaluate:Bs(([t],{numericApproximation:e,engine:i})=>{if(E(t)&&!t.isComplex&&t.isInteger&&t.isNonPositive)return fo([t],i.Zero);let n=o9(t,i);if(n!==void 0)return n;let r=Rn(t);if(r!==null&&r>=1&&r<=$jt&&_V(t))return i.number(Ojt(r));if(xr(e,t)){if(E(t)&&!t.isComplex&&zn(i)){let o=tpr(i,Kb(i,t),i.precision);return o===void 0?void 0:np(i,o)}if(E(t)&&t.isComplex){let o=cbt(i,yGe(new Ze(t.re,t.im)),epr(new Ze(t.re,t.im)));if(o===null)return;if(o!==void 0)return o}return Uu([t],o=>Ujt(new Ze(o,0)).re,void 0,Ujt)}})},LogBarnesG:{description:"The logarithm of the Barnes G-function, continued analytically with `LogGamma`: its imaginary part is not principal on the negative axis. −∞ at the zeros of G, the non-positive integers.",complexity:8600,signature:"(broadcastable<complex | infinity>) -> number",parameters:[{description:"The argument; the value is `-oo` at the non-positive integers.",sample:"5"}],examples:["LogBarnesG(5)","N(LogBarnesG(-1/2))"],nanBehavior:"propagate",type:(t,e)=>ye.forResult("number",e.engine._typeResolver),evaluate:Bs(([t],{numericApproximation:e,engine:i})=>{if(E(t)&&!t.isComplex&&t.isInteger&&t.isNonPositive)return i.NegativeInfinity;let n=o9(t,i);if(n!==void 0)return n;let r=Rn(t);if(r!==null&&r>=1&&r<=$jt&&_V(t)){let o=i.function("Ln",[i.number(Ojt(r))]);return e?o.N():o.evaluate()}if(xr(e,t)){if(E(t)&&!t.isComplex&&zn(i)){let o=Kb(i,t);if(o.isPositive()){let s=npr(i,o,i.precision);return s===void 0?void 0:np(i,s)}}return Uu([t],o=>{let s=yGe(new Ze(o,0));return s.im===0?s.re:NaN},void 0,yGe)}})},EllipticK:{description:"Complete elliptic integral of the first kind K(m), parameter convention m = k².",wikidata:"Q109752514",complexity:8600,signature:"(broadcastable<complex | infinity>) -> number",parameters:[{description:"The parameter m = k²; the value is real for m < 1, `+oo` at m = 1 and complex for m > 1.",sample:"1/2"}],examples:["EllipticK(0)","N(EllipticK(1/2))"],nanBehavior:"propagate",type:(t,e)=>ye.forResult(VB(t,upr),e.engine._typeResolver),evaluate:Bs(([t],{numericApproximation:e,engine:i})=>E(t)&&!t.isComplex&&t.isSame(1)?i.PositiveInfinity:E(t)&&t.isExact&&t.isSame(0)?e?i.Pi.div(2).N():ko(i,"Pi")?void 0:i.Pi.div(2):Ro(t)!==void 0?i.Zero:xr(e,t)?Uu([t],IYe,n=>mli(i,n,i.precision),uct):void 0)},EllipticE:{description:"Elliptic integral of the second kind: complete E(m) with one argument, incomplete E(φ|m) with two (amplitude first, parameter convention m = k², as in Mathematica).",wikidata:"Q109753012",complexity:8600,signature:"(broadcastable<complex | infinity>, broadcastable<complex | infinity>?) -> number",parameters:[{description:"Alone, the parameter m = k² of the complete integral; with a second argument, the amplitude φ, in radians.",sample:"1/2"},{description:"The parameter m = k² of the incomplete integral.",sample:"1/2"}],examples:["N(EllipticE(1/2))","N(EllipticE(Pi/4, 1/2))"],nanBehavior:"propagate",type:(t,e)=>ye.forResult(t.length===1?VB(t,cpr):"number",e.engine._typeResolver),evaluate:Bs((t,{numericApproximation:e,engine:i})=>{if(t.length===2){let[o,s]=t;if(E(o)&&!o.isComplex&&o.isSame(0))return i.Zero;let a=SW(t);return a!==void 0?a??void 0:xr(e,o,s)?Uu([o,s],jct,(l,g)=>Nmr(i,l,g,i.precision),lsi):void 0}let n=t[0];if(E(n)&&!n.isComplex&&n.isSame(1))return i.One;if(E(n)&&n.isExact&&n.isSame(0))return e?i.Pi.div(2).N():ko(i,"Pi")?void 0:i.Pi.div(2);let r=Ro(n);return r==="-oo"?i.PositiveInfinity:r!==void 0?i.ComplexInfinity:xr(e,n)?Uu([n],hYe,o=>pli(i,o,i.precision),W1e):void 0})},EllipticF:{description:"Incomplete elliptic integral of the first kind F(φ|m) (amplitude first, parameter convention m = k², as in Mathematica). F(π/2|m) = K(m).",wikidata:"Q109752309",complexity:8600,signature:"(phi: broadcastable<complex | infinity>, m: broadcastable<complex | infinity>) -> number",parameters:{phi:{description:"The amplitude φ, in radians; the value is 0 at φ = 0, and N gives K(m) at φ = π/2.",sample:"pi / 4"},m:{description:"The parameter m = k².",sample:"1/2"}},examples:["N(EllipticF(Pi/4, 1/2))"],nanBehavior:"propagate",type:(t,e)=>ye.forResult("number",e.engine._typeResolver),evaluate:Bs(([t,e],{numericApproximation:i,engine:n})=>{if(E(t)&&!t.isComplex&&t.isSame(0))return n.Zero;let r=SW([t,e]);return r!==void 0?r??void 0:xr(i,t,e)?Uu([t,e],_ct,(o,s)=>xmr(n,o,s,n.precision),asi):void 0})},EllipticPi:{description:"Elliptic integral of the third kind: complete Π(n|m) with two arguments, incomplete Π(n; φ|m) with three (characteristic first, amplitude second, parameter convention m = k², as in Mathematica).",wikidata:"Q109753363",complexity:8600,signature:"(broadcastable<complex | infinity>, broadcastable<complex | infinity>, broadcastable<complex | infinity>?) -> number",parameters:[{description:"The characteristic n; N of the complete integral is `+oo` at n = 1.",sample:"1/2"},{description:"With two arguments, the parameter m = k² of the complete integral; with three, the amplitude φ, in radians.",sample:"1/2"},{description:"The parameter m = k² of the incomplete integral.",sample:"1/2"}],examples:["N(EllipticPi(1/2, 1/2))","N(EllipticPi(1/2, Pi/4, 1/2))"],nanBehavior:"propagate",type:(t,e)=>ye.forResult("number",e.engine._typeResolver),evaluate:Bs((t,{numericApproximation:e,engine:i})=>{if(t.length===3){let[r,o,s]=t;if(E(o)&&!o.isComplex&&o.isSame(0))return i.Zero;let a=SW(t);return a!==void 0?a??void 0:xr(e,r,o,s)?Uu([r,o,s],Pct,(l,g,u)=>Bmr(i,l,g,u,i.precision),usi):void 0}let n=SW(t);return n!==void 0?n??void 0:xr(e,...t)?Uu(t,Oct,(r,o)=>jDi(i,r,o,i.precision),gsi):void 0})},AGM:{description:"Arithmetic-geometric mean. AGM(z) is shorthand for AGM(1, z) (Fungrim convention).",complexity:8500,signature:"(broadcastable<complex | infinity>, broadcastable<complex | infinity>?) -> number",parameters:[{description:"The first number, or z in AGM(1, z) when it is the only argument; the value is 0 when either number is 0.",sample:"1"},{description:"The second number; a negative number gives the complex AGM.",sample:"2"}],examples:["N(AGM(1, 2))","AGM(3, 3)"],nanBehavior:"propagate",type:(t,e)=>t.some(i=>i.facts.finite===!1)?ye.forResult("number",e.engine._typeResolver):t.every(i=>ie(i.type,wg)&&Ad(i.facts.sgn)===!0)?ye.forResult("real",e.engine._typeResolver):ye.forResult("number",e.engine._typeResolver),evaluate:Bs((t,{numericApproximation:e,engine:i})=>{let n=t.length===1?[i.One,t[0]]:[...t],r=dpr(n[0],n[1],i);if(r!==void 0)return r;if(n.some(o=>E(o)&&o.isSame(0)))return fo(n,i.Zero);if(n[0].isSame(n[1]))return fo(n,n[0]);if(xr(e,...t))return Uu(n,exe,(o,s)=>hli(o,s,i.precision),rsi)})},Hypergeometric2F1:{description:"Gauss hypergeometric function ₂F₁(a, b; c; z).",wikidata:"Q21028472",complexity:8700,signature:"(a: broadcastable<complex | infinity>, b: broadcastable<complex | infinity>, c: broadcastable<complex | infinity>, z: broadcastable<complex | infinity>) -> number",parameters:{a:{description:"The first numerator parameter.",sample:"1"},b:{description:"The second numerator parameter.",sample:"1"},c:{description:"The denominator parameter.",sample:"2"},z:{description:"The argument; the value is 1 at z = 0, and complex on the cut z > 1.",sample:"1/2"}},examples:["N(Hypergeometric2F1(1, 1, 2, 1/2))","Hypergeometric2F1(1, 2, 2, x)"],nanBehavior:"propagate",type:(t,e)=>ye.forResult(Zh(t),e.engine._typeResolver),evaluate:Bs((t,{numericApproximation:e,engine:i})=>{let n=t[3];if(E(n)&&!n.isComplex&&n.isSame(0))return fo(t,i.One);let r=SW(t);if(r!==void 0)return r??void 0;let o=E(n)&&!n.isComplex&&n.re>1;for(let[s,a]of[[0,1],[1,0]])if(!o&&t[a].isSame(t[2])&&!qjt(t[2])&&!A_e(t[2])&&!A_e(t[s]))return fo(t,i.function("Power",[i.function("Subtract",[i.One,n]),i.function("Negate",[t[s]])]).evaluate({numericApproximation:e}));return xr(e,...t)?Uu(t,Uct,(s,a,l,g)=>Zli(i,s,a,l,g,i.precision),(s,a,l,g)=>ule(s,a,l,g)):void 0})},AppellF1:{description:"Appell hypergeometric function F₁(a; b₁, b₂; c; x, y), double series for |x|, |y| < 1.",wikidata:"Q4780998",complexity:8800,signature:"(a: broadcastable<complex | infinity>, b1: broadcastable<complex | infinity>, b2: broadcastable<complex | infinity>, c: broadcastable<complex | infinity>, x: broadcastable<complex | infinity>, y: broadcastable<complex | infinity>) -> number",parameters:{a:{description:"The parameter a.",sample:"1"},b1:{description:"The parameter b₁, paired with x.",sample:"1"},b2:{description:"The parameter b₂, paired with y.",sample:"1"},c:{description:"The denominator parameter c.",sample:"2"},x:{description:"The first argument, |x| < 1; outside the disk the call stays unevaluated.",sample:"1/2"},y:{description:"The second argument, |y| < 1; outside the disk the call stays unevaluated.",sample:"1/4"}},examples:["N(AppellF1(1, 1, 1, 2, 1/2, 1/4))"],nanBehavior:"propagate",type:(t,e)=>ye.forResult(Zh(t),e.engine._typeResolver),evaluate:(t,{numericApproximation:e,engine:i})=>{let[,,,,n,r]=t;if(E(n)&&!n.isComplex&&n.isSame(0)&&E(r)&&!r.isComplex&&r.isSame(0))return i.One;let o=SW(t);return o!==void 0?o??void 0:xr(e,...t)?Uu(t,Vnn,void 0,rqi):void 0}},PolyLog:{description:"Polylogarithm Liₛ(z) = Σ_{k≥1} zᵏ/kˢ, at any real or complex order s.",wikidata:"Q1238449",complexity:8700,signature:"(s: broadcastable<complex | infinity>, z: broadcastable<complex | infinity>) -> number",parameters:{s:{description:"The order s.",sample:"2"},z:{description:"The argument; the value is 0 at z = 0, ζ(s) at z = 1 when s > 1, and complex on the cut z > 1.",sample:"1/2"}},examples:["PolyLog(2, 1)","N(PolyLog(2, 1/2))"],nanBehavior:"propagate",type:([t,e],i)=>{if(t!==void 0&&e!==void 0&&Qo(e)===1&&t.structureOf?.()?.kind==="number"&&ie(t.type,"real")&&(Sd(t.type)?.hi??1/0)<=1)return ye.forResult("number",i.engine._typeResolver);let n=Zh([t,e]);if(t!==void 0&&e!==void 0&&ie(n,"real")){let r=Qo(t);if(!((Sd(e.type)?.hi??1/0)<=1||r!==void 0&&Number.isInteger(r)&&r<=0))return ye.forResult("number",i.engine._typeResolver)}return ye.forResult(n,i.engine._typeResolver)},evaluate:Bs((t,{numericApproximation:e,engine:i})=>{let[n,r]=t;if(E(r)&&!r.isComplex&&r.isSame(0))return fo(t,i.Zero);let o=SW(t);if(o!==void 0)return o??void 0;let s=hpr(i,n,r);if(s!==void 0)return fo(t,s.evaluate({numericApproximation:e}));if(xr(e,n,r)&&E(n)&&!n.isComplex&&E(r)&&!r.isComplex&&Math.abs(r.re)<1&&zn(i)){let l=inn(i,oA(i,n),oA(i,r),i.precision);if(l===null)return;if(l!==void 0)return np(i,l)}let a=Rn(n);return a!==null&&a>=2?xr(e,n,r)?Uu([n,r],Oai,void 0,gct):void 0:xr(e,n,r)?Uu([n,r],v0t,void 0,y0t):void 0})},StieltjesGamma:{description:"Generalized Stieltjes constants γₙ(a), the Laurent coefficients of ζ(s, a) at s = 1: ζ(s, a) = 1/(s−1) + Σₙ (−1)ⁿ γₙ(a)(s−1)ⁿ/n!. StieltjesGamma(n) is γₙ = γₙ(1), and γ₀ is Euler's constant.",examples:["StieltjesGamma(0)","N(StieltjesGamma(1))","N(StieltjesGamma(2, 1/2))"],complexity:8700,signature:"(n: broadcastable<integer>, a: broadcastable<number>?) -> number",parameters:{n:{description:"The index n, at least 0; a negative index stays unevaluated.",sample:"1"},a:{description:"The shift a, 1 by default; the value is `~oo` at a non-positive integer.",sample:"1/2"}},nanBehavior:"propagate",evaluate:(t,{numericApproximation:e,engine:i})=>{let[n,r]=t,o=Rn(n);if(o===null||o<0)return;if(r!==void 0&&E(r)&&!r.isComplex&&(r.isExact?r.isInteger===!0:r.bignumRe?.isInteger()??Number.isInteger(r.re))&&r.re<=0)return i.ComplexInfinity;if(o===0){if(r===void 0||E(r)&&r.isSame(1))return xr(e,...t)?i.symbol("EulerGamma").N():i.symbol("EulerGamma");let g=i.function("Negate",[i.function("PolyGamma",[i.Zero,r])]).evaluate({numericApproximation:e});if(!e||E(g))return g}if(r!==void 0&&E(r)&&r.isExact&&r.isSame(1))return i.function("StieltjesGamma",[n]).evaluate({numericApproximation:e});if(!xr(e,...t)||o>hIe||r!==void 0&&!E(r))return;let s=r===void 0?1:r.re,a=r===void 0?0:r.im;if(!Number.isFinite(s)||!Number.isFinite(a))return;if(a===0&&s>0){let g=!zn(i),u=Qsi(o,r===void 0?[1n,1n]:oA(i,r),g?17:i.precision,i._deadlineFrame);if(u!==void 0)return g?i.number(u.toNumber()):np(i,u);if(!g)return}let l=xct(o,new Ze(s,a));if(l!==void 0)return Rk(i,l,a===0&&s>0)}},ClausenCl:{description:"Clausen function Clₙ(θ) of integer order n ≥ 1 and real θ: Im Liₙ(e^{iθ}) = Σ sin(kθ)/kⁿ for even n, Re Liₙ(e^{iθ}) = Σ cos(kθ)/kⁿ for odd n. A real θ follows the engine precision.",complexity:8700,signature:"(n: broadcastable<integer>, theta: broadcastable<real>) -> number",parameters:{n:{description:"The order n, at least 1; a smaller order stays unevaluated.",sample:"2"},theta:{description:"The angle θ, in radians; Cl₁ is `+oo` at θ = 0.",sample:"pi / 2"}},examples:["[ClausenCl(2, 1), ClausenCl(3, 0), N(ClausenCl(2, 1))]"],nanBehavior:"propagate",type:([t,e],i)=>{let n=t===void 0?void 0:Qo(t),r=Zh([t,e]),o=n!==void 0&&Number.isInteger(n)&&n>=2;return ye.forResult(o&&ie(r,"real")?"real":"number",i.engine._typeResolver)},evaluate:Bs((t,{numericApproximation:e,engine:i,expression:n})=>{let[r,o]=t;if(!E(r)||r.isComplex)return;let s=Rn(r);if(s===null||s<1)return;let a=s%2===0,l=e||Yd(t),g=xst(o)??(y(n)&&n.nops===2?xst(n.op2):void 0),u=g!==void 0&&g[0]<0n&&a?-1:1,c=g===void 0?void 0:g[0]===0n?"zero":g[0]===g[1]?"pi":g[1]===2n*(g[0]<0n?-g[0]:g[0])?"half-pi":g[1]===3n&&(g[0]===1n||g[0]===-1n)?"third-pi":void 0;if(c==="zero"||E(o)&&!o.isComplex&&o.isSame(0)){if(s===1)return i.PositiveInfinity;let I=a?i.Zero:i.function("Zeta",[r]);return fo(t,I.evaluate({numericApproximation:l}))}let d=()=>s===1?i.function("Ln",[i.number(2)]):i.number(1).sub(i.number(2).pow(i.number(1-s))).mul(i.function("Zeta",[r]));if(c==="pi"){let I=a?i.Zero:d().neg();return fo(t,I.evaluate({numericApproximation:l}))}if(c==="half-pi"){let I=a?i.function("DirichletBeta",[r]).mul(u):d().mul(i.number(2).pow(i.number(-s))).neg();return fo(t,I.evaluate({numericApproximation:l}))}if(c==="third-pi"&&s===1)return fo(t,i.Zero);if(xr(e,r,o)){if(E(o)&&!o.isComplex&&zn(i)){let I=nKn(i,s,Kb(i,o),i.precision);return I===void 0?void 0:np(i,I)}return Uu([r,o],eMe)}})},Hypergeometric1F1:{description:"Kummer confluent hypergeometric function ₁F₁(a; b; z) = M(a, b, z).",wikidata:"Q783948",complexity:8700,signature:"(a: broadcastable<complex | infinity>, b: broadcastable<complex | infinity>, z: broadcastable<complex | infinity>) -> number",parameters:{a:{description:"The numerator parameter.",sample:"1"},b:{description:"The denominator parameter.",sample:"2"},z:{description:"The argument; the value is 1 at z = 0.",sample:"1"}},examples:["N(Hypergeometric1F1(1, 2, 1))","Hypergeometric1F1(2, 2, x)"],nanBehavior:"propagate",type:(t,e)=>ye.forResult(Zh(t),e.engine._typeResolver),evaluate:Bs((t,{numericApproximation:e,engine:i})=>{let n=t[2];if(E(n)&&!n.isComplex&&n.isSame(0))return fo(t,i.One);let r=SW(t);return r!==void 0?r??void 0:t[0].isSame(t[1])&&!qjt(t[0])&&!A_e(t[0])?fo(t,i.function("Exp",[n]).evaluate({numericApproximation:e})):xr(e,...t)?Uu(t,Qct,(o,s,a)=>wli(i,o,s,a,i.precision),csi):void 0})},JacobiTheta:{description:"Jacobi theta function θⱼ(z, τ), j ∈ {1,2,3,4}, nome q = e^{iπτ} (Fungrim convention).",wikidata:"Q17098064",complexity:8800,signature:"(j: broadcastable<number>, z: broadcastable<complex | infinity>, tau: broadcastable<complex | infinity>, r: broadcastable<number>?) -> number",parameters:{j:{description:"The index j of the function, 1, 2, 3 or 4; another value stays unevaluated.",sample:"3"},z:{description:"The argument z; θ₃ and θ₄ have period 1 in z.",sample:"0"},tau:{description:"The lattice parameter τ, with Im(τ) > 0; the nome is q = e^{iπτ}.",sample:"i"},r:{description:"The order of the derivative in z; only 0 is implemented, another order stays unevaluated.",sample:"0"}},examples:["N(JacobiTheta(3, 0, i))"],nanBehavior:"propagate",type:(t,e)=>ye.forResult("number",e.engine._typeResolver),evaluate:(t,{numericApproximation:e,engine:i})=>{let n=Rn(t[0]);if(n===null||n<1||n>4||t[3]!==void 0&&!t[3].isSame(0))return;let r=SW([t[1],t[2]]);if(r!==void 0)return r??void 0;if(!xr(e,t[1],t[2]))return;let[o,s]=[t[1],t[2]];if(zn(i)&&E(o)&&E(s)&&s.im>0&&Number.isFinite(o.re)&&Number.isFinite(o.im)&&Number.isFinite(s.re)&&Number.isFinite(s.im)){let a=C_e(i,o.numericValue),l=C_e(i,s.numericValue),g=Umr(i,n,a.re,a.im,l.re,l.im,i.precision);return g===void 0?void 0:i.number(i._inexactNumericValue(g))}return Uu([t[1],t[2]],(a,l)=>hBt(n,i.complex(a,0),i.complex(l,0)),void 0,(a,l)=>hBt(n,a,l))}},DedekindEta:{description:"Dedekind eta function η(τ), Im(τ) > 0.",wikidata:"Q1182161",complexity:8800,signature:"(broadcastable<complex | infinity>) -> number",parameters:[{description:"The point τ of the upper half-plane; a τ with Im(τ) ≤ 0 stays unevaluated.",sample:"i"}],examples:["N(DedekindEta(i))"],nanBehavior:"propagate",type:(t,e)=>ye.forResult("number",e.engine._typeResolver),evaluate:([t],{numericApproximation:e,engine:i})=>{let n=Ro(t);if(n==="~oo")return i.Zero;if(n===void 0&&xr(e,t)){if(zn(i)&&E(t)&&t.isComplex&&t.im>0&&Number.isFinite(t.re)&&Number.isFinite(t.im)){let r=C_e(i,t.numericValue),o=Lmr(i,r.re,r.im,i.precision);return o===void 0?void 0:i.number(i._inexactNumericValue(o))}return Uu([t],r=>mBt(i.complex(r,0)),void 0,mBt)}}},EisensteinE:{description:"Normalized Eisenstein series Eₛ(τ) of even weight s ≥ 2, Im(τ) > 0.",complexity:8800,signature:"(s: broadcastable<number>, tau: broadcastable<complex | infinity>) -> number",parameters:{s:{description:"The weight s, an even integer at least 2; another value stays unevaluated.",sample:"4"},tau:{description:"The point τ of the upper half-plane; a τ with Im(τ) ≤ 0 stays unevaluated.",sample:"i"}},examples:["N(EisensteinE(4, i))"],nanBehavior:"propagate",type:(t,e)=>ye.forResult("number",e.engine._typeResolver),evaluate:(t,{numericApproximation:e,engine:i})=>{let n=Rn(t[0]);if(n===null||n<2||n%2!==0)return;let r=Ro(t[1]);if(r==="~oo")return i.One;if(r===void 0&&xr(e,t[1]))return Uu([t[1]],o=>pBt(n,i.complex(o,0)),void 0,o=>pBt(n,o))}},ExpIntegralEi:{description:"Exponential integral Ei(x) = PV ∫_{−∞}^x eᵗ/t dt.",wikidata:"Q1419948",complexity:7500,signature:"(broadcastable<complex | infinity>) -> number",parameters:[{description:"The argument; the value is `-oo` at 0, `+oo` at `+oo` and 0 at `-oo`.",sample:"1"}],examples:["N(ExpIntegralEi(1))","ExpIntegralEi(0)"],nanBehavior:"propagate",type:([t],e)=>t?xS(t.type,wg)===!1?ye.forResult(t.facts.finite===!0?"complex":"number",e.engine._typeResolver):t.facts.finite===!1&&t.facts.sgn==="unsigned"?ye.forResult("number",e.engine._typeResolver):ye.forResult(wg,e.engine._typeResolver):ye.forResult("number",e.engine._typeResolver),evaluate:([t],{numericApproximation:e,engine:i})=>{if(!E(t))return;let n=Ro(t);if(n==="+oo")return i.PositiveInfinity;if(n==="-oo")return i.Zero;if(n!==void 0)return i.NaN;if(!t.isComplex&&t.isSame(0))return i.NegativeInfinity;if(xr(e,t)){if(zn(i)&&!t.isComplex&&!Number.isNaN(t.re)){let r=Ymr(i,Kb(i,t),i.precision);return r===void 0?void 0:np(i,r)}return Uu([t],kct,void 0,i$i)}}},LogIntegral:{description:"Logarithmic integral li(x) = PV ∫₀ˣ dt/ln t = Ei(ln x).",wikidata:"Q1350206",complexity:7500,signature:"(broadcastable<complex | infinity>) -> number",parameters:[{description:"The argument; the value is 0 at 0 and `-oo` at 1, and a negative or non-real number stays unevaluated.",sample:"10"}],examples:["N(LogIntegral(10))","LogIntegral(1)"],nanBehavior:"propagate",type:([t],e)=>{if(t===void 0)return ye.forResult("number",e.engine._typeResolver);let i=uY(t);if(!ie(i,wg))return ye.forResult("number",e.engine._typeResolver);let n=t.facts.collection===!1&&i===t.type?t.facts.sgn:PS(i);return ye.forResult(Ad(n)===!0?wg:"number",e.engine._typeResolver)},evaluate:([t],{numericApproximation:e,engine:i})=>{if(!E(t))return;let n=Ro(t);if(n==="+oo")return i.PositiveInfinity;if(n==="-oo")return i.ComplexInfinity;if(n!==void 0)return i.NaN;if(!(t.isComplex||t.isNegative)){if(t.isSame(0))return fo([t],i.Zero);if(t.isSame(1))return i.NegativeInfinity;if(xr(e,t)){if(zn(i)&&!Number.isNaN(t.re)){let r=Vmr(i,Kb(i,t),i.precision);return r===void 0?void 0:np(i,r)}return Uu([t],lai)}}}}},{ChebyshevT:ote("ChebyshevT","Chebyshev polynomial of the first kind Tₙ(x), with Tₙ(cos θ) = cos(nθ). T₋ₙ = Tₙ.","Q620196","The degree n; a negative degree gives T₋ₙ = Tₙ. A non-integer degree stays unevaluated.",["ChebyshevT(3, x)","ChebyshevT(3, 1/2)"]),ChebyshevU:ote("ChebyshevU","Chebyshev polynomial of the second kind Uₙ(x), with Uₙ(cos θ) = sin((n+1)θ)/sin θ. U₋₁ = 0 and U₋ₙ = −Uₙ₋₂.","Q620196","The degree n; a negative degree gives U₋₁ = 0 and U₋ₙ = −Uₙ₋₂. A non-integer degree stays unevaluated.",["ChebyshevU(2, x)"]),LegendreP:ote("LegendreP","Legendre polynomial Pₙ(x), with P₀ = 1, P₁ = x and (n+1)Pₙ₊₁ = (2n+1)x Pₙ − n Pₙ₋₁. P₋ₙ = Pₙ₋₁. With three arguments, the associated Legendre function Pₙᵐ(x) = (−1)ᵐ (1 − x²)^(m/2) dᵐPₙ(x)/dxᵐ of an integer order m, with the Condon–Shortley phase (Mathematica's LegendreP[n, m, x]): LegendreP(n, 0, x) = LegendreP(n, x), Pₙ⁻ᵐ = (−1)ᵐ (n−m)!/(n+m)! Pₙᵐ, and Pₙᵐ = 0 for m > n.","Q215405","The degree n; a negative degree gives P₋ₙ = Pₙ₋₁. A non-integer degree stays unevaluated.",["LegendreP(2, x)","LegendreP(2, 1, x)","LegendreP(2, 1, 0.5)"]),SphericalHarmonicY:lpr,HermiteH:ote("HermiteH","Hermite polynomial Hₙ(x) of the physicists' convention, with H₀ = 1, H₁ = 2x and Hₙ₊₁ = 2x Hₙ − 2n Hₙ₋₁. A negative or non-integer degree stays unevaluated.","Q1047256","The degree n, at least 0; a negative or non-integer degree stays unevaluated.",["HermiteH(2, x)"]),LaguerreL:ote("LaguerreL","Laguerre polynomial Lₙ(x) = Σₖ (−1)ᵏ C(n, k) xᵏ/k!; with three arguments, the generalized Laguerre polynomial Lₙ⁽ᵃ⁾(x) = Σₖ (−1)ᵏ C(n+a, n−k) xᵏ/k!, with LaguerreL(n, 0, x) = LaguerreL(n, x). A negative or non-integer degree stays unevaluated.","Q1366960","The degree n, at least 0; a negative or non-integer degree stays unevaluated.",["LaguerreL(2, x)","LaguerreL(2, a, x)","LaguerreL(3, 1/2, 2)"])}];



var tOt=Si("collection<real>"),mpr=Si("collection<tuple<real, real>>"),ppr=Si("tuple<number, number>"),fpr=Si("list<number>");
var Cpr=Si("real<-1..1>");
var Apr=[{Erf:{description:"Gauss error function; with two arguments, Erf(z1) − Erf(z0)",examples:["Erf(0.5)","Erf(0, 1.0)"],parameters:[{description:"The point z; with two arguments, the lower point z0.",sample:"1/2"},{description:"The upper point z1: the result is Erf(z1) − Erf(z0).",sample:"1"}],complexity:7500,signature:"(broadcastable<complex | signed_infinity>, broadcastable<complex | signed_infinity>?) -> complex",nanBehavior:"propagate",type:([t,e],i)=>{if(!t||V_(t)||e!==void 0&&V_(e))return;let n=e===void 0?[t]:[t,e],r=n.map(o=>xS(o.type,wg));return r.includes(!1)?ye.forResult(n.every(o=>o.facts.finite===!0)?"complex":"number",i.engine._typeResolver):r.every(o=>o===!0)?ye.forResult("real",i.engine._typeResolver):ye.forResult("number",i.engine._typeResolver)},evaluate:Bs((t,e)=>{if(t.length===2)return utr(e,t);let[i]=t,{numericApproximation:n,engine:r}=e;if(!E(i))return;if(!i.isComplex){if(i.isSame(0))return fo([i],r.Zero);if(i.isInfinity)return i.isPositive?r.One:r.NegativeOne}if(!xr(n,i))return;let o=g1(i,s=>[0,x2e(s)],s=>[0,M2e(r,s,r.precision)]);return o!==void 0?o??void 0:da(i,s=>aQ(s),s=>q1e(r,s,r.precision),tQ)})},Erfc:{description:"Complementary error function: 1 - Erf(x)",examples:["Erfc(0.5)","Erfc(-oo)"],parameters:[{description:"The point x.",sample:"1/2"}],complexity:7500,signature:"(broadcastable<complex | signed_infinity>) -> complex",nanBehavior:"propagate",type:([t],e)=>{if(!t||V_(t))return;let i=xS(t.type,wg);return i===!1?ye.forResult(t.facts.finite===!0?"complex":"number",e.engine._typeResolver):i===!0?ye.forResult("real",e.engine._typeResolver):ye.forResult("number",e.engine._typeResolver)},evaluate:Bs(([t],{numericApproximation:e,engine:i})=>{if(!E(t))return;if(!t.isComplex){if(t.isSame(0))return fo([t],i.One);if(t.isInfinity)return t.isPositive?i.Zero:i.number(2)}if(!xr(e,t))return;let n=g1(t,r=>[1,-x2e(r)],r=>[1,M2e(i,r,i.precision).neg()]);return n!==void 0?n??void 0:da(t,r=>fle(r),r=>dli(i,r,i.precision),r=>tQ(r).neg().add(1))})},ErfInv:{description:"Inverse of the error function; with two arguments, the x with Erf(z0, x) = z, that is ErfInv(z + Erf(z0))",examples:["ErfInv(0.5)","ErfInv(1)"],parameters:[{description:"The value z, in [−1, 1] for a real result (±1 give ±∞); with two arguments, the point z0.",sample:"1/2"},{description:"The value z: the result is the x with Erf(z0, x) = z.",sample:"1/2"}],complexity:7500,signature:"(broadcastable<complex | infinity>, broadcastable<complex | infinity>?) -> number",nanBehavior:"propagate",type:([t,e],i)=>{if(!t||V_(t))return;if(e!==void 0)return V_(e)?void 0:ye.forResult("number",i.engine._typeResolver);if(t.structureOf?.()?.kind==="number"&&ie(t.type,"infinity"))return ye.forResult("nan",i.engine._typeResolver);if(t.facts.finite===!1||!ie(t.type,wg))return ye.forResult("number",i.engine._typeResolver);let n=Qo(t);return n!==void 0?n>-1&&n<1?ye.forResult("real",i.engine._typeResolver):n===1||n===-1?ye.forResult(qs,i.engine._typeResolver):ye.forResult("number",i.engine._typeResolver):JMe(t,-1)&&IFe(t,1)?ye.forResult("real",i.engine._typeResolver):xnt(t,1)||xnt(t,-1)?ye.forResult(qs,i.engine._typeResolver):ye.forResult("number",i.engine._typeResolver)},evaluate:Bs((t,e)=>{if(t.length===2)return ctr(e,t);let[i]=t,{numericApproximation:n,engine:r}=e;if(E(i)){if(i.isNaN===!0||Ro(i)!==void 0)return r.NaN;if(!i.isComplex){if(i.isSame(0))return fo([i],r.Zero);if(i.isSame(1))return r.PositiveInfinity;if(i.isSame(-1))return r.NegativeInfinity;if(!(i.re<-1||i.re>1)&&xr(n,i))return da(i,o=>nYe(o),o=>Ili(r,o,r.precision))}}})},Erfi:{description:"Imaginary error function: -i·Erf(i·x)",examples:["Erfi(0.5)"],parameters:[{description:"The point x.",sample:"1/2"}],complexity:7500,signature:"(broadcastable<complex | signed_infinity>) -> complex | signed_infinity",nanBehavior:"propagate",type:([t],e)=>{if(!t||V_(t))return;let i=xS(t.type,wg);return i===!1?ye.forResult(t.facts.finite===!0?"complex":"number",e.engine._typeResolver):i===!0?ye.forResult(t.facts.finite===!0?"real":wg,e.engine._typeResolver):ye.forResult("number",e.engine._typeResolver)},evaluate:Bs(([t],{numericApproximation:e,engine:i})=>{if(!E(t))return;if(!t.isComplex){if(t.isSame(0))return fo([t],i.Zero);if(t.isInfinity)return t.isPositive?i.PositiveInfinity:i.NegativeInfinity}if(!xr(e,t))return;let n=g1(t,r=>[0,aQ(r)],r=>[0,q1e(i,r,i.precision)]);return n!==void 0?n??void 0:da(t,r=>x2e(r),r=>M2e(i,r,i.precision),V$i)})}},{Mean:{examples:["Mean([1, 2, 3, 4])  // 5/2","Mean(NormalDistribution(3, 2))  // 3","Mean([(1, 2), (3, 6)])  // (2, 4)"],complexity:1200,broadcastable:!1,signature:"((collection<number> | number | distribution | collection<tuple>)+) -> number | tuple",parameters:[{description:"The data, as collections or single numbers that form one sample, or a single distribution, whose mean is returned; no data gives `NaN`. Lists of points give the point whose coordinates are the means of the coordinates.",sample:"[1, 2, 3, 4]"}],nanBehavior:"handle",missingBehavior:"handle",type:(t,e)=>ye.forResult(bpr(t),e.engine._typeResolver),description:"Arithmetic mean (average) of a collection of numbers, or of a list of points.",keywords:["average"],evaluate:(t,{engine:e,numericApproximation:i,expression:n})=>{if(t.length===1&&XK(t[0])){let a=xnr(e,t[0]);return i?a?.N():a}let r=Zpr(e,t,y(n)?n.ops:void 0,i);if(r!==void 0)return r??void 0;let o=Y_(t,n,i,a=>Nzt(e,a,i));if(o!==void 0)return o;let s=rZ(e,"Mean",t);if(s!==null){if(!Array.isArray(s))return s;if(Dv(s)){if(wpr(s))return e.NaN;let a=Hce(e,s);return i?a.N():a}if(!i){let a=GG(s);if(a)return Hce(e,a)}return s.some(a=>a.isInfinity===!0&&a.isPositive===!0)&&s.some(a=>a.isInfinity===!0&&a.isNegative===!0)?e.NaN:fo(s,zg(e,zn(e)?Jgn(wG(s),e.precision):Egn(ZG(s))))}}},Median:{complexity:1200,broadcastable:!1,signature:"((collection<number> | number)+) -> real | signed_infinity | nan",parameters:[{description:"The data, as collections or single numbers that form one sample; an even count gives the mean of the two middle values, and no data gives `NaN`.",sample:"[3, 1, 4, 2]"}],nanBehavior:"handle",missingBehavior:"handle",description:"Median of a collection of numbers.",examples:["Median([3, 1, 4, 2])  // 5/2"],evaluate:(t,{engine:e,numericApproximation:i,expression:n})=>{let r=Y_(t,n,i,a=>Nzt(e,a,i));if(r!==void 0)return r;let o=rZ(e,"Median",t);if(o===null)return;if(!Array.isArray(o))return o;let s=D_(e,"Median",o);if(s)return s;if(VAe(o))return e.NaN;if(!i){let a=GG(o);if(a){let l=Wyt(a);return l===void 0?void 0:vGe(e,l)}}return fo(o,zg(e,zn(e)?J2e(wG(o),e.precision):E2e(ZG(o))))}},Variance:{description:"Sample variance of a collection of numbers.",examples:["Variance([1, 2, 3, 4])  // 5/3","Variance(PoissonDistribution(3))  // 3"],complexity:1200,broadcastable:!1,signature:"((collection<number> | number | distribution)+) -> real<0..> | nan",parameters:[{description:"The data, as collections or single numbers that form one sample, or a single distribution, whose variance is returned; the divisor is n − 1, so fewer than two values give `NaN`.",sample:"[1, 2, 3, 4]"}],nanBehavior:"handle",missingBehavior:"handle",evaluate:(t,{engine:e,numericApproximation:i,expression:n})=>{if(t.length===1&&XK(t[0])){let a=e3i(e,t[0]);return i?a?.N():a}let r=Y_(t,n,i,a=>d0e(e,a,!1,i));if(r!==void 0)return r;let o=rZ(e,"Variance",t);if(o===null)return;if(!Array.isArray(o))return o;let s=F_(e,o);if(s)return s;if(Dv(o)){if(kAe(o))return e.NaN;let a=YAe(e,o,!1);return i?a.N():a}if(!i){let a=GG(o);if(a)return FAe(e,a,!1)}return fo(o,zg(e,zn(e)?EMt(wG(o),e.precision):Ogn(ZG(o))))}},PopulationVariance:{description:"Population variance of a collection of numbers.",examples:["PopulationVariance([1, 2, 3, 4])  // 5/4"],complexity:1200,broadcastable:!1,signature:"((collection<number> | number)+) -> real<0..> | nan",parameters:[{description:"The data, as collections or single numbers that form one sample; the divisor is n, so one value gives 0 and no data gives `NaN`.",sample:"[1, 2, 3, 4]"}],nanBehavior:"handle",missingBehavior:"handle",evaluate:(t,{engine:e,numericApproximation:i,expression:n})=>{let r=Y_(t,n,i,a=>d0e(e,a,!0,i));if(r!==void 0)return r;let o=rZ(e,"PopulationVariance",t);if(o===null)return;if(!Array.isArray(o))return o;let s=F_(e,o);if(s)return s;if(Dv(o)){if(kAe(o))return e.NaN;let a=YAe(e,o,!0);return i?a.N():a}if(!i){let a=GG(o);if(a)return FAe(e,a,!0)}return fo(o,zg(e,zn(e)?JMt(wG(o),e.precision):Pgn(ZG(o))))}},StandardDeviation:{complexity:1200,broadcastable:!1,description:"Sample Standard Deviation of a collection of numbers.",examples:["StandardDeviation([1, 3, 5])  // 2","StandardDeviation(NormalDistribution(0, 3))  // 3"],keywords:["stdev","std"],signature:"((collection<number> | number | distribution)+) -> real<0..> | nan",parameters:[{description:"The data, as collections or single numbers that form one sample, or a single distribution, whose standard deviation is returned; the divisor is n − 1, so fewer than two values give `NaN`.",sample:"[1, 3, 5]"}],nanBehavior:"handle",missingBehavior:"handle",evaluate:(t,{engine:e,numericApproximation:i,expression:n})=>{if(t.length===1&&XK(t[0])){let s=Snr(e,t[0]);return i?s?.N():s}if(i){let s=Y_(t,n,!0,a=>d0e(e,a,!1,!1));if(s!==void 0)return e.function("Sqrt",[s]).N()}let r=rZ(e,"StandardDeviation",t);if(r===null)return;if(!Array.isArray(r))return r;let o=F_(e,r);if(o)return o;if(Dv(r)){if(kAe(r))return e.NaN;let s=e.function("Sqrt",[YAe(e,r,!1)]).evaluate();return i?s.N():s}if(!i){let s=GG(r);if(s)return e.function("Sqrt",[FAe(e,s,!1)]).evaluate()}return fo(r,zg(e,zn(e)?EMt(wG(r),e.precision).sqrt(e.precision):Ugn(ZG(r))))}},PopulationStandardDeviation:{complexity:1200,broadcastable:!1,description:"Population Standard Deviation of a collection of numbers.",examples:["PopulationStandardDeviation([2, 4, 4, 4, 5, 5, 7, 9])  // 2"],signature:"((collection<number> | number)+) -> real<0..> | nan",parameters:[{description:"The data, as collections or single numbers that form one sample; the divisor is n, so one value gives 0 and no data gives `NaN`.",sample:"[2, 4, 4, 4, 5, 5, 7, 9]"}],nanBehavior:"handle",missingBehavior:"handle",evaluate:(t,{engine:e,numericApproximation:i,expression:n})=>{if(i){let s=Y_(t,n,!0,a=>d0e(e,a,!0,!1));if(s!==void 0)return e.function("Sqrt",[s]).N()}let r=rZ(e,"PopulationStandardDeviation",t);if(r===null)return;if(!Array.isArray(r))return r;let o=F_(e,r);if(o)return o;if(Dv(r)){if(kAe(r))return e.NaN;let s=e.function("Sqrt",[YAe(e,r,!0)]).evaluate();return i?s.N():s}if(!i){let s=GG(r);if(s)return e.function("Sqrt",[FAe(e,s,!0)]).evaluate()}return fo(r,zg(e,zn(e)?JMt(wG(r),e.precision).sqrt(e.precision):Qgn(ZG(r))))}},Kurtosis:{description:"Kurtosis of a collection of numbers.",examples:["Kurtosis([1, 2, 3, 4, 10])"],parameters:[{description:"The data, as collections or single numbers that form one sample; the result is the population kurtosis m₄/m₂² (3 for a normal distribution, not the excess), and `NaN` when every value is the same.",sample:"[1, 2, 3, 4, 10]"}],complexity:1200,broadcastable:!1,signature:"((collection<number> | number)+) -> real | nan",nanBehavior:"handle",missingBehavior:"handle",evaluate:(t,{engine:e,numericApproximation:i})=>{let n=rZ(e,"Kurtosis",t);if(n===null)return;if(!Array.isArray(n))return n;let r=D_(e,"Kurtosis",n);if(r)return r;let o=F_(e,n);if(o)return o;if(!i){let s=GG(n);if(s)return xpr(e,s)}return fo(n,zg(e,zn(e)?$gn(wG(n),e.precision):Rui(ZG(n))))}},Skewness:{description:"Skewness of a collection of numbers.",examples:["Skewness([1, 2, 3, 10])  // 18/25 sqrt(2)"],complexity:1200,broadcastable:!1,signature:"((collection<number> | number)+) -> real | nan",parameters:[{description:"The data, as collections or single numbers that form one sample; the skewness is the third central moment over the cube of the population standard deviation, and constant data or no data gives `NaN`.",sample:"[1, 2, 3, 10]"}],nanBehavior:"handle",missingBehavior:"handle",evaluate:(t,{engine:e,numericApproximation:i})=>{let n=rZ(e,"Skewness",t);if(n===null)return;if(!Array.isArray(n))return n;let r=D_(e,"Skewness",n);if(r)return r;let o=F_(e,n);if(o)return o;if(!i){let s=GG(n);if(s)return Npr(e,s)}return fo(n,zg(e,zn(e)?qgn(wG(n),e.precision):kui(ZG(n))))}},Mode:{examples:["Mode([1, 2, 2, 3])  // 2"],description:"Most frequently occurring value in a collection.",complexity:1200,broadcastable:!1,signature:"((collection<number> | number)+) -> real | signed_infinity | nan",parameters:[{description:"The data, as collections or single numbers that form one sample; a tie gives the smallest of the most frequent values, and no data gives `NaN`.",sample:"[1, 2, 2, 3]"}],nanBehavior:"handle",missingBehavior:"handle",evaluate:(t,{engine:e,numericApproximation:i})=>{let n=rZ(e,"Mode",t);if(n===null)return;if(!Array.isArray(n))return n;let r=D_(e,"Mode",n);if(r)return r;if(VAe(n))return e.NaN;if(!i){let o=GG(n);if(o)return Bpr(e,o)}return zg(e,zn(e)?eun(wG(n),e.precision):Yui(ZG(n)))}},Quartiles:{description:"Lower quartile, median, and upper quartile of a collection. Uses the Moore–McCabe (exclusive-hinges) convention: the sample is split at its median, and Q1/Q3 are the medians of the lower/upper halves with the overall median excluded from both halves when the sample size is odd.",keywords:["percentile"],complexity:1200,broadcastable:!1,signature:"((collection<number> | number)+) -> tuple<lower: real | signed_infinity | nan, mid: real | signed_infinity | nan, upper: real | signed_infinity | nan>",parameters:[{description:"The data, as collections or single numbers that form one sample; no data gives a triple of `NaN`.",sample:"[1, 2, 3, 4, 5]"}],nanBehavior:"handle",missingBehavior:"handle",examples:["Quartiles([1, 2, 3, 4, 5])  // Returns (1.5, 3, 4.5)"],canEnumerate:t=>{if(y(t)){for(let e of t.ops)if(rS(e)===null)return!1}},evaluate:(t,{engine:e,numericApproximation:i})=>{let n=rZ(e,"Quartiles",t,(l,g)=>l.tuple(g,g,g));if(n===null)return;if(!Array.isArray(n))return n;let r=D_(e,"Quartiles",n);if(r)return r;if(VAe(n))return e.tuple(e.NaN,e.NaN,e.NaN);if(!i){let l=GG(n);if(l){let g=nOt(e,l);if(g===void 0)return;let[u,c,d]=g;return e.tuple(u,c,d)}}let[o,s,a]=(zn(e)?Vui(wG(n),e.precision):Hdt(ZG(n))).map(l=>fo(n,zg(e,l)));return e.tuple(o,s,a)}},InterquartileRange:{description:"Interquartile range (Q3 - Q1) of a collection.",examples:["InterquartileRange([1, 2, 3, 4, 5, 6, 7, 8])"],parameters:[{description:"The data, as collections or single numbers that form one sample; Q1 and Q3 are the medians of the lower and upper halves, without the median of an odd count, and an empty collection gives `NaN`.",sample:"[1, 2, 3, 4, 5, 6, 7, 8]"}],complexity:1200,broadcastable:!1,signature:"((collection<number> | number)+) -> real<0..> | +oo | nan",nanBehavior:"handle",missingBehavior:"handle",evaluate:(t,{engine:e,numericApproximation:i})=>{let n=rZ(e,"InterquartileRange",t);if(n===null)return;if(!Array.isArray(n))return n;let r=D_(e,"InterquartileRange",n);if(r)return r;if(VAe(n))return e.NaN;if(!i){let o=GG(n);if(o){let s=nOt(e,o);if(s===void 0)return;let[a,,l]=s;return tF(e,l,a)}}return fo(n,zg(e,zn(e)?oun(wG(n),e.precision):run(ZG(n))))}},Histogram:{description:"Compute a histogram of the values in a collection. Returns a list of (bin start, count) tuples.",complexity:8200,signature:"(xs: collection<number>, bins: number | list<number>) -> list<tuple<number, integer>>",parameters:{xs:{description:"The data, finite real numbers; an empty collection stays unevaluated.",sample:"[1, 2, 2, 3]"},bins:{description:"A positive integer number of bins of equal width from the least to the greatest value, or a list of bin edges; a bin holds its lower edge, the last bin also its upper edge, and a value outside the edges is not counted. A number that is not a positive integer stays unevaluated.",sample:"3"}},examples:["Histogram([1, 2, 2, 3], 3)  // Returns [(1,1), (1.6667,2), (2.3333,1)]"],canEnumerate:Mf,evaluate:([t,e],{engine:i})=>{let n=eOt(t,e);if(!n)return;if(n.rejected)return XR(i,"Histogram",n.rejected.value,n.rejected.constraint);let{binEdges:r,counts:o}=n;return i.function("List",o.map((s,a)=>i._fn("Tuple",[i.number(r[a]),i.number(s)])))}},BinCounts:{description:"Count the number of elements falling into each bin.",complexity:8200,signature:"(xs: collection<number>, bins: number | list<number>) -> list<number>",parameters:{xs:{description:"The data, finite real numbers; an empty collection stays unevaluated.",sample:"[1, 2, 2, 3]"},bins:{description:"A positive integer number of bins of equal width from the least to the greatest value, or a list of bin edges; a bin holds its lower edge, the last bin also its upper edge, and a value outside the edges is not counted. A number that is not a positive integer stays unevaluated.",sample:"3"}},examples:["BinCounts([1, 2, 2, 3], 3)  // Returns [1, 2, 1]"],canEnumerate:Mf,evaluate:([t,e],{engine:i})=>{let n=eOt(t,e);if(n)return n.rejected?XR(i,"BinCounts",n.rejected.value,n.rejected.constraint):i.function("List",n.counts.map(r=>i.number(r)))}},SlidingWindow:{description:"Return overlapping sliding windows of fixed size over the collection.",complexity:8200,signature:"((xs: S, count: integer, step: integer?) -> list<string> where S: string) & ((xs: collection, count: integer, step: integer?) -> list<list>)",parameters:{xs:{description:"The collection to read; a string gives windows that are strings.",sample:"[1, 2, 3, 4]"},count:{description:"The number of elements in each window, at least 1; a count larger than the collection gives no window.",sample:"2"},step:{description:"The distance between the starts of two windows, at least 1, by default 1; only complete windows are kept.",sample:"2"}},examples:["SlidingWindow([1, 2, 3, 4], 2)  // Returns [[1,2], [2,3], [3,4]]",'SlidingWindow("abcd", 2)  // Returns ["ab", "bc", "cd"]'],evaluate:([t,e,i],{engine:n})=>{if(!$n(t))return;let r=t.count;if(r===void 0||r>Wh)return;let o=Gg(e),s=i?Gg(i):1;if(o===null||o<=0||s===null||s<=0)return;let a=Array.from(t.each()),l=[];for(let g=0;g<=a.length-o;g+=s)l.push(Kf(n,t,a.slice(g,g+o)));return n.function("List",l)},collection:d5i(t=>{if(!y(t))return;let e=Gg(t.op2);if(e===null||e<=0)return;let i=t.nops>=3?Gg(t.op3):1;if(!(i===null||i<=0))return{src:t.op1,size:e,step:i,keepPartial:!1}})}},{Covariance:{description:"Sample covariance (n − 1 denominator) of paired data, given as two equal-length collections or one collection of (x, y) pairs.",examples:["Covariance([1, 2, 3], [2, 4, 7])","Covariance([(1, 2), (2, 4), (3, 7)])"],parameters:{xs:{description:"The x values, or the (x, y) pairs when `ys` is omitted; at least two points are needed.",sample:"[1, 2, 3]"},ys:{description:"The y values, as many as the x values.",sample:"[2, 4, 7]"}},complexity:1200,broadcastable:!1,signature:"(xs: collection<number | tuple>, ys: (collection<number>)?) -> real | nan",nanBehavior:"handle",missingBehavior:"handle",type:(t,e)=>ye.forResult(b_e(t),e.engine._typeResolver),evaluate:(t,{engine:e,numericApproximation:i})=>ste(t)?void 0:oOt(e,t,!!i,!1)},PopulationCovariance:{description:"Population covariance (n denominator) of paired data, given as two equal-length collections or one collection of (x, y) pairs.",examples:["PopulationCovariance([1, 2, 3], [2, 4, 7])  // 5/3","PopulationCovariance([(1, 2), (2, 4), (3, 7)])  // 5/3"],complexity:1200,broadcastable:!1,signature:"(xs: collection<number | tuple>, ys: (collection<number>)?) -> real | nan",parameters:{xs:{description:"The x values, or the (x, y) pairs when `ys` is omitted; at least two points are needed.",sample:"[1, 2, 3]"},ys:{description:"The y values, as many as the x values.",sample:"[2, 4, 7]"}},nanBehavior:"handle",missingBehavior:"handle",type:(t,e)=>ye.forResult(b_e(t),e.engine._typeResolver),evaluate:(t,{engine:e,numericApproximation:i})=>ste(t)?void 0:oOt(e,t,!!i,!0)},Correlation:{description:"Pearson's correlation coefficient of paired data, given as two equal-length collections or one collection of (x, y) pairs.",examples:["Correlation([1, 2, 3], [2, 4, 7])","Correlation([1, 2, 3], [3, 2, 1])"],parameters:{xs:{description:"The x values, or the (x, y) pairs when `ys` is omitted; at least two points are needed, and data with no variance is an error.",sample:"[1, 2, 3]"},ys:{description:"The y values, as many as the x values.",sample:"[2, 4, 7]"}},complexity:1200,broadcastable:!1,signature:"(xs: collection<number | tuple>, ys: (collection<number>)?) -> real<-1..1> | nan",nanBehavior:"handle",missingBehavior:"handle",type:(t,e)=>ye.forResult(b_e(t,Cpr),e.engine._typeResolver),evaluate:(t,{engine:e,numericApproximation:i})=>ste(t)?void 0:Mpr(e,t,!!i)},LinearRegression:{description:"Least-squares linear fit b0 + b1·x. Returns Tuple(b0, b1), or the fitted expression if a trailing variable symbol is given. For the standard errors of the coefficients, fit the line with `FindFit(data, a x + b, [a, b], [x])`.",complexity:1200,broadcastable:!1,examples:["LinearRegression([1, 2, 3], [2, 4, 7])  // (-2/3, 5/2)","LinearRegression([1, 2, 3], [2, 4, 7], x)  // 5/2 x - 2/3"],signature:"(any+) -> tuple<number, number>",parameters:[{description:"The data, as two collections of x and y values or one collection of (x, y) pairs with at least two points, then optionally the variable of the fitted line.",sample:"[1, 2, 3]"}],type:(t,e)=>ye.forResult(lOt(t,ppr),e.engine._typeResolver),evaluate:(t,{engine:e,numericApproximation:i})=>ste(t)?void 0:kpr(e,t,!!i)},PolynomialFit:{description:"Least-squares polynomial fit of the given degree. Returns the ascending coefficient List(c0, …, c_deg), or the fitted expression if a trailing variable symbol is given.",complexity:1200,broadcastable:!1,examples:["PolynomialFit([0, 1, 2, 3], [1, 2, 5, 10], 2)  // [1, 0, 1]","PolynomialFit([0, 1, 2, 3], [1, 2, 5, 10], 2, x)  // x^2 + 1"],signature:"(any+) -> list<number>",parameters:[{description:"The data, as two collections of x and y values or one collection of (x, y) pairs, then the degree, an integer from 0 to 12 and less than the number of points, then optionally the variable of the fitted polynomial.",sample:"[0, 1, 2, 3]"}],type:(t,e)=>ye.forResult(lOt(t,fpr),e.engine._typeResolver),evaluate:(t,{engine:e,numericApproximation:i})=>ste(t)?void 0:Ypr(e,t,!!i)},FindFit:{description:'Nonlinear least-squares fit of a model to data. FindFit(data, model, params, vars): fit `model` (an expression in `vars` and the parameters) to `data`, a list of (x…, y) tuples or a plain list of y values. Each parameter spec is a bare symbol, (a, a0), or (a, a0, lo, hi) with box constraints. Returns a record {parameters, converged, residualNorm, iterations, standardErrors, covariance, rSquared}. `covariance` is the covariance matrix of the parameters, in the order of `params`: `s² (JᵀJ)⁻¹`, with `J` the Jacobian of the residuals at the returned point, `s² = Σr² / (n − p)`, `n` the number of data rows and `p` the number of free parameters. `standardErrors` has the square root of each diagonal entry, keyed by parameter name as `parameters`. `rSquared` is `1 − Σr² / Σ(y − ȳ)²`, with one mean `ȳ` over every row. A parameter held fixed by its bounds (lo = hi) has a standard error of 0; the linear approximation ignores the bounds of the other parameters, also of one at its bound. The values are computed at the returned point when the fit did not converge. The entries of `standardErrors` and `covariance` are NaN when they are not defined: when n ≤ p, when `J` is numerically rank deficient (for example, with a parameter that the model does not mention), when the fit timed out or has no residual. `rSquared` is NaN when the fit has no residual or every y is the same. `converged` is true at a stationary point of the sum of squared residuals (a minimum of the misfit, which is not zero for noisy data), and at an exact fit: every residual within the engine\'s tolerance of the terms its own row computes. The joint form takes a list of models and matching datasets sharing parameters. An optional fifth argument is a dictionary of options: `{global: {b: [lo, hi]}}` searches the named parameters (at most two) over the given range for the lowest sum of squared residuals instead of returning the local minimum nearest the start; `iterations` is then the total over every solver run. The search samples each parameter on a grid: a parameter that scales the phase of a periodic function of a variable (`b` in `cos(b x + c)`) gets a point in every basin of the residual, about `π / (span of x)` apart; `{global: {b: [lo, hi, step]}}` sets the step of the grid instead (when the model is linear in the other parameters; otherwise the solver runs from each point of a coarse grid of 24 points, or 6 × 6). A step on the phase `c` of `a cos(b x + c)` keeps it on the grid; without a step the phase is solved by least squares. With more than 300 data rows the grid is scanned on a stratified sample of 300 rows, and the best grid points are then solved again and refined on every row. With a kernel pool on the engine (`ce.workers`), `evaluateAsync()` scans the grid on the workers and gives the record of `evaluate()`; the solver runs stay on the calling thread. The record of `evaluateAsync()` also has `route`: "pool" when the workers scanned the grid, or "calling-thread" with a `reason` ("no-pool", "pool-unusable", "no-global-search", "not-separable", "not-compilable", "pool-declined", "no-points-to-ship", "step-budget", "setup-timeout"). On the calling thread `evaluateAsync()` gives the event loop a turn about every 8 ms, and it keeps the limit of a `withTimeLimit` span that encloses the call.',complexity:1200,broadcastable:!1,lazy:!0,signature:"(data: any, model: any, params: any, vars: any, options: dictionary?) -> dictionary",examples:["FindFit([(0, 1), (1, 3), (2, 5)], a * x + b, [a, b], [x])","FindFit([1, 3, 5], a * x + b, [(a, 1), b], [x])"],parameters:{data:{description:"The data: a list of (x…, y) tuples, or a plain list of y values at x = 1, 2, 3, …; a list of datasets for a list of models.",sample:"[(0, 1), (1, 3), (2, 5)]"},model:{description:"The model, an expression in the variables and the parameters, or a list of models that share parameters.",sample:"a * x + b"},params:{description:"The parameters, each a symbol, (a, a0) with the start value a0, or (a, a0, lo, hi) with bounds.",sample:"[a, b]"},vars:{description:"The variables, a symbol or a list of symbols.",sample:"[x]"},options:{description:"The options of the fit.",sample:"{global -> {a -> [0, 5]}}",keys:{global:{type:"dictionary<list<real>>",description:"The parameters (at most two) searched over a range [lo, hi] or [lo, hi, step] for the lowest sum of squared residuals, instead of the local minimum nearest the start.",sample:"{a -> [0, 5]}"}}}},type:(t,e)=>ye.forResult(W9i("FindFit",t[2]),e.engine._typeResolver),evaluate:(t,{engine:e})=>Aur(e,t),evaluateAsync:(t,e)=>bur(e.engine,t,Ag(e))}},{RandomSample:{description:'RandomSample(xs, count): a list of count elements drawn from the indexed collection `xs`, without replacement. "Without replacement" is over POSITIONS, not values: on a multiset, repeats are expected — RandomSample([1, 1, 2], 2) can return [1, 1]. Sampling a string yields a string. Wrap the call in `WithRandomSeed(seed, ...)` to make it deterministic.',complexity:8200,examples:["WithRandomSeed(42, RandomSample([1, 2, 3, 4, 5], 2))"],signature:"((xs: T, count: number) random -> T where T: string) & ((xs: indexed_collection, count: number) random -> list)",parameters:{xs:{description:"The collection to draw from; a string gives a string of its characters.",sample:"[1, 2, 3, 4, 5]"},count:{description:"The number of elements to draw, from 0 to the length of the collection; it is rounded to an integer.",sample:"2"}},canEnumerate:t=>{if(y(t))return t.op1.isEnumerableCollection===!1?!1:void 0},evaluate:([t,e],{engine:i})=>{if(!t.isIndexedCollection)return;let n=fa(t);if(n===void 0)return;if(!Number.isFinite(n))return i.error(["out-of-range","a finite collection",t.toString()]);let r=w9i(i,e);if(r!==null)return typeof r!="number"?r:r>n?i.error(["out-of-range",`a count in 0..${n}`,r.toString()]):r===0?dt(t)?i.string(""):i.function("List",[]):U$e(i,()=>{let o=new Map,s=l=>o.get(l)??l,a=[];for(let l=0;l<r;l++){(l&1023)===0&&Ht(i._deadlineFrame);let g=l+Math.floor(i._random()*(n-l)),u=s(l),c=s(g);o.set(l,c),o.set(g,u);let d=t.at(c+1);if(d===void 0)return;a.push(d)}return dt(t)?C4(i,a):i.function("List",a)})}}}];












var Xf=(t,e)=>t.function("Add",e).evaluate(),Q1=(t,e,i)=>t.function("Power",[e,t.number(i)]),$b=(t,e,i)=>t.function("Divide",[e,i]).evaluate(),tF=(t,e,i)=>t.function("Subtract",[e,i]).evaluate(),iF=(t,e)=>t.function("Multiply",e).evaluate();


















var xz=t=>t.map(U8),Nz=t=>t.map(e=>rXi(e));









var aOt=12;







var kyt=new Ze(NaN,NaN);




var dXi=1.5;

var Tpr=1e3,IXi=2e4;












var Jpr=Si("complex | signed_infinity");
var _pr=[{Pi:{examples:["N(Pi)","Cos(Pi)"],description:"The constant π ≈ 3.14159, the ratio of a circle's circumference to its diameter.",type:"real<3.141592653589793..3.141592653589794>",isConstant:!0,holdUntil:"N",wikidata:"Q167",value:t=>zg(t,zn(t)?ne.pi(t.precision):Math.PI)}},{Degrees:{examples:["Degrees(30)","Sin(Degrees(30))"],parameters:[{description:"The angle in degrees; it is not reduced modulo 360.",sample:"30"}],description:"Convert an angle in degrees.",signature:"(broadcastable<real>) -> real",type:(t,e)=>ye.forResult(Zh(t),e.engine._typeResolver),canonical:(t,{engine:e})=>{let i=e;if(t.length===1&&t[0].isValid&&cOt(t[0]))return i._fn("Degrees",[i.typeError("real",t[0].type,t[0])]);if(i.angularUnit==="deg")return t[0];if(t.length!==1)return i._fn("Degrees",t);let n=t[0];if(!E(n)||!n.isValid)return i._fn("Degrees",t);if(i.angularUnit!=="rad")return n.mul(Tl(i).div(180));if(n.isExact&&n.im===0&&!n.isSame(0)&&ko(i,"Pi"))return i._fn("Degrees",t);let r=n.re;if(Number.isNaN(r)||n.im)return n.mul(i.Pi).div(180);if(n.isRational===!0){let o=n.numerator.re,s=n.denominator.re;if(!Number.isSafeInteger(o)||!Number.isSafeInteger(s*180))return n.div(180).mul(i.Pi);let a=nm([o,s*180]);return a[0]===0?i.Zero:a[0]===1&&a[1]===1?i.Pi:a[0]===1?i.Pi.div(a[1]):i.number(a).mul(i.Pi)}return n.isExact?n.div(180).mul(i.Pi):i.number(r).div(180).mul(i.Pi)},evaluate:(t,e)=>{let i=Yf(e.engine,t);if(i!==void 0)return i;if(cOt(t[0]))return e.engine.typeError("real",t[0].type,t[0]);if(e.engine.angularUnit==="deg")return t[0];let n=t[0].mul(Tl(e.engine).div(180)).evaluate(e);if(!cV(e.engine,n))return n}},DMS:{examples:["DMS(30, 15)","N(DMS(30, 15))"],parameters:{degrees:{description:"The whole degrees of the angle; the minutes and seconds are added to it, also when it is negative.",sample:"30"},minutes:{description:"The minutes of arc, 1/60 of a degree each; 0 by default.",sample:"15"},seconds:{description:"The seconds of arc, 1/3600 of a degree each; 0 by default.",sample:"30"}},description:"Construct an angle from degrees, minutes, and seconds.",signature:"(degrees: broadcastable<number>, minutes: broadcastable<number>?, seconds: broadcastable<number>?) -> number",type:(t,e)=>ye.forResult(Zh(t),e.engine._typeResolver),canonical:(t,{engine:e})=>{let i=t[0]?.re??NaN,n=t[1]?.re??0,r=t[2]?.re??0;if(!dOt(t))return e._fn("DMS",t);if(t.length===1&&E(t[0])&&t[0].isExact)return e.function("Degrees",[t[0]]);let o=3600*i+60*n+r,s=mle(o,3600);return e.function("Degrees",[s!==null?e.number(s):e.number(o/3600)])},evaluate:(t,e)=>{let i=e.engine,n=Yf(i,t);if(n!==void 0)return n;let r=t[0]?.re??NaN,o=t[1]?.re??0,s=t[2]?.re??0;if(!dOt(t))return i._fn("DMS",t);if(t.length===1&&E(t[0])&&t[0].isExact)return i.function("Degrees",[t[0]]).evaluate(e);let a=3600*r+60*o+s,l=mle(a,3600),g=l!==null?i.number(l):i.number(a/3600);if(i.angularUnit==="deg")return g;let u=g.div(180).mul(Tl(i)).evaluate(e);return cV(i,u)?i._fn("Degrees",[g]):u}},Hypot:{examples:["Hypot(3, 4)","Hypot(1, 1)"],parameters:[{description:"One leg; an infinite leg makes the result +∞.",sample:"3"},{description:"The other leg.",sample:"4"}],description:"Hypotenuse length: sqrt(x^2 + y^2).",signature:"(broadcastable<real | infinity>, broadcastable<real | infinity>) -> real | +oo | nan",nanBehavior:"handle",type:([t,e],i)=>{if(hFe([t,e]))return ye.forResult("error",i.engine._typeResolver);let n=[t,e].filter(o=>o&&Ur(o.type)&&pqn(o,i.engine));if(n.length>0)return ye.forResult(n.some(o=>XRi(o,i.engine)!=="list<number>")?"list<number> | nan":"list<number>",i.engine._typeResolver);let r=[];for(let o of[t,e]){if(o===void 0)continue;let s=o.structureOf?.();s?.kind==="tuple"?r.push(...s.elements):r.push(o)}return ye.forResult(TAt(r),i.engine._typeResolver)},sgn:([t,e])=>DAe(t)||DAe(e)?"non-negative":XAe(t)||XAe(e)?"unsigned":"non-negative",evaluate:([t,e],{engine:i,numericApproximation:n})=>{let r=[t,e].map(a=>Hr(a)?i.expr(["Norm",a]).evaluate():a);if(r.some(a=>a.isFiniteCollection===!0&&a.count===0))return i.function("List",[]);if(DAe(t)||DAe(e))return i.PositiveInfinity;if(XAe(t)||XAe(e))return i.NaN;let o=Wne(i,r,2,n);if(o!==void 0)return o;let s=a=>i.expr(["Square",a]);return i.expr(["Sqrt",["Add",s(r[0]),s(r[1])]]).evaluate({numericApproximation:n})}},Sin:{examples:["Sin(Pi / 6)","Sin(1)","N(Sin(1))"],parameters:[{description:"The angle, in radians (or in the angular unit of the engine).",sample:"pi / 6"}],...Ld("Sin",5e3,"Sine of an angle.","complex"),keywords:["sine"],signature:"(broadcastable<complex | quantity>) -> number"}},{Arctan:{examples:["Arctan(1)","N(Arctan(2))"],parameters:[{description:"The tangent of the angle; ±∞ gives ±π/2 (in radians; the result is in the angular unit of the engine).",sample:"1"}],description:"Inverse tangent.",keywords:["atan"],wikidata:"Q2257242",complexity:5200,signature:"(broadcastable<complex | signed_infinity | quantity>) -> number",nanBehavior:"propagate",canonical:(t,{engine:e})=>{if(t.length===1){let n=Yyt(t[0]);if(n)return e._fn("Arctan",[n])}t=e.strict?So(t):Ra(e,t,1);let i=e.lookupDefinition("Arctan");if(e.strict&&Ti(i)){let n=i.operator,r=mA(e,t,n.signature.type,!1,!0,o=>n.stripsMissingAt(o),{operatorName:"Arctan",nanPolicyAt:o=>n.resolvedNanBehaviorAt(o),checkNumericCollections:!0});r!==null&&(t=r)}return e._fn("Arctan",t)},type:(t,e)=>ye.forResult(QWi("Arctan",!0,t)??T8("Arctan",t),e.engine._typeResolver),sgn:([t])=>t.sgn,evaluate:Bs(([t],{numericApproximation:e,engine:i,expression:n})=>{let r=Yf(i,[t]);if(r!==void 0)return r;if(y(t,"Quantity"))return fXi("Arctan",t,e);let o=Kbi("Arctan",n);if(o!==void 0)return e?o.N():o.evaluate();if(e||E(t)&&t.isExact===!1){let a=Bbi("Arctan",t,y(n)&&n.nops===1?n.op1:void 0);if(a===null)return;if(a!==void 0)return a}if(E(t)&&t.isInfinity&&!t.isPositive&&!t.isNegative)return i.typeError(Jpr,t.type,t);if(E(t)&&(t.isSame(i.I)||t.isSame(i.I.neg())))return i.ComplexInfinity;if(t.isInfinity&&(t.isPositive||t.isNegative)){let a=Tl(i),l=t.isPositive?a.div(2):a.div(-2);return e?l.N():cV(i,l)?void 0:l}return e?RBe("Arctan",t):kBe("Arctan",t)||(E(t)&&t.isExact?i._fn("Arctan",[t]):RBe("Arctan",t))})},Arctan2:{examples:["Arctan2(1, -1)","Arctan2(-1, -1)"],parameters:{y:{description:"The y coordinate of the point.",sample:"1"},x:{description:"The x coordinate of the point; the result is the angle from the positive x axis, in (−π, π] in radians (in the angular unit of the engine), and 0 at the origin.",sample:"-1"}},description:"Two-argument arctangent giving the angle of a vector.",keywords:["atan2"],wikidata:"Q776598",complexity:5200,signature:"(y: broadcastable<real | signed_infinity>, x: broadcastable<real | signed_infinity>) -> real",nanBehavior:"propagate",type:(t,e)=>ye.forResult(Zh(t),e.engine._typeResolver),derivative:(t,{engine:e,argument:i})=>{if(t.length!==2)return;let[n,r]=t,o=e.function("Add",[e.function("Power",[r,e.number(2)]),e.function("Power",[n,e.number(2)])]),s=e.function("Divide",[i===0?r:e.function("Negate",[n]),o]);return e.angularUnit==="rad"?s:e.function("Divide",[s,Kx(e)])},evaluate:Bs(([t,e],{engine:i,numericApproximation:n})=>{if(t.isNaN===!0||e.isNaN===!0)return i.NaN;if(E(t)&&t.isComplex||E(e)&&e.isComplex)return;let r=Tl(i);if(t.isFinite===!1||e.isFinite===!1){let a=Vbi(t,e,r,i);return a===void 0?void 0:n?a.N():cV(i,a)?void 0:a}let o=(a=t,l=e)=>Wpt(EC(a,l,Math.atan2,(g,u,c)=>ne.atan2(g,u,c)));if(Yd([t,e]))return E(t)&&E(e)?o():o(E(t)?t:t.N(),E(e)?e:e.N());if(!n)return IOt(t,e,r,i);if(i.angularUnit==="rad"){let a=o();if(a!==void 0)return a}let s=IOt(t,e,r,i)?.N();return s!==void 0&&E(s)?s:o()})},Cos:{examples:["Cos(Pi / 3)","N(Cos(1))"],parameters:[{description:"The angle, in radians (or in the angular unit of the engine).",sample:"pi / 3"}],...Ld("Cos",5050,"Cosine of an angle.","complex"),keywords:["cosine"]},Tan:{examples:["Tan(Pi / 3)","N(Tan(1))"],parameters:[{description:"The angle, in radians (or in the angular unit of the engine); an odd multiple of π/2 gives complex infinity.",sample:"pi / 4"}],...Ld("Tan",5100,"Tangent of an angle.","complex"),keywords:["tangent"]}},{Arcosh:{...Ld("Arcosh",6200,"Inverse hyperbolic cosine (area hyperbolic cosine).","complex | signed_infinity"),examples:["Arcosh(1)","N(Arcosh(2))"],parameters:[{description:"The hyperbolic cosine of the result; below 1 the result is complex.",sample:"2"}]},Arcsin:{examples:["Arcsin(1/2)","N(Arcsin(2))"],parameters:[{description:"The sine of the angle; outside [-1, 1] the result is complex.",sample:"1 / 2"}],...Ld("Arcsin",5500,"Arcsine, the inverse sine function.","complex"),keywords:["asin","inverse sine"],signature:"(broadcastable<complex | quantity>) -> number"},Arsinh:{...Ld("Arsinh",6100,"Inverse hyperbolic sine (area hyperbolic sine).","complex | signed_infinity"),examples:["Arsinh(0)","N(Arsinh(1))"],parameters:[{description:"The hyperbolic sine of the result; ±∞ gives ±∞.",sample:"1"}]},Artanh:{...Ld("Artanh",6300,"Inverse hyperbolic tangent (area hyperbolic tangent).","complex | signed_infinity"),examples:["Artanh(0)","N(Artanh(1/2))"],parameters:[{description:"The hyperbolic tangent of the result; ±1 gives ±∞, and outside [-1, 1] the result is complex.",sample:"1 / 2"}]},Cosh:{examples:["Cosh(0)","N(Cosh(1))"],parameters:[{description:"The number; a real number gives a result of at least 1, and ±∞ gives +∞.",sample:"1"}],...Ld("Cosh",6050,"Hyperbolic cosine.","complex | signed_infinity"),keywords:["hyperbolic cosine"]},Cot:{...Ld("Cot",5600,"Cotangent, the reciprocal of tangent.","complex"),examples:["Cot(Pi / 6)","N(Cot(1))"],parameters:[{description:"The angle, in radians (or in the angular unit of the engine); a multiple of π gives complex infinity.",sample:"pi / 6"}]},Csc:{...Ld("Csc",5600,"Cosecant, the reciprocal of sine.","complex"),keywords:["cosec","cosecant"],examples:["Csc(Pi / 6)","N(Csc(1))"],parameters:[{description:"The angle, in radians (or in the angular unit of the engine); a multiple of π gives complex infinity.",sample:"pi / 6"}]},Sec:{...Ld("Sec",5600,"Secant, the reciprocal of cosine.","complex"),examples:["Sec(Pi / 3)","N(Sec(1))"],parameters:[{description:"The angle, in radians (or in the angular unit of the engine); an odd multiple of π/2 gives complex infinity.",sample:"pi / 3"}]},Sinh:{examples:["Sinh(0)","N(Sinh(1))"],parameters:[{description:"The number; ±∞ gives ±∞.",sample:"1"}],...Ld("Sinh",6e3,"Hyperbolic sine.","complex | signed_infinity"),keywords:["hyperbolic sine"]},Haversine:{examples:["Haversine(Pi / 3)","Haversine(x)"],parameters:[{description:"The angle, in radians (or in the angular unit of the engine); the result is (1 − cos(x))/2, in [0, 1].",sample:"pi / 3"}],description:"Haversine function.",wikidata:"Q2528380",signature:"(broadcastable<real>) -> number",type:(t,e)=>ye.forResult(Zh(t),e.engine._typeResolver),evaluate:Bs(([t],{engine:e,numericApproximation:i})=>e.expr(["Divide",["Subtract",1,["Cos",t]],2]).evaluate({numericApproximation:i}))},InverseHaversine:{examples:["InverseHaversine(1/2)","N(InverseHaversine(1/4))"],parameters:[{description:"The haversine of the angle; inside [0, 1] the result is in [0, π] in radians (in the angular unit of the engine), and outside it the result is complex.",sample:"1 / 2"}],description:"Inverse haversine function.",signature:"(broadcastable<real>) -> number",type:(t,e)=>ye.forResult(VB(t,jpr),e.engine._typeResolver),evaluate:Bs(([t],{engine:e,numericApproximation:i})=>e.expr(["Multiply",2,["Arcsin",["Sqrt",t]]]).evaluate({numericApproximation:i}))}},{Csch:{...Ld("Csch",6200,"Hyperbolic cosecant, the reciprocal of hyperbolic sine.","complex | signed_infinity"),examples:["N(Csch(1))"],parameters:[{description:"The number; 0 gives complex infinity, and ±∞ gives 0.",sample:"1"}]},Sech:{...Ld("Sech",6200,"Hyperbolic secant, the reciprocal of hyperbolic cosine.","complex | signed_infinity"),examples:["Sech(0)","N(Sech(1))"],parameters:[{description:"The number; a real number gives a result in (0, 1], and ±∞ gives 0.",sample:"1"}]},Tanh:{examples:["Tanh(0)","N(Tanh(1))"],parameters:[{description:"The number; a real number gives a result in (-1, 1), and ±∞ gives ±1.",sample:"1"}],...Ld("Tanh",6200,"Hyperbolic tangent.","complex | signed_infinity"),keywords:["hyperbolic tangent"]}},{Arccos:{examples:["Arccos(1/2)","N(Arccos(1/3))"],parameters:[{description:"The cosine of the angle; outside [-1, 1] the result is complex.",sample:"1 / 2"}],...Ld("Arccos",5550,"Arccosine, the inverse cosine function.","complex"),keywords:["acos","inverse cosine"]},Arccot:{...Ld("Arccot",5650,"Arccotangent, the inverse cotangent function.","complex | signed_infinity"),examples:["N(Arccot(1))","N(Arccot(-1))"],parameters:[{description:"The cotangent of the angle; the result is in (0, π) in radians (in the angular unit of the engine), with 0 at +∞ and π at −∞.",sample:"1"}]},Arcoth:{...Ld("Arcoth",6350,"Inverse hyperbolic cotangent (area hyperbolic cotangent).","complex | infinity"),examples:["N(Arcoth(2))"],parameters:[{description:"The hyperbolic cotangent of the result; ±1 gives ±∞, and inside (-1, 1) the result is complex.",sample:"2"}]},Arcsch:{...Ld("Arcsch",6250,"Inverse hyperbolic cosecant (area hyperbolic cosecant).","complex | infinity"),examples:["N(Arcsch(1))"],parameters:[{description:"The hyperbolic cosecant of the result; 0 gives complex infinity.",sample:"1"}]},Arcsec:{...Ld("Arcsec",5650,"Arcsecant, the inverse secant function.","complex | infinity"),examples:["Arcsec(2)","N(Arcsec(3))"],parameters:[{description:"The secant of the angle; inside (-1, 1) the result is complex, and 0 has no value (an exact 0 stays unevaluated, a numeric 0 gives NaN).",sample:"2"}]},Arsech:{...Ld("Arsech",6250,"Inverse hyperbolic secant (area hyperbolic secant).","complex | signed_infinity"),examples:["Arsech(1)","N(Arsech(1/2))"],parameters:[{description:"The hyperbolic secant of the result; 0 gives +∞, and outside [0, 1] the result is complex.",sample:"1 / 2"}]},Arccsc:{...Ld("Arccsc",5650,"Arccosecant, the inverse cosecant function.","complex | infinity"),examples:["Arccsc(2)","N(Arccsc(3))"],parameters:[{description:"The cosecant of the angle; inside (-1, 1) the result is complex, and 0 has no value (an exact 0 stays unevaluated, a numeric 0 gives NaN).",sample:"2"}]},Coth:{...Ld("Coth",6300,"Hyperbolic cotangent, the reciprocal of hyperbolic tangent.","complex | signed_infinity"),examples:["N(Coth(1))"],parameters:[{description:"The number; 0 gives complex infinity, and ±∞ gives ±1.",sample:"1"}]},Sinc:{examples:["Sinc(0)","N(Sinc(1))"],parameters:[{description:"The number; 0 gives 1, and ±∞ gives 0.",sample:"pi / 2"}],description:"Unnormalized sinc function: sin(x)/x with sinc(0)=1.",complexity:5100,signature:"(broadcastable<complex | signed_infinity>) -> complex",nanBehavior:"propagate",type:([t],e)=>ye.forResult(y_e(t),e.engine._typeResolver),evaluate:Bs(([t],{numericApproximation:e,engine:i,expression:n})=>{let r=y(n)&&n.nops===1&&n.op1.isPure===!0?n.op1:t;if(!E(r)&&!(E(t)&&t.isSame(0))&&r.unknowns.length===0&&r.type.matches("real")){let s=i.function("Sin",[i.function("Divide",[r,Kx(i)])]).evaluate();if(E(s)&&s.isExact){let a=i.function("Divide",[s,r]).evaluate();return e?a.N():a}}if(!E(t))return;if(!t.isComplex){if(t.isSame(0))return fo([t],i.One);if(t.isInfinity)return i.Zero}if(!xr(e,t))return;let o=g1(t,s=>[Dpr(s),0],s=>[s.sinh(i.precision).div(s,i.precision),0]);return o===null?i.PositiveInfinity:o!==void 0?o:v_e(da(t,s=>uli(s),s=>Gnn(s,i.precision),Fpr))})},FresnelS:{examples:["FresnelS(+oo)","N(FresnelS(1))"],parameters:[{description:"The upper limit of the integral from 0; ±∞ gives ±1/2.",sample:"1"}],description:"Fresnel sine integral.",complexity:5200,signature:"(broadcastable<complex | signed_infinity>) -> complex",nanBehavior:"propagate",type:([t],e)=>ye.forResult(y_e(t),e.engine._typeResolver),evaluate:Bs(([t],{numericApproximation:e,engine:i})=>{if(!E(t))return;if(!t.isComplex){if(t.isSame(0))return fo([t],i.Zero);if(t.isInfinity)return t.isPositive?i.Half:i.Half.neg()}if(!xr(e,t))return;let n=g1(t,r=>[0,-Nle(r)],r=>[0,fSt(r,i.precision).neg()]);return n!==void 0?n??void 0:v_e(da(t,r=>Nle(r),r=>fSt(r,i.precision),Xpr))})},FresnelC:{examples:["FresnelC(+oo)","N(FresnelC(1))"],parameters:[{description:"The upper limit of the integral from 0; ±∞ gives ±1/2.",sample:"1"}],description:"Fresnel cosine integral.",complexity:5200,signature:"(broadcastable<complex | signed_infinity>) -> complex",nanBehavior:"propagate",type:([t],e)=>ye.forResult(y_e(t),e.engine._typeResolver),evaluate:Bs(([t],{numericApproximation:e,engine:i})=>{if(!E(t))return;if(!t.isComplex){if(t.isSame(0))return fo([t],i.Zero);if(t.isInfinity)return t.isPositive?i.Half:i.Half.neg()}if(!xr(e,t))return;let n=g1(t,r=>[0,Ble(r)],r=>[0,CSt(r,i.precision)]);return n!==void 0?n??void 0:v_e(da(t,r=>Ble(r),r=>CSt(r,i.precision),Hpr))})},SinIntegral:{examples:["SinIntegral(+oo)","N(SinIntegral(1))"],parameters:[{description:"The upper limit of the integral from 0; ±∞ gives ±π/2.",sample:"1"}],description:"Sine integral: ∫₀ˣ sin(t)/t dt.",complexity:5200,signature:"(broadcastable<complex | infinity>) -> number",nanBehavior:"propagate",type:([t],e)=>{if(!t)return ye.forResult("number",e.engine._typeResolver);let i=xS(t.type,wg);return i===!1?ye.forResult(t.facts.finite===!0?"complex":"number",e.engine._typeResolver):i===!0?ye.forResult("real",e.engine._typeResolver):ye.forResult("number",e.engine._typeResolver)},evaluate:Bs(([t],{numericApproximation:e,engine:i})=>{if(!E(t))return;let n=Ro(t);if(n==="+oo"||n==="-oo"){let o=n==="+oo"?i.Pi.div(2):i.Pi.div(-2);return e?o.N():cV(i,o)?void 0:o}if(n!==void 0)return i.NaN;if(!t.isComplex&&t.isSame(0))return fo([t],i.Zero);if(!xr(e,t))return;let r=g1(t,o=>[0,$Bt(o)]);if(r!==void 0)return r??void 0;if(zn(i)&&!t.isComplex&&!Number.isNaN(t.re)){let o=zpr(i,Kb(i,t),i.precision);return o===void 0?void 0:np(i,o)}return da(t,o=>E1e(o),void 0,nct)})},CosIntegral:{examples:["N(CosIntegral(1))"],parameters:[{description:"The number; 0 gives −∞, +∞ gives 0, and a negative real number gives a complex value.",sample:"1"}],description:"Cosine integral: γ + ln(x) + ∫₀ˣ (cos(t)−1)/t dt.",complexity:5200,signature:"(broadcastable<complex | infinity>) -> number",nanBehavior:"propagate",type:([t],e)=>{if(!t)return ye.forResult("number",e.engine._typeResolver);let i=xS(t.type,wg);return i===!1?ye.forResult(t.facts.finite===!0?"complex":"number",e.engine._typeResolver):ye.forResult(i===!0&&Ad(bg(t))===!0?wg:"number",e.engine._typeResolver)},evaluate:Bs(([t],{numericApproximation:e,engine:i})=>{if(!E(t))return;let n=Ro(t);if(n==="+oo")return i.Zero;if(n==="-oo"){let o=i.I.mul(i.Pi);return e?o.N():cV(i,o)?void 0:o}if(n!==void 0)return i.NaN;if(!t.isComplex&&t.isSame(0))return i.NegativeInfinity;if(!xr(e,t))return;let r=g1(t,o=>[Eze(o),Math.sign(o)*(Math.PI/2)]);return r!==void 0?r??void 0:zn(i)&&!t.isComplex&&!Number.isNaN(t.re)?uOt(i,Kb(i,t),Lpr):da(t,o=>o<0?i.complex(B2e(-o),Math.PI):B2e(o),void 0,Voi)})},SinhIntegral:{examples:["SinhIntegral(0)","N(SinhIntegral(1))"],parameters:[{description:"The upper limit of the integral from 0; ±∞ gives ±∞.",sample:"1"}],description:"Hyperbolic sine integral: ∫₀ˣ sinh(t)/t dt.",complexity:5200,signature:"(broadcastable<complex | infinity>) -> number",nanBehavior:"propagate",type:([t],e)=>{if(!t)return ye.forResult("number",e.engine._typeResolver);let i=xS(t.type,wg);return i===!1?ye.forResult(t.facts.finite===!0?"complex":"number",e.engine._typeResolver):i===!0?ye.forResult(t.facts.finite===!0?"real":wg,e.engine._typeResolver):ye.forResult("number",e.engine._typeResolver)},evaluate:Bs(([t],{numericApproximation:e,engine:i})=>{if(!E(t))return;let n=Ro(t);if(n==="+oo")return i.PositiveInfinity;if(n==="-oo")return i.NegativeInfinity;if(n!==void 0)return i.NaN;if(!t.isComplex&&t.isSame(0))return fo([t],i.Zero);if(!xr(e,t))return;let r=g1(t,o=>[0,E1e(o)]);if(r!==void 0)return r??void 0;if(zn(i)&&!t.isComplex&&!Number.isNaN(t.re)){let o=Kpr(i,Kb(i,t),i.precision);return o===void 0?void 0:np(i,o)}return da(t,o=>$Bt(o),void 0,r$i)})},CoshIntegral:{examples:["N(CoshIntegral(1))"],parameters:[{description:"The number; 0 gives −∞, ±∞ gives +∞, and a negative real number gives a complex value.",sample:"1"}],description:"Hyperbolic cosine integral: γ + ln|x| + ∫₀ˣ (cosh(t)−1)/t dt.",complexity:5200,signature:"(broadcastable<complex | infinity>) -> number",nanBehavior:"propagate",type:([t],e)=>{if(!t)return ye.forResult("number",e.engine._typeResolver);let i=xS(t.type,wg);return i===!1?ye.forResult(t.facts.finite===!0?"complex":"number",e.engine._typeResolver):ye.forResult(i===!0&&Ad(bg(t))===!0?wg:"number",e.engine._typeResolver)},evaluate:Bs(([t],{numericApproximation:e,engine:i})=>{if(!E(t))return;let n=Ro(t);if(n==="+oo"||n==="-oo")return i.PositiveInfinity;if(n!==void 0)return i.NaN;if(!t.isComplex&&t.isSame(0))return i.NegativeInfinity;if(!xr(e,t))return;let r=g1(t,o=>[B2e(o),Math.sign(o)*(Math.PI/2)]);return r!==void 0?r??void 0:zn(i)&&!t.isComplex&&!Number.isNaN(t.re)?uOt(i,Kb(i,t),Epr):da(t,o=>o<0?i.complex(Eze(-o),Math.PI):Eze(o),void 0,Foi)})},InverseFunction:{examples:["InverseFunction(Sin)","InverseFunction(Tan)(1)"],parameters:[{description:"The function to invert; a function with no known inverse leaves the call unevaluated.",sample:"sin"}],description:"Inverse of a function.",lazy:!0,signature:"(function) -> function",canonical:(t,{engine:e})=>(t=Ra(e,t,1),iqe(e,t)??e._fn("InverseFunction",t)),evaluate:(t,{engine:e})=>iqe(e,t)}},{TrigExpand:{examples:["TrigExpand(Sin(a + b))","TrigExpand(Sin(2x))","TrigExpand(Cos(2 * x))"],parameters:[{description:"The expression whose trigonometric and hyperbolic functions are expanded.",sample:"sin(2x)"}],description:"Expand trigonometric and hyperbolic functions of sums and integer multiples of angles.",lazy:!0,signature:"(value) -> value",type:([t],e)=>{let i=Z_e(e,t,!0);return i===void 0?void 0:ye.forResult(i,e.engine._typeResolver)},canonical:(t,{engine:e})=>e._fn("TrigExpand",Ra(e,t.map(i=>i.canonical),1)),evaluate:([t],{numericApproximation:e})=>{if(!t)return t;let i=x7n(Nf(t.canonical));return e?i.N():i}},TrigToExp:{examples:["TrigToExp(Sin(x))","TrigToExp(Cos(x))"],parameters:[{description:"The expression to rewrite.",sample:"cos(x)"}],description:"Rewrite trigonometric and hyperbolic functions in terms of the complex exponential, exactly.",lazy:!0,signature:"(value) -> value",type:([t],e)=>{let i=Z_e(e,t,!0);return i===void 0?void 0:ye.forResult(i,e.engine._typeResolver)},canonical:(t,{engine:e})=>e._fn("TrigToExp",Ra(e,t.map(i=>i.canonical),1)),evaluate:([t],{numericApproximation:e})=>{if(!t)return t;let i=aAt(Nf(t.canonical));return e?i.N():i}},TrigReduce:{examples:["TrigReduce(Sin(x)^2)","TrigReduce(Sin(x) * Cos(x))"],parameters:[{description:"The expression whose products and powers are reduced.",sample:"sin(x)^2"}],description:"Rewrite products and integer powers of trigonometric and hyperbolic functions as a linear combination of functions of multiple angles (the inverse of TrigExpand).",lazy:!0,signature:"(value) -> value",type:([t],e)=>{let i=Z_e(e,t,!1);return i===void 0?void 0:ye.forResult(i,e.engine._typeResolver)},canonical:(t,{engine:e})=>e._fn("TrigReduce",Ra(e,t.map(i=>i.canonical),1)),evaluate:([t],{numericApproximation:e})=>{if(!t)return t;let i=qSi(Nf(t.canonical));return e?i.N():i}}}],jpr={real:[Sc(0,!0,1,!0)],complex:[Sc(-1/0,!1,0,!1),Sc(1,!1,1/0,!1)],poles:[],poleType:"number"},Opr=new Set(["deg","rad","grad","turn","arcmin","arcsec"]);









var hOt=Cki("rad");








var qpr=new Set(["Sin","Cos","Tan","Cot","Sec","Csc","Sinh","Cosh","Tanh","Coth","Sech","Csch","Arcsin","Arccos","Arctan","Arccot","Arcsec","Arccsc","Arsinh","Arcosh","Artanh","Arcoth","Arsech","Arcsch"]);















var afr={admittedAs:"none",add:(t,{engine:e,numericApproximation:i})=>ifr(e,t,i),multiply:(t,{engine:e,numericApproximation:i})=>nfr(e,t,i),negate:(t,{engine:e,numericApproximation:i})=>ed(t.evaluated)?Ose(tbt(e,t.evaluated),i):void 0,divide:(t,e,{engine:i,numericApproximation:n})=>{let[r,o]=[t.evaluated,e.evaluated];if(zce(r)===void 0&&zce(o)===void 0||!Bst(r)||!Bst(o))return;let{operands:s,negated:a}=AXi([r,o]),l=Mki(i,s[0],s[1]);if(l!==void 0)return Ose(a?bXi(i,l):l,n)},power:(t,e,{engine:i,numericApproximation:n})=>{let r=t.evaluated;if(!ed(r))return;let o=e.evaluated;if(n){let s=e.exact();E(s)&&(o=s)}if(!$s(o))return Ose(Eer(i,r,o),n)},compare:(t,e,{tolerance:i})=>{let n=bOt(t),r=bOt(e),o=CXi(n,r,{tolerance:i??0,exact:i===void 0,nominal:!0});return o!==void 0?o:yXi(n,r)!==void 0?"unordered":void 0},isExact:t=>!ed(t)||!Mfn(t.op1),isNaN:t=>{if(!ed(t))return!1;let e=t.op1;return rl(e)?e.op1.isNaN===!0:e.isNaN===!0},resultType:t=>sfr(t)},lfr={Quantity:{description:"A value paired with a physical unit",wikidata:"Q309314",examples:["Quantity(3, m) + Quantity(50, cm)",'Quantity(30, "km/h")'],parameters:{magnitude:{description:"The numeric value, in the unit that follows.",sample:"3"},unit:{description:'The unit, a unit name or a string such as `"km/h"`; a compound unit whose factors cancel gives a plain number.',sample:'"m"'}},complexity:1200,lazy:!0,signature:"(magnitude: value, unit: value) -> quantity",arithmetic:afr,eq:(t,e)=>ofr(t,e),canonical:(t,{engine:e})=>{if(t.length!==2)return e.error("incompatible-type");let i=t[0].canonical,n=Bse(e,"Quantity",[i,t[1]]);if(n!==void 0)return n;let r=Lwe(e,t[1]);if(y(r,"Error"))return e._fn("Quantity",[i,r]);let o=Fer(e,i,r);return o!==void 0?o:e._fn("Quantity",[i,LM(e,r)])},evaluate:(t,{numericApproximation:e,engine:i})=>{let n=e?t[0].N():t[0].evaluate();return Bse(i,"Quantity",[n,t[1]])??i._fn("Quantity",[n,t[1]])},evaluateAsync:async(t,e)=>{let{numericApproximation:i,engine:n}=e,r=i&&!y(t[0])?ds(n,e.effects,()=>t[0].N(),e._contextStack,e._precisionWindow):await t[0].evaluateAsync(Ag(e));return Bse(n,"Quantity",[r,t[1]])??n._fn("Quantity",[r,t[1]])}}};
var y2="infinite";





















var Vyt={undecided:!0};

var wOt={lo:-1/0,hi:1/0};








































var kOt=[1.4616321449683622,1.4616321449683625];




var WXi={Ln:{exact:xG("Ln",!0,t=>({lo:t.Zero,atLo:t.NegativeInfinity})),kernel:Mr.ln},Sinh:{exact:xG("Sinh",!0),kernel:Mr.sinh},Tanh:{exact:xG("Tanh",!0),kernel:Mr.tanh},Arsinh:{exact:xG("Arsinh",!0),kernel:Mr.asinh},Arctan:{exact:xG("Arctan",!0),kernel:Mr.atan,angle:"out"},Artanh:{exact:xG("Artanh",!0,t=>({lo:t.NegativeOne,hi:t.One,atLo:t.NegativeInfinity,atHi:t.PositiveInfinity})),kernel:Mr.atanh},Arcosh:{exact:xG("Arcosh",!0,t=>({lo:t.One})),kernel:Mr.acosh},Arcsin:{exact:xG("Arcsin",!0,t=>({lo:t.NegativeOne,hi:t.One})),kernel:Mr.asin,angle:"out"},Arccos:{exact:xG("Arccos",!1,t=>({lo:t.NegativeOne,hi:t.One})),kernel:Mr.acos,angle:"out"},Erf:{exact:xG("Erf",!0),kernel:Mr.erf},Erfc:{exact:xG("Erfc",!1),kernel:Mr.erfc},Sin:{exact:(t,e,i)=>Mst(t,e,"Sin",i),kernel:Mr.sin,angle:"in"},Cos:{exact:(t,e,i)=>Mst(t,e,"Cos",i),kernel:Mr.cos,angle:"in"},Tan:{exact:(t,e,i)=>WOt(t,e,"Tan",i),kernel:Mr.tan,angle:"in"},Cot:{exact:(t,e,i)=>WOt(t,e,"Cot",i),kernel:Mr.cot,angle:"in"},Sec:{exact:(t,e,i)=>ROt(t,e,"Sec",i),kernel:Mr.sec,angle:"in"},Csc:{exact:(t,e,i)=>ROt(t,e,"Csc",i),kernel:Mr.csc,angle:"in"},Cosh:{exact:wfr,kernel:Mr.cosh},Abs:{exact:(t,e,i)=>{let n=Jce(t,e);return Xl(t,n.lo,n.hi,i)},kernel:Mr.abs},Sign:{exact:(t,e,i)=>YOt(t,e,"Sign",i),kernel:Mr.sign},Heaviside:{exact:(t,e,i)=>YOt(t,e,"Heaviside",i),kernel:Mr.heaviside},Gamma:{exact:Zfr,kernel:Mr.gamma},Fract:{exact:Gfr,kernel:Mr.fract}};















var Xfr=new Set(["Abs","Sin","Cos","Sinh","Cosh","Tanh","Arctan","Arsinh","Erf","Erfc","Fract","Sign","Heaviside"]),Hfr=new Set(["Add","Negate","Subtract","Multiply","Sum","Product"]),Tfr=new Set(["Max","Min","Clamp","ElementMax","ElementMin"]);

var Kfr={admittedAs:"real",add:(t,e)=>hfr(t,e),multiply:(t,e)=>mfr(t,e),negate:(t,e)=>pfr(t,e),divide:(t,e,i)=>Cfr(t,e,i),power:(t,e,i)=>bfr(t,e,i),compare:(t,e,i)=>Vfr(t,e,i),extremum:(t,e,i)=>Dfr(t,e,i),apply:(t,e,i)=>Yfr(t,e,i),isExact:t=>!y(t)||!fy(t)?!0:t.ops.every(e=>cD(e)),isNaN:()=>!1,resultType:(t,e)=>zfr(t,e)};


var Qne="real | signed_infinity | nan";





var _fr={Enclosure:{description:"A closed interval [lo, hi] that encloses one real number, with interval arithmetic.",complexity:1200,lazy:!0,signature:"(real | signed_infinity | nan | set<real>, (real | signed_infinity | nan)?) -> enclosure | nan",parameters:[{description:"The lower endpoint, or an `Interval` to enclose; a number alone gives the enclosure of that point.",sample:"0"},{description:"The upper endpoint; two endpoints in the wrong order are swapped.",sample:"1"}],type:(t,{engine:e})=>{let i=e.type("nan").type;return t.length===2&&t.every(n=>yn(n.type,i))&&!t.every(n=>!yn(n.type,e.type("signed_infinity").type))?e.type("enclosure"):e.type("enclosure | nan")},arithmetic:Kfr,eq:(t,e)=>Ffr(t,e),examples:["Enclosure(0, 1) + Enclosure(1/3, 2)","Sin(Enclosure(0, Pi))","N(Enclosure(0, Pi))"],canonical:(t,{engine:e})=>{if(t.length<1||t.length>2)return e.error("incompatible-type");let i=t.map(a=>a.canonical);if(i.length===1){let[a]=i;if(y(a,"Interval"))return kXi(e,a,!1)??e._fn("Enclosure",[a]);if(a.type.matches("set")&&!a.type.isUnknown)return e._fn("Enclosure",[y(a)?e.typeError(e.type(Qne).type,a.type,a):a]);let l=s5e(e,a);return l!==void 0?e._fn("Enclosure",[l]):e._fn("Enclosure",[a,a])}let n=i.map(a=>s5e(e,a)??a);if(n.some((a,l)=>a!==i[l]))return e._fn("Enclosure",n);let[r,o]=i,s=_ce(r,o);return e._fn("Enclosure",s!==void 0&&s>0?[o,r]:[r,o])},evaluatesOperands:!0,evaluate:(t,{numericApproximation:e,engine:i})=>Jfr(i,t,e===!0)}};

var jfr=[{Mandelbrot:{description:"Smooth escape-time value for the Mandelbrot set. Returns 1 for points inside the set, values in [0,1) for escaping points.",examples:["Mandelbrot(0, 100)","Mandelbrot(1 + i, 100)"],complexity:1200,signature:"(c: complex, maxIterations: integer) -> real",parameters:{c:{description:"The point of the complex plane, the constant of `z^2 + c`.",sample:"-0.5 + 0.5i"},maxIterations:{description:"The maximum number of iterations, a positive integer; a point that has not escaped by then counts as inside the set.",sample:"100"}},evaluate:([t,e],{engine:i})=>{let n=w_e(t),r=HOt(e);if(!(n===void 0||r===void 0))return i.number(Wtt(0,0,n.cx,n.cy,r))}},Julia:{description:"Smooth escape-time value for a Julia set with parameter c. Returns 1 for points inside the set, values in [0,1) for escaping points.",examples:["Julia(0, -0.4 + 0.6i, 100)","Julia(1, -0.4 + 0.6i, 100)"],complexity:1200,signature:"(z: complex, c: complex, maxIterations: integer) -> real",parameters:{z:{description:"The starting point of the iteration of `z^2 + c`.",sample:"0.5i"},c:{description:"The constant of the iteration, which selects the Julia set.",sample:"-0.4 + 0.6i"},maxIterations:{description:"The maximum number of iterations, a positive integer; a point that has not escaped by then counts as inside the set.",sample:"100"}},evaluate:([t,e,i],{engine:n})=>{let r=w_e(t),o=w_e(e),s=HOt(i);if(!(r===void 0||o===void 0||s===void 0))return n.number(Wtt(r.cx,r.cy,o.cx,o.cy,s))}}}],TOt={a:0,b:1};




var Qfr={description:"Optional: a dictionary `{parameters -> (a, b)}`, the convention of Mathematica's `FourierParameters`. The default `(0, 1)` scales by `1/√n` with the kernel `e^(+2πi…)`; `(1, -1)` is the signal-processing convention of NumPy (no scale on the forward transform, `e^(−2πi…)`); `(-1, 1)` is the data-analysis convention. `a` is a real number and `b` is 1 or -1.",sample:"{parameters -> (1, -1)}"};
var $fr={Fourier:zOt(!1),InverseFourier:zOt(!0)};

var g6=[{name:"core",definitions:pdr},{name:"control-structures",requires:["core"],definitions:nlr},{name:"logic",requires:["core"],definitions:[$Ir,ehr]},{name:"collections",requires:["core"],definitions:[zQn,f$n]},{name:"colors",requires:["core"],definitions:IUn},{name:"regexp",requires:["core"],definitions:qsr},{name:"relop",requires:["core"],definitions:zar},{name:"arithmetic",requires:["core"],definitions:[...hbt,...Per,_fr]},{name:"fractals",requires:["arithmetic"],definitions:jfr},{name:"trigonometry",requires:["arithmetic"],definitions:_pr},{name:"calculus",requires:["arithmetic"],definitions:Jsr},{name:"polynomials",requires:["arithmetic"],definitions:ymr},{name:"combinatorics",requires:["arithmetic"],definitions:hgr},{name:"number-theory",requires:["arithmetic"],definitions:[...Bhr,hOn]},{name:"special-functions",requires:["arithmetic"],definitions:Ipr},{name:"linear-algebra",requires:["arithmetic"],definitions:[...dIr,$fr]},{name:"statistics",requires:["arithmetic"],definitions:[...Apr,...Anr]},{name:"units",requires:["arithmetic"],definitions:[Der,lfr]},{name:"physics",requires:["arithmetic","units"],definitions:{SpeedOfLight:{description:"Speed of light in vacuum",isConstant:!0,wikidata:"Q2111",type:"quantity",value:t=>NG(t,[t.number(299792458),t._fn("Divide",[Ed(t,"m"),Ed(t,"s")])])},PlanckConstant:{description:"Planck constant",isConstant:!0,wikidata:"Q122894",type:"quantity",value:t=>NG(t,[t.number(662607015e-42),t._fn("Multiply",[Ed(t,"J"),Ed(t,"s")])])},Mu0:{description:"Vacuum permeability",isConstant:!0,wikidata:"Q1515261",type:"quantity",value:t=>NG(t,[t.number(125663706212e-17),t._fn("Divide",[Ed(t,"N"),t._fn("Power",[Ed(t,"A"),t.number(2)])])])},StandardGravity:{description:"Standard acceleration due to gravity",isConstant:!0,wikidata:"Q30006",type:"quantity",value:t=>NG(t,[t.number(9.80665),t._fn("Divide",[Ed(t,"m"),t._fn("Power",[Ed(t,"s"),t.number(2)])])])},ElementaryCharge:{description:"Elementary electric charge",isConstant:!0,wikidata:"Q2101",type:"quantity",value:t=>NG(t,[t.number(1602176634e-28),Ed(t,"C")])},BoltzmannConstant:{description:"Boltzmann constant",isConstant:!0,wikidata:"Q5962",type:"quantity",value:t=>NG(t,[t.number(1380649e-29),t._fn("Divide",[Ed(t,"J"),Ed(t,"K")])])},AvogadroConstant:{description:"Avogadro constant",isConstant:!0,wikidata:"Q6203",type:"quantity",value:t=>NG(t,[t.number(602214076e15),t._fn("Power",[Ed(t,"mol"),t.number(-1)])])},VacuumPermittivity:{description:"Vacuum permittivity (electric constant)",isConstant:!0,wikidata:"Q6158",type:"quantity",value:t=>NG(t,[t.number(88541878128e-22),t._fn("Divide",[Ed(t,"F"),Ed(t,"m")])])},GravitationalConstant:{description:"Newtonian constant of gravitation",isConstant:!0,wikidata:"Q18373",type:"quantity",value:t=>NG(t,[t.number(66743e-15),t._fn("Divide",[t._fn("Power",[Ed(t,"m"),t.number(3)]),t._fn("Multiply",[Ed(t,"kg"),t._fn("Power",[Ed(t,"s"),t.number(2)])])])])},StefanBoltzmannConstant:{description:"Stefan-Boltzmann constant",isConstant:!0,wikidata:"Q51374",type:"quantity",value:t=>NG(t,[t.number(5670374419e-17),t._fn("Divide",[Ed(t,"W"),t._fn("Multiply",[t._fn("Power",[Ed(t,"m"),t.number(2)]),t._fn("Power",[Ed(t,"K"),t.number(4)])])])])},GasConstant:{description:"Molar gas constant",isConstant:!0,wikidata:"Q182333",type:"quantity",value:t=>NG(t,[t.number(8.314462618),t._fn("Divide",[Ed(t,"J"),t._fn("Multiply",[Ed(t,"mol"),Ed(t,"K")])])])}}}];





var kst={code:"static-type-error",kind:"correctness"},D1={code:"unsettled-shape"},iCr={code:"unsupported-mode"},hv={code:"lane-mismatch",kind:"correctness"},ate={code:"bigint-lane"},lte={code:"possible-nothing"},PI=class extends Error{constructor(e,i,n,r){super(`${e}: ${i}`),this.node=e,this.cause=i,this.head=n,this.reason=r,this.name="Decline"}node;cause;head;reason},_B=class extends PI{constructor(e,i,n=!1){super(e.node,e.cause,e.head,e.reason),this.declaration=i,this.marked=n}declaration;marked},DXi=class extends PI{constructor(t){super("program",t.length===1?`the input ${t[0]} has no type`:`the inputs ${t.join(", ")} have no type`),this.names=t}names};







var LOt=Object.freeze({Power:"each",Mod:"each",Root:"each",Arctan2:"each",Add:"all",Multiply:"scale",Divide:"scale",Abs:"norm"});










var EOt=new WeakMap;










var G_e=class{constructor(t){this.value=t}value},_Xi=class extends Map{constructor(t,e,i,n,r,o){super(),this.engine=t,this.definitions=e,this.names=i,this.lanes=n,this.box=r,this.unbox=o,this.slots=e.map(()=>{}),e.forEach((s,a)=>super.set(s,a))}engine;definitions;names;lanes;box;unbox;slots;get(t){let e=super.get(t);if(e===void 0)return;let i=this.slots[e];if(i!==void 0)return i instanceof G_e?i.value:this.box(e,i)}set(t,e){let i=super.get(t);if(i===void 0)return this;if(e===void 0)return this.slots[i]=void 0,this;let n=e,r=this.unbox(i,n);return this.slots[i]=r===void 0?new G_e(n):r,this}store(t,e){return typeof e!="object"&&Object.is(this.slots[t],e)?NaN:(this.slots[t]=e,this.definitions[t]._writeVersion+=1,this.engine._noteStateEvent({kind:"value-write",ephemeral:!1,callable:!1,typeRead:!1}),NaN)}read(t){let e=this.slots[t];if(e instanceof G_e)throw new TypeError(`The local "${this.names[t]}" that a function value of the compiled code writes holds ${e.value.toString()}, not a value of the lane ${this.lanes[t]??"of the local"}.`);return e}},uCr=Object.freeze(["text.joinl","text.joinl.sep","text.elem","text.at","text.ordering","text.ordering.cp"]);
var cCr=Object.freeze(["text.chars","build","filter"]),dCr={kind:"union",types:["character","string"]},wme=t=>ie(t.type.type,dCr),ICr=(t,e)=>t?.signatures.some(([i,n])=>n==="string"||i.includes("string")&&e.ops.some(wme))===!0,hCr={StringRepeat:[[1,0]],PadStart:[[1,0],[2,"text"]],PadEnd:[[1,0],[2,"text"]],StringReplace:[[1,"text"],[3,1]]};






var KT=(t,e)=>y(e,"List")&&t.isLibrary(e),bCr=Object.freeze({Count:[1,2],IsEmpty:[1],Rest:[1],Most:[1],Reverse:[1],Take:[2],Drop:[2],RotateLeft:[1,2],RotateRight:[1,2],Median:[1],Mode:[1],Quartiles:[1],InterquartileRange:[1],Skewness:[1],Kurtosis:[1],Covariance:[2],PopulationCovariance:[2],Correlation:[2],Sort:[1,2],Ordering:[1],Unique:[1],Any:[1,2],All:[1,2],Contains:[2],IndexOf:[2],Dot:[2],Norm:[1,2],DeleteAt:[2],Insert:[3],Slice:[3],Linspace:[1,2,3],Chunk:[2],Partition:[2,3],TakeWhile:[2],DropWhile:[2],FlatMap:[2],Scan:[2,3],Element:[2],Identity:[1],CountIf:[2],Find:[2],IndexWhere:[2],Position:[2],ArgMax:[1,2],ArgMin:[1,2],MaxBy:[2],MinBy:[2],RandomSample:[2],StartsWith:[2],EndsWith:[2],ContainsSequence:[2]}),yCr=new Set(["Append","DeleteAt","Insert","Slice","Linspace","Chunk","Partition","TakeWhile","DropWhile","FlatMap","Scan","Tabulate","Element","Identity","CountIf","Find","IndexWhere","Position","ArgMax","ArgMin","MaxBy","MinBy","RandomSample","ApplyWhole","StartsWith","EndsWith","ContainsSequence"]),vCr=["Variance","PopulationVariance","StandardDeviation","PopulationStandardDeviation"],zAe=new Map([["Mode","mode"],["Quartiles",void 0],["InterquartileRange",void 0],["Skewness","skewness"],["Kurtosis","kurtosis"],["Covariance","covariance"],["PopulationCovariance","pcovariance"],["Correlation","correlation"]]),ZCr=new Set(["Drop","Take","Rest","Most","Reverse"]),JOt="the rows of a Chunk or a Partition read as a list (the result of the program only)";
var _a="real",x_e="boolean",gte=Object.freeze({add:Zt(void 0,2,[[[_a,_a],_a,"add"]],{}),sub:Zt(void 0,2,[[[_a,_a],_a,"sub"]],{}),mul:Zt(void 0,2,[[[_a,_a],_a,"mul"]],{}),div:Zt(void 0,2,[[[_a,_a],_a,"div"]],{}),abs:Zt(void 0,1,[[[_a],_a,"abs"]],{}),sqrt:Zt(void 0,1,[[[_a],_a,"sqrt"]],{}),cbrt:Zt(void 0,1,[[[_a],_a,"cbrt"]],{}),pow:Zt(void 0,2,[[[_a,_a],_a,"pow"]],{}),sin:Zt(void 0,1,[[[_a],_a,"sin"]],{}),cos:Zt(void 0,1,[[[_a],_a,"cos"]],{}),atan2:Zt(void 0,2,[[[_a,_a],_a,"atan2"]],{}),rem:Zt(void 0,2,[[[_a,_a],_a,"rem"]],{}),lt:Zt(void 0,2,[[[_a,_a],x_e,"lt"]],{}),le:Zt(void 0,2,[[[_a,_a],x_e,"le"]],{}),select:Zt(void 0,3,[[[x_e,_a,_a],_a,"select"]],{}),real:Zt(void 0,1,[[["complex"],_a,"cre"]],{})}),_Ot=t=>["real","integer","boolean","string","complex","nothing"].includes(t.lane),GCr=new Set(["elem","field","at","atu","atp","get"]),Hyt=Object.freeze({Rgb:"rgb",Hsl:"hsl",Hsv:"hsv",Oklab:"oklab",Oklch:"oklch"}),xCr=new Set([...Object.keys(Hyt),"AsRgb","AsHsl","AsHsv","AsOklab","AsOklch","ColorMix","ColorDelta","ColorContrast","ContrastingColor","GamutMap","Colormap","Color","Rgb255","ColorMatches","ColorUpdate"]),NCr=1e-6,KAe=["r","g","b"],ute=["l","c","h"],BCr=16;

var WCr=4;
var RCr=10;
var kCr=40;

var NU=t=>({lane:"array",shape:[],array:t});



var DCr="a read or a store of an array in the body of a function literal that is an operand or a value (map(k => a[k], 1..n), a function given to reduce): the interpreter can compute an element after a later store; write a loop, or take listFrom(a)";

var jOt=16777216;

var BO=Object.freeze({lane:"color",shape:[],space:"rgb",mixed:!0}),OOt=t=>({lane:"color",shape:[],...t.space===void 0?{}:{space:t.space},...t.mixed===!0?{mixed:!0}:{}});


var g5e=t=>typeof t!="object"?void 0:t.kind==="tuple"?[t]:t.kind==="union"&&t.types.every(e=>typeof e=="object"&&e.kind==="tuple")?t.types:void 0;



var POt={string:"string",color:"color",boolean:"boolean",integer:"integer",real:"real",nothing:"nothing"};





var GGe=t=>t==="unknown"||typeof t=="object"&&(t.kind==="broadcastable"||t.kind==="union"&&!oI(t));







var QOt={has:t=>t==="enclosure"};
var QXi={Ln:"ln",Sinh:"sinh",Tanh:"tanh",Arsinh:"asinh",Arctan:"atan",Artanh:"atanh",Arcosh:"acosh",Arcsin:"asin",Arccos:"acos",Erf:"erf",Erfc:"erfc",Sin:"sin",Cos:"cos",Tan:"tan",Cot:"cot",Sec:"sec",Csc:"csc",Cosh:"cosh",Abs:"abs",Sign:"sign",Heaviside:"heaviside",Gamma:"gamma",Fract:"fract"};
var xGe={has:t=>t==="enclosure"},jce="the kind type 'enclosure'";

var t7t=`a collection of values of ${jce}: the compiled representation of a value kind describes one value`,UCr=new Set([...Xvi,"List","Tuple","Hold","Apply"]);
var $Cr=new Set(["Sum","Product","Integrate","NIntegrate"]);

var u5e={Less:"less",Greater:"greater",LessEqual:"lessEqual",GreaterEqual:"greaterEqual",Equal:"equal",NotEqual:"notEqual"},$Xi={Floor:"floor",Ceil:"ceil",Truncate:"trunc",Round:"round"},t0r=["to-even","toward-zero","toward-positive-infinity","toward-negative-infinity"],LAe=(t,e)=>`_IA.${t}(${Array.from({length:e},(i,n)=>`$${n}`).join(", ")})`,qXi=Object.freeze({"enc.enclose":"_IA.enclose($0)","enc.strip":"_IA.stripEnclosure($0)","enc.finite":"_IA.finiteOperand($0)","enc.range":"{ lo: $0.lo, hi: $1.hi }",...Object.fromEntries([...new Set([...Object.values(QXi),"negate","exp","sqrt","square","log10","log2","ln","abs",...Object.values($Xi)])].map(t=>[`enc.${t}`,LAe(t,1)])),...Object.fromEntries(t0r.map(t=>[`enc.round.${t}`,`_IA.round($0, "${t}")`])),...Object.fromEntries(["add","sub","mul","div","hypot","atan2","max","min","powInterval"].map(t=>[`enc.${t}`,LAe(t,2)])),"enc.clamp":LAe("clamp",3),"enc.pow":"_IA.pow($0, $1.lo)","enc.powRational":"_IA.powRational($0, $1.lo, $2.lo)","enc.powBranch.odd":"_IA.powRealBranch($0, $1.lo, true)","enc.powBranch.even":"_IA.powRealBranch($0, $1.lo, false)","enc.mod":'((_x, _m) => { const _v = _IA.unwrap(_m); return _v !== undefined && _v.lo === 0 && _v.hi === 0 ? { kind: "empty" } : _IA.enclose(_IA.mod(_x, _m)); })($0, $1)',...Object.fromEntries(Object.values(u5e).map(t=>[`enc.${t}`,LAe(t,2)])),"enc.and":"_IA.and($0, $1)"}),i0r=Object.entries(qXi).map(([t,e])=>{let i=(e.match(/\$(\d)/g)??[]).reduce((o,s)=>Math.max(o,Number(s[1])+1),0),n=Object.values(u5e).some(o=>t===`enc.${o}`),r=Array.from({length:i},()=>t==="enc.and"?"boolean":gt);return Zt(void 0,i,[[r,n||t==="enc.and"?"boolean":gt,t]],{})});




var S_e=t=>`${t} of a matrix whose number of rows is known at run time only (a list of lists of run-time length)`,a0r=Object.freeze(["Matrix","Transpose","ConjugateTranspose","Trace","Diagonal","Determinant","Inverse","MatrixPower","MatrixExp","Fourier","InverseFourier","MatrixMultiply","RowReduce","Rank","Shape","Flatten","Reshape","Cross"]);


var i7t=15;















var f0r={code:n0t,kind:"correctness"},o7t=new Set(["If","Which","Block","Declare","Assign","List","At","Length","Range","Map","Filter","Reduce","Typed","Limits","Loop","Tuple","PointList","Comprehension","ParallelComprehension","Repeat","Iterate","First","Second","Third","Last","Count","IsEmpty","Rest","Most","Reverse","Take","Drop","RotateLeft","RotateRight","Mean","Variance","PopulationVariance","StandardDeviation","PopulationStandardDeviation","Median","Mode","Quartiles","InterquartileRange","Skewness","Kurtosis","Covariance","PopulationCovariance","Correlation","Sort","Ordering","Unique","Any","All","Contains","IndexOf","Dot","Norm","Append","DeleteAt","Insert","Slice","Linspace","Chunk","Partition","TakeWhile","DropWhile","FlatMap","Scan","Tabulate","Identity","CountIf","Find","IndexWhere","Position","ArgMax","ArgMin","MaxBy","MinBy","ApplyWhole","StartsWith","EndsWith","ContainsSequence",...a0r]),C0r=new Set(["Random","RandomChoice","RandomSample","List","Range","Interval","Open","Tuple"]),A0r=new Set(["Add","Subtract","Negate","Multiply","Divide"]),iHi=t=>y(t,"List")&&t.ops.every(e=>iHi(e)||E(e)&&e.im===0&&Number.isFinite(e.re)),b0r=new Set(["Map","Filter","Reduce","Range","Loop","ParallelLoop","Comprehension","ParallelComprehension","Repeat","Iterate","Scan","Tabulate","FlatMap"]),y0r=Object.freeze({names:new Set,writes:new Set,loop:!1,slice:!0,size:1,answered:!1}),uT=1e4,W_e=" skip",s7t=" done",EAe=`a derivative with no closed form of at most ${uT} nodes in radians at compile time`,R_e=5e4,d5e=(t,e)=>`host${t}.${e}`,v0r=t=>/^host\d+\./.test(t),zst=t=>`call.host${t}`,nHi={Less:(t,e)=>t<e,LessEqual:(t,e)=>t<=e,Greater:(t,e)=>t>e,GreaterEqual:(t,e)=>t>=e,Equal:(t,e)=>t===e,NotEqual:(t,e)=>t!==e},Z0r=Object.keys(nHi),rHi=t=>/^call\.host\d+$/.test(t),a7t=4,w0r=128,l7t=t=>y(t,"List")&&t.nops>=w0r&&t.ops.every(e=>E(e)&&e.im===0);
var k_e=(t,e)=>t==="write"||e==="write"?"write":t??e,oHi=class extends PI{},Y_e=(t,e)=>({keep:t,seen:!1,...e===void 0?{}:{only:e},read:new Set,feeds:new Map});












var $se={add:"($0 + $1)",sub:"($0 - $1)",neg:"(-$0)",mul:"($0 * $1)",div:"($0 / $1)"},Tyt={lt:"($0 < $1)",le:"($0 <= $1)",gt:"($0 > $1)",ge:"($0 >= $1)"},zyt={and:"($0 && $1)",or:"($0 || $1)",not:"(!$0)"},G1=(t,e)=>Object.fromEntries(e.map(i=>[i,`${t}${i}($0)`])),Kyt=t=>t.length===1?/^\s*return (.*);$/s.exec(t[0])?.[1]:void 0,W0r=64;
var Lyt=(t,e,i)=>i.k==="op"&&e.types[i.out].shape.length>0&&xd(t,i.op)?.row.threads===!0,lHi=(t,e,i,n)=>Lyt(t,e,i)&&Yh(e.types[Kl(i)[0]].shape,e.types[Kl(n)[0]].shape);
var k0r={"text.in":"_SYS.ct($0)","text.length":"_SYS.tlength($0)","text.isundef":"($0 === undefined)","text.upper":"_SYS.tupper($0)","text.lower":"_SYS.tlower($0)","text.fold":"_SYS.cfold($0)","text.trim":"_SYS.trimText($0, undefined, true, true)","text.trim.set":"_SYS.trimText($0, $1, true, true)","text.trimstart":"_SYS.trimText($0, undefined, true, false)","text.trimstart.set":"_SYS.trimText($0, $1, true, false)","text.trimend":"_SYS.trimText($0, undefined, false, true)","text.trimend.set":"_SYS.trimText($0, $1, false, true)","text.repeat":"_SYS.trepeat($0, $1)","text.padstart":"_SYS.padText($0, $1, ' ', true, 'PadStart')","text.padstart.with":"_SYS.padText($0, $1, $2, true, 'PadStart')","text.padend":"_SYS.padText($0, $1, ' ', false, 'PadEnd')","text.padend.with":"_SYS.padText($0, $1, $2, false, 'PadEnd')","text.replace":"_SYS.srep($0, $1, $2)","text.replace.count":"_SYS.srep($0, $1, $2, $3)","text.rerep":"_SYS.rerep($0, $1, $2)","text.rerep.count":"_SYS.rerep($0, $1, $2, $3)","text.startswith":"_SYS.seqat($0, $1, false)","text.endswith":"_SYS.seqat($0, $1, true)","text.compare":"_SYS.cmpc($0, $1)","text.num":"_SYS.tnum($0)","text.concat":"_SYS.tconcat($0, $1)","text.empty":"''","text.string":"$0","text.join":"_SYS.tjoin($0, $1)","text.joinl":"_SYS.tjoinl($0, '')","text.joinl.sep":"_SYS.tjoinl($0, $1)","text.elem":"_SYS.tel($0, $1)","text.at":"_SYS.tat($0, $1)","text.eq":"($0 === $1)","text.ne":"($0 !== $1)","text.cmpu":"_SYS.cmpu($0, $1)","text.ordering":"_SYS.tord($0, false)","text.ordering.cp":"_SYS.tord($0, true)",...Object.fromEntries(qxi.flatMap(t=>p0t.map(e=>[`colortostring.${t}.${e}`,`_SYS.colorToString('${t}', $0, $1, $2, $3, '${e}')`])))},Y0r={"text.chars":({outs:[t,e],args:[i]})=>({open:[`const ${e} = _SYS.tchars(${i});`,`const ${t} = ${e}.length;`],close:()=>[]})},Eyt=Number.MAX_SAFE_INTEGER,d7t=new WeakMap;

var V0r=class extends Ss{_kind="object";[Symbol.toStringTag]="[BoxedObject]";_slots;_version=0;_serial;_type;typeName;constructor(t,e,i,n,r){super(t,r),this.typeName=e,this._type=i,this._slots=n,this._serial=gHi(t),MIi(t)}get operator(){return"Object"}get json(){return rfi(this)}get hash(){return OZ("Object"+this._serial)}get digest(){return lVe(this),$D(`O${JSON.stringify(this.json)}`)}get type(){return this._type}get isPure(){return!0}get isCanonical(){return!0}set isCanonical(t){}get value(){}has(t){return sVe(this,t)}get complexity(){return 1e3}get isCollection(){return!1}get isIndexedCollection(){return!1}get isLazyCollection(){return!1}get canonical(){return this}get structural(){return this}evaluate(t){return this}N(){return this}simplify(t){return this}subs(t,e){return this}map(t,e){return this}_unshared(){return this}_field(t){return sk(this,this._version),this._slots.get(t)}_fieldType(t){return Cw(this._type.type)?.elements[t]}get isConstant(){return!0}_store(t,e){if(Ule(e,this.engine))throw new Error(`object-foreign-engine: cannot store an object that belongs to a different engine into "${this.typeName}.${t}"`);if(!uHi(this._slots.get(t),e)){if(this._version>=Eyt)throw new Error(`Object version counter exhausted: too many stores to this "${this.typeName}" object`);this._slots.set(t,e),this._version+=1,this.engine._objectStoreEpoch+=1,this.engine._noteStateEvent({kind:"object-store"})}}match(t,e){let i=sl(t)?t:this.engine.expr(t,{form:"raw"});return Nl(i)?{[Wd(i)]:this}:rh(i)&&i===this?{}:null}};



var dHi=class extends Us{constructor(t,e,i,n){super(t,e,i,{canonical:!0}),this.tag=e,this.tupleType=n}tag;tupleType;get type(){return this.tupleType}get _tupleLayout(){return this.tupleType}evaluate(t){return!t?.signal?.aborted&&(this.tag!=="Tuple"||_n(this,"Tuple"))?this:super.evaluate(t)}},Ite=class extends Ss{_kind="array";[Symbol.toStringTag]="[BoxedArray]";_spec;_cells;_clamped;_count;_version;_fetch;_staleRef;_serial;_type;constructor(t,e,i,n,r){super(t),this._spec=e,this._cells=i,this._clamped=e.color?F_e(i):void 0,this._count=n,this._version=0,this._fetch=void 0,this._staleRef=void 0,this._serial=gHi(t),this._type=r,MIi(t)}get operator(){return"Array"}get json(){return sfi(this)}get hash(){return OZ("Array"+this._serial)}get digest(){return lVe(this),$D(`A${JSON.stringify(this.json)}`)}get type(){return this._type}get cells(){return this._fetch!==void 0&&this._refresh(),this._cells}get stale(){return this._fetch!==void 0}get version(){return this._version}get count(){return this._count}get cellType(){return this._spec.cellType}get _storage(){return this._spec.storage}get _tuple(){return this._spec.tuple}get _color(){return this._spec.color}get _tupleTag(){return this._spec.tag}get isPure(){return!0}get isCanonical(){return!0}set isCanonical(t){}get value(){}has(t){return sVe(this,t)}get complexity(){return 1e3}get isCollection(){return!1}get isIndexedCollection(){return!1}get isLazyCollection(){return!1}get isConstant(){return!0}get canonical(){return this}get structural(){return this}evaluate(t){return this}N(){return this}simplify(t){return this}subs(t,e){return this}map(t,e){return this}_unshared(){return this}match(t,e){let i=sl(t)?t:this.engine.expr(t,{form:"raw"});return Nl(i)?{[Wd(i)]:this}:Dl(i)&&i===this?{}:null}_read(t){this._fetch!==void 0&&this._refresh(),sk(this,this._version);let e=m7t(t,this._count);return e<0?J0r(this.engine,this._spec):this._cell(e)}_peek(t){return this._fetch!==void 0&&this._refresh(),this._cell(t)}_cell(t){let e=this._spec,i=this._cells;if(e.storage==="expression")return i[t];let n=this.engine;if(e.color)return j0r(n,i,4*t);if(e.tuple){let r=i,o=4*t,s=[n.number(r[o]),n.number(r[o+1]),n.number(r[o+2]),n.number(r[o+3])];return e.tag==="Tuple"&&e.absentTupleType===void 0?n._fn("Tuple",s):new dHi(n,e.tag,s,e.cellType)}return n.number(i[t])}_store(t,e){if(Ule(e,this.engine))throw new Error("object-foreign-engine: cannot store a value that belongs to a different engine into an array");let i=m7t(t,this._count);if(i<0)return E0r(this.engine,t,this._count);if(!e.isValid)return e;this._fetch!==void 0&&this._refresh();let n=this._spec;if(n.storage==="expression"){if(!e.type.matches(n.cellType))return this.engine.typeError(n.cellType.type,e.type,e);let r=this._cells;if(uHi(r[i],e))return;this._beforeChange(),r[i]=e}else if(n.tuple||n.color){let r=n.color?pHi(e):mHi(n,e);if(r===void 0)return this.engine.typeError(n.cellType.type,e.type,e);let o=this._cells,s=4*i;if(o[s]===r[0]&&o[s+1]===r[1]&&o[s+2]===r[2]&&o[s+3]===r[3])return;this._beforeChange(),o.set(r,s)}else{let r=IHi(n,e);if(r===void 0)return this.engine.typeError(n.cellType.type,e.type,e);let o=this._cells;if(Object.is(o[i],r))return;this._beforeChange(),o[i]=r}this._afterChange()}_swapWith(t){if(t===this)return!0;if(Ule(t,this.engine))throw new Error("object-foreign-engine: cannot exchange the cells of arrays of two engines");let e=this._spec,i=t._spec;if(e.storage!==i.storage||e.tuple!==i.tuple||e.color!==i.color||e.layout!==i.layout||!ie(e.cellType.type,i.cellType.type)||!ie(i.cellType.type,e.cellType.type))return!1;this._fetch!==void 0&&this._refresh(),t._fetch!==void 0&&t._refresh(),this._beforeChange(),t._beforeChange();let n=this._cells,r=this._clamped,o=this._count;return this._cells=t._cells,this._clamped=t._clamped,this._count=t._count,t._cells=n,t._clamped=r,t._count=o,t._version+=1,this._afterChange(),!0}noteStore(){hte!==this&&(this._beforeChange(),this._afterChange())}markStale(t){if(typeof t!="function")throw new TypeError(`markStale(): the fetch must be a function, not ${Pce(t)}`);if(this._spec.storage==="expression")throw new TypeError(`markStale(): the cells of an array of ${this.cellType.toString()} are expressions, not machine cells that a fetch can write`);this._beforeChange(),this._fetch=t,this._markListed(!0),this._afterChange()}_refresh(){let t=this._fetch;this._fetch=void 0,this._markListed(!1);let e=hte,i=this._cells;hte=this;try{t(this)}catch(n){throw this._fetch===void 0&&this._cells===i&&(this._fetch=t,this._markListed(!0)),n}finally{hte=e}}swapCells(t){let e=this._spec;if(e.storage==="expression")throw new TypeError(`swapCells(): an array<${e.cellType.toString()}> has expression cells, which a typed array cannot hold`);if(!fHi(t,e.storage))throw new TypeError(`swapCells(): the storage of an array<${e.cellType.toString()}> must be ${vHi(e.storage)}, not ${Pce(t)}`);if(bHi(t))throw new TypeError("swapCells(): the storage is a view of a SharedArrayBuffer, which an array cannot take as its cells");if(yHi(t))throw new TypeError("swapCells(): the storage is a view of a resizable ArrayBuffer, whose length can change, which an array cannot take as its cells");if(t.length!==this._cells.length)throw new TypeError(`swapCells(): the storage must have the length of the cells, ${this._cells.length}, not ${t.length}`);if(this._fetch!==void 0&&(this._fetch=void 0,this._markListed(!1)),hte===this){let n=this._cells;return this._cells=t,e.color&&(this._clamped=F_e(t)),n}this._beforeChange();let i=this._cells;return this._cells=t,e.color&&(this._clamped=F_e(t)),this._afterChange(),i}_markListed(t){let e=this._staleRef??=new WeakRef(this),i=Jyt(this.engine);if(t){if(i.has(e))return;i.add(e),h7t.register(this,{set:i,ref:e},e)}else i.delete(e)&&h7t.unregister(e)}_beforeChange(){if(this._version>=Eyt)throw new Error("Array version counter exhausted: too many stores to this array")}_afterChange(){this._version+=1,this.engine._objectStoreEpoch+=1,this.engine._noteStateEvent({kind:"object-store"})}},hte,I7t=new WeakMap;
var h7t=new FinalizationRegistry(H0r);











var _0r=new Set(["Rgb","Hsl","Hsv","Oklab","Oklch"]);





var O0r=new Map([["[object Uint8Array]","uint8"],["[object Int8Array]","int8"],["[object Uint16Array]","uint16"],["[object Int16Array]","int16"],["[object Uint32Array]","uint32"],["[object Int32Array]","int32"],["[object Float64Array]","float64"]]);

var P0r={uint8:"integer<0..255>",int8:"integer<-128..127>",uint16:"integer<0..65535>",int16:"integer<-32768..32767>",uint32:"integer<0..4294967295>",int32:"integer<-2147483648..2147483647>",float64:"real"};




var jyt=/^[A-Za-z_$][\w$]*$/,h5e=(t,e,i=32)=>`if (!(${t} < ${2**i})) throw new RangeError('${e} of more than 2^${i} iterations');`,Q0r=t=>/^\d+n?$/.test(t)&&Number(t.replace("n",""))<2**32,mte={zero:"0",c:String,toNumber:t=>t,min:(t,e)=>`Math.min(${t}, ${e})`,floor:t=>`Math.floor(${t})`},f7t={zero:"0n",c:t=>`${t}n`,toNumber:t=>`Number(${t})`,min:(t,e)=>`(${t} < ${e} ? ${t} : ${e})`,floor:t=>t},BU=(t,e,i,n,r)=>n===void 0?`for (let ${e}_b = ${r??t.zero}, ${e}_e = ${t.min(r===void 0?t.c(1024):`${r} + ${t.c(1024)}`,i)}; ${e}_b < ${i}; _SYS.tick(${t.toNumber(`${e}_e - ${e}_b`)}), ${e}_b = ${e}_e, ${e}_e = ${t.min(`${e}_b + ${t.c(1024)}`,i)}) for (let ${e} = ${e}_b; ${e} < ${e}_e; ${e}++) {`:`for (let ${e}_b = ${t.zero}, ${e}_e = ${t.min(t.c(1024),i)}, ${e} = ${t.zero}; ${e}_b < ${i} && !${n}; _SYS.tick(${t.toNumber(`${e} - ${e}_b`)}), ${e}_b = ${e}_e, ${e}_e = ${t.min(`${e}_b + ${t.c(1024)}`,i)}) for (${e} = ${e}_b; ${e} < ${e}_e && !${n}; ${e}++) {`,ZHi=t=>(e,i,n,r,o,s,a)=>s===void 0?[`const ${e}_lo = ${i}, ${e}_n = ${t.floor(`${n} - ${e}_lo`)} + ${t.c(1)};`,a?`if (${e}_n !== ${e}_n) throw new RangeError('a loop of a count that is not a number');`:h5e(`${e}_n - ${t.c(1)}`,"a loop",o===void 0?32:53),BU(t,`${e}_i`,`${e}_n`,o),`  const ${e} = ${e}_lo + ${e}_i;`]:[`const ${e}_lo = ${i};`,BU(t,`${e}_i`,s[1],void 0,s[0]),`  const ${e} = ${e}_lo + ${e}_i;`],X_e=t=>Object.is(t,-0)?"(-0)":t<0?`(${t})`:String(t),wHi=(t,e)=>{let i=t.toNumber,n=(o,s,a,l)=>[`const ${o}_n = ${s};`,...Q0r(s)?[]:[h5e(`${o}_n`,"a list")],`const ${o} = ${l?"[]":`new Array(${i(`${o}_n`)})`};`,BU(t,a,`${o}_n`)],r=({outs:[o],args:[s],params:[a]})=>({open:n(o,s,a,!1),close:([l])=>[`  ${o}[${i(a)}] = ${l};`,"}"]});return{build:r,"parallel.build":r,filter:({outs:[o,s],args:[a],params:[l]})=>({open:n(s,a,l,!0),close:([g,u])=>[`  if (${g}) ${s}.push(${u});`,"}",`const ${o} = ${e(s)};`]}),"rows.build":({outs:[o],args:[s],params:[a]})=>({open:n(o,s,a,!1),close:([l])=>[`  ${o}[${i(a)}] = ${l};`,"}"]}),"rows.filter":({outs:[o],args:[s],params:[a]})=>({open:n(o,s,a,!0),close:([l,g])=>[`  if (${l}) ${o}.push(${g});`,"}"]})}},$0r={"remainder.int":"_SYS.ir.remainder($0, $1)","fibonacci.int":"_SYS.ir.fibonacci($0)",rbinomial:"_SYS.binomial($0, $1)",rgcd:"_SYS.ir.gcd($0, $1)",rlcm:"_SYS.ir.lcm($0, $1)"},C7t=({outs:[t,e],args:[i]})=>({open:[`const ${e} = [];`,`for (const _row of ${i}) for (const _x of _row) ${e}.push(_x);`,`const ${t} = ${e}.length;`],close:()=>[]}),A7t=({outs:[t],args:[e]})=>({open:[`const ${t} = ${e};`],close:()=>[]}),GHi=t=>jyt.test(t)?t:JSON.stringify(t);


var X1=CN({returnEntryCall:!0,ops:{...$se,pow:"_SYS.ir.pow($0, $1)",...G1("Math.",["sqrt","abs","exp"]),ln:"Math.log($0)",...G1("Math.",["sin","cos","tan"]),cot:"(1 / Math.tan($0))",sec:"(1 / Math.cos($0))",csc:"(1 / Math.sin($0))",...G1("Math.",["sinh","cosh","tanh"]),sech:"(1 / Math.cosh($0))",csch:"(1 / Math.sinh($0))",deg:"(($0 * Math.PI) / 180)",...G1("Math.",["floor","ceil"]),round:{text:"_round($0)",helpers:["_round"]},mod:"_SYS.ir.mod($0, $1)",max:"Math.max($0, $1)",min:"Math.min($0, $1)",emax:"Math.max($0, $1)",emin:"Math.min($0, $1)",...Tyt,eq:"($0 === $1)",ne:"($0 !== $1)",...zyt,boole:"($0 ? 1 : 0)",elem:"$0[$1]",field:"$0[$1]","field.len":"$0[$1].length",nothing:"null",at:{text:"_at($0, $1)",helpers:["_at"]},atu:{text:"_atu($0, $1)",helpers:["_atu"]},atp:{text:"_atp($0, $1, $2)",helpers:["_atp"]},atrow:{text:"_atu($0, $1)",helpers:["_atu"]},copy:"$0.slice()",wix:{text:"_wix($0, $1)",helpers:["_wix"]},get:"$0[$1]",set:"($0[$1] = $2)",getat:{text:"_at($0, $1)",helpers:["_at"]},getatu:{text:"_atu($0, $1)",helpers:["_atu"]},"arr.get":"(+$0._cells[$1 > 0 ? $1 - 1 : $0._cells.length + $1])","arr.set":"($0._version++, $0._cells[$1 > 0 ? $1 - 1 : $0._cells.length + $1] = $2)","arr.get.int":"(+$0._cells[$1 > 0 ? $1 - 1 : $0._cells.length + $1])","arr.set.int":"($0._version++, $0._cells[$1 > 0 ? $1 - 1 : $0._cells.length + $1] = $2)","arr.get.r":"(+$0._cells[Number.isInteger($1) ? ($1 > 0 ? $1 - 1 : $0._cells.length + $1) : -1])","arr.set.r":"($0._version++, $0._cells[Number.isInteger($1) ? ($1 > 0 ? $1 - 1 : $0._cells.length + $1) : -1] = $2)","arr.get.int.r":"(+$0._cells[Number.isInteger($1) ? ($1 > 0 ? $1 - 1 : $0._cells.length + $1) : -1])","arr.set.int.r":"($0._version++, $0._cells[Number.isInteger($1) ? ($1 > 0 ? $1 - 1 : $0._cells.length + $1) : -1] = $2)","arr.byte":"(+$0._cells[4 * ($1 > 0 ? $1 - 1 : $0._count + $1) + $2])","arr.byte.r":"(+$0._cells[Number.isInteger($1) ? 4 * ($1 > 0 ? $1 - 1 : $0._count + $1) + $2 : -1])","arr.setbyte":"($0._cells[4 * ($1 > 0 ? $1 - 1 : $0._count + $1) + $2] = $3)","arr.setbyte.r":"($0._cells[Number.isInteger($1) ? 4 * ($1 > 0 ? $1 - 1 : $0._count + $1) + $2 : -1] = $3)","arr.alpha":"($0._cells[4 * ($1 > 0 ? $1 - 1 : $0._count + $1) + 3] ?? 255)","arr.alpha.r":"($0._cells[Number.isInteger($1) ? 4 * ($1 > 0 ? $1 - 1 : $0._count + $1) + 3 : -1] ?? 255)","arr.setcb":"($0._clamped[4 * ($1 > 0 ? $1 - 1 : $0._count + $1) + $2] = $3)","arr.setcb.r":"($0._clamped[Number.isInteger($1) ? 4 * ($1 > 0 ? $1 - 1 : $0._count + $1) + $2 : -1] = $3)",cbyte:"Math.floor(255 * $0 + 0.5)","arr.touch":"($0._version++)","arr.len":"$0._count","arr.swap":{text:"_aswap($0, $1)",helpers:["_aswap"]},"arr.ref":"_SYS.arrays.refs[$0]","arr.from.list":"_SYS.arrays.make[$1]($0)","arr.from.copy":"_SYS.arrays.make[$1]($0)","arr.from.fill":"_SYS.arrays.make[$2]($0, $1)","arr.from.fillrec":"_SYS.arrays.make[$2]($0, $1)","state.stage":"_SYS.state.stage($0, $1)","state.stage.bool":"_SYS.state.stage($0, $1)","state.stage.arr":"_SYS.state.stage($0, $1)","state.stage.color":"_SYS.state.stage($0, $1)","slots.store":"_SYS.slots.store($0, $1)","slots.read":"_SYS.slots.read($0)","slots.read.int":"_SYS.slots.read($0)","slots.read.bool":"_SYS.slots.read($0)","state.get":"_SYS.state.get($0)","state.get.int":"_SYS.state.get($0)","state.get.bool":"_SYS.state.get($0)","state.get.arr":"_SYS.state.get($0)","state.get.color":"_SYS.state.get($0)",isnan:"Number.isNaN($0)",isundef:"($0 === undefined)",...Object.fromEntries(["present.int","present","cpresent","present.bool","text.present"].map(t=>[t,{text:"_present($0, $1)",helpers:["_present"]}])),"count.int":{text:"_count($0)",helpers:["_count"]},listlen:{text:"_listlen($0)",helpers:["_listlen"]},"count.round":"Math.round($0)","linspace.count":{text:"_lincount($0)",helpers:["_lincount"]},linspace:{text:"_linspace($0, $1, $2, $3)",helpers:["_linspace"]},draw:"_SYS.drawNextRandomNumber()",shuffle:"_SYS.shuffle($0)",sort:{text:"_sort($0)",helpers:["_sort"]},ordering:{text:"_ordering($0)",helpers:["_ordering"]},median:{text:"_median($0)",helpers:["_median"]},mode:"_SYS.mode($0)",quartile1:"_SYS.quartile($0, 0)",quartile3:"_SYS.quartile($0, 2)",skewness:"_SYS.skewness($0)",kurtosis:"_SYS.kurtosis($0)",covariance:"_SYS.covariance($0, $1)",pcovariance:"_SYS.populationCovariance($0, $1)",correlation:"_SYS.correlation($0, $1)","rows.chunk":"_SYS.chunk($0, $1)","rows.partition":"_SYS.partition($0, $1)","rows.pair":"[$0, $1]","rows.chunks":"_SYS.chunkCount($0)","rows.size":"_SYS.partitionSize($0)","rows.at":{text:"_atr($0, $1, $2)",helpers:["_atr"]},"rows.at.int":{text:"_atr($0, $1, $2)",helpers:["_atr"]},"rows.count":"$0.length","rows.len":"$0[$1].length","rows.width":"($0.length === 0 ? 0 : $0[0].length)","rows.of":"$0","rows.agree":{text:"_agree($0, $1)",helpers:["_agree"]},"rows.square":{text:"_square($0, $1)",helpers:["_square"]},"rows.order":{text:"_order($0, $1)",helpers:["_order"]},"rows.get":"$0[$1][$2]","rows.get.int":"$0[$1][$2]","rows.row":{text:"_rowr($0, $1)",helpers:["_rowr"]},"rows.rowlen":{text:"_lenr($0, $1, 0)",helpers:["_lenr"]},"rows.rowlen.nan":{text:"_lenr($0, $1, NaN)",helpers:["_lenr"]},"rows.join":"[...$0, ...$1]",mdet:"_SYS.matrixDeterminant($0, $1)",minverse:"_SYS.matrixInverse($0)","transform.nonempty":{text:"_nonempty($0)",helpers:["_nonempty"]},"transform.order":{text:"_order($0, $1)",helpers:["_order"]},mexp:"_SYS.matrixExp($0)","mexp.complex":"_SYS.complexMatrixExp($0)",fft:"_SYS.fourier($0, $1, $2)","fft.complex":"_SYS.complexFourier($0, $1, $2)",fft2:"_SYS.fourier2($0, $1, $2)","fft2.complex":"_SYS.complexFourier2($0, $1, $2)",mpower:"_SYS.matrixPower($0, $1)","rows.inverse":"_SYS.matrixInverse($0, $1)","rows.power":"_SYS.matrixPower($0, $1, $2)",mrowreduce:"_SYS.matrixRowReduce($0, $1)",binomial:"_SYS.binomial($0, $1)",rangecount:"(_SYS.rangeCount($0, $1, $2) || 0)",rangestep:"($1 >= $0 ? 1 : -1)",...G1("Math.",["trunc","sign","log10","log2"]),hypot:"Math.hypot($0, $1)",...G1("Math.",["atan","asin","acos","asinh","acosh","atanh"]),...Object.fromEntries(Sv.map(t=>[`color.${t}`,`_SYS.color('${t}', $0, $1, $2, $3)`])),"color.c0":"$0.c0","color.c1":"$0.c1","color.c2":"$0.c2","color.alpha":"($0.alpha ?? 1)","color.in":"_SYS.colorIn($0)",select:"($0 ? $1 : $2)",cbrt:"Math.cbrt($0)",rem:"($0 % $1)",...Object.fromEntries(Sv.flatMap(t=>[[`color.to.hsv.${t}`,`_SYS.colorTo('hsv', '${t}', $0, $1, $2)`],[`color.oklch.${t}`,`_SYS.colorTo('oklch', '${t}', $0, $1, $2)`],[`color.to.hsl.${t}`,`_SYS.colorTo('hsl', '${t}', $0, $1, $2)`],[`color.gamut.srgb.${t}`,`_SYS.colorGamutMap('srgb', '${t}', $0, $1, $2)`],[`color.gamut.p3.${t}`,`_SYS.colorGamutMap('display-p3', '${t}', $0, $1, $2)`],...Sv.map(e=>[`color.contrast.${t}.${e}`,`_SYS.colorContrast('${t}', '${e}', $0, $1, $2, $3, $4, $5)`])])),"color.gamut.srgb.tuple":"_SYS.colorGamutMap('srgb', 'tuple', $0, $1, $2)","color.gamut.p3.tuple":"_SYS.colorGamutMap('display-p3', 'tuple', $0, $1, $2)","color.to.rgb.hsv":"_SYS.colorTo('rgb', 'hsv', $0, $1, $2)","color.to.rgb.hsl":"_SYS.colorTo('rgb', 'hsl', $0, $1, $2)","color.via.hsv":"_SYS.colorTo('hsv', 'hsv', $0, $1, $2, true)","color.via.hsl":"_SYS.colorTo('hsl', 'hsl', $0, $1, $2, true)",colormap:"_SYS.colormap($0, $1)",...Object.fromEntries(Object.entries({...J9e,...W0t}).map(([t,e])=>[t,`_SYS.ir.${t}(${Array.from({length:e.length},(i,n)=>`$${n}`).join(", ")})`])),...$0r,...k0r},regions:{...wHi(mte,t=>`${t}.length`),...Y0r,integrate:({outs:[t],args:[e,i],params:[n]})=>({open:[`const ${t} = _SYS.irIntegrate((${n}) => {`],close:([r])=>[`  return ${r};`,`}, ${e}, ${i});`]}),sortby:({outs:[t],args:[e],params:[i,n]})=>({open:[`const ${t} = Array.from({ length: ${e} }, (_, k) => k).sort((${i}, ${n}) => {`],close:([r])=>[`  return ${r};`,"});"]}),iterate:({outs:[t],args:[e,i],params:[n,r]})=>({open:[`const ${t}_n = ${e};`,h5e(`${t}_n`,"a list"),`const ${t} = new Array(${t}_n);`,`let ${r} = ${i};`,BU(mte,n,`${t}_n`)],close:([o])=>[`  ${r} = ${t}[${n}] = ${o};`,"}"]}),derivative:({outs:[t],args:[e],params:[i]})=>({open:[`const ${t} = _SYS.nd((${i}) => {`],close:([n])=>[`  return ${n};`,`}, 1, 'scalar')(${e});`]}),choice:({outs:[t,e],args:[i]})=>({open:[`const ${e} = _SYS.randomChoice(_SYS.domainInterval('RandomChoice', 0, 1), ${i});`,`const ${t} = ${e}.length;`],close:()=>[]}),"rows.flat":C7t,"rows.flat.int":C7t,"rows.matrix":A7t,"rows.matrix.int":A7t,sample:({outs:[t,e],args:[i,n]})=>({open:[`const ${e} = _SYS.randomSample(${i}, ${n});`,`const ${t} = ${e}.length;`],close:()=>[]}),seeded:({outs:t,args:[e]})=>({open:[...t.map(i=>`let ${i};`),`_SYS.withRandomSeed(${e}, () => {`],close:i=>[...i.map((n,r)=>`  ${t[r]} = ${n};`),"});"]}),zeros:({outs:[t],args:[e]})=>({open:[],close:([i])=>[`const ${t} = new Float64Array(${e}).fill(${i});`]})},helpers:{_round:"const _round = (x) => (x < 0 ? -Math.round(-x) : Math.round(x));",_aswap:"const _aswap = (a, b) => { if (a !== b) { const c = a._cells, k = a._clamped, n = a._count; a._cells = b._cells; a._clamped = b._clamped; a._count = b._count; b._cells = c; b._clamped = k; b._count = n; a._version++; b._version++; } return NaN; };",_at:"const _at = (l, i) => { const k = i > 0 ? i - 1 : l.length + i; return Number.isInteger(i) && i !== 0 && k >= 0 && k < l.length ? l[k] : NaN; };",_atu:"const _atu = (l, i) => { const k = i > 0 ? i - 1 : l.length + i; return Number.isInteger(i) && i !== 0 && k >= 0 && k < l.length ? l[k] : undefined; };",_listlen:`const _listlen = (n) => { ${h5e("n","a list")} return n; };`,_wix:"const _wix = (n, i) => { const k = i > 0 ? i - 1 : n + i; if (Number.isInteger(i) && i !== 0 && k >= 0 && k < n) return k; throw new Error(`out-of-range: the index ${i} of a list of ${n} elements`); };",_rowr:"const _rowr = (g, i) => { const k = i > 0 ? i - 1 : g.length + i; return Number.isInteger(i) && i !== 0 && k >= 0 && k < g.length ? k : -1; };",_lenr:"const _lenr = (g, k, absent) => (k < 0 ? absent : g[k].length);",_agree:"const _agree = (a, b) => { if (a !== b) throw new RangeError(`incompatible-dimensions: lists of lengths ${a} and ${b}`); return 0; };",_square:"const _square = (a, b) => { if (a !== b) throw new RangeError(`expected-square-matrix: Trace of a matrix of ${a} rows and ${b} columns`); return 0; };",_nonempty:'const _nonempty = (n) => { if (n === 0) throw new RangeError("Transform requires nonempty input"); return n; };',_order:"const _order = (a, b) => { if (a !== b) throw new RangeError(`expected-square-matrix: a matrix of ${a} rows and ${b} columns`); return a; };",_atr:"const _atr = (g, i, j) => { const k = i > 0 ? i - 1 : g.length + i; if (!(Number.isInteger(i) && i !== 0 && k >= 0 && k < g.length)) return NaN; const r = g[k]; const m = j > 0 ? j - 1 : r.length + j; return Number.isInteger(j) && j !== 0 && m >= 0 && m < r.length ? r[m] : NaN; };",_atp:"const _atp = (l, i, n) => { const k = i > 0 ? i - 1 : l.length + i; return Number.isInteger(i) && i !== 0 && k >= 0 && k < l.length ? l[k] : new Array(n).fill(NaN); };",_sort:"const _sort = (l) => [...l].sort((a, b) => (a < b ? -1 : a > b ? 1 : Number.isNaN(a) - Number.isNaN(b)));",_ordering:"const _ordering = (l) => Array.from(l, (_, i) => i).sort((i, j) => (l[i] < l[j] ? -1 : l[i] > l[j] ? 1 : Number.isNaN(l[i]) - Number.isNaN(l[j]))).map((i) => i + 1);",_median:"const _median = (l) => { if (l.some(Number.isNaN)) return NaN; const s = [...l].sort((a, b) => a - b); const m = Math.floor(s.length / 2); return s.length % 2 === 0 ? (s[m - 1] + s[m]) / 2 : s[m]; };",_present:"const _present = (m, x) => { if (m) throw new Error('expected-present: AssertPresent of an absent value'); return x; };",_count:"const _count = (x) => { if (!Number.isSafeInteger(x)) throw new Error('incompatible-type: a count that is not an integer'); return x; };",_lincount:"const _lincount = (c) => (Number.isFinite(c) ? Math.max(0, Math.floor(c)) : 50);",_linspace:"const _linspace = (a, b, k, d) => { const s = b - a; if (Number.isFinite(s)) { const t = s / d; return Number.isInteger(t) && Number.isInteger(a) && Math.abs(s) <= Number.MAX_SAFE_INTEGER ? a + k * t : a + (s * k) / d; } const u = k / d; return a * (1 - u) + b * u; };"},constant:({value:t})=>typeof t=="string"?JSON.stringify(t):typeof t=="object"?`({ re: ${X_e(t.re)}, im: ${X_e(t.im)} })`:typeof t=="boolean"?String(t):X_e(t),input:t=>jyt.test(t)?`_.${t}`:`_[${JSON.stringify(t)}]`,positional:(t,e)=>`a${e}`,length:t=>`${t}.length`,width:t=>`(${t}.length === 0 ? 0 : ${t}[0].length)`,part:(t,e)=>`${t}[${e}]`,list:(t,e)=>Jg(e)&&e.names!==void 0?`{ ${e.names.map((i,n)=>`${GHi(i)}: ${t[n]}`).join(", ")} }`:`[${t.join(", ")}]`,field:xHi,map:(t,e)=>{let i=t.map((n,r)=>`i${r}`);return t.reduceRight((n,r,o)=>`((_n) => { const _r = new Array(_n); ${BU(mte,i[o],"_n")} _r[${i[o]}] = ${n}; } return _r; })(${r})`,e(i))},updateList:(t,e,i)=>{let n=`${t}_j`;return[BU(mte,n,String(e)),`  ${t}[${n}] = ${i(n)};`,"}"]},declare:(t,e,i,n)=>`${n?"let":"const"} ${e}${i===void 0?"":` = ${i}`};`,shortLoop:(t,e,i)=>({open:`for (let ${t} = ${e}; ${t} < ${e+i}; ${t}++) {`,...i>0?{close:`_SYS.tick(${i});`}:{}}),loopOpen:ZHi(mte),retTuple:t=>`return [${t.join(", ")}];`,record:Kst,call:(t,e)=>`${t}(${e.join(", ")})`,fn:(t,e,i,n)=>[`const ${t} = (${e.map(r=>r.name).join(", ")}) => {`,...n,"};"].join(`
`)}),q0r=CN({...X1,updateList:void 0,shortLoop:void 0,ops:{"add.int":"($0 + $1)","sub.int":"($0 - $1)","neg.int":"(-$0)","mul.int":"($0 * $1)","abs.int":"_SYS.babs($0)","mod.int":"_SYS.bfloorMod($0, $1)","floordiv.int":"_SYS.bfloorDiv($0, $1)","max.int":"_SYS.bmax($0, $1)","min.int":"_SYS.bmin($0, $1)","emax.int":"_SYS.bmax($0, $1)","emin.int":"_SYS.bmin($0, $1)","pow.int":"_SYS.bpow($0, $1)","factorial.int":"_SYS.bfactorial($0)",sign:"_SYS.bsign($0)",binomial:"_SYS.bbinomial($0, $1)",gcd:"_SYS.bgcd($0, $1)",lcm:"_SYS.blcm($0, $1)","remainder.int":"_SYS.bremainder($0, $1)","fibonacci.int":"_SYS.bfibonacci($0)",...Tyt,eq:X1.ops.eq,ne:X1.ops.ne,...zyt,boole:"($0 ? 1n : 0n)",elem:"$0[Number($1)]",at:"_SYS.bat($0, $1)","sort.int":"_SYS.bsort($0)",wix:"_SYS.bwix($0, $1)",rangecount:"_SYS.brangeCount($0, $1, $2)",rangestep:"($1 >= $0 ? 1n : -1n)"},regions:wHi(f7t,t=>`BigInt(${t}.length)`),loopOpen:ZHi(f7t),constant:t=>t.lane!=="integer"?X1.constant(t):t.value<0?`(${BigInt(t.value)}n)`:`${BigInt(t.value)}n`,length:t=>`BigInt(${t}.length)`,read:(t,e)=>e.lane==="integer"&&e.shape.length===0?`BigInt(${t})`:t,map:(t,e)=>X1.map(t.map(i=>`Number(${i})`),e),entry:t=>["try {",...t,"} catch (_e) { if (_e instanceof _SYS.NonFiniteValue) return _e.value; throw _e; }"]});















var oAr=new Set(Sv.map(t=>`color.${t}`)),sAr=/^(color\.(to|via|oklch|gamut)\.|colormap$)/;

var VHi={_gpu_ir_polygamma:`float _gpu_ir_polygamma(float n, float x) {
  // The order -1 is ln Γ(x) for x > 0, +∞ at a pole, NaN elsewhere.
  if (n == -1.0)
    return x > 0.0 ? _gpu_ir_gammaln(x) : x == floor(x) && x >= -3.4028234663852886e38 ? uintBitsToFloat(0x7f800000u) : uintBitsToFloat(0x7fc00000u);
  if (n == 0.0) return _gpu_ir_digamma(x);
  if (n == 1.0) return _gpu_ir_trigamma(x);
  if (n != floor(n) || n < 0.0 || n > 24.0) return uintBitsToFloat(0x7fc00000u);
  if (x <= 0.0 && x == floor(x)) // a pole, and -inf: see _gpu_ir_digamma
    return x >= -3.4028234663852886e38 ? uintBitsToFloat(0x7f800000u) : uintBitsToFloat(0x7fc00000u);
  if (x < -4096.0) return uintBitsToFloat(0x7fc00000u); // one term per unit of |x|
  if (x > 3.4e38) return 0.0; // +inf
  float fact = 1.0;
  for (int j = 2; j <= 24; j++) {
    if (float(j) > n) break;
    fact *= float(j);
  }
  float lf = log(fact);
  float n1 = n + 1.0;
  // With an odd power n + 1, a term at a negative z is negative.
  bool oddPower = mod(n1, 2.0) == 1.0;
  float sum = 0.0;
  float mag = 0.0;
  float xmax = 0.0;
  float z = x;
  for (int k = 0; k < 4132; k++) {
    if (z >= n + 10.0) break;
    float e = lf - n1 * log(abs(z));
    float t = exp(e);
    sum += (z < 0.0 && oddPower) ? -t : t;
    mag += t;
    xmax = max(xmax, abs(e));
    z += 1.0;
  }
  // The asymptotic series of the double kernel:
  // (n-1)!/z^n + n!/(2 z^(n+1)) + sum B_2k (2k+n-1)!/((2k)! z^(2k+n)),
  // summed in units of its leading term A = (n-1)!/z^n, so that no term
  // underflows to a subnormal (which a GPU flushes to 0) before the last
  // product: n!/z^(n+1) is 5e-39 at n = 20, z = 500, where the value is
  // -1.3e-37.
  float A = exp(lf - log(n) - n * log(z));
  float tail = 1.0 + 0.5 * n / z;
  float f = n * n1 / (2.0 * z * z);
  float b[10] = float[10](
    1.0 / 6.0, -1.0 / 30.0, 1.0 / 42.0, -1.0 / 30.0, 5.0 / 66.0,
    -691.0 / 2730.0, 7.0 / 6.0, -3617.0 / 510.0, 43867.0 / 798.0,
    -174611.0 / 330.0
  );
  float prev = 3.0e38;
  for (int k = 1; k <= 10; k++) {
    float term = b[k - 1] * f;
    if (abs(term) >= prev) break;
    tail += term;
    prev = abs(term);
    float m = float(2 * k);
    f = f * (m + n) * (m + n + 1.0) / ((m + 1.0) * (m + 2.0) * z * z);
  }
  tail *= A;
  float res = sum + tail;
  // 500 = 3e-5 / 6e-8: the terms of both signs cancel where res is small
  // against their sizes. The ratio, not a product, so that nothing
  // overflows next to f32's largest value.
  if (x < 0.0 && oddPower && !((mag + abs(tail)) / abs(res) <= 500.0 / (6.0 + xmax)))
    return uintBitsToFloat(0x7fc00000u);
  return mod(n, 2.0) == 0.0 ? -res : res;
}`,_gpu_ir_zeta_pow:`float _gpu_ir_zeta_pow(float x, float e) {
  if (x >= 0.0) return pow(x, e);
  if (e != floor(e)) return uintBitsToFloat(0x7fc00000u);
  float r = pow(-x, e);
  if (mod(abs(e), 2.0) == 1.0) return -r;
  return r;
}`,_gpu_ir_hurwitz_zeta_em:`float _gpu_ir_hurwitz_zeta_em(float s, float a, float sm1) {
  int n = int(ceil(15.0 - a));
  if (n < 0) n = 0;
  float sum = 0.0;
  float z = a;
  for (int k = 0; k < n; k++) {
    sum += _gpu_ir_zeta_pow(z, -s);
    z += 1.0;
  }
  // Tail: closed-form integral + half-term (DLMF 25.11.9). The integral
  // term is the pole at s = 1: it uses sm1 = s - 1 as the caller knows it.
  sum += pow(z, -sm1) / sm1 + 0.5 * pow(z, -s);
  // Bernoulli correction series, same ten B_2j as BERNOULLI_2K
  // (special-functions.ts); u carries the term divided by B_2j.
  float b[10] = float[10](
    1.0 / 6.0, -1.0 / 30.0, 1.0 / 42.0, -1.0 / 30.0, 5.0 / 66.0,
    -691.0 / 2730.0, 7.0 / 6.0, -3617.0 / 510.0, 43867.0 / 798.0,
    -174611.0 / 330.0
  );
  float u = (s / 2.0) * pow(z, -(s + 1.0));
  float prevAbs = 3.0e38;
  for (int j = 1; j <= 10; j++) {
    float term = u * b[j - 1];
    if (abs(term) >= prevAbs) break;
    sum += term;
    prevAbs = abs(term);
    float m = float(2 * j);
    u = u * (s + m - 1.0) * (s + m) / ((m + 1.0) * (m + 2.0) * z * z);
  }
  return sum;
}`,_gpu_ir_zeta_gamma_2pi:`// Gamma(x) / (2 pi)^x for x >= 1, as vec2(value, error estimate in units of
// the f32 rounding error 6e-8). Stirling's series after a shift to y >= 8:
// (y/(2 pi e))^y sqrt(2 pi/y) e^corr, divided by x (x+1) ... (y-1) and
// multiplied by (2 pi)^(y-x). Neither Gamma(x) nor (2 pi)^x is formed (they
// overflow f32 near x = 35 and x = 48), and the largest pow argument is
// about y log2(y/(2 pi e)), 15 at x = 25.5, where the Lanczos _gpu_ir_gamma
// calls pow with an argument of about 126, and 122 at x = 64, the end of
// the range _gpu_ir_riemann_zeta uses.
vec2 _gpu_ir_zeta_gamma_2pi(float x) {
  const float PI = 3.14159265358979;
  float p = 1.0;
  float y = x;
  for (int k = 0; k < 8; k++) {
    if (y >= 8.0) break;
    p *= y;
    y += 1.0;
  }
  float y2 = y * y;
  float corr = (1.0 / 12.0 - (1.0 / 360.0 - 1.0 / (1260.0 * y2)) / y2) / y;
  float base = y / 17.079468445347132; // y / (2 pi e)
  float v = pow(base, y) * sqrt(2.0 * PI / y) * (exp(corr) / p) *
    pow(2.0 * PI, y - x);
  return vec2(v, abs(v) * (12.0 + abs(y * log2(base)) + y));
}`,_gpu_ir_riemann_zeta:`// zeta(s), with sm1 = s - 1 passed by a caller that knows it more exactly
// than s - 1.0 can recover it from a rounded s.
float _gpu_ir_riemann_zeta(float s, float sm1) {
  const float PI = 3.14159265358979;
  if (sm1 == 0.0) return uintBitsToFloat(0x7f800000u); // pole
  if (s == 0.0) return -0.5;
  if (s < 0.0) {
    if (s == floor(s) && mod(s, 2.0) == 0.0) return 0.0; // trivial zero
    // Below s = -63 the f32 error passes 3e-5 in an f32 model whose log2 is
    // 2.5 ulp off, and near s = -64.8 pow(y / (2 pi e), y) overflows.
    if (s < -63.0) return uintBitsToFloat(0x7fc00000u);
    // sin(PI s/2) = (-1)^n sin(PI (s/2 - n)): s/2 - n is exact, so the
    // sine keeps its relative accuracy next to an even s.
    float hs = s / 2.0;
    float n = floor(hs + 0.5);
    float sinHalfPiS = _gpu_ir_sincospi(hs - n).x;
    if (mod(n, 2.0) != 0.0) sinHalfPiS = -sinHalfPiS;
    // 1 - s is rounded, but its distance to the pole, -s, is exact.
    float oneMinusS = 1.0 - s;
    // 2^s pi^(s-1) Gamma(1-s) = 2 Gamma(1-s)/(2 pi)^(1-s). From 1 - s = 8
    // on, from Stirling's series: with the Lanczos Gamma, zeta(s) was up to
    // 3.3e-5 off near s = -22 in an f32 model whose log2 is 2.5 ulp off.
    if (oneMinusS >= 8.0)
      return 2.0 * _gpu_ir_zeta_gamma_2pi(oneMinusS).x * sinHalfPiS *
        _gpu_ir_hurwitz_zeta_em(oneMinusS, 1.0, -s);
    return pow(2.0, s) * pow(PI, s - 1.0) * sinHalfPiS *
      _gpu_ir_gamma(oneMinusS) * _gpu_ir_hurwitz_zeta_em(oneMinusS, 1.0, -s);
  }
  return _gpu_ir_hurwitz_zeta_em(s, 1.0, sm1);
}`,_gpu_ir_zeta_riemann:`float _gpu_ir_zeta_riemann(float s) {
  return _gpu_ir_riemann_zeta(s, s - 1.0);
}`,_gpu_ir_zeta_near_one_mag:`// zeta(s, 1+h) = sum C(-s,k) h^k zeta(s+k), |h| < 1 — no cancellation,
// since each zeta(s+k) reflects to Re >= 0. See zetaNearOneComplex. The
// stop tolerance is near the f32 epsilon (1.2e-7), and 100 terms reach it
// for every s >= -24.5. Below, the series answers NaN: with _gpu_ir_zeta_riemann
// defined down to s = -63, 46 of 1500 values of zeta(s, a) for s from -63.5
// to -24.5 were more than 3e-5 off.
// vec2(the value, the sum of the sizes of its terms).
vec2 _gpu_ir_zeta_near_one_mag(float s, float h) {
  if (s < -24.5) return vec2(uintBitsToFloat(0x7fc00000u));
  float sum = _gpu_ir_zeta_riemann(s);
  float mag = abs(sum);
  float c = 1.0;
  float hk = 1.0;
  float largest = abs(sum);
  int small = 0;
  for (int k = 1; k < 100; k++) {
    hk *= h;
    if (hk == 0.0) break;
    // f = 1 - k - s is exact when s is near 1 - k, and s + k - 1 = -f is
    // then the exact distance from s + k to the pole of zeta.
    float f = float(1 - k) - s;
    if (f == 0.0) {
      float last = c * hk * (-1.0 / float(k));
      return vec2(sum + last, mag + abs(last));
    }
    c = c * f / float(k);
    float term = c * hk * _gpu_ir_riemann_zeta(s + float(k), -f);
    sum += term;
    float size = abs(term);
    mag += size;
    largest = max(largest, size);
    if (size <= 1e-7 * largest) {
      if (++small == 2) break;
    } else small = 0;
  }
  return vec2(sum, mag);
}`,_gpu_ir_zeta_near_one:`float _gpu_ir_zeta_near_one(float s, float h) {
  return _gpu_ir_zeta_near_one_mag(s, h).x;
}`,_gpu_ir_zeta_em1:`// 1 - e^(-y) for y >= 0, without the cancellation of 1.0 - exp(-y) at a
// small y (a Taylor polynomial below y = 0.25).
float _gpu_ir_zeta_em1(float y) {
  if (y < 0.25) {
    float r = 1.0 - y / 7.0;
    r = 1.0 - y / 6.0 * r;
    r = 1.0 - y / 5.0 * r;
    r = 1.0 - y / 4.0 * r;
    r = 1.0 - y / 3.0 * r;
    r = 1.0 - y / 2.0 * r;
    return y * r;
  }
  return 1.0 - exp(-y);
}`,_gpu_ir_zeta_hermite:`// zeta(s, b) for 0 < b <= 1 and s < 1 by Hermite's integral (DLMF
// 25.11.29): b^(-s)/2 + b^(1-s)/(s-1) plus
// 2 int_0^inf sin(s atan(t/b)) (b^2 + t^2)^(-s/2) / (e^(2 pi t) - 1) dt.
// The two closed terms are one product, b^(-s) (s - 1 + 2b) / (2 (s - 1)):
// 2b - 1 is exact for b >= 1/4, so the factor s + (2b - 1) has a single
// rounding, relative to itself, where the two terms cancel (at s = 1/2,
// b = 0.3 they are 0.91 and -1.10 and the value is 0.011). The integrand is formed
// in one exp, so that a large -s does not overflow before e^(-2 pi t)
// applies. 8-point Gauss-Legendre panels, b/2 wide from t = 0 and doubling
// up to 1 wide (the integrand varies on the scale b next to t = 0, and has
// poles at t = +-i), until the panel mean is below 1e-9 of the largest one
// past the peak of the envelope at t = -s/(2 pi). Returns vec2(value, error
// estimate in units of the f32 rounding error 6e-8): the rounding of the
// closed product and, for each node, of its exp argument, of the log of
// b^2 + t^2 (times s/2), and of the sine argument s atan(t/b). vec2(0,
// 3e38) when 40 panels do not reach the stopping test (b >= 2^-10 takes
// at most 17 on s from -3 to 1).
vec2 _gpu_ir_zeta_hermite(float s, float b) {
  const float PI = 3.14159265358979;
  const float gx[4] = float[4](0.1834346424956498, 0.5255324099163290,
    0.7966664774136267, 0.9602898564975363);
  const float gw[4] = float[4](0.3626837833783620, 0.3137066458778873,
    0.2223810344533745, 0.1012285362903763);
  float k = pow(b, -s) / (2.0 * (s - 1.0));
  // max() keeps a fast-math compiler from reassociating the sum into
  // (s + 2b) - 1, which loses s next to s = 0 (6.7% off at s = -1e-6,
  // b = 1/2 on an Apple GPU, where 2b - 1 = 0).
  float c = s + max(2.0 * b - 1.0, -1.0);
  float closed = k * c;
  float err = abs(k) * (abs(c) + (b < 0.25 ? 1.0 : 0.0)) +
    abs(closed) * (4.0 + abs(s * log2(b)));
  float b2 = b * b;
  float tPeak = max(0.0, -s / (2.0 * PI));
  float sum = 0.0;
  float largest = 0.0;
  float x = 0.0;
  bool done = false;
  for (int p = 0; p < 40; p++) {
    float w = x == 0.0 ? 0.5 * b : min(x, 1.0);
    float cc = x + 0.5 * w;
    float r = 0.5 * w;
    float size = 0.0;
    for (int i = 0; i < 4; i++) {
      for (int j = 0; j < 2; j++) {
        float t = cc + (j == 0 ? -r : r) * gx[i];
        float y = 2.0 * PI * t;
        float lr = log(b2 + t * t);
        float ex = -0.5 * s * lr - y - log(_gpu_ir_zeta_em1(y));
        float th = s * atan(t / b);
        float q = r * gw[i] * exp(ex);
        float f = q * sin(th);
        sum += f;
        size += abs(f);
        err += 2.0 * (abs(f) * (6.0 + abs(ex) + 0.5 * abs(s) * (2.0 + abs(lr))) +
          q * abs(th));
      }
    }
    x += w;
    float mean = size / w;
    largest = max(largest, mean);
    if (x > tPeak && x >= 1.0 && mean <= 1e-9 * largest) {
      done = true;
      break;
    }
  }
  if (!done) return vec2(0.0, 3.0e38);
  float v = closed + 2.0 * sum;
  return vec2(v, err + 2.0 * abs(v));
}`,_gpu_ir_zeta_fourier:`// zeta(s, b) for s <= -3 and 0 < b <= 1 by Hurwitz's formula, the Fourier
// series in the base point:
// 2 Gamma(1-s)/(2 pi)^(1-s) sum_k sin(2 pi k b + pi s/2) / k^(1-s). Its
// terms fall like k^(s-1) and do not cancel; 64 of them leave a tail below
// 64^s/(-s) of the prefactor, 1.3e-6 at s = -3. The sine argument is
// reduced exactly: pi (2 frac(k b) + (s/2 mod 2)), minus its nearest
// integer n, with the sign (-1)^n. Returns vec2(value, error estimate in
// units of 6e-8): the pow roundings, the rounding of the argument (about
// 20 k units of each term's size), the tail and the prefactor.
vec2 _gpu_ir_zeta_fourier(float s, float b) {
  const float PI = 3.14159265358979;
  vec2 g = _gpu_ir_zeta_gamma_2pi(1.0 - s);
  float hs = s / 2.0;
  float ps = hs - 2.0 * floor(hs / 2.0);
  float sum = 0.0;
  float err = 0.0;
  for (int k = 1; k <= 64; k++) {
    float fk = float(k);
    float kb = fk * b;
    float ph = 2.0 * (kb - floor(kb)) + ps;
    float n = floor(ph + 0.5);
    float sn = _gpu_ir_sincospi(ph - n).x;
    if (mod(n, 2.0) != 0.0) sn = -sn;
    float pk = pow(fk, s - 1.0);
    float t = sn * pk;
    sum += t;
    err += abs(t) * (4.0 + abs((s - 1.0) * log2(fk))) + pk * (fk * 20.0);
  }
  float tail = pow(64.0, s) / (-s);
  return vec2(2.0 * g.x * sum,
    2.0 * g.x * (err + tail / 6.0e-8 + 2.0 * abs(sum)) + 2.0 * g.y * abs(sum));
}`,_gpu_ir_zeta_shifted:`// zeta(s, a) for a > 0 and -24.5 <= s < 1 from the base point b = a - m in
// (0, 1]: zeta(s, a) = zeta(s, b) - sum_{j<m} (b + j)^(-s). zeta(s, b) is
// the Fourier series for s <= -3, the Taylor series in b for b < 2^-10
// (zeta(s, b) = b^(-s) + zeta(s, 1 + b), where Hermite's integral would
// need more panels), and Hermite's integral otherwise. NaN when the error
// estimate exceeds 3e-5 of the value (next to a zero of zeta(s, a)).
float _gpu_ir_zeta_shifted(float s, float a) {
  float m = ceil(a) - 1.0;
  float b = a - m;
  vec2 r;
  if (s <= -3.0) r = _gpu_ir_zeta_fourier(s, b);
  else if (b < 0.0009765625) {
    float t = pow(b, -s);
    float zn = _gpu_ir_zeta_near_one(s, b);
    r = vec2(zn + t, 64.0 * abs(zn) + abs(t) * (3.0 + abs(s * log2(b))));
  } else r = _gpu_ir_zeta_hermite(s, b);
  float z = r.x;
  float err = r.y;
  // m <= 123: the caller keeps a below 4 * edge <= 124.
  for (int j = 0; j < 128; j++) {
    if (float(j) >= m) break;
    float br = b + float(j);
    float t = pow(br, -s);
    z -= t;
    err += abs(t) * (3.0 + float(j) + abs(s * log2(br)));
  }
  err += abs(z) * (m + 2.0);
  if (!(6.0e-8 * err <= 3.0e-5 * abs(z))) return uintBitsToFloat(0x7fc00000u);
  return z;
}`,_gpu_ir_zeta_negative_terms:`// The sum of the sizes |a + k|^(-s) of the terms of zeta(s, a) with
// a + k < 0: of an integer s > 0 they cancel those of a + k > 0 (exactly at
// a half-integer a for an odd s).
float _gpu_ir_zeta_negative_terms(float s, float a) {
  float e = 0.0;
  int n = int(ceil(-a));
  for (int k = 0; k < n; k++) e += pow(abs(a + float(k)), -s);
  return e;
}`,_gpu_ir_hurwitz_zeta:`float _gpu_ir_hurwitz_zeta(float s, float a) {
  if (s == 1.0) return uintBitsToFloat(0x7f800000u); // pole, every base point a
  if (s == 0.0) return 0.5 - a;
  if (a == 1.0) return _gpu_ir_zeta_riemann(s);
  bool aNonposInt = a <= 0.0 && a == floor(a);
  if (aNonposInt && s > 0.0) return uintBitsToFloat(0x7f800000u); // (a+k) = 0 term diverges
  if (a < 0.0 && s != floor(s)) return uintBitsToFloat(0x7fc00000u); // complex value
  if (a < -1.0e6) return uintBitsToFloat(0x7fc00000u);
  float edge = max(12.0, ceil(abs(s)) + 6.0);
  // Where the Euler-Maclaurin terms cancel: s < 1/2 short of a = 4 * edge,
  // and 1/2 <= s < 1 below a = 1 (the zeros of zeta(s, a) there).
  if (a > 0.0 && s >= -24.5 && s < 1.0 && (s < 0.5 ? a < 4.0 * edge : a < 1.0))
    return _gpu_ir_zeta_shifted(s, a);
  if (s >= 0.0 || a >= 4.0 * edge) {
    float z = _gpu_ir_hurwitz_zeta_em(s, a, s - 1.0);
    // Below a = 0 the terms (a + k)^(-s) of both signs cancel (exactly at a
    // half-integer a for an odd s: zeta(25, -1.5) is 1.1e-10 from terms of
    // 2^25): NaN where the error of their sizes passes 3e-5 of the value.
    if (a < 0.0 && !(6.0e-8 * 8.0 * _gpu_ir_zeta_negative_terms(s, a) <= 3.0e-5 * abs(z)))
      return uintBitsToFloat(0x7fc00000u);
    return z;
  }
  // Shift a to 1+h (|h| <= 3/4) and expand in Taylor series — see
  // hurwitzZetaComplex's doc comment for why EM alone cancels here.
  float m = floor(a - 0.5);
  float h = a - m - 1.0;
  if (abs(h) > 0.75) return _gpu_ir_hurwitz_zeta_em(s, a, s - 1.0);
  // NaN where the error estimate, in units of the float32 rounding error
  // 6e-8, passes 3e-5 of the value, as in _gpu_ir_zeta_shifted: the terms
  // of the series (8 units each) and of the shift cancel next to a zero
  // (zeta(-24, -1/2) is 0.5^24 from terms of 1e3, and was 0.0197). On
  // SwiftShader, 300 points with an integer s from -24 to -1 and a from
  // -10 to 0 are within 2.1e-5, none NaN.
  vec2 r = _gpu_ir_zeta_near_one_mag(s, h);
  float z = r.x;
  float err = 8.0 * r.y;
  int steps = int(abs(m));
  for (int j = 0; j < steps; j++) {
    float br = m > 0.0 ? h + 1.0 + float(j) : a + float(j);
    if (br == 0.0) continue;
    float t = _gpu_ir_zeta_pow(br, -s);
    z = m > 0.0 ? z - t : z + t;
    err += abs(t) * (3.0 + float(j) + abs(s * log2(abs(br))));
  }
  err += abs(z) * (abs(m) + 2.0);
  if (!(6.0e-8 * err <= 3.0e-5 * abs(z))) return uintBitsToFloat(0x7fc00000u);
  return z;
}`,_gpu_ir_zeta_generalized:`float _gpu_ir_zeta_generalized(float s, float a) {
  if (s == 1.0) return uintBitsToFloat(0x7f800000u); // pole, every base point a
  if (s == 0.0) return 0.5 - a; // every term is 1, the omitted one included
  if (a > 0.0) return _gpu_ir_hurwitz_zeta(s, a);
  if (a == 0.0) return _gpu_ir_zeta_riemann(s);
  if (a < -1.0e6) return uintBitsToFloat(0x7fc00000u);
  int n = int(ceil(-a));
  float sum = 0.0;
  for (int k = 0; k < n; k++) sum += pow(-(a + float(k)), -s);
  float cur = a + float(n);
  if (cur == 0.0) cur = 1.0; // drop the (k + a) = 0 term
  return sum + _gpu_ir_hurwitz_zeta(s, cur);
}`,_gpu_ir_lerch_series:`vec2 _gpu_ir_lerch_series(float z, float s, float a) {
  int n0 = a < 0.0 ? int(ceil(-a)) : 0;
  float az = abs(z);
  float sum = 0.0;
  float zk = 1.0;
  float prev = 3.0e38;
  // For the error estimate: the terms weighted by the roundings of z^k (k
  // of them), their moduli, and the range of |a + k| (pow(b, -s) is within
  // about 6e-8 (2 + |s log2 b|) relative on a GPU).
  float err = 0.0;
  float sizes = 0.0;
  float bmin = 3.0e38;
  float bmax = 0.0;
  int settled = 0;
  for (int k = 0; k < n0 + 4096; k++) {
    float b = a + float(k);
    float t = (b != 0.0) ? zk * _gpu_ir_zeta_pow(b, -s) : 0.0;
    sum += t;
    float size = abs(t);
    err += size * (2.0 + float(k));
    sizes += size;
    if (b != 0.0) {
      bmin = min(bmin, abs(b));
      bmax = max(bmax, abs(b));
    }
    if (b > 0.0) {
      float rho = max(size / prev, az);
      if (size == 0.0 ||
          (size < prev && rho < 1.0 &&
           size * rho / (1.0 - rho) <= 1e-7 * abs(sum))) {
        settled++;
        if (settled == 3) {
          float lb = max(abs(log2(bmin)), abs(log2(bmax)));
          float bound = 6.0e-8 * (err + sizes * (2.0 + abs(s * lb)));
          if (!(bound <= 3.0e-5 * abs(sum))) return vec2(0.0);
          // A GPU flushes a term below the smallest normal f32 (1.2e-38) to
          // zero. The flushed tail is at most 1.2e-38 / (1 - |z|): decline
          // unless that is below 2^-24 of the sum. (Not rho: after a flushed
          // term, prev can be 0 and rho 0/0.)
          if (abs(sum) * (1.0 - az) < 1.9721523e-31) return vec2(0.0);
          return vec2(sum, 1.0);
        }
      } else {
        settled = 0;
      }
      prev = size;
    }
    zk *= z;
  }
  return vec2(0.0);
}`,_gpu_ir_lerch_euler:`vec2 _gpu_ir_lerch_euler(float z, float s, float a) {
  int n0 = a <= 0.0 ? int(floor(-a)) + 1 : 0;
  float head = 0.0;
  float zn = 1.0;
  float largest = 0.0;
  for (int k = 0; k < n0; k++) {
    float b = a + float(k);
    float t = (b != 0.0) ? zn * _gpu_ir_zeta_pow(b, -s) : 0.0;
    head += t;
    largest = max(largest, abs(t));
    zn *= z;
  }
  float b0 = a + float(n0);
  float w[65];
  int nterm = 0;
  float sum = 0.0;
  float zPow = 1.0;
  int settled = 0;
  for (int k = 0; k < 64; k++) {
    float cur = zPow * pow(b0 + float(k), -s);
    float inc;
    if (k == 0) {
      nterm = 1;
      w[1] = cur;
      inc = 0.5 * cur;
    } else {
      float tmp = w[1];
      w[1] = cur;
      for (int j = 1; j <= nterm - 1; j++) {
        float dum = w[j + 1];
        w[j + 1] = 0.5 * (w[j] + tmp);
        tmp = dum;
      }
      if (nterm >= 64) return vec2(0.0);
      w[nterm + 1] = 0.5 * (w[nterm] + tmp);
      if (abs(w[nterm + 1]) <= abs(w[nterm])) {
        nterm++;
        inc = 0.5 * w[nterm];
      } else {
        inc = w[nterm + 1];
      }
    }
    sum += inc;
    zPow *= z;
    if (k > 4 && abs(inc) <= 1e-7 * abs(sum)) {
      settled++;
      if (settled == 3) {
        // A GPU flushes a term below the smallest normal f32 (1.2e-38) to
        // zero: decline unless the terms the stopping rule reads, down to
        // 1e-7 of the sum, are normal.
        if (abs(sum) < 1.9721523e-31) return vec2(0.0);
        float tail = zn * sum;
        float res = head + tail;
        if (max(largest, abs(tail)) > 100.0 * abs(res)) return vec2(0.0);
        return vec2(res, 1.0);
      }
    } else {
      settled = 0;
    }
  }
  return vec2(0.0);
}`,_gpu_ir_lerch_em:`// 1 - e^(-t) for t >= 0, by its Taylor series below 1/4, where
// 1.0 - exp(-t) would cancel.
float _gpu_ir_lerch_em(float t) {
  if (t < 0.25)
    return t * (1.0 - t / 2.0 * (1.0 - t / 3.0 * (1.0 - t / 4.0 *
      (1.0 - t / 5.0 * (1.0 - t / 6.0 * (1.0 - t / 7.0))))));
  return 1.0 - exp(-t);
}`,_gpu_ir_lerch_lgamma:`// ln Gamma(s) for s > 0: shift the argument to x >= 8 (ln Gamma(s) =
// ln Gamma(x) - ln(s (s+1) ... (x-1))), then the Stirling series. Within
// about 1e-6 absolute. _gpu_ir_gamma is not used here: its Lanczos sum
// cancels in f32 near s = 0.
float _gpu_ir_lerch_lgamma(float s) {
  float p = 1.0;
  float x = s;
  for (int k = 0; k < 8; k++) {
    if (x >= 8.0) break;
    p *= x;
    x += 1.0;
  }
  float x2 = x * x;
  float corr = (1.0 / 12.0 - (1.0 / 360.0 - 1.0 / (1260.0 * x2)) / x2) / x;
  return (x - 0.5) * log(x) - x + (0.91893853320467274 + corr) - log(p);
}`,_gpu_ir_lerch_g:`// 1 / (1 - z e^(-t)) for t >= 0 and z < 1, without cancellation: for
// 0 < z < 1 the denominator is (1 - z) + z (1 - e^(-t)), two terms >= 0.
float _gpu_ir_lerch_g(float z, float t) {
  if (z < 0.0) return 1.0 / (1.0 - z * exp(-t));
  return 1.0 / ((1.0 - z) + z * _gpu_ir_lerch_em(t));
}`,_gpu_ir_lerch_pstep:`// One step of the polynomials P_m(w) = (1 - w)^(m+1) Phi(w, -m, a), in
// place: P_(m+1)(w) = (1 - w)(a P_m + w P_m') + (m + 1) w P_m, that is
// p'_k = (a + k) p_k + (m + 2 - a - k) p_(k-1), from P_0 = 1. It follows from
// Phi(w, -m-1, a) = (a + w d/dw) Phi(w, -m, a). Updated from the top so
// each entry still reads the previous row's values. c holds
// LERCH_MAX_N + 2 entries.
void _gpu_ir_lerch_pstep(inout float c[18], float a, int m) {
  for (int k = m + 1; k >= 0; k--) {
    float hi = k <= m ? (a + float(k)) * c[k] : 0.0;
    float lo = k >= 1 ? (float(m + 2) - a - float(k)) * c[k - 1] : 0.0;
    c[k] = hi + lo;
  }
}`,_gpu_ir_lerch_poly:`// Phi(w, -n, a) = v sum_k p_k u^k v^(n-k), v = 1/(1 - w), u = w v, from
// the coefficients of P_n: returns vec2(the sum without its factor v, the
// sum of the moduli of its terms), by Horner in u with the powers of v
// carried along. For w < -1, |u| and |v| are at most 1, so nothing
// overflows. The caller applies the factor v, or folds it into an
// exponent (see _gpu_ir_lerch_integral).
vec2 _gpu_ir_lerch_poly(float c[18], int n, float u, float v) {
  float au = abs(u);
  float av = abs(v);
  float r = c[n];
  float ra = abs(c[n]);
  float vp = v;
  float avp = av;
  for (int k = n - 1; k >= 0; k--) {
    r = r * u + c[k] * vp;
    ra = ra * au + abs(c[k]) * avp;
    vp *= v;
    avp *= av;
  }
  return vec2(r, ra);
}`,_gpu_ir_lerch_rational:`// Phi(z, -n, a) for an integer 0 <= n <= LERCH_MAX_N: a rational function
// of z, for every real z != 1 and every a (the (k + a) = 0 term is 0^n = 0,
// dropped as the series drops it). It has no branch cut, so it holds for
// z > 1 too. Returns vec2(value, 1), or vec2(0, 0) when the terms cancel so
// far that the error estimate exceeds 3e-5 of the value (next to a zero of
// Phi); the caller then tries its other methods.
vec2 _gpu_ir_lerch_rational(float z, int n, float a) {
  const float EPS = 6.0e-8;
  float c[18];
  for (int i = 0; i < 18; i++) c[i] = 0.0;
  c[0] = 1.0;
  for (int m = 0; m < n; m++) _gpu_ir_lerch_pstep(c, a, m);
  float v = 1.0 / (1.0 - z);
  vec2 q = _gpu_ir_lerch_poly(c, n, z * v, v);
  if (!(EPS * (float(n + 4) * q.y) <= 3.0e-5 * abs(q.x))) return vec2(0.0);
  return vec2(q.x * v, 1.0);
}`,_gpu_ir_lerch_integral:`// Phi(z,s,a) for real z < 1 (z != 0) and a > 0, from
//   Phi(z,s,a) = 1/Gamma(s) Int_0^inf t^(s-1) e^(-a t) / (1 - z e^(-t)) dt
// for s > 0, whose integrand is positive, so the sum has no cancellation at
// any z. For s <= 0 (not an integer) it integrates by parts n = ceil(-s)
// times first:
//   Phi(z,s,a) = 1/Gamma(s+n) Int_0^inf t^(s+n-1) e^(-a t) R_n(z e^(-t)) dt,
// R_n(w) = Phi(w, -n, a): the n-th derivative in t of
// e^(-a t)/(1 - z e^(-t)) is (-1)^n e^(-a t) R_n(z e^(-t)), and the n signs
// (-1) of the parts cancel it. That integrand is positive for 0 < z < 1
// and changes sign for z < 0, where the error estimate measures the
// cancellation. A negative a (s > 0 is then an integer) is first shifted to
// a + n0 in (0, 1] by Phi(a) = sum_{k<n0} z^k (a+k)^(-s) + z^n0 Phi(a+n0).
// With tau = a t the integral is a^(-(s+n)) times an integral against the
// density tau^(s+n-1) e^(-tau) / Gamma(s+n). Its pieces: [0, e0] in closed
// form from the first two Taylor terms of the integrand's smooth factor,
// R_n(z) and -R_(n+1)(z); [e0, lam] (lam = min(1, 1/a)) in panels of width
// <= 3 in ln t, which resolves the t^(s+n-1) singularity and, for z near 1,
// the pole at t = ln z < 0; then panels in t up to where 1/(1 - z e^(-t))
// has reached 1 (t = ln(-z) + 17 for z < 0) and the density is negligible
// (tau = s + n + 30; for a > 1 and z < 0 the integrand decays like
// e^(-(a-1) t) before that). A linear panel starting at x is at most 2x
// wide (the singularity at t = 0), at most 8/a wide (e^(-a t)), and at most
// max(4/(1 + n/4), 0.6 |x - L|) wide, L = ln|z|: the poles of the integrand
// sit at t = L +- i pi (of order n + 1), so a panel far from the step at L
// may be a fixed fraction of its distance to it, and next to it the panels
// narrow as n grows. So the panel count does not grow with |z|: in
// measurements the whole f32 range (|z| up to 3.4e38) takes at most 22
// panels. Below z = -1 the factor 1/(1 - z e^(-t)) is carried as its log,
// -softplus(L - t), inside the exponent of the density: the factor runs from
// about 1/|z| to 1 and the density e^(-a t) down past e^(-88), so each alone
// can fall under the smallest normal f32, which a GPU flushes to zero (the
// value at z = -3e38 was 3% off), where their product does not. Every panel
// is an 8-point Gauss-Legendre rule, at most 28 panels (224 integrand
// values, each a Horner sum of n + 1 terms); past that it declines.
// Returns vec2(value, 1) or vec2(0, 0) where it cannot vouch for the value:
// the error estimate adds, in units of the f32 rounding error EPS, the
// errors of the shifted terms, of each node (its exp argument, and the
// moduli of the terms of R_n), of the closed-form head, of ln Gamma(s+n)
// and of a^(-(s+n)), and declines above 3e-5 of the value.
vec2 _gpu_ir_lerch_integral(float z, float s, float a) {
  const float EPS = 6.0e-8;
  const float PI = 3.14159265358979;
  const float gx[4] = float[4](0.1834346424956498, 0.5255324099163290,
    0.7966664774136267, 0.9602898564975363);
  const float gw[4] = float[4](0.3626837833783620, 0.3137066458778873,
    0.2223810344533745, 0.1012285362903763);
  int n = s > 0.0 ? 0 : int(ceil(-s));
  float sn = s + float(n);
  int n0 = a < 0.0 ? int(ceil(-a)) : 0;
  float head = 0.0;
  float zk = 1.0;
  float err = 0.0;
  for (int k = 0; k < n0; k++) {
    float bk = a + float(k);
    float t = zk * _gpu_ir_zeta_pow(bk, -s);
    head += t;
    err += abs(t) * (2.0 + float(k) + abs(s * log2(abs(bk))));
    zk *= z;
  }
  a += float(n0);
  float c[18];
  for (int i = 0; i < 18; i++) c[i] = 0.0;
  c[0] = 1.0;
  for (int m = 0; m < n; m++) _gpu_ir_lerch_pstep(c, a, m);
  float lg = _gpu_ir_lerch_lgamma(sn);
  float lam = min(1.0, 1.0 / a);
  float delta = z > 0.0 ? -log(z) : PI;
  float e0 = 1e-3 * min(lam, delta);
  float la = log(a);
  float tau0 = a * e0;
  float L = z < 0.0 ? log(-z) : log(z);
  bool big = z < -1.0;
  // With the factor in the exponent, every node also carries e^S,
  // S = min(a, 1) L, the size of the largest nodes (about |z|^(-min(a,1))),
  // so that the nodes of a value near the smallest normal f32 do not flush
  // to zero one by one; the sum is divided by e^S at the end, inside one
  // exp (at z = -1e35 a value of 6e-37 was 0.4% off without it).
  float S = big ? min(a, 1.0) * L : 0.0;
  float lG0 = 0.0;
  float v0h = 1.0 / (1.0 - z);
  float u0 = z * v0h;
  if (big) {
    lG0 = -(L + log(1.0 + exp(-L)));
    v0h = exp(lG0);
    u0 = -exp(L + lG0);
  }
  vec2 f0 = _gpu_ir_lerch_poly(c, n, u0, v0h);
  float c1[18] = c;
  _gpu_ir_lerch_pstep(c1, a, n);
  vec2 f1 = _gpu_ir_lerch_poly(c1, n + 1, u0, v0h);
  float p0 = big ? exp(sn * log(tau0) - lg + lG0 + S) : exp(sn * log(tau0) - lg) * v0h;
  float d1 = -f1.x / a;
  float sum = p0 * (f0.x / sn + d1 * tau0 / (sn + 1.0));
  // The head's error: the rounding of Phi(z, -n, a) and Phi(z, -n-1, a),
  // bounded by the moduli of their terms, and the exp that gives p0.
  float ferr = abs(p0) * ((f0.y / sn + f1.y / a * tau0 / (sn + 1.0)) * float(n + 5)) +
    abs(sum) * (abs(sn * log(tau0)) + abs(lg) + abs(L));
  float v0 = log(e0);
  float v1 = log(lam);
  float nlog = max(1.0, ceil((v1 - v0) / 3.0));
  float hv = (v1 - v0) / nlog;
  float TG = max(L, 0.0) + 17.0;
  float tw = (sn + 30.0) / a;
  float tEnd = tw;
  if (z < 0.0) tEnd = max(tw, a > 1.0 ? min(TG, (sn + 30.0) / (a - 1.0)) : TG);
  float hW = 8.0 / a;
  float x = lam;
  for (int p = 0; p < 28; p++) {
    bool logPanel = float(p) < nlog;
    if (!logPanel && x >= tEnd) break;
    float w = logPanel ? hv :
      min(min(2.0 * x, hW), max(4.0 / (1.0 + 0.25 * float(n)), 0.6 * abs(x - L)));
    float cc = logPanel ? v0 + (float(p) + 0.5) * hv : x + 0.5 * w;
    float r = 0.5 * w;
    for (int i = 0; i < 4; i++) {
      for (int j = 0; j < 2; j++) {
        float u = cc + (j == 0 ? -r : r) * gx[i];
        float t = logPanel ? exp(u) : u;
        float tau = a * t;
        float e = logPanel ? sn * (u + la) : (sn - 1.0) * log(tau);
        float vn;
        float un;
        float lG = 0.0;
        if (big) {
          float xs = L - t;
          lG = -(max(xs, 0.0) + log(1.0 + exp(-abs(xs))));
          vn = exp(lG);
          un = -exp(xs + lG);
        } else {
          vn = _gpu_ir_lerch_g(z, t);
          un = z * exp(-t) * vn;
        }
        vec2 pv = _gpu_ir_lerch_poly(c, n, un, vn);
        float ex = e - tau - lg;
        float q = r * gw[i] * ((logPanel ? 1.0 : a) * (big ? exp(ex + lG + S) : exp(ex) * vn));
        sum += q * pv.x;
        ferr += q * (abs(pv.x) * ((abs(e) + tau) + (abs(lG) + abs(L))) +
          pv.y * (float(n + 3) + t));
      }
    }
    if (!logPanel) x += w;
  }
  if (x < tEnd) return vec2(0.0); // the panel budget ran out
  // The integral past T = x, which the panels omit: at most the density
  // tail Q(sn, aT) <= d(aT) aT / (aT - sn + 1) (d the density, decreasing
  // past sn - 1), times a bound of the smooth factor there (the moduli of
  // R_n at T; 1/(1 - z e^-t) <= 1 for z < 0, decreasing for 0 < z < 1).
  // LerchPhi(-3, 50, 1) stopped at aT = 81, where the tail of Gamma(50)
  // alone passes 3e-5.
  float tauT = a * x;
  float omitted = 3.0e38;
  if (tauT > sn) {
    float vT = big ? 1.0 / (1.0 + exp(L - x)) : _gpu_ir_lerch_g(z, x);
    float uT = big ? -exp(L - x) * vT : z * exp(-x) * vT;
    float mT = _gpu_ir_lerch_poly(c, n, uT, vT).y * (z < 0.0 ? 1.0 : vT);
    omitted = exp((sn - 1.0) * log(tauT) - tauT - lg + S) * tauT / (tauT - sn + 1.0) * mT;
  }
  float scaled = big ? (sum < 0.0 ? -1.0 : 1.0) * exp(log(abs(sum)) - (S + sn * la))
                     : pow(a, -sn) * sum;
  float tail = zk * scaled;
  float res = head + tail;
  float rel = ferr / abs(sum) + (8.0 + abs(lg)) +
    ((float(n0) + 2.0) + (abs(sn * log2(a)) + S));
  float bound = EPS * (err + abs(tail) * rel) + abs(tail) * (omitted / abs(sum));
  if (!(bound <= 3.0e-5 * abs(res))) return vec2(0.0);
  return vec2(res, 1.0);
}`,_gpu_ir_lerch_h_integer:`// The three ways _gpu_ir_lerch_hermite computes h = e^x x^(-sig) Gamma(sig, x)
// at a complex x = (x.x, x.y), sig >= 1. Each returns vec4(Re h, Im h,
// err, ok), with err an estimate of the absolute error of h in units of
// the f32 rounding error.
//
// An integer sig = n + 1: Gamma(n+1, x) = n! e^(-x) sum_{k<=n} x^k / k!,
// so h = (1/x) sum_{j<=n} n!/(n-j)! x^(-j), summed from the inside out.
vec4 _gpu_ir_lerch_h_integer(float sig, vec2 x) {
  int n = int(sig) - 1;
  float d = x.x * x.x + x.y * x.y;
  float ir = x.x / d;
  float ii = -x.y / d;
  float ix = sqrt(ir * ir + ii * ii);
  float rr = 1.0;
  float ri = 0.0;
  float ra = 1.0; // the same sum over the moduli
  for (int j = 1; j <= n; j++) {
    float tr = ir * rr - ii * ri;
    float ti = ir * ri + ii * rr;
    rr = 1.0 + float(j) * tr;
    ri = float(j) * ti;
    ra = 1.0 + float(j) * ix * ra;
  }
  return vec4(rr * ir - ri * ii, rr * ii + ri * ir, (float(n) + 3.0) * ra * ix, 1.0);
}`,_gpu_ir_lerch_h_series:`// |x| < sig: h = e^x x^(-sig) Gamma(sig) - sum_k x^k / (sig (sig+1) ... (sig+k)),
// whose terms decrease from the first. (The continued fraction loses
// digits in f32 there: 8% at sig = 12.9, x = -0.01 - 3.14i.)
vec4 _gpu_ir_lerch_h_series(float sig, vec2 x) {
  float tr = 1.0 / sig;
  float ti = 0.0;
  float sr = tr;
  float si = 0.0;
  float sa = tr;
  int k = 1;
  for (k = 1; k < 100; k++) {
    float f = sig + float(k);
    float nr = (tr * x.x - ti * x.y) / f;
    ti = (tr * x.y + ti * x.x) / f;
    tr = nr;
    sr += tr;
    si += ti;
    float ta = abs(tr) + abs(ti);
    sa += ta;
    if (ta < 1e-8 * (abs(sr) + abs(si))) break;
  }
  float er = x.x - sig * log(sqrt(x.x * x.x + x.y * x.y)) + _gpu_ir_lerch_lgamma(sig);
  // arg x. At z = -1, x.x is -0.0, and the two-argument atan of Apple's
  // GPU (ANGLE Metal and WebGPU) then answers the wrong branch, so the
  // imaginary axis is taken explicitly.
  float arg = x.x == 0.0 ? (x.y < 0.0 ? -1.5707963267949 : 1.5707963267949) : atan(x.y, x.x);
  float ei = x.y - sig * arg;
  float m = exp(er);
  return vec4(m * cos(ei) - sr, m * sin(ei) - si,
    m * (24.0 + abs(er) + abs(ei)) + (float(k) + 3.0) * sa, 1.0);
}`,_gpu_ir_lerch_h_cf:`// |x| >= sig: Legendre's continued fraction for h, by the modified Lentz
// method, at most 200 steps.
vec4 _gpu_ir_lerch_h_cf(float sig, vec2 x) {
  const float FPMIN = 1e-30;
  float br = x.x - sig + 1.0;
  float bi = x.y;
  float cr = 1e30;
  float ci = 0.0;
  float dd = br * br + bi * bi;
  float dr = br / dd;
  float di = -bi / dd;
  float hr = dr;
  float hi = di;
  for (int i = 1; i < 200; i++) {
    float an = -float(i) * (float(i) - sig);
    br += 2.0;
    dr = an * dr + br;
    di = an * di + bi;
    if (abs(dr) + abs(di) < FPMIN) dr = FPMIN;
    float cc = cr * cr + ci * ci;
    cr = br + an * cr / cc;
    ci = bi - an * ci / cc;
    if (abs(cr) + abs(ci) < FPMIN) cr = FPMIN;
    dd = dr * dr + di * di;
    dr = dr / dd;
    di = -di / dd;
    float er = dr * cr - di * ci;
    float ei = dr * ci + di * cr;
    float nr = hr * er - hi * ei;
    hi = hr * ei + hi * er;
    hr = nr;
    if (abs(er - 1.0) + abs(ei) < 1e-7)
      return vec4(hr, hi, 35.0 * sqrt(hr * hr + hi * hi), 1.0);
  }
  return vec4(0.0);
}`,_gpu_ir_lerch_hermite:`// Phi(z,s,a) for real z != 0, 1 and s <= 0, from the Hermite-type
// representation (valid for a > 0):
//   Phi(z,s,a) = 1/(2 a^s) + a^(1-s) h - 2 Int_0^inf
//     sin(t log z - s arctan(t/a)) / ((a^2+t^2)^(s/2) (e^(2 pi t) - 1)) dt,
// with h = e^x x^(s-1) Gamma(1-s, x) at x = -a log z. (The middle term is
// z^(-a) (-log z)^(s-1) Gamma(1-s, -a log z): e^x = z^(-a) and
// x^(1-s) = a^(1-s) (-log z)^(1-s) for a real a > 0.) For z < 0,
// log z = ln|z| + i pi; the three terms are then complex and their sum is
// real, so only the real parts are summed, and the integrand's real part
// is sin(t ln|z| - s arctan(t/a)) cosh(pi t) / (e^(2 pi t) - 1). First a is
// shifted to b = a + m >= 1, which keeps |Im x| = pi b >= pi and the
// integrand's branch points at t = +-ib clear of the real axis. The
// integral is an 8-point Gauss-Legendre rule on at most 16 panels up to
// where e^(-pi t) (b^2+t^2)^(-s/2) is negligible, each panel at most 1.5
// wide (poles at t = +-i) and at most 4/|ln|z|| wide (the oscillation);
// past 16 panels it declines. Returns vec2(value, 1) or vec2(0, 0) where
// the error estimate (the pow and exp arguments, h's own error, and the
// cancellation between the terms) exceeds 3e-5 of the value.
vec2 _gpu_ir_lerch_hermite(float z, float s, float a) {
  const float EPS = 6.0e-8;
  const float PI = 3.14159265358979;
  const float gx[4] = float[4](0.1834346424956498, 0.5255324099163290,
    0.7966664774136267, 0.9602898564975363);
  const float gw[4] = float[4](0.3626837833783620, 0.3137066458778873,
    0.2223810344533745, 0.1012285362903763);
  if (s < -30.0) return vec2(0.0);
  int m = a < 1.0 ? int(ceil(1.0 - a)) : 0;
  float head = 0.0;
  float zk = 1.0;
  float err = 0.0;
  for (int k = 0; k < m; k++) {
    float bk = a + float(k);
    if (bk != 0.0) {
      float t = zk * _gpu_ir_zeta_pow(bk, -s);
      head += t;
      err += abs(t) * (2.0 + float(k) + abs(s * log2(abs(bk))));
    }
    zk *= z;
  }
  float b = a + float(m);
  float L = log(abs(z));
  float sig = 1.0 - s;
  vec2 x = vec2(-b * L, z < 0.0 ? -b * PI : 0.0);
  vec4 h;
  if (sig == floor(sig)) h = _gpu_ir_lerch_h_integer(sig, x);
  else if (sqrt(x.x * x.x + x.y * x.y) < sig) h = _gpu_ir_lerch_h_series(sig, x);
  else h = _gpu_ir_lerch_h_cf(sig, x);
  if (h.w < 0.5) return vec2(0.0);
  float t1 = 0.5 * pow(b, -s);
  float bs = pow(b, sig);
  float t2 = bs * h.x;
  // |h| up to a factor sqrt(2), without squaring: near z = 1 an integer
  // order gives an h near 1e25, whose square overflows f32.
  float t2abs = bs * (abs(h.x) + abs(h.y));
  float q3 = max(-s, 0.0);
  float t3end = (21.0 + q3 * log(1.0 + (q3 + 7.0) / b)) / PI;
  float n3 = ceil(t3end / min(1.5, 4.0 / max(abs(L), 1e-3)));
  if (n3 > 16.0) return vec2(0.0);
  float h3 = t3end / n3;
  float t3 = 0.0;
  float a3 = 0.0;
  float b2 = b * b;
  for (int p = 0; p < 16; p++) {
    if (float(p) >= n3) break;
    float c = (float(p) + 0.5) * h3;
    float r = 0.5 * h3;
    for (int i = 0; i < 4; i++) {
      for (int j = 0; j < 2; j++) {
        float t = c + (j == 0 ? -r : r) * gx[i];
        float y = 2.0 * PI * t;
        float q = exp(-y);
        float omq = _gpu_ir_lerch_em(y);
        float K = z < 0.0 ? exp(-PI * t) * (1.0 + q) / (2.0 * omq) : q / omq;
        float f = sin(t * L - s * atan(t / b)) *
          exp(-0.5 * s * log(b2 + t * t)) * K;
        float wf = r * gw[i] * f;
        t3 += wf;
        a3 += abs(wf) * ((6.0 + 10.0 * t) +
          (abs(s) * (2.0 + 0.5 * log2(b2 + t * t)) + abs(t * L)));
      }
    }
  }
  t3 = -2.0 * t3;
  a3 = 2.0 * a3;
  float phi = t1 + t2 + t3;
  float res = head + zk * phi;
  float e1 = t1 * (2.0 + abs(s * log2(b)));
  float e2 = t2abs * (2.0 + abs(sig * log2(b))) + bs * h.z;
  float ephi = (e1 + e2) + (a3 + 3.0 * (t1 + t2abs + abs(t3)));
  float bound = EPS * (err + abs(zk) * (ephi + (float(m) + 2.0) * abs(phi)) + abs(res));
  // An infinite res passes the test above (inf <= inf) although it is a
  // term past the f32 range, not the value: Phi(-0.5, -30, 10) = 8.0e28
  // was -inf. The other methods then answer, or the call is NaN.
  if (!(bound <= 3.0e-5 * abs(res)) || !(abs(res) < 3.4e38)) return vec2(0.0);
  return vec2(res, 1.0);
}`,_gpu_ir_lerch_negative:`// Phi(z,s,a) for s <= 0: the integral after n integrations by parts (a
// non-integer s >= -LERCH_MAX_N with a > 0), and where it declines the
// Hermite form.
vec2 _gpu_ir_lerch_negative(float z, float s, float a) {
  if (s != floor(s) && a > 0.0 && s >= -16.0) {
    vec2 r = _gpu_ir_lerch_integral(z, s, a);
    if (r.y > 0.5) return r;
  }
  return _gpu_ir_lerch_hermite(z, s, a);
}`,_gpu_ir_lerch_core:`// Phi(z,s,a) as vec2(value, 1), or vec2(0, 0) where the value is complex
// or no method can vouch for it. The cases, in order: z = 1 is the Hurwitz
// zeta; z = 0 keeps only the k = 0 term; s = 0 is 1/(1 - z); a
// non-positive integer s >= -LERCH_MAX_N is the rational function of
// _gpu_ir_lerch_rational, for every z, where it does not decline; a
// non-positive integer a with s > 0 is the pole (+inf); a < 0 with a
// non-integer s is complex; z > 1 is on the branch cut unless s is a
// non-positive integer, where Phi has no cut (the Hermite form). Past
// z = -1 and at z = -1: the positive integral for s > 0, and for s <= 0
// _gpu_ir_lerch_negative. Inside the unit interval: the Euler transform
// (z < 0, s > 0) or the direct series, and where those decline the
// integral (s > 0) or _gpu_ir_lerch_negative (s <= 0).
vec2 _gpu_ir_lerch_core(float z, float s, float a) {
  if (z == 1.0) return vec2(_gpu_ir_hurwitz_zeta(s, a), 1.0);
  if (z == 0.0) return vec2(_gpu_ir_zeta_pow(a, -s), 1.0); // only the k = 0 term survives
  if (s == 0.0) return vec2(1.0 / (1.0 - z), 1.0);
  if (s < 0.0 && s == floor(s) && s >= -16.0) {
    vec2 q = _gpu_ir_lerch_rational(z, int(-s), a);
    if (q.y > 0.5) return q;
  }
  bool aNonposInt = a <= 0.0 && a == floor(a);
  if (aNonposInt && s > 0.0) return vec2(uintBitsToFloat(0x7f800000u), 1.0); // (k+a) = 0 diverges, z != 0
  if (a < 0.0 && s != floor(s)) return vec2(0.0); // complex value
  if (a < -1.0e6) return vec2(0.0); // one term per unit of -a
  if (z > 1.0) {
    if (s > 0.0 || s != floor(s)) return vec2(0.0); // on the branch cut
    return _gpu_ir_lerch_hermite(z, s, a);
  }
  if (z < -1.0) return s > 0.0 ? _gpu_ir_lerch_integral(z, s, a) : _gpu_ir_lerch_negative(z, s, a);
  if (z < 0.0 && s > 0.0) {
    vec2 e = _gpu_ir_lerch_euler(z, s, a);
    return e.y > 0.5 ? e : _gpu_ir_lerch_integral(z, s, a);
  }
  if (z == -1.0) return _gpu_ir_lerch_negative(z, s, a); // s < 0: the series diverges
  vec2 r = _gpu_ir_lerch_series(z, s, a);
  if (r.y > 0.5) return r;
  return s > 0.0 ? _gpu_ir_lerch_integral(z, s, a) : _gpu_ir_lerch_negative(z, s, a);
}`,_gpu_ir_lerch_modes:`// Phi(z, s, a) for z < 0, -30 <= s <= -3 and |a| < 100, from the Fourier
// modes of the base point b = a moved into (0, 1] (the form of
// lerchModesComplex, numerics/lerch-phi.ts, for a real z < 0):
//   Phi(z, s, b) = 2 Gamma(1-s) e^(-b L) sum_{m = 1, 3, 5, ...}
//     (L^2 + pi^2 m^2)^((s-1)/2) cos(pi (b m + (s-1) (1/2 + atan(L/(pi m))/pi))),
// L = ln|z|: the modes n and 1 - n of the sum over all integers n, paired.
// The terms fall like m^(s-1) and do not cancel the way the Hermite form's
// terms do below z = -1. The sum stops when the bound m (pi m)^(s-1)/(2|s|)
// on the modes left out, taken against the first one, is below 1e-9, and
// after 128 modes at most (ln|z| near 7 at s = -4). The phase is kept in
// units of pi and reduced to [-1/2, 1/2] before the cosine; b m and
// (s-1)/2 are reduced modulo 2 exactly. The modes are summed relative to
// the first one, and the factor 2 Gamma(1-s) e^(-bL) (L^2 + pi^2)^((s-1)/2)
// is one exp. a <= 0 adds the terms z^j (a+j)^(-s) before b; a > 1 uses
// Phi(z,s,a) = z^(-m) (Phi(z,s,b) - sum_{j<m} z^j (b+j)^(-s)). With c = 1
// (only with a = 1) the value is z Phi(z, s, 1) = Li_s(z): the factor
// z = -e^L goes into the exponent of the scale, so that Li_s(z) does not
// pass through Phi, which falls below the smallest normal f32 (1.18e-38)
// before Li_s(z) does. Returns vec2(value, 1), or vec2(0, 0) when the error
// estimate (the roundings of the exp and log arguments and of the phase,
// the modes left out, ln Gamma and the shift, in units of 6e-8) exceeds
// 3e-5 of the value, when the value is not a finite normal f32, or when
// z^(-m), the shifted sum or z^m is not: a GPU flushes a value below
// 1.18e-38 to 0, and a value past 3.4e38 is inf. The test is
// rerr <= 500 |res| (500 = 3e-5 / 6e-8): EPS rerr and 3e-5 |res| themselves
// fall below 1.18e-38 when |res| is below about 4e-34.
vec2 _gpu_ir_lerch_modes(float z, float s, float a, float c) {
  const float EPS = 6.0e-8;
  const float FLUSH = 2.0e-31; // 1.18e-38 / EPS
  const float PI = 3.14159265358979;
  if (s < -30.0 || abs(a) >= 100.0) return vec2(0.0);
  float b = a;
  float pre = 0.0;
  float post = 0.0;
  if (a <= 0.0) {
    pre = floor(-a) + 1.0;
    b = a + pre;
  } else if (a > 1.0) {
    post = ceil(a) - 1.0;
    b = a - post;
  }
  float head = 0.0;
  float herr = 0.0;
  float zk = 1.0;
  for (int j = 0; j < 128; j++) {
    if (float(j) >= pre) break;
    float bj = a + float(j);
    if (bj != 0.0) {
      float t = zk * _gpu_ir_zeta_pow(bj, -s);
      head += t;
      herr += abs(t) * (3.0 + float(j) + abs(s * log2(abs(bj))));
    }
    zk *= z;
  }
  float L = log(-z);
  float sm1 = s - 1.0;
  float hs = 0.5 * sm1;
  float ps = hs - 2.0 * floor(0.5 * hs); // (s-1)/2 modulo 2
  float L2 = L * L;
  float lr1 = log(L2 + PI * PI);
  float sum = 0.0;
  float err = 0.0;
  float tail = 0.0;
  for (int n = 1; n <= 128; n++) {
    float m = float(2 * n - 1);
    float x = PI * m;
    float lr = log(L2 + x * x);
    float at = atan(L / x) / PI;
    float bm = b * m;
    float P = (bm - 2.0 * floor(0.5 * bm)) + ps + sm1 * at;
    float k = floor(P + 0.5);
    float cs = cos(PI * (P - k));
    if (mod(k, 2.0) != 0.0) cs = -cs;
    float ex = hs * (lr - lr1);
    float mag = exp(ex);
    float t = mag * cs;
    sum += t;
    err += abs(t) * (4.0 + abs(ex)) +
      mag * (abs(hs) * (abs(lr) + abs(lr1)) + PI * (abs(P) + abs(sm1) * abs(at) + b * m));
    tail = mag * m / (-2.0 * s);
    if (tail <= 1e-9) break;
  }
  float lg = _gpu_ir_lerch_lgamma(1.0 - s);
  float scale = 2.0 * exp(lg + hs * lr1 - (b - c) * L);
  float phib = scale * sum;
  if (!(scale < 3.4e38 && abs(phib) < 3.4e38)) return vec2(0.0);
  float eb = scale * (err + tail / EPS + 4.0 * abs(sum)) +
    abs(phib) * (abs(lg) + abs(hs * lr1) + abs((b - c) * L) + 12.0);
  // A GPU flushes a scale or Phi(z, s, b) below 1.18e-38 to 0: count the
  // loss (FLUSH = 1.18e-38 in units of EPS) rather than decline, since
  // next to the terms that a > 1 subtracts it can be negligible.
  if (scale < 1.18e-38 || abs(phib) < 1.18e-38) eb += FLUSH * (1.0 + abs(sum));
  if (c > 0.5) phib = -phib; // z = -e^L
  float res;
  float rerr;
  if (post > 0.0) {
    float acc = phib;
    float aerr = eb;
    float zj = 1.0;
    for (int j = 0; j < 128; j++) {
      if (float(j) >= post) break;
      float bj = b + float(j);
      float t = zj * pow(bj, -s);
      acc -= t;
      aerr += abs(t) * (3.0 + float(j) + abs(s * log2(bj)));
      zj *= z;
    }
    float zinv = pow(-z, -post);
    if (!(zinv >= 1.18e-38 && zinv < 3.4e38 && abs(acc) >= 1.18e-38 && abs(acc) < 3.4e38))
      return vec2(0.0);
    float sg = mod(post, 2.0) == 0.0 ? 1.0 : -1.0;
    res = sg * zinv * acc;
    rerr = zinv * (aerr + abs(acc) * (post + 2.0)) + abs(res) * abs(post * log2(-z));
  } else {
    if (!(abs(zk) >= 1.18e-38 && abs(zk) < 3.4e38)) return vec2(0.0);
    res = head + zk * phib;
    rerr = herr + abs(zk) * (eb + abs(phib) * (pre + 2.0));
  }
  // 500.0 * abs(res) is +inf for abs(res) > 6.8e35, and an error estimate
  // that overflowed to +inf passed the test inf <= inf: an infinite
  // estimate must decline.
  if (!(abs(res) >= 1.18e-38 && abs(res) < 3.4e38) ||
      !(rerr < 3.4e38 && rerr <= 500.0 * abs(res)))
    return vec2(0.0);
  return vec2(res, 1.0);
}`,_gpu_ir_lerch_phi:`// Where every method of _gpu_ir_lerch_core declines, z < 0 with s <= -3 tries
// the Fourier modes last, so that the values the other methods answer do
// not change.
float _gpu_ir_lerch_phi(float z, float s, float a) {
  vec2 r = _gpu_ir_lerch_core(z, s, a);
  if (r.y > 0.5) return r.x;
  if (z < 0.0 && s <= -3.0 && !(a < 0.0 && s != floor(s))) {
    r = _gpu_ir_lerch_modes(z, s, a, 0.0);
    if (r.y > 0.5) return r.x;
  }
  return uintBitsToFloat(0x7fc00000u);
}`,_gpu_ir_poly_log_inversion:`// Li_s(z) for z < -1 and a real s < 0 that is not an integer, by
// Jonquiere's inversion formula (DLMF 25.12.13 with the Hurwitz zeta form):
//   Li_s(z) = Re[(2 pi)^s e^(i pi s/2) / Gamma(s) zeta(1 - s, A)]
//             - cos(pi s) Li_s(1/z),   A = 1/2 - i ln(-z) / (2 pi).
// zeta(1 - s, A) (1 - s > 1) is summed by Euler-Maclaurin: 12 terms, the
// tail integral, the half term and up to 8 Bernoulli corrections, in
// complex f32. 1/Gamma(s) = sin(pi s) Gamma(1 - s) / pi, with sin(pi s)
// taken from the distance of s to its nearest integer. Returns
// vec2(value, 1), or vec2(0, 0) when Li_s(1/z) declines, when the value is
// not a finite normal f32, or when the error estimate exceeds 3e-5 of the
// value. The estimate counts, for each value that a GPU can flush to 0
// (below 1.18e-38), the loss of 1.18e-38 (FLUSH, in units of EPS): the
// terms of zeta(1 - s, A), of which |A|^(s-1) falls below 1.18e-38 near
// z = -1e38 when s is near -30, and the terms of Li_s(1/z).
vec2 _gpu_ir_poly_log_inversion(float s, float z) {
  const float EPS = 6.0e-8;
  const float FLUSH = 2.0e-31; // 1.18e-38 / EPS
  const float PI = 3.14159265358979;
  const float B[8] = float[8](1.0 / 6.0, -1.0 / 30.0, 1.0 / 42.0, -1.0 / 30.0,
    5.0 / 66.0, -691.0 / 2730.0, 7.0 / 6.0, -3617.0 / 510.0);
  float ai = -log(-z) / (2.0 * PI);
  float sig = 1.0 - s;
  float zr = 0.0;
  float zi = 0.0;
  float zerr = 0.0;
  for (int k = 0; k < 12; k++) {
    float wr = 0.5 + float(k);
    float lnw = 0.5 * log(wr * wr + ai * ai);
    float ph = -sig * atan(ai, wr);
    float m = exp(-sig * lnw);
    zr += m * cos(ph);
    zi += m * sin(ph);
    zerr += m * (4.0 + abs(sig * lnw) + abs(ph));
  }
  float wr = 12.5;
  float lnw = 0.5 * log(wr * wr + ai * ai);
  float th = atan(ai, wr);
  // w^(1 - sig) / (sig - 1), with 1 - sig = s taken from s itself: near
  // s = 0, (1 - s) - 1 would keep only a few digits of s.
  float m1 = exp(s * lnw) / -s;
  float p1 = s * th;
  zr += m1 * cos(p1);
  zi += m1 * sin(p1);
  zerr += abs(m1) * (4.0 + abs(s * lnw) + abs(p1));
  // w^(-sig) / 2
  float m0 = exp(-sig * lnw);
  float p0 = -sig * th;
  zr += 0.5 * m0 * cos(p0);
  zi += 0.5 * m0 * sin(p0);
  zerr += 0.5 * m0 * (4.0 + abs(sig * lnw) + abs(p0));
  // Bernoulli terms B_2j (sig)_(2j-1) / (2j)! w^(-sig-2j+1): u starts at
  // (sig/2) w^(-sig-1) and gains (sig+2j-1)(sig+2j) / ((2j+1)(2j+2) w^2).
  float mu1 = exp((-sig - 1.0) * lnw);
  float pu1 = (-sig - 1.0) * th;
  float ur = sig / 2.0 * mu1 * cos(pu1);
  float ui = sig / 2.0 * mu1 * sin(pu1);
  float w2r = wr * wr - ai * ai;
  float w2i = 2.0 * wr * ai;
  float w2d = w2r * w2r + w2i * w2i;
  float iw2r = w2r / w2d;
  float iw2i = -w2i / w2d;
  float prev = 3.0e38;
  for (int j = 1; j <= 8; j++) {
    float tr = ur * B[j - 1];
    float ti = ui * B[j - 1];
    float ta = abs(tr) + abs(ti);
    if (ta >= prev) break;
    zr += tr;
    zi += ti;
    zerr += ta * (10.0 + abs(sig * lnw));
    prev = ta;
    float mm = float(2 * j);
    float c = (sig + mm - 1.0) * (sig + mm) / ((mm + 1.0) * (mm + 2.0));
    float nr = c * (ur * iw2r - ui * iw2i);
    ui = c * (ur * iw2i + ui * iw2r);
    ur = nr;
  }
  zerr += 44.0 * FLUSH; // at most 22 terms in each of zr and zi
  float n = floor(s + 0.5);
  float d = s - n;
  float sgn = mod(n, 2.0) == 0.0 ? 1.0 : -1.0;
  float lg1 = _gpu_ir_lerch_lgamma(sig);
  float fm = sgn * sin(PI * d) * exp(s * log(2.0 * PI) + lg1) / PI;
  float fre = fm * cos(0.5 * PI * s);
  float fim = fm * sin(0.5 * PI * s);
  float first = fre * zr - fim * zi;
  float firstErr = abs(fm) * zerr +
    abs(fm) * sqrt(zr * zr + zi * zi) * (30.0 + abs(lg1) + abs(s * 2.7));
  // Li_s(1/z): for |1/z| <= 1/2 its own series sum_k (1/z)^k k^(-s), with
  // an error estimate, stopped when the tail after the term t is below
  // t rho/(1-rho) <= 1e-8 of the sum, rho = |1/z| ((k+1)/k)^(-s): the ratio
  // of the next term to t, which bounds every later ratio because it
  // decreases with k for s < 0. (The ratio |1/z| alone does not bound it:
  // the second term is 2^(-s) |1/z| times the first, 0.6 of it at
  // z = -8.7e8, s = -29, where the sum stopped after one term and the value
  // was 9.6 times too large.) Closer to the rim _gpu_ir_lerch_negative (the
  // integral, then the Hermite form) at 1/z.
  float iz = 1.0 / z;
  float li = 0.0;
  float lierr = 0.0;
  if (iz >= -0.5) {
    float wk = 1.0;
    float prev = 3.0e38;
    bool done = false;
    for (int k = 1; k < 200; k++) {
      wk *= iz;
      float t = wk * pow(float(k), -s);
      li += t;
      float size = abs(t);
      lierr += size * (2.0 + float(k) + abs(s * log2(float(k)))) + FLUSH;
      float rho = -iz * pow(float(k + 1) / float(k), -s);
      if (size < prev && rho < 1.0 && size * rho / (1.0 - rho) <= 1e-8 * abs(li)) {
        done = true;
        break;
      }
      prev = size;
    }
    if (!done) return vec2(0.0);
  } else {
    vec2 inner = _gpu_ir_lerch_negative(iz, s, 1.0);
    if (inner.y < 0.5) return vec2(0.0);
    li = iz * inner.x;
    lierr = 500.0 * abs(li); // the inner value is within 3e-5 = 500 EPS
  }
  float res = first - sgn * cos(PI * d) * li;
  // In units of EPS; the test is bound <= (3e-5 / EPS) |res|, since
  // EPS bound and 3e-5 |res| fall below 1.18e-38 for a small |res|.
  float bound = ((firstErr + 4.0 * abs(first)) + (lierr + 2.0 * abs(li))) + 4.0 * FLUSH;
  // An estimate that overflowed to +inf declines (500.0 * abs(res) is +inf
  // for abs(res) > 6.8e35, and inf <= inf passes).
  if (!(abs(res) >= 1.18e-38 && abs(res) < 3.4e38) ||
      !(bound < 3.4e38 && bound <= 500.0 * abs(res)))
    return vec2(0.0);
  return vec2(res, 1.0);
}`,_gpu_ir_poly_log:`// PolyLog(s, z). The integer orders the interpreter answers in closed form
// come first, so the shader agrees with it there: z = 0 is 0; the orders 1,
// 0 and -1 are -ln(1 - z), z/(1 - z) and z/(1 - z)^2, with a pole (+inf)
// at z = 1, as for every order s < 1; an order -n, 2 <= n <= 12, is the Eulerian closed form
// z * sum_k A(n,k) z^k / (1 - z)^(n+1), which for |z| > 1 is summed in
// u = z/(1 - z) and v = 1/(1 - z) (|u|, |v| <= 1 for z < -1) so that it does
// not overflow. Every other order uses Li_s(z) = z * Phi(z, s, 1), and where
// that declines below z = -1 with a negative non-integer order, Jonquiere's
// inversion formula (_gpu_ir_poly_log_inversion). NaN on the cut z > 1 (except
// the orders above) and where both decline.
float _gpu_ir_poly_log(float s, float z) {
  if (z == 0.0) return 0.0;
  if (s == 1.0) {
    if (z == 1.0) return uintBitsToFloat(0x7f800000u);
    // -ln(1 - z) by the series of _gpu_ir_clog1p below |z| = 0.25, where
    // 1.0 - z loses the digits of z (it rounds to 1 at z = 1e-8).
    if (z < 1.0) return abs(z) < 0.25 ? -_gpu_ir_clog1p(-z) : -log(1.0 - z);
    return uintBitsToFloat(0x7fc00000u);
  }
  if (s == 0.0) {
    if (z == 1.0) return uintBitsToFloat(0x7f800000u);
    return z / (1.0 - z);
  }
  if (s == -1.0) {
    if (z == 1.0) return uintBitsToFloat(0x7f800000u);
    // Not (1 - z)², which overflows for |z| above 1.8e19.
    return (z / (1.0 - z)) / (1.0 - z);
  }
  // Li_s(1) diverges for s < 1 (the orders 1, 0 and -1 are above).
  if (z == 1.0 && s < 1.0) return uintBitsToFloat(0x7f800000u);
  if (s <= -2.0 && s >= -12.0 && s == floor(s) && z != 1.0) {
    int n = int(-s);
    // Row n of the Eulerian numbers, built in place from row 0 = [1]:
    // A(m,k) = (k+1) A(m-1,k) + (m-k) A(m-1,k-1), updated from the top so
    // each entry still reads the previous row's values.
    float row[13];
    row[0] = 1.0;
    for (int i = 1; i < 13; i++) row[i] = 0.0;
    for (int m = 1; m <= n; m++) {
      for (int k = m - 1; k >= 1; k--)
        row[k] = float(k + 1) * row[k] + float(m - k) * row[k - 1];
    }
    if (abs(z) > 1.0) {
      // sum_k A(n,k) u^(k+1) v^(n-k) = u v sum_k A(n,k) u^k v^(n-1-k)
      float v = 1.0 / (1.0 - z);
      float u = z * v;
      float r = row[n - 1];
      float vp = v;
      for (int k = n - 2; k >= 0; k--) {
        r = r * u + row[k] * vp;
        vp *= v;
      }
      return u * v * r;
    }
    float p = 0.0;
    for (int k = n - 1; k >= 0; k--) p = p * z + row[k];
    float den = 1.0;
    for (int i = 0; i <= n; i++) den *= 1.0 - z;
    return z * p / den;
  }
  // Below z = -1, Phi(z, s, 1) = Li_s(z)/z falls below the smallest normal
  // f32 before Li_s(z) does, and the 3e-5 test of the methods behind
  // _gpu_ir_lerch_core falls below it (a GPU flushes both sides to 0) when
  // |Phi| < 1.18e-38 / 3e-5 = 3.9e-34: the inversion and the modes (with the
  // factor z in the exponent) answer there instead.
  vec2 r = _gpu_ir_lerch_core(z, s, 1.0);
  if (r.y > 0.5 && (z >= -1.0 || (abs(r.x) >= 3.9e-34 && abs(z * r.x) < 3.4e38)))
    return z * r.x;
  if (z < -1.0 && s < 0.0 && s != floor(s)) {
    vec2 v = _gpu_ir_poly_log_inversion(s, z);
    if (v.y > 0.5) return v.x;
  }
  if (z < 0.0 && s <= -3.0) {
    r = _gpu_ir_lerch_modes(z, s, 1.0, 1.0);
    if (r.y > 0.5) return r.x;
  }
  return uintBitsToFloat(0x7fc00000u);
}`,_gpu_ir_harmonic_pos:`// H(m) = psi(m + 1) + gamma for m > -1. Below |m| = 0.1, where the two
// cancel, its Taylor series m sum_{j>=0} zeta(j + 2) (-m)^j (error 1e-11).
float _gpu_ir_harmonic_pos(float m) {
  if (m > 3.4028234663852886e38) return m;
  if (abs(m) < 0.1) {
    float z[11] = float[11](
      1.6449340668482264, 1.2020569031595942, 1.0823232337111381,
      1.03692775514337, 1.0173430619844492, 1.008349277381923,
      1.0040773561979444, 1.0020083928260821, 1.000994575127818,
      1.0004941886041194, 1.000246086553308
    );
    float s = 0.0;
    for (int j = 10; j >= 0; j--) s = s * -m + z[j];
    return s * m;
  }
  return _gpu_ir_digamma(m + 1.0) + 0.5772156649015329;
}`,_gpu_ir_harmonic:`// HarmonicNumber(n) = psi(n + 1) + gamma: 0 at 0, +inf at a negative
// integer, NaN at -inf. Below -1 the reflection H(n) = H(-n - 1) - pi
// cot(pi n), NaN where its terms cancel to less than 3e-5 of the value (next
// to the zero of H in each interval (-k - 1, -k), k >= 1).
float _gpu_ir_harmonic(float n) {
  if (n <= 0.0 && n == floor(n)) {
    if (n == 0.0) return 0.0;
    return n >= -3.4028234663852886e38 ? uintBitsToFloat(0x7f800000u) : uintBitsToFloat(0x7fc00000u);
  }
  if (n >= -1.0) return _gpu_ir_harmonic_pos(n);
  float a = _gpu_ir_harmonic_pos(-n - 1.0);
  vec2 sc = _gpu_ir_sincospi(n);
  float b = 3.14159265358979 * sc.y / sc.x;
  float v = a - b;
  if (!(6.0e-8 * 4.0 * abs(a) + 6.0e-8 * 4.0 * abs(b) <= 3.0e-5 * abs(v))) return uintBitsToFloat(0x7fc00000u);
  return v;
}`,_gpu_ir_harmonic_series:`// HarmonicNumber(n, r) = -sum_{k>=1} C(-r, k) n^k zeta(r + k), for |n| < 1:
// the series of _gpu_ir_zeta_near_one_mag less its term k = 0, zeta(r), which
// zeta(r) - zeta(r, 1 + n) cancels. At an integer r <= 0 the term of
// zeta(1) is its limit and the series ends: a polynomial, for every n.
// vec2(the value, the sum of the sizes of its terms), or vec2(0, +inf) where
// it does not converge in 100 terms or overflows.
vec2 _gpu_ir_harmonic_series(float n, float r) {
  vec2 fail = vec2(0.0, uintBitsToFloat(0x7f800000u));
  if (r < -24.5) return fail;
  float sum = 0.0;
  float mag = 0.0;
  float largest = 0.0;
  float c = 1.0;
  float hk = 1.0;
  int small = 0;
  for (int k = 1; k < 100; k++) {
    hk *= n;
    if (hk == 0.0) return vec2(sum, mag);
    float f = float(1 - k) - r;
    if (f == 0.0) {
      float last = c * hk / float(k);
      sum += last;
      mag += abs(last);
      return mag < 3.4028234663852886e38 ? vec2(sum, mag) : fail;
    }
    c = c * f / float(k);
    float term = c * hk * _gpu_ir_riemann_zeta(r + float(k), -f);
    sum -= term;
    float size = abs(term);
    mag += size;
    if (!(mag < 3.4028234663852886e38)) return fail;
    largest = max(largest, size);
    if (size <= 1e-7 * largest) {
      if (++small == 2) return vec2(sum, mag);
    } else small = 0;
  }
  return fail;
}`,_gpu_ir_harmonic2:`// HarmonicNumber(n, r) = sum_{k=1}^n k^(-r) = zeta(r) - zeta(r, n + 1), as
// the JavaScript kernel: 0 at n = 0; at a negative integer n, +inf for
// r > 0 and NaN otherwise; at n = +inf, zeta(r) for r > 1 (1 for r = +inf)
// and NaN otherwise; at r = +inf and a finite n, 1 for n > 0, -inf for
// -1 < n < 0 and NaN below; NaN for r = -inf. The sum for an
// integer n up to 256 (the smallest terms first). For another n from -256.5
// to 256.5 (to 1/2 for r >= 2), the value at n' = n - m in [-1/2, 1/2) and
// the recurrence H(n) = H(n - 1) + n^(-r) (below n' = -1 a negative base,
// real for an integer r only); H(n') is the series of
// _gpu_ir_harmonic_series, else zeta(r) - zeta(r, n' + 1). Elsewhere the
// series for an integer r <= 0 (a polynomial), else the difference. NaN
// where the error estimate (each term's size times its rounding error, a
// multiple of 6e-8, so that it does not overflow) passes 3e-5 of the value:
// next to r = 1 the difference cancels (each zeta is about 1/(r - 1)), next
// to a zero the recurrence.
float _gpu_ir_harmonic2(float n, float r) {
  const float NAN = uintBitsToFloat(0x7fc00000u);
  if (n > 3.4028234663852886e38)
    return r > 3.4028234663852886e38 ? 1.0 : r > 1.0 ? _gpu_ir_zeta_riemann(r) : NAN;
  if (r == 1.0) return _gpu_ir_harmonic(n);
  // H(n, +inf): the term 1 of k = 1, less (n + 1)^(-r) below n = 0.
  if (r > 3.4028234663852886e38) {
    if (n <= 0.0 && n == floor(n))
      return n == 0.0 ? 0.0 : n >= -3.4028234663852886e38 ? uintBitsToFloat(0x7f800000u) : NAN;
    return n > 0.0 ? 1.0 : n > -1.0 ? uintBitsToFloat(0xff800000u) : NAN;
  }
  if (r < -3.4028234663852886e38) return NAN;
  if (n <= 0.0 && n == floor(n)) {
    if (n == 0.0) return 0.0;
    return n >= -3.4028234663852886e38 && r > 0.0 ? uintBitsToFloat(0x7f800000u) : NAN;
  }
  if (n == floor(n) && n <= 256.0) {
    int m = int(n);
    float s = 0.0;
    if (r > 0.0) {
      for (int k = m; k >= 1; k--) s += pow(float(k), -r);
    } else {
      for (int k = 1; k <= m; k++) s += pow(float(k), -r);
    }
    return s;
  }
  // Above n = 1/2 for r >= 2 the terms of the recurrence cancel H(n') < 0
  // (n'^(-r) is large), and the difference does not cancel.
  bool shifted = n < -0.5 ? n > -256.5 : n < 256.5 && (r < 2.0 || n < 0.5);
  float shift = 0.0;
  float err = 0.0;
  if (shifted) {
    float m = floor(n + 0.5);
    if (n < -1.0 && r != floor(r)) return NAN; // complex value
    // The terms n - j for j = 0 .. m - 1 above n', n' + j for j = 1 .. -m
    // below.
    for (int j = 0; j < 257; j++) {
      if (float(j) >= abs(m)) break;
      float b = m > 0.0 ? n - float(j) : n + float(j + 1);
      float t = _gpu_ir_zeta_pow(b, -r);
      shift += m > 0.0 ? t : -t;
      err += 6.0e-8 * abs(t) * (3.0 + abs(r * log2(abs(b))));
    }
    n -= m;
  }
  float v;
  vec2 t = vec2(0.0, uintBitsToFloat(0x7f800000u));
  if (shifted || (r <= 0.0 && r == floor(r)))
    t = _gpu_ir_harmonic_series(n, r);
  // The series, unless its error passes 3e-5 of the larger of H(n') and the
  // recurrence (H(n', -2k) is 0 at n' = -1/2).
  if (6.0e-8 * 4.0 * t.y <= 3.0e-5 * max(abs(t.x), abs(shift))) {
    v = t.x;
    err += 6.0e-8 * 4.0 * t.y;
  } else {
    float a = _gpu_ir_zeta_riemann(r);
    float b;
    // Below n = -1 (r an integer), the terms of zeta(r, n + 1) cancel: their
    // sizes go in the estimate, which _gpu_ir_hurwitz_zeta makes relative to
    // its own value.
    if (n < -1.0 && r > 0.0) {
      // Both loops take -n steps: NaN below n = -10^6, as
      // _gpu_ir_hurwitz_zeta below a = -10^6.
      if (n < -1.0e6) return NAN;
      b = _gpu_ir_hurwitz_zeta_em(r, n + 1.0, r - 1.0);
      err += 6.0e-8 * 8.0 * _gpu_ir_zeta_negative_terms(r, n + 1.0);
    } else b = _gpu_ir_hurwitz_zeta(r, n + 1.0);
    v = a - b;
    err += 6.0e-8 * 16.0 * abs(a) + 6.0e-8 * 16.0 * abs(b);
  }
  v += shift;
  err += 6.0e-8 * abs(v);
  if (!(err <= 3.0e-5 * abs(v))) return NAN;
  return v;
}`},BI="uintBitsToFloat(0x7fc00000u)",$A="uintBitsToFloat(0x7f800000u)",FHi={_gpu_ir_cz_log:`float _gpu_ir_cz_log(float x) {
  if (x == 0.0) return -${$A};
  if (x > 3.4028234663852886e38) return x;
  uint b = floatBitsToUint(x);
  float e = float(int((b >> 23) & 0xffu) - 127);
  float m = uintBitsToFloat((b & 0x7fffffu) | 0x3f800000u);
  if (m > 1.4142135) {
    m *= 0.5;
    e += 1.0;
  }
  float s = (m - 1.0) / (m + 1.0);
  float t = s * s;
  float l = 2.0 * s * (1.0 + t * (0.3333333333 + t * (0.2 + t * (0.14285714 + t * (0.11111111 + t * 0.09090909)))));
  return e * 0.693145751953125 + (l + e * 1.4286068203094172e-6);
}`,_gpu_ir_cz_mul:`vec2 _gpu_ir_cz_mul(vec2 a, vec2 b) {
  return vec2(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
}`,_gpu_ir_cz_ln:`vec2 _gpu_ir_cz_ln(vec2 w) {
  return vec2(_gpu_ir_cz_log(_gpu_ir_chypot(w.x, w.y)), _gpu_ir_carg(w));
}`,_gpu_ir_cz_exp:`vec2 _gpu_ir_cz_exp(vec2 l) {
  vec2 sc = _gpu_ir_sincospi(l.y * 0.3183098861837907);
  return exp(l.x) * vec2(sc.y, sc.x);
}`,_gpu_ir_cz_powm:`vec2 _gpu_ir_cz_powm(vec2 w, vec2 s) {
  float lr = _gpu_ir_cz_log(_gpu_ir_chypot(w.x, w.y));
  float th = w.y == 0.0 ? (w.x < 0.0 ? 1.0 : 0.0) : _gpu_ir_carg(w) * 0.3183098861837907;
  float mag = exp(s.y * th * 3.14159265358979 - s.x * lr);
  vec2 sc = _gpu_ir_sincospi(-(s.x * th + s.y * (lr * 0.3183098861837907)));
  return mag * vec2(sc.y, sc.x);
}`,_gpu_ir_churwitz_em:`vec2 _gpu_ir_churwitz_em(vec2 s, vec2 a) {
  return _gpu_ir_churwitz_emm(s, s - vec2(1.0, 0.0), a).xy;
}`,_gpu_ir_churwitz_emm:`vec3 _gpu_ir_churwitz_emm(vec2 s, vec2 sm1, vec2 a) {
  if ((floatBitsToUint(s.x) & 0x7FFFFFFFu) >= 0x7F800000u || (floatBitsToUint(s.y) & 0x7FFFFFFFu) >= 0x7F800000u || (floatBitsToUint(a.x) & 0x7FFFFFFFu) >= 0x7F800000u || (floatBitsToUint(a.y) & 0x7FFFFFFFu) >= 0x7F800000u) return vec3(${BI});
  if (sm1.x == 0.0 && sm1.y == 0.0) return vec3(${$A});
  float r = max(3.0, 0.17507043740108486 * (_gpu_ir_chypot(s.x, s.y) + 32.0));
  float nf = max(0.0, ceil(r - a.x));
  if (nf > 4200.0) return vec3(${BI});
  int n = int(nf);
  vec2 sum = vec2(0.0);
  float mag = 0.0;
  vec2 w = a;
  for (int k = 0; k < 4200; k++) {
    if (k >= n) break;
    if (w.x == 0.0 && w.y == 0.0) {
      if (s.x > 0.0) return vec3(${$A});
      if (s.x == 0.0) return vec3(${BI});
    } else {
      vec2 t = _gpu_ir_cz_powm(w, s);
      sum += t;
      mag += abs(t.x) + abs(t.y);
    }
    w.x += 1.0;
  }
  vec2 p = _gpu_ir_cz_powm(w, s);
  vec2 iw = _gpu_ir_cinv(w);
  vec2 t1 = _gpu_ir_cz_mul(_gpu_ir_cz_mul(p, w), _gpu_ir_cinv(sm1));
  sum += t1 + 0.5 * p;
  mag += abs(t1.x) + abs(t1.y) + 0.5 * (abs(p.x) + abs(p.y));
  float c[16] = float[16](
    0.083333333333333329, -0.0013888888888888889, 3.3068783068783064e-5,
    -8.2671957671957675e-7, 2.0876756987868100e-8, -5.2841901386874932e-10,
    1.3382536530684680e-11, -3.3896802963225827e-13, 8.5860620562778452e-15,
    -2.1748686985580619e-16, 5.5090028283602295e-18, -1.3954464685812525e-19,
    3.5347070396294673e-21, -8.9535174270375486e-23, 2.2679524523376833e-24,
    -5.7447906688722025e-26);
  vec2 iw2 = _gpu_ir_cz_mul(iw, iw);
  vec2 q = _gpu_ir_cz_mul(s, _gpu_ir_cz_mul(p, iw));
  float last = 0.0;
  for (int j = 0; j < 16; j++) {
    vec2 term = c[j] * q;
    sum += term;
    last = abs(term.x) + abs(term.y);
    mag += last;
    if (last <= 1.0e-9 * mag) break;
    float m = float(2 * j);
    q = _gpu_ir_cz_mul(_gpu_ir_cz_mul(q, iw2), _gpu_ir_cz_mul(s + vec2(m + 1.0, 0.0), s + vec2(m + 2.0, 0.0)));
  }
  if (!(last <= 3.0e-5 * mag) || !(mag <= 3.4028234663852886e38)) return vec3(${BI});
  return vec3(sum, mag);
}`,_gpu_ir_churwitz_zeta:`vec2 _gpu_ir_churwitz_zeta(vec2 s, vec2 a) {
  if (s.y == 0.0 && a.y == 0.0) {
    float r = _gpu_ir_hurwitz_zeta(s.x, a.x);
    if ((floatBitsToUint(r) & 0x7FFFFFFFu) <= 0x7F800000u) return vec2(r, 0.0);
    if (!(a.x < 0.0 && s.x != floor(s.x))) return vec2(${BI});
  }
  return _gpu_ir_churwitz_em(s, a);
}`,_gpu_ir_czeta:`vec2 _gpu_ir_czeta(vec2 s) {
  if (s.y == 0.0) return vec2(_gpu_ir_zeta(s.x), 0.0);
  if (s.x >= 0.0) return _gpu_ir_churwitz_em(s, vec2(1.0, 0.0));
  vec2 u = vec2(1.0, 0.0) - s;
  vec2 l = s * 0.6931471805599453 + (s - vec2(1.0, 0.0)) * 1.1447298858494002 + _gpu_ir_clnsinpi(0.5 * s) + _gpu_ir_clngamma_lanczos(u) + _gpu_ir_cz_ln(_gpu_ir_churwitz_emm(u, -s, vec2(1.0, 0.0)).xy);
  return _gpu_ir_cz_exp(l);
}`,_gpu_ir_czeta_generalized:`vec2 _gpu_ir_czeta_generalized(vec2 s, float a) {
  if (s.y == 0.0) return vec2(_gpu_ir_zeta_generalized(s.x, a), 0.0);
  if (a > 0.0) return _gpu_ir_churwitz_zeta(s, vec2(a, 0.0));
  if (a == 0.0) return _gpu_ir_czeta(s);
  if (!(a >= -4200.0)) return vec2(${BI});
  int n = int(ceil(-a));
  vec2 sum = vec2(0.0);
  for (int k = 0; k < 4200; k++) {
    if (k >= n) break;
    sum += _gpu_ir_cz_powm(vec2(-(a + float(k)), 0.0), s);
  }
  float c = a + float(n);
  return sum + (c == 0.0 ? _gpu_ir_czeta(s) : _gpu_ir_churwitz_zeta(s, vec2(c, 0.0)));
}`,_gpu_ir_cdigamma:`vec2 _gpu_ir_cdigamma(vec2 z) {
  if (z.x < -4096.0) return vec2(${BI});
  vec2 acc = vec2(0.0);
  for (int k = 0; k < 4110; k++) {
    if (z.x >= 10.0) break;
    acc -= _gpu_ir_cinv(z);
    z.x += 1.0;
  }
  vec2 iz = _gpu_ir_cinv(z);
  vec2 iz2 = _gpu_ir_cz_mul(iz, iz);
  vec2 ser = vec2(1.0 / 132.0, 0.0);
  ser = vec2(-1.0 / 240.0, 0.0) + _gpu_ir_cz_mul(ser, iz2);
  ser = vec2(1.0 / 252.0, 0.0) + _gpu_ir_cz_mul(ser, iz2);
  ser = vec2(-1.0 / 120.0, 0.0) + _gpu_ir_cz_mul(ser, iz2);
  ser = vec2(1.0 / 12.0, 0.0) + _gpu_ir_cz_mul(ser, iz2);
  ser = _gpu_ir_cz_mul(ser, iz2);
  return _gpu_ir_cz_ln(z) - 0.5 * iz - ser + acc;
}`,_gpu_ir_cpolygamma:`vec2 _gpu_ir_cpolygamma(float n, vec2 z) {
  if (z.y == 0.0) {
    float r = _gpu_ir_polygamma(n, z.x);
    if ((floatBitsToUint(r) & 0x7FFFFFFFu) <= 0x7F800000u) return vec2(r, 0.0);
    if (z.x <= 0.0 && z.x == floor(z.x)) return vec2(${$A}, 0.0);
    return vec2(${BI});
  }
  if (n != floor(n) || n < 0.0 || n > 24.0) return vec2(${BI});
  if (n == 0.0) return _gpu_ir_cdigamma(z);
  float fact = 1.0;
  for (int j = 2; j <= 24; j++) {
    if (float(j) > n) break;
    fact *= float(j);
  }
  vec2 h = _gpu_ir_churwitz_em(vec2(n + 1.0, 0.0), z);
  return (mod(n, 2.0) == 0.0 ? -fact : fact) * h;
}`,_gpu_ir_clngamma_lanczos:`vec2 _gpu_ir_clngamma_lanczos(vec2 z) {
  vec2 w = z - vec2(1.0, 0.0);
  vec2 x = vec2(0.99999999999980993, 0.0)
    + 676.5203681218851 * _gpu_ir_cinv(w + vec2(1.0, 0.0))
    - 1259.1392167224028 * _gpu_ir_cinv(w + vec2(2.0, 0.0))
    + 771.32342877765313 * _gpu_ir_cinv(w + vec2(3.0, 0.0))
    - 176.61502916214059 * _gpu_ir_cinv(w + vec2(4.0, 0.0))
    + 12.507343278686905 * _gpu_ir_cinv(w + vec2(5.0, 0.0))
    - 0.13857109526572012 * _gpu_ir_cinv(w + vec2(6.0, 0.0))
    + 9.9843695780195716e-6 * _gpu_ir_cinv(w + vec2(7.0, 0.0))
    + 1.5056327351493116e-7 * _gpu_ir_cinv(w + vec2(8.0, 0.0));
  vec2 t = w + vec2(7.5, 0.0);
  return vec2(0.9189385332046727, 0.0) + _gpu_ir_cz_mul(w + vec2(0.5, 0.0), _gpu_ir_cz_ln(t)) - t + _gpu_ir_cz_ln(x);
}`,_gpu_ir_clnsinpi:`vec2 _gpu_ir_clnsinpi(vec2 z) {
  float y = abs(z.y);
  if (y < 1.0) {
    vec2 sx = _gpu_ir_sincospi(z.x);
    float u = 3.14159265358979 * z.y;
    float u2 = u * u;
    float sh = abs(u) < 0.5 ? u * (1.0 + u2 / 6.0 * (1.0 + u2 / 20.0 * (1.0 + u2 / 42.0 * (1.0 + u2 / 72.0)))) : sinh(u);
    return _gpu_ir_cz_ln(vec2(sx.x * sqrt(1.0 + sh * sh), sx.y * sh));
  }
  vec2 q = _gpu_ir_sincospi(2.0 * z.x);
  float e = exp(-6.283185307179586 * y);
  vec2 l = _gpu_ir_cz_ln(vec2(1.0 - e * q.y, -e * q.x)) + vec2(3.14159265358979 * y - 0.6931471805599453, 3.14159265358979 * (0.5 - z.x));
  return z.y < 0.0 ? vec2(l.x, -l.y) : l;
}`,_gpu_ir_clngamma:`vec2 _gpu_ir_clngamma(vec2 z) {
  return z.x >= 0.5 ? _gpu_ir_clngamma_lanczos(z) : vec2(1.1447298858494002, 0.0) - _gpu_ir_clnsinpi(z) - _gpu_ir_clngamma_lanczos(vec2(1.0, 0.0) - z);
}`,_gpu_ir_cgamma:`vec2 _gpu_ir_cgamma(vec2 z) {
  if (z.y == 0.0) return vec2(_gpu_ir_gamma(z.x), 0.0);
  return _gpu_ir_cz_exp(_gpu_ir_clngamma(z));
}`,_gpu_ir_clerch_term:`vec2 _gpu_ir_clerch_term(vec3 l, float k, vec2 w, vec2 s) {
  float lr = _gpu_ir_cz_log(_gpu_ir_chypot(w.x, w.y));
  float th = w.y == 0.0 ? (w.x < 0.0 ? 1.0 : 0.0) : _gpu_ir_carg(w) * 0.3183098861837907;
  float m = exp((k == 0.0 ? 0.0 : k * l.x) + s.y * th * 3.14159265358979 - s.x * lr);
  vec2 sc = _gpu_ir_sincospi(mod(k * l.y, 2.0) + k * l.z - (s.x * th + s.y * (lr * 0.3183098861837907)));
  return m * vec2(sc.y, sc.x);
}`,_gpu_ir_clerch_zl:`vec3 _gpu_ir_clerch_zl(vec2 z) {
  float th = z.y == 0.0 ? (z.x < 0.0 ? 1.0 : 0.0) : _gpu_ir_carg(z) * 0.3183098861837907;
  float hi = floor(th * 1024.0) / 1024.0;
  return vec3(_gpu_ir_cz_log(_gpu_ir_chypot(z.x, z.y)), hi, th - hi);
}`,_gpu_ir_clerch_head:`vec3 _gpu_ir_clerch_head(vec3 l, vec2 s, vec2 a, int n) {
  vec3 r = vec3(0.0);
  vec2 w = a;
  for (int k = 0; k < 4200; k++) {
    if (k >= n) break;
    if (w.x == 0.0 && w.y == 0.0) {
      if (s.x > 0.0) return vec3(${$A}, ${$A}, -1.0);
      if (s.x == 0.0) return vec3(${BI});
    } else {
      vec2 t = _gpu_ir_clerch_term(l, float(k), w, s);
      r += vec3(t, abs(t.x) + abs(t.y));
    }
    w.x += 1.0;
  }
  return r;
}`,_gpu_ir_clerch_series:`vec3 _gpu_ir_clerch_series(vec2 z, vec2 s, vec2 a) {
  vec3 l = _gpu_ir_clerch_zl(z);
  vec3 r = vec3(0.0);
  vec2 w = a;
  float prev = ${$A};
  int small = 0;
  for (int k = 0; k < 1000; k++) {
    float st = 0.0;
    if (w.x == 0.0 && w.y == 0.0) {
      if (s.x > 0.0) return vec3(${$A}, ${$A}, -1.0);
      if (s.x == 0.0) return vec3(${BI});
    } else {
      vec2 t = _gpu_ir_clerch_term(l, float(k), w, s);
      st = abs(t.x) + abs(t.y);
      r += vec3(t, st);
    }
    small = w.x > 0.0 && st <= prev && st <= 1.0e-9 * r.z ? small + 1 : 0;
    if (small == 3) return r;
    prev = st;
    w.x += 1.0;
  }
  return vec3(${BI});
}`,_gpu_ir_clerch_asym:`vec3 _gpu_ir_clerch_asym(vec2 z, vec2 s, vec2 a) {
  vec2 lz = _gpu_ir_cz_ln(z);
  float r = _gpu_ir_chypot(lz.x, lz.y);
  float nf = max(0.0, ceil(max(3.0 * (_gpu_ir_chypot(s.x, s.y) + 24.0) / r, abs(a.y)) - a.x));
  if (!(nf <= 4200.0)) return vec3(${BI});
  vec3 l = _gpu_ir_clerch_zl(z);
  vec3 h = _gpu_ir_clerch_head(l, s, a, int(nf));
  if (h.z < 0.0) return h;
  vec2 w = vec2(a.x + nf, a.y);
  vec2 f = _gpu_ir_clerch_term(l, nf, w, s);
  vec2 iw = _gpu_ir_cinv(w);
  vec2 b[24];
  b[0] = _gpu_ir_cinv(vec2(1.0 - z.x, -z.y));
  for (int k = 0; k < 23; k++) {
    vec2 acc = b[k];
    for (int j = 0; j <= k; j++) acc -= _gpu_ir_cz_mul(b[j], b[k - j]);
    b[k + 1] = acc / float(k + 1);
  }
  vec2 sum = vec2(0.0);
  float mag = 0.0;
  float last = ${$A};
  float t1 = ${$A};
  vec2 q = vec2(1.0, 0.0);
  for (int k = 0; k < 24; k++) {
    vec2 t = _gpu_ir_cz_mul(b[k], q);
    sum += t;
    float t2 = t1;
    t1 = abs(t.x) + abs(t.y);
    mag += t1;
    // Two terms: at z = -1 every other b_k is 0.
    last = max(t1, t2);
    if (last <= 1.0e-9 * mag) break;
    q = _gpu_ir_cz_mul(q, _gpu_ir_cz_mul(s + vec2(float(k), 0.0), iw));
  }
  if (!(last <= 1.0e-7 * mag)) return vec3(${BI});
  vec2 tail = _gpu_ir_cz_mul(f, sum);
  return vec3(h.xy + tail, h.z + (abs(f.x) + abs(f.y)) * mag);
}`,_gpu_ir_clerch_checked:`vec2 _gpu_ir_clerch_checked(vec3 r) {
  if (r.z < 0.0) return r.xy;
  if (!(r.z <= 3.4028234663852886e38)) return vec2(${BI});
  if (!(r.z <= 100.0 * (abs(r.x) + abs(r.y)))) return vec2(${BI});
  return r.xy;
}`,_gpu_ir_cpolylog_mu:`vec3 _gpu_ir_cpolylog_mu(vec2 s, vec2 z) {
  vec2 mu = _gpu_ir_cz_ln(z);
  vec2 lnm = _gpu_ir_cz_ln(-mu);
  bool isint = s.y == 0.0 && s.x == floor(s.x);
  float m = s.x;
  vec2 sing = vec2(0.0);
  if (isint && m >= 1.0) {
    if (m <= 200.0) {
      vec2 p = vec2(1.0, 0.0);
      float h = 0.0;
      for (int j = 1; j < 200; j++) {
        if (float(j) >= m) break;
        p = _gpu_ir_cz_mul(p, mu) / float(j);
        h += 1.0 / float(j);
      }
      sing = _gpu_ir_cz_mul(p, vec2(h, 0.0) - lnm);
    }
  } else {
    sing = _gpu_ir_cz_exp(_gpu_ir_clngamma(vec2(1.0 - s.x, -s.y)) + _gpu_ir_cz_mul(s - vec2(1.0, 0.0), lnm));
  }
  vec2 sum = sing;
  float mag = abs(sing.x) + abs(sing.y);
  float kmin = max(s.x + 2.0, 1.7 * _gpu_ir_chypot(s.x, s.y));
  vec2 p = vec2(1.0, 0.0);
  float t1 = ${$A};
  float t2 = ${$A};
  for (int k = 0; k < 128; k++) {
    if (!(isint && float(k) == m - 1.0)) {
      vec2 t = _gpu_ir_cz_mul(_gpu_ir_czeta(vec2(s.x - float(k), s.y)), p);
      t2 = t1;
      t1 = abs(t.x) + abs(t.y);
      sum += t;
      mag += t1;
    }
    if (float(k) >= kmin && max(t1, t2) <= 1.0e-9 * mag) break;
    p = _gpu_ir_cz_mul(p, mu) / float(k + 1);
  }
  if (!(max(t1, t2) <= 1.0e-9 * mag)) return vec3(${BI});
  // The error of ζ(s - k) and of the first term, relative to their sizes,
  // grows with |Im s| (their phases): the sizes count 1 + |Im s| times, so
  // that _gpu_ir_clerch_checked gives NaN before the error passes 3e-5 of
  // the value (8.8e-5 at s = 4 + 10i, z = -6 - 2.25i without it).
  return vec3(sum, mag * (1.0 + abs(s.y)));
}`,_gpu_ir_cpolylog_inv:`vec3 _gpu_ir_cpolylog_inv(vec2 s, vec2 z) {
  vec2 iz = _gpu_ir_cinv(z);
  bool isint = s.y == 0.0 && s.x == floor(s.x);
  if (isint && s.x == 0.0) return vec3(_gpu_ir_cz_mul(z, _gpu_ir_cinv(vec2(1.0 - z.x, -z.y))), 0.0);
  if ((!isint && s.x > 1.0) || (isint && s.x > 24.0)) return vec3(${BI});
  vec3 r = _gpu_ir_clerch_series(iz, s, vec2(1.0, 0.0));
  vec2 li = _gpu_ir_cz_mul(iz, r.xy);
  float mag = r.z * (abs(iz.x) + abs(iz.y));
  if (isint && s.x < 0.0) return vec3(mod(s.x, 2.0) == 0.0 ? -li : li, mag);
  vec2 lm = _gpu_ir_cz_ln(-z);
  vec2 rhs;
  vec2 other;
  // The sum of the sizes of the terms of rhs.
  float rsz;
  if (isint) {
    int m = int(s.x);
    float B[25] = float[25](1.0, -0.5, 1.0 / 6.0, 0.0, -1.0 / 30.0, 0.0, 1.0 / 42.0, 0.0, -1.0 / 30.0, 0.0, 5.0 / 66.0, 0.0, -691.0 / 2730.0, 0.0, 7.0 / 6.0, 0.0, -3617.0 / 510.0, 0.0, 43867.0 / 798.0, 0.0, -174611.0 / 330.0, 0.0, 854513.0 / 138.0, 0.0, -236364091.0 / 2730.0);
    vec2 x = vec2(0.5 + lm.y * 0.15915494309189535, -lm.x * 0.15915494309189535);
    vec2 bp = vec2(0.0);
    float bsz = 0.0;
    vec2 xp = vec2(1.0, 0.0);
    float c = 1.0;
    float f = 1.0;
    for (int j = 0; j <= 24; j++) {
      if (j > m) break;
      vec2 t = c * B[m - j] * xp;
      bp += t;
      bsz += abs(t.x) + abs(t.y);
      xp = _gpu_ir_cz_mul(xp, x);
      c = c * float(m - j) / float(j + 1);
      if (j > 0) f *= 6.283185307179586 / float(j);
    }
    // f = (2π)^m / m!, times i^m.
    vec2 im = m % 4 == 0 ? vec2(1.0, 0.0) : m % 4 == 1 ? vec2(0.0, 1.0) : m % 4 == 2 ? vec2(-1.0, 0.0) : vec2(0.0, -1.0);
    rhs = -f * _gpu_ir_cz_mul(im, bp);
    rsz = f * bsz;
    other = m % 2 == 0 ? li : -li;
  } else {
    float sg = s.y < 0.0 ? -1.0 : 1.0;
    vec2 q = vec2(0.5 + sg * lm.y * 0.15915494309189535, -sg * lm.x * 0.15915494309189535);
    vec2 lf = s * 1.8378770664093453 - _gpu_ir_clngamma(s) + sg * 1.5707963267948966 * vec2(-s.y, s.x);
    vec2 e = _gpu_ir_cz_exp(lf);
    // -s is the exact distance of 1 - s to the pole of ζ.
    vec3 h = _gpu_ir_churwitz_emm(vec2(1.0 - s.x, -s.y), -s, q);
    rhs = _gpu_ir_cz_mul(e, h.xy);
    rsz = (abs(e.x) + abs(e.y)) * h.z;
    other = _gpu_ir_cz_mul(_gpu_ir_cz_exp(sg * 3.14159265358979 * vec2(-s.y, s.x)), li);
  }
  vec2 v = rhs - other;
  return vec3(v, rsz + abs(other.x) + abs(other.y) + mag);
}`,_gpu_ir_cpolylog:`vec2 _gpu_ir_cpolylog(vec2 s, vec2 z) {
  if ((floatBitsToUint(s.x) & 0x7FFFFFFFu) >= 0x7F800000u || (floatBitsToUint(s.y) & 0x7FFFFFFFu) >= 0x7F800000u || (floatBitsToUint(z.x) & 0x7FFFFFFFu) >= 0x7F800000u || (floatBitsToUint(z.y) & 0x7FFFFFFFu) >= 0x7F800000u) return vec2(${BI});
  if (s.y == 0.0 && z.y == 0.0) {
    float r = _gpu_ir_poly_log(s.x, z.x);
    if ((floatBitsToUint(r) & 0x7FFFFFFFu) <= 0x7F800000u) return vec2(r, 0.0);
  }
  if (z.x == 1.0 && z.y == 0.0) {
    if (s.x > 1.0) return _gpu_ir_czeta(s);
    return s.x == 1.0 && s.y != 0.0 ? vec2(${BI}) : vec2(${$A}, 0.0);
  }
  if (_gpu_ir_chypot(z.x, z.y) <= 0.5) {
    vec3 r = _gpu_ir_clerch_series(z, s, vec2(1.0, 0.0));
    return _gpu_ir_cz_mul(z, _gpu_ir_clerch_checked(r));
  }
  vec2 mu = _gpu_ir_cz_ln(z);
  if (_gpu_ir_chypot(mu.x, mu.y) <= 3.5) return _gpu_ir_clerch_checked(_gpu_ir_cpolylog_mu(s, z));
  return _gpu_ir_clerch_checked(_gpu_ir_cpolylog_inv(s, z));
}`,_gpu_ir_clerch_phi:`vec2 _gpu_ir_clerch_phi(vec2 z, vec2 s, vec2 a) {
  if ((floatBitsToUint(z.x) & 0x7FFFFFFFu) >= 0x7F800000u || (floatBitsToUint(z.y) & 0x7FFFFFFFu) >= 0x7F800000u || (floatBitsToUint(s.x) & 0x7FFFFFFFu) >= 0x7F800000u || (floatBitsToUint(s.y) & 0x7FFFFFFFu) >= 0x7F800000u || (floatBitsToUint(a.x) & 0x7FFFFFFFu) >= 0x7F800000u || (floatBitsToUint(a.y) & 0x7FFFFFFFu) >= 0x7F800000u) return vec2(${BI});
  if (z.y == 0.0 && s.y == 0.0 && a.y == 0.0) {
    float r = _gpu_ir_lerch_phi(z.x, s.x, a.x);
    if ((floatBitsToUint(r) & 0x7FFFFFFFu) <= 0x7F800000u) return vec2(r, 0.0);
  }
  float rz = _gpu_ir_chypot(z.x, z.y);
  if (rz <= 0.5) return _gpu_ir_clerch_checked(_gpu_ir_clerch_series(z, s, a));
  if (z.x == 1.0 && z.y == 0.0) return _gpu_ir_churwitz_zeta(s, a);
  if (a.x == 1.0 && a.y == 0.0) return _gpu_ir_cz_mul(_gpu_ir_cpolylog(s, z), _gpu_ir_cinv(z));
  if (rz <= 1.0) return _gpu_ir_clerch_checked(_gpu_ir_clerch_asym(z, s, a));
  return vec2(${BI});
}`},ts="uintBitsToFloat(0x7fc00000u)";
