"use strict";






var jhn=["<{>",...Object.keys(R1)],Ohn=["[","\\lbrack","(","\\lparen"];










var $hn=new Set(["Less","LessEqual","Greater","GreaterEqual","Equal","NotEqual","And","Or","Not"]);





var tmn=[{name:"AlgebraicNumbers",latexTrigger:"\\overline\\Q"},{latexTrigger:"\\bar\\Q",parse:"AlgebraicNumbers"},{name:"ComplexNumbers",standaloneSymbol:!0,latexTrigger:"\\mathbb{C}"},{latexTrigger:"\\C",parse:"ComplexNumbers"},{latexTrigger:"ℂ",parse:"ComplexNumbers"},{name:"UpperHalfPlane",standaloneSymbol:!0,latexTrigger:"\\mathbb{C}^+"},{latexTrigger:"\\mathbb{C}^{+}",parse:"UpperHalfPlane"},{latexTrigger:"\\C^+",parse:"UpperHalfPlane"},{latexTrigger:"\\C^{+}",parse:"UpperHalfPlane"},{name:"ImaginaryNumbers",latexTrigger:["\\imaginaryI","\\R"]},{name:"EmptySet",standaloneSymbol:!0,latexTrigger:["\\emptyset"]},{latexTrigger:["\\varnothing"],parse:"EmptySet"},{name:"Integers",standaloneSymbol:!0,latexTrigger:"\\mathbb{Z}"},{latexTrigger:"\\Z",parse:"Integers"},{latexTrigger:"ℤ",parse:"Integers"},{name:"Primes",standaloneSymbol:!0,latexTrigger:["\\mathbb{P}"]},{name:"RationalNumbers",standaloneSymbol:!0,latexTrigger:"\\mathbb{Q}"},{latexTrigger:"\\Q",parse:"RationalNumbers"},{latexTrigger:"ℚ",parse:"RationalNumbers"},{name:"RealNumbers",standaloneSymbol:!0,latexTrigger:"\\mathbb{R}"},{latexTrigger:"\\R",parse:"RealNumbers"},{latexTrigger:"ℝ",parse:"RealNumbers"},{name:"TranscendentalNumbers",standaloneSymbol:!0,latexTrigger:"\\R-\\bar\\Q"},{latexTrigger:"\\R\\backslash\\bar\\Q",parse:"TranscendentalNumbers"},{name:"NegativeNumbers",standaloneSymbol:!0,latexTrigger:"\\mathbb{R}_{<0}"},{latexTrigger:"\\R^-",parse:"NegativeNumbers"},{latexTrigger:"\\R^{-}",parse:"NegativeNumbers"},{latexTrigger:"\\R^-",parse:"NegativeNumbers"},{latexTrigger:"\\R_-",parse:"NegativeNumbers"},{latexTrigger:"\\R_{-}",parse:"NegativeNumbers"},{latexTrigger:"\\R_{\\lt0}",parse:"NegativeNumbers"},{latexTrigger:"\\R^{\\lt}",parse:"NegativeNumbers"},{latexTrigger:"\\R^{<}",parse:"NegativeNumbers"},{latexTrigger:"\\R^{\\lt0}",parse:"NegativeNumbers"},{latexTrigger:"\\R^{<0}",parse:"NegativeNumbers"},{name:"NonPositiveNumbers",standaloneSymbol:!0,latexTrigger:"\\mathbb{R}_{\\le0}"},{latexTrigger:"\\R_{\\leq0}",parse:"NonPositiveNumbers"},{latexTrigger:"\\R_{\\leqslant0}",parse:"NonPositiveNumbers"},{latexTrigger:"\\R^{\\leq0}",parse:"NonPositiveNumbers"},{latexTrigger:"\\R^{\\le0}",parse:"NonPositiveNumbers"},{latexTrigger:"\\R^{\\leqslant0}",parse:"NonPositiveNumbers"},{latexTrigger:"\\R^{-0}",parse:"NonPositiveNumbers"},{latexTrigger:"\\R^{\\leq}",parse:"NonPositiveNumbers"},{latexTrigger:"\\R^{\\le}",parse:"NonPositiveNumbers"},{latexTrigger:"\\R^{\\leqslant}",parse:"NonPositiveNumbers"},{latexTrigger:"\\R^{0-}",parse:"NonPositiveNumbers"},{name:"PositiveNumbers",standaloneSymbol:!0,latexTrigger:"\\mathbb{R}_{>0}"},{latexTrigger:"\\R^+",parse:"PositiveNumbers"},{latexTrigger:"\\R^{+}",parse:"PositiveNumbers"},{latexTrigger:"\\R_+",parse:"PositiveNumbers"},{latexTrigger:"\\R_{+}",parse:"PositiveNumbers"},{latexTrigger:"\\R_{\\gt0}",parse:"PositiveNumbers"},{latexTrigger:"\\R^{\\gt}",parse:"PositiveNumbers"},{latexTrigger:"\\R^{\\gt 0}",parse:"PositiveNumbers"},{latexTrigger:"\\R^{>}",parse:"PositiveNumbers"},{latexTrigger:"\\R^{>0}",parse:"PositiveNumbers"},{name:"NonNegativeNumbers",standaloneSymbol:!0,latexTrigger:"\\mathbb{R}_{\\geq0}"},{latexTrigger:"\\R_{\\ge0}",parse:"NonNegativeNumbers"},{latexTrigger:"\\R_{\\geqslant0}",parse:"NonNegativeNumbers"},{latexTrigger:"\\R^{0+}",parse:"NonNegativeNumbers"},{latexTrigger:"\\R^{\\geq}",parse:"NonNegativeNumbers"},{latexTrigger:"\\R^{\\ge}",parse:"NonNegativeNumbers"},{latexTrigger:"\\R^{\\geqslant}",parse:"NonNegativeNumbers"},{name:"ExtendedRealNumbers",standaloneSymbol:!0,latexTrigger:"\\overline\\R"},{latexTrigger:"\\bar\\R",parse:"ExtendedRealNumbers"},{name:"NegativeIntegers",standaloneSymbol:!0,latexTrigger:"\\mathbb{Z}_{<0}"},{latexTrigger:"\\Z_{\\lt0}",parse:"NegativeIntegers"},{latexTrigger:"\\Z^-",parse:"NegativeIntegers"},{latexTrigger:"\\Z^{-}",parse:"NegativeIntegers"},{latexTrigger:"\\Z_-",parse:"NegativeIntegers"},{latexTrigger:"\\Z_{-}",parse:"NegativeIntegers"},{latexTrigger:"\\Z^{\\lt}",parse:"NegativeIntegers"},{latexTrigger:"\\Z^{<}",parse:"NegativeIntegers"},{latexTrigger:"\\Z^{\\lt0}",parse:"NegativeIntegers"},{latexTrigger:"\\Z^{<0}",parse:"NegativeIntegers"},{name:"NonPositiveIntegers",standaloneSymbol:!0,latexTrigger:"\\mathbb{Z}_{\\le0}"},{latexTrigger:"\\Z_{\\leq0}",parse:"NonPositiveIntegers"},{latexTrigger:"\\Z_{\\leqslant0}",parse:"NonPositiveIntegers"},{latexTrigger:"\\Z^{-0}",parse:"NonPositiveIntegers"},{latexTrigger:"\\Z^{\\leq}",parse:"NonPositiveIntegers"},{latexTrigger:"\\Z^{\\le}",parse:"NonPositiveIntegers"},{latexTrigger:"\\Z^{\\leqslant}",parse:"NonPositiveIntegers"},{latexTrigger:"\\Z^{\\leq0}",parse:"NonPositiveIntegers"},{latexTrigger:"\\Z^{\\le0}",parse:"NonPositiveIntegers"},{latexTrigger:"\\Z^{\\leqslant0}",parse:"NonPositiveIntegers"},{latexTrigger:"\\Z^{0-}",parse:"NonPositiveIntegers"},{name:"PositiveIntegers",standaloneSymbol:!0,latexTrigger:"\\mathbb{N}^*"},{latexTrigger:"\\Z_{>0}",parse:"PositiveIntegers"},{latexTrigger:"\\Z_{\\gt0}",parse:"PositiveIntegers"},{latexTrigger:"\\Z^{+}",parse:"PositiveIntegers"},{latexTrigger:"\\Z_+",parse:"PositiveIntegers"},{latexTrigger:"\\Z_{+}",parse:"PositiveIntegers"},{latexTrigger:"\\Z^{\\gt}",parse:"PositiveIntegers"},{latexTrigger:"\\Z^{\\gt0}",parse:"PositiveIntegers"},{latexTrigger:"\\N^+",parse:"PositiveIntegers"},{latexTrigger:"\\N^{+}",parse:"PositiveIntegers"},{latexTrigger:"\\N^*",parse:"PositiveIntegers"},{latexTrigger:"\\N^{*}",parse:"PositiveIntegers"},{latexTrigger:"\\N^\\star",parse:"PositiveIntegers"},{latexTrigger:"\\N^{\\star}",parse:"PositiveIntegers"},{latexTrigger:"\\N_1",parse:"PositiveIntegers"},{latexTrigger:"\\N_{1}",parse:"PositiveIntegers"},{latexTrigger:"\\N_{>0}",parse:"PositiveIntegers"},{latexTrigger:"\\N_{\\gt0}",parse:"PositiveIntegers"},{latexTrigger:"\\N_{\\geq1}",parse:"PositiveIntegers"},{latexTrigger:"\\N_{\\ge1}",parse:"PositiveIntegers"},{latexTrigger:"\\N_{\\geqslant1}",parse:"PositiveIntegers"},{name:"NonNegativeIntegers",standaloneSymbol:!0,latexTrigger:"\\mathbb{N}"},{latexTrigger:"ℕ",parse:"NonNegativeIntegers"},{latexTrigger:"\\Z^{+0}",parse:"NonNegativeIntegers"},{latexTrigger:"\\Z^{\\geq}",parse:"NonNegativeIntegers"},{latexTrigger:"\\Z^{\\ge}",parse:"NonNegativeIntegers"},{latexTrigger:"\\Z^{\\geqslant}",parse:"NonNegativeIntegers"},{latexTrigger:"\\Z^{\\geq0}",parse:"NonNegativeIntegers"},{latexTrigger:"\\Z^{\\ge0}",parse:"NonNegativeIntegers"},{latexTrigger:"\\Z^{\\geqslant0}",parse:"NonNegativeIntegers"},{latexTrigger:"\\Z_{\\geq0}",parse:"NonNegativeIntegers"},{latexTrigger:"\\Z_{\\ge0}",parse:"NonNegativeIntegers"},{latexTrigger:"\\Z_{\\geqslant0}",parse:"NonNegativeIntegers"},{latexTrigger:"\\Z^{0+}",parse:"NonNegativeIntegers"},{latexTrigger:"\\N",parse:"NonNegativeIntegers"},{latexTrigger:"\\N_0",parse:"NonNegativeIntegers"},{latexTrigger:"\\N_{0}",parse:"NonNegativeIntegers"},{latexTrigger:"\\N_{\\geq0}",parse:"NonNegativeIntegers"},{latexTrigger:"\\N_{\\ge0}",parse:"NonNegativeIntegers"},{latexTrigger:"\\N_{\\geqslant0}",parse:"NonNegativeIntegers"},{name:"ExtendedIntegers",standaloneSymbol:!0,latexTrigger:"\\overline\\Z"},{latexTrigger:"\\bar\\Z",parse:"ExtendedIntegers"},{name:"ExtendedRationalNumbers",standaloneSymbol:!0,latexTrigger:"\\overline\\Q"},{latexTrigger:"\\bar\\Q",parse:"ExtendedRationalNumbers"},{name:"ExtendedComplexNumbers",standaloneSymbol:!0,latexTrigger:"\\overline\\C"},{latexTrigger:"\\bar\\C",parse:"ExtendedComplexNumbers"},{latexTrigger:"\\R_{>0}",parse:"PositiveNumbers"},{latexTrigger:"\\mathbb{R}_{\\gt0}",parse:"PositiveNumbers"},{latexTrigger:"\\mathbb{R}_+",parse:"PositiveNumbers"},{latexTrigger:"\\mathbb{R}_{+}",parse:"PositiveNumbers"},{latexTrigger:"\\R_{\\geq0}",parse:"NonNegativeNumbers"},{latexTrigger:"\\mathbb{R}_{\\ge0}",parse:"NonNegativeNumbers"},{latexTrigger:"\\mathbb{R}_{\\geqslant0}",parse:"NonNegativeNumbers"},{latexTrigger:"\\R_{<0}",parse:"NegativeNumbers"},{latexTrigger:"\\mathbb{R}_{\\lt0}",parse:"NegativeNumbers"},{latexTrigger:"\\mathbb{R}_-",parse:"NegativeNumbers"},{latexTrigger:"\\mathbb{R}_{-}",parse:"NegativeNumbers"},{latexTrigger:"\\mathbb{R}_{\\leq0}",parse:"NonPositiveNumbers"},{latexTrigger:"\\R_{\\le0}",parse:"NonPositiveNumbers"},{latexTrigger:"\\mathbb{R}_{\\leqslant0}",parse:"NonPositiveNumbers"},{latexTrigger:"\\mathbb{Z}_{>0}",parse:"PositiveIntegers"},{latexTrigger:"\\mathbb{Z}_{\\gt0}",parse:"PositiveIntegers"},{latexTrigger:"\\mathbb{Z}_+",parse:"PositiveIntegers"},{latexTrigger:"\\mathbb{Z}_{+}",parse:"PositiveIntegers"},{latexTrigger:"\\mathbb{Z}^+",parse:"PositiveIntegers"},{latexTrigger:"\\mathbb{Z}^{+}",parse:"PositiveIntegers"},{latexTrigger:"\\mathbb{Z}_{\\geq0}",parse:"NonNegativeIntegers"},{latexTrigger:"\\mathbb{Z}_{\\ge0}",parse:"NonNegativeIntegers"},{latexTrigger:"\\mathbb{Z}_{\\geqslant0}",parse:"NonNegativeIntegers"},{latexTrigger:"\\Z_{<0}",parse:"NegativeIntegers"},{latexTrigger:"\\mathbb{Z}_{\\lt0}",parse:"NegativeIntegers"},{latexTrigger:"\\mathbb{Z}_-",parse:"NegativeIntegers"},{latexTrigger:"\\mathbb{Z}_{-}",parse:"NegativeIntegers"},{latexTrigger:"\\mathbb{Z}_{\\leq0}",parse:"NonPositiveIntegers"},{latexTrigger:"\\Z_{\\le0}",parse:"NonPositiveIntegers"},{latexTrigger:"\\mathbb{Z}_{\\leqslant0}",parse:"NonPositiveIntegers"},{latexTrigger:"\\mathbb{N}_{>0}",parse:"PositiveIntegers"},{latexTrigger:"\\mathbb{N}_{\\gt0}",parse:"PositiveIntegers"},{latexTrigger:"\\mathbb{N}^+",parse:"PositiveIntegers"},{latexTrigger:"\\mathbb{N}^{+}",parse:"PositiveIntegers"},{latexTrigger:"\\N^*",parse:"PositiveIntegers"},{latexTrigger:"\\mathbb{N}^{*}",parse:"PositiveIntegers"},{latexTrigger:"\\mathbb{N}_0",parse:"NonNegativeIntegers"},{latexTrigger:"\\mathbb{N}_{0}",parse:"NonNegativeIntegers"},{latexTrigger:"\\mathbb{N}_{\\geq0}",parse:"NonNegativeIntegers"},{latexTrigger:"\\mathbb{N}_{\\ge0}",parse:"NonNegativeIntegers"},{latexTrigger:"\\mathbb{N}_{\\geqslant0}",parse:"NonNegativeIntegers"},{latexTrigger:"\\mathbb{N}_1",parse:"PositiveIntegers"},{latexTrigger:"\\mathbb{N}_{1}",parse:"PositiveIntegers"},{latexTrigger:"\\mathbb{N}_{\\geq1}",parse:"PositiveIntegers"},{latexTrigger:"\\mathbb{N}_{\\ge1}",parse:"PositiveIntegers"},{latexTrigger:"\\mathbb{N}_{\\geqslant1}",parse:"PositiveIntegers"},{latexTrigger:"\\mathbb{N}_{>1}",parse:()=>["Set",["Element","n","NonNegativeIntegers"],["Condition",["Greater","n",1]]]},{latexTrigger:"\\N_{>1}",parse:()=>["Set",["Element","n","NonNegativeIntegers"],["Condition",["Greater","n",1]]]},{name:"Adjoin",serialize:(t,e)=>{let i=Kt(e);if(!C5t(i[0]))return t.serializeFunction(e);let n=t.wrap(i[0]??"Nothing",AL),r=i.slice(1).map(o=>t.serialize(o));return en([n,"[",r.join(", "),"]"])}},{name:"QuotientRing",serialize:(t,e)=>{if(!C5t(We(e,1)))return t.serializeFunction(e);let i=t.wrap(We(e,1)??"Nothing",AL);return en([i,"_{",t.serialize(We(e,2)),"}"])}},{kind:"postfix",precedence:Cc,latexTrigger:["/"],parse:(t,e)=>{let i=si(e);if(i===null||!t$.has(i)||t.resolveSymbol(i)?.type.matches("set<any>")!==!0)return null;let n=t.index,r=t.parseExpression({minPrec:Cc});return r!==null&&Te(r)==="InvisibleOperator"&&bn(r)===2&&si(We(r,2))===i?["QuotientRing",e,We(r,1)]:(t.index=n,null)}},{latexTrigger:["^","\\complement"],kind:"postfix",parse:(t,e)=>["Complement",e]},{name:"Complement",latexTrigger:["^","<{>","\\complement","<}>"],kind:"postfix",serialize:(t,e)=>en([t.serialize(We(e,1)),"^\\complement"])},{name:"Intersection",latexTrigger:["\\cap"],kind:"infix",precedence:350,parse:Lh("Intersection",350,"both"),serialize:_N("\\cap",350,"both")},{latexTrigger:["∩"],kind:"infix",precedence:350,parse:Lh("Intersection",350,"both")},{name:"Interval",serialize:A5t},{kind:"matchfix",openTrigger:["["],closeTrigger:[")"],parse:(t,e)=>JN(e,!1,!0)},{kind:"matchfix",openTrigger:["\\lbrack"],closeTrigger:["\\rparen"],parse:(t,e)=>JN(e,!1,!0)},{kind:"matchfix",openTrigger:["\\lbrack"],closeTrigger:[")"],parse:(t,e)=>JN(e,!1,!0)},{kind:"matchfix",openTrigger:["["],closeTrigger:["\\rparen"],parse:(t,e)=>JN(e,!1,!0)},{kind:"matchfix",openTrigger:["("],closeTrigger:["]"],parse:(t,e)=>JN(e,!0,!1)},{kind:"matchfix",openTrigger:["\\lparen"],closeTrigger:["\\rbrack"],parse:(t,e)=>JN(e,!0,!1)},{kind:"matchfix",openTrigger:["\\lparen"],closeTrigger:["]"],parse:(t,e)=>JN(e,!0,!1)},{kind:"matchfix",openTrigger:["("],closeTrigger:["\\rbrack"],parse:(t,e)=>JN(e,!0,!1)},{kind:"matchfix",openTrigger:["]"],closeTrigger:["["],parse:(t,e)=>JN(e,!0,!0)},{kind:"matchfix",openTrigger:["\\rbrack"],closeTrigger:["\\lbrack"],parse:(t,e)=>JN(e,!0,!0)},{name:"Multiple",serialize:A5t},{name:"Union",latexTrigger:["\\cup"],kind:"infix",precedence:350,parse:Lh("Union",350,"both"),serialize:_N("\\cup",350,"both")},{latexTrigger:["∪"],kind:"infix",precedence:350,parse:Lh("Union",350,"both")},{name:"Divides",latexTrigger:["\\mid"],kind:"infix",precedence:160},{name:"NotDivides",latexTrigger:["\\nmid"],kind:"infix",precedence:160},{name:"Set",kind:"matchfix",openTrigger:"{",closeTrigger:"}",parse:(t,e)=>{if(t._isEmptyMatchfixBody(e))return"EmptySet";Te(e)=="Delimiter"&&lo(We(e,2))===","&&(e=We(e,1)),e=Te(e)==="Sequence"?["Sequence",...Kt(e).map(Exe)]:Exe(e);let i=Te(e);if(oIt(e))return["If",e,1];if(i==="Divides"){let n=We(e,1),r=We(e,2);if(n!==null&&r!==null)return TKe(t,n,r)}if(i==="Colon"){let n=We(e,1),r=We(e,2);if(n!==null&&r!==null)return HKe(n,r)?["Which",n,r]:TKe(t,n,r)}if(i==="Sequence"){let n=Kt(e),r=n.filter(l=>Te(l)==="Colon");if(r.length>0&&r.every(l=>{let g=We(l,1),u=We(l,2);return g!==null&&u!==null&&HKe(g,u)})){let l=[];for(let g=0;g<n.length;g++){let u=n[g];if(Te(u)==="Colon"){let c=We(u,1),d=We(u,2);if(c===null||d===null)return["Set",...n];l.push(c,d)}else{if(g!==n.length-1)return["Set",...n];l.push("True",u)}}return["Which",...l]}let o=n[0],s=Te(o);if(s==="Colon"||s==="Divides"){let l=We(o,1),g=We(o,2);if(l!==null&&g!==null&&!HKe(l,g)){let u=[g,...n.slice(1)];return TKe(t,l,u.length===1?u[0]:["And",...u])}}return o8e(n,t)||["Set",...n]}return["Set",e]},serialize:(t,e)=>{if(bn(e)===2&&Te(We(e,2))==="Condition"){let i=We(e,2);return en(["\\lbrace",t.serialize(We(e,1)),"\\mid",t.serialize(We(i,1)),"\\rbrace"])}return en(["\\lbrace",Kt(e).map(i=>t.serialize(i)).join(", "),"\\rbrace"])}},{name:"SetMinus",latexTrigger:["\\setminus"],kind:"infix",precedence:650,parse:Lh("SetMinus",650,"chain"),serialize:_N("\\setminus",650,"both")},{latexTrigger:["\\backslash"],kind:"infix",precedence:650,parse:Lh("SetMinus",650,"chain")},{name:"SymmetricDifference",latexTrigger:["\\triangle"],kind:"infix",precedence:350,parse:Lh("SymmetricDifference",350,"both"),serialize:_N("\\triangle",350,"both")},{latexTrigger:["\\ni"],kind:"infix",associativity:"none",precedence:160,parse:(t,e,i)=>{let n=Z8e(t,e),r=t.parseExpression(i);return r===null?null:["Element",r,n]}},{name:"Element",latexTrigger:["\\in"],kind:"infix",precedence:241,parse:Lh("Element",241,"rhs"),serialize:_N("\\in",241,"rhs")},{latexTrigger:["∈"],kind:"infix",precedence:241,parse:Lh("Element",241,"rhs")},{name:"NotElement",latexTrigger:["\\notin"],kind:"infix",precedence:240,parse:Lh("NotElement",240,"rhs"),serialize:_N("\\notin",240,"rhs")},{latexTrigger:["∉"],kind:"infix",precedence:240,parse:Lh("NotElement",240,"rhs")},{name:"NotSubset",latexTrigger:["\\nsubset"],kind:"infix",associativity:"none",precedence:240},{name:"NotSuperset",latexTrigger:["\\nsupset"],kind:"infix",associativity:"none",precedence:240},{name:"NotSubsetNotEqual",latexTrigger:["\\nsubseteq"],kind:"infix",associativity:"none",precedence:240},{name:"NotSupersetNotEqual",latexTrigger:["\\nsupseteq"],kind:"infix",associativity:"none",precedence:240},{latexTrigger:["\\not","\\in"],kind:"infix",precedence:240,parse:Lh("NotElement",240,"rhs")},{latexTrigger:["\\not","\\subset"],kind:"infix",associativity:"none",precedence:240,parse:"NotSubset"},{latexTrigger:["\\not","\\supset"],kind:"infix",associativity:"none",precedence:240,parse:"NotSuperset"},{latexTrigger:["\\not","\\subseteq"],kind:"infix",associativity:"none",precedence:240,parse:(t,e,i)=>{let n=Z8e(t,e),r=Fdi(t),o=t.parseExpression({...i,minPrec:240});return o===null?null:["Not",["SubsetEqual",n,r?PYe(o):o]]}},{name:"SquareSubset",latexTrigger:["\\sqsubset"],kind:"infix",associativity:"none",precedence:265},{name:"SquareSubsetEqual",latexTrigger:["\\sqsubseteq"],kind:"infix",associativity:"none",precedence:265},{name:"SquareSuperset",latexTrigger:["\\sqsupset"],kind:"infix",associativity:"none",precedence:265},{name:"SquareSupersetEqual",latexTrigger:["\\sqsupseteq"],kind:"infix",associativity:"none",precedence:265},{name:"Subset",latexTrigger:["\\subset"],kind:"infix",associativity:"none",precedence:240,parse:Lh("Subset",240,"chain"),serialize:_N("\\subset",240,"both")},{latexTrigger:["\\subsetneq"],kind:"infix",associativity:"none",precedence:240,parse:Lh("Subset",240,"chain")},{latexTrigger:["\\varsubsetneqq"],kind:"infix",associativity:"none",precedence:240,parse:Lh("Subset",240,"chain")},{name:"SubsetEqual",latexTrigger:["\\subseteq"],kind:"infix",associativity:"none",precedence:240,parse:Lh("SubsetEqual",240,"chain"),serialize:_N("\\subseteq",240,"both")},{name:"Superset",latexTrigger:["\\supset"],kind:"infix",associativity:"none",precedence:240,parse:Lh("Superset",240,"chain"),serialize:_N("\\supset",240,"both")},{latexTrigger:["\\supsetneq"],kind:"infix",associativity:"none",precedence:240,parse:Lh("Superset",240,"chain")},{latexTrigger:["\\varsupsetneq"],kind:"infix",associativity:"none",precedence:240,parse:Lh("Superset",240,"chain")},{name:"SupersetEqual",latexTrigger:["\\supseteq"],kind:"infix",associativity:"none",precedence:240,parse:Lh("SupersetEqual",240,"chain"),serialize:_N("\\supseteq",240,"both")}];
var sIt=new WeakMap,zdi=new WeakMap;

var w8e=new WeakMap,_le=new WeakMap,nmn=2;
var omn=new Set(["\\int","\\iint","\\iiint","\\oint","\\oiint","\\oiiint"]);
var amn=new Set(["","~","\\ ","\\!","\\,","\\:","\\;","\\enskip","\\enspace","\\space","\\quad","\\qquad"]);

var zKe=null;

















var LKe=new Set(["d","d_upright"]);


var hmn=[{kind:"symbol",latexTrigger:["\\differentialD"],parse:t=>(t.resolveSymbol("d_upright")===void 0&&t.emitDiagnostic("undeclared-symbol",t.index-1,t.index,{name:"d_upright",type:"unknown"}),"d_upright")},{kind:"expression",name:"Integrate",latexTrigger:["\\int"],parse:qJ("Integrate"),serialize:v5t("\\int")},{kind:"expression",latexTrigger:["\\iint"],parse:qJ("Integrate",2)},{kind:"expression",latexTrigger:["\\iiint"],parse:qJ("Integrate",3)},{kind:"expression",name:"CircularIntegrate",latexTrigger:["\\oint"],parse:qJ("CircularIntegrate"),serialize:v5t("\\oint")},{kind:"expression",latexTrigger:["\\oiint"],parse:qJ("CircularIntegrate",2)},{kind:"expression",latexTrigger:["\\oiiint"],parse:qJ("CircularIntegrate",3)},{kind:"expression",name:"Series",serialize:(t,e)=>"\\operatorname{Series}"+t.wrapArguments(e)},{kind:"expression",name:"Normal",serialize:(t,e)=>"\\operatorname{Normal}"+t.wrapArguments(e)},{kind:"expression",name:"InterpolatingFunction",serialize:(t,e)=>{let i=We(e,1),n="";if(Te(i)==="List"&&bn(i)>0){let s=Kt(i),a=s[0],l=s[s.length-1],g=I=>typeof I=="number"?I:I!==null&&typeof I=="object"&&"num"in I?parseFloat(I.num):null,u=g(We(a,1)),c=g(We(l,1)),d=g(We(l,2));if(u!==null&&c!==null&&d!==null){let I=h=>t.serialize(Math.round(h*1e6)/1e6);n=`\\left[${I(u)}, ${I(c+d)}\\right]`}}let r=bn(e)>1?We(e,2):null,o=r===null?"":`\\left(${t.serialize(r)}\\right)`;return`\\operatorname{InterpolatingFunction}_{${n}}${o}`}},{kind:"expression",name:"BigO",latexTrigger:["\\mathcal","<{>","O","<}>"],parse:Z5t,serialize:(t,e)=>"O\\left("+t.serialize(We(e,1))+"\\right)"},{kind:"expression",latexTrigger:["\\operatorname","<{>","O","<}>"],parse:Z5t},{kind:"expression",latexTrigger:["\\mathrm","<{>","D","<}>"],parse:t=>w5t(t,"D_upright")},{kind:"expression",latexTrigger:["\\operatorname","<{>","D","<}>"],parse:t=>w5t(t,"D")}];
























var wmn=/^(\\left\s*)?(\[|\\lbrack(?![a-zA-Z]))/;



var Bmn=new Set(["+","-","_","^","'","!","\\prime"]);



















var Dmn=new Set(["Pi","ExponentialE","ImaginaryUnit","GoldenRatio","EulerGamma","CatalanConstant","MachineEpsilon"]);










var zmn=new Set(["Sum","Product","Limit"]);


var Kmn=/^(\\(left|bigl|Bigl|biggl|Biggl))?\(\d/;

var Emn=Xc,Jmn=100;
































var ipn=[{name:"CatalanConstant",standaloneSymbol:!0,latexTrigger:"\\operatorname{G}",serialize:"\\operatorname{G}"},{latexTrigger:"\\mathrm{G}",parse:"CatalanConstant"},{name:"GoldenRatio",standaloneSymbol:!0,latexTrigger:"\\varphi"},{name:"EulerGamma",standaloneSymbol:!0,latexTrigger:"\\gamma",serialize:"\\operatorname{EulerGamma}",parse:t=>t.resolveSymbol("gamma")===void 0?"EulerGamma":null},{name:"Degrees",latexTrigger:["\\degree"],kind:"postfix",precedence:880,parse:dCe,serialize:(t,e)=>{let i=t.options,n=We(e,1);if(i.dmsFormat||i.angleNormalization&&i.angleNormalization!=="none"){let o=Zr(n);if(o===null){let s=CL(n);s!==null&&s[1]!==0&&(o=s[0]/s[1])}if(o!==null){let s=o;return i.angleNormalization&&i.angleNormalization!=="none"&&(s=Odi(s,i.angleNormalization)),i.dmsFormat?Pdi(s):`${s}°`}}let r=si(n)||Zr(n)!==null?t.serialize(n):`(${t.serialize(n)})`;return en([r,"^{\\circ}"])}},{latexTrigger:["^","<{>","\\circ","<}>"],kind:"postfix",parse:dCe},{latexTrigger:["^","\\circ"],kind:"postfix",parse:dCe},{latexTrigger:["°"],kind:"postfix",precedence:880,parse:dCe},{latexTrigger:["\\ang"],parse:t=>{let e=t.parseGroup();return e===null?["Degrees"]:["Degrees",e]}},{name:"DMS",serialize:(t,e)=>{let i=Zr(We(e,1)),n=Zr(We(e,2)),r=Zr(We(e,3));if(i!==null){let s=n??0,a=r??0,l=`${i}°`;return(s!==0||a!==0)&&(l+=`${s}'`),a!==0&&(l+=`${a}"`),l}let o=[];for(let s of[1,2,3]){let a=We(e,s);a!==null&&o.push(t.serialize(a))}return`\\operatorname{DMS}(${o.join(", ")})`}},{latexTrigger:["\\infty"],parse:"PositiveInfinity"},{latexTrigger:["\\infin"],parse:"PositiveInfinity"},{latexTrigger:["∞"],parse:"PositiveInfinity"},{name:"PositiveInfinity",serialize:t=>t.options.positiveInfinity},{name:"NegativeInfinity",serialize:t=>t.options.negativeInfinity},{name:"ComplexInfinity",standaloneSymbol:!0,latexTrigger:["\\tilde","\\infty"],serialize:"\\tilde\\infty"},{latexTrigger:["\\tilde","<{>","\\infty","<}>"],parse:"ComplexInfinity"},{latexTrigger:"\\operatorname{Indeterminate}",parse:"Indeterminate"},{latexTrigger:"\\mathrm{Indeterminate}",parse:"Indeterminate"},{name:"Pi",standaloneSymbol:!0,kind:"symbol",latexTrigger:["\\pi"]},{kind:"symbol",latexTrigger:["π"],parse:"Pi"},{name:"ExponentialE",standaloneSymbol:!0,latexTrigger:["\\exponentialE"],parse:"ExponentialE",serialize:t=>t.options.exponentialE},{latexTrigger:"\\operatorname{e}",parse:"ExponentialE"},{latexTrigger:"\\mathrm{e}",parse:"ExponentialE"},{kind:"function",symbolTrigger:"exp",parse:(t,e)=>T5t(t,e)},{latexTrigger:"\\exp",parse:(t,e)=>T5t(t,e)},{name:"ImaginaryUnit",latexTrigger:["\\imaginaryI"],serialize:t=>t.options.imaginaryUnit},{latexTrigger:"\\operatorname{i}",parse:"ImaginaryUnit"},{latexTrigger:"\\mathrm{i}",parse:"ImaginaryUnit"},{name:"Abs",kind:"matchfix",openTrigger:"|",closeTrigger:"|",parse:(t,e)=>t._isEmptyMatchfixBody(e)?null:["Abs",e],serialize:(t,e)=>Udi(t,e)},{kind:"matchfix",openTrigger:["\\vert"],closeTrigger:["\\vert"],parse:(t,e)=>t._isEmptyMatchfixBody(e)?null:["Abs",e]},{symbolTrigger:"abs",kind:"function",parse:"Abs"},{latexTrigger:["\\abs"],kind:"function",parse:"Abs"},{name:"Count",serialize:Smn},{latexTrigger:["\\#"],kind:"expression",parse:(t,e)=>{if(!Nmn(t))return null;let i=t.parseExpression({...e,minPrec:Xa+1});return i===null||OI(i)||Qdi(i)?null:["Count",i]}},{symbolTrigger:"card",kind:"function",parse:"Count"},{symbolTrigger:"Card",kind:"function",parse:"Count"},{name:"Add",latexTrigger:["+"],kind:"infix",associativity:"any",precedence:Xc,parse:(t,e,i)=>{if(t.options.strict===!1&&t.peek==="-"){if(i.minPrec>ob)return null;t.nextToken();let r=t.parseExpression({...i,minPrec:400});return["Measurement",e,Cs(r)]}ICe(t,t.index-1);let n=t.parseExpression({...i,minPrec:Xc+1});if(n===null)return null;if(Te(n)==="Negate"){let r=We(n,1);if(Wg(r))return N5t(t,t._appendAssociativeOperand("Add",e,Vmn(r)),e,n)}return N5t(t,t._appendAssociativeOperand("Add",e,n),e,n)},serialize:Tmn},{kind:"prefix",latexTrigger:["+"],precedence:Xc,parse:(t,e)=>{if(t.options.strict===!1&&t.peek==="-"){let i=t.index-1;t.nextToken(),Uie(t,i);let n=t.parseExpression({...e,minPrec:400});return["Measurement",0,Cs(n)]}return ICe(t,t.index-1),t.parseExpression({...e,minPrec:400})}},{name:"Ceil",kind:"matchfix",openTrigger:"\\lceil",closeTrigger:"\\rceil",parse:(t,e)=>t._isEmptyMatchfixBody(e)?null:["Ceil",e],serialize:(t,e)=>bn(e)===2?`\\mathrm{ceil}${t.wrapArguments(e)}`:en(["\\lceil",t.serialize(We(e,1)),"\\rceil"])},{kind:"matchfix",openTrigger:["⌈"],closeTrigger:["⌉"],parse:(t,e)=>t._isEmptyMatchfixBody(e)?null:["Ceil",e]},{symbolTrigger:"ceil",kind:"function",parse:"Ceil"},{name:"Chop",symbolTrigger:"chop",kind:"function",parse:"Chop"},{name:"Complex",precedence:Xc-1,serialize:(t,e)=>{let i=t.options.imaginaryUnit,n=t.serialize(We(e,1)),r=oK(We(e,2));if(r?.isZero)return n;let o=r===null?pIi(We(e,2)):null,s=oK(We(e,1))?.isZero===!0,a=We(e,2),l=!(s&&a!==null&&yF(a)),g=c=>{let d=t.serialize(c);return Qmn(d)?t.wrapString(d,"normal"):d},u=o!==null?en(["-",Zr(o)===1?i:en([g(o),i])]):r?.isOne&&l?i:r?.isNegativeOne&&l?`-${i}`:en([g(We(e,2)),i]);return s?u:r?.isNegative||o!==null?en([n,u]):en([n,"+",u])}},{name:"Divide",latexTrigger:"\\frac",precedence:Cc,parse:cCe,serialize:R5t},{latexTrigger:"\\dfrac",precedence:Cc,parse:cCe},{latexTrigger:"\\tfrac",precedence:Cc,parse:cCe},{latexTrigger:"\\cfrac",precedence:Cc,parse:cCe},{name:"Binomial",latexTrigger:"\\binom",parse:_Ke,serialize:epn},{latexTrigger:"\\dbinom",parse:_Ke},{latexTrigger:"\\tbinom",parse:_Ke},{kind:"infix",latexTrigger:"\\over",associativity:"none",precedence:Cc,parse:W5t("Divide")},{kind:"infix",latexTrigger:"\\choose",associativity:"none",precedence:Cc,parse:W5t("Binomial")},{latexTrigger:["\\/"],kind:"infix",associativity:"left",precedence:Cc,parse:"Divide"},{latexTrigger:["/"],kind:"infix",associativity:"left",precedence:Cc,parse:jmn},{latexTrigger:["\\div"],kind:"infix",associativity:"left",precedence:Cc,parse:"Divide"},{latexTrigger:["÷"],kind:"infix",associativity:"left",precedence:Cc,parse:(t,e,i)=>{if(t.options.strict!==!1)return null;t.skipSpace();let n=t.index,r=t.parseExpression({...i,minPrec:Cc+1});return r!==null&&Te(r)==="InvisibleOperator"&&!Ole(We(r,1))&&!aIi(r)&&t._emitAmbiguity?.("ambiguous-denominator",n,t.index),["Divide",e,Cs(r)]}},{name:"Exp",serialize:(t,e)=>{let i=We(e,1);return si(i)||Zr(i)!==null?en([t.options.exponentialE,"^{",t.serialize(i),"}"]):en(["\\exp",t.wrap(Cs(i))])}},{name:"Factorial",latexTrigger:["!"],kind:"postfix",precedence:AL,parse:(t,e)=>t.peek==="="?null:["Factorial",e]},{name:"Factorial2",latexTrigger:["!","!"],kind:"postfix",precedence:AL},{name:"Floor",kind:"matchfix",openTrigger:"\\lfloor",closeTrigger:"\\rfloor",parse:(t,e)=>t._isEmptyMatchfixBody(e)?null:["Floor",e],serialize:(t,e)=>bn(e)===2?`\\mathrm{floor}${t.wrapArguments(e)}`:en(["\\lfloor",t.serialize(We(e,1)),"\\rfloor"])},{kind:"matchfix",openTrigger:["⌊"],closeTrigger:["⌋"],parse:(t,e)=>t._isEmptyMatchfixBody(e)?null:["Floor",e]},{symbolTrigger:"floor",kind:"function",parse:"Floor"},{latexTrigger:["\\floor"],kind:"function",parse:"Floor"},{latexTrigger:["\\Gamma"],parse:"Gamma"},{latexTrigger:["\\zeta"],kind:"function",parse:"Zeta"},{latexTrigger:["\\psi"],kind:"function",parse:t=>{if(t.resolveSymbol("psi")!==void 0||(t.skipSpace(),!t.match("^")))return null;let e=t.parseGroup();if(Te(e)!=="Delimiter"||bn(e)!==1)return null;let i=We(e,1);if(i===null||Te(i)==="Sequence")return null;t.skipSpace();let n=t.parseArguments("enclosure");return n===null||n.length!==1?null:["PolyGamma",i,n[0]]}},{latexTrigger:["\\Phi"],kind:"function",parse:t=>{if(t.resolveSymbol("Phi")!==void 0)return null;let e=t.parseArguments("enclosure");return e===null||e.length!==3?null:["LerchPhi",...e]}},{latexTrigger:["\\Beta"],kind:"function",parse:"Beta"},{latexTrigger:["\\mathrm","<{>","B","<}>"],kind:"function",parse:t=>{let e=t.parseArguments("enclosure");return e===null||e.length<2||e.length>4?null:["Beta",...e]}},{name:"LambertW",latexTrigger:["\\operatorname{W}"],kind:"function",parse:(t,e)=>lee(t,"LambertW","last",e),serialize:(t,e)=>{let i=We(e,1),n=We(e,2);return i!==null&&n!==null?"\\operatorname{W}_{"+t.serialize(n)+"}"+t.wrapArguments(["LambertW",i]):"\\operatorname{W}"+t.wrapArguments(e)}},{name:"BesselJ",latexTrigger:["\\operatorname{J}"],kind:"function",parse:(t,e)=>lee(t,"BesselJ","first",e),serialize:(t,e)=>{let i=We(e,1),n=We(e,2);return i!==null&&n!==null?"\\operatorname{J}_{"+t.serialize(i)+"}"+t.wrapArguments(["BesselJ",n]):"\\operatorname{J}"+t.wrapArguments(e)}},{name:"BesselY",latexTrigger:["\\operatorname{Y}"],kind:"function",parse:(t,e)=>lee(t,"BesselY","first",e),serialize:(t,e)=>{let i=We(e,1),n=We(e,2);return i!==null&&n!==null?"\\operatorname{Y}_{"+t.serialize(i)+"}"+t.wrapArguments(["BesselY",n]):"\\operatorname{Y}"+t.wrapArguments(e)}},{name:"BesselI",latexTrigger:["\\operatorname{I}"],kind:"function",parse:(t,e)=>lee(t,"BesselI","first",e),serialize:(t,e)=>{let i=We(e,1),n=We(e,2);return i!==null&&n!==null?"\\operatorname{I}_{"+t.serialize(i)+"}"+t.wrapArguments(["BesselI",n]):"\\operatorname{I}"+t.wrapArguments(e)}},{name:"BesselK",latexTrigger:["\\operatorname{K}"],kind:"function",parse:(t,e)=>lee(t,"BesselK","first",e),serialize:(t,e)=>{let i=We(e,1),n=We(e,2);return i!==null&&n!==null?"\\operatorname{K}_{"+t.serialize(i)+"}"+t.wrapArguments(["BesselK",n]):"\\operatorname{K}"+t.wrapArguments(e)}},{name:"PolyLog",latexTrigger:["\\operatorname{Li}"],kind:"function",parse:(t,e)=>{if(!t.match("_"))return null;let i=t.parseGroup()??t.parseToken();if(i===null)return null;let n=t.parseArguments("implicit",e);return n===null?["PolyLog",i]:["PolyLog",i,...n]},serialize:(t,e)=>{let i=We(e,1),n=We(e,2);return i!==null&&n!==null?"\\operatorname{Li}_{"+t.serialize(i)+"}"+t.wrapArguments(["PolyLog",n]):"\\operatorname{Li}"+t.wrapArguments(e)}},{name:"LogIntegral",latexTrigger:["\\operatorname{li}"],kind:"function",serialize:(t,e)=>"\\operatorname{li}"+t.wrapArguments(e)},{name:"AiryAi",latexTrigger:["\\operatorname{Ai}"],kind:"function",serialize:(t,e)=>"\\operatorname{Ai}"+t.wrapArguments(e)},{name:"AiryBi",latexTrigger:["\\operatorname{Bi}"],kind:"function",serialize:(t,e)=>"\\operatorname{Bi}"+t.wrapArguments(e)},{name:"AiryAiPrime",kind:"function",serialize:(t,e)=>"\\operatorname{Ai}'"+t.wrapArguments(e)},{name:"AiryBiPrime",kind:"function",serialize:(t,e)=>"\\operatorname{Bi}'"+t.wrapArguments(e)},{name:"GCD",latexTrigger:["\\gcd"],kind:"function"},{symbolTrigger:"gcd",kind:"function",parse:"GCD"},{symbolTrigger:"GCD",kind:"function",parse:"GCD"},{name:"Half",serialize:"\\frac12"},{name:"Lg",standaloneSymbol:!0,latexTrigger:["\\lg"],serialize:(t,e)=>si(e)!==null?"\\lg":"\\log_{10}"+t.wrapArguments(e),parse:(t,e)=>z5t(t,e)},{kind:"function",symbolTrigger:"lg",parse:(t,e)=>z5t(t,e)},{name:"Lb",standaloneSymbol:!0,latexTrigger:"\\lb",parse:(t,e)=>K5t(t,e),serialize:(t,e)=>si(e)!==null?"\\lb":en(["\\log_{2}",t.wrap(We(e,1))])},{kind:"function",symbolTrigger:"lb",parse:(t,e)=>K5t(t,e)},{name:"Log2",kind:"function",serialize:(t,e)=>bn(e)===1?en(["\\log_{2}",t.wrap(We(e,1))]):t.serializeFunction(e)},{name:"Log10",kind:"function",serialize:(t,e)=>bn(e)===1?en(["\\log_{10}",t.wrap(We(e,1))]):t.serializeFunction(e)},{name:"Ln",standaloneSymbol:!0,latexTrigger:["\\ln"],parse:(t,e)=>mCe("Ln",t,e),serialize:(t,e)=>si(e)!==null?"\\ln":"\\ln"+t.wrapArguments(e)},{kind:"function",symbolTrigger:"ln",parse:(t,e)=>mCe("Ln",t,e)},{name:"Log",standaloneSymbol:!0,latexTrigger:["\\log"],parse:(t,e)=>mCe("Log",t,e),serialize:(t,e)=>{if(si(e)!==null)return"\\log";let[i,n]=Kt(e);return n===void 0?"\\log"+t.wrapArguments(e):en(["\\log_{",t.serialize(n),"}",t.wrap(i)])}},{kind:"function",symbolTrigger:"log",parse:(t,e)=>mCe("Log",t,e)},{name:"LCM",kind:"function",serialize:(t,e)=>"\\operatorname{lcm}"+t.wrapArguments(e)},{latexTrigger:["\\lcm"],kind:"function",parse:"LCM"},{symbolTrigger:"lcm",kind:"function",parse:"LCM"},{symbolTrigger:"LCM",kind:"function",parse:"LCM"},{symbolTrigger:"max",kind:"function",parse:"Max",arguments:"implicit"},{symbolTrigger:"min",kind:"function",parse:"Min",arguments:"implicit"},{name:"Max",latexTrigger:"\\max",kind:"function",arguments:"implicit",serialize:hCe("\\max")},{name:"Min",latexTrigger:"\\min",kind:"function",arguments:"implicit",serialize:hCe("\\min")},{name:"Supremum",latexTrigger:"\\sup",kind:"function",arguments:"implicit",serialize:hCe("\\sup")},{name:"Infimum",latexTrigger:"\\inf",kind:"function",arguments:"implicit",serialize:hCe("\\inf")},{latexTrigger:"\\max",kind:"function",parse:t_("Max")},{latexTrigger:"\\min",kind:"function",parse:t_("Min")},{latexTrigger:"\\sup",kind:"function",parse:t_("Supremum")},{latexTrigger:"\\inf",kind:"function",parse:t_("Infimum")},{symbolTrigger:"max",kind:"function",parse:t_("Max")},{symbolTrigger:"min",kind:"function",parse:t_("Min")},{name:"Limit",latexTrigger:"\\lim",kind:"expression",parse:t=>{let e=t._diagnosticsCheckpoint();if(!t.match("_"))return null;let i=t.index,n=t.parseGroup(),r=t.index;if(Te(n)!=="To")return null;let o=t.parseExpression({minPrec:Xa,condition:u=>JYe(u.peek)});if(!o)return null;let s=t.binderSymbol(We(n,1))??si(We(n,1));s&&t._pruneUndeclared([s],e,r,[[i,r]]);let[a,l]=fIi(We(n,2)),g=s!==null&&si(We(n,1))===null?["Function",t.rebindSubscripts(o,new Set([s]))??o,s]:["Function",o,We(n,1)];return l===void 0?["Limit",g,a]:["Limit",g,a,l]},serialize:(t,e)=>{let i=We(e,1);if(Te(i)!=="Function")return t.serializeFunction(e);let n=We(i,2),r=We(e,2),o=Zr(We(e,3)),s=o===1?"^{+}":o===-1?"^{-}":"";return en(["\\lim_{",t.serialize(n),"\\to",t.serialize(r)+s,"}",t.serialize(We(i,1))])}},{name:"MinusPlus",latexTrigger:["\\mp"],kind:"infix",associativity:"any",precedence:ob},{latexTrigger:["∓"],kind:"infix",associativity:"any",precedence:ob,parse:"MinusPlus"},{latexTrigger:["\\mp"],kind:"prefix",precedence:ob,parse:(t,e)=>OKe(t,e)},{latexTrigger:["∓"],kind:"prefix",precedence:ob,parse:(t,e)=>OKe(t,e)},{name:"Multiply",latexTrigger:["\\times"],kind:"infix",associativity:"any",precedence:Xa,serialize:oIi},{latexTrigger:["\\cdot"],kind:"infix",associativity:"any",precedence:Xa,parse:(t,e,i)=>{let n=t.parseExpression({...i,minPrec:Xa+2});return n===null?null:S5t(t,e,n)}},{latexTrigger:["×"],kind:"infix",associativity:"any",precedence:Xa,parse:"Multiply"},{latexTrigger:["·"],kind:"infix",associativity:"any",precedence:Xa,parse:"Multiply"},{name:"CirclePlus",latexTrigger:["\\oplus"],kind:"infix",associativity:"any",precedence:Xc},{latexTrigger:["⊕"],kind:"infix",associativity:"any",precedence:Xc,parse:"CirclePlus"},{name:"CircleMinus",latexTrigger:["\\ominus"],kind:"infix",precedence:Xc},{latexTrigger:["⊖"],kind:"infix",precedence:Xc,parse:"CircleMinus"},{name:"CircleTimes",latexTrigger:["\\otimes"],kind:"infix",associativity:"any",precedence:Xa},{latexTrigger:["⊗"],kind:"infix",associativity:"any",precedence:Xa,parse:"CircleTimes"},{name:"CircleDot",latexTrigger:["\\odot"],kind:"infix",associativity:"any",precedence:Xa},{latexTrigger:["⊙"],kind:"infix",associativity:"any",precedence:Xa,parse:"CircleDot"},{name:"CircledAst",latexTrigger:["\\circledast"],kind:"infix",associativity:"any",precedence:Xa},{latexTrigger:["⊛"],kind:"infix",associativity:"any",precedence:Xa,parse:"CircledAst"},{name:"Star",latexTrigger:["\\star"],kind:"infix",associativity:"any",precedence:Xa},{latexTrigger:["⋆"],kind:"infix",associativity:"any",precedence:Xa,parse:"Star"},{latexTrigger:["⋅"],kind:"infix",associativity:"any",precedence:Xa,parse:"Multiply"},{latexTrigger:["*"],kind:"infix",associativity:"any",precedence:Xa,parse:(t,e,i)=>{let n=t.parseExpression({...i,minPrec:Xa+2});return n===null?["Multiply",e,DYe]:S5t(t,e,n)}},{name:"Mod",latexTrigger:"\\bmod",kind:"infix",precedence:Cc,serialize:(t,e)=>{if(bn(e)!==2)return t.serializeFunction(e);let i=!!t.options.invisibleMultiply,n=a=>{if(Te(a)!=="Multiply")return t.wrap(a,Xa);let l=t.serialize(a),g=()=>t.wrapString(l,t.options.applyFunctionStyle(a,t.level));if($mn(l))return g();if(i){let[,u]=cIt(a,t);if(!(t.options.prettify===!0&&u.length>0&&!(u.length===1&&u[0]===1)))return g()}return l},r=We(e,1),o=Te(r)==="Mod"?t.wrap(r,Cc+1):n(r),s=n(We(e,2));return en([o,"\\bmod",s])}},{latexTrigger:"\\mod",kind:"infix",precedence:Cc,parse:"Mod"},{latexTrigger:"\\operatorname{mod}",kind:"function",parse:"Mod"},{latexTrigger:["\\mod"],kind:"function",parse:"Mod"},{latexTrigger:"\\pmod",kind:"prefix",precedence:vo,parse:t=>{let e=t.parseGroup()??t.parseToken();return["Mod",t.error("missing",t.index),Cs(e)]}},{name:"Congruent",serialize:(t,e)=>{let i=t.serialize(We(e,1)),n=t.serialize(We(e,2));if(We(e,3)===null)return en([i,"\\equiv",n]);let r=t.serialize(We(e,3));return en([i,"\\equiv",n,"\\pmod{",r,"}"])}},{name:"Negate",latexTrigger:["-"],kind:"prefix",precedence:$j+1,parse:(t,e)=>{if(t.options.strict===!1&&t.peek==="+"){let n=t.index-1;return t.nextToken(),OKe(t,e,n)}ICe(t,t.index-1),t.skipVisualSpace();let i=t.parseExpression({...e,minPrec:$j+3});return i===null?null:["Negate",i]},serialize:(t,e)=>{let i=We(e,1);if(i===null)return"";if(Te(i)==="Divide"||Te(i)==="Rational"){let n=t.serialize(i);return n.startsWith("-")?"-"+t.wrapString(n,"normal"):"-"+n}return"-"+t.wrap(i,$j+1)}},{kind:"matchfix",openTrigger:"||",closeTrigger:"||",parse:(t,e)=>t._isEmptyMatchfixBody(e)?null:["Norm",e]},{name:"Norm",kind:"matchfix",openTrigger:["\\left","\\Vert"],closeTrigger:["\\right","\\Vert"],parse:(t,e)=>t._isEmptyMatchfixBody(e)?null:["Norm",e],serialize:(t,e)=>{let i=We(e,1),n=Mmn(t,We(e,2));if(Te(i)==="Matrix"){let r=We(i,1),o=We(i,2),s=o?["Matrix",r,{str:"‖‖"},o]:["Matrix",r,{str:"‖‖"}];return t.serialize(s)+n}return`\\left\\Vert ${t.serialize(i)}\\right\\Vert${n}`}},{name:"Measurement",latexTrigger:["\\pm"],kind:"infix",associativity:"any",precedence:ob,serialize:Fmn},{latexTrigger:["\\pm"],kind:"prefix",precedence:ob,parse:(t,e)=>{Uie(t,t.index-1);let i=t.parseExpression({...e,minPrec:400});return["Measurement",0,Cs(i)]}},{latexTrigger:["\\plusmn"],kind:"infix",associativity:"any",precedence:ob,parse:(t,e,i)=>{let n=t.parseExpression({...i,minPrec:400});return["Measurement",e,Cs(n)]}},{latexTrigger:["\\plusmn"],kind:"prefix",precedence:ob,parse:(t,e)=>{Uie(t,t.index-1);let i=t.parseExpression({...e,minPrec:400});return["Measurement",0,Cs(i)]}},{latexTrigger:["±"],kind:"infix",associativity:"any",precedence:ob,parse:(t,e,i)=>{let n=t.parseExpression({...i,minPrec:400});return["Measurement",e,Cs(n)]}},{latexTrigger:["±"],kind:"prefix",precedence:ob,parse:(t,e)=>{Uie(t,t.index-1);let i=t.parseExpression({...e,minPrec:400});return["Measurement",0,Cs(i)]}},{name:"Power",latexTrigger:["^"],kind:"infix",serialize:jKe},{latexTrigger:"\\prod",precedence:Xa,name:"Product",parse:F5t("Product",Xa),serialize:H5t("\\prod")},{latexTrigger:["*","*"],kind:"infix",associativity:"right",precedence:$j,parse:(t,e,i)=>{if(t.options.strict!==!1)return null;let n=t.parseExpression({...i,minPrec:$j});return n===null?null:["Power",e,n]}},{name:"Rational",precedence:Cc,serialize:(t,e)=>e&&bn(e)===1?"\\operatorname{Rational}"+t.wrapArguments(e):R5t(t,e)},{name:"Reduce",serialize:(t,e)=>{let i=We(e,1);if(!i)return"";let n=We(e,2),r=We(e,3);return r===null&&si(n)==="Add"?`\\sum ${t.serialize(i)}`:r===null&&si(n)==="Multiply"?`\\prod ${t.serialize(i)}`:`\\operatorname{Reduce}\\left(${t.serialize(i)}, ${t.serialize(We(e,2))}${r!==null?", "+t.serialize(r):""}\\right)`}},{name:"Root",serialize:jKe},{name:"Round",symbolTrigger:"round",kind:"function"},{name:"Square",precedence:720,serialize:(t,e)=>{let i=t.wrapPowerBase(We(e,1)),n=i.startsWith("-")?t.wrapString(i,"normal"):i;return EYe(n)?`{${n}}^2`:n+"^2"}},{latexTrigger:["\\sum"],precedence:Xc,name:"Sum",parse:F5t("Sum",Xa),serialize:H5t("\\sum")},{name:"Heaviside",symbolTrigger:"Heaviside",kind:"function"},{name:"Sign",symbolTrigger:"sgn",kind:"function"},{symbolTrigger:"sign",kind:"function",parse:"Sign"},{latexTrigger:["\\sign"],kind:"function",parse:"Sign"},{name:"Sqrt",latexTrigger:["\\sqrt"],parse:qdi,serialize:jKe},{latexTrigger:["√"],parse:Rmn},{latexTrigger:["½"],parse:()=>["Rational",1,2]},{latexTrigger:["⅓"],parse:()=>["Rational",1,3]},{latexTrigger:["¼"],parse:()=>["Rational",1,4]},{latexTrigger:["¾"],parse:()=>["Rational",3,4]},{latexTrigger:["⅔"],parse:()=>["Rational",2,3]},{name:"Subtract",latexTrigger:["-"],kind:"infix",associativity:"left",precedence:Xc+2,parse:(t,e,i)=>{if(t.options.strict===!1&&t.peek==="+"){if(i.minPrec>ob)return null;let r=t.index-1;t.nextToken(),t._emitAmbiguity?.("ambiguous-sign",r,t.index,{signs:"-+"});let o=t.parseExpression({...i,minPrec:ob+1});return o===null?null:["MinusPlus",e,o]}ICe(t,t.index-1);let n=t.parseExpression({...i,minPrec:Xc+3});return n===null?null:["Subtract",e,n]},serialize:(t,e)=>{let i=We(e,1),n=Zr(i),r=Wg(i)&&n!==null&&n<0?t.serialize(i):aP(t,i,Xc+2),o=aP(t,We(e,2),Xc+3);return o.startsWith("-")&&(o=t.wrapString(o,"normal")),en([r,"-",o])}},{name:"Distance",latexTrigger:["\\operatorname{distance}"],kind:"function",serialize:(t,e)=>"\\operatorname{distance}"+t.wrapArguments(e)}];



var npn=new Set(["Add","Subtract","Negate","Multiply","InvisibleOperator","Divide","Rational","Power","Square","Sqrt","Root","Exp","Delimiter"]);







var opn=new Set(["Tuple","Triple","Pair","Single","Limits","Element"]);












var upn=new Set(["Max","Min","Supremum","Infimum"]);









var dpn=new Set(["Add","Subtract","Negate","Multiply","InvisibleOperator","Divide"]);
var Ipn=["pt","em","mu","ex","mm","cm","in","bp","sp","dd","cc","pc","nc","nd"];









var mpn=[{name:"Overscript",latexTrigger:["\\overset"],kind:"infix",precedence:700},{name:"Underscript",latexTrigger:["\\underset"],kind:"infix",precedence:700},{name:"Ring",latexTrigger:["\\circ"],kind:"infix",precedence:265},{name:"StringJoin",latexTrigger:["\\lt","\\gt"],kind:"infix",precedence:780},{name:"Starstar",latexTrigger:["\\star","\\star"],kind:"infix",precedence:780},{name:"PartialDerivative",latexTrigger:["\\partial"],kind:"prefix",parse:(t,e)=>{let i=!1,n="Nothing",r="Nothing";for(;!i;)t.skipSpace(),t.match("_")?r=t.parseGroup()??t.parseToken():t.match("^")?n=t.parseGroup()??t.parseToken():i=!0;if(r===null||n===null)return null;let o=h=>t.binderSymbol(h)??h,s=()=>{let h=t.parseGroup();if(h!==null)return h;let m=t.parseSymbol();if(typeof m!="string")return m;let p=t.index;if((t._takeDeclinedSubscriptJoin?.(m)??null)===null)return m;t.index=p;let f=t.parsePostfixOperator(m);return f!==null?f:(t.index=p,m)};if(r!=="Nothing"){let h=(S9(r)??[r]).map(o);t.skipSpace();let m=t.parseGroup();if(m!==null){if(!OI(m)){let C=t.parseArguments();C&&(m=[m,...C])}}else t.atTerminator({minPrec:0,condition:sIi(e)})?m="Nothing":m=S8e(t,e);let p=new Set(h.filter(C=>typeof C=="string"));m=t.rebindSubscripts(m,p)??m;let f=h.length===1&&n!=="Nothing"?sP(h[0],n):[...h];return["D",m,...f]}let a=[],l=[],g=()=>{t.skipSpace();let h=null;t.match("^")&&(h=t.parseGroup()??t.parseToken(),t.skipSpace());let m=s()??"Nothing",p=m;h===null&&(Te(m)==="Power"?(h=We(m,2),m=We(m,1)??m):t.match("^")&&(h=t.parseGroup()??t.parseToken(),h!==null&&(p=["Power",m,h]))),l.push({v:m,order:h,written:p})},u=()=>l.flatMap(({v:h,order:m})=>m===null?[h]:sP(h,m)),c=()=>{let h=t.index;return t.skipSpace(),t.skipVisualSpace(),t.match("\\partial")?!0:(t.index=h,!1)};if(n!=="Nothing"){let h=t.index;t.skipSpace();let m=s();if(m===null||!c())return t.index=h,["PartialDerivative","Nothing",n];a.push(...sP(m,n));do g();while(c());a.push(...u())}else{for(g();c();)g();l.length===1?a.push(l[0].written):a.push(...u())}let d=n==="Nothing"?[]:[n],I=a.filter(h=>h!=="Nothing");return I.length===0?["PartialDerivative",...d]:I.length===1?["PartialDerivative",I[0],...d]:["PartialDerivative",["List",...I],...d]},precedence:740},{name:"OverBar",serialize:fIt("\\overline")},UA("UnderBar","\\underline"),UA("OverVector","\\vec"),UA("OverTilde","\\tilde"),UA("OverHat","\\hat"),UA("OverRightArrow","\\overrightarrow"),UA("OverLeftArrow","\\overleftarrow"),UA("OverRightDoubleArrow","\\Overrightarrow"),UA("OverLeftHarpoon","\\overleftharpoon"),UA("OverRightHarpoon","\\overrightharpoon"),UA("OverLeftRightArrow","\\overleftrightarrow"),UA("OverBrace","\\overbrace"),UA("UnderBrace","\\underbrace"),UA("OverLineSegment","\\overlinesegment"),UA("OverGroup","\\overgroup"),{latexTrigger:["\\textcolor"],parse:t=>{let e=t.index,i=t.parseStringGroup(),n=t.parseGroup();return i!==null?n!==null?["Annotated",n,{dict:{color:i}}]:"Nothing":(t.index=e,"Nothing")}},{latexTrigger:["\\colorbox"],parse:t=>{let e=t.index,i=t.parseStringGroup(),n=t.parseGroup();return i!==null?n!==null?["Annotated",n,{dict:{backgroundColor:i}}]:"Nothing":(t.index=e,"Nothing")}},{latexTrigger:["\\boxed"],parse:t=>{let e=t.parseGroup();return e!==null?["Annotated",e,{dict:{border:!0}}]:"Nothing"}},...["\\cancel","\\bcancel","\\xcancel"].map(t=>({latexTrigger:[t],parse:e=>e.parseGroup()??"Nothing"})),{latexTrigger:["\\cancelto"],parse:t=>{let e=t.parseGroup();return t.parseGroup(),e??"Nothing"}},{latexTrigger:["\\textbf"],parse:t=>rm(t,{fontWeight:"bold"})},{latexTrigger:["\\textit"],parse:t=>rm(t,{fontStyle:"italic"})},{latexTrigger:["\\emph"],parse:t=>rm(t,{fontStyle:"italic"})},{latexTrigger:["\\textup"],parse:t=>rm(t,{fontStyle:"normal"})},{latexTrigger:["\\texttt"],parse:t=>rm(t,{fontFamily:"monospace"})},{latexTrigger:["\\textsf"],parse:t=>rm(t,{fontFamily:"sans-serif"})},{latexTrigger:["\\textrm"],parse:t=>rm(t)},{latexTrigger:["\\mbox"],parse:t=>rm(t)},{latexTrigger:["\\displaystyle"],parse:Kh(bf(pCe("normal")))},{latexTrigger:["\\textstyle"],parse:Kh(bf(pCe("compact")))},{latexTrigger:["\\scriptstyle"],parse:Kh(bf(pCe("script")))},{latexTrigger:["\\scriptscriptstyle"],parse:Kh(bf(pCe("scriptscript")))},{latexTrigger:["\\color"],parse:Kh(bf((t,e)=>{let i=t.parseStringGroup();if(i!==null){let n=t.parseExpression(e);if(n!==null&&!OI(n))return["Annotated",n,{dict:{color:i}}]}return"Nothing"}))},{latexTrigger:["\\tiny"],parse:Kh(bf(jN(1)))},{latexTrigger:["\\scriptsize"],parse:Kh(bf(jN(2)))},{latexTrigger:["\\footnotesize"],parse:Kh(bf(jN(3)))},{latexTrigger:["\\small"],parse:Kh(bf(jN(4)))},{latexTrigger:["\\normalsize"],parse:Kh(bf(jN(5)))},{latexTrigger:["\\large"],parse:Kh(bf(jN(6)))},{latexTrigger:["\\Large"],parse:Kh(bf(jN(7)))},{latexTrigger:["\\LARGE"],parse:Kh(bf(jN(8)))},{latexTrigger:["\\huge"],parse:Kh(bf(jN(9)))},{latexTrigger:["\\Huge"],parse:Kh(bf(jN(10)))},{name:"Annotated",serialize:(t,e)=>{let i=t.serialize(We(e,1)),n=jui(We(e,2));if(n==null)return i;let r=I=>{let h=n.dict[I];if(typeof h=="string")return lo(h)??h},o=r("mathStyle"),s=r("fontFamily"),a=r("fontWeight"),l=r("fontStyle"),g=r("color"),u=r("backgroundColor"),c=lo(We(e,1));c!==null&&(s==="monospace"||s==="sans-serif"||a==="bold"||l==="italic"||l==="normal")&&(i=c),o==="normal"?i=en(["{\\displaystyle",i,"}"]):o==="compact"?i=en(["{\\textstyle",i,"}"]):o==="script"?i=en(["{\\scriptstyle",i,"}"]):o==="scriptscript"&&(i=en(["{\\scriptscriptstyle",i,"}"]));let d=n.dict.size;return d!==null&&d>=1&&d<=10&&(i=en(["{",{1:"\\tiny",2:"\\scriptsize",3:"\\footnotesize",4:"\\small",5:"\\normalsize",6:"\\large",7:"\\Large",8:"\\LARGE",9:"\\huge",10:"\\Huge"}[d],i,"}"])),s==="monospace"?i=en(["\\texttt{",i,"}"]):s==="sans-serif"&&(i=en(["\\textsf{",i,"}"])),a==="bold"&&(i=en(["\\textbf{",i,"}"])),l==="italic"?i=en(["\\textit{",i,"}"]):l==="normal"&&(i=en(["\\textup{",i,"}"])),g&&(i=en(["\\textcolor{",g,"}{",i,"}"])),u&&(i=en(["\\colorbox{",u,"}{",i,"}"])),(n.dict.border===!0||n.dict.border==="True")&&(i=en(["\\boxed{",i,"}"])),i}},{latexTrigger:["\\!"],parse:()=>["HorizontalSpacing",-3]},{latexTrigger:["\\ "],parse:()=>["HorizontalSpacing",6]},{latexTrigger:["\\:"],parse:()=>["HorizontalSpacing",4]},{latexTrigger:["\\enskip"],parse:()=>["HorizontalSpacing",9]},{latexTrigger:["\\quad"],parse:()=>["HorizontalSpacing",18]},{latexTrigger:["\\qquad"],parse:()=>["HorizontalSpacing",36]},{latexTrigger:["\\,"],parse:()=>["HorizontalSpacing",3]},{latexTrigger:["\\;"],parse:()=>["HorizontalSpacing",5]},{latexTrigger:["\\enspace"],parse:()=>["HorizontalSpacing",9]},{latexTrigger:["\\hspace"],parse:t=>(t.peek==="*"&&t.nextToken(),t.parseStringGroup(),["HorizontalSpacing",0])},{latexTrigger:["\\rule"],parse:OIn(t=>(t.parseStringGroup(!0),t.parseStringGroup(),t.parseStringGroup(),["HorizontalSpacing",0]))},{latexTrigger:["\\hskip"],parse:t=>(L5t(t),["HorizontalSpacing",0])},{latexTrigger:["\\kern"],parse:t=>(L5t(t),["HorizontalSpacing",0])},{latexTrigger:["\\phantom"],parse:Kh(t=>(t.parseGroup(),"Nothing"))},{latexTrigger:["\\vphantom"],parse:Kh(t=>(t.parseGroup(),"Nothing"))},{latexTrigger:["\\hphantom"],parse:Kh(t=>(t.parseGroup(),"Nothing"))},{latexTrigger:["\\placeholder"],parse:bf(t=>(t.parseStringGroup(!0),t.parseGroup()??"Nothing"))},{latexTrigger:["\\smash"],parse:bf(t=>(t.parseStringGroup(!0),t.parseGroup()??"Nothing"))},{latexTrigger:["\\strut"],parse:Kh(t=>"Nothing")},{latexTrigger:["\\mathstrut"],parse:Kh(t=>"Nothing")},{name:"HorizontalSpacing",serialize:(t,e)=>{if(We(e,2)!==null){let n=lo(We(e,2)),r=t.serialize(We(e,1));return n==="bin"?`\\mathbin{${r}}`:n==="op"?`\\mathop{${r}}`:n==="rel"?`\\mathrel{${r}}`:n==="ord"?`\\mathord{${r}}`:n==="open"?`\\mathopen{${r}}`:n==="close"?`\\mathclose{${r}}`:n==="punct"?`\\mathpunct{${r}}`:n==="inner"?`\\mathinner{${r}}`:r}let i=Zr(We(e,1));return i===null?"":{"-3":"\\!",6:"\\ ",3:"\\,",4:"\\:",5:"\\;",9:"\\enspace",18:"\\quad",36:"\\qquad"}[i]??""}},{latexTrigger:"\\operatorname{count}",kind:"function",parse:"Length"},{latexTrigger:"\\operatorname{length}",kind:"function",parse:"Length"},{latexTrigger:"\\operatorname{nCr}",kind:"function",parse:"Choose"},{latexTrigger:"\\operatorname{nPr}",parse:t=>{let e=t.parseArguments("enclosure");return!e||e.length!==2?null:["Multiply",["Choose",e[0],e[1]],["Factorial",e[1]]]}},{latexTrigger:"\\operatorname{random}",kind:"function",parse:"Random"},{latexTrigger:"\\operatorname{shuffle}",kind:"function",parse:"RandomShuffle"},{latexTrigger:"\\operatorname{repeat}",kind:"function",parse:"Repeat"},{latexTrigger:"\\operatorname{join}",kind:"function",parse:"Join"},{latexTrigger:"\\operatorname{range}",kind:"function",parse:"Range"},{latexTrigger:"\\operatorname{unique}",kind:"function",parse:"Unique"},{latexTrigger:"\\operatorname{sort}",kind:"function",parse:"Sort"},{latexTrigger:"\\operatorname{reverse}",kind:"function",parse:"Reverse"},{latexTrigger:"\\operatorname{total}",kind:"function",parse:"Sum"},{latexTrigger:"\\operatorname{histogram}",kind:"function",parse:"Histogram"},{latexTrigger:"\\operatorname{pdf}",kind:"function",parse:"PDF"},{latexTrigger:"\\operatorname{cdf}",kind:"function",parse:"CDF"},{name:"Triangle",latexTrigger:["\\operatorname{triangle}"],kind:"function",serialize:(t,e)=>"\\operatorname{triangle}"+t.wrapArguments(e)},{name:"PointList",latexTrigger:["\\operatorname{PointList}"],kind:"function",serialize:(t,e)=>t.options.readsBackAsPointList?.(Kt(e))===!0?t.wrapArguments(e):"\\operatorname{PointList}"+t.wrapArguments(e)},{name:"Angle",latexTrigger:["\\angle"],kind:"prefix",precedence:vo,parse:qY("Angle"),serialize:E5t("\\angle")},{latexTrigger:["\\varangle"],kind:"prefix",precedence:vo,parse:qY("Angle")},{latexTrigger:["\\measuredangle"],kind:"prefix",precedence:vo,parse:qY("Angle")},{latexTrigger:["\\Varangle"],kind:"prefix",precedence:vo,parse:qY("Angle")},{latexTrigger:["∠"],kind:"prefix",precedence:vo,parse:qY("Angle")},{latexTrigger:["∡"],kind:"prefix",precedence:vo,parse:qY("Angle")},{latexTrigger:["\\triangle"],kind:"prefix",precedence:vo,parse:qY("Triangle")},{name:"Quadrilateral",latexTrigger:["\\square"],kind:"prefix",precedence:vo,parse:qY("Quadrilateral",n$),serialize:E5t("\\square")},{name:"Perpendicular",latexTrigger:["\\perp"],kind:"infix",precedence:vo},{name:"Parallel",latexTrigger:["\\parallel"],kind:"infix",precedence:vo},{name:"Arc",latexTrigger:["\\widehat"],parse:J5t("Arc"),serialize:_5t("\\widehat")},{name:"OverParen",latexTrigger:["\\overparen"],parse:J5t("OverParen"),serialize:_5t("\\overparen")}];
var j5t=t=>/[1-9]/.test(t),ppn=[{name:"Real",kind:"function",latexTrigger:["\\Re"],arguments:"implicit"},{name:"Imaginary",kind:"function",latexTrigger:["\\Im"],arguments:"implicit"},{name:"Argument",kind:"function",latexTrigger:["\\arg"],arguments:"implicit"},{symbolTrigger:"arg",kind:"function",parse:"Argument",arguments:"implicit"},{symbolTrigger:"real",kind:"function",parse:"Real",arguments:"implicit"},{symbolTrigger:"imag",kind:"function",parse:"Imaginary",arguments:"implicit"},{name:"Conjugate",latexTrigger:["\\overline"],parse:t=>{let e=t.parseGroup();if(e===null)return["Conjugate"];if(fCe(e)!==null){let i=t.index;if(t.skipSpace(),t.match("_")){t.skipSpace();let n=t.parseGroup()??t.parseToken(),r=fCe(n);if(r!==null&&j5t(r))return["ResidueClass",e,n]}t.index=i}return["Conjugate",e]},serialize:fIt("\\overline")},{name:"ResidueClass",serialize:(t,e)=>{let i=fCe(We(e,1)),n=fCe(We(e,2));return bn(e)!==2||i===null||n===null||!j5t(n)?t.serializeFunction(e):`\\overline{${i}}_{${n}}`}},{symbolTrigger:"conj",kind:"function",parse:"Conjugate",arguments:"implicit"}],fpn=new Set(["Integers","RationalNumbers","RealNumbers","ComplexNumbers","NonNegativeIntegers","AlgebraicNumbers","TranscendentalNumbers","ImaginaryNumbers","ExtendedRealNumbers","ExtendedIntegers","ExtendedRationalNumbers","ExtendedComplexNumbers"]),O5t={Integers:"PositiveIntegers",NonNegativeIntegers:"PositiveIntegers",RealNumbers:"PositiveNumbers",ComplexNumbers:"UpperHalfPlane"},Cpn=[{name:"Matrix",serialize:(t,e)=>{let i=Kt(We(e,1));return PKe(t,i,lo(We(e,2)),lo(We(e,3)))}},{name:"Vector",serialize:(t,e)=>{let i=Kt(e);return PKe(t,i.map(n=>["List",n]),lo(We(e,2)),lo(We(e,3)))}},{kind:"environment",symbolTrigger:"pmatrix",parse:t=>{let e=yW(t),[i,n]=bW(t);return e?[i,n,{str:"()"},{str:e}]:[i,n]}},{kind:"environment",symbolTrigger:"bmatrix",parse:t=>{let e=yW(t),[i,n]=bW(t);return e?[i,n,{str:"[]"},{str:e}]:[i,n,{str:"[]"}]}},{kind:"environment",symbolTrigger:"Bmatrix",parse:t=>{let e=yW(t),[i,n]=bW(t);return e?[i,n,{str:"{}"},{str:e}]:[i,n,{str:"{}"}]}},{kind:"environment",symbolTrigger:"vmatrix",parse:t=>{let e=yW(t),[i,n]=bW(t);return e?["Determinant",[i,n,{str:e}]]:["Determinant",[i,n]]}},{kind:"environment",symbolTrigger:"Vmatrix",parse:t=>{let e=yW(t),[i,n]=bW(t);return e?["Norm",[i,n,{str:e}]]:["Norm",[i,n]]}},{kind:"environment",symbolTrigger:"smallmatrix",parse:t=>{let e=yW(t),[i,n]=bW(t);return e?[i,n,{str:"()"},{str:e}]:[i,n]}},{kind:"environment",symbolTrigger:"array",parse:t=>{let e=yW(t,!1),[i,n]=bW(t);return e?[i,n,{str:".."},{str:e}]:[i,n,{str:".."}]}},{kind:"environment",symbolTrigger:"matrix",parse:t=>{let e=yW(t),[i,n]=bW(t);return e?[i,n,{str:".."},{str:e}]:[i,n,{str:".."}]}},{kind:"environment",symbolTrigger:"matrix*",parse:t=>{let e=yW(t),[i,n]=bW(t);return e?[i,n,{str:".."},{str:e}]:[i,n,{str:".."}]}},{name:"ConjugateTranspose",kind:"postfix",latexTrigger:["^","\\star"]},{kind:"postfix",latexTrigger:["^","\\H"],parse:"ConjugateTranspose"},{kind:"postfix",latexTrigger:["^","\\dagger"],parse:(t,e)=>["ConjugateTranspose",e]},{kind:"postfix",latexTrigger:["^","\\ast"],parse:(t,e)=>["ConjugateTranspose",e]},{kind:"postfix",latexTrigger:["^","\\top"],parse:(t,e)=>["Transpose",e]},{kind:"postfix",latexTrigger:["^","\\intercal"],parse:(t,e)=>["Transpose",e]},{name:"Transpose",kind:"postfix",latexTrigger:["^","T"],serialize:(t,e)=>bn(e)===1?en([t.wrap(We(e,1),1e4),"^T"]):"\\operatorname{Transpose}"+t.wrapArguments(e)},{name:"PseudoInverse",kind:"postfix",latexTrigger:["^","+"],parse:(t,e)=>{let i=t._parseLenientSignedExponent?.(e,"+")??null;if(i!==null)return i;if(typeof e=="string"){if(Object.hasOwn(O5t,e))return O5t[e];if(fpn.has(e))return null}return["PseudoInverse",e]}},{name:"Inverse",serialize:(t,e)=>t.serialize(We(e,1))+"^{-1}"},{name:"Trace",kind:"function",latexTrigger:"\\tr",arguments:"implicit",serialize:(t,e)=>i_(t,e,"\\tr")},{symbolTrigger:"tr",kind:"function",parse:"Trace",arguments:"implicit"},{name:"Kernel",kind:"function",latexTrigger:"\\ker",arguments:"implicit",serialize:(t,e)=>i_(t,e,"\\ker")},{symbolTrigger:"ker",kind:"function",parse:"Kernel",arguments:"implicit"},{name:"Dimension",kind:"function",latexTrigger:"\\dim",arguments:"implicit",serialize:(t,e)=>i_(t,e,"\\dim")},{symbolTrigger:"dim",kind:"function",parse:"Dimension",arguments:"implicit"},{name:"Degree",kind:"function",latexTrigger:"\\deg",arguments:"implicit",serialize:(t,e)=>i_(t,e,"\\deg")},{symbolTrigger:"deg",kind:"function",parse:"Degree",arguments:"implicit"},{name:"Hom",kind:"function",latexTrigger:"\\hom",arguments:"implicit",serialize:(t,e)=>i_(t,e,"\\hom")},{symbolTrigger:"hom",kind:"function",parse:"Hom",arguments:"implicit"},{name:"Determinant",kind:"function",latexTrigger:"\\det",arguments:"implicit",serialize:(t,e)=>{let i=We(e,1);if(Te(i)==="Matrix"){let n=Kt(We(i,1));return PKe(t,n,"||",lo(We(i,2)))}return i_(t,e,"\\det")}},{symbolTrigger:"det",kind:"function",parse:"Determinant",arguments:"implicit"},{name:"MatrixRank",symbolTrigger:"rank",kind:"function",arguments:"implicit",serialize:(t,e)=>"\\operatorname{rank}"+t.wrapArguments(e)},{name:"MatrixMultiply",serialize:(t,e)=>{let i=t.serialize(We(e,1)),n=t.serialize(We(e,2));return`${i} \\cdot ${n}`}},{name:"HadamardProduct",latexTrigger:["\\odot"],kind:"infix",associativity:"any",precedence:Xa}];



var Apn=["NormalDistribution","BinomialDistribution","PoissonDistribution","UniformDistribution","ExponentialDistribution","StudentTDistribution","ChiSquareDistribution","FRatioDistribution","GammaDistribution","BetaDistribution","GeometricDistribution","NegativeBinomialDistribution","HypergeometricDistribution","PDF","CDF","Quantile","GammaRegularized","BetaRegularized","Covariance","PopulationCovariance","Correlation","LinearRegression","PolynomialFit","FindFit","FindRoot"],bpn=[...Apn.map(t=>({kind:"expression",name:t,serialize:(e,i)=>`\\operatorname{${t}}`+e.wrapArguments(i)})),{name:"Mean",kind:"function",symbolTrigger:"mean"},{name:"Median",kind:"function",symbolTrigger:"median"},{name:"StandarDeviation",kind:"function",symbolTrigger:"stddev"},{latexTrigger:["\\bar"],kind:"expression",parse:(t,e)=>{let i=t.parseGroup()??t.parseToken();return i?si(i)?["Mean",i]:["Conjugate",i]:null}},{latexTrigger:"\\operatorname{var}",kind:"function",parse:"Variance"},{latexTrigger:"\\operatorname{cov}",kind:"function",parse:"Covariance"},{latexTrigger:"\\operatorname{corr}",kind:"function",parse:"Correlation"},{symbolTrigger:"erf",kind:"function",parse:"Erf"},{symbolTrigger:"erfc",kind:"function",parse:"Erfc"}],ypn=new Set(["\\,","\\:","\\;","\\>","\\thinspace","\\medspace","\\thickspace"]),CIi=" ";

var bIi=new Set(["d"]),Zpn={__proto__:null,inch:"in",inches:"in","in.":"in",foot:"ft",feet:"ft","ft.":"ft",mile:"mi",miles:"mi",yard:"yd",yards:"yd",meter:"m",meters:"m",metre:"m",metres:"m",centimeter:"cm",centimeters:"cm",centimetre:"cm",centimetres:"cm",kilometer:"km",kilometers:"km",kilometre:"km",kilometres:"km",gallon:"gal",gallons:"gal",quart:"qt",quarts:"qt",pint:"pt",pints:"pt",cup:"cup",cups:"cup",liter:"L",liters:"L",litre:"L",litres:"L",ounce:"oz",ounces:"oz",pound:"lb",pounds:"lb",gram:"g",grams:"g",kilogram:"kg",kilograms:"kg",second:"s",seconds:"s",minute:"min",minutes:"min",hour:"h",hours:"h",day:"d",days:"d",week:"wk",weeks:"wk",dollar:"USD",dollars:"USD",$:"USD",cent:"cent",cents:"cent",degree:"deg",degrees:"deg",mph:"mi/h",per:"/"};





var Npn=t=>yIi(t,!1),Bpn=t=>yIi(t,!0);
var Spn=(t,e)=>{let i=t.index,n=Npn(t);if(n===null||Te(We(n,1))==="Power")return n;let r=t.index;t.index=i;let o=rm(t),s=t.index===r;return t.index=r,!s||typeof o!="string"?n:["__unit__",We(n,1),o]};





var kpn={__proto__:null,d:"day"};







var Dpn=[{latexTrigger:"\\mathrm",kind:"expression",parse:Bpn},{latexTrigger:"\\text",kind:"expression",parse:Spn},{latexTrigger:"\\qty",parse:q5t},{latexTrigger:"\\SI",parse:q5t},{latexTrigger:"\\unit",parse:eRt},{latexTrigger:"\\si",parse:eRt},{name:"Quantity",serialize:(t,e)=>{let i=We(e,1),n=We(e,2);if(i===null||n===null)return"";let r=si(n),o=r==="deg"||r==="rad"||r==="arcmin"||r==="arcsec",s=t.options;if(o&&(s.dmsFormat||s.angleNormalization&&s.angleNormalization!=="none")){let l=Zr(i);if(l===null){let u=P5t(n);return u===null?t.serializeFunction(e):$5t(t,i,u)}let g=l;return r==="rad"?g=g*180/Math.PI:r==="arcmin"?g=g/60:r==="arcsec"&&(g=g/3600),s.angleNormalization&&s.angleNormalization!=="none"&&(g=Odi(g,s.angleNormalization)),s.dmsFormat?Pdi(g):`${g}°`}let a=P5t(n);return a===null?t.serializeFunction(e):$5t(t,i,a)}}],Xpn=[{name:"Rgb",latexTrigger:["\\operatorname{rgb}"],kind:"function",serialize:(t,e)=>"\\operatorname{rgb}"+t.wrapArguments(e)},{name:"Hsv",latexTrigger:["\\operatorname{hsv}"],kind:"function",serialize:(t,e)=>"\\operatorname{hsv}"+t.wrapArguments(e)},{name:"Hsl",latexTrigger:["\\operatorname{hsl}"],kind:"function",serialize:(t,e)=>"\\operatorname{hsl}"+t.wrapArguments(e)},{name:"Oklab",latexTrigger:["\\operatorname{oklab}"],kind:"function",serialize:(t,e)=>"\\operatorname{oklab}"+t.wrapArguments(e)},{name:"Oklch",latexTrigger:["\\operatorname{oklch}"],kind:"function",serialize:(t,e)=>"\\operatorname{oklch}"+t.wrapArguments(e)},{name:"AsRgb",latexTrigger:["\\operatorname{asRgb}"],kind:"function",serialize:(t,e)=>"\\operatorname{asRgb}"+t.wrapArguments(e)},{name:"AsHsv",latexTrigger:["\\operatorname{asHsv}"],kind:"function",serialize:(t,e)=>"\\operatorname{asHsv}"+t.wrapArguments(e)},{name:"AsHsl",latexTrigger:["\\operatorname{asHsl}"],kind:"function",serialize:(t,e)=>"\\operatorname{asHsl}"+t.wrapArguments(e)},{name:"AsOklab",latexTrigger:["\\operatorname{asOklab}"],kind:"function",serialize:(t,e)=>"\\operatorname{asOklab}"+t.wrapArguments(e)},{name:"AsOklch",latexTrigger:["\\operatorname{asOklch}"],kind:"function",serialize:(t,e)=>"\\operatorname{asOklch}"+t.wrapArguments(e)},{name:"ColorDelta",latexTrigger:["\\operatorname{colorDelta}"],kind:"function",serialize:(t,e)=>"\\operatorname{colorDelta}"+t.wrapArguments(e)}],Hpn=[{name:"Mu0",standaloneSymbol:!0,kind:"symbol",latexTrigger:"\\mu_0"},{name:"VacuumPermittivity",standaloneSymbol:!0,kind:"symbol",latexTrigger:"\\varepsilon_0"}],soe=[..._dn,...Ccn,...XIn,...Gci,...tmn,...nP,...ipn,...ppn,...TIn,...hmn,...Cpn,...bpn,...Dpn,...mpn,...Hpn,...Xpn],tRt={"(":["\\lparen","("],")":["\\rparen",")"],"[":["\\lbrack","\\[","["],"]":["\\rbrack","\\]","]"],"<":["<","\\langle"],">":[">","\\rangle"],"{":["\\{","\\lbrace"],"}":["\\}","\\rbrace"],":":[":","\\colon"],"|":["|","\\|","\\lvert","\\rvert"],"||":["||","\\Vert","\\lVert","\\rVert","\\|"]};
var iRt={"(":"(",")":")","[":"\\lbrack","]":"\\rbrack","{":"\\lbrace","}":"\\rbrace","<":"\\langle",">":"\\rangle","|":"\\vert","||":"\\Vert","\\lceil":"\\lceil","\\lfloor":"\\lfloor","\\rceil":"\\rceil","\\rfloor":"\\rfloor"};

var gee=null;








var eZe={applyFunctionStyle:["normal","scaled","big","none"],groupStyle:["normal","scaled","big","none"],rootStyle:["radical","quotient","solidus"],fractionStyle:["quotient","block-quotient","inline-quotient","inline-solidus","nice-solidus","reciprocal","factor"],logicStyle:["word","boolean","uppercase-word","punctuation"],powerStyle:["root","solidus","quotient"],numericSetStyle:["compact","regular","interval","set-builder"],indexStyle:["subscript","bracket"]};

var Upn={PointX:".x",PointY:".y",PointZ:".z",Real:".\\operatorname{real}",Imaginary:".\\operatorname{imag}",Length:".\\operatorname{count}",Sum:".\\operatorname{total}",Max:".\\max",Min:".\\min",Mean:".\\operatorname{mean}",Median:".\\operatorname{median}",StandardDeviation:".\\operatorname{stdev}",Sort:".\\operatorname{sort}",Unique:".\\operatorname{unique}"};
var H8e={deg:t=>`${t}\\degree`,prime:t=>`${t}^{\\prime}`,dprime:t=>`${t}^{\\doubleprime}`,ring:t=>`\\mathring{${t}}`,hat:t=>`\\hat{${t}}`,tilde:t=>`\\tilde{${t}}`,vec:t=>`\\vec{${t}}`,bar:t=>`\\overline{${t}}`,underbar:t=>`\\underline{${t}}`,dot:t=>`\\dot{${t}}`,ddot:t=>`\\ddot{${t}}`,tdot:t=>`\\dddot{${t}}`,qdot:t=>`\\ddddot{${t}}`,acute:t=>`\\acute{${t}}`,grave:t=>`\\grave{${t}}`,breve:t=>`\\breve{${t}}`,check:t=>`\\check{${t}}`},gv={upright:t=>`\\mathrm{${t}}`,italic:t=>`\\mathit{${t}}`,bold:t=>`\\mathbf{${t}}`,script:t=>`\\mathscr{${t}}`,fraktur:t=>`\\mathfrak{${t}}`,doublestruck:t=>`\\mathbb{${t}}`,blackboard:t=>`\\mathbb{${t}}`,calligraphic:t=>`\\mathcal{${t}}`,gothic:t=>`\\mathfrak{${t}}`,sansserif:t=>`\\mathsf{${t}}`,monospace:t=>`\\mathtt{${t}}`},$pn=new Set(["PositiveInfinity","NegativeInfinity","NaN","ImaginaryUnit"]);
var efn=class{options;dictionary;level=-1;depth=-1;constructor(e,i){this.dictionary=e,this.options={dmsFormat:!1,angleNormalization:"none",tupleStyle:"auto",readsAsPointList:void 0,readsBackAsPointList:void 0,readsAsCardinality:void 0,readsAsMatrixPowerBase:void 0,readsAsFunctionSymbol:void 0,exponentialE:"\\exponentialE",...Ppn(i)}}wrap(e,i){if(e==null)return"";if(i===void 0){let r=Te(e);return r&&this.dictionary.ids.get(r)?.kind==="matchfix"?this.serialize(e):this.wrapString(this.serialize(e),this.options.groupStyle(e,this.level+1))}if(typeof e=="number"||eY(e)){let r=Zr(e);return r!==null&&r<0&&i>Xc?this.wrap(e):this.serialize(e)}let n=Te(e);if(n==="InvisibleOperator")return bn(e)>=2&&Xa<i?this.wrapString(this.serialize(e),this.options.applyFunctionStyle(e,this.level)):this.serialize(e);if(n==="Complex"){if(oK(We(e,2))?.isZero)return this.wrap(We(e,1),i);if(oK(We(e,1))?.isZero){let r=this.serialize(e);return r.startsWith("-")?i>Xc?this.wrap(e):r:r===this.serialize("ImaginaryUnit")?r:Xa<i?this.wrapString(r,this.options.applyFunctionStyle(e,this.level)):r}}if(nNe(e)!==null&&Xc<i)return this.wrapString(this.serialize(e),this.options.groupStyle(e,this.level+1));if(n&&n!=="Delimiter"&&n!=="Subscript"){let r=this.dictionary.ids.get(n);if(r&&(r.kind==="symbol"||r.kind==="expression"||r.kind==="prefix"||r.kind==="infix"||r.kind==="postfix")&&(n==="Range"?270:r.precedence)<i)return this.wrapString(this.serialize(e),this.options.applyFunctionStyle(e,this.level))}return this.serialize(e)}wrapShort(e){if(e==null)return"";let i=this.serialize(e);if(si(e)!==null||Wg(e)&&!/^(-|\.)/.test(i))return i;let n=Te(e);if(n==="Delimiter"&&bn(e)===1)return i;if(n==="InvisibleOperator"&&bn(e)>=2)return this.wrapString(i,this.options.groupStyle(e,this.level+1));if(n==="Complex"){if(oK(We(e,2))?.isZero)return this.wrapShort(We(e,1));if(i===this.serialize("ImaginaryUnit"))return i}let r=n==="Add"||n==="Negate"||n==="Subtract"||n==="Measurement"||n==="Multiply"||n==="Mod"||n==="Range"||n==="Quantity"||nNe(e)!==null,o=n?this.dictionary.ids.get(n):void 0,s=(o?.kind==="expression"||o?.kind==="infix"||o?.kind==="prefix")&&o.precedence!==void 0&&o.precedence<$j;return!r&&!s?i:this.wrapString(i,this.options.groupStyle(e,this.level+1))}wrapPowerBase(e){let i=this.wrapShort(e);if(e==null)return i;let n=Te(e),r=n==="Power"||n==="Square";return r&&!EYe(i)||!r&&n!=="Factorial"&&n!=="Factorial2"?i:this.wrapString(i,this.options.groupStyle(e,this.level+1))}wrapString(e,i,n){if(i==="none")return e;n??="()";let r=n?.[0]??".",o=n?.[1]??".";return r==='"'?r="``":r==="|"?r="\\lvert":r=Oxe[r]??r,o==='"'?o="''":o==="|"?o="\\rvert":o=Oxe[o]??o,r==="."&&o==="."?e:((r==="."||o===".")&&i==="normal"&&(i="scaled"),en(i==="scaled"?[`\\left${r}`,e,`\\right${o}`]:i==="big"?[`\\Bigl${r}`,e,`\\Bigr${o}`]:[r,e,o]))}wrapArguments(e){return this.wrapString(Kt(e).map(i=>this.serialize(i)).join(", "),this.options.applyFunctionStyle(e,this.level))}serializeSymbol(e,i){if(i?.kind==="function")return this.spellSymbol(si(e)??"");if(i?.serialize){let n=i.serialize(this,e);if(n.trim()!==""&&(i.standaloneSymbol===!0||qpn(si(e)??i.name)))return n}return this.spellSymbol(si(e))}spellSymbol(e){return e===null?"":this.dictionary.claimedSpellings.has(e)?`\\mathrm{${e}}`:lfn(e)??""}serializeFunction(e,i){let n=Qpn(this,e);if(n!==null)return n;let r=Te(e),o=this.dictionary.claimedSpellings.get(r);return i?.serialize&&(o===void 0||i.latexTrigger!==o)?i.serialize(this,e):this.spellSymbol(r)+this.wrapArguments(e)}serializeAtDepth(e,i){let n=this.depth;this.depth=i-1;try{return this.serialize(e)}finally{this.depth=n}}serialize(e){if(e==null)return"";this.level+=1,this.depth+=1;try{let i=(()=>{let n=typeof e=="string"&&!Wg(e)?"":Amn(e,this.options);if(n)return n;let r=lo(e);if(r!==null)return cfn(r);let o=si(e);if(o!==null)return this.serializeSymbol(e,this.dictionary.ids.get(o));let s=Te(e);if(s){let a=this.dictionary.ids.get(s);return this.serializeFunction(e,a)}if(q6(e)){let a=ufn(e);return this.serializeFunction(a,this.dictionary.ids.get("Dictionary"))}throw Error(`Syntax error ${e?JSON.stringify(e,void 0,4):""}`)})();return this.level-=1,this.depth-=1,i??""}catch{}return this.level-=1,this.depth-=1,""}applyFunctionStyle(e,i){return this.options.applyFunctionStyle(e,i)}groupStyle(e,i){return this.options.groupStyle(e,i)}rootStyle(e,i){return this.options.rootStyle(e,i)}fractionStyle(e,i){return this.options.fractionStyle(e,i)}logicStyle(e,i){return this.options.logicStyle(e,i)}powerStyle(e,i){return this.options.powerStyle(e,i)}numericSetStyle(e,i){return this.options.numericSetStyle(e,i)}indexStyle(e,i){return this.options.indexStyle(e,i)}},uee=null;
var cee=null;
var nfn=new Map([["zero","0"],["one","1"],["two","2"],["three","3"],["four","4"],["five","5"],["six","6"],["seven","7"],["eight","8"],["nine","9"],["ten","10"]]),GIi=new Map([["plus","+"],["minus","-"],["pm","\\pm"],["ast","\\ast"],["dag","\\dag"],["ddag","\\ddag"],["hash","\\#"],["bottom","\\bot"],["top","\\top"],["bullet","\\bullet"],["circle","\\circ"],["diamond","\\diamond"],["times","\\times"],["square","\\square"],["star","\\star"]]),rfn=new RegExp(`_(${[...GIi.keys()].join("|")})(?![a-zA-Z0-9])`);




var afn=new RegExp(`_\\d+(?:_(?:${Object.keys(gv).filter(t=>t!=="upright").join("|")}))+(?![a-zA-Z0-9])`,"g"),z8e=/^____[0-9A-Fa-f]{6}/;








var TIe=class{_options;_indexed;_namedTriggers;constructor(e){bF(e?.digits),this._options=e??{}}get dictionary(){return this._options.dictionary??soe}get indexed(){if(!this._indexed){let e=this._options.dictionary??soe;this._indexed=Lpn(e,i=>{console.error("LatexSyntax dictionary warning:",i)})}return this._indexed}addEntries(e){if(!Array.isArray(e))throw new TypeError("LatexSyntax.addEntries(): expected an array of LaTeX dictionary entries");for(let n of e)if(n===null||typeof n!="object"||Array.isArray(n))throw new TypeError("LatexSyntax.addEntries(): each LaTeX dictionary entry must be an object");if(e.length===0)return;let i=this._options.dictionary??soe;this._options={...this._options,dictionary:[...i,...e]},this._indexed=void 0,this._namedTriggers=void 0}parse(e,i){let n=sRt(this._options);return _hn(e,this.indexed,{...n,...i})}_startDefinitionRow(e,i){return Lhn(this.indexed,{...sRt(this._options),...i},e)}serialize(e,i){let n=dfn(this._options);return bF(i?.digits),gfn(e,this.indexed,{...n,...i})}getNamedTriggers(){if(this._namedTriggers)return this._namedTriggers;let e=new Map,i=(r,o)=>{if(!o)return;let s=e.get(r);s||(s=new Set,e.set(r,s)),s.add(o)},n=r=>{if(r!==void 0)return typeof r=="string"?r:r.join("")};for(let r of this.indexed.defs){let o=r.name;o&&(i(o,r.latexTrigger),i(o,r.symbolTrigger),r.kind==="matchfix"&&(i(o,n(r.openTrigger)),i(o,n(r.closeTrigger))))}return this._namedTriggers=Array.from(e,([r,o])=>({name:r,triggers:Array.from(o)})),this._namedTriggers}},aRt=null;


var US=[],sNe=[],AIt=0;
var BIi=!1,SIi=new WeakSet;














var gRt=32,uRt=new WeakMap,qj=new WeakMap;

var M9=["residue","measurement","quantity","enclosure"],K8e=["nan","missing","nothing","error"];












var cRt=new WeakMap;
var dRt=new WeakMap;








var IRt=new WeakMap,tZe=new WeakMap;

































var Wfn=1e4;


















var Vfn={},gNe={},JIi=new Map;


nY({"simplify-terms":"Simplify the terms",fu:"Apply trigonometric simplification (Fu algorithm)","exp-to-trig":"Rewrite exponentials as trigonometric functions (Euler’s formula)","simplify-relational-operator":"Simplify both sides of the relation",addition:"Add the terms",multiplication:"Multiply the factors",division:"Divide the terms",negation:"Negate",power:"Evaluate the power",root:"Evaluate the root",sqrt:"Evaluate the square root",rational:"Simplify the fraction",expand:"Expand the expression","cancel common polynomial factors":"Cancel the common factors","partial fraction decomposition":"Decompose into partial fractions","a/a -> 1":"Cancel the common factor: a⁄a = 1","combined powers":"Combine the powers","combined powers with same base":"Combine powers with the same base","x^n * x^m -> x^{n+m}":"Combine powers with the same base: xⁿ·xᵐ = xⁿ⁺ᵐ","x * x^n -> x^{n+1}":"Combine powers with the same base: x·xⁿ = xⁿ⁺¹","a^m / a^n -> a^{m-n}":"Subtract the exponents: aᵐ⁄aⁿ = aᵐ⁻ⁿ","a^m / a -> a^{m-1}":"Subtract the exponents: aᵐ⁄a = aᵐ⁻¹","a / a^n -> a^{1-n}":"Subtract the exponents: a⁄aⁿ = a¹⁻ⁿ","(-x)^n -> -x^n when n is odd":"Factor out the sign: (−x)ⁿ = −xⁿ for odd n","(-x)^n -> x^n when n is even":"Drop the sign: (−x)ⁿ = xⁿ for even n","(-x)^{n/m} -> x^{n/m} when n is even and m is odd":"Drop the sign: (−x)ⁿᐟᵐ = xⁿᐟᵐ for even n and odd m","(-x)^{n/m} -> -x^{n/m} when n and m are odd":"Factor out the sign: (−x)ⁿᐟᵐ = −xⁿᐟᵐ for odd n and m","root(-a, n) -> -root(a, n) when n odd":"Factor the sign out of the odd root: ⁿ√(−a) = −ⁿ√a","a / (b/c)^d -> a * (c/b)^d":"Dividing by (b⁄c)ᵈ is multiplying by (c⁄b)ᵈ","denest √(a+b√c) -> √x+√y":"Denest the radical","sqrt(x^2) -> |x|":"Apply √(x²) = |x|","sqrt(x^{2n}) -> |x|^n":"Apply √(x²ⁿ) = |x|ⁿ","root(x^n, n) -> x when n odd":"Apply ⁿ√(xⁿ) = x for odd n","root(x^n, n) -> |x| when n even":"Apply ⁿ√(xⁿ) = |x| for even n","root(x^m, n) -> |x|^{m/n}":"Rewrite the root as a power: ⁿ√(xᵐ) = |x|ᵐᐟⁿ","root(1, n) -> 1":"A root of 1 is 1","root(0, n) -> 0 when n > 0":"A root of 0 is 0","root(root(x, m), n) -> x^{1/(m*n)}":"Combine the nested roots: ⁿ√(ᵐ√x) = x^(1⁄(m·n))","sqrt(sqrt(x)) -> x^{1/4}":"Combine the nested roots: √(√x) = x^(1⁄4)","root(sqrt(x), n) -> x^{1/(2n)}":"Combine the nested roots: ⁿ√(√x) = x^(1⁄(2n))","sqrt(root(x, n)) -> x^{1/(2n)}":"Combine the nested roots: √(ⁿ√x) = x^(1⁄(2n))","root(product, n) -> factored":"Distribute the root over the product",ln:"Simplify the natural logarithm",log:"Simplify the logarithm","combine ln terms":"Combine the logarithms","combine log terms":"Combine the logarithms","e^ln(x) -> x":"Apply e^(ln x) = x: exp and ln are inverses","c^log_c(x) -> x":"Apply c^(log꜀ x) = x: the exponential and the logarithm are inverses","e^(ln(x) + y) -> x * e^y":"Split the exponent: e^(ln x + y) = x·eʸ","e^(ln(x) * y) -> x^y":"Apply e^(y·ln x) = xʸ","c^(log_c(x) + y) -> x * c^y":"Split the exponent: c^(log꜀ x + y) = x·cʸ","c^(log_c(x) * y) -> x^y":"Apply c^(y·log꜀ x) = xʸ","ln(e^x * y) -> x + ln(y)":"Expand the logarithm: ln(eˣ·y) = x + ln y","log_c(c) -> 1":"The logarithm of the base is 1","log_c(c^x) -> x":"Apply log꜀(cˣ) = x: the logarithm and the exponential are inverses","log_c(c^x * y) -> x + log_c(y)":"Expand the logarithm: log꜀(cˣ·y) = x + log꜀ y","log_c(c^x / y) -> x - log_c(y)":"Expand the logarithm: log꜀(cˣ⁄y) = x − log꜀ y","log_c(y / c^x) -> log_c(y) - x":"Expand the logarithm: log꜀(y⁄cˣ) = log꜀ y − x","log_c(x^n) -> n*log_c(x)":"Bring the exponent out: log(xⁿ) = n·log x","log_c(x^n) -> n*log_c(|x|) when n even":"Bring the exponent out: log(xⁿ) = n·log|x| for even n","log_c(x^{p/q}) -> (p/q)*log_c(x)":"Bring the exponent out: log(xᵖᐟ𐞥) = (p⁄q)·log x","log_c(x^{p/q}) -> (p/q)*log_c(|x|) when p even":"Bring the exponent out: log(xᵖᐟ𐞥) = (p⁄q)·log|x| for even p","ln(a)/ln(b) -> k when a = b^k":"Recognize the logarithm ratio: ln(bᵏ)⁄ln(b) = k","log_{1/c}(a) -> -log_c(a)":"Invert the base: log₁⁄꜀(a) = −log꜀(a)","log_c(a) / log_c(b) -> ln(a) / ln(b)":"Change of base: log꜀(a)⁄log꜀(b) = ln(a)⁄ln(b)","log_c(a) / ln(a) -> 1/ln(c)":"Change of base: log꜀(a)⁄ln(a) = 1⁄ln(c)","ln(a) / log_c(a) -> ln(c)":"Change of base: ln(a)⁄log꜀(a) = ln(c)","log base 0 or 1 -> NaN":"A logarithm base of 0 or 1 is undefined","log_c(0) -> NaN":"The logarithm of 0 is undefined","abs-negate":"Apply |−x| = |x|","|-x| -> |x|":"Apply |−x| = |x|","|x| -> x":"Drop the absolute value: the argument is non-negative","|x| -> -x":"Resolve the absolute value: the argument is non-positive","|xy| -> x|y| when x >= 0":"Move the non-negative factor out of the absolute value","|x/y| -> |x|/y when y >= 0":"Move the non-negative denominator out of the absolute value","|x/y| -> x/|y| when x >= 0":"Move the non-negative numerator out of the absolute value","|x|^n -> x^n when n is even":"Drop the absolute value: |x|ⁿ = xⁿ for even n","|x^n| -> x^n when n is even":"Drop the absolute value: xⁿ ≥ 0 for even n","|x^n| -> |x|^n when n is odd":"Move the absolute value onto the base: |xⁿ| = |x|ⁿ for odd n","|x|^(p/q) -> x^(p/q) when p is even":"Drop the absolute value: |x|ᵖᐟ𐞥 = xᵖᐟ𐞥 for even p","|x^(p/q)| -> x^(p/q) when p is even":"Drop the absolute value: xᵖᐟ𐞥 ≥ 0 for even p","|x^(p/q)| -> |x|^(p/q) when p is odd":"Move the absolute value onto the base: |xᵖᐟ𐞥| = |x|ᵖᐟ𐞥 for odd p","sign positive":"The sign of a positive quantity is 1","sign negative":"The sign of a negative quantity is −1","sign zero":"The sign of zero is 0","sin²(x) + cos²(x) -> 1":"Apply the Pythagorean identity: sin²x + cos²x = 1","a*sin²(x) + a*cos²(x) -> a":"Apply the Pythagorean identity: sin²x + cos²x = 1","tan²(x) + 1 -> sec²(x)":"Apply the Pythagorean identity: tan²x + 1 = sec²x","1 + cot²(x) -> csc²(x)":"Apply the Pythagorean identity: 1 + cot²x = csc²x","sin(x)cos(y)+cos(x)sin(y) -> sin(x+y)":"Apply the angle-addition identity: sin x cos y + cos x sin y = sin(x + y)","sin(x)cos(y)-cos(x)sin(y) -> sin(x-y)":"Apply the angle-subtraction identity: sin x cos y − cos x sin y = sin(x − y)"});nY({"solve.move-terms":"Move all terms to one side","solve.simplify":"Simplify the equation","solve.apply-inverse":"Apply the inverse function to both sides","solve.equate-exponents":"The bases are equal, so equate the exponents","solve.apply-tangent":"Take the tangent of both sides to clear the inverse trigonometric functions","solve.clear-denominators":"Multiply through to clear the denominators","solve.square-both-sides":"Square both sides to eliminate the radical","solve.substitute":"Substitute a new variable","solve.substituted-equation":"Rewrite the equation in the substituted variable","solve.back-substitute":"Substitute back to the original variable","solve.factor-zero-product":"A product is zero exactly when one of its factors is zero","solve.harmonize":"Rewrite the equation in an equivalent form","solve.expand":"Expand the equation","solve.quadratic-formula":"Apply the quadratic formula","solve.rational-roots":"Find the rational roots (rational-root theorem)","solve.polynomial-roots":"Find the remaining roots of the polynomial","solve.candidates":"Candidate solutions","solve.validate-roots":"Check each candidate in the original equation; reject the extraneous ones","solve.filter-domain":"Discard solutions outside the domain of the variable","solve.periodic-duplicate":"Discard solutions that differ from another solution by a period","solve.roots":"The solutions","solve.incomplete-factor":"No complete answer: a factor gave no solution, and it is not shown to have none","solve.incomplete-non-invertible":"No complete answer: the unknown is in a function that the solver cannot invert","solve.incomplete-undecided":"No complete answer: the solver cannot decide whether a candidate is a solution","solve.incomplete-no-roots":"No complete answer: the solver found no solution, and it cannot show that there is none","solve.template":"Solve the matched equation pattern","solve.system.eliminate":"Eliminate a variable from the remaining equations","solve.system.back-substitute":"Substitute the known value back to solve for the next variable","solve.system.parametric":"Express the solutions in terms of a free parameter","solve.system.solve-for":"Solve one equation for one variable","solve.system.substitute":"Substitute into the remaining equations","solve.system.product-sum":"Rewrite the sum and product conditions as a quadratic","solve.system.groebner":"Compute a Gröbner basis: a triangular system with the same solutions","solve.case":"Consider the next case","solve.system.normalize-inequality":"Rewrite the inequality with zero on the right-hand side","solve.system.intersect-boundaries":"Find the intersection points of the boundary lines","solve.system.vertices":"Keep the corner points that satisfy every inequality","solve.system.check-constraints":"Substitute the candidate solution into each constraint","solve.system.reject":"Reject the candidate: it violates a constraint"});nY({"solve.linear-monomial":"A multiple of the unknown is zero when the unknown is zero","solve.reciprocal":"Solve the reciprocal equation","solve.linear":"Isolate the unknown: subtract the constant, then divide by the coefficient","solve.linear-negated":"Isolate the unknown: subtract the constant, then divide by the coefficient","solve.power":"Take the n-th root of both sides","solve.power-negative-root":"Take the n-th root of both sides (negative root)","solve.quadratic-no-constant-zero":"Factor out the unknown: one solution is 0","solve.quadratic-no-constant":"Factor out the unknown and solve the remaining linear factor","solve.quadratic-formula-positive":"Apply the quadratic formula (positive branch)","solve.quadratic-formula-negative":"Apply the quadratic formula (negative branch)","solve.exponential":"Take the logarithm of both sides","solve.exponential-natural":"Take the natural logarithm of both sides","solve.exponential-natural-unit-exponent":"Take the natural logarithm of both sides","solve.exponential-natural-simple":"Take the natural logarithm of both sides","solve.exponential-natural-unit-coefficient":"Take the natural logarithm of both sides","solve.logarithm-base":"Exponentiate both sides to clear the logarithm","solve.logarithm-base-no-constant":"Exponentiate both sides to clear the logarithm","solve.absolute-value-positive":"Resolve the absolute value (positive case)","solve.absolute-value-negative":"Resolve the absolute value (negative case)","solve.quadratic-in-sqrt-positive":"Solve as a quadratic in the square root of the unknown","solve.quadratic-in-sqrt-negative":"Solve as a quadratic in the square root of the unknown","solve.quadratic-in-sqrt-negated-positive":"Solve as a quadratic in the square root of the unknown","solve.quadratic-in-sqrt-negated-negative":"Solve as a quadratic in the square root of the unknown","solve.radical":"Isolate the radical, then square both sides","solve.logarithm-natural-scaled":"Exponentiate both sides to clear the logarithm","solve.logarithm-natural":"Exponentiate both sides to clear the logarithm","solve.sine":"Apply the inverse sine","solve.sine-second-branch":"Apply the inverse sine (second branch: π − arcsin)","solve.sine-unit":"Apply the inverse sine","solve.sine-unit-second-branch":"Apply the inverse sine (second branch: π − arcsin)","solve.cosine":"Apply the inverse cosine","solve.cosine-negative-branch":"Apply the inverse cosine (negative branch)","solve.cosine-unit":"Apply the inverse cosine","solve.cosine-unit-negative-branch":"Apply the inverse cosine (negative branch)","solve.tangent":"Apply the inverse tangent","solve.tangent-unit":"Apply the inverse tangent","solve.cotangent":"Apply the inverse cotangent","solve.cotangent-unit":"Apply the inverse cotangent","solve.sine-cosine-linear-combination":"Rewrite a·sin x + b·cos x as a single sinusoid","solve.sine-cosine-linear-combination-second-branch":"Rewrite a·sin x + b·cos x as a single sinusoid (second branch: add a half turn)"});nY({"integrate.constant":"The integral of a constant: ∫c dx = c·x","integrate.variable":"The integral of the variable: ∫x dx = x²/2","integrate.sum":"Integrate term by term: ∫(u+v) dx = ∫u dx + ∫v dx","integrate.constant-factor":"Move the constant factor out of the integral","integrate.collected-power":"Integrate the power of the linear expression","integrate.hyperbolic-to-exp":"Rewrite the hyperbolic functions as exponentials","integrate.trig-to-exp":"Rewrite the trigonometric functions as exponentials","integrate.by-parts":"Integrate by parts","integrate.si-ci":"Express the integral with the sine and cosine integral functions Si and Ci","integrate.trig-to-single-exp":"Substitute a single exponential for the trigonometric functions","integrate.exponential-substitution":"Substitute for the exponential and integrate the rational function","integrate.partial-fractions":"Integrate using partial-fraction decomposition","integrate.previous-result":"Use the integral computed earlier","integrate.principal-powers":"Write the power next to the gamma or hypergeometric function as its principal value: zˢ = e^(s·ln z)","integrate.simplify":"Simplify the result","integrate.antiderivative":"Find the antiderivative of the integrand","integrate.fundamental-theorem":"Apply the Fundamental Theorem of Calculus: ∫ᵃᵇ f dx = F(b) − F(a)","integrate.evaluate-bounds":"Evaluate the antiderivative at the bounds"});nY({"derivative.sum-rule":"Apply the sum rule: (u + v)′ = u′ + v′","derivative.term-by-term":"Differentiate the sum term by term: (Σₖ uₖ)′ = Σₖ uₖ′","derivative.leibniz-rule":"Differentiate under the integral sign (Leibniz rule): (∫ₐᵇ f dx)′ = ∫ₐᵇ f′ dx + f(b)·b′ − f(a)·a′","derivative.under-integral-sign":"Differentiate under the integral sign: ∂/∂y ∫ f dx = ∫ ∂f/∂y dx","derivative.fundamental-theorem":"Apply the Fundamental Theorem of Calculus: d/dx ∫ f(x) dx = f(x)","derivative.product-rule":"Apply the product rule: (u·v)′ = u′·v + u·v′","derivative.quotient-rule":"Apply the quotient rule: (u⁄v)′ = (u′·v − u·v′)⁄v²","derivative.power-rule":"Apply the power rule: (uⁿ)′ = n·uⁿ⁻¹·u′","derivative.exponential-rule":"Differentiate the exponential: (aᵘ)′ = aᵘ·ln(a)·u′","derivative.general-power-rule":"Differentiate by logarithmic differentiation: (f^g)′ = f^g·(g′·ln f + g·f′⁄f)","derivative.chain-rule":"Apply the chain rule: f(u)′ = f′(u)·u′","derivative.known-derivative":"Differentiate using a known derivative","derivative.constant-multiple":"Apply the constant-multiple rule: (c·u)′ = c·u′","derivative.rewrite":"Rewrite in an equivalent differentiable form","derivative.piecewise-rule":"Differentiate each piece on its own region; the conditions are unchanged","derivative.tuple-norm":"Differentiate a norm: ‖p‖′ = (Σ Re(c̄ᵢ·cᵢ′)) / ‖p‖","derivative.expand-definition":"Expand the definition of the function","derivative.zero":"The expression is locally constant: its derivative is 0","derivative.simplify":"Simplify the result"});{let t=["Sin","Tan","Cot","Csc","Sinh","Tanh","Coth","Csch","Arcsin","Arctan","Arccsc","Arsinh","Artanh","Arcsch"],e=["Cos","Sec","Cosh","Sech"],i={};for(let n of t){let r=n.toLowerCase();i[`${n}(-x) -> -${n}(x)`]=`Use the odd symmetry: ${r}(−x) = −${r}(x)`}for(let n of e){let r=n.toLowerCase();i[`${n}(-x) -> ${n}(x)`]=`Use the even symmetry: ${r}(−x) = ${r}(x)`}nY(i)}{let t=["Sin","Tan","Cot","Csc","Sinh","Tanh","Coth","Csch","Arcsin","Arctan","Arccot","Arccsc","Arsinh","Artanh","Arcoth","Arcsch"],e=["Cos","Sec","Cosh","Sech"],i={};for(let n of t){let r=n.toLowerCase();i[`|${n}(x)| -> ${n}(|x|) (odd function)`]=`Move the absolute value onto the argument: |${r}(x)| = ${r}(|x|) because ${r} is odd`}for(let n of e){let r=n.toLowerCase();i[`${n}(|x|) -> ${n}(x) (even function)`]=`Drop the absolute value: ${r}(|x|) = ${r}(x) because ${r} is even`}nY(i)}nY({"Sin(π + x) -> -Sin(x)":"Shift the angle by π: sin(π + x) = −sin(x)","Cos(π + x) -> -Cos(x)":"Shift the angle by π: cos(π + x) = −cos(x)","Tan(π + x) -> Tan(x)":"Use the period π of tangent: tan(π + x) = tan(x)","Cot(π + x) -> Cot(x)":"Use the period π of cotangent: cot(π + x) = cot(x)","Sec(π + x) -> -Sec(x)":"Shift the angle by π: sec(π + x) = −sec(x)","Csc(π + x) -> -Csc(x)":"Shift the angle by π: csc(π + x) = −csc(x)","Sin(π/2 - x) -> Cos(x)":"Apply the cofunction identity: sin(π⁄2 − x) = cos(x)","Cos(π/2 - x) -> Sin(x)":"Apply the cofunction identity: cos(π⁄2 − x) = sin(x)","Tan(π/2 - x) -> Cot(x)":"Apply the cofunction identity: tan(π⁄2 − x) = cot(x)","Cot(π/2 - x) -> Tan(x)":"Apply the cofunction identity: cot(π⁄2 − x) = tan(x)","Sec(π/2 - x) -> Csc(x)":"Apply the cofunction identity: sec(π⁄2 − x) = csc(x)","Csc(π/2 - x) -> Sec(x)":"Apply the cofunction identity: csc(π⁄2 − x) = sec(x)"});{let t=["Sin","Cos","Tan","Cot","Sec","Csc","Arcsin","Arccos"],e={};for(let i of t)e[`${i}(infinity) -> NaN`]=`${i.toLowerCase()} has no limit at infinity`;for(let i of["arctan(+inf) -> π/2","arctan(-inf) -> -π/2","arccot(+inf) -> 0","arccot(-inf) -> π","arcsec(±inf) -> π/2","arccsc(±inf) -> 0","sinh(+inf) -> +inf","sinh(-inf) -> -inf","cosh(+inf) -> +inf","cosh(-inf) -> +inf","tanh(+inf) -> 1","tanh(-inf) -> -1","coth(+inf) -> 1","coth(-inf) -> -1","sech(+inf) -> 0","sech(-inf) -> 0","csch(+inf) -> 0","csch(-inf) -> 0","arsinh(+inf) -> +inf","arsinh(-inf) -> -inf","arcosh(+inf) -> +inf","arcoth(±inf) -> 0","arcsch(±inf) -> 0","ln(+inf) -> +inf","log_c(+inf) -> +inf when c > 1","log_c(+inf) -> -inf when 0 < c < 1","log_c(0) -> -inf when c > 1","log_c(0) -> +inf when 0 < c < 1","log_inf(x) -> 0","root(+inf, n) -> +inf when n > 0"])e[i]="Evaluate the limit at infinity";for(let i of["artanh(±inf) -> NaN","arsech(±inf) -> NaN","arcosh(-inf) -> NaN","log_inf(inf) -> NaN"])e[i]="The value is undefined at infinity";for(let i of["root(x, 0) -> NaN","root(0, n) -> NaN when n <= 0"])e[i]="The root is undefined";nY(e)}var cx;

var qYe=new WeakMap,uNe=new WeakMap;



var fRt=new WeakMap;





var xIt=0;


var ED=class extends Error{code="constant-assignment";constantName;sourceOffsets=void 0;constructor(e){super(`Cannot assign a value to the constant "${e}"`),this.name="ConstantAssignmentError",this.constantName=e}};
var e3e=new WeakMap;



var aK;







var BIt="_protocolDispatcher",jIi="_protocolLibraryTwin";
var SIt=new Set(["matches","update"]);














var Ofn=new WeakMap,rZe;

var $Ii=new WeakMap;

var ehi=new WeakSet;

var thi=new WeakSet;







var qfn=["evaluate","canonical","compile","derivative"];

var WIt=new WeakMap;

var kIt=new WeakMap;










var YQ="a default value is allowed only in a top-level function signature",aCn="a default value in an overloaded signature is not supported yet",j8e="a default value is a constant: write a number, a string, a boolean, `[]`, `{}`, a constant (a library constant or a symbol declared constant) or a symbol that the parameter type lists, or pass the argument",lCn="a function with a variadic parameter has no default values: drop the default or the variadic parameter",ohi="a default value on a generic parameter is not supported yet",shi=new WeakSet;







var E5=new WeakMap;
var eO=new WeakMap;

var Qie=new WeakMap;







var O8e=new WeakMap;




var $ie=new WeakMap;




var R5=new WeakMap,nge=0,goe=!1,U8e;
var Q8e=[],yCn=class{constructor(e,i){this._engine=e,this._scope=i}_engine;_scope;_restores=new Map;_created=new WeakSet;_scopes=new Map;_scopeRestores=[];_enclosing;_open=!1;open(){this._enclosing=R5.get(this._engine),R5.set(this._engine,this),this._open=!0,nge+=1}close(){this._open&&(this._open=!1,nge-=1,R5.get(this._engine)===this&&(this._enclosing===void 0?R5.delete(this._engine):R5.set(this._engine,this._enclosing)))}get recorded(){return this._restores.size>0||this._scopeRestores.length>0}restore(){this.close();let e=[...this._restores.values()];e.unshift(...this._scopeRestores),this._restores.clear(),this._scopeRestores.length=0;let i,n=goe;goe=!0;for(let r=e.length-1;r>=0;r--)try{e[r]()}catch(o){i??={error:o}}if(goe=n,i!==void 0)throw i.error}_addBinding(e){if(this._restores.has(e))return;let i=e,n=i.value,r=i.operator;n!==void 0&&this._addHalf(n),r!==void 0&&this._addHalf(r);let o=dhi(e);this._restores.set(e,()=>{o();let s=i.value;n!==void 0?i.value=n:delete i.value,r!==void 0?i.operator=r:delete i.operator,s!==n&&(n?._resubscribeConfigurationChange?.(),s!==void 0&&this._created.has(s)&&s.dispose())})}_addHalf(e){this._restores.has(e)||this._restores.set(e,vCn(e))}_isOutside(e){return!this._created.has(e)}get enclosing(){return this._enclosing}_hasScope(e){for(let i=e;i;i=i.parent)if(i===this._scope)return!0;return!1}_addScopeEntry(e,i){let n=this._scopes.get(e);n===void 0&&this._scopes.set(e,n=new Map);let r=g=>g?.value,o=n.get(i);if(o!==void 0){let g=r(e.bindings.get(i));g!==void 0&&this._created.has(g)&&o.add(g);return}let s=new Set;n.set(i,s);let a=e.bindings.get(i),l=this._engine;this._scopeRestores.push(()=>{let g=r(e.bindings.get(i));a===void 0?e.bindings.delete(i):e.bindings.set(i,a);let u=r(a);g!==u&&g!==void 0&&"value"in g&&U8e?.uncount(l,e,g),g!==u&&u!==void 0&&"value"in u&&U8e?.count(l,e,u),g!==void 0&&s.add(g);for(let c of s)c!==u&&this._created.has(c)&&c.dispose?.()}),a!==void 0&&this._addBinding(a)}_noteCreated(e){this._created.add(e)}};






var vRt=new WeakMap;




















var Chi=new WeakSet;

















var ZL=new Set(["_","_1","_2","_3","_4","_5","_6","_7","_8","_9"]);
var ZRt=new WeakMap;

var uoe=new WeakMap;cN(uoe);













var SCn=new Set(["Integrate","Limit","NIntegrate","ND","NLimit"]);








var Bhi=new WeakMap,FQ=0,eM=new WeakMap,pNe=new WeakMap;









var GRt=["console","entropy"],FCn=Object.freeze({log(t){let e=globalThis.console,i=e?.log;typeof i=="function"&&i.call(e,t)},readLine:XCn}),DCn=Object.freeze({random:()=>Math.random()}),tLe=Object.freeze({console:FCn,entropy:DCn}),Mhi=class extends Error{constructor(e){super(`The host denies the "${e}" capability`),this.capability=e,this.name="CapabilityDeniedError"}capability};





var HCn=8,mZ=Math.imul;









var q8e=new WeakMap;


var Fhi=new WeakMap;



var Ns={host:0,cycle:0,sequenceStop:0,reentrantSignature:0,incompleteWalk:0,lazyValueProvisional:0,cellProvisional:0},JCn=class{host=Ns.host;cycle=Ns.cycle;sequenceStop=Ns.sequenceStop;reentrantSignature=Ns.reentrantSignature;incompleteWalk=Ns.incompleteWalk;iterationLimit=Dze();lazyValueProvisional=Ns.lazyValueProvisional;cellProvisional=Ns.cellProvisional;allowsStore(){return this.host===Ns.host&&this.cycle===Ns.cycle&&this.sequenceStop===Ns.sequenceStop&&this.reentrantSignature===Ns.reentrantSignature&&this.incompleteWalk===Ns.incompleteWalk&&this.iterationLimit===Dze()&&this.lazyValueProvisional===Ns.lazyValueProvisional&&this.cellProvisional===Ns.cellProvisional}moved(e){switch(e){case"host":return this.host!==Ns.host;case"cycle":return this.cycle!==Ns.cycle;case"sequenceStop":return this.sequenceStop!==Ns.sequenceStop;case"reentrantSignature":return this.reentrantSignature!==Ns.reentrantSignature;case"incompleteWalk":return this.incompleteWalk!==Ns.incompleteWalk;case"iterationLimit":return this.iterationLimit!==Dze();case"lazyValueProvisional":return this.lazyValueProvisional!==Ns.lazyValueProvisional;case"cellProvisional":return this.cellProvisional!==Ns.cellProvisional}}movedOnly(...e){if(this.allowsStore())return!0;for(let i of _Cn)if(!e.includes(i)&&this.moved(i))return!1;return!0}},_Cn=["host","cycle","sequenceStop","reentrantSignature","incompleteWalk","iterationLimit","lazyValueProvisional","cellProvisional"];



var CNe=[];







var NT={derivations:0,tainted:0,groups:0,groupRounds:0,groupBodies:0},l1=[];

var gK=[];





var qie=0;
var D0=new Map;









var BRt=new WeakMap,t0n=1,i0n=3,jIt=["integer","real","number","list","collection"],SRt=new WeakMap,Ehi=Object.freeze([]);




var hk=new WeakMap,OIt=new WeakSet,l$=new WeakMap;
var rge=new WeakMap;

var Phi=new WeakMap;












var Qhi=new WeakMap;

var $hi=new WeakMap;


var QIt=0;











var emi=new WeakSet;













var NM=65535;


var smi=class{exact=!1;floats=!1;note(e,i){return Number.isInteger(e)?(i?this.floats=!0:this.exact=!0,!(this.floats&&this.exact)):!0}},JZ=255;




var RRt={Sin:{apply:Math.sin,routes:"both",integers:!1,angle:!0},Cos:{apply:Math.cos,routes:"both",integers:!1,angle:!0},Tan:{apply:Math.tan,routes:"both",integers:!1,angle:!0,pole:!0},Cot:{apply:t=>1/Math.tan(t),routes:"both",integers:!1,angle:!0,pole:!0},Sec:{apply:t=>1/Math.cos(t),routes:"both",integers:!1,angle:!0,pole:!0},Csc:{apply:t=>1/Math.sin(t),routes:"both",integers:!1,angle:!0,pole:!0},Arctan:{apply:Math.atan,routes:"both",integers:!1,angle:!0},Arcsin:{apply:Math.asin,routes:"both",integers:!1,angle:!0,domain:t=>t>=-1&&t<=1},Arccos:{apply:Math.acos,routes:"both",integers:!1,angle:!0,domain:t=>t>=-1&&t<=1},Sinh:{apply:Math.sinh,routes:"both",integers:!1},Cosh:{apply:Math.cosh,routes:"both",integers:!1},Tanh:{apply:Math.tanh,routes:"both",integers:!1},Ln:{apply:Math.log,routes:"both",integers:!1,domain:t=>t>0},Log:{apply:Math.log10,routes:"both",integers:!1,domain:t=>t>0},Lb:{apply:Math.log2,routes:"both",integers:!1,domain:t=>t>0},Sqrt:{apply:Math.sqrt,routes:"both",integers:!1,domain:t=>t>=0},Abs:{apply:Math.abs,routes:"both",integers:!0},Floor:{apply:Math.floor,routes:"both",integers:!0,exactResult:!0},Ceil:{apply:Math.ceil,routes:"both",integers:!0,exactResult:!0},Round:{apply:X1e,routes:"both",integers:!0,exactResult:!0}};



var N0n={Add:{arity:"n",apply:(t,e)=>t+e},Multiply:{arity:"n",apply:(t,e)=>t*e},Negate:{arity:1,apply:t=>-t},Divide:{arity:2,apply:(t,e)=>t/e}};


var B0n={Add:{arity:2,apply:(t,e,i)=>e.add(i,t.precision)},Multiply:{arity:2,apply:(t,e,i)=>e.mul(i,t.precision)},Divide:{arity:2,apply:(t,e,i)=>e.div(i,t.precision)},Negate:{arity:1,apply:(t,e)=>e.neg()},Conjugate:{arity:1,apply:(t,e)=>e.im===0?e:t._inexactNumericValue({re:e.re,im:-e.im})}};






var YRt=new WeakMap;







var ZS;


var sy=class{constructor(t,e=1/0){this.start=t,this.limit=e}start;limit;missedElements=!1;exceededLimit=!1;get complete(){return!this.missedElements&&!this.exceededLimit}*[Symbol.iterator](){let t=Ns.incompleteWalk,e=this.start()[Symbol.iterator]();if(Ns.incompleteWalk!==t){this.missedElements=!0,e.return?.();return}try{let i=0;for(;;){let n=Ns.incompleteWalk,r=e.next();if(Ns.incompleteWalk!==n){this.missedElements=!0;return}if(r.done)return;if(i>=this.limit){this.exceededLimit=!0;return}i+=1,yield r.value}}finally{e.return?.()}}},tht=new WeakMap;








var X0n=new Set(["List","Tuple","Set"]);

var T0n=new Set(["Dictionary","KeyValuePair"]);



var z0n=new Set(["Length","Count","IsEmpty"]),K0n=new Set(["Rest","Most","Reverse","Take","Drop","Join","Map"]);




var $Ie=new Set(["List","Set","Tuple","Dictionary","KeyValuePair"]);








var pmi=new WeakMap;

var fmi=new WeakMap;







var lge=Si("indexed_collection<boolean>");

var o6e=new Set(["Less","LessEqual","Greater","GreaterEqual","Equal","NotEqual","And","Or","Not","Xor","Equivalent","Implies","Nand","Nor"]),U0n=new Set(["PointX","PointY","PointZ"]);





var rht=new Set(["AssertPresent","IsMissing"]),oht=new Set(["At","First","Second","Third","Last","Field","PointX","PointY","PointZ"]),sht=new Set(["List","Set","Dictionary","KeyValuePair"]);






var vmi=new WeakSet;











var rAn=Si("list<number>"),Wh=100;









var yNe=[];









var Vmi=new WeakSet;







var Xmi=new Set(["List","Set","Tuple"]);




var Kmi=new Set(["Reverse","Most","RotateLeft","RotateRight","Insert","DeleteAt","ReplaceAt"]);

var uAn=new Set([...Kmi,"Take","Drop","Rest","Slice","Cycle","Partition","Permutations","Combinations","Differences","SlidingWindow"]);



























var mAn=new Set(["Tuple","Pair","Triple","Single"]),jmi=new Set(["Add","Subtract","Negate","Multiply","Divide","Power","Sqrt","Root","Square","Exp","Ln","Log","Lb","Lg","Abs","Sin","Cos","Tan","Cot","Sec","Csc","Arcsin","Arccos","Arctan","Sinh","Cosh","Tanh","Arsinh","Arcosh","Artanh"]);
var c$=4;



















































var vAn=64;















































var kNe=new WeakMap;
var Z3e=new WeakMap;
var LRt=new WeakMap,WAn=32,ERt=new WeakMap;













var Ipi=new Map;




















var _An=new Set(["Add","Subtract","Multiply","Divide","Negate","Power","Sqrt","Root"]);







var OAn=8;
















var vpi=new WeakSet;

var fge=new WeakMap;cN(fge);


var Zht=new WeakSet;cN(Zht);

var wpi=new WeakSet;

var wht=new WeakSet;cN(wht);




























var cZe=t=>typeof t!="string"&&t.kind==="broadcastable";


var Ibn=8;






var che=class extends Error{constructor(e,i,n,r,o,s,a){super(o),this.symbol=e,this.declaredType=i,this.valueType=n,this.kind=r,this.hint=s,this.bodyError=a}symbol;declaredType;valueType;kind;hint;bodyError;name="TypeCompatibilityError"},fbn=class extends Error{constructor(e,i){super(i),this.errorValue=e}errorValue;name="DependentRebuildError"};






var v6e=0;
var vbn=256,ORt=Symbol("in-progress");




var kpi="A generic OVERLOAD SET cannot take a function-literal body; supply an `evaluate` handler, or declare a single generic signature",wbn="Type variables are introduced by a whole-signature `where` clause on the function literal (or by the `function f<T>(…)` form), never by a per-parameter annotation",Ypi="A function-literal signature marker must be a plain signature with one argument per fixed literal parameter, a variadic argument only for a rest parameter, and an optional argument only for a parameter with the same default value",Gbn="A parameter annotation at a quantified position must accept every admitted instantiation: the type variable’s bound must be a subtype of the annotation",xbn="Partial application of a generic function is not supported: supply every argument";

var Sbn=new WeakMap;
var dZe,V9,Vpi=new WeakSet;




var Yht=class Xpi{_items;_version=0;constructor(e){e?e instanceof Xpi?this._items=new Map(e._items):this._items=new Map(e):this._items=new Map}get size(){return this._items.size}get version(){return this._version}has(e){for(let i of this._items.keys())if(i.isSame(e))return!0;return!1}get(e){for(let[i,n]of this._items)if(i.isSame(e))return n}clear(){this._version+=1,this._items.clear()}set(e,i){this._version+=1;for(let n of this._items.keys())if(n.isSame(e)){this._items.set(n,i);return}this._items.set(e,i)}delete(e){this._version+=1;for(let i of this._items.keys())if(i.isSame(e)){this._items.delete(i);return}this._items.delete(e)}[Symbol.iterator](){return this._items.entries()}entries(){return this._items.entries()}},Z6e=new WeakMap;

var URt={ExtendedRealNumbers:wg,ExtendedRationalNumbers:{kind:"union",types:["rational",qs]},ExtendedIntegers:{kind:"union",types:["integer",qs]},ExtendedComplexNumbers:{kind:"union",types:["complex","infinity"]}};
var Hpi={PositiveNumbers:{type:"real",op:"Greater",value:0},NonNegativeNumbers:{type:"real",op:"GreaterEqual",value:0},NegativeNumbers:{type:"real",op:"Less",value:0},NonPositiveNumbers:{type:"real",op:"LessEqual",value:0},PositiveIntegers:{type:"integer",op:"GreaterEqual",value:1},NonNegativeIntegers:{type:"integer",op:"GreaterEqual",value:0},NegativeIntegers:{type:"integer",op:"LessEqual",value:-1},NonPositiveIntegers:{type:"integer",op:"LessEqual",value:0}},Rbn={Real:"re",Imaginary:"im",Abs:"abs",Argument:"arg"};















var QRt=Object.freeze(new Yht);
var $Rt=Object.freeze(new Map);
var cK;

var IZe;

var hZe;


var Xbn=Object.freeze({bySubject:new Map,membership:new Map,geEdges:new Map,inequalitySubjects:new Set,typeByDefinition:new Map,exclusionsByDefinition:new Map,definitionsByName:new Map});








var tkt=new WeakMap;




























var Ubn=32,Qbn=8192,akt;

var eyn=class{_iterationLimit=xsi;_recursionLimit=256;_recursionDepth=0;_maxCollectionSize=1e4;_deadlineFrame=void 0;_randomFrame=void 0;_isVerifying=!1;get iterationLimit(){return this._iterationLimit}set iterationLimit(e){this._iterationLimit=e<=0?Number.POSITIVE_INFINITY:e}iterationLimitIsExplicit=!1;get recursionLimit(){return this._recursionLimit}set recursionLimit(e){this._recursionLimit=e<=0?Number.POSITIVE_INFINITY:e}get recursionDepth(){return this._recursionDepth}enterRecursion(){let e=this._recursionDepth;if(e>=this._recursionLimit||e>=Ubn&&!qbn())throw G6e();return this._recursionDepth=e+1,e}exitRecursion(e){this._recursionDepth=e}get maxCollectionSize(){return this._maxCollectionSize}set maxCollectionSize(e){this._maxCollectionSize=e<=0?Number.POSITIVE_INFINITY:e}get deadlineFrame(){return this._deadlineFrame}set deadlineFrame(e){this._deadlineFrame=e}get deadline(){let e=this._deadlineFrame;return e===void 0?void 0:B5(e)}set deadline(e){this._deadlineFrame=e===void 0?void 0:{at:e,spans:[]}}get randomFrame(){return this._randomFrame}set randomFrame(e){this._randomFrame=e}get timeRemaining(){return this._deadlineFrame===void 0?Number.POSITIVE_INFINITY:xUe(this._deadlineFrame)?0:this._deadlineFrame.at-dIe(this._deadlineFrame)}get isVerifying(){return this._isVerifying}set isVerifying(e){this._isVerifying=e}shouldContinueExecution(){return!xUe(this._deadlineFrame)}};
var x6e=0;

var Ppi=new WeakSet;

var F9=[];


var Upi=new WeakMap,TNe,Eht,ryn=0,Qpi=0;











var gyn=["iterator","count","isEmpty","isFinite","isEnumerable","isCollection","isLazy","contains","countOf","subsetOf","eltsgn","elttype","at","indexWhere","atBigint","indexOf"],uyn=new Set(["isCollection","isLazy","isEnumerable","eltsgn","elttype"]),qpi=new WeakMap;






var pyn=new Set(["engine","expression","precision","effects"]),ifi=16;

var ckt=new WeakMap;








var I2=0,Ihe=[],EQ=0,gfi=[];







var uz;

var foe;



var xyn=0;
var mZe;

var cfi=new WeakMap;

var dfi=new WeakMap;






var kyn=new Set(["D","Integrate","Limit","Series","Sum","Product"]),Pht=new WeakSet;


var Fyn=[];


var V3e=new Set(["Limits","Tuple","Triple","Pair","Single"]);












var mkt=new WeakMap;








var Jyn=new Set(["Limit","NLimit","ND","NIntegrate"]),Afi=new Set(["InverseFunction","Derivative","Composition","Field"]);












var Oyn=new Set(["Sum","Product","Integrate","NDSolveFunction","Loop","Comprehension","ParallelLoop","ParallelComprehension"]),fkt=t=>t>=1,Pyn=t=>t===1;


var Uyn=new Set(["Sum","Product","Integrate"]);







var uLe=[];




var W6e=[];


var wge=new WeakMap;cN(wge);


var LNe=new WeakMap;
























var Akt=new WeakMap;

var tmt=0;





var eT;

var ykt=class{constructor(e,i=!1){this.ce=e,this.holdsFloat=i}ce;holdsFloat;one=1;zero=0;nan=NaN;cast(e,i){let n=this.ce;switch(i){case"float64":case"float32":case"int32":case"uint8":return e;case"complex128":case"complex64":return Array.isArray(e)?e.map(r=>n.complex(r)):this.ce.complex(e);case"bool":return Array.isArray(e)?e.map(r=>r!==0):e!==0;case"expression":return Array.isArray(e)?e.map(r=>this.expression(r)):this.expression(e)}throw new Error(`Cannot cast ${e} to ${i}`)}expression(e){return this.holdsFloat&&Number.isInteger(e)?this.ce.number(this.ce._inexactNumericValue(e+0)):this.ce.number(e)}isZero(e){return e===0}isOne(e){return e===1}equals(e,i){return e===i}add(e,i){return e+i}addn(...e){return e.reduce((i,n)=>i+n,0)}neg(e){return-e}sub(e,i){return e-i}mul(e,i){return e*i}muln(...e){return e.reduce((i,n)=>i*n,1)}div(e,i){return e/i}pow(e,i){return e**i}conjugate(e){return e}},svn=class{one;zero;nan;ce;constructor(e){this.one=e.One,this.zero=e.Zero,this.nan=e.NaN,this.ce=e}cast(e,i){if(Array.isArray(e))switch(i){case"float64":return e.map(n=>this.cast(n,"float64"));case"float32":return e.map(n=>this.cast(n,"float32"));case"int32":return e.map(n=>this.cast(n,"int32"));case"uint8":return e.map(n=>this.cast(n,"uint8"));case"complex128":return e.map(n=>this.cast(n,"complex128"));case"complex64":return e.map(n=>this.cast(n,"complex64"));case"bool":return e.map(n=>this.cast(n,"bool"));case"expression":return e.map(n=>this.cast(n,"expression"))}switch(i){case"float64":case"float32":return e.im===0?e.re:void 0;case"int32":return typeof e.re=="number"?Math.round(e.re):void 0;case"uint8":if(typeof e.re!="number")return;let n=Math.round(e.re);return n>=0&&n<=255?n:void 0;case"complex128":case"complex64":let[r,o]=[e.re,e.im];return typeof r=="number"&&typeof o=="number"?this.ce.complex(r,o):typeof r=="number"?this.ce.complex(r):void 0;case"bool":let s=e.valueOf();return typeof s=="boolean"?s:void 0;case"expression":return e}throw new Error(`Cannot cast ${e} to ${i}`)}expression(e){return e}isZero(e){return e.isSame(0)}isOne(e){return e.isSame(1)}equals(e,i){return e.isSame(i)===!0}add(e,i){return eT?eT(e,i):e.add(i)}addn(...e){return e.length===0?this.zero:e.length===1?e[0]:eT?eT(...e):e.reduce((i,n)=>i.add(n),this.zero)}neg(e){return e.neg()}sub(e,i){return eT?eT(e,i.neg()):e.sub(i)}mul(e,i){return e.mul(i)}muln(...e){return e.reduce((i,n)=>i.mul(n),this.one)}div(e,i){return e.div(i)}pow(e,i){return e.pow(i)}conjugate(e){return this.ce.function("Conjugate",[e]).evaluate()}};
var avn=class{one;zero;nan;ce;holdsFloat;constructor(e,i=!1){this.ce=e,this.holdsFloat=i,this.one=e.complex(1),this.zero=e.complex(0),this.nan=e.complex(NaN)}cast(e,i){if(Array.isArray(e))switch(i){case"float64":return e.map(n=>this.cast(n,"float64"));case"float32":return e.map(n=>this.cast(n,"float32"));case"int32":return e.map(n=>this.cast(n,"int32"));case"uint8":return e.map(n=>this.cast(n,"uint8"));case"complex128":return e.map(n=>this.cast(n,"complex128"));case"complex64":return e.map(n=>this.cast(n,"complex64"));case"bool":return e.map(n=>this.cast(n,"bool"));case"expression":return e.map(n=>this.cast(n,"expression"))}switch(i){case"float64":return e.im===0?e.re:void 0;case"float32":return e.im===0?e.re:void 0;case"int32":return e.im===0?Math.round(e.re):void 0;case"uint8":if(e.im!==0)return;let n=Math.round(e.re);return n>=0&&n<=255?n:void 0;case"complex128":return e;case"complex64":return e;case"bool":return!(e.im===0&&e.re===0);case"expression":return this.expression(e)}throw new Error(`Cannot cast ${e} to ${i}`)}expression(e){return zfi(this.ce,e,this.holdsFloat)}isZero(e){return e.isZero()}isOne(e){return e.re===1&&e.im===0}equals(e,i){return e.equals(i)}add(e,i){return e.add(i)}addn(...e){return e.reduce((i,n)=>i.add(n),this.zero)}neg(e){return e.neg()}sub(e,i){return e.sub(i)}mul(e,i){return e.mul(i)}muln(...e){return e.reduce((i,n)=>i.mul(n),this.one)}div(e,i){return lIe(e,i)}pow(e,i){return e.pow(i)}conjugate(e){return e.conjugate()}};







var TV=class R6e{constructor(e,i){this.ce=e,this.shape=i.shape,this.rank=this.shape.length,this._strides=r_(this.shape),this.holdsFloat=i.holdsFloat===!0,this.field=Tfi(e,i.dtype,this.holdsFloat)}ce;static align(e,i){if(e.dtype===i.dtype)return[e,i];let n=Kfi(e.dtype,i.dtype);return e.dtype===n?[e,i.upcast(n)]:[e.upcast(n),i]}static broadcast(e,i,n){if(!(n instanceof R6e))return i.map1(e,n);let[r,o]=R6e.align(i,n);if(r.shape.length!==o.shape.length||r.shape.some((a,l)=>a!==o.shape[l]))throw new Error(`Cannot broadcast tensors of incompatible shapes [${r.shape}] and [${o.shape}]`);let s=r.data.map((a,l)=>e(a,o.data[l]));return jd(r.ce,{dtype:r.dtype,holdsFloat:r.holdsFloat||o.holdsFloat,shape:r.shape,data:s})}field;shape;rank;holdsFloat;_strides;get expression(){let e=this.shape,i=this.rank,n=this.data,r=this._index.bind(this),o=this.field.expression.bind(this.field),s=a=>{if(a.length===i-1){let l=r(a);return this.ce._fn("List",n.slice(l,l+e[i-1]).map(g=>o(g)))}else{let l=[];for(let g=1;g<=e[a.length];g++)l.push(s([...a,g]));return this.ce._fn("List",l)}};return s([])}get array(){let e=this.shape,i=this.rank,n=this.data;if(i===1)return n;if(i===2){let[s,a]=e,l=new Array(s);for(let g=0;g<s;g++)l[g]=n.slice(g*a,(g+1)*a);return l}let r=this._index.bind(this),o=s=>{if(s.length===i-1){let a=r(s);return n.slice(a,a+e[i-1])}else{let a=[];for(let l=0;l<e[s.length];l++)a.push(o([...s,l+1]));return a}};return o([])}_index(e){let i=this._strides;return e.reduce((n,r,o)=>n+(r-1)*i[o],0)}get isSquare(){let e=this.shape;return e.length===2&&e[0]===e[1]}get isSymmetric(){if(!this.isSquare)return!1;let e=this.shape[0],i=this.data,n=this.field.equals.bind(this.field);for(let r=0;r<e;r++)for(let o=r+1;o<e;o++)if(!n(i[r*e+o],i[o*e+r]))return!1;return!0}get isSkewSymmetric(){if(!this.isSquare)return!1;let e=this.shape[0],i=this.data,n=this.field.equals.bind(this.field),r=this.field.neg.bind(this.field);for(let o=0;o<e;o++)for(let s=o+1;s<e;s++)if(!n(i[o*e+s],r(i[s*e+o])))return!1;return!0}get isUpperTriangular(){if(!this.isSquare)return!1;let e=this.shape[0],i=this.data,n=this.field.isZero.bind(this.field);for(let r=1;r<e;r++)for(let o=0;o<r;o++)if(!n(i[r*e+o]))return!1;return!0}get isLowerTriangular(){if(!this.isSquare)return!1;let e=this.shape[0],i=this.data,n=this.field.isZero.bind(this.field);for(let r=0;r<e-1;r++)for(let o=r+1;o<e;o++)if(!n(i[r*e+o]))return!1;return!0}get isTriangular(){return this.isUpperTriangular||this.isLowerTriangular}get isDiagonal(){if(!this.isSquare)return!1;let e=this.shape[0],i=this.data,n=this.field.isZero.bind(this.field);for(let r=0;r<e;r++)for(let o=0;o<e;o++)if(r!==o&&!n(i[r*e+o]))return!1;return!0}get isIdentity(){if(!this.isSquare)return!1;let[e,i]=this.shape,n=this.data,r=this.field.isOne.bind(this.field),o=this.field.isZero.bind(this.field);for(let s=0;s<i;s++)for(let a=0;a<i;a++)if(s===a&&!r(n[s*i+a])||s!==a&&!o(n[s*i+a]))return!1;return!0}get isZero(){let e=this.field.isZero.bind(this.field);return this.data.every(i=>e(i))}at(...e){let i=this.data.length;return this.data[this._index(e)%i]}diagonal(e,i){e??=1,i??=2;let n=this.shape.length;if(e===i||e<=0||e>n||i<=0||i>n)return;let r=e-1,o=i-1;if(this.shape[r]!==this.shape[o])return;let s=this.shape[r],a=r_(this.shape),l=a[r]+a[o],g=new Array(s),u=this.data;for(let c=0;c<s;c++)g[c]=u[c*l];return g}trace(e,i){let n=this.rank;if(n<2)return;e??=n-1,i??=n;let r=e-1,o=i-1;if(this.shape[r]!==this.shape[o])return;let s=this.shape[r];if(n===2){let d=this.data,I=s,h=new Array(I);for(let m=0;m<I;m++)h[m]=d[m*I+m];return this.field.addn(...h)}let a=this.shape.filter((d,I)=>I!==r&&I!==o),l=r_(this.shape),g=a.reduce((d,I)=>d*I,1),u=new Array(g),c=r_(a);for(let d=0;d<g;d++){let I=new Array(a.length),h=d;for(let C=0;C<a.length;C++)I[C]=Math.floor(h/c[C]),h=h%c[C];let m=new Array(n),p=0;for(let C=0;C<n;C++)C===r||C===o?m[C]=0:m[C]=I[p++];let f=new Array(s);for(let C=0;C<s;C++){m[r]=C,m[o]=C;let A=0;for(let b=0;b<n;b++)A+=m[b]*l[b];f[C]=this.data[A]}u[d]=this.field.addn(...f)}return jd(this.ce,{dtype:this.dtype,holdsFloat:this.holdsFloat,shape:a,data:u})}reshape(...e){return jd(this.ce,{dtype:this.dtype,holdsFloat:this.holdsFloat,shape:e,data:this.data})}slice(e){if(e<0&&(e=this.shape[0]+e+1),this.rank===0)return this;if(this.rank===1){let o=this.data[e-1];return jd(this.ce,{dtype:this.dtype,holdsFloat:this.holdsFloat,shape:[],data:[o]})}this.shape[1];let i=this._strides[0],n=(e-1)*i,r=n+i;return jd(this.ce,{dtype:this.dtype,holdsFloat:this.holdsFloat,shape:this.shape.slice(1),data:this.data.slice(n,r)})}flatten(){return this.data}upcast(e){let i=this.field.cast(this.data,e);if(i===void 0)throw Error(`Cannot cast tensor to ${e}`);return jd(this.ce,{dtype:e,holdsFloat:this.holdsFloat,shape:this.shape,data:i})}transpose(e,i,n){let r=this.rank;if(r===1)return this;if(e??=r-1,i??=r,e<=0||e>r||i<=0||i>r)return;let o=n?this.data.map(I=>n(I)):this.data;if(e===i)return n?jd(this.ce,{dtype:this.dtype,holdsFloat:this.holdsFloat,shape:this.shape,data:o}):this;let s=e-1,a=i-1,l=[...this.shape];if([l[s],l[a]]=[l[a],l[s]],r===2){let[I,h]=this.shape,m=0,p=new Array(I*h);for(let f=0;f<h;f++)for(let C=0;C<I;C++)p[m++]=o[C*h+f];return jd(this.ce,{dtype:this.dtype,holdsFloat:this.holdsFloat,shape:l,data:p})}let g=o.length,u=new Array(g),c=r_(this.shape),d=r_(l);for(let I=0;I<g;I++){let h=new Array(r),m=I;for(let C=0;C<r;C++)h[C]=Math.floor(m/d[C]),m=m%d[C];let p=[...h];[p[s],p[a]]=[p[a],p[s]];let f=0;for(let C=0;C<r;C++)f+=p[C]*c[C];u[I]=o[f]}return jd(this.ce,{dtype:this.dtype,holdsFloat:this.holdsFloat,shape:l,data:u})}conjugateTranspose(e,i){let n=this.field.conjugate.bind(this.field);return this.transpose(e,i,n)}determinant(){if(this.dtype==="bool"||this.rank!==2)return;let[e,i]=this.shape;if(e!==i)return;if(e===1)return this.data[0];let n=this.field.add.bind(this.field),r=this.field.mul.bind(this.field),o=this.field.neg.bind(this.field);if(e===2){let[C,A,b,v]=this.data;return n(r(C,v),o(r(A,b)))}let s=this.field.addn.bind(this.field),a=this.field.muln.bind(this.field);if(e===3){let[C,A,b,v,G,w,x,N,S]=this.data;return s(a(C,G,S),a(A,w,x),a(b,v,N),o(a(b,G,x)),o(a(A,v,S)),o(a(C,w,N)))}let l=this.field.isZero.bind(this.field),g=this.dtype==="expression"&&this.data.some(C=>!E(C)),u=this.dtype==="expression"&&this.data.some(C=>{let A=C;return E(A)&&A.isExact&&A.isRational!==!0});if(g&&e<=6||!g&&u&&e<=8){let C=new Array(1<<e);C[0]=this.field.one;for(let A=1;A<1<<e;A++){let b=0;for(let x=0;x<e;x++)A&1<<x&&(b+=1);let v=e-b,G=[],w=0;for(let x=0;x<e;x++){if(!(A&1<<x))continue;let N=this.data[v*e+x];if(!l(N)){let S=a(N,C[A^1<<x]);G.push(w%2===0?S:o(S))}w+=1}C[A]=G.length===0?this.field.zero:s(...G)}return C[(1<<e)-1]}let c=this.field.div.bind(this.field),d=this.field.sub.bind(this.field),I=C=>{let A;if(typeof C=="number")A=Math.abs(C);else if(C instanceof Ze)A=C.abs();else{let b=C;E(b)&&b.isExact===!1&&(A=Math.hypot(b.re,b.im))}if(A!==void 0&&!(A===0&&!l(C))&&!(A===1/0&&typeof C=="object"&&!(C instanceof Ze)&&C.isFinite===!0))return A},h=[];for(let C=0;C<e;C++)h.push(this.data.slice(C*e,(C+1)*e));let m=1,p=this.field.one;for(let C=0;C<e-1;C++){let A=[];for(let G=C;G<e;G++)A.push(I(h[G][C]));let b=C;if(A.every(G=>G!==void 0)){for(let G=C;G<e;G++){let w=A[G-C];if(Number.isNaN(w)){b=G;break}w>A[b-C]&&(b=G)}if(A[b-C]===0)return this.field.zero}else if(l(h[C][C])){b=-1;for(let G=C+1;G<e;G++)if(!l(h[G][C])){b=G;break}if(b===-1)return this.field.zero}if(b!==C){let G=h[C];h[C]=h[b],h[b]=G,m=-m}let v=h[C][C];for(let G=C+1;G<e;G++)for(let w=C+1;w<e;w++)h[G][w]=c(d(r(h[G][w],v),r(h[G][C],h[C][w])),p);p=v}let f=h[e-1][e-1];return m===-1?o(f):f}inverse(){if(this.dtype==="bool"||this.rank!==2)return;let[e,i]=this.shape;if(e!==i||this.dtype==="expression"&&this.data.some(c=>c.isInfinity===!0))return;if(this.dtype==="float64"){let c=this.data,d=[];for(let h=0;h<i;h++)d.push(c.slice(h*i,(h+1)*i));let I=lci(d);return I===void 0?void 0:jd(this.ce,{dtype:this.dtype,holdsFloat:this.holdsFloat,shape:[i,i],data:I.flat()})}if(this.dtype==="complex128"||this.dtype==="complex64"){let c=this.data,d=[];for(let h=0;h<i;h++)d.push(c.slice(h*i,(h+1)*i));let I=gvn(d);return I===void 0?void 0:jd(this.ce,{dtype:this.dtype,holdsFloat:this.holdsFloat,shape:[i,i],data:I.flat()})}if(this.dtype==="expression"){let c=this.data;if(c.every(d=>E(d))&&c.some(d=>d.isExact===!1)&&c.every(d=>wkt(d)!==void 0)){let d=this.inexactInverse();return d===void 0?void 0:jd(this.ce,{dtype:this.dtype,holdsFloat:this.holdsFloat,shape:[i,i],data:d})}}if(e===2){let[c,d,I,h]=this.data,m=this.determinant();if(m===void 0||this.field.isZero(m))return;let p=this.field.div.bind(this.field),f=this.field.neg.bind(this.field),C=[p(h,m),f(p(d,m)),f(p(I,m)),p(c,m)];return jd(this.ce,{dtype:this.dtype,holdsFloat:this.holdsFloat,shape:[i,i],data:C})}let n=this.field.div.bind(this.field),r=this.field.sub.bind(this.field),o=this.field.mul.bind(this.field),s=this.field.isZero.bind(this.field),a=this.field.one,l=this.field.zero,g=[];for(let c=0;c<e;c++){let d=this.data.slice(c*e,(c+1)*e);for(let I=0;I<e;I++)d.push(c===I?a:l);g.push(d)}for(let c=0;c<e;c++){if(s(g[c][c])){let I=-1;for(let m=c+1;m<e;m++)if(!s(g[m][c])){I=m;break}if(I===-1)return;let h=g[c];g[c]=g[I],g[I]=h}let d=g[c][c];for(let I=0;I<2*e;I++)g[c][I]=n(g[c][I],d);for(let I=0;I<e;I++){if(I===c)continue;let h=g[I][c];if(!s(h))for(let m=0;m<2*e;m++)g[I][m]=r(g[I][m],o(h,g[c][m]))}}let u=[];for(let c=0;c<e;c++)for(let d=e;d<2*e;d++)u.push(g[c][d]);return jd(this.ce,{dtype:this.dtype,holdsFloat:this.holdsFloat,shape:[i,i],data:u})}inexactInverse(){let e=this.shape[0],i=this.field,n=this.ce.precision,r=1024*(n>Oa?10**(1-n):Number.EPSILON),o=g=>wkt(g)??NaN,s=[];for(let g=0;g<e;g++){let u=this.data.slice(g*e,(g+1)*e);for(let c=0;c<e;c++)u.push(g===c?i.one:i.zero);s.push(u)}let a=s.map(g=>g.slice(0,e).map(o));for(let g=0;g<e;g++){let u=-1,c=0;for(let I=g;I<e;I++){let h=o(s[I][g]);h>c&&h>r*a[I][g]&&(u=I,c=h)}if(u===-1)return;u!==g&&([s[g],s[u]]=[s[u],s[g]],[a[g],a[u]]=[a[u],a[g]]);let d=s[g][g];for(let I=0;I<2*e;I++)s[g][I]=i.div(s[g][I],d);for(let I=0;I<e;I++)a[g][I]=a[g][I]/c;for(let I=0;I<e;I++){if(I===g)continue;let h=s[I][g];if(i.isZero(h))continue;let m=a[I][g];for(let p=0;p<2*e;p++)s[I][p]=i.sub(s[I][p],i.mul(h,s[g][p]));for(let p=0;p<e;p++)a[I][p]=a[I][p]+m*a[g][p]}}let l=[];for(let g=0;g<e;g++)for(let u=e;u<2*e;u++)l.push(s[g][u]);return l}pseudoInverse(){if(this.dtype==="bool"||this.rank!==2)return;let[e,i]=this.shape;if(e===i){let r=this.inverse();if(r!==void 0)return r}let n=this.conjugateTranspose(1,2);if(n!==void 0){if(e>=i){let r=this.matrixProduct(n,this)?.inverse();if(r!==void 0)return this.matrixProduct(r,n)}if(e<=i){let r=this.matrixProduct(this,n)?.inverse();if(r!==void 0)return this.matrixProduct(n,r)}}}matrixProduct(e,i){if(e.rank!==2||i.rank!==2)return;let[n,r]=e.shape,[o,s]=i.shape;if(r!==o)return;let a=this.field.add.bind(this.field),l=this.field.mul.bind(this.field),g=[];for(let u=0;u<n;u++)for(let c=0;c<s;c++){let d=this.field.zero;for(let I=0;I<r;I++)d=a(d,l(e.data[u*r+I],i.data[I*s+c]));g.push(d)}return jd(this.ce,{dtype:this.dtype,holdsFloat:e.holdsFloat||i.holdsFloat,shape:[n,s],data:g})}adjugateMatrix(){if(this.dtype==="bool"||this.rank!==2)return;let[e,i]=this.shape;if(e!==i)return;if(i===1)return jd(this.ce,{dtype:this.dtype,holdsFloat:this.holdsFloat,shape:[1,1],data:[this.field.one]});let n=this.field.neg.bind(this.field),r=[];for(let o=1;o<=i;o++)for(let s=1;s<=i;s++){let a=this.minor(s,o);if(a===void 0)return;r.push((o+s)%2===0?a:n(a))}return jd(this.ce,{dtype:this.dtype,holdsFloat:this.holdsFloat,shape:[i,i],data:r})}minor(e,i){if(this.dtype==="bool"||this.rank!==2)return;let[n,r]=this.shape;if(n!==r||r<2||e<1||e>r||i<1||i>r)return;let o=[];for(let s=0;s<r;s++)if(s!==e-1)for(let a=0;a<r;a++)a!==i-1&&o.push(this.data[s*r+a]);return jd(this.ce,{dtype:this.dtype,holdsFloat:this.holdsFloat,shape:[r-1,r-1],data:o}).determinant()}map1(e,i){return jd(this.ce,{dtype:this.dtype,holdsFloat:this.holdsFloat,shape:this.shape,data:this.data.map(n=>e(n,i))})}map2(e,i){let n=i.data;return jd(this.ce,{dtype:this.dtype,holdsFloat:this.holdsFloat||i.holdsFloat,shape:this.shape,data:this.data.map((r,o)=>e(r,n[o]))})}add(e){return Iee(this,i=>i.add.bind(i),e)}subtract(e){return Iee(this,i=>i.sub.bind(i),e)}multiply(e){return Iee(this,i=>i.mul.bind(i),e)}divide(e){return Iee(this,i=>i.div.bind(i),e)}power(e){return Iee(this,i=>(n,r)=>i.pow(n,r),e)}equals(e){if(this.rank!==e.rank||!this.shape.every((o,s)=>o===e.shape[s]))return!1;let i=this.field.equals.bind(this.field),n=this.field.cast.bind(this.field),r=this.dtype;return this.dtype!==e.dtype?!!this.data.every((o,s)=>i(o,n(e.data[s],r))):this.data.every((o,s)=>i(o,e.data[s]))}};

var cvn=class extends TV{dtype="float64";data;constructor(e,i){super(e,i),this.data=i.data}get isZero(){return this.data.every(e=>e===0)}},dvn=class extends TV{dtype="complex128";data;constructor(e,i){super(e,i),this.data=i.data}},Ivn=class extends TV{dtype="bool";data;constructor(e,i){super(e,i),this.data=i.data}},hvn=class extends TV{dtype="expression";data;constructor(e,i){super(e,i),this.data=i.data}};
var mvn=Si("indexed_collection<number>");


var k6e=1e5;

















var V6e;
var bvn=[0,-1,1,Math.PI,Math.E,-Math.PI,-Math.E,.5,-.5],yvn=41,vvn=1e3,Zvn=3;
var Gvn=new Set(["Add","Subtract","Negate","Multiply","Divide","Power","Sqrt","Root","Square","Exp","Ln","Log","Lb","Lg","Abs","Sign","Floor","Ceil","Round","Max","Min","Sin","Cos","Tan","Cot","Sec","Csc","Arcsin","Arccos","Arctan","Arctan2","Arccot","Sinh","Cosh","Tanh","Coth","Sech","Csch","Arsinh","Arcosh","Artanh","Arcoth","Arsech","Arcsch"]);

















var lmt=t=>t.tuple||t.color?4:1;


var Bvn=[["uint8",0,255],["int8",-128,127],["uint16",0,65535],["int16",-32768,32767],["uint32",0,4294967295],["int32",-2147483648,2147483647]],mee=Object.freeze({storage:"expression",tuple:!1,color:!1}),cLe=t=>({storage:t,tuple:!1,color:!1}),Nkt=Object.freeze({storage:"uint8",tuple:!0,color:!1}),Svn=Object.freeze({storage:"uint8",tuple:!1,color:!0});





var Pfi={Add:"add",Subtract:"add",Multiply:"multiply",Negate:"negate",Divide:"divide",Power:"power",Sqrt:"power",Root:"power",Square:"power"};



var Skt=new WeakMap;
var Mkt=new WeakMap;







var kvn=new Set(["Equal","NotEqual","Less","LessEqual","Greater","GreaterEqual","Max","Min","ElementMax","ElementMin","Sort","Clamp",...Object.keys(Pfi)]);














































var Kvn=new Set(["list","set","collection","indexed_collection","dictionary","tuple","record"]);













var dCi=class{constructor(e,i){this.node=e,this.name=i}node;name},Fkt=new WeakMap,YM=[];


var OO=Symbol("no-home");

var CZe=new WeakMap,$vn=Object.freeze([]);








var Dkt=new WeakMap,E6e=0;
var t2n=16,ILe=0;










var ZCe=new Set,Xkt=new WeakMap;









var f$=Symbol("not-callable"),Zmt=Symbol("unimplemented");






var O6e;













var m2n=64,hLe=!1,mLe=0,nV;















var fLe=new WeakSet;

var CLe=new WeakSet;




var Wge=new WeakSet,G2n=10,x2n=100;

var N2n=50,B2n=500;
var S2n=new Set(["Add","Subtract","Negate","Abs","Multiply","Divide","Square","Sqrt","Root","Power","Exp","Ln","Lb","Lg","Log","Sin","Cos","Tan","Cot","Sec","Csc","Arctan","Arcsin","Arccos","Sinh","Cosh","Tanh","Arsinh","Gamma","Erf","Erfc","Erfi","Zeta","Arcosh","Artanh"]);
var CP=new WeakSet;







var R2n=new Set(["Gamma","Erf","Erfc","Erfi","Zeta"]),jkt=1e-11;







var xmt=1e-6;




var $kt=new WeakMap;





var qkt=Math.log(2/Math.sqrt(Math.PI));















var Hx=new WeakMap,FCi=new WeakSet,Yge=new WeakMap,Vge=new WeakMap;


var DCi=0;







var sYt=new WeakSet;











var KCi=new WeakMap;

var Aoe;





var WR=[];





var Mmt=new WeakMap;

var ECi=16;


var X9=new WeakMap,VF=new WeakMap;







var _Ci;

var PO=new WeakMap,ine=new Set(["Floor","Ceil","Round","Truncate","Fract","Mod","Remainder","Chop","Sign","Heaviside","Less","LessEqual","Greater","GreaterEqual","Equal","NotEqual","IsPrime"]);




var Rmt=new WeakMap,t$e,i$e;

var jCi;








var PCi=new Set(["NaN","Indeterminate","PositiveInfinity","NegativeInfinity","ComplexInfinity"]);

var FF=class extends Error{constructor(e,i,n,r,o){super(o?`Operator Definition "${e}": the body writes outside the function (an assignment to an outer variable, or an assumption), which requires declaring the \`scope\` effect — e.g. \`function ${e}(…) scope { … }\` or a \`(…) scope -> …\` signature. Inferred effects: \`${oS(n)}\``:`Operator Definition "${e}": the body infers the effects \`${oS(n)}\`, which the declared effects \`${oS(i)}\``+(r===void 0?"":` (declared at \`${r.toString()}\`)`)+" do not cover"),this.symbol=e,this.declared=i,this.inferred=n,this.declaredAt=r,this.scopeDefault=o}symbol;declared;inferred;declaredAt;scopeDefault;name="EffectContractError"};



























var xZn=new Set(["Flatten","SetFrom","TupleFrom","Max","Min","GCD","LCM","ListFrom","Sum","Product"]);





var yLe=0;








var jX=new WeakMap,kZn=8;

var kZ;




var IYt=new WeakMap;
var FZn=class{constructor(e,i,n,r,o,s,a,l,g){this.ce=e,this.state=i,this.params=n,this.paramTypes=r,this.captured=o,this.localLiterals=s,this.selfName=a,this.depth=l,this.expanding=g}ce;state;params;paramTypes;captured;localLiterals;selfName;depth;expanding;seen=new Map;localLiteralsGen=0;dischargedSubwalks=new Map;sequence(e,i){let n=new Set(i.declared);for(let r of e)if(this.visit(r,{declared:n}),y(r,"Declare")||y(r,"DefineFunction")){for(let o of IBe(r))o!==void 0&&n.add(o);this.recordLocalLiteral(r,1)}else y(r,"Assign")&&this.recordLocalLiteral(r,1)}recordLocalLiteral(e,i){if(!y(e))return;let n=Se(e.ops[0]);if(n===void 0)return;let r=y(e,"Declare"),o=e.ops.slice(i);for(let[s,a]of o.entries()){let l=y(a,"Function")?a:r&&s===o.length-1?Tmt(a,"value"):void 0;if(l===void 0||!y(l,"Function"))continue;let g=r?zZn(this.ce,e):void 0,u=this.localLiterals.get(n);(u===void 0||u.literal!==l||!KZn(u.stated,g))&&this.localLiteralsGen++,this.localLiterals.set(n,{literal:l,stated:g});return}}visit(e,i){if(this.state.effects==="any"&&this.state.readsRandomFrame&&this.state.draws&&this.state.unresolvedHead||!y(e)&&!Oi(e))return;let n=this.seen.get(e),r=n?.get(this.state),o=r?.get(i.declared);if(o!==void 0&&o.size===i.declared.size&&o.gen===this.localLiteralsGen)return;if(n===void 0&&(n=new Map,this.seen.set(e,n)),r===void 0&&(r=new Map,n.set(this.state,r)),r.set(i.declared,{size:i.declared.size,gen:this.localLiteralsGen}),Oi(e)){for(let g of e.values)this.visit(g,i);return}if(!y(e))return;let s=e.operator;if(s==="Function")return;if(i=RZn(e,i),s==="Block"){this.sequence(e.ops,i);return}if(s==="Apply"||s==="ApplyWhole"){let g=e.ops[0];if(g!==void 0)if(y(g,"Function")){let u=jX.get(this.state);u===void 0&&(u=new Map,jX.set(this.state,u));let c=u.get(g);(c===void 0||c>this.depth+1)&&(u.set(g,this.depth+1),nne(this.ce,g,this.state,this.selfName,this.depth+1,this.expanding))}else this.applyNamed(Se(g));this.projectOperands(s,e.ops,1);for(let u of e.ops.slice(1))this.visit(u,i);return}if(s==="Assign"){if(this.cellStore(e,i)){for(let u of e.ops.slice(1))this.visit(u,i);return}let g=this.propertyStoreTarget(e);g!==void 0?(this.state.effects=tI(this.state.effects,["state"]),(g.protocol!==void 0||!this.layoutOwns(g.receiver,g.name))&&(this.state.consultsRegistry=!0,this.state.effects=tI(this.state.effects,QNe(this.ce,g.name,"set",g.protocol)))):this.scopeWrite(e,i,!0);for(let u of e.ops.slice(1))this.visit(u,i);return}if(s==="AddTo"){if(!this.cellStore(e,i)){this.scopeWrite(e,i,!0);let g=e.ops[0];if(y(g,"At"))for(let u of g.ops.slice(1))this.visit(u,i)}for(let g of e.ops.slice(1))this.visit(g,i);return}if(s==="ProtocolProperty"){let g=e.ops.length>=4;g&&(this.state.effects=tI(this.state.effects,["state"]));let u=e.ops[1];if(dt(u)){this.state.consultsRegistry=!0;let c=e.ops[0];this.state.effects=tI(this.state.effects,QNe(this.ce,u.string,g?"set":"get",dt(c)?c.string:Se(c)))}for(let c of e.ops)this.visit(c,i);return}if(s==="MatchCase"){let{captures:g}=pZn(e.ops[0]),u=g.length===0?i:{declared:new Set([...i.declared,...g])};this.visit(e.ops[0],i);for(let c of e.ops.slice(1))this.visit(c,u);return}if(s==="Declare"){for(let g of e.ops.slice(1))this.visit(g,i);return}if(s==="Assume"){this.state.effects=tI(this.state.effects,["scope"]),this.state.escapingWrite=!0;for(let g of e.ops)this.visit(g,i);return}if(s==="DefineFunction")return;if(s==="MemberCall"){let g=e.ops[1];if(dt(g)&&PIi(g.string,rne(this.ce,g.string))){let u=[e.ops[0],...e.ops.slice(2)];this.applyNamed(g.string),this.projectOperands(g.string,u,0);for(let c of u)this.visit(c,i);return}}this.applyNamed(s),this.projectOperands(s,e.ops,0);let a=rne(this.ce,s),l=a?.lazy?a.discharges:void 0;if(l===void 0){for(let g of e.ops)this.visit(g,i);return}for(let g=0;g<e.ops.length;g++){let u=e.ops[g],c=ACi(l[g],u);if(c===void 0||c.length===0){this.visit(u,i);continue}this.visitDischarged(u,i,c)}}visitDischarged(e,i,n){let r=this.state,o=this.dischargedSubwalks.get(e)?.get(i.declared),s;if(o!==void 0&&o.size===i.declared.size&&o.gen===this.localLiteralsGen)s=o.result;else{let l=this.localLiteralsGen;s={effects:void 0,readsRandomFrame:!1,draws:!1,unresolvedHead:!1,escapingWrite:!1,consultsRegistry:!1},this.state=s;try{this.visit(e,i)}finally{this.state=r}if(this.localLiteralsGen===l){let g=this.dischargedSubwalks.get(e);g===void 0&&(g=new Map,this.dischargedSubwalks.set(e,g)),g.set(i.declared,{size:i.declared.size,gen:l,result:s})}}let a=CF(s.effects,n);a!==void 0&&a!=="any"&&!yM(a)&&(r.effects=tI(r.effects,a)),r.readsRandomFrame||=s.readsRandomFrame,r.draws||=s.draws,r.unresolvedHead||=s.unresolvedHead,r.escapingWrite||=s.escapingWrite&&!n.includes("scope"),r.consultsRegistry||=s.consultsRegistry}projectOperands(e,i,n){let r=rne(this.ce,e);if(!(r!==void 0&&r.invokesNone))for(let o=n;o<i.length;o++){if(r!==void 0&&!r.invokesAt(o))continue;let s=i[o],a=y(s,"Function"),l=Se(s);if(!a&&(l===void 0||!(this.params.has(l)||this.localLiterals.has(l)||l===this.selfName||this.isFunctionValued(l)||Xmt(r))))continue;let g=()=>{a?nne(this.ce,s,this.state,this.selfName,this.depth+1,this.expanding):this.applyNamed(l)};this.state.escapingWrite||this.provesInvocation(e,i,o,n)?g():this.withoutProof(g)}}provesInvocation(e,i,n,r){let o=e,s=i,a=n;if(r===1){let g=i[0];if(s=i.slice(1),a=n-1,y(g,"Function"))return $Q(this.ce,g,s,a);let u=Se(g);if(u===void 0)return!1;o=u}if(this.params.has(o))return!1;let l=this.localLiterals.get(o);return l!==void 0?$Q(this.ce,l.literal,s,a):r0i(this.ce,o,s,a,!1)}withoutProof(e){let i=this.state,n={...i,escapingWrite:!1},r=jX.get(i),o=new Map(r);jX.set(n,o),this.state=n;try{e()}finally{this.state=i}if(i.effects=tI(i.effects,n.effects),i.readsRandomFrame||=n.readsRandomFrame,i.draws||=n.draws,i.unresolvedHead||=n.unresolvedHead,i.consultsRegistry||=n.consultsRegistry,!n.escapingWrite&&o.size>0)if(r===void 0)jX.set(i,o);else for(let[s,a]of o){let l=r.get(s);(l===void 0||l>a)&&r.set(s,a)}}isFunctionValued(e){let i=QQ(this.ce,e);if(i===void 0)return!1;if("operator"in i)return!0;let n=i.value.type?.type;return n!==void 0&&q3e(n)}applyNamed(e){if(e===void 0)return;if(this.params.has(e)){let r=this.params.get(e);r!==null&&this.noteContributorEffects(r);return}let i=this.localLiterals.get(e);if(i!==void 0){if(i.stated!==void 0){this.noteContributorEffects(i.stated);return}nne(this.ce,i.literal,this.state,this.selfName,this.depth+1,this.expanding);return}if(e===this.selfName)return;let n=rne(this.ce,e);if(n===void 0){let r=LZn(this.ce,e);if(r==="undeclared"){this.state.effects="any",this.state.unresolvedHead=!0;return}if(r===void 0&&!this.expanding.has(e)){let o=hBe(this.ce,e),s=o?.literal,a=o?.home;if(a===void 0&&(s!==void 0||EZn(this.ce,e))&&(this.state.consultsRegistry=!0),s!==void 0){let l=jX.get(this.state);l===void 0&&(l=new Map,jX.set(this.state,l));let g=l.get(s);if(g!==void 0&&g<=this.depth+1)return;l.set(s,this.depth+1),this.expanding.add(e);try{nne(this.ce,s,this.state,this.selfName,this.depth+1,this.expanding,a)}finally{this.expanding.delete(e)}return}}this.noteContributorEffects(r);return}n._deriveEffects!==void 0&&(this.state.consultsRegistry=!0),n.readsRandomFrame===!0&&(this.state.readsRandomFrame=!0),n.drawsRandom===!0&&(this.state.draws=!0),this.noteContributorEffects(n.effects)}propertyStoreTarget(e){let i=e.ops[0];if(y(i,"ProtocolProperty")&&i.ops.length===3){let o=i.ops[1],s=i.ops[2];if(!dt(o)||s===void 0)return;let a=i.ops[0];return{receiver:s,name:o.string,protocol:dt(a)?a.string:Se(a)}}if(!y(i,"Field"))return;let n=i.ops[1],r=i.ops[0];if(!(!dt(n)||r===void 0)&&vmt(this.receiverType(r)))return{receiver:r,name:n.string}}layoutOwns(e,i){let n=this.receiverType(e);return n===void 0?!1:Cw(n)?.elements[i]!==void 0}receiverType(e){if(e===void 0)return;let i=Se(e);if(i!==void 0)return this.paramTypes.get(i);if(y(e,"Field")){let n=this.receiverType(e.ops[0]),r=e.ops[1];return n===void 0||!dt(r)?void 0:Cw(n)?.elements[r.string]}if(y(e,"At")){let n=this.receiverType(e.ops[0]);return n===void 0?void 0:xi(n)}}cellStore(e,i){let n=e.ops[0];if(!y(n,"At")||n.nops<2)return!1;let r=n.ops[0],o=Se(r),s;if(o!==void 0){if(s=this.paramTypes.get(o),s===void 0&&i.declared.has(o))s=l2n(r,o);else if(s===void 0){let l=QQ(this.ce,o);l!==void 0&&"value"in l&&(s=l.value.type.type)}}else s=this.receiverType(r);let a=yCi(s,n.nops-1,o!==void 0);if(e.operator==="AddTo"&&!a.state)return!1;a.state&&(this.state.effects=tI(this.state.effects,["state"])),a.scope&&this.scopeWrite(e,i,!0),o===void 0&&this.visit(r,i);for(let l of n.ops.slice(1))this.visit(l,i);return!0}scopeWrite(e,i,n){let r=IBe(e);n&&r.length>0&&r.every(o=>o!==void 0&&i.declared.has(o)&&!this.captured.has(o))||(this.state.effects=tI(this.state.effects,["scope"]),this.state.escapingWrite=!0)}noteContributorEffects(e){this.state.effects=tI(this.state.effects,e),Array.isArray(e)&&e.includes("scope")&&(this.state.escapingWrite=!0)}};




var hYt=new WeakMap,bP=[],GCe;












var pYt=new WeakMap;



var a0i=new WeakSet;


var fYt=new WeakMap;


var boe,E1;






var zmt=a$e(),l$e={evaluate:a$e(),N:a$e()},h0i=[zmt,l$e.evaluate,l$e.N],hK=0,$Zn=64;








var eVe=new WeakMap,g$e=new WeakMap,ewn=typeof process<"u"&&gNe?.CE_DEBUG_DEPS!==void 0&&gNe.CE_DEBUG_DEPS!=="0";
var mBe=!1;

var EL=1e5;












var tVe=["cycle","reentrantSignature","iterationLimit","lazyValueProvisional","cellProvisional"];









var Lmt=new WeakSet;






var fwn=8;












var N0i=new WeakMap,B0i=new WeakMap,S0i=new WeakSet;







var Zwn={listElementCheck:!0},wwn={listElementCheck:!0,literalApplication:!0},Gwn={listElementCheck:!0,literalApplication:!0,mapElement:!0},one;
var W0i;
var R0i=new WeakSet;
var k0i=new WeakMap;
var V0i=new WeakMap;









var vLe,ZLe=!1;

var wLe=new WeakSet;



var pee=0,sne=[];


var h$e,wYt=2;





































var NYt=new WeakMap;


var U0i=new WeakSet;







var f$e=new WeakSet;









var ept=new WeakMap;
var oGn=new Set(["Assign","AddTo","Declare"]);

var tAi=new WeakSet;
var iAi=new WeakMap,GZe=0;



var ABe=1,nAi=2,y$e=4,nO=8;







var NLe={substitutes:!0};

















var G$e=class{constructor(e){this.literal=e}literal;name="SymbolicRecursion"},JV=new Map,uAi=new WeakMap,cAi=new WeakSet;

var x$e=[];

var B$e=new WeakMap,ST=new Map;
var NZe=new WeakMap;




var Ix=class{name="UnavoidableCapture"};


var zge=new WeakMap;







var XYt=new WeakMap;





var xGn=new Set(["Add","Multiply","List","And","Or","Implies","Nand","Nor"]),NGn=new Set(["Limits","Tuple","Triple","Pair","Single","Element"]);

var MGn=new Set(["Block","If","Which","Equal","NotEqual","Less","LessEqual","Greater","GreaterEqual","IdenticallyEqual"]);



var pAi=new WeakSet;



var sS=new Map;






var VGn=4096;















var JYt=new WeakMap;


var KGn=8,vAi=new WeakMap,ZAi=new WeakMap;








var ju={IsCollection:1,IsIndexedCollection:2,IsLazyCollection:4,IsEmptyCollection:8,IsFiniteCollection:16,Count:32,Contains:64,IndexWhere:128,SubsetOf:256,Get:512,N:1024,Sgn:2048,IsFinite:4096,IsNaN:8192,IsInfinity:16384,IsOdd:32768,IsEven:65536,Re:1<<17,Im:1<<18,BignumRe:1<<19,BignumIm:1<<20,Is:1<<21,Each:1<<22,Dereference:1<<23,IsEnumerableCollection:1<<24,ObjectSlots:1<<25},wBe=new Map;

var eu=-1,OYt={At:0},jGn=32,Y$e=[new Map];

var UGn=new Set(["Pi","ExponentialE","ImaginaryUnit","GoldenRatio","EulerGamma","CatalanConstant","MachineEpsilon"]);





var qGn={__proto__:null,True:"true",False:"false",Nothing:"nothing",Missing:"missing"};
var UYt={__proto__:null,PositiveInfinity:"+oo",NegativeInfinity:"-oo",ComplexInfinity:"~oo",NaN:"NaN",Indeterminate:"NaN",Pi:"pi",ExponentialE:"e",ImaginaryUnit:"i",ContinuationPlaceholder:"...",alpha:"alpha",beta:"beta",gamma:"gamma",delta:"delta",epsilon:"epsilon",epsilonSymbol:"varepsilon",zeta:"zeta",eta:"eta",theta:"theta",thetaSymbol:"vartheta",iota:"iota",kappa:"kappa",lambda:"lambda",mu:"mu",nu:"nu",xi:"xi",omicron:"omicron",pi:"pi",rho:"rho",sigma:"sigma",tau:"tau",upsilon:"upsilon",phi:"phi",phiSymbol:"varphi",chi:"chi",psi:"psi",omega:"omega",Gamma:"Gamma",Delta:"Delta",Theta:"Theta",Lambda:"Lambda",Xi:"Xi",Sigma:"Sigma",Upsilon:"Upsilon",Phi:"Phi",Psi:"Psi",Omega:"Omega"},QYt={__proto__:null,Add:[(t,e)=>{let i=[...$Gn(t.ops)];return i.length===2&&i[0].operator==="Negate"&&i[1].operator!=="Negate"&&E(i[1])&&!i[1].isNegative&&(i=[i[1],i[0]]),i.reduce((n,r)=>{if(y(r,"Negate")){let o=e(r.op1,12);return n===""?`-${o}`:o.startsWith("+")?`${n} - ${o.substring(1)}`:o.startsWith("-")?`${n} + ${o.substring(1)}`:`${n} - ${o}`}return $Yt(n,e(r,10))},"")??""},11],Negate:[(t,e)=>{let i=t,n=e(i.op1,14),r=i.op1?.operator;return r==="Power"||r==="Square"?`-(${n})`:`-${n}`},14],Subtract:[(t,e)=>t.ops.reduce((i,n)=>{let r=e(n,10);return i===""?r:r.startsWith("-")?`${i} - (${r})`:`${i} - ${r}`},"")??"",11],Multiply:[(t,e)=>{let i=t;if(i.nops===2){let n=i.op1;if(E(n)){let r=n.numericValue;typeof r!="number"&&r.isComplex&&MLe(e(i.op2,12),$Yt(r.re.toString(),`${r.im}i`));let o=i.op2;if((U(o)||o.operator==="Power"||o.operator==="Square"||typeof vP[o.operator]=="string")&&sL(r)&&r[0]===1){let s=r[1];return`${e(o,12)}/${s}`}return MLe(e(i.op1,12),e(i.op2,12))}}return i.ops.reduce((n,r)=>MLe(n,e(r,12)),"")},12],Divide:["/",13],Power:[(t,e)=>{let i=t,n=e(i.op2,14);if(n==="1")return e(i.op1,15);if(n==="(1/2)"||n==="1/2")return`sqrt(${e(i.op1)})`;if(n==="-1/2"||n==="(-1/2)")return`1 / sqrt(${e(i.op1)})`;let r=WAi(i.op1,e);return n.length===1?`${r}^${n}`:`${r}^${Pm(n)}`},15],Equal:["==",8],NotEqual:["!=",8],Same:["===",8],LessEqual:["<=",9],GreaterEqual:[">=",9],Less:["<",9],Greater:[">",9],And:["&&",4],Or:["||",3],Not:["!",14]},vP={__proto__:null,Abs:(t,e)=>`|${e(t.op1)}|`,Norm:(t,e)=>`||${e(t.op1)}||`,InterpolatingFunction:(t,e)=>{let i=t,n=i.op1,r="";if(n.operator==="List"&&n.nops>0){let s=n.ops[0],a=n.ops[n.nops-1],l=s.ops?.[0]?.re,g=a.ops?.[0]?.re,u=a.ops?.[1]?.re;Number.isFinite(l)&&g!==void 0&&u!==void 0&&Number.isFinite(g+u)&&(r=`[${Math.round(l*1e6)/1e6}, ${Math.round((g+u)*1e6)/1e6}]`)}let o=i.nops>1?`(${e(i.ops[1])})`:"";return`InterpolatingFunction_${r}${o}`},Sin:"sin",Cos:"cos",Tan:"tan",Sec:"sec",Csc:"csc",Cot:"cot",Arcsin:"arcsin",Arccos:"arccos",Arctan:"arctan",Arcsec:"arcsec",Arccsc:"arccsc",Arccot:"arccot",Sinh:"sinh",Cosh:"cosh",Tanh:"tanh",Sech:"sech",Csch:"csch",Coth:"coth",Arsinh:"arsinh",Arcosh:"arcosh",Artanh:"artanh",Arsech:"arsech",Arcsch:"arcsch",Arcoth:"arcoth",Ceil:"ceil",Exp:"exp",Factorial:(t,e)=>{let i=e(t.op1,12);return/^[A-Za-z_][A-Za-z0-9_]*$/.test(i)||/^\d+(\.\d+)?$/.test(i)||MAi(i)?`${i}!`:`${Pm(i)}!`},Floor:"floor",Log:"log",Ln:"ln",Log10:"log10",Sqrt:"sqrt",Root:(t,e)=>{let i=t,n=i.op1,r=i.op2;return E(r)&&r.isExact&&r.isSame(2)?`sqrt${Pm(e(n))}`:`root${Pm(e(r))}${Pm(e(n))}`},Square:(t,e)=>`${WAi(t.op1,e)}^2`,Det:"det",Dim:"dim",Mod:"mod",Quantity:(t,e)=>{let i=t;return`${y(i.op1,"Measurement")||y(i.op1,"Add")||y(i.op1,"Subtract")?`(${e(i.op1)})`:e(i.op1)} ${RT(i.op2,e)}`},GCD:"gcd",LCM:"lcm",Lub:"lub",Glb:"glb",Max:"max",Min:"min",IndexedSequence:(t,e)=>{let i=t,n=i.op1,r=y(n)&&n.operator.length>1&&n.operator.endsWith("_")&&n.nops===1?`${n.operator.slice(0,-1)}_${e(n.op1)}`:e(n),o=e(i.op2),s=e(i.op3),a=i.ops[3]?e(i.ops[3]):"";return`{${r} : ${o} = ${s}..${a}}`},Measurement:(t,e,i)=>{let[n,r]=t.ops;if(!r)return e(n);let o=Zr(n.json),s=Zr(r.json);if(o!==null&&s!==null&&Number.isFinite(o)&&Number.isFinite(s)&&s>0){let{value:a,error:l}=Uui(o,s,i?.digits);return`${a} ± ${l}`}return`${e(n)} ± ${e(r)}`},Sum:(t,e)=>SLe(t,"sum",e),Product:(t,e)=>SLe(t,"prod",e),Integrate:(t,e)=>SLe(t,"int",e),Limit:(t,e)=>{let i=t,[n,r]=i.ops;if(y(n,"Function")){let o=n.ops.slice(1),s=n.op1??n,a=null;return o.length===1&&(a=o[0]),a?`lim_(${e(a)} -> ${e(r)}) ${e(s)}`:`lim_(${e(r)}) ${e(s)}`}else if(U(n))return`lim_(x -> ${e(r)}) ${e(n)}(x)`;return"lim"},Delimiter:(t,e)=>{let i=t,n=dt(i.ops[1])?i.ops[1].string:void 0;return e1n(i.ops[0],n,e)},Sequence:(t,e)=>{let i=t;return i.nops===0?"Sequence()":i.ops.map(n=>e(n)).join(" ")},List:(t,e)=>`[${t.ops.map(i=>e(i))}]`,Dictionary:(t,e)=>{let i=r=>`"${F$e(r)}"`,n=[];if(Oi(t))for(let[r,o]of t.entries)n.push(`${i(r)} -> ${e(o)}`);else if(y(t))for(let r of t.ops)if(y(r)&&r.operator==="Spread"&&r.nops===1)n.push(`...${e(r.op1)}`);else if(y(r)&&r.nops===2){let o=dt(r.op1)?i(r.op1.string):U(r.op1)?i(r.op1.symbol):e(r.op1);n.push(`${o} -> ${e(r.op2)}`)}else n.push(e(r));return n.length===0?"{->}":`{${n.join(", ")}}`},Single:(t,e)=>`(${t.ops.map(i=>e(i)).join(", ")})`,Pair:(t,e)=>`(${t.ops.map(i=>e(i)).join(", ")})`,Triple:(t,e)=>`(${t.ops.map(i=>e(i)).join(", ")})`,Tuple:(t,e)=>`(${t.ops.map(i=>e(i)).join(", ")})`,Block:(t,e)=>{let i=t;return i.nops===0?"{}":i.nops===1?`{${e(i.op1)}}`:`{    ${i.ops.map(n=>e(n)).join(`;
     `)}
    }`},EvaluateAt:(t,e)=>{let i=t,n=i.op1,r=i.ops.slice(1);return r.length===0?e(n):r.length===1?`(${e(n)})|_(${e(r[0])})`:r.length===2?`(${e(n)})|_(${e(r[0])})^(${e(r[1])})`:`(${e(n)})|_(${r.map(o=>e(o)).join(", ")})`},Function:(t,e,i)=>{let n=t,r=n.ops.slice(1),o=a=>y(a,"Typed")?a.op1:a,s=()=>r.map(a=>y(a,"Optional")?`${e(o(a.op1))} = ${e(a.op2)}`:e(o(a))).join(", ");return y(n.op1,"Block")?n.op1.nops===0?`(${s()}) => {}`:n.op1.nops===1?r.length===1&&U(r[0],"_1")&&!n.op1.symbols.includes("_")?`(_) => ${Kge(o(n.op1.op1),{...i,symbols:{...i?.symbols,_1:"_"}})}`:`(${s()}) => ${e(o(n.op1.op1))}`:`(${s()}) => {
    ${n.op1.ops.map(a=>e(o(a))).join(`;
     `)}
}`:`(${s()}) => ${e(o(n.op1))}`},Domain:t=>JSON.stringify(t.json),Error:(t,e)=>{let i=t,n=ML(i),r=n.length===2&&dt(n[0])?[`"${n[0].string}"`,e(n[1])]:n.map(o=>e(o));return r.push(...O0n(i).map(o=>`"${Cmi(o.operator,o.length,o.index)}"`)),`Error(${r.join(", ")})`},LatexString:t=>{let e=t;return`"${dt(e.op1)?e.op1.string:""}"`}};


var SAi=9;
















var YAi;
var BZe;
var VAi;
var X$e;
var FAi;
var qYt=["Multiply","Power","Negate","Divide"],e3t=new Set(["Comprehension","Map","Filter","Zip","Tabulate","Range","Linspace"]),t3t=new WeakMap;




var JL=Object.freeze([5,5]);
var Ss=class ane{_kind="expression";get _literalType(){}#e;get engine(){return this.#e}verbatimLatex;sourceOffsets;parseDiagnostics;_unshared(){return this}#t=void 0;get _parseScope(){return this.#t}set _parseScope(e){this.#t=e}_retainParseScope(e){let i=[[this,e]],n=new Set;for(;i.length;){let[r,o]=i.pop();if(n.has(r)||(n.add(r),!y(r)&&r.isCanonical))continue;let s=r,a=s._parseScope??o;if(s._parseScope=a,y(r)){let l=r.localScope??a;for(let g of r.ops)i.push([g,l])}}}_withParseScope(e){let i=this._parseScope;if(!i)return e();for(let r=this.engine.context.lexicalScope;r;r=r.parent)if(r===i){let o=e();return o._retainParseScope(this.engine.context.lexicalScope),o}let n=this.engine._inScope(i,e);return n._retainParseScope(i),n}constructor(e,i){this.#e=e,i?.latex!==void 0&&(this.verbatimLatex=i.latex),i?.sourceOffsets!==void 0&&(this.sourceOffsets=i.sourceOffsets)}valueOf(){try{if(this.symbol==="True")return!0;if(this.symbol==="False")return!1;if(this.symbol==="NaN")return NaN;if(this.symbol==="PositiveInfinity")return 1/0;if(this.symbol==="NegativeInfinity")return-1/0;if(this.symbol==="ComplexInfinity")return"~oo";if(this.isInfinity){if(this.isPositive===!0)return 1/0;if(this.isNegative===!0)return-1/0;if(this.isNonNegative===!0)return 1/0;if(this.isNonPositive===!0)return-1/0;if(this.isExtendedReal===!1)return"~oo"}return typeof this.string=="string"?this.string:typeof this.symbol=="string"?this.value?.valueOf()??this.symbol:Kge(this)}catch(e){if(e instanceof Bn){let i=e.message??"<canceled>";return e.cause?`${i}: ${e.cause}`:`${i}`}return e instanceof Error&&e.message?e.message:"<error>"}}[Symbol.toPrimitive](e){if(e==="number"){let i=this.valueOf();return typeof i=="number"?i:null}return this.toString()}toString(){return DAi(this)}get latex(){if(this.isLazyCollection&&this.symbol===void 0&&!e3t.has(this.operator))try{let d=this.evaluate({materialization:JL});if(!d.isLazyCollection)return d.latex}catch(d){if(d instanceof Bn)throw d}let e=this.engine,i=e._requireLatexSyntax(),n=e.latexOptions,r=!e._hasShadowedParameterFrame(),o=e._cacheGeneration(),s=e.context.lexicalScope,a=e._evalContextStack.length,l=r?t3t.get(this):void 0;if(l!==void 0&&l.generation===o&&l.scope===s&&l.depth===a&&l.syntax===i&&l.dictionary===i.dictionary&&l.options===n&&I1n(n,l.optionValues))return l.latex;let g={prettify:!0,digits:n.digits??"auto",repeatingDecimal:i3t(e),_referenceJson:ukt,_display:!0},u=this.toMathJson(g),c=i.serialize(u,D$e(e,void 0,this,g));return r&&e._cacheGeneration()===o&&!_w(this)&&t3t.set(this,{latex:c,generation:o,scope:s,depth:a,syntax:i,dictionary:i.dictionary,options:n,optionValues:d1n(n)}),c}toLatex(e){if(e?.verbatim===!0&&this.verbatimLatex!==void 0)return this.verbatimLatex;let i=e?.materialization!==void 0;if(e?.materialization!==!1&&this.isLazyCollection&&this.symbol===void 0&&(i||!e3t.has(this.operator)))try{let o=this.evaluate({materialization:e?.materialization??JL});if(!o.isLazyCollection)return o.toLatex(e)}catch(o){if(o instanceof Bn)throw o}let n={prettify:e?.prettify??!0,digits:e?.digits??this.engine.latexOptions.digits??"auto",repeatingDecimal:i3t(this.engine,e),_referenceJson:ukt,_display:!0},r=this.toMathJson(n);return this.engine._requireLatexSyntax().serialize(r,D$e(this.engine,e,this,n))}toJSON(){return this.json}toMathJson(e){let i={exclude:[],shorthands:["function","symbol","string","number","dictionary"],metadata:[],digits:"max",repeatingDecimal:!1,prettify:!0};e&&(typeof e.shorthands=="string"&&e.shorthands==="all"||e.shorthands?.includes("all")?i.shorthands=["function","symbol","string","number","dictionary"]:Array.isArray(e.shorthands)&&(i.shorthands=e.shorthands),typeof e.metadata=="string"&&e.metadata==="all"||e.metadata?.includes("all")?i.metadata=["latex","wikidata","sourceOffsets"]:Array.isArray(e.metadata)&&(i.metadata=e.metadata),e.digits!==void 0&&(i.digits=e.digits));let n={...i,...e,digits:i.digits,shorthands:i.shorthands,metadata:i.metadata},r=e?.objects;if(r!==void 0){let o=e._referenceJson;n._referenceJson=o===void 0?r:s=>r(s)??o(s)}return YAi(this.engine,this,n)}print(){let e=console.info;e?.(this.toString())}get isStructural(){return!0}get canonical(){return this}get structural(){return this}get isValid(){return!0}get isPure(){return this.effects===void 0}get effects(){}get isConstant(){return!0}get isNumberLiteral(){return!1}get numericValue(){}toNumericValue(){return[this.engine._numericValue(1),this]}get isEven(){}get isOdd(){}get re(){return NaN}get im(){return NaN}get bignumRe(){}get bignumIm(){}get sgn(){}get isPositive(){}get isNonNegative(){}get isNegative(){}get isNonPositive(){}neg(){return this.engine.NaN}inv(){return this.engine.NaN}abs(){return this.engine.NaN}add(e){return this.engine.NaN}sub(e){return this.add(e.neg())}mul(e){return this.engine.NaN}div(e){return this.engine.NaN}pow(e){return this.engine.NaN}root(e){return this.engine.NaN}sqrt(){return this.engine.NaN}ln(e){return this.engine.NaN}get numerator(){return this}get denominator(){return this.engine.One}get numeratorDenominator(){return[this,this.engine.One]}toRational(){return null}factors(){return[this]}polynomialCoefficients(e){let i;if(e===void 0){let r=this.unknowns;if(r.length!==1)return;i=[r[0]]}else if(typeof e=="string")i=[e];else{if(e.length===0)return;i=e}for(let r of i)if(X$e(this,r)<0)return;let n=VAi(this,i[0]);if(n!==null)return n.reverse()}polynomialRoots(e){if(e===void 0){let i=this.unknowns;if(i.length!==1)return;e=i[0]}if(!(X$e(this,e)<0))return FAi(this,e)}is(e,i){if(this.isSame(e))return!0;let n=i??this.engine.tolerance,r=xkt(this,e,n);if(r!==void 0)return r;if(BZe&&h1n(this,e)){let o=BZe(this);if(o!==this&&o.isSame(e))return!0;if(e instanceof ane){let s=BZe(e);if(o.isSame(s))return!0}}if(e instanceof ane&&U(e)){let o=e.value;if(o&&o!==e)return this.is(o,i)}if(e instanceof ane&&(RF(this)||RF(e))){let o=Ak(this.evaluate(),e.evaluate(),{tolerance:n});if(o===!0||o===!1)return o}if(this.freeVariables.length>0)return!1;if(typeof e=="number"||typeof e=="bigint"){let o=this.N();if(o===this||!E(o))return!1;let s=i??this.engine.tolerance,a=o.re,l=o.im;return typeof e=="number"?Number.isNaN(e)?Number.isNaN(a):Number.isFinite(e)?Math.abs(a-e)<=s&&Math.abs(l)<=s:a===e:Math.abs(a-Number(e))<=s&&Math.abs(l)<=s}if(e instanceof ane){if(e.freeVariables.length>0)return!1;let o=this.N(),s=e.N(),a=xkt(o,s,n);if(a!==void 0)return a;if(!E(o)||!E(s))return!1;let l=i??this.engine.tolerance;return Math.abs(o.re-s.re)<=l&&Math.abs(o.im-s.im)<=l}return!1}isSame(e){if(typeof e=="number"||typeof e=="bigint"||e==null)return!1;if(typeof e=="boolean"){let i=this.value;return e===!0?U(i,"True"):e===!1?U(i,"False"):!1}if(typeof e=="string"){let i=this.value;return dt(i)||yo(i)?i.string===e:!1}return xw(this,e)}isEqual(e){if(this.engine._opensOperation(!1))return this.engine._withOperation(typeof e=="number"?this:[this,e],()=>this.isEqual(e));let i=Che(this,e);if(i!==void 0)return i;if(this.symbol!==void 0&&this.isGreaterEqual(e)===!0&&this.isLessEqual(e)===!0||typeof e!="number"&&U(e)&&e.isGreaterEqual(this)===!0&&e.isLessEqual(this)===!0)return!0}isIdenticallyEqual(e){return NCi(this,e)}isLess(e){let i=O5(this,e);if(i==="<")return!0;if(i===">"||i===">="||i==="=")return!1}isLessEqual(e){let i=O5(this,e);if(i==="<"||i==="<="||i==="=")return!0;if(i===">")return!1}isGreater(e){let i=O5(this,e);if(i===">")return!0;if(i==="<"||i==="<="||i==="=")return!1}isGreaterEqual(e){let i=O5(this,e);if(i===">"||i===">="||i==="=")return!0;if(i==="<")return!1}get symbol(){}get tensor(){}get string(){}getSubexpressions(e){return m1n(this,e)}get subexpressions(){return this.getSubexpressions("")}get symbols(){let e=new Set;return lne(this,e),Array.from(e).sort()}get unknowns(){let e=new Set;return p1n(this,e),Array.from(e).sort()}get freeVariables(){return this.unknowns}get defines(){let e=new Set;return TAi(this,e),Array.from(e).sort()}get referencedFunctions(){let e=new Set;return C1n(this,e),Array.from(e).sort()}get references(){let e=new Set;VI(this,e,e,new Map,"references");for(let i of lpt(this))e.delete(i);return Array.from(e).sort()}get errors(){return this.getSubexpressions("Error")}get isFunctionExpression(){return!1}get ops(){}get isScoped(){return!1}get localScope(){}get nops(){return 0}get op1(){return this.engine.Nothing}get op2(){return this.engine.Nothing}get op3(){return this.engine.Nothing}get isNaN(){}get isInfinity(){}get isFinite(){}get shape(){return[]}get rank(){return 0}subs(e,i){return i?.canonical===!0?this.canonical:this}map(e,i){return this._withParseScope(()=>this._mapInParseScope(e,i))}_mapInParseScope(e,i){if(!this.ops)return e(this);let n=i?.canonical===void 0&&!this.isCanonical&&this.isStructural,r=i?.canonical??this.isCanonical,o=i?.recursive??!0,s=this.ops.map(l=>o?l.map(e,i):e(l));if((r===!0?this.isCanonical:n||r===!1&&!this.isCanonical&&!this.isStructural)&&s.every((l,g)=>l===this.ops[g]))return e(this);let a=n?"structural":r?"canonical":"raw";return e(Il(this,()=>this.engine.function(this.operator,a==="canonical"?lNe(this,s):s,{form:a,scope:Zge(this.localScope,this.engine,this.operator,s)})))}solve(e){return null}replace(e){return null}has(e){return!1}get description(){if(this.baseDefinition&&this.baseDefinition.description)return typeof this.baseDefinition.description=="string"?[this.baseDefinition.description]:this.baseDefinition.description}get url(){return this.baseDefinition?.url??void 0}get wikidata(){return this.baseDefinition?.wikidata??void 0}get complexity(){}get baseDefinition(){}get valueDefinition(){}get operatorDefinition(){}_infer(e,i){return!1}_bind(){}_reset(){}get value(){}set value(e){throw new Error(`Can't change the value of \\(${this.toString()}\\)`)}get constantValue(){return this.isConstant?this.value:void 0}get type(){return ye.unknown}set type(e){throw new Error(`Can't change the type of \\(${this.toString()}\\)`)}get isNumber(){}get isInteger(){}get isRational(){}get isExtendedReal(){}get isFunction(){let e=this.type;if(!e.isUnknown)return e.matches("function")}toSignedFunction(){let e=this.operator;if(e===void 0||this.ops===void 0||this.ops.length<2)return;let[i,n]=this.ops,r=this.engine;switch(e){case"Equal":case"NotEqual":case"Less":case"LessEqual":return r.function("Subtract",[i,n]);case"Greater":case"GreaterEqual":return r.function("Subtract",[n,i]);default:return}}getInterval(e){return pZe(this,e)}simplify(e){return this}explain(e,i){if(e??="simplify",e!=="simplify")throw new Error(`explain("${e}") is not supported here: use "simplify", "solve", "D" or "Integrate" on a function expression`);let n=this.canonical,r=this.simplify(i),o=[];if(!r.isSame(n)){let{id:s,description:a}=WQ("simplify-terms");o.push({value:r,id:s,description:a})}return{operation:e,initial:n,result:r,steps:o}}evaluate(e){return this.simplify()}evaluateAsync(e){let i=e?._contextStack,n=e?._precisionWindow;if(i===void 0&&n===void 0)return Promise.resolve(this.evaluate(e));let r=this.engine;return Promise.resolve(ds(r,e?._effects??r._evaluationEffects??r.effects,()=>this.evaluate(e),i,n))}N(){return this.evaluate({numericApproximation:!0})}get isCollection(){return!1}get array(){}get isMachineNumeric(){return!1}get isIndexedCollection(){return!1}get isLazyCollection(){return!1}contains(e){}subsetOf(e,i){}get count(){}get staticShape(){if(this.isCollection)return{indexed:this.isIndexedCollection,count:this.count,elementType:xi(this.type.type)}}get isEmptyCollection(){if(!this.isCollection)return;let e=this.count;if(e!==void 0)return e===0}get isFiniteCollection(){if(!this.isCollection)return;let e=this.count;if(e!==void 0)return _b(e)}get isEnumerableCollection(){return this.isCollection}each(){return(function*(){})()}at(e){}get(e){}indexWhere(e){if(!this.isIndexedCollection||this.isFiniteCollection!==!0)return;let i=1;for(let n of this.each()){if(e(n))return i;i+=1}}};












var WLe=new WeakMap;





var zAi;


var RLe=new Set,r3t=new WeakMap;
var KAi=new WeakMap;
var GBe=Symbol("prepared-contract"),mK=class{name;wikidata;description;keywords;examples;url;#e;get _engine(){return this.#e}_unsubscribeFromConfigurationChange;_defValue;_value;_overlapAdmitted=!1;_isSelfReferential=!1;_type;inferredType=!1;_blockLocal=!1;_programVariable=!1;_activated;_functionLiteralParameter;_isBinderVariable;_placeholderSkeleton=void 0;_signatureSkeleton=void 0;_fixedInitializationType=!1;_widenedDictionaryContract=!1;_requiresInitialization=!1;_mappedNumberInitializer=void 0;_signatureMemo=void 0;_derivingSignature=!1;_recursionResult=void 0;_inSignatureGroup=!1;_wildcardSkeleton=void 0;_typeProvenance=void 0;effectsDeclared=!1;_isConstant=!1;_deadStack=void 0;_deadScope=void 0;_holders=0;_writeVersion=0;holdUntil="evaluate";eq;neq;cmp;collection;subscriptEvaluate;constructor(e,i,n,r){chi(e,this),this.#e=e,this.name=i,this._fixedInitializationType=n[GBe]===!0,e._boxingState.noteDefinitionMade(this),e._withoutFacts(()=>this._construct(n,r))}_construct(e,i){let n=this._engine,r=e.value,o=KAi.get(e);if(o!==void 0){let s=YLe(n,e.value);s!==void 0&&(e=o({...e,value:s},s))}if(e.wikidata&&(this.wikidata=e.wikidata),e.description&&(this.description=e.description),e.keywords&&(this.keywords=e.keywords),e.examples!==void 0&&(this.examples=typeof e.examples=="string"?[e.examples]:[...e.examples]),e.url&&(this.url=e.url),e.holdUntil&&(this.holdUntil=e.holdUntil),e.macro!==void 0&&(this.macro=e.macro),e.isConstant&&(this._isConstant=e.isConstant,this._defValue=r),e.type){let s=e.type instanceof ye?e.type.type:Si(e.type,n._typeResolver);if(!OM(s))throw new Error([`Symbol "${this.name}"`,`The type "${e.type}" is invalid `].join(`
|   `));if(!e.inferred&&this.name!=="Missing"&&zD(s))throw new Error([`Symbol "${this.name}"`,`The type "${ni(s)}" is invalid: ${GIe}`].join(`
|   `));e.inferred||VQ(n,this,`Symbol "${this.name}"`,s),this._type=new ye(s,n._typeResolver),this.inferredType=e.inferred??!1,!this.inferredType&&!this._fixedInitializationType&&(this._placeholderSkeleton=s3t(s)),AP(s)&&(this._signatureSkeleton=s)}if(this.effectsDeclared=e.effectsDeclared??!1,this._value=YLe(this._engine,e.value),this._value&&y(this._value,"Function")&&$8e(this,this._value),this._isSelfReferential=o3t(this.name,this._value),K$e(this._engine,this._value),this._value)if(!this._type||this._type.isUnknown&&!this._fixedInitializationType)this.isConstant?(this._type=this._value.type,this.inferredType=!1):(this._type=L$e(n,this._value),this.inferredType=!0);else{let s=Dge(n,this._value,this._type,this.effectsDeclared,this.name);if(s==="overlap"&&i?.trustedLibraryDefinition&&(s="refuse"),s==="overlap"&&(this._overlapAdmitted=!0,LL(this._value)),s==="refuse")if(i?.trustedLibraryDefinition)Z1n(n,this._value,this._type),`${this.name}${this._value.toString()}${this._type.toString()}`;else throw MR(this.name,this._value,this._type);if(this._placeholderSkeleton!==void 0){let a=LAi(this._placeholderSkeleton,this._value.type.type);a!==this._type.type&&(this._type=new ye(a,n._typeResolver))}}if(e.eq&&(this.eq=e.eq),e.neq&&(this.neq=e.neq),e.cmp&&(this.cmp=e.cmp),e.collection&&(zht()?this.collection=A6e(e.collection):(this.collection=A6e(tfi(n,e.collection,()=>!0)),efi(this.collection,e.collection))),e.subscriptEvaluate&&(this.subscriptEvaluate=e.subscriptEvaluate),this.holdUntil==="never"&&!this.isConstant)throw new Error([`Symbol "${this.name}"`,'The "holdUntil" property cannot be "never" for a non-constant symbol'].join(`
|   `));this.isConstant&&(this._unsubscribeFromConfigurationChange=n._listenToConfigurationChange(this))}toJSON(){let e={name:this.name,isConstant:this._isConstant};return this.wikidata&&(e.wikidata=this.wikidata),this.description&&(e.description=this.description),this.keywords&&(e.keywords=this.keywords),this.examples&&(e.examples=this.examples),this.url&&(e.url=this.url),this._type&&(e.type=this._type.toString()),e.inferredType=this.inferredType,e.holdUntil=this.holdUntil,this.collection&&(e.collection=this.collection),e}get isConstant(){return this._isConstant}get isSelfReferential(){return this._isSelfReferential}get _presentValue(){return this._value??void 0}get _hasValueProvider(){return typeof this._defValue=="function"}get storedValue(){if(zI(this)&&aoe(this._engine))return;let e=this._heldValue();if(!(e!==void 0&&aoe(this._engine)&&!this._isConstant&&!W1n(e)))return e}_heldValue(){if(this._isConstant&&this._defValue!==void 0&&this._engine._atTransientConfiguration)return this._regeneratedValue();if(zI(this)){let e=aoe(this._engine),i=this._engine.context?.lexicalScope;return oy(this,i,e)?.get(this)}return this._value===null&&(this._value=this._regeneratedValue()),this._value}_regeneratedValue(){let e=YLe(this._engine,this._defValue);return e!==void 0&&this._overlapAdmitted&&LL(e),e}_valueAtCurrentPrecision(){if(this._isConstant)return this._regeneratedValue()}_effectiveValue(){if(Ybn(this))return;let e=Kpi(this._engine);if(e.size!==0){let i=e.get(this);if(i!==void 0)return i}return this.storedValue}get value(){if(!nyn(this))return this._effectiveValue()}set value(e){uw(this.name,this);let i=zI(this)?oy(this,this._engine.context?.lexicalScope):void 0;if(this._isConstant&&(i===void 0||i.get(this)!==void 0))throw new Error(`Cannot set value of constant "${this.name}"`);if(i===void 0&&zI(this))return;let n=i!==void 0?i.get(this):this._value;if(e!==void 0&&e===n)return;UI(this);let r=this.inferredType&&!this._isConstant&&i===void 0&&(kLe(this.name,n)||kLe(this.name,e))?this.declaredType:void 0;i!==void 0?i.set(this,e):this._value=e,e!==void 0&&y(e,"Function")&&$8e(this,e),this._isSelfReferential=o3t(this.name,e),K$e(this._engine,e);let o=this._engine._ephemeralWriteDepth>0,s=E$e(n)||E$e(e);s||(this._type!=null?s=jI(this._type.type):s=jI(n?.type?.type)||jI(e?.type?.type));let a=!1;if(r!==void 0){let g=this.declaredType;a=r.type!==g.type&&r.toString()!==g.toString()}let l=this._isConstant&&!zI(this)||s&&!zI(this)||a;this._engine._noteStateEvent({kind:"value-write",ephemeral:o,callable:s,typeRead:l}),No&&W2e(o?"ephemeralValueWrite":"valueWrite"),this._writeVersion+=1}_typeSlotSnapshot(){return{_type:this._type,_value:this._value,_defValue:this._defValue,inferredType:this.inferredType,_isSelfReferential:this._isSelfReferential,_placeholderSkeleton:this._placeholderSkeleton,_signatureSkeleton:this._signatureSkeleton,_fixedInitializationType:this._fixedInitializationType,_widenedDictionaryContract:this._widenedDictionaryContract,_requiresInitialization:this._requiresInitialization,effectsDeclared:this.effectsDeclared}}_restoreTypeSlots(e){let i=e;this._type=i._type,this._fixedInitializationType=i._fixedInitializationType,this._widenedDictionaryContract=i._widenedDictionaryContract,this._requiresInitialization=i._requiresInitialization,this._placeholderSkeleton=i._placeholderSkeleton,this._signatureSkeleton=i._signatureSkeleton,this._value=i._value,this._defValue=i._defValue,this.inferredType=i.inferredType,this._isSelfReferential=i._isSelfReferential,this.effectsDeclared=i.effectsDeclared,this._writeVersion+=1}_fieldSnapshot(){let e=zI(this)?oy(this,this._engine.context?.lexicalScope):void 0;return{activation:e,activationValue:e?.get(this),wikidata:this.wikidata,description:this.description,keywords:this.keywords,examples:this.examples,url:this.url,_defValue:this._defValue,_value:this._value,_overlapAdmitted:this._overlapAdmitted,_isSelfReferential:this._isSelfReferential,_type:this._type,inferredType:this.inferredType,_blockLocal:this._blockLocal,_programVariable:this._programVariable,_placeholderSkeleton:this._placeholderSkeleton,_signatureSkeleton:this._signatureSkeleton,_fixedInitializationType:this._fixedInitializationType,_widenedDictionaryContract:this._widenedDictionaryContract,_requiresInitialization:this._requiresInitialization,_mappedNumberInitializer:this._mappedNumberInitializer,_typeProvenance:this._typeProvenance?.slice(),effectsDeclared:this.effectsDeclared,_isConstant:this._isConstant,_deadStack:this._deadStack,_deadScope:this._deadScope,disposed:this.disposed,holdUntil:this.holdUntil,eq:this.eq,neq:this.neq,cmp:this.cmp,collection:this.collection,subscriptEvaluate:this.subscriptEvaluate}}_restoreFieldSnapshot(e){let i=e;this.wikidata=i.wikidata,this.description=i.description,this.keywords=i.keywords,this.examples=i.examples,this.url=i.url,this._defValue=i._defValue,this._value=i._value,this._overlapAdmitted=i._overlapAdmitted,this._isSelfReferential=i._isSelfReferential,this._type=i._type,this.inferredType=i.inferredType,this._blockLocal=i._blockLocal,this._programVariable=i._programVariable,this._placeholderSkeleton=i._placeholderSkeleton,this._signatureSkeleton=i._signatureSkeleton,this._fixedInitializationType=i._fixedInitializationType,this._widenedDictionaryContract=i._widenedDictionaryContract,this._requiresInitialization=i._requiresInitialization,this._mappedNumberInitializer=i._mappedNumberInitializer,this._typeProvenance=i._typeProvenance,this.effectsDeclared=i.effectsDeclared,this._isConstant=i._isConstant,this._deadStack=i._deadStack,this._deadScope=i._deadScope,this.disposed=i.disposed,this.holdUntil=i.holdUntil,this.eq=i.eq,this.neq=i.neq,this.cmp=i.cmp,this.collection=i.collection,this.subscriptEvaluate=i.subscriptEvaluate;let n=i.activation;n?.has(this)&&n.set(this,i.activationValue),this._writeVersion+=1}get declaredType(){let e=qRt(this);if(e!==void 0)return e;let i=this._type;if(this._fixedInitializationType)return i??ye.unknown;if(i==null)return this._isConstant?this.storedValue?.type??ye.unknown:ye.unknown;if(this._signatureSkeleton!==void 0&&!this.inferredType)return this._deriveSignature(i,this._signatureSkeleton);if(this.inferredType&&!this._isConstant&&!this._isSelfReferential){let n=this.storedValue;if(n!==void 0&&y(n,"Function"))return this._reviseLiteralArrowEffects(i,n);let r=zI(this)?void 0:this._heldValue();if(kLe(this.name,r)&&!RLe.has(this)){RLe.add(this);try{let o=this._engine,s=o._withoutFacts(()=>L$e(o,r));if(!s.isUnknown)return s}finally{RLe.delete(this)}}}return i}_deriveSignature(e,i){let n=this.storedValue;if(n===void 0)return e;if(this._derivingSignature){t6e(this);let s=this._recursionResult;return s===void 0?e:new ye(_C(e.type,s),this._engine._typeResolver)}let r=this._signatureGroupMember();if(r!==void 0){let s=wAi(this._engine,r);if(s!==void 0)return s}let o=JIt(this);try{return this._deriveSignatureOnce(e,i,n,o)}finally{_It(o)}}_wildcardRecursiveSignature(){let e=this._wildcardSkeletonType();if(e===void 0)return;let i=this.storedValue,n=this._deriveSignature(e,e.type).type;if(this._inSignatureGroup)return n;let r=i.type.type;return typeof n!="object"||n.kind!=="signature"||n.effects!==void 0||typeof r!="object"||r.kind!=="signature"||r.effects===void 0?n:{...n,effects:r.effects}}_wildcardSkeletonType(){if(this._fixedInitializationType)return;let e=this._type;if(e==null||!EI(e.type))return;let i=this.storedValue;if(i===void 0||!y(i,"Function"))return;let n=this._wildcardSkeleton;(n===void 0||n.literal!==i)&&(n={literal:i,versions:"",skeleton:void 0},this._wildcardSkeleton=n);let r=BR(this._engine,i);return n.versions!==r&&(this._isDerivableRecursiveLiteral(i)?n.skeleton===void 0&&(n.skeleton=new ye({kind:"signature",...s$(i.ops.slice(1),i.ops.slice(1).map(o=>({type:Qa(o)??"unknown"}))),result:"unknown"},this._engine._typeResolver)):n.skeleton=void 0,n.versions=r),n.skeleton}_signatureGroupMember(){if(this._fixedInitializationType)return;let e=this.storedValue;if(e===void 0||!y(e,"Function"))return;let i;if(this._signatureSkeleton!==void 0&&!this.inferredType?i=this._type??void 0:i=this._wildcardSkeletonType(),i===void 0||qRt(this)!==void 0)return;let n=this._signatureSkeleton!==void 0&&!this.inferredType?this._signatureSkeleton:i.type;if(typeof n!="object"||n.kind!=="signature"||n.result!=="unknown"||!NAi(e))return;let r=i;return{owner:this,name:this.name,literal:e,skeleton:n,recorded:r,enter:o=>{this._derivingSignature=!0,this._inSignatureGroup=!0,this._recursionResult=o},leave:()=>{this._derivingSignature=!1,this._inSignatureGroup=!1,this._recursionResult=void 0},build:(o,s)=>{let a=DF(n,_C(o.type,s));return a===r.type?r:new ye(a,this._engine._typeResolver)},noted:(o,s)=>this._noted(o,s),freeDefinitions:()=>this._freeSymbolDefinitions(e)}}_isDerivableRecursiveLiteral(e){let i=e.ops.slice(1);return i.some(n=>Mh(n)||Rm(n))||x2(e)!==void 0||yy(e)!==void 0||i.some(n=>{let r=Qa(n);return r!==void 0&&Wl(r)})?!1:UIe(e,this.name)}_deriveSignatureOnce(e,i,n,r){let o,s=this._signatureMemo,a=s!==void 0&&s.skeleton===i&&s.value===n,l=n._isTypeInFlight?.(),g=(a||l)&&M1n(n,this.name),u=a&&g,c=u&&s.definitions===this._definitionsKey()&&lK(s.calleeHomes)===s.calleeCount&&S1n(s.freeDefinitions,this._freeSymbolDefinitions(n))?Er(s.type.type):void 0;if(l&&g)return t6e(),c===void 0?e:new ye(_C(e.type,c),this._engine._typeResolver);this._derivingSignature=!0,this._recursionResult=c;try{o=n.type}finally{this._derivingSignature=!1,this._recursionResult=void 0}let d=ni(o.type),I=this._signatureMemo;if(I!==void 0&&I.skeleton===i&&I.value===n&&I.valueType===d&&I.versions===BR(this._engine,n)&&lK(I.calleeHomes)===I.calleeCount)return this._noted(I.type,I.calleeHomes);let h,m;this._derivingSignature=!0;try{({result:h,homes:m}=a3e(()=>Ik(this._engine,n,i,u&&c===void 0?{rebox:!0}:void 0)))}finally{this._derivingSignature=!1}let p=i6e(this._engine,n,i,this.name,h??Er(o.type),(A,b)=>{this._recursionResult=A,this._derivingSignature=!0;try{return b()}finally{this._derivingSignature=!1,this._recursionResult=void 0}});p!==void 0&&(h=p.result,m=p.homes);let f=DF(i,h===void 0?o.type:_C(o.type,h)),C=f===e.type?e:new ye(f,this._engine._typeResolver);if(c!==void 0){let A=Er(C.type);A!==void 0&&A!=="unknown"&&ni(A)!==ni(c)&&ie(A,c)&&ie(c,A)&&(C=s.type)}return!this._engine._resultMayBeDiscarded()&&!g3e()&&!r.tainted&&(this._signatureMemo={skeleton:i,value:n,valueType:d,versions:BR(this._engine,n),calleeHomes:m,calleeCount:lK(m),type:C,definitions:this._definitionsKey(),freeDefinitions:this._freeSymbolDefinitions(n)}),this._noted(C,m)}_definitionsKey(){let e=this._engine;return`${e._semanticVersion}:${e._worldVersion}:${e._definitionVersion}:${e._factsHidden()?1:0}`}_freeSymbolDefinitions(e){let i=y(e,"Function")?new Set(e.ops.slice(1).map(n=>qo(n))):new Set;return e.symbols.filter(n=>!i.has(n)).map(n=>this._engine.lookupDefinition(n))}_noted(e,i){let n=this.storedValue;return n!==void 0&&Hhi(n,i),e}get type(){return this.declaredType}_typeWithFacts(e,i){let n=this._engine;if(MA(n).size===0||this._isConstant||this._heldValue()!==void 0||Fbn(this))return e;let r=sY(n),o=Lpi(r,this);if(!i&&!e.isUnknown){let l=Hbn(r,this);l.length>0&&(o=[...o,...l])}if(o.length===0)return e;let s=i?this._effectiveType:void 0;if(s!==void 0&&s.index===r&&s.writeVersion===this._writeVersion)return s.type;let a=new ye(mi({kind:"intersection",types:[e.type,...o]}),n._typeResolver);return i&&(this._effectiveType={index:r,writeVersion:this._writeVersion,type:a}),a}_effectiveType=void 0;_literalRegistryEffects=void 0;_reviseLiteralArrowEffects(e,i){let n=this._engine,r=n._conformanceVersion,o=n._callableVersion,s=this._literalRegistryEffects;if(s===void 0||s.literal!==i||s.version!==r||s.effects!==null&&s.callable!==o){let l=null;try{let g=GA(n,i,{selfName:this.name});g.consultsRegistry&&(l=g.effects)}catch{l=null}s={literal:i,version:r,callable:o,effects:l},this._literalRegistryEffects=s}if(s.effects===null||s.effects===void 0)return e;let a=Cl(e.type);return mp(s.effects,a)?e:new ye(Fge(e.type,tI(a,s.effects)),n._typeResolver)}set type(e){if(typeof e=="function")throw new Error(`The type of "${this.name}" was set to a function. Use "_setType()" to compute a type inside the write's fact-blind bracket.`);let i=jI(this._type?.type);this._setType(()=>e),this._engine._noteStateEvent({kind:"type-write",callableBefore:i,callableAfter:jI(this._type.type)})}_setType(e){uw(this.name,this,"definition"),UI(this),this._engine._withoutFacts(()=>this._writeType(e()))}_writeType(e){if(this._isConstant&&!(this._blockLocal&&!this._fixedInitializationType&&this._value===void 0))throw new Error(`The type of the constant "${this.name}" cannot be changed`);this._type=e instanceof ye?e:new ye(e,this._engine._typeResolver),this._writeVersion+=1,this._placeholderSkeleton=s3t(this._type.type),this._signatureSkeleton=AP(this._type.type)?this._type.type:void 0,this._signatureMemo=void 0,this._type.isUnknown&&(this._defValue=void 0,this._value=void 0)}_setElementRefinement(e){uw(this.name,this,"definition"),UI(this),this._engine._withoutFacts(()=>{this._type=e,this._writeVersion+=1})}onConfigurationChange(){this.isConstant&&(this._value=null)}disposed=!1;dispose(){this.disposed=!0,this._writeVersion+=1,this._unsubscribeFromConfigurationChange?.(),this._unsubscribeFromConfigurationChange=void 0}_releaseConfigurationChange(){let e=this._unsubscribeFromConfigurationChange;return e===void 0?!1:(e(),this._unsubscribeFromConfigurationChange=void 0,!0)}_resubscribeConfigurationChange(){this._unsubscribeFromConfigurationChange===void 0&&(this.disposed||!this.isConstant||(this._unsubscribeFromConfigurationChange=this._engine._listenToConfigurationChange(this),this.onConfigurationChange()))}};

















var JAi=new WeakSet;

var _Ai=Symbol.for("cortex-js.numericCanonical");


var jAi=Symbol.for("cortex-js.refusesSetOperand");


var D1n=new Set(["engine","name","description","keywords","examples","parameters","wikidata","url","lazy","scoped","bindingSites","broadcastable","broadcastExemptions","threadsConditionals","inspectsErrors","selectsOperands","evaluatesOperands","operands","namedArgumentsRequired","missingBehavior","missingStrip","nanBehavior","partiality","definedWhen","requires","associative","commutative","commutativeMatch","commutativeOrder","idempotent","involution","pure","effects","effectsDeclared","frameProtocol","invokes","keeps","discharges","holdClass","drawsRandom","readsRandomFrame","inferredSignature","signature","type","sgn","even","complexity","canonical","evaluate","evaluateAsync","evaluateMod","evalDimension","compile","derivative","eq","neq","cmp","collection","arithmetic","canEnumerate","elementCount","elementAt","inferOperandTypes"]);






var PAi=new WeakMap;


var nu=class J$e{#e;get engine(){return this.#e}name;description;keywords;examples;parameters;url;wikidata;broadcastable=!1;broadcastExemptions=[];threadsConditionals=!1;inspectsErrors=!1;selectsOperands=!1;evaluatesOperands=!1;operands;namedArgumentsRequired=!1;missingBehavior;missingStrip="all";nanBehavior;partiality;definedWhen;requires;associative=!1;commutative=!1;_commutativeMatch;get commutativeMatch(){return this._commutativeMatch??this.commutative}commutativeOrder;idempotent=!1;involution=!1;_effects=void 0;_inferredDraws=!1;effectsDeclared=!1;_purityStated=!1;_standardLibrary=zht();_broadcastSlots=void 0;_broadcastFlagSet=!1;_broadcastFlagDerivedFrom=void 0;_declaredSignatureMemo=void 0;get declaredSignature(){let e=this.signature,i=this._broadcastSlots;if(i===void 0)return e;let n=this._declaredSignatureMemo;if(n!==void 0&&n.working===e)return n.declared;let r=dbn(e.type,i),o=r===e.type?e:new ye(r,this.engine._typeResolver);return this._declaredSignatureMemo={working:e,declared:o},o}get effects(){return this._refreshDerivedEffects(),this._effects}get pure(){return this._refreshDerivedEffects(),bM(this._effects)}get drawsRandom(){return this._refreshDerivedEffects(),this.frameProtocol==="seed"||this._inferredDraws?!0:nxe(this._effects,"random")}frameProtocol=void 0;invokes=!0;keeps=!0;discharges=void 0;holdClass="evaluate";readsRandomFrame=!1;complexity=1e5;lazy=!1;scoped=!1;bindingSites;setScoped(e){if(typeof e=="function")throw new Error(`Operator Definition "${this.name}": the 'scoped' flag is a boolean. Declare the bound variables with the operand roles "bound" and "clause" of the 'operands' handler`);e!==void 0&&(this.scoped=e)}_signature;inferredSignature=!0;_deriveEffects=void 0;_rederiving=!1;_contractTrusted=!1;_refreshDerivedEffects(){let e=this._deriveEffects;if(e===void 0)return;let i=e();qUe(i,this._effects)||this._setEffects(i)}_typeProvenance=void 0;_derivedSignature=!1;_writeVersion=0;_validationSignature=void 0;_bindsLocal=!1;_isLambda=!1;_lambdaLiteral;_isMultiClause=!1;get lambda(){let e=this._lambdaLiteral;if(e===void 0||!y(e,"Function"))return;let i=e.canonical;if(!y(i,"Function"))return;let n=kx(i);if(n!==void 0)return{parameters:sf(i),body:n}}type;sgn;eq;neq;canEnumerate;elementCount;elementAt;inferOperandTypes;even;canonical;evaluate;evaluateAsync;evaluateMod;evalDimension;compile;derivative;collection;arithmetic;static _SIGNATURE_DESCRIPTOR={enumerable:!0,configurable:!0,get(){return this._refreshDerivedEffects(),this._signatureSkeleton!==void 0?this._deriveSignature():this._signature},set(e){if(typeof e=="function")throw new Error(`The signature of "${this.name}" was set to a function. Use "_setSignature()" to compute a signature inside the write's fact-blind bracket.`);VQ(this.engine,this,`Operator Definition "${this.name}"`,e.type),this._setSignature(()=>e),this.engine._noteStateEvent({kind:"type-write",callableBefore:!0,callableAfter:!0})}};_signatureSkeleton=void 0;_signatureMemo=void 0;_derivingSignature=!1;_recursionResult=void 0;_recursiveReadSignature(){let e=this._signature,i=this._recursionResult;return i===void 0?e:new ye(_C(e.type,i),this.engine._typeResolver)}_deriveSignature(){let e=this._signature,i=this._signatureSkeleton,n=this._lambdaLiteral;if(i===void 0||n===void 0||!this._isLambda||this.inferredSignature)return e;if(this._derivingSignature)return t6e(this),this._recursiveReadSignature();let r=this._signatureGroupMember();if(r!==void 0){let s=wAi(this.engine,r);if(s!==void 0)return s}let o=JIt(this);try{return this._deriveSignatureOnce(e,i,n,o)}finally{_It(o)}}_signatureGroupMember(){let e=this._signature,i=this._signatureSkeleton,n=this._lambdaLiteral;if(i===void 0||n===void 0||!this._isLambda||this.inferredSignature||typeof i!="object"||i.kind!=="signature"||i.result!=="unknown"||!NAi(n))return;let r=e.type;if(!(typeof r!="object"||r.kind!=="signature"||(r.args?.length??0)!==(i.args?.length??0)))return{owner:this,name:this.name,literal:n,skeleton:i,recorded:e,enter:o=>{this._derivingSignature=!0,this._recursionResult=o},leave:()=>{this._derivingSignature=!1,this._recursionResult=void 0},build:(o,s)=>{let a={...r,result:"unknown"};return r.args!==void 0&&(a.args=r.args.map((l,g)=>i.args?.[g]?.type==="unknown"?{...l,type:"unknown"}:l)),new ye(DF(a,_C(o.type,s)),this.engine._typeResolver)},noted:(o,s)=>this._noted(o,s),freeDefinitions:()=>[]}}_deriveSignatureOnce(e,i,n,r){let o;this._derivingSignature=!0;try{o=n.type}finally{this._derivingSignature=!1}let s=ni(o.type),a=this._signatureMemo;if(a!==void 0&&a.stored===e&&a.skeleton===i&&a.literal===n&&a.lambdaType===s&&a.versions===BR(this.engine,n)&&lK(a.calleeHomes)===a.calleeCount)return this._noted(a.type,a.calleeHomes);let l=e.type,g=e,u=[];if(typeof l=="object"&&l.kind==="signature"&&typeof i=="object"&&i.kind==="signature"&&(l.args?.length??0)===(i.args?.length??0)){let c={...l,result:i.result==="unknown"?"unknown":l.result};l.args!==void 0&&(c.args=l.args.map((h,m)=>i.args?.[m]?.type==="unknown"?{...h,type:"unknown"}:h));let d;this._derivingSignature=!0;try{({result:d,homes:u}=a3e(()=>Ik(this.engine,n,i)))}finally{this._derivingSignature=!1}let I=i6e(this.engine,n,i,this.name,d??Er(o.type),(h,m)=>{this._recursionResult=h,this._derivingSignature=!0;try{return m()}finally{this._derivingSignature=!1,this._recursionResult=void 0}});I!==void 0&&(d=I.result,u=I.homes),g=new ye(DF(c,d===void 0?o.type:_C(o.type,d)),this.engine._typeResolver)}return!this.engine._resultMayBeDiscarded()&&!g3e()&&!r.tainted&&(this._signatureMemo={stored:e,skeleton:i,literal:n,lambdaType:s,versions:BR(this.engine,n),calleeHomes:u,calleeCount:lK(u),type:g}),this._noted(g,u)}_refineRecursiveListResult(){let e=this._lambdaLiteral;if(!this._isLambda||!this.inferredSignature||e===void 0)return;let i=this._signature.type;if(typeof i!="object"||i.kind!=="signature")return;let n=i6e(this.engine,e,{...i,result:"unknown"},this.name,i.result,(r,o)=>{let s=this._signature;this._signature=new ye(_C(i,r),this.engine._typeResolver);try{return o()}finally{this._signature=s}});n!==void 0&&this._setSignature(()=>new ye(_C(i,n.result),this.engine._typeResolver))}_refineRecursiveCycleMembers(){let e=this._lambdaLiteral;if(!(!this._isLambda||e===void 0))for(let i of $Cn(e,this.name))i instanceof J$e&&i!==this&&i._refineRecursiveListResult()}_noted(e,i){let n=this._lambdaLiteral;return n!==void 0&&Hhi(n,i),e}_setSignature(e){UI(this),this.engine._withoutFacts(()=>{this._signature=e()}),this._writeVersion+=1}_installTimeProbes=!1;constructor(e,i,n,r){if(chi(e,this),Object.defineProperty(this,"signature",J$e._SIGNATURE_DESCRIPTOR),this.name=i,this.#e=e,n.signature){this.inferredSignature=!1;let o=new ye(VLe(n.signature),e._typeResolver);if(zD(o.type))throw new Error(`Operator "${i}": the signature "${o.toString()}" is invalid: ${GIe}`);this._setSignature(()=>o)}else{let o=new ye("(any*) -> unknown");this._setSignature(()=>o)}n._isMultiClause===!0&&(this._isMultiClause=!0),this._installTimeProbes=r?.installTimeProbes===!0,this._update(n),this._installTimeProbes=!1}toJSON(){let e={name:this.name};return this.wikidata&&(e.wikidata=this.wikidata),this.description&&(e.description=this.description),this.keywords&&(e.keywords=this.keywords),this.examples&&(e.examples=this.examples),this.parameters&&(e.parameters=this.parameters),this.url&&(e.url=this.url),e.broadcastable=this.broadcastable,e.broadcastExemptions=this.broadcastExemptions,e.associative=this.associative,e.commutative=this.commutative,this._commutativeMatch!==void 0&&(e.commutativeMatch=this._commutativeMatch),e.idempotent=this.idempotent,e.involution=this.involution,e.pure=this.pure,e.drawsRandom=this.drawsRandom,e.readsRandomFrame=this.readsRandomFrame,e.lazy=this.lazy,e.complexity=this.complexity,e.scoped=this.scoped,e.signature=ni(this.signature.type),e.inferredSignature=this.inferredSignature,this.collection&&(e.collection=this.collection),e}get resolvedMissingBehavior(){if(this.missingBehavior)return this.missingBehavior;let e=this.signature.type,i=this.inferredSignature===!0,n=this._isLambda,r=this._resolvedMissingBehaviorMemo,o=r$(this.engine);if(r!==void 0&&r.signature===e&&r.inferred===i&&r.lambda===n&&r.kindGeneration===o)return r.behavior;let s=!i&&!n&&X1n(this.engine,e)?"propagate":"pass-through";return this._resolvedMissingBehaviorMemo={signature:e,inferred:i,lambda:n,kindGeneration:o,behavior:s},s}_resolvedMissingBehaviorMemo=void 0;get enforcesParameterAnnotations(){return this._isLambda&&this.inferredSignature!==!0&&this.missingBehavior===void 0}stripsMissingAt(e){let i=this.resolvedMissingBehavior;return i!=="propagate"&&i!=="handle"?!1:this.missingStrip==="all"||this.missingStrip.includes(e)}declaredParameterTypeAt(e){return FLe(this.signature.type,e)}refusesAbsentOperandAt(e){let i=this.resolvedMissingBehavior;if(i==="reject")return!0;if(i!=="pass-through"||this.lazy||this.holdClass!=="evaluate"||this._isLambda||this.inferredSignature===!0)return!1;let n=Zoe(FLe(this.signature.type,e));return n!==void 0&&OAi(n)}threadsConditionalsAt(e){let i=this.threadsConditionals;return i===!0||Array.isArray(i)&&i.includes(e)}operandRoles(e){let i=this.operands;if(i===void 0)return;let n=i(e);if(!Array.isArray(n))throw new Error(`Operator Definition "${this.name}": the 'operands' handler must return an array of operand roles`);let r=this.lazy?"raw":"value";return e.map((o,s)=>{let a=n[s];return a===void 0?r:(g3t(this.name,a,this.lazy,this.bindingSites!==void 0),a.kind)})}resolvedNanBehaviorAt(e,i){if(this.isUserFunctionDefinition)return"inert";let n=this.nanBehavior;if(n!==void 0){if(typeof n=="string")return n;let s=n[e];if(s!==void 0)return s}if(this.inferredSignature)return"inert";let r=i??this.signature.type,o=H1n(r,Zoe(FLe(r,e)));return o===void 0||ie("nan",o)?"inert":typeof r!="string"&&r.kind==="signature"&&ie(r.result,"number")&&ie(o,"complex")&&!ie(o,"integer")?"propagate":"reject"}get resolvedPartiality(){return this.definedWhen?"defined-when":this.partiality??"may-marker"}get isUserFunctionDefinition(){return this._isLambda?!0:this._isMultiClause&&this.lazy!==!0&&!this.scoped}contractBResultAdjustment(e,i){if(this.isUserFunctionDefinition)return"none";let n=this.broadcastable&&e.some(o=>o.isCollection||o.type.matches(Yr)),r=o=>o!=="never"&&ie(o,"nan");if(!n){for(let o=0;o<e.length;o++)if(this.resolvedNanBehaviorAt(o,i)==="propagate"&&r(e[o].type.type))return"is-nan"}if(this.definedWhen){let o;try{o=this.definedWhen(e)}catch{o=void 0}if(o===!1)return"is-marker";if(o===void 0)return"widen-marker"}else if(this.partiality==="may-marker")return"widen-marker";for(let o=0;o<e.length;o++){if(this.resolvedNanBehaviorAt(o,i)!=="propagate")continue;let s=e[o].type.type;if(r(s))return n?"widen-nan-cells":"is-nan";if(ie("nan",s))return n?"widen-nan-cells":"widen-nan";if(this.broadcastable){let a=HI(s);if(a!==s&&a!=="never"&&(ie("nan",a)||ie(a,"nan")))return"widen-nan-cells"}}return"none"}invokesAt(e){let i=this.invokes;return typeof i=="boolean"?i:i[e]??!0}keepsAt(e){let i=this.keeps;return typeof i=="boolean"?i:i[e]??!0}get invokesNone(){return this.invokes===!1}_setEffects(e){UI(this),this._effects=e;let i=this._signature.type;if(typeof i=="string"||i.kind!=="signature"||qUe(i.effects,e))return;let n={...i};e===void 0?delete n.effects:n.effects=e,this._setSignature(()=>new ye(n,this.engine._typeResolver))}_resyncEffects(){this._setEffects(this._effects)}_makeLiteralEffectsDeriver(e,i){let n=-1,r=-1,o=!1;return()=>{if(o)return this._effects;let s=this.engine;if(n===s._conformanceVersion&&r===s._callableVersion)return this._effects;UI(this),o=!0;try{let a=GA(s,e,{selfName:this.name});return this._inferredDraws=a.draws,i&&(this.readsRandomFrame=a.readsRandomFrame),s._resultMayBeDiscarded()||(n=s._conformanceVersion,r=s._callableVersion),a.effects}finally{o=!1}}}_rederivationSnapshot(){return{signature:this._signature,inferredSignature:this.inferredSignature,_isLambda:this._isLambda,_lambdaLiteral:this._lambdaLiteral,_signatureSkeleton:this._signatureSkeleton,evaluate:this.evaluate,evaluateAsync:this.evaluateAsync,readsRandomFrame:this.readsRandomFrame,effectsDeclared:this.effectsDeclared,_purityStated:this._purityStated,_effects:this._effects,_inferredDraws:this._inferredDraws,_deriveEffects:this._deriveEffects,_contractTrusted:this._contractTrusted}}_restoreRederivationSnapshot(e){let i=e;this._deriveEffects=i._deriveEffects,this._contractTrusted=i._contractTrusted,this._setSignature(()=>i.signature),this.inferredSignature=i.inferredSignature,this._isLambda=i._isLambda,this._lambdaLiteral=i._lambdaLiteral,this._signatureSkeleton=i._signatureSkeleton,this.evaluate=i.evaluate,this.evaluateAsync=i.evaluateAsync,this.readsRandomFrame=i.readsRandomFrame,this.effectsDeclared=i.effectsDeclared,this._purityStated=i._purityStated,this._effects=i._effects,this._inferredDraws=i._inferredDraws}_keepsNumericCanonical(e,i){let n=xBe(e);if(n===void 0)return!0;if(n.name!==this.name||!!this.lazy!==n.lazy||!!this.associative!==n.associative||!!this.commutative!==n.commutative||!!this.idempotent!==n.idempotent||!!this.involution!==n.involution||n.signature===void 0)return!1;let r=this.engine._typeResolver,o=s=>{let a=new ye(VLe(s),r).type,l=DNe(a)?.working??a;return new ye(l,r).toString()};return(i.signature!==void 0?o(i.signature):this._signature.toString())===o(n.signature)}_update(e){if(UI(this),this._writeVersion+=1,this._bindsLocal=Gpi(e),O1n(this.name,e),this.engine.strict){for(let m in e)if(!m.startsWith("_")&&!D1n.has(m))throw new Error(`Operator Definition "${this.name}": unexpected key "${m}"`)}if("name"in e&&e.name!==this.name)throw new Error(`Operator Definition "${this.name}": cannot change name to "${e.name}"`);if("engine"in e&&e.engine!==this.engine)throw new Error(`Operator Definition "${this.name}": cannot change engine`);this.lazy=e.lazy??this.lazy,this.setScoped(e.scoped);let i=e.idempotent??this.idempotent,n=e.involution??this.involution;if(i&&n)throw new Error(`Operator Definition "${this.name}": the 'idempotent' and 'involution' flags are mutually exclusive`);this.idempotent=i,this.involution=n,this.description=e.description??this.description,this.keywords=e.keywords??this.keywords,e.examples!==void 0&&(this.examples=typeof e.examples=="string"?[e.examples]:[...e.examples]),this.parameters=e.parameters??this.parameters,this.collection=e.collection??this.collection,this.arithmetic=e.arithmetic??this.arithmetic,this.url=e.url??this.url,this.wikidata=e.wikidata??this.wikidata;let r=e._broadcastFlagGiven===!0?void 0:e._broadcastFlagDerivedFrom??this._broadcastFlagDerivedFrom,o=r!==void 0&&e.broadcastable!==!1;o&&(this.broadcastable=!1);let s=o?void 0:e.broadcastable;if(this._broadcastFlagDerivedFrom=void 0,this.broadcastable=s??this.broadcastable,s!==void 0&&(this._broadcastFlagSet=s===!0&&P1n(this,e),this._broadcastFlagSet&&U1n(this)),this.broadcastExemptions=e.broadcastExemptions??this.broadcastExemptions,this.threadsConditionals=e.threadsConditionals??this.threadsConditionals,this.inspectsErrors=e.inspectsErrors??this.inspectsErrors,this.selectsOperands=e.selectsOperands??this.selectsOperands,this.selectsOperands&&!this.lazy&&`${this.name}`,this.evaluatesOperands=e.evaluatesOperands??this.evaluatesOperands,this.evaluatesOperands&&!this.lazy&&`${this.name}`,this.operands=e.operands??this.operands,this.namedArgumentsRequired=e.namedArgumentsRequired??this.namedArgumentsRequired,this.missingBehavior=e.missingBehavior??this.missingBehavior,this.missingStrip=e.missingStrip??this.missingStrip,this.nanBehavior=e.nanBehavior??this.nanBehavior,this.partiality=e.partiality??this.partiality,this.definedWhen=e.definedWhen??this.definedWhen,this.requires=e.requires??this.requires,this.partiality==="total"&&this.definedWhen)throw new Error(`Operator Definition "${this.name}": 'partiality: "total"' and 'definedWhen' are mutually exclusive — the 'definedWhen' predicate IS the partiality condition`);if(this.associative=e.associative??this.associative,this.commutative=e.commutative??this.commutative,R1n(this.engine,this.name,this.commutative),e.commutativeMatch!==void 0&&(this._commutativeMatch=e.commutativeMatch),this.commutativeOrder=e.commutativeOrder??this.commutativeOrder,this.commutativeOrder&&!this.commutative)throw new Error(`Operator Definition "${this.name}": the 'commutativeOrder' handler requires the 'commutative' flag`);let a=!this._keepsNumericCanonical(e.canonical??this.canonical,e),l=a&&xBe(e.canonical??this.canonical)?.lazy===!0;if(e.canonical&&aVe(e.canonical)===void 0&&(e.associative||e.commutative||e.idempotent||e.involution))throw new Error(`Operator Definition "${this.name}": the 'canonical' handler is incompatible with the 'associative', 'commutative', 'idempotent', and 'involution' flags`);let g=L1n(this.name,e.pure,e.drawsRandom),u=e.effects===void 0?UAi:{stated:!0,effects:idt(e.effects)},c=!1,d=e.effects!==void 0;if(this.frameProtocol=e.frameProtocol??this.frameProtocol,e.invokes!==void 0&&(this.invokes=l3t(this.name,e.invokes)),e.keeps!==void 0&&(this.keeps=l3t(this.name,e.keeps,"keeps")),e.discharges!==void 0&&(this.discharges=_1n(this.name,e.discharges)),this.holdClass=e.holdClass??this.holdClass,this.readsRandomFrame=e.readsRandomFrame??this.readsRandomFrame,this.complexity=e.complexity??this.complexity,e.signature){let m=VLe(e.signature),p=Si(m,this.engine._typeResolver),f=this._standardLibrary?DNe(p):void 0;f!==void 0&&!cbn(f.mask)&&(f=void 0),this._broadcastSlots=f?.mask,this._declaredSignatureMemo=void 0;let C=f?.working??p,A=this.engine.type(C);VQ(this.engine,this,`Operator Definition "${this.name}"`,A.type),this._setSignature(()=>A),this._signatureSkeleton=void 0,"inferredSignature"in e&&(this.inferredSignature=e.inferredSignature),"_derivedSignature"in e&&(this._derivedSignature=e._derivedSignature),this._validationSignature=e._validationSignature;let b=Cl(this.signature.type);if(b!==void 0){if(u.stated&&!Sle(u.effects,b))throw new Error(`Operator Definition "${this.name}": the 'effects' field and the effects on the signature "${this.signature}" disagree`);u={stated:!0,effects:b},d=!0}J1n(this.name,this.signature.type)}if(d?this.effectsDeclared=!0:e.signature!==void 0&&(this.effectsDeclared=!1),g.stated)if(u.stated){if(!Sle(u.effects,g.effects))throw new Error(`Operator Definition "${this.name}": the declared effects and the 'pure'/'drawsRandom' flags disagree`)}else u=g;e.pure!==void 0||e.drawsRandom===!0||d?this._purityStated=!0:e.signature!==void 0&&(this._purityStated=!1),e.type!==void 0&&(this.type=e.type),this.evaluateAsync=e.evaluateAsync??this.evaluateAsync,this.evaluateMod=e.evaluateMod??this.evaluateMod,this.canonical=a?void 0:e.canonical??this.canonical,this.evalDimension=e.evalDimension??this.evalDimension,this.sgn=e.sgn??this.sgn,this.even=e.even??this.even,this.compile=e.compile??this.compile,e.derivative!==void 0&&j1n(this.name,e.derivative),this.derivative=e.derivative??this.derivative,this.eq=e.eq??this.eq,this.neq=e.neq??this.neq,this.canEnumerate=e.canEnumerate??this.canEnumerate,this.elementCount=e.elementCount??this.elementCount,this.elementAt=e.elementAt??this.elementAt,this.inferOperandTypes=e.inferOperandTypes??this.inferOperandTypes,this.setScoped(e.scoped),this.lazy=l?!1:e.lazy??this.lazy;let I=!1;if(this.operands!==void 0){let m=this._installTimeProbes?void 0:this.engine.Nothing,p=[];for(let f=0;f<=3;f++){let C;try{C=this.operands(Array(f).fill(m))}catch{continue}if(!Array.isArray(C))throw new Error(`Operator Definition "${this.name}": the 'operands' handler must return an array of operand roles`);p.push(C),I||=C.some(A=>A?.kind==="bound"||A?.kind==="clause")}for(let f of p)for(let C of f)C!==void 0&&g3t(this.name,C,this.lazy,I)}if(I){let m=this.operands;this.scoped=!0,this.bindingSites=p=>{let f=m(p);if(!Array.isArray(f))throw new Error(`Operator Definition "${this.name}": the 'operands' handler must return an array of operand roles`);return Dyn(f,p)}}else this.bindingSites=void 0;if(e.collection&&(this.collection=A6e(this._standardLibrary?e.collection:tfi(this.engine,e.collection,()=>!this._purityStated)),this._standardLibrary||efi(this.collection,e.collection)),this.collection&&!this.collection.isCollection){let m=Sm(this.signature.type),p=Er(m);if(!p)throw new Error(`Operator Definition "${this.name}": a collection handler is defined, but the signature "${this.signature}" does not have a result type`);if(!ie(p,Yr))throw new Error(`Operator Definition "${this.name}": a collection handler is defined, but the signature "${this.signature}" is not a collection type`);if(ie(p,Wr)&&!this.collection.at)throw new Error(`Operator Definition "${this.name}" returns an indexed collection, but the 'at' handler is missing`);if(this.collection.at&&!E1n(m))throw new Error(`Operator Definition "${this.name}": an 'at' handler is defined, but no arm of the signature "${this.signature}" can return an indexed collection`)}let h;if(e.evaluate&&typeof e.evaluate!="function"){let m=this.scoped?{parent:this.engine.context.lexicalScope,bindings:new Map}:void 0,p=this.inferredSignature||this._derivedSignature?void 0:F0i(this.engine,e.evaluate,this.signature.type),f=this.engine.expr(p??e.evaluate,{form:"raw",scope:m});if(!f.isValid)throw Error(`Invalid function ${f.toString()}`);if(this.inferredSignature&&y(f)&&f.operator==="Function"&&this._setSignature(()=>{let[x,N]=f.nops===1?Pmt(f.ops[0]):[f.ops[0],f.ops.slice(1)],S=rY(N),M=(S<0?N:N.slice(0,S)).map(Y=>{let k=mhi(Y),X=nd(Y),T=Vmt(X),V=T===void 0?Q3e(X,x):void 0,K=T??V??"unknown",J=k!==void 0?{name:k,type:K}:{type:K};return V!==void 0?{...J,lifted:!0}:J}),R={kind:"signature",...s$(N,M),...JIe(N),result:e0i(f,M,t0i(x,M,OCi(x,N,x.type.type)))};return new ye(R,this.engine._typeResolver)}),y(f)&&f.operator==="Function"){this._isLambda=!0,this._lambdaLiteral=f,$8e(this,f),KV(this.engine,f,this);let x=GA(this.engine,f,{selfName:this.name}),N=this.effectsDeclared?u.stated?u:{stated:!0,effects:this._effects}:void 0;if(N!==void 0){let S=this._rederiving&&this._contractTrusted;if(this._rederiving||(this._contractTrusted=x.unresolvedHead),!x.unresolvedHead&&!S&&!mp(x.effects,N.effects))throw new FF(this.name,N.effects,x.effects,sBe(this));u=N,c=x.draws,this._deriveEffects=void 0}else if(u.stated)this._deriveEffects=void 0;else{if(x.escapingWrite&&!this._bindsLocal)throw new FF(this.name,void 0,x.effects,void 0,!0);u={stated:!0,effects:x.effects},c=x.draws,this._deriveEffects=x.consultsRegistry?this._makeLiteralEffectsDeriver(f,e.readsRandomFrame===void 0):void 0}e.readsRandomFrame===void 0&&(this.readsRandomFrame=x.readsRandomFrame)}let C=wa(f),A=(x,N)=>{let S=C(x,N);return bA(S)?S.then(M=>Tge(M,f)?void 0:M):Tge(S,f)?void 0:S},b={operator:this.name,firstArgumentIndex:1},v=(x,N)=>N.numericApproximation===!0&&N.expression!==void 0&&y(N.expression)&&N.expression.nops===x.length?HF(this.engine,N.expression.ops):void 0,G=()=>y(f,"Function")&&(this.inferredSignature&&vhi(this)||CAi(f)),w=(x,N)=>{if(!G())return N();let S=x?.type??this.engine.type(Er(this.signature.type)??"unknown"),M=Y=>whi(this.engine,S,!0,Y)??Y,R=fAi(f,N);return R instanceof Promise?R.then(Y=>M(Y)):M(R)};h=(x,N)=>{let S=this.lazy?{...N,holdArguments:!0,arityFrame:b}:{...N,arityFrame:b,exactSources:v(x,N)};return G()?w(N.expression,()=>A(x,S)):A(x,S)},Object.defineProperty(h,"toString",{value:()=>f.toString()}),Object.defineProperty(h,"applyAwaiting",{value:(x,N)=>{let S=this.engine,M=N._effects??S._evaluationEffects??S.effects,R=dk(N._contextStack??S._evalContextStack),Y={...N,_effects:M,_contextStack:R,awaitStatements:!0,arityFrame:b,exactSources:this.lazy?void 0:v(x,N)},k=()=>ds(S,M,()=>A(x,this.lazy?{...Y,holdArguments:!0}:Y),R,N._precisionWindow);return G()?w(N.expression,k):k()}})}else typeof e.evaluate=="function"?h=e.evaluate:h=this.evaluate;this.evaluate=h,!this.broadcastable&&!this._isLambda&&(this._broadcastSlots!==void 0?this.broadcastable=!0:(o&&r===a3t(this.signature.type)||!this._isMultiClause&&this.lazy!==!0&&!this.scoped&&(typeof e.evaluate=="function"||typeof e.evaluateAsync=="function")&&Sht(this.signature.type))&&(this.broadcastable=!0,this._broadcastFlagDerivedFrom=a3t(this.signature.type))),this.evaluateAsync!==void 0&&this.evaluate===void 0&&(this.engine._hasAsyncOnlyOperator=!0),this._setEffects(u.stated?u.effects:this._effects),u.stated&&(this._inferredDraws=c)}},UAi={stated:!1,effects:void 0};








var u3t=new Set;


















var qAi=new WeakSet;



var ebi=new Set(["Simplify","Expand","ExpandAll","Factor","Together","Distribute","TrigExpand","TrigReduce","TrigToExp","PolynomialQuotient","PolynomialRemainder","PolynomialGCD","Resultant","Cancel","PartialFraction","Apart","Discriminant"]),exn=new Set(["Determinant","Trace","Dot","Norm","Mean","Sum"]);











var rxn=1e3;










var lxn=new Set([...ebi,"ReplaceAll"]);
var ypt=new Set;






























var h3t=new WeakMap;






















var Oge=class extends vA{phases;rational;current="preprocessing";time=0;counted=0;bound;constructor(e,i,n,r){super(e,i),r<=65536&&(this.bound=1n<<BigInt(r));let o=s=>{if(this.bound?s.numerator<=-this.bound||s.numerator>=this.bound||s.denominator>=this.bound:(s.numerator<0n?-s.numerator:s.numerator).toString(2).length>r||s.denominator.toString(2).length>r)throw new Ls("intermediate-coefficient-limit");return s};this.rational={...Io,add:(s,a)=>o(Io.add(o(s),o(a))),mul:(s,a)=>o(Io.mul(o(s),o(a))),neg:s=>o(Io.neg(o(s))),inv:s=>o(Io.inv(o(s))),fromInteger:s=>o(Io.fromInteger(s))},n&&(this.phases=Object.fromEntries(["preprocessing","modular","finite-factorization","hensel","recombination","reconstruction","recovery-filter","trial-division","lattice","norm","rational-factorization","recovery","verification"].map(s=>[s,{milliseconds:0,operations:0}])),this.time=globalThis.performance.now())}phase(e){if(this.phases){let i=globalThis.performance.now();this.phases[this.current].milliseconds+=i-this.time,this.phases[this.current].operations+=this.operations-this.counted,this.time=i,this.counted=this.operations}this.current=e}scope(e,i){let n=this.current;this.phase(e);try{return i()}finally{this.phase(n)}}},cVe=class extends Error{};










var r8=class{constructor(t,e,i){if(this.modulus=t,this.work=i,t<2n||e.length<2||e.at(-1)!==1n)throw new RangeError("Expected a monic field polynomial and modulus >= 2");this.degree=e.length-1,this.defining=Object.freeze(e.map(n=>this.scalar(n)))}modulus;work;degree;defining;scalar(t){let e=t%this.modulus;return e<0n?e+this.modulus:e}element(t){this.work.tick(t.length);let e=t.map(i=>this.scalar(i));for(let i=e.length-1;i>=this.degree;i--)if(e[i]){this.work.tick(this.degree);for(let n=0;n<this.degree;n++)e[i-this.degree+n]=this.scalar(e[i-this.degree+n]-e[i]*this.defining[n])}for(e.length=Math.min(e.length,this.degree);e.length&&!e.at(-1);)e.pop();return e}addElement(t,e){return this.work.tick(Math.max(t.length,e.length)),this.element(Array.from({length:Math.max(t.length,e.length)},(i,n)=>(t[n]??0n)+(e[n]??0n)))}mulElement(t,e){if(!t.length||!e.length)return[];let i=Array(t.length+e.length-1).fill(0n);for(let n=0;n<t.length;n++)if(t[n]){this.work.tick(e.length);for(let r=0;r<e.length;r++)i[n+r]+=t[n]*e[r]}return this.element(i)}normalize(t){let e=t.map(i=>this.element(i));for(;e.length&&!e.at(-1).length;)e.pop();return e}sub(t,e){return this.normalize(Array.from({length:Math.max(t.length,e.length)},(i,n)=>this.addElement(t[n]??[],(e[n]??[]).map(r=>-r))))}mul(t,e){if(!t.length||!e.length)return[];let i=Array.from({length:t.length+e.length-1},()=>[]);for(let n=0;n<t.length;n++)for(let r=0;r<e.length;r++)i[n+r]=this.addElement(i[n+r],this.mulElement(t[n],e[r]));return this.normalize(i)}divrem(t,e){if(!e.length||e.at(-1).length!==1||e.at(-1)[0]!==1n)throw new RangeError("Prime-power polynomial division requires a monic divisor");let i=this.normalize(t),n=Array.from({length:Math.max(0,i.length-e.length+1)},()=>[]);for(let r=n.length-1;r>=0;r--){let o=i[r+e.length-1];n[r]=o;for(let s=0;s<e.length;s++)i[r+s]=this.addElement(i[r+s],this.mulElement(o,e[s]).map(a=>-a))}return[this.normalize(n),this.normalize(i)]}},vxn=class{constructor(e,i,n,r,o){this.prime=i,this.work=o,this.modulus=BigInt(i),this.defining=Object.freeze([...n]);let s=new id(r,o),a=u=>u.map(c=>c.map(BigInt)),l=u=>u.map(c=>c.map(Number));if(!e.length||e.some(u=>u.length<2||u.at(-1).length!==1||u.at(-1)[0]!==1))throw new RangeError("Expected nonconstant monic factors");let g=u=>{if(u.length===1)return{polynomial:a(u[0])};let c=u.reduce((C,A)=>C+A.length-1,0)/2,d=1,I=u[0].length-1;for(;d<u.length-1&&I<c;)I+=u[d++].length-1;let h=g(u.slice(0,d)),m=g(u.slice(d)),p=l(h.polynomial),f=l(m.polynomial);return{left:h,right:m,polynomial:a(s.mul(p,f)),inverse:a(s.inverseMod(s.divrem(f,p)[1],p))}};this.root=g(e)}prime;work;root;modulus;defining;factors(){let e=i=>i.left?[...e(i.left),...e(i.right)]:[i.polynomial.map(n=>[...n])];return e(this.root)}lift(e,i=this.defining){let n=this.modulus,r=n*n;if(i.length!==this.defining.length||i.some((g,u)=>(g-this.defining[u])%n!==0n))throw new gu("Incompatible lifted coefficient field");let o=new r8(n,this.defining,this.work),s=new r8(r,i,this.work),a=(g,u)=>{if(u.length!==g.polynomial.length||u.at(-1).length!==1||u.at(-1)[0]!==1n||o.sub(u,g.polynomial).length)throw new gu("Invalid number field Hensel target");if(!g.left)return{polynomial:u};let c=g.left.polynomial,d=g.right.polynomial,I=s.sub(u,s.mul(c,d)).map(v=>v.map(G=>{if(G%n)throw new gu("Invalid number field Hensel congruence");return G/n})),h=o.divrem(o.mul(I,g.inverse),c)[1],[m,p]=o.divrem(o.sub(I,o.mul(h,d)),c);if(p.length)throw new gu("Invalid number field Hensel correction");let f=(v,G)=>s.normalize(v.map((w,x)=>s.addElement(w,(G[x]??[]).map(N=>n*N)))),C=f(c,h),A=f(d,m),b=s.divrem(s.mul(g.inverse,s.sub([[2n]],s.mul(A,g.inverse))),C)[1];return{polynomial:u,inverse:b,left:a(g.left,C),right:a(g.right,A)}},l=a(this.root,s.normalize(e));this.root=l,this.modulus=r,this.defining=Object.freeze([...i])}};
var wxn=t=>t<0n?-t:t,Gxn=(t,e)=>t<0n?-((-2n*t+e)/(2n*e)):(2n*t+e)/(2n*e),xxn=class{constructor(e,i,n,r){this.degree=e,this.modulus=i,this.work=r,this.ring=new r8(i,n,r);let o=n.length-1;if(o>=e)throw new RangeError("Expected a proper residue extension");let s=Array.from({length:e},(c,d)=>{let I=Array(e).fill(0n);if(d<o)I[d]=i;else{I[d]=1n;let h=this.ring.element(I);for(let m=0;m<o;m++)I[m]=-(h[m]??0n)}return I});this.basis=_ui(s,r).basis;let{mu:a,norms:l}=Jui(this.basis,r),g=this.basis.map(c=>c.map(d=>ss(d)));for(let c=0;c<e;c++)for(let d=0;d<c;d++)r.tick(e),g[c]=g[c].map((I,h)=>Io.add(I,Io.neg(Io.mul(a[c][d],g[d][h]))));let u=g.map((c,d)=>c.map(I=>Io.mul(I,Io.inv(l[d]))));for(let c=e-1;c>=0;c--)for(let d=c+1;d<e;d++)r.tick(e),u[c]=u[c].map((I,h)=>Io.add(I,Io.neg(Io.mul(a[d][c],u[d][h]))));this.forms=u.map(c=>c.map(d=>{let I=d.numerator*i;if(I%d.denominator)throw new gu("Nonintegral ideal dual");return I/d.denominator}))}degree;modulus;work;basis;forms;ring;certified(e){return this.forms.every(i=>2n*e*i.reduce((n,r)=>n+wxn(r),0n)<this.modulus)}recover(e,i){let n=this.ring.element(e.map(o=>o*i)),r=Array.from({length:this.degree},(o,s)=>n[s]??0n);for(let o=0;o<this.degree;o++){this.work.tick(this.degree);let s=Gxn(this.forms[o].reduce((a,l,g)=>a+l*(n[g]??0n),0n),this.modulus);for(let a=0;a<this.degree;a++)r[a]-=s*this.basis[o][a]}return r}},Ibi=(t,e)=>t/Wx(t,e)*e,DLe=t=>t<0n?-t:t;





var b3t=Symbol("certified-number-field"),xpt=class mbi{constructor(e,i,n){if(this.definingPolynomial=e,this.certificationOperations=i,n!==b3t)throw new RangeError("Use RationalNumberField.create to certify the defining polynomial");this.degree=e.length-1,this.zero=Object.freeze({field:this,coefficients:Object.freeze([])}),this.one=Object.freeze({field:this,coefficients:Object.freeze([Object.freeze(ss(1n))])}),this.elements.add(this.zero),this.elements.add(this.one),this.arithmetic=this.withWork(new vA(Number.MAX_SAFE_INTEGER)),this.generator=this.element([Io.zero,Io.one]),Object.freeze(this)}definingPolynomial;certificationOperations;elements=new WeakSet;degree;zero;one;generator;arithmetic;static create(e,i={}){let n=new id(Io).monic(e.map(o=>ss(o.numerator,o.denominator)));if(n.length<2)throw new RangeError("Number field requires a nonconstant defining polynomial");let r=LYe(n,i);if(r.status!=="complete")throw new Ls(`field-certification-${r.reason}`);if(r.factors.length!==1||r.factors[0].multiplicity!==1)throw new RangeError("Number field defining polynomial must be irreducible");return new mbi(Object.freeze(n.map(o=>Object.freeze(o))),r.statistics.operations,b3t)}element(e,i=new vA){let n=new id(i instanceof Oge?i.rational:Io,i).divrem(e.map(o=>ss(o.numerator,o.denominator)),this.definingPolynomial)[1],r=Object.freeze({field:this,coefficients:Object.freeze(n.map(o=>Object.freeze(o)))});return this.elements.add(r),r}withWork(e){let i=new id(e instanceof Oge?e.rational:Io,e),n=o=>{if(o.field!==this||!this.elements.has(o))throw new RangeError("Number field elements require an explicit embedding")},r=o=>{let s=o.length<=this.degree?i.trim(o):i.divrem(o,this.definingPolynomial)[1];if(!s.length)return this.zero;if(s.length===1&&s[0].numerator===1n&&s[0].denominator===1n)return this.one;let a=Object.freeze({field:this,coefficients:Object.freeze(s.map(l=>Object.freeze(l)))});return this.elements.add(a),a};return{zero:this.zero,one:this.one,add:(o,s)=>(n(o),n(s),r(i.add(o.coefficients,s.coefficients))),neg:o=>(n(o),r(i.scale(o.coefficients,ss(-1n)))),mul:(o,s)=>(n(o),n(s),o.coefficients.length===1?r(i.scale(s.coefficients,o.coefficients[0])):s.coefficients.length===1?r(i.scale(o.coefficients,s.coefficients[0])):r(i.mul(o.coefficients,s.coefficients))),inv:o=>(n(o),o.coefficients.length===1?r([i.field.inv(o.coefficients[0])]):r(i.inverseMod(o.coefficients,this.definingPolynomial))),isZero:o=>(n(o),!o.coefficients.length),fromInteger:o=>r([ss(o)])}}add(e,i){return this.arithmetic.add(e,i)}neg(e){return this.arithmetic.neg(e)}mul(e,i){return this.arithmetic.mul(e,i)}inv(e){return this.arithmetic.inv(e)}isZero(e){return this.arithmetic.isZero(e)}fromInteger(e){return this.arithmetic.fromInteger(e)}equals(e,i){return this.isZero(this.add(e,this.neg(i)))}},Mxn=new Set(["intermediate-coefficient-limit","number-field-lift-limit","finite-extension-dimension-limit"]);
var y3t=class extends Error{constructor(e){super("Factorization callback failed"),this.original=e}original};







var Cee=new Map,kxn=64;





var Xxn={operators:{Arctan:[{id:"26c47c",property:"BranchPoints",var:"z",argIndex:0,expr:["Arctan","z"],domain:["Union","ComplexNumbers",["Set","ComplexInfinity"]],point:null,condition:null,value:["Set",["Negate","ImaginaryUnit"],"ImaginaryUnit","ComplexInfinity"],assumptions:null},{id:"30ba67",property:"EssentialSingularities",var:"z",argIndex:0,expr:["Arctan","z"],domain:["Union","ComplexNumbers",["Set","ComplexInfinity"]],point:null,condition:null,value:["Set"],assumptions:null},{id:"3b11d3",property:"BranchCuts",var:"z",argIndex:0,expr:["Arctan","z"],domain:"ComplexNumbers",point:null,condition:null,value:["Set",["Multiply",["Interval",["Open","NegativeInfinity"],-1],"ImaginaryUnit"],["Multiply",["Interval",1,["Open","PositiveInfinity"]],"ImaginaryUnit"]],assumptions:null},{id:"48031d",property:"Poles",var:"z",argIndex:0,expr:["Arctan","z"],domain:["Union","ComplexNumbers",["Set","ComplexInfinity"]],point:null,condition:null,value:["Set"],assumptions:null},{id:"718a9b",property:"Zeros",var:"z",argIndex:0,expr:["Arctan","z"],domain:"ComplexNumbers",point:null,condition:null,value:["Set",0],assumptions:null},{id:"a6cd13",property:"IsHolomorphic",var:"z",argIndex:0,expr:["Arctan","z"],domain:["SetMinus","ComplexNumbers",["Union",["Multiply",["Interval",["Open","NegativeInfinity"],-1],"ImaginaryUnit"],["Multiply",["Interval",1,["Open","PositiveInfinity"]],"ImaginaryUnit"]]],point:null,condition:null,value:null,assumptions:null}],BarnesG:[{id:"971881",property:"IsHolomorphic",var:"z",argIndex:0,expr:["BarnesG","z"],domain:"ComplexNumbers",point:null,condition:null,value:null,assumptions:null},{id:"e488dc",property:"Zeros",var:"z",argIndex:0,expr:["BarnesG","z"],domain:"ComplexNumbers",point:null,condition:null,value:"NonPositiveIntegers",assumptions:null},{id:"f77124",property:"ComplexZeroMultiplicity",var:"z",argIndex:0,expr:["BarnesG","z"],domain:null,point:["Negate","n"],condition:null,value:["Add","n",1],assumptions:["And",["Element","n","NonNegativeIntegers"]]}],Beta:[{id:"1f72e9",property:"Residue",var:"z",argIndex:0,expr:["Beta","z","b"],domain:null,point:"a",condition:null,value:["Which",["Element",["Negate","a"],"NonNegativeIntegers"],["Binomial",["Subtract",["Negate","a"],"b"],["Negate","a"]],"True",0],assumptions:["And",["Element","a","ComplexNumbers"],["Element","b",["SetMinus","ComplexNumbers","NonPositiveIntegers"]]]}],ChebyshevT:[{id:"7a7d1d",property:"Zeros",var:"x",argIndex:1,expr:["ChebyshevT","n","x"],domain:"ComplexNumbers",point:null,condition:null,value:["Map",["Function",["Cos",["Multiply",["Divide",["Subtract",["Multiply",2,"k"],1],["Multiply",2,"n"]],"Pi"]],"k"],["Range",1,"n"]],assumptions:["Element","n","NonNegativeIntegers"]}],ChebyshevU:[{id:"ce39ac",property:"Zeros",var:"x",argIndex:1,expr:["ChebyshevU","n","x"],domain:"ComplexNumbers",point:null,condition:null,value:["Map",["Function",["Cos",["Multiply",["Divide","k",["Add","n",1]],"Pi"]],"k"],["Range",1,"n"]],assumptions:["Element","n","NonNegativeIntegers"]}],DedekindEta:[{id:"04f4a0",property:"Poles",var:"tau",argIndex:0,expr:["DedekindEta","tau"],domain:["Union","HH",["Set","ComplexInfinity"]],point:null,condition:null,value:["Set"],assumptions:null},{id:"39fb36",property:"Zeros",var:"tau",argIndex:0,expr:["DedekindEta","tau"],domain:"HH",point:null,condition:null,value:["Set"],assumptions:null},{id:"6d7668",property:"BranchCuts",var:"tau",argIndex:0,expr:["DedekindEta","tau"],domain:"HH",point:null,condition:null,value:["Set"],assumptions:null},{id:"e06d87",property:"IsHolomorphic",var:"tau",argIndex:0,expr:["DedekindEta","tau"],domain:"HH",point:null,condition:null,value:null,assumptions:null},{id:"f2e2c2",property:"BranchPoints",var:"tau",argIndex:0,expr:["DedekindEta","tau"],domain:["Union","HH",["Set","ComplexInfinity"]],point:null,condition:null,value:["Set"],assumptions:null}],Digamma:[{id:"394cdc",property:"IsHolomorphic",var:"z",argIndex:1,expr:["PolyGamma","m","z"],domain:["SetMinus","ComplexNumbers","NonPositiveIntegers"],point:null,condition:null,value:null,assumptions:["Element","m","NonNegativeIntegers"]},{id:"453c11",property:"Poles",var:"z",argIndex:0,expr:["Digamma","z"],domain:"ComplexNumbers",point:null,condition:null,value:"NonPositiveIntegers",assumptions:null},{id:"6000d0",property:"Zeros",var:"z",argIndex:0,expr:["Digamma","z"],domain:"ComplexNumbers",point:null,condition:null,value:["Map",["Function",["DigammaFunctionZero","n"],"n"],"NonNegativeIntegers"],assumptions:null},{id:"86333d",property:"Poles",var:"z",argIndex:1,expr:["PolyGamma","m","z"],domain:"ComplexNumbers",point:null,condition:null,value:"NonPositiveIntegers",assumptions:["Element","m","NonNegativeIntegers"]},{id:"d9403e",property:"IsMeromorphic",var:"z",argIndex:1,expr:["PolyGamma","m","z"],domain:"ComplexNumbers",point:null,condition:null,value:null,assumptions:["Element","m","NonNegativeIntegers"]},{id:"e7aef3",property:"IsHolomorphic",var:"z",argIndex:0,expr:["Digamma","z"],domain:["SetMinus","ComplexNumbers","NonPositiveIntegers"],point:null,condition:null,value:null,assumptions:null},{id:"f29019",property:"IsMeromorphic",var:"z",argIndex:0,expr:["Digamma","z"],domain:"ComplexNumbers",point:null,condition:null,value:null,assumptions:null}],DirichletL:[{id:"2a34c3",property:"Zeros",var:"s",argIndex:0,expr:["DirichletL","s","chi"],domain:null,point:null,condition:["And",["Element","s","ComplexNumbers"],["Less",0,["Real","s"],1]],value:["Map",["Function",["DirichletLZero","n","chi"],"n"],["SetMinus","Integers",["Set",0]]],assumptions:["And",["Element","q","PositiveIntegers"],["Element","chi",["DirichletGroup","q"]]]},{id:"8533f5",property:"BranchCuts",var:"s",argIndex:0,expr:["DirichletL","s","chi"],domain:["Union","ComplexNumbers",["Set","ComplexInfinity"]],point:null,condition:null,value:["Set"],assumptions:["And",["Element","q","PositiveIntegers"],["Element","chi",["DirichletGroup","q"]]]},{id:"97f631",property:"EssentialSingularities",var:"s",argIndex:0,expr:["DirichletL","s","chi"],domain:["Union","ComplexNumbers",["Set","ComplexInfinity"]],point:null,condition:null,value:["Set","ComplexInfinity"],assumptions:["And",["Element","q","PositiveIntegers"],["Element","chi",["DirichletGroup","q"]]]},{id:"9ba78a",property:"Zeros",var:"s",argIndex:0,expr:["DirichletL","s","chi"],domain:"ComplexNumbers",point:null,condition:["LessEqual",["Real","s"],0],value:["Which",["Equal","q",1],["Map",["Function",["Negate",["Multiply",2,"n"]],"n"],"PositiveIntegers"],["And",["Equal",["chi",-1],1],["NotEqual","q",1]],["Map",["Function",["Negate",["Multiply",2,"n"]],"n"],"NonNegativeIntegers"],["Equal",["chi",-1],-1],["Map",["Function",["Subtract",["Negate",["Multiply",2,"n"]],1],"n"],"NonNegativeIntegers"]],assumptions:["And",["Element","q","PositiveIntegers"],["Element","chi",["PrimitiveDirichletCharacters","q"]]]},{id:"bc755b",property:"Zeros",var:"s",argIndex:0,expr:["DirichletL","s","chi"],domain:"ComplexNumbers",point:null,condition:null,value:["Union",["ZerosOf",["Function",["DirichletL","s","chi"],"s"],["And",["Element","s","ComplexNumbers"],["LessEqual",["Real","s"],0]]],["Map",["Function",["DirichletLZero","n","chi"],"n"],["SetMinus","Integers",["Set",0]]]],assumptions:["And",["Element","q","PositiveIntegers"],["Element","chi",["DirichletGroup","q"]]]},{id:"ea8c55",property:"Poles",var:"s",argIndex:0,expr:["DirichletL","s","chi"],domain:["Union","ComplexNumbers",["Set","ComplexInfinity"]],point:null,condition:null,value:["Which",["Equal","chi",["DirichletCharacter","q",1]],["Set",1],"True",["Set"]],assumptions:["And",["Element","q","PositiveIntegers"],["Element","chi",["DirichletGroup","q"]]]},{id:"fe4692",property:"IsHolomorphic",var:"s",argIndex:0,expr:["DirichletL","s","chi"],domain:["Which",["Equal","chi",["DirichletCharacter","q",1]],["SetMinus","ComplexNumbers",["Set",1]],"True","ComplexNumbers"],point:null,condition:null,value:null,assumptions:["And",["Element","q","PositiveIntegers"],["Element","chi",["DirichletGroup","q"]]]}],EisensteinE:[{id:"26faf3",property:"Zeros",var:"tau",argIndex:1,expr:["EisensteinE",10,"tau"],domain:"ModularGroupFundamentalDomain",point:null,condition:null,value:["Set","ImaginaryUnit",["Exp",["Divide",["Multiply",["Multiply",2,"Pi"],"ImaginaryUnit"],3]]],assumptions:null},{id:"4a200a",property:"Zeros",var:"tau",argIndex:1,expr:["EisensteinE",4,"tau"],domain:"ModularGroupFundamentalDomain",point:null,condition:null,value:["Set",["Exp",["Divide",["Multiply",["Multiply",2,"Pi"],"ImaginaryUnit"],3]]],assumptions:null},{id:"6ae250",property:"Zeros",var:"tau",argIndex:1,expr:["EisensteinE",12,"tau"],domain:"ModularGroupFundamentalDomain",point:null,condition:null,value:["Set",["Divide",["Multiply","ImaginaryUnit",["Hypergeometric2F1",["Divide",1,6],["Divide",5,6],1,["Add",["Divide",1,2],["Divide",["Multiply",["Multiply",21,["Sqrt",10]],"ImaginaryUnit"],100]]]],["Hypergeometric2F1",["Divide",1,6],["Divide",5,6],1,["Subtract",1,["Add",["Divide",1,2],["Divide",["Multiply",["Multiply",21,["Sqrt",10]],"ImaginaryUnit"],100]]]]]],assumptions:null},{id:"83566f",property:"Zeros",var:"tau",argIndex:1,expr:["EisensteinE",8,"tau"],domain:"ModularGroupFundamentalDomain",point:null,condition:null,value:["Set",["Exp",["Divide",["Multiply",["Multiply",2,"Pi"],"ImaginaryUnit"],3]]],assumptions:null},{id:"ad91ae",property:"Zeros",var:"tau",argIndex:1,expr:["EisensteinE",14,"tau"],domain:"ModularGroupFundamentalDomain",point:null,condition:null,value:["Set","ImaginaryUnit",["Exp",["Divide",["Multiply",["Multiply",2,"Pi"],"ImaginaryUnit"],3]]],assumptions:null},{id:"cae067",property:"Zeros",var:"tau",argIndex:1,expr:["EisensteinE",2,"tau"],domain:"HH",point:null,condition:null,value:null,assumptions:null},{id:"e46697",property:"Zeros",var:"tau",argIndex:1,expr:["EisensteinE",["Multiply",2,"k"],"tau"],domain:"HH",point:null,condition:null,value:null,assumptions:["And",["Element","k",["Range",2,"PositiveInfinity"]]]},{id:"ec4f56",property:"Zeros",var:"tau",argIndex:1,expr:["EisensteinE",6,"tau"],domain:"ModularGroupFundamentalDomain",point:null,condition:null,value:["Set","ImaginaryUnit"],assumptions:null},{id:"f33f09",property:"Zeros",var:"tau",argIndex:1,expr:["EisensteinE",2,"tau"],domain:"HH",point:null,condition:["Element",["Real","tau"],["Interval",["Negate",["Divide",1,2]],["Open",["Divide",1,2]]]],value:null,assumptions:null}],Element:[{id:"3d25dd",property:"Solutions",var:"x",argIndex:null,expr:["Element",["ChebyshevT","n","x"],["Set",-1,1]],domain:"ComplexNumbers",point:null,condition:null,value:["Map",["Function",["Cos",["Multiply",["Divide","k","n"],"Pi"]],"k"],["Range",0,"n"]],assumptions:["Element","n","PositiveIntegers"]}],Exp:[{id:"0901a1",property:"Poles",var:"z",argIndex:0,expr:["Exp","z"],domain:["Union","ComplexNumbers",["Set","ComplexInfinity"]],point:null,condition:null,value:["Set"],assumptions:null},{id:"184c11",property:"BranchPoints",var:"z",argIndex:0,expr:["Exp","z"],domain:["Union","ComplexNumbers",["Set","ComplexInfinity"]],point:null,condition:null,value:["Set"],assumptions:null},{id:"28d158",property:"IsHolomorphic",var:"z",argIndex:0,expr:["Exp","z"],domain:"ComplexNumbers",point:null,condition:null,value:null,assumptions:null},{id:"b62d05",property:"BranchCuts",var:"z",argIndex:0,expr:["Exp","z"],domain:"ComplexNumbers",point:null,condition:null,value:["Set"],assumptions:null},{id:"bceb84",property:"Zeros",var:"z",argIndex:0,expr:["Exp","z"],domain:"ComplexNumbers",point:null,condition:null,value:["Set"],assumptions:null},{id:"be4b28",property:"EssentialSingularities",var:"z",argIndex:0,expr:["Exp","z"],domain:["Union","ComplexNumbers",["Set","ComplexInfinity"]],point:null,condition:null,value:["Set","ComplexInfinity"],assumptions:null}],Gamma:[{id:"2870f0",property:"Poles",var:"z",argIndex:0,expr:["Gamma","z"],domain:["Union","ComplexNumbers",["Set","ComplexInfinity"]],point:null,condition:null,value:"NonPositiveIntegers",assumptions:null},{id:"34d6ae",property:"EssentialSingularities",var:"z",argIndex:0,expr:["Gamma","z"],domain:["Union","ComplexNumbers",["Set","ComplexInfinity"]],point:null,condition:null,value:["Set","ComplexInfinity"],assumptions:null},{id:"798c5d",property:"IsHolomorphic",var:"z",argIndex:0,expr:["Gamma","z"],domain:["SetMinus","ComplexNumbers","NonPositiveIntegers"],point:null,condition:null,value:null,assumptions:null},{id:"9a44c5",property:"BranchCuts",var:"z",argIndex:0,expr:["Gamma","z"],domain:"ComplexNumbers",point:null,condition:null,value:["Set"],assumptions:null},{id:"a76328",property:"Zeros",var:"z",argIndex:0,expr:["Gamma","z"],domain:"ComplexNumbers",point:null,condition:null,value:["Set"],assumptions:null},{id:"d086bd",property:"BranchPoints",var:"z",argIndex:0,expr:["Gamma","z"],domain:["Union","ComplexNumbers",["Set","ComplexInfinity"]],point:null,condition:null,value:["Set"],assumptions:null}],JacobiTheta:[{id:"154c44",property:"Zeros",var:"z",argIndex:1,expr:["JacobiTheta",1,"z","tau"],domain:"ComplexNumbers",point:null,condition:null,value:null,assumptions:["Element","tau","HH"]},{id:"926b2c",property:"Zeros",var:"z",argIndex:1,expr:["JacobiTheta",4,"z","tau"],domain:"ComplexNumbers",point:null,condition:null,value:null,assumptions:["Element","tau","HH"]},{id:"ad1eaf",property:"Zeros",var:"z",argIndex:1,expr:["JacobiTheta",2,"z","tau"],domain:"ComplexNumbers",point:null,condition:null,value:null,assumptions:["Element","tau","HH"]},{id:"caf10a",property:"Zeros",var:"z",argIndex:1,expr:["JacobiTheta",3,"z","tau"],domain:"ComplexNumbers",point:null,condition:null,value:null,assumptions:["Element","tau","HH"]}],LambertW:[{id:"0d3b91",property:"IsHolomorphic",var:"z",argIndex:0,expr:["LambertW","z"],domain:["SetMinus","ComplexNumbers",["Interval",["Open","NegativeInfinity"],["Negate",["Exp",-1]]]],point:null,condition:null,value:null,assumptions:null},{id:"17eaad",property:"BranchPoints",var:"z",argIndex:0,expr:["LambertW","z","k"],domain:["Union","ComplexNumbers",["Set","ComplexInfinity"]],point:null,condition:null,value:["Set",0,["Negate",["Exp",-1]],"ComplexInfinity"],assumptions:["Element","k",["Set",-1,1]]},{id:"276d78",property:"BranchCuts",var:"z",argIndex:0,expr:["LambertW","z","k"],domain:"ComplexNumbers",point:null,condition:null,value:["Set",["Interval",["Open","NegativeInfinity"],["Negate",["Exp",-1]]],["Interval",["Negate",["Exp",-1]],0],["Interval",["Open","NegativeInfinity"],0]],assumptions:["Element","k",["Set",-1,1]]},{id:"2caf78",property:"IsHolomorphic",var:"z",argIndex:0,expr:["LambertW","z","k"],domain:["SetMinus","ComplexNumbers",["Interval",["Open","NegativeInfinity"],0]],point:null,condition:null,value:null,assumptions:["Element","k",["SetMinus","Integers",["Set",0]]]},{id:"41ece5",property:"BranchPoints",var:"z",argIndex:0,expr:["LambertW","z"],domain:["Union","ComplexNumbers",["Set","ComplexInfinity"]],point:null,condition:null,value:["Set",["Negate",["Exp",-1]],"ComplexInfinity"],assumptions:null},{id:"6191cd",property:"BranchCuts",var:"z",argIndex:0,expr:["LambertW","z","k"],domain:"ComplexNumbers",point:null,condition:null,value:["Set",["Interval",["Open","NegativeInfinity"],0]],assumptions:["Element","k",["SetMinus","Integers",["Set",-1,0,1]]]},{id:"766302",property:"Zeros",var:"z",argIndex:0,expr:["LambertW","z","k"],domain:"ComplexNumbers",point:null,condition:null,value:["Set"],assumptions:["Element","k",["SetMinus","Integers",["Set",0]]]},{id:"aca420",property:"Poles",var:"z",argIndex:0,expr:["LambertW","z","k"],domain:["Union","ComplexNumbers",["Set","ComplexInfinity"]],point:null,condition:null,value:["Set"],assumptions:["Element","k","Integers"]},{id:"e6e7a2",property:"BranchPoints",var:"z",argIndex:0,expr:["LambertW","z","k"],domain:["Union","ComplexNumbers",["Set","ComplexInfinity"]],point:null,condition:null,value:["Set",0,"ComplexInfinity"],assumptions:["Element","k",["SetMinus","Integers",["Set",-1,0,1]]]},{id:"f0f17c",property:"Zeros",var:"z",argIndex:0,expr:["LambertW","z"],domain:"ComplexNumbers",point:null,condition:null,value:["Set",0],assumptions:null},{id:"fdfb16",property:"BranchCuts",var:"z",argIndex:0,expr:["LambertW","z"],domain:"ComplexNumbers",point:null,condition:null,value:["Set",["Interval",["Open","NegativeInfinity"],["Negate",["Exp",-1]]]],assumptions:null}],LegendrePolynomial:[{id:"0745ee",property:"Zeros",var:"z",argIndex:1,expr:["LegendrePolynomial","n","z"],domain:"ComplexNumbers",point:null,condition:null,value:null,assumptions:["Element","n","NonNegativeIntegers"]},{id:"22a42f",property:"BranchCuts",var:"z",argIndex:1,expr:["LegendrePolynomial","n","z"],domain:"ComplexNumbers",point:null,condition:null,value:["Set"],assumptions:["Element","n","NonNegativeIntegers"]},{id:"40fa59",property:"IsHolomorphic",var:"z",argIndex:1,expr:["LegendrePolynomial","n","z"],domain:"ComplexNumbers",point:null,condition:null,value:null,assumptions:["Element","n","PositiveIntegers"]},{id:"7680d3",property:"BranchPoints",var:"z",argIndex:1,expr:["LegendrePolynomial","n","z"],domain:["Union","ComplexNumbers",["Set","ComplexInfinity"]],point:null,condition:null,value:["Set"],assumptions:["Element","n","NonNegativeIntegers"]},{id:"99e62f",property:"EssentialSingularities",var:"z",argIndex:1,expr:["LegendrePolynomial","n","z"],domain:["Union","ComplexNumbers",["Set","ComplexInfinity"]],point:null,condition:null,value:["Set"],assumptions:["Element","n","NonNegativeIntegers"]},{id:"d36fd7",property:"Poles",var:"z",argIndex:1,expr:["LegendrePolynomial","n","z"],domain:["Union","ComplexNumbers",["Set","ComplexInfinity"]],point:null,condition:null,value:["Set","ComplexInfinity"],assumptions:["Element","n","PositiveIntegers"]}],Ln:[{id:"1d447b",property:"Zeros",var:"z",argIndex:0,expr:["Ln","z"],domain:"ComplexNumbers",point:null,condition:null,value:["Set",1],assumptions:null},{id:"4538ba",property:"IsHolomorphic",var:"z",argIndex:0,expr:["Ln","z"],domain:["SetMinus","ComplexNumbers",["Interval",["Open","NegativeInfinity"],0]],point:null,condition:null,value:null,assumptions:null},{id:"940c48",property:"BranchPoints",var:"z",argIndex:0,expr:["Ln","z"],domain:["Union","ComplexNumbers",["Set","ComplexInfinity"]],point:null,condition:null,value:["Set","ComplexInfinity",0],assumptions:null},{id:"b5ded1",property:"BranchCuts",var:"z",argIndex:0,expr:["Ln","z"],domain:"ComplexNumbers",point:null,condition:null,value:["Set",["Interval",["Open","NegativeInfinity"],0]],assumptions:null},{id:"c1bee1",property:"AnalyticContinuation",var:"z",argIndex:0,expr:["Ln","z"],domain:null,point:null,condition:null,value:["Subtract",["Ln",["Negate","b"]],["Multiply","Pi","ImaginaryUnit"]],assumptions:["And",["Element","a","ComplexNumbers"],["Element","b","ComplexNumbers"],["Less",["Imaginary","a"],0],["Greater",["Imaginary","b"],0],["Less",["Subtract",["Multiply",["Real","a"],["Imaginary","b"]],["Multiply",["Real","b"],["Imaginary","a"]]],0]]},{id:"c464e3",property:"Poles",var:"z",argIndex:0,expr:["Ln","z"],domain:["Union","ComplexNumbers",["Set","ComplexInfinity"]],point:null,condition:null,value:["Set"],assumptions:null},{id:"cbfd70",property:"AnalyticContinuation",var:"t",argIndex:null,expr:["Ln",["Multiply","R",["Exp",["Multiply","ImaginaryUnit","t"]]]],domain:null,point:null,condition:null,value:["Add",["Ln","R"],["Multiply","theta","ImaginaryUnit"]],assumptions:["And",["Element","R",["Interval",["Open",0],["Open","PositiveInfinity"]]],["Element","theta","RealNumbers"]]},{id:"ddc8a1",property:"EssentialSingularities",var:"z",argIndex:0,expr:["Ln","z"],domain:["Union","ComplexNumbers",["Set","ComplexInfinity"]],point:null,condition:null,value:["Set"],assumptions:null},{id:"ed6590",property:"AnalyticContinuation",var:"z",argIndex:0,expr:["Ln","z"],domain:null,point:null,condition:null,value:["Add",["Ln",["Negate","b"]],["Multiply","Pi","ImaginaryUnit"]],assumptions:["And",["Element","a","ComplexNumbers"],["Element","b","ComplexNumbers"],["Greater",["Imaginary","a"],0],["Less",["Imaginary","b"],0],["Greater",["Subtract",["Multiply",["Real","a"],["Imaginary","b"]],["Multiply",["Real","b"],["Imaginary","a"]]],0]]}],LogBarnesG:[{id:"037342",property:"IsHolomorphic",var:"z",argIndex:0,expr:["LogBarnesG","z"],domain:["SetMinus","ComplexNumbers",["Interval",["Open","NegativeInfinity"],0]],point:null,condition:null,value:null,assumptions:null},{id:"2b021c",property:"Zeros",var:"z",argIndex:0,expr:["LogBarnesG","z"],domain:"ComplexNumbers",point:null,condition:null,value:["Set",1,2,3],assumptions:null},{id:"c3e340",property:"BranchPoints",var:"z",argIndex:0,expr:["LogBarnesG","z"],domain:"ComplexNumbers",point:null,condition:null,value:"NonPositiveIntegers",assumptions:null},{id:"e1f73d",property:"BranchCuts",var:"z",argIndex:0,expr:["LogBarnesG","z"],domain:"ComplexNumbers",point:null,condition:null,value:["Map",["Function",["Interval",["Open",["Subtract",["Negate","n"],1]],["Open",["Negate","n"]]],"n"],"NonNegativeIntegers"],assumptions:null}],ModularJ:[{id:"1b2d8a",property:"Zeros",var:"tau",argIndex:0,expr:["ModularJ","tau"],domain:"HH",point:null,condition:null,value:["Map",["Function",["ModularGroupAction","gamma",["Exp",["Divide",["Multiply",["Multiply",2,"Pi"],"ImaginaryUnit"],3]]],"gamma"],"PSL2Z"],assumptions:null},{id:"27f9d2",property:"IsHolomorphic",var:"tau",argIndex:0,expr:["ModularJ","tau"],domain:"HH",point:null,condition:null,value:null,assumptions:null},{id:"ea3e3c",property:"Zeros",var:"tau",argIndex:0,expr:["ModularJ","tau"],domain:"ModularGroupFundamentalDomain",point:null,condition:null,value:["Set",["Exp",["Divide",["Multiply",["Multiply",2,"Pi"],"ImaginaryUnit"],3]]],assumptions:null}],ModularLambda:[{id:"55ee4a",property:"IsHolomorphic",var:"tau",argIndex:0,expr:["ModularLambda","tau"],domain:["Union","HH",["Set",["Multiply","ImaginaryUnit","PositiveInfinity"]]],point:null,condition:null,value:null,assumptions:null}],Sin:[{id:"114913",property:"IsHolomorphic",var:"z",argIndex:0,expr:["Sin","z"],domain:"ComplexNumbers",point:null,condition:null,value:null,assumptions:null},{id:"2f6818",property:"Zeros",var:"z",argIndex:0,expr:["Sin","z"],domain:"ComplexNumbers",point:null,condition:null,value:["Map",["Function",["Multiply","Pi","n"],"n"],"Integers"],assumptions:null},{id:"6aa0bc",property:"EssentialSingularities",var:"z",argIndex:0,expr:["Sin","z"],domain:["Union","ComplexNumbers",["Set","ComplexInfinity"]],point:null,condition:null,value:["Set","ComplexInfinity"],assumptions:null},{id:"96550d",property:"BranchPoints",var:"z",argIndex:0,expr:["Sin","z"],domain:["Union","ComplexNumbers",["Set","ComplexInfinity"]],point:null,condition:null,value:["Set"],assumptions:null},{id:"a45c61",property:"BranchCuts",var:"z",argIndex:0,expr:["Sin","z"],domain:"ComplexNumbers",point:null,condition:null,value:["Set"],assumptions:null},{id:"f4cc9e",property:"Poles",var:"z",argIndex:0,expr:["Sin","z"],domain:["Union","ComplexNumbers",["Set","ComplexInfinity"]],point:null,condition:null,value:["Set"],assumptions:null}],Sinc:[{id:"1349b5",property:"Zeros",var:"z",argIndex:null,expr:["Sinc",["Multiply","Pi","z"]],domain:"ComplexNumbers",point:null,condition:null,value:["Filter","Integers",["Function",["NotEqual","n",0],"n"]],assumptions:null},{id:"a527c4",property:"IsHolomorphic",var:"z",argIndex:0,expr:["Sinc","z"],domain:"ComplexNumbers",point:null,condition:null,value:null,assumptions:null},{id:"af4516",property:"Zeros",var:"z",argIndex:0,expr:["Sinc","z"],domain:"ComplexNumbers",point:null,condition:null,value:["Map",["Function",["Multiply","Pi","n"],"n"],["Filter","Integers",["Function",["NotEqual","n",0],"n"]]],assumptions:null}],WeierstrassP:[{id:"69eb9b",property:"IsHolomorphic",var:"z",argIndex:0,expr:["WeierstrassP","z","tau"],domain:["SetMinus","ComplexNumbers",["Lattice",1,"tau"]],point:null,condition:null,value:null,assumptions:["Element","tau","HH"]},{id:"ae2c5d",property:"Poles",var:"z",argIndex:0,expr:["WeierstrassP","z","tau"],domain:"ComplexNumbers",point:null,condition:null,value:["Lattice",1,"tau"],assumptions:["Element","tau","HH"]},{id:"c6234b",property:"Zeros",var:"z",argIndex:0,expr:["WeierstrassP","z","ImaginaryUnit"],domain:"ComplexNumbers",point:null,condition:null,value:null,assumptions:null}],WeierstrassSigma:[{id:"1da705",property:"Zeros",var:"z",argIndex:0,expr:["WeierstrassSigma","z","tau"],domain:"ComplexNumbers",point:null,condition:null,value:["Lattice",1,"tau"],assumptions:["Element","tau","HH"]},{id:"881aee",property:"IsHolomorphic",var:"z",argIndex:0,expr:["WeierstrassSigma","z","tau"],domain:"ComplexNumbers",point:null,condition:null,value:null,assumptions:["Element","tau","HH"]}],WeierstrassZeta:[{id:"151e42",property:"IsHolomorphic",var:"z",argIndex:0,expr:["WeierstrassZeta","z","tau"],domain:["SetMinus","ComplexNumbers",["Lattice",1,"tau"]],point:null,condition:null,value:null,assumptions:["Element","tau","HH"]},{id:"6021ba",property:"Poles",var:"z",argIndex:0,expr:["WeierstrassZeta","z","tau"],domain:"ComplexNumbers",point:null,condition:null,value:["Lattice",1,"tau"],assumptions:["Element","tau","HH"]}],Zeta:[{id:"2e1ff3",property:"Zeros",var:"s",argIndex:0,expr:["Zeta","s"],domain:"RealNumbers",point:null,condition:null,value:["Map",["Function",["Negate",["Multiply",2,"n"]],"n"],"PositiveIntegers"],assumptions:null},{id:"36a095",property:"BranchPoints",var:"s",argIndex:0,expr:["Zeta","s"],domain:["Union","ComplexNumbers",["Set","ComplexInfinity"]],point:null,condition:null,value:["Set"],assumptions:null},{id:"52c4ab",property:"Poles",var:"s",argIndex:0,expr:["Zeta","s"],domain:["Union","ComplexNumbers",["Set","ComplexInfinity"]],point:null,condition:null,value:["Set",1],assumptions:null},{id:"692e42",property:"Zeros",var:"s",argIndex:0,expr:["Zeta","s"],domain:"ComplexNumbers",point:null,condition:null,value:["Union",["Map",["Function",["Negate",["Multiply",2,"n"]],"n"],"PositiveIntegers"],["Map",["Function",["RiemannZetaZero","n"],"n"],["Filter","Integers",["Function",["NotEqual","n",0],"n"]]]],assumptions:null},{id:"8b5ddb",property:"IsHolomorphic",var:"s",argIndex:0,expr:["Zeta","s"],domain:["SetMinus","ComplexNumbers",["Set",1]],point:null,condition:null,value:null,assumptions:null},{id:"9a258f",property:"BranchCuts",var:"s",argIndex:0,expr:["Zeta","s"],domain:["Union","ComplexNumbers"],point:null,condition:null,value:["Set"],assumptions:null},{id:"a78abc",property:"Zeros",var:"s",argIndex:0,expr:["Zeta","s"],domain:"ComplexNumbers",point:null,condition:["LessEqual",0,["Real","s"],1],value:["Map",["Function",["RiemannZetaZero","n"],"n"],["Filter","Integers",["Function",["NotEqual","n",0],"n"]]],assumptions:null},{id:"fdb94b",property:"EssentialSingularities",var:"s",argIndex:0,expr:["Zeta","s"],domain:["Union","ComplexNumbers",["Set","ComplexInfinity"]],point:null,condition:null,value:["Set","ComplexInfinity"],assumptions:null}]}},o8=Xxn,Hxn=class{constructor(e,i,n){this.ce=e,this.operator=i,this.entries=n}ce;operator;entries;_cache=new Map;boxed(e,i){let n=`${e}:${i}`,r=this._cache.get(n);if(r!==void 0||this._cache.has(n))return r;let o=this.entries.find(l=>l.property===e&&l.assumptions==null&&l.condition==null)??this.entries.find(l=>l.property===e),s,a=o?.[i];if(a!=null)try{let l=this.ce.expr(a);l.isValid&&(s=l)}catch{s=void 0}return this._cache.set(n,s),s}get poles(){return this.boxed("Poles","value")}get zeros(){return this.boxed("Zeros","value")}get branchPoints(){return this.boxed("BranchPoints","value")}get branchCuts(){return this.boxed("BranchCuts","value")}get essentialSingularities(){return this.boxed("EssentialSingularities","value")}get holomorphicDomain(){return this.boxed("IsHolomorphic","domain")}get isMeromorphic(){return this.entries.some(e=>e.property==="IsMeromorphic")?!0:void 0}},v3t=new WeakMap;
var Txn=new Set(Object.keys(o8.operators).filter(t=>o8.operators[t].some(e=>e.property==="BranchCuts")));

var zxn=new Set(Object.keys(o8.operators).filter(t=>o8.operators[t].some(e=>e.property==="Poles")));








var ybi=()=>({total:new Map,max:new Map});



var w3t=1024,XLe=new WeakMap,HLe=new WeakSet;
var G3t=new WeakMap;















var Oxn=new ne("1.7976931348623157e308"),Pxn=new ne("2.2250738585072014e-308");
var k0=(t,e=ne.ZERO)=>({re:t,im:e});
var Uxn={Arcsin:tle,Arccos:gIe,Arctan:_ke,Arccot:$ut,Arcsec:Qut,Arccsc:Uut,Arsinh:jut,Arcosh:Jut,Artanh:_ut,Arcoth:Put,Arsech:Out,Arcsch:jke},Qxn=new Set(["Arcsin","Arccos","Arsinh","Arcosh"]),$xn=new Set(["Arccsc","Arcsec","Arcsch","Arsech"]),NCe=1e-280,N3t=1e-100,qxn=new Set(["Arcsin","Arccos","Arcsec","Arccsc","Arcosh","Artanh","Arcoth","Arsech"]),eNn=new Set(["Arsinh","Arcsch","Arctan","Arccot"]),tNn=1e-5;




var nNn={Sin:[[1,"Sin"],[1,"Cos"],[-1,"Sin"],[-1,"Cos"]],Cos:[[1,"Cos"],[-1,"Sin"],[-1,"Cos"],[1,"Sin"]],Sec:[[1,"Sec"],[-1,"Csc"],[-1,"Sec"],[1,"Csc"]],Csc:[[1,"Csc"],[1,"Sec"],[-1,"Csc"],[-1,"Sec"]],Tan:[[1,"Tan"],[-1,"Cot"],[1,"Tan"],[-1,"Cot"]],Cot:[[1,"Cot"],[-1,"Tan"],[1,"Cot"],[-1,"Tan"]]},e3=["Sqrt",2],s_=["Sqrt",3],a_=["Sqrt",5],MCe=["Sqrt",6],Gbi=[[[0,1],{Sin:0,Cos:1,Tan:0,Cot:"ComplexInfinity",Sec:1,Csc:"ComplexInfinity"}],[[1,12],{Sin:["Divide",["Subtract",MCe,e3],4],Cos:["Divide",["Add",MCe,e3],4],Tan:["Subtract",2,s_],Cot:["Add",2,s_],Sec:["Subtract",MCe,e3],Csc:["Add",MCe,e3]}],[[1,10],{Sin:["Divide",["Subtract",a_,1],4],Cos:["Divide",["Sqrt",["Add",10,["Multiply",2,a_]]],4],Tan:["Divide",["Sqrt",["Subtract",25,["Multiply",10,a_]]],5],Cot:["Sqrt",["Add",5,["Multiply",2,a_]]],Sec:["Divide",["Sqrt",["Subtract",50,["Multiply",10,a_]]],5],Csc:["Add",1,a_]}],[[1,8],{Sin:"$\\frac{\\sqrt{2-\\sqrt2}}{2}$",Cos:"$\\frac{\\sqrt {2+{\\sqrt {2}}}}{2}$",Tan:"$\\sqrt{2} - 1$",Cot:"$\\sqrt{2} + 1$",Sec:"$\\sqrt{ 4 - 2\\sqrt{2}}$",Csc:"$\\sqrt{ 4 + 2\\sqrt{2}}$"}],[[1,6],{Sin:"$\\frac{1}{2}$",Cos:"$\\frac{\\sqrt{3}}{2}$",Tan:"$\\frac{\\sqrt{3}}{3}$",Cot:"$\\sqrt{3}$",Sec:"$\\frac{2\\sqrt{3}}{3}$",Csc:2}],[[1,5],{Sin:"$\\frac{\\sqrt{10- 2\\sqrt{5}}} {4}$",Cos:"$\\frac{1+ \\sqrt{5}} {4}$",Tan:"$\\sqrt{5-2\\sqrt5}$",Cot:"$\\frac{\\sqrt{25+10\\sqrt5}} {5}$",Sec:"$\\sqrt{5} - 1$",Csc:"$\\frac{\\sqrt{50+10\\sqrt{5}}} {5}$"}],[[1,4],{Sin:["Divide",e3,2],Cos:["Divide",e3,2],Tan:1,Cot:1,Sec:e3,Csc:e3}],[[3,10],{Sin:"$\\frac{1+ \\sqrt5} {4}$",Cos:"$\\frac{\\sqrt{10- 2\\sqrt5}} {4}$",Tan:"$\\frac{\\sqrt{25+10\\sqrt5}} {5}$",Cot:"$\\sqrt{5-2\\sqrt5}$",Sec:"$\\frac{\\sqrt{50+10\\sqrt5}} {5}$",Csc:"$\\sqrt5-1$"}],[[1,3],{Sin:["Divide",s_,2],Cos:"Half",Tan:s_,Cot:["Divide",s_,3],Sec:2,Csc:["Divide",["Multiply",2,s_],3]}],[[3,8],{Sin:"$\\frac{ \\sqrt{2 + \\sqrt{2}} } {2}$",Cos:"$\\frac{ \\sqrt{2 - \\sqrt{2}} } {2}$",Tan:"$\\sqrt{2} + 1$",Cot:"$\\sqrt{2} - 1$",Sec:"$\\sqrt{ 4 + 2 \\sqrt{2} }$",Csc:"$\\sqrt{ 4 - 2 \\sqrt{2} }$"}],[[2,5],{Sin:"$\\frac{\\sqrt{10+ 2\\sqrt{5}}} {4}$",Cos:"$\\frac{\\sqrt{5}-1} {4}$",Tan:"$\\sqrt{5+2\\sqrt{5}}$",Cot:"$\\frac{\\sqrt{25-10\\sqrt{5}}} {5}$",Sec:"$1 + \\sqrt{5}$",Csc:"$\\frac{\\sqrt{50-10\\sqrt{5}}} {5}$"}],[[5,12],{Sin:"$\\frac{\\sqrt{6} + \\sqrt{2}} {4}$",Cos:"$\\frac{ \\sqrt{6} - \\sqrt{2}} {4}$",Tan:"$2+\\sqrt{3}$",Cot:"$2-\\sqrt{3}$",Sec:"$\\sqrt{6}+\\sqrt{2}$",Csc:"$\\sqrt{6} - \\sqrt{2}$"}],[[1,2],{Sin:1,Cos:0,Tan:"ComplexInfinity",Cot:0,Sec:"ComplexInfinity",Csc:1}]];














var rNn=new Map([["Arcsin",!0],["Arccos",!0],["Arctan",!0],["Arccot",!0],["Arcsec",!0],["Arccsc",!0],["Arsinh",!1],["Arcosh",!1],["Artanh",!1],["Arcoth",!1],["Arsech",!1],["Arcsch",!1]]),oNn=10,MZe=t=>Number.isFinite(t)&&Math.abs(t)>=22250738585072014e-324,k3t=t=>!MZe(t);

var aNn=new Set(["Add","Subtract","Negate","Multiply","Divide","Rational","Power"]),V3t=1e5;
var gNn=t=>{if(t.isZero())return!1;let e=t.toNumber();return e===0||!Number.isFinite(e)},KLe=new Set(["Arcsin","Arccos","Arcosh","Artanh","Arccsc","Arcsec","Arcoth","Arsech"]),uNn=2e3;






var hNn=new Map([["Sin","Arcsin"],["Cos","Arccos"],["Tan","Arctan"],["Cot","Arccot"],["Sec","Arcsec"],["Csc","Arccsc"],["Sinh","Arsinh"],["Cosh","Arcosh"],["Tanh","Artanh"],["Coth","Arcoth"],["Sech","Arsech"],["Csch","Arcsch"],["Arcsin","Sin"],["Arccos","Cos"],["Arctan","Tan"],["Arccot","Cot"],["Arcsec","Sec"],["Arccsc","Csc"],["Arsinh","Sinh"],["Arcosh","Cosh"],["Artanh","Tanh"],["Arcoth","Coth"],["Arsech","Sech"],["Arcsch","Csch"]]);










var CNn=100;




var yNn=[...new Set(Gbi.map(([[,t]])=>BigInt(t)))].sort((t,e)=>t<e?-1:t>e?1:0);





var wNn=new Set(["Negate","Add","Multiply","Divide","Power"]);

var GNn=10;






var NNn=new Set(["Sin","Cos","Tan","Cot","Sec","Csc"]);
var SNn={Sinh:(t,e)=>[0,e],Cosh:t=>[t,0],Tanh:(t,e,i)=>UO(t)?"pole":[0,RCe(e,t,i)],Csch:(t,e,i)=>UO(e)?"pole":[0,nqe(RCe(1,e,i))],Sech:(t,e,i)=>UO(t)?"pole":[RCe(1,t,i),0],Coth:(t,e,i)=>UO(e)?"pole":[0,nqe(RCe(t,e,i))]},MNn={Sinh:"sin",Cosh:"cos",Tanh:"both",Csch:"sin",Sech:"cos",Coth:"both"},WNn={Sinh:["Sin","i"],Cosh:["Cos","1"],Tanh:["Tan","i"],Csch:["Csc","-i"],Sech:["Sec","1"],Coth:["Cot","-i"]};


var VNn={Sin:"Arcsin",Cos:"Arccos",Tan:"Arctan",Cot:"Arccot",Sec:"Arcsec",Csc:"Arccsc",Sinh:"Arsinh",Cosh:"Arcosh",Tanh:"Artanh",Coth:"Arcoth",Sech:"Arsech",Csch:"Arcsch"};

var DNn=1e6,XNn={Arcsin:"Sin",Arccos:"Cos",Arctan:"Tan"};
















var s8=(t,e)=>(t%e+e)%e;






var rqe=["Add","Subtract","Multiply","Divide","Negate","Power","Square","Sqrt","Root"];





v1n(zNn);var D3t=new WeakMap;

var X3t=new WeakMap;




var ENn=new WeakMap,JNn=new WeakMap;



var ONn=new WeakMap;




var PNn=(t,e)=>({k:s8(t.k+e.k,t.n),n:t.n}),tyi=(t,e)=>({k:s8(t.k*e.k,t.n),n:t.n}),iyi=t=>({k:s8(-t.k,t.n),n:t.n}),nyi=t=>{let e=ry(t.k,t.n);return e===null?void 0:{k:e,n:t.n}},UNn=(t,e)=>{let i=e<0n?nyi(t):t;if(i!==void 0)return{k:As(i.k,e<0n?-e:e,t.n),n:t.n}};





var iBn={admittedAs:"none",add:(t,{engine:e})=>z3t(e,t,"add"),multiply:(t,{engine:e})=>z3t(e,t,"multiply"),negate:(t,{engine:e})=>qNn(e,t.exact()),divide:(t,e,{engine:i})=>eBn(i,t.exact(),e.exact()),power:(t,e,{engine:i})=>tBn(i,t.exact(),e.exact())};
var xoe;









var lBn=128;

var uBn=Si("matrix");















var E3t=1e6;
















var yBn={Sin:!0,Cos:!0,Tan:!0,Cot:!0,Sec:!0,Csc:!0,Sinh:!0,Cosh:!0,Tanh:!0,Coth:!0,Sech:!0,Csch:!0,Arcsin:!0,Arccos:!0,Arctan:!0,Arccot:!0,Arcsec:!0,Arccsc:!0,Arsinh:!0,Arcosh:!0,Artanh:!0,Arcoth:!0,Arcsch:!0,Arsech:!0};


var O3t=["integer","rational","radical","real","complex","nan","constant","symbol","multiply","divide","add","trig","fn","power","string","object","other"];







var U3t=new WeakMap;

















var pyi=class{engine;terms=[];index=new Map;constructor(e,i){this.engine=e;let n=0,r=0,o=!1,s=[];for(let a of i){if(E(a)&&a.isInfinity&&a.isComplex){this.terms=[{term:e.ComplexInfinity,coef:[]}];return}if(E(a)&&a.isNaN){this.terms=[{term:e.NaN,coef:[]}];return}let[l,g]=q3t(e,a);if(l.isPositiveInfinity||l.isNegativeInfinity){let u=g.isSame(1)||g.isPositive===!0?1:g.isNegative===!0?-1:0;u!==0?l.isPositiveInfinity===(u===1)?n+=1:r+=1:o=!0}g.isSame(1)?(!l.isZero||!l.isExact)&&s.push(l):this._add(l,g,a)}if(o){for(let{coef:a}of this.terms)if(a.some(l=>l.isPositiveInfinity)&&a.some(l=>l.isNegativeInfinity)){this.terms=[{term:e.NaN,coef:[]}];return}}if(n>0&&r>0){this.terms=[{term:e.NaN,coef:[]}];return}if(o&&(n=0,r=0),n>0){this.terms=[{term:e.PositiveInfinity,coef:[]}];return}if(r>0){this.terms=[{term:e.NegativeInfinity,coef:[]}];return}s.length===1?this._add(s[0],e.One):s.length>0&&uqe(e,s).forEach(a=>this._add(a,e.One))}_add(e,i,n){if(i.isSame(0))return;if(e.isZero&&!ahe(i)){!e.isExact&&!i.isSame(1)?this._add(e,this.engine.One):e.isExact||this.push({coef:[],term:this.engine.number(e)});return}if(i.isSame(1)){let o=this.engine;this.push({coef:[],term:o.number(e)});return}if(y(i,"Add")){for(let o of i.ops){let[s,a]=q3t(this.engine,o);this._add(e.mul(s,this.engine.precision),a)}return}if(y(i,"Negate")){this._add(e.neg(),i.op1);return}let r=this.find(i);if(r>=0&&kr(i)){this.terms[r].coef.push(e);return}!E(i)||i.isSame(1),this.push({coef:[e],term:i,original:n})}push(e){let i=e.term.hash,n=this.index.get(i);n?n.push(this.terms.length):this.index.set(i,[this.terms.length]),this.terms.push(e)}find(e){let i=this.index.get(e.hash);if(!i)return-1;for(let n of i)if(this.terms[n].term.isSame(e))return n;return-1}N(e=!1){let i=this.engine,n=this.terms;if(n.length===0)return i.Zero;let r=[],o=[];for(let{coef:a,term:l}of n)if(a.length===0)E(l)?typeof l.numericValue=="number"?o.push(i._numericValue(l.numericValue)):o.push(l.numericValue):r.push(l);else{let g=a.reduce((d,I)=>d.add(I,i.precision)).N(i.precision),u=a.every(d=>d.isExact);if(g.isZero){let d=$3t(i,g,l);d!==void 0?r.push(d):u||o.push(g);continue}let c=e?l:l.N();g.eq(1,i.precision)&&u?r.push(c):g.eq(-1,i.precision)&&u?r.push(c.neg()):r.push(c.mul(i.expr(g)))}let s=xBn(i,o);if(!s.isZero||o.some(a=>!a.isExact)){if(r.length===0)return i.expr(s);r.push(i.expr(s))}return z9(i,r)}asExpression(){let e=this.engine,i=this.terms;return i.length===0?e.Zero:z9(e,i.map(({coef:n,term:r,original:o})=>{if(n.length===0)return r;let s=uqe(e,n);if(s.length===0)return r;if(s.length>1){let l=z9(e,s.map(g=>e.expr(g)));return r.isSame(1)?l:e._fn("Multiply",[l,r].sort(kf))}let a=s[0];return a.isNaN?e.NaN:a.isZero?$3t(e,a,r)??(a.isExact?e.Zero:e.expr(a)):a.eq(1,e.precision)&&a.isExact?r:a.eq(-1,e.precision)&&a.isExact?r.neg():r.isSame(1)?e.expr(a):n.length===1&&y(o,"Multiply")&&o.isCanonical&&o.isValid&&o.ops.length===2&&o.op2===r&&E(o.op1)&&o.op1.isExact&&ie(a.type,"rational")&&o.op1.isSame(e.number(a))&&r.type.matches("number")?o:r.mul(e.expr(a))}))}};




var Cyi=Si("number | indexed_collection<number> | missing | nothing"),NBn=1e6;



var SBn=["Sqrt","Root"],MBn=new Set(["Sqrt","Root","Power"]),dp=class byi{constructor(e,i,n){if(this.options=n,n=n?{...n}:{},"canonical"in n||(n.canonical=!0),this._isCanonical=n.canonical,this._matrixContext=n.matrixContext===!0,this.engine=e,this.coefficient=e._numericValue(1),this._operands=i,i)for(let r of i)this.mul(r)}options;engine;coefficient;_terms=[];get terms(){return this._terms}termIndex=new Map;_isCanonical=!0;_operands;_matrixContext;_hasMatrix=void 0;_shadowedRebuild=void 0;rebuildsByShadowedName(){return this._shadowedRebuild??=SBn.some(e=>ko(this.engine,e)),this._shadowedRebuild}static from(e){return new byi(e.engine,[e])}hasMatrixFactor(){return this._hasMatrix??=this._matrixContext||this.terms.some(e=>kCe(e.term))||(this._operands??[]).some(e=>kCe(e)||y(e,"Multiply")&&e.ops.some(kCe)),this._hasMatrix}isNoncommutingTerm(e){return ly(e)?!0:VM(e)&&this.hasMatrixFactor()}mul(e,i,n=!1){if(e.isCanonical||e.isStructural,this._hasMatrix===!1&&kCe(e)&&(this._hasMatrix=!0),this.coefficient.isNaN)return;if(E(e)&&e.isNaN){this.coefficient=this.engine._numericValue(NaN);return}if(y(e)&&(gk(e)||MBn.has(e.operator)&&this.rebuildsByShadowedName())){this.tallyInOrder(e,i??[1,1],n);return}if(y(e,"Multiply")){let g=i?nm(i):[1,1];if(!Kc(g)&&Number(g[1])%2===0&&e.ops.some(u=>E(u)&&u.isNegative===!0)){this.tally(e,g);return}for(let u of e.ops)this.mul(u,i,n);return}if(y(e,"Negate")){let g=i?nm(i):[1,1];if(!Kc(g)){this.tally(e,g);return}this.mul(e.op1,i,n),Number(g[0])%2!==0&&(this.coefficient=this.coefficient.neg());return}if(this._isCanonical){i??=[1,1];let g=cI(e);if(g!==void 0){if(Vl(e,1))return;if(e.isSame(0)){if(S0(i)){this.mul(this.engine.ComplexInfinity,[1,1],n);return}if(this.coefficient.isPositiveInfinity||this.coefficient.isNegativeInfinity||this.coefficient.isComplexInfinity){this.coefficient=this.engine._numericValue(NaN);return}this.coefficient=ka(i)||!E(e)||e.isExact?this.engine._numericValue(ka(i)?NaN:0):this.engine._numericValue(g);return}if(Vl(e,-1)){if(zC(i))this.coefficient=this.coefficient.neg();else{let c=this.engine.precision;this.coefficient=this.coefficient.mul(this.engine._numericValue(-1).pow(this.engine._numericValue(i),c),c)}return}if(e.isInfinity){if(this.coefficient.isZero){this.coefficient=this.engine._numericValue(NaN);return}if(zC(i)){if(E(e)&&e.isComplex||this.coefficient.isComplex){this.coefficient=this.engine._numericValue({re:1/0,im:1/0});return}let c=this.coefficient.sgn()??1,d=e.isNegative?-1:1,I=c*d;this.coefficient=this.engine._numericValue(I<0?-1/0:1/0)}else this.addTerm({term:e,exponent:i});return}if(zC(i))this.foldIntoCoefficient(g,!0)||this.tally(e,i);else if(BBn(this.engine._numericValue(g),i))this.addTerm({term:e,exponent:i});else{let c=this.engine._numericValue(g),d=c.pow(this.engine._numericValue(i),this.engine.precision);c.isExact&&!d.isExact&&!Kc(i)?this.tallyNumericPower(e,i):this.foldIntoCoefficient(d,!S0(i))||this.tally(e,i)}return}let u=gyi(e);if(u!==null){let c=BigInt(u[0])*BigInt(u[1]),d=BigInt(u[1]);if(c>BigInt(Number.MAX_SAFE_INTEGER)||d>BigInt(Number.MAX_SAFE_INTEGER)){this.tally(e,i);return}let I=this.engine._numericValue({radical:Number(c),rational:[1,Number(d)]});if(!I.isExact){this.tally(e,i);return}let h=I.pow(this.engine._numericValue(i),this.engine.precision);this.foldIntoCoefficient(h,!S0(i))||this.tally(e,i);return}if(y(e,"Sqrt")&&E(e.op1)&&e.op1.isExact&&Kc(i)){let c=xn(e.op1);if(c!==void 0&&c[1]==1&&c[0]<0&&c[0]>=-Number.MAX_SAFE_INTEGER){let d=this.engine._numericValue({radical:Number(c[0])});if(d.isExact){let I=d.pow(this.engine._numericValue(i),this.engine.precision);if(I.isExact&&this.foldIntoCoefficient(I))return}this.tally(e,i);return}}if(!U(e)&&!(y(e)&&(e.operator==="Sqrt"||e.operator==="Root"||e.operator==="Power")&&E(e.op1))){let[c,d]=e.toNumericValue(),I=i?nm(i):[1,1],h=!Kc(I)&&c.sgn()===-1&&(Number(I[1])%2===0||!bd(d)),m=i&&!zC(i)?c.pow(this.engine._numericValue(i),this.engine.precision):c;!h&&c.isExact&&!m.isExact&&!Kc(I)?c.isOne||(this.tallyNumericPower(this.engine.number(c),I),e=d):!h&&this.foldIntoCoefficient(m)&&(e=d)}}if(Vl(e,1))return;if(e.isSame(0)===!1&&i&&ka(i)){if(hA(e)){let g=RR(e,this.engine.Zero);E(g)?this.mul(g):this.tallyInOrder(g,[1,1])}return}if(Vl(e,0)){i&&ka(i)?this.coefficient=this.engine._numericValue(NaN):this.coefficient=this.engine._numericValue(0);return}let r=i??[1,1],o=y(e)&&(e.operator==="Power"||e.operator==="Sqrt"||e.operator==="Root")&&Ul(e);if(y(e,"MatrixPower")&&RZe(e.op1)&&!y(e.op1,"Multiply")){let g=SZe(e.op2),u=nm(r);if(g!==void 0&&Kc(nm(g))&&!S0(g)&&!ka(g)&&Kc(u)&&!S0(u)&&!ka(u)){this.tallyInOrder(e.op1,wl(u,g));return}}if(y(e,"Power")){let g=SZe(e.op2);if(g){let u=E(e.op1),c=g[1]===1||g[1]===-1,d=nm(r),I=f=>typeof f=="bigint"?f%2n!==0n:f%2!==0,h=()=>{if(!c||!I(g[0])||!bd(e.op1))return!1;if(I(d[1]))return!0;let f=BigInt(g[0])*BigInt(g[1]),[C,A]=[BigInt(d[0]),BigInt(d[1])];return(f-1n)*C%(2n*A)===0n},m=d[1]==1||d[1]==-1||h()||e.op1.isNonNegative===!0,p=wl(r,g);if(m&&(!u||c)&&(!o||c)&&!(S0(p)&&this.isNoncommutingTerm(e.op1))){this.mul(e.op1,p,n||S0(p)&&Kc(p)&&A$(e.op1));return}}}if(y(e,"Sqrt")&&!E(e.op1)&&!o){this.mul(e.op1,wl(r,[1,2]));return}if(y(e,"Root")){let g=SZe(e.op2);if(g&&!E(e.op1)&&!o){this.mul(e.op1,wl(r,Yre(g)));return}}if(y(e,"Divide")){let g=nm(r);if((Kc(g)||e.op2.isNonNegative===!0)&&!this.isNoncommutingTerm(e.op2)&&!Vl(e.op2,0)){this.mul(e.op1,r),this.mul(e.op2,XC(r));return}}let s=e,a=r,l=RBn(e);l&&l.base.isPositive===!0&&(s=l.base,a=wl(r,l.exp)),this.tallyInOrder(s,a,n)}tallyInOrder(e,i,n=!1){let r=S0(i)&&!n,o=ly(e);if(!(o||this.isNoncommutingTerm(e))){let a=this.findTerm(e);a&&!(S0(a.exponent)!==S0(i)&&hA(e))?(a.exponent=MC(a.exponent,i),r&&(a.quotient=!0)):this.addTerm(r?{term:e,exponent:i,quotient:r}:{term:e,exponent:i});return}let s=!1;for(let[a,l]of this.terms.entries())if(l.term.isSame(e)){if(!kr(e))break;if(!this.terms.some((g,u)=>u>a&&!g.term.isSame(e)&&(o?ly(g.term)||VM(g.term):this.isNoncommutingTerm(g.term)))&&S0(l.exponent)===S0(i)){l.exponent=MC(l.exponent,i),r&&(l.quotient=!0),s=!0;break}}s||this.addTerm(r?{term:e,exponent:i,quotient:r}:{term:e,exponent:i})}foldIntoCoefficient(e,i=!1){let n=this.engine.precision,r=this.coefficient.mul(e,n);if(typeof e!="number"&&!r.isExact&&!r.isNaN&&this.coefficient.isExact&&e.isExact){let o=this.terms.findIndex(a=>E(a.term)&&a.term.isExact&&a.term.isFinite===!0&&(zC(a.exponent)||zC(XC(a.exponent)))&&this.termValue(a).mul(e,n).isExact);if(o<0){let a=i?Ayi(e):void 0;if(a===void 0)return!1;let l=this.coefficient.mul(a[0],n);return l.isExact?(this.coefficient=l,this.foldIntoCoefficient(a[1])||this.tally(this.engine.number(a[1]),[1,1]),!0):!1}let s=this.termValue(this.terms[o]).mul(e,n);return this.removeTermAt(o),this.foldIntoCoefficient(s)||this.tally(this.engine.number(s),[1,1]),!0}return this.coefficient=r,!0}termValue(e){let i=this.engine._numericValue(cI(e.term));return zC(e.exponent)?i:i.inv(this.engine.precision)}tallyNumericPower(e,i){let n=nm(i),r=S0(n),o=yyi(this.engine,e,this.engine.number(r?XC(n):n));this.tally(o,r?[-1,1]:[1,1])}tally(e,i){let n=this.findTerm(e);n?n.exponent=MC(n.exponent,i):this.addTerm({term:e,exponent:i})}findTerm(e){let i=this.termIndex.get(e.hash)?.find(n=>n.term.isSame(e));return i!==void 0&&kr(e)?i:void 0}addTerm(e){this._terms.push(e);let i=e.term.hash,n=this.termIndex.get(i);n?n.push(e):this.termIndex.set(i,[e])}removeTermAt(e){let i=this._terms[e];if(i===void 0)return;this._terms.splice(e,1);let n=i.term.hash,r=this.termIndex.get(n),o=r?r.indexOf(i):-1;!(!r||o<0)&&(r.splice(o,1),r.length===0&&this.termIndex.delete(n))}div(e){e instanceof Xu?this.coefficient=this.coefficient.div(e,this.engine.precision):this.mul(e,[-1,1])}groupedByDegrees(e){e??={},"mode"in e||(e.mode="expression");let i=e.mode;if(i==="numeric"&&(this.coefficient.isNegativeInfinity||this.coefficient.isPositiveInfinity))return[];if(this.coefficient.isZero)return[];let n=this.engine;if(this.terms.length===0)if(i==="numeric"){let s=this.coefficient.N(this.engine.precision);return[{exponent:[1,1],terms:[n.number(s)]}]}else return[{exponent:[1,1],terms:[n.number(this.coefficient)]}];let r=[];if(!this.coefficient.isOne||!this.coefficient.isExact)if(i==="rational"&&this.coefficient.isExact&&this.coefficient.type==="rational"){let s=this.coefficient.numerator;s.isOne||r.push({exponent:[1,1],terms:[n.number(s)]});let a=this.coefficient.denominator;a.isOne||r.push({exponent:[-1,1],terms:[n.number(a)]})}else if(i==="numeric"){let s=this.coefficient.N(this.engine.precision);r.push({exponent:[1,1],terms:[n.number(s)]})}else r.push({exponent:[1,1],terms:[n.number(this.coefficient)]});let o=new Set;for(let s of this.terms){let a=nm(s.exponent);if(a[0]===0)continue;let l=kBn(s,a),g=!(this.isNoncommutingTerm(s.term)||l)&&(Kc(a)||s.term.isNonNegative===!0),u=!1;if(g)for(let c=0;c<r.length;c++){let d=r[c];if(!o.has(c)&&a[0]===d.exponent[0]&&a[1]===d.exponent[1]){d.terms.push(s.term),u=!0;break}}u||(g||o.add(r.length),r.push(l?{exponent:a,terms:[s.term],inversePower:l}:{exponent:a,terms:[s.term]}))}return r}asExpression(e={numericApproximation:!1}){let i=this.engine,n=this.coefficient;if(n.isNaN)return i.NaN;if(n.isZero){let s=this.terms.find(g=>g.term.operator==="Error");if(s!==void 0)return s.term;let a=this.terms.find(g=>g.term.type.isDisjointFrom(Cyi));if(a!==void 0)return i.typeError("number",a.term.type,a.term);let l=this.zeroTimesLists();return l!==void 0?l:n.isExact?i.Zero:i.number(n)}if(n.isPositiveInfinity||n.isNegativeInfinity){let s=n.isPositiveInfinity?i.PositiveInfinity:i.NegativeInfinity;if(this.terms.length===0)return s;this.coefficient=i._numericValue(1);let a=this.groupedByDegrees({mode:e.numericApproximation?"numeric":"expression"});if(this.coefficient=n,a===null)return i.NaN;let l=u_(i,this._matrixContext,a);return Vl(l,0)?i.NaN:l.isPositive===!0?s:l.isNegative===!0?n.isPositiveInfinity?i.NegativeInfinity:i.PositiveInfinity:i._fn("Multiply",[s,l])}let r=n.isNegativeOne&&n.isExact;r&&(this.coefficient=i._numericValue(1));let o=this.groupedByDegrees({mode:e.numericApproximation?"numeric":"expression"});if(o===null)return i.NaN;if(r){let s=u_(i,this._matrixContext,o).neg();return this.coefficient=i._numericValue(-1),s}return u_(i,this._matrixContext,o)}zeroTimesLists(){let e=this.terms.map(r=>r.term).filter(ahe);if(e.length===0)return;let i=this.engine,n=this.coefficient;return i._fn("Multiply",mx([n.isExact?i.Zero:i.number(n),...e]))}asNumeratorDenominator(){let e=this.engine,i=this.coefficient;if(i.isNaN)return[e.NaN,e.One];if(i.isZero)return[this.zeroTimesLists()??(i.isExact?e.Zero:e.number(i)),e.One];if(i.isPositiveInfinity||i.isNegativeInfinity){let g=i.isPositiveInfinity?e.PositiveInfinity:e.NegativeInfinity;if(this.terms.length===0)return[g,e.One];this.coefficient=e._numericValue(1);let u=this.groupedByDegrees({mode:"expression"});if(this.coefficient=i,u===null)return[e.NaN,e.NaN];let c=u_(e,this._matrixContext,u);return Vl(c,0)?[e.NaN,e.NaN]:c.isPositive===!0?[g,e.One]:c.isNegative===!0?[i.isPositiveInfinity?e.NegativeInfinity:e.PositiveInfinity,e.One]:[e._fn("Multiply",[g,c]),e.One]}let n=i.isNegativeOne&&i.isExact;n&&(this.coefficient=e._numericValue(1));let r=this.groupedByDegrees({mode:"rational"});if(this.coefficient=i,r===null)return[e.NaN,e.NaN];let o=g=>g.exponent[0]>=0||g.inversePower===!0,s=r.filter(o),a=r.filter(g=>!o(g)).map(g=>({exponent:XC(g.exponent),terms:g.terms})),l=u_(e,this._matrixContext,s);return[n?l.neg():l,u_(e,this._matrixContext,a)]}asRationalExpression(){let[e,i]=this.asNumeratorDenominator();return!e.isValid&&Vl(i,1)?e:aS(e,i)}};


















var wyi=16384;
































var NP;










var jBn=1024,kyi=8192,OBn=4096*4096;







var uu=class bu{vars;terms;constructor(e,i){this.vars=e,this.terms=i??new Map}static zero(e){return new bu(e)}static constant(e,i){let n=new bu(e);return i!==0n&&n.terms.set(bu.key(e.map(()=>0)),i),n}static key(e){return e.join(",")}static exp(e){return e===""?[]:e.split(",").map(Number)}clone(){return new bu(this.vars,new Map(this.terms))}isZero(){return this.terms.size===0}get nbTerms(){return this.terms.size}asConstant(){if(this.terms.size===0)return 0n;if(this.terms.size===1){let e=[...this.terms.keys()][0];if(bu.exp(e).every(i=>i===0))return this.terms.get(e)}}accumulate(e,i){if(i===0n)return;let n=bu.key(e),r=(this.terms.get(n)??0n)+i;r===0n?this.terms.delete(n):this.terms.set(n,r)}add(e){let i=this.clone();for(let[n,r]of e.terms)i.accumulate(bu.exp(n),r);return i}sub(e){let i=this.clone();for(let[n,r]of e.terms)i.accumulate(bu.exp(n),-r);return i}neg(){let e=new bu(this.vars);for(let[i,n]of this.terms)e.terms.set(i,-n);return e}mul(e){let i=new bu(this.vars);for(let[n,r]of this.terms){let o=bu.exp(n);for(let[s,a]of e.terms){let l=bu.exp(s);i.accumulate(o.map((g,u)=>g+l[u]),r*a)}}return i}scaleInt(e){if(e===0n)return bu.zero(this.vars);let i=new bu(this.vars);for(let[n,r]of this.terms)i.terms.set(n,r*e);return i}equals(e){if(this.terms.size!==e.terms.size)return!1;for(let[i,n]of this.terms)if(e.terms.get(i)!==n)return!1;return!0}maxNorm(){let e=0n;for(let i of this.terms.values()){let n=i<0n?-i:i;n>e&&(e=n)}return e}contentInteger(){let e=0n;for(let i of this.terms.values())e=HBe(e,i);return e===0n?1n:e}divExactInteger(e){let i=new bu(this.vars);for(let[n,r]of this.terms){if(r%e!==0n)throw new Error("MPoly.divExactInteger: not divisible");i.terms.set(n,r/e)}return i}primitivePartInteger(){if(this.isZero())return this;let e=this.contentInteger(),i=this.leadingLex();return i&&i.c<0n&&(e=-e),e===1n?this:this.divExactInteger(e)}degreeIn(e){let i=0;for(let n of this.terms.keys())i=Math.max(i,bu.exp(n)[e]??0);return i}totalDegree(){let e=0;for(let i of this.terms.keys())e=Math.max(e,bu.exp(i).reduce((n,r)=>n+r,0));return e}leadingLex(){let e,i="";for(let n of this.terms.keys()){let r=bu.exp(n);(!e||eSn(r,e))&&(e=r,i=n)}return e?{exp:e,c:this.terms.get(i)}:void 0}static tryDivide(e,i){if(i.isZero())return null;let n=i.leadingLex(),r=e.clone(),o=new bu(e.vars),s=0;for(;!r.isZero();){if(++s>5e5)return null;let a=r.leadingLex();if(!a.exp.every((c,d)=>c>=n.exp[d])||a.c%n.c!==0n)return null;let l=a.exp.map((c,d)=>c-n.exp[d]),g=a.c/n.c;o.accumulate(l,g);let u=new bu(e.vars);u.terms.set(bu.key(l),g),r=r.sub(i.mul(u))}return o}evalVar(e,i){let n=this.vars.filter((o,s)=>s!==e),r=new bu(n);for(let[o,s]of this.terms){let a=bu.exp(o);r.accumulate(a.filter((l,g)=>g!==e),s*i**BigInt(a[e]))}return r}coeffsInVar(e){let i=this.degreeIn(e),n=this.vars.filter((o,s)=>s!==e),r=Array.from({length:i+1},()=>new bu(n));for(let[o,s]of this.terms){let a=bu.exp(o);r[a[e]].accumulate(a.filter((l,g)=>g!==e),s)}return r}static fromVarCoeffs(e,i,n){let r=new bu(n);for(let o=0;o<e.length;o++)for(let[s,a]of e[o].terms){let l=bu.exp(s),g=[],u=0;for(let c=0;c<n.length;c++)g.push(c===i?o:l[u++]);r.accumulate(g,a)}return r}modP(e){let i=new bu(this.vars),n=e/2n;for(let[r,o]of this.terms){let s=(o%e+e)%e;s>n&&(s-=e),s!==0n&&i.terms.set(r,s)}return i}};








var rSn=[1000000007n,1000000009n,998244353n,2147483647n,2305843009213693951n],Yyi=4e6,Cqe=Yyi;



























var ISn=15;


































var IVt=new WeakMap,GSn=4096;









var LBe=class extends Ss{_kind="string";[Symbol.toStringTag]="[BoxedString]";_string;_utf8Buffer;_unicodeScalarValues;_graphemes;_isAscii;constructor(e,i,n){super(e,n);let r=i.normalize(),o=!0,s=!0;for(let a=0;a<r.length;a++){let l=r.charCodeAt(a);if(l>=128||l===13)if(o=!1,l>=55296&&l<=56319){let g=r.charCodeAt(a+1);g>=56320&&g<=57343?a++:s=!1}else l>=56320&&l<=57343&&(s=!1)}this._isAscii=o,this._string=s?r:$pt(r)}get json(){return`'${this._string}'`}get hash(){return OZ("String"+this._string)}get digest(){return $D(`T${this._string}`)}get operator(){return"String"}get isPure(){return!0}get isCanonical(){return!0}set isCanonical(e){}get value(){return this}get type(){return ye.string}get complexity(){return 19}get string(){return this._string}get buffer(){if(this._utf8Buffer===void 0){let e=new TextEncoder;this._utf8Buffer=e.encode(this._string)}return this._utf8Buffer}get unicodeScalars(){return this._unicodeScalarValues===void 0&&(this._unicodeScalarValues=Jyi(this._string)),this._unicodeScalarValues}get graphemes(){return this._graphemes===void 0&&(this._graphemes=this._isAscii?this._string.split(""):Oc(this._string)),this._graphemes}get isCollection(){return!0}get isIndexedCollection(){return!0}get isFiniteCollection(){return!0}get count(){return this.graphemes.length}get shape(){return[this.count]}get rank(){return 1}*each(){for(let e of this.graphemes)yield this.engine.character(e)}at(e){let i=this.graphemes;if(e<0&&(e=i.length+e+1),!(e<1||e>i.length))return this.engine.character(i[e-1])}contains(e){let i=yo(e)||dt(e)?e.string:void 0;return i===void 0?!1:this.graphemes.includes(i)}match(e,i){return jL(e)||(e=this.engine.expr(e,{form:"raw"})),Nl(e)?{[Wd(e)]:this}:!dt(e)&&!yo(e)?null:this._string===e.string?{}:null}};

var SSn=class extends Ss{_kind="character";[Symbol.toStringTag]="[BoxedCharacter]";_string;_unicodeScalarValues;constructor(e,i,n){super(e,n),this._string=$pt(i.normalize())}get json(){return["CharacterFrom",`'${this._string}'`]}get hash(){return OZ("String"+this._string)}get digest(){return $D(`T${this._string}`)}get operator(){return"CharacterFrom"}get isPure(){return!0}get isCanonical(){return!0}set isCanonical(e){}get value(){return this}get type(){return ye.character}get complexity(){return 19}get string(){return this._string}get unicodeScalars(){return this._unicodeScalarValues===void 0&&(this._unicodeScalarValues=Jyi(this._string)),this._unicodeScalarValues}match(e,i){return jL(e)||(e=this.engine.expr(e,{form:"raw"})),Nl(e)?{[Wd(e)]:this}:!yo(e)&&!dt(e)?null:this._string===e.string?{}:null}};
var wVe="_mintedTypeConstructor";


























var xVe=new Set(["Abs","Hypot"]);









var KSn=Object.freeze({kind:"set",elements:"any"});






var OBe=new Set(["PointX","PointY","PointZ"]),ivi=new Set(["Sort","Ordering","Reverse","Take","Drop","Rest","Most","Unique","Dedup","RandomShuffle","RotateLeft","RotateRight","Cycle","Filter","TakeWhile","DropWhile","Slice","Tally","Insert","ReplaceAt","DeleteAt","Append","Join","ListJoin","Partition","Chunk","ChunkBy","GroupBy","Zip","ListFrom","SetFrom","TupleFrom","DictionaryFrom","Values","Union","Intersection","SetMinus","Complement","SymmetricDifference","Map","FlatMap","Find","MaxBy","MinBy","Contains","IndexOf","IndexWhere","Position","ArgMax","ArgMin","Count","CountIf"]),nvi=new Set(["Reduce","Scan","Any","All"]);






















































var cMn=Si("nan | real<0..> | signed_infinity");




var IMn=Object.freeze({kind:"list",elements:"any"});












var vVt=Si("indexed_collection<number>"),mMn=Si("list<integer>");















var vMn=new Set(["Map","Filter","Reduce","Fold","Scan","Any","All","TakeWhile","DropWhile","FlatMap","MaxBy","MinBy","ArgMax","ArgMin","Dedup","Differences"]);

















var Zvi=new Set(["any","value","expression","unknown"]),XZe="all",BMn=new Map([["Apply",XZe],["ApplyWhole",XZe],["__unit__",XZe]]);


var WMn={kind:"signature",variadicArg:{type:"any"}};




var kMn=Si("number | indexed_collection<number> | missing | nothing | function | error | residue");




var VMn=new Map([["Any",!1],["All",!1],["Contains",!1],["ContainsSequence",!1],["StartsWith",!1],["EndsWith",!1],["IsEmpty",!1],["Element",!1],["NotElement",!0],["Subset",!1],["SubsetEqual",!1],["Superset",!1],["SupersetEqual",!1],["NotSubset",!0],["NotSuperset",!0],["NotSupersetEqual",!0]]);






var wVt=new Set(["list","set","collection","indexed_collection","dictionary","tuple","record"]);













var KMn=Si("matrix<integer>"),LMn=Si("list<number>");




var GVt=new WeakMap;





































var c8=1e5,qMn=1n<<40n,eWn=64n,UZ=(t,e)=>(t%e+e)%e,TVe=(t,e)=>t<e?-1:t>e?1:0;


















var PV="rename";

var MVt={subsCapture:!0};
var Mhe=new Set(["Sin","Cos","Tan","Cot","Sec","Csc","Haversine"]),Whe=new Set(["Arcsin","Arccos","Arctan","Arctan2","Arccot","Arcsec","Arccsc","InverseHaversine","Argument"]),hWn=new Set(["D","Derivative","ND"]);

var pWn="Could not compile `AbsArg` when the angular unit is not radians: the second component of `AbsArg(z)` is an angle in the angular unit of the engine, and the compiled code computes it in radians. For a number `z`, write the pair as `(Abs(z), Argument(z))`, or compile in radians.";

var AWn=new Set([...Mhe,...Whe,"Degrees","DMS","AbsArg"]);

var bWn={},mue={},WVt=new WeakMap;

var Yvi=(()=>{let t=globalThis;if(typeof t.setImmediate=="function"){let e=t.setImmediate;return()=>new Promise(i=>e(i))}if(typeof t.MessageChannel=="function"){let e=t.MessageChannel;return()=>new Promise(i=>{let n=new e;n.port1.onmessage=()=>{n.port1.close?.(),n.port2.close?.(),i()},n.port2.postMessage(void 0)})}return()=>new Promise(e=>setTimeout(e,0))})(),yWn=8,zVe=class{constructor(e=yWn){this.sliceMs=e}sliceMs;last=Date.now();yields=0;get due(){return Date.now()-this.last>=this.sliceMs}async pace(){this.due&&(await Yvi(),this.yields+=1,this.last=Date.now())}};
var vWn=Symbol.for("@cortex-js/compute-engine/kernel-pool"),ZWn=/\b_SYS\.(drawNextRandomNumber|withRandomSeed|domainInterval|domainRange|domainList|randomPick|randomChoice|randomSample|shuffle|integrate|integrateMC|irIntegrate)\b/;



var GWn=16384,xWn=2e4,NWn=10,Fvi=new WeakMap;





var Xqe={Rgb:"rgb",Hsv:"hsv",Hsl:"hsl",Oklab:"oklab",Oklch:"oklch"},RVt={rgb:"Rgb",hsv:"Hsv",hsl:"Hsl",oklab:"Oklab",oklch:"Oklch"};
var t3=2e4,Xvi=new Set(["Sequence","Sum","Product","Function","Declare","Assign","Return","Break","Continue","Loop","Comprehension","If","Which","Match","Block"]),WWn=new Set(["Which"]),c_=class extends TypeError{reference;constructor(e,i){super(i),this.name="StaleReferenceError",this.reference=e}};










var VWn=new Set(["Assign","AddTo","SubtractFrom","MultiplyBy","DivideBy","Increment","Decrement"]);











var zqe=t=>ni(t);
var Yoe;


var QZ=class Kqe{_types=void 0;_readTokens=void 0;_scalarUsesMap=void 0;_writes=void 0;_variableReadings=void 0;_counter=0;_journal=void 0;_input=void 0;_parents=void 0;_homes=void 0;static forOperation(e,i){let n=new Kqe;return n._startScope=i,e===void 0?(n._parents=[],n._program=!0):n._input=e,n}static forNested(e){let i=new Kqe;return i._parents=[e],i._startScope=e._startScope,i}_program=!1;get isProgram(){return this._program}get startScope(){return this._startScope}get counter(){return this._counter}get(e,i){return this._types?.get(e)?.get(i)}parents(){return this._parents===void 0&&this._computeParents(),this._parents}lookup(e,i){let n=this.get(e,i);return n!==void 0?n:this._lookupInParents(e,i)}_lookupInParents(e,i){let n=this.parents();if(n.length===0)return;let r;for(let o of n){let s=o._lookupNearest(e,i);if(s!==void 0){if(r===void 0)r=s;else if(r!==s&&(r=JWn(r,s),r===ye.unknown))return r}}return r}_lookupNearest(e,i){for(let n=e;n;n=n.parent){let r=this.get(n,i);if(r!==void 0)return r}return this._lookupInParents(e,i)}homeScopeOf(e,i){let n;for(let r=i;r;r=r.parent){if(this._holdsHome(e,r))return r;n===void 0&&this._existedAtStart(r)&&(n=r)}return n??i}_startScope=void 0;_existedAtStart(e){for(let i=this._startScope;i;i=i.parent)if(i===e)return!0;return!1}_holdsHome(e,i){let n=this.parents();return this._homes?.get(e)?.has(i)===!0?!0:n.some(r=>r._holdsHome(e,i))}_computeParents(){let e=[],i=this._input;if(this._input=void 0,this._parents=e,i===void 0)return;let n=Array.isArray(i)?[...i]:[i],r=new Set;for(;n.length>0;){let o=n.pop();if(typeof o=="function"){for(let l of o())n.push(l);continue}if(typeof o!="object"||o===null||r.has(o))continue;r.add(o);let s=o;if(s._kind===void 0)continue;if(s._kind==="symbol"){let l=s._env;if(l!==void 0&&l!==this&&!e.includes(l)&&e.push(l),s._homeScope!==void 0&&s._def===void 0&&s._id!==void 0){this._homes??=new Map;let g=this._homes.get(s._id);g===void 0&&this._homes.set(s._id,g=new Set),g.add(s._homeScope)}continue}let a=s._kind==="dictionary"?s.values:s.ops;if(a!==void 0)for(let l of a)n.push(l)}}set(e,i,n,r){this._types??=new Map;let o=this._types.get(e);if(o===void 0&&this._types.set(e,o=new Map),this._journalWrite(o,i,!0),o.set(i,n),this._counter+=1,r!==void 0){this._writes??=new Map;let s=this._writes.get(e);s===void 0&&this._writes.set(e,s=new Map);let a=s.get(i);a===void 0&&s.set(i,a=[]);let l=a[a.length-1];l!==void 0&&l.type.toString()===n.toString()&&a.pop(),a.push({type:n,cause:r}),a.length>8&&a.splice(1,1)}}writes(e,i){let n=this._writes?.get(e)?.get(i);if(n!==void 0)return n;for(let r of this.parents()){let o=r.writes(e,i);if(o!==void 0)return o}}beginJournal(){this._journal=[]}endJournal(){this._journal=void 0}journalLength(){return this._journal?.length??0}undoJournal(e=0){let i=this._journal;if(i===void 0||i.length<=e)return!1;let n=!1;for(let r=i.length-1;r>=e;r--){let{entries:o,name:s,previous:a,type:l}=i[r];o instanceof Set||a===void 0?o.delete(s):o.set(s,a),l&&(n=!0)}return i.length=e,this._counter+=1,n}_journalWrite(e,i,n){this._journal?.push({entries:e,name:i,previous:e.get(i),type:n})}readsAsVariable(e,i){return Lqe.has(i)?this._variableReadings?.get(e)?.has(i)===!0?!0:this.parents().some(n=>n.readsAsVariable(e,i)):!1}*entries(){if(this._types!==void 0)for(let[e,i]of this._types)for(let[n,r]of i)yield[e,n,r]}*variableReadings(){if(this._variableReadings!==void 0)for(let[e,i]of this._variableReadings)for(let n of i)yield[e,n]}discard(){this._counter!==0&&(this._counter+=1)}setReadsAsVariable(e,i){Lqe.add(i),this._variableReadings??=new Map;let n=this._variableReadings.get(e);n===void 0&&this._variableReadings.set(e,n=new Set),!n.has(i)&&(n.add(i),this._counter+=1,this._journal?.push({entries:n,name:i,previous:void 0,type:!0}))}scalarUsesMap(e,i){let n=this._scalarUsesMap?.get(e)?.get(i);if(n!==void 0)return n;let r;for(let o of this.parents()){let s=o.scalarUsesMap(e,i);if(s===!1)return!1;s===!0&&(r=!0)}return r}setScalarUsesMap(e,i,n){if(n===void 0){let o=this._scalarUsesMap?.get(e);if(o===void 0)return;this._journalWrite(o,i,!1),o.delete(i);return}this._scalarUsesMap??=new Map;let r=this._scalarUsesMap.get(e);r===void 0&&this._scalarUsesMap.set(e,r=new Map),this._journalWrite(r,i,!1),r.set(i,n)}},Lqe=new Set,VVt=new WeakMap;


var _vi=class{#e;#t;#i;#n;#r;constructor(t,e,i,n,r){this.#e=t,this.#t=e,this.#i=i,this.#n=n,this.#r=r}_readAgainAtEnd=!0;_ref=this;deref(){return this}get _version(){return this.#r?Jvi(this.#e,this.#t,this.#i,this.#n)?1:0:Uvi(Evi(this.#e,this.#t,this.#i,this.#n))}},FVt=new WeakMap;







var l4e=new WeakSet,DVt=new WeakMap,yft=new WeakMap;cN(yft);



var HVt=new WeakMap,TVt=0;



var Eqe=new WeakMap;

var LF=class extends Error{code;declaredName;constructor(e,i,n){super(n),this.code=e,this.declaredName=i}};














var s5n=new Set(["List","Tuple","Set","RegExp","TypeFrom","Error"]);










var c5n=(t,e,{mod:i})=>{let n=wft(t,i);return n===void 0?void 0:d8(n.reduce((r,o)=>r+o,0n),e)},d5n=(t,e,{mod:i})=>{let n=wft(t,i);return n===void 0?void 0:n.reduce((r,o)=>r*o%e,1n)},I5n=([t],e,{mod:i})=>{if(t===void 0)return;let n=i(t);return n===void 0?void 0:d8(-n,e)},h5n=(t,e,{mod:i})=>{if(t.length===0)return;let n=wft(t,i);if(n===void 0)return;let[r,...o]=n;return d8(o.reduce((s,a)=>s-a,r),e)},m5n=([t,e],i,{mod:n})=>{if(t===void 0||e===void 0)return;let r=I8(e);if(r===void 0||r<=0n)return;let o=n(t);return o===void 0?void 0:As(o,r,i)},_Ze=0,_qe=[];






var xft=new Set(["Negate","Add","Subtract","Multiply","Divide","Power","Sqrt","Root"]);















var Z5n=class{kind="number";#e;#t;#i;#n=!1;constructor(t){this.#e=t;let e=t.isSame(0)?0:t.isSame(1)?1:void 0;e!==void 0&&(this.literal=e)}get tier(){return this.#t??=qIt(this.#e)}get rational(){if(!this.#n){this.#n=!0;let t=this.#e,e=t.isExact?xn(t):void 0;e!==void 0&&(this.#i=[BigInt(e[0]),BigInt(e[1])])}return this.#i}},w5n=class{kind="tuple";arity;#e;#t;#i;constructor(t,e){this.arity=t.nops,this.#e=t.ops,this.#t=e}get elements(){return this.#i??=this.#e.map(t=>Ua(t,void 0,this.#t))}},G5n=class{kind="list-literal";shape;#e;#t;#i;constructor(t,e){this.shape=v5n(t),this.#e=t.ops,this.#t=e}get elements(){return this.#i??=this.#e.map(t=>Ua(t,void 0,this.#t))}},x5n=class{kind="application";head;#e;#t;#i;constructor(t,e){this.head=t.operator,this.#e=t.ops,this.#t=e;let i=Nft(t,e);i!==void 0&&(this.callee=i)}get children(){return this.#i??=this.#e.map(t=>Ua(t,void 0,this.#t))}};


var Bft=new WeakMap;

var EVt=1,JVt=2,_Vt=4,jVt=8,OVt=16,PVt=32,UVt=64,QVt=128,S5n=class{#e;#t;_computed=0;_shape;_finite;_sgn;_closed;_collection;_finiteCollection;_indexed;_elementType;constructor(t,e){this.#e=t,this.#t=e}get finite(){return this._computed&EVt||(this._computed|=EVt,this._finite=this.finiteOf()),this._finite}get sgn(){if(!(this._computed&JVt)){this._computed|=JVt;let t=this.#e,e;(E(t)||U(t)||y(t)&&!s2i(t))&&(e=t.sgn),this._sgn=e??PS(this.#t.type)}return this._sgn}get closed(){if(!(this._computed&_Vt)){this._computed|=_Vt;let t=this.#e.isConstant;this._closed=t===!0?!0:W5n(this.#e)??t}return this._closed}get collection(){if(!(this._computed&jVt)){this._computed|=jVt;let t=A5n(this.#t.type);this._collection=t===!0||this.#e.isCollection===!0?!0:t}return this._collection}get finiteCollection(){return this._computed&OVt||(this._computed|=OVt,this._finiteCollection=this.shape!==void 0?!0:this.collection!==!1?this.#e.isFiniteCollection:void 0),this._finiteCollection}get indexed(){if(!(this._computed&PVt)){this._computed|=PVt;let t=b5n(this.#t.type);this._indexed=t===!0||this.#e.isIndexedCollection===!0?!0:t}return this._indexed}get shape(){return this._computed&QVt||(this._computed|=QVt,this._shape=y5n(this.#t.type)),this._shape}get elementType(){if(!(this._computed&UVt)){this._computed|=UVt;let t=this.#e,e=xpi(t),i=e===void 0?void 0:GYe(e);this._elementType=i!==void 0?{kind:"tuple",elements:[{type:"string"},{type:i}]}:!y(t)||this.collection===!1?void 0:t.operatorDefinition?.collection?.elttype?.(t)}return this._elementType}finiteOf(){let t=C5n(this.#t.type);if(t!==void 0)return t;let e=this.#e;if(E(e))return e.isFinite;if(U(e)){let i=e.valueDefinition?.value;return i!==void 0&&E(i)?i.isFinite:void 0}if(y(e)&&ie(this.#t.type,"number"))return e.isFinite}},M5n=class{#e;#t;_facts;_type;_structure;_structureComputed=!1;constructor(t,e,i){this.#e=t,this.#t=i,U(t)&&t.operatorDefinition!==void 0&&n$e(this,t.engine,t.symbol,t.operatorDefinition),this._type=e,e===void 0&&!E(t)&&(this._type=t.type.type)}get facts(){return this._facts??=new S5n(this.#e,this)}get type(){return this._type??=this.#e._literalType??this.#e.type.type}structureOf=()=>(this._structureComputed||(this._structureComputed=!0,this._structure=a2i(this.#e,this.#t??=new Map)),this._structure)},g2i=class{constructor(t,e=void 0){this.type=t,this.closed=e}type;closed;get finite(){return Li(this.type).finite}get sgn(){return PS(this.type)}get collection(){return Li(this.type).collection}get finiteCollection(){return Li(this.type).finiteCollection}get indexed(){return Li(this.type).indexed}get shape(){return Li(this.type).shape}};
