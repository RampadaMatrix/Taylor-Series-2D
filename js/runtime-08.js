"use strict";

var hp={math:{},text:{}};
var Xe="math",kn="text",it="main",_t="ams",Dd="accent-token",to="bin",kA="close",nq="inner",os="mathord",Ym="op-token",N2="open",qme="punct",Pt="rel",IY="spacing",ci="textord";Ge(Xe,it,Pt,"≡","\\equiv",!0);Ge(Xe,it,Pt,"≺","\\prec",!0);Ge(Xe,it,Pt,"≻","\\succ",!0);Ge(Xe,it,Pt,"∼","\\sim",!0);Ge(Xe,it,Pt,"⊥","\\perp");Ge(Xe,it,Pt,"⪯","\\preceq",!0);Ge(Xe,it,Pt,"⪰","\\succeq",!0);Ge(Xe,it,Pt,"≃","\\simeq",!0);Ge(Xe,it,Pt,"∣","\\mid",!0);Ge(Xe,it,Pt,"≪","\\ll",!0);Ge(Xe,it,Pt,"≫","\\gg",!0);Ge(Xe,it,Pt,"≍","\\asymp",!0);Ge(Xe,it,Pt,"∥","\\parallel");Ge(Xe,it,Pt,"⋈","\\bowtie",!0);Ge(Xe,it,Pt,"⌣","\\smile",!0);Ge(Xe,it,Pt,"⊑","\\sqsubseteq",!0);Ge(Xe,it,Pt,"⊒","\\sqsupseteq",!0);Ge(Xe,it,Pt,"≐","\\doteq",!0);Ge(Xe,it,Pt,"⌢","\\frown",!0);Ge(Xe,it,Pt,"∋","\\ni",!0);Ge(Xe,it,Pt,"∝","\\propto",!0);Ge(Xe,it,Pt,"⊢","\\vdash",!0);Ge(Xe,it,Pt,"⊣","\\dashv",!0);Ge(Xe,it,Pt,"∋","\\owns");Ge(Xe,it,qme,".","\\ldotp");Ge(Xe,it,qme,"⋅","\\cdotp");Ge(Xe,it,qme,"⋅","·");Ge(kn,it,ci,"⋅","·");Ge(Xe,it,ci,"#","\\#");Ge(kn,it,ci,"#","\\#");Ge(Xe,it,ci,"&","\\&");Ge(kn,it,ci,"&","\\&");Ge(Xe,it,ci,"ℵ","\\aleph",!0);Ge(Xe,it,ci,"∀","\\forall",!0);Ge(Xe,it,ci,"ℏ","\\hbar",!0);Ge(Xe,it,ci,"∃","\\exists",!0);Ge(Xe,it,ci,"∇","\\nabla",!0);Ge(Xe,it,ci,"♭","\\flat",!0);Ge(Xe,it,ci,"ℓ","\\ell",!0);Ge(Xe,it,ci,"♮","\\natural",!0);Ge(Xe,it,ci,"♣","\\clubsuit",!0);Ge(Xe,it,ci,"℘","\\wp",!0);Ge(Xe,it,ci,"♯","\\sharp",!0);Ge(Xe,it,ci,"♢","\\diamondsuit",!0);Ge(Xe,it,ci,"ℜ","\\Re",!0);Ge(Xe,it,ci,"♡","\\heartsuit",!0);Ge(Xe,it,ci,"ℑ","\\Im",!0);Ge(Xe,it,ci,"♠","\\spadesuit",!0);Ge(Xe,it,ci,"§","\\S",!0);Ge(kn,it,ci,"§","\\S");Ge(Xe,it,ci,"¶","\\P",!0);Ge(kn,it,ci,"¶","\\P");Ge(Xe,it,ci,"†","\\dag");Ge(kn,it,ci,"†","\\dag");Ge(kn,it,ci,"†","\\textdagger");Ge(Xe,it,ci,"‡","\\ddag");Ge(kn,it,ci,"‡","\\ddag");Ge(kn,it,ci,"‡","\\textdaggerdbl");Ge(Xe,it,kA,"⎱","\\rmoustache",!0);Ge(Xe,it,N2,"⎰","\\lmoustache",!0);Ge(Xe,it,kA,"⟯","\\rgroup",!0);Ge(Xe,it,N2,"⟮","\\lgroup",!0);Ge(Xe,it,to,"∓","\\mp",!0);Ge(Xe,it,to,"⊖","\\ominus",!0);Ge(Xe,it,to,"⊎","\\uplus",!0);Ge(Xe,it,to,"⊓","\\sqcap",!0);Ge(Xe,it,to,"∗","\\ast");Ge(Xe,it,to,"⊔","\\sqcup",!0);Ge(Xe,it,to,"◯","\\bigcirc",!0);Ge(Xe,it,to,"∙","\\bullet",!0);Ge(Xe,it,to,"‡","\\ddagger");Ge(Xe,it,to,"≀","\\wr",!0);Ge(Xe,it,to,"⨿","\\amalg");Ge(Xe,it,to,"&","\\And");Ge(Xe,it,Pt,"⟵","\\longleftarrow",!0);Ge(Xe,it,Pt,"⇐","\\Leftarrow",!0);Ge(Xe,it,Pt,"⟸","\\Longleftarrow",!0);Ge(Xe,it,Pt,"⟶","\\longrightarrow",!0);Ge(Xe,it,Pt,"⇒","\\Rightarrow",!0);Ge(Xe,it,Pt,"⟹","\\Longrightarrow",!0);Ge(Xe,it,Pt,"↔","\\leftrightarrow",!0);Ge(Xe,it,Pt,"⟷","\\longleftrightarrow",!0);Ge(Xe,it,Pt,"⇔","\\Leftrightarrow",!0);Ge(Xe,it,Pt,"⟺","\\Longleftrightarrow",!0);Ge(Xe,it,Pt,"↦","\\mapsto",!0);Ge(Xe,it,Pt,"⟼","\\longmapsto",!0);Ge(Xe,it,Pt,"↗","\\nearrow",!0);Ge(Xe,it,Pt,"↩","\\hookleftarrow",!0);Ge(Xe,it,Pt,"↪","\\hookrightarrow",!0);Ge(Xe,it,Pt,"↘","\\searrow",!0);Ge(Xe,it,Pt,"↼","\\leftharpoonup",!0);Ge(Xe,it,Pt,"⇀","\\rightharpoonup",!0);Ge(Xe,it,Pt,"↙","\\swarrow",!0);Ge(Xe,it,Pt,"↽","\\leftharpoondown",!0);Ge(Xe,it,Pt,"⇁","\\rightharpoondown",!0);Ge(Xe,it,Pt,"↖","\\nwarrow",!0);Ge(Xe,it,Pt,"⇌","\\rightleftharpoons",!0);Ge(Xe,_t,Pt,"≮","\\nless",!0);Ge(Xe,_t,Pt,"","\\@nleqslant");Ge(Xe,_t,Pt,"","\\@nleqq");Ge(Xe,_t,Pt,"⪇","\\lneq",!0);Ge(Xe,_t,Pt,"≨","\\lneqq",!0);Ge(Xe,_t,Pt,"","\\@lvertneqq");Ge(Xe,_t,Pt,"⋦","\\lnsim",!0);Ge(Xe,_t,Pt,"⪉","\\lnapprox",!0);Ge(Xe,_t,Pt,"⊀","\\nprec",!0);Ge(Xe,_t,Pt,"⋠","\\npreceq",!0);Ge(Xe,_t,Pt,"⋨","\\precnsim",!0);Ge(Xe,_t,Pt,"⪹","\\precnapprox",!0);Ge(Xe,_t,Pt,"≁","\\nsim",!0);Ge(Xe,_t,Pt,"","\\@nshortmid");Ge(Xe,_t,Pt,"∤","\\nmid",!0);Ge(Xe,_t,Pt,"⊬","\\nvdash",!0);Ge(Xe,_t,Pt,"⊭","\\nvDash",!0);Ge(Xe,_t,Pt,"⋪","\\ntriangleleft");Ge(Xe,_t,Pt,"⋬","\\ntrianglelefteq",!0);Ge(Xe,_t,Pt,"⊊","\\subsetneq",!0);Ge(Xe,_t,Pt,"","\\@varsubsetneq");Ge(Xe,_t,Pt,"⫋","\\subsetneqq",!0);Ge(Xe,_t,Pt,"","\\@varsubsetneqq");Ge(Xe,_t,Pt,"≯","\\ngtr",!0);Ge(Xe,_t,Pt,"","\\@ngeqslant");Ge(Xe,_t,Pt,"","\\@ngeqq");Ge(Xe,_t,Pt,"⪈","\\gneq",!0);Ge(Xe,_t,Pt,"≩","\\gneqq",!0);Ge(Xe,_t,Pt,"","\\@gvertneqq");Ge(Xe,_t,Pt,"⋧","\\gnsim",!0);Ge(Xe,_t,Pt,"⪊","\\gnapprox",!0);Ge(Xe,_t,Pt,"⊁","\\nsucc",!0);Ge(Xe,_t,Pt,"⋡","\\nsucceq",!0);Ge(Xe,_t,Pt,"⋩","\\succnsim",!0);Ge(Xe,_t,Pt,"⪺","\\succnapprox",!0);Ge(Xe,_t,Pt,"≆","\\ncong",!0);Ge(Xe,_t,Pt,"","\\@nshortparallel");Ge(Xe,_t,Pt,"∦","\\nparallel",!0);Ge(Xe,_t,Pt,"⊯","\\nVDash",!0);Ge(Xe,_t,Pt,"⋫","\\ntriangleright");Ge(Xe,_t,Pt,"⋭","\\ntrianglerighteq",!0);Ge(Xe,_t,Pt,"","\\@nsupseteqq");Ge(Xe,_t,Pt,"⊋","\\supsetneq",!0);Ge(Xe,_t,Pt,"","\\@varsupsetneq");Ge(Xe,_t,Pt,"⫌","\\supsetneqq",!0);Ge(Xe,_t,Pt,"","\\@varsupsetneqq");Ge(Xe,_t,Pt,"⊮","\\nVdash",!0);Ge(Xe,_t,Pt,"⪵","\\precneqq",!0);Ge(Xe,_t,Pt,"⪶","\\succneqq",!0);Ge(Xe,_t,Pt,"","\\@nsubseteqq");Ge(Xe,_t,to,"⊴","\\unlhd");Ge(Xe,_t,to,"⊵","\\unrhd");Ge(Xe,_t,Pt,"↚","\\nleftarrow",!0);Ge(Xe,_t,Pt,"↛","\\nrightarrow",!0);Ge(Xe,_t,Pt,"⇍","\\nLeftarrow",!0);Ge(Xe,_t,Pt,"⇏","\\nRightarrow",!0);Ge(Xe,_t,Pt,"↮","\\nleftrightarrow",!0);Ge(Xe,_t,Pt,"⇎","\\nLeftrightarrow",!0);Ge(Xe,_t,Pt,"△","\\vartriangle");Ge(Xe,_t,ci,"ℏ","\\hslash");Ge(Xe,_t,ci,"▽","\\triangledown");Ge(Xe,_t,ci,"◊","\\lozenge");Ge(Xe,_t,ci,"Ⓢ","\\circledS");Ge(Xe,_t,ci,"®","\\circledR");Ge(kn,_t,ci,"®","\\circledR");Ge(Xe,_t,ci,"∡","\\measuredangle",!0);Ge(Xe,_t,ci,"∄","\\nexists");Ge(Xe,_t,ci,"℧","\\mho");Ge(Xe,_t,ci,"Ⅎ","\\Finv",!0);Ge(Xe,_t,ci,"⅁","\\Game",!0);Ge(Xe,_t,ci,"‵","\\backprime");Ge(Xe,_t,ci,"▲","\\blacktriangle");Ge(Xe,_t,ci,"▼","\\blacktriangledown");Ge(Xe,_t,ci,"■","\\blacksquare");Ge(Xe,_t,ci,"⧫","\\blacklozenge");Ge(Xe,_t,ci,"★","\\bigstar");Ge(Xe,_t,ci,"∢","\\sphericalangle",!0);Ge(Xe,_t,ci,"∁","\\complement",!0);Ge(Xe,_t,ci,"ð","\\eth",!0);Ge(kn,it,ci,"ð","ð");Ge(Xe,_t,ci,"╱","\\diagup");Ge(Xe,_t,ci,"╲","\\diagdown");Ge(Xe,_t,ci,"□","\\square");Ge(Xe,_t,ci,"□","\\Box");Ge(Xe,_t,ci,"◊","\\Diamond");Ge(Xe,_t,ci,"¥","\\yen",!0);Ge(kn,_t,ci,"¥","\\yen",!0);Ge(Xe,_t,ci,"✓","\\checkmark",!0);Ge(kn,_t,ci,"✓","\\checkmark");Ge(Xe,_t,ci,"ℶ","\\beth",!0);Ge(Xe,_t,ci,"ℸ","\\daleth",!0);Ge(Xe,_t,ci,"ℷ","\\gimel",!0);Ge(Xe,_t,ci,"ϝ","\\digamma",!0);Ge(Xe,_t,ci,"ϰ","\\varkappa");Ge(Xe,_t,N2,"┌","\\@ulcorner",!0);Ge(Xe,_t,kA,"┐","\\@urcorner",!0);Ge(Xe,_t,N2,"└","\\@llcorner",!0);Ge(Xe,_t,kA,"┘","\\@lrcorner",!0);Ge(Xe,_t,Pt,"≦","\\leqq",!0);Ge(Xe,_t,Pt,"⩽","\\leqslant",!0);Ge(Xe,_t,Pt,"⪕","\\eqslantless",!0);Ge(Xe,_t,Pt,"≲","\\lesssim",!0);Ge(Xe,_t,Pt,"⪅","\\lessapprox",!0);Ge(Xe,_t,Pt,"≊","\\approxeq",!0);Ge(Xe,_t,to,"⋖","\\lessdot");Ge(Xe,_t,Pt,"⋘","\\lll",!0);Ge(Xe,_t,Pt,"≶","\\lessgtr",!0);Ge(Xe,_t,Pt,"⋚","\\lesseqgtr",!0);Ge(Xe,_t,Pt,"⪋","\\lesseqqgtr",!0);Ge(Xe,_t,Pt,"≑","\\doteqdot");Ge(Xe,_t,Pt,"≓","\\risingdotseq",!0);Ge(Xe,_t,Pt,"≒","\\fallingdotseq",!0);Ge(Xe,_t,Pt,"∽","\\backsim",!0);Ge(Xe,_t,Pt,"⋍","\\backsimeq",!0);Ge(Xe,_t,Pt,"⫅","\\subseteqq",!0);Ge(Xe,_t,Pt,"⋐","\\Subset",!0);Ge(Xe,_t,Pt,"⊏","\\sqsubset",!0);Ge(Xe,_t,Pt,"≼","\\preccurlyeq",!0);Ge(Xe,_t,Pt,"⋞","\\curlyeqprec",!0);Ge(Xe,_t,Pt,"≾","\\precsim",!0);Ge(Xe,_t,Pt,"⪷","\\precapprox",!0);Ge(Xe,_t,Pt,"⊲","\\vartriangleleft");Ge(Xe,_t,Pt,"⊴","\\trianglelefteq");Ge(Xe,_t,Pt,"⊨","\\vDash",!0);Ge(Xe,_t,Pt,"⊪","\\Vvdash",!0);Ge(Xe,_t,Pt,"⌣","\\smallsmile");Ge(Xe,_t,Pt,"⌢","\\smallfrown");Ge(Xe,_t,Pt,"≏","\\bumpeq",!0);Ge(Xe,_t,Pt,"≎","\\Bumpeq",!0);Ge(Xe,_t,Pt,"≧","\\geqq",!0);Ge(Xe,_t,Pt,"⩾","\\geqslant",!0);Ge(Xe,_t,Pt,"⪖","\\eqslantgtr",!0);Ge(Xe,_t,Pt,"≳","\\gtrsim",!0);Ge(Xe,_t,Pt,"⪆","\\gtrapprox",!0);Ge(Xe,_t,to,"⋗","\\gtrdot");Ge(Xe,_t,Pt,"⋙","\\ggg",!0);Ge(Xe,_t,Pt,"≷","\\gtrless",!0);Ge(Xe,_t,Pt,"⋛","\\gtreqless",!0);Ge(Xe,_t,Pt,"⪌","\\gtreqqless",!0);Ge(Xe,_t,Pt,"≖","\\eqcirc",!0);Ge(Xe,_t,Pt,"≗","\\circeq",!0);Ge(Xe,_t,Pt,"≜","\\triangleq",!0);Ge(Xe,_t,Pt,"∼","\\thicksim");Ge(Xe,_t,Pt,"≈","\\thickapprox");Ge(Xe,_t,Pt,"⫆","\\supseteqq",!0);Ge(Xe,_t,Pt,"⋑","\\Supset",!0);Ge(Xe,_t,Pt,"⊐","\\sqsupset",!0);Ge(Xe,_t,Pt,"≽","\\succcurlyeq",!0);Ge(Xe,_t,Pt,"⋟","\\curlyeqsucc",!0);Ge(Xe,_t,Pt,"≿","\\succsim",!0);Ge(Xe,_t,Pt,"⪸","\\succapprox",!0);Ge(Xe,_t,Pt,"⊳","\\vartriangleright");Ge(Xe,_t,Pt,"⊵","\\trianglerighteq");Ge(Xe,_t,Pt,"⊩","\\Vdash",!0);Ge(Xe,_t,Pt,"∣","\\shortmid");Ge(Xe,_t,Pt,"∥","\\shortparallel");Ge(Xe,_t,Pt,"≬","\\between",!0);Ge(Xe,_t,Pt,"⋔","\\pitchfork",!0);Ge(Xe,_t,Pt,"∝","\\varpropto");Ge(Xe,_t,Pt,"◀","\\blacktriangleleft");Ge(Xe,_t,Pt,"∴","\\therefore",!0);Ge(Xe,_t,Pt,"∍","\\backepsilon");Ge(Xe,_t,Pt,"▶","\\blacktriangleright");Ge(Xe,_t,Pt,"∵","\\because",!0);Ge(Xe,_t,Pt,"⋘","\\llless");Ge(Xe,_t,Pt,"⋙","\\gggtr");Ge(Xe,_t,to,"⊲","\\lhd");Ge(Xe,_t,to,"⊳","\\rhd");Ge(Xe,_t,Pt,"≂","\\eqsim",!0);Ge(Xe,it,Pt,"⋈","\\Join");Ge(Xe,_t,Pt,"≑","\\Doteq",!0);Ge(Xe,_t,to,"∔","\\dotplus",!0);Ge(Xe,_t,to,"∖","\\smallsetminus");Ge(Xe,_t,to,"⋒","\\Cap",!0);Ge(Xe,_t,to,"⋓","\\Cup",!0);Ge(Xe,_t,to,"⩞","\\doublebarwedge",!0);Ge(Xe,_t,to,"⊟","\\boxminus",!0);Ge(Xe,_t,to,"⊞","\\boxplus",!0);Ge(Xe,_t,to,"⋇","\\divideontimes",!0);Ge(Xe,_t,to,"⋉","\\ltimes",!0);Ge(Xe,_t,to,"⋊","\\rtimes",!0);Ge(Xe,_t,to,"⋋","\\leftthreetimes",!0);Ge(Xe,_t,to,"⋌","\\rightthreetimes",!0);Ge(Xe,_t,to,"⋏","\\curlywedge",!0);Ge(Xe,_t,to,"⋎","\\curlyvee",!0);Ge(Xe,_t,to,"⊝","\\circleddash",!0);Ge(Xe,_t,to,"⊛","\\circledast",!0);Ge(Xe,_t,to,"⋅","\\centerdot");Ge(Xe,_t,to,"⊺","\\intercal",!0);Ge(Xe,_t,to,"⋒","\\doublecap");Ge(Xe,_t,to,"⋓","\\doublecup");Ge(Xe,_t,to,"⊠","\\boxtimes",!0);Ge(Xe,_t,Pt,"⇢","\\dashrightarrow",!0);Ge(Xe,_t,Pt,"⇠","\\dashleftarrow",!0);Ge(Xe,_t,Pt,"⇇","\\leftleftarrows",!0);Ge(Xe,_t,Pt,"⇆","\\leftrightarrows",!0);Ge(Xe,_t,Pt,"⇚","\\Lleftarrow",!0);Ge(Xe,_t,Pt,"↞","\\twoheadleftarrow",!0);Ge(Xe,_t,Pt,"↢","\\leftarrowtail",!0);Ge(Xe,_t,Pt,"↫","\\looparrowleft",!0);Ge(Xe,_t,Pt,"⇋","\\leftrightharpoons",!0);Ge(Xe,_t,Pt,"↶","\\curvearrowleft",!0);Ge(Xe,_t,Pt,"↺","\\circlearrowleft",!0);Ge(Xe,_t,Pt,"↰","\\Lsh",!0);Ge(Xe,_t,Pt,"⇈","\\upuparrows",!0);Ge(Xe,_t,Pt,"↿","\\upharpoonleft",!0);Ge(Xe,_t,Pt,"⇃","\\downharpoonleft",!0);Ge(Xe,it,Pt,"⊶","\\origof",!0);Ge(Xe,it,Pt,"⊷","\\imageof",!0);Ge(Xe,_t,Pt,"⊸","\\multimap",!0);Ge(Xe,_t,Pt,"↭","\\leftrightsquigarrow",!0);Ge(Xe,_t,Pt,"⇉","\\rightrightarrows",!0);Ge(Xe,_t,Pt,"⇄","\\rightleftarrows",!0);Ge(Xe,_t,Pt,"↠","\\twoheadrightarrow",!0);Ge(Xe,_t,Pt,"↣","\\rightarrowtail",!0);Ge(Xe,_t,Pt,"↬","\\looparrowright",!0);Ge(Xe,_t,Pt,"↷","\\curvearrowright",!0);Ge(Xe,_t,Pt,"↻","\\circlearrowright",!0);Ge(Xe,_t,Pt,"↱","\\Rsh",!0);Ge(Xe,_t,Pt,"⇊","\\downdownarrows",!0);Ge(Xe,_t,Pt,"↾","\\upharpoonright",!0);Ge(Xe,_t,Pt,"⇂","\\downharpoonright",!0);Ge(Xe,_t,Pt,"⇝","\\rightsquigarrow",!0);Ge(Xe,_t,Pt,"⇝","\\leadsto");Ge(Xe,_t,Pt,"⇛","\\Rrightarrow",!0);Ge(Xe,_t,Pt,"↾","\\restriction");Ge(Xe,it,ci,"‘","`");Ge(Xe,it,ci,"$","\\$");Ge(kn,it,ci,"$","\\$");Ge(kn,it,ci,"$","\\textdollar");Ge(Xe,it,ci,"%","\\%");Ge(kn,it,ci,"%","\\%");Ge(Xe,it,ci,"_","\\_");Ge(kn,it,ci,"_","\\_");Ge(kn,it,ci,"_","\\textunderscore");Ge(Xe,it,ci,"∠","\\angle",!0);Ge(Xe,it,ci,"∞","\\infty",!0);Ge(Xe,it,ci,"′","\\prime");Ge(Xe,it,ci,"△","\\triangle");Ge(Xe,it,ci,"Γ","\\Gamma",!0);Ge(Xe,it,ci,"Δ","\\Delta",!0);Ge(Xe,it,ci,"Θ","\\Theta",!0);Ge(Xe,it,ci,"Λ","\\Lambda",!0);Ge(Xe,it,ci,"Ξ","\\Xi",!0);Ge(Xe,it,ci,"Π","\\Pi",!0);Ge(Xe,it,ci,"Σ","\\Sigma",!0);Ge(Xe,it,ci,"Υ","\\Upsilon",!0);Ge(Xe,it,ci,"Φ","\\Phi",!0);Ge(Xe,it,ci,"Ψ","\\Psi",!0);Ge(Xe,it,ci,"Ω","\\Omega",!0);Ge(Xe,it,ci,"A","Α");Ge(Xe,it,ci,"B","Β");Ge(Xe,it,ci,"E","Ε");Ge(Xe,it,ci,"Z","Ζ");Ge(Xe,it,ci,"H","Η");Ge(Xe,it,ci,"I","Ι");Ge(Xe,it,ci,"K","Κ");Ge(Xe,it,ci,"M","Μ");Ge(Xe,it,ci,"N","Ν");Ge(Xe,it,ci,"O","Ο");Ge(Xe,it,ci,"P","Ρ");Ge(Xe,it,ci,"T","Τ");Ge(Xe,it,ci,"X","Χ");Ge(Xe,it,ci,"¬","\\neg",!0);Ge(Xe,it,ci,"¬","\\lnot");Ge(Xe,it,ci,"⊤","\\top");Ge(Xe,it,ci,"⊥","\\bot");Ge(Xe,it,ci,"∅","\\emptyset");Ge(Xe,_t,ci,"∅","\\varnothing");Ge(Xe,it,os,"α","\\alpha",!0);Ge(Xe,it,os,"β","\\beta",!0);Ge(Xe,it,os,"γ","\\gamma",!0);Ge(Xe,it,os,"δ","\\delta",!0);Ge(Xe,it,os,"ϵ","\\epsilon",!0);Ge(Xe,it,os,"ζ","\\zeta",!0);Ge(Xe,it,os,"η","\\eta",!0);Ge(Xe,it,os,"θ","\\theta",!0);Ge(Xe,it,os,"ι","\\iota",!0);Ge(Xe,it,os,"κ","\\kappa",!0);Ge(Xe,it,os,"λ","\\lambda",!0);Ge(Xe,it,os,"μ","\\mu",!0);Ge(Xe,it,os,"ν","\\nu",!0);Ge(Xe,it,os,"ξ","\\xi",!0);Ge(Xe,it,os,"ο","\\omicron",!0);Ge(Xe,it,os,"π","\\pi",!0);Ge(Xe,it,os,"ρ","\\rho",!0);Ge(Xe,it,os,"σ","\\sigma",!0);Ge(Xe,it,os,"τ","\\tau",!0);Ge(Xe,it,os,"υ","\\upsilon",!0);Ge(Xe,it,os,"ϕ","\\phi",!0);Ge(Xe,it,os,"χ","\\chi",!0);Ge(Xe,it,os,"ψ","\\psi",!0);Ge(Xe,it,os,"ω","\\omega",!0);Ge(Xe,it,os,"ε","\\varepsilon",!0);Ge(Xe,it,os,"ϑ","\\vartheta",!0);Ge(Xe,it,os,"ϖ","\\varpi",!0);Ge(Xe,it,os,"ϱ","\\varrho",!0);Ge(Xe,it,os,"ς","\\varsigma",!0);Ge(Xe,it,os,"φ","\\varphi",!0);Ge(Xe,it,to,"∗","*",!0);Ge(Xe,it,to,"+","+");Ge(Xe,it,to,"−","-",!0);Ge(Xe,it,to,"⋅","\\cdot",!0);Ge(Xe,it,to,"∘","\\circ",!0);Ge(Xe,it,to,"÷","\\div",!0);Ge(Xe,it,to,"±","\\pm",!0);Ge(Xe,it,to,"×","\\times",!0);Ge(Xe,it,to,"∩","\\cap",!0);Ge(Xe,it,to,"∪","\\cup",!0);Ge(Xe,it,to,"∖","\\setminus",!0);Ge(Xe,it,to,"∧","\\land");Ge(Xe,it,to,"∨","\\lor");Ge(Xe,it,to,"∧","\\wedge",!0);Ge(Xe,it,to,"∨","\\vee",!0);Ge(Xe,it,ci,"√","\\surd");Ge(Xe,it,N2,"⟨","\\langle",!0);Ge(Xe,it,N2,"∣","\\lvert");Ge(Xe,it,N2,"∥","\\lVert");Ge(Xe,it,kA,"?","?");Ge(Xe,it,kA,"!","!");Ge(Xe,it,kA,"⟩","\\rangle",!0);Ge(Xe,it,kA,"∣","\\rvert");Ge(Xe,it,kA,"∥","\\rVert");Ge(Xe,it,Pt,"=","=");Ge(Xe,it,Pt,":",":");Ge(Xe,it,Pt,"≈","\\approx",!0);Ge(Xe,it,Pt,"≅","\\cong",!0);Ge(Xe,it,Pt,"≥","\\ge");Ge(Xe,it,Pt,"≥","\\geq",!0);Ge(Xe,it,Pt,"←","\\gets");Ge(Xe,it,Pt,">","\\gt",!0);Ge(Xe,it,Pt,"∈","\\in",!0);Ge(Xe,it,Pt,"","\\@not");Ge(Xe,it,Pt,"⊂","\\subset",!0);Ge(Xe,it,Pt,"⊃","\\supset",!0);Ge(Xe,it,Pt,"⊆","\\subseteq",!0);Ge(Xe,it,Pt,"⊇","\\supseteq",!0);Ge(Xe,_t,Pt,"⊈","\\nsubseteq",!0);Ge(Xe,_t,Pt,"⊉","\\nsupseteq",!0);Ge(Xe,it,Pt,"⊨","\\models");Ge(Xe,it,Pt,"←","\\leftarrow",!0);Ge(Xe,it,Pt,"≤","\\le");Ge(Xe,it,Pt,"≤","\\leq",!0);Ge(Xe,it,Pt,"<","\\lt",!0);Ge(Xe,it,Pt,"→","\\rightarrow",!0);Ge(Xe,it,Pt,"→","\\to");Ge(Xe,_t,Pt,"≱","\\ngeq",!0);Ge(Xe,_t,Pt,"≰","\\nleq",!0);Ge(Xe,it,IY," ","\\ ");Ge(Xe,it,IY," ","\\space");Ge(Xe,it,IY," ","\\nobreakspace");Ge(kn,it,IY," ","\\ ");Ge(kn,it,IY," "," ");Ge(kn,it,IY," ","\\space");Ge(kn,it,IY," ","\\nobreakspace");Ge(Xe,it,IY,"","\\nobreak");Ge(Xe,it,IY,"","\\allowbreak");Ge(Xe,it,qme,",",",");Ge(Xe,it,qme,";",";");Ge(Xe,_t,to,"⊼","\\barwedge",!0);Ge(Xe,_t,to,"⊻","\\veebar",!0);Ge(Xe,it,to,"⊙","\\odot",!0);Ge(Xe,it,to,"⊕","\\oplus",!0);Ge(Xe,it,to,"⊗","\\otimes",!0);Ge(Xe,it,ci,"∂","\\partial",!0);Ge(Xe,it,to,"⊘","\\oslash",!0);Ge(Xe,_t,to,"⊚","\\circledcirc",!0);Ge(Xe,_t,to,"⊡","\\boxdot",!0);Ge(Xe,it,to,"△","\\bigtriangleup");Ge(Xe,it,to,"▽","\\bigtriangledown");Ge(Xe,it,to,"†","\\dagger");Ge(Xe,it,to,"⋄","\\diamond");Ge(Xe,it,to,"⋆","\\star");Ge(Xe,it,to,"◃","\\triangleleft");Ge(Xe,it,to,"▹","\\triangleright");Ge(Xe,it,N2,"{","\\{");Ge(kn,it,ci,"{","\\{");Ge(kn,it,ci,"{","\\textbraceleft");Ge(Xe,it,kA,"}","\\}");Ge(kn,it,ci,"}","\\}");Ge(kn,it,ci,"}","\\textbraceright");Ge(Xe,it,N2,"{","\\lbrace");Ge(Xe,it,kA,"}","\\rbrace");Ge(Xe,it,N2,"[","\\lbrack",!0);Ge(kn,it,ci,"[","\\lbrack",!0);Ge(Xe,it,kA,"]","\\rbrack",!0);Ge(kn,it,ci,"]","\\rbrack",!0);Ge(Xe,it,N2,"(","\\lparen",!0);Ge(Xe,it,kA,")","\\rparen",!0);Ge(kn,it,ci,"<","\\textless",!0);Ge(kn,it,ci,">","\\textgreater",!0);Ge(Xe,it,N2,"⌊","\\lfloor",!0);Ge(Xe,it,kA,"⌋","\\rfloor",!0);Ge(Xe,it,N2,"⌈","\\lceil",!0);Ge(Xe,it,kA,"⌉","\\rceil",!0);Ge(Xe,it,ci,"\\","\\backslash");Ge(Xe,it,ci,"∣","|");Ge(Xe,it,ci,"∣","\\vert");Ge(kn,it,ci,"|","\\textbar",!0);Ge(Xe,it,ci,"∥","\\|");Ge(Xe,it,ci,"∥","\\Vert");Ge(kn,it,ci,"∥","\\textbardbl");Ge(kn,it,ci,"~","\\textasciitilde");Ge(kn,it,ci,"\\","\\textbackslash");Ge(kn,it,ci,"^","\\textasciicircum");Ge(Xe,it,Pt,"↑","\\uparrow",!0);Ge(Xe,it,Pt,"⇑","\\Uparrow",!0);Ge(Xe,it,Pt,"↓","\\downarrow",!0);Ge(Xe,it,Pt,"⇓","\\Downarrow",!0);Ge(Xe,it,Pt,"↕","\\updownarrow",!0);Ge(Xe,it,Pt,"⇕","\\Updownarrow",!0);Ge(Xe,it,Ym,"∐","\\coprod");Ge(Xe,it,Ym,"⋁","\\bigvee");Ge(Xe,it,Ym,"⋀","\\bigwedge");Ge(Xe,it,Ym,"⨄","\\biguplus");Ge(Xe,it,Ym,"⋂","\\bigcap");Ge(Xe,it,Ym,"⋃","\\bigcup");Ge(Xe,it,Ym,"∫","\\int");Ge(Xe,it,Ym,"∫","\\intop");Ge(Xe,it,Ym,"∬","\\iint");Ge(Xe,it,Ym,"∭","\\iiint");Ge(Xe,it,Ym,"∏","\\prod");Ge(Xe,it,Ym,"∑","\\sum");Ge(Xe,it,Ym,"⨂","\\bigotimes");Ge(Xe,it,Ym,"⨁","\\bigoplus");Ge(Xe,it,Ym,"⨀","\\bigodot");Ge(Xe,it,Ym,"∮","\\oint");Ge(Xe,it,Ym,"∯","\\oiint");Ge(Xe,it,Ym,"∰","\\oiiint");Ge(Xe,it,Ym,"⨆","\\bigsqcup");Ge(Xe,it,Ym,"∫","\\smallint");Ge(kn,it,nq,"…","\\textellipsis");Ge(Xe,it,nq,"…","\\mathellipsis");Ge(kn,it,nq,"…","\\ldots",!0);Ge(Xe,it,nq,"…","\\ldots",!0);Ge(Xe,it,nq,"⋯","\\@cdots",!0);Ge(Xe,it,nq,"⋱","\\ddots",!0);Ge(Xe,it,ci,"⋮","\\varvdots");Ge(kn,it,ci,"⋮","\\varvdots");Ge(Xe,it,Dd,"ˊ","\\acute");Ge(Xe,it,Dd,"ˋ","\\grave");Ge(Xe,it,Dd,"¨","\\ddot");Ge(Xe,it,Dd,"~","\\tilde");Ge(Xe,it,Dd,"ˉ","\\bar");Ge(Xe,it,Dd,"˘","\\breve");Ge(Xe,it,Dd,"ˇ","\\check");Ge(Xe,it,Dd,"^","\\hat");Ge(Xe,it,Dd,"⃗","\\vec");Ge(Xe,it,Dd,"˙","\\dot");Ge(Xe,it,Dd,"˚","\\mathring");Ge(Xe,it,os,"","\\@imath");Ge(Xe,it,os,"","\\@jmath");Ge(Xe,it,ci,"ı","ı");Ge(Xe,it,ci,"ȷ","ȷ");Ge(kn,it,ci,"ı","\\i",!0);Ge(kn,it,ci,"ȷ","\\j",!0);Ge(kn,it,ci,"ß","\\ss",!0);Ge(kn,it,ci,"æ","\\ae",!0);Ge(kn,it,ci,"œ","\\oe",!0);Ge(kn,it,ci,"ø","\\o",!0);Ge(kn,it,ci,"Æ","\\AE",!0);Ge(kn,it,ci,"Œ","\\OE",!0);Ge(kn,it,ci,"Ø","\\O",!0);Ge(kn,it,Dd,"ˊ","\\'");Ge(kn,it,Dd,"ˋ","\\`");Ge(kn,it,Dd,"ˆ","\\^");Ge(kn,it,Dd,"˜","\\~");Ge(kn,it,Dd,"ˉ","\\=");Ge(kn,it,Dd,"˘","\\u");Ge(kn,it,Dd,"˙","\\.");Ge(kn,it,Dd,"¸","\\c");Ge(kn,it,Dd,"˚","\\r");Ge(kn,it,Dd,"ˇ","\\v");Ge(kn,it,Dd,"¨",'\\"');Ge(kn,it,Dd,"˝","\\H");Ge(kn,it,Dd,"◯","\\textcircled");var WJi={"--":!0,"---":!0,"``":!0,"''":!0};Ge(kn,it,ci,"–","--",!0);Ge(kn,it,ci,"–","\\textendash");Ge(kn,it,ci,"—","---",!0);Ge(kn,it,ci,"—","\\textemdash");Ge(kn,it,ci,"‘","`",!0);Ge(kn,it,ci,"‘","\\textquoteleft");Ge(kn,it,ci,"’","'",!0);Ge(kn,it,ci,"’","\\textquoteright");Ge(kn,it,ci,"“","``",!0);Ge(kn,it,ci,"“","\\textquotedblleft");Ge(kn,it,ci,"”","''",!0);Ge(kn,it,ci,"”","\\textquotedblright");Ge(Xe,it,ci,"°","\\degree",!0);Ge(kn,it,ci,"°","\\degree");Ge(kn,it,ci,"°","\\textdegree",!0);Ge(Xe,it,ci,"£","\\pounds");Ge(Xe,it,ci,"£","\\mathsterling",!0);Ge(kn,it,ci,"£","\\pounds");Ge(kn,it,ci,"£","\\textsterling",!0);Ge(Xe,_t,ci,"✠","\\maltese");Ge(kn,_t,ci,"✠","\\maltese");var b$t='0123456789/@."';for(var o7e=0;o7e<b$t.length;o7e++){var y$t=b$t.charAt(o7e);Ge(Xe,it,ci,y$t,y$t)}var v$t='0123456789!@*()-=+";:?/.,';for(var s7e=0;s7e<v$t.length;s7e++){var Z$t=v$t.charAt(s7e);Ge(kn,it,ci,Z$t,Z$t)}var _Re="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";for(var a7e=0;a7e<_Re.length;a7e++){var Aye=_Re.charAt(a7e);Ge(Xe,it,os,Aye,Aye),Ge(kn,it,ci,Aye,Aye)}Ge(Xe,_t,ci,"C","ℂ");Ge(kn,_t,ci,"C","ℂ");Ge(Xe,_t,ci,"H","ℍ");Ge(kn,_t,ci,"H","ℍ");Ge(Xe,_t,ci,"N","ℕ");Ge(kn,_t,ci,"N","ℕ");Ge(Xe,_t,ci,"P","ℙ");Ge(kn,_t,ci,"P","ℙ");Ge(Xe,_t,ci,"Q","ℚ");Ge(kn,_t,ci,"Q","ℚ");Ge(Xe,_t,ci,"R","ℝ");Ge(kn,_t,ci,"R","ℝ");Ge(Xe,_t,ci,"Z","ℤ");Ge(kn,_t,ci,"Z","ℤ");Ge(Xe,it,os,"h","ℎ");Ge(kn,it,os,"h","ℎ");var xs;for(var Z0=0;Z0<_Re.length;Z0++){var MI=_Re.charAt(Z0);xs=String.fromCharCode(55349,56320+Z0),Ge(Xe,it,os,MI,xs),Ge(kn,it,ci,MI,xs),xs=String.fromCharCode(55349,56372+Z0),Ge(Xe,it,os,MI,xs),Ge(kn,it,ci,MI,xs),xs=String.fromCharCode(55349,56424+Z0),Ge(Xe,it,os,MI,xs),Ge(kn,it,ci,MI,xs),xs=String.fromCharCode(55349,56580+Z0),Ge(Xe,it,os,MI,xs),Ge(kn,it,ci,MI,xs),xs=String.fromCharCode(55349,56684+Z0),Ge(Xe,it,os,MI,xs),Ge(kn,it,ci,MI,xs),xs=String.fromCharCode(55349,56736+Z0),Ge(Xe,it,os,MI,xs),Ge(kn,it,ci,MI,xs),xs=String.fromCharCode(55349,56788+Z0),Ge(Xe,it,os,MI,xs),Ge(kn,it,ci,MI,xs),xs=String.fromCharCode(55349,56840+Z0),Ge(Xe,it,os,MI,xs),Ge(kn,it,ci,MI,xs),xs=String.fromCharCode(55349,56944+Z0),Ge(Xe,it,os,MI,xs),Ge(kn,it,ci,MI,xs),Z0<26&&(xs=String.fromCharCode(55349,56632+Z0),Ge(Xe,it,os,MI,xs),Ge(kn,it,ci,MI,xs),xs=String.fromCharCode(55349,56476+Z0),Ge(Xe,it,os,MI,xs),Ge(kn,it,ci,MI,xs))}xs="𝕜";Ge(Xe,it,os,"k",xs);Ge(kn,it,ci,"k",xs);for(var BH=0;BH<10;BH++){var v3=BH.toString();xs=String.fromCharCode(55349,57294+BH),Ge(Xe,it,os,v3,xs),Ge(kn,it,ci,v3,xs),xs=String.fromCharCode(55349,57314+BH),Ge(Xe,it,os,v3,xs),Ge(kn,it,ci,v3,xs),xs=String.fromCharCode(55349,57324+BH),Ge(Xe,it,os,v3,xs),Ge(kn,it,ci,v3,xs),xs=String.fromCharCode(55349,57334+BH),Ge(Xe,it,os,v3,xs),Ge(kn,it,ci,v3,xs)}var w$t="ÐÞþ";for(var l7e=0;l7e<w$t.length;l7e++){var bye=w$t.charAt(l7e);Ge(Xe,it,os,bye,bye),Ge(kn,it,ci,bye,bye)}var Ult={mathClass:"mathbf",textClass:"textbf",font:"Main-Bold"},G$t={mathClass:"mathnormal",textClass:"textit",font:"Math-Italic"},x$t={mathClass:"boldsymbol",textClass:"boldsymbol",font:"Main-BoldItalic"},W4r={mathClass:"mathscr",textClass:"textscr",font:"Script-Regular"},JT={mathClass:"",textClass:"",font:""},N$t={mathClass:"mathfrak",textClass:"textfrak",font:"Fraktur-Regular"},B$t={mathClass:"mathbb",textClass:"textbb",font:"AMS-Regular"},S$t={mathClass:"mathboldfrak",textClass:"textboldfrak",font:"Fraktur-Regular"},Qlt={mathClass:"mathsf",textClass:"textsf",font:"SansSerif-Regular"},$lt={mathClass:"mathboldsf",textClass:"textboldsf",font:"SansSerif-Bold"},M$t={mathClass:"mathitsf",textClass:"textitsf",font:"SansSerif-Italic"},qlt={mathClass:"mathtt",textClass:"texttt",font:"Typewriter-Regular"},W$t=[Ult,Ult,G$t,G$t,x$t,x$t,W4r,JT,JT,JT,N$t,N$t,B$t,B$t,S$t,S$t,Qlt,Qlt,$lt,$lt,M$t,M$t,JT,JT,qlt,qlt],R4r=[Ult,JT,Qlt,$lt,qlt],k4r=t=>{var e=t.charCodeAt(0),i=t.charCodeAt(1),n=(e-55296)*1024+(i-56320)+65536;if(119808<=n&&n<120484){var r=Math.floor((n-119808)/26);return W$t[r]}else if(120782<=n&&n<=120831){var o=Math.floor((n-120782)/10);return R4r[o]}else{if(n===120485||n===120486)return W$t[0];if(120486<n&&n<120782)return JT;throw new es("Unsupported character: "+t)}},rXe=function(e,i,n){if(hp[n][e]){var r=hp[n][e].replace;r&&(e=r)}return{value:e,metrics:pZt(e,i,n)}},_0=function(e,i,n,r,o){var s=rXe(e,i,n),a=s.metrics;e=s.value;var l;if(a){var g=a.italic;(n==="text"||r&&r.font==="mathit")&&(g=0),l=new iN(e,a.height,a.depth,g,a.skew,a.width,o)}else typeof console<"u"&&console.warn("No character metrics "+("for '"+e+"' in style '"+i+"' and mode '"+n+"'")),l=new iN(e,0,0,0,0,0,o);if(r){l.maxFontSize=r.sizeMultiplier,r.style.isTight()&&l.classes.push("mtight");var u=r.getColor();u&&(l.style.color=u)}return l},fZt=function(e,i,n,r){return r===void 0&&(r=[]),n.font==="boldsymbol"&&rXe(e,"Main-Bold",i).metrics?_0(e,"Main-Bold",i,n,r.concat(["mathbf"])):e==="\\"||hp[i][e].font==="main"?_0(e,"Main-Regular",i,n,r):_0(e,"AMS-Regular",i,n,r.concat(["amsrm"]))},Y4r=function(e,i,n){return n!=="textord"&&rXe(e,"Math-BoldItalic",i).metrics?{fontName:"Math-BoldItalic",fontClass:"boldsymbol"}:{fontName:"Main-Bold",fontClass:"mathbf"}},oXe=function(e,i,n){var r=e.mode,o=e.text,s=["mord"],{font:a,fontFamily:l,fontWeight:g,fontShape:u}=i,c=r==="math"||r==="text"&&!!a,d=c?a:l,I="",h="";if(o.charCodeAt(0)===55349){var m=k4r(o);I=m.font,h=m[r+"Class"]}if(I)return _0(o,I,r,i,s.concat(h));if(d){var p,f;if(d==="boldsymbol"){var C=Y4r(o,r,n);p=C.fontName,f=[C.fontClass]}else c?(p=egt[a].fontName,f=[a]):(p=yye(l,g,u),f=[l,g,u]);if(rXe(o,p,r).metrics)return _0(o,p,r,i,s.concat(f));if(WJi.hasOwnProperty(o)&&p.slice(0,10)==="Typewriter"){for(var A=[],b=0;b<o.length;b++)A.push(_0(o[b],p,r,i,s.concat(f)));return hY(A)}}if(n==="mathord")return _0(o,"Math-Italic",r,i,s.concat(["mathnormal"]));if(n==="textord"){var v=hp[r][o]&&hp[r][o].font;if(v==="ams"){var G=yye("amsrm",g,u);return _0(o,G,r,i,s.concat("amsrm",g,u))}else if(v==="main"||!v){var w=yye("textrm",g,u);return _0(o,w,r,i,s.concat(g,u))}else{var x=yye(v,g,u);return _0(o,x,r,i,s.concat(x,g,u))}}else throw new Error("unexpected type: "+n+" in makeOrd")},V4r=(t,e)=>{if(wD(t.classes)!==wD(e.classes)||t.skew!==e.skew||t.maxFontSize!==e.maxFontSize||t.italic!==0&&t.hasClass("mathnormal"))return!1;if(t.classes.length===1){var i=t.classes[0];if(i==="mbin"||i==="mord")return!1}for(var n of Object.keys(t.style))if(t.style[n]!==e.style[n])return!1;for(var r of Object.keys(e.style))if(t.style[r]!==e.style[r])return!1;return!0},RJi=t=>{for(var e=0;e<t.length-1;e++){var i=t[e],n=t[e+1];i instanceof iN&&n instanceof iN&&V4r(i,n)&&(i.text+=n.text,i.height=Math.max(i.height,n.height),i.depth=Math.max(i.depth,n.depth),i.italic=n.italic,t.splice(e+1,1),e--)}return t},CZt=function(e){for(var i=0,n=0,r=0,o=0;o<e.children.length;o++){var s=e.children[o];s.height>i&&(i=s.height),s.depth>n&&(n=s.depth),s.maxFontSize>r&&(r=s.maxFontSize)}e.height=i,e.depth=n,e.maxFontSize=r},Un=function(e,i,n,r){var o=new $me(e,i,n,r);return CZt(o),o},xD=(t,e,i,n)=>new $me(t,e,i,n),B6=function(e,i,n){var r=Un([e],[],i);return r.height=Math.max(n||i.fontMetrics().defaultRuleThickness,i.minRuleThickness),r.style.borderBottomWidth=Ir(r.height),r.maxFontSize=1,r},F4r=function(e,i,n,r){var o=new mZt(e,i,n,r);return CZt(o),o},hY=function(e){var i=new iq(e);return CZt(i),i},S6=function(e,i){return e instanceof iq?Un([],[e],i):e},D4r=function(e){if(e.positionType==="individualShift"){for(var i=e.children,n=[i[0]],r=-i[0].shift-i[0].elem.depth,o=r,s=1;s<i.length;s++){var a=-i[s].shift-o-i[s].elem.depth,l=a-(i[s-1].elem.height+i[s-1].elem.depth);o=o+a,n.push({type:"kern",size:l}),n.push(i[s])}return{children:n,depth:r}}var g;if(e.positionType==="top"){for(var u=e.positionData,c=0;c<e.children.length;c++){var d=e.children[c];u-=d.type==="kern"?d.size:d.elem.height+d.elem.depth}g=u}else if(e.positionType==="bottom")g=-e.positionData;else{var I=e.children[0];if(I.type!=="elem")throw new Error('First child must have type "elem".');if(e.positionType==="shift")g=-I.elem.depth-e.positionData;else if(e.positionType==="firstBaseline")g=-I.elem.depth;else throw new Error("Invalid positionType "+e.positionType+".")}return{children:e.children,depth:g}},jg=function(e,i){for(var{children:n,depth:r}=D4r(e),o=0,s=0;s<n.length;s++){var a=n[s];if(a.type==="elem"){var l=a.elem;o=Math.max(o,l.maxFontSize,l.height)}}o+=2;var g=Un(["pstrut"],[]);g.style.height=Ir(o);for(var u=[],c=r,d=r,I=r,h=0;h<n.length;h++){var m=n[h];if(m.type==="kern")I+=m.size;else{var p=m.elem,f=m.wrapperClasses||[],C=m.wrapperStyle||{},A=Un(f,[g,p],void 0,C);A.style.top=Ir(-o-I-p.depth),m.marginLeft&&(A.style.marginLeft=m.marginLeft),m.marginRight&&(A.style.marginRight=m.marginRight),u.push(A),I+=p.height+p.depth}c=Math.min(c,I),d=Math.max(d,I)}var b=Un(["vlist"],u);b.style.height=Ir(d);var v;if(c<0){var G=Un([],[]),w=Un(["vlist"],[G]);w.style.height=Ir(-c);var x=Un(["vlist-s"],[new iN("​")]);v=[Un(["vlist-r"],[b,x]),Un(["vlist-r"],[w])]}else v=[Un(["vlist-r"],[b])];var N=Un(["vlist-t"],v);return v.length===2&&N.classes.push("vlist-t2"),N.height=d,N.depth=-c,N},kJi=(t,e)=>{var i=Un(["mspace"],[],e),n=lI(t,e);return i.style.marginRight=Ir(n),i},yye=(t,e,i)=>{var n,r;switch(t){case"amsrm":n="AMS";break;case"textrm":n="Main";break;case"textsf":n="SansSerif";break;case"texttt":n="Typewriter";break;default:n=t}return e==="textbf"&&i==="textit"?r="BoldItalic":e==="textbf"?r="Bold":i==="textit"?r="Italic":r="Regular",n+"-"+r},egt={mathbf:{variant:"bold",fontName:"Main-Bold"},mathrm:{variant:"normal",fontName:"Main-Regular"},textit:{variant:"italic",fontName:"Main-Italic"},mathit:{variant:"italic",fontName:"Main-Italic"},mathnormal:{variant:"italic",fontName:"Math-Italic"},mathsfit:{variant:"sans-serif-italic",fontName:"SansSerif-Italic"},mathbb:{variant:"double-struck",fontName:"AMS-Regular"},mathcal:{variant:"script",fontName:"Caligraphic-Regular"},mathfrak:{variant:"fraktur",fontName:"Fraktur-Regular"},mathscr:{variant:"script",fontName:"Script-Regular"},mathsf:{variant:"sans-serif",fontName:"SansSerif-Regular"},mathtt:{variant:"monospace",fontName:"Typewriter-Regular"}},YJi={vec:["vec",.471,.714],oiintSize1:["oiintSize1",.957,.499],oiintSize2:["oiintSize2",1.472,.659],oiiintSize1:["oiiintSize1",1.304,.499],oiiintSize2:["oiiintSize2",1.98,.659]},VJi=function(e,i){var[n,r,o]=YJi[e],s=new O4(n),a=new GD([s],{width:Ir(r),height:Ir(o),style:"width:"+Ir(r),viewBox:"0 0 "+1e3*r+" "+1e3*o,preserveAspectRatio:"xMinYMin"}),l=xD(["overlay"],[a],i);return l.height=o,l.style.height=Ir(o),l.style.width=Ir(r),l},Od={number:3,unit:"mu"},SH={number:4,unit:"mu"},HW={number:5,unit:"mu"},X4r={mord:{mop:Od,mbin:SH,mrel:HW,minner:Od},mop:{mord:Od,mop:Od,mrel:HW,minner:Od},mbin:{mord:SH,mop:SH,mopen:SH,minner:SH},mrel:{mord:HW,mop:HW,mopen:HW,minner:HW},mopen:{},mclose:{mop:Od,mbin:SH,mrel:HW,minner:Od},mpunct:{mord:Od,mop:Od,mrel:HW,mopen:Od,mclose:Od,mpunct:Od,minner:Od},minner:{mord:Od,mop:Od,mbin:SH,mrel:HW,mopen:Od,mpunct:Od,minner:Od}},H4r={mord:{mop:Od},mop:{mord:Od,mop:Od},mbin:{},mrel:{},mopen:{},mclose:{mop:Od},mpunct:{},minner:{mop:Od}},FJi={},jRe={},ORe={};

var PRe=function(e){return e.type==="ordgroup"&&e.body.length===1?e.body[0]:e},xm=function(e){return e.type==="ordgroup"?e.body:[e]},T4r=new Set(["leftmost","mbin","mopen","mrel","mop","mpunct"]),z4r=new Set(["rightmost","mrel","mclose","mpunct"]),K4r={display:ha.DISPLAY,text:ha.TEXT,script:ha.SCRIPT,scriptscript:ha.SCRIPTSCRIPT},L4r={mord:"mord",mop:"mop",mbin:"mbin",mrel:"mrel",mopen:"mopen",mclose:"mclose",mpunct:"mpunct",minner:"minner"},rC=function(e,i,n,r){r===void 0&&(r=[null,null]);for(var o=[],s=0;s<e.length;s++){var a=Og(e[s],i);if(a instanceof iq){var l=a.children;o.push(...l)}else o.push(a)}if(RJi(o),!n)return o;var g=i;if(e.length===1){var u=e[0];u.type==="sizing"?g=i.havingSize(u.size):u.type==="styling"&&(g=i.havingStyle(K4r[u.style]))}var c=Un([r[0]||"leftmost"],[],i),d=Un([r[1]||"rightmost"],[],i),I=n==="root";return tgt(o,(h,m)=>{var p=m.classes[0],f=h.classes[0];p==="mbin"&&z4r.has(f)?m.classes[0]="mord":f==="mbin"&&T4r.has(p)&&(h.classes[0]="mord")},{node:c},d,I),tgt(o,(h,m)=>{var p,f,C=ngt(m),A=ngt(h),b=C&&A?h.hasClass("mtight")?(p=H4r[C])==null?void 0:p[A]:(f=X4r[C])==null?void 0:f[A]:null;if(b)return kJi(b,g)},{node:c},d,I),o},tgt=function(e,i,n,r,o){r&&e.push(r);for(var s=0;s<e.length;s++){var a=e[s],l=DJi(a);if(l){tgt(l.children,i,n,null,o);continue}var g=!a.hasClass("mspace");if(g){var u=i(a,n.node);u&&(n.insertAfter?n.insertAfter(u):(e.unshift(u),s++))}g?n.node=a:o&&a.hasClass("newline")&&(n.node=Un(["leftmost"])),n.insertAfter=(c=>d=>{e.splice(c+1,0,d),s++})(s)}r&&e.pop()},DJi=function(e){return e instanceof iq||e instanceof mZt||e instanceof $me&&e.hasClass("enclosing")?e:null},igt=function(e,i){var n=DJi(e);if(n){var r=n.children;if(r.length){if(i==="right")return igt(r[r.length-1],"right");if(i==="left")return igt(r[0],"left")}}return e},ngt=function(e,i){if(!e)return null;i&&(e=igt(e,i));var n=e.classes[0];return L4r[n]||null},Vde=function(e,i){var n=["nulldelimiter"].concat(e.baseSizingClasses());return Un(i.concat(n))},Og=function(e,i,n){if(!e)return Un();if(jRe[e.type]){var r=jRe[e.type](e,i);if(n&&i.size!==n.size){r=Un(i.sizingClasses(n),[r],i);var o=i.sizeMultiplier/n.sizeMultiplier;r.height*=o,r.depth*=o}return r}else throw new es("Got group of unknown type: '"+e.type+"'")};
class or{constructor(e,i,n){this.type=void 0,this.attributes=void 0,this.children=void 0,this.classes=void 0,this.type=e,this.attributes={},this.children=i||[],this.classes=n||[]}setAttribute(e,i){this.attributes[e]=i}getAttribute(e){return this.attributes[e]}toNode(){var e=document.createElementNS("http://www.w3.org/1998/Math/MathML",this.type);for(var i in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,i)&&e.setAttribute(i,this.attributes[i]);this.classes.length>0&&(e.className=wD(this.classes));for(var n=0;n<this.children.length;n++)if(this.children[n]instanceof up&&this.children[n+1]instanceof up){for(var r=this.children[n].toText()+this.children[++n].toText();this.children[n+1]instanceof up;)r+=this.children[++n].toText();e.appendChild(new up(r).toNode())}else e.appendChild(this.children[n].toNode());return e}toMarkup(){var e="<"+this.type;for(var i in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,i)&&(e+=" "+i+'="',e+=e0(this.attributes[i]),e+='"');this.classes.length>0&&(e+=' class ="'+e0(wD(this.classes))+'"'),e+=">";for(var n=0;n<this.children.length;n++)e+=this.children[n].toMarkup();return e+="</"+this.type+">",e}toText(){return this.children.map(e=>e.toText()).join("")}}class up{constructor(e){this.text=void 0,this.text=e}toNode(){return document.createTextNode(this.text)}toMarkup(){return e0(this.toText())}toText(){return this.text}}class HJi{constructor(e){this.width=void 0,this.character=void 0,this.width=e,e>=.05555&&e<=.05556?this.character=" ":e>=.1666&&e<=.1667?this.character=" ":e>=.2222&&e<=.2223?this.character=" ":e>=.2777&&e<=.2778?this.character="  ":e>=-.05556&&e<=-.05555?this.character=" ⁣":e>=-.1667&&e<=-.1666?this.character=" ⁣":e>=-.2223&&e<=-.2222?this.character=" ⁣":e>=-.2778&&e<=-.2777?this.character=" ⁣":this.character=null}toNode(){if(this.character)return document.createTextNode(this.character);var e=document.createElementNS("http://www.w3.org/1998/Math/MathML","mspace");return e.setAttribute("width",Ir(this.width)),e}toMarkup(){return this.character?"<mtext>"+this.character+"</mtext>":'<mspace width="'+Ir(this.width)+'"/>'}toText(){return this.character?this.character:" "}}var E4r=new Set(["\\imath","\\jmath"]),Tw=function(e,i,n){return hp[i][e]&&hp[i][e].replace&&e.charCodeAt(0)!==55349&&!(WJi.hasOwnProperty(e)&&n&&(n.fontFamily&&n.fontFamily.slice(4,6)==="tt"||n.font&&n.font.slice(4,6)==="tt"))&&(e=hp[i][e].replace),new up(e)},AZt=function(e){return e.length===1?e[0]:new or("mrow",e)},J4r={mathit:"italic",boldsymbol:t=>t.type==="textord"?"bold":"bold-italic",mathbf:"bold",mathbb:"double-struck",mathsfit:"sans-serif-italic",mathfrak:"fraktur",mathscr:"script",mathcal:"script",mathsf:"sans-serif",mathtt:"monospace"},bZt=(t,e)=>{if(t.mode==="text"){if(e.fontFamily==="texttt")return"monospace";if(e.fontFamily==="textsf")return e.fontShape==="textit"&&e.fontWeight==="textbf"?"sans-serif-bold-italic":e.fontShape==="textit"?"sans-serif-italic":e.fontWeight==="textbf"?"bold-sans-serif":"sans-serif";if(e.fontShape==="textit"&&e.fontWeight==="textbf")return"bold-italic";if(e.fontShape==="textit")return"italic";if(e.fontWeight==="textbf")return"bold"}var i=e.font;if(!i||i==="mathnormal")return null;var n=t.mode,r=J4r[i];if(r)return typeof r=="function"?r(t):r;var o=t.text;if(E4r.has(o))return null;if(hp[n][o]){var s=hp[n][o].replace;s&&(o=s)}var a=egt[i].fontName;return pZt(o,a,n)?egt[i].variant:null};
var $w=function(e,i,n){if(e.length===1){var r=ac(e[0],i);return n&&r instanceof or&&r.type==="mo"&&(r.setAttribute("lspace","0em"),r.setAttribute("rspace","0em")),[r]}for(var o=[],s,a=0;a<e.length;a++){var l=ac(e[a],i);if(l instanceof or&&s instanceof or){if(l.type==="mtext"&&s.type==="mtext"&&l.getAttribute("mathvariant")===s.getAttribute("mathvariant")){s.children.push(...l.children);continue}else if(l.type==="mn"&&s.type==="mn"){s.children.push(...l.children);continue}else if(g7e(l)&&s.type==="mn"){s.children.push(...l.children);continue}else if(l.type==="mn"&&g7e(s))l.children=[...s.children,...l.children],o.pop();else if((l.type==="msup"||l.type==="msub")&&l.children.length>=1&&(s.type==="mn"||g7e(s))){var g=l.children[0];g instanceof or&&g.type==="mn"&&(g.children=[...s.children,...g.children],o.pop())}else if(s.type==="mi"&&s.children.length===1){var u=s.children[0];if(u instanceof up&&u.text==="̸"&&(l.type==="mo"||l.type==="mi"||l.type==="mn")){var c=l.children[0];c instanceof up&&c.text.length>0&&(c.text=c.text.slice(0,1)+"̸"+c.text.slice(1),o.pop())}}}o.push(l),s=l}return o},ND=function(e,i,n){return AZt($w(e,i,n))},ac=function(e,i){if(!e)return new or("mrow");if(ORe[e.type])return ORe[e.type](e,i);throw new es("Got group of unknown type: '"+e.type+"'")},_4r={widehat:"^",widecheck:"ˇ",widetilde:"~",utilde:"~",overleftarrow:"←",underleftarrow:"←",xleftarrow:"←",overrightarrow:"→",underrightarrow:"→",xrightarrow:"→",underbrace:"⏟",overbrace:"⏞",underbracket:"⎵",overbracket:"⎴",overgroup:"⏠",undergroup:"⏡",overleftrightarrow:"↔",underleftrightarrow:"↔",xleftrightarrow:"↔",Overrightarrow:"⇒",xRightarrow:"⇒",overleftharpoon:"↼",xleftharpoonup:"↼",overrightharpoon:"⇀",xrightharpoonup:"⇀",xLeftarrow:"⇐",xLeftrightarrow:"⇔",xhookleftarrow:"↩",xhookrightarrow:"↪",xmapsto:"↦",xrightharpoondown:"⇁",xleftharpoondown:"↽",xrightleftharpoons:"⇌",xleftrightharpoons:"⇋",xtwoheadleftarrow:"↞",xtwoheadrightarrow:"↠",xlongequal:"=",xtofrom:"⇄",xrightleftarrows:"⇄",xrightequilibrium:"⇌",xleftequilibrium:"⇋","\\cdrightarrow":"→","\\cdleftarrow":"←","\\cdlongequal":"="},sXe=function(e){var i=new or("mo",[new up(_4r[e.replace(/^\\/,"")])]);return i.setAttribute("stretchy","true"),i},j4r={overrightarrow:[["rightarrow"],.888,522,"xMaxYMin"],overleftarrow:[["leftarrow"],.888,522,"xMinYMin"],underrightarrow:[["rightarrow"],.888,522,"xMaxYMin"],underleftarrow:[["leftarrow"],.888,522,"xMinYMin"],xrightarrow:[["rightarrow"],1.469,522,"xMaxYMin"],"\\cdrightarrow":[["rightarrow"],3,522,"xMaxYMin"],xleftarrow:[["leftarrow"],1.469,522,"xMinYMin"],"\\cdleftarrow":[["leftarrow"],3,522,"xMinYMin"],Overrightarrow:[["doublerightarrow"],.888,560,"xMaxYMin"],xRightarrow:[["doublerightarrow"],1.526,560,"xMaxYMin"],xLeftarrow:[["doubleleftarrow"],1.526,560,"xMinYMin"],overleftharpoon:[["leftharpoon"],.888,522,"xMinYMin"],xleftharpoonup:[["leftharpoon"],.888,522,"xMinYMin"],xleftharpoondown:[["leftharpoondown"],.888,522,"xMinYMin"],overrightharpoon:[["rightharpoon"],.888,522,"xMaxYMin"],xrightharpoonup:[["rightharpoon"],.888,522,"xMaxYMin"],xrightharpoondown:[["rightharpoondown"],.888,522,"xMaxYMin"],xlongequal:[["longequal"],.888,334,"xMinYMin"],"\\cdlongequal":[["longequal"],3,334,"xMinYMin"],xtwoheadleftarrow:[["twoheadleftarrow"],.888,334,"xMinYMin"],xtwoheadrightarrow:[["twoheadrightarrow"],.888,334,"xMaxYMin"],overleftrightarrow:[["leftarrow","rightarrow"],.888,522],overbrace:[["leftbrace","midbrace","rightbrace"],1.6,548],underbrace:[["leftbraceunder","midbraceunder","rightbraceunder"],1.6,548],underleftrightarrow:[["leftarrow","rightarrow"],.888,522],xleftrightarrow:[["leftarrow","rightarrow"],1.75,522],xLeftrightarrow:[["doubleleftarrow","doublerightarrow"],1.75,560],xrightleftharpoons:[["leftharpoondownplus","rightharpoonplus"],1.75,716],xleftrightharpoons:[["leftharpoonplus","rightharpoondownplus"],1.75,716],xhookleftarrow:[["leftarrow","righthook"],1.08,522],xhookrightarrow:[["lefthook","rightarrow"],1.08,522],overlinesegment:[["leftlinesegment","rightlinesegment"],.888,522],underlinesegment:[["leftlinesegment","rightlinesegment"],.888,522],overbracket:[["leftbracketover","rightbracketover"],1.6,440],underbracket:[["leftbracketunder","rightbracketunder"],1.6,410],overgroup:[["leftgroup","rightgroup"],.888,342],undergroup:[["leftgroupunder","rightgroupunder"],.888,342],xmapsto:[["leftmapsto","rightarrow"],1.5,522],xtofrom:[["leftToFrom","rightToFrom"],1.75,528],xrightleftarrows:[["baraboveleftarrow","rightarrowabovebar"],1.75,901],xrightequilibrium:[["baraboveshortleftharpoon","rightharpoonaboveshortbar"],1.75,716],xleftequilibrium:[["shortbaraboveleftharpoon","shortrightharpoonabovebar"],1.75,716]},O4r=new Set(["widehat","widecheck","widetilde","utilde"]),aXe=function(e,i){function n(){var a=4e5,l=e.label.slice(1);if(O4r.has(l)&&"base"in e){var g=e.base.type==="ordgroup"?e.base.body.length:1,u,c,d;if(g>5)l==="widehat"||l==="widecheck"?(u=420,a=2364,d=.42,c=l+"4"):(u=312,a=2340,d=.34,c="tilde4");else{var I=[1,1,2,2,3,3][g];l==="widehat"||l==="widecheck"?(a=[0,1062,2364,2364,2364][I],u=[0,239,300,360,420][I],d=[0,.24,.3,.3,.36,.42][I],c=l+I):(a=[0,600,1033,2339,2340][I],u=[0,260,286,306,312][I],d=[0,.26,.286,.3,.306,.34][I],c="tilde"+I)}var h=new O4(c),m=new GD([h],{width:"100%",height:Ir(d),viewBox:"0 0 "+a+" "+u,preserveAspectRatio:"none"});return{span:xD([],[m],i),minWidth:0,height:d}}else{var p=[],f=j4r[l];if(!f)throw new Error('No SVG data for "'+l+'".');var[C,A,b]=f,v=b/1e3,G=C.length,w,x;if(G===1){if(f.length!==4)throw new Error('Expected 4-tuple for single-path SVG data "'+l+'".');w=["hide-tail"],x=[f[3]]}else if(G===2)w=["halfarrow-left","halfarrow-right"],x=["xMinYMin","xMaxYMin"];else if(G===3)w=["brace-left","brace-center","brace-right"],x=["xMinYMin","xMidYMin","xMaxYMin"];else throw new Error(`Correct katexImagesData or update code here to support
                    `+G+" children.");for(var N=0;N<G;N++){var S=new O4(C[N]),M=new GD([S],{width:"400em",height:Ir(v),viewBox:"0 0 "+a+" "+b,preserveAspectRatio:x[N]+" slice"}),R=xD([w[N]],[M],i);if(G===1)return{span:R,minWidth:A,height:v};R.style.height=Ir(v),p.push(R)}return{span:Un(["stretchy"],p,i),minWidth:A,height:v}}}var{span:r,minWidth:o,height:s}=n();return r.height=s,r.style.height=Ir(s),o>0&&(r.style.minWidth=Ir(o)),r},P4r=function(e,i,n,r,o){var s,a=e.height+e.depth+n+r;if(/fbox|color|angl/.test(i)){if(s=Un(["stretchy",i],[],o),i==="fbox"){var l=o.color&&o.getColor();l&&(s.style.borderColor=l)}}else{var g=[];/^[bx]cancel$/.test(i)&&g.push(new C$t({x1:"0",y1:"0",x2:"100%",y2:"100%","stroke-width":"0.046em"})),/^x?cancel$/.test(i)&&g.push(new C$t({x1:"0",y1:"100%",x2:"100%",y2:"0","stroke-width":"0.046em"}));var u=new GD(g,{width:"100%",height:Ir(a)});s=xD([],[u],o)}return s.height=a,s.style.height=Ir(a),s},U4r={"accent-token":1,mathord:1,"op-token":1,spacing:1,textord:1};


var TJi=t=>{if(t instanceof iN)return t;if(M4r(t)&&t.children.length===1)return TJi(t.children[0])},yZt=(t,e)=>{var i,n,r;t&&t.type==="supsub"?(n=Va(t.base,"accent"),i=n.base,t.base=i,r=S4r(Og(t,e)),t.base=n):(n=Va(t,"accent"),i=n.base);var o=Og(i,e.havingCrampedStyle()),s=n.isShifty&&dY(i),a=0;if(s){var l,g;a=(l=(g=TJi(o))==null?void 0:g.skew)!=null?l:0}var u=n.label==="\\c",c=u?o.height+o.depth:Math.min(o.height,e.fontMetrics().xHeight),d;if(n.isStretchy)d=aXe(n,e),d=jg({positionType:"firstBaseline",children:[{type:"elem",elem:o},{type:"elem",elem:d,wrapperClasses:["svg-align"],wrapperStyle:a>0?{width:"calc(100% - "+Ir(2*a)+")",marginLeft:Ir(2*a)}:void 0}]});else{var I,h;n.label==="\\vec"?(I=VJi("vec",e),h=YJi.vec[1]):(I=oXe({mode:n.mode,text:n.label},e,"textord"),I=B4r(I),I.italic=0,h=I.width,u&&(c+=I.depth)),d=Un(["accent-body"],[I]);var m=n.label==="\\textcircled";m&&(d.classes.push("accent-full"),c=o.height);var p=a;m||(p-=h/2),d.style.left=Ir(p),n.label==="\\textcircled"&&(d.style.top=".2em"),d=jg({positionType:"firstBaseline",children:[{type:"elem",elem:o},{type:"kern",size:-c},{type:"elem",elem:d}]})}var f=Un(["mord","accent"],[d],e);return r?(r.children[0]=f,r.height=Math.max(f.height,r.height),r.classes[0]="mord",r):f},zJi=(t,e)=>{var i=t.isStretchy?sXe(t.label):new or("mo",[Tw(t.label,t.mode)]),n=new or("mover",[ac(t.base,e),i]);return n.setAttribute("accent","true"),n},Q4r=new RegExp(["\\acute","\\grave","\\ddot","\\tilde","\\bar","\\breve","\\check","\\hat","\\vec","\\dot","\\mathring"].map(t=>"\\"+t).join("|"));jr({type:"accent",names:["\\acute","\\grave","\\ddot","\\tilde","\\bar","\\breve","\\check","\\hat","\\vec","\\dot","\\mathring","\\widecheck","\\widehat","\\widetilde","\\overrightarrow","\\overleftarrow","\\Overrightarrow","\\overleftrightarrow","\\overgroup","\\overlinesegment","\\overleftharpoon","\\overrightharpoon"],props:{numArgs:1},handler:(t,e)=>{var i=PRe(e[0]),n=!Q4r.test(t.funcName),r=!n||t.funcName==="\\widehat"||t.funcName==="\\widetilde"||t.funcName==="\\widecheck";return{type:"accent",mode:t.parser.mode,label:t.funcName,isStretchy:n,isShifty:r,base:i}},htmlBuilder:yZt,mathmlBuilder:zJi});jr({type:"accent",names:["\\'","\\`","\\^","\\~","\\=","\\u","\\.",'\\"',"\\c","\\r","\\H","\\v","\\textcircled"],props:{numArgs:1,allowedInText:!0,allowedInMath:!0,argTypes:["primitive"]},handler:(t,e)=>{var i=e[0],n=t.parser.mode;return n==="math"&&(t.parser.settings.reportNonstrict("mathVsTextAccents","LaTeX's accent "+t.funcName+" works only in text mode"),n="text"),{type:"accent",mode:n,label:t.funcName,isStretchy:!1,isShifty:!0,base:i}},htmlBuilder:yZt,mathmlBuilder:zJi});jr({type:"accentUnder",names:["\\underleftarrow","\\underrightarrow","\\underleftrightarrow","\\undergroup","\\underlinesegment","\\utilde"],props:{numArgs:1},handler:(t,e)=>{var{parser:i,funcName:n}=t,r=e[0];return{type:"accentUnder",mode:i.mode,label:n,base:r}},htmlBuilder:(t,e)=>{var i=Og(t.base,e),n=aXe(t,e),r=t.label==="\\utilde"?.12:0,o=jg({positionType:"top",positionData:i.height,children:[{type:"elem",elem:n,wrapperClasses:["svg-align"]},{type:"kern",size:r},{type:"elem",elem:i}]});return Un(["mord","accentunder"],[o],e)},mathmlBuilder:(t,e)=>{var i=sXe(t.label),n=new or("munder",[ac(t.base,e),i]);return n.setAttribute("accentunder","true"),n}});var vye=t=>{var e=new or("mpadded",t?[t]:[]);return e.setAttribute("width","+0.6em"),e.setAttribute("lspace","0.3em"),e};jr({type:"xArrow",names:["\\xleftarrow","\\xrightarrow","\\xLeftarrow","\\xRightarrow","\\xleftrightarrow","\\xLeftrightarrow","\\xhookleftarrow","\\xhookrightarrow","\\xmapsto","\\xrightharpoondown","\\xrightharpoonup","\\xleftharpoondown","\\xleftharpoonup","\\xrightleftharpoons","\\xleftrightharpoons","\\xlongequal","\\xtwoheadrightarrow","\\xtwoheadleftarrow","\\xtofrom","\\xrightleftarrows","\\xrightequilibrium","\\xleftequilibrium","\\\\cdrightarrow","\\\\cdleftarrow","\\\\cdlongequal"],props:{numArgs:1,numOptionalArgs:1},handler(t,e,i){var{parser:n,funcName:r}=t;return{type:"xArrow",mode:n.mode,label:r,body:e[0],below:i[0]}},htmlBuilder(t,e){var i=e.style,n=e.havingStyle(i.sup()),r=S6(Og(t.body,n,e),e),o=t.label.slice(0,2)==="\\x"?"x":"cd";r.classes.push(o+"-arrow-pad");var s;t.below&&(n=e.havingStyle(i.sub()),s=S6(Og(t.below,n,e),e),s.classes.push(o+"-arrow-pad"));var a=aXe(t,e),l=-e.fontMetrics().axisHeight+.5*a.height,g=-e.fontMetrics().axisHeight-.5*a.height-.111;(r.depth>.25||t.label==="\\xleftequilibrium")&&(g-=r.depth);var u;if(s){var c=-e.fontMetrics().axisHeight+s.height+.5*a.height+.111;u=jg({positionType:"individualShift",children:[{type:"elem",elem:r,shift:g},{type:"elem",elem:a,shift:l,wrapperClasses:["svg-align"]},{type:"elem",elem:s,shift:c}]})}else u=jg({positionType:"individualShift",children:[{type:"elem",elem:r,shift:g},{type:"elem",elem:a,shift:l,wrapperClasses:["svg-align"]}]});return Un(["mrel","x-arrow"],[u],e)},mathmlBuilder(t,e){var i=sXe(t.label);i.setAttribute("minsize",t.label.charAt(0)==="x"?"1.75em":"3.0em");var n;if(t.body){var r=vye(ac(t.body,e));if(t.below){var o=vye(ac(t.below,e));n=new or("munderover",[i,o,r])}else n=new or("mover",[i,r])}else if(t.below){var s=vye(ac(t.below,e));n=new or("munder",[i,s])}else n=vye(),n=new or("mover",[i,n]);return n}});

jr({type:"mclass",names:["\\mathord","\\mathbin","\\mathrel","\\mathopen","\\mathclose","\\mathpunct","\\mathinner"],props:{numArgs:1,primitive:!0},handler(t,e){var{parser:i,funcName:n}=t,r=e[0];return{type:"mclass",mode:i.mode,mclass:"m"+n.slice(5),body:xm(r),isCharacterBox:dY(r)}},htmlBuilder:KJi,mathmlBuilder:LJi});var uXe=t=>{var e=t.type==="ordgroup"&&t.body.length?t.body[0]:t;return e.type==="atom"&&(e.family==="bin"||e.family==="rel")?"m"+e.family:"mord"};jr({type:"mclass",names:["\\@binrel"],props:{numArgs:2},handler(t,e){var{parser:i}=t;return{type:"mclass",mode:i.mode,mclass:uXe(e[0]),body:xm(e[1]),isCharacterBox:dY(e[1])}}});jr({type:"mclass",names:["\\stackrel","\\overset","\\underset"],props:{numArgs:2},handler(t,e){var{parser:i,funcName:n}=t,r=e[1],o=e[0],s;n!=="\\stackrel"?s=uXe(r):s="mrel";var a={type:"op",mode:r.mode,limits:!0,alwaysHandleSupSub:!0,parentIsSupSub:!1,symbol:!1,suppressBaseShift:n!=="\\stackrel",body:xm(r)},l={type:"supsub",mode:o.mode,base:a,sup:n==="\\underset"?null:o,sub:n==="\\underset"?o:null};return{type:"mclass",mode:i.mode,mclass:s,body:[l],isCharacterBox:dY(l)}},htmlBuilder:KJi,mathmlBuilder:LJi});jr({type:"pmb",names:["\\pmb"],props:{numArgs:1,allowedInText:!0},handler(t,e){var{parser:i}=t;return{type:"pmb",mode:i.mode,mclass:uXe(e[0]),body:xm(e[0])}},htmlBuilder(t,e){var i=rC(t.body,e,!0),n=Un([t.mclass],i,e);return n.style.textShadow="0.02em 0.01em 0.04px",n},mathmlBuilder(t,e){var i=$w(t.body,e),n=new or("mstyle",i);return n.setAttribute("style","text-shadow: 0.02em 0.01em 0.04px"),n}});var $4r={">":"\\\\cdrightarrow","<":"\\\\cdleftarrow","=":"\\\\cdlongequal",A:"\\uparrow",V:"\\downarrow","|":"\\Vert",".":"no arrow"},R$t=()=>({type:"styling",body:[],mode:"math",style:"display",resetFont:!0}),k$t=t=>t.type==="textord"&&t.text==="@",q4r=(t,e)=>(t.type==="mathord"||t.type==="atom")&&t.text===e;

jr({type:"cdlabel",names:["\\\\cdleft","\\\\cdright"],props:{numArgs:1},handler(t,e){var{parser:i,funcName:n}=t;return{type:"cdlabel",mode:i.mode,side:n.slice(4),label:e[0]}},htmlBuilder(t,e){var i=e.havingStyle(e.style.sup()),n=S6(Og(t.label,i,e),e);return n.classes.push("cd-label-"+t.side),n.style.bottom=Ir(.8-n.depth),n.height=0,n.depth=0,n},mathmlBuilder(t,e){var i=new or("mrow",[ac(t.label,e)]);return i=new or("mpadded",[i]),i.setAttribute("width","0"),t.side==="left"&&i.setAttribute("lspace","-1width"),i.setAttribute("voffset","0.7em"),i=new or("mstyle",[i]),i.setAttribute("displaystyle","false"),i.setAttribute("scriptlevel","1"),i}});jr({type:"cdlabelparent",names:["\\\\cdparent"],props:{numArgs:1},handler(t,e){var{parser:i}=t;return{type:"cdlabelparent",mode:i.mode,fragment:e[0]}},htmlBuilder(t,e){var i=S6(Og(t.fragment,e),e);return i.classes.push("cd-vert-arrow"),i},mathmlBuilder(t,e){return new or("mrow",[ac(t.fragment,e)])}});jr({type:"textord",names:["\\@char"],props:{numArgs:1,allowedInText:!0},handler(t,e){for(var{parser:i}=t,n=Va(e[0],"ordgroup"),r=n.body,o="",s=0;s<r.length;s++){var a=Va(r[s],"textord");o+=a.text}var l=parseInt(o),g;if(isNaN(l))throw new es("\\@char has non-numeric argument "+o);if(l<0||l>=1114111)throw new es("\\@char with invalid code point "+o);return l<=65535?g=String.fromCharCode(l):(l-=65536,g=String.fromCharCode((l>>10)+55296,(l&1023)+56320)),{type:"textord",mode:i.mode,text:g}}});var EJi=(t,e)=>{var i=rC(t.body,e.withColor(t.color),!1);return hY(i)},JJi=(t,e)=>{var i=$w(t.body,e.withColor(t.color)),n=new or("mstyle",i);return n.setAttribute("mathcolor",t.color),n};jr({type:"color",names:["\\textcolor"],props:{numArgs:2,allowedInText:!0,argTypes:["color","original"]},handler(t,e){var{parser:i}=t,n=Va(e[0],"color-token").color,r=e[1];return{type:"color",mode:i.mode,color:n,body:xm(r)}},htmlBuilder:EJi,mathmlBuilder:JJi});jr({type:"color",names:["\\color"],props:{numArgs:1,allowedInText:!0,argTypes:["color"]},handler(t,e){var{parser:i,breakOnTokenText:n}=t,r=Va(e[0],"color-token").color;i.gullet.macros.set("\\current@color",r);var o=i.parseExpression(!0,n);return{type:"color",mode:i.mode,color:r,body:o}},htmlBuilder:EJi,mathmlBuilder:JJi});jr({type:"cr",names:["\\\\"],props:{numArgs:0,numOptionalArgs:0,allowedInText:!0},handler(t,e,i){var{parser:n}=t,r=n.gullet.future().text==="["?n.parseSizeGroup(!0):null,o=!n.settings.displayMode||!n.settings.useStrictBehavior("newLineInDisplayMode","In LaTeX, \\\\ or \\newline does nothing in display mode");return{type:"cr",mode:n.mode,newLine:o,size:r&&Va(r,"size").value}},htmlBuilder(t,e){var i=Un(["mspace"],[],e);return t.newLine&&(i.classes.push("newline"),t.size&&(i.style.marginTop=Ir(lI(t.size,e)))),i},mathmlBuilder(t,e){var i=new or("mspace");return t.newLine&&(i.setAttribute("linebreak","newline"),t.size&&i.setAttribute("height",Ir(lI(t.size,e)))),i}});var rgt={"\\global":"\\global","\\long":"\\\\globallong","\\\\globallong":"\\\\globallong","\\def":"\\gdef","\\gdef":"\\gdef","\\edef":"\\xdef","\\xdef":"\\xdef","\\let":"\\\\globallet","\\futurelet":"\\\\globalfuture"},_Ji=t=>{var e=t.text;if(/^(?:[\\{}$&#^_]|EOF)$/.test(e))throw new es("Expected a control sequence",t);return e},iEr=t=>{var e=t.gullet.popToken();return e.text==="="&&(e=t.gullet.popToken(),e.text===" "&&(e=t.gullet.popToken())),e},jJi=(t,e,i,n)=>{var r=t.gullet.macros.get(i.text);r==null&&(i.noexpand=!0,r={tokens:[i],numArgs:0,unexpandable:!t.gullet.isExpandable(i.text)}),t.gullet.macros.set(e,r,n)};jr({type:"internal",names:["\\global","\\long","\\\\globallong"],props:{numArgs:0,allowedInText:!0},handler(t){var{parser:e,funcName:i}=t;e.consumeSpaces();var n=e.fetch();if(rgt[n.text])return(i==="\\global"||i==="\\\\globallong")&&(n.text=rgt[n.text]),Va(e.parseFunction(),"internal");throw new es("Invalid token after macro prefix",n)}});jr({type:"internal",names:["\\def","\\gdef","\\edef","\\xdef"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(t){var{parser:e,funcName:i}=t,n=e.gullet.popToken(),r=n.text;if(/^(?:[\\{}$&#^_]|EOF)$/.test(r))throw new es("Expected a control sequence",n);for(var o=0,s,a=[[]];e.gullet.future().text!=="{";)if(n=e.gullet.popToken(),n.text==="#"){if(e.gullet.future().text==="{"){s=e.gullet.future(),a[o].push("{");break}if(n=e.gullet.popToken(),!/^[1-9]$/.test(n.text))throw new es('Invalid argument number "'+n.text+'"');if(parseInt(n.text)!==o+1)throw new es('Argument number "'+n.text+'" out of order');o++,a.push([])}else{if(n.text==="EOF")throw new es("Expected a macro definition");a[o].push(n.text)}var{tokens:l}=e.gullet.consumeArg();return s&&l.unshift(s),(i==="\\edef"||i==="\\xdef")&&(l=e.gullet.expandTokens(l),l.reverse()),e.gullet.macros.set(r,{tokens:l,numArgs:o,delimiters:a},i===rgt[i]),{type:"internal",mode:e.mode}}});jr({type:"internal",names:["\\let","\\\\globallet"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(t){var{parser:e,funcName:i}=t,n=_Ji(e.gullet.popToken());e.gullet.consumeSpaces();var r=iEr(e);return jJi(e,n,r,i==="\\\\globallet"),{type:"internal",mode:e.mode}}});jr({type:"internal",names:["\\futurelet","\\\\globalfuture"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(t){var{parser:e,funcName:i}=t,n=_Ji(e.gullet.popToken()),r=e.gullet.popToken(),o=e.gullet.popToken();return jJi(e,n,o,i==="\\\\globalfuture"),e.gullet.pushToken(o),e.gullet.pushToken(r),{type:"internal",mode:e.mode}}});var pre=function(e,i,n){var r=hp.math[e]&&hp.math[e].replace,o=pZt(r||e,i,n);if(!o)throw new Error("Unsupported symbol "+e+" and font size "+i+".");return o},vZt=function(e,i,n,r){var o=n.havingBaseStyle(i),s=Un(r.concat(o.sizingClasses(n)),[e],n),a=o.sizeMultiplier/n.sizeMultiplier;return s.height*=a,s.depth*=a,s.maxFontSize=o.sizeMultiplier,s},OJi=function(e,i,n){var r=i.havingBaseStyle(n),o=(1-i.sizeMultiplier/r.sizeMultiplier)*i.fontMetrics().axisHeight;e.classes.push("delimcenter"),e.style.top=Ir(o),e.height-=o,e.depth+=o},nEr=function(e,i,n,r,o,s){var a=_0(e,"Main-Regular",o,r),l=vZt(a,i,r,s);return OJi(l,r,i),l},rEr=function(e,i,n,r){return _0(e,"Size"+i+"-Regular",n,r)},PJi=function(e,i,n,r,o,s){var a=rEr(e,i,o,r),l=vZt(Un(["delimsizing","size"+i],[a],r),ha.TEXT,r,s);return n&&OJi(l,r,ha.TEXT),l},u7e=function(e,i,n){var r;i==="Size1-Regular"?r="delim-size1":r="delim-size4";var o=Un(["delimsizinginner",r],[Un([],[_0(e,i,n)])]);return{type:"elem",elem:o}},c7e=function(e,i,n){var r=fR["Size4-Regular"][e.charCodeAt(0)]?fR["Size4-Regular"][e.charCodeAt(0)][4]:fR["Size1-Regular"][e.charCodeAt(0)][4],o=new O4("inner",b4r(e,Math.round(1e3*i))),s=new GD([o],{width:Ir(r),height:Ir(i),style:"width:"+Ir(r),viewBox:"0 0 "+1e3*r+" "+Math.round(1e3*i),preserveAspectRatio:"xMinYMin"}),a=xD([],[s],n);return a.height=i,a.style.height=Ir(i),a.style.width=Ir(r),{type:"elem",elem:a}},ogt=.008,Zye={type:"kern",size:-1*ogt},oEr=new Set(["|","\\lvert","\\rvert","\\vert"]),sEr=new Set(["\\|","\\lVert","\\rVert","\\Vert"]),UJi=function(e,i,n,r,o,s){var a,l,g,u,c="",d=0;a=g=u=e,l=null;var I="Size1-Regular";e==="\\uparrow"?g=u="⏐":e==="\\Uparrow"?g=u="‖":e==="\\downarrow"?a=g="⏐":e==="\\Downarrow"?a=g="‖":e==="\\updownarrow"?(a="\\uparrow",g="⏐",u="\\downarrow"):e==="\\Updownarrow"?(a="\\Uparrow",g="‖",u="\\Downarrow"):oEr.has(e)?(g="∣",c="vert",d=333):sEr.has(e)?(g="∥",c="doublevert",d=556):e==="["||e==="\\lbrack"?(a="⎡",g="⎢",u="⎣",I="Size4-Regular",c="lbrack",d=667):e==="]"||e==="\\rbrack"?(a="⎤",g="⎥",u="⎦",I="Size4-Regular",c="rbrack",d=667):e==="\\lfloor"||e==="⌊"?(g=a="⎢",u="⎣",I="Size4-Regular",c="lfloor",d=667):e==="\\lceil"||e==="⌈"?(a="⎡",g=u="⎢",I="Size4-Regular",c="lceil",d=667):e==="\\rfloor"||e==="⌋"?(g=a="⎥",u="⎦",I="Size4-Regular",c="rfloor",d=667):e==="\\rceil"||e==="⌉"?(a="⎤",g=u="⎥",I="Size4-Regular",c="rceil",d=667):e==="("||e==="\\lparen"?(a="⎛",g="⎜",u="⎝",I="Size4-Regular",c="lparen",d=875):e===")"||e==="\\rparen"?(a="⎞",g="⎟",u="⎠",I="Size4-Regular",c="rparen",d=875):e==="\\{"||e==="\\lbrace"?(a="⎧",l="⎨",u="⎩",g="⎪",I="Size4-Regular"):e==="\\}"||e==="\\rbrace"?(a="⎫",l="⎬",u="⎭",g="⎪",I="Size4-Regular"):e==="\\lgroup"||e==="⟮"?(a="⎧",u="⎩",g="⎪",I="Size4-Regular"):e==="\\rgroup"||e==="⟯"?(a="⎫",u="⎭",g="⎪",I="Size4-Regular"):e==="\\lmoustache"||e==="⎰"?(a="⎧",u="⎭",g="⎪",I="Size4-Regular"):(e==="\\rmoustache"||e==="⎱")&&(a="⎫",u="⎩",g="⎪",I="Size4-Regular");var h=pre(a,I,o),m=h.height+h.depth,p=pre(g,I,o),f=p.height+p.depth,C=pre(u,I,o),A=C.height+C.depth,b=0,v=1;if(l!==null){var G=pre(l,I,o);b=G.height+G.depth,v=2}var w=m+A+b,x=Math.max(0,Math.ceil((i-w)/(v*f))),N=w+x*v*f,S=r.fontMetrics().axisHeight;n&&(S*=r.sizeMultiplier);var M=N/2-S,R=[];if(c.length>0){var Y=N-m-A,k=Math.round(N*1e3),X=y4r(c,Math.round(Y*1e3)),T=new O4(c,X),V=Ir(d/1e3),K=Ir(k/1e3),J=new GD([T],{width:V,height:K,viewBox:"0 0 "+d+" "+k}),q=xD([],[J],r);q.height=k/1e3,q.style.width=V,q.style.height=K,R.push({type:"elem",elem:q})}else{if(R.push(u7e(u,I,o)),R.push(Zye),l===null){var P=N-m-A+2*ogt;R.push(c7e(g,P,r))}else{var L=(N-m-A-b)/2+2*ogt;R.push(c7e(g,L,r)),R.push(Zye),R.push(u7e(l,I,o)),R.push(Zye),R.push(c7e(g,L,r))}R.push(Zye),R.push(u7e(a,I,o))}var j=r.havingBaseStyle(ha.TEXT),O=jg({positionType:"bottom",positionData:M,children:R});return vZt(Un(["delimsizing","mult"],[O],j),ha.TEXT,r,s)},d7e=80,I7e=.08,h7e=function(e,i,n,r,o){var s=A4r(e,r,n),a=new O4(e,s),l=new GD([a],{width:"400em",height:Ir(i),viewBox:"0 0 400000 "+n,preserveAspectRatio:"xMinYMin slice"});return xD(["hide-tail"],[l],o)},aEr=function(e,i){var n=i.havingBaseSizing(),r=t_i("\\surd",e*n.sizeMultiplier,e_i,n),o=n.sizeMultiplier,s=Math.max(0,i.minRuleThickness-i.fontMetrics().sqrtRuleThickness),a,l,g,u,c;return r.type==="small"?(u=1e3+1e3*s+d7e,e<1?o=1:e<1.4&&(o=.7),l=(1+s+I7e)/o,g=(1+s)/o,a=h7e("sqrtMain",l,u,s,i),a.style.minWidth="0.853em",c=.833/o):r.type==="large"?(u=(1e3+d7e)*Wae[r.size],g=(Wae[r.size]+s)/o,l=(Wae[r.size]+s+I7e)/o,a=h7e("sqrtSize"+r.size,l,u,s,i),a.style.minWidth="1.02em",c=1/o):(l=e+s+I7e,g=e+s,u=Math.floor(1e3*e+s)+d7e,a=h7e("sqrtTall",l,u,s,i),a.style.minWidth="0.742em",c=1.056),a.height=g,a.style.height=Ir(l),{span:a,advanceWidth:c,ruleWidth:(i.fontMetrics().sqrtRuleThickness+s)*o}},QJi=new Set(["(","\\lparen",")","\\rparen","[","\\lbrack","]","\\rbrack","\\{","\\lbrace","\\}","\\rbrace","\\lfloor","\\rfloor","⌊","⌋","\\lceil","\\rceil","⌈","⌉","\\surd"]),lEr=new Set(["\\uparrow","\\downarrow","\\updownarrow","\\Uparrow","\\Downarrow","\\Updownarrow","|","\\|","\\vert","\\Vert","\\lvert","\\rvert","\\lVert","\\rVert","\\lgroup","\\rgroup","⟮","⟯","\\lmoustache","\\rmoustache","⎰","⎱"]),$Ji=new Set(["<",">","\\langle","\\rangle","/","\\backslash","\\lt","\\gt"]),Wae=[0,1.2,1.8,2.4,3],qJi=function(e,i,n,r,o){if(e==="<"||e==="\\lt"||e==="⟨"?e="\\langle":(e===">"||e==="\\gt"||e==="⟩")&&(e="\\rangle"),QJi.has(e)||$Ji.has(e))return PJi(e,i,!1,n,r,o);if(lEr.has(e))return UJi(e,Wae[i],!1,n,r,o);throw new es("Illegal delimiter: '"+e+"'")},gEr=[{type:"small",style:ha.SCRIPTSCRIPT},{type:"small",style:ha.SCRIPT},{type:"small",style:ha.TEXT},{type:"large",size:1},{type:"large",size:2},{type:"large",size:3},{type:"large",size:4}],uEr=[{type:"small",style:ha.SCRIPTSCRIPT},{type:"small",style:ha.SCRIPT},{type:"small",style:ha.TEXT},{type:"stack"}],e_i=[{type:"small",style:ha.SCRIPTSCRIPT},{type:"small",style:ha.SCRIPT},{type:"small",style:ha.TEXT},{type:"large",size:1},{type:"large",size:2},{type:"large",size:3},{type:"large",size:4},{type:"stack"}],cEr=function(e){if(e.type==="small")return"Main-Regular";if(e.type==="large")return"Size"+e.size+"-Regular";if(e.type==="stack")return"Size4-Regular";var i=e.type;throw new Error("Add support for delim type '"+i+"' here.")},t_i=function(e,i,n,r){for(var o=Math.min(2,3-r.style.size),s=o;s<n.length;s++){var a=n[s];if(a.type==="stack")break;var l=pre(e,cEr(a),"math"),g=l.height+l.depth;if(a.type==="small"){var u=r.havingBaseStyle(a.style);g*=u.sizeMultiplier}if(g>i)return a}return n[n.length-1]},sgt=function(e,i,n,r,o,s){e==="<"||e==="\\lt"||e==="⟨"?e="\\langle":(e===">"||e==="\\gt"||e==="⟩")&&(e="\\rangle");var a;$Ji.has(e)?a=gEr:QJi.has(e)?a=e_i:a=uEr;var l=t_i(e,i,a,r);return l.type==="small"?nEr(e,l.style,n,r,o,s):l.type==="large"?PJi(e,l.size,n,r,o,s):UJi(e,i,n,r,o,s)},m7e=function(e,i,n,r,o,s){var a=r.fontMetrics().axisHeight*r.sizeMultiplier,l=901,g=5/r.fontMetrics().ptPerEm,u=Math.max(i-a,n+a),c=Math.max(u/500*l,2*u-g);return sgt(e,c,!0,r,o,s)},Y$t={"\\bigl":{mclass:"mopen",size:1},"\\Bigl":{mclass:"mopen",size:2},"\\biggl":{mclass:"mopen",size:3},"\\Biggl":{mclass:"mopen",size:4},"\\bigr":{mclass:"mclose",size:1},"\\Bigr":{mclass:"mclose",size:2},"\\biggr":{mclass:"mclose",size:3},"\\Biggr":{mclass:"mclose",size:4},"\\bigm":{mclass:"mrel",size:1},"\\Bigm":{mclass:"mrel",size:2},"\\biggm":{mclass:"mrel",size:3},"\\Biggm":{mclass:"mrel",size:4},"\\big":{mclass:"mord",size:1},"\\Big":{mclass:"mord",size:2},"\\bigg":{mclass:"mord",size:3},"\\Bigg":{mclass:"mord",size:4}},dEr=new Set(["(","\\lparen",")","\\rparen","[","\\lbrack","]","\\rbrack","\\{","\\lbrace","\\}","\\rbrace","\\lfloor","\\rfloor","⌊","⌋","\\lceil","\\rceil","⌈","⌉","<",">","\\langle","⟨","\\rangle","⟩","\\lt","\\gt","\\lvert","\\rvert","\\lVert","\\rVert","\\lgroup","\\rgroup","⟮","⟯","\\lmoustache","\\rmoustache","⎰","⎱","/","\\backslash","|","\\vert","\\|","\\Vert","\\uparrow","\\Uparrow","\\downarrow","\\Downarrow","\\updownarrow","\\Updownarrow","."]);

jr({type:"delimsizing",names:["\\bigl","\\Bigl","\\biggl","\\Biggl","\\bigr","\\Bigr","\\biggr","\\Biggr","\\bigm","\\Bigm","\\biggm","\\Biggm","\\big","\\Big","\\bigg","\\Bigg"],props:{numArgs:1,argTypes:["primitive"]},handler:(t,e)=>{var i=cXe(e[0],t);return{type:"delimsizing",mode:t.parser.mode,size:Y$t[t.funcName].size,mclass:Y$t[t.funcName].mclass,delim:i.text}},htmlBuilder:(t,e)=>t.delim==="."?Un([t.mclass]):qJi(t.delim,t.size,e,t.mode,[t.mclass]),mathmlBuilder:t=>{var e=[];t.delim!=="."&&e.push(Tw(t.delim,t.mode));var i=new or("mo",e);t.mclass==="mopen"||t.mclass==="mclose"?i.setAttribute("fence","true"):i.setAttribute("fence","false"),i.setAttribute("stretchy","true");var n=Ir(Wae[t.size]);return i.setAttribute("minsize",n),i.setAttribute("maxsize",n),i}});
jr({type:"leftright-right",names:["\\right"],props:{numArgs:1,primitive:!0},handler:(t,e)=>{var i=t.parser.gullet.macros.get("\\current@color");if(i&&typeof i!="string")throw new es("\\current@color set to non-string in \\right");return{type:"leftright-right",mode:t.parser.mode,delim:cXe(e[0],t).text,color:i}}});jr({type:"leftright",names:["\\left"],props:{numArgs:1,primitive:!0},handler:(t,e)=>{var i=cXe(e[0],t),n=t.parser;++n.leftrightDepth;var r=n.parseExpression(!1);--n.leftrightDepth,n.expect("\\right",!1);var o=Va(n.parseFunction(),"leftright-right");return{type:"leftright",mode:n.mode,body:r,left:i.text,right:o.delim,rightColor:o.color}},htmlBuilder:(t,e)=>{F$t(t);for(var i=rC(t.body,e,!0,["mopen","mclose"]),n=0,r=0,o=!1,s=0;s<i.length;s++){var a=i[s];V$t(a)?o=!0:(n=Math.max(i[s].height,n),r=Math.max(i[s].depth,r))}n*=e.sizeMultiplier,r*=e.sizeMultiplier;var l;if(t.left==="."?l=Vde(e,["mopen"]):l=m7e(t.left,n,r,e,t.mode,["mopen"]),i.unshift(l),o)for(var g=1;g<i.length;g++){var u=i[g];if(V$t(u)){var c=u.isMiddle;i[g]=m7e(c.delim,n,r,c.options,t.mode,[])}}var d;if(t.right===".")d=Vde(e,["mclose"]);else{var I=t.rightColor?e.withColor(t.rightColor):e;d=m7e(t.right,n,r,I,t.mode,["mclose"])}return i.push(d),Un(["minner"],i,e)},mathmlBuilder:(t,e)=>{F$t(t);var i=$w(t.body,e);if(t.left!=="."){var n=new or("mo",[Tw(t.left,t.mode)]);n.setAttribute("fence","true"),i.unshift(n)}if(t.right!=="."){var r=new or("mo",[Tw(t.right,t.mode)]);r.setAttribute("fence","true"),t.rightColor&&r.setAttribute("mathcolor",t.rightColor),i.push(r)}return AZt(i)}});jr({type:"middle",names:["\\middle"],props:{numArgs:1,primitive:!0},handler:(t,e)=>{var i=cXe(e[0],t);if(!t.parser.leftrightDepth)throw new es("\\middle without preceding \\left",i);return{type:"middle",mode:t.parser.mode,delim:i.text}},htmlBuilder:(t,e)=>{var i;return t.delim==="."?i=Vde(e,[]):(i=qJi(t.delim,1,e,t.mode,[]),i.isMiddle={delim:t.delim,options:e}),i},mathmlBuilder:(t,e)=>{var i=t.delim==="\\vert"||t.delim==="|"?Tw("|","text"):Tw(t.delim,t.mode),n=new or("mo",[i]);return n.setAttribute("fence","true"),n.setAttribute("lspace","0.05em"),n.setAttribute("rspace","0.05em"),n}});var dXe=(t,e)=>{var i=S6(Og(t.body,e),e),n=t.label.slice(1),r=e.sizeMultiplier,o,s,a=dY(t.body);if(n==="sout")o=Un(["stretchy","sout"]),o.height=e.fontMetrics().defaultRuleThickness/r,s=-.5*e.fontMetrics().xHeight;else if(n==="phase"){var l=lI({number:.6,unit:"pt"},e),g=lI({number:.35,unit:"ex"},e),u=e.havingBaseSizing();r=r/u.sizeMultiplier;var c=i.height+i.depth+l+g;i.style.paddingLeft=Ir(c/2+l);var d=Math.floor(1e3*c*r),I=f4r(d),h=new GD([new O4("phase",I)],{width:"400em",height:Ir(d/1e3),viewBox:"0 0 400000 "+d,preserveAspectRatio:"xMinYMin slice"});o=xD(["hide-tail"],[h],e),o.style.height=Ir(c),s=i.depth+l+g}else{/cancel/.test(n)?a||i.classes.push("cancel-pad"):n==="angl"?i.classes.push("anglpad"):i.classes.push("boxpad");var m,p,f=0;/box/.test(n)?(f=Math.max(e.fontMetrics().fboxrule,e.minRuleThickness),m=e.fontMetrics().fboxsep+(n==="colorbox"?0:f),p=m):n==="angl"?(f=Math.max(e.fontMetrics().defaultRuleThickness,e.minRuleThickness),m=4*f,p=Math.max(0,.25-i.depth)):(m=a?.2:0,p=m),o=P4r(i,n,m,p,e),/fbox|boxed|fcolorbox/.test(n)?(o.style.borderStyle="solid",o.style.borderWidth=Ir(f)):n==="angl"&&f!==.049&&(o.style.borderTopWidth=Ir(f),o.style.borderRightWidth=Ir(f)),s=i.depth+p,t.backgroundColor&&(o.style.backgroundColor=t.backgroundColor,t.borderColor&&(o.style.borderColor=t.borderColor))}var C;if(t.backgroundColor)C=jg({positionType:"individualShift",children:[{type:"elem",elem:o,shift:s},{type:"elem",elem:i,shift:0}]});else{var A=/cancel|phase/.test(n)?["svg-align"]:[];C=jg({positionType:"individualShift",children:[{type:"elem",elem:i,shift:0},{type:"elem",elem:o,shift:s,wrapperClasses:A}]})}return/cancel/.test(n)&&(C.height=i.height,C.depth=i.depth),/cancel/.test(n)&&!a?Un(["mord","cancel-lap"],[C],e):Un(["mord"],[C],e)},IXe=(t,e)=>{var i,n=new or(t.label.includes("colorbox")?"mpadded":"menclose",[ac(t.body,e)]);switch(t.label){case"\\cancel":n.setAttribute("notation","updiagonalstrike");break;case"\\bcancel":n.setAttribute("notation","downdiagonalstrike");break;case"\\phase":n.setAttribute("notation","phasorangle");break;case"\\sout":n.setAttribute("notation","horizontalstrike");break;case"\\fbox":n.setAttribute("notation","box");break;case"\\angl":n.setAttribute("notation","actuarial");break;case"\\fcolorbox":case"\\colorbox":if(i=e.fontMetrics().fboxsep*e.fontMetrics().ptPerEm,n.setAttribute("width","+"+2*i+"pt"),n.setAttribute("height","+"+2*i+"pt"),n.setAttribute("lspace",i+"pt"),n.setAttribute("voffset",i+"pt"),t.label==="\\fcolorbox"){var r=Math.max(e.fontMetrics().fboxrule,e.minRuleThickness);n.setAttribute("style","border: "+Ir(r)+" solid "+t.borderColor)}break;case"\\xcancel":n.setAttribute("notation","updiagonalstrike downdiagonalstrike");break}return t.backgroundColor&&n.setAttribute("mathbackground",t.backgroundColor),n};jr({type:"enclose",names:["\\colorbox"],props:{numArgs:2,allowedInText:!0,argTypes:["color","hbox"]},handler(t,e,i){var{parser:n,funcName:r}=t,o=Va(e[0],"color-token").color,s=e[1];return{type:"enclose",mode:n.mode,label:r,backgroundColor:o,body:s}},htmlBuilder:dXe,mathmlBuilder:IXe});jr({type:"enclose",names:["\\fcolorbox"],props:{numArgs:3,allowedInText:!0,argTypes:["color","color","hbox"]},handler(t,e,i){var{parser:n,funcName:r}=t,o=Va(e[0],"color-token").color,s=Va(e[1],"color-token").color,a=e[2];return{type:"enclose",mode:n.mode,label:r,backgroundColor:s,borderColor:o,body:a}},htmlBuilder:dXe,mathmlBuilder:IXe});jr({type:"enclose",names:["\\fbox"],props:{numArgs:1,argTypes:["hbox"],allowedInText:!0},handler(t,e){var{parser:i}=t;return{type:"enclose",mode:i.mode,label:"\\fbox",body:e[0]}}});jr({type:"enclose",names:["\\cancel","\\bcancel","\\xcancel","\\phase"],props:{numArgs:1},handler(t,e){var{parser:i,funcName:n}=t,r=e[0];return{type:"enclose",mode:i.mode,label:n,body:r}},htmlBuilder:dXe,mathmlBuilder:IXe});jr({type:"enclose",names:["\\sout"],props:{numArgs:1,allowedInText:!0},handler(t,e){var{parser:i,funcName:n}=t;i.mode==="math"&&i.settings.reportNonstrict("mathVsSout","LaTeX's \\sout works only in text mode");var r=e[0];return{type:"enclose",mode:i.mode,label:n,body:r}},htmlBuilder:dXe,mathmlBuilder:IXe});jr({type:"enclose",names:["\\angl"],props:{numArgs:1,argTypes:["hbox"],allowedInText:!1},handler(t,e){var{parser:i}=t;return{type:"enclose",mode:i.mode,label:"\\angl",body:e[0]}}});var i_i={};
var IEr={};
class ZZt{constructor(e,i,n){this.lexer=void 0,this.start=void 0,this.end=void 0,this.lexer=e,this.start=i,this.end=n}static range(e,i){return i?!e||!e.loc||!i.loc||e.loc.lexer!==i.loc.lexer?null:new ZZt(e.loc.lexer,e.loc.start,i.loc.end):e&&e.loc}}class wZt{constructor(e,i){this.text=void 0,this.loc=void 0,this.noexpand=void 0,this.treatAsRelax=void 0,this.text=e,this.loc=i}range(e,i){return new wZt(i,ZZt.range(this,e))}}
var hXe=t=>{var e=t.parser.settings;if(!e.displayMode)throw new es("{"+t.envName+"} can be used only in display mode.")},hEr=new Set(["gather","gather*"]);


var nW=function(e,i){var n,r,o=e.body.length,s=e.hLinesBeforeRow,a=0,l=new Array(o),g=[],u=Math.max(i.fontMetrics().arrayRuleWidth,i.minRuleThickness),c=1/i.fontMetrics().ptPerEm,d=5*c;if(e.colSeparationType&&e.colSeparationType==="small"){var I=i.havingStyle(ha.SCRIPT).sizeMultiplier;d=.2778*(I/i.sizeMultiplier)}var h=e.colSeparationType==="CD"?lI({number:3,unit:"ex"},i):12*c,m=3*c,p=e.arraystretch*h,f=.7*p,C=.3*p,A=0;function b(xt){for(var Ft=0;Ft<xt.length;++Ft)Ft>0&&(A+=.25),g.push({pos:A,isDashed:xt[Ft]})}for(b(s[0]),n=0;n<e.body.length;++n){var v=e.body[n],G=f,w=C;a<v.length&&(a=v.length);var x={cells:new Array(v.length),height:0,depth:0,pos:0};for(r=0;r<v.length;++r){var N=Og(v[r],i);w<N.depth&&(w=N.depth),G<N.height&&(G=N.height),x.cells[r]=N}var S=e.rowGaps[n],M=0;S&&(M=lI(S,i),M>0&&(M+=C,w<M&&(w=M),M=0)),e.addJot&&n<e.body.length-1&&(w+=m),x.height=G,x.depth=w,A+=G,x.pos=A,A+=w+M,l[n]=x,b(s[n+1])}var R=A/2+i.fontMetrics().axisHeight,Y=e.cols||[],k=[],X,T,V=[];if(e.tags&&e.tags.some(xt=>xt))for(n=0;n<o;++n){var K=l[n],J=K.pos-R,q=e.tags[n],P=void 0;q===!0?P=Un(["eqn-num"],[],i):q===!1?P=Un([],[],i):P=Un([],rC(q,i,!0),i),P.depth=K.depth,P.height=K.height,V.push({type:"elem",elem:P,shift:J})}for(r=0,T=0;r<a||T<Y.length;++r,++T){for(var L,j=Y[T],O=!0;((Q=j)==null?void 0:Q.type)==="separator";){var Q;if(O||(X=Un(["arraycolsep"],[]),X.style.width=Ir(i.fontMetrics().doubleRuleSep),k.push(X)),j.separator==="|"||j.separator===":"){var H=j.separator==="|"?"solid":"dashed",_=Un(["vertical-separator"],[],i);_.style.height=Ir(A),_.style.borderRightWidth=Ir(u),_.style.borderRightStyle=H,_.style.margin="0 "+Ir(-u/2);var $=A-R;$&&(_.style.verticalAlign=Ir(-$)),k.push(_)}else throw new es("Invalid separator type: "+j.separator);T++,j=Y[T],O=!1}if(!(r>=a)){var te=void 0;if(r>0||e.hskipBeforeAndAfter){var ee,oe;te=(ee=(oe=j)==null?void 0:oe.pregap)!=null?ee:d,te!==0&&(X=Un(["arraycolsep"],[]),X.style.width=Ir(te),k.push(X))}var se=[];for(n=0;n<o;++n){var ce=l[n],de=ce.cells[r];if(de){var Ie=ce.pos-R;de.depth=ce.depth,de.height=ce.height,se.push({type:"elem",elem:de,shift:Ie})}}var Ce=jg({positionType:"individualShift",children:se}),we=Un(["col-align-"+(((L=j)==null?void 0:L.align)||"c")],[Ce]);if(k.push(we),r<a-1||e.hskipBeforeAndAfter){var xe,Fe;te=(xe=(Fe=j)==null?void 0:Fe.postgap)!=null?xe:d,te!==0&&(X=Un(["arraycolsep"],[]),X.style.width=Ir(te),k.push(X))}}}var Je=Un(["mtable"],k);if(g.length>0){for(var tt=B6("hline",i,u),$e=B6("hdashline",i,u),ut=[{type:"elem",elem:Je,shift:0}];g.length>0;){var ve=g.pop(),je=ve.pos-R;ve.isDashed?ut.push({type:"elem",elem:$e,shift:je}):ut.push({type:"elem",elem:tt,shift:je})}Je=jg({positionType:"individualShift",children:ut})}if(V.length===0)return Un(["mord"],[Je],i);var qe=jg({positionType:"individualShift",children:V}),ht=Un(["tag"],[qe],i);return hY([Je,ht])},mEr={c:"center ",l:"left ",r:"right "},rW=function(e,i){for(var n=[],r=new or("mtd",[],["mtr-glue"]),o=new or("mtd",[],["mml-eqn-num"]),s=0;s<e.body.length;s++){for(var a=e.body[s],l=[],g=0;g<a.length;g++)l.push(new or("mtd",[ac(a[g],i)]));e.tags&&e.tags[s]&&(l.unshift(r),l.push(r),e.leqno?l.unshift(o):l.push(o)),n.push(new or("mtr",l))}var u=new or("mtable",n),c=e.arraystretch===.5?.1:.16+e.arraystretch-1+(e.addJot?.09:0);u.setAttribute("rowspacing",Ir(c));var d="",I="";if(e.cols&&e.cols.length>0){var h=e.cols,m="",p=!1,f=0,C=h.length;h[0].type==="separator"&&(d+="top ",f=1),h[h.length-1].type==="separator"&&(d+="bottom ",C-=1);for(var A=f;A<C;A++){var b=h[A];b.type==="align"?(I+=mEr[b.align],p&&(m+="none "),p=!0):b.type==="separator"&&p&&(m+=b.separator==="|"?"solid ":"dashed ",p=!1)}u.setAttribute("columnalign",I.trim()),/[sd]/.test(m)&&u.setAttribute("columnlines",m.trim())}if(e.colSeparationType==="align"){for(var v=e.cols||[],G="",w=1;w<v.length;w++)G+=w%2?"0em ":"1em ";u.setAttribute("columnspacing",G.trim())}else e.colSeparationType==="alignat"||e.colSeparationType==="gather"?u.setAttribute("columnspacing","0em"):e.colSeparationType==="small"?u.setAttribute("columnspacing","0.2778em"):e.colSeparationType==="CD"?u.setAttribute("columnspacing","0.5em"):u.setAttribute("columnspacing","1em");var x="",N=e.hLinesBeforeRow;d+=N[0].length>0?"left ":"",d+=N[N.length-1].length>0?"right ":"";for(var S=1;S<N.length-1;S++)x+=N[S].length===0?"none ":N[S][0]?"dashed ":"solid ";return/[sd]/.test(x)&&u.setAttribute("rowlines",x.trim()),d!==""&&(u=new or("menclose",[u]),u.setAttribute("notation",d.trim())),e.arraystretch&&e.arraystretch<1&&(u=new or("mstyle",[u]),u.setAttribute("scriptlevel","1")),u},n_i=function(e,i){e.envName.includes("ed")||hXe(e);var n=[],r=e.envName.includes("at")?"alignat":"align",o=e.envName==="split",s=IX(e.parser,{cols:n,addJot:!0,autoTag:o?void 0:GZt(e.envName),emptySingleRow:!0,colSeparationType:r,maxNumCols:o?2:void 0,leqno:e.parser.settings.leqno},"display"),a=0,l=0,g={type:"ordgroup",mode:e.mode,body:[]};if(i[0]&&i[0].type==="ordgroup"){for(var u="",c=0;c<i[0].body.length;c++){var d=Va(i[0].body[c],"textord");u+=d.text}a=Number(u),l=a*2}var I=!l;s.body.forEach(function(f){for(var C=1;C<f.length;C+=2){var A=Va(f[C],"styling"),b=Va(A.body[0],"ordgroup");b.body.unshift(g)}if(I)l<f.length&&(l=f.length);else{var v=f.length/2;if(a<v)throw new es("Too many math in a row: "+("expected "+a+", but got "+v),f[0])}});for(var h=0;h<l;++h){var m="r",p=0;h%2===1?m="l":h>0&&I&&(p=1),n[h]={type:"align",align:m,pregap:p,postgap:0}}return s.colSeparationType=I?"align":"alignat",s};iW({type:"array",names:["array","darray"],props:{numArgs:1},handler(t,e){var i=gXe(e[0]),n=i?[e[0]]:Va(e[0],"ordgroup").body,r=n.map(function(s){var a=lXe(s),l=a.text;if("lcr".includes(l))return{type:"align",align:l};if(l==="|")return{type:"separator",separator:"|"};if(l===":")return{type:"separator",separator:":"};throw new es("Unknown column alignment: "+l,s)}),o={cols:r,hskipBeforeAndAfter:!0,maxNumCols:r.length};return IX(t.parser,o,xZt(t.envName))},htmlBuilder:nW,mathmlBuilder:rW});iW({type:"array",names:["matrix","pmatrix","bmatrix","Bmatrix","vmatrix","Vmatrix","matrix*","pmatrix*","bmatrix*","Bmatrix*","vmatrix*","Vmatrix*"],props:{numArgs:0},handler(t){var e={matrix:null,pmatrix:["(",")"],bmatrix:["[","]"],Bmatrix:["\\{","\\}"],vmatrix:["|","|"],Vmatrix:["\\Vert","\\Vert"]}[t.envName.replace("*","")],i="c",n={hskipBeforeAndAfter:!1,cols:[{type:"align",align:i}]};if(t.envName.charAt(t.envName.length-1)==="*"){var r=t.parser;if(r.consumeSpaces(),r.fetch().text==="["){if(r.consume(),r.consumeSpaces(),i=r.fetch().text,!"lcr".includes(i))throw new es("Expected l or c or r",r.nextToken);r.consume(),r.consumeSpaces(),r.expect("]"),r.consume(),n.cols=[{type:"align",align:i}]}}var o=IX(t.parser,n,xZt(t.envName)),s=Math.max(0,...o.body.map(a=>a.length));return o.cols=new Array(s).fill({type:"align",align:i}),e?{type:"leftright",mode:t.mode,body:[o],left:e[0],right:e[1],rightColor:void 0}:o},htmlBuilder:nW,mathmlBuilder:rW});iW({type:"array",names:["smallmatrix"],props:{numArgs:0},handler(t){var e={arraystretch:.5},i=IX(t.parser,e,"script");return i.colSeparationType="small",i},htmlBuilder:nW,mathmlBuilder:rW});iW({type:"array",names:["subarray"],props:{numArgs:1},handler(t,e){var i=gXe(e[0]),n=i?[e[0]]:Va(e[0],"ordgroup").body,r=n.map(function(a){var l=lXe(a),g=l.text;if("lc".includes(g))return{type:"align",align:g};throw new es("Unknown column alignment: "+g,a)});if(r.length>1)throw new es("{subarray} can contain only one column");var o={cols:r,hskipBeforeAndAfter:!1,arraystretch:.5},s=IX(t.parser,o,"script");if(s.body.length>0&&s.body[0].length>1)throw new es("{subarray} can contain only one column");return s},htmlBuilder:nW,mathmlBuilder:rW});iW({type:"array",names:["cases","dcases","rcases","drcases"],props:{numArgs:0},handler(t){var e={arraystretch:1.2,cols:[{type:"align",align:"l",pregap:0,postgap:1},{type:"align",align:"l",pregap:0,postgap:0}]},i=IX(t.parser,e,xZt(t.envName));return{type:"leftright",mode:t.mode,body:[i],left:t.envName.includes("r")?".":"\\{",right:t.envName.includes("r")?"\\}":".",rightColor:void 0}},htmlBuilder:nW,mathmlBuilder:rW});iW({type:"array",names:["align","align*","aligned","split"],props:{numArgs:0},handler:n_i,htmlBuilder:nW,mathmlBuilder:rW});iW({type:"array",names:["gathered","gather","gather*"],props:{numArgs:0},handler(t){hEr.has(t.envName)&&hXe(t);var e={cols:[{type:"align",align:"c"}],addJot:!0,colSeparationType:"gather",autoTag:GZt(t.envName),emptySingleRow:!0,leqno:t.parser.settings.leqno};return IX(t.parser,e,"display")},htmlBuilder:nW,mathmlBuilder:rW});iW({type:"array",names:["alignat","alignat*","alignedat"],props:{numArgs:1},handler:n_i,htmlBuilder:nW,mathmlBuilder:rW});iW({type:"array",names:["equation","equation*"],props:{numArgs:0},handler(t){hXe(t);var e={autoTag:GZt(t.envName),emptySingleRow:!0,singleRow:!0,maxNumCols:1,leqno:t.parser.settings.leqno};return IX(t.parser,e,"display")},htmlBuilder:nW,mathmlBuilder:rW});iW({type:"array",names:["CD"],props:{numArgs:0},handler(t){return hXe(t),tEr(t.parser)},htmlBuilder:nW,mathmlBuilder:rW});ft("\\nonumber","\\gdef\\@eqnsw{0}");ft("\\notag","\\nonumber");jr({type:"text",names:["\\hline","\\hdashline"],props:{numArgs:0,allowedInText:!0,allowedInMath:!0},handler(t,e){throw new es(t.funcName+" valid only within array environment")}});var X$t=i_i;jr({type:"environment",names:["\\begin","\\end"],props:{numArgs:1,argTypes:["text"]},handler(t,e){var{parser:i,funcName:n}=t,r=e[0];if(r.type!=="ordgroup")throw new es("Invalid environment name",r);for(var o="",s=0;s<r.body.length;++s)o+=Va(r.body[s],"textord").text;if(n==="\\begin"){if(!X$t.hasOwnProperty(o))throw new es("No such environment: "+o,r);var a=X$t[o],{args:l,optArgs:g}=i.parseArguments("\\begin{"+o+"}",a),u={mode:i.mode,envName:o,parser:i},c=a.handler(u,l,g);i.expect("\\end",!1);var d=i.nextToken,I=Va(i.parseFunction(),"environment");if(I.name!==o)throw new es("Mismatch: \\begin{"+o+"} matched by \\end{"+I.name+"}",d);return c}return{type:"environment",mode:i.mode,name:o,nameGroup:r}}});var r_i=(t,e)=>{var i=t.font,n=e.withFont(i);return Og(t.body,n)},o_i=(t,e)=>{var i=t.font,n=e.withFont(i);return ac(t.body,n)},H$t={"\\Bbb":"\\mathbb","\\bold":"\\mathbf","\\frak":"\\mathfrak"};jr({type:"font",names:["\\mathrm","\\mathit","\\mathbf","\\mathnormal","\\mathsfit","\\mathbb","\\mathcal","\\mathfrak","\\mathscr","\\mathsf","\\mathtt","\\Bbb","\\bold","\\frak"],props:{numArgs:1,allowedInArgument:!0},handler:(t,e)=>{var{parser:i,funcName:n}=t,r=PRe(e[0]),o=n;return o in H$t&&(o=H$t[o]),{type:"font",mode:i.mode,font:o.slice(1),body:r}},htmlBuilder:r_i,mathmlBuilder:o_i});jr({type:"mclass",names:["\\boldsymbol","\\bm"],props:{numArgs:1},handler:(t,e)=>{var{parser:i}=t,n=e[0];return{type:"mclass",mode:i.mode,mclass:uXe(n),body:[{type:"font",mode:i.mode,font:"boldsymbol",body:n}],isCharacterBox:dY(n)}}});jr({type:"font",names:["\\rm","\\sf","\\tt","\\bf","\\it","\\cal"],props:{numArgs:0,allowedInText:!0},handler:(t,e)=>{var{parser:i,funcName:n,breakOnTokenText:r}=t,{mode:o}=i,s=i.parseExpression(!0,r);return{type:"font",mode:o,font:"math"+n.slice(1),body:{type:"ordgroup",mode:i.mode,body:s}}},htmlBuilder:r_i,mathmlBuilder:o_i});var pEr=(t,e)=>{var i=e.style,n=i.fracNum(),r=i.fracDen(),o;o=e.havingStyle(n);var s=Og(t.numer,o,e);if(t.continued){var a=8.5/e.fontMetrics().ptPerEm,l=3.5/e.fontMetrics().ptPerEm;s.height=s.height<a?a:s.height,s.depth=s.depth<l?l:s.depth}o=e.havingStyle(r);var g=Og(t.denom,o,e),u,c,d;t.hasBarLine?(t.barSize?(c=lI(t.barSize,e),u=B6("frac-line",e,c)):u=B6("frac-line",e),c=u.height,d=u.height):(u=null,c=0,d=e.fontMetrics().defaultRuleThickness);var I,h,m;i.size===ha.DISPLAY.size?(I=e.fontMetrics().num1,c>0?h=3*d:h=7*d,m=e.fontMetrics().denom1):(c>0?(I=e.fontMetrics().num2,h=d):(I=e.fontMetrics().num3,h=3*d),m=e.fontMetrics().denom2);var p;if(u){var C=e.fontMetrics().axisHeight;I-s.depth-(C+.5*c)<h&&(I+=h-(I-s.depth-(C+.5*c))),C-.5*c-(g.height-m)<h&&(m+=h-(C-.5*c-(g.height-m)));var A=-(C-.5*c);p=jg({positionType:"individualShift",children:[{type:"elem",elem:g,shift:m},{type:"elem",elem:u,shift:A},{type:"elem",elem:s,shift:-I}]})}else{var f=I-s.depth-(g.height-m);f<h&&(I+=.5*(h-f),m+=.5*(h-f)),p=jg({positionType:"individualShift",children:[{type:"elem",elem:g,shift:m},{type:"elem",elem:s,shift:-I}]})}o=e.havingStyle(i),p.height*=o.sizeMultiplier/e.sizeMultiplier,p.depth*=o.sizeMultiplier/e.sizeMultiplier;var b;i.size===ha.DISPLAY.size?b=e.fontMetrics().delim1:i.size===ha.SCRIPTSCRIPT.size?b=e.havingStyle(ha.SCRIPT).fontMetrics().delim2:b=e.fontMetrics().delim2;var v,G;return t.leftDelim==null?v=Vde(e,["mopen"]):v=sgt(t.leftDelim,b,!0,e.havingStyle(i),t.mode,["mopen"]),t.continued?G=Un([]):t.rightDelim==null?G=Vde(e,["mclose"]):G=sgt(t.rightDelim,b,!0,e.havingStyle(i),t.mode,["mclose"]),Un(["mord"].concat(o.sizingClasses(e)),[v,Un(["mfrac"],[p]),G],e)},fEr=(t,e)=>{var i=new or("mfrac",[ac(t.numer,e),ac(t.denom,e)]);if(!t.hasBarLine)i.setAttribute("linethickness","0px");else if(t.barSize){var n=lI(t.barSize,e);i.setAttribute("linethickness",Ir(n))}if(t.leftDelim!=null||t.rightDelim!=null){var r=[];if(t.leftDelim!=null){var o=new or("mo",[new up(t.leftDelim.replace("\\",""))]);o.setAttribute("fence","true"),r.push(o)}if(r.push(i),t.rightDelim!=null){var s=new or("mo",[new up(t.rightDelim.replace("\\",""))]);s.setAttribute("fence","true"),r.push(s)}return AZt(r)}return i},s_i=(t,e)=>{if(!e)return t;var i={type:"styling",mode:t.mode,style:e,body:[t]};return i};jr({type:"genfrac",names:["\\cfrac","\\dfrac","\\frac","\\tfrac","\\dbinom","\\binom","\\tbinom","\\\\atopfrac","\\\\bracefrac","\\\\brackfrac"],props:{numArgs:2,allowedInArgument:!0},handler:(t,e)=>{var{parser:i,funcName:n}=t,r=e[0],o=e[1],s,a=null,l=null;switch(n){case"\\cfrac":case"\\dfrac":case"\\frac":case"\\tfrac":s=!0;break;case"\\\\atopfrac":s=!1;break;case"\\dbinom":case"\\binom":case"\\tbinom":s=!1,a="(",l=")";break;case"\\\\bracefrac":s=!1,a="\\{",l="\\}";break;case"\\\\brackfrac":s=!1,a="[",l="]";break;default:throw new Error("Unrecognized genfrac command")}var g=n==="\\cfrac",u=null;return g||n.startsWith("\\d")?u="display":n.startsWith("\\t")&&(u="text"),s_i({type:"genfrac",mode:i.mode,numer:r,denom:o,continued:g,hasBarLine:s,leftDelim:a,rightDelim:l,barSize:null},u)},htmlBuilder:pEr,mathmlBuilder:fEr});jr({type:"infix",names:["\\over","\\choose","\\atop","\\brace","\\brack"],props:{numArgs:0,infix:!0},handler(t){var{parser:e,funcName:i,token:n}=t,r;switch(i){case"\\over":r="\\frac";break;case"\\choose":r="\\binom";break;case"\\atop":r="\\\\atopfrac";break;case"\\brace":r="\\\\bracefrac";break;case"\\brack":r="\\\\brackfrac";break;default:throw new Error("Unrecognized infix genfrac command")}return{type:"infix",mode:e.mode,replaceWith:r,token:n}}});var T$t=["display","text","script","scriptscript"],z$t=function(e){var i=null;return e.length>0&&(i=e,i=i==="."?null:i),i};jr({type:"genfrac",names:["\\genfrac"],props:{numArgs:6,allowedInArgument:!0,argTypes:["math","math","size","text","math","math"]},handler(t,e){var{parser:i}=t,n=e[4],r=e[5],o=PRe(e[0]),s=o.type==="atom"&&o.family==="open"?z$t(o.text):null,a=PRe(e[1]),l=a.type==="atom"&&a.family==="close"?z$t(a.text):null,g=Va(e[2],"size"),u,c=null;g.isBlank?u=!0:(c=g.value,u=c.number>0);var d=null,I=e[3];if(I.type==="ordgroup"){if(I.body.length>0){var h=Va(I.body[0],"textord");d=T$t[Number(h.text)]}}else I=Va(I,"textord"),d=T$t[Number(I.text)];return s_i({type:"genfrac",mode:i.mode,numer:n,denom:r,continued:!1,hasBarLine:u,barSize:c,leftDelim:s,rightDelim:l},d)}});jr({type:"infix",names:["\\above"],props:{numArgs:1,argTypes:["size"],infix:!0},handler(t,e){var{parser:i,funcName:n,token:r}=t;return{type:"infix",mode:i.mode,replaceWith:"\\\\abovefrac",size:Va(e[0],"size").value,token:r}}});jr({type:"genfrac",names:["\\\\abovefrac"],props:{numArgs:3,argTypes:["math","size","math"]},handler:(t,e)=>{var{parser:i,funcName:n}=t,r=e[0],o=Va(e[1],"infix").size;if(!o)throw new Error("\\\\abovefrac expected size, but got "+String(o));var s=e[2],a=o.number>0;return{type:"genfrac",mode:i.mode,numer:r,denom:s,continued:!1,hasBarLine:a,barSize:o,leftDelim:null,rightDelim:null}}});var a_i=(t,e)=>{var i=e.style,n,r;t.type==="supsub"?(n=t.sup?Og(t.sup,e.havingStyle(i.sup()),e):Og(t.sub,e.havingStyle(i.sub()),e),r=Va(t.base,"horizBrace")):r=Va(t,"horizBrace");var o=Og(r.base,e.havingBaseStyle(ha.DISPLAY)),s=aXe(r,e),a;if(r.isOver?a=jg({positionType:"firstBaseline",children:[{type:"elem",elem:o},{type:"kern",size:.1},{type:"elem",elem:s,wrapperClasses:["svg-align"]}]}):a=jg({positionType:"bottom",positionData:o.depth+.1+s.height,children:[{type:"elem",elem:s,wrapperClasses:["svg-align"]},{type:"kern",size:.1},{type:"elem",elem:o}]}),n){var l=Un(["minner",r.isOver?"mover":"munder"],[a],e);r.isOver?a=jg({positionType:"firstBaseline",children:[{type:"elem",elem:l},{type:"kern",size:.2},{type:"elem",elem:n}]}):a=jg({positionType:"bottom",positionData:l.depth+.2+n.height+n.depth,children:[{type:"elem",elem:n},{type:"kern",size:.2},{type:"elem",elem:l}]})}return Un(["minner",r.isOver?"mover":"munder"],[a],e)},CEr=(t,e)=>{var i=sXe(t.label);return new or(t.isOver?"mover":"munder",[ac(t.base,e),i])};jr({type:"horizBrace",names:["\\overbrace","\\underbrace","\\overbracket","\\underbracket"],props:{numArgs:1},handler(t,e){var{parser:i,funcName:n}=t;return{type:"horizBrace",mode:i.mode,label:n,isOver:n.includes("\\over"),base:e[0]}},htmlBuilder:a_i,mathmlBuilder:CEr});jr({type:"href",names:["\\href"],props:{numArgs:2,argTypes:["url","original"],allowedInText:!0},handler:(t,e)=>{var{parser:i}=t,n=e[1],r=Va(e[0],"url").url;return i.settings.isTrusted({command:"\\href",url:r})?{type:"href",mode:i.mode,href:r,body:xm(n)}:i.formatUnsupportedCmd("\\href")},htmlBuilder:(t,e)=>{var i=rC(t.body,e,!1);return F4r(t.href,[],i,e)},mathmlBuilder:(t,e)=>{var i=ND(t.body,e);return i instanceof or||(i=new or("mrow",[i])),i.setAttribute("href",t.href),i}});jr({type:"href",names:["\\url"],props:{numArgs:1,argTypes:["url"],allowedInText:!0},handler:(t,e)=>{var{parser:i}=t,n=Va(e[0],"url").url;if(!i.settings.isTrusted({command:"\\url",url:n}))return i.formatUnsupportedCmd("\\url");for(var r=[],o=0;o<n.length;o++){var s=n[o];s==="~"&&(s="\\textasciitilde"),r.push({type:"textord",mode:"text",text:s})}var a={type:"text",mode:i.mode,font:"\\texttt",body:r};return{type:"href",mode:i.mode,href:n,body:xm(a)}}});jr({type:"hbox",names:["\\hbox"],props:{numArgs:1,argTypes:["text"],allowedInText:!0,primitive:!0},handler(t,e){var{parser:i}=t;return{type:"hbox",mode:i.mode,body:xm(e[0])}},htmlBuilder(t,e){var i=rC(t.body,e.withFont(""),!1);return hY(i)},mathmlBuilder(t,e){return new or("mrow",$w(t.body,e.withFont("")))}});jr({type:"html",names:["\\htmlClass","\\htmlId","\\htmlStyle","\\htmlData"],props:{numArgs:2,argTypes:["raw","original"],allowedInText:!0},handler:(t,e)=>{var{parser:i,funcName:n,token:r}=t,o=Va(e[0],"raw").string,s=e[1];i.settings.strict&&i.settings.reportNonstrict("htmlExtension","HTML extension is disabled on strict mode");var a,l={};switch(n){case"\\htmlClass":l.class=o,a={command:"\\htmlClass",class:o};break;case"\\htmlId":l.id=o,a={command:"\\htmlId",id:o};break;case"\\htmlStyle":l.style=o,a={command:"\\htmlStyle",style:o};break;case"\\htmlData":{for(var g=o.split(","),u=0;u<g.length;u++){var c=g[u],d=c.indexOf("=");if(d<0)throw new es("\\htmlData key/value '"+c+"' missing equals sign");var I=c.slice(0,d),h=c.slice(d+1);l["data-"+I.trim()]=h}a={command:"\\htmlData",attributes:l};break}default:throw new Error("Unrecognized html command")}return i.settings.isTrusted(a)?{type:"html",mode:i.mode,attributes:l,body:xm(s)}:i.formatUnsupportedCmd(n)},htmlBuilder:(t,e)=>{var i=rC(t.body,e,!1),n=["enclosing"];t.attributes.class&&n.push(...t.attributes.class.trim().split(/\s+/));var r=Un(n,i,e);for(var o in t.attributes)o!=="class"&&t.attributes.hasOwnProperty(o)&&r.setAttribute(o,t.attributes[o]);return r},mathmlBuilder:(t,e)=>ND(t.body,e)});jr({type:"htmlmathml",names:["\\html@mathml"],props:{numArgs:2,allowedInArgument:!0,allowedInText:!0},handler:(t,e)=>{var{parser:i}=t;return{type:"htmlmathml",mode:i.mode,html:xm(e[0]),mathml:xm(e[1])}},htmlBuilder:(t,e)=>{var i=rC(t.html,e,!1);return hY(i)},mathmlBuilder:(t,e)=>ND(t.mathml,e)});var p7e=function(e){if(/^[-+]? *(\d+(\.\d*)?|\.\d+)$/.test(e))return{number:+e,unit:"bp"};var i=/([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(e);if(!i)throw new es("Invalid size: '"+e+"' in \\includegraphics");var n={number:+(i[1]+i[2]),unit:i[3]};if(!w4r(n))throw new es("Invalid unit: '"+n.unit+"' in \\includegraphics.");return n};jr({type:"includegraphics",names:["\\includegraphics"],props:{numArgs:1,numOptionalArgs:1,argTypes:["raw","url"],allowedInText:!1},handler:(t,e,i)=>{var{parser:n}=t,r={number:0,unit:"em"},o={number:.9,unit:"em"},s={number:0,unit:"em"},a="";if(i[0])for(var l=Va(i[0],"raw").string,g=l.split(","),u=0;u<g.length;u++){var c=g[u].split("=");if(c.length===2){var d=c[1].trim();switch(c[0].trim()){case"alt":a=d;break;case"width":r=p7e(d);break;case"height":o=p7e(d);break;case"totalheight":s=p7e(d);break;default:throw new es("Invalid key: '"+c[0]+"' in \\includegraphics.")}}}var I=Va(e[0],"url").url;return a===""&&(a=I,a=a.replace(/^.*[\\/]/,""),a=a.substring(0,a.lastIndexOf("."))),n.settings.isTrusted({command:"\\includegraphics",url:I})?{type:"includegraphics",mode:n.mode,alt:a,width:r,height:o,totalheight:s,src:I}:n.formatUnsupportedCmd("\\includegraphics")},htmlBuilder:(t,e)=>{var i=lI(t.height,e),n=0;t.totalheight.number>0&&(n=lI(t.totalheight,e)-i);var r=0;t.width.number>0&&(r=lI(t.width,e));var o={height:Ir(i+n)};r>0&&(o.width=Ir(r)),n>0&&(o.verticalAlign=Ir(-n));var s=new x4r(t.src,t.alt,o);return s.height=i,s.depth=n,s},mathmlBuilder:(t,e)=>{var i=new or("mglyph",[]);i.setAttribute("alt",t.alt);var n=lI(t.height,e),r=0;if(t.totalheight.number>0&&(r=lI(t.totalheight,e)-n,i.setAttribute("valign",Ir(-r))),i.setAttribute("height",Ir(n+r)),t.width.number>0){var o=lI(t.width,e);i.setAttribute("width",Ir(o))}return i.setAttribute("src",t.src),i}});jr({type:"kern",names:["\\kern","\\mkern","\\hskip","\\mskip"],props:{numArgs:1,argTypes:["size"],primitive:!0,allowedInText:!0},handler(t,e){var{parser:i,funcName:n}=t,r=Va(e[0],"size");if(i.settings.strict){var o=n[1]==="m",s=r.value.unit==="mu";o?(s||i.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+n+" supports only mu units, "+("not "+r.value.unit+" units")),i.mode!=="math"&&i.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+n+" works only in math mode")):s&&i.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+n+" doesn't support mu units")}return{type:"kern",mode:i.mode,dimension:r.value}},htmlBuilder(t,e){return kJi(t.dimension,e)},mathmlBuilder(t,e){var i=lI(t.dimension,e);return new HJi(i)}});jr({type:"lap",names:["\\mathllap","\\mathrlap","\\mathclap"],props:{numArgs:1,allowedInText:!0},handler:(t,e)=>{var{parser:i,funcName:n}=t,r=e[0];return{type:"lap",mode:i.mode,alignment:n.slice(5),body:r}},htmlBuilder:(t,e)=>{var i;t.alignment==="clap"?(i=Un([],[Og(t.body,e)]),i=Un(["inner"],[i],e)):i=Un(["inner"],[Og(t.body,e)]);var n=Un(["fix"],[]),r=Un([t.alignment],[i,n],e),o=Un(["strut"]);return o.style.height=Ir(r.height+r.depth),r.depth&&(o.style.verticalAlign=Ir(-r.depth)),r.children.unshift(o),r=Un(["thinbox"],[r],e),Un(["mord","vbox"],[r],e)},mathmlBuilder:(t,e)=>{var i=new or("mpadded",[ac(t.body,e)]);if(t.alignment!=="rlap"){var n=t.alignment==="llap"?"-1":"-0.5";i.setAttribute("lspace",n+"width")}return i.setAttribute("width","0px"),i}});jr({type:"styling",names:["\\(","$"],props:{numArgs:0,allowedInText:!0,allowedInMath:!1},handler(t,e){var{funcName:i,parser:n}=t,r=n.mode;n.switchMode("math");var o=i==="\\("?"\\)":"$",s=n.parseExpression(!1,o);return n.expect(o),n.switchMode(r),{type:"styling",mode:n.mode,style:"text",resetFont:!0,body:s}}});jr({type:"text",names:["\\)","\\]"],props:{numArgs:0,allowedInText:!0,allowedInMath:!1},handler(t,e){throw new es("Mismatched "+t.funcName)}});var K$t=(t,e)=>{switch(e.style.size){case ha.DISPLAY.size:return t.display;case ha.TEXT.size:return t.text;case ha.SCRIPT.size:return t.script;case ha.SCRIPTSCRIPT.size:return t.scriptscript;default:return t.text}};jr({type:"mathchoice",names:["\\mathchoice"],props:{numArgs:4,primitive:!0},handler:(t,e)=>{var{parser:i}=t;return{type:"mathchoice",mode:i.mode,display:xm(e[0]),text:xm(e[1]),script:xm(e[2]),scriptscript:xm(e[3])}},htmlBuilder:(t,e)=>{var i=K$t(t,e),n=rC(i,e,!1);return hY(n)},mathmlBuilder:(t,e)=>{var i=K$t(t,e);return ND(i,e)}});var l_i=(t,e,i,n,r,o,s)=>{t=Un([],[t]);var a=i&&dY(i),l,g;if(e){var u=Og(e,n.havingStyle(r.sup()),n);g={elem:u,kern:Math.max(n.fontMetrics().bigOpSpacing1,n.fontMetrics().bigOpSpacing3-u.depth)}}if(i){var c=Og(i,n.havingStyle(r.sub()),n);l={elem:c,kern:Math.max(n.fontMetrics().bigOpSpacing2,n.fontMetrics().bigOpSpacing4-c.height)}}var d;if(g&&l){var I=n.fontMetrics().bigOpSpacing5+l.elem.height+l.elem.depth+l.kern+t.depth+s;d=jg({positionType:"bottom",positionData:I,children:[{type:"kern",size:n.fontMetrics().bigOpSpacing5},{type:"elem",elem:l.elem,marginLeft:Ir(-o)},{type:"kern",size:l.kern},{type:"elem",elem:t},{type:"kern",size:g.kern},{type:"elem",elem:g.elem,marginLeft:Ir(o)},{type:"kern",size:n.fontMetrics().bigOpSpacing5}]})}else if(l){var h=t.height-s;d=jg({positionType:"top",positionData:h,children:[{type:"kern",size:n.fontMetrics().bigOpSpacing5},{type:"elem",elem:l.elem,marginLeft:Ir(-o)},{type:"kern",size:l.kern},{type:"elem",elem:t}]})}else if(g){var m=t.depth+s;d=jg({positionType:"bottom",positionData:m,children:[{type:"elem",elem:t},{type:"kern",size:g.kern},{type:"elem",elem:g.elem,marginLeft:Ir(o)},{type:"kern",size:n.fontMetrics().bigOpSpacing5}]})}else return t;var p=[d];if(l&&o!==0&&!a){var f=Un(["mspace"],[],n);f.style.marginRight=Ir(o),p.unshift(f)}return Un(["mop","op-limits"],p,n)},g_i=new Set(["\\smallint"]),rq=(t,e)=>{var i,n,r=!1,o;t.type==="supsub"?(i=t.sup,n=t.sub,o=Va(t.base,"op"),r=!0):o=Va(t,"op");var s=e.style,a=!1;s.size===ha.DISPLAY.size&&o.symbol&&!g_i.has(o.name)&&(a=!0);var l,g;if(o.symbol){var u=a?"Size2-Regular":"Size1-Regular",c="";if((o.name==="\\oiint"||o.name==="\\oiiint")&&(c=o.name.slice(1),o.name=c==="oiint"?"\\iint":"\\iiint"),l=_0(o.name,u,"math",e,["mop","op-symbol",a?"large-op":"small-op"]),g=l.italic,c.length>0){var d=VJi(c+"Size"+(a?"2":"1"),e);l=jg({positionType:"individualShift",children:[{type:"elem",elem:l,shift:0},{type:"elem",elem:d,shift:a?.08:0}]}),o.name="\\"+c,l.classes.unshift("mop"),l.italic=g}}else if(o.body){var I=rC(o.body,e,!0);I.length===1&&I[0]instanceof iN?(l=I[0],l.classes[0]="mop"):l=Un(["mop"],I,e)}else{for(var h=[],m=1;m<o.name.length;m++)h.push(fZt(o.name[m],o.mode,e));l=Un(["mop"],h,e)}var p=0,f=0;if((l instanceof iN||o.name==="\\oiint"||o.name==="\\oiiint")&&!o.suppressBaseShift){var C;p=(l.height-l.depth)/2-e.fontMetrics().axisHeight,f=(C=l.italic)!=null?C:0}return r?l_i(l,i,n,e,s,f,p):(p&&(l.style.position="relative",l.style.top=Ir(p)),l)},epe=(t,e)=>{var i;if(t.symbol)i=new or("mo",[Tw(t.name,t.mode)]),g_i.has(t.name)&&i.setAttribute("largeop","false");else if(t.body)i=new or("mo",$w(t.body,e));else{i=new or("mi",[new up(t.name.slice(1))]);var n=new or("mo",[Tw("⁡","text")]);t.parentIsSupSub?i=new or("mrow",[i,n]):i=XJi([i,n])}return i},AEr={"∏":"\\prod","∐":"\\coprod","∑":"\\sum","⋀":"\\bigwedge","⋁":"\\bigvee","⋂":"\\bigcap","⋃":"\\bigcup","⨀":"\\bigodot","⨁":"\\bigoplus","⨂":"\\bigotimes","⨄":"\\biguplus","⨆":"\\bigsqcup"};jr({type:"op",names:["\\coprod","\\bigvee","\\bigwedge","\\biguplus","\\bigcap","\\bigcup","\\intop","\\prod","\\sum","\\bigotimes","\\bigoplus","\\bigodot","\\bigsqcup","\\smallint","∏","∐","∑","⋀","⋁","⋂","⋃","⨀","⨁","⨂","⨄","⨆"],props:{numArgs:0},handler:(t,e)=>{var{parser:i,funcName:n}=t,r=n;return r.length===1&&(r=AEr[r]),{type:"op",mode:i.mode,limits:!0,parentIsSupSub:!1,symbol:!0,name:r}},htmlBuilder:rq,mathmlBuilder:epe});jr({type:"op",names:["\\mathop"],props:{numArgs:1,primitive:!0},handler:(t,e)=>{var{parser:i}=t,n=e[0];return{type:"op",mode:i.mode,limits:!1,parentIsSupSub:!1,symbol:!1,body:xm(n)}},htmlBuilder:rq,mathmlBuilder:epe});var bEr={"∫":"\\int","∬":"\\iint","∭":"\\iiint","∮":"\\oint","∯":"\\oiint","∰":"\\oiiint"};jr({type:"op",names:["\\arcsin","\\arccos","\\arctan","\\arctg","\\arcctg","\\arg","\\ch","\\cos","\\cosec","\\cosh","\\cot","\\cotg","\\coth","\\csc","\\ctg","\\cth","\\deg","\\dim","\\exp","\\hom","\\ker","\\lg","\\ln","\\log","\\sec","\\sin","\\sinh","\\sh","\\tan","\\tanh","\\tg","\\th"],props:{numArgs:0},handler(t){var{parser:e,funcName:i}=t;return{type:"op",mode:e.mode,limits:!1,parentIsSupSub:!1,symbol:!1,name:i}},htmlBuilder:rq,mathmlBuilder:epe});jr({type:"op",names:["\\det","\\gcd","\\inf","\\lim","\\max","\\min","\\Pr","\\sup"],props:{numArgs:0},handler(t){var{parser:e,funcName:i}=t;return{type:"op",mode:e.mode,limits:!0,parentIsSupSub:!1,symbol:!1,name:i}},htmlBuilder:rq,mathmlBuilder:epe});jr({type:"op",names:["\\int","\\iint","\\iiint","\\oint","\\oiint","\\oiiint","∫","∬","∭","∮","∯","∰"],props:{numArgs:0,allowedInArgument:!0},handler(t){var{parser:e,funcName:i}=t,n=i;return n.length===1&&(n=bEr[n]),{type:"op",mode:e.mode,limits:!1,parentIsSupSub:!1,symbol:!0,name:n}},htmlBuilder:rq,mathmlBuilder:epe});var u_i=(t,e)=>{var i,n,r=!1,o;t.type==="supsub"?(i=t.sup,n=t.sub,o=Va(t.base,"operatorname"),r=!0):o=Va(t,"operatorname");var s;if(o.body.length>0){for(var a=o.body.map(c=>{var d="text"in c?c.text:void 0;return typeof d=="string"?{type:"textord",mode:c.mode,text:d}:c}),l=rC(a,e.withFont("mathrm"),!0),g=0;g<l.length;g++){var u=l[g];u instanceof iN&&(u.text=u.text.replace(/\u2212/,"-").replace(/\u2217/,"*"))}s=Un(["mop"],l,e)}else s=Un(["mop"],[],e);return r?l_i(s,i,n,e,e.style,0,0):s},yEr=(t,e)=>{for(var i=$w(t.body,e.withFont("mathrm")),n=!0,r=0;r<i.length;r++){var o=i[r];if(!(o instanceof HJi))if(o instanceof or)switch(o.type){case"mi":case"mn":case"mspace":case"mtext":break;case"mo":{var s=o.children[0];o.children.length===1&&s instanceof up?s.text=s.text.replace(/\u2212/,"-").replace(/\u2217/,"*"):n=!1;break}default:n=!1}else n=!1}if(n){var a=i.map(u=>u.toText()).join("");i=[new up(a)]}var l=new or("mi",i);l.setAttribute("mathvariant","normal");var g=new or("mo",[Tw("⁡","text")]);return t.parentIsSupSub?new or("mrow",[l,g]):XJi([l,g])};jr({type:"operatorname",names:["\\operatorname@","\\operatornamewithlimits"],props:{numArgs:1},handler:(t,e)=>{var{parser:i,funcName:n}=t,r=e[0];return{type:"operatorname",mode:i.mode,body:xm(r),alwaysHandleSupSub:n==="\\operatornamewithlimits",limits:!1,parentIsSupSub:!1}},htmlBuilder:u_i,mathmlBuilder:yEr});ft("\\operatorname","\\@ifstar\\operatornamewithlimits\\operatorname@");_E({type:"ordgroup",htmlBuilder(t,e){return t.semisimple?hY(rC(t.body,e,!1)):Un(["mord"],rC(t.body,e,!0),e)},mathmlBuilder(t,e){return ND(t.body,e,!0)}});jr({type:"overline",names:["\\overline"],props:{numArgs:1},handler(t,e){var{parser:i}=t,n=e[0];return{type:"overline",mode:i.mode,body:n}},htmlBuilder(t,e){var i=Og(t.body,e.havingCrampedStyle()),n=B6("overline-line",e),r=e.fontMetrics().defaultRuleThickness,o=jg({positionType:"firstBaseline",children:[{type:"elem",elem:i},{type:"kern",size:3*r},{type:"elem",elem:n},{type:"kern",size:r}]});return Un(["mord","overline"],[o],e)},mathmlBuilder(t,e){var i=new or("mo",[new up("‾")]);i.setAttribute("stretchy","true");var n=new or("mover",[ac(t.body,e),i]);return n.setAttribute("accent","true"),n}});jr({type:"phantom",names:["\\phantom"],props:{numArgs:1,allowedInText:!0},handler:(t,e)=>{var{parser:i}=t,n=e[0];return{type:"phantom",mode:i.mode,body:xm(n)}},htmlBuilder:(t,e)=>{var i=rC(t.body,e.withPhantom(),!1);return hY(i)},mathmlBuilder:(t,e)=>{var i=$w(t.body,e);return new or("mphantom",i)}});ft("\\hphantom","\\smash{\\phantom{#1}}");jr({type:"vphantom",names:["\\vphantom"],props:{numArgs:1,allowedInText:!0},handler:(t,e)=>{var{parser:i}=t,n=e[0];return{type:"vphantom",mode:i.mode,body:n}},htmlBuilder:(t,e)=>{var i=Un(["inner"],[Og(t.body,e.withPhantom())]),n=Un(["fix"],[]);return Un(["mord","rlap"],[i,n],e)},mathmlBuilder:(t,e)=>{var i=$w(xm(t.body),e),n=new or("mphantom",i),r=new or("mpadded",[n]);return r.setAttribute("width","0px"),r}});jr({type:"raisebox",names:["\\raisebox"],props:{numArgs:2,argTypes:["size","hbox"],allowedInText:!0},handler(t,e){var{parser:i}=t,n=Va(e[0],"size").value,r=e[1];return{type:"raisebox",mode:i.mode,dy:n,body:r}},htmlBuilder(t,e){var i=Og(t.body,e),n=lI(t.dy,e);return jg({positionType:"shift",positionData:-n,children:[{type:"elem",elem:i}]})},mathmlBuilder(t,e){var i=new or("mpadded",[ac(t.body,e)]),n=t.dy.number+t.dy.unit;return i.setAttribute("voffset",n),i}});jr({type:"internal",names:["\\relax"],props:{numArgs:0,allowedInText:!0,allowedInArgument:!0},handler(t){var{parser:e}=t;return{type:"internal",mode:e.mode}}});jr({type:"rule",names:["\\rule"],props:{numArgs:2,numOptionalArgs:1,allowedInText:!0,allowedInMath:!0,argTypes:["size","size","size"]},handler(t,e,i){var{parser:n}=t,r=i[0],o=Va(e[0],"size"),s=Va(e[1],"size");return{type:"rule",mode:n.mode,shift:r&&Va(r,"size").value,width:o.value,height:s.value}},htmlBuilder(t,e){var i=Un(["mord","rule"],[],e),n=lI(t.width,e),r=lI(t.height,e),o=t.shift?lI(t.shift,e):0;return i.style.borderRightWidth=Ir(n),i.style.borderTopWidth=Ir(r),i.style.bottom=Ir(o),i.width=n,i.height=r+o,i.depth=-o,i.maxFontSize=r*1.125*e.sizeMultiplier,i},mathmlBuilder(t,e){var i=lI(t.width,e),n=lI(t.height,e),r=t.shift?lI(t.shift,e):0,o=e.color&&e.getColor()||"black",s=new or("mspace");s.setAttribute("mathbackground",o),s.setAttribute("width",Ir(i)),s.setAttribute("height",Ir(n));var a=new or("mpadded",[s]);return r>=0?a.setAttribute("height",Ir(r)):(a.setAttribute("height",Ir(r)),a.setAttribute("depth",Ir(-r))),a.setAttribute("voffset",Ir(r)),a}});
var L$t=["\\tiny","\\sixptsize","\\scriptsize","\\footnotesize","\\small","\\normalsize","\\large","\\Large","\\LARGE","\\huge","\\Huge"],vEr=(t,e)=>{var i=e.havingSize(t.size);return c_i(t.body,i,e)};jr({type:"sizing",names:L$t,props:{numArgs:0,allowedInText:!0},handler:(t,e)=>{var{breakOnTokenText:i,funcName:n,parser:r}=t,o=r.parseExpression(!1,i);return{type:"sizing",mode:r.mode,size:L$t.indexOf(n)+1,body:o}},htmlBuilder:vEr,mathmlBuilder:(t,e)=>{var i=e.havingSize(t.size),n=$w(t.body,i),r=new or("mstyle",n);return r.setAttribute("mathsize",Ir(i.sizeMultiplier)),r}});jr({type:"smash",names:["\\smash"],props:{numArgs:1,numOptionalArgs:1,allowedInText:!0},handler:(t,e,i)=>{var{parser:n}=t,r=!1,o=!1,s=i[0]&&Va(i[0],"ordgroup");if(s)for(var a,l=0;l<s.body.length;++l){var g=s.body[l];if(a=lXe(g).text,a==="t")r=!0;else if(a==="b")o=!0;else{r=!1,o=!1;break}}else r=!0,o=!0;var u=e[0];return{type:"smash",mode:n.mode,body:u,smashHeight:r,smashDepth:o}},htmlBuilder:(t,e)=>{var i=Un([],[Og(t.body,e)]);if(!t.smashHeight&&!t.smashDepth)return i;if(t.smashHeight&&(i.height=0),t.smashDepth&&(i.depth=0),t.smashHeight&&t.smashDepth)return Un(["mord","smash"],[i],e);if(i.children)for(var n=0;n<i.children.length;n++)t.smashHeight&&(i.children[n].height=0),t.smashDepth&&(i.children[n].depth=0);var r=jg({positionType:"firstBaseline",children:[{type:"elem",elem:i}]});return Un(["mord"],[r],e)},mathmlBuilder:(t,e)=>{var i=new or("mpadded",[ac(t.body,e)]);return t.smashHeight&&i.setAttribute("height","0px"),t.smashDepth&&i.setAttribute("depth","0px"),i}});jr({type:"sqrt",names:["\\sqrt"],props:{numArgs:1,numOptionalArgs:1},handler(t,e,i){var{parser:n}=t,r=i[0],o=e[0];return{type:"sqrt",mode:n.mode,body:o,index:r}},htmlBuilder(t,e){var i=Og(t.body,e.havingCrampedStyle());i.height===0&&(i.height=e.fontMetrics().xHeight),i=S6(i,e);var n=e.fontMetrics(),r=n.defaultRuleThickness,o=r;e.style.id<ha.TEXT.id&&(o=e.fontMetrics().xHeight);var s=r+o/4,a=i.height+i.depth+s+r,{span:l,ruleWidth:g,advanceWidth:u}=aEr(a,e),c=l.height-g;c>i.height+i.depth+s&&(s=(s+c-i.height-i.depth)/2);var d=l.height-i.height-s-g;i.style.paddingLeft=Ir(u);var I=jg({positionType:"firstBaseline",children:[{type:"elem",elem:i,wrapperClasses:["svg-align"]},{type:"kern",size:-(i.height+d)},{type:"elem",elem:l},{type:"kern",size:g}]});if(t.index){var h=e.havingStyle(ha.SCRIPTSCRIPT),m=Og(t.index,h,e),p=.6*(I.height-I.depth),f=jg({positionType:"shift",positionData:-p,children:[{type:"elem",elem:m}]}),C=Un(["root"],[f]);return Un(["mord","sqrt"],[C,I],e)}else return Un(["mord","sqrt"],[I],e)},mathmlBuilder(t,e){var{body:i,index:n}=t;return n?new or("mroot",[ac(i,e),ac(n,e)]):new or("msqrt",[ac(i,e)])}});var agt={display:ha.DISPLAY,text:ha.TEXT,script:ha.SCRIPT,scriptscript:ha.SCRIPTSCRIPT};
jr({type:"styling",names:["\\displaystyle","\\textstyle","\\scriptstyle","\\scriptscriptstyle"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(t,e){var{breakOnTokenText:i,funcName:n,parser:r}=t,o=r.parseExpression(!0,i),s=n.slice(1,n.length-5);if(!ZEr(s))throw new Error("Unknown style: "+s);return{type:"styling",mode:r.mode,style:s,body:o}},htmlBuilder(t,e){var i=agt[t.style],n=e.havingStyle(i);return t.resetFont&&(n=n.withFont("")),c_i(t.body,n,e)},mathmlBuilder(t,e){var i=agt[t.style],n=e.havingStyle(i);t.resetFont&&(n=n.withFont(""));var r=$w(t.body,n),o=new or("mstyle",r),s={display:["0","true"],text:["0","false"],script:["1","false"],scriptscript:["2","false"]},a=s[t.style];return o.setAttribute("scriptlevel",a[0]),o.setAttribute("displaystyle",a[1]),o}});var wEr=function(e,i){var n=e.base;if(n)if(n.type==="op"){var r=n.limits&&(i.style.size===ha.DISPLAY.size||n.alwaysHandleSupSub);return r?rq:null}else if(n.type==="operatorname"){var o=n.alwaysHandleSupSub&&(i.style.size===ha.DISPLAY.size||n.limits);return o?u_i:null}else{if(n.type==="accent")return dY(n.base)?yZt:null;if(n.type==="horizBrace"){var s=!e.sub;return s===n.isOver?a_i:null}else return null}else return null};_E({type:"supsub",htmlBuilder(t,e){var i=wEr(t,e);if(i)return i(t,e);var{base:n,sup:r,sub:o}=t,s=Og(n,e),a,l,g=e.fontMetrics(),u=0,c=0,d=n&&dY(n);if(r){var I=e.havingStyle(e.style.sup());a=Og(r,I,e),d||(u=s.height-I.fontMetrics().supDrop*I.sizeMultiplier/e.sizeMultiplier)}if(o){var h=e.havingStyle(e.style.sub());l=Og(o,h,e),d||(c=s.depth+h.fontMetrics().subDrop*h.sizeMultiplier/e.sizeMultiplier)}var m;e.style===ha.DISPLAY?m=g.sup1:e.style.cramped?m=g.sup3:m=g.sup2;var p=e.sizeMultiplier,f=Ir(.5/g.ptPerEm/p),C=null;if(l){var A=t.base&&t.base.type==="op"&&t.base.name&&(t.base.name==="\\oiint"||t.base.name==="\\oiiint");if(s instanceof iN||A){var b;C=Ir(-((b=s.italic)!=null?b:0))}}var v;if(a&&l){u=Math.max(u,m,a.depth+.25*g.xHeight),c=Math.max(c,g.sub2);var G=g.defaultRuleThickness,w=4*G;if(u-a.depth-(l.height-c)<w){c=w-(u-a.depth)+l.height;var x=.8*g.xHeight-(u-a.depth);x>0&&(u+=x,c-=x)}var N=[{type:"elem",elem:l,shift:c,marginRight:f,marginLeft:C},{type:"elem",elem:a,shift:-u,marginRight:f}];v=jg({positionType:"individualShift",children:N})}else if(l){c=Math.max(c,g.sub1,l.height-.8*g.xHeight);var S=[{type:"elem",elem:l,marginLeft:C,marginRight:f}];v=jg({positionType:"shift",positionData:c,children:S})}else if(a)u=Math.max(u,m,a.depth+.25*g.xHeight),v=jg({positionType:"shift",positionData:-u,children:[{type:"elem",elem:a,marginRight:f}]});else throw new Error("supsub must have either sup or sub.");var M=ngt(s,"right")||"mord";return Un([M],[s,Un(["msupsub"],[v])],e)},mathmlBuilder(t,e){var i=!1,n,r;t.base&&t.base.type==="horizBrace"&&(r=!!t.sup,r===t.base.isOver&&(i=!0,n=t.base.isOver)),t.base&&(t.base.type==="op"||t.base.type==="operatorname")&&(t.base.parentIsSupSub=!0);var o=[ac(t.base,e)];t.sub&&o.push(ac(t.sub,e)),t.sup&&o.push(ac(t.sup,e));var s;if(i)s=n?"mover":"munder";else if(t.sub)if(t.sup){var g=t.base;g&&g.type==="op"&&g.limits&&e.style===ha.DISPLAY||g&&g.type==="operatorname"&&g.alwaysHandleSupSub&&(e.style===ha.DISPLAY||g.limits)?s="munderover":s="msubsup"}else{var l=t.base;l&&l.type==="op"&&l.limits&&(e.style===ha.DISPLAY||l.alwaysHandleSupSub)||l&&l.type==="operatorname"&&l.alwaysHandleSupSub&&(l.limits||e.style===ha.DISPLAY)?s="munder":s="msub"}else{var a=t.base;a&&a.type==="op"&&a.limits&&(e.style===ha.DISPLAY||a.alwaysHandleSupSub)||a&&a.type==="operatorname"&&a.alwaysHandleSupSub&&(a.limits||e.style===ha.DISPLAY)?s="mover":s="msup"}return new or(s,o)}});_E({type:"atom",htmlBuilder(t,e){return fZt(t.text,t.mode,e,["m"+t.family])},mathmlBuilder(t,e){var i=new or("mo",[Tw(t.text,t.mode)]);if(t.family==="bin"){var n=bZt(t,e);n==="bold-italic"&&i.setAttribute("mathvariant",n)}else t.family==="punct"?i.setAttribute("separator","true"):(t.family==="open"||t.family==="close")&&i.setAttribute("stretchy","false");return i}});var d_i={mi:"italic",mn:"normal",mtext:"normal"};_E({type:"mathord",htmlBuilder(t,e){return oXe(t,e,"mathord")},mathmlBuilder(t,e){var i=new or("mi",[Tw(t.text,t.mode,e)]),n=bZt(t,e)||"italic";return n!==d_i[i.type]&&i.setAttribute("mathvariant",n),i}});_E({type:"textord",htmlBuilder(t,e){return oXe(t,e,"textord")},mathmlBuilder(t,e){var i=Tw(t.text,t.mode,e),n=bZt(t,e)||"normal",r;return t.mode==="text"?r=new or("mtext",[i]):/[0-9]/.test(t.text)?r=new or("mn",[i]):t.text==="\\prime"?r=new or("mo",[i]):r=new or("mi",[i]),n!==d_i[r.type]&&r.setAttribute("mathvariant",n),r}});var f7e={"\\nobreak":"nobreak","\\allowbreak":"allowbreak"},C7e={" ":{},"\\ ":{},"~":{className:"nobreak"},"\\space":{},"\\nobreakspace":{className:"nobreak"}};_E({type:"spacing",htmlBuilder(t,e){if(C7e.hasOwnProperty(t.text)){var i=C7e[t.text].className||"";if(t.mode==="text"){var n=oXe(t,e,"textord");return n.classes.push(i),n}else return Un(["mspace",i],[fZt(t.text,t.mode,e)],e)}else{if(f7e.hasOwnProperty(t.text))return Un(["mspace",f7e[t.text]],[],e);throw new es('Unknown type of space "'+t.text+'"')}},mathmlBuilder(t,e){var i;if(C7e.hasOwnProperty(t.text))i=new or("mtext",[new up(" ")]);else{if(f7e.hasOwnProperty(t.text))return new or("mspace");throw new es('Unknown type of space "'+t.text+'"')}return i}});var E$t=()=>{var t=new or("mtd",[]);return t.setAttribute("width","50%"),t};_E({type:"tag",mathmlBuilder(t,e){var i=new or("mtable",[new or("mtr",[E$t(),new or("mtd",[ND(t.body,e)]),E$t(),new or("mtd",[ND(t.tag,e)])])]);return i.setAttribute("width","100%"),i}});var J$t={"\\text":void 0,"\\textrm":"textrm","\\textsf":"textsf","\\texttt":"texttt","\\textnormal":"textrm"},_$t={"\\textbf":"textbf","\\textmd":"textmd"},GEr={"\\textit":"textit","\\textup":"textup"},j$t=(t,e)=>{var i=t.font;if(i){if(J$t[i])return e.withTextFontFamily(J$t[i]);if(_$t[i])return e.withTextFontWeight(_$t[i]);if(i==="\\emph")return e.fontShape==="textit"?e.withTextFontShape("textup"):e.withTextFontShape("textit")}else return e;return e.withTextFontShape(GEr[i])};jr({type:"text",names:["\\text","\\textrm","\\textsf","\\texttt","\\textnormal","\\textbf","\\textmd","\\textit","\\textup","\\emph"],props:{numArgs:1,argTypes:["text"],allowedInArgument:!0,allowedInText:!0},handler(t,e){var{parser:i,funcName:n}=t,r=e[0];return{type:"text",mode:i.mode,body:xm(r),font:n}},htmlBuilder(t,e){var i=j$t(t,e),n=rC(t.body,i,!0);return Un(["mord","text"],n,i)},mathmlBuilder(t,e){var i=j$t(t,e);return ND(t.body,i)}});jr({type:"underline",names:["\\underline"],props:{numArgs:1,allowedInText:!0},handler(t,e){var{parser:i}=t;return{type:"underline",mode:i.mode,body:e[0]}},htmlBuilder(t,e){var i=Og(t.body,e),n=B6("underline-line",e),r=e.fontMetrics().defaultRuleThickness,o=jg({positionType:"top",positionData:i.height,children:[{type:"kern",size:r},{type:"elem",elem:n},{type:"kern",size:3*r},{type:"elem",elem:i}]});return Un(["mord","underline"],[o],e)},mathmlBuilder(t,e){var i=new or("mo",[new up("‾")]);i.setAttribute("stretchy","true");var n=new or("munder",[ac(t.body,e),i]);return n.setAttribute("accentunder","true"),n}});jr({type:"vcenter",names:["\\vcenter"],props:{numArgs:1,argTypes:["original"],allowedInText:!1},handler(t,e){var{parser:i}=t;return{type:"vcenter",mode:i.mode,body:e[0]}},htmlBuilder(t,e){var i=Og(t.body,e),n=e.fontMetrics().axisHeight,r=.5*(i.height-n-(i.depth+n));return jg({positionType:"shift",positionData:r,children:[{type:"elem",elem:i}]})},mathmlBuilder(t,e){var i=new or("mpadded",[ac(t.body,e)],["vcenter"]);return new or("mrow",[i])}});jr({type:"verb",names:["\\verb"],props:{numArgs:0,allowedInText:!0},handler(t,e,i){throw new es("\\verb ended by end of line instead of matching delimiter")},htmlBuilder(t,e){for(var i=O$t(t),n=[],r=e.havingStyle(e.style.text()),o=0;o<i.length;o++){var s=i[o];s==="~"&&(s="\\textasciitilde"),n.push(_0(s,"Typewriter-Regular",t.mode,r,["mord","texttt"]))}return Un(["mord","text"].concat(r.sizingClasses(e)),RJi(n),r)},mathmlBuilder(t,e){var i=new up(O$t(t)),n=new or("mtext",[i]);return n.setAttribute("mathvariant","monospace"),n}});var O$t=t=>t.body.replace(/ /g,t.star?"␣":" "),xEr=FJi;ft("\\noexpand",function(t){var e=t.popToken();return t.isExpandable(e.text)&&(e.noexpand=!0,e.treatAsRelax=!0),{tokens:[e],numArgs:0}});ft("\\expandafter",function(t){var e=t.popToken();return t.expandOnce(!0),{tokens:[e],numArgs:0}});ft("\\@firstoftwo",function(t){var e=t.consumeArgs(2);return{tokens:e[0],numArgs:0}});ft("\\@secondoftwo",function(t){var e=t.consumeArgs(2);return{tokens:e[1],numArgs:0}});ft("\\@ifnextchar",function(t){var e=t.consumeArgs(3);t.consumeSpaces();var i=t.future();return e[0].length===1&&e[0][0].text===i.text?{tokens:e[1],numArgs:0}:{tokens:e[2],numArgs:0}});ft("\\@ifstar","\\@ifnextchar *{\\@firstoftwo{#1}}");ft("\\TextOrMath",function(t){var e=t.consumeArgs(2);return t.mode==="text"?{tokens:e[0],numArgs:0}:{tokens:e[1],numArgs:0}});var P$t={0:0,1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:8,9:9,a:10,A:10,b:11,B:11,c:12,C:12,d:13,D:13,e:14,E:14,f:15,F:15};ft("\\char",function(t){var e=t.popToken(),i,n=0;if(e.text==="'")i=8,e=t.popToken();else if(e.text==='"')i=16,e=t.popToken();else if(e.text==="`")if(e=t.popToken(),e.text[0]==="\\")n=e.text.charCodeAt(1);else{if(e.text==="EOF")throw new es("\\char` missing argument");n=e.text.charCodeAt(0)}else i=10;if(i){if(n=P$t[e.text],n==null||n>=i)throw new es("Invalid base-"+i+" digit "+e.text);for(var r;(r=P$t[t.future().text])!=null&&r<i;)n*=i,n+=r,t.popToken()}return"\\@char{"+n+"}"});var NZt=(t,e,i,n)=>{var r=t.consumeArg().tokens;if(r.length!==1)throw new es("\\newcommand's first argument must be a macro name");var o=r[0].text,s=t.isDefined(o);if(s&&!e)throw new es("\\newcommand{"+o+"} attempting to redefine "+(o+"; use \\renewcommand"));if(!s&&!i)throw new es("\\renewcommand{"+o+"} when command "+o+" does not yet exist; use \\newcommand");var a=0;if(r=t.consumeArg().tokens,r.length===1&&r[0].text==="["){for(var l="",g=t.expandNextToken();g.text!=="]"&&g.text!=="EOF";)l+=g.text,g=t.expandNextToken();if(!l.match(/^\s*[0-9]+\s*$/))throw new es("Invalid number of arguments: "+l);a=parseInt(l),r=t.consumeArg().tokens}return s&&n||t.macros.set(o,{tokens:r,numArgs:a}),""};ft("\\newcommand",t=>NZt(t,!1,!0,!1));ft("\\renewcommand",t=>NZt(t,!0,!1,!1));ft("\\providecommand",t=>NZt(t,!0,!0,!0));ft("\\message",t=>{var e=t.consumeArgs(1)[0];return console.log(e.reverse().map(i=>i.text).join("")),""});ft("\\errmessage",t=>{var e=t.consumeArgs(1)[0];return console.error(e.reverse().map(i=>i.text).join("")),""});ft("\\show",t=>{var e=t.popToken(),i=e.text;return console.log(e,t.macros.get(i),xEr[i],hp.math[i],hp.text[i]),""});ft("\\bgroup","{");ft("\\egroup","}");ft("~","\\nobreakspace");ft("\\lq","`");ft("\\rq","'");ft("\\aa","\\r a");ft("\\AA","\\r A");ft("\\textcopyright","\\html@mathml{\\textcircled{c}}{\\char`©}");ft("\\copyright","\\TextOrMath{\\textcopyright}{\\text{\\textcopyright}}");ft("\\textregistered","\\html@mathml{\\textcircled{\\scriptsize R}}{\\char`®}");ft("ℬ","\\mathscr{B}");ft("ℰ","\\mathscr{E}");ft("ℱ","\\mathscr{F}");ft("ℋ","\\mathscr{H}");ft("ℐ","\\mathscr{I}");ft("ℒ","\\mathscr{L}");ft("ℳ","\\mathscr{M}");ft("ℛ","\\mathscr{R}");ft("ℭ","\\mathfrak{C}");ft("ℌ","\\mathfrak{H}");ft("ℨ","\\mathfrak{Z}");ft("\\Bbbk","\\Bbb{k}");ft("\\llap","\\mathllap{\\textrm{#1}}");ft("\\rlap","\\mathrlap{\\textrm{#1}}");ft("\\clap","\\mathclap{\\textrm{#1}}");ft("\\mathstrut","\\vphantom{(}");ft("\\underbar","\\underline{\\text{#1}}");ft("\\not",'\\html@mathml{\\mathrel{\\mathrlap\\@not}\\nobreak}{\\char"338}');ft("\\neq","\\html@mathml{\\mathrel{\\not=}}{\\mathrel{\\char`≠}}");ft("\\ne","\\neq");ft("≠","\\neq");ft("\\notin","\\html@mathml{\\mathrel{{\\in}\\mathllap{/\\mskip1mu}}}{\\mathrel{\\char`∉}}");ft("∉","\\notin");ft("≘","\\html@mathml{\\mathrel{=\\kern{-1em}\\raisebox{0.4em}{$\\scriptsize\\frown$}}}{\\mathrel{\\char`≘}}");ft("≙","\\html@mathml{\\stackrel{\\tiny\\wedge}{=}}{\\mathrel{\\char`≘}}");ft("≚","\\html@mathml{\\stackrel{\\tiny\\vee}{=}}{\\mathrel{\\char`≚}}");ft("≛","\\html@mathml{\\stackrel{\\scriptsize\\star}{=}}{\\mathrel{\\char`≛}}");ft("≝","\\html@mathml{\\stackrel{\\tiny\\mathrm{def}}{=}}{\\mathrel{\\char`≝}}");ft("≞","\\html@mathml{\\stackrel{\\tiny\\mathrm{m}}{=}}{\\mathrel{\\char`≞}}");ft("≟","\\html@mathml{\\stackrel{\\tiny?}{=}}{\\mathrel{\\char`≟}}");ft("⟂","\\perp");ft("‼","\\mathclose{!\\mkern-0.8mu!}");ft("∌","\\notni");ft("⌜","\\ulcorner");ft("⌝","\\urcorner");ft("⌞","\\llcorner");ft("⌟","\\lrcorner");ft("©","\\copyright");ft("®","\\textregistered");ft("\\ulcorner",'\\html@mathml{\\@ulcorner}{\\mathop{\\char"231c}}');ft("\\urcorner",'\\html@mathml{\\@urcorner}{\\mathop{\\char"231d}}');ft("\\llcorner",'\\html@mathml{\\@llcorner}{\\mathop{\\char"231e}}');ft("\\lrcorner",'\\html@mathml{\\@lrcorner}{\\mathop{\\char"231f}}');ft("\\vdots","{\\varvdots\\rule{0pt}{15pt}}");ft("⋮","\\vdots");ft("\\varGamma","\\mathit{\\Gamma}");ft("\\varDelta","\\mathit{\\Delta}");ft("\\varTheta","\\mathit{\\Theta}");ft("\\varLambda","\\mathit{\\Lambda}");ft("\\varXi","\\mathit{\\Xi}");ft("\\varPi","\\mathit{\\Pi}");ft("\\varSigma","\\mathit{\\Sigma}");ft("\\varUpsilon","\\mathit{\\Upsilon}");ft("\\varPhi","\\mathit{\\Phi}");ft("\\varPsi","\\mathit{\\Psi}");ft("\\varOmega","\\mathit{\\Omega}");ft("\\substack","\\begin{subarray}{c}#1\\end{subarray}");ft("\\colon","\\nobreak\\mskip2mu\\mathpunct{}\\mathchoice{\\mkern-3mu}{\\mkern-3mu}{}{}{:}\\mskip6mu\\relax");ft("\\boxed","\\fbox{$\\displaystyle{#1}$}");ft("\\iff","\\DOTSB\\;\\Longleftrightarrow\\;");ft("\\implies","\\DOTSB\\;\\Longrightarrow\\;");ft("\\impliedby","\\DOTSB\\;\\Longleftarrow\\;");ft("\\dddot","{\\overset{\\raisebox{-0.1ex}{\\normalsize ...}}{#1}}");ft("\\ddddot","{\\overset{\\raisebox{-0.1ex}{\\normalsize ....}}{#1}}");var U$t={",":"\\dotsc","\\not":"\\dotsb","+":"\\dotsb","=":"\\dotsb","<":"\\dotsb",">":"\\dotsb","-":"\\dotsb","*":"\\dotsb",":":"\\dotsb","\\DOTSB":"\\dotsb","\\coprod":"\\dotsb","\\bigvee":"\\dotsb","\\bigwedge":"\\dotsb","\\biguplus":"\\dotsb","\\bigcap":"\\dotsb","\\bigcup":"\\dotsb","\\prod":"\\dotsb","\\sum":"\\dotsb","\\bigotimes":"\\dotsb","\\bigoplus":"\\dotsb","\\bigodot":"\\dotsb","\\bigsqcup":"\\dotsb","\\And":"\\dotsb","\\longrightarrow":"\\dotsb","\\Longrightarrow":"\\dotsb","\\longleftarrow":"\\dotsb","\\Longleftarrow":"\\dotsb","\\longleftrightarrow":"\\dotsb","\\Longleftrightarrow":"\\dotsb","\\mapsto":"\\dotsb","\\longmapsto":"\\dotsb","\\hookrightarrow":"\\dotsb","\\doteq":"\\dotsb","\\mathbin":"\\dotsb","\\mathrel":"\\dotsb","\\relbar":"\\dotsb","\\Relbar":"\\dotsb","\\xrightarrow":"\\dotsb","\\xleftarrow":"\\dotsb","\\DOTSI":"\\dotsi","\\int":"\\dotsi","\\oint":"\\dotsi","\\iint":"\\dotsi","\\iiint":"\\dotsi","\\iiiint":"\\dotsi","\\idotsint":"\\dotsi","\\DOTSX":"\\dotsx"},NEr=new Set(["bin","rel"]);ft("\\dots",function(t){var e="\\dotso",i=t.expandAfterFuture().text;return i in U$t?e=U$t[i]:(i.slice(0,4)==="\\not"||i in hp.math&&NEr.has(hp.math[i].group))&&(e="\\dotsb"),e});var BZt={")":!0,"]":!0,"\\rbrack":!0,"\\}":!0,"\\rbrace":!0,"\\rangle":!0,"\\rceil":!0,"\\rfloor":!0,"\\rgroup":!0,"\\rmoustache":!0,"\\right":!0,"\\bigr":!0,"\\biggr":!0,"\\Bigr":!0,"\\Biggr":!0,$:!0,";":!0,".":!0,",":!0};ft("\\dotso",function(t){var e=t.future().text;return e in BZt?"\\ldots\\,":"\\ldots"});ft("\\dotsc",function(t){var e=t.future().text;return e in BZt&&e!==","?"\\ldots\\,":"\\ldots"});ft("\\cdots",function(t){var e=t.future().text;return e in BZt?"\\@cdots\\,":"\\@cdots"});ft("\\dotsb","\\cdots");ft("\\dotsm","\\cdots");ft("\\dotsi","\\!\\cdots");ft("\\dotsx","\\ldots\\,");ft("\\DOTSI","\\relax");ft("\\DOTSB","\\relax");ft("\\DOTSX","\\relax");ft("\\tmspace","\\TextOrMath{\\kern#1#3}{\\mskip#1#2}\\relax");ft("\\,","\\tmspace+{3mu}{.1667em}");ft("\\thinspace","\\,");ft("\\>","\\mskip{4mu}");ft("\\:","\\tmspace+{4mu}{.2222em}");ft("\\medspace","\\:");ft("\\;","\\tmspace+{5mu}{.2777em}");ft("\\thickspace","\\;");ft("\\!","\\tmspace-{3mu}{.1667em}");ft("\\negthinspace","\\!");ft("\\negmedspace","\\tmspace-{4mu}{.2222em}");ft("\\negthickspace","\\tmspace-{5mu}{.277em}");ft("\\enspace","\\kern.5em ");ft("\\enskip","\\hskip.5em\\relax");ft("\\quad","\\hskip1em\\relax");ft("\\qquad","\\hskip2em\\relax");ft("\\tag","\\@ifstar\\tag@literal\\tag@paren");ft("\\tag@paren","\\tag@literal{({#1})}");ft("\\tag@literal",t=>{if(t.macros.get("\\df@tag"))throw new es("Multiple \\tag");return"\\gdef\\df@tag{\\text{#1}}"});ft("\\bmod","\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}\\mathbin{\\rm mod}\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}");ft("\\pod","\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern8mu}{\\mkern8mu}{\\mkern8mu}(#1)");ft("\\pmod","\\pod{{\\rm mod}\\mkern6mu#1}");ft("\\mod","\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern12mu}{\\mkern12mu}{\\mkern12mu}{\\rm mod}\\,\\,#1");ft("\\newline","\\\\\\relax");ft("\\TeX","\\textrm{\\html@mathml{T\\kern-.1667em\\raisebox{-.5ex}{E}\\kern-.125emX}{TeX}}");var I_i=Ir(fR["Main-Regular"][84][1]-.7*fR["Main-Regular"][65][1]);ft("\\LaTeX","\\textrm{\\html@mathml{"+("L\\kern-.36em\\raisebox{"+I_i+"}{\\scriptstyle A}")+"\\kern-.15em\\TeX}{LaTeX}}");ft("\\KaTeX","\\textrm{\\html@mathml{"+("K\\kern-.17em\\raisebox{"+I_i+"}{\\scriptstyle A}")+"\\kern-.15em\\TeX}{KaTeX}}");ft("\\hspace","\\@ifstar\\@hspacer\\@hspace");ft("\\@hspace","\\hskip #1\\relax");ft("\\@hspacer","\\rule{0pt}{0pt}\\hskip #1\\relax");ft("\\ordinarycolon",":");ft("\\vcentcolon","\\mathrel{\\mathop\\ordinarycolon}");ft("\\dblcolon",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-.9mu}\\vcentcolon}}{\\mathop{\\char"2237}}');ft("\\coloneqq",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2254}}');ft("\\Coloneqq",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2237\\char"3d}}');ft("\\coloneq",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"3a\\char"2212}}');ft("\\Coloneq",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"2237\\char"2212}}');ft("\\eqqcolon",'\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2255}}');ft("\\Eqqcolon",'\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"3d\\char"2237}}');ft("\\eqcolon",'\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2239}}');ft("\\Eqcolon",'\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"2212\\char"2237}}');ft("\\colonapprox",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"3a\\char"2248}}');ft("\\Colonapprox",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"2237\\char"2248}}');ft("\\colonsim",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"3a\\char"223c}}');ft("\\Colonsim",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"2237\\char"223c}}');ft("∷","\\dblcolon");ft("∹","\\eqcolon");ft("≔","\\coloneqq");ft("≕","\\eqqcolon");ft("⩴","\\Coloneqq");ft("\\ratio","\\vcentcolon");ft("\\coloncolon","\\dblcolon");ft("\\colonequals","\\coloneqq");ft("\\coloncolonequals","\\Coloneqq");ft("\\equalscolon","\\eqqcolon");ft("\\equalscoloncolon","\\Eqqcolon");ft("\\colonminus","\\coloneq");ft("\\coloncolonminus","\\Coloneq");ft("\\minuscolon","\\eqcolon");ft("\\minuscoloncolon","\\Eqcolon");ft("\\coloncolonapprox","\\Colonapprox");ft("\\coloncolonsim","\\Colonsim");ft("\\simcolon","\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\vcentcolon}");ft("\\simcoloncolon","\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\dblcolon}");ft("\\approxcolon","\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\vcentcolon}");ft("\\approxcoloncolon","\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\dblcolon}");ft("\\notni","\\html@mathml{\\not\\ni}{\\mathrel{\\char`∌}}");ft("\\limsup","\\DOTSB\\operatorname*{lim\\,sup}");ft("\\liminf","\\DOTSB\\operatorname*{lim\\,inf}");ft("\\injlim","\\DOTSB\\operatorname*{inj\\,lim}");ft("\\projlim","\\DOTSB\\operatorname*{proj\\,lim}");ft("\\varlimsup","\\DOTSB\\operatorname*{\\overline{lim}}");ft("\\varliminf","\\DOTSB\\operatorname*{\\underline{lim}}");ft("\\varinjlim","\\DOTSB\\operatorname*{\\underrightarrow{lim}}");ft("\\varprojlim","\\DOTSB\\operatorname*{\\underleftarrow{lim}}");ft("\\gvertneqq","\\html@mathml{\\@gvertneqq}{≩}");ft("\\lvertneqq","\\html@mathml{\\@lvertneqq}{≨}");ft("\\ngeqq","\\html@mathml{\\@ngeqq}{≱}");ft("\\ngeqslant","\\html@mathml{\\@ngeqslant}{≱}");ft("\\nleqq","\\html@mathml{\\@nleqq}{≰}");ft("\\nleqslant","\\html@mathml{\\@nleqslant}{≰}");ft("\\nshortmid","\\html@mathml{\\@nshortmid}{∤}");ft("\\nshortparallel","\\html@mathml{\\@nshortparallel}{∦}");ft("\\nsubseteqq","\\html@mathml{\\@nsubseteqq}{⊈}");ft("\\nsupseteqq","\\html@mathml{\\@nsupseteqq}{⊉}");ft("\\varsubsetneq","\\html@mathml{\\@varsubsetneq}{⊊}");ft("\\varsubsetneqq","\\html@mathml{\\@varsubsetneqq}{⫋}");ft("\\varsupsetneq","\\html@mathml{\\@varsupsetneq}{⊋}");ft("\\varsupsetneqq","\\html@mathml{\\@varsupsetneqq}{⫌}");ft("\\imath","\\html@mathml{\\@imath}{ı}");ft("\\jmath","\\html@mathml{\\@jmath}{ȷ}");ft("\\llbracket","\\html@mathml{\\mathopen{[\\mkern-3.2mu[}}{\\mathopen{\\char`⟦}}");ft("\\rrbracket","\\html@mathml{\\mathclose{]\\mkern-3.2mu]}}{\\mathclose{\\char`⟧}}");ft("⟦","\\llbracket");ft("⟧","\\rrbracket");ft("\\lBrace","\\html@mathml{\\mathopen{\\{\\mkern-3.2mu[}}{\\mathopen{\\char`⦃}}");ft("\\rBrace","\\html@mathml{\\mathclose{]\\mkern-3.2mu\\}}}{\\mathclose{\\char`⦄}}");ft("⦃","\\lBrace");ft("⦄","\\rBrace");ft("\\minuso","\\mathbin{\\html@mathml{{\\mathrlap{\\mathchoice{\\kern{0.145em}}{\\kern{0.145em}}{\\kern{0.1015em}}{\\kern{0.0725em}}\\circ}{-}}}{\\char`⦵}}");ft("⦵","\\minuso");ft("\\darr","\\downarrow");ft("\\dArr","\\Downarrow");ft("\\Darr","\\Downarrow");ft("\\lang","\\langle");ft("\\rang","\\rangle");ft("\\uarr","\\uparrow");ft("\\uArr","\\Uparrow");ft("\\Uarr","\\Uparrow");ft("\\N","\\mathbb{N}");ft("\\R","\\mathbb{R}");ft("\\Z","\\mathbb{Z}");ft("\\alef","\\aleph");ft("\\alefsym","\\aleph");ft("\\Alpha","\\mathrm{A}");ft("\\Beta","\\mathrm{B}");ft("\\bull","\\bullet");ft("\\Chi","\\mathrm{X}");ft("\\clubs","\\clubsuit");ft("\\cnums","\\mathbb{C}");ft("\\Complex","\\mathbb{C}");ft("\\Dagger","\\ddagger");ft("\\diamonds","\\diamondsuit");ft("\\empty","\\emptyset");ft("\\Epsilon","\\mathrm{E}");ft("\\Eta","\\mathrm{H}");ft("\\exist","\\exists");ft("\\harr","\\leftrightarrow");ft("\\hArr","\\Leftrightarrow");ft("\\Harr","\\Leftrightarrow");ft("\\hearts","\\heartsuit");ft("\\image","\\Im");ft("\\infin","\\infty");ft("\\Iota","\\mathrm{I}");ft("\\isin","\\in");ft("\\Kappa","\\mathrm{K}");ft("\\larr","\\leftarrow");ft("\\lArr","\\Leftarrow");ft("\\Larr","\\Leftarrow");ft("\\lrarr","\\leftrightarrow");ft("\\lrArr","\\Leftrightarrow");ft("\\Lrarr","\\Leftrightarrow");ft("\\Mu","\\mathrm{M}");ft("\\natnums","\\mathbb{N}");ft("\\Nu","\\mathrm{N}");ft("\\Omicron","\\mathrm{O}");ft("\\plusmn","\\pm");ft("\\rarr","\\rightarrow");ft("\\rArr","\\Rightarrow");ft("\\Rarr","\\Rightarrow");ft("\\real","\\Re");ft("\\reals","\\mathbb{R}");ft("\\Reals","\\mathbb{R}");ft("\\Rho","\\mathrm{P}");ft("\\sdot","\\cdot");ft("\\sect","\\S");ft("\\spades","\\spadesuit");ft("\\sub","\\subset");ft("\\sube","\\subseteq");ft("\\supe","\\supseteq");ft("\\Tau","\\mathrm{T}");ft("\\thetasym","\\vartheta");ft("\\weierp","\\wp");ft("\\Zeta","\\mathrm{Z}");ft("\\argmin","\\DOTSB\\operatorname*{arg\\,min}");ft("\\argmax","\\DOTSB\\operatorname*{arg\\,max}");ft("\\plim","\\DOTSB\\mathop{\\operatorname{plim}}\\limits");ft("\\bra","\\mathinner{\\langle{#1}|}");ft("\\ket","\\mathinner{|{#1}\\rangle}");ft("\\braket","\\mathinner{\\langle{#1}\\rangle}");ft("\\Bra","\\left\\langle#1\\right|");ft("\\Ket","\\left|#1\\right\\rangle");var h_i=t=>e=>{var i=e.consumeArg().tokens,n=e.consumeArg().tokens,r=e.consumeArg().tokens,o=e.consumeArg().tokens,s=e.macros.get("|"),a=e.macros.get("\\|");e.macros.beginGroup();var l=c=>d=>{t&&(d.macros.set("|",s),r.length&&d.macros.set("\\|",a));var I=c;if(!c&&r.length){var h=d.future();h.text==="|"&&(d.popToken(),I=!0)}return{tokens:I?r:n,numArgs:0}};e.macros.set("|",l(!1)),r.length&&e.macros.set("\\|",l(!0));var g=e.consumeArg().tokens,u=e.expandTokens([...o,...g,...i]);return e.macros.endGroup(),{tokens:u.reverse(),numArgs:0}};ft("\\bra@ket",h_i(!1));ft("\\bra@set",h_i(!0));ft("\\Braket","\\bra@ket{\\left\\langle}{\\,\\middle\\vert\\,}{\\,\\middle\\vert\\,}{\\right\\rangle}");ft("\\Set","\\bra@set{\\left\\{\\:}{\\;\\middle\\vert\\;}{\\;\\middle\\Vert\\;}{\\:\\right\\}}");ft("\\set","\\bra@set{\\{\\,}{\\mid}{}{\\,\\}}");ft("\\angln","{\\angl n}");ft("\\blue","\\textcolor{##6495ed}{#1}");ft("\\orange","\\textcolor{##ffa500}{#1}");ft("\\pink","\\textcolor{##ff00af}{#1}");ft("\\red","\\textcolor{##df0030}{#1}");ft("\\green","\\textcolor{##28ae7b}{#1}");ft("\\gray","\\textcolor{gray}{#1}");ft("\\purple","\\textcolor{##9d38bd}{#1}");ft("\\blueA","\\textcolor{##ccfaff}{#1}");ft("\\blueB","\\textcolor{##80f6ff}{#1}");ft("\\blueC","\\textcolor{##63d9ea}{#1}");ft("\\blueD","\\textcolor{##11accd}{#1}");ft("\\blueE","\\textcolor{##0c7f99}{#1}");ft("\\tealA","\\textcolor{##94fff5}{#1}");ft("\\tealB","\\textcolor{##26edd5}{#1}");ft("\\tealC","\\textcolor{##01d1c1}{#1}");ft("\\tealD","\\textcolor{##01a995}{#1}");ft("\\tealE","\\textcolor{##208170}{#1}");ft("\\greenA","\\textcolor{##b6ffb0}{#1}");ft("\\greenB","\\textcolor{##8af281}{#1}");ft("\\greenC","\\textcolor{##74cf70}{#1}");ft("\\greenD","\\textcolor{##1fab54}{#1}");ft("\\greenE","\\textcolor{##0d923f}{#1}");ft("\\goldA","\\textcolor{##ffd0a9}{#1}");ft("\\goldB","\\textcolor{##ffbb71}{#1}");ft("\\goldC","\\textcolor{##ff9c39}{#1}");ft("\\goldD","\\textcolor{##e07d10}{#1}");ft("\\goldE","\\textcolor{##a75a05}{#1}");ft("\\redA","\\textcolor{##fca9a9}{#1}");ft("\\redB","\\textcolor{##ff8482}{#1}");ft("\\redC","\\textcolor{##f9685d}{#1}");ft("\\redD","\\textcolor{##e84d39}{#1}");ft("\\redE","\\textcolor{##bc2612}{#1}");ft("\\maroonA","\\textcolor{##ffbde0}{#1}");ft("\\maroonB","\\textcolor{##ff92c6}{#1}");ft("\\maroonC","\\textcolor{##ed5fa6}{#1}");ft("\\maroonD","\\textcolor{##ca337c}{#1}");ft("\\maroonE","\\textcolor{##9e034e}{#1}");ft("\\purpleA","\\textcolor{##ddd7ff}{#1}");ft("\\purpleB","\\textcolor{##c6b9fc}{#1}");ft("\\purpleC","\\textcolor{##aa87ff}{#1}");ft("\\purpleD","\\textcolor{##7854ab}{#1}");ft("\\purpleE","\\textcolor{##543b78}{#1}");ft("\\mintA","\\textcolor{##f5f9e8}{#1}");ft("\\mintB","\\textcolor{##edf2df}{#1}");ft("\\mintC","\\textcolor{##e0e5cc}{#1}");ft("\\grayA","\\textcolor{##f6f7f7}{#1}");ft("\\grayB","\\textcolor{##f0f1f2}{#1}");ft("\\grayC","\\textcolor{##e3e5e6}{#1}");ft("\\grayD","\\textcolor{##d6d8da}{#1}");ft("\\grayE","\\textcolor{##babec2}{#1}");ft("\\grayF","\\textcolor{##888d93}{#1}");ft("\\grayG","\\textcolor{##626569}{#1}");ft("\\grayH","\\textcolor{##3b3e40}{#1}");ft("\\grayI","\\textcolor{##21242c}{#1}");ft("\\kaBlue","\\textcolor{##314453}{#1}");ft("\\kaGreen","\\textcolor{##71B307}{#1}");typeof document<"u"&&document.compatMode!=="CSS1Compat"&&typeof console<"u"&&console.warn("Warning: KaTeX doesn't work in quirks mode. Make sure your website has a suitable doctype.");var SZt=fe.createContext(null);SZt.displayName="CoordinateContext";
var BEr=SZt;


var{round:Q$t,ceil:$$t,floor:q$t,log2:eqt}=Math,MZt=fe.createContext({xPanes:[],yPanes:[],xPaneRange:[0,0],yPaneRange:[0,0]});MZt.displayName="PaneContext";

f_i.displayName="PaneManager";var SEr=f_i,ti;(t=>{function e(v,G){return[v[0]+G[0],v[1]+G[1]]}t.add=e;function i(v,G){return[v[0]-G[0],v[1]-G[1]]}t.sub=i;function n(v){return Math.sqrt(v[0]*v[0]+v[1]*v[1])}t.mag=n;function r(v){return[-v[1],v[0]]}t.normal=r;function o(v,G,w){const x=i(G,v),N=n(x);return e(v,s(x,w*N))}t.lerp=o;function s(v,G){const w=n(v);return l(v,G/w)}t.withMag=s;function a(v){return s(v,1)}t.normalize=a;function l(v,G){return[v[0]*G,v[1]*G]}t.scale=l;function g(v,G){return[v[0]*G[0]+v[1]*G[1]+G[2],v[0]*G[3]+v[1]*G[4]+G[5]]}t.transform=g;function u(v,G){return MH(v[0]*G[0]+v[1]*G[3],v[3]*G[0]+v[4]*G[3],v[0]*G[1]+v[1]*G[4],v[3]*G[1]+v[4]*G[4],v[0]*G[2]+v[1]*G[5]+v[2],v[3]*G[2]+v[4]*G[5]+v[5])}t.matrixMult=u;function c(v,G){const w=Math.cos(G),x=Math.sin(G);return[v[0]*w-v[1]*x,v[0]*x+v[1]*w]}t.rotate=c;function d(v,G,w){const x=i(v,G);return e(G,c(x,w))}t.rotateAbout=d;function I(v,G){return o(v,G,.5)}t.midpoint=I;function h(v,G){return Math.sqrt(m(v,G))}t.dist=h;function m(v,G){return Math.pow(G[0]-v[0],2)+Math.pow(G[1]-v[1],2)}t.squareDist=m;function p(v,G){return v[0]*G[0]+v[1]*G[1]}t.dot=p;function f(v){return v[0]*v[4]-v[3]*v[1]}t.det=f;function C(v){const G=f(v);if(!G)return null;const w=1/G,x=v[0],N=v[1],S=v[2],M=v[3],R=v[4],Y=v[5];return MH(w*R,w*-M,w*-N,w*x,w*(Y*N-S*R),w*(-Y*x+S*M))}t.matrixInvert=C;function A(v=null){const G=v||MH();return{mult:w=>A(u(w,G)),translate:(w,x)=>A(u(MH(1,0,0,1,w,x),G)),rotate:w=>{const x=Math.cos(w),N=Math.sin(w);return A(u(MH(x,N,-N,x),G))},scale:(w,x)=>A(u(MH(w,0,0,x),G)),shear:(w,x)=>A(u(MH(1,x,w,1),G)),get:()=>[...G]}}t.matrixBuilder=A;function b(v){const[G,w,x,N,S,M]=v;return`matrix(${G}, ${N}, ${w}, ${S}, ${x}, ${M})`}t.toCSS=b,t.identity=A().get()})(ti||(ti={}));
var WZt=fe.createContext(null);WZt.displayName="TransformContext";
var RZt=fe.createContext({xSpan:0,ySpan:0});RZt.displayName="SpanContext";


var C_i=fe.createContext({overrideHeight:void 0});C_i.Provider;
A_i.displayName="Debug.ViewportInfo";var mY={foreground:"var(--mafs-fg)",pink:"var(--mafs-pink)"};

var b_i=fe.forwardRef((t,e)=>{const{color:i=mY.pink,ringRadiusPx:n=15,dragging:r,point:o}=t,{viewTransform:s,userTransform:a}=Ba(),l=fe.useMemo(()=>ti.matrixMult(s,a),[s,a]),[g,u]=ti.transform(o,l);return F.jsxs("g",{ref:e,style:{"--movable-point-color":i,"--movable-point-ring-size":`${n}px`},className:`mafs-movable-point ${r?"mafs-movable-point-dragging":""}`,tabIndex:0,children:[F.jsx("circle",{className:"mafs-movable-point-hitbox",r:30,cx:g,cy:u}),F.jsx("circle",{className:"mafs-movable-point-focus",r:n+1,cx:g,cy:u}),F.jsx("circle",{className:"mafs-movable-point-ring",r:n,cx:g,cy:u}),F.jsx("circle",{className:"mafs-movable-point-point",r:6,cx:g,cy:u})]})});b_i.displayName="MovablePointDisplay";
Dde.displayName="MovablePoint";
y_i.displayName="Ellipse";

SC.displayName="Polygon";var VEr={ViewportInfo:A_i};

mXe.displayName="Mafs";var DEr=t=>F.jsxs(F.Fragment,{children:[t,t<0&&F.jsx("tspan",{visibility:"hidden",children:"-"})]}),tqt={axis:!0,lines:1,labels:DEr};
Z_i.displayName="CartesianCoordinates.XLabels";
w_i.displayName="CartesianCoordinates.YLabels";var XEr=0;
G_i.displayName="Coordinates.Cartesian";
Fde(0,2*Math.PI,Math.PI/12);var kZt={Cartesian:G_i},iqt=()=>1;
N_i.displayName="Plot.VectorField";

var zEr={VectorField:N_i};
B_i.displayName="Line.ThroughPoints";
S_i.displayName="Line.Segment";var im={ThroughPoints:B_i,Segment:S_i};
kV.displayName="Polyline";
Lf.displayName="Point";var KEr=0;
uF.displayName="Vector";
JI.displayName="Text";
const EEr=Object.assign({"./art/cabin.svg":NKr,"./art/gorge.svg":BKr,"./art/survey-drone.svg":SKr});





const fre=t=>t.every(Number.isFinite),iie=t=>t.every(fre)&&t.length?"M"+t.map(([e,i])=>e.toFixed(2)+","+i.toFixed(2)).join("L"):"",M_i=new WeakMap;



const QEr=new Vt(0,0,1),wye=new Vt;










const oJr=new WeakMap;

const aqt=new WeakMap;
const Gye=t=>t!==void 0&&Number.isFinite(t)?Math.abs(t)<1e-12?"0":String(Number(t.toPrecision(4))):"—";
const lqt=[{key:"2d",label:"2D"},{key:"3d",label:"3D"},{key:"split",label:"Split"}];


var YZt=voi();const V_i=fe.createContext(null),cJr=fe.createContext(()=>{});
const VZt={x:0,y:0,scale:1},pXe=uX(()=>VZt),qGe=()=>pXe.setState(VZt,!0);







const xye={mode:"learn",records:{}};







const nie=new WeakMap;let Rae;










const CR="#536172",nx="#243145",KS="#c5d0d8",e1e="#f5ad5b";
const T_i=t=>Array.from({length:t},(e,i)=>i);








const BJr=[["Road test","Look down on the straight lanes. Follow each car’s distance across to its time trace.","d-windows d-reading"],["Timing gates","Two sightings give a distance and a time interval.","d-pair d-run d-rise d-unit"],["Close the gates","Move the second sighting closer to the first.","d-direction d-right d-left d-bracket"],["One sighting","When the gates meet, the clock has no interval to measure.","d-one-point d-coincide d-hole d-small"],["Track inspection","Use the old distance trace as a rail. Inspect the gap under a straightedge.","d-tangent d-magnify d-local"],["Measuring the square","The test rig uses a square plate to measure the square law.","d-offset d-change d-strips d-cancel d-near"],["Grade test","Now x measures position along the rail. Watch the car tilt.","d-base d-general d-map d-vertex d-flat d-fall d-mirror d-switch d-transfer"],["Launch site","Follow the nozzle along the height trace as time advances.","t-start t-fog t-flat"],["Flight prediction","Compare the ghost and rocket at the same instant.","t-tilt t-gap t-later"],["Calibrate the climb","Hold the recording still. Tune the predicted height.","t-preserve t-bend"],["Extra travel","Connect the speed gained during flight to the extra height.","t-match t-area t-tune"],["Changing acceleration","Calibrate how quickly acceleration changes.","t-jerk t-six t-reverse"],["Flight recorder","Rebuild the prediction from successive launch readings.","t-factor t-build"],["Forecast range","Keep the same observation and see how closely the prediction fits.","t-contact t-distance t-budget"],["Tracking arm","Measure the height of a rotating arm. The angle is measured from vertical.","t-even t-sign t-center"],["Range test","The tracking display tests a series. Its ring marks a mathematical boundary.","t-radius t-outside t-edge"],["Signal comparison","Run the same range test with a different series.","t-transfer"],...Fme.map(([t,e,i])=>[t,e,i.join(" ")])];new Map(BJr.flatMap(([t,e,i],n)=>{const r=n<7?"derivative":n<17?"taylor":"jacobian",o=n<7?n+1:n<17?n-6:n-16;return i.split(" ").map(s=>[s,{title:t,cue:e,chapter:o,lesson:r}])}));
const eI=([t,e])=>`translate(${t} ${e})`;








const P_i=t=>Ko(BRe,["Time","Position"],"Turn the line about the fixed point. How many possible speeds pass through the same reading?",t,e=>[1,1+e]),U_i=t=>Ko(dT,["Input","Height and slope"],"Move the tangent along the curve. Compare its tilt with the height of the green line.",t,e=>[e,e*e]),lgt=(t,e)=>Ko(hs("Distance from zero",[0,1,.01,0],[-1,1,-1,1],i=>[oa(n=>e*n**t,-1,1),...[i,-i].map(n=>un("rise",[n,0],[n,e*n**t]))],i=>`Left ${on(e*(-i)**t)}   ·   Right ${on(e*i**t)}`),["Input",(e<0?"−":"")+"x to power "+t],"Move away from zero. Compare the heights at opposite inputs.",.9,i=>[i,e*i**t]);















var zJr=Object.defineProperty,KJr=Object.defineProperties,LJr=Object.getOwnPropertyDescriptors,qRe=Object.getOwnPropertySymbols,tji=Object.prototype.hasOwnProperty,iji=Object.prototype.propertyIsEnumerable,hqt=(t,e,i)=>e in t?zJr(t,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):t[e]=i,Xt=(t,e)=>{for(var i in e||(e={}))tji.call(e,i)&&hqt(t,i,e[i]);if(qRe)for(var i of qRe(e))iji.call(e,i)&&hqt(t,i,e[i]);return t},ui=(t,e)=>KJr(t,LJr(e)),mqt=t=>typeof t=="symbol"?t:t+"",eke=(t,e)=>{var i={};for(var n in t)tji.call(t,n)&&e.indexOf(n)<0&&(i[n]=t[n]);if(t!=null&&qRe)for(var n of qRe(t))e.indexOf(n)<0&&iji.call(t,n)&&(i[n]=t[n]);return i};






var _Jr={id:"dvorak",locale:"en",displayName:"Dvorak",virtualLayout:"dvorak",platform:"",score:0,mapping:{KeyA:["a","A","å","Å"],KeyB:["x","X","≈","˛"],KeyC:["j","J","∆","Ô"],KeyD:["e","E","´","´"],KeyE:[".",">","≥","˘"],KeyF:["u","U","¨","¨"],KeyG:["i","I","ˆ","ˆ"],KeyH:["d","D","∂","Î"],KeyI:["c","C","ç","Ç"],KeyJ:["h","H","˙","Ó"],KeyK:["t","T","†","ˇ"],KeyL:["n","N","˜","˜"],KeyM:["m","M","µ","Â"],KeyN:["b","B","∫","ı"],KeyO:["r","R","®","‰"],KeyP:["l","L","¬","Ò"],KeyQ:["'",'"',"æ","Æ"],KeyR:["p","P","π","∏"],KeyS:["o","O","ø","Ø"],KeyT:["y","Y","¥","Á"],KeyU:["g","G","©","˝"],KeyV:["k","K","˚",""],KeyW:[",","<","≤","¯"],KeyX:["q","Q","œ","Œ"],KeyY:["f","F","ƒ","Ï"],KeyZ:[";",":","…","Ú"],Digit1:["1","!","¡","⁄"],Digit2:["2","@","™","€"],Digit3:["3","#","£","‹"],Digit4:["4","$","¢","›"],Digit5:["5","%","∞","ﬁ"],Digit6:["6","^","§","ﬂ"],Digit7:["7","&","¶","‡"],Digit8:["8","*","•","°"],Digit9:["9","(","ª","·"],Digit0:["0",")","º","‚"],Space:[" "," "," "," "],Minus:["[","{","“","”"],Equal:["]","}","‘","’"],BracketLeft:["/","?","÷","¿"],BracketRight:["=","+","≠","±"],Backslash:["\\","|","«","»"],Semicolon:["s","S","ß","Í"],Quote:["-","_","–","—"],Backquote:["`","~","`","`"],Comma:["w","W","∑","„"],Period:["v","V","√","◊"],Slash:["z","Z","Ω","¸"],NumpadDivide:["/","/","/","/"],NumpadMultiply:["*","*","*","*"],NumpadSubtract:["-","-","-","-"],NumpadAdd:["+","+","+","+"],Numpad1:["1","1","1","1"],Numpad2:["2","2","2","2"],Numpad3:["3","3","3","3"],Numpad4:["4","4","4","4"],Numpad5:["5","5","5","5"],Numpad6:["6","6","6","6"],Numpad7:["7","7","7","7"],Numpad8:["8","8","8","8"],Numpad9:["9","9","9","9"],Numpad0:["0","0","0","0"],NumpadDecimal:[".",".",".","."],IntlBackslash:["§","±","§","±"],NumpadEqual:["=","=","=","="],AudioVolumeUp:["","=","","="]}},cgt={id:"apple.en-intl",displayName:"English (international)",virtualLayout:"qwerty",platform:"apple",locale:"en",score:0,mapping:{KeyA:["a","A","å","Å"],KeyB:["b","B","∫","ı"],KeyC:["c","C","ç","Ç"],KeyD:["d","D","∂","Î"],KeyE:["e","E","´","´"],KeyF:["f","F","ƒ","Ï"],KeyG:["g","G","©","˝"],KeyH:["h","H","˙","Ó"],KeyI:["i","I","ˆ","ˆ"],KeyJ:["j","J","∆","Ô"],KeyK:["k","K","˚",""],KeyL:["l","L","¬","Ò"],KeyM:["m","M","µ","Â"],KeyN:["n","N","˜","˜"],KeyO:["o","O","ø","Ø"],KeyP:["p","P","π","∏"],KeyQ:["q","Q","œ","Œ"],KeyR:["r","R","®","‰"],KeyS:["s","S","ß","Í"],KeyT:["t","T","†","ˇ"],KeyU:["u","U","¨","¨"],KeyV:["v","V","√","◊"],KeyW:["w","W","∑","„"],KeyX:["x","X","≈","˛"],KeyY:["y","Y","¥","Á"],KeyZ:["z","Z","Ω","¸"],Digit1:["1","!","¡","⁄"],Digit2:["2","@","™","€"],Digit3:["3","#","£","‹"],Digit4:["4","$","¢","›"],Digit5:["5","%","∞","ﬁ"],Digit6:["6","^","§","ﬂ"],Digit7:["7","&","¶","‡"],Digit8:["8","*","•","°"],Digit9:["9","(","ª","·"],Digit0:["0",")","º","‚"],Space:[" "," "," "," "],Minus:["-","_","–","—"],Equal:["=","+","≠","±"],BracketLeft:["[","{","“","”"],BracketRight:["]","}","‘","’"],Backslash:["\\","|","«","»"],Semicolon:[";",":","…","Ú"],Quote:["'",'"',"æ","Æ"],Backquote:["`","˜","`","`"],Comma:[",","<","≤","¯"],Period:[".",">","≥","˘"],Slash:["/","?","÷","¿"],NumpadDivide:["/","/","/","/"],NumpadMultiply:["*","*","*","*"],NumpadSubtract:["-","-","-","-"],NumpadAdd:["+","+","+","+"],Numpad1:["1","1","1","1"],Numpad2:["2","2","2","2"],Numpad3:["3","3","3","3"],Numpad4:["4","4","4","4"],Numpad5:["5","5","5","5"],Numpad6:["6","6","6","6"],Numpad7:["7","7","7","7"],Numpad8:["8","8","8","8"],Numpad9:["9","9","9","9"],Numpad0:["0","0","0","0"],NumpadDecimal:[".",".",".","."],IntlBackslash:["§","±","§","±"],NumpadEqual:["=","=","=","="],AudioVolumeUp:["","=","","="]}},rji={id:"windows.en-intl",displayName:"English (international)",platform:"windows",virtualLayout:"qwerty",locale:"en",score:0,mapping:{KeyA:["a","A","á","Á"],KeyB:["b","B","",""],KeyC:["c","C","©","¢"],KeyD:["d","D","ð","Ð"],KeyE:["e","E","é","É"],KeyF:["f","F","",""],KeyG:["g","G","",""],KeyH:["h","H","",""],KeyI:["i","I","í","Í"],KeyJ:["j","J","",""],KeyK:["k","K","",""],KeyL:["l","L","ø","Ø"],KeyM:["m","M","µ",""],KeyN:["n","N","ñ","Ñ"],KeyO:["o","O","ó","Ó"],KeyP:["p","P","ö","Ö"],KeyQ:["q","Q","ä","Ä"],KeyR:["r","R","®",""],KeyS:["s","S","ß","§"],KeyT:["t","T","þ","Þ"],KeyU:["u","U","ú","Ú"],KeyV:["v","V","",""],KeyW:["w","W","å","Å"],KeyX:["x","X","",""],KeyY:["y","Y","ü","Ü"],KeyZ:["z","Z","æ","Æ"],Digit1:["1","!","¡","¹"],Digit2:["2","@","²",""],Digit3:["3","#","³",""],Digit4:["4","$","¤","£"],Digit5:["5","%","€",""],Digit6:["6","^","¼",""],Digit7:["7","&","½",""],Digit8:["8","*","¾",""],Digit9:["9","(","‘",""],Digit0:["0",")","’",""],Space:[" "," ","",""],Minus:["-","_","¥",""],Equal:["=","+","×","÷"],BracketLeft:["[","{","«",""],BracketRight:["]","}","»",""],Backslash:["\\","|","¬","¦"],Semicolon:[";",":","¶","°"],Quote:["'",'"',"´","¨"],Backquote:["`","~","",""],Comma:[",","<","ç","Ç"],Period:[".",">","",""],Slash:["/","?","¿",""],NumpadDivide:["/","/","",""],NumpadMultiply:["*","*","",""],NumpadSubtract:["-","-","",""],NumpadAdd:["+","+","",""],IntlBackslash:["\\","|","",""]}},oji={id:"linux.en",displayName:"English",platform:"linux",virtualLayout:"qwerty",locale:"en",score:0,mapping:{KeyA:["a","A","a","A"],KeyB:["b","B","b","B"],KeyC:["c","C","c","C"],KeyD:["d","D","d","D"],KeyE:["e","E","e","E"],KeyF:["f","F","f","F"],KeyG:["g","G","g","G"],KeyH:["h","H","h","H"],KeyI:["i","I","i","I"],KeyJ:["j","J","j","J"],KeyK:["k","K","k","K"],KeyL:["l","L","l","L"],KeyM:["m","M","m","M"],KeyN:["n","N","n","N"],KeyO:["o","O","o","O"],KeyP:["p","P","p","P"],KeyQ:["q","Q","q","Q"],KeyR:["r","R","r","R"],KeyS:["s","S","s","S"],KeyT:["t","T","t","T"],KeyU:["u","U","u","U"],KeyV:["v","V","v","V"],KeyW:["w","W","w","W"],KeyX:["x","X","x","X"],KeyY:["y","Y","y","Y"],KeyZ:["z","Z","z","Z"],Digit1:["1","!","1","!"],Digit2:["2","@","2","@"],Digit3:["3","#","3","#"],Digit4:["4","$","4","$"],Digit5:["5","%","5","%"],Digit6:["6","^","6","^"],Digit7:["7","&","7","&"],Digit8:["8","*","8","*"],Digit9:["9","(","9","("],Digit0:["0",")","0",")"],Space:[" "," "," "," "],Minus:["-","_","-","_"],Equal:["=","+","=","+"],BracketLeft:["[","{","[","{"],BracketRight:["]","}","]","}"],Backslash:["\\","|","\\","|"],Semicolon:[";",":",";",":"],Quote:["'",'"',"'",'"'],Backquote:["`","~","`","~"],Comma:[",","<",",","<"],Period:[".",">",".",">"],Slash:["/","?","/","?"],NumpadDivide:["/","/","/","/"],NumpadMultiply:["*","*","*","*"],NumpadSubtract:["-","-","-","-"],NumpadAdd:["+","+","+","+"],Numpad1:["1","1","1","1"],Numpad2:["2","2","2","2"],Numpad3:["3","3","3","3"],Numpad4:["4","4","4","4"],Numpad5:["5","5","5","5"],Numpad6:["6","6","6","6"],Numpad7:["7","7","7","7"],Numpad8:["8","8","8","8"],Numpad9:["9","9","9","9"],Numpad0:["0","0","0","0"],NumpadDecimal:["",".","","."],IntlBackslash:["<",">","|","¦"],NumpadEqual:["=","=","=","="],NumpadComma:[".",".",".","."],NumpadParenLeft:["(","(","(","("],NumpadParenRight:[")",")",")",")"]}},jJr={id:"apple.french",locale:"fr",displayName:"French",platform:"apple",virtualLayout:"azerty",score:0,mapping:{KeyA:["q","Q","‡","Ω"],KeyB:["b","B","ß","∫"],KeyC:["c","C","©","¢"],KeyD:["d","D","∂","∆"],KeyE:["e","E","ê","Ê"],KeyF:["f","F","ƒ","·"],KeyG:["g","G","ﬁ","ﬂ"],KeyH:["h","H","Ì","Î"],KeyI:["i","I","î","ï"],KeyJ:["j","J","Ï","Í"],KeyK:["k","K","È","Ë"],KeyL:["l","L","¬","|"],KeyM:[",","?","∞","¿"],KeyN:["n","N","~","ı"],KeyO:["o","O","œ","Œ"],KeyP:["p","P","π","∏"],KeyQ:["a","A","æ","Æ"],KeyR:["r","R","®","‚"],KeyS:["s","S","Ò","∑"],KeyT:["t","T","†","™"],KeyU:["u","U","º","ª"],KeyV:["v","V","◊","√"],KeyW:["z","Z","Â","Å"],KeyX:["x","X","≈","⁄"],KeyY:["y","Y","Ú","Ÿ"],KeyZ:["w","W","‹","›"],Digit1:["&","1","","´"],Digit2:["é","2","ë","„"],Digit3:['"',"3","“","”"],Digit4:["'","4","‘","’"],Digit5:["(","5","{","["],Digit6:["§","6","¶","å"],Digit7:["è","7","«","»"],Digit8:["!","8","¡","Û"],Digit9:["ç","9","Ç","Á"],Digit0:["à","0","ø","Ø"],Space:[" "," "," "," "],Minus:[")","°","}","]"],Equal:["-","_","—","–"],BracketLeft:["^","¨","ô","Ô"],BracketRight:["$","*","€","¥"],Backslash:["`","£","@","#"],Semicolon:["m","M","µ","Ó"],Quote:["ù","%","Ù","‰"],Backquote:["<",">","≤","≥"],Comma:[";",".","…","•"],Period:[":","/","÷","\\"],Slash:["=","+","≠","±"],NumpadDivide:["/","/","/","/"],NumpadMultiply:["*","*","*","*"],NumpadSubtract:["-","-","-","-"],NumpadAdd:["+","+","+","+"],NumpadDecimal:[",",".",",","."],IntlBackslash:["@","#","•","Ÿ"],NumpadEqual:["=","=","=","="]}},OJr={id:"windows.french",locale:"fr",displayName:"French",virtualLayout:"azerty",platform:"windows",score:0,mapping:{KeyA:["q","Q","",""],KeyB:["b","B","",""],KeyC:["c","C","",""],KeyD:["d","D","",""],KeyE:["e","E","€",""],KeyF:["f","F","",""],KeyG:["g","G","",""],KeyH:["h","H","",""],KeyI:["i","I","",""],KeyJ:["j","J","",""],KeyK:["k","K","",""],KeyL:["l","L","",""],KeyM:[",","?","",""],KeyN:["n","N","",""],KeyO:["o","O","",""],KeyP:["p","P","",""],KeyQ:["a","A","",""],KeyR:["r","R","",""],KeyS:["s","S","",""],KeyT:["t","T","",""],KeyU:["u","U","",""],KeyV:["v","V","",""],KeyW:["z","Z","",""],KeyX:["x","X","",""],KeyY:["y","Y","",""],KeyZ:["w","W","",""],Digit1:["&","1","",""],Digit2:["é","2","~",""],Digit3:['"',"3","#",""],Digit4:["'","4","{",""],Digit5:["(","5","[",""],Digit6:["-","6","|",""],Digit7:["è","7","`",""],Digit8:["_","8","\\",""],Digit9:["ç","9","^",""],Digit0:["à","0","@",""],Space:[" "," ","",""],Minus:[")","°","]",""],Equal:["=","+","}",""],BracketLeft:["^","¨","",""],BracketRight:["$","£","¤",""],Backslash:["*","µ","",""],Semicolon:["m","M","",""],Quote:["ù","%","",""],Backquote:["²","","",""],Comma:[";",".","",""],Period:[":","/","",""],Slash:["!","§","",""],NumpadDivide:["/","/","",""],NumpadMultiply:["*","*","",""],NumpadSubtract:["-","-","",""],NumpadAdd:["+","+","",""],IntlBackslash:["<",">","",""]}},PJr={id:"linux.french",locale:"fr",displayName:"French",virtualLayout:"azerty",platform:"linux",score:0,mapping:{KeyA:["q","Q","@","Ω"],KeyB:["b","B","”","’"],KeyC:["c","C","¢","©"],KeyD:["d","D","ð","Ð"],KeyE:["e","E","€","¢"],KeyF:["f","F","đ","ª"],KeyG:["g","G","ŋ","Ŋ"],KeyH:["h","H","ħ","Ħ"],KeyI:["i","I","→","ı"],KeyJ:["j","J","̉","̛"],KeyK:["k","K","ĸ","&"],KeyL:["l","L","ł","Ł"],KeyM:[",","?","́","̋"],KeyN:["n","N","n","N"],KeyO:["o","O","ø","Ø"],KeyP:["p","P","þ","Þ"],KeyQ:["a","A","æ","Æ"],KeyR:["r","R","¶","®"],KeyS:["s","S","ß","§"],KeyT:["t","T","ŧ","Ŧ"],KeyU:["u","U","↓","↑"],KeyV:["v","V","“","‘"],KeyW:["z","Z","«","<"],KeyX:["x","X","»",">"],KeyY:["y","Y","←","¥"],KeyZ:["w","W","ł","Ł"],Digit1:["&","1","¹","¡"],Digit2:["é","2","~","⅛"],Digit3:['"',"3","#","£"],Digit4:["'","4","{","$"],Digit5:["(","5","[","⅜"],Digit6:["-","6","|","⅝"],Digit7:["è","7","`","⅞"],Digit8:["_","8","\\","™"],Digit9:["ç","9","^","±"],Digit0:["à","0","@","°"],Enter:["\r","\r","\r","\r"],Escape:["\x1B","\x1B","\x1B","\x1B"],Backspace:["\b","\b","\b","\b"],Tab:["	","","	",""],Space:[" "," "," "," "],Minus:[")","°","]","¿"],Equal:["=","+","}","̨"],BracketLeft:["̂","̈","̈","̊"],BracketRight:["$","£","¤","̄"],Backslash:["*","µ","̀","̆"],Semicolon:["m","M","µ","º"],Quote:["ù","%","̂","̌"],Backquote:["²","~","¬","¬"],Comma:[";",".","─","×"],Period:[":","/","·","÷"],Slash:["!","§","̣","̇"],NumpadMultiply:["*","*","*","*"],NumpadSubtract:["-","-","-","-"],NumpadAdd:["+","+","+","+"],NumpadDecimal:["",".","","."],IntlBackslash:["<",">","|","¦"]}},UJr={id:"apple.german",locale:"de",displayName:"German",virtualLayout:"qwertz",platform:"apple",score:0,mapping:{KeyA:["a","A","å","Å"],KeyB:["b","B","∫","‹"],KeyC:["c","C","ç","Ç"],KeyD:["d","D","∂","™"],KeyE:["e","E","€","‰"],KeyF:["f","F","ƒ","Ï"],KeyG:["g","G","©","Ì"],KeyH:["h","H","ª","Ó"],KeyI:["i","I","⁄","Û"],KeyJ:["j","J","º","ı"],KeyK:["k","K","∆","ˆ"],KeyL:["l","L","@","ﬂ"],KeyM:["m","M","µ","˘"],KeyN:["n","N","~","›"],KeyO:["o","O","ø","Ø"],KeyP:["p","P","π","∏"],KeyQ:["q","Q","«","»"],KeyR:["r","R","®","¸"],KeyS:["s","S","‚","Í"],KeyT:["t","T","†","˝"],KeyU:["u","U","¨","Á"],KeyV:["v","V","√","◊"],KeyW:["w","W","∑","„"],KeyX:["x","X","≈","Ù"],KeyY:["z","Z","Ω","ˇ"],KeyZ:["y","Y","¥","‡"],Digit1:["1","!","¡","¬"],Digit2:["2",'"',"“","”"],Digit3:["3","§","¶","#"],Digit4:["4","$","¢","£"],Digit5:["5","%","[","ﬁ"],Digit6:["6","&","]","^"],Digit7:["7","/","|","\\"],Digit8:["8","(","{","˜"],Digit9:["9",")","}","·"],Digit0:["0","=","≠","¯"],Space:[" "," "," "," "],Minus:["ß","?","¿","˙"],Equal:["´","`","'","˚"],BracketLeft:["ü","Ü","•","°"],BracketRight:["+","*","±",""],Backslash:["#","'","‘","’"],Semicolon:["ö","Ö","œ","Œ"],Quote:["ä","Ä","æ","Æ"],Backquote:["<",">","≤","≥"],Comma:[",",";","∞","˛"],Period:[".",":","…","÷"],Slash:["-","_","–","—"],NumpadDivide:["/","/","/","/"],NumpadMultiply:["*","*","*","*"],NumpadSubtract:["-","-","-","-"],NumpadAdd:["+","+","+","+"],NumpadDecimal:[",",",",".","."],IntlBackslash:["^","°","„","“"],NumpadEqual:["=","=","=","="]}},QJr={id:"windows.german",locale:"de",displayName:"German",platform:"windows",virtualLayout:"qwertz",score:0,mapping:{KeyA:["a","A","",""],KeyB:["b","B","",""],KeyC:["c","C","",""],KeyD:["d","D","",""],KeyE:["e","E","€",""],KeyF:["f","F","",""],KeyG:["g","G","",""],KeyH:["h","H","",""],KeyI:["i","I","",""],KeyJ:["j","J","",""],KeyK:["k","K","",""],KeyL:["l","L","",""],KeyM:["m","M","µ",""],KeyN:["n","N","",""],KeyO:["o","O","",""],KeyP:["p","P","",""],KeyQ:["q","Q","@",""],KeyR:["r","R","",""],KeyS:["s","S","",""],KeyT:["t","T","",""],KeyU:["u","U","",""],KeyV:["v","V","",""],KeyW:["w","W","",""],KeyX:["x","X","",""],KeyY:["z","Z","",""],KeyZ:["y","Y","",""],Digit1:["1","!","",""],Digit2:["2",'"',"²",""],Digit3:["3","§","³",""],Digit4:["4","$","",""],Digit5:["5","%","",""],Digit6:["6","&","",""],Digit7:["7","/","{",""],Digit8:["8","(","[",""],Digit9:["9",")","]",""],Digit0:["0","=","}",""],Space:[" "," ","",""],Minus:["ß","?","\\","ẞ"],Equal:["´","`","",""],BracketLeft:["ü","Ü","",""],BracketRight:["+","*","~",""],Backslash:["#","'","",""],Semicolon:["ö","Ö","",""],Quote:["ä","Ä","",""],Backquote:["^","°","",""],Comma:[",",";","",""],Period:[".",":","",""],Slash:["-","_","",""],NumpadDivide:["/","/","",""],NumpadMultiply:["*","*","",""],NumpadSubtract:["-","-","",""],NumpadAdd:["+","+","",""],IntlBackslash:["<",">","|",""]}},$Jr={id:"linux.german",locale:"de",displayName:"German",platform:"windows",virtualLayout:"qwertz",score:0,mapping:{KeyA:["a","A","æ","Æ"],KeyB:["b","B","“","‘"],KeyC:["c","C","¢","©"],KeyD:["d","D","ð","Ð"],KeyE:["e","E","€","€"],KeyF:["f","F","đ","ª"],KeyG:["g","G","ŋ","Ŋ"],KeyH:["h","H","ħ","Ħ"],KeyI:["i","I","→","ı"],KeyJ:["j","J","̣","̇"],KeyK:["k","K","ĸ","&"],KeyL:["l","L","ł","Ł"],KeyM:["m","M","µ","º"],KeyN:["n","N","”","’"],KeyO:["o","O","ø","Ø"],KeyP:["p","P","þ","Þ"],KeyQ:["q","Q","@","Ω"],KeyR:["r","R","¶","®"],KeyS:["s","S","ſ","ẞ"],KeyT:["t","T","ŧ","Ŧ"],KeyU:["u","U","↓","↑"],KeyV:["v","V","„","‚"],KeyW:["w","W","ł","Ł"],KeyX:["x","X","«","‹"],KeyY:["z","Z","←","¥"],KeyZ:["y","Y","»","›"],Digit1:["1","!","¹","¡"],Digit2:["2",'"',"²","⅛"],Digit3:["3","§","³","£"],Digit4:["4","$","¼","¤"],Digit5:["5","%","½","⅜"],Digit6:["6","&","¬","⅝"],Digit7:["7","/","{","⅞"],Digit8:["8","(","[","™"],Digit9:["9",")","]","±"],Digit0:["0","=","}","°"],Enter:["\r","\r","\r","\r"],Escape:["\x1B","\x1B","\x1B","\x1B"],Backspace:["\b","\b","\b","\b"],Tab:["	","","	",""],Space:[" "," "," "," "],Minus:["ß","?","\\","¿"],Equal:["́","̀","̧","̨"],BracketLeft:["ü","Ü","̈","̊"],BracketRight:["+","*","~","¯"],Backslash:["#","'","’","̆"],Semicolon:["ö","Ö","̋","̣"],Quote:["ä","Ä","̂","̌"],Backquote:["̂","°","′","″"],Comma:[",",";","·","×"],Period:[".",":","…","÷"],Slash:["-","_","–","—"],PrintScreen:["","","",""],PageUp:["/","/","/","/"],NumpadMultiply:["*","*","*","*"],NumpadSubtract:["-","-","-","-"],NumpadAdd:["+","+","+","+"],Numpad1:["","1","","1"],Numpad2:["","2","","2"],Numpad3:["","3","","3"],Numpad4:["","4","","4"],Numpad5:["","5","","5"],Numpad6:["","6","","6"],Numpad7:["","7","","7"],Numpad8:["","8","","8"],Numpad9:["","9","","9"],Numpad0:["","0","","0"],NumpadDecimal:["",",","",","],IntlBackslash:["<",">","|","̱"],AltRight:["\r","\r","\r","\r"],MetaRight:[".",".",".","."]}},qJr={id:"apple.spanish",locale:"es",displayName:"Spanish ISO",platform:"apple",virtualLayout:"qwerty",score:0,mapping:{KeyA:["a","A","å","Å"],KeyB:["b","B","ß",""],KeyC:["c","C","©"," "],KeyD:["d","D","∂","∆"],KeyE:["e","E","€","€"],KeyF:["f","F","ƒ","ﬁ"],KeyG:["g","G","","ﬂ"],KeyH:["h","H","™"," "],KeyI:["i","I"," "," "],KeyJ:["j","J","¶","¯"],KeyK:["k","K","§","ˇ"],KeyL:["l","L"," ","˘"],KeyM:["m","M","µ","˚"],KeyN:["n","N"," ","˙"],KeyO:["o","O","ø","Ø"],KeyP:["p","P","π","∏"],KeyQ:["q","Q","œ","Œ"],KeyR:["r","R","®"," "],KeyS:["s","S","∫"," "],KeyT:["t","T","†","‡"],KeyU:["u","U"," "," "],KeyV:["v","V","√","◊"],KeyW:["w","W","æ","Æ"],KeyX:["x","X","∑","›"],KeyY:["y","Y","¥"," "],KeyZ:["z","Z","Ω","‹"],Digit1:["1","!","|","ı"],Digit2:["2",'"',"@","˝"],Digit3:["3","·","#","•"],Digit4:["4","$","¢","£"],Digit5:["5","%","∞","‰"],Digit6:["6","&","¬"," "],Digit7:["7","/","÷","⁄"],Digit8:["8","(","“","‘"],Digit9:["9",")","”","’"],Digit0:["0","=","≠","≈"],Space:[" "," "," "," "],Minus:["'","?","´","¸"],Equal:["¡","¿","‚","˛"],BracketLeft:["`","^","[","ˆ"],BracketRight:["+","*","]","±"],Backslash:["ç","Ç","}","»"],Semicolon:["ñ","Ñ","~","˜"],Quote:["´","¨","{","«"],Backquote:["<",">","≤","≥"],Comma:[",",";","„",""],Period:[".",":","…","…"],Slash:["-","_","–","—"],NumpadDivide:["/","/","/","/"],NumpadMultiply:["*","*","*","*"],NumpadSubtract:["-","-","-","-"],NumpadAdd:["+","+","+","+"],Numpad1:["1","1","1","1"],Numpad2:["2","2","2","2"],Numpad3:["3","3","3","3"],Numpad4:["4","4","4","4"],Numpad5:["5","5","5","5"],Numpad6:["6","6","6","6"],Numpad7:["7","7","7","7"],Numpad8:["8","8","8","8"],Numpad9:["9","9","9","9"],Numpad0:["0","0","0","0"],NumpadDecimal:[",",",",",",","],IntlBackslash:["º","ª","\\","°"]}},e_r={id:"windows.spanish",locale:"es",displayName:"Spanish",platform:"windows",virtualLayout:"qwerty",score:0,mapping:{KeyA:["a","A","",""],KeyB:["b","B","",""],KeyC:["c","C","",""],KeyD:["d","D","",""],KeyE:["e","E","€",""],KeyF:["f","F","",""],KeyG:["g","G","",""],KeyH:["h","H","",""],KeyI:["i","I","",""],KeyJ:["j","J","",""],KeyK:["k","K","",""],KeyL:["l","L","",""],KeyM:["m","M","",""],KeyN:["n","N","",""],KeyO:["o","O","",""],KeyP:["p","P","",""],KeyQ:["q","Q","",""],KeyR:["r","R","",""],KeyS:["s","S","",""],KeyT:["t","T","",""],KeyU:["u","U","",""],KeyV:["v","V","",""],KeyW:["w","W","",""],KeyX:["x","X","",""],KeyY:["y","Y","",""],KeyZ:["z","Z","",""],Digit1:["1","!","|",""],Digit2:["2",'"',"@",""],Digit3:["3","·","#",""],Digit4:["4","$","~",""],Digit5:["5","%","€",""],Digit6:["6","&","¬",""],Digit7:["7","/","",""],Digit8:["8","(","",""],Digit9:["9",")","",""],Digit0:["0","=","",""],Space:[" "," ","",""],Minus:["'","?","",""],Equal:["¡","¿","",""],BracketLeft:["`","^","[",""],BracketRight:["+","*","]",""],Backslash:["ç","Ç","}",""],Semicolon:["ñ","Ñ","",""],Quote:["´","¨","{",""],Backquote:["º","ª","\\",""],Comma:[",",";","",""],Period:[".",":","",""],Slash:["-","_","",""],NumpadDivide:["/","/","",""],NumpadMultiply:["*","*","",""],NumpadSubtract:["-","-","",""],NumpadAdd:["+","+","",""],IntlBackslash:["<",">","",""]}},t_r={id:"linux.spanish",locale:"es",displayName:"Spanish",platform:"linux",virtualLayout:"qwerty",score:0,mapping:{KeyA:["a","A","æ","Æ"],KeyB:["b","B","”","’"],KeyC:["c","C","¢","©"],KeyD:["d","D","ð","Ð"],KeyE:["e","E","€","¢"],KeyF:["f","F","đ","ª"],KeyG:["g","G","ŋ","Ŋ"],KeyH:["h","H","ħ","Ħ"],KeyI:["i","I","→","ı"],KeyJ:["j","J","̉","̛"],KeyK:["k","K","ĸ","&"],KeyL:["l","L","ł","Ł"],KeyM:["m","M","µ","º"],KeyN:["n","N","n","N"],KeyO:["o","O","ø","Ø"],KeyP:["p","P","þ","Þ"],KeyQ:["q","Q","@","Ω"],KeyR:["r","R","¶","®"],KeyS:["s","S","ß","§"],KeyT:["t","T","ŧ","Ŧ"],KeyU:["u","U","↓","↑"],KeyV:["v","V","“","‘"],KeyW:["w","W","ł","Ł"],KeyX:["x","X","»",">"],KeyY:["y","Y","←","¥"],KeyZ:["z","Z","«","<"],Digit1:["1","!","|","¡"],Digit2:["2",'"',"@","⅛"],Digit3:["3","·","#","£"],Digit4:["4","$","~","$"],Digit5:["5","%","½","⅜"],Digit6:["6","&","¬","⅝"],Digit7:["7","/","{","⅞"],Digit8:["8","(","[","™"],Digit9:["9",")","]","±"],Digit0:["0","=","}","°"],Enter:["\r","\r","\r","\r"],Escape:["\x1B","\x1B","\x1B","\x1B"],Backspace:["\b","\b","\b","\b"],Tab:["	","","	",""],Space:[" "," "," "," "],Minus:["'","?","\\","¿"],Equal:["¡","¿","̃","~"],BracketLeft:["̀","̂","[","̊"],BracketRight:["+","*","]","̄"],Backslash:["ç","Ç","}","̆"],Semicolon:["ñ","Ñ","~","̋"],Quote:["́","̈","{","{"],Backquote:["º","ª","\\","\\"],Comma:[",",";","─","×"],Period:[".",":","·","÷"],Slash:["-","_","̣","̇"],NumpadDivide:["/","/","/","/"],NumpadMultiply:["*","*","*","*"],NumpadSubtract:["-","-","-","-"],NumpadAdd:["+","+","+","+"],NumpadEnter:["\r","\r","\r","\r"],Numpad1:["","1","","1"],Numpad2:["","2","","2"],Numpad3:["","3","","3"],Numpad4:["","4","","4"],Numpad5:["","5","","5"],Numpad6:["","6","","6"],Numpad7:["","7","","7"],Numpad8:["","8","","8"],Numpad9:["","9","","9"],Numpad0:["","0","","0"],NumpadDecimal:["",".","","."],IntlBackslash:["<",">","|","¦"],NumpadEqual:["=","=","=","="],NumpadComma:[".",".",".","."],NumpadParenLeft:["(","(","(","("],NumpadParenRight:[")",")",")",")"]}};

var i_r={enter:"[Enter]",escape:"[Escape]",backspace:"[Backspace]",tab:"[Tab]",space:"[Space]",pausebreak:"[Pause]",insert:"[Insert]",home:"[Home]",pageup:"[PageUp]",delete:"[Delete]",end:"[End]",pagedown:"[PageDown]",right:"[ArrowRight]",left:"[ArrowLeft]",down:"[ArrowDown]",up:"[ArrowUp]",numpad0:"[Numpad0]",numpad1:"[Numpad1]",numpad2:"[Numpad2]",numpad3:"[Numpad3]",numpad4:"[Numpad4]",numpad5:"[Numpad5]",numpad6:"[Numpad6]",numpad7:"[Numpad7]",numpad8:"[Numpad8]",numpad9:"[Numpad9]",numpad_divide:"[NumpadDivide]",numpad_multiply:"[NumpadMultiply]",numpad_subtract:"[NumpadSubtract]",numpad_add:"[NumpadAdd]",numpad_decimal:"[NumpadDecimal]",numpad_separator:"[NumpadComma]",capslock:"[Capslock]",f1:"[F1]",f2:"[F2]",f3:"[F3]",f4:"[F4]",f5:"[F5]",f6:"[F6]",f7:"[F7]",f8:"[F8]",f9:"[F9]",f10:"[F10]",f11:"[F11]",f12:"[F12]",f13:"[F13]",f14:"[F14]",f15:"[F15]",f16:"[F16]",f17:"[F17]",f18:"[F18]",f19:"[F19]"},tke=[];






switch(TZt()){case"apple":iv(cgt),iv(jJr),iv(qJr),iv(UJr);break;case"windows":iv(rji),iv(OJr),iv(e_r),iv(QJr);break;case"linux":iv(oji),iv(PJr),iv(t_r),iv($Jr);break}iv(_Jr);
var a_r={en:{"keyboard.tooltip.symbols":"Symbols","keyboard.tooltip.greek":"Greek Letters","keyboard.tooltip.numeric":"Numeric","keyboard.tooltip.alphabetic":"Roman Letters","tooltip.copy to clipboard":"Copy to Clipboard","tooltip.cut to clipboard":"Cut to Clipboard","tooltip.paste from clipboard":"Paste from Clipboard","tooltip.redo":"Redo","tooltip.toggle virtual keyboard":"Toggle Virtual Keyboard","tooltip.menu":"Menu","tooltip.undo":"Undo","menu.borders":"Borders","menu.insert matrix":"Insert Matrix","menu.array.add row above":"Add Row Before","menu.array.add row below":"Add Row After","menu.array.add column after":"Add Column After","menu.array.add column before":"Add Column Before","menu.array.delete row":"Delete Row","menu.array.delete rows":"Delete Selected Rows","menu.array.delete column":"Delete Column","menu.array.delete columns":"Delete Selected Columns","menu.mode":"Mode","menu.mode-math":"Math","menu.mode-text":"Text","menu.mode-latex":"LaTeX","menu.insert":"Insert","menu.insert.abs":"Absolute Value","menu.insert.abs-template":"\\left|x\\right|","menu.insert.nth-root":"n<sup>th</sup> Root","menu.insert.nth-root-template":"\\sqrt[n]{x}","menu.insert.log-base":"Logarithm base a","menu.insert.log-base-template":"\\log_a(x)","menu.insert.heading-calculus":"Calculus","menu.insert.derivative":"Derivative","menu.insert.derivative-template":"\\dfrac{\\mathrm{d}}{\\mathrm{d}x}f(x)\\bigm|_{x=a}","menu.insert.nth-derivative":"n<sup>th</sup> derivative","menu.insert.nth-derivative-template":"\\dfrac{\\mathrm{d}^n}{\\mathrm{d}x^n}f(x)\\bigm|_{x=a}","menu.insert.integral":"Integral","menu.insert.integral-template":"$\\int_a^b f(x)\\,\\mathrm{d}x$","menu.insert.sum":"Sum","menu.insert.sum-template":"$\\sum_{i=1}^n x_i$","menu.insert.product":"Product","menu.insert.product-template":"\\prod_{i=1}^n x_i","menu.insert.heading-complex-numbers":"Complex Numbers","menu.insert.modulus":"Modulus","menu.insert.modulus-template":"\\lvert z \\rvert","menu.insert.argument":"Argument","menu.insert.argument-template":"\\arg(z)","menu.insert.real-part":"Real Part","menu.insert.real-part-template":"\\Re(z)","menu.insert.imaginary-part":"Imaginary Part","menu.insert.imaginary-part-template":"\\Im(z)","menu.insert.conjugate":"Conjugate","menu.insert.conjugate-template":"\\overline{z}","tooltip.blackboard":"Blackboard","tooltip.bold":"Bold","tooltip.italic":"Italic","tooltip.fraktur":"Fraktur","tooltip.script":"Script","tooltip.caligraphic":"Caligraphic","tooltip.typewriter":"Typewriter","tooltip.roman-upright":"Roman Upright","tooltip.row-by-col":"%@ × %@","menu.font-style":"Font Style","menu.accent":"Accent","menu.decoration":"Decoration","menu.color":"Color","menu.background-color":"Background","menu.cut":"Cut","menu.copy":"Copy","menu.copy-as-latex":"Copy as LaTeX","menu.copy-as-typst":"Copy as Typst","menu.copy-as-ascii-math":"Copy as ASCII Math","menu.copy-as-mathml":"Copy as MathML","menu.paste":"Paste","menu.select-all":"Select All","color.red":"Red","color.orange":"Orange","color.yellow":"Yellow","color.lime":"Lime","color.green":"Green","color.teal":"Teal","color.cyan":"Cyan","color.blue":"Blue","color.indigo":"Indigo","color.purple":"Purple","color.magenta":"Magenta","color.black":"Black","color.dark-grey":"Dark Grey","color.grey":"Grey","color.light-grey":"Light Grey","color.white":"White"},ar:{"keyboard.tooltip.symbols":"حرف او رمز","keyboard.tooltip.greek":"حروف يونانية","keyboard.tooltip.numeric":"الرقمية","keyboard.tooltip.alphabetic":"رموز الاحرف الرومانية","tooltip.copy to clipboard":"نسخ إلى الحافظة","tooltip.cut to clipboard":"قص إلى الحافظة","tooltip.paste from clipboard":"لصق من الحافظة","tooltip.redo":"الإعادة","tooltip.toggle virtual keyboard":"تبديل لوحة المفاتيح الإفتراضية","tooltip.undo":"إلغاء","menu.insert matrix":"أدخل المصفوفة","menu.borders":"محددات المصفوفة","menu.array.add row above":"أضف صفًا بعد ذلك","menu.array.add row below":"أضف الصف قبل","menu.array.add column after":"أضف العمود بعد ذلك","menu.array.add column before":"أضف العمود قبل","menu.array.delete row":"احذف صف","menu.array.delete rows":"حذف الصفوف المحددة","menu.array.delete column":"حذف العمود","menu.array.delete columns":"حذف الأعمدة المحددة","menu.mode":"وضع","menu.mode-math":"رياضيات","menu.mode-text":"نص","menu.mode-latex":"لاتكس","tooltip.blackboard":"سبورة","tooltip.bold":"عريض","tooltip.italic":"مائل","tooltip.fraktur":"فراكتور","tooltip.script":"سكريبت","tooltip.caligraphic":"كاليجرافيك","tooltip.typewriter":"آلة كاتبة","tooltip.roman-upright":"روماني مستقيم","tooltip.row-by-col":"%@ × %@","menu.font-style":"نمط الخط","menu.accent":"تشكيل","menu.decoration":"زخرفة","menu.color":"لون","menu.background-color":"الخلفية","menu.cut":"قص","menu.copy":"نسخ","menu.copy-as-latex":"نسخ كـ LaTeX","menu.copy-as-ascii-math":"نسخ كـ ASCII Math","menu.copy-as-mathml":"نسخ كـ MathML","menu.paste":"لصق","menu.select-all":"تحديد الكل","color.red":"أحمر","color.orange":"برتقالي","color.yellow":"أصفر","color.lime":"ليموني","color.green":"أخضر","color.teal":"سماوي","color.cyan":"سماوي فاتح","color.blue":"أزرق","color.indigo":"نيلي","color.purple":"بنفسجي","color.magenta":"أرجواني","color.black":"أسود","color.dark-grey":"رمادي غامق","color.grey":"رمادي","color.light-grey":"رمادي فاتح","color.white":"أبيض"},de:{"keyboard.tooltip.symbols":"Symbole","keyboard.tooltip.greek":"Griechische Buchstaben","keyboard.tooltip.numeric":"Numerisch","keyboard.tooltip.alphabetic":"Römische Buchstaben","tooltip.copy to clipboard":"In die Zwischenablage kopieren","tooltip.redo":"Wiederholen","tooltip.toggle virtual keyboard":"Virtuelle Tastatur umschalten","tooltip.undo":"Widerrufen","menu.insert matrix":"Matrix einfügen","menu.borders":"Matrixtrennzeichen","menu.array.add row above":"Zeile hinzufügen nach","menu.array.add row below":"Zeile hinzufügen vor","menu.array.add column after":"Spalte hinzufügen nach","menu.array.add column before":"Spalte hinzufügen vor","menu.array.delete row":"Zeile löschen","menu.array.delete rows":"Ausgewählte Zeilen löschen","menu.array.delete column":"Spalte löschen","menu.array.delete columns":"Ausgewählte Spalten löschen","menu.mode":"Modus","menu.mode-math":"Mathematik","menu.mode-text":"Text","menu.mode-latex":"LaTeX","tooltip.blackboard":"Tafel","tooltip.bold":"Fett","tooltip.italic":"Kursiv","tooltip.fraktur":"Fraktur","tooltip.script":"Skript","tooltip.caligraphic":"Kalligraphie","tooltip.typewriter":"Schreibmaschine","tooltip.roman-upright":"Römisch aufrecht","tooltip.row-by-col":"%@ × %@","menu.font-style":"Schriftstil","menu.accent":"Akzent","menu.decoration":"Dekoration","menu.color":"Farbe","menu.background-color":"Hintergrund","menu.cut":"Ausschneiden","menu.copy":"Kopieren","menu.copy-as-latex":"Als LaTeX kopieren","menu.copy-as-ascii-math":"Als ASCII Math kopieren","menu.copy-as-mathml":"Als MathML kopieren","menu.paste":"Einfügen","menu.select-all":"Alles auswählen","color.red":"Rot","color.orange":"Orange","color.yellow":"Gelb","color.lime":"Limette","color.green":"Grün","color.teal":"Blaugrün","color.cyan":"Cyan","color.blue":"Blau","color.indigo":"Indigo","color.purple":"Lila","color.magenta":"Magenta","color.black":"Schwarz","color.dark-grey":"Dunkelgrau","color.grey":"Grau","color.light-grey":"Hellgrau","color.white":"Weiß"},el:{"keyboard.tooltip.symbols":"σύμβολα","keyboard.tooltip.greek":"ελληνικά γράμματα","keyboard.tooltip.numeric":"Αριθμητικός","keyboard.tooltip.alphabetic":"Ρωμαϊκά γράμματα","tooltip.copy to clipboard":"Αντιγραφή στο πρόχειρο","tooltip.redo":"Ξανακάνω","tooltip.toggle virtual keyboard":"Εναλλαγή εικονικού πληκτρολογίου","tooltip.undo":"Ξεκάνω","menu.insert matrix":"Εισαγωγή μήτρα","menu.borders":"Οριοθέτες μήτρα","menu.array.add row above":"Προσθήκη σειράς μετά","menu.array.add row below":"Προσθήκη σειράς πριν","menu.array.add column after":"Προσθήκη στήλης μετά","menu.array.add column before":"Προσθήκη στήλης πριν","menu.array.delete row":"Διαγραφή σειράς","menu.array.delete rows":"Διαγραφή επιλεγμένων σειρών","menu.array.delete column":"Διαγραφή στήλης","menu.array.delete columns":"Διαγραφή επιλεγμένων στηλών","menu.mode":"Λειτουργία","menu.mode-math":"Μαθηματικά","menu.mode-text":"Κείμενο","menu.mode-latex":"LaTeX","tooltip.blackboard":"Πίνακας","tooltip.bold":"Έντονη","tooltip.italic":"Πλάγια","tooltip.fraktur":"Φράκτουρ","tooltip.script":"Σενάριο","tooltip.caligraphic":"Καλλιγραφική","tooltip.typewriter":"Μηχανή γραφής","tooltip.roman-upright":"Ρωμαϊκό Κατακόρυφο","tooltip.row-by-col":"%@ × %@","menu.font-style":"Στυλ γραμματοσειράς","menu.accent":"Τόνος","menu.decoration":"Διακόσμηση","menu.color":"Χρώμα","menu.background-color":"Χρώμα φόντου","menu.cut":"Αποκοπή","menu.copy":"Αντιγραφή","menu.copy-as-latex":"Αντιγραφή ως LaTeX","menu.copy-as-ascii-math":"Αντιγραφή ως ASCII Math","menu.copy-as-mathml":"Αντιγραφή ως MathML","menu.paste":"Επικόλληση","menu.select-all":"Επιλογή όλων","color.red":"Κόκκινο","color.orange":"Πορτοκαλί","color.yellow":"Κίτρινο","color.lime":"Λαχανί","color.green":"Πράσινο","color.teal":"Κυανό","color.cyan":"Γαλάζιο","color.blue":"Μπλε","color.indigo":"Ινδικό","color.purple":"Μωβ","color.magenta":"Ματζέντα","color.black":"Μαύρο","color.dark-grey":"Σκούρο Γκρι","color.grey":"Γκρι","color.light-grey":"Ανοιχτό Γκρι","color.white":"Λευκό"},es:{"keyboard.tooltip.symbols":"Símbolos","keyboard.tooltip.greek":"Letras griegas","keyboard.tooltip.numeric":"Numérico","keyboard.tooltip.alphabetic":"Letras romanas","tooltip.copy to clipboard":"Copiar al portapapeles","tooltip.redo":"Rehacer","tooltip.toggle virtual keyboard":"Alternar teclado virtual","tooltip.undo":"Deshacer","menu.insert matrix":"Añadir Matriz","menu.borders":"Delimitadores de Matriz","menu.array.add row above":"Añadir Línea Antes","menu.array.add row below":"Añadir Línea Despues","menu.array.add column after":"Añadir Columna Despues","menu.array.add column before":"Añadir Columna Antes","menu.array.delete row":"Borrar Línea","menu.array.delete rows":"Borrar Líneas Seleccionadas","menu.array.delete column":"Borrar Columna","menu.array.delete columns":"Borrar Columnas Seleccionadas","menu.mode":"Modo","menu.mode-math":"Matemáticas","menu.mode-text":"Texto","menu.mode-latex":"LaTeX","tooltip.blackboard":"Pizarra","tooltip.bold":"Negrita","tooltip.italic":"Cursiva","tooltip.fraktur":"Fraktur","tooltip.script":"Script","tooltip.caligraphic":"Caligráfico","tooltip.typewriter":"Máquina de escribir","tooltip.roman-upright":"Romano Vertical","tooltip.row-by-col":"%@ × %@","menu.font-style":"Estilo de fuente","menu.accent":"Acento","menu.decoration":"Decoración","menu.color":"Color","menu.background-color":"Fondo","menu.cut":"Cortar","menu.copy":"Copiar","menu.copy-as-latex":"Copiar como LaTeX","menu.copy-as-ascii-math":"Copiar como ASCII Math","menu.copy-as-mathml":"Copiar como MathML","menu.paste":"Pegar","menu.select-all":"Seleccionar todo","color.red":"Rojo","color.orange":"Naranja","color.yellow":"Amarillo","color.lime":"Lima","color.green":"Verde","color.teal":"Verde azulado","color.cyan":"Cian","color.blue":"Azul","color.indigo":"Índigo","color.purple":"Morado","color.magenta":"Magenta","color.black":"Negro","color.dark-grey":"Gris oscuro","color.grey":"Gris","color.light-grey":"Gris claro","color.white":"Blanco"},fr:{"keyboard.tooltip.symbols":"Symboles","keyboard.tooltip.greek":"Lettres grecques","keyboard.tooltip.numeric":"Numérique","keyboard.tooltip.alphabetic":"Lettres romaines","tooltip.menu":"Menu","tooltip.copy to clipboard":"Copier dans le presse-papiers","tooltip.redo":"Rétablir","tooltip.toggle virtual keyboard":"Afficher/Masquer le clavier virtuel","tooltip.undo":"Annuler","menu.insert matrix":"Insérer une Matrice","menu.borders":"Bords","menu.array.add row above":"Ajouter une Ligne Avant","menu.array.add row below":"Ajouter une Ligne Après","menu.array.add column before":"Ajouter une Colonne Avant","menu.array.add column after":"Ajouter une Colonne Après","menu.array.delete row":"Enlever une Ligne","menu.array.delete rows":"Enlever les Lignes Sélectionées","menu.array.delete column":"Enlever une Colone","menu.array.delete columns":"Enlever les Colonnes Sélectionées","menu.mode":"Mode","menu.mode-math":"Math","menu.mode-text":"Text","menu.mode-latex":"LaTeX","tooltip.blackboard":"Tableau noir","tooltip.bold":"Gras","tooltip.italic":"Italique","tooltip.fraktur":"Fraktur","tooltip.script":"Script","tooltip.caligraphic":"Calligraphique","tooltip.typewriter":"Machine à écrire","tooltip.roman-upright":"Romain droit","tooltip.row-by-col":"%@ × %@","menu.font-style":"Style de police","menu.accent":"Accent","menu.decoration":"Décoration","menu.color":"Couleur","menu.background-color":"Arrière-plan","menu.cut":"Couper","menu.copy":"Copier","menu.copy-as-latex":"Copier en LaTeX","menu.copy-as-ascii-math":"Copier en ASCII Math","menu.copy-as-mathml":"Copier en MathML","menu.paste":"Coller","menu.select-all":"Sélectionner tout","color.red":"Rouge","color.orange":"Orange","color.yellow":"Jaune","color.lime":"Citron vert","color.green":"Vert","color.teal":"Turquoise","color.cyan":"Cyan","color.blue":"Bleu","color.indigo":"Indigo","color.purple":"Violet","color.magenta":"Magenta","color.black":"Noir","color.dark-grey":"Gris foncé","color.grey":"Gris","color.light-grey":"Gris clair","color.white":"Blanc"},he:{"keyboard.tooltip.symbols":"סמלים","keyboard.tooltip.greek":"אותיות יווניות","keyboard.tooltip.numeric":"מספרי","keyboard.tooltip.alphabetic":"מכתבים רומיים","tooltip.copy to clipboard":"העתק ללוח","tooltip.redo":"לַעֲשׂוֹת שׁוּב","tooltip.toggle virtual keyboard":"החלף את המקלדת הווירטואלית","tooltip.undo":"לבטל","menu.insert matrix":"הכנס מטריקס","menu.borders":"מפרידי מטריקס","menu.array.add row above":"הוסף שורה אחרי","menu.array.add row below":"הוסף שורה לפני","menu.array.add column after":"הוסף עמודה אחרי","menu.array.add column before":"הוסף עמודה לפני","menu.array.delete row":"מחק שורה","menu.array.delete rows":"מחק שורות שנבחרו","menu.array.delete column":"מחק עמודה","menu.array.delete columns":"מחק עמודות שנבחרו","menu.mode":"מצב","menu.mode-math":"מתמטיקה","menu.mode-text":"טקסט","menu.mode-latex":"LaTeX","tooltip.blackboard":"לוח שחור","tooltip.bold":"מודגש","tooltip.italic":"נטוי","tooltip.fraktur":"פרקטור","tooltip.script":"כתב","tooltip.caligraphic":"קליגרפי","tooltip.typewriter":"מכונת כתיבה","tooltip.roman-upright":"רומי ישר","tooltip.row-by-col":"%@ × %@","menu.font-style":"סגנון גופן","menu.accent":"צליל","menu.decoration":"קישוט","menu.color":"צבע","menu.background-color":"רקע","menu.cut":"גזור","menu.copy":"העתק","menu.copy-as-latex":"העתק כ־LaTeX","menu.copy-as-ascii-math":"העתק כ־ASCII Math","menu.copy-as-mathml":"העתק כ־MathML","menu.paste":"הדבק","menu.select-all":"בחר הכל","color.red":"אדום","color.orange":"כתום","color.yellow":"צהוב","color.lime":"ירוק ליים","color.green":"ירוק","color.teal":"טיל","color.cyan":"ציאן","color.blue":"כחול","color.indigo":"אינדיגו","color.purple":"סגול","color.magenta":"מגנטה","color.black":"שחור","color.dark-grey":"אפור כהה","color.grey":"אפור","color.light-grey":"אפור בהיר","color.white":"לבן"},it:{"keyboard.tooltip.symbols":"Simboli","keyboard.tooltip.greek":"Lettere greche","keyboard.tooltip.numeric":"Numerico","keyboard.tooltip.alphabetic":"Lettere romane","tooltip.copy to clipboard":"Copia negli appunti","tooltip.cut to clipboard":"Taglia negli appunti","tooltip.paste from clipboard":"Incolla dagli appunti","tooltip.redo":"Ripeti","tooltip.toggle virtual keyboard":"Attiva/disattiva tastiera virtuale","tooltip.menu":"Menu","tooltip.undo":"Annulla","menu.borders":"Delimitatori","menu.insert matrix":"Inserisci matrice","menu.array.add row above":"Aggiungi riga sopra","menu.array.add row below":"Aggiungi riga sotto","menu.array.add column after":"Aggiungi colonna dopo","menu.array.add column before":"Aggiungi colonna prima","menu.array.delete row":"Elimina riga","menu.array.delete rows":"Elimina righe selezionate","menu.array.delete column":"Elimina colonna","menu.array.delete columns":"Elimina colonne selezionate","menu.mode":"Modalità","menu.mode-math":"Matematica","menu.mode-text":"Testo","menu.mode-latex":"LaTeX","menu.insert":"Inserisci","menu.insert.abs":"Valore assoluto","menu.insert.abs-template":"\\left|x\\right|","menu.insert.nth-root":"Radice n-esima","menu.insert.nth-root-template":"\\sqrt[n]{x}","menu.insert.log-base":"Logaritmo in base a","menu.insert.log-base-template":"\\log_a(x)","menu.insert.heading-calculus":"Calcolo","menu.insert.derivative":"Derivata","menu.insert.derivative-template":"\\dfrac{\\mathrm{d}}{\\mathrm{d}x}f(x)\\bigm|_{x=a}","menu.insert.nth-derivative":"Derivata n-esima","menu.insert.nth-derivative-template":"\\dfrac{\\mathrm{d}^n}{\\mathrm{d}x^n}f(x)\\bigm|_{x=a}","menu.insert.integral":"Integrale","menu.insert.integral-template":"$\\int_a^b f(x)\\,\\mathrm{d}x$","menu.insert.sum":"Somma","menu.insert.sum-template":"$\\sum_{i=1}^n x_i$","menu.insert.product":"Prodotto","menu.insert.product-template":"\\prod_{i=1}^n x_i","menu.insert.heading-complex-numbers":"Numeri complessi","menu.insert.modulus":"Modulo","menu.insert.modulus-template":"\\lvert z \\rvert","menu.insert.argument":"Argomento","menu.insert.argument-template":"\\arg(z)","menu.insert.real-part":"Parte reale","menu.insert.real-part-template":"\\Re(z)","menu.insert.imaginary-part":"Parte immaginaria","menu.insert.imaginary-part-template":"\\Im(z)","menu.insert.conjugate":"Coniugato","menu.insert.conjugate-template":"\\overline{z}","tooltip.blackboard":"Lavagna","tooltip.bold":"Grassetto","tooltip.italic":"Corsivo","tooltip.fraktur":"Fraktur","tooltip.script":"Script","tooltip.caligraphic":"Calligrafico","tooltip.typewriter":"Macchina da scrivere","tooltip.roman-upright":"Romano diritto","tooltip.row-by-col":"%@ × %@","menu.font-style":"Stile carattere","menu.accent":"Accento","menu.decoration":"Decorazione","menu.color":"Colore","menu.background-color":"Sfondo","menu.cut":"Taglia","menu.copy":"Copia","menu.copy-as-latex":"Copia come LaTeX","menu.copy-as-ascii-math":"Copia come ASCII Math","menu.copy-as-mathml":"Copia come MathML","menu.paste":"Incolla","menu.select-all":"Seleziona tutto","color.red":"Rosso","color.orange":"Arancione","color.yellow":"Giallo","color.lime":"Lime","color.green":"Verde","color.teal":"Verde acqua","color.cyan":"Ciano","color.blue":"Blu","color.indigo":"Indaco","color.purple":"Viola","color.magenta":"Magenta","color.black":"Nero","color.dark-grey":"Grigio scuro","color.grey":"Grigio","color.light-grey":"Grigio chiaro","color.white":"Bianco"},ja:{"keyboard.tooltip.symbols":"記号","keyboard.tooltip.greek":"ギリシア文字","keyboard.tooltip.numeric":"数値","keyboard.tooltip.alphabetic":"ローマ字","tooltip.copy to clipboard":"クリップボードにコピー","tooltip.cut to clipboard":"クリップボードに切り取り","tooltip.paste from clipboard":"クリップボードから貼り付け","tooltip.redo":"やり直し","tooltip.toggle virtual keyboard":"仮想キーボードの切り替え","tooltip.menu":"メニュー","tooltip.undo":"元に戻す","menu.borders":"行列の区切り文字","menu.insert matrix":"行列を挿入","menu.array.add row above":"後に行を追加","menu.array.add row below":"前に行を追加","menu.array.add column after":"後に列を追加","menu.array.add column before":"前に列を追加","menu.array.delete row":"行を削除","menu.array.delete rows":"選択した行を削除","menu.array.delete column":"列を削除","menu.array.delete columns":"選択した列を削除","menu.mode":"モード","menu.mode-math":"数式","menu.mode-text":"テキスト","menu.mode-latex":"LaTeX","menu.insert":"挿入","menu.insert.abs":"絶対値","menu.insert.nth-root":"n 乗根","menu.insert.log-base":"底が a の対数","menu.insert.heading-calculus":"微積分","menu.insert.derivative":"導関数","menu.insert.nth-derivative":"n 階導関数","menu.insert.integral":"積分","menu.insert.sum":"総和","menu.insert.product":"総積","menu.insert.heading-complex-numbers":"複素数","menu.insert.modulus":"絶対値","menu.insert.argument":"偏角","menu.insert.real-part":"実部","menu.insert.imaginary-part":"虚部","menu.insert.conjugate":"共役複素数","tooltip.blackboard":"黒板","tooltip.bold":"太字","tooltip.italic":"イタリック体","tooltip.fraktur":"フラクトゥール","tooltip.script":"スクリプト","tooltip.caligraphic":"カリグラフィック","tooltip.typewriter":"タイプライター","tooltip.roman-upright":"ローマ直立","tooltip.row-by-col":"%@ × %@","menu.font-style":"フォントスタイル","menu.accent":"アクセント","menu.decoration":"装飾","menu.color":"色","menu.background-color":"背景","menu.cut":"切り取り","menu.copy":"コピー","menu.copy-as-latex":"LaTeX としてコピー","menu.copy-as-typst":"Typst としてコピー","menu.copy-as-ascii-math":"ASCII Math としてコピー","menu.copy-as-mathml":"MathML としてコピー","menu.paste":"貼り付け","menu.select-all":"すべて選択","color.red":"赤","color.orange":"オレンジ","color.yellow":"黄色","color.lime":"ライム","color.green":"緑","color.teal":"ティール","color.cyan":"シアン","color.blue":"青","color.indigo":"インディゴ","color.purple":"紫","color.magenta":"マゼンタ","color.black":"黒","color.dark-grey":"濃いグレー","color.grey":"グレー","color.light-grey":"薄いグレー","color.white":"白"},ko:{"keyboard.tooltip.symbols":"기호","keyboard.tooltip.greek":"그리스 문자","keyboard.tooltip.numeric":"숫자","keyboard.tooltip.alphabetic":"로마 문자","tooltip.copy to clipboard":"클립 보드에 복사","tooltip.redo":"다시 실행","tooltip.toggle virtual keyboard":"가상 키보드 전환","tooltip.undo":"실행 취소","menu.insert matrix":"행렬 삽입","menu.borders":"행렬 구분 기호","menu.array.add row above":"뒤에 행 추가","menu.array.add row below":"앞에 행 추가","menu.array.add column after":"뒤에 열 추가","menu.array.add column before":"앞에 열 추가","menu.array.delete row":"행 삭제","menu.array.delete rows":"선택한 행 삭제","menu.array.delete column":"열 삭제","menu.array.delete columns":"선택한 열 삭제","menu.mode":"모드","menu.mode-math":"수식","menu.mode-text":"텍스트","menu.mode-latex":"LaTeX","tooltip.blackboard":"칠판","tooltip.bold":"굵게","tooltip.italic":"이탤릭","tooltip.fraktur":"프랙투어","tooltip.script":"첨자","tooltip.caligraphic":"필기체","tooltip.typewriter":"타자기","tooltip.roman-upright":"일반 로마자","tooltip.row-by-col":"%@ × %@","menu.font-style":"글꼴 스타일","menu.accent":"발음 기호","menu.decoration":"장식","menu.color":"색상","menu.background-color":"배경","menu.cut":"잘라내기","menu.copy":"복사","menu.copy-as-latex":"LaTeX로 복사","menu.copy-as-ascii-math":"ASCIIMath로 복사","menu.copy-as-mathml":"MathML로 복사","menu.paste":"붙여넣기","menu.select-all":"모두 선택","color.red":"빨강","color.orange":"주황","color.yellow":"노랑","color.lime":"라임","color.green":"초록","color.teal":"청록","color.cyan":"청색","color.blue":"파랑","color.indigo":"남색","color.purple":"보라","color.magenta":"자홍","color.black":"검정","color.dark-grey":"진한 회색","color.grey":"회색","color.light-grey":"연한 회색","color.white":"흰색"},pl:{"keyboard.tooltip.symbols":"Symbolika","keyboard.tooltip.greek":"Litery greckie","keyboard.tooltip.numeric":"Numeryczne","keyboard.tooltip.alphabetic":"Litery rzymskie","tooltip.copy to clipboard":"Kopiuj do Schowka","tooltip.cut to clipboard":"Wytnij ze Schowka","tooltip.paste from clipboard":"Wklej ze Schowka","tooltip.redo":"Przywróć","tooltip.toggle virtual keyboard":"Przełącz klawiaturę wirtualną","tooltip.menu":"Menu","tooltip.undo":"Cofnij","menu.borders":"Ograniczniki macierzy","menu.insert matrix":"Wstaw macierz","menu.array.add row above":"Dodaj wiersz przed","menu.array.add row below":"Dodaj wiersz po","menu.array.add column after":"Dodaj kolumnę po","menu.array.add column before":"Dodaj kolumnę przed","menu.array.delete row":"Usuń wiersz","menu.array.delete rows":"Usuń wybrane wiersze","menu.array.delete column":"Usuń kolumnę","menu.array.delete columns":"Usuń wybrane kolumny","menu.mode":"Tryb","menu.mode-math":"Formuła","menu.mode-text":"Tekst","menu.mode-latex":"LaTeX","menu.insert":"Wstaw","menu.insert.abs":"Wartość bezwzględna","menu.insert.abs-template":"\\left|x\\right|","menu.insert.nth-root":"Pierwiastek n-tego stopnia","menu.insert.nth-root-template":"\\sqrt[n]{x}","menu.insert.log-base":"Logarytm o podstawie a","menu.insert.log-base-template":"\\log_a(x)","menu.insert.heading-calculus":"Rachunek różniczkowy i całkowy","menu.insert.derivative":"Pochodna","menu.insert.derivative-template":"\\dfrac{\\mathrm{d}}{\\mathrm{d}x}f(x)\\bigm|_{x=a}","menu.insert.nth-derivative":"Pochodna n-tego rzędu","menu.insert.nth-derivative-template":"\\dfrac{\\mathrm{d}^n}{\\mathrm{d}x^n}f(x)\\bigm|_{x=a}","menu.insert.integral":"Całka","menu.insert.integral-template":"$\\int_a^b f(x)\\,\\mathrm{d}x$","menu.insert.sum":"Suma","menu.insert.sum-template":"$\\sum_{i=1}^n x_i$","menu.insert.product":"Iloczyn","menu.insert.product-template":"\\prod_{i=1}^n x_i","menu.insert.heading-complex-numbers":"Liczby zespolone","menu.insert.modulus":"Moduł","menu.insert.modulus-template":"\\lvert z \\rvert","menu.insert.argument":"Argument","menu.insert.argument-template":"\\arg(z)","menu.insert.real-part":"Część rzeczywista","menu.insert.real-part-template":"\\Re(z)","menu.insert.imaginary-part":"Część urojona","menu.insert.imaginary-part-template":"\\Im(z)","menu.insert.conjugate":"Sprzężenie","menu.insert.conjugate-template":"\\overline{z}","tooltip.blackboard":"Tablica","tooltip.bold":"Pogrubienie","tooltip.italic":"Kursywa","tooltip.fraktur":"Fraktura","tooltip.script":"Skrypt","tooltip.caligraphic":"Kaligraficzny","tooltip.typewriter":"Maszynowy","tooltip.roman-upright":"Rzymski prosto","tooltip.row-by-col":"%@ × %@","menu.font-style":"Styl czcionki","menu.accent":"Akcent","menu.decoration":"Dekoracja","menu.color":"Kolor","menu.background-color":"Tło","menu.cut":"Wytnij","menu.copy":"Kopiuj","menu.copy-as-latex":"Kopiuj jako LaTeX","menu.copy-as-ascii-math":"Kopiuj jako ASCII Math","menu.copy-as-mathml":"Kopiuj jako MathML","menu.paste":"Wklej","menu.select-all":"Zaznacz wszystko","color.red":"Czerwony","color.orange":"Pomarańczowy","color.yellow":"Żółty","color.lime":"Limetkowy","color.green":"Zielony","color.teal":"Turkusowy","color.cyan":"Cyjan","color.blue":"Niebieski","color.indigo":"Indygo","color.purple":"Fioletowy","color.magenta":"Magenta","color.black":"Czarny","color.dark-grey":"Ciemnoszary","color.grey":"Szary","color.light-grey":"Jasnoszary","color.white":"Biały"},pt:{"keyboard.tooltip.symbols":"Símbolos","keyboard.tooltip.greek":"Letras gregas","keyboard.tooltip.numeric":"Numérico","keyboard.tooltip.alphabetic":"Letras romanas","tooltip.copy to clipboard":"Copiar para área de transferência","tooltip.redo":"Refazer","tooltip.toggle virtual keyboard":"Alternar teclado virtual","tooltip.undo":"Desfazer","menu.insert matrix":"Inserir Matriz","menu.borders":"Delimitadores de matriz","menu.array.add row above":"Adicionar linha depois","menu.array.add row below":"Adicionar linha antes","menu.array.add column after":"Adicionar coluna depois","menu.array.add column before":"Adicionar coluna antes","menu.array.delete row":"Excluir linha","menu.array.delete rows":"Excluir linhas selecionadas","menu.array.delete column":"Apagar Coluna","menu.array.delete columns":"Excluir Colunas Selecionadas","menu.mode":"Modo","menu.mode-math":"Fórmula","menu.mode-text":"Texto","menu.mode-latex":"LaTeX","tooltip.blackboard":"Quadro Negro","tooltip.bold":"Negrito","tooltip.italic":"Itálico","tooltip.fraktur":"Fraktur","tooltip.script":"Script","tooltip.caligraphic":"Caligráfico","tooltip.typewriter":"Máquina de Escrever","tooltip.roman-upright":"Romano Vertical","tooltip.row-by-col":"%@ × %@","menu.font-style":"Estilo da Fonte","menu.accent":"Acento","menu.decoration":"Decoração","menu.color":"Cor","menu.background-color":"Cor de Fundo","menu.cut":"Recortar","menu.copy":"Copiar","menu.copy-as-latex":"Copiar como LaTeX","menu.copy-as-ascii-math":"Copiar como ASCII Math","menu.copy-as-mathml":"Copiar como MathML","menu.paste":"Colar","menu.select-all":"Selecionar Tudo","color.red":"Vermelho","color.orange":"Laranja","color.yellow":"Amarelo","color.lime":"Verde Lima","color.green":"Verde","color.teal":"Verde-azulado","color.cyan":"Ciano","color.blue":"Azul","color.indigo":"Índigo","color.purple":"Roxo","color.magenta":"Magenta","color.black":"Preto","color.dark-grey":"Cinza Escuro","color.grey":"Cinza","color.light-grey":"Cinza Claro","color.white":"Branco"},uk:{"keyboard.tooltip.symbols":"Символи","keyboard.tooltip.greek":"Грецькі літери","keyboard.tooltip.numeric":"Числовий","keyboard.tooltip.alphabetic":"Римські літери","tooltip.copy to clipboard":"Копіювати в буфер обміну","tooltip.cut to clipboard":"Вирізати в буфер обміну","tooltip.paste from clipboard":"Вставити з буфера обміну","tooltip.redo":"Повторити","tooltip.toggle virtual keyboard":"Переключити віртуальну клавіатуру","tooltip.menu":"Меню","tooltip.undo":"Скасувати","menu.borders":"Межі","menu.insert matrix":"Вставити матрицю","menu.array.add row above":"Додати рядок перед","menu.array.add row below":"Додати рядок після","menu.array.add column after":"Додати стовпець після","menu.array.add column before":"Додати стовпець перед","menu.array.delete row":"Видалити рядок","menu.array.delete rows":"Видалити вибрані рядки","menu.array.delete column":"Видалити стовпець","menu.array.delete columns":"Видалити вибрані стовпці","menu.mode":"Режим","menu.mode-math":"Математика","menu.mode-text":"Текст","menu.mode-latex":"LaTeX","menu.insert":"Вставити","menu.insert.abs":"Абсолютне значення","menu.insert.abs-template":"\\left|x\\right|","menu.insert.nth-root":"Корінь n-го степеня","menu.insert.nth-root-template":"\\sqrt[n]{x}","menu.insert.log-base":"Логарифм за основою a","menu.insert.log-base-template":"\\log_a(x)","menu.insert.heading-calculus":"Обчислення","menu.insert.derivative":"Похідна","menu.insert.derivative-template":"\\dfrac{\\mathrm{d}}{\\mathrm{d}x}f(x)\\bigm|_{x=a}","menu.insert.nth-derivative":"Похідна n-го порядку","menu.insert.nth-derivative-template":"\\dfrac{\\mathrm{d}^n}{\\mathrm{d}x^n}f(x)\\bigm|_{x=a}","menu.insert.integral":"Інтеграл","menu.insert.integral-template":"$\\int_a^b f(x)\\,\\mathrm{d}x$","menu.insert.sum":"Сума","menu.insert.sum-template":"$\\sum_{i=1}^n x_i$","menu.insert.product":"Добуток","menu.insert.product-template":"\\prod_{i=1}^n x_i","menu.insert.heading-complex-numbers":"Комплексні числа","menu.insert.modulus":"Модуль","menu.insert.modulus-template":"\\lvert z \\rvert","menu.insert.argument":"Аргумент","menu.insert.argument-template":"\\arg(z)","menu.insert.real-part":"Дійсна частина","menu.insert.real-part-template":"\\Re(z)","menu.insert.imaginary-part":"Уявна частина","menu.insert.imaginary-part-template":"\\Im(z)","menu.insert.conjugate":"Спряжене число","menu.insert.conjugate-template":"\\overline{z}","tooltip.blackboard":"Дошка","tooltip.bold":"Жирний","tooltip.italic":"Курсив","tooltip.fraktur":"Фрактурний","tooltip.script":"Рукописний","tooltip.caligraphic":"Каліграфічний","tooltip.typewriter":"Друкарський","tooltip.roman-upright":"Прямий римський","tooltip.row-by-col":"%@ × %@","menu.font-style":"Стиль шрифту","menu.accent":"Акцент","menu.decoration":"Оформлення","menu.color":"Колір","menu.background-color":"Фон","menu.cut":"Вирізати","menu.copy":"Копіювати","menu.copy-as-latex":"Копіювати як LaTeX","menu.copy-as-ascii-math":"Копіювати як ASCII Math","menu.copy-as-mathml":"Копіювати як MathML","menu.paste":"Вставити","menu.select-all":"Вибрати все","color.red":"Червоний","color.orange":"Помаранчевий","color.yellow":"Жовтий","color.lime":"Лаймовий","color.green":"Зелений","color.teal":"Бірюзовий","color.cyan":"Синьо-зелений","color.blue":"Синій","color.indigo":"Індиго","color.purple":"Фіолетовий","color.magenta":"Пурпурний","color.black":"Чорний","color.dark-grey":"Темно-сірий","color.grey":"Сірий","color.light-grey":"Світло-сірий","color.white":"Білий"},"zh-cn":{"keyboard.tooltip.symbols":"符号","keyboard.tooltip.greek":"希腊字母","keyboard.tooltip.numeric":"数字","keyboard.tooltip.alphabetic":"罗马字母","tooltip.copy to clipboard":"复制到剪贴板","tooltip.redo":"重做","tooltip.toggle virtual keyboard":"切换虚拟键盘","tooltip.undo":"撤消","menu.insert matrix":"插入矩阵","menu.borders":"矩阵分隔符","menu.array.add row above":"在后面添加行","menu.array.add row below":"在前面添加行","menu.array.add column after":"在后面添加列r","menu.array.add column before":"在前面添加列","menu.array.delete row":"删除行","menu.array.delete rows":"删除选定行","menu.array.delete column":"删除列","menu.array.delete columns":"删除选定的列","menu.mode":"模式","menu.mode-math":"数学","menu.mode-text":"文本","menu.mode-latex":"LaTeX","tooltip.blackboard":"黑板","tooltip.bold":"粗体","tooltip.italic":"斜体","tooltip.fraktur":"Fraktur","tooltip.script":"脚本","tooltip.caligraphic":"草书","tooltip.typewriter":"打字机","tooltip.roman-upright":"罗马直立","tooltip.row-by-col":"%@ × %@","menu.font-style":"字体样式","menu.accent":"重音","menu.decoration":"装饰","menu.color":"颜色","menu.background-color":"背景","menu.cut":"剪切","menu.copy":"复制","menu.copy-as-latex":"复制为 LaTeX","menu.copy-as-ascii-math":"复制为 ASCII Math","menu.copy-as-mathml":"复制为 MathML","menu.paste":"粘贴","menu.select-all":"全选","color.red":"红色","color.orange":"橙色","color.yellow":"黄色","color.lime":"绿黄色","color.green":"绿色","color.teal":"青色","color.cyan":"蓝绿色","color.blue":"蓝色","color.indigo":"靛蓝色","color.purple":"紫色","color.magenta":"洋红色","color.black":"黑色","color.dark-grey":"深灰色","color.grey":"灰色","color.light-grey":"浅灰色","color.white":"白色"},"zh-tw":{"keyboard.tooltip.symbols":"符號","keyboard.tooltip.greek":"希臘字母","keyboard.tooltip.numeric":"數字","keyboard.tooltip.alphabetic":"羅馬字母","tooltip.copy to clipboard":"複製到剪貼板","tooltip.redo":"重做","tooltip.toggle virtual keyboard":"切換虛擬鍵盤","tooltip.undo":"撤消","menu.insert matrix":"插入矩陣","menu.borders":"矩陣分隔符","menu.array.add row above":"在後面添加行","menu.array.add row below":"在前面添加行","menu.array.add column after":"在後面添加列","menu.array.add column before":"在前面添加列","menu.array.delete row":"刪除行","menu.array.delete rows":"刪除選定行","menu.array.delete column":"刪除列","menu.array.delete columns":"刪除選定的列","menu.mode":"模式","menu.mode-math":"數學","menu.mode-text":"文本","menu.mode-latex":"LaTeX","tooltip.blackboard":"黑板","tooltip.bold":"粗體","tooltip.italic":"斜體","tooltip.fraktur":"Fraktur","tooltip.script":"腳本","tooltip.caligraphic":"草書","tooltip.typewriter":"打字機","tooltip.roman-upright":"羅馬直立","tooltip.row-by-col":"%@ × %@","menu.font-style":"字體樣式","menu.accent":"重音","menu.decoration":"裝飾","menu.color":"顏色","menu.background-color":"背景","menu.cut":"剪下","menu.copy":"複製","menu.copy-as-latex":"複製為 LaTeX","menu.copy-as-ascii-math":"複製為 ASCII Math","menu.copy-as-mathml":"複製為 MathML","menu.paste":"貼上","menu.select-all":"全選","color.red":"紅色","color.orange":"橙色","color.yellow":"黃色","color.lime":"綠黃色","color.green":"綠色","color.teal":"青色","color.cyan":"藍綠色","color.blue":"藍色","color.indigo":"靛藍色","color.purple":"紫色","color.magenta":"洋紅色","color.black":"黑色","color.dark-grey":"深灰色","color.grey":"灰色","color.light-grey":"淺灰色","color.white":"白色"}},Os={strings:a_r,_locale:"",_dirty:!1,_subscribers:[],_numberFormatter:void 0,get locale(){return Os._locale||(Os._locale=zw()?navigator.language.slice(0,5):"en-US"),Os._locale},set locale(t){Os._locale=t,Os._numberFormatter=void 0,Os.dirty=!0},get numberFormatter(){if(!Os._numberFormatter)try{Os._numberFormatter=new Intl.NumberFormat(Os.locale)}catch{try{Os._numberFormatter=new Intl.NumberFormat(Os.locale.slice(0,2))}catch{Os._numberFormatter=new Intl.NumberFormat("en-US")}}return Os._numberFormatter},merge(t,e){if(typeof t=="string"&&e)Os.strings[t]=Xt(Xt({},Os.strings[t]),e),Os.dirty=!0;else for(let i of Object.keys(t))Os.merge(i,t[i])},get dirty(){return Os._dirty},set dirty(t){Os._dirty||Os._dirty===t||(Os._dirty=!0,setTimeout(()=>{Os._dirty=!1,this._subscribers.forEach(e=>e?.())},0))},subscribe(t){return Os._subscribers.push(t),Os._subscribers.length-1},unsubscribe(t){t<0||t>=Os._subscribers.length||(Os._subscribers[t]=void 0)},update(t){let e=t.querySelectorAll("[data-l10n-tooltip]");for(let i of e){let n=i.getAttribute("data-l10n-tooltip");if(n){let r=Ys(n);r&&i.setAttribute("data-tooltip",r)}}e=t.querySelectorAll("[data-l10n-arial-label]");for(let i of e){let n=i.getAttribute("data-l10n-arial-label");if(n){let r=Ys(n);r&&i.setAttribute("aria-label",r)}}}};
var l_r={m0:"#3F3D99",m1:"#993D71",m2:"#998B3D",m3:"#3D9956",m4:"#3D5A99",m5:"#993D90",m6:"#996D3D",m7:"#43993D",m8:"#3D7999",m9:"#843D99"},g_r={blue:"#0072BD",orange:"#D95319",yellow:"#EDB120",purple:"#7E2F8E",green:"#77AC30",cyan:"#4DBEEE",red:"#A2142F"},$K={red:"#fbbbb6",orange:"#ffe0c2",yellow:"#fff1c2",lime:"#d0e8b9",green:"#bceac4",teal:"#b9f1f1",cyan:"#b8e5c9",blue:"#b6d9fb",indigo:"#d1c2f0",purple:"#e3baf8",magenta:"#f9c8e0",black:"#353535","dark-grey":"#8C8C8C",grey:"#D0D0D0","light-grey":"#F0F0F0",white:"#ffffff"},qK={red:"#d7170b",orange:"#fe8a2b",yellow:"#ffc02b",lime:"#63b215",green:"#21ba3a",teal:"#17cfcf",cyan:"#13a7ec",blue:"#0d80f2",indigo:"#63c",purple:"#a219e6",magenta:"#eb4799",black:"#000","dark-grey":"#666",grey:"#A6A6A6","light-grey":"#d4d5d2",white:"#ffffff"},aji={Red:"red",Orange:"orange",Yellow:"yellow",LimeGreen:"lime",Green:"green",TealBlue:"teal",Blue:"blue",Violet:"indigo",Purple:"purple",Magenta:"magenta",Black:"black",Gray:"grey",White:"white"},u_r={Apricot:"#FBB982",Aquamarine:"#00B5BE",Bittersweet:"#C04F17",Black:"#221E1F",Blue:"#2D2F92",BlueGreen:"#00B3B8",BlueViolet:"#473992",BrickRed:"#B6321C",Brown:"#792500",BurntOrange:"#F7921D",CadetBlue:"#74729A",CarnationPink:"#F282B4",Cerulean:"#00A2E3",CornflowerBlue:"#41B0E4",Cyan:"#00AEEF",Dandelion:"#FDBC42",DarkOrchid:"#A4538A",Emerald:"#00A99D",ForestGreen:"#009B55",Fuchsia:"#8C368C",Goldenrod:"#FFDF42",Gray:"#949698",Green:"#00A64F",GreenYellow:"#DFE674",JungleGreen:"#00A99A",Lavender:"#F49EC4",Limegreen:"#8DC73E",Magenta:"#EC008C",Mahogany:"#A9341F",Maroon:"#AF3235",Melon:"#F89E7B",MidnightBlue:"#006795",Mulberry:"#A93C93",NavyBlue:"#006EB8",OliveGreen:"#3C8031",Orange:"#F58137",OrangeRed:"#ED135A",Orchid:"#AF72B0",Peach:"#F7965A",Periwinkle:"#7977B8",PineGreen:"#008B72",Plum:"#92268F",ProcessBlue:"#00B0F0",Purple:"#99479B",RawSienna:"#974006",Red:"#ED1B23",RedOrange:"#F26035",RedViolet:"#A1246B",Rhodamine:"#EF559F",RoyalBlue:"#0071BC",RoyalPurple:"#613F99",RubineRed:"#ED017D",Salmon:"#F69289",SeaGreen:"#3FBC9D",Sepia:"#671800",SkyBlue:"#46C5DD",SpringGreen:"#C6DC67",Tan:"#DA9D76",TealBlue:"#00AEB3",Thistle:"#D883B7",Turquoise:"#00B4CE",Violet:"#58429B",VioletRed:"#EF58A0",White:"#FFFFFF",WildStrawberry:"#EE2967",Yellow:"#FFF200",YellowGreen:"#98CC70",YellowOrange:"#FAA21A"};








var lji={60:"\\lt",62:"\\gt",111:"o",38:"\\&",123:"\\lbrace",125:"\\rbrace",91:"\\lbrack",93:"\\rbrack",58:"\\colon",160:"~",172:"\\neg",183:"\\cdot",188:"\\frac{1}{4}",189:"\\frac{1}{2}",190:"\\frac{3}{4}",8304:"^{0}",8305:"^{i}",185:"^{1}",178:"^{2}",179:"^{3}",8224:"\\dagger",8225:"\\ddagger",8230:"\\ldots",8308:"^{4}",8309:"^{5}",8310:"^{6}",8311:"^{7}",8312:"^{8}",8313:"^{9}",8314:"^{+}",8315:"^{-}",8316:"^{=}",8319:"^{n}",8320:"_{0}",8321:"_{1}",8322:"_{2}",8323:"_{3}",8324:"_{4}",8325:"_{5}",8326:"_{6}",8327:"_{7}",8328:"_{8}",8329:"_{9}",8330:"_{+}",8331:"_{-}",8332:"_{=}",8336:"_{a}",8337:"_{e}",8338:"_{o}",8339:"_{x}",8242:"\\prime",39:"\\prime",8592:"\\gets",8594:"\\to",9651:"\\triangle",9661:"\\triangledown",8715:"\\owns",8727:"\\ast",8739:"\\vert",8741:"\\Vert",8743:"\\land",8744:"\\lor",8901:"\\cdot",8904:"\\bowtie",8800:"\\ne",8804:"\\le",8805:"\\ge",8869:"\\bot",10178:"\\perp",10231:"\\biconditional",10232:"\\impliedby",10233:"\\implies",10234:"\\iff",8450:"\\mathbb{C}",8469:"\\mathbb{N}",8473:"\\mathbb{P}",8474:"\\mathbb{Q}",8477:"\\mathbb{R}",8484:"\\mathbb{Z}",8461:"\\mathbb{H}",8476:"\\Re",8465:"\\Im",42:"\\ast",11036:"\\square",9633:"\\square",8720:"\\coprod",8716:"\\not\\ni",9671:"\\diamond",8846:"\\uplus",8851:"\\sqcap",8852:"\\sqcup",8768:"\\wr",8750:"\\oint",8226:"\\textbullet",8722:"-",978:"\\Upsilon"},dgt={119893:8462,119965:8492,119968:8496,119969:8497,119971:8459,119972:8464,119975:8466,119976:8499,119981:8475,119994:8495,119996:8458,120004:8500,120070:8493,120075:8460,120076:8465,120085:8476,120093:8488,120122:8450,120127:8461,120133:8469,120135:8473,120136:8474,120137:8477,120145:8484},gji=[{start:119808,len:26,offset:65,style:"bold"},{start:119834,len:26,offset:97,style:"bold"},{start:120488,len:25,offset:913,style:"bold"},{start:120514,len:25,offset:945,style:"bold"},{start:119860,len:26,offset:65,style:"italic"},{start:119886,len:26,offset:97,style:"italic"},{start:120546,len:25,offset:913,style:"italic"},{start:120572,len:25,offset:945,style:"italic"},{start:119912,len:26,offset:65,style:"bolditalic"},{start:119938,len:26,offset:97,style:"bolditalic"},{start:120604,len:25,offset:913,style:"bolditalic"},{start:120630,len:25,offset:945,style:"bolditalic"},{start:120782,len:10,offset:48,variant:"main",style:"bold"},{start:119964,len:26,offset:65,variant:"script"},{start:119990,len:26,offset:97,variant:"script"},{start:120016,len:26,offset:65,variant:"script",style:"bold"},{start:120042,len:26,offset:97,variant:"script",style:"bold"},{start:120068,len:26,offset:65,variant:"fraktur"},{start:120094,len:26,offset:97,variant:"fraktur"},{start:120172,len:26,offset:65,variant:"fraktur",style:"bold"},{start:120198,len:26,offset:97,variant:"fraktur",style:"bold"},{start:120120,len:26,offset:65,variant:"double-struck"},{start:120146,len:26,offset:97,variant:"double-struck"},{start:120792,len:10,offset:48,variant:"double-struck"},{start:120432,len:26,offset:65,variant:"monospace"},{start:120458,len:26,offset:97,variant:"monospace"},{start:120822,len:10,offset:48,variant:"monospace"},{start:120224,len:26,offset:65,variant:"sans-serif"},{start:120250,len:26,offset:97,variant:"sans-serif"},{start:120276,len:26,offset:65,variant:"sans-serif",style:"bold"},{start:120302,len:26,offset:97,variant:"sans-serif",style:"bold"},{start:120328,len:26,offset:65,variant:"sans-serif",style:"italic"},{start:120354,len:26,offset:97,variant:"sans-serif",style:"italic"},{start:120380,len:26,offset:65,variant:"sans-serif",style:"bolditalic"},{start:120406,len:26,offset:97,variant:"sans-serif",style:"bolditalic"},{start:120662,len:25,offset:913,variant:"sans-serif",style:"bold"},{start:120688,len:25,offset:945,variant:"sans-serif",style:"bold"},{start:120720,len:25,offset:913,variant:"sans-serif",style:"bolditalic"},{start:120746,len:25,offset:945,variant:"sans-serif",style:"bolditalic"},{start:120803,len:10,offset:48,variant:"sans-serif"},{start:120812,len:10,offset:48,variant:"sans-serif",style:"bold"}];



var Hde={},ike=Xt({},lji),_U={},KZt={},C_r={darr:"\\downarrow",dArr:"\\Downarrow",Darr:"\\Downarrow",lang:"\\langle",rang:"\\rangle",uarr:"\\uparrow",uArr:"\\Uparrow",Uarr:"\\Uparrow",C:"\\mathbb{C}",H:"\\mathbb{H}",N:"\\mathbb{N}",Q:"\\mathbb{Q}",R:"\\mathbb{R}",Z:"\\mathbb{Z}",alef:"\\aleph",alefsym:"\\aleph",Alpha:"\\mathrm{A}",Beta:"\\mathrm{B}",bull:"\\bullet",Chi:"\\mathrm{X}",clubs:"\\clubsuit",cnums:"\\mathbb{C}",Complex:"\\mathbb{C}",Dagger:"\\ddagger",diamonds:"\\diamondsuit",doublecap:"\\Cap",doublecup:"\\Cup",empty:"\\emptyset",Epsilon:"\\mathrm{E}",Eta:"\\mathrm{H}",exist:"\\exists",hArr:"\\Leftrightarrow",harr:"\\leftrightarrow",Harr:"\\Leftrightarrow",hearts:"\\heartsuit",image:"\\Im",infin:"\\infty",Iota:"\\mathrm{I}",isin:"\\in",Kappa:"\\mathrm{K}",larr:"\\leftarrow",Larr:"\\Leftarrow",lArr:"\\Leftarrow",lrarr:"\\leftrightarrow",Lrarr:"\\Leftrightarrow",lrArr:"\\Leftrightarrow",Mu:"\\mathrm{M}",natnums:"\\mathbb{N}",Nu:"\\mathrm{N}",Omicron:"\\mathrm{O}",part:"\\partial",plusmn:"\\pm",rarr:"\\rightarrow",Rarr:"\\Rightarrow",rArr:"\\Rightarrow",real:"\\Re",reals:"\\mathbb{R}",Reals:"\\mathbb{R}",restriction:"\\upharpoonright",Rho:"\\mathrm{P}",sdot:"\\cdot",sect:"\\S",spades:"\\spadesuit",sub:"\\subset",sube:"\\subseteq",supe:"\\supseteq",Tau:"\\mathrm{T}",thetasym:"\\vartheta",varcoppa:"\\coppa",weierp:"\\wp",Zeta:"\\mathrm{Z}"},A_r={varGamma:"\\mathit{\\Gamma}",varDelta:"\\mathit{\\Delta}",varTheta:"\\mathit{\\Theta}",varLambda:"\\mathit{\\Lambda}",varXi:"\\mathit{\\Xi}",varPi:"\\mathit{\\Pi}",varSigma:"\\mathit{\\Sigma}",varUpsilon:"\\mathit{\\Upsilon}",varPhi:"\\mathit{\\Phi}",varPsi:"\\mathit{\\Psi}",varOmega:"\\mathit{\\Omega}",pmod:{def:"\\quad(\\operatorname{mod}\\ #1)",args:1,expand:!1,captureSelection:!1},mod:{def:"\\quad\\operatorname{mod}\\,\\,#1",args:1,expand:!1},bmod:{def:"\\;\\mathbin{\\operatorname{mod }}",expand:!1}},b_r={bra:{def:"\\mathinner{\\langle{#1}|}",args:1,captureSelection:!1},ket:{def:"\\mathinner{|{#1}\\rangle}",args:1,captureSelection:!1},braket:{def:"\\mathinner{\\langle{#1}\\rangle}",args:1,captureSelection:!1},set:{def:"\\mathinner{\\lbrace #1 \\rbrace}",args:1,captureSelection:!1},Bra:{def:"\\left\\langle #1\\right|",args:1,captureSelection:!1},Ket:{def:"\\left|#1\\right\\rangle",args:1,captureSelection:!1},Braket:{def:"\\left\\langle{#1}\\right\\rangle",args:1,captureSelection:!1},Set:{def:"\\left\\lbrace #1 \\right\\rbrace",args:1,captureSelection:!1}},y_r={strut:{primitive:!0,def:"\\phantom{\\rule[0.3\\baselineskip]{0}{0.7\\baselineskip}}",args:0,captureSelection:!0},iff:{primitive:!0,captureSelection:!0,def:"\\;\\Longleftrightarrow\\;"},nicefrac:"^{#1}\\!\\!/\\!_{#2}",phase:{def:"\\enclose{phasorangle}{#1}",args:1,captureSelection:!1},rd:"\\mathrm{d}",rD:"\\mathrm{D}",odif:"\\mathrm{d}",doubleStruckCapitalN:"\\mathbb{N}",doubleStruckCapitalR:"\\mathbb{R}",doubleStruckCapitalQ:"\\mathbb{Q}",doubleStruckCapitalZ:"\\mathbb{Z}",doubleStruckCapitalP:"\\mathbb{P}",scriptCapitalE:"\\mathscr{E}",scriptCapitalH:"\\mathscr{H}",scriptCapitalL:"\\mathscr{L}",gothicCapitalC:"\\mathfrak{C}",gothicCapitalH:"\\mathfrak{H}",gothicCapitalI:"\\mathfrak{I}",gothicCapitalR:"\\mathfrak{R}",imaginaryI:"\\mathrm{i}",imaginaryJ:"\\mathrm{j}",exponentialE:"\\mathrm{e}",differentialD:"\\mathrm{d}",capitalDifferentialD:"\\mathrm{D}",mathstrut:{def:"\\vphantom{(}",primitive:!0},angl:"\\enclose{actuarial}{#1}",angln:"\\enclose{actuarial}{n}",anglr:"\\enclose{actuarial}{r}",anglk:"\\enclose{actuarial}{k}",mathtools:{primitive:!0,package:{ordinarycolon:":",vcentcolon:"\\mathrel{\\mathop\\ordinarycolon}",dblcolon:'{\\mathop{\\char"2237}}',coloneqq:'{\\mathop{\\char"2254}}',Coloneqq:'{\\mathop{\\char"2A74}}',coloneq:'{\\mathop{\\char"2254}}',Coloneq:'{\\mathop{\\char"2A74}}',eqqcolon:'{\\mathop{\\char"2255}}',Eqqcolon:'{\\mathop{\\char"3D\\char"2237}}',eqcolon:'{\\mathop{\\char"2255}}',Eqcolon:'{\\mathop{\\char"3D\\char"2237}}',colonapprox:'{\\mathop{\\char"003A\\char"2248}}',Colonapprox:'{\\mathop{\\char"2237\\char"2248}}',colonsim:'{\\mathop{\\char"3A\\char"223C}}',Colonsim:'{\\mathop{\\char"2237\\char"223C}}',colondash:"\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}",Colondash:"\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}",dashcolon:"\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\vcentcolon}",Dashcolon:"\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\dblcolon}"}},ratio:"\\vcentcolon",coloncolon:"\\dblcolon",colonequals:"\\coloneq",coloncolonequals:"\\Coloneq",equalscolon:"\\eqcolon",equalscoloncolon:"\\Eqcolon",colonminus:"\\colondash",coloncolonminus:"\\Colondash",minuscolon:"\\dashcolon",minuscoloncolon:"\\Dashcolon",coloncolonapprox:"\\Colonapprox",coloncolonsim:"\\Colonsim",simcolon:"\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\vcentcolon}",Simcolon:"\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\dblcolon}",simcoloncolon:"\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\dblcolon}",approxcolon:"\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\vcentcolon}",Approxcolon:"\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\dblcolon}",approxcoloncolon:"\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\dblcolon}",notni:"\\mathrel{\\char`∌}",limsup:"\\operatorname*{lim\\,sup}",liminf:"\\operatorname*{lim\\,inf}",injlim:"\\operatorname*{inj\\,lim}",projlim:"\\operatorname*{proj\\,lim}",varlimsup:"\\operatorname*{\\overline{lim}}",varliminf:"\\operatorname*{\\underline{lim}}",varinjlim:"\\operatorname*{\\underrightarrow{lim}}",varprojlim:"\\operatorname*{\\underleftarrow{lim}}",argmin:"\\operatorname*{arg\\,min}",argmax:"\\operatorname*{arg\\,max}",plim:"\\mathop{\\operatorname{plim}}\\limits",tripledash:{def:"\\vphantom{-}\\raise{4mu}{\\mkern1.5mu\\rule{2mu}{1.5mu}\\mkern{2.25mu}\\rule{2mu}{1.5mu}\\mkern{2.25mu}\\rule{2mu}{1.5mu}\\mkern{2mu}}",expand:!0},"braket.sty":{package:b_r},"amsmath.sty":{package:A_r,primitive:!0},"texvc.sty":{package:C_r,primitive:!1}},M7={" ":32,"\\!":33,"\\#":35,"\\$":36,"\\%":37,"\\&":38,"\\_":95,"-":45,"\\textunderscore":95,"\\euro":8364,"\\maltese":10016,"\\{":123,"\\}":125,"\\textbraceleft":123,"\\textbraceright":125,"\\lbrace":123,"\\rbrace":125,"\\lbrack":91,"\\rbrack":93,"\\nobreakspace":160,"\\ldots":8230,"\\textellipsis":8230,"\\backslash":92,"`":8216,"'":8217,"``":8220,"''":8221,"\\degree":176,"\\textasciicircum":94,"\\textasciitilde":126,"\\textasteriskcentered":42,"\\textbackslash":92,"\\textbullet":8226,"\\textdollar":36,"\\textsterling":163,"\\textdagger":8224,"\\textdaggerdbl":8225,"–":8211,"—":8212,"‘":8216,"’":8217,"“":8220,"”":8221,'"':8221,"\\ss":223,"\\ae":230,"\\oe":339,"\\AE":198,"\\OE":338,"\\O":216,"\\i":305,"\\j":567,"\\aa":229,"\\AA":197},v_r=/[\w!@*()=+{}\[\]\\';:?/.,~<>`|$%#&^" \-]/,hgt,Tde;JJr()?(hgt=new RegExp("\\p{Letter}","u"),Tde=new RegExp("[0-9\\p{Letter}]","u")):(hgt=/[a-zA-ZаАбБвВгГдДеЕёЁжЖзЗиИйЙкКлЛмМнНоОпПрРсСтТуУфФхХцЦчЧшШщЩъЪыЫьЬэЭюЮяĄąĆćĘęŁłŃńÓóŚśŹźŻżàâäôéèëêïîçùûüÿæœÀÂÄÔÉÈËÊÏÎŸÇÙÛÜÆŒößÖẞìíòúÌÍÒÚáñÁÑ]/,Tde=/[\da-zA-ZаАбБвВгГдДеЕёЁжЖзЗиИйЙкКлЛмМнНоОпПрРсСтТуУфФхХцЦчЧшШщЩъЪыЫьЬэЭюЮяĄąĆćĘęŁłŃńÓóŚśŹźŻżàâäôéèëêïîçùûüÿæœÀÂÄÔÉÈËÊÏÎŸÇÙÛÜÆŒößÖẞìíòúÌÍÒÚáñÁÑ]/);










var Nye;





var _2=[0,.68889,0,0,.72222],WH=[0,.68889,0,0,.66667],y7e=[0,.68889,0,0,.77778],Bye=[0,.68889,0,0,.61111],Aqt=[.16667,.68889,0,0,.77778],rie=[0,.68889,0,0,.55556],_l=[0,0,0,0,.25],bqt=[0,.825,0,0,2.33334],yqt=[0,.9,0,0,2.33334],Sye=[0,.68889,0,0,.54028],v7e=[-.03598,.46402,0,0,.5],bC=[-.13313,.36687,0,0,1],Mye=[.01354,.52239,0,0,1],vqt=[.01354,.52239,0,0,1.11111],Zqt=[0,.54986,0,0,1],Wye=[0,.69224,0,0,.5],Z7e=[0,.43056,0,0,1],w3=[.08198,.58198,0,0,.77778],Rye=[.19444,.69224,0,0,.41667],kye=[.1808,.675,0,0,1],wqt=[.19444,.69224,0,0,.83334],Gqt=[.13667,.63667,0,0,1],xqt=[-.064,.437,0,0,1.334],G3=[.08167,.58167,0,0,.77778],oie=[0,.69224,0,0,.72222],w7e=[0,.69224,0,0,.66667],Yye=[-.13313,.36687,0,0,.77778],Nqt=[.06062,.54986,0,0,.77778],Vye=[0,.69224,0,0,.77778],Aj=[.25583,.75583,0,0,.77778],rB=[.25142,.75726,0,0,.77778],bj=[.20576,.70576,0,0,.77778],VG=[.30274,.79383,0,0,.77778],sie=[.22958,.72958,0,0,.77778],Bqt=[.1808,.675,0,0,.77778],oB=[.13667,.63667,0,0,.77778],nb=[.13597,.63597,0,0,.77778],x3=[.03517,.54986,0,0,.77778],yj=[0,.675,0,0,.77778],Sqt=[.19444,.69224,0,0,.61111],Mqt=[0,.54986,0,0,.76042],Wqt=[0,.54986,0,0,.66667],N3=[.0391,.5391,0,0,.77778],Rqt=[.03517,.54986,0,0,1.33334],kqt=[.38569,.88569,0,0,.77778],Fye=[.23222,.74111,0,0,.77778],Yqt=[.19444,.69224,0,0,.77778],Vqt=[0,.37788,0,0,.5],Dye=[0,.54986,0,0,.72222],Fqt=[0,.69224,0,0,.83334],Dqt=[.11111,.69224,0,0,.66667],vj=[.26167,.75726,0,0,.77778],Xqt=[.48256,.98256,0,0,.77778],Hqt=[.28481,.79383,0,0,.77778],Tqt=[.08167,.58167,0,0,.22222],zqt=[.08167,.58167,0,0,.38889],Kqt=[0,.43056,.04028,0,.66667],Lqt=[.41951,.91951,0,0,.77778],Eqt=[.24982,.74947,0,0,.38865],Jqt=[.08319,.58283,0,0,.75623],_qt=[0,.10803,0,0,.27764],G7e=[0,.47534,0,0,.50181],aie=[.18906,.47534,0,0,.50181],jqt=[0,.69141,0,0,.50181],Oqt=[.24982,.74947,0,0,.27764],x7e=[0,.69141,0,0,.21471],Xye=[.25,.75,0,0,.44722],j2=[0,.64444,0,0,.575],Zj=[.08556,.58556,0,0,.89444],Hye=[0,.69444,0,0,.89444],Tye=[0,.68611,0,0,.9],N7e=[0,.68611,0,0,.86944],B3=[.25,.75,0,0,.575],zye=[.25,.75,0,0,.31944],RH=[0,.69444,0,0,.63889],wj=[0,.69444,0,0,.31944],Pqt=[0,.44444,0,0,.63889],Uqt=[0,.44444,0,0,.51111],S3=[0,.69444,0,0,.575],FG=[.13333,.63333,0,0,.89444],Qqt=[0,.44444,0,0,.31944],$qt=[0,.69444,0,0,.86944],qqt=[0,.68611,0,0,.69166],Kye=[0,.68611,0,0,.83055],B7e=[0,.68611,0,0,.89444],S7e=[0,.69444,0,0,.60278],eei=[.19444,.69444,0,0,.51111],tei=[0,.69444,0,0,.83055],sB=[-.10889,.39111,0,0,1.14999],iei=[.19444,.69444,0,0,.575],lie=[.19444,.69444,0,0,1.14999],nei=[.19444,.69444,0,0,.70277],rei=[.05556,.75,0,0,.575],M7e=[0,.68611,0,0,.95833],oei=[.08556,.58556,0,0,.76666],W7e=[-.02639,.47361,0,0,.575],sei=[0,.44444,0,0,.89444],kH=[0,.55556,0,0,.76666],aei=[-.10889,.39111,0,0,.89444],R7e=[.00222,.50222,0,0,.89444],M3=[.19667,.69667,0,0,.89444],lei=[.08556,.58556,0,0,1.14999],k7e=[0,.69444,0,0,.70277],Lye=[-.02778,.47222,0,0,.575],Eye=[.25,.75,0,0,.51111],gei=[-.13889,.36111,0,0,1.14999],uei=[.19444,.69444,0,0,1.02222],Jye=[.12963,.69444,0,0,.89444],cei=[.19444,.69444,0,0,.44722],W3=[0,.64444,.13167,0,.59111],dei=[.19444,.64444,.13167,0,.59111],Y7e=[0,.68611,.17208,0,.8961],Iei=[.19444,.44444,.105,0,.53222],hei=[0,.44444,.085,0,.82666],mei=[0,.69444,.06709,0,.59111],_ye=[0,.69444,.12945,0,.35555],pei=[0,.69444,0,0,.94888],V7e=[0,.69444,.11472,0,.59111],fei=[0,.68611,.10778,0,.88555],Cei=[0,.69444,.07939,0,.62055],jye=[0,.69444,.12417,0,.30667],R3=[0,.64444,.13556,0,.51111],Aei=[.19444,.64444,.13556,0,.51111],Oye=[0,.68333,.16389,0,.74333],bei=[.19444,.43056,.08847,0,.46],yei=[0,.43056,.07514,0,.71555],vei=[0,.69444,.06646,0,.51111],Zei=[0,.69444,0,0,.83129],wei=[0,.69444,.1225,0,.51111],Gei=[0,.68333,.09403,0,.76666],xei=[0,.68333,.11111,0,.76666],Nei=[0,.69444,.06961,0,.51444],TW=[0,.69444,0,0,.27778],Gj=[.25,.75,0,0,.38889],O2=[0,.64444,0,0,.5],YH=[0,.69444,0,0,.77778],VH=[0,.68333,0,0,.75],gie=[0,.68333,0,0,.77778],Bei=[0,.68333,0,0,.68056],uie=[0,.68333,0,0,.72222],zW=[.25,.75,0,0,.5],Pye=[.25,.75,0,0,.27778],_h=[0,.69444,0,0,.5],xj=[0,.69444,0,0,.55556],F7e=[0,.43056,0,0,.44445],cie=[0,.43056,0,0,.5],Sei=[.19444,.43056,0,0,.55556],Mei=[0,.43056,0,0,.55556],P2=[.08333,.58333,0,0,.77778],Wei=[0,.43056,0,0,.27778],Rei=[0,.66786,0,0,.27778],kei=[0,.69444,0,0,.75],Yei=[0,.66786,0,0,.5],Vei=[0,.68333,0,0,.625],D7e=[.19444,.69444,0,0,.44445],die=[0,.69444,0,0,.72222],Fei=[.19444,.69444,0,0,.5],Iie=[.19444,.69444,0,0,1],Dei=[.011,.511,0,0,1.126],X7e=[.19444,.69444,0,0,.61111],H7e=[.05556,.75,0,0,.5],Xei=[0,.68333,0,0,.83334],Hei=[.0391,.5391,0,0,.66667],T7e=[-.05555,.44445,0,0,.5],Tei=[0,.43056,0,0,.77778],FH=[0,.55556,0,0,.66667],Uye=[-.03625,.46375,0,0,.77778],zei=[-.01688,.48312,0,0,.77778],Kei=[.0391,.5391,0,0,1],k3=[0,.69444,0,0,.61111],Qye=[-.03472,.46528,0,0,.5],$ye=[.25,.75,0,0,.44445],Lei=[-.14236,.35764,0,0,1],qye=[.244,.744,0,0,.412],Eei=[.19444,.69444,0,0,.88889],eve=[.12963,.69444,0,0,.77778],Jei=[.19444,.69444,0,0,.38889],_ei=[.011,.511,0,0,1.638],jei=[.19444,.69444,0,0,0],tve=[0,.44444,0,0,.575],hie=[.19444,.44444,0,0,.575],Oei=[0,.68611,0,0,.75555],Pei=[0,.69444,0,0,.66759],Uei=[0,.68611,0,0,.80555],Qei=[0,.68611,.08229,0,.98229],$ei=[0,.68611,0,0,.76666],qei=[0,.44444,0,0,.58472],eti=[.19444,.44444,0,0,.6118],mie=[.19444,.43056,0,0,.5],tti=[0,.68333,.02778,.08334,.76278],iti=[0,.68333,.08125,.05556,.83125],nti=[0,.43056,0,.05556,.48472],rti=[.19444,.43056,0,.08334,.51702],oti=[.25,.75,0,0,.42778],yf=[0,.69444,0,0,.55],KW=[0,.69444,0,0,.73334],Y3=[0,.69444,0,0,.79445],sti=[0,.69444,0,0,.51945],z7e=[0,.69444,0,0,.70278],ati=[0,.69444,0,0,.76389],lti=[.25,.75,0,0,.34306],K7e=[0,.69444,0,0,.56111],gti=[0,.69444,0,0,.25556],uti=[.19444,.45833,0,0,.56111],cti=[0,.45833,0,0,.56111],ive=[0,.69444,0,0,.30556],dti=[0,.69444,0,0,.58056],Iti=[0,.69444,0,0,.67223],L7e=[0,.69444,0,0,.85556],E7e=[0,.69444,0,0,.55834],aB=[0,.65556,.11156,0,.5],J7e=[0,.69444,.08094,0,.70834],_7e=[.17014,0,0,0,.44445],hti=[0,.69444,.0799,0,.5],mti=[0,.69444,0,0,.73752],pti=[0,.69444,.09205,0,.5],fti=[0,.69444,.09031,0,.77778],j7e=[0,.69444,.07816,0,.27778],Cti=[0,.69444,.00316,0,.5],Ati=[.19444,.69444,0,0,.83334],bti=[.05556,.75,0,0,.83334],yti=[0,.75,0,0,.5],vti=[.125,.08333,0,0,.27778],Zti=[0,.08333,0,0,.27778],lB=[0,.65556,0,0,.5],O7e=[0,.69444,0,0,.47222],LW=[0,.69444,0,0,.66667],wti=[0,.69444,0,0,.59722],P7e=[0,.69444,0,0,.54167],U7e=[0,.69444,0,0,.70834],Gti=[.25,.75,0,0,.28889],Q7e=[0,.69444,0,0,.51667],xti=[0,.44444,0,0,.44445],Nti=[.19444,.44444,0,0,.51667],Bti=[0,.44444,0,0,.38333],Sti=[0,.44444,0,0,.51667],Mti=[0,.69444,0,0,.83334],Wti=[.35001,.85,0,0,.45834],Rti=[.35001,.85,0,0,.57778],kti=[.35001,.85,0,0,.41667],Yti=[.35001,.85,0,0,.58334],nve=[0,.72222,0,0,.55556],Vti=[1e-5,.6,0,0,.66667],Fti=[1e-5,.6,0,0,.77778],Dti=[.25001,.75,0,0,.94445],Xti=[.306,.805,.19445,0,.47222],Hti=[.30612,.805,.19445,0,.47222],Nj=[.25001,.75,0,0,.83334],Bj=[.35001,.85,0,0,.47222],$7e=[.25001,.75,0,0,1.11111],Tti=[.65002,1.15,0,0,.59722],zti=[.65002,1.15,0,0,.81111],Kti=[.65002,1.15,0,0,.47222],Lti=[.65002,1.15,0,0,.66667],rve=[0,.75,0,0,1],Eti=[.55001,1.05,0,0,1.27778],Jti=[.862,1.36,.44445,0,.55556],_ti=[.86225,1.36,.44445,0,.55556],Sj=[.55001,1.05,0,0,1.11111],ove=[.65002,1.15,0,0,.52778],jti=[.65002,1.15,0,0,.61111],q7e=[.55001,1.05,0,0,1.51112],Oti=[.95003,1.45,0,0,.73611],Pti=[.95003,1.45,0,0,1.04445],Uti=[.95003,1.45,0,0,.52778],sve=[.95003,1.45,0,0,.75],ave=[0,.75,0,0,1.44445],lve=[.95003,1.45,0,0,.58334],Qti=[1.25003,1.75,0,0,.79167],$ti=[1.25003,1.75,0,0,1.27778],qti=[1.25003,1.75,0,0,.58334],gve=[1.25003,1.75,0,0,.80556],uve=[0,.825,0,0,1.8889],cve=[1.25003,1.75,0,0,.63889],dve=[.64502,1.155,0,0,.875],eii=[1e-5,.6,0,0,.875],ePe=[-99e-5,.601,0,0,.66667],Ive=[.64502,1.155,0,0,.66667],tii=[1e-5,.9,0,0,.88889],iii=[.65002,1.15,0,0,.88889],nii=[.90001,0,0,0,.88889],rii=[-.00499,.605,0,0,1.05556],hve=[0,.12,0,0,.45],Rr=[0,.61111,0,0,.525],DG=[.08333,.69444,0,0,.525],oii=[-.08056,.53055,0,0,.525],sii=[-.05556,.55556,0,0,.525],w0=[0,.43056,0,0,.525],pie=[.22222,.43056,0,0,.525],aii=[0,0,0,0,.525],G_r={"AMS-Regular":{32:_l,65:_2,66:WH,67:_2,68:_2,69:WH,70:Bye,71:y7e,72:y7e,73:[0,.68889,0,0,.38889],74:[.16667,.68889,0,0,.5],75:y7e,76:WH,77:[0,.68889,0,0,.94445],78:_2,79:Aqt,80:Bye,81:Aqt,82:_2,83:rie,84:WH,85:_2,86:_2,87:[0,.68889,0,0,1],88:_2,89:_2,90:WH,107:rie,160:_l,165:[0,.675,.025,0,.75],174:[.15559,.69224,0,0,.94666],240:rie,295:Sye,710:bqt,732:yqt,770:bqt,771:yqt,989:G3,1008:Kqt,8245:[0,.54986,0,0,.275],8463:Sye,8487:_2,8498:rie,8502:WH,8503:[0,.68889,0,0,.44445],8504:WH,8513:[0,.68889,0,0,.63889],8592:v7e,8594:v7e,8602:bC,8603:bC,8606:Mye,8608:Mye,8610:vqt,8611:vqt,8619:Zqt,8620:Zqt,8621:[-.13313,.37788,0,0,1.38889],8622:bC,8624:Wye,8625:Wye,8630:Z7e,8631:Z7e,8634:w3,8635:w3,8638:Rye,8639:Rye,8642:Rye,8643:Rye,8644:kye,8646:kye,8647:kye,8648:wqt,8649:kye,8650:wqt,8651:Mye,8652:Mye,8653:bC,8654:bC,8655:bC,8666:Gqt,8667:Gqt,8669:[-.13313,.37788,0,0,1],8672:xqt,8674:xqt,8705:[0,.825,0,0,.5],8708:rie,8709:G3,8717:[0,.43056,0,0,.42917],8722:v7e,8724:[.08198,.69224,0,0,.77778],8726:G3,8733:Vye,8736:oie,8737:oie,8738:[.03517,.52239,0,0,.72222],8739:Tqt,8740:[.25142,.74111,0,0,.27778],8741:zqt,8742:[.25142,.74111,0,0,.5],8756:w7e,8757:w7e,8764:Yye,8765:[-.13313,.37788,0,0,.77778],8769:Yye,8770:Uye,8774:VG,8776:zei,8778:G3,8782:Nqt,8783:Nqt,8785:w3,8786:w3,8787:w3,8790:Vye,8791:sie,8796:[.08198,.91667,0,0,.77778],8806:Aj,8807:Aj,8808:rB,8809:rB,8812:[.25583,.75583,0,0,.5],8814:bj,8815:bj,8816:VG,8817:VG,8818:sie,8819:sie,8822:Bqt,8823:Bqt,8828:oB,8829:oB,8830:sie,8831:sie,8832:bj,8833:bj,8840:VG,8841:VG,8842:nb,8843:nb,8847:x3,8848:x3,8858:w3,8859:w3,8861:w3,8862:yj,8863:yj,8864:yj,8865:yj,8872:[0,.69224,0,0,.61111],8873:oie,8874:[0,.69224,0,0,.88889],8876:Bye,8877:Bye,8878:_2,8879:_2,8882:x3,8883:x3,8884:oB,8885:oB,8888:[0,.54986,0,0,1.11111],8890:Sei,8891:Sqt,8892:Sqt,8901:[0,.54986,0,0,.27778],8903:G3,8905:G3,8906:G3,8907:Vye,8908:Vye,8909:[-.03598,.46402,0,0,.77778],8910:Mqt,8911:Mqt,8912:x3,8913:x3,8914:Wqt,8915:Wqt,8916:w7e,8918:N3,8919:N3,8920:Rqt,8921:Rqt,8922:kqt,8923:kqt,8926:oB,8927:oB,8928:VG,8929:VG,8934:Fye,8935:Fye,8936:Fye,8937:Fye,8938:bj,8939:bj,8940:VG,8941:VG,8994:Yqt,8995:Yqt,9416:[.15559,.69224,0,0,.90222],9484:Wye,9488:Wye,9492:Vqt,9496:Vqt,9585:[.19444,.68889,0,0,.88889],9586:[.19444,.74111,0,0,.88889],9632:yj,9633:yj,9650:Dye,9651:Dye,9654:x3,9660:Dye,9661:Dye,9664:x3,9674:Dqt,9733:[.19444,.69224,0,0,.94445],10003:Fqt,10016:Fqt,10731:Dqt,10846:[.19444,.75583,0,0,.61111],10877:oB,10878:oB,10885:Aj,10886:Aj,10887:nb,10888:nb,10889:vj,10890:vj,10891:Xqt,10892:Xqt,10901:oB,10902:oB,10933:rB,10934:rB,10935:vj,10936:vj,10937:vj,10938:vj,10949:Aj,10950:Aj,10955:Hqt,10956:Hqt,57350:Tqt,57351:zqt,57352:G3,57353:Kqt,57356:rB,57357:rB,57358:Lqt,57359:VG,57360:VG,57361:Lqt,57366:rB,57367:rB,57368:rB,57369:rB,57370:nb,57371:nb},"Caligraphic-Regular":{32:_l,65:[0,.68333,0,.19445,.79847],66:[0,.68333,.03041,.13889,.65681],67:[0,.68333,.05834,.13889,.52653],68:[0,.68333,.02778,.08334,.77139],69:[0,.68333,.08944,.11111,.52778],70:[0,.68333,.09931,.11111,.71875],71:[.09722,.68333,.0593,.11111,.59487],72:[0,.68333,.00965,.11111,.84452],73:[0,.68333,.07382,0,.54452],74:[.09722,.68333,.18472,.16667,.67778],75:[0,.68333,.01445,.05556,.76195],76:[0,.68333,0,.13889,.68972],77:[0,.68333,0,.13889,1.2009],78:[0,.68333,.14736,.08334,.82049],79:[0,.68333,.02778,.11111,.79611],80:[0,.68333,.08222,.08334,.69556],81:[.09722,.68333,0,.11111,.81667],82:[0,.68333,0,.08334,.8475],83:[0,.68333,.075,.13889,.60556],84:[0,.68333,.25417,0,.54464],85:[0,.68333,.09931,.08334,.62583],86:[0,.68333,.08222,0,.61278],87:[0,.68333,.08222,.08334,.98778],88:[0,.68333,.14643,.13889,.7133],89:[.09722,.68333,.08222,.08334,.66834],90:[0,.68333,.07944,.13889,.72473],160:_l},"Fraktur-Regular":{32:_l,33:[0,.69141,0,0,.29574],34:x7e,38:[0,.69141,0,0,.73786],39:[0,.69141,0,0,.21201],40:Eqt,41:Eqt,42:[0,.62119,0,0,.27764],43:Jqt,44:_qt,45:Jqt,46:_qt,47:[.24982,.74947,0,0,.50181],48:G7e,49:G7e,50:G7e,51:aie,52:aie,53:aie,54:jqt,55:aie,56:jqt,57:aie,58:[0,.47534,0,0,.21606],59:[.12604,.47534,0,0,.21606],61:[-.13099,.36866,0,0,.75623],63:[0,.69141,0,0,.36245],65:[0,.69141,0,0,.7176],66:[0,.69141,0,0,.88397],67:[0,.69141,0,0,.61254],68:[0,.69141,0,0,.83158],69:[0,.69141,0,0,.66278],70:[.12604,.69141,0,0,.61119],71:[0,.69141,0,0,.78539],72:[.06302,.69141,0,0,.7203],73:[0,.69141,0,0,.55448],74:[.12604,.69141,0,0,.55231],75:[0,.69141,0,0,.66845],76:[0,.69141,0,0,.66602],77:[0,.69141,0,0,1.04953],78:[0,.69141,0,0,.83212],79:[0,.69141,0,0,.82699],80:[.18906,.69141,0,0,.82753],81:[.03781,.69141,0,0,.82699],82:[0,.69141,0,0,.82807],83:[0,.69141,0,0,.82861],84:[0,.69141,0,0,.66899],85:[0,.69141,0,0,.64576],86:[0,.69141,0,0,.83131],87:[0,.69141,0,0,1.04602],88:[0,.69141,0,0,.71922],89:[.18906,.69141,0,0,.83293],90:[.12604,.69141,0,0,.60201],91:Oqt,93:Oqt,94:[0,.69141,0,0,.49965],97:[0,.47534,0,0,.50046],98:[0,.69141,0,0,.51315],99:[0,.47534,0,0,.38946],100:[0,.62119,0,0,.49857],101:[0,.47534,0,0,.40053],102:[.18906,.69141,0,0,.32626],103:[.18906,.47534,0,0,.5037],104:[.18906,.69141,0,0,.52126],105:[0,.69141,0,0,.27899],106:[0,.69141,0,0,.28088],107:[0,.69141,0,0,.38946],108:[0,.69141,0,0,.27953],109:[0,.47534,0,0,.76676],110:[0,.47534,0,0,.52666],111:[0,.47534,0,0,.48885],112:[.18906,.52396,0,0,.50046],113:[.18906,.47534,0,0,.48912],114:[0,.47534,0,0,.38919],115:[0,.47534,0,0,.44266],116:[0,.62119,0,0,.33301],117:[0,.47534,0,0,.5172],118:[0,.52396,0,0,.5118],119:[0,.52396,0,0,.77351],120:[.18906,.47534,0,0,.38865],121:[.18906,.47534,0,0,.49884],122:[.18906,.47534,0,0,.39054],160:_l,8216:x7e,8217:x7e,58112:[0,.62119,0,0,.49749],58113:[0,.62119,0,0,.4983],58114:[.18906,.69141,0,0,.33328],58115:[.18906,.69141,0,0,.32923],58116:[.18906,.47534,0,0,.50343],58117:[0,.69141,0,0,.33301],58118:[0,.62119,0,0,.33409],58119:[0,.47534,0,0,.50073]},"Main-Bold":{32:_l,33:[0,.69444,0,0,.35],34:S7e,35:[.19444,.69444,0,0,.95833],36:rei,37:[.05556,.75,0,0,.95833],38:Hye,39:wj,40:Xye,41:Xye,42:[0,.75,0,0,.575],43:FG,44:[.19444,.15556,0,0,.31944],45:Bti,46:[0,.15556,0,0,.31944],47:B3,48:j2,49:j2,50:j2,51:j2,52:j2,53:j2,54:j2,55:j2,56:j2,57:j2,58:Qqt,59:[.19444,.44444,0,0,.31944],60:Zj,61:aei,62:Zj,63:[0,.69444,0,0,.54305],64:Hye,65:N7e,66:[0,.68611,0,0,.81805],67:Kye,68:[0,.68611,0,0,.88194],69:Oei,70:[0,.68611,0,0,.72361],71:[0,.68611,0,0,.90416],72:Tye,73:[0,.68611,0,0,.43611],74:[0,.68611,0,0,.59444],75:[0,.68611,0,0,.90138],76:qqt,77:[0,.68611,0,0,1.09166],78:Tye,79:[0,.68611,0,0,.86388],80:[0,.68611,0,0,.78611],81:[.19444,.68611,0,0,.86388],82:[0,.68611,0,0,.8625],83:[0,.68611,0,0,.63889],84:[0,.68611,0,0,.8],85:[0,.68611,0,0,.88472],86:[0,.68611,.01597,0,.86944],87:[0,.68611,.01597,0,1.18888],88:N7e,89:[0,.68611,.02875,0,.86944],90:[0,.68611,0,0,.70277],91:zye,92:B3,93:zye,94:S3,95:[.31,.13444,.03194,0,.575],97:[0,.44444,0,0,.55902],98:RH,99:Uqt,100:RH,101:[0,.44444,0,0,.52708],102:[0,.69444,.10903,0,.35139],103:[.19444,.44444,.01597,0,.575],104:RH,105:wj,106:[.19444,.69444,0,0,.35139],107:[0,.69444,0,0,.60694],108:wj,109:[0,.44444,0,0,.95833],110:Pqt,111:tve,112:[.19444,.44444,0,0,.63889],113:[.19444,.44444,0,0,.60694],114:[0,.44444,0,0,.47361],115:[0,.44444,0,0,.45361],116:[0,.63492,0,0,.44722],117:Pqt,118:[0,.44444,.01597,0,.60694],119:[0,.44444,.01597,0,.83055],120:[0,.44444,0,0,.60694],121:[.19444,.44444,.01597,0,.60694],122:Uqt,123:B3,124:zye,125:B3,126:[.35,.34444,0,0,.575],160:_l,163:[0,.69444,0,0,.86853],168:S3,172:[0,.44444,0,0,.76666],176:$qt,177:FG,184:[.17014,0,0,0,.51111],198:[0,.68611,0,0,1.04166],215:FG,216:[.04861,.73472,0,0,.89444],223:wti,230:[0,.44444,0,0,.83055],247:FG,248:[.09722,.54167,0,0,.575],305:Qqt,338:[0,.68611,0,0,1.16944],339:sei,567:[.19444,.44444,0,0,.35139],710:S3,711:[0,.63194,0,0,.575],713:[0,.59611,0,0,.575],714:S3,715:S3,728:S3,729:wj,730:$qt,732:S3,733:S3,915:qqt,916:M7e,920:B7e,923:Uei,926:$ei,928:Tye,931:Kye,933:B7e,934:Kye,936:B7e,937:Kye,8211:[0,.44444,.03194,0,.575],8212:[0,.44444,.03194,0,1.14999],8216:wj,8217:wj,8220:S7e,8221:S7e,8224:eei,8225:eei,8242:[0,.55556,0,0,.34444],8407:[0,.72444,.15486,0,.575],8463:Pei,8465:tei,8467:[0,.69444,0,0,.47361],8472:[.19444,.44444,0,0,.74027],8476:tei,8501:k7e,8592:sB,8593:iei,8594:sB,8595:iei,8596:sB,8597:B3,8598:lie,8599:lie,8600:lie,8601:lie,8636:sB,8637:sB,8640:sB,8641:sB,8656:sB,8657:nei,8658:sB,8659:nei,8660:sB,8661:[.25,.75,0,0,.70277],8704:RH,8706:[0,.69444,.06389,0,.62847],8707:RH,8709:rei,8711:M7e,8712:oei,8715:oei,8722:FG,8723:FG,8725:B3,8726:B3,8727:Lye,8728:W7e,8729:W7e,8730:[.18,.82,0,0,.95833],8733:sei,8734:[0,.44444,0,0,1.14999],8736:oie,8739:zye,8741:B3,8743:kH,8744:kH,8745:kH,8746:kH,8747:[.19444,.69444,.12778,0,.56875],8764:aei,8768:[.19444,.69444,0,0,.31944],8771:R7e,8776:[.02444,.52444,0,0,.89444],8781:R7e,8801:R7e,8804:M3,8805:M3,8810:lei,8811:lei,8826:Zj,8827:Zj,8834:Zj,8835:Zj,8838:M3,8839:M3,8846:kH,8849:M3,8850:M3,8851:kH,8852:kH,8853:FG,8854:FG,8855:FG,8856:FG,8857:FG,8866:k7e,8867:k7e,8868:Hye,8869:Hye,8900:W7e,8901:[-.02639,.47361,0,0,.31944],8902:Lye,8968:Eye,8969:Eye,8970:Eye,8971:Eye,8994:gei,8995:gei,9651:uei,9657:Lye,9661:uei,9667:Lye,9711:lie,9824:Jye,9825:Jye,9826:Jye,9827:Jye,9837:[0,.75,0,0,.44722],9838:cei,9839:cei,10216:Xye,10217:Xye,10815:Tye,10927:M3,10928:M3,57376:jei},"Main-BoldItalic":{32:_l,33:[0,.69444,.11417,0,.38611],34:Cei,35:[.19444,.69444,.06833,0,.94444],37:[.05556,.75,.12861,0,.94444],38:[0,.69444,.08528,0,.88555],39:_ye,40:[.25,.75,.15806,0,.47333],41:[.25,.75,.03306,0,.47333],42:[0,.75,.14333,0,.59111],43:[.10333,.60333,.03306,0,.88555],44:[.19444,.14722,0,0,.35555],45:[0,.44444,.02611,0,.41444],46:[0,.14722,0,0,.35555],47:[.25,.75,.15806,0,.59111],48:W3,49:W3,50:W3,51:W3,52:dei,53:W3,54:W3,55:dei,56:W3,57:W3,58:[0,.44444,.06695,0,.35555],59:[.19444,.44444,.06695,0,.35555],61:[-.10889,.39111,.06833,0,.88555],63:V7e,64:[0,.69444,.09208,0,.88555],65:[0,.68611,0,0,.86555],66:[0,.68611,.0992,0,.81666],67:[0,.68611,.14208,0,.82666],68:[0,.68611,.09062,0,.87555],69:[0,.68611,.11431,0,.75666],70:[0,.68611,.12903,0,.72722],71:[0,.68611,.07347,0,.89527],72:Y7e,73:[0,.68611,.15681,0,.47166],74:[0,.68611,.145,0,.61055],75:[0,.68611,.14208,0,.89499],76:[0,.68611,0,0,.69777],77:[0,.68611,.17208,0,1.07277],78:Y7e,79:[0,.68611,.09062,0,.85499],80:[0,.68611,.0992,0,.78721],81:[.19444,.68611,.09062,0,.85499],82:[0,.68611,.02559,0,.85944],83:[0,.68611,.11264,0,.64999],84:[0,.68611,.12903,0,.7961],85:[0,.68611,.17208,0,.88083],86:[0,.68611,.18625,0,.86555],87:[0,.68611,.18625,0,1.15999],88:[0,.68611,.15681,0,.86555],89:[0,.68611,.19803,0,.86555],90:[0,.68611,.14208,0,.70888],91:[.25,.75,.1875,0,.35611],93:[.25,.75,.09972,0,.35611],94:mei,95:[.31,.13444,.09811,0,.59111],97:[0,.44444,.09426,0,.59111],98:[0,.69444,.07861,0,.53222],99:[0,.44444,.05222,0,.53222],100:[0,.69444,.10861,0,.59111],101:[0,.44444,.085,0,.53222],102:[.19444,.69444,.21778,0,.4],103:Iei,104:[0,.69444,.09426,0,.59111],105:[0,.69326,.11387,0,.35555],106:[.19444,.69326,.1672,0,.35555],107:[0,.69444,.11111,0,.53222],108:[0,.69444,.10861,0,.29666],109:[0,.44444,.09426,0,.94444],110:[0,.44444,.09426,0,.64999],111:[0,.44444,.07861,0,.59111],112:[.19444,.44444,.07861,0,.59111],113:Iei,114:[0,.44444,.11111,0,.50167],115:[0,.44444,.08167,0,.48694],116:[0,.63492,.09639,0,.385],117:[0,.44444,.09426,0,.62055],118:[0,.44444,.11111,0,.53222],119:[0,.44444,.11111,0,.76777],120:[0,.44444,.12583,0,.56055],121:[.19444,.44444,.105,0,.56166],122:[0,.44444,.13889,0,.49055],126:[.35,.34444,.11472,0,.59111],160:_l,168:[0,.69444,.11473,0,.59111],176:pei,184:[.17014,0,0,0,.53222],198:[0,.68611,.11431,0,1.02277],216:[.04861,.73472,.09062,0,.88555],223:[.19444,.69444,.09736,0,.665],230:hei,248:[.09722,.54167,.09458,0,.59111],305:[0,.44444,.09426,0,.35555],338:[0,.68611,.11431,0,1.14054],339:hei,567:[.19444,.44444,.04611,0,.385],710:mei,711:[0,.63194,.08271,0,.59111],713:[0,.59444,.10444,0,.59111],714:[0,.69444,.08528,0,.59111],715:[0,.69444,0,0,.59111],728:[0,.69444,.10333,0,.59111],729:_ye,730:pei,732:V7e,733:V7e,915:[0,.68611,.12903,0,.69777],916:[0,.68611,0,0,.94444],920:[0,.68611,.09062,0,.88555],923:[0,.68611,0,0,.80666],926:[0,.68611,.15092,0,.76777],928:Y7e,931:[0,.68611,.11431,0,.82666],933:fei,934:[0,.68611,.05632,0,.82666],936:fei,937:[0,.68611,.0992,0,.82666],8211:[0,.44444,.09811,0,.59111],8212:[0,.44444,.09811,0,1.18221],8216:_ye,8217:_ye,8220:[0,.69444,.16772,0,.62055],8221:Cei},"Main-Italic":{32:_l,33:jye,34:Nei,35:[.19444,.69444,.06616,0,.81777],37:[.05556,.75,.13639,0,.81777],38:[0,.69444,.09694,0,.76666],39:jye,40:[.25,.75,.16194,0,.40889],41:[.25,.75,.03694,0,.40889],42:[0,.75,.14917,0,.51111],43:[.05667,.56167,.03694,0,.76666],44:[.19444,.10556,0,0,.30667],45:[0,.43056,.02826,0,.35778],46:[0,.10556,0,0,.30667],47:[.25,.75,.16194,0,.51111],48:R3,49:R3,50:R3,51:R3,52:Aei,53:R3,54:R3,55:Aei,56:R3,57:R3,58:[0,.43056,.0582,0,.30667],59:[.19444,.43056,.0582,0,.30667],61:[-.13313,.36687,.06616,0,.76666],63:wei,64:[0,.69444,.09597,0,.76666],65:[0,.68333,0,0,.74333],66:[0,.68333,.10257,0,.70389],67:[0,.68333,.14528,0,.71555],68:[0,.68333,.09403,0,.755],69:[0,.68333,.12028,0,.67833],70:[0,.68333,.13305,0,.65277],71:[0,.68333,.08722,0,.77361],72:Oye,73:[0,.68333,.15806,0,.38555],74:[0,.68333,.14028,0,.525],75:[0,.68333,.14528,0,.76888],76:[0,.68333,0,0,.62722],77:[0,.68333,.16389,0,.89666],78:Oye,79:Gei,80:[0,.68333,.10257,0,.67833],81:[.19444,.68333,.09403,0,.76666],82:[0,.68333,.03868,0,.72944],83:[0,.68333,.11972,0,.56222],84:[0,.68333,.13305,0,.71555],85:Oye,86:[0,.68333,.18361,0,.74333],87:[0,.68333,.18361,0,.99888],88:[0,.68333,.15806,0,.74333],89:[0,.68333,.19383,0,.74333],90:[0,.68333,.14528,0,.61333],91:[.25,.75,.1875,0,.30667],93:[.25,.75,.10528,0,.30667],94:vei,95:[.31,.12056,.09208,0,.51111],97:[0,.43056,.07671,0,.51111],98:[0,.69444,.06312,0,.46],99:[0,.43056,.05653,0,.46],100:[0,.69444,.10333,0,.51111],101:[0,.43056,.07514,0,.46],102:[.19444,.69444,.21194,0,.30667],103:bei,104:[0,.69444,.07671,0,.51111],105:[0,.65536,.1019,0,.30667],106:[.19444,.65536,.14467,0,.30667],107:[0,.69444,.10764,0,.46],108:[0,.69444,.10333,0,.25555],109:[0,.43056,.07671,0,.81777],110:[0,.43056,.07671,0,.56222],111:[0,.43056,.06312,0,.51111],112:[.19444,.43056,.06312,0,.51111],113:bei,114:[0,.43056,.10764,0,.42166],115:[0,.43056,.08208,0,.40889],116:[0,.61508,.09486,0,.33222],117:[0,.43056,.07671,0,.53666],118:[0,.43056,.10764,0,.46],119:[0,.43056,.10764,0,.66444],120:[0,.43056,.12042,0,.46389],121:[.19444,.43056,.08847,0,.48555],122:[0,.43056,.12292,0,.40889],126:[.35,.31786,.11585,0,.51111],160:_l,168:[0,.66786,.10474,0,.51111],176:Zei,184:[.17014,0,0,0,.46],198:[0,.68333,.12028,0,.88277],216:[.04861,.73194,.09403,0,.76666],223:[.19444,.69444,.10514,0,.53666],230:yei,248:[.09722,.52778,.09194,0,.51111],338:[0,.68333,.12028,0,.98499],339:yei,710:vei,711:[0,.62847,.08295,0,.51111],713:[0,.56167,.10333,0,.51111],714:[0,.69444,.09694,0,.51111],715:[0,.69444,0,0,.51111],728:[0,.69444,.10806,0,.51111],729:[0,.66786,.11752,0,.30667],730:Zei,732:[0,.66786,.11585,0,.51111],733:wei,915:[0,.68333,.13305,0,.62722],916:[0,.68333,0,0,.81777],920:Gei,923:[0,.68333,0,0,.69222],926:[0,.68333,.15294,0,.66444],928:Oye,931:[0,.68333,.12028,0,.71555],933:xei,934:[0,.68333,.05986,0,.71555],936:xei,937:[0,.68333,.10257,0,.71555],8211:[0,.43056,.09208,0,.51111],8212:[0,.43056,.09208,0,1.02222],8216:jye,8217:jye,8220:[0,.69444,.1685,0,.51444],8221:Nei,8463:Sye},"Main-Regular":{32:_l,33:TW,34:_h,35:Ati,36:H7e,37:bti,38:YH,39:TW,40:Gj,41:Gj,42:yti,43:P2,44:[.19444,.10556,0,0,.27778],45:[0,.43056,0,0,.33333],46:[0,.10556,0,0,.27778],47:zW,48:O2,49:O2,50:O2,51:O2,52:O2,53:O2,54:O2,55:O2,56:O2,57:O2,58:Wei,59:[.19444,.43056,0,0,.27778],60:N3,61:Yye,62:N3,63:O7e,64:YH,65:VH,66:[0,.68333,0,0,.70834],67:uie,68:[0,.68333,0,0,.76389],69:Bei,70:[0,.68333,0,0,.65278],71:[0,.68333,0,0,.78472],72:VH,73:[0,.68333,0,0,.36111],74:[0,.68333,0,0,.51389],75:gie,76:Vei,77:[0,.68333,0,0,.91667],78:VH,79:gie,80:Bei,81:[.19444,.68333,0,0,.77778],82:[0,.68333,0,0,.73611],83:[0,.68333,0,0,.55556],84:uie,85:VH,86:[0,.68333,.01389,0,.75],87:[0,.68333,.01389,0,1.02778],88:VH,89:[0,.68333,.025,0,.75],90:[0,.68333,0,0,.61111],91:Pye,92:zW,93:Pye,94:_h,95:[.31,.12056,.02778,0,.5],97:cie,98:xj,99:F7e,100:xj,101:F7e,102:[0,.69444,.07778,0,.30556],103:[.19444,.43056,.01389,0,.5],104:xj,105:Rei,106:[.19444,.66786,0,0,.30556],107:[0,.69444,0,0,.52778],108:TW,109:[0,.43056,0,0,.83334],110:Mei,111:cie,112:Sei,113:[.19444,.43056,0,0,.52778],114:[0,.43056,0,0,.39167],115:[0,.43056,0,0,.39445],116:[0,.61508,0,0,.38889],117:Mei,118:[0,.43056,.01389,0,.52778],119:[0,.43056,.01389,0,.72222],120:[0,.43056,0,0,.52778],121:[.19444,.43056,.01389,0,.52778],122:F7e,123:zW,124:Pye,125:zW,126:[.35,.31786,0,0,.5],160:_l,163:[0,.69444,0,0,.76909],167:D7e,168:Yei,172:[0,.43056,0,0,.66667],176:kei,177:P2,182:X7e,184:_7e,198:[0,.68333,0,0,.90278],215:P2,216:[.04861,.73194,0,0,.77778],223:_h,230:[0,.43056,0,0,.72222],247:P2,248:[.09722,.52778,0,0,.5],305:Wei,338:[0,.68333,0,0,1.01389],339:Tei,567:[.19444,.43056,0,0,.30556],710:_h,711:[0,.62847,0,0,.5],713:[0,.56778,0,0,.5],714:_h,715:_h,728:_h,729:Rei,730:kei,732:Yei,733:_h,915:Vei,916:Xei,920:gie,923:[0,.68333,0,0,.69445],926:[0,.68333,0,0,.66667],928:VH,931:uie,933:gie,934:uie,936:gie,937:uie,8211:[0,.43056,.02778,0,.5],8212:[0,.43056,.02778,0,1],8216:TW,8217:TW,8220:_h,8221:_h,8224:D7e,8225:D7e,8230:[0,.12,0,0,1.172],8242:[0,.55556,0,0,.275],8407:[0,.71444,.15382,0,.5],8463:Sye,8465:die,8467:[0,.69444,0,.11111,.41667],8472:[.19444,.43056,0,.11111,.63646],8476:die,8501:k3,8592:bC,8593:Fei,8594:bC,8595:Fei,8596:bC,8597:zW,8598:Iie,8599:Iie,8600:Iie,8601:Iie,8614:[.011,.511,0,0,1],8617:Dei,8618:Dei,8636:bC,8637:bC,8640:bC,8641:bC,8652:[.011,.671,0,0,1],8656:bC,8657:X7e,8658:bC,8659:X7e,8660:bC,8661:[.25,.75,0,0,.61111],8704:xj,8706:[0,.69444,.05556,.08334,.5309],8707:xj,8709:H7e,8711:Xei,8712:Hei,8715:Hei,8722:P2,8723:P2,8725:zW,8726:zW,8727:Qye,8728:T7e,8729:T7e,8730:[.2,.8,0,0,.83334],8733:Tei,8734:Z7e,8736:oie,8739:Pye,8741:zW,8743:FH,8744:FH,8745:FH,8746:FH,8747:[.19444,.69444,.11111,0,.41667],8764:Yye,8768:[.19444,.69444,0,0,.27778],8771:Uye,8773:[-.022,.589,0,0,1],8776:zei,8781:Uye,8784:[-.133,.67,0,0,.778],8801:Uye,8804:nb,8805:nb,8810:Kei,8811:Kei,8826:N3,8827:N3,8834:N3,8835:N3,8838:nb,8839:nb,8846:FH,8849:nb,8850:nb,8851:FH,8852:FH,8853:P2,8854:P2,8855:P2,8856:P2,8857:P2,8866:k3,8867:k3,8868:YH,8869:YH,8872:[.249,.75,0,0,.867],8900:T7e,8901:[-.05555,.44445,0,0,.27778],8902:Qye,8904:[.005,.505,0,0,.9],8942:[.03,.9,0,0,.278],8943:[-.19,.31,0,0,1.172],8945:[-.1,.82,0,0,1.282],8968:$ye,8969:$ye,8970:$ye,8971:$ye,8994:Lei,8995:Lei,9136:qye,9137:qye,9651:Eei,9657:Qye,9661:Eei,9667:Qye,9711:Iie,9824:eve,9825:eve,9826:eve,9827:eve,9837:[0,.75,0,0,.38889],9838:Jei,9839:Jei,10216:Gj,10217:Gj,10222:qye,10223:qye,10229:[.011,.511,0,0,1.609],10230:_ei,10231:[.011,.511,0,0,1.859],10232:[.024,.525,0,0,1.609],10233:[.024,.525,0,0,1.638],10234:[.024,.525,0,0,1.858],10236:_ei,10815:VH,10927:nb,10928:nb,57376:jei},"Math-BoldItalic":{32:_l,48:tve,49:tve,50:tve,51:hie,52:hie,53:hie,54:j2,55:hie,56:j2,57:hie,65:N7e,66:[0,.68611,.04835,0,.8664],67:[0,.68611,.06979,0,.81694],68:[0,.68611,.03194,0,.93812],69:[0,.68611,.05451,0,.81007],70:[0,.68611,.15972,0,.68889],71:[0,.68611,0,0,.88673],72:Qei,73:[0,.68611,.07778,0,.51111],74:[0,.68611,.10069,0,.63125],75:[0,.68611,.06979,0,.97118],76:Oei,77:[0,.68611,.11424,0,1.14201],78:[0,.68611,.11424,0,.95034],79:[0,.68611,.03194,0,.83666],80:[0,.68611,.15972,0,.72309],81:[.19444,.68611,0,0,.86861],82:[0,.68611,.00421,0,.87235],83:[0,.68611,.05382,0,.69271],84:[0,.68611,.15972,0,.63663],85:[0,.68611,.11424,0,.80027],86:[0,.68611,.25555,0,.67778],87:[0,.68611,.15972,0,1.09305],88:[0,.68611,.07778,0,.94722],89:[0,.68611,.25555,0,.67458],90:[0,.68611,.06979,0,.77257],97:[0,.44444,0,0,.63287],98:[0,.69444,0,0,.52083],99:[0,.44444,0,0,.51342],100:[0,.69444,0,0,.60972],101:[0,.44444,0,0,.55361],102:[.19444,.69444,.11042,0,.56806],103:[.19444,.44444,.03704,0,.5449],104:Pei,105:[0,.69326,0,0,.4048],106:[.19444,.69326,.0622,0,.47083],107:[0,.69444,.01852,0,.6037],108:[0,.69444,.0088,0,.34815],109:[0,.44444,0,0,1.0324],110:[0,.44444,0,0,.71296],111:qei,112:[.19444,.44444,0,0,.60092],113:[.19444,.44444,.03704,0,.54213],114:[0,.44444,.03194,0,.5287],115:[0,.44444,0,0,.53125],116:[0,.63492,0,0,.41528],117:[0,.44444,0,0,.68102],118:[0,.44444,.03704,0,.56666],119:[0,.44444,.02778,0,.83148],120:[0,.44444,0,0,.65903],121:[.19444,.44444,.03704,0,.59028],122:[0,.44444,.04213,0,.55509],160:_l,915:[0,.68611,.15972,0,.65694],916:M7e,920:[0,.68611,.03194,0,.86722],923:Uei,926:[0,.68611,.07458,0,.84125],928:Qei,931:[0,.68611,.05451,0,.88507],933:[0,.68611,.15972,0,.67083],934:$ei,936:[0,.68611,.11653,0,.71402],937:[0,.68611,.04835,0,.8789],945:[0,.44444,0,0,.76064],946:[.19444,.69444,.03403,0,.65972],947:[.19444,.44444,.06389,0,.59003],948:[0,.69444,.03819,0,.52222],949:[0,.44444,0,0,.52882],950:[.19444,.69444,.06215,0,.50833],951:[.19444,.44444,.03704,0,.6],952:[0,.69444,.03194,0,.5618],953:[0,.44444,0,0,.41204],954:[0,.44444,0,0,.66759],955:[0,.69444,0,0,.67083],956:[.19444,.44444,0,0,.70787],957:[0,.44444,.06898,0,.57685],958:[.19444,.69444,.03021,0,.50833],959:qei,960:[0,.44444,.03704,0,.68241],961:eti,962:[.09722,.44444,.07917,0,.42361],963:[0,.44444,.03704,0,.68588],964:[0,.44444,.13472,0,.52083],965:[0,.44444,.03704,0,.63055],966:[.19444,.44444,0,0,.74722],967:[.19444,.44444,0,0,.71805],968:[.19444,.69444,.03704,0,.75833],969:[0,.44444,.03704,0,.71782],977:[0,.69444,0,0,.69155],981:[.19444,.69444,0,0,.7125],982:[0,.44444,.03194,0,.975],1009:eti,1013:[0,.44444,0,0,.48333],57649:[0,.44444,0,0,.39352],57911:[.19444,.44444,0,0,.43889]},"Math-Italic":{32:_l,48:cie,49:cie,50:cie,51:mie,52:mie,53:mie,54:O2,55:mie,56:O2,57:mie,65:[0,.68333,0,.13889,.75],66:[0,.68333,.05017,.08334,.75851],67:[0,.68333,.07153,.08334,.71472],68:[0,.68333,.02778,.05556,.82792],69:[0,.68333,.05764,.08334,.7382],70:[0,.68333,.13889,.08334,.64306],71:[0,.68333,0,.08334,.78625],72:iti,73:[0,.68333,.07847,.11111,.43958],74:[0,.68333,.09618,.16667,.55451],75:[0,.68333,.07153,.05556,.84931],76:[0,.68333,0,.02778,.68056],77:[0,.68333,.10903,.08334,.97014],78:[0,.68333,.10903,.08334,.80347],79:tti,80:[0,.68333,.13889,.08334,.64201],81:[.19444,.68333,0,.08334,.79056],82:[0,.68333,.00773,.08334,.75929],83:[0,.68333,.05764,.08334,.6132],84:[0,.68333,.13889,.08334,.58438],85:[0,.68333,.10903,.02778,.68278],86:[0,.68333,.22222,0,.58333],87:[0,.68333,.13889,0,.94445],88:[0,.68333,.07847,.08334,.82847],89:[0,.68333,.22222,0,.58056],90:[0,.68333,.07153,.08334,.68264],97:[0,.43056,0,0,.52859],98:[0,.69444,0,0,.42917],99:[0,.43056,0,.05556,.43276],100:[0,.69444,0,.16667,.52049],101:[0,.43056,0,.05556,.46563],102:[.19444,.69444,.10764,.16667,.48959],103:[.19444,.43056,.03588,.02778,.47697],104:[0,.69444,0,0,.57616],105:[0,.65952,0,0,.34451],106:[.19444,.65952,.05724,0,.41181],107:[0,.69444,.03148,0,.5206],108:[0,.69444,.01968,.08334,.29838],109:[0,.43056,0,0,.87801],110:[0,.43056,0,0,.60023],111:nti,112:[.19444,.43056,0,.08334,.50313],113:[.19444,.43056,.03588,.08334,.44641],114:[0,.43056,.02778,.05556,.45116],115:[0,.43056,0,.05556,.46875],116:[0,.61508,0,.08334,.36111],117:[0,.43056,0,.02778,.57246],118:[0,.43056,.03588,.02778,.48472],119:[0,.43056,.02691,.08334,.71592],120:[0,.43056,0,.02778,.57153],121:[.19444,.43056,.03588,.05556,.49028],122:[0,.43056,.04398,.05556,.46505],160:_l,915:[0,.68333,.13889,.08334,.61528],916:[0,.68333,0,.16667,.83334],920:tti,923:[0,.68333,0,.16667,.69445],926:[0,.68333,.07569,.08334,.74236],928:iti,931:[0,.68333,.05764,.08334,.77986],933:[0,.68333,.13889,.05556,.58333],934:[0,.68333,0,.08334,.66667],936:[0,.68333,.11,.05556,.61222],937:[0,.68333,.05017,.08334,.7724],945:[0,.43056,.0037,.02778,.6397],946:[.19444,.69444,.05278,.08334,.56563],947:[.19444,.43056,.05556,0,.51773],948:[0,.69444,.03785,.05556,.44444],949:[0,.43056,0,.08334,.46632],950:[.19444,.69444,.07378,.08334,.4375],951:[.19444,.43056,.03588,.05556,.49653],952:[0,.69444,.02778,.08334,.46944],953:[0,.43056,0,.05556,.35394],954:[0,.43056,0,0,.57616],955:[0,.69444,0,0,.58334],956:[.19444,.43056,0,.02778,.60255],957:[0,.43056,.06366,.02778,.49398],958:[.19444,.69444,.04601,.11111,.4375],959:nti,960:[0,.43056,.03588,0,.57003],961:rti,962:[.09722,.43056,.07986,.08334,.36285],963:[0,.43056,.03588,0,.57141],964:[0,.43056,.1132,.02778,.43715],965:[0,.43056,.03588,.02778,.54028],966:[.19444,.43056,0,.08334,.65417],967:[.19444,.43056,0,.05556,.62569],968:[.19444,.69444,.03588,.11111,.65139],969:[0,.43056,.03588,0,.62245],977:[0,.69444,0,.08334,.59144],981:[.19444,.69444,0,.08334,.59583],982:[0,.43056,.02778,0,.82813],1009:rti,1013:[0,.43056,0,.05556,.4059],57649:[0,.43056,0,.02778,.32246],57911:[.19444,.43056,0,.08334,.38403]},"SansSerif-Bold":{32:_l,33:[0,.69444,0,0,.36667],34:E7e,35:[.19444,.69444,0,0,.91667],36:[.05556,.75,0,0,.55],37:[.05556,.75,0,0,1.02912],38:[0,.69444,0,0,.83056],39:ive,40:oti,41:oti,42:[0,.75,0,0,.55],43:[.11667,.61667,0,0,.85556],44:[.10556,.13056,0,0,.30556],45:[0,.45833,0,0,.36667],46:[0,.13056,0,0,.30556],47:[.25,.75,0,0,.55],48:yf,49:yf,50:yf,51:yf,52:yf,53:yf,54:yf,55:yf,56:yf,57:yf,58:[0,.45833,0,0,.30556],59:[.10556,.45833,0,0,.30556],61:[-.09375,.40625,0,0,.85556],63:sti,64:KW,65:KW,66:KW,67:z7e,68:Y3,69:[0,.69444,0,0,.64167],70:k3,71:KW,72:Y3,73:[0,.69444,0,0,.33056],74:sti,75:ati,76:dti,77:[0,.69444,0,0,.97778],78:Y3,79:Y3,80:z7e,81:[.10556,.69444,0,0,.79445],82:z7e,83:k3,84:KW,85:ati,86:[0,.69444,.01528,0,.73334],87:[0,.69444,.01528,0,1.03889],88:KW,89:[0,.69444,.0275,0,.73334],90:Iti,91:lti,93:lti,94:yf,95:[.35,.10833,.03056,0,.55],97:[0,.45833,0,0,.525],98:K7e,99:[0,.45833,0,0,.48889],100:K7e,101:[0,.45833,0,0,.51111],102:[0,.69444,.07639,0,.33611],103:[.19444,.45833,.01528,0,.55],104:K7e,105:gti,106:[.19444,.69444,0,0,.28611],107:[0,.69444,0,0,.53056],108:gti,109:[0,.45833,0,0,.86667],110:cti,111:[0,.45833,0,0,.55],112:uti,113:uti,114:[0,.45833,.01528,0,.37222],115:[0,.45833,0,0,.42167],116:[0,.58929,0,0,.40417],117:cti,118:[0,.45833,.01528,0,.5],119:[0,.45833,.01528,0,.74445],120:[0,.45833,0,0,.5],121:[.19444,.45833,.01528,0,.5],122:[0,.45833,0,0,.47639],126:[.35,.34444,0,0,.55],160:_l,168:yf,176:KW,180:yf,184:[.17014,0,0,0,.48889],305:[0,.45833,0,0,.25556],567:[.19444,.45833,0,0,.28611],710:yf,711:[0,.63542,0,0,.55],713:[0,.63778,0,0,.55],728:yf,729:ive,730:KW,732:yf,733:yf,915:dti,916:[0,.69444,0,0,.91667],920:L7e,923:Iti,926:KW,928:Y3,931:Y3,933:L7e,934:Y3,936:L7e,937:Y3,8211:[0,.45833,.03056,0,.55],8212:[0,.45833,.03056,0,1.10001],8216:ive,8217:ive,8220:E7e,8221:E7e},"SansSerif-Italic":{32:_l,33:[0,.69444,.05733,0,.31945],34:Cti,35:[.19444,.69444,.05087,0,.83334],36:[.05556,.75,.11156,0,.5],37:[.05556,.75,.03126,0,.83334],38:[0,.69444,.03058,0,.75834],39:j7e,40:[.25,.75,.13164,0,.38889],41:[.25,.75,.02536,0,.38889],42:[0,.75,.11775,0,.5],43:[.08333,.58333,.02536,0,.77778],44:vti,45:[0,.44444,.01946,0,.33333],46:Zti,47:[.25,.75,.13164,0,.5],48:aB,49:aB,50:aB,51:aB,52:aB,53:aB,54:aB,55:aB,56:aB,57:aB,58:[0,.44444,.02502,0,.27778],59:[.125,.44444,.02502,0,.27778],61:[-.13,.37,.05087,0,.77778],63:[0,.69444,.11809,0,.47222],64:[0,.69444,.07555,0,.66667],65:LW,66:[0,.69444,.08293,0,.66667],67:[0,.69444,.11983,0,.63889],68:[0,.69444,.07555,0,.72223],69:[0,.69444,.11983,0,.59722],70:[0,.69444,.13372,0,.56945],71:[0,.69444,.11983,0,.66667],72:J7e,73:[0,.69444,.13372,0,.27778],74:[0,.69444,.08094,0,.47222],75:[0,.69444,.11983,0,.69445],76:P7e,77:[0,.69444,.08094,0,.875],78:J7e,79:[0,.69444,.07555,0,.73611],80:[0,.69444,.08293,0,.63889],81:[.125,.69444,.07555,0,.73611],82:[0,.69444,.08293,0,.64584],83:[0,.69444,.09205,0,.55556],84:[0,.69444,.13372,0,.68056],85:[0,.69444,.08094,0,.6875],86:[0,.69444,.1615,0,.66667],87:[0,.69444,.1615,0,.94445],88:[0,.69444,.13372,0,.66667],89:[0,.69444,.17261,0,.66667],90:[0,.69444,.11983,0,.61111],91:[.25,.75,.15942,0,.28889],93:[.25,.75,.08719,0,.28889],94:hti,95:[.35,.09444,.08616,0,.5],97:[0,.44444,.00981,0,.48056],98:[0,.69444,.03057,0,.51667],99:[0,.44444,.08336,0,.44445],100:[0,.69444,.09483,0,.51667],101:[0,.44444,.06778,0,.44445],102:[0,.69444,.21705,0,.30556],103:[.19444,.44444,.10836,0,.5],104:[0,.69444,.01778,0,.51667],105:[0,.67937,.09718,0,.23889],106:[.19444,.67937,.09162,0,.26667],107:[0,.69444,.08336,0,.48889],108:[0,.69444,.09483,0,.23889],109:[0,.44444,.01778,0,.79445],110:[0,.44444,.01778,0,.51667],111:[0,.44444,.06613,0,.5],112:[.19444,.44444,.0389,0,.51667],113:[.19444,.44444,.04169,0,.51667],114:[0,.44444,.10836,0,.34167],115:[0,.44444,.0778,0,.38333],116:[0,.57143,.07225,0,.36111],117:[0,.44444,.04169,0,.51667],118:[0,.44444,.10836,0,.46111],119:[0,.44444,.10836,0,.68334],120:[0,.44444,.09169,0,.46111],121:[.19444,.44444,.10836,0,.46111],122:[0,.44444,.08752,0,.43472],126:[.35,.32659,.08826,0,.5],160:_l,168:[0,.67937,.06385,0,.5],176:mti,184:_7e,305:[0,.44444,.04169,0,.23889],567:[.19444,.44444,.04169,0,.26667],710:hti,711:[0,.63194,.08432,0,.5],713:[0,.60889,.08776,0,.5],714:pti,715:_h,728:[0,.69444,.09483,0,.5],729:[0,.67937,.07774,0,.27778],730:mti,732:[0,.67659,.08826,0,.5],733:pti,915:[0,.69444,.13372,0,.54167],916:Mti,920:[0,.69444,.07555,0,.77778],923:k3,926:[0,.69444,.12816,0,.66667],928:J7e,931:[0,.69444,.11983,0,.72222],933:fti,934:[0,.69444,.04603,0,.72222],936:fti,937:[0,.69444,.08293,0,.72222],8211:[0,.44444,.08616,0,.5],8212:[0,.44444,.08616,0,1],8216:j7e,8217:j7e,8220:[0,.69444,.14205,0,.5],8221:Cti},"SansSerif-Regular":{32:_l,33:[0,.69444,0,0,.31945],34:_h,35:Ati,36:H7e,37:bti,38:[0,.69444,0,0,.75834],39:TW,40:Gj,41:Gj,42:yti,43:P2,44:vti,45:[0,.44444,0,0,.33333],46:Zti,47:zW,48:lB,49:lB,50:lB,51:lB,52:lB,53:lB,54:lB,55:lB,56:lB,57:lB,58:[0,.44444,0,0,.27778],59:[.125,.44444,0,0,.27778],61:[-.13,.37,0,0,.77778],63:O7e,64:LW,65:LW,66:LW,67:RH,68:[0,.69444,0,0,.72223],69:wti,70:[0,.69444,0,0,.56945],71:LW,72:U7e,73:TW,74:O7e,75:[0,.69444,0,0,.69445],76:P7e,77:[0,.69444,0,0,.875],78:U7e,79:[0,.69444,0,0,.73611],80:RH,81:[.125,.69444,0,0,.73611],82:[0,.69444,0,0,.64584],83:xj,84:[0,.69444,0,0,.68056],85:[0,.69444,0,0,.6875],86:[0,.69444,.01389,0,.66667],87:[0,.69444,.01389,0,.94445],88:LW,89:[0,.69444,.025,0,.66667],90:k3,91:Gti,93:Gti,94:_h,95:[.35,.09444,.02778,0,.5],97:[0,.44444,0,0,.48056],98:Q7e,99:xti,100:Q7e,101:xti,102:[0,.69444,.06944,0,.30556],103:[.19444,.44444,.01389,0,.5],104:Q7e,105:[0,.67937,0,0,.23889],106:[.19444,.67937,0,0,.26667],107:[0,.69444,0,0,.48889],108:[0,.69444,0,0,.23889],109:[0,.44444,0,0,.79445],110:Sti,111:[0,.44444,0,0,.5],112:Nti,113:Nti,114:[0,.44444,.01389,0,.34167],115:Bti,116:[0,.57143,0,0,.36111],117:Sti,118:[0,.44444,.01389,0,.46111],119:[0,.44444,.01389,0,.68334],120:[0,.44444,0,0,.46111],121:[.19444,.44444,.01389,0,.46111],122:[0,.44444,0,0,.43472],126:[.35,.32659,0,0,.5],160:_l,168:[0,.67937,0,0,.5],176:LW,184:_7e,305:[0,.44444,0,0,.23889],567:[.19444,.44444,0,0,.26667],710:_h,711:[0,.63194,0,0,.5],713:[0,.60889,0,0,.5],714:_h,715:_h,728:_h,729:[0,.67937,0,0,.27778],730:LW,732:[0,.67659,0,0,.5],733:_h,915:P7e,916:Mti,920:YH,923:k3,926:LW,928:U7e,931:die,933:YH,934:die,936:YH,937:die,8211:[0,.44444,.02778,0,.5],8212:[0,.44444,.02778,0,1],8216:TW,8217:TW,8220:_h,8221:_h},"Script-Regular":{32:_l,65:[0,.7,.22925,0,.80253],66:[0,.7,.04087,0,.90757],67:[0,.7,.1689,0,.66619],68:[0,.7,.09371,0,.77443],69:[0,.7,.18583,0,.56162],70:[0,.7,.13634,0,.89544],71:[0,.7,.17322,0,.60961],72:[0,.7,.29694,0,.96919],73:[0,.7,.19189,0,.80907],74:[.27778,.7,.19189,0,1.05159],75:[0,.7,.31259,0,.91364],76:[0,.7,.19189,0,.87373],77:[0,.7,.15981,0,1.08031],78:[0,.7,.3525,0,.9015],79:[0,.7,.08078,0,.73787],80:[0,.7,.08078,0,1.01262],81:[0,.7,.03305,0,.88282],82:[0,.7,.06259,0,.85],83:[0,.7,.19189,0,.86767],84:[0,.7,.29087,0,.74697],85:[0,.7,.25815,0,.79996],86:[0,.7,.27523,0,.62204],87:[0,.7,.27523,0,.80532],88:[0,.7,.26006,0,.94445],89:[0,.7,.2939,0,.70961],90:[0,.7,.24037,0,.8212],160:_l},"Size1-Regular":{32:_l,40:Wti,41:Wti,47:Rti,91:kti,92:Rti,93:kti,123:Yti,125:Yti,160:_l,710:nve,732:nve,770:nve,771:nve,8214:[-99e-5,.601,0,0,.77778],8593:Vti,8595:Vti,8657:Fti,8659:Fti,8719:Dti,8720:Dti,8721:[.25001,.75,0,0,1.05556],8730:[.35001,.85,0,0,1],8739:[-.00599,.606,0,0,.33333],8741:[-.00599,.606,0,0,.55556],8747:Hti,8748:Xti,8749:Xti,8750:Hti,8896:Nj,8897:Nj,8898:Nj,8899:Nj,8968:Bj,8969:Bj,8970:Bj,8971:Bj,9168:ePe,10216:Bj,10217:Bj,10752:$7e,10753:$7e,10754:$7e,10756:Nj,10758:Nj},"Size2-Regular":{32:_l,40:Tti,41:Tti,47:zti,91:Kti,92:zti,93:Kti,123:Lti,125:Lti,160:_l,710:rve,732:rve,770:rve,771:rve,8719:Eti,8720:Eti,8721:[.55001,1.05,0,0,1.44445],8730:[.65002,1.15,0,0,1],8747:_ti,8748:Jti,8749:Jti,8750:_ti,8896:Sj,8897:Sj,8898:Sj,8899:Sj,8968:ove,8969:ove,8970:ove,8971:ove,10216:jti,10217:jti,10752:q7e,10753:q7e,10754:q7e,10756:Sj,10758:Sj},"Size3-Regular":{32:_l,40:Oti,41:Oti,47:Pti,91:Uti,92:Pti,93:Uti,123:sve,125:sve,160:_l,710:ave,732:ave,770:ave,771:ave,8730:[.95003,1.45,0,0,1],8968:lve,8969:lve,8970:lve,8971:lve,10216:sve,10217:sve},"Size4-Regular":{32:_l,40:Qti,41:Qti,47:$ti,91:qti,92:$ti,93:qti,123:gve,125:gve,160:_l,710:uve,732:uve,770:uve,771:uve,8730:[1.25003,1.75,0,0,1],8968:cve,8969:cve,8970:cve,8971:cve,9115:dve,9116:eii,9117:dve,9118:dve,9119:eii,9120:dve,9121:Ive,9122:ePe,9123:Ive,9124:Ive,9125:ePe,9126:Ive,9127:tii,9128:iii,9129:nii,9130:[0,.3,0,0,.88889],9131:tii,9132:iii,9133:nii,9143:[.88502,.915,0,0,1.05556],10216:gve,10217:gve,57344:rii,57345:rii,57680:hve,57681:hve,57682:hve,57683:hve},"Typewriter-Regular":{32:aii,33:Rr,34:Rr,35:Rr,36:DG,37:DG,38:Rr,39:Rr,40:DG,41:DG,42:[0,.52083,0,0,.525],43:oii,44:[.13889,.125,0,0,.525],45:oii,46:[0,.125,0,0,.525],47:DG,48:Rr,49:Rr,50:Rr,51:Rr,52:Rr,53:Rr,54:Rr,55:Rr,56:Rr,57:Rr,58:w0,59:[.13889,.43056,0,0,.525],60:sii,61:[-.19549,.41562,0,0,.525],62:sii,63:Rr,64:Rr,65:Rr,66:Rr,67:Rr,68:Rr,69:Rr,70:Rr,71:Rr,72:Rr,73:Rr,74:Rr,75:Rr,76:Rr,77:Rr,78:Rr,79:Rr,80:Rr,81:[.13889,.61111,0,0,.525],82:Rr,83:Rr,84:Rr,85:Rr,86:Rr,87:Rr,88:Rr,89:Rr,90:Rr,91:DG,92:DG,93:DG,94:Rr,95:[.09514,0,0,0,.525],96:Rr,97:w0,98:Rr,99:w0,100:Rr,101:w0,102:Rr,103:pie,104:Rr,105:Rr,106:[.22222,.61111,0,0,.525],107:Rr,108:Rr,109:w0,110:w0,111:w0,112:pie,113:pie,114:w0,115:w0,116:[0,.55358,0,0,.525],117:w0,118:w0,119:w0,120:w0,121:pie,122:w0,123:DG,124:DG,125:DG,126:Rr,127:Rr,160:aii,176:Rr,184:[.19445,0,0,0,.525],305:w0,567:pie,711:[0,.56597,0,0,.525],713:[0,.56555,0,0,.525],714:Rr,715:Rr,728:Rr,730:Rr,770:Rr,771:Rr,776:Rr,915:Rr,916:Rr,920:Rr,923:Rr,926:Rr,928:Rr,931:Rr,933:Rr,934:Rr,936:Rr,937:Rr,8216:Rr,8217:Rr,8242:Rr,9251:[.11111,.21944,0,0,.525]}},x_r=/[\u3040-\u309F]|[\u30A0-\u30FF]|[\u4E00-\u9FAF]|[\uAC00-\uD7AF]/,M6=10,Gx=.25,N_r=1.2,PR=.431,lii={slant:[.25,.25,.25],space:[0,0,0],stretch:[0,0,0],shrink:[0,0,0],xHeight:[PR,PR,PR],quad:[1,1.171,1.472],extraSpace:[0,0,0],num1:[.5,.732,.925],num2:[.394,.384,.5],num3:[.444,.471,.504],denom1:[.686,.752,1.025],denom2:[.345,.344,.532],sup1:[.413,.503,.504],sup2:[.363,.431,.404],sup3:[.289,.286,.294],sub1:[.15,.143,.2],sub2:[.247,.286,.4],supDrop:[.386,.353,.494],subDrop:[.05,.071,.1],delim1:[2.39,1.7,1.98],delim2:[1.01,1.157,1.42],axisHeight:[Gx,Gx,Gx],defaultRuleThickness:[.04,.049,.049],bigOpSpacing1:[.111,.111,.111],bigOpSpacing2:[.166,.166,.166],bigOpSpacing3:[.2,.2,.2],bigOpSpacing4:[.6,.611,.611],bigOpSpacing5:[.1,.143,.143],sqrtRuleThickness:[.04,.04,.04]},pgt=[0,.5,.7,.8,.9,1,1.2,1.44,1.728,2.074,2.488],_Zt=5,gii={" ":" ","​":" ",Å:"A",Ç:"C",Ð:"D",Þ:"o",å:"a",ç:"c",ð:"d",þ:"o",А:"A",Б:"B",В:"B",Г:"F",Д:"A",Е:"E",Ж:"K",З:"3",И:"N",Й:"N",К:"K",Л:"N",М:"M",Н:"H",О:"O",П:"N",Р:"P",С:"C",Т:"T",У:"y",Ф:"O",Х:"X",Ц:"U",Ч:"h",Ш:"W",Щ:"W",Ъ:"B",Ы:"X",Ь:"B",Э:"3",Ю:"X",Я:"R",а:"a",б:"b",в:"a",г:"r",д:"y",е:"e",ж:"m",з:"e",и:"n",й:"n",к:"n",л:"n",м:"m",н:"n",о:"o",п:"n",р:"p",с:"c",т:"o",у:"y",ф:"b",х:"x",ц:"n",ч:"n",ш:"w",щ:"w",ъ:"a",ы:"m",ь:"a",э:"e",ю:"m",я:"r"};
var fgt={overrightarrow:[["rightarrow"],.888,522,"xMaxYMin"],overleftarrow:[["leftarrow"],.888,522,"xMinYMin"],underrightarrow:[["rightarrow"],.888,522,"xMaxYMin"],underleftarrow:[["leftarrow"],.888,522,"xMinYMin"],xrightarrow:[["rightarrow"],1.469,522,"xMaxYMin"],longrightarrow:[["rightarrow"],1.469,522,"xMaxYMin"],xleftarrow:[["leftarrow"],1.469,522,"xMinYMin"],longleftarrow:[["leftarrow"],1.469,522,"xMinYMin"],Overrightarrow:[["doublerightarrow"],.888,560,"xMaxYMin"],xRightarrow:[["doublerightarrow"],1.526,560,"xMaxYMin"],xLeftarrow:[["doubleleftarrow"],1.526,560,"xMinYMin"],overleftharpoon:[["leftharpoon"],.888,522,"xMinYMin"],xleftharpoonup:[["leftharpoon"],.888,522,"xMinYMin"],xleftharpoondown:[["leftharpoondown"],.888,522,"xMinYMin"],overrightharpoon:[["rightharpoon"],.888,522,"xMaxYMin"],xrightharpoonup:[["rightharpoon"],.888,522,"xMaxYMin"],xrightharpoondown:[["rightharpoondown"],.888,522,"xMaxYMin"],xlongequal:[["longequal"],.888,334,"xMinYMin"],xtwoheadleftarrow:[["twoheadleftarrow"],.888,334,"xMinYMin"],xtwoheadrightarrow:[["twoheadrightarrow"],.888,334,"xMaxYMin"],overleftrightarrow:[["leftarrow","rightarrow"],.888,522],overbrace:[["leftbrace","midbrace","rightbrace"],1.6,548],underbrace:[["leftbraceunder","midbraceunder","rightbraceunder"],1.6,548],underleftrightarrow:[["leftarrow","rightarrow"],.888,522],xleftrightarrow:[["leftarrow","rightarrow"],1.75,522],longleftrightarrow:[["leftarrow","rightarrow"],1.75,522],xLeftrightarrow:[["doubleleftarrow","doublerightarrow"],1.75,560],xrightleftharpoons:[["leftharpoondownplus","rightharpoonplus"],1.75,716],longrightleftharpoons:[["leftharpoondownplus","rightharpoonplus"],1.75,716],xleftrightharpoons:[["leftharpoonplus","rightharpoondownplus"],1.75,716],longleftrightharpoons:[["leftharpoonplus","rightharpoondownplus"],1.75,716],xhookleftarrow:[["leftarrow","righthook"],1.08,522],xhookrightarrow:[["lefthook","rightarrow"],1.08,522],overlinesegment:[["leftlinesegment","rightlinesegment"],.888,522],underlinesegment:[["leftlinesegment","rightlinesegment"],.888,522],overgroup:[["leftgroup","rightgroup"],.888,342],undergroup:[["leftgroupunder","rightgroupunder"],.888,342],xmapsto:[["leftmapsto","rightarrow"],1.5,522],xtofrom:[["leftToFrom","rightToFrom"],1.75,528],xleftrightarrows:[["baraboveleftarrow","rightarrowabovebar"],1.75,901],longleftrightarrows:[["baraboveleftarrow","rightarrowabovebar"],1.75,901],xRightleftharpoons:[["baraboveshortleftharpoon","rightharpoonaboveshortbar"],1.75,716],longRightleftharpoons:[["baraboveshortleftharpoon","rightharpoonaboveshortbar"],1.75,716],xLeftrightharpoons:[["shortbaraboveleftharpoon","shortrightharpoonabovebar"],1.75,716],longLeftrightharpoons:[["shortbaraboveleftharpoon","shortrightharpoonabovebar"],1.75,716]},Cgt={widehat1:[1062,239,.24],widehat2:[2364,300,.3],widehat3:[2364,360,.36],widehat4:[2364,420,.42],widecheck1:[1062,239,.24],widecheck2:[2364,300,.3],widecheck3:[2364,360,.36],widecheck4:[2364,420,.42],widetilde1:[600,260,.26],widetilde2:[1033,286,.286],widetilde3:[2339,306,.306],widetilde4:[2340,312,.34],overarc:[1061,159,.3],underarc:[1061,159,.3]},uii={doubleleftarrow:`M262 157
l10-10c34-36 62.7-77 86-123 3.3-8 5-13.3 5-16 0-5.3-6.7-8-20-8-7.3
 0-12.2.5-14.5 1.5-2.3 1-4.8 4.5-7.5 10.5-49.3 97.3-121.7 169.3-217 216-28
 14-57.3 25-88 33-6.7 2-11 3.8-13 5.5-2 1.7-3 4.2-3 7.5s1 5.8 3 7.5
c2 1.7 6.3 3.5 13 5.5 68 17.3 128.2 47.8 180.5 91.5 52.3 43.7 93.8 96.2 124.5
 157.5 9.3 8 15.3 12.3 18 13h6c12-.7 18-4 18-10 0-2-1.7-7-5-15-23.3-46-52-87
-86-123l-10-10h399738v-40H218c328 0 0 0 0 0l-10-8c-26.7-20-65.7-43-117-69 2.7
-2 6-3.7 10-5 36.7-16 72.3-37.3 107-64l10-8h399782v-40z
m8 0v40h399730v-40zm0 194v40h399730v-40z`,doublerightarrow:`M399738 392l
-10 10c-34 36-62.7 77-86 123-3.3 8-5 13.3-5 16 0 5.3 6.7 8 20 8 7.3 0 12.2-.5
 14.5-1.5 2.3-1 4.8-4.5 7.5-10.5 49.3-97.3 121.7-169.3 217-216 28-14 57.3-25 88
-33 6.7-2 11-3.8 13-5.5 2-1.7 3-4.2 3-7.5s-1-5.8-3-7.5c-2-1.7-6.3-3.5-13-5.5-68
-17.3-128.2-47.8-180.5-91.5-52.3-43.7-93.8-96.2-124.5-157.5-9.3-8-15.3-12.3-18
-13h-6c-12 .7-18 4-18 10 0 2 1.7 7 5 15 23.3 46 52 87 86 123l10 10H0v40h399782
c-328 0 0 0 0 0l10 8c26.7 20 65.7 43 117 69-2.7 2-6 3.7-10 5-36.7 16-72.3 37.3
-107 64l-10 8H0v40zM0 157v40h399730v-40zm0 194v40h399730v-40z`,leftarrow:`M400000 241H110l3-3c68.7-52.7 113.7-120
 135-202 4-14.7 6-23 6-25 0-7.3-7-11-21-11-8 0-13.2.8-15.5 2.5-2.3 1.7-4.2 5.8
-5.5 12.5-1.3 4.7-2.7 10.3-4 17-12 48.7-34.8 92-68.5 130S65.3 228.3 18 247
c-10 4-16 7.7-18 11 0 8.7 6 14.3 18 17 47.3 18.7 87.8 47 121.5 85S196 441.3 208
 490c.7 2 1.3 5 2 9s1.2 6.7 1.5 8c.3 1.3 1 3.3 2 6s2.2 4.5 3.5 5.5c1.3 1 3.3
 1.8 6 2.5s6 1 10 1c14 0 21-3.7 21-11 0-2-2-10.3-6-25-20-79.3-65-146.7-135-202
 l-3-3h399890zM100 241v40h399900v-40z`,leftbrace:`M6 548l-6-6v-35l6-11c56-104 135.3-181.3 238-232 57.3-28.7 117
-45 179-50h399577v120H403c-43.3 7-81 15-113 26-100.7 33-179.7 91-237 174-2.7
 5-6 9-10 13-.7 1-7.3 1-20 1H6z`,leftbraceunder:`M0 6l6-6h17c12.688 0 19.313.3 20 1 4 4 7.313 8.3 10 13
 35.313 51.3 80.813 93.8 136.5 127.5 55.688 33.7 117.188 55.8 184.5 66.5.688
 0 2 .3 4 1 18.688 2.7 76 4.3 172 5h399450v120H429l-6-1c-124.688-8-235-61.7
-331-161C60.687 138.7 32.312 99.3 7 54L0 41V6z`,overarc:"M529 0c179 0 524 115 524 115 5 1 9 5 9 10 0 1-1 2-1 3l-4 22c-1 5-5 9-11 9h-2s-338-93-512-92c-174 0-513 92-513 92h-2c-5 0-9-4-11-9l-5-22c-1-6 2-12 8-13 0 0 342-115 520-115z",underarc:`m 529 160
  c -179 0 -524 -115 -524 -115
  c -5 -1 -9 -5 -9 -10
  c 0 -1 1 -2 1 -3
  l 4 -22
  c 1 -5 5 -9 11 -9
  h 2
  s 338 93 512 92
  c 174 0 513 -92 513 -92
  h 2
  c 5 0 9 4 11 9
  l 5 22
  c 1 6 -2 12 -8 13
  c 0 0 -342 115 -520 115
  z
  `,leftgroup:`M400000 80
H435C64 80 168.3 229.4 21 260c-5.9 1.2-18 0-18 0-2 0-3-1-3-3v-38C76 61 257 0
 435 0h399565z`,leftgroupunder:`M400000 262
H435C64 262 168.3 112.6 21 82c-5.9-1.2-18 0-18 0-2 0-3 1-3 3v38c76 158 257 219
 435 219h399565z`,leftharpoon:`M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3
-3.3 10.2-9.5 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5
-18.3 3-21-1.3-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7
-196 228-6.7 4.7-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40z`,leftharpoonplus:`M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3-3.3 10.2-9.5
 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5-18.3 3-21-1.3
-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7-196 228-6.7 4.7
-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40zM0 435v40h400000v-40z
m0 0v40h400000v-40z`,leftharpoondown:`M7 241c-4 4-6.333 8.667-7 14 0 5.333.667 9 2 11s5.333
 5.333 12 10c90.667 54 156 130 196 228 3.333 10.667 6.333 16.333 9 17 2 .667 5
 1 9 1h5c10.667 0 16.667-2 18-6 2-2.667 1-9.667-3-21-32-87.333-82.667-157.667
-152-211l-3-3h399907v-40zM93 281 H400000 v-40L7 241z`,leftharpoondownplus:`M7 435c-4 4-6.3 8.7-7 14 0 5.3.7 9 2 11s5.3 5.3 12
 10c90.7 54 156 130 196 228 3.3 10.7 6.3 16.3 9 17 2 .7 5 1 9 1h5c10.7 0 16.7
-2 18-6 2-2.7 1-9.7-3-21-32-87.3-82.7-157.7-152-211l-3-3h399907v-40H7zm93 0
v40h399900v-40zM0 241v40h399900v-40zm0 0v40h399900v-40z`,lefthook:`M400000 281 H103s-33-11.2-61-33.5S0 197.3 0 164s14.2-61.2 42.5
-83.5C70.8 58.2 104 47 142 47 c16.7 0 25 6.7 25 20 0 12-8.7 18.7-26 20-40 3.3
-68.7 15.7-86 37-10 12-15 25.3-15 40 0 22.7 9.8 40.7 29.5 54 19.7 13.3 43.5 21
 71.5 23h399859zM103 281v-40h399897v40z`,leftlinesegment:`M40 281 V428 H0 V94 H40 V241 H400000 v40z
M40 281 V428 H0 V94 H40 V241 H400000 v40z`,leftmapsto:`M40 281 V448H0V74H40V241H400000v40z
M40 281 V448H0V74H40V241H400000v40z`,leftToFrom:`M0 147h400000v40H0zm0 214c68 40 115.7 95.7 143 167h22c15.3 0 23
-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69-70-101l-7-8h399905v-40H95l7-8
c28.7-32 52-65.7 70-101 10.7-23.3 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 265.3
 68 321 0 361zm0-174v-40h399900v40zm100 154v40h399900v-40z`,longequal:`M0 50 h400000 v40H0z m0 194h40000v40H0z
M0 50 h400000 v40H0z m0 194h40000v40H0z`,midbrace:`M200428 334
c-100.7-8.3-195.3-44-280-108-55.3-42-101.7-93-139-153l-9-14c-2.7 4-5.7 8.7-9 14
-53.3 86.7-123.7 153-211 199-66.7 36-137.3 56.3-212 62H0V214h199568c178.3-11.7
 311.7-78.3 403-201 6-8 9.7-12 11-12 .7-.7 6.7-1 18-1s17.3.3 18 1c1.3 0 5 4 11
 12 44.7 59.3 101.3 106.3 170 141s145.3 54.3 229 60h199572v120z`,midbraceunder:`M199572 214
c100.7 8.3 195.3 44 280 108 55.3 42 101.7 93 139 153l9 14c2.7-4 5.7-8.7 9-14
 53.3-86.7 123.7-153 211-199 66.7-36 137.3-56.3 212-62h199568v120H200432c-178.3
 11.7-311.7 78.3-403 201-6 8-9.7 12-11 12-.7.7-6.7 1-18 1s-17.3-.3-18-1c-1.3 0
-5-4-11-12-44.7-59.3-101.3-106.3-170-141s-145.3-54.3-229-60H0V214z`,oiintSize1:`M512.6 71.6c272.6 0 320.3 106.8 320.3 178.2 0 70.8-47.7 177.6
-320.3 177.6S193.1 320.6 193.1 249.8c0-71.4 46.9-178.2 319.5-178.2z
m368.1 178.2c0-86.4-60.9-215.4-368.1-215.4-306.4 0-367.3 129-367.3 215.4 0 85.8
60.9 214.8 367.3 214.8 307.2 0 368.1-129 368.1-214.8z`,oiintSize2:`M757.8 100.1c384.7 0 451.1 137.6 451.1 230 0 91.3-66.4 228.8
-451.1 228.8-386.3 0-452.7-137.5-452.7-228.8 0-92.4 66.4-230 452.7-230z
m502.4 230c0-111.2-82.4-277.2-502.4-277.2s-504 166-504 277.2
c0 110 84 276 504 276s502.4-166 502.4-276z`,oiiintSize1:`M681.4 71.6c408.9 0 480.5 106.8 480.5 178.2 0 70.8-71.6 177.6
-480.5 177.6S202.1 320.6 202.1 249.8c0-71.4 70.5-178.2 479.3-178.2z
m525.8 178.2c0-86.4-86.8-215.4-525.7-215.4-437.9 0-524.7 129-524.7 215.4 0
85.8 86.8 214.8 524.7 214.8 438.9 0 525.7-129 525.7-214.8z`,oiiintSize2:`M1021.2 53c603.6 0 707.8 165.8 707.8 277.2 0 110-104.2 275.8
-707.8 275.8-606 0-710.2-165.8-710.2-275.8C311 218.8 415.2 53 1021.2 53z
m770.4 277.1c0-131.2-126.4-327.6-770.5-327.6S248.4 198.9 248.4 330.1
c0 130 128.8 326.4 772.7 326.4s770.5-196.4 770.5-326.4z`,rightarrow:`M0 241v40h399891c-47.3 35.3-84 78-110 128
-16.7 32-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20
 11 8 0 13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7
 39-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85
-40.5-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5
-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67
 151.7 139 205zm0 0v40h399900v-40z`,rightbrace:`M400000 542l
-6 6h-17c-12.7 0-19.3-.3-20-1-4-4-7.3-8.3-10-13-35.3-51.3-80.8-93.8-136.5-127.5
s-117.2-55.8-184.5-66.5c-.7 0-2-.3-4-1-18.7-2.7-76-4.3-172-5H0V214h399571l6 1
c124.7 8 235 61.7 331 161 31.3 33.3 59.7 72.7 85 118l7 13v35z`,rightbraceunder:`M399994 0l6 6v35l-6 11c-56 104-135.3 181.3-238 232-57.3
 28.7-117 45-179 50H-300V214h399897c43.3-7 81-15 113-26 100.7-33 179.7-91 237
-174 2.7-5 6-9 10-13 .7-1 7.3-1 20-1h17z`,rightgroup:`M0 80h399565c371 0 266.7 149.4 414 180 5.9 1.2 18 0 18 0 2 0
 3-1 3-3v-38c-76-158-257-219-435-219H0z`,rightgroupunder:`M0 262h399565c371 0 266.7-149.4 414-180 5.9-1.2 18 0 18
 0 2 0 3 1 3 3v38c-76 158-257 219-435 219H0z`,rightharpoon:`M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3
-3.7-15.3-11-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2
-10.7 0-16.7 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58
 69.2 92 94.5zm0 0v40h399900v-40z`,rightharpoonplus:`M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3-3.7-15.3-11
-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2-10.7 0-16.7
 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58 69.2 92 94.5z
m0 0v40h399900v-40z m100 194v40h399900v-40zm0 0v40h399900v-40z`,rightharpoondown:`M399747 511c0 7.3 6.7 11 20 11 8 0 13-.8 15-2.5s4.7-6.8
 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3 8.5-5.8 9.5
-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3-64.7 57-92 95
-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 241v40h399900v-40z`,rightharpoondownplus:`M399747 705c0 7.3 6.7 11 20 11 8 0 13-.8
 15-2.5s4.7-6.8 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3
 8.5-5.8 9.5-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3
-64.7 57-92 95-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 435v40h399900v-40z
m0-194v40h400000v-40zm0 0v40h400000v-40z`,righthook:`M399859 241c-764 0 0 0 0 0 40-3.3 68.7-15.7 86-37 10-12 15-25.3
 15-40 0-22.7-9.8-40.7-29.5-54-19.7-13.3-43.5-21-71.5-23-17.3-1.3-26-8-26-20 0
-13.3 8.7-20 26-20 38 0 71 11.2 99 33.5 0 0 7 5.6 21 16.7 14 11.2 21 33.5 21
 66.8s-14 61.2-42 83.5c-28 22.3-61 33.5-99 33.5L0 241z M0 281v-40h399859v40z`,rightlinesegment:`M399960 241 V94 h40 V428 h-40 V281 H0 v-40z
M399960 241 V94 h40 V428 h-40 V281 H0 v-40z`,rightToFrom:`M400000 167c-70.7-42-118-97.7-142-167h-23c-15.3 0-23 .3-23
 1 0 1.3 5.3 13.7 16 37 18 35.3 41.3 69 70 101l7 8H0v40h399905l-7 8c-28.7 32
-52 65.7-70 101-10.7 23.3-16 35.7-16 37 0 .7 7.7 1 23 1h23c24-69.3 71.3-125 142
-167z M100 147v40h399900v-40zM0 341v40h399900v-40z`,twoheadleftarrow:`M0 167c68 40
 115.7 95.7 143 167h22c15.3 0 23-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69
-70-101l-7-8h125l9 7c50.7 39.3 85 86 103 140h46c0-4.7-6.3-18.7-19-42-18-35.3
-40-67.3-66-96l-9-9h399716v-40H284l9-9c26-28.7 48-60.7 66-96 12.7-23.333 19
-37.333 19-42h-46c-18 54-52.3 100.7-103 140l-9 7H95l7-8c28.7-32 52-65.7 70-101
 10.7-23.333 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 71.3 68 127 0 167z`,twoheadrightarrow:`M400000 167
c-68-40-115.7-95.7-143-167h-22c-15.3 0-23 .3-23 1 0 1.3 5.3 13.7 16 37 18 35.3
 41.3 69 70 101l7 8h-125l-9-7c-50.7-39.3-85-86-103-140h-46c0 4.7 6.3 18.7 19 42
 18 35.3 40 67.3 66 96l9 9H0v40h399716l-9 9c-26 28.7-48 60.7-66 96-12.7 23.333
-19 37.333-19 42h46c18-54 52.3-100.7 103-140l9-7h125l-7 8c-28.7 32-52 65.7-70
 101-10.7 23.333-16 35.7-16 37 0 .7 7.7 1 23 1h22c27.3-71.3 75-127 143-167z`,widetilde1:`M200 55.538c-77 0-168 73.953-177 73.953-3 0-7
-2.175-9-5.437L2 97c-1-2-2-4-2-6 0-4 2-7 5-9l20-12C116 12 171 0 207 0c86 0
 114 68 191 68 78 0 168-68 177-68 4 0 7 2 9 5l12 19c1 2.175 2 4.35 2 6.525 0
 4.35-2 7.613-5 9.788l-19 13.05c-92 63.077-116.937 75.308-183 76.128
-68.267.847-113-73.952-191-73.952z`,widetilde2:`M344 55.266c-142 0-300.638 81.316-311.5 86.418
-8.01 3.762-22.5 10.91-23.5 5.562L1 120c-1-2-1-3-1-4 0-5 3-9 8-10l18.4-9C160.9
 31.9 283 0 358 0c148 0 188 122 331 122s314-97 326-97c4 0 8 2 10 7l7 21.114
c1 2.14 1 3.21 1 4.28 0 5.347-3 9.626-7 10.696l-22.3 12.622C852.6 158.372 751
 181.476 676 181.476c-149 0-189-126.21-332-126.21z`,widetilde3:`M786 59C457 59 32 175.242 13 175.242c-6 0-10-3.457
-11-10.37L.15 138c-1-7 3-12 10-13l19.2-6.4C378.4 40.7 634.3 0 804.3 0c337 0
 411.8 157 746.8 157 328 0 754-112 773-112 5 0 10 3 11 9l1 14.075c1 8.066-.697
 16.595-6.697 17.492l-21.052 7.31c-367.9 98.146-609.15 122.696-778.15 122.696
 -338 0-409-156.573-744-156.573z`,widetilde4:`M786 58C457 58 32 177.487 13 177.487c-6 0-10-3.345
-11-10.035L.15 143c-1-7 3-12 10-13l22-6.7C381.2 35 637.15 0 807.15 0c337 0 409
 177 744 177 328 0 754-127 773-127 5 0 10 3 11 9l1 14.794c1 7.805-3 13.38-9
 14.495l-20.7 5.574c-366.85 99.79-607.3 139.372-776.3 139.372-338 0-409
 -175.236-744-175.236z`,vec:`M377 20c0-5.333 1.833-10 5.5-14S391 0 397 0c4.667 0 8.667 1.667 12 5
3.333 2.667 6.667 9 10 19 6.667 24.667 20.333 43.667 41 57 7.333 4.667 11
10.667 11 18 0 6-1 10-3 12s-6.667 5-14 9c-28.667 14.667-53.667 35.667-75 63
-1.333 1.333-3.167 3.5-5.5 6.5s-4 4.833-5 5.5c-1 .667-2.5 1.333-4.5 2s-4.333 1
-7 1c-4.667 0-9.167-1.833-13.5-5.5S337 184 337 178c0-12.667 15.667-32.333 47-59
H213l-171-1c-8.667-6-13-12.333-13-19 0-4.667 4.333-11.333 13-20h359
c-16-25.333-24-45-24-59z`,widehat1:`M529 0h5l519 115c5 1 9 5 9 10 0 1-1 2-1 3l-4 22
c-1 5-5 9-11 9h-2L532 67 19 159h-2c-5 0-9-4-11-9l-5-22c-1-6 2-12 8-13z`,widehat2:`M1181 0h2l1171 176c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 220h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,widehat3:`M1181 0h2l1171 236c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 280h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,widehat4:`M1181 0h2l1171 296c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 340h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,widecheck1:`M529,159h5l519,-115c5,-1,9,-5,9,-10c0,-1,-1,-2,-1,-3l-4,-22c-1,
-5,-5,-9,-11,-9h-2l-512,92l-513,-92h-2c-5,0,-9,4,-11,9l-5,22c-1,6,2,12,8,13z`,widecheck2:`M1181,220h2l1171,-176c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,153l-1167,-153h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,widecheck3:`M1181,280h2l1171,-236c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,213l-1167,-213h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,widecheck4:`M1181,340h2l1171,-296c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,273l-1167,-273h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,baraboveleftarrow:`M400000 620h-399890l3 -3c68.7 -52.7 113.7 -120 135 -202
c4 -14.7 6 -23 6 -25c0 -7.3 -7 -11 -21 -11c-8 0 -13.2 0.8 -15.5 2.5
c-2.3 1.7 -4.2 5.8 -5.5 12.5c-1.3 4.7 -2.7 10.3 -4 17c-12 48.7 -34.8 92 -68.5 130
s-74.2 66.3 -121.5 85c-10 4 -16 7.7 -18 11c0 8.7 6 14.3 18 17c47.3 18.7 87.8 47
121.5 85s56.5 81.3 68.5 130c0.7 2 1.3 5 2 9s1.2 6.7 1.5 8c0.3 1.3 1 3.3 2 6
s2.2 4.5 3.5 5.5c1.3 1 3.3 1.8 6 2.5s6 1 10 1c14 0 21 -3.7 21 -11
c0 -2 -2 -10.3 -6 -25c-20 -79.3 -65 -146.7 -135 -202l-3 -3h399890z
M100 620v40h399900v-40z M0 241v40h399900v-40zM0 241v40h399900v-40z`,rightarrowabovebar:`M0 241v40h399891c-47.3 35.3-84 78-110 128-16.7 32
-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20 11 8 0
13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7 39
-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85-40.5
-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5
-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67
151.7 139 205zm96 379h399894v40H0zm0 0h399904v40H0z`,baraboveshortleftharpoon:`M507,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11
c1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17
c2,0.7,5,1,9,1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21
c-32,-87.3,-82.7,-157.7,-152,-211c0,0,-3,-3,-3,-3l399351,0l0,-40
c-398570,0,-399437,0,-399437,0z M593 435 v40 H399500 v-40z
M0 281 v-40 H399908 v40z M0 281 v-40 H399908 v40z`,rightharpoonaboveshortbar:`M0,241 l0,40c399126,0,399993,0,399993,0
c4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,
-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6
c-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z
M0 241 v40 H399908 v-40z M0 475 v-40 H399500 v40z M0 475 v-40 H399500 v40z`,shortbaraboveleftharpoon:`M7,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11
c1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17c2,0.7,5,1,9,
1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21c-32,-87.3,-82.7,-157.7,
-152,-211c0,0,-3,-3,-3,-3l399907,0l0,-40c-399126,0,-399993,0,-399993,0z
M93 435 v40 H400000 v-40z M500 241 v40 H400000 v-40z M500 241 v40 H400000 v-40z`,shortrightharpoonabovebar:`M53,241l0,40c398570,0,399437,0,399437,0
c4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,
-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6
c-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z
M500 241 v40 H399408 v-40z M500 435 v40 H400000 v-40z`};


var t1e=8205,W_r=[[t1e,1],[65038,2],[127995,5],[129456,4],[917536,96]],mve,cii=[127462,127487];


var k_r=class{constructor(t){this.obeyspaces=!1,this.pos=0,this.s=Iji(t)}end(){return this.pos>=this.s.length}get(){return this.pos<this.s.length?this.s[this.pos++]:""}peek(){return this.s[this.pos]}match(t){let e=typeof this.s=="string"?t.exec(this.s.slice(this.pos)):t.exec(this.s.slice(this.pos).join(""));return e!=null&&e[0]?(this.pos+=e[0].length,e[0]):""}next(){if(this.end())return null;if(!this.obeyspaces&&this.match(/^[ \f\n\r\t\v\u00A0\u2028\u2029]+/)||this.obeyspaces&&this.match(/^[ \f\n\r\t\v\u00A0\u2028\u2029]/))return"<space>";let t=this.get();if(t==="\\"){if(!this.end()){let e=this.match(/^[a-zA-Z\*]+/);return e?this.match(/^[ \f\n\r\t\v\u00A0\u2028\u2029]*/):e=this.get(),"\\"+e}}else{if(t==="{")return"<{>";if(t==="}")return"<}>";if(t==="^"){if(this.peek()==="^"){this.get();let e=this.match(/^(\^(\^(\^(\^[\da-f])?[\da-f])?[\da-f])?[\da-f])?[\da-f]{2}/);if(e)return String.fromCodePoint(Number.parseInt(e.slice(e.lastIndexOf("^")+1),16))}return t}else if(t==="#"){if(!this.end()){let e=!1;if(/[\d?@]/.test(this.peek())&&(e=!0,this.pos+1<this.s.length)){let i=this.s[this.pos+1];e=/[^\dA-Za-z]/.test(i)}return e?"#"+this.get():"#"}}else if(t==="$")return this.peek()==="$"?(this.get(),"<$$>"):"<$>"}return t}};




var hji=class Cre{constructor(e){Cre._registry[e]=this}static createAtom(e,i,n){return Cre._registry[e].createAtom(i,ap(i,e),n)}static serialize(e,i){var n;if(!e||e.length===0)return"";if((n=i.skipStyles)!=null&&n){let r=[];for(let o of mji(e)){let s=Cre._registry[o[0].mode];r.push(...s.serialize(o,i))}return Js(r)}return Js(F_r(e,i))}static getFont(e,i,n){return Cre._registry[e].getFont(i,n)}};hji._registry={};var Rv=hji;






var D_r=/^-?(\d+|\d*\.\d+)(px|em|rem|ex|ch|pt|pc|cm|mm|in|vw|vh|%)?$/,X_r=/^([a-zA-Z]+|#[0-9a-fA-F]{3,8}|(rgba?|hsla?)\(\s*[-\d.,%\s/]*\s*\)|var\(--[\w-]+\))$/,pji=/^(none|hidden|solid|dashed|dotted|double|groove|ridge|inset|outset)$/;







var z_r={"":0,px:100,em:10,rem:10,ex:20,ch:20,pt:100,"%":500};






var Hn=class Aji{constructor(e,i){var n,r,o,s,a;if(typeof e=="number"?this.value=String.fromCodePoint(e):typeof e=="string"?this.value=e:yp(e)?this.children=e.filter(g=>g!==null):e&&e instanceof Aji&&(this.children=[e]),this.children)for(let g of this.children)g.parent=this;this.type=(n=i?.type)!=null?n:"ignore",this.isSelected=i?.isSelected===!0,i!=null&&i.caret&&(this.caret=i.caret),this.classes=(r=i?.classes)!=null?r:"",this.isTight=(o=i?.isTight)!=null?o:!1,i!=null&&i.attributes&&(this.attributes=i.attributes);let l=i?.fontFamily;i!=null&&i.style&&this.value&&(l=(a=Rv.getFont((s=i.mode)!=null?s:"math",this,ui(Xt({variant:"normal"},i.style),{letterShapeStyle:i.letterShapeStyle})))!=null?a:void 0),l||(l="Main-Regular"),this._height=0,this._depth=0,this._width=0,this.hasExplicitWidth=!1,this.skew=0,this.italic=0,this.maxFontSize=0,this.scale=1,i?.maxFontSize!==void 0&&(this.maxFontSize=i.maxFontSize),E_r(this,l)}set atomID(e){e===void 0||e.length===0||(this.id=e)}selected(e){if(this.isSelected!==e&&(this.isSelected=e,this.children))for(let i of this.children)i.selected(e)}setStyle(e,i,n){if(i===void 0)return;let r=fie(i,n);r.length>0&&(this.cssProperties||(this.cssProperties={}),this.cssProperties[e]=r)}setTop(e){Number.isFinite(e)&&Math.abs(e)>.01&&(this.cssProperties||(this.cssProperties={}),this.cssProperties.top=fie(e,"em"),this.height-=e,this.depth+=e)}get left(){var e;return(e=this.cssProperties)!=null&&e["margin-left"]?Number.parseFloat(this.cssProperties["margin-left"]):0}set left(e){Number.isFinite(e)&&(e===0?this.cssProperties&&delete this.cssProperties["margin-left"]:(this.cssProperties||(this.cssProperties={}),this.cssProperties["margin-left"]=fie(e,"em")))}set right(e){Number.isFinite(e)&&(e===0?this.cssProperties&&delete this.cssProperties["margin-right"]:(this.cssProperties||(this.cssProperties={}),this.cssProperties["margin-right"]=fie(e,"em")))}set bottom(e){Number.isFinite(e)&&(e===0?this.cssProperties&&delete this.cssProperties["margin-bottom"]:(this.cssProperties||(this.cssProperties={}),this.cssProperties["margin-bottom"]=fie(e,"em")))}get width(){return this._width*this.scale}set width(e){this._width=e,this.hasExplicitWidth=!0}set softWidth(e){}get height(){return this._height*this.scale}set height(e){this._height=e}get depth(){return this._depth*this.scale}set depth(e){this._depth=e}wrap(e){let i=e.parent;if(!i)return this;e.isPhantom&&this.setStyle("opacity",0);let n=e.color;n&&n!==i.color&&this.setStyle("color",n);let r=e.backgroundColor;this.isSelected&&(r=m_r(r)),r&&r!==i.backgroundColor&&(this.setStyle("background-color",r),this.setStyle("--bg-color",r),this.setStyle("display","inline-block"),this.setStyle("position","relative"),this.classes=this.classes?`${this.classes} ML__bg`:"ML__bg");let o=e.scalingFactor;return this.scale=o,this.skew*=o,this.italic*=o,this}toMarkup(){var e,i,n;let r=this.value?J_r(this.value):"";if(this.children)for(let d of this.children)r+=d.toMarkup();let o="";if(this.svgBody)o=B_r(this.svgBody);else if(this.svgOverlay){o='<span style="',o+="display: inline-block;",o+=`height:${Math.floor(100*(this.height+this.depth))/100}em;`,o+=`vertical-align:${Math.floor(100*this.depth)/100}em;`,o+='">',o+=r,o+="</span>",o+='<svg style="position:absolute;overflow:visible;',o+=`height:${Math.floor(100*(this.height+this.depth))/100}em;`;let d=(e=this.cssProperties)==null?void 0:e.padding;d?(o+=`top:${d};`,o+=`left:${d};`,o+=`width:calc(100% - 2 * ${d} );`):o+="top:0;left:0;width:100%;",o+="z-index:2;",this.svgFilter&&(o+=`filter:${this.svgFilter.replace(/["&<>]/g,I=>`&#${I.charCodeAt(0)};`)};`),o+='"',this.svgStyle&&(o+=this.svgStyle),o+=` viewBox="0 0 ${Math.floor(100*this.width)/100} ${Math.floor(100*(this.height+this.depth))/100}"`,o+=`>${this.svgOverlay}</svg>`}let s=[],a=this.classes.split(" ");a.push((i={latex:"ML__raw-latex",placeholder:"ML__placeholder",error:"ML__error"}[this.type])!=null?i:""),this.caret==="latex"&&a.push("ML__latex-caret"),this.isSelected&&a.push("ML__selected");let l=a.length===1?a[0]:a.filter((d,I,h)=>d.length>0&&h.indexOf(d)===I).join(" ");if(l.length>0&&s.push(`class=${Mj(`"${l}"`)}`),this.id&&s.push(` data-atom-id=${Mj(this.id)}`),this.cssId&&s.push(` id=${Mj(`"${this.cssId.replace(/ /g,"-")}"`)}`),this.attributes&&s.push(...Object.keys(this.attributes).map(d=>`${tPe(d)}=${Mj(this.attributes[d])}`)),this.htmlData){let d=this.htmlData.split(",");for(let I of d){let h=I.match(/([^=]+)=(.+$)/);if(h){let m=tPe(h[1]);if(m)if(m==="href"){let p=new URL(h[2]);if(p.protocol!=="http:"&&p.protocol!=="https:")throw new Error(`Invalid URL: ${h[2]}`);s.push(`href="${bji(h[2])}"`)}else s.push(`data-${m}=${Mj(h[2])}`)}else{let m=tPe(I);m&&s.push(`data-${m} `)}}}let g=(n=this.cssProperties)!=null?n:{};this.hasExplicitWidth&&g.width===void 0&&(g.width=`${Math.ceil(this._width*100)/100}em`);let u=Object.keys(g).map(d=>`${d}:${g[d]}`);if(this.scale!==void 0&&this.scale!==1&&(r.length>0||o.length>0)&&u.push(`font-size: ${Math.ceil(this.scale*1e4)/100}%`),this.htmlStyle)for(let d of this.htmlStyle.split(";")){let I=d.match(/([^:]+):(.+$)/);if(I){let h=I[1].trim().replace(/ /g,"-"),m=L_r(h,I[2]);m!==void 0&&u.push(`${h.toLowerCase()}:${m}`)}}u.length>0&&s.push(`style=${Mj(u.join(";"))}`);let c="";return s.length>0||o.length>0?c=`<span ${s.join(" ")}>${r}${o}</span>`:c=r,this.caret==="text"?c+='<span class="ML__text-caret"></span>':this.caret==="math"&&(c+='<span class="ML__caret"></span>'),c}tryCoalesceWith(e){if(this.svgBody||!this.value||e.svgBody||!e.value)return!1;let i=this.children&&this.children.length>0,n=e.children&&e.children.length>0;if(i||n)return!1;if(e.cssProperties||this.cssProperties){for(let l of["border","border-left","border-right","border-right-width","left","margin","margin-left","margin-right","padding","position","width"])if(e.cssProperties&&l in e.cssProperties||this.cssProperties&&l in this.cssProperties)return!1}let r=this.cssProperties?Object.keys(this.cssProperties).length:0,o=e.cssProperties?Object.keys(e.cssProperties).length:0;if(r!==o)return!1;if(r>0){for(let l of Object.keys(this.cssProperties))if(this.cssProperties[l]!==e.cssProperties[l])return!1}let s=this.classes.trim().replace(/\s+/g," ").split(" "),a=e.classes.trim().replace(/\s+/g," ").split(" ");if(s.length!==a.length)return!1;s.sort(),a.sort();for(let[l,g]of s.entries())if(g==="ML__vertical-separator"||g!==a[l])return!1;return this.value+=e.value,this.height=Math.max(this.height,e.height),this.depth=Math.max(this.depth,e.depth),this._width=this._width+e._width,this.maxFontSize=Math.max(this.maxFontSize,e.maxFontSize),this.italic=e.italic,!0}};










var xh=class extends Hn{constructor(t,e){var i;let[n,r,o]=j_r(t);super(n.length===1?n[0]:n,{type:e?.type,classes:((i=e?.classes)!=null?i:"")+" ML__vlist-t"+(n.length===2?" ML__vlist-t2":"")}),this.height=r,this.depth=o,this.softWidth=n.reduce((s,a)=>Math.max(s,a.width),0)}};
var OZt=7,oke=6,bXe=5,_T=4,jU=3,av=2,Tz=1,wC=0,V3=class{constructor(t,e,i){this.id=t,this.sizeDelta=e,this.cramped=i;let n={"-4":2,"-3":1,0:0}[e];this.metrics=Object.keys(lii).reduce((r,o)=>ui(Xt({},r),{[o]:lii[o][n]}),{})}getFontSize(t){return Math.max(1,t+this.sizeDelta)}get sup(){return AS[[wC,Tz,wC,Tz,av,jU,av,jU][this.id]]}get sub(){return AS[[wC,wC,wC,wC,av,av,av,av][this.id]]}get fracNum(){return AS[[wC,Tz,wC,Tz,av,jU,_T,bXe][this.id]]}get fracDen(){return AS[[wC,wC,wC,wC,av,av,_T,_T][this.id]]}get cramp(){return AS[[wC,wC,av,av,_T,_T,oke,oke][this.id]]}get isTight(){return this.sizeDelta<0}},Cie={7:new V3(OZt,0,!1),6:new V3(oke,0,!0),5:new V3(bXe,0,!1),4:new V3(_T,0,!0),3:new V3(jU,-3,!1),2:new V3(av,-3,!0),1:new V3(Tz,-4,!1),0:new V3(wC,-4,!0)},AS=ui(Xt({},Cie),{displaystyle:Cie[OZt],textstyle:Cie[bXe],scriptstyle:Cie[jU],scriptscriptstyle:Cie[Tz]});





var U_r={"p@":{dimension:1},"z@":{dimension:0},maxdimen:{dimension:16383.99999},hfuzz:{dimension:.1},vfuzz:{dimension:.1},overfullrule:{dimension:5},hsize:{dimension:6.5,unit:"in"},vsize:{dimension:8.9,unit:"in"},parindent:{dimension:20},maxdepth:{dimension:4},splitmaxdepth:{register:"maxdimen"},boxmaxdepth:{register:"maxdimen"},delimitershortfall:{dimension:5},nulldelimiterspace:{dimension:1.2,unit:"pt"},scriptspace:{dimension:.5},topskip:{dimension:10},splittopskip:{dimension:10},normalbaselineskip:{dimension:12},normallineskip:{dimension:1},normallineskiplimit:{dimension:0},jot:{dimension:3},doublerulesep:{dimension:2},arrayrulewidth:{dimension:.4},arraycolsep:{dimension:5},fboxsep:{dimension:3},fboxrule:{dimension:.4},"z@skip":{glue:{dimension:0},shrink:{dimension:0},grow:{dimension:0}},hideskip:{glue:{dimension:-1e3},grow:{dimension:1,unit:"fill"}},"@flushglue":{glue:{dimension:0},grow:{dimension:1,unit:"fill"}},parskip:{glue:{dimension:0},grow:{dimension:1}},abovedisplayskip:{glue:{dimension:12},grow:{dimension:3},shrink:{dimension:9}},abovedisplayshortskip:{glue:{dimension:0},grow:{dimension:3}},belowdisplayskip:{glue:{dimension:12},grow:{dimension:3},shrink:{dimension:9}},belowdisplayshortskip:{glue:{dimension:7},grow:{dimension:3},shrink:{dimension:4}},parfillskip:{glue:{dimension:0},grow:{dimension:1,unit:"fil"}},thinmuskip:{glue:{dimension:3,unit:"mu"}},medmuskip:{glue:{dimension:4,unit:"mu"},grow:{dimension:2,unit:"mu"},shrink:{dimension:4,unit:"mu"}},thickmuskip:{glue:{dimension:5,unit:"mu"},grow:{dimension:5,unit:"mu"}},smallskipamount:{glue:{dimension:3},grow:{dimension:1},shrink:{dimension:1}},medskipamount:{glue:{dimension:6},grow:{dimension:2},shrink:{dimension:3}},bigskipamount:{glue:{dimension:12},grow:{dimension:2},shrink:{dimension:4}},pretolerance:100,tolerance:200,hbadness:1e3,vbadness:1e3,linepenalty:10,hyphenpenalty:50,exhyphenpenalty:50,binoppenalty:700,relpenalty:500,clubpenalty:150,widowpenalty:150,displaywidowpenalty:50,brokenpenalty:100,predisplaypenalty:1e4,doublehyphendemerits:1e4,finalhyphendemerits:5e3,adjdemerits:1e4,tracinglostchars:1,uchyph:1,delimiterfactor:901,defaulthyphenchar:"\\-",defaultskewchar:-1,newlinechar:-1,showboxbreadth:5,showboxdepth:3,errorcontextlines:5,interdisplaylinepenalty:100,interfootnotelinepenalty:100,baselineSkip:1.2,arraystretch:1,month:new Date().getMonth()+1,day:new Date().getDate(),year:new Date().getFullYear()};

var $a=class Gji{constructor(e,i){var n,r,o,s,a,l,g,u,c,d,I,h,m,p,f;let C;e!=null&&e.parent?(this.parent=e.parent,C=e.parent,this.registers={}):(C=Xt(Xt({},wji()),(n=e?.from)!=null?n:{}),this.registers=C.registers),C.atomIdsSettings&&(this.atomIdsSettings=Xt({},C.atomIdsSettings)),this.renderPlaceholder=C.renderPlaceholder,this.isPhantom=(s=(o=e?.isPhantom)!=null?o:(r=this.parent)==null?void 0:r.isPhantom)!=null?s:!1,this.letterShapeStyle=C.letterShapeStyle,this.minFontScale=C.minFontScale,this.maxMatrixCols=C.maxMatrixCols,i!=null&&i.color&&i.color!=="none"?this.color=i.color:this.color=(l=(a=this.parent)==null?void 0:a.color)!=null?l:"",i!=null&&i.backgroundColor&&i.backgroundColor!=="none"?this.backgroundColor=i.backgroundColor:this.backgroundColor=(u=(g=this.parent)==null?void 0:g.backgroundColor)!=null?u:"",i!=null&&i.fontSize&&i.fontSize!=="auto"&&i.fontSize!==((c=this.parent)==null?void 0:c.size)?this.size=i.fontSize:this.size=(I=(d=this.parent)==null?void 0:d.size)!=null?I:_Zt;let A=(m=(h=this.parent)==null?void 0:h.mathstyle)!=null?m:AS.displaystyle;if(typeof e?.mathstyle=="string"){if(C instanceof Gji)switch(e.mathstyle){case"cramp":A=A.cramp;break;case"superscript":A=A.sup;break;case"subscript":A=A.sub;break;case"numerator":A=A.fracNum;break;case"denominator":A=A.fracDen;break}switch(e.mathstyle){case"textstyle":A=AS.textstyle;break;case"displaystyle":A=AS.displaystyle;break;case"scriptstyle":A=AS.scriptstyle;break;case"scriptscriptstyle":A=AS.scriptscriptstyle;break}}this.mathstyle=A,this.smartFence=C.smartFence,this.placeholderSymbol=C.placeholderSymbol,this.colorMap=(p=C.colorMap)!=null?p:(b=>b),this.backgroundColorMap=(f=C.backgroundColorMap)!=null?f:(b=>b),this.getMacro=C.getMacro,this.parent!==void 0||this.registers}makeID(){if(!this.atomIdsSettings)return;if(this.atomIdsSettings.overrideID)return this.atomIdsSettings.overrideID;if(typeof this.atomIdsSettings.seed!="number")return`${Date.now().toString(36).slice(-2)}${Math.floor(Math.random()*1e5).toString(36)}`;let e=this.atomIdsSettings.seed.toString(36);return this.atomIdsSettings.seed+=1,e}scale(e){return e*this.effectiveFontSize}get scalingFactor(){return this.parent?this.effectiveFontSize/this.parent.effectiveFontSize:1}get isDisplayStyle(){return this.mathstyle.id===OZt||this.mathstyle.id===oke}get isCramped(){return this.mathstyle.cramped}get isTight(){return this.mathstyle.isTight}get metrics(){return this.mathstyle.metrics}get effectiveFontSize(){return Math.max(pgt[Math.max(1,this.size+this.mathstyle.sizeDelta)],this.minFontScale)}getRegister(e){if(this.registers&&e in this.registers)return this.registers[e];if(this.parent)return this.parent.getRegister(e)}getRegisterAsNumber(e){let i=this.getRegister(e);if(typeof i=="number")return i;if(typeof i=="string")return Number(i)}getRegisterAsGlue(e){if(this.registers&&e in this.registers){let i=this.registers[e];return typeof i=="object"&&"glue"in i?i:typeof i=="object"&&"dimension"in i?{glue:{dimension:i.dimension}}:typeof i=="number"?{glue:{dimension:i}}:void 0}if(this.parent)return this.parent.getRegisterAsGlue(e)}getRegisterAsEm(e,i){return vji(this.getRegisterAsDimension(e),i)}getRegisterAsDimension(e){if(this.registers&&e in this.registers){let i=this.registers[e];return typeof i=="object"&&"glue"in i?i.glue:typeof i=="object"&&"dimension"in i?i:typeof i=="number"?{dimension:i}:void 0}if(this.parent)return this.parent.getRegisterAsDimension(e)}setRegister(e,i){if(i===void 0){delete this.registers[e];return}this.registers[e]=i}evaluate(e){if(!e||!("register"in e))return e;let i=this;if("global"in e&&e.global)for(;i.parent;)i=i.parent;let n=1;"factor"in e&&e.factor!==1&&e.factor!==void 0&&(n=e.factor);let r=i.getRegister(e.register);if(r===void 0)return;if(typeof r=="string")return{string:Number(r).toString()+r};if(typeof r=="number")return{number:n*r};let o=i.evaluate(r);if(o!==void 0)return"string"in o?{string:Number(r).toString()+o.string}:"number"in o?{number:n*o.number}:"dimension"in o?ui(Xt({},o),{dimension:n*o.dimension}):"glue"in o?ui(Xt({},o),{glue:ui(Xt({},o.glue),{dimension:n*o.glue.dimension}),shrink:o.shrink?ui(Xt({},o.shrink),{dimension:n*o.shrink.dimension}):void 0,grow:o.grow?ui(Xt({},o.grow),{dimension:n*o.grow.dimension}):void 0}):e}toDimension(e){let i=this.evaluate(e);if(i===void 0)return null;if("dimension"in i)return i;if("glue"in i)return i.glue;if("number"in i)return{dimension:i.number};if("string"in i){let n=parseFloat(i.string),r=i.string.match(/(mm|cm|ex|px|em|bp|dd|pc|in|mu)$/);return r?{dimension:n,unit:r[0]}:{dimension:n}}return null}toEm(e,i){if(e===null)return 0;let n=this.toDimension(e);return n===null?0:yji(n,i)/M6}toNumber(e){if(e===null)return null;let i=this.evaluate(e);return i===void 0?null:"number"in i?i.number:"dimension"in i?i.dimension:"glue"in i?i.glue.dimension:"string"in i?Number(i.string):null}toColor(e){var i,n,r;if(e===null)return null;let o=this.evaluate(e);return o===void 0?null:"string"in o&&(r=(n=(i=this.colorMap)==null?void 0:i.call(this,o.string))!=null?n:Kde(o.string))!=null?r:null}toBackgroundColor(e){var i,n,r;if(e===null)return null;let o=this.evaluate(e);return o===void 0?null:"string"in o&&(r=(n=(i=this.backgroundColorMap)==null?void 0:i.call(this,o.string))!=null?n:Kde(o.string))!=null?r:null}},W6=["body","above","below","subscript","superscript"];

var $i=class n5{constructor(e){this.isRoot=!1;var i,n,r,o,s,a,l;this.type=e.type,typeof e.value=="string"&&(this.value=e.value),this.command=(n=(i=e.command)!=null?i:this.value)!=null?n:"",this.mode=(r=e.mode)!=null?r:"math",e.isFunction&&(this.isFunction=!0),(e.isRoot||this.type==="root")&&(this.isRoot=!0),e.limits&&(this.subsupPlacement=e.limits),this.style=Xt({},(o=e.style)!=null?o:{}),this.displayContainsHighlight=(s=e.displayContainsHighlight)!=null?s:!1,this.captureSelection=(a=e.captureSelection)!=null?a:!1,this.skipBoundary=(l=e.skipBoundary)!=null?l:!1,e.verbatimLatex!==void 0&&e.verbatimLatex!==null&&(this.verbatimLatex=e.verbatimLatex),e.args&&(this.args=e.args),e.body&&(this.body=e.body),this._changeCounter=0}static createBox(e,i,n){var r;if(!i)return null;let o=Q_r(i),s=[];for(let l of o){let g=l[0].style,u=$_r(e,l,{style:{color:g.color,backgroundColor:g.backgroundColor,fontSize:g.fontSize}});u&&s.push(u)}if(s.length===0)return null;let a=((r=n?.classes)!=null?r:"").trim();return s.length===1&&!a&&!(n!=null&&n.type)?s[0].wrap(e):new Hn(s,{classes:a,type:n?.type}).wrap(e)}static serialize(e,i){return Rv.serialize(e,i)}static commonAncestor(e,i){if(e===i||e.parent===i.parent)return e.parent;let n=new WeakSet,{parent:r}=e;for(;r;)n.add(r),r=r.parent;for(r=i.parent;r;){if(n.has(r))return r;r=r.parent}}static fromJson(e){return typeof e=="string"?new n5({type:"mord",value:e,mode:"math"}):new n5(e)}toJson(){if(this._json)return this._json;let e={};if(this.type&&(e.type=this.type),this.mode!=="math"&&(e.mode=this.mode),this.command&&this.command!==this.value&&(e.command=this.command),this.value!==void 0&&(e.value=this.value),this.style&&Object.keys(this.style).length>0&&(e.style=Xt({},this.style)),this.verbatimLatex!==void 0&&(e.verbatimLatex=this.verbatimLatex),this.subsupPlacement&&(e.subsupPlacement=this.subsupPlacement),this.explicitSubsupPlacement&&(e.explicitSubsupPlacement=!0),this.isFunction&&(e.isFunction=!0),this.displayContainsHighlight&&(e.displayContainsHighlight=!0),this.skipBoundary&&(e.skipBoundary=!0),this.captureSelection&&(e.captureSelection=!0),this.args&&(e.args=q_r(this.args)),this._branches)for(let i of Object.keys(this._branches))this._branches[i]&&(e[i]=this._branches[i].filter(n=>n.type!=="first").map(n=>n.toJson()));return e.type==="mord"&&Object.keys(e).length===2&&"value"in e?e.value:(this._json=e,e)}get changeCounter(){return this.parent?this.parent.changeCounter:this._changeCounter}set isDirty(e){e&&(this._json=void 0,this.parent||this._changeCounter++,"verbatimLatex"in this&&(this.verbatimLatex=void 0),this._children=void 0,this.parent&&(this.parent.isDirty=!0))}_serialize(e){if(!(e.expandMacro||e.skipStyles||e.skipPlaceholders)&&typeof this.verbatimLatex=="string")return this.verbatimLatex;let i=ap(this.command,this.mode);return i!=null&&i.serialize?i.serialize(this,e):this.body&&this.command?Js([Rg(this.command,this.bodyToLatex(e)),this.supsubToLatex(e)]):this.body?Js([this.bodyToLatex(e),this.supsubToLatex(e)]):!this.value||this.value==="​"?"":this.command}bodyToLatex(e){var i;let n=(i=e.defaultMode)!=null?i:this.mode==="math"?"math":"text";return Rv.serialize(this.body,ui(Xt({},e),{defaultMode:n}))}aboveToLatex(e){return Rv.serialize(this.above,e)}belowToLatex(e){return Rv.serialize(this.below,e)}supsubToLatex(e){let i="";if(e=ui(Xt({},e),{defaultMode:"math"}),this.branch("subscript")!==void 0){let n=Rv.serialize(this.subscript,e);n.length===0?i+="_{}":n.length===1?/^[0-9]$/.test(n)?i+=`_${n}`:i+=`_{${n}}`:i+=`_{${n}}`}if(this.branch("superscript")!==void 0){let n=Rv.serialize(this.superscript,e);n.length===0?i+="^{}":n.length===1?n==="′"?i+="^\\prime ":n==="″"?i+="^\\doubleprime ":/^[0-9]$/.test(n)?i+=`^${n}`:i+=`^{${n}}`:i+=`^{${n}}`}return i}get treeDepth(){let e=1,i=this.parent;for(;i;)i=i.parent,e+=1;return e}get inCaptureSelection(){let e=this;for(;e;){if(e.captureSelection)return!0;e=e.parent}return!1}get parentPrompt(){let e=this.parent;for(;e;){if(e.type==="prompt"&&!e.captureSelection)return e;e=e.parent}return null}branch(e){if(IT(e)&&this._branches)return this._branches[e]}get branches(){if(!this._branches)return[];let e=[];for(let i of W6)this._branches[i]&&e.push(i);return e}createBranch(e){return IT(e),IT(e)?(this._branches?this._branches[e]||(this._branches[e]=[this.makeFirstAtom(e)]):this._branches={[e]:[this.makeFirstAtom(e)]},this.isDirty=!0,this._branches[e]):[]}get row(){return Ok(this.parentBranch)?this.parentBranch[0]:-1}get col(){return Ok(this.parentBranch)?this.parentBranch[1]:-1}get body(){var e;return(e=this._branches)==null?void 0:e.body}set body(e){this.setChildren(e,"body")}get superscript(){var e;return(e=this._branches)==null?void 0:e.superscript}set superscript(e){this.setChildren(e,"superscript")}get subscript(){var e;return(e=this._branches)==null?void 0:e.subscript}set subscript(e){this.setChildren(e,"subscript")}get above(){var e;return(e=this._branches)==null?void 0:e.above}set above(e){this.setChildren(e,"above")}get below(){var e;return(e=this._branches)==null?void 0:e.below}set below(e){this.setChildren(e,"below")}applyStyle(e,i){this.isDirty=!0,i!=null&&i.unstyledOnly?(e.color&&!this.style.color&&(this.style.color=e.color),e.backgroundColor&&!this.style.backgroundColor&&(this.style.backgroundColor=e.backgroundColor),e.fontFamily&&!this.style.fontFamily&&(this.style.fontFamily=e.fontFamily),e.fontShape&&!this.style.fontShape&&(this.style.fontShape=e.fontShape),e.fontSeries&&!this.style.fontSeries&&(this.style.fontSeries=e.fontSeries),e.fontSize&&!this.style.fontSize&&(this.style.fontSize=e.fontSize),e.variant&&!this.style.variant&&(this.style.variant=e.variant),e.variantStyle&&!this.style.variantStyle&&(this.style.variantStyle=e.variantStyle)):this.style=Xt(Xt({},this.style),e),this.style.fontFamily==="none"&&delete this.style.fontFamily,this.style.fontShape==="auto"&&delete this.style.fontShape,this.style.fontSeries==="auto"&&delete this.style.fontSeries,this.style.color==="none"&&(delete this.style.color,delete this.style.verbatimColor),this.style.backgroundColor==="none"&&(delete this.style.backgroundColor,delete this.style.verbatimBackgroundColor),this.style.fontSize==="auto"&&delete this.style.fontSize;for(let n of this.children)n.applyStyle(e,i)}getInitialBaseElement(){var e,i,n;return this.hasEmptyBranch("body")?this:((e=this.body)==null||e[0].type,(n=(i=this.body[1])==null?void 0:i.getInitialBaseElement())!=null?n:this)}getFinalBaseElement(){return this.hasEmptyBranch("body")?this:this.body[this.body.length-1].getFinalBaseElement()}isCharacterBox(){return this.type==="leftright"||this.type==="genfrac"||this.type==="subsup"||this.type==="delim"||this.type==="array"||this.type==="surd"?!1:this.getFinalBaseElement().type==="mord"}hasEmptyBranch(e){let i=this.branch(e);return i?(i.length>0,i[0].type,i.length===1):!0}setChildren(e,i){var n;if(!e||(IT(i),!IT(i)))return;let r=((n=e[0])==null?void 0:n.type)==="first"?[...e]:[this.makeFirstAtom(i),...e];this._branches?this._branches[i]=r:this._branches={[i]:r};for(let o of e)o.parent=this,o.parentBranch=i;this.isDirty=!0}makeFirstAtom(e){let i=new n5({type:"first",mode:this.mode});return i.parent=this,i.parentBranch=e,i}addChild(e,i){e.type,this.createBranch(i).push(e),this.isDirty=!0,e.parent=this,e.parentBranch=i}addChildBefore(e,i){i.parentBranch;let n=this.createBranch(i.parentBranch);n.splice(n.indexOf(i),0,e),this.isDirty=!0,e.parent=this,e.parentBranch=i.parentBranch}addChildAfter(e,i){i.parentBranch;let n=this.createBranch(i.parentBranch);n.splice(n.indexOf(i)+1,0,e),this.isDirty=!0,e.parent=this,e.parentBranch=i.parentBranch}addChildren(e,i){let n=this.createBranch(i);for(let r of e)r.parent=this,r.parentBranch=i,n.push(r);this.isDirty=!0}addChildrenAfter(e,i){e.length===0||e[0].type,i.parentBranch;let n=this.createBranch(i.parentBranch);n.splice(n.indexOf(i)+1,0,...e),this.isDirty=!0;for(let r of e)r.parent=this,r.parentBranch=i.parentBranch;return e[e.length-1]}removeBranch(e){let i=this.branch(e);if(IT(e)&&(this._branches[e]=void 0),!i)return[];for(let o of i)o.parent=void 0,o.parentBranch=void 0;i[0].type;let[n,...r]=i;return this.isDirty=!0,r}removeChild(e){if(e.parent,e.type==="first")return;let i=this.branch(e.parentBranch),n=i.indexOf(e);i.splice(n,1),this.isDirty=!0,e.parent=void 0,e.parentBranch=void 0}get siblings(){return this.parent?this.parent.branch(this.parentBranch):[]}get firstSibling(){return this.siblings[0]}get lastSibling(){let{siblings:e}=this;return e[e.length-1]}get isFirstSibling(){return this===this.firstSibling}get isLastSibling(){return this===this.lastSibling}get hasNoSiblings(){return this.siblings.length===1}get leftSibling(){this.parent;let e=this.parent.branch(this.parentBranch);return e[e.indexOf(this)-1]}get rightSibling(){this.parent;let e=this.parent.branch(this.parentBranch);return e[e.indexOf(this)+1]}get hasChildren(){return!!(this._branches&&this.children.length>0)}get firstChild(){return this.hasChildren,this.children[0]}get lastChild(){this.hasChildren;let{children:e}=this;return e[e.length-1]}get children(){if(this._children)return this._children;if(!this._branches)return[];let e=[];for(let i of W6)if(this._branches[i])for(let n of this._branches[i])e.push(...n.children),e.push(n);return this._children=e,e}render(e){if(this.type==="first"&&!e.atomIdsSettings)return null;let i=ap(this.command,this.mode);if(i!=null&&i.render)return i.render(this,e);let n=new $a({parent:e},this.style),r=this.createBox(n,{classes:this.parent?"":"ML__base"});return r?(!this.subsupPlacement&&(this.superscript||this.subscript)&&(r=this.attachSupsub(n,{base:r})),r.wrap(n)):null}attachSupsub(e,i){var n;let r=i.base,o=this.superscript,s=this.subscript;if(!o&&!s)return r;let a=null,l=null,g=(n=i.isCharacterBox)!=null?n:this.isCharacterBox(),u=0;if(o){let m=new $a({parent:e,mathstyle:"superscript"});a=n5.createBox(m,o),g||(u=r.height-e.metrics.supDrop*m.scalingFactor)}let c=0;if(s){let m=new $a({parent:e,mathstyle:"subscript"});l=n5.createBox(m,s),g||(c=r.depth+e.metrics.subDrop*m.scalingFactor)}let d;e.isDisplayStyle?d=e.metrics.sup1:e.isCramped?d=e.metrics.sup3:d=e.metrics.sup2;let I=.5/M6/e.scalingFactor,h=null;if(l&&a){u=Math.max(u,d,a.depth+.25*e.metrics.xHeight),c=Math.max(c,e.metrics.sub2);let m=e.metrics.defaultRuleThickness;if(u-a.depth-(l.height-c)<4*m){c=4*m-(u-a.depth)+l.height;let f=.8*e.metrics.xHeight-(u-a.depth);f>0&&(u+=f,c-=f)}let p=this.type==="extensible-symbol"&&r.italic?-r.italic:0;h=new xh({individualShift:[{box:l,shift:c,marginLeft:p},{box:a,shift:-u}]})}else l&&!a?(c=Math.max(c,e.metrics.sub1,l.height-.8*PR),h=new xh({shift:c,children:[{box:l,marginRight:I,marginLeft:this.isCharacterBox()?-r.italic:0}]})):!l&&a&&(u=Math.max(u,d,a.depth+.25*PR),h=new xh({shift:-u,children:[{box:a,marginRight:I}]}));return new Hn([r,new Hn(h,{caret:this.caret,isSelected:this.isSelected,classes:"ML__msubsup"})],{type:i.type})}attachLimits(e,i){let n=this.superscript?n5.createBox(new $a({parent:e,mathstyle:"superscript"},this.style),this.superscript):null,r=this.subscript?n5.createBox(new $a({parent:e,mathstyle:"subscript"},this.style),this.subscript):null;return!n&&!r?i.base.wrap(e):O_r(e,ui(Xt({},i),{above:n,below:r}))}bind(e,i){if(!i||e.isPhantom||this.value==="​")return i;let n=this.parent;for(;n&&!n.captureSelection;)n=n.parent;return n!=null&&n.captureSelection||(this.id||(this.id=e.makeID()),i.atomID=this.id),i}createBox(e,i){var n,r,o,s;let a=(n=this.value)!=null?n:this.body,l=(r=i?.boxType)!=null?r:ygt(this.type),g=(o=i?.classes)!=null?o:"";this.mode==="text"&&(g+=" ML__text");let u=typeof a=="string"||a===void 0?new Hn(a??null,{type:l,isSelected:this.isSelected,mode:this.mode,maxFontSize:e.scalingFactor,style:ui(Xt({variant:"normal"},this.style),{fontSize:Math.max(1,e.size+e.mathstyle.sizeDelta)}),letterShapeStyle:e.letterShapeStyle,classes:g}):(s=n5.createBox(e,a,{type:l,classes:g}))!=null?s:new Hn(null);return e.isTight&&(u.isTight=!0),(this.mode!=="math"||this.style.variant==="main")&&(u.italic=0),u.right=u.italic,this.bind(e,u),this.caret&&!this.superscript&&!this.subscript&&(u.caret=this.caret),u}isDigit(){var e;return this.type==="mord"&&this.value?/^[\d,\.]$/.test(this.value):this.type==="group"&&((e=this.body)==null?void 0:e.length)===2?this.body[0].type==="first"&&this.body[1].value===",":!1}asDigit(){var e;return this.type==="mord"&&this.value&&/^[\d,\.]$/.test(this.value)?this.value:this.type==="group"&&((e=this.body)==null?void 0:e.length)===2&&this.body[0].type==="first"&&this.body[1].value===","?".":""}};



var aq=class xji extends $i{constructor(e,i,n){super({type:"text",command:e,mode:"text",displayContainsHighlight:!0}),this.value=i,this.verbatimLatex=i,this.applyStyle(n)}static fromJson(e){return new xji(e.command,e.value,e.style)}render(e){let i=this.createBox(e);return this.caret&&(i.caret=this.caret),i}_serialize(e){var i;return(i=this.verbatimLatex)!=null?i:dji("text",this.value.codePointAt(0))}};








var Nji={"&":"\\&","%":"\\%",$:"\\$","''":"^{\\doubleprime}","'''":"^{\\prime\\prime\\prime}","''''":"^{\\prime\\prime\\prime\\prime}",alpha:"\\alpha",delta:"\\delta",Delta:"\\Delta",pi:"\\pi",Pi:"\\Pi",theta:"\\theta",Theta:"\\Theta",ii:{after:"nothing+digit+function+frac+surd+binop+relop+punct+array+openfence+closefence+space+text",value:"\\imaginaryI"},jj:{after:"nothing+digit+function+frac+surd+binop+relop+punct+array+openfence+closefence+space+text",value:"\\imaginaryJ"},ee:{after:"nothing+digit+function+frac+surd+binop+relop+punct+array+openfence+closefence+space+text",value:"\\exponentialE"},nabla:"\\nabla",grad:"\\nabla",del:"\\partial",deg:{after:"digit+space",value:"\\degree"},infty:"\\infty","∞":"\\infty",oo:{after:"nothing+digit+frac+surd+binop+relop+punct+array+openfence+closefence+space",value:"\\infty"},"∑":"\\sum",sum:"\\sum_{#?}^{#?}",int:"\\int_{#?}^{#?}",prod:"\\prod_{#?}^{#?}",sqrt:"\\sqrt{#?}","∆":"\\differentialD","∂":"\\differentialD",sin:"\\sin",cos:"\\cos",tan:"\\tan",arccos:"\\arccos",arcsin:"\\arcsin",arctan:"\\arctan",arctg:"\\operatorname{arctg}",arcsec:"\\operatorname{arcsec}",arccsc:"\\operatorname{arccsc}",arsinh:"\\operatorname{arsinh}",arccosh:"\\operatorname{arccosh}",arcosh:"\\operatorname{arcosh}",artanh:"\\operatorname{artanh}",arctanh:"\\operatorname{arctanh}",arcsech:"\\operatorname{arcsech}",arccsch:"\\operatorname{arccsch}",ch:"\\operatorname{ch}",cosec:"\\operatorname{cosec}",cosh:"\\cosh",cot:"\\cot",cotg:"\\operatorname{cotg}",coth:"\\coth",csc:"\\csc",ctg:"\\operatorname{ctg}",cth:"\\operatorname{cth}",sec:"\\sec",sech:"\\operatorname{sech}",sinh:"\\sinh",sh:"\\operatorname{sh}",tanh:"\\tanh",tg:"\\operatorname{tg}",th:"\\operatorname{th}",arg:"\\arg",lg:"\\lg",lb:"\\operatorname{lb}",log:"\\log_{#?}",ln:"\\ln",exp:"\\exp",lim:"\\lim_{#?\\to#?}",dx:{after:"nothing+digit+function+frac+surd+binop+relop+punct+array+openfence+closefence+space+text",value:"\\differentialD x"},dy:{after:"nothing+digit+function+frac+surd+binop+relop+punct+array+openfence+closefence+space+text",value:"\\differentialD y"},dt:{after:"nothing+digit+function+frac+surd+binop+relop+punct+array+openfence+closefence+space+text",value:"\\differentialD t"},AA:"\\forall",EE:"\\exists","!EE":"\\nexists","&&":"\\land",xin:{after:"nothing+text+relop+punct+openfence+space",value:"x \\in"},sint:{after:"nothing+digit+function+frac+surd+binop+relop+punct+array+openfence+closefence+space+text",value:"\\sin t"},in:{after:"nothing+letter+closefence",value:"\\in"},"!in":"\\notin",NN:"\\mathbb{N}",ZZ:"\\mathbb{Z}",QQ:"\\mathbb{Q}",RR:"\\mathbb{R}",CC:"\\mathbb{C}",xx:"\\times","+-":"\\pm","≠":"\\ne","!=":"\\ne","≥":"\\ge",">=":"\\ge","≤":"\\le","<=":"\\le","<<":"\\ll",">>":"\\gg","~~":"\\approx","≈":"\\approx","?=":"\\questeq","÷":"\\div","¬":"\\neg",":=":"\\coloneq","::":"\\Colon","(:":"\\langle",":)":"\\rangle",beta:"\\beta",chi:"\\chi",epsilon:"\\epsilon",varepsilon:"\\varepsilon",eta:{after:"nothing+digit+function+frac+surd+binop+relop+punct+array+openfence+closefence+space+text",value:"\\eta"},gamma:"\\gamma",Gamma:"\\Gamma",iota:"\\iota",kappa:"\\kappa",lambda:"\\lambda",Lambda:"\\Lambda",mu:{after:"nothing+digit+function+frac+surd+binop+relop+punct+array+openfence+closefence+space+text",value:"\\mu"},nu:{after:"nothing+digit+function+frac+surd+binop+relop+punct+array+openfence+closefence+space+text",value:"\\nu"},µ:"\\mu",phi:{after:"nothing+digit+function+frac+surd+binop+relop+punct+array+openfence+closefence+space+text",value:"\\phi"},Phi:{after:"nothing+digit+function+frac+surd+binop+relop+punct+array+openfence+closefence+space+text",value:"\\Phi"},varphi:"\\varphi",psi:{after:"nothing+digit+function+frac+surd+binop+relop+punct+array+openfence+closefence+space+text",value:"\\psi"},Psi:{after:"nothing+digit+function+frac+surd+binop+relop+punct+array+openfence+closefence+space+text",value:"\\Psi"},rho:{after:"nothing+digit+function+frac+surd+binop+relop+punct+array+openfence+closefence+space+text",value:"\\rho"},sigma:"\\sigma",Sigma:"\\Sigma",tau:{after:"nothing+digit+function+frac+surd+binop+relop+punct+array+openfence+closefence+space+text",value:"\\tau"},vartheta:"\\vartheta",upsilon:"\\upsilon",xi:{after:"nothing+digit+function+frac+surd+binop+relop+punct+array+openfence+closefence+space",value:"\\xi"},Xi:{after:"nothing+digit+function+frac+surd+binop+relop+punct+array+openfence+closefence+space+text",value:"\\Xi"},zeta:"\\zeta",omega:"\\omega",Omega:"\\Omega",Ω:"\\omega",forall:"\\forall",exists:"\\exists","!exists":"\\nexists",":.":"\\therefore",liminf:"\\liminf_{#?}",limsup:"\\limsup_{#?}",argmin:"\\operatorname*{arg~min}_{#?}",argmax:"\\operatorname*{arg~max}_{#?}",det:"\\det",mod:"\\bmod{#?}","(mod":"\\pmod{#?}",max:"\\max",min:"\\min",erf:"\\operatorname{erf}",erfc:"\\operatorname{erfc}",bessel:"\\operatorname{bessel}",mean:"\\operatorname{mean}",median:"\\operatorname{median}",fft:"\\operatorname{fft}",lcm:"\\operatorname{lcm}",gcd:"\\gcd",randomReal:"\\operatorname{randomReal}",randomInteger:"\\operatorname{randomInteger}",Re:"\\operatorname{Re}",Im:"\\operatorname{Im}",mm:{after:"nothing+digit+operator",value:"\\operatorname{mm}"},cm:{after:"nothing+digit+operator",value:"\\operatorname{cm}"},km:{after:"nothing+digit+operator",value:"\\operatorname{km}"},kg:{after:"nothing+digit+operator",value:"\\operatorname{kg}"},ft:{after:"nothing+digit+operator",value:"\\operatorname{ft}"},inch:{after:"nothing+digit+operator",value:"\\operatorname{inch}"},mi:{after:"nothing+digit+operator",value:"\\operatorname{mi}"},"...":"\\ldots","+...":"+\\cdots","-...":"-\\cdots","->...":"\\to\\cdots","-->...":"\\longrightarrow\\cdots","->":"\\to","|->":"\\mapsto","-->":"\\longrightarrow","<--":"\\longleftarrow","=>":"\\Rightarrow","==>":"\\Longrightarrow","<=>":"\\iff","<->":"\\leftrightarrow","(.)":"\\odot","(+)":"\\oplus","(/)":"\\oslash","(*)":"\\otimes","(-)":"\\ominus","||":"\\Vert","*":"\\cdot","**":"\\star","***":"\\ast","//":"\\slash","\\\\":"\\backslash",setminus:"\\backslash","|><":"\\ltimes","><|":"\\rtimes","|><|":"\\bowtie","-:":"\\div",divide:"\\div","@":"\\circ","^^":"\\wedge","^^^":"\\bigwedge",vv:"\\vee",vvv:"\\bigvee",nn:"\\cap",nnn:"\\bigcap",uu:"\\cup",uuu:"\\bigcup","-=":"\\equiv","~=":"\\cong",lt:"<","lt=":"\\leq",gt:">","gt=":"\\geq","-<":"\\prec","-lt":"\\prec","-<=":"\\preceq",">-=":"\\succeq",prop:"\\propto",diamond:"\\diamond",square:"\\square",iff:"\\iff",sub:"\\subset",sup:"\\supset",sube:"\\subseteq",supe:"\\supseteq",uarr:"\\uparrow",darr:"\\downarrow",rarr:"\\rightarrow",rArr:"\\Rightarrow",larr:"\\leftarrow",lArr:"\\Leftarrow",harr:"\\leftrightarrow",hArr:"\\Leftrightarrow",aleph:"\\aleph",and:"\\land",or:"\\lor",not:"\\neg","_|_":"\\bot",TT:"\\top","|--":"\\vdash","|==":"\\models","|__":"\\lfloor","__|":"\\rfloor","|~":"\\lceil","~|":"\\rceil",">->":"\\rightarrowtail","->>":"\\twoheadrightarrow",">->>":"\\twoheadrightarrowtail",times:"\\times",of:"\\circ",infinity:"\\infty",defint:"\\int_{#?}^{#?}",approaches:"\\to",ceil:"\\left\\lceil#?\\right\\rceil",floor:"\\left\\lfloor#?\\right\\rfloor",union:"\\cup",asterisk:"\\ast",frac:"\\frac{#?}{#?}",cbrt:"\\sqrt[3]{#?}",nthroot:"\\sqrt[#?]{#?}"};

var mii={"[":"\\lbrack","]":"\\rbrack","{":"\\lbrace","}":"\\rbrace"};

var Bji=[["\\[","\\]"],["\\(","\\)"],["$$","$$"],["$","$"],["\\begin{math}","\\end{math}"],["\\begin{displaymath}","\\end{displaymath}"],["\\begin{equation}","\\end{equation}"],["\\begin{equation*}","\\end{equation*}"]];

var ojr="$$",sjr="$$",ajr=(t,e,i)=>(Bji.some(n=>e.startsWith(n[0])&&e.endsWith(n[1]))||(e=`${ojr} ${e} ${sjr}`),e),Sji=class r1e{constructor(e){r1e._modes[e]=this}static onPaste(e,i,n){var r;if(!i.contentEditable&&i.userSelect==="none")return i.model.announce("plonk"),!1;if(typeof n=="string"){let s=new DataTransfer;s.setData("text/plain",n),n=s}let o=new ClipboardEvent("paste",{clipboardData:n,cancelable:!0});return(r=i.host)!=null&&r.dispatchEvent(o)?r1e._modes[e].onPaste(i,n):!1}static copyToClipboard(e,i){if(!e.contentEditable&&e.userSelect==="none"){e.model.announce("plonk");return}let n=e.model,r=n.selectionIsCollapsed?[0,n.lastOffset]:nf(n.selection),o=n.getValue(r,i);navigator.clipboard.writeText(o).then(()=>{},()=>e.model.announce("plonk"))}static onCopy(e,i){var n;if(!i.clipboardData)return;if(!e.contentEditable&&e.userSelect==="none"){e.model.announce("plonk");return}let r=e.model,o=r.selectionIsCollapsed?[0,r.lastOffset]:nf(r.selection),s=r.getAtoms(o);if(s.every(a=>a.mode==="text"||!a.mode))i.clipboardData.setData("text/plain",s.filter(a=>a instanceof aq).map(a=>a.value).join(""));else if(s.every(a=>a.mode==="latex"))i.clipboardData.setData("text/plain",r.getAtoms(o,{includeChildren:!0}).map(a=>{var l;return(l=a.value)!=null?l:""}).join(""));else{let a;s.length===1&&s[0].verbatimLatex!==void 0?a=s[0].verbatimLatex:a=r.getValue(o,"latex-expanded"),i.clipboardData.setData("application/x-latex",a);try{i.clipboardData.setData("text/plain",e.options.onExport(e,a,o))}catch{}if(s.length===1){let l=s[0];(l.type==="root"||l.type==="group")&&(s=l.body.filter(g=>g.type!=="first"))}try{i.clipboardData.setData("application/json+mathlive",JSON.stringify(s.map(l=>l.toJson())))}catch{}if((n=window[Symbol.for("io.cortexjs.compute-engine")])!=null&&n.ComputeEngine){let l=globalThis.MathfieldElement.computeEngine;if(l)try{let g=l.jsonSerializationOptions;l.jsonSerializationOptions={metadata:["latex"]};let u=l.parse(r.getValue(o,"latex-unstyled"));l.jsonSerializationOptions=g;let c=JSON.stringify(u.json);c&&i.clipboardData.setData("application/json",c)}catch{}}}i.preventDefault()}static insert(e,i,n={}){var r;let o=n.mode==="auto"?e.mode:(r=n.mode)!=null?r:e.mode;return r1e._modes[o].insert(e,i,n)}onPaste(e,i){return!1}insert(e,i,n){return!1}};Sji._modes={};var Zg=Sji,ljr=[{key:"left",command:"moveToPreviousChar"},{key:"right",command:"moveToNextChar"},{key:"up",command:"moveUp"},{key:"down",command:"moveDown"},{key:"shift+[ArrowLeft]",command:"extendSelectionBackward"},{key:"shift+[ArrowRight]",command:"extendSelectionForward"},{key:"shift+[ArrowUp]",command:"extendSelectionUpward"},{key:"shift+[ArrowDown]",command:"extendSelectionDownward"},{key:"[Backspace]",command:"deleteBackward"},{key:"[Delete]",command:"deleteForward"},{key:"shift+[Backspace]",command:"deleteForward"},{key:"alt+[Backspace]",command:"deletePreviousWord"},{key:"alt+[Delete]",command:"deleteNextWord"},{key:"ctrl+[Backspace]",command:"deleteToGroupStart"},{key:"ctrl+[Delete]",command:"deleteToGroupEnd"},{key:"ctrl+shift+[Backspace]",command:"deleteToGroupEnd"},{key:"alt+[ArrowLeft]",command:"moveToPreviousWord"},{key:"alt+[ArrowRight]",command:"moveToNextWord"},{key:"shift+alt+[ArrowLeft]",command:"extendToPreviousWord"},{key:"shift+alt+[ArrowRight]",command:"extendToNextWord"},{key:"ctrl+[ArrowLeft]",command:"moveToGroupStart"},{key:"ctrl+[ArrowRight]",command:"moveToGroupEnd"},{key:"shift+ctrl+[ArrowLeft]",command:"extendToGroupStart"},{key:"shift+ctrl+[ArrowRight]",command:"extendToGroupEnd"},{key:"[Home]",command:"moveToMathfieldStart"},{key:"cmd+[ArrowLeft]",command:"moveToMathfieldStart"},{key:"shift+[Home]",command:"extendToMathFieldStart"},{key:"shift+cmd+[ArrowLeft]",command:"extendToMathFieldStart"},{key:"[End]",command:"moveToMathfieldEnd"},{key:"cmd+[ArrowRight]",command:"moveToMathfieldEnd"},{key:"shift+[End]",command:"extendToMathFieldEnd"},{key:"shift+cmd+[ArrowRight]",command:"extendToMathFieldEnd"},{key:"[Pageup]",command:"moveToGroupStart"},{key:"[Pagedown]",command:"moveToGroupEnd"},{key:"[Tab]",command:"moveToNextGroup"},{key:"shift+[Tab]",command:"moveToPreviousGroup"},{key:"[Escape]",ifMode:"math",command:["switchMode","latex"]},{key:"[Escape]",ifMode:"text",command:["switchMode","latex"]},{key:"[Escape]",ifMode:"latex",command:["complete","complete",{selectItem:"true"}]},{key:"\\",ifMode:"math",command:["switchMode","latex","","\\"]},{key:"[IntlBackslash]",ifMode:"math",command:["switchMode","latex","","\\"]},{key:"[Tab]",ifMode:"latex",command:["complete","accept-suggestion"]},{key:"[Return]",ifMode:"latex",command:["complete","accept-all"]},{key:"[Enter]",ifMode:"latex",command:["complete","accept-all"]},{key:"shift+[Escape]",ifMode:"latex",command:["complete","reject"]},{key:"[ArrowDown]",ifMode:"latex",command:"nextSuggestion"},{key:"[ArrowUp]",ifMode:"latex",command:"previousSuggestion"},{key:"ctrl+a",ifPlatform:"!macos",command:"selectAll"},{key:"cmd+a",command:"selectAll"},{key:"[Cut]",command:"cutToClipboard"},{key:"[Copy]",command:"copyToClipboard"},{key:"[Paste]",command:"pasteFromClipboard"},{key:"[Clear]",command:"deleteBackward"},{key:"[Undo]",command:"undo"},{key:"[Redo]",command:"redo"},{key:"[EraseEof]",command:"deleteToGroupEnd"},{key:"ctrl+x",ifPlatform:"ios",command:"cutToClipboard"},{key:"cmd+x",ifPlatform:"ios",command:"cutToClipboard"},{key:"ctrl+c",ifPlatform:"ios",command:"copyToClipboard"},{key:"cmd+c",ifPlatform:"ios",command:"copyToClipboard"},{key:"ctrl+v",ifPlatform:"ios",command:"pasteFromClipboard"},{key:"cmd+v",ifPlatform:"ios",command:"pasteFromClipboard"},{key:"ctrl+z",ifPlatform:"!macos",command:"undo"},{key:"cmd+z",command:"undo"},{key:"ctrl+y",ifPlatform:"!macos",command:"redo"},{key:"shift+cmd+y",command:"redo"},{key:"shift+ctrl+z",ifPlatform:"!macos",command:"redo"},{key:"shift+cmd+z",command:"redo"},{key:"ctrl+b",ifPlatform:"macos",command:"moveToPreviousChar"},{key:"ctrl+f",ifPlatform:"macos",command:"moveToNextChar"},{key:"ctrl+p",ifPlatform:"macos",command:"moveUp"},{key:"ctrl+n",ifPlatform:"macos",command:"moveDown"},{key:"ctrl+a",ifPlatform:"macos",command:"moveToMathfieldStart"},{key:"ctrl+e",ifPlatform:"macos",command:"moveToMathfieldEnd"},{key:"shift+ctrl+b",ifPlatform:"macos",command:"extendSelectionBackward"},{key:"shift+ctrl+f",ifPlatform:"macos",command:"extendSelectionForward"},{key:"shift+ctrl+p",ifPlatform:"macos",command:"extendSelectionUpward"},{key:"shift+ctrl+n",ifPlatform:"macos",command:"extendSelectionDownward"},{key:"shift+ctrl+a",ifPlatform:"macos",command:"extendToMathFieldStart"},{key:"shift+ctrl+e",ifPlatform:"macos",command:"extendToMathFieldEnd"},{key:"alt+ctrl+b",ifPlatform:"macos",command:"moveToPreviousWord"},{key:"alt+ctrl+f",ifPlatform:"macos",command:"moveToNextWord"},{key:"shift+alt+ctrl+b",ifPlatform:"macos",command:"extendToPreviousWord"},{key:"shift+alt+ctrl+f",ifPlatform:"macos",command:"extendToNextWord"},{key:"ctrl+h",ifPlatform:"macos",command:"deleteBackward"},{key:"ctrl+d",ifPlatform:"macos",command:"deleteForward"},{key:"ctrl+l",ifPlatform:"macos",command:"scrollIntoView"},{key:"ctrl+[Digit2]",ifMode:"math",command:["insert","\\sqrt{#0}"]},{key:"ctrl+[Digit5]",ifMode:"math",command:"moveToOpposite"},{key:"ctrl+[Digit6]",ifMode:"math",command:"moveToSuperscript"},{key:"ctrl+[Return]",ifMode:"math",command:"addRowAfter"},{key:"ctrl+[Enter]",ifMode:"math",command:"addRowAfter"},{key:"cmd+[Return]",ifMode:"math",command:"addRowAfter"},{key:"cmd+[Enter]",ifMode:"math",command:"addRowAfter"},{key:"alt+p",ifMode:"math",command:["insert","\\pi"]},{key:"alt+v",ifMode:"math",command:["insert","\\sqrt{#0}"]},{key:"alt+shift+v",ifMode:"math",command:["insert","\\sqrt[#0]{#1}"]},{key:"alt+o",ifMode:"math",command:["insert","\\emptyset"]},{key:"alt+d",ifMode:"math",command:["insert","\\differentialD"]},{key:"shift+alt+o",ifMode:"math",command:["insert","\\varnothing"]},{key:"shift+alt+d",ifMode:"math",command:["insert","\\partial"]},{key:"alt+[Backslash]",ifMode:"math",command:["insert","\\backslash"]},{key:"[NumpadDivide]",ifMode:"math",command:["insert","\\frac{#@}{#?}"]},{key:"alt+[NumpadDivide]",ifMode:"math",command:["insert","\\frac{#?}{#@}"]},{key:"shift+alt+k",command:"toggleKeystrokeCaption"},{key:"alt+[Space]",command:"toggleContextMenu"},{key:"alt+shift+[Space]",command:"toggleVirtualKeyboard"},{key:"alt+ctrl+[ArrowUp]",command:["speak","all",{withHighlighting:!1}]},{key:"alt+ctrl+[ArrowDown]",command:["speak","selection",{withHighlighting:!1}]},{key:"shift+[Quote]",ifLayout:["apple.en-intl","windows.en-intl","linux.en"],ifMode:"math",command:["switchMode","text","",""]},{key:"shift+[Quote]",ifLayout:["apple.en-intl","windows.en-intl","linux.en"],ifMode:"text",command:["switchMode","math","",""]},{key:"shift+alt+[KeyT]",ifMode:"math",command:["switchMode","text"]},{key:"shift+alt+[KeyT]",ifMode:"text",command:["switchMode","math"]},{key:"/",ifMode:"math",command:["insert","\\frac{#@}{#?}"]},{key:"alt+/",ifLayout:["apple.en-intl","windows.en-intl","linux.en"],ifMode:"math",command:["insert","/"]},{key:"alt+shift+/",ifLayout:["apple.en-intl","windows.en-intl","linux.en"],ifMode:"math",command:["insert","/"]},{key:"alt+[BracketLeft]",ifLayout:["apple.en-intl","windows.en-intl","linux.en"],ifMode:"math",command:["insert","\\left\\lbrack #0 \\right\\rbrack"]},{key:"ctrl+[Minus]",ifLayout:["apple.en-intl","windows.en-intl","linux.en"],ifMode:"math",command:"moveToSubscript"},{key:"shift+alt+[BracketLeft]",ifLayout:["apple.en-intl","windows.en-intl","linux.en"],ifMode:"math",command:["insert","\\left\\lbrace #0 \\right\\rbrace"]},{key:"ctrl+;",ifLayout:["apple.en-intl","windows.en-intl","linux.en"],ifMode:"math",command:"addRowAfter"},{key:"cmd+;",ifLayout:["apple.en-intl","windows.en-intl","linux.en"],ifMode:"math",command:"addRowAfter"},{key:"shift+ctrl+;",ifLayout:["apple.en-intl","windows.en-intl","linux.en"],ifMode:"math",command:"addRowBefore"},{key:"shift+cmd+;",ifLayout:["apple.en-intl","windows.en-intl","linux.en"],ifMode:"math",command:"addRowBefore"},{key:"alt+[Tab]",ifMode:"math",command:"addColumnAfter"},{key:"shift+alt+[Tab]",ifMode:"math",command:"addColumnBefore"},{key:"alt+[Enter]",ifMode:"math",command:"addRowAfter"},{key:"shift+alt+[Enter]",ifMode:"math",command:"addRowBefore"},{key:"alt+[Return]",ifMode:"math",command:"addRowAfter"},{key:"shift+alt+[Return]",ifMode:"math",command:"addRowBefore"},{key:"shift+[Backspace]",ifMode:"math",command:"removeColumn"},{key:"shift+[Delete]",ifMode:"math",command:"removeRow"},{key:"shift+alt+[Backspace]",ifMode:"math",command:"removeRow"},{key:"alt+[Digit5]",ifLayout:["apple.en-intl","windows.en-intl","linux.en"],ifMode:"math",command:["insert","$\\infty"]},{key:"alt+[Digit9]",ifLayout:["apple.en-intl","windows.en-intl","linux.en"],ifMode:"math",command:["insert","("]},{key:"alt+[Digit0]",ifLayout:["apple.en-intl","windows.en-intl","linux.en"],ifMode:"math",command:["insert",")"]},{key:"alt+|",ifLayout:["apple.en-intl","windows.en-intl","linux.en"],ifMode:"math",command:["insert","|"]},{key:"shift+[Backquote]",ifLayout:["apple.en-intl","windows.en-intl","linux.en"],ifMode:"math",command:["insert","\\~"]},{key:"[Backquote]",ifLayout:["windows.french","linux.french"],ifMode:"math",command:["insert","^2"]},{key:"[Backquote]",ifLayout:["windows.german","linux.german"],ifMode:"math",command:["insert","^"]},{key:"[IntlBackslash]",ifLayout:["apple.german"],ifMode:"math",command:["insert","^"]}],gjr={"\\sqrt":["alt+v","ctrl+[Digit2]"],"\\pi":"alt+p","\\infty":"alt+[Digit5]","\\differentialD":"alt+d","\\partial":"shift+alt+d","\\frac":"Slash","\\emptyset":"alt+o","\\varnothing":"shift+alt+o","\\~":"~"};













var mjr=`@keyframes ML__caret-blink {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0;
  }
}
:host {
  display: block;
}
.ML__container {
  display: inline-flex;
  flex-flow: row;
  justify-content: space-between;
  align-items: flex-end;
  min-height: 39px;
  /* Need some room for the virtual keyboard toggle */
  width: 100%;
  padding: 4px;
  box-sizing: border-box;
  /* This attribute is necessary to work around a Firefox issue where
  where clicking multiple times on the border leads to a focused mathfield that cannot be edited until focus is lost and regained (also fixes the multiple cursor issue on firefox that can occur with the same sequence of events).
  */
  pointer-events: auto;
  /* Prevent the browser from trying to interpret touch gestures in the field */
  /* "Disabling double-tap to zoom removes the need for browsers to
        delay the generation of click events when the user taps the screen." */
  touch-action: none;
  --_caret-color: var(--caret-color, hsl(var(--_hue), 40%, 49%));
  --_selection-color: var(--selection-color, #000);
  --_selection-background-color: var(--selection-background-color, hsl(var(--_hue), 70%, 85%));
  --_text-highlight-background-color: var(--highlight-text, hsla(var(--_hue), 40%, 50%, 0.1));
  --_contains-highlight-background-color: var(--contains-highlight-background-color, hsl(var(--_hue), 40%, 95%));
  --_smart-fence-color: var(--smart-fence-color, currentColor);
  --_smart-fence-opacity: var(--smart-fence-opacity, 0.5);
  --_contains-highlight-color: var(--contains-highlight-color, var(--_caret-color));
  --_latex-color: var(--latex-color, hsl(var(--_hue), 80%, 40%));
  --_correct-color: var(--correct-color, #10a000);
  --_incorrect-color: var(--incorrect-color, #a01b00);
  --_composition-background-color: var(--composition-background-color, #fff1c2);
  --_composition-text-color: var(--composition-text-color, black);
  --_composition-underline-color: var(--composition-underline-color, transparent);
  --_tooltip-border: var(--tooltip-border, 1px solid transparent);
  --_tooltip-border-radius: var(--tooltip-border-radius, 8px);
  --_tooltip-background-color: var(--tooltip-background-color, #616161);
  --_tooltip-color: var(--tooltip-color, #fff);
  --_tooltip-box-shadow: var(--tooltip-box-shadow, 0 2px 2px 0 rgba(0, 0, 0, 0.14), 0 1px 5px 0 rgba(0, 0, 0, 0.12), 0 3px 1px -2px rgba(0, 0, 0, 0.2));
}
@media (prefers-color-scheme: dark) {
  .ML__container {
    --_contains-highlight-color: var(--contains-highlight-color, hsl(var(--_hue), 85%, 75%));
    --_caret-color: var(--caret-color, hsl(var(--_hue), 65%, 55%));
    --_selection-color: var(--selection-color, #fff);
    --_selection-background-color: var(--selection-background-color, hsl(var(--_hue), 65%, 55%));
    --_text-highlight-background-color: var(--text-highlight-background-color, hsla(var(--_hue), 40%, 50%, 0.6));
    --_contains-highlight-background-color: var(--contains-highlight-background-color, hsl(var(--_hue), 5%, 34%));
    --_latex-color: var(--primary, hsl(var(--_hue), 40%, 50%));
    --_composition-background-color: #69571c;
    --_composition-text-color: white;
    --_placeholder-color: hsl(var(--_hue), 60%, 69%);
    --_smart-fence-color: var(--smart-fence-color, #fff);
    --_smart-fence-opacity: var(--smart-fence-opacity, 0.7);
  }
}
@media (forced-colors: active) {
  .ML__container {
    --_caret-color: white;
    --_selection-color: white;
    --_smart-fence-color: white;
    --_latex-color: white;
    --_correct-color: white;
    --_incorrect-color: white;
    --_composition-text-color: white;
  }
}
@media (hover: none) and (pointer: coarse) {
  :host(:not(:focus)) .ML__container {
    pointer-events: none;
  }
}
/* This is the actual field content (formula) */
.ML__content {
  display: flex;
  align-items: center;
  align-self: center;
  position: relative;
  overflow: hidden;
  padding: 2px 3px 2px 1px;
  width: 100%;
  /* Encourage the browser to use the GPU to render the field.
     Weirdly, this is required for prompts to be rendered correctly. 
   */
  isolation: isolate;
  text-shadow: var(--text-shadow);
}
.ML__content .ML__latex {
  text-shadow: var(--text-shadow);
}
.ML__content .ML__sqrt-line {
  box-shadow: var(--text-shadow);
}
.ML__content .ML__frac-line {
  box-shadow: var(--text-shadow);
}
/* Container for the virtual keyboard toggle and menu toggle buttons */
.ML__toggles {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 0;
  align-self: flex-start;
}
/* Vertical layout modifier */
.ML__toggles--vertical {
  flex-direction: column;
  align-items: center;
  gap: 4px;
}
.ML__toggles--vertical .ML__virtual-keyboard-toggle,
.ML__toggles--vertical .ML__menu-toggle {
  margin-right: 0;
}
.ML__virtual-keyboard-toggle,
.ML__menu-toggle {
  box-sizing: border-box;
  display: flex;
  align-self: center;
  align-items: center;
  flex-shrink: 0;
  flex-direction: column;
  justify-content: center;
  width: 34px;
  height: 34px;
  padding: 0;
  margin-right: 4px;
  cursor: pointer;
  /* Avoid some weird blinking with :hover */
  border-radius: 8px;
  border: 1px solid transparent;
  transition: background 0.2s cubic-bezier(0.64, 0.09, 0.08, 1);
  color: hsl(var(--_hue), 40%, 50%);
  fill: currentColor;
  background: transparent;
}
.ML__virtual-keyboard-toggle:hover,
.ML__menu-toggle:hover {
  background: hsla(0, 0%, 70%, 0.3);
  color: #333;
  fill: currentColor;
}
.ML__virtual-keyboard-toggle > span,
.ML__menu-toggle > span {
  display: flex;
  align-self: center;
  align-items: center;
}
@media (pointer: coarse) {
  .ML__virtual-keyboard-toggle,
  .ML__menu-toggle {
    min-width: 60px;
    min-height: 60px;
  }
}
/* The invisible element used to capture keyboard events. We're just trying
 really hard to make sure it doesn't show. */
.ML__keyboard-sink {
  display: inline-block;
  resize: none;
  outline: none;
  border: none;
  pointer-events: none;
  /* Need these for Microsoft Edge */
  position: fixed;
  clip: rect(0 0 0 0);
  /* Need this to prevent iOS Safari from auto-zooming */
  font-size: 1em;
  font-family: KaTeX_Main;
  line-height: 0.5;
  /* On Chromium, if this is 0, no keyboard events are received */
  /* Preferred over clip */
  clip-path: inset(50%);
}
[part='placeholder'] {
  color: var(--neutral-400);
}
.ML__composition {
  background: var(--_composition-background-color);
  color: var(--_composition-text-color);
  text-decoration: underline var(--_composition-underline-color);
}
.ML__caret {
  display: inline-block;
}
.ML__caret::after {
  content: '';
  visibility: hidden;
  width: 0;
  display: inline-block;
  height: 0.76em;
  --_caret-width: clamp(2px, 0.08em, 10px);
  border: none;
  border-radius: calc(var(--_caret-width) / 2);
  border-right: var(--_caret-width) solid var(--_caret-color);
  margin-right: calc(-1 * var(--_caret-width));
  position: relative;
  left: -0.045em;
  bottom: -0.05em;
  animation: ML__caret-blink 1.05s step-end forwards infinite;
}
.ML__text-caret::after {
  content: '';
  visibility: hidden;
  width: 0;
  display: inline-block;
  height: 0.76em;
  --_caret-width: clamp(2px, 0.08em, 10px);
  border: none;
  border-radius: calc(var(--_caret-width) / 2);
  border-right: var(--_caret-width) solid var(--_caret-color);
  margin-right: calc(-1 * var(--_caret-width));
  position: relative;
  left: -0.045em;
  bottom: -0.05em;
  animation: ML__caret-blink 1.05s step-end forwards infinite;
}
.ML__latex-caret::after {
  content: '';
  visibility: hidden;
  --_caret-width: clamp(2px, 0.08em, 10px);
  border: none;
  border-radius: calc(var(--_caret-width) / 2);
  border-right: var(--_caret-width) solid var(--_latex-color);
  margin-right: calc(-1 * var(--_caret-width));
  position: relative;
  left: -0.019em;
  animation: ML__caret-blink 1.05s step-end forwards infinite;
}
.ML__focused .ML__latex-caret::after,
.ML__focused .ML__text-caret::after,
.ML__focused .ML__caret::after {
  visibility: visible;
}
.ML__focused .ML__text {
  background: var(--_text-highlight-background-color);
}
/* When using smartFence, the anticipated closing fence is displayed
with this style */
.ML__smart-fence__close {
  opacity: var(--_smart-fence-opacity);
  color: var(--_smart-fence-color);
}
.ML__focused .ML__selected,
.ML__focused .ML__selected .ML__contains-caret,
.ML__focused .ML__selected .ML__smart-fence__close,
.ML__focused .ML__selected .ML__placeholder {
  color: var(--_selection-color);
  opacity: 1;
}
.ML__empty-line-anchor::after {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 8px;
  height: 20px;
  border-radius: 2px;
  background: transparent;
  opacity: 0;
  pointer-events: none;
}
.ML__focused .ML__empty-line-anchor.ML__selected::after {
  background: var(--_selection-background-color);
  opacity: 1;
}
.ML__selection {
  box-sizing: border-box;
  background: transparent;
}
:host(:focus) .ML__selection {
  background: var(--_selection-background-color) !important;
}
.ML__contains-caret.ML__close,
.ML__contains-caret.ML__open,
.ML__contains-caret > .ML__close,
.ML__contains-caret > .ML__open,
.ML__contains-caret .ML__sqrt-sign,
.ML__contains-caret .ML__sqrt-line {
  color: var(--_contains-highlight-color);
}
.ML__contains-highlight {
  box-sizing: border-box;
  background: transparent;
}
.ML__focused .ML__contains-highlight {
  background: var(--_contains-highlight-background-color);
}
.ML__raw-latex {
  font-family: 'Berkeley Mono', 'IBM Plex Mono', 'Source Code Pro', Consolas, 'Roboto Mono', Menlo, 'Bitstream Vera Sans Mono', 'DejaVu Sans Mono', Monaco, Courier, monospace;
  font-weight: 400;
  font-size: 0.8em;
  letter-spacing: -0.05em;
  color: var(--_latex-color);
}
.ML__suggestion {
  color: var(--neutral-500);
}
.ML__virtual-keyboard-toggle.is-visible.is-pressed:hover {
  background: hsl(var(--_hue), 25%, 35%);
  color: #fafafa;
  fill: currentColor;
}
.ML__virtual-keyboard-toggle.is-pressed,
.ML__virtual-keyboard-toggle.is-active:hover,
.ML__virtual-keyboard-toggle.is-active {
  background: hsl(var(--_hue), 25%, 35%);
  color: #fafafa;
  fill: currentColor;
}
/* Add an attribute 'data-tooltip' to automatically show a
   tooltip over a element on hover.
*/
[data-tooltip] {
  position: relative;
}
[data-tooltip]::after {
  content: attr(data-tooltip);
  position: absolute;
  display: block;
  z-index: 2;
  pointer-events: none;
  right: auto;
  top: calc(-100% - 4px);
  width: max-content;
  max-width: 200px;
  padding: 8px 8px;
  border-radius: 4px;
  background: #616161;
  color: #fff;
  box-shadow: 0 2px 2px 0 rgba(0, 0, 0, 0.14), 0 1px 5px 0 rgba(0, 0, 0, 0.12), 0 3px 1px -2px rgba(0, 0, 0, 0.2);
  text-align: center;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
  font-style: normal;
  font-weight: 400;
  font-size: 13px;
  /* Phone */
  opacity: 0;
  transform: scale(0.5);
}
@media only screen and (max-width: 767px) {
  [data-tooltip]::after {
    padding: 8px 16px;
    font-size: 16px;
  }
}
menu [data-tooltip]::after {
  left: 100%;
  top: 0%;
}
menu .ML__base {
  cursor: default;
}
/** Don't display if we're tracking, i.e. have the pointer down */
.tracking [data-tooltip]:hover::after {
  /* Use visibility, not display. Display will remove the after from the DOM, and the override below will not work */
  visibility: hidden;
}
/** But do display if tracking and inside a menu */
.tracking menu li[data-tooltip]:hover::after,
[data-tooltip]:hover::after {
  visibility: visible;
  opacity: 1;
  transform: scale(1);
  transition-property: opacity, scale;
  transition-duration: 0.15s;
  transition-delay: 1s;
  transition-timing-function: cubic-bezier(0.4, 0, 1, 1);
}
.ML__prompt {
  border-radius: 2px;
}
.ML__editablePromptBox {
  outline: 1px solid #acacac;
  border-radius: 2px;
  z-index: -1;
}
.ML__focused .ML__focusedPromptBox {
  outline: highlight auto 1px;
}
.ML__lockedPromptBox {
  background-color: rgba(142, 142, 141, 0.4);
  z-index: -1;
}
.ML__correctPromptBox {
  outline: 1px solid var(--_correct-color);
  box-shadow: 0 0 5px var(--_correct-color);
}
.ML__incorrectPromptBox {
  outline: 1px solid var(--_incorrect-color);
  box-shadow: 0 0 5px var(--_incorrect-color);
}
.variant-submenu {
  display: flex;
  flex-direction: column;
  padding: 8px;
}
.variant-submenu [part='menu-item'].ML__xl {
  font-size: 2rem;
  text-align: center;
  margin: 0;
}
.ML__center-menu .label {
  text-align: center;
}
.insert-matrix-submenu {
  /* Grid doesn't work on Safari */
  --_menu-item-size: 25px;
  width: calc(5 * var(--_menu-item-size));
  display: flex;
  flex-wrap: wrap;
  padding: 8px;
  align-content: center;
  justify-content: center;
}
.insert-matrix-submenu [part='menu-item'] {
  width: var(--_menu-item-size);
  height: var(--_menu-item-size);
  font-size: 21px;
  border: none;
  border-radius: 0;
  line-height: 21px;
  text-align: center;
  padding: 0;
  margin: 0;
}
.border-submenu [part='menu-item'] {
  font-size: 2rem;
  line-height: 1.2;
  text-align: center;
}
.swatches-submenu {
  --_swatch-size: 2rem;
  --_columns: 4;
  display: flex;
  flex-flow: wrap;
  padding: 8px;
  max-width: calc(var(--_columns) * (var(--_swatch-size) + 18px) + 16px);
  box-sizing: border-box;
}
.menu-swatch {
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: fit-content;
  height: fit-content;
  margin: 2px;
  padding: 0;
  background: var(--neutral-200);
}
.menu-swatch > .label {
  padding: 0;
  margin: 0;
  line-height: 0;
}
.menu-swatch > .label > span {
  display: inline-block;
  margin: 6px;
  min-width: var(--_swatch-size);
  min-height: var(--_swatch-size);
  border-radius: 50%;
}
.menu-swatch.active {
  background: var(--neutral-100);
  z-index: 1;
  scale: 1.4;
}
.menu-swatch.active > .label > span {
  border-radius: 2px;
}
.menu-swatch .ui-checkmark,
.menu-swatch .ui-mixedmark {
  position: absolute;
  margin: 0;
  padding: 0;
  color: white;
}
.menu-swatch.dark-contrast .ui-checkmark,
.menu-swatch.dark-contrast .ui-mixedmark {
  color: #000;
}
.ML__insert-template {
  font-size: 1em;
}
.ML__insert-label {
  opacity: 0.5;
  margin-left: 2ex;
}
`,pjr=`.ML__container {
  min-height: auto !important;
  --_hue: var(--hue, 212);
  --_placeholder-color: var(--placeholder-color, hsl(var(--_hue), 40%, 49%));
  --_placeholder-opacity: var(--placeholder-opacity, 0.4);
  --_text-font-family: var(--text-font-family, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif);
}
.ML__sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}
.ML__is-inline {
  display: inline-block;
}
.ML__base {
  visibility: inherit;
  display: inline-block;
  position: relative;
  cursor: text;
  padding: 0;
  margin: 0;
  box-sizing: content-box;
  border: 0;
  outline: 0;
  vertical-align: baseline;
  font-weight: inherit;
  font-family: inherit;
  font-style: inherit;
  text-decoration: none;
  width: min-content;
}
.ML__strut,
.ML__strut--bottom {
  display: inline-block;
  min-height: 0.5em;
}
.ML__small-delim {
  font-family: KaTeX_Main;
}
/* Text mode */
.ML__text {
  font-family: var(--_text-font-family);
  white-space: pre;
}
/* Use cmr for 'math upright' */
.ML__cmr {
  font-family: KaTeX_Main;
  font-style: normal;
}
.ML__mathit {
  font-family: KaTeX_Math;
  /* The KaTeX_Math font is italic by default, so the font-style below is only 
     useful when a fallback font is used
  */
  font-style: italic;
}
.ML__mathbf {
  font-family: KaTeX_Main;
  font-weight: bold;
}
/* Lowercase greek symbols should stick to math font when \\mathbf is applied 
   to match TeX idiosyncratic behavior */
.lcGreek.ML__mathbf {
  font-family: KaTeX_Math;
}
.ML__mathbfit {
  font-family: KaTeX_Math;
  font-weight: bold;
  font-style: italic;
}
.ML__ams {
  font-family: KaTeX_AMS;
}
/* Blackboard */
.ML__bb {
  font-family: KaTeX_AMS;
}
.ML__cal {
  font-family: KaTeX_Caligraphic;
}
.ML__frak {
  font-family: KaTeX_Fraktur;
}
.ML__tt {
  font-family: KaTeX_Typewriter;
}
.ML__script {
  font-family: KaTeX_Script;
}
.ML__sans {
  font-family: KaTeX_SansSerif;
}
.ML__series_ul {
  font-weight: 100;
}
.ML__series_el {
  font-weight: 100;
}
.ML__series_l {
  font-weight: 200;
}
.ML__series_sl {
  font-weight: 300;
}
.ML__series_sb {
  font-weight: 500;
}
.ML__bold {
  font-weight: 700;
}
.ML__series_eb {
  font-weight: 800;
}
.ML__series_ub {
  font-weight: 900;
}
.ML__series_uc {
  font-stretch: ultra-condensed;
}
.ML__series_ec {
  font-stretch: extra-condensed;
}
.ML__series_c {
  font-stretch: condensed;
}
.ML__series_sc {
  font-stretch: semi-condensed;
}
.ML__series_sx {
  font-stretch: semi-expanded;
}
.ML__series_x {
  font-stretch: expanded;
}
.ML__series_ex {
  font-stretch: extra-expanded;
}
.ML__series_ux {
  font-stretch: ultra-expanded;
}
.ML__it {
  font-style: italic;
}
.ML__shape_ol {
  -webkit-text-stroke: 1px black;
  text-stroke: 1px black;
  color: transparent;
}
.ML__shape_sc {
  font-variant: small-caps;
}
.ML__shape_sl {
  font-style: oblique;
}
/* First level emphasis */
.ML__emph {
  color: #bc2612;
}
/* Second level emphasis */
.ML__emph .ML__emph {
  color: #0c7f99;
}
.ML__highlight {
  color: #007cb2;
  background: #edd1b0;
}
.ML__center {
  text-align: center;
}
.ML__left {
  text-align: left;
}
.ML__right {
  text-align: right;
}
.ML__label_padding {
  padding: 0 0.5em;
}
.ML__frac-line {
  width: 100%;
  min-height: 1px;
}
.ML__frac-line:after {
  content: '';
  display: block;
  /* A custom bar thickness, for example from \`\\genfrac\`, sets the
       \`--frac-line-thickness\` variable on the element. The bar then fills
       the element, so \`--frac-line-margin\` is set to 0. */
  margin-top: var(--frac-line-margin, max(-1px, -0.04em));
  min-height: var(--frac-line-thickness, max(1px, 0.04em));
  /* Ensure the line is visible when printing even if "turn off background images" is on*/
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
  /* There's a bug since Chrome 62 where 
      sub-pixel border lines don't draw at some zoom 
      levels (110%, 90%). 
      Setting the min-height used to work around it, but that workaround
      broke in Chrome 84 or so.
      Setting the background (and the min-height) seems to work for now.
      */
  background: currentColor;
  box-sizing: content-box;
  /* Vuetify sets the box-sizing to inherit 
            causes the fraction line to not draw at all sizes (see #26) */
  /* On some versions of Firefox on Windows, the line fails to 
            draw at some zoom levels, but setting the transform triggers
            the hardware accelerated path, which works */
  transform: translate(0, 0);
  forced-color-adjust: preserve-parent-color;
}
@media (forced-colors: active) {
  .ML__frac-line {
    min-height: 0px;
  }
}
.ML__sqrt {
  display: inline-block;
}
.ML__sqrt-sign {
  display: inline-block;
  position: relative;
}
.ML__sqrt-line {
  display: inline-block;
  height: max(1px, 0.04em);
  width: 100%;
}
.ML__sqrt-line:before {
  content: '';
  display: block;
  margin-top: min(-1px, -0.04em);
  min-height: max(1px, 0.04em);
  /* Ensure the line is visible when printing even if "turn off background images" is on*/
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
  background: currentColor;
  /* On some versions of Firefox on Windows, the line fails to 
            draw at some zoom levels, but setting the transform triggers
            the hardware accelerated path, which works */
  transform: translate(0, 0);
  forced-color-adjust: preserve-parent-color;
}
@media (forced-colors: active) {
  .ML__sqrt-line:after {
    background: white !important;
  }
}
.ML__sqrt-line:after {
  border-bottom-width: 1px;
  content: ' ';
  display: block;
  margin-top: -0.1em;
}
.ML__sqrt-index {
  margin-left: 0.27777778em;
  margin-right: -0.55555556em;
}
.ML__delim-size1 {
  font-family: KaTeX_Size1;
}
.ML__delim-size2 {
  font-family: KaTeX_Size2;
}
.ML__delim-size3 {
  font-family: KaTeX_Size3;
}
.ML__delim-size4 {
  font-family: KaTeX_Size4;
}
.ML__delim-mult .delim-size1 > span {
  font-family: KaTeX_Size1;
}
.ML__delim-mult .delim-size4 > span {
  font-family: KaTeX_Size4;
}
.ML__accent-body {
  font-family: KaTeX_Main;
}
.ML__accent-combining-char {
  position: relative;
  left: 0.24em;
}
/** The markup for a LaTeX formula, either in an editable mathfield or 
    in a static display.
*/
.ML__latex {
  display: inline-block;
  direction: ltr;
  text-align: left;
  text-indent: 0;
  text-rendering: auto;
  font-family: inherit;
  font-style: normal;
  font-size-adjust: none;
  font-stretch: normal;
  font-variant-caps: normal;
  letter-spacing: normal;
  line-height: 1.2;
  word-wrap: normal;
  word-spacing: normal;
  white-space: nowrap;
  text-shadow: none;
  -webkit-user-select: none;
  user-select: none;
  width: min-content;
  forced-color-adjust: preserve-parent-color;
}
.ML__latex .style-wrap {
  position: relative;
}
.ML__latex .ML__mfrac {
  display: inline-block;
}
.ML__latex .ML__left-right {
  display: inline-block;
}
.ML__latex .ML__vlist-t {
  display: inline-table;
  table-layout: fixed;
  border-collapse: collapse;
}
.ML__latex .ML__vlist-r {
  display: table-row;
}
.ML__latex .ML__vlist {
  display: table-cell;
  vertical-align: bottom;
  position: relative;
}
.ML__latex .ML__vlist > span {
  display: block;
  height: 0;
  position: relative;
}
.ML__latex .ML__vlist > span > span {
  display: inline-block;
}
.ML__latex .ML__vlist > span > .ML__pstrut {
  overflow: hidden;
  width: 0;
}
.ML__latex .ML__vlist-t2 {
  margin-right: -2px;
}
.ML__latex .ML__vlist-s {
  display: table-cell;
  vertical-align: bottom;
  font-size: 1px;
  width: 2px;
  min-width: 2px;
}
.ML__latex .ML__msubsup {
  text-align: left;
}
.ML__latex .ML__negativethinspace {
  display: inline-block;
  margin-left: -0.16667em;
  height: 0.71em;
}
.ML__latex .ML__thinspace {
  display: inline-block;
  width: 0.16667em;
  height: 0.71em;
}
.ML__latex .ML__mediumspace {
  display: inline-block;
  width: 0.22222em;
  height: 0.71em;
}
.ML__latex .ML__thickspace {
  display: inline-block;
  width: 0.27778em;
  height: 0.71em;
}
.ML__latex .ML__enspace {
  display: inline-block;
  width: 0.5em;
  height: 0.71em;
}
.ML__latex .ML__quad {
  display: inline-block;
  width: 1em;
  height: 0.71em;
}
.ML__latex .ML__qquad {
  display: inline-block;
  width: 2em;
  height: 0.71em;
}
.ML__latex .ML__llap,
.ML__latex .ML__rlap {
  width: 0;
  position: relative;
  display: inline-block;
}
.ML__latex .ML__llap > .ML__inner,
.ML__latex .ML__rlap > .ML__inner {
  position: absolute;
}
.ML__latex .ML__llap > .ML__fix,
.ML__latex .ML__rlap > .ML__fix {
  display: inline-block;
}
.ML__latex .ML__llap > .ML__inner {
  right: 0;
}
.ML__latex .ML__rlap > .ML__inner {
  left: 0;
}
.ML__latex .ML__rule {
  display: inline-block;
  border: solid 0;
  position: relative;
  box-sizing: border-box;
}
.ML__latex .overline .overline-line,
.ML__latex .underline .underline-line {
  width: 100%;
}
.ML__latex .overline .overline-line:before,
.ML__latex .underline .underline-line:before {
  content: '';
  border-bottom-style: solid;
  border-bottom-width: max(1px, 0.04em);
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
  display: block;
}
.ML__latex .overline .overline-line:after,
.ML__latex .underline .underline-line:after {
  border-bottom-style: solid;
  border-bottom-width: max(1px, 0.04em);
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
  content: '';
  display: block;
  margin-top: -1px;
}
.ML__latex .ML__stretchy {
  display: block;
  position: absolute;
  width: 100%;
  left: 0;
  overflow: hidden;
}
.ML__latex .ML__stretchy:before,
.ML__latex .ML__stretchy:after {
  content: '';
}
.ML__latex .ML__stretchy svg {
  display: block;
  position: absolute;
  width: 100%;
  height: inherit;
  fill: currentColor;
  stroke: currentColor;
  fill-rule: nonzero;
  fill-opacity: 1;
  stroke-width: 1;
  stroke-linecap: butt;
  stroke-linejoin: miter;
  stroke-miterlimit: 4;
  stroke-dasharray: none;
  stroke-dashoffset: 0;
  stroke-opacity: 1;
}
.ML__latex .slice-1-of-2 {
  display: inline-flex;
  position: absolute;
  left: 0;
  width: 50.2%;
  overflow: hidden;
}
.ML__latex .slice-2-of-2 {
  display: inline-flex;
  position: absolute;
  right: 0;
  width: 50.2%;
  overflow: hidden;
}
.ML__latex .slice-1-of-3 {
  display: inline-flex;
  position: absolute;
  left: 0;
  width: 25.1%;
  overflow: hidden;
}
.ML__latex .slice-2-of-3 {
  display: inline-flex;
  position: absolute;
  left: 25%;
  width: 50%;
  overflow: hidden;
}
.ML__latex .slice-3-of-3 {
  display: inline-flex;
  position: absolute;
  right: 0;
  width: 25.1%;
  overflow: hidden;
}
.ML__latex .slice-1-of-1 {
  display: inline-flex;
  position: absolute;
  width: 100%;
  left: 0;
  overflow: hidden;
}
.ML__latex .ML__nulldelimiter {
  display: inline-block;
}
.ML__latex .ML__op-group {
  display: inline-block;
}
.ML__latex .ML__op-symbol {
  position: relative;
}
.ML__latex .ML__op-symbol.ML__small-op {
  font-family: KaTeX_Size1;
}
.ML__latex .ML__op-symbol.ML__large-op {
  font-family: KaTeX_Size2;
}
.ML__latex:has(.ML__center_environment),
.ML__latex:has(.ML__multiline_environment),
.ML__latex:has(.ML__align_environment),
.ML__latex:has(.ML__eqnarray_environment),
.ML__latex:has(.ML__gather_environment) {
  width: 100%;
}
.ML__latex .ML__multiline_environment {
  display: inline-flex;
  width: 100%;
}
.ML__latex .ML__center_environment {
  display: inline-flex;
  width: 100%;
  justify-content: center;
}
.ML__latex .ML__align_environment,
.ML__latex .ML__eqnarray_environment,
.ML__latex .ML__gather_environment {
  display: inline-block;
}
.ML__latex .ML__mtable .ML__vertical-separator {
  display: inline-block;
  min-width: 1px;
  box-sizing: border-box;
}
.ML__latex .ML__mtable .ML__arraycolsep {
  display: inline-block;
}
.ML__latex .ML__mtable .col-align-m > .ML__vlist-t {
  text-align: center;
}
.ML__latex .ML__mtable .col-align-c > .ML__vlist-t {
  text-align: center;
}
.ML__latex .ML__mtable .col-align-l > .ML__vlist-t {
  text-align: left;
}
.ML__latex .ML__mtable .col-align-r > .ML__vlist-t {
  text-align: right;
}
[data-href] {
  cursor: pointer;
}
.ML__error {
  display: inline-block;
  background-image: radial-gradient(ellipse at center, hsl(341, 100%, 40%), rgba(0, 0, 0, 0) 70%);
  background-color: hsla(341, 100%, 40%, 0.1);
  background-repeat: repeat-x;
  background-size: 3px 3px;
  padding-bottom: 3px;
  background-position: 0 100%;
}
.ML__error > .ML__error {
  background: transparent;
  padding: 0;
}
.ML__placeholder {
  color: var(--_placeholder-color);
  opacity: var(--_placeholder-opacity);
  padding-left: 0.4ex;
  padding-right: 0.4ex;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
}
.ML__notation {
  position: absolute;
  box-sizing: border-box;
  line-height: 0;
}
/* This class is used to implement the \`\\mathtip\` and \`\\texttip\` commands
   For UI elements, see \`[data-ML__tooltip]\`
*/
.ML__tooltip-container {
  position: relative;
  transform: scale(0);
}
.ML__tooltip-container .ML__tooltip-content {
  position: fixed;
  display: inline-table;
  visibility: hidden;
  z-index: 2;
  width: max-content;
  max-width: 400px;
  padding: 12px 12px;
  border: var(--_tooltip-border);
  border-radius: var(--_tooltip-border-radius);
  background: var(--_tooltip-background-color);
  --_selection-color: var(--_tooltip-color);
  color: var(--_tooltip-color);
  box-shadow: var(--_tooltip-box-shadow);
  opacity: 0;
  transition: opacity 0.15s cubic-bezier(0.4, 0, 1, 1);
}
.ML__tooltip-container .ML__tooltip-content .ML__text {
  white-space: normal;
}
.ML__tooltip-container .ML__tooltip-content .ML__base {
  display: contents;
}
.ML__tooltip-container:hover .ML__tooltip-content {
  visibility: visible;
  opacity: 1;
  font-size: 0.75em;
  transform: scale(1) translate(0, 3em);
}
.ML__bg {
  background-color: transparent !important;
}
.ML__bg::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: var(--bg-color);
  z-index: -1;
  box-sizing: border-box;
}
`,fjr=`#mathlive-environment-popover.is-visible {
  visibility: visible;
}
#mathlive-environment-popover {
  --_environment-panel-height: var(--environment-panel-height, 70px);
  --_accent-color: var(--accent-color, #aaa);
  --_background: var(--environment-panel-background, #fff);
  --_button-background: var(--environment-panel-button-background, white);
  --_button-background-hover: var(--environment-panel-button-background-hover, #f5f5f7);
  --_button-background-active: var(--environment-panel-button-background-active, #f5f5f7);
  --_button-text: var(--environment-panel-button-text, #e3e4e8);
  position: absolute;
  width: calc(var(--_environment-panel-height) * 2);
  height: var(--_environment-panel-height);
  border-radius: 4px;
  border: 1.5px solid var(--_accent-color);
  background-color: var(--_background);
  box-shadow: 0 0 30px 0 var(--environment-shadow, rgba(0, 0, 0, 0.4));
  pointer-events: all;
  visibility: hidden;
}
#mathlive-environment-popover .MLEP__array-buttons {
  height: calc(var(--_environment-panel-height) * 5/4);
  width: calc(var(--_environment-panel-height) * 5/4);
  margin-left: calc(0px - var(--_environment-panel-height) * 0.16);
  margin-top: calc(0px - var(--_environment-panel-height) * 0.19);
}
#mathlive-environment-popover .MLEP__array-buttons .font {
  fill: white;
}
#mathlive-environment-popover .MLEP__array-buttons circle {
  fill: #7f7f7f;
  transition: fill 300ms;
}
#mathlive-environment-popover .MLEP__array-buttons .MLEP__array-insert-background {
  fill-opacity: 1;
  fill: var(--_background);
  stroke: var(--_accent-color);
  stroke-width: 3px;
}
#mathlive-environment-popover .MLEP__array-buttons line {
  stroke: var(--_accent-color);
  stroke-opacity: 0;
  stroke-width: 40;
  pointer-events: none;
  transition: stroke-opacity 300ms;
  stroke-linecap: round;
}
#mathlive-environment-popover .MLEP__array-buttons g[data-command]:hover circle {
  fill: var(--_accent-color);
}
#mathlive-environment-popover .MLEP__array-buttons g[data-command]:hover line {
  stroke-opacity: 1;
}
#mathlive-environment-popover .MLEP__environment-delimiter-controls {
  height: 100%;
  width: 50%;
}
#mathlive-environment-popover .MLEP__environment-delimiter-controls .MLEP__array-delimiter-options {
  width: var(--_environment-panel-height);
  height: var(--_environment-panel-height);
  display: flex;
  flex-wrap: wrap;
  flex-direction: row;
  justify-content: space-around;
}
#mathlive-environment-popover .MLEP__environment-delimiter-controls .MLEP__array-delimiter-options svg {
  pointer-events: all;
  margin-top: 2px;
  width: calc(var(--_environment-panel-height) / 3 * 28 / 24);
  height: calc(var(--_environment-panel-height) / 3 - 2px);
  border-radius: calc(var(--_environment-panel-height) / 25);
  background-color: var(--_button-background);
}
#mathlive-environment-popover .MLEP__environment-delimiter-controls .MLEP__array-delimiter-options svg:hover {
  background-color: var(--_button-background-hover);
}
#mathlive-environment-popover .MLEP__environment-delimiter-controls .MLEP__array-delimiter-options svg path,
#mathlive-environment-popover .MLEP__environment-delimiter-controls .MLEP__array-delimiter-options svg line {
  stroke: var(--_button-text);
  stroke-width: 2;
  stroke-linecap: round;
}
#mathlive-environment-popover .MLEP__environment-delimiter-controls .MLEP__array-delimiter-options svg rect,
#mathlive-environment-popover .MLEP__environment-delimiter-controls .MLEP__array-delimiter-options svg path {
  fill-opacity: 0;
}
#mathlive-environment-popover .MLEP__environment-delimiter-controls .MLEP__array-delimiter-options svg.active {
  pointer-events: none;
  background-color: var(--_button-background-active);
}
#mathlive-environment-popover .MLEP__environment-delimiter-controls .MLEP__array-delimiter-options svg.active path,
#mathlive-environment-popover .MLEP__environment-delimiter-controls .MLEP__array-delimiter-options svg.active line {
  stroke: var(--_accent-color);
}
#mathlive-environment-popover .MLEP__environment-delimiter-controls .MLEP__array-delimiter-options svg.active circle {
  fill: var(--_accent-color);
}
`,Cjr=`/* The element that display info while in latex mode */
#mathlive-suggestion-popover {
  --_suggestion-zindex: var(--suggestion-zindex, 100);
  background-color: rgba(97, 97, 97);
  color: #fff;
  text-align: center;
  border-radius: 8px;
  position: fixed;
  z-index: var(--_suggestion-zindex);
  display: none;
  flex-direction: column;
  justify-content: center;
  box-shadow: 0 14px 28px rgba(0, 0, 0, 0.25), 0 10px 10px rgba(0, 0, 0, 0.22);
}
#mathlive-suggestion-popover.top-tip::after {
  content: '';
  position: absolute;
  top: -15px;
  left: calc(50% - 15px);
  width: 0;
  height: 0;
  border-left: 15px solid transparent;
  border-right: 15px solid transparent;
  border-bottom: 15px solid rgba(97, 97, 97);
  font-size: 1rem;
}
#mathlive-suggestion-popover.bottom-tip::after {
  content: '';
  position: absolute;
  bottom: -15px;
  left: calc(50% - 15px);
  width: 0;
  height: 0;
  border-left: 15px solid transparent;
  border-right: 15px solid transparent;
  border-top: 15px solid rgba(97, 97, 97);
  font-size: 1rem;
}
#mathlive-suggestion-popover.is-animated {
  transition: all 0.2s cubic-bezier(0.64, 0.09, 0.08, 1);
  animation: ML__fade-in cubic-bezier(0, 0, 0.2, 1) 0.15s;
}
#mathlive-suggestion-popover.is-visible {
  display: flex;
}
@keyframes ML__fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
/* The wrapper class for the entire content of the popover panel */
#mathlive-suggestion-popover ul {
  display: flex;
  flex-flow: column;
  list-style: none;
  margin: 0;
  padding: 0;
  align-items: flex-start;
  max-height: 400px;
  overflow-y: auto;
}
#mathlive-suggestion-popover li {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  margin: 8px;
  padding: 8px;
  width: calc(100% - 16px - 16px);
  column-gap: 1em;
  border-radius: 8px;
  cursor: pointer;
  /* Since the content can be clicked on, provide feedback on hover */
}
#mathlive-suggestion-popover li a {
  color: #5ea6fd;
  padding-top: 0.3em;
  margin-top: 0.4em;
  display: block;
}
#mathlive-suggestion-popover li a:hover {
  color: #5ea6fd;
  text-decoration: underline;
}
#mathlive-suggestion-popover li:hover,
#mathlive-suggestion-popover li.is-pressed,
#mathlive-suggestion-popover li.is-active {
  background: rgba(255, 255, 255, 0.1);
}
/* The command inside a popover (inside a #mathlive-suggestion-popover) */
.ML__popover__command {
  font-size: 1.6rem;
  font-family: KaTeX_Main;
}
.ML__popover__current {
  background: #5ea6fd;
  color: #fff;
}
.ML__popover__latex {
  font-family: 'IBM Plex Mono', 'Source Code Pro', Consolas, 'Roboto Mono', Menlo, 'Bitstream Vera Sans Mono', 'DejaVu Sans Mono', Monaco, Courier, monospace;
  align-self: center;
}
/* The keyboard shortcuts for a symbol as displayed in the popover */
.ML__popover__keybinding {
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
  font-size: 0.8em;
  opacity: 0.7;
}
/* Style for the character that joins the modifiers of a keyboard shortcut 
(usually a "+" sign)*/
.ML__shortcut-join {
  opacity: 0.5;
}
`,Ajr=`/* The element that displays the keys as the user type them */
#mathlive-keystroke-caption-panel {
  visibility: hidden;
  /*min-width: 160px;*/
  /*background-color: rgba(97, 97, 200, .95);*/
  background: var(--secondary, hsl(var(--_hue), 19%, 26%));
  border-color: var(--secondary-border, hsl(0, 0%, 91%));
  box-shadow: 0 3px 6px rgba(0, 0, 0, 0.16), 0 3px 6px rgba(0, 0, 0, 0.23);
  text-align: center;
  border-radius: 6px;
  padding: 16px;
  position: absolute;
  z-index: 1;
  display: flex;
  flex-direction: row-reverse;
  justify-content: center;
  --keystroke: white;
  --on-keystroke: #555;
  --keystroke-border: #f7f7f7;
}
@media (prefers-color-scheme: dark) {
  body:not([theme='light']) #mathlive-keystroke-caption-panel {
    --keystroke: hsl(var(--_hue), 50%, 30%);
    --on-keystroke: hsl(0, 0%, 98%);
    --keystroke-border: hsl(var(--_hue), 50%, 25%);
  }
}
body[theme='dark'] #mathlive-keystroke-caption-panel {
  --keystroke: hsl(var(--_hue), 50%, 30%);
  --on-keystroke: hsl(0, 0%, 98%);
  --keystroke-border: hsl(var(--_hue), 50%, 25%);
}
#mathlive-keystroke-caption-panel > span {
  min-width: 14px;
  /*height: 8px;*/
  margin: 0 8px 0 0;
  padding: 4px;
  background-color: var(--keystroke);
  color: var(--on-keystroke);
  fill: currentColor;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
  font-size: 1em;
  border-radius: 6px;
  border: 2px solid var(--keystroke-border);
  /*box-shadow: 0 7px 14px rgba(0,0,0,0.25), 0 5px 5px rgba(0,0,0,0.22);*/
}
`,bjr=`.ML__keyboard {
  --_keyboard-height: 0;
  --_keyboard-zindex: var(--keyboard-zindex, 105);
  --_accent-color: var(--keyboard-accent-color, #0c75d8);
  --_background: var(--keyboard-background, #cacfd7);
  --_border: var(--keyboard-border, #ddd);
  --_padding-horizontal: var(--keyboard-padding-horizontal, 0px);
  --_padding-top: var(--keyboard-padding-top, 5px);
  --_padding-bottom: var(--keyboard-padding-bottom, 0px);
  --_row-padding-left: var(--keyboard-row-padding-left, 0px);
  --_row-padding-right: var(--keyboard-row-padding-right, 0px);
  --_toolbar-text: var(--keyboard-toolbar-text, #2c2e2f);
  --_toolbar-text-active: var(--keyboard-toolbar-text-active, var(--_accent-color));
  --_toolbar-background: var(--keyboard-toolbar-background, transparent);
  --_toolbar-background-hover: var(--keyboard-toolbar-background-hover, #eee);
  --_toolbar-background-selected: var(--keyboard-toolbar-background-selected, transparent);
  --_toolbar-font-size: var(--keyboard-toolbar-font-size, '135%');
  --_horizontal-rule: var(--keyboard-horizontal-rule, 1px solid #fff);
  --_keycap-background: var(--keycap-background, #f0f0f0);
  --_keycap-background-hover: var(--keycap-background-hover, #f5f5f7);
  --_keycap-background-active: var(--keycap-background-active, var(--_accent-color));
  --_keycap-background-pressed: var(--keycap-background-pressed, var(--_accent-color));
  --_keycap-border: var(--keycap-border, #e5e6e9);
  --_keycap-border-bottom: var(--keycap-border-bottom, #8d8f92);
  --_keycap-text: var(--keycap-text, #000);
  --_keycap-text-active: var(--keycap-text-active, #fff);
  --_keycap-text-hover: var(--keycap-text-hover, var(--_keycap-text));
  --_keycap-text-pressed: var(--keycap-text-pressed, #fff);
  --_keycap-shift-text: var(--keycap-shift-text, var(--_accent-color));
  --_keycap-primary-background: var(--keycap-primary-background, var(--_accent-color));
  --_keycap-primary-text: var(--keycap-primary-text, #ddd);
  --_keycap-primary-background-hover: var(--keycap-primary-background-hover, #0d80f2);
  --_keycap-secondary-background: var(--keycap-secondary-background, #a0a9b8);
  --_keycap-secondary-background-hover: var(--keycap-secondary-background-hover, #7d8795);
  --_keycap-secondary-text: var(--keycap-secondary-text, #060707);
  --_keycap-secondary-border: var(--keycap-secondary-border, #c5c9d0);
  --_keycap-secondary-border-bottom: var(--keycap-secondary-border-bottom, #989da6);
  --_keycap-height: var(--keycap-height, 60px);
  /* Keycap width (incl. margin) */
  --_keycap-max-width: var(--keycap-max-width, 100px);
  --_keycap-gap: var(--keycap-gap, 8px);
  --_keycap-font-size: var(--keycap-font-size, clamp(16px, 4cqw, 24px));
  --_keycap-small-font-size: var(--keycap-small-font-size, calc(var(--keycap-font-size) * 0.8));
  --_keycap-extra-small-font-size: var(--keycap-extra-small-font-size, calc(var(--keycap-font-size) / 1.42));
  --_variant-panel-background: var(--variant-panel-background, #f0f0f0);
  --_variant-keycap-text: var(--variant-keycap-text, var(--_keycap-text));
  --_variant-keycap-text-active: var(--variant-keycap-text-active, var(--_keycap-text-active));
  --_variant-keycap-background-active: var(--variant-keycap-background-active, var(--_accent-color));
  --_variant-keycap-length: var(--variant-keycap-length, 70px);
  --_variant-keycap-font-size: var(--variant-keycap-font-size, 30px);
  --_variant-keycap-aside-font-size: var(--variant-keycap-aside-font-size, 12px);
  --_keycap-shift-font-size: var(--keycap-shift-font-size, 16px);
  --_keycap-shift-color: var(--keycap-shift-color, var(--_accent-color));
  --_box-placeholder-color: var(--box-placeholder-color, var(--_accent-color));
  --_box-placeholder-pressed-color: var(--box-placeholder-pressed-color, var(--keycap-text-pressed));
  --_keycap-glyph-size: var(--keycap-glyph-size, 20px);
  --_keycap-glyph-size-lg: var(--keycap-glyph-size-lg, 24px);
  --_keycap-glyph-size-xl: var(--keycap-glyph-size-xl, 50px);
}
.is-math-mode .MLK__rows .if-text-mode,
.is-text-mode .MLK__rows .if-math-mode {
  display: none;
}
.if-can-undo,
.if-can-redo,
.if-can-copy,
.if-can-cut,
.if-can-paste {
  opacity: 0.4;
  pointer-events: none;
}
.can-undo .if-can-undo,
.can-redo .if-can-redo,
.can-copy .if-can-copy,
.can-cut .if-can-cut,
.can-paste .if-can-paste {
  opacity: 1;
  pointer-events: all;
}
body > .ML__keyboard {
  position: fixed;
  --_padding-bottom: calc(var(--keyboard-padding-bottom, 0px) + env(safe-area-inset-bottom, 0));
}
body > .ML__keyboard.is-visible > .MLK__backdrop {
  box-shadow: 0 -5px 6px rgba(0, 0, 0, 0.08);
  border-top: 1px solid var(--_border);
}
body > .ML__keyboard.backdrop-is-transparent.is-visible > .MLK__backdrop {
  box-shadow: none;
  border: none;
}
body > .ML__keyboard.is-visible.animate > .MLK__backdrop {
  transition: 0.28s cubic-bezier(0, 0, 0.2, 1);
  transition-property: transform, opacity;
  transition-timing-function: cubic-bezier(0.4, 0, 1, 1);
}
.ML__keyboard {
  position: relative;
  overflow: hidden;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
  z-index: var(--_keyboard-zindex);
  box-sizing: border-box;
  outline: none;
  border: none;
  margin: 0;
  padding: 0;
  line-height: 1;
  overflow-wrap: unset;
  text-align: left;
  vertical-align: baseline;
  cursor: auto;
  white-space: pre;
  box-shadow: none;
  opacity: 1;
  transform: none;
  pointer-events: none;
}
.ML__keyboard :where(div) {
  box-sizing: border-box;
  outline: none;
  border: none;
  margin: 0;
  padding: 0;
  line-height: 1;
  overflow-wrap: unset;
  text-align: left;
  vertical-align: baseline;
  cursor: auto;
  white-space: pre;
  box-shadow: none;
  transform: none;
}
.MLK__backdrop {
  position: absolute;
  bottom: calc(-1 * var(--_keyboard-height));
  width: 100%;
  height: var(--_keyboard-height);
  box-sizing: border-box;
  padding-top: var(--_padding-top);
  padding-bottom: var(--_padding-bottom);
  padding-left: var(--_padding-horizontal);
  padding-right: var(--_padding-horizontal);
  opacity: 0;
  visibility: hidden;
  transform: translate(0, 0);
  background: var(--_background);
}
.backdrop-is-transparent .MLK__backdrop {
  background: transparent;
}
/* If a custom layout has a custom container/backdrop
  (backdrop-is-transparent), make sure to let pointer event go through. */
.backdrop-is-transparent .MLK__plate {
  background: transparent;
  pointer-events: none;
}
/* If a custom layout has a custom container/backdrop, make sure to 
   allow pointer events on it. */
.backdrop-is-transparent .MLK__layer > div > div {
  pointer-events: all;
}
.ML__keyboard.is-visible > .MLK__backdrop {
  transform: translate(0, calc(-1 * var(--_keyboard-height)));
  opacity: 1;
  visibility: visible;
}
.caps-lock-indicator {
  display: none;
  width: 8px;
  height: 8px;
  background: #0cbc0c;
  box-shadow: inset 0 0 4px 0 #13ca13, 0 0 4px 0 #a9ef48;
  border-radius: 8px;
  right: 8px;
  top: 8px;
  position: absolute;
}
.ML__keyboard.is-caps-lock .caps-lock-indicator {
  display: block;
}
.ML__keyboard.is-caps-lock .shift {
  background: var(--_keycap-background-active);
  color: var(--_keycap-text-active);
}
.MLK__plate {
  position: absolute;
  top: var(--_padding-top);
  left: var(--_padding-horizontal);
  width: calc(100% - 2 * var(--_padding-horizontal));
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  container-type: inline-size;
  touch-action: none;
  -webkit-user-select: none;
  user-select: none;
  pointer-events: all;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
  font-size: 16px;
  /* Size of toolbar labels */
  font-weight: 400;
  text-shadow: none;
}
.ML__box-placeholder {
  color: var(--_box-placeholder-color);
}
.MLK__tex {
  font-family: KaTeX_Main, KaTeX_Math, 'Cambria Math', 'Asana Math', OpenSymbol, Symbola, STIX, Times, serif !important;
}
.MLK__tex-math {
  font-family: KaTeX_Math, KaTeX_Main, 'Cambria Math', 'Asana Math', OpenSymbol, Symbola, STIX, Times, serif !important;
  font-style: italic;
}
.MLK__layer {
  display: none;
  outline: none;
}
.MLK__layer.is-visible {
  display: flex;
  flex-flow: column;
}
/* Keyboard layouts are made or rows of keys... */
.MLK__rows {
  --_keycap-width: var(--keycap-width, min(var(--_keycap-max-width), 10cqw));
  display: flex;
  flex-flow: column;
  align-items: center;
  border-collapse: separate;
  clear: both;
  border: 0;
  margin: 0;
  margin-bottom: var(--_keycap-gap);
  gap: var(--_keycap-gap);
  /* If the styling include, e.g., some shadows, they will be
  cut off by the overflow. In that case, set the padding to 
  compensate. */
  padding-left: var(--_row-padding-left);
  padding-right: var(--_row-padding-right);
  overflow: visible;
  touch-action: none;
}
.MLK__rows > .MLK__row {
  display: flex;
  flex-flow: row;
  justify-content: center;
  width: 100%;
  gap: var(--_keycap-gap);
  margin: 0;
  padding: 0;
  /* For the alignment of the text on some modifiers (e.g. shift) */
  /* Extra spacing between two adjacent keys */
}
.MLK__rows > .MLK__row .tex {
  font-family: KaTeX_Math, KaTeX_Main, 'Cambria Math', 'Asana Math', OpenSymbol, Symbola, STIX, Times, serif !important;
}
.MLK__rows > .MLK__row .tex-math {
  font-family: KaTeX_Math, 'Cambria Math', 'Asana Math', OpenSymbol, Symbola, STIX, Times, serif !important;
}
.MLK__rows > .MLK__row .big-op {
  font-size: calc(1.25 * var(--_keycap-font-size));
}
.MLK__rows > .MLK__row .small {
  font-size: var(--_keycap-small-font-size);
}
.MLK__rows > .MLK__row .bottom {
  justify-content: flex-end;
}
.MLK__rows > .MLK__row .left {
  align-items: flex-start;
  padding-left: 12px;
}
.MLK__rows > .MLK__row .right {
  align-items: flex-end;
  padding-right: 12px;
}
.MLK__rows > .MLK__row .w0 {
  width: 0;
}
.MLK__rows > .MLK__row .w5 {
  width: calc(0.5 * var(--_keycap-width) - var(--_keycap-gap));
}
.MLK__rows > .MLK__row .w15 {
  width: calc(1.5 * var(--_keycap-width) - var(--_keycap-gap));
}
.MLK__rows > .MLK__row .w20 {
  width: calc(2 * var(--_keycap-width) - var(--_keycap-gap));
}
.MLK__rows > .MLK__row .w40 {
  width: calc(4 * var(--_keycap-width) - var(--_keycap-gap));
}
.MLK__rows > .MLK__row .w50 {
  width: calc(5 * var(--_keycap-width) - var(--_keycap-gap));
}
.MLK__rows > .MLK__row .MLK__keycap.w50 {
  font-size: 80%;
  padding-top: 10px;
  font-weight: 100;
}
.MLK__rows > .MLK__row .separator {
  background: transparent;
  border: none;
  pointer-events: none;
}
.MLK__rows > .MLK__row .horizontal-rule {
  height: 6px;
  margin-top: 3px;
  margin-bottom: 0;
  width: 100%;
  border-radius: 0;
  border-top: var(--_horizontal-rule);
}
.MLK__rows > .MLK__row .ghost {
  background: var(--_toolbar-background);
  border: none;
  color: var(--_toolbar-text);
}
.MLK__rows > .MLK__row .ghost:hover {
  background: var(--_toolbar-background-hover);
}
.MLK__rows > .MLK__row .bigfnbutton {
  font-size: var(--_keycap-extra-small-font-size);
}
.MLK__rows > .MLK__row .shift,
.MLK__rows > .MLK__row .action {
  color: var(--_keycap-secondary-text);
  background: var(--_keycap-secondary-background);
  border-color: var(--_keycap-secondary-border);
  border-bottom-color: var(--_keycap-secondary-border-bottom);
  line-height: 0.8;
  font-size: min(1rem, var(--_keycap-small-font-size));
  font-weight: 600;
  padding: 8px 12px 8px 12px;
}
.MLK__rows > .MLK__row .shift:hover,
.MLK__rows > .MLK__row .action:hover {
  background: var(--_keycap-secondary-background-hover);
}
.MLK__rows > .MLK__row .action.primary {
  background: var(--_keycap-primary-background);
  color: var(--_keycap-primary-text);
}
.MLK__rows > .MLK__row .action.primary:hover {
  background: var(--_keycap-primary-background-hover);
  color: var(--_keycap-primary-text);
}
.MLK__rows > .MLK__row .shift.selected,
.MLK__rows > .MLK__row .action.selected {
  color: var(--_toolbar-text-active);
}
.MLK__rows > .MLK__row .shift.selected.is-pressed,
.MLK__rows > .MLK__row .action.selected.is-pressed,
.MLK__rows > .MLK__row .shift.selected.is-active,
.MLK__rows > .MLK__row .action.selected.is-active {
  color: white;
}
.MLK__rows > .MLK__row .warning {
  background: #cd0030;
  color: white;
}
.MLK__rows > .MLK__row .warning svg.svg-glyph {
  width: var(--_keycap-glyph-size-lg);
  height: var(--_keycap-glyph-size-lg);
  min-height: var(--_keycap-glyph-size-lg);
}
/** A regular keycap
 * Use the :where() pseudo-class to give it a very low specifity, 
 * so that it can be overriden by custom style.
 */
:where(.MLK__rows > .MLK__row div) {
  display: flex;
  flex-flow: column;
  align-items: center;
  justify-content: space-evenly;
  width: calc(var(--_keycap-width) - var(--_keycap-gap));
  height: var(--_keycap-height);
  box-sizing: border-box;
  padding: 0;
  vertical-align: top;
  text-align: center;
  float: left;
  color: var(--_keycap-text);
  fill: currentColor;
  font-size: var(--_keycap-font-size);
  background: var(--_keycap-background);
  border: 1px solid var(--_keycap-border);
  border-bottom-color: var(--_keycap-border-bottom);
  border-radius: 6px;
  cursor: pointer;
  touch-action: none;
  /* Keys with a variants panel */
  position: relative;
  overflow: hidden;
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}
:where(.MLK__rows > .MLK__row div):hover {
  overflow: visible;
  background: var(--_keycap-background-hover);
  color: var(--_keycap-text-hover);
}
:where(.MLK__rows > .MLK__row div) .ML__latex {
  pointer-events: none;
  touch-action: none;
}
:where(.MLK__rows > .MLK__row div) svg.svg-glyph {
  margin: 8px 0;
  width: var(--_keycap-glyph-size);
  height: var(--_keycap-glyph-size);
  min-height: var(--_keycap-glyph-size);
}
:where(.MLK__rows > .MLK__row div) svg.svg-glyph-lg {
  margin: 8px 0;
  width: var(--_keycap-glyph-size-lg);
  height: var(--_keycap-glyph-size-lg);
  min-height: var(--_keycap-glyph-size-lg);
}
:where(.MLK__rows > .MLK__row div).MLK__tex-math {
  font-size: 25px;
}
:where(.MLK__rows > .MLK__row div).is-pressed {
  background: var(--_keycap-background-pressed);
  color: var(--_keycap-text-pressed);
  --_box-placeholder-color: var(--_box-placeholder-pressed-color);
}
:where(.MLK__rows > .MLK__row div).MLK__keycap.is-active,
:where(.MLK__rows > .MLK__row div).action.is-active,
:where(.MLK__rows > .MLK__row div).MLK__keycap.is-pressed,
:where(.MLK__rows > .MLK__row div).action.is-pressed {
  z-index: calc(var(--_keyboard-zindex) - 5);
}
:where(.MLK__rows > .MLK__row div).MLK__keycap.is-active aside,
:where(.MLK__rows > .MLK__row div).action.is-active aside,
:where(.MLK__rows > .MLK__row div).MLK__keycap.is-pressed aside,
:where(.MLK__rows > .MLK__row div).action.is-pressed aside {
  display: none;
}
:where(.MLK__rows > .MLK__row div).MLK__keycap.is-active .MLK__shift,
:where(.MLK__rows > .MLK__row div).action.is-active .MLK__shift,
:where(.MLK__rows > .MLK__row div).MLK__keycap.is-pressed .MLK__shift,
:where(.MLK__rows > .MLK__row div).action.is-pressed .MLK__shift {
  display: none;
}
:where(.MLK__rows > .MLK__row div).shift.is-pressed,
:where(.MLK__rows > .MLK__row div).MLK__keycap.is-pressed,
:where(.MLK__rows > .MLK__row div).action.is-pressed {
  background: var(--_keycap-background-pressed);
  color: var(--_keycap-text-pressed);
}
:where(.MLK__rows > .MLK__row div).shift.is-active,
:where(.MLK__rows > .MLK__row div).MLK__keycap.is-active,
:where(.MLK__rows > .MLK__row div).action.is-active {
  background: var(--_keycap-background-active);
  color: var(--_keycap-text-active);
  --_box-placeholder-color: var(--_box-placeholder-pressed-color);
}
:where(.MLK__rows > .MLK__row div) small {
  color: var(--_keycap-secondary-text);
}
:where(.MLK__rows > .MLK__row div) aside {
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
  font-size: 10px;
  line-height: 10px;
  color: var(--_keycap-secondary-text);
}
/* Add an attribute 'data-tooltip' to display a tooltip on hover.
Note there are a different set of tooltip rules for the keyboard toggle
(it's in a different CSS tree) */
.ML__keyboard [data-tooltip] {
  position: relative;
}
.ML__keyboard [data-tooltip]::after {
  position: absolute;
  display: inline-table;
  content: attr(data-tooltip);
  top: inherit;
  bottom: 100%;
  width: max-content;
  max-width: 200px;
  padding: 8px 8px;
  background: #616161;
  color: #fff;
  text-align: center;
  z-index: 2;
  box-shadow: 0 2px 2px 0 rgba(0, 0, 0, 0.14), 0 1px 5px 0 rgba(0, 0, 0, 0.12), 0 3px 1px -2px rgba(0, 0, 0, 0.2);
  border-radius: 2px;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
  font-weight: 400;
  font-size: 12px;
  transition: all 0.15s cubic-bezier(0.4, 0, 1, 1) 1s;
  opacity: 0;
  transform: scale(0.5);
}
.ML__keyboard [data-tooltip]:hover {
  position: relative;
}
.ML__keyboard [data-tooltip]:hover::after {
  opacity: 1;
  transform: scale(1);
}
.MLK__toolbar {
  align-self: center;
  display: flex;
  flex-flow: row;
  justify-content: space-between;
  width: 100%;
  max-width: 996px;
  min-height: 32px;
  /* Icons for undo/redo, etc. */
}
.MLK__toolbar svg {
  height: 20px;
  width: 20px;
}
.MLK__toolbar > .left {
  position: relative;
  display: flex;
  justify-content: flex-start;
  flex-flow: row;
}
.MLK__toolbar > .right {
  display: flex;
  justify-content: flex-end;
  flex-flow: row;
}
.MLK__toolbar > div > div {
  /* "button" in the toolbar */
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--_toolbar-text);
  fill: currentColor;
  background: var(--_toolbar-background);
  font-size: var(--_toolbar-font-size);
  padding: 4px 15px;
  cursor: pointer;
  width: max-content;
  min-width: 42px;
  min-height: 34px;
  border: none;
  padding-left: 10px;
  padding-right: 10px;
  padding-bottom: 8px;
  padding-top: 8px;
  margin-top: 0;
  margin-bottom: 4px;
  margin-left: 4px;
  margin-right: 4px;
  border-radius: 8px;
  box-shadow: none;
  border-bottom: 2px solid transparent;
}
.MLK__toolbar > div > div:not(.disabled):not(.selected):hover {
  background: var(--_toolbar-background-hover);
}
.MLK__toolbar > div > div.disabled svg,
.MLK__toolbar > div > div.disabled:hover svg,
.MLK__toolbar > div > div.disabled.is-pressed svg {
  color: var(--_toolbar-text);
  opacity: 0.2;
}
.MLK__toolbar > div > div:hover,
.MLK__toolbar > div > div:active,
.MLK__toolbar > div > div.is-pressed,
.MLK__toolbar > div > div.is-active {
  color: var(--_toolbar-text-active);
}
.MLK__toolbar > div > div.selected {
  color: var(--_toolbar-text-active);
  background: var(--_toolbar-background-selected);
  border-radius: 0;
  border-bottom-color: var(--_toolbar-text-active);
  padding-bottom: 4px;
  margin-bottom: 8px;
}
/* This is the element that displays variants on press+hold */
.MLK__variant-panel {
  visibility: hidden;
  position: fixed;
  display: flex;
  flex-flow: row wrap-reverse;
  justify-content: center;
  align-content: center;
  margin: 0;
  padding: 0;
  bottom: auto;
  top: 0;
  box-sizing: content-box;
  transform: none;
  z-index: calc(var(--_keyboard-zindex) + 1);
  touch-action: none;
  max-width: 350px;
  background: var(--_variant-panel-background);
  text-align: center;
  border-radius: 6px;
  padding: 6px;
  box-shadow: 0 14px 28px rgba(0, 0, 0, 0.25), 0 10px 10px rgba(0, 0, 0, 0.22);
  transition: none;
}
.MLK__variant-panel.is-visible {
  visibility: visible;
}
.MLK__variant-panel.compact {
  --_variant-keycap-length: var(--variant-keycap-length, 50px);
  --_variant-keycap-font-size: var(--variant-keycap-font-size, 24px);
  --_variant-keycap-aside-font-size: var(--variant-keycap-aside-font-size, 10px);
}
.MLK__variant-panel .item {
  display: flex;
  flex-flow: column;
  align-items: center;
  justify-content: center;
  font-size: var(--_variant-keycap-font-size);
  height: var(--_variant-keycap-length);
  width: var(--_variant-keycap-length);
  margin: 0;
  box-sizing: border-box;
  border-radius: 5px;
  border: 1px solid transparent;
  background: transparent;
  pointer-events: all;
  cursor: pointer;
  color: var(--_variant-keycap-text);
  fill: currentColor;
}
@media (max-height: 412px) {
  .MLK__variant-panel .item {
    --_variant-keycap-font-size: var(--variant-keycap-font-size, 24px);
    --_variant-keycap-length: var(--variant-keycap-length, 50px);
  }
}
.MLK__variant-panel .item .ML__latex {
  pointer-events: none;
}
.MLK__variant-panel .item:hover {
  color: var(--_keycap-text-hover);
}
.MLK__variant-panel .item.is-active {
  background: var(--_variant-keycap-background-active);
  color: var(--_variant-keycap-text-active);
  --_box-placeholder-color: var(--_box-placeholder-pressed-color);
}
.MLK__variant-panel .item.is-pressed {
  background: var(--_variant-keycap-background-pressed);
  color: var(--_variant-keycap-text-pressed);
  --_box-placeholder-color: var(--_box-placeholder-pressed-color);
}
.MLK__variant-panel .item.small {
  font-size: var(--_keycap-small-font-size);
}
.MLK__variant-panel .item.swatch-button {
  box-sizing: border-box;
  background: #fbfbfb;
}
.MLK__variant-panel .item.swatch-button > span {
  display: inline-block;
  margin: 6px;
  width: calc(100% - 12px);
  height: calc(100% - 12px);
  border-radius: 50%;
}
.MLK__variant-panel .item.swatch-button:hover {
  background: #f0f0f0;
}
.MLK__variant-panel .item.swatch-button:hover > span {
  border-radius: 2px;
}
.MLK__variant-panel .item.box > div,
.MLK__variant-panel .item.box > span {
  border: 1px dashed rgba(0, 0, 0, 0.24);
}
.MLK__variant-panel .item .warning {
  min-height: 60px;
  min-width: 60px;
  background: #cd0030;
  color: white;
  padding: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 5px;
}
.MLK__variant-panel .item .warning.is-pressed,
.MLK__variant-panel .item .warning.is-active {
  background: red;
}
.MLK__variant-panel .item .warning svg.svg-glyph {
  width: var(--_keycap-glyph-size-xl);
  height: var(--_keycap-glyph-size-xl);
}
.MLK__variant-panel .item aside {
  font-size: var(--_variant-keycap-aside-font-size);
  line-height: 12px;
  opacity: 0.78;
  padding-top: 2px;
  width: 100%;
  text-align: center;
  text-wrap: wrap;
}
.MLK__keycap {
  position: relative;
}
.MLK__shift {
  display: block;
  position: absolute;
  right: 4px;
  top: 4px;
  font-size: var(--_keycap-shift-font-size);
  color: var(--_keycap-shift-color);
}
.hide-shift .MLK__shift {
  display: none;
}
@media (max-width: 414px) {
  .MLK__variant-panel {
    max-width: 350px;
    --_variant-keycap-font-size: var(--variant-keycap-font-size, 24px);
    --_variant-keycap-length: var(--variant-keycap-length, 50px);
  }
}
/* @xs breakpoint: iPhone 5 */
@container (max-width: 414px) {
  .MLK__rows {
    --_keycap-gap: max(var(--_keycap-gap, 2px), 2px);
    --_keycap-height: var(--keycap-height, 42px);
    --_keycap-width: var(--keycap-width, min(min(var(--_keycap-max-width)), 10cqw), 62px));
  }
  .MLK__toolbar > div > div {
    font-size: 100%;
    margin-left: 2px;
    margin-right: 2px;
  }
  .MLK__rows .shift,
  .MLK__rows .action {
    font-size: 65%;
  }
  .MLK__rows .warning svg.svg-glyph {
    width: 14px;
    height: 14px;
    min-height: 14px;
  }
}
@container (max-width: 744px) {
  .MLK__rows {
    --_keycap-gap: max(var(--keycap-gap, 2px), 2px);
    --_keycap-height: var(--keycap-height, 52px);
    --_keycap-width: var(--keycap-width, min(min(var(--_keycap-max-width), 10cqw), 62px));
  }
  .MLK__toolbar > div > div {
    padding-left: 0;
    padding-right: 0;
  }
  .MLK__tooltip::after {
    padding: 8px 16px;
    font-size: 16px;
  }
  .MLK__rows > .MLK__row > div.fnbutton {
    font-size: 16px;
  }
  .MLK__rows > .MLK__row > div.bigfnbutton {
    font-size: calc(var(--_keycap-extra-small-font-size) / 1.55);
  }
  .MLK__rows > .MLK__row > div.small {
    font-size: 13px;
  }
  .MLK__rows > .MLK__row > div > aside {
    display: none;
  }
  .MLK__shift {
    display: none;
  }
}
/* Medium breakpoint: larger phones */
@container (max-width: 768px) {
  .MLK__rows {
    --_keycap-height: var(--keycap-height, 42px);
  }
  .MLK__rows > .MLK__row > div > small {
    font-size: 14px;
  }
}
@media (max-height: 768px) {
  .MLK__rows {
    --_keycap-height: var(--keycap-height, 42px);
  }
  .MLK__rows > .MLK__row > div > small {
    font-size: 14px;
  }
}
@container (max-width: 1444px) {
  .MLK__rows .if-wide {
    display: none;
  }
}
@media (prefers-color-scheme: dark) {
  .ML__keyboard {
    --_accent-color: var(--keyboard-accent-color, #0b5c9c);
    --_background: var(--keyboard-background, #151515);
    --_border: var(--keyboard-border, transparent);
    --_toolbar-text: var(--keyboard-toolbar-text, #e3e4e8);
    --_toolbar-background-hover: var(--keyboard-toolbar-background-hover, #303030);
    --keyboard-toolbar-background-hover: #303030;
    --_horizontal-rule: var(--keyboard-horizontal-rule, 1px solid #303030);
    --_keycap-background: var(--keycap-background, #1f2022);
    --_keycap-background-hover: var(--keycap-background-hover, #2f3032);
    --_keycap-border: var(--_keycap-border, transparent);
    --_keycap-border-bottom: var(--_keycap-border-bottom, transparent);
    --_keycap-text: var(--keycap-text, #e3e4e8);
    --_keycap-secondary-background: var(--keycap-secondary-background, #3d4144);
    --_keycap-secondary-background-hover: var(--keycap-secondary-background-hover, #4d5154);
    --_keycap-secondary-text: var(--keycap-secondary-text, #e7ebee);
    --keycap-secondary-border: transparent;
    --keycap-secondary-border-bottom: transparent;
    --_keycap-secondary-border: var(--keycap-secondary-border, transparent);
    --_keycap-secondary-border-bottom: var(--keycap-secondary-border-bottom, transparent);
    --_variant-panel-background: var(--variant-panel-background, #303030);
    --_variant-keycap-text-active: var(--variant-keycap-text-active, #fff);
  }
}
/* Same as the media query, but with a class */
[theme='dark'] .ML__keyboard {
  --_accent-color: var(--keyboard-accent-color, #0b5c9c);
  --_background: var(--keyboard-background, #151515);
  --_border: var(--keyboard-border, transparent);
  --_toolbar-text: var(--keyboard-toolbar-text, #e3e4e8);
  --_toolbar-background-hover: var(--keyboard-toolbar-background-hover, #303030);
  --keyboard-toolbar-background-hover: #303030;
  --_horizontal-rule: var(--keyboard-horizontal-rule, 1px solid #303030);
  --_keycap-background: var(--keycap-background, #1f2022);
  --_keycap-background-hover: var(--keycap-background-hover, #2f3032);
  --_keycap-border: var(--_keycap-border, transparent);
  --_keycap-border-bottom: var(--_keycap-border-bottom, transparent);
  --_keycap-text: var(--keycap-text, #e3e4e8);
  --_keycap-secondary-background: var(--keycap-secondary-background, #3d4144);
  --_keycap-secondary-background-hover: var(--keycap-secondary-background-hover, #4d5154);
  --_keycap-secondary-text: var(--keycap-secondary-text, #e7ebee);
  --keycap-secondary-border: transparent;
  --keycap-secondary-border-bottom: transparent;
  --_keycap-secondary-border: var(--keycap-secondary-border, transparent);
  --_keycap-secondary-border-bottom: var(--keycap-secondary-border-bottom, transparent);
  --_variant-panel-background: var(--variant-panel-background, #303030);
  --_variant-keycap-text-active: var(--variant-keycap-text-active, #fff);
}
[theme='light'] .ML__keyboard {
  --_accent-color: var(--keyboard-accent-color, #0c75d8);
  --_background: var(--keyboard-background, #cacfd7);
  --_border: var(--keyboard-border, #ddd);
  --_toolbar-text: var(--keyboard-toolbar-text, #2c2e2f);
  --_toolbar-background: var(--keyboard-toolbar-background, transparent);
  --_toolbar-background-hover: var(--keyboard-toolbar-background-hover, #eee);
  --_toolbar-background-selected: var(--keyboard-toolbar-background-selected, transparent);
  --_horizontal-rule: var(--keyboard-horizontal-rule, 1px solid #fff);
  --_keycap-background: var(--keycap-background, white);
  --_keycap-background-hover: var(--keycap-background-hover, #f5f5f7);
  --_keycap-background-active: var(--keycap-background-active, var(--_accent-color));
  --_keycap-background-pressed: var(--keycap-background-pressed, var(--_accent-color));
  --_keycap-border: var(--_keycap-border, #e5e6e9);
  --_keycap-border-bottom: var(--_keycap-border-bottom, #8d8f92);
  --_keycap-text: var(--keycap-text, #000);
  --_keycap-text-active: var(--keycap-text-active, #fff);
  --_keycap-text-hover: var(--keycap-text-hover, var(--_keycap-text));
  --_keycap-text-pressed: var(--keycap-text-pressed, #fff);
  --_keycap-shift-text: var(--keycap-shift-text, var(--_accent-color));
  --_keycap-secondary-background: var(--keycap-secondary-background, #a0a9b8);
  --_keycap-secondary-background-hover: var(--keycap-secondary-background-hover, #7d8795);
  --_keycap-secondary-text: var(--keycap-secondary-text, #060707);
  --_keycap-secondary-border: var(--keycap-secondary-border, #c5c9d0);
  --_keycap-secondary-border-bottom: var(--keycap-secondary-border-bottom, #989da6);
  --_variant-panel-background: var(--variant-panel-background, #f0f0f0);
  --_variant-keycap-text: var(--variant-keycap-textvar, var(--_keycap-text));
  --_variant-keycap-text-active: var(--variant-keycap-text-active, var(--_keycap-text-active));
  --_variant-keycap-background-active: var(--variant-keycap-background-active, var(--_accent-color));
}
`,yjr=`:host {
  --primary-color: #5898ff;
  --primary-color-dimmed: #c0c0f0;
  --primary-color-dark: var(--blue-500);
  --primary-color-light: var(--blue-100);
  --primary-color-reverse: #ffffff;
  --secondary-color: #ff8a65;
  --secondary-color-dimmed: #f0d5c5;
  --secondary-color-dark: var(--orange-500);
  --secondary-color-light: var(--orange-100);
  --secondary-color-reverse: #ffffff;
  --link-color: #5898ff;
  --link-color-dimmed: #c5c5c5;
  --link-color-dark: #121212;
  --link-color-light: #e2e2e2;
  --link-color-reverse: #ffffff;
  --semantic-blue: var(--blue-700);
  --semantic-red: var(--red-400);
  --semantic-orange: var(--orange-400);
  --semantic-green: var(--green-700);
  --neutral-100: #f5f5f5;
  --neutral-200: #eeeeee;
  --neutral-300: #e0e0e0;
  --neutral-400: #bdbdbd;
  --neutral-500: #9e9e9e;
  --neutral-600: #757575;
  --neutral-700: #616161;
  --neutral-800: #424242;
  --neutral-900: #212121;
  --red-25: #fff8f7;
  --red-50: #fff1ef;
  --red-100: #ffeae6;
  --red-200: #ffcac1;
  --red-300: #ffa495;
  --red-400: #ff7865;
  --red-500: #f21c0d;
  --red-600: #e50018;
  --red-700: #d30024;
  --red-800: #bd002c;
  --red-900: #a1002f;
  --orange-25: #fffbf8;
  --orange-50: #fff7f1;
  --orange-100: #fff3ea;
  --orange-200: #ffe1c9;
  --orange-300: #ffcca2;
  --orange-400: #ffb677;
  --orange-500: #fe9310;
  --orange-600: #f58700;
  --orange-700: #ea7c00;
  --orange-800: #dc6d00;
  --orange-900: #ca5b00;
  --brown-25: #fff8ef;
  --brown-50: #fff1df;
  --brown-100: #ffe9ce;
  --brown-200: #ebcca6;
  --brown-300: #cdaf8a;
  --brown-400: #af936f;
  --brown-500: #856a47;
  --brown-600: #7f5e34;
  --brown-700: #78511f;
  --brown-800: #6e4200;
  --brown-900: #593200;
  --yellow-25: #fffdf9;
  --yellow-50: #fffcf2;
  --yellow-100: #fffaec;
  --yellow-200: #fff2ce;
  --yellow-300: #ffe8ab;
  --yellow-400: #ffdf85;
  --yellow-500: #ffcf33;
  --yellow-600: #f1c000;
  --yellow-700: #dfb200;
  --yellow-800: #c9a000;
  --yellow-900: #ad8a00;
  --lime-25: #f4ffee;
  --lime-50: #e9ffdd;
  --lime-100: #ddffca;
  --lime-200: #a8fb6f;
  --lime-300: #94e659;
  --lime-400: #80d142;
  --lime-500: #63b215;
  --lime-600: #45a000;
  --lime-700: #268e00;
  --lime-800: #007417;
  --lime-900: #005321;
  --green-25: #f5fff5;
  --green-50: #ebffea;
  --green-100: #e0ffdf;
  --green-200: #a7ffa7;
  --green-300: #5afa65;
  --green-400: #45e953;
  --green-500: #17cf36;
  --green-600: #00b944;
  --green-700: #00a34a;
  --green-800: #008749;
  --green-900: #00653e;
  --teal-25: #f3ffff;
  --teal-50: #e6fffe;
  --teal-100: #d9fffe;
  --teal-200: #8dfffe;
  --teal-300: #57f4f4;
  --teal-400: #43e5e5;
  --teal-500: #17cfcf;
  --teal-600: #00c2c0;
  --teal-700: #00b5b1;
  --teal-800: #00a49e;
  --teal-900: #009087;
  --cyan-25: #f7fcff;
  --cyan-50: #eff8ff;
  --cyan-100: #e7f5ff;
  --cyan-200: #c2e6ff;
  --cyan-300: #95d5ff;
  --cyan-400: #61c4ff;
  --cyan-500: #13a7ec;
  --cyan-600: #069eda;
  --cyan-700: #0095c9;
  --cyan-800: #0088b2;
  --cyan-900: #0a7897;
  --blue-25: #f7faff;
  --blue-50: #eef5ff;
  --blue-100: #e5f1ff;
  --blue-200: #bfdbff;
  --blue-300: #92c2ff;
  --blue-400: #63a8ff;
  --blue-500: #0d80f2;
  --blue-600: #0077db;
  --blue-700: #006dc4;
  --blue-800: #0060a7;
  --blue-900: #005086;
  --indigo-25: #f8f7ff;
  --indigo-50: #f1efff;
  --indigo-100: #eae7ff;
  --indigo-200: #ccc3ff;
  --indigo-300: #ac99ff;
  --indigo-400: #916aff;
  --indigo-500: #63c;
  --indigo-600: #5a21b2;
  --indigo-700: #4e0b99;
  --indigo-800: #3b0071;
  --indigo-900: #220040;
  --purple-25: #fbf7ff;
  --purple-50: #f8f0ff;
  --purple-100: #f4e8ff;
  --purple-200: #e4c4ff;
  --purple-300: #d49aff;
  --purple-400: #c36aff;
  --purple-500: #a219e6;
  --purple-600: #9000c4;
  --purple-700: #7c009f;
  --purple-800: #600073;
  --purple-900: #3d0043;
  --magenta-25: #fff8fb;
  --magenta-50: #fff2f6;
  --magenta-100: #ffebf2;
  --magenta-200: #ffcddf;
  --magenta-300: #ffa8cb;
  --magenta-400: #ff7fb7;
  --magenta-500: #eb4799;
  --magenta-600: #da3689;
  --magenta-700: #c82179;
  --magenta-800: #b00065;
  --magenta-900: #8a004c;
}
@media (prefers-color-scheme: dark) {
  :host {
    --semantic-blue: var(--blue-700);
    --semantic-red: var(--red-400);
    --semantic-orange: var(--orange-400);
    --semantic-green: var(--green-700);
    --semantic-bg-blue: var(--blue-25);
    --semantic-bg-red: var(--red-25);
    --semantic-bg-orange: var(--orange-25);
    --semantic-bg-green: var(--green-25);
    --neutral-100: #121212;
    --neutral-200: #424242;
    --neutral-300: #616161;
    --neutral-400: #757575;
    --neutral-500: #9e9e9e;
    --neutral-600: #bdbdbd;
    --neutral-700: #e0e0e0;
    --neutral-800: #eeeeee;
    --neutral-900: #f5f5f5;
  }
}
:host([theme='dark']) {
  --semantic-blue: var(--blue-700);
  --semantic-red: var(--red-400);
  --semantic-orange: var(--orange-400);
  --semantic-green: var(--green-700);
  --semantic-bg-blue: var(--blue-25);
  --semantic-bg-red: var(--red-25);
  --semantic-bg-orange: var(--orange-25);
  --semantic-bg-green: var(--green-25);
  --neutral-100: #121212;
  --neutral-200: #424242;
  --neutral-300: #616161;
  --neutral-400: #757575;
  --neutral-500: #9e9e9e;
  --neutral-600: #bdbdbd;
  --neutral-700: #e0e0e0;
  --neutral-800: #eeeeee;
  --neutral-900: #f5f5f5;
}
/* @media (prefers-color-scheme: dark) {
  :host {
      --label-color: #fff;
      --active-label-color: #000;
      --menu-bg: #525252;
      --active-bg: #5898ff;
      --active-bg-dimmed: #5c5c5c;
  }
} */
:host {
  --ui-font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol';
  --ui-font-size: 14px;
  --ui-line-height: 1.5;
  --ui-letter-spacing: 0.007em;
  --mono-font-family: 'Berkeley Mono', 'JetBrains Mono', 'IBM Plex Mono', 'Source Code Pro', Menlo, Monaco, 'Courier New', monospace;
  --ui-layer-1: var(--neutral-100);
  --ui-layer-2: var(--neutral-200);
  --ui-layer-3: var(--neutral-300);
  --ui-layer-4: var(--neutral-400);
  --ui-layer-5: var(--neutral-500);
  --ui-layer-6: var(--neutral-600);
  --ui-border-color: var(--primary-color);
  --ui-border-radius: 4px;
  --ui-text: var(--neutral-900);
  --ui-text-secondary: var(--neutral-700);
  --ui-text-placeholder: var(--neutral-500);
  --ui-text-muted: var(--neutral-300);
  /** A field is a UI element in which a user can type data, for
  * example an input or textarea element.
  */
  --ui-field-bg: var(--neutral-100);
  --ui-field-bg-hover: var(--neutral-100);
  --ui-field-bg-disabled: var(--neutral-300);
  --ui-field-bg-invalid: var(--red-100);
  --ui-field-bg-focus: var(--neutral-100);
  --ui-field-border: 0.5px solid var(--border-color);
  --ui-field-border-hover: 0.5px solid var(--border-color);
  --ui-field-border-disabled: 0.5px solid var(--border-color);
  --ui-field-border-invalid: 0.5px solid var(--border-color);
  --ui-field-border-focus: 0.5px solid var(--border-color);
  --ui-menu-bg: var(--neutral-100);
  --ui-menu-text: var(--neutral-900);
  --ui-menu-bg-hover: var(--neutral-200);
  --ui-menu-text-hover: var(--neutral-900);
  /** The \`active\` state is used for the state of menu items
  * when they are selected.
  */
  --ui-menu-bg-active: var(--primary-color);
  --ui-menu-text-active: var(--primary-color-reverse);
  /** The \`active-muted\` set is used for the state of
  * submenus when they are open.
  */
  --ui-menu-bg-active-muted: var(--neutral-300);
  --ui-menu-text-active-muted: var(--neutral-900);
  /* --ui-menu-shadow: 0 1px 2px 0 rgba(60, 64, 67, 0.302),
0 2px 6px 2px rgba(60, 64, 67, 0.149); */
  --ui-menu-shadow: 0 0 2px rgba(0, 0, 0, 0.5), 0 0 20px rgba(0, 0, 0, 0.2);
  --ui-menu-divider: 0.5px solid #c7c7c7;
  /* var(--neutral-300); */
  --ui-menu-z-index: 10000;
  --page-bg: var(--neutral-100);
  --content-bg: var(--neutral-200);
}
@media (prefers-color-scheme: dark) {
  :host {
    --ui-menu-bg: var(--neutral-200);
  }
}
:host([theme='dark']) {
  --ui-menu-bg: var(--neutral-200);
}
/* PingFang SC is a macOS font. Microsoft Yahei is a Windows font. 
  Noto  is a Linux/Android font.
*/
:lang(zh-cn),
:lang(zh-sg),
:lang(zh-my),
:lang(zh) {
  --ui-font-family: -apple-system, system-ui, 'PingFang SC', 'Hiragino Sans GB', 'Noto Sans CJK SC', 'Noto Sans SC', 'Noto Sans', 'Microsoft Yahei UI', 'Microsoft YaHei New', 'Microsoft Yahei', '微软雅黑', SimSun, '宋体', STXihei, '华文细黑', sans-serif;
}
:lang(zh-tw),
:lang(zh-hk),
:lang(zh-mo) {
  --ui-font-family: -apple-system, system-ui, 'Noto Sans', 'Microsoft JhengHei UI', 'Microsoft JhengHei', '微軟正黑體', '新細明體', 'PMingLiU', '細明體', 'MingLiU', sans-serif;
}
:lang(ja),
:lang(ja-jp),
:lang(ja-jp-mac) {
  --ui-font-family: -apple-system, system-ui, 'Hiragino Sans', 'Hiragino Kaku Gothic ProN', 'Noto Sans CJK JP', 'Noto Sans JP', 'Noto Sans', '游ゴシック', '游ゴシック体', YuGothic, 'Yu Gothic', 'メイリオ', Meiryo, 'ＭＳ Ｐゴシック', 'MS PGothic', sans-serif;
}
:lang(ko),
:lang(ko-kr),
:lang(ko-kr-std) {
  --ui-font-family: -apple-system, system-ui, 'Noto Sans CJK KR', 'Noto Sans KR', 'Noto Sans', 'Malgun Gothic', '맑은 고딕', 'Apple SD Gothic Neo', '애플 SD 산돌고딕 Neo', 'Apple SD 산돌고딕 Neo', '돋움', Dotum, sans-serif;
}
:lang(ko-kr-apple) {
  --ui-font-family: -apple-system, system-ui, 'Noto Sans CJK KR', 'Noto Sans KR', 'Noto Sans', 'Apple SD Gothic Neo', '애플 SD 산돌고딕 Neo', 'Apple SD 산돌고딕 Neo', '돋움', Dotum, sans-serif;
}
:lang(zh-cn),
:lang(zh-sg),
:lang(zh-my),
:lang(zh),
:lang(zh-tw),
:lang(zh-hk),
:lang(zh-mo),
:lang(ja),
:lang(ja-jp),
:lang(ja-jp-mac),
:lang(ko),
:lang(ko-kr),
:lang(ko-kr-std),
:lang(ko-kr-apple) {
  --ui-font-size: 1rem;
  --ui-line-height: 1.7;
  --ui-letter-spacing: 0;
}
:dir(rtl) {
  --ui-line-height: auto;
  --ui-letter-spacing: 0;
}
`,vjr=`.ui-menu *,
.ui-menu ::before,
.ui-menu ::after {
  box-sizing: border-box;
}
.ui-menu {
  display: none;
  color-scheme: light dark;
  -webkit-user-select: none;
  /* Important: Safari iOS doesn't respect user-select */
  user-select: none;
  cursor: default;
  -webkit-touch-callout: none;
  -webkit-tap-highlight-color: rgba(0 0 0 0);
  --active-label-color: #fff;
  /* ui-menu-text-active */
  --label-color: #121212;
  /* ui-menu-text */
  --menu-bg: #e2e2e2;
  /* ui-menu-background */
  --active-bg: #5898ff;
  /* ui-menu-background-active */
  --active-bg-dimmed: #c5c5c5;
  /* ui-menu-background-active-muted */
}
/** Use the :where pseudo selector to make the specificity of the
 * selector 0, so that it can be overridden by the user.
 */
:where(.ui-menu-container) {
  position: absolute;
  overflow: visible;
  width: auto;
  height: auto;
  z-index: 10000;
  border-radius: 8px;
  background: var(--ui-menu-bg);
  box-shadow: var(--ui-menu-shadow);
  list-style: none;
  padding: 6px 0 6px 0;
  margin: 0;
  user-select: none;
  cursor: default;
  color: var(--ui-menu-text);
  font-weight: normal;
  font-style: normal;
  text-shadow: none;
  text-transform: none;
  letter-spacing: 0;
  outline: none;
  opacity: 1;
  /* The [popover] elements have a 1px solid black border. Ugh. */
  border: none;
  width: fit-content;
  height: fit-content;
}
:where(.ui-menu-container > li) {
  display: flex;
  flex-flow: row;
  align-items: center;
  padding: 1px 7px 1px 7px;
  margin-top: 0;
  margin-left: 6px;
  margin-right: 6px;
  border-radius: 4px;
  white-space: nowrap;
  position: relative;
  outline: none;
  fill: currentColor;
  user-select: none;
  cursor: default;
  text-align: left;
  color: inherit;
  font-family: var(--ui-font-family);
  font-size: var(--ui-font-size);
  line-height: var(--ui-line-height);
  letter-spacing: var(--ui-letter-spacing);
}
:where(.ui-menu-container > li > .label) {
  display: flex;
  align-items: center;
  justify-content: space-between;
  appearance: none;
  background: none;
  outline: none;
  width: 100%;
  margin: 0;
  padding: 1px 2px 1px 1px;
  overflow: visible;
  border: 1px solid transparent;
  white-space: nowrap;
  text-align: start;
  align-content: center;
}
:where(.ui-menu-container > li:has(.heading)) {
  margin-top: 0.5em;
}
:where(.ui-menu-container > li > .label.heading) {
  font-weight: bold;
  opacity: 0.4;
}
:where(.ui-menu-container > li.indent > .label) {
  margin-inline-start: 12px;
}
:where(.ui-menu-container > li > .label.indent) {
  margin-inline-start: 12px;
}
:where(.ui-menu-container > li[role='divider']) {
  border-bottom: 1px solid var(--ui-menu-divider);
  border-radius: 0;
  padding: 0;
  margin-left: 15px;
  margin-right: 15px;
  padding-top: 5px;
  margin-bottom: 5px;
  width: calc(100% - 30px);
  /** 100% - (margin-left + margin-right) */
}
:where(.ui-menu-container > li[aria-disabled='true']) {
  opacity: 0.5;
}
:where(.ui-menu-container > li.active) {
  background: var(--ui-menu-bg-active);
  background: -apple-system-control-accent;
  color: var(--ui-menu-text-active);
}
:where(.ui-menu-container > li.active.is-submenu-open) {
  background: var(--ui-menu-bg-active-muted);
  color: inherit;
}
:where(.ui-menu-container > li[aria-haspopup='true'] > .label) {
  padding-inline-end: 0;
}
:where(.ui-menu-container > li[aria-haspopup='true'].active::after) {
  color: var(--ui-menu-text-active);
}
/** Keyboard shortcut */
:where(.ui-menu-container > li > kbd) {
  font-family: var(--ui-font-family);
  margin-inline-start: 12px;
  opacity: 0.4;
}
:where(.ui-menu-container > li.active > kbd) {
  opacity: 0.85;
}
.ui-trailing-chevron {
  display: flex;
  margin-inline-start: 24px;
  width: 10px;
  height: 10px;
  margin-bottom: 4px;
}
.ui-trailing-chevron:dir(rtl) {
  transform: scaleX(-1);
}
.ui-checkmark {
  display: flex;
  margin-inline-end: -11px;
  margin-inline-start: -4px;
  margin-top: 2px;
  width: 16px;
  height: 16px;
}
.ui-mixedmark {
  display: flex;
  margin-inline-end: -11px;
  margin-inline-start: -4px;
  margin-top: 2px;
  width: 16px;
  height: 16px;
}
`,hT;

var D5;

var yXe=class Yji extends $i{constructor(e){var i;super(ui(Xt({},e),{type:"accent",body:(i=e.body)!=null?i:void 0})),e.accentChar?this.accent=e.accentChar:this.svgAccent=e?.svgAccent,this.skipBoundary=!0,this.captureSelection=!0}static fromJson(e){return new Yji(e)}toJson(){return ui(Xt({},super.toJson()),{accentChar:this.accent,svgAccent:this.svgAccent})}render(e){var i;let n=new $a({parent:e,mathstyle:"cramp"},this.style),r=(i=$i.createBox(n,this.body))!=null?i:new Hn("□",{style:this.style}),o=0;!this.hasEmptyBranch("body")&&this.body.length===2&&this.body[1].isCharacterBox()&&(o=r.skew);let s=Math.min(r.height,PR),a;if(this.svgAccent)a=i1e(this.svgAccent),s=n.metrics.bigOpSpacing1-s;else if(this.accent){let u=new Hn(this.accent,{fontFamily:"Main-Regular"});u.italic=0;let c=this.accent===8407||this.accent===8411||this.accent===8412?" ML__accent-combining-char":"";a=new Hn(u,{classes:"ML__accent-body"+c})}let l=(r.width-a.width)/2+r.left+2*o;a=new xh({shift:0,children:[{box:new Hn(r)},-s,{box:a,marginLeft:l,classes:["ML__center"]}]});let g=new Hn(a,{type:"ord"});return this.caret&&(g.caret=this.caret),this.bind(n,g.wrap(n)),this.attachSupsub(n,{base:g})}},vXe={"(":")","{":"}","[":"]","|":"|","\\lbrace":"\\rbrace","\\lparen":"\\rparen","\\{":"\\}","\\langle":"\\rangle","\\lfloor":"\\rfloor","\\lceil":"\\rceil","\\vert":"\\vert","\\lvert":"\\rvert","\\Vert":"\\Vert","\\lVert":"\\rVert","\\lbrack":"\\rbrack","\\ulcorner":"\\urcorner","\\llcorner":"\\lrcorner","\\lgroup":"\\rgroup","\\lmoustache":"\\rmoustache"},lke=Object.fromEntries(Object.entries(vXe).map(([t,e])=>[e,t]));



var Dji=new Set(["(",")","\\lparen","\\rparen","[","]","\\lbrack","\\rbrack","\\{","\\}","\\lbrace","\\rbrace","\\lfloor","\\rfloor","\\lceil","\\rceil","\\surd","⌊","⌋","⌈","⌉"]),wjr=new Set(["\\uparrow","\\downarrow","\\updownarrow","\\Uparrow","\\Downarrow","\\Updownarrow","|","\\|","\\vert","\\Vert","\\lvert","\\rvert","\\lVert","\\rVert","\\mvert","\\mid","\\lgroup","\\rgroup","\\lmoustache","\\rmoustache","⟮","⟯","⎰","⎱"]),Xji=new Set(["<",">","\\langle","\\rangle","/","\\backslash","\\lt","\\gt"]),Gjr=[0,1.2,1.8,2.4,3];
var Njr=[{type:"small",mathstyle:"scriptscriptstyle"},{type:"small",mathstyle:"scriptstyle"},{type:"small",mathstyle:"textstyle"},{type:"large",size:1},{type:"large",size:2},{type:"large",size:3},{type:"large",size:4}],Bjr=[{type:"small",mathstyle:"scriptscriptstyle"},{type:"small",mathstyle:"scriptscriptstyle"},{type:"small",mathstyle:"textstyle"},{type:"stack"}],Sjr=[{type:"small",mathstyle:"scriptscriptstyle"},{type:"small",mathstyle:"scriptstyle"},{type:"small",mathstyle:"textstyle"},{type:"large",size:1},{type:"large",size:2},{type:"large",size:3},{type:"large",size:4},{type:"stack"}];




var w2=class Hji extends $i{constructor(e){var i;super({type:"placeholder",command:"\\placeholder",mode:(i=e?.mode)!=null?i:"math",style:e?.style}),this.captureSelection=!0}static fromJson(e){return new Hji(e)}toJson(){return super.toJson()}render(e){let i;return this.value=e.placeholderSymbol,typeof e.renderPlaceholder=="function"?i=e.renderPlaceholder(e):i=this.createBox(e),this.caret&&(i.classes+=" ML__placeholder-selected"),i}_serialize(e){return e.skipPlaceholders?"":"\\placeholder{}"}},Tji=["matrix","matrix*","pmatrix","pmatrix*","bmatrix","bmatrix*","Bmatrix","Bmatrix*","vmatrix","vmatrix*","Vmatrix","Vmatrix*"],wgt=["cases","dcases","rcases"],zji=["align","align*","aligned","gather","gather*","gathered","split"],Rjr=["array","subequations","eqnarray"];








var ia=class Lji extends $i{get isMultiline(){let e=this.environmentName;return["lines","multline","multline*","align","split","gather","gathered"].includes(e)}constructor(e,i,n,r={}){var o,s,a,l;if(super({type:"array",isRoot:r.isRoot}),this.environmentName=e,r.columns)r.columns.length===0?this.colFormat=[{align:"l"}]:this.colFormat=[...r.columns];else if(r.minColumns){let g=[];for(let u=0;u<r.minColumns;u++)g.push({align:"l"});this.colFormat=g}else this.colFormat=[{align:"l"},{align:"l"},{align:"l"},{align:"l"},{align:"l"},{align:"l"},{align:"l"},{align:"l"},{align:"l"},{align:"l"}];this.minColumns=(o=r.minColumns)!=null?o:1,this.minRows=(s=r.minRows)!=null?s:1,this.maxRows=(a=r.maxRows)!=null?a:1/0,this._rows=Fjr(this,i,{columns:this.colFormat,minColumns:this.minColumns,minRows:this.minRows,maxRows:this.maxRows}),this.rowGaps=n,r.arraycolsep!==void 0&&(this.arraycolsep=r.arraycolsep),this.colSeparationType=r.colSeparationType,r.arraystretch!==void 0&&(this.arraystretch=r.arraystretch),r.mathstyleName&&(this.mathstyleName=r.mathstyleName),r.leftDelim&&(this.leftDelim=r.leftDelim),r.rightDelim&&(this.rightDelim=r.rightDelim),this.classes=(l=r.classes)!=null?l:[]}static fromJson(e){return new Lji(e.environmentName,e.array,e.rowGaps,e)}toJson(){let e=ui(Xt({},super.toJson()),{environmentName:this.environmentName,array:this._rows.map(i=>i.map(n=>n.map(r=>r.toJson()))),rowGaps:this.rowGaps,columns:this.colFormat,colSeparationType:this.colSeparationType,minColumns:this.minColumns,minRows:this.minRows,maxRows:this.maxRows});return this.arraystretch!==void 0&&(e.arraystretch=this.arraystretch),this.arraycolsep!==void 0&&(e.arraycolsep=this.arraycolsep),this.leftDelim&&(e.leftDelim=this.leftDelim),this.rightDelim&&(e.rightDelim=this.rightDelim),this.isRoot&&(e.isRoot=!0),e.minColumns=this.minColumns,e.minRows=this.minRows,e.maxRows=this.maxRows,this.mathstyleName&&(e.mathstyleName=this.mathstyleName),this.classes.length>0&&(e.classes=this.classes),e}branch(e){var i;if(Ok(e))return(i=this._rows[e[0]][e[1]])!=null?i:void 0}createBranch(e){var i;return Ok(e)?(this.isDirty=!0,(i=this.branch(e))!=null?i:[]):[]}get rowCount(){return this._rows.length}get colCount(){return this._rows[0].length}get maxColumns(){return this.colFormat.filter(e=>!!e.align).length}removeBranch(e){if(IT(e))return super.removeBranch(e);let[i,...n]=this.branch(e);return i.type,this._rows[e[0]][e[1]]=void 0,n.forEach(r=>{r.parent=void 0,r.parentBranch=void 0}),this.isDirty=!0,n}get hasChildren(){return this.children.length>0}get children(){let e=[];for(let i of this._rows)for(let n of i)if(n)for(let r of n)e.push(...r.children),e.push(r);return[...e,...super.children]}render(e){var i,n,r,o,s,a;let l=new $a({parent:e,mathstyle:this.mathstyleName},this.style),g=l.getRegisterAsEm("arrayrulewidth"),u=l.getRegisterAsEm("arraycolsep"),c=l.getRegisterAsEm("doublerulesep"),d=(n=(i=this.arraystretch)!=null?i:l.getRegisterAsNumber("arraystretch"))!=null?n:1,I=typeof this.arraycolsep=="number"?this.arraycolsep:u;this.colSeparationType==="small"&&(I=.2778*(new $a({parent:e,mathstyle:"scriptstyle"}).scalingFactor/e.scalingFactor));let h=d*N_r,m=.7*h,p=.3*h,f=0,C=[],A=0,b=this._rows.length;for(let V=0;V<b;++V){let K=this._rows[V];A=Math.max(A,K.length);let J=new $a({parent:l,mathstyle:this.mathstyleName},this.style),q=m/J.scalingFactor,P=p/J.scalingFactor,L={cells:[],height:0,depth:0,pos:0};for(let O of K){let Q=this.isMultiline&&O&&Djr(O)?Xjr(O,J,{height:m/J.scalingFactor,depth:p/J.scalingFactor}):(r=$i.createBox(J,O,{type:"ignore"}))!=null?r:new Hn(null,{type:"ignore"});P=Math.max(P,Q.depth),q=Math.max(q,Q.height),L.cells.push(Q)}let j=(o=vji(this.rowGaps[V]))!=null?o:0;j>0&&(j+=p,P=Math.max(P,j),j=0),V<b-1&&!Kji(this.environmentName)&&this.environmentName!=="cases"&&this.environmentName!=="array"&&(P+=l.getRegisterAsEm("jot")),L.height=q,L.depth=P,f+=q,L.pos=f,f+=P+j,C.push(L)}let v=this.environmentName==="array"&&!this.isMultiline?C[0].height:f/2+Gx,G=[];for(let V=0;V<A;V++){let K=[];for(let J of C){let q=J.cells[V];q&&(q.depth=J.depth,q.height=J.height,K.push({box:q,shift:J.pos-v}))}K.length>0&&G.push(new xh({individualShift:K}))}let w=[],x=!1,N=!1,S=0,M=!this.leftDelim,{colFormat:R}=this;for(let V of R){if("align"in V&&S>=G.length)break;if("align"in V)x?w.push(fve(2*I)):(N||M)&&w.push(fve(I)),w.push(new Hn(G[S],{classes:"col-align-"+V.align})),S++,x=!0,N=!1,M=!1;else if("gap"in V){if(typeof V.gap=="number")w.push(fve(V.gap));else{let K=zjr(e,C,v,V.gap);K&&w.push(K)}x=!1,N=!1,M=!1}else if("separator"in V){let K=new Hn(null,{classes:"ML__vertical-separator"});K.height=f,K.setStyle("height",f,"em"),K.setStyle("border-right",`${g}em ${V.separator} currentColor`),K.setStyle("vertical-align",-(f-v),"em");let J=0;N?J=c-g:x&&(J=I-g),K.left=J,w.push(K),x=!1,N=!0,M=!1}}x&&!this.rightDelim&&w.push(fve(I));let Y=new Hn(w,{classes:["ML__mtable",...this.classes].join(" ")});if(this.environmentName==="array"&&!this.isMultiline&&(Y.height=C[0].height,Y.depth=f-C[0].height),(!this.leftDelim||this.leftDelim===".")&&(!this.rightDelim||this.rightDelim==="."))return this.caret&&(Y.caret=this.caret),this.bind(e,Y);let k=Y.height,X=Y.depth,T=this.bind(e,new Hn([this.bind(e,Lde("open",(s=this.leftDelim)!=null?s:".",k,X,l,{isSelected:this.isSelected})),Y,this.bind(e,Lde("close",(a=this.rightDelim)!=null?a:".",k,X,l,{isSelected:this.isSelected}))],{type:"ord"}));return T?(T.setStyle("display","inline-block"),this.caret&&(T.caret=this.caret),this.bind(e,this.attachSupsub(e,{base:T}))):null}_serialize(e){var i;let n=[];if(this.environmentName==="lines"&&this._rows.length>1?n.push("\\displaylines{"):this.environmentName!=="lines"&&n.push(`\\begin{${this.environmentName}}`),this.environmentName==="array"){if(n.push("{"),this.colFormat!==void 0)for(let r of this.colFormat)"align"in r&&typeof r.align=="string"?n.push(r.align):"separator"in r&&r.separator==="solid"?n.push("|"):"separator"in r&&r.separator==="dashed"&&n.push(":");n.push("}")}for(let r=0;r<this._rows.length;r++){for(let o=0;o<this._rows[r].length;o++)o>0&&n.push(" & "),n.push($i.serialize(this._rows[r][o],e));if(r<this._rows.length-1){let o=this.rowGaps[r];o!=null&&o.dimension?n.push(`\\\\[${o.dimension} ${(i=o.unit)!=null?i:"pt"}] `):n.push("\\\\ ")}}return this.environmentName==="lines"&&this._rows.length>1?n.push("}"):this.environmentName!=="lines"&&n.push(`\\end{${this.environmentName}}`),Js(n)}forEachCell(e){for(let i=0;i<this.rowCount;i++)for(let n=0;n<this.colCount;n++)e(this._rows[i][n],i,n)}getCell(e,i){var n;return(n=this._rows[e])==null?void 0:n[i]}setCell(e,i,n){this.type==="array"&&Array.isArray(this._rows)&&this._rows[e][i];for(let o of this._rows[e][i])o.parent=void 0,o.parentBranch=void 0;let r=[new $i({type:"first",mode:this.mode}),...n.filter(o=>o.type!=="first")];this._rows[e][i]=r,HH(this),this.isDirty=!0}addRowBefore(e){this.type==="array"&&Array.isArray(this._rows),this._rows.splice(e,0,Array.from({length:this.colCount},()=>pve(this,!this.isMultiline))),HH(this),this.isDirty=!0}addRowAfter(e){this.type==="array"&&Array.isArray(this._rows),this._rows.splice(e+1,0,Array.from({length:this.colCount},()=>pve(this,!this.isMultiline))),HH(this),this.isDirty=!0}removeRow(e){this.type==="array"&&Array.isArray(this._rows)&&this.rowCount>e;let i=this._rows.splice(e,1);for(let n of i)for(let r of n)if(r)for(let o of r)o.parent=void 0,o.parentBranch=void 0;HH(this),this.isDirty=!0}addColumnBefore(e){this.type==="array"&&Array.isArray(this._rows);for(let i of this._rows)i.splice(e,0,pve(this));HH(this),this.isDirty=!0}addColumnAfter(e){this.type==="array"&&Array.isArray(this._rows);for(let i of this._rows)i.splice(e+1,0,pve(this));HH(this),this.isDirty=!0}addColumn(){this.addColumnAfter(this.colCount-1)}removeColumn(e){this.type==="array"&&Array.isArray(this._rows)&&this.colCount>e;for(let i of this._rows){let n=i.splice(e,1);for(let r of n)if(r)for(let o of r)o.parent=void 0,o.parentBranch=void 0}HH(this),this.isDirty=!0}get cells(){let e=[];for(let i of this._rows)for(let n of i)n&&e.push(n.filter(r=>r.type!=="first"));return e}get rows(){return this._rows}};



var WD=class Eji extends $i{constructor(e){super({mode:e.mode,command:e.command,style:e.style,body:e.body,type:"box"}),this.framecolor=e.framecolor,this.backgroundcolor=e.backgroundcolor,this.padding=e.padding,this.offset=e.offset,this.border=e.border}static fromJson(e){return new Eji(e)}toJson(){return ui(Xt({},super.toJson()),{framecolor:this.framecolor,backgroundcolor:this.backgroundcolor,padding:this.padding,offset:this.offset,border:this.border})}render(e){var i,n,r,o;let s=$i.createBox(e,this.body,{type:"lift"});if(!s)return null;let a=e.toEm((i=this.offset)!=null?i:{dimension:0});s.depth+=a,s.setStyle("display","inline-block"),s.setStyle("position","relative"),s.setStyle("height",Math.floor(100*s.height+s.depth)/100,"em"),s.setStyle("vertical-align",-Math.floor(100*s.height)/100,"em");let l=new $a({parent:e},this.style),g=l.toEm((n=this.padding)!=null?n:{register:"fboxsep"}),u=new Hn(null,{classes:"ML__box"});u.height=s.height+g,u.depth=s.depth+g,u.setStyle("box-sizing","border-box"),u.setStyle("position","absolute"),u.setStyle("top",-g+.3,"em"),u.setStyle("left",0),u.setStyle("height",u.height+u.depth,"em"),u.setStyle("width","100%"),this.backgroundcolor&&u.setStyle("background-color",(r=l.toBackgroundColor(this.backgroundcolor))!=null?r:"transparent"),this.framecolor&&u.setStyle("border",`${l.getRegisterAsEm("fboxrule",2)}em solid ${(o=l.toColor(this.framecolor))!=null?o:"black"}`);let c=fji(this.border);c&&u.setStyle("border",c);let d=new Hn([u,s],{type:"lift"});return d.setStyle("display","inline-block"),d.setStyle("position","relative"),d.setStyle("line-height",0),d.height=s.height+g+(a>0?a:0),d.depth=s.depth+g+(a<0?-a:0),d.setStyle("padding-left",g,"em"),d.setStyle("padding-right",g,"em"),d.setStyle("height",Math.floor(100*(s.height+s.depth+2*g+Math.abs(a)))/100,"em"),d.setStyle("margin-top",-g,"em"),d.setStyle("top",Math.floor(100*(s.depth-s.height+2*g-a))/100,"em"),d.setStyle("vertical-align",Math.floor(100*(s.depth+2*g))/100,"em"),this.caret&&(d.caret=this.caret),this.attachSupsub(e,{base:d})}_serialize(e){return e.skipStyles?Js([this.bodyToLatex(e),this.supsubToLatex(e)]):super._serialize(e)}},Jji=class _ji extends $i{constructor(e,i){var n;super({type:"composition",mode:(n=i?.mode)!=null?n:"math",value:e})}static fromJson(e){return new _ji(e.value,e)}toJson(){return super.toJson()}render(e){let i=new Hn(this.value,{classes:"ML__composition",type:"composition"});return this.bind(e,i),this.caret&&(i.caret=this.caret),i}_serialize(e){return""}},mT=class jji extends $i{constructor(e){super({type:"error",value:e,command:e,mode:"math"}),this.verbatimLatex=e}static fromJson(e){return new jji(e.command)}toJson(){return super.toJson()}render(e){let i=this.createBox(e,{classes:"ML__error"});return this.caret&&(i.caret=this.caret),i}},Oji=class Pji extends $i{constructor(e,i){super({type:"group",mode:i}),this.body=e,this.boxType=e.length>1?"ord":"ignore",this.skipBoundary=!0,this.displayContainsHighlight=!1,e?.length===1&&e[0].command===","&&(this.captureSelection=!0)}static fromJson(e){return new Pji(e.body,e.mode)}render(e){let i=$i.createBox(e,this.body,{type:this.boxType});return i?(this.caret&&(i.caret=this.caret),this.bind(e,i)):null}_serialize(e){if(!(e.expandMacro||e.skipStyles||e.skipPlaceholders)&&typeof this.verbatimLatex=="string")return this.verbatimLatex;let i=ap(this.command,this.mode);return i!=null&&i.serialize?i.serialize(this,e):`{${this.bodyToLatex(e)}}`}},Ac=class Uji extends $i{constructor(e,i,n){super({type:"leftright",style:n.style,displayContainsHighlight:!0}),this.variant=e,this.body=i,this.leftDelim=n.leftDelim,this.rightDelim=n.rightDelim}static fromJson(e){var i;return new Uji((i=e.variant)!=null?i:"",e.body,e)}toJson(){let e=super.toJson();return this.variant&&(e.variant=this.variant),this.leftDelim&&(e.leftDelim=this.leftDelim),this.rightDelim&&(e.rightDelim=this.rightDelim),e}_serialize(e){var i,n;let r=this.matchingRightDelim();return this.variant==="left...right"?Js(["\\left",(i=this.leftDelim)!=null?i:".",this.bodyToLatex(e),"\\right",r]):this.variant==="mleft...mright"?Js(["\\mleft",(n=this.leftDelim)!=null?n:".",this.bodyToLatex(e),"\\mright",r]):Js([!this.leftDelim||this.leftDelim==="."?"":this.leftDelim,this.bodyToLatex(e),r])}matchingRightDelim(){var e,i;if(this.rightDelim&&this.rightDelim!=="?")return this.rightDelim;let n=(e=this.leftDelim)!=null?e:".";return(i=vXe[n])!=null?i:n}render(e){var i,n;let r=new $a({parent:e},this.style);this.body;let o=new $a({parent:e,mathstyle:"textstyle"},this.style),s=(i=$i.createBox(r,this.body,{type:"inner"}))!=null?i:new Hn(null,{type:"inner"}),a=s.height/o.scalingFactor,l=s.depth/o.scalingFactor,g=[];if(this.leftDelim&&g.push(this.bind(o,Lde("open",this.leftDelim,a,l,o,{isSelected:this.isSelected,classes:"ML__open"+(this.containsCaret?" ML__contains-caret":""),mode:this.mode,style:this.style}))),s&&(Qji(s.children,this,r,a,l),g.push(s)),this.rightDelim){let I=this.containsCaret?" ML__contains-caret":"",h=this.rightDelim;h==="?"&&(r.smartFence?(h=this.matchingRightDelim(),I+=" ML__smart-fence__close"):h="."),g.push(this.bind(o,Lde("close",h,a,l,o,{isSelected:this.isSelected,classes:I+" ML__close",mode:this.mode,style:this.style})))}let u=this.variant==="mleft...mright",c=this.leftSibling;c&&(!u&&c.isFunction&&(u=!0),!u&&c.type==="subsup"&&(n=c.leftSibling)!=null&&n.isFunction&&(u=!0));let d=new Hn(g,{type:u?"close":"inner",classes:"ML__left-right"});return d.setStyle("margin-top",`${-s.depth}em`),d.setStyle("height",`${s.height+s.depth}em`),this.caret&&(d.caret=this.caret),this.bind(r,d.wrap(r))}};
var $ji=class qji extends $i{constructor(e,i){var n;super({type:"macro",command:e,style:i.style}),this.body=i.body,i.captureSelection===void 0?i.args?this.captureSelection=!1:this.captureSelection=!0:this.captureSelection=i.captureSelection,this.macroArgs=i.args,this.expand=(n=i.expand)!=null?n:!1}static fromJson(e){return new qji(e.command,e)}toJson(){let e=super.toJson();return this.expand&&(e.expand=!0),this.captureSelection!==void 0&&(e.captureSelection=this.captureSelection),this.macroArgs&&(e.args=this.macroArgs),e}_serialize(e){var i;return e.expandMacro&&this.expand?this.bodyToLatex(e):this.command+((i=this.macroArgs)!=null?i:"")}applyStyle(e,i){let n={};e.color&&(n.color=e.color),e.backgroundColor&&(n.backgroundColor=e.backgroundColor),super.applyStyle(n,i)}render(e){let i=$i.createBox(e,this.body,{type:"lift"});return i?(this.caret&&(i.caret=this.caret),this.bind(e,i)):null}},Kjr=class eOi extends $i{constructor(){super({type:"macro-argument"})}static fromJson(e){return new eOi}toJson(){return super.toJson()}_serialize(e){return""}render(e){return null}},tOi=class iOi extends $i{constructor(e,i,n=!1,r,o){var s;super({type:"prompt",mode:(s=o?.mode)!=null?s:"math",style:o?.style,command:"\\placeholder"}),this.body=r,this.correctness=i,this.placeholderId=e,this.locked=n,this.captureSelection=this.locked}static fromJson(e){return new iOi(e.placeholderId,e.correctness,e.locked,e.body,e)}toJson(){let e=super.toJson();return this.placeholderId&&(e.placeholderId=this.placeholderId),this.body||delete e.body,this.body&&(e.body=this.body.filter(i=>i.type!=="first").map(i=>i.toJson())),this.correctness&&(e.correctness=this.correctness),e.locked=this.locked,e}render(e){var i,n,r,o,s;let a=new $a({parent:e}),l=a.getRegisterAsEm("fboxsep"),g=l,u=l,c=$i.createBox(e,this.body);if(!c)return null;let d=!this.body||this.body.length===0||this.body.every(N=>N.type==="first")?new w2({mode:this.mode,style:this.style}).render(new $a({parent:e,isPhantom:!0})):null,I=(i=d?.height)!=null?i:a.metrics.xHeight,h=(n=d?.depth)!=null?n:I/2,m=Math.max((r=c.height)!=null?r:0,I),p=Math.max((o=c.depth)!=null?o:0,h);c.setStyle("vertical-align",`calc(-${m}em + 2px)`),this.correctness==="correct"?c.setStyle("color","var(--correct-color, var(--ML__correct-color))"):this.correctness==="incorrect"&&c.setStyle("color","var(--incorrect-color, var(--ML__incorrect-color))");let f=m+p+2*u-2*g,C=new Hn(c,{type:"ord"});C.setStyle("display","inline-block"),C.height=m,C.depth=p,C.setStyle("height",m+p,"em"),C.setStyle("vertical-align",-u,"em"),((s=c.width)!=null?s:0)<f&&(C.width=f,C.setStyle("width",f,"em"));let A="ML__prompt ";this.locked?A+=" ML__lockedPromptBox ":A+=" ML__editablePromptBox ",this.correctness==="correct"?A+=" ML__correctPromptBox ":this.correctness==="incorrect"&&(A+=" ML__incorrectPromptBox "),this.containsCaret&&(A+=" ML__focusedPromptBox ");let b=new Hn(null,{classes:A,attributes:{part:"prompt"}});b.height=C.height+u,b.depth=C.depth+u,b.width=C.width+2*g,b.setStyle("position","absolute"),b.setStyle("height",C.height+C.depth+2*u,"em"),g===0&&b.setStyle("width","100%"),g!==0&&(b.setStyle("width",`calc(100% + ${2*g}em)`),b.setStyle("top",l,"em"),b.setStyle("left",-g,"em"));let v="";this.correctness==="incorrect"&&(v+='<line x1="3%"  y1="97%" x2="97%" y2="3%" stroke-width="0.5" stroke="var(--incorrect-color, var(--ML__incorrect-color))" stroke-linecap="round" />'),v&&(b.svgOverlay=v);let G=new Hn([b,C],{classes:"ML__prompt-atom"});C.setStyle("line-height",1),G.setStyle("position","relative"),G.setStyle("display","inline-block"),G.setStyle("line-height",0),G.height=m+u+.2,G.depth=p+u,G.left=g,G.right=g,G.setStyle("height",m+2*u,"em"),G.setStyle("top",p-m-u/2,"em"),G.setStyle("vertical-align",C.depth,"em"),G.setStyle("margin-left",.5,"em"),G.setStyle("margin-right",.5,"em"),this.caret&&(G.caret=this.caret);let w=this.attachSupsub(e,{base:G}),x=this.bind(a,w);return x&&this.id&&(b.atomID=this.id,C.atomID=this.id,G.atomID=this.id),x}_serialize(e){var i;let n=(i=this.bodyToLatex(e))!=null?i:"";if(e.skipPlaceholders)return n;let r="\\placeholder";return this.placeholderId&&(r+=`[${this.placeholderId}]`),this.correctness==="correct"?r+="[correct]":this.correctness==="incorrect"&&(r+="[incorrect]"),this.locked&&(r+="[locked]"),Rg(r,n)}},wXe=class nOi extends $i{constructor(e){super({type:"subsup",style:e?.style}),this.subsupPlacement="auto"}get children(){if(!this._children){let e=[],i=this.branch("subscript");if(i)for(let r of i)e.push(...r.children),e.push(r);let n=this.branch("superscript");if(n)for(let r of n)e.push(...r.children),e.push(r);this._children=e}return this._children}static fromJson(e){let i=new nOi(e);for(let n of W6)e[n]&&i.setChildren(e[n],n);return i}render(e){var i;let n=new $a({parent:e,isPhantom:!0}),r=this.leftSibling,o=(i=r.render(n))!=null?i:new Hn(null),s=new Hn(null);return s.height=o.height,s.depth=o.depth,this.attachSupsub(e,{base:s,isCharacterBox:r.isCharacterBox(),type:"ignore"})}_serialize(e){return this.supsubToLatex(e)}},OU=class extends Error{constructor(t){super(t),this.name="LatexResourceLimitError"}},Ede=1e5,uke=2e5,cke=256;
var rOi=class{constructor(t,e,i){this.errors=[],this.index=0,this.endCount=0,this.contextDepth=0;var n,r,o,s,a;i!=null||(i={}),this.tokens=t,this.context=e instanceof $a&&!(i!=null&&i.parseMode)&&!i.mathstyle?e:new $a({from:e,mathstyle:i.mathstyle},i.style),this.args=(n=i.args)!=null?n:void 0,this.resourceBudget=(r=i.resourceBudget)!=null?r:{remainingTokens:Ede,parseDepth:1},this.smartFence=this.context.smartFence,this.parsingContext={parent:void 0,mathlist:[],style:(o=i.style)!=null?o:{},parseMode:(s=i.parseMode)!=null?s:"math",mathstyle:(a=i.mathstyle)!=null?a:"displaystyle",tabular:!1}}beginContext(t){var e,i,n,r,o,s;if(this.contextDepth>=cke)throw new OU(`Maximum LaTeX nesting depth (${cke}) exceeded`);if(this.contextDepth+=1,t!=null&&t.root){this.parsingContext={parent:this.parsingContext.parent,mathlist:[],style:{},parseMode:(e=t?.mode)!=null?e:"math",mathstyle:(i=t?.mathstyle)!=null?i:"displaystyle",tabular:(n=t?.tabular)!=null?n:!1};return}let a=this.parsingContext,l={parent:a,mathlist:[],style:Xt({},a.style),parseMode:(r=t?.mode)!=null?r:a.parseMode,mathstyle:(o=t?.mathstyle)!=null?o:a.mathstyle,tabular:(s=t?.tabular)!=null?s:!1};this.parsingContext=l}endContext(){this.parsingContext=this.parsingContext.parent,this.contextDepth-=1}onError(t){this.errors.push(Xt({before:DH(this.tokens.slice(this.index,this.index+10)),after:DH(this.tokens.slice(Math.max(0,this.index-10),this.index))},t))}get mathlist(){return this.parsingContext.mathlist}set mathlist(t){this.parsingContext.mathlist=t}get parseMode(){return this.parsingContext.parseMode}set parseMode(t){this.parsingContext.parseMode=t}get tabularMode(){return this.parsingContext.tabular}get style(){let t=this.parsingContext;for(;t;){if(t.style)return Xt({},t.style);t=t.parent}return{}}set style(t){this.parsingContext.style=t}end(){return this.endCount++,this.index>=this.tokens.length||this.endCount>1e3}next(){this.index+=1}get(){return this.endCount=0,this.index<this.tokens.length?this.tokens[this.index++]:""}peek(){return this.tokens[this.index]}expandUnicode(){if(!this.peek()||this.parseMode!=="math")return;let t=f_r(this.peek());t&&this.tokens.splice(this.index,1,...zde(t))}match(t){return this.tokens[this.index]===t?(this.index++,!0):!1}lastSubsupAtom(){let t;return this.mathlist.length>0&&(t=this.mathlist[this.mathlist.length-1],t.type==="subsup"||t.subsupPlacement!==void 0)||(t=new wXe({style:this.style}),this.mathlist.push(t)),t}hasPattern(t){return t.test(this.tokens[this.index])}hasInfixCommand(){var t;let{index:e}=this;if(e<this.tokens.length&&this.tokens[e].startsWith("\\")){let i=ap(this.tokens[e],this.parseMode);return!i||i.definitionType==="symbol"||i.ifMode&&!i.ifMode.includes(this.parseMode)?!1:(t=i.infix)!=null?t:!1}return!1}matchColumnSeparator(){return!this.tabularMode||this.peek()!=="&"?!1:(this.index++,!0)}matchRowSeparator(){if(!this.tabularMode)return!1;let t=this.peek();return t!=="\\\\"&&t!=="\\cr"&&t!=="\\tabularnewline"?!1:(this.index++,!0)}placeholder(){var t;let e=(t=this.args)==null?void 0:t.call(this,"?");return e?CA(e,{context:this.context,parseMode:this.parseMode,mathstyle:"textstyle",resourceBudget:this.resourceBudget}):[new w2({mode:this.parseMode,style:this.style})]}skipWhitespace(){for(;this.match("<space>"););}skipUntilToken(t){let e=this.tokens[this.index];for(;e&&e!==t;)e=this.tokens[++this.index];e===t&&this.index++}skipFiller(){for(;this.match("\\relax")||this.match("<space>"););}matchKeyword(t){let e=this.index,i=this.end(),n="";for(;!i;){let o=this.get();Wj(o)?(n+=o,i=this.end()||n.length>=t.length):i=!0}let r=t.toUpperCase()===n.toUpperCase();return r||(this.index=e),r}scanString(){let t="";for(;!this.end();){let e=this.peek();if(e==="]")return t;if(e==="<space>")t+=" ";else if(e.startsWith("\\"))this.onError({code:"unexpected-command-in-string"}),t+=e.substring(1);else if(Wj(e))t+=e;else return t;this.next()}return t}scanBalancedString(){let t="",e=this.end(),i=1;for(;!e;){let n=this.get();n==="<space>"?t+=" ":n==="<{>"?(t+="{",i+=1):n==="<}>"?(i-=1,i>0?t+="}":this.index-=1):n==="<$>"?t+="$":n==="<$$>"?t+="$$":t+=n,e=i===0||this.end()}return t}scanLiteralGroup(){var t;if(!this.match("<{>"))return"";let e="",i=1;for(;i>0&&!this.end();){let n=this.get();n==="<}>"?(i-=1,i>0&&(e+="}")):n==="<{>"?(i+=1,e+="{"):(/\\[a-zA-Z]+$/.test(e)&&/^[a-zA-Z]/.test(n)&&(e+=" "),e+=(t={"<space>":" ","<$$>":"$$","<$>":"$"}[n])!=null?t:n)}return e}scanNumber(t=!0){var e,i;let n=!1,r=this.peek();for(;r==="<space>"||r==="+"||r==="-";)this.get(),r==="-"&&(n=!n),r=this.peek();t=!!t;let o=10,s=/\d/;if(this.match("'"))o=8,s=/[0-7]/,t=!0;else if(this.match('"'))o=16,s=/[\dA-F]/,t=!0;else if(this.match("x"))o=16,s=/[\dA-Fa-f]/,t=!0;else if(this.match("`"))return r=this.get(),r?r.length===2&&r.startsWith("\\")?{number:(n?-1:1)*((e=r.codePointAt(1))!=null?e:0),base:"alpha"}:{number:(n?-1:1)*((i=r.codePointAt(0))!=null?i:0),base:"alpha"}:null;let a="";for(;this.hasPattern(s);)a+=this.get();if(!t&&(this.match(".")||this.match(",")))for(a+=".";this.hasPattern(s);)a+=this.get();let l=t?Number.parseInt(a,o):Number.parseFloat(a);return Number.isNaN(l)?null:{number:n?-l:l,base:o===16?"hexadecimal":o===8?"octal":"decimal"}}scanRegister(){var t;let e=this.index,i=this.scanNumber(!1);if(this.skipWhitespace(),this.match("\\relax"))return i;let n=!1;if(i===null)for(;;){let o=this.peek();if(o==="-")n=!n;else if(o!=="+")break;this.next(),this.skipWhitespace()}if(this.match("\\global")){this.skipWhitespace();let o=this.get();return o.startsWith("\\")?i?{register:o,global:!0,factor:(n?-1:1)*i.number}:n?{register:o,global:!0,factor:-1}:{register:o,global:!0}:(this.index=e,null)}let r=this.get();return r!=null&&r.startsWith("\\")?(r=r.substring(1),this.context.registers[r]?!n||i!==null?{register:r,factor:(n?-1:1)*((t=i?.number)!=null?t:1)}:{register:r}:(this.index=e,null)):(this.index=e,null)}scanValue(){let t=this.scanRegister();if(t)return t;let e=this.index,i=this.scanGlueOrDimen();if(i&&("unit"in i||"glue"in i&&"unit"in i.glue))return i;this.index=e;let n=this.scanNumber();if(n)return n;if(this.end()||!Wj(this.peek()))return null;let r=this.scanString();return r.length>0?{string:r}:null}scanDimen(){let t=this.scanNumber(!1);if(t===null)return null;let e=t.number;this.skipWhitespace(),this.matchKeyword("true"),this.skipWhitespace();let i;return this.matchKeyword("pt")?i="pt":this.matchKeyword("mm")?i="mm":this.matchKeyword("cm")?i="cm":this.matchKeyword("ex")?i="ex":this.matchKeyword("px")?i="px":this.matchKeyword("em")?i="em":this.matchKeyword("bp")?i="bp":this.matchKeyword("dd")?i="dd":this.matchKeyword("pc")?i="pc":this.matchKeyword("in")?i="in":this.matchKeyword("mu")&&(i="mu"),i?{dimension:e,unit:i}:{dimension:e}}scanGlueOrDimen(){let t=this.scanDimen();if(t===null)return null;if(this.skipWhitespace(),this.match("\\relax"))return t;let e={glue:t};if(this.matchKeyword("plus")){let i=this.scanDimen();if(i)e.grow=i;else return e}if(this.skipWhitespace(),this.match("\\relax"))return e;if(this.skipWhitespace(),this.matchKeyword("minus")){let i=this.scanDimen();if(i)e.shrink=i;else return e}return!e.grow&&!e.shrink?t:e}scanColspec(){this.skipWhitespace();let t=[];for(;!this.end()&&!(this.peek()==="<}>"||this.peek()==="]");){let e=this.get();e==="c"||e==="r"||e==="l"?t.push({align:e}):e==="|"?t.push({separator:"solid"}):e===":"?t.push({separator:"dashed"}):e==="@"&&(this.match("<{>")&&(this.beginContext({mode:"math"}),t.push({gap:this.scan(i=>i==="<}>")}),this.endContext()),this.match("<}>")||this.onError({code:"unbalanced-braces"}))}return t}scanModeSet(){let t;if(this.match("\\(")&&(t="textstyle"),!t&&this.match("\\[")&&(t="displaystyle"),!t)return null;this.beginContext({mode:"math",mathstyle:t});let e=this.scan(i=>i===(t==="displaystyle"?"\\]":"\\)"));return this.match(t==="displaystyle"?"\\]":"\\)")||this.onError({code:"unbalanced-mode-shift"}),this.endContext(),e}scanModeShift(){let t="";if(this.match("<$>")&&(t="<$>"),!t&&this.match("<$$>")&&(t="<$$>"),!t)return null;this.beginContext({mode:"math",mathstyle:t==="<$>"?"textstyle":"displaystyle"});let e=this.scan(i=>i===t);return this.match(t)||this.onError({code:"unbalanced-mode-shift"}),this.endContext(),e}scanEnvironment(){if(!this.match("\\begin"))return null;let t=this.scanArgument("string");if(!t)return null;let e=Z_r(t);if(!e)return this.onError({code:"unknown-environment",arg:t}),null;let i=[];if(e.params)for(let a of e.params)if(a.isOptional)i.push(this.scanOptionalArgument(a.type));else{let l=this.scanArgument(a.type);l||this.onError({code:"missing-argument",arg:t}),i.push(l)}this.beginContext({tabular:e.tabular,root:e.rootOnly});let n=[],r=[],o=[],s=!1;do if(this.end()&&(this.onError({code:"unbalanced-environment",arg:t}),s=!0),!s&&this.match("\\end")&&(this.scanArgument("string")!==t&&this.onError({code:"unbalanced-environment",arg:t}),s=!0),!s)if(this.matchColumnSeparator())o.push(this.mathlist),this.mathlist=[];else if(this.matchRowSeparator()){o.push(this.mathlist),this.mathlist=[];let a=null;this.skipWhitespace(),this.match("[")&&(a=this.scanDimen(),this.skipWhitespace(),this.match("]")),r.push(a??{dimension:0}),n.push(o),o=[]}else this.mathlist.push(...this.scan(a=>["<}>","&","\\end","\\cr","\\\\","\\tabularnewline"].includes(a)));while(!s);return o.push(this.mathlist),o.length>0&&n.push(o),this.endContext(),e.rootOnly&&(this.index=this.tokens.length),e.createAtom(t,n,r,i,this.context.maxMatrixCols)}scanExpression(){let t=this.mathlist;if(this.mathlist=[],this.parseExpression()){let e=this.mathlist;return this.mathlist=t,e}return this.mathlist=t,null}scan(t){this.beginContext(),t||(t=s=>s==="<}>");let e="",i=null,n=[],r=null;for(;!this.end()&&!t(this.peek());)this.hasInfixCommand()&&!e?(e=this.get(),i=ap(e,"math"),i&&(n=this.scanArguments(i)[1]),r=this.mathlist,this.mathlist=[]):this.parseExpression();let o;return e?(n.unshift(this.mathlist),r&&n.unshift(r),o=[i.createAtom({command:e,args:n,style:this.style,mode:this.parseMode})]):o=this.mathlist,this.endContext(),o}scanGroup(){let t=this.index;if(!this.match("<{>"))return null;let e=this.scan(n=>n==="<}>");if(this.match("<}>")||this.onError({code:"unbalanced-braces"}),e.length===1&&e[0].type==="placeholder")return e[0];let i=new Oji(e,this.parseMode);return i.verbatimLatex=DH(this.tokens.slice(t,this.index)),i}scanSmartFence(){if(this.skipWhitespace(),!this.match("("))return null;this.beginContext();let t=1;for(;!this.end()&&t!==0;)this.match("(")&&(t+=1),this.match(")")&&(t-=1),t!==0&&this.parseExpression();let e=new Ac("",this.mathlist,{leftDelim:"(",rightDelim:t===0?")":"?"});return this.endContext(),e}scanDelim(){this.skipWhitespace();let t=this.peek();if(!t)return this.onError({code:"unexpected-end-of-string"}),null;if(!Wj(t)&&!t.startsWith("\\"))return null;this.next();let e=ap(t,"math");return e?e.definitionType==="function"&&e.ifMode&&!e.ifMode.includes(this.parseMode)?(this.onError({code:"unexpected-delimiter",arg:t}),null):e.definitionType==="symbol"&&(e.type==="mopen"||e.type==="mclose")||/^(\.|\?|\||<|>|\\vert|\\Vert|\\\||\\surd|\\uparrow|\\downarrow|\\Uparrow|\\Downarrow|\\updownarrow|\\Updownarrow|\\mid|\\mvert|\\mVert)$/.test(t)?t:(this.onError({code:"unexpected-delimiter",arg:t}),null):(this.onError({code:"unknown-command",arg:t}),null)}scanLeftRight(){var t;if(this.match("\\right"))return this.onError({code:"unbalanced-braces"}),new mT("\\right");if(this.match("\\mright"))return this.onError({code:"unbalanced-braces"}),new mT("\\mright");let e="\\right";if(!this.match("\\left")){if(!this.match("\\mleft"))return null;e="\\mright"}let i=this.scanDelim();if(!i)return this.onError({code:"unexpected-delimiter"}),new mT(e==="\\right"?"\\left":"\\mleft");for(this.beginContext();!this.end()&&!this.match(e);)this.parseExpression();let n=this.mathlist;this.endContext();let r=(t=this.scanDelim())!=null?t:".";return new Ac(e==="\\right"?"left...right":"mleft...mright",n,{leftDelim:i,rightDelim:r,style:this.style})}parseSupSub(){if(this.parseMode!=="math")return!1;let t=this.peek();if(t!=="^"&&t!=="_"&&t!=="'")return!1;let e=this.lastSubsupAtom();for(;t==="^"||t==="_"||t==="'";)this.match("'")?this.match("'")?e.addChild(new $i({type:"mord",command:"\\doubleprime",mode:"math",value:"′′"}),"superscript"):e.addChild(new $i({type:"mord",command:"\\prime",mode:"math",value:"′"}),"superscript"):(this.match("^")||this.match("_"))&&e.addChildren(cr(this.scanArgument("expression")),t==="_"?"subscript":"superscript"),t=this.peek();return!0}parseLimits(){if(this.parseMode!=="math")return!1;let t=this.match("\\limits"),e=!t&&this.match("\\nolimits"),i=!e&&!t&&this.match("\\displaylimits");if(!t&&!e&&!i)return!1;let n=this.mathlist.length>0?this.mathlist[this.mathlist.length-1]:null;return n===null?!1:(n.explicitSubsupPlacement=!0,t&&(n.subsupPlacement="over-under"),e&&(n.subsupPlacement="adjacent"),i&&(n.subsupPlacement="auto"),!0)}scanArguments(t){if(!(t!=null&&t.params))return[void 0,[]];let e,i=[],n=t.infix?2:0;for(;n<t.params.length;){let r=t.params[n];r.type==="rest"?i.push(this.scan(o=>["<}>","&","\\end","\\cr","\\\\","\\tabularnewline","\\right"].includes(o))):r.isOptional?i.push(this.scanOptionalArgument(r.type)):r.type.endsWith("*")?e=r.type.slice(0,-1):i.push(this.scanArgument(r.type)),n+=1}return[e,i]}scanSymbolOrLiteral(){let t=this.peek();if(!t)return null;this.next();let e;if(Wj(t)){let i=Rv.createAtom(this.parseMode,t,Xt({},this.style));return i?[i]:null}if(e=this.scanMacro(t),e)return[e];if(t.startsWith("\\")){let i=ap(t,this.parseMode);if(!i)return this.onError({code:"unknown-command",arg:t}),[new mT(t)];if(i.definitionType==="symbol"){let n=Xt({},this.style);i.variant&&(n.variant=i.variant),e=new $i({type:i.type,command:t,style:n,value:String.fromCodePoint(i.codepoint),mode:this.parseMode,verbatimLatex:t})}else{if(i.applyMode||i.applyStyle||i.infix)return this.onError({code:"invalid-command",arg:t}),[new mT(t)];i.createAtom&&(e=i.createAtom({command:t,args:[],style:this.style,mode:this.parseMode}))}}return e?[e]:null}scanArgument(t){var e,i;this.skipFiller();let n=this.parseMode;if(t==="auto"&&(t=n),!this.match("<{>")){if(t==="string")return this.scanString();if(t==="value")return this.scanValue();if(t==="delim")return(e=this.scanDelim())!=null?e:".";if(t==="expression")return this.scanExpression();if(t==="math"){t!==n&&this.beginContext({mode:"math"});let o=this.scanSymbolOrLiteral();return t!==n&&this.endContext(),o}if(t==="text"){t!==n&&this.beginContext({mode:"text"});let o=this.scanSymbolOrLiteral();return t!==n&&this.endContext(),o}return t==="balanced-string"?null:t==="rest"?this.scan(o=>["<}>","&","\\end","\\cr","\\\\","\\tabularnewline","\\right"].includes(o)):null}if(t==="text"){this.beginContext({mode:"text"});do this.mathlist.push(...this.scan());while(!this.match("<}>")&&!this.end());let o=this.mathlist;return this.endContext(),{group:o}}if(t==="math"){this.beginContext({mode:"math"});do this.mathlist.push(...this.scan());while(!this.match("<}>")&&!this.end());let o=this.mathlist;return this.endContext(),{group:o}}if(t==="rest"){let o=this.scan();return this.match("<}>")||this.onError({code:"unbalanced-braces"}),{group:o}}let r=null;if(t==="expression"){this.beginContext({mode:"math"});do this.mathlist.push(...this.scan());while(!this.match("<}>")&&!this.end());let o=this.mathlist;return this.endContext(),{group:o}}return t==="string"?r=this.scanString():t==="balanced-string"?r=this.scanBalancedString():t==="colspec"?r=this.scanColspec():t==="value"?r=this.scanValue():t==="delim"&&(r=this.peek()==="<}>"?".":(i=this.scanDelim())!=null?i:"."),this.skipUntilToken("<}>"),r}scanOptionalArgument(t){if(t=t==="auto"?this.parseMode:t,this.skipFiller(),!this.match("["))return null;let e=null;for(;!this.end()&&!this.match("]");)if(t==="string")e=this.scanString();else if(t==="value")e=this.scanValue();else if(t==="colspec")e=this.scanColspec();else if(t==="bbox"){let i={},n=this.scanString().toLowerCase().trim().split(/,(?![^(]*\)(?:(?:[^(]*\)){2})*[^"]*$)/);for(let r of n){let o=r.match(/^\s*([\d.]+)\s*([a-z]{2})/);if(o)i.padding={dimension:Number.parseFloat(o[1]),unit:o[2]};else{let s=r.match(/^\s*border\s*:\s*(.*)/);s?i.border=s[1]:i.backgroundcolor={string:r}}}e=i}else t==="math"&&(this.beginContext({mode:"math"}),e=this.mathlist.concat(this.scan(i=>i==="]")),this.endContext());return e}scanSymbolOrCommand(t){var e,i,n;if(t==="\\placeholder"){let a=this.scanOptionalArgument("string"),l=this.scanOptionalArgument("math"),g=$i.serialize(l,{defaultMode:"math"}),u=[],c;!c&&g==="correct"?c="correct":!c&&g==="incorrect"?c="incorrect":g!==""&&(u=l);let d=this.scanOptionalArgument("string")==="locked",I=this.scanArgument("auto"),h;return I&&Array.isArray(I)&&I.length>0?h=I:I&&typeof I=="object"&&"group"in I?h=I.group:h=u,a?[new tOi(a,c,d,h??u,{mode:this.parseMode,style:this.style})]:[new w2({mode:this.parseMode,style:this.style})]}if(t==="\\renewcommand"||t==="\\newcommand"||t==="\\providecommand"||t==="\\def"){let a=this.index,l=this.scanLiteralGroup()||this.next();if(!l)return null;if(this.context.registers[l.substring(1)]){let g=this.scanArgument("string");g!==null&&(this.context.registers[l.substring(1)]=g);let u=Js([t,DH(this.tokens.slice(a,this.index))]);return[new $i({type:"text",value:"",verbatimLatex:u})]}}let r=this.scanMacro(t);if(r)return[r];let o=ap(t,this.parseMode);if(!o)return this.parseMode==="text"?(/[a-zA-Z]/.test((e=this.peek())!=null?e:"")&&(t+=" "),[...t].map(a=>new $i({type:"text",value:a,mode:"text",style:this.style}))):(this.onError({code:"unknown-command",arg:t}),[new mT(t)]);let s=this.index;if(o.definitionType==="symbol"){let a=Xt({},this.style);o.variant&&(a.variant=o.variant),r=new $i({type:o.type,command:t,style:a,value:String.fromCodePoint(o.codepoint),mode:this.parseMode})}else{if(o.ifMode&&!o.ifMode.includes(this.parseMode))return[];let a=this.parseMode;o.applyMode&&(this.parseMode=o.applyMode);let l,g=[];if(o.parse?g=o.parse(this):[l,g]=this.scanArguments(o),this.parseMode=a,o.applyMode&&!o.applyStyle&&!o.createAtom)return cr(g[0]);if(o.infix)return this.onError({code:"too-many-infix-commands",arg:t}),null;if(typeof o.createAtom=="function")r=o.createAtom({command:t,args:g,style:this.style,mode:this.parseMode}),l&&(r.body=cr(this.scanArgument(l)));else if(typeof o.applyStyle=="function"){let u=o.applyStyle(this.style,t,g,this.context),c=this.parseMode;if(o.applyMode&&(this.parseMode=o.applyMode),l){let d=this.style;this.style=u;let I=this.scanArgument(l);return this.style=d,this.parseMode=c,cr(I)}this.style=u}else r=new $i({type:"mord",command:(i=o.command)!=null?i:t,style:Xt({},this.style),value:t,mode:(n=o.applyMode)!=null?n:this.parseMode})}if(!r)return null;if(r instanceof $i&&r.verbatimLatex===void 0&&!/^\\(llap|rlap|class|cssId|htmlData)$/.test(t)){let a=Js([t,DH(this.tokens.slice(s,this.index))]);a&&(r.verbatimLatex=a)}if(r.verbatimLatex===null&&(r.verbatimLatex=void 0),r.isFunction&&this.smartFence){let a=this.scanSmartFence();if(a)return[r,a]}return[r]}scanSymbolCommandOrLiteral(){this.expandUnicode();let t=this.get();if(!t)return null;if(Wj(t)){let e=Rv.createAtom(this.parseMode,t,Xt({},this.style));if(!e)return null;if(e.isFunction&&this.smartFence){let i=this.scanSmartFence();if(i)return[e,i]}return[e]}return t.startsWith("\\")?this.scanSymbolOrCommand(t):t==="<space>"?this.parseMode==="text"?[new aq(" "," ",this.style)]:null:(t==="<}>"?this.onError({latex:"",code:"unbalanced-braces"}):this.onError({latex:"",code:"unexpected-token",arg:t}),null)}scanMacro(t){var e;let i=this.context.getMacro(t);if(!i)return null;let n=this.index,r=i.args,o={"?":(e=this.args)==null?void 0:e.call(this,"?")};for(let s=1;s<=r;s++){let a=this.scanLiteralGroup();if(!a){let l=this.index;this.scanExpression(),a=DH(this.tokens.slice(l,this.index))}o[s]=a}return new $ji(t,{expand:i.expand,captureSelection:i.captureSelection,args:n===this.index?null:DH(this.tokens.slice(n,this.index)),style:this.parsingContext.style,body:CA(i.def,{context:this.context,parseMode:this.parseMode,args:s=>o[s],mathstyle:this.parsingContext.mathstyle,style:this.parsingContext.style,resourceBudget:this.resourceBudget})})}parseExpression(){var t,e,i,n;let r=(n=(i=(e=(t=this.scanEnvironment())!=null?t:this.scanModeShift())!=null?e:this.scanModeSet())!=null?i:this.scanGroup())!=null?n:this.scanLeftRight();if(r===null){if(this.parseSupSub()||this.parseLimits())return!0;r=this.scanSymbolCommandOrLiteral()}return r?(yp(r)?this.mathlist.push(...r):this.mathlist.push(r),!0):!1}};

var oOi=class sOi extends $i{constructor(e,i){super({type:"chem"},{command:e,mode:"math"});let n=_u.go(Gn.go(i,e==="\\pu"?"pu":"ce"),!1);this.body=CA(n),this._verbatimLatex=e+"{"+i+"}",this.arg=i,this.captureSelection=!0}static fromJson(e){return new sOi(e.command,e.arg)}set verbatimLatex(e){}get verbatimLatex(){return this._verbatimLatex}toJson(){return ui(Xt({},super.toJson()),{arg:this.arg})}render(e){let i=$i.createBox(e,this.body,{type:"inner"});return this.caret&&(i.caret=this.caret),this.bind(e,i)}_serialize(e){return this.verbatimLatex,this.verbatimLatex}};an(["ce","pu"],"{chemformula:balanced-string}",{createAtom:t=>{var e;return new oOi(t.command,(e=t.args[0])!=null?e:"")}});var Gn={go:function(t,e){if(!t)return[];e===void 0&&(e="ce");var i="0",n={};n.parenthesisLevel=0,t=t.replace(/\n/g," "),t=t.replace(/[\u2212\u2013\u2014\u2010]/g,"-"),t=t.replace(/[\u2026]/g,"...");for(var r,o=10,s=[];;){r!==t?(o=10,r=t):o--;var a=Gn.stateMachines[e],l=a.transitions[i]||a.transitions["*"];e:for(var g=0;g<l.length;g++){var u=Gn.patterns.match_(l[g].pattern,t);if(u){for(var c=l[g].task,d=0;d<c.action_.length;d++){var I;if(a.actions[c.action_[d].type_])I=a.actions[c.action_[d].type_](n,u.match_,c.action_[d].option);else if(Gn.actions[c.action_[d].type_])I=Gn.actions[c.action_[d].type_](n,u.match_,c.action_[d].option);else throw["MhchemBugA","mhchem bug A. Please report. ("+c.action_[d].type_+")"];Gn.concatArray(s,I)}if(i=c.nextState||i,t.length>0){if(c.revisit||(t=u.remainder),!c.toContinue)break e}else return s}}if(o<=0)throw["MhchemBugU","mhchem bug U. Please report."]}},concatArray:function(t,e){if(e)if(Object.prototype.toString.call(e)==="[object Array]")for(var i=0;i<e.length;i++)t.push(e[i]);else t.push(e)},patterns:{patterns:{empty:/^$/,else:/^./,else2:/^./,space:/^\s/,"space A":/^\s(?=[A-Z\\$])/,space$:/^\s$/,"a-z":/^[a-z]/,x:/^x/,x$:/^x$/,i$:/^i$/,letters:/^(?:[a-zA-Z\u03B1-\u03C9\u0391-\u03A9?@]|(?:\\(?:alpha|beta|gamma|delta|epsilon|zeta|eta|theta|iota|kappa|lambda|mu|nu|xi|omicron|pi|rho|sigma|tau|upsilon|phi|chi|psi|omega|Gamma|Delta|Theta|Lambda|Xi|Pi|Sigma|Upsilon|Phi|Psi|Omega)(?:\s+|\{\}|(?![a-zA-Z]))))+/,"\\greek":/^\\(?:alpha|beta|gamma|delta|epsilon|zeta|eta|theta|iota|kappa|lambda|mu|nu|xi|omicron|pi|rho|sigma|tau|upsilon|phi|chi|psi|omega|Gamma|Delta|Theta|Lambda|Xi|Pi|Sigma|Upsilon|Phi|Psi|Omega)(?:\s+|\{\}|(?![a-zA-Z]))/,"one lowercase latin letter $":/^(?:([a-z])(?:$|[^a-zA-Z]))$/,"$one lowercase latin letter$ $":/^\$(?:([a-z])(?:$|[^a-zA-Z]))\$$/,"one lowercase greek letter $":/^(?:\$?[\u03B1-\u03C9]\$?|\$?\\(?:alpha|beta|gamma|delta|epsilon|zeta|eta|theta|iota|kappa|lambda|mu|nu|xi|omicron|pi|rho|sigma|tau|upsilon|phi|chi|psi|omega)\s*\$?)(?:\s+|\{\}|(?![a-zA-Z]))$/,digits:/^[0-9]+/,"-9.,9":/^[+\-]?(?:[0-9]+(?:[,.][0-9]+)?|[0-9]*(?:\.[0-9]+))/,"-9.,9 no missing 0":/^[+\-]?[0-9]+(?:[.,][0-9]+)?/,"(-)(9.,9)(e)(99)":function(t){var e=t.match(/^(\+\-|\+\/\-|\+|\-|\\pm\s?)?([0-9]+(?:[,.][0-9]+)?|[0-9]*(?:\.[0-9]+))?(\((?:[0-9]+(?:[,.][0-9]+)?|[0-9]*(?:\.[0-9]+))\))?(?:(?:([eE])|\s*(\*|x|\\times|\u00D7)\s*10\^)([+\-]?[0-9]+|\{[+\-]?[0-9]+\}))?/);return e&&e[0]?{match_:e.slice(1),remainder:t.substr(e[0].length)}:null},"(-)(9)^(-9)":function(t){var e=t.match(/^(\+\-|\+\/\-|\+|\-|\\pm\s?)?([0-9]+(?:[,.][0-9]+)?|[0-9]*(?:\.[0-9]+)?)\^([+\-]?[0-9]+|\{[+\-]?[0-9]+\})/);return e&&e[0]?{match_:e.slice(1),remainder:t.substr(e[0].length)}:null},"state of aggregation $":function(t){var e=Gn.patterns.findObserveGroups(t,"",/^\([a-z]{1,3}(?=[\),])/,")","");if(e&&e.remainder.match(/^($|[\s,;\)\]\}])/))return e;var i=t.match(/^(?:\((?:\\ca\s?)?\$[amothc]\$\))/);return i?{match_:i[0],remainder:t.substr(i[0].length)}:null},"_{(state of aggregation)}$":/^_\{(\([a-z]{1,3}\))\}/,"{[(":/^(?:\\\{|\[|\()/,")]}":/^(?:\)|\]|\\\})/,", ":/^[,;]\s*/,",":/^[,;]/,".":/^[.]/,". ":/^([.\u22C5\u00B7\u2022])\s*/,"...":/^\.\.\.(?=$|[^.])/,"* ":/^([*])\s*/,"^{(...)}":function(t){return Gn.patterns.findObserveGroups(t,"^{","","","}")},"^($...$)":function(t){return Gn.patterns.findObserveGroups(t,"^","$","$","")},"^a":/^\^([0-9]+|[^\\_])/,"^\\x{}{}":function(t){return Gn.patterns.findObserveGroups(t,"^",/^\\[a-zA-Z]+\{/,"}","","","{","}","",!0)},"^\\x{}":function(t){return Gn.patterns.findObserveGroups(t,"^",/^\\[a-zA-Z]+\{/,"}","")},"^\\x":/^\^(\\[a-zA-Z]+)\s*/,"^(-1)":/^\^(-?\d+)/,"'":/^'/,"_{(...)}":function(t){return Gn.patterns.findObserveGroups(t,"_{","","","}")},"_($...$)":function(t){return Gn.patterns.findObserveGroups(t,"_","$","$","")},_9:/^_([+\-]?[0-9]+|[^\\])/,"_\\x{}{}":function(t){return Gn.patterns.findObserveGroups(t,"_",/^\\[a-zA-Z]+\{/,"}","","","{","}","",!0)},"_\\x{}":function(t){return Gn.patterns.findObserveGroups(t,"_",/^\\[a-zA-Z]+\{/,"}","")},"_\\x":/^_(\\[a-zA-Z]+)\s*/,"^_":/^(?:\^(?=_)|\_(?=\^)|[\^_]$)/,"{}":/^\{\}/,"{...}":function(t){return Gn.patterns.findObserveGroups(t,"","{","}","")},"{(...)}":function(t){return Gn.patterns.findObserveGroups(t,"{","","","}")},"$...$":function(t){return Gn.patterns.findObserveGroups(t,"","$","$","")},"${(...)}$":function(t){return Gn.patterns.findObserveGroups(t,"${","","","}$")},"$(...)$":function(t){return Gn.patterns.findObserveGroups(t,"$","","","$")},"=<>":/^[=<>]/,"#":/^[#\u2261]/,"+":/^\+/,"-$":/^-(?=[\s_},;\]/]|$|\([a-z]+\))/,"-9":/^-(?=[0-9])/,"- orbital overlap":/^-(?=(?:[spd]|sp)(?:$|[\s,;\)\]\}]))/,"-":/^-/,"pm-operator":/^(?:\\pm|\$\\pm\$|\+-|\+\/-)/,operator:/^(?:\+|(?:[\-=<>]|<<|>>|\\approx|\$\\approx\$)(?=\s|$|-?[0-9]))/,arrowUpDown:/^(?:v|\(v\)|\^|\(\^\))(?=$|[\s,;\)\]\}])/,"\\bond{(...)}":function(t){return Gn.patterns.findObserveGroups(t,"\\bond{","","","}")},"->":/^(?:<->|<-->|->|<-|<=>>|<<=>|<=>|[\u2192\u27F6\u21CC])/,CMT:/^[CMT](?=\[)/,"[(...)]":function(t){return Gn.patterns.findObserveGroups(t,"[","","","]")},"1st-level escape":/^(&|\\\\|\\hline)\s*/,"\\,":/^(?:\\[,\ ;:])/,"\\x{}{}":function(t){return Gn.patterns.findObserveGroups(t,"",/^\\[a-zA-Z]+\{/,"}","","","{","}","",!0)},"\\x{}":function(t){return Gn.patterns.findObserveGroups(t,"",/^\\[a-zA-Z]+\{/,"}","")},"\\ca":/^\\ca(?:\s+|(?![a-zA-Z]))/,"\\x":/^(?:\\[a-zA-Z]+\s*|\\[_&{}%])/,orbital:/^(?:[0-9]{1,2}[spdfgh]|[0-9]{0,2}sp)(?=$|[^a-zA-Z])/,others:/^[\/~|]/,"\\frac{(...)}":function(t){return Gn.patterns.findObserveGroups(t,"\\frac{","","","}","{","","","}")},"\\overset{(...)}":function(t){return Gn.patterns.findObserveGroups(t,"\\overset{","","","}","{","","","}")},"\\underset{(...)}":function(t){return Gn.patterns.findObserveGroups(t,"\\underset{","","","}","{","","","}")},"\\underbrace{(...)}":function(t){return Gn.patterns.findObserveGroups(t,"\\underbrace{","","","}_","{","","","}")},"\\color{(...)}0":function(t){return Gn.patterns.findObserveGroups(t,"\\color{","","","}")},"\\color{(...)}{(...)}1":function(t){return Gn.patterns.findObserveGroups(t,"\\color{","","","}","{","","","}")},"\\color(...){(...)}2":function(t){return Gn.patterns.findObserveGroups(t,"\\color","\\","",/^(?=\{)/,"{","","","}")},"\\ce{(...)}":function(t){return Gn.patterns.findObserveGroups(t,"\\ce{","","","}")},oxidation$:/^(?:[+-][IVX]+|\\pm\s*0|\$\\pm\$\s*0)$/,"d-oxidation$":/^(?:[+-]?\s?[IVX]+|\\pm\s*0|\$\\pm\$\s*0)$/,"roman numeral":/^[IVX]+/,"1/2$":/^[+\-]?(?:[0-9]+|\$[a-z]\$|[a-z])\/[0-9]+(?:\$[a-z]\$|[a-z])?$/,amount:function(t){var e;if(e=t.match(/^(?:(?:(?:\([+\-]?[0-9]+\/[0-9]+\)|[+\-]?(?:[0-9]+|\$[a-z]\$|[a-z])\/[0-9]+|[+\-]?[0-9]+[.,][0-9]+|[+\-]?\.[0-9]+|[+\-]?[0-9]+)(?:[a-z](?=\s*[A-Z]))?)|[+\-]?[a-z](?=\s*[A-Z])|\+(?!\s))/),e)return{match_:e[0],remainder:t.substr(e[0].length)};var i=Gn.patterns.findObserveGroups(t,"","$","$","");return i&&(e=i.match_.match(/^\$(?:\(?[+\-]?(?:[0-9]*[a-z]?[+\-])?[0-9]*[a-z](?:[+\-][0-9]*[a-z]?)?\)?|\+|-)\$$/),e)?{match_:e[0],remainder:t.substr(e[0].length)}:null},amount2:function(t){return this.amount(t)},"(KV letters),":/^(?:[A-Z][a-z]{0,2}|i)(?=,)/,formula$:function(t){if(t.match(/^\([a-z]+\)$/))return null;var e=t.match(/^(?:[a-z]|(?:[0-9\ \+\-\,\.\(\)]+[a-z])+[0-9\ \+\-\,\.\(\)]*|(?:[a-z][0-9\ \+\-\,\.\(\)]+)+[a-z]?)$/);return e?{match_:e[0],remainder:t.substr(e[0].length)}:null},uprightEntities:/^(?:pH|pOH|pC|pK|iPr|iBu)(?=$|[^a-zA-Z])/,"/":/^\s*(\/)\s*/,"//":/^\s*(\/\/)\s*/,"*":/^\s*[*.]\s*/},findObserveGroups:function(t,e,i,n,r,o,s,a,l,g){var u=function(f,C){if(typeof C=="string")return f.indexOf(C)!==0?null:C;var A=f.match(C);return A?A[0]:null},c=function(f,C,A){for(var b=0;C<f.length;){var v=f.charAt(C),G=u(f.substr(C),A);if(G!==null&&b===0)return{endMatchBegin:C,endMatchEnd:C+G.length};if(v==="{")b++;else if(v==="}"){if(b===0)throw["ExtraCloseMissingOpen","Extra close brace or missing open brace"];b--}C++}return null},d=u(t,e);if(d===null||(t=t.substr(d.length),d=u(t,i),d===null))return null;var I=c(t,d.length,n||r);if(I===null)return null;var h=t.substring(0,n?I.endMatchEnd:I.endMatchBegin);if(o||s){var m=this.findObserveGroups(t.substr(I.endMatchEnd),o,s,a,l);if(m===null)return null;var p=[h,m.match_];return{match_:g?p.join(""):p,remainder:m.remainder}}else return{match_:h,remainder:t.substr(I.endMatchEnd)}},match_:function(t,e){var i=Gn.patterns.patterns[t];if(i===void 0)throw["MhchemBugP","mhchem bug P. Please report. ("+t+")"];if(typeof i=="function")return Gn.patterns.patterns[t](e);var n=e.match(i);if(n){var r;return n[2]?r=[n[1],n[2]]:n[1]?r=n[1]:r=n[0],{match_:r,remainder:e.substr(n[0].length)}}return null}},actions:{"a=":function(t,e){t.a=(t.a||"")+e},"b=":function(t,e){t.b=(t.b||"")+e},"p=":function(t,e){t.p=(t.p||"")+e},"o=":function(t,e){t.o=(t.o||"")+e},"q=":function(t,e){t.q=(t.q||"")+e},"d=":function(t,e){t.d=(t.d||"")+e},"rm=":function(t,e){t.rm=(t.rm||"")+e},"text=":function(t,e){t.text_=(t.text_||"")+e},insert:function(t,e,i){return{type_:i}},"insert+p1":function(t,e,i){return{type_:i,p1:e}},"insert+p1+p2":function(t,e,i){return{type_:i,p1:e[0],p2:e[1]}},copy:function(t,e){return e},rm:function(t,e){return{type_:"rm",p1:e||""}},text:function(t,e){return Gn.go(e,"text")},"{text}":function(t,e){var i=["{"];return Gn.concatArray(i,Gn.go(e,"text")),i.push("}"),i},"tex-math":function(t,e){return Gn.go(e,"tex-math")},"tex-math tight":function(t,e){return Gn.go(e,"tex-math tight")},bond:function(t,e,i){return{type_:"bond",kind_:i||e}},"color0-output":function(t,e){return{type_:"color0",color:e[0]}},ce:function(t,e){return Gn.go(e)},"1/2":function(t,e){var i=[];e.match(/^[+\-]/)&&(i.push(e.substr(0,1)),e=e.substr(1));var n=e.match(/^([0-9]+|\$[a-z]\$|[a-z])\/([0-9]+)(\$[a-z]\$|[a-z])?$/);return n[1]=n[1].replace(/\$/g,""),i.push({type_:"frac",p1:n[1],p2:n[2]}),n[3]&&(n[3]=n[3].replace(/\$/g,""),i.push({type_:"tex-math",p1:n[3]})),i},"9,9":function(t,e){return Gn.go(e,"9,9")}},createTransitions:function(t){var e,i,n,r,o={};for(e in t)for(i in t[e])for(n=i.split("|"),t[e][i].stateArray=n,r=0;r<n.length;r++)o[n[r]]=[];for(e in t)for(i in t[e])for(n=t[e][i].stateArray||[],r=0;r<n.length;r++){var s=t[e][i];if(s.action_){s.action_=[].concat(s.action_);for(var a=0;a<s.action_.length;a++)typeof s.action_[a]=="string"&&(s.action_[a]={type_:s.action_[a]})}else s.action_=[];for(var l=e.split("|"),g=0;g<l.length;g++)if(n[r]==="*")for(var u in o)o[u].push({pattern:l[g],task:s});else o[n[r]].push({pattern:l[g],task:s})}return o},stateMachines:{}};Gn.stateMachines={ce:{transitions:Gn.createTransitions({empty:{"*":{action_:"output"}},else:{"0|1|2":{action_:"beginsWithBond=false",revisit:!0,toContinue:!0}},oxidation$:{0:{action_:"oxidation-output"}},CMT:{r:{action_:"rdt=",nextState:"rt"},rd:{action_:"rqt=",nextState:"rdt"}},arrowUpDown:{"0|1|2|as":{action_:["sb=false","output","operator"],nextState:"1"}},uprightEntities:{"0|1|2":{action_:["o=","output"],nextState:"1"}},orbital:{"0|1|2|3":{action_:"o=",nextState:"o"}},"->":{"0|1|2|3":{action_:"r=",nextState:"r"},"a|as":{action_:["output","r="],nextState:"r"},"*":{action_:["output","r="],nextState:"r"}},"+":{o:{action_:"d= kv",nextState:"d"},"d|D":{action_:"d=",nextState:"d"},q:{action_:"d=",nextState:"qd"},"qd|qD":{action_:"d=",nextState:"qd"},dq:{action_:["output","d="],nextState:"d"},3:{action_:["sb=false","output","operator"],nextState:"0"}},amount:{"0|2":{action_:"a=",nextState:"a"}},"pm-operator":{"0|1|2|a|as":{action_:["sb=false","output",{type_:"operator",option:"\\pm"}],nextState:"0"}},operator:{"0|1|2|a|as":{action_:["sb=false","output","operator"],nextState:"0"}},"-$":{"o|q":{action_:["charge or bond","output"],nextState:"qd"},d:{action_:"d=",nextState:"d"},D:{action_:["output",{type_:"bond",option:"-"}],nextState:"3"},q:{action_:"d=",nextState:"qd"},qd:{action_:"d=",nextState:"qd"},"qD|dq":{action_:["output",{type_:"bond",option:"-"}],nextState:"3"}},"-9":{"3|o":{action_:["output",{type_:"insert",option:"hyphen"}],nextState:"3"}},"- orbital overlap":{o:{action_:["output",{type_:"insert",option:"hyphen"}],nextState:"2"},d:{action_:["output",{type_:"insert",option:"hyphen"}],nextState:"2"}},"-":{"0|1|2":{action_:[{type_:"output",option:1},"beginsWithBond=true",{type_:"bond",option:"-"}],nextState:"3"},3:{action_:{type_:"bond",option:"-"}},a:{action_:["output",{type_:"insert",option:"hyphen"}],nextState:"2"},as:{action_:[{type_:"output",option:2},{type_:"bond",option:"-"}],nextState:"3"},b:{action_:"b="},o:{action_:{type_:"- after o/d",option:!1},nextState:"2"},q:{action_:{type_:"- after o/d",option:!1},nextState:"2"},"d|qd|dq":{action_:{type_:"- after o/d",option:!0},nextState:"2"},"D|qD|p":{action_:["output",{type_:"bond",option:"-"}],nextState:"3"}},amount2:{"1|3":{action_:"a=",nextState:"a"}},letters:{"0|1|2|3|a|as|b|p|bp|o":{action_:"o=",nextState:"o"},"q|dq":{action_:["output","o="],nextState:"o"},"d|D|qd|qD":{action_:"o after d",nextState:"o"}},digits:{o:{action_:"q=",nextState:"q"},"d|D":{action_:"q=",nextState:"dq"},q:{action_:["output","o="],nextState:"o"},a:{action_:"o=",nextState:"o"}},"space A":{"b|p|bp":{}},space:{a:{nextState:"as"},0:{action_:"sb=false"},"1|2":{action_:"sb=true"},"r|rt|rd|rdt|rdq":{action_:"output",nextState:"0"},"*":{action_:["output","sb=true"],nextState:"1"}},"1st-level escape":{"1|2":{action_:["output",{type_:"insert+p1",option:"1st-level escape"}]},"*":{action_:["output",{type_:"insert+p1",option:"1st-level escape"}],nextState:"0"}},"[(...)]":{"r|rt":{action_:"rd=",nextState:"rd"},"rd|rdt":{action_:"rq=",nextState:"rdq"}},"...":{"o|d|D|dq|qd|qD":{action_:["output",{type_:"bond",option:"..."}],nextState:"3"},"*":{action_:[{type_:"output",option:1},{type_:"insert",option:"ellipsis"}],nextState:"1"}},". |* ":{"*":{action_:["output",{type_:"insert",option:"addition compound"}],nextState:"1"}},"state of aggregation $":{"*":{action_:["output","state of aggregation"],nextState:"1"}},"{[(":{"a|as|o":{action_:["o=","output","parenthesisLevel++"],nextState:"2"},"0|1|2|3":{action_:["o=","output","parenthesisLevel++"],nextState:"2"},"*":{action_:["output","o=","output","parenthesisLevel++"],nextState:"2"}},")]}":{"0|1|2|3|b|p|bp|o":{action_:["o=","parenthesisLevel--"],nextState:"o"},"a|as|d|D|q|qd|qD|dq":{action_:["output","o=","parenthesisLevel--"],nextState:"o"}},", ":{"*":{action_:["output","comma"],nextState:"0"}},"^_":{"*":{}},"^{(...)}|^($...$)":{"0|1|2|as":{action_:"b=",nextState:"b"},p:{action_:"b=",nextState:"bp"},"3|o":{action_:"d= kv",nextState:"D"},q:{action_:"d=",nextState:"qD"},"d|D|qd|qD|dq":{action_:["output","d="],nextState:"D"}},"^a|^\\x{}{}|^\\x{}|^\\x|'":{"0|1|2|as":{action_:"b=",nextState:"b"},p:{action_:"b=",nextState:"bp"},"3|o":{action_:"d= kv",nextState:"d"},q:{action_:"d=",nextState:"qd"},"d|qd|D|qD":{action_:"d="},dq:{action_:["output","d="],nextState:"d"}},"_{(state of aggregation)}$":{"d|D|q|qd|qD|dq":{action_:["output","q="],nextState:"q"}},"_{(...)}|_($...$)|_9|_\\x{}{}|_\\x{}|_\\x":{"0|1|2|as":{action_:"p=",nextState:"p"},b:{action_:"p=",nextState:"bp"},"3|o":{action_:"q=",nextState:"q"},"d|D":{action_:"q=",nextState:"dq"},"q|qd|qD|dq":{action_:["output","q="],nextState:"q"}},"=<>":{"0|1|2|3|a|as|o|q|d|D|qd|qD|dq":{action_:[{type_:"output",option:2},"bond"],nextState:"3"}},"#":{"0|1|2|3|a|as|o":{action_:[{type_:"output",option:2},{type_:"bond",option:"#"}],nextState:"3"}},"{}":{"*":{action_:{type_:"output",option:1},nextState:"1"}},"{...}":{"0|1|2|3|a|as|b|p|bp":{action_:"o=",nextState:"o"},"o|d|D|q|qd|qD|dq":{action_:["output","o="],nextState:"o"}},"$...$":{a:{action_:"a="},"0|1|2|3|as|b|p|bp|o":{action_:"o=",nextState:"o"},"as|o":{action_:"o="},"q|d|D|qd|qD|dq":{action_:["output","o="],nextState:"o"}},"\\bond{(...)}":{"*":{action_:[{type_:"output",option:2},"bond"],nextState:"3"}},"\\frac{(...)}":{"*":{action_:[{type_:"output",option:1},"frac-output"],nextState:"3"}},"\\overset{(...)}":{"*":{action_:[{type_:"output",option:2},"overset-output"],nextState:"3"}},"\\underset{(...)}":{"*":{action_:[{type_:"output",option:2},"underset-output"],nextState:"3"}},"\\underbrace{(...)}":{"*":{action_:[{type_:"output",option:2},"underbrace-output"],nextState:"3"}},"\\color{(...)}{(...)}1|\\color(...){(...)}2":{"*":{action_:[{type_:"output",option:2},"color-output"],nextState:"3"}},"\\color{(...)}0":{"*":{action_:[{type_:"output",option:2},"color0-output"]}},"\\ce{(...)}":{"*":{action_:[{type_:"output",option:2},"ce"],nextState:"3"}},"\\,":{"*":{action_:[{type_:"output",option:1},"copy"],nextState:"1"}},"\\x{}{}|\\x{}|\\x":{"0|1|2|3|a|as|b|p|bp|o|c0":{action_:["o=","output"],nextState:"3"},"*":{action_:["output","o=","output"],nextState:"3"}},others:{"*":{action_:[{type_:"output",option:1},"copy"],nextState:"3"}},else2:{a:{action_:"a to o",nextState:"o",revisit:!0},as:{action_:["output","sb=true"],nextState:"1",revisit:!0},"r|rt|rd|rdt|rdq":{action_:["output"],nextState:"0",revisit:!0},"*":{action_:["output","copy"],nextState:"3"}}}),actions:{"o after d":function(t,e){var i;if((t.d||"").match(/^[0-9]+$/)){var n=t.d;t.d=void 0,i=this.output(t),t.b=n}else i=this.output(t);return Gn.actions["o="](t,e),i},"d= kv":function(t,e){t.d=e,t.dType="kv"},"charge or bond":function(t,e){if(t.beginsWithBond){var i=[];return Gn.concatArray(i,this.output(t)),Gn.concatArray(i,Gn.actions.bond(t,e,"-")),i}else t.d=e},"- after o/d":function(t,e,i){var n=Gn.patterns.match_("orbital",t.o||""),r=Gn.patterns.match_("one lowercase greek letter $",t.o||""),o=Gn.patterns.match_("one lowercase latin letter $",t.o||""),s=Gn.patterns.match_("$one lowercase latin letter$ $",t.o||""),a=e==="-"&&(n&&n.remainder===""||r||o||s);a&&!t.a&&!t.b&&!t.p&&!t.d&&!t.q&&!n&&o&&(t.o="$"+t.o+"$");var l=[];return a?(Gn.concatArray(l,this.output(t)),l.push({type_:"hyphen"})):(n=Gn.patterns.match_("digits",t.d||""),i&&n&&n.remainder===""?(Gn.concatArray(l,Gn.actions["d="](t,e)),Gn.concatArray(l,this.output(t))):(Gn.concatArray(l,this.output(t)),Gn.concatArray(l,Gn.actions.bond(t,e,"-")))),l},"a to o":function(t){t.o=t.a,t.a=void 0},"sb=true":function(t){t.sb=!0},"sb=false":function(t){t.sb=!1},"beginsWithBond=true":function(t){t.beginsWithBond=!0},"beginsWithBond=false":function(t){t.beginsWithBond=!1},"parenthesisLevel++":function(t){t.parenthesisLevel++},"parenthesisLevel--":function(t){t.parenthesisLevel--},"state of aggregation":function(t,e){return{type_:"state of aggregation",p1:Gn.go(e,"o")}},comma:function(t,e){var i=e.replace(/\s*$/,""),n=i!==e;return n&&t.parenthesisLevel===0?{type_:"comma enumeration L",p1:i}:{type_:"comma enumeration M",p1:i}},output:function(t,e,i){var n;if(!t.r)n=[],!t.a&&!t.b&&!t.p&&!t.o&&!t.q&&!t.d&&!i||(t.sb&&n.push({type_:"entitySkip"}),!t.o&&!t.q&&!t.d&&!t.b&&!t.p&&i!==2?(t.o=t.a,t.a=void 0):!t.o&&!t.q&&!t.d&&(t.b||t.p)?(t.o=t.a,t.d=t.b,t.q=t.p,t.a=t.b=t.p=void 0):t.o&&t.dType==="kv"&&Gn.patterns.match_("d-oxidation$",t.d||"")?t.dType="oxidation":t.o&&t.dType==="kv"&&!t.q&&(t.dType=void 0),n.push({type_:"chemfive",a:Gn.go(t.a,"a"),b:Gn.go(t.b,"bd"),p:Gn.go(t.p,"pq"),o:Gn.go(t.o,"o"),q:Gn.go(t.q,"pq"),d:Gn.go(t.d,t.dType==="oxidation"?"oxidation":"bd"),dType:t.dType}));else{var r;t.rdt==="M"?r=Gn.go(t.rd,"tex-math"):t.rdt==="T"?r=[{type_:"text",p1:t.rd||""}]:r=Gn.go(t.rd);var o;t.rqt==="M"?o=Gn.go(t.rq,"tex-math"):t.rqt==="T"?o=[{type_:"text",p1:t.rq||""}]:o=Gn.go(t.rq),n={type_:"arrow",r:t.r,rd:r,rq:o}}for(var s in t)s!=="parenthesisLevel"&&s!=="beginsWithBond"&&delete t[s];return n},"oxidation-output":function(t,e){var i=["{"];return Gn.concatArray(i,Gn.go(e,"oxidation")),i.push("}"),i},"frac-output":function(t,e){return{type_:"frac-ce",p1:Gn.go(e[0]),p2:Gn.go(e[1])}},"overset-output":function(t,e){return{type_:"overset",p1:Gn.go(e[0]),p2:Gn.go(e[1])}},"underset-output":function(t,e){return{type_:"underset",p1:Gn.go(e[0]),p2:Gn.go(e[1])}},"underbrace-output":function(t,e){return{type_:"underbrace",p1:Gn.go(e[0]),p2:Gn.go(e[1])}},"color-output":function(t,e){return{type_:"color",color1:e[0],color2:Gn.go(e[1])}},"r=":function(t,e){t.r=e},"rdt=":function(t,e){t.rdt=e},"rd=":function(t,e){t.rd=e},"rqt=":function(t,e){t.rqt=e},"rq=":function(t,e){t.rq=e},operator:function(t,e,i){return{type_:"operator",kind_:i||e}}}},a:{transitions:Gn.createTransitions({empty:{"*":{}},"1/2$":{0:{action_:"1/2"}},else:{0:{nextState:"1",revisit:!0}},"$(...)$":{"*":{action_:"tex-math tight",nextState:"1"}},",":{"*":{action_:{type_:"insert",option:"commaDecimal"}}},else2:{"*":{action_:"copy"}}}),actions:{}},o:{transitions:Gn.createTransitions({empty:{"*":{}},"1/2$":{0:{action_:"1/2"}},else:{0:{nextState:"1",revisit:!0}},letters:{"*":{action_:"rm"}},"\\ca":{"*":{action_:{type_:"insert",option:"circa"}}},"\\x{}{}|\\x{}|\\x":{"*":{action_:"copy"}},"${(...)}$|$(...)$":{"*":{action_:"tex-math"}},"{(...)}":{"*":{action_:"{text}"}},else2:{"*":{action_:"copy"}}}),actions:{}},text:{transitions:Gn.createTransitions({empty:{"*":{action_:"output"}},"{...}":{"*":{action_:"text="}},"${(...)}$|$(...)$":{"*":{action_:"tex-math"}},"\\greek":{"*":{action_:["output","rm"]}},"\\,|\\x{}{}|\\x{}|\\x":{"*":{action_:["output","copy"]}},else:{"*":{action_:"text="}}}),actions:{output:function(t){if(t.text_){var e={type_:"text",p1:t.text_};for(var i in t)delete t[i];return e}}}},pq:{transitions:Gn.createTransitions({empty:{"*":{}},"state of aggregation $":{"*":{action_:"state of aggregation"}},i$:{0:{nextState:"!f",revisit:!0}},"(KV letters),":{0:{action_:"rm",nextState:"0"}},formula$:{0:{nextState:"f",revisit:!0}},"1/2$":{0:{action_:"1/2"}},else:{0:{nextState:"!f",revisit:!0}},"${(...)}$|$(...)$":{"*":{action_:"tex-math"}},"{(...)}":{"*":{action_:"text"}},"a-z":{f:{action_:"tex-math"}},letters:{"*":{action_:"rm"}},"-9.,9":{"*":{action_:"9,9"}},",":{"*":{action_:{type_:"insert+p1",option:"comma enumeration S"}}},"\\color{(...)}{(...)}1|\\color(...){(...)}2":{"*":{action_:"color-output"}},"\\color{(...)}0":{"*":{action_:"color0-output"}},"\\ce{(...)}":{"*":{action_:"ce"}},"\\,|\\x{}{}|\\x{}|\\x":{"*":{action_:"copy"}},else2:{"*":{action_:"copy"}}}),actions:{"state of aggregation":function(t,e){return{type_:"state of aggregation subscript",p1:Gn.go(e,"o")}},"color-output":function(t,e){return{type_:"color",color1:e[0],color2:Gn.go(e[1],"pq")}}}},bd:{transitions:Gn.createTransitions({empty:{"*":{}},x$:{0:{nextState:"!f",revisit:!0}},formula$:{0:{nextState:"f",revisit:!0}},else:{0:{nextState:"!f",revisit:!0}},"-9.,9 no missing 0":{"*":{action_:"9,9"}},".":{"*":{action_:{type_:"insert",option:"electron dot"}}},"a-z":{f:{action_:"tex-math"}},x:{"*":{action_:{type_:"insert",option:"KV x"}}},letters:{"*":{action_:"rm"}},"'":{"*":{action_:{type_:"insert",option:"prime"}}},"${(...)}$|$(...)$":{"*":{action_:"tex-math"}},"{(...)}":{"*":{action_:"text"}},"\\color{(...)}{(...)}1|\\color(...){(...)}2":{"*":{action_:"color-output"}},"\\color{(...)}0":{"*":{action_:"color0-output"}},"\\ce{(...)}":{"*":{action_:"ce"}},"\\,|\\x{}{}|\\x{}|\\x":{"*":{action_:"copy"}},else2:{"*":{action_:"copy"}}}),actions:{"color-output":function(t,e){return{type_:"color",color1:e[0],color2:Gn.go(e[1],"bd")}}}},oxidation:{transitions:Gn.createTransitions({empty:{"*":{}},"roman numeral":{"*":{action_:"roman-numeral"}},"${(...)}$|$(...)$":{"*":{action_:"tex-math"}},else:{"*":{action_:"copy"}}}),actions:{"roman-numeral":function(t,e){return{type_:"roman numeral",p1:e||""}}}},"tex-math":{transitions:Gn.createTransitions({empty:{"*":{action_:"output"}},"\\ce{(...)}":{"*":{action_:["output","ce"]}},"{...}|\\,|\\x{}{}|\\x{}|\\x":{"*":{action_:"o="}},else:{"*":{action_:"o="}}}),actions:{output:function(t){if(t.o){var e={type_:"tex-math",p1:t.o};for(var i in t)delete t[i];return e}}}},"tex-math tight":{transitions:Gn.createTransitions({empty:{"*":{action_:"output"}},"\\ce{(...)}":{"*":{action_:["output","ce"]}},"{...}|\\,|\\x{}{}|\\x{}|\\x":{"*":{action_:"o="}},"-|+":{"*":{action_:"tight operator"}},else:{"*":{action_:"o="}}}),actions:{"tight operator":function(t,e){t.o=(t.o||"")+"{"+e+"}"},output:function(t){if(t.o){var e={type_:"tex-math",p1:t.o};for(var i in t)delete t[i];return e}}}},"9,9":{transitions:Gn.createTransitions({empty:{"*":{}},",":{"*":{action_:"comma"}},else:{"*":{action_:"copy"}}}),actions:{comma:function(){return{type_:"commaDecimal"}}}},pu:{transitions:Gn.createTransitions({empty:{"*":{action_:"output"}},space$:{"*":{action_:["output","space"]}},"{[(|)]}":{"0|a":{action_:"copy"}},"(-)(9)^(-9)":{0:{action_:"number^",nextState:"a"}},"(-)(9.,9)(e)(99)":{0:{action_:"enumber",nextState:"a"}},space:{"0|a":{}},"pm-operator":{"0|a":{action_:{type_:"operator",option:"\\pm"},nextState:"0"}},operator:{"0|a":{action_:"copy",nextState:"0"}},"//":{d:{action_:"o=",nextState:"/"}},"/":{d:{action_:"o=",nextState:"/"}},"{...}|else":{"0|d":{action_:"d=",nextState:"d"},a:{action_:["space","d="],nextState:"d"},"/|q":{action_:"q=",nextState:"q"}}}),actions:{enumber:function(t,e){var i=[];return e[0]==="+-"||e[0]==="+/-"?i.push("\\pm "):e[0]&&i.push(e[0]),e[1]&&(Gn.concatArray(i,Gn.go(e[1],"pu-9,9")),e[2]&&(e[2].match(/[,.]/)?Gn.concatArray(i,Gn.go(e[2],"pu-9,9")):i.push(e[2])),(e[3]||e[4])&&(e[3]==="e"||e[4]==="*"?i.push({type_:"cdot"}):i.push({type_:"times"}))),e[5]&&i.push("10^{"+e[5]+"}"),i},"number^":function(t,e){var i=[];return e[0]==="+-"||e[0]==="+/-"?i.push("\\pm "):e[0]&&i.push(e[0]),Gn.concatArray(i,Gn.go(e[1],"pu-9,9")),i.push("^{"+e[2]+"}"),i},operator:function(t,e,i){return{type_:"operator",kind_:i||e}},space:function(){return{type_:"pu-space-1"}},output:function(t){var e,i=Gn.patterns.match_("{(...)}",t.d||"");i&&i.remainder===""&&(t.d=i.match_);var n=Gn.patterns.match_("{(...)}",t.q||"");if(n&&n.remainder===""&&(t.q=n.match_),t.d&&(t.d=t.d.replace(/\u00B0C|\^oC|\^{o}C/g,"{}^{\\circ}C"),t.d=t.d.replace(/\u00B0F|\^oF|\^{o}F/g,"{}^{\\circ}F")),t.q){t.q=t.q.replace(/\u00B0C|\^oC|\^{o}C/g,"{}^{\\circ}C"),t.q=t.q.replace(/\u00B0F|\^oF|\^{o}F/g,"{}^{\\circ}F");var r={d:Gn.go(t.d,"pu"),q:Gn.go(t.q,"pu")};t.o==="//"?e={type_:"pu-frac",p1:r.d,p2:r.q}:(e=r.d,r.d.length>1||r.q.length>1?e.push({type_:" / "}):e.push({type_:"/"}),Gn.concatArray(e,r.q))}else e=Gn.go(t.d,"pu-2");for(var o in t)delete t[o];return e}}},"pu-2":{transitions:Gn.createTransitions({empty:{"*":{action_:"output"}},"*":{"*":{action_:["output","cdot"],nextState:"0"}},"\\x":{"*":{action_:"rm="}},space:{"*":{action_:["output","space"],nextState:"0"}},"^{(...)}|^(-1)":{1:{action_:"^(-1)"}},"-9.,9":{0:{action_:"rm=",nextState:"0"},1:{action_:"^(-1)",nextState:"0"}},"{...}|else":{"*":{action_:"rm=",nextState:"1"}}}),actions:{cdot:function(){return{type_:"tight cdot"}},"^(-1)":function(t,e){t.rm+="^{"+e+"}"},space:function(){return{type_:"pu-space-2"}},output:function(t){var e=[];if(t.rm){var i=Gn.patterns.match_("{(...)}",t.rm||"");i&&i.remainder===""?e=Gn.go(i.match_,"pu"):e={type_:"rm",p1:t.rm}}for(var n in t)delete t[n];return e}}},"pu-9,9":{transitions:Gn.createTransitions({empty:{0:{action_:"output-0"},o:{action_:"output-o"}},",":{0:{action_:["output-0","comma"],nextState:"o"}},".":{0:{action_:["output-0","copy"],nextState:"o"}},else:{"*":{action_:"text="}}}),actions:{comma:function(){return{type_:"commaDecimal"}},"output-0":function(t){var e=[];if(t.text_=t.text_||"",t.text_.length>4){var i=t.text_.length%3;i===0&&(i=3);for(var n=t.text_.length-3;n>0;n-=3)e.push(t.text_.substr(n,3)),e.push({type_:"1000 separator"});e.push(t.text_.substr(0,i)),e.reverse()}else e.push(t.text_);for(var r in t)delete t[r];return e},"output-o":function(t){var e=[];if(t.text_=t.text_||"",t.text_.length>4){for(var i=t.text_.length-3,n=0;n<i;n+=3)e.push(t.text_.substr(n,3)),e.push({type_:"1000 separator"});e.push(t.text_.substr(n))}else e.push(t.text_);for(var r in t)delete t[r];return e}}}};var _u={go:function(t,e){if(!t)return"";for(var i="",n=!1,r=0;r<t.length;r++){var o=t[r];typeof o=="string"?i+=o:(i+=_u._go2(o),o.type_==="1st-level escape"&&(n=!0))}return!e&&!n&&i&&(i="{"+i+"}"),i},_goInner:function(t){return t&&_u.go(t,!0)},_go2:function(t){var e;switch(t.type_){case"chemfive":e="";var i={a:_u._goInner(t.a),b:_u._goInner(t.b),p:_u._goInner(t.p),o:_u._goInner(t.o),q:_u._goInner(t.q),d:_u._goInner(t.d)};i.a&&(i.a.match(/^[+\-]/)&&(i.a="{"+i.a+"}"),e+=i.a+"\\,"),(i.b||i.p)&&(e+="{\\vphantom{X}}",e+="^{\\hphantom{"+(i.b||"")+"}}_{\\hphantom{"+(i.p||"")+"}}",e+="{\\vphantom{X}}",e+="^{\\smash[t]{\\vphantom{2}}\\llap{"+(i.b||"")+"}}",e+="_{\\vphantom{2}\\llap{\\smash[t]{"+(i.p||"")+"}}}"),i.o&&(i.o.match(/^[+\-]/)&&(i.o="{"+i.o+"}"),e+=i.o),t.dType==="kv"?((i.d||i.q)&&(e+="{\\vphantom{X}}"),i.d&&(e+="^{"+i.d+"}"),i.q&&(e+="_{\\smash[t]{"+i.q+"}}")):t.dType==="oxidation"?(i.d&&(e+="{\\vphantom{X}}",e+="^{"+i.d+"}"),i.q&&(e+="{\\vphantom{X}}",e+="_{\\smash[t]{"+i.q+"}}")):(i.q&&(e+="{\\vphantom{X}}",e+="_{\\smash[t]{"+i.q+"}}"),i.d&&(e+="{\\vphantom{X}}",e+="^{"+i.d+"}"));break;case"rm":e="\\mathrm{"+t.p1+"}";break;case"text":t.p1.match(/[\^_]/)?(t.p1=t.p1.replace(" ","~").replace("-","\\text{-}"),e="\\mathrm{"+t.p1+"}"):e="\\text{"+t.p1+"}";break;case"roman numeral":e="\\mathrm{"+t.p1+"}";break;case"state of aggregation":e="\\mskip2mu "+_u._goInner(t.p1);break;case"state of aggregation subscript":e="\\mskip1mu "+_u._goInner(t.p1);break;case"bond":if(e=_u._getBond(t.kind_),!e)throw["MhchemErrorBond","mhchem Error. Unknown bond type ("+t.kind_+")"];break;case"frac":var n="\\frac{"+t.p1+"}{"+t.p2+"}";e="\\mathchoice{\\textstyle"+n+"}{"+n+"}{"+n+"}{"+n+"}";break;case"pu-frac":var r="\\frac{"+_u._goInner(t.p1)+"}{"+_u._goInner(t.p2)+"}";e="\\mathchoice{\\textstyle"+r+"}{"+r+"}{"+r+"}{"+r+"}";break;case"tex-math":e=t.p1+" ";break;case"frac-ce":e="\\frac{"+_u._goInner(t.p1)+"}{"+_u._goInner(t.p2)+"}";break;case"overset":e="\\overset{"+_u._goInner(t.p1)+"}{"+_u._goInner(t.p2)+"}";break;case"underset":e="\\underset{"+_u._goInner(t.p1)+"}{"+_u._goInner(t.p2)+"}";break;case"underbrace":e="\\underbrace{"+_u._goInner(t.p1)+"}_{"+_u._goInner(t.p2)+"}";break;case"color":e="{\\color{"+t.color1+"}{"+_u._goInner(t.color2)+"}}";break;case"color0":e="\\color{"+t.color+"}";break;case"arrow":var o={rd:_u._goInner(t.rd),rq:_u._goInner(t.rq)},s=_u._getArrow(t.r);o.rd||o.rq?t.r==="<=>"||t.r==="<=>>"||t.r==="<<=>"||t.r==="<-->"?(s="\\long"+s,o.rd&&(s="\\overset{"+o.rd+"}{"+s+"}"),o.rq&&(t.r==="<-->"?s="\\underset{\\lower2mu{"+o.rq+"}}{"+s+"}":s="\\underset{\\lower6mu{"+o.rq+"}}{"+s+"}"),s=" {}\\mathrel{"+s+"}{} "):(o.rq&&(s+="[{"+o.rq+"}]"),s+="{"+o.rd+"}",s=" {}\\mathrel{\\x"+s+"}{} "):s=" {}\\mathrel{\\long"+s+"}{} ",e=s;break;case"operator":e=_u._getOperator(t.kind_);break;case"1st-level escape":e=t.p1+" ";break;case"space":e=" ";break;case"entitySkip":e="~";break;case"pu-space-1":e="~";break;case"pu-space-2":e="\\mkern3mu ";break;case"1000 separator":e="\\mkern2mu ";break;case"commaDecimal":e="{,}";break;case"comma enumeration L":e="{"+t.p1+"}\\mkern6mu ";break;case"comma enumeration M":e="{"+t.p1+"}\\mkern3mu ";break;case"comma enumeration S":e="{"+t.p1+"}\\mkern1mu ";break;case"hyphen":e="\\text{-}";break;case"addition compound":e="\\,{\\cdot}\\,";break;case"electron dot":e="\\mkern1mu \\bullet\\mkern1mu ";break;case"KV x":e="{\\times}";break;case"prime":e="\\prime ";break;case"cdot":e="\\cdot ";break;case"tight cdot":e="\\mkern1mu{\\cdot}\\mkern1mu ";break;case"times":e="\\times ";break;case"circa":e="{\\sim}";break;case"^":e="uparrow";break;case"v":e="downarrow";break;case"ellipsis":e="\\ldots ";break;case"/":e="/";break;case" / ":e="\\,/\\,";break;default:throw["MhchemBugT","mhchem bug T. Please report."]}return e},_getArrow:function(t){switch(t){case"->":return"rightarrow";case"→":return"rightarrow";case"⟶":return"rightarrow";case"<-":return"leftarrow";case"<->":return"leftrightarrow";case"<-->":return"leftrightarrows";case"<=>":return"rightleftharpoons";case"⇌":return"rightleftharpoons";case"<=>>":return"Rightleftharpoons";case"<<=>":return"Leftrightharpoons";default:throw["MhchemBugT","mhchem bug T. Please report."]}},_getBond:function(t){switch(t){case"-":return"{-}";case"1":return"{-}";case"=":return"{=}";case"2":return"{=}";case"#":return"{\\equiv}";case"3":return"{\\equiv}";case"~":return"{\\tripledash}";case"~-":return"{\\rlap{\\lower.1em{-}}\\raise.1em{\\tripledash}}";case"~=":return"{\\rlap{\\lower.2em{-}}\\rlap{\\raise.2em{\\tripledash}}-}";case"~--":return"{\\rlap{\\lower.2em{-}}\\rlap{\\raise.2em{\\tripledash}}-}";case"-~-":return"{\\rlap{\\lower.2em{-}}\\rlap{\\raise.2em{-}}\\tripledash}";case"...":return"{{\\cdot}{\\cdot}{\\cdot}}";case"....":return"{{\\cdot}{\\cdot}{\\cdot}{\\cdot}}";case"->":return"{\\rightarrow}";case"<-":return"{\\leftarrow}";case"<":return"{<}";case">":return"{>}";default:throw["MhchemBugT","mhchem bug T. Please report."]}},_getOperator:function(t){switch(t){case"+":return" {}+{} ";case"-":return" {}-{} ";case"=":return" {}={} ";case"<":return" {}<{} ";case">":return" {}>{} ";case"<<":return" {}\\ll{} ";case">>":return" {}\\gg{} ";case"\\pm":return" {}\\pm{} ";case"\\approx":return" {}\\approx{} ";case"$\\approx$":return" {}\\approx{} ";case"v":return" \\downarrow{} ";case"(v)":return" \\downarrow{} ";case"^":return" \\uparrow{} ";case"(^)":return" \\uparrow{} ";default:throw["MhchemBugT","mhchem bug T. Please report."]}}},aOi=class lOi extends $i{constructor(e){super(ui(Xt({},e),{type:"delim"})),this.value=e.delim,this.size=e.size}static fromJson(e){return new lOi(e)}toJson(){return ui(Xt({},super.toJson()),{delim:this.value,size:this.size})}render(e){return new Hn(this.value,{type:"middle"})}_serialize(e){if(!(e.expandMacro||e.skipStyles||e.skipPlaceholders)&&typeof this.verbatimLatex=="string")return this.verbatimLatex;let i=ap(this.command,this.mode);return i!=null&&i.serialize?i.serialize(this,e):Rg(this.command,this.value)}},gOi=class uOi extends $i{constructor(e){super(ui(Xt({},e),{type:"sizeddelim",value:e.delim})),this.delimType=e.delimType,this.size=e.size}static fromJson(e){return new uOi(e)}toJson(){return ui(Xt({},super.toJson()),{delim:this.value,size:this.size,delimType:this.delimType})}render(e){let i=xjr(this.value,this.size,e,{classes:{open:"ML__open",close:"ML__close"}[this.delimType],type:this.delimType,isSelected:this.isSelected});return i?(i=this.bind(e,i),this.caret&&(i.caret=this.caret),i):null}_serialize(e){if(!(e.expandMacro||e.skipStyles||e.skipPlaceholders)&&typeof this.verbatimLatex=="string")return this.verbatimLatex;let i=ap(this.command,this.mode);return i!=null&&i.serialize?i.serialize(this,e):Rg(this.command,this.value)}};
var npe=class cOi extends $i{constructor(e,i,n,r){var o,s,a,l,g,u;super({type:"enclose",command:e,style:r.style}),this.body=i,n.updiagonalarrow&&(n.updiagonalstrike=!1),n.box&&(n.left=!1,n.right=!1,n.bottom=!1,n.top=!1),this.notation=n,this.shadow=(o=r.shadow)!=null?o:"none",this.strokeWidth=(s=H_r(r.strokeWidth))!=null?s:"0.06em",this.strokeStyle=/^(solid|dashed|dotted|double|none)$/.test((a=r.strokeStyle)!=null?a:"")?r.strokeStyle:"solid",this.svgStrokeStyle=r.svgStrokeStyle,this.strokeColor=(l=Kde(r.strokeColor))!=null?l:"currentColor",this.backgroundcolor=(g=Kde(r.backgroundcolor))!=null?g:"transparent",this.borderStyle=(u=fji(r.borderStyle))!=null?u:`${this.strokeWidth} ${this.strokeStyle} ${this.strokeColor}`,this.padding=r.padding,this.captureSelection=!1}static fromJson(e){return new cOi(e.command,e.body,e.notation,e)}toJson(){return ui(Xt({},super.toJson()),{notation:this.notation,shadow:this.shadow,strokeWidth:this.strokeWidth,strokeStyle:this.strokeStyle,svgStrokeStyle:this.svgStrokeStyle,strokeColor:this.strokeColor,borderStyle:this.borderStyle,padding:this.padding})}_serialize(e){var i;if(!(e.expandMacro||e.skipStyles||e.skipPlaceholders)&&typeof this.verbatimLatex=="string")return this.verbatimLatex;let n=ap(this.command,this.mode);if(n!=null&&n.serialize)return n.serialize(this,e);let r=(i=this.command)!=null?i:"";if(this.command==="\\enclose"){r+="{"+Object.keys(this.notation).join(" ")+"}";let o="",s="";this.backgroundcolor&&this.backgroundcolor!=="transparent"&&(o+=s+'mathbackground="'+this.backgroundcolor+'"',s=","),this.shadow&&this.shadow!=="auto"&&(o+=s+'shadow="'+this.shadow+'"',s=","),this.strokeWidth||this.strokeStyle!=="solid"?(o+=s+this.borderStyle,s=","):this.strokeColor&&this.strokeColor!=="currentColor"&&(o+=s+'mathcolor="'+this.strokeColor+'"',s=","),o&&(r+=`[${o}]`)}return Rg(r,this.bodyToLatex(e))}render(e){var i,n,r,o;let s=new $a({parent:e},this.style),a=$i.createBox(s,this.body);if(!a)return null;let l=Ejr(this.borderStyle),g=s.toEm(!this.padding||this.padding==="auto"?{register:"fboxsep"}:{string:this.padding});a.setStyle("position","relative"),a.setStyle("display","inline-block"),a.setStyle("height",a.height+a.depth,"em"),a.setStyle("width",a.width,"em");let u=new Hn(null,{classes:"ML__notation"}),c=a.height+a.depth+2*g,d=a.width+2*g,I="",h=Math.min(g*.2,.05);if(this.notation.horizontalstrike){let f=2*g+a.height-PR/2;I+=this.line((g+h).toString(),f.toString(),(g+a.width-h).toString(),f.toString())}if(this.notation.verticalstrike){let f=g+a.width/2;I+=this.line(f.toString(),(g+h).toString(),f.toString(),(c-g-h).toString())}if(this.notation.updiagonalstrike&&(I+=this.line((g+h).toString(),(c-g-h).toString(),(g+a.width-h).toString(),(g+h).toString())),this.notation.downdiagonalstrike&&(I+=this.line((g+h).toString(),(g+h).toString(),(g+a.width-h).toString(),(c-g-h).toString())),this.notation.updiagonalarrow){I+=this.line(g.toString(),(2*g+a.depth+a.height).toString(),(g+a.width).toString(),g.toString());let f=.03*Math.sqrt(d*d+c*c)*1,C=a.width*f,A=(a.depth+a.height)*f,b=g+a.width,v=g;v+A-.4*C<0&&(v=.4*C-A),I+='<polygon points="',I+=`${b},${v} ${b-C-.4*A},${v+A-.4*C} `,I+=`${b-.7*C},${v+.7*A} ${b-C+.4*A},${v+A+.4*C} `,I+=`${b},${v}`,I+=`" stroke='none' fill="${Aie((i=this.strokeColor)!=null?i:"")}"`,I+="/>"}let m=0;if(this.notation.phasorangle){let f=fii(s),C=(a.height+a.depth+2*f+2*g).toString(),A=(a.height+a.depth)/2;I+=this.line(g.toString(),C,(g+A+a.width).toString(),C),I+=this.line(g.toString(),C,(g+A).toString(),(g-f).toString()),c+=f,m=A,a.left+=c/2-g}if(this.notation.longdiv){let f=fii(s);c+=f,I+=this.line(g.toString(),g.toString(),(g+a.width).toString(),g.toString());let C=.3;m=C+f,a.left+=C+f,a.setTop(g+f),I+='<path d="',I+=`M ${g} ${g}  a${C} ${(a.depth+a.height+2*f)/2}, 0, 1, 1, 0 ${a.depth+a.height+2*f} "`,I+=` stroke-width="${Jjr(s)}" stroke="${Aie((n=this.strokeColor)!=null?n:"")}" fill="none"`,I+="/>"}if(u.width=a.width+2*g+m,u.height=a.height+2*g,u.depth=a.depth,u.setStyle("box-sizing","border-box"),u.setStyle("left",`calc(-1 * ${l} - ${g}em)`),u.setStyle("height",`calc( ${a.height+a.depth+2*g}em + ${l})`),u.setStyle("top","0em"),u.setStyle("width",`calc(${a.width+2*g}em + ${l})`),this.backgroundcolor&&u.setStyle("background-color",this.backgroundcolor),this.notation.box&&u.setStyle("border",this.borderStyle),this.notation.actuarial&&(u.setStyle("border-top",this.borderStyle),u.setStyle("border-right",this.borderStyle)),this.notation.madruwb&&(u.setStyle("border-bottom",this.borderStyle),u.setStyle("border-right",this.borderStyle)),this.notation.roundedbox&&(u.setStyle("border-radius","8px"),u.setStyle("border",this.borderStyle)),this.notation.circle&&(u.setStyle("border-radius","50%"),u.setStyle("border",this.borderStyle)),this.notation.top&&u.setStyle("border-top",this.borderStyle),this.notation.left&&u.setStyle("border-left",this.borderStyle),this.notation.right&&u.setStyle("border-right",this.borderStyle),this.notation.bottom&&u.setStyle("border-bottom",this.borderStyle),I){if(this.shadow==="auto")u.svgFilter="drop-shadow(0 0 .5px rgba(255, 255, 255, .7)) drop-shadow(1px 1px 2px #333)";else if(this.shadow&&this.shadow!=="none"){let C=T_r(this.shadow);C&&(u.svgFilter=`drop-shadow(${C})`)}let f=` stroke-width="${Aie((r=this.strokeWidth)!=null?r:"")}" stroke="${Aie((o=this.strokeColor)!=null?o:"")}"`;f+=' stroke-linecap="round"',this.svgStrokeStyle&&(f+=` stroke-dasharray="${Aie(this.svgStrokeStyle)}"`),u.svgStyle=f,u.svgOverlay=I}let p=new Hn([u,a]);return p.setStyle("position","relative"),p.setStyle("height",`${Math.floor(100*(u.depth+u.height))/100}em`),p.setStyle("display","inline-block"),p.height=u.height,p.depth=u.depth,p.width=u.width-2*g,p.left=g,p.right=g,this.caret&&(p.caret=this.caret),p.wrap(s)}line(e,i,n,r){return`<line x1="${Cve(e)}"  y1="${Cve(i)}" x2="${Cve(n)}" y2="${Cve(r)}" vector-effect="non-scaling-stroke"></line>`}};



var s1e={fractionNavigationOrder:"numerator-denominator"},hX=class dOi extends $i{constructor(e,i,n){var r,o,s;super(ui(Xt({},n),{type:"genfrac",displayContainsHighlight:!0})),this.above=e,this.below=i,this.hasBarLine=(r=n?.hasBarLine)!=null?r:!0,this.continuousFraction=(o=n?.continuousFraction)!=null?o:!1,this.align=(s=n?.align)!=null?s:"center",this.numerPrefix=n?.numerPrefix,this.denomPrefix=n?.denomPrefix,this.mathstyleName=n?.mathstyleName,this.leftDelim=n?.leftDelim,this.rightDelim=n?.rightDelim,this.barThickness=n?.barThickness}static fromJson(e){return new dOi(e.above,e.below,e)}toJson(){let e={};return this.continuousFraction&&(e.continuousFraction=!0),this.align!=="center"&&(e.align=this.align),this.numerPrefix&&(e.numerPrefix=this.numerPrefix),this.denomPrefix&&(e.denomPrefix=this.denomPrefix),this.leftDelim&&(e.leftDelim=this.leftDelim),this.rightDelim&&(e.rightDelim=this.rightDelim),this.hasBarLine||(e.hasBarLine=!1),this.barThickness&&(e.barThickness=this.barThickness),this.mathstyleName&&(e.mathstyleName=this.mathstyleName),Xt(Xt({},super.toJson()),e)}get children(){if(this._children)return this._children;let e=[];if(s1e.fractionNavigationOrder==="denominator-numerator"){for(let i of this.below)e.push(...i.children),e.push(i);for(let i of this.above)e.push(...i.children),e.push(i)}else{for(let i of this.above)e.push(...i.children),e.push(i);for(let i of this.below)e.push(...i.children),e.push(i)}return this._children=e,e}render(e){var i,n;let r=new $a({parent:e,mathstyle:this.mathstyleName},this.style),o=r.metrics,s=new $a({parent:r,mathstyle:this.continuousFraction?"":"numerator"},this.style),a=this.numerPrefix?new Hn([new Hn(this.numerPrefix),$i.createBox(s,this.above)],{isTight:s.isTight,type:"ignore"}):(i=$i.createBox(s,this.above,{type:"ignore"}))!=null?i:new Hn(null,{type:"ignore"}),l=new $a({parent:r,mathstyle:this.continuousFraction?"":"denominator"},this.style),g=this.denomPrefix?new Hn([new Hn(this.denomPrefix),$i.createBox(l,this.below,{type:"ignore"})]):(n=$i.createBox(l,this.below,{type:"ignore"}))!=null?n:new Hn(null,{type:"ignore"}),u=0;this.hasBarLine&&(u=this.barThickness?r.toEm(this.barThickness):o.defaultRuleThickness);let c,d=0,I;r.isDisplayStyle?(c=s.metrics.num1,d=u>0?3*u:7*u,I=l.metrics.denom1):(u>0?(c=s.metrics.num2,d=u):(c=s.metrics.num3,d=3*o.defaultRuleThickness),I=l.metrics.denom2);let h=[];this.isSelected&&h.push("ML__selected");let m=a.depth,p=g.height,f;if(u<=0){let w=c-m-(p-I);w<d&&(c+=(d-w)/2,I+=(d-w)/2),f=new xh({individualShift:[{box:a,shift:-c,classes:[...h,Ave(this.align)]},{box:g,shift:I,classes:[...h,Ave(this.align)]}]}).wrap(r)}else{let w=new Hn(null,{classes:"ML__frac-line",mode:this.mode,style:this.style});w.softWidth=Math.max(a.width,g.width),w.height=u/2,w.depth=u/2,this.barThickness&&(w.setStyle("--frac-line-thickness",u,"em"),w.setStyle("--frac-line-margin","0"));let x=Gx+u/2;c<d+m+x&&(c=d+m+x);let N=Gx-u/2;I<d+p-N&&(I=d+p-N),f=new xh({individualShift:[{box:g,shift:I,classes:[...h,Ave(this.align)]},{box:w,shift:-N,classes:h},{box:a,shift:-c,classes:[...h,Ave(this.align)]}]}).wrap(r)}let C=r.isDisplayStyle?o.delim1:o.delim2,A=this.leftDelim?this.bind(e,gke("open",this.leftDelim,C,!0,e,{style:this.style,mode:this.mode,isSelected:this.isSelected})):U4(r,"ML__open"),b=null;this.continuousFraction?b=new Hn(null,{type:"close"}):this.rightDelim?b=this.bind(e,gke("close",this.rightDelim,C,!0,e,{style:this.style,mode:this.mode,isSelected:this.isSelected})):b=U4(r,"ML__close");let v=new Hn([A,f,b],{isTight:r.isTight,type:"inner",classes:"ML__mfrac"}),G=this.bind(e,v);return this.caret&&(G.caret=this.caret),this.attachSupsub(e,{base:G})}};
var rp=class IOi extends $i{constructor(e,i){var n;super({type:"latex",value:e,mode:"latex"}),this.isSuggestion=(n=i?.isSuggestion)!=null?n:!1,this.isError=!1}static fromJson(e){let i=new IOi(e.value);return e.isSuggestion&&(i.isSuggestion=!0),e.isError&&(i.isError=!0),i}toJson(){let e={};return this.isSuggestion&&(e.isSuggestion=!0),this.isError&&(e.isError=!0),Xt({type:"latex",value:this.value},e)}render(e){let i=new Hn(this.value,{classes:this.isSuggestion?"ML__suggestion":this.isError?"ML__error":"",type:"latex",maxFontSize:1});return i?(this.caret&&(i.caret=this.caret),this.bind(e,i)):null}},Vae=class hOi extends $i{constructor(e=""){super({type:"latexgroup",mode:"latex"}),this.body=[...e].map(i=>new rp(i)),this.skipBoundary=!0}static fromJson(e){return new hOi}toJson(){return super.toJson()}render(e){let i=$i.createBox(e,this.body);return i?(this.caret&&(i.caret=this.caret),this.bind(e,i)):null}_serialize(e){var i,n;return(n=(i=this.body)==null?void 0:i.map(r=>r.value).join(""))!=null?n:""}},$Zt=class mOi extends $i{constructor(e,i){super(ui(Xt({},i),{type:"extensible-symbol",isFunction:i?.isFunction})),this.value=e,this.variant=i?.variant,this.subsupPlacement=i?.limits}static fromJson(e){return new mOi(e.symbol,e)}toJson(){let e=super.toJson();return this.variant&&(e.variant=this.variant),this.subsupPlacement&&(e.limits=this.subsupPlacement),this.value&&(e.symbol=this.value),e}render(e){var i;let n=e.isDisplayStyle&&this.value!=="\\smallint",r=new Hn(this.value,{fontFamily:n?"Size2-Regular":"Size1-Regular",classes:"ML__op-symbol "+(n?"ML__large-op":"ML__small-op"),type:"op",maxFontSize:e.scalingFactor,isSelected:this.isSelected});if(!r)return null;r.right=r.italic;let o=(r.height-r.depth)/2-Gx*e.scalingFactor,s=r.italic;r.setTop(o);let a=r;if(this.superscript||this.subscript){let l=(i=this.subsupPlacement)!=null?i:"auto";l==="auto"&&e.isDisplayStyle&&(l="over-under"),a=l==="over-under"?this.attachLimits(e,{base:r,baseShift:o,slant:s}):this.attachSupsub(e,{base:r})}return new Hn(this.bind(e,a),{type:"op",caret:this.caret,isSelected:this.isSelected,classes:"ML__op-group"}).wrap(e)}_serialize(e){if(!(e.expandMacro||e.skipStyles||e.skipPlaceholders)&&typeof this.verbatimLatex=="string")return this.verbatimLatex;let i=ap(this.command,this.mode);if(i!=null&&i.serialize)return i.serialize(this,e);let n=[];return n.push(this.command),this.explicitSubsupPlacement&&(this.subsupPlacement==="over-under"&&n.push("\\limits"),this.subsupPlacement==="adjacent"&&n.push("\\nolimits"),this.subsupPlacement==="auto"&&n.push("\\displaylimits")),n.push(this.supsubToLatex(e)),Js(n)}},jE=class pOi extends $i{constructor(e){let i=e.body;super(ui(Xt({},e),{type:"overlap",body:typeof i=="string"?[new $i({value:i})]:i,style:e?.style})),this.skipBoundary=!0,this.align=e?.align,this.boxType=e?.boxType}static fromJson(e){return new pOi(e)}toJson(){let e={};return this.align&&(e.align=this.align),this.boxType&&(e.boxType=this.boxType),Xt(Xt({},super.toJson()),e)}render(e){let i=$i.createBox(e,this.body,{classes:"ML__inner"});return i?(this.caret&&(i.caret=this.caret),this.bind(e,new Hn([i,new Hn(null,{classes:"ML__fix"})],{classes:this.align==="right"?"ML__rlap":"ML__llap",type:this.boxType}))):null}},qw=class fOi extends $i{constructor(e){var i,n,r,o;super({type:"overunder",command:e.command,style:e.style,mode:e.mode,body:e.body,skipBoundary:(i=e.skipBoundary)!=null?i:!0}),this.subsupPlacement=e.supsubPlacement,this.svgAbove=e.svgAbove,this.svgBelow=e.svgBelow,this.svgBody=e.svgBody,this.above=e.above,this.below=e.below,this.boxType=(n=e.boxType)!=null?n:"ord",this.paddedBody=(r=e.paddedBody)!=null?r:!1,this.paddedLabels=(o=e.paddedLabels)!=null?o:!1}static fromJson(e){return new fOi(e)}toJson(){let e=super.toJson();return this.skipBoundary||(e.skipBoundary=!1),this.subsupPlacement&&(e.subsupPlacement=this.subsupPlacement),this.svgAbove&&(e.svgAbove=this.svgAbove),this.svgBelow&&(e.svgBelow=this.svgBelow),this.svgBody&&(e.svgBody=this.svgBody),this.boxType!=="ord"&&(e.boxType=this.boxType),this.paddedBody&&(e.paddedBody=!0),this.paddedLabels&&(e.paddedLabels=!0),e}render(e){let i=this.svgBody?i1e(this.svgBody):$i.createBox(e,this.body,{type:"ignore"}),n=new $a({parent:e,mathstyle:"scriptstyle"},this.style),r=null;this.svgAbove?r=i1e(this.svgAbove):this.above&&(r=$i.createBox(n,this.above,{type:"ignore"}));let o=null;this.svgBelow?o=i1e(this.svgBelow):this.below&&(o=$i.createBox(n,this.below,{type:"ignore"})),this.paddedBody&&(i=new Hn([U4(e,"ML__open"),i,U4(e,"ML__close")],{type:"ignore"}));let s=_jr(e,{base:i,above:r,below:o,type:this.boxType==="bin"||this.boxType==="rel"?this.boxType:"ord",paddedAboveBelow:this.paddedLabels});return s?(this.subsupPlacement==="over-under"?s=this.attachLimits(e,{base:s,type:s.type}):s=this.attachSupsub(e,{base:s}),this.caret&&(s.caret=this.caret),this.bind(e,s)):null}};
var lq=class COi extends $i{constructor(e){var i,n,r,o;super(ui(Xt({},e),{type:"phantom"})),this.captureSelection=!0,this.isInvisible=(i=e.isInvisible)!=null?i:!1,this.smashDepth=(n=e.smashDepth)!=null?n:!1,this.smashHeight=(r=e.smashHeight)!=null?r:!1,this.smashWidth=(o=e.smashWidth)!=null?o:!1}static fromJson(e){return new COi(e)}toJson(){let e={};return this.isInvisible&&(e.isInvisible=!0),this.smashDepth&&(e.smashDepth=!0),this.smashHeight&&(e.smashHeight=!0),this.smashWidth&&(e.smashWidth=!0),Xt(Xt({},super.toJson()),e)}render(e){let i=new $a({parent:e,isPhantom:!0});if(!this.smashDepth&&!this.smashHeight&&!this.smashWidth)return this.isInvisible,$i.createBox(i,this.body,{classes:"ML__inner"});let n=$i.createBox(this.isInvisible?i:e,this.body);if(!n)return null;if(this.smashWidth){let r=new Hn(null,{classes:"ML__fix"});return new Hn([n,r],{classes:"ML__rlap"}).wrap(e)}if(!this.smashHeight&&!this.smashDepth)return n;if(this.smashHeight&&(n.height=0),this.smashDepth&&(n.depth=0),n.children)for(let r of n.children)this.smashHeight&&(r.height=0),this.smashDepth&&(r.depth=0);return new xh({firstBaseline:[{box:n}]},{type:n.type}).wrap(e)}},rpe=class AOi extends $i{constructor(e){var i;super(Xt({type:"spacing"},e)),this.width=e?.width,this._braced=(i=e?.braced)!=null?i:!1}static fromJson(e){return new AOi(e)}toJson(){let e=super.toJson();return this.width!==void 0&&(e.width=this.width),this._braced&&(e.braced=!0),e}render(e){var i;if(this.command==="space")return new Hn(this.mode==="math"?null:" ");let n;if(this.width!==void 0)n=new Hn(null,{classes:"ML__mspace"}),n.left=e.toEm(this.width);else{let r=(i={"\\qquad":"ML__qquad","\\quad":"ML__quad","\\enspace":"ML__enspace","\\;":"ML__thickspace","\\:":"ML__mediumspace","\\>":"ML__mediumspace","\\,":"ML__thinspace","\\!":"ML__negativethinspace"}[this.command])!=null?i:"ML__mediumspace";n=new Hn(null,{classes:r})}return n=this.bind(e,n),this.caret&&(n.caret=this.caret),n}_serialize(e){var i;if(!e.expandMacro&&typeof this.verbatimLatex=="string")return this.verbatimLatex;let n=ap(this.command,this.mode);if(n!=null&&n.serialize)return n.serialize(this,e);let r=(i=this.command)!=null?i:"";return this.width===void 0?r:this._braced&&!("register"in this.width)?`${r}{${Bm(this.width)}}`:`${r}${Bm(this.width)}`}},bOi=class yOi extends $i{constructor(e){var i;super(ui(Xt({},e),{type:"surd",mode:(i=e.mode)!=null?i:"math",style:e.style,displayContainsHighlight:!0,body:e.body})),this.above=e.index}static fromJson(e){return new yOi(ui(Xt({},e),{index:e.above}))}_serialize(e){if(!(e.expandMacro||e.skipStyles||e.skipPlaceholders)&&typeof this.verbatimLatex=="string")return this.verbatimLatex;let i=ap(this.command,this.mode);if(i!=null&&i.serialize)return i.serialize(this,e);let n=this.command,r=this.bodyToLatex(e);return this.above&&!this.hasEmptyBranch("above")?Rg(`${n}[${this.aboveToLatex(e)}]`,r):/^[0-9]$/.test(r)?`${n}${r}`:Rg(n,r)}get children(){if(this._children)return this._children;let e=[];if(this.above)for(let i of this.above)e.push(...i.children),e.push(i);if(this.body)for(let i of this.body)e.push(...i.children),e.push(i);return this._children=e,e}render(e){var i;let n=new $a({parent:e,mathstyle:"cramp"},this.style),r=(i=$i.createBox(n,this.body,{type:"inner"}))!=null?i:new Hn(null),o=n.scalingFactor,s=n.metrics.defaultRuleThickness/o,a=e.isDisplayStyle?PR:s,l=new Hn(null,{classes:"ML__sqrt-line",style:this.style});l.height=s,l.softWidth=r.width;let g=o*(s+a/4),u=Math.max(o*2*a,r.height+r.depth)+g+s,c=new $a({parent:e},this.style),d=this.bind(c,new Hn(gke("inner","\\surd",u,!1,c,{isSelected:this.isSelected}),{isSelected:this.isSelected,classes:"ML__sqrt-sign",style:this.style}));if(!d)return null;let I=d.height+d.depth-s;I>r.height+r.depth+g&&(g=(g+I-(r.height+r.depth))/2),d.setTop(d.height-r.height-g);let h=this.bind(e,new xh({firstBaseline:[{box:new Hn(r)},g-2*s,{box:l},s]})),m=$i.createBox(new $a({parent:e,mathstyle:"scriptscriptstyle"}),this.above,{type:"ignore"});if(!m){let C=new Hn([d,h],{classes:this.containsCaret?"ML__contains-caret":"",type:"inner"});return C.setStyle("display","inline-block"),C.setStyle("height",C.height+C.depth,"em"),this.caret&&(C.caret=this.caret),this.bind(e,C)}let p=new xh({shift:-.6*(Math.max(d.height,h.height)-Math.max(d.depth,h.depth)),children:[{box:m}]}),f=new Hn([new Hn(p,{classes:"ML__sqrt-index",type:"ignore"}),d,h],{type:"inner",classes:this.containsCaret?"ML__contains-caret":""});return f.height=d.height,f.depth=d.depth,this.caret&&(f.caret=this.caret),this.bind(e,f)}},jjr=class extends Hn{constructor(t){super(null,{type:"skip"}),this._width=t}toMarkup(){return`<span style="display:inline-block;width:${Math.ceil(this.width*100)/100}em"></span>`}};
var Ojr={ord:{op:3,bin:4,rel:5,inner:3},op:{ord:3,op:3,rel:5,inner:3},bin:{ord:4,op:4,open:4,inner:4},rel:{ord:5,op:5,open:5,inner:5},close:{op:3,bin:4,rel:5,inner:3},punct:{ord:3,op:3,rel:3,open:3,punct:3,inner:3},inner:{ord:3,op:3,bin:4,rel:5,open:3,punct:3,inner:3}},Pjr={ord:{op:3},op:{ord:3,op:3},close:{op:3},inner:{op:3}};


var qZt=class vOi extends $i{constructor(e){super({type:"tooltip",command:e.command,mode:e.mode,style:e.style,body:e.body,displayContainsHighlight:!0}),this.tooltip=new $i({type:"root",mode:e.content,body:e.tooltip,style:{}}),this.skipBoundary=!0,this.captureSelection=!1}static fromJson(e){return new vOi(ui(Xt({},e),{tooltip:cF(e.tooltip)}))}toJson(){var e;let i=(e=this.tooltip.body)==null?void 0:e.filter(n=>n.type!=="first").map(n=>n.toJson());return ui(Xt({},super.toJson()),{tooltip:i})}render(e){let i=$i.createBox(e,this.body);if(!i)return null;let n=new $a({parent:e,mathstyle:"displaystyle"},{fontSize:_Zt}),r=CXe(ope(new Hn(this.tooltip.render(n),{classes:"ML__tooltip-content"}),n)),o=new Hn([r,i],{classes:"ML__tooltip-container"});return this.caret&&(o.caret=this.caret),this.bind(e,o)}},OE=class ZOi extends $i{constructor(e,i){super(ui(Xt({},i),{type:"operator",isFunction:i?.isFunction})),this.value=e,this.variant=i?.variant,this.variantStyle=i?.variantStyle,this.subsupPlacement=i?.limits}static fromJson(e){return new ZOi(e.symbol,e)}toJson(){let e=super.toJson();return this.variant&&(e.variant=this.variant),this.variantStyle&&(e.variantStyle=this.variantStyle),this.subsupPlacement&&(e.limits=this.subsupPlacement),this.value&&(e.symbol=this.value),e}render(e){var i;let n=new Hn(this.value,{type:"op",mode:"math",maxFontSize:e.scalingFactor,style:{variant:this.variant,variantStyle:this.variantStyle},isSelected:this.isSelected,letterShapeStyle:e.letterShapeStyle}),r=n;if(this.superscript||this.subscript){let o=(i=this.subsupPlacement)!=null?i:"auto";r=o==="over-under"||o==="auto"&&e.isDisplayStyle?this.attachLimits(e,{base:n}):this.attachSupsub(e,{base:n})}return new Hn(this.bind(e,r),{type:"op",caret:this.caret,isSelected:this.isSelected,classes:"ML__op-group"}).wrap(e)}_serialize(e){if(!(e.expandMacro||e.skipStyles||e.skipPlaceholders)&&typeof this.verbatimLatex=="string")return this.verbatimLatex;let i=ap(this.command,this.mode);if(i!=null&&i.serialize)return i.serialize(this,e);let n=[this.command];return this.explicitSubsupPlacement&&(this.subsupPlacement==="over-under"&&n.push("\\limits"),this.subsupPlacement==="adjacent"&&n.push("\\nolimits"),this.subsupPlacement==="auto"&&n.push("\\displaylimits")),n.push(this.supsubToLatex(e)),Js(n)}};





var Cii={acute:714,grave:715,dot:729,ddot:168,dddot:8411,ddddot:8412,mathring:730,tilde:126,bar:713,breve:728,check:711,hat:94,vec:8407};an(Object.keys(Cii),"{body:auto}",{createAtom:t=>new yXe(ui(Xt({},t),{body:cr(t.args[0]),accentChar:Cii[t.command.slice(1)]}))});an(["widehat","widecheck","widetilde"],"{body:auto}",{createAtom:t=>{let e=cji(cr(t.args[0]));return new yXe(ui(Xt({},t),{body:cr(t.args[0]),svgAccent:t.command.slice(1)+(e.length>5?"4":["1","1","2","2","3","3"][e.length])}))}});an(["overarc","overparen","wideparen"],"{body:auto}",{createAtom:t=>new yXe(ui(Xt({},t),{body:cr(t.args[0]),svgAccent:"overarc"}))});an(["underarc","underparen"],"{body:auto}",{createAtom:t=>new qw(ui(Xt({},t),{body:cr(t.args[0]),svgBelow:"underarc"}))});an("utilde","{body:auto}",{createAtom:t=>{let e=cr(t.args[0]),i=cji(e),n="widetilde"+(i.length>5?"4":["1","1","2","2","3","3"][i.length]);return new qw(ui(Xt({},t),{body:e,svgBelow:n,boxType:ipe(e)}))}});an("^","{:string}",{createAtom:t=>{var e;return new $i(ui(Xt({},t),{type:"mord",isFunction:!1,limits:"adjacent",value:t.args[0]&&(e={a:"â",e:"ê",i:"î",o:"ô",u:"û",A:"Â",E:"Ê",I:"Î",O:"Ô",U:"Û"}[t.args[0]])!=null?e:"^"}))}});an("`","{:string}",{createAtom:t=>{var e;return new $i(ui(Xt({},t),{type:"mord",isFunction:!1,limits:"adjacent",value:t.args[0]&&(e={a:"à",e:"è",i:"ì",o:"ò",u:"ù",A:"À",E:"È",I:"Ì",O:"Ò",U:"Ù"}[t.args[0]])!=null?e:"`"}))}});an("'","{:string}",{createAtom:t=>{var e;return new $i(ui(Xt({},t),{type:"mord",isFunction:!1,limits:"adjacent",value:t.args[0]&&(e={a:"á",e:"é",i:"í",o:"ó",u:"ú",A:"Á",E:"É",I:"Í",O:"Ó",U:"Ú"}[t.args[0]])!=null?e:"'"}))}});an('"',"{:string}",{createAtom:t=>{var e,i;return new $i(ui(Xt({},t),{type:"mord",isFunction:!1,limits:"adjacent",value:(e=t.args)!=null&&e[0]?(i={a:"ä",e:"ë",i:"ï",o:"ö",u:"ü",A:"Ä",E:"Ë",I:"Ë",O:"Ö",U:"Ü"}[t.args[0]])!=null?i:'"'+t.args[0]:'"'}))}});an(".","{:string}",{createAtom:t=>{var e,i;return new $i(ui(Xt({},t),{type:"mord",isFunction:!1,limits:"adjacent",value:(e=t.args)!=null&&e[0]?(i={a:"ȧ",e:"ė",i:"̇i",o:"ȯ",u:"̇u",A:"Ȧ",E:"Ė",I:"İ",O:"Ȯ",U:"̇U"}[t.args[0]])!=null?i:"."+t.args[0]:"."}))}});an("=","{:string}",{createAtom:t=>{var e,i;return new $i(ui(Xt({},t),{type:"mord",isFunction:!1,limits:"adjacent",value:(e=t.args)!=null&&e[0]?(i={a:"ā",e:"ē",i:"ī",o:"ō",u:"ū",A:"Ā",E:"Ē",I:"Ī",O:"Ō",U:"Ū"}[t.args[0]])!=null?i:"="+t.args[0]:"="}))}});an("~","{:string}",{createAtom:t=>{var e;return new $i(ui(Xt({type:"mord"},t),{isFunction:!1,limits:"adjacent",value:t.args[0]&&(e={n:"ñ",N:"Ñ",a:"ã",o:"õ",A:"Ã",O:"Õ"}[t.args[0]])!=null?e:"´"}))}});an("c","{:string}",{createAtom:t=>{var e;return new $i(ui(Xt({},t),{type:"mord",isFunction:!1,limits:"adjacent",value:t.args[0]&&(e={c:"ç",C:"Ç"}[t.args[0]])!=null?e:""}))}});var qjr=new Set(["downdiagonalstrike","updiagonalstrike","verticalstrike","horizontalstrike","updiagonalarrow","right","bottom","left","top","circle","roundedbox","madruwb","actuarial","box","phasorangle","longdiv"]);
an("enclose","{notation:string}[style:string]{body:auto}",{createAtom:t=>{var e,i;let n=t.args,r={strokeColor:"currentColor",strokeWidth:"",strokeStyle:"solid",backgroundcolor:"transparent",padding:"auto",shadow:"none",svgStrokeStyle:void 0,borderStyle:void 0,style:(e=t.style)!=null?e:{}};if(n[1]){let s=eOr(n[1],",");for(let a of s){let l=a.match(/^\s*([a-z]*)\s*=\s*"(.*)"\s*$/);if(l)l[1]==="mathbackground"?r.backgroundcolor=l[2]:l[1]==="mathcolor"?r.strokeColor=l[2]:l[1]==="padding"?r.padding=l[2]:l[1]==="shadow"&&(r.shadow=l[2]);else{let g=a.match(/\s*(\S+)\s+(\S+)\s+(.*)/);g&&(r.strokeWidth=g[1],r.strokeStyle=g[2],r.strokeColor=g[3])}}r.strokeStyle==="dashed"?r.svgStrokeStyle="5,5":r.strokeStyle==="dotted"&&(r.svgStrokeStyle="1,5")}r.borderStyle=`${r.strokeWidth} ${r.strokeStyle} ${r.strokeColor}`;let o={};return((i=n[0])!=null?i:"").split(/[, ]/).filter(s=>s.length>0).forEach(s=>{let a=s.toLowerCase();qjr.has(a)&&(o[a]=!0)}),new npe(t.command,cr(n[2]),o,r)}});an("cancel","{body:auto}",{createAtom:t=>{var e;return new npe(t.command,cr(t.args[0]),{updiagonalstrike:!0},{strokeColor:"currentColor",strokeWidth:"",strokeStyle:"solid",borderStyle:"1px solid currentColor",backgroundcolor:"transparent",padding:"auto",shadow:"none",style:(e=t.style)!=null?e:{}})}});an("bcancel","{body:auto}",{createAtom:t=>{var e;return new npe(t.command,cr(t.args[0]),{downdiagonalstrike:!0},{strokeColor:"currentColor",strokeWidth:"",strokeStyle:"solid",borderStyle:"1px solid currentColor",backgroundcolor:"transparent",padding:"auto",shadow:"none",style:(e=t.style)!=null?e:{}})}});an("xcancel","{body:auto}",{createAtom:t=>{var e;return new npe(t.command,cr(t.args[0]),{updiagonalstrike:!0,downdiagonalstrike:!0},{strokeColor:"currentColor",strokeWidth:"",strokeStyle:"solid",borderStyle:"1px solid currentColor",backgroundcolor:"transparent",padding:"auto",shadow:"none",style:(e=t.style)!=null?e:{}})}});LZt(["math","displaymath"],gy);LZt("center",gy);pY(["multline","multline*"],"",gy);an("displaylines","",{parse:t=>{if(t.skipWhitespace(),!t.match("<{>"))return[];let e=[],i=[];t.mathlist.length>0&&e.push([t.mathlist]),t.beginContext({tabular:!0,root:!0});do{if(t.end()||t.match("<}>"))break;t.matchColumnSeparator()||t.matchRowSeparator()?(e.push([i]),i=[]):i.push(...t.scan(r=>["<}>","&","\\cr","\\\\","\\tabularnewline"].includes(r)))}while(!0);t.endContext(),e.push([i]);let n=t.scan();return n.length>0&&e.push([n]),e},createAtom:t=>new ia("lines",t.args,[],{leftDelim:".",rightDelim:".",columns:[{align:"l"}],classes:["ML__multiline_environment"],isRoot:!0,minColumns:1,maxColumns:1,minRows:1})});pY("split","",gy);pY(["gather","gather*","gathered"],"",gy);pY(["equation","equation*","subequations"],"",gy);LZt(["align","align*","eqnarray"],gy,{tabular:!0});pY(["aligned"],"",gy);pY("array","{columns:colspec}",(t,e,i,n)=>new ia(t,e,i,{columns:n[0],mathstyleName:"textstyle"}));pY(["matrix","pmatrix","bmatrix","Bmatrix","vmatrix","Vmatrix","matrix*","pmatrix*","bmatrix*","Bmatrix*","vmatrix*","Vmatrix*"],"[columns:colspec]",gy);pY(["smallmatrix","smallmatrix*"],"[columns:colspec]",gy);pY(["cases","dcases","rcases"],"",gy);


an(["overrightarrow","overleftarrow","Overrightarrow","overleftharpoon","overrightharpoon","overleftrightarrow","overlinesegment","overgroup"],"{:auto}",{createAtom:t=>{var e;return new qw(ui(Xt({},t),{body:cr((e=t.args)==null?void 0:e[0]),skipBoundary:!1,supsubPlacement:"over-under",paddedBody:!0,boxType:"rel",svgAbove:t.command.slice(1)}))}});an("overbrace","{:auto}",{createAtom:t=>new qw(ui(Xt({},t),{body:cr(t.args[0]),skipBoundary:!1,supsubPlacement:"over-under",paddedBody:!0,boxType:"ord",svgAbove:t.command.slice(1)}))});an(["underrightarrow","underleftarrow","underleftrightarrow","underlinesegment","undergroup"],"{:auto}",{createAtom:t=>new qw(ui(Xt({},t),{body:cr(t.args[0]),skipBoundary:!1,supsubPlacement:"over-under",paddedBody:!0,boxType:"rel",svgBelow:t.command.slice(1)}))});an(["underbrace"],"{:auto}",{createAtom:t=>new qw(ui(Xt({},t),{body:cr(t.args[0]),skipBoundary:!1,supsubPlacement:"over-under",paddedBody:!0,boxType:"ord",svgBelow:t.command.slice(1)}))});an(["xrightarrow","longrightarrow","xleftarrow","longleftarrow","xRightarrow","xLeftarrow","xleftharpoonup","xleftharpoondown","xrightharpoonup","xrightharpoondown","xlongequal","xtwoheadleftarrow","xtwoheadrightarrow","xleftrightarrow","longleftrightarrow","xLeftrightarrow","xrightleftharpoons","longrightleftharpoons","xleftrightharpoons","xhookleftarrow","xhookrightarrow","xmapsto","xtofrom","xleftrightarrows","longleftrightarrows","xRightleftharpoons","longRightleftharpoons","xLeftrightharpoons","longLeftrightharpoons"],"[:auto]{:auto}",{createAtom:t=>{var e,i,n,r,o;return new qw(ui(Xt({},t),{svgBody:t.command.slice(1),above:((i=cr((e=t.args)==null?void 0:e[1]))==null?void 0:i.length)===0?void 0:cr((n=t.args)==null?void 0:n[1]),below:(o=cr((r=t.args)==null?void 0:r[0]))!=null?o:null,skipBoundary:!1,supsubPlacement:"over-under",paddedBody:!0,paddedLabels:!0,boxType:"rel"}))},serialize:(t,e)=>t.command+(t.hasEmptyBranch("below")?"":`[${t.belowToLatex(e)}]`)+`{${t.aboveToLatex(e)}}${t.supsubToLatex(e)}`});an(["arccos","arcsin","arctan","arctg","arcctg","arg","ch","cos","cosh","cot","cotg","coth","ctg","cth","csc","cosec","deg","dim","exp","gcd","hom","inf","ker","lb","lg","ln","log","Pr","sec","sh","sin","sinh","sup","tan","tanh","tg","th","arcsec","arccsc","arsinh","arcosh","artanh","arcsech","arccsch"],"",{isFunction:!0,ifMode:"math",createAtom:t=>new OE(t.command.slice(1),ui(Xt({},t),{limits:"adjacent",isFunction:!0,variant:"main",variantStyle:"up"}))});an(["liminf","limsup"],"",{ifMode:"math",createAtom:t=>new OE({"\\liminf":"lim inf","\\limsup":"lim sup"}[t.command],ui(Xt({},t),{limits:"over-under",variant:"main"}))});an(["lim","mod"],"",{ifMode:"math",createAtom:t=>new OE(t.command.slice(1),ui(Xt({},t),{limits:"over-under",variant:"main"}))});an(["det","max","min"],"",{ifMode:"math",isFunction:!0,createAtom:t=>new OE(t.command.slice(1),ui(Xt({},t),{limits:"over-under",isFunction:!0,variant:"main"}))});an("ang","{:math}",{ifMode:"math",createAtom:t=>new $i(ui(Xt({},t),{body:cr(t.args[0])})),serialize:(t,e)=>`\\ang{${t.bodyToLatex(e)}}`,render:(t,e)=>{let i=t.createBox(e),n=i.caret;i.caret=void 0;let r=new Hn("°",{style:ui(Xt({},t.style),{variant:"normal",variantStyle:"up"})});return new Hn([i,r],{type:"inner",isSelected:t.isSelected,caret:n})}});an("sqrt","[index:auto]{radicand:expression}",{ifMode:"math",createAtom:t=>new bOi(ui(Xt({},t),{body:cr(t.args[1]),index:t.args[0]?cr(t.args[0]):void 0}))});an(["frac","dfrac","tfrac","binom","dbinom","tbinom"],"{:expression}{:expression}",{ifMode:"math",createAtom:t=>{let e=Xt({},t),i=t.command,n=t.args;switch(i){case"\\dfrac":case"\\frac":case"\\tfrac":e.hasBarLine=!0;break;case"\\atopfrac":e.hasBarLine=!1;break;case"\\dbinom":case"\\binom":case"\\tbinom":e.hasBarLine=!1,e.leftDelim="(",e.rightDelim=")";break;case"\\cfrac":e.hasBarLine=!0,e.continuousFraction=!0;break}switch(i){case"\\dfrac":case"\\dbinom":e.mathstyleName="displaystyle";break;case"\\tfrac":case"\\tbinom":e.mathstyleName="textstyle";break}return new hX(n[0]?cr(n[0]):[new w2],n[1]?cr(n[1]):[new w2],e)},serialize:(t,e)=>{let i=t.aboveToLatex(e),n=t.belowToLatex(e);return/^[0-9]$/.test(i)&&/^[0-9]$/.test(n)?`${t.command}${i}${n}`:Rg(t.command,i,n)}});an(["cfrac"],"[:string]{:expression}{:expression}",{ifMode:"math",createAtom:t=>{let e=Xt({},t),i=t.args;return e.hasBarLine=!0,e.continuousFraction=!0,i[0]==="r"&&(e.align="right"),i[0]==="l"&&(e.align="left"),new hX(i[1]?cr(i[1]):[new w2],i[2]?cr(i[2]):[new w2],e)},serialize:(t,e)=>{let i=t.aboveToLatex(e),n=t.belowToLatex(e);return Rg(t.command,i,n)}});var bii=["displaystyle","textstyle","scriptstyle","scriptscriptstyle"];an("genfrac","{left-delim:delim}{right-delim:delim}{thickness:value}{mathstyle:string}{numerator:expression}{denominator:expression}",{ifMode:"math",createAtom:t=>{let[e,i,n,r,o,s]=t.args,a=Xt({},t);e&&e!=="."&&(a.leftDelim=e),i&&i!=="."&&(a.rightDelim=i),n?(a.barThickness=n,a.hasBarLine=!tOr(n)):a.hasBarLine=!0;let l=r?.trim();return l&&/^[0-3]$/.test(l)&&(a.mathstyleName=bii[Number(l)]),new hX(o?cr(o):[new w2],s?cr(s):[new w2],a)},serialize:(t,e)=>{var i,n,r;let o=t.mathstyleName?bii.indexOf(t.mathstyleName):-1;return Rg(t.command,(i=t.leftDelim)!=null?i:"",(n=t.rightDelim)!=null?n:"",(r=Bm(t.barThickness))!=null?r:"",o>=0?o.toString():"",t.aboveToLatex(e),t.belowToLatex(e))}});
an(["brace","brack"],"",{infix:!0,createAtom:t=>new hX(cr(t.args[0]),cr(t.args[1]),ui(Xt({},t),{hasBarLine:!1,leftDelim:t.command==="\\brace"?"\\lbrace":"\\lbrack",rightDelim:t.command==="\\brace"?"\\rbrace":"\\rbrack"})),serialize:(t,e)=>Js([t.aboveToLatex(e),t.command,t.belowToLatex(e)])});an(["over","atop","choose"],"",{infix:!0,createAtom:t=>{let e,i,n=t.args;return t.command==="\\choose"&&(e="(",i=")"),new hX(cr(n[0]),cr(n[1]),ui(Xt({},t),{hasBarLine:t.command==="\\over",leftDelim:e,rightDelim:i}))},serialize:(t,e)=>Js([t.aboveToLatex(e),t.command,t.belowToLatex(e)])});an(["overwithdelims","atopwithdelims"],"{numer:auto}{denom:auto}{left-delim:delim}{right-delim:delim}",{infix:!0,createAtom:t=>{var e,i;let n=t.args;return new hX(cr(n[0]),cr(n[1]),ui(Xt({},t),{leftDelim:(e=n[2])!=null?e:".",rightDelim:(i=n[3])!=null?i:".",hasBarLine:!1}))},serialize:(t,e)=>`${t.aboveToLatex(e)} ${t.command}${t.leftDelim}${t.rightDelim}${t.belowToLatex(e)}`});an("pdiff","{numerator}{denominator}",{ifMode:"math",createAtom:t=>new hX(cr(t.args[0]),cr(t.args[1]),ui(Xt({},t),{hasBarLine:!0,numerPrefix:"∂",denomPrefix:"∂"})),serialize:(t,e)=>Js([t.aboveToLatex(e),t.command,t.belowToLatex(e)])});an(["sum","prod","bigcup","bigcap","coprod","bigvee","bigwedge","biguplus","bigotimes","bigoplus","bigodot","bigsqcup","intop"],"",{ifMode:"math",createAtom:t=>new $Zt({coprod:"∐",bigvee:"⋁",bigwedge:"⋀",biguplus:"⨄",bigcap:"⋂",bigcup:"⋃",intop:"∫",prod:"∏",sum:"∑",bigotimes:"⨂",bigoplus:"⨁",bigodot:"⨀",bigsqcup:"⨆",smallint:"∫"}[t.command.slice(1)],ui(Xt({},t),{limits:"auto",variant:"main"}))});an("smallint","",{ifMode:"math",createAtom:t=>new OE("∫",ui(Xt({},t),{limits:"adjacent",variant:"main"}))});var yii={int:"∫",iint:"∬",iiint:"∭",oint:"∮",oiint:"∯",oiiint:"∰",intclockwise:"∱",varointclockwise:"∲",ointctrclockwise:"∳",intctrclockwise:"⨑",sqcup:"⊔",sqcap:"⊓",uplus:"⊎",wr:"≀",amalg:"⨿",Cap:"⋒",Cup:"⋓",doublecap:"⋒",doublecup:"⋓"};an(Object.keys(yii),"",{ifMode:"math",createAtom:t=>{let e=t.command,i=yii[e.slice(1)];return new $Zt(i,ui(Xt({},t),{limits:"adjacent",variant:{"⋒":"ams","⋓":"ams"}[i]}))}});an(["Re","Im"],"",{ifMode:"math",createAtom:t=>new OE({"\\Re":"ℜ","\\Im":"ℑ"}[t.command],ui(Xt({},t),{limits:"adjacent",isFunction:!0,variant:"fraktur"}))});an("middle","{:delim}",{ifMode:"math",createAtom:t=>{var e;return new aOi(ui(Xt({},t),{delim:(e=t.args[0])!=null?e:"|",size:1}))}});an("the","{:value}",{createAtom:t=>new $i(ui(Xt({},t),{captureSelection:!0,verbatimLatex:null})),render:(t,e)=>{var i;let n=new $a({parent:e},t.style),r="";t.isSelected&&(r+=" ML__selected");let o=n.evaluate(t.args[0]);return new Hn(((i=Bm(o))!=null?i:"").split("").map(s=>new Hn(s,{type:"ord",classes:r,mode:t.mode,isSelected:t.isSelected,style:Xt({variant:"main"},t.style)})),{type:"lift",style:t.style,caret:t.caret,isSelected:t.isSelected,classes:r}).wrap(n)},serialize:t=>{var e;return`\\the${(e=Bm(t.args[0]))!=null?e:"\\relax"}`}});an("mathtip","{:auto}{:math}",{createAtom:t=>new qZt(ui(Xt({},t),{body:cr(t.args[0]),tooltip:cr(t.args[1]),content:"math"})),serialize:(t,e)=>e.skipStyles?t.bodyToLatex(e):`\\mathtip{${t.bodyToLatex(e)}}{${$i.serialize([t.tooltip],ui(Xt({},e),{defaultMode:"math"}))}}`});an("texttip","{:auto}{:text}",{createAtom:t=>new qZt(ui(Xt({},t),{body:cr(t.args[0]),tooltip:cr(t.args[1]),content:"text"})),serialize:(t,e)=>e.skipStyles?t.bodyToLatex(e):`\\texttip{${t.bodyToLatex(e)}}{${$i.serialize([t.tooltip],ui(Xt({},e),{defaultMode:"text"}))}}`});an("error","{:math}",{createAtom:t=>new $i(ui(Xt({},t),{body:cr(t.args[0])})),serialize:(t,e)=>`\\error{${t.bodyToLatex(e)}}`,render:(t,e)=>t.createBox(e,{classes:"ML__error"})});an("ensuremath","{:math}",{createAtom:t=>new $i(ui(Xt({},t),{body:cr(t.args[0])})),serialize:(t,e)=>`${t.command}{${t.bodyToLatex(ui(Xt({},e),{defaultMode:"math"}))}}`});an("color","{:value}",{applyStyle:(t,e,i,n)=>{var r,o;return ui(Xt({},t),{verbatimColor:(r=Bm(i[0]))!=null?r:void 0,color:n.toColor((o=i[0])!=null?o:{string:"red"})})}});an("textcolor","{:value}{content:auto*}",{applyStyle:(t,e,i,n)=>{var r,o;return ui(Xt({},t),{verbatimColor:(r=Bm(i[0]))!=null?r:void 0,color:n.toColor((o=i[0])!=null?o:{string:"red"})})}});an("boxed","{content:math}",{createAtom:t=>new WD(ui(Xt({},t),{body:cr(t.args[0]),framecolor:{string:"black"}}))});an("colorbox","{:value}{:text*}",{applyStyle:(t,e,i,n)=>{var r,o;return ui(Xt({},t),{verbatimBackgroundColor:(r=Bm(i[0]))!=null?r:void 0,backgroundColor:n.toBackgroundColor((o=i[0])!=null?o:{string:"yellow"})})}});an("fcolorbox","{frame-color:value}{background-color:value}{content:text}",{applyMode:"text",createAtom:t=>{var e,i;return new WD(ui(Xt({},t),{body:cr(t.args[2]),framecolor:(e=t.args[0])!=null?e:{string:"blue"},backgroundcolor:(i=t.args[1])!=null?i:{string:"yellow"}}))},serialize:(t,e)=>{var i,n;return e.skipStyles?t.bodyToLatex(ui(Xt({},e),{defaultMode:"text"})):Rg(t.command,(i=Bm(t.framecolor))!=null?i:"",(n=Bm(t.backgroundcolor))!=null?n:"",t.bodyToLatex(ui(Xt({},e),{defaultMode:"text"})))}});an("bbox","[:bbox]{body:auto}",{createAtom:t=>{var e;let i=t.args[0],n=cr(t.args[1]);return i?new WD(ui(Xt({},t),{body:n,padding:i.padding,border:i.border,backgroundcolor:(e=i.backgroundcolor)!=null?e:void 0})):new WD(ui(Xt({},t),{body:n}))},serialize:(t,e)=>{var i,n;if(e.skipStyles)return t.bodyToLatex(e);let r=t.command;if(Number.isFinite(t.padding)||t.border!==void 0||t.backgroundcolor!==void 0){let o=[];t.padding&&o.push((i=Bm(t.padding))!=null?i:""),t.border&&o.push(`border: ${t.border}`),t.backgroundcolor&&o.push((n=Bm(t.backgroundcolor))!=null?n:""),r+=`[${o.join(",")}]`}return Rg(r,t.bodyToLatex(e))}});an(["displaystyle","textstyle","scriptstyle","scriptscriptstyle"],"{:rest}",{createAtom:t=>new $i(ui(Xt({},t),{body:cr(t.args[0])})),render:(t,e)=>{let i=new $a({parent:e,mathstyle:t.command.slice(1)},t.style),n=$i.createBox(i,t.body,{type:"lift"});return t.caret&&(n.caret=t.caret),t.bind(e,n)},serialize:(t,e)=>e.skipStyles?t.bodyToLatex(e):`{${Js([t.command,t.bodyToLatex(e)])}}`});an(["tiny","scriptsize","footnotesize","small","normalsize","large","Large","LARGE","huge","Huge"],"",{applyStyle:(t,e)=>ui(Xt({},t),{fontSize:{"\\tiny":1,"\\scriptsize":2,"\\footnotesize":3,"\\small":4,"\\normalsize":5,"\\large":6,"\\Large":7,"\\LARGE":8,"\\huge":9,"\\Huge":10}[e]})});an("fontseries","{:string}",{ifMode:"text",applyStyle:(t,e,i)=>{var n;return ui(Xt({},t),{fontSeries:(n=i[0])!=null?n:"auto"})}});an("fontshape","{:string}",{ifMode:"text",applyStyle:(t,e,i)=>{var n;return ui(Xt({},t),{fontShape:(n=i[0])!=null?n:"auto"})}});an("fontfamily","{:string}",{ifMode:"text",applyStyle:(t,e,i)=>{var n;return ui(Xt({},t),{fontFamily:(n=i[0])!=null?n:"roman"})}});an("selectfont","",{ifMode:"text",applyStyle:t=>t});an("bf","{:rest*}",{applyStyle:t=>ui(Xt({},t),{fontSeries:"b",fontShape:"n",fontFamily:"roman"})});an(["boldsymbol","bm","bold"],"{:math*}",{applyMode:"math",applyStyle:t=>ui(Xt({},t),{variantStyle:"bold"})});an("bfseries","{:rest*}",{applyMode:"text",applyStyle:t=>ui(Xt({},t),{fontSeries:"b"})});an("mdseries","{:rest*}",{applyMode:"text",applyStyle:t=>ui(Xt({},t),{fontSeries:"m"})});an("upshape","{:rest*}",{applyMode:"text",applyStyle:t=>ui(Xt({},t),{fontShape:"n"})});an("slshape","{:rest*}",{applyMode:"text",applyStyle:t=>ui(Xt({},t),{fontShape:"sl"})});an("scshape","{:rest*}",{applyMode:"text",applyStyle:t=>ui(Xt({},t),{fontShape:"sc"})});an("textbf","{:text*}",{applyMode:"text",applyStyle:t=>ui(Xt({},t),{fontSeries:"b"})});an("textmd","{:text*}",{applyMode:"text",applyStyle:t=>ui(Xt({},t),{fontSeries:"m"})});an("textup","{:text*}",{applyMode:"text",applyStyle:t=>ui(Xt({},t),{fontShape:"n"})});an("textnormal","{:text*}",{applyMode:"text",applyStyle:t=>ui(Xt({},t),{fontShape:"n",fontSeries:"m"})});an("textsl","{:text*}",{applyMode:"text",applyStyle:t=>ui(Xt({},t),{fontShape:"sl"})});an("textit","{:text*}",{applyMode:"text",applyStyle:t=>ui(Xt({},t),{fontShape:"it"})});an("textsc","{:text*}",{applyMode:"text",applyStyle:t=>ui(Xt({},t),{fontShape:"sc"})});an("textrm","{:text*}",{applyMode:"text",applyStyle:t=>ui(Xt({},t),{fontFamily:"roman"})});an("textsf","{:text*}",{applyMode:"text",applyStyle:t=>ui(Xt({},t),{fontFamily:"sans-serif"})});an("texttt","{:text*}",{applyMode:"text",applyStyle:t=>ui(Xt({},t),{fontFamily:"monospace"})});an("mathbf","{:math*}",{applyMode:"math",applyStyle:t=>ui(Xt({},t),{variant:"normal",variantStyle:"bold"})});an("mathit","{:math*}",{applyMode:"math",applyStyle:t=>ui(Xt({},t),{variant:"main",variantStyle:"italic"})});an("mathnormal","{:math*}",{applyMode:"math",applyStyle:t=>ui(Xt({},t),{variant:"normal",variantStyle:"italic"})});an("mathbfit","{:math*}",{applyMode:"math",applyStyle:t=>ui(Xt({},t),{variant:"main",variantStyle:"bolditalic"})});an("mathrm","{:math*}",{applyMode:"math",applyStyle:t=>ui(Xt({},t),{variant:"normal",variantStyle:"up"})});an("mathsf","{:math*}",{applyMode:"math",applyStyle:t=>ui(Xt({},t),{variant:"sans-serif",variantStyle:"up"})});an("mathtt","{:math*}",{applyMode:"math",applyStyle:t=>ui(Xt({},t),{variant:"monospace",variantStyle:"up"})});an("it","{:rest*}",{applyStyle:t=>ui(Xt({},t),{fontSeries:"m",fontShape:"it",fontFamily:"roman",variantStyle:"italic"})});an("rmfamily","{:rest*}",{applyStyle:t=>ui(Xt({},t),{fontFamily:"roman"})});an("sffamily","{:rest*}",{applyStyle:t=>ui(Xt({},t),{fontFamily:"sans-serif"})});an("ttfamily","{:rest*}",{applyStyle:t=>ui(Xt({},t),{fontFamily:"monospace"})});an(["Bbb","mathbb"],"{:math*}",{applyStyle:t=>ui(Xt({},t),{variant:"double-struck",variantStyle:GXe(t.variantStyle)})});an(["frak","mathfrak"],"{:math*}",{applyStyle:t=>ui(Xt({},t),{variant:"fraktur",variantStyle:GXe(t.variantStyle)})});an("mathcal","{:math*}",{applyStyle:t=>ui(Xt({},t),{variant:"calligraphic",variantStyle:GXe(t.variantStyle)})});an("mathscr","{:math*}",{applyStyle:t=>ui(Xt({},t),{variant:"script",variantStyle:GXe(t.variantStyle)})});an("mbox","{:text}",{ifMode:"math",createAtom:t=>new $i(ui(Xt({},t),{type:"mord",body:cr(t.args[0]),mode:"math"})),serialize:(t,e)=>Rg("\\mbox",t.bodyToLatex(ui(Xt({},e),{defaultMode:"text"})))});an("text","{:text}",{ifMode:"math",applyMode:"text"});an(["class","htmlClass"],"{name:string}{content:auto*}",{createAtom:t=>new $i(ui(Xt({},t),{type:"mord",body:cr(t.args[1])})),serialize:(t,e)=>!t.args[0]||e.skipStyles?t.bodyToLatex(e):`${t.command}{${t.args[0]}}{${t.bodyToLatex(e)}}`,render:(t,e)=>{var i;return t.createBox(e,{classes:(i=t.args[0])!=null?i:"",boxType:"lift"})}});an(["cssId","htmlId"],"{id:string}{content:auto*}",{createAtom:t=>new $i(ui(Xt({},t),{type:"mord",body:cr(t.args[1])})),serialize:(t,e)=>{var i;return!((i=t.args)!=null&&i[0])||e.skipStyles?t.bodyToLatex(e):`${t.command}{${t.args[0]}}{${t.bodyToLatex(e)}}`},render:(t,e)=>{var i;let n=t.createBox(e);return n.cssId=(i=t.args[0])!=null?i:"",n}});an("htmlData","{data:string}{content:auto*}",{createAtom:t=>new $i(ui(Xt({},t),{type:"mord",body:cr(t.args[1])})),serialize:(t,e)=>{var i;return!((i=t.args)!=null&&i[0])||e.skipStyles?t.bodyToLatex(e):`\\htmlData{${t.args[0]}}{${t.bodyToLatex(e)}}`},render:(t,e)=>{var i;let n=t.createBox(e);return n.htmlData=(i=t.args[0])!=null?i:"",n}});an(["style","htmlStyle"],"{data:string}{content:auto*}",{createAtom:t=>new $i(ui(Xt({},t),{type:"mord",body:cr(t.args[1])})),serialize:(t,e)=>{var i;return!((i=t.args)!=null&&i[0])||e.skipStyles?t.bodyToLatex(e):`${t.command}{${t.args[0]}}{${t.bodyToLatex(e)}}`},render:(t,e)=>{var i;let n=t.createBox(e);return n.htmlStyle=(i=t.args[0])!=null?i:"",n}});an("href","{url:string}{content:auto*}",{createAtom:t=>new $i(ui(Xt({},t),{type:"mord",body:cr(t.args[1])})),render:(t,e)=>{var i;let n=t.createBox(e),r=(i=t.args[0])!=null?i:"";return r&&(n.htmlData=`href=${r}`),n}});an("em","{:rest}",{createAtom:t=>new $i(ui(Xt({},t),{body:cr(t.args[0])})),serialize:(t,e)=>e.skipStyles?t.bodyToLatex(e):`{\\em ${t.bodyToLatex(e)}}`,render:(t,e)=>t.createBox(e,{classes:"ML__emph",boxType:"lift"})});an("emph","{:auto}",{createAtom:t=>new $i(ui(Xt({},t),{body:cr(t.args[1])})),serialize:(t,e)=>e.skipStyles?t.bodyToLatex(e):`\\emph{${t.bodyToLatex(e)}}`,render:(t,e)=>t.createBox(e,{classes:"ML__emph",boxType:"lift"})});var vii={"\\bigl":{mclass:"mopen",size:1},"\\Bigl":{mclass:"mopen",size:2},"\\biggl":{mclass:"mopen",size:3},"\\Biggl":{mclass:"mopen",size:4},"\\bigr":{mclass:"mclose",size:1},"\\Bigr":{mclass:"mclose",size:2},"\\biggr":{mclass:"mclose",size:3},"\\Biggr":{mclass:"mclose",size:4},"\\bigm":{mclass:"mrel",size:1},"\\Bigm":{mclass:"mrel",size:2},"\\biggm":{mclass:"mrel",size:3},"\\Biggm":{mclass:"mrel",size:4},"\\big":{mclass:"mord",size:1},"\\Big":{mclass:"mord",size:2},"\\bigg":{mclass:"mord",size:3},"\\Bigg":{mclass:"mord",size:4}};an(["bigl","Bigl","biggl","Biggl","bigr","Bigr","biggr","Biggr","bigm","Bigm","biggm","Biggm","big","Big","bigg","Bigg"],"{:delim}",{createAtom:t=>{var e;return new gOi(ui(Xt({},t),{delim:(e=t.args[0])!=null?e:".",size:vii[t.command].size,delimType:vii[t.command].mclass}))},serialize:(t,e)=>Js([t.command,/^[a-zA-Z]/.test(t.value)?`{${t.value}}`:t.value])});an(["hspace","hspace*"],"{width:value}",{createAtom:t=>{var e;return new rpe(ui(Xt({},t),{width:(e=t.args[0])!=null?e:{dimension:0}}))}});an(["mkern","kern","mskip","hskip","mspace"],"{width:value}",{createAtom:t=>{var e;return new rpe(ui(Xt({},t),{width:(e=t.args[0])!=null?e:{dimension:0}}))}});an("mathchoice","{:math}{:math}{:math}{:math}",{createAtom:t=>new $i(t),render:(t,e)=>{let i=0,n=e.mathstyle.id;(n===bXe||n===_T)&&(i=1),(n===jU||n===av)&&(i=2),(n===Tz||n===wC)&&(i=3);let r=cr(t.args[i]);return $i.createBox(e,r)},serialize:(t,e)=>`\\mathchoice{${$i.serialize(t.args[0],e)}}{${$i.serialize(t.args[1],e)}}{${$i.serialize(t.args[2],e)}}{${$i.serialize(t.args[3],e)}}`});an("mathop","{:auto}",{createAtom:t=>new $i(ui(Xt({},t),{type:"mop",body:cr(t.args[0]),limits:"over-under",isFunction:!0,captureSelection:!0})),render:(t,e)=>{var i;let n=$i.createBox(e,t.body);if(t.superscript||t.subscript){let r=(i=t.subsupPlacement)!=null?i:"auto";n=r==="over-under"||r==="auto"&&e.isDisplayStyle?t.attachLimits(e,{base:n}):t.attachSupsub(e,{base:n})}return t.caret&&(n.caret=t.caret),new Hn(t.bind(e,n),{type:"op",isSelected:t.isSelected,classes:"ML__op-group"})},serialize:(t,e)=>{let i=[Rg(t.command,t.bodyToLatex(e))];return t.explicitSubsupPlacement&&(t.subsupPlacement==="over-under"&&i.push("\\limits"),t.subsupPlacement==="adjacent"&&i.push("\\nolimits"),t.subsupPlacement==="auto"&&i.push("\\displaylimits")),i.push(t.supsubToLatex(e)),Js(i)}});an(["mathbin","mathrel","mathopen","mathclose","mathpunct","mathord","mathinner"],"{:auto}",{createAtom:t=>new $i(ui(Xt({},t),{type:{"\\mathbin":"mbin","\\mathrel":"mrel","\\mathopen":"mopen","\\mathclose":"mclose","\\mathpunct":"mpunct","\\mathord":"mord","\\mathinner":"minner"}[t.command],body:cr(t.args[0])}))});an(["operatorname","operatorname*"],"{operator:math}",{createAtom:t=>{let e=cr(t.args[0]).map(i=>{var n;return i.type!=="first"&&(i.type="mord",i.value=(n={"∗":"*","−":"-"}[i.value])!=null?n:i.value,i.isFunction=!1,!i.style.variant&&!i.style.variantStyle&&(i.style.variant="main",i.style.variantStyle="up")),i});return new $i(ui(Xt({},t),{type:"mop",body:e,isFunction:!0,limits:t.command==="\\operatorname"?"adjacent":"over-under"}))},render:(t,e)=>{var i;let n=$i.createBox(e,t.body);if(t.superscript||t.subscript){let r=(i=t.subsupPlacement)!=null?i:"auto";n=r==="over-under"||r==="auto"&&e.isDisplayStyle?t.attachLimits(e,{base:n}):t.attachSupsub(e,{base:n})}return t.caret&&(n.caret=t.caret),new Hn(t.bind(e,n),{type:"op",isSelected:t.isSelected,classes:"ML__op-group"})},serialize:(t,e)=>{let i=[Rg(t.command,t.bodyToLatex(e))];return t.explicitSubsupPlacement&&(t.subsupPlacement==="over-under"&&i.push("\\limits"),t.subsupPlacement==="adjacent"&&i.push("\\nolimits"),t.subsupPlacement==="auto"&&i.push("\\displaylimits")),i.push(t.supsubToLatex(e)),Js(i)}});an(["char","unicode"],"{charcode:value}",{createAtom:t=>new $i(ui(Xt({},t),{type:t.mode==="text"?"text":"mord"})),serialize:t=>{var e;return`${t.command}${Bm((e=t.args[0])!=null?e:{number:10067,base:"hexadecimal"})}`},render:(t,e)=>{let i=e.evaluate(t.args[0]);return(!i||!("number"in i))&&(i={number:10067,base:"hexadecimal"}),t.value=String.fromCodePoint(i.number),t.createBox(e)}});an("rule","[raise:value]{width:value}{thickness:value}",{createAtom:t=>new $i(t),render:(t,e)=>{var i,n,r;let o=new $a({parent:e,mathstyle:"textstyle"},t.style),s=o.toEm((i=t.args[0])!=null?i:{dimension:0}),a=o.toEm((n=t.args[1])!=null?n:{dimension:10}),l=o.toEm((r=t.args[2])!=null?r:{dimension:10}),g=new Hn(null,{classes:"ML__rule",type:"ord"});return g.width=a,g.height=l+s,g.depth=-s,g.setStyle("border-right-width",a,"em"),g.setStyle("border-top-width",l,"em"),g.setStyle("border-color",t.style.color),g.setStyle("vertical-align",s,"em"),t.isSelected&&g.setStyle("opacity","50%"),t.bind(o,g),t.caret&&(g.caret=t.caret),g.wrap(e)},serialize:t=>`\\rule${t.args[0]?`[${Bm(t.args[0])}]`:""}{${Bm(t.args[1])}}{${Bm(t.args[2])}}`});an(["overline","underline"],"{:auto}",{createAtom:t=>new $i(ui(Xt({},t),{body:cr(t.args[0])})),render:(t,e)=>{let i=t.command.substring(1),n=new $a({parent:e,mathstyle:"cramp"},t.style),r=$i.createBox(n,t.body);if(!r)return null;let o=n.metrics.defaultRuleThickness/n.scalingFactor,s=new Hn(null,{classes:i+"-line"});s.height=o,s.maxFontSize=o*1.125*n.scalingFactor;let a;return i==="overline"?a=new xh({shift:0,children:[{box:r},3*o,{box:s},o]}):a=new xh({top:r.height,children:[o,{box:s},3*o,{box:r}]}),t.caret&&(a.caret=t.caret),new Hn(a,{classes:i,type:"ignore"})}});an("overset","{:auto}{base:auto}",{createAtom:t=>{let e=cr(t.args[1]);return new qw(ui(Xt({},t),{above:cr(t.args[0]),body:e,skipBoundary:!1,boxType:ipe(e)}))},serialize:(t,e)=>Rg(t.command,t.aboveToLatex(e),t.bodyToLatex(e))});an("underset","{:auto}{base:auto}",{createAtom:t=>{let e=cr(t.args[1]);return new qw(ui(Xt({},t),{below:cr(t.args[0]),body:e,skipBoundary:!1,boxType:ipe(e)}))},serialize:(t,e)=>Rg(t.command,t.belowToLatex(e),t.bodyToLatex(e))});an("overunderset","{above:auto}{below:auto}{base:auto}",{createAtom:t=>{let e=cr(t.args[2]);return new qw(ui(Xt({},t),{above:cr(t.args[0]),below:cr(t.args[1]),body:e,skipBoundary:!1,boxType:ipe(e)}))},serialize:(t,e)=>Rg(t.command,t.belowToLatex(e),t.bodyToLatex(e))});an(["stackrel","stackbin"],"[below:auto]{above:auto}{base:auto}",{createAtom:t=>new qw(ui(Xt({},t),{body:cr(t.args[2]),above:cr(t.args[1]),below:cr(t.args[0]),skipBoundary:!1,boxType:t.command==="\\stackrel"?"rel":"bin"})),serialize:(t,e)=>Rg(t.command,t.aboveToLatex(e),t.bodyToLatex(e))});an("smash","[:string]{:auto}",{createAtom:t=>{var e,i,n,r;return new lq(ui(Xt({},t),{body:cr(t.args[1]),smashHeight:(i=(e=t.args[0])==null?void 0:e.includes("t"))!=null?i:!0,smashDepth:(r=(n=t.args[0])==null?void 0:n.includes("b"))!=null?r:!0}))}});an("vphantom","{:auto}",{createAtom:t=>new lq(ui(Xt({},t),{body:cr(t.args[0]),isInvisible:!0,smashWidth:!0}))});an("hphantom","{:auto}",{createAtom:t=>new lq(ui(Xt({},t),{body:cr(t.args[0]),isInvisible:!0,smashHeight:!0,smashDepth:!0}))});an("phantom","{:auto}",{createAtom:t=>new lq(ui(Xt({},t),{body:cr(t.args[0]),isInvisible:!0}))});an("mathstrut","",{createAtom:t=>new lq(ui(Xt({},t),{body:[new $i({value:"("})],isInvisible:!0}))});an("not","{:math}",{createAtom:t=>{let e=cr(t.args[0]);return e.length===0?new $i(ui(Xt({},t),{type:"mrel",value:""})):new $i(ui(Xt({},t),{body:[new jE(ui(Xt({},t),{body:"",align:"right"})),...e],captureSelection:!0}))},serialize:(t,e)=>{let i=t.args[0],n=i&&typeof i=="object"&&"group"in i;return t.value!==""?n?`\\not{${$i.serialize(i.group,e)}}`:`\\not${$i.serialize(i,e)}`:n?"\\not{}":"\\not"},render:(t,e)=>{if(t.value)return t.createBox(e);let i=t.args[0]&&typeof t.args[0]=="object"&&"group"in t.args[0]?"ord":ipe(cr(t.args[0])),n=$i.createBox(e,t.body,{type:i});return t.caret&&(n.caret=t.caret),t.bind(e,n)}});an(["ne","neq"],"",{createAtom:t=>new $i(ui(Xt({},t),{type:"mrel",body:[new jE(ui(Xt({},t),{body:"",align:"right",boxType:"rel"})),new $i(ui(Xt({},t),{value:"="}))],captureSelection:!0})),serialize:t=>t.command});an("rlap","{:auto}",{createAtom:t=>new jE(ui(Xt({},t),{body:cr(t.args[0]),align:"right"}))});an("llap","{:auto}",{createAtom:t=>new jE(ui(Xt({},t),{body:cr(t.args[0]),align:"left"}))});an("mathrlap","{:math}",{createAtom:t=>new jE(ui(Xt({},t),{body:cr(t.args[0]),align:"right"}))});an("mathllap","{:math}",{createAtom:t=>new jE(ui(Xt({},t),{body:cr(t.args[0]),align:"left"}))});an("raisebox","{:value}{:text}",{createAtom:t=>{var e;return new WD(ui(Xt({},t),{body:cr(t.args[1]),padding:{dimension:0},offset:(e=t.args[0])!=null?e:{dimension:0}}))},serialize:(t,e)=>{var i;return Rg("\\raisebox",(i=Bm(t.offset))!=null?i:"0pt",t.bodyToLatex(e))}});an("raise","{:value}{:auto}",{createAtom:t=>{var e;return new WD(ui(Xt({},t),{body:cr(t.args[1]),padding:{dimension:0},offset:(e=t.args[0])!=null?e:{dimension:0}}))},serialize:(t,e)=>{var i;return Rg("\\raise",(i=Bm(t.offset))!=null?i:"0pt",t.bodyToLatex(e))}});an("lower","{:value}{:auto}",{createAtom:t=>{var e;return new WD(ui(Xt({},t),{body:cr(t.args[1]),padding:{dimension:0},offset:(e=MB(t.args[0],-1))!=null?e:{dimension:0}}))},serialize:(t,e)=>{var i,n;return Rg("\\lower",(n=Bm(MB((i=t.offset)!=null?i:{dimension:0},-1)))!=null?n:"0pt",t.bodyToLatex(e))}});wp("0123456789/@.?!");uji(65,90);uji(97,122);wp([["\\forall",8704],["\\exists",8707],["\\nexists",8708,"mord","ams"],["\\mid",8739,"mrel"],["\\top",8868],["\\bot",8869]]);wp([["\\#",35],["\\&",38],["\\parallelogram",9649],["\\spadesuit",9824],["\\heartsuit",9825],["\\diamondsuit",9826],["\\clubsuit",9827],["\\flat",9837],["\\natural",9838],["\\sharp",9839]]);wp([["\\backslash",92],["\\nabla",8711],["\\partial",8706],["\\ell",8467],["\\hbar",8463],["\\pounds",163],["\\euro",8364]]);wp([["\\rightarrow",8594],["\\to",8594],["\\leftarrow",8592],["\\gets",8592],["\\Rightarrow",8658],["\\Leftarrow",8656],["\\longrightarrow",10230],["\\longleftarrow",10229],["\\Longrightarrow",10233],["\\implies",10233],["\\Longleftarrow",10232],["\\impliedby",10232],["\\longleftrightarrow",10231],["\\biconditional",10231],["\\Longleftrightarrow",10234],["\\mapsto",8614],["\\longmapsto",10236],["\\uparrow",8593],["\\downarrow",8595],["\\Uparrow",8657],["\\Downarrow",8659],["\\updownarrow",8597],["\\Updownarrow",8661],["\\hookrightarrow",8618],["\\hookleftarrow",8617],["\\rightharpoonup",8640],["\\leftharpoonup",8636],["\\rightharpoondown",8641],["\\leftharpoondown",8637],["\\searrow",8600],["\\nearrow",8599],["\\swarrow",8601],["\\nwarrow",8598],["\\originalof",8886],["\\laplace",8886],["\\imageof",8887],["\\Laplace",8887]],"mrel");wp([["\\mapsfrom",8612,"mrel"],["\\Mapsfrom",10502,"mrel"],["\\MapsTo",10503,"mrel"],["\\Yup",8516,"mord"],["\\lightning",8623,"mrel"],["\\leftarrowtriangle",8701,"mrel"],["\\rightarrowtriangle",8702,"mrel"],["\\leftrightarrowtriangle",8703,"mrel"],["\\boxdot",8865,"mbin"],["\\bigtriangleup",9651,"mbin"],["\\bigtriangledown",9661,"mbin"],["\\boxbar",9707,"mbin"],["\\Lbag",10181,"mopen"],["\\Rbag",10182,"mclose"],["\\llbracket",10214,"mopen"],["\\rrbracket",10215,"mclose"],["\\longmapsfrom",10235,"mrel"],["\\Longmapsfrom",10237,"mrel"],["\\Longmapsto",10238,"mrel"],["\\boxslash",10692,"mbin"],["\\boxbslash",10693,"mbin"],["\\boxast",10694,"mbin"],["\\boxcircle",10695,"mbin"],["\\boxbox",10696,"mbin"],["\\fatsemi",10783,"mop"],["\\leftslice",10918,"mrel"],["\\rightslice",10919,"mrel"],["\\interleave",10996,"mbin"],["\\biginterleave",11004,"mop"],["\\sslash",11005,"mbin"],["\\talloblong",11006,"mbin"]]);wp([["\\lbrace",123,"mopen"],["\\rbrace",125,"mclose"],["\\lparen",40,"mopen"],["\\rparen",41,"mclose"],["\\langle",10216,"mopen"],["\\rangle",10217,"mclose"],["\\lfloor",8970,"mopen"],["\\rfloor",8971,"mclose"],["\\lceil",8968,"mopen"],["\\rceil",8969,"mclose"],["\\vert",8739],["\\lvert",8739,"mopen"],["\\rvert",8739,"mclose"],["\\|",8741],["\\Vert",8741],["\\mVert",8741],["\\lVert",8741,"mopen"],["\\rVert",8741,"mclose"],["\\lbrack",91,"mopen"],["\\rbrack",93,"mclose"],["\\{",123,"mopen"],["\\}",125,"mclose"],["(",40,"mopen"],[")",41,"mclose"],["[",91,"mopen"],["]",93,"mclose"],["\\ulcorner",9484,"mopen","ams"],["\\urcorner",9488,"mclose","ams"],["\\llcorner",9492,"mopen","ams"],["\\lrcorner",9496,"mclose","ams"],["\\lgroup",10222,"mopen"],["\\rgroup",10223,"mclose"],["\\lmoustache",9136,"mopen"],["\\rmoustache",9137,"mclose"]]);wp([["\\dashrightarrow",8674],["\\dashleftarrow",8672],["\\Rrightarrow",8667],["\\Lleftarrow",8666],["\\leftrightarrows",8646],["\\rightleftarrows",8644],["\\curvearrowright",8631],["\\curvearrowleft",8630],["\\rightrightarrows",8649],["\\leftleftarrows",8647],["\\upuparrows",8648],["\\downdownarrows",8650],["\\vartriangle",9651],["\\triangleq",8796],["\\vartriangleleft",8882],["\\trianglelefteq",8884],["\\ntriangleleft",8938],["\\ntrianglelefteq",8940],["\\vartriangleright",8883],["\\trianglerighteq",8885],["\\ntriangleright",8939],["\\ntrianglerighteq",8941],["\\blacktriangleleft",9664],["\\blacktriangleright",9654],["\\leftarrowtail",8610],["\\rightarrowtail",8611],["\\looparrowright",8620],["\\looparrowleft",8619],["\\twoheadleftarrow",8606],["\\twoheadrightarrow",8608],["\\twoheadrightarrowtail",10518],["\\rightleftharpoons",8652],["\\leftrightharpoons",8651],["\\Rsh",8625],["\\Lsh",8624],["\\circlearrowright",8635],["\\circlearrowleft",8634],["\\restriction",8638],["\\upharpoonright",8638],["\\upharpoonleft",8639],["\\downharpoonright",8642],["\\downharpoonleft",8643],["\\rightsquigarrow",8669],["\\leadsto",8669],["\\leftrightsquigarrow",8621],["\\multimap",8888],["\\nleftarrow",8602],["\\nrightarrow",8603],["\\nRightarrow",8655],["\\nLeftarrow",8653],["\\nleftrightarrow",8622],["\\nLeftrightarrow",8654],["\\nvrightarrow",8696],["\\nvtwoheadrightarrow",10496],["\\nvrightarrowtail",10516],["\\nvtwoheadrightarrowtail",10519],["\\shortparallel",8741],["\\nless",8814],["\\nleqslant",57360],["\\lneq",10887],["\\lneqq",8808],["\\nleqq",57361],["\\lvertneqq",57356],["\\lnsim",8934],["\\lnapprox",10889],["\\nprec",8832],["\\npreceq",8928],["\\precnsim",8936],["\\precnapprox",10937],["\\nsim",8769],["\\nshortmid",57350],["\\nmid",8740],["\\nvdash",8876],["\\nvDash",8877],["\\ngtr",8815],["\\ngeqslant",57359],["\\ngeqq",57358],["\\gneq",10888],["\\gneqq",8809],["\\gvertneqq",57357],["\\gnsim",8935],["\\gnapprox",10890],["\\nsucc",8833],["\\nsucceq",8929],["\\succnsim",8937],["\\succnapprox",10938],["\\ncong",8774],["\\nshortparallel",57351],["\\nparallel",8742],["\\nVDash",8879],["\\nsupseteqq",57368],["\\supsetneq",8843],["\\varsupsetneq",57371],["\\supsetneqq",10956],["\\varsupsetneqq",57369],["\\nVdash",8878],["\\precneqq",10933],["\\succneqq",10934],["\\nsubseteqq",57366],["\\leqslant",10877],["\\geqslant",10878],["\\gtrsim",8819],["\\approxeq",8778],["\\thickapprox",8776],["\\lessapprox",10885],["\\gtrapprox",10886],["\\precapprox",10935],["\\succapprox",10936],["\\thicksim",8764],["\\succsim",8831],["\\precsim",8830],["\\backsim",8765],["\\eqsim",8770],["\\backsimeq",8909],["\\lesssim",8818],["\\nleq",8816],["\\ngeq",8817],["\\smallsmile",8995],["\\smallfrown",8994],["\\leqq",8806],["\\eqslantless",10901],["\\lll",8920],["\\lessgtr",8822],["\\lesseqgtr",8922],["\\lesseqqgtr",10891],["\\risingdotseq",8787],["\\fallingdotseq",8786],["\\subseteqq",10949],["\\Subset",8912],["\\sqsubset",8847],["\\preccurlyeq",8828],["\\curlyeqprec",8926],["\\vDash",8872],["\\Vvdash",8874],["\\bumpeq",8783],["\\Bumpeq",8782],["\\geqq",8807],["\\eqslantgtr",10902],["\\ggg",8921],["\\gtrless",8823],["\\gtreqless",8923],["\\gtreqqless",10892],["\\supseteqq",10950],["\\Supset",8913],["\\sqsupset",8848],["\\succcurlyeq",8829],["\\curlyeqsucc",8927],["\\Vdash",8873],["\\shortmid",8739],["\\between",8812],["\\pitchfork",8916],["\\varpropto",8733],["\\backepsilon",8717],["\\llless",8920],["\\gggtr",8921],["\\doteqdot",8785],["\\Doteq",8785],["\\eqcirc",8790],["\\circeq",8791],["\\therefore",8756],["\\because",8757]],"mrel","ams");wp([["+",43],["-",8722],["−",8722],["\\pm",177],["\\mp",8723],["*",8727],["\\times",215],["\\div",247],["\\divides",8739],["\\cdot",8901],["\\cap",8745],["\\cup",8746],["\\setminus",8726],["\\land",8743],["\\wedge",8743],["\\lor",8744],["\\vee",8744],["\\circ",8728],["\\bigcirc",9711],["\\bullet",8729],["\\oplus",8853],["\\ominus",8854],["\\otimes",8855],["\\odot",8857],["\\oslash",8856],["\\bigtriangleup",9651],["\\bigtriangledown",9661],["\\triangleleft",9667],["\\triangleright",9657],["\\And",38],["\\dagger",8224],["\\dag",8224],["\\ddag",8225],["\\ddagger",8225],["\\ast",8727],["\\star",8902],["\\bigstar",9733],["\\diamond",8900]],"mbin");wp([["\\lhd",8882],["\\rhd",8883],["\\lessdot",8918],["\\gtrdot",8919],["\\ltimes",8905],["\\rtimes",8906],["\\leftthreetimes",8907],["\\rightthreetimes",8908],["\\intercal",8890],["\\dotplus",8724],["\\doublebarwedge",10846],["\\divideontimes",8903],["\\centerdot",8901],["\\smallsetminus",8726],["\\barwedge",8892],["\\veebar",8891],["\\nor",8891],["\\curlywedge",8911],["\\curlyvee",8910],["\\boxminus",8863],["\\boxplus",8862],["\\boxtimes",8864],["\\boxdot",8865],["\\circleddash",8861],["\\circledast",8859],["\\circledcirc",8858],["\\unlhd",8884],["\\unrhd",8885]],"mbin","ams");wp([["\\surd",8730],["\\S",167],["\\infty",8734],["\\prime",8242],["\\doubleprime",8243],["\\angle",8736],["`",8216],["\\$",36],["\\%",37],["\\_",95],["\\alpha",945],["\\beta",946],["\\gamma",947],["\\delta",948],["\\epsilon",1013],["\\varepsilon",949],["\\zeta",950],["\\eta",951],["\\theta",952],["\\vartheta",977],["\\iota",953],["\\kappa",954],["\\varkappa",1008,"mord","ams"],["\\lambda",955],["\\mu",956],["\\nu",957],["\\xi",958],["\\omicron",111],["\\pi",960],["\\varpi",982],["\\rho",961],["\\varrho",1009],["\\sigma",963],["\\varsigma",962],["\\tau",964],["\\phi",981],["\\varphi",966],["\\upsilon",965],["\\chi",967],["\\psi",968],["\\omega",969],["\\Gamma",915],["\\Delta",916],["\\Theta",920],["\\Lambda",923],["\\Xi",926],["\\Pi",928],["\\Sigma",931],["\\Upsilon",933],["\\Phi",934],["\\Psi",936],["\\Omega",937],["\\digamma",989,"mord","ams"],["\\varkappa",1008,"mord","ams"],["\\coppa",985,"mord","ams"],["\\koppa",985,"mord","ams"],["\\Coppa",984,"mord","ams"],["\\Koppa",984,"mord","ams"],["\\sampi",993,"mord","ams"],["\\Sampi",992,"mord","ams"],["\\emptyset",8709]]);wp([["=",61],["<",60],["\\lt",60],[">",62],["\\gt",62],["\\le",8804],["\\leq",8804],["\\ge",8805],["\\geq",8805],["\\ll",8810],["\\gg",8811],["\\coloneq",8788],["\\coloneqq",8788],["\\colonequals",8788],["\\measeq",8797],["\\eqdef",8798],["\\questeq",8799],[":",58],["\\cong",8773],["\\equiv",8801],["\\prec",8826],["\\preceq",10927],["\\succ",8827],["\\succeq",10928],["\\perp",10178],["\\propto",8733],["\\Colon",8759],["\\smile",8995],["\\frown",8994],["\\sim",8764],["\\doteq",8784],["\\bowtie",8904],["\\Join",8904],["\\asymp",8781],["\\sqsubseteq",8849],["\\sqsupseteq",8850],["\\approx",8776],["\\~",126],["\\leftrightarrow",8596],["\\Leftrightarrow",8660],["\\models",8872],["\\vdash",8866],["\\dashv",8867],["\\roundimplies",10608],["\\in",8712],["\\notin",8713],["\\ni",8715],["\\owns",8715],["\\subset",8834],["\\supset",8835],["\\subseteq",8838],["\\supseteq",8839],["\\differencedelta",8710],["\\mvert",8739],["\\parallel",8741],["\\simeq",8771]],"mrel");wp([["\\lnot",172],["\\neg",172],["\\triangle",9651],["\\subsetneq",8842],["\\varsubsetneq",57370],["\\subsetneqq",10955],["\\varsubsetneqq",57367],["\\nsubset",8836],["\\nsupset",8837],["\\nsubseteq",8840],["\\nsupseteq",8841]],"mrel","ams");wp([["\\wp",8472],["\\aleph",8501]]);wp([["\\blacktriangle",9650],["\\hslash",8463],["\\Finv",8498],["\\Game",8513],["\\eth",240],["\\mho",8487],["\\Bbbk",107],["\\yen",165],["\\square",9633],["\\Box",9633],["\\blacksquare",9632],["\\circledS",9416],["\\circledR",174],["\\triangledown",9661],["\\blacktriangledown",9660],["\\checkmark",10003],["\\diagup",9585],["\\measuredangle",8737],["\\sphericalangle",8738],["\\backprime",8245],["\\backdoubleprime",8246],["\\Diamond",9674],["\\lozenge",9674],["\\blacklozenge",10731],["\\varnothing",8709],["\\complement",8705],["\\maltese",10016],["\\beth",8502],["\\daleth",8504],["\\gimel",8503]],"mord","ams");wp([["\\ ",160],["~",160]],"space");an(["!",",",":",";",">","enskip","enspace","quad","qquad"],"",{createAtom:t=>new rpe(t)});an("space","",{createAtom:t=>new rpe(t)});wp([["\\colon",58],["\\cdotp",8901],["\\vdots",8942,"mord"],["\\ldotp",46],[",",44],[";",59]],"mpunct");wp([["\\cdots",8943],["\\ddots",8945],["\\ldots",8230],["\\mathellipsis",8230]],"minner");wp([["\\/",47],["|",8739,"mord"],["\\imath",305],["\\jmath",567],["\\degree",176],["'",8242],['"',8221]]);var rPe={main:["Main-Regular","ML__cmr"],"main-italic":["Main-Italic","ML__cmr ML__it"],"main-bold":["Main-Bold","ML__cmr ML__bold"],"main-bolditalic":["Main-BoldItalic","ML__cmr ML__bold ML__it"],normal:["Main-Regular","ML__cmr"],"normal-bold":["Main-Bold","ML__mathbf"],"normal-italic":["Math-Italic","ML__mathit"],"normal-bolditalic":["Math-BoldItalic","ML__mathbfit"],roman:["Main-Regular","ML__cmr"],"roman-bold":["Main-Bold","ML__mathbf"],"roman-italic":["Math-Italic","ML__mathit"],"roman-bolditalic":["Math-BoldItalic","ML__mathbfit"],ams:["AMS-Regular","ML__ams"],"ams-bold":["AMS-Regular","ML__ams ML__bold"],"ams-italic":["AMS-Regular","ML__ams ML__it"],"ams-bolditalic":["AMS-Regular","ML__ams ML__bold ML__it"],"sans-serif":["SansSerif-Regular","ML__sans"],"sans-serif-bold":["SansSerif-Regular","ML__sans ML__bold"],"sans-serif-italic":["SansSerif-Regular","ML__sans ML__it"],"sans-serif-bolditalic":["SansSerif-Regular","ML__sans ML__bold ML__it"],calligraphic:["Caligraphic-Regular","ML__cal"],"calligraphic-bold":["Caligraphic-Regular","ML__cal ML__bold"],"calligraphic-italic":["Caligraphic-Regular","ML__cal ML__it"],"calligraphic-bolditalic":["Caligraphic-Regular","ML__cal ML__bold ML__it"],script:["Script-Regular","ML__script"],"script-bold":["Script-Regular","ML__script ML__bold"],"script-italic":["Script-Regular","ML__script ML__it"],"script-bolditalic":["Script-Regular","ML__script ML__bold ML__it"],fraktur:["Fraktur-Regular","ML__frak"],"fraktur-bold":["Fraktur-Regular","ML__frak ML__bold"],"fraktur-italic":["Fraktur-Regular","ML__frak ML__it"],"fraktur-bolditalic":["Fraktur-Regular","ML__frak ML__bold ML__it"],monospace:["Typewriter-Regular","ML__tt"],"monospace-bold":["Typewriter-Regular","ML__tt ML__bold"],"monospace-italic":["Typewriter-Regular","ML__tt ML__it"],"monospace-bolditalic":["Typewriter-Regular","ML__tt ML__bold ML__it"],"double-struck":["AMS-Regular","ML__bb"],"double-struck-bold":["AMS-Regular","ML__bb ML__bold"],"double-struck-italic":["AMS-Regular","ML__bb ML_italic"],"double-struck-bolditalic":["AMS-Regular","ML__bb ML_bolditalic"]},xgt={"double-struck":/^[A-Z ]$/,script:/^[A-Z ]$/,calligraphic:/^[\dA-Z ]$/,fraktur:/^[\dA-Za-z ]$|^[!"#$%&'()*+,\-./:;=?[]^’‘]$/,monospace:/^[\dA-Za-z ]$|^[!"&'()*+,\-./:;=?@[\]^_~\u0131\u0237\u0393\u0394\u0398\u039B\u039E\u03A0\u03A3\u03A5\u03A8\u03A9]$/,"sans-serif":/^[\dA-Za-z ]$|^[!"&'()*+,\-./:;=?@[\]^_~\u0131\u0237\u0393\u0394\u0398\u039B\u039E\u03A0\u03A3\u03A5\u03A8\u03A9]$/},wOi=/^[\u03B1-\u03C9]|\u03D1|\u03D5|\u03D6|\u03F1|\u03F5]$/,iOr=/^[\u0393|\u0394\u0398\u039B\u039E\u03A0\u03A3\u03A5\u03A6\u03A8\u03A9]$/,nOr=[/^[a-z]$/,/^[A-Z]$/,wOi,iOr],rOr={iso:["it","it","it","it"],tex:["it","it","it","up"],french:["it","up","up","up"],upright:["up","up","up","up"]},oOr=class extends Rv{constructor(){super("math")}createAtom(t,e,i){var n,r,o,s,a,l;if(e===null)return new $i({type:"mord",mode:"math",command:t,value:t,style:i});let g;try{g=(o=(r=globalThis.MathfieldElement)==null?void 0:r.isFunction((n=e.command)!=null?n:t))!=null?o:!1}catch{g=!1}if(e.definitionType==="symbol"){let c=new $i({type:(s=e.type)!=null?s:"mord",mode:"math",command:(a=e.command)!=null?a:t,value:String.fromCodePoint(e.codepoint),isFunction:g,style:i});return t.startsWith("\\")&&(c.verbatimLatex=t),c}let u=new $i({type:"mord",mode:"math",command:(l=e.command)!=null?l:t,value:t,isFunction:g,style:i});return t.startsWith("\\")&&(u.verbatimLatex=t),u}serialize(t,e){let i=sOr(t,ui(Xt({},e),{defaultMode:"math"}));return i.length===0||e.defaultMode!=="text"?i:["$ ",...i," $"]}getFont(t,e){var i,n,r;if(e.variant,e.fontFamily){let u=e.fontFamily;e.fontSeries==="b"&&e.fontShape==="it"?u+="-bolditalic":e.fontSeries==="b"?u+="-bold":e.fontShape==="it"&&(u+="-italic");let c=(i=rPe[u])!=null?i:rPe[e.fontFamily];if(!c)return console.error(`Unknown font family variant: ${u}`),null;let[d,I]=c;return I&&(t.classes+=" "+I),d}let{variant:o}=e,{variantStyle:s}=e;if(o==="normal"&&!s&&/[\u00A3\u0131\u0237]/.test(t.value)&&(o="main",s="italic"),o==="normal"&&!s&&t.value.length===1){let u=!1;nOr.forEach((c,d)=>{var I;c.test(t.value)&&rOr[(I=e.letterShapeStyle)!=null?I:"tex"][d]==="it"&&(u=!0)}),u&&(s=$jr(s))}s==="up"&&(s=void 0);let a=s?o+"-"+s:o,[l,g]=rPe[a];if(xgt[o]&&!xgt[o].test(t.value)){let u=Igt(t.value,o,s);return u||(u=(n=Igt(t.value,o))!=null?n:t.value,t.classes+=(r={bold:" ML__bold",italic:" ML__it","bold-italic":" ML__bold ML__it"}[s??""])!=null?r:""),t.value=u,null}return wOi.test(t.value)&&(t.classes+=" lcGreek"),g&&(t.classes+=" "+g),l}};

new oOr;




var Zii={roman:"","sans-serif":"ML__sans",monospace:"ML__tt"},dOr=class extends Rv{constructor(){super("text")}createAtom(t,e,i){return e&&e.definitionType==="symbol"?new aq(t,String.fromCodePoint(e.codepoint),i??{}):null}serialize(t,e){return cOr(t,ui(Xt({},e),{defaultMode:"text"}),e.defaultMode!=="text")}getFont(t,e){var i,n,r,o,s;let{fontFamily:a}=e;if(Zii[a])t.classes+=" "+Zii[a];else if(a){let l=Cji(a);l&&t.setStyle("font-family",l)}if(e.fontShape&&(t.classes+=" ",t.classes+=(i={it:"ML__it",sl:"ML__shape_sl",sc:"ML__shape_sc",ol:"ML__shape_ol"}[e.fontShape])!=null?i:""),e.fontSeries){let l=e.fontSeries.match(/(.?[lbm])?(.?[cx])?/);l&&(t.classes+=" ",t.classes+=(r={ul:"ML__series_ul",el:"ML__series_el",l:"ML__series_l",sl:"ML__series_sl",m:"",sb:"ML__series_sb",b:"ML__bold",eb:"ML__series_eb",ub:"ML__series_ub"}[(n=l[1])!=null?n:""])!=null?r:"",t.classes+=" ",t.classes+=(s={uc:"ML__series_uc",ec:"ML__series_ec",c:"ML__series_c",sc:"ML__series_sc",n:"",sx:"ML__series_sx",x:"ML__series_x",ex:"ML__series_ex",ux:"ML__series_ux"}[(o=l[2])!=null?o:""])!=null?s:"")}return"Main-Regular"}};new dOr;var IOr=class extends Rv{constructor(){super("latex")}createAtom(t){return new rp(t)}serialize(t,e){return t.filter(i=>i instanceof rp&&!i.isSuggestion).map(i=>i.value)}getFont(){return null}};new IOr;



var mOr=new Set(["Backquote","Digit0","Digit1","Digit2","Digit3","Digit4","Digit5","Digit6","Digit7","Digit8","Digit9","Minus","Equal","IntlYen","KeyQ","KeyW","KeyE","KeyR","KeyT","KeyY","KeyU","KeyI","KeyO","KeyP","BracketLeft","BracketRight","Backslash","KeyA","KeyS","KeyD","KeyF","KeyG","KeyH","KeyJ","KeyK","KeyL","Semicolon","Quote","IntlBackslash","KeyZ","KeyX","KeyC","KeyV","KeyB","KeyN","KeyM","Comma","Period","Slash","IntlRo","Space","Numpad0","Numpad1","Numpad2","Numpad3","Numpad4","Numpad5","Numpad6","Numpad7","Numpad8","Numpad9","NumpadAdd","NumpadComma","NumpadDecimal","NumpadDivide","NumpadEqual","NumpadHash","NumpadMultiply","NumpadParenLeft","NumpadParenRight","NumpadStar","NumpadSubstract"]);

var H1=class r5{static get scrim(){return r5._scrim||(r5._scrim=new r5),r5._scrim}static open(e){r5.scrim.open(e)}static close(){r5.scrim.close()}static get state(){return r5.scrim.state}static get element(){return r5.scrim.element}constructor(e){var i,n;this.lightDismiss=(i=e?.lightDismiss)!=null?i:!0,this.translucent=(n=e?.translucent)!=null?n:!1,this.state="closed"}get element(){if(this._element)return this._element;let e=document.createElement("div");return e.setAttribute("role","presentation"),e.style.position="fixed",e.style.contain="content",e.style.top="0",e.style.left="0",e.style.right="0",e.style.bottom="0",e.style.zIndex="var(--scrim-zindex, 10099)",e.style.outline="none",this.translucent?(e.style.background="rgba(255, 255, 255, .2)",e.style.backdropFilter="contrast(40%)"):e.style.background="transparent",this._element=e,e}open(e){var i;if(this.state!=="closed")return;this.state="opening",this.onDismiss=e?.onDismiss,this.savedActiveElement=R6();let{element:n}=this;((i=e?.root)!=null?i:document.body).appendChild(n),n.addEventListener("click",this),document.addEventListener("touchmove",this,!1),document.addEventListener("scroll",this,!1);let r=window.innerWidth-document.documentElement.clientWidth;this.savedMarginRight=document.body.style.marginRight,this.savedOverflow=document.body.style.overflow,document.body.style.overflow="hidden";let o=Number.parseFloat(getComputedStyle(document.body).marginRight);document.body.style.marginRight=`${o+r}px`;let s=document.querySelector(".MLK__plate");if(s instanceof HTMLElement){this.savedMlkPaddingRight=s.style.paddingRight;let a=Number.parseFloat(getComputedStyle(s).paddingRight);s.style.paddingRight=`${a+r}px`}e!=null&&e.child&&n.append(e.child),this.state="open"}close(){var e,i,n,r,o;if(this.state!=="open"){this.element.parentElement;return}this.state="closing",typeof this.onDismiss=="function"&&this.onDismiss(),this.onDismiss=void 0;let{element:s}=this;s.removeEventListener("click",this),document.removeEventListener("touchmove",this,!1),document.removeEventListener("scroll",this,!1),s.remove(),document.body.style.overflow=(e=this.savedOverflow)!=null?e:"",document.body.style.marginRight=(i=this.savedMarginRight)!=null?i:"";let a=document.querySelector(".MLK__plate");a instanceof HTMLElement&&(a.style.paddingRight=(n=this.savedMlkPaddingRight)!=null?n:""),R6()!==this.savedActiveElement&&((o=(r=this.savedActiveElement)==null?void 0:r.focus)==null||o.call(r)),s.innerHTML="",this.state="closed"}handleEvent(e){this.lightDismiss&&(e.target===this._element&&e.type==="click"?(this.close(),e.preventDefault(),e.stopPropagation()):e.target===document&&(e.type==="touchmove"||e.type==="scroll")&&(this.close(),e.preventDefault(),e.stopPropagation()))}};









var vOr=class extends Zg{constructor(){super("latex")}createAtom(t){return new rp(t)}onPaste(t,e){if(!e)return!1;let i=typeof e=="string"?e:e.getData("application/x-latex")||e.getData("text/plain");return i&&t.model.contentWillChange({inputType:"insertFromPaste",data:i})?(t.stopCoalescingUndo(),t.stopRecording(),this.insert(t.model,i)&&(t.startRecording(),t.snapshot("paste"),t.model.contentDidChange({inputType:"insertFromPaste"}),zc(t)),t.startRecording(),!0):!1}insert(t,e,i){if(!t.contentWillChange({data:e,inputType:"insertText"}))return!1;i||(i={}),i.insertionMode||(i.insertionMode="replaceSelection"),i.selectionMode||(i.selectionMode="placeholder");let{silenceNotifications:n}=t;i.silenceNotifications&&(t.silenceNotifications=!0);let r=t.silenceNotifications;t.silenceNotifications=!0,i.insertionMode==="replaceSelection"&&!t.selectionIsCollapsed?t.deleteAtoms(nf(t.selection)):i.insertionMode==="replaceAll"?(t.root.setChildren([],"body"),t.position=0):i.insertionMode==="insertBefore"?t.collapseSelection("backward"):i.insertionMode==="insertAfter"&&t.collapseSelection("forward");let o=[];for(let l of e)v_r.test(l)&&o.push(new rp(l));let s=t.at(t.position);if(s instanceof Vae&&(s=s.lastChild),!(s.parent instanceof Vae)){let l=new Vae;s.parent.addChildAfter(l,s),s=l.firstChild}let a=s.parent.addChildrenAfter(o,s);return t.silenceNotifications=r,i.selectionMode==="before"||(i.selectionMode==="item"?t.setSelection(t.anchor,t.offsetOf(a)):a&&(t.position=t.offsetOf(a))),t.contentDidChange({data:e,inputType:"insertText"}),t.silenceNotifications=n,!0}};


new vOr;
sC({applyStyle:ZOr},{target:"mathfield",canUndo:!0,changeContent:!0});

















var F3=null,Nii,Bii,sPe=((Bii=(Nii=globalThis?.document)==null?void 0:Nii.currentScript)==null?void 0:Bii.src)||document.baseURI;

var mv="not-loaded";










var rwt=3,LS;




sC({performWithFeedback:(t,e)=>YOr(t,e)});

sC({complete:RD},{target:"mathfield",audioFeedback:"return",canUndo:!0,changeContent:!0,changeSelection:!0});sC({dispatchEvent:(t,e,i)=>{var n,r;return(r=(n=t.host)==null?void 0:n.dispatchEvent(new CustomEvent(e,{detail:i})))!=null?r:!1}},{target:"mathfield"});sC({nextSuggestion:VOr,previousSuggestion:FOr},{target:"mathfield",audioFeedback:"keypress",changeSelection:!0});
var hke="mathlive#virtual-keyboard-message";
var Mgt=class MOi{constructor(){this.targetOrigin=window.origin,this.originValidator="same-origin",this.targetWindow=window.top,this._boundingRect=new DOMRect(0,0,0,0),this._isShifted=!1,window.addEventListener("message",this),this.sendMessage("proxy-created"),this.listeners={}}static get singleton(){return this._singleton||(this._singleton=new MOi),this._singleton}getKeycap(e){}setKeycap(e,i){this.sendConnectedMessage("update-setting",{setKeycap:{keycap:e,value:i}})}set alphabeticLayout(e){this.sendConnectedMessage("update-setting",{alphabeticLayout:e})}set layouts(e){this.sendConnectedMessage("update-setting",{layouts:e})}get normalizedLayouts(){return[]}set editToolbar(e){this.sendConnectedMessage("update-setting",{editToolbar:e})}set container(e){throw new Error("Container inside an iframe cannot be changed")}show(e){this.dispatchEvent(new CustomEvent("before-virtual-keyboard-toggle",{detail:{visible:!0},bubbles:!0,cancelable:!0,composed:!0}))&&(this.sendConnectedMessage("show",e),this.dispatchEvent(new Event("virtual-keyboard-toggle")))}hide(e){this.dispatchEvent(new CustomEvent("before-virtual-keyboard-toggle",{detail:{visible:!1},bubbles:!0,cancelable:!0,composed:!0}))&&(this.sendMessage("hide",e),this.dispatchEvent(new Event("virtual-keyboard-toggle")))}get isShifted(){return this._isShifted}get visible(){return this._boundingRect.height>0}set visible(e){e?this.show():this.hide()}get boundingRect(){return this._boundingRect}executeCommand(e){return this.sendMessage("execute-command",{command:e}),!0}updateToolbar(e){this.sendConnectedMessage("update-toolbar",e)}update(e){this.sendConnectedMessage("update-setting",e)}connect(){this.sendMessage("connect")}disconnect(){this.sendMessage("disconnect")}addEventListener(e,i,n){this.listeners[e]||(this.listeners[e]=new Set),this.listeners[e].has(i)||this.listeners[e].add(i)}dispatchEvent(e){return!this.listeners[e.type]||this.listeners[e.type].size===0?!0:(this.listeners[e.type].forEach(i=>{typeof i=="function"?i(e):i?.handleEvent(e)}),!e.defaultPrevented)}removeEventListener(e,i,n){this.listeners[e]&&this.listeners[e].delete(i)}handleEvent(e){if(swt(e)){if(e.source!==this.targetWindow||!QZt(e.origin,this.originValidator))return;this.handleMessage(e.data)}}handleMessage(e){let{action:i}=e;if(i==="execute-command"){let{command:n}=e;PU(n)==="virtual-keyboard"&&this.executeCommand(n);return}if(i==="synchronize-proxy"){this._boundingRect=e.boundingRect,this._isShifted=e.isShifted;return}if(i==="geometry-changed"){this._boundingRect=e.boundingRect,this.dispatchEvent(new Event("geometrychange"));return}}sendMessage(e,i={}){if(!this.targetWindow)throw new DOMException("A frame does not have access to the top window and can't communicate with the keyboard.","SecurityError");this.targetWindow.postMessage(Xt({type:hke,action:e},i),this.targetOrigin)}sendConnectedMessage(e,i={}){this.sendMessage("connect"),this.sendMessage(e,i)}},Wgt={numeric:{label:"123",labelClass:"MLK__tex-math",tooltip:"keyboard.tooltip.numeric",rows:[[{latex:"x",shift:"y",variants:["y","z","t","r","x^2","x^n","x^{#?}","x_n","x_i","x_{#?}",{latex:"f(#?)",class:"small"},{latex:"g(#?)",class:"small"}]},{latex:"n",shift:"a",variants:["i","j","p","k","a","u"]},"[separator-5]","[7]","[8]","[9]","[/]","[separator-5]",{latex:"\\exponentialE",shift:"\\ln",variants:["\\exp","\\times 10^{#?}","\\ln","\\log_{10}","\\log","\\lg","\\operatorname{lb}"]},{latex:"\\imaginaryI",variants:["\\Re","\\Im","\\imaginaryJ","\\Vert #0 \\Vert"]},{latex:"\\pi",shift:"\\sin",variants:["\\prod",{latex:"\\theta",aside:"theta"},{latex:"\\rho",aside:"rho"},{latex:"\\tau",aside:"tau"},"\\sin","\\cos","\\tan"]}],[{label:"<",latex:"<",class:"hide-shift",shift:{latex:"\\le",label:"≤"}},{label:">",latex:">",class:"hide-shift",shift:{latex:"\\ge",label:"≥"}},"[separator-5]","[4]","[5]","[6]","[*]","[separator-5]",{class:"hide-shift",latex:"#@^2}",shift:"#@^{\\prime}}"},{latex:"#@^{#0}}",class:"hide-shift",shift:"#@_{#?}"},{class:"hide-shift",latex:"\\sqrt{#0}",shift:{latex:"\\sqrt[#0]{#?}}"}}],["[(]","[)]","[separator-5]","[1]","[2]","[3]","[-]","[separator-5]",{latex:"\\int^{\\infty}_{0}\\!#?\\,\\mathrm{d}x",class:"small hide-shift",shift:"\\int",variants:[{latex:"\\int_{#?}^{#?}",class:"small"},{latex:"\\int",class:"small"},{latex:"\\iint",class:"small"},{latex:"\\iiint",class:"small"},{latex:"\\oint",class:"small"},"\\mathrm{d}x",{latex:"\\dfrac{\\mathrm{d}}{\\mathrm{d} x}",class:"small"},{latex:"\\frac{\\partial}{\\partial x}",class:"small"},"\\partial"]},{class:"hide-shift",latex:"\\forall",shift:"\\exists"},{label:"[backspace]",width:1}],[{label:"[shift]",width:2},"[separator-5]","[0]","[.]","[=]","[+]","[separator-5]","[left]","[right]",{label:"[action]",width:1}]]},greek:{label:"&alpha;&beta;&gamma;",labelClass:"MLK__tex-math",tooltip:"keyboard.tooltip.greek",rows:[[{label:"<i>&#x03c6;</i>",class:"MLK__tex hide-shift",insert:"\\varphi",aside:"phi var.",shift:"\\Phi"},{label:"<i>&#x03c2;</i>",class:"MLK__tex hide-shift",insert:"\\varsigma",aside:"sigma var.",shift:"\\Sigma"},{label:"<i>&#x03f5;</i>",class:"MLK__tex hide-shift",insert:"\\epsilon",aside:"epsilon",shift:'\\char"0190'},{label:"<i>&rho;</i>",class:"MLK__tex hide-shift",insert:"\\rho",aside:"rho",shift:'\\char"3A1'},{label:"<i>&tau;</i>",class:"MLK__tex hide-shift",insert:"\\tau",aside:"tau",shift:'\\char"3A4'},{label:"<i>&upsilon;</i>",class:"MLK__tex hide-shift",insert:"\\upsilon",aside:"upsilon",shift:"\\Upsilon"},{label:"<i>&theta;</i>",class:"MLK__tex hide-shift",insert:"\\theta",aside:"theta",shift:"\\Theta"},{label:"<i>&iota;</i>",class:"MLK__tex hide-shift",insert:"\\iota",aside:"iota",shift:'\\char"399'},{label:"<i>&omicron;</i>",class:"MLK__tex hide-shift",insert:"\\omicron",aside:"omicron",shift:'\\char"39F'},{label:"<i>&pi;</i>",class:"MLK__tex hide-shift",insert:"\\pi",aside:"pi",shift:"\\Pi"}],["[separator-5]",{label:"<i>&alpha;</i>",class:"MLK__tex hide-shift",insert:"\\alpha",aside:"alpha",shift:'\\char"391'},{label:"<i>&sigma;</i>",class:"MLK__tex hide-shift",insert:"\\sigma",aside:"sigma",shift:"\\Sigma"},{label:"<i>&delta;</i>",class:"MLK__tex hide-shift",insert:"\\delta",aside:"delta",shift:"\\Delta"},{latex:"\\phi",class:"MLK__tex hide-shift",insert:"\\phi",aside:"phi",shift:"\\Phi"},{label:"<i>&gamma;</i>",class:"MLK__tex hide-shift",insert:"\\gamma",aside:"gamma",shift:"\\Gamma"},{label:"<i>&eta;</i>",class:"MLK__tex hide-shift",insert:"\\eta",aside:"eta",shift:'\\char"397'},{label:"<i>&xi;</i>",class:"MLK__tex hide-shift",insert:"\\xi",aside:"xi",shift:"\\Xi"},{label:"<i>&kappa;</i>",class:"MLK__tex hide-shift",insert:"\\kappa",aside:"kappa",shift:"\\Kappa"},{label:"<i>&lambda;</i>",class:"MLK__tex hide-shift",insert:"\\lambda",aside:"lambda",shift:"\\Lambda"},"[separator-5]"],["[shift]",{label:"<i>&zeta;</i>",class:"MLK__tex hide-shift",insert:"\\zeta",aside:"zeta",shift:'\\char"396'},{label:"<i>&chi;</i>",class:"MLK__tex hide-shift",insert:"\\chi",aside:"chi",shift:'\\char"3A7'},{label:"<i>&psi;</i>",class:"MLK__tex hide-shift",insert:"\\psi",aside:"psi",shift:"\\Psi"},{label:"<i>&omega;</i>",class:"MLK__tex hide-shift",insert:"\\omega",aside:"omega",shift:"\\Omega"},{label:"<i>&beta;</i>",class:"MLK__tex hide-shift",insert:"\\beta",aside:"beta",shift:'\\char"392'},{label:"<i>&nu;</i>",class:"MLK__tex hide-shift",insert:"\\nu",aside:"nu",shift:'\\char"39D'},{label:"<i>&mu;</i>",class:"MLK__tex hide-shift",insert:"\\mu",aside:"mu",shift:'\\char"39C'},"[backspace]"],["[separator]",{label:"<i>&#x03b5;</i>",class:"MLK__tex",insert:"\\varepsilon",aside:"epsilon var."},{label:"<i>&#x03d1;</i>",class:"MLK__tex",insert:"\\vartheta",aside:"theta var."},{label:"<i>&#x3f0;</i>",class:"MLK__tex",insert:"\\varkappa",aside:"kappa var."},{label:"<i>&#x03d6;</i>",class:"MLK__tex",insert:"\\varpi",aside:"pi var."},{label:"<i>&#x03f1;</i>",class:"MLK__tex",insert:"\\varrho",aside:"rho var."},"[left]","[right]","[action]"]]},symbols:{label:"&infin;≠∈",labelClass:"MLK__tex",tooltip:"keyboard.tooltip.symbols",rows:[[{latex:"\\sin",shift:"\\sin^{-1}",variants:[{class:"small",latex:"\\sinh"},{class:"small",latex:"\\sin^{-1}"},{class:"small",latex:"\\operatorname{arsinh}"}]},"\\ln",{latex:"\\mathrm{abs}",insert:"\\mathrm{abs}\\left(#0\\right)"},{latex:"\\rightarrow",shift:"\\Rightarrow",variants:[{latex:"\\implies",aside:"implies"},{latex:"\\to",aside:"to"},"\\dashv",{latex:"\\roundimplies",aside:"round implies"}]},{latex:"\\exists",variants:["\\nexists"],shift:"\\nexists"},{latex:"\\in",shift:"\\notin",variants:["\\notin","\\owns"]},"\\cup",{latex:"\\overrightarrow{#@}",shift:"\\overleftarrow{#@}",variants:["\\overleftarrow{#@}","\\bar{#@}","\\vec{#@}","\\hat{#@}","\\check{#@}","\\dot{#@}","\\ddot{#@}","\\mathring{#@}","\\breve{#@}","\\acute{#@}","\\tilde{#@}","\\grave{#@}"]},{class:"small hide-shift",latex:"\\lim_{#?}",shift:"\\lim_{x\\to\\infty}",variants:[{class:"small",latex:"\\liminf_{#?}"},{class:"small",latex:"\\limsup_{#?}"}]},"\\exponentialE"],[{latex:"\\cos",shift:"\\cos^{-1}",variants:[{class:"small",latex:"\\cosh"},{class:"small",latex:"\\cos^{-1}"},{class:"small",latex:"\\operatorname{arcosh}"}]},{latex:"\\log",shift:"\\log_{10}",variants:["\\log_{#0}","\\log_{10}"]},"\\left\\vert#0\\right\\vert",{latex:"\\larr",shift:"\\lArr",variants:[{latex:"\\impliedby",aside:"implied by"},{latex:"\\gets",aside:"gets"},"\\lArr","\\vdash",{latex:"\\models",aside:"models"}]},{latex:"\\forall",shift:"\\lnot",variants:[{latex:"\\land",aside:"and"},{latex:"\\lor",aside:"or"},{latex:"\\oplus",aside:"xor"},{latex:"\\lnot",aside:"not"},{latex:"\\downarrow",aside:"nor"},{latex:"\\uparrow",aside:"nand"},{latex:"\\curlywedge",aside:"nor"},{latex:"\\bar\\curlywedge",aside:"nand"}]},{latex:"\\ni",shift:"\\not\\owns"},"\\cap",{latex:"\\overline{#@}",shift:"\\underline{#@}",variants:["\\overbrace{#@}","\\overlinesegment{#@}","\\overleftrightarrow{#@}","\\overrightarrow{#@}","\\overleftarrow{#@}","\\overgroup{#@}","\\underbrace{#@}","\\underlinesegment{#@}","\\underleftrightarrow{#@}","\\underrightarrow{#@}","\\underleftarrow{#@}","\\undergroup{#@}"]},{class:"hide-shift small",latex:"\\int",shift:"\\iint",variants:[{latex:"\\int_{#?}^{#?}",class:"small"},{latex:"\\int",class:"small"},{latex:"\\smallint",class:"small"},{latex:"\\iint",class:"small"},{latex:"\\iiint",class:"small"},{latex:"\\oint",class:"small"},"\\intop","\\iiint","\\oiint","\\oiiint","\\intclockwise","\\varointclockwise","\\ointctrclockwise","\\intctrclockwise"]},{latex:"\\pi",shift:"\\tau",variants:["\\tau"]}],[{latex:"\\tan",shift:"\\tan^{-1}",variants:[{class:"small",latex:"\\tanh"},{class:"small",latex:"\\tan^{-1}"},{class:"small",latex:"\\operatorname{artanh}"},{class:"small",latex:"\\arctan"},{class:"small",latex:"\\operatorname{arctg}"},{class:"small",latex:"\\operatorname{tg}"}]},{latex:"\\exp",insert:"\\exp\\left(#0\\right)",variants:["\\exponentialE^{#0}"]},"\\left\\Vert#0\\right\\Vert",{latex:"\\lrArr",shift:"\\leftrightarrow",variants:[{latex:"\\iff",aside:"if and only if"},"\\leftrightarrow","\\leftrightarrows","\\Leftrightarrow",{latex:"^\\biconditional",aside:"biconditional"}]},{latex:"\\vert",shift:"!"},{latex:"#@^{\\complement}",aside:"complement",variants:[{latex:"\\setminus",aside:"set minus"},{latex:"\\smallsetminus",aside:"small set minus"}]},{latex:"\\subset",shift:"\\subseteq",variants:["\\subset","\\subseteq","\\subsetneq","\\varsubsetneq","\\subsetneqq","\\nsubset","\\nsubseteq","\\supset","\\supseteq","\\supsetneq","\\supsetneqq","\\nsupset","\\nsupseteq"]},{latex:"#@^{\\prime}",shift:"#@^{\\doubleprime}",variants:["#@^{\\doubleprime}","#@\\degree"]},{latex:"\\mathrm{d}",shift:"\\partial",variants:["\\mathrm{d}x",{latex:"\\dfrac{\\mathrm{d}}{\\mathrm{d} x}",class:"small"},{latex:"\\frac{\\partial}{\\partial x}",class:"small"},"\\partial"]},{latex:"\\infty",variants:["\\aleph_0","\\aleph_1","\\omega","\\mathfrak{m}"]}],[{label:"[shift]",width:2},{class:"box",latex:",",shift:";",variants:[";","?"]},{class:"box",latex:"\\colon",shift:"\\Colon",variants:[{latex:"\\Colon",aside:"such that",class:"box"},{latex:":",aside:"ratio",class:"box"},{latex:"\\vdots",aside:"",class:"box"},{latex:"\\ddots",aside:"",class:"box"},{latex:"\\ldotp",aside:"low dot",class:"box"},{latex:"\\cdotp",aside:"center dot",class:"box"},{latex:"\\ldots",aside:"low ellipsis",class:"box"},{latex:"\\cdots",aside:"center ellipsis",class:"box"},{latex:"\\therefore",aside:"therefore",class:"box"},{latex:"\\because",aside:"because",class:"box"}]},{class:"box",latex:"\\cdot",aside:"centered dot",shift:"\\ast",variants:["\\circ","\\bigcirc","\\bullet","\\odot","\\oslash","\\circledcirc","\\ast","\\star","\\times","\\doteq","\\doteqdot"]},"[separator]","[left]","[right]",{label:"[backspace]",width:1,class:"action hide-shift"},{label:"[action]",width:1}]]},compact:{label:"compact",rows:[["[+]","[-]","[*]","[/]","[=]","[.]","[(]","[)]","\\sqrt{#0}","#@^{#?}"],["[1]","[2]","[3]","[4]","[5]","[6]","[7]","[8]","[9]","[0]"],["[hr]"],["[undo]","[redo]","[separator]","[separator]","[separator]","[left]","[right]",{label:"[backspace]",class:"action hide-shift"},"[hide-keyboard]"]]},minimalist:{label:"minimalist",layers:[{style:`
          div.minimalist-backdrop {
            display: flex;
            justify-content: center;
          }          
          div.minimalist-container {
            --keycap-height: 40px;
            --keycap-max-width: 53px;
            --keycap-small-font-size: 12px;
            background: var(--keyboard-background);
            padding: 20px 20px 0px 20px;
            border-top-left-radius: 8px;
            border-top-right-radius: 8px;
            border: 1px solid var(--keyboard-border);
            box-shadow: 0 0 32px rgb(0 0 0 / 30%);
          }        
        `,backdrop:"minimalist-backdrop",container:"minimalist-container",rows:[["+","-","\\times",{latex:"\\frac{#@}{#0}",class:"small"},"=","[.]","(",")",{latex:"\\sqrt{#0}",class:"small"},{latex:"#@^{#?}",class:"small"}],["1","2","3","4","5","6","7","8","9","0"],["[hr]"],["[undo]","[redo]","[separator]","[separator]","[separator]","[left]","[right]",{label:"[backspace]",class:"action hide-shift"},"[hide-keyboard]"]]}]},"numeric-only":{label:"123",labelClass:"MLK__tex-math",tooltip:"keyboard.tooltip.numeric",id:"numeric-only",rows:[["7","8","9","[separator]",{label:"[backspace]",width:2}],["4","5","6","[separator]","[separator]","[separator]"],["1","2","3","[separator]","[separator]","[separator]"],["0",{label:"[.]",variants:[]},"-","[separator]","[left]","[right]"]]}},l1e={0:["\\varnothing","\\infty"],1:["\\frac{1}{#@}","#@^{-1}","\\times 10^{#?}","\\phi","\\imaginaryI"],2:["\\frac{1}{2}","#@^2","\\sqrt2","\\exponentialE"],3:["\\frac{1}{3}","#@^3","\\sqrt3","\\pi"],4:["\\frac{1}{4}","#@^4"],5:["\\frac{1}{5}","#@^5","\\sqrt5"],6:["\\frac{1}{6}","#@^6"],7:["\\frac{1}{7}","#@^7"],8:["\\frac{1}{8}","#@^8"],9:["\\frac{1}{9}","#@^9"],".":[".",",",";","\\colon"],",":["{,}",".",";","\\colon"],a:[{latex:"\\aleph",aside:"aleph"},{latex:"\\forall",aside:"for all"},"å","à","á","â","ä","æ"],A:[{latex:"\\aleph",aside:"aleph"},{latex:"\\forall",aside:"for all"},"Å","À","Á","Â","Ä","Æ"],b:[{latex:"\\beth",aside:"beth"}],c:[{latex:"\\C",aside:"set of complex numbers"},"ç"],d:[{latex:"\\daleth",aside:"daleth"}],e:[{latex:"\\exponentialE",aside:"exponential e"},{latex:"\\exists",aside:"there is"},{latex:"\\nexists",aside:"there isn’t"},"è","é","ê","ë"],E:[{latex:"\\exponentialE",aside:"exponential e"},{latex:"\\exists",aside:"there is"},{latex:"\\nexists",aside:"there isn’t"},"È","É","Ê","Ë"],g:[{latex:"\\gimel",aside:"gimel"}],h:[{latex:"\\hbar",aside:"h bar"},{latex:"\\hslash",aside:"h slash"}],i:[{latex:"\\imaginaryI",aside:"imaginary i"},"ì","í","î","ï"],I:[{latex:"\\imaginaryI",aside:"imaginary i"},"Ì","Í","Î","Ï"],j:[{latex:"\\imaginaryJ",aside:"imaginary j"}],l:[{latex:"\\ell",aside:"ell"}],n:[{latex:"\\mathbb{N}",aside:"set of natural numbers"},"ñ"],o:["ø","œ","ò","ó","ô","ö"],O:["ø","Œ","Ò","Ó","Ô","Ö"],p:[{latex:"\\mathbb{P}",aside:"set of primes"}],q:[{latex:"\\mathbb{Q}",aside:"set of rational numbers"}],r:[{latex:"\\mathbb{R}",aside:"set of real numbers"}],u:["ù","ú","û","ü"],U:["Ù","Ú","Û","Ü"],z:[{latex:"\\mathbb{Z}",aside:"set of integers"}],y:["ý","ÿ"],Y:["Ÿ"],space:[{latex:'\\char"203A\\!\\char"2039',insert:"\\!",aside:"negative thin space<br>⁻³⧸₁₈ em"},{latex:'\\char"203A\\,\\char"2039',insert:"\\,",aside:"thin space<br>³⧸₁₈ em"},{latex:'\\char"203A\\:\\char"2039',insert:"\\:",aside:"medium space<br>⁴⧸₁₈ em"},{latex:'\\char"203A\\;\\char"2039',insert:"\\;",aside:"thick space<br>⁵⧸₁₈ em"},{latex:'\\char"203A\\ \\char"2039',insert:"\\ ",aside:"⅓ em"},{latex:'\\char"203A\\enspace\\char"2039',insert:"\\enspace",aside:"½ em"},{latex:'\\char"203A\\quad\\char"2039',insert:"\\quad",aside:"1 em"},{latex:'\\char"203A\\qquad\\char"2039',insert:"\\qquad",aside:"2 em"}]},Dae;





















var $Or=`<svg xmlns="http://www.w3.org/2000/svg" style="display: none;">

<symbol id="svg-delete-backward" viewBox="0 0 576 512">
  <path d="M432.1 208.1L385.9 256L432.1 303C442.3 312.4 442.3 327.6 432.1 336.1C423.6 346.3 408.4 346.3 399 336.1L352 289.9L304.1 336.1C295.6 346.3 280.4 346.3 271 336.1C261.7 327.6 261.7 312.4 271 303L318.1 256L271 208.1C261.7 199.6 261.7 184.4 271 175C280.4 165.7 295.6 165.7 304.1 175L352 222.1L399 175C408.4 165.7 423.6 165.7 432.1 175C442.3 184.4 442.3 199.6 432.1 208.1V208.1zM512 64C547.3 64 576 92.65 576 128V384C576 419.3 547.3 448 512 448H205.3C188.3 448 172 441.3 160 429.3L9.372 278.6C3.371 272.6 0 264.5 0 256C0 247.5 3.372 239.4 9.372 233.4L160 82.75C172 70.74 188.3 64 205.3 64L512 64zM528 128C528 119.2 520.8 112 512 112H205.3C201 112 196.9 113.7 193.9 116.7L54.63 256L193.9 395.3C196.9 398.3 201 400 205.3 400H512C520.8 400 528 392.8 528 384V128z"/>
</symbol>

<symbol id="svg-shift" viewBox="0 0 384 512">
  <path d="M2.438 252.3C7.391 264.2 19.06 272 32 272h80v160c0 26.51 21.49 48 48 48h64C250.5 480 272 458.5 272 432v-160H352c12.94 0 24.61-7.797 29.56-19.75c4.953-11.97 2.219-25.72-6.938-34.88l-160-176C208.4 35.13 200.2 32 192 32S175.6 35.13 169.4 41.38l-160 176C.2188 226.5-2.516 240.3 2.438 252.3zM192 86.63L313.4 224H224v208H160V224H70.63L192 86.63z"/>
</symbol>

<symbol id="svg-commit" viewBox="0 0 512 512">
  <path d="M135 432.1l-128-128C2.344 300.3 0 294.2 0 288s2.344-12.28 7.031-16.97l128-128c9.375-9.375 24.56-9.375 33.94 0s9.375 24.56 0 33.94L81.94 264H464v-208C464 42.75 474.8 32 488 32S512 42.75 512 56V288c0 13.25-10.75 24-24 24H81.94l87.03 87.03c9.375 9.375 9.375 24.56 0 33.94S144.4 442.3 135 432.1z"/>
</symbol>


<symbol id="circle-plus" viewBox="0 0 512 512"><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM232 344c0 13.3 10.7 24 24 24s24-10.7 24-24V280h64c13.3 0 24-10.7 24-24s-10.7-24-24-24H280V168c0-13.3-10.7-24-24-24s-24 10.7-24 24v64H168c-13.3 0-24 10.7-24 24s10.7 24 24 24h64v64z"/></symbol>

<symbol id="svg-command" viewBox="0 0 640 512">
  <path d="M34.495 36.465l211.051 211.05c4.686 4.686 4.686 12.284 0 16.971L34.495 475.535c-4.686 4.686-12.284 4.686-16.97 0l-7.071-7.07c-4.686-4.686-4.686-12.284 0-16.971L205.947 256 10.454 60.506c-4.686-4.686-4.686-12.284 0-16.971l7.071-7.07c4.686-4.687 12.284-4.687 16.97 0zM640 468v-10c0-6.627-5.373-12-12-12H300c-6.627 0-12 5.373-12 12v10c0 6.627 5.373 12 12 12h328c6.627 0 12-5.373 12-12z"/>
</symbol>

<symbol id="svg-undo" viewBox="0 0 512 512">
  <path d="M20 8h10c6.627 0 12 5.373 12 12v110.625C85.196 57.047 165.239 7.715 256.793 8.001 393.18 8.428 504.213 120.009 504 256.396 503.786 393.181 392.834 504 256 504c-63.926 0-122.202-24.187-166.178-63.908-5.113-4.618-5.354-12.561-.482-17.433l7.069-7.069c4.503-4.503 11.749-4.714 16.482-.454C150.782 449.238 200.935 470 256 470c117.744 0 214-95.331 214-214 0-117.744-95.331-214-214-214-82.862 0-154.737 47.077-190.289 116H180c6.627 0 12 5.373 12 12v10c0 6.627-5.373 12-12 12H20c-6.627 0-12-5.373-12-12V20c0-6.627 5.373-12 12-12z"/>
</symbol>
<symbol id="svg-redo" viewBox="0 0 512 512">
  <path d="M492 8h-10c-6.627 0-12 5.373-12 12v110.625C426.804 57.047 346.761 7.715 255.207 8.001 118.82 8.428 7.787 120.009 8 256.396 8.214 393.181 119.166 504 256 504c63.926 0 122.202-24.187 166.178-63.908 5.113-4.618 5.354-12.561.482-17.433l-7.069-7.069c-4.503-4.503-11.749-4.714-16.482-.454C361.218 449.238 311.065 470 256 470c-117.744 0-214-95.331-214-214 0-117.744 95.331-214 214-214 82.862 0 154.737 47.077 190.289 116H332c-6.627 0-12 5.373-12 12v10c0 6.627 5.373 12 12 12h160c6.627 0 12-5.373 12-12V20c0-6.627-5.373-12-12-12z"/>
</symbol>
<symbol id="svg-arrow-left" viewBox="0 0 320 512">
  <path d="M206.7 464.6l-183.1-191.1C18.22 267.1 16 261.1 16 256s2.219-11.97 6.688-16.59l183.1-191.1c9.152-9.594 24.34-9.906 33.9-.7187c9.625 9.125 9.938 24.37 .7187 33.91L73.24 256l168 175.4c9.219 9.5 8.906 24.78-.7187 33.91C231 474.5 215.8 474.2 206.7 464.6z"/>
</symbol>
<symbol id="svg-arrow-right" viewBox="0 0 320 512">
  <path d="M113.3 47.41l183.1 191.1c4.469 4.625 6.688 10.62 6.688 16.59s-2.219 11.97-6.688 16.59l-183.1 191.1c-9.152 9.594-24.34 9.906-33.9 .7187c-9.625-9.125-9.938-24.38-.7187-33.91l168-175.4L78.71 80.6c-9.219-9.5-8.906-24.78 .7187-33.91C88.99 37.5 104.2 37.82 113.3 47.41z"/>
</symbol>
<symbol id="svg-tab" viewBox="0 0 448 512">
  <path d="M32 217.1c0-8.8 7.2-16 16-16h144v-93.9c0-7.1 8.6-10.7 13.6-5.7l143.5 143.1c6.3 6.3 6.3 16.4 0 22.7L205.6 410.4c-5 5-13.6 1.5-13.6-5.7v-93.9H48c-8.8 0-16-7.2-16-16v-77.7m-32 0v77.7c0 26.5 21.5 48 48 48h112v61.9c0 35.5 43 53.5 68.2 28.3l143.6-143c18.8-18.8 18.8-49.2 0-68L228.2 78.9c-25.1-25.1-68.2-7.3-68.2 28.3v61.9H48c-26.5 0-48 21.6-48 48zM436 64h-8c-6.6 0-12 5.4-12 12v360c0 6.6 5.4 12 12 12h8c6.6 0 12-5.4 12-12V76c0-6.6-5.4-12-12-12z"/>
</symbol>
<symbol id="svg-paste" viewBox="0 0 512 512"><path d="M160 32c11.6 0 21.3 8.2 23.5 19.2C185 58.6 191.6 64 199.2 64H208c8.8 0 16 7.2 16 16V96H96V80c0-8.8 7.2-16 16-16h8.8c7.6 0 14.2-5.4 15.7-12.8C138.7 40.2 148.4 32 160 32zM64 64h2.7C65 69 64 74.4 64 80V96c0 17.7 14.3 32 32 32H224c17.7 0 32-14.3 32-32V80c0-5.6-1-11-2.7-16H256c17.7 0 32 14.3 32 32h32c0-35.3-28.7-64-64-64H210.6c-9-18.9-28.3-32-50.6-32s-41.6 13.1-50.6 32H64C28.7 32 0 60.7 0 96V384c0 35.3 28.7 64 64 64H192V416H64c-17.7 0-32-14.3-32-32V96c0-17.7 14.3-32 32-32zM288 480c-17.7 0-32-14.3-32-32V192c0-17.7 14.3-32 32-32h96v56c0 22.1 17.9 40 40 40h56V448c0 17.7-14.3 32-32 32H288zM416 165.3L474.7 224H424c-4.4 0-8-3.6-8-8V165.3zM448 512c35.3 0 64-28.7 64-64V235.9c0-12.7-5.1-24.9-14.1-33.9l-59.9-59.9c-9-9-21.2-14.1-33.9-14.1H288c-35.3 0-64 28.7-64 64V448c0 35.3 28.7 64 64 64H448z"/></symbol>
<symbol id="svg-cut" viewBox="0 0 512 512"><path d="M485.6 444.2L333.6 314.9C326.9 309.2 326.1 299.1 331.8 292.4C337.5 285.6 347.6 284.8 354.4 290.5L506.4 419.8C513.1 425.5 513.9 435.6 508.2 442.4C502.5 449.1 492.4 449.9 485.6 444.2zM485.7 67.76C492.5 62.07 502.5 62.94 508.2 69.69C513.9 76.45 513.1 86.55 506.3 92.24L208.5 343.1C218.3 359.7 224 379.2 224 400C224 461.9 173.9 512 112 512C50.14 512 0 461.9 0 400C0 338.1 50.14 288 112 288C141.5 288 168.4 299.4 188.4 318.1L262.2 256L188.4 193.9C168.4 212.6 141.5 224 112 224C50.14 224 0 173.9 0 112C0 50.14 50.14 0 112 0C173.9 0 224 50.14 224 112C224 132.8 218.3 152.3 208.5 168.9L287 235.1L485.7 67.76zM32 112C32 156.2 67.82 192 112 192C156.2 192 192 156.2 192 112C192 67.82 156.2 32 112 32C67.82 32 32 67.82 32 112zM112 480C156.2 480 192 444.2 192 400C192 355.8 156.2 320 112 320C67.82 320 32 355.8 32 400C32 444.2 67.82 480 112 480z"/></symbol>
<symbol id="svg-copy" viewBox="0 0 512 512"><path d="M272 416C263.2 416 256 423.2 256 432V448c0 17.67-14.33 32-32 32H64c-17.67 0-32-14.33-32-32V192c0-17.67 14.33-32 32-32h112C184.8 160 192 152.8 192 144C192 135.2 184.8 128 176 128H63.99c-35.35 0-64 28.65-64 64l.0098 256C0 483.3 28.65 512 64 512h160c35.35 0 64-28.65 64-64v-16C288 423.2 280.8 416 272 416zM502.6 86.63l-77.25-77.25C419.4 3.371 411.2 0 402.7 0H288C252.7 0 224 28.65 224 64v256c0 35.35 28.65 64 64 64h160c35.35 0 64-28.65 64-64V109.3C512 100.8 508.6 92.63 502.6 86.63zM416 45.25L466.7 96H416V45.25zM480 320c0 17.67-14.33 32-32 32h-160c-17.67 0-32-14.33-32-32V64c0-17.67 14.33-32 32-32h96l.0026 64c0 17.67 14.33 32 32 32H480V320z"/>
</symbol>
<symbol id="svg-angle-double-right" viewBox="0 0 512 512"><path d="M470.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L402.7 256 265.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160zm-352 160l160-160c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L210.7 256 73.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0z"/>
</symbol>
<symbol id="svg-angle-double-left" viewBox="0 0 512 512"><path d="M41.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L109.3 256 246.6 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160zm352-160l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L301.3 256 438.6 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0z"/>
</symbol>
<symbol id="svg-trash" viewBox="0 0 448 512">
  <path d="M336 64l-33.6-44.8C293.3 7.1 279.1 0 264 0h-80c-15.1 0-29.3 7.1-38.4 19.2L112 64H24C10.7 64 0 74.7 0 88v2c0 3.3 2.7 6 6 6h26v368c0 26.5 21.5 48 48 48h288c26.5 0 48-21.5 48-48V96h26c3.3 0 6-2.7 6-6v-2c0-13.3-10.7-24-24-24h-88zM184 32h80c5 0 9.8 2.4 12.8 6.4L296 64H152l19.2-25.6c3-4 7.8-6.4 12.8-6.4zm200 432c0 8.8-7.2 16-16 16H80c-8.8 0-16-7.2-16-16V96h320v368zm-176-44V156c0-6.6 5.4-12 12-12h8c6.6 0 12 5.4 12 12v264c0 6.6-5.4 12-12 12h-8c-6.6 0-12-5.4-12-12zm-80 0V156c0-6.6 5.4-12 12-12h8c6.6 0 12 5.4 12 12v264c0 6.6-5.4 12-12 12h-8c-6.6 0-12-5.4-12-12zm160 0V156c0-6.6 5.4-12 12-12h8c6.6 0 12 5.4 12 12v264c0 6.6-5.4 12-12 12h-8c-6.6 0-12-5.4-12-12z"/>
</symbol>
<symbol id="svg-keyboard-down" viewBox="0 0 576 512"><path d="M64 48c-8.8 0-16 7.2-16 16V240c0 8.8 7.2 16 16 16H512c8.8 0 16-7.2 16-16V64c0-8.8-7.2-16-16-16H64zM0 64C0 28.7 28.7 0 64 0H512c35.3 0 64 28.7 64 64V240c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V64zM159 359c9.4-9.4 24.6-9.4 33.9 0l95 95 95-95c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9L305 505c-4.5 4.5-10.6 7-17 7s-12.5-2.5-17-7L159 393c-9.4-9.4-9.4-24.6 0-33.9zm1-167c0-8.8 7.2-16 16-16H400c8.8 0 16 7.2 16 16v16c0 8.8-7.2 16-16 16H176c-8.8 0-16-7.2-16-16V192zM120 88h16c8.8 0 16 7.2 16 16v16c0 8.8-7.2 16-16 16H120c-8.8 0-16-7.2-16-16V104c0-8.8 7.2-16 16-16zm64 16c0-8.8 7.2-16 16-16h16c8.8 0 16 7.2 16 16v16c0 8.8-7.2 16-16 16H200c-8.8 0-16-7.2-16-16V104zm96-16h16c8.8 0 16 7.2 16 16v16c0 8.8-7.2 16-16 16H280c-8.8 0-16-7.2-16-16V104c0-8.8 7.2-16 16-16zm64 16c0-8.8 7.2-16 16-16h16c8.8 0 16 7.2 16 16v16c0 8.8-7.2 16-16 16H360c-8.8 0-16-7.2-16-16V104zm96-16h16c8.8 0 16 7.2 16 16v16c0 8.8-7.2 16-16 16H440c-8.8 0-16-7.2-16-16V104c0-8.8 7.2-16 16-16z"/></symbol>
</svg>`;



var h5={"[left]":{class:"action hide-shift",label:"<svg class=svg-glyph><use xlink:href=#svg-arrow-left /></svg>",command:"performWithFeedback(moveToPreviousChar)",shift:{label:"<svg class=svg-glyph><use xlink:href=#svg-angle-double-left /></svg>",command:"performWithFeedback(extendSelectionBackward)"}},"[right]":{class:"action hide-shift",label:"<svg class=svg-glyph><use xlink:href=#svg-arrow-right /></svg>",command:"performWithFeedback(moveToNextChar)",shift:{label:"<svg class=svg-glyph><use xlink:href=#svg-angle-double-right /></svg>",command:"performWithFeedback(extendSelectionForward)"}},"[up]":{class:"action hide-shift",label:"↑",command:"performWithFeedback(moveUp)",shift:{label:"↟",command:"performWithFeedback(extendSelectionUpward)"}},"[down]":{class:"action hide-shift",label:"↓",command:"performWithFeedback(moveDown)",shift:{label:"↡",command:"performWithFeedback(extendSelectionDownward)"}},"[return]":{class:"action hide-shift",command:"performWithFeedback(commit)",shift:{command:"performWithFeedback(addRowAfter)"},width:1.5,label:"<svg class=svg-glyph><use xlink:href=#svg-commit /></svg>"},"[action]":{class:"action hide-shift",command:"performWithFeedback(commit)",shift:{label:"<svg class=svg-glyph><use xlink:href=#circle-plus /></svg>",command:"performWithFeedback(addRowAfter)"},width:1.5,label:"<svg class=svg-glyph><use xlink:href=#svg-commit /></svg>"},"[hr]":{class:"separator horizontal-rule"},"[hide-keyboard]":{class:"action",command:["hideVirtualKeyboard"],width:1.5,label:"<svg class=svg-glyph-lg><use xlink:href=#svg-keyboard-down /></svg>"},"[.]":{variants:".",command:"performWithFeedback(insertDecimalSeparator)",shift:",",class:"big-op hide-shift",label:"."},"[,]":{variants:",",command:"performWithFeedback(insertDecimalSeparator)",shift:".",class:"big-op hide-shift",label:","},"[+]":{variants:[{latex:"\\sum_{#0}^{#0}",class:"small"},"\\oplus"],latex:"+",label:"+",class:"big-op hide-shift",shift:{latex:"\\sum",insert:"\\sum",class:"small"}},"[-]":{variants:["\\pm","\\ominus"],latex:"-",label:"&#x2212;",shift:"\\pm",class:"big-op hide-shift"},"[/]":{class:"big-op hide-shift",shift:{class:"",latex:"\\frac{1}{#@}"},variants:["/","\\div","\\%","\\oslash"],latex:"\\frac{#@}{#?}",label:"&divide;"},"[*]":{variants:[{latex:"\\prod_{#0}^{#0}",class:"small"},"\\otimes","\\cdot"],latex:"\\cdot",label:"&times;",shift:{latex:"\\times"},class:"big-op hide-shift"},"[=]":{variants:["\\neq","\\equiv","\\varpropto","\\thickapprox","\\lt","\\gt","\\le","\\ge"],latex:"=",label:"=",shift:{label:"≠",latex:"\\ne"},class:"big-op hide-shift"},"[backspace]":{class:"action bottom right hide-shift",width:1.5,command:"performWithFeedback(deleteBackward)",label:"<svg class=svg-glyph><use xlink:href=#svg-delete-backward /></svg>",shift:{class:"action warning",label:"<svg class=svg-glyph><use xlink:href=#svg-trash /></svg>",command:"deleteAll"}},"[undo]":{class:"ghost if-can-undo",command:"undo",label:"<svg class=svg-glyph><use xlink:href=#svg-undo /></svg>",tooltip:"tooltip.undo"},"[redo]":{class:"ghost  if-can-redo",command:"redo",label:"<svg class=svg-glyph><use xlink:href=#svg-redo /></svg>",tooltip:"tooltip.redo"},"[(]":{variants:[{latex:"\\lbrack",key:"["},"\\langle","\\lfloor","\\lceil",{latex:"\\lbrace",key:"{"}],key:"(",label:"(",shift:{label:"[",key:"["},class:"hide-shift"},"[)]":{variants:[{latex:"\\rbrack",key:"]"},"\\rangle","\\rfloor","\\rceil",{latex:"\\rbrace",key:"}"}],key:")",label:")",shift:{label:"]",latex:"\\rbrack"},class:"hide-shift"},"[0]":{variants:"0",latex:"0",label:"0",shift:"\\infty",class:"hide-shift"},"[1]":{variants:"1",latex:"1",label:"1",shift:"#@^{-1}",class:"hide-shift"},"[2]":{variants:"2",latex:"2",label:"2",shift:"#@^2",class:"hide-shift"},"[3]":{variants:"3",latex:"3",label:"3",shift:"#@^3",class:"hide-shift"},"[4]":{variants:"4",latex:"4",label:"4",shift:"#@^4",class:"hide-shift"},"[5]":{variants:"5",latex:"5",label:"5",shift:"#@^5",class:"hide-shift"},"[6]":{variants:"6",latex:"6",label:"6",shift:"#@^6",class:"hide-shift"},"[7]":{variants:"7",latex:"7",label:"7",shift:"#@^7",class:"hide-shift"},"[8]":{variants:"8",latex:"8",label:"8",shift:"#@^8",class:"hide-shift"},"[9]":{variants:"9",latex:"9",label:"9",shift:"#@^9",class:"hide-shift"},"[separator-5]":{class:"separator",width:.5},"[separator]":{class:"separator"},"[separator-10]":{class:"separator"},"[separator-15]":{class:"separator",width:1.5},"[separator-20]":{class:"separator",width:2},"[separator-50]":{class:"separator",width:5},"[shift]":{class:"shift bottom left",width:1.5,label:"<span class=caps-lock-indicator></span><svg class=svg-glyph><use xlink:href=#svg-shift /></svg>"},"[foreground-color]":{variants:"foreground-color",command:["applyStyle",{color:"red"}],label:"<span style='border-radius: 50%;width:22px;height:22px; border: 3px solid #cc2428; box-sizing: border-box'>"},"[background-color]":{variants:"background-color",command:["applyStyle",{backgroundColor:"yellow"}],label:"<span style='border-radius: 50%;width:22px;height:22px; background:#fff590; box-sizing: border-box'></span>"}};
var Hae;





var kD=class kOi{constructor(){this.originalContainerBottomPadding=null,this.keycapRegistry={},this._shiftPressCount=0,this.isSandbox=!1,this.targetOrigin=window.origin,this.originValidator="same-origin",this._alphabeticLayout="auto",this._layouts=Object.freeze(["default"]),this._editToolbar="default",this._container=void 0,this._visible=!1,this._rebuilding=!1,this.observer=new ResizeObserver(e=>{this.adjustBoundingRect(),this.dispatchEvent(new Event("geometrychange")),this.sendMessage("geometry-changed",{boundingRect:this.boundingRect})}),this.listeners={},window.addEventListener("message",this),nji()&&document.addEventListener("focusin",e=>{let i=e.target;i!=null&&i.isConnected&&setTimeout(()=>{let n=Mii();n&&n.mathVirtualKeyboardPolicy==="auto"&&n.hasEditableContent&&this.show({animate:!0})},300)}),document.addEventListener("focusout",e=>{e.target instanceof Q4&&e.target.mathVirtualKeyboardPolicy!=="manual"&&setTimeout(()=>{Mii()||this.hide()},300)})}get currentLayer(){var e,i,n;return(n=(i=(e=this._element)==null?void 0:e.querySelector(".MLK__layer.is-visible"))==null?void 0:i.id)!=null?n:""}set currentLayer(e){var i;if(!this._element){this.latentLayer=e;return}let n=e?this._element.querySelector(`#${e}.MLK__layer`):null;n||(n=this._element.querySelector(".MLK__layer")),n&&((i=this._element.querySelector(".MLK__layer.is-visible"))==null||i.classList.remove("is-visible"),n.classList.add("is-visible")),this.render()}get shiftPressCount(){return this._shiftPressCount}set shiftPressCount(e){var i;this._shiftPressCount=e>2||e<0?0:e,(i=this._element)==null||i.classList.toggle("is-caps-lock",this.shiftPressCount===2),this.render()}get isShifted(){return this._shiftPressCount>0}resetKeycapRegistry(){this.keycapRegistry={}}registerKeycap(e){let i="ML__k"+Date.now().toString(36).slice(-2)+Math.floor(Math.random()*1e5).toString(36);return this.keycapRegistry[i]=e,i}setKeycap(e,i){h5[e]=awt(i),this.rebuild()}getKeycap(e){var i;return e?(i=h5[e])!=null?i:this.keycapRegistry[e]:void 0}getLayer(e){let i=this.normalizedLayouts;for(let n of i)for(let r of n.layers)if(r.id===e)return r}get alphabeticLayout(){return this._alphabeticLayout}set alphabeticLayout(e){this._alphabeticLayout=e,this._normalizedLayouts=void 0,this.rebuild()}get layouts(){return this._layouts}set layouts(e){this.updateNormalizedLayouts(e),this.rebuild()}updateNormalizedLayouts(e){let i=Array.isArray(e)?[...e]:[e],n=i.findIndex(r=>r==="default");n>=0&&i.splice(n,1,"numeric","symbols","alphabetic","greek"),this._layouts=Object.freeze(i),this._normalizedLayouts=i.map(r=>ROi(r))}get normalizedLayouts(){return this._normalizedLayouts||this.updateNormalizedLayouts(this._layouts),this._normalizedLayouts}get editToolbar(){return this._editToolbar}set editToolbar(e){this._editToolbar=e,this.rebuild()}get container(){return this._container===void 0?window.document.body:this._container}set container(e){this._container=e,this.rebuild()}static get singleton(){if(this._singleton===void 0)try{this._singleton=new kOi}catch{this._singleton=null}return this._singleton}get style(){return this._style}addEventListener(e,i,n){this.listeners[e]||(this.listeners[e]=new Set),this.listeners[e].has(i)||this.listeners[e].add(i)}dispatchEvent(e){return!this.listeners[e.type]||this.listeners[e.type].size===0?!0:(this.listeners[e.type].forEach(i=>{typeof i=="function"?i(e):i?.handleEvent(e)}),!e.defaultPrevented)}removeEventListener(e,i,n){this.listeners[e]&&this.listeners[e].delete(i)}get element(){return this._element}set element(e){var i;this._element!==e&&((i=this._element)==null||i.remove(),this._element=e)}get visible(){return this._visible}set visible(e){e?this.show():this.hide()}get boundingRect(){var e;if(!this._visible)return new DOMRect;let i=(e=this._element)==null?void 0:e.getElementsByClassName("MLK__plate")[0];return i?i.getBoundingClientRect():new DOMRect}adjustBoundingRect(){if(!this._element)return;let e=this.boundingRect.height;if(this.container===document.body){this._element.style.setProperty("--_keyboard-height",`calc(${e}px + var(--_padding-top) + var(--_padding-bottom))`);let i=e-1;this.container.style.paddingBottom=this.originalContainerBottomPadding?`calc(${this.originalContainerBottomPadding} + ${i}px)`:`${i}px`}else this._element.style.setProperty("--_keyboard-height",`${e}px`)}rebuild(){if(this._rebuilding||!this._element)return;this._rebuilding=!0;let e=this.currentLayer;requestAnimationFrame(()=>{this._rebuilding=!1,this._element&&(this._element.remove(),this._element=void 0),this.visible&&(this.buildAndAttachElement(),this.currentLayer=e,this.render(),this.adjustBoundingRect(),this._element.classList.add("is-visible"))})}render(){var e;if(!this._element)return;let i=this.getLayer(this.currentLayer);this._element.classList.toggle("backdrop-is-transparent",!!(i&&(i.backdrop||i.container)));let n=this._element.querySelectorAll(".MLK__layer.is-visible .MLK__keycap, .MLK__layer.is-visible .action, .fnbutton, .MLK__layer.is-visible .bigfnbutton, .MLK__layer.is-visible .shift");if(!n)return;let r=this.isShifted;for(let o of n){let s=this.getKeycap(o.id);if(s){let[a,l]=MXe(s,{shifted:r});o.innerHTML=globalThis.MathfieldElement.createHTML(a),o.className=l,r&&typeof s.shift=="object"&&(e=s.shift)!=null&&e.tooltip?o.dataset.tooltip=s.shift.tooltip:!r&&s.tooltip&&(o.dataset.tooltip=s.tooltip)}}}show(e){var i;if(this._visible)return;let n=this.container;if(n&&window.mathVirtualKeyboard&&this.stateWillChange(!0)){if(this._element||(this.buildAndAttachElement(),this.adjustBoundingRect()),!this._visible){let r=this._element.getElementsByClassName("MLK__plate")[0];if(r&&this.observer.observe(r),n===window.document.body){let o=n.style.paddingBottom;this.originalContainerBottomPadding=o;let s=r.offsetHeight-1;n.style.paddingBottom=o?`calc(${o} + ${s}px)`:`${s}px`}window.addEventListener("mouseup",this),window.addEventListener("blur",this),window.addEventListener("keydown",this,{capture:!0}),window.addEventListener("keyup",this,{capture:!0}),(i=this._element)==null||i.classList.toggle("is-caps-lock",this.shiftPressCount===2),this.currentLayer=this.latentLayer}this._visible=!0,e!=null&&e.animate?requestAnimationFrame(()=>{this._element&&(this._element.classList.add("animate"),this._element.addEventListener("transitionend",()=>{var r;return(r=this._element)==null?void 0:r.classList.remove("animate")},{once:!0}),this._element.classList.add("is-visible"),this.stateChanged())}):(this._element.classList.add("is-visible"),this.stateChanged())}}hide(e){var i;let n=this.container;if(n&&this._visible&&this.stateWillChange(!1)){if(this._visible=!1,this._element){this.latentLayer=this.currentLayer;let r=this._element.getElementsByClassName("MLK__plate")[0];r&&this.observer.unobserve(r),window.removeEventListener("mouseup",this),window.removeEventListener("blur",this),window.removeEventListener("keydown",this,{capture:!0}),window.removeEventListener("keyup",this,{capture:!0}),window.removeEventListener("contextmenu",this,{capture:!0}),R7(),QOr(),(i=this._element)==null||i.remove(),this._element=void 0,this.originalContainerBottomPadding!==null&&(n.style.paddingBottom=this.originalContainerBottomPadding)}this.stateChanged()}}get height(){var e,i;return(i=(e=this.element)==null?void 0:e.offsetHeight)!=null?i:0}buildAndAttachElement(){var e;this.element,this.element=qOr(this),window.addEventListener("contextmenu",this,{capture:!0}),this.element.addEventListener("contextmenu",i=>{i.shiftKey||((i.ctrlKey||i.button===2)&&WOi(i.target),i.preventDefault(),i.stopPropagation())},{capture:!0}),(e=this.container)==null||e.appendChild(this.element)}handleEvent(e){if(swt(e)){if(!e.source||e.source!==window&&(this.isSandbox||!QZt(e.origin,this.originValidator)))return;let{action:i}=e.data;if(!["connect","disconnect","proxy-created","execute-command","show","hide","update-setting","update-toolbar"].includes(i))return;if(i==="connect"){if(this._visible&&this.connectedMathfieldWindow&&e.source!==this.connectedMathfieldWindow)return;this.connectedMathfieldWindow=e.source}else if(i!=="proxy-created"&&e.source!==this.connectedMathfieldWindow)return;if(i==="update-setting"&&!r7r(e.data))return;if(i==="disconnect"){if(this._visible)return;this.connectedMathfieldWindow=void 0}this.handleMessage(e.data,e.source)}if(this._element)switch(e.type){case"mouseup":case"blur":document.body.style.userSelect="",this.shiftPressCount=0;break;case"contextmenu":e.button!==2&&e.preventDefault();break;case"keydown":{e.key==="Shift"&&!e.repeat&&(this.shiftPressCount=1);break}case"keyup":{(e.key==="Shift"||!e.getModifierState("Shift")&&this.shiftPressCount!==2)&&(this.shiftPressCount=0);break}}}handleMessage(e,i){let{action:n}=e;if(n==="execute-command"){if(window===window.top&&i!==window)return;let{command:r}=e,o=PU(r);if(i===window&&o!=="virtual-keyboard")return;this.executeCommand(r);return}if((n==="connect"||n==="show")&&this.sendMessage("synchronize-proxy",{boundingRect:this.boundingRect,isShifted:this.isShifted},i),n!=="disconnect"&&!this.isSandbox){if(n==="show"){typeof e.animate<"u"?this.show({animate:e.animate}):this.show();return}if(n==="hide"){typeof e.animate<"u"?this.hide({animate:e.animate}):this.hide();return}if(n==="update-setting"){if(e.alphabeticLayout&&(this.alphabeticLayout=e.alphabeticLayout),e.layouts&&(this.layouts=e.layouts),e.editToolbar&&(this.editToolbar=e.editToolbar),e.setKeycap){let{keycap:r,value:o}=e.setKeycap;this.setKeycap(r,o),this.render()}return}if(n==="proxy-created"){this.sendMessage("synchronize-proxy",{boundingRect:this.boundingRect,isShifted:this.isShifted},i);return}}}sendMessage(e,i,n){if(i.command&&this.dispatchEvent(new CustomEvent("math-virtual-keyboard-command",{detail:i.command})),n||(n=this.connectedMathfieldWindow),this.targetOrigin===null||this.targetOrigin==="null"||n===window){window.dispatchEvent(new MessageEvent("message",{source:window,origin:window.origin,data:Xt({type:hke,action:e},i)}));return}if(n)n.postMessage(Xt({type:hke,action:e},i),{targetOrigin:this.targetOrigin});else if(e==="execute-command"&&Array.isArray(i.command)&&i.command[0]==="insert"){let r=i.command[1].split("");for(let o of r)this.dispatchEvent(new KeyboardEvent("keydown",{key:o,bubbles:!0})),this.dispatchEvent(new KeyboardEvent("keyup",{key:o,bubbles:!0}))}}stateWillChange(e){return this.dispatchEvent(new CustomEvent("before-virtual-keyboard-toggle",{detail:{visible:e},bubbles:!0,cancelable:!0,composed:!0}))}stateChanged(){this.dispatchEvent(new Event("virtual-keyboard-toggle")),this._visible||(this.dispatchEvent(new Event("geometrychange")),this.sendMessage("geometry-changed",{boundingRect:this.boundingRect}))}focus(){this.sendMessage("focus",{})}blur(){this.sendMessage("blur",{})}updateToolbar(e){let i=this._element;if(!i)return;i.classList.toggle("is-math-mode",e.mode==="math"),i.classList.toggle("is-text-mode",e.mode==="text"),i.classList.toggle("can-undo",e.canUndo),i.classList.toggle("can-redo",e.canRedo),i.classList.toggle("can-copy",!e.selectionIsCollapsed),i.classList.toggle("can-cut",!e.selectionIsCollapsed),i.classList.toggle("can-paste",!0);let n=i.querySelectorAll(".ML__edit-toolbar");if(n)for(let r of n)r.innerHTML=jOr(this,e)}update(e){this._style=e.style,this.updateToolbar(e)}connect(){this.connectedMathfieldWindow=window}disconnect(){this._visible||(this.connectedMathfieldWindow=void 0)}executeCommand(e){if(e=jde(e),!e)return!1;let i,n=[],r=PU(e);return yp(e)?(i=e[0],i==="performWithFeedback"&&(r=PU(e.slice(1))),n=e.slice(1)):i=e,r==="virtual-keyboard"?LS[i].fn(void 0,...n):(this.sendMessage("execute-command",{command:e}),!1)}dispose(){window.removeEventListener("mouseup",this),window.removeEventListener("blur",this),window.removeEventListener("message",this)}};

zw()&&!("mathVirtualKeyboard"in window)&&(window===window.top?YOi():Object.defineProperty(window,"mathVirtualKeyboard",{get:()=>Mgt.singleton,configurable:!0}));




var VOi="<mo>&#x2061;</mo>",pke="<mo>&#8290;</mo>";













var Rj={"\\alpha":"alpha ","\\mu":"mew ","\\sigma":"sigma ","\\pi":"pie ","\\imaginaryI":"imaginary eye ","\\imaginaryJ":"imaginary jay ","\\sum":"Summation ","\\prod":"Product ","+":"plus ","-":"minus ",";":'<break time="150ms"/> semi-colon <break time="150ms"/>',",":'<break time="150ms"/> comma  <break time="150ms"/>',"|":'<break time="150ms"/>Vertical bar<break time="150ms"/>',"(":'<break time="150ms"/>Open paren. <break time="150ms"/>',")":'<break time="150ms"/> Close paren. <break time="150ms"/>',"=":"equals ","<":"is less than ","\\lt":"is less than ","<=":"is less than or equal to ","\\le":"is less than or equal to ","\\gt":"is greater than ",">":"is greater than ","\\pm":"plus or minus","\\mp":"minus or plus","\\ge":"is greater than or equal to ","\\geq":"is greater than or equal to ","\\leq":"is less than or equal to ","\\ne":"is not equal to ","\\neq":"is not equal to ","!":"factorial ","\\sin":"sine ","\\cos":"cosine ","​":"","−":"minus ",":":'<break time="150ms"/> such that <break time="200ms"/> ',"\\colon":'<break time="150ms"/> such that <break time="200ms"/> ',"\\hbar":"etch bar ","\\iff":'<break time="200ms"/>if, and only if, <break time="200ms"/>',"\\Longleftrightarrow":'<break time="200ms"/>if, and only if, <break time="200ms"/>',"\\land":"and ","\\lor":"or ","\\neg":"not ","\\div":"divided by ","\\forall":"for all ","\\exists":"there exists ","\\nexists":"there does not exists ","\\in":"element of ","\\N":'the set <break time="150ms"/><say-as interpret-as="character">n</say-as>',"\\C":'the set <break time="150ms"/><say-as interpret-as="character">c</say-as>',"\\Z":'the set <break time="150ms"/><say-as interpret-as="character">z</say-as>',"\\Q":'the set <break time="150ms"/><say-as interpret-as="character">q</say-as>',"\\infty":"infinity ","\\nabla":"nabla ","\\partial":"partial derivative of ","\\cdot":"times ","\\cdots":"dot dot dot ","\\Rightarrow":"implies ","\\lparen":'<break time="150ms"/>open paren<break time="150ms"/>',"\\rparen":'<break time="150ms"/>close paren<break time="150ms"/>',"\\lbrace":'<break time="150ms"/>open brace<break time="150ms"/>',"\\{":'<break time="150ms"/>open brace<break time="150ms"/>',"\\rbrace":'<break time="150ms"/>close brace<break time="150ms"/>',"\\}":'<break time="150ms"/>close brace<break time="150ms"/>',"\\langle":'<break time="150ms"/>left angle bracket<break time="150ms"/>',"\\rangle":'<break time="150ms"/>right angle bracket<break time="150ms"/>',"\\lfloor":'<break time="150ms"/>open floor<break time="150ms"/>',"\\rfloor":'<break time="150ms"/>close floor<break time="150ms"/>',"\\lceil":'<break time="150ms"/>open ceiling<break time="150ms"/>',"\\rceil":'<break time="150ms"/>close ceiling<break time="150ms"/>',"\\vert":'<break time="150ms"/>vertical bar<break time="150ms"/>',"\\mvert":'<break time="150ms"/>divides<break time="150ms"/>',"\\lvert":'<break time="150ms"/>left vertical bar<break time="150ms"/>',"\\rvert":'<break time="150ms"/>right vertical bar<break time="150ms"/>',"\\lbrack":'<break time="150ms"/> open square bracket <break time="150ms"/>',"\\rbrack":'<break time="150ms"/> close square bracket <break time="150ms"/>',mm:"millimeters",cm:"centimeters",km:"kilometers",kg:"kilograms"},aPe={array:"array",matrix:"matrix",pmatrix:"parenthesis matrix",bmatrix:"square brackets matrix",Bmatrix:"braces matrix",vmatrix:"bars matrix",Vmatrix:"double bars matrix","matrix*":"matrix",smallmatrix:"small matrix"};












var Yii="math input field";






















sC({addRowAfter:TOi,addColumnAfter:zOi,addRowBefore:v7r,addColumnBefore:Z7r,removeRow:w7r,removeColumn:G7r,setEnvironment:KOi},{target:"model",canUndo:!0,changeContent:!0,changeSelection:!0});
var EOi=class JOi{constructor(e){this.recording=!1,this.model=e,this.reset()}reset(){this.stack=[],this.index=-1,this.lastOp=""}startRecording(){this.recording=!0}stopRecording(){this.recording=!1}canUndo(){return this.index-1>=0}canRedo(){return this.stack.length-1>this.index}stopCoalescing(e){e&&this.index>=0&&(this.stack[this.index].selection=e),this.lastOp=""}undo(){if(!this.canUndo())return!1;let e=this.stack[this.index-1];return this.index-=1,this.lastOp="",this.model.setState(e,{silenceNotifications:!1,type:"undo"}),!0}redo(){if(!this.canRedo())return!1;let e=this.stack[this.index+1];return this.index+=1,this.lastOp="",this.model.setState(e,{silenceNotifications:!1,type:"redo"}),!0}pop(){this.canUndo()&&(this.stack.splice(this.index,this.stack.length-this.index),this.index-=1)}snapshot(e){return this.recording?(e&&e===this.lastOp&&this.pop(),this.stack.splice(this.index+1,this.stack.length-this.index-1),this.stack.push(this.model.getState()),this.index+=1,this.stack.length>JOi.maximumDepth&&(this.stack.shift(),this.index-=1),this.lastOp=e??"",!0):!1}};EOi.maximumDepth=1e3;var x7r=EOi;























sC({moveToOpposite:t=>{let e={superscript:"subscript",subscript:"superscript",above:"below",below:"above"},i=t.at(t.position),{parent:n}=i;if(!n)return t.announce("plonk"),!1;let r=i.parentBranch,o;if(typeof r=="string"&&(o=e[r]),!o){let a=i.subsupPlacement?Fii(t):Vii(t);return t.mathfield.stopCoalescingUndo(),a}n.branch(o)||n.createBranch(o);let s=t.setSelection(t.getBranchRange(t.offsetOf(n),o));return t.mathfield.stopCoalescingUndo(),s},moveBeforeParent:t=>{let{parent:e}=t.at(t.position);return e?(t.position=t.offsetOf(e),t.mathfield.stopCoalescingUndo(),!0):(t.announce("plonk"),!1)},moveAfterParent:t=>jOi(t),moveToNextChar:t=>JS(t,"forward"),moveToPreviousChar:t=>JS(t,"backward"),moveUp:t=>JS(t,"upward"),moveDown:t=>JS(t,"downward"),moveToNextWord:t=>f9(t,"forward"),moveToPreviousWord:t=>f9(t,"backward"),moveToGroupStart:t=>{let e=t.offsetOf(t.at(t.position).firstSibling);return e===t.position?(t.announce("plonk"),!1):(t.position=e,t.mathfield.stopCoalescingUndo(),!0)},moveToGroupEnd:t=>{let e=t.offsetOf(t.at(t.position).lastSibling);return e===t.position?(t.announce("plonk"),!1):(t.position=e,t.mathfield.stopCoalescingUndo(),!0)},moveToNextGroup:t=>{var e,i,n,r;if(t.position===t.lastOffset&&t.anchor===t.lastOffset)return Y7(t,"forward");let o=t.at(t.position);if(o.mode==="text"){if(t.selectionIsCollapsed){let c=o;for(;c?.mode==="text";)c=c.leftSibling;let d=o;for(;((e=d.rightSibling)==null?void 0:e.mode)==="text";)d=d.rightSibling;if(c&&d)return GC(t,[c,d])}if(o.rightSibling.mode==="text"){let c=o;for(;c?.mode==="text";)c=c.rightSibling;return c?(JG(t,(i=c.leftSibling)!=null?i:c),t.mathfield.switchMode("math"),!0):JG(t,t.lastOffset)}}let s=t.at(t.anchor).parentPrompt,a=s?t.offsetOf(s)+1:Math.max(t.position+1,0),l=Xgt(t,a,"forward");if(l&&t.offsetOf(l)<a)return Y7(t,"forward");if(l)return JG(t,l);let g=Dii(t,o,c=>c.type==="leftright"||c.type==="text","forward");if(g){if(g.mode==="text"){let c=g;for(;c?.mode==="text";)c=c.rightSibling;return GC(t,[(n=g.leftSibling)!=null?n:g,(r=c.leftSibling)!=null?r:c])}return GC(t,g)}let u=o.parent;if(u){if(u.type==="leftright"||u.type==="surd")return GC(t,u);if(o.parentBranch==="subscript"&&u.superscript)return GC(t,u.superscript);if(o.parentBranch==="above"&&u.below)return GC(t,u.below);if(o.parentBranch==="superscript"||o.parentBranch==="subscript")return JG(t,u);if(o.parentBranch==="above"||o.parentBranch==="below")return GC(t,u)}return JG(t,t.lastOffset)},moveToPreviousGroup:t=>{var e;if(t.position===0&&t.anchor===0)return Y7(t,"backward");let i=t.at(t.position),n=i.mode;if(n==="text"){if(t.selectionIsCollapsed){let a=i;for(;a?.mode==="text";)a=a.leftSibling;let l=i;for(;((e=l.rightSibling)==null?void 0:e.mode)==="text";)l=l.rightSibling;if(a&&l)return GC(t,[a,l])}for(;i?.mode==="text";)i=i.leftSibling;return i?JG(t,i):JG(t,0)}let r=t.at(t.anchor).parentPrompt,o=r?t.offsetOf(r.leftSibling):Math.max(t.position-1,0),s=Xgt(t,o,"backward");if(s&&t.offsetOf(s)>o)return Y7(t,"backward");if(s)return JG(t,s);if(n==="math"){let a=Dii(t,i,g=>g.type==="leftright"||g.type==="text","backward");if(a){if(a.mode==="text"){let g=a;for(;g?.mode==="text";)g=g.leftSibling;return GC(t,[a,g])}return GC(t,a)}let l=i.parent;if(l){if(l.type==="leftright"||l.type==="surd")return GC(t,l);if(i.parentBranch==="superscript"&&l.subscript)return GC(t,l.subscript);if(i.parentBranch==="below"&&l.above)return GC(t,l.above);if(i.parentBranch==="superscript"||i.parentBranch==="subscript")return JG(t,l);if(i.parentBranch==="above"||i.parentBranch==="below")return GC(t,l)}return JG(t,0)}return!1},moveToMathfieldStart:t=>t.selectionIsCollapsed&&t.position===0?(t.announce("plonk"),!1):(t.position=0,t.mathfield.stopCoalescingUndo(),!0),moveToMathfieldEnd:t=>t.selectionIsCollapsed&&t.position===t.lastOffset?(t.announce("plonk"),!1):(t.position=t.lastOffset,t.mathfield.stopCoalescingUndo(),!0),moveToSuperscript:Vii,moveToSubscript:Fii},{target:"model",changeSelection:!0});sC({moveToNextPlaceholder:t=>Y7(t,"forward"),moveToPreviousPlaceholder:t=>Y7(t,"backward")},{target:"model",changeSelection:!0,audioFeedback:"return"});




















sC({scrollIntoView:t=>(t.scrollIntoView(),!0),scrollToStart:t=>(t.field.scroll(0,0),!0),scrollToEnd:t=>{let e=t.field.getBoundingClientRect();return t.field.scroll(e.left-window.scrollX,0),!0},toggleKeystrokeCaption:T7r,toggleContextMenu:t=>{let e=t.toggleContextMenu();return e||t.model.announce("plonk"),e},plonk:t=>(t.model.announce("plonk"),!0),switchMode:(t,e,i,n)=>(t.switchMode(e,i,n),!0)});sC({undo:t=>(t.undo(),!0),redo:t=>(t.redo(),!0)},{target:"mathfield",changeContent:!0});sC({insert:(t,e,i)=>t.insert(e,i),typedText:(t,e,i)=>(Hgt(t,e,i),!0),insertDecimalSeparator:t=>{let e=t.model;return e.mode==="math"&&globalThis.MathfieldElement.decimalSeparator===","&&e.at(Math.max(e.position,e.anchor)).isDigit()?(t.insert("{,}",{format:"latex"}),t.snapshot("insert-mord"),!0):(t.insert("."),!0)},commit:t=>{var e,i;let n=t.model;return n.contentWillChange({inputType:"insertLineBreak"})&&((e=t.host)==null||e.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),(i=n.parentEnvironment)!=null&&i.isMultiline&&t.executeCommand("addRowAfter"),n.contentDidChange({inputType:"insertLineBreak"})),!0},insertPrompt:(t,e,i)=>{let n=t.getPrompts(),r="prompt-"+Date.now().toString(36).slice(-2)+Math.floor(Math.random()*1e5).toString(36),o=0;for(;n.includes(r)&&o<100;){if(o===99)return console.error("could not find a unique ID after 100 tries"),!1;r="prompt-"+Date.now().toString(36).slice(-2)+Math.floor(Math.random()*1e5).toString(36),o++}return t.insert(`\\placeholder[${e??r}]{}`,i),!0}},{target:"mathfield",canUndo:!0,changeContent:!0,changeSelection:!0});sC({copyToClipboard:t=>(t.focus(),t.model.selectionIsCollapsed&&t.select(),"queryCommandSupported"in document&&document.queryCommandSupported("copy")&&document.execCommand("copy")||t.element.querySelector(".ML__keyboard-sink").dispatchEvent(new ClipboardEvent("copy",{bubbles:!0,composed:!0})),!1)},{target:"mathfield"});sC({cutToClipboard:t=>(t.focus(),"queryCommandSupported"in document&&document.queryCommandSupported("cut")&&document.execCommand("cut")||t.element.querySelector(".ML__keyboard-sink").dispatchEvent(new ClipboardEvent("cut",{bubbles:!0,composed:!0})),!0),pasteFromClipboard:t=>(t.focus(),"queryCommandSupported"in document&&document.queryCommandSupported("paste")?(document.execCommand("paste"),!0):(navigator.clipboard.readText().then(e=>{e&&t.model.contentWillChange({inputType:"insertFromPaste",data:e})?(t.stopCoalescingUndo(),t.stopRecording(),t.insert(e,{mode:t.model.mode})&&(spe(t),t.startRecording(),t.snapshot("paste"),t.model.contentDidChange({inputType:"insertFromPaste"}),zc(t))):t.model.announce("plonk"),t.startRecording()}).catch(()=>{t.model.announce("plonk"),t.startRecording()}),!0))},{target:"mathfield",canUndo:!0,changeContent:!0,changeSelection:!0});

sC({selectGroup:t=>{let e=Tgt(t);return e||t.announce("plonk"),e},selectAll:t=>t.setSelection(0,t.lastOffset),extendSelectionForward:t=>JS(t,"forward",{extend:!0}),extendSelectionBackward:t=>JS(t,"backward",{extend:!0}),extendToNextWord:t=>f9(t,"forward",{extend:!0}),extendToPreviousWord:t=>f9(t,"backward",{extend:!0}),extendSelectionUpward:t=>JS(t,"upward",{extend:!0}),extendSelectionDownward:t=>JS(t,"downward",{extend:!0}),extendToNextBoundary:t=>f9(t,"forward",{extend:!0}),extendToPreviousBoundary:t=>f9(t,"backward",{extend:!0}),extendToGroupStart:t=>{let e=t.setSelection(t.anchor,t.offsetOf(t.at(t.position).firstSibling));return e||t.announce("plonk"),e},extendToGroupEnd:t=>{let e=t.setSelection(t.anchor,t.offsetOf(t.at(t.position).lastSibling));return e||t.announce("plonk"),e},extendToMathFieldStart:t=>{let e=t.setSelection(t.anchor,0);return e||t.announce("plonk"),e},extendToMathFieldEnd:t=>{let e=t.setSelection(t.anchor,t.lastOffset);return e||t.announce("plonk"),e}},{target:"model",changeSelection:!0});var zH=null,wie=0,Cke=class sZ{static start(e,i,n,r){var o;sZ.element=e,(o=sZ.controller)==null||o.abort(),sZ.controller=new AbortController;let s={signal:sZ.controller.signal};"PointerEvent"in window?(e.addEventListener("pointermove",n,s),e.addEventListener("pointerup",r,s),e.addEventListener("pointercancel",r,s),zgt(i)&&(sZ.pointerId=i.pointerId,e.setPointerCapture(i.pointerId))):(window.addEventListener("mousemove",n,s),window.addEventListener("blur",r,s),window.addEventListener("mouseup",r,s))}static stop(){var e;(e=sZ.controller)==null||e.abort(),sZ.controller=void 0,typeof sZ.pointerId=="number"&&(sZ.element.releasePointerCapture(sZ.pointerId),sZ.pointerId=void 0)}};







var P7r=class extends Zg{constructor(){super("math")}onPaste(t,e){if(!e||!t.model.contentWillChange({data:typeof e=="string"?e:null,dataTransfer:typeof e=="string"?null:e,inputType:"insertFromPaste"}))return!1;let i="",n="auto",r=typeof e!="string"?e.getData("application/json+mathlive"):"";if(r)try{let o=JSON.parse(r);if(o&&Array.isArray(o)){t.snapshot();let s=cF(o),{model:a}=t;a.selectionIsCollapsed||a.deleteAtoms(nf(a.selection));let l=a.at(a.position);if(l.parent instanceof ia){l.parentBranch;let g=[],u=[];s[0].type==="first"&&s.shift(),s[s.length-1].type==="first"&&s.pop();for(let h of s)h.type==="first"&&u.length>0?(g.push(u),u=[h]):u.push(h);u.length>0&&g.push(u);let c=Number(l.parentBranch[0]),d=Number(l.parentBranch[1]),I=l.parent.maxColumns;for(;l.parent.colCount-d<g.length&&l.parent.colCount<I;)l.parent.addColumn();l.parent.addChildrenAfter(g[0],l);for(let h=1;h<g.length;h++)d++,d>=I&&(d=0,l.parent.addRowAfter(c),c++),l.parent.setCell(c,d,g[h])}else l.parent.addChildrenAfter(s.filter(g=>g.type!=="first"),l);return a.position=a.offsetOf(s[s.length-1]),a.contentDidChange({inputType:"insertFromPaste"}),zc(t),!0}}catch{}if(r=typeof e!="string"?e.getData("application/json"):"",r&&globalThis.MathfieldElement.computeEngine)try{let o=JSON.parse(r);if(typeof o=="object"&&"latex"in o&&o.latex&&(i=o.latex),!i){let s=globalThis.MathfieldElement.computeEngine.box(o);s&&!s.has("Error")&&(i=s.latex)}i||(n="latex")}catch{}if(!i&&typeof e!="string"&&(i=e.getData("application/x-latex"),i&&(n="latex")),i||(i=typeof e=="string"?e:e.getData("text/plain")),i){let o;return[o,i]=UZt(i),n==="auto"&&o&&(n="latex"),t.stopCoalescingUndo(),t.stopRecording(),this.insert(t.model,i,{format:n})&&(t.startRecording(),t.snapshot("paste"),zc(t)),t.startRecording(),!0}return!1}insert(t,e,i){var n,r,o,s;let a=typeof e=="string"?e:(r=(n=globalThis.MathfieldElement.computeEngine)==null?void 0:n.box(e).latex)!=null?r:"";if(!i.silenceNotifications&&!t.contentWillChange({data:a,inputType:"insertText"}))return!1;i.insertionMode||(i.insertionMode="replaceSelection"),i.selectionMode||(i.selectionMode="placeholder"),i.format||(i.format="auto");let{silenceNotifications:l}=t;i.silenceNotifications&&(t.silenceNotifications=!0);let g=t.silenceNotifications;t.silenceNotifications=!0;let u={"?":"\\placeholder{}","@":"\\placeholder{}"};u[0]=i.insertionMode==="replaceAll"?"":t.getValue(t.selection,"latex-unstyled"),i.insertionMode==="replaceSelection"?t.deleteAtoms(nf(t.selection)):i.insertionMode==="replaceAll"?t.deleteAtoms():i.insertionMode==="insertBefore"?t.collapseSelection("backward"):i.insertionMode==="insertAfter"&&t.collapseSelection("forward");let c=t.at(t.position);c&&!c.isLastSibling&&((o=t.at(t.position+1))==null?void 0:o.type)==="placeholder"?t.deleteAtoms([t.position,t.position+1]):c?.type==="placeholder"&&t.deleteAtoms([t.position-1,t.position]);let d=-1;u[0]?u["@"]=u[0]:typeof e=="string"&&/(^|[^\\])#@/.test(e)&&(d=U7r(t),d>=0&&(u["@"]=t.getValue(d,t.position,"latex"))),u[0]||(u[0]=u["?"]);let I=!1,h=v=>(I=!0,u[v]),[m,p]=Lii(t,e,h,i);if(!p)return!1;let f=p.length===1&&p[0].type==="genfrac",C=t.at(t.position);f&&d>=0&&typeof t.mathfield.options.isImplicitFunction=="function"&&C&&t.mathfield.options.isImplicitFunction(C.command)&&(u["@"]=u["?"],I=!1,[m,p]=Lii(t,e,h,i));let A=t.position;if(p.length===1&&p[0].isRoot)t.root=p[0];else{let v=t.at(t.position),G=(s=v?.parent)!=null?s:t.root,w=G.hasEmptyBranch("body");if(f&&m!=="latex"&&t.mathfield.options.removeExtraneousParentheses&&G instanceof Ac&&G.leftDelim==="("&&w){let N=G.parent,S=G.parentBranch;N.removeChild(G),N.setChildren(p,S)}let x=t.at(t.position);if(x)x.parent.addChildrenAfter(p,x);else{let N=G.branch("body"),S=N?.[0];S?G.addChildrenAfter(p,S):G.setChildren(p,"body")}if(d>=0){t.deleteAtoms([d,A]);let N=t.root.branch("body");if(N)for(let S of N)S.parent!==t.root&&(S.parent=t.root,S.parentBranch="body")}m==="latex"&&typeof e=="string"&&G?.type==="root"&&w&&!I&&(G.verbatimLatex=e)}t.silenceNotifications=g;let b=p[p.length-1];if(i.selectionMode==="placeholder"){let v;if(p.length===1&&p[0].type==="genfrac"){let G=p[0].branch("above");if(v=G?.find(w=>w.type==="placeholder"),!v){let w=p[0].branch("below");v=w?.find(x=>x.type==="placeholder")}}if(v||(v=p.flatMap(G=>[G,...G.children]).find(G=>G.type==="placeholder")),v){let G=t.offsetOf(v);t.setSelection(G-1,G),t.announce("move")}else if(b){let G=b.body,w=b.hasEmptyBranch("body");G&&w?t.setSelection(t.offsetOf(G[0]),t.offsetOf(G[G.length-1])+1):t.position=t.offsetOf(b)}}else i.selectionMode==="before"||(i.selectionMode==="after"?b&&(t.position=t.offsetOf(b)):i.selectionMode==="item"&&t.setSelection(t.anchor,t.offsetOf(b)));return t.contentDidChange({data:a,inputType:"insertText"}),t.silenceNotifications=l,!0}};




new P7r;var $7r=class extends Zg{constructor(){super("text")}onPaste(t,e){if(!e)return!1;let i=typeof e=="string"?e:e.getData("text/plain");return i&&t.model.contentWillChange({inputType:"insertFromPaste",data:i})?(t.stopCoalescingUndo(),t.stopRecording(),this.insert(t.model,i)&&(t.model.contentDidChange({inputType:"insertFromPaste"}),t.startRecording(),t.snapshot("paste"),zc(t)),t.startRecording(),!0):!1}insert(t,e,i={}){if(!t.contentWillChange({data:e,inputType:"insertText"}))return!1;i.insertionMode||(i.insertionMode="replaceSelection"),i.selectionMode||(i.selectionMode="placeholder"),i.format||(i.format="auto");let{silenceNotifications:n}=t;i.silenceNotifications&&(t.silenceNotifications=!0);let r=t.silenceNotifications;t.silenceNotifications=!0,i.insertionMode==="replaceSelection"&&!t.selectionIsCollapsed?t.deleteAtoms(nf(t.selection)):i.insertionMode==="replaceAll"?(t.root.setChildren([],"body"),t.position=0):i.insertionMode==="insertBefore"?t.collapseSelection("backward"):i.insertionMode==="insertAfter"&&t.collapseSelection("forward");let o=q7r(e,t.mathfield.context);if(ewt(o,i.style),!o)return!1;let s=t.at(t.position),a=s.parent.addChildrenAfter(o,s);return t.silenceNotifications=r,i.selectionMode==="before"||(i.selectionMode==="item"?t.setSelection(t.anchor,t.offsetOf(a)):a&&(t.position=t.offsetOf(a))),t.contentDidChange({data:e,inputType:"insertText"}),t.silenceNotifications=n,!0}};

new $7r;

var vu=4,q0=20,WI=2*(q0+vu),Bve=(t,e)=>`
  <line x1="${t+q0}" y1="${e+q0}" 
    x2="${t>e?t+q0:7*q0+10*vu}" 
    y2="${t<e?e+q0:7*q0+10*vu}"/>
  <svg id="plus" viewBox="0 0 40 40" x="${t}" y="${e}" width="40" height="40">
    <circle class="cls-2" cx="20" cy="20" r="20"/>
    <path class="font" d="m33.33,20c0,1.84-1.49,3.34-3.33,3.34h-6.67v6.66c0,1.84-1.49,3.34-3.33,3.34s-3.34-1.5-3.34-3.34v-6.66h-6.66c-1.84,0-3.34-1.5-3.34-3.34s1.5-3.33,3.34-3.33h6.66v-6.67c0-1.84,1.5-3.33,3.34-3.33s3.33,1.49,3.33,3.33v6.67h6.67c1.84,0,3.33,1.49,3.33,3.33Z"/>
  </svg>`,Jii=(t,e)=>`
  <line x1="${t+q0}" y1="${e+q0}" 
    x2="${t>e?t+q0:7*q0+10*vu}" 
    y2="${t<e?e+q0:7*q0+10*vu}"/>
  <svg id="minus" viewBox="0 0 40 40" x="${t}" y="${e}" width="40" height="40">
    <circle class="cls-2" cx="20" cy="20" r="20"/>
    <path class="font" d="m33.33,20c0,1.84-1.49,3.33-3.33,3.33H10c-1.84,0-3.34-1.49-3.34-3.33s1.5-3.34,3.34-3.34h20c1.84,0,3.33,1.5,3.33,3.34Z"/>
  </svg>`,Sve=(t,e,i)=>`
  <svg id="arrow" viewBox="0 0 40 40" x="${t}" y="${e}" width="40" height="40">
    <circle class="cls-2" cx="20" cy="20" r="20"/>
    <g transform="rotate(${i})" transform-origin="20 20">
      <path class="font" d="m17.7,7.23h4.6c.52,0,.94.42.94.94v13.82c0,.52.42.94.94.94h3.39c.83,0,1.25,1.01.66,1.6l-7.56,7.56c-.37.37-.96.37-1.32,0l-7.56-7.56c-.59-.59-.17-1.6.66-1.6h3.39c.52,0,.94-.42.94-.94v-13.82c0-.52.42-.94.94-.94Z"/>
    </g>  
  </svg>`,tPr=`
<svg class="MLEP__array-buttons" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" 
viewBox=
"-2 -2 ${8*q0+10*vu+5} ${8*q0+10*vu+5}">
  <rect 
      class="MLEP__array-insert-background rows"
      x="0" 
      y="${WI+vu}" 
      height="${3*WI}" 
      width="${WI}" 
      rx="${WI/2}"/>
      <rect 
      class="MLEP__array-insert-background columns"
      x="${WI+vu}" 
      y="0" 
      height="${WI}" 
      width="${3*WI}" 
      rx="${WI/2}"/>
  <g data-command='"moveDown"'>
  ${Sve(2*(vu+WI),2*vu+3*WI,0)}
  </g>
  <g data-command='"moveUp"'>
  ${Sve(2*(vu+WI),2*vu+WI,180)}
  </g>
  <g data-command='"moveToNextWord"'>
  ${Sve(2*vu+3*WI,2*(vu+WI),-90)}
  </g>
  <g data-command='"moveToPreviousWord"'>
  ${Sve(2*vu+WI,2*(vu+WI),90)}
  </g>
  <g>

  <g data-command='"addColumnBefore"'>
  ${Bve(2*vu+WI,vu)}
  </g>
  <g data-command='"removeColumn"'>
  ${Jii(2*vu+2*WI,vu)}
  </g>
  <g data-command='"addColumnAfter"'>
  ${Bve(2*vu+3*WI,vu)}
  </g>
  <g data-command='"addRowBefore"'>
  ${Bve(vu,2*vu+WI)}
  </g>
  <g data-command='"removeRow"'>
  ${Jii(vu,2*vu+2*WI)}
  </g>
  <g data-command='"addRowAfter"'>
    ${Bve(vu,2*vu+3*WI)}
  </g>
</svg>`,iPr=t=>`
<svg id="matrix" class="${t}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 24" 
  data-command='["setEnvironment","matrix"]'>
  <rect class="cls-1" width="28" height="24"/>
  <circle cx="10" cy="8" r="1"/>
  <circle cx="14" cy="12" r="1"/>
  <circle cx="18" cy="16" r="1"/></svg>`,nPr=t=>`
<svg id="pmatrix" class="${t}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 24" 
data-command='["setEnvironment","pmatrix"]'>
  <rect class="cls-1" width="28" height="24"/>
  <path class="cls-2" d="m6,4c-3.96,4.6-3.96,11.4,0,16"/>
  <path class="cls-2" d="m22,4c3.96,4.6,3.96,11.4,0,16"/>
  <circle cx="10" cy="8" r="1"/>
  <circle cx="14" cy="12" r="1"/>
  <circle cx="18" cy="16" r="1"/></svg>`,QOi=t=>`
<svg id="Bmatrix" class="${t}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 24" 
  data-command='["setEnvironment","Bmatrix"]'>
  <rect class="cls-1" width="28" height="24"/>
  <path class="cls-2" d="m6,4c-1.1,0-2,.9-2,2v3c0,1.66-.9,3-2,3,1.1,0,2,1.34,2,3v3c0,1.1.9,2,2,2"/>
  <path class="cls-2" d="m22,4c1.1,0,2,.9,2,2v3c0,1.66.9,3,2,3-1.1,0-2,1.34-2,3v3c0,1.1-.9,2-2,2"/>
  <circle cx="10" cy="8" r="1"/>
  <circle cx="14" cy="12" r="1"/>
  <circle cx="18" cy="16" r="1"/>
</svg>`,rPr=t=>`
<svg id="bmatrix" class="${t}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 24" 
  data-command='["setEnvironment","bmatrix"]'>
  <rect class="cls-1" width="28" height="24"/>
  <path class="cls-2" d="m6,4h-3v16h3"/>
  <path class="cls-2" d="m22,4h3v16h-3"/>
  <circle cx="10" cy="8" r="1"/>
  <circle cx="14" cy="12" r="1"/>
  <circle cx="18" cy="16" r="1"/>
</svg>`,oPr=t=>`
<svg id="vmatrix" class="${t}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 24" 
  data-command='["setEnvironment","vmatrix"]'>
  <rect class="cls-1" width="28" height="24"/>
  <circle cx="10" cy="8" r="1"/>
  <circle cx="14" cy="12" r="1"/>
  <circle cx="18" cy="16" r="1"/>
  <line class="cls-2" x1="4" y1="4" x2="4" y2="20"/>
  <line class="cls-2" x1="24" y1="4" x2="24" y2="20"/>
</svg>`,sPr=t=>`
<svg id="Vmatrix" class="${t}" xmlns="http://www.w3.org/2000/svg" viewBox="-3.5 -3 35 30" 
  data-command='["setEnvironment","Vmatrix"]'>
  <rect class="cls-1" width="28" height="24"/>
  <circle cx="10" cy="8" r="1"/>
  <circle cx="14" cy="12" r="1"/>
  <circle cx="18" cy="16" r="1"/>
  <line class="cls-2" x1="6" y1="4" x2="6" y2="20"/>
  <line class="cls-2" x1="22" y1="4" x2="22" y2="20"/>
  <line class="cls-2" x1="2" y1="4" x2="2" y2="20"/>
  <line class="cls-2" x1="26" y1="4" x2="26" y2="20"/>
</svg>`,aPr=t=>`
<svg id="cases" class="${t}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 24" 
  data-command='["setEnvironment","cases"]'>
  <rect class="cls-1" width="28" height="24"/>
  <path class="cls-2" d="m10,4c-1.1,0-2,.9-2,2v3c0,1.66-.9,3-2,3,1.1,0,2,1.34,2,3v3c0,1.1.9,2,2,2"/>
  <circle cx="13" cy="8" r="1"/>
  <circle cx="13" cy="16" r="1"/>
  <circle cx="21" cy="8" r="1"/>
  <circle cx="21" cy="16" r="1"/>
</svg>`,lPr=t=>`
<svg id="rcases" class="${t}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 24" 
  data-command='["setEnvironment","rcases"]'>
  <rect class="cls-1" width="28" height="24"/>
  <path class="cls-2" d="m18,20c1.1,0,2-.9,2-2v-3c0-1.66.9-3,2-3-1.1,0-2-1.34-2-3v-3c0-1.1-.9-2-2-2"/>
  <circle cx="15" cy="8" r="1"/>
  <circle cx="15" cy="16" r="1"/>
  <circle cx="7" cy="8" r="1"/>
  <circle cx="7" cy="16" r="1"/>
</svg>`,uPe={matrix:iPr,pmatrix:nPr,bmatrix:rPr,Bmatrix:QOi,vmatrix:oPr,Vmatrix:sPr},cPe={cases:aPr,rcases:lPr,Bmatrix:QOi};















var jii={};
var Oii=80,qOi=class{constructor(t,e){this._className="",this._element=null;var i;this.parentMenu=e,this._declaration=t,Object.freeze(this._declaration),V7(t)?(this.type="submenu",this.submenu=new e7i(t.submenu,{parentMenu:e,submenuClass:t.submenuClass,columnCount:t.columnCount})):this.type=(i=t.type)!=null?i:"command",this.hasCheck=m5(t)&&t.checked!==void 0}get rootMenu(){return this.parentMenu.rootMenu}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}dispose(){var t,e;(t=this._abortController)==null||t.abort(),this._abortController=void 0,(e=this._element)==null||e.remove(),this._element=null,this.submenu&&this.submenu.dispose(),this.submenu=void 0}get menuItem(){return this._declaration}get label(){var t;return(t=this._label)!=null?t:""}set label(t){t===void 0&&(t=""),t!==this._label&&(this._label=t,this.dirty=!0)}get visible(){return this._visible}set visible(t){t!==this._visible&&(this._visible=t,this.dirty=!0)}get enabled(){return this._enabled}set enabled(t){this._enabled=t,this.element&&(t?this.element.removeAttribute("aria-disabled"):this.element.setAttribute("aria-disabled","true")),this.dirty=!0}get checked(){return this._checked}set checked(t){this._checked=t,this.dirty=!0}get tooltip(){return this._tooltip}set tooltip(t){t!==this._tooltip&&(this._tooltip=t,this.dirty=!0)}get ariaLabel(){return this._ariaLabel}set ariaLabel(t){t!==this._ariaLabel&&(this._ariaLabel=t,this.dirty=!0)}get active(){var t,e;return(e=(t=this.element)==null?void 0:t.classList.contains("active"))!=null?e:!1}set active(t){this.element&&this.element.classList.toggle("active",t)}updateState(t){var e,i,n;let r=this._declaration;if(Lgt(r)){this.enabled=!1,this.checked=!1;return}IPe(r)&&(this.enabled=!1,this.checked=!1,this.visible=!0),m5(r)&&(this.checked=(e=KH(r.checked,t))!=null?e:!1),(m5(r)||V7(r))&&(this.enabled=(i=KH(r.enabled,t))!=null?i:!0,this.visible=(n=KH(r.visible,t))!=null?n:!0,this.visible&&this.enabled&&this.submenu&&(this.submenu.updateState(t),this.submenu.visible||(this.visible=!1))),(m5(r)||IPe(r)||V7(r))&&(this.label=KH(r.label,t),this._className=KH(r.class,t),this.tooltip=KH(r.tooltip,t),this.ariaLabel=KH(r.ariaLabel,t)),this._element&&this.updateElement()}set dirty(t){t&&this.parentMenu&&(this.parentMenu.dirty=!0)}updateElement(){var t;if(!this.visible||!this.element)return;let e=this.element;e.textContent="",e.className="",e.className=(t=this._className)!=null?t:"",this.enabled?e.removeAttribute("aria-disabled"):e.setAttribute("aria-disabled","true"),this.checked===!0?(e.setAttribute("aria-checked","true"),e.append(hPe("checkmark"))):this.checked==="mixed"?(e.setAttribute("aria-checked","mixed"),e.append(hPe("mixedmark"))):e.removeAttribute("aria-checked"),this.ariaLabel&&e.setAttribute("aria-label",this.ariaLabel);let i=document.createElement("span");if(i.className=this.parentMenu.hasCheck?"label indent":"label",this.type==="heading"&&i.classList.add("heading"),i.innerHTML=this.label,e.append(i),this._tooltip&&e.setAttribute("data-tooltip",this._tooltip),m5(this._declaration)&&this._declaration.keyboardShortcut){let n=document.createElement("kbd");n.innerHTML=twt(this._declaration.keyboardShortcut),e.append(n)}this.type==="submenu"&&e.append(hPe("trailing-chevron"))}get element(){if(this._element)return this._element;if(Lgt(this._declaration)){let i=document.createElement("li");return i.setAttribute("part","menu-divider"),i.setAttribute("role","divider"),this._element=i,i}let t=document.createElement("li");this._element=t,(m5(this._declaration)||IPe(this._declaration)||V7(this._declaration))&&t.setAttribute("part","menu-item"),t.setAttribute("tabindex","-1"),this.hasCheck?t.setAttribute("role","menuitemcheckbox"):t.setAttribute("role","menuitem"),this.type==="submenu"&&(t.setAttribute("aria-haspopup","true"),t.setAttribute("aria-expanded","false"));let e=this.abortController.signal;return t.addEventListener("pointerenter",this,{signal:e}),t.addEventListener("pointerleave",this,{signal:e}),t.addEventListener("pointerup",this,{signal:e}),t.addEventListener("click",this,{signal:e}),this._element}dispatchSelect(){var t;if(!m5(this._declaration))return;let e=new CustomEvent("menu-select",{cancelable:!0,bubbles:!0,detail:{modifiers:this.rootMenu.modifiers,id:this._declaration.id,data:this._declaration.data}});this.parentMenu.dispatchEvent(e)&&typeof this._declaration.onMenuSelect=="function"&&this._declaration.onMenuSelect({target:(t=this.parentMenu.host)!=null?t:void 0,modifiers:this.rootMenu.modifiers,id:this._declaration.id,data:this._declaration.data})}handleEvent(t){var e;if(!(!this.visible||!this.enabled)){if(t.type==="click"){this.rootMenu.state==="modal"&&this.select(),t.stopPropagation(),t.preventDefault();return}if(t.type==="pointerenter"){let i=t;this.rootMenu.cancelDelayedOperation(),this.parentMenu.isSubmenuOpen&&(e=this.parentMenu.activeMenuItem)!=null&&e.movingTowardSubmenu(i)?this.rootMenu.scheduleOperation(()=>{this.parentMenu.activeMenuItem=this,this.openSubmenu()}):(this.parentMenu.activeMenuItem=this,this.openSubmenu({withDelay:!0}));return}if(t.type==="pointerleave"){this.rootMenu.activeSubmenu===this.parentMenu&&(this.parentMenu.activeMenuItem=null);return}if(t.type==="pointerup"){this.rootMenu.state!=="modal"&&this.select(),t.stopPropagation(),t.preventDefault();return}}}select(){if(this.rootMenu.cancelDelayedOperation(),this.type==="submenu"){this.openSubmenu();return}this.active=!1,setTimeout(()=>{this.active=!0,setTimeout(()=>{this.active=!1,this.rootMenu.hide(),this.dispatchSelect()},Oii)},Oii)}openSubmenu(t){var e;if(this.type!=="submenu"||!this.element)return;if((e=t?.withDelay)!=null&&e){this.rootMenu.scheduleOperation(()=>this.openSubmenu());return}let i=this.element.getBoundingClientRect(),n=$Oi(this.element);this.submenu.show({container:this.rootMenu.element.parentNode,location:{x:_ii(i,"trailing",n),y:i.top-4},alternateLocation:{x:_ii(i,"leading",n),y:i.top-4}})}movingTowardSubmenu(t){if(!this.element||this.type!=="submenu")return!1;let e=this.rootMenu.lastMoveEvent;if(!e)return!1;let i=t.timeStamp-e.timeStamp;if(i>500)return!1;let n=t.clientX-e.clientX;if(pPr(n,e.clientY-t.clientY,i)<=.2)return!1;let r="right";if(this.submenu.element){let o=this.submenu.element.getBoundingClientRect(),s=this.element.getBoundingClientRect();o.left<s.left+s.width/2&&(r="left")}return r==="right"?n>0:n<0}};

var e7i=class bre{constructor(e,i){this._element=null,this._activeMenuItem=null,this._dirty=!0;var n,r;this.parentMenu=(n=i?.parentMenu)!=null?n:null,this._submenuClass=i?.submenuClass,this.columnCount=(r=i?.columnCount)!=null?r:1,this.isSubmenuOpen=!1,this.menuItems=e}get children(){return Object.freeze([...this._menuItems])}set menuItems(e){let i=this.parentMenu;this.dispose(),this.parentMenu=i,e=[...e],this._menuItems=e.map(n=>n.onCreate?n.onCreate(n,this):new qOi(n,this)),this.hasCheck=void 0,this.dirty=!0}dispose(){var e;this.hide(),this._element&&this._element.remove(),this._abortController&&this._abortController.abort(),(e=this._menuItems)==null||e.forEach(i=>i.dispose()),this._menuItems=[],this._activeMenuItem=null,this.parentMenu=null}handleEvent(e){if(e.type==="wheel"&&this._element){let i=e;this._element.scrollBy(0,i.deltaY),e.stopPropagation()}}dispatchEvent(e){return this.rootMenu.dispatchEvent(e)}get host(){return this.rootMenu.host}get rootMenu(){return this.parentMenu.rootMenu}updateState(e){var i,n,r;this._menuItems.forEach(g=>g.updateState(e));let o=this.hasCheck;this.hasCheck=this._menuItems.some(g=>g.visible&&g.hasCheck),this.hasCheck!==o&&this._menuItems.forEach(g=>g.updateState(e));let s,a=0;for(let g of this._menuItems)g.type==="heading"?(s&&a===0&&(s.visible=!1),s=g,a=0):g.type==="divider"&&s?(s.visible=a>0,s=void 0,a=0):s&&g.visible&&(a+=1);s&&(s.visible=a>0);let l=!0;for(let g of this._menuItems)g.type==="divider"?(g.visible=!l,l=!0):g.visible&&(l=!1);(i=this.activeMenuItem)!=null&&i.visible||(this.activeMenuItem=null),!((n=this.activeMenuItem)!=null&&n.enabled)&&((r=this.activeMenuItem)==null?void 0:r.type)==="submenu"&&this._activeMenuItem.submenu.hide(),this._dirty=!1}get enabled(){return this.updateIfDirty(),this._menuItems.some(e=>e.type!=="divider"&&e.visible&&e.enabled)}get visible(){return this.updateIfDirty(),this._menuItems.some(e=>e.type!=="divider"&&e.visible)}set dirty(e){this._dirty!==e&&e&&this.parentMenu&&(this._dirty=!0,this.parentMenu.dirty=!0)}updateIfDirty(){this._dirty&&this.updateState(this.rootMenu.modifiers)}updateElement(){var e;if(this._element){this._element.textContent="";for(let{element:i,visible:n}of this._menuItems)i&&n&&this._element.append(i);(e=this._element.querySelector("li:first-of-type"))==null||e.setAttribute("tabindex","0")}}get element(){if(this._element)return this._element;let e=document.createElement("menu");e.setAttribute("role","menu"),e.setAttribute("tabindex","-1"),e.setAttribute("aria-orientation","vertical"),e.setAttribute("part","ui-menu-container"),this._submenuClass&&e.classList.add(this._submenuClass),e.classList.add("ui-menu-container"),this._abortController||(this._abortController=new AbortController);let i=this._abortController.signal;return e.addEventListener("focus",this,{signal:i}),e.addEventListener("wheel",this,{passive:!0,signal:i}),this._element=e,this.updateElement(),e}get activeMenuItem(){return this._activeMenuItem}set activeMenuItem(e){var i,n,r,o;if(this.rootMenu.cancelDelayedOperation(),e!==this._activeMenuItem){if(this.activeMenuItem){let s=this.activeMenuItem;s.active=!1,(i=s.submenu)==null||i.hide()}if(!((n=e?.visible)==null||n)){this._activeMenuItem=null;return}this._activeMenuItem=e,e&&(e.active=!0)}e?(r=e.element)==null||r.focus({preventScroll:!0}):(o=this._element)==null||o.focus({preventScroll:!0})}get firstMenuItem(){this.updateIfDirty();let e=0,i=!1,n=this._menuItems;for(;!i&&e<=n.length-1;){let r=n[e];i=r.type!=="divider"&&r.visible&&r.enabled,e+=1}return i?n[e-1]:null}get lastMenuItem(){this.updateIfDirty();let e=this._menuItems,i=e.length-1,n=!1;for(;!n&&i>=0;){let r=e[i];n=r.type!=="divider"&&r.visible&&r.enabled,i-=1}return n?e[i+1]:null}nextMenuItem(e){if(e===0)return this._activeMenuItem;if(!this._activeMenuItem)return e>0?this.firstMenuItem:this.lastMenuItem;if(!this.firstMenuItem||!this.lastMenuItem||!this._activeMenuItem)return null;this.updateIfDirty();let i=this._menuItems.indexOf(this.firstMenuItem),n=this._menuItems.indexOf(this.lastMenuItem),r=this._menuItems.indexOf(this._activeMenuItem),o=1;for(;r>=i&&r<=n;){r+=e>0?1:-1;let s=this._menuItems[r];if(!s)break;if(s.visible&&s.enabled){if(o===Math.abs(e))return this._menuItems[r];o+=1}}return e>0?this.lastMenuItem:this.firstMenuItem}getMenuItemColumn(e){this.updateIfDirty();let i=this._menuItems.filter(n=>n.visible&&n.enabled).indexOf(e);return i<0?-1:i%this.columnCount}static get collator(){return bre._collator||(bre._collator=new Intl.Collator(void 0,{usage:"search",sensitivity:"base"})),bre._collator}findMenuItem(e){var i;this.updateIfDirty();let n=this._menuItems.filter(a=>a.type!=="divider"&&a.visible&&a.enabled);if(n.length===0)return null;let r=Math.max(...n.map(a=>a.label.length))-e.length;if(r<0)return null;let o=null,s=0;for(;s<r&&!o;)o=(i=n.find(a=>bre.collator.compare(e,a.label.substring(s,e.length))===0))!=null?i:null,s++;return o}show(e){return!this.visible||!e.container?!1:(this.updateElement(),e.container.appendChild(this.element),pqt()&&(this.element.popover="manual",this.element.showPopover()),e.location&&hPr(this.element,{location:e.location,alternateLocation:e.alternateLocation,verticalPos:"bottom",horizontalPos:"start"}),Pii(),this.element.focus({preventScroll:!0}),Uii(),this.parentMenu&&(this.parentMenu.openSubmenu=this),!0)}hide(){var e,i,n,r,o,s;this.openSubmenu=null,this.activeMenuItem=null,this.parentMenu&&(this.parentMenu.openSubmenu=null),!(!((e=this._element)!=null&&e.isConnected)||!this._element.parentElement)&&(pqt()&&(i=this._element)!=null&&i.popover&&this._element.hidePopover(),Pii(),(r=(n=this.parentMenu)==null?void 0:n.element)==null||r.focus(),(s=(o=this._element)==null?void 0:o.parentNode)==null||s.removeChild(this._element),Uii())}set openSubmenu(e){var i,n,r,o;let s=e!==null;((i=this.activeMenuItem)==null?void 0:i.type)==="submenu"&&((n=this.activeMenuItem.element)==null||n.setAttribute("aria-expanded",s.toString())),(o=(r=this.activeMenuItem)==null?void 0:r.element)==null||o.classList.toggle("is-submenu-open",s),this.isSubmenuOpen=s}};


var t7i=class i7i extends e7i{constructor(e,i){var n;super(e),this.state="closed",this.typingBufferResetTimer=0,this.hysteresisTimer=0,this._updating=!1,this._host=(n=i?.host)!=null?n:null,this.isDynamic=e.some(n7i),this._modifiers={shift:!1,control:!1,alt:!1,meta:!1},this.typingBuffer="",this.state="closed"}get modifiers(){return this._modifiers}set modifiers(e){hOr(this._modifiers,e)||(this._modifiers=e,this.dirty=!0)}get activeSubmenu(){let e=this;for(;e.isSubmenuOpen;)e=e.activeMenuItem.submenu;return e}set dirty(e){this._updating||this._dirty!==e&&(this._dirty=!0,e&&setTimeout(()=>{this.updateState(this.modifiers),this.updateElement()}))}updateState(e){this._updating=!0,this.modifiers=e??this.modifiers,super.updateState(this.modifiers),this._updating=!1}handleKeyupEvent(e){this.isDynamic&&(this.modifiers=zz(e)),e.stopImmediatePropagation()}handleKeydownEvent(e){var i,n,r;if(e.key==="Tab"||e.key==="Escape"){this.hide();return}this.isDynamic&&(this.modifiers=zz(e));let o=!0,s=this.activeSubmenu,a=s.activeMenuItem;switch(e.key){case" ":case"Space":case"Return":case"Enter":a?.select(zz(e));break;case"ArrowRight":if(a?.type==="submenu")a.select(zz(e)),this.activeSubmenu.activeMenuItem=this.activeSubmenu.firstMenuItem;else if(!a)s.activeMenuItem=s.firstMenuItem;else{let l=(i=s.getMenuItemColumn(a))!=null?i:-1;if(l>=0&&l<((n=s.columnCount)!=null?n:1)-1){let g=s.nextMenuItem(1);g&&(s.activeMenuItem=g)}}break;case"ArrowLeft":if(s===this.rootMenu)a||(s.activeMenuItem=s.firstMenuItem);else if((a&&(r=s.getMenuItemColumn(a))!=null?r:-1)<=0||!a){s.hide();let l=s.parentMenu.activeMenuItem;if(l){let{element:g}=l;g?.focus(),g?.classList.remove("is-submenu-open")}}else{let l=s.nextMenuItem(-1);l&&(s.activeMenuItem=l)}break;case"ArrowDown":s.activeMenuItem=s.nextMenuItem(s.columnCount);break;case"ArrowUp":s.activeMenuItem=s.nextMenuItem(-s.columnCount);break;case"Home":case"PageUp":s.activeMenuItem=s.firstMenuItem;break;case"End":case"PageDown":s.activeMenuItem=s.lastMenuItem;break;case"Backspace":if(this.typingBuffer&&(this.typingBuffer=this.typingBuffer.slice(0,-1),this.typingBuffer)){clearTimeout(this.typingBufferResetTimer);let l=s.findMenuItem(this.typingBuffer);l&&(s.activeMenuItem=l),this.typingBufferResetTimer=setTimeout(()=>{this.typingBuffer=""},500)}break;default:if(Jde(e)){isFinite(this.typingBufferResetTimer)&&clearTimeout(this.typingBufferResetTimer),this.typingBuffer+=e.key;let l=s.findMenuItem(this.typingBuffer);l&&(s.activeMenuItem=l),this.typingBufferResetTimer=setTimeout(()=>{this.typingBuffer=""},500)}else o=!1}o&&(e.preventDefault(),e.stopPropagation())}handleEvent(e){if(e.type==="keydown")this.handleKeydownEvent(e);else if(e.type==="keyup")this.handleKeyupEvent(e);else if(e.type==="pointermove")this.lastMoveEvent=e;else if(e.type==="pointerup")Number.isFinite(this.rootMenu._openTimestamp)&&Date.now()-this.rootMenu._openTimestamp<120?this.state="modal":this.state==="modal"&&e.target===this.scrim&&this.hide();else if(e.type==="contextmenu"){e.preventDefault(),e.stopPropagation();return}super.handleEvent(e)}dispatchEvent(e){return this._host?this._host.dispatchEvent(e):!0}get host(){return this._host}get scrim(){return H1.element}connectScrim(e){let i=this.scrim;i.addEventListener("pointerup",this,!0),i.addEventListener("contextmenu",this),i.addEventListener("keydown",this),i.addEventListener("keyup",this),i.addEventListener("pointermove",this),H1.open({root:e,onDismiss:()=>this.hide()})}disconnectScrim(){let e=this.scrim;e.removeEventListener("pointerup",this,!0),e.removeEventListener("contextmenu",this),e.removeEventListener("keydown",this),e.removeEventListener("keyup",this),e.removeEventListener("pointermove",this),H1.state==="open"&&H1.scrim.close()}get rootMenu(){return this}show(e){return this._onDismiss=e?.onDismiss,e!=null&&e.modifiers&&(this.modifiers=e.modifiers),this.updateState(),this.connectScrim(e?.target),super.show(ui(Xt({},e),{container:this.scrim}))?(this._openTimestamp=Date.now(),this.state="open",!0):(this.disconnectScrim(),!1)}hide(){this.cancelDelayedOperation(),this.state!==void 0&&(this.state!=="closed"&&(this.activeMenuItem=null,H1.element.parentElement.focus(),super.hide(),this.state="closed",this.disconnectScrim()),this._onDismiss&&(this._onDismiss(),this._onDismiss=void 0))}scheduleOperation(e){this.cancelDelayedOperation();let i=i7i.SUBMENU_DELAY;if(i<=0){e();return}this.hysteresisTimer=setTimeout(()=>{this.hysteresisTimer=0,e()},i)}cancelDelayedOperation(){this.hysteresisTimer&&(clearTimeout(this.hysteresisTimer),this.hysteresisTimer=0)}};t7i.SUBMENU_DELAY=120;var Qii=t7i;
var bke=class{};bke.DELAY=300,bke.MAX_DISTANCE=10;


var gB={"\\ne":"≠","\\neq":"≠","−":"-","-":"-","\\alpha":"alpha","\\beta":"beta","\\gamma":"gamma","\\delta":"delta","\\epsilon":"epsilon","\\varepsilon":"varepsilon","\\zeta":"zeta","\\eta":"eta","\\theta":"theta","\\vartheta":"vartheta","\\iota":"iota","\\kappa":"kappa","\\lambda":"lambda","\\mu":"mu","\\nu":"nu","\\xi":"xi","\\pi":"pi","\\rho":"rho","\\sigma":"sigma","\\tau":"tau","\\upsilon":"upsilon","\\phi":"phi","\\varphi":"varphi","\\chi":"chi","\\psi":"psi","\\omega":"omega","\\Gamma":"Gamma","\\Delta":"Delta","\\Theta":"Theta","\\Lambda":"Lambda","\\Xi":"Xi","\\Pi":"Pi","\\Sigma":"Sigma","\\Phi":"Phi","\\Psi":"Psi","\\Omega":"Omega","\\exponentialE":"e","\\imaginaryI":"i","\\imaginaryJ":"j","\\!":" ","\\,":" ","\\:":" ","\\>":" ","\\;":" ","\\enskip":" ","\\enspace":" ","\\qquad":" ","\\quad":" ","\\infty":"oo","\\R":"RR","\\mathbb{R}":"RR","\\N":"NN","\\mathbb{N}":"NN","\\Z":"ZZ","\\mathbb{Z}":"ZZ","\\Q":"QQ","\\mathbb{Q}":"QQ","\\C":"CC","\\mathbb{C}":"CC","\\emptyset":"O/","\\varnothing":"O/","\\varDelta":"Delta","\\varTheta":"Theta","\\varLambda":"Lambda","\\varXi":"Xi","\\varPi":"Pi","\\varSigma":"Sigma","\\varUpsilon":"Upsilon","\\varPhi":"Phi","\\varPsi":"Psi","\\varOmega":"Omega"},Gie={"\\pm":"+-","\\colon":" : ","\\sum":" sum ","\\prod":" prod ","\\bigcap":" nnn ","\\bigcup":" uuu ","\\int":" int ","\\oint":" oint ","\\ge":">=","\\le":"<=","\\ne":"!=","\\neq":"!=","\\lt":"<","\\gt":">","\\gets":"<-","\\to":"->","\\land":" and ","\\lor":" or ","\\lnot":" not ","\\forall":" AA ","\\exists":" EE ","\\in":" in ","\\notin":" !in ","\\mapsto":"|->","\\implies":"=>","\\iff":"<=>","\\cdot":" * ","\\ast":" ** ","\\star":" *** ","\\times":" * ","\\div":" -: ","\\ltimes":" |>< ","\\rtimes":" ><| ","\\bowtie":" |><| ","\\circ":"@"},Wve={"\\vert":"|","\\Vert":"||","\\mid":"|","\\lbrack":"[","\\rbrack":"]","\\lbrace":"{","\\rbrace":"}","\\lparen":"(","\\rparen":")","\\langle":"(:","\\rangle":":)"};



























var kPr=class extends qOi{constructor(t,e,i,n){super(t,e),this.row=i,this.col=n}set active(t){let e=this.parentMenu.children;if(t)for(let i of e)i.element.classList.toggle("active",i.row<=this.row&&i.col<=this.col);else for(let i of e)i.element.classList.remove("active")}};











var G0={"\\ne":"!=","\\neq":"!=","−":"-","-":"-","\\alpha":"alpha","\\beta":"beta","\\gamma":"gamma","\\delta":"delta","\\epsilon":"epsilon.alt","\\varepsilon":"epsilon","\\zeta":"zeta","\\eta":"eta","\\theta":"theta.alt","\\vartheta":"theta","\\iota":"iota","\\kappa":"kappa","\\lambda":"lambda","\\mu":"mu","\\nu":"nu","\\xi":"xi","\\pi":"pi","\\rho":"rho","\\sigma":"sigma","\\tau":"tau","\\upsilon":"upsilon","\\phi":"phi.alt","\\varphi":"phi","\\chi":"chi","\\psi":"psi","\\omega":"omega","\\Gamma":"Gamma","\\Delta":"Delta","\\Theta":"Theta","\\Lambda":"Lambda","\\Xi":"Xi","\\Pi":"Pi","\\Sigma":"Sigma","\\Phi":"Phi","\\Psi":"Psi","\\Omega":"Omega","\\exponentialE":"e","\\imaginaryI":"i","\\imaginaryJ":"j","\\!":" #h(-1em/6) ","\\,":" thin ","\\:":" med ","\\>":" med ","\\;":" thick ","\\enskip":"space.en","\\enspace":"space.en","\\qquad":"space.quad space.quad","\\quad":"space.quad","\\infty":"infinity","\\R":"RR","\\mathbb{R}":"RR","\\N":"NN","\\mathbb{N}":"NN","\\Z":"ZZ","\\mathbb{Z}":"ZZ","\\Q":"QQ","\\mathbb{Q}":"QQ","\\C":"CC","\\mathbb{C}":"CC","\\emptyset":"emptyset","\\varnothing":"nothing","\\varDelta":"Delta","\\varTheta":"Theta","\\varLambda":"Lambda","\\varXi":"Xi","\\varPi":"Pi","\\varSigma":"Sigma","\\varUpsilon":"Upsilon","\\varPhi":"Phi","\\varPsi":"Psi","\\varOmega":"Omega","\\vert":" | ","\\Vert":" || ","\\mid":" divides ","\\lbrack":" bracket.l ","\\rbrack":" bracket.r ","\\lbrace":" brace.l ","\\rbrace":" brace.r ","\\lparen":" paren.l ","\\rparen":" paren.r ","\\langle":" angle.l ","\\rangle":" angle.r ","\\differentialD":" dif ","\\diamond":" diamond.stroked.small ","\\square":" square.stroked.small ","\\lceil":" ceil.l ","\\rceil":" ceil.r ","\\lfloor":" floor.l ","\\rfloor":" floor.r ","\\aleph":" aleph ","\\bet":" bet ","\\gimel":" gimel ","\\dalet":" dalet ","\\mod":" mod ","\\equiv":" equiv ","\\subset":" subset ","\\supset":" supset ","\\subseteq":" subset.eq ","\\supseteq":" supset.eq ","\\subsetneq":" subset.neq ","\\supsetneq":" supset.neq ","\\supsetneqq":" supset.neq ","\\nsubset":" subset.not ","\\nsupset":" supset.not ","\\nsubseteq":" subset.eq.not ","\\nsupseteq":" supset.eq.not ","\\approx":" approx ","\\uparrow":" arrow.t ","\\downarrow":" arrow.b ","\\rightarrow":" arrow.r ","\\leftarrow":" arrow.l ","\\longmapsto":" mapsto.long ","\\longmapsfrom":" arrow.l.bar.long ","/":"\\/","&":"&"},tni={"[":" bracket.l ","]":" bracket.r ","{":" brace.l ","}":" brace.r ","(":" paren.l ",")":" paren.r ","<":" angle.l ",">":" angle.r ",".":""},ini={" bracket.l ":"["," bracket.r ":"]"," brace.l ":"{"," brace.r ":"}"," paren.l ":"("," paren.r ":")"," angle.l ":" angle.l "," angle.r ":" angle.r "},Nie={"\\pm":"plus.minus","\\colon":" : ","\\sum":" sum ","\\prod":" product ","\\bigcap":" inter.big ","\\bigcup":" union.big ","\\int":" integral ","\\iint":" integral.double ","\\iiint":" integral.triple ","\\intop":" integral ","\\oint":" integral.cont ","\\oiint":" integral.surf ","\\oiiint":" integral.vol ","\\setminus":" without ","\\vdots":" without ","\\ddots":" dots.down ","\\ge":">=","\\le":"<=","\\ne":"!=","\\neq":"!=","\\lt":"<","\\gt":">","\\gets":"<-","\\to":"->","\\land":" and ","\\lor":" or ","\\lnot":" not ","\\forall":" forall ","\\exists":" exists ","\\in":" in ","\\notin":" in.not ","\\mapsto":"|->","\\implies":"==>","\\iff":"<==>","\\cdot":" dot.op ","\\ast":" * ","\\star":" star.op ","\\times":" times ","\\div":" div ","\\ltimes":" times.l ","\\rtimes":" times.r ","\\bowtie":" ⋈ ","\\circ":" circle.stroked.small "},XPr={underarc:"underparen",underparen:"underparen",underbrace:"underbrace",underline:"underline",overarc:"overparen",overparen:"overparen",overbrace:"overbrace",overline:"overline",cancel:"cancel",displaystyle:"display",textstyle:"inline"},HPr={longrightarrow:t=>`arrow.r.long^(${yu(t.above)})`,longleftarrow:t=>`arrow.l.long^(${yu(t.above)})`};


var KPr=class{constructor(t,e,i){this.mathfield=t,this.mode=e,this.silenceNotifications=!1,this._selection={ranges:[[0,0]],direction:"none"},this._anchor=0,this._position=0,this.root=i}dispose(){this.mathfield=void 0}getState(){let t={ranges:[...this._selection.ranges]};return this.selection.direction&&this.selection.direction!=="none"&&(t.direction=this.selection.direction),{content:this.root.toJson(),selection:t,mode:this.mode}}setState(t,e){var i;let n=this.silenceNotifications;this.silenceNotifications=(i=e?.silenceNotifications)!=null?i:!0;let r={};if(e?.type==="undo"&&(r={inputType:"historyUndo"}),e?.type==="redo"&&(r={inputType:"historyRedo"}),this.contentWillChange(r)){let o=this.silenceNotifications;this.silenceNotifications=!0,this.mode=t.mode,this.root=cF(t.content),this.selection=t.selection,this.silenceNotifications=o,this.contentDidChange(r),this.selectionDidChange()}this.silenceNotifications=n}get atoms(){return this.root.children}get selection(){return this._selection}set selection(t){this.setSelection(t)}setSelection(t,e){return!this.mathfield.contentEditable&&this.mathfield.userSelect==="none"?!1:this.deferNotifications({selection:!0,content:!0},()=>{var i,n,r,o;let s=this.normalizeSelection(t,e);if(s===void 0)throw new TypeError("Invalid selection");if(s.ranges.length===1&&s.ranges[0][0]===s.ranges[0][1]){let d=s.ranges[0][0];if(!this.mathfield.dirty&&!((i=this.at(d))!=null&&i.parentPrompt)&&this.mathfield.hasEditablePrompts){if((n=this.at(d-1))!=null&&n.parentPrompt){this._anchor=this.normalizeOffset(d-1),this._position=this._anchor,this._selection=this.normalizeSelection(this._anchor);return}if((r=this.at(d+1))!=null&&r.parentPrompt){this._anchor=this.normalizeOffset(d+1),this._position=this._anchor,this._selection=this.normalizeSelection(this._anchor);return}this._anchor=0,this._position=0,this._selection={ranges:[[0,0]]};return}this._anchor=d,this._position=d,this._selection=s;return}let a=nf(s);a=LPr(this,a),s.direction==="backward"?[this._position,this._anchor]=a:[this._anchor,this._position]=a;let l=a[0]+1;for(;l<=this.lastOffset&&((o=this.at(l))==null?void 0:o.type)==="first"&&l<a[1];)l+=1;let g=l<=this.lastOffset?this.at(l):this.at(a[1]),u=this.at(a[1]),c=$i.commonAncestor(g,u);c?.type==="array"&&g.parent===c&&u.parent===c?this._selection={ranges:[a],direction:s.direction}:this._selection={ranges:[a],direction:s.direction},this._position>=0&&this._position<=this.lastOffset})}setPositionHandlingPlaceholder(t){var e;let i=this.at(t);i?.type==="placeholder"?this.setSelection(t-1,t):((e=i?.rightSibling)==null?void 0:e.type)==="placeholder"?this.setSelection(t,t+1):this.position=t,i instanceof rp&&i.isSuggestion&&(i.isSuggestion=!1),this.mathfield.stopCoalescingUndo()}get position(){return this._position}set position(t){this.setSelection(t,t)}get anchor(){return this._anchor}get selectionIsCollapsed(){return this._anchor===this._position}get selectionIsPlaceholder(){return Math.abs(this._anchor-this._position)===1?this.at(Math.max(this._anchor,this._position)).type==="placeholder":!1}collapseSelection(t="forward"){return this._anchor===this._position?!1:(t==="backward"?this.position=Math.min(this._anchor,this._position):this.position=Math.max(this._anchor,this._position),!0)}get lastOffset(){return this.atoms.length-1}at(t){return this.atoms[t]}offsetOf(t){return this.atoms.indexOf(t)}getSiblingsRange(t){let e=this.at(t),{parent:i}=e;if(!i)return[0,this.lastOffset];let n=e.parent.branch(e.parentBranch);return[this.offsetOf(n[0]),this.offsetOf(n[n.length-1])]}getBranchRange(t,e){let i=this.at(t).branch(e);return[this.offsetOf(i[0]),this.offsetOf(i[i.length-1])]}getCellRange(t){var e,i;this.getParentCell(t);let n=this.at(t);if(n){for(;n&&((e=n.parent)==null?void 0:e.type)!=="array";)n=n.parent;if(((i=n?.parent)==null?void 0:i.type)==="array")return[this.offsetOf(n.firstSibling),this.offsetOf(n.lastSibling)]}}getAtoms(t,e,i){let n=i??{};if(n1e(t)){if(n=e??{},t.ranges.length>1)return t.ranges.reduce((c,d)=>[...c,...this.getAtoms(d,n)],[]);t=t.ranges[0]}let r,o;if(hV(t)){if(r=t,!hV(e))return[];o=e}else[r,o]=t,Object.keys(n).length===0&&(n=e??{});if(!Number.isFinite(r))return[];n.includeChildren===void 0&&(n.includeChildren=!1),r<0&&(r=this.lastOffset-r+1),o<0&&(o=this.lastOffset+o+1);let s=Math.min(r,o),a=Math.max(r,o),l=s===0?0:s+1,g=a;if(!n.includeChildren&&s===0&&a===this.lastOffset)return[this.root];let u=[];for(let c=l;c<=g;c++){let d=this.atoms[c];nni(this,d,l,g,n.includeFirstAtoms)&&u.push(d)}return n.includeChildren||(u=u.filter(c=>{let d=!1,{parent:I}=c;for(;I&&!d;)d=nni(this,I,l,g,n.includeFirstAtoms),I=I.parent;return!d})),u}findAtom(t,e=0,i="forward"){let n,r=this.lastOffset;if(i==="forward"){for(let o=e;o<=r;o++)if(n=this.atoms[o],t(n))return n;for(let o=0;o<e;o++)if(n=this.atoms[o],t(n))return n;return}for(let o=e;o>=0;o--)if(n=this.atoms[o],t(n))return n;for(let o=r;o>e;o--)if(n=this.atoms[o],t(n))return n}extractAtoms(t){var e;let i=this.getAtoms(t);i.length===1&&!i[0].parent&&i[0].isRoot&&(i[0]instanceof ia?i=i[0].rows.flatMap(n=>n.flatMap(r=>r)):i=[...(e=i[0].body)!=null?e:i[0].children],i=i.filter(n=>n.type!=="first"));for(let n of i)n.parent.removeChild(n);return i}deleteAtoms(t){if(t!=null||(t=[0,-1]),this.extractAtoms(t),t[0]===0&&t[1]===-1&&this.root instanceof ia)for(;this.root.rowCount>1;)this.root.removeRow(1);this.position=t[0]}atomToString(t,e){let i=e??"latex";if(i.startsWith("latex"))return $i.serialize([t],{expandMacro:i==="latex-expanded",skipStyles:i==="latex-unstyled",skipPlaceholders:i==="latex-without-placeholders",defaultMode:this.mathfield.options.defaultMode});if(i==="math-ml")return dl(t);if(i==="spoken")return nL(t);if(i==="spoken-text"){let n=globalThis.MathfieldElement.textToSpeechMarkup;globalThis.MathfieldElement.textToSpeechMarkup="";let r=nL(t);return globalThis.MathfieldElement.textToSpeechMarkup=n,r}if(i==="spoken-ssml"||i==="spoken-ssml-with-highlighting"){let n=globalThis.MathfieldElement.textToSpeechMarkup;globalThis.MathfieldElement.textToSpeechMarkup="ssml";let r=nL(t);return globalThis.MathfieldElement.textToSpeechMarkup=n,r}return i==="typst"?yu(t):i==="plain-text"?hc(t,{plain:!0}):i==="ascii-math"?hc(t):(console.error(`MathLive 0.111.4: Unexpected format "${i}`),"")}getValue(t,e,i){if(t===void 0)return this.atomToString(this.root,"latex");if(typeof t=="string")return this.atomToString(this.root,t);let n,r;if(hV(t)&&hV(e)?(n=[this.normalizeRange([t,e])],r=i):ske(t)?(n=[this.normalizeRange(t)],r=e):n1e(t)?(n=t.ranges,r=e):(n=[this.normalizeRange([0,-1])],r="latex"),r!=null||(r="latex"),r.startsWith("latex")){let o={expandMacro:r==="latex-expanded",skipStyles:r==="latex-unstyled",skipPlaceholders:r==="latex-without-placeholders",defaultMode:this.mathfield.options.defaultMode};return Js(n.map(s=>$i.serialize(this.getAtoms(s),o)))}return n.map(o=>this.getAtoms(o).map(s=>this.atomToString(s,r)).join("")).join("")}extendSelectionTo(t,e){return!this.mathfield.contentEditable&&this.mathfield.userSelect==="none"?!1:this.deferNotifications({selection:!0},()=>{let i=this.normalizeRange([t,e]),[n,r]=i,o=new Set(["genfrac","subsup","accent","box","overlap","overunder"]),{parent:s}=this.at(r);if(s!=null&&s.type&&o.has(s.type))for(;s!=null&&s.type&&o.has(s.type)&&d1e(this,s,[n,r]);)r=this.offsetOf(s),s=s.parent;for(s=this.at(n).parent;s!=null&&s.type&&o.has(s.type)&&d1e(this,s,[n,r]);)n=this.offsetOf(s.leftSibling),s=s.parent;if(s=this.at(r).parent,s!=null&&s.type&&o.has(s.type))for(;s!=null&&s.type&&o.has(s.type)&&d1e(this,s,[n,r]);)r=this.offsetOf(s),s=s.parent;this._position=this.normalizeOffset(e),this._selection={ranges:[[n,r]],direction:"none"}})}announce(t,e,i=[]){var n,r;((r=(n=this.mathfield.host)==null?void 0:n.dispatchEvent(new CustomEvent("announce",{detail:{command:t,previousPosition:e,atoms:i},cancelable:!0,bubbles:!0,composed:!0})))==null||r)&&h7r(this.mathfield,t,e,i)}deferNotifications(t,e){let i=this._selection,n=this._anchor,r=this._position,o=this.silenceNotifications;this.silenceNotifications=!0;let s=this.root.changeCounter;e(),this.silenceNotifications=o;let a=n!==this._anchor||r!==this._position||ejr(this._selection,i)==="different";t.selection&&a&&this.selectionDidChange();let l=this.root.changeCounter!==s;return t.content&&l&&this.contentDidChange({inputType:t.type}),l||a}normalizeOffset(t){return t>0?t=Math.min(t,this.lastOffset):t<0&&(t=this.lastOffset+t+1),t}normalizeRange(t){let[e,i]=t;return e=this.normalizeOffset(e),i=this.normalizeOffset(i),e<i?[e,i]:[i,e]}normalizeSelection(t,e){var i;let n;if(hV(t)){let r=this.normalizeOffset(t);if(hV(e)){let o=this.normalizeOffset(e);n=r<=o?{ranges:[[r,o]],direction:"none"}:{ranges:[[o,r]],direction:"backward"}}else n={ranges:[[r,r]],direction:"none"}}else if(ske(t)){let r=this.normalizeOffset(t[0]),o=this.normalizeOffset(t[1]);n=r<=o?{ranges:[[r,o]],direction:"none"}:{ranges:[[o,r]],direction:"backward"}}else n1e(t)&&(n={ranges:t.ranges.map(r=>this.normalizeRange(r)),direction:(i=t.direction)!=null?i:"none"});return n}get parentEnvironment(){let t=this.at(this.position).parent;if(t){for(;t.parent&&t.type!=="array";)t=t.parent;if(t.type==="array")return t}}get parentCell(){return this.getParentCell(this.position)}getParentCell(t){var e,i;let n=this.at(t);if(n){for(;n&&((e=n.parent)==null?void 0:e.type)!=="array";)n=n.parent;if(((i=n?.parent)==null?void 0:i.type)==="array")return n.parentBranch}}contentWillChange(t={}){if(this.silenceNotifications||!this.mathfield)return!0;let e=this.silenceNotifications;this.silenceNotifications=!0;let i=this.mathfield.onContentWillChange(t);return this.silenceNotifications=e,i}contentDidChange(t){var e;if(window.mathVirtualKeyboard.visible&&window.mathVirtualKeyboard.update(Q3(this.mathfield)),this.silenceNotifications||!((e=this.mathfield)!=null&&e.host))return;let i=this.silenceNotifications;this.silenceNotifications=!0,setTimeout(()=>{var n;!this.mathfield||!DB(this.mathfield)||!this.mathfield.host||this.mathfield.host.dispatchEvent(new InputEvent("input",ui(Xt({},t),{data:t.data?t.data:(n=t.inputType)!=null?n:"",bubbles:!0,composed:!0})))},0),this.silenceNotifications=i}selectionDidChange(){if(!this.mathfield)return;let t=this.silenceNotifications;t||(this.silenceNotifications=!0,this.mathfield.onSelectionDidChange()),this.silenceNotifications=t}};





sC({deleteAll:t=>t.contentWillChange({inputType:"deleteContent"})&&UR(t,[0,-1],"deleteContent"),deleteForward:t=>B7r(t),deleteBackward:t=>N7r(t),deleteNextWord:t=>t.contentWillChange({inputType:"deleteWordForward"})&&f9(t,"forward",{delete:!0}),deletePreviousWord:t=>t.contentWillChange({inputType:"deleteWordBackward"})&&f9(t,"backward",{delete:!0}),deleteToGroupStart:t=>{if(!t.contentWillChange({inputType:"deleteSoftLineBackward"}))return!1;let e=t.offsetOf(t.at(t.position).firstSibling);return e===t.position?(t.announce("plonk"),!1):(t.deferNotifications({content:!0,selection:!0,type:"deleteSoftLineBackward"},()=>t.deleteAtoms([t.anchor,e])),t.position=e,!0)},deleteToGroupEnd:t=>{if(!t.contentWillChange({inputType:"deleteSoftLineForward"}))return!1;let e=t.offsetOf(t.at(t.position).lastSibling);return e===t.position?(t.announce("plonk"),!1):(t.deferNotifications({content:!0,selection:!0,type:"deleteSoftLineForward"},()=>t.deleteAtoms([t.anchor,e])),!0)},deleteToMathFieldStart:t=>t.contentWillChange({inputType:"deleteHardLineBackward"})&&UR(t,[t.anchor,0],"deleteHardLineBackward"),deleteToMathFieldEnd:t=>t.contentWillChange({inputType:"deleteHardLineForward"})&&UR(t,[t.anchor,-1],"deleteHardLineForward")},{target:"model",audioFeedback:"delete",canUndo:!0,changeContent:!0,changeSelection:!0});var JPr=`<svg xmlns="http://www.w3.org/2000/svg" style="width: 21px;"  viewBox="0 0 576 512" role="img" aria-label="${Ys("tooltip.toggle virtual keyboard")}"><path d="M528 64H48C21.49 64 0 85.49 0 112v288c0 26.51 21.49 48 48 48h480c26.51 0 48-21.49 48-48V112c0-26.51-21.49-48-48-48zm16 336c0 8.823-7.177 16-16 16H48c-8.823 0-16-7.177-16-16V112c0-8.823 7.177-16 16-16h480c8.823 0 16 7.177 16 16v288zM168 268v-24c0-6.627-5.373-12-12-12h-24c-6.627 0-12 5.373-12 12v24c0 6.627 5.373 12 12 12h24c6.627 0 12-5.373 12-12zm96 0v-24c0-6.627-5.373-12-12-12h-24c-6.627 0-12 5.373-12 12v24c0 6.627 5.373 12 12 12h24c6.627 0 12-5.373 12-12zm96 0v-24c0-6.627-5.373-12-12-12h-24c-6.627 0-12 5.373-12 12v24c0 6.627 5.373 12 12 12h24c6.627 0 12-5.373 12-12zm96 0v-24c0-6.627-5.373-12-12-12h-24c-6.627 0-12 5.373-12 12v24c0 6.627 5.373 12 12 12h24c6.627 0 12-5.373 12-12zm-336 80v-24c0-6.627-5.373-12-12-12H84c-6.627 0-12 5.373-12 12v24c0 6.627 5.373 12 12 12h24c6.627 0 12-5.373 12-12zm384 0v-24c0-6.627-5.373-12-12-12h-24c-6.627 0-12 5.373-12 12v24c0 6.627 5.373 12 12 12h24c6.627 0 12-5.373 12-12zM120 188v-24c0-6.627-5.373-12-12-12H84c-6.627 0-12 5.373-12 12v24c0 6.627 5.373 12 12 12h24c6.627 0 12-5.373 12-12zm96 0v-24c0-6.627-5.373-12-12-12h-24c-6.627 0-12 5.373-12 12v24c0 6.627 5.373 12 12 12h24c6.627 0 12-5.373 12-12zm96 0v-24c0-6.627-5.373-12-12-12h-24c-6.627 0-12 5.373-12 12v24c0 6.627 5.373 12 12 12h24c6.627 0 12-5.373 12-12zm96 0v-24c0-6.627-5.373-12-12-12h-24c-6.627 0-12 5.373-12 12v24c0 6.627 5.373 12 12 12h24c6.627 0 12-5.373 12-12zm96 0v-24c0-6.627-5.373-12-12-12h-24c-6.627 0-12 5.373-12 12v24c0 6.627 5.373 12 12 12h24c6.627 0 12-5.373 12-12zm-96 152v-8c0-6.627-5.373-12-12-12H180c-6.627 0-12 5.373-12 12v8c0 6.627 5.373 12 12 12h216c6.627 0 12-5.373 12-12z"/></svg>`,_Pr=`<svg xmlns="http://www.w3.org/2000/svg" style="height: 18px;" viewBox="0 0 448 512" role="img" aria-label="${Ys("tooltip.menu")}"><path d="M0 96C0 78.3 14.3 64 32 64H416c17.7 0 32 14.3 32 32s-14.3 32-32 32H32C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32H416c17.7 0 32 14.3 32 32s-14.3 32-32 32H32c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32H32c-17.7 0-32-14.3-32-32s14.3-32 32-32H416c17.7 0 32 14.3 32 32z"/></svg>`,jPr=class $3{constructor(e,i){this.focusBlurInProgress=!1,this.programmaticFocusInProgress=!1,this.connectedToVirtualKeyboard=!1;var n,r,o;this.options=Xt(ui(Xt({},g1e()),{macros:EZt(),registers:Zji()}),mke(i)),this.eventController=new AbortController;let s=this.eventController.signal;i.eventSink&&(this.host=i.eventSink),this.element=e,e.mathfield=this,this.blurred=!0,this.keystrokeCaptionVisible=!1,this.suggestionIndex=0,this.inlineShortcutBuffer=[],this.inlineShortcutBufferFlushTimer=0,this.scientificNotationTimer=0,this.defaultStyle={},this.styleBias="left",this.options.defaultMode==="inline-math"?this.element.classList.add("ML__is-inline"):this.element.classList.remove("ML__is-inline"),this.dirty=!1;let a=(r=(n=i.value)!=null?n:this.element.textContent)!=null?r:"";a=a.trim();let l=Wii(this.options),g=CA(a,{context:this.context}),u;g.length===1&&g[0].isRoot?u=g[0]:u=new $i({type:"root",mode:l,body:g}),this.model=new KPr(this,l,u),this.undoManager=new x7r(this.model);let c=[];if(c.push("<span contenteditable=true role=textbox aria-autocomplete=none aria-multiline=false part=keyboard-sink class=ML__keyboard-sink autocapitalize=off autocomplete=off autocorrect=off spellcheck=false inputmode=none tabindex=0></span>"),c.push('<span part=container class=ML__container  style="visibility:hidden">'),c.push("<span part=content class=ML__content>"),c.push(BOi(this)),c.push("</span>"),c.push("<div class=ML__toggles>"),window.mathVirtualKeyboard&&(c.push(`<div part=virtual-keyboard-toggle class=ML__virtual-keyboard-toggle role=button ${this.hasEditableContent?"":'style="display:none;"'} data-l10n-tooltip="tooltip.toggle virtual keyboard">`),c.push(JPr),c.push("</div>")),c.push('<div part=menu-toggle class=ML__menu-toggle role=button data-l10n-tooltip="tooltip.menu">'),c.push(_Pr),c.push("</div>"),c.push("</div>"),c.push("</span>"),c.push("<span class=ML__sr-only>"),c.push("<span role=status aria-live=assertive aria-atomic=true></span>"),c.push("</span>"),this.element.innerHTML=globalThis.MathfieldElement.createHTML(c.join("")),!this.element.children){console.error("%cMathLive 0.111.4: Something went wrong and the mathfield could not be created.%c\nIf you are using Vue, this may be because you are using the runtime-only build of Vue. Make sure to include `runtimeCompiler: true` in your Vue configuration. There may a warning from Vue in the log above.","color:red;font-family:system-ui;font-size:1.2rem;font-weight:bold","color:inherit;font-family:system-ui;font-size:inherit;font-weight:inherit");return}this._l10Subscription=Os.subscribe(()=>Os.update(this.element)),Os.update(this.element),this.container=this.element.querySelector("[part=container]"),this.field=this.container.querySelector("[part=content]"),this.field.addEventListener("click",m=>m.stopImmediatePropagation(),{capture:!1,signal:s}),this.field.addEventListener("wheel",this,{passive:!1,signal:s});let d=this.element;if("PointerEvent"in window?d.addEventListener("pointerdown",this,{signal:s}):d.addEventListener("mousedown",this,{signal:s}),this.host){let m=p=>{p.target===this.host&&this.handleEvent(p)};"PointerEvent"in window?this.host.addEventListener("pointerdown",m,{signal:s}):this.host.addEventListener("mousedown",m,{signal:s})}let I=this.element.querySelector("[part=virtual-keyboard-toggle]");I?.addEventListener("pointerdown",m=>{m.currentTarget===I&&(window.mathVirtualKeyboard.visible?window.mathVirtualKeyboard.hide():(window.mathVirtualKeyboard.show({animate:!0}),window.mathVirtualKeyboard.update(Q3(this)),setTimeout(()=>this.scrollIntoView(),300)),m.preventDefault(),m.stopPropagation(),this.hasFocus()||this.focus({preventScroll:!0}))},{signal:s}),this.field.addEventListener("contextmenu",this,{signal:s});let h=this.element.querySelector("[part=menu-toggle]");h?.addEventListener("pointerdown",m=>{if(m.currentTarget!==h)return;let p=this.menu;if(p.state!=="closed")return;this.element.classList.add("tracking");let f=h.getBoundingClientRect();p.modifiers=zz(m),p.show({target:h,location:{x:f.left,y:f.bottom},onDismiss:()=>this.element.classList.remove("tracking")}),m.preventDefault(),m.stopPropagation()},{signal:s}),(this.disabled||this.readOnly&&!this.hasEditableContent||this.userSelect==="none")&&(h.style.display="none"),this.ariaLiveText=(o=this.element.querySelector("[role=status]"))!=null?o:void 0,this.keyboardDelegate=pOr(this.element.querySelector(".ML__keyboard-sink"),this.element,this),this.updateAccessibleName(),this.updateAccessibleReadOnly(),window.addEventListener("resize",this,{signal:s}),document.addEventListener("scroll",this,{signal:s}),this.resizeObserver=new ResizeObserver(m=>{if(this.resizeObserverStarted){this.resizeObserverStarted=!1;return}this.updateToggleLayout(),zc(this)}),this.resizeObserverStarted=!0,this.resizeObserver.observe(this.field),this.resizeObserver.observe(this.container),setTimeout(()=>this.updateToggleLayout(),100),window.mathVirtualKeyboard.addEventListener("virtual-keyboard-toggle",this,{signal:s}),mv!=="ready"&&document.fonts.ready.then(()=>Ike(this)),e.querySelector("[part=container]").style.removeProperty("visibility"),this.undoManager.startRecording(),this.undoManager.snapshot("set-value"),zc(this)}connectToVirtualKeyboard(){this.connectedToVirtualKeyboard||(this.connectedToVirtualKeyboard=!0,window.addEventListener("message",this,{signal:this.eventController.signal}),window.mathVirtualKeyboard.connect(),window.mathVirtualKeyboard.visible&&window.mathVirtualKeyboard.update(Q3(this)),Mve(this))}disconnectFromVirtualKeyboard(){this.connectedToVirtualKeyboard&&(window.removeEventListener("message",this),window.mathVirtualKeyboard.disconnect(),this.connectedToVirtualKeyboard=!1,Kgt())}showMenu(e){var i,n;let r=(n=(i=e?.location)!=null?i:o1e(this.field))!=null?n:void 0,o=e?.modifiers,s=this.element.querySelector("[part=container]");return this._menu.show({target:s,location:r,modifiers:o})}get colorMap(){return e=>{var i,n,r;return(r=(n=(i=this.options).colorMap)==null?void 0:n.call(i,e))!=null?r:fXe(e)}}get backgroundColorMap(){return e=>{var i,n,r,o,s,a;return(a=(s=(n=(i=this.options).backgroundColorMap)==null?void 0:n.call(i,e))!=null?s:(o=(r=this.options).colorMap)==null?void 0:o.call(r,e))!=null?a:zZt(e)}}get smartFence(){var e;return(e=this.options.smartFence)!=null?e:!1}get readOnly(){var e;return(e=this.options.readOnly)!=null?e:!1}updateAccessibleName(){var e;(e=this.keyboardDelegate)==null||e.setAriaLabel(HOi(this.host))}updateAccessibleReadOnly(){var e;(e=this.keyboardDelegate)==null||e.setAriaReadOnly(this.readOnly&&!this.hasEditablePrompts)}get disabled(){var e,i;return(i=(e=this.host)==null?void 0:e.disabled)!=null?i:!1}get contentEditable(){return this.host?this.host.getAttribute("contenteditable")!=="false":!1}get userSelect(){if(!this.host)return"";let e=getComputedStyle(this.host);return e.getPropertyValue("user-select")||e.getPropertyValue("-webkit-user-select")}get hasEditableContent(){return this.disabled||!this.contentEditable?!1:!this.readOnly||this.hasEditablePrompts}get hasEditablePrompts(){return this.readOnly&&!this.disabled&&this.contentEditable&&this.model.findAtom(e=>e.type==="prompt"&&!e.locked)!==void 0}get isSelectionEditable(){if(this.disabled||!this.contentEditable)return!1;if(!this.readOnly)return!0;let e=this.model.at(this.model.anchor),i=this.model.at(this.model.position),n=$i.commonAncestor(e,i);return!!(n?.type==="prompt"||n!=null&&n.parentPrompt)}get letterShapeStyle(){var e;return(e=this.options.letterShapeStyle)!=null?e:"tex"}get minFontScale(){return this.options.minFontScale}get maxMatrixCols(){return this.options.maxMatrixCols}queryStyle(e){let i=Bgt(this,e);"verbatimColor"in i&&delete i.verbatimColor,"verbatimBackgroundColor"in i&&delete i.verbatimBackgroundColor;let n=Object.keys(i).length;if(n===0)return"all";if(n>1){for(let g of Object.keys(i)){let u=this.queryStyle({[g]:i[g]});if(u==="none")return"none";if(u==="some")return"some"}return"all"}let r=Object.keys(i)[0],o=i[r];if(this.model.selectionIsCollapsed)return eL(this)[r]===o?"all":"none";let s=this.model.getAtoms(this.model.selection,{includeChildren:!0}),a=s.length;if(a===0)return"none";let l=0;for(let g of s){if(g.type==="first"){a-=1;continue}g.style[r]===o&&(l+=1)}return l===0?"none":l===a?"all":"some"}get keybindings(){var e,i;if(this._keybindings)return this._keybindings;let[n,r]=yOr(this.options.keybindings,(e=Xde())!=null?e:s_r());return((i=Xde())==null?void 0:i.score)>0&&(this._keybindings=n,r.length>0&&console.error("MathLive 0.111.4: Invalid keybindings for current keyboard layout",r)),n}get menu(){return this._menu!=null||(this._menu=new Qii(VPr(this),{host:this.host})),this._menu}set menuItems(e){this._menu?this._menu.menuItems=e:this._menu=new Qii(e,{host:this.host})}setOptions(e){var i;this.options=Xt(Xt({},this.options),mke(e)),this._keybindings=void 0,this.options.defaultMode==="inline-math"?this.element.classList.add("ML__is-inline"):this.element.classList.remove("ML__is-inline");let n=this.options.defaultMode;n==="inline-math"&&(n="math"),((i=this.model.root.firstChild)==null?void 0:i.mode)!==n&&(this.model.root.firstChild.mode=n),this.options.readOnly&&this.hasFocus()&&window.mathVirtualKeyboard.visible&&this.executeCommand("hideVirtualKeyboard"),"readOnly"in e&&this.updateAccessibleReadOnly();let r=$i.serialize([this.model.root],{expandMacro:!1,defaultMode:this.options.defaultMode});("macros"in e||this.model.getValue()!==r)&&SOi(this),("value"in e||"registers"in e||"colorMap"in e||"backgroundColorMap"in e||"letterShapeStyle"in e||"minFontScale"in e||"maxMatrixCols"in e||"readOnly"in e||"contentPlaceholder"in e||"placeholderSymbol"in e)&&zc(this)}getOptions(e){return OT(this.options,e)}getOption(e){return OT(this.options,e)}async handleEvent(e){var i,n,r;if(DB(this)){if(swt(e)){let o=window.mathVirtualKeyboard,s=o instanceof Mgt?o.targetWindow:window;if(e.source!==s)return;let a=o instanceof Mgt?o.originValidator:(i=this.options.originValidator)!=null?i:"same-origin";if(e.source!==window&&!QZt(e.origin,a))return;let{action:l}=e.data;if(l==="execute-command"){let g=jde(e.data.command);if(!g||PU(g)==="virtual-keyboard")return;this.executeCommand(g)}else l==="update-state"||(l==="focus"?this.focus({preventScroll:!0}):l==="blur"&&this.blur());return}switch(e.type){case"focus":this.programmaticFocusInProgress||this.onFocus({suppressEvents:!0});break;case"blur":this.onBlur({dispatchEvents:!1});break;case"mousedown":this.userSelect!=="none"&&!((n=e.target)!=null&&n.closest("[part=virtual-keyboard-toggle],[part=menu-toggle]"))&&Kii(this,e);break;case"pointerdown":!e.defaultPrevented&&this.userSelect!=="none"&&!((r=e.target)!=null&&r.closest("[part=virtual-keyboard-toggle],[part=menu-toggle]"))&&(Kii(this,e),e.shiftKey===!1&&await $ii(e,this.container,this.menu)&&Cke.stop());break;case"contextmenu":this.userSelect!=="none"&&e.shiftKey===!1&&await $ii(e,this.container,this.menu)&&Cke.stop();break;case"virtual-keyboard-toggle":this.hasFocus()&&Mve(this),this.hasFocus()&&this.options.mathVirtualKeyboardPolicy!=="manual"&&(this.focusBlurInProgress=!0,this.keyboardDelegate.blur(),this.keyboardDelegate.focus(),this.focusBlurInProgress=!1);break;case"resize":this.geometryChangeTimer&&cancelAnimationFrame(this.geometryChangeTimer),this.geometryChangeTimer=requestAnimationFrame(()=>DB(this)&&this.onGeometryChange());break;case"scroll":this.geometryChangeTimer&&cancelAnimationFrame(this.geometryChangeTimer),this.geometryChangeTimer=requestAnimationFrame(()=>DB(this)&&this.onGeometryChange());break;case"wheel":this.onWheel(e);break;case"message":break;default:console.warn("Unexpected event type",e.type)}}}updateToggleLayout(){if(!this.element||!this.host)return;let e=this.element.querySelector(".ML__toggles");if(!e)return;let i=this.host.offsetHeight,n=e.classList.contains("ML__toggles--vertical");i>=100&&!n?e.classList.add("ML__toggles--vertical"):i<100&&n&&e.classList.remove("ML__toggles--vertical")}dispose(){if(!DB(this))return;$3._globallyFocusedMathfield===this&&($3._globallyFocusedMathfield=void 0),Os.unsubscribe(this._l10Subscription),this.keyboardDelegate.dispose(),this.keyboardDelegate=void 0,this.eventController.abort(),this.eventController=void 0,this.resizeObserver.disconnect(),window.mathVirtualKeyboard.removeEventListener("virtual-keyboard-toggle",this),this.disconnectFromVirtualKeyboard(),this.model.dispose();let e=this.element;delete e.mathfield,this.element=void 0,this.host=void 0,this.field=void 0,this.ariaLiveText=void 0,z7r(),NOr(),uPr()}flushInlineShortcutBuffer(e){if(e!=null||(e={defer:!1}),!e.defer){this.inlineShortcutBuffer.length=0,clearTimeout(this.inlineShortcutBufferFlushTimer),this.inlineShortcutBufferFlushTimer=0;return}this.options.inlineShortcutTimeout>0&&(clearTimeout(this.inlineShortcutBufferFlushTimer),this.inlineShortcutBufferFlushTimer=setTimeout(()=>this.flushInlineShortcutBuffer(),this.options.inlineShortcutTimeout))}executeCommand(e){return PU(e)==="virtual-keyboard"?(this.focus({preventScroll:!0}),window.mathVirtualKeyboard.executeCommand(e),requestAnimationFrame(()=>window.mathVirtualKeyboard.update(Q3(this))),!1):kOr(this,e)}get errors(){return Ljr(this.model.getValue(),{context:this.context})}getValue(e,i,n){return this.model.getValue(e,i,n)}setValue(e,i){var n;i=i??{mode:"math"},i.insertionMode===void 0&&(i.insertionMode="replaceAll"),(i.format===void 0||i.format==="auto")&&(i.format="latex"),(i.mode===void 0||i.mode==="auto")&&(i.mode=(n=ijr(this.model,this.model.position))!=null?n:"math");let r=this.undoManager.canUndo();Zg.insert(this.model,e,i)&&(zc(this),r||this.undoManager.reset(),this.undoManager.snapshot("set-value"))}scrollIntoView(){var e;if(!this.element)return;if(this.host){if(this.options.onScrollIntoView)this.options.onScrollIntoView(this);else if(this.host.scrollIntoView({block:"nearest",inline:"nearest"}),window.mathVirtualKeyboard.visible&&window.mathVirtualKeyboard.container===window.document.body){let r=window.mathVirtualKeyboard.boundingRect,o=this.host.getBoundingClientRect();o.bottom>r.top&&((e=window.document.scrollingElement)==null||e.scrollBy(0,o.bottom-r.top+8))}}this.dirty&&tL(this,{interactive:!0});let i=this.field.getBoundingClientRect(),n=null;if(this.model.selectionIsCollapsed)n=o1e(this.field);else{let r=Wji(this);if(r.length>0){let o=-1/0,s=1/0,a=-1/0;for(let g of r)g.right>o&&(o=g.right),g.top<s&&(s=g.top),g.bottom>a&&(a=g.bottom);let l=a-s;n={x:o+i.left-this.field.scrollLeft,y:s+i.top-this.field.scrollTop,height:l}}}if(this.host&&n){let r=this.host.getBoundingClientRect(),o=20,s=n.y,a=n.y+n.height,l=this.host.scrollTop;s<r.top+o?l=s-r.top+this.host.scrollTop-o:a>r.bottom-o&&(l=a-r.bottom+this.host.scrollTop+o),l!==this.host.scrollTop&&this.host.scroll({top:l,behavior:"auto"})}if(n){let r=n.x-window.scrollX,o=this.field.scrollLeft;r<i.left?o=r-i.left+this.field.scrollLeft-20:r>i.right&&(o=r-i.right+this.field.scrollLeft+20),this.field.scroll({top:this.field.scrollTop,left:o})}}insert(e,i){if(typeof e!="string"||e.length===0&&(i?.insertionMode==="insertBefore"||i?.insertionMode==="insertAfter")||e.length===0&&this.model.selectionIsCollapsed)return!1;if(this.flushInlineShortcutBuffer(),i=i??{mode:"math"},i.focus&&this.focus(),i.feedback&&(globalThis.MathfieldElement.keypressVibration&&HZt()&&navigator.vibrate(rwt),globalThis.MathfieldElement.playSound("keypress")),e==="\\\\")TOi(this.model);else if(e==="&")zOi(this.model);else if(this.model.selectionIsCollapsed){let n=Xt({},eL(this));!/^[a-zA-Z0-9]$/.test(e)&&this.styleBias!=="none"&&(n.variant="normal",n.variantStyle=void 0),Zg.insert(this.model,e,Xt({style:n},i))}else Zg.insert(this.model,e,i);return this.snapshot(`insert-${this.model.at(this.model.position).type}`),zc(this),i.scrollIntoView&&this.scrollIntoView(),!0}switchMode(e,i="",n=""){if(this.model.mode===e||!this.hasEditableContent||!this.contentEditable||this.disabled)return;let{model:r}=this,o=r.mode;if(r.mode=e,this.host&&!this.host.dispatchEvent(new Event("mode-change",{bubbles:!0,composed:!0,cancelable:!0}))){r.mode=o;return}r.mode=o,r.deferNotifications({content:!!n||!!i,selection:!0,type:"insertText"},()=>{let s=r.at(r.position),a=(c,d)=>{if(!c)return;let I=r.mode==="math"?CA(ake(c,{format:"ascii-math"})[1],{context:this.context}):[...c].map(h=>new aq(h,h,{}));if(d.select){let h=s.parent.addChildrenAfter(I,s);r.setSelection(r.offsetOf(I[0].leftSibling),r.offsetOf(h))}else r.position=r.offsetOf(s.parent.addChildrenAfter(I,s));u=!0},l=(c,d)=>{let I=new Vae(c);s.parent.addChildAfter(I,s),d.select?r.setSelection(r.offsetOf(I.firstChild),r.offsetOf(I.lastChild)):r.position=r.offsetOf(I.lastChild),u=!0},g=()=>{let c=e==="latex"?"latex":e==="math"?"plain-text":"ascii-math",d=nf(r.selection),I=this.model.getValue(d,c),h=this.model.extractAtoms(d);return h.length===1&&h[0].type==="placeholder"&&(I=n),s=r.at(d[0]),I},u=!1;if(this.flushInlineShortcutBuffer(),this.stopCoalescingUndo(),RD(this,"accept"),r.selectionIsCollapsed)a(i,{select:!1}),r.mode=e,e==="latex"?l(n,{select:!1}):a(n,{select:!1});else{let c=g();r.mode=e,e==="latex"?l(c,{select:!0}):a(c,{select:!0})}return zc(this),this.undoManager.snapshot(e==="latex"?"insert-latex":"insert"),u}),r.mode=e,window.mathVirtualKeyboard.update(Q3(this))}hasFocus(){return!this.blurred}focus(e){var i;this.disabled||this.focusBlurInProgress||(this.hasFocus()||(this.programmaticFocusInProgress=!0,this.onFocus(),this.model.announce("line")),(i=e?.preventScroll)!=null&&i||this.scrollIntoView())}blur(){this.disconnectFromVirtualKeyboard(),this.hasFocus()&&this.keyboardDelegate.blur()}select(){this.model.selection={ranges:[[0,this.model.lastOffset]]},this.focus()}applyStyle(e,i={}){var n;let r,o="set",s=!1;ske(i)?r=i:(i.operation==="toggle"&&(o="toggle"),r=i.range,s=(n=i.silenceNotifications)!=null?n:!1),r&&(r=this.model.normalizeRange(r)),r&&r[0]===r[1]&&(r=void 0);let a=Bgt(this,e);if(r===void 0&&this.model.selectionIsCollapsed){if(o==="set"){let u=Xt({},this.defaultStyle);"color"in a&&delete u.verbatimColor,"backgroundColor"in a&&delete u.verbatimBackgroundColor,this.defaultStyle=Xt(Xt({},u),a),this.styleBias="none";return}let l=eL(this),g=Xt({},this.defaultStyle);for(let u of Object.keys(a))l[u]===a[u]?(u==="color"&&delete g.verbatimColor,u==="backgroundColor"&&delete g.verbatimBackgroundColor,delete g[u]):g[u]=a[u];this.defaultStyle=g,this.styleBias="none";return}this.model.deferNotifications({content:!s,type:"insertText"},()=>{if(r===void 0)for(let l of this.model.selection.ranges)Ggt(this.model,l,a,{operation:o});else Ggt(this.model,r,a,{operation:o})}),zc(this)}toggleContextMenu(){var e;let i=this.menu;if(!i.visible)return!1;if(i.state==="open")return i.hide(),!0;let n=(e=kji(this,this.model.position))==null?void 0:e.bounds;if(!n)return!1;let r={x:n.right,y:n.bottom};return i.show({target:this.element.querySelector("[part=container]"),location:r,onDismiss:()=>{var o;return(o=this.element)==null?void 0:o.focus()}}),!0}getPrompt(e){return this.model.findAtom(n=>n.type==="prompt"&&n.placeholderId===e)}getPromptValue(e,i){let n=this.getPrompt(e);if(!n)return"";let r=this.model.offsetOf(n.firstChild),o=this.model.offsetOf(n.lastChild);return this.model.getValue(r,o,i)}getPrompts(e){return this.model.atoms.filter(i=>i.type!=="prompt"?!1:e?!(e.id&&i.placeholderId!==e.id||e.locked&&i.locked!==e.locked||e.correctness==="undefined"&&i.correctness||e.correctness&&i.correctness!==e.correctness):!0).map(i=>i.placeholderId)}setPromptValue(e,i,n){if(i!==void 0){let r=this.getPrompt(e);if(!r){console.error(`MathLive 0.111.4: unknown prompt ${e}`);return}let o=this.model.getBranchRange(this.model.offsetOf(r),"body");this.model.setSelection(o),this.insert(i,ui(Xt({},n),{insertionMode:"replaceSelection"}))}n!=null&&n.silenceNotifications&&(this.valueOnFocus=this.getValue()),zc(this)}setPromptState(e,i,n){let r=this.getPrompt(e);if(!r){console.error(`MathLive 0.111.4: unknown prompt ${e}`);return}i==="undefined"?r.correctness=void 0:typeof i=="string"&&(r.correctness=i),typeof n=="boolean"&&(r.locked=n,r.captureSelection=n),zc(this)}getPromptState(e){let i=this.getPrompt(e);return i?[i.correctness,i.locked]:(console.error(`MathLive 0.111.4: unknown prompt ${e}`),[void 0,!0])}getPromptRange(e){let i=this.getPrompt(e);return i?this.model.getBranchRange(this.model.offsetOf(i),"body"):(console.error(`MathLive 0.111.4: unknown prompt ${e}`),[0,0])}canUndo(){return this.undoManager.canUndo()}canRedo(){return this.undoManager.canRedo()}popUndoStack(){this.undoManager.pop(),window.mathVirtualKeyboard.visible&&window.mathVirtualKeyboard.update(Q3(this))}snapshot(e){var i;this.undoManager.snapshot(e)&&(window.mathVirtualKeyboard.visible&&window.mathVirtualKeyboard.update(Q3(this)),(i=this.host)==null||i.dispatchEvent(new CustomEvent("undo-state-change",{bubbles:!0,composed:!0,detail:{type:"snapshot"}})))}stopCoalescingUndo(){this.undoManager.stopCoalescing(this.model.selection)}stopRecording(){this.undoManager.stopRecording()}startRecording(){this.undoManager.startRecording()}undo(){var e;this.undoManager.undo()&&((e=this.host)==null||e.dispatchEvent(new CustomEvent("undo-state-change",{bubbles:!0,composed:!0,detail:{type:"undo"}})))}redo(){var e;this.undoManager.redo()&&((e=this.host)==null||e.dispatchEvent(new CustomEvent("undo-state-change",{bubbles:!0,composed:!0,detail:{type:"redo"}})))}resetUndo(){var e;(e=this.undoManager)==null||e.reset()}onSelectionDidChange(){var e,i;let n=this.model;if(n.mathfield.hasFocus()&&this.keyboardDelegate.setValue(n.getValue(n.selection,"latex-expanded")),n.selectionIsCollapsed){let r=iwt(n),o=n.position,s=n.at(o),a=(e=s.mode)!=null?e:Wii(this.options);if(r&&(o<n.offsetOf(r.firstChild)||o>n.offsetOf(r.lastChild))){RD(this,"accept",{mode:a});let l=n.offsetOf(s);l>=0&&(n.position=l)}else{let l=n.at(o+1);l?.type==="first"&&l.mode==="latex"?n.position=o+1:r&&l?.mode!=="latex"?n.position=o-1:this.switchMode(a)}}(i=this.host)==null||i.dispatchEvent(new Event("selection-change",{bubbles:!0,composed:!0})),window.mathVirtualKeyboard.visible&&window.mathVirtualKeyboard.update(Q3(this)),Mve(this)}onContentWillChange(e){var i,n,r;return(r=(n=this.host)==null?void 0:n.dispatchEvent(new InputEvent("beforeinput",ui(Xt({},e),{data:e.data?e.data:(i=e.inputType)!=null?i:"",cancelable:!0,bubbles:!0,composed:!0}))))!=null?r:!0}onFocus(e){if(this.disabled||this.focusBlurInProgress||!this.blurred)return;let i=$3._globallyFocusedMathfield;i&&i!==this&&DB(i)&&!i.disabled&&i.hasFocus()&&i.onBlur({dispatchEvents:!0}),this.focusBlurInProgress=!0,this.blurred=!1,this.updateAccessibleName(),this.updateAccessibleReadOnly(),$3._globallyFocusedMathfield=this,this.stopCoalescingUndo(),this.valueOnFocus=this.model.getValue(),this.hasEditablePrompts&&!this.model.at(this.model.anchor).parentPrompt&&this.executeCommand("moveToNextPlaceholder"),tL(this,{interactive:!0});let n=R6();setTimeout(()=>{var r,o,s,a,l;if(!DB(this))return;let g=R6(),u=((r=this.element)==null?void 0:r.contains(g))||((s=(o=this.element)==null?void 0:o.shadowRoot)==null?void 0:s.contains(g));if($3._globallyFocusedMathfield!==this||g!==n&&!u){this.focusBlurInProgress=!1,this.programmaticFocusInProgress=!1,this.onBlur({dispatchEvents:!1});return}if((a=e?.suppressEvents)!=null&&a){let c=new AbortController,d=c.signal,I=h=>{h.preventDefault(),h.stopPropagation()};for(let h of["focus","focusin"])(l=this.host)==null||l.addEventListener(h,I,{capture:!0,signal:d});this.focusBlurInProgress=!1,this.keyboardDelegate.focus(),this.connectToVirtualKeyboard(),setTimeout(()=>c.abort(),0)}else this.focusBlurInProgress=!1,this.keyboardDelegate.focus(),this.connectToVirtualKeyboard(),setTimeout(()=>{this.programmaticFocusInProgress=!1},0)},60)}onBlur(e){var i,n,r,o;if(!(this.focusBlurInProgress||this.blurred)&&(this.focusBlurInProgress=!0,this.stopCoalescingUndo(),this.blurred=!0,$3._globallyFocusedMathfield===this&&($3._globallyFocusedMathfield=void 0),this.ariaLiveText&&(this.ariaLiveText.textContent=""),k6(this),this.model.getValue()!==this.valueOnFocus&&((i=this.host)==null||i.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))),this.disconnectFromVirtualKeyboard(),((n=e?.dispatchEvents)==null||n)&&((r=this.host)==null||r.dispatchEvent(new Event("blur",{bubbles:!1,composed:!0})),(o=this.host)==null||o.dispatchEvent(new UIEvent("focusout",{bubbles:!0,composed:!0}))),zc(this),this.focusBlurInProgress=!1,Kgt(),gwt.restoreFocusWhenDocumentFocused)){let s=new AbortController,a=s.signal;window.addEventListener("blur",()=>{window.addEventListener("focus",()=>{DB(this)&&this.focus({preventScroll:!0})},{once:!0,signal:a})},{once:!0,signal:a}),document.addEventListener("focusin",()=>s.abort(),{once:!0}),document.addEventListener("click",()=>s.abort(),{once:!0})}}onInput(e){Hgt(this,e)}onKeystroke(e){return POi(this,e)}onCompositionStart(e){UR(this.model,nf(this.model.selection),"insertText");let i=o1e(this.field);i&&requestAnimationFrame(()=>{tL(this),this.keyboardDelegate.moveTo(i.x,i.y-i.height)})}onCompositionUpdate(e){f7r(this.model,e),zc(this)}onCompositionEnd(e){C7r(this.model),Hgt(this,e,{simulateKeystroke:!0})}onCut(e){if(!this.isSelectionEditable){this.model.announce("plonk");return}this.model.contentWillChange({inputType:"deleteByCut"})&&(this.stopCoalescingUndo(),e.clipboardData?Zg.onCopy(this,e):Zg.copyToClipboard(this,"latex"),UR(this.model,nf(this.model.selection),"deleteByCut"),this.snapshot("cut"),zc(this))}onCopy(e){e.clipboardData?Zg.onCopy(this,e):Zg.copyToClipboard(this,"latex")}onPaste(e){let i=this.isSelectionEditable;return i&&(i=Zg.onPaste(this.model.at(this.model.position).mode,this,e.clipboardData)),i||this.model.announce("plonk"),e.preventDefault(),e.stopPropagation(),i}onGeometryChange(){var e;(e=this._menu)==null||e.hide(),BXe(this),Mve(this)}onWheel(e){let i=5*e.deltaX;if(!Number.isFinite(i)||i===0)return;let n=this.field;i<0&&n.scrollLeft===0||i>0&&n.offsetWidth+n.scrollLeft>=n.scrollWidth||(n.scrollBy({top:0,left:i}),e.preventDefault(),e.stopPropagation())}getHTMLElement(e){let i=e;for(;!i.id&&i.hasChildren;)i=e.children[0];return this.field.querySelector(`[data-atom-id="${i.id}"]`)}get context(){var e,i;return{registers:(e=this.options.registers)!=null?e:{},smartFence:this.smartFence,letterShapeStyle:this.letterShapeStyle,minFontScale:this.minFontScale,maxMatrixCols:this.maxMatrixCols,placeholderSymbol:(i=this.options.placeholderSymbol)!=null?i:"▢",colorMap:n=>this.colorMap(n),backgroundColorMap:n=>this.backgroundColorMap(n),getMacro:n=>JZt(n,this.options.macros),atomIdsSettings:{seed:"random",groupNumbers:!1}}}};sC({speak:(t,e,i)=>OPr(t,e,i)},{target:"mathfield"});




zw()||console.error('MathLive 0.111.4: this version of the MathLive library is for use in the browser. A subset of the API is available on the server side in the "mathlive-ssr" library. If using server side rendering (with React for example) you may want to do a dynamic import of the MathLive library inside a `useEffect()` call.');var rg=new WeakMap,QPr=.5,X3={letterShapeStyle:"mf.letterShapeStyle = ...",horizontalSpacingScale:'Removed. Use `"thinmuskip"`, `"medmuskip"`, and `"thickmuskip"` registers ',macros:"mf.macros = ...",registers:"mf.registers = ...",backgroundColorMap:"mf.backgroundColorMap = ...",colorMap:"mf.colorMap = ...",enablePopover:"mf.popoverPolicy = ...",mathModeSpace:"mf.mathModeSpace = ...",placeholderSymbol:"mf.placeholderSymbol = ...",readOnly:"mf.readOnly = ...",removeExtraneousParentheses:"mf.removeExtraneousParentheses = ...",scriptDepth:"mf.scriptDepth = ...",smartFence:"mf.smartFence = ...",smartMode:"mf.smartMode = ...",smartSuperscript:"mf.smartSuperscript = ...",inlineShortcutTimeout:"mf.inlineShortcutTimeout = ...",inlineShortcuts:"mf.inlineShortcuts = ...",keybindings:"mf.keybindings = ...",virtualKeyboardMode:"mf.mathVirtualKeyboardPolicy = ...",customVirtualKeyboardLayers:"mathVirtualKeyboard.layers = ...",customVirtualKeyboards:"mathVirtualKeyboard.layouts = ...",keypressSound:"mathVirtualKeyboard.keypressSound = ...",keypressVibration:"mathVirtualKeyboard.keypressVibration = ...",plonkSound:"mathVirtualKeyboard.plonkSound = ...",virtualKeyboardContainer:"mathVirtualKeyboard.container = ...",virtualKeyboardLayout:"mathVirtualKeyboard.alphabeticLayout = ...",virtualKeyboardTheme:"No longer supported",virtualKeyboardToggleGlyph:"No longer supported",virtualKeyboardToolbar:"mathVirtualKeyboard.editToolbar = ...",virtualKeyboards:"Use `mathVirtualKeyboard.layouts`",speechEngine:"`MathfieldElement.speechEngine`",speechEngineRate:"`MathfieldElement.speechEngineRate`",speechEngineVoice:"`MathfieldElement.speechEngineVoice`",textToSpeechMarkup:"`MathfieldElement.textToSpeechMarkup`",textToSpeechRules:"`MathfieldElement.textToSpeechRules`",textToSpeechRulesOptions:"`MathfieldElement.textToSpeechRulesOptions`",readAloudHook:"`MathfieldElement.readAloudHook`",speakHook:"`MathfieldElement.speakHook`",computeEngine:"`MathfieldElement.computeEngine`",fontsDirectory:"`MathfieldElement.fontsDirectory`",soundsDirectory:"`MathfieldElement.soundsDirectory`",createHTML:"`MathfieldElement.createHTML`",onExport:"`mf.onExport`",onInlineShortcut:"`mf.onInlineShortcut`",onScrollIntoView:"`mf.onScrollIntoView`",locale:"MathfieldElement.locale = ...",strings:"MathfieldElement.strings = ...",decimalSeparator:"MathfieldElement.decimalSeparator = ...",fractionNavigationOrder:"MathfieldElement.fractionNavigationOrder = ..."},RI=class pT extends HTMLElement{constructor(e){if(super(),this._observer=null,e){let i=[];for(let n of Object.keys(e))if(X3[n])if(X3[n].startsWith("mf."))if(X3[n].startsWith(`mf.${n}`))i.push(`Option \`${n}\` cannot be used as a constructor option. Use ${X3[n]}`);else{let r=X3[n].match(/([a-zA-Z]+) =/);i.push(`Option \`${n}\` has been renamed \`${r[1]}\``)}else i.push(`Option \`${n}\` cannot be used as a constructor option. Use ${X3[n]}`);if(i.length>0){console.group("%cMathLive 0.111.4: %cInvalid Options","color:#12b; font-size: 1.1rem","color:#db1111; font-size: 1.1rem"),console.warn("Some of the options passed to `new MathfieldElement(...)` are invalid. \n          See mathfield/changelog/ for details.");for(let n of i)console.warn(n);console.groupEnd()}}if(kve()&&(this._internals=this.attachInternals(),this._internals.role="group"),this.attachShadow({mode:"open",delegatesFocus:!0}),this.shadowRoot&&"adoptedStyleSheets"in this.shadowRoot){this.shadowRoot.adoptedStyleSheets=[jT("core"),jT("mathfield"),jT("mathfield-element"),jT("ui"),jT("menu")],this.shadowRoot.appendChild(document.createElement("span"));let i=document.createElement("slot");i.style.display="none",this.shadowRoot.appendChild(i)}else this.shadowRoot.innerHTML="<style>"+YV("core")+YV("mathfield")+YV("mathfield-element")+YV("ui")+YV("menu")+'</style><span></span><slot style="display:none"></slot>';e&&this._setOptions(e)}static get formAssociated(){return kve()}static get optionsAttributes(){return{"default-mode":"string","letter-shape-style":"string","min-font-scale":"number","max-matrix-cols":"number","popover-policy":"string","math-mode-space":"string","read-only":"boolean","remove-extraneous-parentheses":"on/off","smart-fence":"on/off","smart-mode":"on/off","smart-superscript":"on/off","inline-shortcut-timeout":"string","script-depth":"string",placeholder:"string","virtual-keyboard-target-origin":"string","math-virtual-keyboard-policy":"string"}}static get observedAttributes(){return[...Object.keys(this.optionsAttributes),"contenteditable","disabled","readonly","read-only","aria-label","aria-labelledby","title"]}static get fontsDirectory(){return this._fontsDirectory}static set fontsDirectory(e){e!==this._fontsDirectory&&(this._fontsDirectory=e,SOr())}get fontsDirectory(){throw new Error("Use MathfieldElement.fontsDirectory instead")}set fontsDirectory(e){throw new Error("Use MathfieldElement.fontsDirectory instead")}static get soundsDirectory(){return this._soundsDirectory}static set soundsDirectory(e){this._soundsDirectory=e,this.audioBuffers={}}get soundsDirectory(){throw new Error("Use MathfieldElement.soundsDirectory instead")}set soundsDirectory(e){throw new Error("Use MathfieldElement.soundsDirectory instead")}static get keypressSound(){return this._keypressSound}static set keypressSound(e){var i,n,r;this.audioBuffers={},e===null?this._keypressSound={spacebar:null,return:null,delete:null,default:null}:typeof e=="string"?this._keypressSound={spacebar:e,return:e,delete:e,default:e}:typeof e=="object"&&"default"in e&&(this._keypressSound={spacebar:(i=e.spacebar)!=null?i:e.default,return:(n=e.return)!=null?n:e.default,delete:(r=e.delete)!=null?r:e.default,default:e.default})}static get plonkSound(){return this._plonkSound}static set plonkSound(e){this.audioBuffers={},this._plonkSound=e}static get audioContext(){return this._audioContext||(this._audioContext=new AudioContext),this._audioContext}static get speechEngine(){return this._speechEngine}static set speechEngine(e){this._speechEngine=e}static get speechEngineRate(){return this._speechEngineRate}static set speechEngineRate(e){this._speechEngineRate=e}static get speechEngineVoice(){return this._speechEngineVoice}static set speechEngineVoice(e){this._speechEngineVoice=e}static get textToSpeechMarkup(){return this._textToSpeechMarkup}static set textToSpeechMarkup(e){this._textToSpeechMarkup=e}static get textToSpeechRules(){return this._textToSpeechRules}static set textToSpeechRules(e){this._textToSpeechRules=e}static get textToSpeechRulesOptions(){return this._textToSpeechRulesOptions}static set textToSpeechRulesOptions(e){this._textToSpeechRulesOptions=e}static get locale(){return Os.locale}static set locale(e){e==="auto"&&(e=navigator.language.slice(0,5)),Os.locale=e}get locale(){throw new Error("Use MathfieldElement.locale instead")}set locale(e){throw new Error("Use MathfieldElement.locale instead")}static get strings(){return Os.strings}static set strings(e){Os.merge(e)}get strings(){throw new Error("Use MathfieldElement.strings instead")}set strings(e){throw new Error("Use MathfieldElement.strings instead")}static get decimalSeparator(){return this._decimalSeparator}static set decimalSeparator(e){this._decimalSeparator=e,this._computeEngine&&console.warn("MathLive 0.111.4: setting MathfieldElement.decimalSeparator after the Compute Engine has been created has no effect on the engine. Reassign MathfieldElement.computeEngine with a freshly configured instance to apply the new separator.")}get decimalSeparator(){throw new Error("Use MathfieldElement.decimalSeparator instead")}set decimalSeparator(e){throw new Error("Use MathfieldElement.decimalSeparator instead")}static set scientificNotationTemplate(e){this._scientificNotationTemplate=e}static get scientificNotationTemplate(){return this._scientificNotationTemplate}static get fractionNavigationOrder(){return s1e.fractionNavigationOrder}static set fractionNavigationOrder(e){if(e!=="numerator-denominator"&&e!=="denominator-numerator")throw new Error("Invalid value");s1e.fractionNavigationOrder!==e&&(s1e.fractionNavigationOrder=e,Sii())}static get computeEngine(){var e,i;if(this._computeEngine===void 0){let n=window[Symbol.for("io.cortexjs.compute-engine")],r=n?.ComputeEngine;if(!r)return null;if(this._computeEngine=new r,this._computeEngine&&this.decimalSeparator===","){let[o,s]=String((e=n?.version)!=null?e:"").split(".").map(a=>parseInt(a,10));(o>0||o===0&&s>=58)&&(this._computeEngine.latexOptions=ui(Xt({},this._computeEngine.latexOptions),{decimalSeparator:"{,}"}))}}return(i=this._computeEngine)!=null?i:null}static set computeEngine(e){this._computeEngine=e}get computeEngine(){throw new Error("Use MathfieldElement.computeEngine instead")}set computeEngine(e){throw new Error("Use MathfieldElement.computeEngine instead")}static get isFunction(){return typeof this._isFunction!="function"?()=>!1:this._isFunction}static set isFunction(e){this._isFunction=e,Sii()}static async loadSound(e){delete this.audioBuffers[e];let i="";switch(e){case"keypress":i=this._keypressSound.default;break;case"return":i=this._keypressSound.return;break;case"spacebar":i=this._keypressSound.spacebar;break;case"delete":i=this._keypressSound.delete;break;case"plonk":i=this.plonkSound;break}if(typeof i!="string")return;i=i.trim();let n=this.soundsDirectory;if(!(n==null||n==="null"||i==="none"||i==="null"))try{let r=await(await fetch(await NOi(`${n}/${i}`))).arrayBuffer(),o=await this.audioContext.decodeAudioData(r);this.audioBuffers[e]=o}catch{}}static async playSound(e){if((this.audioContext.state==="suspended"||this.audioContext.state==="interrupted")&&await this.audioContext.resume(),this.audioBuffers[e]||await this.loadSound(e),!this.audioBuffers[e])return;let i=this.audioContext.createBufferSource();i.buffer=this.audioBuffers[e];let n=this.audioContext.createGain();n.gain.value=QPr,i.connect(n).connect(this.audioContext.destination),i.start()}showMenu(e){var i,n;return(n=(i=this._mathfield)==null?void 0:i.showMenu(e))!=null?n:!1}get mathVirtualKeyboard(){throw new Error("The `mathVirtualKeyboard` property is not available on the MathfieldElement. Use `window.mathVirtualKeyboard` instead.")}onPointerDown(){window.addEventListener("pointerup",e=>{let i=this._mathfield;if(i&&e.target===this&&!i.disabled){this.dispatchEvent(new MouseEvent("click",{altKey:e.altKey,button:e.button,buttons:e.buttons,clientX:e.clientX,clientY:e.clientY,ctrlKey:e.ctrlKey,metaKey:e.metaKey,movementX:e.movementX,movementY:e.movementY,relatedTarget:e.relatedTarget,screenX:e.screenX,screenY:e.screenY,shiftKey:e.shiftKey}));let n=this.getOffsetFromPoint(e.clientX,e.clientY);n>=0&&pT.openUrl(hjr(i,n)),e.pointerType==="touch"&&this.selectionIsCollapsed&&(this.position=n)}},{once:!0})}getPromptValue(e,i){var n,r;return(r=(n=this._mathfield)==null?void 0:n.getPromptValue(e,i))!=null?r:""}setPromptValue(e,i,n){var r;(r=this._mathfield)==null||r.setPromptValue(e,i,n)}getPromptRange(e){var i,n;return(n=(i=this._mathfield)==null?void 0:i.getPromptRange(e))!=null?n:null}getPrompts(e){var i,n;return(n=(i=this._mathfield)==null?void 0:i.getPrompts(e))!=null?n:[]}get hasEditableContent(){var e,i;return(i=(e=this._mathfield)==null?void 0:e.hasEditableContent)!=null?i:!1}get form(){var e;return(e=this._internals)==null?void 0:e.form}get name(){var e;return(e=this.getAttribute("name"))!=null?e:""}get type(){return this.localName}get mode(){var e,i;return(i=(e=this._mathfield)==null?void 0:e.model.mode)!=null?i:this.defaultMode==="text"?"text":"math"}set mode(e){var i;(i=this._mathfield)==null||i.switchMode(e)}get errors(){var e,i;return(i=(e=this._mathfield)==null?void 0:e.errors)!=null?i:[]}_getOptions(e){return this._mathfield?OT(this._mathfield.options,e):rg.has(this)?Xt({},OT(Xt(Xt({},g1e()),mke(rg.get(this).options)),e)):null}getOptions(e){return console.warn("%cMathLive 0.111.4: %cDeprecated Usage%c\n      `mf.getOptions()` is deprecated. Read the property directly on the mathfield instead.\n      See mathfield/changelog/ for details.","color:#12b; font-size: 1.1rem","color:#db1111; font-size: 1.1rem","color: inherit, font-size: 1rem"),this._mathfield?OT(this._mathfield.options,e):rg.has(this)?OT(Xt(Xt({},g1e()),mke(rg.get(this).options)),e):null}reflectAttributes(){let e=g1e(),i=this._getOptions();Object.keys(pT.optionsAttributes).forEach(n=>{let r=n==="placeholder"?"contentPlaceholder":N5(n);pT.optionsAttributes[n]==="on/off"?e[r]!==i[r]?this.setAttribute(n,i[r]?"on":"off"):this.removeAttribute(n):e[r]!==i[r]&&(pT.optionsAttributes[n]==="boolean"?i[r]?this.setAttribute(n,""):this.removeAttribute(n):(typeof i[r]=="string"||typeof i[r]=="number")&&this.setAttribute(n,i[r].toString()))})}getOption(e){return console.warn("%cMathLive 0.111.4: %cDeprecated Usage%c\n      `mf.getOption()` is deprecated. Read the property directly on the mathfield instead.\n      See mathfield/changelog/ for details.","color:#12b; font-size: 1.1rem","color:#db1111; font-size: 1.1rem","color: inherit, font-size: 1rem"),this._getOptions([e])[e]}_getOption(e){return this._getOptions([e])[e]}_setOptions(e){if(this._mathfield)this._mathfield.setOptions(e);else if(rg.has(this)){let i=Xt(Xt({},rg.get(this).options),e);rg.set(this,ui(Xt({},rg.get(this)),{selection:{ranges:i.readOnly?[[0,0]]:[[0,-1]]},options:i}))}else rg.set(this,{value:void 0,selection:{ranges:[[0,0]]},options:e,menuItems:void 0});this.reflectAttributes()}setOptions(e){console.group("%cMathLive 0.111.4: %cDeprecated Usage","color:#12b; font-size: 1.1rem","color:#db1111; font-size: 1.1rem"),console.warn(" `mf.setOptions()` is deprecated. Set the property directly on the mathfield instead.\n      See mathfield/changelog/ for details.");for(let i of Object.keys(e))X3[i]&&console.warn(`\`mf.setOptions({${i}:...})\` -> ${X3[i]}`);console.groupEnd(),this._setOptions(e)}executeCommand(...e){var i,n;let r;if(e.length===1?r=e[0]:r=[e[0],...e.slice(1)],r)return(n=(i=this._mathfield)==null?void 0:i.executeCommand(r))!=null?n:!1;throw new Error("Invalid selector")}getValue(e,i,n){var r,o;if(this._mathfield)return this._mathfield.model.getValue(e,i,n);if(rg.has(this)){let s,a,l;if(n1e(e)?([s,a]=e.ranges[0],l=i):ske(e)?([s,a]=e,l=i):hV(e)&&hV(i)?(s=e,a=i,l=n):(s=0,a=-1,l=e),(l===void 0||l==="latex")&&s===0&&a===-1)return(o=(r=rg.get(this).value)!=null?r:this.textContent)!=null?o:""}return""}setValue(e,i){if(this._mathfield&&e!==void 0){if(this._mathfield.model.getValue()===e)return;i!=null||(i={silenceNotifications:!0,mode:"math"}),this._mathfield.setValue(e,i);return}if(rg.has(this)){let r=rg.get(this).options;rg.set(this,{value:e,selection:{ranges:[[-1,-1]],direction:"forward"},options:r,menuItems:void 0});return}let n=Rve(this);rg.set(this,{value:e,selection:{ranges:[[-1,-1]],direction:"forward"},options:n,menuItems:void 0})}hasFocus(){var e,i;return(i=(e=this._mathfield)==null?void 0:e.hasFocus())!=null?i:!1}focus(){var e;this.disabled||(e=this._mathfield)==null||e.focus()}blur(){var e;(e=this._mathfield)==null||e.blur()}select(){var e;(e=this._mathfield)==null||e.select()}insert(e,i){var n,r;return(r=(n=this._mathfield)==null?void 0:n.insert(e,i))!=null?r:!1}applyStyle(e,i){var n;return(n=this._mathfield)==null?void 0:n.applyStyle(e,i)}queryStyle(e){var i,n;return(n=(i=this._mathfield)==null?void 0:i.queryStyle(e))!=null?n:"none"}getOffsetFromPoint(e,i,n){return this._mathfield?c1e(this._mathfield,e,i,n):-1}getElementInfo(e){return kji(this._mathfield,e)}resetUndo(){var e;(e=this._mathfield)==null||e.resetUndo()}canUndo(){return this._mathfield?this._mathfield.canUndo():!1}canRedo(){return this._mathfield?this._mathfield.canRedo():!1}handleEvent(e){var i,n,r,o,s;if(H1.state!=="closed"||((n=(i=this._mathfield)==null?void 0:i.menu)==null?void 0:n.state)!=="closed"||(e.type==="pointerdown"&&this.onPointerDown(),e.type==="focus")||e.type!=="blur")return;let a=nji();a&&(r=window?.mathVirtualKeyboard)!=null&&r.visible||((o=H1.scrim)==null?void 0:o.state)!=="closed"||a&&EJr()||(s=this._mathfield)==null||s.onBlur({dispatchEvents:!1})}connectedCallback(){var e,i,n,r;let o=this.shadowRoot,s=o.host,a=window.getComputedStyle(this).userSelect!=="none";if(a)s.addEventListener("pointerdown",this,!0);else{let u=o.querySelector("span");u.style.pointerEvents="none"}s.addEventListener("focus",this,!0),s.addEventListener("blur",this,!0),this._observer=new MutationObserver(()=>{var u;this.value=(u=this.textContent)!=null?u:""}),this._observer.observe(this,{childList:!0,characterData:!0,subtree:!0}),kve()||this.hasAttribute("role")||this.setAttribute("role","group"),a&&!this.hasAttribute("contenteditable")&&this.setAttribute("contenteditable","true"),this.hasAttribute("tabindex")||this.setAttribute("tabindex","0");let l=o.querySelector("slot:not([name])");if(l)try{this._style=l.assignedElements().filter(u=>u.tagName.toLowerCase()==="style").map(u=>u.textContent).join("")}catch(u){console.error(u)}if(this._style){let u=document.createElement("style");u.textContent=this._style,o.appendChild(u)}let g="";if(this.hasAttribute("value")?g=this.getAttribute("value"):g=(e=l?.assignedNodes().map(u=>u.nodeType===3?u.textContent:"").join("").trim())!=null?e:"",this._mathfield=new jPr(o.querySelector(":host > span"),ui(Xt({},(n=(i=rg.get(this))==null?void 0:i.options)!=null?n:Rve(this)),{eventSink:this,value:g})),!rg.has(this)){this.upgradeProperty("disabled"),this.upgradeProperty("readonly");for(let u of Object.keys(pT.optionsAttributes))this.upgradeProperty(N5(u))}if(!((r=this._mathfield)!=null&&r.model)){this._mathfield=null;return}if(rg.has(this)){let u=this._mathfield,c=rg.get(this),d=c.menuItems;u.model.deferNotifications({content:!1,selection:!1},()=>{let I=c.value;I!==void 0&&u.setValue(I),u.model.selection=c.selection,rg.delete(this)}),d&&(this.menuItems=d)}window.queueMicrotask(()=>{this.isConnected&&this.dispatchEvent(new Event("mount",{cancelable:!1,bubbles:!0,composed:!0}))}),SXe()}disconnectedCallback(){var e,i,n;if(this.shadowRoot.host.removeEventListener("pointerdown",this,!0),!this._mathfield)return;(e=this._observer)==null||e.disconnect(),this._observer=null,this._mathfield.hasFocus()&&this._mathfield.onBlur({dispatchEvents:!0}),window.queueMicrotask(()=>this.dispatchEvent(new Event("unmount",{cancelable:!1,bubbles:!0,composed:!0})));let r=OT(this._mathfield.options,Object.keys(pT.optionsAttributes).map(o=>N5(o)));rg.set(this,{value:this._mathfield.getValue(),selection:this._mathfield.model.selection,menuItems:(n=(i=this._mathfield.menu)==null?void 0:i.menuItems)!=null?n:void 0,options:r}),this._mathfield.dispose(),this._mathfield=null}upgradeProperty(e){if(this.hasOwnProperty(e)){let i=this[e];delete this[e],(e==="readonly"||e==="read-only")&&(e="readOnly"),this[e]=i}}attributeChangedCallback(e,i,n){var r;if(i===n)return;let o=n!==null;switch(e){case"contenteditable":zc(this._mathfield);break;case"aria-label":case"aria-labelledby":case"title":(r=this._mathfield)==null||r.updateAccessibleName();break;case"placeholder":n===!1&&(n=""),this.placeholder=n;break;case"disabled":this.disabled=o;break;case"read-only":case"readonly":this.readOnly=o;break}}get readonly(){return this.hasAttribute("readonly")||this.hasAttribute("read-only")}set readonly(e){let i=!!e;i?this.setAttribute("readonly",""):(this.removeAttribute("readonly"),this.removeAttribute("read-only")),this._setOptions({readOnly:i})}get disabled(){return this.hasAttribute("disabled")}set disabled(e){var i;let n=!!e;n?this.setAttribute("disabled",""):this.removeAttribute("disabled"),kve()?this._internals.ariaDisabled=n?"true":"false":this.setAttribute("aria-disabled",n?"true":"false"),n&&(i=this._mathfield)!=null&&i.hasFocus&&window.mathVirtualKeyboard.visible&&this._mathfield.executeCommand("hideVirtualKeyboard")}get value(){return this.getValue()}set value(e){this.setValue(e)}get defaultMode(){return this._getOption("defaultMode")}set defaultMode(e){this._setOptions({defaultMode:e})}get macros(){if(!this._mathfield)throw new Error("Mathfield not mounted");return this._getOption("macros")}set macros(e){this._setOptions({macros:e})}get registers(){if(!this._mathfield)throw new Error("Mathfield not mounted");let e=this;return new Proxy({},{get:(i,n)=>{if(typeof n=="string")return e._getOption("registers")[n]},set(i,n,r){return typeof n!="string"?!1:(e._setOptions({registers:ui(Xt({},e._getOption("registers")),{[n]:r})}),!0)},ownKeys:()=>Reflect.ownKeys(e._getOption("registers")),getOwnPropertyDescriptor:(i,n)=>{let r=e._getOption("registers")[n];if(r!==void 0)return{configurable:!0,enumerable:!0,value:r,writable:!0}}})}set registers(e){this._setOptions({registers:e})}get colorMap(){return this._getOption("colorMap")}set colorMap(e){this._setOptions({colorMap:e})}get backgroundColorMap(){return this._getOption("backgroundColorMap")}set backgroundColorMap(e){this._setOptions({backgroundColorMap:e})}get letterShapeStyle(){return this._getOption("letterShapeStyle")}set letterShapeStyle(e){this._setOptions({letterShapeStyle:e})}get minFontScale(){return this._getOption("minFontScale")}set minFontScale(e){this._setOptions({minFontScale:e})}get maxMatrixCols(){return this._getOption("maxMatrixCols")}set maxMatrixCols(e){this._setOptions({maxMatrixCols:e})}get smartMode(){return this._getOption("smartMode")}set smartMode(e){this._setOptions({smartMode:e})}get smartFence(){return this._getOption("smartFence")}set smartFence(e){this._setOptions({smartFence:e})}get smartSuperscript(){return this._getOption("smartSuperscript")}set smartSuperscript(e){this._setOptions({smartSuperscript:e})}get scriptDepth(){return this._getOption("scriptDepth")}set scriptDepth(e){this._setOptions({scriptDepth:e})}get removeExtraneousParentheses(){return this._getOption("removeExtraneousParentheses")}set removeExtraneousParentheses(e){this._setOptions({removeExtraneousParentheses:e})}get mathModeSpace(){return this._getOption("mathModeSpace")}set mathModeSpace(e){this._setOptions({mathModeSpace:e})}get placeholderSymbol(){return this._getOption("placeholderSymbol")}set placeholderSymbol(e){this._setOptions({placeholderSymbol:e})}get placeholder(){return this._getOption("contentPlaceholder")}set placeholder(e){this._setOptions({contentPlaceholder:e})}get popoverPolicy(){return this._getOption("popoverPolicy")}set popoverPolicy(e){this._setOptions({popoverPolicy:e})}get environmentPopoverPolicy(){return this._getOption("environmentPopoverPolicy")}set environmentPopoverPolicy(e){this._setOptions({environmentPopoverPolicy:e})}get menuItems(){var e;if(!this._mathfield)throw new Error("Mathfield not mounted");return(e=this._mathfield.menu._menuItems.map(i=>i.menuItem))!=null?e:[]}set menuItems(e){var i;if(!this._mathfield)throw new Error("Mathfield not mounted");if(this._mathfield){let n=(i=this._mathfield.element)==null?void 0:i.querySelector("[part=menu-toggle]");n&&(n.style.display=e.length===0?"none":""),this._mathfield.menu.menuItems=e}}get mathVirtualKeyboardPolicy(){return this._getOption("mathVirtualKeyboardPolicy")}set mathVirtualKeyboardPolicy(e){this._setOptions({mathVirtualKeyboardPolicy:e})}get inlineShortcuts(){if(!this._mathfield)throw new Error("Mathfield not mounted");return this._getOption("inlineShortcuts")}set inlineShortcuts(e){if(!this._mathfield)throw new Error("Mathfield not mounted");this._setOptions({inlineShortcuts:e})}get inlineShortcutTimeout(){return this._getOption("inlineShortcutTimeout")}set inlineShortcutTimeout(e){this._setOptions({inlineShortcutTimeout:e})}get keybindings(){if(!this._mathfield)throw new Error("Mathfield not mounted");return this._getOption("keybindings")}set keybindings(e){if(!this._mathfield)throw new Error("Mathfield not mounted");this._setOptions({keybindings:e})}get onInsertStyle(){let e=this._getOption("onInsertStyle");return e===void 0?nwt:e}set onInsertStyle(e){this._setOptions({onInsertStyle:e})}get onInlineShortcut(){return this._getOption("onInlineShortcut")}set onInlineShortcut(e){this._setOptions({onInlineShortcut:e})}get onScrollIntoView(){return this._getOption("onScrollIntoView")}set onScrollIntoView(e){this._setOptions({onScrollIntoView:e})}get onExport(){return this._getOption("onExport")}set onExport(e){this._setOptions({onExport:e})}get readOnly(){return this._getOption("readOnly")}set readOnly(e){this._setOptions({readOnly:e})}get isSelectionEditable(){var e,i;return(i=(e=this._mathfield)==null?void 0:e.isSelectionEditable)!=null?i:!1}setPromptState(e,i,n){var r;(r=this._mathfield)==null||r.setPromptState(e,i,n)}getPromptState(e){var i,n;return(n=(i=this._mathfield)==null?void 0:i.getPromptState(e))!=null?n:[void 0,!0]}get selection(){return this._mathfield?this._mathfield.model.selection:rg.has(this)?rg.get(this).selection:{ranges:[[0,0]],direction:"forward"}}set selection(e){if(typeof e=="number"&&(e={ranges:[[e,e]]}),this._mathfield){this._mathfield.model.selection=e,zc(this._mathfield);return}if(rg.has(this)){rg.set(this,ui(Xt({},rg.get(this)),{selection:e}));return}rg.set(this,{value:void 0,selection:e,options:Rve(this),menuItems:void 0})}get selectionIsCollapsed(){let e=this.selection;return e.ranges.length===1&&e.ranges[0][0]===e.ranges[0][1]}get position(){return this._mathfield?this._mathfield.model.position:rg.has(this)?rg.get(this).selection.ranges[0][0]:0}set position(e){if(this._mathfield&&(this._mathfield.model.position=e,zc(this._mathfield)),rg.has(this)){rg.set(this,ui(Xt({},rg.get(this)),{selection:{ranges:[[e,e]]}}));return}rg.set(this,{value:void 0,selection:{ranges:[[e,e]]},options:Rve(this),menuItems:void 0})}get lastOffset(){var e,i;return(i=(e=this._mathfield)==null?void 0:e.model.lastOffset)!=null?i:-1}};
