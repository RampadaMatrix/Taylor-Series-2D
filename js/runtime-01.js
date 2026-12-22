"use strict";
var m6i=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};
var vze={exports:{}},Eq={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var HNt;
var TNt;
var F=f6i(),Zze={exports:{}},Jq={},wze={exports:{}},Gze={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zNt;
var KNt;
var xze={exports:{}},Ds={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var LNt;
var ENt;
var Nze={exports:{}},Af={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var JNt;
var _Nt;
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jNt;
var ONt;
var w6i=Z6i(),IC=Math.cosh||function(t){return Math.abs(t)<1e-9?1-t:(Math.exp(t)+Math.exp(-t))*.5},T2=Math.sinh||function(t){return Math.abs(t)<1e-9?t:(Math.exp(t)-Math.exp(-t))*.5},G6i=t=>{let e=Math.sin(.5*t);return-2*e*e},Bze=function(t,e){return t=Math.abs(t),e=Math.abs(e),t<e&&([t,e]=[e,t]),t<1e8?Math.sqrt(t*t+e*e):(e/=t,t*Math.sqrt(1+e*e))},LJ=function(){throw SyntaxError("Invalid Param")};
var x6i={re:0,im:0},UH=function(t,e){let i=x6i;if(t==null)i.re=i.im=0;else if(e!==void 0)i.re=t,i.im=e;else switch(typeof t){case"object":if("im"in t&&"re"in t)i.re=t.re,i.im=t.im;else if("abs"in t&&"arg"in t){if(!isFinite(t.abs)&&isFinite(t.arg))return Ze.INFINITY;i.re=t.abs*Math.cos(t.arg),i.im=t.abs*Math.sin(t.arg)}else if("r"in t&&"phi"in t){if(!isFinite(t.r)&&isFinite(t.phi))return Ze.INFINITY;i.re=t.r*Math.cos(t.phi),i.im=t.r*Math.sin(t.phi)}else t.length===2?(i.re=t[0],i.im=t[1]):LJ();break;case"string":i.im=i.re=0;let n=t.replace(/_/g,"").match(/\d+\.?\d*e[+-]?\d+|\d+\.?\d*|\.\d+|./g),r=1,o=0;n===null&&LJ();for(let s=0;s<n.length;s++){let a=n[s];a===" "||a==="	"||a===`
`||(a==="+"?r++:a==="-"?o++:a==="i"||a==="I"?(r+o===0&&LJ(),n[s+1]!==" "&&!isNaN(n[s+1])?(i.im+=parseFloat((o%2?"-":"")+n[s+1]),s++):i.im+=parseFloat((o%2?"-":"")+"1"),r=o=0):((r+o===0||isNaN(a))&&LJ(),n[s+1]==="i"||n[s+1]==="I"?(i.im+=parseFloat((o%2?"-":"")+a),s++):i.re+=parseFloat((o%2?"-":"")+a),r=o=0))}r+o>0&&LJ();break;case"number":i.im=0,i.re=t;break;default:LJ()}return isNaN(i.re)||isNaN(i.im),i};
Ze.prototype={re:0,im:0,sign:function(){let t=Bze(this.re,this.im);return new Ze(this.re/t,this.im/t)},add:function(t,e){let i=UH(t,e),n=this.isInfinite(),r=!(isFinite(i.re)&&isFinite(i.im));return n||r?n&&r?Ze.NAN:Ze.INFINITY:new Ze(this.re+i.re,this.im+i.im)},sub:function(t,e){let i=UH(t,e),n=this.isInfinite(),r=!(isFinite(i.re)&&isFinite(i.im));return n||r?n&&r?Ze.NAN:Ze.INFINITY:new Ze(this.re-i.re,this.im-i.im)},mul:function(t,e){let i=UH(t,e),n=this.isInfinite(),r=!(isFinite(i.re)&&isFinite(i.im)),o=this.re===0&&this.im===0,s=i.re===0&&i.im===0;return n&&s||r&&o?Ze.NAN:n||r?Ze.INFINITY:i.im===0&&this.im===0?new Ze(this.re*i.re,0):new Ze(this.re*i.re-this.im*i.im,this.re*i.im+this.im*i.re)},div:function(t,e){let i=UH(t,e),n=this.isInfinite(),r=!(isFinite(i.re)&&isFinite(i.im)),o=this.re===0&&this.im===0,s=i.re===0&&i.im===0;if(o&&s||n&&r)return Ze.NAN;if(s||n)return Ze.INFINITY;if(o||r)return Ze.ZERO;if(i.im===0)return new Ze(this.re/i.re,this.im/i.re);if(Math.abs(i.re)<Math.abs(i.im)){let a=i.re/i.im,l=i.re*a+i.im;return new Ze((this.re*a+this.im)/l,(this.im*a-this.re)/l)}else{let a=i.im/i.re,l=i.im*a+i.re;return new Ze((this.re+this.im*a)/l,(this.im-this.re*a)/l)}},pow:function(t,e){let i=UH(t,e),n=this.re===0&&this.im===0;if(i.re===0&&i.im===0)return Ze.ONE;if(i.im===0){if(this.im===0&&this.re>0)return new Ze(Math.pow(this.re,i.re),0);if(this.re===0)switch((i.re%4+4)%4){case 0:return new Ze(Math.pow(this.im,i.re),0);case 1:return new Ze(0,Math.pow(this.im,i.re));case 2:return new Ze(-Math.pow(this.im,i.re),0);case 3:return new Ze(0,-Math.pow(this.im,i.re))}}if(n&&i.re>0)return Ze.ZERO;let r=Math.atan2(this.im,this.re),o=Sze(this.re,this.im),s=Math.exp(i.re*o-i.im*r),a=i.im*o+i.re*r;return new Ze(s*Math.cos(a),s*Math.sin(a))},sqrt:function(){let t=this.re,e=this.im;if(e===0)return t>=0?new Ze(Math.sqrt(t),0):new Ze(0,Math.sqrt(-t));let i=Bze(t,e),n=Math.sqrt(.5*(i+Math.abs(t))),r=Math.abs(e)/(2*n);return t>=0?new Ze(n,e<0?-r:r):new Ze(r,e<0?-n:n)},exp:function(){let t=Math.exp(this.re);return this.im===0?new Ze(t,0):new Ze(t*Math.cos(this.im),t*Math.sin(this.im))},expm1:function(){let t=this.re,e=this.im;return new Ze(Math.expm1(t)*Math.cos(e)+G6i(e),Math.exp(t)*Math.sin(e))},log:function(){let t=this.re,e=this.im;return e===0&&t>0?new Ze(Math.log(t),0):new Ze(Sze(t,e),Math.atan2(e,t))},abs:function(){return Bze(this.re,this.im)},arg:function(){return Math.atan2(this.im,this.re)},sin:function(){let t=this.re,e=this.im;return new Ze(Math.sin(t)*IC(e),Math.cos(t)*T2(e))},cos:function(){let t=this.re,e=this.im;return new Ze(Math.cos(t)*IC(e),-Math.sin(t)*T2(e))},tan:function(){let t=2*this.re,e=2*this.im,i=Math.cos(t)+IC(e);return new Ze(Math.sin(t)/i,T2(e)/i)},cot:function(){let t=2*this.re,e=2*this.im,i=Math.cos(t)-IC(e);return new Ze(-Math.sin(t)/i,T2(e)/i)},sec:function(){let t=this.re,e=this.im,i=.5*IC(2*e)+.5*Math.cos(2*t);return new Ze(Math.cos(t)*IC(e)/i,Math.sin(t)*T2(e)/i)},csc:function(){let t=this.re,e=this.im,i=.5*IC(2*e)-.5*Math.cos(2*t);return new Ze(Math.sin(t)*IC(e)/i,-Math.cos(t)*T2(e)/i)},asin:function(){let t=this.re,e=this.im,i=new Ze(e*e-t*t+1,-2*t*e).sqrt(),n=new Ze(i.re-e,i.im+t).log();return new Ze(n.im,-n.re)},acos:function(){let t=this.re,e=this.im,i=new Ze(e*e-t*t+1,-2*t*e).sqrt(),n=new Ze(i.re-e,i.im+t).log();return new Ze(Math.PI/2-n.im,n.re)},atan:function(){let t=this.re,e=this.im;if(t===0){if(e===1)return new Ze(0,1/0);if(e===-1)return new Ze(0,-1/0)}let i=t*t+(1-e)*(1-e),n=new Ze((1-e*e-t*t)/i,-2*t/i).log();return new Ze(-.5*n.im,.5*n.re)},acot:function(){let t=this.re,e=this.im;if(e===0)return new Ze(Math.atan2(1,t),0);let i=t*t+e*e;return i!==0?new Ze(t/i,-e/i).atan():new Ze(t!==0?t/0:0,e!==0?-e/0:0).atan()},asec:function(){let t=this.re,e=this.im;if(t===0&&e===0)return new Ze(0,1/0);let i=t*t+e*e;return i!==0?new Ze(t/i,-e/i).acos():new Ze(t!==0?t/0:0,e!==0?-e/0:0).acos()},acsc:function(){let t=this.re,e=this.im;if(t===0&&e===0)return new Ze(Math.PI/2,1/0);let i=t*t+e*e;return i!==0?new Ze(t/i,-e/i).asin():new Ze(t!==0?t/0:0,e!==0?-e/0:0).asin()},sinh:function(){let t=this.re,e=this.im;return new Ze(T2(t)*Math.cos(e),IC(t)*Math.sin(e))},cosh:function(){let t=this.re,e=this.im;return new Ze(IC(t)*Math.cos(e),T2(t)*Math.sin(e))},tanh:function(){let t=2*this.re,e=2*this.im,i=IC(t)+Math.cos(e);return new Ze(T2(t)/i,Math.sin(e)/i)},coth:function(){let t=2*this.re,e=2*this.im,i=IC(t)-Math.cos(e);return new Ze(T2(t)/i,-Math.sin(e)/i)},csch:function(){let t=this.re,e=this.im,i=Math.cos(2*e)-IC(2*t);return new Ze(-2*T2(t)*Math.cos(e)/i,2*IC(t)*Math.sin(e)/i)},sech:function(){let t=this.re,e=this.im,i=Math.cos(2*e)+IC(2*t);return new Ze(2*IC(t)*Math.cos(e)/i,-2*T2(t)*Math.sin(e)/i)},asinh:function(){let t=this.re,e=this.im;if(e===0){if(t===0)return new Ze(0,0);let o=Math.abs(t),s=Math.log(o+Math.sqrt(o*o+1));return new Ze(t<0?-s:s,0)}let i=t*t-e*e+1,n=2*t*e,r=new Ze(i,n).sqrt();return new Ze(t+r.re,e+r.im).log()},acosh:function(){let t=this.re,e=this.im;if(e===0){if(t>1)return new Ze(Math.log(t+Math.sqrt(t-1)*Math.sqrt(t+1)),0);if(t<-1){let r=Math.sqrt(t*t-1);return new Ze(Math.log(-t+r),Math.PI)}return new Ze(0,Math.acos(t))}let i=new Ze(t-1,e).sqrt(),n=new Ze(t+1,e).sqrt();return new Ze(t+i.re*n.re-i.im*n.im,e+i.re*n.im+i.im*n.re).log()},atanh:function(){let t=this.re,e=this.im;if(e===0){if(t===0)return new Ze(0,0);if(t===1)return new Ze(1/0,0);if(t===-1)return new Ze(-1/0,0);if(-1<t&&t<1)return new Ze(.5*Math.log((1+t)/(1-t)),0);if(t>1){let l=(t+1)/(t-1);return new Ze(.5*Math.log(l),-Math.PI/2)}let a=(1+t)/(1-t);return new Ze(.5*Math.log(-a),Math.PI/2)}let i=1-t,n=1+t,r=i*i+e*e;if(r===0)return new Ze(t!==-1?t/0:0,e!==0?e/0:0);let o=(n*i-e*e)/r,s=(e*i+n*e)/r;return new Ze(Sze(o,s)/2,Math.atan2(s,o)/2)},acoth:function(){let t=this.re,e=this.im;if(t===0&&e===0)return new Ze(0,Math.PI/2);let i=t*t+e*e;return i!==0?new Ze(t/i,-e/i).atanh():new Ze(t!==0?t/0:0,e!==0?-e/0:0).atanh()},acsch:function(){let t=this.re,e=this.im;if(e===0){if(t===0)return new Ze(1/0,0);let n=1/t;return new Ze(Math.log(n+Math.sqrt(n*n+1)),0)}let i=t*t+e*e;return i!==0?new Ze(t/i,-e/i).asinh():new Ze(t!==0?t/0:0,e!==0?-e/0:0).asinh()},asech:function(){let t=this.re,e=this.im;if(this.isZero())return Ze.INFINITY;let i=t*t+e*e;return i!==0?new Ze(t/i,-e/i).acosh():new Ze(t!==0?t/0:0,e!==0?-e/0:0).acosh()},inverse:function(){if(this.isZero())return Ze.INFINITY;if(this.isInfinite())return Ze.ZERO;let t=this.re,e=this.im,i=t*t+e*e;return new Ze(t/i,-e/i)},conjugate:function(){return new Ze(this.re,-this.im)},neg:function(){return new Ze(-this.re,-this.im)},ceil:function(t){return t=Math.pow(10,t||0),new Ze(Math.ceil(this.re*t)/t,Math.ceil(this.im*t)/t)},floor:function(t){return t=Math.pow(10,t||0),new Ze(Math.floor(this.re*t)/t,Math.floor(this.im*t)/t)},round:function(t){return t=Math.pow(10,t||0),new Ze(Math.round(this.re*t)/t,Math.round(this.im*t)/t)},equals:function(t,e){let i=UH(t,e);return Math.abs(i.re-this.re)<=Ze.EPSILON&&Math.abs(i.im-this.im)<=Ze.EPSILON},clone:function(){return new Ze(this.re,this.im)},toString:function(){let t=this.re,e=this.im,i="";return this.isNaN()?"NaN":this.isInfinite()?"Infinity":(Math.abs(t)<Ze.EPSILON&&(t=0),Math.abs(e)<Ze.EPSILON&&(e=0),e===0?i+t:(t!==0?(i+=t,i+=" ",e<0?(e=-e,i+="-"):i+="+",i+=" "):e<0&&(e=-e,i+="-"),e!==1&&(i+=e),i+"i"))},toVector:function(){return[this.re,this.im]},valueOf:function(){return this.im===0?this.re:null},isNaN:function(){return isNaN(this.re)||isNaN(this.im)},isZero:function(){return this.im===0&&this.re===0},isFinite:function(){return isFinite(this.re)&&isFinite(this.im)},isInfinite:function(){return!this.isFinite()}};Ze.ZERO=new Ze(0,0);Ze.ONE=new Ze(1,0);Ze.I=new Ze(0,1);Ze.PI=new Ze(Math.PI,0);Ze.E=new Ze(Math.E,0);Ze.INFINITY=new Ze(1/0,1/0);Ze.NAN=new Ze(NaN,NaN);Ze.EPSILON=1e-15;


var _q=[[1n,1n],[-1n,2n]];



var Zfe=[1n];




var UNt=new Map;












var k6i=[.6931471805599453,23190468138462996e-33];
var CB=2**-500,OW=2**510,z2=2**-510,Y6i=2**1021,_j=2**600,Goi=2**-600,V6i=2**-1e3,F6i=2**-1022,fG=Math.PI/2,D6i=350,X6i=["abs","sign","sqrt","log","pow","inverse","asin","acos","atan","atanh","asinh","acosh","acot","asec","acsc","acoth","acsch","asech","tan","cot","sec","csc","tanh","coth","sech","csch"],$Nt=Symbol.for("cortex-js.complex-scaling");








H6i();var x1e=7,N1e=[.9999999999998099,676.5203681218851,-1259.1392167224028,771.3234287776531,-176.6150291621406,12.507343278686905,-.13857109526572012,9984369578019572e-21,15056327351493116e-23];


var H7=22250738585072014e-324;








var ele=4*Math.LN2;























var L6i=Math.sqrt(3)/2;







var _6i=172,tBt=Math.sqrt(2*Math.PI),j6i=.5*Math.log(2*Math.PI);

var go=new Ze(NaN,NaN),_r=new Ze(1,0),Ta=new Ze(0,0);





var P6i=[1.6449340668482264,1.2020569031595942,1.0823232337111381,1.03692775514337,1.0173430619844492,1.008349277381923,1.0040773561979444,1.0020083928260821,1.000994575127818,1.0004941886041194,1.000246086553308,1.0001227133475785,1.0000612481350588,1.000030588236307,1.0000152822594086];

var $6i=.5,q6i=400;



var xfe=3e-13,koi=1e-12,t$i=80;












var rct=12,Doi=(()=>{let t=[0],e=1;for(let i=1;i<=rct;i++){e*=(2*i-1)*(2*i);let[n,r]=AA(2*i);t[i]=Number(n)/Number(r)/e}return t})(),oBt=[.6931471805599453,23190468138462996e-33],sBt=[1.5707963267948966,6123233995736766e-32],bUe=[6.283185307179586,24492935982947064e-32];






var sct=4;







var d$i=4,I$i=4,Rze=.5,zoi=2,yUe=4096,Koi=2048,wu=2**-53,Pke=1e-12,Loi=1,h$i=2,m$i=256,Eoi=16,ale=48,Mre=2**20;
var f$i=.25,C$i=265;
var Nfe=act(16),A$i=6;










var aBt=(()=>{let t=[0];for(let e=1;e<=14;e++){let[i,n]=AA(2*e);t[e]=Number(i)/Number(n)/(2*e)}return t})(),w$i=18;



var Uoi={m:Ta,e:0};








var B$i=400;
var M$i=100,Qke=1e4;



var R$i=60;

var esi=Math.sqrt(Math.PI);





var tsi=8;



var K$i=200,L$i=Math.log(1e-20);
var E$i=170;



var osi=1e-24;


var J$i=6,_$i=48,j$i=4096;



var ssi=20;













var P$i=400,cBt=1e3,U$i=1e4,Q$i=1e6,$$i=1e6,q$i=.7;
var dBt=1e-7,eqi=.92,tqi=.99;













var CBt=new Map,dsi=1e5;





var Isi=1024,uqi=640;



var dqi=.7,Iqi=224;


var pqi=4e4;

var XX=null;

var Rre="314159265358979323846264338327950288419716939937510582097494459230781640628620899862803482534211706798214808651328230664709384460955058223172535940812848111745028410270193852110555964462294895493038196442881097566593344612847564823378678316527120190914564856692346034861045432664821339360726024914127372458700660631558817488152092096282925409171536436789259036001133053054882046652138414695194151160943305727036575959195309218611738193261179310511854807446237996274956735188575272489122793818301194912983367336244065664308602139494639522473719070217986094370277053921717629317675238467481846766940513200056812714526356082778577134275778960917363717872146844090122495343014654958537105079227968925892354201995611212902196086403441815981362977477130996051870721134999999837297804995105973173281609631859502445945534690830264252230825334468503526193118817101000313783875288658753320838142061717766914730359825349042875546873115956286388235378759375195778185778053217122680661300192787661119590921642019893809525720106548586327886593615338182796823030195203530185296899577362259941389124972177528347913151557485724245415069595082953311686172785588907509838175463746493931925506040092770167113900984882401285836160356370766010471018194295559619894676783744944825537977472684710404753464620804668425906949129331367702898915210475216205696602405803815019351125338243003558764024749647326391419927260426992279678235478163600934172164121992458631503028618297455570674983850549458858692699569092721079750930295532116534498720275596023648066549911988183479775356636980742654252786255181841757467289097777279380008164706001614524919217321721477235014144197356854816136115735255213347574184946843852332390739414333454776241686251898356948556209921922218427255025425688767179049460165346680498862723279178608578438382796797668145410095388378636095068006422512520511739298489608412848862694560424196528502221066118630674427862203919494504712371378696095636437191728746776465757396241389086583264599581339047802759009946576407895126946839835259570982582262052248940772671947826848260147699090264013639443745530506820349625245174939965143142980919065925093722169646151570985838741059788595977297549893016175392846813826868386894277415599185592524595395943104997252468084598727364469584865383673622262609912460805124388439045124413654976278079771569143599770012961608944169486855584840635",$ke=Math.log10(2),ABt="693147180559945309417232121458176568075500134360255254120680009493393621969694715605863326996418687542001481020570685733685520235758130557032670751635075961930727570828371435190307038623891673471123350115364497955239120475172681574932065155524734139525882950453007095326366642654104239157814952043740430385500801944170641671518644712839968171784546957026271631064546150257207402481637773389638550695260668341137273873722928956493547025762652098859693201965058554764703306793654432547632744951250406069438147104689946506220167720424524529612687946546193165174681392672504103802546259656869144192871608293803172714367782654877566485085674077648451464439940461422603193096735402574446070308096085047486638523138181676751438667476647890881437141985494231519973548803751658612753529166100071053558249879414729509293113897155998205654392871700072180857610252368892132449713893203784393530887748259701715591070882368362758984258918535302436342143670611892367891923723146723217205340164925687274778234453534764811494186423867767744060695626573796008670762571991847340226514628379048830620330611446300737194890027436439650025809365194430411911506080948793067865158870900605203468429736193841289652556539686022194122924207574321757489097706752687115817051137009158942665478595964890653058460258668382940022833005382074005677053046787001841624044188332327983863490015631218895606505531512721993983320307514084260914790012651682434438935724727882054862715527418772430024897945401961872339808608316648114909306675193393128904316413706813977764981769748689038877899912965036192707108892641052309247839173735012298424204995689359922066022046549415106139187885744245577510206837030866619480896412186807790208181588580001688115973056186676199187395200766719214592236720602539595436541655311295175989940056000366513567569051245926825743946483168332624901803824240824231452306140963805700702551387702681785163069025513703234053802145019015374029509942262995779647427138157363801729873940704242179972266962979939312706935747240493386530879758721699645129446491883771156701678598804981838896784134938314014073166472765327635919233511233389338709513209059272185471328975470797891384445466676192702885533423429899321803769154973340267546758873236778342916191810430116091695265547859732891763545556742863877463987101912431754255888301206779210280341206879759143081283307230300883494705792496591005860012341561757413272465943",Aqi=13591409n,bqi=545140134n,yqi=10939058860032000n,vqi=47.11;






var HX=null;

var Nqi=192;




var kze=NaN,ne=class Wn{static precision=50;static ZERO=Object.freeze(Object.assign(Object.create(Wn.prototype),{_digits:1,significand:0n,exponent:0}));static ONE=Object.freeze(Object.assign(Object.create(Wn.prototype),{_digits:1,significand:1n,exponent:0}));static TWO=Object.freeze(Object.assign(Object.create(Wn.prototype),{_digits:1,significand:2n,exponent:0}));static NEGATIVE_ONE=Object.freeze(Object.assign(Object.create(Wn.prototype),{_digits:1,significand:-1n,exponent:0}));static HALF=Object.freeze(Object.assign(Object.create(Wn.prototype),{_digits:1,significand:5n,exponent:-1}));static NAN=Object.freeze(Object.assign(Object.create(Wn.prototype),{_digits:1,significand:0n,exponent:NaN}));static POSITIVE_INFINITY=Object.freeze(Object.assign(Object.create(Wn.prototype),{_digits:1,significand:1n,exponent:1/0}));static NEGATIVE_INFINITY=Object.freeze(Object.assign(Object.create(Wn.prototype),{_digits:1,significand:-1n,exponent:1/0}));static _piFullPrecision=null;static _piCache=null;static _piCachePrecision=0;static _piComputed=null;static _piComputedDigits=0;static _eulerGammaCache=null;static _eulerGammaCachePrecision=0;static get PI(){return Wn.pi(Wn.precision)}static pi(e=Wn.precision){if(Wn._piCache!==null&&Wn._piCachePrecision===e)return Wn._piCache;let i=e+4,n;if(i+1<=Rre.length)Wn._piFullPrecision===null&&(Wn._piFullPrecision=new Wn(Rre[0]+"."+Rre.slice(1))),n=Wn._piFullPrecision.toPrecision(i);else if(Wn._piComputed!==null&&Wn._piComputedDigits>=i+4)n=Wn._piComputed.toPrecision(i);else{let r=i+4,o=ta(wqi(r),-r);Wn._piComputed=o,Wn._piComputedDigits=r,n=o.toPrecision(i)}return Wn._piCache=n,Wn._piCachePrecision=e,n}static get EULER_GAMMA(){return Wn.eulerGamma(Wn.precision)}static eulerGamma(e=Wn.precision){if(Wn._eulerGammaCache!==null&&Wn._eulerGammaCachePrecision>=e)return Wn._eulerGammaCache.toPrecision(e);let i=Fqi(e);return Wn._eulerGammaCache=i,Wn._eulerGammaCachePrecision=e,i}significand;exponent;_digits;_digitCount(){return this._digits??(this._digits=ZR(this.significand))}constructor(e){if(e instanceof Wn){this.significand=e.significand,this.exponent=e.exponent;return}if(typeof e=="bigint"){[this.significand,this.exponent]=qke(e,0);return}if(typeof e=="number"){[this.significand,this.exponent]=Xqi(e);return}[this.significand,this.exponent]=Csi(e)}isNaN(){return Number.isNaN(this.exponent)}isZero(){return this.exponent===0&&this.significand===0n}isFinite(){return Number.isFinite(this.exponent)}isInteger(){return this.isFinite()&&this.exponent>=0}isPositive(){return this.significand>0n}isNegative(){return this.significand<0n}cmp(e){if(typeof e=="number"){if(Number.isNaN(e))return kze;let I=this.exponent;if(Number.isNaN(I))return kze;if(e===0)return this.significand===0n?0:this.significand>0n?1:-1;if(!Number.isFinite(I))return e===1/0?this.significand>0n?0:-1:e===-1/0?this.significand<0n?0:1:this.significand>0n?1:-1;if(this.significand===0n)return e>0?-1:1;if(e===1/0)return-1;if(e===-1/0)return 1;if(this.significand>0n!=e>0)return this.significand>0n?1:-1;if(Number.isInteger(e)&&I>=0&&I<=15){let h=this.significand*ro(I),m=BigInt(e);return h<m?-1:h>m?1:0}e=new Wn(e)}let i=this.exponent,n=e.exponent,r=this.significand,o=e.significand;if(i!==i||n!==n)return kze;if(!Number.isFinite(i)||!Number.isFinite(n))return!Number.isFinite(i)&&!Number.isFinite(n)?r===o?0:r>o?1:-1:Number.isFinite(i)?o>0n?-1:1:r>0n?1:-1;if(r===0n)return o===0n?0:o>0n?-1:1;if(o===0n)return r>0n?1:-1;if(r>0n&&o<0n)return 1;if(r<0n&&o>0n)return-1;if(i===n)return r<o?-1:r>o?1:0;let s=this._digitCount(),a=e._digitCount(),l=s+i,g=a+n;if(l!==g){let I=r>0n?1:-1;return l>g?I:-I}let u=r,c=o,d=Math.abs(i-n);if(d>1e3){let I=s,h=a,m=Math.max(I,h)+1;I<m&&(u=u*ro(m-I)),h<m&&(c=c*ro(m-h))}else i<n?c=c*ro(d):u=u*ro(d);return u<c?-1:u>c?1:0}eq(e){return typeof e=="number"?e===0?this.significand===0n&&this.exponent===0:e===1?this.significand===1n&&this.exponent===0:e===-1?this.significand===-1n&&this.exponent===0:Number.isInteger(e)&&Number.isFinite(this.exponent)&&this.exponent>=0&&this.exponent<=15?this.significand*ro(this.exponent)===BigInt(e):this.cmp(e)===0:this.significand===e.significand&&this.exponent===e.exponent}lt(e){return this.cmp(e)===-1}lte(e){let i=this.cmp(e);return i===-1||i===0}gt(e){return this.cmp(e)===1}gte(e){let i=this.cmp(e);return i===1||i===0}add(e,i){typeof e=="number"&&(e=new Wn(e));let n=this.exponent,r=e.exponent;if(Number.isFinite(n)&&Number.isFinite(r))return e.significand===0n?this:this.significand===0n?e:n===r?ta(this.significand+e.significand,n):(i??=Wn.precision,Yze(this,e,yBt(i),y2e(i)));if(n!==n||r!==r)return Wn.NAN;let o=!Number.isFinite(n),s=!Number.isFinite(r);return o&&s?this.significand!==e.significand?Wn.NAN:this.significand>0n?Wn.POSITIVE_INFINITY:Wn.NEGATIVE_INFINITY:o?this.significand>0n?Wn.POSITIVE_INFINITY:Wn.NEGATIVE_INFINITY:e.significand>0n?Wn.POSITIVE_INFINITY:Wn.NEGATIVE_INFINITY}sub(e,i){typeof e=="number"&&(e=new Wn(e));let n=this.exponent,r=e.exponent;if(Number.isFinite(n)&&Number.isFinite(r))return e.significand===0n?this:this.significand===0n?e.neg():n===r?ta(this.significand-e.significand,n):(i??=Wn.precision,Yze(this,e.neg(),yBt(i),y2e(i)));if(n!==n||r!==r)return Wn.NAN;let o=!Number.isFinite(n),s=!Number.isFinite(r);return o&&s?this.significand===e.significand?Wn.NAN:this.significand>0n?Wn.POSITIVE_INFINITY:Wn.NEGATIVE_INFINITY:o?this.significand>0n?Wn.POSITIVE_INFINITY:Wn.NEGATIVE_INFINITY:e.significand>0n?Wn.NEGATIVE_INFINITY:Wn.POSITIVE_INFINITY}addBounded(e,i=Wn.precision){return typeof e=="number"&&(e=new Wn(e)),!Number.isFinite(this.exponent)||!Number.isFinite(e.exponent)||this.significand===0n||e.significand===0n||this.exponent===e.exponent?this.add(e,i):Yze(this,e,y2e(i))}subBounded(e,i=Wn.precision){return typeof e=="number"&&(e=new Wn(e)),this.addBounded(e.neg(),i)}mul(e){typeof e=="number"&&(e=new Wn(e));let i=this.exponent,n=e.exponent;if(Number.isFinite(i)&&Number.isFinite(n))return ta(this.significand*e.significand,i+n);if(i!==i||n!==n||this.significand===0n||e.significand===0n)return Wn.NAN;let r=this.significand>0n?1n:-1n,o=e.significand>0n?1n:-1n;return r*o>0n?Wn.POSITIVE_INFINITY:Wn.NEGATIVE_INFINITY}_mulToPrecision(e,i){typeof e=="number"&&(e=new Wn(e));let n=this.exponent,r=e.exponent,o=this.significand,s=e.significand;if(o!==0n&&s!==0n&&Number.isFinite(n)&&Number.isFinite(r)){let a=o*s,l=n+r,g=this._digitCount()+e._digitCount()-1,u=(a<0n?-a:a)>=ro(g)?g+1:g;return u<=i?ta(a,l):vBt(a,l).roundToPrecKnownDigits(i,u)}return this.mul(e).toPrecision(i)}mulBounded(e,i=Wn.precision){return this._mulToPrecision(e,bBt(i))}roundToProductBound(e=Wn.precision){return this.toPrecision(bBt(e))}neg(){let e=this.significand;return e===0n?this:Number.isFinite(this.exponent)?ta(-e,this.exponent):e>0n?Wn.NEGATIVE_INFINITY:Wn.POSITIVE_INFINITY}abs(){return this.significand>=0n?this:Number.isFinite(this.exponent)?ta(-this.significand,this.exponent):Wn.POSITIVE_INFINITY}floor(){let e=this.exponent;if(e>=0)return this;if(!Number.isFinite(e))return this;let[i,n]=Sfe(this);return ta(n<0n?i-1n:i,0)}ceil(){let e=this.exponent;if(e>=0)return this;if(!Number.isFinite(e))return this;let[i,n]=Sfe(this);return ta(n>0n?i+1n:i,0)}round(){let e=this.exponent;if(e>=0)return this;if(!Number.isFinite(e))return this;let[i,n,r]=Sfe(this);return r===void 0?ta(0n,0):(n<0n?-2n*n:2n*n)<r?ta(i,0):ta(this.significand<0n?i-1n:i+1n,0)}trunc(){let e=this.exponent;return e>=0?this:Number.isFinite(e)?ta(Sfe(this)[0],0):this}div(e,i=Wn.precision){typeof e=="number"&&(e=new Wn(e));let n=this.exponent,r=e.exponent,o=this.significand,s=e.significand;if(Number.isFinite(n)&&Number.isFinite(r)){if(s===0n)return o===0n?Wn.NAN:o>0n?Wn.POSITIVE_INFINITY:Wn.NEGATIVE_INFINITY;if(o===0n)return ta(0n,0);let g=10,u=this._digitCount(),c=e._digitCount(),d=i+g+Math.max(0,c-u),I=ro(d),h=o*I/s,m=n-r-d,p=h<0n?-h:h,f=u+d-c,C=p>=ro(f)?f+1:f;return vBt(h,m).roundToPrecKnownDigits(i,C)}if(n!==n||r!==r)return Wn.NAN;let a=!Number.isFinite(n),l=!Number.isFinite(r);if(a&&l)return Wn.NAN;if(a){let g=o>0n?1n:-1n,u=s>0n?1n:s<0n?-1n:1n;return g*u>0n?Wn.POSITIVE_INFINITY:Wn.NEGATIVE_INFINITY}return ta(0n,0)}inv(e=Wn.precision){return ta(1n,0).div(this,e)}divToward(e,i,n=Wn.precision){typeof e=="number"&&(e=new Wn(e));let r=this.exponent,o=e.exponent,s=this.significand,a=e.significand;if(!Number.isFinite(r)||!Number.isFinite(o)||a===0n||s===0n)return this.div(e,n);let l=s<0n!=a<0n,g=s<0n?-s:s,u=a<0n?-a:a,c=n+10+Math.max(0,e._digitCount()-this._digitCount()),d=g*ro(c),I=d/u,h=d%u!==0n,m=r-o-c,p=this._digitCount()+c-e._digitCount(),f=I>=ro(p)?p+1:p,C=l?i==="floor":i==="ceiling",[A,b]=Fze(I,h,m,n,C,f);return ta(l?-A:A,b)}sqrtToward(e,i=Wn.precision){if(this.significand===0n)return this.exponent!==this.exponent?this:Wn.ZERO;if(!Number.isFinite(this.exponent))return this.significand>0n?Wn.POSITIVE_INFINITY:Wn.NAN;if(this.significand<0n)return Wn.NAN;let n=4,r=this.significand,o=this.exponent,s=o+this._digitCount()-1,a=Math.floor(s/2),l=i+n-a;o+2*l<0&&(l=Math.ceil(-o/2)+1);let g=o+2*l,u=g>=0?r*ro(g):r/ro(-g),c=H6(u),d=c*c!==u,[I,h]=Fze(c,d,-l,i,e==="ceiling");return ta(I,h)}mod(e){typeof e=="number"&&(e=new Wn(e));let i=this.exponent,n=e.exponent;if(Number.isFinite(i)&&Number.isFinite(n)){if(e.significand===0n)return Wn.NAN;if(this.significand===0n)return ta(0n,0);let r=i-n,o=r>=0?this.significand*ro(r):this.significand,s=r>=0?e.significand:e.significand*ro(-r);return ta(o%s,Math.min(i,n))}return i!==i||n!==n||!Number.isFinite(i)?Wn.NAN:new Wn(this)}pow(e,i=Wn.precision){if(typeof e=="number"&&(e=new Wn(e)),this.isNaN()||e.isNaN()||!e.isFinite())return Wn.NAN;if(e.isInteger()){let o=e.toBigInt();if(o===0n)return ta(1n,0);if(!this.isFinite())return o>0n?this.significand<0n&&o%2n!==0n?Wn.NEGATIVE_INFINITY:Wn.POSITIVE_INFINITY:ta(0n,0);if(this.isZero())return o>0n?ta(0n,0):Wn.POSITIVE_INFINITY;if(o<0n)return this.pow(e.neg(),i).inv(i);let s=this.significand<0n?-this.significand:this.significand,a=this._digitCount(),l=a>15?a-15:0,g=l>0?Number(s/10n**BigInt(l)):Number(s),u=Math.log10(g)+l+this.exponent,c=Number(o)*u;if(c>9e15)return this.significand<0n&&o%2n!==0n?Wn.NEGATIVE_INFINITY:Wn.POSITIVE_INFINITY;if(c<-9e15)return ta(0n,0);let d=o.toString(2).length,I=Math.min(2*d+5,100),h=i+I,m=ta(1n,0),p=this,f=o;for(;f>0n;)f&1n&&(m=m._mulToPrecision(p,h)),f>>=1n,f>0n&&(p=p._mulToPrecision(p,h));return m.toPrecision(i)}if(!this.isFinite())return this.significand<0n?Wn.NAN:e.significand>0n?Wn.POSITIVE_INFINITY:Wn.ZERO;if(this.isZero())return e.significand>0n?Wn.ZERO:Wn.POSITIVE_INFINITY;if(this.significand<0n)return Wn.NAN;let n=this._digitCount(),r=this.exponent+n-1;if(e.exponent===-1&&e.significand%5n===0n){let o=Number(e.significand/5n),s=Math.abs(o);if(Math.abs(this.exponent*s)<8e15&&(Math.abs(r)+1)*s<8e15){let a=BigInt(s),l=o<0;if(n*s<=Math.max(1024,4*i))return Vze(this.significand**a,this.exponent*s,l,i);if(n<=i&&this.exponent<0&&(r===-1||r===0)&&Dqi(this,a)){let u=fsi(GUe(this,e,r,i+6),i);if(u!==void 0)return u}let g=16+Math.ceil(Math.log10(s));for(let u=i+g;;u*=2){let c=ZBt(this,a,u,"floor"),d=ZBt(this,a,u,"ceiling"),I=Vze(c.significand,c.exponent,l,i),h=Vze(d.significand,d.exponent,l,i);if(I.eq(h))return I}}}return Yqi(this,e,r,i)}toNumber(){if(!Number.isFinite(this.exponent))return this.exponent!==this.exponent?NaN:this.significand>0n?1/0:-1/0;if(this.significand===0n)return 0;if(this.exponent===0)return Number(this.significand);let e=this._digitCount(),i=e+this.exponent-1;return e>40&&i>-300&&i<300?Hqi(this.significand,this.exponent,i):Number(this.toString())}toString(){if(!Number.isFinite(this.exponent))return this.exponent!==this.exponent?"NaN":this.significand>0n?"Infinity":"-Infinity";if(this.significand===0n)return"0";let e=this.significand<0n,i=(e?-this.significand:this.significand).toString(),n=i.length,r=n+this.exponent-1,o=e?"-":"";if(r>20||r<-6){let l=n===1?i:i[0]+"."+i.slice(1),g=r>=0?"+":"";return`${o}${l}e${g}${r}`}if(this.exponent>=0)return o+i+"0".repeat(this.exponent);let s=-this.exponent;if(s<n){let l=i.slice(0,n-s),g=i.slice(n-s);return`${o}${l}.${g}`}let a=s-n;return`${o}0.${"0".repeat(a)}${i}`}toFixed(e){let i=e??0;if(!Number.isFinite(this.exponent))return this.exponent!==this.exponent?"NaN":this.significand>0n?"Infinity":"-Infinity";let n=this.significand<0n,r=n?-this.significand:this.significand,o=this.exponent+i,s,a;if(o>=0)a=r===0n,s=a?"0":r.toString()+"0".repeat(o);else{let c=ro(-o),d=r/c,I=r%c,h=c/2n,m;I>h?m=d+1n:I<h||c%2n!==0n||d%2n===0n?m=d:m=d+1n,a=m===0n,s=m.toString()}let l=n&&!a?"-":"";if(i===0)return`${l}${s}`;if(s.length<=i){let c=s.padStart(i,"0");return`${l}0.${c}`}let g=s.slice(0,s.length-i),u=s.slice(s.length-i);return`${l}${g}.${u}`}toPrecision(e){if(this.significand===0n||!Number.isFinite(this.exponent))return this;let i=this._digitCount();return i<=e?this:this.roundToPrecKnownDigits(e,i)}roundToPrecKnownDigits(e,i){let n=this.significand<0n?-this.significand:this.significand,r=i-e,o=ro(r),s=n/o,a=n-s*o,l=o/2n;(a>l||a===l&&s%2n!==0n)&&(s+=1n);let g=this.significand<0n?-s:s;return ta(g,this.exponent+r)}toPrecisionToward(e,i){if(this.significand===0n||!Number.isFinite(this.exponent))return this;let n=this._digitCount();if(n<=e)return this;let r=this.significand<0n,[o,s]=Fze(r?-this.significand:this.significand,!1,this.exponent,e,i==="ceiling"!==r,n);return ta(r?-o:o,s)}toBigInt(){if(!Number.isFinite(this.exponent))throw this.exponent!==this.exponent?new RangeError("Cannot convert NaN to BigInt"):new RangeError("Cannot convert Infinity to BigInt");if(this.exponent>=0)return this.significand*ro(this.exponent);let e=ro(-this.exponent);return this.significand/e}},Rqi=8,Pq=[];
















var wBt=1000n;



var Tqi=Math.log2(10),Asi=Math.log10(2),zqi=16,Kqi=1e6;



var Lqi=5,xBt=BigInt(Number.MAX_SAFE_INTEGER),TX=null;
ne.prototype.sqrt=function(t=ne.precision){if(this.isNaN())return ne.NAN;if(this.isZero())return ne.ZERO;if(!this.isFinite())return this.significand>0n?ne.POSITIVE_INFINITY:ne.NAN;if(this.significand<0n)return ne.NAN;let e=t+10,i=s0(this),n=Math.floor(i/2),r=ta(this.significand,this.exponent-2*n),[o,s]=iE(r,e),a=Ict(o,s),l=t0(a,s,t);return ta(l.significand,l.exponent+n)};ne.prototype.cbrt=function(t=ne.precision){if(this.isNaN())return ne.NAN;if(this.isZero())return ne.ZERO;if(!this.isFinite())return this.significand>0n?ne.POSITIVE_INFINITY:ne.NEGATIVE_INFINITY;if(this.significand<0n)return this.neg().cbrt(t).neg();let e=t+10,i=s0(this),n=Math.floor(i/3),r=ta(this.significand,this.exponent-3*n),[o,s]=iE(r,e),a=o<<BigInt(2*s),l,g=r.toNumber();if(s<=1e3&&Number.isFinite(g)&&g>0){let d=Number(1n<<BigInt(s)),I=Math.cbrt(g);Number.isFinite(I)&&I>0?(l=BigInt(Math.floor(I*d)),l===0n&&(l=1n)):l=NBt(a)}else l=NBt(a);let u;do{u=l;let d=l*l;if(d===0n){l=1n;break}l=(2n*l+a/d)/3n}while(rx(l-u)>1n);{let d=(2n*l+a/(l*l))/3n,I=rx(l*l*l-a);rx(d*d*d-a)<I&&(l=d)}let c=t0(l,s,t);return ta(c.significand,c.exponent+n)};ne.sqrt=function(t,e){return t.sqrt(e)};ne.cbrt=function(t,e){return t.cbrt(e)};ne.prototype.exp=function(t=ne.precision){if(this.isNaN())return ne.NAN;if(!this.isFinite())return this.significand>0n?ne.POSITIVE_INFINITY:ne.ZERO;if(this.isZero())return ne.ONE;if(s0(this)>=17)return this.significand>0n?ne.POSITIVE_INFINITY:ne.ZERO;let e=Math.max(0,this.exponent+this._digitCount()),i=t+20+e,[n,r]=iE(this,i),o=bsi(r),s=n/o,a=n-s*o;if(a<0n&&(s-=1n,a+=o),s>xBt||s<-xBt)return s>0n?ne.POSITIVE_INFINITY:ne.ZERO;let l=t0(hsi(a,r),r,t),g=l.exponent+Number(s);return Number.isSafeInteger(g)?ta(l.significand,g):s>0n?ne.POSITIVE_INFINITY:ne.ZERO};ne.prototype.ln=function(t=ne.precision){if(this.isNaN())return ne.NAN;if(!this.isFinite())return this.significand>0n?ne.POSITIVE_INFINITY:ne.NAN;if(this.isZero())return ne.NEGATIVE_INFINITY;if(this.significand<0n)return ne.NAN;if(this.eq(1))return ne.ZERO;let e=this.significand,i=this._digitCount(),n=this.exponent+i-1,r=ta(e,-(i-1)),o=Math.abs(n).toString().length,s=0;if(n===0||n===-1){let d=this.sub(ne.ONE,t);if(!d.isZero()){let I=s0(d);I<0&&(s=-I)}}let a=t+20+o+s,[l,g]=iE(r,a),u=bsi(g),c=pct(l,g)+BigInt(n)*u;return t0(c,g,t)};ne.prototype.log=function(t,e=ne.precision){let i=t instanceof ne?t:new ne(t),n=e+10;return this.ln(n).div(i.ln(n),n).toPrecision(e)};ne.exp=function(t,e){return t.exp(e)};ne.ln=function(t,e){return t.ln(e)};ne.log10=function(t,e){return t.log(10,e)};ne.log2=function(t,e){return t.log(2,e)};

ne.prototype.sin=function(t=ne.precision){if(this.isNaN()||!this.isFinite())return ne.NAN;if(this.isZero())return ne.ZERO;let e=s0(this);if(e<0&&-2*e>=t+4)return this.toPrecision(t);let i=eYe(this,e,t,"sin");if(!i)return ne.NAN;let[n,,r]=i;return t0(n,r,t)};ne.prototype.cos=function(t=ne.precision){if(this.isNaN()||!this.isFinite())return ne.NAN;if(this.isZero())return ne.ONE;let e=eYe(this,s0(this),t,"cos");if(!e)return ne.NAN;let[,i,n]=e;return t0(i,n,t)};ne.prototype.tan=function(t=ne.precision){if(this.isNaN()||!this.isFinite())return ne.NAN;if(this.isZero())return ne.ZERO;let e=s0(this);if(e<0&&-2*e>=t+4)return this.toPrecision(t);let i=eYe(this,e,t,"both");if(!i)return ne.NAN;let[n,r,o]=i,s=(n<<BigInt(o))/r;return t0(s,o,t)};ne.prototype.atan=function(t=ne.precision){if(this.isNaN())return ne.NAN;if(this.isZero())return ne.ZERO;if(!this.isFinite()){let s=ne.pi(t).div(ne.TWO,t);return this.significand>0n?s:s.neg()}let e=s0(this);if(e<0&&-2*e>=t+4)return this.toPrecision(t);let i=t+15+(e<0?-e:0),[n,r]=iE(this,i),o=V1e(n,r);return t0(o,r,t)};ne.prototype.asin=function(t=ne.precision){if(this.isNaN()||!this.isFinite())return ne.NAN;if(this.isZero())return ne.ZERO;let e=this.abs(),i=ne.ONE;if(e.gt(i))return ne.NAN;if(e.eq(i)){let I=ne.pi(t+10).div(ne.TWO,t);return this.significand>0n?I:I.neg()}let n=s0(this);if(n<0&&-2*n>=t+4)return this.toPrecision(t);let r=t+20+(n<0?-n:0),[o,s]=iE(this,r),a=1n<<BigInt(s),l=lqi(o,o,s),g=a-l;if(g<a>>16n){let I=t+10,h=ne.pi(I).div(ne.TWO,I).sub(e.acos(I),I).toPrecision(t);return this.significand>0n?h:h.neg()}let u=Ict(g,s),c=gqi(o,u,s),d=V1e(c,s);return t0(d,s,t)};ne.prototype.acos=function(t=ne.precision){if(this.isNaN()||!this.isFinite()||this.abs().gt(ne.ONE))return ne.NAN;if(this.eq(1))return ne.ZERO;if(this.eq(-1))return ne.pi(t);let e=t+10,i=ne.TWO;if(this.significand>=0n){let r=ne.ONE.sub(this,e)._mulToPrecision(ne.HALF,e).sqrt(e);return i._mulToPrecision(r.asin(e),t)}let n=ne.ONE.add(this,e)._mulToPrecision(ne.HALF,e).sqrt(e);return ne.pi(e).sub(i.mul(n.asin(e)),e).toPrecision(t)};ne.sin=function(t,e){return t.sin(e)};ne.cos=function(t,e){return t.cos(e)};ne.tan=function(t,e){return t.tan(e)};ne.asin=function(t,e){return t.asin(e)};ne.acos=function(t,e){return t.acos(e)};ne.atan=function(t,e){return t.atan(e)};ne.atan2=function(t,e,i=ne.precision){let n=t instanceof ne?t:new ne(t);if(n.isNaN()||e.isNaN())return ne.NAN;let r=ne.pi(i),o=r.div(ne.TWO,i);if(e.isZero())return n.isZero()?ne.ZERO:n.significand>0n?o:o.neg();let s=n.div(e,i);return e.significand>0n?s.atan(i):n.significand>=0n?s.atan(i).add(r,i):s.atan(i).sub(r,i)};ne.prototype.sinh=function(t=ne.precision){if(this.isNaN())return ne.NAN;if(this.isZero())return ne.ZERO;if(!this.isFinite())return this.significand>0n?ne.POSITIVE_INFINITY:ne.NEGATIVE_INFINITY;let e=s0(this);if(e<0){if(-2*e>=t+4)return this.toPrecision(t);let r=t-e+5,o=this.exp(r);return o.sub(o.inv(r),r)._mulToPrecision(ne.HALF,t)}if(Math.abs(this.toNumber())>1.16*(t+3)){let r=this.abs().exp(t).div(ne.TWO,t);return this.significand>0n?r:r.neg()}let i=this.exp(t),n=i.inv(t);return i.sub(n,t).div(ne.TWO,t)};ne.prototype.cosh=function(t=ne.precision){if(this.isNaN())return ne.NAN;if(this.isZero())return ne.ONE;if(!this.isFinite())return ne.POSITIVE_INFINITY;if(Math.abs(this.toNumber())>1.16*(t+3))return this.abs().exp(t).div(ne.TWO,t);let e=this.exp(t),i=e.inv(t);return e.add(i,t).div(ne.TWO,t)};ne.prototype.tanh=function(t=ne.precision){if(this.isNaN())return ne.NAN;if(this.isZero())return ne.ZERO;if(!this.isFinite())return this.significand>0n?ne.ONE:ne.NEGATIVE_ONE;let e=s0(this);if(e<0){if(-2*e>=t+4)return this.toPrecision(t);let n=t-e+5,r=this.mul(ne.TWO).exp(n);return r.sub(ne.ONE,n).div(r.add(ne.ONE,n),n).toPrecision(t)}if(Math.abs(this.toNumber())>1.16*(t+3))return this.significand>0n?ne.ONE:ne.NEGATIVE_ONE;let i=this.mul(ne.TWO).exp(t);return i.sub(ne.ONE,t).div(i.add(ne.ONE,t),t)};ne.sinh=function(t,e){return t.sinh(e)};ne.cosh=function(t,e){return t.cosh(e)};ne.tanh=function(t,e){return t.tanh(e)};ne.prototype.expm1=function(t=ne.precision){if(this.isNaN())return ne.NAN;if(!this.isFinite())return this.significand>0n?ne.POSITIVE_INFINITY:ne.NEGATIVE_ONE;if(this.isZero())return ne.ZERO;let e=s0(this);if(e<0&&-e>=t+2)return this.toPrecision(t);if(e<0){let i=t-e+5;return this.exp(i).sub(ne.ONE,i).toPrecision(t)}return this.exp(t).sub(ne.ONE,t)};ne.prototype.log1p=function(t=ne.precision){if(this.isNaN())return ne.NAN;if(!this.isFinite())return this.significand>0n?ne.POSITIVE_INFINITY:ne.NAN;if(this.isZero())return ne.ZERO;let e=ne.ONE.add(this,t);if(e.isZero())return ne.NEGATIVE_INFINITY;if(e.significand<0n)return ne.NAN;let i=s0(this);if(i<0&&-i>=t+2)return this.toPrecision(t);if(i<0){let n=t-i+5;return ne.ONE.add(this,n).ln(n).toPrecision(t)}return ne.ONE.add(this,t).ln(t)};ne.prototype.asinh=function(t=ne.precision){if(this.isNaN())return ne.NAN;if(this.isZero())return ne.ZERO;if(!this.isFinite())return this.significand>0n?ne.POSITIVE_INFINITY:ne.NEGATIVE_INFINITY;let e=this.significand<0n,i=this.abs(),n=s0(this);if(n<0&&-2*n>=t+4)return this.toPrecision(t);let r=s=>i.add(i.mul(i).add(ne.ONE,s).sqrt(s),s).ln(s),o;return n<0?o=r(t-n+5).toPrecision(t):o=r(t),e?o.neg():o};ne.prototype.acosh=function(t=ne.precision){if(this.isNaN())return ne.NAN;if(!this.isFinite())return this.significand>0n?ne.POSITIVE_INFINITY:ne.NAN;if(this.lt(ne.ONE))return ne.NAN;if(this.eq(1))return ne.ZERO;let e=this.sub(ne.ONE,t).div(ne.TWO,t).sqrt(t);return ne.TWO.mul(e.asinh(t))};ne.prototype.atanh=function(t=ne.precision){if(this.isNaN()||!this.isFinite())return ne.NAN;if(this.isZero())return ne.ZERO;let e=this.abs();if(e.eq(1))return this.significand>0n?ne.POSITIVE_INFINITY:ne.NEGATIVE_INFINITY;if(e.gt(ne.ONE))return ne.NAN;let i=s0(this);if(-2*i>=t+4)return this.toPrecision(t);let n=t-i+5;return ne.ONE.add(this,n).div(ne.ONE.sub(this,n),n).ln(n)._mulToPrecision(ne.HALF,t)};ne.prototype.nthRoot=function(t,e=ne.precision){if(this.isNaN()||!Number.isInteger(t)||t===0)return ne.NAN;if(t===1)return this;if(t===2)return this.sqrt(e);if(t===3)return this.cbrt(e);if(t<0)return this.nthRoot(-t,e).inv(e);if(this.isZero())return ne.ZERO;if(!this.isFinite())return this.significand>0n?ne.POSITIVE_INFINITY:t%2===0?ne.NAN:ne.NEGATIVE_INFINITY;if(this.significand<0n)return t%2===0?ne.NAN:this.neg().nthRoot(t,e).neg();let i=e+8;return this.ln(i).div(new ne(t),i).exp(i).toPrecision(e)};ne.asinh=function(t,e){return t.asinh(e)};ne.acosh=function(t,e){return t.acosh(e)};ne.atanh=function(t,e){return t.atanh(e)};ne.expm1=function(t,e){return t.expm1(e)};ne.log1p=function(t,e){return t.log1p(e)};ne.nthRoot=function(t,e,i){return t.nthRoot(e,i)};








var vsi=0;
var Bn=class extends Error{cause;value;attribution;spans;constructor({message:e,value:i,cause:n,attribution:r,spans:o}={}){super(e??"Operation canceled"),i&&(this.value=i),this.cause=n,r!==void 0&&(this.attribution=r),o!==void 0&&(this.spans=o),this.name="CancellationError",n==="iteration-limit-exceeded"&&(vsi+=1)}};






var v2e;






var xsi=1024;











var Uqi=Math.imul,Xze=Math.log2,Bsi=60;




var w2e=1e7,een=10n**20n,ten=3e4;
var nen=new Set([2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199,211,223,227,229,233,239,241,251,257,263,269,271,277,281,283,293,307,311,313,317,331,337,347,349,353,359,367,373,379,383,389,397,401,409,419,421,431,433,439,443,449,457,461,463,467,479,487,491,499,503,509,521,523,541,547,557,563,569,571,577,587,593,599,601,607,613,617,619,631,641,643,647,653,659,661,673,677,683,691,701,709,719,727,733,739,743,751,757,761,769,773,787,797,809,811,821,823,827,829,839,853,857,859,863,877,881,883,887,907,911,919,929,937,941,947,953,967,971,977,983,991,997,1009,1013,1019,1021,1031,1033,1039,1049,1051,1061,1063,1069,1087,1091,1093,1097,1103,1109,1117,1123,1129,1151,1153,1163,1171,1181,1187,1193,1201,1213,1217,1223,1229,1231,1237,1249,1259,1277,1279,1283,1289,1291,1297,1301,1303,1307,1319,1321,1327,1361,1367,1373,1381,1399,1409,1423,1427,1429,1433,1439,1447,1451,1453,1459,1471,1481,1483,1487,1489,1493,1499,1511,1523,1531,1543,1549,1553,1559,1567,1571,1579,1583,1597,1601,1607,1609,1613,1619,1621,1627,1637,1657,1663,1667,1669,1693,1697,1699,1709,1721,1723,1733,1741,1747,1753,1759,1777,1783,1787,1789,1801,1811,1823,1831,1847,1861,1867,1871,1873,1877,1879,1889,1901,1907,1913,1931,1933,1949,1951,1973,1979,1987,1993,1997,1999,2003,2011,2017,2027,2029,2039,2053,2063,2069,2081,2083,2087,2089,2099,2111,2113,2129,2131,2137,2141,2143,2153,2161,2179,2203,2207,2213,2221,2237,2239,2243,2251,2267,2269,2273,2281,2287,2293,2297,2309,2311,2333,2339,2341,2347,2351,2357,2371,2377,2381,2383,2389,2393,2399,2411,2417,2423,2437,2441,2447,2459,2467,2473,2477,2503,2521,2531,2539,2543,2549,2551,2557,2579,2591,2593,2609,2617,2621,2633,2647,2657,2659,2663,2671,2677,2683,2687,2689,2693,2699,2707,2711,2713,2719,2729,2731,2741,2749,2753,2767,2777,2789,2791,2797,2801,2803,2819,2833,2837,2843,2851,2857,2861,2879,2887,2897,2903,2909,2917,2927,2939,2953,2957,2963,2969,2971,2999,3001,3011,3019,3023,3037,3041,3049,3061,3067,3079,3083,3089,3109,3119,3121,3137,3163,3167,3169,3181,3187,3191,3203,3209,3217,3221,3229,3251,3253,3257,3259,3271,3299,3301,3307,3313,3319,3323,3329,3331,3343,3347,3359,3361,3371,3373,3389,3391,3407,3413,3433,3449,3457,3461,3463,3467,3469,3491,3499,3511,3517,3527,3529,3533,3539,3541,3547,3557,3559,3571,3581,3583,3593,3607,3613,3617,3623,3631,3637,3643,3659,3671,3673,3677,3691,3697,3701,3709,3719,3727,3733,3739,3761,3767,3769,3779,3793,3797,3803,3821,3823,3833,3847,3851,3853,3863,3877,3881,3889,3907,3911,3917,3919,3923,3929,3931,3943,3947,3967,3989,4001,4003,4007,4013,4019,4021,4027,4049,4051,4057,4073,4079,4091,4093,4099,4111,4127,4129,4133,4139,4153,4157,4159,4177,4201,4211,4217,4219,4229,4231,4241,4243,4253,4259,4261,4271,4273,4283,4289,4297,4327,4337,4339,4349,4357,4363,4373,4391,4397,4409,4421,4423,4441,4447,4451,4457,4463,4481,4483,4493,4507,4513,4517,4519,4523,4547,4549,4561,4567,4583,4591,4597,4603,4621,4637,4639,4643,4649,4651,4657,4663,4673,4679,4691,4703,4721,4723,4729,4733,4751,4759,4783,4787,4789,4793,4799,4801,4813,4817,4831,4861,4871,4877,4889,4903,4909,4919,4931,4933,4937,4943,4951,4957,4967,4969,4973,4987,4993,4999,5003,5009,5011,5021,5023,5039,5051,5059,5077,5081,5087,5099,5101,5107,5113,5119,5147,5153,5167,5171,5179,5189,5197,5209,5227,5231,5233,5237,5261,5273,5279,5281,5297,5303,5309,5323,5333,5347,5351,5381,5387,5393,5399,5407,5413,5417,5419,5431,5437,5441,5443,5449,5471,5477,5479,5483,5501,5503,5507,5519,5521,5527,5531,5557,5563,5569,5573,5581,5591,5623,5639,5641,5647,5651,5653,5657,5659,5669,5683,5689,5693,5701,5711,5717,5737,5741,5743,5749,5779,5783,5791,5801,5807,5813,5821,5827,5839,5843,5849,5851,5857,5861,5867,5869,5879,5881,5897,5903,5923,5927,5939,5953,5981,5987,6007,6011,6029,6037,6043,6047,6053,6067,6073,6079,6089,6091,6101,6113,6121,6131,6133,6143,6151,6163,6173,6197,6199,6203,6211,6217,6221,6229,6247,6257,6263,6269,6271,6277,6287,6299,6301,6311,6317,6323,6329,6337,6343,6353,6359,6361,6367,6373,6379,6389,6397,6421,6427,6449,6451,6469,6473,6481,6491,6521,6529,6547,6551,6553,6563,6569,6571,6577,6581,6599,6607,6619,6637,6653,6659,6661,6673,6679,6689,6691,6701,6703,6709,6719,6733,6737,6761,6763,6779,6781,6791,6793,6803,6823,6827,6829,6833,6841,6857,6863,6869,6871,6883,6899,6907,6911,6917,6947,6949,6959,6961,6967,6971,6977,6983,6991,6997,7001,7013,7019,7027,7039,7043,7057,7069,7079,7103,7109,7121,7127,7129,7151,7159,7177,7187,7193,7207,7211,7213,7219,7229,7237,7243,7247,7253,7283,7297,7307,7309,7321,7331,7333,7349,7351,7369,7393,7411,7417,7433,7451,7457,7459,7477,7481,7487,7489,7499,7507,7517,7523,7529,7537,7541,7547,7549,7559,7561,7573,7577,7583,7589,7591,7603,7607,7621,7639,7643,7649,7669,7673,7681,7687,7691,7699,7703,7717,7723,7727,7741,7753,7757,7759,7789,7793,7817,7823,7829,7841,7853,7867,7873,7877,7879,7883,7901,7907,7919]),ren=7919;

var oen=1n<<32n,SBt=[2n,3n,5n,7n,11n,13n,17n,19n,23n,29n,31n,37n],sen=318665857834031151167461n;






var uen=[BigInt(4),BigInt(2),BigInt(4),BigInt(2),BigInt(4),BigInt(6),BigInt(2),BigInt(6)];
var MBt=21,cen=53,Oa=Math.floor(Math.log10(Math.pow(2,cen))),FO=1e-10;
var Ks=1e6,S5=1e4;







var Msi=1e-6;




var Ien=100*2**-53,BUe=2**40;




var Vsi=16;







var Hsi=1e6;




































var Ksi=1e5;


var FBt=.5641895835477563,xen=766772980658294e-32,Lsi=1.1283791670955126,Nen=1533545961316588e-32,oQ=134217729,Jp=new Float64Array(1);



var Jsi=.46875,Ben=[.18577770618460315,3.1611237438705655,113.86415415105016,377.485237685302,3209.3775891384694],Sen=[5416702813818119e-36,10548186774540226e-32,-22479264470748604e-31,-36016967575997115e-31,9497032806277276e-29],Men=[1,23.601290952344122,244.02463793444417,1282.6165260773723,2844.236833439171],Wen=[0,-1431396647496149e-30,9395336285233499e-31,-4756335288286209e-29,-20311236299574375e-29],DBt=[21531153547440383e-24,.5641884969886701,8.883149794388377,66.11919063714163,298.6351381974001,881.952221241769,1712.0476126340707,2051.0783778260716,1230.3393547979972],Ren=[11924348055929413e-40,-4053940047736978e-32,-8786879024142399e-31,14691960141062737e-31,6773012172430754e-30,37460106108337643e-30,-941757458075881e-28,-10350867055356502e-29,4730488546192646e-29],XBt=[1,15.744926110709835,117.6939508913125,537.1811018620099,1621.3895745666903,3290.7992357334597,4362.619090143247,3439.3676741437216,1230.3393548037495],ken=[0,-7983691024244763e-31,2235159965697676e-30,-2409748174995184e-29,-8124007698148489e-29,-51796375662088396e-30,-21654533237218857e-29,24890174493193628e-30,-1093101528659463e-28],Yen=[.016315387137302097,.30532663496123236,.36034489994980445,.12578172611122926,.016083785148742275,.0006587491615298378],Ven=[1,2.568520192289822,1.8729528499234604,.5279051029514285,.06051834131244132,.0023352049762686918];




var Fen=[-26902039878870477e-28,4185720653743377e-25,-13484830445593942e-24,9282648725834449e-22,-12387778332904912e-21,.0004072057924291558,-.002843881214410085,.047013902288720474,-.138868086253932,1],Den=[-13292981879558372e-44,-11017245452043868e-42,4324966833478948e-40,-36999754291122635e-39,3097892877853147e-37,209405091484488e-35,943881798964358e-34,-2165540244595887e-33,-6862281013605185e-33,4e-20],Xen=[17125717085469057e-26,11926684637229725e-24,43228782767863175e-23,10386763376741443e-21,.00017891096528424626,.0022606107723507672,.020742277464144764,.13221295589721013,.5277985804127346,1],Hen=[-10894252485801562e-42,-15418445875272673e-42,18864206417622874e-39,-839869526021408e-36,-9496381437973274e-36,-21435388509641875e-35,2461829918621879e-34,-38276194841688844e-34,35835486473900036e-33,0],Ten=[-1.709538047008555,-37.925897727104285,26.193563126882598,12.580870373895126,-22.757182952507588,4.566042507251633,-7.3308008989640285,46.584208794001526,-17.37171778436728,.500260183622028],zen=[1.8218009331351448,1100.6708103451554,-7.08465686676573,453.6421111025777,40.62097422189357,302.8901106101227,170.64126974523623,951.1909239603815,.20652269153964212],Ken=13751224974356125e-33,Len=[-4.551695032550948,-18.664712333849387,-7.363156691268305,-66.84072403376967,48.450726508149145,26.979058673546763,-33.504414982059245,7.509644598389196,-1.4843234182334397,.49999981092485885],Een=[44.782090802597175,99.8607198039452,14.023837312614939,3488.1775882228635,-9.188713852932159,1240.1850000991717,-68.80249525045123,-2.3125157538514514,.2500414923699224],Jen=-20170419473040732e-33,HBt=[-8.117536475584327,-38.404388247745445,-22.37876690287519,-28.83019924670561,-5.99085540418222,-11.38673657360661,-6.528287275269808,-4.5000229300035555,-2.500000000889558,.5000000000000004],_en=[269.3823004172388,50.41989587424658,61.15396714801158,208.21024693556456,19.73253656923162,-12.209701055893484,-6.997327350415472,-2.4999997010418444,.7499999999990271];


var IIe=class extends Error{};
var Osi=8,Pen=ne.ZERO,Uen=ne.ONE,kUe=ne.HALF,mF=t=>t.toPrecisionToward(Osi,"ceiling"),tYe=(t,e)=>t.divToward(e,"ceiling",Osi);
var gm=t=>({mid:new ne(t),rad:Pen});
var qT=(t,e)=>t.mid.sub(t.rad,e),ez=(t,e)=>t.mid.add(t.rad,e),Qen=(t,e)=>mF(t.mid.abs().add(t.rad,e)),ZT=(t,e,i)=>aL(t.mid.add(e.mid,i),t.rad.add(e.rad,i),i),YUe=(t,e,i)=>aL(t.mid.sub(e.mid,i),t.rad.add(e.rad,i),i),Gv=(t,e,i)=>aL(t.mid.mul(e.mid),t.mid.abs().mul(e.rad).add(e.mid.abs().mul(t.rad),i).add(t.rad.mul(e.rad),i),i);



var etn=1e6;
var zBt=new Map;

var ntn=8;

var hIe=30,otn=1e4;
var VUe=(t,e)=>Array.from({length:t.length+1},(i,n)=>(t[n-1]??0n)-e*(t[n]??0n)),Usi=16,stn=(()=>{let t=[0],e=1;for(let i=1;i<=Usi;i++){e*=(2*i-1)*(2*i);let[n,r]=AA(2*i);t[i]=Number(n)/Number(r)/e}return t})(),atn=t=>Math.max(1,Math.ceil(6-t));


var gtn=12,utn=40;
var LBt=new Map;


var mtn=1e-150,ptn=1e150;
var ftn=10,Ctn=.4,Atn=4,btn=new ne("6.283"),ytn=1;


var wtn=20;
var FUe=t=>t.isZero()?-1/0:Math.log10(Math.abs(t.toNumber())),zze=200,xtn=30,Ntn=200,Btn=300;







var qsi=.36787944117144233,eai=-12428753672788363e-33,K7=(()=>{let t=[-1,1],e=[2,-1];for(let i=2;i<64;i++){let n=0;for(let r=2;r<i;r++)n+=t[r]*t[i+1-r];e[i]=n,t[i]=(i-1)*(t[i-2]/2+e[i-2]/4)/(i+1)-e[i]/2-t[i-1]/(i+1)}return t})();
var Rfe=new Ze(NaN,NaN);





var Nct=.5772156649015329,Vtn=-4942915152430645e-33,PBt=1.5707963267948966,Ftn=6123233995736766e-32,Bct=6696928794914171e284,UBt=134217729,Xr=new Float64Array(7),Es=0,Sct=1,lL=2,Vre=3,Fre=4,K1e=5,L1e=6;



var XUe=new Float64Array(64),iai=new Float64Array(32);for(let t=0;t<64;t++)XUe[t]=t===0?1:2*XUe[t-1];for(let t=0;t<32;t++)iai[t]=Math.pow(2,64*(t-16));



var Dtn=.17328679513980205,Xtn=18427506412919497e-29,Htn=5.7707801635558535,Ttn=[1,1.189207115002721,1.4142135623730951,1.681792830507429],ztn=[0,3982015231465646e-32,-9667293313452913e-32,8199010020581497e-32],Ktn=[.5,.16666666666666666,.041666666666666664,.008333333333333333,.001388888888888889,.0001984126984126984,248015873015873e-19,27557319223985893e-22,2755731922398589e-22,2505210838544172e-23];

var Ltn=[-.05555555555555555,.0016666666666666668,-2834467120181406e-20,30619243582206544e-23,-227746439867652e-23,12353110643708935e-27,-50981091545465446e-30,16537983849091297e-32,-4326650129802279e-34,932044812542441e-36,-16818131176655147e-40,25787801137537893e-43],Etn=[.05555555555555555,.0016666666666666668,2834467120181406e-20,30619243582206544e-23,227746439867652e-23,12353110643708935e-27,50981091545465446e-30,16537983849091297e-32,4326650129802279e-34,932044812542441e-36,16818131176655147e-40,25787801137537893e-43],Jtn=[.010416666666666666,-.0002314814814814815,31001984126984127e-22,-2755731922398589e-23,17397297489890083e-26,-8193389712664089e-28,29871733327421158e-31,-8677337204770125e-33,20551588116560825e-36,-40439960874775335e-39,6715573212900493e-41,-953690870471076e-43],_tn=[.010416666666666666,.0002314814814814815,31001984126984127e-22,2755731922398589e-23,17397297489890083e-26,8193389712664089e-28,29871733327421158e-31,8677337204770125e-33,20551588116560825e-36,40439960874775335e-39,6715573212900493e-41,953690870471076e-43];

var Lze=[{lo:[8328713194046464e-33,-4599079160889352e-33],c:[.29195771069207876,-.07922152116436404,.02068781132062724,-.0053149316577911655,.0013624354763690691,-.0003515373677282116,9175969534466715e-20,-24290589153273743e-21,6526565829673051e-21,-17795167423069912e-22,49198462170666e-20,-13777764096572727e-23,3904082367468134e-23,-11179636566424552e-24,3227001712562122e-24,-9408954150056814e-25,2825160805085939e-25,-8365552239860822e-26,20418572987553697e-27,-6089506720021505e-27,3724243099522127e-27,-1131455243281158e-27]},{lo:[-985012404061319e-33,1948029792822052e-33],c:[.15930555357626336,-.04904297415204928,.014722226180806543,-.004341720935670829,.001265430779240294,-.0003662237141013187,.00010562431855173506,-30442603999113302e-21,878566942834039e-20,-2542516287464654e-21,7385299609771881e-22,-21545502688914884e-23,6315592042221108e-23,-18601069601892415e-24,5495622863923975e-24,-16341364369455187e-25,4995604871262982e-25,-14998302443563611e-26,367267192406365e-25,-1107430001008885e-26,6928053741697854e-27,-21189300969640515e-28]},{lo:[26051698502755104e-34,-11857340904880379e-34],c:[.0822573623396378,-.026748391178924278,.00860776794956421,-.002745030930275837,.0008686550795933482,-.000273111058252593,8541413587799299e-20,-26599797995746404e-21,825648764987658e-20,-25564780085911962e-22,7901917836751668e-22,-2439687175235904e-22,7528025841344408e-23,-232290505449401e-22,7168190333363102e-24,-22069185544364405e-25,6818777884030447e-25,-2178611694205505e-25,6747333218782975e-26,-16025567198332202e-27,4965135851670228e-27,-34992366836337837e-28,1091051772126028e-27]},{lo:[-34767830557821306e-33,19913704816864838e-35],c:[.9980691264342498,-.0038184552809927544,-.0018249502081602387,7987987734063907e-20,14873092442572665e-21,-25522028342540364e-22,-7511026793736931e-23,9204065138595933e-23,-1293940535341661e-23,-18439740392789868e-25,11872497400779588e-25,-1972656249909475e-25,-30700863276916936e-27,27120006878500345e-27,-678736792737046e-26,-3762912134776531e-28,8462287602822915e-28,-20249136040472284e-29]}],QBt=[{lo:[4515801474202268e-33,-33901225357198124e-34],c:[.07922152116436404,-.04137562264125456,.015944794973373543,-.005449741905469922,.0017576868386381748,-.0005505581722160713,.00017003412413423686,-52212525068154965e-21,1601565005896817e-20,-4919855284420248e-21,15155575667019821e-22,-4684586674434675e-22,14532325483252892e-23,-45244653981677044e-24,14139241979735833e-24,-4431878135422437e-24,13871379140926802e-25,-43732641847267154e-26,14479311955556058e-26,-45908185183989227e-27,10242234651562306e-27,-32498658613824327e-28,2688836214840112e-27,-8606757743011235e-28]},{lo:[-10531385822165968e-34,-26694653155687326e-35],c:[.02452148707602464,-.014722226180806618,.006512581403506287,-.0025308615584746035,.0009155592852505631,-.00031687295579465317,.00010654911405501765,-3514267623559251e-20,11441322704307625e-21,-3692658342896582e-21,11850059798916695e-22,-37890613267727833e-23,12089556171971423e-23,-3853207651292501e-23,1228048084872016e-23,-3913326980610005e-24,1241685758849335e-24,-39616241608069876e-26,1327720161217345e-25,-42457937762057064e-27,9439835296975948e-27,-30181767785304143e-28,25477109460392484e-28,-8190897513968215e-28]},{lo:[-17059436435910483e-35,-16467524919069467e-35],c:[.0066870977947310695,-.0043038839747821045,.002058773197707001,-.0008686550795934112,.0003413888228104223,-.00012812120381463444,4654964658146914e-20,-16512975336659443e-21,5752074762831668e-21,-197547915529482e-20,6709176990045867e-22,-22584224923284152e-23,7548307422190058e-23,-25084191512803553e-24,8297864274564776e-24,-2736246355935513e-24,8991477409566012e-25,-2926754527949875e-25,9577255819421081e-26,-33350583645522244e-27,10883029185677828e-27,-22553909589414463e-28,7353209712044884e-28,-7097735703431597e-28,23109027769997153e-29]},{lo:[-5568522029662261e-33,-1718558214319778e-34],c:[.994250671153257,-.011286810978306033,-.005235210992458834,.000379011879135476,6160444804192224e-20,-15763878656654e-18,11851268658983625e-23,632810299726205e-21,-13305045518216013e-23,-6568626208407771e-24,10890019463790071e-24,-2732174428092643e-24,-4700529675917691e-26,2794932556982168e-25,-10688693376980085e-26,1218082140102413e-26,1057920764959565e-26,-596061792401958e-26,9425828579740963e-29,4868991796150036e-28]}];


var J1e=[{lo:[9198520328455743e-33,-13073373289139075e-33],c:[.4945764013486412,-.16124306801530788,.025065978452098393,.003990352861645742,-.0040840079684978225,.0016398468612015612,-.0005019314956159244,.00013702555220213199,-3618016778148875e-20,9665048886403958e-21,-2660013880855047e-21,7549999845917102e-22,-21972211624855174e-23,651599974903551e-22,-1959071281937554e-23,5934998922970028e-24,-18185177779506082e-25,5811585441593576e-25,-1805050491263656e-25,4224216664606253e-26,-1317450820723751e-26,976404930545579e-26,-30901455749123374e-28]},{lo:[3669350547549724e-33,3639318835808857e-33],c:[.2131473100815936,-.09296128682985387,.03740573127429832,-.012591475170520424,.003209317832173689,-.0004606818653652154,-7506306362514044e-20,867676424082928e-19,-4074388437529083e-20,14699226954886736e-21,-4633354303692348e-21,1355607847435378e-21,-3827403238573852e-22,1071433885190667e-22,-3024219190504799e-23,8657862701064793e-24,-25303345214572298e-25,7756635496728378e-25,-234014284306261e-24,5470788410880659e-26,-16697201743015067e-27,1179638740827087e-26,-3688867679519359e-27]},{lo:[592660726156912e-32,19985640304200732e-34],c:[.09191454540889658,-.034324848302253026,.013094141048950472,-.005113175719588305,.0020267559665028646,-.0007983595057120973,.00030361598504262383,-.00010817379562525056,3503492420463102e-20,-9926048130412739e-21,22769094684151785e-22,-31478265890891566e-23,-5187520890101969e-23,6420972919232481e-23,-33288096602318185e-24,13523246334513003e-24,-4819338636094315e-24,15885891991538051e-25,-5102355382649802e-25,15390845494717488e-26,-361604579085564e-25,10516846724350152e-27,-6625418759064172e-27,19770166400232402e-28]},{lo:[1798054742134815e-33,-7082221063296175e-34],c:[.043569408838540574,-.015221937374991274,.005332193944409528,-.001873504839413093,.0006605899257404674,-.0002338986136942823,8324113283204679e-20,-29811670269391127e-21,10759696612739523e-21,-3919145450735831e-21,14418068504697244e-22,-5354024715251504e-22,20013124261756565e-23,-7490931922145723e-23,27865161786360523e-24,-10215417525676879e-24,36655770307421935e-25,-1269879058356172e-24,4109152225012455e-25,-12685936908777279e-26,429023239408387e-25,-12580645672863672e-27,7935017825218838e-28,525344893819654e-27]},{lo:[-8551278791140563e-32,-12055679227317844e-34],c:[1.0161377234943254,.01667658014249527,.0005668325989430853,2998768421527738e-20,22000508588235373e-22,21041210459308884e-23,2526455253612522e-23,3716860589988584e-24,659253810357495e-24,13977665738590096e-26,3570732171299298e-26,1038585033176976e-26,27686810726821306e-28,18524228127431005e-28,22357686948990566e-28,7218660312302156e-28,-5248231506115083e-28,-29200061867476107e-29]}],jtn=[1.0102062527748357,.010419024708735411,.00021957198624975512,7096425414240018e-21,31290119162102733e-23,17661385400238597e-24,12262339066705218e-25,10192074937607376e-26,9932188425832395e-27,11204473313441142e-28,1565007736783102e-28,23434580020859675e-30],Otn=42447218222574187e-33;





var _1e=7,j1e=[.9999999999998099,676.5203681218851,-1259.1392167224028,771.3234287776531,-176.6150291621406,12.507343278686905,-.13857109526572012,9984369578019572e-21,15056327351493116e-23];
var kfe,qBt=56;



var Utn=171.6243769563027;












var mIe=3,cai=4*Number.EPSILON,dai=5e3;


var Iai=1,HUe=4096;

var F0=1e-300;

var TUe=22250738585072014e-324,ble=.5,pai=1e-20;




var tin=.5,iin=1e-6;



var ps=24,KUe=2e4,nin=500;



var rSt=new WeakMap;










var vle=new WeakMap;


var P1e=ps+500;






var sSt=ps+500;






var CIe=-1e5;




var Gai=new ne("1e-6"),xai=new ne(`1e-${ps-4}`);

var Q1e={value:ne.NAN,lost:1/0},Xct=2e7;


var bin=1e4;
var Bai=8;

var vin=new ne("1e18");
var Zin=1e4,win=64,Dre={re:ne.NAN,im:ne.NAN,lost:1/0};







var Yai=500;



var Rin=1200,kin=2048,aSt=640,Yin=4,Fai=1e4;











var Qq=[],Yfe=0,_J=0,jze=1n;



var Kin=12e4;









var Oin=new ne("-1e100"),Pin=400;


var Uin=new ne("1e-6"),Qin=5,$in=6e6,uSt=t=>(t+30)**2*(1+t/160);
var dSt=(t,e,i)=>Kai(t,e,4,[1,0,-1,0],i),Lai=3e4,qin=3;






var wle=.5772156649015329,pF=[1/6,-1/30,1/42,-1/30,5/66,-691/2730,7/6,-3617/510,43867/798,-174611/330];








var jai=28,Vfe=null;


























var uYe=[.3550280538878172,205233632436212e-31],cYe=[.2588194037928068,-2522243111610832e-32],$ai=[1.7320508075688772,10035084221806903e-32],qai=[.7853981633974483,3061616997868383e-32];









var Cnn=[-2991.8191940101983,708840.0452577386,-6297414862058625e-8,25489088057337637e-7,-4429795180596978e-5,3180162978765678e-4],Ann=[1,281.3762688899943,45584.78108065326,5173438887700964e-9,4193202458981112e-7,22441179564534092e-6,607366389490085e-3],bnn=[-49884311457357354e-24,9504280628298596e-21,-.0006451914356839651,.018884331939670384,-.20552590095501388,1],ynn=[399982968972496e-26,9154392157746574e-25,12500186247959882e-23,12226278902417902e-21,.0008680295429417843,.04121420907221998,1],rli=[.4215435550436775,.1434079197807589,.011522095507358577,.000345017939782574,46361374928786735e-22,3055689837902576e-23,10230451416490724e-26,17201074326816183e-29,13428327623306275e-32,3763297112699879e-35],oli=[1,.7515863983533789,.11688892585919138,.0064405152650885865,.00015593440916415301,18462756734893055e-22,11269922476399903e-24,36014002958937136e-27,5887545336215784e-29,45200143407412973e-33,12544323709001127e-36],sli=[.5044420736433832,.1971028335255234,.018764858409257526,.0006840793809153931,11513882611188428e-21,9828524436884223e-23,44534441586175015e-26,10826804113902088e-28,1375554606332618e-30,8363544356306774e-34,18695871016278324e-38],ali=[1,1.4749575992512833,.33774898912002,.02536037414203388,.0008146791071843061,12754507566772912e-21,10431458965757199e-23,46068072814652043e-26,11027321506624028e-28,13879653125957886e-31,8391588162831187e-34,18695871016278324e-38];
var lli=6e15;



var dYe=Math.LOG10E;





















var fli=1e-24;









var Snn=1e10,jUe=100,Cli=1e3;

var bli=22250738585072014e-324;
var Qz=100*Number.EPSILON,Wnn=Cli*Qz;








var knn=2;










var Fnn=1e-4;




var Gli={},$ct=["sgn","finite","type","effects","lazyValue","storedValue","elementMemo","collectionFacet","typeParse"],xli=["hit","hitConstant","hitFastPath","missCold","missGeneration","missGenerationWasted","missEpoch","missScope","missKeyShape","missDependency","declineCycle","declineStore","evictClear"],Nli=["generation","mutationGeneration","semanticEpoch","valueWrite","ephemeralValueWrite"],Bli=["clean","dirty"],No=(()=>{if(typeof process>"u")return!1;let t=Gli?.CE_CACHE_STATS;return t!==void 0&&t!=="0"})();

var pYe=(()=>{let t={};for(let e of $ct)t[e]=Hnn();return t})(),pV=(()=>{let t={};for(let e of Nli)t[e]=0;return t})(),fV=(()=>{let t={};for(let e of Bli)t[e]=0;return t})();





var Enn={get enabled(){return No},set enabled(t){Xnn(t)},snapshot:znn,reset:Knn,report:Lnn},fYe=["number","complex","imaginary","real","rational","integer","infinity","nan"],Sli=["indexed_collection","list","tuple","range","string"],Tre=Object.freeze({kind:"list",elements:"integer"}),Mli=Object.freeze({kind:"indexed_collection",elements:"character"}),Wli=Object.freeze({kind:"list",elements:"any"}),bIe=Object.freeze({kind:"set",elements:"any"}),R2e=Object.freeze({kind:"dictionary",values:"any"}),UUe=Object.freeze({kind:"collection",elements:"any"}),k2e=Object.freeze({kind:"indexed_collection",elements:"any"}),Yr=Object.freeze({kind:"collection",elements:"any"}),Wr=Object.freeze({kind:"indexed_collection",elements:"any"}),oE=Object.freeze({kind:"dictionary",values:"any"}),qs=Object.freeze({kind:"union",types:[{kind:"value",value:1/0},{kind:"value",value:-1/0}]}),wg=Object.freeze({kind:"union",types:["real",{kind:"value",value:1/0},{kind:"value",value:-1/0}]}),qct=[...Sli,"collection","set","record","dictionary"],edt=["scalar",...fYe,"boolean","character"],Rli=["value","color","regexp","residue","measurement","quantity","enclosure","type","object","array",...qct,...edt],kli=["expression","symbol","function",...Rli],tdt=["any","unknown","nothing","missing","never","error",...kli],HD=new Set(fYe),Jnn=new Set(qct),_nn=new Set(edt),gL=new Set(tdt),QUe="Variadic arguments cannot be used with optional arguments";


var jnn=new Set(["list","collection","indexed_collection","range"]);
var Onn=new Set(["any","unknown","never","value","scalar","expression"]);
var Yli=Object.freeze({complexInfinity:!0});





var ixe=["console","entropy","environment","fs_read","fs_write","network","random","scope","state","time"],Unn=new Set(ixe);
var Qnn=new Set(["console","entropy","environment","fs_read","fs_write","network","random","scope","state","time"]);
















var $nn=1,Fli=2,Dli=3,ndt=4,qnn=5,ern=6,trn=7,irn=8,nrn=9,rrn=10,orn=11,Dfe=ndt,eQe=!1;



var Xli=new Set(["true","false","NaN","Infinity","oo","Indeterminate"]),srn=new Set([...Xli,"True","False","Nothing","Missing"]);






var lrn="_forwardArity";










var Xfe={out:"covariant",in:"contravariant",inout:"invariant"};




var _c=class extends Error{code;constructor(e,i){super(`${e}: ${i}`),this.code=e}};
var prn=new Set(["where","Self"]);










var sxe=Object.freeze({kind:"numeric",type:"integer",lower:0});













var WSt={intersection:"cannot appear in an intersection. To constrain a type variable, declare a bound on it instead: `where T: number`",negation:"cannot appear in a negation",bound:"cannot appear in a bound"};
var sQe;




























var ldt=16;









var gdt=new Set(["list","indexed_collection","broadcastable"]),KX=null,jJ=null;

var VSt=class{input;pos=0;line=1;column=1;tokens=[];tolerant;constructor(e,i){this.input=e,this.tolerant=i?.tolerant??!1}saveState(){return{pos:this.pos,line:this.line,column:this.column,tokens:[...this.tokens]}}restoreState(e){this.pos=e.pos,this.line=e.line,this.column=e.column,this.tokens=e.tokens}resumeAt(e,i,n){this.pos=e,this.line=i,this.column=n,this.tokens=[]}error(e){throw new Error(`Lexer error at line ${this.line}, column ${this.column}: ${e}`)}peek(e=0){let i=this.pos+e;return i<this.input.length?this.input[i]:""}advance(){let e=this.input[this.pos++];return e===`
`?(this.line++,this.column=1):this.column++,e}match(e){if(this.input.slice(this.pos,this.pos+e.length)===e){for(let i=0;i<e.length;i++)this.advance();return!0}return!1}isEOF(){return this.pos>=this.input.length}skipTrivia(){for(;!this.isEOF();){if(/\s/.test(this.peek())){this.advance();continue}if(this.peek()==="/"&&this.peek(1)==="/"){for(;!this.isEOF()&&!/[\n\r\u2028\u2029]/.test(this.peek());)this.advance();continue}if(this.peek()==="/"&&this.peek(1)==="*"){this.skipBlockComment();continue}break}}skipBlockComment(){this.advance(),this.advance();let e=1;for(;e>0&&!this.isEOF();)this.peek()==="/"&&this.peek(1)==="*"?(e++,this.advance(),this.advance()):this.peek()==="*"&&this.peek(1)==="/"?(e--,this.advance(),this.advance()):this.advance();e>0&&!this.tolerant&&this.error("Unterminated comment")}readIdentifier(){let e="";for(;!this.isEOF()&&/[a-zA-Z0-9_]/.test(this.peek());)e+=this.advance();return e}readVerbatimString(){if(!this.match("`"))return"";let e="";for(;!this.isEOF()&&this.peek()!=="`";)this.match("\\`")?e+="`":this.match("\\\\")?e+="\\":e+=this.advance();return this.isEOF()&&this.error("Unterminated verbatim string"),this.advance(),e}readStringLiteral(){let e=this.advance(),i="";for(;!this.isEOF()&&this.peek()!==e;)this.match("\\"+e)?i+=e:this.match("\\\\")?i+="\\":i+=this.advance();return this.isEOF()&&this.error("Unterminated string literal"),this.advance(),i}readNumber(){let e="";if((this.peek()==="-"||this.peek()==="+")&&(e+=this.advance()),this.peek()==="0"&&/[xX]/.test(this.peek(1))){for(e+=this.advance()+this.advance();!this.isEOF()&&/[0-9a-fA-F]/.test(this.peek());)e+=this.advance();return e}if(this.peek()==="0"&&/[bB]/.test(this.peek(1))){for(e+=this.advance()+this.advance();!this.isEOF()&&/[01]/.test(this.peek());)e+=this.advance();return e}for(;!this.isEOF()&&/[0-9]/.test(this.peek());)e+=this.advance();if(this.peek()==="."&&/[0-9]/.test(this.peek(1)))for(e+=this.advance();!this.isEOF()&&/[0-9]/.test(this.peek());)e+=this.advance();if(this.peek()==="e"||this.peek()==="E")for(e+=this.advance(),(this.peek()==="+"||this.peek()==="-")&&(e+=this.advance());!this.isEOF()&&/[0-9]/.test(this.peek());)e+=this.advance();return e}createToken(e,i){return{type:e,value:i,position:this.pos-i.length,line:this.line,column:this.column-i.length}}nextToken(){if(this.skipTrivia(),this.isEOF())return this.createToken("EOF","");let e=this.pos,i=this.peek();if(this.match("->"))return this.createToken("->","->");if(this.peek()==="<"&&this.input.startsWith("<..",this.pos)&&this.pos>0&&(/[0-9.∞o+-]/.test(this.input[this.pos-1])||/(?:^|[^0-9A-Za-z_])0[xX][0-9a-fA-F]+$/.test(this.input.slice(0,this.pos))))return this.match("<.."),this.createToken("<..","<..");if(this.input.startsWith("..<",this.pos)&&this.pos+3<this.input.length&&!/\s/.test(this.input[this.pos+3]))return this.match("..<"),this.createToken("..<","..<");if(this.match(".."))return this.createToken("..","..");if(this.match("+∞")||this.match("+oo"))return this.createToken("PLUS_INFINITY",this.input.slice(e,this.pos));if(this.match("-∞")||this.match("-oo"))return this.createToken("MINUS_INFINITY",this.input.slice(e,this.pos));if(this.match("~∞")||this.match("~oo"))return this.createToken("COMPLEX_INFINITY",this.input.slice(e,this.pos));if(this.match("+infinity")||this.match("+Infinity"))return this.createToken("PLUS_INFINITY",this.input.slice(e,this.pos));if(this.match("-infinity")||this.match("-Infinity"))return this.createToken("MINUS_INFINITY",this.input.slice(e,this.pos));if(Brn(i)&&!/[a-zA-Z0-9_]/.test(this.peek(1)))return this.advance(),this.createToken("IDENTIFIER",i);if(/[a-zA-Z_]/.test(i)){let n=this.readIdentifier();switch(n){case"true":return this.createToken("TRUE",n);case"false":return this.createToken("FALSE",n);case"NaN":case"Indeterminate":return this.createToken("NAN",n);case"Infinity":case"oo":return this.createToken("INFINITY",n);default:return this.createToken("IDENTIFIER",n)}}switch(i){case"|":return this.advance(),this.createToken("|","|");case"&":return this.advance(),this.createToken("&","&");case"!":return this.advance(),this.createToken("!","!");case"^":return this.advance(),this.createToken("^","^");case"(":return this.advance(),this.createToken("(","(");case")":return this.advance(),this.createToken(")",")");case"<":return this.advance(),this.createToken("<","<");case">":return this.advance(),this.createToken(">",">");case"[":return this.advance(),this.createToken("[","[");case"]":return this.advance(),this.createToken("]","]");case"{":return this.advance(),this.createToken("{","{");case"}":return this.advance(),this.createToken("}","}");case",":return this.advance(),this.createToken(",",",");case":":return this.advance(),this.createToken(":",":");case"?":return this.advance(),this.createToken("?","?");case"=":if(this.peek(1)==="="||this.peek(1)===">")break;return this.advance(),this.createToken("=","=");case"*":return this.advance(),this.createToken("*","*");case".":return this.advance(),this.createToken(".",".");case"+":return/[0-9]/.test(this.peek(1))?this.createToken("NUMBER_LITERAL",this.readNumber()):(this.advance(),this.createToken("+","+"));case"x":return/[0-9]/.test(this.peek(1))?(this.advance(),this.createToken("x","x")):(this.advance(),this.createToken("x","x"))}if(i==='"'||i==="'")return this.createToken("STRING_LITERAL",this.readStringLiteral());if(i==="`")return this.createToken("VERBATIM_STRING",this.readVerbatimString());if(/[0-9]/.test(i)||i==="-"&&/[0-9]/.test(this.peek(1))){let n=this.readNumber();return this.peek()==="x"&&/[0-9]/.test(this.peek(1)),this.createToken("NUMBER_LITERAL",n)}if(i==="∞")return this.advance(),this.createToken("INFINITY","∞");if(this.tolerant)return this.createToken("EOF","");this.error(`Unexpected character: ${i}`)}tokenize(){let e=[];for(;!this.isEOF();){let i=this.nextToken();if(i&&(e.push(i),i.type==="EOF"))break}return e}peekToken(){if(this.tokens.length===0){let e=this.nextToken();e&&this.tokens.push(e)}return this.tokens[0]||this.createToken("EOF","")}consumeToken(){if(this.tokens.length===0){let e=this.nextToken();if(e)return e}return this.tokens.shift()||this.createToken("EOF","")}matchToken(e){return this.peekToken().type===e?(this.consumeToken(),!0):!1}expectToken(e){let i=this.consumeToken();return i.type!==e&&this.error(`Expected ${e}, got ${i.type}`),i}},Srn=Object.assign(Object.create(null),{finite_number:"complex",finite_complex:"complex",finite_real:"real",finite_rational:"rational",finite_integer:"integer"}),Mrn=Object.assign(Object.create(null),{ℝ:"real",ℤ:"integer",ℚ:"rational",ℂ:"complex"});
var Uli=class{lexer;typeResolver;current;allowTrailing;_end=0;_typeVarScopes=[];allowWhere;allowObjectType;blockFollows;_sawWhere=!1;_sawForwardRef=!1;constructor(e,i){this.allowTrailing=i?.allowTrailing??!1,this.allowWhere=i?.allowWhere??!0,this.allowObjectType=i?.allowObjectType??!1,this.blockFollows=i?.blockFollows??!1,i?.typeVars!==void 0&&i.typeVars.length>0&&this._typeVarScopes.push(new Set(i.typeVars.map(n=>n.name))),this.lexer=new VSt(e,{tolerant:this.allowTrailing}),this.typeResolver=i?.typeResolver??{forward:()=>{},resolve:()=>{},get names(){return[]}},this.current=this.lexer.consumeToken()}get endOffset(){return this._end}get sawWhereClause(){return this._sawWhere}get sawForwardRef(){return this._sawForwardRef}error(e,i){this.errorAtToken(this.current,e,i)}parseNumberLiteral(){let e=this.current.value,i=/^([+-]?)0([xXbB])([0-9a-fA-F]*)$/.exec(e);if(!i)return parseFloat(this.advance().value);if(i[3]==="")return this.error(`\`${e}\` has no digits`,/[xX]/.test(i[2])?"Write hexadecimal digits after `0x`, as in `0x1F`":"Write binary digits after `0b`, as in `0b101`");this.advance();let n=Number(BigInt(`0${i[2].toLowerCase()}${i[3]}`));return i[1]==="-"?-n:n}parseLengthLiteral(){let e=this.current;return/^[+-]?0[xX]/.test(e.value)&&this.hexLengthError(e.value,e),this.checkedLength(this.parseNumberLiteral(),e.value,e)}hexLengthError(e,i){return this.errorAtToken(i,`\`${e}\` is not a length`,"In a length, `0x` is not a hexadecimal prefix: write the length as a decimal integer")}checkedLength(e,i,n){return!Number.isSafeInteger(e)||e<-1?this.errorAtToken(n,`\`${i}\` is not a length`,"Write a length as an integer 0 or more, or `?` for an unknown length"):e+0}errorAtToken(e,i,n,r){let o=this.lexer.input;this.allowTrailing&&(o=o.slice(0,e.position+e.value.length));let s=o.split(`
`)[e.line-1]||o,a=e.column,l=" ".repeat(Math.max(0,a-1))+"^",g=["","Invalid type",`|   ${s}`,`|   ${l}`,"|",`|   ${i}`];n&&g.push(`|   ${n}`),g.push("");let u=new Error(g.join(`
`));throw u.position=e.position,u.rawMessage=i,r!==void 0&&(u.code=r),u}advance(){let e=this.current;return this._end=e.position+e.value.length,this.current=this.lexer.consumeToken(),e}match(e){return this.current.type===e?(this.advance(),!0):!1}expect(e){return this.current.type!==e&&this.error(`Expected ${e}, got ${this.current.type}`),this.advance()}createNode(e,i={}){return{kind:e,position:this.current.position,line:this.current.line,column:this.current.column,...i}}parseType(){this.checkForNakedFunctionSignature();let e=this.allowWhere?this.parseConstrainedType():this.parseUnionType();if(e||this.error("Expected a type"),this.current.type!=="EOF")if(this.current.type==="->"||this.current.type==="+"||this.current.type==="*"||this.current.type==="?")this.error("Function signatures must be enclosed in parentheses","For example `(x: number) -> number`");else if(this.current.type==="IDENTIFIER"&&$Ue(this.current.value))this.error("Function signatures must be enclosed in parentheses","For example `(real) random -> real`");else if(this.current.type==="("){let i=this.lexer.input;i.includes("set(")||i.includes("collection(")||i.includes("list(")||i.includes("tuple(")?i.includes("set(")?this.error("Use `set<integer>` instead of `set(integer)`."):i.includes("collection(")?this.error("Use `collection<type>` instead of `collection(type)`.","For example `collection<number>`"):i.includes("list(")?this.error("Use `list<type>` instead of `list(type)`.","For example `list<number>`"):i.includes("tuple(")&&this.error("Use `tuple<type1, type2>` instead of `tuple(type1, type2)`.","For example `tuple<string, number>`"):this.error("Unexpected token after type")}else this.error("Unexpected token after type");return e}parseTypePrefix(){this.checkForNakedFunctionSignature();let e=this.allowWhere?this.parseConstrainedType():this.parseUnionType();return e||this.error("Expected a type"),e}checkForNakedFunctionSignature(){if(this.current.type==="IDENTIFIER"){let e=this.lexer.saveState(),i=this.current;try{let n=this.current;if(this.advance(),this.current.type===":"){this.advance();let r=!1,o=0,s=10;for(;this.current.type!=="EOF"&&o<s;){if(this.current.type==="->"){r=!0;break}if(this.current.type==="+"||this.current.type==="*"||this.current.type==="?"){if(this.advance(),this.current.type==="->"){r=!0;break}o++}this.advance(),o++}r&&(this.lexer.restoreState(e),this.current=i,this.errorAtToken(n,"Function signatures must be enclosed in parentheses","For example `(z: string*) -> boolean`"))}this.lexer.restoreState(e),this.current=i}catch(n){if(this.lexer.restoreState(e),this.current=i,n instanceof Error&&n.message.includes("Function signatures must be enclosed"))throw n}}}parseUnionType(){let e=this.parseIntersectionType();if(!e)return;let i=[e];for(;this.match("|");){let r=this.parseIntersectionType();r||this.error("Expected type after |"),i.push(r)}if(i.length===1)return i[0];let n=[];for(let r of i)r.kind==="union"?n.push(...r.types):n.push(r);return this.createNode("union",{types:n})}parseIntersectionType(){let e=this.parsePrimaryType();if(!e)return;let i=[e];for(;this.match("&");){let n=this.parsePrimaryType();n||this.error("Expected type after &"),i.push(n)}return i.length===1?i[0]:this.createNode("intersection",{types:i})}isTypeVariable(e){for(let i=this._typeVarScopes.length-1;i>=0;i--)if(this._typeVarScopes[i].has(e))return!0;return!1}parseConstrainedType(){let e=this.scanWhereClauseNames();e!==null&&(this._sawWhere=!0,this._typeVarScopes.push(new Set(e)));try{let i=this.parseUnionType();if(!i)return;if(this.current.type==="IDENTIFIER"&&this.current.value==="where"){let n=this.parseWhereClause();return this.createNode("constrained",{typeParams:n,body:i})}return i}finally{e!==null&&this._typeVarScopes.pop()}}scanWhereClauseNames(){let e=this.lexer.input,i=this.current.position;if(!e.includes("where",i))return null;let n=new VSt(e.slice(i),{tolerant:!0}),r=0,o=n.consumeToken();for(;o.type!=="EOF";){switch(o.type){case"(":case"<":case"[":case"{":r+=1;break;case")":case">":case"]":case"}":if(r-=1,r<0)return null;break;case",":if(r===0)return null;break;case"=":if(r===0)return null;break;case"IDENTIFIER":if(r===0&&o.value==="where"){let s=[];for(o=n.consumeToken();;){if(o.type!=="IDENTIFIER")return s;s.push(o.value);let a=0;for(o=n.consumeToken();o.type!=="EOF";){if(o.type==="("||o.type==="<"||o.type==="["||o.type==="{")a+=1;else if(o.type===")"||o.type===">"||o.type==="]"||o.type==="}"){if(a-=1,a<0)return s}else if(o.type===","&&a===0)break;o=n.consumeToken()}if(o.type==="EOF")return s;o=n.consumeToken()}}break}o=n.consumeToken()}return null}parseWhereClause(){this._sawWhere=!0,this.advance();let e=new Set,i=[];do{this.current.type!=="IDENTIFIER"&&this.error("Expected a type variable name after `where`","For example `(T) -> T where T`");let n=this.current,r=this.advance().value;r==="where"&&this.errorAtToken(n,"The type name `where` is reserved"),e.has(r)&&this.errorAtToken(n,`The type variable \`${r}\` is declared more than once`),e.add(r);let o;this.match(":")&&(o=this.parseUnionType(),o||this.error(`Expected a type after the bound of \`${r}\``,"For example `(T) -> T where T: number`"));let s;if(this.current.type==="IDENTIFIER"&&this.current.value==="is"){this.advance(),s=[];do this.current.type!=="IDENTIFIER"&&this.error("Expected a protocol name after `is`","For example `(T) -> T where T: collection is Hashable`"),s.push(this.advance().value);while(this.match("&"))}i.push(this.createNode("type_param",{name:r,bound:o,protocols:s}))}while(this.match(","));return i}checkForLegacyForall(){let e=this.lexer.saveState(),i=this.current,n=this.current,r=!1;try{if(this.advance(),this.current.type==="IDENTIFIER"){this.advance();let o=this.current.type;r=o===":"||o===","||o==="."}}finally{this.lexer.restoreState(e),this.current=i}r&&this.errorAtToken(n,"The `forall T. …` prefix syntax was replaced by a trailing `where` clause","For example `(T) -> T where T: number`")}parsePrimaryType(){if(this.current.type==="IDENTIFIER"){if(this.isTypeVariable(this.current.value)){let e=this.advance().value;return this.createNode("type_variable",{name:e})}this.current.value==="forall"&&this.checkForLegacyForall()}if(this.match("!")){let e=this.parsePrimaryType();return e||this.error("Expected type after !"),this.createNode("negation",{type:e})}if(this.current.type==="("){let e=this.parseFunctionSignature();if(e)return e;if(this.rejectDefaultInParenthesizedType(),this.match("(")){let i=this.parseConstrainedType();if(i||this.error("Expected type after ("),this.current.type===","){let n=[this.createNode("named_element",{name:void 0,type:i})];for(;this.match(",");){let r=this.parseUnionType();r||this.error("Expected type after ,"),n.push(this.createNode("named_element",{name:void 0,type:r}))}return this.expect(")"),this.createNode("tuple",{elements:n})}return this.expect(")"),this.createNode("group",{type:i})}}return this.parseListType()||this.parseTupleType()||this.parseRecordType()||this.parseObjectType()||this.parseArrayType()||this.parseDictionaryType()||this.parseSetType()||this.parseBroadcastableType()||this.parseCallbackType()||this.parseCollectionType()||this.parseExpressionType()||this.parseSymbolType()||this.parseNumericType()||this.parseSignedInfinityName()||this.parsePrimitiveType()||this.parseValue()||this.parseTypeReference()}parseSignedInfinityName(){if(!(this.current.type!=="IDENTIFIER"||this.current.value!=="signed_infinity"&&this.current.value!=="non_finite_number"))return this.advance(),this.createNode("union",{types:[this.createNode("value",{value:1/0,valueType:"infinity"}),this.createNode("value",{value:-1/0,valueType:"infinity"})]})}isFunctionSignature(){let e=this.lexer.saveState(),i=this.current;this.advance();let n=1;for(;n>0&&this.current.type!=="EOF";)this.current.type==="("?n++:this.current.type===")"&&n--,this.advance();for(;this.current.type==="IDENTIFIER"||this.current.type==="!";)this.advance();let r=this.current.type==="->";return this.lexer.restoreState(e),this.current=i,r}parseEffectSpecifiers(){if(this.current.type!=="IDENTIFIER"&&this.current.type!=="!")return;let e=!1,i=!1,n=[];for(;this.current.type==="IDENTIFIER"||this.current.type==="!";){this.current.type==="!"&&this.error("The `!` effect complement form is reserved and not yet supported","Enumerate the effect labels instead, for example `(real) console scope -> real`");let r=this.current,o=r.value;if(this.advance(),o==="pure"){(n.length>0||e||i)&&this.errorAtToken(r,"`pure` cannot be combined with other effect labels",'Use `pure` alone to mean "no effects", or omit it entirely'),i=!0;continue}if(i&&this.errorAtToken(r,"`pure` cannot be combined with other effect labels",'Use `pure` alone to mean "no effects", or omit it entirely'),o==="any"){(n.length>0||e)&&this.errorAtToken(r,"`any` cannot be combined with other effect labels",'Use `any` alone to mean "unknown effects"'),e=!0;continue}e&&this.errorAtToken(r,"`any` cannot be combined with other effect labels",'Use `any` alone to mean "unknown effects"'),$Ue(o)||this.errorAtToken(r,`Unknown effect label \`${o}\``,`The effect labels are ${ixe.join(", ")}`),n.includes(o)&&this.errorAtToken(r,`Duplicate effect label \`${o}\``),n.push(o)}return i?[]:e?"any":n.sort()}parseFunctionSignature(){if(this.current.type!=="("||!this.isFunctionSignature())return;let e=[],i=[];if(this.advance(),!this.match(")")){do{let I=this.current,h=this.parseArgument();h||this.error("Expected argument"),e.push(h),i.push(I)}while(this.match(","));this.expect(")")}let n=this.parseEffectSpecifiers();this.expect("->");let r=this.parseUnionType();r||this.error("Expected return type after ->");let o=e.some(I=>I.modifier==="optional"),s=e.some(I=>I.modifier==="variadic_zero"||I.modifier==="variadic_one"),a=e.filter(I=>I.modifier==="variadic_zero"||I.modifier==="variadic_one").length;o&&s&&this.error(QUe),a>1&&this.error("There can be only one variadic argument");let l=!1,g=!1,u=!1,c=!1;for(let I=0;I<e.length;I++){let h=e[I].modifier;c&&this.errorAtToken(i[I],"A variadic argument must be the last argument"),h==="variadic_zero"||h==="variadic_one"?c=!0:h==="optional"?(l=!0,e[I].default!==void 0?(g=!0,u&&this.errorAtToken(i[I],"A parameter with a default value cannot follow an optional parameter without one")):u=!0):g?this.errorAtToken(i[I],"A required parameter cannot follow a parameter with a default value"):l&&this.errorAtToken(i[I],"A required argument cannot follow an optional argument")}let d=new Set(e.map(I=>I.element.name).filter(I=>I!==void 0));for(let I=0;I<e.length;I++){let h=e[I].default;h?.kind==="symbol"&&d.has(h.name)&&this.errorAtToken(i[I],`A default value cannot name a parameter: \`${h.name}\``)}return this.createNode("function_signature",{arguments:e,effects:n,returnType:r})}parseArgument(){let e=this.parseNamedElement();if(!e)return;let i;return this.match("?")?i="optional":this.match("*")?i="variadic_zero":this.match("+")&&(i="variadic_one"),this.current.type!=="="?this.createNode("argument",{element:e,modifier:i}):(i==="optional"&&this.error("A parameter with a default value is optional; remove the `?`","For example `(x: number, k: number = 2) -> number`"),i!==void 0&&this.error("A variadic parameter cannot have a default value"),this.advance(),this.createNode("argument",{element:e,modifier:"optional",default:this.parseParameterDefault()}))}parseParameterDefault(){let e=this.current;switch(e.type){case"NUMBER_LITERAL":return{kind:"value",value:this.parseNumberLiteral()};case"STRING_LITERAL":return this.advance(),{kind:"value",value:e.value};case"TRUE":return this.advance(),{kind:"value",value:!0};case"FALSE":return this.advance(),{kind:"value",value:!1};case"NAN":return this.advance(),{kind:"value",value:NaN};case"INFINITY":case"PLUS_INFINITY":return this.advance(),{kind:"value",value:1/0};case"MINUS_INFINITY":return this.advance(),{kind:"value",value:-1/0};case"COMPLEX_INFINITY":return this.error(`\`${e.value}\` is not a default value`,"A default value is a number, a string, a boolean, a symbol, `[]` or `{}`");case"IDENTIFIER":case"VERBATIM_STRING":{let i=e.value;return(i==="Nothing"||i==="Missing")&&this.error(`\`${i}\` is not a default value; leave the parameter optional instead`,"For example `(x: number, k: number?) -> number`"),this.advance(),e.type==="IDENTIFIER"&&i==="True"?{kind:"value",value:!0}:e.type==="IDENTIFIER"&&i==="False"?{kind:"value",value:!1}:{kind:"symbol",name:i}}case"[":return this.advance(),this.match("]")||this.error("The only list default value is the empty list `[]`","For another list, declare a constant symbol and use its name as the default"),{kind:"empty-list"};case"{":return this.advance(),this.match("}")||this.error("The only dictionary default value is the empty dictionary `{}`","For another dictionary, declare a constant symbol and use its name as the default"),{kind:"empty-dictionary"};default:return this.error("Expected a default value","A default value is a number, a string, a boolean, a symbol, `[]` or `{}`")}}rejectDefaultInParenthesizedType(){let e=this.lexer.saveState(),i=this.current,n;this.advance();let r=1;for(;r>0&&this.current.type!=="EOF";){let o=this.current;if(o.type==="(")r++;else if(o.type===")")r--;else if(o.type==="="&&r===1){n=o;break}this.advance()}this.lexer.restoreState(e),this.current=i,n&&this.errorAtToken(n,"A default value is allowed only in the argument list of a function signature","For example `(x: number, k: number = 2) -> number`")}rejectDefaultOutsideSignature(){this.current.type==="="&&this.error("A default value is allowed only in the argument list of a function signature","For example `(x: number, k: number = 2) -> number`")}parseNamedElement(){let e;if(this.current.type==="IDENTIFIER"||this.current.type==="VERBATIM_STRING"){let n=this.current;if(this.lexer.peekToken().type===":"){e=n.value,this.advance(),this.advance();let r=this.parseUnionType();return r?this.createNode("named_element",{name:e,type:r}):void 0}}let i=this.parseUnionType();if(i)return this.createNode("named_element",{name:void 0,type:i})}parseListType(){if(this.current.type==="IDENTIFIER"){let e=this.current,i=this.lexer.peekToken().type==="<";switch(e.value){case"list":return i?(this.advance(),this.parseListTypeImpl()):void 0;case"vector":return i?(this.advance(),this.parseVectorType()):(this.advance(),this.createNode("vector",{elementType:this.createNode("primitive",{name:"number"}),dimension:void 0}));case"matrix":return i?(this.advance(),this.parseMatrixType()):(this.advance(),this.createNode("matrix",{elementType:this.createNode("primitive",{name:"number"}),dimensions:[this.createNode("dimension",{size:-1}),this.createNode("dimension",{size:-1})]}));case"tensor":return i?(this.advance(),this.parseTensorType()):(this.advance(),this.createNode("tensor",{elementType:this.createNode("primitive",{name:"number"})}));default:return}}}parseListTypeImpl(){let e=this.createNode("primitive",{name:"any"}),i;if(this.match("<")){if(i=this.parseDimensions(!0),!i){let n=this.parseUnionType();n&&(e=n,this.match("^")&&(i=this.parseCaretDimensions()))}this.expect(">")}return this.createNode("list",{elementType:e,dimensions:i})}parseVectorType(){let e=this.createNode("primitive",{name:"number"}),i;if(this.match("<")){if(this.current.type==="NUMBER_LITERAL"){let n=this.parseLengthLiteral();i=this.createNode("dimension",{size:n})}else{let n=this.parseUnionType();if(n&&(e=n,this.match("^"))){let r=this.parseCaretDimensions();r.length!==1&&this.error("A vector has exactly one dimension: write `matrix<…>` for two dimensions, `tensor<…>` for more"),i=r[0]}}this.expect(">")}return this.createNode("vector",{elementType:e,dimension:i})}parseMatrixType(){let e=this.createNode("primitive",{name:"number"}),i;if(this.match("<")){if(i=this.parseDimensions(!0),!i){let n=this.parseUnionType();n&&(e=n,this.match("^")&&(i=this.parseCaretDimensions()))}this.expect(">")}else i=[this.createNode("dimension",{size:null}),this.createNode("dimension",{size:null})];return this.createNode("matrix",{elementType:e,dimensions:i})}parseTensorType(){let e=this.createNode("primitive",{name:"number"}),i;if(this.match("<")){let n=this.parseUnionType();n&&(e=n,this.match("^")&&(i=this.parseCaretDimensions())),this.current.type==="IDENTIFIER"&&/^x/.test(this.current.value)&&this.error("A tensor type has no leading shape: write the shape after the cell type, `tensor<number^(2x3x4)>`"),this.expect(">")}return this.createNode("tensor",{elementType:e,dimensions:i})}parseDimensions(e=!1){let i=this.parseDimensionGroup(e);if(!i)return;let n=[...i];for(;;){let r=this.current;if(r.type==="IDENTIFIER"&&r.value.length>1&&r.value.startsWith("x")){this.advance();let o=r.value.slice(1),s=o.split("x"),a=s[s.length-1]==="";if(a&&s.pop(),(a||s.some(l=>l===""))&&/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(o)){n.push(this.createNode("dimension",{size:null,name:o}));continue}n.push(...this.dimensionsOfSegments(s,r)),a&&n.push(...this.parseDimensionGroupAfterX())}else if(r.type==="IDENTIFIER"&&r.value==="x")this.advance(),n.push(...this.parseDimensionGroupAfterX());else break}return n}parseDimensionGroupAfterX(){let e=this.parseDimensionGroup(!1);return e||this.error("Expected a positive integer literal, `?` or a dimension variable after x","For example: `2x3`, `2x?`, or `MxN` with `where M, N`"),e}parseDimensionGroup(e){if(this.match("?"))return[this.createNode("dimension",{size:null})];if(this.current.type==="NUMBER_LITERAL"){if(/^0[xX]/.test(this.current.value)){let l=this.current;return this._end=l.position+1,this.lexer.resumeAt(l.position+1,l.line,l.column+1),this.current=this.lexer.consumeToken(),[this.createNode("dimension",{size:0})]}let a=this.parseLengthLiteral();return[this.createNode("dimension",{size:a})]}if(this.current.type!=="IDENTIFIER")return;let i=this.current,n=i.value;if(this.isTypeVariable(n)){if(e){let a=this.lexer.peekToken();if(!(a.type==="IDENTIFIER"&&(a.value==="x"||/^x[A-Za-z0-9_?]/.test(a.value))))return}return this.advance(),[this.createNode("dimension",{size:null,name:n})]}let r=n.split("x"),o=r.length>1&&r[r.length-1]==="";if(o&&r.pop(),e&&r.length<2&&!o||e&&!r.every(a=>this.isDimensionSegment(a)))return;if(!e&&(o||r.some(a=>a==="")))return this.advance(),[this.createNode("dimension",{size:null,name:n})];this.advance();let s=this.dimensionsOfSegments(r,i);return o&&s.push(...this.parseDimensionGroupAfterX()),s}isDimensionSegment(e){return/^[0-9]+$|^0[bB][01]+$/.test(e)||this.isTypeVariable(e)}dimensionsOfSegments(e,i){return e.map(n=>{if(/^0X/.test(n)&&this.hexLengthError(n,i),/^[0-9]+$/.test(n))return this.createNode("dimension",{size:this.checkedLength(Number(n),n,i)});if(/^0[bB][01]+$/.test(n))return this.createNode("dimension",{size:this.checkedLength(Number(BigInt(`0b${n.slice(2)}`)),n,i)});if(/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(n))return this.createNode("dimension",{size:null,name:n});this.errorAtToken(i,n===""?"Expected a positive integer literal, `?` or a dimension variable between the `x` separators":`Expected a positive integer literal, \`?\` or a dimension variable in a length slot, but got \`${n}\``,"A dimension variable must be declared in the `where` clause. For example: `(x: list<T^N>) -> T where T, N`")})}parseCaretDimensions(){let e=this.match("("),i=this.parseDimensions();return i||this.error("Expected a positive integer, `?` or a dimension variable after ^","For example `list<integer^3>`, `matrix<integer^(2x3)>`, or `vector<T^N> where T, N`"),e&&this.expect(")"),i}parseTupleType(){if(this.current.type==="IDENTIFIER"&&this.current.value==="tuple"){if(this.lexer.peekToken().type!=="<")return;this.advance(),this.expect("<");let e=[];if(this.current.type!==">"){let i=this.parseNamedElement();i||this.error("Expected tuple element"),this.rejectDefaultOutsideSignature(),e.push(i);let n=i.name!==void 0;for(;this.match(",");){let r=this.parseNamedElement();r||this.error("Expected tuple element"),this.rejectDefaultOutsideSignature(),n&&!r.name&&this.error("All tuple elements should be named, or none. Previous elements were named, but this one isn't."),!n&&r.name&&this.error("All tuple elements should be named, or none. Previous elements were not named, but this one is."),e.push(r)}}return this.expect(">"),this.createNode("tuple",{elements:e})}}startsFieldList(){if(this.current.type!=="{")return!1;let e=this.current.position,i=this.lexer.saveState(),n=this.current,r=this._end,o;try{this.advance();let s=this.current;s.type==="}"?o=!0:s.type!=="IDENTIFIER"&&s.type!=="VERBATIM_STRING"?o=!1:(this.advance(),o=this.current.type===":")}finally{this.lexer.restoreState(i),this.current=n,this._end=r}return o?!this.blockFollows||this.blockFollowsFieldList(e):!1}blockFollowsFieldList(e){let i=this.lexer.input,n=0,r=e;for(;r<i.length;r++){let s=i[r];if(s==='"'||s==="`"){for(r+=1;r<i.length&&i[r]!==s;)r+=i[r]==="\\"?2:1;if(r>=i.length)return!1;continue}if(s==="{")n+=1;else if(s==="}"&&(n-=1,n===0))break}if(r>=i.length)return!1;let o=r+1;for(;o<i.length&&/\s/.test(i[o]);)o+=1;return o>=i.length?!1:i[o]==="{"||/^where\b/.test(i.slice(o))}parseFieldList(e){let i=[];if(this.expect("{"),this.current.type!=="}")do{let n=this.parseRecordEntry();n||this.error(`Expected ${e} field`),n.optional===!0&&e==="object"&&this.error("An object field cannot be optional","Every field of an object type holds a value; declare the field with a type that admits the value you need"),i.push(n)}while(this.match(","));return this.expect("}"),i}parseRecordType(){if(this.current.type==="IDENTIFIER"&&this.current.value==="record"){let e=this.current;this.advance();let i=[];return this.startsFieldList()?i=this.parseFieldList("record"):this.current.type==="<"&&this.errorAtToken(e,"A record type is written with braces: `record{key: type, …}`","For example `record{x: integer, y: integer}`","record-type-angle-brackets"),this.createNode("record",{entries:i})}}parseObjectType(){if(this.current.type!=="IDENTIFIER"||this.current.value!=="object")return;let e=this.current;this.advance();let i=[];return this.startsFieldList()?(i=this.parseFieldList("object"),i.length>0&&!this.allowObjectType&&this.errorAtToken(e,"An `object{…}` type may only be the definition of a named type","Object types are nominal: declare one with `type Person = object{…}` (not `type alias`), then refer to `Person` here","object-type-not-inline")):this.current.type==="<"&&this.errorAtToken(e,"An object type is written with braces: `object{field: type, …}`","For example `type Person = object{name: string, age: integer}`","object-type-angle-brackets"),this.createNode("object",{entries:i})}parseArrayType(){if(this.current.type!=="IDENTIFIER"||this.current.value!=="array"||this.lexer.peekToken().type!=="<")return;this.advance(),this.expect("<");let e=this.parseUnionType();return e||this.error("Expected the cell type of `array<T>`"),this.current.type==="^"&&this.error("An array type states no dimensions: write `array<T>`","An array has one dimension and its length is not part of its type"),this.current.type===","&&this.error("`array<T>` takes exactly one type argument, the cell type","For example `array<integer<0..255>>`"),this.expect(">"),this.createNode("array",{elementType:e})}parseRecordEntry(){let e;if(this.current.type==="IDENTIFIER")e=this.advance().value;else if(this.current.type==="VERBATIM_STRING")e=this.advance().value;else return;this.expect(":");let i=this.parseUnionType();i||this.error("Expected value type");let n=this.match("?");return this.createNode("record_entry",{key:e,valueType:i,...n?{optional:!0}:{}})}parseDictionaryType(){if(this.current.type==="IDENTIFIER"&&this.current.value==="dictionary"){if(this.lexer.peekToken().type!=="<")return;this.advance();let e=this.createNode("primitive",{name:"any"});if(this.match("<")){let i=this.parseUnionType();i&&(e=i),this.expect(">")}return this.createNode("dictionary",{valueType:e})}}parseSetType(){if(this.current.type==="IDENTIFIER"&&this.current.value==="set"){if(this.lexer.peekToken().type!=="<")return;this.advance();let e=this.createNode("primitive",{name:"any"});if(this.match("<")){let i=this.parseUnionType();i&&(e=i),this.expect(">")}return this.createNode("set",{elementType:e})}}parseBroadcastableType(){if(this.current.type==="IDENTIFIER"&&this.current.value==="broadcastable"){this.advance();let e=this.createNode("primitive",{name:"any"});if(this.match("<")){let i=this.parseUnionType();i&&(e=i),this.expect(">")}return this.createNode("broadcastable",{elementType:e})}}parseCallbackType(){this.current.type!=="IDENTIFIER"||this.current.value!=="callback"||this.lexer.peekToken().type==="<"&&this.error("The `callback<…>` constructor was retired: write the arrow directly (e.g. `(T) any -> boolean`) — callback operands are admitted by compatibility, not subtyping")}parseCollectionType(){if(this.current.type==="IDENTIFIER"){let e=this.current.value==="indexed_collection",i=this.current.value==="collection";if(e||i){if(this.lexer.peekToken().type!=="<")return;this.advance();let n=this.createNode("primitive",{name:"any"});if(this.match("<")){let r=this.parseUnionType();r&&(n=r),this.expect(">")}return this.createNode("collection",{elementType:n,indexed:e})}}}parseExpressionType(){if(this.current.type==="IDENTIFIER"&&this.current.value==="expression"){if(this.lexer.peekToken().type!=="<")return;this.advance(),this.expect("<");let e=this.expect("IDENTIFIER").value;return this.expect(">"),this.createNode("expression",{operator:e})}}parseSymbolType(){if(this.current.type==="IDENTIFIER"&&this.current.value==="symbol"){if(this.lexer.peekToken().type!=="<")return;this.advance(),this.expect("<");let e=this.expect("IDENTIFIER").value;return this.expect(">"),this.createNode("symbol",{name:e})}}parseNumericType(){if(this.current.type==="IDENTIFIER"){let e=["real","rational","integer"];if(this.current.value==="ℕ")return this.advance(),this.createNode("numeric",{baseType:"integer",lowerBound:this.createNode("value",{value:0,valueType:"number"})});let i=FSt(this.current.value);if(e.includes(i)){this.advance();let n=i;if(this.match("<")){let r=this.parseValue(),o=!1,s=!1;if(this.match("<..")){o=!0;let u=this.current;u.type==="<"&&(this.advance(),this.current.position!==u.position+1&&this.error("Invalid numeric type","The `<` marker must touch its bound"),s=!0)}else this.match("..<")?s=!0:this.expect("..");let a=this.parseValue();this.expect(">"),o&&r===void 0&&this.error("Invalid numeric type","An open lower bound needs a bound value"),s&&a===void 0&&this.error("Invalid numeric type","An open upper bound needs a bound value");let l=r?.value??-1/0,g=a?.value??1/0;(Number.isNaN(l)||Number.isNaN(g))&&this.error("Invalid numeric type","Lower and upper bounds must be valid numbers");for(let u of[r,a])u!==void 0&&u.valueType!=="number"&&u.valueType!=="infinity"&&this.error("Invalid numeric type","Lower and upper bounds must be valid numbers");return l>g&&this.error(`Invalid range: ${l}..${g}`,"The lower bound must be less than the upper bound"),(o&&!Number.isFinite(l)||s&&!Number.isFinite(g))&&this.error("Invalid numeric type","An open bound must be a finite number"),this.createNode("numeric",{baseType:n,lowerBound:r,upperBound:a,...o?{lowerOpen:!0}:{},...s?{upperOpen:!0}:{}})}return this.createNode("numeric",{baseType:n})}}}parsePrimitiveType(){if(this.current.type==="IDENTIFIER"){let e=FSt(this.current.value);if(gL.has(e)){if(e==="type"){let i=this.lexer.saveState(),n=this.current;this.advance();let r=this.current.type==="IDENTIFIER";if(this.lexer.restoreState(i),this.current=n,r)return}return this.advance(),this.createNode("primitive",{name:e})}}}parseValue(){let e,i;switch(this.current.type){case"STRING_LITERAL":e=this.advance().value,i="string";break;case"NUMBER_LITERAL":e=this.parseNumberLiteral(),i="number";break;case"TRUE":this.advance(),e=!0,i="boolean";break;case"FALSE":this.advance(),e=!1,i="boolean";break;case"NAN":this.advance(),e=NaN,i="nan";break;case"INFINITY":case"PLUS_INFINITY":this.advance(),e=1/0,i="infinity";break;case"MINUS_INFINITY":this.advance(),e=-1/0,i="infinity";break;case"COMPLEX_INFINITY":this.advance(),e=Yli,i="complex_infinity";break;default:return}return this.createNode("value",{value:e,valueType:i})}parseTypeReference(){let e=this.current.type==="IDENTIFIER"&&this.current.value==="type";if(e&&(this._sawForwardRef=!0,this.advance()),this.current.type==="IDENTIFIER"){let i=this.current,n=this.advance().value,r=this.parseTypeArguments();return this.typeResolver.resolve(n)?this.createNode("type_reference",{name:n,isForward:e,args:r}):e&&this.typeResolver.forward(n)?this.createNode("type_reference",{name:n,isForward:!0,args:r}):(e||this.errorAtToken(i,`Unknown type "${n}"`,"Syntax error. The type was not recognized."),this.createNode("type_reference",{name:n,isForward:e,args:r}))}}parseTypeArguments(){if(this.current.type!=="<")return;if(this.advance(),this.current.type===">")return this.advance(),[];let e=[];do{let i=this.parseUnionType();i||this.error("Expected a type argument"),e.push(i)}while(this.match(","));return this.current.type!==">"&&this.error("Expected `>` to close the type arguments","For example `Pair<integer>`"),this.advance(),e}},udt=new WeakSet,Wrn=4096,Hfe=new Map;
var Rrn=4096,Tfe=new Map;







var Xrn=class{typeResolver;_typeVarScopes=[];constructor(e,i){this.typeResolver=e??{forward:()=>{},resolve:()=>{},get names(){return[]}},i!==void 0&&i.length>0&&this._typeVarScopes.push(i)}buildType(e){return Vrn(e,this)}visitFunctionSignature(e){let i=[],n=[],r,o;for(let l of e.arguments){let g=this.buildNamedElement(l.element);switch(l.default!==void 0&&(g.default=Object.freeze({...l.default})),l.modifier){case"optional":n.push(g);break;case"variadic_zero":r=g,o=0;break;case"variadic_one":r=g,o=1;break;default:i.push(g);break}}let s=this.buildType(e.returnType),a={kind:"signature",args:i.length>0?i:void 0,result:s};return e.effects!==void 0&&(a.effects=e.effects),n.length>0&&(a.optArgs=n),r&&(a.variadicArg=r,a.variadicMin=o),a}visitConstrainedType(e){let i=e.typeParams.map(o=>{let s={name:o.name};if(o.bound!==void 0){let a=this.buildType(o.bound);a!=="unknown"&&(s.bound=a)}return o.protocols!==void 0&&o.protocols.length>0&&(s.protocols=o.protocols),s}),n=i.map(o=>o.name).filter(o=>this._valueNames.delete(o));this._typeVarScopes.push(i);let r;try{r=this.buildType(e.body)}finally{this._typeVarScopes.pop()}for(let o of i)this._valueNames.has(o.name)&&(o.kind="value");r=odt(r,Trn(i));for(let o of i)this._valueNames.delete(o.name);for(let o of n)this._valueNames.add(o);if(typeof r=="string"||r.kind!=="signature")throw new _c("unsupported-variable-position","A `where` clause can only quantify a function signature. To constrain one arm of an overload set, parenthesize it: `((list<T>) -> T where T) & …`");return{...r,typeParams:i}}variableBound(e){for(let i=this._typeVarScopes.length-1;i>=0;i--){let n=this._typeVarScopes[i].find(r=>r.name===e);if(n!==void 0)return n.bound??"any"}}visitTypeVariable(e){return this._valueNames.has(e.name)||this.typeParameter(e.name)?.kind==="value"?{kind:"variable",name:e.name,value:!0}:{kind:"variable",name:e.name}}_valueNames=new Set;typeParameter(e){for(let i=this._typeVarScopes.length-1;i>=0;i--){let n=this._typeVarScopes[i].find(r=>r.name===e);if(n!==void 0)return n}}markValueVariable(e){this.typeParameter(e)!==void 0&&this._valueNames.add(e)}buildDimensions(e){let i=e.map(r=>this.buildDimension(r));if(e.every(r=>r.name===void 0))return{dimensions:i};let n=e.map(r=>r.name);for(let r of n)r!==void 0&&this.markValueVariable(r);return{dimensions:i,dimensionVariables:n}}visitUnionType(e){return{kind:"union",types:e.types.map(i=>this.buildType(i))}}visitIntersectionType(e){return{kind:"intersection",types:e.types.map(i=>this.buildType(i))}}visitNegationType(e){return{kind:"negation",type:this.buildType(e.type)}}visitGroupType(e){return this.buildType(e.type)}visitListType(e){let i=this.buildType(e.elementType);if(e.dimensions===void 0)return{kind:"list",elements:i,dimensions:void 0};let n=this.buildDimensions(e.dimensions);if(EX("list",i,n),n.dimensions.length>=2){let r=ni({kind:"list",elements:i,...n});throw new Error(`A list type has one axis at most, its length (\`list<T^n>\`), but this type has ${n.dimensions.length} axes. Write \`${r}\` instead`)}return{kind:"list",elements:i,...n}}visitVectorType(e){let i=this.buildType(e.elementType);if(e.dimension!==void 0){let n=this.buildDimensions([e.dimension]);return EX("vector",i,n),{kind:"list",elements:i,...n}}return EX("vector",i,{dimensions:[-1]}),{kind:"list",elements:i,dimensions:[-1]}}visitMatrixType(e){let i=this.buildType(e.elementType);if(e.dimensions){let n=this.buildDimensions(e.dimensions);if(EX("matrix",i,n),!n.dimensionVariables?.some(r=>r!==void 0&&this.typeParameter(r)===void 0)&&n.dimensions.length!==2){let r=n.dimensions.length,o=ni({kind:"list",elements:i,...n});throw new Error(`A matrix type has two axes, but this type has ${r} ${r===1?"axis":"axes"}. Write \`${o}\` instead`)}return{kind:"list",elements:i,...n}}return EX("matrix",i,{dimensions:[-1,-1]}),{kind:"list",elements:i,dimensions:[-1,-1]}}visitTensorType(e){let i=this.buildType(e.elementType);if(e.dimensions!==void 0){let n=this.buildDimensions(e.dimensions);return EX("tensor",i,n),{kind:"list",elements:i,...n}}return EX("tensor",i),{kind:"list",elements:i,dimensions:null}}visitTupleType(e){return{kind:"tuple",elements:e.elements.map(i=>this.buildNamedElement(i))}}visitRecordType(e){if(e.entries.length===0)return"record";let i=Object.create(null),n=[];for(let r of e.entries)i[r.key]=this.buildType(r.valueType),r.optional===!0&&n.push(r.key);return l2(i,n)}visitObjectType(e){if(e.entries.length===0)return"object";let i=Object.create(null);for(let n of e.entries)i[n.key]=this.buildType(n.valueType);return{kind:"object",elements:i}}visitArrayType(e){return{kind:"array",elements:this.buildType(e.elementType)}}visitDictionaryType(e){return{kind:"dictionary",values:this.buildType(e.valueType)}}visitSetType(e){return{kind:"set",elements:this.buildType(e.elementType)}}visitBroadcastableType(e){return{kind:"broadcastable",elements:this.buildType(e.elementType)}}visitCollectionType(e){let i=this.buildType(e.elementType);return e.indexed?{kind:"indexed_collection",elements:i}:{kind:"collection",elements:i}}visitExpressionType(e){return{kind:"expression",operator:e.operator}}visitSymbolType(e){return{kind:"symbol",name:e.name}}visitNumericType(e){if(!e.lowerBound&&!e.upperBound)return e.baseType;let i=e.lowerBound?this.buildValue(e.lowerBound):-1/0,n=e.upperBound?this.buildValue(e.upperBound):1/0;return i===-1/0&&n===1/0?e.baseType:tk(e.baseType,i,n,e.lowerOpen===!0,e.upperOpen===!0)}visitPrimitiveType(e){return e.name}visitTypeReference(e){let i=this.typeResolver.resolve(e.name),n=Hrn(i);if(e.isForward&&e.args===void 0&&n!==void 0&&n.def===void 0&&n.typeParams===void 0&&BSt(n,0),e.args!==void 0||n?.typeParams!==void 0){let r=this.applyTypeReference(e,n);if(r!==void 0)return r}if(i)return i;if(e.isForward){let r=this.typeResolver.forward(e.name);if(r)return r}return e.name}applyTypeReference(e,i){let n=e.name,r=i?.typeParams,o=e.args;if(o===void 0&&QY("generic-alias-arity",`The type "${n}" is generic: it takes ${r.length} type argument${r.length===1?"":"s"} (write \`${n}<…>\`)`),i===void 0)return;if(e.isForward&&i.def===void 0&&r===void 0)return BSt(i,o.length),tQe(i,o.map(l=>this.buildType(l)));r===void 0&&(i.def===void 0&&QY("generic-alias-forward-reference",`The type "${n}" is a forward reference and cannot take type arguments`),QY("generic-alias-arity",`The type "${n}" is not generic: it takes no type arguments, but ${o.length} ${o.length===1?"was":"were"} given`)),i.alias===!0&&i.def===void 0&&QY("generic-alias-self-reference",`The generic type alias "${n}" cannot refer to itself: a generic alias is expanded eagerly, so its body has no definition to expand into yet`),o.length!==r.length&&QY("generic-alias-arity",`The type "${n}" takes ${r.length} type argument${r.length===1?"":"s"}, but ${o.length} ${o.length===1?"was":"were"} given`);let s=Object.create(null),a=[];for(let l=0;l<r.length;l++){let g=this.buildType(o[l]),u=r[l];if(u.kind==="value")if(typeof g=="object"&&g.kind==="variable"){let d=J7(this.typeParameter(g.name)?.bound),I=J7(u.bound);Y2e(d,I)||QY("generic-alias-bound",`The variable \`${g.name}\`, whose bound is \`${ni(d)}\`, does not satisfy the bound \`${ni(I)}\` of the value parameter \`${u.name}\` of "${n}"`),this.markValueVariable(g.name),g={kind:"variable",name:g.name,value:!0}}else{let d=J7(u.bound);Y2e(g,d)||QY("type-argument-kind",`The parameter \`${u.name}\` of "${n}" is a value parameter (a length): its argument must be a value such as \`3\`, a variable of the enclosing \`where\` clause, or a range within \`${ni(d)}\`, not \`${ni(g)}\``)}let c=u.bound;u.kind!=="value"&&c!==void 0&&this.checkArgumentBound(n,g,u),s[u.name]=g,a.push(g)}return i.alias!==!0?tQe(i,a):ma(i.def,s)}checkArgumentBound(e,i,n){let r=n.bound,o=i,s=Vr(i);if(s.size>0){let l=Object.create(null);for(let g of s)l[g]=this.variableBound(g)??"any";o=ma(i,l)}if(Y2e(o,r))return;let a=s.size>0?` (an open argument is admitted by its own declared bound, \`${ni(o)}\`)`:"";QY("generic-alias-bound",`The type argument \`${ni(i)}\` does not satisfy the bound \`${ni(r)}\` of the parameter \`${n.name}\` of "${e}"${a}`)}visitValue(e){return{kind:"value",value:e.value}}buildNamedElement(e){let i=this.buildType(e.type);return e.name?{name:e.name,type:i}:{type:i}}buildDimension(e){return e.size??-1}buildValue(e){return e.value}isAnyType(e){return e==="any"||typeof e=="object"&&"kind"in e&&e.kind==="primitive"&&"name"in e&&e.name==="any"}};



var gQe=typeof process>"u"?new Set:new Set((Gli?.CE_CACHE_OFF??"").split(",").map(t=>t.trim()).filter(t=>t.length>0)),zrn=gQe.size>0;
var D2e=new Map,uQe=2048,cQe=new WeakMap,X2e=new Map;










var Jrn=/^(inout|in|out)\s+(?=[a-zA-Z_])/;

var jrn=new Set(["list","set","tuple","record","dictionary","collection","indexed_collection","signature","object","array"]),XSt={number:fYe,infinity:[],nan:[],complex:["imaginary","real","rational","integer"],imaginary:[],real:["rational","integer"],rational:["integer"],integer:[],any:tdt,unknown:[],nothing:[],missing:[],never:[],error:[],value:Rli,scalar:edt,collection:qct,indexed_collection:Sli,list:["range"],range:[],set:[],tuple:[],record:[],object:[],array:[],dictionary:["record"],function:[],symbol:[],boolean:[],string:[],character:[],color:[],regexp:[],residue:[],measurement:[],quantity:[],enclosure:[],type:[],expression:kli},Lre=(()=>{let t={},e=i=>{if(t[i])return t[i];let n=new Set([i]);t[i]=n;for(let r of XSt[i])if(r!==i)for(let o of e(r))n.add(o);return n};for(let i of Object.keys(XSt))e(i);return t})();

var HSt=new Map,rz=null,j0=1/0;
var hL;

var L3=null,OJ=null,Orn=32,PJ=0,TSt=256;
var KSt=new WeakMap,Prn=0;

var dxe=null;
var dQe=0;






var FV=null;



var UJ;


var DV=Object.assign(Object.create(null),{list:Wli,set:bIe,dictionary:R2e,collection:UUe,indexed_collection:k2e});
var eon=8,ton=512;


var HO,ion=1e5,non=512;









var eKe=4,H2e=256,IQe=Object.freeze({kind:"list",elements:"any"});



var QJ=null;
































var pQe;



var iMt=t=>t==="nothing"||t==="unknown";
var hon=new Set(["scalar","value","function","expression","collection","indexed_collection","list","set","tuple","record","object","dictionary","map","any"]);







var nMt=["infinity","integer","rational","real","imaginary","complex","nan","number","list","record","object","array","dictionary","set","tuple","indexed_collection","collection","scalar","value","function","expression"],rMt=new Map;


brn({isSubtype:ie,widen:sn,narrow:dA,cannotHoldAList:ls,joinUnresolvedArm:O6});



























var hgi=2;
var mxe=new WeakMap;













var GIe="the type `missing` cannot be declared: `Missing` is a result only (of a selection with no match or an accessor out of range); declare the type of the present value and read an absent one with `IsMissing` or `Coalesce`";
























var pxe=Object.freeze({kind:"list",elements:"any"});




var yA=8;




























var rKe=new Set(["integer","rational","real"]);





var Bon={},oKe=typeof process<"u"&&Bon?.CE_TYPE_FACTS_ASSERT==="1",Son=Si("matrix"),Mon=Si("vector"),lMt=class{constructor(e,i){this.type=e,this.cacheable=i}type;cacheable;known=0;yes=0;no=0;shapeKnown=!1;cachedShape;get numericScalar(){return this.read(0)}get integer(){return this.read(1)}get rational(){return this.read(2)}get real(){return this.read(3)}get imaginary(){return this.read(4)}get complex(){return this.read(5)}get belowNumber(){return this.read(6)}get couldBeNumber(){return this.read(7)}get finite(){return this.read(8)}get nan(){return this.read(9)}get infinity(){return this.read(10)}get extendedReal(){return this.read(11)}get couldBeNonReal(){return this.read(12)}get collection(){return this.read(13)}get indexed(){return this.read(14)}get tupleShaped(){return this.read(15)}get matrix(){return this.read(16)}get vector(){return this.read(17)}get containsMissing(){return this.read(18)}get unknownOrAny(){return this.read(19)}get numberMembership(){return this.read(20)}get infinityMembership(){return this.read(21)}get shape(){if(!this.cacheable)return sKe(this.type);if(this.shapeKnown||(this.cachedShape=sKe(this.type),this.shapeKnown=!0),oKe&&this.cachedShape!==sKe(this.type))throw new Error("Stale type shape fact");return this.cachedShape}get finiteCollection(){return this.shape!==void 0?!0:void 0}read(e){if(!this.cacheable)return this.compute(e);let i=1<<e;if((this.known&i)===0){let r=this.computeFromFacts(e);if(this.known|=i,r===!0?this.yes|=i:r===!1&&(this.no|=i),oKe&&r!==this.compute(e))throw new Error(`Incorrect derived type fact ${e}`);return r}let n=(this.yes&i)!==0?!0:(this.no&i)!==0?!1:void 0;if(oKe&&n!==this.compute(e))throw new Error(`Stale type fact ${e}`);return n}computeFromFacts(e){let i=this.type;if(typeof i=="object"&&i.kind==="numeric"&&(e>=1&&e<=6||e===9||e===10))return Li(i.type).read(e);switch(e){case 8:return this.complex?!0:this.infinity||this.nan?!1:void 0;case 11:return this.real||ie(i,wg);case 12:return ie("complex",i)||this.belowNumber&&!this.real;case 20:return i==="unknown"||i==="any"?void 0:this.belowNumber?!0:this.couldBeNumber?void 0:!1;case 21:return i==="unknown"||i==="any"?void 0:this.infinity?!0:yn(i,"infinity")?!1:void 0;default:return this.compute(e)}}compute(e){let i=this.type;switch(e){case 0:return kle(i);case 1:return ie(i,"integer");case 2:return ie(i,"rational");case 3:return ie(i,"real");case 4:return ie(i,"imaginary");case 5:return ie(i,"complex");case 6:return ie(i,"number");case 7:return!yn(i,"number");case 8:return ie(i,"complex")?!0:ie(i,"infinity")||ie(i,"nan")?!1:void 0;case 9:return ie(i,"nan");case 10:return ie(i,"infinity");case 11:return ie(i,"real")||ie(i,wg);case 12:return xon(i);case 13:return ie(i,Yr)?!0:yn(i,Yr)?!1:void 0;case 14:return ie(i,Wr)?!0:yn(i,Wr)?!1:void 0;case 15:{let n=De(i);return n==="tuple"||typeof n=="object"&&n.kind==="tuple"}case 16:return ie(i,Son);case 17:return ie(i,Mon);case 18:return aa(i);case 19:return i==="unknown"||i==="any";case 20:return gMt(i,"number");case 21:return gMt(i,"infinity")}}};

var uMt=new Map,cMt=new WeakMap,dMt=new WeakSet;


var Won={lo:-1/0,hi:1/0},IMt=4,Q7=22250738585072014e-324;

var xQe=new Set(["integer","rational","real"]),hMt=Symbol("no interval"),mMt=new Map,pMt=new WeakMap;


var fMt=134217729;

var Ngi=new Float64Array(1),Ron=new BigUint64Array(Ngi.buffer);


























var mh={interval:0,empty:1,entire:2,singularPole:3,singularJump:4,partial:5,boolTrue:6,boolFalse:7,boolMaybe:8,error:9},Mgi=(t,e)=>Object.prototype.hasOwnProperty.call(t,e);











var Gdt=class{constructor(e,i){this.done=e,this.error=i}done;error};


var xdt=1024,Ore=64;




var ZMt=new WeakMap,wMt=!0,jon=0,GMt=32;









var nK="0.212.0",Xle="0.212.0";



























var Wm={lo:!1,hi:!1},BIe={lo:!0,hi:!0},Bdt={lo:!0,hi:!1},gsn={lo:!1,hi:!0};



















var Ogi=64;





var Zsn=(t,e)=>{let i=Fh(t[1]);if(i===void 0)return Wm;let n=Math.max(Math.abs(i.lo),Math.abs(i.hi));return i.lo>0?Qf(e.lo===0,e.hi===n):i.hi<0?Qf(e.lo===-n,e.hi===0):Wm};













var Hle=wr(Ea(wsn,dsn)),SIe=wr(Ea(Ugi,Isn)),Bsn=wr(Gsn),fL=wr(Ea(Qgi,msn)),AQ=wr(Ea($gi,Asn)),Ssn=wr(Ea(Nsn,bsn));wr(Ugi);wr(Qgi);var KD=wr($gi);
var pp={lo:NaN,hi:NaN};







var Vsn={lo:1,hi:1};




var RMt=12;



















var ean=t=>{if(t.some(n=>typeof n!="object"||n===null))return{lo:!1,hi:!1};let e=pL(t[0]),i=pL(t[1]);return e===void 0||i===void 0?{lo:!1,hi:!1}:AI(e)||AI(i)?{lo:!1,hi:!1}:i.lo===i.hi||NIe(i)?{lo:!1,hi:!1}:iui(e,i)===void 0?{lo:!1,hi:!1}:{lo:!0,hi:!0}};



var bQ=1.4616321449683622,MIe=.8856031944108887,oan=19,uKe=1e-280;





var YMt=[-.504083008264455,-1.573498473162391,-2.610720868444145,-3.635293366436901,-4.653163765628266,-5.667162441556885,-6.678418213073426,-7.687788325031709,-8.695764163640956,-9.702672540001863];








var L2e=4096;

var dan=4096;










var van=wr(Ea(Msn,Csn)),Zan=wr(Ea(Rsn,psn)),$7=wr(Ea(Wdt,ysn)),sui=Ea(eui,vsn),aui=wr(sui),wan=wr(Fsn),Gan=wr(tui),wxe=wr(Xsn);
var Nan=wr(xan);
var _X={e:NaN,digits:NaN},San=wr(Ban),Man=wr(Ea(Hsn,G2(0,1/0))),Wan=wr(Ea(Tsn,Mdt())),Ran=wr(Ea(zsn,Mdt(10))),kan=wr(Ea(Ksn,Mdt(2))),Yan=wr(Lsn),Van=wr(Esn),Fan=wr(Jsn),lui=wr(jsn),Dan=wr(Osn),Xan=wr(Psn),Han=wr(Usn),Tan=wr(Qsn),zan=wr(Ea(tan,ik(gE,ik(Zsn,ean)))),Kan=wr(ian),Lan=wr(nan),Ean=wr(ran),Jan=wr(by(Rdt)),_an=wr(by(aan)),jan=wr(Ea(uan,gE)),Oan=wr(Ea(can,gE)),Pan=wr(Ea(Ian,gE)),Uan=wr(Ea(han,gE)),Qan=wr(Ea(man,gE)),$an=wr(pan),qan=wr(Ea(fan,ik(aN,G2(-1,1)))),eln=wr(Ea(Can,G2(0,2))),tln=wr(Ea(Aan,aN,8)),iln=wr(Ea(ban,ik(gE,G2(0,1/0)))),nln=wr(Ea(yan,G2(0,1/0),2)),Jb=2*Math.PI,op=Math.PI,e2=Math.PI/2,kQe=3*Math.PI/2;



var sln=12246467991473532e-32;




























var IKe=[4.49341,7.72525,10.90412,14.06619,17.22076,20.3713,23.51945,26.66605,29.8116,32.95639].map(t=>{for(let e=0;e<8;e++)t-=(t*Math.cos(t)-Math.sin(t))/(-t*Math.sin(t));return t}),wln=4,DMt=1e-9;
var Gxe=[],xxe=[];for(let t=1;t<=20;t++)Gxe.push(Math.sqrt(2*t)),xxe.push(Math.sqrt(2*t-1));var xln=Math.abs(Nle(Gxe[Gxe.length-1])-.5),Nln=Math.abs(Ble(xxe[xxe.length-1])-.5),Bln=4e-15,Sln=16*Number.MIN_VALUE;


var Rln=wr(Ea(rln,ik(aN,G2(-1,1)))),kln=wr(Ea(oln,G2(-1,1))),Yln=wr(Ea(lln,aN)),Vln=wr(by(gln)),Fln=wr(by(uln)),Dln=wr(by(cln)),Xln=wr(Ea(gui,aN)),Hln=wr(Ea(uui,G2(0,1/0))),Tln=wr(Ea(dln,aN)),zln=wr(by(Iln)),Kln=wr(Ea(kdt,aN)),Lln=wr(Ea(Ydt,G2(1,1/0))),Eln=wr(Ea(hln,ik(aN,G2(-1,1)))),Jln=wr(Ea(cui,aN)),_ln=wr(Ea(dui,G2(0,1/0))),jln=wr(Ea(Iui,aN)),Oln=wr(by(mln)),Pln=wr(by(pln)),Uln=wr(by(fln)),Qln=wr(by(Cln)),$ln=wr(by(Aln)),qln=wr(Ea(bln,ik(G2(0,1),MQe(0,1)))),egn=wr(by(yln)),tgn=wr(by(vln)),ign=wr(by(Zln)),ngn=wr(Ea(Gln,G2(-1/0,1))),mui=ik(aN,ik(MQe(1/0,.5),MQe(-1/0,-.5))),rgn=wr(Ea(Mln,mui)),ogn=wr(Ea(Wln,mui));





















var hKe=new Map,Cgn="UndecidedConditionError";






var vgn=wr(Agn),Zgn=wr(ygn),Vdt=256,Fdt=65536,Aui=16,wgn=4*Fdt,zle=0,FQe=0;














var Mgn=wr(Ngn),Wgn=wr(Sgn);






var Fgn=wr(Ygn);
var Mr={...Zsi(),ok:Ji,point:Aw,containsExtremum:Kv,unionResults:$6,mergeDomainClip:Lgi,isPoint:qon,containsZero:NIe,isPositive:esn,isNegative:Ndt,isNonNegative:tsn,isNonPositive:isn,width:nsn,midpoint:rsn,getValue:KZ,unwrap:pL,unwrapOrPropagate:dr,enclose:ssn,stripEnclosure:asn,finiteOperand:lsn,add:Hle,sub:SIe,mul:fL,div:AQ,negDiv:Ssn,negate:Bsn,sqrt:van,square:Zan,pow:$7,powInterval:aui,powReal:San,powRational:wan,powRealBranch:Gan,nthRoot:wxe,nthRootInterval:Nan,exp:Man,ln:Wan,log10:Ran,log2:kan,abs:Yan,floor:Van,ceil:Fan,round:lui,fract:Dan,trunc:Xan,min:Han,max:Tan,mod:zan,remainder:Kan,heaviside:Lan,sign:Ean,gamma:Jan,gammaln:_an,factorial:jan,factorial2:Oan,binomial:Pan,gcd:Uan,lcm:Qan,chop:$an,erf:qan,erfc:eln,lambertw:tln,exp2:iln,hypot:nln,at:Fgn,points:Vgn,rangeCount:Dgn,sin:Rln,cos:kln,tan:Yln,cot:Vln,sec:Fln,csc:Dln,asin:Xln,acos:Hln,atan:Tln,atan2:zln,sinh:Kln,cosh:Lln,tanh:Eln,asinh:Jln,acosh:_ln,atanh:jln,acot:Oln,acsc:Pln,asec:Uln,coth:Qln,csch:$ln,sech:qln,acoth:egn,acsch:tgn,asech:ign,sinc:ngn,fresnelS:rgn,fresnelC:ogn,less:agn,lessEqual:lgn,greater:ggn,greaterEqual:ugn,equal:pui,notEqual:cgn,and:fui,or:dgn,not:Ign,decided:hgn,number:mgn,atLeast:pgn,atMost:fgn,undecided:YYe,piecewise:vgn,hull:bgn,res:VQe,restrict:Bxe,isAbsent:Tle,coalesce:Cui,clamp:Zgn,integrate:Mgn,integrateClosed:Wgn};




























































var Io={zero:ss(0n),one:ss(1n),add:(t,e)=>t.denominator===e.denominator?ss(t.numerator+e.numerator,t.denominator):ss(t.numerator*e.denominator+e.numerator*t.denominator,t.denominator*e.denominator),neg:t=>({numerator:-t.numerator,denominator:t.denominator}),mul:(t,e)=>ss(t.numerator*e.numerator,t.denominator*e.denominator),inv:t=>ss(t.denominator,t.numerator),isZero:t=>t.numerator===0n,fromInteger:t=>ss(t)},Ls=class extends Error{constructor(e){super(e),this.reason=e}reason},gu=class extends Error{},vA=class{constructor(e=2e6,i){if(this.limit=e,this.check=i,!Number.isSafeInteger(e)||e<0)throw new RangeError("Invalid polynomial work limit")}limit;check;operations=0;tick(e=1){if(this.operations+=e,this.operations>this.limit)throw new Ls("operation-limit");this.check?.()}},id=class{constructor(e,i=new vA){this.field=e,this.work=i}field;work;trim(e){let i=e.length;for(;i&&this.field.isZero(e[i-1]);)i--;return e.slice(0,i)}add(e,i){return this.work.tick(Math.max(e.length,i.length)),this.trim(Array.from({length:Math.max(e.length,i.length)},(n,r)=>this.field.add(e[r]??this.field.zero,i[r]??this.field.zero)))}sub(e,i){return this.add(e,i.map(n=>this.field.neg(n)))}scale(e,i){return this.work.tick(e.length),this.trim(e.map(n=>this.field.mul(n,i)))}mul(e,i){if(!e.length||!i.length)return[];let n=Array(e.length+i.length-1).fill(this.field.zero),r=i.map(o=>!this.field.isZero(o));for(let o=0;o<e.length;o++)if(this.work.tick(i.length),!this.field.isZero(e[o]))for(let s=0;s<i.length;s++){if(!r[s])continue;let a=this.field.mul(e[o],i[s]);n[o+s]=this.field.isZero(n[o+s])?a:this.field.add(n[o+s],a)}return this.trim(n)}divrem(e,i){let n=this.trim(i);if(!n.length)throw new RangeError("Polynomial division by zero");let r=this.trim(e);if(r.length<n.length)return[[],r];let o=Array(Math.max(0,r.length-n.length+1)).fill(this.field.zero),s=n[n.length-1],a=s===this.field.one||this.field.isZero(this.field.add(s,this.field.neg(this.field.one))),l=a?void 0:this.field.inv(s);for(;r.length>=n.length;){this.work.tick(n.length);let g=r.length-n.length,u=a?r[r.length-1]:this.field.mul(r[r.length-1],l);o[g]=u;for(let c=0;c<n.length-1;c++)r[c+g]=this.field.add(r[c+g],this.field.neg(this.field.mul(u,n[c])));for(r.pop();r.length&&this.field.isZero(r[r.length-1]);)r.pop()}return[this.trim(o),r]}exactDivide(e,i){let[n,r]=this.divrem(e,i);if(r.length)throw new gu("Non-exact polynomial division");return n}monic(e){let i=this.trim(e);return i.length?this.scale(i,this.field.inv(i[i.length-1])):[]}gcd(e,i){let n=this.trim(e),r=this.trim(i);for(;r.length;)[n,r]=[r,this.divrem(n,r)[1]];return this.monic(n)}derivative(e){return this.trim(e.slice(1).map((i,n)=>this.field.mul(i,this.field.fromInteger(BigInt(n+1)))))}powmod(e,i,n){if(i<0n)throw new RangeError("Negative polynomial exponent");let r=[this.field.one],o=this.divrem(e,n)[1];for(;i;)i&1n&&(r=this.divrem(this.mul(r,o),n)[1]),i>>=1n,i&&(o=this.divrem(this.mul(o,o),n)[1]);return this.divrem(r,n)[1]}inverseMod(e,i){let n=this.trim(i),r=this.trim(e),o=[],s=[this.field.one];for(;r.length;){let[a,l]=this.divrem(n,r);[n,r]=[r,l],[o,s]=[s,this.sub(o,this.mul(a,s))]}if(n.length!==1)throw new RangeError("Polynomial is not invertible");return this.divrem(this.scale(o,this.field.inv(n[0])),i)[1]}squareFree(e){let i=this.monic(e);if(i.length<=1)return[];let n=this.gcd(i,this.derivative(i)),r=this.exactDivide(i,n),o=[];for(let s=1;r.length>1;s++){let a=this.gcd(r,n),l=this.exactDivide(r,a);l.length>1&&o.push({polynomial:l,multiplicity:s}),r=a,n=this.exactDivide(n,a)}if(n.length>1)throw new RangeError("Square-free decomposition requires characteristic zero");return o}};

var bw=class extends id{constructor(e,i=new vA){super(aun(e),i),this.prime=e}prime;fromIntegers(e){return this.trim(e.map(this.field.fromInteger))}mul(e,i){if(!e.length||!i.length)return[];let n=Array(e.length+i.length-1).fill(0);for(let r=0;r<e.length;r++)if(this.work.tick(),!!e[r]){this.work.tick(i.length);for(let o=0;o<i.length;o++)n[r+o]=(n[r+o]+e[r]*i[o])%this.prime}return this.trim(n)}divrem(e,i){let n=this.trim(i);if(!n.length)throw new RangeError("Polynomial division by zero");let r=this.trim(e),o=Array(Math.max(0,r.length-n.length+1)).fill(0),s=this.field.inv(n[n.length-1]);for(let a=o.length-1;a>=0;a--){this.work.tick();let l=r[a+n.length-1]*s%this.prime;if(l){o[a]=l,this.work.tick(n.length);for(let g=0;g<n.length;g++){let u=(r[g+a]-l*n[g])%this.prime;r[g+a]=u<0?u+this.prime:u===0?0:u}}}return[this.trim(o),this.trim(r)]}},Lui=(t,e,i)=>{let n=new bw(e,i),r=n.field,o=n.fromIntegers(t);if(o.length<2||o[o.length-1]!==1)throw new RangeError("Expected a monic nonconstant polynomial");if(n.gcd(o,n.derivative(o)).length!==1)throw new RangeError("Expected a square-free polynomial");let s=o.length-1;if(s===1)return[o.map(BigInt)];let a=Array.from({length:s},()=>Array(s).fill(0)),l=n.powmod([0,1],BigInt(e),o),g=[1];for(let I=0;I<s;I++){for(let h=0;h<s;h++)a[h][I]=r.add(g[h]??0,h===I?e-1:0);g=n.divrem(n.mul(g,l),o)[1]}let u=[];for(let I=0;I<s;I++){let h=u.length,m=h;for(;m<s&&a[m][I]===0;)m++;if(m===s)continue;[a[h],a[m]]=[a[m],a[h]];let p=r.inv(a[h][I]);for(let f=I;f<s;f++)a[h][f]=r.mul(a[h][f],p);for(let f=0;f<s;f++){if(f===h||a[f][I]===0)continue;i.tick(s-I);let C=a[f][I];for(let A=I;A<s;A++){let b=(a[f][A]-C*a[h][A])%e;a[f][A]=b<0?b+e:b===0?0:b}}u.push(I)}let c=[];for(let I=0;I<s;I++){if(u.includes(I))continue;let h=Array(s).fill(0);h[I]=1;for(let m=0;m<u.length;m++)h[u[m]]=r.neg(a[m][I]);c.push(n.trim(h))}let d=[o];for(let I of c)if(!(I.length<=1))for(let h=0;h<e&&d.length<c.length;h++){let m=[];for(let p of d){if(p.length===2){m.push(p);continue}let f=n.gcd(p,n.sub(I,[h]));f.length>1&&f.length<p.length?m.push(f,n.exactDivide(p,f)):m.push(p)}d=m}if(d.length!==c.length)throw new gu("Incomplete Berlekamp decomposition");return d.map(I=>I.map(BigInt))},lun=t=>{let e=t.numerator,i=t.denominator;return e<0n?-((-2n*e+i)/(2n*i)):(2n*e+i)/(2n*i)};




var DYe=["Error","'missing'"];















































var _fe={__proto__:null,Q:1e30,R:1e27,Y:1e24,Z:1e21,E:1e18,P:1e15,T:1e12,G:1e9,M:1e6,k:1e3,h:100,da:10,d:.1,c:.01,m:.001,µ:1e-6,μ:1e-6,n:1e-9,p:1e-12,f:1e-15,a:1e-18,z:1e-21,y:1e-24,r:1e-27,q:1e-30},PMt=new Set(["m","g","s","A","K","mol","cd","Hz","N","Pa","J","W","C","V","F","ohm","Ω","S","Wb","T","H","lm","lx","Bq","Gy","Sv","kat","eV","L","bar"]),ZQ={__proto__:null,m:{dimension:[1,0,0,0,0,0,0,0],scale:1},kg:{dimension:[0,1,0,0,0,0,0,0],scale:1},g:{dimension:[0,1,0,0,0,0,0,0],scale:.001},s:{dimension:[0,0,1,0,0,0,0,0],scale:1},A:{dimension:[0,0,0,1,0,0,0,0],scale:1},K:{dimension:[0,0,0,0,1,0,0,0],scale:1},mol:{dimension:[0,0,0,0,0,1,0,0],scale:1},cd:{dimension:[0,0,0,0,0,0,1,0],scale:1},Hz:{dimension:[0,0,-1,0,0,0,0,0],scale:1},N:{dimension:[1,1,-2,0,0,0,0,0],scale:1},Pa:{dimension:[-1,1,-2,0,0,0,0,0],scale:1},J:{dimension:[2,1,-2,0,0,0,0,0],scale:1},W:{dimension:[2,1,-3,0,0,0,0,0],scale:1},C:{dimension:[0,0,1,1,0,0,0,0],scale:1},V:{dimension:[2,1,-3,-1,0,0,0,0],scale:1},F:{dimension:[-2,-1,4,2,0,0,0,0],scale:1},ohm:{dimension:[2,1,-3,-2,0,0,0,0],scale:1},Ω:{dimension:[2,1,-3,-2,0,0,0,0],scale:1},S:{dimension:[-2,-1,3,2,0,0,0,0],scale:1},Wb:{dimension:[2,1,-2,-1,0,0,0,0],scale:1},T:{dimension:[0,1,-2,-1,0,0,0,0],scale:1},H:{dimension:[2,1,-2,-2,0,0,0,0],scale:1},lm:{dimension:[0,0,0,0,0,0,1,0],scale:1},lx:{dimension:[-2,0,0,0,0,0,1,0],scale:1},Bq:{dimension:[0,0,-1,0,0,0,0,0],scale:1},Gy:{dimension:[2,0,-2,0,0,0,0,0],scale:1},Sv:{dimension:[2,0,-2,0,0,0,0,0],scale:1},kat:{dimension:[0,0,-1,0,0,1,0,0],scale:1},degC:{dimension:[0,0,0,0,1,0,0,0],scale:1,offset:273.15,exact:{scale:[1,1],offset:[27315,100]}},degF:{dimension:[0,0,0,0,1,0,0,0],scale:5/9,offset:459.67,exact:{scale:[5,9],offset:[45967,100]}},min:{dimension:[0,0,1,0,0,0,0,0],scale:60},h:{dimension:[0,0,1,0,0,0,0,0],scale:3600},d:{dimension:[0,0,1,0,0,0,0,0],scale:86400},wk:{dimension:[0,0,1,0,0,0,0,0],scale:604800},ha:{dimension:[2,0,0,0,0,0,0,0],scale:1e4},L:{dimension:[3,0,0,0,0,0,0,0],scale:.001},t:{dimension:[0,1,0,0,0,0,0,0],scale:1e3},eV:{dimension:[2,1,-2,0,0,0,0,0],scale:1602176634e-28},Da:{dimension:[0,1,0,0,0,0,0,0],scale:16605390666e-37},au:{dimension:[1,0,0,0,0,0,0,0],scale:149597870700},deg:{dimension:[0,0,0,0,0,0,0,0],scale:Math.PI/180,piMultiple:{factor:[1,180],power:1}},rad:{dimension:[0,0,0,0,0,0,0,0],scale:1},grad:{dimension:[0,0,0,0,0,0,0,0],scale:Math.PI/200,piMultiple:{factor:[1,200],power:1}},turn:{dimension:[0,0,0,0,0,0,0,0],scale:2*Math.PI,piMultiple:{factor:[2,1],power:1}},arcmin:{dimension:[0,0,0,0,0,0,0,0],scale:Math.PI/10800,piMultiple:{factor:[1,10800],power:1}},arcsec:{dimension:[0,0,0,0,0,0,0,0],scale:Math.PI/648e3,piMultiple:{factor:[1,648e3],power:1}},percent:{dimension:[0,0,0,0,0,0,0,0],scale:.01},ppm:{dimension:[0,0,0,0,0,0,0,0],scale:1e-6},dB:{dimension:[0,0,0,0,0,0,0,0],scale:Math.LN10/20},Np:{dimension:[0,0,0,0,0,0,0,0],scale:1},in:{dimension:[1,0,0,0,0,0,0,0],scale:.0254},ft:{dimension:[1,0,0,0,0,0,0,0],scale:.3048},yd:{dimension:[1,0,0,0,0,0,0,0],scale:.9144},mi:{dimension:[1,0,0,0,0,0,0,0],scale:1609.344},lb:{dimension:[0,1,0,0,0,0,0,0],scale:.45359237},oz:{dimension:[0,1,0,0,0,0,0,0],scale:.028349523125},gal:{dimension:[3,0,0,0,0,0,0,0],scale:.003785411784},qt:{dimension:[3,0,0,0,0,0,0,0],scale:.000946352946},pt:{dimension:[3,0,0,0,0,0,0,0],scale:.000473176473},cup:{dimension:[3,0,0,0,0,0,0,0],scale:.0002365882365},atm:{dimension:[-1,1,-2,0,0,0,0,0],scale:101325},bar:{dimension:[-1,1,-2,0,0,0,0,0],scale:1e5},cal:{dimension:[2,1,-2,0,0,0,0,0],scale:4.184},kWh:{dimension:[2,1,-2,0,0,0,0,0],scale:36e5},Å:{dimension:[1,0,0,0,0,0,0,0],scale:1e-10},USD:{dimension:[0,0,0,0,0,0,0,1],scale:1},cent:{dimension:[0,0,0,0,0,0,0,1],scale:.01}};

var qui=new Set(["dB","Np"]);





var fun=new Map(["N","J","W","Pa","Hz","C","V","F","ohm","S","Wb","T","H","lm","lx","Gy","kat"].map(t=>[ZQ[t].dimension.join(","),t]));


var Aun=new Set(["deg","grad","turn","arcmin","arcsec","dB"].map(t=>ZQ[t]));


var jfe=new Map;
















var Xu=class{get bignumRe(){}bignumReAt(e){return this.bignumRe}im;get bignumIm(){}bignumImAt(e){return this.bignumIm}isZeroWithTolerance(e){return this.isZero}roundToPrecision(e){return this}valueOf(e){if(!this.isComplex){let i=e===void 0?this.bignumRe:this.bignumReAt(e);return i?i.toNumber():this.re}return this.toString(e)}[Symbol.toPrimitive](e){return e==="string"?this.toString():this.valueOf()}toJSON(){if(!this.isComplex){let e=this.re;if(Number.isFinite(e))return e}return this.N().toString()}print(){let e=console.log;e?.(this.toString())}},CKe=Object.freeze([0,1]),Xn=class Ic extends Xu{rational;radical;im=0;imRational=CKe;imRadical=1;factory;constructor(e,i){if(super(),this.factory=i,typeof e=="number"){if(Number.isFinite(e)&&!Number.isSafeInteger(e)){this.rational=[BigInt(e),BigInt(1)],this.radical=1;return}this.rational=[e,1],this.radical=1;return}if(typeof e=="bigint"){if(e<=BigInt(Number.MAX_SAFE_INTEGER)&&e>=BigInt(Number.MIN_SAFE_INTEGER)){this.rational=[Number(e),1],this.radical=1;return}this.rational=[e,BigInt(1)],this.radical=1;return}let n=e.rational?[...e.rational]:[1,1];this.rational=n,this.radical=e.radical??1,this.radical<=Ks&&this.radical>=1,(e.imRational!==void 0||e.imRadical!==void 0)&&(this.imRational=e.imRational?[...e.imRational]:[1,1],this.imRadical=e.imRadical??1,this.imRadical<=Ks&&this.imRadical>=1),this.normalize()}get type(){return this.isNaN?"nan":this.isPositiveInfinity||this.isNegativeInfinity?"infinity":this.isComplex?ka(this.rational)?"imaginary":"complex":this.radical!==1?(ka(this.rational),"real"):Kc(this.rational)?"integer":"rational"}get isExact(){return!0}get asExact(){return this}toJSON(){return this.isNaN?"NaN":this.isPositiveInfinity?"PositiveInfinity":this.isNegativeInfinity?"NegativeInfinity":this.isZero?0:this.isOne?1:this.isNegativeOne?-1:this.isComplex?["Complex",ka(this.rational)?0:bKe(this.rational,this.radical),bKe(this.imRational,this.imRadical)]:bKe(this.rational,this.radical)}clone(e){return new Ic(e,this.factory)}toString(){if(this.isZero)return"0";if(this.isOne)return"1";if(this.isNegativeOne)return"-1";if(this.isComplex){let e=AKe(this.imRational,this.imRadical),i=e==="1"?"i":e==="-1"?"-i":`${e}i`;if(ka(this.rational))return i;let n=AKe(this.rational,this.radical);return i.startsWith("-")?`(${n} - ${i.slice(1)})`:`(${n} + ${i})`}return AKe(this.rational,this.radical)}get sign(){return ka(this.rational)?0:Mfe(this.rational)?1:-1}get re(){return kre(this.rational)*Math.sqrt(this.radical)}get bignumRe(){return this._re(ne.precision)}get bignumIm(){return this._im(ne.precision)}bignumReAt(e){return this._re(e)}bignumImAt(e){return this._im(e)}_re(e){return this._bignumComponent(this.rational,this.radical,e)}_im(e){return this._bignumComponent(this.imRational,this.imRadical,e)}_bignumComponent(e,i,n){if(i===1){let s=L5(n);return e[1]===1||e[1]===1n?new ne(e[0]).toPrecision(s):eA(e)?new ne(e[0]).div(e[1],s):new ne(e[0]).div(new ne(e[1]),s)}let r=Math.max(n,25),o=r+10;return(eA(e)?new ne(e[0]).div(e[1],o):new ne(e[0]).div(new ne(e[1]),o))._mulToPrecision(new ne(i).sqrt(o),r)}get numerator(){return this.isComplex?this:this.rational[1]==1?this:this.clone({rational:eA(this.rational)?[this.rational[0],1]:[this.rational[0],BigInt(1)],radical:this.radical})}get denominator(){return this.isComplex?this.clone(1):eA(this.rational)?this.clone(this.rational[1]):this.clone({rational:[this.rational[1],BigInt(1)]})}_toFloat(e){return this.isComplex?this.factory({re:this._re(e),im:this._im(e)}):this.factory(this._re(e))}normalize(){let e=this;if(Number.isInteger(this.radical)&&this.radical>0&&Number.isFinite(this.radical),(this.imRational!==CKe||this.imRadical!==1)&&this._normalizeIm(),isNaN(this.radical)){e.rational=[NaN,1],e.radical=1,this.isComplex&&this._clearIm();return}let[i,n]=this.rational;if(n==0){e.rational=i==0||Number.isNaN(i)||this.isComplex?[NaN,1]:[i>0?1/0:-1/0,1],e.radical=1,this.isComplex&&this._clearIm();return}if(typeof i=="number"&&!Number.isFinite(i)){let r=i/Number(n);e.rational=[Number.isNaN(r)?NaN:r,1],e.radical=1,Number.isNaN(r)&&this.isComplex&&this._clearIm();return}if(this.radical===0||i===0){e.rational=[0,1],e.radical=1;return}if(this.radical>=4){let[r,o]=qR(this.radical,2);r!==1&&(e.rational=wl(this.rational,[r,1])),e.radical=o}e.rational=nm(this.rational),this.isComplex&&(!Number.isFinite(this.rational[0])||(this.radical,this.imRadical))}_clearIm(){let e=this;e.imRational=CKe,e.imRadical=1,e.im=0}_normalizeIm(){let e=this;Number.isInteger(this.imRadical)&&this.imRadical>=0&&Number.isFinite(this.imRadical);let[i,n]=this.imRational;if(isNaN(this.imRadical)||n==0||typeof i=="number"&&!Number.isFinite(i)){e.rational=[NaN,1],e.radical=1,this._clearIm();return}if(this.imRadical===0||i===0){this._clearIm();return}if(this.imRadical>=4){let[r,o]=qR(this.imRadical,2);r!==1&&(e.imRational=wl(this.imRational,[r,1])),e.imRadical=o}e.imRational=nm(this.imRational),e.im=kre(this.imRational)*(this.imRadical===1?1:Math.sqrt(this.imRadical))}get isNaN(){return Number.isNaN(this.rational[0])}get isPositiveInfinity(){return this.rational[0]==1/0}get isNegativeInfinity(){return this.rational[0]==-1/0}get isComplexInfinity(){return!1}get isComplex(){return!ka(this.imRational)}get isZero(){return!this.isComplex&&ka(this.rational)}get isOne(){return this.rational[0]!==this.rational[1]||this.radical!==1?!1:!this.isComplex}get isNegativeOne(){return this.rational[0]!==-this.rational[1]||this.radical!==1?!1:!this.isComplex}sgn(){if(!this.isComplex&&!Number.isNaN(this.rational[0]))return ka(this.rational)?0:Mfe(this.rational)?1:-1}N(e=ne.precision){if(this.isZero||this.isOne||this.isNegativeOne)return this;if(!this.isComplex){if(this.rational[1]==1&&this.radical===1){if(!Number.isFinite(Number(this.rational[0]))){let i=this.factory(this._re(e));if(i.bignumRe===void 0)return i}return this}return this.factory(this._re(e))}return this._toFloat(e)}neg(){return this.isComplex?this.clone({rational:ka(this.rational)?this.rational:XC(this.rational),radical:this.radical,imRational:XC(this.imRational),imRadical:this.imRadical}):this.isZero?this:this.clone({rational:XC(this.rational),radical:this.radical})}inv(e=ne.precision){if(this.isNaN)return this;if(this.isPositiveInfinity||this.isNegativeInfinity)return this.clone(0);if(this.isZero)return this.clone(1/0);if(this.isOne)return this;if(this.isNegativeOne)return this;if(this.isComplex){if(ka(this.rational)){let[s,a]=this.imRational;return this.clone({rational:[0,1],imRational:XC(wl([BigInt(a),BigInt(1)],Yre([BigInt(s)*BigInt(this.imRadical),BigInt(1)]))),imRadical:this.imRadical})}let i=this.rational,n=this.imRational,r=this.radical,o=Yre(wl(MC(wl(i,i),wl(n,n)),[r,1]));return this.clone({rational:wl(i,o),radical:r,imRational:XC(wl(n,o)),imRadical:r})}return this.clone({rational:wl([BigInt(this.rational[1]),BigInt(1)],Yre([BigInt(this.rational[0])*BigInt(this.radical),BigInt(1)])),radical:this.radical})}add(e,i=ne.precision){if(typeof e=="number")return e===0?this:this.isComplex?Number.isInteger(e)&&this.radical===1&&this.imRadical===1?this.clone({rational:MC(this.rational,[e,1]),imRational:this.imRational,imRadical:1}):this._toFloat(i).add(e,i):Number.isInteger(e)&&this.radical===1?this.clone({rational:MC(this.rational,[e,1])}):this.factory(this._re(i)).add(e,i);if(e.isZero&&e.isExact)return this;if(this.isZero)return e;if(!(e instanceof Ic))return e.add(this,i);if(!this.isComplex&&!e.isComplex)return this.radical===e.radical?this.clone({rational:MC(this.rational,e.rational),radical:this.radical}):this.factory(this._re(i)).add(e,i);let n=Ofe({rat:this.rational,rad:this.radical},{rat:e.rational,rad:e.radical});if(n!==null){let r=Ofe({rat:this.imRational,rad:this.imRadical},{rat:e.imRational,rad:e.imRadical});if(r!==null&&qMt(n,r))return this.clone({rational:n.rat,radical:n.rad,imRational:r.rat,imRadical:r.rad})}return this._toFloat(i).add(e,i)}sub(e,i=ne.precision){return this.add(e.neg(),i)}mul(e,i=ne.precision){if(e===0)return this.isPositiveInfinity||this.isNegativeInfinity||this.isNaN?this.clone(NaN):this.clone(0);if(e===1)return this;if(e===-1)return this.neg();if(typeof e=="number"){if(Number.isInteger(e))return this.isComplex?this.clone({rational:wl(this.rational,[e,1]),radical:this.radical,imRational:wl(this.imRational,[e,1]),imRadical:this.imRadical}):this.clone({rational:wl(this.rational,[e,1]),radical:this.radical});if(!this.isComplex){let c=this.factory(this._re(i));return c.bignumRe===void 0&&$R(c.re)&&Number.isFinite(e)?this.factory(this._re(i).mul(e)):c.mul(e,i)}return this._toFloat(i).mul(e,i)}if(e instanceof ne)return this.factory(e).mul(this,i);if(e.isComplex&&!(e instanceof Ic))return e.mul(this,i);if(e.isZero)return this.isPositiveInfinity||this.isNegativeInfinity||this.isNaN?this.clone(NaN):e;if(e.isExact&&e.isOne)return this;if(e.isExact&&e.isNegativeOne)return this.neg();if(e.isNaN)return e;if(this.isZero)return e.isPositiveInfinity||e.isNegativeInfinity||e.isComplexInfinity||e.isNaN?this.clone(NaN):this;if(this.isOne)return e;if(this.isNegativeOne)return e.neg();if(!(e instanceof Ic))return e.mul(this,i);if(!this.isComplex&&!e.isComplex){let c=BigInt(this.radical)*BigInt(e.radical);if(c>BigInt(Ks)){let d=yKe(c,1n);return d===null?this.factory(this._re(i)).mul(e,i):this.clone({rational:wl(wl(this.rational,e.rational),d.rational),radical:d.radical})}return this.clone({rational:wl(this.rational,e.rational),radical:Number(c)})}let n={rat:this.rational,rad:this.radical},r={rat:this.imRational,rad:this.imRadical},o={rat:e.rational,rad:e.radical},s={rat:e.imRational,rad:e.imRadical},a=Pfe(n,o),l=Pfe(r,s),g=Pfe(n,s),u=Pfe(r,o);if(a!==null&&l!==null&&g!==null&&u!==null){let c=Ofe(a,Gun(l)),d=Ofe(g,u);if(c!==null&&d!==null&&qMt(c,d))return this.clone({rational:c.rat,radical:c.rad,imRational:d.rat,imRadical:d.rad})}return this._toFloat(i).mul(e,i)}div(e,i=ne.precision){if(typeof e=="number")return e===1?this:e===-1?this.neg():e===0?this.isNaN||this.isZero?this.clone(NaN):this.isComplex?this.factory({im:1/0}):this.clone(this.sign*(1/0)):this.isComplex?this.clone({rational:wl(this.rational,[1,e]),radical:this.radical,imRational:wl(this.imRational,[1,e]),imRadical:this.imRadical}):this.clone({rational:wl(this.rational,[1,e]),radical:this.radical});if(this.isNaN)return this;if(e.isExact&&e.isOne)return this;if(e.isExact&&e.isNegativeOne)return this.neg();if(this.isZero)return e.isZero?this.clone(NaN):e.isNaN?e:this;if(e.isNaN)return e;if(e.isZero)return this.isComplex?this.factory({im:1/0}):this.clone(this.sign*(1/0));let n;if(e instanceof Ic)n=e;else{let s=this._toFloat(i);if(!this.isComplex&&!e.isComplex&&s.bignumRe===void 0&&$R(s.re)&&Number.isFinite(e.re)){let a=e.re;return this.factory(this._re(i).div(a,L5(i)))}return s.bignumRe===void 0&&(this.isComplex||e.isComplex)&&Number.isFinite(e.re)&&Number.isFinite(e.im)&&LQe(this,i)?this.factory(aci(this._re(i),this.isComplex?this._im(i):new ne(0),new ne(e.re),new ne(e.im),i)):s.div(e,i)}if(this.isComplex||n.isComplex){let s=n.inv(i);return s instanceof Ic?this.mul(s,i):this._toFloat(i).div(n,i)}if(n.isPositiveInfinity||n.isNegativeInfinity)return this.clone(this.isPositiveInfinity||this.isNegativeInfinity?NaN:0);let r=wl(this.rational,[BigInt(n.rational[1]),BigInt(n.rational[0])*BigInt(n.radical)]),o=BigInt(this.radical)*BigInt(n.radical);if(o>BigInt(Ks)){let s=yKe(o,1n);return s===null?this.factory(this._re(i)).div(n,i):this.clone({rational:wl(r,s.rational),radical:s.radical})}return this.clone({rational:r,radical:Number(o)})}pow(e,i=ne.precision){if(this.isNaN)return this;if(typeof e=="number"&&isNaN(e))return this.clone(NaN);if(this.isOne&&(typeof e=="number"?Number.isFinite(e):e instanceof Xu?!e.isNaN&&Number.isFinite(e.re):Number.isFinite(e.re)&&Number.isFinite(e.im)))return this;if(e instanceof Xu){if(e.isNaN)return this.clone(NaN);if(e.isZero)return this.clone(1);if(e.isOne)return this;if(e.isComplex)e={re:e.re,im:e.im};else{if(e instanceof Ic){if(e.radical===1&&e.rational[0]==1)return this.root(Number(e.rational[1]),i);if(e.radical===1&&e.rational[1]!=1){let n=Number(e.rational[0]),r=Number(e.rational[1]);if(Number.isSafeInteger(n)&&Number.isSafeInteger(r)){let o=this.root(r,i);if(o.isExact){let s=o.pow(n,i);if(s.isExact)return s}}}}e=e.re}}if(e===.5)return this.sqrt(i);if(typeof e=="object"&&("re"in e||"im"in e))return this._toFloat(i).pow(e,i);if(this.isPositiveInfinity){if(e===-1)return this.clone(0);if(e===1/0)return this.clone(1/0);if(e===-1/0)return this.clone(0)}else if(this.isNegativeInfinity&&e===1/0)return this.clone(NaN);if((e===1/0||e===-1/0)&&(this.isOne||this.isNegativeOne))return this.clone(NaN);if(e===1)return this;if(e===-1)return this.inv(i);if(e===0)return this.clone(1);if(this.isZero){if(e>0)return this;if(e<0)return this.factory({im:1/0})}if(e<0)return this.pow(-e,i).inv(i);if(this.isComplex){if(Number.isInteger(e)&&e<=1024){let n=this.clone(1),r=this,o=e;for(;o>0;)o%2===1&&(n=n.mul(r,i)),o=Math.floor(o/2),o>0&&(r=r.mul(r,i));return n}return this._toFloat(i).pow(e,i)}if(e%1===.5)return this.pow(Math.floor(e),i).mul(this.sqrt(i),i);if(this.radical>Ks||this.rational[0]>Ks||this.rational[0]<-Ks||this.rational[1]>Ks)return this.factory(this._re(i)).pow(e,i);if(this.sign<0){if(Number.isInteger(e)){let n=e%2===0?1:-1,r=BigInt(e),o=BigInt(this.radical)**BigInt(Math.floor(e/2));return this.clone({rational:[BigInt(n)*(-BigInt(this.rational[0]))**r*o,BigInt(this.rational[1])**r],radical:e%2===0?1:this.radical})}return this.factory({im:(-this.re)**e})}else if(Number.isInteger(e)){let n=BigInt(e),r=BigInt(this.radical)**BigInt(Math.floor(e/2));return this.clone({rational:[BigInt(this.rational[0])**n*r,BigInt(this.rational[1])**n],radical:e%2===0?1:this.radical})}return this.factory(this._re(i)).pow(e,i)}root(e,i=ne.precision){if(e===0)return this.clone(NaN);if(this.isNaN)return this;if(this.isZero)return this;if(e===1)return this;if(e===-1)return this.inv(i);if(this.isComplex)return this._toFloat(i).root(e,i);if(e<0)return this.root(-e,i).inv(i);if(e%1===.5)return this.pow(2,i).root(2*e,i);if(this.sign<0&&Number.isInteger(e)&&e%2===1)return this.neg().root(e,i).neg();if(this.sign<0&&Number.isInteger(e)&&e%2===0){if(e===2)return this.sqrt(i);if(e===4){let n=this.sqrt(i).sqrt(i);if(n instanceof Ic)return n}return this.factory(this._re(i)).root(e,i)}if(this.radical===1){if(this.sign>0&&Number.isInteger(e)){let[n,r]=this.rational,o=nWt(n,e);if(o!==null){let s=nWt(r,e);if(s!==null)return typeof o=="number"&&typeof s=="number"?this.clone({rational:[o,s]}):this.clone({rational:[BigInt(o),BigInt(s)]})}}return this.factory(this._re(i)).root(e,i)}return this.sign<0?this.factory({im:Math.pow(-this.re,1/e)}):this.factory(this._re(i)).root(e,i)}sqrt(e=ne.precision){if(this.isZero||this.isOne)return this;if(this.isComplex){if(this.radical===1&&this.imRadical===1){let i=this.rational,n=this.imRational,r=this.clone({rational:MC(wl(i,i),wl(n,n))}).sqrt(e);if(r instanceof Ic&&!r.isComplex&&r.radical===1){let o=[1,2],s=this.clone({rational:wl(MC(i,r.rational),o)}).sqrt(e),a=this.clone({rational:wl(MC(r.rational,XC(i)),o)}).sqrt(e);if(s instanceof Ic&&!s.isComplex&&a instanceof Ic&&!a.isComplex&&(s.isZero||s.radical===a.radical))return this.clone({rational:s.rational,radical:s.isZero?1:s.radical,imRational:Mfe(n)?a.rational:XC(a.rational),imRadical:a.radical})}}return this._toFloat(e).sqrt(e)}if(this.radical===1)if(eA(this.rational)){let[i,n]=this.rational;if(Math.abs(i*n)>Ks){let r=iWt(BigInt(Math.abs(i)),BigInt(n));return r?this._fromExactSqrt(r,i<0):this.factory(this._re(e)).sqrt(e)}return i>0?this.clone({radical:i*n,rational:[1,n]}):this.clone({rational:[0,1],imRational:[1,n],imRadical:-i*n})}else{let[i,n]=this.rational,r=iWt(i<0n?-i:i,n);if(r)return this._fromExactSqrt(r,i<0n);let o=this.factory(this._re(e));return i>0n&&(o.isPositiveInfinity||o.isZero)?this.factory(this._re(e).sqrt(e)):o.sqrt(e)}return this.factory(this._re(e)).sqrt(e)}_fromExactSqrt(e,i){return i?this.clone({rational:[0,1],imRational:e,imRadical:1}):this.clone({rational:e})}gcd(e){if(!(e instanceof Ic))return e.gcd(this);if(this.isOne||this.isComplex||e.isComplex||e.isOne)return this.clone(1);let i=zsi(this.rational,e.rational),n=a2(this.radical,e.radical);return this.clone({rational:i,radical:n})}abs(e=ne.precision){if(this.isComplex){if(ka(this.rational)){let s=this.imRational;return this.clone({rational:Mfe(s)?s:XC(s),radical:this.imRadical})}let i=this.rational,n=this.imRational,r=nm(wl([this.radical,1],MC(wl(i,i),wl(n,n)))),o=yKe(BigInt(r[0]),BigInt(r[1]));return o?this.clone(o):this.factory(this.clone({rational:r})._re(e)).sqrt(e)}return this.sign===-1?this.neg():this}ln(e,i=ne.precision){return this.isZero?this.clone(NaN):this.isPositiveInfinity?this.clone(1/0):this.isComplex?this._toFloat(i).ln(e,i):this.sign<0?this.clone(NaN):this.isOne?this.clone(0):this.isNegativeOne?this.factory({im:Math.PI}):this.factory(this._re(i)).ln(e,i)}exp(e=ne.precision){return this.isNaN?this.clone(NaN):this.isZero?this.clone(1):this.isComplex?this._toFloat(e).exp(e):this.isNegativeInfinity?this.clone(0):this.isPositiveInfinity?this.clone(1/0):this.factory(this._re(e)).exp(e)}_integerPart(e){let i=BigInt(this.rational[0]),n=BigInt(this.rational[1]);n<0n&&(i=-i,n=-n);let r;if(e==="round"){let o=2n*i+n,s=2n*n;r=o/s,o%s!==0n&&o<0n&&(r-=1n)}else r=i/n,i%n!==0n&&(e==="floor"&&i<0n&&(r-=1n),e==="ceil"&&i>0n&&(r+=1n));return this.clone({rational:[r,BigInt(1)],radical:1})}floor(){return this.isNaN||this.isComplex?this.clone(NaN):this.radical===1&&Kc(this.rational)?this:this.radical===1?this._integerPart("floor"):this.clone(Math.floor(this.re))}ceil(){return this.isNaN||this.isComplex?this.clone(NaN):this.radical===1&&Kc(this.rational)?this:this.radical===1?this._integerPart("ceil"):this.clone(Math.ceil(this.re))}round(){return this.isNaN||this.isComplex?this.clone(NaN):this.radical===1&&Kc(this.rational)?this:this.radical===1?this._integerPart("round"):this.clone(Math.round(this.re))}eq(e,i){if(typeof e=="number")return!this.isComplex&&this.radical===1&&Kc(this.rational)&&this.rational[0]==e;if(e instanceof Ic)return this.radical===e.radical&&this.rational[0]==e.rational[0]&&this.rational[1]==e.rational[1]&&this.imRadical===e.imRadical&&this.imRational[0]==e.imRational[0]&&this.imRational[1]==e.imRational[1];if(this.isComplex!==e.isComplex)return!1;if(e.bignumRe===void 0){let n=iP(this.rational);return $Mt(ka(this.rational),n,this.re,e.re)?this.isComplex?$Mt(!1,!1,this.im,e.im):!0:!1}return i??=ne.precision,this._re(i).eq(e.bignumRe)?this.isComplex?this._im(i).eq(e.bignumIm??e.im):!0:!1}_order(e,i){if(this.isComplex)return;let n=iP(this.rational);if(typeof e!="number"){if(e.isComplex||e.isNaN)return;if(e instanceof Ic)return Nun(this,e);if(n||e.isPositiveInfinity||e.isNegativeInfinity)return kxe(n?this.re:void 0,e.isPositiveInfinity?1/0:e.isNegativeInfinity?-1/0:0);let r=e.re;return tWt(this.re,r)??eWt(this._re(i??ne.precision),e.bignumRe??r)}if(!Number.isNaN(e))return n||!Number.isFinite(e)?kxe(n?this.re:void 0,e):Number.isSafeInteger(e)?xun(this,e):tWt(this.re,e)??eWt(this._re(i??ne.precision),e)}lt(e,i){if(this.isNaN)return!1;let n=this._order(e,i);return n===void 0?this._unorderedAnswer(e):n<0}lte(e,i){if(this.isNaN)return!1;let n=this._order(e,i);return n===void 0?this._unorderedAnswer(e):n<=0}gt(e,i){if(this.isNaN)return!1;let n=this._order(e,i);return n===void 0?this._unorderedAnswer(e):n>0}gte(e,i){if(this.isNaN)return!1;let n=this._order(e,i);return n===void 0?this._unorderedAnswer(e):n>=0}_unorderedAnswer(e){if(!this.isComplex)return typeof e=="number"?Number.isNaN(e)?!1:void 0:e.isNaN?!1:void 0}static sum(e,i,n){if(e.length===1)return e;if(e.some(u=>!u.isExact)){if(e.length===2)return[e[0].add(e[1],n)];let u=e.filter(d=>d.isExact),c=i(0);if(u.length>0)for(let d of Ic.sum(u,i,n))c=c.add(d,n);for(let d of e)d.isExact||(c=c.add(d,n));return[c]}let r=[0,1],o=[],s=[0,1],a=[],l=(u,c,d)=>{let I=u.findIndex(h=>h.radical===d);I===-1?u.push({multiple:c,radical:d}):u[I].multiple=MC(u[I].multiple,c)};for(let u of e){if(u.isNaN)return[new Ic(NaN,i)];if(!u.isZero&&u instanceof Ic){let c=u.rational;u.radical===1?s=MC(s,c):ka(c)||l(a,c,u.radical),u.isComplex&&(u.imRadical===1?r=MC(r,u.imRational):l(o,u.imRational,u.imRadical))}}if(!(!ka(r)||o.length>0)){for(let c=a.length-1;c>=0;c--)ka(a[c].multiple)&&a.splice(c,1);if(ka(s)&&a.length===0)return[new Ic(0,i)];let u=[];return a.length===0?u.push(new Ic({rational:s},i)):(a.push({multiple:s,radical:1}),u.push(...a.map(c=>new Ic({rational:c.multiple,radical:c.radical},i)))),u}let g=[];(!ka(s)||!ka(r))&&g.push(new Ic({rational:s,imRational:r},i));for(let u of a){if(ka(u.multiple))continue;let c=o.findIndex(d=>d.radical===u.radical&&!ka(d.multiple));c>=0?(g.push(new Ic({rational:u.multiple,radical:u.radical,imRational:o[c].multiple,imRadical:u.radical},i)),o.splice(c,1)):g.push(new Ic({rational:u.multiple,radical:u.radical},i))}for(let u of o)ka(u.multiple)||g.push(new Ic({rational:[0,1],imRational:u.multiple,imRadical:u.radical},i));return g.length===0?[new Ic(0,i)]:g}};


























var Mun=2**-500,Wun=2**500;








var nk=class gci extends Xu{decimal;constructor(e){if(super(),typeof e=="number")this.decimal=e,this.im=0;else if(e instanceof ne)this.decimal=e.toNumber(),this.im=0;else{let i=e.re===void 0?0:e.re instanceof ne?e.re.toNumber():e.re;this.decimal=i,this.im=e.im instanceof ne?e.im.toNumber():e.im??0,isFinite(this.im)||(this.decimal=this.im),isNaN(this.im)&&(this.im=0)}isNaN(this.im)}_makeExact(e){return new Xn(e,i=>this.clone(i))}get type(){return this.isNaN?"nan":this.isComplexInfinity?"infinity":this.isComplex?Number.isNaN(this.im)?"nan":Number.isFinite(this.decimal)?this.decimal===0?"imaginary":"complex":"infinity":Number.isFinite(this.decimal)?Number.isInteger(this.decimal)?"integer":"real":"infinity"}get isExact(){return!1}get asExact(){}toJSON(){return this.isNaN?"NaN":this.isPositiveInfinity?"PositiveInfinity":this.isNegativeInfinity?"NegativeInfinity":this.isComplexInfinity?"ComplexInfinity":this.isComplex?$ui([iS(this.decimal+0),iS(this.im+0)]):Qui(this.decimal)}toString(){if(this.isZero)return"0";if(this.isOne)return"1";if(this.isNegativeOne)return"-1";if(!this.isComplex)return KC(this.decimal);if(this.decimal===0)return this.im===1?"i":this.im===-1?"-i":`${KC(this.im)}i`;if(this.isComplexInfinity)return"~oo";let e="";return this.im===1?e="+ i":this.im===-1?e="- i":this.im>0?e=`+ ${KC(this.im)}i`:e=`- ${KC(-this.im)}i`,`(${KC(this.decimal)} ${e})`}clone(e){return new gci(e)}get re(){return this.decimal}get bignumRe(){}get numerator(){return this}get denominator(){return this._makeExact(1)}get isNaN(){return Number.isNaN(this.decimal)}get isPositiveInfinity(){return!Number.isFinite(this.decimal)&&this.decimal>0&&!this.isComplex}get isNegativeInfinity(){return!Number.isFinite(this.decimal)&&this.decimal<0&&!this.isComplex}get isComplexInfinity(){return!Number.isFinite(this.im)&&!Number.isNaN(this.im)}get isComplex(){return this.im!==0}get isZero(){return!this.isComplex&&this.decimal===0}isZeroWithTolerance(e){let i=e instanceof ne?e.toNumber():e;return Math.abs(this.im)<=i&&Math.abs(this.decimal)<i}get isOne(){return!this.isComplex&&this.decimal===1}get isNegativeOne(){return!this.isComplex&&this.decimal===-1}sgn(){if(!(this.isComplex||Number.isNaN(this.decimal)))return Math.sign(this.decimal)}N(){return this}neg(){return this.isNaN?this._makeExact(NaN):this.isZero?this:this.clone({re:-this.decimal,im:-this.im})}inv(){if(this.isNaN)return this._makeExact(NaN);if(this.isOne)return this;if(this.isNegativeOne)return this;if(!this.isComplex)return this.clone(1/this.decimal);if(Number.isFinite(this.decimal)&&Number.isFinite(this.im))return this.clone(zv(1,0,this.decimal,this.im));let e=this.re*this.re+this.im*this.im;return this.clone({re:this.decimal/e,im:-this.im/e})}add(e,i=ne.precision){return this.isNaN?this._makeExact(NaN):typeof e=="number"?e===0?this:this.clone({re:this.decimal+e,im:this.im}):e.isZero?this:this.isZero?this.clone({re:e.bignumReAt(i)??e.re,im:e.im}):this.clone({re:this.decimal+e.re,im:this.im+e.im})}sub(e,i=ne.precision){return this.add(e.neg(),i)}mul(e,i=ne.precision){if(this.isNaN)return this._makeExact(NaN);if(this.isZero)return e instanceof Xu&&(e.isPositiveInfinity||e.isNegativeInfinity||e.isComplexInfinity||e.isNaN)?this._makeExact(NaN):this;if(e instanceof ne&&(e=e.toNumber()),e===1)return this;if(e===-1)return this.neg();if(e===0)return this.isPositiveInfinity||this.isNegativeInfinity||this.isComplexInfinity?this._makeExact(NaN):this.clone(0);if(this.isOne)return typeof e=="number"||e instanceof ne?this.clone(e):this.clone({re:e.bignumReAt(i)??e.re,im:e.im});if(typeof e=="number")return!this.isNaN&&this.isComplex&&!Number.isFinite(e)&&!Number.isNaN(e)?this.clone({re:1/0,im:1/0}):this.isComplex?this.clone({re:this.decimal*e,im:this.im*e}):this.clone(this.decimal*e);if(this.isNegativeOne){let n=e.neg();return this.clone({re:n.bignumReAt(i)??n.re,im:n.im})}if(e.isOne)return this;if(e.isNegativeOne)return this.neg();if(e.isZero)return this.isPositiveInfinity||this.isNegativeInfinity||this.isComplexInfinity?this._makeExact(NaN):this.clone(0);if(!this.isNaN&&!e.isNaN&&(this.isComplexInfinity||e.isComplexInfinity||(this.isPositiveInfinity||this.isNegativeInfinity)&&e.isComplex||(e.isPositiveInfinity||e.isNegativeInfinity)&&this.isComplex))return this.clone({re:1/0,im:1/0});if(!this.isComplex&&!e.isComplex){let n=Fun(e);if(n!==null){let o=this.decimal*n[0];if(Number.isFinite(o)||!Number.isFinite(this.decimal))return this.clone(o/n[1])}let r=e.re;return sWt(e,r)&&Number.isFinite(this.decimal)?this.clone(e.bignumReAt(i).mul(this.decimal)):this.clone(this.decimal*r)}return Number.isFinite(this.decimal)&&Number.isFinite(this.im)&&LQe(e,i)?this.clone(sci(new ne(this.decimal),new ne(this.im),e.bignumReAt(i),e.isComplex?e.bignumImAt(i):new ne(0),i)):this.clone({re:this.decimal*e.re-this.im*e.im,im:this.re*e.im+this.im*e.re})}div(e,i=ne.precision){if(this.isNaN)return this._makeExact(NaN);let n=()=>this.isZero?this.clone(NaN):this.isComplex?this.clone({re:0,im:1/0}):this.clone(this.decimal<0?-1/0:1/0);if(typeof e=="number")return e===1?this:e===-1?this.neg():e===0?n():this.clone({re:this.decimal/e,im:this.im/e});if(e.isOne)return this;if(e.isNegativeOne)return this.neg();if(e.isZero)return n();if(!this.isComplex&&!e.isComplex){let g=e.re;return sWt(e,g)&&Number.isFinite(this.decimal)?this.clone(new ne(this.decimal).div(e.bignumReAt(i),L5(i))):this.clone(this.decimal/g)}let[r,o]=[this.decimal,this.im];if(Number.isFinite(r)&&Number.isFinite(o)&&LQe(e,i))return this.clone(aci(new ne(r),new ne(o),e.bignumReAt(i),e.isComplex?e.bignumImAt(i):new ne(0),i));let[s,a]=[e.re,e.im];if(Number.isFinite(r)&&Number.isFinite(o)&&Number.isFinite(s)&&Number.isFinite(a))return this.clone(zv(r,o,s,a));let l=s*s+a*a;return this.clone({re:(r*s+o*a)/l,im:(o*s-r*a)/l})}pow(e){if(this.isNaN)return this._makeExact(NaN);if(typeof e=="number"&&isNaN(e))return this.clone(NaN);if(e instanceof Xu){if(e.isNaN)return this.clone(NaN);if(e.isZero)return this.clone(1);if(e.isOne)return this;e.isComplex?e={re:e.re,im:e.im}:e=e.re}if(typeof e=="object"&&("re"in e||"im"in e)){let[n,r]=[e?.re??0,e?.im??0];if(Number.isNaN(r)||Number.isNaN(n))return this.clone(NaN);if(r===0)e=n;else{if(this.im===1/0)return this.clone(NaN);if(this.isNegativeInfinity)return this.clone(0);if(this.isPositiveInfinity)return this.clone({im:1/0});if(this.isZero)return n>0?this.clone(0):this.clone(NaN);let o=Sre(new Ze(this.decimal,this.im),new Ze(n,r));return this.clone({re:o.re,im:o.im})}}if(this.isPositiveInfinity){if(e===-1)return this.clone(0);if(e===1/0)return this.clone(1/0);if(e===-1/0)return this.clone(0)}else if(this.isNegativeInfinity&&e===1/0)return this.clone(NaN);if((e===1/0||e===-1/0)&&(this.isOne||this.isNegativeOne))return this.clone(NaN);if(e===1)return this;if(e===-1)return this.inv();if(e===0)return this.clone(1);if(this.isZero){if(e>0)return this;if(e<0)return this.clone({im:1/0})}if(e<0&&!this.isComplex)return this.clone(1/this.decimal**-e);if(!this.isComplex)return this.clone(this.decimal**e);let i=Sre(new Ze(this.decimal,this.im),new Ze(e,0));return this.clone({re:i.re,im:i.im})}root(e){if(this.isNaN)return this._makeExact(NaN);if(e===0)return this.clone(NaN);if(this.isNaN)return this;if(this.isZero)return this;if(this.isOne)return this;if(this.isNegativeOne&&Math.abs(e)%2===1)return this;if(e===1)return this;if(e===2)return this.sqrt();if(e===3&&!this.isComplex)return this.clone(Math.cbrt(this.decimal));if(!this.isComplex)return this.decimal<0?e%2===0?this.clone(NaN):this.clone(-H1e(-this.decimal,e)):this.clone(H1e(this.decimal,e));let i=Sre(new Ze(this.decimal,this.im),new Ze(1/e,0));return this.clone({re:i.re,im:i.im})}sqrt(){if(this.isNaN)return this._makeExact(NaN);if(this.isZero||this.isOne)return this;if(this.isComplex){let e=this.decimal,i=this.im;if(Math.abs(i)===1/0)return this.clone({re:1/0,im:i});let n=Math.max(Math.abs(e),Math.abs(i)),r=1;n>2**1020?(e/=4,i/=4,r=2):n<2**-1e3&&(e*=2**104,i*=2**104,r=2**-52);let o=Math.hypot(e,i);if(e>=0){let a=Math.sqrt((e+o)/2);return this.clone({re:r*a,im:r*(i/(2*a))})}let s=Math.sqrt((o-e)/2);return this.clone({re:r*(Math.abs(i)/(2*s)),im:r*Math.sign(i)*s})}return this.decimal>0?this.clone(Math.sqrt(this.decimal)):this.clone({im:Math.sqrt(-this.decimal)})}gcd(e){if(this.isNaN)return this._makeExact(NaN);if(this.isZero)return e;if(e.isZero)return this;if(this.isComplex||e.isComplex)return this._makeExact(NaN);if(!Number.isInteger(this.decimal))return this._makeExact(1);let i=e.re;if(!Number.isInteger(i))return this._makeExact(1);let n=this.decimal;for(;i!==0;){let r=i;i=n%i,n=r}return this.clone(Math.abs(n))}abs(){if(this.isNaN)return this._makeExact(NaN);if(!this.isComplex)return this.decimal>0?this:this.clone(-this.decimal);let e=this.decimal,i=this.im,n=Math.max(Math.abs(e),Math.abs(i));if(Number.isFinite(n)&&(n<2**-500||n>2**500)){let r=n<3054936363499605e-166?4149515568880993e165:2409919865102884e-196;return this.clone(Math.sqrt((e*r)**2+(i*r)**2)/r)}return this.clone(Math.sqrt(e**2+i**2))}ln(e){if(this.isNaN)return this._makeExact(NaN);if(this.isZero)return this._makeExact(NaN);if(this.isNegativeInfinity)return this._makeExact(NaN);if(this.isPositiveInfinity)return this._makeExact(1/0);if(!this.isComplex){if(this.isOne)return this.clone(0);if(this.decimal<0){let a=e===void 0?1:Math.log(e);return this.clone({re:Math.log(-this.decimal)/a,im:Math.PI/a})}return e===void 0?this.clone(Math.log(this.decimal)):e===10?this.clone(Math.log10(this.decimal)):e===2?this.clone(Math.log2(this.decimal)):this.clone(Math.log(this.decimal)/Math.log(e))}let i=this.decimal,n=this.im,r=Math.hypot(i,n),o=Math.atan2(n,i),s=e===void 0?1:Math.log(e);return this.clone({re:Math.log(r)/s,im:o/s})}exp(){if(this.isNaN)return this._makeExact(NaN);if(this.isZero)return this.clone(1);if(this.isNegativeInfinity)return this._makeExact(0);if(this.isPositiveInfinity)return this._makeExact(1/0);if(this.isComplex){let e=Math.exp(this.decimal);return this.clone({re:e*Math.cos(this.im),im:e*Math.sin(this.im)})}return this.clone(Math.exp(this.decimal))}floor(){return this.isNaN||this.isComplex?this._makeExact(NaN):Number.isInteger(this.decimal)?this:this._makeExact(Math.floor(this.decimal))}ceil(){return this.isNaN||this.isComplex?this._makeExact(NaN):Number.isInteger(this.decimal)?this:this._makeExact(Math.ceil(this.decimal))}round(){return this.isNaN||this.isComplex?this._makeExact(NaN):Number.isInteger(this.decimal)?this:this._makeExact(Math.round(this.decimal))}eq(e,i){return this.isNaN?!1:typeof e=="number"?!this.isComplex&&this.decimal===e:e instanceof Xn?e.eq(this,i):e.bignumRe!==void 0?e.eq(this,i):e.isNaN?!1:Number.isFinite(this.im)?this.decimal===e.re&&this.im===e.im:!Number.isFinite(e.im)}lt(e,i){if(!this.isComplex){if(typeof e=="number")return this.decimal<e;if(!e.isComplex)return e instanceof Xn?e.gt(this.decimal,i):this.decimal<e.re}}lte(e,i){if(!this.isComplex){if(typeof e=="number")return this.decimal<=e;if(!e.isComplex)return e instanceof Xn?e.gte(this.decimal,i):this.decimal<=e.re}}gt(e,i){if(!this.isComplex){if(typeof e=="number")return this.decimal>e;if(!e.isComplex)return e instanceof Xn?e.lt(this.decimal,i):this.decimal>e.re}}gte(e,i){if(!this.isComplex){if(typeof e=="number")return this.decimal>=e;if(!e.isComplex)return e instanceof Xn?e.lte(this.decimal,i):this.decimal>=e.re}}};







var aWt=new ne(1),lWt=NaN;
var Ufe=new ne(0),cci=new WeakMap;

var FIe=class Ici extends Xu{decimal;constructor(e){if(super(),typeof e=="number"||e instanceof ne){this.decimal=typeof e=="number"?new ne(e):e,this.imDecimal=Ufe,this.im=0,this.decimal.isNaN()&&(this.imDecimal=ne.NAN,this.im=NaN);return}this.decimal=e.re instanceof ne?e.re:new ne(e.re??0);let i=e.im;this.imDecimal=i===void 0||i===0?Ufe:i instanceof ne?i.isZero()?Ufe:i:new ne(i),this.decimal.isNaN()?this.imDecimal=ne.NAN:this.imDecimal.isNaN()&&(this.decimal=ne.NAN),this.im=this.imDecimal.isZero()?0:this.imDecimal.toNumber()}get type(){return this.isNaN?"nan":this.isComplexInfinity?"infinity":this.isComplex?this.imDecimal.isNaN()?"nan":this.decimal.isFinite()?this.decimal.isZero()?"imaginary":"complex":"infinity":this.decimal.isFinite()?this.decimal.isInteger()?"integer":"real":"infinity"}get isExact(){return!1}get asExact(){}toJSON(){if(this.isNaN)return"NaN";if(this.isPositiveInfinity)return"PositiveInfinity";if(this.isNegativeInfinity)return"NegativeInfinity";if(this.isComplexInfinity)return"ComplexInfinity";if(!this.isComplex)return EQe(this.decimal)?Qui(this.decimal.toNumber()):{num:xR(vKe(this.decimal))};let e=i=>EQe(i)?iS(i.toNumber()):{num:vKe(i)};return $ui([e(this.decimal),e(this.imDecimal)])}toString(e=ne.precision){if(this.isZero)return"0";if(this.isOne)return"1";if(this.isNegativeOne)return"-1";let i=Math.max(e,zYe(this)??0),n=s=>vKe(s.toPrecision(i));if(!this.isComplex)return n(this.decimal);if(this.isNaN)return"NaN";if(this.isComplexInfinity)return"~oo";let r=this.imDecimal;if(this.decimal.isZero())return r.eq(1)?"i":r.eq(-1)?"-i":`${n(r)}i`;let o="";return r.eq(1)?o="+ i":r.eq(-1)?o="- i":r.isPositive()?o=`+ ${n(r)}i`:o=`- ${n(r.neg())}i`,`(${n(this.decimal)} ${o})`}clone(e){return new Ici(e)}_makeExact(e){return new Xn(e,i=>this.clone(i))}get re(){return this.decimal.toNumber()}get bignumRe(){return this.decimal}get bignumIm(){return this.imDecimal}get numerator(){return this}get denominator(){return this._makeExact(1)}get isNaN(){return this.decimal.isNaN()}get isPositiveInfinity(){return!this.isComplex&&!this.decimal.isFinite()&&!this.decimal.isNaN()&&this.decimal.isPositive()}get isNegativeInfinity(){return!this.isComplex&&!this.decimal.isFinite()&&!this.decimal.isNaN()&&this.decimal.isNegative()}get isComplexInfinity(){return Number.isFinite(this.im)?!1:!this.imDecimal.isFinite()&&!this.imDecimal.isNaN()}get isComplex(){if(this.im!==0)return!0;let e=this.imDecimal;return e!==Ufe&&!e.isZero()}get isZero(){return!this.isComplex&&this.decimal.isZero()}isZeroWithTolerance(e){let i=typeof e=="number"?new ne(e):e;return this.imDecimal.abs().gt(i)?!1:this.decimal.abs().lte(i)}get isOne(){return!this.isComplex&&this.decimal.eq(1)}get isNegativeOne(){return!this.isComplex&&this.decimal.eq(-1)}sgn(){if(!this.isComplex){if(this.decimal.isZero())return 0;if(this.decimal.isPositive())return 1;if(this.decimal.isNegative())return-1}}N(e){return this}roundToPrecision(e){let i=this.decimal.toPrecision(e),n=this.imDecimal.toPrecision(e);return i===this.decimal&&n===this.imDecimal?this:this.clone({re:i,im:n})}neg(){return this.isZero?this:this.isComplex?this.clone({re:this.decimal.neg(),im:this.imDecimal.neg()}):this.clone(this.decimal.neg())}inv(e=ne.precision){if(e<=Oa)return LN(this.inv(zG));if(this.isOne)return this;if(this.isNegativeOne)return this;if(!this.isComplex)return this.clone(this.decimal.inv(e));let i=this.imDecimal;if(this.decimal.isFinite()&&i.isFinite()){let o=this.decimal.mul(this.decimal).addBounded(i.mul(i),e);return this.clone({re:this.decimal.div(o,e),im:i.neg().div(o,e)})}let n=this.re*this.re+this.im*this.im,r=this.decimal.mul(this.decimal).addBounded(this.im*this.im,e);return this.clone({re:this.decimal.div(r,e),im:-this.im/n})}add(e,i=ne.precision){return typeof e=="number"?e===0?this:this.clone({re:this.decimal.addBounded(e,i),im:this.imDecimal}):e.isZero?this:this.isZero?this.clone({re:e.bignumReAt(i)??e.re,im:e.bignumImAt(i)??e.im}):this.clone({re:this.decimal.addBounded(e.bignumReAt(i)??e.re,i),im:this.isComplex||e.isComplex?this.imDecimal.addBounded(qfe(e,i),i):0})}sub(e,i=ne.precision){return this.add(e.neg(),i)}mul(e,i=ne.precision){if(this.isZero)return e instanceof Xu&&(e.isPositiveInfinity||e.isNegativeInfinity||e.isComplexInfinity||e.isNaN)?this._makeExact(NaN):this;if(e===1)return this;if(e===-1)return this.neg();if(e===0)return this.isNaN||this.isPositiveInfinity||this.isNegativeInfinity||this.isComplexInfinity?this._makeExact(NaN):this.clone(0);if(this.isOne)return typeof e=="number"||e instanceof ne?this.clone(e):this.clone({re:e.bignumReAt(i)??e.re,im:e.bignumImAt(i)??e.im});if(typeof e=="number")return!this.isNaN&&this.isComplex&&!Number.isFinite(e)&&!Number.isNaN(e)?this.clone({re:1/0,im:1/0}):this.isComplex?this.clone({re:this.decimal.mulBounded(e,i),im:this.imDecimal.mulBounded(e,i)}):this.clone(this.decimal.mulBounded(e,i));if(e instanceof ne)return!this.isNaN&&this.isComplex&&!e.isFinite()&&!e.isNaN()?this.clone({re:1/0,im:1/0}):this.isComplex?this.clone({re:this.decimal.mulBounded(e,i),im:this.imDecimal.mulBounded(e,i)}):this.clone(this.decimal.mulBounded(e,i));if(this.isNegativeOne){let s=e.neg();return this.clone({re:s.bignumReAt(i)??s.re,im:s.bignumImAt(i)??s.im})}if(e.isOne)return this;if(e.isNegativeOne)return this.neg();if(e.isZero)return this.isNaN||this.isPositiveInfinity||this.isNegativeInfinity||this.isComplexInfinity?this._makeExact(NaN):this.clone(0);if(!this.isNaN&&!e.isNaN&&(this.isComplexInfinity||e.isComplexInfinity||(this.isPositiveInfinity||this.isNegativeInfinity)&&e.isComplex||(e.isPositiveInfinity||e.isNegativeInfinity)&&this.isComplex))return this.clone({re:1/0,im:1/0});if(!this.isComplex&&!e.isComplex){if(e instanceof Xn&&e.radical===1&&e.rational[1]!=1){if(i<=Oa)return LN(this.mul(e,zG));let[s,a]=e.rational;return this.clone(this.decimal.mul(new ne(s)).div(new ne(a),i+5))}return this.clone(this.decimal.mulBounded(e.bignumReAt(i)??e.re,i))}if(e instanceof Xn&&e.radical===1&&e.imRadical===1&&(e.rational[1]!=1||e.imRational[1]!=1)){if(i<=Oa)return LN(this.mul(e,zG));let[s,a]=e.rational.map(h=>new ne(h)),[l,g]=e.imRational.map(h=>new ne(h)),u=s.mul(g),c=l.mul(a),d=a.mul(g),I=this.imDecimal;return this.clone({re:this.decimal.mul(u).subBounded(I.mul(c),i).div(d,i+5),im:this.decimal.mul(c).addBounded(I.mul(u),i).div(d,i+5)})}let n=this.imDecimal,r=e.bignumReAt(i)??new ne(e.re),o=qfe(e,i);return this.clone({re:this.decimal.mul(r).subBounded(n.mul(o),i).roundToProductBound(i),im:this.decimal.mul(o).addBounded(n.mul(r),i).roundToProductBound(i)})}div(e,i=ne.precision){if(i<=Oa)return LN(this.div(e,zG));if(typeof e=="number")return e===1?this:e===-1?this.neg():e===0?this.div(this.clone(0),i):this.isComplex?this.clone({re:this.decimal.div(e,i),im:this.imDecimal.div(e,i)}):this.clone(this.decimal.div(e,i));if(e.isOne)return this;if(e.isNegativeOne)return this.neg();if(e.isZero)return this.isZero||this.isNaN?this.clone(NaN):this.isComplex?this.clone({im:1/0}):this.clone(this.decimal.isNegative()?-1/0:1/0);if(!this.isComplex&&!e.isComplex)return this.clone(this.decimal.div(e.bignumReAt(i)??e.re,i));let[n,r]=[this.re,this.im],[o,s]=[e.re,e.im],a=this.imDecimal,l=e.bignumReAt(i)??new ne(e.re),g=qfe(e,i);if(this.decimal.isFinite()&&l.isFinite()&&a.isFinite()&&g.isFinite()){let d=l.mul(l).addBounded(g.mul(g),i);return this.clone({re:this.decimal.mul(l).addBounded(a.mul(g),i).div(d,i),im:a.mul(l).subBounded(this.decimal.mul(g),i).div(d,i)})}let u=o*o+s*s,c=l.mul(l).addBounded(s*s,i);return this.clone({re:this.decimal.mul(l).addBounded(r*s,i).div(c,i),im:(r*o-n*s)/u})}pow(e,i=ne.precision){if(i<=Oa)return LN(this.pow(e,zG));if(this.isNaN)return this;if(typeof e=="number"&&isNaN(e))return this.clone(NaN);let n,r;if(e instanceof Xu){if(e.isNaN)return this.clone(NaN);if(e.isZero)return this.clone(1);if(e.isOne)return this;e.isComplex?(n=[e.bignumReAt(i)??new ne(e.re),qfe(e,i)],e={re:e.re,im:e.im}):(r=Tun(e,i),e=e.re)}if(typeof e=="object"&&("re"in e||"im"in e)){let[c,d]=[e?.re??0,e?.im??0];if(Number.isNaN(d)||Number.isNaN(c))return this.clone(NaN);let[I,h]=n??[new ne(c),new ne(d)];if(h.isZero())e=c,r=I;else{if(this.isComplexInfinity)return this.clone(NaN);if(this.isNegativeInfinity)return this.clone(0);if(this.isPositiveInfinity)return this.clone({im:1/0});if(this.isZero)return I.isPositive()?this.clone(0):this.clone(NaN);let m=this.decimal,p=this.imDecimal;return $fe(this,i,Qj(I.abs().addBounded(h.abs(),i),i),f=>{let C=E3(m,p,f).ln(f),A=ne.atan2(p,m,f),b=C.mul(I).subBounded(A.mul(h),f),v=A.mul(I),G=C.mul(h),w=N=>N.isZero()||AB(N,ne.ONE,f),x=w(v)&&w(G);return[b.exp(f),v.addBounded(G,f),x]})}}let o=r??new ne(e),s=!o.isFinite()&&!o.isNaN();if(this.isPositiveInfinity){if(o.eq(-1))return this.clone(0);if(s)return this.clone(o.isPositive()?1/0:0)}else if(this.isNegativeInfinity&&s&&o.isPositive())return this.clone(NaN);if(s&&(this.isOne||this.isNegativeOne))return this.clone(NaN);if(o.eq(1))return this;if(o.eq(-1))return this.inv(i);if(o.isZero())return this.clone(1);if(this.isZero){if(o.isPositive())return this;if(o.isNegative())return this.clone({im:1/0})}if(o.isNegative())return this.pow(this.clone(o.neg()),i).inv(i);if(!this.isComplex)return this.clone(this.decimal.pow(o,i));let a=this.decimal,l=this.imDecimal,g=o.isInteger(),u=Math.max(1,Math.abs(o.toNumber()));if((a.isPositive()||g)&&AB(l,a,i,u))return $J(this,i,c=>{let d=a.pow(o,c);return[d,d.mul(l).mul(o).div(a,c)]});if(a.isNegative()&&!g&&l.abs().lt(a.abs())){let c=Edt(i),d=i+Qj(o,i),I=ne.pi(d).mul(o),h=I.cos(d),m=I.sin(d);l.isNegative()&&(m=m.neg()),h.abs().lte(c)&&(h=ne.ZERO),m.abs().lte(c)&&(m=ne.ZERO);let p=l.div(a,d),f=o.mul(AB(l,a,d)?p:p.atan(d)),C=E3(a,l,d).pow(o,d),A=f.cos(d),b=AB(l,a,d,u)?f:f.sin(d),v=C.mul(h.mul(A).subBounded(m.mul(b),d)),G=C.mul(m.mul(A).addBounded(h.mul(b),d));return this.clone({re:z1(v,i),im:z1(G,i)})}if(g&&AB(a,l,i,u))return $J(this,i,c=>{let d=l.pow(o,c),I=d.mul(a).mul(o.neg()).div(l,c);switch(Number(o.toBigInt()%BigInt(4))){case 0:return[d,I];case 1:return[I.neg(),d];case 2:return[d.neg(),I.neg()];default:return[I,d.neg()]}});if(g&&a.isFinite()&&l.isFinite()){let c=o.toNumber()*Hun(a,l);return c>9e15?this.clone({re:1/0,im:1/0}):c<-9e15?this.clone(0):zun(this,a,l,o.toBigInt(),i)}return $fe(this,i,Qj(o,i),c=>[E3(a,l,c).pow(o,c),ne.atan2(l,a,c).mul(o)])}root(e,i=ne.precision){if(i<=Oa)return LN(this.root(e,zG));if(!Number.isInteger(e))return this._makeExact(NaN);if(e===0)return this._makeExact(NaN);if(e===1)return this;if(this.isZero)return this;if(this.isOne)return this;if(this.isNegativeOne&&Math.abs(e)%2===1)return this;if(e===2)return this.sqrt(i);if(!this.isComplex)return this.decimal.isNegative()?e%2===0?this._makeExact(NaN):e===3?this.clone(this.decimal.cbrt(i)):this.clone(this.decimal.neg().ln(i).div(e,i).exp(i).neg()):e===3?this.clone(this.decimal.cbrt(i)):this.clone(this.decimal.nthRoot(e,i));let n=this.decimal,r=this.imDecimal;return e>0&&n.isPositive()&&AB(r,n,i)?$J(this,i,o=>{let s=n.nthRoot(e,o);return[s,s.mul(r).div(n.mul(e),o)]}):$fe(this,i,Qj(ne.ONE,i),o=>[E3(n,r,o).ln(o).div(e,o).exp(o),ne.atan2(r,n,o).div(e,o)])}sqrt(e=ne.precision){if(e<=Oa)return LN(this.sqrt(zG));if(this.isZero||this.isOne)return this;if(this.isComplex){let i=this.decimal,n=this.imDecimal;return n.isFinite()?$J(this,e,r=>{let o=E3(i,n,r);if(!i.isNegative()){let a=i.addBounded(o,r).div(2,r).sqrt(r);return[a,n.div(a.mul(2),r)]}let s=o.subBounded(i,r).div(2,r).sqrt(r);return[n.abs().div(s.mul(2),r),n.isNegative()?s.neg():s]}):this.clone({re:1/0,im:n})}return this.decimal.isPositive()?this.clone(this.decimal.sqrt(e)):this.clone({im:this.decimal.neg().sqrt(e)})}gcd(e){if(this.isZero)return e;if(e.isZero)return this;if(this.isComplex||e.isComplex)return this._makeExact(NaN);if(!this.decimal.isInteger())return this._makeExact(1);let i;if(e instanceof Xn){if(e.radical!==1||!Kc(e.rational)||e.isNaN||e.isPositiveInfinity||e.isNegativeInfinity)return this._makeExact(1);i=new ne(BigInt(e.rational[0]))}else if(i=e.bignumRe?new ne(e.bignumRe):new ne(e.re),!i.isInteger())return this._makeExact(1);let n=this.decimal;for(;!i.isZero();){let r=i;i=n.mod(i),n=r}return this.clone(n.abs())}abs(e=ne.precision){return e<=Oa?LN(this.abs(zG)):this.isComplex?this.clone(E3(this.decimal,this.imDecimal,e)):this.decimal.isPositive()?this:this.clone(this.decimal.neg())}ln(e,i=ne.precision){if(i<=Oa)return LN(this.ln(e,zG));if(this.isZero)return this._makeExact(NaN);if(this.isNegativeInfinity)return this._makeExact(NaN);if(this.isPositiveInfinity)return this._makeExact(1/0);if(!this.isComplex){if(this.isOne)return this.clone(0);if(this.decimal.isNegative()){let o=this.decimal.neg(),s=z1(ne.pi(i),i);return e===void 0?this.clone({re:o.ln(i),im:s}):this.clone({re:o.log(e,i),im:s.div(new ne(e).ln(i),i)})}return e===void 0?this.clone(this.decimal.ln(i)):this.clone(this.decimal.log(e,i))}let n=this.decimal,r=this.imDecimal;return $J(this,i,o=>{let s,a;if(n.isPositive()&&AB(r,n,o)?(s=n.ln(o),a=r.div(n,o)):(s=E3(n,r,o).ln(o),a=ne.atan2(r,n,o)),e===void 0)return[s,a];let l=new ne(e).ln(o);return[s.div(l,o),a.div(l,o)]})}exp(e=ne.precision){if(e<=Oa)return LN(this.exp(zG));if(this.isNaN)return this._makeExact(NaN);if(this.isZero)return this.clone(1);if(this.isNegativeInfinity)return this._makeExact(0);if(this.isPositiveInfinity)return this._makeExact(1/0);if(this.isComplex){let i=this.imDecimal;return i.isFinite()?AB(i,ne.ONE,e)?$J(this,e,n=>{let r=this.decimal.exp(n);return[r,r.mul(i)]}):$fe(this,e,Qj(ne.ONE,e),n=>[this.decimal.exp(n),i]):this._makeExact(NaN)}return this.clone(this.decimal.exp(e))}floor(){return this.isNaN||this.isComplex?this._makeExact(NaN):this.decimal.isInteger()?this:this._makeExact(hI(this.decimal.floor()))}ceil(){return this.isNaN||this.isComplex?this._makeExact(NaN):this.decimal.isInteger()?this:this._makeExact(hI(this.decimal.ceil()))}round(){return this.isNaN||this.isComplex?this._makeExact(NaN):this.decimal.isInteger()?this:this._makeExact(hI(this.decimal.round()))}eq(e,i){return this.isNaN?!1:typeof e=="number"?!this.isComplex&&this.decimal.eq(e):e instanceof Xn?e.eq(this,i):e.isNaN?!1:this.isComplexInfinity||e.isComplexInfinity?this.isComplexInfinity&&e.isComplexInfinity:this.decimal.eq(e.bignumRe??e.re)&&this.imDecimal.eq(e.bignumIm??new ne(e.im))}lt(e,i){if(!this.isComplex){if(typeof e=="number")return this.decimal.lt(e);if(!e.isComplex)return this.decimal.lt(Qfe(e,i))}}lte(e,i){if(!this.isComplex){if(typeof e=="number")return this.decimal.lte(e);if(!e.isComplex)return this.decimal.lte(Qfe(e,i))}}gt(e,i){if(!this.isComplex){if(typeof e=="number")return this.decimal.gt(e);if(!e.isComplex)return this.decimal.gt(Qfe(e,i))}}gte(e,i){if(!this.isComplex){if(typeof e=="number")return this.decimal.gte(e);if(!e.isComplex)return this.decimal.gte(Qfe(e,i))}}};

var zG=20;

var Jdt=5;









var Kun=class extends vA{constructor(e,i,n=!1,r="auto",o="auto"){if(super(e,i),this.lifting=r,this.recombination=o,!["linear","quadratic","auto"].includes(r)||!["subsets","lattice","auto"].includes(o))throw new RangeError("Invalid factorization strategy");n&&(this.profile=Object.fromEntries(["preprocessing","modular","lifting","recombination","verification"].map(s=>[s,{milliseconds:0,operations:0}])),this.time=globalThis.performance.now())}lifting;recombination;profile;current="preprocessing";time=0;counted=0;phase(e){if(this.profile){let i=globalThis.performance.now();this.profile[this.current].milliseconds+=i-this.time,this.profile[this.current].operations+=this.operations-this.counted,this.time=i,this.counted=this.operations}this.current=e}scope(e,i){let n=this.current;this.phase(e);try{return i()}finally{this.phase(n)}}},KO=class{constructor(e,i){if(this.modulus=e,this.work=i,e<2n)throw new RangeError("Invalid polynomial modulus")}modulus;work;scalar(e){let i=e%this.modulus;return i<0n?i+this.modulus:i}normalize(e){this.work.tick(e.length);let i=e.map(n=>this.scalar(n));for(;i.length&&i[i.length-1]===0n;)i.pop();return i}sub(e,i){return this.normalize(Array.from({length:Math.max(e.length,i.length)},(n,r)=>(e[r]??0n)-(i[r]??0n)))}mul(e,i){if(!e.length||!i.length)return[];let n=Array(e.length+i.length-1).fill(0n);for(let r=0;r<e.length;r++)if(this.work.tick(),!!e[r]){this.work.tick(i.length);for(let o=0;o<i.length;o++)n[r+o]+=e[r]*i[o]}return this.normalize(n)}divrem(e,i){if(!i.length||i[i.length-1]!==1n)throw new RangeError("Prime-power division requires a monic divisor");let n=this.normalize(e),r=Array(Math.max(0,n.length-i.length+1)).fill(0n);for(let o=r.length-1;o>=0;o--){this.work.tick(i.length);let s=n[o+i.length-1];r[o]=s;for(let a=0;a<i.length;a++)n[o+a]=this.scalar(n[o+a]-s*i[a])}return[this.normalize(r),this.normalize(n)]}},jQe=class{constructor(e,i,n,r=BigInt(i)){this.work=n;let o=new bw(i,n);this.modulus=r;let s=r;for(;s>1n&&s%BigInt(i)===0n;)n.tick(),s/=BigInt(i);if(s!==1n||r<BigInt(i))throw new RangeError("Initial modulus must be a positive power of the prime");let a=new KO(r,n);if(!e.length||e.some(g=>g.length<2||g[g.length-1]!==1n||g.some(u=>u<0n||u>=this.modulus)))throw new RangeError("Expected canonical monic modular factors");let l=g=>{if(g.length===1)return{polynomial:[...g[0]]};let u=g.reduce((A,b)=>A+b.length-1,0),c=1,d=g[0].length-1;for(;c<g.length-1&&d<u/2;)d+=g[c++].length-1;let I=l(g.slice(0,c)),h=l(g.slice(c)),m=I.polynomial.map(A=>Number(A%BigInt(i))),p=h.polynomial.map(A=>Number(A%BigInt(i))),f=o.inverseMod(o.divrem(p,m)[1],m).map(BigInt),C=BigInt(i);for(;C<r;){C=C*C<r?C*C:r;let A=new KO(C,n);f=A.divrem(A.mul(f,A.sub([2n],A.mul(h.polynomial,f))),A.normalize(I.polynomial))[1]}return{left:I,right:h,polynomial:r===BigInt(i)?o.mul(m,p).map(BigInt):a.mul(I.polynomial,h.polynomial),inverse:f}};this.root=l(e)}work;root;modulus;factors(){let e=i=>i.left?[...e(i.left),...e(i.right)]:[[...i.polynomial]];return e(this.root)}lift(e){let i=this.modulus,n=i*i,r=new KO(i,this.work),o=new KO(n,this.work),s=(l,g)=>{if(g.length!==l.polynomial.length||g[g.length-1]!==1n||r.sub(g,l.polynomial).length)throw new gu("Invalid Hensel target congruence");if(!l.left)return{polynomial:g};let u=l.left.polynomial,c=l.right.polynomial,d=o.sub(g,o.mul(u,c)).map(A=>{if(A%i)throw new gu("Invalid Hensel product congruence");return A/i}),I=r.divrem(r.mul(d,l.inverse),u)[1],[h,m]=r.divrem(r.sub(d,r.mul(I,c)),u);if(m.length)throw new gu("Invalid Hensel correction");let p=u.map((A,b)=>A+i*(I[b]??0n)),f=c.map((A,b)=>A+i*(h[b]??0n)),C=o.divrem(o.mul(l.inverse,o.sub([2n],o.mul(f,l.inverse))),p)[1];return{polynomial:g,inverse:C,left:s(l.left,p),right:s(l.right,f)}},a=s(this.root,o.normalize(e));this.root=a,this.modulus=n}},_dt=class extends Error{},hci=class extends vA{constructor(e,i){super(i),this.parent=e}parent;tick(e=1){if(this.parent.tick(e),this.operations+=e,this.operations>this.limit)throw new _dt}};






var CV=t=>t<0n?-t:t,KYe=t=>{let e=t.length;for(;e&&!t[e-1];)e--;return t.slice(0,e)},eee=(t,e)=>(t%e+e)%e;













var vo=245,_ie=260,ob=270,Xc=275,Xa=390,Cc=600,tCe=650,$j=700,AL=810;






var PQe=new Set(["Less","LessEqual","Greater","GreaterEqual","Equal","NotEqual","IdenticallyEqual"]),Lle=new Set(["NotLess","NotGreater","NotLessNotEqual","NotGreaterNotEqual"]),UQe=new WeakSet,j2e="Not:";







var nP=[{latexTrigger:["\\not","<"],kind:"infix",associativity:"any",precedence:246,parse:"NotLess"},{name:"NotLess",latexTrigger:["\\nless"],kind:"infix",associativity:"any",precedence:246},{latexTrigger:["<"],kind:"infix",associativity:"any",precedence:245,parse:"Less"},{name:"Less",latexTrigger:["\\lt"],kind:"infix",associativity:"any",precedence:245},{latexTrigger:["<","="],kind:"infix",associativity:"any",precedence:241,parse:"LessEqual"},{name:"LessEqual",latexTrigger:["\\le"],kind:"infix",associativity:"any",precedence:241},{latexTrigger:["\\leq"],kind:"infix",associativity:"any",precedence:241,parse:"LessEqual"},{latexTrigger:["=","<"],kind:"infix",associativity:"any",precedence:241,parse:(t,e,i)=>{if(t.options.strict!==!1)return null;let n=Cs(t.parseExpression({...i,minPrec:242}));return Fxe(n)||Te(e)!=="LessEqual"&&Fxe(e)?xQ("LessEqual",e,n):t._appendAssociativeOperand("LessEqual",e,n)}},{latexTrigger:["\\leqslant"],kind:"infix",associativity:"any",precedence:vo+5,parse:"LessEqual"},{latexTrigger:["≤"],kind:"infix",associativity:"any",precedence:241,parse:"LessEqual"},{latexTrigger:["≥"],kind:"infix",associativity:"any",precedence:242,parse:"GreaterEqual"},{latexTrigger:["≠"],kind:"infix",associativity:"right",precedence:255,parse:"NotEqual"},{name:"LessNotEqual",latexTrigger:["\\lneqq"],kind:"infix",associativity:"any",precedence:vo},{name:"NotLessNotEqual",latexTrigger:["\\nleqq"],kind:"infix",associativity:"any",precedence:vo},{name:"LessOverEqual",latexTrigger:["\\leqq"],kind:"infix",associativity:"any",precedence:vo+5},{name:"GreaterOverEqual",latexTrigger:["\\geqq"],kind:"infix",associativity:"any",precedence:vo+5,parse:"GreaterEqual"},{name:"Equal",latexTrigger:["="],kind:"infix",associativity:"right",precedence:vo},{latexTrigger:["*","="],kind:"infix",associativity:"right",precedence:vo,parse:"StarEqual"},{name:"StarEqual",latexTrigger:["\\star","="],kind:"infix",associativity:"right",precedence:vo},{name:"PlusEqual",latexTrigger:["+","="],kind:"infix",associativity:"right",precedence:vo},{name:"MinusEqual",latexTrigger:["-","="],kind:"infix",associativity:"right",precedence:vo},{name:"SlashEqual",latexTrigger:["/","="],kind:"infix",associativity:"right",precedence:vo},{latexTrigger:["=","="],kind:"infix",associativity:"right",precedence:vo,parse:"Equal"},{name:"EqualEqualEqual",latexTrigger:["=","=","="],kind:"infix",associativity:"right",precedence:vo+5},{name:"Tilde",latexTrigger:["\\sim"],kind:"infix",associativity:"right",precedence:vo},{name:"NotTilde",latexTrigger:["\\nsim"],kind:"infix",associativity:"right",precedence:vo},{name:"TildeEqual",latexTrigger:["\\simeq"],kind:"infix",associativity:"right",precedence:vo},{name:"TildeFullEqual",latexTrigger:["\\cong"],kind:"infix",associativity:"right",precedence:vo},{name:"NotTildeFullEqual",latexTrigger:["\\ncong"],kind:"infix",associativity:"right",precedence:vo},{name:"Approx",latexTrigger:["\\approx"],kind:"infix",associativity:"right",precedence:247},{latexTrigger:["≈"],kind:"infix",associativity:"right",precedence:247,parse:"Approx"},{name:"NotApprox",latexTrigger:["\\not","\\approx"],kind:"infix",associativity:"right",precedence:247},{name:"ApproxEqual",latexTrigger:["\\approxeq"],kind:"infix",associativity:"right",precedence:vo},{name:"NotApproxEqual",latexTrigger:["\\not","\\approxeq"],kind:"infix",associativity:"right",precedence:250},{name:"NotEqual",latexTrigger:["\\ne"],kind:"infix",associativity:"right",precedence:255},{latexTrigger:["\\neq"],kind:"infix",associativity:"right",precedence:255,parse:"NotEqual"},{latexTrigger:["\\not","="],kind:"infix",associativity:"right",precedence:255,parse:"NotEqual"},{latexTrigger:["<",">"],kind:"infix",associativity:"right",precedence:255,parse:(t,e,i)=>{if(t.options.strict!==!1)return null;let n=t.parseExpression({...i,minPrec:255});return xQ("NotEqual",e,Cs(n))}},{latexTrigger:["\\not","\\le"],kind:"infix",associativity:"right",precedence:241,parse:$Y("LessEqual",241)},{latexTrigger:["\\not","\\leq"],kind:"infix",associativity:"right",precedence:241,parse:$Y("LessEqual",241)},{latexTrigger:["\\not","\\ge"],kind:"infix",associativity:"right",precedence:242,parse:$Y("GreaterEqual",242)},{latexTrigger:["\\not","\\geq"],kind:"infix",associativity:"right",precedence:242,parse:$Y("GreaterEqual",242)},{latexTrigger:["\\nleq"],kind:"infix",associativity:"right",precedence:241,parse:$Y("LessEqual",241)},{latexTrigger:["\\nleqslant"],kind:"infix",associativity:"right",precedence:241,parse:$Y("LessEqual",241)},{latexTrigger:["\\ngeq"],kind:"infix",associativity:"right",precedence:242,parse:$Y("GreaterEqual",242)},{latexTrigger:["\\ngeqslant"],kind:"infix",associativity:"right",precedence:242,parse:$Y("GreaterEqual",242)},{latexTrigger:["\\not","\\lt"],kind:"infix",associativity:"any",precedence:246,parse:"NotLess"},{latexTrigger:["\\not","\\gt"],kind:"infix",associativity:"right",precedence:244,parse:"NotGreater"},{name:"Unequal",latexTrigger:["!","="],kind:"infix",associativity:"right",precedence:vo,parse:"NotEqual"},{name:"GreaterEqual",latexTrigger:["\\ge"],kind:"infix",associativity:"any",precedence:242},{latexTrigger:["\\geq"],kind:"infix",associativity:"any",precedence:242,parse:"GreaterEqual"},{latexTrigger:[">","="],kind:"infix",associativity:"any",precedence:243,parse:"GreaterEqual"},{latexTrigger:["\\geqslant"],kind:"infix",associativity:"any",precedence:vo+5,parse:"GreaterEqual"},{name:"GreaterNotEqual",latexTrigger:["\\gneqq"],kind:"infix",associativity:"right",precedence:vo},{name:"NotGreaterNotEqual",latexTrigger:["\\ngeqq"],kind:"infix",associativity:"right",precedence:vo},{latexTrigger:[">"],kind:"infix",associativity:"any",precedence:245,parse:"Greater"},{name:"Greater",latexTrigger:["\\gt"],kind:"infix",associativity:"any",precedence:245},{name:"NotGreater",latexTrigger:["\\ngtr"],kind:"infix",associativity:"right",precedence:244},{latexTrigger:["\\not",">"],kind:"infix",associativity:"right",precedence:244,parse:"NotGreater"},{name:"RingEqual",latexTrigger:["\\circeq"],kind:"infix",associativity:"right",precedence:vo},{name:"TriangleEqual",latexTrigger:["\\triangleq"],kind:"infix",associativity:"right",precedence:vo},{name:"DotEqual",latexTrigger:["\\doteq"],kind:"infix",associativity:"right",precedence:vo+5},{name:"DotEqualDot",latexTrigger:["\\doteqdot"],kind:"infix",associativity:"right",precedence:vo+5},{name:"FallingDotEqual",latexTrigger:["\\fallingdotseq"],kind:"infix",associativity:"right",precedence:vo+5},{name:"RisingDotEqual",latexTrigger:["\\fallingdotseq"],kind:"infix",associativity:"right",precedence:vo+5},{name:"QuestionEqual",latexTrigger:["\\questeq"],kind:"infix",associativity:"right",precedence:vo},{name:"MuchLess",latexTrigger:["\\ll"],kind:"infix",associativity:"right",precedence:vo},{name:"MuchGreater",latexTrigger:["\\gg"],kind:"infix",associativity:"right",precedence:vo},{name:"Precedes",latexTrigger:["\\prec"],kind:"infix",associativity:"right",precedence:vo},{name:"Succeeds",latexTrigger:["\\succ"],kind:"infix",associativity:"right",precedence:vo},{name:"PrecedesEqual",latexTrigger:["\\preccurlyeq"],kind:"infix",associativity:"right",precedence:vo},{name:"SucceedsEqual",latexTrigger:["\\curlyeqprec"],kind:"infix",associativity:"right",precedence:vo},{name:"NotPrecedes",latexTrigger:["\\nprec"],kind:"infix",associativity:"right",precedence:vo},{name:"NotSucceeds",latexTrigger:["\\nsucc"],kind:"infix",associativity:"right",precedence:vo},{name:"Between",latexTrigger:["\\between"],kind:"infix",associativity:"right",precedence:vo+5}];
var O2e=8205,pWt=[127462,127487];



var CWt,bci={"⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9","⁻":"-","⁺":"+","⁽":"(","⁾":")","ⁱ":"i",ⁿ:"n",ˣ:"x",ʸ:"y"},yci={"₀":"0","₁":"1","₂":"2","₃":"3","₄":"4","₅":"5","₆":"6","₇":"7","₈":"8","₉":"9","₋":"-"},AWt=new RegExp(`([${Object.keys(bci).join("")}]+)|([${Object.keys(yci).join("")}]+)`,"g"),bWt=new Map;
var ocn=class{s;pos;joined;offsets=null;obeyspaces=!1;replaced=null;constructor(e){if(e=e.normalize("NFC"),e=e.replace(/[\u200E\u200F\u2066-\u2069\u202A-\u202E]/g,""),e=e.replace(/\u2212/g,"-"),e.search(AWt)>=0){let i=new Map,n="",r=0;for(let o of e.matchAll(AWt)){let s=o[1]!==void 0,a=s?bci:yci;n+=e.slice(r,o.index),i.set(n.length,""),i.set(n.length+1,""),n+=s?"^{":"_{";for(let l of o[0])i.set(n.length,l),n+=a[l];i.set(n.length,""),n+="}",r=o.index+o[0].length}e=n+e.slice(r),this.replaced=i}if(this.s=ncn(e),this.pos=0,typeof this.s=="string")this.joined=this.s;else{this.joined=this.s.join("");let i=new Array(this.s.length+1),n=0;for(let r=0;r<this.s.length;r++)i[r]=n,n+=this.s[r].length;i[this.s.length]=n,this.offsets=i}}get offset(){return typeof this.s=="string"?this.pos:this.offsets[Math.min(this.pos,this.s.length)]}source(e,i){return this.joined.slice(e,i)}inputText(e,i){let n=this.replaced;if(n===null)return;let r="",o=!1;for(let s=e;s<i;s++){let a=n.get(s);a!==void 0&&(o=!0),r+=a??this.joined[s]}return o?r:void 0}end(){return this.pos>=this.s.length}get(){return this.pos<this.s.length?this.s[this.pos++]:""}peek(){return this.s[this.pos]}match(e){let i=rcn(e);typeof this.s=="string"?i.lastIndex=this.pos:i.lastIndex=this.offsets[this.pos<this.s.length?this.pos:this.s.length];let n=i.exec(this.joined);return n?.[0]?(this.pos+=n[0].length,n[0]):null}next(){if(this.end())return null;if(!this.obeyspaces&&this.match(/^[ \f\n\r\t\v\xA0\u2028\u2029]+/)||this.obeyspaces&&this.match(/^[ \f\n\r\t\v\xA0\u2028\u2029]/))return"<space>";let e=this.get();if(e==="\\"){if(!this.end()){let i=this.match(/^[a-zA-Z]+/);if(i)this.match(/^[ \f\n\r\t\v\xA0\u2028\u2029]*/);else if(i=this.get(),i===" ")return"<space>";return"\\"+i}}else{if(e==="{")return"<{>";if(e==="}")return"<}>";if(e==="^"){if(this.peek()==="^"){let i=this.pos;this.get();let n=this.match(/^(\^(\^(\^(\^[0-9a-f])?[0-9a-f])?[0-9a-f])?[0-9a-f])?[0-9a-f][0-9a-f]/);if(n)return String.fromCodePoint(parseInt(n.slice(n.lastIndexOf("^")+1),16));this.pos=i}return e}else if(e==="#"){if(!this.end()){let i=!1;if(/[0-9?]/.test(this.peek())&&(i=!0,this.pos+1<this.s.length)){let n=this.s[this.pos+1];i=/[^0-9A-Za-z]/.test(n)}return i?"#"+this.get():"#"}}else if(e==="$")return this.peek()==="$"?(this.get(),"<$$>"):"<$>"}return e}};




var ZKe=[["\\left(","\\right)"],["\\Bigl(","\\Bigr)"],["(",")"]];







var t$=new Set(["Integers","RationalNumbers","RealNumbers","ComplexNumbers"]),vWt;


var $Qe=/[\\{}$%#&_~^\u0000-\u001F\u007F-\u009F\uE000-\uF8FF\u{F0000}-\u{10FFFF}]/u,lcn={"\\":"\\textbackslash{}","{":"\\{","}":"\\}",$:"\\$","%":"\\%","#":"\\#","&":"\\&",_:"\\_","~":"\\textasciitilde{}","^":"\\textasciicircum{}"};



var Gci=[{name:"True",standaloneSymbol:!0,kind:"symbol",latexTrigger:["\\top"]},{kind:"symbol",latexTrigger:"\\mathrm{True}",parse:"True"},{kind:"symbol",latexTrigger:"\\operatorname{True}",parse:"True"},{kind:"symbol",latexTrigger:"\\mathsf{T}",parse:"True"},{name:"False",standaloneSymbol:!0,kind:"symbol",latexTrigger:["\\bot"]},{kind:"symbol",latexTrigger:"\\operatorname{False}",parse:"False"},{kind:"symbol",latexTrigger:"\\mathsf{F}",parse:"False"},{name:"And",kind:"infix",latexTrigger:["\\land"],precedence:235},{kind:"infix",latexTrigger:["\\wedge"],parse:"And",precedence:235},{kind:"infix",latexTrigger:"\\&",parse:"And",precedence:235},{kind:"infix",latexTrigger:"\\operatorname{and}",parse:"And",precedence:235},{name:"Or",kind:"infix",latexTrigger:["\\lor"],precedence:230},{kind:"infix",latexTrigger:["\\vee"],parse:"Or",precedence:230},{kind:"infix",latexTrigger:"\\operatorname{or}",parse:"Or",precedence:230},{name:"Xor",kind:"infix",latexTrigger:["\\veebar"],precedence:232},{name:"Not",kind:"prefix",latexTrigger:["\\lnot"],precedence:880},{kind:"prefix",latexTrigger:["\\neg"],parse:"Not",precedence:880},{name:"Nand",kind:"infix",latexTrigger:["\\barwedge"],precedence:232},{name:"Nor",kind:"infix",latexTrigger:["⊽"],precedence:232},{kind:"function",symbolTrigger:"and",parse:"And"},{kind:"function",symbolTrigger:"or",parse:"Or"},{kind:"function",symbolTrigger:"not",parse:"Not"},{name:"Implies",kind:"infix",precedence:220,associativity:"right",latexTrigger:["\\implies"],serialize:"\\implies"},{latexTrigger:["\\Rightarrow"],kind:"infix",precedence:220,associativity:"right",parse:"Implies"},{latexTrigger:["\\Longrightarrow"],kind:"infix",precedence:220,associativity:"right",parse:"Implies"},{latexTrigger:["\\longrightarrow"],kind:"infix",precedence:220,associativity:"right",parse:"Implies"},{latexTrigger:["=",">"],kind:"infix",precedence:220,associativity:"right",parse:(t,e,i)=>{if(t.options.strict!==!1)return null;let n=t.parseExpression({...i,minPrec:220});return n===null?null:["Implies",e,n]}},{name:"Equivalent",latexTrigger:["\\iff"],kind:"infix",associativity:"right",precedence:219},{latexTrigger:["\\Leftrightarrow"],kind:"infix",associativity:"right",precedence:219,parse:"Equivalent"},{latexTrigger:["\\leftrightarrow"],kind:"infix",associativity:"right",precedence:219,parse:"Equivalent"},{latexTrigger:["\\Longleftrightarrow"],kind:"infix",associativity:"right",precedence:219,parse:"Equivalent"},{latexTrigger:["\\longleftrightarrow"],kind:"infix",associativity:"right",precedence:219,parse:"Equivalent"},{latexTrigger:["<","=",">"],kind:"infix",precedence:219,associativity:"right",parse:(t,e,i)=>{if(t.options.strict!==!1)return null;let n=t.parseExpression({...i,minPrec:219});return n===null?null:["Equivalent",e,n]}},{name:"IdenticallyEqual",latexTrigger:["\\equiv"],kind:"infix",associativity:"right",precedence:vo,parse:tee},{latexTrigger:["≡"],kind:"infix",associativity:"right",precedence:vo,parse:tee},{latexTrigger:["\\equiv"],kind:"prefix",precedence:vo,parse:(t,e)=>tee(t,t.error("missing",t.index),e??{minPrec:0})},{latexTrigger:["\\not","\\equiv"],kind:"infix",associativity:"right",precedence:vo,parse:(t,e,i)=>tee(t,e,i,!0)},{latexTrigger:["≢"],kind:"infix",associativity:"right",precedence:vo,parse:(t,e,i)=>tee(t,e,i,!0)},{latexTrigger:["\\pmod"],kind:"infix",precedence:vo-1,parse:(t,e)=>{let i=t.parseGroup()??t.parseToken();return["Mod",e,Cs(i)]}},{name:"Proves",kind:"infix",latexTrigger:["\\vdash"],precedence:220,associativity:"right",serialize:"\\vdash"},{name:"Entails",kind:"infix",latexTrigger:["\\vDash"],precedence:220,associativity:"right",serialize:"\\vDash"},{name:"Satisfies",kind:"infix",latexTrigger:["\\models"],precedence:220,associativity:"right",serialize:"\\models"},{name:"ForAll",kind:"prefix",latexTrigger:["\\forall"],precedence:200,serialize:iee("\\forall"),parse:xT("ForAll")},{name:"Exists",kind:"prefix",latexTrigger:["\\exists"],precedence:200,serialize:iee("\\exists"),parse:xT("Exists")},{name:"ExistsUnique",kind:"prefix",latexTrigger:["\\exists","!"],precedence:200,serialize:iee("\\exists!"),parse:xT("ExistsUnique")},{name:"NotForAll",kind:"prefix",latexTrigger:["\\lnot","\\forall"],precedence:200,serialize:iee("\\lnot\\forall"),parse:xT("NotForAll")},{name:"NotExists",kind:"prefix",latexTrigger:["\\lnot","\\exists"],precedence:200,serialize:iee("\\lnot\\exists"),parse:xT("NotExists")},{name:"KroneckerDelta",latexTrigger:["\\delta","_"],serialize:(t,e)=>{let i=Kt(e);if(i.length===0)return"\\delta";if(i.every(n=>si(n)))return`\\delta_{${i.map(n=>t.serialize(n)).join("")}}`;if(i.length===1){let n=t.serialize(i[0]);if(/^[0-9]{2,}$/.test(n))return`\\delta_{{${n}}}`}return`\\delta_{${i.map(n=>t.serialize(n)).join(", ")}}`},parse:t=>{let e=t.index;if(t.match("<{>")){let s=[];for(t.skipVisualSpace();/^[0-9a-zA-Z]$/.test(t.peek)||t.peek.startsWith("\\");){if(/^[0-9]$/.test(t.peek))s.push(parseInt(t.nextToken(),10));else{let a=/^[a-zA-Z]$/.test(t.peek)?t._parseLetterRunParts():null;if(a!==null)s.push(...a);else{let l=t.index,g=t.parseToken();if(typeof g!="string"||t.index!==l+1)break;s.push(g)}}t.skipVisualSpace()}if(s.length>1&&t.match("<}>"))return["KroneckerDelta",...s];t.index=e}let i=mcn(t);if(i!==null)return["KroneckerDelta",...i];if(t.options.strict===!1&&/^[0-9]$/.test(t.peek)){let s=t.index,a=[];for(;/^[0-9]$/.test(t.peek);)a.push(parseInt(t.nextToken(),10));if(a.length>1)return["KroneckerDelta",...a];t.index=s}let n=t.parseGroup();if(n===null){let s=t.parseToken();return s==null?null:["KroneckerDelta",s]}let r=qQe(n)??"Nothing",o=S9(r);return o?["KroneckerDelta",...o.map(s=>qQe(s)??"Nothing")]:Te(r)==="InvisibleOperator"?["KroneckerDelta",...Kt(r)]:r!==null?["KroneckerDelta",r]:null}},{name:"Boole",kind:"matchfix",openTrigger:"[",closeTrigger:"]",serialize:(t,e)=>{let i=We(e,1),n=i===null?null:Te(i);return bn(e)===1&&n&&nP.some(r=>r.name===n)?en(["\\lbrack",t.serialize(i),"\\rbrack"]):`\\operatorname{Boole}${t.wrapArguments(e)}`},parse:(t,e)=>{let i=Te(e);return!i||!nP.some(n=>n.name===i)?null:["Boole",e]}},{kind:"matchfix",openTrigger:"\\llbracket",closeTrigger:"\\rrbracket",parse:(t,e)=>{let i=Te(e);return!i||!nP.some(n=>n.name===i)?null:["Boole",e]}},{name:"Predicate",serialize:(t,e)=>{let i=Kt(e);if(i.length===0)return"";let n=i[0],r=typeof n=="string"?n:t.serialize(n);if(i.length===1)return r;let o=i.slice(1).map(s=>t.serialize(s));return`${r}(${o.join(", ")})`}}];

var dcn=new Set(["<{>","(","[","\\{","\\left"]),Icn=new Set(["<}>",")","]","\\}","\\right"]);



var pcn=new Set(["And","Or","Not","Xor","Nand","Nor","Implies","Equivalent","IdenticallyEqual","ForAll","Exists","ExistsUnique","NotForAll","NotExists","Element","NotElement","Subset","SubsetEqual","Superset","SupersetEqual","NotSubset","NotSuperset","NotSubsetNotEqual","NotSupersetNotEqual","SquareSubset","SquareSubsetEqual","SquareSuperset","SquareSupersetEqual","Divides","NotDivides","Predicate"]);

var bL=[["alpha","\\alpha",945],["beta","\\beta",946],["gamma","\\gamma",947],["delta","\\delta",948],["epsilon","\\epsilon",949],["epsilonSymbol","\\varepsilon",1013],["zeta","\\zeta",950],["eta","\\eta",951],["theta","\\theta",952],["thetaSymbol","\\vartheta",977],["iota","\\iota",953],["kappa","\\kappa",954],["kappaSymbol","\\varkappa",1008],["lambda","\\lambda",955],["mu","\\mu",956],["nu","\\nu",957],["xi","\\xi",958],["omicron","\\omicron",959],["pi","\\pi",960],["piSymbol","\\varpi",982],["rho","\\rho",961],["rhoSymbol","\\varrho",1009],["sigma","\\sigma",963],["finalSigma","\\varsigma",962],["tau","\\tau",964],["phi","\\phi",981],["phiLetter","\\varphi",966],["upsilon","\\upsilon",965],["chi","\\chi",967],["psi","\\psi",968],["omega","\\omega",969],["Alpha","\\Alpha",913],["Beta","\\Beta",914],["Gamma","\\Gamma",915],["Delta","\\Delta",916],["Epsilon","\\Epsilon",917],["Zeta","\\Zeta",918],["Eta","\\Eta",919],["Theta","\\Theta",920],["Iota","\\Iota",921],["Kappa","\\Kappa",922],["Lambda","\\Lambda",923],["Mu","\\Mu",924],["Nu","\\Nu",925],["Xi","\\Xi",926],["Omicron","\\Omicron",927],["CapitalPi","\\Pi",928],["Rho","\\Rho",929],["Sigma","\\Sigma",931],["Tau","\\Tau",932],["Phi","\\Phi",934],["Upsilon","\\Upsilon",933],["Chi","\\Chi",935],["Psi","\\Psi",936],["Omega","\\Omega",937],["digamma","\\digamma",989],["aleph","\\aleph",8501],["bet","\\beth",8502],["gimel","\\gimel",8503],["dalet","\\daleth",8504],["ell","\\ell",8467],["turnedCapitalF","\\Finv",8498],["turnedCapitalG","\\Game",8513],["weierstrass","\\wp",8472],["eth","\\eth",240],["invertedOhm","\\mho",8487],["hBar","\\hbar",295],["hSlash","\\hslash",8463],["blackClubSuit","\\clubsuit",9827],["whiteHeartSuit","\\heartsuit",9825],["blackSpadeSuit","\\spadesuit",9824],["whiteDiamondSuit","\\diamondsuit",9826],["sharp","\\sharp",9839],["flat","\\flat",9837],["natural","\\natural",9838]],fcn={Zeta:(t,e)=>"\\zeta"+t.wrapArguments(e),Beta:(t,e)=>"\\mathrm{B}"+t.wrapArguments(e)},Ccn=[...bL.map(([t,e,i])=>{let n={kind:"symbol",name:t,latexTrigger:[e],parse:t},r=fcn[t];return r&&(n.serialize=(o,s)=>Te(s)===t?r(o,s):""),n}),...bL.map(([t,e,i])=>({kind:"symbol",latexTrigger:[String.fromCodePoint(i)],parse:t}))];









var Dxe=256;





var Bcn=4096,nCe=new Map,e8e=new WeakSet,Wci=new WeakMap,Rci=new WeakSet;
















var xKe;
var Ele=0,Txe=!1;


var toe;


var Kxe=Symbol("no-alias"),oCe=new Map;

var Tcn=64,zcn=1e5;















var NKe;












con(Xci);




var cdn={primitives:new Map,composites:new WeakMap,results:new WeakMap},NWt=new WeakMap;

var SWt=new WeakSet,ye=class jl{static unknown=new jl("unknown");static number=new jl("number");static signed_infinity=new jl("+oo | -oo");static infinity=new jl("infinity");static nan=new jl("nan");static complex=new jl("complex");static real=new jl("real");static integer=new jl("integer");static string=new jl("string");static character=new jl("character");static dictionary=new jl("dictionary");static setNumber=new jl("set<number>");static setComplex=new jl("set<complex>");static setImaginary=new jl("set<imaginary>");static setReal=new jl("set<real>");static setRational=new jl("set<rational>");static setInteger=new jl("set<integer>");type;#e;#t;get facts(){return this.#e?.type===this.type?this.#e:this.#e=Li(this.type)}static from(e,i){if(e instanceof jl)return e;let n=typeof e=="string"&&!$z(e)?Si(e,i):e,r=BWt(i);if(typeof n=="string"){let s=r.primitives.get(n);return(s===void 0||s.type!==n)&&(s=new jl(n,i),r.primitives.set(n,s)),s}if(!eoe(n)&&!Axe(n))return new jl(n,i);let o=r.composites.get(n);return(o===void 0||o.type!==n)&&(o=new jl(n,i),r.composites.set(n,o)),o}static forResult(e,i){if(e===void 0)return;let n=e instanceof jl?e:void 0;i=n?.typeResolver??i;let r=n?.typeResolver===i?n:void 0,o=n?.type??(typeof e=="string"&&!$z(e)?Si(e,i):e);if(r!==void 0&&r.#t===o)return r;if(typeof o=="string"||eoe(o))return r??jl.from(o,i);let s=Axe(o),a=BWt(i),l=s?a.results.get(o):void 0;if(l!==void 0&&l.boxed.type===l.type)return l.type===o&&r!==void 0?(r.#t=o,r):(l.boxed.#t=l.type,l.boxed);let g=wM(o);s&&g!==o&&Tci(g);let u=g===o&&r!==void 0?r:jl.from(g,i);if(s){u.#t=g;let c={boxed:u,type:g};a.results.set(o,c),typeof g=="object"&&a.results.set(g,c)}return u}isPolymorphic;_typeResolver;get typeResolver(){return this._typeResolver}static _resolverOf(e){for(let i of e)if(i instanceof jl&&i._typeResolver!==void 0)return i._typeResolver}static widen(...e){return new jl(sn(...e.map(i=>i instanceof jl?i.type:i)),jl._resolverOf(e))}static narrow(...e){return new jl(dA(...e.map(i=>i instanceof jl?i.type:i)),jl._resolverOf(e))}constructor(e,i){if(this._typeResolver=i,typeof e=="string"?this.type=Si(e,i):this.type=e,this.isPolymorphic=Wl(this.type),typeof this.type=="object"&&typeof e!="string"&&!SWt.has(this.type)){if($y(this.type)){let n=new Error(`The type \`${ni(this.type)}\` is invalid: ${QUe}`);throw n.code="variadic-with-optional",n.rawMessage=QUe,n}if(this.isPolymorphic)sdt(this.type,i);else{if(Sh(this.type))throw new _c("unresolved-type-variable",`The type \`${ni(this.type)}\` refers to a type variable that is not quantified by a \`where\` clause: an open type is not declarable`);eoe(this.type)&&SWt.add(this.type)}}}_resolve(e){if(e instanceof jl)return e.type;if(typeof e!="string"||$z(e))return e;try{return Si(e)}catch(i){if(this._typeResolver===void 0)throw i;return Si(e,this._typeResolver)}}matches(e){let i=this._resolve(e);if(!this.isPolymorphic&&Wl(i))return Eli(this.type,i);if(!this.isPolymorphic)switch(i){case"integer":return this.facts.integer;case"rational":return this.facts.rational;case"real":return this.facts.real;case"imaginary":return this.facts.imaginary;case"complex":return this.facts.complex;case"number":return this.facts.belowNumber;case"nan":return this.facts.nan;case"infinity":return this.facts.infinity}return ie(this.type,i)}is(e){let i=this._resolve(e);return ie(this.type,i)&&ie(i,this.type)}isDisjointFrom(e){return yn(this.type,this._resolve(e))}couldMatch(e,i){let n=this._resolve(e),r=i?.nonEmpty===!0?ddt:Zm;return this.isPolymorphic||Wl(n)?r(Sm(this.type),Sm(n)):r(this.type,n)}get unionMembers(){return typeof this.type=="object"&&this.type.kind==="union"?this.type.types.map(e=>new jl(e,this._typeResolver)):[this]}get effects(){return Cl(this.type)}get isUnknown(){return this.type==="unknown"}toString(){return ni(this.type)}toJSON(){return this.toString()}[Symbol.toPrimitive](e){return e==="string"?this.toString():null}valueOf(){return this.toString()}},Lv={"(":["\\lparen","("],")":["\\rparen",")"],"[":["\\lbrack","\\[","["],"]":["\\rbrack","\\]","]"],"<":["<","\\langle"],">":[">","\\rangle"],"{":["\\{","\\lbrace"],"}":["\\}","\\rbrace"],":":[":","\\colon"],"|":["|","\\|","\\lvert","\\rvert"],"||":["||","\\Vert","\\lVert","\\rVert","\\|"]},zci=/^(\\(left|bigl|Bigl|biggl|Biggl))?\(/,R1={"\\left":"\\right","\\bigl":"\\bigr","\\Bigl":"\\Bigr","\\biggl":"\\biggr","\\Biggl":"\\Biggr","\\big":"\\big","\\Big":"\\Big","\\bigg":"\\bigg","\\Bigg":"\\Bigg","\\mathopen":"\\mathclose","\\mleft":"\\mright"},ioe=new Set(Object.values(R1)),ddn="literalParam_";
var BKe;

var Idn="\\u{FE0F}",hdn="\\u{20E3}",mdn="\\u{200D}",pdn="\\p{RI}\\p{RI}",fdn="(?:[\\u{E0020}-\\u{E007E}]+\\u{E007F})",MWt=`(?:\\p{EMod}|${Idn}${hdn}?|${fdn})`,Cdn="(?:(?=\\P{XIDC})(?=[^\\x23\\x2a\\x30-\\x39])\\p{Emoji})",WWt=`(?:${Cdn}${MWt}*|\\p{Emoji}${MWt}+|${pdn})`,Lci=`(?:${WWt})(${mdn}${WWt})*`,Adn=new RegExp(`(?:${Lci})+`,"u"),DIe=new RegExp(`^(?:${Lci})+$`,"u");
var nee=null;
var Eci={"\\mathord":"","\\mathop":"","\\mathbin":"","\\mathrel":"","\\mathopen":"","\\mathclose":"","\\mathpunct":"","\\mathinner":"","\\operatorname":"","\\text":"","\\mathrm":"_upright","\\mathit":"_italic","\\mathbf":"_bold","\\bold":"_bold","\\boldsymbol":"_bold","\\bm":"_bold","\\mathscr":"_script","\\mathcal":"_calligraphic","\\mathfrak":"_fraktur","\\mathsf":"_sansserif","\\mathtt":"_monospace","\\mathbb":"_doublestruck"},ydn={"\\mathring":"_ring","\\hat":"_hat","\\tilde":"_tilde","\\vec":"_vec","\\overline":"_bar","\\underline":"_underbar","\\dot":"_dot","\\ddot":"_ddot","\\dddot":"_dddot","\\ddddot":"_ddddot","\\acute":"_acute","\\grave":"_grave","\\breve":"_breve","\\check":"_check"};






var um=new WeakSet,kWt={Integers:"NegativeIntegers",RealNumbers:"NegativeNumbers"},Zdn={x:"PointX",y:"PointY",z:"PointZ",real:"Real",re:"Real",imag:"Imaginary",im:"Imaginary",count:"Length",length:"Length",total:"Sum",max:"Max",min:"Min",mean:"Mean",median:"Median",stdev:"StandardDeviation",sort:"Sort",unique:"Unique"};
var wdn={join:"Join"};








var i8e=new Set(["And","Or","Xor","Nand","Nor","Implies","Equivalent"]);




var Ydn={"+":"Add","-":"Subtract","*":"Multiply","\\cdot":"Multiply","\\times":"Multiply","\\circ":"Ring","\\cup":"Union","\\cap":"Intersection","\\oplus":"CirclePlus","\\otimes":"CircleTimes","\\star":"Star"};
var _ci=new WeakMap;



var $dt=new Set(["Pi","ExponentialE","ImaginaryUnit","GoldenRatio","EulerGamma","CatalanConstant"]);

var jci=[{surface:"if",kind:"prefix",precedence:245,operatorname:!0,build:wIn},{surface:"for",kind:"prefix",precedence:245,operatorname:!0,build:GIn},{surface:"for",kind:"infix",precedence:19,associativity:"none",mayDecline:!0,operatorname:!0,build:(t,e,i)=>{let n=t.index,r=xIn(t,e,i);if(r!==null)return r;t.index=n;let o=t5t(t,i);return o===null?(t.index=n,null):["ForAll",o,i5t(e)]}},{surface:"let",kind:"prefix",precedence:245,operatorname:!0,build:RIn},{surface:"break",kind:"prefix",precedence:245,operatorname:!0,build:()=>["Break"]},{surface:"continue",kind:"prefix",precedence:245,operatorname:!0,build:()=>["Continue"]},{surface:"return",kind:"prefix",precedence:245,operatorname:!0,build:(t,e)=>["Return",t.parseExpression(e)??"Nothing"]},{surface:"for all",kind:"prefix",precedence:200,build:(t,e)=>xT("ForAll")(t,e)},{surface:"for all",kind:"infix",precedence:19,associativity:"none",mayDecline:!0,build:(t,e,i)=>{let n=t.index,r=t5t(t,i);return r===null?(t.index=n,null):["ForAll",r,i5t(e)]}},{surface:"there exists",kind:"prefix",precedence:200,build:(t,e)=>xT("Exists")(t,e)},{surface:"where",kind:"infix",precedence:21,associativity:"none",mayDecline:!0,operatorname:!0,build:(t,e,i)=>SIn(t,e,i)},{surface:"such that",kind:"infix",precedence:21,associativity:"right",build:(t,e,i)=>["Colon",e,t.parseExpression({...i,minPrec:21})??t.error("missing",t.index)]},{surface:"and",kind:"prefix",precedence:235,build:(t,e)=>(t.skipVisualSpace(),t.parseExpression(e)??"Nothing")},{surface:"and",kind:"infix",precedence:235,associativity:"right",build:(t,e,i)=>["And",e,t.parseExpression({...i,minPrec:235})??t.error("missing",t.index)]},{surface:"or",kind:"infix",precedence:230,associativity:"right",build:(t,e,i)=>["Or",e,t.parseExpression({...i,minPrec:230})??t.error("missing",t.index)]},{surface:"implies",kind:"infix",precedence:220,associativity:"right",operatorname:!0,build:(t,e,i)=>["Implies",e,t.parseExpression({...i,minPrec:220})??t.error("missing",t.index)]},{surface:"iff",kind:"infix",precedence:219,associativity:"right",operatorname:!0,build:(t,e,i)=>["Equivalent",e,t.parseExpression({...i,minPrec:219})??t.error("missing",t.index)]},{surface:"if and only if",kind:"infix",precedence:219,associativity:"right",build:(t,e,i)=>["Equivalent",e,t.parseExpression({...i,minPrec:219})??t.error("missing",t.index)]}];
var noe=new Map,nS=new Map;


var n$="topic_marker";



var Kdn="\\operatorname{Block}(",n8e=240,Qci=new Set([...Lv["("],...Lv["["],...Lv["{"],...Lv["<"],"<{>"]),_xe=new Set([...Lv[")"],...Lv["]"],...Lv["}"],...Lv[">"],"<}>"]),Ldn=new RegExp(`(?:${[...Object.keys(R1),...ioe].map(t=>t.replace(/\\/g,"\\\\")).join("|")})(?![a-zA-Z])`,"g");




var Jdn=new Set(["List","Range","Linspace"]);

var _dn=[{latexTrigger:["\\placeholder"],kind:"symbol",parse:t=>{for(;t.match("<space>"););if(t.match("["))for(;!t.match("]")&&!t.atBoundary;)t.nextToken();for(;t.match("<space>"););if(t.match("<{>"))for(;!t.match("<}>")&&!t.atBoundary;)t.nextToken();return"Nothing"}},{name:"ContinuationPlaceholder",standaloneSymbol:!0,latexTrigger:["\\dots"]},{latexTrigger:["\\ldots"],parse:"ContinuationPlaceholder"},{latexTrigger:["\\cdots"],parse:"ContinuationPlaceholder"},{latexTrigger:["\\dotsb"],parse:"ContinuationPlaceholder"},{latexTrigger:["\\dotsc"],parse:"ContinuationPlaceholder"},{latexTrigger:["\\dotsm"],parse:"ContinuationPlaceholder"},{latexTrigger:["…"],parse:"ContinuationPlaceholder"},{latexTrigger:[".",".","."],parse:"ContinuationPlaceholder"},{latexTrigger:["\\vdots"],parse:"ContinuationPlaceholder"},{latexTrigger:["\\ddots"],parse:"ContinuationPlaceholder"},{name:"Typed",serialize:(t,e)=>t.serialize(We(e,1))},{name:"Function",latexTrigger:["\\mapsto"],kind:"infix",precedence:ob,parse:(t,e,i)=>{let n=t.operandDiagnosticCheckpoint,r=[],o=[],s=c=>t.binderSymbol(c)??si(c),a=c=>{let d=Te(c)==="Typed",I=s(d?We(c,1):c);return I?(o.push(I),r.push(d?si(We(c,1))!==null?c:["Typed",I,...Kt(c).slice(1)]:I),!0):!1},l=!0;if(Te(e)==="Delimiter"){let c=We(e,1);c==null||c==="Nothing"?l=!1:e=c}if(l){if(Te(e)==="Sequence"){for(let c of Kt(e))if(!a(c))return null}else if(!a(e))return null}let g;t.pushSymbolTable();try{for(let c of r){let d=Te(c)==="Typed"?si(We(c,1)):si(c);if(!d)continue;let I=Te(c)==="Typed"?We(c,2):null,h=I===null&&t.resolveSymbol(d)?.type.matches("function")?"function":"value";if(I!==null)try{h=new ye(lo(I)??si(I)??"unknown")}catch{}t.addSymbol(d,h)}g=t.parseExpression({...i??{},minPrec:21})??"Nothing"}finally{t.popSymbolTable()}let u=!1;return Te(g)==="Delimiter"&&Te(We(g,1))==="Sequence"?(t._pruneUndeclared(o,n),["Function",g,...r]):(Te(g)==="Delimiter"&&(u=!0,g=We(g,1)??"Nothing"),Te(g)==="Sequence"&&(g=[u?"Tuple":"Block",...Kt(g)]),t._pruneUndeclared(o,n),["Function",g,...r])},serialize:(t,e)=>{let i=Kt(e),n=u=>{if(Te(u)!=="Typed")return null;let c=We(u,2),d=lo(c)??si(c);return d!==null&&r8e(d)?d:null},r=u=>n(u)!==null,o=u=>{if(Te(u)!=="Typed")return t.serialize(u);let c=t.serialize(We(u,1)??"Nothing"),d=n(u);return d===null?c:en([c,"\\colon",d])},s=u=>["Tuple","Single","Pair","Triple"].includes(Te(u)),a=u=>{let c=Te(u),d=Kt(u),I,h;if(s(u)||c==="Spread")I=c==="Spread"?"Spread":"Tuple",h=d.map(a);else if(c==="Optional"||c==="Typed")I=c,h=[a(d[0]??"Nothing"),...d.slice(1).map(m=>t.serialize(m))];else return t.serialize(u);return`\\mathrm{${I}}`+t.wrapString(h.join(", "),"normal")};if(i.length<1)return"()\\mapsto()";let l=RKe(We(e,1));if(i.length===1){let u=WIn(We(e,1));if(u===null||u.length===0)return en(["()","\\mapsto",t.serialize(l)]);let c=u.map(d=>t.serialize(d)).join(", ");return en([u.length===1?c:t.wrapString(c,"normal"),"\\mapsto",t.serialize(l)])}let g=i.slice(1);if(g.some(u=>s(u)||["Spread","Optional"].includes(Te(u)))){let u=Te(l)==="Block"?"\\mathrm{Block}"+t.wrapString(Kt(l).map(c=>Te(c)==="Assign"?t.serializeFunction(c):t.serialize(c)).join(", "),"normal"):t.serialize(l);return"\\mathrm{Function}"+t.wrapString([u,...g.map(a)].join(", "),"normal")}return i.length===2&&!r(We(e,2))?en([t.serialize(We(e,2)),"\\mapsto",t.serialize(l)]):en([t.wrapString(Kt(e)?.slice(1).map(o).join(", "),"normal"),"\\mapsto",t.serialize(l)])}},{name:"ApplyWhole",kind:"function",serialize:(t,e)=>t.serializeAtDepth(["Apply",...Kt(e)],t.depth)},{name:"Module",kind:"function",serialize:(t,e)=>{let i=bn(e)===1?We(e,1):null;return i===null||si(i)===null?t.serializeFunction(e):t.serializeAtDepth(i,t.depth)}},{name:"Apply",kind:"function",symbolTrigger:"apply",serialize:(t,e)=>{let i=We(e,1),n=Te(i);if(n==="Module"&&bn(i)===1){let s=si(We(i,1));if(s!==null)return t.serializeAtDepth([s,...Kt(e).slice(1)],t.depth)}if(n==="Derivative"){let s=Pdn(t,e);if(s!==null)return s;if(HWt(i))return`\\operatorname{Apply}(${Kt(e).map(a=>t.serialize(a)).join(", ")})`}if(n==="InverseFunction"||n==="Derivative"){let s=t.options.applyFunctionStyle(e,t.level),a=Kt(e).slice(1);return t.serializeFunction(i,t.dictionary.ids.get(n))+t.wrapString(a.map(l=>t.serialize(l)).join(", "),s)}if(n==="Function"){let s=Kt(e).slice(1);return en([t.wrapString(t.serialize(i),"normal"),t.wrapString(s.map(a=>t.serialize(a)).join(", "),"normal")])}let r=We(e,2);if(typeof i=="string"){let s=Kt(e);return t.serializeAtDepth(s,t.depth)}if(r!==null&&bn(e)===2){let s=en([t.wrap(i,20),"\\lhd",t.wrap(r,20)]);return t.depth>0?t.wrapString(s,t.options.groupStyle(e,t.level+1)):s}let o=t.options.applyFunctionStyle(e,t.level);return en(["\\operatorname{apply}",t.wrapString(Kt(e).map(s=>t.serialize(s)).join(", "),o)])}},{latexTrigger:"\\lhd",kind:"infix",precedence:20,parse:"Apply"},{name:n$,standaloneSymbol:!0,serialize:"\\square"},{name:"Pipe",latexTrigger:"\\rhd",kind:"infix",precedence:20,parse:ree},{latexTrigger:"\\triangleright",kind:"infix",precedence:20,parse:ree},{latexTrigger:"\\vartriangleright",kind:"infix",precedence:20,parse:ree},{latexTrigger:"|>",kind:"infix",precedence:20,parse:ree},{latexTrigger:["⊳"],kind:"infix",precedence:20,parse:ree},{latexTrigger:"|>",kind:"prefix",precedence:20,parse:oee},{latexTrigger:"\\rhd",kind:"prefix",precedence:20,parse:oee},{latexTrigger:"\\triangleright",kind:"prefix",precedence:20,parse:oee},{latexTrigger:"\\vartriangleright",kind:"prefix",precedence:20,parse:oee},{latexTrigger:["⊳"],kind:"prefix",precedence:20,parse:oee},{name:"EvaluateAt",openTrigger:".",closeTrigger:"|",kind:"matchfix",parse:(t,e)=>{let i=t.index,n=()=>(t.index=i,["EvaluateAt",e]);t.skipSpace();let r=t.match("_")?t.parseGroup()??t.parseToken():null;if(r===null)return n();let o=t.index;t.skipSpace();let s=t.match("^")?t.parseGroup()??t.parseToken():null;s===null&&(t.index=o);let a=Te(e)==="Delimiter"&&bn(e)===1,l=a?We(e,1):e,g=[r];Te(r)==="Delimiter"&&lo(We(r,2))===","&&Te(We(r,1))==="Sequence"&&(g=[...Kt(We(r,1))]);let u=I=>Te(I)==="Equal"&&si(We(I,1))!==null,c=g.filter(u).length;if(c>0&&c<g.length||s!==null&&g.length!==1)return n();let d=u(g[0])?We(g[0],2):g[0];if(s!==null&&Te(d)==="Delimiter"&&Te(We(d,1))==="Sequence")return n();if(c>0){let I=["Function",l,...g.map(m=>We(m,1))],h=g.map(m=>We(m,2));return s!==null?["EvaluateAt",I,h[0],s]:["EvaluateAt",I,h.length===1?h[0]:["Tuple",...h]]}return s!==null?["EvaluateAt",l,g[0],s]:a?["EvaluateAt",l,...g]:n()},serialize:(t,e)=>{let i=We(e,1);if(!i)return"";let n=Kt(e).slice(1),r=s=>t.serialize(s),o=s=>`\\left.\\left(${r(s)}\\right)\\right|`;if(Te(i)==="Function"){let s=Kt(i).slice(1),a=We(i,1);if(Te(a)==="Block"&&bn(a)===1&&(a=We(a,1)),n.length===2)return s.length===1?`${o(a)}_{${r(s[0])}=${r(n[0])}}^{${r(n[1])}}`:`${o(i)}_{${r(n[0])}}^{${r(n[1])}}`;if(n.length===1&&s.length===1)return`${o(a)}_{${r(s[0])}=${r(n[0])}}`;let l=n[0];if(n.length===1&&s.length>1&&["Tuple","Pair","Triple"].includes(Te(l))&&bn(l)===s.length){let g=Kt(l);return`${o(a)}_{${s.map((u,c)=>`${r(u)}=${r(g[c])}`).join(", ")}}`}}return n.length===0?o(i):n.length===2?`${o(i)}_{${r(n[0])}}^{${r(n[1])}}`:`${o(i)}_{${n.map(s=>r(s)).join(", ")}}`}},{name:"Assign",latexTrigger:"\\coloneq",kind:"infix",associativity:"right",precedence:_ie,serialize:(t,e)=>{let i=_Mt(We(e,1));if(Te(We(e,2))==="Function"){let n=We(e,2),r=RKe(_Mt(We(n,1))),o=Kt(n).slice(1);return en([t.serialize(i),t.wrapString(o.map(s=>t.serialize(s)).join(", "),t.options.applyFunctionStyle(e,t.level)),"\\coloneq",t.serialize(r)])}return en([t.serialize(i),"\\coloneq",t.serialize(We(e,2))])},parse:lCe},{symbolTrigger:"Assign",kind:"function",parse:"Assign"},{symbolTrigger:"Declare",kind:"function",parse:"Declare"},{latexTrigger:"\\coloneqq",kind:"infix",associativity:"right",precedence:_ie,parse:lCe},{latexTrigger:"\\colonequals",kind:"infix",associativity:"right",precedence:_ie,parse:lCe},{latexTrigger:[":","="],kind:"infix",associativity:"right",precedence:_ie,parse:lCe},{name:"Colon",latexTrigger:":",kind:"infix",associativity:"right",precedence:n8e,parse:FWt,serialize:(t,e)=>en([t.serialize(We(e,1)),"\\colon",t.serialize(We(e,2))])},{latexTrigger:"\\colon",kind:"infix",associativity:"right",precedence:n8e,parse:FWt},{name:"BaseForm",serialize:(t,e)=>{let i=Zr(We(e,2))??NaN;if(isFinite(i)&&i>=2&&Number.isInteger(i)){let r=Ndn(We(e,1));if(r!==null&&r>=0n){let o=Sdn(r,i);if(o!==null&&/^[0-9]+$/.test(o))return`${o}_{${i}}`;if(o!==null&&i<=36)return`${t.serialize({str:o})}_{${i}}`}}let n=si(We(e,2));if(n!==null){let r=Bdn(We(e,1),n);if(r!==null)return`${r}_{${n}}`}return"\\operatorname{BaseForm}("+t.serialize(We(e,1))+", "+t.serialize(We(e,2))+")"}},{name:"Sequence",serialize:Ddn},{name:"InvisibleOperator",serialize:Hdn},{name:"Delimiter",serialize:(t,e)=>{let i=t.options.groupStyle(e,t.level+1),n=We(e,1);if(bn(e)===1){let c=Te(n);if(c==="Block"||c==="Apply")return t.wrapString(t.serializeAtDepth(n,0),i,"()");if(c==="List"||c==="Set"||c==="Tuple"||c==="Pair"||c==="Triple"||c==="Single")return t.wrapString(t.serialize(n),i,"()")}let r={Set:"{,}",List:"[,]",Tuple:"(,)",Single:"(,)",Pair:"(,)",Triple:"(,)",Sequence:"(,)",String:'""'}[Te(n)],o=r?n:["Sequence",n];r??="(,)";let s=!1;if(bn(e)>1){let c=lo(We(e,2));typeof c=="string"&&c.length<=3&&(r=c,s=!0)}let[a,l,g]=["","",""];if(r.length===3?[a,l,g]=r:r.length===2?[a,g]=r:r.length===1&&(l=r),s&&l===""&&(l=","),a==="["&&g==="]"&&Te(n)!=="List"){let c=Te(n);if(c==="Set"||c==="Tuple"||c==="Pair"||c==="Triple"||c==="Single")return t.wrapString(t.serialize(n),i,"()");if(c==="Sequence"&&bn(n)>1)return see(t,["Tuple",...Kt(n)]);[a,g]=["(",")"]}let u=n===null?"":Jxe(l)(t,o);return t.wrapString(u,i,a+g)}},{name:"Tuple",serialize:see},{name:"Dictionary",serialize:(t,e)=>en(["\\operatorname{Dictionary}",t.wrapArguments(e)])},{name:"KeyValuePair",serialize:(t,e)=>en(["\\operatorname{KeyValuePair}",t.wrapArguments(e)])},{name:"Pair",serialize:see},{name:"Triple",serialize:see},{name:"Single",serialize:see},{name:"Domain",serialize:(t,e)=>Te(e)==="Error"?t.serialize(e):`\\mathbf{${t.serialize(We(e,1))}}`},{latexTrigger:["\\mathtip"],parse:t=>{let e=t.parseGroup();return t.parseGroup(),e}},{latexTrigger:["\\texttip"],parse:t=>{let e=t.parseGroup();return t.parseGroup(),e}},{latexTrigger:["\\error"],parse:t=>["Error",t.parseGroup()]},{name:"ArbitraryConstant",serialize:DWt("c")},{name:"ArbitraryInteger",serialize:DWt("n")},{latexTrigger:["\\constant"],parse:t=>{let e=t.index;t.skipSpace();let i=[];if(t.parseStringGroup(!1,i)===null)return t.error("expected-argument",e);let n=i.map(s=>s==="<{>"?"{":s==="<}>"?"}":s==="<space>"?" ":s).join(""),r=/^\s*([cn])\s*_\s*(?:\{\s*([1-9][0-9]*)\s*\}|([1-9]))\s*$/.exec(n),o=r===null?void 0:Number(r[2]??r[3]);return r===null||!Number.isSafeInteger(o)?t.error(["unexpected-argument",{str:n}],e):[r[1]==="c"?"ArbitraryConstant":"ArbitraryInteger",o]}},{name:"Error",serialize:(t,e)=>{let i=We(e,1);if(lo(i)==="missing")return`\\error{${t.options.missingSymbol??"\\placeholder{}"}}`;let n=Odn(t,e)||"\\blacksquare",r=Te(i)==="ErrorCode"?lo(We(i,1)):lo(i);if(r==="no-product-between-points"){let o=lo(We(i,2));return`\\mathtip{\\error{${n}}}{\\text{points have no implicit product}${o==="dimension-mismatch"?"\\text{ — they have different dimensions}":o==="cross-applies"?"\\text{ — }\\mathrm{Dot}\\text{ is the inner product, }\\mathrm{Cross}\\text{ the cross product}":"\\text{ — use }\\mathrm{Dot}\\text{ for the inner product}"}}`}return r==="no-division-by-point"?`\\mathtip{\\error{${n}}}{\\text{a point cannot be a divisor}}`:r==="incompatible-type"?`\\mathtip{\\error{${n}}}{\\in ${t.serialize(We(i,3))}\\notin ${t.serialize(We(i,2))}}`:typeof r=="string"?`\\error{${n}}`:`\\error{${n}}`}},{name:"ErrorCode",serialize:(t,e)=>{let i=lo(We(e,1));return i==="missing"?t.options.missingSymbol??"\\placeholder{}":i==="unexpected-command"||i==="unexpected-operator"||i==="unexpected-token"||i==="invalid-symbol"||i==="unknown-environment"||i==="unexpected-base"||i==="incompatible-type"||i==="no-product-between-points"||i==="no-division-by-point"?"":`\\texttip{\\error{\\blacksquare}}{\\mathtt{${i}}}`}},{name:"FromLatex",serialize:(t,e)=>`\\texttt{${XWt(lo(We(e,1)))}}`},{name:"Latex",serialize:(t,e)=>e===null?"":en(DQe(e,i=>lo(i)??t.serialize(i)))},{name:"LatexString",serialize:(t,e)=>e===null?"":en(DQe(e,i=>t.serialize(i)))},{name:"LatexTokens",serialize:jdn},{kind:"postfix",precedence:850,latexTrigger:["."],parse:Wdn},{name:"At",kind:"postfix",precedence:810,latexTrigger:["["],parse:gCe("]"),serialize:(t,e)=>{let i=Kt(e),n=t.wrap(i[0]??"Nothing",AL),r=i.slice(1).map(o=>t.serialize(o));return t.indexStyle(e,t.level)==="bracket"?en([n,"[",r.join(", "),"]"]):ZM("_",n,r.join(","))}},{kind:"postfix",precedence:810,latexTrigger:["\\lbrack"],parse:gCe("\\rbrack")},{kind:"postfix",precedence:810,latexTrigger:["\\left","\\lbrack"],parse:gCe("\\right","\\rbrack")},{kind:"postfix",precedence:810,latexTrigger:["\\left","["],parse:gCe("\\right","]")},{kind:"postfix",precedence:800,latexTrigger:["\\left","\\{"],parse:(t,e)=>VWt(t,e,["\\right","\\}"])},{kind:"postfix",precedence:800,latexTrigger:["\\{"],parse:(t,e)=>VWt(t,e,["\\}"])},{kind:"postfix",latexTrigger:["_"],parse:(t,e,i)=>{let n=t.index,r=t.parseGroup(),o=t.options.strict===!1,s=g=>/^[0-9]$/.test(g),a=o&&t.peek==="0"&&s(t.latex(t.index+1,t.index+2));if(r===null&&o&&s(t.peek)&&!a){let g="";for(;s(t.peek);)g+=t.nextToken();let u=Number(g);r=Number.isSafeInteger(u)?u:{num:g},/^\p{L}$/u.test(t.peek)&&t._emitAmbiguity?.("ambiguous-implicit-subscript",n-1,t.index+1,si(e)!==null?{base:si(e),subscript:r}:{subscript:r})}if(r===null&&(r=t.parseToken(),r!==null&&t._emitScriptLetterRunSplit?.(n,r),o&&r!==null&&t.index===n+1&&(/^\p{L}$/u.test(t.latex(n,n+1))||a&&!Wg(e))&&s(t.peek))){let g=t.index,u=c=>t.latex(c,c+1);for(;s(u(g));)g+=1;if(u(g)==="."&&s(u(g+1)))for(g+=1;s(u(g));)g+=1;t._emitAmbiguity?.("ambiguous-implicit-subscript",n-1,g,si(e)!==null?{base:si(e),subscript:r}:{subscript:r})}r===null&&t.options.strict===!1&&t.peek==="("&&(r=t.parseEnclosure());let l=si(e);if(r!==null&&(l&&t.resolveSymbol(l,"indexed-base")?.type.matches("indexed_collection<any>")||Te(e)==="List")){if(Te(r)==="Delimiter"&&(r=We(r,1)??"Nothing"),Te(r)==="Sequence")return["At",e,...Kt(r)];let g=["At",e,r];return l&&t._recordSubscriptAt?.(g,l,n-1,t.index),g}if(r!==null){let g=xdn(e,r);if(g!==null)return g}return r!==null&&si(r)==="Nothing"?e:["Subscript",e,r]}},{name:"List",kind:"matchfix",openTrigger:"[",closeTrigger:"]",parse:edi,serialize:lIn},{kind:"matchfix",openTrigger:"(",closeTrigger:")",parse:Qdn},{name:"AngleBracket",kind:"matchfix",openTrigger:["\\langle"],closeTrigger:["\\rangle"],parse:(t,e)=>{if(t._isEmptyMatchfixBody(e))return["AngleBracket"];let i=e;return Te(i)==="Delimiter"&&(i=We(i,1)??i),Te(i)==="Sequence"||Te(i)==="List"?["AngleBracket",...Kt(i)]:["AngleBracket",i]},serialize:(t,e)=>en(["\\langle ",Kt(e).map(i=>t.serialize(i)).join(", ")," \\rangle"])},{latexTrigger:[","],kind:"infix",precedence:20,parse:(t,e,i)=>{let n={trailingEmpty:!1,emptyIsError:!0},r=MKe(t,i,e,20,",",n);return r===null?null:(n.trailingEmpty&&r.length>1&&r.pop(),["Delimiter",["Sequence",...r],{str:","}])}},{latexTrigger:[","],kind:"prefix",precedence:20,parse:(t,e)=>{let i={trailingEmpty:!1,emptyIsError:!0},n=MKe(t,e,null,20,",",i);return n===null?null:(i.trailingEmpty&&n.length>1&&n.pop(),["Delimiter",["Sequence",...n],{str:","}])}},{name:"Range",latexTrigger:[".","."],kind:"infix",precedence:800,parse:(t,e)=>t.peek==="."?null:aCe(t,e),serialize:(t,e)=>{let i=Kt(e);if(i.length===0)return"";if(i.length===1)return"1.."+t.serialize(We(e,1));if(i.length===2)return t.wrap(We(e,1),800)+".."+t.wrap(We(e,2),800);if(i.length===3){let n=We(e,1),r=We(e,3),o=uIn(n,r);return o!==null?t.wrap(n,800)+".."+t.wrap({num:o},800)+".."+t.wrap(We(e,2),800):cIn(n)?t.wrap(n,800)+"..("+(t.wrap(n,Xc)+"+"+t.wrap(r,Xc))+").."+t.wrap(We(e,2),800):"\\operatorname{Range}("+i.map(s=>t.serialize(s)).join(", ")+")"}return""}},{latexTrigger:[".",".","."],kind:"infix",precedence:Cc,parse:(t,e)=>{let i=t.index-3,n=/^[0-9]$/.test(t.peek),r=aCe(t,e,!0);return r!==null&&n&&t.options.strict===!1&&$dn(e)&&t._emitAmbiguity?.("ambiguous-range",i,t.index),r}},{latexTrigger:["\\ldots"],kind:"infix",precedence:Cc,parse:(t,e)=>aCe(t,e,!0)},{latexTrigger:["\\dots"],kind:"infix",precedence:Cc,parse:(t,e)=>aCe(t,e,!0)},{latexTrigger:[";"],kind:"infix",precedence:19,parse:(t,e,i)=>{let n={trailingEmpty:!1,emptyIndices:new Set},r=MKe(t,i,e,19,";",n);if(r===null)return null;let o=!1;if(r.length>1&&n.trailingEmpty&&(r.pop(),o=!0),r.some(a=>Te(a)==="Assign"||tIt(a))||o&&r.length===1)return fdi(r,t);let s=["Sequence",...r];return _ci.set(s,new Set([...n.emptyIndices].map(a=>a+1))),["Delimiter",s,"';'"]}},...zdn(),{name:"Block",serialize:(t,e)=>{let i=Kt(e);if(!i||i.length===0)return"";let n=BIn(t,i);if(n!==null)return n;let r=[],o=[];for(let a=0;a<i.length;a++){let l=i[a];if(Te(l)==="Assign"){r.push(t.serializeFunction(l)),o.push(l);continue}if(Te(l)!=="Declare"){r.push(t.serialize(l)),o.push(l);continue}let g=si(We(l,1)),u=We(l,2);if(Idi(l)!==null){let f=["Assign",g,eIt(l)];r.push(t.serialize(f)),o.push(f);continue}let c=u===null?null:lo(u);if(g===null||bn(l)>3||bn(l)===3&&c===null||u!==null&&(c===null||!r8e(c)||/[%#$&~\\{}^]/.test(c))){r.push(t.serializeFunction(l)),o.push(l);continue}let d=bn(l)===3?We(l,3):null,I=i[a+1],h=d===null&&I!==void 0&&Te(I)==="Assign"&&si(We(I,1))===g,m=qy(t,"let",{trail:!0}),p;c&&d!==null?p=en([m,t.serialize(g),"\\colon",c,"\\coloneq",t.serialize(d)]):c?p=en([m,t.serialize(g),"\\colon",c,...h?["\\coloneq",t.serialize(We(I,2))]:[]]):h?p=t.serialize(I):p=en([m,t.serialize(g)]),h&&(a+=1),r.push(p),o.push(["Assign",g,"Nothing"])}let s=a=>t.depth>0?en(["\\left(",a,"\\right)"]):a;return r.length===1?s(`${r[0]};`):o.some(a=>Te(a)==="Assign")?s(r.join("; ")):o.every(a=>{let l=Te(a);return i$(l)||LD(l)})?en([Kdn,r.join(", "),")"]):en(["\\begin{cases}",r.join("\\\\"),"\\end{cases}"])}},{name:"If",serialize:(t,e)=>{let i=Kt(e);if(!i||i.length<2)return"";if(i.length===2){let n=hdi(t,i[0]);return n===null||!p8e(i[1])?t.serializeFunction(e):mdi(t,i[1],n)}return en([qy(t,"if",{trail:!0}),t.serialize(i[0]),qy(t,"then",{lead:!0,trail:!0}),t.serialize(i[1]),qy(t,"else",{lead:!0,trail:!0}),t.serialize(i[2])])}},{name:"Loop",serialize:(t,e)=>{let i=Kt(e);if(!i||i.length===0)return"";let n=i[0],r=i.slice(1);if(r.length===1&&Te(r[0])==="Element"){let o=r[0],s=We(o,1),a=We(o,2);if(Te(a)==="Range"){let l=We(a,1),g=We(a,2);return en([qy(t,"for",{trail:!0}),t.serialize(s),qy(t,"from",{lead:!0,trail:!0}),t.serialize(l),qy(t,"to",{lead:!0,trail:!0}),t.serialize(g),qy(t,"do",{lead:!0,trail:!0}),t.serialize(n)])}}return en(["\\operatorname{Loop}(",i.map(o=>t.serialize(o)).join(", "),")"])}},...["ParallelLoop","ParallelComprehension"].map(t=>({name:t,serialize:(e,i)=>en([`\\operatorname{${t}}\\left(`,Kt(i).map(n=>Te(n)==="Element"&&bn(n)>=3&&si(We(n,3))!=="Nothing"?en(["\\operatorname{Element}\\left(",Kt(n).map(r=>e.serialize(r)).join(", "),"\\right)"]):e.serialize(n)).join(", "),"\\right)"])})),{name:"Comprehension",serialize:(t,e)=>{let i=Kt(e);if(!i||i.length<2)return"";let n=i[0],r=i.slice(1),o=g=>bn(g)>=3&&si(We(g,3))!=="Nothing";if(r.some(o))return en(["\\operatorname{Comprehension}\\left(",[t.serialize(n),...r.map(g=>o(g)?en(["\\operatorname{Element}\\left(",Kt(g).map(u=>t.serialize(u)).join(", "),"\\right)"]):t.serialize(g))].join(", "),"\\right)"]);let s=r.map(g=>{let u=We(g,1),c=We(g,2);return en([t.serialize(u)," = ",t.serialize(c)])}).join(", "),a=t.serialize(n),l=en([a," \\operatorname{for} ",s]);return en(["\\left[",l,"\\right]"])}},{name:"Break",serialize:t=>qy(t,"break")},{name:"Continue",serialize:t=>qy(t,"continue")},{name:"Return",serialize:(t,e)=>{let i=We(e,1);return i===null||si(i)==="Nothing"?qy(t,"return"):en([qy(t,"return",{trail:!0}),t.serialize(i)])}},{name:"CharacterFrom",serialize:(t,e)=>{let i=lo(We(e,1));return i===null?`\\operatorname{CharacterFrom}(${t.serialize(We(e,1))})`:`\\text{${wci(i)}}`}},{name:"Text",serialize:(t,e)=>{let i=Kt(e);if(i.length===0)return"";let n=-1,r=-1;for(let a=0;a<i.length;a++)lo(i[a])!==null&&(n<0&&(n=a),r=a);if(n<0)return en(i.map(a=>t.serialize(a)));let o=[];for(let a=0;a<n;a++)o.push(t.serialize(i[a]));let s="";for(let a=n;a<=r;a++){let l=lo(i[a]);l!==null?s+=XWt(l):Te(i[a])==="Annotated"||Te(i[a])==="Text"?s+=t.serialize(i[a]):s+="$"+t.serialize(i[a])+"$"}Oci(s)&&(s="{}"+s),o.push("\\text{"+s+"}");for(let a=r+1;a<i.length;a++)o.push(t.serialize(i[a]));return en(o)}},{name:"String",latexTrigger:["\\text"],parse:t=>rm(t),serialize:(t,e)=>{let i=Kt(e);return i.length===0?"\\text{}":en(["\\text{",i.map(n=>t.serialize(n)).join(""),"}"])}},{name:"Subscript",latexTrigger:["_"],kind:"infix",serialize:(t,e)=>{if(bn(e)===2){let i=We(e,1),n=Te(i)==="Conjugate"&&Wg(We(i,1)),r=n?t.serialize(i):t.wrapPowerBase(i),o=Te(i),s=o?t.dictionary.ids.get(o)?.kind:void 0;i!==null&&!n&&(EYe(r)||o!==""&&o!=="Delimiter"&&(s===void 0||s==="symbol")&&/(\)|\\right\))$/.test(r))&&(r=t.wrapString(r,t.options.groupStyle(i,t.level+1))),i!==null&&!n&&r.startsWith("-")&&(r=t.wrapString(r,t.options.groupStyle(i,t.level+1)));let a=We(e,2),l=c=>[...c].flatMap(d=>Te(d)==="Sequence"?l(Kt(d)):[d]),g=Te(a)==="Sequence"&&bn(a)>1?l(Kt(a)):null,u=g?g.map(c=>t.serialize(c)).join(", "):t.serialize(a);return Te(a)==="BaseForm"&&/_\{[^{}]*\}$/.test(u)?`${n?`{${r}}`:r}_{{${u}}}`:(n?`{${r}}`:r)+"_{"+(dIn(a)?`(${u})`:u)+"}"}return"_{"+t.serialize(We(e,1))+"}"}},{name:"IndexedSequence",serialize:(t,e)=>{let i=u8e(We(e,1)),n=We(e,2),r=We(e,3),o=bn(e)>=4?Kt(e)?.[3]??null:null,s=`\\left\\{${t.serialize(i)}\\right\\}_{${t.serialize(n)}=${t.serialize(r)}}`;return o===null?s:`${s}^{${t.serialize(o)}}`}},{name:"Superplus",latexTrigger:["^","+"],kind:"postfix",parse:(t,e)=>t._parseLenientSignedExponent?.(e,"+")??["Superplus",e]},{name:"Subplus",latexTrigger:["_","+"],kind:"postfix"},{name:"Superminus",latexTrigger:["^","-"],kind:"postfix",parse:(t,e)=>{if(t.options.strict===!1&&/^[0-9]$/.test(t.peek))return null;let i=t._parseLenientSignedExponent?.(e,"-")??null;return i!==null?i:typeof e=="string"&&Object.hasOwn(kWt,e)?kWt[e]:["Superminus",e]}},{name:"Subminus",latexTrigger:["_","-"],kind:"postfix"},{latexTrigger:["^","*"],kind:"postfix",parse:(t,e)=>e==="NonNegativeIntegers"?"PositiveIntegers":["Superstar",e]},{latexTrigger:["_","*"],kind:"postfix",parse:(t,e)=>["Substar",e]},{name:"Substar",latexTrigger:["_","\\star"],kind:"postfix"},{name:"Superdagger",latexTrigger:["^","\\dagger"],kind:"postfix"},{latexTrigger:["^","\\dag"],kind:"postfix",parse:(t,e)=>["Superdagger",e]},{name:"Prime",latexTrigger:["^","\\prime"],kind:"postfix",parse:(t,e)=>AW(t,e,1),serialize:(t,e)=>{let i=Zr(We(e,2))??1,n=TWt(t,We(e,1));return i===1?n+"^{\\prime}":i===2?n+"^{\\doubleprime}":i===3?n+"^{\\tripleprime}":n+"^{("+t.serialize(We(e,2))+")}"}},{latexTrigger:"^{\\prime\\prime}",kind:"postfix",parse:(t,e)=>AW(t,e,2)},{latexTrigger:"^{\\prime\\prime\\prime}",kind:"postfix",parse:(t,e)=>AW(t,e,3)},{latexTrigger:["^","\\doubleprime"],kind:"postfix",parse:(t,e)=>AW(t,e,2)},{latexTrigger:["^","\\tripleprime"],kind:"postfix",parse:(t,e)=>AW(t,e,3)},{latexTrigger:"'",kind:"postfix",precedence:810,parse:(t,e)=>AW(t,e,1)},{latexTrigger:"\\prime",kind:"postfix",precedence:810,parse:(t,e)=>AW(t,e,1)},{latexTrigger:"\\doubleprime",kind:"postfix",precedence:810,parse:(t,e)=>AW(t,e,2)},{latexTrigger:"\\tripleprime",kind:"postfix",precedence:810,parse:(t,e)=>AW(t,e,3)},{latexTrigger:["^","<{>","("],kind:"postfix",parse:(t,e,i)=>{let n=si(e);if(!n)return null;let r=t.resolveSymbol(n)?.type,o=r?.matches("function")===!0;if(!o&&r!==void 0&&!r.isUnknown)return null;t.addBoundary([")"]);let s=t.parseExpression(i);if(!t.matchBoundary())return t.removeBoundary(),null;if(!t.match("<}>"))return null;let a=[s];Te(s)==="Delimiter"&&Te(We(s,1))==="Sequence"?a=Kt(We(s,1)):Te(s)==="Tuple"&&(a=Kt(s));let l=["Derivative",e,...a];if(o)return l;t.skipSpace();let g=t.parseArguments("enclosure");return!g||g.length===0?null:["Apply",l,...g]}},{name:"InverseFunction",latexTrigger:"^{-1",kind:"postfix",parse:(t,e)=>{if(Te(e)==="Matrix")return t.match("<}>"),["Inverse",e];let i=si(e);if(!i)return null;let n=t.resolveSymbol(i)?.type;if(n!==void 0&&n.type!=="never"&&n.matches(new ye("matrix")))return t.match("<}>"),["Inverse",e];if(!n?.matches("function"))return null;let r=0;for(;!t.atEnd&&!t.match("<}>");)if(t.match("'"))r++;else if(t.match("\\prime"))r++;else if(t.match("\\doubleprime"))r+=2;else if(t.match("\\tripleprime"))r+=3;else return null;return r===1?["Derivative",["InverseFunction",e]]:r>0?["Derivative",["InverseFunction",e],r]:["InverseFunction",e]},serialize:(t,e)=>t.serialize(We(e,1))+"^{-1}"},{name:"Derivative",serialize:(t,e)=>{let i=Kt(e).slice(1);if(HWt(e))return`\\operatorname{Derivative}(${Kt(e).map(o=>t.serialize(o)).join(", ")})`;let n=TWt(t,We(e,1));if(i.length>1)return n+"^{("+i.map(o=>t.serialize(o)).join(", ")+")}";let r=i.length===0?1:Zr(i[0]);return r===1?n+"^{\\prime}":r===2?n+"^{\\doubleprime}":r===3?n+"^{\\tripleprime}":n+"^{("+t.serialize(i[0])+")}"}},{name:"D",serialize:(t,e)=>{if(Te(e)!=="D")return"D";let i=We(e,1),n=We(e,2);if(!i||!n)return`\\operatorname{D}(${(Kt(e)??[]).map(d=>t.serialize(d)).join(", ")})`;let r=FIn((Kt(e)??[]).slice(1));if(r===null)return`\\operatorname{D}(${(Kt(e)??[]).map(d=>t.serialize(d)).join(", ")})`;if(r.length>1)return DIn(t,i,r);let o=r[0],s=1,a=i;for(;Te(a)==="D";){let d=(Kt(a)??[]).slice(1);if(d.length===1&&si(d[0])!==null&&si(d[0])===si(o))s++,a=We(a,1);else break}let l=a;Te(a)==="Function"&&(l=We(a,1)??a,l=RKe(l));let g=Te(a)==="Function"?si(l):null,u=g!==null&&(t.options.readsAsFunctionSymbol?.(g)??!0)?`\\left(${t.serialize(l)}\\right)`:t.wrapShort(l),c=t.serialize(o);return s===1?`\\frac{\\mathrm{d}${u}}{\\mathrm{d}${c}}`:`\\frac{\\mathrm{d}^{${s}}${u}}{\\mathrm{d}${c}^{${s}}}`}},{name:"NewtonDerivative1",latexTrigger:["\\dot"],kind:"prefix",precedence:740,parse:t=>{let e=t.parseGroup();if(e===null)return null;let i=t.options.timeDerivativeVariable;return["D",e,i]}},{name:"NewtonDerivative2",latexTrigger:["\\ddot"],kind:"prefix",precedence:740,parse:t=>{let e=t.parseGroup();if(e===null)return null;let i=t.options.timeDerivativeVariable;return["D",["D",e,i],i]}},{name:"NewtonDerivative3",latexTrigger:["\\dddot"],kind:"prefix",precedence:740,parse:t=>{let e=t.parseGroup();if(e===null)return null;let i=t.options.timeDerivativeVariable;return["D",["D",["D",e,i],i],i]}},{name:"NewtonDerivative4",latexTrigger:["\\ddddot"],kind:"prefix",precedence:740,parse:t=>{let e=t.parseGroup();if(e===null)return null;let i=t.options.timeDerivativeVariable;return["D",["D",["D",["D",e,i],i],i],i]}},{name:"EulerDerivative",latexTrigger:["D"],kind:"expression",parse:t=>{let e=1,i=null,n=!1;for(;!n;)if(t.match("_")){if(i=t.parseGroup()??t.parseToken(),!i)return null}else if(t.match("^")){let a=t.parseGroup()??t.parseToken();e=Zr(a)??1}else n=!0;if(!i||si(i)===null||t.resolveSymbol(`D_${si(i)}`)!==void 0)return null;let r=t.resolveSymbol("D")?.type;if(r&&!r.matches("function"))return null;t.skipSpace();let o=t.parseExpression({minPrec:740});if(!o)return null;let s=o;for(let a=0;a<e;a++)s=["D",s,i];return s}},{kind:"environment",name:"Which",symbolTrigger:"cases",parse:WKe,serialize:(t,e)=>{let i=[],n=Kt(e);if(n.length>0)for(let r=0;r<=n.length-2;r+=2){let o=[];o.push(t.serialize(n[r+1])),o.push(t.serialize(n[r])),i.push(o.join("&"))}return en(["\\begin{cases}",i.join("\\\\"),"\\end{cases}"])}},{kind:"environment",symbolTrigger:"dcases",parse:WKe},{kind:"environment",symbolTrigger:"rcases",parse:WKe},{kind:"environment",symbolTrigger:"aligned",parse:CG},{kind:"environment",symbolTrigger:"aligned*",parse:CG},{kind:"environment",symbolTrigger:"align",parse:CG},{kind:"environment",symbolTrigger:"align*",parse:CG},{kind:"environment",symbolTrigger:"gather",parse:CG},{kind:"environment",symbolTrigger:"gather*",parse:CG},{kind:"environment",symbolTrigger:"gathered",parse:CG},{kind:"environment",symbolTrigger:"split",parse:CG},{kind:"environment",symbolTrigger:"multline",parse:CG},{kind:"environment",symbolTrigger:"multline*",parse:CG},{kind:"environment",symbolTrigger:"eqnarray",parse:CG}];
















var tIn=new Set(["Add","Subtract","Multiply","InvisibleOperator","Negate"]);







var qdt=new Set(["Add","Subtract","Negate","Multiply","InvisibleOperator","Divide","Rational","Power","Square","Sqrt","Root"]);













var gIn=60;



var Oxe={"(":"(",")":")","[":"\\lbrack","]":"\\rbrack","⟦":"\\llbrack","⟧":"\\rrbrack","{":"\\lbrace","}":"\\rbrace","<":"\\langle",">":"\\rangle","⟨":"\\langle","⟩":"\\rangle","‖":"\\Vert","\\":"\\backslash","⌈":"\\lceil","⌉":"\\rceil","⌊":"\\lfloor","⌋":"\\rfloor","⌜":"\\ulcorner","⌝":"\\urcorner","⌞":"\\llcorner","⌟":"\\lrcorner","⎰":"\\lmoustache","⎱":"\\rmoustache"};



var c8e=new WeakSet,odi=new Set(["cases","dcases","rcases"]),d8e="assignment-to-list-element",Pxe=new WeakMap;




var adi="assignment-to-library-function";











var pIn={"=":"Equal","\\ne":"NotEqual","\\neq":"NotEqual","<":"Less","\\lt":"Less",">":"Greater","\\gt":"Greater","\\le":"LessEqual","\\leq":"LessEqual","\\ge":"GreaterEqual","\\geq":"GreaterEqual"};






var CIn=t=>ok(t,"then"),AIn=t=>ok(t,"else"),bIn=t=>ok(t,"from"),yIn=t=>ok(t,"to"),vIn=t=>ok(t,"do"),e5t=new WeakMap;



var NIn=new Set(["Less","Greater","LessEqual","GreaterEqual","Equal","NotEqual","Element"]);













var U2e=new WeakSet;



var Cdi=[["\\coloneq"],["\\coloneqq"],["\\colonequals"],[":","="]];



var YIn=new Set(["Delimiter","List","Sequence","InvisibleOperator","Error","At"]);


var Adi=1e3;


var XIn=[{name:"To",latexTrigger:["\\to"],kind:"infix",precedence:270},{latexTrigger:["\\rightarrow"],kind:"infix",precedence:270,parse:"To"},{latexTrigger:["-",">"],kind:"infix",precedence:270,parse:(t,e,i)=>{if(t.options.strict!==!1)return null;let n=t.parseExpression({...i,minPrec:270});return n===null?null:["To",e,n]}}],f8e=0;


var TIn=[{name:"Arcsin",standaloneSymbol:!0,latexTrigger:["\\arcsin"],parse:yr("Arcsin")},{name:"Arccos",standaloneSymbol:!0,latexTrigger:["\\arccos"],parse:yr("Arccos")},{name:"Arctan",standaloneSymbol:!0,latexTrigger:["\\arctan"],parse:yr("Arctan")},{name:"Arctan2",serialize:(t,e)=>`\\arctan(${t.serialize(We(e,1))}, ${t.serialize(We(e,2))})`},{latexTrigger:["\\arctg"],parse:yr("Arctan")},{symbolTrigger:"arctg",parse:yr("Arctan")},{name:"Arccot",standaloneSymbol:!0,symbolTrigger:"arcctg",parse:yr("Arccot")},{latexTrigger:["\\arcctg"],parse:yr("Arccot")},{symbolTrigger:"arccot",parse:yr("Arccot")},{name:"Arcoth",standaloneSymbol:!0,symbolTrigger:"arcoth",parse:yr("Arcoth")},{symbolTrigger:"arccoth",parse:yr("Arcoth")},{latexTrigger:["\\arcoth"],parse:yr("Arcoth")},{latexTrigger:["\\arccoth"],parse:yr("Arcoth")},{name:"Arcsec",symbolTrigger:"arcsec",parse:yr("Arcsec"),serialize:(t,e)=>`\\operatorname{arcsec}${t.wrapArguments(e)}`},{latexTrigger:["\\arcsec"],parse:yr("Arcsec")},{name:"Arccsc",standaloneSymbol:!0,symbolTrigger:"arccsc",parse:yr("Arccsc")},{latexTrigger:["\\arccsc"],parse:yr("Arccsc")},{name:"Arsinh",standaloneSymbol:!0,symbolTrigger:"arsinh",parse:yr("Arsinh")},{symbolTrigger:"arcsinh",parse:yr("Arsinh")},{latexTrigger:["\\arsinh"],parse:yr("Arsinh")},{latexTrigger:["\\arcsinh"],parse:yr("Arsinh")},{name:"Arcosh",standaloneSymbol:!0,symbolTrigger:"arcosh",parse:yr("Arcosh")},{symbolTrigger:"arccosh",parse:yr("Arcosh")},{latexTrigger:"\\arcosh",parse:yr("Arcosh")},{latexTrigger:"\\arccosh",parse:yr("Arcosh")},{name:"Artanh",standaloneSymbol:!0,symbolTrigger:"artanh",parse:yr("Artanh")},{symbolTrigger:"arctanh",parse:yr("Artanh")},{latexTrigger:"\\artanh",parse:yr("Artanh")},{latexTrigger:["\\arctanh"],parse:yr("Artanh")},{name:"Arsech",standaloneSymbol:!0,symbolTrigger:"arsech",parse:yr("Arsech")},{symbolTrigger:"arcsech",parse:yr("Arsech")},{latexTrigger:["\\arsech"],parse:yr("Arsech")},{latexTrigger:["\\arcsech"],parse:yr("Arsech")},{name:"Arcsch",standaloneSymbol:!0,symbolTrigger:"arcsch",parse:yr("Arcsch")},{symbolTrigger:"arccsch",parse:yr("Arcsch")},{latexTrigger:["\\arcsch"],parse:yr("Arcsch")},{latexTrigger:["\\arccsch"],parse:yr("Arcsch")},{name:"Cosec",standaloneSymbol:!0,symbolTrigger:"cosec",parse:yr("Cosec")},{latexTrigger:["\\cosec"],parse:yr("Cosec")},{name:"Cosh",standaloneSymbol:!0,latexTrigger:["\\cosh"],parse:yr("Cosh")},{latexTrigger:["\\ch"],parse:yr("Cosh")},{name:"Cot",standaloneSymbol:!0,latexTrigger:["\\cot"],parse:yr("Cot")},{latexTrigger:["\\cotg"],parse:yr("Cot")},{latexTrigger:["\\ctg"],parse:yr("Cot")},{name:"Csc",standaloneSymbol:!0,latexTrigger:["\\csc"],parse:yr("Csc")},{name:"Csch",standaloneSymbol:!0,latexTrigger:["\\csch"],parse:yr("Csch")},{symbolTrigger:"csch",parse:yr("Csch")},{name:"Coth",standaloneSymbol:!0,latexTrigger:["\\coth"],parse:yr("Coth")},{latexTrigger:["\\cth"],parse:yr("Coth")},{symbolTrigger:"cth",parse:yr("Coth")},{latexTrigger:["\\coth"],parse:yr("Coth")},{name:"Sec",standaloneSymbol:!0,latexTrigger:["\\sec"],parse:yr("Sec")},{name:"Sech",standaloneSymbol:!0,symbolTrigger:"sech",parse:yr("Sech")},{latexTrigger:["\\sech"],parse:yr("Sech")},{name:"Sinh",standaloneSymbol:!0,latexTrigger:["\\sinh"],parse:yr("Sinh")},{latexTrigger:["\\sh"],parse:yr("Sinh")},{name:"Tan",standaloneSymbol:!0,latexTrigger:["\\tan"],parse:yr("Tan")},{latexTrigger:["\\tg"],parse:yr("Tan")},{name:"Tanh",standaloneSymbol:!0,latexTrigger:["\\tanh"],parse:yr("Tanh")},{latexTrigger:["\\th"],parse:yr("Tanh")},{name:"Cos",standaloneSymbol:!0,latexTrigger:["\\cos"],parse:yr("Cos")},{name:"Sin",standaloneSymbol:!0,latexTrigger:["\\sin"],parse:yr("Sin")},{name:"Sinc",symbolTrigger:"sinc",kind:"function"},{name:"FresnelS",symbolTrigger:"FresnelS",kind:"function"},{name:"FresnelC",symbolTrigger:"FresnelC",kind:"function"},{symbolTrigger:"sin",parse:yr("Sin")},{symbolTrigger:"cos",parse:yr("Cos")},{symbolTrigger:"tan",parse:yr("Tan")},{symbolTrigger:"sec",parse:yr("Sec")},{symbolTrigger:"csc",parse:yr("Csc")},{symbolTrigger:"cot",parse:yr("Cot")},{symbolTrigger:"sinh",parse:yr("Sinh")},{symbolTrigger:"cosh",parse:yr("Cosh")},{symbolTrigger:"tanh",parse:yr("Tanh")},{symbolTrigger:"coth",parse:yr("Coth")},{symbolTrigger:"arcsin",parse:yr("Arcsin")},{symbolTrigger:"asin",parse:yr("Arcsin")},{symbolTrigger:"arccos",parse:yr("Arccos")},{symbolTrigger:"acos",parse:yr("Arccos")},{symbolTrigger:"arctan",parse:yr("Arctan")},{symbolTrigger:"atan",parse:yr("Arctan")},{symbolTrigger:"asinh",parse:yr("Arsinh")},{symbolTrigger:"acosh",parse:yr("Arcosh")},{symbolTrigger:"atanh",parse:yr("Artanh")}];












var Zdi=new Set;
var wdi=new Set;
var Gdi=new Set;
var PIn=class{constructor(e){this.resolve=e}resolve;candidates=new WeakMap;suffixes=new WeakSet;has(e){return typeof e=="object"&&e!==null&&this.candidates.has(e)}add(e){let i={fn:["InvisibleOperator",e.head,e.group]};return this.candidates.set(i,e),i}suffix(e,i){if(e===i||typeof e!="object"||e===null||!this.candidates.has(e)&&!this.suffixes.has(e))return;let n=[],r=i;for(;r!==e&&typeof r=="object"&&r!==null;){n.push(r);let o=Kt(r);if(o.length===0)return;r=o[0]}if(r===e)for(let o of n)this.suffixes.add(o)}decorated(e,i){let n=this.candidates.get(e);n&&this.candidates.set(i,n),this.suffixes.has(e)&&this.suffixes.add(i)}copied(e,i){if(typeof i!="object"||i===null)return;let n=this.candidates.get(e);n&&this.candidates.set(i,{...n,group:Kt(i)[1]??n.group}),this.suffixes.has(e)&&this.suffixes.add(i)}setSubscriptHead(e,i,n){if(typeof e!="object"||e===null)return;let r=this.candidates.get(e);r&&this.candidates.set(e,{...r,subscriptHead:{head:i,isFactor:n}})}dropSubscriptHead(e,i){if(typeof e!="object"||e===null)return;let n=this.candidates.get(e);n?.subscriptHead&&i(n.subscriptHead.head)&&this.candidates.set(e,{...n,subscriptHead:void 0})}finish(e){return this.visit(e,[])}visit(e,i){if(typeof e!="object"||e===null)return e;let n=[],r=e,o=i;for(;this.suffixes.has(r);){let l=Kt(r);if(l.length===0||typeof l[0]!="object"||l[0]===null)break;n.push(r),o=[...o,{operator:Te(r),operandIndex:1}],r=l[0]}let s=this.candidates.get(r);if(s){let l=this.visit(s.group,[...o,{operator:"InvisibleOperator",operandIndex:2}]),g=S9(l)??[l],u=s.fallback==="multiply"?"multiply":this.resolve?.({head:s.head,arguments:g,sourceOffsets:s.sourceOffsets,headSourceOffsets:s.headSourceOffsets,ancestors:o});if(u!==void 0&&u!=="apply"&&u!=="multiply")throw new Error("ce.parse(): resolveApplication() must return apply, multiply, or undefined");let c=s.subscriptHead,d=u==="apply"||u===void 0&&(s.fallback!=="juxtapose"||c!==void 0&&!c.isFactor&&n.length===0),I=d?s.fallback==="predicate"&&u===void 0?["Predicate",s.head,...g]:c!==void 0?["Apply",c.head,...g]:[s.head,...g]:l;for(let h=n.length-1;h>=0;h--){let m=n[h];I=o5t(m,[I,...Kt(m).slice(1).map((p,f)=>this.visit(p,[...i,...n.slice(0,h).map(C=>({operator:Te(C),operandIndex:1})),{operator:Te(m),operandIndex:f+2}]))])}return d||(I=[u==="multiply"?"Multiply":"InvisibleOperator",c?.head??s.head,I]),!Array.isArray(e)&&"fn"in e&&Object.keys(e).length>1&&Array.isArray(I)?{...e,fn:I}:I}let a=Te(e);return a?o5t(e,Kt(e).flatMap((l,g)=>{let u=this.visit(l,[...i,{operator:a,operandIndex:g+1}]);return a==="InvisibleOperator"&&Te(u)===a?Kt(u):[u]})):e}};
var sp="<space>",UIn=new Set(["(","[","<{>","\\{","\\lbrace","\\lparen"]),QIn=new Set([")","]","<}>","\\}","\\rbrace","\\rparen"]);

var O0=Uxe,uCe=null;

var C8e=new Set(["(","[","<{>","{","\\lbrack","\\lparen"]),Qxe=new Set([")","]","<}>","}","\\rbrack","\\rparen"]);




















var ahn=new Set(["Add","Subtract","Multiply","Divide","Power","InvisibleOperator"]);
var ghn=new Set([sp,"\\quad","\\qquad","\\,","\\:","\\;","\\ ","\\enspace"]);




var mhn=new Set([sp,"=","(","[",",",";",":","<",">"]),phn=new Set([sp,"=",")","]",",",";",":","<",">"]);




var l5t=21;



var vhn=new Set(["Sum","Product","Integrate","Function"]),Zhn=new Set(["Tuple","Limits","Element","Typed","Hold"]);





var Shn=new Set([...'!"#$%&(),/;:?@[]\\`|~'.split(""),"\\left","\\bigl","\\mleft"]);
var Mhn=1e5,u5t={minPrec:0},Whn=/^(?:Nothing|\\(?:mathrm|operatorname|mathit)\{Nothing\})$/,Rhn=new Set(["\\phantom","\\vphantom","\\hphantom"]),khn=new Set(["\\strut","\\mathstrut"]),Yhn=new Set(["\\displaystyle","\\textstyle","\\scriptstyle","\\scriptscriptstyle","\\tiny","\\scriptsize","\\footnotesize","\\small","\\normalsize","\\large","\\Large","\\LARGE","\\huge","\\Huge"]),c5t=new Set(["\\!","\\,","\\:","\\;","\\enskip","\\enspace","\\space","\\quad","\\qquad"]),Vhn=["pt","em","mu","ex","mm","cm","in","bp","sp","dd","cc","pc","nc","nd"].map(t=>[...t]);




var EN={sin:"Sin",cos:"Cos",tan:"Tan",cot:"Cot",sec:"Sec",csc:"Csc",sinh:"Sinh",cosh:"Cosh",tanh:"Tanh",coth:"Coth",sech:"Sech",csch:"Csch",arcsin:"Arcsin",arccos:"Arccos",arctan:"Arctan",arccot:"Arccot",arcsec:"Arcsec",arccsc:"Arccsc",asin:"Arcsin",acos:"Arccos",atan:"Arctan",acot:"Arccot",asec:"Arcsec",acsc:"Arccsc",atan2:"Arctan2",arcsinh:"Arsinh",arccosh:"Arcosh",arctanh:"Artanh",arccoth:"Arcoth",arcsech:"Arsech",arccsch:"Arcsch",asinh:"Arsinh",acosh:"Arcosh",atanh:"Artanh",log:"Log",ln:"Ln",exp:"Exp",lg:"Lg",lb:"Lb",sqrt:"Sqrt",abs:"Abs",sgn:"Sign",sign:"Sign",floor:"Floor",ceil:"Ceil",round:"Round",max:"Max",min:"Min",gcd:"Gcd",lcm:"Lcm",cbrt:"Root",binom:"Binomial",nCr:"Binomial",nPr:"Permutations"},DKe={mod:"Mod",pow:"Power",trunc:"Truncate",Re:"Real",Im:"Imaginary"},Xhn=new Set(["Α","Β","Ε","Ζ","Η","Ι","Κ","Μ","Ν","Ο","Ρ","Τ","Υ","Χ","ο"]),Hhn=new Set(["e","ExponentialE","i","ImaginaryUnit","Pi","PositiveInfinity"]),h5t=new Set(["D","N"]),m5t={"<space>":" ","<$$>":"$$","<$>":"$","<{>":"{","<}>":"}"},$xe={"(":")","[":"]","|":"|","\\{":"\\}","\\[":"\\]","\\lbrace":"\\rbrace","\\lparen":"\\rparen","\\langle":"\\rangle","\\lfloor":"\\rfloor","\\lceil":"\\rceil","\\vert":"\\vert","\\lvert":"\\rvert","\\Vert":"\\Vert","\\lVert":"\\rVert","\\|":"\\|","\\lbrack":"\\rbrack","\\ulcorner":"\\urcorner","\\llcorner":"\\lrcorner","\\lgroup":"\\rgroup","\\lmoustache":"\\rmoustache","\\llbracket":"\\rrbracket"},Wdi=new Set(["\\vert","\\lvert","\\rvert","\\Vert","\\lVert","\\rVert","\\|"]);


var Rdi=class ev{options;_applicationPolicy;definitionFormals;formalApplication(e){if(this.definitionFormals!==void 0)for(let i=this.symbolTable;i;i=i.parent){let n=i.ids[e];if(n!==void 0)return i===this.definitionFormals&&!n.matches("function")?"multiply":void 0}}resolveApplications(e){return this._applicationPolicy?.finish(e)??e}_isApplicationCandidate(e){return this._applicationPolicy?.has(e)??!1}_applicationCopied(e,i){this._applicationPolicy?.copied(e,i)}_index=0;symbolTable={parent:null,ids:hWt()};pushSymbolTable(){this._symbolTableGen+=1,this.symbolTable={parent:this.symbolTable,ids:hWt()}}popSymbolTable(){this._symbolTableGen+=1,this.symbolTable=this.symbolTable.parent??this.symbolTable}addSymbol(e,i){if(this._symbolTableGen+=1,typeof i=="string"&&(i=new ye(i)),e in this.symbolTable.ids&&!this.symbolTable.ids[e].is(i.type))throw new Error(`Symbol ${e} already declared as a different type`);this.symbolTable.ids[e]=i}_reversedIntervalDepth=0;_splitLetterRun=null;_authoredNothingEnd=-1;_matchfixBodyIsAuthoredNothing=!1;_closeBraceOf=void 0;_keywordResults=new Map;_keywordResultsGen=-1;_keywordResultCount=0;_objectIds=new WeakMap;_nextObjectId=1;_quantifierScopeDepth=0;get inQuantifierScope(){return this._quantifierScopeDepth>0}enterQuantifierScope(){this._quantifierScopeDepth++}exitQuantifierScope(){this._quantifierScopeDepth>0&&this._quantifierScopeDepth--}get index(){return this._index}set index(e){if(this.diagnostics!==null&&this.diagnostics.length>0&&e<this._index){let i=this.tokenPrefixOffsets()[Math.max(0,Math.min(e,this._tokens.length))],n=this.diagnostics,r=0;for(let o=0;o<n.length;o++)(n[o]._anchor??n[o].start)>=i||(n[r++]=n[o]);n.length=r}this._index=e,this._lastPeek="",this._peekCounter=0}_tokens;_positiveInfinityTokens;_negativeInfinityTokens;_notANumberTokens;_decimalSeparatorTokens;_wholeDigitGroupSeparatorTokens;_fractionalDigitGroupSeparatorTokens;_exponentProductTokens;_beginExponentMarkerTokens;_endExponentMarkerTokens;_truncationMarkerTokens;_imaginaryUnitTokens;_dictionary;_boundaries=[];_boundaryBarrier=0;_lastPeek="";_peekCounter=0;_lookAheadCache=null;_lookAheadIndex=-1;_tokenPrefixOffsets=null;_inputText;_tildes;_sourceText=null;_tokenStartOffsets=null;_symbolTableGen=0;_symCandidateIndex=-1;_symCandidateGen=-1;_symCandidate=null;_symCandidateCount=0;diagnostics;_diagnosticSeq=0;_ambiguityOnly;_exprSpans;_primitiveSpans;_exprLatex;_primitiveLatex;emitDiagnostic(e,i,n,r){if(this.diagnostics===null||this._ambiguityOnly&&!e.startsWith("ambiguous-"))return;let[o,s]=this.sourceOffsets(i,n),a=this._diagnosticSeq++;this.diagnostics.push(r!==void 0?{code:e,start:o,end:s,detail:r,_seq:a}:{code:e,start:o,end:s,_seq:a})}_emitAmbiguity(e,i,n,r,o){if(this.diagnostics===null||this.options.strict!==!1)return;let[s,a]=this.sourceOffsets(i,n);if(this.diagnostics.some(g=>g.code===e&&g.start===s&&g.end===a))return;let l=this.diagnostics.length;this.emitDiagnostic(e,i,n,r),o!==void 0&&this.diagnostics.length>l&&(this.diagnostics[this.diagnostics.length-1]._anchor=this.sourceOffsets(o,o)[0])}_diagnosticsCheckpoint(){return this._diagnosticSeq}_rollbackDiagnostics(e){if(this.diagnostics===null)return;let i=this.diagnostics,n=0;for(let r=0;r<i.length;r++)i[r]._seq<e&&(i[n++]=i[r]);i.length=n}_diagnosticsSince(e){return this.diagnostics===null?[]:this.diagnostics.filter(i=>i._seq>=e).map(i=>({...i}))}_replayDiagnostics(e){if(this.diagnostics!==null)for(let i of e)this.diagnostics.push({...i,_seq:this._diagnosticSeq++})}_isEmptyMatchfixBody(e){return e==="Nothing"&&this._matchfixBodyIsAuthoredNothing?!1:OI(e)}isAuthoredNothing(e,i){return e==="Nothing"&&this._authoredNothingEnd>i&&this._authoredNothingEnd<=this.index}_reportLineAmbiguities(e,i){this.diagnostics===null||this.options.strict!==!1||$In(this._tokens,e,(n,r,o,s)=>this._emitAmbiguity(n,r,o,s),i,n=>Object.prototype.hasOwnProperty.call(EN,n))}_pruneUndeclared(e,i,n,r){if(this.diagnostics===null)return;let o=e instanceof Set?e:new Set(e);if(o.size===0)return;if(this.options.onBoundVariable)for(let I of o)this.options.onBoundVariable(I);let s=this.tokenPrefixOffsets(),a=this._tokens.length,l=I=>s[Math.max(0,Math.min(I,a))],g=n===void 0?-1/0:l(n),u=(r??[]).map(([I,h])=>[l(I),l(h)]),c=this.diagnostics,d=0;for(let I=0;I<c.length;I++){let h=c[I],m=h.detail?.name;if(h.code==="undeclared-symbol"&&h._seq>=i&&typeof m=="string"&&o.has(m)){let p=h.start>=g,f=u.some(([C,A])=>h.start>=C&&h.start<A);if(p||f)continue}c[d++]=h}c.length=d}_pruneJuxtaposition(e,i){if(this.diagnostics===null)return;let n=this.diagnostics,r=0;for(let o=0;o<n.length;o++){let s=n[o];s.code==="juxtaposition-as-multiply"&&s._seq>=i&&s.detail?.name===e||(n[r++]=s)}n.length=r}get operandDiagnosticCheckpoint(){return this._operandDiagnosticCheckpoint}_operandDiagnosticCheckpoint=0;get matchfixBodyDiagnosticCheckpoint(){return this._matchfixBodyDiagnosticCheckpoint}_matchfixBodyDiagnosticCheckpoint=0;get operandStartIndex(){return this._operandStartIndex}_operandStartIndex=0;_scriptBaseStart=-1;_primaryStart=-1;_subscriptableSymbol=null;_bareNameStart=-1;_bareFunctionStart=-1;_bareRunStart=-1;_tokenDepths=null;tokenDepth(e){return this._tokenDepths??=xdi(this._tokens).depth,this._tokenDepths[e]??0}get ownedChain(){return this._ownedChain}_ownedChain=null;_appendAssociativeOperand(e,i,n){if(i===this._ownedChain&&Array.isArray(i)&&i[0]===e){let o=i;return Te(n)===e?o.push(...Kt(n)):o.push(n),this._exprSpans?.delete(i),this._exprLatex?.delete(i),i}let r=Iun(e,i,n);return this._ownedChain=r,r}resolveSymbol(e,i){let n=this.symbolTable;for(;n;){if(e in n.ids)return{type:n.ids[e]};n=n.parent}i==="indexed-base"&&this.options._prepareIndexedBase?.(e);let r=this.options.resolveSymbol?.(e);if(r==null)return;let o=r.type;if(o instanceof ye)return r;if(typeof o=="string")try{return{...r,type:new ye(o)}}catch(s){let a=s instanceof Error?s.message:String(s);throw new Error(`ce.parse(): resolveSymbol("${e}") returned invalid type string "${o}". ${a}`)}throw new Error(`ce.parse(): resolveSymbol("${e}") must return a \`type\` that is a BoxedType or a type string, received ${zhn(o)}`)}isLibraryFunction(e){let i=this.symbolTable;for(;i;){if(e in i.ids)return!1;i=i.parent}return this.options.isLibraryFunction?.(e)===!0}isFunctionTriggerName(e){return this._dictionary.symbolTriggerDefs.get("function")?.has(e)??!1}emitSymbolReference(e,i,n){this.diagnostics===null||this._ambiguityOnly||this.resolveSymbol(e)===void 0&&this.emitDiagnostic("undeclared-symbol",i,n,{name:e,type:"unknown"})}constructor(e,i,n,r,o){this._tokens=e,this._inputText=r,this._tildes=o,this.options=n,this._dictionary=i;let s=n.strict===!1&&n.onAmbiguity==="error";this._ambiguityOnly=s&&!n.diagnostics,this.diagnostics=n.diagnostics||s?[]:null,this._exprSpans=s?new WeakMap:null,this._primitiveSpans=s?[]:null,this._exprLatex=n.preserveLatex?new WeakMap:null,this._primitiveLatex=n.preserveLatex?[]:null;let a=n._preparedTokens?.numberLexemes,l=a===void 0?rk:g=>{let u=a.get(g);if(u!==void 0)return u;let c=rk(g);return a.set(g,c),c};this._positiveInfinityTokens=l(this.options.positiveInfinity),this._negativeInfinityTokens=l(this.options.negativeInfinity),this._notANumberTokens=l(this.options.notANumber),this._decimalSeparatorTokens=l(this.options.decimalSeparator),this._wholeDigitGroupSeparatorTokens=[],this._fractionalDigitGroupSeparatorTokens=[],this.options.digitGroupSeparator&&(typeof this.options.digitGroupSeparator=="string"?(this._wholeDigitGroupSeparatorTokens=l(this.options.digitGroupSeparator),this._fractionalDigitGroupSeparatorTokens=this._wholeDigitGroupSeparatorTokens):Array.isArray(this.options.digitGroupSeparator)&&(this._wholeDigitGroupSeparatorTokens=l(this.options.digitGroupSeparator[0]),this._fractionalDigitGroupSeparatorTokens=l(this.options.digitGroupSeparator[1]))),this._exponentProductTokens=l(this.options.exponentProduct),this._beginExponentMarkerTokens=l(this.options.beginExponentMarker),this._endExponentMarkerTokens=l(this.options.endExponentMarker),this._truncationMarkerTokens=l(this.options.truncationMarker),this._imaginaryUnitTokens=l(this.options.imaginaryUnit),this._numberFormatTokens={decimalSeparatorTokens:this._decimalSeparatorTokens,wholeDigitGroupSeparatorTokens:this._wholeDigitGroupSeparatorTokens,fractionalDigitGroupSeparatorTokens:this._fractionalDigitGroupSeparatorTokens,exponentProductTokens:this._exponentProductTokens,beginExponentMarkerTokens:this._beginExponentMarkerTokens,endExponentMarkerTokens:this._endExponentMarkerTokens,truncationMarkerTokens:this._truncationMarkerTokens}}_numberFormatTokens;get peek(){let e=this._tokens[this.index];if(e===this._lastPeek?this._peekCounter+=1:this._peekCounter=0,this._peekCounter>=1024){let i=`Infinite loop detected while parsing "${this.latex(0)}" at "${this._lastPeek}" (index ${this.index})`;throw console.error(i),new Error(i)}return this._lastPeek=e,e}nextToken(){return this._tokens[this.index++]}get atEnd(){return this.index>=this._tokens.length}atTerminator(e){return this.atBoundary||((e?.condition&&e.condition(this))??!1)}get atBoundary(){if(this.atEnd)return!0;let e=this.index;for(let i=0;i<this._boundaries.length;i++){let n=this._boundaries[i];if(!(i<this._boundaryBarrier&&Thn(n.tokens))&&!(n.minIndex!==void 0&&e<n.minIndex)&&this.matchBoundaryTokens(n.tokens))return this.index=e,!0}return!1}matchBoundaryTokens(e){return this.matchAll(e)?!0:e.length===2&&ioe.has(e[0])&&this._tokens[this.index]===e[0]&&this._tokens[this.index+1]==="."?(this.index+=2,!0):!1}addBoundary(e,i){this._boundaries.push({index:this.index,tokens:e,minIndex:i})}removeBoundary(){this._boundaries.pop()}matchBoundary(){let e=this._boundaries[this._boundaries.length-1];if(e?.minIndex!==void 0&&this.index<e.minIndex)return!1;let i=e&&this.matchBoundaryTokens(e.tokens);return i&&this._boundaries.pop(),i}boundaryError(e){let i=this._boundaries[this._boundaries.length-1];return this._boundaries.pop(),this.error(e,i.index)}canSkipMatchfixReparsing(e,i,n){return n||i.length!==1?!1:(e==="("||e==="\\lparen")&&(i[0]==="]"||i[0]==="\\rbrack")||(e==="]"||e==="\\rbrack")&&(i[0]==="["||i[0]==="\\lbrack")}latex(e,i){return f1(this._tokens.slice(e,i))}sourceOffsets(e,i=this.index){let n=this.tokenPrefixOffsets(),r=this._tokens.length,o=Math.max(0,Math.min(e,r)),s=o<r?this._tokenStartOffsets[o]:n[o],a=n[Math.max(0,Math.min(i,r))];return s<=a?[s,a]:[a,s]}tokenPrefixOffsets(){if(this._tokenPrefixOffsets!==null)return this._tokenPrefixOffsets;let e=this._tokens,i=new Array(e.length+1),n=new Array(e.length);i[0]=0;let r=0,o="",s="";for(let a=0;a<e.length;a++){let l=this._inputText?.get(a);if(l!==void 0){n[a]=r,r+=l.length,s+=l,i[a+1]=r,o="";continue}let g=m5t[e[a]]??e[a];/[a-zA-Z]/.test(g[0])&&(r+=o.length,s+=o),n[a]=r,o=/\\[a-zA-Z]+\*?$/.test(g)?" ":"",r+=g.length,s+=g,i[a+1]=r}return this._tokenPrefixOffsets=i,this._tokenStartOffsets=n,this._sourceText=s,i}sourceText(){return this.tokenPrefixOffsets(),this._sourceText}lookAhead(){if(this._lookAheadIndex===this.index&&this._lookAheadCache!==null)return this._lookAheadCache;let e=this._dictionary.triggerStartMax.get(this._tokens[this.index])??0,i=[],n="",r="",o=0;for(let s=0;o<e&&this.index+s<this._tokens.length;s++){let a=this._tokens[this.index+s];if(s>0&&a==="<space>"&&this._tokens[this.index+s+1]==="_")continue;let l=m5t[a]??a;/[a-zA-Z]/.test(l[0])&&(n+=r),r=/\\[a-zA-Z]+\*?$/.test(l)?" ":"",n+=l,o+=1,i.push([s+1,n])}return i.reverse(),this._lookAheadCache=i,this._lookAheadIndex=this.index,i}peekDefinitions(e){if(this.atEnd)return[];let i=[],n=this._dictionary,r;switch(e){case"infix":r=n.infixByTrigger;break;case"prefix":r=n.prefixByTrigger;break;case"postfix":r=n.postfixByTrigger;break;case"function":r=n.functionByTrigger;break;case"symbol":r=n.symbolByTrigger;break;case"expression":r=n.expressionByTrigger;break;case"operator":r=n.operatorByTrigger;break}let o=n.universalDefs.get(e);if(o)for(let a of o)i.push([a,0]);for(let[a,l]of this.lookAhead()){let g=r.get(l);if(g)for(let u of g)i.push([u,a])}let s=n.symbolTriggerDefs.get(e);if(s){let a,l;if(this._symCandidateIndex===this.index&&this._symCandidateGen===this._symbolTableGen)a=this._symCandidate,l=this._symCandidateCount;else{let g=this.index;a=sCe(this)?.trim()??null,l=this.index-g,this.index=g,this._symCandidateIndex=g,this._symCandidateGen=this._symbolTableGen,this._symCandidate=a,this._symCandidateCount=l}if(a&&l>0){let g=s.get(a);if(g)for(let u of g)i.push([u,l])}}return i}skipSpaceTokens(){for(;this.match("<space>"););}skipSpace(){if(!this.atEnd&&this.peek==="<{>"&&!I5t(this._tokens,this.index)){let i=this.index;for(this.nextToken();this.match("<space>"););if(this.nextToken()==="<}>")return this.skipSpace(),!0;this.index=i}if(!this.options.skipSpace)return!1;let e=!1;for(;this.match("<space>");)e=!0;return e&&this.skipSpace(),e}skipSpaceBeforeScript(){this.skipSpace();let e=this.index;this.skipVisualSpace(),this.peek!=="_"&&this.peek!=="^"&&!this.atDoubleStar()&&(this.index=e)}_visualSpaceStops=null;_juxtaposedOperandStart=-1;parsePrefixOperatorAfterSpacing(e){let i=this.index;if(this.skipVisualSpace(),this.index===i)return null;let n=this.parsePrefixOperator(e);return n===null&&(this.index=i),n}atSpacingBeforeSign(){let e=this.index;this.skipVisualSpace();let i=this.index!==e&&(this.peek==="+"||this.peek==="-");return this.index=e,i}_isTilde(e){return this._tildes?.has(e)??!1}skipDecorationBeforeInfix(){let e=this.index,i=!1;for(;;){let o=this.index,s=this.peek;if(this.atDecorationCommand())if(Yhn.has(s)||khn.has(s))this.nextToken();else if(Rhn.has(s)){if(this.nextToken(),!this.skipBalancedGroup()){this.index=o;break}}else if(s==="\\color"){if(this.nextToken(),this.parseStringGroup()===null){this.index=o;break}}else break;else if(!this.skipEmptyContentCommand())break;i=!0,this.skipVisualSpace()}if(!i)return;let n=this.peekDefinitions("infix"),r=n.every(([o])=>FKe(o));(n.length===0||r&&!this.textInfixAhead(n))&&(this.index=e)}atDecorationCommand(){return this.atDefaultCommandIn(Zdi)}atSpacingCommand(){return this.atDefaultCommandIn(wdi)}atDefaultCommandIn(e){if(this.peekDefinitions("operator").length>0)return!1;let i=this.peekDefinitions("expression");return i.length>0&&i.every(([n])=>e.has(n.parse))}atContentCommand(){let e=this.peekDefinitions("expression");return e.length>0&&e.every(([i])=>Gdi.has(i.parse))}skipEmptyContentCommand(){if(this.peekDefinitions("operator").length>0||!this.atContentCommand())return!1;let e=this.index;for(this.nextToken(),this.parseStringGroup(!0);this.match("<space>"););if(this.match("<{>")){for(;this.match("<space>"););if(this.match("<}>"))return!0}return this.index=e,!1}skipBalancedGroup(){let e=this.index;for(;this.match("<space>"););let i=this.peek==="<{>"?this.matchingCloseBrace(this.index):void 0;return i===void 0?(this.index=e,!1):(this.index=i+1,!0)}matchingCloseBrace(e){if(this._closeBraceOf===void 0){this._closeBraceOf=new Map;let i=[];this._tokens.forEach((n,r)=>{n==="<{>"?i.push(r):n==="<}>"&&i.length>0&&this._closeBraceOf.set(i.pop(),r)})}return this._closeBraceOf.get(e)}skipVisualSpace(){if(this.options.skipSpace&&(this.skipSpace(),!this._visualSpaceStops?.has(this.index))){if(c5t.has(this.peek)&&(this.nextToken(),this.skipVisualSpace()),this.match("\\hspace")&&(this.match("*"),this.parseStringGroup(),this.skipVisualSpace()),this.peek==="\\rule"&&this.atSpacingCommand()&&(this.nextToken(),this.parseStringGroup(!0),this.parseStringGroup(),this.parseStringGroup(),this.skipVisualSpace()),this.match("\\hskip")||this.match("\\kern")){for(this.skipSpace(),this.match("-")||this.match("+");/^[\d.]$/.test(this.peek);)this.nextToken();for(let e of Vhn)if(this.matchAll(e))break;this.skipVisualSpace()}this.skipSpace()}}match(e){return this._tokens[this.index]!==e?!1:(this.index++,!0)}matchAll(e){if(e.length===0)return!1;let i,n=0;do i=this._tokens[this.index+n]===e[n++];while(i&&n<e.length);return i&&(this.index+=n),i}matchAny(e){return e.includes(this._tokens[this.index])?this._tokens[this.index++]:""}parseLatexNumber(e=!0){let i=!1,n=this.peek;for(;n==="<space>"||n==="+"||n==="-";)n==="-"&&(i=!i),this.nextToken(),n=this.peek;let r=10,o=["0","1","2","3","4","5","6","7","8","9"];if(this.match("'"))r=8,o=["0","1","2","3","4","5","6","7"],e=!0;else if(this.match('"')||this.match("x"))r=16,o=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F"],e=!0;else if(this.match("`"))return n=this.nextToken(),n?n.startsWith("\\")&&n.length===2?(i?-1:1)*(n.codePointAt(1)??0):(i?-1:1)*(n.codePointAt(0)??0):null;let s="";for(;o.includes(this.peek);)s+=this.nextToken();if(!e&&this.match("."))for(s+=".";o.includes(this.peek);)s+=this.nextToken();let a=e?Number.parseInt(s,r):Number.parseFloat(s);return Number.isNaN(a)?null:i?-a:a}parseChar(){let e=this.index,i=0;for(;this.match("^");)i+=1;if(i<2&&(this.index=e),i>=2){let n="",r=0;for(;r!=i;){let o=this.matchAny(["0","1","2","3","4","5","6","7","8","9","a","b","c","d","e","f"]);if(!o)break;n+=o,r+=1}if(n.length===i)return String.fromCodePoint(Number.parseInt(n,16))}else if(this.match("\\char")){let n=Math.floor(this.parseLatexNumber()??Number.NaN);return(!Number.isFinite(n)||n<0||n>1114111)&&(n=10067),String.fromCodePoint(n)}else if(this.match("\\unicode"))if(this.skipSpaceTokens(),this.match("<{>")){let n=this.parseLatexNumber();if(this.match("<}>")&&n!==null&&n>=0&&n<=1114111)return String.fromCodePoint(n)}else{let n=this.parseLatexNumber();if(n!==null&&n>=0&&n<=1114111)return String.fromCodePoint(n)}return this.index=e,null}matchDelimiter(e,i){let n=this.index,r=R1[this.peek];r&&this.nextToken();let o=r&&this.peek==="<{>";if(o&&this.nextToken(),Array.isArray(e)){if(e.length===1){if(!(Lv[e[0]]??[e[0]]).includes(this.peek))return this.index=n,!1;if(this.nextToken(),o&&!this.match("<}>"))return this.index=n,!1;let g=i[0],u=r?o?[r,"<{>",g,"<}>"]:[r,g]:[g];return this.addBoundary(u),!0}if(!this.matchAll(e))return this.index=n,!1;let l=r?[r,...i]:i;return this.addBoundary(l),!0}if(e==="||"&&this.matchAll(["|","|"]))return this.addBoundary(["|","|"]),!0;if(!(Lv[e]??[e]).includes(this.peek))return this.index=n,!1;if(e=this.nextToken(),o&&!this.match("<}>"))return this.index=n,!1;let s=$xe[e]??i,a=r?o?[r,"<{>",s,"<}>"]:[r,s]:[s];return this.addBoundary(a),!0}parseGroup(){let e=this.index;if(this.skipSpaceTokens(),this.match("<{>")){this.addBoundary(["<}>"]);let i=this._boundaryBarrier;this._boundaryBarrier=this._boundaries.length-1;try{let n=this.parseExpression();if(this.skipSpace(),this.matchBoundary())return n??"Nothing";for(;!this.matchBoundary()&&!this.atEnd;)this.nextToken();if(Te(n)==="Error")return n;let r=this.error("expected-closing-delimiter",e);return n!==null?["InvisibleOperator",n,r]:r}finally{this._boundaryBarrier=i}}return this.index=e,null}parseNiceSolidus(){let e=this.index,i=I5t(this._tokens,e);if(i===null)return null;this.index=i.numerStart;let n=this.parseGroup();if(this.index===i.numerEnd){this.index=i.denomStart;let r=this.parseGroup();if(this.index===i.denomEnd)return["Divide",Cs(n),Cs(r)]}return this.index=e,null}parseOptionalGroup(){let e=this.index;if(this.skipSpaceTokens(),this.match("[")){this.addBoundary(["]"]);let i=this.parseExpression();return this.skipSpace(),this.matchBoundary()?i:this.boundaryError("expected-closing-delimiter")}return this.index=e,null}parseToken(){if(this.skipSpace(),Shn.has(this.peek))return null;if(/^[0-9]$/.test(this.peek))return parseInt(this.nextToken(),10);let e=this.index,i=this.parseGenericExpression()??this.parseSymbol();if(i!==null&&this.options.strict===!1&&this.index===e+1&&/^[a-zA-Z]$/.test(this._tokens[e])&&/^[a-zA-Z]$/.test(this.peek)){let n="",r=e;for(;/^[a-zA-Z]$/.test(this._tokens[r]??"");)n+=this._tokens[r++];let o=ev.SEGMENTABLE_SYMBOLS,s=g=>EN[g]!==void 0||DKe[g]!==void 0&&this.parenthesisFollows(r),a=!1;for(let g=2;g<=n.length&&!a;g++)a=o[n.slice(0,g)]!==void 0||s(n.slice(0,g));let l=n.slice(1);!a&&o[l]!==void 0?this._bareNameStart=this.index:!a&&s(l)?this._bareFunctionStart=this.index:a||(this._bareRunStart=this.index)}return i}parseTabular(){let e=[],i=[],n=null,r=!1;for(;!this.atBoundary;)if(this.skipSpace(),this.match("&"))i.push(n??"Nothing"),n=null;else if(this.match("\\\\")||this.match("\\cr"))this.skipSpace(),this.parseOptionalGroup(),n!==null&&i.push(n),e.push(r?i:[]),i=[],n=null,r=!1;else{let o=[],s=this.peek;for(;s!=="&"&&s!=="\\\\"&&s!=="\\cr"&&!this.atBoundary;){let a=this.index;n=this.parseExpression({minPrec:0,condition:l=>{let g=l.peek;return g==="&"||g==="\\\\"||g==="\\cr"}}),n!==null?o.push(n):this.index>a||(o.push(["Error","'unexpected-token'",{str:f1(s)}]),this.nextToken()),this.skipSpace(),s=this.peek}o.length>0&&(r=!0),o.length>1?n=["Sequence",...o]:n=o[0]??(this.atBoundary?null:"Nothing")}return n!==null&&i.push(n),i.length>0&&e.push(r?i:[]),e}parseStringGroupContent(){let e=this.index,i="",n=0;for(;!this.atEnd&&(!this.atBoundary||n>0);){let r=this.nextToken();if(r==="<$>"||r==="<$$>")return this.index=e,"";if(r==="<{>")n+=1,i+="\\{";else if(r==="<}>")n-=1,i+="\\}";else if(r==="<space>")i+=" ";else if(r[0]==="\\"){let o=OYe().get(r);i+=o??r}else i+=r}return i}parseStringGroup(e,i){e===void 0&&(e=!1);let n=this.index;for(;this.match("<space>"););if(this.match(e?"[":"<{>")){let r=this.index;this.addBoundary([e?"]":"<}>"]);let o=this.parseStringGroupContent();if(this.matchBoundary())return i&&i.push(...this._tokens.slice(r,this.index-1)),o;this.removeBoundary()}return this.index=n,null}parseDoubleQuoteString(){if(this.peek!=='"')return null;let e=this.index;this.nextToken(),this.addBoundary(['"']);let i=this.parseStringGroupContent();return this.matchBoundary()?{str:i}:(this.removeBoundary(),this.error("expected-closing-delimiter",e))}parseEnvironment(e){let i=this.index;if(!this.match("\\begin"))return null;let n=[],r=this.parseStringGroup(!1,n)?.trim();if(!r)return this.error("expected-environment-name",i);for(;n[0]==="<space>";)n.shift();for(;n[n.length-1]==="<space>";)n.pop();this.addBoundary(["\\end","<{>",...n,"<}>"]);for(let o of this.getDefs("environment"))if(o.symbolTrigger===r){this._environmentNames.push(r);let s;try{s=o.parse(this,e)}finally{this._environmentNames.pop()}return this.skipSpace(),this.matchBoundary()?s!==null?this.decorate(s,i):(this.index=i,null):this.boundaryError("unbalanced-environment")}return this.parseTabular(),this.skipSpace(),this.matchBoundary()?this.error(["unknown-environment",{str:r}],i):this.boundaryError("unbalanced-environment")}parseRepeatingDecimal(){return vdi(this,this._numberFormatTokens)}parseNumber(){return jIn(this,this._numberFormatTokens)}parsePrefixOperator(e){e||(e={minPrec:0}),e.minPrec||(e={...e,minPrec:0});let i=this.index,n,r;for(let[o,s]of this.peekDefinitions("prefix")){let a=nS.get(o.parse),l={...e,minPrec:o.precedence+1},g;if(a!==void 0){if(a.braced&&(r===void 0&&(this.index=i,r=this.bracedKeywordText()),a.surface!==r))continue;let c=a.build;if(n?.has(c)||((n??=new Set).add(c),g=this.keywordCallKey(c,l),this.keywordResult(i,g)===!1))continue}this.index=i+s;let u=o.parse(this,l);if(u!==null)return this._liftConnectiveOperands(u);g!==void 0&&this.recordKeywordResult(i,g,!1)}return this.index=i,null}_liftConnectiveOperands(e){if(!this._hasRestrictions)return e;let i=Te(e);if(i!=="And"&&i!=="Or"&&i!=="Not")return e;let n=Kt(e),r=n.map(o=>this._liftRestrictions(o));return r.every((o,s)=>o===n[s])?e:[i,...r]}objectId(e){if(!e)return 0;let i=this._objectIds.get(e);return i===void 0&&(i=this._nextObjectId++,this._objectIds.set(e,i)),i}keywordCallKey(e,i){let n=this._boundaries.map(r=>`${r.index},${r.minIndex??""},${r.tokens.join(" ")}`).join(";");return[this.objectId(e),i.minPrec,this.objectId(i.condition),this._boundaryBarrier,this._reversedIntervalDepth,this._quantifierScopeDepth,this._authoredNothingEnd,this.objectId(this._visualSpaceStops),n].join("|")}keywordResult(e,i){return this._keywordResultsGen!==this._symbolTableGen&&(this._keywordResults.clear(),this._keywordResultCount=0,this._keywordResultsGen=this._symbolTableGen),this._keywordResults.get(e)?.get(i)}recordKeywordResult(e,i,n){this._keywordResultCount>=Mhn&&(this._keywordResults.clear(),this._keywordResultCount=0),this._keywordResultCount+=1;let r=this._keywordResults.get(e);r===void 0&&(r=new Map,this._keywordResults.set(e,r)),r.set(i,n)}prefixKeywordApplies(e,i){let n=this.index,r=new Set,o=!1;for(let[s,a]of e){if(s.kind!=="prefix"||!s.symbolTrigger)continue;let l=nS.get(s.parse)?.build;if(l===void 0||r.has(l))continue;r.add(l);let g={...i,minPrec:s.precedence+1},u=this.keywordCallKey(l,g),c=this.keywordResult(n,u);if(c===void 0&&(this.index=n+a,c=s.parse(this,g)!==null,this.index=n,this.recordKeywordResult(n,u,c)),c){o=!0;break}}return this.index=n,o}parseInfixOperator(e,i){i??={minPrec:0},i.minPrec,i.minPrec===void 0&&(i={...i,minPrec:0});let n=this.index,r=0,o,s;for(let[a,l]of this.peekDefinitions("infix"))if(!(l>0&&l<r))if(a.precedence>=i.minPrec){let g=nS.get(a.parse),u;if(g!==void 0){if(g.braced&&(s===void 0&&(this.index=n,s=this.bracedKeywordText()),g.surface!==s))continue;let I=g.build;if(o?.has(I)||((o??=new Set).add(I),noe.get(a.parse)?.mayDecline&&(u=this.keywordCallKey(I,i),this.keywordResult(n,u)===!1)))continue}this.index=n+l;let c=a.precedence<=l5t,d=a.parse(this,c?this._liftRestrictions(e):e,i);if(d!==null&&(d=this._liftConnectiveOperands(d)),d!==null&&Te(d)==="To"&&bn(d)===2&&(d=["To",this._liftRestrictions(We(d,1)),this._liftRestrictions(We(d,2))]),d!==null)return d;u!==void 0&&this.recordKeywordResult(n,u,!1)}else l>r&&(r=l);if(this.index=n,this.peek==="\\textcolor"){let a=this.parseStyledInfixOperator(e,i);if(a!==null)return a;this.index=n}return null}parseStyledInfixOperator(e,i){let n=this.index;if(!this.match("\\textcolor"))return null;if(this.parseStringGroup()===null)return this.index=n,null;if(this.skipSpace(),!this.match("<{>"))return this.index=n,null;this.skipSpace();let r=this.index;for(let[o,s]of this.peekDefinitions("infix")){if(o.precedence<i.minPrec)continue;if(this.index=r+s,this.skipSpace(),!this.match("<}>")){this.index=r;continue}let a=o.parse(this,e,i);if(a!==null)return a;this.index=r}return this.index=n,null}infixTriedAt(e){let i=this.bracedKeywordText();return this.peekDefinitions("infix").some(([n])=>{if(n.precedence<e)return!1;let r=noe.get(n.parse);return r===void 0||!r.braced||r.surface===i})}bracedKeywordText(){let e=this.index,i=null;return(this.match("\\text")||this.match("\\keyword"))&&(i=this.parseStringGroup()),this.index=e,i===null?null:Tdn(i)}textInfixAhead(e){let i=this.bracedKeywordText();for(let n of e){let[r]=n;if(r.kind!=="infix")continue;let o=noe.get(r.parse);if(!(o!==void 0&&o.braced&&o.surface!==i)&&(o!==void 0&&!o.mayDecline||this.wouldMatchTextInfix([n])))return!0}return!1}wouldMatchTextInfix(e){let i=this.index;for(let[n,r]of e){if(n.kind!=="infix")continue;let o="match|"+this.keywordCallKey(nS.get(n.parse)?.build??n.parse,u5t),s=this.keywordResult(i,o);if(s===void 0&&(this.index=i+r,s=n.parse(this,"Nothing",u5t)!==null,this.recordKeywordResult(i,o,s)),s)return this.index=i,!0}return this.index=i,!1}parseArguments(e="enclosure",i){if(this.atTerminator(i))return null;let n=this.index,r=this.parseEnclosure();if(e==="enclosure")return r===null?null:S9(r)??[r];if(e==="implicit"){if(Te(r)==="Delimiter"){let a=We(r,1);return Te(a)==="Sequence"?Kt(a):a===null?[]:[a]}if(r!==null)return[r];let o=this._primaryStart,s=this.parseExpression({...i,minPrec:Xa,condition:a=>a.peek==="!"||(i?.condition?.(a)??!1)});if(s===null)return null;if(this.diagnostics!==null&&o>=0){let a=this.index;for(;a>o&&this._tokens[a-1]==="<space>";)a-=1;let l=this.index;for(;this._tokens[l]==="<space>";)l+=1;l>a&&this._tokens[l]==="!"&&this._tokens[l+1]!=="="&&this._emitAmbiguity("ambiguous-factorial",o,l+1)}return[s]}return this.index=n,null}parseBraceArguments(){let e=this.index,i=[];for(;this.peek==="<{>";){let n=this.index,r=this.parseGroup();if(r===null||r==="Nothing"&&!this.isAuthoredNothing(r,n)){this.index=n;break}i.push(...S9(r)??[r])}return i.length===0?(this.index=e,null):i}parseEnclosure(){let e=this.index,i=this.peek,n=R1[i],r=n?this._tokens[this.index+1]:i;n&&r==="<{>"&&(r=this._tokens[this.index+2]);let o=this._dictionary.matchfixByOpen.get(r)??[];o.length===0&&!r&&(o=[...this.getDefs("matchfix")]);for(let s of o){this.index=e;let a=Array.isArray(s.openTrigger)&&s.openTrigger.length===1&&(s.openTrigger[0]==="]"||s.openTrigger[0]==="\\rbrack")&&Array.isArray(s.closeTrigger)&&s.closeTrigger.length===1&&(s.closeTrigger[0]==="["||s.closeTrigger[0]==="\\lbrack");if(a&&this._reversedIntervalDepth>0)continue;if(s.closeTokens.size>0){let C=!1,A=this._tokens;for(let b=e;b<A.length;b++){if(s.closeTokens.has(A[b])){C=!0;break}if(n&&ioe.has(A[b])&&A[b+1]==="."){C=!0;break}}if(!C)continue}if(typeof s.openTrigger=="string"&&s.openTrigger==="."&&!R1[i]||!this.matchDelimiter(s.openTrigger,s.closeTrigger))continue;let l=this.index,g=this._diagnosticsCheckpoint();this.skipSpace(),this.skipVisualSpace(),a&&(this._reversedIntervalDepth+=1);let u=this.parseExpression();a&&(this._reversedIntervalDepth-=1);let c=this.isAuthoredNothing(u,l);this.skipSpace();let d=this._boundaries[this._boundaries.length-1]?.tokens,I=this.matchBoundary(),h=typeof s.openTrigger=="string"&&typeof s.closeTrigger=="string"&&s.openTrigger===s.closeTrigger||Array.isArray(s.openTrigger)&&Array.isArray(s.closeTrigger)&&s.openTrigger.length===s.closeTrigger.length&&s.openTrigger.every((C,A)=>C===s.closeTrigger[A]);if(I&&OI(u)&&!c&&h&&d){this.index=l,this.skipSpace(),this.skipVisualSpace(),this.addBoundary(d,this.index+1);let C=this._boundaryBarrier;this._boundaryBarrier=this._boundaries.length-1,a&&(this._reversedIntervalDepth+=1);try{u=this.parseExpression()}finally{this._boundaryBarrier=C}if(a&&(this._reversedIntervalDepth-=1),c=this.isAuthoredNothing(u,l),this.skipSpace(),!this.matchBoundary()){if(this.removeBoundary(),this.index=e,!this.atEnd)continue;return null}}else if(!I){let C=this._boundaries[this._boundaries.length-1]?.tokens;if(!C){this.index=e;continue}let A=this.parseSetBuilderBar(s,e);if(A!==null)return A;if(this.canSkipMatchfixReparsing(r,C,h)){this.removeBoundary(),this.index=e;continue}else if(this.removeBoundary(),this.index=l,this.skipSpace(),a&&(this._reversedIntervalDepth+=1),u=this.parseExpression(),a&&(this._reversedIntervalDepth-=1),c=this.isAuthoredNothing(u,l),this.skipSpace(),!this.matchAll(C)){if(this.index=e,!this.atEnd)continue;return null}}let m=this._matchfixBodyIsAuthoredNothing,p=this._matchfixBodyDiagnosticCheckpoint;this._matchfixBodyIsAuthoredNothing=c,this._matchfixBodyDiagnosticCheckpoint=g;let f;try{f=s.parse(this,u??"Nothing")}finally{this._matchfixBodyIsAuthoredNothing=m,this._matchfixBodyDiagnosticCheckpoint=p}if(f!==null)return this.emitAbsoluteValueAmbiguity(e),f}return this.index=e,null}parseSetBuilderBar(e,i){if(e.name!=="Set"||this.peek!=="|"&&this.peek!=="\\vert")return null;let n=this.index;return this.nextToken(),this.parseExpression(),this.skipSpace(),this.matchBoundary()?this.error(["expected-set-builder-separator",{str:"\\mid"}],i):(this.index=n,null)}emitAbsoluteValueAmbiguity(e){if(this.diagnostics===null||this.options.strict!==!1)return;let i=this._tokens;if(i[e]!=="|"||i[this.index-1]!=="|"||!$H(i[this.index]))return;let n=this.index;for(;n<i.length&&i[n]!=="|";)n++;if(n>=i.length)return;let r=i[n-1];if(!($H(r)||r===")")||!($H(i[n+1])||i[n+1]==="("))return;let o=n+1;for(;o<i.length&&i[o]!=="|";)o++;o>=i.length||this._emitAmbiguity("ambiguous-absolute-value",e,o+1)}parseGenericExpression(e){if(this.atTerminator(e))return null;let i=this.index,n=null,r=this.peekDefinitions("expression")??[];for(let[o,s]of r)if(this.index=i+s,typeof o.parse=="function"){if(n=o.parse(this,e),n!==null)return n}else return o.name;return this.index=i,null}parseFunction(e){if(this.atTerminator(e))return null;let i=this.index,n=null,r="enclosure";for(let[l,g]of this.peekDefinitions("function"))if(this.index=i+g,typeof l.parse=="function"){if(n=l.parse(this,e),n!==null)return n}else{n=l.name,r=l.arguments??"enclosure";break}let o=!1;if(n===null){if(this.index=i,n=sCe(this),typeof n=="string"&&this.emitSymbolReference(n,i,this.index),typeof n=="string"&&(this.options.resolveApplication||this.definitionFormals!==void 0)){let l=this.index;this.index=i;let g=this.parseSymbol(e),u=typeof g=="string"?this.resolveSymbol(g):void 0;if(typeof g=="string"){let c=this.formalApplication(g),d=c!==void 0||this.options.resolveApplication&&(u===void 0||u.inferred===!0)?this.parseApplicationCandidate(g,i,c):null;if(d!==null)return d}this.index=l}if(!this.isFunctionOperator(n)){if(!this.looksLikePredicate(n))return this.index=i,null;o=!0}}do{let l=this.parsePostfixOperator(n,e);if(l===null)break;n=l}while(!0);if(Te(n)==="Apply")return n;let s=r==="enclosure"&&this.atParenthesizedIndexBracket(),a=this.parseArguments(r,e);return a===null?n:(s&&a.length===1&&XKe(a[0])&&(a=[["Delimiter",a[0]]]),o&&typeof n=="string"&&this.inQuantifierScope?["Predicate",n,...a]:(o&&typeof n=="string"&&h5t.has(n)&&this._tokens[i]===n&&this._emitAmbiguity("ambiguous-engine-operator",i,this.index,{name:n}),typeof n=="string"?[n,...a]:["Apply",n,...a]))}parseApplicationCandidate(e,i,n){let r=this.index,o=this.isFunctionOperator(e)?"apply":this.looksLikePredicate(e)?this.inQuantifierScope?"predicate":"apply":"juxtapose";this.skipVisualSpace();let s=this.index,a=this.index;if(R1[this._tokens[a]]&&a++,this._tokens[a]==="<{>"&&a++,!Lv["("].includes(this._tokens[a]))return null;let l=this.parseEnclosure();return l===null?null:(this._exprSpans!==null&&this.recordSpan(l,s),this._applicationPolicy??=new PIn(this.options.resolveApplication),this._applicationPolicy.add({head:e,group:l,fallback:n??o,sourceOffsets:this.sourceOffsets(i,this.index),headSourceOffsets:this.sourceOffsets(i,r)}))}parseBareApplicationCandidate(e,i){let n=this.formalApplication(e);if(n===void 0){if(!this.options.resolveApplication)return null;let s=this.resolveSymbol(e);if(s!==void 0&&s.inferred!==!0)return null}let r=this.index,o=this.parseApplicationCandidate(e,i,n);return o===null&&(this.index=r),o}parseSymbol(e){if(this.atTerminator(e))return null;let i=this.index,n=this._diagnosticsCheckpoint();for(let[o,s]of this.peekDefinitions("symbol")){this.index=i+s;let a=typeof o.parse=="function"?o.parse(this,e):o.name;if(a!==null){if(typeof a=="string"&&this.peek==="_"&&!this.resolveSymbol(a)?.subscriptEvaluate){let l=rP(this,a);return l!==a&&!this.resolveSymbol(l)?.type.matches("error")&&this.emitSymbolReference(l,i,this.index),l!==a&&this.emitSubscriptEndAmbiguity(l,i),this.recordSubscriptableSymbol(l,i,n),l}return typeof a=="string"&&this.recordSubscriptableSymbol(a,i,n),a}}this.index=i;let r=sCe(this);return r!==null?(this.emitSymbolReference(r,i,this.index),gN(r)||this._emitAmbiguity("ambiguous-unknown-character",i,this.index,{text:r}),this.emitSubscriptEndAmbiguity(r,i),(/^[a-zA-Z]$/.test(this._tokens[i])||/^\p{XIDS}$/u.test(this._tokens[i])||!this.isFunctionTriggerName(r))&&this.recordSubscriptableSymbol(r,i,n),r):(this.index=i,null)}recordSubscriptableSymbol(e,i,n){this._subscriptableSymbol={start:i,end:this.index,id:e,seqStart:n,seqEnd:this._diagnosticsCheckpoint()}}_declinedSubscriptJoins=new Map;_subscriptAtNames=new WeakMap;_environmentNames=[];environmentName(){return this._environmentNames[this._environmentNames.length-1]??null}_blockRowAlternatives=new WeakMap;_recordBlockRowAlternative(e,i){typeof e=="object"&&e!==null&&this._blockRowAlternatives.set(e,i)}blockRowAlternative(e){if(typeof e!="object"||e===null)return null;let i=this._blockRowAlternatives.get(e);if(i!==void 0)return i;let n=z0(e);return n===null?null:this._blockRowAlternatives.get(n)??null}_recordDeclinedSubscriptJoin(e,i,n,r){this._declinedSubscriptJoins.set(n,{base:e,name:i,end:r})}_recordSubscriptAt(e,i,n,r){let o=this._declinedSubscriptJoins.get(n);typeof e=="object"&&e!==null&&o!==void 0&&o.base===i&&o.end===r&&this._subscriptAtNames.set(e,o.name)}_takeDeclinedSubscriptJoin(e){let i=this._declinedSubscriptJoins.get(this.index);return i===void 0||i.base!==e?null:(this.index=i.end,i.name)}binderSymbol(e){if(e==null)return null;let i=si(e);if(i!==null)return i;let n=z0(e);return n===null?null:this._subscriptAtNames.get(n)??null}rebindSubscripts(e,i){if(i.size===0)return e;let n=r=>{let o=z0(r);if(o===null)return r;let s=this._subscriptAtNames.get(o);if(s!==void 0&&i.has(s))return this._latexCopied(r,s),s;let a=this._subscriptCalls.get(o);if(a!==void 0&&i.has(a.name)){let l=o.slice(2);return n(a.form==="call"?[a.name,...l]:["InvisibleOperator",a.name,l.length===0?["Delimiter"]:l.length===1?["Delimiter",l[0]]:["Delimiter",["Sequence",...l],"'(,)'"]])}return this._isApplicationCandidate(r)&&this._applicationPolicy?.dropSubscriptHead(r,l=>{let g=z0(l),u=g===null?void 0:this._subscriptAtNames.get(g);return u!==void 0&&i.has(u)}),this._rebuiltWithOperands(r,o,n)};return n(e)}_subscriptCalls=new WeakMap;_recordSubscriptCall(e,i,n){let r=z0(e);return r!==null&&this._subscriptCalls.set(r,{name:i,form:n}),e}_subscriptBoundIndexes(e,i){if(i.size===0)return e;let n=a=>l=>{let g=z0(l);if(g!==null){let c=whn(g),d=c.length===0?n(a):n(new Set([...a,...c]));if(this._isApplicationCandidate(l)){let m=this._rebuiltWithOperands(l,g,(C,A)=>A<=1?C:d(C)),p=si(g[1]),f=p===null||a.has(p)?null:o(p);return f!==null&&g[2]!==void 0&&this._applicationPolicy?.setSubscriptHead(m,f,g5t(g[2],p)),m}if(g[0]==="InvisibleOperator")return this._rebuilt(l,g,s(g,a,d));let I=si(g[0]),h=I===null||a.has(I)?null:o(I);return h!==null?this._recordSubscriptCall(this._rebuilt(l,g,["Apply",h,...g.slice(1).map(m=>d(m))]),I,"call"):this._rebuiltWithOperands(l,g,(m,p)=>p===0?m:d(m))}let u=si(l);return u===null||a.has(u)?l:o(u)??l},r=a=>{let l=this.resolveSymbol(a);return l!==void 0&&l.inferred!==!0},o=a=>{if(r(a))return null;for(let l of i){let g=a.slice(0,-(l.length+1));if(g!==""&&a===`${g}_${l}`){let u=["Subscript",g,l];return this._subscriptAtNames.set(u,a),u}}return null},s=(a,l,g)=>{let u=[a[0]];for(let c=1;c<a.length;c++){let d=si(a[c]),I=a[c+1];if(d===null||I===void 0||!Mdi(I)){u.push(g(a[c]));continue}let h=l.has(d)?null:o(d);h===null?u.push(a[c]):g5t(I,d)?u.push(h):(u.push(this._recordSubscriptCall(["Apply",h,...S9(g(I))??[]],d,"juxtaposition")),c+=1)}return u};return n(i)(e)}_rebuiltWithOperands(e,i,n){return this._rebuilt(e,i,i.map((r,o)=>n(r,o)))}_rebuilt(e,i,n){if(n.length===i.length&&n.every((u,c)=>u===i[c]))return e;let r=Array.isArray(e)?null:e,o=n,s=r===null?o:{...r,fn:o};this._applicationCopied(e,s);let a=this._subscriptAtNames.get(i);a!==void 0&&this._subscriptAtNames.set(o,a);let l=this._subscriptCalls.get(i);l!==void 0&&this._subscriptCalls.set(o,l),this._restrictions.has(i)&&this._restrictions.add(o),um.has(i)&&um.add(o),um.has(e)&&um.add(s);let g=this._exprSpans?.get(i);return g!==void 0&&this._exprSpans.set(o,g),this._latexCopied(e,s),s}_latexCopied(e,i){if(this._exprLatex===null||typeof e!="object")return;let n=this._exprLatex.get(e);n!==void 0&&(typeof i=="object"&&i!==null?this._exprLatex.set(i,n):this._primitiveLatex.push({...n,value:i}))}_primitiveLatexCopied(e,i){if(this._primitiveLatex===null)return;let n;for(let r of this._primitiveLatex)if(r.value===e){if(n!==void 0&&n.latex.trim()!==r.latex.trim())return;n=r}n!==void 0&&this._exprLatex.set(i,n)}_restrictions=new WeakSet;_hasRestrictions=!1;_restriction(e,i){let n=["If",i,e];return this._restrictions.add(n),this._hasRestrictions=!0,n}_liftRestrictions(e){if(!this._hasRestrictions)return e;let i=[],n=s=>{let a=z0(s);if(a===null)return s;if(this._restrictions.has(a)){let p=n(a[2]);return i.push(a[1]),p}let l=!1,g=a.map(p=>{let f=n(p);return f!==p&&(l=!0),f});if(!l)return s;let u=Array.isArray(s)?null:s,c=g,d=u===null?c:{...u,fn:c};this._applicationCopied(s,d);let I=this._subscriptAtNames.get(a);I!==void 0&&this._subscriptAtNames.set(c,I);let h=this._subscriptCalls.get(a);h!==void 0&&this._subscriptCalls.set(c,h),um.has(a)&&um.add(c),um.has(s)&&um.add(d);let m=this._exprSpans?.get(a);return m!==void 0&&this._exprSpans.set(c,m),this._latexCopied(s,d),d},r=n(e);if(i.length===0)return r;let o=z0(r);return o!==null&&o.length===3&&(o[0]==="Which"||o[0]==="If")&&(i.unshift(o[1]),r=o[2]),["If",i.length===1?i[0]:["And",...i],r]}parseSubscriptTriggerAfterBase(e){let i=this.index;if(e.length===0)return null;let n=Math.min((this._dictionary.triggerStartMax.get(e[0])??0)-e.length,this._tokens.length-i);for(let r=n;r>=1;r--){let o=f1([...e,...this._tokens.slice(i,i+r)]);for(let s of[...this._dictionary.symbolByTrigger.get(o)??[],...this._dictionary.expressionByTrigger.get(o)??[]]){this.index=i+r;let a=typeof s.parse=="function"?s.parse(this,void 0):s.name??null;if(a!==null)return a}}return this.index=i,null}removeSymbolReference(e){if(this.diagnostics===null)return;let i=this.diagnostics,n=0;for(let r of i)(r.code!=="undeclared-symbol"||r.detail?.name!==e.id||r._seq<e.seqStart||r._seq>=e.seqEnd)&&(i[n++]=r);i.length=n}_reportJoinedSymbol(e,i,n){let r=this._subscriptableSymbol,o=n;r!==null&&r.id===e&&this._tokens.slice(r.end,n).every(s=>["'","\\prime","\\doubleprime","\\tripleprime","^","<{>","<}>"].includes(s))&&(o=r.start,this.removeSymbolReference(r)),this.resolveSymbol(i)?.type.matches("error")||this.emitSymbolReference(i,o,this.index)}emitSubscriptEndAmbiguity(e,i){if(this.diagnostics===null||this.options.strict!==!1)return;let n=this._tokens,r=this.index,o=u=>n[u]!==void 0&&/^[a-zA-Z]$/.test(n[u]),s=r;for(;s>i&&o(s-1);)s--;let a=s-1;if(s===r||a<=i||n[a]!=="_")return;let l=n.slice(s,r).join(""),g=e.slice(0,e.length-l.length-1);if(/^[0-9]$/.test(n[r]??"")){let u=r;for(;/^[0-9]$/.test(n[u]??"");)u++;if(n[u]==="."&&/^[0-9]$/.test(n[u+1]??""))for(u++;/^[0-9]$/.test(n[u]??"");)u++;this._emitAmbiguity("ambiguous-implicit-subscript",a,u,{base:g,subscript:l});return}for(let u=1;u<l.length-1;u++){let c=l.slice(u);if(EN[c]!==void 0){this._emitAmbiguity("ambiguous-implicit-subscript",a,r,{base:g,subscript:l,function:c});return}}}peekBareWord(){let e=this.index;for(;this._tokens[e]==="<space>";)e++;let i="";for(;e<this._tokens.length&&/^[a-zA-Z]$/.test(this._tokens[e]);)i+=this._tokens[e],e++;return i}parenthesisFollows(e){for(;this._tokens[e]==="<space>";)e++;return this._tokens[e]==="("||this._tokens[e]==="\\left"&&this._tokens[e+1]==="("}tryParseBareFunction(e){if(this.options.strict!==!1)return null;let i=this.index;if(i>0&&/^[a-zA-Z]$/.test(this._tokens[i-1])&&i!==this._bareFunctionStart)return null;let n="";for(;!this.atEnd&&/^[a-zA-Z]$/.test(this.peek);)n+=this.peek,this.index++;if(!n)return this.index=i,null;if(!this.atEnd&&/^[0-9]$/.test(this.peek)){let m="",p=this.index;for(;p<this._tokens.length&&/^[0-9]$/.test(this._tokens[p]);)m+=this._tokens[p],p++;for(let f=m.length;f>=1;f--)if(EN[n+m.slice(0,f)]!==void 0){n+=m.slice(0,f),this.index+=f;break}}let r=EN[n]??(this.parenthesisFollows(this.index)?DKe[n]:void 0);if(!r)return this.index=i,null;let o=this.index;if(this.skipSpace(),d5t(this._tokens,this.index))return this.index=i,null;let s=null,a=!1;if(this.peek==="_"){if(this.index++,s=this.parseGroup(),s===null){if(!this.atEnd&&/^[a-zA-Z]$/.test(this.peek))s=this.peek,this.index++;else{let m="";for(;!this.atEnd&&/^[0-9]$/.test(this.peek)&&m!=="0";)m+=this.peek,this.index++;m&&(s=aee(m)),a=m==="0"&&/^[0-9]$/.test(this.peek)}if(s===null)return this.index=i,null}this.skipSpace()}let l=null;if(s===null&&n==="log"&&!this.atEnd&&/^[0-9]$/.test(this.peek)){let m=this.index,p="";for(;!this.atEnd&&/^[0-9]$/.test(this.peek)&&p!=="0";)p+=this.peek,this.index++;s=aee(p),a=p==="0"&&/^[0-9]$/.test(this.peek),m!==o&&(l=[i,this.index]),this.skipSpace()}let g=null;if(this.peek==="^"){if(this.index++,g=this.parseGroup(),g===null){let m=!1;this.peek==="-"&&(m=!0,this.index++);let p="";for(;!this.atEnd&&/^[0-9]$/.test(this.peek);)p+=this.peek,this.index++;if(p)g=aee(m?"-"+p:p);else return this.index=i,null}this.skipSpace()}let u,c=this.index,d=!1;if(this.peek==="("?u=this.parseArguments("enclosure",e):(d=!0,u=this.parseArguments("implicit",{...e,minPrec:Xa,condition:m=>{let p=bdi()?"":this.peekBareWord();return p.length>0&&EN[p]!==void 0||(e?.condition?.(m)??!1)}})),u===null)return this.index=i,null;if(l!==null&&this._emitAmbiguity("ambiguous-function-argument",...l,{function:n}),a&&n==="log"&&this._emitAmbiguity("ambiguous-function-subscript",i,this.index,{name:n,subscript:s}),(n==="log"&&s===null&&!d&&u.length===2||n==="lg")&&this._emitAmbiguity("ambiguous-log-base",i,this.index,{name:n}),d&&this.diagnostics!==null){let m=this.index;for(;m>c&&this._tokens[m-1]==="<space>";)m--;let p=c;for(;this._tokens[p]==="<space>";)p++;let f=this._tokens[p]==="+"&&p<m;f&&this._emitAmbiguity("ambiguous-function-argument",i,m,{function:n});let C=0;for(let A=f?m:c;A<m;A++){let b=this._tokens[A];if(b==="("||b==="["||b==="<{>"||b==="\\left")C+=1;else if(b===")"||b==="]"||b==="<}>"||b==="\\right")C-=1;else if(b==="<space>"&&C===0){this._emitAmbiguity("ambiguous-function-argument",i,m,{function:n});break}}(u.length===1&&(Te(u[0])==="InvisibleOperator"||Te(u[0])==="Multiply")?Kt(u[0]):[]).slice(1).some(A=>Te(A)==="Power"&&(We(A,1)==="e"||We(A,1)==="ExponentialE"))&&this._emitAmbiguity("ambiguous-function-argument",i,m,{function:n})}let I=g===-1||Te(g)==="Negate"&&We(g,1)===1;if(s!==null&&n!=="log"&&this._emitAmbiguity("ambiguous-function-subscript",i,this.index,{name:n,subscript:s}),I&&(n==="ln"||n==="log"||n==="lg"&&s===null))return this._emitAmbiguity("ambiguous-inverse-function",i,this.index,{name:n}),n==="ln"&&s===null?["Exp",...u]:["Power",s??10,...u];if(s!==null&&n!=="log"){let m;return n==="ln"?m=["Log",u[0]??"Nothing",s,...u.slice(1)]:n==="cbrt"?m=["Apply",["Subscript",r,s],u[0]??"Nothing",3,...u.slice(1)]:n==="nPr"?m=["Subscript",["Multiply",["Binomial",u[0]??"Nothing",u[1]??"Nothing"],["Factorial",u[1]??"Nothing"]],s]:m=["Apply",["Subscript",r,s],...u],g!==null?["Power",m,g]:m}if(n==="cbrt"){let m=["Root",u[0]??"Nothing",3];return g!==null?["Power",m,g]:m}if(n==="nPr"){let m=["Multiply",["Binomial",u[0]??"Nothing",u[1]??"Nothing"],["Factorial",u[1]??"Nothing"]];return g!==null?["Power",m,g]:m}let h;if(n==="log"&&s!==null?u.length>1?h=["Log",u[0],s,...u.slice(1)]:s===2?h=["Lb",...u]:s===10?h=["Log",...u]:h=["Log",u[0],s]:h=[r,...u],I&&Array.isArray(h)){this._emitAmbiguity("ambiguous-inverse-function",i,this.index,{name:n});let[m,...p]=h;return["Apply",["InverseFunction",m],...p]}return g!==null?["Power",h,g]:h}static BARE_SYMBOL_MAP={alpha:"alpha",beta:"beta",gamma:"gamma",delta:"delta",epsilon:"epsilon",varepsilon:"varepsilon",zeta:"zeta",eta:"eta",theta:"theta",vartheta:"vartheta",iota:"iota",kappa:"kappa",lambda:"lambda",mu:"mu",nu:"nu",xi:"xi",omicron:"omicron",pi:"Pi",rho:"rho",sigma:"sigma",tau:"tau",upsilon:"upsilon",phi:"phi",varphi:"varphi",chi:"chi",psi:"psi",omega:"omega",Gamma:"Gamma",Delta:"Delta",Theta:"Theta",Lambda:"Lambda",Xi:"Xi",Sigma:"Sigma",Upsilon:"Upsilon",Phi:"Phi",Psi:"Psi",Omega:"Omega",oo:"PositiveInfinity",inf:"PositiveInfinity",infinity:"PositiveInfinity",ii:"ImaginaryUnit"};tryParseBareSymbol(){if(this.options.strict!==!1)return null;let e=this.index;if(e>0&&/^[a-zA-Z]$/.test(this._tokens[e-1])&&e!==this._bareNameStart)return null;let i="";for(;!this.atEnd&&/^[a-zA-Z]$/.test(this.peek);)i+=this.peek,this.index++;if(!i)return this.index=e,null;let n=ev.BARE_SYMBOL_MAP[i];if(!n)return this.index=e,null;let r=this._diagnosticsCheckpoint(),o=ev.SEGMENTABLE_SYMBOLS[i]!==void 0,s=n;return o&&this.peek==="_"&&!this.isFunctionTriggerName(n)&&(s=rP(this,n)),this.emitSymbolReference(s,e,this.index),s!==n&&this.emitSubscriptEndAmbiguity(s,e),i==="ii"&&this._emitAmbiguity("ambiguous-constant-name",e,this.index,{name:n}),o&&this.recordSubscriptableSymbol(s,e,r),this.parseBareApplicationCandidate(s,e)??s}static SEGMENTABLE_SYMBOLS=Object.fromEntries(Object.entries(ev.BARE_SYMBOL_MAP).filter(([e])=>!["oo","inf","infinity","ii"].includes(e)));static MAX_SEGMENTABLE_LENGTH=Math.max(...Object.keys(ev.SEGMENTABLE_SYMBOLS).map(e=>e.length));static SEGMENTABLE_SYMBOL_VALUES=new Set(Object.values(ev.SEGMENTABLE_SYMBOLS));_parseLetterRunParts(){if(this.options.strict!==!1)return null;let e=this.index,i="";for(;!this.atEnd&&/^[a-zA-Z]$/.test(this.peek);)i+=this.peek,this.index++;if(!i)return null;let n=ev.SEGMENTABLE_SYMBOLS,r=[],o=!1,s=0;for(;s<i.length;){let a=Math.min(i.length-s,ev.MAX_SEGMENTABLE_LENGTH);for(;a>=2&&n[i.slice(s,s+a)]===void 0;)a--;let l=i[s];a>=2?(l=n[i.slice(s,s+a)],o=!0):a=1,r.push(l),this.emitSymbolReference(l,e+s,e+s+a),s+=a}return o&&r.length>1&&this.emitLetterRunSplit(i,e,r),r}tryParseBareRun(){if(this.options.strict!==!1)return null;let e=this.index,i=e===this._bareRunStart;if(e>0&&/^[a-zA-Z]$/.test(this._tokens[e-1])&&!i)return null;let n="";for(;!this.atEnd&&/^[a-zA-Z]$/.test(this.peek);)n+=this.peek,this.index++;if(n.length<2)return this.index=e,null;if(EN[n]!==void 0)return this.emitSymbolReference(n,e,this.index),d5t(this._tokens,this.index)||this._emitAmbiguity("ambiguous-function-argument",e,this.index,{function:n}),n;let r=ev.SEGMENTABLE_SYMBOLS,o=[],s=[],a=!1,l=0;for(;l<n.length;){let h=!1,m=Math.min(n.length-l,ev.MAX_SEGMENTABLE_LENGTH);for(let p=m;p>=2;p--){let f=n.slice(l,l+p);if(r[f]!==void 0){o.push(r[f]),l+=p,h=!0,a=!0;break}}h||(s.push(l),o.push(n[l]),l+=1)}if(!a&&i)return this.index=e,null;if(!a){let h=this.index;for(;this._tokens[h]==="<space>";)h++;if(this._tokens[h]==="("||this._tokens[h]==="\\left"&&this._tokens[h+1]==="("){this.index=e;let m=p=>p.some(([,f])=>f>0);if(!(m(this.peekDefinitions("function")??[])||m(this.peekDefinitions("expression")??[])||m(this.peekDefinitions("symbol")??[])))return this.index=e+n.length,this.emitSymbolReference(n,e,this.index),this.parseBareApplicationCandidate(n,e)??n}return this.index=e,this.diagnostics!==null&&!this.isDifferentialRun(e)&&(this._splitLetterRun={name:n,start:e}),null}let g=o[o.length-1].length,u=e+n.length-g,c=o.length>1&&(this.peek==="_"||this.peek==="^"||this.peek==="'"||this.peek==="\\prime"||/^[0-9]$/.test(this.peek));for(let h of s)(!c||e+h<u)&&this.emitSymbolReference(n[h],e+h,e+h+1);o.length>1&&this.emitLetterRunSplit(n,e,o);let d=0;for(let h=0;h<o.length;h++){let m=o[h];m==="Delta"&&h+1<o.length&&this._emitAmbiguity("ambiguous-delta",e+d,e+d+5+1),d+=m.length}let I=c?o.slice(0,-1):o;return c&&(this.index=u,g>1&&(this._bareNameStart=u)),I.length===1?I[0]:["Multiply",...I]}isDifferentialRun(e){let i=this._tokens,n=l=>i[l]!==void 0&&/^[a-zA-Z]$/.test(i[l]),r=l=>i[l]==="d"&&n(l+1)&&!n(l+2)&&!n(l-1),o=l=>i[l]==="d"&&!n(l-1)&&!n(l+1);if(!r(e))return!1;let s=e+2;for(;i[s]==="<space>";)s++;if(i[s]==="/"){for(s++;i[s]==="<space>";)s++;return r(s)}let a=e-1;for(;i[a]==="<space>";)a--;if(i[a]==="/"){for(a--;i[a]==="<space>";)a--;return r(a-1)||o(a)}return i[e-1]!=="<{>"||i[e+2]!=="<}>"?!1:i[e-2]==="\\frac"?i[e+3]==="<{>"&&i[e+6]==="<}>"&&r(e+4):i[e-2]!=="<}>"?!1:i[e-6]==="\\frac"&&i[e-5]==="<{>"?r(e-4):i[e-5]==="\\frac"&&i[e-4]==="<{>"&&o(e-3)}emitLetterRunSplit(e,i,n){this.diagnostics!==null&&this._emitAmbiguity("ambiguous-letter-run",i,i+e.length,{run:e,parts:n})}_emitScriptLetterRunSplit(e,i){if(this.diagnostics===null||this.options.strict!==!1)return;let n=this._tokens,r=l=>n[l]!==void 0&&/^[a-zA-Z]$/.test(n[l]),o=e;if((n[o]==="-"||n[o]==="+")&&o++,this.index!==o+1||!r(o)||!r(o+1))return;let s=o+1;for(;r(s);)s++;let a=n.slice(o,s).join("");this._emitAmbiguity("ambiguous-letter-run",o,s,{run:a,parts:[i,a.slice(1)]})}emitExponentEndAmbiguity(e,i,n,r){if(this.diagnostics===null||this.options.strict!==!1)return;let o=this._tokens,s=o[n]==="-"||o[n]==="+",a=s?n+1:n;if(o[a]==="<{>"||o[a]==="("||o[a]==="\\left"||this.index<=a)return;let l=this.index,g=this.latex(n,l),u=C=>o[C]!==void 0&&/^[a-zA-Z]$/.test(o[C]),c=typeof r=="string"&&!r.startsWith("'")&&!s,d=n-1,I=i>=0&&i<d?i:d,h=C=>this._emitAmbiguity("ambiguous-exponent-end",I,o[C]==="√"?GM(A=>o[A],C+1):GM(A=>o[A],C),{exponent:g},d),m=o[l];if($H(m)||m==="√"){h(l);return}if(m==="/"){(c||s||r===1)&&h(l);return}if(m!=="<space>"||!c&&!s&&!(e==="e"||e==="ExponentialE"))return;let p=l;for(;o[p]==="<space>";)p++;if(!$H(o[p])&&o[p]!=="√")return;let f="";for(let C=p;u(C);C++)f+=o[C];f!=="in"&&(f.length===2&&f[0]==="d"||h(p))}atBareInWord(){if(this.options.strict!==!1)return!1;let e=this.index;if(this._tokens[e]!=="i"||this._tokens[e+1]!=="n"||e>0&&/^[a-zA-Z0-9]$/.test(this._tokens[e-1]))return!1;let i=this._tokens[e+2];return i===void 0?!1:!/^[a-zA-Z0-9_]$/.test(i)}bareInPrecedence(){let e=this._dictionary.infixByTrigger.get("\\in")??[];for(let i of e)if(i.kind==="infix")return i.precedence;return 1/0}parseBareInOperator(e,i){let n=this.index,r=this._dictionary.infixByTrigger.get("\\in")??[];for(let o of r){if(o.kind!=="infix")continue;this.index=n+2;let s=o.parse(this,e,i);if(s!==null)return s}return this.index=n,null}parseSupsub(e,i){if(this.atEnd&&!i)return e;let n=i?.start??this.index,r=this._scriptBaseStart,o=this._subscriptableSymbol,s=(Te(e)==="Prime"||Te(e)==="Derivative")&&typeof We(e,1)=="string",a=(typeof e=="string"||s)&&o!==null&&o.id===(s?We(e,1):e)&&o.start===r&&Dhn(this._tokens.slice(o.end,n),s);if(!i&&this.options.strict===!1&&typeof e=="string"&&(e.length===1&&/^[a-zA-Z]$/.test(e)||ev.SEGMENTABLE_SYMBOL_VALUES.has(e))&&/^[0-9]$/.test(this.peek)){let f="";for(;!this.atEnd&&/^[0-9]$/.test(this.peek);)f+=this.peek,this.index++;let C=n-1;if(e.length>1&&/^[a-zA-Z]$/.test(this._tokens[C]))for(;C>0&&/^[a-zA-Z]$/.test(this._tokens[C-1])&&n-C<e.length;)C--;let A=Number(f),b=f.length>1&&f[0]==="0"||!Number.isSafeInteger(A);return this._emitAmbiguity("ambiguous-implicit-subscript",C,this.index,{base:e,subscript:b?f:A}),this.parseSupsub(b?`${e}_${f}`:["Subscript",e,A])}let l=this.index;this.skipSpaceBeforeScript();let g=i?[i.superscript]:[],u=[],c=n,d=!1,I=null;for(;this.peek==="_"||this.peek==="^"||this.atDoubleStar();){if(typeof e=="string"&&r>=0&&r<n&&!d&&this.peek==="_"&&g.length>0&&u.length===0){let f=n;for(;f>r&&this._tokens[f-1]==="<space>";)f--;let C=this.parseSubscriptTriggerAfterBase(this._tokens.slice(r,f));if(C!==null){e=C,d=!0,c=this.index,this.skipSpaceBeforeScript();continue}}if(a&&!d&&this.peek==="_"&&this.index===l&&g.length>0&&u.length===0){let f=o.id,C=rP(this,f);if(C!==f){this.removeSymbolReference(o),this.resolveSymbol(C)?.type.matches("error")||this.emitSymbolReference(C,r,this.index),this.emitSubscriptEndAmbiguity(C,r),e=s?[Te(e),C,...Kt(e).slice(1)]:C,d=!0,c=this.index,this.skipSpaceBeforeScript();continue}}if(this.match("_"))if(c=this.index,this.match("_")||this.match("^"))u.push(this.error("syntax-error",c));else{let f=this.parseGroup();if(f===null&&this.options.strict===!1){let C="";for(;!this.atEnd&&/^[0-9]$/.test(this.peek)&&C!=="0";)C+=this.peek,this.index++;C&&(f=aee(C));let A=si(e)!==null?{base:si(e)}:{};if(C&&/^\p{L}$/u.test(this.peek))this._emitAmbiguity("ambiguous-implicit-subscript",c-1,this.index+1,{...A,subscript:f});else if(C==="0"&&/^[0-9]$/.test(this.peek)){let b=this.index;for(;/^[0-9]$/.test(this._tokens[b]??"");)b++;this._emitAmbiguity("ambiguous-implicit-subscript",c-1,b,{...A,subscript:0})}}if(f??=this.parseToken(),f===null&&this.options.strict===!1&&this.peek==="("&&(f=this.parseEnclosure()),f??=this.parseStringGroup(),f===null){u.push(this.error("missing",this.index));continue}this._emitScriptLetterRunSplit(c,f),u.length===0&&(I=[c-1,this.index]),u.push(f)}else if(this.match("^")||this.matchDoubleStar()){let f=this._tokens[this.index-1]==="*";if(this.options.strict===!1&&this.skipSpace(),c=this.index,this.match("_")||this.match("^"))g.push(this.error("syntax-error",c));else{let C=f?this.parseDoubleStarExponent():this.parseUnbracedSuperscript();if(C===null){g.push(this.error("missing",this.index));continue}this._emitScriptLetterRunSplit(c,C),g.length===0&&this.emitExponentEndAmbiguity(e,r,c,C),g.push(C)}}c=this.index,l=this.index,this.skipSpaceBeforeScript()}if(g.length===0&&u.length===0)return d||(this.index=n),e;let h=e,m=u.filter(f=>!OI(f)),p=si(h);if(m.length===1&&Te(m[0])!=="Error"&&(p!==null&&this.resolveSymbol(p,"indexed-base")?.type.matches("indexed_collection<any>")||Te(h)==="List")){let f=m[0];Te(f)==="Delimiter"&&(f=We(f,1)??"Nothing"),h=Te(f)==="Sequence"?["At",h,...Kt(f)]:["At",h,f],p!==null&&I!==null&&u.length===1&&this._recordSubscriptAt(h,p,I[0],I[1])}else if(m.length>0){let f=this._dictionary.infixByTrigger.get("_")??[];if(f){let C=["Subscript",h,m.length===1?m[0]:["List",...m]];for(let A of f)if(typeof A.parse=="function"?h=A.parse(this,C,{minPrec:0}):h=C,h!==null)break}}if(g.length>0&&(this._dictionary.infixByTrigger.get("^")??[])){let f=g.filter(C=>{if(OI(C))return!1;let A=lo(C);return!(A!==null&&/^(?:st|nd|rd|th)$/i.test(A))});if(f.length>1)return this.error("unexpected-superscript",n);if(f.length!==0){let C=f[0];h=this.applySuperscript(h,C)}}return h===null&&(this.index=n),h}atDoubleStar(){return this.options.strict===!1&&this.peek==="*"&&this._tokens[this.index+1]==="*"}matchDoubleStar(){return this.atDoubleStar()?(this.index+=2,!0):!1}parseUnbracedSuperscript(e=!1){let i=this.parseGroup();return i===null&&this.options.strict===!1&&(i=this.parseLenientExponent(e)),i??=this.parseToken(),i===null&&this.options.strict===!1&&this.peek==="("&&(i=this.parseEnclosure()),i}parseDoubleStarTower(e){let i=this.index;if(this.skipSpace(),!this.matchDoubleStar())return this.index=i,e;this.skipSpace();let n=this.parseDoubleStarExponent();return n===null?null:this.applySuperscript(e,n)}parseDoubleStarExponent(){let e=this.peek==="-"||this.peek==="+"?this.peek:null,i=this.parseUnbracedSuperscript(!0);if(i===null)return null;let n=i;e==="-"&&(typeof i=="number"&&(i<0||Object.is(i,-0))?n=-i:Array.isArray(i)&&i[0]==="Negate"&&i.length===2?n=i[1]:e=null);let r=this.parseDoubleStarTower(n);return r===null?null:r===n?i:e==="-"?["Negate",r]:r}applySuperscript(e,i){let n=["Superscript",e,i],r=this._dictionary.infixByTrigger.get("^")??[];if(r.length===0)return e;let o=null;for(let s of r)if(typeof s.parse=="function"?o=s.parse(this,n,{minPrec:0}):o=n,o!==null)break;return o}parseLenientExponent(e=!1){let i=this.index,n=this.peek==="-"||this.peek==="+"?this.peek:null;if(n===null)return this.parseLenientExponentOperand()?.[0]??null;this.index++,e&&this.skipSpace();let r=this.parseLenientExponentOperand();if(r===null&&this.atSignedExponentOperand()){let a=this.peek==="("||this.peek==="\\left"?this.parseEnclosure():this.peek==="<{>"?this.parseGroup():this.parseToken();a!==null&&(r=[a,!1])}if(r===null)return this.index=i,null;let[o,s]=r;return n==="+"?o:s&&typeof o=="number"?-o:["Negate",o]}atSignedExponentOperand(){if(this.atEnd)return!1;let e=this.peek;return!(e==="<space>"||e==="_"||e==="^"||e==="<}>"||c5t.has(e)||e==="\\hspace"||e==="\\hskip"||e==="\\kern"||ioe.has(e)||Object.values($xe).includes(e))}parseLenientExponentOperand(){let e=this.index,i=a=>a!==void 0&&/^[0-9]$/.test(a);if(i(this.peek)){let a=e,l="";for(;i(this._tokens[a]);)l+=this._tokens[a++];let g=this._decimalSeparatorTokens;if(g.length>0&&g.every((u,c)=>this._tokens[a+c]===u)&&i(this._tokens[a+g.length])){let u=a+g.length;for(;i(this._tokens[u]);)u++;let c=this.parseNumber();if(c!==null&&this.index===u)return[c,!1];this.index=e}return this.index=a,[aee(l),!0]}if(!/^[a-zA-Z]$/.test(this.peek))return null;let n=e,r="";for(;n<this._tokens.length&&/^[a-zA-Z]$/.test(this._tokens[n]);)r+=this._tokens[n++];if(r.length<2)return null;let o=this._tokens[n],s=null;return ev.BARE_SYMBOL_MAP[r]!==void 0?s=this.tryParseBareSymbol():EN[r]!==void 0&&o==="("&&(s=this.tryParseBareFunction()),s===null?(this.index=e,null):[s,!1]}_parseLenientSignedExponent(e,i){if(this.options.strict!==!1)return null;let n=this.index;if(this._tokens[n-1]!==i||this._tokens[n-2]!=="^")return null;let r=this._scriptBaseStart,o=n-3;for(;this._tokens[o]==="<space>";)o--;let s=this._tokens[o]??"",a=i==="-"&&/^\p{L}$/u.test(s)&&!/^[ℕℤℚℝℂ]$/.test(s);this.index=n-1;let l=this.parseLenientExponent(a);if(l===null)return this.index=n,null;this._emitScriptLetterRunSplit(n-1,l);let g=this._diagnosticsCheckpoint();this.emitExponentEndAmbiguity(e,r,n-1,l);let u=this.parseSupsub(e,{superscript:l,start:n-2});return u===null&&(this._rollbackDiagnostics(g),this.index=n),u}parsePostfixOperator(e,i){if(e===null||this.atEnd)return null;let n=this.index;if(this.skipVisualSpace(),this.index!==n){let o=this._tokens[this.index];o==="\\{"||o==="\\left"&&this._tokens[this.index+1]==="\\{"||(this.index=n,this.skipSpace(),this._tokens[this.index]==="."&&(this.index=n))}if((this.index!==n||this._tokens[n-1]==="<space>")&&(i?.condition?.(this)??!1))return this.index=n,null;let r=this.index;for(let[o,s]of this.peekDefinitions("postfix")){this.index=r+s;let a=o.parse(this,e,i);if(a!==null)return a}return this.index=n,null}parseSyntaxError(){let e=this.index;if(this.peek==="^")return this.index+=1,["Superscript",this.error("missing",e),Cs(this.parseGroup())];let i=this.peekDefinitions("operator");if(i.length>0){if(i=this.peekDefinitions("postfix"),i.length>0){let[a,l]=i[0];if(this.index+=l,typeof a.parse=="function"){let u=a.parse(this,this.error("missing",e));if(u!==null)return u}let g=this.index;if(this.index=e,this.peekDefinitions("prefix").length===0&&this.peekDefinitions("infix").length===0)return this.index=g,this.error("unexpected-operator",e)}if(i=this.peekDefinitions("prefix"),i.length>0){let a=-1,l=new Set;for(let[g,u]of i){if(a>=0&&!FKe(g))break;let c=nS.get(g.parse)?.build;if(c!==void 0){if(l.has(c))continue;l.add(c)}if(this.index=e+u,typeof g.parse=="function"){let d=g.parse(this,{minPrec:0});if(d!==null)return d}if(a<0&&(a=this.index),g.name)return[g.name,this.parseExpression()??this.error("missing",e)];if(typeof g.parse!="function")break}return this.index=a,this.error("unexpected-operator",e)}if(i=this.peekDefinitions("infix"),i.length>0){let[a,l]=i[0];this.index+=l;let g=a.parse(this,this.error("missing",e),{minPrec:0});if(g!==null)return g;let u=this._tokens[e];return l===1&&u[0]!=="\\"?this.error(["unexpected-token",{str:f1(u)}],e):this.error("unexpected-operator",e)}}let n=this.index,r=RWt(this);if(r!==null)return r;if(r=sCe(this),r!==null)return this.error(["unexpected-symbol",{str:r}],n);let o=this.peek;if(!o)return this.error("syntax-error",e);if(Khn(this))return this.error("unexpected-delimiter",e);if(o[0]!=="\\")return this.nextToken(),this.error(["unexpected-token",{str:f1(o)}],e);let s=this.nextToken();if(this.skipSpaceTokens(),s==="\\end"){let a=this.parseStringGroup();return a===null?this.error("expected-environment-name",e):this.error(["unbalanced-environment",{str:a}],e)}for(;this.match("[");){let a=0;for(;!this.atEnd&&a===0&&this.peek!=="]";)this.peek==="["&&(a+=1),this.peek==="]"&&(a-=1),this.nextToken();this.match("]")}for(;this.match("<{>");){let a=0;for(;!this.atEnd&&a===0&&this.peek!=="<}>";)this.peek==="<{>"&&(a+=1),this.peek==="<}>"&&(a-=1),this.nextToken();this.match("<}>")}return this.error(["unexpected-command",{str:f1(s)}],e)}parsePrimary(e){if(this.atBoundary||this.atTerminator(e))return null;let i=null,n=this.index;if(this._primaryStart=n,this.match("<}>"))return this.error("unexpected-closing-delimiter",n);i??=this.parseNiceSolidus(),i??=this.parseGroup(),(n!==this._juxtaposedOperandStart||!this.atSpacingBeforeSign())&&(i??=this.parseNumber()),i??=this.parseDoubleQuoteString(),i??=this.parseEnclosure(),i??=this.parseEnvironment(e),i===null&&this.matchAll(this._positiveInfinityTokens)&&(i="PositiveInfinity"),i===null&&this.matchAll(this._negativeInfinityTokens)&&(i="NegativeInfinity"),i===null&&this.matchAll(this._notANumberTokens)&&(i="NaN"),i===null&&this.matchAll(this._imaginaryUnitTokens)&&(i="ImaginaryUnit"),i??=this.tryParseBareFunction(e),i??=this.tryParseBareSymbol(),this._splitLetterRun=null,i??=this.tryParseBareRun();let r=i===null?this._splitLetterRun:null,o=!1;if(i===null){let l=this._authoredNothingEnd,g=this.atContentCommand();i=this.parseGenericExpression(e),i!==null&&!g?this._authoredNothingEnd=l:i===null&&(i=this.parseFunction(e)??this.parseSymbol(e)??RWt(this),o=i==="Nothing"&&Whn.test(this.latex(n,this.index).replace(/\s+/g,"")),i==="Nothing"&&!o&&(this._authoredNothingEnd=l))}r!==null&&i!==null&&r.start===n&&this.index<r.start+r.name.length&&this.emitLetterRunSplit(r.name,r.start,[...r.name]),i!==null&&this.emitPrimaryAmbiguity(n);let s=i==="Nothing"&&(o||this._authoredNothingEnd>n&&this._authoredNothingEnd<=this.index);if(s&&(this._authoredNothingEnd=this.index),i!==null&&OI(i)&&!s){if(this.skipSpace(),n!==this._juxtaposedOperandStart){let l=this.index;if(this.skipVisualSpace(),this.index!==l&&this.atDecorationCommand())return this.parsePrimary(e);if(this.index=l,!this.atBoundary&&!this.atTerminator(e)){let g={...e,minPrec:0},u=this.parsePrefixOperator(g)??this.parsePrefixOperatorAfterSpacing(g);if(u!==null)return u}}else this._juxtaposedOperandStart=this.index;return this.parsePrimary(e)}let a=this._scriptBaseStart;if(this._scriptBaseStart=n,i!==null){i=this.decorate(i,n);let l=null,g=this.index;do{if(l=this.parsePostfixOperator(i,e)??this.parseFunctionListArgument(i),l!==null&&i!==null&&this._applicationPolicy?.suffix(i,l),i=l??i,this.index===g&&l!==null){this.index;break}g=this.index}while(l!==null)}if(i!==null){let l=this.parseSupsub(i);l!==null&&this._applicationPolicy?.suffix(i,l),i=l}if(this._scriptBaseStart=a,i!==null&&(i=xhn(i,this)),i!==null&&(i=Bhn(i)),i!==null){let l=this._scriptBaseStart;this._scriptBaseStart=n;let g=!1;do{if(g=!1,i===null)break;let u=null,c=this.index;do{if(u=this.parsePostfixOperator(i,e),u!==null&&this._applicationPolicy?.suffix(i,u),i=u??i,this.index===c&&u!==null){this.index;break}u!==null&&(g=!0),c=this.index}while(u!==null);if(g){let d=this.index,I=this.parseSupsub(i);I!==null&&this._applicationPolicy?.suffix(i,I),i=I,g=this.index!==d&&i!==null}}while(g);this._scriptBaseStart=l}if(i===null&&(i=this.options.parseUnexpectedToken?.(null,this)??null,i===null&&this.peek.startsWith("\\")&&!Wdi.has(this.peek))){if(this.peek==="\\"){let g=this.index;if(this.nextToken(),this.skipVisualSpace(),this.atEnd)return this.emitDiagnostic("recovered",g,this.index,{skipped:this.latex(g,this.index)}),this.decorate(null,n);this.index=g}this.nextToken(),i=this.error("unexpected-command",n);let l=this._scriptBaseStart;this._scriptBaseStart=n,i=this.parseSupsub(i)??i,this._scriptBaseStart=l}return this.decorate(i,n)}emitPrimaryAmbiguity(e){if(this.diagnostics===null||this.options.strict!==!1)return;let i=this._tokens;if(Xhn.has(i[e])){this._emitAmbiguity("ambiguous-lookalike-letter",e,e+1,{letter:i[e]});return}let n=a=>i[a]!==void 0&&/^[a-zA-Z]$/.test(i[a]);if(n(e-1))return;let r=e,o="";for(;n(r);)o+=i[r++];if(o.length<2||o==="log")return;let s="";for(;i[r]!==void 0&&/^[0-9]$/.test(i[r]);)s+=i[r++];if(!(s===""||!this.parenthesisFollows(r))){for(let a=s.length;a>=1;a--)if(EN[o+s.slice(0,a)]!==void 0)return;this._emitAmbiguity("ambiguous-name-digits",e,r,{name:o+s})}}parseNumberTimesList(e,i){let n=this.index;if(this.skipVisualSpace(),this.index===n&&!nIt(e)||!this.atIndexBracket())return this.index=n,null;let r=this.index,o=this.parseEnclosure();if(this.index=r,!XKe(o))return this.index=n,null;let s=this.parseExpression({...i,minPrec:tCe+1});return s===null?(this.index=n,null):Te(e)==="InvisibleOperator"&&!this._applicationPolicy?.has(e)?["InvisibleOperator",...Kt(e),s]:["InvisibleOperator",e,s]}parseFunctionListArgument(e){let i=si(e);if(i===null)return null;let n=this.index;if(this.skipSpace(),!this.atIndexBracket()||!this.isFunctionOperator(i))return this.index=n,null;let r=this.parseEnclosure();return XKe(r)?[i,r]:(this.index=n,null)}atParenthesizedIndexBracket(){let e=this.index;this.skipSpace(),R1[this.peek]&&this.index++;let i=!1;return Lv["("].includes(this.peek)&&(this.index++,this.skipSpace(),i=this.atIndexBracket()),this.index=e,i}atIndexBracket(){let e=this.peek;if(e==="["||e==="\\lbrack")return!0;if(e!=="\\left")return!1;let i=this._tokens[this.index+1];return i==="["||i==="\\lbrack"}parseExpression(e){this.skipSpace();let i=this.index;if(this.atBoundary)return this.index=i,null;let n=this._diagnosticsCheckpoint();e??={minPrec:0},e.minPrec,e.minPrec===void 0&&(e={...e,minPrec:0});let r=this._ownedChain;this._ownedChain=null;let o=this.parsePrefixOperator({...e,minPrec:0});if(o===null&&i!==this._juxtaposedOperandStart&&(o=this.parsePrefixOperatorAfterSpacing({...e,minPrec:0})),o??=this.parsePrimary(e),o!==null){let s=!1;for(;!s&&!this.atTerminator(e);){let a=this.index;if(this._exprSpans!==null&&this.recordSpan(o,i),this.skipSpace(),this._operandDiagnosticCheckpoint=n,this._operandStartIndex=i,this.atBareInWord()){if(e.minPrec>this.bareInPrecedence())break;let d=this.parseBareInOperator(o,e);if(d!==null){o=d;continue}}let l=this.index;if(this.skipDecorationBeforeInfix(),this.atTerminator(e))break;let g=this.index,u=this.parseInfixOperator(o,e);u===null&&g!==l&&this.infixTriedAt(e.minPrec??0)&&(this.index=l);let c=this.diagnostics===null||this.options.strict!==!1||u===null?null:typeof o=="string"?o:Te(o)==="InvisibleOperator"&&bn(o)===2&&Te(We(o,2))==="Delimiter"?si(We(o,1)):null;if(u!==null&&c!==null&&Hhn.has(c)&&this._tokens[g]==="="&&this.tokenDepth(g)===0&&Te(u)==="Equal"&&We(u,1)===o){let d=a;for(;d>i&&this._tokens[d-1]==="<space>";)d-=1;this._emitAmbiguity("ambiguous-constant-name",i,d,{name:c})}if(u===null&&e.minPrec<=tCe&&(u=this.parseNumberTimesList(o,e)),u===null&&e.minPrec<=tCe){let d=this.peekDefinitions("operator");if((d.length===0||d.every(([I])=>FKe(I)))&&!(d.length>0&&(this.textInfixAhead(d)||this.prefixKeywordApplies(d,{...e,minPrec:0})))){let I=this.index,h=this._juxtaposedOperandStart;this._juxtaposedOperandStart=I;let m=this.parseExpression({...e,minPrec:tCe+1});if(this._juxtaposedOperandStart=h,m!==null){if(this.emitJuxtapositionDiagnostic(o,m,i,I),this.emitJuxtapositionAmbiguity(o,m,I),this.diagnostics!==null&&this.options.strict===!1&&Ahn(o,m)){let p=bhn(this._tokens,I);this._emitAmbiguity("ambiguous-group-product",p>=0?p:i,this.index)}Te(o)==="InvisibleOperator"&&!this._applicationPolicy?.has(o)?Te(m)==="InvisibleOperator"&&!this._applicationPolicy?.has(m)?u=["InvisibleOperator",...Kt(o),...Kt(m)]:u=["InvisibleOperator",...Kt(o),m]:Te(m)==="InvisibleOperator"&&!this._applicationPolicy?.has(m)?u=["InvisibleOperator",o,...Kt(m)]:u=["InvisibleOperator",o,m]}else u===null&&(u=this.options.parseUnexpectedToken?.(o,this)??null)}}u!==null?o=u:s=!0}}return this._ownedChain=r,o!==null&&e.minPrec<=l5t&&(o=this._liftRestrictions(o)),this.decorate(o,i)}decorate(e,i){if(e===null)return null;if(this._exprSpans!==null&&this.recordSpan(e,i),this._exprLatex!==null){let[n,r]=this.sourceOffsets(i,this.index),o={start:n,end:r,latex:this.latex(i,this.index)};typeof e=="object"?this._exprLatex.set(e,o):this._primitiveLatex.push({...o,value:e})}return e}recordSpan(e,i){let[n,r]=this.sourceOffsets(i,this.index);typeof e=="object"&&e!==null?this._exprSpans.has(e)||this._exprSpans.set(e,[n,r]):(typeof e=="number"||typeof e=="string")&&this._primitiveSpans.push({value:e,start:n,end:r})}error(e,i){let n;typeof e=="string"?(e.startsWith("'"),n={str:e}):(e[0].startsWith("'"),n=["ErrorCode",{str:e[0]},...e.slice(1)]);let r=this.latex(i,this.index),o=r?["Error",n,["LatexString",{str:r}]]:["Error",n],s=typeof e=="string"&&e==="missing"?this.sourceOffsets(i,i):this.sourceOffsets(i,this.index);return{fn:o,sourceOffsets:s}}emitJuxtapositionDiagnostic(e,i,n,r){if(this.diagnostics===null)return;let o=Te(i);if(o!=="Delimiter"&&o!=="Matrix")return;let s=null,a=n,l,g=si(e);if(g!==null)s=g;else if(Te(e)==="__unit__")s=si(We(e,1)),s!==null&&(l="unit");else if(Te(e)==="InvisibleOperator"){let d=this.trailingLetterRun(r);if(d===null)return;s=d.name,a=d.startToken}if(s===null)return;let u=this.resolveSymbol(s),c=u===void 0?"unknown":u.type.matches("function")?"function":"value";this.emitDiagnostic("juxtaposition-as-multiply",a,this.index,l!==void 0?{name:s,declaredAs:c,lexedAs:l}:{name:s,declaredAs:c})}emitJuxtapositionAmbiguity(e,i,n){if(this.diagnostics===null||this.options.strict!==!1)return;let r=Te(e)==="InvisibleOperator"&&!this._applicationPolicy?.has(e)?Kt(e).at(-1):e;Te(r)==="Negate"&&bn(r)===1&&(r=We(r,1));let o=si(r);if(o===null)return;let s=this._tokens,a=n;for(;a>0&&s[a-1]==="<space>";)a--;let l=a!==n,g=a-1;if(o.length>1&&/^[a-zA-Z]$/.test(s[g]??""))for(;g>0&&/^[a-zA-Z]$/.test(s[g-1]);)g--;if(this.resolveSymbol(o)?.type.matches("function")){let u=Te(i);u!=="Delimiter"&&u!=="Matrix"&&this._emitAmbiguity("ambiguous-function-without-parentheses",g,this.index,{name:o});return}if(l&&/^[0-9]$/.test(s[n]??"")&&$H(s[g])&&!/^[0-9]$/.test(s[g])){let u=g;if(o.length===1)for(;u>0&&/^[a-zA-Z]$/.test(s[u-1]);)u--;let c=this.latex(u,a);if(u<g&&(EN[c]!==void 0||DKe[c]!==void 0))return;this._emitAmbiguity("ambiguous-name-then-number",u,this.index,{name:u<g?c:o});return}if(!l&&o==="PositiveInfinity"&&g===a-1&&s[g]==="∞"&&/^[0-9]$/.test(s[n]??"")){this._emitAmbiguity("ambiguous-name-then-number",g,this.index,{name:o});return}o==="Delta"&&/^\p{L}$/u.test(s[n]??"")&&(!l||!/^\p{L}$/u.test(s[n+1]??""))&&this._emitAmbiguity("ambiguous-delta",g,n+1)}trailingLetterRun(e){let i=e;for(;i>0&&this._tokens[i-1]==="<space>";)i--;let n="";for(;i>0&&/^[a-zA-Z]$/.test(this._tokens[i-1]);)n=this._tokens[i-1]+n,i--;return n.length===0?null:{name:n,startToken:i}}isFunctionOperator(e){return e===null||h5t.has(e)?!1:!!this.resolveSymbol(e)?.type.matches("function")}looksLikePredicate(e){if(e===null||typeof e!="string"||!/^[A-Z]$/.test(e))return!1;let i=this.resolveSymbol(e)?.type;return i!==void 0&&!i.isUnknown&&!i.matches("function")?!1:(this.skipSpace(),this.peek==="("||this.peek==="\\left")}*getDefs(e){if(e==="operator")for(let i=this._dictionary.defs.length-1;i>=0;i--){let n=this._dictionary.defs[i];/^prefix|infix|postfix/.test(n.kind)&&(yield n)}else for(let i=this._dictionary.defs.length-1;i>=0;i--){let n=this._dictionary.defs[i];n.kind===e&&(yield n)}}};




var Ehn=new Set(["InvisibleOperator","Multiply","Divide","Power","Sqrt","Root"]);


