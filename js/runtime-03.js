"use strict";




var R5n=(()=>{try{return typeof process<"u"&&mue!==void 0&&(mue.CE_TYPE_PURITY_GUARD??"")!==""}catch{return!1}})();

var u2i="modified engine state while deriving a type";

var Qqe;




var jZe,$Vt=new WeakMap;




var g4e=new Set;
var t9t=new WeakMap;

var i9t=new WeakMap,n9t=new WeakMap,u4e=new WeakMap,XCe=new WeakMap;





















var c4e={kind:"list",elements:"any"};










var s9t=new WeakMap;





















var d4e=0;





var pRn=new Set(["Negate","Sin","Cos","Tan","Sec","Csc","Cot","Arctan","Sinh","Cosh","Tanh","Exp","Ln","Sqrt","Square","Floor","Ceil","Round","Truncate","Sign"]),fRn=new Set(["Max","Min"]);




var a9t=new WeakMap;
var CRn={Add:"residue",Subtract:"residue",Multiply:"residue",Divide:"residue",Negate:"residue",Square:"residue",Sqrt:"residue",Power:"residue",Root:"residue",Exp:"carrier",Ln:"carrier",Log:"carrier",Exp2:"carrier-power",PlusMinus:"number",Conjugate:"carrier"},ARn={Exp:["Power",t=>t.symbol("ExponentialE")],Exp2:["Power",t=>t.number(2)],Lb:["Log",t=>t.number(2)],Log2:["Log",t=>t.number(2)],Lg:["Log",void 0],Log10:["Log",void 0]};





var iT;
var R2i={kind:"union",types:["number","missing"]};























cZn((t,e,i,n)=>Am(t,e,i,{operator:n}));IZn((t,e,i)=>M2i(t,e,i,Cue(t.engine)));


















var kRn=new Set(["Negate","Add","Subtract","Multiply","Divide","Square","Exp","Power"]),YRn=new Map([["Multiply",["Divide"]],["Divide",["Power"]],["Root",["Power"]]]),VRn=8,u9t=new WeakMap;



var E2i=Symbol.for("@cortex-js/compute-engine:pattern-rule");

var DRn={};

var I9t=new WeakSet,_2i={boolean:t=>P6(Ec(t).type),string:t=>dt(t),number:t=>E(t),symbol:t=>U(t),expression:t=>!0,numeric:t=>{let[e,i]=t.toNumericValue();return i.isSame(1)},integer:t=>t.isInteger,rational:t=>t.isRational,irrational:t=>t.isExtendedReal===!0&&t.isRational===!1,real:t=>t.isExtendedReal,notreal:t=>t.isExtendedReal===!1,complex:t=>Ec(t).matches("complex"),imaginary:t=>Ec(t).matches("imaginary"),positive:t=>t.isPositive,negative:t=>t.isNegative,nonnegative:t=>t.isNonNegative,nonpositive:t=>t.isNonPositive,even:t=>t.isEven,odd:t=>t.isOdd,prime:t=>jVe(t)===!0,composite:t=>K2i(t)===!0,notzero:t=>t.isEqual(0)===!1,notone:t=>t.isEqual(1)===!1,finite:t=>t.isFinite,infinite:t=>t.isFinite===!1,constant:t=>Ud(t)?.isConstant??!1,variable:t=>!(Ud(t)?.isConstant??!Ka(t)),function:t=>{let e=yw(t);return e!==void 0&&"operator"in e},relation:t=>iY(t.operator),equation:t=>t.operator==="Equal",inequality:t=>LD(t.operator),collection:t=>t.isCollection,list:t=>t.operator==="List",set:t=>t.operator==="Set",tuple:t=>t.operator==="Tuple"||t.operator==="Single"||t.operator==="Pair"||t.operator==="Triple",single:t=>t.operator==="Single",pair:t=>t.operator==="Pair",triple:t=>t.operator==="Triple",scalar:t=>!EO(t),tensor:t=>EO(t),vector:t=>EO(t)&&t.rank===1,matrix:t=>EO(t)&&t.rank===2,unit:t=>t.operator==="Unit",dimension:t=>t.operator==="Dimension",angle:t=>t.operator==="Angle",polynomial:t=>t.unknowns.length===1};









var gZ={},rv={};

var p9t=new WeakMap;



var iet=new WeakMap;

var f9t=new WeakMap;
var C9t=new WeakMap;











var tkn=new Set(["ArbitraryConstant","ArbitraryInteger"]);







var vK=new WeakMap,y9t=0;
var q2i=new Set;



var rkn=(()=>{try{return typeof process<"u"&&mue!==void 0&&!1}catch{return!1}})();
















var gkn=Si("real | infinity | nan"),ukn=Si("infinity | nan");










var zft=[{match:["Multiply","_x","__a"],replace:0,id:"solve.linear-monomial",condition:Oo},{match:["Add",["Divide","_a","_x"],"__b"],replace:1/0,id:"solve.reciprocal",useVariations:!0,condition:Oo},{match:["Add",["Multiply","_x","__a"],"__b"],replace:["Divide",["Negate","__b"],"__a"],id:"solve.linear",useVariations:!0,condition:Oo},{match:["Add",["Negate",["Multiply","_x","__a"]],"__b"],replace:["Divide","__b","__a"],id:"solve.linear-negated",useVariations:!0,condition:Oo},{match:["Add",["Multiply","_a",["Power","_x","_n"]],"__b"],replace:["Power",["Divide",["Negate","__b"],"_a"],["Divide",1,"_n"]],id:"solve.power",useVariations:!0,condition:t=>Oo(t)&&!t._n.isSame(0)},{match:["Add",["Multiply","_a",["Power","_x","_n"]],"__b"],replace:["Negate",["Power",["Divide",["Negate","__b"],"_a"],["Divide",1,"_n"]]],id:"solve.power-negative-root",useVariations:!0,condition:t=>Oo(t)&&!t._n.isSame(0)&&((t._n.isEven??!1)||cZi(t._n))},{match:["Add",["Multiply","__a",["Power","_x",2]],["Multiply","__b","_x"]],replace:0,id:"solve.quadratic-no-constant-zero",useVariations:!0,condition:Oo},{match:["Add",["Multiply","__a",["Power","_x",2]],["Multiply","__b","_x"]],replace:["Divide",["Negate","__b"],"__a"],id:"solve.quadratic-no-constant",useVariations:!0,condition:Oo},{match:["Add",["Multiply","__a",["Power","_x",2]],["Multiply","__b","_x"],"__c"],replace:["Divide",["Add",["Negate","__b"],["Sqrt",["Subtract",["Square","__b"],["Multiply",4,"__a","__c"]]]],["Multiply",2,"__a"]],id:"solve.quadratic-formula-positive",useVariations:!0,condition:Oo},{match:["Add",["Multiply","__a",["Power","_x",2]],["Multiply","__b","_x"],"__c"],replace:["Divide",["Subtract",["Negate","__b"],["Sqrt",["Subtract",["Square","__b"],["Multiply",4,"__a","__c"]]]],["Multiply",2,"__a"]],id:"solve.quadratic-formula-negative",useVariations:!0,condition:Oo},{match:["Add",["Power","_a","_x"],"__b"],replace:["If",["Less","__b",0],["Ln",["Negate","__b"],"_a"]],id:"solve.exponential",useVariations:!0,condition:t=>Oo(t)&&AG(t)&&(t._a.isPositive??!1)&&t.__b.isNegative!==void 0},{match:["Add",["Multiply","__a",["Exp",["Multiply","__b","_x"]]],"__c"],replace:["If",["Less",["Divide","__c","__a"],0],["Divide",["Ln",["Negate",["Divide","__c","__a"]]],"__b"]],id:"solve.exponential-natural",useVariations:!0,condition:t=>Oo(t)&&ip(t.__b,"_x")&&!t.__a.isSame(0)&&t.__c.canonical.div(t.__a.canonical).isNegative!==void 0},{match:["Add",["Multiply","__a",["Exp","_x"]],"__c"],replace:["If",["Less",["Divide","__c","__a"],0],["Ln",["Negate",["Divide","__c","__a"]]]],id:"solve.exponential-natural-unit-exponent",useVariations:!0,condition:t=>Oo(t)&&AG(t)&&!t.__a.isSame(0)&&t.__c.canonical.div(t.__a.canonical).isNegative!==void 0&&!t.__a.has("_x")&&!t.__c.has("_x")},{match:["Add",["Exp","_x"],"__c"],replace:["If",["Less","__c",0],["Ln",["Negate","__c"]]],id:"solve.exponential-natural-simple",useVariations:!0,condition:t=>Oo(t)&&AG(t)&&t.__c.isNegative!==void 0},{match:["Add",["Exp",["Multiply","__b","_x"]],"__c"],replace:["If",["Less","__c",0],["Divide",["Ln",["Negate","__c"]],"__b"]],id:"solve.exponential-natural-unit-coefficient",useVariations:!0,condition:t=>Oo(t)&&ip(t.__b,"_x")&&t.__c.isNegative!==void 0},{match:["Add",["Multiply","__a",["Log","_x","__b"]],"__c"],replace:["Power","__b",["Negate",["Divide","__c","__a"]]],id:"solve.logarithm-base",useVariations:!0,condition:t=>(Oo(t)&&!t.__a.isSame(0)&&t.__b.isPositive)??!1},{match:["Multiply","__a",["Log","_x","__b"]],replace:1,id:"solve.logarithm-base-no-constant",useVariations:!0,condition:t=>(Oo(t)&&!t.__a.isSame(0)&&t.__b.isPositive)??!1},{match:["Add",["Abs",["Add",["Multiply","__a","_x"],"__b"]],"__c"],replace:["Divide",["Subtract","__c","__b"],"__a"],id:"solve.absolute-value-positive",condition:t=>Oo(t)&&ip(t.__a,"_x")&&ip(t.__b,"_x")},{match:["Add",["Abs",["Add",["Multiply","__a","_x"],"__b"]],"__c"],replace:["Divide",["Negate",["Add","__b","__c"]],"__a"],id:"solve.absolute-value-negative",condition:t=>Oo(t)&&ip(t.__a,"_x")&&ip(t.__b,"_x")},{match:["Add",["Multiply","_x","__a"],["Multiply","__b",["Sqrt","_x"]],"___c"],replace:["Power",["Divide",["Add",["Negate","__b"],["Sqrt",["Subtract",["Square","__b"],["Multiply",4,"__a","___c"]]]],["Multiply",2,"__a"]],2],id:"solve.quadratic-in-sqrt-positive",useVariations:!0,condition:Oo},{match:["Add",["Multiply","_x","__a"],["Multiply","__b",["Sqrt","_x"]],"___c"],replace:["Power",["Divide",["Subtract",["Negate","__b"],["Sqrt",["Subtract",["Square","__b"],["Multiply",4,"__a","___c"]]]],["Multiply",2,"__a"]],2],id:"solve.quadratic-in-sqrt-negative",useVariations:!0,condition:Oo},{match:["Add",["Multiply","_x","__a"],["Negate",["Multiply","__b",["Sqrt","_x"]]],"___c"],replace:["Power",["Divide",["Add","__b",["Sqrt",["Add",["Square","__b"],["Multiply",4,"__a","___c"]]]],["Multiply",2,"__a"]],2],id:"solve.quadratic-in-sqrt-negated-positive",useVariations:!0,condition:Oo},{match:["Add",["Multiply","_x","__a"],["Negate",["Multiply","__b",["Sqrt","_x"]]],"___c"],replace:["Power",["Divide",["Subtract","__b",["Sqrt",["Add",["Square","__b"],["Multiply",4,"__a","___c"]]]],["Multiply",2,"__a"]],2],id:"solve.quadratic-in-sqrt-negated-negative",useVariations:!0,condition:Oo},{match:["Add",["Multiply","__a",["Sqrt","_x"]],"__b"],replace:["Square",["Divide",["Negate","__b"],"__a"]],id:"solve.radical",useVariations:!0,condition:t=>{if(!Oo(t))return!1;let e=t.__a,i=t.__b;return!e||!i?!1:i.canonical.div(e.canonical).isNonPositive??!0}},{match:["Add",["Multiply","__a",["Ln","_x"]],"__b"],replace:["Exp",["Divide",["Negate","__b"],"__a"]],id:"solve.logarithm-natural-scaled",useVariations:!0,condition:Oo},{match:["Add",["Ln","_x"],"__b"],replace:["Exp",["Negate","__b"]],id:"solve.logarithm-natural",useVariations:!0,condition:Oo},{match:["Add",["Multiply","__a",["Sin","_x"]],"__b"],replace:["If",["LessEqual",["Abs",["Divide",["Negate","__b"],"__a"]],1],["Arcsin",["Divide",["Negate","__b"],"__a"]]],id:"solve.sine",useVariations:!0,condition:t=>Oo(t)&&!t.__a.isSame(0)},{match:["Add",["Multiply","__a",["Sin","_x"]],"__b"],replace:(t,e)=>{let i=t.engine;return w9t(i,i.function("Divide",[i.function("Negate",[e.__b]),e.__a]))},id:"solve.sine-second-branch",useVariations:!0,condition:t=>Oo(t)&&!t.__a.isSame(0)},{match:["Add",["Sin","_x"],"__b"],replace:["If",["LessEqual",["Abs",["Negate","__b"]],1],["Arcsin",["Negate","__b"]]],id:"solve.sine-unit",useVariations:!0,condition:Oo},{match:["Add",["Sin","_x"],"__b"],replace:(t,e)=>{let i=t.engine;return w9t(i,i.function("Negate",[e.__b]))},id:"solve.sine-unit-second-branch",useVariations:!0,condition:Oo},{match:["Add",["Multiply","__a",["Cos","_x"]],"__b"],replace:["If",["LessEqual",["Abs",["Divide",["Negate","__b"],"__a"]],1],["Arccos",["Divide",["Negate","__b"],"__a"]]],id:"solve.cosine",useVariations:!0,condition:t=>Oo(t)&&!t.__a.isSame(0)},{match:["Add",["Multiply","__a",["Cos","_x"]],"__b"],replace:["If",["LessEqual",["Abs",["Divide",["Negate","__b"],"__a"]],1],["Negate",["Arccos",["Divide",["Negate","__b"],"__a"]]]],id:"solve.cosine-negative-branch",useVariations:!0,condition:t=>Oo(t)&&!t.__a.isSame(0)},{match:["Add",["Cos","_x"],"__b"],replace:["If",["LessEqual",["Abs",["Negate","__b"]],1],["Arccos",["Negate","__b"]]],id:"solve.cosine-unit",useVariations:!0,condition:Oo},{match:["Add",["Cos","_x"],"__b"],replace:["If",["LessEqual",["Abs",["Negate","__b"]],1],["Negate",["Arccos",["Negate","__b"]]]],id:"solve.cosine-unit-negative-branch",useVariations:!0,condition:Oo},{match:["Add",["Multiply","__a",["Tan","_x"]],"__b"],replace:["Arctan",["Divide",["Negate","__b"],"__a"]],id:"solve.tangent",useVariations:!0,condition:t=>Oo(t)?!t.__a.isSame(0):!1},{match:["Add",["Tan","_x"],"__b"],replace:["Arctan",["Negate","__b"]],id:"solve.tangent-unit",useVariations:!0,condition:Oo},{match:["Add",["Multiply","__a",["Cot","_x"]],"__b"],replace:["Arccot",["Divide",["Negate","__b"],"__a"]],id:"solve.cotangent",useVariations:!0,condition:t=>Oo(t)?!t.__a.isSame(0):!1},{match:["Add",["Cot","_x"],"__b"],replace:["Arccot",["Negate","__b"]],id:"solve.cotangent-unit",useVariations:!0,condition:Oo},{match:["Add",["Multiply","__a",["Arcsin","_x"]],"__b"],replace:["Sin",["Divide",["Negate","__b"],"__a"]],id:"solve.arcsine",useVariations:!0,condition:t=>Oo(t)&&!t.__a.isSame(0)},{match:["Add",["Arcsin","_x"],"__b"],replace:["Sin",["Negate","__b"]],id:"solve.arcsine-unit",useVariations:!0,condition:Oo},{match:["Add",["Multiply","__a",["Arccos","_x"]],"__b"],replace:["Cos",["Divide",["Negate","__b"],"__a"]],id:"solve.arccosine",useVariations:!0,condition:t=>Oo(t)&&!t.__a.isSame(0)},{match:["Add",["Arccos","_x"],"__b"],replace:["Cos",["Negate","__b"]],id:"solve.arccosine-unit",useVariations:!0,condition:Oo},{match:["Add",["Multiply","__a",["Arctan","_x"]],"__b"],replace:["Tan",["Divide",["Negate","__b"],"__a"]],id:"solve.arctangent",useVariations:!0,condition:t=>Oo(t)&&!t.__a.isSame(0)},{match:["Add",["Arctan","_x"],"__b"],replace:["Tan",["Negate","__b"]],id:"solve.arctangent-unit",useVariations:!0,condition:Oo},{match:["Add",["Multiply","__a",["Sinh","_x"]],"__b"],replace:["Arsinh",["Divide",["Negate","__b"],"__a"]],id:"solve.hyperbolic-sine",useVariations:!0,condition:t=>Oo(t)&&AG(t)&&!t.__a.isSame(0)},{match:["Add",["Sinh","_x"],"__b"],replace:["Arsinh",["Negate","__b"]],id:"solve.hyperbolic-sine-unit",useVariations:!0,condition:t=>Oo(t)&&AG(t)},{match:["Add",["Multiply","__a",["Cosh","_x"]],"__b"],replace:["If",["GreaterEqual",["Divide",["Negate","__b"],"__a"],1],["Arcosh",["Divide",["Negate","__b"],"__a"]]],id:"solve.hyperbolic-cosine",useVariations:!0,condition:t=>Oo(t)&&AG(t)&&!t.__a.isSame(0)},{match:["Add",["Multiply","__a",["Cosh","_x"]],"__b"],replace:["If",["GreaterEqual",["Divide",["Negate","__b"],"__a"],1],["Negate",["Arcosh",["Divide",["Negate","__b"],"__a"]]]],id:"solve.hyperbolic-cosine-negative-branch",useVariations:!0,condition:t=>Oo(t)&&AG(t)&&!t.__a.isSame(0)},{match:["Add",["Cosh","_x"],"__b"],replace:["If",["GreaterEqual",["Negate","__b"],1],["Arcosh",["Negate","__b"]]],id:"solve.hyperbolic-cosine-unit",useVariations:!0,condition:t=>Oo(t)&&AG(t)},{match:["Add",["Cosh","_x"],"__b"],replace:["If",["GreaterEqual",["Negate","__b"],1],["Negate",["Arcosh",["Negate","__b"]]]],id:"solve.hyperbolic-cosine-unit-negative-branch",useVariations:!0,condition:t=>Oo(t)&&AG(t)},{match:["Add",["Multiply","__a",["Tanh","_x"]],"__b"],replace:["If",["Less",["Abs",["Divide",["Negate","__b"],"__a"]],1],["Artanh",["Divide",["Negate","__b"],"__a"]]],id:"solve.hyperbolic-tangent",useVariations:!0,condition:t=>Oo(t)&&AG(t)&&!t.__a.isSame(0)},{match:["Add",["Tanh","_x"],"__b"],replace:["If",["Less",["Abs",["Negate","__b"]],1],["Artanh",["Negate","__b"]]],id:"solve.hyperbolic-tangent-unit",useVariations:!0,condition:t=>Oo(t)&&AG(t)},{match:["Add",["Multiply","__a",["Sin","_x"]],["Multiply","__b",["Cos","_x"]]],replace:["Arctan",["Divide",["Negate","__b"],"__a"]],id:"solve.sine-cosine-linear-combination",useVariations:!0,condition:t=>Oo(t)&&!t.__a.isSame(0)},{match:["Add",["Multiply","__a",["Sin","_x"]],["Multiply","__b",["Cos","_x"]]],replace:(t,e)=>{let i=t.engine;return i.function("Add",[i.function("Arctan",[i.function("Divide",[i.function("Negate",[e.__b]),e.__a])]),Tl(i)])},id:"solve.sine-cosine-linear-combination-second-branch",useVariations:!0,condition:t=>Oo(t)&&!t.__a.isSame(0)}],ckn=new WeakSet(zft.filter(t=>typeof t!="string")),dkn=new Set(zft.map(t=>typeof t=="object"&&"id"in t?t.id:void 0).filter(t=>typeof t=="string")),G9t=new WeakMap;
var hkn=new Set(["solve.quadratic-no-constant-zero","solve.quadratic-no-constant","solve.quadratic-formula-positive","solve.quadratic-formula-negative"]),x9t=new WeakMap;

var aZi=1e3,pkn=1e4,fkn=aZi,Ckn=1e4;









var Gkn=new Set(["Ln","Exp","Sqrt","Sinh","Arsinh","Tanh","Artanh","Arcsin","Arccos","Arctan"]);










var Skn=new Set(["Ln","Log","Exp","Sin","Cos","Tan","Cot","Sec","Csc","Sinh","Cosh","Tanh","Coth","Sech","Csch","Arcsin","Arccos","Arctan","Arccot","Arsinh","Arcosh","Artanh","Sqrt"]);

var Rkn=16;























var zkn=64;




var cet=new Set(["Sin","Cos","Tan","Cot","Sec","Csc"]);



var ZK=!1;














var $kn=[{match:["Add",["Abs","_f"],"__c"],replace:["Add","_f","__c"],condition:({_f:t})=>t.has("_x")&&ip(t,"_x")},{match:["Add",["Abs","_f"],"__c"],replace:["Add",["Negate","_f"],"__c"],condition:({_f:t})=>t.has("_x")&&ip(t,"_x")},{match:["Add",["Abs","_f"],["Negate",["Abs","_g"]]],replace:["Subtract",["Square","_f"],["Square","_g"]],condition:({_f:t,_g:e})=>((t?.has("_x")&&e?.has("_x"))??!1)&&ip(t,"_x")&&ip(e,"_x")},{match:["Add",["Multiply","__a",["Abs","_f"]],["Multiply","__b",["Abs","_g"]]],replace:["Subtract",["Multiply",["Square","__a"],["Square","_f"]],["Multiply",["Square","__b"],["Square","_g"]]],useVariations:!0,condition:({__a:t,__b:e,_f:i,_g:n})=>!t.has("_x")&&!e.has("_x")&&(i?.has("_x")??!1)&&(n?.has("_x")??!1)&&ip(t,"_x")&&ip(e,"_x")&&ip(i,"_x")&&ip(n,"_x")},{match:["Multiply","__a",["Power","_b","_n"]],replace:(t,e)=>e._b,condition:({__a:t,_b:e,_n:i})=>!t.has("_x")&&e.has("_x")&&!i.isSame(0)&&!i.has("_x")},{match:["Multiply","__a",["Sqrt","_b"]],replace:["Multiply",["Square","__a"],"_b"],condition:({_b:t})=>t.has("_x")},{match:["Divide","_a","_b"],replace:(t,e)=>e._a,condition:({_a:t,_b:e})=>t.has("_x")&&!e.isSame(0)},{match:["Multiply","__a","_b"],replace:(t,e)=>e._b,condition:({__a:t,_b:e})=>!t.has("_x")&&e.has("_x")},{match:["Add",["Ln","_a"],["Ln","_b"],"___c"],replace:["Add",["Ln",["Multiply","_a","_b"]],"___c"]},{match:["Multiply",["Exp","_a"],["Exp","_b"],"___c"],replace:["Multiply",["Exp",["Add","_a","_b"]],"___c"]},{match:["Add",["Power","ExponentialE","_f"],["Power","ExponentialE",["Negate","_f"]],"___c"],replace:["Add",["Multiply",2,["Cosh","_f"]],"___c"],condition:({_f:t})=>t.has("_x")},{match:["Add",["Power","ExponentialE","_f"],["Negate",["Power","ExponentialE",["Negate","_f"]]],"___c"],replace:["Add",["Multiply",2,["Sinh","_f"]],"___c"],condition:({_f:t})=>t.has("_x")},{match:["Ln","_a"],replace:["Subtract","_a",1],condition:({_a:t})=>t.has("_x")},{match:["Add",["Sin","_a"],["Cos","_a"]],replace:1,condition:({_a:t})=>t.has("_x")},{match:["Subtract",["Square",["Sin","_a"]],["Square",["Cos","_a"]]],replace:["List",["Subtract",["Sin","_a"],["Divide",["Sqrt",2],2]],["Add",["Sin","_a"],["Divide",["Sqrt",2],2]]],condition:({_a:t})=>t.has("_x")}],qkn=4;










var x$=2e7,TM=class extends Error{constructor(e="Diophantine computation exceeded iteration budget"){super(e),this.name="DiophantineBudgetError"}};

































var het=1e3,AYn=2e5;






















var z9t=["Less","LessEqual","Greater","GreaterEqual"],WYn=new Set(["Less","LessEqual","Greater","GreaterEqual","NotEqual"]);




var uSe=1e6,cSe=1e4,RYn=1e3,kYn=256,WZi=12,YYn=2e5;



















var $L=new Set(["Sin","Cos","Sec","Csc","Haversine"]),qL=new Set(["Tan","Cot"]),YZi=new Set(["Add","Subtract","Negate","Multiply","Divide","Power","Square","Sqrt","Root","Exp","Ln","Log","Lb","Lg","Abs","Sinh","Cosh","Tanh","Coth","Sech","Csch","Arcsin","Arccos","Arctan","Arccot","Arcsec","Arccsc","Arsinh","Arcosh","Artanh","Arcoth","Arsech","Arcsch","BaseForm"]);

























var OYn=new Set(["Add","Subtract","Negate","Multiply","Square","Exp","Sin","Cos","Haversine","Sinh","Cosh"]);














var TZi=new Set(["Sinh","Cosh","Tanh","Coth","Sech","Csch"]);


var qYn=64;






var n3n=new Set(["Add","Subtract","Negate","Multiply","Divide","Sin","Cos","Tan","Cot","Sec","Csc","Exp","Abs","Sinh","Cosh","Tanh","Arctan","Haversine"]),r3n=new Set(["Sqrt","Ln","Arcsin","Arccos"]);







var l3n=new Set(["Less","LessEqual","Greater","GreaterEqual","NotEqual","Element","NotElement"]);






var QZi=12e7,oCt=class extends RangeError{constructor(t){super(`The characteristic ${t} is neither 0 nor a prime number`),this.name="CharacteristicNotPrimeError"}};













var I3n=t=>({one:1n,characteristic:0n,isZero:e=>e===0n,isOne:e=>e===1n,mul:(e,i)=>e*i,mulSub:(e,i,n,r)=>e*i-n*r,neg:e=>-e,reductionFactors:(e,i)=>{let n=sFt(e,i,t);return[i/n,e/n]},normalizer:e=>{let i=0n;for(let n of e)if(i=sFt(i,n,t),i===1n)break;return e[0]<0n&&(i=-i),i===1n?void 0:{div:i}},div:(e,i)=>e/i,bits:e=>4*e.toString(16).length,fromInteger:e=>e,toInteger:e=>e});


var p3n=class{constructor(t,e,i,n,r){this.n=e,this.budget=n,this.deadline=r,this.domain=d3n(t,o=>this.tick(o)),this.compare=i==="lex"?u3n:c3n,this.exact=t===0n}n;budget;deadline;domain;compare;elements=[];exact;operations=0;nextCheck=0;maxBits(t){if(!this.exact)return 0;let e=0;for(let i of t)e=Math.max(e,this.domain.bits(i));return e}productBits(t,e){return this.exact?t+e+1:0}tick(t){if(this.operations+=t,!(t>=0&&t<1/0)||this.operations>this.budget)throw new Bn({cause:"iteration-limit-exceeded",message:`Gröbner basis: more than ${this.budget} term operations`});this.operations>=this.nextCheck&&(this.nextCheck=this.operations+4096,Ht(this.deadline))}fromMPoly(t,e){let i=t.vars.map(o=>{let s=e.indexOf(o);if(s<0)throw new RangeError(`The variable "${o}" is not in the variable list`);return s}),n=[];for(let[o,s]of t.terms){let a=this.domain.fromInteger(s);if(this.domain.isZero(a))continue;let l=new Array(this.n+1).fill(0);uu.exp(o).forEach((g,u)=>{l[i[u]+1]+=g,l[0]+=g}),n.push([l,a])}n.sort((o,s)=>this.compare(s[0],o[0]));let r=n.map(o=>o[1]);return{mons:n.map(o=>o[0]),coefs:r,bits:this.maxBits(r)}}toMPoly(t,e){let i=new uu([...e]);for(let n=0;n<t.mons.length;n++)i.terms.set(uu.key(t.mons[n].slice(1)),this.domain.toInteger(t.coefs[n]));return i}mapCounted(t,e,i){let n=new Array(t.length);for(let r=0;r<t.length;r++)(r&63)===0&&this.tick(Math.min(64,t.length-r)*e),n[r]=i(t[r]);return n}normalize(t){let{domain:e}=this,i=e.normalizer(t.coefs);if(i===void 0)return{mons:t.mons,coefs:t.coefs,bits:this.maxBits(t.coefs)};let{mul:n,div:r}=i,o=n!==void 0?this.mapCounted(t.coefs,gO(0,t.bits),s=>e.mul(s,n)):this.mapCounted(t.coefs,gO(e.bits(r),t.bits),s=>e.div(s,r));return{mons:t.mons,coefs:o,bits:this.maxBits(o)}}combine(t,e,i,n,r,o,s,a){let{domain:l,compare:g}=this,u=l.isOne(r),c=a.mons,d=a.coefs,I=[],h=[],m=n,p=1,f=p<c.length?bee(s,c[p]):void 0,C=l.bits(r),A=l.bits(o),b=u?1:gO(C,i),v=gO(A,a.bits),G=0,w=0;for(;m<t.length&&f!==void 0;){(++w&63)===0&&(this.tick(G),G=0);let N=g(t[m],f);if(N>0)I.push(t[m]),h.push(u?e[m]:l.mul(r,e[m])),m+=1,G+=b;else if(N<0)I.push(f),h.push(l.neg(l.mul(o,d[p]))),p+=1,f=p<c.length?bee(s,c[p]):void 0,G+=v;else{let S=l.mulSub(r,e[m],o,d[p]);l.isZero(S)||(I.push(f),h.push(S)),m+=1,p+=1,f=p<c.length?bee(s,c[p]):void 0,G+=b+v}}this.tick(G);for(let N=0;m<t.length;m++,N++)(N&63)===0&&this.tick(Math.min(64,t.length-m)*b),I.push(t[m]),h.push(u?e[m]:l.mul(r,e[m]));for(let N=0;p<c.length;p++,N++)(N&63)===0&&this.tick(Math.min(64,c.length-p)*v),I.push(bee(s,c[p])),h.push(l.neg(l.mul(o,d[p])));let x=Math.max(this.productBits(u?0:C,i),this.productBits(A,a.bits));return{mons:I,coefs:h,bits:x}}reducer(t,e){let i=rFt(t);for(let n of e)if((n.support&~i)===0&&yee(n.lead,t))return n}normalForm(t,e){let{domain:i}=this,n=t.mons,r=t.coefs,o=t.bits,s=0,a=[],l=[],g=0,u=1+Math.floor(e.length/16),c=0;for(;s<n.length;){let d=n[s],I=this.reducer(d,e);if(I===void 0){(++c&63)===0&&this.tick(64*u),a.push(d),l.push(r[s]),g=Math.max(g,o),s+=1;continue}let[h,m]=i.reductionFactors(r[s],I.poly.coefs[0]);if(!i.isOne(h)&&l.length>0){let f=i.bits(h);l=this.mapCounted(l,gO(f,g),C=>i.mul(h,C)),g=this.productBits(f,g)}let p=p4e(d,I.lead);({mons:n,coefs:r,bits:o}=this.combine(n,r,o,s+1,h,m,p,I.poly)),s=0}return this.tick((c&63)*u),{mons:a,coefs:l,bits:g}}sPolynomial(t){let e=this.elements[t.i],i=this.elements[t.j],[n,r]=this.domain.reductionFactors(e.poly.coefs[0],i.poly.coefs[0]),o=p4e(t.lcm,e.lead);this.tick(e.poly.mons.length);let s=e.poly.mons.map(a=>bee(o,a));return this.combine(s,e.poly.coefs,e.poly.bits,1,n,r,p4e(t.lcm,i.lead),i.poly)}basis(t){let{compare:e,elements:i}=this,n=[],r=[],o=()=>[{mons:[new Array(this.n+1).fill(0)],coefs:[this.domain.one],bits:0}],s=g=>{let u=g.mons[0],c=i.length;i.push({poly:g,lead:u,support:rFt(u)});let d=n.map(h=>({g:h,lcm:f4e(i[h].lead,u)})),I=[];for(let h=0;h<d.length;h++){let m=d[h],p=iFt(i[m.g].lead,u),f=!1;if(!p){for(let C=h+1;C<d.length&&!f;C++)f=yee(d[C].lcm,m.lcm);for(let C=0;C<I.length&&!f;C++)f=yee(I[C].lcm,m.lcm)}f||I.push(m)}this.tick(d.length+r.length),r=r.filter(h=>!yee(u,h.lcm)||nFt(f4e(i[h.i].lead,u),h.lcm)||nFt(f4e(i[h.j].lead,u),h.lcm));for(let h of I)iFt(i[h.g].lead,u)||r.push({i:h.g,j:c,lcm:h.lcm});n=n.filter(h=>!yee(u,i[h].lead)),n.push(c)},a=t.filter(g=>g.mons.length>0).sort((g,u)=>e(g.mons[0],u.mons[0]));for(let g of a){let u=this.normalForm(g,n.map(c=>i[c]));if(u.mons.length!==0){if(u.mons[0][0]===0)return o();s(this.normalize(u))}}for(;r.length>0;){let g=0;for(let d=1;d<r.length;d++)e(r[d].lcm,r[g].lcm)<0&&(g=d);let u=r[g];r[g]=r[r.length-1],r.pop(),this.tick(r.length+1);let c=this.normalForm(this.sPolynomial(u),n.map(d=>i[d]));if(c.mons.length!==0){if(c.mons[0][0]===0)return o();s(this.normalize(c))}}let l=n.map(g=>i[g]);return l.map((g,u)=>this.normalize(this.normalForm(g.poly,l.filter((c,d)=>d!==u)))).sort((g,u)=>e(u.mons[0],g.mons[0]))}},sCt=4e8,f3n=2e3;
var C3n=class{constructor(t,e,i={}){this.vars=e,this.ring=new v3n(t,e,i)}vars;ring;get dimension(){return this.ring.dimension}lexBasis(){return A3n(this.ring,this.vars)}minimalPolynomial(t){let{ring:e}=this;if(e.isUnit)return[1n];let i=new nwi(e),n=e.normalForm(new Array(e.n).fill(0));for(;;){let r=i.add(n);if(r!==void 0)return $5(r);n=e.multiply(t,n)}}};

var y3n=class{constructor(t){this.options=t,this.budget=t.budget??sCt}options;operations=0;nextCheck=0;budget;tick(t){if(this.operations+=t,this.operations>this.budget)throw new Bn({cause:"iteration-limit-exceeded",message:`Square-free part: more than ${this.budget} operations`});this.operations>=this.nextCheck&&(this.nextCheck=this.operations+4096,Ht(this.options.deadline))}};








var v3n=class{constructor(t,e,i){if(this.options=i,this.n=e.length,this.budget=i.budget??sCt,this.basis=t.map(o=>iwi(o,e,twi)).filter(o=>o.mons.length>0),this.isUnit=this.basis.some(o=>Zet(o.mons[0])===0),this.isUnit)return;if(!qZi(t,e))throw new RangeError("The ideal is not zero-dimensional");let n=this.basis.map(o=>o.mons[0]),r=[new Array(this.n).fill(0)];for(;r.length>0;){let o=r.pop(),s=o.join(",");if(!this.standardIndex.has(s)&&!n.some(a=>dSe(a,o))){this.standardIndex.set(s,this.standard.length),this.standard.push(o),this.standard.length>f3n&&this.spend(),this.tick(this.n);for(let a=0;a<this.n;a++){let l=o.slice();l[a]+=1,r.push(l)}}}}options;n;isUnit;standard=[];standardIndex=new Map;basis;memo=new Map;operations=0;nextCheck=0;budget;get dimension(){return this.standard.length}spend(){throw new Bn({cause:"iteration-limit-exceeded",message:`FGLM: more than ${this.budget} operations`})}tick(t){this.operations+=t,this.operations>this.budget&&this.spend(),this.operations>=this.nextCheck&&(this.nextCheck=this.operations+4096,Ht(this.options.deadline))}normalForm(t){let e=t.join(","),i=this.memo.get(e);if(i!==void 0)return i;let n=this.dimension,r,o=this.standardIndex.get(e);if(o!==void 0){let s=new Array(n).fill(0n);s[o]=1n,r={num:s,den:1n,bits:4}}else{let s=this.basis.find(g=>dSe(g.mons[0],t)),a=t.map((g,u)=>g-s.mons[0][u]),l=new lFt(n,this);for(let g=1;g<s.mons.length;g++)l.add(-s.coefs[g],this.normalForm(a.map((u,c)=>u+s.mons[g][c])));r=l.result(s.coefs[0])}return this.memo.set(e,r),r}multiply(t,e){let i=new lFt(this.dimension,this);for(let n=0;n<e.num.length;n++){if(e.num[n]===0n)continue;let r=this.standard[n].slice();r[t]+=1,i.add(e.num[n],this.normalForm(r))}return i.result(e.den)}},lFt=class{constructor(t,e){this.ring=e,this.num=new Array(t).fill(0n)}ring;num;den=1n;bits=0;add(t,e){let i=YP(this.den,e.den),n=e.den/i,r=this.den/i*t,o=Up([r]);if(this.ring.tick(e.num.length*(Cx(o,e.bits)+Cx(Up([n]),this.bits))),this.bits=Math.max(this.bits+Up([n]),o+e.bits)+1,n!==1n)for(let s=0;s<this.num.length;s++)this.num[s]*=n;for(let s=0;s<this.num.length;s++)this.num[s]+=r*e.num[s];this.den*=n}result(t){let e=this.num,i=this.den*t;i<0n&&(e=e.map(r=>-r),i=-i);let n=i;for(let r of e){if(n===1n)break;n=YP(n,r)}return n!==1n&&(e=e.map(r=>r/n),i/=n),this.ring.tick(e.length*Cx(this.bits,this.bits)),{num:e,den:i,bits:Math.max(Up(e),Up([i]))}}},nwi=class{constructor(t){this.ring=t}ring;rows=[];count=0;add(t){let e=this.count,i=t.num.slice(),n=new Array(e+1).fill(0n);n[e]=t.den;let r=t.bits;for(let s of this.rows){let a=i[s.pivot];if(a===0n)continue;let l=s.row[s.pivot],g=YP(l,a),u=l/g,c=a/g;this.ring.tick((i.length+n.length)*(Cx(Up([u]),r)+Cx(Up([c]),s.bits)+Cx(r,r))),i=i.map((I,h)=>u*I-c*s.row[h]),n=n.map((I,h)=>u*I-(h<s.comb.length?c*s.comb[h]:0n));let d=0n;for(let I of i)if((d=YP(d,I))===1n)break;if(d!==1n){for(let I of n)if((d=YP(d,I))===1n)break}d>1n&&(i=i.map(I=>I/d),n=n.map(I=>I/d)),r=Math.max(Up(i),Up(n))}let o=i.findIndex(s=>s!==0n);if(o<0)return n;this.rows.push({row:i,pivot:o,comb:n,bits:r}),this.count+=1}};




var N3n=QZi/4,gFt=sCt/2,aCt=1e-9,rwi=1e-5,wet=2**-50;






































var U3n=["Less","LessEqual","Greater","GreaterEqual"];











var pFt=new Set(["Equal","Less","LessEqual","Greater","GreaterEqual"]);













var bFt=new WeakMap,FP=[];





var dVn=["Sin","Cos","Tan","Csc","Sec","Cot"];
var IVn=new Set(["Sinh","Tanh","Coth","Csch","Cosh","Sech","Arcsin","Arctan","Arccsc","Arsinh","Artanh","Arcsch","SinIntegral","SinhIntegral","Erf","Erfi","FresnelS","FresnelC"]);


var Cwi=new Set(["Hold","Annotated","Sum","Product"]);
var ewe=[];




var hVn=1e3;
var yFt=new WeakMap;

var pVn=class{constructor(t,e){this.options=t,this.context=e}options;context;byNode=new Map;byDigest=new Map;get(t){let e=this.byNode.get(t);if(e!==void 0)return e;let i=this.byDigest.get(t.digest);if(i!==void 0)for(let{expr:n,result:r}of i){if(n.isCanonical!==t.isCanonical||n.isStructural!==t.isStructural||!n.isSame(t)||!wwi(n,t))continue;let o=r.length===1?[{value:t,because:"initial"}]:r;return this.byNode.set(t,o),o}}set(t,e){this.byNode.set(t,e);let i=t.digest,n=this.byDigest.get(i);n===void 0?this.byDigest.set(i,[{expr:t,result:e}]):n.push({expr:t,result:e})}};
var Toe;








var bVn=["Sum","Product","D","Integrate"];










var mSe=new Set;








var SVn=new Set(["initial","simplified operands"]),ket;
































var SFt=1e3;


var WFt=1e3;











var $Vn=Si("tensor<number>");


var RFt=new Set(["Abs","Sqrt","Root","Power","Divide","Negate","Add","Subtract","Multiply","Sin","Cos","Sinh","Cosh","Exp","Erf","Erfc","Arctan","Ln","Log"]),v4e=0,Fet;
var i9n=0;
var Z4e=!1,w4e,I_,KCe=0,Fwi=new WeakMap;
var YFt=(()=>{if(typeof process>"u")return!1;let t=mue?.CE_EFFECTS_PARANOID;return t!==void 0&&t!=="0"})(),VFt=(()=>{if(typeof process>"u")return!1;let t=mue?.CE_TYPE_PARANOID;return t!==void 0&&t!=="0"})(),G4e=!1,x4e=!1;


var Det=new WeakMap,pne=0;

var FFt=new WeakMap,DFt=new WeakMap;
var Us=class Vc extends Ss{_kind="function";_operator;_opsStorage;_numericStore;_numericStoreFloats;_derivedArray;_derivedArrayIsMachine;_derivedArrayFloats;_literalData;_valueData;get _ops(){if(this._opsStorage!==void 0)return this._opsStorage;let e=this._numericStore,i=new Array(e.length),n=this._numericStoreFloats;for(let r=0;r<e.length;r++)i[r]=oge(this.engine,e[r],n);return this._opsStorage=i,i}#e;get _def(){return this.#e}set _def(e){this.#e=e}#t;get _localScope(){return this.#t}set _localScope(e){this.#t=e}_isStructural;_hash;_digest;_declinedByHandler=!1;#i=void 0;get _resolvedOverload(){return this.#i}set _resolvedOverload(e){this.#i=e}_refusedOps=void 0;_recheckedCall(){let e=this._refusedOps;if(e===void 0)return;let i=Il(this,()=>this.engine.function(this._operator,this._writtenOperands(e)));return i.isSame(this)?void 0:i}#n=void 0;get _calleeStamp(){return this.#n}set _calleeStamp(e){this.#n=e}_stampCallee(e,i,n,r){if(this._calleeStamp!==void 0||this.engine._recursionKnots.has(this._operator))return;let o=n??W4e(this._def);if(o===void 0)return;this._calleeStamp={half:o,version:o._writeVersion,written:e},n!==void 0&&(this._calleeStamp.receiver=n),r?.operator!==void 0&&(this._calleeStamp.operator=r.operator),this._calleeStamp.scope=r?.scope??this.engine.context.lexicalScope;let s=this._ops;if(i!==void 0&&!HDt(i,s)){this._calleeStamp.ops=i;let a=r?.filled;a!==void 0&&a.length>i.length&&(this._calleeStamp.filled=a)}}_writtenOperands(e){let i=this._calleeStamp?.written;if(i===void 0)return e;let n=this.engine;return i.map(({name:r,slot:o})=>{let s=e[o];return r===void 0?s:n._fn("NamedArgument",[n.string(r),s],{canonical:!1})})}_reboxedForCallee(){let e=this._calleeStamp;if(e===void 0)return;let i=e.receiver??W4e(this._def);if(i===void 0||i===e.half&&i._writeVersion===e.version)return;let n=e.rechecked;if(n!==void 0&&n.half===i&&n.version===i._writeVersion)return n.call;if(km(this.engine,this._operator,this._def??void 0)!==this._def)return;let r=this.engine._inScope(e.scope,()=>Il(this,()=>this.engine.function(e.operator??this._operator,this._writtenOperands(e.ops??this._ops)))),o=i._writeVersion;if(!(!(r instanceof Vc)||r._def!==this._def)){if((e.ops===void 0||e.filled!==void 0&&HDt(e.filled,this._ops))&&r.isSame(this)){e.half=i,e.version=o,e.rechecked=void 0;return}return e.rechecked={half:i,version:o,call:r},r}}#r=void 0;get _forwardRebox(){return this.#r}set _forwardRebox(e){this.#r=e}_reboxedForForwardCallee(){if(this._def||this._freeHeadScope===void 0)return;let e=UNe(this._operator,this._freeHeadScope);if(!(e!==void 0&&cz(e)&&("value"in e?e.value.inferredType:e.operator.inferredSignature)))return this._reboxedForFreeHead()}_refusedCallInOperands;_holdsRefusedCall(){if(this._refusedCallInOperands!==void 0)return this._refusedCallInOperands;let e=!1,i=[...this._ops];for(;!e&&i.length>0;){let n=i.pop();n.isValid||!(n instanceof Vc)||n._operator!=="Error"&&(n._refusedOps!==void 0?e=!0:i.push(...n._ops))}return this._refusedCallInOperands=e,e}_holdsRefusedOperand(e,i){let n=e[i];return n===this._ops[i]&&n instanceof Vc&&(n._refusedOps!==void 0||n._holdsRefusedCall())}_recheckedTree(){if(this._refusedOps!==void 0)return this._recheckedCall()??this;if(this.isValid||!this._holdsRefusedCall())return this;let e=!1,i=this._ops.map(n=>{if(!(n instanceof Vc))return n;let r=n._recheckedTree();return r!==n&&(e=!0),r});return e?this.engine.function(this._operator,i):this}_isValid;_value={value:null,generation:-1};_valueN={value:null,generation:-1};_eagerSource={value:null,generation:-1};_transitivelyPure={generation:-1,world:-1,value:!1};_sgn={value:null,generation:-1};_type={value:null,generation:-1};_isFinite={value:null,generation:-1};_effects={value:null,generation:-1};_effectsInFlight=!1;#o=void 0;get _effectsScope(){return this.#o}set _effectsScope(e){this.#o=e}_effectsStaticView=!1;#s=void 0;get _effectsDeps(){return this.#s}set _effectsDeps(e){this.#s=e}_lazyValueInFlight=!1;_sharedEvaluationMark=0;_structureHash=void 0;_lazyValueEpoch=-1;_lazyValueFactsHidden=!1;#a=void 0;get _lazyValueScope(){return this.#a}set _lazyValueScope(e){this.#a=e}_lazyValuePending=void 0;_lazyValuePendingOptions;_lazyValuePendingGeneration;_lazyValuePendingEpoch;_facetMemo=void 0;_typeGeneration=-1;_typeEpoch=-1;_literalListTree;#l;get _freeHeadScope(){return this.#l}set _freeHeadScope(e){this.#l=e}#g;get _freeHeadEnv(){return this.#g}set _freeHeadEnv(e){this.#g=e}_resolvedDefinition(){if(this._def)return this._def;if(this._freeHeadScope!==void 0)return UNe(this._operator,this._freeHeadScope)}_boxedForFreeHead(e){let i=this.engine;return jO(i,this._operator,e,()=>i._callBoundTo(this._operator,this.ops,e))}_freeHeadReboxing;_reboxedForFreeHead(){if(this._freeHeadReboxing===!0)return;let e=this.engine,i=fmt(this._operator,this._freeHeadScope),n=i?.def,r=W4e(n);if(n===void 0||r===void 0||!aI(n))return;let o=i.scope,s=XVt(this._ops),a=e._typeCacheGeneration(),l=e._definitionVersion,g=this._forwardRebox;if(g!==void 0&&g.half===r&&g.version===r._writeVersion&&g.scope===o&&g.unitCounter===s&&vS(g.unitReads)&&g.typeGeneration===a&&g.definitionVersion===l)return EZ(g.unitReads),g.call;this._freeHeadReboxing=!0;let u,c;gx();try{u=this._boxedForFreeHead(n)}finally{this._freeHeadReboxing=!1,c=gw()}let d=c?.filter(([I])=>OWn(I.deref()));if(!(u===this||!u.isCanonical||u instanceof Vc&&u._operator===this._operator&&!u._def))return this._forwardRebox={half:r,version:r._writeVersion,call:u,scope:o,unitCounter:XVt(this._ops),unitReads:d?.length===0?void 0:d,typeGeneration:e._typeCacheGeneration(),definitionVersion:e._definitionVersion},u}constructor(e,i,n,r){super(e,r?.metadata),this._operator=i;let o=r?.numericStore;if(o!==void 0){if(i!=="List")throw new Error(`A numeric store is only valid on a "List", not on "${i}"`);if(n!==void 0)throw new Error("A numeric store replaces the operands: pass one of the two");if(!Object.isFrozen(o))throw new Error("A numeric store must be frozen")}else if(n===void 0)throw new Error(`"${i}" has neither operands nor a numeric store`);if(this._numericStore=o,this._numericStoreFloats=o!==void 0&&!!r?.numericStoreFloats,this._opsStorage=n,this._localScope=r?.scope,r?.scope!==void 0&&T2n(r.scope),this._isStructural=r?.structural??!1,r?.canonical||this._isStructural){if(this._bind(),this._def===void 0&&r?.canonical===!0&&r.freeHead!==void 0){this._freeHeadScope=r.freeHead,Qvi(e,this._operator);let a=e._boxingState.unitEnvironment();a!==void 0&&(this._freeHeadEnv=a)}if(n!==void 0&&r?.canonical===!0){let a=FFn(e,this._def,n);a!==n&&(this._opsStorage=a)}let s=this._def;s&&"operator"in s&&s.operator.arithmetic&&vfn(e,s.operator),s&&"operator"in s&&s.operator.collection?.callsCallbackOnRead===!0&&J2n(this,e._evalContextStack)}else{this._def=null;let s=QYe(e,i);if(s!==void 0)for(let a of s)yfn(e,a)}}get hash(){if(this._hash!==void 0)return this._hash;if(this._operator==="Range"){let n=J8e(this);if(n!==void 0){let r=0;for(let o=0,s=n.start;o<n.count;o++,s+=n.step)r=wee(r,OZ(`${s}:0`));return this._hash=r^OZ("List")|0,this._hash}}let e=0,i=this._numericStore;if(i!==void 0)for(let n of i)e=wee(e,this.engine.number(n).hash);else if(lk(this._operator,this._ops))for(let n of this._ops){let r=n.hash;r=Math.imul(r^r>>>16,73244475),r=Math.imul(r^r>>>16,73244475),e=e+(r^r>>>16)|0}else for(let n of this._ops)e=wee(e,n.hash);return e=e^OZ(this._operator)|0,this._hash=e,e}get digest(){if(this._digest!==void 0)return this._digest;let e=this._numericStore,i=e!==void 0?Array.from(e,r=>this.engine.number(r).digest):this._ops.map(r=>r.digest),n=$D(`F${this._operator}${i.join("")}`);return e===void 0&&this._ops.some(r=>hpt(r))?lVe(this):this._digest=n,n}_infer(e,i){let n=this.operatorDefinition;if(this.engine._resolveOnlyDepth>0)return!1;let r=n?.inferOperandTypes;if(r!==void 0&&(i??"narrow")==="narrow"&&this.engine._withoutFacts(()=>{let s=sDt(e());if(s===void 0)return!1;let a=r(this._ops,s);if(a===void 0)return!1;let l=!1;return a.forEach((g,u)=>{let c=this._ops[u];g===void 0||c===void 0||(typeof g=="object"&&"replace"in g?c._infer(()=>g.replace,"replace")&&(l=!0):c._infer(()=>g)&&(l=!0))}),l}))return!0;let o=(()=>{if(n!==void 0)return n.signature.type;let s=this.valueDefinition;if(s===void 0)return;let a=s.type.type;return EI(a)?s.value?.type.type??a:a})();if(r===void 0&&(i??"narrow")==="narrow"&&o!==void 0&&Ixe(o)){let s=o.result;if(typeof s!="string"&&s.kind==="variable"&&this.engine._withoutFacts(()=>{let a=sDt(e());if(a===void 0)return!1;let l=!1;return this._ops.forEach((g,u)=>{let c=U6(o,u);c===void 0||typeof c=="string"||c.kind!=="variable"||c.name!==s.name||g._infer(()=>a)&&(l=!0)}),l}))return!0}return!n||!n.inferredSignature?!1:this.engine._withoutFacts(()=>this._inferWithoutFacts(n,e(),i))}_inferWithoutFacts(e,i,n){let r=e.signature;if(e.signature.is("function")){let o=new ye({kind:"signature",result:i},this.engine._typeResolver);e._setSignature(()=>o)}else if(Ixe(e.signature.type)){let o=e.signature.type;if(n!=="narrow"&&ie(o.result,i)||n!=="narrow"&&o.result!=="unknown"&&o.typeParams===void 0&&!yn(o.result,i))return!0;let s={kind:"signature",args:o.args,optArgs:o.optArgs,variadicArg:o.variadicArg,variadicMin:o.variadicMin,result:n==="narrow"?dA(o.result,i):sn(o.result,i)};o.effects!==void 0&&(s.effects=o.effects),o.typeParams!==void 0&&(s.typeParams=o.typeParams);let a=new ye(s,this.engine._typeResolver);e._setSignature(()=>a)}return e._resyncEffects(),this.engine._noteStateEvent({kind:"inference",...W9(this.engine,e)?{scratch:!0}:{}}),this._def&&r!==e.signature&&r.toString()!==e.signature.toString()&&this.engine._noteInferenceWrite({name:this._operator,binding:this._def,target:e,from:r,to:e.signature,kind:"inferred"}),!0}_bind(){let e=this.engine._qualifiedHead,i=this._localScope??this.engine.context.lexicalScope;if(this._def=e!==void 0&&e.name===this._operator?e.definition:xA(this._operator,i,this.engine),!this._isStructural&&$fn(this.engine,this._operator,this._def,i,aI)&&oZe(this),this._def!==void 0&&!H3e(this._def)){for(let n=this._localScope??this.engine.context.lexicalScope;n;n=n.parent)if(n.bindings.get(this._operator)===this._def){dK(this._def,n);break}}}_reset(){}get value(){}get isCanonical(){return(this._def!==void 0&&this._def!==null||this._freeHeadScope!==void 0)&&!this._isStructural}_effectsOf(){if(this._numericStore!==void 0||this._operator!=="Error"&&this._isValueData())return;let e=this.engine._callableVersion,i=this.engine.context?.lexicalScope;if(!Zu("effects")&&this._effects.generation===e&&this._effects.value!==null&&(this._effectsScope===i||Uhi(this._effectsScope,i))&&this._effectsStaticView===tA(this.engine)&&(this._effectsDeps===void 0||pCi(this.engine,this._effectsDeps))){if(this._effectsScope=i,No&&Uo("effects","hit"),this._effectsDeps!==void 0&&Amt(this._effectsDeps),YFt&&!x4e){x4e=!0;try{let o=J6e(this);if(!N4e(this._effects.value,o))throw new Error(`CE_EFFECTS_PARANOID: stale effects served for "${this._operator}": cached ${JSON.stringify(this._effects.value)} vs fresh ${JSON.stringify(o)}`)}finally{x4e=!1}}return this._effects.value}if(this._effectsInFlight)return No&&Uo("effects","declineCycle"),v4e+=1,QS(),"any";this._effectsInFlight=!0;let n=v4e;hCi();let r;try{let o=this._effects.value,s;try{s=J6e(this)}finally{r=mCi()}return i9n+=1,v4e===n?(No&&(Uo("effects",o===null?"missCold":this._effects.generation!==e?"missGeneration":"missScope"),o!==null&&this._effects.generation!==e&&N4e(o,s)&&Uo("effects","missGenerationWasted")),this._effects.generation=e,this._effects.value=s,this._effectsScope=i,this._effectsStaticView=tA(this.engine),this._effectsDeps=r):No&&Uo("effects","declineStore"),s}finally{this._effectsInFlight=!1}}get isPure(){return cL(this._effectsOf())}get effects(){return CCi(this._effectsOf())}get isConstant(){return this._isConstantIn(new Set)}_isConstantIn(e){if(e.has(this))return!0;let i=this._numericStore!==void 0?this.isPure:this._ops.every(n=>n instanceof Vc?n._isConstantIn(e):n.isConstant)&&this.isPure;return i&&e.add(this),i}get json(){let e=this.structural,i=y(e)?e.ops:this._ops,n=this._operator==="Program"?Ryn(this).map((s,a)=>({source:s,op:i[a]})).sort((s,a)=>s.source-a.source).map(s=>s.op):i,r=this._serializationScope();if(this._operator==="Function")return[this._operator,...yL(r,()=>n.map((s,a)=>a>0&&Yx(s)&&y(s)?s.op1.json:s.json))];let o=r===void 0?n.map(s=>s.json):yL(r,()=>n.map(s=>s.json));return kQ(this.engine,this._operator,this._def,aI)?["Apply",["Module",this._operator],...o]:[this._operator,...o]}get operator(){return this._operator}get ops(){return this._ops}get nops(){return this._numericStore?.length??this._ops.length}get array(){if(this._numericStore!==void 0)return this._numericStore;if(this._operator!=="List")return;if(this._derivedArray!==void 0)return this._derivedArray??void 0;let e=this._ops,i=new Array(e.length),n=!0;for(let o=0;o<e.length;o++){let s=jD(e[o]);if(s===void 0){this._derivedArray=null,this._derivedArrayIsMachine=!1,this._derivedArrayFloats=null;return}n&&g$(e[o],s)&&(n=!1),i[o]=s===0?0:s}this._derivedArray=Object.freeze(i);let r=n?nmi(e,i):void 0;return this._derivedArrayFloats=r===void 0?null:r==="float",this._derivedArrayIsMachine=r==="exact",this._derivedArray}get isMachineNumeric(){return this._numericStore!==void 0?!this._numericStoreFloats:this._operator!=="List"?!1:(this._derivedArrayIsMachine===void 0&&this.array,this._derivedArrayIsMachine)}get _machineFloats(){if(this._numericStore!==void 0)return this._numericStoreFloats;if(this._operator==="List")return this._derivedArrayFloats===void 0&&this.array,this._derivedArrayFloats??void 0}get op1(){return this._ops[0]??this.engine.Nothing}get op2(){return this._ops[1]??this.engine.Nothing}get op3(){return this._ops[2]??this.engine.Nothing}get isScoped(){return this._localScope!==void 0}get localScope(){return this._localScope}get isValid(){if(this._isValid!==void 0)return this._isValid;let e=[{node:this,index:0}];for(;e.length>0;){let i=e[e.length-1],n=i.node;if(n._isValid!==void 0){e.pop();continue}if(n._operator==="Error"){n._isValid=!1,e.pop();continue}if(n._numericStore!==void 0){n._isValid=!0,e.pop();continue}let r=!1;for(;i.index<n._ops.length;){let o=n._ops[i.index];if(o instanceof Vc&&o._isValid===void 0){e.push({node:o,index:0}),r=!0;break}if(!o?.isValid){n._isValid=!1;break}i.index+=1}r||(n._isValid===void 0&&(n._isValid=!0),e.pop())}return this._isValid}get canonical(){if(this.isCanonical||!this.isValid&&this._operator!=="Program"&&!cP(this)&&!(this._operator==="Tuple"&&age(this)))return this;let e=this.engine.context.lexicalScope,i=Q2n(),n=i??new Map;if(i===void 0)gYt(n);else{let r=n.get(this);if(r!==void 0&&r.scope===e)return r.result}try{let r=this._withParseScope(()=>{let o=lNe(this,this._ops),s=this.sourceOffsets!==void 0?{metadata:{sourceOffsets:this.sourceOffsets}}:void 0,a=n9n(this);if(a!==void 0&&this.engine.lookupDefinition(this._operator)!==a)return this.engine._callBoundTo(this._operator,o,a);let l=this._def;if(qKe(this)&&l&&Ti(l)&&nZe(this.engine,this._operator,l,aI)){let g=this.engine._libraryCall(this._operator,o,s);if(g!==void 0)return g}return this.engine.function(this._operator,o,s)});return n.set(this,{scope:e,result:r}),r}finally{i===void 0&&gYt(void 0)}}_structural={value:null,generation:-1};get structural(){return this._withParseScope(()=>this._structuralInScope())}_structuralInScope(){if(this.isStructural)return this;if(Z4e)return this._memoizedStructural();Z4e=!0;try{return this._memoizedStructural()}finally{Z4e=!1,w4e=void 0}}_memoizedStructural(){let e=this.engine._cacheGeneration(),i=_3(this._structural,e);if(i.value===null){let r=w4e?.get(this);if(r!==void 0)return r}let n=uO(this._structural,e,()=>{let r=this._computeStructural();return this._localScope!==void 0&&r!==this&&Pfn(r,this._localScope),r!==this&&qKe(this)&&oZe(r),r},void 0,this.engine);return i.value===null&&(w4e??=new Map).set(this,n),n}_computeStructural(){let e=this.operatorDefinition;if((e?.associative||e?.commutative)&&!this.ops.some(n=>$c(n))&&!EIi(this)){let n=this._structuralOps(),r=[];if(!e.associative)r=n;else for(let[s,a]of n.entries()){let l=this.ops[s];y(a,this.operator)&&(l.operator!==this.operator||UIi(l,this))?r.push(...a.ops):r.push(a)}let o=this.isCanonical||!this.isValid?r:Lpt(this._operator,r);return this._withLibraryBinding(()=>this.engine.function(this._operator,o,{form:"structural",metadata:{latex:this.verbatimLatex,sourceOffsets:this.sourceOffsets}}))}let i=this._structuralOps();return this._withLibraryBinding(()=>this.engine.function(this._operator,i,{form:"structural",metadata:{latex:this.verbatimLatex,sourceOffsets:this.sourceOffsets}}))}_structuralOps(){let e=this._localScope;return e===void 0?this.ops.map(i=>i.structural):this.engine._inScope(e,()=>this.ops.map(i=>i.structural))}_serializationScope(){if(this._localScope!==void 0)return this._localScope;if(!this._isStructural)return;let e=this._def;if(!(!e||!("operator"in e)||e.operator.scoped!==!0))return qIi(this)}_withLibraryBinding(e){let i=this._def;if(!i)return e();if(nZe(this.engine,this._operator,i,aI))return jO(this.engine,this._operator,i,e);let n=e();if(!(n instanceof Vc)||n._operator!==this._operator||n._def===i)return n;let r=n._def;return r&&xu(Ti(r)?r.operator:r.value,Ti(i)?i.operator:i.value)?n:jO(this.engine,this._operator,i,e)}_inOwnBinding(e){let i=this._def;return!i||!Ti(i)||!nZe(this.engine,this._operator,i,aI)||i.operator.pure===!1||i.operator.lazy&&!this.isPure?e():jO(this.engine,this._operator,i,e)}get isStructural(){return this._isStructural}toNumericValue(){this.isCanonical||this.isStructural;let e=this.engine;if(gk(this))return[e._numericValue(1),this];if(this.operator==="Complex")return[e._numericValue({re:this.op1.re,im:this.op2.re}),e.One];let i=(r,o)=>(ko(e,r)?e._libraryCall(r,o):void 0)??e.function(r,o),n=this;if(n.operator==="Add"&&(n=nue(n),E(n))){if(typeof n.numericValue=="number"){if(Number.isInteger(n.numericValue))return[e._numericValue(n.numericValue),e.One]}else if(n.numericValue.isExact)return[n.numericValue,e.One]}if(y(n,"Negate")){let[r,o]=n.op1.toNumericValue();return[r.neg(),o]}if(y(n,"Multiply")){if(Qle(n))return[e._numericValue(1),n];let r=[],o=e._numericValue(1);for(let s of n.ops){if(Qle(s)){r.push(s);continue}let[a,l]=s.toNumericValue();if(!a.isOne||!a.isExact){let g=o.mul(a,e.precision);if(o.isExact&&a.isExact&&!g.isExact&&!g.isNaN){r.push(s);continue}o=g}l.isSame(1)||r.push(l)}return r.length===0?[o,e.One]:r.length===1?[o,r[0]]:[o,K0(e,r)]}if(y(n,"Divide")&&_n(n,"Divide")){let[r,o]=n.op1.toNumericValue(),[s,a]=n.op2.toNumericValue();if(s.isZero)return[e._numericValue(1),this];let l=r.div(s,e.precision);return a.isSame(1)?[l,o]:[l,i("Divide",[o,a])]}if(y(n,"Power")){if(!E(n.op2))return[e._numericValue(1),this];let[r,o]=n.op1.toNumericValue();if(r.isOne)return[r,this];let s=Rn(n.op2);return s!==null?[r.pow(s,e.precision),i("Power",[o,n.op2])]:[e._numericValue(1),this]}if(y(n,"Sqrt")){let[r,o]=n.op1.toNumericValue();if(o.isSame(1)||o.isSame(0)){if(r.isOne||r.isZero)return[r,o];let a=r.sqrt(e.precision);return!(a instanceof Xn)&&r instanceof Xn?[e._numericValue(1),this]:[a,o]}if(r.isOne&&o===n.op1&&n.isCanonical)return[r,n];let s=r.sgn()===-1?r.neg().sqrt(e.precision):r.sqrt(e.precision);return!(s instanceof Xn)&&r instanceof Xn?[e._numericValue(1),this]:r.sgn()===-1?[s,i("Sqrt",[o.neg()])]:[s,i("Sqrt",[o])]}if(y(n,"Root")){let r=E(n.op2)?_L(n.op2)??NaN:n.op2.re;if(isNaN(r)||n.op2.im!==0)return[e._numericValue(1),this];let[o,s]=n.op1.toNumericValue();if(o.sgn()===-1&&(r%2===0||!bd(s)))return[e._numericValue(1),this];if(o.isOne&&s===n.op1&&n.isCanonical)return[o,n];let a=o.root(r,e.precision);return!(a instanceof Xn)&&(!s.isSame(1)||o instanceof Xn)?[e._numericValue(1),this]:[a,i("Root",[s,n.op2])]}if(y(n,"Abs")){let[r,o]=n.op1.toNumericValue();return r.isOne&&o===n.op1&&n.isCanonical?[r,n]:[r.abs(e.precision),i("Abs",[o])]}return n.operator,n.operator==="Exp"||n.operator==="Log"||n.operator==="Ln"?[e._numericValue(1),this]:[e._numericValue(1),n]}subs(e,i){if(this.engine._opensOperation(!1))return this.engine._withOperation(Ovi(this,e),()=>this.subs(e,i));let n=i?.canonical,r=this.engine.context.lexicalScope,o=SVt(),s=KCe>0,a=I_===void 0;if(a)I_=new Map,MSe=new Map;else{let l=I_.get(this)?.find(g=>g.sub===e&&g.canonical===n&&g.scope===r&&g.capture===o&&g.keep===s);if(l!==void 0)return l.result}try{let l=this._withParseScope(()=>this._subsInParseScope(e,i)),g=I_.get(this),u={sub:e,canonical:n,scope:r,capture:o,keep:s,result:l};return g===void 0?I_.set(this,[u]):g.push(u),l}finally{a&&(I_=void 0,MSe=void 0)}}_subsInParseScope(e,i){let n=DDt(this),r=SVt();if(r==="decline"&&!this.isCanonical){let p=mGn(this);if(p.size>0){let f=PGi(this.engine,e),C=bBe(this,!1);if(f.some(A=>C.has(A.key)&&[...p].some(b=>b!==A.key&&A.free.has(b))))throw MVt}}if(n!==void 0&&r!=="insert"){let p=XDt(this,e,n),f=p===void 0||this.isCanonical?void 0:M6e(this);if(f!==void 0&&p.names.some(C=>f.includes(C))){let C=i?.canonical===void 0&&this.isStructural,A=Il(this,()=>vfi(this,C?"structural":"raw")?.subs(e,C?{canonical:void 0}:i));if(A!==void 0)return A}if(p!==void 0){let C=tpt(this,p.names,p.values,n.readsFunctionBody),A=C===void 0?void 0:DDt(C);if(C!==void 0&&C!==this&&(A===void 0||XDt(C,e,A)===void 0))return C.subs(e,i);if(r==="decline")throw MVt}}i??={canonical:void 0};let o=i.canonical===void 0&&!this.isCanonical&&this.isStructural;i.canonical===void 0&&(i={canonical:o?!1:this.isCanonical});let s=o?"structural":i.canonical===!0?"canonical":i.canonical===!1?"raw":i.canonical,a=WFn(this,e,p=>this.engine.expr(p,{form:s}));if(a!==void 0){let p=s==="canonical";p&&(KCe+=1);let f;try{f=this._subsInParseScope(OCe(e,a.entries.map(C=>C.name)),p?{canonical:!1}:i)}finally{p&&(KCe-=1)}return RFn(this.engine,f,a.entries,s)}let l=o?{canonical:void 0}:i,g=(p,f)=>{if(!o||!U(p)||!p.isCanonical)return;let C=p.symbol;if(!(!Object.hasOwn(f,C)||f[C]===void 0))return this.engine.expr(f[C],{form:"structural"})},u=(p,f)=>g(p,f)??(i.canonical===!0&&!p.isCanonical?p.subs(f,{canonical:!1}):p.subs(f,l)),c=(p,f)=>{if(n?.readsFunctionBody!==!0||!(p instanceof Vc)||p._operator!=="Function"||p._ops.length===0)return u(p,f);let C=u(p._ops[0],f);if(C===p._ops[0])return p;let A=[C,...p._ops.slice(1)],b=o||i.canonical===void 0?p.isCanonical?"canonical":p.isStructural?"structural":"raw":i.canonical===!0?p.isCanonical?"canonical":"raw":i.canonical===!1?"raw":i.canonical;return this.engine.function("Function",A,{form:b,scope:Zge(p._localScope,this.engine,"Function",A)})},d=(p,f,C,A)=>{if(f.some(v=>v.length===0))return u(p,A);if(!y(p))return u(p,C);let b=p.ops.map((v,G)=>{let w=f.filter(x=>x[0]===G).map(x=>x.slice(1));return w.length===0?u(v,C):d(v,w,C,A)});return b.every((v,G)=>v===p.ops[G])?p:!o&&i.canonical===!1?this.engine.function(p.operator,b,{form:"raw"}):p.isCanonical?this.engine._fn(p.operator,b):this.engine.function(p.operator,b,{form:p.isStructural?"structural":"raw"})},I=n===void 0||!n.names.some(p=>Object.hasOwn(e,p))?this._ops.map(p=>c(p,e)):this._ops.map((p,f)=>{let C=n.namesIn(f),A=n.outerPaths.filter(v=>v[0]===f).map(v=>v.slice(1));if(A.length>0)return d(p,A,OCe(e,C),e);let b=$M(this,f,n.binders);return b===void 0?c(p,OCe(e,C)):m$(p,b,void 0,new Set(C),(v,G)=>u(v,OCe(e,G)),!o&&i.canonical===!1)});if(!this.isCanonical&&I[0]!==void 0&&I[0]!==this._ops[0]){let p=Il(this,()=>MFn(this,I,o)?.subs(e,o?{canonical:void 0}:i));if(p!==void 0)return p}let h=o?"structural":i.canonical===!0?"canonical":i.canonical===!1?"raw":i.canonical;if(n!==void 0&&n.names.some(p=>Object.hasOwn(e,p))){let p=n.outerAssigned().filter(f=>Object.hasOwn(e,f)&&e[f]!==void 0);if(p.length>0){let f=h==="structural"?"structural":"raw",C=v=>this.engine.expr(v,{form:f}),[A,b]=p.length===1?[C(p[0]),C(e[p[0]])]:[this.engine.function("Tuple",p.map(C),{form:f}),this.engine.function("Tuple",p.map(v=>C(e[v])),{form:f})];I=[this.engine.function("Assign",[A,b],{form:f}),...I]}}if(!I.every(p=>p.isValid||!Pl(p)))return this.engine.function(this._operator,I,{form:"raw"});if((h==="canonical"?this.isCanonical:h==="structural")&&I.every((p,f)=>p===this._ops[f]))return this;let m=IWn(()=>Il(this,()=>this.engine.function(this._operator,h==="canonical"?lNe(this,I):I,{form:h,scope:Zge(this._localScope,this.engine,this._operator,I)})));return KCe>0&&h==="raw"&&this._keepBinding(m),m}_keepBinding(e){let i=this._def;if(!i||!this.isCanonical||e===this||!(e instanceof Vc)||e._operator!==this._operator)return;let n=this.engine,r=this._operator;if(n.lookupDefinition(r)!==i){for(let o=n.context.lexicalScope;o;o=o.parent)if(o.bindings.get(r)===i){Fwi.set(e,i);return}}}replace(e,i){return this.engine._opensOperation(!1)?this.engine._withOperation(fue(this,e),()=>this.replace(e,i)):Fhe(this,e,i).at(-1)?.value??null}match(e,i){return this.engine._opensOperation(!1)?this.engine._withOperation(fue(this,e),()=>this.match(e,i)):dCt(this,e,i)}has(e){return sVe(this,e)}get _kindNumericValue(){let e=K3e(this);return e?.numericValue?.call(e,this)}get re(){return this._kindNumericValue?.re??super.re}get im(){return this._kindNumericValue?.im??super.im}get bignumRe(){let e=this._kindNumericValue;return e!==void 0?e.bignumRe:super.bignumRe}get bignumIm(){let e=this._kindNumericValue;return e!==void 0?e.bignumIm:super.bignumIm}valueOf(){return this._kindNumericValue?.valueOf()??super.valueOf()}get sgn(){let e=this.engine._cacheGeneration(),i=()=>{if(!(!this.isValid||this.isNumber!==!0))return Jbi(this)};return Zu("sgn")&&y4e(_3(this._sgn,e)),uO(this._sgn,e,i,No?{cls:"sgn",same:(n,r)=>n===r}:void 0,this.engine)}get isNaN(){if(MQ(this))return!0;if(!this.isNumber)return!1}get isInfinity(){let e=Ec(this);return e.facts.numberMembership?e.facts.infinityMembership:!1}get isFinite(){let e=this.engine._cacheGeneration();return Zu("finite")?y4e(_3(this._isFinite,e)):RFt.has(this._operator)&&_3(this._isFinite,e).generation!==e&&this._warmOperandsFinite(e),uO(this._isFinite,e,()=>this._isFiniteUncached(),No?{cls:"finite",same:(i,n)=>i===n}:void 0,this.engine)}_warmOperandsFinite(e){let i=o=>o instanceof Vc&&RFt.has(o.operator)&&_3(o._isFinite,e).generation!==e,n=[];for(let o of this.ops)i(o)&&n.push([o,!1]);if(n.length===0)return;let r=new Set;for(;n.length>0;){let[o,s]=n.pop();if(s){o.isFinite;continue}if(!r.has(o)){r.add(o),n.push([o,!0]);for(let a of o.ops)i(a)&&!r.has(a)&&n.push([a,!1])}}}_isFiniteUncached(){if($I(this))return;if(this.isNumber!==!0||this.isNaN===!0||this.isInfinity===!0)return!1;let e=i=>i.isPositive===!0||i.isNegative===!0;switch(this.operator){case"Abs":return this.op1.isNumber!==!0?void 0:this.op1.isFinite;case"Sqrt":return this.op1.isNumber!==!0?void 0:this.op1.isFinite;case"Root":{let i=this.op1.isFinite,n=this.op2.isFinite;if(i===!1||n===!1)return;if(i===!0&&n===!0&&e(this.op2))return!0;break}case"Power":{let i=this.op1.isFinite,n=this.op2.isFinite;if(i===!0&&n===!0&&(e(this.op1)||this.op2.isPositive===!0))return!0;break}case"Divide":{let i=this.op1.isFinite,n=this.op2.isFinite;if(i===!0&&n===!0&&e(this.op2))return!0;break}case"Negate":case"Add":case"Subtract":case"Multiply":if(this.ops.every(i=>i.isNumber===!0&&i.isFinite===!0))return!0;break;case"Sin":case"Cos":case"Sinh":case"Cosh":case"Exp":case"Erf":case"Erfc":if(this.op1.isNumber===!0&&this.op1.isFinite===!0)return!0;break;case"Arctan":if(this.op1.isFinite===!0&&this.op1.isExtendedReal===!0)return!0;break;case"Ln":case"Log":if(this.nops===1&&this.op1.isNumber===!0&&this.op1.isFinite===!0&&e(this.op1))return!0;break}if(!(this.isNaN===void 0||this.isInfinity===void 0))return!0}get _isOne(){if(this.isNonPositive===!0||this.isExtendedReal===!1)return!1}get _isNegativeOne(){if(this.isNonNegative===!0||this.isExtendedReal===!1)return!1}get isPositive(){return yg(this.sgn)}get isNonNegative(){return Ad(this.sgn)}get isNegative(){return cm(this.sgn)}get isNonPositive(){return KF(this.sgn)}get numerator(){return this.numeratorDenominator[0]}get denominator(){return this.numeratorDenominator[1]}get numeratorDenominator(){if(!(this.isCanonical||this.isStructural))return[this,this.engine.One];if(this.isNumber!==!0)return[this,this.engine.One];let e=this.operator;if(e==="Divide")return[this.op1,this.op2];if(e==="Negate"){let[i,n]=this.op1.numeratorDenominator;return[i.neg(),n]}if(e==="Power"){let[i,n]=this.op1.numeratorDenominator,r=this.op2;if(E(r)&&r.isNegative===!0){let o=r.neg();return[n.pow(o),i.pow(o)]}return[i.pow(r),n.pow(r)]}if(e==="Root"){let[i,n]=this.op1.numeratorDenominator;return[i.root(this.op2),n.root(this.op2)]}if(e==="Sqrt"){let[i,n]=this.op1.numeratorDenominator;return[i.sqrt(),n.sqrt()]}if(e==="Abs"){let[i,n]=this.op1.numeratorDenominator;return[i.abs(),n.abs()]}return e==="Multiply"?new dp(this.engine,this.ops).asNumeratorDenominator():[this,this.engine.One]}factors(){let e=this.operator;if(e==="Multiply"){let i=[];for(let n of this.ops)i.push(...n.factors());return i}return e==="Negate"?[this.engine.number(-1),...this.op1.factors()]:[this]}toRational(){let e=this.operator;if(e==="Divide"||e==="Rational"){let i=this.op1.re,n=this.op2.re;if(Number.isInteger(i)&&Number.isInteger(n)&&n!==0){let r=a2(Math.abs(i),Math.abs(n)),o=n<0?-1:1;return[o*i/r,o*n/r]}return null}if(e==="Negate"){let i=this.op1.toRational();return i?[-i[0],i[1]]:null}return null}neg(){if(!(this.isCanonical||this.isStructural))throw new Error("Not canonical");return $ge(this)}inv(){if(!(this.isCanonical||this.isStructural))throw new Error("Not canonical");let e=PL(this.engine,"Divide",[this.engine.One,this]);if(e!==void 0)return e;if(this._isOne)return this;if(this._isNegativeOne)return this;let i=this.engine,n=()=>Yl(i,"Divide",[i.One,this]);if(gk(this))return n();if(this.operator==="Sqrt"&&this.op1.isNonNegative===!0)return this.op1.inv().sqrt();if(this.operator==="Divide")return this.op2.div(this.op1);if(this.operator==="Power"){let r=this.op2.neg();return r.operator!=="Negate"?this.op1.pow(r):qle(i,"Power",[this.op1,r])}if(this.operator==="Root"){let r=this.op2.neg();return r.operator!=="Negate"?this.op1.root(r):qle(i,"Root",[this.op1,r])}return this.operator==="Exp"?this.engine.E.pow(this.op1.neg()):this.operator==="Rational"?this.op2.div(this.op1):this.operator==="Negate"?this.op1.inv().neg():n()}abs(){if(!(this.isCanonical||this.isStructural))throw new Error("Not canonical");return this.operator==="Abs"?this:this.operator==="Negate"?this.op1.abs():this.isNonNegative?this:this.isNonPositive?this.neg():this.engine._fn("Abs",[this])}add(e){if(e===0)return this;if(!(this.isCanonical||this.isStructural))throw new Error("Not canonical");return qn(this,this.engine.expr(e))}mul(e){if(!(this.isCanonical||this.isStructural))throw new Error("Not canonical");if($s(this))return so(this,e instanceof Xu?this.engine.number(e):this.engine.expr(e));if((e===0||e instanceof Xu&&e.isZero)&&ahe(this))return so(this,this.engine.Zero);if(e===0)return this.engine.Zero;if(e===1)return this;if(e===-1)return this.neg();if(e instanceof Xu){if(e.isZero)return this.engine.Zero;if(e.isOne)return this;if(e.isNegativeOne)return this.neg()}return so(this,this.engine.expr(e))}div(e){if(!(this.isCanonical||this.isStructural))throw new Error("Not canonical");return _pt(this,e)}pow(e){return lg(this,e,{numericApproximation:!1})}root(e){if(!(this.isCanonical||this.isStructural)||typeof e!="number"&&!(e.isCanonical||e.isStructural))throw new Error("Not canonical");let i=PL(this.engine,"Root",[this,this.engine.expr(e)]);if(i!==void 0)return i;let n=typeof e=="number"?e:E(e)?e.isExact?_L(e):void 0:e.im===0?e.re:void 0;if(n===0)return this.engine.NaN;if(n===1)return this;if(n===-1)return this.inv();if(n===2)return this.engine.function("Sqrt",[this]);let r=a=>Number.isInteger(a)&&a%2!==0,o=a=>bd(a),s=n!==void 0&&r(n)&&this.ops.every(a=>o(a));if(this.operator==="Power"&&n!==void 0){let[a,l]=this.ops,g=Rn(l);if(a.isNonNegative===!0||g!==null&&r(g)&&o(a)&&(s||Number.isInteger(n)&&(g-1)%(2*n)===0))return a.pow(l.div(n))}if(this.operator==="Divide"&&(s||this.op2.isNonNegative===!0)){let[a,l]=this.ops;return a.root(e).div(l.root(e))}if(this.operator==="Negate"&&s)return this.op1.root(e).neg();if(this.operator==="Sqrt"){if(n!==void 0)return this.op1.root(n*2);if(typeof e!="number")return this.op1.root(e.mul(2))}if(this.operator==="Root"){let[a,l]=this.ops;return a.root(l.mul(e))}if(this.operator==="Multiply"&&(s||this.ops.filter(a=>a.isNonNegative!==!0).length<=1)){let a=this.ops.map(l=>l.root(e));return so(...a)}if(this.isNumberLiteral){let a=this.numericValue;if(typeof a=="number"){if(a<0)return this.engine.NaN;if(a===0)return this.engine.Zero;if(a===1)return this.engine.One;if(n!==void 0){let l=this.engine.number(Math.pow(a,1/n));if(!l.isFinite||l.isInteger)return l}}else{if(a.isOne)return this.engine.One;if(a.isZero)return this.engine.Zero;if(n!==void 0){let l=a.root(n,this.engine.precision);if(l.isExact)return this.engine.number(l)}}}return n!==void 0&&n<0&&Number.isInteger(n)?Yl(this.engine,"Divide",[this.engine.One,this.root(-n)]):this.engine._fn("Root",[this,this.engine.expr(e)])}sqrt(){return this.root(2)}ln(e){let i=e?this.engine.expr(e):void 0;if(!(this.isCanonical||this.isStructural))throw new Error("Not canonical");if(this.isSame(0))return this.engine.NegativeInfinity;if(this.operator==="Exp")return i?this.op1.div(i.ln()):this.op1;if(i&&this.isSame(i)&&kr(this))return this.engine.One;if(this.isSame(this.engine.E))return i?this.engine.One.div(i.ln()):this.engine.One;if(this.operator==="Power"){let[n,r]=this.ops;if(n.isSame(this.engine.E))return i?r.div(i.ln()):r;if(n.isNonNegative===!0)return r.mul(n.ln(i));if(r.isEven===!0&&bd(n))return r.mul(this.engine._fn("Abs",[n]).ln(i));if(bd(n)&&MBe(this.engine,"Ln",n)!==!0)return r.mul(n.ln(i))}if(this.operator==="Root"){let[n,r]=this.ops;if(n.isNonNegative===!0||bd(n)&&MBe(this.engine,"Ln",n)!==!0)return n.ln(i).div(r)}if(this.operator==="Sqrt")return this.op1.ln(i).div(2);if(this.operator==="Divide"){let n=this.op1,r=this.op2;if(n.isNonNegative===!0&&r.isNonNegative===!0)return n.ln(i).sub(r.ln(i))}return i!==void 0?E(i)&&i.isExact&&i.isSame(10)?this.engine._fn("Log",[this]):this.engine._fn("Log",[this,i]):this.engine._fn("Ln",[this])}get complexity(){if(this.isCanonical||this.isStructural)return this.operatorDefinition?.complexity??1e5}get baseDefinition(){if(this._def)return Ti(this._def)?this._def.operator:this._def.value}get operatorDefinition(){if(this._def)return Ti(this._def)?this._def.operator:void 0}get valueDefinition(){if(this._def)return oi(this._def)?this._def.value:void 0}_typeForProof(e){let i=this.type,n=this.operatorDefinition;if(!n?.type||n.scoped||!this.isValid||this._numericStore)return i;let r=this.ops.map(e);if(!this.ops.some((l,g)=>r[g].type!==l.type.type||U(l)&&E(l.value)))return i;let o=this.ops.map((l,g)=>N5n(l,r[g].type)),s=Am(this.engine,this.operator,o,{operator:n});if(s===void 0)return i;let a=this.engine.type(s);return a.matches(i)?a:i}get isNumber(){return Ec(this).facts.numberMembership}get isInteger(){if($I(this))return;let e=Ec(this);if(!e.isUnknown)return U7(e.type,"integer")}get isRational(){if($I(this))return;let e=Ec(this);if(!e.isUnknown)return U7(e.type,"rational")}get isExtendedReal(){if($I(this))return;let e=Ec(this);if(!e.isUnknown)return U7(e.type,wg)}get isFunctionExpression(){return!0}_isTypeInFlight(){return(this._type.inFlight??0)>0}_typeCellServes(e){let i=this._type;return!Zu("type")&&this._typeGeneration===e&&i.generation===e&&i.value!==null&&vS(i.objectDeps)}_literalArrowEffects(){let e=this._typeStackDependent?this.engine._typeCacheFallbackGeneration():this.engine._typeCacheGeneration();if(!this.isValid||this._isTypeInFlight()||this._typeCellServes(e)||this._reboxedForCallee()!==void 0||this._reboxedForForwardCallee()!==void 0)return Cl(this.type.type);let i=AQe(iZe(this.engine,()=>this.engine._withoutFacts(()=>Dmt(this))));if(YFt){let n=Cl(this.type.type);if(!N4e(i,n))throw new Error(`CE_EFFECTS_PARANOID: the effects of a function literal computed alone, ${JSON.stringify(i)}, differ from those of its type, ${JSON.stringify(n)}`)}return i}get _tupleLayout(){}get type(){let e=this.engine._typeCacheGeneration(),i=this._typeStackDependent?this.engine._typeCacheFallbackGeneration():e,n=this._type;if(this._typeCellServes(i)){EZ(n.objectDeps),No&&Uo("type","hitFastPath"),(this._typeStackDependent||n.inFlight)&&QS();let I=n.value??ye.unknown;return VFt&&this._checkServedType(I),I}let r=i;if(this._isLiteralListTree()){let I=this.engine._worldVersion;this._typeEpoch!==I&&(this._type.value=null,this._type.generation=-1,this._type.objectDeps=void 0,this._typeEpoch=I),r=void 0}let o=!1,s=!1,a=()=>(o=!0,iZe(this.engine,()=>this.engine._withoutFacts(l))),l=()=>{let I=this._numericStore!==void 0?r9n(this._numericStore):qFt(this),h=I instanceof ye?I.type:I,m=eoe(h)?h:lw(Xxe(h));return I instanceof ye&&m===h?I:ye.from(m,I instanceof ye?I.typeResolver??this.engine._typeResolver:this.engine._typeResolver)},g=this._typeStackDependent?i:this.engine._typeCacheFallbackGeneration();Zu("type")&&y4e(this._type);let u=W5(),c=uO(this._type,r,a,No?{cls:"type",same:(I,h)=>I?.toString()===h?.toString()}:void 0,this.engine,ye.unknown)??ye.unknown,d=i;if(s=o&&W5()!==u,o&&r!==void 0){let I=this._type;I.generation===r&&s!==this._typeStackDependent&&(d=s?g:e,I.generation=d,this._typeStackDependent=s)}else this._typeStackDependent&&QS();return this._typeGeneration=d,VFt&&(o?this._typeParanoidStamp=this.engine._anyVersion:r!==void 0&&W5()===u&&this._checkServedType(c)),c}_typeStackDependent=!1;_typeParanoidStamp=void 0;_checkServedType(e){if(!(G4e||this._numericStore!==void 0)&&!(this.engine._recursionKnots.size>0)&&this._typeParanoidStamp!==this.engine._anyVersion){G4e=!0;try{let i=W5(),n=iZe(this.engine,()=>this.engine._withoutFacts(()=>qFt(this)));if(W5()!==i)return;let r=n instanceof ye?n:new ye(n,this.engine._typeResolver),o=e.toString(),s=ye.from(lw(Xxe(r.type)),this.engine._typeResolver).toString();if(o!==s)throw new Error(`CE_TYPE_PARANOID: outdated type served for "${this._operator}": cached ${o} vs fresh ${s}`)}finally{G4e=!1}}}_isLiteralListTree(){return this._literalListTree!==void 0?this._literalListTree:(this._literalListTree=this._numericStore!==void 0||this._operator==="Error"&&this._isLiteralData()||this._operator==="List"&&this._ops.every(e=>E(e)||dt(e)||e instanceof Vc&&e._isLiteralListTree()),this._literalListTree)}get shape(){let e=this.type.type;return typeof e=="object"&&e.kind==="list"&&e.dimensions?e.dimensions:[]}get rank(){return this.shape.length}simplify(e){return this.engine._opensOperation(!1)?this.engine._withOperation(this,()=>this.simplify(e)):Zwi(this,e).at(-1)?.value??this}explain(e,i){return this.engine._opensOperation(!1)?this.engine._withOperation(this,()=>this.explain(e,i)):cCt(this,e,i)}evaluate(e){if(this._numericStore!==void 0)return this;if(this._declinedByHandler)return this;if(this._isValueData(e))return this;if(this.engine._opensOperation(!0))return this.engine._withOperation(this,()=>o9n.call(this,e));let i=this.engine;if(!e?.numericApproximation&&(e?.materialization??!1)===!1){let p=CYt(this);if(p!==void 0)return h_(this,p),p;let f=X5n(this,e);if(f!==void 0)return h_(this,f),f}let n=i._evaluationEffects===void 0;n&&(i._evaluationEffects=i.effects),n&&i._evaluationDepth===0&&(LIt(i),syn(i,this,aNe(i))),i._evaluationDepth+=1;let r=i._numericRequest;i._numericRequest=e?.numericApproximation===!0;let o=fl(),s=lyn(i),a=e?.numericApproximation===!0,l=!1,g=!1,u=!1,c,d=0,I=0,h=this._isUncachedHostOperator(),m;try{if(s!==void 0){this.isCanonical&&(m=this._sharedEvaluationKey(s));let C=m!==void 0&&m!==this||this._sharedEvaluationMark===s.mark;if(C?(g=!0,this.isPure||(l=!0,aLe(s))):(this._sharedEvaluationMark=s.mark,(s.frames!==void 0||s.pending>0)&&(g=!0,this.isPure||(l=!0,aLe(s)))),C&&!l&&!h&&this.isCanonical&&myn(e)&&!tA(i)){let A=Iyn(s,i,m??this,a);if(A!==void 0)return Mc(i._deadlineFrame,1023),h_(this,A),bLe(this,A,i._evalContextStack);u=!0,s.pending+=1,oyn(),c=ku(),d=s.impure,I=i._persistentEvaluationVersion}}h&&K1(i);let p=bb(this,()=>{let C=jCe(this),A=C?void 0:this._canonicalToEvaluate();return C?ySe(this,this.ops.map(b=>b.evaluate(Ru(e)))):A?_9n(i,()=>A.evaluate(e)):!h&&(this._isMemoizableLazyCollection(e,!0)||this._isMemoizableInertEvaluation(e))?this._memoizedLazyCollectionValue(e,kFt()):this._computeValue(e)()});k0n(o)&&ZFn(p)&&R0n(o),h_(this,p);let f=bLe(this,p,i._evalContextStack);return u&&fl()===o&&c.movedOnly("incompleteWalk","lazyValueProvisional")&&s.impure===d&&i._persistentEvaluationVersion===I&&!aNe(i)&&hyn(s,i,m??this,a,f),f}finally{s!==void 0&&(u&&(s.pending-=1),(l||!g&&s.frames!==void 0&&!this.isPure)&&aLe(s)),QZn(this),i._evaluationDepth-=1,i._numericRequest=r,yoe(i),n&&(i._evaluationEffects=void 0,ayn(i,this),i._evaluationDepth===0&&yZe(i,oY(i)))}}_evaluatesExponentExactly(e){return c9n(this,e)&&this._isBoundToLibraryDefinition()}_withSameBinding(e,i=!1){let n=e.length===this.ops.length&&e.every((s,a)=>s===this.ops[a]);if(!i&&n)return this;let r=n||e.length===this.ops.length&&e.every((s,a)=>{let l=this.ops[a];return s===l||U(s)&&U(l,s.symbol)}),o=new Vc(this.engine,this._operator,e,r?{metadata:{latex:this.verbatimLatex,sourceOffsets:this.sourceOffsets}}:void 0);return o._def=this._def,this._freeHeadScope!==void 0&&(o._freeHeadScope=this._freeHeadScope),this._freeHeadEnv!==void 0&&(o._freeHeadEnv=this._freeHeadEnv),qKe(this)&&oZe(o),n&&(o._parseScope=this._parseScope),o}_isHostDefinition(e,i=!1){return e._standardLibrary?!1:i&&e.evaluateAsync!==void 0?!0:(e.evaluate!==void 0||e.evaluateAsync!==void 0||e.collection!==void 0)&&!Ep(e)}_sharedEvaluationKey(e){let i=e.copyKeys??=new WeakMap,n=i.get(this);if(n!==void 0)return n;let r,o=e.copies??=new Map,s=this._sharedStructureHash(),a=o.get(s);return a===void 0?o.size<L9n&&o.set(s,this):Vc._sameForSharedEvaluation(a,this,e)&&(r=i.get(a)??a),i.set(this,r??this),r??this}_sharedStructureHash(){if(this._structureHash!==void 0)return this._structureHash;let e=[this];for(;e.length>0;){let i=e[e.length-1];if(i._structureHash!==void 0){e.pop();continue}let n=!0;if(i._numericStore===void 0)for(let s of i._ops)s instanceof Vc&&s._structureHash===void 0&&(e.push(s),n=!1);if(!n)continue;e.pop();let r=OZ(i._operator),o=i._numericStore;if(o!==void 0)for(let s of o)r=wee(r,(s|0)^Math.trunc(s%1*65536));else for(let s of i._ops){let a=s instanceof Vc?s._structureHash:U(s)||E(s)||dt(s)?s.hash:0;r=wee(r,a)}i._structureHash=r}return this._structureHash}static _sameForSharedEvaluation(e,i,n,r=0){if(e===i)return!0;if(!(e instanceof Vc)||!(i instanceof Vc))return U(e)&&U(i)?e.symbol===i.symbol&&e.isCanonical&&i.isCanonical&&e.valueDefinition===i.valueDefinition&&e.operatorDefinition===i.operatorDefinition&&e._structuralForm===i._structuralForm:E(e)&&E(i)||dt(e)&&dt(i)?e.digest===i.digest:!1;let o=n.copyKeys??=new WeakMap,s=o.get(e)??e,a=o.get(i);if(a===s)return!0;let l=n.refusedCopies??=new WeakMap;return l.get(i)===e?!1:r>=E9n||!Vc._sameFunctionNodes(e,i,n,r)?(l.set(i,e),!1):(a===void 0?(o.has(e)||o.set(e,e),o.set(i,s)):o.has(e)||o.set(e,a),!0)}static _sameFunctionNodes(e,i,n,r){if(e._operator!==i._operator||e._def!==i._def||e._operator==="Tuple"&&e._tupleLayout!==i._tupleLayout||e._operator==="Error"||!e.isCanonical||!i.isCanonical||e._isStructural!==i._isStructural||e._localScope!==void 0||i._localScope!==void 0||e._calleeStamp!==void 0||i._calleeStamp!==void 0||e._declinedByHandler||i._declinedByHandler||e._refusedOps!==void 0||i._refusedOps!==void 0||e.operatorDefinition?.collection?.callsCallbackOnRead===!0||!J9n(e._resolvedOverload,i._resolvedOverload)||jCe(e)||jCe(i))return!1;let o=e._numericStore,s=i._numericStore;if(o!==void 0||s!==void 0){if(o===void 0||s===void 0||e._numericStoreFloats!==i._numericStoreFloats||o.length!==s.length)return!1;for(let a=0;a<o.length;a++)if(!Object.is(o[a],s[a]))return!1}else{let a=e._ops,l=i._ops;if(a.length!==l.length)return!1;for(let g=0;g<a.length;g++)if(!Vc._sameForSharedEvaluation(a[g],l[g],n,r+1))return!1}return!0}_isUncachedHostOperator(e=!1){let i=this._def;if(!i||!Ti(i))return!1;let n=i.operator;return!n._purityStated&&this._isHostDefinition(n,e)}_hasHostHandler(e){return e.evaluate!==void 0&&this._isHostDefinition(e)}_isBoundToLibraryDefinition(){let e=this.engine.context?.lexicalScope;if(e==null||this._def===void 0)return!1;for(;e.parent;)e=e.parent;return e.bindings.get(this._operator)===this._def}_isLiteralData(e){if(this._numericStore!==void 0)return!0;let i=$Ft(this._operator,e);return i===0?!1:(this._computeDataLevels(),this._literalData>=i)}_isValueData(e){if(this._numericStore!==void 0)return!0;let i=$Ft(this._operator,e);return i===0?!1:(this._computeDataLevels(),this._valueData>=i)}_computeDataLevels(){if(this._literalData!==void 0)return;if(this._operator!=="List"&&this._operator!=="Tuple"&&this._operator!=="Error"){this._literalData=this._valueData=0;return}let e=this.isCanonical&&this._isBoundToLibraryDefinition()?2:0;if(this._operator==="Error"){e!==0&&!V9n(this)&&(e=0),this._literalData=this._valueData=e;return}let i=e,n=this.engine;for(let r of this._ops){if(i===0)break;if(E(r))i===2&&r.N()!==r&&(e=Math.min(e,1),i=1);else{if(dt(r))continue;if(r===n.True||r===n.False)e=0;else if(r instanceof Vc){if(r._numericStore!==void 0)continue;r._computeDataLevels(),e=Math.min(e,r._literalData),i=Math.min(i,r._valueData)}else e=i=0}}this._literalData=e,this._valueData=i}_isMemoizableInertEvaluation(e){if((e?.materialization??!1)!==!1||(e?.numericApproximation??!1)!==!1||this.engine._atTransientConfiguration||tA(this.engine)||!this.isCanonical)return!1;let i=this.operatorDefinition;return!(!i||i.lazy===!0&&this._operator!=="List"||this.isLazyCollection)}_isMemoizableLazyCollection(e,i=!1){if((e?.materialization??!1)!==!1||(e?.numericApproximation??!1)!==!1||this.engine._atTransientConfiguration||tA(this.engine)||!this.isCanonical)return!1;let n=this.operatorDefinition;if(!n||n.lazy===!0||!this.isLazyCollection)return!1;let r;return n.collection?.elementMemo===!0&&(i&&(r=ku()),(i?OZn(this,()=>this.isFiniteCollection):this.isFiniteCollection)!==!0)?!1:(Fet=r,!0)}_memoizedLazyCollectionValue(e,i){let n=this._lazyCollectionMemoHit();if(n!==void 0)return n;let r=this.engine._anyVersion;if(this._lazyValueInFlight)return No&&Uo("lazyValue","declineCycle"),Ns.lazyValueProvisional+=1,this._computeValue(e)();let o=No?this._value.value:null,s=this._value.generation,a=this._lazyValueEpoch;this._lazyValueInFlight=!0;let l=i??ku(),g;gx();let u;try{g=this._computeValue(e)()}finally{this._lazyValueInFlight=!1,u=gw()}return l.allowsStore()?(this._storeLazyCollectionValue(g,r,e,u),No&&o!==null&&a===this.engine._worldVersion&&s!==void 0&&s!==r&&g.isSame(o)&&Uo("lazyValue","missGenerationWasted"),g):(No&&Uo("lazyValue","declineStore"),g)}_lazyCollectionMemoHit(){if(Zu("lazyvalue"))return;let e=this.engine._factsHidden();if(this._value.value!==null&&this._lazyValueEpoch===this.engine._worldVersion&&this._lazyValueFactsHidden===e&&(this._value.generation===void 0||this._value.generation===this.engine._anyVersion&&this._lazyValueScope===this.engine.context?.lexicalScope)&&vS(this._value.objectDeps))return EZ(this._value.objectDeps),No&&Uo("lazyValue",this._value.generation===void 0?"hitConstant":"hit"),this._value.value;No&&(this._value.value===null?Uo("lazyValue","missCold"):this._lazyValueEpoch!==this.engine._worldVersion||this._lazyValueFactsHidden!==e?Uo("lazyValue","missEpoch"):this._value.generation!==this.engine._anyVersion?Uo("lazyValue","missGeneration"):Uo("lazyValue","missScope"))}_keepsCollectionLiteralResult(e){let i=this.engine._anyVersion;if(nwe(e,i))return!1;let n=this.engine.context?.lexicalScope,r=o=>{let s=FFt.get(o);return s!==void 0&&s.generation===i&&s.scope===n};return this.readsOnlyPureValues(r)?(FFt.set(this,{generation:i,scope:n}),!0):!1}readsOnlyPureValues(e){if(this.isPure!==!0)return!1;let i=new Set,n=[...this._ops];for(;n.length>0;){let r=n.pop();if(!i.has(r)){if(i.add(r),U(r)){let o=r.valueDefinition!==void 0||Ka(r)?r.value:void 0;if(o!==void 0&&!ur(o,i,e))return!1}else if(Oi(r))n.push(...r.values);else if(y(r)&&r._numericStore===void 0&&r.operator!=="Function"&&!r._isLiteralData()&&!e(r)){let o=r.operatorDefinition?.lambda?.body;if(o!==void 0&&!ur(o,i,e))return!1;n.push(...r.ops)}}}return!0}_storeLazyCollectionValue(e,i,n,r){if(!this.isLazyCollection&&!(e instanceof Vc&&(e.isCollection!==!0||(this._operator==="Tuple"||this._operator==="List")&&this._keepsCollectionLiteralResult(e)))){No&&Uo("lazyValue","declineStore");return}if(_w(e)){No&&Uo("lazyValue","declineStore");return}let o=this._lazyCollectionMemoKey(i);No&&o===!1&&Uo("lazyValue","declineStore"),o!==!1&&(this._value.generation=o,this._value.value=e,this._value.objectDeps=r,this._lazyValueEpoch=this.engine._worldVersion,this._lazyValueScope=this.engine.context?.lexicalScope,this._lazyValueFactsHidden=this.engine._factsHidden(),this.isLazyCollection||this._primeUnchangedResult(e)),e!==this&&e instanceof Vc&&e._value.value===null&&e._isMemoizableLazyCollection(n)&&e._lazyCollectionMemoKey(i)===void 0&&(e._value.generation=void 0,e._value.value=e,e._lazyValueEpoch=this.engine._worldVersion,e._lazyValueFactsHidden=this.engine._factsHidden())}_primeUnchangedResult(e){e===this||!(e instanceof Vc)||e._value.value!==null||e._numericStore!==void 0||!e.isCanonical||e.isLazyCollection||!jGi(e,this)||(ntt.set(this,e),e._value.generation=this._value.generation,e._value.value=e,e._value.objectDeps=this._value.objectDeps,e._lazyValueEpoch=this._lazyValueEpoch,e._lazyValueScope=this._lazyValueScope,e._lazyValueFactsHidden=this._lazyValueFactsHidden)}_lazyCollectionMemoKey(e){if(!this.isPure)return!1;if(!this.isLazyCollection)return e;let i=new Set;return this._ops.every(n=>stt(n,i))?void 0:e}_hasConstantValue(e){if(this._numericStore!==void 0)return this.isPure;if(this._isLiteralData())return this.isPure;let i=this._def;return!i||!Ti(i)||!i.operator._standardLibrary||!this.isPure?!1:this._ops.every(n=>stt(n,e))}evaluateAsync(e){if(this._numericStore!==void 0)return Promise.resolve(this);if(this._declinedByHandler)return Promise.resolve(this);if(this._isValueData(CFn(e)))return Promise.resolve(this);let i=jIe(e?._contextStack),n=e?._contextStack;i===void 0?{stack:n,evaluation:i}=EIt(this.engine,n):n=VCn(this.engine,n);let r=O2n(this,n);r!==void 0&&(n=Shi(n,r));let o=e?._effects??this.engine._evaluationEffects??this.engine.effects;(e?._effects===void 0||e._contextStack!==n||e._precisionWindow===void 0&&(this.engine._atTransientPrecision||this.engine._requestedPrecision!==void 0))&&(e={...e,_effects:o,_contextStack:n,_precisionWindow:e?._precisionWindow??Nhi(this.engine)}),this._isUncachedHostOperator(!0)&&K1(this.engine),this.engine._inFlightAsyncEvaluations+=1,i.pending+=1;let s=e._contextStack??this.engine._evalContextStack;this.engine._captureAsyncOperation(i,this);let a;try{a=ds(this.engine,o,()=>this._evaluateAsyncUncounted(e),e._contextStack,e._precisionWindow)}catch(l){throw this.engine._inFlightAsyncEvaluations-=1,i.pending-=1,yoe(this.engine),i.pending===0&&yZe(this.engine,i.epoch),l}return a.then(l=>(h_(this,l),ds(this.engine,o,()=>bLe(this,l,s),s,e._precisionWindow))).finally(()=>{this.engine._inFlightAsyncEvaluations-=1,i.pending-=1,yoe(this.engine),i.pending===0&&yZe(this.engine,i.epoch)})}_evaluateAsyncUncounted(e){if(jCe(this))return oDt(this,e);let i=this._canonicalToEvaluate();if(i)return j9n(i,e);if(!e?.numericApproximation&&(e?.materialization??!1)===!1){let a=CYt(this);if(a!==void 0&&!tM(this,!0))return h_(this,a),Promise.resolve(a)}let n,r,o;try{n=!this._isUncachedHostOperator(!0)&&this._isMemoizableLazyCollection(e,!0),n&&(o=kFt())}finally{r=UZn(this)}let s=n?this._memoizedLazyCollectionValueAsync(e,r,o):this._computeValueAsync(e,r)();return r===void 0?s:s.finally(()=>r.clear())}_memoizedLazyCollectionValueAsync(e,i,n){if(!this.isPure)return Promise.resolve().then(()=>this.engine.withEvaluationContext(e,()=>this._computeValueAsync(e,i)()));let r=this._lazyCollectionMemoHit();if(r!==void 0)return Promise.resolve(r);if(this._lazyValuePending!==void 0){let s=this._lazyValuePendingOptions;if(s?.signal===e?.signal&&s?._effects===e?._effects&&BFn(s?._contextStack,e?._contextStack)&&s?._precisionWindow?.working===e?._precisionWindow?.working&&s?._precisionWindow?.requested===e?._precisionWindow?.requested&&this._lazyValuePendingGeneration===this.engine._anyVersion&&this._lazyValuePendingEpoch===this.engine._worldVersion){let a=()=>this.engine.withEvaluationContext(e,()=>this._settledLazyCollectionValueAsync(e,i,n));return this._lazyValuePending.then(l=>{let g=l.shared;return g!==void 0&&this.engine.withEvaluationContext(e,()=>g.generation===this.engine._anyVersion&&g.epoch===this.engine._worldVersion&&g.scope===this.engine.context?.lexicalScope&&g.factsHidden===this.engine._factsHidden())?l.value:a()},l=>{if(e?.signal?.aborted)throw l;return a()})}return Promise.resolve().then(()=>this.engine.withEvaluationContext(e,()=>this._settledLazyCollectionValueAsync(e,i,n)))}let o=Promise.resolve().then(()=>this.engine.withEvaluationContext(e,()=>this._lazyCollectionWalkAsync(e,i,n))).finally(()=>{this._lazyValuePending===o&&(this._lazyValuePending=void 0,this._lazyValuePendingOptions=void 0,this._lazyValuePendingGeneration=void 0,this._lazyValuePendingEpoch=void 0)});return this._lazyValuePending=o,this._lazyValuePendingOptions=e,this._lazyValuePendingGeneration=this.engine._anyVersion,this._lazyValuePendingEpoch=this.engine._worldVersion,o.then(s=>s.value)}async _settledLazyCollectionValueAsync(e,i,n){return(await this._lazyCollectionWalkAsync(e,i,n)).value}async _lazyCollectionWalkAsync(e,i,n){let r=this._lazyCollectionMemoHit();if(r!==void 0)return{value:r};let o=this.engine._anyVersion,s=n??ku(),a=lRt(),l=await this._computeValueAsync(e,i)();return!s.allowsStore()||lRt()!==a?(No&&Uo("lazyValue","declineStore"),{value:l}):this.engine.withEvaluationContext(e,()=>(this._storeLazyCollectionValue(l,o,e),{value:l,shared:{generation:o,epoch:this.engine._worldVersion,scope:this.engine.context?.lexicalScope,factsHidden:this.engine._factsHidden()}}))}_canonicalToEvaluate(){if(this.isValid){let i=this._reboxedForCallee();if(i!==void 0)return i}else{let i=this._recheckedTree();if(i!==this)return i}if(this._freeHeadScope!==void 0)return this._reboxedForFreeHead();if(this._def!==null&&!this._isStructural)return;let e=this.canonical;return e.isCanonical?e:void 0}N(){return this.evaluate({numericApproximation:!0})}solve(e){if(this.engine._opensOperation(!1))return this.engine._withOperation(this,()=>this.solve(e));let i=e==null?void 0:t8(e);return QVe(this.engine,[this],()=>emt(this.engine,[this],i??[],()=>this._solveWithIndexes(i)),{unknowns:i??[]})}_solveWithIndexes(e){if($s(this))return null;let i=t8(e??this.unknowns);if(this.operator==="List"||this.operator==="And"){let a=gwi(this.engine,this.ops,i);if(a!==null)return a}if(this.operator==="Or")return aVn(this.ops,i);if(i.length!==1)return null;if(this.operator==="Congruent"){let a=oVn(this.engine,this,i[0]);if(a!==void 0)return _1(this.engine,a,i[0])}let n={candidates:!1,undecided:!1},r=bI(this,i[0],0,void 0,n);if(r===null||pN(this,i[0],r,n)!==void 0)return null;let o=_1(this.engine,r,i[0]);if(o.length>0)return DZi(this.engine,this,i[0],o);let s=N$(this.engine,this,i[0],n,!1);return s===void 0?null:y(s)?s.ops:[]}get isCollection(){if(Pl(this))return!1;let e=this.baseDefinition?.collection;return!e||e.count!==void 0&&e.iterator,e===void 0?!1:e.isCollection?.(this)??!0}get _optedOutOfCollection(){return this.baseDefinition?.collection?.isCollection?.(this)===!1}get isIndexedCollection(){if(Pl(this)||!this.baseDefinition?.collection?.at||this._optedOutOfCollection)return!1;let e=this.operatorDefinition;return e!==void 0&&kGi(e).indexed||this.type.matches(Wr)?!0:Bw(this.type.type)&&NFn(this)}get isLazyCollection(){return Pl(this)||this._optedOutOfCollection?!1:this.baseDefinition?.collection?.isLazy?.(this)??!1}contains(e){if(!this._optedOutOfCollection)return wS(()=>bb(this,()=>this.baseDefinition?.collection?.contains?.(this,e)))}_memoizedFacet(e,i){return bb(this,()=>this._memoizedFacetHere(e,i))}_memoizedFacetHere(e,i){let n=this.engine,r=n._factsHidden(),o=aoe(n),s=this._facetMemo;if(s!==void 0&&!Zu("facet")&&s.worldVersion===n._worldVersion&&s.factsHidden===r&&s.staticView===o){let d=s[e];if(d!==void 0){if(Tx(this,s.deps)&&vS(d.objectDeps))return EZ(d.objectDeps),No&&Uo("collectionFacet","hit"),d.value;No&&Uo("collectionFacet","missDependency")}else No&&Uo("collectionFacet","missCold")}else No&&Uo("collectionFacet",s===void 0?"missCold":"missEpoch");let a=ku();gx();let l,g;try{l=i()}finally{g=gw()}if(a.moved("incompleteWalk")){No&&Uo("collectionFacet","declineCycle");return}if(!a.allowsStore())return No&&Uo("collectionFacet","declineCycle"),l;let u=n._worldVersion,c=this._facetMemo;if(c===void 0||c.worldVersion!==u||c.factsHidden!==r||c.staticView!==o||!Tx(this,c.deps)){let d=QD(this);if(d===void 0)return No&&Uo("collectionFacet","declineStore"),l;c={worldVersion:u,factsHidden:r,staticView:o,deps:d},this._facetMemo=c}return c[e]={value:l,objectDeps:g},l}get count(){if(!this._optedOutOfCollection&&!this._declinedByHandler)return this._memoizedFacet("count",()=>{let e=this.operatorDefinition?.collection?.count;if(e!==void 0)return Tf(e(this));let i=this.operatorDefinition?.elementCount;return i!==void 0?i(this):this._broadcastCount()})}_broadcastCount(){if(!gI(this.type.type)||this.operatorDefinition?.broadcastable!==!0)return;let e=this.ops;if(e===void 0||s9n(this))return;let i=Xet(this),n;for(let r of e){if(!gI(r.type.type))continue;if(i&&Hr(r)){if(Het(r))continue;return}let o=r.count;if(o===void 0)return;if(n===void 0)n=o;else if(n!==o)return}return n}get staticShape(){if(this.isCollection)return super.staticShape;if(_n(this,"If")||_n(this,"Which"))return this._selectionShape();if(this.baseDefinition?.collection===void 0)return this._typeShape()}_typeShape(){if(!this._headHasSignature())return;let e=this._headResultType(),i=e!==void 0&&doe(e)!==void 0;if(!i&&!this.ops.some(Z9n)||i&&this.ops.some(w9n))return;let n=doe(this.type.type);if(n===void 0)return;let r=Bmi(n),o=this.count;return o===void 0?r:{...r,count:o}}_headResultType(){let e,i=this.operatorDefinition;if(i!==void 0){let n=i.signature?.type;e=n===void 0?void 0:De(n)}else{let n=this.valueDefinition;if(n===void 0)return;let r=De(n.type.type);e=y(n.value,"Function")&&EI(r)?n.value.type.type??r:r}if(e!==void 0)return Er(Sm(Koe(this,e)??e))}_headHasSignature(){if(this.operatorDefinition!==void 0)return!0;let e=this.valueDefinition;return e===void 0?!1:y(e.value,"Function")?!0:e.inferredType?!1:Rl(De(e.type.type))!==void 0}_selectionShape(){let e,i;if(_n(this,"If")){if(this.nops!==3)return;e=[this.op2,this.op3],i=[this.op1]}else if(_n(this,"Which")){let l=this.ops;if(l.length<2||l.length%2!==0)return;e=l.filter((g,u)=>u%2===1),i=l.filter((g,u)=>u%2===0)}else return;if(i.some(l=>ig(l.type.type)))return this._typeShape();let n=!0,r,o=!0,s=[],a=!0;for(let l of e){if(oAn(l.type.type))continue;let g=l.staticShape;if(g===void 0)return;let u=(U(l)?l.value:void 0)??l;if(Hr(u)||dt(u))return;let c=doe(l.type.type);if(c!==void 0&&typeof c!="string"&&c.kind==="tuple")return;g.indexed||(n=!1),g.elementType===void 0?a=!1:s.push(g.elementType),o?(r=g.count,o=!1):g.count!==r&&(r=void 0)}if(!o)return{indexed:n,count:r,elementType:a?sn(...s):void 0}}get isEmptyCollection(){if(!this.isCollection)return;let e=this.operatorDefinition?.collection?.isEmpty;if(e!==void 0)return this._memoizedFacet("isEmpty",()=>e(this))}get isFiniteCollection(){if(!this.isCollection)return;if(this._operator!=="Error"&&this._isLiteralData())return!0;let e=this.operatorDefinition?.collection?.isFinite;if(e!==void 0)return this._memoizedFacet("isFinite",()=>e(this))}get isEnumerableCollection(){if(Pl(this))return!1;if(this.baseDefinition?.collection!==void 0){if(this._optedOutOfCollection)return!1;let i=this.operatorDefinition?.collection?.isEnumerable;return i===void 0?!0:bb(this,()=>i(this))}let e=this.operatorDefinition?.canEnumerate;if(e!==void 0)return e(this);if(this.operatorDefinition===void 0)return!1;if(this.operatorDefinition.broadcastable===!0&&gI(this.type.type)){let i=!0,n=Xet(this);for(let r of this.ops){if(!gI(r.type.type)||n&&Het(r))continue;let o=r.isEnumerableCollection;if(o===!1)return!1;o===void 0&&(i=void 0)}return this._broadcastCount()===void 0||!ZNe(this)?void 0:i}return ig(this.type.type)?void 0:!1}each(){let e=this.engine;if(e._opensOperation(!1)){let i=QZ.forOperation(this,e.context?.lexicalScope),n=e._boxingState,r=n.withOperation(i,()=>this.each());return(function*(){try{for(;;){let o=n.withOperation(i,()=>r.next());if(o.done)return;yield o.value}}finally{n.withOperation(i,()=>r.return(void 0))}})()}return P2n(this,()=>this._eachInReadingContext())}_eachInReadingContext(){if(this._optedOutOfCollection)return(function*(){})();let e=Lmi(this,RCt);if(e!==void 0)return e.each();let i=this.operatorDefinition?.collection?.elementMemo===!0,n=this.engine;if(i){let l=Ahe(this);if(l?.complete){if(twn()&&iwn())try{if(this.isPure){let u=this.operatorDefinition?.collection?.iterator?.(this);if(u){let c=l.elements,d=0,I=u.next();for(;!I.done&&d<c.length;)I.value.isSame(c[d]),d+1,`${this.operator}`,d++,I=u.next();I.done===!0&&c.length,`${this.operator}`}}}finally{nwn()}let g=l.elements;return(function*(){let u=0;for(let c of g)(++u&255)===0&&Ht(n._deadlineFrame),yield c})()}}let r=i?A0i():void 0,o=this.operatorDefinition?.collection?.iterator?.(this);if(!o){let l=this.evaluate();if(l!==this&&(o=l.operatorDefinition?.collection?.iterator?.(l),!o&&!y(l)&&(o=l.each())),!o)return vDt(this,1)&&WC(),(function*(){})()}let s=this.engine,a=(function*(){let l=o.next(),g=0;for(;!l.done;)(++g&255)===0&&Ht(s._deadlineFrame),yield l.value,l=o.next()})();return i&&this.isFiniteCollection!==!1?gwn(this,a,r):a}at(e){return this.engine._opensOperation(!1)?this.engine._withOperation(this,()=>this.at(e)):bb(this,()=>this._atInReadingContext(e))}_atInReadingContext(e){if(this._optedOutOfCollection)return;let i=this.operatorDefinition?.collection?.at;if(!i){let r=this._structuralAt(e);return r===null?void 0:r??this._materializedAt(e)}let n=e;if(e<0){if(this.isFiniteCollection!==!0)return;let r=this.count;if(typeof r=="bigint"){let s=this.operatorDefinition?.collection?.atBigint;if(s===void 0||!Number.isInteger(e))return;let a=r+1n+BigInt(e);return a<1n?void 0:wS(()=>s(this,a))}let o=fa(this);if(o===void 0||!Number.isFinite(o)||(n=o+1+e,n<1))return}if(n>=1&&this.operatorDefinition?.collection?.elementMemo===!0){let r=dwn(this,n);return r!==void 0?r:Iwn(this,n,()=>wS(()=>i(this,n)))}return wS(()=>i(this,n))}_structuralAt(e){let i=this.operatorDefinition;if(i===void 0||i.elementAt===void 0&&!a9n(this)||!Number.isInteger(e)||!this.isValid||!this.isPure)return;let n=this.engine._cacheGeneration();if(!Zu("materializedat")){let l=_3(this._eagerSource,n);if(l.generation===n&&l.value!==null&&!l.inFlight)return}let r=this._transitivelyPure,o=this.engine._worldVersion;if((Zu("materializedat")||r.generation!==n||r.world!==o)&&(r.value=ur(this),r.generation=n,r.world=o),!r.value)return;let s=fa(this);if(s===void 0||!Number.isFinite(s))return;let a=e<0?s+1+e:e;return a<1||a>s?null:(i.elementAt!==void 0?i.elementAt(this,a):l9n(this,a))?.evaluate()}_materializedAt(e){if(!this.isValid||!gI(this.type.type)||!ZNe(this))return;let i=this.operatorDefinition?.canEnumerate?.(this);if(i===!1)return;let n=this.engine._cacheGeneration(),r=ku(),o=Zu("materializedat")?this.evaluate():uO(this._eagerSource,n,()=>this.evaluate(),void 0,this.engine);if(r.moved("host")){let s=_3(this._eagerSource,n);s.value=null,s.generation=void 0}if(i!==!0||o!==this&&o.isCollection,`${this.operator}`,o===this||y(o)&&o.operatorDefinition?.collection?.at===void 0){vDt(this,Math.abs(e))&&WC();return}return o.at(e)}get(e){if(this._optedOutOfCollection)return;let i=this.operatorDefinition?.collection?.at;if(i!==void 0){if(typeof e=="string")return bb(this,()=>i(this,e));if(dt(e))return bb(this,()=>i(this,e.string))}}indexWhere(e){if(this._optedOutOfCollection)return;let i=this.operatorDefinition?.collection?.indexWhere;if(i)return bb(this,()=>i(this,e));if(!this.isIndexedCollection||!this.isFiniteCollection)return;let n=1;for(let r of this.each()){if(e(r))return n;n+=1}}subsetOf(e,i){return this._optedOutOfCollection?!1:bb(this,()=>this.operatorDefinition?.collection?.subsetOf?.(this,e,i))}_spliceSpreadOps(){if(this._operator==="Function"||!this._ops.some(i=>i.operator==="Spread"))return null;let e=[];for(let i=0;i<this._ops.length;i++){let n=this._ops[i];if(n.operator!=="Spread"||!y(n)||n.nops!==1){e.push(n);continue}let r=n.op1.canonical.evaluate();if(y(r,"Tuple"))e.push(...r.ops);else{if(E(r)||dt(r)||y(r,"List"))return this.engine.typeError("tuple",r.type,n.op1);if(!r.isValid&&this._absorbsEvaluatedOperandError()){let o=Qs(r,{operator:this._operator,index:i+1});return o!==void 0?o:this}else return this}}return e}_refusedArgumentError(e){if(this._operator==="Apply"||!y(e,"Apply"))return;let i=e.ops;for(let n=1;n<i.length;n++){if(i[n].isValid)continue;let r=Qs(i[n],{operator:this._operator,index:n});if(r!==void 0)return r}}_evaluatedOperandResultError(e,i){let n=L0n(e);if(n===void 0||n===e||Dwi(e,n,2)>1)return;let r=Det.get(n),o=r===void 0||r.stamp<=i?-1:this._ops.indexOf(r.node);if(o<0&&(o=this._ops.findIndex(s=>U(s)&&(s.value===n||r!==void 0&&s.value===r.node))),!(o<0))return Zd(n,[{operator:this._operator,index:o+1}])}_operandValueTypeError(e){if(this._operator!=="Add"&&this._operator!=="Multiply"||!y(e,"Error")||XQ(e)!==void 0||this.engine._evalContextStack.some(o=>o.name==="call"))return;let i=e.op1;if(!y(i,"ErrorCode")||!dt(i.op1)||i.op1.string!=="incompatible-type")return;let n=j0n(e);if(n===void 0)return;let r=this._ops.indexOf(n);if(!(r<0))return Zd(e,[{operator:this._operator,index:r+1}])}_handlerOperandTypeError(e,i,n){if(!y(i,"Error")||XQ(i)!==void 0||n.length!==this._ops.length||e.lazy===!0||Ep(e))return;let r=i.op1;if(!y(r,"ErrorCode")||!dt(r.op1)||r.op1.string!=="incompatible-type")return;let o=mmi(i);if(o===void 0)return;let s=n.indexOf(o);if(!(s<0||n.indexOf(o,s+1)>=0)&&!this.engine._evalContextStack.some(a=>a.name==="call"))return Zd(i,[{operator:this._operator,index:s+1}])}_mayRefuseUnindexedSource(){if(!_O(this)||rFn.has(this._operator))return!1;let e=this._def??void 0;return!(e!==void 0&&Ti(e)&&e.operator.inspectsErrors)}_refusedUnindexedSourceError(e){if(!y(e)||e.operator!==this._operator)return;let i=e.ops;for(let n=0;n<i.length;n++){let r=i[n];if(!y(r,"Error")||r.nops!==2)continue;let o=r.op1;if(!y(o,"ErrorCode")||o.nops<2)continue;let[s,a]=o.ops;if(!dt(s)||s.string!=="incompatible-type"||!dt(a)||!a.string.startsWith("indexed_collection"))continue;let l=r.op2;if(!(!l.isCollection||l.isIndexedCollection))return Qs(r,{operator:this._operator,index:n+1})}}_liftedOperandError(e){if(this._absorbsEvaluatedOperandError())for(let i=0;i<e.length;i++){let n=e[i];if(n===this._ops[i]||n.isValid)continue;let r=Qs(n,{operator:this._operator,index:i+1});if(r!==void 0)return r}}_invalidValue(){let e=this._def??void 0;if(e===void 0)return this;if(this._holdsRefusedCall())return;if(oi(e)){if(!bCt(this,e.value)?.type.matches("function"))return;let n=this._operandErrorDisposition();return n==="evaluate"?void 0:n==="freeze"?this:n}if(Ti(e)&&e.operator instanceof nu&&e.operator._isLambda){let n=this._firstOperandError();if(n!==void 0)return n}if(Ti(e)&&e.operator.inspectsErrors||this._defersErrorAbsorption())return;let i=this._operandErrorDisposition();if(i!=="evaluate")return i==="freeze"||_O(this)?this:i}_frozenLiteralValue(e){let i=n=>!n.isValid&&!cP(n);if(this._operator==="List")return F2i(this.engine,this._ops,e??{},i);if(this._operator==="Set"&&!g9t(this._ops))return X2i(this.engine,this._ops,e??{},i)}async _frozenLiteralValueAsync(e){let i=n=>!n.isValid&&!cP(n);if(this._operator==="List")return D2i(this.engine,this._ops,e??{},i);if(this._operator==="Set"&&!g9t(this._ops))return H2i(this.engine,this._ops,e??{},i)}_operandErrorDisposition(){let e=this._firstOperandError();return e!==void 0?e:this._ops.some(i=>VRt(i)!==void 0)||age(this)?"evaluate":"freeze"}_absorbsErrorAfterHandler(){if(this.isValid)return!1;let e=this._def??void 0;return e===void 0||Ti(e)&&e.operator.inspectsErrors||_O(this)?!1:this._defersErrorAbsorption()||this._holdsRefusedCall()?!0:this._operandErrorDisposition()==="evaluate"}_absorbsEvaluatedOperandError(){let e=this._def??void 0;return e===void 0||Ti(e)&&e.operator.inspectsErrors||_O(this)?!1:!this._defersErrorAbsorption()}_defersErrorAbsorption(){return qIe(this)}_firstOperandError(){for(let e=0;e<this._ops.length;e++){let i=Qs(this._ops[e],{operator:this._operator,index:e+1});if(i!==void 0)return i}}_resultError(e,i){return y(e,"Error")?!this._defersErrorAbsorption()||_0n(e,this)?void 0:Zd(e,[this._deferredErrorFrame(e,i)]):Qs(e)}_deferredErrorFrame(e,i){let n=Det.get(e);if(n!==void 0&&n.stamp>i){let o=this._ops.indexOf(n.node);if(o>=0)return{operator:this._operator,index:o+1}}let r=ML(e);for(let o=0;o<this._ops.length;o++){let s=this._ops[o];if(s.isValid)continue;let a=VRt(s);if(a===void 0)continue;let l=ML(a);if(l.length===r.length&&l.every((g,u)=>g.isSame(r[u])))return{operator:this._operator,index:o+1}}return{operator:this._operator,index:1}}_computeValue(e){let i=this._computeValueUnabsorbed(e);if(this.isValid){let n=this._defersErrorAbsorption();return!n&&!this._absorbsEvaluatedOperandError()?this._mayRefuseUnindexedSource()?()=>{let r=i();return r.isValid?r:this._refusedUnindexedSourceError(r)??r}:i:()=>{let r=pne,o=i();return o.isValid?o:n?this._resultError(o,r)??o:this._refusedArgumentError(o)??this._evaluatedOperandResultError(o,r)??this.engine.withEvaluationContext(e,()=>this._operandValueTypeError(o))??Qs(o)??o}}return this._absorbsErrorAfterHandler()?()=>{let n=pne,r=i();return this._errorAfterHandler(r,n)??r}:this._mayRefuseUnindexedSource()?()=>{let n=i();return this._refusedUnindexedSourceError(n)??n}:i}_errorAfterHandler(e,i){if(!e.isValid&&this._holdsRefusedCall()&&!this._defersErrorAbsorption()&&this._recheckedTree()===this){let n=this._firstOperandError();if(n!==void 0)return n}return this._resultError(e,i)}_computeValueUnabsorbed(e){return()=>{if(Mc(this.engine._deadlineFrame,1023),!this._def)return this._freeHeadScope!==void 0?ySe(this,this.ops.map(L=>L.evaluate(Ru(e)))):this;if(!this.isValid&&this.operator!=="Program"){let L=this._invalidValue();if(L===this){let j=this._frozenLiteralValue(e);if(j!==void 0)return j}if(L!==void 0)return L}let i=this._spliceSpreadOps();if(i!==null)return Array.isArray(i)?this.engine.function(this.operator,i).evaluate(e):i;let n=e?.numericApproximation??!1,r=e?.materialization??!1;if(oi(this._def))return O9n(this,this._def.value,e);let o=this._def.operator;if(o.lazy===!0&&this._localScope===void 0){let L=JFt(this,o);if(L!==void 0)return L}if(o.broadcastable||Ep(o)){let L=h9n(this,o,j=>j.evaluate(e));if(L!==void 0)return L.evaluate(e)}let s=this.ops.some(L=>Gge(L)!==null)||this.operator==="Multiply"&&jNe(this.ops),a=o.broadcastExemptions.includes("evaluated-operands")&&this.ops.some(L=>y(L)&&!QI(L)),l=o.broadcastable&&!Ep(o)&&!a&&!e7(o,this.ops)&&this.ops.some(L=>wd(L))&&i3(o,this.ops)!=="veto"&&!fne(o,s,this.ops)&&!LCe(this.operator,this.ops),g=l===!0&&_Z(this.ops,Pa);if(g){let L=ec(this.engine,this.ops);if(L)return L}if(l&&!g){let L=o.operandRoles(this._ops),j=this._evaluatesExponentExactly(e)?[...B4e([this._ops[0]],e,this.operator,L),ASe(this._ops[1],YDt(this._ops[1],e),this.operator)]:B4e(this._ops,e,this.operator,L),O=this._liftedOperandError(j);if(O!==void 0)return O;if(this.operator==="Power"&&this._isBoundToLibraryDefinition()){let oe=_Ce(this.engine,j,e,this._ops[1]);if(oe!==void 0)return zFt(oe,e)}let Q=ec(this.engine,j)??ECe(this.operator,o,j);if(Q)return Q;let H=i3(o,j);if(H==="veto")return this._withSameBinding(j).evaluate(e);let _=n&&!Gue.has(this.operator)?j.map(oe=>oe.isLazyCollection&&yCe(this.engine,oe)||oe):j,$=LFt(_,L)?void 0:Il(this,()=>gz(this.engine,this.operator,_,Pa,n));if($)return $;let te=ZDt(_,H==="lift");if(te===void 0)return this._withSameBinding(j);let ee=[];for(;;){let oe=te.next();if(oe===void 0)return this._withSameBinding(j);if(oe.done)break;ee.push(this._withSameBinding(oe.value).evaluate(e))}return Q5(this.engine,this,this.engine._fn("List",ee))}if(aDt(this,o,this.ops)){let L=Fu(o),j=ec(this.engine,this.ops.filter((Q,H)=>L?.at(H).mappable===!0));if(j)return j;let O=o.operandRoles(this.ops);return this._withSameBinding(this.ops.map((Q,H)=>e4(O,H)?Q.evaluate(Ru(e)):Q))}let{plan:u,literal:c,declared:d}=CDt(this,o);if(u&&c&&hDt(this.ops,u,L=>wd(L))){let L=B4e(this._ops,e,this.operator,o.operandRoles(this._ops)),j=this._liftedOperandError(L);if(j!==void 0)return j;let O=GSe(this.engine,this.operator,c,d,u,L,Q=>wd(Q),e,this,this.ops);if(O)return O}if(!pz(this,e)){let L=lFn(this.operator,o,this._ops,j=>j.evaluate(Ru(e)));if(L!==void 0)return"error"in L?L.error:L.absent?GS(this.engine,this):this._withParseScope(()=>this.engine.function(this._operator,L.ops)).evaluate(e)}{let L=cFn(this,o,e);if(L!==void 0)return"error"in L?L.error:this._withParseScope(()=>this.engine.function(this._operator,L.ops)).evaluate(e)}let I=ett(this,o);if(I)return I;if(MDt(this,e))return this;if(r!==!1&&!o.evaluate&&this.isLazyCollection&&!SDt(this)&&!BDt(this)&&!WDt(this,o,e))return yFn(this,o,e);if(r===!1&&!o.evaluate&&this.isLazyCollection&&!pz(this,e)){let L=vNe(this);if(L)return L.evaluate(e)}if(n&&!o.evaluate&&this.isLazyCollection){let L=yCe(this.engine,this);if(L)return L}if(this._operator==="Mod"&&!n&&o._standardLibrary){let L=KVt(this.ops,this.engine);if(L!==void 0)return L}let h=this._evaluatesExponentExactly(e),m=n?kDt(o):void 0,p=(L,j)=>m!==void 0&&m(j)||h&&j===1?YDt(L,e):L.evaluate(Ru(e)),f=n&&_n(this,"Divide")?tVt():void 0,C=n&&_n(this,"Tuple")?[]:void 0,A=uwi(this,(L,j)=>{f?.capture(L,j);let O=C&&iVt(L),Q=m!==void 0&&m(j)||h&&j===1?p(L,j):PZn(this,L)??p(L,j);return O!==void 0&&E(Q)&&Q.isSame(O.N())&&(C[j]={exact:O,value:Q}),Q});if(f!==void 0&&(A=f.operands(A)),this.isValid?this._absorbsEvaluatedOperandError():this._absorbsErrorAfterHandler()&&!this._defersErrorAbsorption())for(let L=0;L<A.length;L++){if(A[L].isValid||this._holdsRefusedOperand(A,L))continue;let j=Qs(A[L],{operator:this._operator,index:L+1});if(j!==void 0)return j}let b,v=!1,G=()=>(v||(v=!0,b=o instanceof nu?Koe(this,o.signature.type):void 0),b),w=Ep(o);if(o instanceof nu&&o.lazy!==!0&&!w&&A.some(L=>!y(L)&&L.isNaN===!0)&&!(o.broadcastable===!0&&A.some(L=>L.isCollection||L.type.matches(Yr)))){let L=G(),j=!1;for(let O=0;O<A.length;O++){if(A[O].isNaN!==!0)continue;let Q=o.resolvedNanBehaviorAt(O,L);if(Q==="reject")return this.engine.error(["unexpected-argument",A[O].toString()]);Q==="propagate"&&(j=!0)}if(j&&!(o.resolvedMissingBehavior==="reject"&&A.some(xl)))return this.engine.NaN}if(o instanceof nu&&o.lazy!==!0&&!w&&(o.requires!==void 0||o.definedWhen!==void 0)&&!(o.broadcastable===!0&&A.some(L=>L.isCollection||L.type.matches(Yr)))){let L;try{L=o.requires?.(A)}catch{L=void 0}if(L===!1)return this.engine.error(["evaluation-error",`the arguments do not satisfy the precondition of ${this.operator}`]);let j;try{j=o.definedWhen?.(A)}catch{j=void 0}if(j===!1){let O=G(),Q=Er(O??o.signature.type)??"unknown";return ie(Q,"number")?this.engine.NaN:this.engine.Missing}}if(o instanceof nu){let L=o.resolvedMissingBehavior;if((L==="propagate"||L==="reject")&&(o.broadcastable?due(A):A.some((j,O)=>(L==="reject"||o.stripsMissingAt(O))&&xl(j))))return L==="reject"?this.engine.error(["unexpected-argument",(A.find(xl)??this.engine.Missing).toString()]):GS(this.engine,this);if(L==="pass-through"){let j=A.findIndex((O,Q)=>xl(O)&&o.refusesAbsentOperandAt(Q));if(j>=0)return Zd(this.engine.typeError(o.declaredParameterTypeAt(j)??"value",A[j].type,A[j]),[{operator:this._operator,index:j+1}])}}let x=L=>DRt(L)||o.lazy!==!0&&BM(L),N=o.broadcastable&&!o.broadcastExemptions.includes("evaluated-operands")&&!e7(o,A)&&i3(o,A)!=="veto"&&A.some(Pa)&&!fne(o,!1,A)&&!LCe(this.operator,A)&&A.some(x),S=N&&_Z(A,Pa);if(S){let L=ec(this.engine,A);if(L)return L}if(N&&!S){if(this.operator==="Power"&&this._isBoundToLibraryDefinition()){let Q=_Ce(this.engine,A,e,this._ops[1]);if(Q!==void 0)return zFt(Q,e)}let L=ec(this.engine,A)??ECe(this.operator,o,A);if(L)return L;let j=Il(this,()=>gz(this.engine,this.operator,HFt(this,A,n)??A,Pa,n));if(j)return j;let O=(i3(o,A)==="lift"?$et:zQ)(JCe(this,A,n)??A);if(O){let Q=[];for(;;){let{done:H,value:_}=O.next();if(H)break;Q.push(this._withSameBinding(_).evaluate(e))}return Q5(this.engine,this,this.engine._fn("List",Q),A)}}let M=XFt(this,o,JCe(this,A,n)??A);if(M!==void 0)return Array.isArray(M)?this.engine._fn("Tuple",M.map(L=>this._withSameBinding(L).evaluate(e))):M;if(u&&c){let L=GSe(this.engine,this.operator,c,d,u,A,x,e,this,A.length===this.ops.length?this.ops:void 0);if(L)return L}if(A.some(L=>y(L,"Which")||y(L,"List")||y(L,"If")&&L.nops===2)){let L=MCt(EFt(this,o,A,e),e);if(L)return L}if(o.lazy!==!0){let L=wDt(this.engine,o,A);if(L!==void 0)return L}let R=$le(o)?l9t(this.engine,A,n):A;if(this.engine.strict&&o.lazy!==!0&&o.evaluate!==void 0){let L=GDt(this.engine,o,R);if(L!==void 0)return L;if(nDt(o,A))return this._withSameBinding(A)}let Y=this._localScope!==void 0;Y&&this.engine._pushEvalContext(BL(this.engine.context?.lexicalScope,this._localScope));let k=R,X=itt(o,k),T=Eoe(o),V=this._hasHostHandler(o)?lkt(this.engine):void 0,K;try{let L=this._kindApplyAnswer(o,k,A,n);if(L==="unevaluated")K=void 0;else if(L!==void 0&&"value"in L)K=L.value;else{let j={numericApproximation:n,engine:this.engine,materialization:r,expression:this,precision:n?this.engine._requestedPrecision??this.engine.precision:void 0,effects:this.engine._evaluationEffects??this.engine.effects},O=L?.operands??k;s6e();try{K=this._inOwnBinding(()=>{let Q=o.evaluate?.(O,j);return Q===void 0&&o.evaluate!==void 0&&!rwe(X)&&A5(T)===void 0?kFn(this,o,O,j,o.evaluate):Q})}finally{a6e()}K=Q$e(this.engine,this._operator,"evaluate",o.evaluate,K,()=>A),K=this._handlerOperandTypeError(o,K,O)??K}}catch(L){CRt(L,this._operator,this.sourceOffsets),K=yDt(this.engine,L,o,this._operator)}finally{Y&&this.engine._popEvalContext(),V!==void 0&&gkt(this.engine,V)}rwe(X)?K=A5(X):K??=A5(T);let J=K??((Y||o.collection?.elementMemo===!0&&!this.isPure)&&o.evaluate===void 0&&this.isCanonical&&A.every((L,j)=>L===this._ops[j])?this:this._withParseScope(()=>Il(this,()=>this.engine.function(this._operator,A)))),q=NDt(J);if(q!==J)return q;let P=AFn(J,e,FDt(o,this._operator,J));return P!==J?P:(C&&vYt(J,C,A,K===void 0),n?Z3t(this.engine,this._operator,A,J):J)}}_kindApplyAnswer(e,i,n,r){let o=hwi(this);if(o.length===0&&(o=gVn(this,i)),o.length!==0)return sBn(this.engine,this._operator,i,n.length===this.ops.length?this.ops:void 0,r,e.broadcastable===!0?[]:o)}_computeValueAsync(e,i){let n=this._computeValueAsyncUnabsorbed(e,i);if(this.isValid){let r=this._defersErrorAbsorption();return!r&&!this._absorbsEvaluatedOperandError()?this._mayRefuseUnindexedSource()?async()=>{let o=await n();return o.isValid?o:this._refusedUnindexedSourceError(o)??o}:n:async()=>{let o=pne,s=await n();return s.isValid?s:r?this._resultError(s,o)??s:this._refusedArgumentError(s)??this._evaluatedOperandResultError(s,o)??this.engine.withEvaluationContext(e,()=>this._operandValueTypeError(s))??Qs(s)??s}}return this._absorbsErrorAfterHandler()?async()=>{let r=pne,o=await n();return this._errorAfterHandler(o,r)??o}:this._mayRefuseUnindexedSource()?async()=>{let r=await n();return this._refusedUnindexedSourceError(r)??r}:n}_computeValueAsyncUnabsorbed(e,i){let n=async r=>{if(Mc(this.engine._deadlineFrame,1023),!this._def)return this._freeHeadScope!==void 0?oDt(this,e):this;if(!this.isValid&&this.operator!=="Program"){let ee=this._invalidValue();if(ee===this){let oe=await this._frozenLiteralValueAsync(e);if(oe!==void 0)return oe}if(ee!==void 0)return ee}let o=this._spliceSpreadOps();if(o!==null)return Array.isArray(o)?this.engine.function(this.operator,o).evaluateAsync(e):o;let s=e?.numericApproximation??!1;if(oi(this._def))return K9n(this,this._def.value,e);let a=this._def.operator;if(a.lazy===!0&&this._localScope===void 0){let ee=JFt(this,a);if(ee!==void 0)return ee}let l=!r&&(a.broadcastable||Ep(a))?m9n(this,a,ee=>ee.evaluateAsync(e)):void 0;if(l!==void 0){let ee=await l;if(ee===void 0)return this.engine.withEvaluationContext(e,()=>n(!0));if(y(ee,"If")&&ee.nops===2&&s9e.has(ee.op2)&&Qs(ee.op1)===void 0&&!["True","False","Missing"].some(oe=>U(ee.op1,oe))){let oe=await ee.op2.evaluateAsync(e);return this.engine._fn("If",[ee.op1,oe]).evaluateAsync(e)}return ee.evaluateAsync(e)}let g=this.ops.some(ee=>Gge(ee)!==null)||this.operator==="Multiply"&&jNe(this.ops),u=(a?.broadcastExemptions.includes("evaluated-operands")??!1)&&this.ops.some(ee=>y(ee)&&!QI(ee)),c=a?.broadcastable&&!Ep(a)&&!u&&!e7(a,this.ops)&&this.ops.some(ee=>wd(ee))&&i3(a,this.ops)!=="veto"&&!fne(a,g,this.ops)&&!LCe(this.operator,this.ops),d=c===!0&&_Z(this.ops,Pa);if(d){let ee=ec(this.engine,this.ops);if(ee)return ee}if(c&&!d){let ee=a.operandRoles(this._ops),oe=this._evaluatesExponentExactly(e)?[...await S4e([this._ops[0]],e,this.operator,ee),ASe(this._ops[1],await VDt(this._ops[1],e),this.operator)]:await S4e(this._ops,e,this.operator,ee),se=this.operator==="Power"&&this._isBoundToLibraryDefinition(),ce=se&&g9n(oe,this._ops[1])?await oe[0].evaluateAsync(Ru(e)):void 0;return this.engine.withEvaluationContext(e,()=>{let de=this._liftedOperandError(oe);if(de!==void 0)return de;if(se){let $e=_Ce(this.engine,oe,e,this._ops[1],ce);if($e!==void 0)return KFt($e,e)}let Ie=ec(this.engine,oe)??ECe(this.operator,a,oe);if(Ie)return Ie;let Ce=i3(a,oe);if(Ce==="veto")return this._withSameBinding(oe).evaluateAsync(e);let we=s&&!Gue.has(this.operator)?oe.map($e=>$e.isLazyCollection&&yCe(this.engine,$e)||$e):oe,xe=LFt(we,ee)?void 0:Il(this,()=>gz(this.engine,this.operator,we,Pa,s));if(xe)return xe;let Fe=ZDt(we,Ce==="lift");if(Fe===void 0)return this._withSameBinding(oe);let Je=[];for(;;){let $e=Fe.next();if($e===void 0)return this._withSameBinding(oe);if($e.done)break;Je.push($e.value)}let tt=Je.map($e=>this._withSameBinding($e).evaluateAsync(e));return Promise.all(tt).then($e=>this.engine.withEvaluationContext(e,()=>Q5(this.engine,this,this.engine._fn("List",$e))))})}if(aDt(this,a,this.ops)){let ee=Fu(a),oe=ec(this.engine,this.ops.filter((de,Ie)=>ee?.at(Ie).mappable===!0));if(oe)return oe;let se=a.operandRoles(this.ops),ce=await Promise.all(this.ops.map((de,Ie)=>e4(se,Ie)?de.evaluateAsync(Ru(e)):de));return ds(this.engine,e?._effects??this.engine._evaluationEffects??this.engine.effects,()=>this._withSameBinding(ce),e?._contextStack,e?._precisionWindow)}let{plan:I,literal:h,declared:m}=CDt(this,a);if(I&&h&&hDt(this.ops,I,ee=>wd(ee))){let ee=await S4e(this._ops,e,this.operator,a.operandRoles(this._ops)),oe=this._liftedOperandError(ee);if(oe!==void 0)return oe;let se=await NSe(this.engine,this.operator,h,m,I,ee,ce=>wd(ce),e,this,this.ops);if(se)return se}if(!pz(this,e)){let ee=await gFn(this.operator,a,this._ops,oe=>oe.evaluateAsync(Ru(e)));if(ee!==void 0)return"error"in ee?ee.error:ee.absent?GS(this.engine,this):await this.engine.withEvaluationContext(e,()=>this._withParseScope(()=>this.engine.function(this._operator,ee.ops))).evaluateAsync(e)}{let ee=await dFn(this,a,e);if(ee!==void 0)return"error"in ee?ee.error:await this.engine.withEvaluationContext(e,()=>this._withParseScope(()=>this.engine.function(this._operator,ee.ops))).evaluateAsync(e)}let p=ett(this,a);if(p)return p;let f=e?.materialization??!1;if(MDt(this,e))return this;if(f!==!1&&!a.evaluate&&this.isLazyCollection&&!SDt(this)&&!BDt(this)&&!WDt(this,a,e))return await vFn(this,a,e);if(f===!1&&!a.evaluate&&this.isLazyCollection&&!pz(this,e)){let ee=vNe(this);if(ee)return await ee.evaluateAsync(e)}if(s&&!a.evaluate&&this.isLazyCollection){let ee=this.engine.withEvaluationContext(e,()=>yCe(this.engine,this));if(ee)return ee}if(this._operator==="Mod"&&!s&&a._standardLibrary){let ee=KVt(this.ops,this.engine);if(ee!==void 0)return ee}let C=this._evaluatesExponentExactly(e),A=s?kDt(a):void 0,b=ee=>i?.has(ee)&&!tM(ee,!0)?I0i(i,ee):void 0,v=s&&_n(this,"Divide")?tVt():void 0,G=s&&_n(this,"Tuple")?[]:void 0,w=await lVn(this,async(ee,oe)=>{v!==void 0&&this.engine.withEvaluationContext(e,()=>v.capture(ee,oe));let se=G&&this.engine.withEvaluationContext(e,()=>iVt(ee)),ce=A!==void 0&&A(oe)||C&&oe===1?await VDt(ee,e):b(ee)??await ee.evaluateAsync(Ru(e));return se!==void 0&&E(ce)&&this.engine.withEvaluationContext(e,()=>{ce.isSame(se.N())&&(G[oe]={exact:se,value:ce})}),ce},e?.signal);if(v!==void 0&&(w=this.engine.withEvaluationContext(e,()=>v.operands(w))),this.isValid?this._absorbsEvaluatedOperandError():this._absorbsErrorAfterHandler()&&!this._defersErrorAbsorption())for(let ee=0;ee<w.length;ee++){if(w[ee].isValid||this._holdsRefusedOperand(w,ee))continue;let oe=Qs(w[ee],{operator:this._operator,index:ee+1});if(oe!==void 0)return oe}let x,N=!1,S=()=>(N||(N=!0,x=a instanceof nu?Koe(this,a.signature.type):void 0),x),M=Ep(a);if(a instanceof nu&&a.lazy!==!0&&!M&&w.some(ee=>!y(ee)&&ee.isNaN===!0)&&!(a.broadcastable===!0&&w.some(ee=>ee.isCollection||ee.type.matches(Yr)))){let ee=S(),oe=!1;for(let se=0;se<w.length;se++){if(w[se].isNaN!==!0)continue;let ce=a.resolvedNanBehaviorAt(se,ee);if(ce==="reject")return this.engine.error(["unexpected-argument",w[se].toString()]);ce==="propagate"&&(oe=!0)}if(oe&&!(a.resolvedMissingBehavior==="reject"&&w.some(xl)))return this.engine.NaN}if(a instanceof nu&&a.lazy!==!0&&!M&&(a.requires!==void 0||a.definedWhen!==void 0)&&!(a.broadcastable===!0&&w.some(ee=>ee.isCollection||ee.type.matches(Yr)))){let ee;try{ee=a.requires?.(w)}catch{ee=void 0}if(ee===!1)return this.engine.error(["evaluation-error",`the arguments do not satisfy the precondition of ${this.operator}`]);let oe;try{oe=a.definedWhen?.(w)}catch{oe=void 0}if(oe===!1){let se=S(),ce=Er(se??a.signature.type)??"unknown";return ie(ce,"number")?this.engine.NaN:this.engine.Missing}}if(a instanceof nu){let ee=a.resolvedMissingBehavior;if((ee==="propagate"||ee==="reject")&&(a.broadcastable?due(w):w.some((oe,se)=>(ee==="reject"||a.stripsMissingAt(se))&&xl(oe))))return ee==="reject"?this.engine.error(["unexpected-argument",(w.find(xl)??this.engine.Missing).toString()]):GS(this.engine,this);if(ee==="pass-through"){let oe=w.findIndex((se,ce)=>xl(se)&&a.refusesAbsentOperandAt(ce));if(oe>=0)return Zd(this.engine.typeError(a.declaredParameterTypeAt(oe)??"value",w[oe].type,w[oe]),[{operator:this._operator,index:oe+1}])}}let R=ee=>DRt(ee)||a.lazy!==!0&&BM(ee),Y=this.engine.withEvaluationContext(e,()=>{let ee=a.broadcastable&&!a.broadcastExemptions.includes("evaluated-operands")&&!e7(a,w)&&i3(a,w)!=="veto"&&w.some(Pa)&&!fne(a,!1,w)&&!LCe(this.operator,w)&&w.some(R),oe=ee&&_Z(w,Pa);if(oe){let se=ec(this.engine,w);if(se)return se}if(ee&&!oe){if(this.operator==="Power"&&this._isBoundToLibraryDefinition()){let Ie=_Ce(this.engine,w,e,this._ops[1]);if(Ie!==void 0)return KFt(Ie,e)}let se=ec(this.engine,w)??ECe(this.operator,a,w);if(se)return se;let ce=Il(this,()=>gz(this.engine,this.operator,HFt(this,w,s)??w,Pa,s));if(ce)return ce;let de=(i3(a,w)==="lift"?$et:zQ)(JCe(this,w,s)??w);if(de){let Ie=[];for(;;){let{done:Ce,value:we}=de.next();if(Ce)break;Ie.push(this.engine._fn(this.operator,we).evaluateAsync(e))}return Promise.all(Ie).then(Ce=>Q5(this.engine,this,this.engine._fn("List",Ce),w))}}});if(Y!==void 0)return Y;if(a){let ee=XFt(this,a,JCe(this,w,s)??w);if(ee!==void 0){if(!Array.isArray(ee))return ee;let oe=await Promise.all(ee.map(se=>this._withSameBinding(se).evaluateAsync(e)));return this.engine._fn("Tuple",oe)}}if(I&&h){let ee=await NSe(this.engine,this.operator,h,m,I,w,R,e,this,w.length===this.ops.length?this.ops:void 0);if(ee)return ee}if(w.some(ee=>y(ee,"Which")||y(ee,"List")||y(ee,"If")&&ee.nops===2)){let ee=a.lazy===!0&&this.engine._hasAsyncOnlyOperator&&!a.selectsOperands&&!a.scoped&&a.holdClass!=="quote"&&qwi(this.operator,a)?await aZe(w,e):w,oe=await WCt(this.engine,EFt(this,a,ee,e),e);if(oe)return oe;w=ee}if(a.lazy!==!0){let ee=wDt(this.engine,a,w);if(ee!==void 0)return ee}let k=$le(a,!0)?l9t(this.engine,w,s):w;if(this.engine.strict&&a.lazy!==!0&&(a.evaluateAsync!==void 0||a.evaluate!==void 0)){let ee=GDt(this.engine,a,k);if(ee!==void 0)return ee;if(nDt(a,w))return this._withSameBinding(w)}let X=this._localScope!==void 0,T=this.engine,V=e?._effects??T._evaluationEffects??T.effects,K=X?dk(e?._contextStack??T._evalContextStack):e?._contextStack;X&&ds(T,V,()=>T._pushEvalContext(BL(T.context?.lexicalScope,this._localScope),void 0),K,e?._precisionWindow);let J=X?K[K.length-1]:void 0,q,P=!1,L,j,O,Q=!1,H=k;try{let ee={numericApproximation:s,engine:T,signal:e?.signal,_effects:V,_contextStack:K,_precisionWindow:e?._precisionWindow,materialization:e?.materialization,expression:this,precision:s?e?._precisionWindow?.requested??T._requestedPrecision??T.precision:void 0,effects:V},oe=a.lazy===!0&&a.evaluateAsync===void 0&&!a.selectsOperands&&!a.scoped&&a.holdClass!=="quote",se=k,ce=!1;if(oe&&a.evaluatesOperands&&a.evaluate!==void 0&&!s){let Ie={...Ru(e),_effects:V,_contextStack:K,_precisionWindow:e?._precisionWindow},Ce=[];for(let we of w)Ce.push(await we.evaluateAsync(Ie));se=Ce.map((we,xe)=>xl(we)?w[xe]:we),this.engine._hasAsyncOnlyOperator&&(se=await aZe(se,e)),ce=!0}else this.engine._hasAsyncOnlyOperator&&oe&&(se=await aZe(w,e));q=await ds(T,V,()=>{let Ie=T._numericRequest;T._numericRequest=s,s6e();try{let Ce=this._kindApplyAnswer(a,se,w,s);if(Ce==="unevaluated")return;if(Ce!==void 0&&"value"in Ce)return Ce.value;if(Ce!==void 0&&(se=Ce.operands),Q=!0,H=a.evaluateAsync!==void 0&&Ce===void 0?k:se,a.evaluateAsync!==void 0){let $e=Eoe(a),ut=this._isHostDefinition(a,!0)?T._persistentEvaluationVersion:void 0,ve;try{ve=a.evaluateAsync(Ce!==void 0?se:k,ee)}catch(je){throw ut!==void 0&&T._persistentEvaluationVersion!==ut&&K1(T),je}return j=A5($e),ut===void 0?ve:Promise.resolve(ve).finally(()=>{T._persistentEvaluationVersion!==ut&&K1(T)})}let we=a.evaluate?.applyAwaiting;if(we!==void 0)return we(se,ee);let xe=itt(a,se),Fe=Eoe(a),Je=this._hasHostHandler(a)?lkt(T):void 0,tt=!1;try{let $e=this._inOwnBinding(()=>a.evaluate?.(se,ee));return tt=$e===void 0,$e}finally{Je!==void 0&&gkt(T,Je),P=rwe(xe),P?L=A5(xe):tt&&(L=A5(Fe),P=L!==void 0)}}finally{O=a6e(),T._numericRequest=Ie}},K,e?._precisionWindow);let de=(Ie,Ce)=>ds(T,V,()=>this._handlerOperandTypeError(a,Ie,Ce),K,e?._precisionWindow)??Ie;Q&&(q=de(q,H)),P?q=L:q??=j,q===void 0&&Q&&!P&&(q=de(await YFn(this,a,se,O,{...e,_effects:V,_contextStack:K},ee),se)),q===void 0&&ce&&(q=T._fn(this._operator,[...se]))}catch(ee){CRt(ee,this._operator,this.sourceOffsets),q=yDt(this.engine,ee,a,this._operator),P&&(q=L)}finally{J&&ds(T,V,()=>T._removeEvalContext(J),K,e?._precisionWindow)}let _=ee=>ds(T,V,ee,K,e?._precisionWindow),$=_(()=>q??((X||a.collection?.elementMemo===!0&&!this.isPure)&&a.evaluate===void 0&&a.evaluateAsync===void 0&&this.isCanonical&&w.every((ee,oe)=>ee===this._ops[oe])?this:this._withParseScope(()=>Il(this,()=>T.function(this._operator,w))))),te=_(()=>NDt($));if(te!==$)return te;if((e?.materialization??!1)!==!1){let ee=await bFn($,{...e,_effects:V,_contextStack:K},FDt(a,this._operator,$));if(ee!==$)return ee}return G&&_(()=>vYt($,G,w,q===void 0)),s?_(()=>Z3t(T,this._operator,w,$)):$};return()=>n(!1)}},o9n=Us.prototype.evaluate;











var Gue=new Map([["Floor","integer"],["Ceil","integer"],["Truncate","integer"],["Fract","integer"],["Round","half"],["Sign","zero"],["Heaviside","zero"],["Mod","quotient"]]);





var TFt=new WeakSet;









var d9n=Si("matrix");







var s9e=new WeakSet;







var f9n=class{constructor(t){this.x=t}x;get type(){return this.x.type.type}get isSymbol(){return U(this.x)}get isApplication(){return y(this.x)}get declaredTopSymbol(){if(!U(this.x))return!1;let t=this.x.valueDefinition;if(t===void 0||t.inferredType===!0)return!1;let e=De(this.x.type.type);return e==="any"||e==="value"}get topTypedBlockLocal(){return npi(this.x)}get isCollection(){return this.x.isCollection}get finiteBroadcastParticipant(){return wd(this.x)}get tuple(){return Hr(this.x)}get textAtom(){return Wc(this.x)}get tensorShape(){return Gge(this.x)!==null}get matrixFact(){return this.x.type.facts.matrix}get typeIsUnknown(){return this.x.type.isUnknown}get holdsUnindexedCollection(){return Pwi(this.x)}};


var Uwi=new Set(["And","Or","Not","Xor","Nand","Nor","Implies","Equivalent"]);







var A9n={Tabulate:[0]},b9n=new Set(["PointX","PointY","PointZ"]);


var jFt=class{constructor(t){this.x=t}x;get type(){return this.x.type.type}get participates(){return!M4e(this.x)&&!Uqe(this.x)&&y9n(this.x)}get possiblyCollectionTyped(){return Uqe(this.x)?!1:she(this.x)||M4e(this.x)}get holdsUnindexedCollection(){return Pwi(this.x)}get unknownCapture(){return M4e(this.x)}};














var oGi=8;


















var tDt=new WeakMap;







var iDt=new WeakMap;












var yCt=new WeakMap,rDt=new WeakMap,L9n=65536,E9n=1e3;




















var _et={mappable:!1},lDt=new WeakMap;






















































var fDt=new WeakMap;
var BCt=new WeakSet;







var nFn=new Set(["Less","LessEqual","Greater","GreaterEqual"]);


var rFn=new Set(["List","Set","Tuple"]);



var xDt=new WeakMap;


var oFn=new Map([["Norm","missing"],["Dot","missing"],["Distance","missing"],["PointX","nan"],["PointY","nan"],["PointZ","nan"]]);
























var pFn=16;





var RDt=new WeakMap;



var ttt=new Set(["Tuple","Pair","Triple","Set","List"]);











var ntt=new WeakMap;




var rtt=class OGi{constructor(e){this.iter=e}iter;pulled=[];ended=!1;failed=!1;error;incomplete=!1;static of(e){let i=fl(),n=new OGi(e.each());return fl()!==i&&(n.incomplete=!0),n}walk(){let e=0,i={next:()=>{if(e<this.pulled.length)return{done:!1,value:this.pulled[e++]};if(this.failed)throw this.error;if(this.ended)return{done:!0,value:void 0};let n,r=fl();try{n=this.iter.next()}catch(o){throw this.ended=this.failed=!0,this.error=o,o}finally{fl()!==r&&(this.incomplete=!0)}return n.done?(this.ended=!0,{done:!0,value:void 0}):(this.pulled.push(n.value),e+=1,n)},return:()=>(this.close(),{done:!0,value:void 0}),[Symbol.iterator]:()=>i};return i}close(){this.ended||(this.ended=!0,this.iter.return?.(void 0))}};





ZRn({mappableSlot:t=>{let e=Fu(t);return e===void 0?"no-plan":i=>e.at(i).mappable},mapsOneRank:xGi,slotElement:NGi,broadcastsOverTuples:wue,typesTupleArmsAsCells:Hwi,isLambda:t=>Lhe(t),lambdaCallType:x9n});






var MSe;











var eR="Self";



var YZ=class extends Error{code;detail;constructor(e,i){super(`${e}: ${i}`),this.code=e,this.detail=i}};









var TDt=new WeakMap;














































var Gm="__get__",r0="__set__";



var jDt=new WeakMap;












var HCt=BIt,gtt=jIi;







var h1i=new WeakMap;


var PDt=new WeakMap,pDn=256;









var TCt="ProtocolDefault";












































var qDt=new WeakMap;
















var N9e=new WeakSet;cN(N9e);

var utt=new WeakMap;

var qDn=new WeakMap;
var Mue=new WeakMap,Wue=new WeakMap;cN(Mue);cN(Wue);






var fz="\x1B[0m",R1i="\x1B[30;1m",rXt="\x1B[34;1m",oXt="\x1B[36;1m",V4e="\x1B[1m";
var aXn=new Set(["Sin","Cos","Tan","Cot","Sec","Csc"]);


var gXn=lXn,Joe=new WeakMap,_Ct=new WeakMap;














var yXn=new Set(["Add","Multiply","List","Tuple"]);

var ZW,UCe=0,p_=0,owe=0,cO=!1;
var aXt=100,lXt=1e5,vXn=250;
var E9=new WeakMap;
var X1i=new WeakSet;

































var ctt=new Set,xK=new WeakMap;

var _oe=new WeakMap;






bCn(QCt,Phe);


var E1i=class{parent;bindings;_narrowings=new Map;_borrowed;_disposed=!1;constructor(t){this.parent=t,this.bindings=new Map}declarations(){let t=[...this.bindings.keys()].sort();return Object.freeze(t.map(e=>{let i=this.bindings.get(e);return Object.freeze({name:e,type:OXn(i),inferred:PXn(i),def:i})}))}narrowings(){let t=[...this._narrowings.values()].sort((e,i)=>e.name<i.name?-1:e.name>i.name?1:0);return Object.freeze(t.map(e=>Object.freeze({...e})))}dispose(){if(!this._disposed){this._disposed=!0;for(let[t,e]of this.bindings)oi(e)&&!this._borrowed?.has(t)&&e.value._releaseConfigurationChange?.()}}_recordNarrowing(t,e,i,n){if(i===n||i.toString()===n.toString()||this.bindings.get(t)===e)return;let r=this.parent,o=!1;for(;r;){if(r.bindings.get(t)===e){o=!0;break}r=r.parent}if(!o)return;let s=this._narrowings.get(t);s?s.to=n:this._narrowings.set(t,{name:t,from:i,to:n,def:e})}};



var Rue=new WeakMap,qCt=!1;
var _1i=class extends Error{code="read-only-import";importName;constructor(t){super(`Cannot write "${t}": it is an imported name`),this.name="ReadOnlyImportError",this.importName=t}};












var tHn=new Map([["Solve",{first:1}],["NSolve",{first:1}],["FindRoot",{first:1,last:1}],["FindFit",{first:2,last:3}],["Limit",{first:1,last:1,when:t=>{let e=t[1];return t.length===2?e.operator==="To":(t.length===3||t.length===4)&&t[0].operator!=="Function"&&e.symbol!==void 0&&iHn(t[0],e.symbol)}}]]);



var TP=new Set;









var IXt=new WeakMap;
var mHn={split:"StringSplit",push:"Append",ceiling:"Ceil",some:"Any",every:"All",total:"Sum",select:"Filter",cases:"Filter",memberq:"Contains",accumulate:"Scan",randomreal:"Random",randominteger:"Random",nest:"Iterate",nestlist:"Iterate"};


















var NHn=()=>{};














































var n0t="untyped-input",_Hn="unsettled-shape",jHn="union-dispatch",OHn="static-type-error",f2=class extends Error{diagnostic;constructor(e){super(e.message),this.name="CompileDeclineError",this.diagnostic=e}},AXt=class extends f2{constructor(t){super(t),this.name="KindDeclineError"}};



var Ooe=[];








var bXt=["sampler2D"];



































var hTn=["strict","complex","auto","bigint"],mTn={target:"compile to a built-in target with the option `to` ('javascript', 'glsl' or 'interval-js')",functions:"define the function in the engine with a body, or give its operator a `compile` handler that returns an expression",operators:"the operators of a target are not configurable",imports:"the compiled code is self-contained",preamble:"put the definitions in the host code that uses the result",strictTypes:"read the `provenance` of each entry of `freeSymbolTypes` in the result",broadcast:"`broadcast()` of the result needs no option"};


var NK;
var gwe;
var uwe;






















var f_=1e-6;




var GXt=.02,xXt=1e-4;










var MTn=[{id:"pink",name:"Pink",colors:{mid:{lightness:69,chroma:.202,hue:7.4}}},{id:"red",name:"Red",colors:{lightest:{lightness:97,chroma:.2,hue:30},mid:{lightness:62,chroma:.25,hue:30},darkest:{lightness:38,chroma:.16,hue:25}}},{id:"brown",name:"Brown",colors:{lightest:{lightness:95,chroma:.02,hue:72},mid:{lightness:59,chroma:.2,hue:73},darkest:{lightness:34,chroma:.061,hue:73}}},{id:"orange",name:"Orange",colors:{lightest:{lightness:97,chroma:.06,hue:82},mid:{lightness:68,chroma:.21,hue:56},darkest:{lightness:47,chroma:.18,hue:35}}},{id:"yellow",name:"Yellow",colors:{lightest:{lightness:99,chroma:.11,hue:102},mid:{lightness:92,chroma:.3,hue:104},darkest:{lightness:75,chroma:.42,hue:85}}},{id:"lime",name:"Lime",colors:{mid:{lightness:65,chroma:.26,hue:131}}},{id:"green",name:"Green",colors:{mid:{lightness:65,chroma:.22,hue:144}}},{id:"teal",name:"Teal",colors:{mid:{lightness:65,chroma:.34,hue:192.6}}},{id:"cyan",name:"Cyan",colors:{lightest:{lightness:99,chroma:.11,hue:195},mid:{lightness:66,chroma:.11,hue:210},darkest:{lightness:46,chroma:.11,hue:210}}},{id:"blue",name:"Blue",colors:{lightest:{lightness:98,chroma:.25,hue:240},mid:{lightness:69,chroma:.22,hue:255},darkest:{lightness:42,chroma:.19,hue:252}}},{id:"indigo",name:"Indigo",colors:{lightest:{lightness:96,chroma:.036,hue:291},mid:{lightness:67,chroma:.3,hue:296},darkest:{lightness:45,chroma:.28,hue:278}}},{id:"purple",name:"Purple",colors:{mid:{lightness:71,chroma:.26,hue:313}}}];

var qCe=null;
var JSe={gray:"grey",darkgray:"dark-grey",darkgrey:"dark-grey",dimgray:"slate",dimgrey:"slate",lightgray:"light-grey",lightgrey:"light-grey",silver:"#c0c0c0",gainsboro:"ash",whitesmoke:"mist",slategray:"graphite",slategrey:"graphite",lightslategray:"stone",lightslategrey:"stone",darkslategray:"charcoal",darkslategrey:"charcoal",aliceblue:"blue-25",azure:"cyan-25",lightcyan:"cyan-25",ghostwhite:"indigo-25",honeydew:"green-25",mintcream:"teal-25",beige:"lime-50",ivory:"orange-25",cornsilk:"orange-25",floralwhite:"orange-25",papayawhip:"orange-50",blanchedalmond:"orange-50",lightyellow:"yellow-25",lemonchiffon:"yellow-50",lightgoldenrodyellow:"yellow-50",oldlace:"brown-25",linen:"brown-25",antiquewhite:"brown-50",seashell:"red-25",mistyrose:"red-50",lavenderblush:"pink-25",darkred:"red-900",maroon:"red-900",firebrick:"red-800",crimson:"red-700",orangered:"red-400",tomato:"red-400",salmon:"red-300",coral:"red-300",darksalmon:"red-300",lightsalmon:"red-200",peachpuff:"red-100",indianred:"pink-700",lightcoral:"pink-300",deeppink:"pink-500",mediumvioletred:"pink-800",palevioletred:"pink-600",hotpink:"pink-400",pink:"pink-200",lightpink:"pink-100",darkorange:"orange",chocolate:"orange-700",sandybrown:"orange-300",moccasin:"orange-100",navajowhite:"orange-100",palegoldenrod:"orange-100",saddlebrown:"brown-700",sienna:"brown-600",peru:"brown-400",darkgoldenrod:"brown-400",rosybrown:"brown-300",burlywood:"brown-200",tan:"brown-200",wheat:"brown-100",bisque:"brown-100",goldenrod:"yellow-900",gold:"yellow-700",khaki:"yellow-200",darkkhaki:"olive",darkolivegreen:"lime-900",olivedrab:"lime-700",yellowgreen:"lime-300",greenyellow:"lime-300",chartreuse:"lime-400",lawngreen:"lime-400",darkgreen:"green-900",seagreen:"green-800",forestgreen:"green-700",mediumseagreen:"green-500",limegreen:"green-400",darkseagreen:"green-300",springgreen:"green-300",mediumspringgreen:"green-300",lightgreen:"green-200",palegreen:"green-100",darkcyan:"teal-700",darkturquoise:"teal-500",lightseagreen:"teal-400",turquoise:"teal",mediumturquoise:"teal-300",mediumaquamarine:"teal-300",aquamarine:"teal-200",paleturquoise:"teal-100",aqua:"cyan",cadetblue:"cyan-500",lightblue:"cyan-200",powderblue:"cyan-100",midnightblue:"midnight",darkslateblue:"midnight",navy:"blue-900",darkblue:"blue-900",mediumblue:"blue-800",royalblue:"blue-700",dodgerblue:"blue-600",cornflowerblue:"blue-500",deepskyblue:"blue-400",skyblue:"blue-300",steelblue:"blue-800",lightskyblue:"blue-200",lightsteelblue:"sky",slateblue:"indigo",mediumslateblue:"indigo-700",blueviolet:"indigo-700",mediumpurple:"indigo-500",lavender:"indigo-100",rebeccapurple:"#663399",darkmagenta:"purple-900",darkorchid:"purple-800",darkviolet:"purple",mediumorchid:"purple-700",orchid:"purple-400",violet:"purple-300",plum:"purple-200",thistle:"purple-100",fuchsia:"magenta"},_Se={red:"#d7170b",orange:"#fe8a2b",yellow:"#f3f648",lime:"#7bed0b",green:"#21ba3a",teal:"#17cfcf",cyan:"#00f0f0",blue:"#0d80f2",indigo:"#63c",purple:"#a219e6",magenta:"#fb5cfb",brown:"#8c564b",olive:"#8a8f2a",midnight:"#2c4670",sky:"#d2dce9",black:"#000",white:"#ffffff",carbon:"#111111",charcoal:"#333333",slate:"#555555","dark-grey":"#666",graphite:"#777777",stone:"#999999",grey:"#A6A6A6","light-grey":"#d4d5d2",ash:"#E6E6E6",mist:"#F3F3F3",snow:"#FFFFFF"};




var kTn=/^(?:rgba?|hsla?|oklch|oklab)\s*\(\s*[\w.%+\-,/\s]*\)$/;


var FTn=["#4e79a7","#f28e2b","#59a14f","#e15759","#b07aa1","#9c755f","#ff9da7","#edc948","#76b7b2","#6b8fd6","#c07bc4"],DTn=["#78a6d9","#ffae54","#7ddc7a","#ff7a7a","#d29be0","#c49a84","#ffb3bf","#ffe066","#7fd6d0","#8fb4ff","#e199eb"],XTn=["#8fb1d4","#f6b878","#8ecf86","#f08a8b","#d3a9cc","#c3a492","#ffc6cc","#f3e08a","#a8d8d4","#a9c0ea","#e0b4e4"],HTn=["#7d9bba","#daa46b","#7eb777","#d27979","#ba95b4","#ab8f7f","#e4b1b7","#dac97e","#96c0bd","#96aacf","#c7a0ca"],TTn=["#2f6fb0","#ff7a00","#2fa23a","#e02f2f","#9b4db5","#7f4f38","#ff6f86","#f2c200","#2daaa3","#4c79e0","#b84ac6"],zTn=["#4f93ff","#ff8c1a","#33c94a","#ff4f4f","#b86bff","#a86a4a","#ff7f9e","#ffd400","#2ec9c1","#6f9bff","#cc5bd9"],KTn=["#0072b2","#e69f00","#009e73","#d55e00","#cc79a7","#56b4e9","#f0e442","#000000"],LTn=["#0072b2","#e69f00","#009e73","#d55e00","#cc79a7","#56b4e9","#f0e442","#ffffff"],ETn=["#161616","#b1b1b1","#636363","#333333","#8f8f8f","#4d4d4d","#7a7a7a","#a1a1a1"],JTn=["#eeeeee","#5b5b5b","#9e9e9e","#cecece","#777777","#b4b4b4","#898989","#696969"],_Tn=["#5E81B5","#E19C24","#8FB131","#EB6235","#8778B3","#C56E1A","#5E9EC9","#B23A3A","#4C9F70","#C979B7"],jTn=["#1f77b4","#ff7f0e","#2ca02c","#d62728","#9467bd","#8c564b","#e377c2","#7f7f7f","#bcbd22","#17becf"],OTn=["#007AFF","#FF9500","#34C759","#FF3B30","#AF52DE","#FF2D55","#30B0C7","#5856D6","#A2845E","#32ADE6","#00C7BE"],PTn=["#0A84FF","#FF9F0A","#30D158","#FF453A","#BF5AF2","#FF375F","#40C8E0","#5E5CE6","#AC8E68","#64D2FF","#00D1C1"],UTn=["#fdfdfd","#1d1d1d","#ebce2b","#702c8c","#db6917","#96cde6","#ba1c30","#c0bd7f","#7f7e80","#5fa641","#d485b2","#4277b6","#df8461","#463397","#e1a11a","#91218c","#e8e948","#7e1510","#92ae31","#6f340d","#d32b1e","#2b3514"],QTn=["#4148cc","#db3c80","#12b5b0","#ff8c14","#848aff","#78e16e","#1e78f0","#ebcd00","#beeb3c","#7828d2","#cd5f00","#00915f"],d0t={tycho11:FTn,"tycho-dark11":DTn,"tycho-soft11":XTn,"tycho-soft-dark11":HTn,"tycho-bold11":TTn,"tycho-bold-dark11":zTn,"okabe-ito8":KTn,"okabe-ito-dark8":LTn,mono8:ETn,"mono-dark8":JTn,tableau10:jTn,kelly22:UTn,mathematica10:_Tn,cupertino10:OTn,"cupertino-dark10":PTn,spectrum12:QTn},$Tn=["blue","orange","green","red","purple","brown","pink","yellow","teal"];Object.fromEntries($Tn.map((t,e)=>[t,e]));var NXt=["#033198","#053399","#07359a","#09379b","#0b399c","#0c3b9c","#0e3d9d","#0f3f9e","#11409f","#1242a0","#1344a0","#1446a1","#1548a2","#164aa3","#174ca4","#184da4","#194fa5","#1951a6","#1a53a7","#1b54a8","#1b56a8","#1c58a9","#1d5aaa","#1d5bab","#1e5dab","#1e5fac","#1f60ad","#2062ae","#2064ae","#2166af","#2167b0","#2269b0","#226ab1","#236cb2","#236eb3","#246fb3","#2471b4","#2573b5","#2574b5","#2676b6","#2677b7","#2779b7","#287ab8","#287cb9","#297eb9","#297fba","#2a81bb","#2b82bb","#2b84bc","#2c85bd","#2d87bd","#2d88be","#2e8abf","#2f8cbf","#308dc0","#308fc1","#3190c1","#3292c2","#3394c3","#3495c3","#3597c4","#3698c5","#379ac5","#389cc6","#399dc7","#3a9fc7","#3ca1c8","#3da2c9","#3ea4c9","#40a6ca","#41a7cb","#43a9cb","#44abcc","#46accc","#47aecd","#49b0ce","#4bb2ce","#4db3cf","#4fb5d0","#51b7d0","#53b8d1","#55bad1","#57bcd2","#59bdd2","#5bbfd3","#5dc1d3","#60c3d4","#62c4d4","#64c6d5","#67c7d5","#69c9d5","#6ccbd6","#6eccd6","#71ced6","#74cfd6","#76d1d7","#79d2d7","#7bd4d7","#7ed5d7","#81d7d7","#83d8d7","#86d9d7","#89dad7","#8bdcd7","#8eddd7","#90ded7","#93dfd6","#95e0d6","#98e1d6","#9be2d5","#9de3d5","#9fe4d4","#a2e5d4","#a4e5d3","#a6e6d2","#a9e7d2","#abe7d1","#ade8d0","#afe8cf","#b1e9ce","#b3e9cd","#b5eacc","#b7eaca","#b9eac9","#bbeac8","#bdeac6","#beeac5","#c0eac3","#c1eac2","#c3eac0","#c4eabe","#c6eabc","#c7e9ba","#c8e9b8","#c9e9b6","#cbe8b4","#cce7b2","#cce7b0","#cde6ad","#cee5ab","#cfe5a8","#d0e4a6","#d0e3a3","#d1e2a1","#d1e19e","#d1df9b","#d2de98","#d2dd96","#d2dc93","#d2da90","#d2d98d","#d2d78a","#d2d687","#d2d484","#d2d381","#d2d17e","#d1cf7b","#d1cd78","#d0cc75","#d0ca72","#cfc86f","#cfc66d","#cec46a","#cec267","#cdc064","#ccbe62","#cbbc5f","#cbba5d","#cab85a","#c9b658","#c8b455","#c7b253","#c7b051","#c6ae4f","#c5ac4c","#c4aa4a","#c3a848","#c2a647","#c1a545","#c1a343","#c0a141","#bf9f40","#be9d3e","#bd9b3c","#bc993b","#bb9739","#ba9538","#ba9437","#b99235","#b89034","#b78e33","#b68c32","#b58b31","#b58930","#b4872f","#b3862e","#b2842d","#b1822c","#b0802b","#b07f2a","#af7d29","#ae7c28","#ad7a27","#ad7826","#ac7726","#ab7525","#aa7324","#a97223","#a97023","#a86f22","#a76d21","#a66c20","#a66a20","#a5681f","#a4671e","#a3651e","#a2641d","#a2621c","#a1611c","#a05f1b","#9f5d1a","#9e5c19","#9e5a19","#9d5818","#9c5717","#9b5517","#9a5316","#995215","#995014","#984e14","#974d13","#964b12","#954912","#944711","#934610","#92440f","#91420f","#90400e","#903e0d","#8f3c0c","#8e3a0b","#8d380b","#8c360a","#8b3409","#8a3208","#883008","#872e07","#862c06","#852a06","#842705","#832504","#822204","#812003","#801d02","#7f1a01","#7e1700"],BXt=["#0b3c78","#2366a8","#4f97cf","#9bc7e4","#f7f7f7","#e88fa0","#c23c6f","#8e1d4d","#5a0c2e"],SXt=["#2c557f","#4a7fa8","#7aa8c9","#b5cfe3","#f7f7f7","#e4b0b0","#c96c72","#9b3d4f","#6b1a2b"],MXt=["#053061","#11458c","#1f5fa5","#337ab7","#4f94c6","#6baed6","#8bbdd9","#a6cce3","#c1dbec","#dceaf4","#f7f7f7","#fbe3d6","#f9c8b2","#f5a993","#ee8a75","#e36b58","#d64b41","#c72c33","#af212d","#971628","#7f0b23","#67001f"],WXt=["#3b4cc0","#465ecf","#5070de","#5c82ea","#6f96f5","#86aafc","#9dbdff","#b6d0f3","#cfe1e8","#e6efe1","#f1f1f1","#f7f7f7","#f6e1d3","#f4cbb3","#f1b594","#ee9f76","#ea8960","#e06b53","#d24f49","#c1363f","#ae2036","#b40426"],xee=t=>t.slice().reverse(),qTn={roma:NXt,"roma-reversed":xee(NXt),vik:BXt,"vik-reversed":xee(BXt),broc:SXt,"broc-reversed":xee(SXt),rdbu:MXt,"rdbu-reversed":xee(MXt),coolwarm:WXt,"coolwarm-reversed":xee(WXt)},RXt=["#30123b","#321543","#33184a","#341b51","#351e58","#36215f","#372466","#38276d","#392a73","#3a2d79","#3b2f80","#3c3286","#3d358b","#3e3891","#3f3b97","#3f3e9c","#4040a2","#4143a7","#4146ac","#4249b1","#424bb5","#434eba","#4451bf","#4454c3","#4456c7","#4559cb","#455ccf","#455ed3","#4661d6","#4664da","#4666dd","#4669e0","#466be3","#476ee6","#4771e9","#4773eb","#4776ee","#4778f0","#477bf2","#467df4","#4680f6","#4682f8","#4685fa","#4687fb","#458afc","#458cfd","#448ffe","#4391fe","#4294ff","#4196ff","#4099ff","#3e9bfe","#3d9efe","#3ba0fd","#3aa3fc","#38a5fb","#37a8fa","#35abf8","#33adf7","#31aff5","#2fb2f4","#2eb4f2","#2cb7f0","#2ab9ee","#28bceb","#27bee9","#25c0e7","#23c3e4","#22c5e2","#20c7df","#1fc9dd","#1ecbda","#1ccdd8","#1bd0d5","#1ad2d2","#1ad4d0","#19d5cd","#18d7ca","#18d9c8","#18dbc5","#18ddc2","#18dec0","#18e0bd","#19e2bb","#19e3b9","#1ae4b6","#1ce6b4","#1de7b2","#1fe9af","#20eaac","#22ebaa","#25eca7","#27eea4","#2aefa1","#2cf09e","#2ff19b","#32f298","#35f394","#38f491","#3cf58e","#3ff68a","#43f787","#46f884","#4af880","#4ef97d","#52fa7a","#55fa76","#59fb73","#5dfc6f","#61fc6c","#65fd69","#69fd66","#6dfe62","#71fe5f","#75fe5c","#79fe59","#7dff56","#80ff53","#84ff51","#88ff4e","#8bff4b","#8fff49","#92ff47","#96fe44","#99fe42","#9cfe40","#9ffd3f","#a1fd3d","#a4fc3c","#a7fc3a","#a9fb39","#acfb38","#affa37","#b1f936","#b4f836","#b7f735","#b9f635","#bcf534","#bef434","#c1f334","#c3f134","#c6f034","#c8ef34","#cbed34","#cdec34","#d0ea34","#d2e935","#d4e735","#d7e535","#d9e436","#dbe236","#dde037","#dfdf37","#e1dd37","#e3db38","#e5d938","#e7d739","#e9d539","#ebd339","#ecd13a","#eecf3a","#efcd3a","#f1cb3a","#f2c93a","#f4c73a","#f5c53a","#f6c33a","#f7c13a","#f8be39","#f9bc39","#faba39","#fbb838","#fbb637","#fcb336","#fcb136","#fdae35","#fdac34","#fea933","#fea732","#fea431","#fea130","#fe9e2f","#fe9b2d","#fe992c","#fe962b","#fe932a","#fe9029","#fd8d27","#fd8a26","#fc8725","#fc8423","#fb8122","#fb7e21","#fa7b1f","#f9781e","#f9751d","#f8721c","#f76f1a","#f66c19","#f56918","#f46617","#f36315","#f26014","#f15d13","#f05b12","#ef5811","#ed5510","#ec530f","#eb500e","#ea4e0d","#e84b0c","#e7490c","#e5470b","#e4450a","#e2430a","#e14109","#df3f08","#dd3d08","#dc3b07","#da3907","#d83706","#d63506","#d43305","#d23105","#d02f05","#ce2d04","#cc2b04","#ca2a04","#c82803","#c52603","#c32503","#c12302","#be2102","#bc2002","#b91e02","#b71d02","#b41b01","#b21a01","#af1801","#ac1701","#a91601","#a71401","#a41301","#a11201","#9e1001","#9b0f01","#980e01","#950d01","#920b01","#8e0a01","#8b0902","#880802","#850702","#810602","#7e0502","#7a0403"],kXt=["#000004","#010005","#010106","#010108","#020109","#02020b","#02020d","#03030f","#030312","#040414","#050416","#060518","#06051a","#07061c","#08071e","#090720","#0a0822","#0b0924","#0c0926","#0d0a29","#0e0b2b","#100b2d","#110c2f","#120d31","#130d34","#140e36","#150e38","#160f3b","#180f3d","#19103f","#1a1042","#1c1044","#1d1147","#1e1149","#20114b","#21114e","#221150","#241253","#251255","#271258","#29115a","#2a115c","#2c115f","#2d1161","#2f1163","#311165","#331067","#341069","#36106b","#38106c","#390f6e","#3b0f70","#3d0f71","#3f0f72","#400f74","#420f75","#440f76","#451077","#471078","#491078","#4a1079","#4c117a","#4e117b","#4f127b","#51127c","#52137c","#54137d","#56147d","#57157e","#59157e","#5a167e","#5c167f","#5d177f","#5f187f","#601880","#621980","#641a80","#651a80","#671b80","#681c81","#6a1c81","#6b1d81","#6d1d81","#6e1e81","#701f81","#721f81","#732081","#752181","#762181","#782281","#792282","#7b2382","#7c2382","#7e2482","#802582","#812581","#832681","#842681","#862781","#882781","#892881","#8b2981","#8c2981","#8e2a81","#902a81","#912b81","#932b80","#942c80","#962c80","#982d80","#992d80","#9b2e7f","#9c2e7f","#9e2f7f","#a02f7f","#a1307e","#a3307e","#a5317e","#a6317d","#a8327d","#aa337d","#ab337c","#ad347c","#ae347b","#b0357b","#b2357b","#b3367a","#b5367a","#b73779","#b83779","#ba3878","#bc3978","#bd3977","#bf3a77","#c03a76","#c23b75","#c43c75","#c53c74","#c73d73","#c83e73","#ca3e72","#cc3f71","#cd4071","#cf4070","#d0416f","#d2426f","#d3436e","#d5446d","#d6456c","#d8456c","#d9466b","#db476a","#dc4869","#de4968","#df4a68","#e04c67","#e24d66","#e34e65","#e44f64","#e55064","#e75263","#e85362","#e95462","#ea5661","#eb5760","#ec5860","#ed5a5f","#ee5b5e","#ef5d5e","#f05f5e","#f1605d","#f2625d","#f2645c","#f3655c","#f4675c","#f4695c","#f56b5c","#f66c5c","#f66e5c","#f7705c","#f7725c","#f8745c","#f8765c","#f9785d","#f9795d","#f97b5d","#fa7d5e","#fa7f5e","#fa815f","#fb835f","#fb8560","#fb8761","#fc8961","#fc8a62","#fc8c63","#fc8e64","#fc9065","#fd9266","#fd9467","#fd9668","#fd9869","#fd9a6a","#fd9b6b","#fe9d6c","#fe9f6d","#fea16e","#fea36f","#fea571","#fea772","#fea973","#feaa74","#feac76","#feae77","#feb078","#feb27a","#feb47b","#feb67c","#feb77e","#feb97f","#febb81","#febd82","#febf84","#fec185","#fec287","#fec488","#fec68a","#fec88c","#feca8d","#fecc8f","#fecd90","#fecf92","#fed194","#fed395","#fed597","#fed799","#fed89a","#fdda9c","#fddc9e","#fddea0","#fde0a1","#fde2a3","#fde3a5","#fde5a7","#fde7a9","#fde9aa","#fdebac","#fcecae","#fceeb0","#fcf0b2","#fcf2b4","#fcf4b6","#fcf6b8","#fcf7b9","#fcf9bb","#fcfbbd","#fcfdbf"],YXt=["#000004","#010005","#010106","#010108","#02010a","#02020c","#02020e","#030210","#040312","#040314","#050417","#060419","#07051b","#08051d","#09061f","#0a0722","#0b0724","#0c0826","#0d0829","#0e092b","#10092d","#110a30","#120a32","#140b34","#150b37","#160b39","#180c3c","#190c3e","#1b0c41","#1c0c43","#1e0c45","#1f0c48","#210c4a","#230c4c","#240c4f","#260c51","#280b53","#290b55","#2b0b57","#2d0b59","#2f0a5b","#310a5c","#320a5e","#340a5f","#360961","#380962","#390963","#3b0964","#3d0965","#3e0966","#400a67","#420a68","#440a68","#450a69","#470b6a","#490b6a","#4a0c6b","#4c0c6b","#4d0d6c","#4f0d6c","#510e6c","#520e6d","#540f6d","#550f6d","#57106e","#59106e","#5a116e","#5c126e","#5d126e","#5f136e","#61136e","#62146e","#64156e","#65156e","#67166e","#69166e","#6a176e","#6c186e","#6d186e","#6f196e","#71196e","#721a6e","#741a6e","#751b6e","#771c6d","#781c6d","#7a1d6d","#7c1d6d","#7d1e6d","#7f1e6c","#801f6c","#82206c","#84206b","#85216b","#87216b","#88226a","#8a226a","#8c2369","#8d2369","#8f2469","#902568","#922568","#932667","#952667","#972766","#982766","#9a2865","#9b2964","#9d2964","#9f2a63","#a02a63","#a22b62","#a32c61","#a52c60","#a62d60","#a82e5f","#a92e5e","#ab2f5e","#ad305d","#ae305c","#b0315b","#b1325a","#b3325a","#b43359","#b63458","#b73557","#b93556","#ba3655","#bc3754","#bd3853","#bf3952","#c03a51","#c13a50","#c33b4f","#c43c4e","#c63d4d","#c73e4c","#c83f4b","#ca404a","#cb4149","#cc4248","#ce4347","#cf4446","#d04545","#d24644","#d34743","#d44842","#d54a41","#d74b3f","#d84c3e","#d94d3d","#da4e3c","#db503b","#dd513a","#de5238","#df5337","#e05536","#e15635","#e25734","#e35933","#e45a31","#e55c30","#e65d2f","#e75e2e","#e8602d","#e9612b","#ea632a","#eb6429","#eb6628","#ec6726","#ed6925","#ee6a24","#ef6c23","#ef6e21","#f06f20","#f1711f","#f1731d","#f2741c","#f3761b","#f37819","#f47918","#f57b17","#f57d15","#f67e14","#f68013","#f78212","#f78410","#f8850f","#f8870e","#f8890c","#f98b0b","#f98c0a","#f98e09","#fa9008","#fa9207","#fa9407","#fb9606","#fb9706","#fb9906","#fb9b06","#fb9d07","#fc9f07","#fca108","#fca309","#fca50a","#fca60c","#fca80d","#fcaa0f","#fcac11","#fcae12","#fcb014","#fcb216","#fcb418","#fbb61a","#fbb81d","#fbba1f","#fbbc21","#fbbe23","#fac026","#fac228","#fac42a","#fac62d","#f9c72f","#f9c932","#f9cb35","#f8cd37","#f8cf3a","#f7d13d","#f7d340","#f6d543","#f6d746","#f5d949","#f5db4c","#f4dd4f","#f4df53","#f4e156","#f3e35a","#f3e55d","#f2e661","#f2e865","#f2ea69","#f1ec6d","#f1ed71","#f1ef75","#f1f179","#f2f27d","#f2f482","#f3f586","#f3f68a","#f4f88e","#f5f992","#f6fa96","#f8fb9a","#f9fc9d","#fafda1","#fcffa4"],VXt=["#0d0887","#100788","#130789","#16078a","#19068c","#1b068d","#1d068e","#20068f","#220690","#240691","#260591","#280592","#2a0593","#2c0594","#2e0595","#2f0596","#310597","#330597","#350498","#370499","#38049a","#3a049a","#3c049b","#3e049c","#3f049c","#41049d","#43039e","#44039e","#46039f","#48039f","#4903a0","#4b03a1","#4c02a1","#4e02a2","#5002a2","#5102a3","#5302a3","#5502a4","#5601a4","#5801a4","#5901a5","#5b01a5","#5c01a6","#5e01a6","#6001a6","#6100a7","#6300a7","#6400a7","#6600a7","#6700a8","#6900a8","#6a00a8","#6c00a8","#6e00a8","#6f00a8","#7100a8","#7201a8","#7401a8","#7501a8","#7701a8","#7801a8","#7a02a8","#7b02a8","#7d03a8","#7e03a8","#8004a8","#8104a7","#8305a7","#8405a7","#8606a6","#8707a6","#8808a6","#8a09a5","#8b0aa5","#8d0ba5","#8e0ca4","#8f0da4","#910ea3","#920fa3","#9410a2","#9511a1","#9613a1","#9814a0","#99159f","#9a169f","#9c179e","#9d189d","#9e199d","#a01a9c","#a11b9b","#a21d9a","#a31e9a","#a51f99","#a62098","#a72197","#a82296","#aa2395","#ab2494","#ac2694","#ad2793","#ae2892","#b02991","#b12a90","#b22b8f","#b32c8e","#b42e8d","#b52f8c","#b6308b","#b7318a","#b83289","#ba3388","#bb3488","#bc3587","#bd3786","#be3885","#bf3984","#c03a83","#c13b82","#c23c81","#c33d80","#c43e7f","#c5407e","#c6417d","#c7427c","#c8437b","#c9447a","#ca457a","#cb4679","#cc4778","#cc4977","#cd4a76","#ce4b75","#cf4c74","#d04d73","#d14e72","#d24f71","#d35171","#d45270","#d5536f","#d5546e","#d6556d","#d7566c","#d8576b","#d9586a","#da5a6a","#da5b69","#db5c68","#dc5d67","#dd5e66","#de5f65","#de6164","#df6263","#e06363","#e16462","#e26561","#e26660","#e3685f","#e4695e","#e56a5d","#e56b5d","#e66c5c","#e76e5b","#e76f5a","#e87059","#e97158","#e97257","#ea7457","#eb7556","#eb7655","#ec7754","#ed7953","#ed7a52","#ee7b51","#ef7c51","#ef7e50","#f07f4f","#f0804e","#f1814d","#f1834c","#f2844b","#f3854b","#f3874a","#f48849","#f48948","#f58b47","#f58c46","#f68d45","#f68f44","#f79044","#f79143","#f79342","#f89441","#f89540","#f9973f","#f9983e","#f99a3e","#fa9b3d","#fa9c3c","#fa9e3b","#fb9f3a","#fba139","#fba238","#fca338","#fca537","#fca636","#fca835","#fca934","#fdab33","#fdac33","#fdae32","#fdaf31","#fdb130","#fdb22f","#fdb42f","#fdb52e","#feb72d","#feb82c","#feba2c","#febb2b","#febd2a","#febe2a","#fec029","#fdc229","#fdc328","#fdc527","#fdc627","#fdc827","#fdca26","#fdcb26","#fccd25","#fcce25","#fcd025","#fcd225","#fbd324","#fbd524","#fbd724","#fad824","#fada24","#f9dc24","#f9dd25","#f8df25","#f8e125","#f7e225","#f7e425","#f6e626","#f6e826","#f5e926","#f5eb27","#f4ed27","#f3ee27","#f3f027","#f2f227","#f1f426","#f1f525","#f0f724","#f0f921"],FXt=["#440154","#440256","#450457","#450559","#46075a","#46085c","#460a5d","#460b5e","#470d60","#470e61","#471063","#471164","#471365","#481467","#481668","#481769","#48186a","#481a6c","#481b6d","#481c6e","#481d6f","#481f70","#482071","#482173","#482374","#482475","#482576","#482677","#482878","#482979","#472a7a","#472c7a","#472d7b","#472e7c","#472f7d","#46307e","#46327e","#46337f","#463480","#453581","#453781","#453882","#443983","#443a83","#443b84","#433d84","#433e85","#423f85","#424086","#424186","#414287","#414487","#404588","#404688","#3f4788","#3f4889","#3e4989","#3e4a89","#3e4c8a","#3d4d8a","#3d4e8a","#3c4f8a","#3c508b","#3b518b","#3b528b","#3a538b","#3a548c","#39558c","#39568c","#38588c","#38598c","#375a8c","#375b8d","#365c8d","#365d8d","#355e8d","#355f8d","#34608d","#34618d","#33628d","#33638d","#32648e","#32658e","#31668e","#31678e","#31688e","#30698e","#306a8e","#2f6b8e","#2f6c8e","#2e6d8e","#2e6e8e","#2e6f8e","#2d708e","#2d718e","#2c718e","#2c728e","#2c738e","#2b748e","#2b758e","#2a768e","#2a778e","#2a788e","#29798e","#297a8e","#297b8e","#287c8e","#287d8e","#277e8e","#277f8e","#27808e","#26818e","#26828e","#26828e","#25838e","#25848e","#25858e","#24868e","#24878e","#23888e","#23898e","#238a8d","#228b8d","#228c8d","#228d8d","#218e8d","#218f8d","#21908d","#21918c","#20928c","#20928c","#20938c","#1f948c","#1f958b","#1f968b","#1f978b","#1f988b","#1f998a","#1f9a8a","#1e9b8a","#1e9c89","#1e9d89","#1f9e89","#1f9f88","#1fa088","#1fa188","#1fa187","#1fa287","#20a386","#20a486","#21a585","#21a685","#22a785","#22a884","#23a983","#24aa83","#25ab82","#25ac82","#26ad81","#27ad81","#28ae80","#29af7f","#2ab07f","#2cb17e","#2db27d","#2eb37c","#2fb47c","#31b57b","#32b67a","#34b679","#35b779","#37b878","#38b977","#3aba76","#3bbb75","#3dbc74","#3fbc73","#40bd72","#42be71","#44bf70","#46c06f","#48c16e","#4ac16d","#4cc26c","#4ec36b","#50c46a","#52c569","#54c568","#56c667","#58c765","#5ac864","#5cc863","#5ec962","#60ca60","#63cb5f","#65cb5e","#67cc5c","#69cd5b","#6ccd5a","#6ece58","#70cf57","#73d056","#75d054","#77d153","#7ad151","#7cd250","#7fd34e","#81d34d","#84d44b","#86d549","#89d548","#8bd646","#8ed645","#90d743","#93d741","#95d840","#98d83e","#9bd93c","#9dd93b","#a0da39","#a2da37","#a5db36","#a8db34","#aadc32","#addc30","#b0dd2f","#b2dd2d","#b5de2b","#b8de29","#bade28","#bddf26","#c0df25","#c2df23","#c5e021","#c8e020","#cae11f","#cde11d","#d0e11c","#d2e21b","#d5e21a","#d8e219","#dae319","#dde318","#dfe318","#e2e418","#e5e419","#e7e419","#eae51a","#ece51b","#efe51c","#f1e51d","#f4e61e","#f6e620","#f8e621","#fbe723","#fde725"],DXt=["#00204d","#00214e","#002250","#002252","#002353","#002455","#002557","#002558","#00265a","#00275c","#00275e","#002860","#002961","#002a63","#002a65","#002b67","#002c69","#002c6a","#002d6c","#002e6e","#002e6f","#002f6f","#002f6f","#00306f","#00306f","#00316f","#00326f","#00336f","#00336f","#00346f","#00356e","#01366e","#06366e","#0b376e","#0f386e","#12386d","#15396d","#183a6d","#1a3b6d","#1d3b6d","#1f3c6d","#213d6d","#233e6c","#243e6c","#263f6c","#28406c","#2a406c","#2b416c","#2d426c","#2e436c","#30436c","#31446b","#32456b","#34456b","#35466b","#36476b","#38486b","#39486b","#3a496b","#3b4a6b","#3d4a6b","#3e4b6b","#3f4c6b","#404d6b","#414d6b","#424e6b","#434f6b","#444f6b","#46506b","#47516b","#48526b","#49526b","#4a536b","#4b546c","#4c546c","#4d556c","#4e566c","#4f576c","#50576c","#51586c","#52596c","#53596c","#545a6c","#555b6d","#565c6d","#575c6d","#585d6d","#595e6d","#595f6d","#5a5f6d","#5b606e","#5c616e","#5d616e","#5e626e","#5f636e","#60646f","#61646f","#62656f","#63666f","#64666f","#646770","#656870","#666970","#676970","#686a71","#696b71","#6a6c71","#6b6c71","#6c6d72","#6c6e72","#6d6e72","#6e6f73","#6f7073","#707173","#717174","#727274","#727374","#737475","#747475","#757575","#767676","#777776","#787777","#787877","#797977","#7a7a78","#7b7a78","#7c7b78","#7d7c78","#7e7d78","#7f7d78","#807e79","#817f79","#828079","#838079","#848179","#848279","#858379","#868379","#878479","#888579","#898679","#8a8779","#8b8779","#8c8879","#8d8979","#8e8a79","#8f8a79","#908b79","#918c78","#928d78","#938e78","#948e78","#958f78","#969078","#979178","#989278","#999278","#9a9377","#9b9477","#9c9577","#9d9677","#9e9677","#9f9777","#a09877","#a19976","#a29a76","#a39a76","#a49b76","#a59c76","#a69d75","#a89e75","#a99f75","#aa9f75","#aba074","#aca174","#ada274","#aea374","#afa473","#b0a473","#b1a573","#b2a672","#b3a772","#b4a872","#b5a971","#b6a971","#b7aa71","#b8ab70","#b9ac70","#baad70","#bbae6f","#bcaf6f","#beaf6f","#bfb06e","#c0b16e","#c1b26d","#c2b36d","#c3b46d","#c4b56c","#c5b56c","#c6b66b","#c7b76b","#c8b86a","#c9b96a","#cbba69","#ccbb69","#cdbc68","#cebc68","#cfbd67","#d0be67","#d1bf66","#d2c066","#d3c165","#d4c264","#d6c364","#d7c463","#d8c563","#d9c562","#dac661","#dbc761","#dcc860","#ddc95f","#deca5f","#e0cb5e","#e1cc5d","#e2cd5c","#e3ce5c","#e4cf5b","#e5d05a","#e6d159","#e8d259","#e9d358","#ead357","#ebd456","#ecd555","#edd654","#efd753","#f0d852","#f1d951","#f2da50","#f3db4f","#f4dc4e","#f6dd4d","#f7de4c","#f8df4b","#f9e04a","#fae149","#fbe248","#fde346","#fee445","#ffe544","#ffe642","#ffe742","#ffe843","#ffe944","#ffea46"],XXt=["#03051a","#04051a","#05061b","#06071c","#07071d","#08081e","#0a091f","#0b0920","#0d0a21","#0e0b22","#100b23","#110c24","#130d25","#140e26","#160e27","#170f28","#180f29","#1a102a","#1b112b","#1d112c","#1e122d","#20122e","#211330","#221331","#241432","#251433","#271534","#281535","#2a1636","#2b1637","#2d1738","#2e1739","#30173a","#31183b","#33183c","#34193d","#35193e","#37193f","#381a40","#3a1a41","#3c1a42","#3d1a42","#3f1b43","#401b44","#421b45","#431c46","#451c47","#461c48","#481c48","#491d49","#4b1d4a","#4c1d4b","#4e1d4b","#501d4c","#511e4d","#531e4d","#541e4e","#561e4f","#581e4f","#591e50","#5b1e51","#5c1e51","#5e1f52","#601f52","#611f53","#631f53","#641f54","#661f54","#681f55","#691f55","#6b1f56","#6d1f56","#6e1f57","#701f57","#711f57","#731f58","#751f58","#761f58","#781f59","#7a1f59","#7b1f59","#7d1f5a","#7f1e5a","#811e5a","#821e5a","#841e5a","#861e5b","#871e5b","#891e5b","#8b1d5b","#8c1d5b","#8e1d5b","#901d5b","#921c5b","#931c5b","#951c5b","#971c5b","#981b5b","#9a1b5b","#9c1b5b","#9e1a5b","#9f1a5b","#a11a5b","#a3195b","#a4195b","#a6195a","#a8185a","#aa185a","#ab185a","#ad1759","#af1759","#b01759","#b21758","#b41658","#b51657","#b71657","#b91657","#ba1656","#bc1656","#bd1655","#bf1654","#c11754","#c21753","#c41753","#c51852","#c71951","#c81951","#ca1a50","#cb1b4f","#cd1c4e","#ce1d4e","#cf1e4d","#d11f4c","#d2204c","#d3214b","#d5224a","#d62449","#d72549","#d82748","#d92847","#db2946","#dc2b46","#dd2c45","#de2e44","#df2f44","#e03143","#e13342","#e23442","#e33641","#e43841","#e53940","#e63b40","#e73d3f","#e83f3f","#e8403e","#e9423e","#ea443e","#eb463e","#eb483e","#ec4a3e","#ec4c3e","#ed4e3e","#ed503e","#ee523f","#ee543f","#ef5640","#ef5840","#ef5a41","#f05c42","#f05e42","#f06043","#f16244","#f16445","#f16646","#f26747","#f26948","#f26b49","#f26d4b","#f26f4c","#f3714d","#f3734e","#f37450","#f37651","#f37852","#f47a54","#f47c55","#f47d57","#f47f58","#f4815a","#f4835b","#f4845d","#f4865e","#f58860","#f58a61","#f58b63","#f58d64","#f58f66","#f59067","#f59269","#f5946b","#f5966c","#f5976e","#f59970","#f69b71","#f69c73","#f69e75","#f6a077","#f6a178","#f6a37a","#f6a47c","#f6a67e","#f6a880","#f6a981","#f6ab83","#f6ad85","#f6ae87","#f6b089","#f6b18b","#f6b38d","#f6b48f","#f6b691","#f6b893","#f6b995","#f6bb97","#f6bc99","#f6be9b","#f6bf9d","#f6c19f","#f7c2a2","#f7c4a4","#f7c6a6","#f7c7a8","#f7c9aa","#f7caac","#f7ccaf","#f7cdb1","#f7cfb3","#f7d0b5","#f8d1b8","#f8d3ba","#f8d4bc","#f8d6be","#f8d7c0","#f8d9c3","#f8dac5","#f8dcc7","#f9ddc9","#f9dfcb","#f9e0cd","#f9e2d0","#f9e3d2","#f9e5d4","#fae6d6","#fae8d8","#fae9da","#faebdd"],HXt=["#0b0405","#0d0406","#0e0508","#0f0609","#10060a","#11070c","#12080d","#13090f","#140910","#150a12","#160b13","#170c15","#180d16","#190e18","#1a0e19","#1b0f1a","#1c101c","#1d111d","#1e111f","#1f1220","#201322","#211423","#221425","#231526","#241628","#251729","#26172b","#27182d","#28192e","#291930","#291a31","#2a1b33","#2b1c35","#2c1c36","#2d1d38","#2e1e39","#2e1e3b","#2f1f3d","#30203e","#312140","#312142","#322243","#332345","#342447","#342548","#35254a","#35264c","#36274d","#37284f","#372851","#382953","#382a54","#392b56","#3a2c58","#3a2c59","#3b2d5b","#3b2e5d","#3b2f5f","#3c3060","#3c3162","#3d3164","#3d3266","#3e3367","#3e3469","#3e356b","#3f366d","#3f366f","#3f3770","#403872","#403974","#403a76","#403b78","#403c79","#413d7b","#413e7d","#413e7f","#413f80","#414082","#414184","#414285","#414387","#414488","#40468a","#40478b","#40488d","#40498e","#3f4a8f","#3f4b90","#3f4c92","#3e4d93","#3e4f94","#3e5095","#3d5195","#3d5296","#3c5397","#3c5598","#3b5698","#3b5799","#3b589a","#3a599a","#3a5b9b","#3a5c9b","#395d9c","#395e9c","#385f9c","#38619d","#38629d","#38639d","#37649e","#37659e","#37669e","#37689f","#36699f","#366a9f","#366b9f","#366ca0","#366da0","#366fa0","#3670a0","#3671a0","#3572a1","#3573a1","#3574a1","#3575a1","#3576a2","#3578a2","#3579a2","#357aa2","#357ba3","#357ca3","#357da3","#357ea4","#347fa4","#3480a4","#3482a4","#3483a5","#3484a5","#3485a5","#3486a5","#3487a6","#3488a6","#3489a6","#348ba6","#348ca7","#348da7","#348ea7","#348fa7","#3490a8","#3491a8","#3492a8","#3493a8","#3495a9","#3496a9","#3497a9","#3498a9","#3499aa","#349aaa","#359baa","#359caa","#359eaa","#359fab","#35a0ab","#35a1ab","#36a2ab","#36a3ab","#36a4ab","#37a5ac","#37a6ac","#37a8ac","#38a9ac","#38aaac","#39abac","#39acac","#3aadac","#3aaead","#3bafad","#3cb1ad","#3cb2ad","#3db3ad","#3eb4ad","#3fb5ad","#3fb6ad","#40b7ad","#41b8ad","#42b9ad","#43baad","#44bcad","#45bdad","#46bead","#47bfad","#48c0ad","#49c1ad","#4bc2ad","#4cc3ad","#4dc4ad","#4fc5ad","#50c6ad","#52c7ad","#53c9ad","#55caad","#57cbad","#59ccad","#5bcdad","#5ecdad","#60ceac","#62cfac","#65d0ad","#68d1ad","#6ad2ad","#6dd3ad","#70d4ad","#73d4ad","#76d5ae","#79d6ae","#7cd6af","#7fd7af","#82d8b0","#85d9b1","#88d9b1","#8bdab2","#8edbb3","#91dbb4","#94dcb5","#96ddb5","#99ddb6","#9cdeb7","#9edfb8","#a1dfb9","#a4e0bb","#a6e1bc","#a9e1bd","#abe2be","#aee3c0","#b0e4c1","#b2e4c2","#b5e5c4","#b7e6c5","#b9e6c7","#bbe7c8","#bee8ca","#c0e9cc","#c2e9cd","#c4eacf","#c6ebd1","#c8ecd2","#caedd4","#ccedd6","#ceeed7","#d0efd9","#d2f0db","#d4f1dc","#d6f1de","#d8f2e0","#daf3e1","#dcf4e3","#def5e5"],TXt=["#000000","#111111","#222222","#333333","#444444","#555555","#666666","#777777","#888888","#999999","#aaaaaa","#bbbbbb","#cccccc","#dddddd","#eeeeee","#ffffff"],zXt=["#a8780d","#b3701b","#be6828","#c75f35","#cf5643","#d54b53","#db4066","#de357b","#df2a93","#dc25ad","#d529c4","#cc34d7","#c041e5","#b24fef","#a25cf3","#9168f4","#7d73f0","#687ce8","#5285dc","#3d8bcd","#2c90bc","#2093ac","#19959c","#12978c","#0c987c","#119a69","#249a52","#409839","#5e9420","#778d12","#8b860d","#9b7f0d"],PN=t=>t.slice().reverse(),ezn={turbo:RXt,"turbo-reversed":PN(RXt),grey:TXt,"grey-reversed":PN(TXt),magma:kXt,"magma-reversed":PN(kXt),inferno:YXt,"inferno-reversed":PN(YXt),plasma:VXt,"plasma-reversed":PN(VXt),viridis:FXt,"viridis-reversed":PN(FXt),cividis:DXt,"cividis-reversed":PN(DXt),rocket:XXt,"rocket-reversed":PN(XXt),mako:HXt,"mako-reversed":PN(HXt),"cmocean-phase":zXt,"cmocean-phase-reversed":PN(zXt)},Qd={constant:t=>t,add:(t,e)=>t+e,sub:(t,e)=>t-e,mul:(t,e)=>t*e,div:(t,e)=>t/e,abs:Math.abs,sqrt:Math.sqrt,cbrt:Math.cbrt,pow:Math.pow,sin:Math.sin,cos:Math.cos,atan2:Math.atan2,less:(t,e)=>t<e,lessEqual:(t,e)=>t<=e,select:(t,e,i)=>t?e():i()},jSe=1e-6,KXt=1e-12;






















var $Se={...ezn,...d0t,...qTn},Hxi=Object.keys($Se);

var Kxi={rgb:[!1,!1,!1],hsv:[!1,!0,!0],hsl:[!1,!0,!0],oklab:[!1,!1,!1],oklch:[!1,!1,!1]};


var qSe=/^(oklch|oklab)\s*\(([^()]*)\)$/,rzn=/^(?:none|([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)(%|deg|rad|grad|turn)?)$/,ozn=/^(?:rgba?|hsla?|oklch|oklab)\s*\(\s*([^)]+)\s*\)$/;








var _xi=1e-9,czn=1e-9;






var dzn=[[506752/1228815,87881/245763,12673/70218],[87098/409605,175762/245763,12673/175545],[7918/409605,87881/737289,1001167/1053270]],Izn=[[12831/3959,-329/214,-1974/3959],[-851781/878810,1648619/878810,36519/878810],[705/12673,-2585/12673,705/667]],hzn=[[608311/1250200,189793/714400,198249/1000160],[35783/156275,247089/357200,198249/2500400],[0,32229/714400,5220557/5000800]],mzn=[[446124/178915,-333277/357830,-72051/178915],[-14852/17905,63121/35810,423/17905],[11844/330415,-50337/660830,316169/330415]],pzn=Uxi(mzn,dzn),fzn=Uxi(Izn,hzn);



var LXt=1e-6;

var J4e=.02,JXt=1e-4;




var qxi=Object.freeze(["rgb","hsl","hsv","oklab","oklch"]),p0t=Object.freeze(["hex","srgb","rgb","hsl","oklch","display-p3"]);

var QV=255;



var zf=new Ze(0,0),f0t=new Ze(1,0),eNi=new Ze(NaN,NaN);

var Hue=1e6;
var xk=1e-12,o4=1e-11,$he=128*Number.EPSILON;


var _P=act(20),jP=act(10),_Xt=40,jXt=80,wzn=12,Gzn=1e3;







var Wzn=.25,Rzn=64,kzn=8;





var Hzn=600;


var Kzn=200;


var T9e=.25;

var _zn=170,jzn=400,Ozn=3*Math.PI/4,e0e=2*Math.PI;




var Qzn=40,$zn=1e12,nNi=20,qzn=nNi-6,eKn=3;




var Ob=1e6,A0t=500,rKn=20,oKn=1e3,sKn=320;


var lKn=25;









var hm=2**500,yd=2**-500;















var uNi=new Ze(0,0),BK=new Ze(1,0),Az=new Ze(NaN,NaN),b0t=12;












var pNi=.5*Math.log(2*Math.PI),Z0t=18,wKn=3,qXt=(()=>{let t=[0];for(let e=1;e<=14;e++){let[i,n]=AA(2*e);t[e]=Number(i)/Number(n)/(2*e*(2*e-1))}return t})(),fNi=new Ze(NaN,NaN);







var OP=8,bNi=12,SKn=2**20,MKn=1e-8,eHt=8,yNi=20,WKn=1e-6,Rtt=10,vNi=1.5,RKn=.001,kKn=.001,YKn=.5,VKn=1e-6,FKn=1e-8;







var GNi=2,$oe=.01,ktt=2;

var zKn=8,KKn=.002,LKn=Number.MAX_VALUE/16;
var NNi=$oe/4,JKn=.001;
var _Kn=2**-.01;

var OKn=2**-.25;


var QKn=1.25;
var $Kn=64,qKn=1e-5;



var SNi=.001;
var nLn=.05,rLn=.005,rHt=2,Iwe=2**20,oLn=2**10;




var P4e=4,lLn=yNi+1,gLn=20,uLn=64,U4e=8,cLn=100,dLn=1e-13;



var BS=[.9914553711208126,.9491079123427585,.8648644233597691,.7415311855993945,.5860872354676911,.4058451513773972,.2077849550078985,0],fv=[.0229353220105292,.0630920926299786,.1047900103222502,.1406532597155259,.1690047266392679,.1903505780647854,.2044329400752989,.2094821410847278],sHt=[.1294849661688697,.2797053914892767,.3818300505051189,.4179591836734694],pLn=(()=>{let t=[],e=[];for(let s=0;s<7;s++)t.push(-BS[s]),e.push(fv[s]);t.push(0),e.push(fv[7]);for(let s=6;s>=0;s--)t.push(BS[s]),e.push(fv[s]);let i=(s,a)=>{if(s===0)return 1;let l=1,g=a;for(let u=2;u<=s;u++){let c=((2*u-1)*a*g-(u-1)*l)/u;l=g,g=c}return g},n=s=>Math.sqrt(s.reduce((a,l)=>a+l*l,0)),r=[];for(let s=0;s<15;s++){let a=t.map(g=>i(s,g));for(let g=0;g<2;g++)for(let u of r){let c=u.reduce((d,I,h)=>d+I*a[h],0);a=a.map((d,I)=>d-c*u[I])}let l=n(a);r.push(a.map(g=>g/l))}let o=n(e);return{nodes:t,rules:[14,13,12,11,10,9,8,7].map(s=>r[s].map(a=>a*o))}})(),aHt=pLn.rules;
var CLn=50,Q4e=10,lHt=.25,gHt=3;
var ALn=[1-BS[0],1-BS[1],1-BS[2],1-BS[3]];
var uHt=4,yLn=72;
var dHt=2**20;


var vLn=2**-40;




var Dtt=16,wLn=16,Bee=8,GLn=2**-50,xLn=2**-20,NLn=32,BLn=4,SLn=40,MLn=4096,WLn=3;

var Pb=20,nMe=.99,kLn=2e-4,$4e=1e-9,YLn=.6,VLn=2*Pb,FLn=10*Pb,DLn=1.005,XLn=.99,HLn=.05,rMe=.5,TLn=8,zLn=2**8;






var j1=0;
var PP;


var j9,O9=-1,mwe=-1;
var PLn=4;



var qLn=64;
var e4n=2**-30,fHt=2**-10,t4n=2**-10;
var n4n=.1,r4n=2**-900;




var l4n=1e3;
var u4n=256,c4n=50;


var CHt=4;
var p4n=3,f4n=20,WNi=50;


var YNi=30,A4n=1.15,AHt=36;


var OF=class extends Error{value;constructor(e){super(`The value is not finite (${String(e)}): it has no bigint representation`),this.name="NonFiniteValue",this.value=e}},eme=1e6,b4n=Math.log10((1+Math.sqrt(5))/2);






















var D4n={NonFiniteValue:OF,bfloorDiv:B0t,bfloorMod:v4n,bremainder:Z4n,bpow:w4n,babs:G4n,bsign:x4n,bmin:N4n,bmax:B4n,bgcd:S4n,blcm:M4n,bfactorial:W4n,bbinomial:Htt,bfibonacci:R4n,bat:Y4n,bsort:F4n,bwix:V4n,brangeCount:FNi};






var ZHt=[[3,.01495585217958292],[5,.253939833006323],[7,.9504178996162932],[9,2.097847961257068],[13,5.371920351148152]];












var eEe=LNi(t=>t,()=>0),tEe=LNi(t=>t.re,t=>t.im),J4n={fourier:eEe.fourier,fourier2:eEe.fourier2,complexFourier:tEe.fourier,complexFourier2:tEe.fourier2,matrixExp:t=>eEe.exp(t).re,complexMatrixExp:t=>{let{re:e,im:i}=tEe.exp(t);return e.map((n,r)=>n.map((o,s)=>({re:o,im:i[r][s]})))},matrixDeterminant:K4n,matrixInverse:KNi,matrixPower:L4n,matrixRowReduce:E4n};
var _4n=/^[\u0009-\u000d\u0020\u0085\u00a0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000]+$/;





var Ttt={ct:t=>{if(typeof t!="string")throw new TypeError(`expected a string input, got ${typeof t}`);return Gf(t)},tlength:t=>Oc(t).length,tupper:t=>Gf(t.toUpperCase()),tlower:t=>Gf(t.toLowerCase()),cfold:t=>Gf(t.toUpperCase().toLowerCase().replace(/ς/g,"σ")),trimText:j4n,padText:O4n,trepeat:(t,e)=>Gf(t.repeat(fwe(e,0,"StringRepeat: n must be a non-negative integer"))),srep:(t,e,i,n)=>P4n(t,e,i,n===void 0?1/0:fwe(n,1,"StringReplace: count must be a positive integer")),rerep:(t,e,i,n)=>{let r=n===void 0?1/0:fwe(n,1,"StringReplace: count must be a positive integer"),o=e.indexOf("/"),s=e.slice(0,o),a=new RegExp(e.slice(o+1),s.includes("g")?s:`${s}g`),l=[],g=0,u=0;for(;!(u>=r);){let c=a.exec(t);if(c===null)break;if(l.push(t.slice(g,c.index),i),g=c.index+c[0].length,u+=1,c[0].length===0){let d=(t.codePointAt(a.lastIndex)??0)>65535?2:1;if(l.push(t.slice(g,g+d)),g+=d,a.lastIndex+=d,a.lastIndex>t.length)break}}return l.push(t.slice(g)),Gf(l.join(""))},seqat:U4n,cmpc:(t,e)=>{let i=Array.from(t,o=>o.codePointAt(0)),n=Array.from(e,o=>o.codePointAt(0)),r=Math.min(i.length,n.length);for(let o=0;o<r;o++)if(i[o]!==n[o])return i[o]<n[o]?-1:1;return i.length===n.length?0:i.length<n.length?-1:1},cmpu:(t,e)=>t<e?-1:t>e?1:0,tord:(t,e)=>{let i=t.map(Gf),n=e?Ttt.cmpc:Ttt.cmpu;return Array.from(i,(r,o)=>o).sort((r,o)=>n(i[r],i[o]))},tnum:t=>t===1/0?"+oo":t===-1/0?"-oo":String(t),tconcat:(t,e)=>Gf(t+e),tjoin:(t,e)=>Gf(Oc(t).join(e)),tchars:t=>Oc(t).map(Gf),tjoinl:(t,e)=>Gf(t.map(Gf).join(e)),tel:(t,e)=>{let i=t[e];return i===void 0?i:Gf(i)},tat:(t,e)=>{let i=e>0?e-1:t.length+e;return Number.isInteger(e)&&e!==0&&i>=0&&i<t.length?Gf(t[i]):void 0}},ztt;
var S0t=(t,e,i)=>Dnn(t,e,i,ztt??17);

var wW=()=>({re:1/0,im:1/0}),UX=t=>t.re===0&&t.im===0,GHt=t=>t.re===0&&Math.abs(t.im)===1;


var See=t=>({space:t,c0:NaN,c1:NaN,c2:NaN,alpha:void 0}),sV={color:UN,colorIn(t){let e=t;if(typeof e!="object"||e===null||!["rgb","hsl","hsv","oklab","oklch"].includes(e.space)||typeof e.c0!="number"||typeof e.c1!="number"||typeof e.c2!="number"||e.alpha!==void 0&&typeof e.alpha!="number")throw new TypeError("A colour input must be an object {space, c0, c1, c2, alpha} of the space rgb, hsl, hsv, oklab or oklch");let i=e.space,n=e.alpha;if(i==="rgb")return{space:i,c0:e.c0,c1:e.c1,c2:e.c2,alpha:n};let r=Vv(i,e.c0,e.c1,e.c2),{c0:o,c1:s,c2:a}=r===void 0?See("rgb"):UN("rgb",...JP(i,r),void 0);return{space:"rgb",c0:o,c1:s,c2:a,alpha:n}},colorTo(t,e,i,n,r,o=!1){let s=Vv(e,i,n,r);if(s===void 0)return See(t);if(t==="oklch"){let[c,d,I]=e==="oklab"?QSe(s[0],s[1],s[2]):Vue(...JP(e,s));return UN("oklch",c,d,I,void 0)}if(t==="rgb"){let[c,d,I]=JP(e,s);return UN("rgb",c,d,I,void 0)}if(t===e&&!o)return UN(t,s[0],s[1],s[2],void 0);let{r:a,g:l,b:g}=Cz(e,s);if(!$4n(a,l,g))return See(t);if(t==="hsv"){let c=Ntt(a,l,g);return UN("hsv",c.h,c.s,c.v,void 0)}let u=Fue(a,l,g);return UN("hsl",u.h,u.s,u.l,void 0)},colorGamutMap(t,e,i,n,r){let o=e==="tuple"?"rgb":e,s=Vv(o,i,n,r);if(s===void 0)return See("rgb");let a=Cz(o,s),l=[a.r/255,a.g/255,a.b/255];if(e==="rgb"&&(t==="srgb"?l.every(I=>I>=0&&I<=1):Due(m0t(l,t))))return UN("rgb",i,n,r,void 0);let g=o==="oklch"?Xue(s[0],s[1],s[2],t):o==="oklab"?Xue(...QSe(s[0],s[1],s[2]),t):F9e(l[0],l[1],l[2],t),[u,c,d]=$xi(g,t);return UN("rgb",u,c,d,void 0)},colorContrast(t,e,i,n,r,o,s,a){let l=Vv(t,i,n,r),g=Vv(e,o,s,a);return l===void 0||g===void 0?NaN:cwe(Cz(t,l),Cz(e,g))},colormap(t,e){let i=Number.isFinite(e)?zxi(Hxi[t],e):void 0;return i===void 0?See("oklch"):UN("oklch",i.L,i.C,i.H,i.alpha)},colorToString(t,e,i,n,r,o){let s=yzn(t,e,i,n,o,r);if(s===void 0)throw new RangeError(`ColorToString: the channels (${e}, ${i}, ${n}) do not make a colour`);return s}};





var tEn=1<<25,UP=0,SK=0;




var Dc={...D4n,...Ttt,rangeCount:$f,cdivedge:(t,e,i,n)=>t!==t||e!==e||i!==i||n!==n?{re:NaN,im:NaN}:i===0&&n===0?t===0&&e===0?{re:NaN,im:NaN}:wW():Math.abs(i)===1/0||Math.abs(n)===1/0?Math.abs(t)===1/0||Math.abs(e)===1/0?{re:NaN,im:NaN}:{re:0,im:0}:Eke(t,e,i,n),digamma:t=>Number.isInteger(t)&&t<=0?1/0:XD(t),trigamma:t=>Number.isInteger(t)&&t<=0?1/0:lYe(t),polygamma:(t,e)=>t===-1?Number.isInteger(e)&&e<=0?1/0:e>0?Yct(e):NaN:Number.isInteger(t)&&t>=0&&Number.isInteger(e)&&e<=0?1/0:Jai(t,e),nd:(t,e,i)=>n=>i==="vector"||i===void 0&&Array.isArray(t(n))?Xsi(r=>{let o=t(r);return Array.isArray(o)?o.map(JNi):void 0},n,e)??NaN:Ysi(iEe(t),n,e),heaviside:t=>Number.isNaN(t)?NaN:t<0?0:t===0?.5:1,at:(t,e)=>{if(!Array.isArray(t))return NaN;let i=t.length;if(Array.isArray(e)){let o=[];if(q4n(e)){let s=Math.min(e.length,i);for(let a=0;a<s;a++)e[a]===!0&&o.push(t[a]);return o}for(let s of e){let a=xHt(s);if(!Number.isInteger(a)){if(!(typeof s=="number"||s===void 0||typeof s=="object"&&s!==null&&typeof s.re=="number"))return NaN;o.push(NaN);continue}let l=a>0?a-1:i+a;a===0||l<0||l>=i?o.push(NaN):o.push(t[l])}return o}let n=xHt(e);if(!Number.isInteger(n))return NaN;let r=n>0?n-1:i+n;return e===0||r<0||r>=i?NaN:t[r]},integrate:(t,e,i,n,r)=>{if(!BHt())return NaN;try{let o=NHt(iEe(t));if(Number.isFinite(e)!==Number.isFinite(i)){let a=Math.min(e,i),l=Math.max(e,i),g=Number.isFinite(a)?sMe(o,a):sMe(u=>o(-u),-l);if(g!==null)return SK<0?NaN:e>i?-g.estimate:g.estimate}let s=a4(o,e,i,{initialPanels:n,singularEndpoints:!0});if(s.divergent){if(s.undecided===!0)return NaN;let a=iMe(o,e,i);return a===0?NaN:a*(1/0)}if(s.nanRegion===!0)return NaN;if(!Number.isFinite(s.estimate)){let a=iMe(o,e,i);if(a!==0)return a*(1/0);if(mNi(o,e,i))return NaN;if(hNi(o,e,i))return NaN}return SK<0?NaN:s.converged||s.extrapolated===!0||s.singularCorner===!0||x0t(s,1e7)?s.estimate:UP>1||JLn()?NaN:Rxe(o,e,i,1e7,void 0,r).estimate}finally{UP--}},integrateMC:(t,e,i,n)=>{if(!BHt())return NaN;try{let r=NHt(iEe(t)),o=Rxe(r,e,i,1e7,void 0,n).estimate;return SK<0?NaN:o}finally{UP--}},smoothstep:(t,e,i)=>{if(Number.isNaN(t)||Number.isNaN(e)||Number.isNaN(i))return NaN;if(t===e)return i<t?0:1;let n=Math.min(Math.max((i-t)/(e-t),0),1);return n*n*(3-2*n)},sinIntegral:E1e,binomial:v9,mode:t=>WHt(t)?NaN:Yui(t),quartile:(t,e)=>WHt(t)?NaN:Hdt(t)[e],skewness:kui,kurtosis:Rui,covariance:Tui,populationCovariance:zui,correlation:Kui,chunkCount:SHt,partitionSize:MHt,chunk:(t,e)=>{let i=SHt(e),n=Math.ceil(t.length/i);return Array.from({length:i},(r,o)=>Array.prototype.slice.call(t,o*n,(o+1)*n))},partition:(t,e)=>{let i=MHt(e);return Array.from({length:Math.ceil(t.length/i)},(n,r)=>Array.prototype.slice.call(t,r*i,(r+1)*i))},...J4n,csin:t=>qg(new Ze(t.re,t.im).sin()),ccos:t=>qg(new Ze(t.re,t.im).cos()),ctan:t=>qg(new Ze(t.re,t.im).tan()),casin:t=>qg(tle(new Ze(t.re,t.im))),cacos:t=>qg(gIe(new Ze(t.re,t.im))),catan:t=>GHt(t)?wW():qg(_ke(new Ze(t.re,t.im))),csinh:t=>qg(new Ze(t.re,t.im).sinh()),ccosh:t=>qg(new Ze(t.re,t.im).cosh()),ctanh:t=>qg(new Ze(t.re,t.im).tanh()),csqrt:t=>qg(eBt(new Ze(t.re,t.im))),cinvhav:t=>qg(tle(eBt(new Ze(t.re,t.im))).mul(2)),cexp:t=>qg(new Ze(t.re,t.im).exp()),churwitzZeta:(t,e)=>t.re===1&&t.im===0&&e.im!==0?wW():GZ([t,e],fF,(i,n)=>cp(i,n)?.value),clerchPhi:(t,e,i)=>GZ([t,e,i],H9e,qhe),cpolyLog:(t,e)=>GZ([t,e],v0t,(i,n)=>i.im===0&&Number.isInteger(i.re)&&i.re>=2?gct(i,n):y0t(i,n)),cellipticK:t=>GZ([t],IYe,uct),cellipticE:t=>GZ([t],hYe,W1e),chypergeometric2F1:(t,e,i,n)=>GZ([t,e,i,n],Uct,(r,o,s,a)=>ule(r,o,s,a)),clambertW:(t,e)=>GZ([t],i=>Gle(i,e?.re??0),i=>tai(i,e?.re??0)),cln:t=>qg(new Ze(t.re,t.im).log()),clog10:t=>({re:Math.log10(Q4n(t)),im:Math.atan2(t.im,t.re)/Math.LN10}),cpow:(t,e)=>{let i=typeof t=="number"?new Ze(t,0):new Ze(t.re,t.im),n=typeof e=="number"?new Ze(e,0):new Ze(e.re,e.im);if(i.re===0&&i.im===0)return n.re>0?{re:0,im:0}:n.re<0&&n.im===0?wW():{re:NaN,im:NaN};if(i.im===0&&n.im===0){let r=S0t(i.re,null,n.re);if(r!==void 0)return{re:r,im:0}}return qg(Sre(i,n))},croot:(t,e)=>{let i=typeof t=="number"?{re:t,im:0}:t,n=typeof e=="number"?{re:e,im:0}:e;return i.im===0&&n.im===0&&Number.isInteger(n.re)&&n.re%2!==0?{re:n.re===3?Math.cbrt(i.re):Math.sign(i.re)*Math.pow(Math.abs(i.re),1/n.re),im:0}:Dc.cpow(i,eEn({re:1,im:0},n))},ccot:t=>UX(t)?wW():qg(new Ze(t.re,t.im).cot()),csec:t=>qg(new Ze(t.re,t.im).sec()),ccsc:t=>UX(t)?wW():qg(new Ze(t.re,t.im).csc()),ccoth:t=>UX(t)?wW():qg(new Ze(t.re,t.im).coth()),csech:t=>qg(new Ze(t.re,t.im).sech()),ccsch:t=>UX(t)?wW():qg(new Ze(t.re,t.im).csch()),cacot:t=>GHt(t)?wW():qg($ut(new Ze(t.re,t.im))),casec:t=>UX(t)?{re:NaN,im:NaN}:qg(Qut(new Ze(t.re,t.im))),cacsc:t=>UX(t)?{re:NaN,im:NaN}:qg(Uut(new Ze(t.re,t.im))),cacoth:t=>qg(Put(new Ze(t.re,t.im))),casech:t=>UX(t)?{re:1/0,im:0}:qg(Out(new Ze(t.re,t.im))),cacsch:t=>qg(jke(new Ze(t.re,t.im))),cacosh:t=>qg(Jut(new Ze(t.re,t.im))),catanh:t=>qg(_ut(new Ze(t.re,t.im))),casinh:t=>qg(jut(new Ze(t.re,t.im))),cabs:t=>Math.abs(t.re)===1/0||Math.abs(t.im)===1/0?1/0:new Ze(t.re,t.im).abs(),carg:t=>Ltt(t)?NaN:new Ze(t.re,t.im).arg(),cconj:t=>({re:t.re,im:-t.im}),cneg:t=>({re:-t.re,im:t.im===0?0:-t.im}),...sV};


var jNi=16;
var J9e=Object.freeze({root:(t,e)=>e===0?NaN:t<0&&Number.isInteger(e)&&e%2!==0?-Math.pow(-t,1/e):S0t(t,void 0,1/e)??Math.pow(t,1/e),erf:t=>aQ(t),erfc:t=>fle(t),fresnelc:t=>Ble(t),fresnels:t=>Nle(t),sinc:t=>Math.abs(t)===1/0?0:uli(t),gamma:t=>Number.isInteger(t)&&t<=0?1/0:Yu(t),gammaln:t=>Yct(t),factorial:t=>Number.isInteger(t)?t<0?1/0:den(t):Yu(t+1),factorial2:t=>Number.isInteger(t)&&t<0&&t%2===0?1/0:hle(t),zeta:t=>sw(t),chop:(t,e)=>Math.abs(t)<=e?0:t,atan2:(t,e)=>Math.atan2(t+0,e+0),acot:t=>t>0?Math.atan(1/t):Math.PI/2-Math.atan(t),asec:t=>Math.acos(1/t),acsc:t=>Math.asin(1/t),acoth:vbi,asech:wbi,acsch:Zbi,coth:t=>1/Math.tanh(t),fract:t=>t-Math.floor(t),hav:t=>Math.sin(t/2)**2,gcd:(t,e)=>yct(t,e),lcm:(t,e)=>Rsi(t,e),heaviside:t=>Dc.heaviside(t),remainder:aEn,smoothstep:(t,e,i)=>Dc.smoothstep(t,e,i),invhav:t=>2*Math.asin(Math.sqrt(t)),erfinv:t=>nYe(t),erfi:t=>x2e(t),beta:(t,e)=>Hct(t,e),betareg:(t,e,i)=>p1(t,e,i),gammareg:(t,e)=>gQ(t,e),digamma:t=>Dc.digamma(t),trigamma:t=>Dc.trigamma(t),polygamma:(t,e)=>Dc.polygamma(t,e),airyai:t=>zct(t),airybi:t=>Kct(t),airyaiprime:t=>Lct(t),airybiprime:t=>Ect(t),besselj:(t,e)=>yS(t,e),bessely:(t,e)=>t===0&&e===0?-1/0:xle(t,e),besseli:(t,e)=>ek(t,e),besselk:(t,e)=>t===0&&e===0?1/0:Tct(t,e),sinint:t=>E1e(t),cosint:t=>t<0?NaN:B2e(t),expint:t=>kct(t),logint:t=>lai(t),agm:YHt,agm1:t=>YHt(1,t),elliptick:t=>IYe(t),elliptice:t=>hYe(t),ellipticeinc:(t,e)=>jct(t,e),ellipticf:(t,e)=>_ct(t,e),ellipticpi:(t,e)=>Oct(t,e),ellipticpiinc:(t,e,i)=>Pct(t,e,i),hyp1f1:(t,e,i)=>Qct(t,e,i),hyp2f1:(t,e,i,n)=>Uct(t,e,i,n),hurwitzzeta:(t,e)=>fF(t,e),zetagen:(t,e)=>_ai(t,e),gammaupper:(t,e)=>QNi(t,e),harmonic:t=>RHt(t),harmonic2:(t,e)=>RHt(t,e),lerchphi:(t,e,i)=>H9e(t,e,i),polylog:(t,e)=>v0t(t,e),dirichleteta:t=>Ezn(t),dirichletbeta:t=>Jzn(t),stieltjes:t=>EBt(t),stieltjesa:(t,e)=>EBt(t,e),clausen:(t,e)=>eMe(t,e),chebyshevt:(t,e)=>oV("ChebyshevT",t,e),chebyshevu:(t,e)=>oV("ChebyshevU",t,e),legendrep:(t,e)=>oV("LegendreP",t,e),hermiteh:(t,e)=>oV("HermiteH",t,e),laguerrel:(t,e)=>oV("LaguerreL",t,e),laguerrela:(t,e,i)=>oV("LaguerreL",t,i,e),alegendrep:(t,e,i)=>sNi(t,e,i),lambertw:t=>Gle(t),lambertwk:(t,e)=>Gle(t,e),fibonacci:cEn,isprime:t=>Number.isFinite(t)&&Math.abs(t)>Number.MAX_SAFE_INTEGER?!1:pEn(t),moebiusmu:t=>{let e=nEe("MoebiusMu",t);return e===void 0?NaN:e.some(i=>i>1)?0:e.length%2===0?1:-1},primenu:t=>nEe("PrimeNu",t)?.length??NaN,primeomega:t=>nEe("PrimeOmega",t)?.reduce((e,i)=>e+i,0)??NaN,totient:t=>{if(t===0)return 0;if(!Number.isInteger(t))return NaN;let e=Math.abs(M0t("Totient",t)),i=e;for(let n of PNi(e))i=i/n*(n-1);return i},primepi:t=>oEn(t),nthprime:t=>sEn(t)});

var QP=20000768,rEn=1270660,$P=256,n0e={composite:new Uint8Array(0),before:new Uint32Array(1),size:0};




var lEn=.5772156649015329;

var kHt=[1/6/2,-1/30/24,1/42/720,-1/30/40320,5/66/3628800,-691/2730/479001600];


var dEn=["cneg","csqrt","cexp","cln","clog10","csin","ccos","ctan","ccot","csec","ccsc","csinh","ccosh","ctanh","csech","ccsch","catan","casin","cacos","cacot","casec","cacsc","ccoth","casinh","cacosh","catanh","cacoth","casech","cacsch","cconj","cabs","carg"];
var W0t=Object.freeze({cplx:t=>({re:t,im:0}),cadd:(t,e)=>({re:t.re+e.re,im:t.im+e.im}),csub:(t,e)=>({re:t.re-e.re,im:t.im-e.im}),cmul:(t,e)=>({re:t.re*e.re-t.im*e.im,im:t.re*e.im+t.im*e.re}),cdiv:(t,e)=>{let i=e.re*e.re+e.im*e.im,n=t.re*e.re+t.im*e.im,r=t.im*e.re-t.re*e.im;return Kut(t.re,t.im,e.re,e.im,i,n,r)?{re:n/i,im:r/i}:Dc.cdivedge(t.re,t.im,e.re,e.im)},cpow:(t,e)=>{if(e.im===0&&(e.re===2||e.re===3)&&t.im!==0&&Number.isFinite(t.re)&&Number.isFinite(t.im)){let i=t.re*t.re-t.im*t.im,n=2*t.re*t.im;if(e.re===3&&([i,n]=[t.re*i-t.im*n,t.re*n+t.im*i]),Number.isFinite(i)&&Number.isFinite(n))return{re:i===0?0:i,im:n===0?0:n}}return Dc.cpow(t,e)},croot:(t,e)=>Dc.croot(t,e),...Object.fromEntries(dEn.map(t=>[t,Dc[t]])),cinvhav:t=>Dc.cinvhav(t),cgamma:t=>GZ([t],J9e.gamma,e=>rf(e)),cgammaupper:(t,e)=>GZ([t,e],QNi,uIe),csign:t=>{if(Number.isNaN(t.re)||Number.isNaN(t.im))return{re:NaN,im:0};if(t.im===0)return{re:Math.sign(t.re)+0,im:0};let e=Math.max(Math.abs(t.re),Math.abs(t.im)),[i,n]=[t.re/e,t.im/e],r=Math.hypot(i,n);return{re:i/r+0,im:n/r}},churwitzzeta:(t,e)=>Dc.churwitzZeta(t,e),cpolygamma:(t,e)=>GZ([{re:t,im:0},e],Dc.polygamma,(i,n)=>i.re===-1?rM(n):vR(i.re,n)),cdigamma:t=>GZ([t],Dc.digamma,e=>vR(0,e)),czetagen:(t,e)=>GZ([t,{re:e,im:0}],_ai,(i,n)=>S1e(i,n)?.value),czeta:t=>Dc.churwitzZeta(t,{re:1,im:0}),clerchphi:(t,e,i)=>Dc.clerchPhi(t,e,i),cpolylog:(t,e)=>Dc.cpolyLog(t,e),celliptick:t=>Dc.cellipticK(t),celliptice:t=>Dc.cellipticE(t),chyp2f1:(t,e,i,n)=>Dc.chypergeometric2F1(t,e,i,n),clambertw:t=>Dc.clambertW(t),sphharmy:(t,e,i,n)=>{let[r,o]=lNi(t,e,i,n);return{re:r,im:o}},mandelbrot:(t,e)=>VHt(0,0,t,e),julia:(t,e,i)=>VHt(t.re,t.im,e,i),cre:t=>t.re,cim:t=>t.im,ceq:(t,e)=>t.re===e.re&&t.im===e.im,cne:(t,e)=>t.re!==e.re||t.im!==e.im}),IEn=Object.freeze({...J9e,...W0t,pow:ONi,mod:_Ni,normalize:SS});
var Ktt=t=>typeof t=="object"&&t!==null&&typeof t.re=="number"&&typeof t.im=="number",Ltt=t=>t.im!==0&&(t.re===1/0||t.re===-1/0||t.im===1/0||t.im===-1/0),hEn=new Set(["[object Int8Array]","[object Uint8Array]","[object Uint8ClampedArray]","[object Int16Array]","[object Uint16Array]","[object Int32Array]","[object Uint32Array]","[object Float16Array]","[object Float32Array]","[object Float64Array]"]),FHt=t=>ArrayBuffer.isView(t)&&hEn.has(Object.prototype.toString.call(t));






















var bEn={"cold-pool":15,"cold-kernel":.25,warm:.12},iBi=class{serial;pooled={};closeCalls=0;choose(t,e,i,n,r,o){let s=this.serial?this.serial.ms*(t/this.serial.passes):t*n*1e-6,a=this.pooled[r],l=a?a.ms*Math.max(.8,t/a.passes):bEn[r]+i*3e-6+s/Math.min(4,e),g=e>1&&s>1.25*l;return o&&e>1&&r!=="cold-pool"&&(this.serial!==void 0||a!==void 0)&&s>=.5*l&&s<=2*l&&++this.closeCalls%16===0?{usePool:!g,basis:"sample"}:{usePool:g,basis:this.serial!==void 0||a!==void 0?"measured":"estimate"}}observe(t,e,i){if(i<.05)return;let n=t==="serial"?this.serial:this.pooled[t],r={passes:e,ms:n?.75*n.ms*(e/n.passes)+.25*i:i};t==="serial"?this.serial=r:this.pooled[t]=r}},yEn=16e6;




var rBi=t=>(t?.budgets?.length??0)>0,KHt=new WeakMap,xEn=new iBi;


var c1=Object.freeze({kind:"value"}),kT=Object.freeze({kind:"statement"}),Kp=Object.freeze({kind:"raw"}),rEe=Object.freeze({kind:"opaque"});
var Cwe=Object.freeze({kind:"bound"}),$V=Object.freeze({kind:"clause"}),LHt=Object.freeze({kind:"clause",type:"integer",unordered:!0});
var gMe=["commutative","associative","idempotent","involution"];
var aBi="_multiClauseFunction";
var mc=class extends Error{constructor(e,i){super(i),this.code=e,this.name="ClauseDefinitionError"}code};





























var PEn=100,B8=25e3,JHt=1e4,_Ht=new WeakMap,eU=0,b1=0;

var tse=Symbol("derivative-over-budget"),ise=!1,Awe=0;
var dBi=0;




var V0t={Sin:["Cos","_"],Cos:["Negate",["Sin","_"]],Tan:["Power",["Sec","_"],2],Sec:["Multiply",["Tan","_"],["Sec","_"]],Csc:["Multiply",["Negate",["Cot","_"]],["Csc","_"]],Cot:["Negate",["Power",["Csc","_"],2]],Arcsin:["Power",["Subtract",1,["Power","_",2]],["Negate","Half"]],Arccos:["Negate",["Power",["Subtract",1,["Power","_",2]],["Negate","Half"]]],Arctan:["Power",["Add",1,["Power","_",2]],-1],Arcsec:["Divide",1,["Multiply",["Abs","_"],["Sqrt",["Subtract",["Power","_",2],1]]]],Arccsc:["Negate",["Divide",1,["Multiply",["Abs","_"],["Sqrt",["Subtract",["Power","_",2],1]]]]],Arccot:["Negate",["Power",["Add",1,["Power","_",2]],-1]],Sinh:["Cosh","_"],Cosh:["Sinh","_"],Tanh:["Power",["Sech","_"],2],Sech:["Negate",["Multiply",["Tanh","_"],["Sech","_"]]],Csch:["Negate",["Multiply",["Coth","_"],["Csch","_"]]],Coth:["Negate",["Power",["Csch","_"],2]],Arsinh:["Power",["Add",["Power","_",2],1],["Negate","Half"]],Arcosh:["Power",["Subtract",["Power","_",2],1],["Negate","Half"]],Artanh:["Power",["Subtract",1,["Power","_",2]],-1],Arsech:["Negate",["Divide",1,["Multiply","_",["Sqrt",["Subtract",1,["Power","_",2]]]]]],Arcsch:["Negate",["Divide",1,["Multiply",["Abs","_"],["Sqrt",["Add",1,["Power","_",2]]]]]],Arcoth:["Power",["Subtract",1,["Power","_",2]],-1],Ln:["Divide",1,"_"],Log:["Power",["Multiply","_",["Ln","10"]],-1],Sqrt:["Multiply",["Power","_",["Negate","Half"]],"Half"],Abs:["Sign","_"],Floor:0,Ceil:0,Round:0,Truncate:0,Sign:0,Erf:["Multiply",["Divide","2",["Sqrt","Pi"]],["Exp",["Negate",["Square","_"]]]],Gamma:["Multiply",["Gamma","_"],["Digamma","_"]],Erfc:["Negate",["Multiply",["Divide",2,["Sqrt","Pi"]],["Exp",["Negate",["Square","_"]]]]],GammaLn:["Digamma","_"],LogGamma:["Digamma","_"],Digamma:["Trigamma","_"],HarmonicNumber:["Trigamma",["Add","_",1]],Trigamma:["PolyGamma",2,"_"],LambertW:["Divide",["LambertW","_"],["Multiply","_",["Add",1,["LambertW","_"]]]],FresnelS:["Sin",["Multiply",["Divide","Pi",2],["Square","_"]]],FresnelC:["Cos",["Multiply",["Divide","Pi",2],["Square","_"]]],Erfi:["Multiply",["Divide",2,["Sqrt","Pi"]],["Exp",["Square","_"]]],SinIntegral:["Divide",["Sin","_"],"_"],CosIntegral:["Divide",["Cos","_"],"_"],SinhIntegral:["Divide",["Sinh","_"],"_"],CoshIntegral:["Divide",["Cosh","_"],"_"],ExpIntegralEi:["Divide",["Exp","_"],"_"],LogIntegral:["Divide",1,["Ln","_"]],AiryAi:["AiryAiPrime","_"],AiryBi:["AiryBiPrime","_"],AiryAiPrime:["Multiply","_",["AiryAi","_"]],AiryBiPrime:["Multiply","_",["AiryBi","_"]]},QEn={ErfInv:(t,e)=>e.length!==1?void 0:[t.expr(["Multiply",["Divide",["Sqrt","Pi"],2],["Exp",["Square",["ErfInv",e[0]]]]])],HurwitzZeta:(t,e)=>e.length!==2?void 0:[void 0,t.expr(["Negate",["Multiply",e[0],["HurwitzZeta",["Add",e[0],1],e[1]]]])],LerchPhi:(t,e)=>{if(e.length!==3)return;let[i,n,r]=e;return[t.expr(["Divide",["Subtract",["LerchPhi",i,["Subtract",n,1],r],["Multiply",r,["LerchPhi",i,n,r]]],i]),void 0,t.expr(["Negate",["Multiply",n,["LerchPhi",i,["Add",n,1],r]]])]},Beta:(t,e)=>{if(e.length!==2)return;let[i,n]=e;return[t.expr(["Multiply",["Beta",i,n],["Subtract",["Digamma",i],["Digamma",["Add",i,n]]]]),t.expr(["Multiply",["Beta",i,n],["Subtract",["Digamma",n],["Digamma",["Add",i,n]]]])]},LogBarnesG:(t,e)=>e.length!==1?void 0:[PHt(t,e[0])],BarnesG:(t,e)=>e.length!==1?void 0:[t.expr(["Multiply",["BarnesG",e[0]],PHt(t,e[0])])],Hypergeometric2F1:(t,e)=>{if(e.length!==4)return;let[i,n,r,o]=e;return[void 0,void 0,void 0,t.expr(["Multiply",["Divide",["Multiply",i,n],r],["Hypergeometric2F1",["Add",i,1],["Add",n,1],["Add",r,1],o]])]},EllipticK:(t,e)=>{if(e.length!==1)return;let i=e[0];return[t.expr(["Divide",["Subtract",["EllipticE",i],["Multiply",["Subtract",1,i],["EllipticK",i]]],["Multiply",2,i,["Subtract",1,i]]])]},EllipticE:(t,e)=>{if(e.length!==1)return;let i=e[0];return[t.expr(["Divide",["Subtract",["EllipticE",i],["EllipticK",i]],["Multiply",2,i]])]},ClausenCl:(t,e)=>{if(e.length!==2)return;let[i,n]=e,r=E(i)?i.re:NaN;if(!Number.isInteger(r)||r<1)return;if(r===1){let s=t.angularUnit==="rad"?["Divide",n,2]:["Divide",["Divide",n,2],Kx(t)];return[void 0,t.expr(["Negate",["Divide",["Cot",s],2]])]}let o=["ClausenCl",r-1,n];return[void 0,t.expr(r%2===0?o:["Negate",o])]},GammaRegularized:(t,e)=>{if(e.length!==2&&e.length!==3)return;let i=e[0],n=r=>["Divide",["Multiply",["Power",r,["Subtract",i,1]],["Exp",["Negate",r]]],["Gamma",i]];return e.length===2?[void 0,t.expr(["Negate",n(e[1])])]:[void 0,t.expr(["Negate",n(e[1])]),t.expr(n(e[2]))]},BetaRegularized:(t,e)=>{if(e.length!==3&&e.length!==4)return;let[i,n]=e.slice(-2),r=o=>["Divide",["Multiply",["Power",o,["Subtract",i,1]],["Power",["Subtract",1,o],["Subtract",n,1]]],["Beta",i,n]];return e.length===3?[t.expr(r(e[0])),void 0,void 0]:[t.expr(["Negate",r(e[0])]),t.expr(r(e[1])),void 0,void 0]}};











var Utt=new WeakMap;





var V1;


var QHt=new WeakMap;









var F0t={PointX:0,PointY:1,PointZ:2},ABi={At:[2,1/0],First:[1,1],Second:[1,1],Third:[1,1],Last:[1,1],Rest:[1,1],Most:[1,1],Reverse:[1,1],Take:[2,2],Drop:[2,2],DeleteAt:[2,2],RotateLeft:[1,2],RotateRight:[1,2],Slice:[2,3]};

var aJn=new Set(["Tuple","PointList","List"]);






















var hJn=24;






var eTt=new WeakMap;

var yJn=new Set(["Add","Subtract","Negate","Multiply","Square","Exp","Sin","Cos","Sinh","Cosh","Erf","Erfc","Erfi","Abs"]),vJn=new Set(["Divide","Power","Sqrt","Root",...Object.keys(V0t).filter(t=>!["Floor","Ceil","Round","Truncate","Sign"].includes(t))]);









var xJn=["Assign","Declare","Return","Break","Continue"],NJn=["If","Which","And","Or","Coalesce","Hold","Function"];










var $m=Bi;




var aEe=Ia;







var bG=t=>({status:"invalid-contour",reason:t}),QN=t=>({status:"unsupported",reason:t});




var nme=mu;


var T0t=a0;





























var lEe=new WeakMap;



var gEe=0,JJn=8;













var UJn=200,QJn=8,Lue={count:0};





var i_n=[{match:["Power",["Add",["Multiply","_a","_x"],"__b"],"_n"],replace:["Divide",["Power",["Add",["Multiply","_a","_x"],"__b"],["Add","_n",1]],["Multiply","_a",["Add","_n",1]]],condition:t=>Go(t)&&!t._n.isSame(-1)},{match:["Power",["Add",["Multiply","_a","_x"],"__b"],1/2],replace:["Divide",["Multiply",2,["Power",["Add",["Multiply","_a","_x"],"__b"],3]],["Multiply",3,"_a"]],condition:t=>Go(t)&&E(t._a)},{match:["Power",["Add",["Multiply","_a","_x"],"__b"],1/3],replace:["Divide",["Multiply",3,["Power",["Add",["Multiply","_a","_x"],"__b"],4]],["Multiply",4,"_a"]],condition:t=>Go(t)&&E(t._a)},{match:["Power","_a","_x"],replace:["Divide",["Power","_a","_x"],["Ln","_a"]],condition:t=>Go(t)&&!t._a.has("_x")},{match:["Abs",["Add",["Multiply","_a","_x"],"__b"]],replace:["Divide",["Multiply",["Add",["Multiply","_a","_x"],"__b"],["Abs",["Add",["Multiply","_a","_x"],"__b"]]],["Multiply",2,"_a"]],condition:t=>Go(t)&&gTt(t)},{match:["Abs",["Add","_x","__b"]],replace:["Divide",["Multiply",["Add","_x","__b"],["Abs",["Add","_x","__b"]]],2],condition:t=>Go(t)&&U(t._x)&&gTt(t)},{match:["Abs","_x"],replace:["Divide",["Multiply","_x",["Abs","_x"]],2],condition:t=>Go(t)&&U(t._x)},{match:["Power",["Add",["Multiply","_a","_x"],"__b"],-1],replace:["Divide",["Ln",["Abs",["Add",["Multiply","_a","_x"],"__b"]]],"_a"],condition:Go},{match:["Power",["Add","_x","__b"],-1],replace:["Ln",["Abs",["Add","_x","__b"]]],condition:t=>Go(t)&&U(t._x)},{match:["Divide",1,["Add",["Multiply","_a","_x"],"__b"]],replace:["Divide",["Ln",["Abs",["Add",["Multiply","_a","_x"],"__b"]]],"_a"],condition:Go},{match:["Divide",1,["Add","_x","__b"]],replace:["Ln",["Abs",["Add","_x","__b"]]],condition:t=>Go(t)&&U(t._x)},{match:["Ln",["Add",["Multiply","_a","_x"],"__b"]],replace:["Subtract",["Divide",["Multiply",["Add",["Multiply","_a","_x"],"__b"],["Ln",["Add",["Multiply","_a","_x"],"__b"]]],"_a"],"_x"],condition:Go},{match:["Exp",["Add",["Multiply","_a","_x"],"__b"]],replace:["Divide",["Exp",["Add",["Multiply","_a","_x"],"__b"]],"_a"],condition:Go},{match:["Power",["Sech",["Add",["Multiply","_a","_x"],"__b"]],2],replace:["Divide",["Tanh",["Add",["Multiply","_a","_x"],"__b"]],"_a"],condition:Go},{match:["Power",["Sin",["Add",["Multiply","_a","_x"],"__b"]],2],replace:["Subtract",["Divide","_x",2],["Divide",["Sin",["Multiply",2,["Add",["Multiply","_a","_x"],"__b"]]],["Multiply",4,"_a"]]],condition:Go},{match:["Power",["Cos",["Add",["Multiply","_a","_x"],"__b"]],2],replace:["Add",["Divide","_x",2],["Divide",["Sin",["Multiply",2,["Add",["Multiply","_a","_x"],"__b"]]],["Multiply",4,"_a"]]],condition:Go},{match:["Sin",["Add",["Multiply","_a","_x"],"__b"]],replace:["Divide",["Negate",["Cos",["Add",["Multiply","_a","_x"],"__b"]]],"_a"],condition:Go},{match:["Cos",["Add",["Multiply","_a","_x"],"__b"]],replace:["Divide",["Sin",["Add",["Multiply","_a","_x"],"__b"]],"_a"],condition:Go},{match:["Tan",["Add",["Multiply","_a","_x"],"__b"]],replace:["Divide",["Ln",["Abs",["Sec",["Add",["Multiply","_a","_x"],"__b"]]]],"_a"],condition:Go},{match:["Sec",["Add",["Multiply","_a","_x"],"__b"]],replace:["Divide",["Ln",["Abs",["Add",["Sec",["Add",["Multiply","_a","_x"],"__b"]],["Tan",["Add",["Multiply","_a","_x"],"__b"]]]]],"_a"],condition:Go},{match:["Csc",["Add",["Multiply","_a","_x"],"__b"]],replace:["Divide",["Negate",["Ln",["Abs",["Add",["Csc",["Add",["Multiply","_a","_x"],"__b"]],["Cot",["Add",["Multiply","_a","_x"],"__b"]]]]]],"_a"],condition:Go},{match:["Cot",["Add",["Multiply","_a","_x"],"__b"]],replace:["Divide",["Ln",["Abs",["Sin",["Add",["Multiply","_a","_x"],"__b"]]]],"_a"],condition:Go},{match:["Power",["Sec",["Add",["Multiply","_a","_x"],"__b"]],2],replace:["Divide",["Tan",["Add",["Multiply","_a","_x"],"__b"]],"_a"],condition:Go},{match:["Power",["Csc",["Add",["Multiply","_a","_x"],"__b"]],2],replace:["Divide",["Negate",["Cot",["Add",["Multiply","_a","_x"],"__b"]]],"_a"],condition:Go},{match:["Multiply",["Sec",["Add",["Multiply","_a","_x"],"__b"]],["Tan",["Add",["Multiply","_a","_x"],"__b"]]],replace:["Divide",["Sec",["Add",["Multiply","_a","_x"],"__b"]],"_a"],condition:Go},{match:["Multiply",["Csc",["Add",["Multiply","_a","_x"],"__b"]],["Cot",["Add",["Multiply","_a","_x"],"__b"]]],replace:["Divide",["Negate",["Csc",["Add",["Multiply","_a","_x"],"__b"]]],"_a"],condition:Go},{match:["Sinh",["Add",["Multiply","_a","_x"],"__b"]],replace:["Divide",["Cosh",["Add",["Multiply","_a","_x"],"__b"]],"_a"],condition:Go},{match:["Cosh",["Add",["Multiply","_a","_x"],"__b"]],replace:["Divide",["Sinh",["Add",["Multiply","_a","_x"],"__b"]],"_a"],condition:Go},{match:["Tanh",["Add",["Multiply","_a","_x"],"__b"]],replace:["Divide",["Ln",["Cosh",["Add",["Multiply","_a","_x"],"__b"]]],"_a"],condition:Go},{match:["Sech",["Add",["Multiply","_a","_x"],"__b"]],replace:["Divide",["Arctan",["Sinh",["Add",["Multiply","_a","_x"],"__b"]]],"_a"],condition:Go},{match:["Csch",["Add",["Multiply","_a","_x"],"__b"]],replace:["Divide",["Negate",["Ln",["Abs",["Coth",["Divide",["Add",["Multiply","_a","_x"],"__b"],2]]]]],"_a"],condition:Go},{match:["Coth",["Add",["Multiply","_a","_x"],"__b"]],replace:["Divide",["Negate",["Ln",["Abs",["Csch",["Add",["Multiply","_a","_x"],"__b"]]]]],"_a"],condition:Go},{match:["Arsinh",["Add",["Multiply","_a","_x"],"__b"]],replace:["Divide",["Subtract",["Multiply",["Add",["Multiply","_a","_x"],"__b"],["Arsinh",["Add",["Multiply","_a","_x"],"__b"]]],["Sqrt",["Add",["Power",["Add",["Multiply","_a","_x"],"__b"],2],1]]],"_a"],condition:Go},{match:["Arcosh",["Add",["Multiply","_a","_x"],"__b"]],replace:["Divide",["Subtract",["Multiply",["Add",["Multiply","_a","_x"],"__b"],["Arcosh",["Add",["Multiply","_a","_x"],"__b"]]],["Sqrt",["Subtract",["Power",["Add",["Multiply","_a","_x"],"__b"],2],1]]],"_a"],condition:Go},{match:["Artanh",["Add",["Multiply","_a","_x"],"__b"]],replace:["Divide",["Add",["Multiply",["Add",["Multiply","_a","_x"],"__b"],["Artanh",["Add",["Multiply","_a","_x"],"__b"]]],["Multiply",["Rational",1,2],["Ln",["Subtract",1,["Power",["Add",["Multiply","_a","_x"],"__b"],2]]]]],"_a"],condition:Go},{match:["Arcoth",["Add",["Multiply","_a","_x"],"__b"]],replace:["Divide",["Add",["Multiply",["Add",["Multiply","_a","_x"],"__b"],["Arcoth",["Add",["Multiply","_a","_x"],"__b"]]],["Multiply",["Rational",1,2],["Ln",["Subtract",["Power",["Add",["Multiply","_a","_x"],"__b"],2],1]]]],"_a"],condition:Go},{match:["Arsech",["Add",["Multiply","_a","_x"],"__b"]],replace:["Divide",["Add",["Multiply",["Add",["Multiply","_a","_x"],"__b"],["Arsech",["Add",["Multiply","_a","_x"],"__b"]]],["Arcsin",["Add",["Multiply","_a","_x"],"__b"]]],"_a"],condition:Go},{match:["Arcsch",["Add",["Multiply","_a","_x"],"__b"]],replace:["Divide",["Add",["Multiply",["Add",["Multiply","_a","_x"],"__b"],["Arcsch",["Add",["Multiply","_a","_x"],"__b"]]],["Arsinh",["Abs",["Add",["Multiply","_a","_x"],"__b"]]]],"_a"],condition:Go},{match:["Arctan",["Add",["Multiply","_a","_x"],"__b"]],replace:["Divide",["Subtract",["Multiply",["Add",["Multiply","_a","_x"],"__b"],["Arctan",["Add",["Multiply","_a","_x"],"__b"]]],["Multiply",["Rational",1,2],["Ln",["Add",1,["Power",["Add",["Multiply","_a","_x"],"__b"],2]]]]],"_a"],condition:Go},{match:["Arccos",["Add",["Multiply","_a","_x"],"__b"]],replace:["Divide",["Subtract",["Multiply",["Add",["Multiply","_a","_x"],"__b"],["Arccos",["Add",["Multiply","_a","_x"],"__b"]]],["Sqrt",["Subtract",1,["Power",["Add",["Multiply","_a","_x"],"__b"],2]]]],"_a"],condition:Go},{match:["Arcsin",["Add",["Multiply","_a","_x"],"__b"]],replace:["Divide",["Add",["Multiply",["Add",["Multiply","_a","_x"],"__b"],["Arcsin",["Add",["Multiply","_a","_x"],"__b"]]],["Sqrt",["Subtract",1,["Power",["Add",["Multiply","_a","_x"],"__b"],2]]]],"_a"],condition:Go},{match:["Divide",1,["Add",["Power",["Add",["Multiply","_a","_x"],"__b"],2],1]],replace:["Divide",["Arctan",["Add",["Multiply","_a","_x"],"__b"]],"_a"],condition:Go},{match:["Divide",1,["Add",1,["Power",["Add",["Multiply","_a","_x"],"__b"],2]]],replace:["Divide",["Arctan",["Add",["Multiply","_a","_x"],"__b"]],"_a"],condition:Go},{match:["Power",["Csch",["Add",["Multiply","_a","_x"],"__b"]],2],replace:["Divide",["Negate",["Coth",["Add",["Multiply","_a","_x"],"__b"]]],"_a"],condition:Go},{match:["Multiply",["Sech",["Add",["Multiply","_a","_x"],"__b"]],["Tanh",["Add",["Multiply","_a","_x"],"__b"]]],replace:["Divide",["Negate",["Sech",["Add",["Multiply","_a","_x"],"__b"]]],"_a"],condition:Go},{match:["Multiply",["Csch",["Add",["Multiply","_a","_x"],"__b"]],["Coth",["Add",["Multiply","_a","_x"],"__b"]]],replace:["Divide",["Negate",["Csch",["Add",["Multiply","_a","_x"],"__b"]]],"_a"],condition:Go},{match:["Multiply",["Exp","_x"],["Sin","_x"]],replace:["Multiply",["Rational",1,2],["Exp","_x"],["Subtract",["Sin","_x"],["Cos","_x"]]],condition:t=>Go(t)&&U(t._x)},{match:["Multiply",["Exp","_x"],["Cos","_x"]],replace:["Multiply",["Rational",1,2],["Exp","_x"],["Add",["Sin","_x"],["Cos","_x"]]],condition:t=>Go(t)&&U(t._x)},{match:["Multiply",["Sin","_x"],["Exp","_x"]],replace:["Multiply",["Rational",1,2],["Exp","_x"],["Subtract",["Sin","_x"],["Cos","_x"]]],condition:t=>Go(t)&&U(t._x)},{match:["Multiply",["Cos","_x"],["Exp","_x"]],replace:["Multiply",["Rational",1,2],["Exp","_x"],["Add",["Sin","_x"],["Cos","_x"]]],condition:t=>Go(t)&&U(t._x)},{match:["Multiply",["Exp","_x"],["Sin",["Multiply","_a","_x"]]],replace:["Multiply",["Divide",["Exp","_x"],["Add",["Power","_a",2],1]],["Subtract",["Sin",["Multiply","_a","_x"]],["Multiply","_a",["Cos",["Multiply","_a","_x"]]]]],condition:Go},{match:["Multiply",["Exp","_x"],["Cos",["Multiply","_a","_x"]]],replace:["Multiply",["Divide",["Exp","_x"],["Add",["Power","_a",2],1]],["Add",["Multiply","_a",["Sin",["Multiply","_a","_x"]]],["Cos",["Multiply","_a","_x"]]]],condition:Go},{match:["Multiply",["Sin",["Multiply","_a","_x"]],["Exp","_x"]],replace:["Multiply",["Divide",["Exp","_x"],["Add",["Power","_a",2],1]],["Subtract",["Sin",["Multiply","_a","_x"]],["Multiply","_a",["Cos",["Multiply","_a","_x"]]]]],condition:Go},{match:["Multiply",["Cos",["Multiply","_a","_x"]],["Exp","_x"]],replace:["Multiply",["Divide",["Exp","_x"],["Add",["Power","_a",2],1]],["Add",["Multiply","_a",["Sin",["Multiply","_a","_x"]]],["Cos",["Multiply","_a","_x"]]]],condition:Go},{match:["Multiply",["Exp","_x"],["Sin",["Add",["Multiply","_a","_x"],"__b"]]],replace:["Multiply",["Divide",["Exp","_x"],["Add",["Power","_a",2],1]],["Subtract",["Sin",["Add",["Multiply","_a","_x"],"__b"]],["Multiply","_a",["Cos",["Add",["Multiply","_a","_x"],"__b"]]]]],condition:Go},{match:["Multiply",["Exp","_x"],["Cos",["Add",["Multiply","_a","_x"],"__b"]]],replace:["Multiply",["Divide",["Exp","_x"],["Add",["Power","_a",2],1]],["Add",["Multiply","_a",["Sin",["Add",["Multiply","_a","_x"],"__b"]]],["Cos",["Add",["Multiply","_a","_x"],"__b"]]]],condition:Go},{match:["Multiply",["Sin",["Add",["Multiply","_a","_x"],"__b"]],["Exp","_x"]],replace:["Multiply",["Divide",["Exp","_x"],["Add",["Power","_a",2],1]],["Subtract",["Sin",["Add",["Multiply","_a","_x"],"__b"]],["Multiply","_a",["Cos",["Add",["Multiply","_a","_x"],"__b"]]]]],condition:Go},{match:["Multiply",["Cos",["Add",["Multiply","_a","_x"],"__b"]],["Exp","_x"]],replace:["Multiply",["Divide",["Exp","_x"],["Add",["Power","_a",2],1]],["Add",["Multiply","_a",["Sin",["Add",["Multiply","_a","_x"],"__b"]]],["Cos",["Add",["Multiply","_a","_x"],"__b"]]]],condition:Go}];

















var l_n=40;









var m_n=1e5,p_n={steps:m_n},hTt="integrate:antiderivative",f_n={steps:0,spent:!1};


var C_n=["Floor","Ceil","Round","Truncate"];



var y_n=32;



var w_n=3e5,G_n=20,jBi=3e4,OBi=6e5,CTt=3e4,T0={hangMsLeft:jBi,attemptSteps:w_n,stepsLeft:OBi,irCompileDepth:0,nextDefinitionId:1,attemptCount:0};

var o0e=new WeakMap,ATt=new WeakMap,B_n=256;







var V_n=[new WeakMap,new WeakMap],mit=1e6;


var X_n=new Set(["NIntegrate"]);
var UBi=N_n,o7="a colour that can be of several spaces at run time (an If or a loop of colours of two spaces, or a colour input, whose space the host chooses): convert it first, as in AsRgb(tint)";



var rn=t=>({lane:t,shape:[]});































var K_n=class{constructor(t,e,i=()=>!1,n=()=>!1){this.pure=t,this.effectful=e,this.notPure=i,this.hostRead=n}pure;effectful;notPure;hostRead;types=[];constants=new Map;captures=new Set;defs=new Map;producers=new Map;signs=new Map;functions=[];open=[];paramNames=[];lengthOf=[];widthOf=[];partOf=[];made=new Map;effects=0;reads=0;impure=[];positional=0;literal=!1;changes(){return this.effects-this.reads}mark(){return[this.effects,this.reads]}restore([t,e]){this.effects=t,this.reads=e}newValue(t){return this.types.push(t),this.types.length-1}typeOf(t){return this.types[t]}current(){return this.open[this.open.length-1]}isOpen(t){return this.open.includes(t)}isOpenParam(t){return this.open.some(e=>e.params.includes(t))}isEntryParam(t){return this.open[0]?.params.includes(t)===!0}program(t){let e=!1,i=this.region([],()=>{let o=t();return e=Array.isArray(o),Array.isArray(o)?o:[o]}),n=i.yields.map(o=>this.typeOf(o)),r={name:"main",paramNames:this.paramNames,lengthOf:this.lengthOf,...this.widthOf.some(o=>o)?{widthOf:this.widthOf}:{},...this.partOf.some(o=>o!==void 0)?{partOf:this.partOf}:{},positional:this.positional,literal:this.literal,...e?{tuple:e}:{},body:i,results:n};return{types:this.types,functions:[r,...this.functions],entry:"main",captures:[...this.captures],...this.signs.size>0?{signs:this.signs}:{}}}define(t,e){let[i,n,r]=[this.open,this.mark(),this.impure.length];this.open=[t.body];try{t.body.yields=e()}finally{this.open=i,this.restore(n),this.impure.length=r}this.functions.push(t)}region(t,e){let i={params:t,body:[],yields:[]};this.open.push(i);try{i.yields=e()}finally{this.open.pop()}return i}reopen(t,e){this.open.push(t);try{return e()}finally{this.open.pop()}}emit(t){if(this.effectful(t)&&(this.effects++,this.hostRead(t)&&this.reads++),this.notPure(t)&&this.impure.push(t),t.k==="op")this.defs.set(t.out,t);else for(let e of Kl(t))this.producers.set(e,t);this.current().body.push(t)}param(t,e,i=!1,n,r=!1){let o=this.newValue(e);return this.open[0].params.push(o),this.paramNames.push(t),this.lengthOf.push(i),this.widthOf.push(r),this.partOf.push(n),o}entryOp(t,e,i){let n=this.newValue(i),r={k:"op",out:n,op:t,args:e};return this.defs.set(n,r),this.open[0].body.push(r),this.pure(t)&&this.made.set(`o ${t} ${e}`,{v:n,region:this.open[0]}),n}once(t,e){let i=this.made.get(t);if(i!==void 0&&this.isOpen(i.region))return i.v;let n=e();return this.made.set(t,{v:n,region:this.current()}),n}constant(t,e,i){return this.once(pit({lane:e,value:t,inexact:i}),()=>{let n=this.newValue(rn(e));this.constants.set(n,t);let r=i===void 0?{lane:e,value:t}:{lane:e,value:t,inexact:i};return this.emit({k:"const",out:n,value:r}),n})}op(t,e,i){let n=()=>{let o=this.newValue(i);return this.emit({k:"op",out:o,op:t,args:e}),o},r=i.engine===void 0?"":` e${i.engine}`;return this.pure(t)?this.once(`o ${t} ${e}${r}`,n):n()}list(t,e){let i=this.newValue(e);return this.emit({k:"list",out:i,args:t}),i}numbers(t,e){let i=this.newValue({lane:e,shape:[t.length]});return this.emit({k:"numbers",out:i,values:t}),i}};


var tr=J9e,Su="complex",gt="real",li="integer",ja="boolean",Tm="color",fr="string",Sv=["rgb","hsl","hsv","oklab","oklch"];


var s0e={leaves:{nonnegative:0}},Xg={leaves:{}};

var QX={angle:"operands"},$N={angle:"result"},Cn={threads:!1},NE=Object.freeze([Zt("Add","variadic",uZ("add",1,!0),{fold:(t,e)=>t+e}),Zt("Subtract",2,uZ("sub",2,!0),{fold:(t,e)=>t-e}),Zt("Negate",1,uZ("neg",1,!0),{fold:t=>-t}),Zt("Multiply","variadic",uZ("mul",1,!0),{fold:(t,e)=>t*e}),Zt("Divide",2,ya("div",2),{fold:(t,e)=>t/e}),Zt(void 0,2,[[[gt,gt],gt,"div.q"]],{fold:(t,e)=>t/e}),Zt(void 0,2,[[[li,li],li,"floordiv.int"]],{}),Zt("Power",2,[...ya("pow",2),[[li,li],li,"pow.int"]],{fold:ONi,constantOperand:{index:0,value:Math.E,head:"Exp"},leaves:{nonnegative:0,integer:1}}),Zt("Sqrt",1,ya("sqrt",1),{fold:Math.sqrt,...s0e}),Zt("Abs",1,[...uZ("abs",1),[[Su],gt,"cabs"]],{fold:Math.abs}),Zt("Exp",1,ya("exp",1),{fold:Math.exp}),Zt("Ln",1,ya("ln",1),{fold:Math.log,...s0e}),Zt("Sin",1,ya("sin",1),{fold:Math.sin,...QX}),Zt("Cos",1,ya("cos",1),{fold:Math.cos,...QX}),Zt("Tan",1,ya("tan",1),{fold:Math.tan,...QX}),Zt("Cot",1,ya("cot",1),{fold:t=>1/Math.tan(t),...QX}),Zt("Sec",1,ya("sec",1),{fold:t=>1/Math.cos(t),...QX}),Zt("Csc",1,ya("csc",1),{fold:t=>1/Math.sin(t),...QX}),Zt("Sinh",1,ya("sinh",1),{fold:Math.sinh}),Zt("Cosh",1,ya("cosh",1),{fold:Math.cosh}),Zt("Tanh",1,ya("tanh",1),{fold:Math.tanh}),Zt("Sech",1,ya("sech",1),{fold:t=>1/Math.cosh(t)}),Zt("Csch",1,ya("csch",1),{fold:t=>1/Math.sinh(t)}),Zt("Degrees",1,[[[gt],gt,"deg"]],{fold:t=>t*Math.PI/180,...$N}),Zt("Real",1,[[[Su],gt,"cre"]],{}),Zt("Imaginary",1,[[[Su],gt,"cim"]],{}),Zt("Conjugate",1,[[[Su],Su,"cconj"]],{}),Zt("Argument",1,[[[Su],gt,"carg"]],$N),Zt("Mandelbrot",2,[[[Su,li],gt,"mandelbrot"]],{}),Zt("Julia",3,[[[Su,Su,li],gt,"julia"]],{}),Zt(void 0,1,[[[gt],Su,"cplx"]],{}),Zt("Floor",1,[[[gt],li,"floor"]],{fold:Math.floor}),Zt("Ceil",1,[[[gt],li,"ceil"]],{fold:Math.ceil}),Zt("Round",1,[[[gt],li,"round"]],{fold:L_n,settings:["roundingTies"]}),Zt("Mod",2,uZ("mod",2),{fold:_Ni}),Zt("Truncate",1,[[[gt],li,"trunc"]],{fold:Math.trunc}),Zt("Sign",1,[[[gt],li,"sign"],[[Su],Su,"csign"]],{fold:Math.sign}),Zt("Fract",1,[[[gt],gt,"fract"]],{fold:tr.fract}),Zt("Log",1,ya("log10",1,"clog10"),{fold:Math.log10,...s0e}),Zt(void 0,1,[[[gt],gt,"log2"]],{fold:Math.log2}),Zt("Hypot",2,[[[gt,gt],gt,"hypot"]],{fold:Math.hypot}),Zt("Root",2,ya("root",2),{fold:tr.root,...s0e}),Zt("Arctan",1,ya("atan",1),{fold:Math.atan,...$N}),Zt("Arctan2",2,[[[gt,gt],gt,"atan2"]],{fold:tr.atan2,...$N}),Zt("Arcsin",1,ya("asin",1),{fold:Math.asin,...$N,...Xg}),Zt("Arccos",1,ya("acos",1),{fold:Math.acos,...$N,...Xg}),Zt("Arccot",1,ya("acot",1),{fold:tr.acot,...$N}),Zt("Arcsec",1,ya("asec",1),{fold:tr.asec,...$N,...Xg}),Zt("Arccsc",1,ya("acsc",1),{fold:tr.acsc,...$N,...Xg}),Zt("Haversine",1,[[[gt],gt,"hav"]],{fold:tr.hav,...QX}),Zt("Coth",1,ya("coth",1),{fold:tr.coth}),Zt("Arsinh",1,ya("asinh",1),{fold:Math.asinh}),Zt("Arcosh",1,ya("acosh",1),{fold:Math.acosh,...Xg}),Zt("Artanh",1,ya("atanh",1),{fold:Math.atanh,...Xg}),Zt("Arcoth",1,ya("acoth",1),{fold:tr.acoth,...Xg}),Zt("Arsech",1,ya("asech",1),{fold:tr.asech,...Xg}),Zt("Arcsch",1,ya("acsch",1),{fold:tr.acsch}),Zt("Erf",1,[[[gt],gt,"erf"]],{fold:tr.erf}),Zt("Erfc",1,[[[gt],gt,"erfc"]],{fold:tr.erfc}),Zt("FresnelC",1,[[[gt],gt,"fresnelc"]],{fold:tr.fresnelc}),Zt("FresnelS",1,[[[gt],gt,"fresnels"]],{fold:tr.fresnels}),Zt("Sinc",1,[[[gt],gt,"sinc"]],{fold:tr.sinc}),Zt("Gamma",1,ya("gamma",1),{fold:tr.gamma}),Zt("GammaLn",1,[[[gt],gt,"gammaln"]],{fold:tr.gammaln}),Zt("Factorial",1,[[[li],li,"factorial.int"],[[gt],gt,"factorial"]],{fold:tr.factorial}),Zt("Binomial",2,[[[li,li],li,"binomial"],[[gt,gt],gt,"rbinomial"]],{fold:v9}),Zt("Choose",2,[[[li,li],li,"binomial"],[[gt,gt],gt,"rbinomial"]],{fold:v9}),Zt("GCD","variadic",[[[li],li,"gcd"],[[gt],gt,"rgcd"]],{...Cn,fold:tr.gcd}),Zt("LCM","variadic",[[[li],li,"lcm"],[[gt],gt,"rlcm"]],{...Cn,fold:tr.lcm}),Zt("Factorial2",1,[[[gt],gt,"factorial2"]],{fold:tr.factorial2}),Zt("Zeta",1,ya("zeta",1),{fold:tr.zeta}),Zt("Zeta",2,[[[gt,gt],gt,"zetagen"],[[Su,gt],Su,"czetagen"]],{fold:tr.zetagen}),Zt("Chop",2,[[[gt,gt],gt,"chop"]],{fold:tr.chop}),Zt("Heaviside",1,[[[gt],gt,"heaviside"]],{fold:tr.heaviside}),Zt("Remainder",2,[[[li,li],li,"remainder.int"],[[gt,gt],gt,"remainder"]],{fold:tr.remainder}),Zt("Smoothstep",3,[[[gt,gt,gt],gt,"smoothstep"]],{fold:tr.smoothstep}),Zt("InverseHaversine",1,ya("invhav",1),{fold:tr.invhav,...$N,...Xg}),Zt("ErfInv",1,[[[gt],gt,"erfinv"]],{fold:tr.erfinv}),Zt("Erfi",1,[[[gt],gt,"erfi"]],{fold:tr.erfi}),Zt("Beta",2,[[[gt,gt],gt,"beta"]],{fold:tr.beta}),Zt("BetaRegularized",3,[[[gt,gt,gt],gt,"betareg"]],{fold:tr.betareg}),Zt("GammaRegularized",2,[[[gt,gt],gt,"gammareg"]],{fold:tr.gammareg}),Zt("Gamma",2,ya("gammaupper",2),{fold:tr.gammaupper,...Xg}),Zt("HarmonicNumber",1,[[[gt],gt,"harmonic"]],{fold:tr.harmonic}),Zt("HarmonicNumber",2,[[[gt,gt],gt,"harmonic2"]],{fold:tr.harmonic2,...Xg}),Zt("Digamma",1,[[[gt],gt,"digamma"],[[Su],Su,"cdigamma"]],{fold:tr.digamma}),Zt("Trigamma",1,[[[gt],gt,"trigamma"]],{fold:tr.trigamma}),Zt("PolyGamma",2,[[[li,gt],gt,"polygamma"],[[li,Su],Su,"cpolygamma"]],{fold:tr.polygamma,...Xg}),Zt("AiryAi",1,[[[gt],gt,"airyai"]],{fold:tr.airyai}),Zt("AiryBi",1,[[[gt],gt,"airybi"]],{fold:tr.airybi}),Zt("AiryAiPrime",1,[[[gt],gt,"airyaiprime"]],{fold:tr.airyaiprime}),Zt("AiryBiPrime",1,[[[gt],gt,"airybiprime"]],{fold:tr.airybiprime}),Zt("BesselJ",2,[[[li,gt],gt,"besselj"]],{fold:tr.besselj}),Zt("BesselY",2,[[[li,gt],gt,"bessely"]],{fold:tr.bessely,...Xg}),Zt("BesselI",2,[[[li,gt],gt,"besseli"]],{fold:tr.besseli}),Zt("BesselK",2,[[[li,gt],gt,"besselk"]],{fold:tr.besselk,...Xg}),Zt("SinIntegral",1,[[[gt],gt,"sinint"]],{fold:tr.sinint}),Zt("CosIntegral",1,[[[gt],gt,"cosint"]],{fold:tr.cosint,...Xg}),Zt("ExpIntegralEi",1,[[[gt],gt,"expint"]],{fold:tr.expint}),Zt("LogIntegral",1,[[[gt],gt,"logint"]],{fold:tr.logint}),Zt("AGM",1,[[[gt],gt,"agm1"]],{fold:tr.agm1,...Xg}),Zt("AGM",2,[[[gt,gt],gt,"agm"]],{fold:tr.agm,...Xg}),Zt("EllipticK",1,ya("elliptick",1),{fold:tr.elliptick,...Xg}),Zt("EllipticE",1,ya("elliptice",1),{fold:tr.elliptice,...Xg}),Zt("EllipticE",2,[[[gt,gt],gt,"ellipticeinc"]],{fold:tr.ellipticeinc,...Xg}),Zt("EllipticF",2,[[[gt,gt],gt,"ellipticf"]],{fold:tr.ellipticf,...Xg}),Zt("EllipticPi",2,[[[gt,gt],gt,"ellipticpi"]],{fold:tr.ellipticpi,...Xg}),Zt("EllipticPi",3,[[[gt,gt,gt],gt,"ellipticpiinc"]],{fold:tr.ellipticpiinc,...Xg}),Zt("Hypergeometric1F1",3,[[[gt,gt,gt],gt,"hyp1f1"]],{fold:tr.hyp1f1}),Zt("Hypergeometric2F1",4,ya("hyp2f1",4),{fold:tr.hyp2f1,...Xg}),Zt("HurwitzZeta",2,ya("hurwitzzeta",2),{fold:tr.hurwitzzeta,...Xg}),Zt("LerchPhi",3,ya("lerchphi",3),{fold:tr.lerchphi,...Xg}),Zt("PolyLog",2,ya("polylog",2),{fold:tr.polylog,...Xg}),Zt("DirichletEta",1,[[[gt],gt,"dirichleteta"]],{fold:tr.dirichleteta}),Zt("DirichletBeta",1,[[[gt],gt,"dirichletbeta"]],{fold:tr.dirichletbeta}),Zt("StieltjesGamma",1,[[[li],gt,"stieltjes"]],{fold:tr.stieltjes}),Zt("StieltjesGamma",2,[[[li,gt],gt,"stieltjesa"]],{fold:tr.stieltjesa,...Xg}),Zt("ClausenCl",2,[[[li,gt],gt,"clausen"]],{fold:tr.clausen}),Zt("ChebyshevT",2,[[[gt,gt],gt,"chebyshevt"]],{fold:tr.chebyshevt}),Zt("ChebyshevU",2,[[[gt,gt],gt,"chebyshevu"]],{fold:tr.chebyshevu}),Zt("LegendreP",2,[[[gt,gt],gt,"legendrep"]],{fold:tr.legendrep}),Zt("LegendreP",3,[[[gt,gt,gt],gt,"alegendrep"]],{fold:tr.alegendrep,...Xg}),Zt("HermiteH",2,[[[gt,gt],gt,"hermiteh"]],{fold:tr.hermiteh}),Zt("LaguerreL",2,[[[gt,gt],gt,"laguerrel"]],{fold:tr.laguerrel}),Zt("LaguerreL",3,[[[gt,gt,gt],gt,"laguerrela"]],{fold:tr.laguerrela}),Zt("SphericalHarmonicY",4,[[[gt,gt,gt,gt],Su,"sphharmy"]],{}),Zt("LambertW",1,ya("lambertw",1),{fold:tr.lambertw,...Xg}),Zt("LambertW",2,[[[gt,li],gt,"lambertwk"]],{fold:tr.lambertwk,...Xg}),Zt("Fibonacci",1,[[[li],li,"fibonacci.int"],[[gt],gt,"fibonacci"]],{fold:tr.fibonacci}),Zt("IsPrime",1,[[[gt],ja,"isprime"]],{fold:tr.isprime}),Zt("MoebiusMu",1,[[[gt],li,"moebiusmu"]],{fold:tr.moebiusmu,effect:"may-fail"}),Zt("PrimeNu",1,[[[gt],li,"primenu"]],{fold:tr.primenu,effect:"may-fail"}),Zt("PrimeOmega",1,[[[gt],li,"primeomega"]],{fold:tr.primeomega,effect:"may-fail"}),Zt("Totient",1,[[[gt],li,"totient"]],{fold:tr.totient,effect:"may-fail"}),Zt("PrimePi",1,[[[gt],li,"primepi"]],{fold:tr.primepi,effect:"may-fail"}),Zt("NthPrime",1,[[[gt],li,"nthprime"]],{fold:tr.nthprime,effect:"may-fail"}),Zt("Max","variadic",uZ("max",1),{fold:Math.max,...Cn}),Zt("Min","variadic",uZ("min",1),{fold:Math.min,...Cn}),Zt("ElementMax","variadic",uZ("emax",1),{fold:Math.max}),Zt("ElementMin","variadic",uZ("emin",1),{fold:Math.min}),Zt("Less","chain",[[[gt],ja,"lt"]],{fold:(t,e)=>t<e}),Zt("LessEqual","chain",[[[gt],ja,"le"]],{fold:(t,e)=>t<=e}),Zt("Greater","chain",[[[gt],ja,"gt"]],{fold:(t,e)=>t>e}),Zt("GreaterEqual","chain",[[[gt],ja,"ge"]],{fold:(t,e)=>t>=e}),Zt("Equal","chain",[[[gt],ja,"eq"],[[Su],ja,"ceq"],[[fr],ja,"text.eq"]],{fold:(t,e)=>t===e}),Zt("NotEqual",2,[[[gt,gt],ja,"ne"],[[Su,Su],ja,"cne"],[[fr,fr],ja,"text.ne"]],{fold:(t,e)=>t!==e}),Zt("And","variadic",[[[ja],ja,"and"]],{fold:(t,e)=>t&&e}),Zt("Or","variadic",[[[ja],ja,"or"]],{fold:(t,e)=>t||e}),Zt("Not",1,[[[ja],ja,"not"]],{fold:t=>!t}),Zt("Boole",1,[[[ja],li,"boole"]],{fold:t=>t?1:0}),Zt("At",2,[[["list",gt],"element","at"]],Cn),Zt("At",2,[[["list",gt],"element","atu"]],Cn),Zt("At",3,[[["list",gt,li],"element","atp"]],Cn),Zt("At",2,[[["list",gt],"element","atrow"]],Cn),Zt("At",2,[[["list",gt],"element","text.at"]],{...Cn,effect:"may-fail"}),Zt(void 0,2,[[["list",li],"element","elem"]],Cn),Zt(void 0,2,[[["list",li],"element","text.elem"]],Cn),Zt(void 0,2,[[["record",li],"record","field"]],{threads:!1}),Zt(void 0,2,[[["record",li],li,"field.len"]],{threads:!1}),Zt(void 0,0,[[[],"nothing","nothing"]],{threads:!1}),Zt(void 0,1,[[["list"],gt,"copy"],[["list"],li,"copy.int"],[["list"],ja,"copy.bool"]],{...Cn,effect:"effectful"}),Zt(void 0,2,[[[li,gt],li,"wix"]],{...Cn,effect:"may-fail"}),Zt(void 0,2,[[["list",li],"element","get"]],{...Cn,effect:"effectful"}),Zt(void 0,3,[[["list",li,gt],"element","set"],[["list",li,ja],"element","set.bool"]],{...Cn,effect:"effectful"}),Zt(void 0,2,[[["list",gt],"element","getat"],[["list",gt],"element","getatu"]],{...Cn,effect:"effectful"}),Zt(void 0,2,[[["array",gt],gt,"arr.get"],[["array",gt],li,"arr.get.int"],[["array",gt],gt,"arr.get.r"],[["array",gt],li,"arr.get.int.r"],[["array",gt],li,"arr.get4"]],{...Cn,effect:"effectful"}),Zt(void 0,3,[[["array",gt,gt],gt,"arr.set"],[["array",gt,li],li,"arr.set.int"],[["array",gt,gt],gt,"arr.set.r"],[["array",gt,li],li,"arr.set.int.r"]],{...Cn,effect:"effectful"}),Zt(void 0,3,[[["array",gt,li],li,"arr.byte"],[["array",gt,li],li,"arr.byte.r"]],{...Cn,effect:"effectful"}),Zt(void 0,4,[[["array",gt,li,li],li,"arr.setbyte"],[["array",gt,li,li],li,"arr.setbyte.r"]],{...Cn,effect:"effectful"}),Zt(void 0,1,[[["array"],li,"arr.touch"],[["array"],li,"arr.len"]],{...Cn,effect:"effectful"}),Zt(void 0,2,[[["array",gt],li,"arr.alpha"],[["array",gt],li,"arr.alpha.r"],[["array",gt],Tm,"arr.getcolor"]],{...Cn,effect:"effectful"}),Zt(void 0,4,[[["array",gt,li,li],li,"arr.setcb"],[["array",gt,li,li],li,"arr.setcb.r"]],{...Cn,effect:"effectful"}),Zt(void 0,1,[[[gt],li,"cbyte"]],{fold:t=>Ane(t)}),Zt(void 0,2,[[["array","array"],gt,"arr.swap"]],{...Cn,effect:"effectful"}),Zt(void 0,1,[[[li],"array","arr.ref"]],Cn),Zt(void 0,2,[[["list",li],"array","arr.from.list"],[["array",li],"array","arr.from.copy"]],{...Cn,effect:"effectful"}),Zt(void 0,3,[[[gt,gt,li],"array","arr.from.fill"],[["record",gt,li],"array","arr.from.fillrec"]],{...Cn,effect:"effectful"}),Zt(void 0,2,[[[li,gt],gt,"state.stage"],[[li,ja],gt,"state.stage.bool"],[[li,"array"],gt,"state.stage.arr"],[[li,Tm],gt,"state.stage.color"]],{...Cn,effect:"effectful"}),Zt(void 0,2,[[[li,gt],gt,"slots.store"]],{...Cn,effect:"effectful"}),Zt(void 0,1,[[[li],gt,"slots.read"],[[li],li,"slots.read.int"],[[li],ja,"slots.read.bool"]],{...Cn,effect:"effectful"}),Zt(void 0,1,[[[li],gt,"state.get"],[[li],li,"state.get.int"],[[li],ja,"state.get.bool"],[[li],"array","state.get.arr"],[[li],Tm,"state.get.color"]],{...Cn,effect:"effectful"}),Zt(void 0,1,[[[gt],ja,"isnan"]],{...Cn,fold:Number.isNaN}),Zt(void 0,1,[[[ja],ja,"isundef"],[[fr],ja,"text.isundef"]],Cn),Zt(void 0,2,[[[ja,li],li,"present.int"],[[ja,gt],gt,"present"],[[ja,Su],Su,"cpresent"],[[ja,ja],ja,"present.bool"],[[ja,fr],fr,"text.present"]],{...Cn,effect:"may-fail"}),Zt(void 0,1,[[[gt],li,"count.int"]],{...Cn,effect:"may-fail"}),Zt(void 0,1,[[[li],li,"listlen"]],{...Cn,effect:"may-fail"}),Zt(void 0,1,[[[gt],li,"count.round"]],{...Cn,fold:Math.round}),Zt(void 0,1,[[[gt],li,"linspace.count"]],{...Cn,fold:t=>Number.isFinite(t)?Math.max(0,Math.floor(t)):50}),Zt(void 0,4,[[[gt,gt,li,li],gt,"linspace"]],Cn),Zt("Random",0,[[[],gt,"draw"]],{...Cn,effect:"effectful"}),Zt("RandomShuffle",1,[[["list"],gt,"shuffle"]],{...Cn,effect:"effectful"}),Zt(void 0,1,[[["list"],li,"sort.int"]],Cn),Zt(void 0,1,[[["list"],gt,"sort"]],Cn),Zt(void 0,1,[[["list"],li,"ordering"]],Cn),Zt(void 0,2,[[[fr,fr],li,"text.cmpu"]],Cn),Zt(void 0,1,[[["list"],li,"text.ordering"]],Cn),Zt(void 0,1,[[["list"],li,"text.ordering.cp"]],Cn),Zt(void 0,1,[[["list"],"real-element","median"]],Cn),Zt(void 0,1,[[["list"],"real-element","mode"]],Cn),Zt(void 0,1,[[["list"],"real-element","quartile1"]],Cn),Zt(void 0,1,[[["list"],"real-element","quartile3"]],Cn),Zt(void 0,1,[[["list"],"real-element","skewness"]],Cn),Zt(void 0,1,[[["list"],"real-element","kurtosis"]],Cn),Zt(void 0,2,[[["list","list"],"real-element","covariance"]],Cn),Zt(void 0,2,[[["list","list"],"real-element","pcovariance"]],Cn),Zt(void 0,2,[[["list","list"],"real-element","correlation"]],Cn),Zt(void 0,2,[[["list",li],"rows","rows.chunk"]],{...Cn,effect:"may-fail"}),Zt(void 0,2,[[["list",li],"rows","rows.partition"]],{...Cn,effect:"may-fail"}),Zt(void 0,2,[[["list","list"],"rows","rows.pair"]],Cn),Zt(void 0,1,[[[li],li,"rows.chunks"]],{...Cn,effect:"may-fail"}),Zt(void 0,1,[[[li],li,"rows.size"]],{...Cn,effect:"may-fail"}),Zt(void 0,3,[[["rows",gt,gt],gt,"rows.at"],[["rows",gt,gt],li,"rows.at.int"]],Cn),Zt(void 0,1,[[["rows"],li,"rows.count"]],Cn),Zt(void 0,2,[[["rows",li],li,"rows.len"]],Cn),Zt(void 0,1,[[["rows"],li,"rows.width"]],Cn),Zt(void 0,1,[[["list"],"rows","rows.of"]],Cn),Zt(void 0,2,[[[li,li],li,"rows.agree"]],{...Cn,effect:"may-fail"}),Zt(void 0,2,[[[li,li],li,"rows.square"]],{...Cn,effect:"may-fail"}),Zt(void 0,2,[[[li,li],li,"rows.order"]],{...Cn,effect:"may-fail"}),Zt(void 0,2,[[["rows",li],"rows","rows.inverse"]],Cn),Zt(void 0,3,[[["rows",li,li],"rows","rows.power"]],Cn),Zt(void 0,3,[[["rows",li,li],gt,"rows.get"],[["rows",li,li],li,"rows.get.int"]],Cn),Zt(void 0,2,[[["rows",gt],li,"rows.row"]],Cn),Zt(void 0,2,[[["rows",li],li,"rows.rowlen"]],Cn),Zt(void 0,2,[[["rows",li],li,"rows.rowlen.nan"]],Cn),Zt(void 0,2,[[["rows","rows"],"rows","rows.join"]],Cn),Zt(void 0,2,[[["list",li],"real-element","mdet"]],Cn),Zt(void 0,1,[[["list"],gt,"minverse"]],Cn),Zt(void 0,2,[[["list",li],gt,"mpower"]],Cn),Zt(void 0,2,[[["list",gt],gt,"mrowreduce"]],Cn),Zt(void 0,1,[[[li],li,"transform.nonempty"]],{...Cn,effect:"effectful"}),Zt(void 0,2,[[[li,li],li,"transform.order"]],{...Cn,effect:"effectful"}),Zt(void 0,3,[[["list",li,gt],"complex","fft"]],{...Cn,effect:"may-fail"}),Zt(void 0,3,[[["list",li,gt],"complex","fft.complex"]],{...Cn,effect:"may-fail"}),Zt(void 0,3,[[["list",li,gt],"complex","fft2"]],{...Cn,effect:"may-fail"}),Zt(void 0,3,[[["list",li,gt],"complex","fft2.complex"]],{...Cn,effect:"may-fail"}),Zt(void 0,1,[[["list"],gt,"mexp"]],{...Cn,effect:"may-fail"}),Zt(void 0,1,[[["list"],"complex","mexp.complex"]],{...Cn,effect:"may-fail"}),Zt(void 0,3,[[[gt,gt,gt],li,"rangecount"]],{...Cn,fold:(t,e,i)=>$f(t,e,i)||0}),Zt(void 0,2,[[[gt,gt],li,"rangestep"]],{...Cn,fold:(t,e)=>e>=t?1:-1}),...Sv.map(t=>Zt(void 0,4,[[[gt,gt,gt,gt],Tm,`color.${t}`]],{})),...["c0","c1","c2","alpha"].map(t=>Zt(void 0,1,[[[Tm],gt,`color.${t}`]],{})),Zt(void 0,1,[[[Tm],Tm,"color.in"]],{effect:"may-fail"}),Zt(void 0,3,[[[ja,gt,gt],gt,"select"]],{fold:(t,e,i)=>t?e:i}),Zt(void 0,1,[[[gt],gt,"cbrt"]],{fold:Math.cbrt}),Zt(void 0,2,[[[gt,gt],gt,"rem"]],{fold:(t,e)=>t%e}),...Sv.flatMap(t=>[Zt(void 0,3,[[[gt,gt,gt],Tm,`color.to.hsv.${t}`]],{}),Zt(void 0,3,[[[gt,gt,gt],Tm,`color.oklch.${t}`]],{}),Zt(void 0,3,[[[gt,gt,gt],Tm,`color.to.hsl.${t}`]],{}),Zt(void 0,3,[[[gt,gt,gt],Tm,`color.gamut.srgb.${t}`]],{}),Zt(void 0,3,[[[gt,gt,gt],Tm,`color.gamut.p3.${t}`]],{}),...Sv.map(e=>Zt(void 0,6,[[[gt,gt,gt,gt,gt,gt],gt,`color.contrast.${t}.${e}`]],{}))]),Zt(void 0,3,[[[gt,gt,gt],Tm,"color.gamut.srgb.tuple"]],{}),Zt(void 0,3,[[[gt,gt,gt],Tm,"color.gamut.p3.tuple"]],{}),Zt(void 0,3,[[[gt,gt,gt],Tm,"color.to.rgb.hsv"]],{}),Zt(void 0,3,[[[gt,gt,gt],Tm,"color.to.rgb.hsl"]],{}),Zt(void 0,3,[[[gt,gt,gt],Tm,"color.via.hsv"]],{}),Zt(void 0,3,[[[gt,gt,gt],Tm,"color.via.hsl"]],{}),Zt(void 0,2,[[[li,gt],Tm,"colormap"]],{}),...["AsRgb","AsHsl","AsHsv","AsOklab","AsOklch","ContrastingColor","GamutMap"].map(t=>Zt(t,1,[],{})),...["Rgb","Hsl","Hsv","Oklab","Oklch","Rgb255","ColorMix","ContrastingColor","ColorMatches"].map(t=>Zt(t,3,[],{})),...["ColorContrast","ColorDelta","Colormap","ColorUpdate"].map(t=>Zt(t,2,[],{})),Zt(void 0,1,[[[fr],fr,"text.in"]],{...Cn,effect:"may-fail"}),Zt(void 0,1,[[[fr],li,"text.length"]],Cn),Zt("ToUpperCase",1,[[[fr],fr,"text.upper"]],Cn),Zt("ToLowerCase",1,[[[fr],fr,"text.lower"]],Cn),Zt("CaseFold",1,[[[fr],fr,"text.fold"]],Cn),Zt("Trim",1,[[[fr],fr,"text.trim"]],Cn),Zt("Trim",2,[[[fr,fr],fr,"text.trim.set"]],Cn),Zt("TrimStart",1,[[[fr],fr,"text.trimstart"]],Cn),Zt("TrimStart",2,[[[fr,fr],fr,"text.trimstart.set"]],Cn),Zt("TrimEnd",1,[[[fr],fr,"text.trimend"]],Cn),Zt("TrimEnd",2,[[[fr,fr],fr,"text.trimend.set"]],Cn),Zt("StringRepeat",2,[[[fr,li],fr,"text.repeat"]],{...Cn,effect:"may-fail"}),Zt("PadStart",2,[[[fr,li],fr,"text.padstart"]],{...Cn,effect:"may-fail"}),Zt("PadStart",3,[[[fr,li,fr],fr,"text.padstart.with"]],{...Cn,effect:"may-fail"}),Zt("PadEnd",2,[[[fr,li],fr,"text.padend"]],{...Cn,effect:"may-fail"}),Zt("PadEnd",3,[[[fr,li,fr],fr,"text.padend.with"]],{...Cn,effect:"may-fail"}),Zt("StringReplace",3,[[[fr,fr,fr],fr,"text.replace"]],{...Cn,effect:"may-fail"}),Zt("StringReplace",4,[[[fr,fr,fr,li],fr,"text.replace.count"]],{...Cn,effect:"may-fail"}),Zt(void 0,3,[[[fr,fr,fr],fr,"text.rerep"]],{...Cn,effect:"may-fail"}),Zt(void 0,4,[[[fr,fr,fr,li],fr,"text.rerep.count"]],{...Cn,effect:"may-fail"}),Zt("StartsWith",2,[[[fr,fr],ja,"text.startswith"]],Cn),Zt("EndsWith",2,[[[fr,fr],ja,"text.endswith"]],Cn),Zt("StringCompare",2,[[[fr,fr],li,"text.compare"]],Cn),Zt(void 0,1,[[[gt],fr,"text.num"]],Cn),Zt("String","variadic",[[[fr],fr,"text.concat"]],Cn),Zt("String",0,[[[],fr,"text.empty"]],Cn),Zt("String",1,[[[fr],fr,"text.string"]],Cn),Zt("StringJoin",1,[[[fr],fr,"text.string"],[["list"],"element","text.joinl"]],Cn),Zt("StringJoin",2,[[[fr,fr],fr,"text.join"],[["list",fr],"element","text.joinl.sep"]],Cn),...qxi.flatMap(t=>p0t.map(e=>Zt(void 0,4,[[[gt,gt,gt,gt],fr,`colortostring.${t}.${e}`]],{...Cn,effect:"may-fail"})))].map(t=>CN(t))),ZTt=(t,e)=>e.length===1&&e[0].shape.length===0&&c4(e[0].lane,gt)?[{lane:gt,shape:[]}]:void 0,b_=(t,e)=>y1(t,[e,...t.shape]),wTt=t=>t.shape.length===1&&(t.lane===gt||t.lane===li),J_n=CN([{op:"build",effect:"may-fail",args:[li],params:[li],results:([t],e)=>e.length===1?[b_(e[0],{v:t})]:void 0},{op:"parallel.build",effect:"may-fail",args:[li],params:[li],results:([t],e)=>e.length===1&&e[0].shape.length===0&&(e[0].lane===gt||e[0].lane===li)?[b_(e[0],{v:t})]:void 0},{op:"filter",effect:"may-fail",args:[li],params:[li],results:(t,e,[i])=>e.length===2&&e[0].lane===ja&&e[0].shape.length===0?[{lane:li,shape:[]},b_(e[1],{v:i})]:void 0},{op:"seeded",effect:"may-fail",args:[gt],params:[],results:(t,e,i,n=[])=>e.map(r=>U0(r,o=>n.includes(o)?i[n.indexOf(o)]:o))},{op:"choice",effect:"effectful",args:[gt],params:[],results:(t,e,[i])=>e.length===0?[{lane:li,shape:[]},{lane:gt,shape:[{v:i}]}]:void 0},{op:"sample",effect:"effectful",args:[li,gt],params:[],results:(t,e,[i])=>e.length===0?[{lane:li,shape:[]},{lane:li,shape:[{v:i}]}]:void 0},{op:"text.chars",effect:"pure",args:[fr],params:[],results:(t,e,[i])=>e.length===0?[{lane:li,shape:[]},{lane:fr,shape:[{v:i}]}]:void 0},{op:"rows.build",effect:"may-fail",args:[li],params:[li],results:(t,e)=>e.length===1&&wTt(e[0])?[{lane:"rows",shape:[]}]:void 0},{op:"rows.filter",effect:"may-fail",args:[li],params:[li],results:(t,e)=>e.length===2&&e[0].lane===ja&&e[0].shape.length===0&&wTt(e[1])?[{lane:"rows",shape:[]}]:void 0},...["rows.flat","rows.flat.int"].map(t=>({op:t,effect:"pure",args:["rows"],params:[],results:(e,i,[n])=>i.length===0?[{lane:li,shape:[]},{lane:t==="rows.flat"?gt:li,shape:[{v:n}]}]:void 0})),...["rows.matrix","rows.matrix.int"].map(t=>({op:t,effect:"pure",args:["rows",li,li],params:[],results:([,e,i],n)=>n.length===0?[{lane:t==="rows.matrix"?gt:li,shape:[{v:e},{v:i}]}]:void 0})),{op:"integrate",effect:"may-fail",args:[gt,gt],params:[gt],results:ZTt},{op:"sortby",effect:"may-fail",args:[li],params:[li,li],results:([t],e)=>e.length===1&&e[0].lane===li&&e[0].shape.length===0?[b_(e[0],{v:t})]:void 0},{op:"iterate",effect:"may-fail",args:[li,gt],params:[li,gt],results:([t],e)=>e.length===1&&e[0].shape.length===0&&c4(e[0].lane,gt)?[b_(e[0],{v:t})]:void 0},{op:"derivative",effect:"may-fail",args:[gt],params:[gt],results:ZTt},{op:"zeros",effect:"effectful",args:[li],params:[],results:([t],e)=>e.length===1&&e[0].shape.length===0&&(e[0].lane===gt||e[0].lane===li)?[b_(e[0],{v:t})]:void 0}]),__n=Object.freeze(["copy","get","set","getat","getatu"]),KB=eSi([["Sum",{row:"Add",identity:0,indexed:!0}],["Product",{row:"Multiply",identity:1,indexed:!0}],["Max",{row:"Max",identity:-1/0,indexed:!1,empty:NaN}],["Min",{row:"Min",identity:1/0,indexed:!1,empty:NaN}]]),mO=eSi([["Pi",Math.PI],["ExponentialE",Math.E]]),j_n=CN({deg:[Math.PI/180,180/Math.PI],grad:[Math.PI/200,200/Math.PI],turn:[2*Math.PI,1/(2*Math.PI)]}),GTt=Object.freeze({roundingTies:t=>t.roundingTies==="away-from-zero"});
var xTt=new WeakMap;




var NTt={pure:0,"may-fail":1,effectful:2};






var J0t=class extends Error{constructor(t){super(t),this.name="SliceInternalError"}},O_n=bWn?.CE_IR_CHECKS==="1";


var sSi=Object.freeze({fold:!0,hoist:!0,strength:!0,inline:"loop",cse:!0,invariants:!0,forward:!0,fuseLoops:!0,dce:!0}),P_n=64,U_n={loop:1e3,repeated:4e3};

var ca=(t,e)=>t.types.push(e)-1,aSi=(t,e)=>t.types[e].lane==="color"&&t.types[e].shape.length===0&&t.types[e].space!==void 0,dEe=["color.c0","color.c1","color.c2","color.alpha"],$_n=t=>{let e={lane:"real",shape:[]},i=(o,s)=>dEe.map(a=>{let l=ca(t,e);return s.push({k:"op",out:l,op:a,args:[o]}),l}),n=(o,s)=>({k:"op",out:ca(t,o),op:`color.${o.space}`,args:s}),r=(o,s,a=0)=>{o.yields=o.yields.flatMap((l,g)=>s.includes(g+a)?i(l,o.body):[l])};return jw(t,(o,{subst:s})=>{if(o.k!=="if"&&o.k!=="loop")return;let a=o.outs.flatMap((m,p)=>aSi(t,m)?[p]:[]);if(a.length===0)return;let l=[],g=o.outs.flatMap((m,p)=>{if(!a.includes(p))return[m];let f=dEe.map(()=>ca(t,e)),C=n(t.types[m],f);return l.push(C),s.set(m,C.out),f});if(o.k==="if")return r(o.then,a),r(o.else,a),[{...o,outs:g},...l];let u=[],c=o.init.flatMap((m,p)=>a.includes(p)?i(m,u):[m]),d=[],I=o.body.params.flatMap((m,p)=>{if(p===0||!a.includes(p-1))return[m];let f=dEe.map(()=>ca(t,e)),C=n(t.types[m],f);return d.push(C),s.set(m,C.out),f});o.body.body=[...d,...o.body.body],r(o.body,a);let h=o.exit===void 0?void 0:o.exit+3*a.filter(m=>m<o.exit).length;return[...u,{...o,outs:g,init:c,body:{...o.body,params:I},...h===void 0?{}:{exit:h}},...l]})};


var q_n=t=>{let{def:e}=A2(t),i=new Map,n=new Set,r=s=>{let a=e.get(s);return a?.k==="const"?a.value.value:void 0},o=s=>{for(let a of s.body){if(a.k==="loop"){let l=r(a.lo),g=r(a.hi);typeof l=="number"&&typeof g=="number"&&Number.isInteger(l)&&Number.isInteger(g)&&l>=1&&g>=l&&g<=2**24&&i.set(a.body.params[0],g)}else if(a.k==="op"&&a.op==="at"){let[l,g]=a.args,u=i.get(g),c=t.types[l].shape[0];u!==void 0&&typeof c=="number"&&u<=c&&n.add(a)}qr(a).forEach(o),a.k==="loop"&&i.delete(a.body.params[0])}};return t.functions.forEach(s=>o(s.body)),n.size===0?{changed:!1,resolve:s=>s}:jw(t,s=>{if(s.k!=="op"||!n.has(s))return;let[a,l]=s.args,g=ca(t,rn("integer")),u=[],c=Fv(t,1,u);return u.push({k:"op",out:g,op:"sub.int",args:[l,c]},{k:"op",out:s.out,op:"elem",args:[a,g]}),u})},k$=(t,e)=>xd(t,e)?.row.threads===!0;
var LB=64,cSi=t=>t.shape.reduce((e,i)=>typeof i=="number"?e*i:NaN,1),ejn=(t,e,i,n=!1)=>jw(t,(r,{constants:o})=>{if(r.k!=="op"||n&&K0t(t,r))return;let s=gSi(t,r,o);if(s!==void 0)return s;let a=t.types[r.out];if(a.shape.length===0||!k$(e,r.op)||!(cSi(a)<=i))return;let l=[];return uSi(t,e,r,l),l}),I4=(t,e,i)=>t.types[e].lane===t.types[i].lane;
var BTt=(t,e,i=!1)=>{let n=WA(t,e),r=new Map;return jw(t,(o,{subst:s,constants:a,seen:l})=>{for(let d of Kl(o))r.set(d,o);let g=gSi(t,o,a);if(g!==void 0)return g;let u=o.k==="op"?["color.c0","color.c1","color.c2","color.alpha"].indexOf(o.op):-1;if(o.k==="op"&&u>=0){let d=r.get(o.args[0]);if(d?.k==="op"&&d.args.length===4&&/^color\.(rgb|hsl|hsv|oklab|oklch)$/.test(d.op)&&Yh(t.types[d.args[u]].shape,t.types[o.out].shape))return s.set(o.out,d.args[u]),[]}if(o.k==="op"&&o.op==="elem"&&a.has(o.args[1])){let[d,I]=o.args,h=a.get(I),m=r.get(d);if(m?.k==="list"&&I4(t,m.args[h],o.out))return s.set(o.out,m.args[h]),[];let p=m?.k==="numbers"?m.values[h]:void 0,f=Number.isSafeInteger(p)?"integer":"real";if(p!==void 0&&t.types[o.out].lane===f)return[{k:"const",out:o.out,value:{lane:f,value:p}}];if(m?.k==="op"&&n.speculatable(m)&&k$(e,m.op)){let C=`${d},${h}`,A=l.get(C);if(A!==void 0)return s.set(o.out,A),[];let b=[],v=m.args.map(w=>t.types[w].shape.length===0?w:lSi(t,w,h,b)),G=ca(t,iA(t.types[m.out]));return b.push({k:"op",out:G,op:m.op,args:v}),s.set(o.out,G),l.set(C,G),b}}if(i)return tjn(t,o,r,a,s);let c=njn(t,o,r,a,s);if(c!==void 0)return c;if(o.k==="op"&&n.speculatable(o)&&o.args.every(d=>a.has(d))){let d=o.args.map(h=>a.get(h)),I=E_n(e,o.op)?.(...d);if(I!==void 0)return[{k:"const",out:o.out,value:{lane:t.types[o.out].lane,value:I}}]}if(o.k==="if"&&a.has(o.cond)&&n.of(o)!=="effectful"){let d=a.get(o.cond)?o.then:o.else;return d.yields.every((I,h)=>I4(t,I,o.outs[h]))?(d.yields.forEach((I,h)=>s.set(o.outs[h],I)),d.body):void 0}})},ijn=new Set(["arr.byte","arr.byte.r","arr.alpha","arr.alpha.r"]);

var rjn=(t,e)=>{let i=WA(t,e);return jw(t,(n,{constants:r})=>{if(n.k!=="if"||n.outs.length!==1)return;let o=l=>{let g=l.body.find(u=>u.k==="const"&&u.out===l.yields[0]);return l.body.every(u=>u.k==="const")?g?.value?.value??r.get(l.yields[0]):void 0},s=o(n.else)===!1?"and":o(n.then)===!0?"or":void 0;if(s===void 0)return;let a=s==="and"?n.then:n.else;if(a.body.every(l=>i.speculatable(l)))return[...a.body,{k:"op",out:n.outs[0],op:s,args:[n.cond,a.yields[0]]}]})},ojn=t=>jw(t,(e,{subst:i,constants:n})=>{if(e.k==="op"&&sjn.has(e.op)){let l=ajn(t,e,n);return l===void 0?void 0:(i.set(e.out,l),[])}if(e.k!=="op"||e.op!=="pow")return;let[r,o]=e.args,s=n.get(o),a=t.types[e.out];if(s===1&&I4(t,r,e.out))return i.set(e.out,r),[];if(typeof s=="number"&&Number.isInteger(s)&&s>=2&&s<=jNi){let l=[],g=r;for(let u=1;u<s;u++){let c=u===s-1?e.out:ca(t,a);l.push({k:"op",out:c,op:"mul",args:[g,r]}),g=c}return l}}),sjn=new Set(["mul","mul.int","div"]);
var ljn=1e3,gjn=(t,e)=>{let i=WA(t,e),n=new Map,r=a=>{let l=n.get(a.values);return l===void 0&&n.set(a.values,l=n.size),`n ${t.types[a.out].lane} ${l}`},o=(a,l)=>{if(a.k==="call")return i.of(a)!=="effectful"?`c ${a.fn} ${a.args.join(",")}`:void 0;if(qr(a).length>0)return s(a,l);if(i.mergeable(a)){if(a.k==="const")return pit(a.value);if(a.k==="numbers")return r(a);if(a.k==="op")return`o ${a.op} ${a.args.join(",")}`;if(a.k==="list"){let g=t.types[a.out];return`l ${g.lane==="record"?Qr(g):g.lane} ${a.args.join(",")}`}}},s=(a,l)=>{if(i.of(a)==="effectful")return;let g=Kl(a),u=new Map,c=f=>u.has(f)?`#${u.get(f)}`:g.includes(f)?`@${g.indexOf(f)}`:`${l(f)}`,d=f=>{let C=t.types[f],A=C.shape.map(b=>typeof b=="number"?b:c(b.v));return`${C.lane==="record"?Qr(C):C.lane}${C.storage??""}[${A.join(",")}]`},I=f=>(u.set(f,u.size),d(f)),h=[],m=ljn,p=(f,C)=>{if(--m<0)return!1;let A=f.k==="const"?pit(f.value):f.k==="numbers"?r(f):f.k==="op"?`op ${f.op}`:f.k==="region"?`region ${f.op} ${f.pieces}`:f.k==="call"?`call ${f.fn}`:f.k==="loop"?`loop ${f.passes} ${f.exit} ${f.parallel}`:f.k;h.push(`(${A}`,...qc(f).map(c));for(let b of qr(f)){if(h.push("{",...b.params.map(I)),!b.body.every(v=>p(v,!1)))return!1;h.push("|",...b.yields.map(c),"}")}return h.push("=",...Kl(f).map(C?d:I),")"),!0};return p(a,!0)?h.join(" "):void 0};return jw(t,(a,{subst:l,seen:g})=>{let u=o(a,d=>{for(;l.has(d);)d=l.get(d);return d});if(u===void 0)return;let c=g.get(u);if(c!==void 0)return Kl(a).forEach((d,I)=>l.set(d,c[I])),[];g.set(u,Kl(a))})},U9=(t,e)=>e(t)||qr(t).some(i=>i.body.some(n=>U9(n,e))),pMe=t=>t.k==="loop"?t.body:t.k==="region"&&(t.op==="build"||t.op==="filter"||t.op==="rows.build"||t.op==="rows.filter")?t.regions[0]:void 0,vit=t=>t.k==="region"&&hjn.has(t.op)?t.regions[0]:void 0,ujn=(t,e)=>e>0&&t.shape.length>0&&cSi(t)<=e,j0t=t=>t.body.reduce((e,i)=>qr(i).reduce((n,r)=>n+j0t(r),e+1),0),cjn=(t,e,i,n,r=0)=>{let o=WA(t,e),s=zM(t.functions),a=new Map(t.functions.map(I=>[I.name,I.body])),l=new Map,g=new Map,u=(I,h)=>{l.set(I,h);let m=`${h.fn} ${I.fn}`;g.set(m,(g.get(m)??0)+1),i==="repeated"&&!s.has(I.fn)&&g.get(m)>1&&n.grown.add(h.fn)},c=(I,h,m)=>h.body.forEach(p=>{p.k==="call"&&u(p,{fn:I,loop:m}),qr(p).forEach(f=>c(I,f,m||pMe(p)===f||vit(p)===f))});t.functions.forEach(I=>c(I.name,I.body,!1));let d=new Set;for(let I=!0;I;){I=!1;for(let h of t.functions){let m=p=>p.k==="op"&&p.op==="at"||p.k==="call"&&d.has(p.fn);d.has(h.name)||!h.body.body.some(p=>U9(p,m))||(d.add(h.name),I=!0)}}return jw(t,(I,{subst:h,constants:m})=>{if(I.k!=="call"||o.of(I)==="effectful"||s.has(I.fn))return;let p=a.get(I.fn),f=l.get(I),C=j0t(p),A=new Map(p.params.map((N,S)=>[N,I.args[S]])),b=N=>A.get(N)??N;if(C>Math.min(P_n,n.left)||I.outs.length!==1||!I4(t,b(p.yields[0]),I.outs[0])||p.body.some(N=>U9(N,S=>S.k==="loop"||S.k==="region"))||I.args.some(N=>m.has(N))&&d.has(I.fn)||i==="repeated"&&s.has(f.fn)||I.args.some((N,S)=>t.types[N].shape.length>0&&!I4(t,N,p.params[S]))||!(f.loop||i==="repeated"&&g.get(`${f.fn} ${I.fn}`)>1&&!n.grown.has(I.fn)||ujn(t.types[I.outs[0]],r)))return;n.left-=C;let v=N=>A.set(N,ca(t,U0(t.types[N],b))).get(N),G=N=>({params:[],body:N.body.map(S=>{let M={...S};return R$(M,b),M.k==="if"&&([M.then,M.else]=[G(M.then),G(M.else)]),M.k==="call"&&u(M,f),"outs"in M?M.outs=M.outs.map(v):M.out=v(M.out),M}),yields:N.yields.map(b)}),{body:w,yields:x}=G(p);return h.set(I.outs[0],x[0]),w})},dSi=new WeakSet,Zit=t=>t.k==="op"&&(t.op==="rows.agree"||t.op==="rows.square")||dSi.has(t);
var Ijn=(t,e,i,n=!1)=>{let r=WA(t,e),o=zM(t.functions),s=new Map,{def:a}=A2(t),l=new Set,g=new Set,u=new Set,c=v=>v.forEach(G=>Rd(t.types[G]).forEach(w=>{v.includes(w)&&g.add(w)})),d=v=>v.body.forEach(G=>{if(G.k==="const"&&s.set(G.out,G.value.value),(G.k==="call"||G.k==="region")&&c(G.outs),G.k==="op"&&G.op==="min.int"&&G.args.every(x=>g.has(x))&&g.add(G.out),Zit(G)&&u.add(Kl(G)[0]),G.k==="op"&&G.op==="add.int"){let[x,N]=G.args;u.has(x)&&u.has(N)&&u.add(G.out),g.has(x)&&u.has(N)&&g.add(G.out)}let w=pMe(G);w!==void 0&&l.add(w.params[0]),qr(G).forEach(d)});for(let v of t.functions)c(v.body.params),d(v.body);let I=v=>{let G=s.get(v);return typeof G=="number"?G:void 0},h=v=>v.body.every(G=>r.of(G)==="pure"),m=v=>v.k==="call"||v.k==="op"&&(v.op==="rangecount"||v.op==="rangestep"||v.op==="elem"&&I(v.args[1])===void 0&&!l.has(v.args[1])),p=v=>{if(v.k==="region")return v.op==="build"&&g.has(v.args[0]);if(!i||v.k!=="loop"||v.passes===!0||I(v.lo)!==0)return!1;let G=a.get(v.hi);return G?.k==="op"&&G.op==="sub.int"&&g.has(G.args[0])&&I(G.args[1])===1},f=!1,C=(v,G,w=!1)=>{let x=v.k==="loop"&&v.passes===!0,N=v.k==="loop"?I(v.lo):1,S=I(v.k==="loop"?v.hi:qc(v)[0]),M=N!==void 0&&S!==void 0&&N<=S,R=new Set(G.params),Y=q=>R.has(q),k=q=>qc(q).some(Y)||Kl(q).some(P=>Rd(t.types[P]).some(Y))||qr(q).some(P=>P.yields.some(Y)),X=!1,T=[],V=[],K,J=()=>{if(K!==void 0)return K;let q,P;if(v.k==="loop"){if(v.exit!==void 0||v.window!==void 0)return;[q,P]=[v.lo,v.hi]}else if(v.k==="region"&&v.op==="build")q=ca(t,rn("integer")),T.push({k:"const",out:q,value:{lane:"integer",value:1}}),P=v.args[0];else return;return K=ca(t,rn("boolean")),T.push({k:"op",out:K,op:"le",args:[q,P]}),K};for(let q of G.body){let P=r.of(q),L=!U9(q,k),j=U9(q,m),O=L&&P!=="effectful"&&!X&&!x&&!U9(q,Q=>Q.k==="call"&&o.has(Q.fn));L&&(P==="pure"&&!j||!w&&O&&(M||p(q)&&!j&&qr(q).every(h)))?T.push(q):!w&&O&&Zit(q)&&J()!==void 0?T.push(djn(t,q,K)):(V.push(q),Kl(q).forEach(Q=>R.add(Q)),P==="effectful"&&(X=!0))}return T.length>0&&(f=!0,G.body=V),T},A=v=>n&&v.k==="region"&&v.op==="integrate"&&v.args.some(G=>{let w=s.get(G);return typeof w=="number"&&!Number.isFinite(w)&&!Number.isNaN(w)}),b=v=>{let G=[];for(let w of v.body){qr(w).forEach(b);let x=pMe(w);x!==void 0?G.push(...C(w,x)):vit(w)!==void 0&&!A(w)&&G.push(...C(w,vit(w),!0)),G.push(w)}v.body=G};return t.functions.forEach(v=>b(v.body)),{changed:f,resolve:v=>v}},hjn=new Set(["integrate","derivative","sortby"]),a0e=(t,e)=>{let i=WA(t,e),n=new Set,r=!1,o=a=>{n.add(a),Rd(t.types[a]).forEach(l=>n.add(l))},s=a=>{a.yields.forEach(o);let l=[];for(let g=a.body.length-1;g>=0;g--){let u=a.body[g];if(!Kl(u).some(c=>n.has(c))&&i.removable(u)){r=!0;continue}Kl(u).forEach(o),qc(u).forEach(o),qr(u).forEach(s),l.push(u)}a.body=l.reverse()};for(let a of t.functions)a.body.params.forEach(o),a.results.forEach(l=>Rd(l).forEach(g=>n.add(g))),s(a.body);return{changed:r,resolve:a=>a}};
var hSi=(t,e)=>{if(e.k!=="region"||e.op!=="build"||e.outs.length!==1)return!1;let[i]=e.regions,n=r=>r.k==="op"||r.k==="const"||r.k==="list"||r.k==="numbers"||r.k==="call"||r.k==="if"&&qr(r).every(o=>o.body.every(n));return e.regions.length===1&&i.params.length===1&&i.yields.length===1&&i.body.every(r=>n(r)&&t.of(r)==="pure")},mSi=t=>t.k==="region"&&t.op==="build"&&t.regions[0].body.some(e=>e.k==="op"&&e.op==="at"),mjn=(t,e)=>{let i=WA(t,e),{uses:n,def:r}=A2(t),o=new Map,s=a=>{let l=new Map(a.body.map((u,c)=>[u,c])),g=-1;for(let[u,c]of a.body.entries()){if(qr(c).forEach(s),c.k==="op"&&k$(e,c.op)&&i.speculatable(c)){let d=t.types[c.out],I=c.args.filter(f=>t.types[f].shape.length>0),[h]=I,m=r.get(h),p=m===void 0?void 0:l.get(m);if(I.length===1&&d.shape.length===1&&n.get(h)===1&&Yh(d.shape,t.types[h].shape)&&p!==void 0&&p>=g&&m!==void 0&&mSi(m)&&hSi(i,m)){let[f]=m.regions,C=ca(t,iA(d));f.body.push({k:"op",out:C,op:c.op,args:c.args.map(A=>A===h?f.yields[0]:A)}),f.yields=[C],o.set(m,[]),o.set(c,[{...m,outs:[c.out]}])}}i.of(c)!=="pure"&&(g=u)}};return t.functions.forEach(a=>s(a.body)),o.size===0?{changed:!1,resolve:a=>a}:jw(t,a=>o.get(a))};


var pjn=(t,e)=>{let i=zM(t.functions);if(i.size===0)return{changed:!1,resolve:c=>c};let{def:n,constants:r}=O0t(t),o=c=>{let d=r.get(c);return typeof d=="number"?d:void 0},s=oSi(o,c=>{let d=n.get(c);return d?.k==="op"?d:void 0},t.inputBounds),a=new Map,l=c=>{for(let d of c.body){if(d.k==="call"&&i.has(d.fn)){let I=a.get(d.fn)??[];I.push(d),a.set(d.fn,I)}qr(d).forEach(l)}};t.functions.forEach(c=>l(c.body));let g=WA(t,e),u=!1;for(let c of t.functions){if(!i.has(c.name)||c.results.length!==1)continue;let d=c.results[0];if(d.lane!=="integer"&&d.lane!=="real"||d.shape.length>0&&!(d.shape.length===1&&typeof d.shape[0]=="number"&&d.shape[0]>=2&&d.shape[0]<=4))continue;let{params:I,body:h,yields:m}=c.body,p=h.at(-1);if(p?.k!=="if"||p.outs.length!==1||m.length!==1||m[0]!==p.outs[0])continue;let f=n.get(p.cond);if(f?.k!=="op"||f.op!=="le"&&f.op!=="eq"||!h.slice(0,-1).every(L=>L.k==="const"||L===f))continue;let[C,A]=f.args,b=f.op==="eq"&&o(C)===0?A:C,v=I.indexOf(b),G=L=>L===b||L===f.out;if(v<0||o(b===C?A:C)!==0||t.types[b].shape.length!==0||t.types[b].lane!=="integer"&&t.types[b].lane!=="real"||p.then.yields.some(G)||p.then.body.some(L=>!g.speculatable(L)||fMe(t,L,G)))continue;let w=a.get(c.name)??[],x=p.else.body.filter(L=>L.k==="call"&&L.fn===c.name),N=new Set(x),S=L=>{if(L.outs.length!==1||L.args.length!==I.length||L.args.some((O,Q)=>Q!==v&&O!==I[Q]))return!1;let j=n.get(L.args[v]);return j?.k==="op"&&j.args[0]===b&&((j.op==="sub.int"||j.op==="sub")&&o(j.args[1])===1||(j.op==="add.int"||j.op==="add")&&o(j.args[1])===-1)},M=L=>N.has(L);if(x.length===0||!x.every(S)||p.else.body.some(L=>!M(L)&&!g.speculatable(L))||w.length<=x.length||w.some(L=>{if(M(L))return!1;let j=L.args[v],O=s(j);return t.types[j].lane!=="integer"||O===void 0||!O.every(Number.isFinite)||f.op==="eq"&&O[0]<0||O[1]>LB}))continue;let R=p.outs[0],Y=ca(t,t.types[R]),k=ca(t,rn("integer")),X={params:[k,Y],body:p.else.body.filter(L=>!M(L)),yields:p.else.yields},T=new Set(x.map(L=>L.outs[0])),V=L=>L===b?k:T.has(L)?Y:L,K=L=>{for(let j of L.body){R$(j,V);for(let O of Kl(j))t.types[O]=U0(t.types[O],V);qr(j).forEach(K)}L.yields=L.yields.map(V)};K(X);let J=h.slice(0,-1),q=Fv(t,1,J),P=b;t.types[b].lane==="real"&&(P=ca(t,rn("integer")),J.push({k:"op",out:P,op:"floor",args:[b]})),c.body.body=[...J,...p.then.body,{k:"loop",lo:q,hi:P,init:p.then.yields,outs:[R],body:X}],u=!0}return{changed:u,resolve:c=>c}},fjn=(t,e)=>{let i,n=g=>(i??=WA(t,e)).speculatable(g),r=g=>g.k==="loop"&&!g.passes&&!g.parallel&&g.exit===void 0&&g.window===void 0&&g.outs.length>0&&g.outs.every(u=>t.types[u].shape.length===0)&&g.body.body.every(n),o=new Map,s=new Map,a=g=>{let u,c=[],d=new Set,I=h=>d.has(h);for(let h of g.body)if(qr(h).forEach(a),r(h))if(u!==void 0&&u.lo===h.lo&&u.hi===h.hi&&u.outs.length+h.outs.length<=4&&!fMe(t,h,I)){s.set(h.body.params[0],u.body.params[0]);let m={...u,outs:[...u.outs,...h.outs],init:[...u.init,...h.init],body:{params:[...u.body.params,...h.body.params.slice(1)],body:[...u.body.body,...h.body.body],yields:[...u.body.yields,...h.body.yields]}};o.set(u,[]);for(let p of c)o.set(p,[]);o.set(h,[m,...c.map(p=>({...p}))]),u=void 0}else u=h,c=[],d.clear(),h.outs.forEach(m=>d.add(m));else u!==void 0&&h.k!=="const"&&(h.k!=="op"||t.types[h.out].shape.length!==0||!n(h)?u=void 0:fMe(t,h,I)&&(c.push(h),d.add(h.out)))};if(t.functions.forEach(g=>a(g.body)),o.size===0)return{changed:!1,resolve:g=>g};let l=!1;return jw(t,(g,{subst:u})=>{if(!l){for(let[c,d]of s)u.set(c,d);l=!0}return o.get(g)})},IEe=(t,e,i)=>{let n=i!==void 0,r=WA(t,e),o=ISi(t),{constants:s,def:a,sites:l,only:g,between:u}=O0t(t),c=(b,v)=>{let G=a.get(b),[w,x]=[s.get(b),s.get(v)];return b===v||G?.k==="op"&&G.op==="min.int"&&G.args.includes(v)||typeof w=="number"&&typeof x=="number"&&w<=x},d=(b,v,G)=>{let w=v.filter(k=>k.k!=="if");if(b.op==="at"){let k=t.types[b.out];return w.length===0&&k.lane==="real"&&k.shape.length===0}if(w.length===0)return!0;let[x]=w,N=pMe(x);if(w.length!==1||N===void 0)return!1;let S=N.params[0];if(S!==b.args[1]){let k=a.get(b.args[1]),X=k?.k==="op"?a.get(k.args[0]):void 0,T=s.get(G),V=s.get(x.k==="loop"?x.hi:G),K=X?.k==="op"&&X.op==="sub.int"&&X.args[0]===G&&s.get(X.args[1])===1||typeof T=="number"&&V===T-1;if(x.k!=="loop"||!o.has(G)||k?.k!=="op"||k.op!=="sub.int"||k.args[1]!==S||k.args[0]!==x.hi||!K)return!1}if(x.k!=="loop")return x.k==="region"&&c(x.args[0],G);let M=a.get(x.hi),[R,Y]=[s.get(x.hi),s.get(G)];return!x.parallel&&x.window===void 0&&s.get(x.lo)===0&&(M?.k==="op"&&M.op==="sub.int"&&s.get(M.args[1])===1&&c(M.args[0],G)||typeof R=="number"&&typeof Y=="number"&&R<Y)},I=new Map,h=new Set,m=new Map,p=(b,v,G)=>{let w=b.args[0],x=u(G,v),N=x.find(k=>k.k!=="if");if(G.i.k!=="op")return!1;if(G.i.op==="elem"&&N===void 0)return;if(G.i.op==="elem"&&N?.k==="region"){let{body:k}=v.region,X=k.indexOf(b),T=k.indexOf(N);return N===x[0]&&N.args[0]===w&&X>=0&&T>X&&k.slice(X+1,T).every(V=>r.of(V)==="pure")?void 0:!1}if(G.i.op==="at"){let k=s.get(G.i.args[1]);if(k!==void 0&&(typeof k!="number"||!Number.isInteger(k)||k===0))return!1;let X=[],T=wit(t,w,X);return I.set(b,X),T}let S=N?.k==="loop"?a.get(N.hi):void 0;if(N?.k!=="loop"||h.has(N)||S?.k!=="op"||S.op!=="sub.int"||S.args[0]!==w)return!1;let M=[],R=wit(t,w,M),Y=ca(t,rn("integer"));return M.push({k:"op",out:Y,op:"sub.int",args:[R,Fv(t,1,M)]}),h.add(N),m.set(N,Y),I.set(b,M),R},f=new Map,C=new Map;for(let[b,v]of l){if(i==="static"&&b.k==="op"&&k$(e,b.op)&&r.speculatable(b)&&t.types[b.out].shape.length===1&&b.args.every(N=>t.types[N].shape.length<=1)){let N=t.types[b.out].shape[0],S=g(b.out),M=S?.[0];typeof N=="number"&&N>0&&S?.length===1&&M?.i.k==="op"&&M.i.op==="elem"&&M.i.args[0]===b.out&&C.set(M.i,b)}if(!hSi(r,b)||n&&!o.has(b.args[0]))continue;let G=g(b.outs[0])??[],[w]=G;if(w===void 0||w.i.k!=="op"||w.i.op!=="elem"&&w.i.op!=="at"||i==="index"&&w.i.op!=="at"||i==="static"&&w.i.op!=="elem"||w.i.args[0]!==b.outs[0]||G.length!==1||!d(w.i,u(w,v),b.args[0]))continue;if(i==="index"){let N=s.get(b.args[0]),S=s.get(w.i.args[1]);if(typeof N!="number"||N<=0||S!==void 0&&pZ(N,S)===void 0)continue}let x=o.has(b.args[0])?b.args[0]:p(b,v,w);x!==!1&&f.set(w.i,{source:b.regions[0],n:x??b.args[0]})}for(let[b,v]of m)b.hi=v;if(f.size===0&&C.size===0)return{changed:!1,resolve:b=>b};let A=new Set;return jw(t,(b,{subst:v})=>{let G=I.get(b);if(G!==void 0&&!A.has(b))return A.add(b),[...G,b];let w=C.get(b);if(w!==void 0&&b.k==="op"){let M=[],R=w.args.map(Y=>{if(t.types[Y].shape.length===0)return Y;let k=ca(t,iA(t.types[Y]));return M.push({k:"op",out:k,op:"elem",args:[Y,b.args[1]]}),k});return M.push({k:"op",out:b.out,op:w.op,args:R}),M}let x=f.get(b);if(x===void 0||b.k!=="op")return;let N=x.source,S=b.args[1];if(b.op==="elem"){let{body:M,y:R}=MTt(t,N,S);return v.set(b.out,R),M}return Cjn(t,b.out,x.n,S,s.get(S),M=>MTt(t,N,M))})};

var WTt=(t,e,i=!1)=>{let n=WA(t,e),r=ISi(t),{uses:o,def:s,constants:a,readers:l,sites:g,only:u,between:c}=O0t(t),d=(f,C)=>fMe(t,f,A=>A===C),I=(f,C)=>f.k==="op"&&f.op===C,h=new Map,m=new Map,p=(f,C,A=C)=>{let b=r.has(f)?f:wit(t,f,A),v=Fv(t,0,C),G=Fv(t,1,C),w=ca(t,rn("integer"));return C.push({k:"op",out:w,op:"sub.int",args:[b,G]}),{zero:v,one:G,hi:w}};for(let[f,C]of g){let{region:A}=C;if(f.k!=="region"||f.op!=="filter"||f.outs.length!==2)continue;let[b]=f.regions;if(f.regions.length!==1||b.params.length!==1||b.yields.length!==2||!b.body.every(ce=>n.of(ce)==="pure"))continue;let[v,G]=f.outs,[w]=f.args,x=a.get(w);if(i&&(typeof x!="number"||!r.has(w)))continue;let[N,S]=b.yields,M=l.get(v)??[],R=M.length<(o.get(v)??0),Y=u(G);if(Y===void 0)continue;let k=[],X=t.types[S],T=ce=>I(ce.i,"lt")&&ce.i.args[1]===v&&a.get(ce.i.args[0])===0,[V]=Y,K=Y.length===0||Y.length===1&&c(V,C).every(ce=>ce.k==="if")&&X.shape.length===0&&(I(V.i,"at")&&X.lane==="real"&&a.get(V.i.args[1])===1||I(V.i,"elem")&&["real","integer","boolean"].includes(X.lane)&&a.get(V.i.args[1])===0);if(!i&&K&&!R&&M.every(T)&&M.length+Y.length>0){let{zero:ce,hi:de}=p(w,k),Ie=ca(t,rn("boolean"));k.push({k:"const",out:Ie,value:{lane:"boolean",value:!1}});let[Ce,we]=[ca(t,rn("boolean")),ca(t,rn("boolean"))],xe={k:"loop",outs:[we],lo:ce,hi:de,init:[Ie],exit:0,body:{params:[b.params[0],Ce],body:b.body,yields:[N]}};if(V!==void 0){let Fe=ca(t,X);k.push({k:"const",out:Fe,value:X.lane==="boolean"?{lane:"boolean",value:!1}:X.lane==="integer"?{lane:"integer",value:0}:{lane:"real",value:NaN}});let[Je,tt,$e]=[ca(t,X),ca(t,X),ca(t,X)];xe.outs.push(tt),xe.init.push(Fe),xe.body.params.push(Je),xe.body.body=[...b.body,{k:"if",outs:[$e],cond:N,then:{params:[],body:[],yields:[S]},else:{params:[],body:[],yields:[Je]}}],xe.body.yields.push($e),m.set(V.i,tt)}k.push(xe),h.set(f,k);for(let Fe of M)m.set(Fe.i,we);continue}if(!i&&Y.length===0&&(M.length>0||R)){let{zero:ce,one:de,hi:Ie}=p(w,k),[Ce,we,xe]=[ca(t,rn("integer")),ca(t,rn("integer")),ca(t,rn("integer"))];k.push({k:"loop",outs:[v],lo:ce,hi:Ie,init:[ce],body:{params:[b.params[0],Ce],body:[...b.body,{k:"if",outs:[we],cond:N,then:{params:[],body:[{k:"op",out:xe,op:"add.int",args:[Ce,de]}],yields:[xe]},else:{params:[],body:[],yields:[Ce]}}],yields:[we]}}),h.set(f,k);continue}if(Y.length!==1||!I(V.i,"elem"))continue;let[J,...q]=c(V,C);if(J===void 0||J.k!=="loop"||!A.body.includes(J)||!q.every(ce=>ce.k==="if")||J.passes===!0||J.exit!==void 0||J.parallel===!0||J.window!==void 0||J.body.params[0]!==V.i.args[1]||o.get(V.i.args[1])!==1||a.get(J.lo)!==0||o.get(J.hi)!==1||!J.body.body.every(ce=>n.of(ce)==="pure")||J.body.body.some(ce=>d(ce,v))||qc(J).includes(v)||J.body.yields.includes(v)||J.outs.some(ce=>Rd(t.types[ce]).includes(v)))continue;let P=s.get(J.hi);if(P===void 0||!I(P,"sub.int")||P.args[0]!==v||a.get(P.args[1])!==1||!A.body.includes(P))continue;let[L,j]=[A.body.indexOf(f),A.body.indexOf(J)];if(A.body.slice(L+1,j).some(ce=>ce!==P&&(d(ce,v)||d(ce,G))))continue;let O=[],{zero:Q,one:H,hi:_}=p(w,k,O),$=J.body.params.slice(1),te=$.map(ce=>ca(t,t.types[ce])),ee={params:[],body:[...J.body.body],yields:[...J.body.yields]},oe={params:[],body:[],yields:[...$]},se={k:"loop",outs:[...J.outs],lo:Q,hi:_,init:[...J.init],body:{params:[b.params[0],...$],body:[...b.body,{k:"if",outs:te,cond:N,then:ee,else:oe}],yields:te}};if(R||M.some(ce=>ce.i!==P)){let[ce,de,Ie]=[ca(t,rn("integer")),ca(t,rn("integer")),ca(t,rn("integer"))];se.outs.push(v),se.init.push(Q),se.body.params.push(ce),te.push(Ie),ee.body.push({k:"op",out:de,op:"add.int",args:[ce,H]}),ee.yields.push(de),oe.yields.push(ce)}k.push(se),h.set(f,O),h.set(P,[]),h.set(J,k),m.set(V.i,S)}return h.size===0?{changed:!1,resolve:f=>f}:jw(t,(f,{subst:C})=>{let A=m.get(f);return A!==void 0?(Kl(f).forEach(b=>C.set(b,A)),[]):h.get(f)})};



var ase=63,vjn=5e7,eFe=t=>new vA(vjn,()=>Mc(t,ase)),pSi=t=>t<0n?-t:t,tFe=Wx,RTt=(t,e)=>(t%e+e)%e,Zjn=(t,e)=>{let i=t/e;return t%e!==0n&&t<0n!=e<0n?i-1n:i},RC=t=>{let e=t.length-1;for(;e>=0&&t[e]===0n;)e--;return e},hEe=t=>t.slice(0,RC(t)+1),P0t=t=>t.slice(1).map((e,i)=>e*BigInt(i+1)),fSi=t=>t.reduce((e,i)=>tFe(e,i),0n),CSi=new id(Io),kTt=t=>t.map(e=>ss(e)),ASi=t=>CSi.gcd(kTt(t),kTt(P0t(t))).length<=1;


var Gjn=(t,e,i)=>t.element(e.map(n=>ss(n,i))),ySi=(t,e,i)=>dVe(t,[t.neg(e),t.one],eFe(i)),xjn=(t,e,i)=>ySi(t,e,i).every(n=>n.denominator===1n);

var Bjn=t=>({K:t,rows:Array.from({length:t.degree},(e,i)=>Array.from({length:t.degree},(n,r)=>i===r?1n:0n)),den:1n});




var kjn=(t,e)=>t.slice(0,-1).every(i=>i%e===0n)&&t[0]%(e*e)!==0n;



var Djn=32,Xjn=12,Hjn=64,Tjn=1500,VTt=1000000n,zjn=1000000n,Kjn=32,_ue=t=>t<0n?-t:t,jue=(t,e)=>{let i=t/e;return t%e!==0n&&t<0n?i-1n:i},FTt=(t,e)=>jue(2n*t+e,2n*e),DTt=(t,e)=>({re:t.re*e.re-t.im*e.im,im:t.re*e.im+t.im*e.re});

var XTt=(t,e)=>Number(Git(t,e,17));




var _jn=(t,e)=>{let i=t.length-1,n=0n;for(let r=0;r<=i;r++)n+=t[r]*e.num**BigInt(r)*e.den**BigInt(i-r);return n===0n};

var Mee=new Map;


var Ujn=(t,e)=>-jue(-t,e);
var TTt=(t,e,i)=>({re:jue(t*i,e),im:0n,radius:1n}),$jn=(t,e)=>{let i=t.re-e.re,n=t.im-e.im,r=t.radius+e.radius;return i*i+n*n<=r*r};
var O1=(t,e=1n)=>{e<0n&&([t,e]=[-t,-e]);let i=tg(t,e)||1n;return{num:t/i,den:e/i}},RK=t=>t.den===1n?oU(t.num):["Rational",oU(t.num),oU(t.den)],oU=t=>t<=BigInt(Number.MAX_SAFE_INTEGER)&&t>=-BigInt(Number.MAX_SAFE_INTEGER)?Number(t):{num:t.toString()},GSi=t=>{if(!Array.isArray(t)||t[0]!=="Apply")return;let e=t[1];return Array.isArray(e)&&e.length===2&&e[0]==="Module"&&typeof e[1]=="string"?e[1]:void 0},Y$=t=>GSi(t)??(Array.isArray(t)&&typeof t[0]=="string"?t[0]:void 0),TZ=t=>Array.isArray(t)?t.slice(GSi(t)===void 0?1:2):[];
var kK=12,xSi=256n,eOn=5e5,W8="PolynomialRoot",Q0t=t=>()=>Mc(t._deadlineFrame,63);







var iOn=(t,e)=>t*e/Number(tg(BigInt(t),BigInt(e))),MSi=t=>{let e=t.length-1;return t.map((i,n)=>n===e?1n:i*t[e]**BigInt(e-1-n))};








var gOn=(t,e)=>["Add",...t.flatMap((i,n)=>i===0n?[]:[n===0?oU(i):["Multiply",oU(i),n===1?e:["Power",e,n]]])],wwe=({field:t,x:e},i)=>Njn(t.K,e,i._deadlineFrame);



var aU=(t,e)=>t.expr(e),$X=t=>()=>Array.from({length:t},()=>({kind:"held"})),y_=t=>(e,{engine:i,numericApproximation:n})=>{let r=$0t(()=>{let s=WSi(i,e[0]);return s&&t(s,i)});if(r===void 0)return;let o=aU(i,r);return n?o.N():o},fEe=(t,e)=>RK(O1(t,e));
var hOn={PolynomialRoot:{description:"The root of the polynomial p in the variable x (bound, as in Wolfram's Root[Function[x, p], k]). With an index, `PolynomialRoot(p, x, k)` is the k-th root: real roots first in increasing order, then complex roots by increasing real part, each conjugate pair together with the lower one first, and the pairs that share a real part by increasing |imaginary part|, as Mathematica does. It is a numbered embedding, a particular complex number, the one `N()` gives, and its other roots are other numbers; a root that cannot be numbered with certainty stays unevaluated. The root of a polynomial of degree 1 or 2 is a rational or a radical; past that it stays `PolynomialRoot` until `N()`. Without an index, `PolynomialRoot(p, x)` is the abstract root of the irreducible polynomial p, with no complex embedding selected: it has no numeric value, and its other roots are indistinguishable from it.",operands:()=>[{kind:"held"},{kind:"clause"},{kind:"value"}],signature:"(polynomial: any, variable: any, index: integer?) -> number",parameters:{polynomial:{description:"The polynomial, with rational coefficients.",sample:"x^3 - x - 1"},variable:{description:"The variable of the polynomial, bound by the call.",sample:"x"},index:{description:"Which root, from 1 to the degree; without it, the abstract root of an irreducible polynomial.",sample:"1"}},examples:["PolynomialRoot(x^2 - 2, x, 2)  // sqrt(2)","N(PolynomialRoot(x^3 - x - 1, x, 1))  // 1.324717957244746","PolynomialRoot(x^2 + x + 1, x, 1)  // 1/2 * (-1 - sqrt(3) * i)"],evaluate:(t,{engine:e,expression:i,numericApproximation:n,precision:r})=>{if(t.length===2){let g=i??e.function(W8,t);return Abi(g)??g}let o=SSi(t[0],t[1].json),s=nA(t[2].json),a=(o?.length??1)-1;if(o===void 0||s===void 0||s.den!==1n||s.num<1n||s.num>BigInt(a))return;let l=Number(s.num);if(a===1){let g=aU(e,fEe(-o[0].num*o[1].den,o[0].den*o[1].num));return n?g.N():g}if(a===2){let[g,u,c]=o.map(RK),d=["Subtract",["Power",u,2],["Multiply",4,c,g]],I=o[2].num>0n,h=aU(e,["Divide",["Add",["Negate",u],["Multiply",l===1===I?-1:1,["Sqrt",d]]],["Multiply",2,c]]).evaluate();return n?h.N():h}if(n){let g=Math.max(r??(typeof e.precision=="number"?e.precision:15),15);return IOn(e,BSi(o),l,g)}}},MinimalPolynomial:{description:"The minimal polynomial of the algebraic number a in x: primitive over ℤ, positive leading coefficient.",signature:"(a: number, variable: any) -> expression",parameters:{a:{description:"The algebraic number, a polynomial in one generator (a radical of a rational, `i`, the golden ratio or a `PolynomialRoot`); another value stays unevaluated.",sample:"sqrt(2)"},variable:{description:"The variable of the polynomial.",sample:"x"}},examples:["MinimalPolynomial(Sqrt(2), x)  // x^2 - 2","MinimalPolynomial(1 + Root(2, 3), x)  // x^3 - 3x^2 + 3x - 3"],operands:$X(2),evaluate:(t,{engine:e})=>{let i=$0t(()=>{let n=WSi(e,t[0]);return n&&gOn(wwe(n,e),t[1].json)});return i===void 0?void 0:aU(e,i)}},IsAlgebraicInteger:{description:"Whether a is an algebraic integer: a root of a monic polynomial over ℤ.",examples:['IsAlgebraicInteger((1 + Sqrt(5)) / 2)  // "True"','IsAlgebraicInteger(Sqrt(2) / 2)  // "False"'],signature:"(number) -> boolean",parameters:[{description:"The algebraic number, a polynomial in one generator (a radical of a rational, `i`, the golden ratio or a `PolynomialRoot`); another value stays unevaluated.",sample:"(1 + sqrt(5)) / 2"}],operands:$X(1),evaluate:y_((t,e)=>xjn(t.field.K,t.x,e._deadlineFrame)?"True":"False")},AlgebraicNumberNorm:{description:"The norm of a over ℚ in the field ℚ(a): (−1)ᵈ times its minimal polynomial’s constant term over its leading one.",examples:["AlgebraicNumberNorm(1 + Sqrt(2))  // -1","AlgebraicNumberNorm(3 + Sqrt(2))  // 7"],signature:"(number) -> number",parameters:[{description:"The algebraic number, a polynomial in one generator (a radical of a rational, `i`, the golden ratio or a `PolynomialRoot`); another value stays unevaluated.",sample:"1 + sqrt(2)"}],operands:$X(1),evaluate:y_((t,e)=>{let i=wwe(t,e),n=RC(i);return fEe(n%2===0?i[0]:-i[0],i[n])})},AlgebraicNumberTrace:{description:"The trace of a over ℚ in the field ℚ(a): minus its minimal polynomial’s second coefficient over its leading one.",examples:["AlgebraicNumberTrace(1 + Sqrt(2))  // 2","AlgebraicNumberTrace(1 + Sqrt(3) / 2)  // 2"],signature:"(number) -> number",parameters:[{description:"The algebraic number, a polynomial in one generator (a radical of a rational, `i`, the golden ratio or a `PolynomialRoot`); another value stays unevaluated.",sample:"1 + sqrt(2)"}],operands:$X(1),evaluate:y_((t,e)=>{let i=wwe(t,e),n=RC(i);return fEe(-i[n-1],i[n])})},NumberFieldDiscriminant:{description:"The discriminant of the field ℚ(a): of its ring of integers.",signature:"(number) -> integer",parameters:[{description:"The algebraic number that generates the field, a polynomial in one generator (a radical of a rational, `i`, the golden ratio or a `PolynomialRoot`); another value stays unevaluated.",sample:"sqrt(2)"}],examples:["NumberFieldDiscriminant(Sqrt(2))  // 8","NumberFieldDiscriminant(Sqrt(5))  // 5"],operands:$X(1),evaluate:y_((t,e)=>{let{f:i}=pEe(t,e);if(i.length===2)return 1;let n=sU(e,i);return n&&oU(Rjn(ZSi(n,e._deadlineFrame),e._deadlineFrame))})},NumberFieldIntegralBasis:{description:"A ℤ-basis of the ring of integers of ℚ(a), written on the powers of the generator read (the radical or root a is written in), as Wolfram writes it.",signature:"(number) -> list<number>",parameters:[{description:"The algebraic number that generates the field, a polynomial in one generator (a radical of a rational, `i`, the golden ratio or a `PolynomialRoot`); another value stays unevaluated.",sample:"sqrt(2)"}],examples:["NumberFieldIntegralBasis(Sqrt(5))  // [1, 1/2 + sqrt(5)/2]"],operands:$X(1),evaluate:y_((t,e)=>{let i=cOn(e,t,pEe(t,e));return i&&["List",...i]})},NumberFieldSignature:{description:"The signature (r₁, r₂) of ℚ(a): its real embeddings and its pairs of complex ones.",signature:"(number) -> list<integer>",parameters:[{description:"The algebraic number that generates the field, a polynomial in one generator (a radical of a rational, `i`, the golden ratio or a `PolynomialRoot`); another value stays unevaluated.",sample:"sqrt(2)"}],examples:["NumberFieldSignature(Root(2, 3))  // [1, 1]"],operands:$X(1),evaluate:y_((t,e)=>{let{f:i}=pEe(t,e),n=i.length-1,r=n===1?1:U0t(i);return["List",r,(n-r)/2]})}};



var LTt=t=>t==="zero"||t==="pos-inf"||t==="directed-inf"||t==="complex-inf";

var RSi=new ye("matrix"),yMe=new ye("function"),kSi=new ye("list");

var Q9,gse;










var COn=new Set(["Negate","Multiply","InvisibleOperator","Divide","Power","Sqrt","Root","Rational"]);




















var wOn=new Set(["Add","Multiply","Negate","Square","Sqrt","Exp","Ln","Log","Power","Root","Divide"]);

var GOn=new Set(["Multiply","InvisibleOperator","Negate","Divide","Delimiter"]);











var jTt=20,SOn=6,MOn=1500,WOn=4;

var ROn=2;
var kOn=1e3,YOn=1e3,VOn=12,Que=2e4,ZMe=2,FOn=30,_Si=ne.HALF;












var LOn=1e4,AEe=[1n,3n],PTt=[-1n,3n],bEe=[2n,3n],UTt=[-2n,3n];

var yEe=.5772156649015329,_On=1.8378770664093453,jOn=.5723649429247001,OOn=1.2655121234846454;























var r7n=[.3550280538878172,205233632436212e-31],o7n=[.2588194037928068,-2522243111610832e-32],s7n=[1.7320508075688772,10035084221806903e-32];













var d7n=[-.5,Math.sqrt(3)/2],I7n=[-.5,-Math.sqrt(3)/2],h7n=[Math.sqrt(3)/2,.5],m7n=[-Math.sqrt(3)/2,.5];





var oAt=new Set(["Sin","Cos","Tan","Sec","Csc","Cot"]),sAt=new Set(["Sinh","Cosh","Tanh","Sech","Csch","Coth"]);















var B7n=new Set(["Equal","NotEqual","Less","LessEqual","Greater","GreaterEqual","And","Or","Not","Implies","Equivalent"]);


var tMi=new Map(Object.entries({EllipticK:{slot:0,arity:[1],coefficient:(t,e,i)=>{let[n,r]=tzt(i);return t.function("Multiply",[t.number([n*n,2n*r*r]),t.Pi])}},EllipticE:{slot:0,arity:[1],coefficient:(t,e,i)=>{let[n,r]=tzt(i);return t.function("Multiply",[t.number([-n*n,2n*r*r*BigInt(2*i-1)]),t.Pi])}},PolyLog:{slot:1,arity:[2],coefficient:(t,e,i)=>i===0?t.Zero:t.function("Power",[t.number(i),t.function("Negate",[e[0]])])},LerchPhi:{slot:0,arity:[3],admits:t=>t[2].isPositive===!0,coefficient:(t,e,i)=>t.function("Power",[t.function("Add",[e[2],t.number(i)]),t.function("Negate",[e[1]])])},LambertW:{slot:0,arity:[1,2],admits:t=>t.length===1||t[1].isSame(0),coefficient:(t,e,i)=>i===0?t.Zero:t.number([BigInt(-i)**BigInt(i-1),eMi(i)])}}));


var jx=100,nMi=2;


var VK,Jv=!1;



var M7n=new ne("1e-4000"),W7n=new ne("1e4000");







var V7n=64;











var H7n=new Set(["Sinh","Cosh","Tanh","Sech","Csch","Coth"]),lMi=new Set(["Add","Subtract","Negate","Multiply","Divide","Power","Root","Sqrt","Square"]);



























var IMi=new Set(["Gamma","Digamma","Trigamma","PolyGamma","Zeta"]);






